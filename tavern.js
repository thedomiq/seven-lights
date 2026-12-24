// Floor coordinates match the 400 × 208 playfield.
function tavernArt(g, rect, polygon) {
  const ink='#241421', oak='#75382b', edge='#cd793d', brass='#ffbe59';
  const shadow=(x,y,w,h)=>{
    g.fillStyle='#190e1c91';
    g.beginPath();
    g.ellipse(x,y,w,h,0,0,Math.PI*2);
    g.fill();
  };

  function rug(){
    const layers=['#391d29','#c5713c','#852835','#e1a553','#922937','#401f36','#782536'];
    layers.forEach((color,i)=>{
      const d=[0,1,2,4,5,7,9][i];
      polygon([[104+d,148+d],[179-d,148+d],[202-d,201-d],[80+d,201-d]],color);
    });
    for(let i=0;i<29;i++){
      rect(82+4*i,201,2,2+i%2,'#dc9c58');
    }
    for(let i=-2;i<=2;i++){
      const x=141+i*17,y=175;
      polygon([[x,y-8],[x+8,y],[x,y+8],[x-8,y]],'#d48142');
      polygon([[x,y-6],[x+6,y],[x,y+6],[x-6,y]],'#5a2433');
      rect(x-1,y-1,2,2,'#f1bc64');
    }
    for(let i=0;i<11;i++){
      rect(100+i*8,188,3,2,'#c36a42');
      rect(112+i*6,158,2,1,'#e5a159');
    }
  }

  function table(x,y,w){
    shadow(x,y+30,w/2+3,6);
    for(const side of [-1,1]){
      const leg=x+side*(w/2-9);
      rect(leg-4,y+6,8,25,ink);
      rect(leg-3,y+10,5,19,oak);
      rect(leg-3,y+10,1,18,edge);
      rect(leg-3,y+24,6,2,'#ad6237');
    }
    const l=x-w/2;
    rect(l,y+6,w,7,ink);
    rect(l+2,y+7,w-4,4,oak);
    polygon([[l+5,y-7],[l+w-5,y-7],[l+w,y+7],[l,y+7]],ink);
    for(let j=0;j<4;j++){
      rect(l+5-j,y-6+3*j,w-10+2*j,3,['#965039','#bb6a38','#a95730','#b76130'][j]);
      for(let i=0;i<4;i++)rect(l+7+i*14+j,y-5+j*3,5+j,1,'#7c3d2c');
    }
    rect(l+1,y+6,w-2,1,'#f2a258');
    for(let k=4;k<w-2;k+=12)rect(l+k,y+9,2,1,brass);
  }

  function mug(x,y){
    rect(x+3,y-7,5,6,ink);
    rect(x+4,y-6,3,4,brass);
    rect(x+4,y-5,2,2,oak);
    rect(x-5,y-9,10,10,ink);
    rect(x-4,y-8,8,8,oak);
    rect(x-3,y-8,2,8,edge);
    for(const offset of [2,7])rect(x-4,y-offset,8,1,brass);
    rect(x-4,y-10,8,3,'#fff1c6');
    rect(x-2,y-11,4,2,'#fff9e0');
  }

  function candle(x,y,t){
    rect(x-5,y-1,10,2,ink);
    rect(x-4,y-2,8,2,brass);
    rect(x-2,y-11,4,9,'#ffd392');
    rect(x-2,y-11,1,9,'#fff4cf');
    const tip=x+Math.round(Math.sin(7*t));
    polygon([[x-2,y-12],[tip,y-18],[x+2,y-12]],'#ff8725');
    rect(x-1,y-14,2,3,'#fff9c8');
    const halo=g.createRadialGradient(x,y-13,1,x,y-13,16);
    halo.addColorStop(0,'#ffb22e80');
    halo.addColorStop(1,'#ffa02000');
    rect(x-16,y-29,32,32,halo);
  }

  function manuscript(x,y,t,cat,finished,awake,heroX){
    const phase=t%11;
    const clamp=v=>Math.min(1,Math.max(0,v));
    const sleep=awake?0:Math.max(clamp((2.8-phase)*2),clamp((phase-8.6)*1.6));
    const writing=!awake&&!finished&&phase>=5.2&&phase<8.5;
    const gaze=awake?Math.sign(heroX-x):phase<2.8?0:phase<3.8?-1:phase<4.9?1:0;
    const blink=awake?t%3.8>3.64:phase>3.72&&phase<3.86;
    const open=blink?0:1-sleep;
    const desk=y-7;
    rect(x-16,y-29,32,33,ink);
    rect(x-14,y-28,28,30,oak);
    rect(x-13,y-25,26,25,'#77343a');
    for(const side of [-1,1])rect(x+side*15-1,y-32,3,4,brass);
    cat(x,y,t,{sleep,gaze,open,writing,awake});
    table(x,desk,84);
    // A red runner over the guest side of the table.
    rect(x-17,desk+4,35,18,'#571932');
    rect(x-15,desk+4,31,17,'#973032');
    for(const d of [-16,-13,13,16])rect(x+d,desk+4,1,16,brass);
    for(let i=0;i<8;i++){
      const u=x-14+4*i;
      polygon([[u,desk+13],[u+2,desk+11],[u+4,desk+13],[u+2,desk+15]],brass)
    }
    rect(x-17,desk+17,35,1,brass);
    mug(x+35,desk+5);
    candle(x+26,desk,t);
    for(let j=0;j<3;j++){
      const left=x-32+j%2*2;
      rect(left,desk-3*j-3,13,4,ink);
      rect(left+1,desk-3*j-2,11,2,['#933548','#358080','#b05531'][j]);
      rect(left+3,desk-3*j-2,1,2,brass);
    }
    rect(x-14,desk-7,28,11,'#5e2630');
    for(const d of [-13,1]){
      rect(x+d,desk-8,12,10,'#ffe1a0');
      for(let j=0;j<3;j++)rect(x+d+2,desk-6+j*3,7+j%2,1,'#b17b51');
    }
    const stroke=(t-5.2)%11;
    const nib=writing?x+3+Math.floor(stroke*8)%8:x+17;
    const line=writing?desk-6+Math.floor(stroke%3)*3:desk-1;
    if(!finished){
      rect(x+15,desk-4,5,5,ink);
      rect(x+16,desk-5,3,2,brass);
      const slant=writing?1:-.55;
      polygon([[nib,line],[nib+7*slant,line-16],[nib+11*slant,line-17],[nib+9*slant,line-10]],'#74cec1');
      for(let j=0;j<15;j++)rect(nib+j*.56*slant,line-j,1,1,'#f7efb3');
      if(writing)rect(nib+2,line-5,6,4,'#f9c484');
      else rect(x+8,desk-10,6,4,'#f9c484');
    }else{
      rect(x-1,desk-4,3,9,'#aa2930');
      rect(x-2,desk-5,5,3,brass);
    }
  }

  function counter(x,y,t){
    const phase=t%6;
    function ease(start,duration){
      const u=Math.min(1,Math.max(0,(phase-start)/duration));
      return u*u*(3-2*u);
    }
    const lift=ease(1.6,.85)-ease(3.55,.95);
    const sip=ease(2.42,.4)-ease(3.2,.36);
    const lean=Math.round(2*lift-4*sip);
    const shoulder=x-lean-9;
    g.save();
    g.beginPath();g.rect(x-24,y-49,48,51);g.clip();
    actors(g,'sailor',x-lean,y+16,t,false,-1,sip);
    g.restore();
    rect(x-19,y+1,38,1,edge);

    // Keep the rim at the mouth while the handle turns with the tankard.
    const rimX=x-11+Math.round(8*lift+2*sip);
    const rimY=y-10-Math.round(6*lift+2*sip);
    const angle=.62*sip;
    const handX=Math.round(rimX+2*Math.cos(angle)-6*Math.sin(angle));
    const handY=Math.round(rimY+2*Math.sin(angle)+6*Math.cos(angle));
    const elbowX=shoulder-Math.round(4+4*lift);
    const elbowY=y-2-Math.round(4*lift+3*sip);
    function sleeve(ax,ay,bx,by){
      const length=Math.max(1,Math.ceil(Math.hypot(bx-ax,by-ay)));
      for(let i=0;i<=length;i++){
        const px=ax+(bx-ax)*i/length,py=ay+(by-ay)*i/length;
        rect(px-3,py-3,7,7,ink);
      }
      for(let i=0;i<=length;i++){
        rect(ax+(bx-ax)*i/length-2,ay+(by-ay)*i/length-2,5,5,'#22607a');
      }
    }
    sleeve(shoulder,y-8-Math.round(2*sip),elbowX,elbowY);
    sleeve(elbowX,elbowY,handX,handY);
    g.save();
    g.translate(rimX,rimY);
    g.rotate(angle);
    mug(-4,10);
    g.restore();
    rect(handX-3,handY-2,6,6,ink);
    rect(handX-2,handY-2,4,5,'#ea9869');
    rect(handX-2,handY-2,4,2,'#ffd092');
    for(const stool of [x-22,x+20]){
      shadow(stool,138,12,3);
      for(const side of [-1,1]){
        rect(stool+side*6-2,118,4,20,ink);
        rect(stool+side*6-1,119,2,18,oak);
      }
      rect(stool-6,130,13,2,oak);
      rect(stool-10,115,20,6,ink);
      rect(stool-9,114,18,5,'#a14838');
      rect(stool-8,114,16,1,brass);
    }
  }

  function repair(x,y,t,finished){
    const u=x+21,v=y-17,phase=t%8;
    shadow(x+8,y,33,4);
    mechanic.master(g,x,y,t);
    // The cooper's spare keg doubles as a field workbench.
    shadow(u,y+4,16,3);
    polygon([[u-13,v],[u+13,v],[u+15,v+10],[u+13,v+21],[u-13,v+21],[u-15,v+10]],ink);
    for(let j=0;j<7;j++){
      rect(u-12+j*4,v+1,3,19,['#743126','#9d4829','#c37741','#a3502c','#883521','#622527','#4a2027'][j]);
      rect(u-12+j*4,v+2,1,16,'#f195423a')
    }
    for(const row of [4,15]){
      rect(u-14,v+row,28,4,ink);rect(u-13,v+row,26,2,'#766074');
      rect(u-10,v+row,14,1,'#c7a781');
      for(const d of [-10,-4,4,9])rect(u+d,v+row+1,1,1,brass)
    }
    for(const [w,h,c] of [[14,5,ink],[13,4,edge],[11,3,oak]]){
      g.fillStyle=c;g.beginPath();g.ellipse(u,v,w,h,0,0,7);g.fill()
    }
    rect(u-8,v-2,15,5,'#286271');rect(u-8,v-3,14,1,'#92d3c7');
    rect(u+5,v-3,2,7,'#ffdea2');rect(u-5,v,7,1,'#d9d58b');
    if(finished)mug(u+2,v);
    else{
      g.save();g.translate(u-1,v);g.scale(.72,.72);
      mechanic.machine(g,0,0,t,false);g.restore();
      if(phase>1&&phase<3.2&&Math.sin(phase*9)>.45){
        for(let i=0;i<4;i++)rect(u-7+i*2,v-12-(phase*16+i*7)%7,1,2,brass)
      }
    }
  }
  return {rug,table,mug,candle,manuscript,counter,repair};
}
