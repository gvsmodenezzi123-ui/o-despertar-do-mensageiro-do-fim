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
  check(G.name==='c2room'&&G.scene.id==='galerias'&&!G.cut,'Primeira saída');
  at(1480,91);held.up=true;await ticks(46);held.up=false;await ticks(285,true);
  check(G.scene.id==='t1'&&!G.cut&&G.prog.seen.ledge,'Desabamento');
  await enter({x:110,y:104});
  check(G.scene.id==='galerias','Entrada norte da galeria');
  at(424,1409);held.down=true;await ticks(52);held.down=false;
  check(G.name==='c2cave'&&!blocked(P.x,P.y,G.scene),'Volta');
  held.up=true;await ticks(70);held.up=false;await ticks(25);
  check(G.name==='c2room'&&!G.cut&&!P.lie,'Segunda saída');
  G.prog.seen.serpes=1;
  for(const [from,x,y,d,to]of [
   ['t1',535,184,'right','mata'],['mata',37,912,'left','t1'],
   ['mata',2324,422,'right','t2'],['t2',28,186,'left','mata'],
   ['t3',692,140,'right','furnas'],['furnas',38,1116,'left','t3'],
   ['furnas',2082,442,'right','t4'],['t4',29,190,'left','furnas'],
   ['t2',316,37,'up','ninho'],['ninho',240,235,'down','t2'],['t4',440,38,'up','fonte'],['fonte',210,228,'down','t4']]){
   go('c2room',{id:from,at:[x,y]});await ticks(16);
   held[d]=true;await ticks(80,false,()=>G.scene.id===to);held[d]=false;await ticks(15);
   check(G.scene.id===to&&!blocked(P.x,P.y,G.scene),'Ligação '+from+' / '+to)
  }
  console.log('Gruta, retorno, ninho e fonte OK');
  const fauna=new Set();
  for(const [id,d] of Object.entries(Regioes)){
   go('c2room',{id});const a=G.scene;await ticks(47);render();
   check(a.wild&&a.route.length,'Rota principal de '+id);
   for(const p of [...a.places,...a.en]){
    const route=a.nav.route(p,P);
    check(!blocked(p.x,p.y,a)&&route.length,'Acesso a '+[p.id||p.k,p.x,p.y,id]);
    let last=p;
    for(const q of route){check(Passos.clear(a,last.x,last.y,q.x,q.y),'Atalho inválido em '+id);last=q}
   }
   for(const tree of a.R.grove.cityProps)check(!TerrenoPsico.liquid(d,tree.x,tree.y,.24*tree.sw),'Raiz sobre a água em '+id);
   for(const [x,y]of d.ponds)check(blocked(x,y,a),'Poça em '+id);
   if(d.river){
    const x=d.river[0];
    for(const y of d.river.slice(1)){
     check(Passos.clear(a,x-104,y,x+104,y),'Travessia em '+id+' / '+y);
     check(blocked(x,y-43,a)&&blocked(x,y+43,a),'Leito em '+id)
    }
   }
   check(controlActive('guard'),'Guarda em '+id);pause();await key('pulse');check(G.menu?.atlas,'Atlas de '+id);click('Região');click('Mapa local');click('Próximo');click('Traçar rota');
   check(a.track?.id==='back','Marcador de retorno em '+id);
   const point=k=>a.places.find(q=>q.id===k);
   const use=async k=>{const p=point(k);at(p.x,p.y);await ticks(2);check(a.near?.id===k,'Interação '+k);await key('atk');await ticks(16)};
   P.hp=P.hpMax-12;await use('well');check(P.hp===P.hpMax&&G.ck.arg.id===id,'Fonte de '+id);
   await use('prize');check(!a.loot.prize,'Prêmio fechado');
   await use('a0');check(!a.loot.a0,'Selo protegido');
   for(let i=0;i<2;i++){
    const e=a.wards[i];check(!!e,'Guardião '+i);
    a.targets().find(t=>t.owner===e).hit(e.hp+1,true);
    await use('a'+i);check(a.loot['a'+i],'Selo '+i)
   }
   await use('prize');await use('c0');
   check(a.loot.prize&&a.loot.c0&&G.ck.prog.trilhas[id].c0,'Recompensas de '+id);
   const ck=JSON.parse(JSON.stringify(G.ck));Journey.init(ck);go(ck.name,ck.arg);
   check(!a.wards.some(Boolean)&&!a.ints.some(it=>it.id==='c0'||it.id==='prize'),'Sem duplicação após retomar');
   await ticks(32);render();
   for(const e of a.en){
    if(fauna.has(e.k))continue;fauna.add(e.k);
    const T=Fauna.types[e.k];a.casts.length=0;
    const [u,v]=d.rooms[0];at(u,v);e.x=e.home[0]=u+34;e.y=e.home[1]=v;
    e.st='idle';e.cd=0;Fauna.ai(a,e);
    check(e.st==='prep','Aviso de '+e.k);
    c2Hit(a,e,1,true);check(e.st==='rec','Interromper '+e.k);
    e.st='idle';e.vx=e.vy=e.cd=0;Fauna.ai(a,e);
    P.hp=P.hpMax;P.iframe=0;P.guard=false;
    for(let j=0;j<T.prep+39;j++){Fauna.ai(a,e);Fauna.tick(a);if(j===6||j===T.prep+6)render()}
    check(P.hp<P.hpMax,'Dano de '+e.k);
    check(!blocked(e.x,e.y,a),'Recuo de '+e.k)
   }
   console.log(d.n+' · conexões, combate, saque, selos e retomada OK')
  }
  check(fauna.size===8,'Oito espécies');
  // Travessia inteira sem reposicionar o jogador ou desativar os inimigos.
  // O teclado só permite oito direções. O analógico segue cada segmento.
  for(const [id,d]of Object.entries(Regioes)){
   G.prog.lv=d.level;G.prog.xp=XPN[d.level-1];P.hp=P.hpMax=hpBase();
   go('c2room',{id});await ticks(20);
   const scene=G.scene;let path=[];
   for(let i=0;i<3400&&scene.id===id&&!P.dead;i++){
    const [x,y]=d.to;
    if(i%18===0||!path.length)path=scene.nav.route(P,scene.places[0]);
    if(path.length&&dist(P.x,P.y,path[0].x,path[0].y)<(TOUCH?.87:4))path.shift();
    const p=path[0]||{x,y};
    let dx=p.x-P.x,dy=p.y-P.y;
    if(id==='galerias'&&P.y<y+9&&Math.abs(P.x-x)<35){dx=0;dy=-28}
    if(id!=='galerias'&&P.x>x-9&&Math.abs(P.y-y)<30){dx=28;dy=0}
    const l=Math.hypot(dx,dy)||1;
    if(TOUCH)Object.assign(stickV,{on:true,x:dx/l,y:dy/l});
    else{
     const u=Math.abs(dx)>1.5&&Math.abs(dx)>.46*Math.abs(dy)?Math.sign(dx):0;
     const v=Math.abs(dy)>1.5&&Math.abs(dy)>.46*Math.abs(dx)?Math.sign(dy):0;
     Object.assign(held,{right:u>0,left:u<0,up:v<0,down:v>0})
    }
    await ticks(1)
   }
   stickV.on=false;Object.assign(held,{right:false,left:false,up:false,down:false});
   check(!P.dead&&scene.id===d.exits[1].to,'Travessia jogável de '+id)
  }
  console.log('Três percursos completos com '+(TOUCH?'analógico':'teclado')+' OK');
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
  check((await CenariosPsico.pronto).every(Boolean),'Falha nos atlas de Psico');
  check(PsicoAtlas.sedas[0]===285&&CenariosPsico.cenarios.covil.width===620,'Tamanho dos sprites');
  for(const x of [342,1050,1770]){
   const a=BeltArte.coast(x),b=BeltArte.south(x);
   check(Passos.clear(sc,x,a-26,x,b+19),'Ponte em '+x);
   for(const u of [x-76,x+76])check(blocked(u,a+64,sc),'Guarda-corpo '+u)
  }
  check(Passos.clear(sc,1352,868,1530,868),'Ponte da usina');
  for(const x of [572,1050,1896]){
   check(Passos.clear(sc,x,444,x,608),'Escadaria em '+x);
   for(const u of [x-70,x+70])check(blocked(u,502,sc),'Muralha em '+u)
  }
  for(const [x,y]of [[674,741],[229,564],[1440,784],[1465,1002],[471,481],[149,1130],[1186,1141],[1430,1171]]){
   check(blocked(x,y,sc),'Margem ou parede '+x+','+y)
  }
  check(!blocked(120,1085,sc)&&blocked(120,1112,sc),'Limite do trapiche');
  for(const p of sc.cit){
   check(!blocked(p.x,p.y,sc),'Morador em '+p.x+','+p.y);
   check(Passos.clear(sc,p.home,p.y,p.to,p.y),'Percurso do morador '+p.home+','+p.y)
  }
  for(const xy of [[1440,721],[335,706],[778,1142],[1800,525]]){
   go('belt',{v:2,at:xy});await ticks(40);
   check(!blocked(P.x,P.y,sc)&&sc.nav.route(P,BeltWorld.target()).length,'Retomada v2 em '+xy)
  }
  console.log('169 rotas, 4 pontes, 3 escadarias, 20 moradores e retomadas OK');
  const street=BeltWorld.street(),B=BeltArte;
  const wet=(x,y)=>street.ponds.some(p=>((x-p.x)/p.rx)**2+((y-p.y)/p.ry)**2<=1)
   ||y>=577&&y<=1055&&x>=B.west(y)&&x<=B.eastBank(y)
   ||y>=B.coast(x)&&y<=B.south(x);
  for(const p of street.grove.cityProps){
   for(const j of [-1,-.5,0,.5,1])for(const k of [0,.05,.1])
    check(!wet(p.x+j*.22*p.sw,p.y-k*p.sh),'Raiz de '+p.kind+' em '+p.x+','+p.y)
  }
  for(const [x,y,w,h]of street.falls)for(let j=0;j<=w;j++)check(wet(x+j,y+h),'Bica do jardim');
  const mill=street.props.find(p=>p.kind==='usina');
  for(const dx of [-81,-40,0])for(let j=-8;j<=8;j++)check(wet(mill.x+dx+j,mill.y+5),'Bica da usina');
  console.log(street.grove.cityProps.length+' árvores e seis quedas dentro dos limites OK');
  const waterStart=sc.waterTime;
  await ticks(60);
  check(Math.abs(sc.waterTime-waterStart-1)<.001,'Ritmo básico da água');
  await enter(venue('mill'));
  check(G.prog.beltFlow&&sc.flow===1,'Abertura da comporta');
  const fast=sc.waterTime;
  await ticks(60);
  check(Math.abs(sc.waterTime-fast-2.65)<.001,'Aceleração da correnteza');
  const valve=JSON.parse(JSON.stringify(G.ck));
  Journey.init(valve);go(valve.name,valve.arg);await ticks(48);
  check(G.prog.beltFlow&&sc.flow===1,'Retomada com comporta aberta');
  P.ten=15;await enter(venue('water'));
  check(P.ten===50&&!G.prog.beltReward,'Fonte ativa sem os astrolábios');
  P.ten=81;await enter(venue('water'));
  check(P.ten===81,'A fonte não pode reduzir a Tensão');
  await enter(venue('mill'));
  check(!G.prog.beltFlow&&sc.flow===0,'Redução da vazão');
  P.ten=27;await enter(venue('water'));check(P.ten===27,'Fonte sem pressão');
  await key('pulse');click('Ver noite');await ticks(100);
  check(sc.light===1&&!sc.night&&!sc.inf&&!G.prog.c2roof,'Prévia da noite alterou a investigação');
  await key('pulse');click('Ver dia');await ticks(100);
  check(sc.light===0&&!G.prog.beltDusk,'Volta ao dia');
  at(780,778);await ticks(20);render();
  held.left=true;await ticks(6);held.left=false;
  const ripple=sc.ripple;
  check(ripple?.pond.x===674,'Sem reação na margem do lago');
  await ticks(3);render();check(sc.ripple===ripple,'Centro da onda mudou');
  const tree=sc.props.find(p=>p.kind==='ipe'&&p.x===794),pose=tree.pose;
  check(pose?.shadow&&pose.img,'Copa ou sombra ausente');
  for(let i=0;i<5&&tree.pose===pose;i++){await ticks(22);render()}
  check(tree.pose!==pose&&tree.pose.shadow!==pose.shadow,'Copa ou sombra imóvel');
  console.log('Vento, sombra, controle da vazão, persistência e ciclo de luz OK');
  check(Passos.clear(sc,1545,645,1545,868),'Acesso à ponte da usina');
  at(1545,645);held.down=true;await ticks(180,false,()=>P.y>=867);held.down=false;
  held.left=true;await ticks(180,false,()=>P.x<=1310);held.left=false;
  check(P.x<=1310&&P.y>=867,'Caminhada da usina à praça');
  at(427,1545);await ticks(3);await key('atk');await ticks(2);
  check(SHOP.on&&SHOP.id==='cais','Banca do mercado');closeShop();await ticks(4);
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
