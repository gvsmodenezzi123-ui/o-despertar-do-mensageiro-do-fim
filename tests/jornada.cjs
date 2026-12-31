// node tests/jornada.cjs [desktop|land|phone] usa o mesmo motor dos testes de arte.
if(typeof G==='undefined'){
 process.env.TEST_JOURNEY='1';require('./arte.cjs')
}else{
 (async()=>{
 const check=(value,label)=>{if(!value)throw Error(label)};
 async function frames(n,dialog=false,command=null){
  for(let i=0;i<n;i++){
   if(dialog&&dlg.on&&i%12===0)pressed.atk=true;
   command?.(i);step();await Promise.resolve()
  }
 }
 function reset(){
  devBoot();Journey.init();G.prog.tut=true;G.practice=null;G.stats=newStats();
  G.fade=G.hitstop=G.slow=0;G.buff.atk=0
 }
 function level(lv){G.prog.lv=lv;G.prog.xp=XPN[lv-1];P.hpMax=hpBase();P.hp=P.hpMax}
 reset();level(4);go('corridor',{retry:true});await frames(40);
 const bag=G.prog.items;Object.assign(bag,{cha:2,onigiri:1,agua:1,licor:2,frag:1,oleo:1});
 P.hp=P.hpMax-4;P.ten=95;
 openInv();check(G.paused&&INV.on,'abrir bolsa');
 const age=G.t;await frames(180);check(age===G.t,'relógio durante a consulta');
 check(previewItem('cha').hp===4&&previewItem('cha').ten===5,'previsão limitada');
 invSelect(1,0);invUse(true);check(invEntries()[0].k==='cha','fixar');
 invUse();check(P.hp===P.hpMax&&P.ten===100&&bag.cha===1,'usar uma vez');
 invUse();check(bag.cha===1,'sem efeito não gasta');
 G.prog.ae={sede:.8};check(useItem('agua')&&!G.prog.ae.sede,'cantil com vida cheia');
 check(useItem('licor')&&!useItem('licor')&&bag.licor===1,'efeito ativo');
 G.prog.kUnlock=1;invSelect(1,1);invUse();check(KSK[G.prog.kSel].id==='lua','equipar');
 G.prog.kUnlock=0;G.prog.kSel=0;delete G.prog.ae;
 for(let tab=0;tab<4;tab++){
  invSelect(0,tab);
  for(let i=0;i<Math.max(1,invEntries().length);i++){
   invSelect(i);
   for(const a of INV.actions)check(a.x>=0&&a.y>=0&&a.x+a.w<=INV.canvas.width&&a.y+a.h<=INV.canvas.height,'toque fora da área')
  }
 }
 closeInv();check(!G.paused,'retomar');
 G.stats.deaths=4;G.prog.vow=3.2;saveCk('corridor',{retry:true});
 const checkpoint=G.ck,raw=localStorage.getItem(MORNING_SAVE);
 bag.licor=9;G.stats.deaths=6;G.buff.atk=17;
 check(checkpoint.prog.items.licor===1&&checkpoint.buff.atk===2700&&checkpoint.stats.deaths===4,'cópia isolada');
 start(readCampaign());check(G.buff.atk===2700&&G.prog.items.licor===1&&G.stats.deaths===4&&progView().awake,'efeito e item voltam juntos');
 await frames(30);check(G.buff.atk<2700,'tempo volta a passar');
 G.stats.deaths=7;
 check(Journey.retry()&&G.stats.deaths===7&&G.prog.items.licor===1,'repetição mantém quedas');
 Journey.init();check(!G.buff.atk&&!G.buff.def&&!G.buff.ten&&!G.prog.items.licor,'nova campanha limpa');
 const old=JSON.stringify({name:'c2canal',arg:{at:[90,260]},prog:{...newProg(),lv:15,xp:3150}});
 localStorage.setItem('chumon_ck3_shibuya_amanhecer',old);localStorage.setItem(MORNING_SAVE,'{');
 const legacy=readCampaign();check(legacy.name==='c2canal','recuperar save anterior');
 Journey.init(legacy);check(G.prog.lv===15&&G.prog.xp===XPN[14]+Math.floor((XPN[15]-XPN[14])*.5),'fração do nível antigo');
 check(localStorage.getItem('chumon_ck3_shibuya_amanhecer')===old,'original intacto');
 localStorage.setItem(MORNING_SAVE,raw);
 console.log('Bolsa, poderes, efeitos e migração OK');
 reset();level(4);go('yard',{phase:4,vn:3,retry:true});await frames(28);
 const sc=G.scene;G.fade=0;P.iframe=0;G.safeUntil=0;
 held.guard=true;step();const full=P.hp;
 hurt(12,P.x,P.y-21);
 check(P.hp===full&&P.riposte&&G.stats.parries===1,'apara');
 G.hitstop=0;pressed.atk=true;step();check(!P.guard&&P.counter&&P.atkT,'não ataca em guarda');
 releaseControls();P.atkT=0;P.iframe=0;P.strain=97;P.guard=true;P.guardAge=20;
 hurt(10,P.x,P.y-20);check(P.hp<full&&P.stun===28&&!P.guard,'esgotamento');
 P.hp=P.hpMax;P.dead=false;
 go('title');menuPick();
 check(INV.resume?.arg.phase===4,'resumo da retomada');saveFrame('retomar',INV.canvas);
 pressed.skip=true;step();check(G.menu&&G.name==='title'&&!G.paused,'sair sem iniciar');
 menuPick();pressed.atk=true;step();await frames(31);check(G.name==='yard'&&G.scene.phase===4&&G.prog.vow===3.2,'voltar ao duelo');
 const initial=G.t;held.guard=true;loseFocus();step();check(G.paused&&G.t===initial&&!held.guard,'troca de aba');
 check(G.menu.rest&&G.menu.items.map(it=>it.t).join('|')==='CONFIGURAÇÕES|COLEÇÃO|BOLSA','três opções da pausa');
 menuPick();check(G.menu.title==='CONFIGURAÇÕES','ajustes da pausa');
 pressed.skip=true;step();check(G.menu.rest,'ajustes → pausa');
 G.menu.sel=1;menuPick();check(G.menu.title==='COLEÇÃO','coleção');
 pressed.skip=true;step();check(G.menu.rest,'coleção → pausa');
 G.menu.sel=2;menuPick();check(INV.on&&G.paused,'atalho da bolsa');
 pressed.skip=true;step();check(!INV.on&&G.menu.rest&&G.t===initial,'bolsa → pausa sem retomar o combate');
 pressed.skip=true;step();check(!G.menu&&!G.paused,'retomar com Esc');await frames(2);
 reset();devA();level(28);devGo('a3route',{skip:1});await frames(20);
 tutBox('LEITURA',['Leia a <b>mensagem inteira</b>.',['GUARDA','Protege.']]);
 const rain=G.scene.t,hp=P.hp;await frames(866);check(G.paused&&G.scene.t===rain&&P.hp===hp&&G.menu.text[0].x==='Leia a mensagem inteira.','chuva pausada');
 menuPick();await frames(3);check(!G.paused&&G.scene.t>rain,'fechar tutorial');
 reset();devA();level(28);devGo('a3zaman',{stage:1});await frames(150,true);
 const z=G.scene;check(z.wave===1&&z.order+z.queue===12,'primeira onda');
 z.en=[];z.knives=[];z.wave2();await frames(195,true);
 check(z.wave===2&&G.ck.arg.stage===2,'segunda onda salva');
 start(readCampaign());await frames(58);
 check(z.wave===2&&z.stage===2&&z.order+z.queue===16&&z.fog>0,'retomada na falange');
 const ph=z.en.find(e=>e.k==='falange'),target=z.targets().find(t=>t.owner===ph);
 check(target,'alvo da falange');const mist=z.fog;
 target.hit(3,true);target.hit(3,true);check(z.mistLinks===1&&z.fog>mist,'prolongar névoa sem duplicar');
 render();saveFrame('falange',cv);
 const wave2=readCampaign();previewJourney(wave2);saveFrame('retomar2',INV.canvas);confirmJourney(true);
 await frames(120,true);P.hp=1;G.safeUntil=P.iframe=0;hurt(200,P.x,P.y,{force:true});
 check(P.dead&&Journey.retry(),'queda na praça');await frames(70);
 check(z.stage===2&&z.wave===2&&!P.dead,'sem repetir a praça');
 reset();devA();level(28);G.prog.ae.malikHP=108;
 devGo('a3malik');await frames(30);const m=G.scene.m;
 check(m.hp===108&&m.blockade===840&&G.bossBar().hp===840,'ferida de Malik');
 G.scene.hitM(14,true);check(m.hp===108&&m.blockade===826,'rompe bloqueio');
 saveCk('a3kaiser',{phase:1,complete:true});go('a3kaiser',{phase:1,complete:true});const end=localStorage.getItem(MORNING_SAVE);
 check(readCampaign().arg.complete,'final gravado');
 for(let i=0;i<5;i++){
  aeEnd2();G.menu.sel=i;menuPick();
  check(G.replay,'repetição isolada');
  saveCk('yard',{phase:3});check(localStorage.getItem(MORNING_SAVE)===end,'rever não regrava final');
  go('title')
 }
 check(!G.replay&&readCampaign().arg.complete,'retomada após replay');
 console.log('Aparos, retorno, tutorial, falange, fronteira e replays OK');
 reset();devB(5);level(15);devGo('c2canal');await frames(25);
 const canal=G.scene;
 for(const entry of canal.ints.filter(o=>o.key?.startsWith('canal'))){
  P.x=entry.x;P.y=entry.y;await entry.fn();const xp=G.prog.xp;await entry.fn();check(G.prog.xp===xp,'remessa única')
 }
 check(G.prog.lv>=20&&readCampaign().prog.lv>=20,'rota das remessas até o reator');
 reset();level(10);devGo('c2room',{id:'covil',at:[255,190]});await frames(480,true);
 const boss=G.scene,q=boss.q;
 check(!G.cut&&q&&!q.dead,'quimera no covil');
 q.st='move';q.resolve=0;q.stag=0;boss.hitQ(32,true);check(q.st==='stun','quebra da quimera');
 for(let i=0;i<4;i++)boss.hitQ(8,true);
 check(!q.stag,'sem recarregar durante atordoamento');
 await frames(62);boss.hitQ(35,true);check(q.st!=='stun'&&q.resolve>0,'janela de recuperação');
 reset();devB(5);level(20);devGo('c2reactor',{phase:'B'});await frames(60,true);
 const rx=G.scene,J=rx.J;J.st='slamW';rx.hitJ(6,true,'lua');check(J.st==='stun','Lua quebra a preparação');
 J.st='sweepW';rx.hitJ(6,true,'corte');check(J.st==='stun','Corte quebra a varredura');
 console.log('Canal, Quimera e Julios OK');
 const prev=localStorage.getItem(MORNING_SAVE);
 location.search='?treino=jornada';go('title');
 const expected=['corridor','yard','yard','c2room','c2canal','c2reactor','a3zaman','a3malik','a3kaiser'];
 for(const [index,name]of expected.entries()){
  G.menu.sel=index;menuPick();await frames(24);
  if(index===0){
   check(INV.on&&G.paused&&invEntries().length===5,'acesso direto à Bolsa');
   saveFrame('bolsa-demo',INV.canvas);closeInv()
  }
  check(G.name===name&&G.practice&&prev===localStorage.getItem(MORNING_SAVE),'treino '+name);
  render();go('title')
 }
 G.menu.sel=9;menuPick();
 check(!G.practice&&prev===localStorage.getItem(MORNING_SAVE)&&G.menu.titleScreen,'volta à campanha');
 console.log('Nove treinos isolados OK');
 process.exit(0)
 })().catch(e=>{console.error(e);process.exit(1)})
}
