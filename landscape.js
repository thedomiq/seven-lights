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
 function paper(x,y,t){
  const top=Math.round(y-17+Math.sin(t*3)*2);
  r(x-7,top,14,17,'#724634');r(x-6,top,12,15,'#ffdea1');
  for(let i=0;i<3;i++)r(x-4,top+3+i*3,8-i,1,'#945535');
  r(x+1,top+10,4,4,'#bc4138');
  r(x-10,top-2,5,1,'#fffcb5');r(x-8,top-4,1,5,'#fffcb5')
 }
 function draw(room,objects,hero,t,s,mark,catAwake,escape){
  g.clearRect(0,0,400,208);
  const celebrating=s.gifts.length===7;
  atmosphere(g,room,t);
  if(celebrating)celebration.draw(g,room,t);
  if(room==='hall'){
   decor.rug();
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
  if(page)paper(page.x,page.y,t);
  const glint=objects.find(o=>['ember','ripple','shade'].includes(o.id));
  if(glint){
   const {x,y,id}=glint;
   if(id==='shade')for(let i=-1;i<=1;i++)decor.candle(x+i*7,y-4+Math.abs(i)*2,t);
   moonlight.gleam(g,x,y-10,15,'#ab83ffa3');
   moonlight.star(g,x,y-10,6+2*Math.sin(4*t),'#ffeaff')
  }
  if(room==='hall'&&s.guard){
   r(331,135,18,2,'#170f1d99');
   mechanic.machine(g,340,136,t)
  }
  const cast=objects.filter(o=>['kobold','vespera','smith','raccoon','sailor','cat','goblin'].includes(o.id));
  for(const a of [...cast,hero].sort((a,b)=>a.y-b.y)){
   if(a===hero&&hero.fall)actors.stumble(g,a.x,a.y,hero.dir,hero.fall);
   else if(a===hero&&hero.lizard)kobold.lizard(g,a.x,a.y,t);
   else if(a===hero){
    actors(g,'hero',hero.x+hero.drift,hero.y,t,hero.walk,hero.dir,0,false,hero.boost>0)
   }
   
   else {
    if(a.id==='kobold')kobold.draw(g,a.x,a.y,t);
    if(a.id==='vespera')vespera.draw(g,a.x,a.y,t);
    if(a.id==='goblin')goblin.draw(g,a.x,a.y,t,0,false,a.pose);
    if(a.id==='cat')decor.manuscript(a.x,a.y,t,cat,s.gifts.includes(6),catAwake,hero.x);
    if(a.id==='smith')decor.workbench(a.x,a.y,t);
    if(a.id==='sailor')decor.counter(a.x,a.y,t);
    if(a.id==='raccoon')paketych.draw(g,a.x,a.y,t);
    const index={kobold:1,vespera:5,goblin:3,cat:6,smith:0,raccoon:4,sailor:2}[a.id];
    if(!s.gifts.includes(index)){
     const y=a.y-(a.id==='raccoon'?63:a.id==='sailor'?43:60)+Math.round(Math.sin(t*3));
     g.fillStyle='#422731';g.beginPath();g.arc(a.x,y,5,0,7);g.fill();
     r(a.x-1,y-3,2,4,'#ffda78');r(a.x-1,y+2,2,1,'#ffda78')
    }
   }
  }
  if(escape)goblin.draw(g,escape.x,escape.y,t,escape.progress);
  if(room==='hall'){
   decor.table(5,192,76);
   decor.candle(13,192,t);
   decor.mug(29,195);
  }
 }
 return {draw,icon:relics.icon,cat,mug:decor.mug};
})();
