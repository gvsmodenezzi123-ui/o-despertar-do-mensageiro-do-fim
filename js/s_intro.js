/* =====================================================================
   s_intro.js — base das cenas, título, prólogo e
   apartamento
   ===================================================================== */
const SCN={};
const CKS=['corridor','yard','epi','c2cave','c2room','c2chain','belt'];
function go(name,arg){
 if(typeof document!=='undefined')document.title='O Despertar do Mensageiro do Fim'+(/^(belt|c2)/.test(name)?' — Capítulo 2':name.startsWith('a3')?' — Aetheria':'');
 Transicao.enter(name,arg);
 if(G.name==='c2room'&&G.scene?.wild&&(name!=='c2room'||arg?.id!==G.scene.id))TerrenoPsico.release(G.scene.R);
 if(G.name==='corridor')A.stop('tinnitus');
 if(G.name==='a3estein'&&name!=='a3estein'&&P?.id==='estein')G.scene.leave();
 setZone(name,arg);
 if(G.scene?.ep)G.scene.ep.length=0;
 if(G.name==='schoolLoop'&&G.scene?.room==='patio_interno'&&!G.scene.en.length){const tr=G.prog.training;if(tr&&!tr.until)tr.until=G.t+900}
 for(const id of ['toast','toast2','bcard'])$(id)?.classList.remove('on');
 clearTimeout(toastT);
 for(const pool of [ENP,EPP,HZP])pool.reset();
 pending.clear();KP.length=KX.length=0;G.safeUntil=G.t+24;
 if(P){P.goal=null;P.guardAge=P.riposte=P.parryCd=P.strain=0;P.skillCd=0;if(P.kTemp&&!P.katanaLock)P.katana=false;P.kTemp=0;P.shv=null;P.guard=false;P.stepWindow=P.turnFlash=P.follow=0;P.strikeFx=null}
 waiters=[];$('ban').classList.remove('on');G.bossBar=null;if(P){P.buffT=0;P.awakeMul=1}G.climax=false;G.tenLabel=null;G.climaxBar=null;WP=null;ZM.z=ZM.tz=1;ZM.vig=ZM.tvig=0;ZM.follow=null;closeDlg();CINE=null;G.cine=false;clearFx();G.cut=false;G.hitstop=0;G.slow=0;G.flash=null;closeMenu();G.paused=false;G.tapAdvance=false;hint('');obj('');qte(null);G.hud=false;G.boss=false;G.npcBar=null;G.status='';
 if(CKS.includes(name)&&name!=='corridor'&&!(arg&&arg.noCk))saveCk(name,arg);
 const close=cityView(name)||name==='belt'||name==='c2cave'||!!G.prog?.shibuya?.openCity&&(
  (name==='campus'&&(!arg?.period||arg.period==='day'))||name==='school'||name==='classroom'||name==='room'&&ROOMS[arg?.id]?.from==='school');
 const changeView=!!G.closeView!==close;G.closeView=close;
 G.name=name;G.scene=SCN[name];if(changeView){releaseControls();layout(false)}G.scene.nextStrike=0;MUS.scene(name);cam.x=cam.y=0;G.scene.enter(arg||{});if(G.name!==name)return;
 // A sala define suas dimensões em enter. Recalcular aqui também cobre
 // duas salas consecutivas de tamanhos diferentes usando o mesmo tipo de câmera.
 layout();autoSolids(G.scene);
 if(P&&Manha.active()&&arg?.ret?.face){
  const d=arg.ret;setFacing(P,d.face==='s'?(d.flip?-1:1):0,d.face==='u'?-1:d.face==='d'?1:0)
 }
 if(P&&arg?.side){
  const s=arg.side;setFacing(P,s==='w'?-1:s==='e'?1:0,s==='n'?-1:s==='s'?1:0)
 }
 if(['school','campus','classroom'].includes(name)&&G.prog?.shibuya?.openCity)Moradores.school(G.scene,name);
 Manha.enter(name,arg);Incendio.bind(name,arg||{});
 MeiryoVida.enter(name,G.scene,arg||{});
 if(Manha.active()||G.scene.crise||name==='belt'||name==='yard')Passos.settle(G.scene)
}
// A base ocupa a projeção do móvel no chão. A copa de uma árvore, a
// luminária e o tampo de uma carteira têm larguras bem diferentes.
function autoSolids(sc){
 if(!sc?.props)return;
 sc.solids??=[];
 for(const p of sc.props){
  if(!p?.img||p.px==null||p.noSolid||p.hidden||p._sol&&sc.solids.includes(p._sol))continue;
  const {width:w,height:h}=p.img;if(w<6||h<6)continue;
  const desk=PROP.desk?.includes(p.img),post=p.img===PROP.lamp||p.img===PROP.pole;
  const table=p.img===SR.p?.table||p.img===SR.p?.tdesk;
  const width=post?6:desk?w-2:table?w-4:Math.max(6,Math.round(w*(w>40?.78:.7)));
  const depth=post?8:desk?14:table?16:Math.max(4,Math.min(10,Math.round(h*.2)));
  const s={x:Math.round(p.px+(w-width)/2),y:Math.round(p.y-depth),w:width,h:depth,auto:1};
  p._sol=s;sc.solids.push(s)
 }
}
/* Y-sorting: tudo que tem pé no chão entra na lista ordenada pela base. behind(): o jogador está atrás e encoberto -> fica translúcido. */
/* qualquer personagem visível atrás do objeto o deixa translúcido (não só o Hakkai) */
function behind1(a,x,y,w,h,base){return a&&!a.hidden&&a.y<base-1&&a.x+9>x&&a.x-9<x+w&&a.y>y+4&&a.y-44<y+h}
function behind(x,y,w,h,base){if(behind1(P,x,y,w,h,base))return true;const L=G.scene&&G.scene.actors;if(L)for(let i=0;i<L.length;i++){const a=L[i];if(a!==P&&!a.exitJump&&behind1(a,x,y,w,h,base))return true}return false}
function propObj(img,x,y,o={}){return{img,px:x,py:y,y:o.base!=null?o.base:y+img.height,flip:o.flip,hidden:false,noSolid:!!o.noSolid,draw(){if(this.hidden)return;const fa=o.noFade?1:behind1(P,this.px,this.py,img.width,img.height,this.y)?.21:behind(this.px,this.py,img.width,img.height,this.y)?.48:1;ctx.globalAlpha=fa;SCENERY.shade(this);this._d();ctx.globalAlpha=1},_d(){const image=SCENERY.object(this.img);if(this.flip){ctx.save();ctx.translate(Math.round(this.px+img.width),Math.round(this.py));ctx.scale(-1,1);ctx.drawImage(image,0,0);ctx.restore()}else ctx.drawImage(image,Math.round(this.px),Math.round(this.py))}}}
function updInts(sc){if(G.cut||dlg.on||G.cine||G.menu)return;if(!sc.ints){hint(sc.baseHint||'');return}let best=null,bd=1e9;for(const it of sc.ints){if(it.off)continue;const ix=it.a?it.a.x:it.x,iy=it.a?it.a.y:it.y,d=dist(P.x,P.y,ix,iy);if(d<it.r&&d<bd){bd=d;best=it}}
 // Não cancele um golpe para tentar uma interação que exige a sala livre.
 if(best&&sc.crise&&sc.combat&&!best.exit&&Incendio.near(sc)){sc.near=null;hint('Afaste as criaturas para interagir');return}
 hint(best?(TOUCH?'AÇÃO':'Z')+' ▸ '+best.label:(sc.baseHint||''));sc.near=best;
 if(best&&inp.p('atk')){inp.eat('atk');if(sc.crise){P.atkT=0;P.chg=0;P.combo=0}hint('');(async()=>{G.cut=true;P.moving=false;sc.saving=/fonte|salvar|poço/i.test(best.label);
 const entrance=sc.ints;try{await best.fn()}finally{sc.saving=false;if(G.scene===sc&&!best.keep&&(!Manha.active()||entrance===sc.ints)){G.cut=false;Manha.save();if(sc.crise)Incendio.save();if(G.name==='epi'&&sc.free)sc.remember()}}})()}}
