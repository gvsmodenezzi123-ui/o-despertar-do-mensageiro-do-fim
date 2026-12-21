/* =====================================================================
   c2_belt.js — Capítulo 2, Bloco 2: a Corrente Invisível e a cidade de Belt
   (livro, cap. 3: travessia, chegada, alfaiataria, beco dos potes de alma)
   ===================================================================== */
/* roupa nova de Hakkai (alfaiataria): camisa branca, sobretudo preto com metal na gola, calça militar preta, botas marrons */
SPEC.hakkai_belt=Object.assign({},SPEC.hakkai,{top:RMP('#4a4a58','#2a2a34','#18181e','#0a0a0e'),shirt:RMP('#ffffff','#eceef2','#b8bcc8','#80848e'),pants:RMP('#3a3a44','#24242c','#16161a','#0a0a0c'),
 cloth:RMP('#4a4a58','#2a2a34','#18181e','#0a0a0e'),shoe:RMP('#a8743e','#744a24','#4a2c14','#221208'),acc:RMP('#e8eaf0','#b8bcc8','#7a808c','#40444c'),trim:PK('#c8ccd8'),out:'tactical'});
/* cidadãos de Belt (sobretudos pesados) e o coletor de almas (andrajos) */
{const cit=(b,top,hair)=>Object.assign({},SPEC[b],{top:RMP(...top),hair:RMP(...hair),out:'coat'});
 SPEC.belt1=cit('ped1',['#5a4a3a','#3e3228','#2a2018','#14100c'],['#3a2a20','#24180e','#160e08','#0a0604']);
 SPEC.belt2=cit('ped3',['#3a4a5a','#28323e','#1a2028','#0c1014'],['#8a8a92','#5a5a62','#3a3a40','#1e1e22']);
 SPEC.belt3=cit('ped1',['#5a2a2a','#3e1c1c','#281212','#140808'],['#1a1a1e','#101014','#08080a','#000000']);
 SPEC.coletor=Object.assign({},SPEC.ped0,{top:RMP('#6a6050','#4a4236','#2e2a22','#16140f'),pants:RMP('#4a4034','#2e281e','#1e1a14','#0e0c08'),hair:RMP('#4a4448','#2a262a','#1a1618','#0a080a'),out:'coat'})}

