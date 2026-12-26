const actors=(()=>{
 const body=[
 '    kkkkkkk    ',
 '   kdddddddk   ',
 '  kdhhhhhdddk  ',
 '  khhhhhhhdhk  ',
 '  khhhddhhhhk  ',
 '  kdhfssfhddk  ',
 '  kdssfsssfdk  ',
 '  kdsfksskfdk  ',
 '  kdsfksskfdk  ',
 '  kddssttsddk  ',
 '   kdbfffbdk   ',
 '   kcllllcck   ',
 '  klcccgccclk  ',
 '  kbcclclccbk  ',
 ' kcbccclcccbck ',
 ' kcbgggggggbck ',
 ' kffbbggbbbffk ',
 ' kssclccclcssk ',
 '  kkclccclckk  ',
 '  kbccclcccbk  ',
 ' kbbgggggggbbk ',
 '  kkkkkkkkkkk  '];
 const hats={
 hero:['     kkkk      ','   kkhhhdkk    ','  khhhdhhhdk   ',' khhddhhhhhdk  ',' khdhhhhdddhk  ',' kdhhdhdfhddk  '],
 mage:['          kgk  ','        kklk   ','      kkcck    ','     kclcck    ','    kclbccck   ','   kcclcccbck  ','   kggggggggk  ',' kklcccgcccclkk','kbbbbblllbbbbbk'],
 sailor:['      kkk      ','kk  kkccckk  kk','kckkcccgccckkck','kclcccgsgccclck',' kbcccbgbcccbk ','  kgggggggggk  ']};
 const palettes={hero:['#238277','#82e3be','#bd563d','#703340'],mage:['#7557ac','#d4afff','#d7d9ff','#857bb3'],sailor:['#1b4964','#51acbd','#76412e','#51303a']};
 palettes.bard=['#a83865','#ea87ae','#ffce72','#9f4935'];
 palettes.druid=['#48693c','#a0d456','#e8bb7a','#975642'];
 palettes.knight=['#536683','#b3d5eb','#c1ccdb','#627893'];
 hats.bard=['  gg           ','   gg kkkkk    ','    ggcccllk   ','   kcgccccccl  ','  kggggggggggk ',' kccccccccccclk'];
 hats.druid=[' k   k   k   k ',' kk  k   k  kk ','  kkkk   kkkk  ','    kkkkkkk    ','  kcllcccllck  ','  klglglglglk  '];
 hats.knight=['      ggg      ','     ggg       ','    kclllck    ','   kcllllcck   ','  kccccccccck  ','  kgggggggggk  '];
 function draw(g,id,x,y,t,walk,dir,sip=0,falling=false,boost=false,pose=null){
  const [c,l,h,d]=palettes[id];
  const colors={k:'#211828',d,h,c,l,f:'#ffcf98',s:'#ec9a71',t:'#ad5247',b:'#43273a',g:'#fac65e'};
  const size=2;
  g.save();g.translate(Math.round(x),Math.round(y));
  if(!falling&&!pose){g.fillStyle='#160f20a8';g.beginPath();g.ellipse(0,-1,15,3,0,0,7);g.fill()}
  g.scale(dir*size,size);
  const step=walk?Math.round(Math.sin(t*14)*2):0;
  const blink=falling||sip>.8||(t+x*.03)%4.5>4.36;
  const idle=pose&&!walk?t%11:0;
  const glance=idle>3&&idle<4.2?-1:idle>4.5&&idle<5.4?1:0;
  const brush=idle>7&&idle<8.6?Math.min(1,(idle-7)*3,(8.6-idle)*3):0;
  const reach=pose?.reach||0;
  const sailor=id==='sailor';
  function paint(lines,x0,y0){
   lines.forEach((row,j)=>[...row].forEach((key,i)=>{
    if(!colors[key])return;
    const arm=lines===body && j>=14 && j<=17 && (i<4||i>10);
    // The drinking arm is drawn from shoulder to handle at the counter.
    if(sailor && arm && i>10)return;
    if(arm&&((brush&&i<4)||(reach&&i>10)))return;
    if(pose&&lines===body&&(j===7||j===8)&&(i===6||i===9)){g.fillStyle=colors.s;g.fillRect(x0+i,y0+j,1,1);return}
    const swing=arm ? Math.sign(i-7)*Math.sign(step) : 0;
    g.fillStyle=colors[key];
    const row=y0+j;
    const tilt=sailor && row<-14 ? Math.round((row+17)*sip*.15) : 0;
    g.fillRect(x0+i+swing+tilt,row,1,1)
   }))
  }
  for(const sign of [-1,1])paint(['kbbk ','kggk ','kbbkk','kkkkk'],-2+sign*(3+step),-4-(step*sign>0?1:0));
  if(sailor)g.translate(0,-Math.round(sip));
  else g.translate(0,walk?-Math.round(Math.abs(step)*.45):Math.floor(Math.sin(t*2+x)*.58));
  if(reach){g.translate(0,Math.round(2*reach));g.rotate(.26*reach)}
  if(boost)mechanic.jet(g,t,walk);
  if(id==='hero')paint([' kddk','khhdk','khdkk','kddk ','kgk  ','khk  ',' k   '],-9-Math.abs(step),-22+Math.sign(step));
  paint(body,-7,-25);paint(hats[id],-7,-25-Math.max(0,hats[id].length-5));
  if(boost)mechanic.straps(g);
  if(pose){
   for(const eye of [-1,2]){
    g.fillStyle=blink?colors.b:colors.k;
    g.fillRect(eye+glance,-18,1,blink?1:2)
   }
   function sleeve(d,u,v){
    for(let i=0;i<8;i++){
     g.fillStyle=i>5?colors.s:i===5?colors.g:colors.c;
     g.fillRect(Math.round(d*5+(u-d*5)*i/7)-1,Math.round(-11+(v+11)*i/7),3,3)
    }
   }
   if(brush)sleeve(-1,-6,-9-11*brush);
   if(reach)sleeve(1,6+4*reach,-9+3*reach)
  }else if(blink){
    g.fillStyle=colors.s;
    g.fillRect(-2,-18,1,1);
    g.fillRect(2,-18,1,1);
  }
  if(id==='mage')paint(['  l  ',' lgl ','lgggl',' lgl ','  g  ',...Array(15).fill('  d  ')],6,-22);
  if(id==='sailor')paint(['bbb','bb ','b  '],1,-18);
  g.restore()
 }
 // Pivot at the boots, then settle onto the shoulder.
 draw.stumble=(g,x,y,dir,{t,fall},seated=false)=>{
  const side=seated?-1:x<110?1:x>295?-1:dir;
  const wobble=.19*Math.sin(t*10)*(1-fall);
  const bounce=Math.max(0,1-Math.abs(t-1.42)/.08);
  const angle=side*(fall*Math.PI/2+wobble-.08*bounce);
  const footX=Math.round(x-side*fall*10);
  const footY=Math.round(Math.min(y,202)+(seated?12:-14)*fall+3*bounce);
  g.save();
  if(!seated){
   g.fillStyle='#160f2088';
   g.beginPath();g.ellipse(x+side*fall*15,Math.min(y,202),15+fall*13,3,0,0,7);g.fill()
  }
  g.save();
  g.translate(footX,footY);g.rotate(angle);
  g.scale(1,1-.12*Math.sin(fall*Math.PI));
  draw(g,'hero',0,0,0,false,dir,0,true);
  g.restore();
  const cx=footX+Math.sin(angle)*42,cy=footY-Math.cos(angle)*42-21;
  for(let i=0;i<5;i++){
   const a=t*5+i*Math.PI*.4;
   moonlight.star(g,Math.round(cx+Math.cos(a)*16),Math.round(cy+Math.sin(a)*5),2+i%2,i%2?'#ffde72':'#a2fff1')
  }
  g.restore()
 };
 return draw
})();
