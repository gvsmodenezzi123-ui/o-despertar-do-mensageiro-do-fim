// Cena isolada. Mantém o motor, o mapa, os controles e a resolução da prévia.
const LAB=(()=>{
 const packs=[
  ['Equipe',[1,2,3,4]],['Equipe · costas',[6,7,8,9]],
  ['Aetheria',[10,11,12,13,14]],['Batalha',[15,16,17,18,19]],
  ['Colégio',[20,21,22,23,24]],['Vizinhança',[25,26,27,28,29]],
  ['Belt',[30,31,32,33,34]],['Porto',[35,36,37,38,39]],
  ['Deserto',[40,41,42,43,44]],['Magnólia',[45,46,47,48,49]],
  ['Pedestres',[50,51,52,53,54]],['Cidade',[55,56,57,58,59]]
 ];
 const ids=('hakkai haru kuro lucios jinichi hakkai haru kuro lucios jinichi '+
  'estein sora timb suip malik julios julios_b malik_b hakkai_belt hakkai '+
  'hakkai_pj st1 st2 st3 teacher obaa npc1 npc2 npc3 npc3 '+
  'belt1 belt2 belt3 coletor alfaiate taberneiro quiosque informante coletor2 capanga '+
  'kaiser guardaD mercador nomade reliq magc1 magc2 magc3 soldado falange '+
  'ped0 ped1 ped2 ped3 ped4 npc1 tio tia guarda carrasco').split(' ');
 const frames=[],atlas=new Image(),old=frameOf;
 let modern=true,group=0,zoom=1,ready=false;
 atlas.onload=()=>{
  for(let i=0;i<80;i++){
   const [c,g]=mkC(48,48);
   g.drawImage(atlas,(i%10)*48,Math.floor(i/10)*64,48,48,0,0,48,48);
   frames.push(c)
  }
  ready=true;$('bootLab').hidden=true
 };
 atlas.onerror=()=>{$('bootLab').textContent='Falha ao abrir as sprites · tocar para recarregar';$('bootLab').onclick=()=>location.reload()};
 atlas.src='../teste-sprites/elenco.webp';
 function pose(){
  const side=P.face==='s',up=P.face==='u',base=up?75:70;
  if(P.dashT>0)return side?60:base;
  if(P.atkT>4){
   if(!side)return base+(P.atkT>10?3:4);
   return P.atkT>10?65:P.atkT>6?66:64
  }
  if(P.guard)return side?64:base+3;
  if(P.moving){
   const phase=Math.floor(P.anim/5)%4;
   return side?60+phase:base+[0,1,2,1][phase]
  }
  return up?5:0
 }
 frameOf=a=>{
  if(!ready||!modern||G.name!=='treino')return old(a);
  if(a!==P)return frames[a.tile]||old(a);
  const i=pose();
  if((i===71||i===76)&&Math.floor(P.anim/5)%4===3){
   if(!frames[i].reverse){
    const [c,g]=mkC(48,48);g.translate(48,0);g.scale(-1,1);g.drawImage(frames[i],0,0);
    frames[i].reverse=c
   }
   return frames[i].reverse
  }
  return frames[i]
 };
 function change(delta){
  group=(group+delta+packs.length)%packs.length;
  const [label,tiles]=packs[group];
  $('groupBtn').textContent=label+' '+(group+1)+'/'+packs.length;
  const sc=SCN.treino;
  sc.actors=[P,...tiles.map((tile,i)=>mk(ids[tile],280+38*(i-(tiles.length-1)/2),208,
   {tile,face:tile>=5&&tile<=9?'u':'d',v:tile===19?'v':''}))];
  Object.assign(P,{x:266,y:258,face:'s',fx:1,fy:0,flip:false,atkT:0,dashT:0,moving:false});
  camSnap(sc,P.x,P.y-22)
 }
 function compare(){
  modern=!modern;$('artBtn').textContent=modern?'Arte nova':'Arte atual';
  $('artBtn').classList.toggle('old',!modern)
 }
 function magnify(){
  zoom=zoom===1?1.5:zoom===1.5?2:1;
  $('sizeBtn').textContent='Zoom '+String(zoom).replace('.',',')+'×';
  if(zoom===1)zoomReset();else zoomFollow(()=>({x:P.x,y:P.y-23}),zoom,0)
 }
 function help(){
  if(G.menu)return;
  G.paused=true;$('lab').hidden=true;
  openMenu({title:'PÁTIO DE TREINO',text:[
   {t:'HAKKAI',x:TOUCH?'Use o direcional e os botões de golpe, guarda, esquiva e pulso.':'WASD ou setas para mover. Z golpeia, X esquiva, Shift defende e C usa o pulso.'},
   {t:'COMPARAR',x:'Alterne a arte sem sair do lugar. Use as setas do painel para ver o elenco em repouso. Aproxime-se e acerte um golpe para testar o impacto.'}
  ],items:[{t:'REPOSICIONAR',fn:()=>{resume();change(0)}},{t:'VOLTAR AO TREINO',fn:resume}],back:true})
 }
 function resume(){G.paused=false;$('lab').hidden=false}
 for(const [id,fn] of Object.entries({artBtn:compare,sizeBtn:magnify,infoBtn:help,backBtn:()=>change(-1),groupBtn:()=>change(1),nextBtn:()=>change(1)})){
  $(id).onclick=e=>{e.currentTarget.blur();fn()}
 }
 SCN.treino={
  mapW:560,mapH:330,bounds:{x:32,y:175,w:496,h:136},combat:true,
  enter(){
   G.stats=newStats();G.prog=newProg();newPlayer();P.ten=100;G.hud=false;G.fade=0;
   this.rings=[];this.solids=[];change(0);resume();
   pause=help;openInv=help
  },
  targets(){return this.actors.slice(1).map(a=>({x:a.x,y:a.y-10,r:7,hit:()=>{
   a.sq=.9;a.bump=12;addWord('ACERTO',a.x,a.y-44,'#ffdf90')
  }}))},
  update(){
   updPlayer(this);updRings(this);P.ten=100;P.risk=0;
   for(const a of this.actors)if(a.bump>0){a.bump--;a.z=Math.sin(a.bump*Math.PI/12)*5}
   camFollow(this,P.x,P.y-22)
  },
  draw(){
   worldBegin();SCENERY.draw(ENV.arena,'arena');drawRings(this);drawActors(this);drawPts()
  }
 };
 SCN.title={enter(){go('treino',{noCk:true})}};
 return {pose,change,compare,magnify,frames}
})();
