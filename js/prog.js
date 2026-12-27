/* =====================================================================
   prog.js — nível/XP, status, itens de vida, inventário estilo Buu's Fury,
   ícones do HUD e tutorial rápido.
   ===================================================================== */
const ITEMS={onigiri:{n:'Onigiri',d:'Bolinho de arroz da konbini. Recupera 25 de HP.',hp:25},cha:{n:'Chá verde',d:'Lata gelada. Recupera 15 de HP e 10 de Tensão Vital.',hp:15,ten:10},curativo:{n:'Curativo',d:'Kit da enfermaria. Recupera 40 de HP.',hp:40},pao:{n:'Pão de melão',d:'Metade do pão do Kuro. Recupera 30 de HP.',hp:30},erva:{n:'Erva-fantasma',d:'Cresce onde a chuva evapora. Recupera 35 de HP.',hp:35},frag:{n:'Fragmento de Fluxo',d:'Cristal de Tensão Vital. +50 de Tensão.',hp:0,ten:50}};
const XPN=[0,40,100,180,280,400,550,720,920,1150,1400,1700,2050,2450,2900];
function newProg(){return{lv:1,xp:0,items:{onigiri:0,cha:0,curativo:0,pao:0,erva:0,frag:0},talked:{},tut:false,seen:{},col:{pages:[],mem:[]},saved:0}}
/* FONTE ÚNICA de progresso: nível, XP, coleção e colegas salvos moram em G.prog.
   HUD, inventário, pausa e tela final só leem progView(); G.col é um atalho para G.prog.col. */
Object.defineProperty(G,'col',{configurable:true,get(){if(!G.prog)G.prog=newProg();if(!G.prog.col)G.prog.col={pages:[],mem:[]};return G.prog.col},set(v){if(!G.prog)G.prog=newProg();G.prog.col=v}});
const SAVED_T=3;
function progView(){const pr=G.prog||newProg(),col=pr.col||{pages:[],mem:[]},max=pr.lv>=XPN.length,nx=XPN[pr.lv]||pr.xp,pv=XPN[pr.lv-1]||0;
 return{lv:pr.lv,xp:pr.xp,next:max?null:nx,xpK:max?1:(pr.xp-pv)/Math.max(1,nx-pv),pages:col.pages.length,pagesT:PAGES.length,mem:col.mem.length,memT:MEMS.length,saved:pr.saved||0,savedT:SAVED_T,awake:!!(P&&(P.eyesV||P.necro))||!!(G.stats&&G.stats.voto)}}
function hpBase(){return 100+((G.prog&&G.prog.lv)||1)*9-9}
function areaLevel(sc){
 if(G.name==='a3malik'||G.name==='a3dune'||G.name==='a3zaman')return 28;
 if(G.name?.startsWith('a3'))return sc?.id==='d1'?20:sc?.id==='bacia'?22:25;
 if(['c2hall','c2reactor'].includes(G.name))return 20;
 if(G.name==='c2canal')return 16;
 if(G.name?.startsWith('c2'))return sc?.id==='covil'?10:sc?.id==='ecos'?8:sc?.id==='t4'?9:G.prog.c2boss?12:6;
 return G.name==='yard'?4:1
}
function rewardRate(sc){const lv=areaLevel(sc);return lv>=20?10:lv>=16?7:lv>=10?3:lv>=6?2:1}
function fieldHP(sc,base){return Math.ceil(base*(1+.079*areaLevel(sc)))}
function gainXP(n,x,y){if(P?.id==='estein'||n<=0)return;const pr=G.prog;if(!pr)return;pr.xp+=n;if(P&&x!=null)addWord('+'+n+' XP',x,y,'#9fe8ff');
 while(pr.lv<XPN.length&&pr.xp>=XPN[pr.lv]){pr.lv++;if(P&&!P.necro){P.hpMax=hpBase();P.hp=Math.min(P.hpMax,P.hp+20)}toast('NÍVEL '+pr.lv+' · HP máximo +9');sfx.ok();A.tone(660,.1,'square',.06);A.tone(990,.16,'square',.06,0,.1);if(P)burst(P.x,P.y-20,18,['#9fe8ff','#ffffff','#ffe08a'],2,24,1)}}
