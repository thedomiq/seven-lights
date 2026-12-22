// Short original cues. Render once per choice so glass impacts and notes share a clock.
const echoes=(()=>{
 const rate=24000,duration=8;
 const themes={
  peek:[.31,[57,64,69,72,71,0,68,64,65,69,64,60,59,0,56,59,57],[45,41,38,40,45]],
  give:[.33,[62,66,69,74,0,73,71,69,67,0,66,64,62,69,66,64,62],[38,47,43,45,38]],
  ask:[.39,[64,0,71,69,67,0,66,62,59,0,62,66,67,71,76],[40,36,43,40]],
  share:[.26,[67,71,74,0,69,73,76,0,71,74,78,79,78,76,74,71,69,67,71,74,79],[43,45,47,38,43,43]],
  break:[.36,[62,0,61,57,53,0,52,49,50,0,57,64,65,0,62],[38,34,33,38]]
 };
 function render(key){
  const [beat,notes,bass]=themes[key],samples=new Float32Array(rate*duration),tau=Math.PI*2;
  const hz=n=>440*2**((n-69)/12);
  function layer(start,len,fn){
   const offset=Math.round(rate*start);
   for(let i=0;i<rate*len&&i+offset<samples.length;i++)samples[offset+i]+=fn(i/rate)
  }
  function note(at,midi,len,volume,soft=false){
   const w=hz(midi)*tau;
   layer(at,len,t=>{
    const a=soft ? .16 : .009,env=(1-Math.exp(-t/a))*Math.exp(-5*t/len);
    const fundamental=Math.sin(w*t+.07*Math.sin(29*t));
    return volume*env*(fundamental+.25*Math.sin(2.003*w*t)+.12*Math.sin(3.008*w*t)+.13*Math.sin(w*t*1.005))
   })
  }
  const start=key==='break'?1.65:.12;
  bass.forEach((root,i)=>{
   const at=start+i*4*beat;
   note(at,root,3,.12,true);note(at+.08,root+7,2.4,.07,true);
   note(at+beat*1.5,root+19,1.9,.05)
  });
  notes.forEach((n,i)=>{
   if(!n)return;
   const at=start+beat*i,last=i===notes.length-1;
   note(at,n,last?2.45:1.55,.14,key==='ask'||key==='break');
   note(at+.19,n+12,1.1,.032);
   if(key==='share')note(at+beat*1.5,n-12,1.2,.087);
   if(key==='give'&&i%4===0)note(at+.04,n+7,2,.055,true);
   if(key==='peek')note(at+.08,n+19,.48,.034)
  });
  function glass(at,f,amp,len){
   layer(at,len,t=>amp*Math.min(1,t*900)*Math.exp(-6*t/len)*
    (Math.sin(tau*f*t)+.32*Math.sin(tau*f*1.87*t)+.18*Math.sin(tau*f*2.56*t)))
  }
  let seed=79;
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  if(key==='break'){
   const hit=.29*4.2;
   for(const at of [.22,.53,.83,1.04]){
    layer(at,.06,t=>(random()-.5)*.24*Math.exp(-t*97));glass(at,1460+random()*700,.045,.36)
   }
   layer(hit,.6,t=>.31*Math.exp(-16*t)*Math.sin(tau*(146*t- 90*t*t))+.7*(random()-.5)*Math.exp(-19*t));
   for(let i=0;i<60;i++){
    const u=i/60,at=hit+1.66*u*u,f=900+random()*3000;
    glass(at,f,.055*(1-u*.7),.12+random()*.56);
    glass(at+.05+random()*.13,f,.018,.2)
   }
   glass(hit+.07,780,.09,1.65)
  }else{
   const root=hz(notes[0]+12);
   [1,1.5,2,3].forEach((ratio,i)=>glass(.36+i*.16,root*ratio,.039,1.3));
   layer(.05,2,t=>.032*Math.sin(Math.PI*t/2)**2*Math.sin(tau*root*(t*.4+.1*t*t)))
  }
  for(let i=0;i<samples.length;i++){
   samples[i]=Math.tanh(samples[i]*1.3)*Math.min(1,(samples.length-i)/12000)
  }
  return samples
 }
 return {rate,duration,render}
})();
