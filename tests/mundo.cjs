// node tests/mundo.cjs [desktop|phone|land] · usa o jogo e o armazenamento local simulado.
if(typeof G==='undefined'){
 process.env.TEST_MUNDO='1';require('./arte.cjs')
}else{
 (async()=>{
 const check=(ok,msg)=>{if(!ok)throw Error(msg)};
 async function ticks(n,auto=false,fn=null){
  for(let i=0;i<n;i++){
   if(auto&&dlg.on&&i%17===0)pressed.atk=true;
   step();await Promise.resolve();fn?.()
  }
 }
 async function use(label,n=80){
  const d=G.scene.ints.find(i=>!i.off&&i.label===label);check(d,'ação ausente '+label);
  P.x=(d.a||d).x;P.y=(d.a||d).y;pressed.atk=true;await ticks(n,true);
  check(!G.cut,'ação não terminou '+label)
 }
 function select(t){
  const i=G.menu.items.findIndex(it=>it.t===t);check(i>=0,'menu '+t);
  G.menu.sel=i;menuPick()
 }
 function clearActors(){
  const sc=G.scene;
  for(const a of sc.actors){
   if(a.hidden||a.fly||a.z>0||a.lie||a.dead)continue;
   check(!blocked(a.x,a.y,sc),[G.name,sc.id,a.id,a.x,a.y].join(' ')+' atravessou um sólido')
  }
 }
 devBoot();Journey.init();G.prog.tut=true;Object.assign(G.prog.seen,{bread:1,hunters:1,seated:1});
 go('street',{ret:landing(C1WAY.riverSt)});await ticks(530,false,clearActors);
 const post=G.scene.props.find(o=>(o.img===PROP.lamp||o.img===PROP.pole)&&o._sol);
 check(post,'poste sem base');
 const foot=post._sol,actor=mk('ped1',foot.x-17,foot.y+3);
 move(actor,85,0,G.scene,true);check(actor.x<=foot.x-5,'atravessou poste em alta velocidade');
 await use('Descer até o rio');
 check(G.name==='river'&&P.x===710&&P.y>188&&P.face==='d'&&P.fy===1,'descida ao rio');
 await ticks(660,false,clearActors);render();saveFrame('rio-escada',cv);
 check(!G.scene.ints.some(i=>i.way===C1WAY.riverGate)&&Guia.path('river','court').length>2,'portão antes do encontro');
 await use('Subir à rua do café');
 check(G.name==='street'&&P.x===951&&P.y<261&&P.face==='u'&&P.fy===-1,'subida à rua');
 console.log('Escada, postes e circulação na margem OK');
 go('classroom',{});await ticks(50,false,clearActors);
 const sc=G.scene;P.x=58;P.y=154;move(P,0,-65,sc);
 check(P.y>=139&&!blocked(P.x,P.y,sc),'carteira atravessada');
 const a=sc.cls[0],x=202;let maxDX=0;
 walkTo(a,x,280,2.6);
 await ticks(220,false,()=>{clearActors();maxDX=Math.max(maxDX,Math.abs(a.x-x))});
 check(!a.goal&&Math.hypot(a.x-x,a.y-280)<1&&maxDX>14,'colega não contornou as carteiras');
 console.log('Carteiras, recuo e desvio dos colegas OK');
 Campus.goTo('lobby',Campus.west);await ticks(25);await use('Ir ao pátio');
 await ticks(550,false,clearActors);
 P.x=274;P.y=143;camSnap(G.scene,274,151);render();saveFrame('fonte',cv);
 check(!blocked(P.x,P.y,G.scene)&&blocked(274,184,G.scene),'passagem da fonte');
 await use('Ver o esboço de Nao',400);
 check(shibuya().sketch&&Guia.path('river','court').length===2,'não descobriu o atalho');
 await use('Descer ao rio pelo portão lateral');
 check(G.name==='river'&&P.face==='s'&&P.flip&&P.x>690,'saída oeste do pátio');
 await use('Enquadrar o trem',14);pressed.atk=true;await ticks(2);
 if(!RM){
  check(!shibuya().trainPhoto,'foto antes do trem');
  await use('Enquadrar o trem',105);render();saveFrame('foto-nao',cv);pressed.atk=true;await ticks(2)
 }
 check(shibuya().trainPhoto&&!shibuya().trainPrint,'foto pendente');
 const ck=readCampaign();check(ck?.name==='river'&&ck.prog.shibuya.trainPhoto,'save da foto');
 start(ck);await ticks(35);check(!G.scene.camera,'foto reaberta após continuar');
 await use('Voltar ao pátio de Meiryo');
 check(G.name==='campus'&&G.scene.id==='court'&&P.face==='s'&&!P.flip&&P.x<90,'retorno a leste');
 const before=G.prog.xp;await use('Ver o esboço de Nao',350);
 check(Guia.memories().some(m=>m.n==='A ponte de Nao')&&G.prog.xp-before===15,'memória ou XP da foto');
 await use('Ver o esboço de Nao',160);check(G.prog.xp-before===15,'recompensa duplicada');
 Campus.goTo('court',Campus.west,'ash');check(!G.scene.ints.some(i=>i.way===C1WAY.courtGate),'atalho ativo nas ruínas');
 console.log('Portão nos dois sentidos, foto manual, persistência e memória única OK');
 const prev=localStorage.getItem(MORNING_SAVE);
 location.search='?treino=mundo';go('title');
 const scenes=['street','campus','classroom','corridor','corridor','yard','c2room','a3room'];
 for(const [i,name] of scenes.entries()){
  G.menu.sel=i;menuPick();await ticks(40);
  check(G.practice&&G.name===name,'treino '+name);
  if(i===3){check(INV.on&&INV.tab===0,'Bolsa');closeInv()}
  if(i===5){
   const yard=G.scene,hp=D.hp;P.ten=49;pressed.pulse=true;await ticks(1);
   check(!yard.sphere&&D.hp===hp,'disparo com 49');
   P.ten=100;pressed.pulse=true;await ticks(1);
   check(P.ten===50&&yard.sphere&&D.hp===hp,'custo de lançamento');
   pressed.pulse=true;await ticks(10);check(D.hp===hp&&P.ten>49,'dano antes do impacto ou cobrança dupla');
   G.paused=true;const age=yard.sphere.age;await ticks(35);G.paused=false;
   check(yard.sphere.age===age,'esfera avançou na pausa');
   await ticks(3);render();saveFrame('esfera',cv);
   check(yard.sphere.flight>0&&D.hp===hp,'voo');
   await ticks(25);check(D.hp<hp,'sem impacto');
   const hit=D.hp;await ticks(30);check(D.hp===hit&&!yard.sphere,'impacto duplicado ou efeito preso')
  }
  if(i===6||i===7){
   const room=G.scene,r=room.trilha;
   check(ROTAS.route(room).to===r.end,'principal');
   pause();select('COLEÇÃO');select('MISSÕES');select('MARCAR OPCIONAL');
   const q=ROTAS.route(room);check(q.to===(i===6?12:22),'destino opcional');
   for(let j=1;j<q.points.length;j++){
    const x=q.points[j-1],y=q.points[j];
    check(r.routes.some(s=>s.some((n,k)=>n===x&&(s[k+1]===y||s[k-1]===y))),'linha fora da trilha')
   }
   room.loot[q.to]=1;check(ROTAS.route(room).to!==q.to,'rota não atualizou');
   select('MISSÕES');select('MARCAR PRINCIPAL');select('RETOMAR');check(!G.paused&&ROTAS.route(room).to===r.end,'retomar principal')
  }
  render();go('title');
  check(!G.practice&&prev===localStorage.getItem(MORNING_SAVE),'treino contaminou save '+name)
 }
 select('JOGO COMPLETO');check(G.menu.titleScreen,'menu principal');
 console.log('Esfera, trilhas, oito treinos e save da campanha OK');
 process.exit(0)
 })().catch(e=>{console.error(e);process.exit(1)})
}
