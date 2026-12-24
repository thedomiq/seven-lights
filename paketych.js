const paketych=(()=>{
 const name='Пакетыч',title='Великий Пакет с Пакетами';
 const wish='Саша, с днём рождения! Желаю, чтобы всё в жизни складывалось. Если что-то не складывается, попробуй скомкать и засунуть как есть. Я так уже двадцать лет храню пакеты, и точно знаю что это работает. Обнимаю!';
 const secret='Этот я тебе случайно чуть не подарил.',holes='Дырявые оставь. Я за ними потом зайду.';
 const ink='#301c2c';
 function rect(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)}
 const colors=[['#ffcc7b','#fff0c1','#bc6c40'],['#80e4bd','#ceffe5','#378378'],['#f37e74','#ffd1ae','#af414d'],['#cca0ed','#f6d5ff','#7d569f'],['#4192eb','#9fdeff','#244a9f']];
 // Handles and gussets share a silhouette from the hand-sized bags to the gift.
 function bag(g,x,y,size,color=0,torn=false,full=false){
  const [base,shine,dark]=colors[color];
  g.save();g.translate(Math.round(x),Math.round(y));g.scale(size/24,size/24);
  const r=(...args)=>rect(g,...args);
  for(const side of [-1,1]){
   const u=side*7;
   r(u-2,-26,5,12,ink);r(u-1,-25,3,11,base);r(u,-25,1,8,shine);
   r(u-side*2-1,-21,3,7,base)
  }
  for(let j=0;j<18;j++){
   const d=[8,9,10,10,11,11,11,12,12,12,12,12,12,11,11,10,8,6][j];
   r(-d,j-18,2*d,1,ink);
   if(j===17)break;
   r(1-d,j-18,2*d-2,1,j>14?dark:base);
   r(1-d,j-18,2,1,shine);r(d-3,j-18,2,1,dark);
   if(j<11)r(-5-j*.27,j-18,2,1,shine);
   if(j<9)r(5+j*.33,j-18,1,1,dark)
  }
  r(-4,-4,9,1,shine);
  if(full){
   for(const [u,v,c] of [[-5,-16,2],[4,-15,1],[0,-12,0]]){
    const [a,b,d]=colors[c];
    r(u-3,v-2,6,6,d);r(u-2,v-5,3,5,a);r(u+1,v-4,2,4,b);
    r(u-2,v,5,3,a);r(u-2,v,1,2,b)
   }
   r(-4,-8,8,2,'#fff6ca')
  }
  if(torn){
   r(-1,-10,5,4,shine);r(0,-11,3,4,ink);r(-1,-10,5,2,ink);r(-2,-8,3,2,ink);r(-3,-6,2,1,ink)
  }
  g.restore()
 }
 function texture({colors,rows}){
  const c=document.createElement('canvas');c.width=rows[0].length;c.height=rows.length;
  const g=c.getContext('2d');
  rows.forEach((row,y)=>[...row].forEach((v,x)=>{
   if(v!==' ')rect(g,x,y,1,1,colors[v.charCodeAt(0)-65])
  }));
  return c
 }
 const body=texture(raccoonArt.body),portrait=texture(raccoonArt.portrait);
 function draw(g,x,y,t,mode='hall',catching=0,look=0){
  g.save();g.imageSmoothingEnabled=false;
  if(mode==='portrait'){
   g.drawImage(portrait,0,0,52,54,4,0,39,40);
   g.restore();return
  }
  g.translate(Math.round(x),Math.round(y));
  if(mode==='show')g.scale(1.3,1.3);
  if(mode==='hall')rect(g,-16,-2,32,3,'#21132795');
  const bob=t&&Math.sin(t*2.7)>.45?-1:0;
  const stroke=mode==='hall'?Math.max(0,Math.sin(t*1.5))*Math.sin(t*8):0;
  const lift=Math.round(Math.abs(stroke)*3);
  // Feet, striped tail and vest stay anchored. The paws pull the handles over the knee.
  const part=(u,v,w,h,dx=0,dy=0)=>g.drawImage(body,u,v,w,h,u-20+dx,v-55+dy,w,h);
  part(0,35,36,20);
  part(0,20,36,16);
  part(0,0,36,21,0,bob);
  if(t%4.6>4.42){
   for(const a of [-3,5])rect(g,a,-42+bob,5,1,ink)
  }else if(mode==='show'){
   for(const a of [-3,5])rect(g,a+1+look,-42+bob,1,1,ink)
  }
  if(lift){
   rect(g,-2,-26,14,6,'#50303a');
   g.drawImage(body,16,30,19,21,-4,-25-lift,19,21+lift);
   part(12,27,10,6,Math.round(stroke*2),-lift)
  }
  if(mode==='show'&&catching<1){
   rect(g,-9,-23,5,3,'#794c26');
   const a=catching;
   const reach=Math.min(1,a*2);
   const bx=-42+30*reach-18*Math.max(0,2*a-1),by=-14-19*Math.sin(Math.PI*a)-6*a;
   bag(g,bx,by,14,4);
   if(a>.33)rect(g,bx-2,by-13,5,3,'#563040')
  }
  g.restore()
 }
 let voice;
 function stop(){
  if(!voice)return;
  voice.pause();voice=null;music.duckHall(false)
 }
 function speak(id){
  stop();
  if(!music.audible())return;
  const clip=voice=new Audio('voices/raccoon-'+id+'.mp3');
  music.duckHall(true);
  const end=()=>{if(clip===voice)stop()};
  clip.onended=clip.onerror=end;
  clip.play().catch(end)
 }
 document.getElementById('modal').addEventListener('close',stop);
 document.getElementById('audio').addEventListener('click',stop);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
 const stock=[{c:2,hole:false},{c:1,hole:true},{c:0,hole:false},{c:3,hole:true}];
 function talk(s,{dialogue,node,area,close,award,save,refresh,reduced}){
  const say=(line,options,aside)=>dialogue(name,line,options,{aside});
  const later=['Пока оставлю всё как есть.',close];
  if(s.gifts.includes(4))return say('Синий на месте. Остальные пересчитывать бесполезно. Я пробовал.',[['Заглянуть в Великий Пакет',()=>unpack(area,node,close,reduced),'action'],later]);
  function handover(){
   s.packed=4;save();
   say('А теперь держи. Сундук влезет. Два тоже, если у второго ручки внутрь загнуть.',[['Принять Великий Пакет',()=>award([4]),'action']],'Из вороха пакетов показался краешек чего-то синего…')
  }
  function sort(){
   if(!s.jobs.includes(4))s.jobs.push(4);
   s.packed??=0;save();refresh();
   if(s.packed>=4)return handover();
   const box=node('section',undefined,'bag-sort'),c=node('canvas'),status=node('p','Проведи лапой по складкам или нажми на пакет.'),actions=node('div');
   const smooth=node('button',undefined,'smooth');
   smooth.setAttribute('aria-label','Разгладить пакет');
   c.width=164;c.height=94;smooth.append(c);
   box.append(node('small','ХРАНИТЕЛЬ ПАКЕТА С ПАКЕТАМИ'),node('h2','Всё сложится'),smooth,node('small','Пакет '+(s.packed+1)+' из 4'),status,actions);
   area.replaceChildren(box);area.parentElement.scrollTop=0;
   const g=c.getContext('2d'),item=stock[s.packed];
   let flat=0;
   function render(){
    for(let i=0;i<8;i++){
     rect(g,0,i*12,164,12,'#46252a');rect(g,0,i*12+1,164,10,i%2?'#86432a':'#955033');
     for(let j=0;j<6;j++)rect(g,(j*37+i*15)%164,i*12+3+j,12,1,'#693229')
    }
    for(let i=0;i<s.packed;i++)bag(g,stock[i].hole?141:24,84-i*5,25,stock[i].c,stock[i].hole);
    g.save();g.translate(82,84);g.scale(.68+.32*flat,.5+.5*flat);
    bag(g,0,0,66,item.c,item.hole&&flat===1);
    for(let i=0;i<8*(1-flat);i++){
     const x=-22+i*6;
     for(let j=0;j<27;j++)rect(g,x+Math.sin(j*.24+i)*4,-48+j,3,2,j%9<5?colors[item.c][2]:colors[item.c][1])
    }
    g.restore()
   }
   function press(amount){
    if(flat===1)return;
    const before=flat;flat=Math.min(1,flat+amount);if(!before||flat===1)music.effect('crinkle');render();
    if(flat<1)return;
    smooth.disabled=true;
    status.textContent=item.hole?'Сквозь дно видно доски. Куда положим?':'Обе ручки на месте, дно целое. Куда положим?';
    for(const [label,hole] of [['В большой пакет',false],['Оставить на полу',true]]){
     const b=node('button',label);
     b.onclick=()=>{
      if(hole!==item.hole){
       music.effect('miss');status.textContent=hole?'«Хороший же пакет! Я бы в таком ещё лет пять ходил».':'«Ага. Сложишь туда мелочь — и сразу нищета».';
       return
      }
      music.effect('crinkle');s.packed++;sort()
     };actions.append(b)
    }
   }
   let last=null;
   smooth.onpointerdown=e=>{last=e.clientX;smooth.setPointerCapture(e.pointerId)};
   smooth.onpointermove=e=>{if(last!==null){press(Math.abs(e.clientX-last)/smooth.clientWidth*3);last=e.clientX}};
   smooth.onlostpointercapture=()=>last=null;
   smooth.onclick=()=>press(1);
   render()
  }
  if(s.jobs.includes(4))return s.packed>=4?handover():say('Я твою стопочку никому не дал трогать.',[['Продолжить разбор',sort,'action'],later]);
  say('Потише, пожалуйста. Я их только что по размеру разложил.',[
   ['Ты кто?',()=>say('Пакетыч. Хранитель Пакета с Пакетами. Вон тот маленький когда-нибудь станет большим. Если хорошо складывать.',[['А синий?',blue],['Давай помогу.',sort],later])],
   ['А синий из кармана тоже складывать?',blue],['Помочь разобрать пакеты?',sort],later
  ],'Енот расправляет на колене очередной пакет. Из кармана жилетки торчит синий.');
  function blue(){say('У синего своя должность. Он хранит все остальные пакеты, пока я стираю большой.',[['Ладно, начнём с остальных.',sort],later])}
 }
 function spill(area,node,reduced,fresh){
  const scene=node('div',undefined,'spill'),c=node('canvas'),line=node('p',fresh?secret:holes);
  c.width=210;c.height=92;scene.append(c,line);area.append(scene);
  const g=c.getContext('2d'),start=performance.now();
  let tick=-1;
  speak(fresh?'secret':'holes');
  function animate(now){
   if(!scene.isConnected||!scene.closest('dialog').open)return;
   const t=reduced.matches?3.2:(now-start)/1000;
   g.clearRect(0,0,210,92);
   for(let j=0;j<4;j++){
    rect(g,0,67+j*6,210,6,'#49242a');
    rect(g,0,67+j*6,210,5,j%2?'#7b402a':'#905032')
   }
   const a=Math.max(0,Math.min(1,(t-.26)*.96));
   bag(g,93,76,45,0,false,true);
   draw(g,156,76,t,'show',fresh?a:1,t<.62?-1:t<1?1:-1);
   const count=Math.min(8,Math.floor(t*4));
   if(count!==tick&&count<8&&count%2===0)music.effect('crinkle');
   tick=count;
   for(let i=0;i<8;i++){
    const u=Math.min(1,(t-i*.25)*1.35);
    if(u<0)break;
    const dest=[17,191,51,114,34,132,71,177][i];
    bag(g,93+(dest-93)*u,42+u*(37+i%3*5)-31*Math.sin(Math.PI*u),15+i%3*3,i%4,i%3===0)
   }
   if(t<3.2)requestAnimationFrame(animate)
  }
  requestAnimationFrame(animate)
 }
 function unpack(area,node,back,reduced){
  const done=node('button','Собрать обратно','take');
  area.replaceChildren(node('h2',title));spill(area,node,reduced,false);
  done.onclick=()=>{stop();back()};area.append(done);area.parentElement.scrollTop=0
 }
 return {name,title,wish,stop,draw,talk,spill,unpack,icon:g=>bag(g,16,31,26,0,false,true)}
})();