/* Y-sort com culling antes da ordenação: aceita várias listas (sem concat), descarta o que está fora da câmera,
   ordena por inserção num buffer reaproveitado (a ordem quase não muda de um quadro para o outro) */
const SD=[];function sdVis(o,x0,x1,y0,y1){if(o.exitJump)return !o.exitJump.done;if(o.img&&o.px!=null)return o.px+o.img.width>x0&&o.px<x1&&o.py+o.img.height>y0&&o.py<y1;if(o.id!=null||o.k!=null||o.hp!=null){const m=o.cw||0;return o.x+m>x0&&o.x-m<x1&&o.y>y0&&o.y-140<y1}return true}
function sdCmp(a,b){return a.y-b.y||(a.x||a.px||0)-(b.x||b.px||0)}
function sortDraw(){const x0=cam.x-48,x1=cam.x+VIEW.w+48,y0=cam.y-24,y1=cam.y+VIEW.h+24;let n=0;
 for(let i=0;i<arguments.length;i++){const L=arguments[i];if(!L)continue;if(Array.isArray(L)){for(let j=0;j<L.length;j++){const o=L[j];if(o&&!o.hide&&sdVis(o,x0,x1,y0,y1))SD[n++]=o}}else if(!L.hide&&sdVis(L,x0,x1,y0,y1))SD[n++]=L}
 for(let i=1;i<n;i++){const o=SD[i];let j=i-1;while(j>=0&&sdCmp(SD[j],o)>0){SD[j+1]=SD[j];j--}SD[j+1]=o}
 for(let i=0;i<n;i++){const o=SD[i];SD[i]=null;o.draw?o.draw():drawActor(o)}G.drawn=n}
