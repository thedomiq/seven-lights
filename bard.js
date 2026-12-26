const bard=(()=>{
 const name='Груммаш Хриплоголосый';
 const wish='Груммаш наконец нашёл, кому передать это гадос… то есть подарок! Знакомься, это Бульк. Пей на свой страх и риск, кубик решит. Желаю, чтобы в жизни удача выпадала гораздо чаще, чем на 67+, а все праздники были такими, после которых не жалко и похмелья!';
 const ink='#241627',skin='#83af59',light='#b8d778',shade='#41623f',gold='#ffbc50',ivory='#ffedbd';
 // The base is the counter edge, also used to crop the seated bard at dinner.
 function draw(g,x,y,t){
  const {r,line,disc,poly}=relics.tools(g);
  g.save();g.translate(x,y);
  const strum=Math.round(1.6*Math.sin(t*5)),nod=Math.round(Math.sin(t*2.5));
  r(-14,-15,28,15,ink);r(-12,-14,24,14,'#71304c');
  for(const d of [-1,1]){
   disc(12*d,-11,5,ink);disc(12*d,-11,4,'#a34546');
   r(12*d-3,-14,6,2,'#de7540');r(9*d-1,-10,2,9,gold)
  }
  g.save();g.translate(0,nod);
  // Tied hair, pointed ears, brass ring and a broken tusk.
  disc(-5,-33,5,ink,4);r(-7,-36,5,2,'#5c3941');r(-6,-31,6,2,gold);
  r(-11,-28,22,15,ink);r(-8,-31,16,5,ink);r(-6,-30,10,1,'#67434b');
  for(const d of [-1,1]){
   poly(ink,d*8,-23,d*18,-26,d*15,-18,d*9,-15);
   poly(skin,d*9,-22,d*16,-24,d*13,-19,d*9,-18);
   r(12*d-1,-21,2,2,shade)
  }
  r(13,-18,2,3,gold);r(13,-18,1,1,ivory);
  r(-10,-25,20,13,shade);r(-8,-27,15,15,skin);r(-6,-27,11,2,light);
  r(-10,-18,20,8,ink);r(-8,-12,16,4,ink);r(-9,-17,18,6,shade);r(-7,-17,14,6,skin);
  r(-6,-11,11,1,shade);r(-5,-14,10,1,ink);r(-2,-15,4,1,shade);
  for(const d of [-1,1]){
   r(5*d-1,-16,2,3,ivory);r(6*d,-17,1,d===1?2:1,ivory);
   const u=d===1?1:-10;
   r(u,-24,9,6,ink);r(u+1,-18,7,1,ink);r(u+1,-23,7,3,'#392c50');
   r(u+2,-23,3,1,'#83adc7');r(u+1,-22,2,1,'#83adc7');r(u+6,-24,2,1,gold)
  }
  r(-2,-23,4,2,ink);r(-2,-19,4,2,light);r(-3,-17,6,1,shade);
  g.restore();
  // Carved pear-shaped lute and moving picking hand.
  line(-4,-6,16,-14,ink,5);line(-4,-5,16,-13,'#b76033',3);
  disc(-6,-6,9,ink,6);disc(-6,-6,8,'#a54b2b',5);disc(-5,-7,7,gold,4);
  disc(-5,-7,3,'#793621');disc(-5,-7,2,ink);
  line(-9,-5,17,-12,ivory);line(-9,-3,17,-10,'#f1a655');
  for(let i=0;i<3;i++)r(13+i*2,-14-i,1,2,gold);
  r(7,-10,6,6,ink);r(8,-10,4,5,skin);r(8,-10,3,2,light);
  r(-15,-9+strum,7,6,ink);r(-14,-8+strum,6,4,skin);r(-13,-8+strum,5,1,light);
  if(t&&t%4<2){
   const u=15+Math.round(Math.sin(t*3)*2),v=-23-Math.floor(t%4*6);
   g.globalAlpha=Math.sin(t%4*Math.PI/2);r(u,v,3,2,gold);r(u+2,v-4,1,5,gold);r(u+3,v-4,2,1,ivory)
  }
  g.restore()
 }
 function glass(g,t=0,mood=''){
  const {r,line,disc,glint}=relics.tools(g);
  const edge='#83bcca',glass='#d5fff9';
  r(33,16,11,17,edge);r(35,18,7,13,ink);r(36,16,7,2,glass);r(42,19,2,9,glass);
  r(6,12,30,27,edge);r(8,15,26,23,'#9b3b22');r(9,15,24,19,'#ea7622');
  r(11,14,17,18,'#ffb932');r(14,15,11,15,'#ffda51');r(8,36,26,2,'#d96c29');
  for(let i=0;i<14;i++){
   const x=10+i*7%22,y=34-Math.floor((i*13+t*6)%19);r(x,y,1,2,'#fff6a1')
  }
  r(7,38,28,3,glass);r(6,40,30,2,edge);r(10,40,14,1,'#fff');
  r(7,15,2,19,glass);r(10,18,1,13,ivory);r(33,18,1,11,ivory);
  for(const [x,y,a] of [[10,12,5],[16,9,5],[23,11,6],[29,10,4],[33,13,4],[12,16,3]]){
   disc(x,y,a,'#e6a759');disc(x,y-1,a-1,ivory);r(x-2,y-a+1,3,2,'#fffdf4')
  }
  for(const d of [-1,1]){
   const x=21+6*d;
   if(t%3.6>3.37||mood==='pleased'){r(x-2,23,5,1,ink);r(x-1,22,3,1,ink)}
   else{
    disc(x,23,3,ink,4);disc(x,23,2,ivory,3);r(x-1-d,21,2,5,ink);r(x-d,22,1,1,'#fff');
    line(x-3*d,mood==='sad'?18:21,x+3*d,mood==='sad'?21:18,ink,2)
   }
  }
  const frown=mood==='sad';
  r(18,30,7,1,ink);r(24,frown?31:29,3,1,ink);r(26,frown?32:28,1,1,ink);
  if(frown)r(16,31,2,1,ink);
  glint(7,19,2);glint(33,37,1)
 }
 function animate(canvas,reduced,mood=()=>''){
  const ctx=canvas.getContext('2d');
  function frame(t){
   if(!canvas.isConnected||!canvas.closest('dialog[open]'))return;
   ctx.clearRect(0,0,48,48);glass(ctx,reduced.matches?0:t/1000,mood());
   if(!reduced.matches)requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame);
  return ()=>frame(0)
 }
 function talk(s,{dialogue,save,award,node,area,close,refresh,reduced}){
  const say=(text,opts,clip,aside)=>dialogue(name,text,opts,{voice:'bard-'+clip,aside});
  const later=['Оставить барда в тишине',close,'action'];
  function gift(){
   say('Забирай Булька. Пока он не передумал.',[
    ['Принять подозрительно довольный бокал',()=>award([2]),'action'],later
   ],'gift','Двадцать лет назад я нашёл его на дне бочки. Сделал один глоток. С тех пор и болит. А пиво-то безалкогольное!')
  }
  if(s.gifts.includes(2))return say('Тише, пожалуйста. У меня до сих пор вчерашний пир.',[['Как там твоя баллада?',()=>song(false)],later],'hello');
  if(s.ballad)return gift();
  function song(first){
   say('Ой, моя голова…',[first?['Браво! Шёпотом, конечно.',gift]:['Пожалуй, одного куплета хватит.',close]],'song','Орк шёпотом допел единственный куплет. Даже Бульк перестал пузыриться.')
  }
  function ask(){
   if(!s.jobs.includes(2)){s.jobs.push(2);save();refresh()}
   say('Подыграешь мне? Только тихо. Очень тихо.',[
    ['Взять лютню',()=>play(node,area,reduced,()=>{s.ballad=true;save();song(true)}),'action'],later
   ],'ask','Орк указывает на пенистый бокал. Бульк знает мелодию. Он пробулькает её по кусочкам, а ты повтори на струнах.')
  }
  if(s.jobs.includes(2))return ask();
  say('Тише, пожалуйста. У меня до сих пор вчерашний пир.',[
   ['А когда был пир?',()=>dialogue(name,'Вчера. Уже двадцать лет как вчера. А какой именно был пир, даже Бульк не помнит.',[['Ладно. Что сыграем?',ask],later],{aside:'Орк загибает пальцы, сбивается и осторожно подпирает лоб ладонью.'})],
   ['Сыграешь что-нибудь?',ask],later
  ],'hello','Орк поправляет тёмные очки. Вот уже двадцать лет он просыпается после «вчерашнего пира». Никто не помнит, какого именно.')
 }
 function play(node,area,reduced,finish){
  const box=node('section',undefined,'ballad'),keys=node('div',undefined,'strings'),score=node('div',undefined,'score');
  const msg=node('p'),again=node('button','Послушать ещё раз'),next=node('button','Второй такт','take');
  const names=['Ля','До','Ми','Соль'],phrases=[[2,1,0],[0,2,3,1,0]];
  let round=0,pos=0,run=0,locked=true;
  const live=()=>box.isConnected&&box.closest('dialog[open]');
  msg.setAttribute('aria-live','polite');
  const buttons=names.map((n,i)=>{
   const b=node('button',n);b.style.setProperty('--wire',['#ffc55c','#99e1c4','#9ac7ff','#f4accc'][i]);
   b.onclick=()=>{
    if(locked)return;
    music.effect('pluck',i);
    if(i!==phrases[round][pos]){
     msg.textContent='«Ой… На полтона больнее». Попробуй другую струну.';
     score.children[pos].textContent=names[phrases[round][pos]];return
    }
    const note=score.children[pos++];note.className='hit';note.textContent=n;
    msg.textContent='Ещё тише…';
    if(pos===phrases[round].length){
     locked=true;again.hidden=true;next.hidden=false;
     msg.textContent=round?'Груммаш набрал в грудь воздуха…':'«Идеально. Я почти ничего не слышал».';
     next.textContent=round?'Послушать балладу':'Второй такт'
    }
   };keys.append(b);return b
  });
  async function demo(){
   const token=++run,seq=phrases[round];
   locked=true;pos=0;next.hidden=true;again.hidden=false;again.disabled=true;
   msg.textContent='Бульк показывает мелодию…';
   score.replaceChildren(...seq.map(()=>node('span','·')));
   for(const [j,i] of seq.entries()){
    if(!live()||token!==run)return;
    buttons[i].classList.add('sounding');score.children[j].textContent=names[i];
    music.effect('bubble',i);
    await new Promise(resolve=>setTimeout(resolve,510));
    buttons[i].classList.remove('sounding');
    await new Promise(resolve=>setTimeout(resolve,110))
   }
   if(!live()||token!==run)return;
   if(round&&!reduced.matches)for(const n of score.children)n.textContent='·';
   msg.textContent='Теперь повтори мелодию на струнах.';
   locked=false;again.disabled=false
  }
  again.onclick=demo;next.onclick=()=>{if(round)finish();else{round++;demo()}};
  box.append(node('small','Груммаш Хриплоголосый'),node('h2','«Ой, моя голова»'),relics.icon(2),score,keys,msg,again,next);
  area.replaceChildren(box);area.parentElement.scrollTop=0;animate(box.querySelector('canvas'),reduced);demo()
 }
 function drink(node,area,reduced,back){
  const box=node('section',undefined,'bulks'),art=relics.icon(2),caption=node('p','Бульк выжидающе приподнимает бровь.'),
   dice=node('div',undefined,'percentile'),left=node('b','—'),right=node('b','—'),
   praise=node('button','«Какая роскошная пена!»'),sip=node('button','Отпить · d100','take'),leave=node('button','В сумку');
  let praised=false,mood='';
  dice.append(left,right);caption.setAttribute('aria-live','polite');
  box.append(node('small','Проклятый предмет · 0,0 %'),node('h2','Бульк'),art,dice,caption,
   node('p','1–67 · Похмелье   ✦   68–100 · Пронесло','odds'),praise,sip,leave);
  area.replaceChildren(box);area.parentElement.scrollTop=0;
  const repaint=animate(art,reduced,()=>mood);
  function face(value){mood=value;if(reduced.matches)repaint()}
  leave.onclick=back;
  praise.onclick=()=>{
   face('pleased');praised=true;praise.disabled=true;music.effect('bubble',3);
   caption.textContent='Бульк зарделся. Проклятие осталось при своём мнении.'
  };
  sip.onclick=async()=>{
   sip.disabled=praise.disabled=true;
   const roll=1+Math.floor(Math.random()*100),bad=roll<=67;
   face(praised?'pleased':'sad');music.effect('sip');music.effect('bubble',praised?2:0);
   caption.textContent=praised?'Бульк довольно зажмурился.':'«Даже спасибо не скажешь?» Бульк обиделся.';
   const live=()=>box.isConnected&&box.closest('dialog[open]');
   if(!reduced.matches){
    await art.animate([{transform:'none'},{transform:'translateY(-9px) rotate(-32deg)'},{transform:'none'}],650).finished;
    if(!live())return;
   }
   music.effect('dice');
   function show(n){left.textContent=String(Math.floor(n/10)%10)+'0';right.textContent=n%10}
   if(!reduced.matches){
    for(const [die,dir] of [[left,1],[right,-1]]){
     die.animate([{transform:'none'},{transform:'translateY(-13px) rotate('+dir*210+'deg)',offset:.38},
       {transform:'rotate('+dir*350+'deg)',offset:.77},{transform:'translateY(-4px) rotate('+dir*365+'deg)',offset:.89},
       {transform:'rotate('+dir*360+'deg)'}],870)
    }
    for(let i=0;i<12;i++){
     show((roll+i*37+13)%100);
     await new Promise(resolve=>setTimeout(resolve,42+i*6));
     if(!live())return
    }
   }
   show(roll);face(bad?'pleased':'sad');
   caption.textContent='d100 · '+roll+' — '+(bad?'Похмелье! Голова гудит. Кто так громко зажёг свечи? Рассолу бы…':'Пронесло! Бульк разочарованно булькает.');
   music.effect(bad?'woozy':'bubble',0);
   if(bad&&!reduced.matches){
    box.animate([{transform:'none'},{transform:'rotate(-1deg)',filter:'brightness(1.25) blur(1px)'},{transform:'rotate(1deg)'},{transform:'none'}],1700);
    document.querySelector('#view').animate([{filter:'none'},{filter:'blur(4px) brightness(1.35)'},{filter:'none'}],3000)
   }
   praised=false;sip.disabled=praise.disabled=false;sip.textContent='Ещё глоток · d100'
  }
 }
 return {name,wish,draw,glass,talk,drink,animate}
})();
