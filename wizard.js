const wizardName = 'Магистр Мурций';
// Retellings. Source links live in the journal credits only.
const jokes = [
  {
    setup:'Глажу кота. Мурчит.\nПродолжаю гладить. Та же рука. То же место. Та же скорость.\nКот вдруг открывает глаза…',
    ending:'— Ты сейчас огребёшь, кожаный!',
    url:'https://ruanekdot.ru/news/povedenie_moego_kota/2023-02-14-31333'
  },
  {
    setup:'Дракон составляет меню. Волку велел явиться на обед, лисе — на ужин. Оба ушли в слезах.\n— Заяц, ты на завтрак. Вопросы?\n— А можно не приходить?',
    ending:'— Можно. Вычёркиваю.',
    url:'https://alfanica.ru/samo-kafe-sobstvenno/besedka/yumor/anekdoty/pojmal-drakon-v-lesu-volka'
  },
  {
    setup:'На собеседовании меня спросили, где я вижу себя через пять лет.\nЖаль, я не догадался задать им встречный вопрос.',
    ending:'Фирма закрылась через четыре года.',
    url:'https://www.anekdot.ru/id/1516317/'
  },
  {
    setup:'В таверну заходит тестировщик. Заказывает кружку пива. Ноль кружек. Минус одну. Ящерицу в стакане. Всё работает.\nЗаходит первый посетитель.\n— А где у вас туалет?\nТаверна взрывается.',
    url:'https://habr.com/ru/companies/svoi_ru/articles/861962/'
  },
  {
    setup:'Из дневника кота.\nПытался убедить гостей, что меня здесь морят голодом. Сел в ящик с картошкой и, глядя им прямо в глаза, принялся грызть луковицу.',
    url:'https://koshkidarom.ru/cat-humor.html'
  },
  {
    setup:'С утра кот так мечется по квартире, что я уже сам отошёл в сторонку. Судя по всему, на работу опаздывает он, а я тут под ногами путаюсь.',
    url:'https://www.anekdot.ru/tags/кошки/14'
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
    add('small','«ХА-ХА» № 20 · ВЁРСТКА · '+(n+1)+' / 3');
    add('h2','Куда делась концовка?');
    add('p',jokes[n].setup).className='paper';
    const feedback=add('p','Подбери концовку к анекдоту.');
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
  const folio=document.createElement('small');
  folio.hidden=true;
  const turn=document.createElement('button');
  turn.textContent='Читать выпуск';
  turn.onclick=()=>{
    leaf.hidden=false;
    const {setup,ending}=jokes[current];
    leaf.textContent=ending ? setup+'\n'+ending : setup;
    folio.hidden=false;
    folio.textContent='«ХА-ХА» № 20  ·  '+((current+3)%6+1)+' / '+jokes.length;
    current=(current+1)%jokes.length;
    turn.textContent='Следующая страница →';
    music.effect('page');
    document.getElementById('modal').scrollTop=area.scrollHeight;
  };
  area.append(folio,leaf,document.createElement('br'),turn);
}
