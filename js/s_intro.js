/* =====================================================================
   s_intro.js — base das cenas, título, prólogo (livro de contos) e
   apartamento
   ===================================================================== */
const SCN={};
const CKS=['corridor','yard','epi','c2cave','c2room','c2chain','belt'];
function go(name,arg){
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
 const close=cityView(name)||!!G.prog?.shibuya?.openCity&&(
  (name==='campus'&&(!arg?.period||arg.period==='day'))||name==='school'||name==='classroom'||name==='room'&&ROOMS[arg?.id]?.from==='school');
 const changeView=!!G.closeView!==close;G.closeView=close;
 G.name=name;G.scene=SCN[name];if(changeView){releaseControls();layout()}G.scene.nextStrike=0;MUS.scene(name);cam.x=cam.y=0;G.scene.enter(arg||{});if(G.name!==name)return;autoSolids(G.scene);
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
let LOGO=null;
function buildLogo(){const a=bigText('O DESPERTAR DO',2,RMP('#f4ecff','#c8b4f0','#8a6ac8','#3a2a6a')),b=bigText('MENSAGEIRO',4,RMP('#fff8c8','#f2c232','#b07a0e','#5a3a04'),'#b45cff'),c2=bigText('DO FIM',4,RMP('#fff8c8','#f2c232','#b07a0e','#5a3a04'),'#b45cff');
 const w=Math.max(a.width,b.width,c2.width),h=a.height+b.height+c2.height-14,[cv2,g]=mkC(w,h);g.drawImage(a,Math.round((w-a.width)/2),0);g.drawImage(b,Math.round((w-b.width)/2),a.height-6);g.drawImage(c2,Math.round((w-c2.width)/2),a.height+b.height-14);return cv2}
function drawLogo(cx,y,maxW,maxH){if(!LOGO)LOGO=buildLogo();const sc=Math.max(1,Math.floor(Math.min(maxW/LOGO.width,maxH/LOGO.height)));ctx.drawImage(LOGO,Math.round(cx-LOGO.width*sc/2),Math.round(y),LOGO.width*sc,LOGO.height*sc);return LOGO.height*sc}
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
  const items=[{t:'COMEÇAR',fn:()=>start()}];if(ck){items[0].fn=()=>openMenu({title:'NOVA JORNADA',sub:'O próximo ponto salvo substituirá seu progresso nesta versão.',items:[{t:'VOLTAR',fn:()=>go('title')},{t:'COMEÇAR',fn:()=>start()}]});items.unshift({t:'CONTINUAR · '+Journey.locationOf(ck).toUpperCase(),fn:()=>previewJourney(ck)})};items.push({t:'MEMÓRIAS E CÓDICE',fn:()=>{if(ck&&ck.prog)G.prog=Object.assign(newProg(),JSON.parse(JSON.stringify(ck.prog)));if(ck&&ck.col)G.col=ck.col;gallery(()=>go('title'))}});
  items.push({t:'EXPLORAR SHIBUYA',fn:Cidade.start});
  openMenu({titleScreen:true,items,help:TOUCH?'':'Mover: WASD/Setas · Golpe: Z · Esquiva: X · Pulso: C · Guarda: Shift · Pausa: Esc'})},
 update(){if(G.t%3===0)part({x:cam.x+rnd(0,VIEW.w),y:VIEW.h+2,vx:rnd(-.1,.2),vy:rnd(-.5,-.2),l:220,L:220,c:pick(['#6c6873','#8d8a94','#b45cff']),s:1,g:0})},
 draw(){viewBegin();const w=VIEW.w,h=VIEW.h,t=G.t;grad(w,h,'#1a1424','#3a2a2a');ctx.globalAlpha=.35;rift(w/2,h*.14,w*.9,.5+Math.sin(t*.02)*.1,'#ffd23a','#f2c230',false,7);ctx.globalAlpha=1;
  ctx.globalAlpha=.55;for(let x=-((t*.1)%900);x<w;x+=900)ctx.drawImage(SCENERY.bake(ENV.sky1,'sky1'),x,h*.62-140);ctx.globalAlpha=1;
  for(let x=-((t*.2)%1100);x<w;x+=1100){ctx.globalAlpha=.85;ctx.drawImage(SCENERY.bake(ENV.sky2,'sky2'),x,h*.78-150);ctx.globalAlpha=1}
  ctx.fillStyle='rgba(20,14,30,.55)';ctx.fillRect(0,0,w,h);fogLayer(t*.2,h*.5,.45);
  ctx.fillStyle='#120e18';ctx.fillRect(0,h*.7,w,h);SCENERY.overlook(w,h);const hx=Math.round(w/2),hy=Math.round(h*.72);{const f=charFrame('hakkai','u','idle',(t>>5)&1,'');ctx.drawImage(f,hx-f.width/2,hy-FY)}
  const p=(Math.sin(t*.06)+1)/2;ctx.globalCompositeOperation='lighter';glow(hx,hy-24,22+p*10,'#b45cff',.35+p*.25);ctx.globalCompositeOperation='source-over';
  fogLayer(-t*.35,h*.68,.5);drawPts();viewBegin();
  const lh=drawLogo(w/2,h*.07,w*.86,h*.3);text('CAPÍTULO 1  ·  A VIDA ANTES DO FIM',w/2,h*.07+lh+4,'#e5b8ff',1,'c')}};