function giveItem(k,n=1){G.prog.items[k]=(G.prog.items[k]||0)+n;toast('Obteve: '+ITEMS[k].n+(n>1?' ×'+n:''));sfx.ok();gainXP(5)}
function useItem(k){const it=ITEMS[k],pr=G.prog;if(!pr.items[k])return false;if(P.hp>=P.hpMax&&!(it.ten&&P.ten<100)){toast('HP já está cheio.');return false}pr.items[k]--;P.hp=Math.min(P.hpMax,P.hp+it.hp);if(it.ten)P.ten=Math.min(100,P.ten+it.ten);sfx.ok();addWord('+'+it.hp+' HP',P.x,P.y-50,'#6aff8a');return true}
function talkOnce(key,xp=5){const pr=G.prog;if(pr.talked[key])return false;pr.talked[key]=1;gainXP(xp);return true}
function stats(){const lv=G.prog.lv,w=P&&P.weapon?6:0;return[['HP',Math.round(P.hp)+' / '+P.hpMax],['TENSÃO VITAL',Math.round(P.ten)+' / 100'],['FORÇA',(10+lv*2+w)+(w?'  (cano +6)':'')],['DEFESA',8+lv],['AGILIDADE',12+lv],['NÚCLEO',progView().awake?'DESPERTO':'???']].concat(G.prog.hand?[['MÃO DIREITA','SOBRECARGA']]:[])}

/* ---------- ícones em pixel (gerados uma vez) ---------- */
const ICO={},ICV={};const ICOC=n=>ICV[n];
function mkIco(name,w,h,fn){const pb=new PB(w,h),M=()=>new MK(w,h);fn(pb,M);outline(pb);ICV[name]=pb.canvas();ICO[name]=ICV[name].toDataURL()}
function buildIcons(){
 mkIco('hp',9,8,(pb,M)=>{const m=M();m.ell(2.6,2.6,2.2,2.2);m.ell(6.4,2.6,2.2,2.2);m.poly([[.6,3.4],[8.4,3.4],[4.5,7.6]]);paint(pb,m,RMP('#ffb0b8','#ff4a5a','#b01a34','#5a0a18'))});
 mkIco('ten',8,9,(pb,M)=>{const m=M();m.poly([[5,0],[1,5],[4,5],[2,9],[7,3.6],[4.4,3.6],[6.4,0]]);paint(pb,m,RMP('#fff6c8','#ffd23a','#c88a14','#6a4a04'))});
 mkIco('risk',9,9,(pb,M)=>{const m=M();m.ell(4.5,4.5,4,4);paint(pb,m,RMP('#e8c4ff','#b45cff','#6a24a8','#2e0a54'));lineP(pb,2,2,4,4,PK('#ffffff'));lineP(pb,4,4,3,7,PK('#ffffff'));lineP(pb,4,4,7,3,PK('#ffffff'))});
 mkIco('onigiri',14,13,(pb,M)=>{const m=M();m.poly([[7,.5],[13.5,12],[.5,12]]);paint(pb,m,RMP('#ffffff','#eef0f4','#c4c8d2','#7a808c'));const n=M();n.rect(4,8,6,5);fill(pb,n,PK('#1e3a2a'));pb.set(6,9,PK('#3a6a4a'))});
 mkIco('cha',10,14,(pb,M)=>{const m=M();m.rect(1,1,8,12);paint(pb,m,RMP('#c8f0b0','#6ab04a','#3a7a2a','#1a3a10'));const l=M();l.rect(2,5,6,4);fill(pb,l,PK('#f4f0e0'));pb.set(4,6,PK('#3a7a2a'));pb.set(5,7,PK('#3a7a2a'))});
 mkIco('curativo',14,10,(pb,M)=>{const m=M();m.rect(1,1,12,8);paint(pb,m,RMP('#ffffff','#f0ece4','#c8c0b0','#7a7264'));const c=M();c.rect(6,2,2,6);c.rect(4,4,6,2);fill(pb,c,PK('#e83a4a'))});
 mkIco('pao',14,11,(pb,M)=>{const m=M();m.ell(7,6,6.4,4.6);paint(pb,m,RMP('#fff0b8','#f2c46a','#c88a2a','#6a4410'));for(let i=3;i<12;i+=3){pb.set(i,4,PK('#fff6d8'));pb.set(i+1,7,PK('#c88a2a'))}});
 mkIco('erva',14,14,(pb,M)=>{for(const[a,b]of[[3,12],[7,10],[11,12]]){const m=M();m.poly([[a,13],[a+2,b-8],[a+4,13]]);paint(pb,m,RMP('#e8fff0','#8ae8c0','#3a9a7a','#14503c'))}});
 mkIco('frag',12,14,(pb,M)=>{const m=M();m.poly([[6,1],[11,6],[6,13],[1,6]]);paint(pb,m,RMP('#ffffff','#e5b8ff','#9a4ae0','#4a1a7a'))});
 mkIco('page',11,13,(pb,M)=>{const m=M();m.poly([[1,1],[10,.5],[10,12],[1,12.5]]);paint(pb,m,RMP('#fff8e0','#f0e4c0','#c8b890','#7a6a48'));for(let y=3;y<11;y+=2)lineP(pb,3,y,8,y,PK('#b0a080'))});
 mkIco('mem',13,11,(pb,M)=>{const m=M();m.rect(1,1,11,9);paint(pb,m,RMP('#e8d8b0','#c8a860','#8a6a2a','#4a3410'));const p=M();p.rect(2,2,9,6);fill(pb,p,PK('#8ab0d0'));pb.set(5,5,PK('#2a2a30'));pb.set(8,5,PK('#ff9a3a'))});
 mkIco('lock',9,11,(pb,M)=>{const a=M();a.ell(4.5,3.5,3,3);const i=M();i.ell(4.5,3.5,1.6,1.6);a.sub(i);a.rect(1,5,7,6);paint(pb,a,RMP('#e8e0ff','#8a7ab0','#4a3a6a','#1a1430'));pb.set(4,7,PK('#14101c'));pb.set(4,8,PK('#14101c'))});
 mkIco('core',13,13,(pb,M)=>{const m=M();m.poly([[6.5,0],[13,6.5],[6.5,13],[0,6.5]]);paint(pb,m,RMP('#f4e0ff','#b45cff','#6a24a8','#2e0a54'));const c=M();c.ell(6.5,6.5,2,2);fill(pb,c,PK('#ffffff'))});
 document.documentElement.style.setProperty('--ico-hp',`url(${ICO.hp})`);document.documentElement.style.setProperty('--ico-ten',`url(${ICO.ten})`);document.documentElement.style.setProperty('--ico-risk',`url(${ICO.risk})`)}

