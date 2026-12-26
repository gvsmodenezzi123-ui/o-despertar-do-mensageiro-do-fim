// Renderiza apenas a aura. Sem tremor, animação do ator ou partículas externas.
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const {createCanvas,Image}=require('@napi-rs/canvas');
(async()=>{
for(const RM of [false,true])for(const name of ['a3dune','belt','c2room']){
 const ctx=createCanvas(152,152).getContext('2d'),G={name,t:0,scene:{duel:false}};
 const sheet=new Image();
 const ready=new Promise((ok,fail)=>{sheet.onload=ok;sheet.onerror=fail});
 const env=vm.createContext({Image:function(){return sheet},G,ctx,RM,P:null,glow:()=>{}});
 const art=vm.runInContext(fs.readFileSync(require('path').join(__dirname,'../js/art.js'),'utf8')+';ART',env);
 await ready;
 const ji={id:'jinichi',aura:name==='a3dune'?'red':1};
 const sample=()=>{
  ctx.clearRect(0,0,152,152);
  art.energy(ji,76,135);
  return Buffer.from(ctx.getImageData(0,0,152,152).data)
 };
 const frames=new Set(),sizes=[];
 for(G.t=0;G.t<120;G.t+=3){
  const frame=sample();assert.deepEqual(frame,sample());
  if(G.t>=30){frames.add(frame.toString('base64'));sizes.push(frame.filter((b,i)=>i%4===3&&b).length)}
 }
 assert.equal(frames.size,9);assert(Math.max(...sizes)<600);
 assert(Math.max(...sizes)>Math.min(...sizes)*1.05);
 ji.aura=0;assert(!sample().some(Boolean));
 console.log(name,RM?'suave':'normal',frames.size,Math.min(...sizes),Math.max(...sizes))
}
})().catch(e=>{console.error(e);process.exitCode=1})