/* ---------------- O LIVRO DE CONTOS ---------------- */
const NATIONS=[['NAÇÃO DEMONÍACA','#ff3b2f'],['NAÇÃO ANGELICAL','#fff3c4'],['NAÇÃO PSICOPOMBA','#a8a4b4'],['NAÇÃO AETHERIA','#f2c230'],['NAÇÃO HUMANA','#ff9f1a']];
let EMB=null;
function buildEmblems(){const mkE=(fn)=>propC(56,56,(pb,M)=>fn(pb,M));return[
 mkE((pb,M)=>{const h=M();h.poly([[18,20],[10,4],[22,16]]);h.poly([[38,20],[46,4],[34,16]]);paint(pb,h,RMP('#5a3a3a','#3a2020','#241010','#120606'));const b=M();b.ell(28,26,11,12);b.poly([[14,54],[18,34],[38,34],[42,54]]);paint(pb,b,RMP('#f0e8e8','#cfc4c4','#9a8a8a','#5a4a4a'));pb.set(24,25,PK('#ff3b2f'));pb.set(25,25,PK('#ff8a5a'));pb.set(31,25,PK('#ff3b2f'));pb.set(32,25,PK('#ff8a5a'));const f=M();for(let i=0;i<5;i++)f.poly([[8+i*9,54],[12+i*9,36-(i%2)*8],[16+i*9,54]]);paint(pb,f,RMP('#4a2a5a','#1c0c24','#100616','#06020a'))}),
 mkE((pb,M)=>{const w=M();w.poly([[26,30],[2,14],[6,30],[2,42],[24,38]]);w.poly([[30,30],[54,14],[50,30],[54,42],[32,38]]);paint(pb,w,RMP('#ffffff','#f0f0f8','#c8c8dc','#8a8aa4'));const b=M();b.ell(28,24,8,8);b.poly([[18,54],[22,32],[34,32],[38,54]]);paint(pb,b,RMP('#fffbe8','#f4ecc8','#cfc4a0','#8a8068'));const h=M();h.ell(28,10,10,3);const i2=M();i2.ell(28,10,7,1.6);h.sub(i2);fill(pb,h,PK('#fff3a8'))}),
 mkE((pb,M)=>{const c=M();c.poly([[28,4],[46,54],[10,54]]);c.ell(28,16,11,11);paint(pb,c,RMP('#6a6878','#3e3c4a','#26242e','#121018'));const f=M();f.ell(28,18,6,7);fill(pb,f,PK('#06040a'));pb.set(26,18,PK('#cfd6e4'));pb.set(30,18,PK('#cfd6e4'));const l=M();l.rect(40,30,6,9);paint(pb,l,RMP('#9fe8ff','#5ab4d8','#2a6a8a','#0e2a3a'));lineP(pb,43,22,43,30,PK('#3a3848'))}),
 mkE((pb,M)=>{const w=M();w.poly([[28,24],[4,6],[10,30],[24,34]]);w.poly([[28,24],[52,6],[46,30],[32,34]]);paint(pb,w,MEMB);const b=M();b.ell(28,30,8,14);b.ell(28,14,7,6);b.cap(28,42,40,52,4,1.5);paint(pb,b,GOLD,{tex:scaleTex(GOLD)});pb.set(25,13,PK('#3dff9c'));pb.set(31,13,PK('#3dff9c'));const hn=M();hn.poly([[23,10],[19,2],[26,8]]);hn.poly([[33,10],[37,2],[30,8]]);paint(pb,hn,IVORY)}),
 mkE((pb,M)=>{const b=M();b.ell(28,22,6,6);b.poly([[20,54],[22,30],[34,30],[36,54]]);paint(pb,b,RMP('#d8c8b8','#a8988a','#7a6a5e','#4a3e36'));const t=M();t.rect(38,24,3,20);paint(pb,t,RMP('#8a6a4a','#6a4a30','#4a301e','#2a1a0e'));const f=M();f.poly([[39.5,6],[44,22],[35,22]]);paint(pb,f,RMP('#fff6c8','#ffd23a','#ff9f1a','#c84a0a'))})]}
