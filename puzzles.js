function puzzle(type,finish){
 const area=document.querySelector('#content'),modal=document.querySelector('#modal');
 let bank=[0,0,0],boat=0,message='',hint=false;
 const config={
 cargo:['Ночной перевоз','Перевези лису, гуся и зерно к таверне. В лодке место для тебя и одного пассажира. Без присмотра лиса съест гуся, а гусь — зерно.','Сначала перевези гуся. Когда доставишь лису, забери гуся обратно.'],
 }[type];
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
  if(type==='cargo'){
   for(let side=0;side<2;side++){
    const shore=document.createElement('div');shore.textContent=['Остров','Таверна'][side]+(side===boat?' ⚓':'');
    ['Лиса','Гусь','Зерно'].forEach((label,i)=>{if(bank[i]===side){const b=button(label,()=>move(i));b.disabled=boat!==side;shore.append(b)}});
    grid.append(shore)
   }
   grid.append(button('Плыть налегке',()=>move(-1)));won=bank.every(Boolean)
  }
  if(won){music.reward();area.replaceChildren();const h=document.createElement('h2');h.textContent={cargo:'Все на берегу!'}[type];area.append(h,button('Вернуться',()=>modal.close(),'take'));finish();return}
  const msg=document.createElement('p');msg.className='credited';msg.textContent=message||(hint?config[2]:'');area.append(msg);
  area.append(button('Заново',()=>puzzle(type,finish)),button('Подсказка',()=>{hint=!hint;render()}))
 }
 render();if(!modal.open)modal.showModal()
}
