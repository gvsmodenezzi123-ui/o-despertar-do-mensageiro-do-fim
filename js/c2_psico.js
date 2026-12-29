/* =====================================================================
   c2_psico.js — CAPÍTULO 2, bloco 1: a caverna, a ilha e a quimera.
   Arte procedural da Nação Psicopomba (céu esmeralda que pulsa, chuva
   fantasma que evapora, ilhas com cidades góticas), Hakkai com bandagens
   rúnicas e a quimera. Cenas: abertura descendo do céu, caverna, ilha
   (penhasco, barranco, fuga, Condições, cratera, supressão do Fluxo).
   ===================================================================== */
const C2={W:900,H:360};
const LION=RMP('#f0c880','#c8924a','#8a5a28','#4a2c12'),MANE=RMP('#b05a2e','#7e3a1a','#52220e','#2a1006'),TALON=RMP('#f4d878','#c8a03a','#8a6a1c','#4a360a'),FEA=RMP('#b0a28a','#82765f','#564e40','#2c281f'),SNK=RMP('#5a5a6c','#30303e','#1a1a24','#0a0a10');
const BAND=RMP('#4a4258','#2c2636','#1a1622','#0c0a12');

/* ---------- texturas e cenários ---------- */
function c2Init(){packCh2();c2UseEnv();if(C2.env)return;c2InitOld();if(C2.envNew)c2ApplyEnv()}
function c2InitOld(){texInit();const r=prng(77);
 TX.cobble=pat(32,32,g=>{Rg(g,0,0,32,32,'#0c0a12');const q=prng(4);for(let y=0;y<32;y+=8)for(let x=-(y/8%2)*6;x<32;x+=12){const w=10+(q()*3|0);Rg(g,x+1,y+1,w-2,6,['#1e1b26','#221e2c','#1a1722'][q()*3|0]);Rg(g,x+1,y+1,w-2,1,'#2e2a3a');Rg(g,x+1,y+6,w-2,1,'#100e16')}});
 TX.rockP=pat(48,48,g=>{noiseFill(g,0,0,48,48,'#3a3546',9,61,.05);const q=prng(8);for(let i=0;i<7;i++){g.fillStyle='rgba(20,14,30,.35)';g.fillRect(q()*48|0,q()*48|0,1,4+q()*8|0)}});
 TX.ledge=pat(48,48,g=>{noiseFill(g,0,0,48,48,'#4a4458',8,62,.04);const q=prng(9);for(let i=0;i<5;i++){g.fillStyle='rgba(120,200,170,.08)';g.fillRect(q()*48|0,q()*48|0,6,1)}});
 TX.dirt=pat(32,32,g=>{noiseFill(g,0,0,32,32,'#3a2e2a',10,63,.06);const q=prng(10);for(let i=0;i<10;i++){g.fillStyle='rgba(0,0,0,.25)';g.fillRect(q()*32|0,q()*32|0,3,1)}});
 TX.grassP=pat(32,32,g=>{noiseFill(g,0,0,32,32,'#1c3430',8,64,.05);const q=prng(11);for(let i=0;i<14;i++){g.fillStyle=['#24423c','#2a3a48','#33284a'][q()*3|0];g.fillRect(q()*32|0,q()*32|0,1,2)}});
 const[c,g]=mkC(C2.W,C2.H);
 /* parede de montanha ao norte, topo recortado (acima dela, o céu aparece) */
 g.fillStyle=g.createPattern(TX.rockP,'repeat');g.beginPath();g.moveTo(0,18);for(let x=0;x<=C2.W;x+=12)g.lineTo(x,8+Math.sin(x*.05)*6+r()*8);g.lineTo(C2.W,76);g.lineTo(0,76);g.fill();
 for(let x=0;x<C2.W;x+=7){const h=10+r()*40;g.fillStyle='rgba(16,10,24,.35)';g.fillRect(x,28+r()*20,1,h)}
 Rg(g,0,70,C2.W,6,'#241f2e');
 /* mirante dos mentores, à esquerda: borda mais clara */
 g.fillStyle=g.createPattern(TX.ledge,'repeat');g.fillRect(16,40,150,20);Rg(g,16,58,150,3,'#1a1622');Rg(g,16,40,150,1,'#6a6480');
 /* boca da caverna e a fenda da quimera */
 {const cx=625;const gr=g.createLinearGradient(0,20,0,74);gr.addColorStop(0,'#0a0810');gr.addColorStop(1,'#000');g.fillStyle=gr;g.beginPath();g.moveTo(cx-26,74);g.quadraticCurveTo(cx-28,24,cx,22);g.quadraticCurveTo(cx+28,24,cx+26,74);g.fill();Rg(g,cx-28,72,56,3,'#1a1622')}
 {const cx=840;g.fillStyle='#030206';g.beginPath();g.moveTo(cx-12,76);g.lineTo(cx-6,14);g.lineTo(cx+2,8);g.lineTo(cx+8,20);g.lineTo(cx+14,76);g.fill()}
 /* platô (saída da caverna) */
 g.fillStyle=g.createPattern(TX.ledge,'repeat');g.fillRect(470,76,430,56);Rg(g,470,130,430,3,'#2a2436');
 /* morro rochoso a oeste do platô, entre a parede e o campo */
 g.fillStyle=g.createPattern(TX.rockP,'repeat');g.beginPath();g.moveTo(0,76);g.lineTo(470,76);g.lineTo(500,132);g.lineTo(480,206);g.lineTo(0,206);g.fill();for(let i=0;i<90;i++){g.fillStyle=['#24423c','#2a3a48','#3a2a4a'][i%3];g.fillRect(r()*470|0,90+r()*110|0,2,2)}
 /* barranco de terra solta */
 g.fillStyle=g.createPattern(TX.dirt,'repeat');g.beginPath();g.moveTo(500,132);g.lineTo(730,132);g.lineTo(760,206);g.lineTo(480,206);g.fill();for(let i=0;i<60;i++){g.fillStyle='rgba(90,70,60,.5)';const x=500+r()*240,y=136+r()*66;g.fillRect(x,y,4,1)}
 g.fillStyle=g.createPattern(TX.rockP,'repeat');g.beginPath();g.moveTo(730,132);g.lineTo(900,132);g.lineTo(900,206);g.lineTo(760,206);g.fill();
 /* campo baixo */
 g.fillStyle=g.createPattern(TX.grassP,'repeat');g.fillRect(0,204,C2.W,130);Rg(g,0,204,C2.W,2,'#0e1816');
 /* trilha de paralelepípedos negros, ondulando para oeste */
 g.fillStyle=g.createPattern(TX.cobble,'repeat');g.beginPath();g.moveTo(0,240);for(let x=0;x<=C2.W;x+=20)g.lineTo(x,238+Math.sin(x*.012)*10);for(let x=C2.W;x>=0;x-=20)g.lineTo(x,282+Math.sin(x*.012+.6)*8);g.fill();
 g.strokeStyle='#2e2a3a';g.lineWidth=1;g.beginPath();for(let x=0;x<=C2.W;x+=20)g.lineTo(x,238+Math.sin(x*.012)*10);g.stroke();
 /* borda sul: a ilha termina num lábio de pedra; abaixo, o vazio (transparente → céu) */
 g.fillStyle='#2a2436';g.beginPath();g.moveTo(0,332);for(let x=0;x<=C2.W;x+=10)g.lineTo(x,330+r()*6);g.lineTo(C2.W,346);for(let x=C2.W;x>=0;x-=8)g.lineTo(x,344+r()*10);g.fill();Rg(g,0,330,C2.W,1,'#4a4458');
 C2.env=c;
 /* caverna */
 {const W=460,H=260,[cc,cg]=mkC(W,H);cg.fillStyle=cg.createPattern(TX.rockP,'repeat');cg.fillRect(0,0,W,H);cg.fillStyle=cg.createPattern(TX.dirt,'repeat');cg.beginPath();cg.ellipse(220,160,200,88,0,0,7);cg.fill();
  for(let i=0;i<40;i++){cg.fillStyle='rgba(0,0,0,.25)';cg.beginPath();cg.ellipse(r()*W,r()*80,10+r()*20,6+r()*10,0,0,7);cg.fill()}
  cg.fillStyle='#2a2436';cg.beginPath();cg.ellipse(220,78,190,12,0,0,7);cg.fill();
  const og=cg.createLinearGradient(380,0,W,0);og.addColorStop(0,'rgba(80,200,150,0)');og.addColorStop(1,'rgba(120,240,180,.55)');cg.fillStyle=og;cg.fillRect(380,110,80,70);cg.fillStyle=cg.createPattern(TX.dirt,'repeat');cg.fillRect(400,118,60,54);
  cg.fillStyle='#3a2a2a';cg.beginPath();cg.ellipse(150,170,26,9,0,0,7);cg.fill();cg.fillStyle='#4a3a34';cg.fillRect(130,166,40,2);
  for(const[x,y]of[[120,190],[270,200],[300,130]]){cg.fillStyle='rgba(90,10,14,.45)';cg.beginPath();cg.ellipse(x,y,5,2,0,0,7);cg.fill()}
  C2.cave=cc;C2.caveW=W;C2.caveH=H}
 /* ilhas distantes com as cinco cidades (Psico, colossal, no centro) */
 {const W=1500,H=170,[fc,fg]=mkC(W,H);const isl=(x,y,w,h,spires,big)=>{fg.fillStyle='#173a32';fg.beginPath();fg.moveTo(x,y);fg.lineTo(x+w,y);fg.lineTo(x+w*.62,y+h);fg.lineTo(x+w*.5,y+h*1.25);fg.lineTo(x+w*.38,y+h);fg.closePath();fg.fill();fg.fillStyle='#0f2a26';fg.fillRect(x,y-2,w,3);
   const q=prng(x|0);for(let i=0;i<spires;i++){const sx=x+6+q()*(w-12),sh=(big?40:14)+q()*(big?70:26);fg.fillStyle='#10241f';fg.fillRect(sx-2,y-sh,4+q()*4,sh);fg.beginPath();fg.moveTo(sx-3,y-sh);fg.lineTo(sx+1,y-sh-8-q()*10);fg.lineTo(sx+6,y-sh);fg.fill();if(q()<.7){fg.fillStyle='rgba(255,210,120,.8)';fg.fillRect(sx,y-sh*.6,1,1)}}};
  isl(60,120,110,24,7);isl(300,96,140,30,9);isl(600,70,300,50,26,true);isl(980,104,150,30,10);isl(1250,128,120,22,6);C2.far=fc}
 /* árvore de vidro e pilar de rocha */
 C2.tree=[0,1].map(k=>propC(26,44,(pb,M)=>{const q=prng(20+k);for(let i=0;i<5;i++){const m=M(),x=13+(q()-.5)*12,top=4+q()*12;m.poly([[x-3,42],[x,top],[x+3,42]]);paint(pb,m,RMP('#e8fff8','#9ae8d8','#4aa8a0','#1a5a5a'))}const b=M();b.ell(13,40,8,3);paint(pb,b,RMP('#6a8a88','#3a5a58','#24403e','#102220'))}));
 C2.pillar=propC(30,70,(pb,M)=>{const m=M();m.poly([[6,68],[4,20],[9,6],[19,2],[26,14],[25,68]]);paint(pb,m,RMP('#6a6480','#4a4458','#2e2a3a','#16131c'),{deep:true});for(let y=10;y<64;y+=9)lineP(pb,8,y,22,y+2,PK('#2e2a3a'))});
 C2.chimera={};C2.rock=propC(24,18,(pb,M)=>{const m=M();m.poly([[2,16],[4,6],[10,2],[18,4],[22,12],[20,16]]);paint(pb,m,RMP('#6a6480','#4a4458','#2e2a3a','#16131c'),{deep:true})})}

