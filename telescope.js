// Wrap the painted star field at one full turn. Sky coordinates stay fixed while panning.
function telescope(area,node,open,reduced){
 const shell=node('section',undefined,'observatory'),lens=node('canvas'),nav=node('div'),label=node('h2');
 const signs=[
  ['Звёздный кот',[[-53,-35],[-26,-18],[22,-18],[49,-38],[50,4],[33,29],[0,41],[-35,30],[-50,6],[-53,-35]],[[ -23,3],[19,3],[0,16]]],
  ['Корона приливов',[[-62,-23],[-28,-5],[0,-44],[26,-4],[61,-25],[43,26],[-44,26],[-62,-23]],[[0,10]]],
  ['Летучий корабль',[[-60,14],[57,14],[32,36],[-34,36],[-60,14],[0,14],[0,-55],[39,1],[0,1],[-38,1],[0,-37]]],
  ['Двадцатая грань',[[0,-59],[52,-28],[52,30],[0,59],[-52,30],[-52,-28],[0,-59],[0,-22],[32,18],[-32,18],[0,-22],[-52,-28],[-32,18],[0,59],[32,18],[52,-28],[0,-22]]],
  ['Хранитель пакетов',[[-36,-12],[-34,-47],[-17,-47],[-16,-12],[16,-12],[17,-47],[34,-47],[36,-12],[49,32],[32,47],[-30,47],[-47,32],[-36,-12]],[[0,14]]]
 ];
 const pitch=224,W=pitch*signs.length,H=256;
 let seed=873,angle=0,target=0,grab=null;
 const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 lens.width=lens.height=H;lens.tabIndex=0;lens.setAttribute('aria-label','Панорама звёздного неба. Потяни или нажми стрелку влево или вправо.');
 const g=lens.getContext('2d'),field=node('canvas');field.width=W;field.height=H;
 const bg=field.getContext('2d');
 function halo(ctx,x,y,r,color){
  const grad=ctx.createRadialGradient(x,y,0,x,y,r);
  grad.addColorStop(0,color);grad.addColorStop(1,color.slice(0,7)+'00');ctx.fillStyle=grad;ctx.fillRect(x-r,y-r,2*r,2*r)
 }
 bg.fillStyle='#06132f';bg.fillRect(0,0,W,H);bg.globalCompositeOperation='lighter';
 const belt=x=>120+52*Math.sin(4*Math.PI*x/W)+22*Math.cos(10*Math.PI*x/W);
 for(let i=0;i<1700;i++){
  const x=rand()*W,y=belt(x)+(rand()+rand()-1)*88,r=4+rand()*43;
  for(const u of [x,x-W,x+W])if(u+r>=0&&u-r<W)
   halo(bg,u,y,r,y>belt(x)?'#62347512':'#12668213')
 }
 const stars=[];
 for(let i=0;i<6900;i++){
  const x=Math.floor(rand()*W),y=Math.floor(i<2400?rand()*H:belt(x)+(rand()+rand()-1)*55);
  bg.globalAlpha=rand()**3*.76+.08;bg.fillStyle=i%4?'#b4d7ff':'#ffe3bd';bg.fillRect(x,y,1,1);
  if(i<220)stars.push([x,y,rand()*6])
 }
 const turn=d=>{target=(Math.round(target/pitch)+d)*pitch};
 for(const d of [-1,1]){
  const b=node('button',d<0?'‹':'›');b.setAttribute('aria-label',d<0?'Повернуть влево':'Повернуть вправо');b.onclick=()=>turn(d);
  nav.append(b);if(d<0)nav.append(label)
 }
 shell.append(node('small','ЗВЁЗДНАЯ МАНСАРДА'),lens,nav,node('p','Потяни небо или поверни телескоп стрелками.'));
 area.replaceChildren(shell);open();area.parentElement.scrollTop=0;lens.focus({preventScroll:true});
 const keydown=e=>{if(shell.isConnected&&modal.open&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();turn(e.key==='ArrowLeft'?-1:1)}};
 lens.onpointerdown=e=>{grab=e.clientX;lens.setPointerCapture(e.pointerId);target=angle};
 lens.onpointermove=e=>{if(grab!==null){angle=target+=(grab-e.clientX)*H/lens.clientWidth;grab=e.clientX}};
 lens.onlostpointercapture=()=>{grab=null};
 const wrap=x=>((x+W/2)%W+W)%W-W/2;
 function star(x,y,r,c){
  halo(g,x,y,r*3,c+'88');g.fillStyle=c;
  g.fillRect(x-r,y,2*r+1,1);g.fillRect(x,y-r,1,2*r+1);g.fillStyle='#fffef1';g.fillRect(x-1,y-1,3,3)
 }
 const start=performance.now(),sound=music.observatory(),modal=shell.closest('dialog');
 let previous=0,lastTime=start,lastMeteor=-1;
 window.addEventListener('keydown',keydown);
 modal.addEventListener('close',()=>{window.removeEventListener('keydown',keydown);sound.close()},{once:true});
 function frame(now){
  if(!shell.isConnected||!modal.open)return;
  const t=reduced.matches?0:Math.max(0,now-start)/1000;
  const dt=Math.max(.001,Math.min(.08,(now-lastTime)/1000));
  angle+=(target-angle)*(reduced.matches?1:1-Math.exp(-9*dt));
  const speed=(angle-previous)/dt;
  if(Math.abs(speed)>6)sound.turn(speed);
  previous=angle;lastTime=now;
  const nearest=Math.round(angle/pitch),idx=(nearest%signs.length+signs.length)%signs.length;
  const caption=Math.abs(angle-nearest*pitch)<76?signs[idx][0]:'Млечный путь';
  if(label.textContent!==caption)label.textContent=caption;
  g.save();g.translate(128,128);
  g.beginPath();g.arc(0,0,113,0,7);g.clip();
  const left=Math.round(wrap(-angle));
  for(const x of [left-W,left,left+W])g.drawImage(field,x,-128);
  for(const [x,y,a] of stars){
   const u=wrap(x-angle);
   if(Math.abs(u)<114){g.globalAlpha=.5+.46*Math.sin(t*2+a);star(Math.round(u),y-128,2,'#9bdbff')}
  }
  g.globalAlpha=1;
  signs.forEach(([,points,extras=[]],i)=>{
   const x=wrap(i*pitch-angle);if(Math.abs(x)>185)return;
   g.save();g.translate(Math.round(x),0);g.beginPath();for(const [u,v] of points)g.lineTo(u,v);
   g.strokeStyle='rgba(161,226,255,'+(.55+.21*Math.cos(t*2))+')';g.stroke();
   [...points,...extras].forEach(([u,v],j)=>star(u,v,Math.round(3.3+Math.sin(j+t*2)),['#ffe2a0','#99ffff','#f5c2ff'][Math.floor(t+j)%3]));
   g.restore()
  });
  const cycle=Math.floor((t+.3)/3.7),a=(t+.3)%3.7;
  if(a<1.1&&!reduced.matches){
   const x=109-a*211,y=-96+112*a+Math.sin(cycle*3.6)*38;
   if(lastMeteor!==cycle&&x*x+y*y<113*113){
    sound.meteor(cycle);lastMeteor=cycle
   }
   for(let j=0;j<36;j++){g.globalAlpha=(1-j/36)**2;g.fillStyle='#cdf6ff';g.fillRect(x+j*1.7,y-j*.9,2,1)}
   g.globalAlpha=1;star(x,y,3,'#fff2bb')
  }
  const shade=g.createRadialGradient(0,0,78,0,0,114);shade.addColorStop(0,'#00000000');shade.addColorStop(1,'#010414dc');
  g.fillStyle=shade;g.fillRect(-114,-114,228,228);g.restore();
  g.save();g.translate(128,128);
  for(const [radius,color,width] of [[113,'#e2af62',1],[116,'#784332',4],[119,'#ffcf7e',1],[125,'#ab7547',1]]){
   g.beginPath();g.arc(0,0,radius,0,7);g.strokeStyle=color;g.lineWidth=width;g.stroke()
  }
  g.fillStyle='#ffdc97';
  for(let i=0;i<72;i++){g.rotate(Math.PI/36);g.fillRect(0,120,1,i%6?2:5)}
  g.restore();requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame)
}