/* ---------- tutorial rápido do HUD ---------- */
function hudTutorial(){if(G.prog.tut)return Promise.resolve();G.prog.tut=true;const el=$('tut');
 $('tutk').textContent=TOUCH?'Vermelho: golpe · Azul: esquiva · Roxo: pulso · Cinza: guarda':'Z golpe · X esquiva · C pulso · Shift guarda · I menu';
 el.hidden=false;G.paused=true;G.tutT=G.t;sfx.menu();return new Promise(r=>{let ok=false;const done=()=>{if(ok)return;ok=true;el.hidden=true;G.paused=false;G.tutDone=null;r()};el.onclick=done;G.tutDone=done})}

/* ---------- inventário ---------- */
const INV={on:false,tab:0,sel:0};const TABS=['ITENS','MEMÓRIAS','CÓDICE','PODERES'];
const SKILLS=[{x:50,y:12,core:1},{x:22,y:36},{x:50,y:40},{x:78,y:36},{x:12,y:64},{x:34,y:66},{x:50,y:70},{x:66,y:66},{x:88,y:64},{x:30,y:90},{x:50,y:94},{x:70,y:90}],SKL=[[0,1],[0,2],[0,3],[1,4],[1,5],[2,6],[3,7],[3,8],[5,9],[6,10],[7,11]];
function openInv(){if(['a3estein','a3kaiser'].includes(G.name)||INV.on||G.menu||!P||G.name==='title'||G.name==='prologue')return;INV.on=true;G.paused=true;INV.sel=0;$('inv').hidden=false;sfx.menu();renderInv()}
function closeInv(){INV.on=false;$('inv').hidden=true;G.paused=false;sfx.menu()}
function invEntries(){const pr=G.prog;if(INV.tab===0)return Object.keys(ITEMS).filter(k=>(typeof ITEM_BASE==='undefined'||ITEM_BASE.includes(k))||pr.items[k]>0||(pr.got&&pr.got[k])).map(k=>({k,ico:k,n:ITEMS[k].n,c:pr.items[k]||0,d:ITEMS[k].d,use:true}));
 if(INV.tab===1)return Guia.memories().concat(MEMS.map((m,i)=>{const g=G.col.mem.includes(i);return{ico:'mem',n:g?m.t:'Memória ???',d:g?m.x:'Ainda não encontrada.',got:g}}));
 if(INV.tab===2)return CODEX.filter(c=>!c.req||G.prog[c.req]).map(c=>{if(c.pg==null)return{ico:'page',n:c.t,d:c.x,got:true};const g=G.col.pages.includes(c.pg),p=PAGES[c.pg];return{ico:'page',n:c.t,d:c.x+(g?'  ·  Conto de Ninar: '+p.x:'  ·  (Conto de Ninar desta entrada ainda perdido.)'),got:true,pg:g}});
 const aw=progView().awake;return SKILLS.map((s,i)=>i===0&&aw?{n:'Pulso Exponencial',d:'Desperto no Voto de Sacrifício. A Tensão dobra a cada batida e explode num único golpe.',core:1,open:1}:i===1&&G.prog.c2bal?{n:'Equilíbrio de Tensão',d:'Com a Tensão cheia, segure PULSO até assentar: 10 s mais rápido e com o dobro de dano.',open:1}:i===2&&G.prog.c2boss?{n:'Tensão Passiva (instável)',d:'Jinichi mostrou o caminho: manter o Fluxo constante sem queimar os dedos. Ainda fora do seu alcance.',open:1}:{n:'???',d:i===0?'Um poder dorme no peito de Hakkai.':'Poder bloqueado. O Núcleo ainda não revelou este caminho.',lock:1})}
