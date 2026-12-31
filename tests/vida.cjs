// node tests/vida.cjs [desktop|phone|land]. Usa o loop do jogo e controles simulados.
if(typeof G==='undefined'){
 process.env.TEST_VIDA='1';require('./arte.cjs')
}else{
 (async()=>{
  function check(ok,reason){if(!ok)throw Error(reason)}
  devBoot();Journey.init();await Cidade.campaign();const sc=G.scene;
  const alternate=process.argv[2]==='phone',shelter=alternate?'station':'inn';
  const point=id=>sc.points.find(p=>p.id===id);
  const door=id=>sc.doors.find(d=>d.id===id);
  const place=a=>{Object.assign(P,{x:a.x,y:a.y});camSnap(G.scene,P.x,P.y-17)};
  const key=async(k='atk')=>{pressed[k]=true;step();await Promise.resolve()};
  async function settle(stop=()=>false,choice=0){
   for(let i=0;i<850;i++){
    if(stop())return;
    if(i>2&&!G.cut&&!dlg.on&&!G.menu)return;
    if(dlg.on){
     if(dlg.ch)dlg.ch.sel=choice;
     pressed.atk=true
    }
    step();await Promise.resolve()
   }
   throw Error('Travou em '+[G.name,G.menu?.title,dlg.full,Casos.measuring])
  }
  function menu(item){
   const m=G.menu;check(m,'sem menu para '+item);
   const i=m.items.findIndex(it=>it.t.startsWith(item));
   check(i>=0,'botão '+item+' ausente em '+m.items.map(i=>i.t));m.sel=i;menuPick()
  }
  function exit(){
   if(G.name!=='visita')return;
   place(G.scene.exit);pressed.atk=true;step();check(G.name==='cidade','volta da loja')
  }
  async function doJob(id,stop=()=>false,choice=0){
   const job=Missoes.jobs().find(j=>j.id===id);
   check(job&&!job.done,'etapa inválida '+id);
   exit();
   if(job.inside){
    place(point(job.place));await key();
    check(G.scene.door===door(job.place),'porta de '+job.place);
    const visitor=G.scene.byPerson[job.person];
    for(let i=0;i<500&&dist(P.x,P.y,visitor.x,visitor.y)>14;i++)Passos.toward(G.scene,P,visitor.x,visitor.y,1.5,true);
   }else place(point(job.place));
   check(Casos.near(G.scene,Missoes.jobs())?.id===id,'interação '+id+' '+job.place);
   await key();await settle(stop,choice);
   render()
  }
  async function resume(){
   const ck=readCampaign();
   Journey.init(ck);await Cidade.campaign(ck.arg);render();
  }
  const seen=new Set(),visited=new Set(),entered=new Set();
  check(new Set(Array.from({length:58},(_,i)=>Vida.name(i))).size===58,'nomes repetidos');
  for(let i=0;i<4800;i++){
   step();for(const a of sc.actors){
    if(a!==P)seen.add(a.resident);
    check(!blocked(a.x,a.y,sc),'morador em obstáculo '+a.resident)
   }
   for(const r of sc.peds)if(r.door)visited.add(r.door);
   if(i===75){check(sc.peds.some(r=>r.a.moving),'pedestres imóveis')}
  }
  check(visited.size>=10,'poucas rotas com portas '+[...visited]);
  for(const d of sc.doors){
   place({x:d.x,y:d.land});if(d.id==='school')continue;
   await key();const room=G.scene;check(G.name==='visita','entrada em '+d.id);
   for(let n=0;n<390;n++){
    step();
    for(const a of room.actors){
     if(a===P)continue;
     seen.add(a.resident);if(sc.byPerson[a.resident])entered.add(a.resident);
     check(!blocked(a.x,a.y,room),'obstáculo em '+d.id+' '+a.resident);
     check(!sc.byPerson[a.resident]||sc.byPerson[a.resident].hidden,'duplicação '+a.resident)
    }
   }
   exit()
  }
  console.log('Rotinas em',visited.size,'destinos ·',seen.size,'pessoas fora do colégio');
  check(seen.size===55&&entered.size>0,'faltaram moradores ou clientes');
  const guest=sc.peds.find(v=>!v.door);
  place(guest.a);await key();await settle();check(shibuya().met?.[guest.a.resident],'conversa na rua');
  place(point('clinic'));await key();await settle();check(Missoes.state().ticks>0,'iniciar entrega');
  pause();Pausa.map();menu('ADIAR ENTREGA');check(!Missoes.state().ticks&&Missoes.state().leg===0,'adiar entrega');
  pause();Pausa.map();menu('DIÁRIO');check(G.menu.phone,'diário');menu('PRÓXIMA');menu('PRÓXIMA');menu('TRAÇAR ROTA');
  check(sc.target?.id==='vizinha','diário não marcou destino');
  await doJob('film');await doJob('film');await resume();
  check(G.scene.door.id==='book'&&Casos.data().film===2,'retomar após a livraria');
  await doJob('film');await doJob('film',()=>G.menu?.phone);
  for(const item of ['Banco','Livro','Chuva','Portão'])menu(item);
  check(G.menu?.phone&&Casos.data().film===3,'falha no projetor');
  for(const item of ['Livro','Portão','Chuva','Banco'])menu(item);
  await settle(()=>false,alternate?0:1);check(Casos.data().print===(alternate?'photo':'album'),'negativo');
  console.log('Filme e retomada OK');
  for(let i=0;i<3;i++)await doJob('radio');
  await doJob('radio',()=>G.menu?.phone);
  menu('GIRAR A');menu('GUARDAR');await settle();await resume();
  check(Casos.data().dials[0]===1,'sintonia perdida');
  await doJob('radio',()=>G.menu?.phone);
  for(const k of 'AABBCCCC')menu('GIRAR '+k);
  await settle(()=>false,alternate?1:0);check(Casos.data().channel===(alternate?'all':'school'),'canal');
  console.log('Rádio OK');
  await doJob('pond');
  for(let n=1;n<4;n++){
   await doJob('pond',()=>Casos.measuring);
   if(n===1){
    await key('dash');await settle();check(Casos.data().pond===1,'cancelamento da medição');
    await doJob('pond',()=>Casos.measuring)
   }
   await key();check(Casos.measuring,'pulso fora de hora aceito');
   for(let j=0;j<n;j++){
    for(let i=1;i<Math.round([0,96,84,74][n]*(RM?1.6:1)*.67);i++)step();
    await key()
   }
   await settle();check(Casos.data().pond===n+1,'pulso '+n)
  }
  console.log('Pulsos e cancelamento OK');
  for(let i=0;i<3;i++)await doJob('boat');
  await doJob('boat',()=>G.menu?.phone);
  for(const t of ['Crianças','Oficina','REFAZER','Clínica','Oficina','Guia','Crianças','Pensão','Feira'])menu(t);
  await settle(()=>false,alternate?0:1);check(Casos.data().cargo===(alternate?'clinic':'tools'),'barca');
  console.log('Barca OK');
  for(let i=0;i<3;i++)await doJob('bus');
  check(!sc.target,'mapa entregou a resposta');
  pause();Pausa.map();menu('DIÁRIO');menu('IR AO VÃO LESTE');check(sc.target.id==='vao1264','escolha de passagem');
  place(point('vao1264'));await key();await settle();check(!Casos.escort,'passagem leste');
  await doJob('bus');check(Casos.escort,'início da escolta');
  pause();Pausa.map();menu('ADIAR ESCOLTA');for(let i=0;i<12;i++)step();
  check(!Casos.escort&&Casos.data().bus===3,'adiar busca');
  await doJob('bus');held.dash=true;Object.assign(stickV,{on:true,x:0,y:1});
  for(let i=0;i<185;i++)step();
  releaseControls();for(let i=0;i<800;i++)step();
  check(!Casos.escort&&Casos.data().bus===3,'retorno após perder confiança '+[P.x,P.y,Casos.escort?.a.x,Casos.escort?.a.y,Casos.escort?.trust,Casos.escort?.returning]);
  await doJob('bus',()=>false,alternate?1:0);
  check(Casos.data().shelter===shelter,'abrigo selecionado');
  const follow=Casos.escort.a;
  // Aguarda o primeiro tremor e conduz o garoto pelos cantos com o direcional.
  for(const v of sc.grid.route(P,point(shelter))){
   for(let n=0;n<900;n++){
    const dx=v.x-P.x,dy=v.y-P.y,d=Math.hypot(dx,dy);
    if(d<1.35)break;
    if(Casos.escort.t%205>=148||dist(P.x,P.y,follow.x,follow.y)>38)stickEnd();
    else Object.assign(stickV,{on:true,x:dx/d,y:dy/d});
    step();check(!blocked(follow.x,follow.y,sc)&&!Casos.escort.returning,'perdeu o acompanhante')
   }
  }
  releaseControls();for(let i=0;i<65;i++)step();check(dist(P.x,P.y,point(shelter).x,point(shelter).y)<12,'chegada ao abrigo');
  await key();await settle();check(Casos.data().bus===4&&follow.hidden,'reunião de Hibiki');
  await key();check(G.scene.byPerson[29]&&!G.scene.byPerson[29].hidden,'Hibiki no abrigo');exit();
  await resume();check(Missoes.jobs().every(e=>e.done),'perdeu decisões no save');
  check(Missoes.entries().length===7,'diário incompleto');
  place(point('school'));await key();await settle();check(G.name==='campus'&&shibuya().metPair,'recepção');
  for(const a of G.scene.actors)if(a.resident!=null)seen.add(a.resident);
  check(seen.size===58,'faltou um aluno');
  Campus.goTo('lobby',Campus.west,'fire');render();
  const supply=G.scene.ints.find(t=>t.label==='Abrir caixa da barca');
  check(!!supply===alternate,'carga na escola');
  if(supply){
   const start=G.prog.items.curativo;
   place(supply);check(!blocked(P.x,P.y,G.scene),'caixa bloqueada');
   await key();await settle();check(G.prog.items.curativo===start+2&&Casos.data().unpacked,'abrir caixa da barca');
   Campus.goTo('lobby',Campus.west,'fire');check(!G.scene.ints.some(t=>t.label===supply.label),'recompensa duplicada')
  }
  G.prog.seen.tailorIn=1;go('beltTailor',{});for(let i=0;i<50;i++){step();await Promise.resolve()}
  const before={...G.prog.items};G.scene.talk();await settle();render();
  check(Casos.data().seam&&G.prog.items.frag===before.frag+1,'costura');
  check(G.prog.items.erva===before.erva+(alternate?0:2),'mosquetão');
  console.log(process.argv[2],'OK · escolta, cinco desfechos, escola e Belt');
  process.exit()
 })().catch(e=>{console.error(e);process.exit(1)})
}
