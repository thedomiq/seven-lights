(()=>{
 const $=id=>document.getElementById(id);
 const names={hall:'Зал у камина',dock:'Лунный причал',loft:'Звёздная мансарда'};
 const spot=(id,label,x,y,w,h)=>({id,label,x,y,w,h});
 const collector=spot('goblin',goblin.name,272,179,60,59);
 let vanishing=null,spell=null;
 // A mystery potion temporarily closes the bag. Returning straight to it
 // continues the round, but leaving the chest voluntarily ends it.
 const tasted=new Set();
 let blackout=null;
 function drink(i,lizard){
  tasted.add(i);
  if(tasted.size===s.elixirs.slots.length){
   tasted.clear();
   closeModal();
   spell=lizard?{start:clock,duration:1.55,lizard,p:0}:null;
   bubble.hidden=true;
   meeting=false;
   s.recipePending=true;save();
   const roomsLeft=Object.keys(names).filter(id=>id!==s.room);
   blackout={start:clock+(lizard?1.55:0),destination:roomsLeft[Math.floor(Math.random()*roomsLeft.length)],short:reduced.matches};
   document.body.inert=true;
   sound('woozy');
   return
  }
  if(i>=6){
   hero.pawDistance=0;
   closeModal();spell={start:clock,duration:lizard?5:2.2,lizard,p:0}
  }
 }
 function updateBlackout(){
  const trip=blackout;
  const t=(clock-trip.start)*(trip.short?3:1);
  const clamp=x=>Math.min(1,Math.max(0,x));
  const fall=clamp((t-.86)/.48);
  hero.fall=trip.short||trip.moved?null:{t,fall:fall*fall};
  if(fall===1&&!trip.landed){
   trip.landed=true;sound('thump')
  }
  const dark=clamp((t-1.6)/.65)*clamp((3.55-t)/.8);
  document.body.style.setProperty('--blackout',dark);
  if(t>=2.45&&!trip.moved){
   trip.moved=true;
   hero.fall=null;
   if(s.atTable){finale.leave();s.atTable=false}
   visit(trip.destination,s.room);
   if(!s.atTable)Object.assign(hero,{x:145,y:182,dir:1});
   $('tip').textContent={
    dock:'Саша открыла глаза. Волны качали причал. Или это всё ещё зелья?',
    loft:'Саша насчитала два созвездия Кота. Через пару секунд они слились в одно.',
    hall:'Из-под стола донеслось тихое «ик». На этот раз сундучок был ни при чём.'
   }[trip.destination];
   sound('wake')
  }
  if(t>=3.55){
   blackout=null;document.body.inert=false;
   document.body.style.removeProperty('--blackout')
  }
 }
 let departure=null,patrolTime=0,collectorButton=null,meeting=false,goodbye=0;
 function walkPier(dt){
  if(!collectorButton||s.room!=='dock'||s.gifts.includes(3))return;
  if(meeting&&!target&&!$('modal').open&&clock>=goodbye){
   meeting=false;
   if($('who').textContent===goblin.name)bubble.hidden=true;
   updateSpeaker()
  }
  if(meeting||reduced.matches){
   collector.pose={dir:hero.x>collector.x?1:-1};
   return
  }
  if($('modal').open)return;
  patrolTime=(patrolTime+dt)%20;
  const pose=collector.pose=goblin.patrol(patrolTime);
  collectorButton.classList.toggle("faces-left",pose.dir<0);
  if(pose.x===collector.x)return;
  collector.x=pose.x;
  collectorButton.style.left=pose.x/4+'%';
  collectorButton.lastElementChild.style.setProperty('--anchor',pose.x/4+'cqw')
 }
 const rooms={
 hall:[spot('kobold',kobold.name,335,191,78,58),spot('smith','Мастер',225,136,51,49),spot('bard',bard.name,151,103,44,40),spot('cat',wizardName,39,194,61,49),spot('up','В мансарду',306,104,43,61),spot('raccoon',paketych.name,296,158,36,51),spot('out','На причал',371,130,38,64)],
 dock:[collector,spot('back','В таверну',43,134,48,66),spot('ship','Парусник',353,119,80,86)],
 loft:[spot('vespera','Веспера',169,148,40,59),spot('back','В таверну',36,138,64,43),spot('chart','Атлас',122,112,46,26),spot('scope','Телескоп',293,130,56,81),spot('sky','Ночное небо',219,86,84,76)]
 };
 const initial={pages:[],edited:0,room:'hall',gifts:[],jobs:[],pending:[]};
 const key='tavern-point-click-v2';let s=structuredClone(initial);
 try{const saved=JSON.parse(localStorage.getItem(key));if(saved&&rooms[saved.room]&&['jobs','gifts','pending'].every(k=>Array.isArray(saved[k])))s={...s,...saved}}catch{}
 if(s.memory?.rolls)delete s.memory.rolls;
 if(!s.wizardVersion){
  s.gifts=s.gifts.filter(i=>i!==6);
  s.pending=s.pending.filter(i=>i!==6);
  s.wizardVersion=1;
 }
 // Retire the placeholder flask previously awarded with the star puzzle.
 if(!s.vesperaVersion){
  s.gifts=s.gifts.filter(i=>i!==5);s.pending=s.pending.filter(i=>i!==5);
  s.vesperaVersion=1
 }
 // Replace the extra die from the hearth with the traveller's own gift.
 if(!s.koboldVersion){
  s.gifts=s.gifts.filter(i=>i!==1);s.pending=s.pending.filter(i=>i!==1);
  s.koboldVersion=1
 }
 // Retire only the former fireplace quest, keeping all other progress.
 if(!s.mechanicVersion){
  for(const field of ['gifts','jobs','pending'])s[field]=s[field].filter(id=>id!==0);
  delete s.forge;s.mechanicVersion=1
 }
 if(!s.paketychVersion){
  for(const field of ['gifts','jobs','pending'])s[field]=s[field].filter(id=>id!==4);
  delete s.lenses;delete s.chart;s.paketychVersion=1
 }
 if(!s.bardVersion){
  for(const field of ['gifts','jobs','pending'])s[field]=s[field].filter(id=>id!==2);
  delete s.cargo;s.bardVersion=1
 }
 // Older completed saves always opened at the banquet.
 s.atTable=s.gifts.length===7 && (s.atTable!==false||s.room==='hall');
 const save=()=>{try{localStorage.setItem(key,JSON.stringify(s))}catch{}};
 const hero={boost:0,drift:0,x:144,y:181,dir:1,walk:false};let target=null,onArrival=null,clock=0,previous=0,highlight=false,footTime=0;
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
  bubble.style.bottom=Math.min($('view').clientHeight-bubble.offsetHeight-3,($('view').clientHeight*(208-o.y+(o.id==='bard'?34:62))/208)+5)+'px'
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
 function openModal(){music.stopLine();finale.silence();target=null;onArrival=null;hero.walk=false;if(!$('modal').open)$('modal').showModal()}
 function closeModal(){music.stopLine();sound('click');if(!s.pending.length)$('modal').close()}
 document.addEventListener('click',e=>{
  if(!e.target.closest('#modal,#bag'))tasted.clear()
 },true);
 $('modal').addEventListener('cancel',e=>{
  music.stopLine();if(s.pending.length)e.preventDefault();
  else tasted.clear()
 });
 $('dismiss').onclick=()=>{tasted.clear();closeModal()};
 let unveiling=false;
 function lastLight(){
  if(reduced.matches)return enterParty();
  $('room').textContent='Таверна семи огней';
  $('transition').classList.remove('arrive');
  unveiling=true;target=null;onArrival=null;hero.walk=false;
  bubble.hidden=true;music.stopLine();music.enter('hall',true);
  $('tip').textContent='Один за другим огоньки потянулись к праздничному столу…';
  sevenLights.reveal($('view'),s.gifts,()=>{unveiling=false;enterParty()})
 }
 function enterParty(){
  departure=null;vanishing=null;spell=null;
  target=null;
  onArrival=null;
  hero.walk=false;
  s.room='hall';s.atTable=true;
  save();
  finale.start(s.recipePending?()=>{delete s.recipePending;save()}:null,s.guard);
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
  Object.assign(hero,{boost:0,drift:0,x:144,y:181,dir:1,walk:false});
  $('spots').classList.toggle('marked',highlight);
  spots()
 }
 $('newGame').onclick=()=>{
  const cancel=node('button','Отмена');
  const confirm=node('button','Начать заново','take');
  cancel.onclick=closeModal;
  confirm.onclick=()=>{
   closeModal();
   s={...structuredClone(initial),wizardVersion:1,vesperaVersion:1,koboldVersion:1,mechanicVersion:1,paketychVersion:1,bardVersion:1};
   departure=null;vanishing=null;spell=null;
   meeting=false;patrolTime=0;goodbye=0;collector.x=272;
   highlight=false;
   $('hints').setAttribute('aria-pressed','false');
   catClicked=-Infinity;
   finale.resetLines();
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
  if(!fresh)sound(index===6||index===3?'page':'bag');
  const item=gifts[index],content=$('content');content.replaceChildren();$('dismiss').hidden=fresh;
  const pic=node('div',undefined,'relic'+(fresh?' bestow':''));pic.append(WorldArt.icon(index));
  content.append(node('small',fresh?'✦  ПОЛУЧЕН ПОДАРОК':'ТВОЙ ПОДАРОК'),pic,node('h2',item.name));
  if(fresh&&index===4){
   pic.hidden=true;paketych.spill(content,node,reduced,true)
  }
  if(fresh){
   const rarity=['Необычный','Загадочный','Проклятый','Легендарный','Бездонный','Редкий','Коллекционный'][index];
   const seal=node('div',rarity+' · Огонь '+(s.gifts.length+1)+' из 7','gift-seal');
   seal.style.color=sevenLights.colors[index];
   content.querySelector('h2').after(seal);
   sevenLights.bestow(index===4?content.querySelector('.spill'):pic,index,reduced.matches)
  }
  if(item.wish)content.append(node('p',item.wish,'wish-text'));
  content.append(node('p',item.author,'credited'));
  if(index===0){
   content.append(node('p',satchel.turbine,'scroll-note'));
   const canvas=pic.firstChild,ctx=canvas.getContext('2d');
   let lastFrame=-1;
   function spin(t){
    if(!canvas.isConnected||!$('modal').open||reduced.matches)return;
    const frame=Math.floor(t/65);
    if(frame!==lastFrame){
     ctx.clearRect(0,0,48,48);ctx.drawImage(relics.icon(0,t/1000),0,0);lastFrame=frame
    }
    requestAnimationFrame(spin)
   }
   requestAnimationFrame(spin);
   if(fresh)sound('steam')
  }
  if(index===2)bard.animate(pic.firstChild,reduced);
  if(index===1)content.querySelectorAll('h2,.credited').forEach(kobold.sparkle);
  if(index===5)content.append(node('p','Даёт преимущество на спасброски против нежелательных социальных взаимодействий.','scroll-note'));
  if(index===3)goblinScroll(content);
  if(index===6){
   const read=node('button','Читать выпуск');
   read.onclick=()=>openIssue(content,node,()=>giftCard(index,fresh),reduced);
   content.append(read)
  }
  if(!fresh){
   const back=node('button','К содержимому сумки');
   back.onclick=()=>inventory(index);
   content.append(back);
   $('modal').scrollTop=0
  }
  if(fresh){const take=node('button','Положить в сумку','take');take.onclick=()=>{
    if(index===4)paketych.stop();
    const origin=(pic.hidden?content.querySelector('.spill canvas'):pic).getBoundingClientRect();
    sevenLights.kindle(index,clock);s.gifts.push(index);s.bagFocus=index;s.pending.shift();save();belt();spots();sound('bag');
    if(!reduced.matches)flyGift(WorldArt.icon(index),origin,$('bag'));
    if(s.pending.length)giftCard(s.pending[0],true);else{$('dismiss').hidden=false;closeModal();
      if(index===1&&!reduced.matches){
       vanishing=clock;bubble.hidden=true;sound('vanish')
      }else if(index===3&&!reduced.matches&&s.room==='dock'){
       departure={start:clock,...collector,progress:0};
       bubble.hidden=true;
       sound('hop')
      }else if(s.gifts.length===7)lastLight()}};content.append(take)}
  openModal();$('modal').scrollTop=0
 }
 const bag=$('bag');
 bag.prepend(satchel.icon('bag'));
 function belt(){
  $('counter').textContent='Подарки · '+s.gifts.length+' из 7'
 }
 function inventory(selected){
  sound('bag');sound('latch');
  const items=satchel.list(s),area=$('content'),grid=node('div',undefined,'loot-grid');
  const detail=node('section',undefined,'loot-detail');
  detail.setAttribute('aria-live','polite');
  $('dismiss').hidden=false;
  area.replaceChildren(node('small','Подарки · '+s.gifts.length+' из 7'),node('h2','Сумка Саши'),grid,detail);
  function inspect(i){
   const item=items[i];
   [...grid.children].forEach((btn,j)=>btn.setAttribute('aria-pressed',j===i));
   detail.replaceChildren(item.icon(),node('small',item.kind),node('h3',item.name),node('p',item.description));
   if(item.id!==undefined){
    if(item.id===0){
     const charge=node('small'),use=node('button','Запустить турбину','take');
     function update(){
      s.recharges=(s.recharges||[]).filter(time=>time>Date.now());
      const left=3-s.recharges.length;
      charge.textContent='Заряды · '+left+' / 3'+(left<3?' · +1 через '+Math.ceil((s.recharges[0]-Date.now())/1000)+' с':'');
      use.disabled=!left||s.atTable||hero.boost>0;
      use.textContent=s.atTable?'Для прогулок вне таверны':hero.boost>0?'В работе · '+Math.ceil(hero.boost)+' с':'Запустить турбину'
     }
     update();
     const timer=setInterval(()=>{if(!use.isConnected||!$('modal').open)clearInterval(timer);else update()},500);
     use.onclick=()=>{
      update();if(use.disabled)return;
      s.recharges.push((s.recharges.at(-1)||Date.now())+60000);
      hero.boost=15;save();closeModal();sound('steam');narrate('Саша','ПШ-Ш-Ш!')
     };
     detail.append(charge,node('br'),use);
     if(gifts[0].wish){
      const read=node('button','Прочесть поздравление');
      read.onclick=()=>giftCard(0,false);detail.append(read)
     }
    }else if(item.id===1){
     kobold.sparkle(detail.querySelector('h3'));
     const unlock=node('button','Открыть сундук','take');
     unlock.onclick=()=>kobold.open(s,node,area,save,()=>{tasted.clear();inventory(1)},drink);
     detail.append(unlock)
    }else{
     if(item.id===2){
      const meet=node('button','Поболтать с Бульком','take');
      meet.onclick=()=>bard.drink(node,area,reduced,()=>inventory(2));
      detail.append(meet)
     }
     if(item.id===4){
      const open=node('button','Открыть пакет','take');
      open.onclick=()=>paketych.unpack(area,node,()=>inventory(4),reduced);
      detail.append(open)
     }
     const read=node('button',item.id===6?'Открыть журнал':item.id===3?'Развернуть свиток':'Прочесть поздравление','take');
     if(item.id===6){
      read.onclick=()=>openIssue(area,node,()=>inventory(6),reduced);
      const wish=node('button','Прочесть поздравление');
      wish.onclick=()=>giftCard(6,false);detail.append(wish)
     }else read.onclick=()=>giftCard(item.id,false);
     detail.append(read)
    }
   }
  }
  items.forEach((item,i)=>{
   const btn=node('button');btn.title=item.name;btn.setAttribute('aria-label',item.name);
   btn.append(item.icon());btn.onclick=()=>{sound('click');s.bagFocus=item.id??item.name;save();inspect(i)};grid.append(btn)
  });
  if(items.length){
   const focus=selected??s.bagFocus??s.gifts.at(-1);
   inspect(Math.max(0,items.findIndex(v=>v.id===focus||v.name===focus)))
  }
  else detail.append(satchel.icon('bag'),node('p','На дне нашлась только пара крошек. А места хватит на целое приключение.'));
  openModal();$('modal').scrollTop=0
 }
 bag.onclick=()=>inventory(tasted.size?1:undefined);
 function award(indices){s.pending.push(...indices.filter(i=>!s.gifts.includes(i)&&!s.pending.includes(i)));save();if(s.pending.length){music.gift(s.pending[0]);giftCard(s.pending[0],true)}}
 function jobs(){return [
 [5,vespera.title,vespera.hint(s.memory)],
 [6,'Сбежавшие шутки',s.pages.length===3?'Три листка тихонько хихикают в сумке. Интересно, их хозяин ещё спит?':'Сквозняк разнёс шутки по трём уголкам таверны и гавани. В сумке '+s.pages.length+' из 3.'],
 [1,'Голос из кружки','Усталый путник у входа утверждает, что его прабабушка знает Сашу.'],
 [0,'Вакансия открыта',s.guard?'Мастер приготовил подарок.':s.workshop?.fixed?'Стражник ждал, как его назовут.':'На бочке у лестницы дожидался первой смены механический стражник.'],
 [2,'Ой, моя голова',s.ballad?'В награду за тишину орк протягивает Саше живой бокал.':'За стойкой Бульк тихонько булькает мелодию. Груммаш ждёт, когда Саша подхватит её на лютне.'],
 [3,'Угадай игру',goblin.hint(s.quiz)],
 [4,'Всё сложится',s.packed===4?'Пакетыч придержал для Саши самый большой пакет.':'У подножия лестницы шуршала стопка пакетов. Разобрано '+(s.packed||0)+' из 4.']
 ]}
 $('journal').onclick=()=>{sound('journal');const c=$('content');c.replaceChildren(node('small','ПУТЕВОЙ ЖУРНАЛ'),node('h2','Дела на вечер'));let list=node('ul');for(const [id,title,hint] of jobs())list.append(node('li',s.gifts.includes(id)?'✓ '+title:s.jobs.includes(id)?title+' · '+hint:({1:'У двери таверны кто-то стряхивал дорожную пыль с хвоста.',0:'У бочек что-то тикало. Кто-то шепнул «Только не красное».',2:'За стойкой кто-то настраивает лютню. На каждую ноту отзывается бокал.',3:'На причале видели ушастого с целой горой игр.',4:'Кто-то у лестницы шуршит громче всех в таверне.',5:'У окна в мансарде кто-то читает книгу вверх ногами.',6:'Во сне магистр бормочет начало анекдота.'})[id]));c.append(list);
 const credits=node('details');
 credits.append(node('summary','Титры'));
 for(const [text,url] of [
  ['Озвучка диалогов и тостов · elevenlabs.io','https://elevenlabs.io/'],
  ['Музыка и эффекты · VSCO 2 CE и Freesound · CC0','SOUND-CREDITS.md'],
  ['Restaurant ambience · stephan · Public domain','https://commons.wikimedia.org/wiki/File:Restaurant_ambience.ogg'],
  ['NausetBeach · Groov3','https://commons.wikimedia.org/wiki/File:NausetBeach.ogg'],
  ['Запись прибоя и её обработка · CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/'],
  ...jokes.map((j,i)=>['«ХА-ХА» · стр. '+((i+3)%6+1),j.url]).sort()
 ]){
  const link=node('a',text,'credited');
  link.href=url;link.target='_blank';link.rel='noopener noreferrer';
  credits.append(link,node('br'));
 }
 credits.append(node('small','Голоса обработаны и сведены для игры. Фоновые записи зациклены.'));
 c.append(credits);
 $('dismiss').hidden=false;openModal()};
 function visit(id,from){
 if(s.gifts.length===7&&id==='hall')return enterParty();
 departure=null;vanishing=null;spell=null;
 celebration.reset(clock);
 s.room=id;music.enter(id);hero.x=id==='hall'?(from==='dock'?354:314):42;hero.y=153;hero.dir=hero.x>200?-1:1;save();spots();const f=$('transition');f.textContent=names[id];f.classList.remove('arrive');void f.offsetWidth;f.classList.add('arrive');
 bubble.hidden=true;
 }
 // Spoken replies, physical actions and checks share one conversation view.
 function dialogue(who,line,options,{aside,approval,illustration,voice}={}){
  const modal=$('modal'),box=node('section',undefined,'conversation');
  const npc=node('div',undefined,'speaker'),script=node('div',undefined,'script');
  const portrait=node('canvas',undefined,'speaker-art');
  portrait.width=48;portrait.height=36;
  const g=portrait.getContext('2d');
  if(who===paketych.name)paketych.draw(g,24,54,1,'portrait',1);
  else if(who===kobold.name)kobold.portrait(g);
  else if(who===goblin.name)goblin.draw(g,25,53,1,0,true);
  else if(who==='Мастер')mechanic.master(g,24,50,0,'portrait');
  else if(who==='Веспера')vespera.draw(g,24,58,8,true);
  else if(who===bard.name)bard.draw(g,24,38,0);
  const title=node('h2',who);
  title.tabIndex=-1;
  if(who===kobold.name)kobold.sparkle(title);
  script.append(title);
  for(const sentence of line.split('\n')){const p=node('p',sentence);if(who===kobold.name)kobold.sparkle(p);script.append(p)}
  if(aside)script.append(node('p',aside,'stage-direction'));
  if(approval)script.append(node('p','♥ '+who+' одобряет','approval'));
  npc.append(portrait,script);
  if(illustration)npc.append(illustration);
  const player=node('div',undefined,'your-turn');
  const avatar=node('canvas');avatar.width=avatar.height=32;
  actors(avatar.getContext('2d'),'hero',16,52,0,false,1);
  player.append(avatar,node('b','Саша'),node('span','Выберите реплику'));
  const list=node('div',undefined,'lines');
  list.setAttribute('role','group');list.setAttribute('aria-label','Ответ Саши');
  const replies=options.map(([label,action,kind])=>{
   const b=node('button');
   const cursor=node('span','›','reply-mark');
   cursor.setAttribute('aria-hidden','true');
   b.append(cursor);
   const phrase=node('span');
   if(kind instanceof HTMLElement)phrase.append(kind);
   else if(kind&&kind!=='action')phrase.append(node('strong','['+kind+'] '));
   phrase.append(node(kind==='action'?'em':'span',kind==='action'?label:'— '+label));
   b.append(phrase);
   b.onclick=()=>{music.stopLine();sound('click');action()};
   list.append(b);
   return b
  });
  box.onkeydown=e=>{
   if(!['ArrowDown','ArrowUp'].includes(e.key))return;
   e.preventDefault();
   const i=replies.indexOf(document.activeElement);
   replies[i<0?(e.key==='ArrowDown'?0:replies.length-1):(i+replies.length+(e.key==='ArrowDown'?1:-1))%replies.length].focus()
  };
  box.append(npc,player,list);
  bubble.hidden=true;$('dismiss').hidden=false;
  $('content').replaceChildren(box);openModal();modal.scrollTop=0;
  title.focus({preventScroll:true});
  if(voice)music.speakLine(voice)
 }
 function meetCollector(){
  const talk=(line,options,voice)=>dialogue(goblin.name,line,options,{voice});
  function later(){
   closeModal();goodbye=clock+3;
   narrate(goblin.name,'Я подожду. До конца распродажи ещё целых… ОЙ.')
  }
  function accept(){
   bubble.hidden=true;
   s.quiz=goblin.round();
   act('goblin');spots()
  }
  function bargain(){
   talk('Три игры, по пять коробок на выбор. Угадаешь все — отдам волшебный свиток. Три промаха — с тебя перекус. По лапам?',[
    ['По лапам!',accept],['Может, позже',later]
   ],'goblin-ask')
  }
  function explain(){
   talk('Я названия читать не умею! Зато помню каждую игру до последнего пикселя. Я рассказываю, ты показываешь коробку.',[
    ['А мне что за это?',bargain],['Я ещё вернусь',later]
   ])
  }
  talk('Пс-с! Ты в играх разбираешься? Я тут на распродаже сэкономил целое состояние… А по дороге всё перепутал. Поможешь?',[
   ['Что перепутал?',explain],['А что взамен?',bargain],['Я попозже',later]
  ],'goblin-hello')
 }
 function act(id){
 sound(id==='back'&&s.room==='loft'?'up':id);const say=(msg)=>narrate('Саша',msg);
 switch(id){
 case 'out':return visit('dock','hall');case 'up':return visit('loft','hall');case 'back':return visit('hall',s.room);
 case 'vespera':case 'ember':case 'ripple':case 'shade':
  return vespera.interact(id,{s,node,area:$('content'),open:openModal,close:closeModal,save,spots,narrate,award,reduced,dialogue});
 case 'kobold':
  if(!s.jobs.includes(1))s.jobs.push(1);
  save();
  return kobold.talk(dialogue,()=>{s.elixirs??=kobold.pack();award([1])});
 case 'smith':return mechanic.talk(s,{dialogue,save,award,node,area:$('content'),close:closeModal,refresh:spots,reduced});
 case 'guard':hero.greeted=clock;return narrate(s.guard,'Меня зовут '+s.guard+'! Осторожнее на дороге, путники!');
 case 'bard':
  if(s.quiz?.orderUp&&!s.quiz.paid){
   const food=satchel.food(s.quiz.orderUp),pic=food.icon();
   dialogue(bard.name,'Завернуть? Только чур не шуршать.',[
    ['Беру. Заверни, пожалуйста.',()=>{
     const origin=pic.getBoundingClientRect();
     s.quiz.paid=true;s.bagFocus=food.name;save();closeModal();sound('bag');spots();
     if(!reduced.matches)flyGift(food.icon(),origin,bag);
     narrate(bard.name,'Передай ушастому, чтобы хрустел на причале.')
    }],['Я ещё загляну.',closeModal]
   ],{voice:'bard-food',aside:food.name+' · 1 монета. '+food.description,illustration:pic});
   break
  }
  return bard.talk(s,{dialogue,save,award,node,area:$('content'),close:closeModal,refresh:spots,reduced});
 case 'raccoon':return paketych.talk(s,{dialogue,node,area:$('content'),close:closeModal,award,save,refresh:spots,reduced});

 case 'goblin':
  if(!s.jobs.includes(3))s.jobs.push(3);
  if(!s.quiz){meetCollector();break}
  const refresh=()=>{save();spots()};
  const play=()=>goblin.quiz(s.quiz,node,$('content'),refresh,closeModal,()=>{
   delete s.quiz;
   narrate(goblin.name,'Три из трёх! С такой памятью ты мне весь список желаемого заменишь!');
   award([3])
  },dialogue);
  if(s.quiz.paid){
   const treat=satchel.food(s.quiz.orderUp).icon();
   dialogue(goblin.name,'М-м-м… Чую вкусняшку! Угощение мне, а тебе три новые жизни. Начнём с первой загадки?',[
    ['Отдать '+s.quiz.orderUp,()=>{
     sound('goblin');s.quiz=goblin.round(s.quiz);refresh();play()
    },'action'],['Подожди, я ещё подумаю.',closeModal]
   ],{illustration:treat});
  }else play();
  if(!$("modal").open)openModal();break;


 case 'chart':say('Кот, Корона, Корабль… Кто-то дорисовал в атласе пакет с ручками.');break;
 case 'sky':say('За окном мелькнул звёздный хвост. Интересно, в телескоп усы видно?');break;
 case 'scope':return telescope($('content'),node,openModal,reduced);
 case 'cat':
  if(s.gifts.includes(6)){narrate(wizardName,'Я не смеялся. Это усы дрожат от концентрации.');break}
  if(!s.jobs.includes(6)){
   s.jobs.push(6);music.speakLine('cat-hello','cat-ask');
   narrate(wizardName,'Саша, я чихнул во время заклинания «Развеселить офис». Три листа сбежали! Один шуршал у стойки, второй унесло к морю, а третий… Ты слышала, как наверху хихикали?');
  }else if(s.pages.length<3){
   music.speakLine('cat-ask');narrate(wizardName,'Ещё ищем листы. Проверь эти места — '+Object.keys(names).filter(k=>!s.pages.includes(k)).map(k=>names[k]).join(', ')+'.');
  }else {music.speakLine('cat-pages');editBook(s,save,()=>{
   narrate(wizardName,'Кхм. Смешно. Строго в пределах нормы. Книжка твоя!');
   award([6]);
  })}
  break;
 case 'page':
  if(!s.pages.includes(s.room))s.pages.push(s.room);
  s.bagFocus='Листок Мурция · '+['Зал','Причал','Мансарда'][Object.keys(names).indexOf(s.room)];

  say(s.pages.length===3?'Три листка! А Мурций ещё уверял, что это научный труд.':'Листок '+s.pages.length+' из 3. «'+jokes[Object.keys(names).indexOf(s.room)].setup.split('\n')[0]+'»');
  break;
 }save()
 }
 const guestIds=new Set(['kobold','vespera','raccoon','bard','smith','cat','goblin']);
 const pages={hall:[190,106],dock:[126,170],loft:[304,157]};
 function objects(){
  const local=rooms[s.room].filter(o=>s.gifts.length===7?!guestIds.has(o.id):(o.id!=='goblin'||!s.gifts.includes(3))&&(o.id!=='kobold'||!s.gifts.includes(1)));
  if(s.room==='hall'&&s.guard)local.push(spot('guard',s.guard,340,136,22,23));
  if(s.jobs.includes(5)&&!s.gifts.includes(5)&&!s.memory.parts.includes(s.room)){
   local.push({hall:spot('ember','Холодный блик',41,114,24,24),dock:spot('ripple','Лишняя звезда',111,112,29,25),loft:spot('shade','Три тени',92,110,27,30)}[s.room])
  }
  if(s.gifts.length===7&&s.room==='loft'){
   return local.map(o=>o.id==='sky'?spot('sky','Звёздный кот',229,80,62,56):o)
  }
  if(s.gifts.length===7&&s.room==='dock')return [...local,spot('moon','Подмигнуть луне',262,35,32,31)];
  if(!s.jobs.includes(6)||s.pages.includes(s.room))return local;
  return [...local,spot('page','Листок с анекдотом',...pages[s.room],24,24)]
 }
 const approaches={
  kobold:[293,191],smith:[191,157],guard:[363,155],cat:[100,183],ember:[77,153],bard:[118,153],
  vespera:[142,156],raccoon:[268,190],scope:[294,154],sky:[188,158],up:[317,151]
 };
 function go(x,y,cb){
  music.stopLine();
  meeting=false;goodbye=0;
  if((departure||vanishing!==null)&&s.gifts.length===7)return;
  bubble.hidden=true;updateSpeaker();
  const end={x:Math.min(384,Math.max(16,x)),y:Math.min(203,Math.max(151,y))};
  const route=[];
  if(s.room==='hall'){
   // The reader's nook occupies the near left corner, not the aisle.
   if(end.x<97&&end.y>155){
    if(97-end.x<end.y-155)end.x=97;else end.y=155
   }
   if((hero.x<97&&end.y>155)||(hero.y>155&&end.x<97))route.push({x:97,y:155});
  }
  route.push(end);
  function next(){
   target=route.shift();
   hero.walk=true;hero.reach=-10;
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
  if(o.id==='kobold')kobold.sparkle(caption);
  caption.style.setProperty('--anchor',o.x/4+'cqw');
  button.append(cue,caption);
  return button
 }
 // The narrator follows discoveries, even when quests are played out of order.
 function story(){
  const has=i=>s.gifts.includes(i),active=i=>s.jobs.includes(i)&&!has(i);
  const dock=s.room==='dock',loft=s.room==='loft';
  if(s.gifts.length===7)return dock
   ?'В перерывах между залпами луна косилась на Сашу. Кажется, она ждала ответного знака.'
   :'Среди созвездий завелось новое. Оно шевелило усами и тихо урчало.';
  if(s.quiz?.orderUp){
   if(s.quiz.paid)return dock
    ?'Гоблин старательно смотрел на море. Оба уха уже повернулись к шуршащему свёртку.'
    :'Из свёртка пахло так вкусно, что с причала донеслось протяжное урчание.';
   if(!loft)return dock
    ?'Ветер с берега донёс запах корицы. Гоблин сглотнул и проводил взглядом дымок над крышей.'
    :'Орк за стойкой завернул что-то в бумагу и поморщился от шороха.';
  }
  if(!has(1)&&(s.gifts.length===6||active(1)))return s.room==='hall'
   ?'Путник у двери задремал, опершись на посох. Сундучок у его ног тихонько храпел.'
   :'В таверне один из гостей прошёл три перевала, чтобы успеть к этому вечеру.';
  if(active(5)&&s.memory.parts.length===3)return 'Три голоса зазвенели в сумке. В мансарде кто-то закрыл книгу.';
  if(active(5)&&!s.memory.parts.includes(s.room))return {
   hall:'Из самого сердца огня на Сашу дохнуло холодом.',
   dock:'В гавани отражалось на одну звезду больше, чем было в небе.',
   loft:'У атласа горели три свечи. На луну легла тень крыла.'
  }[s.room];
  if(active(6)&&!s.pages.includes(s.room))return {
   hall:'Среди счетов на стойке белел клочок бумаги. Счета обычно не начинались со слов «Заходит как-то…».',
   dock:'Ветер гонял по доскам обрывок бумаги. В углу чернел отпечаток кошачьей лапы.',
   loft:'У ножки телескопа лежал листок. Кто-то нарисовал на полях кота в остроконечной шляпе.'
  }[s.room];
  if(dock){
   if(!has(3)){
    if(active(3)&&!s.quiz)return 'Из мешка выпала коробка. Гоблин поднял её, изучил со всех сторон и сунул обратно вверх ногами.';
    if(s.quiz?.lives<3)return 'Гоблин пересчитал оставшиеся сердца. На всякий случай он уже расправил салфетку.';
    if(s.quiz)return 'Гоблин тасовал коробки за спиной. Один раз из мешка донеслось отчётливое «мяу».';
    return 'По причалу бродил подозрительный гоблин с мешком. «Восемьдесят процентов… дождусь девяноста», — бормотал он.';
   }
   if(!has(2))return 'Из таверны доносились звуки лютни. Пожалуй, самая тихая баллада в истории порта.';
   return 'На досках остались мокрые следы лап и цепочка крошечных сапог. Судя по шагу, кто-то очень спешил.';
  }
  if(loft){
   if(!has(5)&&!active(5))return 'У окна сидела незнакомка. Уже десять минут она читала одну страницу. Вверх ногами.';

   return 'Латунный телескоп тихо поскрипывал. За стеклом кто-то стряхивал с усов звёздную пыль.';


  }
  if(s.gifts.length===1&&!s.jobs.some(id=>!has(id))&&s.room==='hall')return 'На балконе вспыхнул первый фонарь. Ещё шесть ждали своего часа.';
  if(active(6)&&s.pages.length===3)return 'Мурций приоткрыл один глаз. Из сумки Саши доносились три сдавленных смешка.';
  if(!has(0)&&s.guard)return 'У двери новенький стражник тихо повторял своё имя.';

  if(active(0))return 'На бочке у лестницы лежал крохотный стражник. Рядом скучала чистая табличка.';
  if(active(2))return 'Из-за стойки донеслось мелодичное бульканье. Орк взял на лютне тот же аккорд.';
  if(active(6))return !s.pages.includes('dock')
   ?'В щели под дверью застрял обрывок бумаги. От него пахло морской солью.'
   :'Над лестницей мелькнул белый уголок. Сверху донёсся сдавленный смешок.';
  if(!has(3)&&(s.quiz||s.gifts.length===6))return 'За дверью у причала кто-то бормотал про скидки. Потом звякнула монетка и послышался хохот.';
  if(!has(5)&&s.gifts.length===6)return 'Вверху шелестели страницы. Незнакомка у окна в мансарде явно кого-то ждала.';
  if(!has(4)&&(has(0)||s.jobs.includes(4)||s.gifts.length===6))return 'Под лестницей зашуршало. Из кармана полосатого незнакомца выглядывало что-то синее.';
  if(!has(6)&&s.gifts.length)return 'Кот в шляпе спал на раскрытой книге. Время от времени его усы подозрительно подрагивали.';
  if(!has(2)&&s.gifts.length)return 'За стойкой сидел орк в тёмных очках. Стоило кому-то чокнуться, он хватался за голову.';
  if(!has(0)&&s.gifts.length)return 'За стойкой что-то звякнуло. По полу покатилась шестерёнка.';
  if(s.jobs.length)return 'От двери донеслось очень вежливое механическое покашливание.';
  return 'Стоило Саше войти, как в таверне разом стихли разговоры. Кто-то у камина слишком громко засвистел.';
 }
 function spots(){belt();document.body.dataset.room=s.room;
 $('view').style.backgroundImage='url('+s.room+'.png)';
 $('tip').textContent=story();
 const overlay=$('spots');overlay.replaceChildren();$('room').textContent=names[s.room];
 collectorButton=null;
 for(const o of objects()){
  const button=makeSpot(o);
  if(o===collector)collectorButton=button;
  button.onclick=()=>{
   if(o.id==='ship'){
    if(clock-(hero.shipBell??-Infinity)<1.9)return;
    sound('ship');hero.shipBell=clock;
    if(reduced.matches)narrate('Саша','На звон колокола с мачты вспорхнули чайки.');
    return
   }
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
     else if(reduced.matches)sound('wink');
     return
    }
   }
   if(o.id==='cat'){
    catClicked=clock;
    sound('purr');
   }
   const [x,y]=o===collector?[o.x+(hero.x>o.x?36:-36),o.y+1]:approaches[o.id]||[o.x,o.y+7];
   go(x,y,()=>{
    if(hero.x!==o.x)hero.dir=hero.x<o.x?1:-1;
    if(o.id==='page'&&!hero.lizard)hero.reach=clock;
    act(o.id);
    if(!s.atTable)spots()
   });
   meeting=o===collector;
  };
  overlay.append(button)
 }
 updateSpeaker();
 }
 $('art').onclick=e=>{if(s.atTable)return;const b=$('art').getBoundingClientRect();go((e.clientX-b.left)/b.width*400,(e.clientY-b.top)/b.height*208,null)};
 $('hints').onclick=()=>{sound('hints');highlight=!highlight;$('spots').classList.toggle('marked',highlight);$('hints').setAttribute('aria-pressed',highlight)};
 let nextLocal=4;
 function frame(now){let dt=Math.min(.06,(now-previous)/1000);previous=now;clock+=dt;
 if(unveiling){requestAnimationFrame(frame);return}
 if(blackout)updateBlackout();
 if(spell){
  spell.p=(clock-spell.start)/spell.duration;
  if(spell.p>=1)spell=null
 }
 hero.lizard=!!spell?.lizard;
 if(s.atTable){
  finale.draw(dt,reduced.matches,spell,hero.fall,!!blackout);
  requestAnimationFrame(frame);
  return
 }
 if(vanishing!==null&&clock-vanishing>=1.4&&!blackout){
  vanishing=null;
  if(s.gifts.length===7){lastLight();requestAnimationFrame(frame);return}
 }
 if(departure){
  const progress=(clock-departure.start)/1.35;
  if(progress>=1||reduced.matches){
   departure=null;
   if(s.gifts.length===7){lastLight();requestAnimationFrame(frame);return}
  }else{
   if(Math.floor(progress*3)>Math.floor(departure.progress*3))sound('hop');
   departure.progress=progress
  }
 }
 if(!$('modal').open&&!document.hidden)hero.boost=Math.max(0,hero.boost-dt);
 hero.drift*=Math.exp(-dt*12);if(Math.abs(hero.drift)<.1)hero.drift=0;
 if(target){
  const dx=target.x-hero.x,dy=target.y-hero.y,d=Math.hypot(dx,dy),stride=dt*(hero.boost>0?232:116);if(Math.abs(dx)>1)hero.dir=dx>0?1:-1;
  if(hero.lizard){
   const last=hero.pawDistance||0;
   hero.pawDistance=last+Math.min(stride,d);
   if(Math.floor(last/13)!==Math.floor(hero.pawDistance/13))sound('scurry',Math.floor(hero.pawDistance/13)%2)
  }else if(clock-footTime>.23){sound('step',hero.y);footTime=clock}
 if(d<=stride||reduced.matches){if(hero.boost>0&&!reduced.matches)hero.drift=hero.dir*5;hero.x=target.x;hero.y=target.y;hero.walk=false;target=null;const cb=onArrival;onArrival=null;if(cb)cb()}else{hero.x+=dx/d*stride;hero.y+=dy/d*stride}}
 music.position(hero.x);
 if(s.room==='hall'&&clock>nextLocal&&!$('modal').open&&bubble.hidden){
  const nearby=objects().filter(o=>guestIds.has(o.id)&&o.id!=='vespera'&&Math.abs(o.x-hero.x)<110);
  const local=nearby[Math.floor(Math.random()*nearby.length)];
  if(local)music.neighbour(local.id,local.x);
  nextLocal=clock+5+Math.random()*4
 }
 walkPier(dt);
 WorldArt.draw(s.room,objects(),hero,reduced.matches?0:clock,s,target,
  clock-catClicked<1.6||(!bubble.hidden&&$('who').textContent===wizardName),departure);
 if(vanishing!==null&&s.room==='hall')kobold.draw($('art').getContext('2d'),335,191,clock,Math.max(.001,(clock-vanishing)/1.4));
 if(spell&&!reduced.matches)kobold.motes($('art').getContext('2d'),hero.x,hero.y,spell.p);
 requestAnimationFrame(frame)}
 belt();bubble.hidden=true;
 if(s.atTable)enterParty();
 else spots();
 if(s.pending.length)giftCard(s.pending[0],true);
 requestAnimationFrame(frame)
})();