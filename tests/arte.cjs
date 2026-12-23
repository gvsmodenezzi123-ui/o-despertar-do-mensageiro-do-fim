// Na raiz do projeto, com Node 22+
// npm install --no-save --package-lock=false @napi-rs/canvas@0.1.100
// node tests/arte.cjs
// FRAMES=/tmp/quadros node tests/arte.cjs  (salva PNGs opcionais)
// Canvas 2D real, DOM e armazenamento simulados. Não acessa saves do jogador.
if(!process.argv[2]){
 for(const mode of ['desktop','phone','land']){
  require('child_process').execFileSync(process.execPath,[__filename,mode],{stdio:'inherit'})
 }
 process.exit(0)
}
const ready=[];
const fs=require('fs'),vm=require('vm');process.chdir(require('path').join(__dirname,'..'))
const noop=()=>{},els={},data={},el=()=>new Proxy({children:[],style:{setProperty:noop,getPropertyValue:()=>''},classList:{toggle:noop,add:noop,remove:noop,contains:()=>false},dataset:{},getContext:s=>s==='2d'?el():null,querySelector:el,querySelectorAll:()=>[],appendChild(b){this.children.push(b)},getBoundingClientRect:()=>({width:400,height:240}),clientWidth:400,clientHeight:240,offsetWidth:20,offsetHeight:20,createLinearGradient:el,createRadialGradient:el,measureText:s=>({width:s.length*6}),firstChild:null,getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4).fill(255)}),createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)})},{get:(a,k)=>k in a?a[k]:['parentNode','firstElementChild'].includes(k)?el():noop})
Object.assign(global,{location:{search:""},window:global,innerWidth:1280,innerHeight:720,matchMedia:()=>({matches:false}),getComputedStyle:()=>({fontSize:'12px'}),document:Object.assign(el(),{documentElement:el(),head:el(),body:el(),getElementById:k=>els[k]??=Object.assign(el(),{firstChild:k==='menu'?null:el()}),createElement:el}),localStorage:{setItem:(k,v)=>data[k]=v,getItem:k=>data[k],removeItem:k=>delete data[k]},addEventListener:(ev,f)=>{if(ev==='DOMContentLoaded')ready.push(f)},requestAnimationFrame:noop})
const {createCanvas,Image,ImageData}=require('@napi-rs/canvas')
const raw=document.createElement,byId=document.getElementById
function surface(w=300,h=150){
 const c=createCanvas(w,h);c.style=el().style;c.addEventListener=noop;c.classList=el().classList;c.getBoundingClientRect=el().getBoundingClientRect
 const get=c.getContext.bind(c); c.getContext=(s,...a)=>s==='2d'?get(s,...a):null
 return c
}
document.createElement=k=>k==='canvas'?surface():raw()
document.getElementById=k=>['cv','spc','pf','ipf','spf'].includes(k)?(els[k]??=surface(36,36)):byId(k)
global.Image=Image;global.ImageData=ImageData
global.saveFrame=(name,c)=>{
 if(process.env.FRAMES){
  const dir=require('path').resolve(process.env.FRAMES,process.argv[2])
  fs.mkdirSync(dir,{recursive:true})
  fs.writeFileSync(dir+'/'+name+'.png',c.toBuffer('image/png'))
 }
}
global.requestIdleCallback=f=>setTimeout(()=>f({timeRemaining:()=>8}),500)
if(process.argv[2]!=="desktop"){innerWidth=process.argv[2]=='land'?844:390;innerHeight=process.argv[2]=='land'?390:844;matchMedia=x=>({matches:x.includes('coarse')})}
let seed=1; Math.random=()=>((seed=seed*16807%2147483647)/2147483647)
for(let [,f] of fs.readFileSync('index.html','utf8').matchAll(/script src="([^"]+)"/g))vm.runInThisContext(fs.readFileSync(f,'utf8'),{filename:f})

setTimeout(()=>{
 ready.forEach(f=>f())
 vm.runInThisContext('('+run.toString()+')()').catch(e=>{console.error(e);process.exit(1)})
},800)

