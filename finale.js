const finale=(()=>{
  const byId=id=>document.getElementById(id);
  const scene=byId('view');
  const layer=byId('spots');
  const tableY=145;
  const plush=document.createElement('canvas');
  plush.width=24;plush.height=21;
  const fabric=plush.getContext('2d');
  const threads={x:'#281927',s:'#15605e',g:'#35a581',m:'#76db9f',l:'#d7f298',
    c:'#ffdfa7',w:'#fff8eb',p:'#ffac88',r:'#971d42',b:'#f03d63',h:'#ff98a2'};
  [
    '          xx   xx',
    '         xccxxxccx',
    '        xsmmmmmmmgx',
    '       xgmmllmmmlmmx',
    '      xgmwxxmgmmwxmgx',
    '      xgmwxxmmmmwxxmgx',
    '      xgmxxxmmmmxxxmgx',
    '      xgmppmllxllxlppx',
    '      xsgmmlllllllllsx',
    '       xsgmllxxxxllsx',
    '        xxggllllggxx',
    '        xrrxxggxxrrx',
    '  xx    xhbbrxxrbbhx',
    ' xmgx  xxbrrbhbbrrbxx',
    ' xgsx xgxrbbrrrbbbrxgx',
    ' xmgxxxmgxxbrlrbxxgmgx',
    ' xsggmsggxrblclbrxggsx',
    '  xssggsxrlclcllrxssx',
    '   xxxxgmgxlllllxgmgx',
    '      xmllgxsssxgllmx',
    '       xxxxxxxxxxxxx'
  ].forEach((row,y)=>[...row].forEach((k,x)=>{
    if(k===' ')return;
    fabric.fillStyle=threads[k];fabric.fillRect(x,y,1,1)
  }));
  let squeezed=-1;
  const seats=[
    ['smith','Мастер','Саша, не засиживайся на одной работе триста лет. Проверено лично!',48],
    ['plush','Плюшевая ящерка с бантом',null,91],
    ['raccoon',paketych.name,'Саша, с днём рождения! Пусть всё в жизни складывается. А если нет, скомкай и засунь как есть!',132],
    ['cat',wizardName,'Саша, за твой смех! А я, если что, не смеялся. Я мурлыкал. Мур-р-р!',166],
    ['hero','Саша','За нашу партию! И за то, что сундук всё-таки не мимик!',225],
    ['bard',bard.name,'Саша, с днём рождения! Аплодисменты… мысленно.',266],
    ['vespera','Веспера','Саша, за твой амулет. Если кто-то не поймёт слова «нет», пришли его ко мне.',315],
    ['goblin',goblin.name,'Саша! Свиток не потеряла? Там игра! Я бы сам забрал, да читать не умею! Хе-хе-хе!',360]
  ];
  const smithKeys=['smith','smith-turbine','smith-story'];
  let saluted=-Infinity,smithTurn=0,guardName,guardAt=Infinity;
  const lines={
    'bard-glass':'За Сашу! Бульк, я тебя прошу, не булькай.',
    'bard-luck':'Саша, пусть тебе всегда везёт с бросками!',
    'raccoon-blue':'За Сашу! Я бы тебе и синий подарил… Хотя нет. Давай просто обнимемся!',
    'raccoon-cake':'Саша, торт с собой завернуть? Пакет у тебя уже есть. А в нём ещё один.',
    'smith-turbine':'Саша, пусть всё чинится с первого раза! А что не чинится — тому выдадим турбину!',
    'smith-story':'За Сашу! И за то, чтобы у каждого из нас была собственная сюжетная ветка!',
    'cat-book':'Саша, открой мою книгу наугад. Если там шерсть, это закладка.',
    'cat-pages':'За Сашу! Она вернула мне три страницы и ни разу не спросила, почему я на них спал.',
    'cat-dark':'Кто погасил свечи? Я ведь вижу в темноте. А вот мой торт куда-то делся.',
    'goblin-sale':'За Сашу! Чтоб у тебя на распродаже ни разу не выскочило «Уже в библиотеке»!',
    'goblin-bag':'Саша, мешок подержишь? Я за одной игрой. Честно! Ну, за двумя.',
    'goblin-recipe':'И ты уже в другом месте? Саша, дай рецепт! Я на билетах сэкономлю!',
    'vespera-mirror':'За тебя, Саша. Ты собрала моё зеркало и умудрилась ничего у меня не разбить. Почти.',
    'vespera-rest':'За долгий отдых, Саша. Если кто-нибудь спросит, ты на задании. Секретном.',
    'vespera-amulet':'Саша, ты ведь помнишь, для чего я подарила тебе амулет? Мне бы сейчас такой.',
    'hero-party':'За вас! Я думала, мы просто съедим торт. А я уже успела починить зеркало!',
    'hero-plush':'Кто-нибудь видел кобольда? Хочу сказать ему спасибо за ящерку.'
  };
  const variants={
    bard:['bard','bard-glass','bard-luck'],
    raccoon:['raccoon','raccoon-blue','raccoon-cake'],
    cat:['cat','cat-book','cat-pages'],
    goblin:['goblin','goblin-bag','goblin-sale'],
    hero:['hero','hero-party','hero-plush'],
    vespera:['vespera','vespera-rest','vespera-mirror']
  };
  const cycles=new Map();
  let vesperaClicks=0,recipePending=null;
  function choose(id){
    if(!variants[id])return id;
    const cycle=cycles.get(id)||{left:[],last:null};
    if(!cycle.left.length)cycle.left=variants[id].slice();
    const options=cycle.left.filter(key=>key!==cycle.last);
    const key=options[Math.floor(Math.random()*options.length)];
    cycle.left.splice(cycle.left.indexOf(key),1);
    cycle.last=key;
    cycles.set(id,cycle);
    return key
  }
  const order=[3,5,0,2,6,7,4];
  let elapsed=0,active=-1,next=0,cursor=0,playing=false;
  const recordings=new Map();
  let currentClip=null;
  function preloadVoices(){
    if(recordings.size)return;
    for(const id of [...Object.keys(variants),'smith','all',...Object.keys(lines)]){
      const clip=new Audio('voices/'+id+'.mp3?v=cast2');
      clip.preload='auto';
      clip.onended=clip.onerror=()=>{
        if(currentClip===clip){
          currentClip=null;
          music.duckHall(false);
          next=Math.max(next,elapsed+.45)
        }
      };
      recordings.set(id,clip)
    }
  }
  function silence(){
    if(currentClip){
      currentClip.pause();
      currentClip=null;
      music.duckHall(false)
    }
  }
  function speak(id){
    silence();
    if(!music.audible())return;
    const clip=recordings.get(id);
    if(clip&&!clip.error){
      currentClip=clip;
      clip.currentTime=0;
      music.duckHall(true);
      clip.play().catch(()=>{
        if(currentClip===clip&&clip.paused)silence()
      });
      return
    }
  }
  function toast(index,reaction){
    active=index;
    guardAt=Infinity;
    const [id,name,original]=seats[index]||['all','Вся партия','За Сашу!'];
    const key=reaction||(id==='smith'?smithKeys[smithTurn++%smithKeys.length]:choose(id));
    const line=lines[key]||original;
    byId('who').textContent=name;
    byId('line').textContent=line;
    document.querySelector('.speech').hidden=false;
    position();
    speak(key);
    const length=recordings.get(key)?.duration;
    next=elapsed+Math.max(4.5,Number.isFinite(length)?length+.55:0);
    if(id==='smith'&&guardName)guardAt=next-.15;
    if(id==='raccoon')music.effect('crinkle');
    else if(id==='all'){music.reward();music.effect('applause')}
    else if(id==='cat'){if(!currentClip)music.effect('purr')}
    else if(id==='bard')music.effect('pluck',0);
    else if(id!=='goblin')music.effect('clink');
  }
  function guardToast(){
    if(waiting||wishAge!==null)return;
    silence();music.effect('guardToast');active=-2;saluted=elapsed;guardAt=Infinity;
    byId('who').textContent=guardName;
    byId('line').textContent='Осторожнее на дороге, путники! И с днём рождения, Саша!';
    document.querySelector('.speech').hidden=false;
    position();next=elapsed+3.1
  }
  function position(){
    const bubble=document.querySelector('.speech');
    const x=(active===-2?336:seats[active]?.[3]??200)*scene.clientWidth/400;
    const half=bubble.offsetWidth/2;
    const center=Math.max(half+4,Math.min(scene.clientWidth-half-4,x));
    bubble.style.left=center+'px';
    bubble.style.bottom=(208-tableY+53)/2.08+'%';
    bubble.style.setProperty('--tail',x-center+half-8+'px')
  }
  function restart(){
    endWish();
    silence();
    guardAt=Infinity;vesperaClicks=0;
    squeezed=-1;saluted=-Infinity;elapsed=0;cursor=0;active=-1;next=.65;playing=true;
    document.querySelector('.speech').hidden=true;
    music.reward()
  }
  function start(onRecipe,name){
    guardName=name;
    recipePending=onRecipe;
    document.body.dataset.room='hall';
    preloadVoices();
    music.enter('hall',true);
    music.position(225);
    scene.classList.add('feast');
    scene.append(fireLayer);
    scene.style.backgroundImage='url(feast.png)';
    byId('room').textContent='С днём рождения, Саша!';
    byId('replay').hidden=false;
    byId('replay').onclick=restart;
    byId('transition').textContent='';
    byId('transition').classList.add('arrive');
    layer.replaceChildren();
    seats.forEach(([id,name,,x],i)=>{
      const seat=document.createElement('button');
      seat.className='spot seat';
      seat.setAttribute('aria-label',id==='plush'?name:'Тост · '+name);
      seat.style.cssText='left:'+x/4+'%;top:'+tableY/2.08+'%;width:9%;height:22%';
      seat.onclick=()=>{
        vesperaClicks=id==='vespera'?vesperaClicks+1:0;
        if(id==='plush'){
          squeezed=elapsed;music.effect('squeak');
          byId('tip').textContent='На бантике вышиты знакомые буквы K. S. Вот что оставил путник на своём месте.';
          return
        }
        if(waiting)endWish();
        const reaction=id==='cat'&&cakeReaction?'cat-dark':vesperaClicks===3?'vespera-amulet':null;
        if(id==='cat')cakeReaction=false;
        toast(i,reaction);
        next=Math.max(next,elapsed+4.8)
      };
      layer.append(seat)
    });

    if(guardName){
      const guard=document.createElement('button');
      guard.className='spot seat';
      guard.style.cssText='left:84%;top:65%;width:5%;height:11%';
      guard.setAttribute('aria-label','Стражник · '+guardName);
      guard.onclick=guardToast;layer.append(guard)
    }
    layer.append(cake,blow);
    restart()
  }

  // Coordinates use the 800 × 400 banquet backdrop, independent of sprite scale.
  const candles=[
    [52,270],[182,262],[195,247],[314,266],[327,256],
    [378,242],[387,240],[397,238],[405,238],[413,240],[422,242],
    [468,264],[475,256],[485,264],[642,264],[747,271]
  ];
  const fireLayer=document.createElement('canvas');
  fireLayer.width=800;
  fireLayer.height=400;
  fireLayer.className='candlelight';
  fireLayer.setAttribute('aria-hidden','true');
  const lights=fireLayer.getContext('2d');

  function halo(ctx,x,y,radius,opacity){
    const glow=ctx.createRadialGradient(x,y,0,x,y,radius);
    glow.addColorStop(0,'rgba(255,172,46,'+opacity+')');
    glow.addColorStop(1,'rgba(255,86,0,0)');
    ctx.fillStyle=glow;
    ctx.fillRect(x-radius,y-radius,radius*2,radius*2)
  }

  function flame(ctx,x,y,height,width,bend){
    for(let i=0;i<height;i++){
      const u=i/height;
      const center=Math.round(x+bend*u*u);
      const size=Math.round(width*(1-u)*(.64+.55*Math.sin(u*Math.PI)));
      ctx.fillStyle=i<height*.5?'#ffba29':'#ff8616';
      ctx.fillRect(center-size,y-i,2*size+1,1);
      if(u<.77){
        const core=Math.max(0,size-1);
        ctx.fillStyle=u<.45?'#fffde1':'#ffef7a';
        ctx.fillRect(center-core,y-i,2*core+1,1)
      }
    }
  }

  // The feast has its own windows and lighting in 800 × 400 artwork coordinates.
  const panes=new Path2D();
  for(const points of [
    [[150,39],[158,16],[169,24],[169,39]],
    [[160,14],[170,7],[170,21]],
    [[150,42],[169,42],[169,53],[159,48],[150,54]],
    [[182,7],[197,13],[207,24],[213,40],[182,40]],
    [[182,43],[212,43],[212,55],[198,47],[187,55],[182,54]],
    [[681,32],[689,19],[697,13],[697,47],[681,55]],
    [[702,13],[712,20],[718,32],[718,39],[702,48]]
  ]){
    panes.moveTo(...points[0]);for(const pt of points.slice(1))panes.lineTo(...pt);
    panes.closePath()
  }
  const bulbs=[];
  // Each wire sags between its two bows.
  for(const [x,y,end,bottom,sag,count] of [
    [123,80,224,79,21,13],[253,72,372,62,29,14],
    [399,63,466,62,31,9],[660,66,748,80,21,11],
    [238,1,315,1,20,10],[421,0,490,0,11,9],[608,0,687,0,14,10]
  ]){
    for(let i=1;i<count;i++){
      const u=i/count;
      bulbs.push([Math.round(x+u*(end-x)),Math.round(y+u*(bottom-y)+4*u*(1-u)*sag)])
    }
  }
  const lamps=[[108,126],[130,128],[184,153],[282,145],[378,151],[489,26],[506,156],[700,173],[784,173]];
  const tapers=[[52,117],[58,121],[67,124],[345,46],[351,53],[210,182],[405,194]];
  function banquet(g,t,dim){
    g.save();
    g.scale(.5,.52);
    g.save();g.clip(panes);
    for(const [x,y] of [[145,25],[676,29]]){
      for(let i=0;i<18;i++){
        g.fillStyle='rgba(200,250,255,'+(.45+.44*Math.sin(t*2.7+i*19))+')';
        g.fillRect(x+(i*31)%70,11+i*17%39,2,2)
      }
      for(let i=0;i<2;i++){
        const left=x-42+Math.floor((t*(6+i*2)+i*65)%120);
        for(let j=0;j<20;j++){
          g.fillStyle='rgba(152,206,255,'+(.26*Math.sin(j*Math.PI/20))+')';
          g.fillRect(left+j*2,y+12*i+Math.round(Math.sin(j*.5+i)*2),2,3+j%3)
        }
      }
    }
    const burst=t%5, right=burst>=2.5;
    const age=burst%2.5, x=right?705:165,y=right?31:26;
    if(age<1.6){
      const radius=27*(1-Math.exp(-age*2));
      halo(g,x,y,32,.48*(1-age/1.6));
      for(let i=0;i<16;i++){
        const a=i*Math.PI/8;
        g.fillStyle=right?'#85ffef':'#ffce87';
        for(let j=0;j<3;j++){
          g.globalAlpha=(1-age/1.6)*(1-j*.3);
          const d=radius*(1-j*.12-(i%2)*.22);
          g.fillRect(Math.round(x+d*Math.cos(a)),Math.round(y+d*Math.sin(a)+age*age*6),2,2)
        }
      }
    }
    g.restore();
    if(!dim){
      bulbs.forEach(([x,y],i)=>{
        const wave=Math.pow(.5+.5*Math.cos(t*3.6-i*.54),4);
        halo(g,x,y,6+wave*11,.17+.56*wave);
        g.fillStyle=wave>.4?'#fffbd1':'#ffb434';
        g.fillRect(x-1,y-1,2+Math.round(wave*2),3);
        if(wave>.88){g.fillRect(x-4,y,9,1);g.fillRect(x,y-4,1,9)}
      });
      for(const [x,y] of lamps){
        const f=.5+.3*Math.sin(t*5+x)+.2*Math.sin(t*9+y);
        halo(g,x,y,18+17*f,.18+.44*f);
        g.fillStyle='rgba(255,244,154,'+(.3+.65*f)+')';
        g.fillRect(x-2,y-2-3*f,4,6+3*f)
      }
      for(const [x,y] of tapers){
        const f=Math.sin(t*7+x)+Math.cos(t*11+y);
        halo(g,x,y,14+3*f,.36+.13*f);
        flame(g,x,y,6+Math.round(f*1.5),1.5,2*Math.sin(t*4+x))
      }
    }
    g.restore()
  }

  function drawHearth(g,t){
    g.save();
    g.scale(.5,.52);
    const pulse=.5+.24*Math.sin(t*7)+.18*Math.sin(t*13);
    halo(g,88,219,57,.22+pulse*.36);
    for(let i=0;i<7;i++){
      const height=14+18*Math.sin(i*Math.PI/6)+7*Math.sin(t*7+i*2)+4*Math.cos(t*12-i);
      flame(g,69+i*6,229,Math.round(height),6,4*Math.sin(t*5+i))
    }
    for(let i=0;i<10;i++){
      const rise=(t*25+i*17)%47;
      g.fillStyle='rgba(255,222,102,'+(1-rise/47)+')';
      g.fillRect(73+i*3+Math.sin(t*3+i)*3,223-rise,1,2)
    }
    g.restore()
  }

  function drawCandles(t){
    lights.clearRect(0,0,800,400);
    const breeze=Math.sin(t*3.1);
    candles.forEach(([x,y],i)=>{
      const flicker=.54*Math.sin(t*8+i*7)+.46*Math.cos(t*13+i*3);
      const height=Math.round(9+3*flicker);
      const bend=1.6*breeze+1.5*Math.sin(t*5+i*2);
      halo(lights,x,y-3,17+4*flicker,.49+.16*flicker);
      halo(lights,x,y+14,21,.14+.08*flicker);
      flame(lights,x,y,height,2,bend)
    })
  }

  let wishAge=null,songLength=0,waiting=false;
  const cake=document.createElement('button');
  cake.className='spot cake';
  cake.setAttribute('aria-label','Загадать желание');
  const blow=document.createElement('button');
  blow.className='blow';
  blow.textContent='Задуть свечи';
  blow.hidden=true;
  const tip='За столом наперебой произносили тосты. Только свечи на торте терпеливо ждали своей очереди.';
  let cakeReaction=false;
  function endWish(finished=false){
    music.endBirthday(finished);
    cakeReaction=finished;
    wishAge=null;
    waiting=false;
    blow.hidden=true;
    cake.hidden=false;
    scene.classList.remove('wish');
    byId('tip').textContent=tip;
    layer.querySelectorAll('.seat').forEach(seat=>seat.disabled=false)
  }
  cake.onclick=()=>{
    silence();
    guardAt=Infinity;waiting=true;
    document.querySelector('.speech').hidden=true;
    byId('tip').textContent='Даже Мурций затаил дыхание. Одну тайну в этот вечер Саша могла оставить при себе.';
    blow.hidden=false;
    blow.focus({preventScroll:true})
  };
  blow.onclick=()=>{
    waiting=false;
    blow.hidden=true;
    cake.hidden=true;
    layer.querySelectorAll('.seat').forEach(seat=>seat.disabled=true);
    playing=false;
    active=-1;
    wishAge=0;
    songLength=music.birthday();
    byId('tip').textContent='Последняя искра погасла. Из темноты робко донеслись первые ноты.';
    scene.classList.add('wish')
  };

  function smoke(age,reduced){
    // Cover the flames baked into the backdrop before drawing the cooling wicks.
    const shade=lights.createLinearGradient(0,221,0,245);
    shade.addColorStop(0,'#1b112400');
    shade.addColorStop(.4,'#291825');
    shade.addColorStop(1,'#392330');
    lights.fillStyle=shade;
    lights.fillRect(374,221,52,22);
    for(const [x,y] of candles.slice(5,11)){
      lights.fillStyle='#ffcb86';
      lights.fillRect(x-1,y,3,253-y);
      lights.fillStyle='#43212a';
      lights.fillRect(x,y-3,1,3);
      if(age<1.6){
        lights.fillStyle='#ff742b';
        lights.fillRect(x,y-3,1,1)
      }
    }
    const dark=Math.min(1,age*1.5,(songLength-age)*1.5);
    const pool=lights.createRadialGradient(420,232,26,420,232,360);
    pool.addColorStop(0,'#100d2255');
    pool.addColorStop(.42,'#0c091ed9');
    pool.addColorStop(1,'#070518f5');
    lights.globalAlpha=Math.max(0,dark);
    lights.fillStyle=pool;
    lights.fillRect(0,0,800,400);
    lights.globalAlpha=1;
    if(reduced)return;
    for(let i=0;i<6;i++){
      const [x,y]=candles[i+5];
      for(let j=0;j<20;j++){
        const rise=(age-j*.035)*28;
        if(rise<0||rise>54)continue;
        lights.fillStyle='rgba(227,217,255,'+(.55*(1-rise/54))+')';
        lights.fillRect(x+Math.sin(rise*.2+i)*rise*.11-rise*.27,y-4-rise,2,2)
      }
    }
    for(let i=0;i<38;i++){
      const life=(age*.38+i*.37)%1;
      const x=400+Math.sin(17*i)*(35+life*165);
      const y=253-life*(125+i%7*13);
      lights.globalAlpha=Math.sin(life*Math.PI)*dark;
      lights.fillStyle='#ffe39c';
      lights.fillRect(x-2,y,5,1);
      lights.fillRect(x,y-2,1,5)
    }
    lights.globalAlpha=1
  }

  function draw(dt,reduced,spell,fall,blackout){
    if(document.hidden)return;
    if(wishAge!==null){
      wishAge=music.birthdayTime(wishAge+dt);
      if(wishAge>=songLength){
        endWish(true);
        byId('tip').textContent='Что загадала Саша, так никто и не узнал. Хотя Мурций уверял, что догадался.'
      }
    }else if(byId('modal').open)return;
    elapsed+=dt;
    if(!blackout&&!currentClip&&elapsed>=guardAt)guardToast();
    if(!blackout&&!waiting&&wishAge===null&&playing&&elapsed>=next&&(!currentClip||elapsed>next+3)){
      if(recipePending){
        toast(seats.findIndex(([id])=>id==='goblin'),'goblin-recipe');
        recipePending();
        recipePending=null
      }else if(cursor<order.length){
        toast(order[cursor++]);
      }else{
        toast(-1);
        playing=false
      }
    }
    const t=reduced?0:elapsed;
    const g=byId('art').getContext('2d');
    g.clearRect(0,0,400,208);
    if(!reduced)banquet(g,t,wishAge!==null);
    if(wishAge!==null){
      lights.clearRect(0,0,800,400);
      smoke(wishAge,reduced)
    }else if(!reduced){
      drawHearth(g,t);
      drawCandles(t)
    }else{
      lights.clearRect(0,0,800,400)
    }
    if(guardName){
      g.fillStyle='#170f1d99';g.fillRect(327,134,18,2);
      mechanic.machine(g,336,135,t,true,t-saluted)
    }
    for(const [i,[id,,,x]] of seats.entries()){
      if(id==='plush'){
        const age=elapsed-squeezed;
        const squash=reduced||age>=.55?0:Math.round(7*Math.sin(age*12)*(1-age/.55));
        g.save();g.imageSmoothingEnabled=false;
        g.drawImage(plush,x-24-squash,tableY-42+squash,48+2*squash,42-squash);
        g.restore();
        continue
      }
      const speaking=!waiting&&wishAge===null&&(i===active||!playing&&active===-1);
      const lift=speaking&&!reduced?Math.round(2+2*Math.sin(t*7)):0;
      const y=tableY+14-lift-(id==='cat'?5:0);
      g.save();
      g.beginPath();if(id==='smith'){
        // Keep the bread and grapes on the near side of the guest.
        g.moveTo(x-25,tableY-56);g.lineTo(x+25,tableY-56);
        for(const [u,v] of [[25,142],[14,142],[7,139],[2,138],[-5,139],[-12,143],[-25,143]])g.lineTo(x+u,v);
        g.closePath()
      }else g.rect(x-23,tableY-56,46,57);
      g.clip();
      if(id==='hero'&&fall)actors.stumble(g,x,tableY+14,1,fall,true);
      else if(id==='hero'&&spell?.lizard)kobold.lizard(g,x,tableY,t);
      else if(id==='bard')bard.draw(g,x,y-14,t);
      else if(id==='raccoon')paketych.draw(g,x,y+2,t,'party');
      else if(id==='smith')mechanic.master(g,x,y,t,'party');
      else if(id==='cat')WorldArt.cat(x,y,t,{sleep:0,gaze:1,open:1,writing:false,awake:true});
      else if(id==='vespera')vespera.draw(g,x,y,t,true);
      else if(id==='goblin')goblin.draw(g,x,y,t,0,true);
      else actors(g,id,x,y,t,false,x>200?-1:1);
      g.restore();
      if(id==='hero'&&spell&&!reduced)kobold.motes(g,x,tableY,spell.p);
      if(!blackout&&speaking&&id!=='bard'&&id!=='smith'&&id!=='cat'&&!(id==='hero'&&spell?.lizard)){
        const hand=x+(x>200?12:-16);
        g.fillStyle=id==='goblin'?'#9ba94e':'#ffbc87';g.fillRect(hand,tableY-8-lift,5,8);
        WorldArt.mug(hand+2,tableY-6-lift)
      }
    }
    if(reduced||wishAge!==null)return;
    const colors=['#ffc962','#f0818b','#71efe0','#fff3bd','#ce96ff'];
    for(let i=0;i<75;i++){
      const y=(t*(10+i%17)+i*53)%220;
      const x=(i*173+Math.sin(t*2+i)*6+400)%400;
      if(y>tableY-50&&y<tableY)continue;
      g.fillStyle=colors[i%5];
      g.fillRect(Math.floor(x),Math.floor(y),1+(i%2),1+Math.round(Math.abs(Math.cos(i+t*4))))
    }
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)silence()});
  byId('audio').addEventListener('click',silence);
  function leave(){
    endWish();
    silence();
    playing=false;
    fireLayer.remove();
    scene.classList.remove('feast');
    byId('hints').hidden=false;
    byId('replay').hidden=true;
    byId('replay').onclick=null;
    layer.replaceChildren()
  }
  return {start,leave,draw,position,silence,resetLines:()=>{cycles.clear();smithTurn=0}}
})();
