/* =====================================================================
   s_school.js — a manhã no colégio (corredor, sala 2-B, presságios do
   dragão) e as salas entráveis com NPCs: konbini, café, biblioteca,
   enfermaria e clube de artes.
   ===================================================================== */
const SR={};
/* conversa em segundo plano: falas curtas que não travam o jogador */
async function chat(lines,gap=40){for(const[who,t]of lines){if(dlg.on)await until(()=>!dlg.on);bark(who,t,Math.max(110,t.length*3.2));await wait(Math.max(110,t.length*3.2)+gap)}}
function npcObj(sc,id,x,y,o={}){const a=mk(id,x,y,Object.assign({face:'d'},o));sc.actors.push(a);return a}
/* ---------- props simples de interior ---------- */
function roomProps(){if(SR.p)return;SR.p={};const p=SR.p;
 p.goods=propC(30,40,(pb,M)=>{const m=M();m.rect(1,4,28,35);paint(pb,m,RMP('#d8dce4','#a8aeb8','#7a808a','#3a3e46'),{deep:true});for(const y of[13,24,35])lineP(pb,2,y,27,y,PK('#3a3e46'));const r=prng(9);for(const y of[6,17,28])for(let x=3;x<26;x+=4){const c=pick2(r,['#e84a4a','#4a8ae8','#e8c84a','#5ac85a','#e88a3a','#f4f0e8']),q=M();q.rect(x,y,3,6);fill(pb,q,PK(c))}});
 p.cooler=propC(28,52,(pb,M)=>{const m=M();m.rect(1,1,26,50);paint(pb,m,RMP('#e8eef4','#b8c0cc','#808a98','#3a4048'),{deep:true});const g=M();g.rect(4,4,20,40);fill(pb,g,PK('#9ad0ea'));const r=prng(4);for(const y of[8,19,30])for(let x=6;x<22;x+=4){const q=M();q.rect(x,y,3,8);fill(pb,q,PK(pick2(r,['#6ab04a','#e84a4a','#f4c43a','#4a7ae8'])))}});
 p.table=propC(34,24,(pb,M)=>{const t=M();t.ell(17,8,15,6);paint(pb,t,RMP('#e8d8c0','#c8b090','#8a7458','#4a3a28'),{deep:true});const l=M();l.rect(16,12,2,11);paint(pb,l,RMP('#5a5a62','#3a3a42','#24242a','#101014'));const c=M();c.ell(12,7,3,2);paint(pb,c,RMP('#ffffff','#e8e2d4','#b0a894','#6a6250'))});
 p.bed=propC(30,50,(pb,M)=>{const b=M();b.rect(1,6,28,43);paint(pb,b,RMP('#f4f6fa','#d8dce6','#a4aab8','#5e6474'),{deep:true});const pl=M();pl.rect(5,8,20,8);paint(pb,pl,RMP('#ffffff','#eef0f4','#c4c8d2','#7a808c'));const f=M();f.rect(1,1,28,6);paint(pb,f,RMP('#c8ccd8','#8a909c','#5a606c','#2a2e36'))});
 p.cab=propC(30,46,(pb,M)=>{const m=M();m.rect(1,1,28,44);paint(pb,m,RMP('#f0f0ec','#d4d4cc','#a0a098','#5a5a54'),{deep:true});const g=M();g.rect(4,4,22,18);fill(pb,g,PK('#a8d0e0'));const c=M();c.rect(12,9,6,2);c.rect(14,7,2,6);fill(pb,c,PK('#e83a4a'));lineP(pb,2,26,28,26,PK('#7a7a74'))});
 p.easel=propC(24,40,(pb,M)=>{lineP(pb,4,39,11,2,PK('#6a4a30'));lineP(pb,20,39,13,2,PK('#6a4a30'));const c=M();c.rect(3,6,18,16);paint(pb,c,RMP('#fffaf0','#f0e8d8','#c8bca8','#7a7060'));const r=prng(7);for(let i=0;i<6;i++){const q=M();q.ell(6+r()*12,9+r()*10,2,1.5);fill(pb,q,PK(pick2(r,['#e8743a','#4a8ae8','#e8c84a','#6ab04a'])))}});
 p.tdesk=propC(56,30,(pb,M)=>{const t=M();t.rect(1,4,54,25);paint(pb,t,RMP('#b08a64','#8a6a4a','#5e4630','#2e2216'),{deep:true});const a=M();a.rect(6,0,12,6);paint(pb,a,RMP('#ffffff','#e8e2d4','#b0a894','#6a6250'))});
}
/* ---------- sala genérica: piso, parede de fundo, janelas, enfeites ---------- */
function buildRoomBG(W,H,o){const[c,g]=mkC(W,H);Rg(g,0,0,W,H,'#0c0a12');const T=o.wall||64;
 g.fillStyle=o.wallTex?g.createPattern(TX[o.wallTex],'repeat'):o.wallC||'#c8c0ae';g.fillRect(6,0,W-12,T);if(o.wallC&&!o.wallTex){g.fillStyle=o.wallC;g.fillRect(6,0,W-12,T)}Rg(g,6,T-6,W-12,6,o.base||'#6a5a48');Rg(g,6,T-6,W-12,1,'#8a7a64');
 g.fillStyle=g.createPattern(TX[o.floor||'wood'],'repeat');g.fillRect(6,T,W-12,H-T-6);for(let y=T;y<H-6;y++){g.fillStyle=`rgba(0,0,0,${(y-T)/(H-T)*.14})`;g.fillRect(6,y,W-12,1)}
 for(const wx of o.windows||[]){Rg(g,wx,8,44,38,'#3a3e46');Rg(g,wx+2,10,40,34,o.sky||'#b8c4d4');for(let i=0;i<3;i++)Rg(g,wx+4+i*12,14+i*4,8,1,'rgba(255,255,255,.5)');Rg(g,wx+21,10,2,34,'#3a3e46')}
 if(o.board){const[x,w]=o.board;Rg(g,x,8,w,36,'#5a4a30');Rg(g,x+2,10,w-4,32,'#2a4a3a');Rg(g,x,44,w,3,'#8a7a5a');const r=prng(3);for(let i=0;i<6;i++)Rg(g,x+8+r()*(w-30),14+i*4,10+r()*20,1,'rgba(240,240,230,.55)')}
 for(const[sx,sw,col]of o.signs||[]){Rg(g,sx,10,sw,10,col);Rg(g,sx+2,12,sw-4,6,'rgba(255,255,255,.25)')}
 Rg(g,0,H-6,W,6,'#14101a');Rg(g,0,0,6,H,'#1c1824');Rg(g,W-6,0,6,H,'#1c1824');Rg(g,W/2-18,H-6,36,6,'#3a3048');return c}
