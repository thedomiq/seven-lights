function pixelIcon(id, rows){
  const canvas=typeof id==='string'?document.getElementById(id):id;
  const ctx=canvas.getContext('2d');
  const palette={b:'#592f32',a:'#ffb848',w:'#fff4bb',r:'#bd5137',d:'#301929',t:'#5fc4ab'};
  rows.forEach((row,y)=>[...row].forEach((key,x)=>{
    if(!palette[key])return;
    ctx.fillStyle=palette[key];
    ctx.fillRect(x,y,1,1);
  }));
}
pixelIcon('lantern',[
 '      aaaa','     aw  ba','     a    a','      abba','    bbaaaabb','   bwaaaaarrb','  aaaaabbbbaaa',
 '   bawwwwwrab','   barwwwarrb','   barawraarb','   baaarwaarb','   baarwwarrb','   barwwwwarb',
 '   bawwwwwaab','  waaaarraaaab','   brrbbbbbb','     baaaab','       aa'
]);
pixelIcon('eye',['','','      aaaa','    aawwwwaa','  aawwddddwwaa',' awwwdttttdwwwa','awwwdttwddtdwwwa',' awwwdttttdwwwa','  aawwddddwwaa','    aawwwwaa','      aaaa']);
pixelIcon('book',['','  aaaaa',' arrrrra aaaaaa','arwwwwwaawwwwwra','arwaaaawawaaawra','arwwwwwawwwwwwra','arwaaawawaaaawra','arwwwwwawwwwwwra','arwaaawawaaaawra','arwwwwwawwwwwwra','arwwwwwarwwwwwra','araaaaaarraaaara','bbbbbbbarrbbbbbb','        rr']);
actors(document.querySelector('#portrait').getContext('2d'),'hero',16,52,0,false,1);

// Build scanlines once at the native resolution of the effects canvas.
// Distances use the 800 × 416 reference of the window and its brass fittings.
const loftPanes=(()=>{
  const panes=new Path2D();
  function glass(x,y){
    const dx=x-471,dy=y-104;
    const radius=Math.hypot(dx,dy);
    if(radius>137||y>220)return false;
    if(Math.abs(radius-92)<4||Math.abs(radius-48)<4)return false;
    if(Math.abs(dx)<4&&Math.abs(dy)>33)return false;
    if(Math.abs(dy)<4&&Math.abs(dx)>33)return false;
    if(radius>44){
      const cross=dx*(dy>0?1.06:1.04);
      if(dx<0&&dy>0){
        if(Math.abs(dy+dx*.92)<6)return false;
      }else if(Math.abs(Math.abs(dy)-Math.abs(cross))<6)return false;
    }
    if(x>=534&&y>=104+(x-548)*.46&&y<=137+(x-534)*.46)return false;
    if(y>145&&x>=561)return false;
    return true
  }
  for(let row=0;row<111;row++){
    let from=-1;
    for(let col=164;col<=307;col++){
      const inside=glass(col*2+1,row*2+1);
      if(inside&&from<0)from=col;
      if(!inside&&from>=0){
        panes.rect(from,row,col-from,1);
        from=-1
      }
    }
  }
  return panes
})();

