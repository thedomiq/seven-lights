// The workshop shares its pixel art with the tavern, bag and feast.
const mechanic=(()=>{
 const ink='#281a2c',brass='#e39439',light='#ffe49a',rust='#904328',blue='#6bf5e8';
 const paint=g=>(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
 function pixels(g,x,y,rows){
  const r=paint(g),pal={k:ink,b:'#5c3030',c:rust,r:'#cf5522',o:'#ff923f',y:brass,l:light,s:'#ffc38e',p:'#cd795e',t:'#276475',a:blue,w:'#fff9ce',g:'#397c72',m:'#87849b'};
  rows.forEach((row,j)=>[...row].forEach((v,i)=>{if(pal[v])r(x+i,y+j,1,1,pal[v])}))
 }
 function steam(g,x,y,t){
  const r=paint(g);
  g.save();
  for(let i=0;i<6;i++){
   const p=(t*1.6+i/6)%1;
   g.globalAlpha=(1-p)*.65;
   r(x+Math.sin(p*8+t*4)*2,y-p*12,1+Math.floor(p*4),2,'#ffedd2')
  }
  g.restore()
 }
 function gear(g,x,y,d,a,color=brass){
  const r=paint(g);
  for(let i=0;i<8;i++){
   const b=i*Math.PI/4+a;
   for(let j=1;j<=d;j++)r(x+Math.sin(b)*j-1,y+Math.cos(b)*j-1,2,2,color)
  }
  r(x-1,y-1,2,2,light)
 }
 function machine(g,x,y,t,awake=true,greeting=Infinity){
  g.save();g.translate(Math.round(x),Math.round(y));
  const r=paint(g),p=awake?t%12:0;
  const pulse=(time,start,end)=>Math.max(0,Math.min(1,(time-start)*4,(end-time)*4));
  const salute=t&&awake?pulse(greeting,0,2.1):0;
  const march=p>4&&p<6&&!salute?Math.sin((p-4)*Math.PI*3):0;
  const turn=salute?-1:pulse(p,1,2.3)-pulse(p,2.5,3.8)-pulse(p,9,10.6);
  const vent=p>7&&p<8.4&&!salute;
  for(const d of [-1,1]){
   const h=Math.round(Math.max(0,d*march)*3);
   pixels(g,d*4-3,-5-h,[' kkmkk',' kccck','kbyyyk','kccbbk','kkkkkk'])
  }
  g.translate(Math.round(march),Math.round(-Math.abs(march)+pulse(p,7,8.4)-salute));
  pixels(g,-6,-10,[' kkkkkkkkkkk','kyyylllyyycck','kcyktttttkyck','kcyktttttkyck','kbyktttttkybk','kbyyyyyyyyybk',' kbbbbbbbbbk']);
  if(awake){
   for(let j=0;j<3;j++)r(-2+j*2,-7,1,2,j<=Math.floor(t*2)%4||salute?blue:'#193649')
  }
  for(const d of [-1,1]){
   const reach=d<0?salute:vent?.55:0;
   const ex=d*Math.round(8+7*reach),ey=-5-Math.round(5*reach);
   const hx=ex-d*Math.round(reach*2),hy=ey+2-Math.round(reach*8);
   const {line,disc}=relics.tools(g);
   line(d*6,-8,ex,ey,ink,3);line(ex,ey,hx,hy,ink,3);
   line(ex+1,ey,hx+1,hy,'#a09aa4');disc(d*7,-8,2,ink);disc(d*7,-8,1,brass);
   r(hx-1,hy-1,4,4,ink);r(hx,hy,2,2,brass);r(hx,hy,2,1,light)
  }
  if(vent)steam(g,7,-14,t);
  const nod=salute?Math.sin(greeting*8)*salute:pulse(p,10.6,11.5);
  g.save();g.translate(Math.round(turn*2),Math.round(nod));
  pixels(g,-9,-18,[
   '   kkkkkkkkkkk','  kyllyyyyyyyck',' kyyyyyyyyyyycck','kbykkkkkkkkkkbybk',
   'kcykttttttttkycck','kbykttttttttkybbk',' kyyyyyyyyyyycck','  kbcyllyyyycbk'
  ]);
  if(awake){
   for(const dx of [-4,1]){
    const u=dx+Math.round(turn);
    r(u,-14,2,t%4>3.78||salute?1:2,blue);
    if(salute)r(u-1,-13,4,1,blue),r(u,-13,2,1,'#276475')
   }
   const tilt=Math.round(turn+march+Math.sin(t*5)*.6);
   r(-1,-21,1,3,light);r(-1+tilt,-22,2,2,brass);
   const lamp=salute?blue:Math.sin(t*4)>0?'#ffcd48':'#f6503e';
   moonlight.gleam(g,tilt,-22,5,lamp);r(tilt-1,-23,3,2,lamp);r(tilt,-23,1,1,light)
  }
  g.restore();
  if(salute>.72){
   r(-14,-17,6,4,ink);r(-13,-16,5,2,brass);r(-13,-16,5,1,light)
  }
  g.restore()
 }
 function master(g,x,y,t,mode='bench'){
  const bench=mode==='bench',party=mode==='party',p=t%8;
  const r=paint(g),vent=p>6.35,hit=p>1&&p<3.2;
  g.save();g.translate(Math.round(x),Math.round(y));g.scale(2,2);
  if(bench)r(-12,-2,25,3,'#21132299');
  pixels(g,-12,-20,[' kkk',' kmyk',' kcyk',' kcyk','kyyyyk','klmmybk','kywryk','kcyybk','kbbcbk','kyyyyk','kbccbk','kkkkkk']);
  if(vent)steam(g,-11,-20,p);
  pixels(g,-9,-13,[
   '  kkkkkkkkkkkkkk',' kggggyyggggyyggk','kggggyyccbbccygggk','kgggyyyyyyyyyygggk',
   'kgtkybccccccbyktgk','kgtkybccyyccbyktgk','kskkybccbbccbykksk','kkkkyyyyyyyyyykkkk',
   '   kbbbbbbbbbbk','   kmmmbkkbmmmk','   kbbbk  kbbbk','  kyccbk  kbccyk','  kkkkkk  kkkkkk'
  ]);
  g.save();
  g.translate(bench&&p<3?1:0,hit?Math.round(Math.sin(p*9)):vent?-1:0);
  pixels(g,-9,-24,[
   '     kkkkkkkk','   kkbccyyyycbk','  kbcoylllllyybk','  kbbcccyyyccbbk',
   ' kbyyyyybbyyyyybk',' kbywattyyatwtybk',' kbyattbyyattbybk','  kyyyyyssyyyyyk',
   ' kprrsspssprrrpk','  kcrrooooorrrk','  kcroowwwwoock','  kcorrrrrrorck',
   '   krrooroorck','   kcrrororrck','    kcroorock','    kyrkkkryk','    kck   kck'
  ]);
  if(p>3.25&&p<5){r(-5,-19,1,1,'white');r(2,-19,1,1,'white')}
  if(vent){r(-6,-11,2,2,brass);r(5,-11,2,2,brass)}
  g.restore();
  g.save();
  g.translate(8,party?-12:-8);
  g.rotate(party?-.4+.3*Math.sin(t*4):hit?.36+.42*Math.sin(p*9):p>4&&p<5.6?.95:.2);
  pixels(g,-2,-9,['mk km','wm mm',' mmm ','  m  ','  m  ','  m  ','  m  ','  m  ',' sss ',' spp ']);
  g.restore();
  if(party){r(7,-14,5,6,rust);r(7,-14,5,1,light);r(7,-10,5,1,brass)}
  g.restore()
 }
 // Draw inside the hero's mirrored, bobbing torso transform, behind hair and arms.
 function jet(g,t,walk){
  g.save();g.scale(.5,.5);g.translate(3,-1);
  const r=paint(g),spin=t*(walk?17:4);
  if(walk&&t){
   for(let j=0;j<20;j++){
    const u=(j/20+t*3)%1;
    g.globalAlpha=(1-u)*.85;
    r(-24-27*u,-16+Math.sin(j*7+t*10)*(2+u*5)+u*4,2+j%3,1+j%2,j%5?blue:light)
   }
   g.globalAlpha=1;
   r(-29,-18,7,4,'#38c8e2');r(-31,-17,9,2,'#d7fff1')
  }
  // Twin brass pressure vessels and a dark leather mounting plate.
  r(-19,-29,14,20,ink);r(-16,-31,9,2,ink);r(-15,-30,6,2,brass);
  r(-18,-28,11,17,'#7c3d31');r(-16,-28,2,16,'#d88132');
  for(const y of [-27,-13]){r(-20,y,12,3,ink);r(-19,y,11,2,brass);r(-18,y,6,1,light)}
  r(-26,-20,7,8,ink);r(-25,-19,4,6,'#6e6472');r(-25,-19,1,6,light);
  r(-26,-18,1,4,blue);r(-22,-18,2,4,'#317c88');
  for(const [d,c] of [[7,ink],[6,'#b95624'],[5,light],[4,'#164654']]){
   for(let j=-d;j<=d;j++){
    const k=Math.round(Math.sqrt(d*d-j*j));
    r(-17-k,-19+j,k*2+1,1,c)
   }
  }
  for(let i=0;i<5;i++)for(let d=1;d<=3;d++){
   const a=spin+i*1.257+d*.21;
   r(-17+d*Math.cos(a),-20+d*Math.sin(a),1,2,d===3?blue:'#31afb5')
  }
  r(-18,-20,3,3,brass);r(-18,-20,2,1,light);
  g.restore()
 }
 function straps(g){
  pixels(g,-5,-14,[' bc     cb',' by     yb',' kb     bk','  b     b','  y     y']);
  const r=paint(g);
  r(-3,-11,6,1,'#774233');r(-1,-11,2,1,light)
 }
 const parts=[
  ['Аккумулятор','Три светящихся деления. Одного заряда хватит на целую смену.'],
  ['Котёл','Требует воды. На крышке следы чайных листьев.'],
  ['Зелье','Красное. Тикает. Мастер просил его не трогать.'],
  ['Свисток','Слышно за три деревни. Словарный запас в одну ноту.'],
  ['Пластинка','Нацарапано «Личное. При детях не включать».'],
  ['Граммофон','В раструбе тихонько звучит знакомое предупреждение.'],
  ['Колёса','Отличные подшипники. Тормоза в комплект не входят.'],
  ['Шестерни','Поворачивают голову, пока ноги стоят на месте.'],
  ['Турбина','Для быстрого отступления. Или очень быстрого наступления.']
 ];
 function icon(i){
  const c=document.createElement('canvas');c.width=c.height=32;
  const g=c.getContext('2d'),r=paint(g);
  if(i===8)return relics.icon(0);
  if(i===7){gear(g,12,17,9,0);gear(g,24,9,5,.3,blue)}
  if(i===0){
   r(12,2,8,4,brass);r(7,5,18,24,ink);r(9,7,14,20,'#19515b');
   for(const y of [6,25]){r(8,y,16,3,brass);r(9,y,13,1,light)}
   for(const y of [10,15,20]){r(11,y,10,4,'#36aca5');r(12,y,8,2,blue);r(12,y,2,2,'#fffada')}
  }
  if(i===1||i===2){
   r(12,4,8,10,brass);r(10,4,12,3,light);r(6,12,20,15,ink);
   r(8,11,16,14,i===2?'#d33546':rust);r(6,15,20,7,i===2?'#ff5151':brass);
   r(10,13,3,6,light);r(10,25,12,2,rust);
   if(i===1){r(6,17,20,3,rust);r(23,7,4,12,light)}
  }
  if(i===4||i===6){
   g.save();if(i===6)g.scale(.72,.72);
   for(const x of i===6?[16,30]:[16]){
    const y=i===6?23:16;
    for(const [d,color] of [[13,i===4?'#735677':light],[11,ink],[8,'#473449'],[6,ink],[4,i===4?'#ff634e':brass],[1,light]]){
     g.fillStyle=color;g.beginPath();g.arc(x,y,d,0,7);g.fill()
    }
   }g.restore()
  }
  if(i===3){r(5,11,22,10,blue);r(7,9,11,14,'#409ca8');r(9,11,7,9,ink);r(21,11,3,3,ink);r(7,9,11,2,light)}
  if(i===5){
   r(5,22,21,6,rust);r(7,21,17,2,light);r(9,12,4,10,brass);
   for(let j=0;j<13;j++)r(11+j,12-j*.6,2,3+j,brass);
   r(23,4,3,17,light);r(24,7,3,11,rust)
  }
  return c
 }
 function talk(s,{dialogue,save,award,node,area,close,refresh,reduced}){
  const say=(text,opts,voice,aside)=>dialogue('Мастер',text,opts,{voice,aside});
  const w=s.workshop??={parts:[null,null,null]};
  const later=['Я ещё загляну.',close];
  function story(){
   say('Триста лет я у ворот стоял, путников предупреждал. И тут один спросил, как меня зовут. А я… не знаю. Триста лет, а разработчики даже имя не прописали!',[['И что ты решил?',offer]],'smith-name')
  }
  function offer(){
   say('Ушёл искать имя. Только некому теперь у ворот стоять. Я тут сменщика почти собрал. Подсобишь?',[['Засучить рукава',bench,'action'],['А что у тебя в ранце?',pack],later],'smith-ask')
  }
  function pack(){
   say('Девяносто девять зелий лечения. Берегу для настоящего дракона.',[['А те двенадцать?',()=>say('Тренировочные.',[[s.guard?'Ладно. Береги себя.':'Давай сюда ключ.',s.guard?close:offer]])],later])
  }
  function name(){
   const form=node('form',undefined,'engrave'),input=node('input'),submit=node('button','Выгравировать','take');
   input.maxLength=18;input.required=true;input.placeholder='Имя стражника';input.setAttribute('aria-label',input.placeholder);
   const portrait=node('canvas');portrait.width=40;portrait.height=30;
   machine(portrait.getContext('2d'),20,27,1);
   form.append(portrait,node('h2','«А как меня зовут?»'),node('p','Мастер медленно повернулся к Саше. «Да чтоб тебя…»'),input,submit);
   form.onsubmit=e=>{
    e.preventDefault();
    const value=input.value.trim().replace(/\s+/g,' ');
    if(!value){input.focus();return}
    s.guard=value;save();refresh();music.effect('guardName');thanks()
   };
   area.replaceChildren(form);input.focus()
  }
  function thanks(){
   say('А мне на это триста лет понадобилось. Держи турбину, Саша. С ней уж точно на одном месте не застоишься!',[['Принять турбину',()=>award([0]),'action']], null,'Стражник гордо выпрямился. «Меня зовут '+s.guard+'!»')
  }
  function bench(){
   if(w.fixed)return name();
   if(!s.jobs.includes(0))s.jobs.push(0);
   save();refresh();
   const box=node('section',undefined,'workshop'),stage=node('canvas'),slots=node('div',undefined,'sockets'),rack=node('div',undefined,'parts');
   const note=node('div','Подбери детали по чертежу. Нажми на деталь или перетащи её в гнездо.','mechanic-note');
   note.setAttribute('aria-live','polite');
   const lever=node('button','Потянуть рычаг','take lever');
   stage.width=300;stage.height=79;
   box.append(node('small','МАСТЕРСКАЯ  ·  ЧЕРТЁЖ № 300'),node('h2','Вакансия открыта'),stage,slots,rack,note,lever);
   area.replaceChildren(box);area.parentElement.scrollTop=0;
   let test=null,start=0;
   const picks=w.parts;
   const labels=['Питание','Голос','Привод'],clues=['Три деления заряда','Произносит слова вежливо','Ноги остаются на месте'];
   function render(){
    slots.replaceChildren();
    picks.forEach((v,j)=>{
     const socket=node('button',undefined,'socket');
     socket.dataset.slot=j;socket.disabled=test!==null;
     const text=node('span');
     text.append(node('b',v===null?labels[j]:parts[v][0]),node('small',clues[j]));
     socket.append(v===null?node('i','+'):icon(v),text);
     socket.onclick=()=>{
      picks[j]=null;save();music.effect('latch');render();note.textContent=clues[j]
     };
     slots.append(socket)
    });
    [...rack.children].forEach((el,i)=>{
     el.setAttribute('aria-pressed',picks.includes(i));el.disabled=test!==null
    });
    lever.disabled=picks.includes(null)||test!==null
   }
   function fit(i){
    if(test!==null)return;
    picks[Math.floor(i/3)]=i;save();music.effect('latch');
    note.textContent=parts[i][1];render()
   }
   parts.forEach(([label,desc],i)=>{
    const part=node('button');part.append(icon(i),node('span',label));
    part.title=desc;part.setAttribute('aria-label',label);
    part.onmouseenter=part.onfocus=()=>{if(test===null)note.textContent=desc};
    let moved=false;
    part.onclick=e=>{if(!moved||!e.detail)fit(i)};
    part.onpointerdown=e=>{
     if(e.button!==0||!e.isPrimary)return;
     moved=false;part.setPointerCapture(e.pointerId);
     const ghost=icon(i);ghost.className='drag-part';
     part.onpointermove=v=>{
      if(!moved&&Math.hypot(v.clientX-e.clientX,v.clientY-e.clientY)<6)return;
      if(!moved){box.append(ghost);slots.children[Math.floor(i/3)].classList.add('target')}
      moved=true;ghost.style.left=v.clientX+'px';ghost.style.top=v.clientY+'px'
     };
     part.onlostpointercapture=()=>{ghost.remove();part.onpointermove=null;slots.querySelector('.target')?.classList.remove('target')};
     part.onpointerup=v=>{
      if(!moved)return;
      const under=document.elementFromPoint(v.clientX,v.clientY);
      if(under===stage||Number(under?.closest('.socket')?.dataset.slot)===Math.floor(i/3))fit(i);
      else note.textContent='Гнездо «'+labels[Math.floor(i/3)]+'» отмечено на чертеже.'
     }
    };
    rack.append(part)
   });
   const failures={
    1:['Котёл вскипел.','«Он нам чай заварил. А ворота кто сторожить будет?»','steam'],
    2:['Тик. Тик. Тик…','«А. Вот куда я его положил». Из копоти моргают два глаза.','thump'],
    3:['Фью-у-у!','«Убедительно. Но что именно он хотел сказать?»','whistle'],
    4:['«ОСТОРОЖНЕЕ НА ДОРОГЕ, ТЫ МЕЛКИЙ…»','Мастер выдёргивает пластинку. «Это я для личного пользования записывал».','scratch'],
    6:['Стражник наворачивает круги по крышке бочки.','«Патрулирует. Уже неплохо».','ratchet'],
    8:['ПШ-Ш-Ш!','За окном грохот. «Ну, дорогу он теперь точно знает».','steam']
   };
   lever.onclick=()=>{
    test=picks.find(i=>failures[i])??'ok';start=performance.now();render();
    note.textContent=failures[test]?.[0]||'«Осторожнее на дороге, путники!»';
    music.effect('ratchet');if(test==='ok')music.reward();else music.effect(failures[test][2])
   };
   const g=stage.getContext('2d');
   function frame(now){
    if(!box.isConnected||!box.closest('dialog').open)return;
    const age=(now-start)/1000,t=reduced.matches?0:now/1000,r=paint(g);
    r(0,0,300,79,'#291724');
    for(let i=0;i<15;i++){
     r(i*20,0,19,64,i%2?'#492631':'#512c2c');
     r(i*20+2,0,1,65,'#653536');r(i*20+8,8,2,2,brass)
    }
    for(const x of [30,271]){
     gear(g,x,24,16,t*.22,rust);gear(g,x+14,39,7,-t*.5);
     const glow=g.createRadialGradient(x,48,1,x,48,48);
     glow.addColorStop(0,'#ffb43dbc');glow.addColorStop(1,'#fc762000');r(x-48,0,96,79,glow);
     r(x-3,46,6,19,light);r(x-1,39,2,7,'#ffab3d');r(x-2,41+Math.sin(t*7),4,4,'#fff9ab')
    }
    if(!reduced.matches)for(const x of [30,271])r(x,39+Math.cos(t*9),1,3,'#fffed2');
    r(0,62,300,17,'#723b2a');r(0,64,300,2,brass);r(0,70,300,3,'#3b2027');
    const u=reduced.matches?0:Math.min(1,age);
    master(g,76,63,t,'portrait');
    r(98,58,27,6,'#417380');r(99,58,25,1,'#93d1c5');
    for(let i=0;i<5;i++)r(100+i*4,60,2,2,'#a8e6d3');
    gear(g,115,58,4,.2);gear(g,186,59,5,.3,rust);
    if(test===2&&u>.3){
     r(60,22,32,14,'#291b29');r(66,27,4,3,light);r(81,27,4,3,light)
    }

    g.save();g.translate(150+(test===6?Math.sin(u*14)*80:0),63-(test===8?u*u*145:0));
    g.scale(2.5,2.5);machine(g,0,0,t,test!==null);
    if(test===1)steam(g,6,-14,t);
    if(test===2){
     r(-9,-17,17,14,'#291a22');r(-5,-14,2,2,light);r(1,-14,2,2,light);
     if(u<.35)gear(g,0,-12,u*31,t,light)
    }
    if(test===3||test===4)for(let i=0;i<3;i++)r(9+i*2,-13+(i-1)*3,1,2,light);
    if(test===8)steam(g,6,0,t);
    g.restore();
    for(let j=0;j<3;j++){
     r(200,13+16*j,32,12,ink);r(202,15+j*16,28,8,'#513139');
     if(picks[j]!==null)r(203,16+16*j,26,6,test===picks[j]?'#ff6043':blue)
    }
    if(test!==null&&age>1.45){
     if(test==='ok'){
      w.fixed=true;save();
      say('Работает! Ну наконец-то!',[['Подойти к стражнику',name,'action']],null,'Стражник потянул Мастера за рукав.');return
     }
     if(test===8)music.effect('thump');
     note.textContent=failures[test][1];test=null;render()
    }
    requestAnimationFrame(frame)
   }
   render();requestAnimationFrame(frame)
  }
  if(s.guard)return s.gifts.includes(0)?say('Осторожнее на дороге, путники! Тьфу, старая привычка…',[['Заглянуть в ранец',pack,'action'],later]):thanks();
  if(s.jobs.includes(0))return say('А, смена пришла! Всё как оставили. Почти.',[['Продолжить сборку',bench,'action'],['Что у тебя в ранце?',pack],later]);
  say('Рюкзак не живой. Я проверял. Вчера.\nОсторожнее на дороге, путники! Тьфу ты. Опять по привычке.',[
   ['А что случилось с дорогой?',()=>say('За триста лет? Дважды перебежала курица.',[['А ты кто?',story]])],
   ['Ты вообще кто?',story],
   ['У тебя из рюкзака идёт дым.',()=>{music.effect('steam');say('Так я и думал.',[['А ты кто такой?',story],['Заглянуть в ранец',pack,'action']],null,'Гном стучит ключом по ранцу. Дыма становится вдвое больше.')}],later
  ],'smith-hello')
 }
 return {master,machine,jet,straps,talk}
})();