/* definição das salas: mapa, props, NPCs, itens, colecionáveis e diálogos */
async function afterClass(){
 const t=G.prog.talked;
 if(!t.c_mem||!t.a_mem){
  toast(t.c_mem?'Depois da aula · visite o clube de artes':'Depois da aula · procure a mesa do café');
  return
 }
 if(!talkOnce('afterClass',15))return;
 await say('hakkai','— Três lugares. Ela até guardou o meu junto da janela.','half');
 toast('Depois da aula · lembrança completa')
}
const ROOMS={
 konbini:{name:'KONBINI',W:300,H:200,chime:1,bg:{floor:'tile',wallC:'#e8eef0',windows:[20],signs:[[120,70,'#3a9a5a'],[200,60,'#e84a4a']]},from:'dogen',
  extra:sc=>{const L=[propObj(SR.p.goods,22,140),propObj(SR.p.goods,22,180),propObj(SR.p.cooler,392,16),propObj(SR.p.goods,392,150)];return{props:L,solids:[{x:24,y:168,w:26,h:10},{x:24,y:208,w:26,h:10},{x:392,y:60,w:26,h:8},{x:394,y:178,w:26,h:10}],
   ints:[{x:60,y:170,r:20,label:'Revistas',fn:async()=>{await narr('Capa do dia: NÉVOA EM TÓQUIO, QUINTO DIA.');await narr('Ninguém sabe de onde ela vem.')}},{x:404,y:200,r:20,label:'Prateleira de pão',fn:async()=>{await narr('Pão de melão. O preferido do Kuro.');await narr('Esgotado. Ele já passou aqui.')}}]}},
  props:sc=>[propObj(SR.p.goods,90,90),propObj(SR.p.goods,130,90),propObj(SR.p.goods,170,90),propObj(SR.p.cooler,240,16),propObj(SR.p.cooler,212,16),propObj(P2.counter,20,140)],
  solids:[{x:90,y:118,w:110,h:12},{x:212,y:60,w:56,h:8},{x:20,y:172,w:74,h:12}],
  npcs:sc=>{const c=npcObj(sc,'npc1',56,138,{face:'d'}),m=npcObj(sc,'npc2',150,160,{face:'u'});return[{a:c,r:28,label:'Falar com o atendente',fn:async()=>{await say('npc1:ATENDENTE','— Bom dia! Ah, é você. Mesmo onigiri de sempre?');if(talkOnce('k_clerk')){await say('hakkai','— ...Hoje não, valeu.','half');await say('npc1:ATENDENTE','— Leva. O de atum vence hoje mesmo. Ninguém vai comprar com essa névoa.');giveItem('onigiri')}else await say('npc1:ATENDENTE','— Cuidado lá fora. A névoa já causou acidente na Meiji.')}},
   {a:m,r:26,label:'Falar com o cliente',fn:async()=>{await say('npc2:CLIENTE','— Os pássaros sumiram da praça. Todos.');if(talkOnce('k_cust'))await narr('Hakkai olhou pela vitrine. Nenhum pombo nos fios.')}}]},
  items:[{x:226,y:74,r:18,label:'Geladeira',key:'k_cha',fn:async()=>{await narr('Chá verde para ele.');await narr('E pêssego. O favorito da Haru.');giveItem('cha');G.prog.gift=1}}]},
 cafe:{name:'CAFÉ',W:300,H:200,bg:{floor:'wood',wallC:'#5a3a2a',windows:[24,232],signs:[[120,60,'#c8a050']]},from:'street',
  props:sc=>[propObj(P2.counter,110,26),propObj(SR.p.table,40,120),propObj(SR.p.table,200,110),propObj(SR.p.table,130,150),propObj(ENV.chair,30,134),propObj(ENV.chair,222,124)],
  solids:[{x:110,y:58,w:74,h:12},{x:44,y:132,w:26,h:8},{x:204,y:122,w:26,h:8},{x:134,y:162,w:26,h:8}],
  npcs:sc=>{const b=npcObj(sc,'npc3',146,80,{face:'d'}),u=npcObj(sc,'npc2',214,140,{face:'u'});return[{a:b,r:28,label:'Falar com a barista',fn:async()=>{await say('npc3:BARISTA','— Hakkai! Cadê os outros dois? A Haru prometeu passar aqui depois da aula.');await say('hakkai','— Hoje ela vai.','half');if(talkOnce('c_bar')){await say('npc3:BARISTA','— Toma. Por conta da casa. Você tá com cara de noite sem dormir.');giveItem('cha')}}},
   {a:u,r:26,label:'Ouvir o cliente',fn:async()=>{await say('npc2:CLIENTE','— O rádio da polícia só chiava. Um chiado roxo, eu juro.');talkOnce('c_cust')}}]},
  items:[{x:58,y:142,r:18,label:'A mesa do canto',key:'c_mem',fn:async()=>{await narr('A mesa do canto. Três copos, sempre.');gotMem(3);await afterClass()}}]},
 library:{name:'BIBLIOTECA',W:320,H:210,bg:{floor:'wood',wallC:'#7a6a5a',windows:[240],signs:[[30,40,'#3a5a8a']]},from:'school',
  props:sc=>[propObj(P2.shelf,20,24),propObj(P2.shelf,46,24),propObj(P2.shelf,72,24),propObj(P2.shelf,98,24),propObj(P2.shelf,124,24),propObj(PROP.desk[0],60,120),propObj(PROP.desk[1],100,120),propObj(PROP.desk[0],200,130),propObj(SR.p.tdesk,220,70)],
  solids:[{x:20,y:60,w:128,h:8},{x:220,y:90,w:56,h:10}],
  npcs:sc=>{const l=npcObj(sc,'npc3',248,86,{face:'d'}),s=npcObj(sc,'st3',212,148,{face:'u'});return[{a:l,r:30,label:'Falar com a bibliotecária',fn:async()=>{await say('npc3:BIBLIOTECÁRIA','— Shin Hakkai. Você ainda não devolveu o livro de contos. Faz três anos.');await say('hakkai','— É... meu.','half');await say('npc3:BIBLIOTECÁRIA','— Eu sei. Só gosto de ver alguém ainda lendo aquilo.');if(talkOnce('l_lib'))await say('npc3:BIBLIOTECÁRIA','— Os dragões de Aetheria só descem quando alguém quebra o silêncio do mundo.')}},
   {a:s,r:26,label:'Falar com o colega',fn:async()=>{await say('st3','— Shh. Prova amanhã. Se for falar do Kuro, fala baixo.');talkOnce('l_st')}}]},
  items:[{x:86,y:66,r:18,label:'Prateleira de lendas',key:'l_page',fn:async()=>{await narr('Uma folha solta, com a letra do livro de contos.');gotPage(2)}}]},
 nurse:{name:'ENFERMARIA',W:300,H:200,bg:{floor:'lino',wallC:'#dfe8ea',windows:[200],signs:[[30,30,'#e83a4a']]},from:'school',
  props:sc=>[propObj(SR.p.bed,24,40),propObj(SR.p.bed,64,40),propObj(SR.p.cab,250,16),propObj(SR.p.tdesk,160,110)],
  solids:[{x:24,y:80,w:70,h:10},{x:250,y:54,w:30,h:8},{x:160,y:130,w:56,h:10}],
  npcs:sc=>{const n=npcObj(sc,'npc2',188,104,{face:'d'}),k=npcObj(sc,'st1',80,120,{face:'u'});return[{a:n,r:30,label:'Falar com a enfermeira',fn:async()=>{await say('npc2:ENFERMEIRA','— Dor de cabeça? Você é o terceiro hoje.');if(talkOnce('n_nurse')){await say('npc2:ENFERMEIRA','— Leva um curativo. Hoje parece dia de precisar.');giveItem('curativo')}}},
   {a:k,r:26,label:'Falar com o colega',fn:async()=>{await say('st1','— Sonhei com uma luz branca saindo do peito de alguém. Esquisito, né?');if(talkOnce('n_st'))await narr('Hakkai não respondeu.')}}]},
  items:[]},
 club:{name:'CLUBE DE ARTES',W:300,H:200,bg:{floor:'wood',wallC:'#e8dcc8',windows:[220],signs:[[30,70,'#e8743a']]},from:'school',
  props:sc=>[propObj(SR.p.easel,40,60),propObj(SR.p.easel,80,64),propObj(SR.p.easel,120,60),propObj(PROP.desk[0],180,120),propObj(PROP.desk[1],220,120)],
  solids:[{x:36,y:94,w:110,h:8}],
  npcs:sc=>{const a=npcObj(sc,'st2',96,120,{face:'u'});return[{a,r:28,label:'Falar com a veterana',fn:async()=>{await say('st2','— Procurando a Haru? Olha o cavalete do canto. Não fui eu.');talkOnce('a_st')}}]},
  items:[{x:52,y:100,r:18,label:'Cavalete do canto',key:'a_mem',fn:async()=>{await narr('Três figuras num muro, sob um céu limpo.');await narr('Embaixo, em letra pequena: "depois da aula".');gotMem(4);await afterClass()}}]}};