/* ---------------- A CORRENTE INVISÍVEL ---------------- */
const CHN={W:1560,H:320,y0:160};
const chY=x=>CHN.y0+Math.sin(x/230)*26+Math.sin(x/97)*6;
SCN.c2chain={enter(a){resetPlayerFlags();c2Init();const sc=this;sc.camPad=.5;sc.mapW=CHN.W;sc.mapH=CHN.H;sc.bounds={x:8,y:40,w:CHN.W-16,h:CHN.H-60};sc.solids=[];sc.props=[];sc.combat=false;sc.noPulse=true;
  P.x=36;P.y=chY(36);P.face='r';P.flip=false;P.z=0;P.hidden=false;P.alpha=null;sc.ck=36;sc.t=0;sc.wind={st:'calm',t:0,next:200,dir:1};sc.fall=null;sc.wave=0;sc.done=false;
  sc.lu=mk('lucios',60,chY(60)+2,{face:'r'});sc.ji=mk('jinichi',84,chY(84)-2,{face:'r'});sc.actors=[P,sc.lu,sc.ji];
  G.hud=true;MUS.state('psico',1);camSnap(sc,P.x,P.y-30);G.fade=1;saveCk('c2chain',{});
  (async()=>{G.cut=true;await fadeTo(0,30);await narr('Diante deles, o nada. E uma corrente de elos do tamanho de casas.');
   await say('lucios','— Vamos para Belt, a oeste de Psico. Preciso comprar um item para a fenda.','n');
   await say('jinichi','— Vamos subir.','grin');sc.ji.z=0;for(let i=0;i<24;i++){sc.ji.x+=3;sc.ji.y=chY(sc.ji.x)-2;sc.ji.z=Math.sin(i/24*Math.PI)*18;await wait(1)}sc.ji.z=0;
   await say('hakkai','— Eu vou cair... eu com certeza vou cair.','fear');
   await say('lucios','— Mantenha a Tensão Passiva, mesmo que desleixada. Prenda os pés com o Fluxo.','cold');await say('lucios','— Se cair, considere isso sua última lição.','cold');
   G.cut=false;obj('Atravesse a corrente até Belt');hint(TOUCH?'Segure GUARDA quando o vento vier':'Segure SHIFT quando o vento vier');setTimeout(()=>hint(''),5000)})()},
 update(){const sc=this;sc.t++;sc.wave=(sc.wave+5)%(CHN.W+400);
  if(sc.fall){const f=sc.fall;f.t++;P.y+=f.vy;f.vy+=.25;P.alpha=Math.max(0,1-f.t/30);if(f.t===34){G.fade=1;P.x=sc.ck;P.y=chY(sc.ck);P.alpha=null;camSnap(sc,P.x,P.y-30);sc.wind.st='calm';sc.wind.next=200;sc.fall=null;fadeTo(0,18);sfx.thud(1);toast('De volta ao último elo')}camFollow(sc,P.x,P.y-30,.1);return}
  const W_=sc.wind;if(!G.cut){W_.t++;if(W_.st==='calm'&&W_.t>W_.next){W_.st='warn';W_.t=0;W_.dir=Math.random()<.5?-1:1;sfx.warn()}else if(W_.st==='warn'&&W_.t>60){W_.st='gust';W_.t=0;A.noise&&A.noise(.5,.15,500)}else if(W_.st==='gust'&&W_.t>72){W_.st='calm';W_.t=0;W_.next=150+Math.random()*130}}
  const anchor=inp.h('guard')&&!G.cut;sc.speedMul=anchor?.45:1;updPlayer(sc);
  if(!G.cut&&W_.st==='gust'&&!anchor)P.y+=W_.dir*1.05;
  if(!G.cut&&W_.st==='warn'&&G.t%2===0)part({x:cam.x+rnd(0,VIEW.w),y:P.y+rnd(-60,40),vx:0,vy:W_.dir*2.4,l:20,L:20,c:'#d8fff0',s:1,g:0});
  if(!G.cut&&W_.st==='gust'&&G.t%1===0)part({x:cam.x+rnd(0,VIEW.w),y:P.y+rnd(-80,60),vx:rnd(-.4,.4),vy:W_.dir*4,l:16,L:16,c:'#ffffff',s:1,g:0});
  if(anchor&&G.t%3===0)part({x:P.x+rnd(-5,5),y:P.y,vx:0,vy:-.2,l:14,L:14,c:'#b45cff',s:1,g:0,add:1});
  /* checkpoints a cada 180 px de elo */
  if(P.x>sc.ck+180)sc.ck=Math.floor(P.x/180)*180+36;
  /* caiu da corrente? */
  if(!G.cut&&Math.abs(P.y-chY(P.x))>13&&P.x>70&&P.x<CHN.W-70){sc.fall={t:0,vy:.5};sfx.fall?sfx.fall():sfx.hurt();G.stats.deaths=(G.stats.deaths||0);shake(2,10);return}
  P.y=clamp(P.y,chY(P.x)-16,chY(P.x)+16);
  /* mentores avançam na frente */
  for(const m of[sc.lu,sc.ji]){const tx=Math.min(CHN.W-30,Math.max(m.x,P.x+(m===sc.ji?70:36)));if(!G.cut&&tx>m.x+1){m.x+=Math.min(1.3,tx-m.x);m.moving=true;m.anim++;m.face='r';m.flip=false}else m.moving=false;m.y=chY(m.x)+(m===sc.ji?-2:2)}
  updActors(sc);camFollow(sc,P.x+40,P.y-30,.1);
  if(!sc.done&&P.x>CHN.W-60){sc.done=true;(async()=>{G.cut=true;obj('');await narr('Passo a passo, a disciplina venceu o vazio.');await fadeTo(1,30);go('belt',{arrive:true})})()}},
 draw(){const sc=this,w=VIEW.w,h=VIEW.h;viewBegin();c2Sky(w,h,G.t);worldBegin();
  /* plataformas das pontas */
  for(const[x0,x1]of[[-40,72],[CHN.W-72,CHN.W+40]]){ctx.fillStyle='#24573c';ctx.fillRect(x0,chY(Math.max(0,x0))-40,x1-x0,80);ctx.fillStyle='#306c48';ctx.fillRect(x0,chY(Math.max(0,x0))-40,x1-x0,3);ctx.fillStyle='#2d1f1c';ctx.fillRect(x0,chY(Math.max(0,x0))+40,x1-x0,26);ctx.fillStyle='#1a1726';ctx.fillRect(x0+8,chY(Math.max(0,x0))+66,x1-x0-16,14)}
  /* elos translúcidos: só ficam nítidos quando o Fluxo passa (onda) ou perto de Hakkai */
  for(let x=0;x<CHN.W;x+=30){const y=chY(x),wv=Math.exp(-((x-sc.wave+200)**2)/9000),near=Math.max(0,1-Math.abs(x-P.x)/90),a=.16+wv*.6+near*.35;
   ctx.globalAlpha=Math.min(1,a);ctx.lineWidth=3;ctx.strokeStyle=(x/30)%2?'#9fe8ff':'#d8fff8';ctx.beginPath();if((x/30)%2)ctx.ellipse(x,y,17,9,0,0,7);else{ctx.moveTo(x-14,y);ctx.lineTo(x+14,y)}ctx.stroke();
   ctx.lineWidth=1;ctx.strokeStyle='#ffffff';ctx.globalAlpha=Math.min(1,a*.6);ctx.beginPath();ctx.ellipse(x,y-1,(x/30)%2?15:12,(x/30)%2?7:1,0,Math.PI,0);ctx.stroke()}
  ctx.globalAlpha=1;ctx.lineWidth=1;
  sortDraw(sc.actors);drawPts();
  if(sc.wind.st==='warn'){viewBegin();ctx.globalAlpha=.25+.2*Math.sin(G.t*.4);ctx.fillStyle='#d8fff0';const yy=sc.wind.dir>0?0:VIEW.h-6;ctx.fillRect(0,yy,VIEW.w,6);ctx.globalAlpha=1}
  viewBegin();fogLayer(G.t*.3,VIEW.h*.7,.12,90)}};

