const paketych=(()=>{
 const name='Пакетыч',title='Великий Пакет с Пакетами';
 const wish='Саша, с днём рождения! Желаю, чтобы всё в жизни складывалось. Если что-то не складывается, попробуй скомкать и засунуть как есть. Я так уже двадцать лет храню пакеты, и точно знаю что это работает. Обнимаю!';
 const secret='Этот я тебе случайно чуть не подарил.',holes='Дырявые оставь. Я за ними потом зайду.';
 const ink='#301c2c';
 function rect(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)}
 // Each bag has its own cut, seams, handles and print. The blue one belongs to Paketych.
 const cache=new Map();
 function art(id,torn=false){
  const key=id+':'+torn;
  if(cache.has(key))return cache.get(key);
  const c=document.createElement('canvas');c.width=c.height=48;
  const g=c.getContext('2d'),{r,line,poly,disc,gem,glint}=relics.tools(g);
  const cream='#fff3c7',tan='#ce8051',gold='#ffd365';
  function handle(x,y,w,h,color){
   for(const [a,b] of [[x,x+4],[x+w,x+w-4]]){
    line(a,y,a,y-h+4,color,3);line(a,y-h+4,b,y-h,color,3)
   }
   r(x+4,y-h,w-6,3,color);r(x+5,y-h,w-8,1,cream)
  }
  if(id===8){
   // Rear film, crumpled contents, then the translucent front and doubled seams.
   poly('#da955e',9,14,18,17,30,17,38,12,44,31,42,38,35,44,12,44,5,39,4,30);
   poly('#ffeac5',9,16,24,20,37,14,42,32,39,39,32,42,14,42,6,36);
   for(const x of [9,31]){
    poly(tan,x,19,x+1,6,x+4,3,x+7,4,x+9,19,x+6,19,x+5,7,x+4,7,x+3,19);
    line(x+1,16,x+2,6,cream,2);r(x+3,4,3,2,'#fffdec')
   }
   // The saturated tips peek out above the dipped lip.
   poly('#176a59',17,23,20,14,18,10,23,12,28,8,29,13,35,11,33,18,39,25,30,32);
   poly('#4dcc89',20,18,24,13,27,11,26,17,33,13,30,22,34,25,24,28);
   poly('#beffae',22,19,28,16,26,19,31,20,24,22);
   poly('#ad2947',9,27,14,19,13,14,17,16,20,13,23,18,20,21,28,24,24,34,10,36);
   poly('#ff5146',10,27,16,21,15,17,20,19,17,24,23,22,25,29,14,33);
   poly('#ffad78',12,28,17,24,16,28,22,26,18,30);
   poly('#8d4498',21,33,28,26,34,27,36,22,41,31,36,38,23,40);
   poly('#d582db',26,33,31,28,36,30,35,33,38,34,30,37);
   poly('#de7822',12,34,20,31,26,24,29,28,34,29,27,34,29,39,17,40);
   poly('#ffcc26',14,35,22,32,26,27,27,31,31,30,25,37,20,39);
   poly('#fff285',18,35,24,33,22,36,26,35,23,38);
   poly('#fff9e579',9,14,14,20,20,23,28,23,34,20,38,14,43,31,41,37,34,43,13,43,6,38,5,31);
   poly('#fff6d8d9',10,12,15,19,21,22,28,22,34,19,38,13,36,21,29,25,19,25,13,22);
   poly('#fffae5',10,12,8,31,13,37,11,28,16,34,12,20);
   poly('#ffefc9',38,13,33,31,38,26,35,36,41,32);
   poly('#fff7daf0',6,32,13,37,22,40,36,37,41,33,37,40,31,42,14,42,7,38);
   poly('#ffffff85',14,21,20,36,17,32);
   poly('#ffffff9c',34,20,31,32,28,37);
   line(12,36,18,39,'#fffef2');line(27,39,36,36,cream);
   glint(39,12);glint(8,26,1)
  }else if(id===0){
   for(const x of [10,32]){
    poly(tan,x,20,x+2,4,x+5,3,x+7,20);
    line(x+3,5,x+1,19,cream,2)
   }
   poly(tan,10,14,17,18,31,18,38,12,44,32,41,40,34,44,12,44,4,36,6,24);
   poly('#ffdb99',11,12,16,19,30,21,36,13,42,30,39,39,32,42,12,41,6,35,7,24);
   poly(cream,11,13,9,33,16,39,7,36,6,29);
   poly('#e7a761',36,15,34,31,30,36,39,34);
   poly(cream,16,20,13,33,18,31);
   line(14,39,32,39,cream);
   for(const [x,y] of [[19,26],[28,24],[23,33],[33,31],[12,33]])disc(x,y,2,'#bc6748')
  }else if(id===1){
   // Tall mint paper bag with a pleat and a sprig of leaves.
   handle(13,17,15,13,'#278177');handle(19,17,15,10,'#86e2bd');
   poly('#226269',8,14,33,15,39,11,42,41,34,44,6,42);
   poly('#79d6ad',8,14,34,16,34,42,7,40);line(9,15,33,17,'#d5ffc9',2);
   poly('#439983',35,17,39,13,37,35,35,41);line(10,19,9,38,'#b9edb7');
   line(19,34,24,20,'#19505a',2);
   for(const y of [23,29]){
    poly('#246858',22,y+4,15,y,15,y+4,21,y+6);
    poly('#fff4b1',22,y+3,29,y-1,28,y+3,22,y+5)
   }
  }else if(id===2){
   // Wide cherry shopper with a reinforced die-cut handle.
   poly('#872540',4,12,43,12,46,41,3,41);r(5,12,36,27,'#ed4d48');
   r(6,13,34,2,'#ff9770');r(6,33,35,5,'#b32c42');
   for(let x=6;x<40;x+=6)r(x,34,3,3,cream);
   r(15,16,18,5,'#a92940');g.clearRect(16,16,16,4);
   for(const x of [18,28]){
    line(24,21,x,27,'#55332d',2);disc(x,28,4,'#96253c');disc(x,27,3,cream);r(x-1,26,2,2,'#fff')
   }
   poly('#5a7f4b',24,22,32,20,28,24)
  }else if(id===3){
   // Plum drawstring pouch.
   poly('#be7ad2',15,15,9,5,21,9,26,4,36,7,31,16,41,28,39,39,32,44,13,44,6,36,9,25);
   poly('#7a428d',28,16,40,27,38,38,31,43,12,43,24,39,33,33);
   poly('#eeb8f1',18,17,10,34,15,35);poly('#874caa',26,15,24,5,31,7);
   r(14,14,19,3,gold);line(29,15,39,22,cream,2);r(38,23,4,6,gold);
   gem(23,27,7,['#794377','#bd826a',gold,cream]);glint(17,34,1);glint(30,21,1)
  }else if(id===4){
   handle(13,20,19,16,'#3f96ee');
   poly('#2454a0',9,14,23,21,36,12,41,40,12,44,6,28);
   poly('#61baff',10,16,21,24,35,16,29,39,11,38);
   line(10,18,17,35,'#c7efff',2);line(35,21,24,38,'#2873ba',3);glint(26,26)
  }else if(id===5){
   handle(15,18,14,12,'#dc8143');
   poly('#ad4b30',8,16,37,13,44,36,8,42);poly(gold,8,16,36,13,37,37,8,40);
   for(let j=0;j<3;j++)line(10,19+7*j,34,16+7*j,'#e87239',3)
  }else if(id===6){
   poly('#af693f',12,6,35,6,37,44,10,44);r(12,10,19,32,'#e5a56a');r(10,7,26,6,'#ffd895');
   for(let j=0;j<3;j++)line(16,21+j*6,27,18+j*6,'#995334',2)
   }else if(id===9){
   handle(19,15,8,11,'#aa6345');
   poly('#446c80',14,12,32,12,37,43,11,43);
   poly('#8cbac6',15,13,30,13,31,41,12,41);
   for(const y of [16,34]){r(14,y,17,3,cream);r(14,y+3,17,1,'#366485')}
   gem(23,26,6,['#8d4823','#d97824',gold,cream])
  }else{
   handle(10,25,25,19,'#eb86a1');
   poly('#da567f',4,22,43,22,35,42,12,42);r(5,22,37,4,'#ffb3b6');
   disc(20,30,4,cream);disc(27,30,4,cream);poly(cream,16,31,32,31,24,39)
  }
  const result=relics.rim(c);
  if(torn){
   const ctx=result.getContext('2d'),tool=relics.tools(ctx);
   const rip=[14,35,20,34,23,30,30,31,26,35,27,38,21,37,18,39];
   tool.poly(cream,...rip.map((v,i)=>i%2?v+1:v));tool.poly(ink,...rip);
   ctx.globalCompositeOperation='destination-out';
   tool.poly(ink,18,35,22,34,24,31,28,32,25,35,26,37,22,36,19,38);
   ctx.globalCompositeOperation='source-over'
  }
  cache.set(key,result);return result
 }
 function bag(g,x,y,size,color=0,torn=false,full=false,fold=0){
  const image=art(full?8:color,torn);
  g.save();g.imageSmoothingEnabled=false;
  g.translate(Math.round(x),Math.round(y));
  if(!fold)g.drawImage(image,-Math.floor(size/2),-size,size,size);
  else {
   // Accordion folds compress the actual print and reveal it as the paw moves.
   for(let j=0;j<size;j++){
    const u=j/size,phase=u*22+color,w=Math.round(size*(1-.22*fold)+Math.sin(phase)*fold*7);
    const top=Math.round((j-size)*(1-.32*fold));
    g.drawImage(image,0,Math.floor(u*48),48,1,Math.round(-w/2+Math.cos(phase)*fold*4),top,w,1)
   }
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
  const clip=voice=new Audio('voices/raccoon-'+id+'.mp3?v=cast2');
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
  const say=(line,options,aside,voice)=>dialogue(name,line,options,{aside,voice});
  const later=['Пока оставлю всё как есть.',close];
  if(s.gifts.includes(4))return say('Синий на месте. Остальные пересчитывать бесполезно. Я пробовал.',[['Заглянуть в Великий Пакет',()=>unpack(area,node,close,reduced),'action'],later]);
  function handover(){
   s.packed=4;save();
   say('А теперь держи. Сундук влезет. Два тоже, если у второго ручки внутрь загнуть.',[['Принять Великий Пакет',()=>{stop();award([4])},'action']],'Из вороха пакетов показался краешек чего-то синего…')
   const scene=node('div');
   area.querySelector('.your-turn').before(scene);
   spill(scene,node,reduced,true)
  }
  function sort(){
   if(!s.jobs.includes(4)){s.jobs.push(4);music.speakLine('raccoon-ask')}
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
    bag(g,82,84,76,item.c,item.hole&&flat===1,false,1-flat)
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
  say('Тише! Я их только что разгладил.',[
   ['Ты кто?',()=>say('Пакетыч. Хранитель Пакета с Пакетами. Вон тот маленький когда-нибудь станет большим. Если хорошо складывать.',[['А синий?',blue],['Давай помогу.',sort],later])],
   ['А синий из кармана тоже складывать?',blue],['Помочь разобрать пакеты?',sort],later
  ],'Енот расправляет на колене очередной пакет. Из кармана жилетки торчит синий.','raccoon-hello');
  function blue(){say('Так… А где синий? А, вот он. У синего своя должность. Он хранит все остальные пакеты, пока я стираю большой.',[['Ладно, начнём с остальных.',sort],later],null,'raccoon-blue')}
 }
 function spill(area,node,reduced,fresh){
  const scene=node('div',undefined,'spill'),c=node('canvas'),line=node('p',fresh?secret:holes);
  c.width=210;c.height=92;scene.append(c,line);area.append(scene);
  const g=c.getContext('2d'),start=performance.now();
  let tick=-1;
  speak(fresh?'secret':'holes');
  function animate(now){
   if(!scene.isConnected||!scene.closest('dialog').open)return;
   const t=reduced.matches?3.2:Math.max(0,now-start)/1000;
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
    const id=[2,6,1,3,7,5,0,9][i];
    g.save();
    g.translate(93+(dest-93)*u,42+u*(37+i%3*5)-28*Math.sin(Math.PI*u));
    g.rotate((i%2?1:-1)*(.13+.9*Math.sin(Math.PI*u)));
    bag(g,0,0,19+i%3*3,id,id===1||id===3);
    g.restore()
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
 return {name,title,wish,stop,draw,talk,unpack,icon:()=>{const c=document.createElement('canvas');c.width=c.height=48;c.getContext('2d').drawImage(art(8),0,0);return c}}
})();
