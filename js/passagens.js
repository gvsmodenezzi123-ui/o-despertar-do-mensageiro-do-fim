// O destino externo só é aplicado ao atravessar a saída. Nada de viagem rápida.
const Passagens=(()=>{
 const radios=[{x:190,tone:2,name:'Flores'},{x:236,tone:1,name:'Som'},{x:282,tone:3,name:'Chá'}];
 function pins(a){
  const s=shibuya();if(!s.openCity)return;
  if(s.sketch&&!s.trainPrint){
   if(s.trainPhoto)a.lateral=['?','Entregar a foto'];
   else a.vao1264??=['?','A ponte de Nao']
  }
 }
 function route(id){
  const s=shibuya();
  s.outside=id;
  if(Guia.locationId()==='lane'){
   delete s.track;Manha.save();G.paused=false;releaseControls();
   toast('A rota começa ao sair da escadaria.');return
  }
  s.track=Guia.locationId()==='court'&&s.sketch?'garden':'street';
  Manha.save();G.paused=false;releaseControls();
  toast(s.track==='garden'?'Use o portão do jardim.':'Saia pela recepção para seguir a rota.')
 }
 function exit(id){
  const s=shibuya(),target=s.outside||null;
  delete s.outside;delete s.track;
  const dest={school:{school:true},lateral:{x:1141,y:419},torii:{x:841,y:379},shrine:{x:841,y:257}};
  return Cidade.campaign({...dest[id],target,night:s.evening})
 }
 function enter(id,way){
  const s=shibuya();Vida.remember(SCN.cidade);s.evening=!!CidadeLuz.target;
  if(id==='court'&&s.trainPhoto)s.track='court';
  Campus.goTo(id,way)
 }
 function near(sc,talk){
  const s=shibuya();if(!s.openCity||Casos.busy()||Missoes.state().ticks)return false;
  function action(id,what,fn){
   const p=sc.points.find(d=>d.id===id);
   if(dist(P.x,P.y,p.x,p.y)>21||!Passos.clear(sc,P.x,P.y,p.x,p.y))return false;
   talk(sc,what,fn);return true
  }
  if(s.sketch&&action('lateral','Entrar no pátio de Meiryo',()=>enter('court',C1WAY.courtGate)))return true;
  if(s.sketch&&!s.trainPhoto&&action('vao1264','Enquadrar o trem',()=>{
   sc.shot={lead:RM?1183:1014,t:0};P.moving=false;P.pose='reach';P.face='u';hint('');sfx.blip()
  }))return true;
  return action('torii','Subir a escadaria',()=>enter('lane',C1WAY.laneBack))
 }
 function shoot(sc){
  const a=sc.shot;a.t++;
  if(!RM)a.lead=Math.round(1014+(a.t%216)*1.7);
  camFollow(sc,1264,1797,.15);
  const ok=Math.abs(a.lead+81-1264)<=25;
  obj('Vão leste · centralize o primeiro vagão');hint((TOUCH?'Ação':'Z')+' · Foto    X · Sair');
  if(!inp.p('atk')&&!inp.p('dash'))return;
  if(!inp.p('dash')){
   inp.eat('atk');
   if(!ok){sfx.fizzle();toast(a.lead<1183?'Muito cedo. Espere o vagão.':'Tente na próxima passagem.');return}
   shibuya().trainPhoto=true;Missoes.refresh();Missoes.target(sc,'lateral');
   flash('#fff2be',.4);sfx.ok();toast('Foto guardada · volte pelo jardim')
  }
  sc.shot=null;P.pose=null;hint('');Missoes.save()
 }
 function draw(sc){
  const s=shibuya();if(!s.openCity)return;
  const {label,box,cream,mint,dark}=MapaArte;
  if(s.sketch&&Math.abs(P.x-1165)<150&&Math.abs(P.y-419)<130){
   box(ctx,1140,346,52,16,dark,cream);label(ctx,'MEIRYO',1166,351,cream,'c')
  }
  if(!sc.shot)return;
  const u=sc.shot.lead+81,ok=Math.abs(u-1264)<=25,c=ok?mint:cream;
  for(const a of [-1,1])for(const b of [-1,1]){
   const x=1264+a*88,y=1772+b*36;
   ctx.fillStyle=dark;ctx.fillRect(x-1,y-1,-a*14,4);ctx.fillRect(x-1,y-1,4,-b*14);
   ctx.fillStyle=c;ctx.fillRect(x,y,-a*12,2);ctx.fillRect(x,y,2,-b*12)
  }
  ctx.fillStyle=dark;ctx.fillRect(1175,1814,178,7);
  ctx.fillStyle=mint;ctx.fillRect(1239,1816,51,3);
  ctx.fillStyle=cream;ctx.fillRect(clamp(u,1177,1349)-1,1814,3,7)
 }
 function inside(sc,talk){
  const s=shibuya(),id=sc.door.id;
  if(!s.openCity||Casos.busy()||Missoes.state().ticks)return false;
  function interact(label,fn){
   talk(sc,label,async()=>{
    G.cut=true;P.moving=false;hint('');
    try{await fn()}finally{if(G.scene===sc){G.cut=false;Missoes.save()}}
   });return true
  }
  if(id==='shrine'&&dist(P.x,P.y,238,91)<30)
   return interact('Descer ao torii',()=>enter('lane',C1WAY.laneUp));
  if(id==='gallery'){
   const r=radios.find(a=>dist(P.x,P.y,a.x,97)<23);
   if(r)return interact('Rádio · '+r.name,()=>c1Tune(r))
  }
  if(id==='cafe'||id==='konbini'){
   const r=ROOMS[id].items.find(i=>!G.prog.talked[i.key]&&dist(P.x,P.y,i.x,i.y)<i.r+5);
   if(r)return interact(r.label,async()=>{G.prog.talked[r.key]=1;await r.fn()})
  }
  return false
 }
 function interior(sc){
  if(!shibuya().openCity)return;
  if(sc.door.id==='gallery')for(const {x,name,tone} of radios){
   const {box,label,cream,mint}=MapaArte,c=shibuya().signal.includes(tone)?mint:cream;
   box(ctx,x-20,57,40,24,'#221d33','#ca9276');
   for(let i=0;i<tone;i++){ctx.fillStyle=c;ctx.fillRect(x-4+i*4,64-i*2,3,3+i*2)}
   label(ctx,name,x,70,c,'c')
  }
  if(sc.door.id==='shrine')MapaArte.label(ctx,'TORII',238,69,'#fff1b3','c')
 }
 return {pins,route,exit,near,draw,inside,interior,shoot}
})();
