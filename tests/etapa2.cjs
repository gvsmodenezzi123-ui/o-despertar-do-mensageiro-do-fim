// node tests/etapa2.cjs [desktop|phone|land]
// Ensaios controlados de ataques e de retomada. A luta só com comandos fica em arte.cjs.
if(typeof G==='undefined'){
 process.env.TEST_ETAPA2='1';require('./arte.cjs')
}else (async()=>{
 devBoot();
 const check=(ok,why)=>{if(!ok)throw Error(why+' · '+[G.name,G.scene.phase,G.cut,dlg.full,P.x,P.y])};
 const shot=name=>{render();saveFrame(name,cv)};
 const at=(x,y)=>{Object.assign(P,{x,y});camSnap(G.scene,x,y-20)};
 async function frames(n=1,auto=true,choice=0){
  while(n--){
   if(auto&&dlg.on){if(dlg.ch)dlg.ch.sel=choice;pressed.atk=true}
   step();await Promise.resolve()
  }
 }
 async function arrive(test,why,n=1800){
  while(n--){if(test())return;await frames()}
  check(false,why)
 }
 function fresh(){
  closeMenu();Journey.init();Object.assign(G.prog,{lv:4,xp:XPN[3],tut:true,haruExit:true});
  Object.assign(shibuya(),{openCity:true,metPair:true,helped2B:true,left2B:true});
  P.hpMax=P.hp=hpBase();P.weapon=true
 }
 const actions=()=>['atk','dash','pulse','guard'].filter(controlActive).join();
 const news=Rescaldo.bulletins({bairro:{power:31,leg:4},casos:{bus:4,boat:4,shelter:'inn'}});
 check(news.length===4&&['sirenes','Daigo','Hibiki','Mio'].every((name,i)=>news[i].includes(name)),'todos os boletins de Shibuya');
 fresh();c1Rescue('st1');c1Rescue('st2');shibuya().children=true;
 go('schoolLoop',{room:'patio_interno',from:'ala_b'});await frames(25);
 at(464,179);pressed.atk=true;await frames(3,false);
 check(dlg.ch?.opts[0]==='Voltar ao pátio'&&dlg.full.includes('Souta'),'aviso de resgate');
 pressed.atk=true;await frames(6);
 check(!G.cut&&readCampaign().name==='schoolLoop','manter resgates abertos');
 at(464,179);pressed.atk=true;await frames(3,false);
 check(dlg.ch&&dlg.full.startsWith('Falta Souta.'),'só Souta ficou para trás');
 await frames(6,true,1);await arrive(()=>G.name==='yard','confirmar ginásio');
 check(readCampaign().name==='yard'&&shibuya().saved.length===2,'gravar só após confirmar');
 for(const all of [true,false]){
  fresh();const s=shibuya();s.children=true;s.helped2B=all;
  c1Rescue('st1');c1Rescue('st3');if(all)c1Rescue('st2');
  go('epi',{back:true});await frames(30);
  const w=G.scene.witnesses;
  check(w.filter(a=>a.a).length===(all?3:2)&&!!G.scene.yui,'última chamada e Yui');
  check(w[1].label===(all?'Falar com Nao':'Examinar estojo de pincéis'),'colega ou objeto');
  const act=w[1].fn();await frames(20);await act;
  check(s.visited.includes('st2'),'pista registrada');
  const talk=G.scene.ints.find(a=>a.label==='Falar com Yui').fn();
  check(dlg.chunks.join(' ').includes(all?'esperou':'Mori voltou'),'responsável por Yui');
  await frames(32);await talk;check(s.yuiTalk,'ajuda com a bolsa')
 }
 fresh();saveCk('apt',{});
 const old=localStorage.getItem(MORNING_SAVE),search=location.search;
 check(old,'save de referência');
 location.search='?treino=janela';G.skipTraining=false;go('title');
 await arrive(()=>G.scene.flyover>=25,'entrada da luz');shot('janelas');
 await arrive(()=>G.scene.flyover>=61,'travessia');shot('passagem');
 check(G.scene.panGlass&&G.cut,'vidros em foco');
 await arrive(()=>G.scene.flyover>=115,'volta da luz');shot('claridade');
 await arrive(()=>G.scene.escape2B,'evacuação');
 go('title');location.search='?treino=etapa2';G.skipTraining=false;go('title');
 check(G.menu.items.length===8,'menu da etapa');
 pressed.down=true;await frames();check(G.menu.sel===(innerHeight>=innerWidth?1:2),'linha seguinte');
 pressed.right=true;await frames();check(G.menu.sel===(innerHeight>=innerWidth?2:3),'opção seguinte');
 G.menu.sel=5;menuPick();await frames(31);
 check(G.practice&&G.name==='yard'&&G.scene.phase===4,'duelo de treino');
 go('title');location.search=search;
 check(!G.practice&&localStorage.getItem(MORNING_SAVE)===old,'campanha independente');
 fresh();go('yard',{phase:4,retry:true,vn:4});await frames(38);
 D.cd=500;held.left=true;pressed.dash=true;await frames();held.left=false;
 const hp=P.hp;hurt(10,P.x+5,P.y);
 check(P.hp===hp&&G.stats.perfect===1&&P.riposte>0,'esquiva perfeita');
 hurt(10,P.x+5,P.y);check(G.stats.perfect===1,'uma resposta por esquiva');
 held.up=true;await arrive(()=>!G.slow&&!P.dashT,'fim da esquiva',46);held.up=false;
 check(P.dvy<0,'correção de rumo');pressed.atk=true;await frames(2);
 check(P.counter,'contra-ataque');shot('resposta');
 const sc=G.scene;sc.enraged=true;sc.comboTurn=1;D.hp=D.max*.43;D.cd=1;sc.hz=[];sc.opening=0;
 await arrive(()=>sc.rainUsed,'chuva de ouro',140);
 const drops=sc.hz.filter(h=>h.k==='scale'),marks=()=>drops.map(h=>[h.x,h.y].join()).join('/');
 check(drops.length===3&&new Set(drops.map(h=>h.tele)).size===3,'três avisos');
 const xy=marks(),time=drops[0].t;
 G.paused=true;await frames(12);G.paused=false;
 check(drops[0].t===time,'pausa na chuva');await frames(39);shot('chuva');
 at(510,300);await frames(28);
 check(marks()===xy,'marcas presas ao piso');
 await arrive(()=>sc.opening>0,'abertura na última queda',105);
 check(sc.rainUsed&&sc.openMax===63,'duração sem defesa');
 // Um desvio no impacto da última escama dá mais tempo para mirar a esfera.
 fresh();go('yard',{phase:4,retry:true,vn:4});await frames(36);D.cd=500;
 CombateMeiryo.rain(sc,125,251);at(255,251);
 await arrive(()=>sc.hz.some(h=>h.k==='scale'&&h.i===2&&h.t===122),'última escama');
 held.right=true;pressed.dash=true;await frames(3);held.right=false;
 check(sc.rainPerfect&&sc.openMax===101&&G.stats.perfect===1,'abertura por esquiva');
 await frames(32);
 fresh();go('yard',{phase:3,retry:true,vow:true});
 await arrive(()=>G.scene.voto,'começo do Voto');shot('voto');
 const ck=readCampaign();check(ck.arg.vow,'salvar o Voto');start(ck);
 await arrive(()=>G.scene.voto,'retomar o Voto');
 check(!stickActive()&&actions()==='atk,pulse','só as duas entradas do Voto');
 for(let n=0;n<1100&&G.scene.phase!==4;n++){
  const v=G.scene.voto;
  if(v&&!v.done&&!G.hitstop&&v.t+1===Math.round(v.per*.8))pressed[v.beat%2?'pulse':'atk']=true;
  await frames();if(G.scene.crk>.54&&G.scene.crk<.56)shot('garra');
  if(G.scene.surge&&G.t-G.scene.surge===23)shot('despertar')
 }
 check(G.scene.phase===4&&G.scene.vn===9&&readCampaign().arg.phase===4,'duelo após nove acertos');
 const ck4=readCampaign(),mark=ck4.arg.stage.rupture;
 check(mark&&mark[0]===G.scene.rupture.x,'origem da rachadura');
 start(ck4);await frames(30);check(G.scene.rupture.x===mark[0]&&G.scene.rupture.y===mark[1]&&P.x!==mark[0],'rachadura fixa ao retomar');
 const armFrames=new Set();
 for(const n of [0,1,2,3]){
  G.scene.strain=n;
  const img=charFrame('hakkai','s','reach',0,vOf(P));
  armFrames.add(img.toBuffer('image/png').toString('base64'));saveFrame('braco-'+n,img)
 }
 check(armFrames.size===4,'marcas nos braços de Shin');
 G.scene.strain=0;D.hp=1;P.ten=100;pressed.pulse=true;
 await arrive(()=>G.scene.shatter,'queda do Executor');await frames(17);shot('fim');
 await arrive(()=>G.name==='epi','ruínas');await arrive(()=>G.scene.vista,'panorama após o duelo');await frames(65);shot('ponte');
 held.right=true;await arrive(()=>G.scene.free,'levantar');
 held.right=false;await frames(210);
 check(actions()==='atk'&&stickActive(),'controles nas ruínas');
 check(G.scene.yui,'Yui nas ruínas');at(188,255);await frames(3);pressed.atk=true;await frames(175);
 check(shibuya().yuiTalk&&readCampaign().prog.shibuya.yuiTalk,'salvar Yui');
 const last=readCampaign();start(last);await frames(35);
 check(!G.cut&&G.scene.free&&P.necro&&G.scene.yui&&shibuya().yuiTalk&&Math.abs(P.x-188)<10,'retomar a busca');
 shot('reencontro');at(306,224);await frames(3);pressed.atk=true;await frames(45,true,1);
 check(!G.cut&&G.scene.free&&!G.scene.depart,'ficar em Meiryo');
 pressed.atk=true;await arrive(()=>G.scene.depart&&!G.cut&&!G.scene.free,'ouvir Lúcios');
 const h=G.scene.haru;at(h.x+16,h.y);
 await arrive(()=>!G.cut&&shibuya().farewell,'despedida');
 const ep=G.scene;
 // Verifica o quadro de contato e solta o comando um quadro antes de
 // confirmar. A próxima tentativa precisa começar do zero.
 for(const [dx,dy] of [[0,-34.5],[0,34.5],[-34.5,0],[34.5,0],[23.21,25.67]]){
  at(h.x+dx,h.y+dy);await frames(2,false);
  check(actions()==='atk'&&WP?.progress===0&&h.pose==='acolher','pedido de Ação');
  held.atk=true;await frames(141,false);
  const hand=handPoint(P),side=dx<0?-1:1;
  check(ep.touchK===141&&WP.progress>.98&&h.pose==='repouso'&&P.pose==='toque9','contato antes da fala');
  check(dist(hand.x,hand.y,h.x+side*5,h.y-20)<2&&!P.moving&&P.flip!==h.flip,'mão no rosto '+dx+' '+dy);
  held.atk=false;await frames(2,false);
  check(!ep.approach&&!ep.touchK&&!G.cut&&WP.progress===0&&!P.pose,'soltar durante a ação')
 }
 at(h.x+23.21,h.y+25.67);held.atk=true;
 await arrive(()=>dlg.on&&dlg.full.includes('rosto dela'),'narração depois do toque');
 check(h.pose==='repouso'&&P.pose==='toque9'&&!G.hud,'toque em quadro e sem HUD');
 await arrive(()=>G.scene.fenda?.hold,'abertura da fenda');held.atk=false;
 const f=G.scene.fenda,epi=G.scene;
 await frames(12);const width=f.width;
 G.paused=true;await frames(20);G.paused=false;
 check(width===f.width&&width>0&&width<1,'pausa na abertura');
 await arrive(()=>f.width===1,'bordas firmes');shot('fenda');
 check(epi.lu.x<Fenda.x&&epi.ji.x>Fenda.x&&!epi.lu.flip&&epi.ji.flip,'posição dos dois lados');
 await arrive(()=>f.actor===epi.lu,'primeira travessia');shot('lucios-fenda');
 await arrive(()=>epi.noBack,'Hakkai recebe o controle');
 check(epi.lu.hidden&&!epi.ji.hidden&&!P.hidden&&!P.goal,'ordem da travessia');
 check(!actions()&&stickActive(),'somente direção na caminhada final');
 const x0=P.x,y0=P.y;
 await frames(81);check(P.x===x0&&P.y===y0&&!G.cut,'não cruzar sozinho');
 held.right=true;await arrive(()=>G.cut,'chamado de Haru');held.right=false;
 await arrive(()=>!G.cut&&!epi.noBack,'escolher o último passo');
 await frames(150);
 check(!G.cut&&G.name==='epi'&&!P.hidden&&f.width===1,'fenda exige proximidade');
 held.right=true;await arrive(()=>G.cut,'limiar da fenda');held.right=false;
 await arrive(()=>f.actor===P,'segunda travessia');shot('shin-fenda');
 check(epi.lu.hidden&&!epi.ji.hidden,'Jinichi aguarda Hakkai');
 await arrive(()=>f.actor===epi.ji,'última travessia');shot('jinichi-fenda');
 check(P.hidden&&f.width===1,'fechamento prematuro');
 await arrive(()=>!epi.fenda,'fechamento da passagem');
 await arrive(()=>G.name==='c2room','entrada no capítulo 2',2400);
 check(G.prog.c1done&&readCampaign().prog.c1done,'salvar o encerramento');
 const slot=localStorage.getItem(MORNING_SAVE),ck2=G.ck;
 location.search='?treino=fenda';G.skipTraining=false;go('title');
 await arrive(()=>G.scene.noBack,'atalho direto');
 check(G.practice&&!P.hidden&&!P.goal&&G.scene.lu.hidden,'treino/reentrada');
 held.right=true;await arrive(()=>G.name==='title','fim do treino',3200);held.right=false;
 check(!G.practice&&G.ck===ck2&&localStorage.getItem(MORNING_SAVE)===slot,'treino alterou a campanha');
 for(const [i,name] of ['campus','classroom','schoolLoop','yard','yard','epi','epi'].entries()){
  location.search='?treino=etapa3';G.skipTraining=false;go('title');
  check(G.menu.items.length===8,'atalhos');G.menu.sel=i;menuPick();
  check(G.practice&&G.name===name,'treino '+i);
  if(i===0){
   await arrive(()=>G.scene.paper,'lançamento do avião');
   check(!G.scene.paper.ready&&QTE.a==='PREPARE-SE','aviso de lançamento');
   await frames(11);pressed.atk=true;await frames(2);check(!G.scene.paper.hit,'muito cedo');
   await arrive(()=>G.scene.paper?.ready,'aeroplano');
   check(QTE.a.includes('PEGUE O AVIÃO')&&actions()==='atk'&&!stickActive(),'aviso no instante da recepção');
   pressed.atk=true;await frames();
   await arrive(()=>dlg.ch,'promessa');await frames(130,true,1);
   const s=shibuya();check(s.bilhete.pegou&&s.bilhete.plano==='pao'&&Promessa.kuroEco(s).includes('pão'),'segunda promessa')
  }
  if(i===5){
   await arrive(()=>G.scene.vista&&CINE.t>60,'vista do rio');shot('cinzas');
   check(Rescaldo.radio(shibuya()).includes('sirenes'),'sirenes do bairro');
   await arrive(()=>dlg.on&&dlg.full.includes('mesa da janela'),'mesa vazia');shot('mesa')
  }
  go('title');check(!G.practice&&localStorage.getItem(MORNING_SAVE)===slot,'treino sobrescreveu campanha')
 }
 location.search=search;
 console.log(process.argv[2],'OK · janela, esquiva, chuva, Voto, desfecho, retomada, fenda e transição');
 process.exit(0)
})().catch(e=>{console.error(e);process.exit(1)})
