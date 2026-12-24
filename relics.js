// Pixel tools for the 48 × 48 inventory sprites. Integer scan lines keep the edges crisp.
const relics=(()=>{
 const ink='#25142a',shadow='#54243a',bronze='#9f4726',amber='#de7a2c',gold='#ffbc4c',sun='#ffec98',white='#fffee4';
 const metal=[bronze,amber,gold,sun];
 function tools(g){
  const r=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
  function line(a,b,x,y,c,d=1){
   const n=Math.max(1,Math.ceil(Math.max(Math.abs(x-a),Math.abs(y-b))));
   for(let j=0;j<=n;j++)r(a+(x-a)*j/n,b+(y-b)*j/n,d,d,c)
  }
  function poly(c,...p){
   const ys=p.filter((_,i)=>i%2);
   for(let y=Math.min(...ys);y<Math.max(...ys);y++){
    const hits=[];
    for(let i=0;i<p.length;i+=2){
     const j=(i+2)%p.length,a=p[i+1],b=p[j+1];
     if((a>y)!==(b>y))hits.push(Math.round(p[i]+(y-a)*(p[j]-p[i])/(b-a)))
    }
    hits.sort((a,b)=>a-b);
    for(let i=0;i<hits.length;i+=2)r(hits[i],y,hits[i+1]-hits[i],1,c)
   }
  }
  function disc(x,y,d,c,h=d){
   for(let j=-h;j<=h;j++){
    const w=Math.round(d*Math.sqrt(1-(j/(h+.15))**2));r(x-w,y+j,2*w+1,1,c)
   }
  }
  function stud(x,y){
   r(x-1,y-1,3,3,shadow);r(x-1,y-1,2,2,gold);r(x-1,y-1,1,1,white)
  }
  function glint(x,y,d=2){
   r(x-d,y,2*d+1,1,sun);r(x,y-d,1,2*d+1,sun);r(x-1,y-1,2,2,white)
  }
  function gem(x,y,d,colors){
   const [low,mid,high,flash]=colors;
   poly(low,x,y-d,x+d,y,x,y+d,x-d,y);
   poly(high,x,y-d,x,y,x-d,y);poly(mid,x,y-d,x+d,y,x,y);
   poly(mid,x-d,y,x,y,x,y+d);r(x-1,y-1,3,3,high);r(x-1,y-2,2,2,flash)
  }
  return {r,line,poly,disc,stud,glint,gem}
 }
 function rim(c){
  const copy=document.createElement('canvas');copy.width=copy.height=48;
  const g=copy.getContext('2d');
  for(const [x,y] of [[-1,0],[1,0],[0,-1],[0,1],[0,2]])g.drawImage(c,x,y);
  g.globalCompositeOperation='source-in';g.fillStyle=ink;g.fillRect(0,0,48,48);
  g.globalCompositeOperation='source-over';g.drawImage(c,0,0);
  return copy
 }
 const violet=['#4b195f','#9436ad','#eb80ff','#fff3ff'],aqua=['#153852','#14758b','#52e2d3','#d7ffff'];
 function turbine(g,t){
  const {r,disc,line,stud,gem}=tools(g);
  for(const x of [7,33]){
   r(x,5,7,33,bronze);r(x+1,6,3,30,gold);
   for(const y of [5,10,35]){r(x-1,y,9,3,shadow);r(x-1,y,8,1,sun)}
  }
  r(4,16,40,18,shadow);r(3,18,42,12,amber);
  for(const x of [4,41])for(let y=19;y<30;y+=3)r(x,y,3,2,ink);
  for(const [d,c] of [[18,bronze],[17,gold],[16,amber],[14,shadow],[13,'#226075'],[12,'#11273e']])disc(24,24,d,c);
  for(let i=0;i<8;i++){
   const b=i*Math.PI/4;
   if(i%2)stud(24+Math.cos(b)*16,24+Math.sin(b)*16);
   else line(23+Math.cos(b)*16,23+Math.sin(b)*16,25+Math.cos(b)*16,25+Math.sin(b)*16,sun);
   for(let j=3;j<=11;j++){
    const a=b+t*5+j*.06;
    line(24+Math.cos(a)*j,24+Math.sin(a)*j,24+Math.cos(a+.35)*j,24+Math.sin(a+.35)*j,j<7?'#25859e':'#55dbd1');
    r(24+Math.cos(a)*j,24+Math.sin(a)*j,1,1,'#dafff4')
   }
  }
  disc(24,24,5,shadow);disc(24,24,4,gold);gem(24,24,3,aqua)
 }
 function coffer(g){
  const {r,line,stud,gem,glint}=tools(g);
  for(const x of [6,34])r(x,37,8,5,bronze);
  r(4,12,40,27,shadow);r(7,8,34,8,bronze);r(10,6,28,2,amber);
  for(let i=0;i<7;i++){
   const y=9+i*4;r(5,y,38,3,['#ce5632','#a63929','#853333','#532035','#973b32','#813038','#6d2939'][i]);
   r(14+i%3*3,y,10,1,'#f99349');r(30,y+1,4,1,shadow)
  }
  r(3,20,42,6,ink);r(4,20,40,1,'#ffb3ed');r(5,21,38,1,'#963abd');
  for(const y of [18,24,37]){r(4,y,40,2,bronze);r(4,y,40,1,gold)}
  for(const x of [8,35]){
   r(x-1,9,7,30,shadow);r(x,8,5,31,amber);r(x+1,8,2,30,gold);
   r(x,10,5,2,sun);r(x,21,5,2,ink);
   for(const y of [15,26,35])stud(x+2,y)
  }
  for(const s of [-1,1]){
   line(24+s*6,13,24+s*3,16,gold);
   line(24+s*3,16,24+s*2,15,sun)
  }
  gem(24,24,10,metal);gem(24,24,7,violet);glint(22,21);r(23,25,2,4,ink)
 }
 function compass(g){
  const {r,line,disc,poly,stud,glint}=tools(g);
  disc(24,7,6,amber);disc(24,7,4,sun);disc(24,7,3,ink);
  for(const [d,c] of [[19,bronze],[18,gold],[17,sun],[16,amber],[15,shadow],[14,'#146472'],[12,'#173955']])disc(24,26,d,c);
  for(let i=0;i<24;i++){
   const a=i*Math.PI/12,x=Math.sin(a),y=Math.cos(a);
   line(24+x*13,26+y*13,24+x*(i%3?12:9),26+y*(i%3?12:9),i%3?'#5eacaa':sun)
  }
  for(const s of [-1,1]){
   poly(s<0?'#ff5256':'#b8e4de',24+6*s,26+13*s,20,28,28,24);
   poly(s<0?'#a7233f':'#418796',24+6*s,26+13*s,24,26,28,24);
   stud(24+s*17,26)
  }
  disc(24,26,4,shadow);disc(24,26,2,gold);r(23,25,2,1,white);glint(12,13,3)
 }
 function scroll(g){
  const {r,disc,poly,line,gem,glint}=tools(g);
  r(10,9,28,30,'#b85d36');r(11,10,24,28,'#ffd181');r(13,11,20,25,'#ffebaf');
  for(const y of [5,35]){
   r(5,y+1,38,6,shadow);r(7,y,33,8,bronze);r(8,y,30,6,gold);
   r(10,y+1,26,3,sun);r(12,y+1,21,1,white);
   disc(38,y+3,4,amber);disc(38,y+3,3,sun);disc(38,y+3,2,bronze);r(37,y+2,2,1,white)
  }
  for(const x of [14,19,24,29]){
   r(x,15,1,6,'#924431');line(x,15,x+3,17,'#924431');line(x,19,x+3,16,'#924431')
  }
  r(9,24,30,5,'#81223a');r(9,25,30,2,'#f45340');
  for(const x of [19,26])poly('#b71f43',x,28,x+5,28,x+6,38,x+3,35,x,38);
  disc(24,26,7,'#6e173c');disc(24,25,6,'#ec3d39');disc(24,25,5,'#a11637');gem(24,25,4,metal);glint(20,21,1)
 }
 function amulet(g){
  const {r,line,disc,gem,poly,glint}=tools(g);
  for(const side of [-1,1]){
   for(let j=0;j<8;j++){
    const x=24+side*(18-j*2),y=3+j*2;
    disc(x,y,2,bronze);r(x-1,y-1,2,2,sun);r(x,y,1,1,shadow)
   }
   for(let i=0;i<3;i++){
    const x=24+side*(19-i*2),y=17+i*5;
    poly(amber,x,y,x-side*3,y+7,24,30);line(x,y,24,y+9,sun)
   }
  }
  gem(24,27,17,metal);gem(24,27,14,violet);
  gem(24,27,10,['#231339','#462465','#6c4195','#ae8cf9']);
  for(const s of [-1,1]){line(24,27+s*8,24,27,sun);line(24+s*6,27,24,27,sun)}
  gem(24,27,5,['#f5afff','#fffad4',white,white]);glint(16,19);glint(31,35);
  disc(24,12,3,bronze);gem(24,12,3,violet)
 }
 function book(g){
  const {r,line,disc,poly,glint}=tools(g);
  const red='#d82b3e',teal='#187a86',fur='#ffa02f';
  // Stapled comic with a hand-lettered ХА-ХА masthead.
  r(6,4,36,41,shadow);r(7,4,34,40,'#d58a55');r(8,4,33,39,white);
  r(5,3,36,39,red);r(5,3,2,39,'#91233b');r(7,4,1,37,'#ff7461');
  r(8,15,32,24,teal);r(9,16,30,22,'#43cab7');
  for(const y of [11,33])r(5,y,3,1,white);
  for(const [x,rows] of [[10,[17,17,10,4,10,17,17]],[16,[14,17,17,31,17,17,17]],[22,[0,0,0,7,0,0,0]],[27,[17,17,10,4,10,17,17]],[33,[14,17,17,31,17,17,17]]]){
   rows.forEach((v,y)=>{for(let j=0;j<5;j++)if(v&(16>>j)){
    r(x+j,6+y,1,2,shadow);r(x+j,5+y,1,1,sun)
   }})
  }
  disc(24,28,12,ink,10);disc(24,28,11,fur,9);
  for(const d of [-1,1]){
   const x=n=>24+n*d;
   poly(ink,x(12),26,x(11),15,x(3),20);
   poly(fur,x(11),26,x(10),17,x(4),21);
   poly('#e05440',x(9),23,x(9),19,x(6),21);
   disc(x(5),29,5,'#fff0bb',4);
   line(x(8),26,x(5),23,ink,2);line(x(5),23,x(3),25,ink,2);
   line(x(8),29,x(14),28,ink);line(x(9),31,x(14),32,ink);
   disc(x(9),27,1,'#a6faff',2);
   line(x(1),19,x(1),21,'#be4d24')
  }
  r(22,27,5,2,shadow);r(23,29,3,1,ink);
  poly(ink,17,29,24,31,32,29,29,35,26,37,22,37,19,34);
  r(21,34,7,2,'#ff6477');r(23,33,4,1,'#ffada0');
  glint(11,19,1);glint(37,18,1);
  poly('#d7965a',33,42,41,34,41,42);poly(white,33,41,33,34,40,34);
  r(10,40,15,1,gold)
 }
 const drawers=[turbine,coffer,compass,scroll,null,amulet,book];
 function icon(i,t=0){
  if(i===4)return paketych.icon();
  const c=document.createElement('canvas');c.width=c.height=48;
  drawers[i](c.getContext('2d'),t);
  return rim(c)
 }
 return {tools,rim,icon}
})();
