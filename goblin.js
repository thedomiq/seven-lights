const goblin=(()=>{
 const name='Гоблин-мусорщик';
 const palette={k:'#211725',d:'#47303a',b:'#804637',c:'#c57643',s:'#637043',g:'#9ba94e',l:'#d4d978',e:'#d87a54',a:'#ffb436',w:'#fff4bb',p:'#995995',v:'#e498da'};
 // Two stretches of the pier in each direction, with a pause between them.
 function patrol(time){
  const phase=time%5,leg=Math.floor(time/5)%4;
  const dir=leg<2?1:-1;
  const progress=Math.min(phase/3.2,1);
  const x=dir===1?260+42*(leg+progress):344-42*(leg-2+progress);
  const stride=progress*6*Math.PI;
  const down=Math.min(1,Math.max(0,(3.5-phase)*4),phase*4);
  const anger=leg%2===1&&phase>3.55&&phase<4.7?(phase-3.55)/1.15:0;
  return {x:Math.round(x),dir,down,anger,step:Math.sin(stride),lift:Math.sin(stride*2)}
 }
 function temper(g,x,y,age){
  // Four bent strokes around a hollow centre.
  const mark=[
   '    r   r    ',
   '    r   r    ',
   '    r   r    ',
   '   r     r   ',
   'rrr       rrr',
   '             ',
   '             ',
   '             ',
   'rrr       rrr',
   '   r     r   ',
   '    r   r    ',
   '    r   r    ',
   '    r   r    '
  ];
  const size=Math.min(1,age*9,(1-age)*7)*(1+.12*Math.sin(age*Math.PI*5));
  const pixels=[];
  mark.forEach((row,j)=>[...row].forEach((ch,i)=>{
   if(ch==='r')pixels.push([Math.round(x+(i-6)*size),Math.round(y+(j-6)*size-3*Math.sin(age*Math.PI))])
  }));
  g.fillStyle='#4b1225';
  for(const [u,v] of pixels)g.fillRect(u-1,v-1,4,4);
  g.fillStyle='#ff3938';
  for(const [u,v] of pixels)g.fillRect(u,v,2,2);
  g.fillStyle='#ffae78';
  for(const [u,v] of pixels)g.fillRect(u,v,1,1)
 }
 function draw(g,x,y,t,run=0,seated=false,pose=null){
  const step=pose?.step||0,down=pose?.down||0;
  const facing=run||pose?.dir===1?-1:1;
  if(pose?.anger)temper(g,x-21*facing,y-49,pose.anger);
  const hop=Math.sin(Math.PI*(run*3%1)),bounce=Math.round(hop*20);
  g.save();
  g.translate(Math.round(x+run*(436-x)),y);
  if(!seated){
   g.fillStyle='#160f2588';g.fillRect(-18+Math.round(hop*6),-3,36-Math.round(hop*12),4);
  }
  g.translate(0,-bounce);g.scale(facing*2,2);
  function paint(x,y,rows){
   rows.forEach((row,j)=>[...row].forEach((c,i)=>{
    if(palette[c]){g.fillStyle=palette[c];g.fillRect(x+i,y+j,1,1)}
   }))
  }
  for(const side of [-1,1]){
   const swing=Math.round(side*step*2);
   const raised=Math.round(2*Math.max(0,side*(pose?.lift||0)));
   paint(side*(3+Math.round(2*hop))-3+swing,-7-Math.round(side*hop)-raised,[' kdddk',' kbbbk',' kdddk','  kbck',' kkbdk','kbbbdk','kkkkkk'])
  }
  g.translate(0,Math.round(.7*Math.sin(t*3))-Math.round(Math.abs(step)));
  if(!seated){
   g.save();g.translate(4+Math.round(step),Math.round(Math.sin(t*3+.8)*.6)-Math.round(hop*2));
   // Стопка коробок с ремнями и торчащим геймпадом.
   paint(1,-28,[' kk   kk  ','kwwwwwwwk ','kwdkweawk ','kdwwwdddk ','kdk  kddk ',' k    kk  ']);
   for(const [u,v,color] of [[0,-24,'#cb5164'],[2,-20,'#319993'],[1,-16,'#9153bc'],[2,-12,'#e28e30']]){
    g.fillStyle=palette.k;g.fillRect(u,v,10,5);
    g.fillStyle=color;g.fillRect(u+1,v+1,8,3);
    g.fillStyle=palette.w;g.fillRect(u+2,v+2,3,1);g.fillRect(u+7,v+1,1,1);
   }
   paint(5,-24,Array(16).fill('bd').concat(['kk']));paint(5,-16,['aaa','ada','aaa']);g.restore()
  }
  paint(-7,-15,['   kkkkkkkk   ','  kpppdbbppk  ',' kpvvppdbbppk ','kgspvpppdbbpk ','klgkpppppdbbk ','ksgkddddddddk ',' kkbbbaabbbbk ','  kdddaaddddk ','  kpppppppppk ',' kpppddppddppk',' kkkkkkkkkkkkk']);
  g.save();
  g.translate(-Math.round(down),Math.round(2*down)-(pose?.anger?1:0));
  paint(-12,-25,[
   '        kkkkkk         ',
   '      kklggggskk       ',
   'k    klggglgggssk    kk',
   'klkkklgggggggggsskkklsk',
   ' kgeksggggggggggskegsk ',
   '  kgekddgglggddskeesk  ',
   '  kgeskkdkldkkksgesk   ',
   '   kakasglgssagssk     ',
   '   kakggllggggssk      ',
   '    kkssggggssssk      ',
   '      kwwkkwwksk       ',
   '       kgggsssk        ',
   '        kkkkkk         ']);
  if(pose){
   const eyes=down>.5?['dd    dd','aw    aw']:pose.anger?['da    ad','ww    ww']:['wa    aw','dd    dd'];
   paint(-6,-18,t%4<.14?['dd    dd','gg    gg']:eyes)
  }else paint(-6,-18,[t%4<.16?'dd    dd':'wa    aw']);
  paint(-7,-16,['a','a']);
  g.restore();
  const lift=run?2:Math.round(1.5*Math.sin(t*3)+step);
  paint(3,-13-lift,['  kssk','  kggk',' kglgk','kggssk','ksskk ',' kk   ']);
  if(!seated)paint(-9,-12-lift,[' kkkkk ','kppvppk','kpwawpk','kppwppk','kaaaaak',' klggk ','  kkk  ']);
  g.restore()
 }
 const questions=[
  ['Stray','В какой игре я могу стать котом, потерять свою семью и искать дорогу домой среди роботов в неоновом городе?',
   ['Cat Quest','Little Kitty, Big City','Cyberpunk 2077','The Talos Principle','Rain World','Untitled Goose Game','Spiritfarer','Hollow Knight','Portal 2']],
  ['The Elder Scrolls V: Skyrim','В какой игре Драконорождённый учит слова на языке драконов, а потом одним криком сносит врагов с обрыва?',
   ['Dragon Age: Origins','Dragon’s Dogma 2','The Witcher 3: Wild Hunt','Dark Souls III','Elden Ring','Monster Hunter: World','Divinity: Original Sin 2','The Elder Scrolls IV: Oblivion','World of Warcraft']],
  ['Baldur’s Gate 3','Где я могу бросить двадцатигранник прямо в диалоге, провалить убеждение и потратить вдохновение на переброс? Всё это после побега с наутилоида!',
   ['Disco Elysium','Neverwinter Nights','Pillars of Eternity','Pathfinder: Kingmaker','Dragon Age II','Mass Effect 2','Fallout: New Vegas','The Outer Worlds','Solasta: Crown of the Magister']]
 ];
 const grumbles=[
  ['«Я сказал “мяу”! Мне теперь ещё и со стола кружку скинуть?»','«Да чтоб тебя кот за пятку цапнул! Последняя жизнь. Вспомни роботов!»'],
  ['«Ну ты даёшь! Мне что, крикнуть на весь порт? ФУС…»','«Фус Ро… Ладно, дальше опасно. Последняя жизнь!»'],
  ['«Критический промах! Убери этот кубик, он проклят!»','«Ещё одна единица?! Последняя жизнь. Вспомни личинку в глазу!»']
 ];
 const treats=satchel.menu;
 function shuffle(items){
  const copy=items.slice();
  for(let i=copy.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1));
   [copy[i],copy[j]]=[copy[j],copy[i]]
  }
  return copy
 }
 function round(previous){
  return {order:shuffle([0,1,2]),choices:questions.map(([answer,,others])=>shuffle([answer,...shuffle(others).slice(0,4)])),
   step:0,lives:3,wrong:[],bag:previous?.bag?.filter(item=>treats.includes(item))||[],last:previous?.last}
 }
 function hint(q){
  if(q?.orderUp)return q.paid?'В сумке шуршит свёрток. На причале его ждут с нетерпением.':'Ему подавай '+q.orderUp+'. Кажется, за стойкой пахло чем-то вкусным.';
  if(!q)return 'Ушастый коллекционер на причале никак не разберётся в своих покупках.';
  return 'Ушастый коллекционер приготовил три загадки. Разгадано '+(q?.step||0)+' из 3.'
 }
 function quiz(q,node,content,update,close,win,dialogue){
  const heading=node('small',name),status=node('p',undefined,'quiz-status');
  status.setAttribute('role','status');
  function fail(){
   dialogue(name,'Всё! У меня от твоих ответов аж уши свернулись! Хочешь сыграть ещё раз? Принеси мне '+q.orderUp+'!',[
    ['Ладно, по рукам.',close]
   ],{voice:'goblin-angry',aside:'Из таверны донёсся звон кружки. Гоблин навострил уши. «Опять этот морской волк ужинает в одиночку…»'})
  }
  function show(){
   const id=q.order[q.step], [answer,clue]=questions[id];
   const list=node('div',undefined,'quiz-list'),meter=node('div',undefined,'quiz-meter');
   function hearts(){
    const hearts=node('span','♥'.repeat(q.lives)+'♡'.repeat(3-q.lives));
    hearts.setAttribute('aria-label','Осталось жизней '+q.lives+' из 3');
    meter.replaceChildren(node('b','Вопрос '+(q.step+1)+' из 3'),hearts)
   }
   hearts();
   status.textContent=q.wrong.length?grumbles[id][2-q.lives]:'Выбери одну игру. Три жизни на всю викторину.';
   for(const [i,title] of q.choices[id].entries()){
    const b=node('button');
    b.append(node('b','АБВГД'[i]),node('span',title));
    b.disabled=q.wrong.includes(i);
    b.onclick=()=>{
     if(title!==answer){
      b.disabled=true;q.wrong.push(i);q.lives--;
      music.effect('miss');
      if(!q.lives){
       if(!q.bag.length){
        q.bag=shuffle(treats);
        if(q.bag.at(-1)===q.last)q.bag.reverse()
       }
       q.last=q.orderUp=q.bag.pop();
       fail()
      }else{
       hearts();
       status.textContent=grumbles[id][2-q.lives]
      }
      update();return
     }
     q.step++;q.wrong=[];
     if(q.step===3){win();return}
     music.effect('goblin');
     for(const option of list.children)option.disabled=true;
     b.classList.add('correct');
     status.textContent=q.step===1?'«Угадала! Небось тоже на распродажах ночуешь?»':'«Две из двух! Ладно, держи последнюю загадку».';
     const next=node('button','Следующий вопрос','take');
     next.onclick=show;content.append(next);next.focus();
     update()
    };
    list.append(b)
   }
   content.replaceChildren(heading,meter,node('p',clue,'quiz-clue'),list,status);
   content.parentElement.scrollTop=0
  }
  if(q.orderUp)fail();else show()
 }
 return {name,draw,patrol,quiz,round,hint}
})();
