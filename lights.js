// The seven hooks belong to gifts, so the colour and position survive any quest order.
const sevenLights=(()=>{
 const colors=['#ff9544','#77efaf','#ff5574','#67cfff','#ffcf41','#bb90ff','#ff97cf'];
 const hooks=[83,107,135,174,197,221,243];
 const hall=new Image(),feast=new Image();
 hall.src='hall.png';feast.src='feast.png';
 const clamp=n=>Math.min(1,Math.max(0,n));
 let last=-1,litAt=-10;
 function kindle(id,t){last=id;litAt=t}
 function lanterns(g,gifts,t,ceremony=null){
  g.save();
  const r=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
  hooks.forEach((x,i)=>{
   const y=43,age=ceremony===null?(last===i&&t?t-litAt:10):ceremony-.22-i*.34;
   const on=gifts.includes(i)&&age>=0;
   const glow=on?clamp(age*5)*(.79+.12*Math.sin(t*5+i)+.09*Math.sin(t*8-i)):0;
   const c=colors[i],flash=on?Math.max(0,1-age/1.1):0;
   r(x-1,y-10,3,5,'#381b25');r(x,y-10,1,4,'#e19743');
   r(x-4,y-4,9,10,'#241322');r(x-3,y-5,7,12,'#41212b');
   r(x-2,y-6,5,2,'#9b4e27');r(x-1,y-6,2,1,'#ffd680');
   r(x-4,y-4,9,1,'#c87b35');r(x-3,y-2,7,7,'#75422c');
   r(x-2,y-2,5,7,on?c:'#292036');r(x-3,y+5,7,1,'#da913e');r(x,y+7,1,2,'#e7a549');
   r(x-2,y-2,1,4,on?'#fff4c2':'#645066');
   if(!on)return;
   g.save();g.globalCompositeOperation='lighter';g.globalAlpha=glow;
   moonlight.gleam(g,x,y+1,13+flash*18,c+'80');
   moonlight.gleam(g,x,y-5,16,c+'44');
   r(x-1,y+1,3,3,'#fff0ad');r(x+Math.round(Math.sin(t*5+i)),y-1,1,3,'#fffbc8');
   if(flash)for(let k=0;k<12;k++){
    const a=k*2.4,dist=(1-flash)*(14+k);
    g.globalAlpha=flash;
    r(x+Math.cos(a)*dist,y+Math.sin(a)*dist-age*8,1,2,c)
   }
   g.restore()
  });
  g.restore()
 }
 function bestow(card,id,still){
  const c=colors[id];
  card.style.setProperty('--spark',c);
  if(still)return;
  for(let i=0;i<24;i++){
   const star=document.createElement('i'),a=i*2.4,d=58+i%6*7;
   star.className='gift-spark';card.append(star);
   star.animate([{transform:'scale(0)',opacity:0},{opacity:1,offset:.26},
    {transform:'translate('+Math.round(Math.cos(a)*d)+'px,'+Math.round(Math.sin(a)*d-14)+'px) scale(.5)',opacity:0}],
    {duration:980+(i%5)*110,delay:i*16,easing:'ease-out'}).onfinish=()=>star.remove()
  }
 }
 function reveal(view,gifts,done){
  const layer=document.createElement('button'),canvas=document.createElement('canvas'),title=document.createElement('span');
  layer.className='kindling';layer.setAttribute('aria-label','Семь огней зажглись. Пропустить');
  title.textContent='Все семь огней зажглись';
  canvas.width=800;canvas.height=416;
  const g=canvas.getContext('2d');g.scale(2,2);g.imageSmoothingEnabled=false;
  layer.append(canvas,title);view.append(layer);
  const controls=[document.querySelector('header'),document.querySelector('.belt'),document.querySelector('#spots')];
  controls.forEach(el=>el.inert=true);
  const start=performance.now();
  function skip(e){if(e.key==='Escape')end()}
  function end(){
   if(!layer.isConnected)return;
   layer.remove();document.removeEventListener('keydown',skip);
   controls.forEach(el=>el.inert=false);done()
  }
  layer.onclick=end;document.addEventListener('keydown',skip);layer.focus({preventScroll:true});
  function frame(now){
   if(!layer.isConnected)return;
   const t=(now-start)/1000;
   if(t>=3.95){end();return}
   if(hall.naturalWidth)g.drawImage(hall,0,0,400,208);
   g.fillStyle='rgba(20,8,34,'+(.58-.34*clamp(t/2.5))+')';g.fillRect(0,0,400,208);
   lanterns(g,gifts,t,t);
   g.save();g.globalCompositeOperation='lighter';
   hooks.forEach((x,i)=>{
    const u=clamp((t-1.6-i*.12)/1.44);
    if(u<=0)return;
    for(let k=0;k<16;k++){
     const a=Math.max(0,u-k*.014),v=1-a;
     g.globalAlpha=(1-k/16)*Math.min(1,v*6);
     const px=x*v+200*a+Math.sin(a*Math.PI)*(i-3)*14,py=44+76*a-40*Math.sin(a*Math.PI);
     g.fillStyle=colors[i];g.fillRect(Math.round(px),Math.round(py),2,2);
     if(!k)moonlight.gleam(g,px,py,12,colors[i])
    }
   });
   g.restore();
   if(t>3.1){
    g.save();
    if(t>3.34&&feast.naturalWidth){
     g.globalAlpha=clamp((t-3.34)/.55);
     g.drawImage(feast,0,0,400,208)
    }
    g.globalAlpha=clamp((3.95-t)/.4);
    moonlight.gleam(g,200,120,(t-3.1)*510,'#ffe7a7');
    g.restore()
   }
   title.style.opacity=clamp((t-1.9)*3)*clamp((3.36-t)*3);
   layer.style.opacity=clamp(t*4);
   requestAnimationFrame(frame)
  }
  frame(start)
 }
 return {colors,lanterns,kindle,bestow,reveal}
})();

// Cursor hotspots follow the tip of the quill, speech tail, lens and compass.
(()=>{
 if(!matchMedia('(any-pointer:fine)').matches)return;
 const root=document.documentElement;
 const icons={
  walk:['k','kak','kwak','kwaak','kwaaak','kwaaaak','kwaaaaak','kwaaaaaak','kwaaakkkk','kwkakk','kk kaka','k  kak','    k'],
  talk:['  kkkkkkkkk',' kwwwwwwwwwk','kwwaaaaaaaawk','kwaaaaaaaaawk','kwaakakakaawk','kwaaaaaaaaawk',' kawwwwwwwwk','  kkawkkkkk','  kawk',' kak',' kk'],
  inspect:['   kkkkk','  kwawaak',' kwtttttak',' katwwttak',' katwtttak',' katttttak','  katttak','   kkkkaak','       kkak','        kbwk','         kbak','          kk'],
  path:['     k','    kwk','    kwk','   kwaak',' kkkwaakkk','kwwwwaaaabk',' kkkabakk','   kabak','    kbk','    kbk','     k']
 };
 for(const [id,rows] of Object.entries(icons)){
  const c=document.createElement('canvas');c.width=c.height=28;
  const g=c.getContext('2d'),pal={k:'#211225',a:'#ffbd51',w:'#fffbca',b:'#a56338',t:'#4aacae'};
  rows.forEach((row,j)=>[...row].forEach((ch,i)=>{if(ch!==' '){g.fillStyle=pal[ch];g.fillRect(i*2,j*2,2,2)}}));
  const hot={walk:'0 0',talk:'3 19',inspect:'10 8',path:'10 10'};
  root.style.setProperty('--cursor-'+id,'url('+c.toDataURL()+') '+hot[id])
 }
})();
