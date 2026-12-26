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

// The painted mullions and curtains separate each pane, including the small
// diamond window on the right. Clip all passing scenery to the glass.
const hallGlass=new Path2D();
for(const pts of [
 [[72,34],[73,27],[79,22],[85,22],[85,34]],
 [[80,6],[85,3],[85,19],[76,19]],
 [[91,5],[103,17],[103,34],[91,34]],
 [[93,3],[99,5],[103,9],[103,15]],
 [[107,15],[112,26],[107,21]],[[107,23],[115,31],[115,34],[107,34]],
 [[340,17],[344,13],[348,18],[348,29],[340,29]],
 [[341,12],[344,9],[348,5],[348,16]],
 [[351,6],[357,12],[351,17]],[[351,20],[357,14],[359,18],[351,27]]
]){
 hallGlass.moveTo(...pts[0]);for(const pt of pts.slice(1))hallGlass.lineTo(...pt);hallGlass.closePath()
}
function hearthRoom(g,t){
 if(!t)return;
 g.save();g.clip(hallGlass);
 g.globalCompositeOperation='source-over';
 for(const [x,y,w] of [[70,15,51],[337,11,26]]){
  for(let i=0;i<3;i++){
   const shift=(t*(2+i*.55)+i*29)%(w+38);
   for(let j=0;j<20;j++){
    const u=Math.floor(x-34+shift+j*1.6),v=Math.floor(y+i*5+Math.sin(j*.5+i)+Math.cos(j*.8));
    g.fillStyle='rgba(187,227,255,'+(.16*Math.sin(j/20*Math.PI))+')';
    g.fillRect(u,v,2,2+i%2)
   }
  }
  for(let i=0;i<17;i++){
   g.fillStyle='rgba(210,255,255,'+(.45+.44*Math.sin(t*2+i*41))+')';
   g.fillRect(x+(i*17%w),5+i*13%21,1,1)
  }
 }
 const flight=t%16;
 if(flight>7&&flight<11){
  for(let i=0;i<3;i++){
   const x=124-Math.floor((flight-7)*17)+i*6,y=12+i*4+Math.round(Math.sin(t*3+i));
   const flap=Math.sin(t*10+i)>0?1:-1;
   g.fillStyle='#0a1630';g.fillRect(x,y,3,1);
   g.fillRect(x-1,y+flap,1,1);g.fillRect(x+3,y+flap,1,1)
  }
 }
 g.restore();
 g.save();g.globalCompositeOperation='lighter';
 moonlight.gleam(g,97,15,16+3*Math.sin(t*1.2),'#74dfff48');
 for(const [x,y] of [[27,60],[31,65],[34,67],[105,96],[168,29],[173,25],[176,29],[277,30]]){
  const n=Math.sin(t*9+x)+Math.cos(t*6+y);
  const u=Math.round(Math.sin(t*4+y)*.68);
  moonlight.gleam(g,x,y,9+n,'#ffa21973');
  g.fillStyle='#fd6729';g.fillRect(x+u,y-3-Math.round(n*.6),1,3);
  g.fillStyle='#ffcb6b';g.fillRect(x,y-1,1,2)
 }
 for(let i=0;i<11;i++){
  const h=Math.round(5+11*Math.sin(i*Math.PI/10)+3*Math.sin(t*7+i*2)+2*Math.cos(t*11+i));
  for(let j=0;j<h;j++){
   g.fillStyle=j<h*.4?'#ffe94ba0':'#ff660c82';
   g.fillRect(34+i*2+Math.round(Math.sin(j*.28-t*6+i)*j*.12),120-j,j<h*.63?2:1,1)
  }
 }
 for(let i=0;i<16;i++){
  g.globalAlpha=.12+.08*Math.sin(t*6+i);
  g.fillStyle='#ffaf47';g.fillRect(Math.floor(30+Math.sin(7*i+t)*8),139+i*2,16+i%11,1)
 }
 g.restore()
}