function atmosphere(g,room,t,solved){
  function light(x,y,r,color,strength){
    const glow=g.createRadialGradient(x,y,0,x,y,r);
    glow.addColorStop(0,color);
    glow.addColorStop(1,'transparent');
    g.globalAlpha=strength;
    g.fillStyle=glow;
    g.fillRect(x-r,y-r,2*r,2*r);
    g.globalAlpha=1;
  }
  function star(x,y,intensity){
    g.globalAlpha=intensity;
    g.fillStyle='#ffedb9';
    g.fillRect(x,y,1,1);
    if(intensity>.85){
      g.fillRect(x-1,y,3,1);
      g.fillRect(x,y-1,1,3)
    }
    g.globalAlpha=1;
  }
  g.save();
  g.globalCompositeOperation='lighter';
  const lanterns={hall:[[68,68],[246,82],[350,94],[390,95],[183,76]],dock:[[85,76],[43,119]],loft:[[44,42],[333,45],[117,91]]};
  for(const [x,y] of lanterns[room]){
    light(x,y,22,'#ff912a',.26+.07*Math.sin(t*5+x)+.03*Math.sin(t*12));
  }
  if(room==='dock'){
    light(262,18,30,'#5cf5ff',.14+.04*Math.sin(t));
    for(let i=0;i<38;i++){
      const y=95+i%26;
      const x=260+Math.sin(i*17+t*1.6)*(y-84)*.45;
      g.fillStyle='#9de8e8';
      g.globalAlpha=.22+.19*Math.sin(i+3*t);
      g.fillRect(Math.floor(x),y,2+i%8,1);
    }
    g.globalAlpha=1;
    for(let i=0;i<22;i++)star(117+i*6,4+(i*29)%26,.46+.45*Math.sin(i*41+t*2));
  }else if(room==='loft'){
    g.clip(loftPanes);
    for(let i=0;i<65;i++){
      const angle=i*2.4,r=Math.sqrt(i)*6;
      star(Math.round(230+Math.cos(angle)*r),Math.round(52+Math.sin(angle)*r),.5+.49*Math.sin(i*8+t*2));
    }
    const phase=t%9;
    if(phase<1.2)for(let k=0;k<14;k++)star(Math.round(268-phase*58+k),Math.round(26+phase*40-k*.7),(1-k/14)*Math.sin(phase*Math.PI/1.2));
    if(solved){
      g.strokeStyle='#ffde8d99';
      g.beginPath();
      for(const [x,y] of [[206,73],[252,43],[229,21],[206,43],[252,43],[252,73],[206,73],[206,43],[252,73]]){
        g.lineTo(x,y);star(x,y,1);
      }
      g.stroke()
    }
  }else{
    light(44,139,56,'#ff641c',.19+Math.sin(t*5)*.045);
    for(let i=0;i<42;i++){
      const x=16+(i*73)%370+Math.sin(t*.6+i)*5;
      const y=129-(i*47+t*(2+i%4))%122;
      star(Math.floor(x),Math.floor(y),.25+.22*Math.sin(t+i))
    }
  }
  g.restore()
}

function flyGift(index,origin,slot){
  const token=WorldArt.icon(index);
  const end=slot.getBoundingClientRect();
  const dx=end.left+end.width/2-origin.left-origin.width/2;
  const dy=end.top+end.height/2-origin.top-origin.height/2;
  token.className='flying';
  token.style.left=origin.left+origin.width/2-32+'px';
  token.style.top=origin.top+origin.height/2-32+'px';
  document.body.append(token);
  const flight=token.animate([
    {transform:'scale(1.2)'},
    {transform:'translate('+dx*.45+'px,'+(dy*.25-60)+'px) rotate(15deg)'},
    {transform:'translate('+dx+'px,'+dy+'px) scale(.5)'}
  ],{duration:570,easing:'ease-in-out'});
  flight.onfinish=()=>{
    token.remove();
    slot.animate([{boxShadow:'0 0 24px #ffcd67',scale:'1.22'},{scale:'1'}],350)
  }
}

function doorHand(){
  const icon=document.createElement('canvas');
  icon.width=17;
  icon.height=13;
  pixelIcon(icon,[
    '      ddd        ',
    '     dwwad       ',
    '     dwwad       ',
    '    ddwwwddddddd ',
    '   dwwwwwwwwwwwwd',
    'dddwwwwwwaaaaaaad',
    'dawwwwwwwddddddd ',
    'dawwwwwwwwwwad   ',
    'dawwwwwwwdddd    ',
    'dawwwwwwwwwad    ',
    'dddbaaaadddd     ',
    '   dbbbbbbd      ',
    '    dddddd       '
  ]);
  return icon
}