/* ---------------- BELT ---------------- */
const BELT={W:1200,H:440,BASE:196,CANAL:376,TAILOR:[355,206],TAVERN:[650,206],ALLEY:[900,948],grates:[[180,240],[520,330],[780,245],[1080,330]],chim:[[93,33],[256,29],[375,29],[420,18],[566,36],[659,18],[767,50],[789,20],[903,18],[977,21],[1093,53],[1162,46]]};
function beltReady(){return C2.envNew&&C2ENV.belt&&C2ENV.belt_m}
SCN.belt={enter(a){resetPlayerFlags();c2Init();c2UseEnv();const sc=this;sc.camPad=.5;sc.mapW=BELT.W;sc.mapH=BELT.H;sc.bounds={x:4,y:56,w:BELT.W-8,h:BELT.CANAL-56};sc.solids=[];sc.combat=false;sc.noPulse=true;sc.t=0;
  if(!sc.alpha&&beltReady()){const d=C2ENV.belt_m.getContext('2d').getImageData(0,0,BELT.W,BELT.H).data;sc.alpha=new Uint8Array(BELT.W*BELT.H);for(let i=0;i<sc.alpha.length;i++)sc.alpha[i]=d[i*4]>127?1:0}
  sc.voidAt=(x,y)=>{if(!sc.alpha)return y<BELT.BASE+6||y>BELT.CANAL-12;const xi=x|0,yi=y|0;if(xi<0||yi<0||xi>=BELT.W||yi>=BELT.H)return true;return!sc.alpha[yi*BELT.W+xi]};
  if(G.prog.c2outfit)P.id='hakkai_belt';
  sc.props=[];for(const x of[120,270,460,610,760,880,1020,1150])sc.props.push(propObj(C2ENV.gaslamp||PROP.lamp,x-6,BELT.BASE+16-50,{base:BELT.BASE+16}));
  for(const x of[60,330,700,1000])sc.props.push(propObj(C2ENV.gaslamp||PROP.lamp,x-6,BELT.CANAL-14-50,{base:BELT.CANAL-14}));
  sc.ji=mk('jinichi',60,262,{face:'r'});sc.lu=mk('lucios',40,290,{face:'r'});
  sc.cit=[mk('belt1',300,300,{face:'l'}),mk('belt2',700,250,{face:'r'}),mk('belt3',1000,300,{face:'l'}),mk('belt1',520,230,{face:'r'})];for(const c of sc.cit){c.home=c.x;c.dir=c.face==='l'?-1:1;c.speed=.5}
  sc.actors=[P,sc.ji].concat(sc.cit);if(!G.prog.c2belt)sc.actors.push(sc.lu);
  sc.col=null;sc.puffs=[];
  P.x=a.at?a.at[0]:30;P.y=a.at?a.at[1]:270;P.face='r';P.hidden=false;camSnap(sc,P.x,P.y-30);G.hud=true;MUS.state('explore',1);saveCk('belt',{at:[P.x,P.y]});G.fade=1;
  const door=async n=>{G.cut=true;sfx.door();await fadeTo(1,16);go(n,{})};
  sc.ints=[{x:BELT.TAILOR[0],y:BELT.TAILOR[1],r:22,label:'Entrar na alfaiataria',fn:()=>door('beltTailor')},
   {x:BELT.TAVERN[0],y:BELT.TAVERN[1],r:22,label:'Entrar na taverna',fn:()=>door('beltTav')},
   {a:sc.cit[0],r:24,label:'Falar',fn:async()=>{await say('belt1','— Engrenagens debaixo da rua. Elas nunca param. Nem à noite.','n');talkOnce('belt_c1',5)}},
   {a:sc.cit[1],r:24,label:'Falar',fn:async()=>{await say('belt2','— Postes a gás e resíduo de Fluxo. Brilham amarelo, mas cheiram a defunto.','n');talkOnce('belt_c2',5)}},
   {a:sc.cit[2],r:24,label:'Falar',fn:async()=>{await say('belt3','— Catadores de resíduo? Tem centenas. Não chega perto deles, garoto.','n');talkOnce('belt_c3',5)}}];
  mkFont(sc,452,292,()=>saveCk('belt',{at:[452,318]}));
  if(!G.prog.seen.codexBelt){G.prog.seen.codexBelt=1;G.prog.belt=1}
  sc.night=!!(G.prog.c2roof);sc.inf=null;sc.kio=null;
  if(G.prog.c2roof&&!G.prog.c2docks){sc.kio=mk('quiosque',1000,352,{face:'u'});sc.actors.push(sc.kio);sc.ints.push({a:sc.kio,r:24,label:'Comprar no quiosque',fn:()=>openShop('cais')});
   if(!(G.prog.c2inv||{}).cais){sc.inf=mk('belt3',1140,352,{face:'l'});sc.actors.push(sc.inf);sc.ints.push({a:sc.inf,r:24,label:'Interrogar o estivador',fn:()=>sc.docksInf()})}}
  (async()=>{await fadeTo(0,24);if(a.arrive&&!G.prog.c2belt){G.cut=true;
    await narr('Belt era um espetáculo de contradições.');await narr('Calcário gasto, postes a gás, agulhas góticas furando o céu verde.');
    await say('lucios','— Preciso me separar de vocês por algumas horas. Tenho uma compra a fazer num distrito menos... público.','cold');
    await say('lucios','— Jinichi, leve o garoto para se vestir decentemente. Relógio central, à meia-noite.','cold');
    sc.lu.face='l';sc.lu.flip=true;await walkTo(sc.lu,-30,300,1.4);sc.lu.hidden=true;G.prog.c2belt=1;
    await say('jinichi','— Vem. A alfaiataria fica logo ali.','grin');G.cut=false}
   if(a.hunt&&!G.prog.seen.invIn){G.prog.seen.invIn=1;G.cut=true;await narr('Os minutos seguintes foram uma maratona de frustrações.');await say('jinichi','— Tabernas e o cais. Quem sabe alguma coisa costuma beber ou carregar.','n');G.cut=false}
   obj(beltObj())})()},
 async docksInf(){const sc=this;G.cut=true;await frameOn(sc,[P,sc.inf],2,16);
  await say('hakkai','— Os coletores. Pra onde eles levam os potes?','angry');
  await say('belt3','— Pergunta perigosa pra fazer na beira d’água, garoto.','n');
  await say('belt3','— Já vi carregadores cortando caminho pelos estaleiros desativados, no leste. Sempre depois das nove.','n');
  await say('belt3','— Mas eu não vi nada. Entendeu?','cold');sc.focus=null;await zoomReset(12);
  (G.prog.c2inv||(G.prog.c2inv={})).cais=1;sc.ints=sc.ints.filter(i=>i.a!==sc.inf);gainXP(15);G.cut=false;obj(beltObj());if(G.prog.c2inv.tav)beltInvDone()},
 async tailor(){const sc=this;if(G.prog.c2outfit)return;G.cut=true;obj('');sfx.door();await fadeTo(1,20);
  await narr('Entre rolos de seda e couros exóticos, Hakkai escolheu o que seria sua nova pele.');
  P.id='hakkai_belt';G.prog.c2outfit=1;sc.ints[0].off=true;P.x=BELT.TAILOR[0];P.y=BELT.TAILOR[1]+10;P.face='d';sc.ji.x=P.x+30;sc.ji.y=P.y+4;camSnap(sc,P.x,P.y-30);
  await fadeTo(0,24);await zoomTo(2,P.x,P.y-20,18,.5);await narr('Camisa de linho branco. Sobretudo preto com metal na gola. Botas de couro.');
  await say('jinichi','— Agora sim. Pelo menos não vão te confundir com o lixo da rua.','grin');await zoomReset(12);toast('Visual novo: sobretudo de Belt');gainXP(20);
  G.cut=false;obj('Explore Belt com Jinichi')},
 async alley(){const sc=this;sc.alleyOn=true;G.cut=true;obj('');MUS.state('tension',1.2);P.shiver=true;sfx.heart();
  const c=mk('coletor',924,96,{face:'u'});c.jars=1;sc.col=c;sc.actors.push(c);
  await sc.shotF(c.x,c.y-20);await narr('Um calafrio. O Fluxo Violeta deu um solavanco, como uma bússola achando o norte.');
  await narr('No fundo do beco, um homem magro segurava potes de vidro. Dentro deles, massas pálidas se contorciam.');
  P.shiver=false;await say('hakkai','— Ei! Você!','angry');sfx.dash();walkTo(P,924,150,2.6);await wait(14);
  c.face='d';sfx.blip();await wait(10);sfx.snap&&sfx.snap();for(let i=0;i<40;i++)part({x:c.x+rnd(-8,8),y:c.y-rnd(0,30),vx:rnd(-1.2,1.2),vy:-rnd(.3,1.4),l:40,L:40,c:pick(['#6a6460','#3a3634','#bfe8ff']),s:1,g:-.01});c.hidden=true;sc.col=null;
  await wait(30);P.goal=null;await narr('O corpo dele se desfez como cinza ao vento.');
  await walkTo(sc.ji,P.x+22,P.y+6,2.2);sc.ji.face='s';sc.ji.flip=true;P.face='s';P.flip=false;await frameOn(sc,[P,sc.ji],2,18);await say('jinichi','— Para que esse escândalo? É só um catador de resíduos. Tem centenas em Belt.','n');
  await say('hakkai','— Não era um resíduo qualquer... A alma do meu tio estava num daqueles potes.','cry');
  await say('jinichi','— Seu tio morreu no seu mundo. Como a alma dele viria parar na mão de um catador de Belt?','cold');
  P.risk=Math.max(P.risk,40);await say('hakkai','— Eu não me importo com a lógica! Eu senti a assinatura dele!','angry');
  await say('hakkai','— Ele morreu sem tempo de dizer adeus. Eu não vou deixar que ele sofra enquanto morto.','cry');
  sc.aura=1;sc.ji.aura=1;await say('jinichi','— Você é um pé no saco, sabia?','n');
  await say('jinichi','— Se ele usa dissipação de vento, não foi longe. Mas o Lúcios não pode saber disso.','n');
  await say('jinichi','— Rápido: libertamos quem tiver que libertar e voltamos ao relógio como se nada tivesse acontecido.','grin');sc.ji.aura=0;sc.focus=null;await zoomReset(14);
  G.prog.c2b2=1;gainXP(40);await banner('A CAÇADA EM BELT COMEÇA',140,true);saveCk('belt',{at:[924,200]});await fadeTo(1,40);go('c2flash',{})},
 shotF(x,y){this.focus={x,y:y+40};return zoomTo(2,x,y,20,.55)},
 update(){const sc=this;sc.t++;updPlayer(sc);updActors(sc);updInts(sc);const f=sc.focus||P;camFollow(sc,f.x,f.y-30,.1);
  /* Jinichi acompanha */
  const j=sc.ji;if(!G.cut&&!j.goal){const d=dist(j.x,j.y,P.x,P.y);if(d>44){const dx=P.x-j.x,dy=P.y-j.y,l=Math.hypot(dx,dy);j.x+=dx/l*Math.min(l-40,P.speed*1.05||1.3);j.y+=dy/l*Math.min(l-40,P.speed*1.05||1.3);setFacing(j,dx,dy);j.moving=true;j.anim++}else j.moving=false}
  /* cidadãos passeiam */
  for(const c of sc.cit){if(G.cut){c.moving=false;continue}c.x+=c.dir*c.speed;c.moving=true;c.anim++;c.face=c.dir>0?'r':'l';c.flip=c.dir<0;if(Math.abs(c.x-c.home)>90)c.dir*=-1}
  /* vapor das grelhas e fumaça das chaminés */
  if(sc.t%6===0)for(const[gx,gy]of BELT.grates){if(((sc.t/6)|0)%16<6)part({x:gx+rnd(-8,8),y:gy,vx:rnd(-.15,.15),vy:-rnd(.3,.7),l:70,L:70,c:pick(['#d8dcd8','#b8bcb8','#e8ece8']),s:2,g:-.003})}
  if(sc.t%10===0)for(const[cx,cy]of BELT.chim)part({x:cx+rnd(-2,2),y:cy,vx:rnd(.05,.3),vy:-rnd(.2,.45),l:90,L:90,c:pick(['#4a4a52','#3a3a40','#5a5a62']),s:2,g:-.002});
  /* beco: Jinichi segura antes da roupa nova; depois dispara o evento */
  if(!G.cut&&P.x>BELT.ALLEY[0]&&P.x<BELT.ALLEY[1]&&P.y<BELT.BASE+4){if(!G.prog.c2outfit){if(!sc.nag||sc.t-sc.nag>160){sc.nag=sc.t;bark('jinichi','— Roupa primeiro, Hakkai.',110)}shoveTo(P.x,BELT.BASE+20,14)}else if(!G.prog.c2b2&&!sc.alleyOn)sc.alley()}},
 draw(){const sc=this,w=VIEW.w,h=VIEW.h;viewBegin();c2Sky(w,h,G.t);worldBegin();
  if(beltReady()){bgExtend(C2ENV.belt);ctx.drawImage(C2ENV.belt,0,0)}else{ctx.fillStyle='#5a554c';ctx.fillRect(0,BELT.BASE,BELT.W,BELT.CANAL-BELT.BASE)}
  /* potes de alma do coletor */
  if(sc.col&&!sc.col.hidden){const c=sc.col;for(let i=0;i<4;i++){const jx=c.x-10+i*6,jy=c.y-6+(i%2)*3;ctx.fillStyle='rgba(200,230,255,.35)';ctx.fillRect(jx,jy-7,5,7);ctx.globalCompositeOperation='lighter';glow(jx+2,jy-3,6,'#bfe8ff',.5+.2*Math.sin(G.t*.2+i));ctx.globalCompositeOperation='source-over'}}
  sortDraw(sc.actors,sc.props);drawPts();
  const L=[];for(const p of sc.props)if(p.px!=null)L.push({x:p.px+6,y:p.py+6,r:46,a:.75,c:'#ffd884',ca:.12});else L.push({x:p.x,y:p.y-12,r:44,a:.6,c:'#7ae8e8',ca:.12});L.push({x:P.x,y:P.y-20,r:50,a:.4});if(sc.kio)L.push({x:sc.kio.x,y:sc.kio.y-20,r:40,a:.6,c:'#ffb050',ca:.1});lighting(sc.night?'rgba(6,8,22,.52)':'rgba(10,14,26,.32)',L);
  viewBegin();fogLayer(G.t*.18,VIEW.h*.62,.07,90)}};
function c2Block2End(){const V=progView();openMenu({title:'CAPÍTULO 2 · BELT',sub:'A CAÇADA VEM A SEGUIR',stats:[['NÍVEL',V.lv],['VISUAL','SOBRETUDO DE BELT'],['QUEDAS',G.stats.deaths||0]],
 items:[{t:'CONTINUAR EM BELT',fn:()=>{closeMenu();obj('Belt — encontre o relógio à meia-noite')}},{t:'TÍTULO',fn:()=>go('title')}]})}
/* enquadra todos os atores na câmera com zoom (rosto e pés visíveis) */
function frameOn(sc,list,zmax=2,f=18){let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const a of list){x0=Math.min(x0,a.x-14);x1=Math.max(x1,a.x+14);y0=Math.min(y0,a.y-44);y1=Math.max(y1,a.y+6)}
 const z=Math.max(1,Math.min(zmax,VIEW.w*.8/(x1-x0),VIEW.h*.62/(y1-y0))),cx=(x0+x1)/2,cy=(y0+y1)/2;sc.focus={x:cx,y:cy+30};return zoomTo(z,cx,cy+VIEW.h*.1/z,f,.5)}