async function run(){
let depth=0;for(let k of ["save","restore"]){const f=ctx[k].bind(ctx);ctx[k]=()=>{depth+=k==="save"?1:-1;return f()}}
// As duas orientações, mapas menores que a vista, troca de sala e tremor.
for(const view of [208,295,398,450,540])for(const size of [250,420,450,900]){
 for(const target of [-400,0,size/2,size,size+400]){
  const pos=cameraAxis(-500,target,size,view,.16);
  if(size<view?Math.abs(pos-(size-view)/2)>.5:pos<0||pos+view>size)throw Error('Câmera fora do mapa');
  if(size>=view)for(const shake of [-12,12]){
   const v=shakeAxis(cameraAxis(size,target,size,view,1),shake,size,view);
   if(v<0||v+view>size)throw Error('Tremor fora do mapa')
  }
 }
}
let iCase=0;
A.init=()=>{};
function submenu(){devC1();G.menu.items.find(i=>i.t.startsWith('Salas')).fn()}
function extra(){openMenu({items:['title','c2flash','a3map','a3isle'].map(n=>({t:n,fn:()=>{devA();devGo(n)}}))})}
for(let m of [devC1,submenu,devC2,devBelt,devAeth,extra]){
 m();for(let {t,fn} of G.menu.items){if(/▸|^VOLTAR|^\+|Meia/.test(t))continue
 try{G.prog=newProg();G.stats=newStats();newPlayer();G.fade=0;G.paused=false;closeMenu();fn()
 for(let j=0;j<90;j++){step();if(j===1||j===89)render();await Promise.resolve()}
 G.fade=0;render();if(depth!==0)throw Error('Canvas depth '+depth);saveFrame(m.name+iCase++,cv)

 }catch(e){console.error(t);throw e}}}
if(iCase!==62)throw Error('Total inesperado de casos '+iCase)
devA();G.prog.passiva=1;G.prog.ae.estein=1;go('a3dune',{})
for(let j=0;j<3000&&!G.menu;j++){if(dlg.on&&j%32===0)pressed.atk=true;step();await Promise.resolve();if(j%4==0){render();if(G.scene.ji.aura&&j%16===0)saveFrame('dune'+j,cv)}}
if(G.scene.ji.aura!=='red')throw Error('Tensão de Jinichi');
if(!G.menu?.title.includes('CONTINUA')||!G.scene.over||!G.prog.ae.dune)throw Error('Final da duna')
devA();G.prog.passiva=1;G.prog.kUnlock=1;G.prog.kSel=1;
devGo('a3room',{id:'d1',at:[380,340]})
let sc=G.scene;G.cut=false;closeDlg();G.fade=0;G.paused=false;closeMenu();
sc.actors=[P];sc.ji.hidden=sc.lu.hidden=true;P.ten=100;P.fx=1;P.fy=0;P.face='s';P.flip=false;P.x=380;P.y=336;sc.en.length=0;
c2Spawn(sc,'escorp',500,336,prng(372));let mob=sc.en[0];Object.assign(mob,{st:'raise',t:6,face:-1,ax:-1,ay:0,mv:0});
camSnap(sc,440,305);kUseAny(sc,'lua')
for(let j=0;j<11;j++){step();await Promise.resolve();camSnap(sc,440,305);render();if(j===9)saveFrame('lua',cv)}

if(P.ten!==85||KP.length!==1||depth!==0)throw Error('Lua Negra ou pilha do Canvas')
// A renderização não deve mover personagens, descontar Tensão ou consumir o RNG de combate.
const savedRandom=Math.random,oldTime=G.t;
const snapshot=()=>[P.x,P.y,P.hp,P.ten,mob.hp,KP[0].t].join(',');
const before=snapshot();
Math.random=()=>{throw Error('Sorteio dentro de efeito visual')};
try{
 const mock={mapW:800,hz:[{k:'lane',x:360,y:240,w:44,h:158,t:50,tele:44},{k:'qfb',x:390,y:325,sx:360,sy:280,tx:430,ty:350,t:15,T:24}],
  arcs:[{x0:350,y0:320,x1:440,y1:290,c:'#6aff8a'}],orbs:[],en:[mob],actors:[P]};
 ctx.save();worldBegin();
 for(let i=0;i<12;i++){
  G.t=oldTime+i;
  POWERS.actor(P,P.x,P.y);POWERS.field(mock);POWERS.breath(mock.hz[0]);
  POWERS.slash({x:410,y:320,ang:.1,len:32,t:14-i});
  POWERS.moon(KP[0]);POWERS.lighting(mock,[]);
 }
 ctx.restore();
}finally{Math.random=savedRandom;G.t=oldTime}
if(before!==snapshot()||depth!==0)throw Error('Efeito alterou o combate ou a pilha do Canvas')
if(!(await FACES.ready).every(Boolean))throw Error('Prancha ausente');
for(const id of Object.keys(SPEC)){
 if(FACES.select(id,'n')==='voz')throw Error('Sem retrato '+id);
}
const portraits=new Set(),tile=document.createElement('canvas');
tile.width=tile.height=96;
for(const key of FACES.keys){
 FACES.display(tile,key);
 portraits.add(tile.toBuffer('image/png').toString('base64'))
}
if(portraits.size!==120)throw Error('Retratos repetidos ou ausentes '+portraits.size);
for(const [id,ex,v,expected] of [
 ['hakkai','angry','v','desperto.angry'],['hakkai_belt','cold','v','passiva'],
 ['jinichi','angry','r','jinichi.red'],['tia','fear','','tia.fear'],['st2','shock','','st2.shock']
])if(FACES.select(id,ex,v)!==expected)throw Error('Expressão incorreta '+id);
console.log(portraits.size,'ilustrações');
for(const a of Object.keys(CTLA))for(const on of [true,false])ctlBtn(a,17,on);
console.log(Object.keys(SPEC).length,'retratos OK');
console.log(process.argv[2],iCase,'casos, duna e Lua Negra OK')
process.exit(0)
}
