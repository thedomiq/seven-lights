const satchel=(()=>{
 const menu=[
  ['медовую булочку','Медовая улитка с корицей','Тёплое тесто свёрнуто тугой спиралью. В самой серединке прячется капля липового мёда.'],
  ['вишнёвый пирожок','Пирожок с пьяной вишней','Из-под плетёной корочки выглядывают тёмные вишни. Рубиновый сок уже добрался до края салфетки.'],
  ['сырную лепёшку','Сырная лепёшка с тимьяном','Края ещё хрустят после печи. Стоит разломить лепёшку, и за половинкой потянутся длинные нити сыра.'],
  ['карамельное яблоко','Яблоко в янтарной карамели','Под тонкой карамельной скорлупкой — кислое садовое яблоко. Сверху щедрая горсть дроблёного фундука.'],
  ['имбирный пряник','Имбирная звезда в глазури','На каждом луче застыла сахарная капля. Сначала пахнет апельсиновой цедрой, а потом имбирь щиплет язык.']
 ];
 // A sixth pastry only survives in saves made with the previous menu.
 const legacy=['маковый рулет','Маковый рулет с ванилью','Под золотистой корочкой — густая маковая начинка. На пальцах остаётся ванильная пудра.'];
 const descriptions=[
  'Чудесный предмет · Необычный. Удваивает скорость на 15 секунд. Один заряд восстанавливается за минуту. При запуске владелец громко говорит «ПШ-Ш-Ш». Скрытность проверяется с помехой.',
  'Под крышкой позвякивают четыре флакона. На одном вместо этикетки остались следы мелких зубов.',
  'Проклятый бокал безалкогольного пива. Любит комплименты и обижается, если пить молча. При каждом глотке брось d100. На 1–67 жди похмелья, на 68–100 обойдётся.',
  'Алую печать кто-то пытался надкусить. Под ней поблёскивают незнакомые руны.',
  'Влезет даже сундук. Что бы ты ни достала, на дне останется ещё один пакет.',
  'Даёт преимущество на спасброски против нежелательных социальных взаимодействий.',
  'Праздничный выпуск журнала анекдотов. Главный редактор — Магистр Мурций. Тираж — один экземпляр. След от кружки — авторский.'
 ];
 function icon(kind){
  const c=document.createElement('canvas');c.width=c.height=40;
  const g=c.getContext('2d'),ink='#28152a',brown='#763124',crust='#bd5124',gold='#f59632',honey='#ffce55',light='#fff2ac';
  const r=(x,y,w,h,color)=>{g.fillStyle=color;g.fillRect(Math.round(x),Math.round(y),w,h)};
  function oval(x,y,w,h,color){
   for(let j=-h;j<=h;j++){
    const a=Math.round(w*Math.sqrt(1-(j/(h+.25))**2));r(x-a,y+j,2*a+1,1,color)
   }
  }
  function line(x,y,u,v,a,color){
   const n=Math.max(Math.abs(x-u),Math.abs(y-v));
   for(let i=0;i<=n;i++)r(x+(u-x)*i/n,y+(v-y)*i/n,a,a,color)
  }
  if(kind==='bag'){
   r(12,4,16,10,ink);r(14,6,12,8,gold);r(16,8,8,5,ink);
   r(3,14,34,21,ink);r(6,11,28,26,ink);r(5,16,30,17,brown);r(8,12,24,23,crust);
   r(7,20,26,5,ink);r(5,11,30,10,brown);r(7,12,26,7,'#db7634');r(8,12,24,2,honey);
   for(const x of [10,27]){r(x,12,3,22,brown);r(x,29,3,2,gold)}
   r(15,18,10,10,ink);r(16,19,8,8,gold);r(17,19,6,2,light);r(18,21,4,3,brown);r(19,23,2,3,brown);return c
  }
  if(kind==='page'){
   r(7,3,26,34,ink);r(9,5,22,30,'#f3bf77');r(10,6,18,27,light);
   for(const y of [10,14,18,22])r(12,y,y===22?8:15,2,'#aa6542');
   oval(25,29,3,2,brown);for(const x of [22,25,28])r(x,25,2,2,brown);return c
  }
  oval(20,29,19,8,ink);oval(20,28,18,7,'#517180');oval(20,27,18,6,'#a1cfca');
  oval(20,26,16,5,'#fff5cf');oval(20,26,14,4,'#814238');
  if(kind===0||kind===5){
   oval(20,21,15,10,ink);oval(20,21,14,9,crust);oval(20,18,13,9,gold);oval(19,17,12,7,honey);
   for(let i=0;i<122;i++){
    const t=i*.115,d=i*.09,x=19+Math.cos(t)*d,y=16+Math.sin(t)*d*.68;
    r(x,y,2,3,kind===5?ink:brown);r(x,y-1,2,1,light)
   }
   for(const [x,y] of [[11,21],[16,23],[26,22]]){r(x,y,3,6,honey);r(x,y,1,4,light)}
  }else if(kind===1||kind===2){
   oval(20,23,16,9,ink);oval(20,22,15,9,crust);oval(20,20,15,8,gold);
   oval(20,19,13,7,kind===1?'#791632':honey);
   if(kind===1){
    for(const [x,y] of [[13,16],[20,15],[26,17],[16,21],[23,21],[29,21],[10,20]]){
     oval(x,y,3,3,'#a21b41');oval(x,y-1,2,1,'#ff4960');r(x-1,y-2,2,1,'#ffb090')
    }
    for(const [x,y,u,v] of [[9,16,24,25],[16,13,31,22],[9,21,23,13],[15,25,30,16]]){
     line(x,y,u,v,3,crust);line(x,y-1,u,v-1,2,honey)
    }
    r(23,26,3,6,'#ad1836');r(23,27,1,3,'#fa3645')
   }else{
    for(const [x,y] of [[11,17],[17,14],[19,19],[27,16],[24,22],[13,22],[29,20]]){
     oval(x,y,2,1,'#df6820');r(x-1,y,2,1,gold);r(x-1,y+2,3,1,light)
    }
    for(const [x,y] of [[13,19],[23,15],[17,22],[29,18],[21,21],[9,18]]){r(x,y,2,1,'#416332');r(x+1,y-1,2,1,'#76a532')}
    for(const [x,h] of [[11,4],[17,8],[21,5]]){r(x,24,3,h,honey);r(x,25,1,h-2,light)}
   }
   for(let i=0;i<5;i++)r(9+i*5,27+(i%2),2,1,honey)
  }else if(kind===3){
   line(20,13,24,2,4,ink);line(21,13,25,3,2,'#ffca82');
   for(const x of [16,24]){
    oval(x,20,10,11,ink);oval(x,20,9,10,'#9b1836');oval(x,18,9,8,'#e73526');oval(x,16,8,5,gold)
   }
   for(const [x,h] of [[10,6],[15,10],[21,6],[25,8],[29,5]]){r(x,16,3,h,'#fa7921');r(x,16,1,h-1,honey)}
   for(const [x,y] of [[13,14],[18,12],[23,16],[25,13],[27,17],[11,17],[19,18]])r(x,y,2,2,light)
   r(10,19,2,4,'#fffce2');r(12,18,2,2,light)
  }else{
   function star(size,y,color,width){
    const pts=Array.from({length:10},(_,i)=>{
     const t=i*Math.PI/5,d=i%2?size*.54:size;
     return [Math.round(20+Math.sin(t)*d),Math.round(y-Math.cos(t)*d*.91)]
    });
    pts.forEach(([x,v],i)=>{const [u,w]=pts[(i+1)%10];line(x,v,u,w,width,color);
     if(width>1)for(let k=0;k<=12;k++)line(20,y,Math.round(x+(u-x)*k/12),Math.round(v+(w-v)*k/12),2,color)})
   }
   star(17,20,ink,3);star(16,19,brown,2);star(15,17,'#d47430',2);star(12,18,'#fff5ce',1);
   oval(20,18,3,3,'#b02133');r(19,16,2,2,'#ffaca3')
  }
  return c
 }
 function food(key){
  const i=menu.findIndex(item=>item[0]===key),[,name,description]=menu[i]||legacy;
  return {name,description,kind:'Из печи таверны',icon:()=>icon(i<0?5:i)}
 }
 function list(s){
  const items=[];
  if(s.quiz?.paid&&s.quiz.orderUp)items.push(food(s.quiz.orderUp));
  if(!s.gifts.includes(6))for(const room of s.pages){
   const i=['hall','dock','loft'].indexOf(room);
   items.push({name:'Листок Мурция · '+['Зал','Причал','Мансарда'][i],kind:'Страница журнала',description:jokes[i].setup+'\n…',icon:()=>icon('page')})
  }
  if(!s.gifts.includes(5))for(const room of s.memory?.parts||[]){
   const [name,description]=vespera.fragments[room];
   items.push({name,kind:'Зеркало памяти',description,icon:()=>vespera.shard(room)})
  }
  for(const id of s.gifts)items.push({name:gifts[id].name,description:descriptions[id],kind:'Подарок',icon:()=>WorldArt.icon(id),id});
  return items
 }
 return {turbine:descriptions[0],menu:menu.map(row=>row[0]),list,food,icon}
})();