function inner(c,fn,t){const g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.imageSmoothingEnabled=false;g.clearRect(0,0,c.width,c.height);const m=ctx;ctx=g;try{fn(t,c.width,c.height)}catch(e){console.error(e)}ctx=m}

/* ---------------- TÍTULO ---------------- */
const ALTG={O:{w:5,r:['01110','10001','10001','10001','01110']},D:{w:5,r:['11110','10001','10001','10001','11110']}};
function bigText(s,sc,R,glowC){const gl=ch=>ALTG[ch]?[ALTG[ch],null]:glyph(ch);let w=12;for(const ch of s)w+=(gl(ch)[0].w+1)*sc;w-=sc;const h=5*sc+16,pb=new PB(w,h),m=new MK(w,h);let x=6;for(const ch of s){const[g,mk]=gl(ch);for(let r=0;r<5;r++)for(let c=0;c<g.r[r].length;c++)if(g.r[r][c]==='1')m.rect(x+c*sc,9+r*sc,sc,sc);if(mk)for(const[mx,my]of mk)m.rect(x+mx*sc,9+my*sc,sc,sc);x+=(g.w+1)*sc}
 paint(pb,m,R,{deep:true});if(glowC)m.each((x,y)=>{if(y>9+sc*3&&(x+y)%2)pb.set(x,y,mixc(pb.get(x,y),PK(glowC),.35))});outline(pb,.2);
 const o2=pb.d.slice();for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x;if(!(o2[i]>>>24)&&((o2[i-1]>>>24)||(o2[i+1]>>>24)||(o2[i-w]>>>24)||(o2[i+w]>>>24)))pb.d[i]=PK('#1a0828')}return pb.canvas()}