/* salas: ocupam a tela inteira (nada de caixa flutuando no preto); o conteúdo original fica centralizado */
function fitRoom(R){if(R.fit)return;R.fit=1;const W2=Math.max(R.W,440),H2=Math.max(R.H,250),dx=Math.round((W2-R.W)/2);R.dx=dx;R.W=W2;R.H=H2;
 R.bg=Object.assign({},R.bg,{windows:(R.bg.windows||[]).map(x=>x+dx).concat(dx>40?[16,W2-60]:[]),signs:(R.bg.signs||[]).map(([x,w,c])=>[x+dx,w,c])});R.solids=R.solids.map(s=>Object.assign({},s,{x:s.x+dx}));R.items=R.items.map(it=>Object.assign({},it,{x:it.x+dx}))}
SCN.room={enter(a){roomProps();const R=ROOMS[a.id];fitRoom(R);this.R=R;this.id=a.id;this.ret=a.ret;this.mapW=R.W;this.mapH=R.H;if(!R.cv)R.cv=C1ENV['room_'+a.id]||buildRoomBG(R.W,R.H,R.bg);
  this.bounds={x:10,y:70,w:R.W-20,h:R.H-80};this.solids=R.solids.slice();this.actors=[P];this.props=R.props(this);for(const p of this.props)p.px+=R.dx;const npcInts=R.npcs(this);for(const a2 of this.actors)if(a2!==P)a2.x+=R.dx;if(R.extra){const ex=R.extra(this);this.props.push(...ex.props);this.solids.push(...(ex.solids||[]));npcInts.push(...(ex.ints||[]))}
  this.ints=npcInts.concat(R.items.map(it=>Object.assign({},it,{off:!!G.prog.talked[it.key],fn:async()=>{G.prog.talked[it.key]=1;it.off=true;this.ints.find(i=>i.key===it.key).off=true;await it.fn()}})),[{x:R.W/2,y:R.H-12,r:20,label:'Sair',fn:()=>this.leave(),keep:true}]);
  c1Room(this);
  P.x=R.W/2;P.y=R.H-37;P.face='u';camSnap(this,P.x,P.y);G.hud=!!a.hud;G.fade=1;fadeTo(0,16);obj('');sfx.door();if(R.chime){A.tone(988,.18,'sine',.06);A.tone(784,.24,'sine',.06,0,.2)}},
 async leave(){await walkTo(P,this.mapW/2,this.mapH-6,2);sfx.door();await fadeTo(1,14);go(this.R.from,{ret:this.ret,noCk:true})},
 update(){updPlayer(this);updActors(this);updInts(this);camFollow(this,P.x,P.y-24,.12)},
 draw(){worldBegin();SCENERY.draw(this.R.cv,'room_'+this.id);drawAccess(this);sortDraw(this.props.concat(this.actors));c1RoomDraw(this);drawPts();lighting('rgba(20,16,30,.25)',[{x:this.R.W/2,y:40,r:160,a:.6,c:'#fff0d8',ca:.08},{x:P.x,y:P.y-20,r:50,a:.3}])}};
