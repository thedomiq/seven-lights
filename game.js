(()=>{
 const $=id=>document.getElementById(id);
 const names={hall:'Зал у камина',dock:'Лунный причал',loft:'Звёздная мансарда'};
 const spot=(id,label,x,y,w,h)=>({id,label,x,y,w,h});
 const rooms={
 hall:[spot('fire','Руны очага',36,135,45,66),spot('smith','Мастер искр',77,145,36,51),spot('sailor','Штурман',151,103,40,39),spot('cat',wizardName,243,154,47,54),spot('up','В мансарду',302,133,56,89),spot('out','На причал',371,130,38,64)],
 dock:[spot('back','В таверну',43,134,48,66),spot('boat','Переправа',197,135,66,50),spot('ship','Парусник',353,119,80,86)],
 loft:[spot('back','В таверну',36,138,64,43),spot('chart','Атлас',122,112,46,26),spot('scope','Телескоп',293,130,56,81),spot('sky','Ночное небо',219,86,84,76),spot('mage','Звездочётка',227,151,35,60)]
 };
 const initial={pages:[],edited:0,room:'hall',forge:false,cargo:false,chart:false,lenses:0,gifts:[],jobs:[],pending:[]};
 const key='tavern-point-click-v2';let s=structuredClone(initial);
 try{const saved=JSON.parse(localStorage.getItem(key));if(saved&&rooms[saved.room]&&['jobs','gifts','pending'].every(k=>Array.isArray(saved[k])))s={...s,...saved}}catch{}
 if(!s.wizardVersion){
  s.gifts=s.gifts.filter(i=>i!==6);
  s.pending=s.pending.filter(i=>i!==6);
  s.wizardVersion=1;
 }
 // Older completed saves always opened at the banquet.
 s.atTable=s.gifts.length===7 && (s.atTable!==false||s.room==='hall');
 const save=()=>{try{localStorage.setItem(key,JSON.stringify(s))}catch{}};
 const hero={x:144,y:181,dir:1,walk:false};let target=null,onArrival=null,clock=0,previous=0,highlight=false,footTime=0;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const sound=music.effect;
 let catClicked=-Infinity;
 const bubble=document.querySelector('.speech');
 function positionSpeech(){
  if(s.atTable)return finale.position();
  const o=objects().find(obj=>obj.label===$('who').textContent)||hero;
  const w=$('view').clientWidth,mid=o.x*w/400;
  const half=bubble.offsetWidth/2,center=Math.min(w-half-4,Math.max(half+4,mid));
  bubble.style.left=center+'px';bubble.style.setProperty('--tail',mid-center+half-8+'px');
  bubble.style.bottom=Math.min($('view').clientHeight-bubble.offsetHeight-3,($('view').clientHeight*(208-o.y+(o.id==='sailor'?34:62))/208)+5)+'px'
 }
 function updateSpeaker(){
  for(const button of $('spots').children){
   const speaking=!bubble.hidden && button.getAttribute('aria-label')===$('who').textContent;
   button.classList.toggle('speaking',speaking);
  }
 }
 function narrate(who,line){
  $('who').textContent=who;$('line').textContent=line;bubble.hidden=false;updateSpeaker();positionSpeech()
 }
 window.addEventListener('resize',positionSpeech);
 const node=(tag,txt,cls)=>{let n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;if(cls)n.className=cls;return n};
 function openModal(){finale.silence();target=null;onArrival=null;hero.walk=false;if(!$('modal').open)$('modal').showModal()}
 function closeModal(){sound('click');if(!s.pending.length)$('modal').close()}
 $('dismiss').onclick=closeModal;$('modal').addEventListener('cancel',e=>{if(s.pending.length)e.preventDefault()});
 function enterParty(){
  target=null;
  onArrival=null;
  hero.walk=false;
  s.atTable=true;
  save();
  finale.start();
  for(const exit of [spot('up','В мансарду',291,103,50,62),spot('out','На причал',371,110,30,44)]){
   const button=makeSpot(exit);
   button.onclick=()=>{
    finale.leave();
    s.atTable=false;
    bubble.hidden=true;
    sound(exit.id);
    visit(exit.id==='up'?'loft':'dock','hall')
   };
   $('spots').append(button)
  }
 }
 function returnToHall(){
  finale.leave();
  s.atTable=false;
  s.room='hall';
  save();
  music.enter('hall');
  bubble.hidden=true;
  Object.assign(hero,{x:144,y:181,dir:1,walk:false});
  $('spots').classList.toggle('marked',highlight);
  spots()
 }
 $('newGame').onclick=()=>{
  const cancel=node('button','Отмена');
  const confirm=node('button','Начать заново','take');
  cancel.onclick=closeModal;
  confirm.onclick=()=>{
   closeModal();
   s={...structuredClone(initial),wizardVersion:1};
   highlight=false;
   $('hints').setAttribute('aria-pressed','false');
   catClicked=-Infinity;
   returnToHall();
   belt()
  };
  $('content').replaceChildren(
   node('h2','Начать новую игру?'),
   node('p','Прогресс заданий и собранные подарки в этом браузере будут сброшены.'),
   cancel,confirm
  );
  openModal();
  cancel.focus()
 };
 function giftCard(index,fresh){
  if(!fresh)sound(index===6?'page':'bag');
  const item=gifts[index],content=$('content');content.replaceChildren();$('dismiss').hidden=fresh;
  const pic=node('div',undefined,'relic'+(fresh?' bestow':''));pic.append(WorldArt.icon(index));
  content.append(node('small',fresh?'✦  ПОЛУЧЕН ПОДАРОК':'ТВОЙ ПОДАРОК'),pic,node('h2',item.name),node('p',item.wish),node('p',item.author,'credited'));
  if(index===6)addReader(content);
  if(fresh){const take=node('button','Положить в сумку','take');take.onclick=()=>{
    const origin=pic.getBoundingClientRect();
    s.gifts.push(index);s.pending.shift();save();belt();spots();sound('bag');
    if(!reduced.matches)flyGift(index,origin,$('slots').children[index]);
    if(s.pending.length)giftCard(s.pending[0],true);else{$('dismiss').hidden=false;closeModal();if(s.gifts.length===7)enterParty()}};content.append(take)}
  openModal()
 }
 function belt(){const slots=$('slots');slots.replaceChildren();$('counter').textContent=s.gifts.length+' из 7';
 for(let i=0;i<7;i++){const owned=s.gifts.includes(i),b=node(owned?'button':'span',owned?undefined:'◇','slot'+(owned?'':' empty'));if(owned){b.append(WorldArt.icon(i));b.title=gifts[i].name;b.setAttribute('aria-label',gifts[i].name);b.onclick=()=>giftCard(i,false)}else b.setAttribute('aria-label','Пустое место');slots.append(b)}}
 function award(indices){s.pending.push(...indices.filter(i=>!s.gifts.includes(i)&&!s.pending.includes(i)));save();if(s.pending.length){music.reward();giftCard(s.pending[0],true)}}
 function jobs(){return [
 [6,'Сбежавшие шутки',s.pages.length===3?'Собрать книжку у Мурция.':'Собрать листки в зале, на причале и в мансарде. Найдено '+s.pages.length+' из 3.'],
 [0,'Разжечь камин',s.forge?'Вернуться к мастеру искр.':'Зажечь пять связанных рун у камина.'],
 [2,'Достать посылку',s.cargo?'Сообщить штурману о переправе.':'Запустить ворот на причале и перевезти весь груз.'],
 [4,'Настроить небосвод',s.lenses===3?'Рассказать звездочётке.':'Свериться с атласом и начертить созвездие в телескопе.']
 ]}
 $('journal').onclick=()=>{sound('journal');const c=$('content');c.replaceChildren(node('small','ПУТЕВОЙ ЖУРНАЛ'),node('h2','Дела на вечер'));let list=node('ul');for(const [id,title,hint] of jobs())list.append(node('li',s.gifts.includes(id)?'✓ '+title:s.jobs.includes(id)?title+' · '+hint:'Познакомиться: '+({0:'мастер искр',2:'штурман',4:'звездочётка в мансарде',6:wizardName})[id]));c.append(list);
 const credits=node('details');
 credits.append(node('summary','Фоновые записи'));
 for(const [text,url] of [
  ['Restaurant ambience · stephan · Public domain','https://commons.wikimedia.org/wiki/File:Restaurant_ambience.ogg'],
  ['NausetBeach · Groov3','https://commons.wikimedia.org/wiki/File:NausetBeach.ogg'],
  ['Запись прибоя и её обработка · CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/']
 ]){
  const link=node('a',text,'credited');
  link.href=url;link.target='_blank';link.rel='noopener noreferrer';
  credits.append(link,node('br'));
 }
 credits.append(node('small','Фрагменты записей обработаны и зациклены.'));
 c.append(credits);
 $('dismiss').hidden=false;openModal()};
 function visit(id,from){
 if(s.gifts.length===7&&id==='hall')return enterParty();
 celebration.reset(clock);
 s.room=id;music.enter(id);hero.x=id==='hall'?(from==='dock'?354:314):42;hero.y=153;hero.dir=hero.x>200?-1:1;save();spots();const f=$('transition');f.classList.remove('arrive');void f.offsetWidth;f.classList.add('arrive');
 if(s.gifts.length===7){bubble.hidden=true;return}
 narrate('Саша',id==='hall'?'В камине трещат поленья. Гости всё ещё здесь.':id==='dock'?'Что-то покачивается у борта лодки.': 'За стеклом мерцают три особенно яркие звезды.')
 }
 function npc(index,name,ready,request,thanks){if(s.gifts.includes(index)){narrate(name,'Мой подарок у тебя. Увидимся за праздничным столом!');return}
 if(!s.jobs.includes(index))s.jobs.push(index);if(ready){narrate(name,thanks);award([index,index+1])}else narrate(name,request);save()}
 function act(id){
 sound(id==='back'&&s.room==='loft'?'up':id);const say=(msg)=>narrate('Саша',msg);
 switch(id){
 case 'out':return visit('dock','hall');case 'up':return visit('loft','hall');case 'back':return visit('hall',s.room);
 case 'smith':return npc(0,'Мастер искр',s.forge,'Огонь есть, а пирог сырой! Зажги все пять рун у камина. Осторожно, они связаны.','Пахнет корицей! А вот и твои свёртки.');
 case 'sailor':return npc(2,'Штурман',s.cargo,'Спаси троицу! Ворот на причале управляет лодкой.','Вся команда в сборе! Даже зерно цело.');
 case 'mage':return npc(4,'Звездочётка',s.lenses===3,'Наш знак на небе погас. Открой атлас на столе и восстанови рисунок в телескопе.','Теперь даже комета найдёт дорогу к нам!');
 case 'fire':if(s.forge)say('Все пять рун уже горят.');else puzzle('fire',()=>{s.forge=true;save();say('Пора за пирогом к мастеру искр!')});break;
 case 'ship':say('Корабль слишком велик для мелководья. Ворот посередине причала управляет лодкой.');break;
 case 'boat':if(s.cargo)say('Все на берегу.');else puzzle('cargo',()=>{s.cargo=true;save();say('Пора рассказать штурману об удачной переправе.')});break;
 case 'chart':s.chart=true;narrate('Саша','В атласе знак похож на домик. Начинать нужно с угла, где сходятся три нити. Посмотрю в телескоп.');break;
 case 'sky':say('Сквозь стекло видны отдельные звёзды. В телескоп можно разглядеть связи.');break;
 case 'scope':if(!s.chart)say('Какой знак искать? Сверюсь с атласом на столе.');else if(s.lenses===3)say('Знак путника снова сияет.');else puzzle('stars',()=>{s.lenses=3;save();say('Получилось! Звездочётка ждёт меня внизу.')});break;
 case 'cat':
  if(s.gifts.includes(6)){narrate(wizardName,'Я не смеялся. Это усы дрожат от концентрации.');break}
  if(!s.jobs.includes(6)){
   s.jobs.push(6);
   narrate(wizardName,'Саша, я чихнул во время заклинания «Развеселить офис». Три листа сбежали! Ищи по одному здесь, на причале и в мансарде.');
  }else if(s.pages.length<3){
   narrate(wizardName,'Ещё ищем листы. Проверь эти места — '+Object.keys(names).filter(k=>!s.pages.includes(k)).map(k=>names[k]).join(', ')+'.');
  }else editBook(s,save,()=>{
   narrate(wizardName,'Кхм. Смешно. Строго в пределах нормы. Книжка твоя!');
   award([6]);
  });
  break;
 case 'page':
  if(!s.pages.includes(s.room))s.pages.push(s.room);

  say(s.pages.length===3?'Все листки у меня! Вернусь к Мурцию и соберу книжку.':'Листок '+s.pages.length+' из 3. «'+jokes[Object.keys(names).indexOf(s.room)].setup.split('\n')[0]+'»');
  break;
 }save()
 }
 const guestIds=new Set(['mage','sailor','smith','cat']);
 const pages={hall:[190,106],dock:[126,170],loft:[337,157]};
 function objects(){
  const local=s.gifts.length===7 ? rooms[s.room].filter(o=>!guestIds.has(o.id)) : rooms[s.room];
  if(s.gifts.length===7&&s.room==='loft'){
   return local.map(o=>o.id==='sky'?spot('sky','Звёздный кот',229,80,62,56):o)
  }
  if(s.gifts.length===7&&s.room==='dock')return [...local,spot('moon','Подмигнуть луне',262,35,32,31)];
  if(!s.jobs.includes(6)||s.pages.includes(s.room))return local;
  return [...local,spot('page','Листок с анекдотом',...pages[s.room],24,24)]
 }
 const approaches={
  smith:[109,157],fire:[36,153],cat:[183,168],sailor:[118,153],
  mage:[191,157],scope:[294,154],sky:[188,158],up:[315,149]
 };
 function go(x,y,cb){
  bubble.hidden=true;updateSpeaker();
  const end={x:Math.min(384,Math.max(16,x)),y:Math.min(203,Math.max(151,y))};
  const route=[];
  if(s.room==='hall'){
   // Route around the front corners of the writing desk.
   const left=186,right=300,front=187;
   if(end.x>left&&end.x<right)end.y=Math.max(end.y,front);
   if(hero.x<=left&&end.x>left&&hero.y<front)route.push({x:left,y:front});
   if(hero.x>=right&&end.x<right&&hero.y<front)route.push({x:right,y:front});
   if(end.x<=left&&hero.x>left&&end.y<front)route.push({x:left,y:front});
   if(end.x>=right&&hero.x<right&&end.y<front)route.push({x:right,y:front});
   if(end.x<48)end.y=Math.min(end.y,170);
  }
  route.push(end);
  function next(){
   target=route.shift();
   hero.walk=true;
   onArrival=route.length?next:cb;
  }
  next()
 }
 function makeSpot(o){
  const guest=guestIds.has(o.id);
  const passage=['up','out','back'].includes(o.id);
  const button=node('button',undefined,'spot');
  button.dataset.kind=guest?'talk':passage?'path':'inspect';
  button.dataset.object=o.id;
  button.setAttribute('aria-label',o.label);
  Object.assign(button.style,{
   left:o.x/4+'%',top:o.y/2.08+'%',width:o.w/4+'%',height:o.h/2.08+'%'
  });

  const cue=node('span',undefined,'cue');
  cue.setAttribute('aria-hidden','true');
  const door=o.id==='out'||(o.id==='back'&&s.room==='dock');
  if(door){
   cue.classList.add('door');
   cue.append(doorHand())
  }else if(passage){
   for(let i=0;i<5;i++){
    const step=node('i');
    step.style.setProperty('--step',i);
    cue.append(step);
   }
  }
  const caption=node('span',o.label,'caption');
  caption.style.setProperty('--anchor',o.x/4+'cqw');
  button.append(cue,caption);
  return button
 }
 function spots(){document.body.dataset.room=s.room;
 $('view').style.backgroundImage='url('+s.room+'.png)';
 $('tip').textContent=s.room!=='hall'?(s.jobs.includes(6)&&!s.pages.includes(s.room)?'Найди листок Мурция':s.room==='dock'?'Осмотри портовый ворот':s.gifts.includes(4)?'Вернись в зал у камина':'Звездочётка ждёт у телескопа'):s.gifts.length===7?'С днём рождения!':s.jobs.includes(6)&&!s.gifts.includes(6)?(s.pages.length===3?'Вернись к Мурцию':'Листки · '+s.pages.length+' / 3'):s.gifts.includes(0)&&s.gifts.includes(2)&&!s.gifts.includes(4)?'Звездочётка в мансарде':'Нажми на гостя со знаком «!»';const overlay=$('spots');overlay.replaceChildren();$('room').textContent=names[s.room];
 if(s.gifts.length===7){
  $('tip').textContent=s.room==='dock'?'Подмигни луне':'Нажми на звёздного кота';
 }
 for(const o of objects()){
  const button=makeSpot(o);
  button.onclick=()=>{
   if(s.gifts.length===7){
    if(o.id==='back'){
     sound(s.room==='loft'?'up':'back');
     enterParty();
     return
    }
    if(o.id==='moon'||o.id==='sky'){
     bubble.hidden=true;
     celebration.cheer(clock);
     if(o.id==='sky')sound('purr');
     return
    }
   }
   if(o.id==='cat'){
    catClicked=clock;
    sound('purr');
   }
   const [x,y]=approaches[o.id]||[o.x,o.y+7];
   go(x,y,()=>{
    if(hero.x!==o.x)hero.dir=hero.x<o.x?1:-1;
    act(o.id);
    if(!s.atTable)spots()
   });
  };
  overlay.append(button)
 }
 updateSpeaker();
 }
 $('art').onclick=e=>{if(s.atTable)return;const b=$('art').getBoundingClientRect();go((e.clientX-b.left)/b.width*400,(e.clientY-b.top)/b.height*208,null)};
 $('hints').onclick=()=>{sound('hints');highlight=!highlight;$('spots').classList.toggle('marked',highlight);$('hints').setAttribute('aria-pressed',highlight)};
 function frame(now){let dt=Math.min(.06,(now-previous)/1000);previous=now;clock+=dt;
 if(s.atTable){
  finale.draw(dt,reduced.matches);
  requestAnimationFrame(frame);
  return
 }
 if(target){if(clock-footTime>.23){sound('step');footTime=clock}const dx=target.x-hero.x,dy=target.y-hero.y,d=Math.hypot(dx,dy),stride=dt*116;if(Math.abs(dx)>1)hero.dir=dx>0?1:-1;
 if(d<=stride||reduced.matches){hero.x=target.x;hero.y=target.y;hero.walk=false;target=null;const cb=onArrival;onArrival=null;if(cb)cb()}else{hero.x+=dx/d*stride;hero.y+=dy/d*stride}}
 WorldArt.draw(s.room,objects(),hero,reduced.matches?0:clock,s,target,
  clock-catClicked<1.6||(!bubble.hidden&&$('who').textContent===wizardName));
 requestAnimationFrame(frame)}
 belt();bubble.hidden=true;
 if(s.atTable)enterParty();
 else spots();
 if(s.pending.length)giftCard(s.pending[0],true);
 requestAnimationFrame(frame)
})();