// A arena usa inventário e progresso próprios. Não envia checkpoints para a campanha.
function trainExecutor(phase){
 G.practice={col:G.col,prog:G.prog,stats:G.stats,buff:G.buff};
 const prog=newProg();Object.assign(prog,{tut:true,haruExit:true,lv:4,xp:XPN[3]});
 start({name:'yard',weapon:true,prog,arg:phase===5?{phase:3,rescue:true}:{phase,vn:5}})
}
SCN.title={enter(){
 G.replay=false;if(G.practice){Object.assign(G,G.practice);G.practice=null}
 A.stopAll();MUS.play('title');G.cut=true;const ck=readCampaign();this.ck=ck;
 const training=!G.skipTraining&&new URLSearchParams(location.search).get('treino');
 if(['psico','galerias','mata','furnas','ecos','quimera','belt','cacada','corrente'].includes(training))return BeltWorld.practice(training);
 if(['etapa3','amigos','cinzas','portao','etapa2','dragao','despertar','desfecho','janela','fenda'].includes(training)){
  G.skipTraining=true;
  const launch=where=>{
   G.practice={col:G.col,prog:G.prog,stats:G.stats,buff:G.buff};
   Journey.init();Object.assign(G.prog,{tut:true,haruExit:true,lv:4,xp:XPN[3]});
   const s=shibuya();Object.assign(s,{openCity:true,metPair:true,learned:true,demo:true});
   P.hp=P.hpMax=hpBase();P.weapon=true;P.ten=45;
   if(where==='amigos'){
    P.weapon=false;P.ten=0;G.prog.lv=1;G.prog.xp=10;P.hp=P.hpMax=hpBase();
    Object.assign(s,{metPair:false,home:{uni:true,phone:true,reply:'silent'},hour:3});
    Campus.goTo('lobby',Campus.south);return
   }
   s.bilhete={pegou:true,plano:'mesa'};
   if(where==='portao'){
    Object.assign(s,{pipe:true,helped2B:true,left2B:true,children:true});c1Rescue('st1');c1Rescue('st2');
    go('schoolLoop',{room:'patio_interno',from:'ala_b'});return
   }
   if(where==='janela'){
    P.weapon=false;P.ten=0;go('classroom',{ruptura:true,windowTest:true});return
   }
   if(where==='desfecho'||where==='fenda'||where==='cinzas'){
    Object.assign(s,{helped2B:true,drill:true,children:true,roof:'dream',circuit:'lamp'});
    c1Rescue('st1');c1Rescue('st2');if(where==='cinzas')s.bairro={power:31,leg:4};
    go('epi',{fenda:where==='fenda',panorama:where==='cinzas'});return
   }
   if(where==='corredor'){
    G.prog.haruExit=false;P.weapon=false;go('corridor',{});return
   }
   go('yard',where==='despertar'?{phase:3,vow:true,retry:true}:where==='defesa'?{phase:3,retry:true}:
    where==='duelo'?{phase:4,retry:true,vn:5}:{phase:2})
  };
  if(training==='etapa3'){
   Rescaldo.prepare();
   const scenes=[['O BILHETE DE KURO','amigos'],['A QUEDA DE SHIBUYA','janela'],['A ÚLTIMA BUSCA','portao'],['O EXECUTOR','dragao'],['VOTO E DESPERTAR','despertar'],['CIDADE EM CINZAS','cinzas'],['A DESPEDIDA','desfecho']];
   openMenu({title:'SHIBUYA',sub:'CAPÍTULO 1 · TREINOS SEM SALVAR',training:true,back:true,
    items:[...scenes.map(([t,id])=>({t,fn:()=>launch(id)})),{t:'VOLTAR AO TÍTULO',fn:()=>go('title')}]});
   return
  }
  if(training!=='etapa2')return launch(training);
  openMenu({title:'MEIRYO',sub:'TREINO · NÍVEL 4 · SEM SALVAR',training:true,back:true,items:[
   {t:'JANELAS DA 2-B',fn:()=>launch('janela')},
   {t:'LUTA NO CORREDOR',fn:()=>launch('corredor')},
   {t:'DRAGÃO · LUTA COMPLETA',fn:()=>launch('dragao')},
   {t:'DEFESA DA BARREIRA',fn:()=>launch('defesa')},
   {t:'VOTO E DESPERTAR',fn:()=>launch('despertar')},
   {t:'DUELO DESPERTO',fn:()=>launch('duelo')},
   {t:'DESFECHO EM MEIRYO',fn:()=>launch('desfecho')},
   {t:'VOLTAR AO TÍTULO',fn:()=>go('title')}
  ]});return
 }
 if(training==='meiryo'||training==='impacto'){
   G.skipTraining=true;G.practice={col:G.col,prog:G.prog,stats:G.stats,buff:G.buff};
   Journey.init();G.prog.tut=true;
   const s=shibuya();Object.assign(s,{openCity:true,learned:true,home:{uni:true,phone:true},hour:3});
   if(training==='meiryo')Campus.goTo('lobby',Campus.south);
   else{G.prog.lv=2;G.prog.xp=95;s.metPair=true;go('classroom',{ruptura:true})}
   return
  }
  if(training==='manha'){
  G.skipTraining=true;G.practice={col:G.col,prog:G.prog,stats:G.stats,buff:G.buff};
  Journey.init();go('apt',{retry:true});return
 }
 if(training==='cidade'||training==='mapa'){Cidade.start(training==='mapa');return}
 if(['jornada','mundo','bolsa'].includes(training)){journeyPractice(training);return}
 if(!G.skipTraining&&new URLSearchParams(location.search).get('treino')==='ruptura'){
  openMenu({title:'MEIRYO EM CHAMAS',sub:'CAPÍTULO 1 · TESTE SEM SALVAR',items:[
   {t:'O APAGÃO NA 2-B',fn:()=>Queda.train(false)},
   {t:'DIRETO AO CORREDOR',fn:()=>Queda.train(true)},
   {t:'JOGO COMPLETO',fn:()=>{G.skipTraining=true;go('title')}}],
   help:TOUCH?'':'Z Golpe · X Esquiva · C Pulso · Shift Guarda'});
  return
 }
  if(!G.skipTraining&&new URLSearchParams(location.search).get('treino')==='executor'){
   openMenu({title:'O EXECUTOR',sub:'TREINO · NÍVEL 4 · SEM SALVAR',items:[
    {t:'ESCOLTA DE HARU',fn:()=>trainExecutor(2)},
    {t:'DEFESA DA BARREIRA',fn:()=>trainExecutor(3)},
    {t:'RESGATE E VOTO',fn:()=>trainExecutor(5)},
    {t:'DUELO DESPERTO',fn:()=>trainExecutor(4)},
    {t:'JOGO COMPLETO',fn:()=>{G.skipTraining=true;go('title')}}],
    help:TOUCH?'':'Z Golpe · X Esquiva · C Pulso · Shift Guarda'});
   return
  }
 Limiar.title(ck)
 },
 update(){},
 draw(){viewBegin();grad(VIEW.w,VIEW.h,'#191430','#0a0816')}
};

