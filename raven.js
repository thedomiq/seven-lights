// The three shadows are articulated at the shoulders. All coordinates use
// the same 480 × 340 frame for rendering, mouse picking and touch input.
function ravenWindow({canvas,box,note,q,save,sound,reduced,finish}){
 const W=480,H=340,cx=240,cy=114,tau=Math.PI*2;
 const goals=[4,2,3],mid=[84,240,396],step=18;
 const gold='#ffd581',brass='#a3572c',dark='#190f25',cream='#fff8ce';
 const gems=['#45f1da','#ff708b','#c099ff'];
 const clamp=v=>Math.max(0,Math.min(6,v));
 const xAt=(i,n)=>mid[i]+(n-3)*step;
 canvas.width=W*2;canvas.height=H*2;
 const g=canvas.getContext('2d');g.scale(2,2);
 const bg=document.createElement('canvas');bg.width=canvas.width;bg.height=canvas.height;
 const b=bg.getContext('2d');b.scale(2,2);
 const loft=new Image();
 function rect(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
 function ellipse(c,x,y,w,h,col,edge,lw=1){
  c.beginPath();c.ellipse(x,y,w,h,0,0,tau);
  if(col){c.fillStyle=col;c.fill()}
  if(edge){c.lineWidth=lw;c.strokeStyle=edge;c.stroke()}
 }
 function gem(c,x,y,size,color){
  c.save();c.translate(x,y);c.rotate(Math.PI/4);
  rect(c,-size,-size,size*2,size*2,dark);size-=1;
  rect(c,-size,-size,size*2,size*2,color);rect(c,-size,-size,size,1,cream);c.restore()
 }
 function paintBackdrop(){
  rect(b,0,0,W,H,'#151126');
  if(loft.naturalWidth)b.drawImage(loft,-220,0,780,390);
  rect(b,0,0,W,H,'#110e2a56');
  const sky=b.createRadialGradient(cx,cy,80,cx,cy,260);
  sky.addColorStop(0,'#1c16622b');sky.addColorStop(1,'#0e071ea8');rect(b,0,0,W,H,sky);
  moonlight.gleam(b,cx,cy,162,'#75e4ff');
  for(const [r,col,w] of [[108,'#180f2e',4],[108,brass,2],[105,gold,1],[98,'#ffc460',1]]){
   ellipse(b,cx,cy,r,r,null,col,w)
  }
  for(let i=0;i<60;i++){
   const a=tau*i/60,x=cx+102*Math.cos(a),y=cy+102*Math.sin(a);
   if(i%5===0)gem(b,x,y,4,gold);else ellipse(b,x,y,1,1,gold)
  }
  const moon=b.createRadialGradient(cx-12,cy-16,14,cx,cy,96);
  moon.addColorStop(0,'#fffada');moon.addColorStop(.71,'#c8eef3');moon.addColorStop(.97,'#83cbdc');moon.addColorStop(1,'#eaffff');
  ellipse(b,cx,cy,96,96,moon,cream,2);
  for(let j=0;j<90;j++){
   const a=2.4*j,r=46+j%39;
   ellipse(b,cx+r*Math.cos(a),cy+r*Math.sin(a),2+j%10,1+j%9,j%2?'#609ad013':'#fffad62b')
  }
  // Carved oak sill and recessed brass sliders.
  rect(b,0,244,W,96,dark);
  for(let j=0;j<9;j++){
   rect(b,0,247+j*11,W,10,['#502532','#682f2a','#44202e'][j%3]);
   for(let k=0;k<23;k++)rect(b,(k*59+j*67)%W,247+j*11+k%10,7+k%21,1,k%2?'#240e224d':'#ed975735')
  }
  for(const y of [247,287,330]){
   rect(b,0,y,W,3,'#251227');rect(b,0,y,W,1,'#d9934b')
  }
  for(const x of mid){
   for(const [h,c] of [[10,dark],[8,brass],[7,'#efaa56'],[5,'#35192a'],[3,'#140c20']]){
    rect(b,x-57,309-h,114,2*h,c);
    for(const d of [-1,1])ellipse(b,x+d*57,309,h,h,c)
   }
   for(let j=-3;j<=3;j++)ellipse(b,x+step*j,309,3,3,'#88512e',gold);
   for(const d of [-1,1])gem(b,x+d*70,309,3,gold)
  }
  for(const x of [162,318]){rect(b,x-1,245,3,85,dark);rect(b,x,246,1,84,brass)}
 }
 paintBackdrop();loft.onload=paintBackdrop;loft.src='loft.png';
 const wing=new Path2D('M-6 10 Q-26 16 -45 1 L-32 2 Q-56 1 -68 -19 L-47 -11 Q-72 -22 -80 -43 L-55 -27 Q-72 -43 -69 -57 Q-52 -36 -32 -32 Q-16 -29 -7 -8 Z');
 const body=new Path2D('M-9 -14 Q-12 -32 1 -32 Q9 -33 12 -27 L23 -22 L12 -20 L7 -16 Q20 6 6 24 L16 46 L7 43 L0 52 L-8 43 L-16 46 L-6 23 Q-21 4 -9 -14Z');
 const contours=[wing,body,wing];
 function raven(i,offset,spread,guide,lit){
  g.save();g.translate(cx+(i===1?0:offset),cy+4+(i===1?offset:0));
  if(i===2)g.scale(-1,1);
  if(i!==1)g.rotate(spread);
  const path=contours[i];
  if(guide){
   g.fillStyle='#729ab54f';g.fill(path);g.lineWidth=1.5;g.strokeStyle='#4b6495';
   g.setLineDash([3,3]);g.stroke(path)
  }else{
   g.fillStyle=lit?'#181634':'#27213cda';
   g.shadowColor='#38205b80';g.shadowBlur=lit?2:8;g.fill(path);g.shadowBlur=0;
   const selected=grab?.i===i||(!grab&&hover===i);
   if(!lit){
    g.strokeStyle=selected?gems[i]:'#aa9dd790';g.lineWidth=selected?2:1;g.stroke(path)
   }
   if(lit){g.strokeStyle='#ffdd93';g.lineWidth=1.2;g.stroke(path)}
   if(i===1){
    gem(g,4,-26,2.4,gold);
    gem(g,0,6,6,gems[i])
   }else{
    for(let k=0;k<4;k++){
     g.beginPath();g.moveTo(-13,-3+k*3);g.quadraticCurveTo(-29,-20+k*7,-55+k*6,-27+k*10);
     g.strokeStyle=lit?'#585688':'#6b6181';g.lineWidth=1.4;g.stroke()
    }
    gem(g,-29,-17,3.8,gems[i])
   }
  }
  g.restore()
 }
 const pos=(q.raven||[0,5,6]).slice();
 let grab=null,hover=-1,active=0,won=null;
 function candle(i,t){
  const x=Math.round(xAt(i,pos[i])),lit=pos[i]===goals[i],focus=hover===i||grab?.i===i||active===i&&canvas.matches(':focus-visible');
  const sway=Math.sin(t*5+i)*2,h=19+Math.sin(t*9+i)*2;
  g.save();g.translate(x,278);
  const r=(...args)=>rect(g,...args);
  const ring=(y,w,c)=>ellipse(g,0,y,w,w*.23,c);
  ring(2,27,'#100921ba');
  moonlight.gleam(g,0,-18,75,focus?'#ff9337c0':'#ff92277d');
  // Holder: fluted base, narrow stem, drip tray and melted wax.
  for(const [y,w,c] of [[0,22,dark],[-2,21,brass],[-4,19,gold],[-5,16,'#7f3827'],[-6,13,'#dc7d39'],[-8,10,gold]])ring(y,w,c);
  r(-6,-18,12,10,dark);r(-5,-19,10,10,brass);r(-3,-19,3,10,cream);
  for(const [y,w,c] of [[-16,11,brass],[-19,15,gold],[-20,18,'#7c3d2c'],[-22,19,gold],[-23,16,'#a04b27']])ring(y,w,c);
  for(const [x,w,c] of [[-10,20,'#a9532d'],[-9,16,'#e49c50'],[-8,12,'#ffdc87'],[-6,5,'#fff6bb']])r(x,-53,w,30,c);
  ring(-53,10,'#fff6ba');ring(-53,6,'#df8b3c');
  for(const [a,d] of [[-9,7],[-4,15],[1,6],[5,11]]){
   r(a,-52,3,d,cream);ellipse(g,a+1.5,-52+d,1.5,2,cream)
  }
  r(-1,-60,2,8,'#3c1b19');
  gem(g,0,-13,5,gems[i]);
  moonlight.gleam(g,0,-64,51,'#ffaf2999');
  moonlight.gleam(g,0,-61,24,'#ff7821');
  for(const [w,k,c] of [[7,1,'#ff8f16'],[5,.8,'#ffdf67'],[3,.59,'#fffdeb']]){
   g.fillStyle=c;g.beginPath();g.moveTo(sway,-56-h*k);
   g.bezierCurveTo(w*1.7,-61,w*.5,-55,0,-55);g.bezierCurveTo(-w,-55,-w,-62,sway,-56-h*k);g.fill()
  }
  if(lit)moonlight.gleam(g,0,31,24,gems[i]);
  r(-3,4,6,25,dark);r(-1,4,2,25,gold);
  ellipse(g,0,31,12,12,dark,focus||lit?cream:brass,2);
  gem(g,0,31,8,lit||focus?gems[i]:'#77506a');
  if(focus)moonlight.star(g,0,31,6,cream);
  g.restore()
 }
 function paint(now){
  if(!box.isConnected||!box.closest('dialog')?.open)return;
  g.drawImage(bg,0,0,W,H);
  const t=reduced.matches?0:now/1000;
  let count=0;
  for(let i=0;i<3;i++)if(pos[i]===goals[i])count++;
  if(!grab&&count===3&&won===null){won=now;sound('star',4)}
  const u=won===null?0:reduced.matches?1:Math.min(1,(now-won)/1400);
  for(let j=0;j<22;j++){
   const x=(j*107)%W,y=(j*47)%200;
   if(Math.abs(x-cx)>116)moonlight.star(g,x,y,2.5+Math.sin(t*2+j),'#fff4bf')
  }
  if(!u)for(let i=0;i<3;i++)raven(i,0,0,true);
  g.save();g.translate(0,-u*u*96);
  for(const i of [0,2,1])raven(i,(pos[i]-goals[i])*15,i===1?0:Math.sin(u*11)*u*.6,false,pos[i]===goals[i]);
  g.restore();
  if(u){
   moonlight.gleam(g,cx,cy,125*u,'#fdfbff');moonlight.star(g,cx,cy,46*u,cream);
   gem(g,cx,cy,Math.max(1,18*u),'#b498fe')
  }
  for(let i=0;i<3;i++)candle(i,t);
  const label=['Двигай свечи или нажимай на деления.','Одна тень на месте.','Осталось совместить одну тень.','Ворон проснулся.'][count];
  if(note.textContent!==label)note.textContent=label;
  if(u===1){finish();return}
  requestAnimationFrame(paint)
 }
 function point(e){
  const b=canvas.getBoundingClientRect();
  return [(e.clientX-b.left)*W/b.width,(e.clientY-b.top)*H/b.height]
 }
 function settle(i,n){
  const v=Math.round(clamp(n)),changed=v!==pos[i]||v!==q.raven?.[i];
  pos[i]=v;q.raven=pos.slice();save();
  if(changed)sound(v===goals[i]?'star':'rune',i)
 }
 canvas.onpointerdown=e=>{
  if(grab||won!==null)return;
  const [x,y]=point(e);if(y<192)return;
  const i=active=Math.min(2,Math.max(0,Math.floor(x/160)));
  const d=x-xAt(i,pos[i]);if(y<285&&Math.abs(d)>32)return;
  grab={id:e.pointerId,i,offset:y<285||Math.abs(d)<12?d:0};
  canvas.setPointerCapture(e.pointerId);canvas.focus({preventScroll:true});
  if(!grab.offset)pos[i]=clamp(3+(x-mid[i])/step)
 };
 canvas.onpointermove=e=>{
  const [x,y]=point(e);
  if(!grab){hover=y>192?Math.min(2,Math.floor(x/160)):-1;canvas.style.cursor=hover<0?'default':'grab';return}
  if(e.pointerId!==grab.id)return;
  pos[grab.i]=clamp(3+(x-grab.offset-mid[grab.i])/step);canvas.style.cursor='grabbing'
 };
 canvas.onpointerup=canvas.onlostpointercapture=e=>{
  if(e.pointerId!==grab?.id)return;
  const i=grab.i;grab=null;settle(i,pos[i]);canvas.style.cursor='grab'
 };
 canvas.onpointerleave=()=>{hover=-1};
 canvas.onkeydown=e=>{
  if(grab||won!==null)return;
  if(['1','2','3'].includes(e.key)){active=Number(e.key)-1;return}
  if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
  e.preventDefault();settle(active,pos[active]+(e.key==='ArrowRight'?1:-1))
 };
 canvas.focus({preventScroll:true});requestAnimationFrame(paint)
}
