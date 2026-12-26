// Original pixel sets and actors. Positions use feet as the sprite anchor.
const WorldArt=(()=>{
 const art=document.querySelector('#art'),g=art.getContext('2d');
 const r=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.floor(x),Math.floor(y),w,h)};
 const p=(a,c)=>{g.fillStyle=c;g.beginPath();a.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()};
 const decor=tavernArt(g,r,p);
 function cat(x,y,t,pose){
  const sprite=[
   '                kk      ',
   '               kck      ',
   '              kclk      ',
   '             kcldk      ',
   '            kclldk      ',
   '           kcllddk      ',
   '          kcllglddk     ',
   '         kclllllddk     ',
   '         kggggggggk     ',
   '     kkkkcllldddddkk    ',
   '       kkttffttttddkkk  ',
   '        ktfffffffotkk   ',
   '       ktfffffffffftk   ',
   '       ktfffffffffftk   ',
   '       kotfffpfffftok   ',
   '        kotfffffftok    ',
   '  k   kktobbbbbbbotk    ',
   '  dkkttoottfbgbftttok   ',
   '  dfttooottffgffttotok  ',
   '  bkkkootfffffffftootk  ',
   '  d   kotffffffffftffk  ',
   '  d  kottffffffffftkk   ',
   '  b  koottfffffffttok   ',
   '  d  ktottttttttttotk   ',
   '  d   koooooootooook    ',
   '  b   kfttkkkkkkttfk    '];
  const colors={k:'#211929',c:'#586887',l:'#404a6c',d:'#30304b',g:'#fac461',b:'#633d34',o:'#bb7952',t:'#f2b577',f:'#ffdfa7',p:'#d57564'};
  g.fillStyle='#160f20a8';g.beginPath();g.ellipse(x,y,19,3,0,0,7);g.fill();
  const bob=Math.round(Math.sin(t*2));
  const {sleep,gaze,open,writing,awake}=pose;
  const nod=Math.round(4*sleep+Number(writing)+bob);
  const turn=Math.round(gaze*2);
  sprite.forEach((row,j)=>[...row].forEach((key,i)=>{
   if(!colors[key])return;
   const shift=j<16?turn:0;
   const drop=j<16?nod:j<22?bob:0;
   r(x+(i-13)*2+shift,y+(j-26)*2+drop,2,j===21?3:2,colors[key])
  }));
  const eyeY=y-26+nod;
  for(const side of [-1,1]){
   const cx=x+turn+1+side*5;
   if(open<.25){
    r(cx-2,eyeY,5,1,colors.b);
    r(cx-1,eyeY+1,3,1,colors.b);
   }else{
    const height=Math.round(4*open);
    const top=eyeY-Math.round(height/2);
    r(cx-2,top,5,height,'#fffae0');
    r(cx-2,top,5,1,colors.b);
    const pupil=cx-1+gaze;
    r(pupil,top+Number(writing),3,height,colors.k);
    if(height>=3)r(pupil,top+1,1,1,'#fffada');
   }
  }
  if(sleep>.9&&!awake){
   const drift=(t*8)%14;
   g.globalAlpha=Math.sin(Math.PI*drift/14);
   const zx=x+19+Math.floor(drift*.4),zy=y-31-drift;
   r(zx,zy,5,1,'#ffedb7');r(zx,zy+4,5,1,'#ffedb7');
   for(let j=1;j<4;j++)r(zx+4-j,zy+j,1,1,'#ffedb7');
   g.globalAlpha=1;
  }
  for(let i=0;i<14;i++)r(x-22-Math.floor(i/4),y-17-i+bob,2,1,'#936045');
  const star=y-32+bob;
  r(x-27,star,7,1,'#ffd472');r(x-24,star-3,1,7,'#fff3bd');
  if(Math.sin(t*3)>.4)r(x-21,star-5,1,1,'#fff7dd')
 }
 // Printed scraps share the issue's red ink. Draw in integer rows to keep
 // the type crisp as the loose edge lifts in the draught.
 const vignettes={
  hall:['.rr.rr.','rrrrrrr','rwwrwwr','rrrrrrr','.r...r.','..rrr..'],
  dock:['..k.k..','k.k.k.k','k.....k','..kkk..','.kkkkk.','.kk.kk.'],
  loft:['...k...','..kk...','.kkkk..','rrrrrrr','.kwkwk.','..kkk..']
 };
 function paper(x,y,t,room){
  const sea=room==='dock',desk=room==='hall';
  const h=desk?15:12,lean=desk?-1:sea?1:-1;
  const lift=Math.round(Math.max(0,Math.sin(t*(sea?3.5:2.2)))*(sea?3:1));
  const ink={k:'#462535',r:'#a32e24',w:'#ffebae'};
  const shade=desk?'#d18a43':sea?'#bb8161':'#a5887d';
  const lit=desk?'#ffdf95':sea?'#ffdc9b':'#f6dfbd';
  g.save();g.translate(x,y);
  r(-10,-4,21,5,'#210f24aa');r(-7,1,16,1,'#200b2280');
  // Bend both the print and the torn edge with the sheet.
  function dot(u,v,c){
   const dx=Math.round(lean*(v-h/2)*.24);
   const dy=Math.round(lean*(9-u)*.075-lift*Math.max(0,1-v/5)*u/18);
   r(u-9+dx,v-h+dy,1,1,c)
  }
  for(let v=-1;v<=h;v++){
   const nick=v===3||v===8?1:0;
   for(let u=nick-1;u<=18;u++){
    if((u<0&&v<1)||u+v>h+15)continue;
    const grain=(u*19+v*13+u*v)%23;
    dot(u,v,u<nick||u===18||v<0||v===h?'#49202a':
     v===0||u===16?'#fff3c2':u===nick||v===h-1||u===17||grain===0?shade:
     u===9||grain<4?'#e4b575':lit)
   }
  }
  for(let u=2;u<16;u++){
   dot(u,1,ink.r);
   if(u!==5&&u!==11)dot(u,2,'#ca4a28');
   if(desk)dot(u,12,shade)
  }
  vignettes[room].forEach((row,j)=>[...row].forEach((ch,i)=>{
   if(ink[ch])dot(i+2,j+4,ink[ch])
  }));
  [5,4,5,3].forEach((n,j)=>{
   for(let i=0;i<n;i++)if(i+j!==3)dot(11+i,4+j*2,'#875042')
  });
  for(let j=0;j<4;j++)for(let i=0;i<=j;i++)
   dot(17-j+i,h-4+j,i===j?'#874432':i===1?'#fff9d6':'#edac59');
  const twinkle=Math.sin(t*3);
  if(twinkle>0){
   g.globalAlpha=twinkle;
   r(-11,-h-2,5,1,'#ffcb65');r(-9,-h-4,1,5,'#ffedaa');r(-9,-h-2,1,1,'#fff')
  }
  g.restore()
 }
 function answerBell(age){
  if(!(age>=0&&age<4.2))return;
  g.save();
  for(const x of [369,381,387,393]){
   const pulse=Math.max(0,Math.sin((age-(x-369)*.014)*5));
   if(age<1.6)moonlight.gleam(g,x,75,12,'rgba(255,182,61,'+pulse*.8+')')
  }
  for(let i=0;i<5;i++){
   const u=age-.14*i;
   if(u<0)continue;
   g.globalAlpha=Math.min(1,u*7,Math.max(0,3.8-u));
   const x=347+i*6-Math.round(44*u),y=38+i*5-Math.round(12*u+4*Math.sin(u*3+i));
   const wing=Math.round(3*Math.sin(u*11+i));
   r(x-1,y,4,1,'#daefff');
   for(const d of [-1,1])for(let j=1;j<=4;j++)r(x+d*(j+1),y+Math.round(j*wing/4),1,1,j===4?'#5c8bb7':'#efffff')
  }
  g.restore()
 }
 // Light only the character's opaque pixels. Project its silhouette from the boots.
 const sprite=document.createElement('canvas'),shade=document.createElement('canvas');
 sprite.width=shade.width=72;sprite.height=shade.height=64;
 const body=sprite.getContext('2d'),shadow=shade.getContext('2d');
 function traveller(room,hero,t){
  const x=Math.round(hero.x+hero.drift),y=Math.round(hero.y);
  const age=t-(hero.reach??-10);
  const reach=age>=0&&age<.55?Math.sin(age*Math.PI/.55):0;
  body.clearRect(0,0,72,64);
  actors(body,'hero',36,60,t,hero.walk,hero.dir,0,false,hero.boost>0,{reach});
  const source=room==='hall'?44:room==='dock'?262:233;
  const dx=x-source,warm=room==='hall'||room==='dock'&&x<110;
  const strength=Math.exp(-Math.abs(warm&&room==='dock'?x-74:dx)/90);
  shadow.clearRect(0,0,72,64);shadow.drawImage(sprite,0,0);
  shadow.globalCompositeOperation='source-in';shadow.fillStyle='#160f20';shadow.fillRect(0,0,72,64);
  shadow.globalCompositeOperation='source-over';
  g.save();g.translate(x,y-2);
  g.globalAlpha=.18+strength*.28;
  g.transform(.86,0,-Math.tanh(dx/90)*.44,-.38,0,0);
  g.drawImage(shade,-36,-60);g.restore();
  g.fillStyle='#150c1ea8';g.beginPath();g.ellipse(x,y-1,hero.walk?13:11,2.5,0,0,7);g.fill();
  body.save();body.globalCompositeOperation='source-atop';
  const side=Math.sign(warm&&room==='dock'?x-74:dx)||1;
  const light=body.createLinearGradient(36-side*14,13,36+side*7,48);
  light.addColorStop(0,warm?'#ffab38':'#71eaff');light.addColorStop(1,'transparent');
  body.globalAlpha=strength*(warm?.49+.07*Math.sin(t*7):.4);body.fillStyle=light;
  body.fillRect(0,0,72,64);body.restore();g.drawImage(sprite,x-36,y-60)
 }
 function draw(room,objects,hero,t,s,mark,catAwake,escape){
  g.clearRect(0,0,400,208);
  const celebrating=s.gifts.length===7;
  atmosphere(g,room,t);
  if(celebrating)celebration.draw(g,room,t);
  if(room==='dock'&&t)answerBell(t-hero.shipBell);
  if(room==='hall'){
   decor.rug();sevenLights.lanterns(g,s.gifts,t);
   g.save();g.globalCompositeOperation='lighter';
   const glow=g.createRadialGradient(44,110,1,44,110,34);
   glow.addColorStop(0,'rgba(255,135,20,'+(.14+.06*Math.sin(t*7))+')');glow.addColorStop(1,'#ff912000');g.fillStyle=glow;g.fillRect(8,70,75,77);
   for(let i=0;i<9;i++)r(43+Math.sin(i*31+t)*6,123-(i*11+t*13)%26,1,1,'#fb842e');
   g.restore()
  }

  if(mark){
    const pulse=1+Math.sin(t*9)*.2;
    g.strokeStyle='#ffce85';
    g.beginPath();
    g.ellipse(mark.x,mark.y,8*pulse,3*pulse,0,0,7);
    g.stroke();
    r(mark.x-1,mark.y-1,2,2,'#fff2bf')
  }
  const page=objects.find(o=>o.id==='page');
  if(page)paper(page.x,page.y,t,room);
  const glint=objects.find(o=>['ember','ripple','shade'].includes(o.id));
  if(glint){
   const {x,y,id}=glint;
   if(id==='shade')for(let i=-1;i<=1;i++)decor.candle(x+i*7,y-4+Math.abs(i)*2,t);
   moonlight.gleam(g,x,y-10,15,'#ab83ffa3');
   moonlight.star(g,x,y-10,6+2*Math.sin(4*t),'#ffeaff')
  }
  if(room==='hall'&&s.guard){
   r(331,135,18,2,'#170f1d99');
   mechanic.machine(g,340,136,t,true,t-(hero.greeted??-Infinity))
  }
  const cast=objects.filter(o=>['kobold','vespera','smith','raccoon','bard','cat','goblin'].includes(o.id));
  for(const a of [...cast,hero].sort((a,b)=>a.y-b.y)){
   if(a===hero&&hero.fall)actors.stumble(g,a.x,a.y,hero.dir,hero.fall);
   else if(a===hero&&hero.lizard)kobold.lizard(g,a.x,a.y,t,a);
   else if(a===hero){
    traveller(room,hero,t)
   }
   
   else {
    if(a.id==='kobold')kobold.draw(g,a.x,a.y,t);
    if(a.id==='vespera')vespera.draw(g,a.x,a.y,t);
    if(a.id==='goblin')goblin.draw(g,a.x,a.y,t,0,false,a.pose);
    if(a.id==='cat')decor.manuscript(a.x,a.y,t,cat,s.gifts.includes(6),catAwake,hero.x);
    if(a.id==='smith')decor.repair(a.x,a.y,t,!!s.guard);
    if(a.id==='bard')decor.counter(a.x,a.y,t);
    if(a.id==='raccoon')paketych.draw(g,a.x,a.y,t);
    const index={kobold:1,vespera:5,goblin:3,cat:6,smith:0,raccoon:4,bard:2}[a.id];
    if(!s.gifts.includes(index)){
     const y=a.y-(a.id==='raccoon'?63:a.id==='bard'?43:a.id==='cat'?56:60)+Math.round(Math.sin(t*3));
     const x=a.x;
     g.fillStyle='#422731';g.beginPath();g.arc(x,y,5,0,7);g.fill();
     r(x-1,y-3,2,4,'#ffda78');r(x-1,y+2,2,1,'#ffda78')
    }
   }
  }
  if(escape)goblin.draw(g,escape.x,escape.y,t,escape.progress);
 }
 return {draw,icon:relics.icon,cat,mug:decor.mug};
})();