// Break the reflections at the bollards and under the mooring rope.
function harbour(g,t){
 const paths=[[133,94,10,26],[158,91,7,12],[245,89,6,16],[282,94,7,17]];
 g.save();
 for(const [x,y,w,h] of paths){
  for(let i=0;i<h;i+=2){
   const f=Math.sin(i*2.7+t*2+x);
   g.globalAlpha=.25+.18*f;
   g.fillStyle=x===282?'#85fffa':'#ffb34e';
   g.fillRect(x+Math.round(w*.43*Math.sin(t*1.6+i*3))-2,y+i,2+Math.round(2+2*f),1)
  }
 }
 for(let i=0;i<3;i++){
  const age=(t+i*3.1)%10;
  if(age>1.3)continue;
  const x=[271,179,229][i],y=[108,95,111][i];
  g.globalAlpha=.85*(1-age/1.3);
  g.fillStyle='#98faf5';
  for(let j=0;j<20;j++){
   const a=j*Math.PI/10;
   g.fillRect(x+Math.round(9*age*Math.cos(a)),y+Math.round(2*age*Math.sin(a)),1,1)
  }
  if(age<.65){
   const leap=Math.sin(age*Math.PI/.65);
   g.fillStyle='#268799';g.fillRect(x-5+Math.round(age*12),y-Math.round(8*leap),4,2);
   g.fillStyle='#cef7de';g.fillRect(x-4+Math.round(age*12),y-Math.round(8*leap),2,1)
  }
 }
 // A pennant tied to the outer end of the yardarm.
 for(let i=0;i<14;i++){
  const h=7-Math.floor(i/2),y=20+Math.round(i*.16+Math.sin(i*.48-t*4)*i*.12);
  g.globalAlpha=1;g.fillStyle=i%6===0?'#f8bc49':Math.sin(i*.48-t*4)>0?'#cb4746':'#88253b';
  g.fillRect(316-i,y,1,h)
 }
 g.restore()
}
function study(g,t){
 g.save();
 const turn=t%9;
 if(turn<1.6){
  const a=turn/1.6*Math.PI;
  for(let i=0;i<12;i++){
   const x=123+Math.round(i*Math.cos(a)),y=95-Math.round(i*Math.sin(a)*.75);
   g.fillStyle=i===11?'#c38146':i%3===0?'#e1ac68':'#ffdc97';
   g.fillRect(x,y,1,8)
  }
 }
 for(const [x,y,r] of [[92,90,8],[294,83,6]]){
  const a=t*.65+x;
  g.fillStyle='#ffcb62';
  for(let k=-r;k<=r;k++)g.fillRect(x+Math.round(k*Math.cos(a)),y+Math.round(k*Math.sin(a)),1,1);
  g.fillStyle='#fff7bd';g.fillRect(x+Math.round(r*Math.cos(a)),y+Math.round(r*Math.sin(a)),2,2)
 }
 for(let i=0;i<37;i++){
  const x=225+Math.sin(i*12+t*.65)*32,y=167-(t*5+17*i)%65;
  g.fillStyle='rgba(151,244,255,'+(.34+.31*Math.sin(t*2+i))+')';
  g.fillRect(Math.floor(x),Math.floor(y),1,1)
 }
 g.restore()
}
function atmosphere(g,room,t){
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
  const lanterns={hall:[[55,67],[65,67],[92,80],[141,74],[190,80],[253,81],[245,14],[350,90],[393,90]],dock:[[85,76],[43,119]],loft:[[44,42],[333,45],[117,91]]};
  if(room==='hall')hearthRoom(g,t);
  for(const [x,y] of lanterns[room]){
    const flicker=.12*Math.sin(t*5+x)+.08*Math.sin(t*12+y)+.06*Math.sin(t*2+x);
    light(x,y,22,'#ff912a',.31+flicker);
    if(room==='hall'){
      light(x,y,7,'#ffbd44',.46+flicker*1.6);
      if(t&&Math.sin(t*1.4+x)>.75)star(x,y-2,.94)
    }
  }
  if(room==='dock'){
    harbour(g,t);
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
    study(g,t);
    g.clip(loftPanes);
    for(let i=0;i<65;i++){
      const angle=i*2.4,r=Math.sqrt(i)*6;
      star(Math.round(230+Math.cos(angle)*r),Math.round(52+Math.sin(angle)*r),.5+.49*Math.sin(i*8+t*2));
    }
    const phase=t%9;
    if(phase<1.2)for(let k=0;k<14;k++)star(Math.round(268-phase*58+k),Math.round(26+phase*40-k*.7),(1-k/14)*Math.sin(phase*Math.PI/1.2));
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

function flyGift(token,origin,slot){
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
    slot.animate([{boxShadow:'0 0 24px #ffcd67',scale:String(Math.min(1.16,1+2*Math.max(0,Math.min(end.left,innerWidth-end.right)-10)/Math.max(1,end.width)))},{scale:'1'}],350)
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
