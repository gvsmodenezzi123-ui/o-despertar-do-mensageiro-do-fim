/* O painel congela a cena. O mapa completo continua no próprio mapa e em C. */
const Pausa=(()=>{
 const city=()=>G.name==='cidade'||G.name==='visita';
 const local=()=>Manha.active()&&!G.scene.blackout&&!G.scene.escape2B||G.scene.crise;
 const psico=()=>G.name==='c2room'||G.name==='c2chain';
 const canMap=()=>!G.cut&&!dlg.on&&!(city()&&G.scene.shot)&&(city()||G.scene.trilha||local()||psico()||BeltWorld.local());
 const canBag=()=>!G.cut&&!dlg.on&&!SHOP.on&&!P?.dead&&P?.id!=='estein'&&!['a3kaiser','a3estein'].includes(G.name);
 function resume(){
  closeMenu();G.paused=false;releaseControls()
 }
 function map(){
  if(!G.menu?.rest||!canMap())return;
  closeMenu();releaseControls();
  if(BeltWorld.local()||G.scene?.wild)BeltWorld.map();
  else if(city())Cidade.map();
  else if(G.scene.trilha)ROTAS.open(G.scene);
  else if(psico())AtlasPsico.open();
  else Guia.open()
 }
 function bag(){
  if(!canBag()){if(!G.menu)pause(2);return}
  resume();openInv();INV.fromPause=INV.on;
  if(!INV.on)pause(2)
 }
 function settings(sel=0){
  const atTitle=G.name==='title',items=[
   {t:A.on?'Som ligado':'Som desligado',fn:()=>{A.mute();settings()}},
   {t:'Gráficos',fn:()=>qualMenu(()=>settings(1))},
   {t:'Movimento · '+(RM?'reduzido':'completo'),fn:()=>{RM=!RM;rememberOption('reducao',RM);settings(2)}}
  ];
  if(atTitle){
   items.push({t:'Prólogo · '+(Limiar.manual?'avançar ao toque':'automático'),fn:()=>{Limiar.toggle();settings(3)}})
  }else{
   items.push({t:'VOLTAR AO TÍTULO',fn:()=>openMenu({sheet:true,title:'VOLTAR AO TÍTULO?',sub:'Você voltará ao último ponto salvo quando continuar.',items:[
    {t:'SAIR',fn:()=>{if(city()&&!G.cut)Missoes.save();resume();G.skipTraining=true;go('title')}},
    {t:'CANCELAR',fn:()=>settings(3)}],back:true,sel:1})})
  }
  items.push({t:'VOLTAR',fn:()=>atTitle?Limiar.title(G.scene.ck,'Configurações'):pause(0)});
  openMenu({sheet:true,title:'CONFIGURAÇÕES',sel,back:true,items})
 }
 function collection(){
  const journal=G.scene.trilha?()=>ROTAS.journal(G.scene):
   (local()||['studio','corridor','schoolLoop','yard','epi'].includes(G.name)||G.name==='room'&&G.scene.R?.from)?shibuyaJournal:null;
  if(!journal||G.cut)return gallery(()=>pause(1));
  openMenu({sheet:true,title:'COLEÇÃO',back:true,items:[
   {t:'MEMÓRIAS E CÓDICE',fn:()=>gallery(collection)},
   {t:'MISSÕES',fn:journal},
   {t:'VOLTAR',fn:()=>pause(1)}
  ]})
 }
 function area(){
  if(BeltWorld.local()||G.scene?.wild)return BeltWorld.area();
  if(psico())return G.scene.R?.n||'A Corrente';
  if(city()){
   const p=G.scene.door||P;
   return Cidade.district(p.x,p.y)
  }
  return G.scene.trilha?.title||Journey.locationOf({name:G.name})
 }
 function pin(g,x,y){
  g.save();g.translate(Math.round(x),Math.round(y));
  for(const [r,c] of [[16,'#121025a0'],[12,'#ffe3a4'],[9,'#1c152e'],[5,'#fff7bd']]){
   g.fillStyle=c;g.beginPath();g.arc(0,0,r,0,Math.PI*2);g.fill()
  }
  g.restore()
 }
 function preview(){
  const sc=G.scene;
  if(BeltWorld.local()||sc.wild)return BeltWorld.preview();
  if(psico()&&!sc.trilha)return AtlasPsico.preview();
  if(sc.trilha)return ROTAS.atlas(sc);
  if(city()){
   const [c,g]=mkC(640,384),p=sc.door||P;
   const x=clamp(p.x-600,0,CidadeArte.width-1200),y=clamp(p.y-360,0,CidadeArte.height-720);
   MapaTela.drawCity(g,Cidade.world,x,y,1200,720,640,384);
   pin(g,(p.x-x)*640/1200,(p.y-y)*384/720);return c
  }
  if(G.name!=='apt'&&local()){
   const fire=sc.crise,at=fire?.id||Guia.locationId();
   const nodes=fire?Guia.evacuation:Guia.school[at]&&at!=='street'?Guia.school:Guia.city;
   const to=fire?shibuya().escape||Planta.main():shibuya().track||'classroom';
   if(nodes[at])return Guia.atlas(nodes,at,to,fire?Guia.fireEdges:Guia.edges)
  }
  // Planta local para o apartamento e as arenas sem mapa regional.
  const [c,g]=mkC(560,336),w=sc.mapW||VIEW.w,h=sc.mapH||VIEW.h;
  const k=Math.min(550/w,326/h),x=(560-w*k)/2,y=(336-h*k)/2;
  g.fillStyle='#100f20';g.fillRect(0,0,560,336);g.save();g.translate(x,y);g.scale(k,k);
  if(G.name==='apt'){
   g.drawImage(ENV.apt,0,0);g.drawImage(ENV.bed,8,74);
   for(const p of sc.props)if(p.img&&!p.hidden)g.drawImage(p.img,p.px,p.py)
  }else{
   g.fillStyle='#33324e';g.fillRect(0,0,w,h);g.fillStyle='#57516a';
   for(let i=0;i<w;i+=24)for(let j=0;j<h;j+=24)g.fillRect(i,j,1,1);
   g.fillStyle='#191832';g.strokeStyle='#817897';
   for(const b of sc.solids||[]){g.fillRect(b.x,b.y,b.w,b.h);g.strokeRect(b.x,b.y,b.w,b.h)}
   g.fillStyle='#e5bd79';for(const o of sc.ints||[])g.fillRect(o.x-3,o.y-3,6,6)
  }
  g.restore();pin(g,x+P.x*k,y+P.y*k);return c
 }
 const icons=[
  'M10 2h4l.8 3.3 2.1 1.2L20 5.6l2 3.5-2.5 2.1v2.1l2.5 2.1-2 3.4-3.2-1-2.1 1.1L14 22h-4l-.8-3.1-2.1-1.1-3.1 1-2-3.4 2.5-2.1v-2.1L2 9.1l2-3.5 3.1.9 2.1-1.2z M15.5 12a3.5 3.5 0 1 0-7 0 3.5 3.5 0 1 0 7 0',
  'M12 6Q7 3 2 4v15q5-1 10 2 5-3 10-2V4q-5-1-10 2v15M5 8l4 1m-4 3 4 1m6-4 4-1m-4 5 4-1',
  'M8 6V5a4 3 0 0 1 8 0v1M4 9q0-3 3-3h10q3 0 3 3v12H4zM4 12q8 4 16 0M12 13v4'
 ];
 function open(sel=0){
  if(G.tutDone||INV.on||G.menu||G.name==='title'||G.name==='prologue'||city()&&G.scene?.shot)return;
  releaseControls();G.paused=true;
  openMenu({rest:true,sel:Number.isInteger(sel)?sel:0,title:'Pausa',sub:area(),text:[],items:[
   {t:'CONFIGURAÇÕES',fn:()=>settings()},{t:'COLEÇÃO',fn:collection},{t:'BOLSA',fn:bag}
  ]});
  const c=preview(),tx=$('mtext');
  c.setAttribute('aria-label','Mapa de '+area());
  if(canMap()){
   c.setAttribute('role','button');c.setAttribute('tabindex','0');
   c.title='Abrir mapa (C)';c.addEventListener('click',map);
   c.addEventListener('keydown',e=>{if(['Enter','Space'].includes(e.code)){e.preventDefault();e.stopPropagation();map()}})
  }
  tx.appendChild(c);
  if(typeof HTMLCanvasElement==='undefined')return;
  const exit=document.createElement('button');
  exit.type='button';exit.className='voltar-pausa';exit.setAttribute('aria-label','Retomar jogo');
  exit.innerHTML='<svg viewBox="0 0 20 20" width="20" height="20" stroke="currentColor" stroke-width="1.6"><path d="M3 3l14 14M3 17L17 3"/></svg>';
  exit.addEventListener('click',resume);$('mhelp').appendChild(exit);
  [...$('mitems').children].forEach((b,i)=>{
   b.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linejoin="round"><path d="'+icons[i]+'"/></svg>');
   if(i===2){
    b.disabled=!canBag();
    if(!TOUCH)b.insertAdjacentHTML('beforeend','<kbd>I</kbd>')
   }
  })
 }
 return {open,resume,bag,map,settings}
})();
function pause(sel){Pausa.open(sel)}