function invList(){return INV.tab===1||INV.tab===2}
function renderInv(){const pr=G.prog,el=$('inv'),V=progView(),aw=V.awake;
 $('itab').innerHTML=TABS.map((t,i)=>`<button type="button" data-t="${i}" class="${i===INV.tab?'on':''}">${t}</button>`).join('');
 FACES.show($('ipf'),FACES.hero(),FACES.mood(),portraitV('hakkai'));
 $('ilv').textContent='NV '+V.lv;$('ittl').textContent=aw?'Mensageiro do Fim':'2º ano · Colégio Meiryo';$('ixp').style.width=Math.round(V.xpK*100)+'%';$('ixpt').textContent=V.next==null?'XP MÁXIMO':'XP '+V.xp+' / '+V.next;
 $('ist').innerHTML=stats().map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join('');
 $('icol').innerHTML=`<div>Memórias<b>${V.mem}/${V.memT}</b></div><div>Contos<b>${V.pages}/${V.pagesT}</b></div><div>Salvos<b>${V.saved}/${V.savedT}</b></div><div class="coin">Moedas<b>${(G.prog&&G.prog.coins)||0}</b></div>`;
 const E=invEntries();INV.sel=Math.min(INV.sel,E.length-1);const body=$('ibody');
 if(INV.tab===0){body.className='grid';body.innerHTML=E.map((e,i)=>`<button type="button" data-i="${i}" class="slot ${i===INV.sel?'on':''} ${e.c===0?'dim':''}" title="${e.n}"><img src="${ICO[e.ico]}" alt=""><span>${e.c?'×'+e.c:''}</span></button>`).join('')}
 else if(invList()){body.className='list';const pg=Math.floor(INV.sel/INV_PG),np=Math.ceil(E.length/INV_PG);body.innerHTML=E.slice(pg*INV_PG,pg*INV_PG+INV_PG).map((e,j)=>{const i=pg*INV_PG+j;return`<button type="button" data-i="${i}" class="ent ${i===INV.sel?'on':''} ${e.got===false?'dim':''}"><img src="${ICO[e.ico]}" alt="">${e.n}${e.pg?'<em>✦ conto</em>':''}</button>`}).join('')+(np>1?`<div class="ipg"><button type="button" data-pg="-1">◂</button><span>${pg+1} / ${np}</span><button type="button" data-pg="1">▸</button></div>`:'')}
 else{body.className='tree';let svg='<svg viewBox="0 0 100 104" preserveAspectRatio="none">'+SKL.map(([a,b])=>`<line x1="${SKILLS[a].x}" y1="${SKILLS[a].y}" x2="${SKILLS[b].x}" y2="${SKILLS[b].y}"/>`).join('')+'</svg>';
  body.innerHTML=svg+E.map((e,i)=>`<button type="button" data-i="${i}" class="node ${e.open?'open':''} ${e.core?'core':''} ${i===INV.sel?'on':''}" style="left:${SKILLS[i].x}%;top:${SKILLS[i].y}%"><img src="${ICO[e.open||e.core?'core':'lock']}" alt=""></button>`).join('')}
 const e=E[INV.sel];$('iname').textContent=e?e.n+(e.c!=null?'  ×'+e.c:''):'';$('idesc').textContent=e?e.d:'';const ic=e?ICO[e.ico||(e.open||e.core?'core':'lock')]:'';const di=$('idico');if(ic)di.src=ic;di.style.visibility=ic?'visible':'hidden';
 const ub=$('iuse');ub.hidden=!(e&&e.use);ub.disabled=!(e&&e.c>0);
 $('ihelp').textContent=TOUCH?'Toque para escolher · USAR para consumir':'Setas: escolher · Z: usar · Q/E: abas · I ou Esc: fechar';
 el.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{INV.tab=+b.dataset.t;INV.sel=0;sfx.menu();renderInv()});el.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{if(INV.sel===+b.dataset.i&&INV.tab===0){invUse();return}INV.sel=+b.dataset.i;sfx.menu();renderInv()})
 el.querySelectorAll('[data-pg]').forEach(b=>b.onclick=()=>{const n=E.length;INV.sel=clamp((Math.floor(INV.sel/INV_PG)+(+b.dataset.pg))*INV_PG,0,n-1);sfx.menu();renderInv()});
 fitBox(el.querySelector('.iv'))}
