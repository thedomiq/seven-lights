// The first spread contains new material. The last three jokes are Sasha's repairs.
function openIssue(area,node,back,reduced){
 const pages=[
  ['Вести из таверны','Проверка на прочность','Таверна и кружка с ящерицей'],
  ['Кошачий дневник','Голодный спектакль','Кот в ящике с картошкой'],
  ['Городская жизнь','Утренний забег','Кот бежит мимо будильника'],
  ['Наука о котах','Предел ласки','Кот сердито щурится'],
  ['Лесные новости','Завтрак дракона','Дракон и испуганный заяц'],
  ['Деловая хроника','Планы на пятилетку','Вывеска закрытой конторы']
 ];
 const issue=node('section',undefined,'press'),book=node('div',undefined,'spread');
 const nav=node('div',undefined,'press-nav'),info=node('span'),exit=node('button','Вернуться');
 const prev=node('button','‹'),next=node('button','›');
 prev.setAttribute('aria-label','Предыдущая страница');next.setAttribute('aria-label','Следующая страница');
 info.setAttribute('aria-live','polite');exit.onclick=back;
 const stamp=new Set(),mobile=matchMedia('(max-width:680px)');
 let current=0,start=null;
 function page(i){
  const [section,headline,alt]=pages[i],j=jokes[(i+3)%jokes.length];
  const sheet=node('article',undefined,'sheet');
  const mast=node('div',undefined,'mast');
  mast.append(node('span','№ 20'),node('b','ХА-ХА'),node('span','1 медяк'));
  const picture=node('button',undefined,'engraving');
  const illustration=node('canvas');illustration.width=144;illustration.height=54;
  cartoon(illustration.getContext('2d'),i);
  picture.append(illustration,node('span','МУРЦИЙ\nОДОБРЯЕТ','seal-print'));
  picture.setAttribute('aria-label',alt+'. Поставить печать редактора');
  picture.title='Печать редактора';
  picture.setAttribute('aria-pressed',stamp.has(i));
  picture.onclick=()=>{
   if(stamp.has(i))stamp.delete(i);else stamp.add(i);
   picture.setAttribute('aria-pressed',stamp.has(i));
   music.effect(stamp.has(i)?'purr':'page')
  };
  const footer=node('div',undefined,'folio');
  footer.append(node('span','✦'),node('span','Стр. '+(i+1)),node('span','✦'));
  sheet.append(mast,node('div',section,'column-name'),node('h3',headline),picture,node('div',j.setup,'copy'));
  if(j.ending)sheet.append(node('div',j.ending,'punch'));
  sheet.append(footer);return sheet
 }
 function show(dir=0){
  const step=mobile.matches?1:2;
  current=Math.floor(current/step)*step;
  current=(current+dir*step+pages.length)%pages.length;
  const sheets=[page(current)];
  if(step===2)sheets.push(page(current+1));
  book.replaceChildren(...sheets);
  info.textContent=(step===2?(current+1)+'–'+(current+2):current+1)+' / 6';
  if(dir&&!reduced.matches){
   const turning=dir>0?sheets.at(-1):sheets[0];
   turning.animate([{transform:'perspective(850px) rotateY('+(dir>0?-80:80)+'deg)',filter:'brightness(.65)'},{transform:'perspective(850px) rotateY(0)',filter:'brightness(1)'}],{duration:380,easing:'ease-out'})
  }
  music.effect('page');area.parentElement.scrollTop=0
 }
 prev.onclick=()=>show(-1);next.onclick=()=>show(1);
 issue.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
  e.preventDefault();show(e.key==='ArrowRight'?1:-1)
 };
 book.onpointerdown=e=>{start=[e.clientX,e.clientY]};
 book.onpointercancel=()=>{start=null};
 book.onpointerup=e=>{
  if(!start)return;
  const dx=e.clientX-start[0],dy=e.clientY-start[1];start=null;
  if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.5)show(dx<0?1:-1)
 };
 const resize=()=>show();
 mobile.addEventListener('change',resize);
 const observer=new MutationObserver(()=>{
  if(!issue.isConnected){mobile.removeEventListener('change',resize);observer.disconnect()}
 });
 observer.observe(area,{childList:true});
 nav.append(exit,prev,info,next);
 issue.append(node('div','✦  Праздничный выпуск  ✦','press-title'),book,nav);
 area.replaceChildren(issue);show();next.focus({preventScroll:true})
}

