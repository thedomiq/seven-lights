const music=(()=>{
  let ctx,master,noise,room,enabled=true,nextBeat,beat;
  const buses={};
  const pitch=note=>440*2**((note-69)/12);
  const scores={
    // Six eighths per bar, plucked strings, bass and frame drum.
    hall:{step:.185,bass:[50,55,50,45,47,55,45,50],melody:[
      66,69,71,69,66,62, 67,71,74,71,69,67,
      66,69,74,73,71,69, 64,0,66,64,61,57,
      62,66,71,74,73,71, 67,71,74,76,74,71,
      69,73,76,73,69,64, 66,64,62,62,0,0]},
    dock:{step:.39,bass:[45,41,48,43,45,41,43,45],melody:[
      64,0,0,60,62,64, 65,0,60,0,57,0,
      67,0,64,0,60,64, 62,0,0,59,0,0,
      60,64,69,0,67,64, 65,0,0,60,0,57,
      59,62,67,0,62,0, 60,0,57,0,0,0]},
    loft:{step:.52,bass:[38,46,41,48,38,43,45,38],melody:[
      74,0,81,0,77,0, 70,0,0,77,0,74,
      69,72,0,81,0,0, 79,0,76,0,0,72,
      77,0,81,86,0,0, 82,0,79,0,74,0,
      76,0,81,0,73,0, 74,0,0,0,0,0]}
  };

  function gain(dest,value){
    const node=ctx.createGain();
    node.gain.value=value;
    node.connect(dest);
    return node
  }
  function voice(source,dest,delay,length,volume,attack){
    const start=ctx.currentTime+delay;
    const amp=gain(dest,0);
    source.connect(amp);
    const envelope=amp.gain;
    envelope.setValueAtTime(0,start);
    envelope.linearRampToValueAtTime(volume,start+attack);
    envelope.exponentialRampToValueAtTime(.00001,start+length);
    source.start(start);
    source.stop(start+length+.01);

  }
  function tone(f,d=.25,v=.09,delay=0,end=f,dest=master,attack=.008,wave='sine'){
    if(!ctx||!enabled||document.hidden)return;
    const osc=ctx.createOscillator(),start=ctx.currentTime+delay;
    osc.type=wave;
    osc.frequency.setValueAtTime(f,start);
    osc.frequency.exponentialRampToValueAtTime(end,start+d);
    voice(osc,dest,delay,d,v,attack)
  }
  function rustle(center,d,v,delay=0,dest=master,attack=.01,q=.8){
    const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter();
    src.buffer=noise;
    src.playbackRate.value=.84+Math.random()*.32;
    filter.type='bandpass';
    filter.frequency.value=center;
    filter.Q.value=q;
    filter.connect(dest);
    voice(src,filter,delay,d,v,attack)
  }
  function bell(f,v,delay=0,dest=master,d=1.3){
    tone(f,d,v,delay,f,dest);
    tone(f*2.71,d*.42,v*.22,delay,f*2.71,dest);
    tone(f*1.003,d*.85,v*.42,delay,f*1.003,dest)
  }
  function clink(dest,delay=0){
    const f=1380+Math.random()*340;
    bell(f,.037,delay,dest,.63);
    bell(f*1.16,.024,delay+.078,dest,.5);
    rustle(3900,.045,.06,delay,dest)
  }
  function wood(delay=0,dest=master){
    tone(163+Math.random()*35,.13,.115,delay,73,dest);
    rustle(740,.115,.14,delay,dest,.004)
  }
  function gust(dest,delay){
    rustle(310,4.7,.12,delay,dest,1.52,1.4);
    rustle(740,3.8,.044,delay+.2,dest,1.17,3)
  }

  // Decode local excerpts without network requests, including on file://.
  async function loop(name){
    const bytes=Uint8Array.from(atob(ambience[name]),c=>c.charCodeAt(0));
    const buffer=await ctx.decodeAudioData(bytes.buffer);
    const samples=buffer.getChannelData(0);
    const overlap=Math.floor(buffer.sampleRate*1.5);
    const end=samples.length-overlap;
    for(let i=0;i<overlap;i++){
      const phase=i/overlap*Math.PI/2;
      samples[i]=samples[end+i]*Math.cos(phase)+samples[i]*Math.sin(phase)
    }
    const source=ctx.createBufferSource();
    source.buffer=buffer;
    source.loop=true;
    source.loopEnd=end/buffer.sampleRate;
    source.connect(gain(buses[name],name==='hall'?.21:.35));
    source.start()
  }
  function playBeat(delay){
    const score=scores[room],bus=buses[room];
    const index=beat%score.melody.length,step=index%6;
    const bass=pitch(score.bass[Math.floor(index/6)]);
    const f=pitch(score.melody[index]);
    if(room==='hall'){
      if(step%3===0){
        tone(bass,.69,.113,delay,bass,bus,.009,'triangle');
        tone(109,.21,.08,delay,55,bus)
      }else{
        tone(bass*1.5,.25,.045,delay,bass*1.5,bus,.01,'triangle');
        rustle(4600,.084,.024,delay,bus)
      }
      if(score.melody[index]){
        tone(f,.48,step%3?.068:.089,delay,f,bus,.009,'triangle');
        tone(f*2,.18,.029,delay,f*2,bus)
      }
      if(beat%19===8)clink(bus,delay);
      if(Math.random()<.28)rustle(1250,.075,.05,delay,bus,.002);
    }else{
      if(step===0){
        tone(bass,3.9,.079,delay,bass,bus,.38);
        tone(bass*1.5,3.5,.047,delay,bass*1.5,bus,.42)
      }
      if(room==='dock'){
        if(score.melody[index]){
          tone(f,1.45,.073,delay,f*1.004,bus,.12);
          tone(f*2,.92,.012,delay,f*2,bus,.15)
        }
        if(beat%12===0)gust(bus,delay);
        if(beat%29===7)bell(494,.038,delay,bus,2.4);
        if(beat%19===5)tone(185,.8,.024,delay,106,bus,.13,'triangle')
      }else{
        if(score.melody[index]){
          bell(f,.045,delay,bus,2.6);
          bell(f*.5,.018,delay+.38,bus,2)
        }
        rustle(step%2?1750:1200,.074,.036,delay,bus,.002,2);
        if(beat%17===2)gust(bus,delay);
        if(beat%23===5)rustle(2400,.62,.034,delay,bus,.09)
      }
    }
    beat++
  }
  // Music-box arrangement in F major. Durations are in quarter notes.
  const birthdayPhrases=[
    [[60,.75],[60,.25],[62,1],[60,1],[65,1],[64,2]],
    [[60,.75],[60,.25],[62,1],[60,1],[67,1],[65,2]],
    [[60,.75],[60,.25],[72,1],[69,1],[65,1],[64,1],[62,1]],
    [[70,.75],[70,.25],[69,1],[65,1],[67,1],[65,3]]
  ];
  let birthdayBus;
  function endBirthday(){
    if(!birthdayBus)return;
    const old=birthdayBus;
    birthdayBus=null;
    old.gain.setTargetAtTime(0,ctx.currentTime,.04);
    setTimeout(()=>old.disconnect(),250);
    buses.hall.gain.setTargetAtTime(room==='hall'?1:0,ctx.currentTime,.38)
  }
  function birthday(){
    const unit=.58;
    const duration=1.1+25*unit+.6;
    if(!ctx||!enabled)return duration;
    birthdayBus=gain(master,1);
    buses.hall.gain.setTargetAtTime(.016,ctx.currentTime,.18);
    rustle(670,.93,.29,0,birthdayBus,.22);
    rustle(2150,.68,.092,.03,birthdayBus,.18);
    let at=1.1;
    for(const phrase of birthdayPhrases){
      for(const [note,length] of phrase){
        const freq=pitch(note+12);
        bell(freq,.105,at,birthdayBus,.52+unit*length);
        tone(freq/2,unit*length+.46,.095,at,freq/2,birthdayBus,.04,'triangle');
        at+=length*unit
      }
    }
    const chords=[[41,57,60],[36,55,58],[36,55,58],[41,57,60],
                  [41,57,60],[46,53,62],[36,55,58],[41,57,60]];
    chords.forEach((chord,bar)=>{
      chord.forEach((note,i)=>{
        const freq=pitch(note);
        tone(freq,i?1.32:2.1,i?.061:.085,1.1+(bar*3+1+i)*unit,freq,birthdayBus,.045)
      })
    });
    return duration
  }
  function schedule(){
    if(!enabled||document.hidden||ctx.state!=='running')return;
    if(nextBeat<ctx.currentTime)nextBeat=ctx.currentTime;
    while(nextBeat<ctx.currentTime+.14){
      playBeat(nextBeat-ctx.currentTime);
      nextBeat+=scores[room].step
    }
  }
  let memoryTrack=null;
  function fadeMemory(){
    if(!memoryTrack)return;
    const {source,bus}=memoryTrack,now=ctx.currentTime;
    memoryTrack=null;
    bus.gain.setTargetAtTime(0,now,.08);
    source.stop(now+.4);
    if(room==='loft')buses.loft.gain.setTargetAtTime(1,now,.45)
  }
  function memory(key){
    fadeMemory();
    if(!ctx||!enabled||document.hidden)return;
    const samples=echoes.render(key),buffer=ctx.createBuffer(1,samples.length,echoes.rate);
    buffer.getChannelData(0).set(samples);
    const source=ctx.createBufferSource(),bus=gain(master,.82);
    source.buffer=buffer;source.connect(bus);
    memoryTrack={source,bus};
    buses.loft.gain.setTargetAtTime(.055,ctx.currentTime,.12);
    source.onended=()=>{
      if(memoryTrack?.source===source){
       memoryTrack=null;
       if(room==='loft')buses.loft.gain.setTargetAtTime(1,ctx.currentTime,.55)
      }
      bus.disconnect()
    };
    source.start()
  }
  document.getElementById('modal').addEventListener('close',fadeMemory);
  function enter(name){
    if(!ctx||room===name)return;
    fadeMemory();
    room=name;
    for(const [id,bus] of Object.entries(buses)){
      bus.gain.setTargetAtTime(id===room?1:0,ctx.currentTime,.32)
    }
    nextBeat=ctx.currentTime;
    beat=0
  }
  function start(){
    if(!enabled||!window.AudioContext||document.hidden)return;
    if(!ctx){
      ctx=new AudioContext();
      master=gain(ctx.destination,.8);
      for(const name of Object.keys(scores))buses[name]=gain(master,0);
      noise=ctx.createBuffer(1,ctx.sampleRate*6,ctx.sampleRate);
      const samples=noise.getChannelData(0);
      for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1;
      enter(document.body.dataset.room);
      for(const name of Object.keys(ambience))loop(name).catch(console.warn);
      setInterval(schedule,45)
    }
    if(ctx.state!=='running')ctx.resume()
  }

  let purrBuffer,activePurr;
  function purr(){
    if(!purrBuffer){
      const bytes=Uint8Array.from(atob(purrPCM),c=>c.charCodeAt(0));
      const samples=new Int16Array(bytes.buffer);
      purrBuffer=ctx.createBuffer(1,samples.length,16000);
      const channel=purrBuffer.getChannelData(0);
      for(let i=0;i<samples.length;i++)channel[i]=samples[i]/32768;
    }
    if(activePurr){
      activePurr.volume.gain.setTargetAtTime(0,ctx.currentTime,.015);
      activePurr.source.stop(ctx.currentTime+.075);
    }
    const source=ctx.createBufferSource();
    const volume=gain(master,.82);
    source.buffer=purrBuffer;
    source.connect(volume);
    activePurr={source,volume};
    source.onended=()=>{if(activePurr?.source===source)activePurr=null};
    source.start()
  }
  function effect(id,i=0){
    if(!ctx||!enabled||document.hidden)return;
    switch(id){
      case 'woozy':tone(710,.91,.057,.12,168);tone(730,.88,.04,.16,151);break;
      case 'thump':tone(114,.26,.23,0,39);rustle(210,.24,.31);clink(master,.14);break;
      case 'wake':bell(880,.04,.13);bell(1318,.032,.32);break;
      case 'squeak':tone(730,.09,.055,0,1310);tone(1310,.14,.044,.08,615);break;
      case 'clink':clink(master);break;
      case 'chest':wood();clink(master,.16);bell(990,.05,.27);break;
      case 'sip':tone(265,.13,.09,0,490);tone(415,.15,.07,.15,780);break;
      case 'vanish':rustle(460,1.3,.19,0,master,.24);bell(987,.04,.2);bell(1480,.03,.49);break;
      case 'dice':wood();tone(180+i*33,.09,.08-i*.012,0,85);break;
      case 'veil':tone(146.83,3,.064,0,293.66,master,.4);tone(220,3,.035,.15,440,master,.5);break;
      case 'seal':[587,740,880,1175].forEach((f,j)=>bell(f,.06,j*.09));break;
      case 'launch':
        rustle(1850,.55,.054,0,buses.dock,.1);
        tone(410+i*7,.64,.027,0,1310+i*13,buses.dock,.19);
        break;
      case 'burst':{
        const power=i/22;
        tone(145,.57,.17*power,0,39,buses.dock,.004);
        rustle(164,.93,.58*power,0,buses.dock,.005);
        rustle(1280,.24,.21*power,0,buses.dock,.002);
        rustle(270,.76,.14*power,.21,buses.dock,.04);
        for(let j=0;j<12;j++){
          rustle(2200+Math.random()*2400,.085,.047*power,.11+j*.045+Math.random()*.04,buses.dock,.002)
        }
        break
      }
      case 'goblin':tone(590,.08,.08,0,890);tone(1180,.12,.064,.08,1480);break;
      case 'hop':tone(230,.17,.08,0,680);wood(.21);break;
      case 'step':wood();break;
      case 'up':wood();wood(.14);wood(.28);break;
      case 'out':case 'back':
        wood();tone(320,.53,.06,.04,136,master,.06,'triangle');wood(.46);break;
      case 'fire':rustle(460,1.2,.36,0,master,.13);rustle(2600,.17,.1,.18);break;
      case 'smith':bell(720,.066);bell(955,.05,.13);break;
      case 'sailor':clink(master);break;
      case 'purr':purr();break;
      case 'mage':case 'sky':case 'reward':
        (id==='reward'?[523,659,784,1047]:[740,880,1109]).forEach((f,j)=>bell(f,.084,j*.105));break;
      case 'page':case 'chart':case 'journal':
        rustle(1600,.31,.16,0,master,.07);rustle(3200,.24,.1,.11,master,.04);break;
      case 'boat':case 'scope':
        for(let j=0;j<4;j++)rustle(900+j*270,.082,.15,j*.07);
        if(id==='boat')tone(159,.45,.075,0,81);
        else bell(1318,.038,.27);break;
      case 'ship':bell(415,.09,0,master,2);bell(415,.067,.41,master,2);break;
      case 'rune':wood();tone(pitch(52+i*2),.8,.13,.04);break;
      case 'splash':rustle(535,.89,.28,0,master,.09);rustle(2400,.59,.09,.13);break;
      case 'star':bell(pitch([69,72,76,79,83][i]),.093);break;
      case 'miss':tone(220,.25,.1,0,120);break;
      case 'bag':rustle(690,.31,.135);bell(1175,.043,.1);bell(1568,.04,.16);break;
      case 'hints':bell(987,.046);bell(1318,.04,.095);break;
      case 'click':rustle(1240,.085,.087);break
    }
  }
  for(const event of ['pointerdown','keydown','touchend'])window.addEventListener(event,start,true);
  function sync(){
    if(!ctx)return;
    const audible=enabled&&!document.hidden;
    master.gain.setTargetAtTime(audible?.8:0,ctx.currentTime,.016);
    if(audible)start();
    else setTimeout(()=>{if(!enabled||document.hidden)ctx.suspend()},95)
  }
  document.addEventListener('visibilitychange',sync);
  const button=document.querySelector('#audio');
  button.onclick=()=>{
    enabled=!enabled;
    start();sync();
    button.textContent=enabled?'♫ Звук':'♫ Выкл.';
    button.setAttribute('aria-pressed',enabled);
    button.setAttribute('aria-label',enabled?'Выключить звуки':'Включить звуки');
    effect('hints')
  };
  function duckHall(talking){
    if(ctx&&room==='hall'&&!birthdayBus)
      buses.hall.gain.setTargetAtTime(talking?.32:1,ctx.currentTime,talking?.06:.28)
  }
  return {duckHall,enter,effect,memory,fadeMemory,birthday,endBirthday,audible:()=>enabled&&!document.hidden,reward:()=>effect('reward')}
})();
