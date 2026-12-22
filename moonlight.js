// Rituals use a 420 × 280 logical stage. The die is an icosahedron in camera space.
const moonlight=(()=>{
 const tau=2*Math.PI,{sin,cos}=Math;
 const clamp=x=>Math.max(0,Math.min(x,1));
 const smooth=x=>clamp(x)**2*(3-2*clamp(x));
 function path(g,points,fill,edge,width=1){
  g.beginPath();for(const [x,y] of points)g.lineTo(x,y);g.closePath();
  if(fill){g.fillStyle=fill;g.fill()}
  if(edge){g.lineWidth=width;g.strokeStyle=edge;g.stroke()}
 }
 function gleam(g,x,y,r,color){
  const light=g.createRadialGradient(x,y,0,x,y,r);
  light.addColorStop(0,color);light.addColorStop(1,'transparent');
  g.fillStyle=light;g.fillRect(x-r,y-r,r*2,r*2)
 }
 function star(g,x,y,r,color){
  path(g,Array.from({length:8},(_,i)=>[x+cos(i*tau/8)*r*(i%2?.24:.68),y+sin(i*tau/8)*r*(i%2?.24:1)]),color)
 }
 function sky(g,t){
  g.clearRect(0,0,420,280);
  gleam(g,210,140,196,'#7138a989');
  g.save();g.translate(210,140);
  for(let i=0;i<96;i++){
   const a=i*2.4,r=60+(i*83%159);
   star(g,cos(a)*r,sin(a)*r,1.9+1.6*sin(i+7*t),'#e8dbffa3')
  }
  g.scale(1,.93);g.rotate(t*.32);
  for(let i=0;i<72;i++){
   g.rotate(tau/72);g.fillStyle=i%6?'#cc97ed65':'#fbd699bb';g.fillRect(0,-133,1,i%6?3:9)
  }
  g.restore()
 }
 // Two staggered pentagons and the poles. Number opposing faces to sum to 21.
 const rings=[0,1].map(j=>Array.from({length:5},(_,i)=>{
  const a=tau*(i+j*.5)/5;
  return [2*cos(a),2*sin(a),j?-1:1]
 }));
 const [A,B]=rings,faces=[];
 for(let i=0;i<5;i++){
  const j=(i+1)%5;
  faces.push([[0,0,Math.sqrt(5)],A[i],A[j]],[A[i],A[j],B[i]])
 }
 for(const face of faces.slice().reverse())faces.push(face.map(v=>v.map(n=>-n)));
 const unit=v=>v.map(n=>n/Math.hypot(...v));
 const dot=(a,b)=>a.reduce((s,n,i)=>s+n*b[i],0);
 function roll(g,p,value){
  sky(g,p);
  const target=faces[value-1];
  const Z=unit(target[0].map((_,i)=>target.reduce((s,v)=>s+v[i],0)));
  const X=unit(target[2].map((n,i)=>n-target[1][i]));
  const Y=unit(target[0].map((n,i)=>target[1][i]+target[2][i]-2*n));
  const spin=(1-p)**2,fall=clamp(p/.85);
  const bounce=Math.abs(sin(fall*Math.PI*4))*(1-fall)**1.5;
  const x=210-118*spin,y=143-62*bounce;
  g.save();g.translate(x,232);g.scale(1,.14);gleam(g,0,0,102,'#080316');g.restore();
  gleam(g,x,y,128,'#aa76ff91');
  const rot=(a,b,t)=>[a*cos(t)-b*sin(t),a*sin(t)+b*cos(t)];
  const project=v=>{
   let a=dot(v,X),b=dot(v,Y),c=dot(v,Z);
   [a,c]=rot(a,c,spin*14.8);[b,c]=rot(b,c,spin*20.1);[a,b]=rot(a,b,-spin*8+.1*bounce);
   const k=(39+5*bounce)/(1-c*.064);
   return [x+a*k,y+b*k,c]
  };
  const landing=smooth((p-.75)*4);
  const hue=value===1?352:value===20?41:263;
  const tint=263+(hue-263)*landing;
  const polys=faces.map((f,i)=>{
   const [a,b,c]=f.map(project);
   const depth=(a[2]+b[2]+c[2])/3;
   return {i,a,b,c,depth}
  }).sort((a,b)=>a.depth-b.depth);
  g.lineJoin='round';
  for(const {a,b,c,i,depth} of polys){
   if(depth<-.4)continue;
   const pts=[a,b,c],selected=i+1===value;
   const l=20+depth*12+(x-a[0])*.13+(y-a[1])*.08;
   const gradient=g.createLinearGradient(a[0],a[1],(b[0]+c[0])/2,(b[1]+c[1])/2);
   gradient.addColorStop(0,'hsl('+tint+' 70% '+(l+18)+'%)');
   gradient.addColorStop(1,'hsl('+(tint-17)+' 66% '+Math.max(9,l-10)+'%)');
   path(g,pts,gradient,'#ffdea4',1.8);
   const u=(a[0]+b[0]+c[0])/3,v=(a[1]+b[1]+c[1])/3;
   path(g,pts.map(([m,n])=>[u+(m-u)*.86,v+(n-v)*.86]),null,'#ffefcb66');
   if(depth<.47)continue;
   g.save();
   const flip=(b[0]-c[0])*(a[1]-v)-(b[1]-c[1])*(a[0]-u)<0?-1:1;
   g.transform(flip*(c[0]-b[0])/100,flip*(c[1]-b[1])/100,(u-a[0])/58,(v-a[1])/58,u,v);
   g.fillStyle='#fff4cc';g.shadowColor='#210937';g.shadowBlur=4;
   g.font='bold 31px Georgia';g.textAlign='center';g.fillText(i+1,0,10);g.restore();
   if(selected&&landing)for(const [m,n] of pts)star(g,m,n,9*landing,'#fffada')
  }
  if(landing)for(let i=0;i<19;i++){
   const a=i*2.4,r=75+landing*(37+i%6*11);
   star(g,x+cos(a)*r,y+sin(a)*r,(1-landing)*8,value===1?'#ff8b89':'#ffeeb1')
  }
 }
 const border=Array.from({length:24},(_,i)=>[82*sin(i*tau/24),-111*cos(i*tau/24)]);
 const seams=[[[0,0],[-13,-30],[3,-55],[-5,-83],border[0]],
 [[0,0],[24,4],[32,28],[55,38],border[8]],
 [[0,0],[-14,24],[-42,20],[-54,47],border[16]]];
 // A separate portrait drawn on a 72 × 96 grid in the silvered glass.
 function portrait(g,t){
  g.save();g.scale(2.32,2.32);g.translate(-36,-48);
  const r=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
  function poly(c,...v){
   const rows=v.filter((_,i)=>i%2);
   for(let y=Math.min(...rows);y<Math.max(...rows);y++){
    const hits=[];
    for(let i=0,j=v.length-2;i<v.length;j=i,i+=2){
     const a=v[i+1],b=v[j+1];
     if((a>y)!==(b>y))hits.push(Math.round(v[i]+(y-a)*(v[j]-v[i])/(b-a)))
    }
    hits.sort((a,b)=>a-b);
    for(let i=0;i<hits.length;i+=2)r(hits[i],y,hits[i+1]-hits[i],1.16,c)
   }
  }
  const ink='#1c102b',shade='#542042',red='#993348',copper='#d35a3d',sun='#ffab58',cream='#ffeaad';
  const blue='#163250',green='#117074',mint='#55ccac',skin='#ffae74',rose='#cb5650';
  const dusk=g.createLinearGradient(0,0,0,94);
  ['#101133','#373277','#a05775','#fca059'].forEach((c,i)=>dusk.addColorStop(i/3,c));
  r(0,0,72,96,dusk);
  for(let i=0;i<38;i++)r((i*37)%70,3+i*19%46,1,1,'#ffdea6aa');
  for(const x of [6,14,55,64]){
   r(x,5,2,70,'#201c43');r(x+1,19,1,52,'#965576')
  }
  for(const y of [16,36,55])r(0,y,72,2,'#241737');
  gleam(g,37,32,31,'#ff9b5877');
  // Side ponytail and the back of the hair.
  poly(ink,23,26,12,22,6,26,3,36,6,51,2,58,8,56,11,52,10,64,16,58,19,49,15,37,24,34);
  poly(red,20,27,12,24,7,27,5,34,8,48,6,54,10,49,11,40,14,52,13,58,17,50,13,34,21,32);
  poly(copper,18,26,12,25,7,29,6,35,10,31,16,29);
  r(15,26,4,9,'#ffd56d');r(16,26,1,8,cream);
  poly(ink,15,39,16,26,23,17,35,12,48,14,57,20,62,31,61,51,65,66,54,73,17,70,12,60);
  poly(shade,19,31,58,30,58,56,62,65,47,61,17,65);
  // Velvet mantle with two rows of braid.
  poly(ink,0,96,5,75,14,68,28,63,29,51,46,51,47,63,62,68,72,79,72,96);
  poly(blue,2,96,8,76,19,68,32,62,46,63,64,72,71,96);
  poly(green,6,96,11,76,24,68,38,78,56,68,63,73,68,96,51,91,47,96,25,96,24,84,17,93);
  poly(rose,30,54,45,54,45,66,37,73,28,66);
  poly(skin,32,61,38,64,44,61,44,67,37,72,32,68);
  for(const side of [1,-1]){
   g.save();if(side<0){g.translate(74,0);g.scale(-1,1)}
   poly(ink,17,66,22,59,31,62,37,71,37,81,21,74);
   poly(green,19,65,23,60,30,63,37,72,37,78,23,73);
   poly(mint,19,65,23,60,30,63,36,71,26,65);
   poly(sun,17,68,19,68,26,74,37,77,37,79,25,76);
   poly('#299b8d',10,77,17,72,25,77,17,76,10,84);
   g.restore()
  }
  poly(sun,37,71,43,77,37,85,31,77);poly(blue,37,73,41,77,37,82,33,77);
  poly(mint,37,74,40,77,37,80,34,77);r(36,75,2,2,cream);
  // Warm reflected light, blush, eyelashes and amber catchlights.
  poly(rose,21,30,56,30,55,49,50,56,41,63,34,63,24,55,20,46);
  poly(skin,22,34,53,30,52,48,48,55,40,61,35,61,25,54,22,46);
  poly('#ffd193',24,39,31,38,41,32,48,37,50,46,46,51,42,49,36,51,30,48,25,48);
  for(const x of [26,42]){
   r(x-1,48,7,2,'#fa8865');r(x,48,2,1,'#ffb986');
   poly('#833745',x-1,38,x+3,36,x+8,37,x+8,38,x+3,37,x-1,39);
   if(t<.36){r(x,45,7,1,ink);r(x+2,46,4,1,ink);continue}
   r(x,41,8,5,'#fff0cc');r(x+1,40,6,7,cream);
   r(x+1,41,5,6,ink);r(x+2,45,3,2,'#ab5035');r(x+2,46,2,1,sun);
   r(x-1,40,9,2,ink);r(x+1,39,5,1,ink);r(x+1,42,2,2,'#fffde6')
  }
  r(37,49,2,1,'#e7815c');r(35,54,6,1,'#8e3841');r(34,53,1,1,rose);r(41,53,1,1,rose);r(36,55,4,1,'#ff9474');
  // Layered fringe and rim light.
  poly(red,16,36,18,25,24,18,35,14,47,16,56,21,60,30,59,51,56,59,53,44,48,31,44,27,39,34,30,37,34,32,26,36,21,44,21,55,17,48);
  poly(copper,17,32,20,24,27,18,37,15,46,17,53,21,43,19,35,20,26,26,31,25,20,35);
  poly(copper,32,31,41,21,45,21,41,29,34,34,37,29);
  poly('#f17c48',47,19,55,23,59,31,59,40,56,36,54,29);
  poly(shade,47,25,55,33,56,49,60,59,56,56,52,45,51,33);
  poly(shade,19,44,25,34,23,50,27,58,21,53);
  poly(sun,20,24,27,18,35,16,28,20,26,23,25,21);
  r(37,16,5,1,sun);r(19,27,2,3,sun);r(54,24,2,2,sun);
  for(const x of [20,55]){r(x,51,1,4,sun);r(x-1,55,3,3,cream);r(x,57,1,2,sun)}
  // Seven candles frame the reflection.
  for(const [x,y] of [[6,58],[65,56],[12,71],[59,70],[21,79],[50,81],[34,87]]){
   const h=Math.round(sin(t*29+x)*1.3);
   r(x-2,y+2,5,30,'#a24a44');r(x-1,y+2,3,30,'#ed9966');r(x-2,y+2,5,1,cream);
   gleam(g,x,y,13+h,'#ff9416c4');
   poly('#ffac33',x-2,y,x+h,y-7,x+2,y-1,x,y+2);r(x-1,y-2,2,3,'#fffad1')
  }
  g.restore()
 }
 function memory(g,t,ending){
  const fracture=ending==='break',f=smooth((t-.05)/.55);
  // Split the actual image along radial fractures, then scatter it.
  function glass(){
   g.save();path(g,border);g.clip();portrait(g,t);
   const edge=g.createRadialGradient(0,-6,37,0,0,110);
   edge.addColorStop(0,'#908cff08');edge.addColorStop(1,'#2c124a99');
   g.fillStyle=edge;g.fillRect(-90,-120,180,240);
   g.rotate(.45);g.fillStyle='#fffcff26';
   const x=-130+190*smooth(t);
   g.fillRect(x,-150,12,300);g.fillRect(x+17,-150,3,300);g.fillRect(x-114,-150,6,300);g.restore()
  }
    const ray=j=>[[17*sin(j*tau/12)+5, -24*cos(j*tau/12)],[43*sin(j*tau/12)-4,-58*cos(j*tau/12)],border[j*2%24]];
  if(fracture&&t>.29){
   const d=clamp((t-.29)/.71);
   for(let i=0;i<12;i++){
    const a=(i+.5)*tau/12-Math.PI/2,r=d*(75+34*sin(i*43));
    g.save();g.translate(r*cos(a),r*sin(a)+d*d*135);g.rotate(d*sin(7*i)*1.7);g.globalAlpha=1-d*d;

    const piece=[[0,0],...ray(i),border[i*2+1],...ray(i+1).reverse()];
    path(g,piece,null,'#fffbea',2);g.clip();glass();g.restore()
   }
   gleam(g,0,0,170,'rgba(255,235,216,'+Math.max(0,1-d*5)+')');
   for(let i=0;i<45;i++){
    const a=i*2.4,r=d*(100+i%7*21);
    star(g,cos(a)*r,sin(a)*r+d*d*68,4*(1-d),'#fffce2')
   }
   if(d>.32){
    const glow=smooth((d-.32)/.54);
    g.save();g.scale(glow,glow);g.rotate((glow-1)*1.5);
    gleam(g,0,0,94,'#ce85ffc9');
    for(let i=0;i<12;i++){
     g.rotate(tau/12);star(g,0,59,3+2*sin(12*d+i),'#ffd888')
    }
    for(const [w,h,c] of [[36,44,'#722f49'],[32,41,'#ffe6a3'],[28,36,'#643886'],[20,30,'#ae83f5']])
     path(g,[[0,-h],[w,-6],[0,h],[-w,-6]],c);
    path(g,[[0,-30],[20,-6],[0,30]],'#784ac4');
    star(g,0,-1,22,'#fff7dd');g.restore()
   }
  }else{
   g.save();g.globalAlpha=fracture?1:f;glass();g.restore()
  }
  if(fracture&&t<=.29){
   for(let i=0;i<Math.floor(t*40);i++){
    g.beginPath();g.moveTo(0,0);for(const [x,y] of ray(i))g.lineTo(x,y);
    g.strokeStyle='#fff5ee';g.lineWidth=.85;g.stroke()
   }
  }
  const color={peek:'#fa8ba6',give:'#ffcc71',ask:'#b4e1fe',share:'#96ffe4',break:'#ffc3a0'}[ending];
  for(let i=0;i<24;i++){
   const a=i*2.4+t*(ending==='peek'?-1:1),r=98+24*sin(i*7+t*4);
   star(g,cos(a)*r*1.35,sin(a)*r,2+1.6*sin(i+15*t),color)
  }
  if(fracture&&t>.29)return;
  // Echo the choice with a pair of lights, falling snow, embers or a warning pulse.
  for(const side of [-1,1]){
   if(ending==='share'){
    const a=side*t*tau*1.25;
    for(let j=0;j<20;j++){
     const x=sin(a-side*j*.026)*105,y=cos(a-side*j*.026)*126;
     star(g,x,y,6-j*.29,color);if(!j)gleam(g,x,y,22,'#9bfff2')
    }
   }else if(ending==='peek'){
    gleam(g,side*92,8,79,'rgba(250,46,99,'+(.18+.16*sin(23*t))+')')
   }else if(!fracture){
    for(let j=0;j<20;j++){
     const x=side*(98+87*Math.abs(sin(j*7.9+side))+6*sin(j+9*t));
     const y=((j*53+t*(ending==='ask'?164:-200)+280)%280)-140;
     star(g,x,y,2+j%4,color);
     if(j%4===0)gleam(g,x,y,13,color+'77')
    }
   }
  }
  for(const sign of [-1,1]){
   g.save();g.scale(sign,sign);
   for(let i=-1;i<=1;i++){
    const x=i*18,y=113-Math.abs(i)*2;
    path(g,[[x-7,y],[x,y-8],[x+7,y],[x,y+13]],'#803d39','#ffca74',2);
    path(g,[[x-4,y],[x,y-6],[x+4,y],[x,y+8]],color);
    star(g,x-1,y-3,3,'#fff9ce')
   }
   g.restore()
  }
 }
 function mirror(g,p){
  sky(g,p*2);
  g.save();g.translate(210,140);
  const seal=smooth((p-.7)/.24);
  gleam(g,0,0,150,'rgba(189,146,255,'+(.35+.4*seal)+')');
  for(let i=0;i<3;i++){
   const a=(i+.5)*tau/3-Math.PI/2;
   const f=1-smooth((p-.14-i*.105)/.39);
   g.save();g.translate(76*f*cos(a),32*f*sin(a)+7*f*sin(20*p+i));g.rotate((i-1.3)*f*.48);g.scale(1-.21*f,1-.21*f);
   const shard=[...seams[i],...border.slice(8*i+1,8*i+8),...seams[(i+1)%3].slice().reverse()];
   const glass=g.createLinearGradient(-59,-92,59,94);
   ['#251c56','#6266c5','#cfcbff','#7960b3','#261f56','#644a8c'].forEach((c,j)=>glass.addColorStop(j/5,c));
   path(g,shard,glass,'#f3d9ff',2);
   g.clip();
   for(let j=0;j<34;j++)star(g,77*sin(j*27),97*cos(j*61),2+sin(j+22*p),'#fffdec');
   g.rotate(.36);g.fillStyle='#f8feff65';g.fillRect(185-400*p,-175,18,350);g.fillRect(211-400*p,-175,5,350);
   g.restore()
  }
  if(seal){
   g.save();g.globalAlpha=seal;
   for(const [scale,color,w] of [[1.07,'#6c4263',10],[1.09,'#ffcf83',2],[1.04,'#d39252',4],[1,'#fff7c0',2]]){
    path(g,border.map(([x,y])=>[x*scale,y*scale]),null,color,w)
   }
   for(const [x,y] of border)star(g,x*1.07,y*1.07,Math.abs(x*y)<1?15:4,'#fff0ac');
   gleam(g,0,0,100,'#fffce7');
   path(g,border.map(([x,y])=>[x*.99,y*.99]));g.clip();
   star(g,0,0,28,'#fff9bd');
   g.restore()
  }
  for(let i=0;i<72;i++){
   const a=i*2.4+p*3,r=(1-smooth(p/.77))*177+19+i%7*9+seal*97;
   star(g,cos(a)*r,sin(a)*r,1+i%4,i%2?'#ffce87':'#ddceff')
  }
  gleam(g,0,0,195,'rgba(255,244,226,'+Math.max(0,1-Math.abs(p-.77)*15)+')');
  g.restore()
 }
 function ending(g,t,key){
  const broken=key==='break'&&t>.29;
  if(broken)sky(g,2+t);else mirror(g,1);
  g.save();g.translate(210,140);memory(g,t,key);g.restore()
 }
 function animate(canvas,paint,seconds,cues,done){
  const g=canvas.getContext('2d');canvas.width=840;canvas.height=560;g.scale(2,2);
  const start=performance.now(),short=seconds===0||matchMedia('(prefers-reduced-motion: reduce)').matches;
  let cue=0;
  function tick(now){
   if(!canvas.isConnected||!canvas.closest('dialog').open)return;
   const p=short?1:clamp((now-start)/(seconds*1000));
   while(cue<cues.length&&p>=cues[cue][0]){
    const [,id,n]=cues[cue++];if(!short)music.effect(id,n)
   }
   paint(g,p);
   if(p<1)requestAnimationFrame(tick);else done()
  }
  tick(start)
 }
 return {roll,mirror,ending,animate,star,gleam}
})();
