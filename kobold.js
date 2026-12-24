const kobold=(()=>{
 const name='Kobold Supreme',title='Загадочный сундучок';
 const stats=['Сила','Ловкость','Телосложение','Интеллект','Мудрость','Харизма'];
 const hues=['#ef5549','#75dd8b','#ffad47','#6eaeff','#c991ff','#ff7daa','#6fe6cc','#d0b1ed'];
 const ink='#1c1420',rust='#91412e',red='#b85937',shade='#622a24',bone='#efd0a5',band='#ba9276',navy='#262435',blue='#304364',edge='#536380',gold='#ffd068';
 function canvas(w,h=w){
  const c=document.createElement('canvas');c.width=w;c.height=h;return c
 }
 // Outline and colour the traveller in layers, from the wrapped tail to the staff.
 function paint(g,t){
  const poly=(color,...pts)=>{
   g.beginPath();for(let i=0;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1]);
   g.closePath();g.fillStyle=color;g.fill()
  };
  const r=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
  const sway=Math.round(Math.sin(t*2)*1.3);
  g.save();g.translate(0,sway);
  poly(ink,34,47,37,56,22,72,13,74,6,71,3,65,4,58,8,51,13,53,8,62,11,67,17,66);
  poly(rust,34,50,33,57,20,71,12,72,6,68,5,61,9,52,11,54,7,63,11,69,18,67);
  poly(shade,11,69,18,67,33,52,28,62,17,71);
  for(const [x,y] of [[6,60],[15,66],[21,61],[26,56]])poly(band,x,y,x+2,y-2,x+7,y+5,x+6,y+7);
  poly(ink,7,53,11,49,10,46,6,48,2,55,3,48,7,43,11,42,15,51,11,56);
  poly(bone,8,52,12,49,10,44,5,47,9,43,13,50,11,54);
  g.restore();
  // Bent knees, ankle wraps and three curved claws on each foot.
  for(const [x,y] of [[51,48],[33,54]]){
   g.save();g.translate(x,y);
   poly(ink,-6,-2,7,-4,9,7,3,11,6,17,11,19,12,24,7,22,4,25,1,22,-4,25,-5,19,-7,11,-9,6);
   poly(rust,-6,0,6,-1,7,6,1,10,4,18,9,20,2,21,-4,20,-5,10,-7,6);
   poly(shade,-6,7,4,5,0,11,3,17,-3,15);
   poly(band,-5,9,3,12,3,15,-5,11);poly(band,-4,15,3,12,4,14,-4,18);
   for(const i of [-3,3,9])poly(bone,i,20,i+2,21,i+2,23);
   g.restore()
  }
  g.save();g.translate(0,Math.round(.7*Math.sin(t*2.7)));
  poly(ink,22,34,22,23,29,15,45,12,58,25,55,38,61,53,48,52,43,65,41,57,26,60);
  poly('#684237',22,31,24,20,32,14,43,17,33,34);
  poly('#946144',24,23,31,15,37,17,30,18);
  poly(navy,26,49,29,25,34,17,51,19,56,30,53,39,59,51,45,48,43,59,40,52,29,57);
  poly(blue,24,17,32,14,35,11,49,12,57,23,55,34,45,40,42,50,38,34,34,18);
  poly(edge,35,12,48,13,54,26,48,20);
  poly(bone,39,21,56,25,44,35);
  poly(band,41,26,53,27,42,31);
  poly(blue,39,35,55,28,53,39,60,49,49,45);
  poly(ink,33,18,37,19,43,36,41,37);
  poly('#8c5944',34,18,36,20,42,36,40,35);
  // Sleeves and leather bracers.
  poly(ink,32,20,39,29,36,36,43,44,42,55,38,51,32,54,26,49,22,35);
  poly(navy,32,22,37,29,32,35,35,46,28,49,24,36);
  poly(blue,24,39,28,34,31,35,30,46,28,49);
  poly(rust,30,35,35,32,39,37,34,40);poly(shade,34,40,39,37,42,44,38,45);
  poly(red,38,43,42,44,42,51,40,48,36,52,33,50);
  poly(ink,53,37,59,38,66,33,70,37,60,44,55,44);
  poly(rust,54,38,59,39,65,34,68,36,59,43,55,42);
  poly(band,58,38,60,37,62,41,60,42);
  // Swept horns, folded cheek fins, a long jaw and two slit pupils.
  g.save();g.translate(0,Math.round(Math.sin(t*1.65)));
  poly(ink,46,14,44,8,46,3,49,0,47,6,51,13,58,13,56,8,57,4,60,1,59,8,63,15,65,17,64,21,68,23,66,29,60,27,51,25,43,26,40,17);
  poly('#54281e',47,14,45,8,47,4,46,7,50,15);
  poly('#51251c',58,13,57,7,58,5,59,10,62,15);
  poly(shade,42,17,46,13,57,13,63,16,63,21,67,23,66,27,59,25,49,24,44,26);
  poly(rust,45,18,50,14,57,15,59,21,66,24,65,26,56,23,50,24);
  poly(bone,46,23,53,22,64,26,66,28,55,25,45,25);
  poly(ink,48,15,42,16,35,11,39,18,42,21,39,24,47,23,50,19);
  poly(band,47,16,41,17,37,14,42,20,47,18,42,22,47,21);
  poly(bone,46,17,40,17,42,19);
  poly(ink,62,16,66,11,65,17,67,16,64,20);
  poly(band,63,16,65,14,64,18);
  for(let i=0;i<4;i++)poly(bone,54+i*2,22+i*.65,55+i*2,24+i*.65,55+i*2,22+i*.65);
  r(ink,64,22,3,2);
  if(t%4.6<.15){r(ink,51,18,6,1);r(ink,60,18,3,1)}
  else{
   poly(ink,50,17,52,14,56,14,58,17,57,21,52,22,50,20);
   r('#bc6718',51,17,6,3);r('#e88c16',52,16,4,5);r('#ffe55a',52,17,4,3);
   r(ink,54,16,1.3,4);r('#fff4ab',52,16,2,1);r(gold,61,16,2,3);r(ink,62,17,.6,2)
  }
  g.restore();g.restore();
  poly(ink,66,71,69,3,73,2,69,72);poly('#825038',67,70,70,4,72,3,68,71);
  r('#b3784d',70,6,1,14);poly('#5f8739',71,11,75,5,74,2,72,5,74,6);
  poly('#add35d',72,11,76,8,77,9);
  poly(ink,64,35,66,28,72,24,74,26,72,29,74,32,70,37);
  poly(rust,65,34,67,29,72,25,72,27,68,30,73,30,72,32,68,32,72,34,69,36);
  r(red,68,30,4,1)
 }
 function portrait(g){
  g.save();g.scale(1.19,1.19);g.translate(-32,-.4);paint(g,1.3);g.restore()
 }
 function chest(){return relics.icon(1)}
 const art=canvas(80),box=chest();
 let last=-1;
 function draw(g,x,y,t,fade=0){
  const frame=Math.floor(t*12);
  if(frame!==last){
   const ctx=art.getContext('2d');ctx.clearRect(0,0,80,80);paint(ctx,frame/12);last=frame
  }
  g.save();g.imageSmoothingEnabled=false;
  if(fade)g.globalAlpha=1-fade;
  g.fillStyle='#140c2299';g.fillRect(x-24,y-2,49,3);
  g.drawImage(art,x-32,y-62,64,64);
  if(!fade){
   g.drawImage(box,x+14,y-20,28,28);
   moonlight.star(g,x+34,y-13,2+Math.sin(4*t),'#ffe9a8')
  }else{
   g.globalAlpha=Math.sin(fade*Math.PI);
   for(let i=0;i<38;i++){
    const u=x+Math.sin(17*i+fade*3)*(9+i%22),v=y-(i*7%52)-fade*18;
    moonlight.gleam(g,u,v,10,'#180d28');if(i%4===0)moonlight.star(g,u,v,2,'#c895ff')
   }
  }
  g.restore()
 }
 // Potions are rolled once when the chest is handed over.
 function slots(loot){
  if(loot.slots)return loot.slots;
  // Keep the original stat indices and all active bonuses in old saves.
  const pool=stats.map((_,i)=>i);
  const picks=[];
  while(picks.length<3){
   const unused=pool.filter(i=>!loot.used.includes(i));
   const choices=unused.length?unused:pool;
   const pick=choices[Math.floor(Math.random()*choices.length)];
   picks.push(pick);pool.splice(pool.indexOf(pick),1)
  }
  return loot.slots=[...picks.sort((a,b)=>a-b),loot.lizard]
 }
 function pack(){
  const loot={boost:stats.map(()=>1+Math.floor(Math.random()*3)),used:[],lizard:6};
  slots(loot);return loot
 }
 function bottle(i){
  const c=canvas(32),g=c.getContext('2d'),color=hues[i];
  const r=(x,y,w,h,t)=>{g.fillStyle=t;g.fillRect(x,y,w,h)};
  r(11,2,10,10,ink);r(12,3,8,4,'#a8663b');r(12,3,8,1,gold);
  r(10,6,12,3,'#e1faff');r(12,9,8,6,'#a590bd');
  for(const [x,y,w,h] of [[10,12,12,18],[7,14,18,14],[5,17,22,8]])r(x,y,w,h,ink);
  for(const [x,y,w,h] of [[11,12,10,17],[8,15,16,12],[6,17,20,7]])r(x,y,w,h,'#978cb4');
  r(9,17,14,9,color);r(7,18,18,6,color);r(11,26,10,2,color);
  r(8,16,16,2,'#fff7dd');r(7,18,4,4,'#ffffffaa');r(13,9,2,5,'#fff6dc');
  r(10,10,12,2,gold);r(18,12,2,3,rust);
  if(i>=6){
   r(12,17,9,10,'#443152');r(14,18,5,1,gold);r(18,19,1,3,gold);r(16,21,2,2,gold);r(16,24,2,1,gold)
  }else moonlight.star(g,17,22,4,'#fff7c0');
  return c
 }
 function sparkle(el){
  const words=el.textContent.split(/(Kobold Supreme|[Зз]агадочн[а-яё]+)/u);
  if(words.length<2)return;
  el.replaceChildren(...words.map((word,i)=>{
   if(i%2===0)return word;
   const glow=document.createElement('span');glow.className='charm-word';glow.textContent=word;return glow
  }))
 }
 function talk(dialogue,handOver){
  const speak=(line,options,aside,voice)=>dialogue(name,line,options,{voice,aside,illustration:chest()});
  const promise=()=>speak('Этот сундук ТОЧНО не мимик. Я всю дорогу спал на нём. И, заметь, при мне обе руки.',[
   ['А почему он дышит?',()=>speak('А дышу тут я. Я очень волнуюсь. Там три зелья с подписями и ещё одно… У него подпись съели.',[
    ['Кто съел?',()=>speak('Мы ведь договорились не задавать сундуку лишних вопросов.',[['Забрать сундучок',handOver,'action']],'Из-под крышки донеслось тихое «ик».')],
    ['Ладно. Доверюсь твоим предкам.',handOver]
   ],null,'kobold-breath')],
   ['Принять сундучок',handOver,'action']
  ],'Путник пересчитал пальцы. Потом ещё раз.','kobold-chest');
  const ancestors=()=>speak('Духи предков сказали, что сегодня очень особенный день. Велели найти Сашу и поделиться. Так что этот загадочный сундучок теперь твой.',[
   ['А что внутри?',promise],['Он случайно не мимик?',promise]
  ]);
  speak('Ой! Ты же Саша? Духи предков не ошиблись! Я прошёл три перевала. Зашёл на минутку передохнуть, только присел… а тут из кружки голос моей прабабушки!',[
   ['И что она сказала?',ancestors],['Из кружки? Что ты пьёшь?',()=>speak('Воду. Третий день. Прабабушка проверяет.',[['Так что ей понадобилось?',ancestors]])]
  ],'Усталый кобольд прислонился к посоху. Сундучок у его ног чуть подвинулся.','kobold-hello')
 }
 function bonus(s,skill){
  const i=({'Ловкость рук':1,'Восприятие':4,'Проницательность':4,'Убеждение':5})[skill];
  return s.elixirs?.used.includes(i)?s.elixirs.boost[i]:0
 }
 function open(s,node,area,save,back,drink){
  const loot=s.elixirs??=pack();
  const ids=slots(loot);save();
  const shelf=node('div',undefined,'elixirs'),desc=node('div',undefined,'brew');
  const label=node('h2',title);sparkle(label);
  const leave=node('button','В сумку');leave.onclick=back;
  const names=stats;
  function summary(i){
   if(i<6)return names[i]+' +'+loot.boost[i];
   return loot.used.includes(i)?'Флакон с чешуйкой':'Загадочное зелье'
  }
  function select(i){
   const used=loot.used.includes(i);
   [...shelf.children].forEach((b,index)=>{
    const j=ids[index];
    b.setAttribute('aria-pressed',j===i);b.setAttribute('aria-label',summary(j));
    b.classList.toggle('sampled',loot.used.includes(j))
   });
   const lore=[
    'Пахнет костром и кедровой смолой. Даже пробку пришлось вытаскивать двумя руками.',
    'Капля взбежала по стеклу. Пригодится, когда нужны ловкие руки.',
    'Терпкий настой горной ряби. Согревает до кончиков пальцев.',
    'На дне видна формула. С каждым глотком почерк становится разборчивее.',
    'Мятный холодок обостряет восприятие и проницательность.',
    'Сладкое послевкусие. Даже упрямый собеседник охотнее поддаётся убеждению.'
   ];
   const note=i<6?lore[i]:used?'Мир стал огромным. А хвост оказался удобным!':'Этикетку кто-то старательно обгрыз. Под пробкой что-то шевелится.';
   desc.replaceChildren(bottle(i),node('h3',summary(i)),node('p',note));
   if(used&&i<6)desc.append(node('b','Бонус действует до конца игры'),node('br'));
   const sip=node('button',used?'Ещё глоток':'Попробовать','take');
   sip.onclick=()=>{
    if(!used)loot.used.push(i);
    save();music.effect('sip');
    if(i<6){select(i);music.effect('star',i%5)}
    drink(i,i===loot.lizard)
   };
   desc.append(sip)
  }
  for(const i of ids){
   const b=node('button');b.append(bottle(i),node('span',i<6?names[i]:'?'));
   b.onclick=()=>{music.effect('clink');select(i)};shelf.append(b)
  }
  const author=node('small',name);sparkle(author);
  area.replaceChildren(author,label,shelf,desc,leave);
  select(ids[0]);area.parentElement.scrollTop=0;music.effect('chest')
 }
 function lizard(g,x,y,t,actor){
  const {r,line,disc,poly}=relics.tools(g);
  const dark='#172037',deep='#176458',leaf='#24ba87',lime='#93ed83',cream='#ffefad';
  const running=actor?.walk,phase=(actor?.pawDistance||0)*Math.PI/13;
  g.save();g.translate(Math.round(x),Math.round(y));g.scale(actor?.dir===-1?-1:1,1);g.translate(-16,-20);
  disc(15,18,14,'#140f2966',2);
  // Opposite pairs land together. The raised foot travels forward on the return stroke.
  function paw(x,side,near){
   const a=phase+(side===near?0:Math.PI);
   const u=x+(near?1:-2)+(running?Math.round(Math.cos(a)*3):0);
   const v=(near?19:18)-(running?Math.round(3*Math.max(0,Math.sin(a))):0);
   line(x,14,u,v-1,dark,2);line(x,14,u,v-1,near?leaf:deep);
   r(u,v-1,4,2,dark);r(u+1,v-1,2,1,near?lime:deep)
  }
  paw(12,false,false);paw(21,true,false);
  const lift=running?Math.round(Math.sin(phase*2)*.9):0;
  g.translate(0,lift);
  for(const [offset,c] of [[1,dark],[0,deep]]){
   for(let i=0;i<20;i++){
    const a=3.9-i*.24,d=2+i*.23,k=i/20;
    const u=running?Math.round(14*k-2):Math.round(7+Math.cos(a)*d);
    const v=running?Math.round(14+Math.sin(phase-5*k)*4*(1-k)):Math.round(12+Math.sin(a)*d+Math.sin(t*5-i*.17)*(1-k));
    disc(u,v,(i<7?0:i<15?1:2)+offset,c);
    if(!offset&&i>5)r(u,v-1,2,1,i%5?leaf:lime)
   }
  }
  disc(17,14,7,dark,5);disc(17,14,6,deep,4);disc(16,13,5,leaf,3);
  disc(19,15,3,cream,2);r(13,12,2,1,lime);r(15,14,1,1,lime);
  disc(13,16,3,dark,2);disc(13,16,2,leaf,1);
  g.translate(0,-lift);paw(12,false,true);paw(21,true,true);g.translate(0,lift);
  // Sasha's gold clasp and red ribbon.
  poly('#962c47',18,12,10,9,13,12,10,13,17,14);
  line(17,12,22,12,'#e44839',2);r(20,13,2,2,gold);r(20,13,1,1,cream);
  g.translate(0,running?2:Math.round(Math.sin(t*4)*.65)-1);
  for(const u of [15,18,21]){
   poly(dark,u-2,7,u-3,-1,u+3,6);poly('#ff8543',u-1,6,u-2,1,u+2,6)
  }
  disc(22,7,8,dark,6);disc(22,7,7,leaf,5);disc(22,5,5,lime,3);
  disc(26,9,5,dark,3);disc(26,9,4,leaf,2);
  disc(24,11,5,cream,1);line(24,10,29,10,deep);r(28,8,1,1,dark);
  disc(19,9,2,'#fc9261',1);r(16,7,2,1,lime);
  if(t%1.85>1.72)r(19,6,6,1,dark);
  else{
   disc(22,6,3,dark,4);disc(22,6,2,gold,3);r(22,4,2,5,dark);
   r(21,4,2,2,'#ffffee');r(23,8,1,1,cream)
  }
  if(!running&&t%2.1>1.82){r(28,11,4,1,'#ff7383');r(32,10,1,1,'#ffabb2');r(32,12,1,1,'#ffabb2')}
  g.restore()
 }
 function motes(g,x,y,p){
  g.save();g.globalAlpha=Math.sin(Math.PI*p);
  for(let i=0;i<20;i++){
   const u=x+Math.sin(11*i+p*6)*(15+i*2),v=y-90*p+(i%6-3)*6;
   moonlight.gleam(g,u,v,8,'#f3d71b99');moonlight.star(g,u,v,3,'#fffda1')
  }
  g.restore()
 }
 return {name,title,portrait,draw,chest,bottle,pack,talk,sparkle,open,bonus,lizard,motes}
})();
