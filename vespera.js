const vespera=(()=>{
 const title='То, что лучше забыть';
 const fragments={
  hall:['Осколок огня','В глубине стекла горит одна крошечная свеча. Удивительно, но пальцам совсем не горячо.','#ff9965'],
  dock:['Осколок воды','Сквозь шум прибоя слышны семь голосов. Они никак не могут договориться, кто начнёт.','#6ff6ef'],
  loft:['Осколок тени','На мгновение в стекле проступает буква «С». Остальные буквы прячутся в тени.','#d097ff']
 };
 function shard(room){
  const c=document.createElement('canvas');c.width=c.height=32;
  const g=c.getContext('2d');g.translate(16,16);g.rotate({hall:-.25,dock:.55,loft:1.9}[room]);
  g.beginPath();for(const [x,y] of [[-5,-13],[9,-7],[6,1],[9,4],[-3,14],[-9,-3]])g.lineTo(x,y);
  g.closePath();g.strokeStyle='#fff5cf';g.fillStyle=fragments[room][2];g.fill();g.stroke();
  g.clip();g.fillStyle='#37276899';g.rotate(.6);g.fillRect(1,-16,10,32);g.fillRect(-6,-16,3,32);
  moonlight.star(g,0,0,6,'white');return c
 }
 function draw(g,x,y,t,feast=false){
  const phase=t%16;
  g.save();g.translate(x,y);g.scale(2,2);
  const colors={k:'#21172e',d:'#372349',h:'#201e36',l:'#a690de',p:'#6f469f',s:'#f7bcac',f:'#ffdfc4',g:'#ffc362',w:'#faf0e4',v:'#dcd2ff',b:'#67353d',a:'#df9459'};
  function pixels(x,y,rows){
   rows.forEach((row,j)=>[...row].forEach((ch,i)=>{if(colors[ch]){g.fillStyle=colors[ch];g.fillRect(i+x,j+y,1,1)}}))
  }
  if(!feast){
   pixels(-9,-7,['kbbbbbbbbbbbbbbbbk','kaaaaaaaaaaaaaaaak','kkbbkkkkkkkkkkbbkk',' kbbk        kbbk ',' kbbk        kbbk ',' kbbk        kbbk ',' kkkk        kkkk ']);
   pixels(-6+Math.round(Math.sin(2*t)),-6,['kddkkddk','kllkkllk','khhkkhhk','khhkkhhk','khhkkhhhkk','kkkkkkkkkk'])
  }
  g.translate(0,Math.round(.55*Math.sin(t*2)));
  pixels(-9,-28,[
   '          kkkkk   ','         khhlhhk  ','      kkkkhhhlhk  ','    kkhhhhhkhkk   ',
   '   khhvvhhhhhhk   ','   khhhvvhhhhhhk  ','   khhsfvvhhhhhkk ',
   ' k khsfffswhshhk k',' kskhffffffsshhksk','  kshkgffkgfshhsk ',
   '   khsffffffshhk  ','   khhsffssshhhk  ','  kdhhpkssklphhdk ',
   ' kvvlhplvvplphlvvk',' klllpplgglppplllk','  kphhppggppphhpk ',
   '  kphppplvpppphpk ','  kpsppplpppppspk ','  kkddllgglldddkk ',
   '   kppddppddppk   ','  kdppplpplpppdk  ','  kllllplplllllk  ','  kkkkkkkkkkkkkk  ']);
  if(phase%4<.16)pixels(-4,-19,['dd dd']);
  else pixels(-4,-19,['kg kg']);
  if(!feast&&phase<7){
   pixels(-7,-16,['kaaaak kaaaak','kwwwwakawwwwk','kavvvakavvvak','kswwwakawwwsk','kbbaabkbaabbk',' kkkkkkkkkkk ']);
   const page=Math.round(10*Math.min(1,phase%3.5*2));
   g.fillStyle='#fff3c4';g.fillRect(4-page,-15,1,3)
  }else if(!feast&&phase<10){
   pixels(-9+Math.round(4*Math.sin((phase-7)*Math.PI/3)),-16-Math.round(4*Math.sin((phase-7)*Math.PI/3)),['wvvvw','kbbbk',' kkk ','  a  ',' saa '])
  }else if(!feast&&phase>11){
   const h=-20+Math.round(Math.sin(phase*4));
   moonlight.gleam(g,12,h,9,'#bc65ffb0');pixels(8,h,['v   v   ','vvvvv  l','vlvlv  l',' vvv   v',' lvvvvv ',' v  v   ']);
   for(let i=0;i<5;i++)moonlight.star(g,8+i*2,h-((t*3+i*7)%8),1,'#fff8df')
  }
  g.restore()
 }
 function hint(q){
  if(!q)return 'У окна кто-то читает книгу вверх ногами.';
  if(q.parts.length===3)return 'Три осколка тянутся друг к другу. Жрица всё ещё у окна.';
  return q.parts.length+' из 3. '+Object.keys(fragments).filter(k=>!q.parts.includes(k)).map(k=>({hall:'Холодный блик в огне.',dock:'Лишняя звезда в гавани.',loft:'Три тени под крышей.'})[k]).join(' ')
 }
 function interact(id,{s,node,area,open,close,save,spots,narrate,award,reduced,dialogue}){
  const sound=music.effect;
  const btn=(text,action,cls='')=>{
   const b=node('button',text,cls);
   b.onclick=()=>{sound('click');action()};return b
  };
  function panel(label,heading,...body){
   const box=node('div',undefined,'ritual');
   box.append(node('small',label),node('h2',heading),...body);
   area.replaceChildren(box);open();area.parentElement.scrollTop=0;return box
  }
  const text=line=>node('p',line);
  const choices=(...rows)=>{
   const list=node('div',undefined,'responses');
   for(const [label,action] of rows)list.append(btn(label,action));
   return list
  };
  function scene(label){
   const canvas=node('canvas',undefined,'ritual-art');canvas.setAttribute('aria-label',label);
   return canvas
  }
  const q=s.memory??={parts:[],trust:0,candles:[0,0,0]};
  const persist=()=>{save();spots()};
  function collect(room,line){
   if(!q.parts.includes(room))q.parts.push(room);
   persist();sound('star',q.parts.length);
   const img=shard(room);img.className='dish bestow';
   panel('Осколки · '+q.parts.length+' из 3',fragments[room][0],img,text(line),text(fragments[room][1]),
    btn('Убрать в сумку',close,'take'))
  }
  function check(skill,dc,base,win,fail,reroll=false){
   const bonus=base+kobold.bonus(s,skill);
   const value=1+Math.floor(Math.random()*20);
   if(reroll){q.inspired=true;save()}
   const canvas=scene('Двадцатигранник'),result=text('Кубик катится…');
   result.setAttribute('role','status');
   const label=reroll?'Переброс за вдохновение':'Проверка';
   const box=panel(label+' · КС '+dc,skill,canvas,result);
   const ok=value===20||(value!==1&&value+bonus>=dc);
   moonlight.animate(canvas,(g,p)=>moonlight.roll(g,p,value),2.25,
    [[.21,'dice',0],[.425,'dice',1],[.638,'dice',2],[.85,'dice',3]],()=>{
     sound(ok?'reward':'miss');
     result.className=ok?'passed':'failed';
     const verdict=value===20?'Критический успех!':value===1?'Критический провал!':ok?'Успех':'Неудача';
     result.replaceChildren(node('b',String(value)),node('span',' + '+bonus),node('span',' = '+(value+bonus)+'  ·  '+verdict));
     box.append(btn(ok?'Продолжить':'Принять результат',ok?win:fail,'take'));
     if(!ok&&!q.inspired)box.append(btn('✦ Вдохновение именинницы · перебросить',()=>check(skill,dc,base,win,fail,true)))
    })
  }
  function fire(line='В углях мерцает стекло. Рядом с очагом лежат щипцы и закопчённая кочерга.'){
   const take=()=>collect('hall','Стекло тихо звякнуло о камень. На миг в зале запахло свечным воском.');
   panel(title,'Холодный огонь',text(line),choices(
    ['Ловкость рук +'+(3+kobold.bonus(s,'Ловкость рук'))+' · КС 12 — подцепить щипцами',()=>check('Ловкость рук',12,3,take,()=>fire('Щипцы скользнули по стеклу. А вот кочергой можно поддеть сам уголёк.'))],
    ['Осторожно разгрести угли кочергой',take],
    ['Сунуть руку в огонь',()=>{sound('miss');fire('Огонь оказался горячим. Ещё одна тайна мироздания раскрыта. −1 к самоуважению.')}] ))
  }
  function sea(){
   const help=s.gifts.includes(3)?[]:[['Попросить у гоблина сеть пошире',()=>net(90,'«Вернёшь без рыбы — обижусь!»')]];
   panel(title,'Лишняя звезда',text('Звёзды стоят на месте. Только одна плывёт против течения.'),choices(
    ['Восприятие +'+(3+kobold.bonus(s,'Восприятие'))+' · КС 14 — изучить волны',()=>check('Восприятие',14,3,()=>net(65,'Каждая третья волна приносит звезду прямо к сети.',true),()=>net(33,'Вода рябит. Придётся довериться рукам.'))],
    ['Подхватить сетью',()=>net(33,'Блик проскользнёт над золотой сетью в центре.')],...help))
  }
  function net(radius,line,slow=false){
   const canvas=scene('Блик над сетью'),note=text(line);
   canvas.width=420;canvas.height=170;
   let x=0;
   const box=panel(title,'Лунный улов',canvas,note,btn('Поднять сеть',()=>{
    if(Math.abs(x)<=radius){sound('splash');collect('dock','Из сети выскользнули две рыбки и кусочек ночного неба.');return}
    sound('splash');radius+=12;note.textContent='Ускользнул! Саша расправила сеть пошире.'
   },'take'));
   const g=canvas.getContext('2d'),start=performance.now();
   function frame(now){
    if(!box.isConnected||!area.parentElement.open)return;
    const t=(now-start)/1000;
    x=reduced.matches?0:157*Math.cos(t*(slow?1.12:1.95));
    g.fillStyle='#10152e';g.fillRect(0,0,420,170);
    for(let i=0;i<120;i++){
     g.fillStyle=['#347592','#285372','#24405e'][i%3];
     g.fillRect((i*137)%420+9*Math.sin(i+t),i*37%170,16,2)
    }
    g.strokeStyle='#ffd682';g.lineWidth=2;
    for(let i=-1;i<=1.01;i+=.2){
     g.beginPath();g.moveTo(210+i*radius,83);
     g.lineTo(210-i*radius*.55,138);g.stroke()
    }
    g.strokeRect(210-radius,78,radius*2,8);
    moonlight.gleam(g,210+x,67,48,'#acfaff');moonlight.star(g,210+x,67,16,'white');
    if(!reduced.matches)requestAnimationFrame(frame)
   }
   frame(start)
  }
  function shadows(){
   const canvas=scene('Свет и тени трёх свечей');
   canvas.width=600;canvas.height=324;
   const g=canvas.getContext('2d');g.scale(1.5,1.5);
   const box=panel(title,'Сговор теней',text('«Трое хранят одну тайну». На дереве вырезан ромб. Каждая свеча скользит по собственной дорожке.'),canvas);
   const keys=['I','II','III'],targets=[2,1,3];
   const controls=node('div',undefined,'candle-controls');
   const positions=q.candles.slice();
   let animation=0;
   function paint(){
    g.fillStyle='#3e2632';g.fillRect(0,0,400,216);
    for(let i=0;i<14;i++){g.fillStyle='#291a27';g.fillRect(0,i*17,400,2)}
    let count=0;
    for(let i=0;i<3;i++){
     const a=i*Math.PI*2/3+Math.PI/2,d=(positions[i]-targets[i])*16;
     if(!d)count++;
     g.save();g.translate(200,108);g.rotate(a);
     g.strokeStyle='#b98157';g.beginPath();g.moveTo(86,-52);g.lineTo(86,52);g.stroke();
     g.fillStyle='#100c1dc9';g.beginPath();g.moveTo(49,-5);g.lineTo(-18,-d*1.8-8);g.lineTo(-18,-d*1.8+8);g.lineTo(49,5);g.fill();
     g.fillStyle='#cd8b52';g.fillRect(42,-6,12,12);
     g.translate(86,d);g.rotate(-a);moonlight.gleam(g,0,0,56,'#ffa82bd4');
     g.fillStyle='#ffdea2';g.fillRect(-5,-4,10,17);moonlight.star(g,0,-8,11,'#fffbc8');
     g.fillStyle='#fff4c2';g.textAlign='center';g.font='bold 14px Georgia';g.fillText(keys[i],0,28);g.restore()
    }
    moonlight.star(g,200,108,14,count===3?'white':'#db98f9');
    note.textContent='В центре '+count+' из 3 теней';
    if(count===3)collect('loft','Три тени сомкнулись. На стол с тихим стуком выпал кусочек темноты.')
   }
   for(let i=0;i<3;i++)controls.append(btn('Свеча '+keys[i],()=>{
    q.candles[i]=(q.candles[i]+1)%4;save();sound('rune',i);
    const from=positions.slice(),start=performance.now(),token=++animation;
    function slide(now){
     if(token!==animation||!box.isConnected||!area.parentElement.open)return;
     const u=reduced.matches?1:Math.min(1,(now-start)/260);
     for(let j=0;j<3;j++)positions[j]=from[j]+(q.candles[j]-from[j])*u*u*(3-2*u);
     paint();
     if(u<1)requestAnimationFrame(slide)
    }
    slide(start)
   }));
   const note=text('');box.append(controls,note);paint()
  }
  function offer(line,approval=0){
   q.trust=approval;save()
   dialogue('Веспера',line+'\nЯ спрятала одно воспоминание в зеркале. Оно разбилось. Один кусочек видел огонь, другой — море. Третий прячется там, где сходятся три тени.',[
    ['Я поищу осколки.',()=>{
     s.jobs.push(5);persist();close();narrate('Веспера','Если найдёшь там что-нибудь постыдное, мы с тобой никогда не встречались.')
    }],['Мне нужно подумать.',close]
   ],{approval})
  }
  function intro(){
   dialogue('Веспера','У тебя любопытная привычка. Подходить к незнакомцам в тёмных углах. Обычно так начинаются либо большие приключения, либо очень короткие биографии.',[
    ['Ты всегда настолько дружелюбна?',()=>offer('Только с теми, кто мне симпатичен. Представь, каково приходится остальным.',1)],
    ['Что ты здесь делаешь?',()=>offer('В основном жалею о собственном благоразумии.')],
    ['Ты кого-то ждёшь?',()=>check('Проницательность',12,3,()=>offer('Я оставила место для двоих. Ты заметила. Вот только для кого второе место, я не помню.',1),()=>offer('Ты так внимательно смотришь на мою книгу… Ах да. Вверх ногами.')),'Проницательность +'+(3+kobold.bonus(s,'Проницательность'))+' · КС 12'],
    ['Оставлю тебя за чтением.',close]
   ])
  }
  function ending(key,line,change){
   q.music=key;
   q.ending=line;q.change=change;q.trust+=change;persist();reveal()
  }
  function reveal(){
   const canvas=scene('Отражение Саши'),box=panel('Воспоминание вернулось','Веспера',canvas,text(q.ending));
   if(q.change>0)box.append(node('small',q.change===2?'♥ Веспера очень одобряет':'♥ Веспера одобряет','approval'));
   const key=q.music||(q.change===2?'give':q.change===-2?(q.ending.includes('собрать')?'break':'peek'):q.change===0?'share':'ask');
   music.memory(key);
   moonlight.animate(canvas,(g,p)=>moonlight.ending(g,p,key),4.2,[],()=>{
    box.append(text('«О нет. Я ведь пришла поздравить тебя с днём рождения. И вместо этого заставила тебя лезть в камин и вылавливать мою память из моря».'),
     text(q.trust>0?'«Можешь посмеяться. Только останься рядом, пока я сама не перестану».':'«О таком позоре я, пожалуй, предпочла бы забыть».'),
     btn('Принять подарок',()=>{music.fadeMemory();narrate('Веспера','Если кто-то посмеет прервать твой отдых… просто назови мне его имя.');award([5])},'take'))
   })
  }
  function restore(){
   const canvas=scene('Три осколка складываются в зеркало');
   panel(title,'Зеркало памяти',canvas);
   moonlight.animate(canvas,moonlight.mirror,3.8,[[0,'veil'],[.53,'star',0],[.635,'star',2],[.74,'star',4],[.78,'seal']],()=>{
    dialogue('Веспера','Я была куда увереннее в своём решении, пока его исполнение оставалось невозможным.',[
     ['Заглянуть первой',()=>ending('peek','«Ты уже всё видела? Какая… предусмотрительность». В стекле блеснула надпись на коробке.',-2),'action'],
     ['Молча передать зеркало',()=>ending('give','«Даже не заглянешь?» — «Это твоё воспоминание». Веспера впервые улыбнулась без тени насмешки.',2),'action'],
     ['Ты точно хочешь вспомнить?',()=>ending('ask','«Спасибо, что спросила. Да. Но решать, когда смотреть, буду я». Она глубоко вздохнула и повернула зеркало.',1)],
     ['Посмотрим вместе?',()=>check('Убеждение',15,3,()=>ending('share','«Хорошо. Только давай договоримся, что кричим по очереди». В зеркале возникли семь свечей.',1),()=>ending('share','«Нет. Я сама». Саша отошла, и через мгновение жрица позвала её обратно.',0)),'Убеждение +'+(3+kobold.bonus(s,'Убеждение'))+' · КС 15'],
     ['Разбить зеркало',()=>ending('break','«Я просила собрать его!» Вспышка освободила воспоминание. На миг в каждом осколке отразилось одно лицо.',-2),'action']
    ],{aside:'Зеркало замерло между вами. Кому принадлежит эта тайна?',illustration:canvas})
   })
  }
  if(id==='ember')return fire();
  if(id==='ripple')return sea();
  if(id==='shade')return shadows();
  if(s.gifts.includes(5))return narrate('Веспера','Примерь амулет. Попробуй сказать «нет». Правда, чудесное слово?');
  if(q.ending)return reveal();
  if(!s.jobs.includes(5))return intro();
  if(q.parts.length===3)return restore();
  narrate('Веспера',hint(q))
 }
 return {draw,shard,fragments,interact,hint,title}
})();