const PRO={
 void:(t,w,h)=>{grad(w,h,'#000','#06040c');const r=8+Math.sin(t*.04)*2;ctx.globalCompositeOperation='lighter';glow(w/2,h/2,r*5,'#c8b8ff',.35);glow(w/2,h/2,r*2,'#ffffff',.8);ctx.globalCompositeOperation='source-over';for(let i=0;i<3;i++){ctx.strokeStyle='#d8ccff';ctx.globalAlpha=.25;ctx.beginPath();ctx.arc(w/2,h/2,r*2+i*8+Math.sin(t*.03+i)*2,0,6.3);ctx.stroke()}ctx.globalAlpha=1},
 tear:(t,w,h)=>{PRO.void(t,w,h);const o=ease(Math.min(1,t/70));rift(w/2,h/2,h*.9*o,o,'#ffffff','#b9a7ff',true,3);if(o>.6){ctx.fillStyle='#2a3a6a';ctx.beginPath();ctx.arc(w/2,h/2,14*(o-.6)*2.5,0,6.3);ctx.fill();ctx.fillStyle='#2e8f5a';ctx.beginPath();ctx.arc(w/2-3,h/2-2,5*(o-.6)*2.5,0,6.3);ctx.fill()}},
 nations:(t,w,h)=>{grad(w,h,'#0a0a1a','#14102a');if(!EMB)EMB=buildEmblems();const sel=PRO.sel||0;EMB.forEach((e,i)=>{const a=-Math.PI/2+(i-sel)*Math.PI*2/5,on=i===sel,rx=w*.34,ry=h*.28,x=w/2+Math.cos(a)*rx*(on?0:1),y=h*.44+Math.sin(a)*ry*(on?0:1);ctx.globalAlpha=on?1:.3;if(on){ctx.globalCompositeOperation='lighter';glow(x,y,36,NATIONS[i][1],.4);ctx.globalCompositeOperation='source-over'}const s=on?.9:.42;ctx.drawImage(e,Math.round(x-28*s),Math.round(y-28*s),Math.round(56*s),Math.round(56*s));ctx.globalAlpha=1});text(NATIONS[sel][0],w/2,h*.84,NATIONS[sel][1],1,'c')},
 war:(t,w,h)=>{grad(w,h,'#1a0302','#6a1a06');ctx.globalCompositeOperation='lighter';glow(w/2,h*.75,w*.7,'#ff5a1a',.5);ctx.globalCompositeOperation='source-over';
  for(let i=0;i<3;i++){const x=((t*.5+i*80)%(w+80))-40,y=h*.16+i*9;ctx.save();ctx.translate(Math.round(x),Math.round(y));ctx.scale(.08,.08);ctx.drawImage(silhouette(DRG.body,'#1a0302'),-62,-46);const wi=silhouette(DRG.wings[(t>>3)&3],'#1a0302');ctx.drawImage(wi,-166,-90);ctx.scale(-1,1);ctx.drawImage(wi,-166,-90);ctx.restore()}
  for(let i=0;i<6;i++){const x=(i*47+t*.8)%w,y=h*.1+(i*13)%30;ctx.fillStyle=i%2?'#fff3c4':'#2a0a0a';ctx.fillRect(Math.round(x),Math.round(y),2,2)}
  ctx.fillStyle='#120201';ctx.beginPath();ctx.moveTo(0,h);for(let x=0;x<=w;x+=6){const y=h*.62-((x*37)%23)-((x*13)%11)*(x%24<12?1:0);ctx.lineTo(x,y)}ctx.lineTo(w,h);ctx.fill();
  for(let i=0;i<12;i++){const x=(i*29+7)%w,base=h*.66,ht=12+((i*17)%10)+Math.sin(t*.25+i)*3;for(const[c,sc]of[['#c8320a',1],['#ff8a1a',.7],['#fff2a8',.38]]){ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x-5*sc,base);ctx.quadraticCurveTo(x-6*sc,base-ht*sc*.6,x+Math.sin(t*.4+i)*3,base-ht*sc);ctx.quadraticCurveTo(x+6*sc,base-ht*sc*.5,x+5*sc,base);ctx.fill()}}
  ctx.fillStyle='#0a0101';ctx.fillRect(0,Math.round(h*.66),w,h);for(let i=0;i<4;i++)ctx.drawImage(silhouette(charFrame('ped'+i,'d','crouch',0,''),'#000000'),Math.round(w*.2+i*16),Math.round(h*.98-FY));vign(w,h,.5)},
 envy:(t,w,h)=>{grad(w,h,'#06040c','#1a1424');const cols=['#ff3b2f','#fff3c4','#cfd6e4','#3dff9c'];cols.forEach((c,i)=>{const x=w*(.15+i*.23),y=h*.2+Math.sin(t*.03+i)*2,o=Math.min(1,Math.max(0,(t-i*12)/20));ctx.globalAlpha=o;ctx.globalCompositeOperation='lighter';glow(x,y,12,c,.5);ctx.globalCompositeOperation='source-over';ctx.fillStyle=c;ctx.fillRect(Math.round(x-6),Math.round(y),4,2);ctx.fillRect(Math.round(x+3),Math.round(y),4,2);ctx.globalAlpha=1});
  const n=Math.min(60,8+(t>>1));for(let i=0;i<n;i++){const x=(i*37)%w,y=h*.62+((i*23)%Math.round(h*.34));ctx.fillStyle='#ff9f1a';ctx.globalAlpha=.25;ctx.fillRect(x,y-6,3,6);ctx.globalAlpha=1;ctx.fillStyle='#0a0608';ctx.fillRect(x,y-5,2,5);ctx.fillRect(x,y-7,2,2)}vign(w,h,.6)},
 fracture:(t,w,h)=>{grad(w,h,'#05040a','#0a0a18');const sep=ease(Math.min(1,t/90))*9;['#7d1a1a','#f4ecc8','#55535c','#c9952a','#3e6fb5'].forEach((c,i)=>{const y=h/2+(i-2)*(6+sep);ctx.save();ctx.beginPath();ctx.rect(0,y-3-sep*.25,w,6);ctx.clip();ctx.fillStyle=c;ctx.beginPath();ctx.arc(w/2+(i-2)*sep*.7,h/2,28,0,6.3);ctx.fill();ctx.restore()});ctx.strokeStyle='#ffffff';ctx.globalAlpha=t<20?1:.6;ctx.beginPath();ctx.moveTo(w/2-28,h/2-18);ctx.lineTo(w/2+2,h/2+2);ctx.lineTo(w/2+26,h/2-8);ctx.stroke();ctx.globalAlpha=1},
 earth:(t,w,h)=>{grad(w,h,'#020208','#0a1430');ctx.fillStyle='#1f4f9a';ctx.beginPath();ctx.arc(w/2,h/2,26,0,6.3);ctx.fill();ctx.fillStyle='#2e8f5a';ctx.beginPath();ctx.ellipse(w/2-7,h/2-5,10,7,0,0,6.3);ctx.fill();ctx.beginPath();ctx.ellipse(w/2+10,h/2+9,8,5,0,0,6.3);ctx.fill();ctx.fillStyle='rgba(255,255,255,.35)';ctx.fillRect(w/2-20,h/2-2,18,2);ctx.globalCompositeOperation='lighter';glow(w/2,h/2,40,'#7aa0ff',.3);ctx.globalCompositeOperation='source-over';for(let i=0;i<26;i++){ctx.fillStyle='#ffffff';ctx.globalAlpha=((i*7+t)%60)/60;ctx.fillRect((i*53)%w,(i*29)%h,1,1)}ctx.globalAlpha=1}};
