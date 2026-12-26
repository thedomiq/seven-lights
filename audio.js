const music=(()=>{
  let ctx,master,noise,room,enabled=true;
  const buses={};
  const pitch=note=>440*2**((note-69)/12);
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
    source.connect(gain(buses[name],name==='hall' ? .19 : .185));
    source.start()
  }
  // Decode the effects once. The sprite uses seconds so the browser can resample it.
  const decode=data=>ctx.decodeAudioData(Uint8Array.from(atob(data),c=>c.charCodeAt(0)).buffer);
  const lastCue={},tracks={},loading=new Set();
  let bank,fire,listenerX=144,feasting=false,selected,nextEvent=0,event=0;
  function play(key,volume,pan=0,rate=1,delay=0,dest=master,repeat=false){
    if(!bank)return;
    const pool=foleyCues[key];
    let choice=Math.floor(Math.random()*pool.length);
    if(pool.length>1&&choice===lastCue[key])choice=(choice+1+Math.floor(Math.random()*(pool.length-1)))%pool.length;
    lastCue[key]=choice;
    const [offset,length]=pool[choice];
    const src=ctx.createBufferSource(),amp=gain(dest,volume);
    src.buffer=bank;
    src.playbackRate.value=rate;
    if(ctx.createStereoPanner){
      const p=ctx.createStereoPanner();
      p.pan.value=pan;src.connect(p);p.connect(amp);
      if(repeat&&key==='fire')firePan=p.pan
    }else src.connect(amp);
    if(repeat){
      src.loop=true;src.loopStart=offset;src.loopEnd=offset+length;
      src.start(ctx.currentTime,offset)
    }else{
      src.start(ctx.currentTime+delay,offset,length)
    }
    return amp
  }
  // One moving mechanism per eyepiece. Keep its fader independent of the loft.
  function observatory(){
    let bus,motor,source,lastTick=-Infinity;
    function ready(){
      if(!ctx||!enabled||document.hidden||!bank)return false;
      bus??=gain(buses.loft,1);
      return true
    }
    function turn(speed){
      if(!ready())return;
      const now=ctx.currentTime,force=Math.min(1,Math.abs(speed)/450);
      if(!source){
        const [start,length]=foleyCues.creak[0];
        source=ctx.createBufferSource();
        motor=gain(bus,0);
        source.buffer=bank;source.loop=true;
        source.loopStart=start;source.loopEnd=start+length;
        const housing=ctx.createBiquadFilter();
        housing.type='peaking';housing.frequency.value=880;
        housing.Q.value=1.1;housing.gain.value=6;
        source.connect(housing);housing.connect(motor);
        source.start(now,start+.18)
      }
      source.playbackRate.setTargetAtTime(1.65+.74*force+(speed<0?.12:0),now,.04);
      motor.gain.cancelScheduledValues(now);
      motor.gain.setTargetAtTime(.16+.23*force,now,.018);
      motor.gain.setTargetAtTime(0,now+.072,.043);
      if(now-lastTick>.38){
        play('latch',.054,Math.sign(speed)*.23,1.35+force*.23,0,bus);
        lastTick=now
      }
    }
    function meteor(i){
      if(!ready())return;
      const amp=play('magic',.115,.28,[1.34,1.49,1.19][i%3],0,bus);
      // Leave only the light glass notes at the start of the recording.
      amp.gain.setTargetAtTime(0,ctx.currentTime+.36,.062);
      bell(1318,.022,.1,bus,.85);bell(1975,.013,.21,bus,.95)
    }
    function close(){
      if(!bus)return;
      bus.gain.setTargetAtTime(0,ctx.currentTime,.017);
      source?.stop(ctx.currentTime+.11);
      const closing=bus;setTimeout(()=>closing.disconnect(),180)
    }
    return {turn,meteor,close}
  }
  let firePan;
  function position(x){
    if(x===listenerX)return;
    listenerX=x;
    if(firePan)firePan.setTargetAtTime(Math.tanh((44-x)/95)*.85,ctx.currentTime,.12);
    if(fire)fire.gain.setTargetAtTime(.09+.46*Math.exp(-Math.abs(x-36)/86),ctx.currentTime,.19)
  }
  function setupEffects(data){
    bank=data;
    fire=play('fire',.22,-.65,1,0,buses.hall,true);
    play('wind',.10,.36,1,0,buses.dock,true);
    play('wind',.064,-.35,.76,0,buses.loft,true);
    play('tick',.13,.6,1,0,buses.loft,true);
    const x=listenerX;listenerX=-1;position(x)
  }
  // Load only visited rooms. A slow download must never replace a newer scene.
  function chooseTrack(){
    const next=room==='hall'&&feasting?'feast':room;
    if(selected===next)return;
    selected=next;
    for(const [key,amp] of Object.entries(tracks))
      amp.gain.setTargetAtTime(key===next ? .40 : 0,ctx.currentTime,.34);
    if(tracks[next]||loading.has(next))return;
    loading.add(next);
    const script=document.createElement('script');
    script.src='music/'+next+'.js';
    script.onerror=()=>{loading.delete(next);script.remove()};
    script.onload=()=>script.remove();
    document.head.append(script)
  }
  async function track(key,encoded){
    try{
      const data=await decode(encoded);
      const src=ctx.createBufferSource(),amp=gain(buses[key==='feast'?'hall':key],0);
      tracks[key]=amp;
      src.buffer=data;src.loop=true;src.connect(amp);src.start();
      if(selected===key)amp.gain.setTargetAtTime(.40,ctx.currentTime,.36)
    }catch(e){console.warn('Music unavailable',key,e)}
    finally{loading.delete(key)}
  }
  function schedule(){
    if(birthdayBus||!enabled||document.hidden||ctx.state!=='running'||!bank||ctx.currentTime<nextEvent)return;
    const bus=buses[room];
    nextEvent=ctx.currentTime+5+Math.random()*7;
    const pan=Math.random()*1.3-.65;
    if(room==='hall'){
      if(event%3===2)play('laugh',.092,pan,.96+Math.random()*.1,0,bus);
      else play('clink',.15,pan,.85+Math.random()*.3,0,bus)
    }else if(room==='dock'){
      if(event%2)play('gull',.12,pan,.91+Math.random()*.22,0,bus);
      else play('creak',.105,pan,.94+Math.random()*.24,0,bus)
    }else if(event%2)play('page',.09,-.6,.79,0,bus);
    else gust(bus,0);
    event++
  }
  // Location and distance shape each foley cue. The hall bus ducks during speech.
  function neighbour(id,x){
    if(!ctx||!enabled||!bank||document.hidden||feasting||room!=='hall'||line)return;
    const distance=Math.abs(listenerX-x);
    const level=.24*Math.exp(-distance/84),pan=Math.tanh((x-listenerX)/92)*.82;
    if(level<.024)return;
    const cue={smith:'latch',cat:'page',raccoon:'cloth',kobold:'clink',bard:'rune'}[id];
    if(id==='bard'){
      const dest=ctx.createStereoPanner?ctx.createStereoPanner():gain(buses.hall,1);
      if(dest.pan){dest.pan.value=pan;dest.connect(buses.hall)}
      for(const [j,n] of [57,64,69].entries())tone(pitch(n),1.4,level*.26,j*.16,pitch(n),dest,.004,'triangle');
      setTimeout(()=>dest.disconnect(),2100)
    }else play(cue,level,pan,id==='smith'?1.25:.9,0,buses.hall)
  }
  function foot(delay=0,y=0){
    if(room==='hall'&&y>=148&&listenerX>104-(y-148)*.44&&listenerX<179+(y-148)*.44){
      play('cloth',.14,listenerX/320-.625,1.44,delay);
      play('step',.06,0,.76,delay);return
    }
    const speed=room==='dock' ? .79 : room==='loft' ? 1.11 : .96;
    play('step',room==='loft' ? .19 : .27,listenerX/320-.625,speed*(.92+Math.random()*.16),delay);
    if(room==='loft')play('cloth',.08,0,1.35,delay);
    if(room==='dock'&&Math.random()<.2)play('creak',.055,-.2,1.28,delay,buses.dock)
  }
  function gift(i){
    if(!enabled||document.hidden)return;
    if(!bank)return effect('reward');
    const key=['gold','latch','clink','page','magic','magic','page'][i];
    play(key,.41,0,[1,1,.75,.73,1.21,.84,1.19][i]);
    if(i===6)play('page',.24,.15,.86,.19);
    if(i===1)play('clink',.31,0,1.2,.25);
    const motifs=[[0,7,4,12],[0,3,7,10,15],[0,5,9,7],[12,7,11,14],[0,2,7,4,12],[0,7,10,15,19],[0,4,7,6,7,12]];
    motifs[i].forEach((n,j)=>bell(pitch(62+i+n),.047,.12+j*.11))
  }
  let birthdayBus,birthdayTrack,birthdayStart;
  function endBirthday(finished=false){
    if(!birthdayBus)return;
    const old=birthdayBus,now=ctx.currentTime;
    birthdayBus=null;
    old.gain.setTargetAtTime(0,now,.04);
    setTimeout(()=>old.disconnect(),250);
    if(finished&&enabled){
      play('cheer',.32,0,1,0,buses.hall);
      nextEvent=now+5
    }
    buses.hall.gain.setTargetAtTime(room==='hall'?1:0,now,finished?.65:.38);
    if(!enabled)sync()
  }
  function birthday(){
    const lead=1.86,duration=lead+birthdayScore.duration;
    if(!ctx||!enabled)return duration;
    const bus=birthdayBus=gain(master,.77);
    birthdayStart=ctx.currentTime;
    buses.hall.gain.setTargetAtTime(0,birthdayStart,.18);
    rustle(670,.93,.29,0,bus,.22);
    rustle(2150,.68,.092,.03,bus,.18);
    birthdayTrack.then(buffer=>{
      if(!buffer||birthdayBus!==bus)return;
      const at=birthdayStart+lead;
      const source=ctx.createBufferSource();
      source.buffer=buffer;
      source.connect(bus);
      source.start(Math.max(at,ctx.currentTime),Math.max(0,ctx.currentTime-at))
    });
    return duration
  }
  function birthdayTime(fallback){
    return birthdayBus?ctx.currentTime-birthdayStart:fallback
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
    if(key==='break')play('glass',.54,0,1,1.14,bus);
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
  function enter(name,party=false){
    feasting=party;
    if(!ctx)return;
    if(room===name){chooseTrack();return}
    fadeMemory();
    room=name;
    for(const [id,bus] of Object.entries(buses)){
      bus.gain.setTargetAtTime(id===room?1:0,ctx.currentTime,.32)
    }
    event=0;nextEvent=ctx.currentTime+3;chooseTrack()
  }
  function start(){
    if(!enabled||!window.AudioContext||document.hidden)return;
    if(!ctx){
      ctx=new AudioContext();
      master=gain(ctx.destination,.8);
      for(const name of ['hall','dock','loft'])buses[name]=gain(master,0);
      noise=ctx.createBuffer(1,ctx.sampleRate*6,ctx.sampleRate);
      const samples=noise.getChannelData(0);
      for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1;
      enter(document.body.dataset.room||'hall',feasting);
      birthdayTrack=decode(birthdayScore.data).catch(console.warn);
      decode(foleyData).then(setupEffects).catch(console.warn);
      for(const name of Object.keys(ambience))loop(name).catch(console.warn);
      setInterval(schedule,350)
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
  // The sentry speaks in pairs of rounded low notes and bright replies.
  let guardTurn=0;
  const calls={
    guard:[[[0,440,320],[.18,495,350],[.55,880,1050],[.69,1175,1320]],
           [[0,988,1175],[.14,1320,1480],[.48,660,440],[.67,523,392]]],
    guardName:[[[0,392,523],[.16,659,784],[.34,988,1318]]],
    guardToast:[[[0,523,392],[.17,523,392],[.47,784,880],[.64,1047,1175],[.96,1568,1318]]]
  };
  function effect(id,i=0,remaining=0){
    if(!ctx||!enabled||document.hidden)return;
    if(id==='bubble'||id==='pluck'||id==='bard'){
      const f=pitch([57,60,64,67][i]);
      if(id==='bubble'){
        tone(f*.56,.135,.17,0,f*1.14,master,.045);
        tone(f,.54,.12,.06,f);
        rustle(1400,.09,.055,0,master,.012)
      }else{
        [1,2,3,4,5].forEach((n,j)=>tone(f*n,1.9/(1+j*.35),.13/(1+j*1.6),0,f*n*.998,master,.004));
        rustle(2600,.065,.09,0,master,.003)
      }
      return
    }
    if(Object.hasOwn(calls,id)){
      const notes=calls[id][id==='guard'?guardTurn++%2:0];
      play('latch',.12,0,1.55);
      for(const [delay,f,end] of notes){
        tone(f,.31,.155,delay,end,master,.022);
        tone(f*2,.15,.028,delay,end*2,master,.009,'triangle')
      }
      return
    }
    if(id==='scurry'){
      const pitch=(room==='dock'?1650:2100)+i*240;
      rustle(pitch*1.8,.032,.115,0,master,.002,1.3);
      tone(pitch,.028,.025,0,pitch*.45,master,.001,'triangle');
      rustle(4700,.022,.065,.022,master,.002);
      return
    }
    // Align the audible transient with the rocket's apex, including device latency.
    const impact=id==='burst'||id==='launch'
      ?Math.max(0,remaining-Math.min(.15,(ctx.baseLatency||0)+(ctx.outputLatency||0))):0;
    if(bank)switch(id){
      case 'squeak':
        play('cloth',.22,-.36,1.1);play('squeak',.34,-.36,.79+Math.random()*.22,.035);return;
      case 'step':return foot(0,i);
      case 'up':foot();foot(.18);foot(.37);return;
      case 'out':case 'back':play('latch',.36);play('door',.32,0,.92,.16);return;
      case 'page':case 'chart':case 'journal':play('page',.48,0,.85+Math.random()*.33);return;
      case 'crinkle':case 'raccoon':play('cloth',.4,0,1.3);play('page',.25,0,1.12,.06);return;
      case 'bag':play('bag',.47,0,1.15);play('gold',.17,0,.93,.14);return;
      case 'dice':if(i===0)play('dice',.74,0,.85+Math.random()*.18);return;
      case 'fire':{const amp=play('fire',.32,-.57,1.12,0,buses.hall);amp.gain.setTargetAtTime(0,ctx.currentTime+.35,.36);return}

      case 'clink':case 'sailor':play('clink',.39,0,id==='clink'?1.22:.94);return;
      case 'chest':play('latch',.48);play('chest',.41,0,.91,.2);play('clink',.33,0,1.1,.42);return;
      case 'sip':play('pop',.44);play('sip',.38,0,1.18,.16);return;
      case 'sky':case 'mage':play('magic',.31,.21,.9+Math.random()*.32);return;
      case 'applause':play('cheer',.27,0,1,.98,buses.hall);return;
      case 'launch':{
        const length=foleyCues.launch[0][1];
        play('launch',.25,0,length/Math.max(.32,impact),0,buses.dock);
        return
      }
      case 'burst':play('boom',.41*i/22,Math.random()-.5,.8+Math.random()*.3,impact,buses.dock);break
    }
    switch(id){
      case 'latch':if(bank)play('latch',.36);else wood();break;
      case 'steam':rustle(2100,.85,.19);tone(165,.59,.056,0,530);break;
      case 'whistle':tone(1160,.48,.052,0,1580);break;
      case 'scratch':rustle(790,.34,.15);tone(580,.31,.043,0,80,master,.02,'triangle');break;
      case 'ratchet':for(let j=0;j<5;j++)wood(j*.075);break;
      case 'wink':
        bell(1046.5,.047,0,buses.dock,.38);
        bell(1568,.038,.085,buses.dock,.61);
        break;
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
        rustle(1850,impact*.85,.054,0,buses.dock,.1);
        tone(410+i*7,impact,.027,0,1310+i*13,buses.dock,.19);
        break;
      case 'burst':{
        const power=i/22;
        tone(145,.57,.17*power,impact,39,buses.dock,.004);
        rustle(164,.93,.58*power,impact,buses.dock,.005);
        rustle(1280,.24,.21*power,impact,buses.dock,.002);
        rustle(270,.76,.14*power,impact+.21,buses.dock,.04);
        for(let j=0;j<12;j++){
          rustle(2200+Math.random()*2400,.085,.047*power,impact+.11+j*.045+Math.random()*.04,buses.dock,.002)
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
      case 'scope':wood();break;
      case 'ship':
        bell(415,.12,0,master,2);bell(415,.095,.41,master,2);
        play('creak',.18,.55,.92);play('gull',.31,.45,1.08,.38);
        play('gull',.17,-.28,.93,1.45);break;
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
    else if(birthdayBus&&!document.hidden)ctx.resume();
    else setTimeout(()=>{if((!enabled&&!birthdayBus)||document.hidden)ctx.suspend()},95)
  }
  document.addEventListener('visibilitychange',sync);
  const button=document.querySelector('#audio');
  button.onclick=()=>{
    enabled=!enabled;if(!enabled)stopLine();
    start();sync();
    button.textContent=enabled?'♫ Звук':'♫ Выкл.';
    button.setAttribute('aria-pressed',enabled);
    button.setAttribute('aria-label',enabled?'Выключить звуки':'Включить звуки');
    effect('hints')
  };
  // A new interaction interrupts both the current line and its queued follow-up.
  let line;
  function stopLine(){
    if(!line)return;
    line.pause();line=null;
    if(ctx&&buses[room])buses[room].gain.setTargetAtTime(1,ctx.currentTime,.25)
  }
  function speakLine(...keys){
    stopLine();
    if(!enabled||document.hidden||!keys.length)return;
    const clips=keys.map(key=>new Audio('voices/quest/'+key+'.mp3?v=cast2'));
    if(ctx&&buses[room])buses[room].gain.setTargetAtTime(.32,ctx.currentTime,.05);
    function next(){
      const clip=line=clips.shift();
      const done=()=>{if(line===clip)stopLine()};
      clip.onended=()=>{if(line===clip&&clips.length)next();else done()};
      clip.onerror=done;
      clip.play().catch(done)
    }
    next()
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stopLine()});
  function duckHall(talking){
    if(ctx&&room==='hall'&&!birthdayBus)
      buses.hall.gain.setTargetAtTime(talking?.32:1,ctx.currentTime,talking?.06:.28)
  }
  return {neighbour,speakLine,stopLine,observatory,duckHall,enter,position,track,gift,effect,memory,fadeMemory,birthday,birthdayTime,endBirthday,audible:()=>enabled&&!document.hidden,reward:()=>effect('reward')}
})();