function enterRoom(id,ret,hud){return(async()=>{G.cut=true;await walkTo(P,ret.x,ret.doorY??ret.y-4,1.7);sfx.door();await fadeTo(1,14);go('room',{id,ret,hud})})()}

/* ---------- O COLÉGIO: corredor de manhã ---------- */
const DOORS=[{x:120,id:'library',n:'BIBLIOTECA'},{x:330,id:'nurse',n:'ENFERMARIA'},{x:540,id:'club',n:'ARTES'},{x:760,id:'class',n:'2-B'},{x:900,id:null,n:'2-A'}];
SCN.school={enter(a){resetPlayerFlags();const sc=this;if(!ENV.corClean)buildCorridor(true);sc.mapW=COR.W;sc.mapH=COR.H;sc.bounds={x:8,y:104,w:COR.W-16,h:142};sc.solids=[];
  sc.actors=[P];sc.haru=npcObj(sc,'haru',a.ret?a.ret.x-16:30,a.ret?a.ret.y+4:200);sc.kuro=npcObj(sc,'kuro',a.ret?a.ret.x+16:20,a.ret?a.ret.y+6:186);
  sc.bg=[npcObj(sc,'ped0',250,150,{face:'s'}),npcObj(sc,'ped2',268,152,{face:'s',flip:true}),npcObj(sc,'npc1',620,130,{face:'d'}),npcObj(sc,'ped4',680,200,{face:'u'})];
  sc.ints=DOORS.map(d=>({x:d.x+21,y:112,r:22,label:d.id==='class'?'Entrar na sala 2-B':d.id?'Entrar: '+d.n:'Sala 2-A',fn:async()=>{if(!d.id){await narr('Sala 2-A, fechada. Aula de inglês.');return}if(d.id==='class')return sc.toClass();return enterRoom(d.id,{x:d.x+21,y:137,doorY:102})},keep:!!d.id}));
  sc.ints.push({a:sc.bg[0],r:30,label:'Ouvir a conversa',fn:async()=>{await say('ped0:ALUNO','— A previsão diz sol o dia inteiro. Sol! Olha essa névoa.');await say('ped2:ALUNO','— Meu avô disse que só viu névoa assim antes de um terremoto.');talkOnce('s_st')}},
   {a:sc.bg[2],r:28,label:'Falar com o zelador',fn:async()=>{await say('npc1:ZELADOR','— Os sinos tocaram sozinhos às cinco. Três vezes.');talkOnce('s_zel')}});
  Object.assign(G.prog.seen,{inSchool:1,hunters:1,friends:1,promise:1,meiryo:1});
  sc.commuters=[];Campus.commuter(sc,'ped1',124,220,419,220,40);
  Campus.link(sc,C1WAY.school,'Descer à recepção',()=>Campus.goTo('lobby',Campus.up));
  Campus.link(sc,[962,181,14,0],'Subir ao terraço',()=>Campus.goTo('roof',Campus.west));
  Campus.link(sc,[860,233,0,16],'Descer à manutenção',()=>Campus.goTo('service',Campus.east));
  G.prog.seen.upper=1;sc.bread=null;
  P.x=a.ret?a.ret.x:44;P.y=a.ret?a.ret.y:192;P.face=a.ret?'d':'s';camSnap(sc,P.x,P.y);MUS.state('warm');A.stop('city');G.hud=false;G.fade=1;
  (async()=>{G.cut=true;await fadeTo(0,30);if(!a.ret){await banner('COLÉGIO MEIRYO — 07:52',90);await narr('Cera de chão e pão de melão.');await narr('Lá dentro, nada de névoa.');}
   G.cut=false;obj('2-B a leste · explore as salas');if(!G.prog.seen.bread)sc.talk()})()},
 async talk(){await wait(60);await chat([['kuro','— Shin, me empresta a lição de matemática?'],['hakkai','— Você nunca devolve.'],['haru','— Ele nunca devolve mesmo.'],['kuro','— Isso é calúnia. Eu devolvo... emocionalmente.']]);await wait(120);await this.breadToss();await wait(160);
  await chat([['haru','— Vocês viram o céu hoje cedo? Tava meio... verde.'],['kuro','— Poluição. Ou alienígenas. Eu voto alienígenas.'],['hakkai','— ...Verde?']]);await wait(260);
  await chat([['kuro','— Depois da aula, café da galeria. Ninguém foge.'],['haru','— Shin vai. Né, Shin?'],['hakkai','— Vou.']])},
 /* vínculo por ação: Kuro joga metade do pão de melão; pegar no tempo é só um gesto de amizade */
 async breadToss(){const sc=this;if(G.prog.seen.bread||G.scene!==sc)return;await until(()=>!dlg.on&&!G.cut&&G.scene===sc&&!INV.on);if(G.scene!==sc)return;G.prog.seen.bread=1;
  const k=sc.kuro;bark('kuro','— Shin! Pão de melão. Pega!',110);await wait(30);if(G.scene!==sc)return;sfx.swing();
  const b=sc.bread={sx:k.x,sy:k.y-26,x:k.x,y:k.y-26,t:0,T:54,caught:false,miss:false};let ok=false;wprompt('atk',P,'PEGA');
  await until(()=>{if(G.scene!==sc)return true;b.t++;const u=Math.min(1,b.t/b.T),tx=P.x+(P.flip?-6:6),ty=P.y-22;b.x=b.sx+(tx-b.sx)*u;b.y=b.sy+(ty-b.sy)*u-Math.sin(u*Math.PI)*34;
   if(inp.p('atk')&&!b.tried){inp.eat('atk');b.tried=1;ok=b.t>=b.T-14&&b.t<=b.T+4}if(b.tried&&ok){b.caught=true;return true}return b.t>=b.T+4||(b.tried&&!ok&&b.t>=b.T)});
  WP=null;if(G.scene!==sc)return;sc.bread=null;
  if(ok){P.sq=1;sfx.ok();addWord('PEGOU!',P.x,P.y-50,'#ffe08a');await say('kuro','— Reflexo de goleiro!','grin');bark('haru','— Exibidos.',90)}
  else{sfx.thud(1.4);shake(1,6);P.hurtT=6;addWord('PLOFT',P.x,P.y-50,'#ffe08a');await say('kuro','— Regra dos cinco segundos. Ainda vale!','grin');bark('haru','— Que nojo, Kuro.',90)}
  giveItem('pao')},
 async toClass(){G.cut=true;await walkTo(P,781,102,1.7);sfx.door();await fadeTo(1,16);go('classroom',{})},
 update(){const sc=this;updPlayer(sc);updActors(sc);updInts(sc);camFollow(sc,P.x,P.y-30,.1);
  Campus.routines(sc);const fl=(a,ox,oy)=>{if(!G.cut)leaveParty(a);const tx=P.x+ox,ty=P.y+oy,dx=tx-a.x,dy=ty-a.y,l=Math.hypot(dx,dy);if(l>4&&!G.cut){a.x+=dx/l*Math.min(l,P.speed*.95);a.y+=dy/l*Math.min(l,P.speed*.95);setFacing(a,dx,dy);a.moving=true;a.anim++}else{a.moving=false}};fl(sc.haru,-22,6);fl(sc.kuro,-38,-4);
  for(const b of sc.bg)if(G.t%90===0)b.anim+=4},
 draw(){const sc=this,w=VIEW.w,h=VIEW.h;worldBegin();SCENERY.draw(ENV.corClean,'corClean');
  for(const d of DOORS){ctx.drawImage(SCENERY.prop(P2.door,'door'),d.x,COR.top-74+4);ctx.fillStyle='#f4f0e4';ctx.fillRect(d.x+4,7,34,7);text(d.n,d.x+21,8,'#3a3a46',1,'c')}
  drawAccess(sc);const br=sc.bread;sortDraw(sc.actors.slice().concat(br?[{y:P.y+1,draw(){ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(br.x,P.y,3,1.2,0,0,6.3);ctx.fill();ctx.drawImage(ICOC('pao'),Math.round(br.x-7),Math.round(br.y-5))}}]:[]));drawPts();lighting('rgba(30,30,40,.12)',[{x:P.x,y:P.y-20,r:60,a:.3}]);viewBegin();fogLayer(G.t*.1,h*.05,.08,80)}};