const INV_PG=7;
/* nada rola: o painel encolhe por inteiro até caber na tela */
function fitBox(el,mw,mh,box){if(!el)return;el.style.transform='';el.style.transformOrigin='center center';const W0=mw||innerWidth*.96,H0=mh||innerHeight*.94,w=el.scrollWidth,h=el.scrollHeight;const k=Math.min(1,W0/Math.max(1,w),H0/Math.max(1,h));if(k>=.999)return;
 const r=el.getBoundingClientRect(),B=box||{left:0,top:0,width:innerWidth,height:innerHeight},dx=B.left+B.width/2-(r.left+r.width/2),dy=B.top+B.height/2-(r.top+Math.max(r.height,h)/2)+(Math.max(r.height,h)-r.height)/2;el.style.transform=`translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px) scale(${k.toFixed(3)})`}
function invUse(){const e=invEntries()[INV.sel];if(e&&e.use&&useItem(e.k))renderInv()}
function updInv(){if(!INV.on)return;const n=invEntries().length,body=$('ibody'),cols=INV.tab===0?Math.max(1,Math.floor((body.clientWidth-20)/76)):1;let ch=false;
 if(inp.p('right')){INV.sel=(INV.sel+1)%n;ch=true}if(inp.p('left')){INV.sel=(INV.sel+n-1)%n;ch=true}if(inp.p('down')){INV.sel=Math.min(n-1,INV.sel+cols);ch=true}if(inp.p('up')){INV.sel=Math.max(0,INV.sel-cols);ch=true}
 if(inp.p('tabR')){INV.tab=(INV.tab+1)%4;INV.sel=0;ch=true}if(inp.p('tabL')){INV.tab=(INV.tab+3)%4;INV.sel=0;ch=true}
 if(inp.p('atk')){inp.eat('atk');invUse()}if(inp.p('inv')||inp.p('skip')||inp.p('dash')){inp.eat('skip');closeInv();return}if(ch){sfx.menu();renderInv()}}
addEventListener('keydown',e=>{if(e.repeat)return;const k=e.key.toLowerCase();if(k==='i'){if(INV.on)closeInv();else openInv()}if(INV.on&&(k==='q'||k==='e')){INV.tab=(INV.tab+(k==='e'?1:3))%4;INV.sel=0;sfx.menu();renderInv()}});

/* cartão de entrada do chefe (estilo Buu's Fury) */
function bossCard(name,sub){$('bc1').textContent=name;$('bc2').textContent=sub;const el=$('bcard');el.classList.add('on');sfx.boom();setTimeout(()=>el.classList.remove('on'),3200)}
