// Renderiza apenas a aura. Sem tremor, animação do ator ou partículas externas.
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const {createCanvas}=require('@napi-rs/canvas');
for(const RM of [false,true])for(const name of ['a3dune','belt','c2room']){
 const ctx=createCanvas(152,152).getContext('2d'),G={name,t:0,scene:{duel:false}};
 const env=vm.createContext({G,ctx,RM,P:null,glow:()=>{}});
 const art=vm.runInContext(fs.readFileSync(require('path').join(__dirname,'../js/art.js'),'utf8')+';ART',env);
 const ji={id:'jinichi',aura:name==='a3dune'?'red':1};
 const sample=()=>{
  ctx.clearRect(0,0,152,152);
  art.energy(ji,76,135);art.crimson(ji,76,135,true);
  return Buffer.from(ctx.getImageData(0,0,152,152).data)
 };
 const frames=new Set(),sizes=[];
 for(G.t=0;G.t<120;G.t+=3){
  const frame=sample();assert.deepEqual(frame,sample());
  if(G.t>=30){frames.add(frame.toString('base64'));sizes.push(frame.filter((b,i)=>i%4===3&&b).length)}
 }
 assert.equal(frames.size,30);
 assert(Math.max(...sizes)>Math.min(...sizes)*1.22);
 ji.aura=0;assert(!sample().some(Boolean));
 console.log(name,RM?'suave':'normal',frames.size,Math.min(...sizes),Math.max(...sizes))
}