SCN.prologue={
 enter(){Limiar.begin(this)},
 update(){Limiar.tick(this)},
 draw(){}
};

/* ---------------- APARTAMENTO, 06:20 ---------------- */
function apartmentLayout(){this.mapW=APT.W;this.mapH=APT.H;this.bounds={x:8,y:72,w:404,h:236};
  this.solids=[{x:6,y:0,w:224,h:72},{x:246,y:0,w:168,h:72},{x:230,y:0,w:16,h:122},{x:6,y:166,w:144,h:62},{x:186,y:166,w:228,h:62},{x:300,y:166,w:16,h:82},{x:300,y:290,w:16,h:30},
   {x:8,y:74,w:50,h:76},{x:60,y:84,w:22,h:12},{x:116,y:72,w:66,h:16},{x:142,y:96,w:16,h:8},{x:188,y:72,w:38,h:10},{x:266,y:72,w:28,h:14},{x:306,y:74,w:20,h:12},{x:352,y:72,w:60,h:40},{x:84,y:226,w:26,h:8},{x:140,y:266,w:48,h:16},{x:380,y:264,w:32,h:12},{x:238,y:220,w:36,h:12}];
  this.props=[propObj(ENV.nstand,60,72),propObj(P2.shelf,88,40),propObj(ENV.desk,116,58),propObj(ENV.dlamp,166,44,{base:89}),propObj(ENV.chair,140,82),propObj(ENV.wardrobe,188,14),propObj(ENV.bag,214,98),
   propObj(P2.sink,266,52),propObj(P2.toilet,306,58),propObj(P2.tub,352,66),propObj(P2.counter,8,188),propObj(P2.fridge,84,180),propObj(P2.altar,238,184),propObj(P2.ktable,140,256),propObj(ENV.cushion,124,272,{base:276}),propObj(ENV.cushion,190,272,{base:276}),propObj(P2.shoes,380,250),propObj(ENV.basket,268,92)];
}
SCN.apt={enter(a){resetPlayerFlags();apartmentLayout.call(this);
  const s=shibuya();this.st=s.home||(s.home={});if(a.uni)this.st.uni=this.st.phone=true;
  this.started=false;this.near=null;this.baseHint='';this.echo=null;
  this.inBed=!a.retry;this.wakeT=0;this.tie=null;this.tieBad=!!this.st.tieBad;this.fridgeOpen=0;
  P.id=this.st.uni?'hakkai':'hakkai_pj';
  this.actors=[P];P.x=a.retry?70:64;P.y=a.retry?160:160;P.face='d';
  const S=this.st;
  this.ints=[{x:71,y:100,r:18,label:S.phone?'Abrir o mapa':'Pegar o celular',fn:()=>this.usePhone()},{x:207,y:88,r:22,label:'Guarda-roupa',fn:()=>this.dress()},
   {x:100,y:88,r:16,label:'Estante',fn:()=>this.shelf()},{x:149,y:108,r:18,label:'Janela',fn:()=>narr('Neblina lá fora. O prédio em frente sumiu. Só dá pra ver o letreiro da estação.')},
   {x:280,y:92,r:18,label:'Espelho',fn:()=>this.mirror()},{x:382,y:118,r:22,label:'Banheira',fn:()=>narr('A água de ontem, fria. Esqueceu de novo.')},
   {x:97,y:240,r:18,label:'Geladeira',fn:()=>this.fridge()},{x:44,y:240,r:22,label:'Pia',fn:()=>narr('Uma tigela, um copo, um par de hashis. Louça para uma pessoa só.')},
   {x:164,y:254,r:26,label:'Mesa',fn:()=>this.bills()},{x:256,y:240,r:20,label:'Altar dos tios',fn:()=>this.altar()},{x:368,y:238,r:22,label:'Sair',fn:()=>this.door(),keep:true}];
  G.fade=1;camSnap(this,P.x,P.y);MUS.stop();A.loop('wind');if(a.retry){fadeTo(0,30);this.setObj()}else this.intro(a.skipIntro)},
 setObj(){const S=this.st;obj(!S.phone?'Pegue o celular ao lado da cama':!S.uni?'Vista o uniforme no guarda-roupa':'Saia pela porta da sala')},
 eyelids(){
  const t=this.wakeT,w=VIEW.w,h=VIEW.h;
  if(t>=96)return;
  const ramp=(a,b)=>{const k=clamp((t-a)/(b-a),0,1);return k*k*(3-2*k)};
  if(RM){ctx.fillStyle='rgba(4,3,14,'+(1-ramp(0,72))+')';ctx.fillRect(0,0,w,h);return}
  // Primeira fresta, reflexo de fechar, depois acomodação à luz.
  const open=.42*ramp(0,25)-.42*ramp(28,37)+1.65*ramp(40,92);
  ctx.fillStyle='rgba(255,226,192,'+(.21*open*(1-ramp(52,92)))+')';ctx.fillRect(0,0,w,h);
  for(let x=0;x<w;x++){
   const u=2*x/w-1,mid=h*(.49+.046*u*u-.015*u);
   const gap=h*(open-.51*u*u*(1-ramp(52,89)));
   const top=Math.round(mid-.62*gap),bottom=Math.round(mid+.38*gap);
   ctx.fillStyle='#060512';
   if(bottom<=top){ctx.fillRect(x,0,1,h);continue}
   ctx.fillRect(x,0,1,Math.max(0,top));ctx.fillRect(x,bottom,1,Math.max(0,h-bottom));
   for(let k=0;k<3;k++){
    ctx.fillStyle=['#100c24ac','#21193364','#3628422b'][k];
    ctx.fillRect(x,top+3*k,1,3);ctx.fillRect(x,bottom-2*k-2,1,2)
   }
  }
 },
 async intro(skip){
  G.cut=true;G.fade=0;
  if(!skip){
   if(!RM)await zoomTo(2,68,104,12,.4);
   await wait(96,()=>{
    const t=++this.wakeT;
    if(t===22||t===46){Contos.knock();this.echo={x:32,y:82,t:G.t}}
    if(t===70)sfx.phone()
   });
   await say('hakkai','— Tio…?','pain')
  }else{this.wakeT=96;sfx.phone()}
  // Sentado no colchão, os pés ainda não estão no piso. Tanto ao pular
  // quanto ao assistir ao conto, só iniciar a caminhada após a descida.
  this.inBed=false;P.x=47;P.y=121;P.z=4;P.face='s';P.flip=false;P.pose='slump';await wait(24);
  P.pose='lean';const camera=zoomReset(16);let t=0;
  await wait(16,()=>{
   const u=++t/16,k=u*u*(3-2*u);
   P.x=lerp(47,67,k);P.y=lerp(121,128,k);P.z=4*(1-k)+(RM?0:3*Math.sin(Math.PI*u))
  });
  await camera;P.z=0;P.pose=null;Passos.settle(this);sfx.step();
  if(!RM)burst(P.x,P.y,5,['#d9dde6'],.6);
  await walkTo(P,73,137,1.2);P.face='u';MUS.play('apt');
  G.cut=false;this.setObj()},
 async usePhone(){await Manha.phone(this.st);this.setObj()},
 async shelf(){
  P.face='u';await narr('Atrás do livro de contos, duas marcas na parede. Bem na altura de uma criança.');
  cine((t,w,h)=>Fabula.knocks(ctx,w,h,t-23,true),{z:1,fade:10});await wait(23);
  for(let i=0;i<2;i++){
   P.pose='reach';Contos.knock();this.echo={x:98+i*5,y:63,t:G.t};
   await wait(9);P.pose=null;await wait(15)
  }
  await wait(5);await cineEnd(12);
  await say('hakkai','— Eu ainda lembro do ritmo.','half');gotPage(0)
 },
 async mirror(){
  P.face='u';P.pose='lean';await zoomTo(1.6,P.x,P.y-18,12,.2);
  if(!this.st.mirror){
   await say('hakkai','— ...');P.pose='reach';await wait(18);sfx.static();this.glitch=true;P.pose='idle';
   await wait(RM?30:19);this.glitch=false;this.st.mirror=true;P.pose='hurt';await wait(12);
   await say('hakkai','— Eu já tinha baixado a mão.','worry')
  }else await say('hakkai',this.st.tieBad?'— Dá pra esconder com o casaco.':'— Agora tá normal.','half');
  P.pose=null;await zoomReset(12)
 },
 async fridge(){const S=this.st;this.fridgeOpen=1;sfx.door();if(S.food){await narr('Mais nada. Só um pote de missô velho e uma garrafa de chá pela metade.');this.fridgeOpen=0;return}
  await narr('Quase vazia. Meio onigiri embrulhado no plástico.');S.food=true;P.hp=Math.min(P.hpMax,P.hp+5);await narr('O sal ficou nos dedos. Melhor do que ir de estômago vazio.');this.fridgeOpen=0},
 async bills(){await narr('No verso da conta de luz, uma receita na letra da tia. “Duas xícaras de arroz pra nós três.”')},
 async altar(){const S=this.st;P.face='u';P.pose='lean';await zoomTo(1.65,256,218,18,.32);
  if(!G.col.mem.includes(0)){await narr('Duas tabuletas. Entre elas, o marcador de páginas do tio.');await say('hakkai','— Tia, sonhei com aquela história de novo.','worry')}
  if(!S.inc){const c=await choose(['Acender o incenso','Só olhar'],'O altar.');if(c===0){S.inc=true;P.pose='reach';sfx.blip();await wait(40)}}
  await say('hakkai','— Tô indo.','half');gotMem(0);P.pose=null;await zoomReset(14)},
 async dress(){const S=this.st;if(S.uni){await narr('O resto das roupas, dobradas de qualquer jeito.');return}if(!S.phone){await narr('Primeiro, o celular.');return}
  sfx.door();P.face='u';P.pose='reach';await wait(13);await Manha.uniform();
  P.id='hakkai';P.face='d';P.pose='guard';const st={x:0,n:0,res:[]};await zoomTo(1.45,P.x,P.y-18,14,.26);
  await say('hakkai','— Cruza, passa por baixo e puxa. Igual o tio fazia.');
  this.tie=st;
  for(let i=0;i<3;i++){
   qte((TOUCH?'AÇÃO':'Z')+' NO VERDE', ['1/3   CRUZAR','2/3   PASSAR','3/3   PUXAR'][i]);
   let d=1,hit=null;await new Promise(r=>waiters.push({c:()=>{st.x+=d*.022*(1+i*.3);if(st.x>1){st.x=1;d=-1}if(st.x<0){st.x=0;d=1}if(inp.p('atk')){inp.eat('atk');hit=Math.abs(st.x-.5)<.1}return hit!==null},r}));P.pose=hit?'raise':'lean';st.res.push(hit);st.n++;hit?sfx.ok():sfx.hurt();await wait(14)}
  qte(null);this.tie=null;P.pose=null;await zoomReset(12);const good=st.res.filter(Boolean).length;this.tieBad=good<2;S.tieBad=G.tieBad=this.tieBad;st.ok=!this.tieBad;await narr(this.tieBad?'Ficou torta. Ninguém ia reparar mesmo.':'Reta. Pelo menos isso deu certo hoje.');S.uni=true;this.setObj()},
 async door(){const S=this.st;if(!S.phone||!S.uni){await narr(!S.phone?'Ele tateou o bolso vazio. O celular ficou no quarto.':'De pijama? Nem pensar.');G.cut=false;return}
  sfx.door();await walkTo(P,368,232,1);P.face='u';if(RM)await fadeTo(1,12);else await wait(8);A.stop('wind');await Cidade.campaign()},
 update(){
  updPlayer(this);updActors(this);this.baseHint=Manha.prompt(this);updInts(this);
  camFollow(this,P.x,P.y-20,.1)
 },
 draw(){worldBegin();SCENERY.draw(ENV.apt,'apt');const S=this.st;
  ctx.globalCompositeOperation='lighter';ctx.fillStyle='rgba(180,200,255,.07)';ctx.beginPath();ctx.moveTo(121,50);ctx.lineTo(175,50);ctx.lineTo(214,160);ctx.lineTo(132,164);ctx.fill();ctx.globalCompositeOperation='source-over';
  for(let i=0;i<4;i++){ctx.globalAlpha=.5;ctx.fillStyle='#d8e0ec';ctx.fillRect(Math.round(122+((G.t*.1+i*13)%46)),12+i*9,9,2)}ctx.globalAlpha=1;
  ctx.drawImage(ENV.bed,8,74);if(this.inBed){{const f=charFrame('hakkai_pj','d','idle',0,G.cine?'p':'h');ctx.drawImage(f,Math.round(33-f.width/2),71+(RM?0:Math.round(Math.sin(G.t*.13))))}ctx.drawImage(ENV.blanket[0],10,100)}else ctx.drawImage(ENV.blanket[1],10,118);
  sortDraw(this.props.concat(this.inBed?[]:[P]));
  Manha.home(this);
  if(this.tie){
   const st=this.tie,x=Math.round(P.x)-36,y=Math.round(P.y)+10;
   for(let i=0;i<3;i++){
    const cx=x+26+i*10;
    ctx.fillStyle='#151029';ctx.fillRect(cx-1,y+9,8,5);
    ctx.fillStyle=i===st.n?'#ffe799':i>st.n?'#675076':st.res[i]?'#87ffcf':'#fc9178';ctx.fillRect(cx,y+10,6,3)
   }
   ctx.fillStyle='#0c0c21';ctx.fillRect(x-2,y-2,76,9);
   ctx.fillStyle='#505171';ctx.fillRect(x,y,72,5);ctx.fillStyle='#4bdfab';ctx.fillRect(x+29,y,14,5);
   ctx.fillStyle='#fffbe6';ctx.fillRect(x+Math.round(st.x*71),y-2,2,9)
  }
  if(S.inc)glow(256,211,22,'#ffb352',.5);
  if(S.inc&&!RM&&G.t%6===0)part({x:256+rnd(-1,1),y:212,vx:rnd(-.1,.1),vy:-.25,l:70,L:70,c:'#c8c4bc',s:1,g:0});
  drawPts();
  const L=[{x:148,y:40,r:130,a:.95,c:'#c8d8ff',ca:.12},{x:386,y:16,r:70,a:.7,c:'#e0e8ff',ca:.08},{x:160,y:150,r:60,a:.4},{x:70,y:76,r:S.phone?16:34,a:.8,c:'#7ab4ff',ca:S.phone?.05:.3},{x:P.x,y:P.y-20,r:46,a:.35},{x:160,y:270,r:90,a:.5},{x:368,y:200,r:50,a:.4}];
  if(S.inc)L.push({x:256,y:212,r:30,a:.7,c:'#ffb050',ca:.25});if(this.fridgeOpen)L.push({x:97,y:220,r:40,a:.9,c:'#e8f4ff',ca:.25});
  lighting('rgba(8,12,40,.52)',L)}};