// Two-colour woodcuts, printed directly onto the page.
function cartoon(g,i){
 const {r,line,poly,disc}=relics.tools(g);
 const k='#321c25',a='#ab3922',p='#ffe7a7',m='#bd7546';
 const stroke=(x,y,u,v,w=1)=>line(x,y,u,v,k,w);
 function star(x,y){
  poly(a,x,y-5,x+1,y-1,x+4,y,x+1,y+1,x,y+5,x-1,y+1,x-4,y,x-1,y-1)
 }
 function cat(x,y,mad=false){
  g.save();g.translate(x,y);
  poly(k,-17,-3,-16,-18,-6,-12,6,-12,16,-18,17,-3);
  disc(0,0,18,k,13);disc(0,0,16,p,11);
  for(const d of [-1,1]){
   poly(a,14*d,-9,14*d,-14,9*d,-10);
   disc(7*d,-2,4,k,mad?3:5);r(7*d,-5,2,2,p);
   stroke(3*d,-6,11*d,mad?-10:-4,2);
   stroke(11*d,4,22*d,1);stroke(11*d,6,21*d,8);
   stroke(0,5,4*d,7);stroke(4*d,7,7*d,5)
  }
  poly(a,-3,2,4,2,0,6);r(-1,-10,2,5,a);
  g.restore()
 }
 function clock(x,y){
  disc(x,y,16,k);disc(x,y,14,a);disc(x,y,12,p);
  for(let j=0;j<12;j++)r(x+Math.sin(j*.524)*10,y+Math.cos(j*.524)*10,1,1,k);
  stroke(x,y,x-1,y-8,2);stroke(x,y,x+6,y-2,2);
  for(const d of [-1,1]){stroke(x+7*d,y+13,x+11*d,y+17,2);disc(x+d*12,y-13,6,k,3)}
 }
 for(let x=14;x<131;x+=3)for(let y=4;y<47;y+=3){
  if(((x-72)/57)**2+((y-28)/21)**2<1)r(x+y%2,y,1,1,'#9b452e55')
 }
 for(const x of [19,123]){star(x,17);star(x-7,35)}
 line(24,46,120,46,k);line(30,48,114,48,m);
 if(i===0){
  for(const x of [37,103]){
   r(x-3,14,7,16,k);r(x-7,25,15,20,k);r(x-5,28,11,13,a);
   r(x-4,31,9,7,p);r(x-2,17,2,10,p);r(x-4,13,9,3,m)
  }
  disc(87,31,12,k);disc(87,31,9,p);
  r(53,16,33,30,k);r(55,20,29,23,a);
  for(const x of [57,66,76])r(x,22,3,18,m);
  for(const x of [56,63,70,78,83])disc(x,17,6,k);
  for(const x of [56,63,70,78,83])disc(x,17,4,p);
  r(60,18,4,12,p);disc(62,30,2,p);
  disc(71,11,8,k,5);disc(77,12,6,k,4);disc(73,8,4,k);disc(73,8,2,p);r(73,7,1,3,k);
  stroke(63,11,54,6,2);stroke(54,6,49,10,2)
 }else if(i===1){
  cat(71,22);r(39,31,64,15,k);
  for(const x of [42,51,60,84,93,100]){disc(x,31,6,k,5);disc(x,31,4,m,3)}
  for(const y of [34,40]){r(40,y,62,5,m);stroke(42,y+2,99,y+2)}
  disc(72,31,8,k);disc(72,31,6,p);stroke(71,29,68,24);stroke(73,29,75,22)
 }else if(i===2){
  clock(40,28);disc(85,33,20,k,8);
  for(const x of [75,95]){stroke(x,34,x-14,43,3);stroke(x,34,x+10,44,3)}
  cat(102,22);stroke(72,32,63,18,3);
  for(const y of [12,16,22])stroke(50,y,68+y%4,y)
 }else if(i===3){
  cat(71,30,true);
  for(let j=0;j<4;j++){r(64+j*3,8-j,31,4,k);r(65+j*3,9-j,28,2,m)}
  r(88,5,25,10,k);r(90,6,23,7,a);
  for(const x of [35,41]){r(x,14,3,10,a);r(x,27,3,3,a)}
 }else if(i===4){
  poly(k,28,46,36,23,28,9,43,14,49,1,55,14,69,18,75,31,56,35,51,46);
  poly(a,32,43,40,25,34,14,45,19,49,10,54,19,66,22,71,29,51,30,45,43);
  disc(53,22,4,p);disc(54,22,2,k);stroke(59,30,63,35,2);
  for(const x of [97,105]){disc(x,18,4,k,12);disc(x,18,2,p,9)}
  disc(102,39,9,k);disc(101,29,10,k,8);disc(99,28,2,p);
  r(80,16,2,9,a);r(80,28,2,2,a)
 }else{
  clock(46,27);
  stroke(75,14,91,3);stroke(91,3,110,14);r(68,14,48,28,k);r(70,16,44,24,p);
  r(72,18,40,20,a);stroke(85,18,98,36,3);stroke(98,18,85,36,3)
 }
}
