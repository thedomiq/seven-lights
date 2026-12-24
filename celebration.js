// The sky runs on local time so each visit opens with a fresh display.
const celebration=(()=>{
  let started=0,encore=-10;
  const colors=['#ffc652','#ff749b','#7ff7ea','#c9a0ff'];
  function glow(g,x,y,r,color,strength){
    const gradient=g.createRadialGradient(x,y,0,x,y,r);
    gradient.addColorStop(0,color);
    gradient.addColorStop(1,'transparent');
    g.globalAlpha=strength;
    g.fillStyle=gradient;
    g.fillRect(x-r,y-r,2*r,2*r);
    g.globalAlpha=1
  }
  function spark(g,x,y,color,size=1){
    x=Math.round(x);y=Math.round(y);
    g.fillStyle=color;
    g.fillRect(x-size,y,size*2+1,1);
    g.fillRect(x,y-size,1,size*2+1);
    g.fillStyle='#fffbea';
    g.fillRect(x,y,1,1)
  }

  let lastWink=-1;
  function moon(g,t,extra,moving){
    // Leave the original moon and craters visible between expressions.
    const phase=(t+3.9)%6,age=Math.min(phase,extra);
    const wink=age<.52;
    if(moving&&wink&&(lastWink<0||age<lastWink))music.effect('wink');
    lastWink=age;
    const smile=Math.min(1,Math.max(0,(1.6-age)/.72));
    const reveal=moving?Math.max(smile,Math.max(0,(phase-5.45)/.55)):.6;
    if(!reveal)return;
    g.save();
    g.translate(262,20);
    const halo=g.createRadialGradient(0,0,3,0,0,11);
    halo.addColorStop(0,'#d7ffe0');
    halo.addColorStop(1,'#d7ffe000');
    g.globalAlpha=.6*reveal;
    g.fillStyle=halo;
    g.fillRect(-11,-11,22,22);
    const shade=(x,y,w,alpha)=>{
      g.globalAlpha=alpha*reveal;
      g.fillStyle='#10516a';
      g.fillRect(x,y,w,1);
      g.globalAlpha=alpha*reveal*.52;
      g.fillStyle='#fffdd4';
      g.fillRect(x,y+1,w,1)
    };
    for(const x of [-4,4]){
      if(x===4&&wink){
        shade(x-2,-2,1,.48);
        shade(x-1,-3,3,.69);
        shade(x+2,-2,1,.48)
      }else{
        shade(x-1,-3,2,.61);
        shade(x-1,-2,2,.84);
        shade(x-1,-1,1,.38)
      }
    }
    shade(-4,2,1,.36);shade(-3,3,2,.52);
    shade(-1,4,3,.65);shade(2,3,2,.52);shade(4,2,1,.48);
    if(wink){
      const light=Math.sin(Math.PI*age/.52);
      g.globalAlpha=light;
      spark(g,15,-4-age*6,'#fff6b8',light>.7?2:1)
    }
    g.restore()
  }

  // Trace the upper cloud banks on dock.png in the 400 × 208 coordinate system.
  const sky=new Path2D('M111 0 H327 L315 18 L307 25 L292 22 L279 29 L273 32 L274 36 L259 38 L244 34 L227 37 L217 34 L204 33 L194 27 L178 26 L168 15 L159 13 L151 17 L143 15 L133 22 L123 24 L116 27 L111 24 Z');
  const moonMask=new Path2D();
  moonMask.rect(0,0,400,208);
  moonMask.moveTo(278,20);
  moonMask.arc(262,20,16,0,Math.PI*2);
  // Open stretches of water, leaving gaps for the capstan, ropes and mooring posts.
  const water=new Path2D();
  water.rect(119,103,28,8);
  water.rect(148,99,16,6);
  water.rect(164,97,11,3);
  water.rect(165,112,18,8);
  water.rect(212,112,27,8);
  water.rect(230,96,60,8);
  water.rect(230,104,10,8);
  water.rect(257,104,37,11);
  const lastPhase=new Map();
  const launchTime=.65, cueTime=launchTime-.16;
  function burst(g,t,x,y,r,color,moving){
    // Give Web Audio time to queue the impact before the first frame of the flash.
    const previous=lastPhase.get(x);
    lastPhase.set(x,t);
    const fresh=previous===undefined||previous>t;
    if(moving&&fresh&&t<cueTime)music.effect('launch',r,launchTime-t);
    if(moving&&t>=cueTime&&(fresh?t<launchTime:previous<cueTime))
      music.effect('burst',r,Math.max(0,launchTime-t));
    if(t<0||t>2.25)return;
    g.save();
    g.clip(sky);
    g.clip(moonMask,'evenodd');
    if(t<launchTime){
      const h=y+42*(1-t/launchTime)**1.55;
      for(let j=0;j<9;j++){
        g.globalAlpha=1-j/9;
        g.fillStyle=color;g.fillRect(x+Math.round(Math.sin(j*.7)),Math.round(h+j),1,2)
      }
      g.globalAlpha=1;
      spark(g,x,h,color);
      g.restore();
      return
    }
    const age=t-launchTime;
    const spread=r*(1-Math.exp(-age*3.1));
    const fade=Math.min(1,(1.6-age)*.94);
    glow(g,x,y,r,color,.55*Math.exp(-age*4));
    for(let i=0;i<34;i++){
      const angle=i*2.4;
      const length=spread*(.64+.36*Math.sin(i*17)**2);
      for(let j=0;j<4;j++){
        const d=length*(1-j*.085);
        const px=x+d*Math.cos(angle),py=y+d*Math.sin(angle)+age*age*6;
        g.globalAlpha=fade*(1-j*.23);
        g.fillStyle=j===0&&i%3===0?'#fff5b4':color;
        g.fillRect(Math.round(px),Math.round(py),1,j===0?2:1)
      }
    }
    g.restore();
    g.save();
    g.clip(water);
    for(let i=0;i<25;i++){
      g.globalAlpha=fade*.55;
      g.fillStyle=color;
      g.fillRect(x+Math.round((5+i*.32)*Math.sin(i*37+t*4)),96+i,2+i%5,1)
    }
    g.restore()
  }

  function pier(g,t,extra,moving){
    moon(g,t,extra,moving);
    g.globalCompositeOperation='lighter';
    const cycle=offset=>Math.floor((t+offset)/3);
    burst(g,(t+1)%3,197,17,21,colors[cycle(1)%4],moving);
    burst(g,(t+.05)%3,233,21,17,colors[(cycle(.05)+2)%4],moving);
    burst(g,(t+2)%3,136,10,12,colors[(cycle(2)+1)%4],moving);
    if(extra<2.2)burst(g,extra,295,11,13,'#ffb878',moving);
    g.globalCompositeOperation='source-over';
    for(const [x1,x2] of [[111,156],[247,317],[317,392]]){
      for(let x=x1;x<=x2;x++){
        const y=111+Math.round(Math.sin(Math.PI*(x-x1)/(x2-x1))*7);
        g.fillStyle='#542942';g.fillRect(x,y,1,1);
        if((x-x1)%8===4){
          const color=colors[(x>>3)%4];
          glow(g,x,y+2,6,color,.62+.25*Math.sin(t*3+x));
          g.fillStyle=color;g.fillRect(x-1,y+1,3,3);
          g.fillStyle='#fffcd1';g.fillRect(x,y+1,1,2)
        }
      }
    }
  }

  function attic(g,t,extra){
    g.save();
    g.clip(loftPanes);
    g.globalCompositeOperation='lighter';
    for(let x=162;x<305;x++){
      const y=22+10*Math.sin(x*.068+t*.65)+6*Math.cos(t+x*.11);
      const veil=g.createLinearGradient(x,y-18,x,y+13);
      veil.addColorStop(0,'transparent');veil.addColorStop(.68,'#44e9b869');veil.addColorStop(1,'#946bf000');
      g.fillStyle=veil;g.fillRect(x,y-18,1,31)
    }
    for(let i=0;i<9;i++){
      const phase=(t*.57+i*.39)%1;
      const x=213+(i*53)%118-phase*111,y=-15+(i*11)%52+phase*80;
      for(let j=0;j<24;j++){
        g.globalAlpha=(1-j/24)*Math.sin(phase*Math.PI);
        g.fillStyle=colors[i%4];g.fillRect(Math.round(x+j),Math.round(y-j*.72),2,1)
      }
      g.globalAlpha=Math.sin(phase*Math.PI);
      spark(g,x,y,colors[i%4],i%3===0?2:1);
      g.globalAlpha=1
    }
    g.globalCompositeOperation="source-over";
    // A little cat constellation traces itself in the window.
    const stars=[[220,47],[223,37],[230,44],[241,44],[248,37],[251,47],[253,57],[245,67],[235,69],[226,67],[218,57],[220,47]];
    const count=Math.floor(Math.min(12,extra<4?12:((t+4)%12)*4));
    g.strokeStyle='#ffdc90c9';g.lineWidth=.85;
    g.beginPath();
    for(const [x,y] of stars.slice(0,count)){g.lineTo(x,y);spark(g,x,y,'#ffe8a6',1)}
    g.stroke();
    if(count===12){
      spark(g,228,52,'#fff5c3',2);spark(g,243,52,'#fff5c3',2);
      g.fillStyle='#ffc6c0';g.fillRect(234,59,3,2);
      if(extra<4)glow(g,229,56,33,'#f8b4ef',.22)
    }
    g.restore();
  }
  return {
    reset(clock){started=clock;encore=-10;lastPhase.clear();lastWink=-1},
    cheer(clock){encore=clock;lastWink=-1;lastPhase.delete(295)},
    draw(g,room,clock){
      if(room==='hall')return;
      const t=clock?Math.max(0,clock-started):.22;
      g.save();
      if(room==='dock')pier(g,t,clock?clock-encore:10,!!clock);
      else attic(g,t,clock-encore);
      g.restore()
    }
  }
})();
