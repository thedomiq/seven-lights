function puzzle(type,finish){
 const area=document.querySelector('#content'),modal=document.querySelector('#modal');
 let lamps=[false,false,true,false,false],bank=[0,0,0],boat=0,route=[],message='',hint=false;
 const config={
 fire:['Руны очага','Зажги все пять рун. Каждая меняет своё состояние и состояние соседей.','Начни со второй руны, затем попробуй четвёртую.'],
 cargo:['Ночной перевоз','Перевези лису, гуся и зерно к таверне. В лодке место для тебя и одного пассажира. Без присмотра лиса съест гуся, а гусь — зерно.','Сначала перевези гуся. Когда доставишь лису, забери гуся обратно.'],
 stars:['Знак путника','Начерти созвездие одним росчерком. Каждую нить можно пройти только один раз. В одну звезду можно вернуться несколько раз.','Начни с нижней левой звезды. Пройди по диагонали и обведи крышу.']
 }[type];
 const edges=[[0,1],[1,2],[2,3],[3,4],[4,0],[1,3],[0,3],[1,4]];
 const points=[[20,85],[20,40],[50,10],[80,40],[80,85]];
 const used=(a,b)=>route.some((v,i)=>i&&((v===a&&route[i-1]===b)||(v===b&&route[i-1]===a)));
 function button(text,action,cls=''){
  const b=document.createElement('button');b.textContent=text;b.className=cls;b.onclick=()=>{music.effect('click');message='';action();if(message&&message!==config[2])music.effect('miss')};return b
 }
 function move(i){
  const next=bank.slice();if(i>=0)next[i]=1-boat;
  if(next[1]===boat&&(next[0]===boat||next[2]===boat))message=next[0]===boat?'Лиса уже подкралась к гусю. Выбери другой рейс.':'Гусь клюёт зерно. Попробуй иначе.';
  else{music.effect('splash');boat=1-boat;bank=next}
  render()
 }
 function render(){
  area.innerHTML='<small>ИСПЫТАНИЕ</small><h2>'+config[0]+'</h2><p>'+config[1]+'</p>';
  const grid=document.createElement('div');grid.className='puzzle '+type;
  area.append(grid);let won=false;
  if(type==='fire'){
   lamps.forEach((v,i)=>{const b=button(['ᚱ','ᛟ','ᚠ','ᛉ','ᚹ'][i],()=>{music.effect('rune',i);lamps=lamps.map((on,j)=>Math.abs(i-j)<=1?!on:on);render()},v?'lit':'');b.setAttribute('aria-label','Руна '+(i+1));b.setAttribute('aria-pressed',v);grid.append(b)});
   won=lamps.every(Boolean)
  }
  if(type==='cargo'){
   for(let side=0;side<2;side++){
    const shore=document.createElement('div');shore.textContent=['Остров','Таверна'][side]+(side===boat?' ⚓':'');
    ['Лиса','Гусь','Зерно'].forEach((label,i)=>{if(bank[i]===side){const b=button(label,()=>move(i));b.disabled=boat!==side;shore.append(b)}});
    grid.append(shore)
   }
   grid.append(button('Плыть налегке',()=>move(-1)));won=bank.every(Boolean)
  }
  if(type==='stars'){
   const canvas=document.createElement('canvas');canvas.width=360;canvas.height=200;
   const g=canvas.getContext('2d');grid.append(canvas);
   for(const [a,b] of edges){g.strokeStyle=used(a,b)?'#ffcd72':'#7189a7';g.lineWidth=used(a,b)?4:2;g.beginPath();g.moveTo(points[a][0]*3.6,points[a][1]*2);g.lineTo(points[b][0]*3.6,points[b][1]*2);g.stroke()}
   points.forEach(([x,y],i)=>{
    const prev=route.at(-1),b=button('✦',()=>{
     if(route.length&&(!edges.some(pair=>pair.includes(prev)&&pair.includes(i)&&prev!==i)||used(prev,i)))message='Этой нитью уже не пройти. Выбери другую или отмени ход.';
     else {music.effect('star',i);route.push(i)}render()
    },prev===i?'lit':'');b.style.left=x+'%';b.style.top=y+'%';b.setAttribute('aria-label','Звезда '+(i+1));grid.append(b)
   });won=route.length===edges.length+1
  }
  if(won){music.reward();area.replaceChildren();const h=document.createElement('h2');h.textContent={fire:'Огонь разгорелся!',cargo:'Все на берегу!',stars:'Созвездие сияет!'}[type];area.append(h,button('Вернуться',()=>modal.close(),'take'));finish();return}
  const msg=document.createElement('p');msg.className='credited';msg.textContent=message||(hint?config[2]:'');area.append(msg);
  if(type==='stars')area.append(button('Отменить ход',()=>{route.pop();render()}));
  area.append(button('Заново',()=>puzzle(type,finish)),button('Подсказка',()=>{hint=!hint;render()}))
 }
 render();if(!modal.open)modal.showModal()
}
