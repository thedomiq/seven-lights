// A closed fishing line on six outer pegs. Any uncrossed loop is a catch.
function tideNet({board,box,note,help,node,btn,sound,reduced,finish}){
 const canvas=node('canvas');canvas.width=840;canvas.height=520;board.append(canvas);
 const g=canvas.getContext('2d');g.scale(2,2);
 const pegs=[[106,44],[302,41],[369,132],[294,214],[119,211],[49,121]];
 const colors=['#fa7356','#fac558','#77e59e','#51ddff','#b68aff','#ff98d5'];
 const order=help?[0,2,1,3,4,5]:[0,2,5,1,4,3],history=[];
 const buttons=pegs.map(([x,y],i)=>{
  const b=node('button',undefined,'float-pin');
  b.type='button';b.style.left=x/4.2+'%';b.style.top=y/2.6+'%';
  b.setAttribute('aria-label','Поплавок '+(i+1));board.append(b);return b
 });
 const undo=btn('Отменить ход',()=>{if(history.length){order.splice(0,6,...history.pop());update()}});
 const hint=btn('Подсветить пару',()=>{suggestion=suggest();selected=-1;mark()});
 const tools=node('div',undefined,'net-actions');tools.append(undo,hint);box.append(tools);
 note.setAttribute('role','status');
 let selected=-1,suggestion=[],drag=null,win=null,knots=[];
 // Every solution is a rotation or reflection of the six consecutive floats.
 function suggest(){
  let best=Infinity,first;
  for(let start=0;start<6;start++)for(const d of [-1,1]){
   const test=order.slice(),steps=[];
   for(let i=0;i<6;i++){
    const j=test.indexOf((start+d*i+6)%6);
    if(i===j)continue;
    [test[i],test[j]]=[test[j],test[i]];steps.push([i,j])
   }
   if(steps.length<best){best=steps.length;first=steps[0]}
  }
  return first
 }
 function mark(){
  buttons.forEach((b,i)=>{
   b.style.setProperty('--float',colors[order[i]]);
   b.setAttribute('aria-pressed',selected===i);
   b.classList.toggle('suggest',suggestion.includes(i))
  });
  note.textContent=win!==null?'Сеть расправилась!':suggestion.length?'Поменяй два подсвеченных поплавка.':selected>=0?'Выбери второй поплавок.':'Пересечений на сети · '+knots.length
 }
 const ends=i=>[order.indexOf(i),order.indexOf((i+1)%6)];
 function update(){
  selected=-1;suggestion=[];undo.disabled=!history.length;
  knots=[];
  for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){
   const [a,b]=ends(i),[c,d]=ends(j);
   if([a,b].includes(c)||[a,b].includes(d))continue;
   const [[x,y],[u,v],[p,q],[m,n]]=[a,b,c,d].map(k=>pegs[k]);
   const det=(u-x)*(n-q)-(v-y)*(m-p);
   if(!det)continue;
   const t=((p-x)*(n-q)-(q-y)*(m-p))/det,k=((p-x)*(v-y)-(q-y)*(u-x))/det;
   if(t>0&&t<1&&k>0&&k<1)knots.push([x+t*(u-x),y+t*(v-y)])
  }
  if(!knots.length){
   win=performance.now();tools.hidden=true;sound('splash');
   buttons.forEach(b=>b.disabled=true)
  }
  mark()
 }
 function choose(i){
  if(win!==null)return;
  if(selected<0||selected===i){
   selected=selected===i?-1:i;
   if(!suggestion.includes(selected))suggestion=[];
   sound('clink');mark();return
  }
  history.push(order.slice());[order[i],order[selected]]=[order[selected],order[i]];
  sound('latch');update()
 }
 buttons.forEach((b,i)=>{
  b.onclick=()=>choose(i);
  b.onpointerdown=e=>{
   if(drag||win!==null)return;
   drag={id:e.pointerId,x:e.clientX,y:e.clientY,i};b.setPointerCapture(e.pointerId)
  };
  b.onpointermove=e=>{
   if(drag?.id!==e.pointerId||drag.i!==i)return;
   const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
   if(!drag.moved&&Math.hypot(dx,dy)<6)return;
   drag.moved=true;b.style.translate=dx+'px '+dy+'px';b.style.zIndex=2;
   const rect=board.getBoundingClientRect();
   drag.point=[pegs[i][0]+420*dx/rect.width,pegs[i][1]+260*dy/rect.height]
  };
  b.onpointercancel=()=>{drag=null;b.style.translate='';b.style.zIndex=''};
  b.onpointerup=e=>{
   if(drag?.id!==e.pointerId)return;
   if(drag.moved){
    const [x,y]=drag.point;
    const dest=pegs.findIndex(([u,v])=>Math.hypot(x-u,y-v)<36);
    // Pointer capture sends the follow-up click to this same button.
    const swallow=ev=>ev.stopImmediatePropagation();
    b.addEventListener('click',swallow,{capture:true,once:true});
    setTimeout(()=>b.removeEventListener('click',swallow,true),0);
    if(dest>=0&&dest!==i){selected=i;choose(dest)}
   }
   drag=null;b.style.translate='';b.style.zIndex=''
  }
 });
 function draw(now){
  if(!box.isConnected||!box.closest('dialog')?.open)return;
  const t=reduced.matches?0:now/1000;
  const progress=win===null?0:reduced.matches?1:Math.max(0,Math.min(1,(now-win)/950));
  const sea=g.createLinearGradient(0,0,0,260);
  sea.addColorStop(0,'#090f2e');sea.addColorStop(.52,'#11405a');sea.addColorStop(1,'#0c1028');
  g.fillStyle=sea;g.fillRect(0,0,420,260);
  moonlight.gleam(g,210,120,165,'#239fa787');
  for(let i=0;i<290;i++){
   const y=i*73%260;
   g.fillStyle=i%2?'#7cfff532':'#0a142e50';
   g.fillRect((i*179)%430+Math.sin(t+i)*6-10,y,6+i%23,1+i%2)
  }
  for(const x of [6,12]){
   g.strokeStyle=x===6?'#935d42':'#e7b866';g.strokeRect(x,x,420-2*x,260-2*x)
  }
  for(const x of [22,398])for(const y of [22,238])moonlight.star(g,x,y,9,'#ffde90');
  g.lineCap='round';
  function rope([x,y],[u,v],edge){
   g.beginPath();g.moveTo(x,y);g.lineTo(u,v);
   for(const [w,color] of edge?[[2,'#cb964a77']]:[[8,'#17132b'],[5,'#986035'],[3,'#ebaa5a'],[2,'#fff1a7']]){
    g.setLineDash(w===2?[2,5]:[]);g.lineWidth=w;g.strokeStyle=color;g.stroke()
   }
   g.setLineDash([])
  }
  const point=i=>drag?.moved&&i===drag.i?drag.point:pegs[i];
  for(let i=0;i<6;i++)rope(pegs[i],pegs[(i+1)%6],true);
  moonlight.gleam(g,210,130,44+80*progress,'#78fff7');
  moonlight.star(g,210,130,12+Math.sin(t*3)*2+50*progress,'#fbfff7');
  for(let i=0;i<6;i++){
   const [a,b]=ends(i);rope(point(a),point(b))
  }
  if(!drag?.moved)for(const [x,y] of knots){
   moonlight.gleam(g,x,y,22,'#ff534e');
   g.beginPath();g.arc(x,y,9,0,Math.PI*2);g.fillStyle='#871933';g.fill();
   g.strokeStyle='#ffcb85';g.lineWidth=2;g.stroke();g.beginPath();
   g.moveTo(x-3,y-3);g.lineTo(x+3,y+3);g.moveTo(x-3,y+3);g.lineTo(x+3,y-3);g.stroke()
  }
  if(progress===1){finish();return}
  requestAnimationFrame(draw)
 }
 update();requestAnimationFrame(draw)
}
