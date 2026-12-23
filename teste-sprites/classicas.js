// Cena isolada. Mantém o motor, o mapa, os controles e a resolução da prévia.
const LAB=(()=>{
 const packs=[
  ['Equipe',[1,2,3,4]],['Costas',[6,7,8,9]],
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
 const base=charFrame,cloth=outfit,head=drawHead,shade=paint,ink=outline,cache=new Map();
 let modern=true,group=0,zoom=1;
 // Mantém os mesmos moldes de corpo, poses, recortes de cabelo e pontos de apoio.
 function finishHead(pb,sp,cx,cy,r,dir,ex,o={}){
  head(pb,sp,cx,cy,r,dir,ex,o);
  const m=new MK(pb.w,pb.h),k=r/6.5;
  (HAIR[sp.hs]||HAIR.ped)(m,cx,cy,k,dir,'front');
  const x=Math.round(cx),y=Math.round(cy+.6*k),side=dir==='s';
  const [light,mid,low,dark]=sp.hair;
  const lock=(u,v,c)=>{if(m.has(x+u,y+v))pb.set(x+u,y+v,c)};
  // Mechas ancoradas na cabeça, sem ruído que mude a cada passo.
  const streaks={
   hakkai:[[-6,-5,3],[-3,-7,4],[1,-6,3],[4,-5,3]],
   haru:[[-6,-5,2],[-3,-6,3],[1,-6,2],[4,-5,2]],
   kuro:[[-5,-5,3],[-1,-6,3],[3,-5,3]],
   jinichi:[[-5,-6,3],[-2,-9,4],[2,-8,4],[5,-6,3]],
   lucios:[[-5,-5,2],[-2,-6,3],[2,-6,3]]
  };
  for(const [u,v,len] of streaks[sp.hs]||[[-4,-5,2],[-1,-6,2],[3,-5,2]]){
   const a=u-(side?1:0),sl=u<0?-1:1;
   for(let j=0;j<len;j++)lock(a+sl*(j>>1),v+j,mixc(mid,low,.62));
   lock(a-sl,v,light);lock(a-sl,v+1,mixc(light,mid,.48))
  }
  if(dir==='u'||['pain','closed','cry','shock','fear'].includes(ex))return;
  const [iris,tone,lit]=(o.vio?['#43136a','#a345ed','#efbaff']:sp.eye).map(PK);
  const lid=PK('#241527'),white=PK('#fff7ea');
  const put=(u,v,c)=>{if(pb.get(x+u,y+v))pb.set(x+u,y+v,c)};
  for(const sign of side?[1]:[-1,1]){
   const p=(u,v,c)=>put(sign*u,v,c);
   const narrow=ex==='cold'||ex==='half';
   p(2,0,lid);p(3,0,lid);p(4,0,lid);
   p(2,1,side?white:iris);p(3,1,side?iris:tone);p(4,1,side?tone:white);
   if(!narrow){if(sp.hs==="hakkai"){p(3,1,side?iris:PK("#e99b48"));p(4,1,side?PK("#e99b48"):white)}p(2,2,side?sp.skin[1]:tone);p(3,2,side?tone:lit);p(4,2,side?lit:sp.skin[1])}
   if(!m.has(x+sign*4,y-1))p(4,-1,dark);
   if(!m.has(x+sign*3,y-1))p(3,-1,mixc(dark,lid,.6));
   if(!side)p(4,3,mixc(sp.skin[1],PK('#cd5a56'),.36))
  }
  if(ex==='n'||!ex){put(side?4:-1,4,PK('#934d41'));put(side?5:0,4,sp.skin[3])}
 }
 function tailor(pb,sp,B,cx,top,hip,dir,m){
  cloth(pb,sp,B,cx,top,hip,dir,m);
  const seam=mixc(sp.top[0],PK('#b3c9ff'),.19);
  function stitch(u,v,c){
   const x=Math.round(cx+u),y=Math.round(top+v);
   if(m.has(x,y))pb.set(x,y,c)
  }
  if(dir==='u'){
   for(const sign of [-1,1]){
    stitch(2*sign,2,sp.top[0]);stitch(3*sign,2,sp.top[0]);
    stitch(3*sign,hip-top-1,sp.top[2])
   }
  }else if(dir==='d'&&['blazer','girl','open','coat'].includes(sp.out)){
   for(const sign of [-1,1]){
    stitch(3*sign,1,sp.shirt[1]);stitch(3*sign,2,seam);
    stitch(3*sign,3,sp.top[0]);stitch(2*sign,4,sp.top[0])
   }
   if(sp.out==='blazer'){
    stitch(0,2,sp.acc[0]);stitch(0,3,sp.acc[2]);stitch(0,4,sp.acc[1]);
    stitch(3,5,PK('#ffe4a3'));stitch(4,5,PK('#c7894c'))
   }
  }else if(dir==='d'&&sp.out==='tank'){
   for(const sign of [-1,1]){
    stitch(3*sign,2,sp.top[0]);stitch(2*sign,3,sp.top[0]);
    stitch(2*sign,6,sp.top[2]);stitch(3*sign,6,sp.top[2])
   }
  }
 }
 function fabric(pb,m,R,o={}){
  return shade(pb,m,R,{...o,dither:false})
 }
 function contour(pb){
  const src=pb.d.slice();ink(pb);
  for(let i=0;i<src.length;i++){
   if(src[i]||!pb.d[i])continue;
   const top=src[i+pb.w],left=src[i+1];
   pb.d[i]=top||left?mixc(pb.d[i],PK('#343052'),.28):mixc(pb.d[i],PK('#130e21'),.6)
  }
 }
 charFrame=(id,dir,pn,f,v='')=>{
  if(!modern||G.name!=='treino')return base(id,dir,pn,f,v);
  const key=[id,dir,pn,f,v].join('|');
  if(!cache.has(key)){
   // Apenas na construção síncrona deste quadro. Preserva retratos e cenário.
   try{
    outfit=tailor;drawHead=finishHead;paint=fabric;outline=contour;
    cache.set(key,buildChar(id,dir,pn,f,v))
   }finally{outfit=cloth;drawHead=head;paint=shade;outline=ink}
  }
  return cache.get(key)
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
  modern=!modern;$('artBtn').textContent=modern?'Reformulada':'Original';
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
   $("bootLab").hidden=true;this.rings=[];this.solids=[];change(0);resume();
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
 return {change,compare,magnify,cache}
})();
