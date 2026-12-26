// The personal link travels in the URL fragment. Never put a redeemable code
// in the repository, a network request or the game save.
const goblinScroll=(()=>{
 const slot='seven-lights:scroll',valid=/^[A-Z0-9]{5}(-[A-Z0-9]{5}){2}$/;
 let key='';
 function receive(){
  if(!location.hash.startsWith('#scroll='))return;
  key='';
  try{
   const candidate=atob(location.hash.slice(8));
   if(valid.test(candidate))key=candidate
  }catch{}
  try{
   if(key)sessionStorage.setItem(slot,key);
   else sessionStorage.removeItem(slot);
   if(sessionStorage.getItem(slot)===key)history.replaceState(null,'',location.pathname+location.search)
  }catch{}
 }
 try{key=sessionStorage.getItem(slot)||''}catch{}
 receive();
 window.addEventListener('hashchange',()=>{
  if(!location.hash.startsWith('#scroll='))return;
  receive();
  const old=document.querySelector('dialog[open] .steam-scroll');
  if(old){
   const fragment=document.createDocumentFragment();
   render(fragment);
   old.replaceWith(fragment)
  }
 });
 function render(content){
  const node=(tag,text='',cls='')=>Object.assign(document.createElement(tag),{textContent:text,className:cls});
  const scroll=node('section',undefined,'steam-scroll');
  scroll.append(node('b','Печать Габена Премудрого'));
  if(!valid.test(key)){
   scroll.append(node('p','Руны проявятся, если открыть личную ссылку из поздравления и снова развернуть свиток в сумке. Прогресс сохранится в этом браузере.'));
  }else{
   const field=node('input'),copy=node('button','Скопировать ключ'),status=node('div','', 'scroll-status');
   field.readOnly=true;field.autocomplete='off';field.spellcheck=false;field.value=key;
   field.setAttribute('aria-label','Ключ Steam');
   field.onclick=()=>field.select();
   status.setAttribute('role','status');
   copy.onclick=async()=>{
    try{
     await navigator.clipboard.writeText(key);
     status.textContent='Ключ скопирован!'
    }catch{
     field.focus();field.select();
     let copied=false;
     try{copied=document.execCommand('copy')}catch{}
     status.textContent=copied?'Ключ скопирован!':'Выдели ключ и выбери «Скопировать».'
    }
   };
   const link=node('a','Активировать в Steam ↗');
   link.href='https://store.steampowered.com/account/registerkey';
   link.target='_blank';link.rel='noopener noreferrer';
   scroll.append(node('p','«Говорят, если произнести эти руны в церкви Габена, в библиотеке появится игра. Я бы на твоём месте просто скопировал».'),
    field,copy,status,link)
  }
  content.append(scroll)
 }
 return render
})();