/* ---------- Hakkai com bandagens (variante 'b'; 'B' = runas acesas) ---------- */
{const prev=vOf;vOf=function(a){const s=prev(a);if(a===P&&P.band)return s+(P.band==='hot'||((G.t>>4)&1)?'bB':'b');return s}}

/* ---------- céu da Nação Psicopomba (tela) e chuva fantasma ---------- */
const RAIN=[],MIST=[];
/* faixas do degradê do céu: 24 níveis de pulso pré-renderizados por altura de tela */
const SKYC={};function skyStrip(h,pi){const k=h*32+pi;let c=SKYC[k];if(!c){const p=pi/23,[cc,g]=mkC(1,h),gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#04201a');gr.addColorStop(.55,'rgb('+(14+p*8|0)+','+(74+p*14|0)+','+(56+p*8|0)+')');gr.addColorStop(1,'rgb('+(60+p*14|0)+','+(170+p*20|0)+','+(120+p*12|0)+')');g.fillStyle=gr;g.fillRect(0,0,1,h);c=SKYC[k]=cc}return c}
function c2Sky(w,h,t){const p=.5+.5*Math.sin(t*.025);ctx.drawImage(skyStrip(h,Math.round(p*23)),0,0,w,h);
 ctx.globalCompositeOperation='lighter';glow(w*.5,h*.55,w*.6,'#2aff9a',.06+p*.06);ctx.globalCompositeOperation='source-over';
 if(C2.cloudsHi){const c=C2.cloudsHi,o=((cam.x*.08+t*.08)%c.width+c.width)%c.width,y=Math.round(h*.1-cam.y*.05);ctx.globalAlpha=.55;for(let x=-o;x<w;x+=c.width)ctx.drawImage(c,Math.round(x),y);ctx.globalAlpha=1}
 else for(let i=0;i<6;i++){const x=((i*260-cam.x*.08-t*.08)%1560+1560)%1560-260,y=h*.12+((i*37)%5)*14-cam.y*.05;ctx.globalAlpha=.32;ctx.fillStyle='#4a1a5a';ctx.beginPath();ctx.ellipse(x,y,120,26,0,0,7);ctx.fill();ctx.globalAlpha=1}
 if(C2.clouds){const c=C2.clouds;for(let L=0;L<2;L++){const k=L?.5:.25,o=((cam.x*k+t*(L?.22:.12))%c.width+c.width)%c.width,y=Math.round(h-c.height*(L?.62:.9)-cam.y*k*.3+(L?26:0));ctx.globalAlpha=L?.9:.6;for(let x=-o;x<w;x+=c.width)ctx.drawImage(c,Math.round(x),y);ctx.fillStyle=L?'#d8f8e4':'#9ad8b4';if(y+c.height<h)ctx.fillRect(0,y+c.height,w,h-y-c.height)}ctx.globalAlpha=1}}
const RAINP=[],MISTP=[];
function c2Rain(w,h){if(RAIN.length<(70*QUAL[QL].rain|0))for(let i=0;i<3;i++){const d=RAINP.pop()||{x:0,y:0,vy:0,die:0};d.x=Math.random()*(w+60)-30;d.y=-10;d.vy=3+Math.random()*2;d.die=h*(.3+Math.random()*.6);RAIN.push(d)}
 ctx.strokeStyle='rgba(196,120,255,.5)';ctx.lineWidth=1;ctx.beginPath();for(let i=RAIN.length;i--;){const d=RAIN[i];d.y+=d.vy;d.x-=d.vy*.25;if(d.y>d.die){if(MIST.length<60){const m=MISTP.pop()||{x:0,y:0,t:0};m.x=d.x;m.y=d.y;m.t=0;MIST.push(m)}const l=RAIN.pop();if(l!==d)RAIN[i]=l;RAINP.push(d);continue}ctx.moveTo(d.x,d.y);ctx.lineTo(d.x+1,d.y-4)}ctx.stroke();
 for(let i=MIST.length;i--;){const m=MIST[i];m.t++;ctx.globalAlpha=.35*(1-m.t/24);ctx.fillStyle='#b48aff';ctx.fillRect(Math.round(m.x-m.t*.2),Math.round(m.y-m.t*.15),Math.round(1+m.t*.4),1);if(m.t>24){const l=MIST.pop();if(l!==m)MIST[i]=l;MISTP.push(m)}}ctx.globalAlpha=1}
/* vultos transparentes deslizando pelo ar */
function c2Ghosts(list){for(const g of list){g.x+=g.vx;g.ph+=.03;if(g.x>C2.W+30)g.x=-30;if(g.x<-30)g.x=C2.W+30;const y=g.y+Math.sin(g.ph)*4;ctx.globalAlpha=.12+.08*Math.sin(g.ph*1.3);ctx.fillStyle='#d8fff0';ctx.beginPath();ctx.ellipse(g.x,y-14,4,5,0,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(g.x-5,y-9);ctx.lineTo(g.x+5,y-9);ctx.lineTo(g.x+2+Math.sin(g.ph*3)*2,y+6);ctx.lineTo(g.x-3,y+4);ctx.fill();ctx.globalAlpha=1}}

/* fogueira de chamas negras com luz branca */
function blackFire(x,y,t){for(let i=0;i<5;i++){const f=Math.sin(t*.3+i*1.7)*3,hh=12+((i*7)%5)+f;ctx.fillStyle=i%2?'#05030a':'#120a1c';ctx.beginPath();ctx.moveTo(x-8+i*4,y);ctx.lineTo(x-6+i*4+Math.sin(t*.2+i)*2,y-hh);ctx.lineTo(x-3+i*4,y);ctx.fill()}ctx.fillStyle='#e8e8f0';ctx.fillRect(x-1,y-3,2,2);
 ctx.globalCompositeOperation='lighter';glow(x,y-6,26+Math.sin(t*.4)*3,'#ffffff',.35);ctx.globalCompositeOperation='source-over';if(t%5===0)part({x:x+rnd(-5,5),y:y-10,vx:rnd(-.1,.1),vy:-.5,l:24,L:24,c:'#0a0812',s:1,g:0})}

/* ---------- cena: CAVERNA ---------- */
SCN.c2cave={enter(a){c2Init();resetPlayerFlags();const sc=this;sc.mapW=C2.caveW;sc.mapH=C2.caveH;sc.bounds={x:40,y:96,w:380,h:120};sc.solids=[{x:176,y:136,w:30,h:10},{x:130,y:166,w:40,h:6}];sc.actors=[P];
  G.prog.c2=1;P.band=true;P.dirty=true;P.necro=false;P.eyesV=false;P.ten=0;P.risk=0;P.weapon=false;P.hpMax=hpBase();P.hp=Math.round(P.hpMax*.7);G.hud=true;
  P.x=160;P.y=176;P.face='s';camSnap(sc,P.x,P.y);MUS.state('psico');A.loop('wind');
  sc.ints=[{x:190,y:148,r:24,label:'Fogueira',fn:async()=>{await narr('Fogo negro. A luz branca machuca os olhos.')}},{x:150,y:172,r:18,label:'Saco de dormir',fn:async()=>{await narr('Alguém o deixou ali. E costurou as bandagens.')}}];
  if(a.retry){G.cut=false;obj('Saia da caverna');return}
  sc.intro()},
 async intro(){const sc=this;G.cut=true;P.lie=true;P.lieR=Math.PI/2;G.fade=1;await zoomTo(2,P.x,P.y-10,1,.6,'0,0,0');await fadeTo(0,24);
  await narr('Terra molhada. Sangue seco. Ozônio.');sfx.heart();
  hint(TOUCH?'USE O ANALÓGICO PARA LEVANTAR':'MOVA-SE PARA LEVANTAR');let mv=0;await until(()=>{if(inp.h('left')||inp.h('right')||inp.h('up')||inp.h('down'))mv++;return mv>14});hint('');
  sfx.hurt();shake(2,12,0,1);P.band='hot';await zoomTo(3,P.x,P.y-12,14,.7,'30,0,40');await narr('Os braços, enfaixados até os ombros.');await narr('As runas pulsavam como um coração.');
  await say('hakkai','— Mas que porra é essa...?','pain');P.band=true;P.lie=false;P.lieR=null;await zoomReset(16);G.cut=false;obj('Saia da caverna')},
 onDeath(){},
 update(){const sc=this;updPlayer(sc);updInts(sc);camFollow(sc,P.x,P.y-30,.1);
  if(!G.cut&&!sc.near&&inp.p('atk')){inp.eat('atk');P.band='hot';setTimeout(()=>{if(P.band==='hot')P.band=true},400);addWord('AS RUNAS APERTAM',P.x,P.y-52,'#e5b8ff');sfx.fizzle();shake(1,6)}
  if(!G.cut&&P.x>404){G.cut=true;(async()=>{await fadeTo(1,10);go('c2room',{id:'t1',fall:true})})()}},
 draw(){const sc=this;c2UseEnv();viewBegin();ctx.fillStyle='#000';ctx.fillRect(0,0,VIEW.w,VIEW.h);worldBegin();SCENERY.draw(C2.cave,'cave');
  sortDraw(sc.actors.concat([{y:146,draw(){blackFire(190,146,G.t)}}]));drawPts();
  lighting('rgba(6,4,12,.7)',[{x:190,y:140,r:120,a:1,c:'#ffffff',ca:.18},{x:440,y:144,r:90,a:.8,c:'#6affc0',ca:.2},{x:P.x,y:P.y-20,r:40,a:.3}])}};

/* =====================================================================
   AS ILHAS — salas exploráveis com saídas, inimigos que voltam a cada
   entrada (farm), perigos (vento, chuva fantasma, vazio), fonte de cura.
   ===================================================================== */
/* o Capítulo 1 dá no máximo 441 XP = nível 6 (criaturas invocadas pelo executor não dão XP).
   As barreiras ficam acima disso: é preciso caçar nas ilhas. */
const C2BOSS=10;
const C2R={
 t1:{n:'Trilha Negra',lanterns:[[60,160],[300,158]],W:560,H:300,wall:[0,560,74],cave:110,paths:[[[0,186],[180,176],[360,196],[560,184]],34],voids:[[[0,262],[160,256],[300,270],[460,258],[560,264],[560,300],[0,300]]],
  trees:[[420,236],[470,150]],rocks:[[260,128],[520,226]],flowers:18,spawns:[['serpe',330,170],['serpe',380,210],['serpe',440,180]],exits:[{side:'e',to:'t2',at:[24,186]}]},
 t2:{n:'Bosque de Vidro',lanterns:[[268,112],[356,112]],W:600,H:300,wall:[0,600,58],paths:[[[0,186],[200,196],[300,150],[320,60]],30,[[300,170],[600,190]],30],voids:[[[0,268],[600,262],[600,300],[0,300]]],
  trees:[[90,140],[150,236],[240,120],[400,232],[470,130],[530,236],[560,120],[200,250]],flowers:26,spawns:[['serpe',260,200],['cuspidora',430,160],['serpe',480,210],['cuspidora',360,240]],
  exits:[{side:'w',to:'t1',at:[536,184]},{side:'e',to:'t3',at:[24,140]},{side:'n',x:300,w:48,to:'ninho',at:[240,250]}],gapN:[290,340]},
 ninho:{n:'Ninho das Serpes',columns:[[70,200]],W:480,H:280,wall:[0,480,64],paths:[[[240,280],[240,170]],40],voids:[],trees:[[60,120],[420,130]],rocks:[[120,220],[380,210]],flowers:10,
  spawns:[['serpe',150,150],['serpe',320,150],['serpe',200,220],['cuspidora',100,180],['cuspidora',380,180],['mae',240,130]],chest:[240,96,['frag','erva','erva']],exits:[{side:'s',x:240,w:60,to:'t2',at:[316,90]}]},
 t3:{n:'Ponte de Corda',W:720,H:260,bridge:[[60,120],[660,160]],voids:'bridge',wind:true,spawns:[['corvo',260,120],['corvo',460,130],['corvo',600,110]],exits:[{side:'w',to:'t2',at:[576,186]},{side:'e',to:'t4',at:[24,190]}]},
 t4:{n:'Planície da Chuva',lanterns:[[90,170],[396,128]],columns:[[260,120]],W:640,H:320,wall:[0,640,60],paths:[[[0,190],[320,210],[640,200]],34,[[420,205],[440,60]],28],voids:[[[0,286],[640,280],[640,320],[0,320]]],rain:true,
  trees:[[120,250],[540,250]],rocks:[[220,120],[300,260],[600,130]],flowers:22,spawns:[['carapaca',300,160],['serpe',200,230],['corvo',420,120],['carapaca',520,230],['cuspidora',560,150]],
  exits:[{side:'w',to:'t3',at:[696,140]},{side:'e',to:'covil',at:[24,190],need:'boss'},{side:'n',x:440,w:48,to:'fonte',at:[210,230]}],gapN:[426,472]},
 fonte:{n:'Fonte Fantasma',columns:[[134,104],[286,104],[150,196],[272,196]],W:420,H:260,wall:[0,420,64],paths:[[[210,260],[210,150]],40],voids:[],trees:[[80,150],[340,150]],flowers:30,spawns:[],spring:[210,120],exits:[{side:'s',x:210,w:60,to:'t4',at:[440,80]}]},
 covil:{n:'Covil da Quimera',columns:[[180,112],[380,256]],W:620,H:320,wall:[0,620,70],voids:[[[0,292],[620,288],[620,320],[0,320]]],rocks:[[80,120],[560,120]],bones:true,flowers:6,boss:true,spawns:[],
  exits:[{side:'w',to:'t4',at:[616,200]},{side:'e',to:'corrente',at:[24,190],lock:'boss'}]},
 corrente:{n:'A Corrente',lanterns:[[404,150],[404,238]],W:560,H:280,wall:[0,560,60],paths:[[[0,190],[440,190]],34],voids:[[[470,0],[560,0],[560,280],[470,280]],[[0,256],[470,252],[470,280],[0,280]]],chain:true,flowers:12,spawns:[['serpe',200,150],['carapaca',300,230]],
  exits:[{side:'w',to:'covil',at:[596,190]}]}};
/* arte de cada sala: chão, paredes, trilha de paralelepípedos e o vazio recortado (transparente = céu) */
/* arte gerada (c2_env.js): sala com a parte de baixo da ilha pendurada (R.ext px abaixo) e máscara de chão */
function c2UseEnv(){if(C2.envNew||typeof C2ENV==='undefined'||C2ENVN<C2ENVT)return;C2.envNew=1;c2ApplyEnv();ATLAS.pack('cap2env',[C2.tree[0],C2.tree[1],C2.rock,C2.lantern,C2.column,C2.chest,C2.link])}
function c2ApplyEnv(){C2.cave=C2ENV.cave;C2.caveW=460;C2.caveH=260;C2.far=C2ENV.far;C2.clouds=C2ENV.clouds;C2.cloudsHi=C2ENV.cloudsHi;
 C2.tree=[C2ENV.tree0,C2ENV.tree1];C2.rock=C2ENV.rock;C2.lantern=C2ENV.lantern;C2.column=C2ENV.column;C2.chest=C2ENV.chest;C2.link=C2ENV.link}
for(const k in C2R)C2R[k].id=k;
function c2RoomArt(R){if(R.id==='ecos')return;c2Init();c2UseEnv();if(R.cv&&!(R.old&&C2.envNew))return;const E=C2.envNew&&C2ENV[R.id],M=C2.envNew&&C2ENV[R.id+'_m'];
 if(E&&M){R.cv=E;R.ext=E.height-R.H;R.old=0;const d=M.getContext('2d').getImageData(0,0,R.W,R.H).data;R.alpha=new Uint8Array(R.W*R.H);for(let i=0;i<R.W*R.H;i++)R.alpha[i]=d[i*4]>127?1:0;R.st=null;return}
 R.old=1;const[c,g]=mkC(R.W,R.H),r=prng(R.W*7+R.H);
 g.fillStyle=g.createPattern(TX.grassP,'repeat');g.fillRect(0,0,R.W,R.H);for(let i=0;i<R.W*R.H/400;i++){g.fillStyle=['#24423c','#2a3a48','#33284a','#1a302c'][i%4];g.fillRect(r()*R.W|0,r()*R.H|0,2,1)}
 if(R.wall){const[x0,x1,h]=R.wall;g.fillStyle=g.createPattern(TX.rockP,'repeat');g.beginPath();g.moveTo(x0,0);g.lineTo(x1,0);for(let x=x1;x>=x0;x-=10)g.lineTo(x,h+Math.sin(x*.07)*4+r()*4);g.fill();for(let x=x0;x<x1;x+=6){g.fillStyle='rgba(16,10,24,.35)';g.fillRect(x,8+r()*20,1,10+r()*30)}g.fillStyle='#1a1622';for(let x=x0;x<x1;x+=10)g.fillRect(x,h+Math.sin(x*.07)*4,10,3);
  if(R.gapN){g.fillStyle=g.createPattern(TX.dirt,'repeat');g.fillRect(R.gapN[0],0,R.gapN[1]-R.gapN[0],h+8)}}
 if(R.cave!=null){const cx=R.cave;g.fillStyle='#030206';g.beginPath();g.moveTo(cx-24,50);g.quadraticCurveTo(cx-26,8,cx,6);g.quadraticCurveTo(cx+26,8,cx+24,50);g.fill();g.fillStyle=g.createPattern(TX.ledge,'repeat');g.fillRect(cx-40,50,80,14);g.fillStyle='#1a1622';g.fillRect(cx-40,62,80,3)}
 for(const p of R.paths||[]){if(!Array.isArray(p[0]))continue}
 const P2=R.paths||[];for(let i=0;i<P2.length;i+=2){const pts=P2[i],w=P2[i+1];g.strokeStyle=g.createPattern(TX.cobble,'repeat');g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();pts.forEach((q,k)=>k?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.stroke();g.strokeStyle='rgba(46,42,58,.8)';g.lineWidth=1;g.stroke()}
 if(R.bones){for(let i=0;i<26;i++){const x=40+r()*540,y=90+r()*190;g.fillStyle='#c8c0a8';g.fillRect(x,y,6+r()*6|0,2);g.fillStyle='#8a8270';g.fillRect(x+1,y+2,4,1)}g.fillStyle='rgba(60,10,14,.35)';for(let i=0;i<12;i++){g.beginPath();g.ellipse(80+r()*460,110+r()*160,6+r()*10,3+r()*4,0,0,7);g.fill()}}
 if(R.spring){const[x,y]=R.spring;g.fillStyle='#2a2436';g.beginPath();g.ellipse(x,y,46,20,0,0,7);g.fill();g.fillStyle='#3a8a9a';g.beginPath();g.ellipse(x,y,40,16,0,0,7);g.fill();g.fillStyle='#7ae8e8';g.beginPath();g.ellipse(x-8,y-4,18,5,0,0,7);g.fill()}
 if(R.chain){g.fillStyle='#4a4458';g.fillRect(440,160,34,60);g.fillStyle='#2a2436';g.fillRect(440,214,34,6)}
 /* o vazio: recorta a sala; abaixo dele, o céu */
 g.globalCompositeOperation='destination-out';
 if(R.voids==='bridge'){g.fillRect(0,0,R.W,R.H);g.globalCompositeOperation='source-over';const[[x0,y0],[x1,y1]]=R.bridge;g.fillStyle=g.createPattern(TX.ledge,'repeat');g.fillRect(0,y0-30,x0+20,y1-y0+80);g.fillRect(x1-20,y0-30,R.W-x1+20,y1-y0+80);
  g.fillStyle='#4a3424';g.fillRect(x0,y0+8,x1-x0,y1-y0-16);for(let x=x0;x<x1;x+=7){g.fillStyle=(x/7|0)%2?'#6a4c34':'#5e4230';g.fillRect(x,y0+9,6,y1-y0-18)}g.fillStyle='#8a7a5a';g.fillRect(x0,y0+6,x1-x0,2);g.fillRect(x0,y1-8,x1-x0,2);for(let x=x0;x<=x1;x+=60){g.fillStyle='#3a2a1c';g.fillRect(x,y0+2,3,8);g.fillRect(x,y1-10,3,8)}}
 else{for(const v of R.voids||[]){g.beginPath();v.forEach((q,k)=>k?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fill()}g.globalCompositeOperation='source-over';
  g.strokeStyle='#2a2436';g.lineWidth=5;for(const v of R.voids||[]){g.beginPath();v.forEach((q,k)=>k?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.stroke()}g.strokeStyle='#4a4458';g.lineWidth=1;for(const v of R.voids||[]){g.beginPath();v.forEach((q,k)=>k?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.stroke()}}
 g.globalCompositeOperation='source-over';R.cv=c;const d=g.getImageData(0,0,R.W,R.H).data;R.alpha=new Uint8Array(R.W*R.H);for(let i=0;i<R.W*R.H;i++)R.alpha[i]=d[i*4+3]>40?1:0}

/* ---------- fauna corrompida: sprites procedurais em cache ---------- */
const C2S={};
const C2N={serpe:'serpe',mae:'mae',cuspidora:'cusp',corvo:'corvo',carapaca:'cara'},C2SC={};
/* quadro -> canvas resolvido uma vez (antes: objeto literal + concatenação de texto a cada quadro de cada inimigo) */
function c2Spr(k,f){const m=C2SC[k]||(C2SC[k]={});let s=m[f];if(s===undefined){const n=C2N[k];s=C2I[n+'_'+f]||C2I[n+'_0']||null;if(s)m[f]=s}return s}
const QFR={};function qImg(n){let s=QFR[n];if(s===undefined){s=C2I[n]||null;if(s)QFR[n]=s}return s}
const QPN={idle:['q_idle_0','q_idle_1'],run:['q_run_0','q_run_1','q_run_2','q_run_3'],swipe:['q_swipe_0'],roar:['q_roar_0'],stun:['q_stun_0'],dead:['q_dead_0']},QTN=['qt_0','qt_1','qt_2','qt_3','qt_4','qt_5','qt_6','qt_7'],QWN=['qw_0','qw_1','qw_2'],QWF=['qwf_0','qwf_1','qwf_2'];
/* tabela da fauna: vida, raio, dano, XP */
const C2E={serpe:{hp:5,r:9,dmg:7,xp:7},cuspidora:{hp:6,r:9,dmg:6,xp:10},corvo:{hp:4,r:9,dmg:8,xp:9},carapaca:{hp:14,r:13,dmg:12,xp:16},mae:{hp:34,r:16,dmg:12,xp:45}};
/* ---------- pools do capítulo: inimigos, projéteis e perigos são reciclados (sem lixo no respawn) ---------- */
const ENP=new ObjectPool(),EPP=new ObjectPool(),HZP=new ObjectPool();function C2EDRAW(){c2DrawE(this)}const NO=()=>false;function QDRAW(){drawQ(this)}
function c2Static(sc,R){if(R.st)return R.st;const st={solids:[],props:[],flowers:[],ghosts:[]};
 if(R.wall){const h=R.wall[2]+2;if(R.gapN)st.solids.push({x:0,y:0,w:R.gapN[0],h},{x:R.gapN[1],y:0,w:R.W-R.gapN[1],h});else st.solids.push({x:0,y:0,w:R.W,h})}
 for(const[x,y]of R.trees||[]){st.solids.push({x:x-6,y:y-4,w:12,h:5});const k=(x+y)&1;st.props.push({x,y,cw:20,draw(){const t=SCENERY.prop(C2.tree[k],'tree'),w=t.width,h=t.height;ctx.globalAlpha=behind(x-w/2+4,y-h+2,w-8,h-2,y)?.45:1;blit(t,x-(w>>1),y-h+2);ctx.globalAlpha=1;if((G.t+x)%90<3){ctx.fillStyle='#fff';ctx.fillRect(x-4,y-h+16,1,1)}}})}
 for(const[x,y]of R.rocks||[]){st.solids.push({x:x-10,y:y-5,w:20,h:6});st.props.push({x,y,cw:14,draw(){const r=SCENERY.prop(C2.rock,'rock');blit(r,x-(r.width>>1),y-r.height+4)}})}
 for(const[x,y]of R.lanterns||[]){st.solids.push({x:x-4,y:y-3,w:8,h:4});st.props.push({x,y,cw:10,draw(){const l=SCENERY.prop(C2.lantern,'lantern');if(!l)return;ctx.globalAlpha=behind(x-6,y-36,12,36,y)?.5:1;blit(l,x-(l.width>>1),y-l.height+1);ctx.globalAlpha=1;ctx.globalCompositeOperation='lighter';glow(x,y-27,9+Math.sin(G.t*.07+x)*1.5,'#b48aff',.45);ctx.globalCompositeOperation='source-over'}})}
 for(const[x,y]of R.columns||[]){st.solids.push({x:x-7,y:y-4,w:14,h:5});st.props.push({x,y,cw:12,draw(){const c=SCENERY.prop(C2.column,'column');if(!c)return;ctx.globalAlpha=behind(x-8,y-46,16,46,y)?.45:1;blit(c,x-(c.width>>1),y-c.height+2);ctx.globalAlpha=1}})}
 const rr=prng(R.W+R.H);for(let i=0;i<(R.flowers||0);i++){let x,y,n=0;do{x=20+rr()*(R.W-40);y=(R.wall?R.wall[2]+16:20)+rr()*(R.H-60)}while(sc.voidAt(x,y)&&++n<20);st.flowers.push({x,y,c:['#bff4ff','#e8c4ff','#fff6c8'][(rr()*3)|0],t:0})}
 for(let i=0;i<4;i++)st.ghosts.push({x:i*R.W/4,y:60+((i*41)%(R.H-80)),vx:(i%2?.22:-.18),ph:i});return R.st=st}
function keep(a,f,pool){let j=0;for(let i=0;i<a.length;i++){const o=a[i];if(f(o))a[j++]=o;else if(pool.active.has(o))pool.push(o)}a.length=j}
function hzNew(k,x,y,t,T,sx=0,sy=0,tx=0,ty=0,dx=0,dy=0){const h=HZP.pop(()=> ({k:'',x:0,y:0,t:0,T:1,sx:0,sy:0,tx:0,ty:0,dx:0,dy:0}));h.k=k;h.x=x;h.y=y;h.t=t;h.T=T;h.sx=sx;h.sy=sy;h.tx=tx;h.ty=ty;h.dx=dx;h.dy=dy;return h}
function hzDel(a,i){const h=a[i],l=a.pop();if(l!==h)a[i]=l;HZP.push(h)}function hzClear(a){while(a.length)HZP.push(a.pop())}
function epNew(x,y,vx,vy){const p=EPP.pop(()=> ({x:0,y:0,vx:0,vy:0,t:0,k:'venom',dead:false}));p.x=x;p.y=y;p.vx=vx;p.vy=vy;p.t=0;p.dead=false;return p}
function c2Spawn(sc,k,x,y,rr){const T=C2E[k],r=rr||Math.random,e=ENP.pop(()=> ({draw:C2EDRAW,home:[0,0]}));
 e.k=k;e.x=x;e.y=y;e.hp=e.max=fieldHP(sc,T.hp);e.r=T.r;e.st='idle';e.t=(r()*40)|0;e.cd=(40+r()*60)|0;e.vx=0;e.vy=0;e.z=k==='corvo'?34:0;e.face=-1;e.hitT=0;e.sq=0;e.dead=false;e.home[0]=x;e.home[1]=y;
 e.stun=0;e.ang=r()*6.28;e.flank=x%2<1?1:-1;e.trapped=0;e.ax=0;e.ay=0;e.bit=0;e.hide=false;e.mv=0;e.sx=0;e.sy=0;e.tx=0;e.ty=0;e.cw=k==='mae'?24:12;sc.en.push(e);return e}
function c2Ai(sc,e){if(sc.trilha&&e.st==='idle'&&dist(e.x,e.y,P.x,P.y)>235){e.mv=0;return}const T=C2E[e.k];e.t++;if(e.hitT>0)e.hitT--;if(sc.trilha&&e.k!=="corvo")move(e,e.vx,e.vy,sc);else{e.x+=e.vx;e.y+=e.vy}e.vx*=.8;e.vy*=.8;if(e.stun>0){e.stun--;return}
 const dx=P.x-e.x,dy=P.y-e.y,d=Math.hypot(dx,dy)||1;e.face=dx<0?-1:1;const aw=d<170;
 const step=(sp)=>{
  const x=e.x,y=e.y;
  let lateral=e.trapped>4?1.5*e.flank:0;
  if(!lateral&&d>60&&e.k==='serpe')lateral=e.flank*.22;
  const v=sp/Math.hypot(1,lateral);
  move(e,(dx-dy*lateral)/d*v,(dy+dx*lateral)/d*v,sc);
  if(Math.hypot(x-e.x,y-e.y)<.05){
   if(++e.trapped>25){e.flank*=-1;e.trapped=5}
  }else e.trapped=Math.max(0,e.trapped-.18)
 };
 if(e.k==='serpe'||e.k==='mae'){const big=e.k==='mae';
  if(e.st==='idle'){if(aw&&!G.cut){step(big?.55:.75);e.mv=1;if(--e.cd<=0&&d<(big?90:64)){e.st='coil';e.t=0;e.ax=dx/d;e.ay=dy/d;sfx.danger()}}else e.mv=0;if(big&&e.t%300===150&&sc.en.filter(o=>o.k==='serpe'&&!o.dead).length<4){c2Spawn(sc,'serpe',e.x+rnd(-20,20),e.y+rnd(-10,10));burst(e.x,e.y-8,10,['#5a8a5a','#2a4a2e'],1.4,16,1)}}
  else if(e.st==='coil'){if(e.t>(big?30:22)){e.st='lunge';e.t=0;sfx.dash()}}
  else if(e.st==='lunge'){const sp=big?4.2:3.8;if(!blocked(e.x+e.ax*sp,e.y,sc))e.x+=e.ax*sp;if(!blocked(e.x,e.y+e.ay*sp,sc))e.y+=e.ay*sp;if(!e.bit&&dist(e.x,e.y,P.x,P.y)<e.r+7){e.bit=1;hurt(T.dmg,e.x,e.y)}if(e.t>12){e.st='rec';e.t=0;e.bit=0}}
  else if(e.st==='rec'){if(e.t>(big?40:34)){e.st='idle';e.cd=rnd(50,110)|0}}}
 else if(e.k==='cuspidora'){if(!aw||G.cut)return;if(d<70){const nx=e.x-dx/d*.6,ny=e.y-dy/d*.6;if(!blocked(nx,ny,sc)){e.x=nx;e.y=ny}}else if(d>150)step(.45);
  if(e.st==='idle'&&--e.cd<=0){e.st='rear';e.t=0;e.tx=P.x;e.ty=P.y}else if(e.st==='rear'&&e.t>26){e.st='idle';e.cd=rnd(90,140)|0;sfx.fire();const a=Math.atan2(e.ty-e.y-6,e.tx-e.x);sc.ep.push(epNew(e.x+e.face*4,e.y-22,Math.cos(a)*2.3,Math.sin(a)*2.3))}}
 else if(e.k==='corvo'){if(G.cut)return;if(e.st==='idle'){e.ang=(e.ang||rnd(0,6))+.025;const tx=P.x+Math.cos(e.ang)*60,ty=P.y+Math.sin(e.ang)*30;e.x+=(tx-e.x)*.03;e.y+=(ty-e.y)*.03;e.z=34+Math.sin(e.t*.1)*4;if(aw&&--e.cd<=0){e.st='mark';e.t=0;e.tx=P.x;e.ty=P.y;sfx.danger()}}
  else if(e.st==='mark'){if(e.t>30){e.st='dive';e.t=0;e.sx=e.x;e.sy=e.y}}
  else if(e.st==='dive'){const k=Math.min(1,e.t/14);e.x=e.sx+(e.tx-e.sx)*k;e.y=e.sy+(e.ty-e.sy)*k;e.z=34*(1-k);if(k>=1&&!e.bit){e.bit=1;if(dist(e.x,e.y,P.x,P.y)<16)hurt(T.dmg,e.x,e.y);e.st='low';e.t=0}}
  else if(e.st==='low'){e.z=2;if(e.t>50){e.st='idle';e.cd=rnd(80,130)|0;e.bit=0}}}
 else if(e.k==='carapaca'){if(G.cut)return;if(e.st==='idle'){if(aw){step(.4);e.mv=1;if(--e.cd<=0&&d<200){e.st='aim';e.t=0;e.ax=dx/d;e.ay=dy/d;sfx.danger()}}}
  else if(e.st==='aim'){if(e.t>34){e.st='charge';e.t=0;sfx.roar()}}
  else if(e.st==='charge'){const sp=3.6,nx=e.x+e.ax*sp,ny=e.y+e.ay*sp;if(blocked(nx,ny,sc)||e.t>44){e.st='dizzy';e.t=0;sfx.thud(1);shake(2,8);chunks(e.x,e.y,5)}else{e.x=nx;e.y=ny;if(!e.bit&&dist(e.x,e.y,P.x,P.y)<e.r+6){e.bit=1;hurt(T.dmg,e.x,e.y)}}}
  else if(e.st==='dizzy'){if(e.t>80){e.st='idle';e.cd=rnd(60,120)|0;e.bit=0}}}
 if(sc.bounds){const b=sc.bounds;e.x=clamp(e.x,b.x,b.x+b.w);e.y=clamp(e.y,b.y,b.y+b.h)}}
function c2Hit(sc,e,n,heavy){let m=1;if(e.k==='carapaca'&&e.st!=='dizzy'&&Math.sign(P.x-e.x)===Math.sign(e.ax||e.face)&&e.st!=='idle'){m=.3;addWord('CASCO!',e.x,e.y-30,'#bff4ff');sfx.clang()}if(e.k==='corvo'&&e.z>14){addWord('ALTO DEMAIS',e.x,e.y-e.z-10,'#cfd6e4');return}
 const dmg=Math.round(n*m*10)/10;e.hp-=dmg;e.hitT=8;e.sq=1;const a=Math.atan2(e.y-P.y,e.x-P.x),k=heavy?4.5:2.4;if(e.k!=='mae'){e.vx+=Math.cos(a)*k;e.vy+=Math.sin(a)*k}if(e.st==='coil'||e.st==='aim'){e.st='rec';e.t=0}
 addNum(dmg,e.x,e.y-26-e.z,'#ffe08a');burst(e.x,e.y-10-e.z,6,['#d8fff0','#9ae8d8'],1.6,14,1);
 if(e.hp<=0){if(sc.trilha)for(const id in sc.guardians)if(sc.guardians[id]===e)sc.guardians[id]=null;e.dead=true;sfx.fizzle();burst(e.x,e.y-10,20,['#d8fff0','#b48aff','#5a8a5a'],2.2,26,1);gainXP(C2E[e.k].xp*rewardRate(sc),e.x,e.y-40);P.ten=Math.min(100,P.ten+6);G.stats.brasas++;
  if(Math.random()<(e.k==='mae'?1:.12))sc.drops.push({x:e.x,y:e.y,k:Math.random()<.7?'erva':'frag',t:0})}}
/* perigos de área e golpes da quimera: um só bloco marcado na máscara */
function c2TeleHz(sc){const R=sc.R;
  for(const hz of sc.hz){if(hz.t<0)continue;const k=Math.min(1,hz.t/(hz.T||1)),bl=k>.75&&(G.t>>1)&1;
   if(hz.k==='qfb'){ctx.strokeStyle=bl?'#fff':'#3ad8ff';ctx.beginPath();ctx.ellipse(hz.tx,hz.ty,18,8,0,0,7);ctx.stroke();ctx.globalAlpha=.2+k*.4;ctx.fillStyle='#0a3a5a';ctx.beginPath();ctx.ellipse(hz.tx,hz.ty,18*k,8*k,0,0,7);ctx.fill();ctx.globalAlpha=1}
   if(hz.k==='shard'||hz.k==='rain'){const c=hz.k==='rain'?'#b48aff':'#9ae8d8';ctx.strokeStyle=bl?'#fff':c;ctx.beginPath();ctx.ellipse(hz.x,hz.y,16,7,0,0,7);ctx.stroke();ctx.globalAlpha=.15+k*.4;ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(hz.x,hz.y,16*k,7*k,0,0,7);ctx.fill();ctx.globalAlpha=1;if(hz.k==='rain'&&k>.4){ctx.strokeStyle='rgba(196,120,255,.7)';for(let i=0;i<4;i++){const x=hz.x+rnd(-12,12);ctx.beginPath();ctx.moveTo(x,hz.y-60+k*40);ctx.lineTo(x-2,hz.y-50+k*40);ctx.stroke()}}}
   if(hz.k==='gust'&&hz.t<hz.T){ctx.strokeStyle=`rgba(216,232,240,${hz.t<40?.25+.2*((G.t>>2)&1):.6})`;for(let i=0;i<8;i++){const y=((i*37+G.t*(hz.t>40?6:1))%R.H),x=((i*97+G.t*3*hz.dx)%R.W+R.W)%R.W;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+hz.dx*30,y+hz.dy*30);ctx.stroke()}}}
  const q=sc.q;if(!q||q.dead)return;
  ctx.save();
  if(q.st==='swipe'&&q.t<18){
   const a=q.face>0?0:Math.PI;
   ctx.globalAlpha=.14+q.t*.014;ctx.fillStyle='#ff6a35';
   ctx.beginPath();ctx.moveTo(q.x,q.y);ctx.ellipse(q.x,q.y,88,47,0,a-.68,a+.68);ctx.fill();
   ctx.globalAlpha=.92;ctx.strokeStyle='#ffcc76';ctx.stroke()
  }
  if(q.st==='pounce'&&q.t<38){
   const k=q.t/38;
   ART.target(q.tx,q.ty,44,26,k,'#ff9569');
   ctx.setLineDash(DASH);ctx.strokeStyle='#ffdfa3';ctx.globalAlpha=.35+.6*k;
   ctx.beginPath();ctx.moveTo(q.x,q.y);ctx.lineTo(q.tx,q.ty);ctx.stroke()
  }
  if(q.st==='tail'&&q.t<22)ART.target(q.tx,q.ty,28,16,q.t/22,'#ffbf58');
  if(q.st==='fire'&&q.t<26)for(const[tx,ty]of q.tg)ART.target(tx,ty,18,9,q.t/26,'#3ad8ff');
  if(q.st==='gust'&&q.t<52){
   for(let i=0;i<9;i++){
    ctx.globalAlpha=.65;ctx.strokeStyle=i%2?'#a1efff':'#d2fff7';
    const x=q.x+q.face*((q.t*5+i*23)%150),y=q.y-41+i*8;
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+q.face*(7+q.t*.25),y-1);ctx.stroke()
   }
  }
  ctx.restore()
}
/* telegraphs dos inimigos: desenhados também na máscara de proteção do shader */
const DASH=[3,3];function c2TeleE(e){const k=e.k;
 if(k==='cuspidora'){
  ctx.save();ctx.strokeStyle='#aeffab';ctx.globalAlpha=.42+e.t/70;ctx.setLineDash(DASH);
  ctx.beginPath();ctx.moveTo(e.x,e.y-22);ctx.lineTo(e.tx,e.ty-13);ctx.stroke();ctx.restore();return
 }
 if(k==='corvo'){ctx.strokeStyle=(G.t>>1)&1?'#ffffff':'#ff5a2a';ctx.beginPath();ctx.ellipse(e.tx,e.ty,14,6,0,0,7);ctx.stroke()}
 else if(k==='carapaca'){ctx.fillStyle=(G.t>>2)&1?'rgba(255,90,42,.4)':'rgba(255,90,42,.2)';ctx.save();ctx.translate(e.x,e.y);ctx.rotate(Math.atan2(e.ay,e.ax));ctx.fillRect(0,-8,160,16);ctx.restore()}
 else{const L=k==='mae'?60:48;ctx.strokeStyle='rgba(255,90,40,.8)';ctx.setLineDash(DASH);ctx.beginPath();ctx.moveTo(e.x,e.y);ctx.lineTo(e.x+e.ax*L,e.y+e.ay*L);ctx.stroke();ctx.setLineDash([])}}
function c2DrawE(e){const k=e.k,f=k==='serpe'||k==='mae'?(e.st==='coil'?'c':e.st==='lunge'?'l':(e.t>>3)&3):k==='cuspidora'?(e.st==='rear'?'s':0):k==='corvo'?(e.t>>3)&1:(e.st==='dizzy'?'x':(e.t>>3)&1),im=c2Spr(k,f);if(!im)return;
 ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(e.x,e.y,e.r,e.r*.35,0,0,7);ctx.fill();
 if((k==='cuspidora'&&e.st==='rear')||(k==='corvo'&&e.st==='mark')||((k==='serpe'||k==='mae')&&e.st==='coil')||(k==='carapaca'&&e.st==='aim'))TELE.mark(c2TeleE,e);
 const q=e.sq||0;if(q>.02)e.sq*=.8;ctx.save();ctx.translate(Math.round(e.x),Math.round(e.y-(e.z||0)));if(e.face<0)ctx.scale(-1,1);ctx.scale(1+.3*q,1-.25*q);if(e.hitT>0&&(e.hitT&2))ctx.drawImage(silhouette(im,'#ffffff'),-Math.round(im.width/2),-im.height);else blit(im,-Math.round(im.width/2),-im.height);ctx.restore();
 if(k==='carapaca'&&e.st==='dizzy')for(let i=0;i<3;i++){const a=G.t*.15+i*2.1;ctx.fillStyle='#ffe08a';ctx.fillRect(Math.round(e.x+Math.cos(a)*8),Math.round(e.y-24+Math.sin(a)*3),1,1)}
 if(e.hp<e.max){const w=e.r*2,y=Math.round(e.y-im.height-(e.z||0)-5);ctx.fillStyle='#0a0612';ctx.fillRect(Math.round(e.x-w/2)-1,y,w+2,3);ctx.fillStyle='#9ae8a8';ctx.fillRect(Math.round(e.x-w/2),y+1,Math.round(w*e.hp/e.max),1)}}

/* ---------- a quimera: corpo, asas e cauda vêm de c2_art.js (pés no ponto x,y) ---------- */
const QA={body:[-90,-122],tail:[-140,-130],wingf:[-148,-176],wing:[-140,-172],eye:[64,-62],mouth:[72,-44]};
/* alguém atrás do corpo da quimera? o corpo fica translúcido (vivo: um pouco; morto: bastante) */
function qBehind(c){const L=G.scene&&G.scene.actors||[P];for(const a of L)if(a&&!a.hidden&&a.y<c.y-2&&a.y>c.y-120&&Math.abs(a.x-c.x)<96)return true;return false}
let QAL=1;function drawQ(c){QAL=qBehind(c)?(c.dead?.38:.62):1;ctx.globalAlpha=QAL;drawQ0(c);QAL=1;ctx.globalAlpha=1}
function drawQ0(c){const x=Math.round(c.x),y=Math.round(c.y),fl=c.face<0,z=c.z||0;
 ctx.fillStyle='rgba(4,8,8,.55)';ctx.beginPath();ctx.ellipse(x,y,62+z*.2,11,0,0,7);ctx.fill();ctx.fillStyle='rgba(0,0,0,.45)';for(const dx of[-28,-20,30,38]){ctx.beginPath();ctx.ellipse(x+(fl?-dx:dx),y,10,3.4,0,0,7);ctx.fill()}
 const pose=c.dead?'dead':c.st==='swipe'&&c.t>12?'swipe':c.st==='fire'||c.st==='roar'||c.st==='enter'?'roar':c.st==='stun'?'stun':c.mv?'run':'idle',f=pose==='run'?(c.anim>>2)&3:pose==='idle'?(G.t>>5)&1:0,fr=qImg(QPN[pose][f]||QPN[pose][0]);if(!fr)return;
 const wp=c.st==='gust'||c.st==='roar'||c.st==='fire'?2:((G.t>>4)%4===3?0:1),tl=c.st==='tail'&&c.t>20,tail=qImg(tl?'qt_s':QTN[(G.t>>3)&7]);
 ctx.save();ctx.translate(x,y-z);if(fl)ctx.scale(-1,1);
 if(!c.dead){if(tail)blit(tail,QA.tail[0],QA.tail[1]);const wf=qImg(QWF[wp]);if(wf)blit(wf,QA.wingf[0],QA.wingf[1])}
 blit(fr,QA.body[0],QA.body[1]);
 if(!c.dead&&c.hitT>0){
  ctx.save();ctx.globalAlpha=QAL*c.hitT*.071;ctx.drawImage(silhouette(fr,'#ffe9ce'),QA.body[0],QA.body[1]);ctx.restore()
 }
 if(!c.dead){const w=qImg(QWN[wp]);if(w)blit(w,QA.wing[0],QA.wing[1])}ctx.restore();
 if(!c.dead){const s=fl?-1:1;ctx.globalCompositeOperation='lighter';glow(x+s*QA.eye[0],y+QA.eye[1]-z,9,'#ff2a2a',.7);if(c.st==='fire')ART.charge(x+s*QA.mouth[0],y+QA.mouth[1]-z,22,'#52ddff',c.t/48);if(c.st==='fire')glow(x+s*QA.mouth[0],y+QA.mouth[1]-z,12+c.t*.6,'#3ad8ff',.5+Math.min(.4,c.t/50));ctx.globalCompositeOperation='source-over'}
 STAGE.beast(c);if(c.st==='stun')for(let i=0;i<4;i++){const a=G.t*.12+i*1.6;ctx.fillStyle='#ffe08a';ctx.fillRect(Math.round(x+(fl?-1:1)*60+Math.cos(a)*12),Math.round(y-84+Math.sin(a)*4),2,2)}}
/* ---------- a cena de sala ---------- */
SCN.c2room={enter(a){const sc=this,R=C2R[a.id];sc.trilha=null;if(a.id==="ecos")ECOS.build();else c2RoomArt(R);resetPlayerFlags();sc.id=a.id;sc.R=R;sc.mapW=R.W;sc.mapH=R.H+(R.ext||0);sc.combat=true;sc.noPulse=true;sc.speedMul=1;if(!sc.en){sc.en=[];sc.ep=[];sc.hz=[]}sc.en.length=sc.ep.length=sc.hz.length=0;sc.rings=[];sc.drops=[];sc.t=0;sc.focus=null;sc.camLock=null;sc.echo=null;sc.aura=0;sc.crater=null;sc.imp=0;sc.leaving=0;sc.gating=0;sc.supp=false;sc.watchSerpes=false;
  G.prog.c2=1;P.band=true;P.dirty=true;P.necro=false;P.eyesV=false;P.hpMax=hpBase();if(a.retry)P.hp=Math.max(P.hp,P.hpMax*.8);G.hud=true;
  sc.bounds={x:6,y:4,w:R.W-12,h:R.H-10};sc.voidAt=(x,y)=>{x|=0;y|=0;return x<0||y<0||x>=R.W||y>=R.H||!R.alpha[y*R.W+x]};
  /* camada estática da sala (sólidos, props, flores, vultos) montada uma única vez; nas voltas só é reaproveitada */
  const ST=c2Static(sc,R);sc.solids=ST.solids.slice();sc.props=ST.props;sc.flowers=ST.flowers;for(const f of sc.flowers)f.t=0;sc.ghosts=ST.ghosts;
  /* inimigos voltam a cada entrada (dá para farmar): objetos do pool, posições pela seed da sala + nº da visita */
  R.visit=(R.visit||0)+1;const rs=prng(R.W*31+R.H*7+R.visit*977);for(const[k,x,y]of R.spawns||[])c2Spawn(sc,k,x+rs()*32-16,y+rs()*20-10,rs);
  if(R.boss&&!G.prog.c2boss)sc.q={x:470,y:210,face:-1,st:'hide',t:0,hp:365,max:365,mv:0,anim:0,z:0,stag:0,hitT:0,cd:60,cw:170,k:'q',draw:QDRAW};else sc.q=null;
  sc.lu=null;sc.ji=null;if(a.id==='corrente'&&G.prog.c2boss){sc.lu=mk('lucios',420,172,{face:'s',flip:true});sc.ji=mk('jinichi',398,214,{face:'s',flip:true})}
  sc.actors=[P].concat(sc.lu?[sc.lu,sc.ji]:[]);sc.ints=[];
  if(R.spring)sc.ints.push({x:R.spring[0],y:R.spring[1]+18,r:30,label:'Fonte fantasma',fn:async()=>{P.hp=P.hpMax;P.ten=Math.max(P.ten,50);sfx.ok();burst(P.x,P.y-20,20,['#7ae8e8','#ffffff'],2,24,1);saveCk('c2room',sc.trilha?{id:sc.id,at:[1660,1100]}:{id:sc.id});await narr('A água não molha. Mas a dor recua.');toast('Vida cheia · progresso salvo')}});
  if(R.chest&&!G.prog.c2chest)sc.ints.push({x:R.chest[0],y:R.chest[1]+12,r:22,label:'Baú de ossos',fn:async()=>{G.prog.c2chest=1;sfx.door();for(const it of R.chest[2])giveItem(it);sc.ints=sc.ints.filter(i=>i.label!=='Baú de ossos')}});
  if(a.id==="ecos")ECOS.enter(sc);
  const at=a.at||(sc.trilha?[60,1060]:[R.W/2,R.H/2]);P.x=at[0];P.y=at[1];camSnap(sc,P.x,P.y);
  MUS.state(sc.q?'tension':R.rain?'tension':'psico');A.loop('wind');G.cut=false;obj(c2Obj(sc));
  if(a.opening)return sc.opening();if(a.fall)return sc.fallIn();fadeTo(0,12);
  if(sc.q)sc.bossIntro();
  if(a.id==='t1'&&!G.prog.seen.serpes)sc.watchSerpes=true},
 onDeath(){const sc=this;deathMenu(sc,()=>go('c2room',{id:sc.id,retry:true,at:sc.trilha&&G.ck?.arg?.id==='ecos'?G.ck.arg.at:[P.x,P.y]}))},
 /* abertura: do céu verde até a boca da caverna */
 async opening(){const sc=this;G.cut=true;G.hud=false;P.hidden=true;sc.en.forEach(e=>e.hide=1);sc.camLock={x:Math.max(0,110-VIEW.w/2),y:-320};G.fade=1;fadeTo(0,30);await wait(30);
  for(let i=0;i<220;i++){sc.camLock.y=-320+ease(i/219)*320;if(i===80)banner('A NAÇÃO PSICOPOMBA',110);await wait(1)}await wait(20);await fadeTo(1,10);P.hidden=false;go('c2cave',{})},
 /* saindo da caverna, a beirada cede e ele cai na trilha */
 async fallIn(){const sc=this;G.cut=true;P.x=110;P.y=60;P.face='d';G.fade=1;await fadeTo(0,12);await wait(20);sfx.rubble();shake(3,16,0,1);chunks(P.x,P.y,10);P.lie=true;
  for(let i=0;i<40;i++){const k=i/39;P.y=60+k*100;P.z=Math.sin(k*Math.PI)*16;P.lieR=-Math.PI/2+i*.45;if(i%10===0)sfx.thud(.6);await wait(1)}P.z=0;P.lieR=-Math.PI/2;sfx.thud(1.3);shake(3,10,0,1);burst(P.x,P.y,12,['#5a4a40','#3a2e2a'],1.6,20,1);
  await wait(40);sfx.hurt();P.lie=false;P.lieR=null;await wait(20);
  sc.camLock={x:cam.x,y:cam.y};for(let i=0;i<60;i++){sc.camLock.y-=2.6;await wait(1)}await say('hakkai','— Onde eu tô...? Isso não é Tóquio...','fear');for(let i=0;i<40;i++){sc.camLock.y+=(0-sc.camLock.y)*.12;await wait(1)}sc.camLock=null;
  G.cut=false;obj(c2Obj(sc))},
 /* primeira vista da fauna */
 async seeSerpes(){const sc=this;sc.watchSerpes=false;G.prog.seen.serpes=1;G.cut=true;const e=sc.en[0];if(!e){G.cut=false;return}sc.focus=e;await zoomTo(2,e.x,e.y-10,16,.4);sfx.danger();await wait(20);await say('hakkai','— Agora pronto... que coisas são essas?','shock');await zoomReset(10);sc.focus=null;G.cut=false;MUS.state('tension',.6)},
 async bossIntro(){const sc=this,q=sc.q;G.cut=true;await wait(10);sc.focus={x:470,y:150};await zoomTo(2,470,60,20,.6,'20,0,0');sfx.heart();q.eyes=1;await wait(50);
  q.st='enter';q.x=470;q.y=80;sfx.roar();shake(4,40,0,1);for(let i=0;i<40;i++){q.y+=3;q.mv=1;q.anim++;await wait(1)}q.mv=0;sfx.boom();chunks(q.x,q.y,14);await zoomReset(14);sc.focus=null;
  MUS.state('combat',.3);MUS.sting();bossCard('QUIMERA','FAUNA CORROMPIDA DA NAÇÃO PSICOPOMBA');await wait(60);await say('hakkai','— Nem a pau que eu morro aqui.','angry');
  q.st='move';q.t=0;G.bossBar=()=>sc.q&&!sc.q.dead?{n:sc.q.st==='stun'?'QUIMERA · EXPOSTA':sc.q.hp<sc.q.max*.3?'QUIMERA · FÚRIA':'QUIMERA',hp:sc.q.hp,max:sc.q.max}:null;G.climax=true;G.climaxBar='ten';G.cut=false},
 targets(){const sc=this,L=[];for(const e of sc.en)if(!e.dead&&!e.hide)L.push({owner:e,x:e.x,y:e.y-8-(e.z||0)*.5,r:e.r+3,hit:(n,h)=>c2Hit(sc,e,n,h)});
  for(const p of sc.ep)L.push({owner:p,x:p.x,y:p.y,r:5,hit:()=>{p.dead=true;burst(p.x,p.y,6,['#3aff8a','#ffffff'],1.4,12,1)}});
  const q=sc.q;if(q&&!q.dead&&q.st!=='hide'&&q.st!=='enter')L.push({owner:q,x:q.x+q.face*30,y:q.y-40-q.z,r:46,hit:(n,h)=>sc.hitQ(n,h)});return L},
 hitQ(n,heavy){
  const q=this.q;if(q.dead)return;
  const stunned=q.st==='stun',dmg=Math.min(q.hp,Math.round(n*(stunned?1.6:1)*10)/10);
  q.hp=Math.max(0,q.hp-dmg);q.hitT=6;
  addNum(dmg,q.x+q.face*30,q.y-96,stunned?'#ffffff':'#ffe08a');
  burst(q.x+q.face*24,q.y-40,6,['#ffe08a','#ffffff'],1.6,14,1);
  if(q.hp<=0){this.killQ();return}
  if(stunned||q.st==='pounce'||q.resolve>0)return;
  q.stag+=heavy?dmg*1.3:dmg*.8;
  if(q.stag>=32){
   q.stag=0;q.st='stun';q.t=0;q.mv=0;q.resolve=136;
   addWord('ATORDOADA',q.x,q.y-120,'#ffe08a');sfx.heavy()
  }
 },
 qAI(){
  const sc=this,q=sc.q;
  if(!q||q.dead||G.cut||P.dead||q.st==='hide'||q.st==='enter')return;
  q.t++;if(q.hitT>0)q.hitT--;if(q.resolve>0)q.resolve--;
  const dx=P.x-q.x,dy=P.y-q.y,d=Math.hypot(dx,dy)||1;
  const stage=q.hp<=q.max*.3?2:q.hp<q.max*.62?1:0;
  const face=dx<0?-1:1,behind=face!==q.face&&d<120;
  if(q.st==='move'){
   const pace=1.05+stage*.28;
   if(!behind||q.t>26)q.face=face;
   q.mv=d>85||Math.abs(dy)>36;
   if(q.mv){q.x+=dx/d*pace;q.y+=dy/d*pace;q.anim++}
   if(--q.cd<=0||behind&&q.t>6&&q.last!=='tail'){
    const order=behind&&q.last!=='tail'?['tail']:
     stage&&P.guard?['gust','fire','pounce']:
     d<94&&Math.abs(dy)<35?['swipe',stage?'gust':'pounce','fire']:
     ['pounce','fire','gust'];
    const skill=order.find(k=>k!==q.last&&(!q.recent||q.recent!==k)&&(stage||k!=='gust'))||order.find(k=>k!==q.last)||'swipe';
    q.recent=q.last;q.last=q.st=skill;q.t=0;q.mv=0;
    if(skill!=='tail')q.face=face;
    q.px=q.x;q.py=q.y;
    q.tx=clamp(P.x,40,580);q.ty=clamp(P.y,96,280);
    if(skill==='fire')q.tg=Array.from({length:stage+1},(_,i)=>[q.tx+(i-stage/2)*40,q.ty+(i%2?11:-5)]);
    if(skill==='tail'){q.tx=q.x-q.face*clamp(Math.abs(dx),30,97);q.ty=clamp(P.y,q.y-25,q.y+25)}
    if(skill==='pounce')sfx.roar();else sfx.danger()
   }
  }else if(q.st==='swipe'){
   if(q.t===18){
    sfx.swing();sc.rings.push({x:q.x+q.face*44,y:q.y,r:6,max:30,c:'#ff8a5a'});
    if(dx*q.face>0&&d<88&&Math.abs(dy)<30)hurt(14,q.x,q.y-20)
   }
   if(q.t>34)sc.qNext(42-stage*9)
  }else if(q.st==='fire'){
   if(q.t===26){
    sfx.fire();for(const [tx,ty]of q.tg)sc.hz.push(hzNew('qfb',0,0,0,24,q.x+q.face*52,q.y-44,tx,ty))
   }
   if(q.t>40)sc.qNext(44-stage*6)
  }else if(q.st==='pounce'){
   if(q.t>22&&q.t<=38){
    const k=(q.t-22)/16;
    q.x=q.px+(q.tx-q.px)*k;q.y=q.py+(q.ty-q.py)*k;q.z=112*k*(1-k);q.mv=1;q.anim+=2
   }
   if(q.t===38){
    q.z=q.mv=0;sfx.boom();shake(4,14,0,1);chunks(q.x,q.y,10);
    sc.rings.push({x:q.x,y:q.y,r:8,max:46,c:'#ffd0a0'});
    q.missed=dist(P.x,P.y,q.x,q.y)>=44||!hurt(16,q.x,q.y)
   }
   if(q.t>40){
    if(q.missed){q.st='stun';q.t=0;q.stag=0;q.resolve=124}
    else sc.qNext(38)
   }
  }else if(q.st==='stun'){
   if(q.t>58-stage*7)sc.qNext(21)
  }else if(q.st==='tail'){
   if(q.t===22){sfx.swing();if(dist(P.x,P.y,q.tx,q.ty)<28)hurt(12,q.tx,q.ty)}
   if(q.t>36){q.face=face;sc.qNext(35)}
  }else if(q.st==='gust'){
   if(q.t===30){
    sfx.roar();
    for(let i=-1;i<=1;i++)sc.hz.push(hzNew('shard',q.tx+q.face*42,q.ty+i*35,-Math.abs(i)*8,40))
   }
   if(q.t>30&&q.t<54){
    move(P,q.face*(P.guard?.4:2.25),0,sc);
    if(!(q.t%3))part({x:q.x+rnd(-20,20),y:q.y-rnd(10,50),vx:q.face*4,vy:-.1,l:20,L:20,c:'#d8e8f0',s:1,g:0})
   }
   if(q.t>60)sc.qNext(34)
  }
  q.x=clamp(q.x,40,580);q.y=clamp(q.y,96,280)
 },
 qNext(cd){const q=this.q;q.st='move';q.t=0;q.cd=cd},
 async killQ(){const sc=this,q=sc.q;q.dead=true;G.cut=true;hzClear(sc.hz);G.hitstop=6;G.slow=Math.max(G.slow,30);sc.imp=8;MUS.sting();sfx.explode();sfx.boom();flash('#ffffff',1);shake(10,40,0,1);for(let i=0;i<4;i++)chunks(q.x+rnd(-30,30),q.y,10);sc.crater={x:q.x,y:q.y,r:0};
  G.bossBar=null;G.prog.c2boss=1;gainXP(150,q.x,q.y-90);sc.drops.push({x:q.x+30,y:q.y+10,k:'frag',t:0},{x:q.x-30,y:q.y+12,k:'erva',t:0});for(let i=0;i<30;i++){sc.crater.r=Math.min(48,sc.crater.r+2);await wait(1)}
  if(P.y<q.y+4&&Math.abs(P.x-q.x)<110){const tx=clamp(P.x,q.x-70,q.x+70),ty=Math.min(sc.R.H-24,q.y+34);if(!sc.voidAt(tx,ty))await placeP(tx,ty,1.8)}
  await narr('A fera estava morta antes do sangue respingar.');sc.post()},
 /* a conta chega: segurar a GUARDA força o Fluxo de volta para o peito */
 async post(){const sc=this;MUS.stop(.5);P.risk=85;P.eyesV=true;P.shiver=true;P.buffT=0;sc.speedMul=1;G.climax=false;await zoomTo(2,P.x,P.y-16,20,.6,'20,0,30');await narr('A conta chegou.');
  wprompt('guard',P,'SEGURE');G.cut=false;sc.supp=true;await until(()=>{const hold=inp.h('guard');P.risk=clamp(P.risk+(hold?-.6:.22),0,100);if(G.t%5===0)part({x:P.x+rnd(-8,8),y:P.y-rnd(10,30),vx:0,vy:-.5,l:24,L:24,c:pick(['#8d8a94','#6c6873']),s:1,g:0});if(P.risk<30)P.eyesV=false;return P.risk<=0});
  sc.supp=false;WP=null;G.cut=true;P.shiver=false;P.eyesV=false;G.prog.hand=1;await narr('Os olhos voltaram a ser castanhos.');await narr('A mão direita formigava. Dormente.');await zoomReset(16);
  /* os mentores chegam pela borda leste */
  MUS.state('psico',2);const lu=mk('lucios',600,190,{face:'s',flip:true}),ji=mk('jinichi',612,214,{face:'s',flip:true});sc.lu=lu;sc.ji=ji;sc.actors.push(lu,ji);walkTo(lu,P.x+40,P.y-4,1);await walkTo(ji,P.x+56,P.y+16,1);
  await say('lucios','— É bom, não é?','cold');await say('hakkai','— Hã?','shock');
  await say('lucios','— O Fluxo subindo da espinha até as mãos. Você sobreviveu ao próprio poder.','n');
  await say('lucios','— Mas foi desespero com sorte. Não experiência.','cold');
  await say('jinichi','— Deixa que eu mostro. Foca a visão, Hakkai. Olha a energia.','n');
  sc.aura=1;sfx.violet(.5);await zoomTo(2,ji.x,ji.y-20,16,.5,'20,0,0');await say('hakkai','— O que é isso...?','shock');
  await say('jinichi','— Tensão Passiva. Eu vivo assim vinte e quatro horas. Força, velocidade, reflexo: sempre prontos.','grin');await zoomReset(12);
  await say('lucios','— Você é o portador da 3ª Relíquia. Existem mais doze. Eu vou fazer você dominar a sua.','cold');
  await say('jinichi','— E arruma roupa nova. Você parece saído de um moedor de carne.','grin');
  await say('lucios','— Vamos para Belt. A corrente fica a leste.','n');sc.aura=0;
  walkTo(lu,640,190,1.2);walkTo(ji,640,214,1.2);await wait(70);sc.actors=sc.actors.filter(a=>a!==lu&&a!==ji);sc.lu=sc.ji=null;G.cut=false;obj(c2Obj(sc));saveCk('c2room',{id:'covil',at:[P.x,P.y]})},
 /* barreira de Tensão antes do covil: empurra de volta sem travar o jogo */
 reject(ex){const sc=this;POST.gateKick();move(P,-18,0,sc);shake(2.5,10,-1,0);sfx.thud(.9);sfx.danger();sc.rings.push({x:sc.R.W-8,y:P.y,r:6,max:50,c:'#b45cff'});sc.gatePulse=30;
  if(!sc.rejT||G.t-sc.rejT>150){sc.rejT=G.t;const V=progView();if(!G.prog.seen.bossgate){G.prog.seen.bossgate=1;bark('hakkai','— Essa pressão... tem algo enorme ali. Ainda não aguento.',170)}toast('NÍVEL '+C2BOSS+' PARA ENTRAR NO COVIL · VOCÊ: NÍVEL '+V.lv)}},
 /* A corrente fica livre após a Quimera. */
 async gate(){
  G.cut=true;await say('lucios','— Agora sim. Mantenha a Tensão nos pés.','n');await fadeTo(1,30);go('c2chain',{})},
 update(){const sc=this;sc.t++;if(sc.imp>0)sc.imp--;if(sc.camLock){cam.x=sc.camLock.x;cam.y=sc.camLock.y}
  if(sc.supp){updActors(sc);camFollow(sc,P.x,P.y-30,.1)}else{updPlayer(sc);updActors(sc);updInts(sc);if(!sc.camLock){const f=sc.focus||P;camFollow(sc,f.x,f.y-30,.1)}}
  if(!G.cut){for(const e of sc.en)if(!e.dead)c2Ai(sc,e);keep(sc.en,e=>!e.dead,ENP);sc.qAI();c2Balance(sc);c2Hazards(sc)}
  for(const p of sc.ep){p.t++;p.x+=p.vx;p.y+=p.vy;if(p.t%3===0)spawnPt(p.x,p.y,0,0,10,10,'#3aff8a',1,0,0);if(!p.dead&&!G.cut&&dist(p.x,p.y,P.x,P.y-12)<8){if(hurt(6,p.x,p.y))p.dead=true}}keep(sc.ep,p=>!p.dead&&p.t<150,EPP);
  for(let i=sc.hz.length;i--;){const h=sc.hz[i];h.t++;if(h.t<0)continue;
   if(h.k==='qfb'){const k=h.t/h.T;h.x=h.sx+(h.tx-h.sx)*k;h.y=h.sy+(h.ty-h.sy)*k-Math.sin(k*Math.PI)*36;if(h.t%2===0)spawnPt(h.x,h.y,rnd(-.3,.3),-.3,14,14,G.t&2?'#3ad8ff':'#bff4ff',2,0,1);if(h.t>=h.T){hzDel(sc.hz,i);sfx.boom();shake(2.5,10,0,1);burst(h.tx,h.ty,18,['#3ad8ff','#bff4ff','#ffffff'],2.4,22,2);sc.rings.push({x:h.tx,y:h.ty,r:4,max:30,c:'#7fe0ff'});if(dist(P.x,P.y,h.tx,h.ty)<20)hurt(12,h.tx,h.ty)}}
   else if(h.k==='shard'||h.k==='rain'){if(h.t>=h.T){hzDel(sc.hz,i);sfx.glass();burst(h.x,h.y,12,h.k==='rain'?['#b48aff','#e8c4ff']:['#e8fff8','#9ae8d8'],2,18,1);if(dist(P.x,P.y,h.x,h.y)<18){if(hurt(9,h.x,h.y)&&h.k==='rain')P.ten=Math.max(0,P.ten-10)}}}
   else if(h.k==='gust'){if(h.t<h.T&&h.t>40){move(P,h.dx*2.2,h.dy*2.2,sc);for(const e of sc.en)if(e.k==='corvo')e.x+=h.dx}if(h.t>=h.T)hzDel(sc.hz,i)}}
  for(let i=sc.rings.length;i--;){const r=sc.rings[i];r.r+=2.4;if(r.r>r.max)sc.rings.splice(i,1)}
  for(const d of sc.drops){d.t++;if(!d.got&&d.t>20&&dist(d.x,d.y,P.x,P.y)<12){d.got=1;giveItem(d.k)}}sc.drops=sc.drops.filter(d=>!d.got);
  for(const fl of sc.flowers){if(fl.t>0)fl.t--;else if(P.moving&&!G.cut&&Math.abs(P.x-fl.x)<6&&Math.abs(P.y-fl.y)<5){fl.t=40;A.tone(1800+Math.random()*1400,.06,'triangle',.02);part({x:fl.x,y:fl.y-3,vx:0,vy:-.4,l:14,L:14,c:'#ffffff',s:1,g:0,add:1})}}
  if(sc.trilha)ECOS.update(sc);
  if(sc.watchSerpes&&!G.cut&&P.x>200)sc.seeSerpes();
  if(!G.cut&&sc.id==='corrente'&&P.x>418&&!sc.gating){sc.gating=1;sc.gate().then(()=>{sc.gating=0})}
  /* saídas */
  if(!G.cut&&!sc.leaving){const R=sc.R;for(const ex of R.exits){if(ex.lock==='boss'&&!G.prog.c2boss)continue;if(sc.q&&!sc.q.dead&&sc.q.st!=='hide')continue;
    const hit=ex.side==='e'?P.x>R.W-12:ex.side==='w'?P.x<12:ex.side==='n'?P.y<14&&Math.abs(P.x-ex.x)<ex.w/2:P.y>R.H-14&&Math.abs(P.x-ex.x)<ex.w/2;
    if(hit&&sc.id==='ecos'&&ex.to==='t3'&&!G.prog.c2boss&&levelBarrier(sc,'Ponte de Corda',accessLv.bridge))break;
    if(hit&&ex.need==='boss'&&!G.prog.c2boss&&progView().lv<C2BOSS){sc.reject(ex);break}
    if(hit){sc.leaving=1;G.cut=true;(async()=>{await fadeTo(1,10);go('c2room',{id:ex.to,at:ex.at,side:ex.side})})();break}}}},
 draw(){const sc=this,R=sc.R,w=VIEW.w,h=VIEW.h;viewBegin();c2Sky(w,h,G.t);SCENERY.gulf(w,h,G.t);worldBegin();if(sc.trilha){ctx.drawImage(R.cv,0,0);ECOS.draw(sc)}else SCENERY.draw(R.cv,R.id);
  if(R.chain&&C2.link){const L=C2.link,sw=Math.sin(G.t*.03)*1.5;for(let i=15;i>=0;i--){const x=452+i*13,y=190-i*10+Math.sin(i*.5+G.t*.03)*sw;ctx.save();ctx.translate(Math.round(x),Math.round(y));ctx.rotate(-.66);if(i&1){ctx.fillStyle='#24222c';ctx.fillRect(-8,-2,16,4);ctx.fillStyle='#6a6880';ctx.fillRect(-8,-2,16,1)}else ctx.drawImage(L,-8,-6);ctx.restore()}}
  if(R.spring){const[x,y]=R.spring;LUZ.pool(x,y,41,16,true);for(let i=0;i<3;i++){const k=((G.t*.02+i/3)%1);ctx.strokeStyle=`rgba(200,255,255,${.5*(1-k)})`;ctx.beginPath();ctx.ellipse(x,y,6+k*34,3+k*14,0,0,7);ctx.stroke()}ctx.globalCompositeOperation='lighter';glow(x,y-6,40,'#7ae8e8',.35);ctx.globalCompositeOperation='source-over'}
  if(R.chest&&!G.prog.c2chest){const[x,y]=R.chest;if(C2.chest)blit(C2.chest,x-12,y-15);else{ctx.fillStyle='#3a2a1c';ctx.fillRect(x-10,y-10,20,12)}if((G.t>>4)&1){ctx.fillStyle='#fff6c8';ctx.fillRect(x+6,y-18,1,1)}}
  if(sc.crater){const r=sc.crater;ctx.fillStyle='#120e18';ctx.beginPath();ctx.ellipse(r.x,r.y,r.r,r.r*.42,0,0,7);ctx.fill()}
  for(const fl of sc.flowers){if(fl.x<cam.x-5||fl.x>cam.x+w+5||fl.y<cam.y-5||fl.y>cam.y+h+5)continue;ctx.fillStyle=fl.c;ctx.fillRect(fl.x,fl.y-2,1,2);ctx.fillRect(fl.x-1,fl.y-3,3,1);if((G.t+fl.x)%60<30){ctx.fillStyle='#fff';ctx.fillRect(fl.x,fl.y-4,1,1)}}
  for(const d of sc.drops){const b=Math.sin(d.t*.15)*2;ctx.drawImage(ICOC(d.k),Math.round(d.x-6),Math.round(d.y-14+b));ctx.globalCompositeOperation='lighter';glow(d.x,d.y-8,10,'#fff6c8',.4);ctx.globalCompositeOperation='source-over'}
  TELE.mark(c2TeleHz,sc);
  if(sc.id==='t4'&&!G.prog.c2boss&&progView().lv<C2BOSS){const gp=sc.gatePulse>0?sc.gatePulse--:0;for(let yy=140;yy<280;yy+=3){const w=Math.sin(yy*.15+G.t*.12)*3;ctx.globalAlpha=.25+.15*Math.sin(yy*.3-G.t*.2)+gp/40;ctx.fillStyle=(yy+G.t)%12<6?'#b45cff':'#e5b8ff';ctx.fillRect(R.W-14+w,yy,2,2)}ctx.globalAlpha=QAL;POST.gateAt(R.W-12,P.y-14,.55+gp/30)}
  const q=sc.q;
  for(const r of sc.rings){ctx.strokeStyle=r.c;ctx.globalAlpha=QAL-r.r/r.max;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(r.x,r.y,r.r,r.r*.5,0,0,7);ctx.stroke();ctx.globalAlpha=QAL;ctx.lineWidth=1}
  if(sc.ji)sc.ji.aura=sc.aura;
  sortDraw(sc.actors,sc.props,sc.en,q&&q.st!=='hide'?q:null);
  if(q&&!q.dead&&!G.cut&&P.y<=q.y+3&&P.y>q.y-86&&Math.abs(P.x-q.x)<84){
   const sprite=frameOf(P);
   ctx.save();ctx.translate(Math.round(P.x),Math.round(P.y));if(P.flip)ctx.scale(-1,1);
   ctx.globalAlpha=.66;ctx.drawImage(silhouette(sprite,'#8dfff3'),-sprite.width/2,-FY);
   ctx.globalAlpha=.83;ctx.drawImage(sprite,-sprite.width/2,-FY);ctx.restore()
  }
  if(q&&q.eyes&&q.st==='hide'){ctx.globalCompositeOperation='lighter';glow(462,54,8,'#ff2a2a',.9);glow(478,54,8,'#ff2a2a',.9);ctx.globalCompositeOperation='source-over'}
  for(const hz of sc.hz)if(hz.k==='qfb'&&hz.t>=0){ctx.globalCompositeOperation='lighter';glow(hz.x,hz.y,14,'#3ad8ff',.9);STAGE.sparks(hz.x,hz.y,13,'#63ddff',G.t,9);ctx.globalCompositeOperation='source-over';ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(hz.x,hz.y,3,0,7);ctx.fill()}
  for(const p of sc.ep){ctx.fillStyle='#3aff8a';ctx.beginPath();ctx.arc(p.x,p.y,2.5,0,7);ctx.fill();ctx.globalCompositeOperation='lighter';glow(p.x,p.y,7,'#3aff8a',.6);ctx.globalCompositeOperation='source-over'}
  if(P.balT>0){const k=P.balT/45;ctx.strokeStyle='#ffe08a';ctx.lineWidth=2;ctx.beginPath();ctx.arc(P.x,P.y-20,16,-1.57,-1.57+6.28*k);ctx.stroke();ctx.lineWidth=1}
  c2Ghosts(sc.ghosts);drawPts();
  const L=[{x:P.x,y:P.y-20,r:60,a:.5}];if(P.buffT>0||P.risk>40)L.push({x:P.x,y:P.y-18,r:44,a:.8,c:P.buffT>0?'#ffd06a':'#b45cff',ca:.16});if(R.spring)L.push({x:R.spring[0],y:R.spring[1],r:70,a:.8,c:'#7ae8e8',ca:.15});for(const hz of sc.hz)if(hz.k==='qfb'&&hz.t>=0)L.push({x:hz.x,y:hz.y,r:50,a:.8,c:'#3ad8ff',ca:.25});
  lighting('rgba(6,30,26,.1)',L);viewBegin();c2Rain(w,h);if(R.rain)c2Rain(w,h);fogLayer(G.t*.15,h*.62,.045,90);ctx.globalCompositeOperation='soft-light';ctx.fillStyle='rgba(40,200,140,.07)';ctx.fillRect(0,0,w,h);ctx.globalCompositeOperation='source-over';
  if(sc.trilha)ROTAS.mini(sc);
  if(sc.imp>0){const inv=sc.imp%2===0;ctx.fillStyle=inv?'#000':'#fff';ctx.fillRect(0,0,w,h);worldBegin();const fr=frameOf(P);ctx.drawImage(silhouette(fr,inv?'#fff':'#000'),Math.round(P.x-fr.width/2),Math.round(P.y-FY));if(q&&C2I.q_dead_0){const cf=C2I.q_dead_0;ctx.save();ctx.translate(Math.round(q.x),Math.round(q.y));if(q.face<0)ctx.scale(-1,1);ctx.drawImage(silhouette(cf,inv?'#fff':'#000'),QA.body[0],QA.body[1]);ctx.restore()}viewBegin()}}};
/* objetivo curto, lido do progresso único */
function c2Obj(sc){const V=progView();if(!G.prog.c2boss&&V.lv<C2BOSS&&sc.id!=='covil')return'Cace nas ilhas · covil: nível '+C2BOSS+' (você: '+V.lv+')';if(sc.id==='corrente')return 'Atravesse a corrente — leste';if(G.prog.c2boss)return'A corrente — leste do covil';return sc.id==='covil'?'':'Siga a trilha — leste'}
/* Equilíbrio de Tensão: com a Tensão cheia, segurar PULSO até assentar o Fluxo; 10 s mais rápido e com o dobro de dano */
function c2Balance(sc){if(P.buffT>0){P.buffT--;sc.speedMul=1.5;P.ten=P.buffT/6;G.tenLabel=Math.ceil(P.buffT/60)+'s';if(P.moving&&G.t%3===0)ghost(P);if(G.t%4===0)part({x:P.x+rnd(-6,6),y:P.y-rnd(6,34),vx:0,vy:-.6,l:16,L:16,c:pick(['#ffd06a','#e5b8ff']),s:1,g:0,add:1});
  if(P.buffT===0){sc.speedMul=1;G.tenLabel=null;P.eyesV=false;P.band=true;P.ten=0;addWord('O FLUXO ASSENTOU',P.x,P.y-52,'#cfd6e4');sfx.fizzle()}return}
 if(P.ten>=100&&!G.prog.seen.bal){G.prog.seen.bal=1;wprompt('pulse',P,'SEGURE');bark('hakkai','— Se eu segurar o Fluxo no ponto certo...',150)}
 if(inp.h('pulse')&&P.ten>=100){P.balT=(P.balT||0)+1;sc.speedMul=.4;if(P.balT%6===0){sfx.heart();part({x:P.x+rnd(-24,24),y:P.y-rnd(0,40),vx:0,vy:0,l:12,L:12,c:'#ffe08a',s:1,g:0,add:1})}
  if(P.hurtT>0){P.balT=0;P.ten=70;sc.speedMul=1;addWord('DESEQUILIBROU',P.x,P.y-52,'#ff8aa0');sfx.fizzle();return}
  if(P.balT>=45){P.balT=0;P.buffT=600;G.prog.c2bal=1;WP=null;P.eyesV=true;P.band='hot';sc.speedMul=1.5;sfx.violet(1);MUS.sting();flash('#fff6c8',.5);shake(3,14);sc.rings.push({x:P.x,y:P.y-10,r:6,max:60,c:'#ffe08a'});addWord('EQUILÍBRIO DE TENSÃO',P.x,P.y-56,'#ffe08a')}}
 else{if(P.balT>0){P.balT=0;sc.speedMul=1}if(inp.p('pulse')&&(!sc.balMsg||G.t-sc.balMsg>90)){sc.balMsg=G.t;addWord(P.ten<100?'TENSÃO INCOMPLETA':'SEGURE',P.x,P.y-52,'#bbb');sfx.fizzle()}}}
/* perigos: rajadas de vento na ponte, chuva fantasma concentrada na planície */
function c2Hazards(sc){const R=sc.R;if(R.wind&&sc.t%300===120){const dy=Math.random()<.5?1:-1;sc.hz.push(hzNew('gust',0,0,0,90,0,0,0,0,-.7,dy*.5));sfx.danger();A.noise(.8,.08,600)}
 if(R.rain&&sc.t%150===60)for(let i=0;i<3;i++)sc.hz.push(hzNew('rain',clamp(P.x+rnd(-60,60),20,R.W-20),clamp(P.y+rnd(-40,40),70,R.H-40),-i*12,50))}
/* fim deste trecho jogável; Belt, a caçada e Julios vêm nos próximos */
function c2BlockEnd(){const V=progView();G.prog.c2b1=1;
 openMenu({title:'CAPÍTULO 2 · AS ILHAS DE PSICO',sub:'BELT VEM A SEGUIR',stats:[['NÍVEL',V.lv],['MÃO DIREITA',G.prog.hand?'SOBRECARGA':'OK'],['QUEDAS',G.stats.deaths]],
  items:[{t:'CONTINUAR EXPLORANDO',fn:()=>{closeMenu();go('c2room',{id:'corrente',at:[300,190]})}},{t:'TÍTULO',fn:()=>go('title')}]})}
function startC2(ck){A.init();closeMenu();if(!P)newPlayer();if(!G.prog||ck){G.prog=newProg();if(ck&&ck.prog)G.prog=Object.assign(newProg(),JSON.parse(JSON.stringify(ck.prog)))}if(!G.stats)G.stats=newStats();resetPlayerFlags();P.hpMax=hpBase();P.hp=P.hpMax;P.ten=0;G.fade=1;go('c2room',{id:'t1',opening:true})}
