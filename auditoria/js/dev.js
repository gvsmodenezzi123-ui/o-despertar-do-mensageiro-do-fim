/* =====================================================================
   dev.js — MODO DEV: 3 cliques na logo da tela inicial.
   Vai para qualquer cena, fase ou sala; ajusta nível, vida e itens.
   Fica ativo até recarregar a página; botão DEV aparece no topo.
   ===================================================================== */
const DEV={on:false,god:false,clicks:[]};
function devBoot(){A.init();if(!G.prog)G.prog=newProg();if(!G.stats)G.stats=newStats();if(!P)newPlayer();P.hpMax=hpBase();P.hp=P.hpMax;P.dead=false;G.hud=true}
function devGo(name,arg){closeMenu();G.paused=false;if(INV.on)closeInv();devBoot();if(name==='c2room'||name==='c2cave')G.prog.c1done=1;go(name,Object.assign({retry:true},arg||{}))}
function devC2At(id){for(const k in C2R)for(const e of C2R[k].exits||[])if(e.to===id&&e.at)return e.at;return[120,190]}
function devMenu(){G.paused=true;openMenu({title:'MODO DEV',sub:'Ir para qualquer ponto do jogo',items:[
 {t:'CAPÍTULO 1 ▸',fn:devC1},{t:'CAPÍTULO 2 ▸',fn:devC2},{t:'CAPÍTULO 3 ▸',fn:devAeth},{t:'FERRAMENTAS ▸',fn:devTools},{t:'FECHAR',fn:()=>{G.paused=false;if(G.name==='title')go('title')}}],back:true})}
function devC1(){openMenu({title:'DEV · CAPÍTULO 1',sub:'',items:[
 {t:'Prólogo',fn:()=>{closeMenu();start()}},
 {t:'Apartamento',fn:()=>devGo('apt')},{t:'Dōgenzaka',fn:()=>devGo('dogen')},{t:'Cruzamento',fn:()=>devGo('scramble')},
 {t:'Rua do colégio',fn:()=>devGo('street')},{t:'Viela',fn:()=>devGo('alley')},{t:'Colégio (corredor)',fn:()=>devGo('school')},
 {t:'Sala 2-B',fn:()=>devGo('classroom')},
 {t:'Salas ▸',fn:()=>openMenu({title:'DEV · SALAS',sub:'',items:Object.keys(ROOMS).map(id=>({t:ROOMS[id].name||id,fn:()=>devGo('room',{id,ret:{x:200,y:190},hud:true})})).concat([{t:'VOLTAR',fn:devC1}]),back:true})},
 {t:'Corredor em ruínas',fn:()=>devGo('corridor')},{t:'Pátio · chegada do dragão',fn:()=>devGo('yard',{phase:2})},
 {t:'Pátio · barreira (fase 3)',fn:()=>devGo('yard',{phase:3})},{t:'Pátio · despertar (fase 4)',fn:()=>{devGo('yard',{phase:4,vn:4});P.eyesV=true}},
 {t:'Epílogo',fn:()=>devGo('epi')},{t:'VOLTAR',fn:devMenu}],back:true})}
function devC2(){const rooms=Object.keys(C2R);openMenu({title:'DEV · CAPÍTULO 2',sub:'',items:[
 {t:'Abertura do capítulo',fn:()=>{closeMenu();devBoot();G.prog.c1done=1;startC2()}},{t:'Caverna',fn:()=>devGo('c2cave')}]
 .concat(rooms.map(id=>({t:'Sala: '+(C2R[id].n||id),fn:()=>devGo('c2room',{id,at:devC2At(id)})})))
 .concat([{t:'Quimera (chefe vivo)',fn:()=>{devBoot();G.prog.c2boss=0;if(G.prog.lv<10){G.prog.lv=10;G.prog.xp=XPN[9]}devGo('c2room',{id:'covil',at:devC2At('covil')})}},{t:'BELT E A CAÇADA ▸',fn:devBelt},{t:'VOLTAR',fn:devMenu}]),back:true})}
/* etapas de Belt: s = quanto da história já aconteceu */
function devB(s){devBoot();const p=G.prog;p.c1done=1;p.c2boss=1;p.c2belt=s>=1?1:0;p.c2outfit=s>=2?1:0;p.c2b2=s>=3?1:0;p.c2roof=s>=4?1:0;p.c2inv=s>=4?{}:null;p.c2docks=s>=5?1:0;if(p.lv<10){p.lv=10;p.xp=XPN[9]}if(s>=2)P.id='hakkai_belt'}
function devA(){devB(5);const p=G.prog;p.c2julios=1;p.kUnlock=1;if(p.lv<12){p.lv=12;p.xp=XPN[11]}P.hpMax=hpBase();P.hp=P.hpMax;aeState()}
function devAeth(){openMenu({title:'DEV · CAPÍTULO 3',sub:'Aetheria',items:[
 {t:'Chegada pela fenda',fn:()=>{devA();G.prog.ae=null;aeState();devGo('a3room',{id:'d1',opening:true})}},{t:'Mar de Dunas',fn:()=>{devA();devGo('a3room',{id:'d1'})}},
 {t:'Desfiladeiro (caravana)',fn:()=>{devA();devGo('a3room',{id:'d2',at:[520,420]})}},{t:'Vila (noite)',fn:()=>{devA();devGo('a3room',{id:'d3',at:[60,330]})}},
 {t:'Vale dos Ossos',fn:()=>{devA();aeState().camp=1;devGo('a3room',{id:'d4',at:[510,560]})}},{t:'Portões',fn:()=>{devA();const s=aeState();s.camp=1;devGo('a3room',{id:'d5',at:[60,300]})}},
 {t:'Magnólia',fn:()=>{devA();const s=aeState();s.camp=s.morning=1;devGo('a3mag',{arrive:true})}},{t:'Sala do trono',fn:()=>{devA();const s=aeState();s.camp=s.morning=s.mag=1;devGo('a3throne')}},
 {t:'Rota · chuva de projéteis',fn:()=>{devA();devGo('a3route',{skip:1})}},{t:'Rota · meteoro',fn:()=>{devA();devGo('a3route')}},{t:'Subida à ilha',fn:()=>{devA();devGo('a3ascent')}},
 {t:'Al-Zaman',fn:()=>{devA();devGo('a3zaman',{stage:0})}},{t:'Praça · ondas',fn:()=>{devA();G.prog.passiva=0;devGo('a3zaman',{stage:1})}},{t:'Estein × Malik',fn:()=>{devA();G.prog.passiva=1;devGo('a3estein')}},{t:'Fuga nas dunas',fn:()=>{devA();G.prog.passiva=1;devGo('a3dune')}},
 {t:'Meia-noite / meio-dia',fn:()=>{const s=aeState();s.clk=s.clk>.5?.12:.7;toast(aePhase())}},{t:'VOLTAR',fn:devMenu}],back:true})}
