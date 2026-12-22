const wizardName = 'Магистр Мурций';
const jokes = [
  {
    setup:'— Твой кот боится пылесоса?',
    ending:'— Я не знаю, он у меня только полгода...',
    url:'https://ruanekdot.ru/news/kholostjaki/2016-10-18-4025'
  },
  {
    setup:'— Перечислите ваши сильные стороны?\n— Ну, я альтруист и могу работать просто за еду.\n— Хорошо. А слабые стороны?',
    ending:'— Очень сильно люблю поесть.',
    url:'https://ruanekdot.ru/news/silnye_i_slabye_storony/2019-07-21-21799'
  },
  {
    setup:'Маг: Я могу применить заклинание.\nКоманда: Давай, что за заклинание?\nМаг: Я сделаю так, что бы этот монстр исчез.\nКоманда: Давай!',
    ending:'*Монстр становится невидимым*',
    url:'https://ruanekdot.ru/news/ehto_ulichnaja_magija/2024-12-20-60713'
  },
  {
    setup:'У нас в семье есть такое понятие "котолич" - это значит к тебе на ручки пришёл кот, и потому ты временно недееспособен.',
    url:'https://www.anekdot.ru/id/910626/'
  },
  {
    setup:'В школе волшебников ученики делятся по успеваемости на магов, чародеев и дубов-колдунов.',
    url:'https://ruanekdot.ru/news/v_shkole_volshebnikov/2024-01-05-42435'
  },
  {
    setup:'Мой начальник зовёт меня "компьютер". Я как-то узнал, что это не из-за интеллекта, а потому, что если меня не трогать 15 минут, то я засыпаю.',
    url:'https://v3.anekdot.ru/id/1280382/'
  }
];

function editBook(state,save,complete){
  const area=document.getElementById('content');
  const dialog=document.getElementById('modal');
  function page(){
    const n=state.edited;
    area.replaceChildren();
    function add(tag,text){
      const el=document.createElement(tag);
      el.textContent=text;
      area.append(el);
      return el;
    }
    add('small','ИСПРАВЛЕНИЕ РУКОПИСИ · '+(n+1)+' / 3');
    add('h2','Куда делась концовка?');
    add('p',jokes[n].setup).className='paper';
    const feedback=add('p','Подбери последнюю реплику к анекдоту.');
    feedback.setAttribute('role','status');
    for(const i of [1,2,0]){
      const option=add('button',jokes[i].ending);
      option.className='ending';
      option.onclick=()=>{
        if(i!==n){
          music.effect('miss');
          feedback.textContent='Мурций качает головой. «Это с другой страницы».';
          option.disabled=true;
          return;
        }
        music.effect('star',n);
        state.edited++;
        save();
        if(state.edited===3){
          dialog.close();
          complete();
        }else page();
      };
    }
  }
  page();
  dialog.showModal();
}

function addReader(area){
  let current=3;
  const leaf=document.createElement('p');
  leaf.className='paper';
  leaf.hidden=true;
  const source=document.createElement('a');
  source.target='_blank';
  source.rel='noopener noreferrer';
  source.hidden=true;
  source.className='credited';
  const turn=document.createElement('button');
  turn.textContent='Открыть книжку';
  turn.onclick=()=>{
    leaf.hidden=false;
    const {setup,ending,url}=jokes[current];
    leaf.textContent=ending ? setup+'\n'+ending : setup;
    source.href=url;
    source.textContent='Источник · '+source.hostname;
    source.hidden=false;
    current=(current+1)%jokes.length;
    turn.textContent='Следующая страница →';
    music.effect('page');
    document.getElementById('modal').scrollTop=area.scrollHeight;
  };
  area.append(leaf,source,document.createElement('br'),turn);
}
