// node tests/psico.cjs [desktop|phone|land] · executa com armazenamento em memória
if(typeof G==='undefined'){
 process.env.TEST_PSICO='1';require('./arte.cjs')
}else{
 (async()=>{
  const check=(ok,msg)=>{if(!ok)throw Error(msg+' · '+[G.name,P?.x,P?.y,G.scene?.near?.label,dlg.full?.slice(0,36)])};
  const ticks=async(n,dialog=false,stop=null)=>{
   for(let i=0;i<n;i++){
    if(stop&&stop())break;
    if(dialog&&dlg.on)pressed.atk=true;
    step();await Promise.resolve()
   }
  };
  function at(x,y){
   check(!blocked(x,y,G.scene),'Bloqueio em '+x+','+y);
   P.x=x;P.y=y;camSnap(G.scene,x,y-30)
  }
  const key=async k=>{pressed[k]=true;await ticks(1)};
  const enter=async q=>{
   at(q.x,q.y);await ticks(2);
   check(G.scene.near,'Sem interação em '+q.id);
   await key('atk');await ticks(90,true)
  };
  const click=txt=>{
   const m=G.menu,i=m?.items.findIndex(a=>a.t===txt);check(i>=0,'Botão ausente '+txt);
   m.sel=i;menuPick()
  };
  const venue=id=>BeltWorld.venues.find(a=>a.id===id);
  devBoot();Journey.init();G.prog.c1done=1;
  go('c2cave',{});await ticks(122,true,()=>G.scene.rising);
  check(G.scene.rising&&stickActive(),'Levantar');held.right=true;await ticks(19);held.right=false;await ticks(130,true);
  check(!G.cut&&!P.lie,'Acordar');render();await key('pulse');check(G.menu?.atlas,'Mapa da gruta');click('Voltar');
  at(404,158);held.up=true;await ticks(32);held.up=false;await ticks(259,true);
  check(G.name==='c2room'&&G.scene.id==='t1'&&!G.cut,'Primeira saída');
  await enter({x:110,y:104});check(G.name==='c2cave'&&!blocked(P.x,P.y,G.scene),'Volta');
  held.up=true;await ticks(70);held.up=false;await ticks(25);
  check(G.name==='c2room'&&!G.cut&&!P.lie,'Segunda saída');
  for(const [from,x,y,d,to]of [['t2',316,37,'up','ninho'],['ninho',240,235,'down','t2'],['t4',440,38,'up','fonte'],['fonte',210,228,'down','t4']]){
   go('c2room',{id:from,at:[x,y]});await ticks(16);
   held[d]=true;await ticks(80,false,()=>G.scene.id===to);held[d]=false;await ticks(15);
   check(G.scene.id===to&&!blocked(P.x,P.y,G.scene),'Ligação '+from+' / '+to)
  }
  console.log('Gruta, retorno, ninho e fonte OK');
  G.prog.c2boss=1;go('c2chain',{});await ticks(510,true);
  check(!G.cut&&controlActive('guard'),'Guarda na corrente');
  P.x=1496;P.y=chY(P.x);held.right=true;await ticks(12);held.right=false;await ticks(460,true);
  check(G.name==='belt'&&!G.cut&&G.prog.c2belt,'Chegada pela corrente');
  for(const xy of [[355,218],[650,218],[924,206],[452,318],[30,270]]){
   go('belt',{at:xy});check(!blocked(P.x,P.y,G.scene)&&G.ck.arg.v===2,'Migração '+xy)
  }
  const sc=G.scene;await ticks(40);render();
  for(const q of BeltWorld.venues){
   check(!blocked(q.x,q.y,sc),'Destino '+q.id);
   for(const from of BeltWorld.venues){
    const way=sc.nav.route(from,q);
    check(way.length,'Rota '+from.id+' até '+q.id);
    let a=from;for(const b of way){
     check(Passos.clear(sc,a.x,a.y,b.x,b.y),'Obstáculo entre '+from.id+' e '+q.id);a=b
    }
   }
  }
  for(const x of [654,1440]){
   check(blocked(x,787,sc),'Canal vertical');
   for(const y of [360,868,1430])check(Passos.clear(sc,x-67,y,x+67,y),'Ponte horizontal')
  }
  for(const y of [554,1150]){
   check(blocked(229,y,sc),'Canal horizontal');
   for(const x of [342,1050,1770])check(Passos.clear(sc,x,y-67,x,y+67),'Ponte vertical')
  }
  check(!blocked(149,511,sc)&&blocked(149,538,sc),'Limite do trapiche');
  check(blocked(471,481,sc),'Margem curva');
  console.log('144 rotas e 12 pontes OK');
  await key('pulse');check(G.menu?.atlas,'Atalho do mapa');click('Próximo');click('Ampliar');click('Traçar rota');
  check(!G.paused&&sc.track,'Mapa não marcou');
  pause();await key('pulse');check(G.menu?.atlas,'Mapa pela pausa');click('Missão principal');check(!sc.track&&!G.paused,'Rota principal');
  await enter(venue('port'));check(G.name==='belt','Portão sem pistas');
  for(const id of ['garden','forge','books','water'])await enter(venue(id));
  check(G.prog.beltReward,'Astrolábios');
  const ck=JSON.parse(JSON.stringify(G.ck));
  await enter(venue('tailor'));await ticks(160,true);check(G.name==='beltTailor','Alfaiataria');
  G.scene.talk();await ticks(540,true);check(G.prog.c2outfit,'Roupa');
  G.scene.out();await ticks(54,true);check(G.name==='belt'&&P.x===338&&!blocked(P.x,P.y,sc),'Volta da alfaiataria');
  at(1272,326);held.up=true;await ticks(45,true);held.up=false;
  await ticks(1400,true,()=>G.name==='c2flash');
  check(G.prog.c2b2&&G.name==='c2flash','Coletor');
  console.log('Portas, mapa, astrolábios e beco OK');
  for(const order of [['tav','cais'],['cais','tav']]){
   Journey.init(ck);Object.assign(G.prog,{c2b2:1,c2outfit:1,c2roof:1,c2inv:{}});
   go('belt',{at:[924,206]});await ticks(55);render();
   for(const id of order){
    await enter(venue(id));await ticks(190,true);
    if(id==='tav'){
     check(G.name==='beltTav'&&G.scene.inf,'Informante');
     const inf=G.scene.inf;await enter({x:inf.x+8,y:inf.y+6});await ticks(330,true);
     if(G.name==='beltTav'){G.scene.out();await ticks(60)}
    }
    check(G.prog.c2inv[id]&&G.name==='belt','Pista '+id);
    check(!blocked(P.x,P.y,sc),'Volta ao cais')
   }
   check(BeltWorld.ready()&&BeltWorld.target().id==='port','Acesso aos estaleiros');
   const resume=JSON.parse(JSON.stringify(G.ck));
   Journey.init(resume);go(resume.name,resume.arg);await ticks(44);
   check(BeltWorld.ready(),'Retomada');
   await enter(venue('port'));await ticks(480,true,()=>G.name==='c2docks');
   check(G.name==='c2docks','Estaleiros');
   console.log(order.join(' → ')+' → estaleiros OK')
  }
  const previous=JSON.stringify(Journey.read());
  BeltWorld.practice('belt');await ticks(48);BeltWorld.save();
  check(JSON.stringify(Journey.read())===previous,'Treino alterou o save');
  console.log(process.argv[2]+' OK · Capítulo 2');process.exit(0)
 })().catch(e=>{console.error(e);process.exit(1)})
}