/* o livro: as ilustrações são desenhadas numa folha dupla; virar a página é uma folha que gira */
const BOOK={pg:null,turn:0,closed:0,from:null,c:null};
function bookPanel(t,w,h){grad(w,h,'#140e0c','#060404');const bw=Math.min(w*.94,h*1.62),bh=Math.round(bw/1.62),bx=Math.round(w/2-bw/2),by=Math.round(h/2-bh/2)-2;
 const k=BOOK.closed;if(k>=1){drawCover(w/2,h/2,bh*.92);return}
 ctx.fillStyle='#2a1018';ctx.fillRect(bx-4,by-3,bw+8,bh+8);ctx.fillStyle='#4a1a28';ctx.fillRect(bx-3,by-2,bw+6,bh+5);
 const pw=bw-6,ph=bh-6;if(!BOOK.c||BOOK.c.width!==Math.round(pw)){BOOK.c=document.createElement('canvas');BOOK.c.width=Math.round(pw);BOOK.c.height=Math.round(ph)}
 if(BOOK.pg)inner(BOOK.c,BOOK.pg,BOOK.t);ctx.fillStyle='#e8dcc0';ctx.fillRect(bx,by,bw,bh);ctx.drawImage(BOOK.c,bx+3,by+3);SCENERY.folio(bx,by,bw,bh);
 ctx.fillStyle='rgba(232,210,170,.16)';ctx.fillRect(bx+3,by+3,pw,ph);ctx.strokeStyle='rgba(120,80,40,.6)';ctx.strokeRect(bx+2.5,by+2.5,pw+1,ph+1);
 const g=ctx.createLinearGradient(w/2-14,0,w/2+14,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.5,'rgba(20,8,4,.55)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(w/2-14,by,28,bh);
 if(BOOK.turn>0){const a=BOOK.turn,x0=w/2,half=bw/2,sx=Math.cos(a*Math.PI);ctx.fillStyle=sx>0?'#efe4c8':'#dccfae';const pwid=half*Math.abs(sx),left=sx>0?x0:x0-pwid;ctx.fillRect(Math.round(left),by,Math.round(pwid),bh);ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(Math.round(sx>0?left+pwid-2:left),by,2,bh)}
 if(k>0){ctx.fillStyle='#000';ctx.globalAlpha=k;ctx.fillRect(0,0,w,h);ctx.globalAlpha=1}
 vign(w,h,.5)}
function drawCover(cx,cy,ch,noText){const cw=ch*.72,x=Math.round(cx-cw/2),y=Math.round(cy-ch/2);ctx.fillStyle='#1a0a14';ctx.fillRect(x-2,y-2,cw+4,ch+4);const g=ctx.createLinearGradient(x,0,x+cw,0);g.addColorStop(0,'#3a1430');g.addColorStop(1,'#5a2048');ctx.fillStyle=g;ctx.fillRect(x,y,cw,ch);ctx.fillStyle='#c8a050';ctx.fillRect(x+4,y+4,cw-8,1);ctx.fillRect(x+4,y+ch-5,cw-8,1);ctx.fillRect(x+4,y+4,1,ch-8);ctx.fillRect(x+cw-5,y+4,1,ch-8);
 ctx.globalCompositeOperation='lighter';glow(cx,cy-ch*.1,ch*.3,'#b45cff',.25);ctx.globalCompositeOperation='source-over';for(let i=0;i<5;i++){const a=-Math.PI/2+i*Math.PI*2/5;ctx.fillStyle=NATIONS[i][1];ctx.fillRect(Math.round(cx+Math.cos(a)*ch*.14),Math.round(cy-ch*.1+Math.sin(a)*ch*.14),2,2)}if(!noText){text('CONTOS',cx,y+ch*.62,'#e8c870',1,'c');text('DE CHŪMON',cx,y+ch*.62+8,'#e8c870',1,'c')}}
SCN.prologue={enter(){this.ending=0;G.cut=true;MUS.play('sad');this.actors=[];this.mapW=W;this.mapH=H;BOOK.closed=0;BOOK.turn=0;BOOK.pg=null;this.run()},
 async page(fn,lines,each){if(BOOK.pg){for(let i=0;i<=24;i++){BOOK.turn=i/24;if(i===12){BOOK.pg=fn;BOOK.t=0}await wait(1)}BOOK.turn=0;sfx.menu()}else{BOOK.pg=fn;BOOK.t=0}
  for(let k=0;k<lines.length;k++){each&&each(k);await narr(lines[k])}},
 async run(){await Manha.story(this);this.end()},
 async end(){if(this.ending)return;this.ending=1;G.fade=0;closeDlg();waiters=[];for(let i=0;i<=20;i++){BOOK.closed=i/20;await wait(1)}sfx.door();BOOK.closed=1;
  CINE=null;G.cine=false;this.card=1;await wait(220);await fadeTo(1,40);this.card=0;go('apt',{})},
 update(){if(this.card)this.card++;if(inp.p('skip')&&!this.ending)this.end()},
 draw(){viewBegin();const w=VIEW.w,h=VIEW.h;ctx.fillStyle='#000';ctx.fillRect(0,0,w,h);if(!this.card)return;grad(w,h,'#0c0810','#000');drawCover(w/2,h/2,Math.min(h*.92,w*1.2),true);ctx.fillStyle='rgba(6,2,10,.58)';ctx.fillRect(0,0,w,h);
  if(!LOGO)LOGO=buildLogo();const lh=LOGO.height*Math.max(1,Math.floor(Math.min(w*.94/LOGO.width,h*.6/LOGO.height))),y0=Math.round(h/2-(lh+12)/2);
  ctx.globalAlpha=Math.min(1,this.card/40);drawLogo(w/2,y0,w*.94,h*.6);text('CAPÍTULO 1',w/2,y0+lh+4,'#e5b8ff',1,'c');ctx.globalAlpha=1;vign(w,h,.5)}};

/* ---------------- APARTAMENTO, 06:20 ---------------- */
function apartmentLayout(){this.mapW=APT.W;this.mapH=APT.H;this.bounds={x:8,y:72,w:404,h:236};
  this.solids=[{x:6,y:0,w:224,h:72},{x:246,y:0,w:168,h:72},{x:230,y:0,w:16,h:122},{x:6,y:166,w:144,h:62},{x:186,y:166,w:228,h:62},{x:300,y:166,w:16,h:82},{x:300,y:290,w:16,h:30},
   {x:8,y:74,w:50,h:76},{x:60,y:84,w:22,h:12},{x:116,y:72,w:66,h:16},{x:142,y:96,w:16,h:8},{x:188,y:72,w:38,h:10},{x:266,y:72,w:28,h:14},{x:306,y:74,w:20,h:12},{x:352,y:72,w:60,h:40},{x:84,y:226,w:26,h:8},{x:140,y:266,w:48,h:16},{x:380,y:264,w:32,h:12},{x:238,y:220,w:36,h:12}];
  this.props=[propObj(ENV.nstand,60,72),propObj(P2.shelf,88,40),propObj(ENV.desk,116,58),propObj(ENV.dlamp,166,44,{base:89}),propObj(ENV.chair,140,82),propObj(ENV.wardrobe,188,14),propObj(ENV.bag,214,98),
   propObj(P2.sink,266,52),propObj(P2.toilet,306,58),propObj(P2.tub,352,66),propObj(P2.counter,8,188),propObj(P2.fridge,84,180),propObj(P2.altar,238,184),propObj(P2.ktable,140,256),propObj(ENV.cushion,124,272,{base:276}),propObj(ENV.cushion,190,272,{base:276}),propObj(P2.shoes,380,250),propObj(ENV.basket,268,92)];
}
SCN.apt={enter(a){resetPlayerFlags();apartmentLayout.call(this);
  const s=shibuya();this.st=s.home||(s.home={});if(a.uni)this.st.uni=this.st.phone=true;
  this.inBed=!a.retry;this.wakeT=0;this.tie=null;this.tieBad=!!this.st.tieBad;this.fridgeOpen=0;
  P.id=this.st.uni?'hakkai':'hakkai_pj';
  this.actors=[P];P.x=a.retry?70:64;P.y=a.retry?160:160;P.face='d';
  const S=this.st;
  this.ints=[{x:71,y:100,r:18,label:S.phone?'Abrir o mapa':'Pegar o celular',fn:()=>this.usePhone()},{x:207,y:88,r:22,label:'Guarda-roupa',fn:()=>this.dress()},
   {x:100,y:88,r:16,label:'Estante',fn:()=>this.shelf()},{x:149,y:108,r:18,label:'Janela',fn:()=>narr('Neblina lá fora. O prédio em frente sumiu. Só dá pra ver o letreiro da estação.')},
   {x:280,y:92,r:18,label:'Espelho',fn:()=>this.mirror()},{x:382,y:118,r:22,label:'Banheira',fn:()=>narr('A água de ontem, fria. Esqueceu de novo.')},
   {x:97,y:240,r:18,label:'Geladeira',fn:()=>this.fridge()},{x:44,y:240,r:22,label:'Pia',fn:()=>narr('Uma tigela, um copo, um par de hashis. Louça para uma pessoa só.')},
   {x:164,y:254,r:26,label:'Mesa',fn:()=>this.bills()},{x:256,y:240,r:20,label:'Altar dos tios',fn:()=>this.altar()},{x:368,y:238,r:22,label:'Sair',fn:()=>this.door(),keep:true}];
  G.fade=1;camSnap(this,P.x,P.y);MUS.stop();A.loop('wind');if(a.retry){fadeTo(0,30);this.setObj()}else this.intro()},
 setObj(){const S=this.st;obj(!S.phone?'Pegue o celular na mesa de cabeceira':!S.uni?'Vista o uniforme — guarda-roupa':'Saia pela porta da entrada')},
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
 async intro(){G.cut=true;await banner('TÓQUIO, SHIBUYA — 06:20 DA MANHÃ',140);
  for(let i=0;i<3;i++){sfx.crack();await wait(28+i*4)}
  if(!RM)await zoomTo(2,68,104,14,.42);
  sfx.boom();G.fade=0;
  await wait(96,()=>this.wakeT++);
  await wait(18);sfx.phone();
  await say('hakkai','— De novo...','pain');
  this.inBed=false;P.x=47;P.y=121;P.face='s';P.pose='slump';await wait(24);
  P.pose='lean';await zoomReset(12);burst(49,126,6,['#d9dde6'],.7);sfx.step();
  P.pose=null;await walkTo(P,73,137,1.2);P.face='u';MUS.play('apt');
  G.cut=false;this.setObj();this.baseHint=TOUCH?'':'WASD / SETAS ▸ MOVER'},
 async usePhone(){await Manha.phone(this.st);this.setObj()},
 async shelf(){await narr('Um porta-retrato sem foto.');await narr('E o velho livro de contos de ninar.');gotPage(0)},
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
  this.tie=st;qte((TOUCH?'AÇÃO':'Z')+' ▸ NO VERDE');for(let i=0;i<3;i++){let d=1,hit=null;await new Promise(r=>waiters.push({c:()=>{st.x+=d*.022*(1+i*.3);if(st.x>1){st.x=1;d=-1}if(st.x<0){st.x=0;d=1}if(inp.p('atk')){inp.eat('atk');hit=Math.abs(st.x-.5)<.1}return hit!==null},r}));P.pose=hit?'raise':'lean';st.res.push(hit);st.n++;hit?sfx.ok():sfx.hurt();await wait(14)}
  qte(null);this.tie=null;P.pose=null;await zoomReset(12);const good=st.res.filter(Boolean).length;this.tieBad=good<2;S.tieBad=G.tieBad=this.tieBad;st.ok=!this.tieBad;await narr(this.tieBad?'Ficou torta. Ninguém ia reparar mesmo.':'Reta. Pelo menos isso deu certo hoje.');S.uni=true;this.setObj()},
 async door(){const S=this.st;if(!S.phone||!S.uni){await narr(!S.phone?'Ele tateou o bolso vazio. O celular ficou no quarto.':'De pijama? Nem pensar.');G.cut=false;return}
  sfx.door();await walkTo(P,368,232,1);P.face='u';await fadeTo(1,30);A.stop('wind');await Cidade.campaign()},
 update(){updPlayer(this);updActors(this);updInts(this);camFollow(this,P.x,P.y-20,.1)},
 draw(){worldBegin();SCENERY.draw(ENV.apt,'apt');const S=this.st;
  ctx.globalCompositeOperation='lighter';ctx.fillStyle='rgba(180,200,255,.07)';ctx.beginPath();ctx.moveTo(121,50);ctx.lineTo(175,50);ctx.lineTo(214,160);ctx.lineTo(132,164);ctx.fill();ctx.globalCompositeOperation='source-over';
  for(let i=0;i<4;i++){ctx.globalAlpha=.5;ctx.fillStyle='#d8e0ec';ctx.fillRect(Math.round(122+((G.t*.1+i*13)%46)),12+i*9,9,2)}ctx.globalAlpha=1;
  ctx.drawImage(ENV.bed,8,74);if(this.inBed){{const f=charFrame('hakkai_pj','d','idle',0,G.cine?'p':'h');ctx.drawImage(f,Math.round(33-f.width/2),71+(RM?0:Math.round(Math.sin(G.t*.13))))}ctx.drawImage(ENV.blanket[0],10,100)}else ctx.drawImage(ENV.blanket[1],10,118);
  sortDraw(this.props.concat(this.inBed?[]:[P]));
  Manha.home(this);
  if(this.tie){
   const st=this.tie,x=Math.round(P.x)-36,y=Math.round(P.y)+10;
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