/* ---------- SALA 2-B: conversas, presságios e o céu ---------- */
SCN.classroom={enter(a){resetPlayerFlags();const sc=this;roomProps();if(!SR.cls)SR.cls=C1ENV.classroom||buildRoomBG(420,300,{floor:'wood',wallC:'#d8d0be',windows:[20,74,300,354],board:[140,140],base:'#5a6a4a',sky:'#c8c8a8'});
  sc.mapW=420;sc.mapH=300;sc.bounds={x:12,y:70,w:396,h:220};sc.actors=[P];sc.props=[propObj(SR.p.tdesk,182,62)];sc.solids=[{x:182,y:80,w:56,h:10}];sc.seats=[];
  for(let r=0;r<4;r++)for(let c=0;c<5;c++){const x=46+c*72,y=130+r*42;sc.props.push(propObj(PROP.desk[(r+c)&1],x,y-18));sc.solids.push({x:x+2,y:y-6,w:20,h:6});sc.seats.push({x:x+12,y:y+8})}
  const S=sc.seats;sc.hseat=S[15];sc.haru=npcObj(sc,'haru',S[10].x,S[10].y,{face:'u'});sc.kuro=npcObj(sc,'kuro',S[16].x+4,S[16].y-14,{face:'s',flip:true});
  sc.cls=[npcObj(sc,'st1',S[2].x,S[2].y,{face:'u'}),npcObj(sc,'st2',S[7].x,S[7].y,{face:'u'}),npcObj(sc,'st3',S[13].x,S[13].y,{face:'u'}),npcObj(sc,'npc2',S[4].x,S[4].y,{face:'u'}),npcObj(sc,'npc3',S[18].x,S[18].y,{face:'u'})];
  sc.tint=0;sc.flick=0;sc.flyover=0;sc.blackout=false;sc.talks=0;
  sc.ints=[{a:sc.haru,r:28,label:'Falar com Haru',fn:async()=>{await say('haru','— Senta logo, Shin. A professora Mori tá de mau humor hoje.','smile');await say('hakkai','— Ela tá sempre de mau humor.','half');await say('haru','— Por sua causa.','smile');await narr('Ela riu baixinho. O peso no peito sumiu.');if(talkOnce('cl_haru',8))sc.talks++}},
   {a:sc.kuro,r:28,label:'Falar com Kuro',fn:async()=>{await say('kuro','— Teoria: a névoa é bafo de um dragão dormindo embaixo de Shibuya.','grin');await say('hakkai','— Você precisa dormir mais.','half');await say('kuro','— Eu durmo na aula de história, isso conta.','grin');if(talkOnce('cl_kuro',8))sc.talks++}},
   {a:sc.cls[0],r:24,label:'Falar com Ren',fn:async()=>{if(shibuya().given)return say('st1:REN','— Duas batidas. Eu não esqueci.');await say('st1:REN','— Meu celular tá esquentando sozinho desde as sete. Vê o seu.');talkOnce('cl_a')}},
   {a:sc.cls[1],r:24,label:'Falar com Nao',fn:async()=>{if(shibuya().bird)return say('st2:NAO','— Na próxima eu te ensino a dobrar um dragão.');await say('st2:NAO','— O Kuro te contou da teoria do dragão? Ele contou pra sala inteira.');talkOnce('cl_b')}},
   {a:sc.cls[2],r:24,label:'Falar com Souta',fn:async()=>{if(shibuya().radio)return say('st3:SOUTA','— Se você ouvir o sinal de novo, olha pro relógio.');await say('st3:SOUTA','— Shin, cê tá com olheira até no pescoço. Pesadelo de novo?');await say('hakkai','— ...É.','half');talkOnce('cl_c')}},
   {x:48,y:76,r:22,label:'Janela',fn:async()=>{await narr('Lá fora, a névoa não se mexia. Nem um pássaro nos fios.');await narr('O céu atrás dela tinha uma cor errada.');talkOnce('cl_win')}},
   {x:sc.hseat.x,y:sc.hseat.y+4,r:18,label:'Sentar na sua carteira',fn:async()=>{
    if(await choose(['Começar a aula','Continuar explorando'],'A aula encerra a exploração da manhã.'))return;
    await sc.lesson()
   }}];
  sc.ints.push(cityLink(C1WAY.classroom,'Voltar ao corredor','school',{x:781,y:141}));
  P.x=221;P.y=249;P.face='u';camSnap(sc,P.x,P.y-60);MUS.state('warm');G.fade=1;
  (async()=>{G.cut=true;await fadeTo(0,20);if(!G.prog.seen.seated){G.prog.seen.seated=1;await narr('Sala 2-B. O barulho de sempre antes do sinal.')}G.cut=false;obj('Sente na sua carteira — janela')})()},
 async lesson(){const sc=this;G.cut=true;obj('');hint('');sc.ints=[];await Promise.all([walkTo(P,sc.hseat.x,sc.hseat.y,1),walkTo(sc.kuro,sc.seats[16].x,sc.seats[16].y,1.3)]);P.face='u';sc.kuro.face='u';
  const t=npcObj(sc,'teacher',196,80,{face:'d'});sc.teacher=t;sfx.bell();await banner('PRIMEIRA AULA — 08:30',90);
  await say('teacher:PROF. MORI','— Bom dia. Página quarenta e dois. Kuro, acorda.');await say('kuro','— Tô acordado! Tô... sempre acordado.','grin');
  await narr('O giz rangia. A névoa encostava na janela.');for(let i=0;i<60;i++){sc.tint=i/60*.25;await wait(1)}
  /* presságio 1: os celulares */
  for(const s of sc.cls){s.shiver=true}sfx.phone();A.noise(.4,.06,200);await wait(14);sfx.phone();
  MUS.state('tension',4);await say('st1','— Ué. Sem sinal?','shock');await say('st3','— O meu também. Até o Wi-Fi caiu.','shock');for(const s of sc.cls)s.shiver=false;
  /* presságio 2: as luzes e o zumbido */
  A.loop('drone');for(let i=0;i<50;i++){sc.flick=(i%7<2)?1:0;await wait(2)}sc.flick=0;await narr('As luzes piscaram.');await narr('Um zumbido grave subiu pelas cadeiras.');
  c1Blackout(sc)},
 async impact(){const sc=this;
  /* presságio 3: o peito de Hakkai */
  sfx.heart();P.eyesV=true;flash('#b45cff',.25);await wait(8);P.eyesV=false;await wait(20);sfx.heart();shake(1,20);
  await narr('O peito de Hakkai latejou. Uma vez. Duas. Como no sonho.');
  sc.haru.face='d';await say('haru','— Shin? Você tá pálido.','worry');await say('hakkai','— ...Tô bem.','pain');
  /* presságio 4: o tremor */
  sfx.rubble();shake(3,40,0,1);for(const s of sc.cls.concat([sc.haru,sc.kuro]))s.shiver=true;await narr('As carteiras tremeram. O giz caiu da mão da professora.');for(const s of sc.cls.concat([sc.haru,sc.kuro]))s.shiver=false;
  /* lá fora: os caçadores percebem */
  MUS.stop();
  cine((t,w,h)=>{
   const x=Math.floor(w/2),y=Math.floor(h*.65);
   ctx.drawImage(ENV.alley,Math.round((400-w)/2),Math.round(180-y),w,h,0,0,w,h);
   for(const [id,sg] of [['lucios',-1],['jinichi',1]]){
    const speaking=dlg.who===id;
    const pose=t<22?'walk':speaking?(t%36<16?'reach':'lean'):'idle';
    const im=charFrame(id,'s',pose,pose==='walk'?(t>>2)&3:(t>>4)&1,'');
    const foot=x+sg*(21+Math.max(0,22-t));
    ctx.fillStyle='#100c2077';ctx.beginPath();ctx.ellipse(foot,y,10,3,0,0,7);ctx.fill();
    ctx.save();ctx.translate(foot,y);ctx.scale(-sg,1);
    ctx.drawImage(im,-Math.round(im.width/2),-FY);ctx.restore()
   }
  },{fade:8});
  await narr('Dois homens pararam ao mesmo tempo.');
  await say('lucios','— Tarde demais.','shock');await say('jinichi','— Coletores?','angry');
  await say('lucios','— Não... Aetheria mandou um executor.','cold');await cineEnd(8);
  /* o silêncio e a janela */
  A.stop('drone');sc.flyover=1;sfx.rubble();await wait(90);sc.flyover=0;await narr('Então, silêncio. Nem os carros.');
  for(const s of sc.cls)if(!s.hidden)walkTo(s,s.x<210?50+Math.random()*30:330+Math.random()*40,82+Math.random()*10,1.2);await say('st2','— Gente... olha o céu.','shock');
  if(shibuya().side==='light')await walkTo(P,60,84,1);P.face='u';for(let i=0;i<90;i++){sc.tint=.25+i/90*.45;await wait(1)}
  /* o céu apodrece, visto da janela */
  const cr={v:0};cine(PN.skyCrack({o:()=>cr.v}),{fade:10});await narr('O céu sobre o colégio não escureceu.');sfx.warn();await narr('Ele apodreceu.');
  sfx.crack();sfx.roar();for(let i=0;i<70;i++){cr.v=i/70;shake(2,4);await wait(1)}
  await narr('Uma rachadura dourada rasgou as nuvens.');sfx.crack();shake(3,20);await narr('Mil trens descarrilando de uma vez.');
  cine(PN.dragonEye,{fade:4});await wait(20);sfx.roar();shake(3,40);await wait(30);
  await narr('E de dentro da fenda, uma anomalia mergulhou.');sfx.roar();await narr('Um dragão colossal.');await narr('Escamas de ouro. Olhos de esmeralda.');
  cine(PN.dive,{fade:2});sfx.roar();await wait(46);sfx.boom();sfx.explode();shake(9,40,0,1);cine(STAGE.fall,{fade:1});await wait(70);await narr('Atravessou o teto do ginásio como um meteoro.');
  cine(PN.breath,{fade:2});sfx.fire();sfx.roar();shake(4,40);await narr('As mandíbulas se abriram.');sfx.fire();shake(5,30);await narr('Uma torrente de chamas douradas varreu a fachada do colégio.');await narr('Derretendo o ferro.');
  sfx.glass();flash('#ffffff',1);A.loop('tinnitus');CINE=null;G.cine=false;G.fade=1;await wait(90);A.stop('tinnitus');go('corridor',{})},
 update(){const sc=this;updPlayer(sc);updActors(sc);updInts(sc);camFollow(sc,P.x,P.y-40,.1);if(sc.flyover)sc.flyover++;if(!G.cut&&sc.talks>=2&&!sc.hinted){sc.hinted=1;hint('')}},
 draw(){const sc=this,w=VIEW.w,h=VIEW.h;worldBegin();SCENERY.draw(SR.cls,'classroom');
  if(sc.tint>0){for(const wx of[20,74,300,354]){ctx.fillStyle=`rgba(150,160,40,${sc.tint})`;ctx.fillRect(wx+2,10,40,34)}}
  drawAccess(sc);sortDraw(sc.props.concat(sc.actors));if(sc.flyover)Rupture.shadow(sc.flyover);drawPts();const L=[{x:210,y:120,r:200,a:sc.flick?.1:.7,c:'#fff8e0',ca:.06}];for(const wx of[42,96,322,376])L.push({x:wx,y:40,r:70,a:.7,c:sc.tint>.2?'#c8c86a':'#dfe8ff',ca:.1+sc.tint*.2});
  lighting(sc.flick?'rgba(10,10,20,.55)':'rgba(30,30,40,.18)',L);if(sc.tint>.3){viewBegin();ctx.fillStyle=`rgba(120,130,30,${(sc.tint-.3)*.35})`;ctx.fillRect(0,0,w,h)}}};