function devBelt(){openMenu({title:'DEV · BELT',sub:'Capítulo 2 · blocos 2 e 3',items:[
 {t:'Travessia da corrente',fn:()=>{devB(0);devGo('c2chain')}},{t:'Belt · chegada',fn:()=>{devB(0);devGo('belt',{arrive:true})}},
 {t:'Alfaiataria',fn:()=>{devB(1);devGo('beltTailor')}},{t:'Taverna (loja)',fn:()=>{devB(2);devGo('beltTav')}},
 {t:'Beco do coletor',fn:()=>{devB(2);devGo('belt',{at:[924,212]})}},{t:'Flashback · 20:00',fn:()=>{devB(3);devGo('c2flash')}},
 {t:'Telhados',fn:()=>{devB(3);devGo('beltRoof',{ck:0})}},{t:'Investigação · 20:45',fn:()=>{devB(4);devGo('belt',{at:[924,206],hunt:1})}},
 {t:'Estaleiros · 21:10',fn:()=>{devB(4);G.prog.c2inv={tav:1,cais:1};devGo('c2docks')}},{t:'Portão · 22:00',fn:()=>{devB(5);devGo('c2gate')}},
 {t:'Galpão',fn:()=>{devB(5);G.prog.c2hallClear=0;devGo('c2hall')}},{t:'Julios',fn:()=>{devB(5);devGo('c2reactor')}},{t:'Julios · abominação',fn:()=>{devB(5);devGo('c2reactor',{phase:'B'})}},{t:'Relógio · 23:59',fn:()=>{devB(5);G.prog.c2julios=1;devGo('c2clock')}},{t:'+100 moedas',fn:()=>{devBoot();addCoins(100);toast('+100 moedas')}},{t:'VOLTAR',fn:devC2}],back:true})}
function devTools(){const pr=G.prog||newProg();openMenu({title:'DEV · FERRAMENTAS',sub:'Nível '+pr.lv+' · '+(DEV.god?'INVENCÍVEL':'normal'),items:[
 {t:'Nível +1',fn:()=>{devBoot();if(G.prog.lv<XPN.length)gainXP(XPN[G.prog.lv]-G.prog.xp);devTools()}},
 {t:'Nível 10 (covil)',fn:()=>{devBoot();if(G.prog.xp<XPN[9])gainXP(XPN[9]-G.prog.xp);devTools()}},
 {t:'Nível 10 (corrente)',fn:()=>{devBoot();if(G.prog.xp<XPN[9])gainXP(XPN[9]-G.prog.xp);devTools()}},
 {t:(DEV.god?'Desligar':'Ligar')+' invencível',fn:()=>{DEV.god=!DEV.god;devTools()}},
 {t:'Vida e Tensão cheias',fn:()=>{devBoot();P.hp=P.hpMax;P.ten=100;P.risk=0;devTools()}},
 {t:'+3 de cada item',fn:()=>{devBoot();for(const k in ITEMS)G.prog.items[k]=(G.prog.items[k]||0)+3;devTools()}},
 {t:'Liberar poderes',fn:()=>{devBoot();G.prog.c2bal=1;G.prog.c2boss=1;P.eyesV=true;G.stats.voto=G.stats.voto||64;devTools()}},
 {t:'Mostrar FPS',fn:()=>{PERF.on=!PERF.on;if(PERF.el)PERF.el.hidden=!PERF.on;devTools()}},
 {t:'VOLTAR',fn:devMenu}],back:true})}
/* 3 cliques na logo (parte de cima da tela inicial) em até 1,2 s */
addEventListener('pointerdown',e=>{if(G.name!=='title')return;const r=cv.getBoundingClientRect(),vy=(e.clientY-r.top)/r.height*H-VIEW.y,vx=(e.clientX-r.left)/r.width*W-VIEW.x;
 if(vy<0||vy>VIEW.h*.42||Math.abs(vx-VIEW.w/2)>VIEW.w*.45)return;const now=performance.now();DEV.clicks=DEV.clicks.filter(t=>now-t<1200);DEV.clicks.push(now);
 if(DEV.clicks.length>=3){DEV.clicks=[];DEV.on=true;sfx.ok();A.tone&&A.tone(880,.08,'square',.06);toast('MODO DEV ATIVADO');$('bdev').hidden=false;closeMenu();devMenu()}},true);
