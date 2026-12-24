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
    table(x,desk,78);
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

  function workbench(x,y,t){
    const desk=y-10,p=t%8;
    mechanic.master(g,x,y,t);
    table(x,desk,66);
    // The guest-facing side shows the solid apron and its iron leg brackets.
    rect(x-28,desk+7,56,7,ink);
    rect(x-27,desk+8,54,5,oak);
    rect(x-27,desk+8,54,1,'#532532');
    rect(x-27,desk+12,54,1,'#aa5633');
    for(const [offset,row,length] of [[-19,9,8],[-14,11,12],[-4,10,9],[7,9,12],[12,11,5]]){
      rect(x+offset,desk+row,length,1,'#5d2925')
    }
    for(const side of [-1,1]){
      const leg=x+side*24;
      rect(leg-3,desk+7,6,10,ink);
      rect(leg-2,desk+7,4,9,'#51404a');
      rect(leg-2,desk+7,4,1,'#ae9290');
      for(const row of [9,14])rect(leg-1,desk+row,2,1,brass)
    }
    // Rolled blueprint, oil bottle, vise and interlocking wheels.
    const paper=x-19;
    rect(paper,desk-5,20,10,ink);rect(paper,desk-5,19,9,'#276071');
    for(let i=0;i<3;i++)rect(paper+3,desk-4+i*3,5+i,1,'#9bdbca');
    rect(paper+12,desk-3,5,5,'#9bdbca');rect(paper+13,desk-2,3,3,'#276071');
    for(const a of [paper,paper+18]){
      rect(a-1,desk-6,3,11,oak);rect(a,desk-6,2,10,'#edbb75');rect(a,desk-6,1,10,'#ffe7b0')
    }
    rect(x-26,desk-8,6,9,ink);rect(x-25,desk-7,4,7,'#548782');
    rect(x-24,desk-11,2,4,brass);rect(x-25,desk-6,1,3,'#afffe0');
    rect(x+18,desk-3,10,10,ink);rect(x+19,desk-3,8,8,'#68525a');
    rect(x+19,desk-4,9,2,'#cdc2b0');rect(x+21,desk+2,4,2,brass);
    rect(x+23,desk+3,1,8,'#bcaaa0');rect(x+22,desk+10,3,2,ink);
    for(const [cx,cy,d,speed] of [[11,-4,6,1],[4,1,4,-1.5]]){
      const a=x+cx,b=desk+cy;
      for(let i=0;i<8;i++){
        const angle=i*Math.PI/4+t*speed;
        rect(a+Math.round(Math.cos(angle)*d)-1,b+Math.round(Math.sin(angle)*d)-1,2,2,brass)
      }
      for(const [radius,color] of [[d,ink],[d-1,'#efaa46'],[d-2,'#a24e22'],[2,ink],[1,'#ffe6a1']]){
        g.fillStyle=color;g.beginPath();g.arc(a,b,radius,0,Math.PI*2);g.fill()
      }
    }
    if(p>1&&p<3.2&&Math.sin(p*9)>.75){
      rect(x+17,desk-13,1,2,'#fff8ae');rect(x+21,desk-11,2,1,brass)
    }
    if(p>3&&p<4.4){
      const u=(p-3)/1.4;
      for(let i=0;i<5;i++)rect(x+15+14*u+i%2,desk-8-26*Math.sin(u*Math.PI)-i*2,4,2,i%2?'#839eb1':'#fff3b1')
    }
  }

  function astronomer(x,y,t,solved){
    actors(g,'mage',x,y,t,false,1);
    const cx=x+25,cy=y-34+Math.round(Math.sin(t*2)*2);
    for(let i=0;i<5;i++){
      const angle=t*.9+i*Math.PI*2/5;
      const sx=cx+Math.round(Math.cos(angle)*10),sy=cy+Math.round(Math.sin(angle)*7);
      rect(sx-1,sy,3,1,'#ffdc84');rect(sx,sy-1,1,3,'#fffbb0');
    }
    rect(cx-2,cy-2,5,5,solved?'#ffcd71':'#92e2fc');
    rect(cx-1,cy-1,2,2,'#ffffff');
  }
  return {rug,table,mug,candle,manuscript,counter,workbench,astronomer};
}
