/* =====================================================================
   c2_hunt.js — Capítulo 2, Bloco 3 (livro, cap. 4, 20:00–22:00)
   interiores de Belt (alfaiataria, taverna), flashback do acidente,
   perseguição pelos telhados, investigação (taverna/cais),
   estaleiros desativados (furtividade), portão do estaleiro e galpão.
   O ato de Julios fica para o próximo bloco.
   ===================================================================== */
/* ---------- elenco ---------- */
{const SK=RMP('#ffe2c4','#eebc94','#c88a62','#8a5634'),SK2=RMP('#f0cca8','#d0a07a','#a87250','#6a4226');
 const hum=(b,o)=>Object.assign({},SPEC[b],{skin:SK,umb:false,out:'coat',cloth:RMP('#5a4a3a','#3a2e24','#261e18','#140f0b'),trim:PK('#c8a050')},o);
 SPEC.coletor.umb=false;SPEC.coletor.skin=SK2;
 SPEC.alfaiate=hum('ped1',{hair:RMP('#f0f0f4','#c8c8d0','#9a9aa4','#5a5a62'),top:RMP('#7a5a4a','#5a4034','#3e2c24','#1e1612'),shirt:RMP('#ffffff','#e8e8ec','#b8b8c0','#7a7a82'),pants:RMP('#3a3a44','#26262e','#18181e','#0c0c10'),out:'tactical'});
 SPEC.taberneiro=hum('ped1',{b:'b',hair:RMP('#8a4a2a','#5a2a14','#3a1a0a','#1a0a04'),top:RMP('#e8dcc0','#c8b890','#988860','#5a4e30'),shirt:RMP('#e8dcc0','#c8b890','#988860','#5a4e30'),pants:RMP('#4a3a2a','#2e241a','#1e1810','#0e0a06'),out:'tank'});
 SPEC.quiosque=hum('ped3',{hair:RMP('#4a3a5a','#2e2238','#1e1626','#0e0a12'),top:RMP('#5a6a4a','#3e4a32','#2a3222','#141810')});
 SPEC.informante=hum('ped1',{hair:RMP('#3a3a3e','#242428','#18181a','#0c0c0e'),top:RMP('#3a3428','#28241c','#1a1812','#0c0a08'),skin:SK2});
 SPEC.coletor2=hum('ped0',{hair:RMP('#5a4a3a','#3a2e24','#241c16','#100c08'),top:RMP('#4a4a3a','#323228','#22221a','#10100c'),skin:SK2});
 SPEC.capanga=hum('ped1',{hair:RMP('#2a2a2e','#1a1a1e','#101012','#060608'),top:RMP('#6a4a2a','#4a321c','#301e10','#180e06'),pants:RMP('#3a3a3e','#26262a','#18181c','#0c0c0e')});
 SPEC.guarda=hum('ped1',{b:'t',hair:RMP('#2a2a2e','#1a1a1e','#101012','#060608'),top:RMP('#4a5a3a','#323e26','#222a1a','#10140c'),pants:RMP('#2a3022','#1c2016','#12160e','#080a06'),shirt:RMP('#3a3a3e','#26262a','#18181c','#0c0c0e'),cloth:RMP('#5aff7a','#2e8a3a','#1a4a24','#0e2414'),trim:PK('#5aff7a'),out:'tactical'});
 SPEC.tio=hum('ped1',{hair:RMP('#4a4a50','#2e2e34','#1e1e22','#0e0e10'),top:RMP('#8aa0c0','#5a7090','#3e4e68','#1e2634'),out:'tee'});
 SPEC.tia=hum('ped3',{hair:RMP('#6a4030','#4a2a1e','#2e1a12','#160c08'),top:RMP('#e8c8a8','#c8a080','#986e50','#5a3e2a')});
 addEventListener('DOMContentLoaded',()=>Object.assign(NAMES,{alfaiate:'ALFAIATE',taberneiro:'TABERNEIRO',quiosque:'VENDEDORA',informante:'INFORMANTE',coletor2:'COLETOR',capanga:'CAPANGA',guarda:'GUARDA',tio:'TIO DAISUKE',tia:'TIA'}))}
for(const k of['beltTailor','beltTav','c2flash','beltRoof','c2docks','c2gate','c2hall'])if(!CKS.includes(k))CKS.push(k);

/* ---------- utilidades ---------- */
const HMASK={};
function hVoid(k,W,H){let a=HMASK[k];if(!a){const c=C2ENV[k+'_m'];if(!c)return(x,y)=>x<0||y<0||x>=W||y>=H;const g=c.getContext('2d'),rows=W>2000?100:H;
 a=HMASK[k]=new Uint8Array(W*H);
 for(let y=0;y<H;y+=rows){
  const d=g.getImageData(0,y,W,Math.min(rows,H-y)).data;
  for(let i=0,j=y*W;i<d.length;i+=4)a[j++]=d[i]>127?1:0
 }}
 return(x,y)=>{const xi=x|0,yi=y|0;if(xi<0||yi<0||xi>=W||yi>=H)return true;return!a[yi*W+xi]}}
function layProps(list){return list.filter(p=>C2ENV[p[0]]).map(p=>propObj(C2ENV[p[0]],p[1],p[2],{noSolid:p[3]==='nosolid'}))}
function beltDress(){if(G.prog.c2outfit)P.id='hakkai_belt'}
function hBase(sc,L,key){resetPlayerFlags();c2Init();c2UseEnv();beltDress();sc.L=L;sc.key=key;sc.mapW=L.W;sc.mapH=L.H;sc.bounds={x:4,y:4,w:L.W-8,h:L.H-8};sc.solids=[];sc.combat=false;sc.noPulse=true;sc.t=0;sc.voidAt=hVoid(key,L.W,L.H);G.hud=true;sc.focus=null;}
async function timeCard(t,sub){G.cut=true;obj('');await fadeTo(1,24);await banner(t+(sub?' · '+sub:''),120,true)}
/* quando a câmera passa da borda (para centralizar o personagem), o cenário continua esticando a última linha/coluna */
function bgExtend(bg){}
function hDraw(sc,amb,extra){const w=VIEW.w,h=VIEW.h;viewBegin();ctx.fillStyle='#07050d';ctx.fillRect(0,0,w,h);worldBegin();ART.outside(sc);const bg=C2ENV[sc.key];if(bg){bgExtend(bg);SCENERY.draw(bg,sc.key)}if(sc.key==='h_docks'||sc.key==='h_gate')Fundicoes.night(sc);if(extra&&extra.floor)extra.floor();sortDraw(sc.actors,sc.props,sc.en);drawPts();if(extra&&extra.top)extra.top();if(G.name.startsWith('a3'))STAGE.aether(sc);if(amb)lighting(amb,sc.lights?sc.lights(sc):[{x:P.x,y:P.y-20,r:60,a:.4}])}
/* câmera que mostra o máximo do alto (paredes, passarelas) sem perder o jogador */
function camTop(sc,minTop=0,marg=34){const f=sc.focus;if(f)return f.y;const top=Math.max(minTop,P.y-VIEW.h+marg);return top+VIEW.h/2}
function follow(sc,j,gap=34){if(G.cut||j.goal||j.lock)return;leaveParty(j);const d=dist(j.x,j.y,P.x,P.y);if(d>gap+6){const dx=P.x-j.x,dy=P.y-j.y,l=Math.hypot(dx,dy),s=Math.min(l-gap,Math.max(1.3,(P.speed||1.4)*1.08));Passos.toward(sc,j,P.x,P.y,s)}else j.moving=false}
/* salto em arco controlado pela cena (telhados, descida para a rua) */
function leapTo(a,x,y,T=24,h=22){return new Promise(r=>{a.leap={sx:a.x,sy:a.y,tx:x,ty:y,t:0,T,h,r};a.goal=null})}
function stepLeaps(list){for(const a of list){const L=a.leap;if(!L)continue;L.t++;const k=Math.min(1,L.t/L.T);a.x=L.sx+(L.tx-L.sx)*k;a.y=L.sy+(L.ty-L.sy)*k;a.z=Math.sin(k*Math.PI)*L.h;a.moving=true;a.anim+=.5;if(Math.abs(L.tx-L.sx)>1){a.face='s';a.flip=L.tx<L.sx}if(L.t>=L.T){a.z=0;a.leap=null;a.moving=false;burst(a.x,a.y,6,['#8a8478','#5a554c'],1,14,1);sfx.step();L.r()}}}

/* ---------- inimigos humanos (capangas e guardas) ---------- */
const HUMT={capanga:{hp:11,r:8,dmg:9,spd:1.15,xp:12,coin:5,wind:16,knife:1},guarda:{hp:17,r:8,dmg:11,spd:1,xp:16,coin:7,wind:18,block:.45,combo:2}};
function humSpawn(sc,k,x,y,o={}){const role=(sc.en?.length||0),T=HUMT[k],e=mk(k,x,y,Object.assign({k,hum:1,hp:fieldHP(sc,T.hp),max:fieldHP(sc,T.hp),r:T.r,st:'in',t:0,cd:22+role%4*10,vx:0,vy:0,hitT:0,dead:false,speed:T.spd,face:'d',role,slot:(role*2.4+.25)%6.28,evade:0,knCd:60+role%5*20,hits:0},o));(sc.en||(sc.en=[])).push(e);burst(x,y-10,8,['#8a8478','#cfd6e4'],1.2,16,1);return e}
function humTargets(sc){const L=[];for(const e of sc.en||[])if(!e.dead)L.push({owner:e,x:e.x,y:e.y-14,r:e.r+4,hit:(n,h)=>humHit(sc,e,n,h)});for(const k of sc.knives||[])L.push({owner:k,x:k.x,y:k.y,r:5,hit:()=>{k.dead=1;burst(k.x,k.y,6,['#cfd6e4','#ffffff'],1.2,10,1);sfx.clang()}});return L}
function humHit(sc,e,n,heavy){const T=HUMT[e.k];
 /* o guarda bloqueia golpes leves de frente: quebre com golpe pesado ou pelas costas */
 if(T.block&&!heavy&&(e.st==='move'||e.st==='guard')&&!(e.stun>0)){const fa=Math.atan2(P.y-e.y,P.x-e.x),ea=Math.atan2(e.fy||0,e.fx||1),da=Math.abs(((fa-ea)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI);if(da<1.3&&(e.st==='guard'||e.hits++%3===0)){if(e.st!=='guard'){e.st='guard';e.t=0}sfx.clang();addWord("BLOQUEOU",e.x,e.y-44,"#cfd6e4");burst(e.x+(e.fx||0)*6,e.y-18,6,["#ffffff","#cfd6e4"],1.4,10,1);return}}
 const d=Math.round(n*(e.stun>0?1.4:1)*10)/10;e.hp-=d;e.hitT=10;e.shiver=true;const a=Math.atan2(e.y-P.y,e.x-P.x),k=heavy?4.6:2.2;e.vx+=Math.cos(a)*k;e.vy+=Math.sin(a)*k;
 if(heavy&&e.st==='guard'){e.stun=40;addWord('GUARDA QUEBRADA',e.x,e.y-44,'#ffe08a')}if(e.st==='wind'||e.st==='strike'||heavy){e.st='rec';e.t=0}
 addNum(d,e.x,e.y-34,'#ffe08a');burst(e.x,e.y-14,6,['#ffffff','#ffd0a0'],1.5,12,1);
 if(e.hp<=0){e.dead=true;e.lie=true;e.shiver=false;e.st='dead';e.t=0;sfx.thud(1);gainXP(T.xp*rewardRate(sc),e.x,e.y-40);coinDrop(e.x,e.y,T.coin+(Math.random()*3|0));P.ten=Math.min(100,P.ten+6);G.stats.brasas++}}
function humUpdate(sc){if(!sc.en)return;let atk=sc.en.filter(e=>!e.dead).filter(e=>e.st==='wind'||e.st==='strike'||e.st==='throw').length;
 for(const e of sc.en){e.t++;if(e.hitT>0&&--e.hitT===0)e.shiver=false;if(e.stun>0)e.stun--;
  if(e.dead){e.alpha=Math.max(0,1-(e.t-40)/30);if(e.t>70)e.gone=1;continue}
  e.vx*=.8;e.vy*=.8;move(e,e.vx,e.vy,sc);if(G.cut||e.z>0){e.moving=false;e.pose=null;continue}
  const T=HUMT[e.k],dx=P.x-e.x,dy=P.y-e.y,d=Math.hypot(dx,dy)||1;e.pose=null;e.knCd--;if(e.evade>0)e.evade--;
  if(e.st==='in'){if(e.t>20)e.st='move'}
  else if(e.st==='move'){
   // Frente e flancos têm lugares estáveis. Um novo ataque já ocupa sua vaga.
   const slot=e.slot,side=e.role%2?1:-1;
   const ring=atk>=2?60:T.knife&&e.knCd<35?78:21;
   const tx=P.x+Math.cos(slot)*ring,ty=P.y+Math.sin(slot)*ring*.74;
   const mx=tx-e.x,my=ty-e.y,ml=Math.hypot(mx,my);
   const ox=e.x,oy=e.y;
   if(ml>3){
    const drift=e.wall>8?side:0;
    move(e,(mx-drift*my)/ml*T.spd,(my+drift*mx)/ml*T.spd,sc);
    e.wall=Math.hypot(ox-e.x,oy-e.y)<.1?(e.wall||0)+1:Math.max(0,(e.wall||0)-.4);
    e.moving=true;e.anim++
   }else e.moving=false;
   setFacing(e,dx,dy);
   if(e.stun>0||e.engaged>0)continue;
   if(P.atkT>8&&d<28&&T.knife&&e.evade<=0&&P.combo===2){
    e.evade=140;e.vx=-dy/d*3.4*side;e.vy=dx/d*3.4*side;ghost(e);continue
   }
   e.cd--;
   if(atk>=2||sc.t<sc.nextStrike)continue;
   if(e.cd<=0&&d<46){
    e.st='wind';e.t=0;e.dx=dx/d;e.dy=dy/d;atk++;sc.nextStrike=sc.t+12;sfx.warn()
   }else if(T.knife&&e.knCd<=0&&d>60&&d<150){
    e.st='throw';e.t=0;e.knCd=150+e.role%4*15;atk++;sc.nextStrike=sc.t+16;sfx.warn()
   }}
  else if(e.st==='guard'){e.moving=false;e.pose='guard';setFacing(e,dx,dy);if(e.t>26){e.st='move';e.cd=Math.min(e.cd,12)}}
  else if(e.st==='wind'){e.moving=false;e.pose='guard';const w=e.combo1?9:T.wind;if(e.t<w-6){e.dx=dx/d;e.dy=dy/d}if(e.t>w){e.st='strike';e.t=0;sfx.swing()}}
  else if(e.st==='strike'){e.pose='atk1';move(e,e.dx*3.2,e.dy*3.2,sc);if(e.t<7&&!e.hitP&&dist(e.x+e.dx*8,e.y+e.dy*8,P.x,P.y)<15){e.hitP=1;hurt(T.dmg,e.x,e.y)}
   if(e.t>8){e.hitP=0;if(T.combo&&!e.combo1){e.combo1=1;e.st='wind';e.t=0}else{e.combo1=0;e.st='rec';e.t=0}}}
  else if(e.st==='throw'){e.moving=false;e.pose='guard';setFacing(e,dx,dy);if(e.t===8){e.kx=P.x;e.ky=P.y}if(e.t>20){(sc.knives||(sc.knives=[])).push({x:e.x,y:e.y-16,vx:(e.kx-e.x)/Math.hypot(e.kx-e.x,e.ky-e.y)*3.8,vy:(e.ky-e.y)/Math.hypot(e.kx-e.x,e.ky-e.y)*3.8,t:0});sfx.swing();e.st='rec';e.t=0}}
  else if(e.st==='rec'){e.moving=false;if(e.t>22){e.st='move';e.cd=28+e.role%4*8}}
  }
 for(let i=0;i<sc.en.length;i++)for(let j=i+1;j<sc.en.length;j++){const a=sc.en[i],c=sc.en[j];if(a.dead||c.dead)continue;const dx=c.x-a.x,dy=c.y-a.y,d=Math.hypot(dx,dy);if(d>0&&d<16){const p=(16-d)/2;a.x-=dx/d*p;a.y-=dy/d*p;c.x+=dx/d*p;c.y+=dy/d*p}}
 if(sc.knives){for(const k of sc.knives){k.t++;k.x+=k.vx;k.y+=k.vy;if(!k.dead&&!G.cut&&dist(k.x,k.y,P.x,P.y-14)<9){k.dead=1;hurt(6,k.x,k.y)}if(sc.voidAt&&sc.voidAt(k.x,k.y+14))k.dead=1}sc.knives=sc.knives.filter(k=>!k.dead&&k.t<70)}
 sc.en=sc.en.filter(e=>!e.gone)}
function humTele(sc){for(const e of sc.en||[]){if(e.dead)continue;if(e.st==='wind')TELE.mark(()=>{ART.target(e.x+e.dx*12,e.y+e.dy*12,10,10,e.t/(e.combo1?9:HUMT[e.k].wind),'#ff8b4f');ctx.globalAlpha=.35+.35*Math.sin(e.t*.6);ctx.strokeStyle='#ff5a3a';ctx.lineWidth=1;ctx.beginPath();ctx.arc(e.x+e.dx*12,e.y+e.dy*12,10,0,7);ctx.stroke();ctx.globalAlpha=1});
  if(e.st==='throw')TELE.mark(()=>{ctx.globalAlpha=.45;ctx.strokeStyle='#ffb050';ctx.setLineDash([2,3]);ctx.beginPath();ctx.moveTo(e.x,e.y-16);ctx.lineTo(e.kx!=null&&e.t>8?e.kx:P.x,(e.ky!=null&&e.t>8?e.ky:P.y)-14);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1});
  if(e.stun>0&&G.t%8<4){ctx.fillStyle='#ffe08a';ctx.fillRect(Math.round(e.x)-1,Math.round(e.y)-50,2,2)}
  if(e.hp<e.max){const w=16;ctx.fillStyle='#0a0612';ctx.fillRect(Math.round(e.x-w/2)-1,Math.round(e.y-44),w+2,3);ctx.fillStyle='#ff8a5a';ctx.fillRect(Math.round(e.x-w/2),Math.round(e.y-43),Math.round(w*Math.max(0,e.hp)/e.max),1)}}
 for(const k of sc.knives||[]){ctx.fillStyle='#cfd6e4';ctx.fillRect(Math.round(k.x)-2,Math.round(k.y)-1,4,2);ctx.fillStyle='#ffffff';ctx.fillRect(Math.round(k.x+k.vx*.5),Math.round(k.y),1,1)}}
const humAlive=sc=>(sc.en||[]).some(e=>!e.dead);

/* =====================================================================
   ALFAIATARIA (interior)
   ===================================================================== */
SCN.beltTailor={enter(a){const sc=this,L=C2LAY.tailor;hBase(sc,L,'int_tailor');sc.bounds={x:8,y:L.WALL+4,w:L.W-16,h:L.H-L.WALL-8};
  sc.props=layProps(L.props);sc.al=mk('alfaiate',L.tailor[0],L.tailor[1],{face:'d'});sc.ji=mk('jinichi',L.door[0]+24,L.H-26,{face:'u'});sc.actors=[P,sc.al,sc.ji];
  P.x=L.door[0];P.y=L.H-16;P.face='u';camSnap(sc,P.x,P.y-30);MUS.state('explore',1);saveCk('beltTailor',{});G.fade=1;
  sc.ints=[{x:L.tailor[0],y:L.tailor[1]+40,r:28,label:'Falar com o alfaiate',fn:()=>sc.talk()},{x:L.door[0],y:L.H-8,r:16,label:'Sair',fn:()=>sc.out()},{x:212,y:L.WALL+10,r:16,label:'Espelho',fn:async()=>{await narr(G.prog.c2outfit?'O sobretudo caiu bem. O garoto no espelho parecia alguém que sabia para onde ia.':'Um garoto de uniforme rasgado e cabelo branco. Ninguém em Belt se vestia assim.')}}];
  (async()=>{await fadeTo(0,20);if(!G.prog.c2outfit&&!G.prog.seen.tailorIn){G.prog.seen.tailorIn=1;G.cut=true;sfx.bell&&sfx.bell();await narr('Sinos de latão tilintaram sobre a porta. Cheiro de cera e tecido novo.');
    await say('alfaiate','— Clientes a esta hora? E com essas roupas rasgadas...','n');await say('jinichi','— Ele precisa de algo que aguente briga e que não chame atenção.','grin');G.cut=false}
   obj(G.prog.c2outfit?'Explore Belt com Jinichi':'Fale com o alfaiate')})()},
 async talk(){const sc=this;if(G.prog.c2outfit){await say('alfaiate',pick(['— Se rasgar, traga de volta. Costuro de graça para quem paga adiantado.','— Esse tecido aguenta faísca. Já vi um cliente atravessar um incêndio com ele.']),'n');return}
  G.cut=true;obj('');await say('alfaiate','— Fique parado. Ombros largos, braços longos... sei exatamente o que serve.','n');sfx.door();await fadeTo(1,20);
  await narr('Entre rolos de seda e couros exóticos, Hakkai escolheu o que seria sua nova pele.');
  P.id='hakkai_belt';G.prog.c2outfit=1;P.x=212;P.y=sc.L.WALL+14;P.face='u';sc.ji.x=250;sc.ji.y=P.y+16;sc.ji.face='s';sc.ji.flip=true;camSnap(sc,P.x,P.y-30);
  await fadeTo(0,24);await frameOn(sc,[P,sc.ji],2,18);await narr('Camisa de linho branco. Sobretudo preto com metal na gola. Botas de couro.');
  const traces=G.prog.shibuya?.casos;
  if(traces?.film===4){
   await say('alfaiate',traces.print==='album'?'— A tira do seu álbum tem um ponto que resiste ao fogo. Posso usar na bainha?':'— Viu o fio dourado nesta foto? Posso copiar o ponto da manga no seu casaco.');
   await say('hakkai','— Era do meu tio. Costure por dentro, onde eu consiga sentir.');
   traces.seam=true;G.prog.items.frag++;toast('Costura de domingo · +1 Fragmento de Fluxo')
  }
  if(traces?.cargo==='tools'){
   await say('alfaiate','— Ainda tem sal da sua cidade neste mosquetão. Vou prender uma bolsa de viagem nele.');
   traces.pouch=true;G.prog.items.erva+=2;toast('Bolsa do cais · +2 Ervas-fantasma')
  }
  P.face='d';await say('jinichi','— Agora sim. Pelo menos não vão te confundir com o lixo da rua.','grin');
  await say('jinichi','— Toma o troco. Não gasta tudo em cerveja.','n');addCoins(25);toast('+25 moedas');sc.focus=null;await zoomReset(12);gainXP(20);
  G.cut=false;obj('Explore Belt com Jinichi')},
 async out(){G.cut=true;sfx.door();await fadeTo(1,16);go('belt',{v:2,at:[BELT.TAILOR[0],BELT.TAILOR[1]+18]})},
 update(){const sc=this;sc.t++;updPlayer(sc);updActors(sc);updInts(sc);follow(sc,sc.ji,30);camFollow(sc,(sc.focus||P).x,(sc.focus||P).y-30,.12);if(!G.cut&&P.y>sc.L.H-10)sc.out()},
 draw(){const sc=this;hDraw(sc,'rgba(20,12,8,.26)')},
 lights(sc){return[{x:180,y:50,r:110,a:.5,c:'#ffd884',ca:.08},{x:300,y:40,r:70,a:.35,c:'#a8803a',ca:.06},{x:P.x,y:P.y-20,r:50,a:.35}]}};

/* =====================================================================
   TAVERNA (interior) — loja e informante
   ===================================================================== */
SCN.beltTav={enter(a){const sc=this,L=C2LAY.tavern;hBase(sc,L,'int_tavern');sc.bounds={x:8,y:L.WALL+4,w:L.W-16,h:L.H-L.WALL-8};
  sc.props=layProps(L.props);sc.kp=mk('taberneiro',L.keeper[0],L.keeper[1],{face:'d'});sc.ji=mk('jinichi',L.door[0]+24,L.H-26,{face:'u'});
  sc.pt=[mk('belt1',300,176,{face:'l'}),mk('belt2',378,166,{face:'r'}),mk('belt3',458,244,{face:'l'})];
  sc.inf=null;const inv=G.prog.c2roof&&!G.prog.c2docks;if(inv&&!(G.prog.c2inv||{}).tav)sc.inf=mk('informante',74,206,{face:'r'});
  sc.actors=[P,sc.kp,sc.ji,...sc.pt];if(sc.inf)sc.actors.push(sc.inf);
  P.x=L.door[0];P.y=L.H-16;P.face='u';camSnap(sc,P.x,P.y-30);MUS.state('warm',1);saveCk('beltTav',{});G.fade=1;
  sc.ints=[{x:L.keeper[0],y:L.keeper[1]+56,r:30,label:'Comprar',fn:()=>sc.shop()},{x:L.door[0],y:L.H-8,r:16,label:'Sair',fn:()=>sc.out()},
   {a:sc.pt[0],r:22,label:'Falar',fn:async()=>{await say('belt1','— A cerveja daqui faz o Fluxo ferver. Dizem que tem resíduo na cevada.','n');talkOnce('tav_p1',5)}},
   {a:sc.pt[1],r:22,label:'Falar',fn:async()=>{await say('belt2','— Trocaram a engrenagem do relógio central. Agora a meia-noite bate mais alto que nunca.','n');talkOnce('tav_p2',5)}},
   {a:sc.pt[2],r:22,label:'Falar',fn:async()=>{await say('belt3','— Licor de Ferrugem antes de briga, Tônico de Vapor depois. Regra de estivador.','n');talkOnce('tav_p3',5)}}];
  if(sc.inf)sc.ints.push({a:sc.inf,r:24,label:'Interrogar',fn:()=>sc.informant()});
  (async()=>{await fadeTo(0,20);if(!G.prog.seen.tavIn){G.prog.seen.tavIn=1;G.cut=true;await narr('Risadas, vapor de grelha e cheiro de carvão. Ninguém olhou duas vezes para os estranhos.');
    await say('jinichi','— Aqui se compra e se vende de tudo. Até o que não devia.','n');G.cut=false}obj(beltObj())})()},
 async shop(){if(!G.prog.seen.tavShop){G.prog.seen.tavShop=1;await say('taberneiro','— Moeda de Belt ou nada. Quem caça bicho lá fora sempre volta com umas no bolso.','n');await say('taberneiro','— A Cerveja de Engrenagem é a da casa: acende o Fluxo de qualquer um.','grin')}openShop('tav')},
 async informant(){const sc=this;G.cut=true;await frameOn(sc,[P,sc.inf],2,16);
  await say('hakkai','— Os coletores de almas. Pra onde eles levam os potes?','angry');
  await say('informante','— Abaixa a voz, garoto. Coleta de alma é engrenagem antiga. Mantém Belt de pé há séculos.','n');
  await say('informante','— Pra onde vão? Isso é mito. Quem entra no ramo vira parte da máquina e não sai pra contar.','n');
  await say('jinichi','— Isso não ajuda em nada.','cold');sc.focus=null;await zoomReset(12);
  (G.prog.c2inv||(G.prog.c2inv={})).tav=1;sc.ints=sc.ints.filter(i=>i.a!==sc.inf);gainXP(15);G.cut=false;obj(beltObj());saveCk('beltTav',{});if(G.prog.c2inv.cais)await beltInvDone()},
 async out(){G.cut=true;sfx.door();await fadeTo(1,16);go('belt',{v:2,at:[BELT.TAVERN[0],BELT.TAVERN[1]+18]})},
 update(){const sc=this;sc.t++;updPlayer(sc);updActors(sc);updInts(sc);follow(sc,sc.ji,30);camFollow(sc,(sc.focus||P).x,(sc.focus||P).y-30,.12);
  if(sc.t%4===0)part({x:336+rnd(-14,14),y:sc.L.WALL-8,vx:rnd(-.1,.1),vy:-rnd(.3,.8),l:24,L:24,c:pick(['#ffd06a','#ff8a2a','#fff0b0']),s:1,g:0,add:1});
  if(!G.cut&&P.y>sc.L.H-10)sc.out()},
 draw(){const sc=this;hDraw(sc,'rgba(24,12,6,.3)',{floor(){ctx.globalCompositeOperation='lighter';glow(336,sc.L.WALL-14,26+Math.sin(G.t*.3)*2,'#ff9a3a',.55);ctx.globalCompositeOperation='source-over'}})},
 lights(sc){return[{x:336,y:sc.L.WALL-10,r:120+Math.sin(G.t*.25)*6,a:.7,c:'#ff9a3a',ca:.14},{x:130,y:60,r:120,a:.45,c:'#ffd884',ca:.06},{x:400,y:150,r:90,a:.35,c:'#ffd884',ca:.05},{x:P.x,y:P.y-20,r:50,a:.35}]}};

/* =====================================================================
   FLASHBACK — a rodovia ao pôr do sol
   ===================================================================== */
SCN.c2flash={enter(){const sc=this;resetPlayerFlags();sc.mapW=VIEW.w;sc.mapH=VIEW.h;sc.solids=[];sc.props=[];sc.actors=[];sc.t=0;sc.ph='drive';sc.flash=0;sc.spd=3;G.hud=false;cam.x=cam.y=0;MUS.state('sad',2);G.fade=1;
  sc.kid=mk('hakkai_pj',VIEW.w*.5,VIEW.h*.8,{face:'d',lie:true});sc.kid.hidden=true;sc.actors=[sc.kid];saveCk('c2flash',{});
  (async()=>{G.cut=true;obj('');await fadeTo(0,50);await narr('A tarde caía sobre a rodovia, laranja e púrpura no vidro traseiro.');
   await say('tio','— Gostaria muito de saber como você está indo na escola, Shin.','n');
   await say('hakkai','— O mesmo de sempre, tio. É tudo igual. Parece que a vida não começa nunca.','n');
   await say('tia','— Você não pode se entediar com o seu futuro, querido. O colégio é a sua base.','n');
   await say('hakkai','— O senhor estudou a vida toda e tem uma casa mediana e um carro popular. Se a vida real é só isso...','grin');
   await narr('Os dois riram, sem mágoa nenhuma.');
   await say('tio','— Shin... ser homem não é ter um carro legal ou uma casa grande. Isso o vento leva.','n');
   await say('tio','— Ser homem é dar conta de enfrentar até a si mesmo, para que a vida não saia do lugar.','n');
   sc.ph='truck';sfx.honk&&sfx.honk();await wait(24);await say('tia','— CUIDADO! DAISUKE!!','fear');
   sc.flash=1;sfx.boom();sfx.glass();shake(8,30);await wait(4);G.fade=1;sc.ph='black';await wait(70);
   sc.ph='after';sc.kid.hidden=false;sfx.hiss&&sfx.hiss();await fadeTo(0,60);
   await narr('Metal retorcido. O chiado do radiador. As rodas ainda giravam no vazio.');
   await narr('O tio não se movia. A tia arquejou só pelos minutos que o carro levou para parar de oscilar.');
   await narr('Sob a luz indiferente dos postes, o menino que odiava a rotina ficou sozinho.');
   await wait(40);await fadeTo(1,50);await banner('PRESENTE · 20:00',120,true);go('beltRoof',{})})()},
 update(){const sc=this;sc.t++;if(sc.ph==='drive'||sc.ph==='truck')sc.off=(sc.off||0)+sc.spd;if(sc.flash>0)sc.flash=Math.max(0,sc.flash-.05);
  if(sc.ph==='after'&&sc.t%5===0)part({x:sc.carX+rnd(-16,16),y:VIEW.h*.66,vx:rnd(-.1,.2),vy:-rnd(.2,.5),l:60,L:60,c:pick(['#3a3a44','#4a4a52','#2a2a30']),s:2,g:-.002})},
 draw(){const sc=this,w=VIEW.w,h=VIEW.h;viewBegin();const hz=Math.round(h*.58),ro=Math.round(h*.68);
  if(sc.ph==='after'){const g=ctx.createLinearGradient(0,0,0,hz);g.addColorStop(0,'#0a0c1e');g.addColorStop(1,'#2a2440');ctx.fillStyle=g;ctx.fillRect(0,0,w,hz)}
  else{const g=ctx.createLinearGradient(0,0,0,hz);g.addColorStop(0,'#4a2a5a');g.addColorStop(.55,'#c8604a');g.addColorStop(1,'#ffb060');ctx.fillStyle=g;ctx.fillRect(0,0,w,hz);ctx.globalCompositeOperation='lighter';glow(w*.72,hz-8,40,'#ffd884',.9);ctx.globalCompositeOperation='source-over';ctx.fillStyle='#fff0c0';ctx.beginPath();ctx.arc(w*.72,hz-6,10,0,7);ctx.fill()}
  const night=sc.ph==='after';SCENERY.travel(w,hz,sc.off||0,night);
  for(const[k,col,hh,sp]of[[0,night?'#14142a':'#5a2a4a',26,.2],[1,night?'#0e0e1e':'#3a1a34',16,.5]]){ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(0,hz);for(let x=0;x<=w;x+=4){const X=x+(sc.off||0)*sp;ctx.lineTo(x,hz-hh*(.5+.5*Math.sin(X*.013+k*3)*Math.sin(X*.031+k)))}ctx.lineTo(w,hz);ctx.fill()}
  ctx.fillStyle=night?'#0c0c14':'#2a1a24';ctx.fillRect(0,hz,w,ro-hz);
  for(let i=0;i<14;i++){const x=((i*53-(sc.off||0)*.9)%(w+60)+w+60)%(w+60)-30,th=18+(i*7)%14;ctx.fillStyle=night?'#06060c':'#1a0e18';ctx.fillRect(x-1,hz+4-th,3,th);ctx.beginPath();ctx.arc(x,hz+4-th,7+(i%3),0,7);ctx.fill()}
  ctx.fillStyle=night?'#16161c':'#3a3036';ctx.fillRect(0,ro,w,h-ro);ctx.fillStyle=night?'#2a2a30':'#5a4a4a';ctx.fillRect(0,ro,w,2);
  for(let x=-((sc.off||0)*1.4%40);x<w;x+=40){ctx.fillStyle=night?'#6a6a5a':'#e8d8a0';ctx.fillRect(Math.round(x),Math.round(h*.82),18,2)}
  for(let x=-((sc.off||0)*1.2%60);x<w;x+=60){ctx.fillStyle=night?'#3a3a44':'#7a6a6a';ctx.fillRect(Math.round(x),ro-8,2,8)}ctx.fillStyle=night?'#3a3a44':'#8a7a7a';ctx.fillRect(0,ro-8,w,2);
  const cx=Math.round(w*.42),cy=Math.round(h*.8);sc.carX=cx;
  if(sc.ph==='truck'){const tx=w-((sc.t*6)%(w+80));ctx.globalCompositeOperation='lighter';glow(w*.95,cy-12,50+sc.t%20,'#fff8d8',.8);ctx.globalCompositeOperation='source-over'}
  if(sc.ph==='after'){ctx.globalCompositeOperation='lighter';glow(w*.78,ro-40,70,'#ffd884',.35);ctx.globalCompositeOperation='source-over';ctx.fillStyle='#2a2a30';ctx.fillRect(Math.round(w*.78),ro-60,2,60);ctx.fillRect(Math.round(w*.78)-8,ro-60,10,3)}
  if(sc.ph!=='black')drawFlashCar(cx,cy,sc.ph==='after',sc.t);
  if(sc.ph==='after'){cam.x=cam.y=0;worldBegin();sc.kid.x=cx+92;sc.kid.y=cy+14;drawActor(sc.kid);viewBegin()}
  if(sc.ph==='black'){ctx.fillStyle='#000';ctx.fillRect(0,0,w,h)}
  if(sc.flash>0){ctx.fillStyle=`rgba(255,255,255,${sc.flash})`;ctx.fillRect(0,0,w,h)}
  ctx.globalAlpha=sc.ph==='after'?.25:.12;ctx.fillStyle=sc.ph==='after'?'#000010':'#ff9a4a';ctx.fillRect(0,0,w,h);ctx.globalAlpha=1}};
function drawFlashCar(cx,cy,flip,t){ctx.save();ctx.translate(cx,cy);ctx.scale(2,2);if(flip){ctx.rotate(Math.PI*.96);ctx.translate(0,8)}const R=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};
 R(-30,-14,60,12,'#0a0608');R(-29,-13,58,10,flip?'#5a2a24':'#a83a2a');R(-29,-13,58,2,flip?'#7a3a30':'#d85a44');R(-29,-5,58,2,'#5a1a14');
 R(-18,-24,32,11,'#0a0608');R(-17,-23,30,10,flip?'#5a2a24':'#a83a2a');R(-15,-22,12,8,'#2a3a4a');R(-1,-22,12,8,'#2a3a4a');
 if(!flip){R(-14,-21,3,2,'#6a8498');R(0,-21,3,2,'#6a8498');ctx.fillStyle='#f0c8a0';ctx.fillRect(4,-19,4,4);ctx.fillStyle='#2e2e34';ctx.fillRect(4,-21,4,2);ctx.fillStyle='#f0c8a0';ctx.fillRect(-8,-19,4,4);ctx.fillStyle='#4a2a1e';ctx.fillRect(-9,-21,6,3);ctx.fillStyle='#ffffff';ctx.fillRect(-14,-20,3,3)}
 else{for(let i=0;i<6;i++){R(-15+i*4,-22+(i*3)%7,1,1,'#c8d8e8')}}
 R(26,-11,4,3,'#ffe8a0');R(-30,-11,3,3,'#c82a2a');
 for(const wx of[-18,18]){ctx.fillStyle='#0a0a0c';ctx.beginPath();ctx.arc(wx,-1,6,0,7);ctx.fill();ctx.fillStyle='#5a5a64';ctx.beginPath();ctx.arc(wx,-1,3,0,7);ctx.fill();const a=t*(flip?.5:.6);ctx.fillStyle='#9a9aa4';ctx.fillRect(Math.round(wx+Math.cos(a)*2)-1,Math.round(-1+Math.sin(a)*2)-1,2,2)}
 ctx.restore()}

/* =====================================================================
   TELHADOS DE BELT — perseguição (20:00)
   ===================================================================== */
SCN.beltRoof={enter(a){const sc=this,L=C2LAY.roofs;hBase(sc,L,'h_roofs');sc.combat=true;sc.mapH=L.H;sc.bounds={x:4,y:40,w:L.W-8,h:L.ST-44};
  sc.props=layProps(L.props);sc.en=[];sc.trail=[];sc.rast=100;sc.vents=L.vents.map(([x,y],i)=>({x,y,ph:i*47}));
  sc.ck=a&&a.ck!=null?a.ck:0;const b0=L.B[sc.ck];P.x=b0.x0+(sc.ck?24:70);P.y=(b0.rt+b0.rb)/2;P.face='s';P.flip=false;P.z=0;
  sc.ji=mk('jinichi',P.x-18,P.y+8,{face:'s'});sc.col=mk('coletor',P.x+150,L.ST+34,{face:'s',speed:1.3});sc.col.jars=1;sc.actors=[P,sc.ji,sc.col];
  sc.fight=null;sc.fought=G.prog.c2roofFight||0;sc.done=false;camSnap(sc,P.x+40,P.y);MUS.state('combat',1);saveCk('beltRoof',{ck:sc.ck});G.fade=1;
  (async()=>{G.cut=true;await fadeTo(0,24);if(sc.ck===0&&!G.prog.seen.roofIn){G.prog.seen.roofIn=1;await narr('No presente, o ar de Belt era cinzento e carregado de fuligem.');
    await say('jinichi','— Rápido, Hakkai. O fluxo que sai dos potes é volátil: sobe em minutos e se dilui no ar.','n');
    await say('jinichi','— Se perdermos a trilha agora, nunca mais achamos o ponto de entrega.','cold')}
   G.cut=false;obj('Siga o coletor pelos telhados');hint(TOUCH?'Corra até a beira do telhado para saltar':'Corra até a beira do telhado para saltar · fuja do vapor');setTimeout(()=>hint(''),5000)})()},
 targets(){return humTargets(this)},
 update(){const sc=this,L=sc.L;sc.t++;
  if(P.leap){stepLeaps([P]);}else updPlayer(sc);stepLeaps([sc.ji,sc.col]);humUpdate(sc);updActors(sc);
  /* Jinichi corre no rastro de Hakkai */
  sc.trail.push({x:P.x,y:P.y,z:P.z||0});if(sc.trail.length>18)sc.trail.shift();if(!G.cut&&!sc.ji.leap&&!sc.ji.goal&&!sc.fight&&(dist(sc.ji.x,sc.ji.y,P.x,P.y)>22||P.leap)){const q=sc.trail[0];const mv=dist(sc.ji.x,sc.ji.y,q.x,q.y+6)>.5;if(mv){setFacing(sc.ji,q.x-sc.ji.x,q.y+6-sc.ji.y)}sc.ji.x=q.x;sc.ji.y=q.y+6;sc.ji.z=q.z;sc.ji.moving=mv;if(mv)sc.ji.anim++}
  /* saltos entre prédios */
  if(!G.cut&&!P.leap&&!sc.fight){const dx=(inp.h('right')||stickV.x>.4)?1:(inp.h('left')||stickV.x<-.4)?-1:0;
   for(const g of L.gaps){const dy=g[5]-g[3];if(dx>0&&P.y>=g[2]&&P.y<=g[3]&&P.x>=g[0]-6&&P.x<g[0]+2){sfx.dash();leapTo(P,g[1]+8,clamp(P.y+dy,g[4],g[5]),24,dy<0?40:26);break}if(dx<0&&P.y>=g[4]&&P.y<=g[5]&&P.x<=g[1]+6&&P.x>g[1]-2){sfx.dash();leapTo(P,g[0]-8,clamp(P.y-dy,g[2],g[3]),24,dy>0?40:26);break}}}
  /* coletor corre na rua lá embaixo, sempre um pouco à frente */
  const col=sc.col;if(!G.cut&&!sc.done){const want=P.x+120,sp=clamp(1.15+(want-col.x)*.012,.6,2.1)*(sc.fight?.25:1);col.x=Math.min(L.W-70,col.x+sp);col.moving=true;col.anim+=1.2;col.face='s';col.flip=false;
   if(sc.t%2===0)part({x:col.x+rnd(-4,4),y:col.y-14,vx:rnd(-.2,.2),vy:-rnd(1.1,1.8),l:150,L:150,c:pick(['#bfe8ff','#e8f8ff','#8ad0ff']),s:1,g:-.002,add:1});
   const gap=col.x-P.x;if(!sc.fight){if(gap>220)sc.rast-=.35;else if(gap<170)sc.rast=Math.min(100,sc.rast+.15)}
   if(sc.rast<=0){sc.lost()}}
  /* checkpoint por prédio */
  for(let i=L.B.length-1;i>sc.ck;i--)if(P.x>L.B[i].x0+20&&!P.leap){sc.ck=i;saveCk('beltRoof',{ck:i});break}
  /* jatos de vapor */
  for(const v of sc.vents){const c=(sc.t+v.ph)%170;v.st=c<120?'off':c<150?'warn':'jet';if(v.st==='warn'&&sc.t%3===0)part({x:v.x+rnd(-6,6),y:v.y,vx:0,vy:-.4,l:14,L:14,c:'#d8dcd8',s:1,g:0});
   if(v.st==='jet'){if(sc.t%1===0)part({x:v.x+rnd(-5,5),y:v.y,vx:rnd(-.3,.3),vy:-rnd(1.6,2.8),l:26,L:26,c:pick(['#ffffff','#d8dcd8','#e8ece8']),s:2,g:-.01});if(!P.leap&&!G.cut&&dist(P.x,P.y,v.x,v.y)<13&&!v.hit){v.hit=1;if(hurt(6,v.x,v.y)){sc.rast=Math.max(0,sc.rast-8);shoveTo(P.x+(P.x<v.x?-16:16),P.y+(P.y<v.y?-10:10),10)}}}else v.hit=0}
  /* capangas no telhado do meio */
  const FB=L.B[3];if(!sc.fight&&!sc.fought&&P.x>FB.x0+30&&!P.leap){sc.fight=FB;sc.bounds={x:FB.x0+4,y:40,w:FB.x1-FB.x0-8,h:L.ST-44};(async()=>{G.cut=true;humSpawn(sc,'capanga',FB.x1-40,FB.rt+30);humSpawn(sc,'capanga',FB.x1-30,FB.rb-30);humSpawn(sc,'capanga',FB.x1-70,(FB.rt+FB.rb)/2);
    await say('capanga','— Ei! O coletor paga bem pra ninguém seguir ele!','angry');await say('jinichi','— Esses três são teus, Hakkai. Eu fico de olho na trilha.','grin');sc.ji.lock=true;G.cut=false;obj('Derrube os capangas')})()}
  if(sc.fight&&!G.cut&&!humAlive(sc)&&sc.en.every(e=>e.gone||e.t>40)){sc.fight=null;sc.fought=1;G.prog.c2roofFight=1;sc.ji.lock=false;sc.bounds={x:4,y:40,w:L.W-8,h:L.ST-44};obj('Siga o coletor pelos telhados');sc.rast=Math.max(sc.rast,70);toast('A trilha ainda brilha. Corra!')}
  /* fim: telhado do armazém */
  const WB=L.B[L.B.length-1];if(!sc.done&&P.x>WB.x0+40&&!P.leap)sc.catch();
  camFollow(sc,(sc.focus||P).x,(sc.focus||P).y-24,.16)},
 onDeath(){const sc=this;deathMenu(sc,()=>go('beltRoof',{ck:sc.ck}))},
 async lost(){const sc=this;if(sc.losing)return;sc.losing=1;G.cut=true;sfx.fizzle();await say('jinichi','— Perdemos a trilha! Volta, ela ainda tá fresca no último telhado.','angry');await fadeTo(1,20);sc.losing=0;go('beltRoof',{ck:sc.ck})},
 async catch(){const sc=this,L=sc.L,col=sc.col;sc.done=true;G.cut=true;obj('');sc.ji.lock=true;
  col.goal=null;col.x=Math.max(col.x,1780);await walkTo(col,1862,L.ST+38,2.2);col.face='s';col.flip=true;col.moving=false;
  await say('jinichi','— Beco sem saída. Agora!','grin');
  sc.focus={x:1830,y:L.ST+10};leapTo(sc.ji,1846,L.ST+32,34,50);await leapTo(P,1826,L.ST+40,36,56);shake(3,10);
  sfx.dash();await walkTo(sc.ji,col.x-6,col.y,4);sfx.heavy();col.lie=true;sc.ji.pose='fist';shake(4,14);burst(col.x,col.y-6,14,['#ffffff','#8a8478'],2,18,1);
  await narr('Num borrão, Jinichi aplicou uma chave de braço e imobilizou o coletor contra o chão úmido.');
  await walkTo(P,col.x-16,col.y+4,1.4);P.face='s';P.flip=false;P.pose='fist';await frameOn(sc,[P,col,sc.ji],2,18);
  await say('hakkai','— Onde está a alma do meu tio?','angry');
  await say('coletor','— Já era tarde, garoto... as almas que entram nos potes são transportadas sozinhas.','n');
  await say('coletor','— Eu sou só o peão. O carregador. Eu não fico com o produto.','n');
  await say('hakkai','— Onde fica esse lugar? Como a gente chega lá?','angry');
  await say('coletor','— Não sei! E minha vida nem vale tanto pra eu ter medo de vocês. O mandante faria coisa muito pior.','n');
  sfx.hit();await narr('Jinichi suspirou e, com um toque preciso na nuca, apagou o homem.');sc.ji.pose=null;P.pose=null;
  await say('hakkai','— Precisamos achar esse lugar antes da meia-noite, Jinichi.','n');
  await say('hakkai','— E se o mandante estiver lá... eu mesmo faço questão de finalizá-lo.','angry');
  G.prog.c2roof=1;G.prog.c2inv=G.prog.c2inv||{};gainXP(50);sc.focus=null;await zoomReset(12);
  await timeCard('20:45','INVESTIGAÇÃO');go('belt',{v:2,at:[1272,336],hunt:1})},
 draw(){const sc=this,L=sc.L;viewBegin();c2Sky(VIEW.w,VIEW.h,G.t);worldBegin();const bg=C2ENV.h_roofs;if(bg){bgExtend(bg);SCENERY.draw(bg,sc.key)}Fundicoes.night(sc);
  for(const v of sc.vents){if(v.st==='warn')TELE.mark(()=>{ctx.globalAlpha=.4+.3*Math.sin(G.t*.5);ctx.strokeStyle='#ffffff';ctx.lineWidth=1;ctx.beginPath();ctx.arc(v.x,v.y,13,0,7);ctx.stroke();ctx.globalAlpha=1})}
  sortDraw(sc.actors,sc.props,sc.en);humTele(sc);
  /* potes do coletor */
  const c=sc.col;if(!c.hidden){ctx.globalCompositeOperation='lighter';glow(c.x+3,c.y-14,10,'#bfe8ff',.7);ctx.globalCompositeOperation='source-over'}
  drawPts();
  lighting('rgba(8,12,24,.4)',[{x:P.x,y:P.y-20,r:70,a:.45},{x:c.x,y:c.y-14,r:46,a:.6,c:'#bfe8ff',ca:.1}]);
  viewBegin();fogLayer(G.t*.3,VIEW.h*.55,.08,90);blackOut(sc);viewBegin();
  if(!sc.done){const w=Math.min(110,VIEW.w*.42),x=Math.round((VIEW.w-w)/2),y=16;ctx.fillStyle='rgba(7,5,13,.8)';ctx.fillRect(x-2,y-8,w+4,13);ctx.fillStyle='#1a2a3a';ctx.fillRect(x,y,w,3);ctx.fillStyle=sc.rast<30&&(G.t>>3)&1?'#ff8a8a':'#bfe8ff';ctx.fillRect(x,y,Math.round(w*sc.rast/100),3);
   ctx.font='6px "Press Start 2P",monospace';ctx.fillStyle='#cfe8ff';ctx.textAlign='center';ctx.fillText('RASTRO DAS ALMAS',VIEW.w/2,y-2);ctx.textAlign='left';
   const sx=c.x-cam.x,sy=c.y-cam.y;if(sy>VIEW.h-14||sx<0||sx>VIEW.w){const ax=clamp(sx,18,VIEW.w-18),ay=VIEW.h-26+Math.sin(G.t*.2)*2;ctx.fillStyle='rgba(7,5,13,.7)';ctx.fillRect(ax-24,ay-12,48,9);ctx.fillStyle='#bfe8ff';ctx.textAlign='center';ctx.fillText('COLETOR',ax,ay-5);ctx.textAlign='left';ctx.beginPath();ctx.moveTo(ax-6,ay);ctx.lineTo(ax+6,ay);ctx.lineTo(ax,ay+8);ctx.fill()}}}};

/* =====================================================================
   INVESTIGAÇÃO em Belt (20:45): taverna e cais
   ===================================================================== */
function beltObj(){const p=G.prog;if(!p.c2outfit)return'Vá à alfaiataria com Jinichi';if(!p.c2b2||!p.c2roof)return'Investigue o beco a leste do relógio';
 if(BeltWorld.ready())return'Entre nos estaleiros do Cais do Leste';
 if(p.c2roof&&!p.c2docks){const i=p.c2inv||{};return'Interrogue informantes: taverna '+(i.tav?'✓':'·')+'  cais '+(i.cais?'✓':'·')}return'Belt — relógio central à meia-noite'}
async function beltInvDone(){G.cut=true;obj('');await narr('As respostas eram sempre as mesmas, ditas com resignação e medo.');
 await say('hakkai','— O tempo tá passando, Jinichi... ele pode estar sendo processado agora.','cry');
 await say('jinichi','— Estaleiros desativados, no leste. É a única pista. Vamos.','cold');
 G.cut=false;obj(beltObj());
 if(G.name==='beltTav')await G.scene.out();
 else if(G.name==='belt'){G.scene.track=null;BeltWorld.save()}}

/* =====================================================================
   ESTALEIROS DESATIVADOS — furtividade (21:10)
   ===================================================================== */
const DOCK_CONT=[[150,150,0],[262,236,1],[380,140,2],[470,286,0],[560,180,1],[660,270,2],[740,140,0],[830,230,1],[930,300,2],[960,150,0]];
const DOCK_PATH=[[1060,190],[880,190],[880,330],[640,330],[640,236],[980,236],[1060,320]];
const DOCK_VIG=[[[340,160],[340,340],[440,340],[440,200]],[[640,150],[720,150],[720,250],[640,250]]];
const DOCK_LIT=[[200,200],[520,250],[620,320],[900,170],[1010,290]];
SCN.c2docks={enter(a){const sc=this,L=C2LAY.docks;hBase(sc,L,'h_docks');sc.bounds={x:6,y:L.G0+4,w:L.W-12,h:L.Q-L.G0-8};
  sc.props=[];for(const[x,y,i]of DOCK_CONT){const p=propObj(C2ENV['d_cont'+i],x,y,{noSolid:true});sc.props.push(p);sc.solids.push({x:x+2,y:y+22,w:52,h:20})}
  for(const[x,y]of[[220,300],[350,206],[610,120],[700,320],[1000,260]])sc.props.push(propObj(C2ENV.d_crates,x,y));for(const[x,y]of[[240,140],[520,330],[790,300],[900,124]])sc.props.push(propObj(C2ENV.d_drum,x,y));
  sc.ints=[];mkFont(sc,96,206,()=>saveCk('c2docks',{at:[96,232]}));
  P.x=a&&a.at?a.at[0]:40;P.y=a&&a.at?a.at[1]:250;P.face='s';sc.ji=mk('jinichi',P.x-16,P.y+12,{face:'s'});
  sc.col=mk('coletor2',DOCK_PATH[0][0],DOCK_PATH[0][1],{face:'s',fx:-1,fy:0});
  sc.watch=[{a:sc.col,path:DOCK_PATH,wp:1,sp:.62,R:112,col:1,back:200},...DOCK_VIG.map((p,i)=>({a:mk('capanga',p[0][0],p[0][1],{face:'s',fx:1,fy:0}),path:p,wp:1,sp:.55,R:100,lamp:1,back:9999}))];
  for(const w of sc.watch){w.a.lookA=0;w.pause=0}
  sc.grabI={a:sc.col,r:22,label:'Imobilizar',off:true,fn:()=>sc.grab()};sc.ints.push(sc.grabI);
  sc.actors=[P,sc.ji,...sc.watch.map(w=>w.a)];sc.alert=0;sc.done=false;sc.girls=0;camSnap(sc,P.x,P.y);MUS.state('tension',1);saveCk('c2docks',a&&a.at?{at:a.at}:{});G.fade=1;
  (async()=>{G.cut=true;await fadeTo(0,24);if(!G.prog.seen.docksIn){G.prog.seen.docksIn=1;await narr('Guindastes parados, contêineres enferrujados. O desânimo começava a pesar.');
    sc.focus={x:sc.col.x,y:sc.col.y};await wait(50);await narr('Ao longe, outro coletor. Uma mochila pesada, com um brilho azulado pálido.');
    sc.focus={x:540,y:250};await wait(40);await narr('E dois vigias com lanternas, rondando entre os contêineres.');sc.focus=null;
    await say('jinichi','— Sem escândalo. Fica longe das luzes, anda agachado e chega por trás dele.','cold')}
   G.cut=false;obj('Imobilize o coletor sem ser visto');hint(TOUCH?'Segure GUARDA: agachado e sem barulho · evite as luzes':'Segure SHIFT: agachado e sem barulho · evite as luzes');setTimeout(()=>hint(''),6000)})()},
 losClear(x0,y0,x1,y1){for(let i=1;i<12;i++){const x=x0+(x1-x0)*i/12,y=y0+(y1-y0)*i/12;for(const s of this.solids)if(x>s.x&&x<s.x+s.w&&y>s.y-14&&y<s.y+s.h)return false}return true},
 lit(x,y){return DOCK_LIT.some(([lx,ly])=>Math.hypot(x-lx,(y-ly)*1.6)<54)},
 update(){const sc=this;sc.t++;const sneak=inp.h('guard')&&!G.cut;sc.speedMul=sneak?.5:1;updPlayer(sc);updActors(sc);updInts(sc);follow(sc,sc.ji,24);
  if(!G.cut&&!sc.done){const lit=sc.lit(P.x,P.y),noisy=P.moving&&!sneak;let seenAny=false;
   for(const w of sc.watch){const c=w.a;
    if(w.pause>0){w.pause--;c.moving=false;if(w.sus&&w.pause%30===0)c.lookA+=rnd(-.4,.4)}
    else{const t=w.path[w.wp],dx=t[0]-c.x,dy=t[1]-c.y,l=Math.hypot(dx,dy);
     if(l<2){w.wp=(w.wp+1)%w.path.length;w.pause=40;c.lookA+=Math.PI*.5}
     else{Passos.toward(sc,c,c.x+dx,c.y+dy,w.sp);c.lookA=Math.atan2(dy,dx);w.sus=0;
      if(--w.back<=0){w.back=170+Math.random()*120;w.pause=55;c.lookA+=Math.PI;c.face='s';c.flip=!c.flip;addWord('?',c.x,c.y-48,'#ffe08a')}}}
    const pdx=P.x-c.x,pdy=P.y-c.y,pd=Math.hypot(pdx,pdy);
    if(noisy&&pd<74&&!w.sus){w.sus=1;w.pause=70;c.lookA=Math.atan2(pdy,pdx);addWord('?',c.x,c.y-48,'#ffe08a');sfx.warn()}
    const da=Math.abs(((Math.atan2(pdy,pdx)-c.lookA)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI),R=w.R*(sneak?.72:1)*(lit?1.25:1);
    const seen=pd<R&&da<.62&&sc.losClear(c.x,c.y-10,P.x,P.y-10);w.seen=seen;if(seen){seenAny=true;sc.alert=Math.min(100,sc.alert+(pd<55?4.6:2.8)*(sneak?.6:1)*(lit?1.5:1))}
    if(w.col){w.da=da;w.pd=pd}}
   if(!seenAny)sc.alert=Math.max(0,sc.alert-.35);if(seenAny&&sc.t%16===0)sfx.riskTick&&sfx.riskTick();
   if(sc.alert>=100)sc.spotted();
   const cw=sc.watch[0];sc.grabI.off=!(cw.pd<24&&cw.da>1.3&&!seenAny);
   const c=sc.col;if(sc.t%3===0)part({x:c.x+rnd(-3,3),y:c.y-18,vx:rnd(-.1,.1),vy:-rnd(.3,.6),l:50,L:50,c:pick(['#bfe8ff','#8ad0ff']),s:1,g:-.003,add:1})}
  camFollow(sc,(sc.focus||P).x,(sc.focus||P).y-20,.16)},
 async spotted(){const sc=this;if(sc.sp)return;sc.sp=1;G.cut=true;sfx.danger&&sfx.danger();addWord('!',sc.col.x,sc.col.y-48,'#ff5a5a');await say('coletor2','— Quem tá aí?!','fear');await say('jinichi','— Droga, ele nos viu. Recua e tenta de novo.','angry');await fadeTo(1,20);sc.sp=0;go('c2docks',G.ck&&G.ck.name==='c2docks'&&G.ck.arg?G.ck.arg:{})},
 async grab(){const sc=this,c=sc.col,L=sc.L;sc.done=true;G.cut=true;obj('');sfx.dash();await narr('Na surdina absoluta, encurralaram o rapaz contra uma parede de ferro corrugado.');
  await fadeTo(1,14);c.x=1080;c.y=L.G0+14;c.face='d';c.moving=false;P.x=1062;P.y=L.G0+40;P.face='u';sc.ji.x=1094;sc.ji.y=L.G0+34;sc.ji.face='u';camSnap(sc,1080,L.G0+10);await fadeTo(0,14);
  await frameOn(sc,[P,c,sc.ji],2,16);
  await say('jinichi','— Fica tranquilo, Hakkai. Deixa que eu pergunto. Eu tenho um jeito mais... estimulante.','grin');
  sc.ji.aura=1;sc.zap=1;c.shiver=true;sfx.static&&sfx.static();shake(2,20);await wait(30);
  await say('jinichi','— Estou ficando sem tempo para perguntar mais de uma vez. Para onde as almas vão?','cold');
  await say('coletor2','— Eu... eu não sei... sou só um peão...','fear');
  sc.zap=2;sfx.static&&sfx.static();shake(3,30);await narr('Jinichi ergueu os dois indicadores. O ar estalou. A descarga dobrou.');sc.zap=1;
  await say('jinichi','— Acho que ele realmente não sabe.','n');sc.girls=1;
  await say('jinichi','— Talvez eu devesse perguntar para aquelas duas ali na janela. Devo?','cold');
  await say('hakkai','— É uma boa ideia!','angry');
  sc.zap=0;c.shiver=false;await say('coletor2','— NÃO! Elas não! As almas vão para o estaleiro ao lado da corrente!','fear');
  await say('coletor2','— A corrente que liga Belt a Psico. É lá que fica o reator principal!','fear');
  await say('coletor2','— É suicídio ir lá. O mandante governa as sombras de Belt há décadas. Não deixa testemunhas.','fear');
  sc.ji.aura=0;await narr('Jinichi retirou a eletricidade e fez sinal para o homem fugir. Ele não olhou para trás.');
  c.face='l';walkTo(c,880,L.G0+60,2.4);await wait(50);c.hidden=true;sc.girls=0;
  G.prog.c2docks=1;gainXP(50);sc.focus=null;await zoomReset(12);await timeCard('22:00','O ESTALEIRO DA CORRENTE');go('c2canal',{})},
 draw(){const sc=this,L=sc.L,c=sc.col;hDraw(sc,'rgba(8,12,24,.5)',{floor(){
   for(const[lx,ly]of DOCK_LIT){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.22;ctx.fillStyle='#ffd884';ctx.beginPath();ctx.ellipse(lx,ly,54,34,0,0,7);ctx.fill();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}
   if(sc.done||G.cut)return;const sneak=inp.h('guard');
   for(const w of sc.watch){const v=w.a,a=v.lookA,R=w.R*(sneak?.72:1);TELE.mark(()=>{ctx.globalAlpha=w.seen?.32:.15;ctx.fillStyle=w.seen?'#ff6a4a':w.sus?'#ffb050':'#ffe08a';ctx.beginPath();ctx.moveTo(v.x,v.y-6);for(let k=-6;k<=6;k++){const an=a+k*.62/6;let r=R;for(let st=8;st<R;st+=6){const x=v.x+Math.cos(an)*st,y=v.y-6+Math.sin(an)*st;if(sc.solids.some(q=>x>q.x&&x<q.x+q.w&&y>q.y-14&&y<q.y+q.h)){r=st;break}}ctx.lineTo(v.x+Math.cos(an)*r,v.y-6+Math.sin(an)*r)}ctx.closePath();ctx.fill();ctx.globalAlpha=1})}},
   top(){if(!c.hidden){ctx.globalCompositeOperation='lighter';glow(c.x-c.fx*4,c.y-16,11,'#8ad0ff',.75);ctx.globalCompositeOperation='source-over';ctx.fillStyle='#5a6a8a';ctx.fillRect(Math.round(c.x-c.fx*4)-3,Math.round(c.y)-20,6,8);ctx.fillStyle='#bfe8ff';ctx.fillRect(Math.round(c.x-c.fx*4)-2,Math.round(c.y)-18,4,3)}
    if(sc.girls){const[wx,wy]=L.win;ctx.fillStyle='#2a1a10';ctx.fillRect(wx-14,wy-10,8,16);ctx.fillRect(wx+6,wy-8,8,14);ctx.beginPath();ctx.arc(wx-10,wy-12,4,0,7);ctx.arc(wx+10,wy-10,4,0,7);ctx.fill();ctx.fillStyle='#ffffff';ctx.fillRect(wx-11,wy-13,1,1);ctx.fillRect(wx+9,wy-11,1,1)}
    if(sc.zap){const j=sc.ji;for(let i=0;i<sc.zap*2;i++){ctx.strokeStyle=pick(['#fff6a0','#ffe070','#ffffff']);ctx.lineWidth=1;ctx.beginPath();let x=j.x-4,y=j.y-20;ctx.moveTo(x,y);for(let s=0;s<5;s++){x+=(c.x-j.x+4)/5+rnd(-3,3);y+=(c.y-14-j.y+20)/5+rnd(-3,3);ctx.lineTo(x,y)}ctx.stroke()}ctx.globalCompositeOperation='lighter';glow(c.x,c.y-16,20,'#ffe070',.6);ctx.globalCompositeOperation='source-over'}
    for(const w of sc.watch)if(w.lamp){const v=w.a,lx=v.x+(v.fx||1)*6,ly=v.y-14;ctx.fillStyle='#3a2a18';ctx.fillRect(Math.round(lx)-2,Math.round(ly)-3,4,5);ctx.fillStyle='#ffe8a0';ctx.fillRect(Math.round(lx)-1,Math.round(ly)-2,2,3);ctx.globalCompositeOperation='lighter';glow(lx,ly,10,'#ffd884',.6);ctx.globalCompositeOperation='source-over'}
    if(!sc.done&&sc.alert>0){const x=Math.round(P.x),y=Math.round(P.y-52);ctx.fillStyle='#0a0612';ctx.fillRect(x-9,y,18,4);ctx.fillStyle=sc.alert>66?'#ff5a5a':'#ffe08a';ctx.fillRect(x-8,y+1,Math.round(16*sc.alert/100),2);if(sc.alert>40){ctx.font='8px "Press Start 2P",monospace';ctx.textAlign='center';ctx.fillText(sc.alert>80?'!':'?',x,y-2);ctx.textAlign='left'}}}});
  viewBegin();fogLayer(G.t*.2,VIEW.h*.6,.08,90)},
 lights(sc){const L=[{x:P.x,y:P.y-20,r:40,a:.3},{x:sc.col.x,y:sc.col.y-16,r:46,a:.55,c:'#8ad0ff',ca:.1},{x:1080,y:70,r:80,a:.6,c:'#ffd884',ca:.1}];for(const[lx,ly]of DOCK_LIT)L.push({x:lx,y:ly,r:62,a:.75,c:'#ffd884',ca:.12});for(const w of sc.watch)if(w.lamp)L.push({x:w.a.x,y:w.a.y-14,r:40,a:.6,c:'#ffd884',ca:.1});for(let x=180;x<1200;x+=220)L.push({x,y:40,r:60,a:.35,c:'#ffd884',ca:.04});return L}};

/* =====================================================================
   PORTÃO DO ESTALEIRO (22:00)
   ===================================================================== */
SCN.c2gate={enter(a){const sc=this,L=C2LAY.gate;hBase(sc,L,'h_gate');sc.bounds={x:6,y:L.F+6,w:L.W-12,h:L.H-L.F-10};
  sc.props=[];for(const x of[150,330])sc.props.push(propObj(C2ENV.gaslamp||PROP.lamp,x-6,L.F+30-50,{base:L.F+30}));
  P.x=240;P.y=L.H-110;P.face='u';sc.ji=mk('jinichi',262,L.H-104,{face:'u'});sc.actors=[P,sc.ji];sc.open=0;camSnap(sc,P.x,P.y-40);MUS.state('tension',1);saveCk('c2gate',a&&a.at?{at:a.at}:{});G.fade=1;
  sc.ints=[{x:240,y:L.F+14,r:26,label:'Portão do estaleiro',fn:()=>sc.gate()}];sc.ints.push({x:110,y:sc.L.H-70,r:34,label:'Voltar ao canal',fn:async()=>go('c2canal',{at:[1590,265],back:true})});mkFont(sc,388,300,()=>saveCk('c2gate',{at:[388,326]}));
  if(a&&a.at){P.x=a.at[0];P.y=a.at[1];sc.ji.x=P.x-20;sc.ji.y=P.y+6}
  (async()=>{G.cut=true;await fadeTo(0,30);if(!G.prog.seen.gateIn){G.prog.seen.gateIn=1;sc.focus={x:70,y:40};await wait(70);await narr('A estrutura era colossal. A corrente subia da base do estaleiro até as nuvens, rumo a Psico.');sc.focus=null;await wait(30)}
   G.cut=false;obj('Entre no estaleiro');hint('Depois do portão não há volta · a fonte de latão cura e salva');setTimeout(()=>hint(''),5000)})()},
 async gate(){const sc=this;if(progView().lv<20){go('c2canal',{at:[1590,265],back:true});return}G.cut=true;obj('');P.face='u';await walkTo(P,232,sc.L.F+16,1.2);await walkTo(sc.ji,256,sc.L.F+18,1.2);await frameOn(sc,[P,sc.ji],2,16);
  await say('hakkai','— Jinichi, essa luta não é sua. Pode esperar lá fora se quiser.','n');
  sc.ji.face='s';sc.ji.flip=true;await say('jinichi','— O chefe fica pra você, Hakkai. Mas os capangas? Esses são todos meus.','grin');
  sc.focus=null;await zoomReset(10);P.pose='fist';sc.ji.pose='fist';await wait(14);sfx.boom();shake(7,22);sc.open=1;burst(240,sc.L.F,30,['#5aff7a','#c8ffd0','#8a8478'],2.6,30,1);
  await narr('Eles chutaram as portas duplas.');P.pose=null;sc.ji.pose=null;await fadeTo(1,24);go('c2hall',{})},
 update(){const sc=this;sc.t++;updPlayer(sc);updActors(sc);updInts(sc);follow(sc,sc.ji,26);camFollow(sc,(sc.focus||P).x,(sc.focus||P).y-30,.14)},
 draw(){const sc=this;hDraw(sc,'rgba(8,14,20,.42)',{floor(){if(sc.open){ctx.fillStyle='#04100a';ctx.fillRect(194,56,92,94);ctx.globalCompositeOperation='lighter';glow(240,120,60,'#5aff7a',.5);ctx.globalCompositeOperation='source-over'}else{ctx.globalCompositeOperation='lighter';glow(240,sc.L.F-4,20+Math.sin(G.t*.1)*4,'#5aff7a',.35);ctx.globalCompositeOperation='source-over'}
   for(let i=0;i<3;i++){const y=((G.t*.3+i*60)%200);ctx.globalAlpha=.25*(1-y/200);ctx.strokeStyle='#7ae8e8';ctx.beginPath();ctx.ellipse(67,112-y*1.6,30,20,0,0,7);ctx.stroke();ctx.globalAlpha=1}}});viewBegin();fogLayer(G.t*.25,VIEW.h*.55,.1,90)},
 lights(sc){return[{x:150,y:sc.L.F-20,r:70,a:.55,c:'#ffd884',ca:.08},{x:330,y:sc.L.F-20,r:70,a:.55,c:'#ffd884',ca:.08},{x:240,y:sc.L.F-6,r:sc.open?110:50,a:.6,c:'#5aff7a',ca:.12},{x:P.x,y:P.y-20,r:50,a:.35}]}};

/* =====================================================================
   O GALPÃO — Jinichi segura a plateia, Hakkai abre caminho
   ===================================================================== */
const HALL_SHOOT=[120,220,320,420,520,620,720,800];
const HALL_WAVES=[{x:120,n:[['guarda',3],['capanga',2]]},{x:320,n:[['guarda',3],['capanga',3]]},{x:520,n:[['guarda',4],['capanga',2]]},{x:680,n:[['guarda',5],['capanga',3]]}];
function jiZap(sc,e,d=5){const j=sc.ji;e.hp-=d;e.hitT=10;e.shiver=true;e.st='rec';e.t=0;const a=Math.atan2(e.y-j.y,e.x-j.x);e.vx+=Math.cos(a)*3;e.vy+=Math.sin(a)*3;sfx.static&&sfx.static();burst(e.x,e.y-16,10,['#ffe070','#ffffff'],1.8,14,1);addNum(d,e.x,e.y-34,'#ffe070');sc.arcs.push({x0:j.x,y0:j.y-22,x1:e.x,y1:e.y-16,t:9});
 if(e.hp<=0){e.dead=true;e.lie=true;e.shiver=false;e.st='dead';e.t=0;sfx.thud(1);coinDrop(e.x,e.y,HUMT[e.k].coin);G.stats.brasas++}}
function hallJi(sc){const j=sc.ji,L=sc.L;if(j.poseT>0&&--j.poseT===0)j.pose=null;if(G.cut||j.leap||j.st==='up'||j.st==='down')return;
 if(j.st==='zap'){j.t++;j.pose='fist';if(j.t%5===0)sc.arcs.push({x0:j.x,y0:j.y-22,x1:j.tg.x,y1:j.tg.y-18,t:5});if(j.t===24){const s=j.tg;s.down=1;s.fall={t:0};sfx.hit();shake(2,8);gainXP(6,s.x,s.y-30);coinDrop(clamp(s.x,20,L.W-20),L.WL+24,4)}
  if(j.t>36){j.pose=null;j.st='down';j.tg=null;sfx.dash();leapTo(j,clamp(P.x-40,30,L.W-40),clamp(P.y+12,L.WL+14,L.H-64),34,34).then(()=>{j.st='ground';j.cd=50;shake(1.5,6)})}return}
 j.upCd=(j.upCd==null?260:j.upCd)-1;const alive=sc.sh.filter(s=>!s.down&&Math.abs(s.x-P.x)<240);
 if(alive.length&&j.upCd<=0){const s=alive.reduce((b,q)=>Math.abs(q.x-P.x)<Math.abs(b.x-P.x)?q:b);j.upCd=560;j.st='up';j.moving=false;sfx.dash();leapTo(j,s.x-16,s.y+2,38,74).then(()=>{j.st='zap';j.t=0;j.tg=s;j.face='s';j.flip=false});return}
 const foes=(sc.en||[]).filter(e=>!e.dead&&!(e.z>0));let tg=null,bd=1e9;for(const e of foes){const d=dist(e.x,e.y,j.x,j.y);if(d<bd){bd=d;tg=e}}j.cd=(j.cd||0)-1;
 if(tg){const dx=tg.x-j.x,dy=tg.y-j.y,d=Math.hypot(dx,dy)||1;setFacing(j,dx,dy);if(d>16){move(j,dx/d*1.6,dy/d*1.6,sc);j.moving=true;j.anim++}else{j.moving=false;if(j.cd<=0){j.cd=90;j.pose='fist';j.poseT=14;jiZap(sc,tg)}}}
 else{const tx=clamp(P.x-34,20,L.W-40),ty=clamp(P.y+10,L.WL+12,L.H-64),d=dist(j.x,j.y,tx,ty);if(d>20){move(j,(tx-j.x)/d*1.5,(ty-j.y)/d*1.5,sc);setFacing(j,tx-j.x,ty-j.y);j.moving=true;j.anim++}else j.moving=false}}
SCN.c2hall={enter(a){const sc=this,L=C2LAY.hall;hBase(sc,L,'h_hall');sc.combat=true;sc.noPulse=true;sc.bounds={x:6,y:L.WL+6,w:L.W-12,h:L.H-L.WL-60};
  sc.props=[];for(const[k,x,y]of[['g_crate',96,180],['g_machine',230,140],['g_barrel',330,268],['g_crate',360,150],['g_machine',520,250],['g_barrel',600,150],['g_crate',700,262],['g_barrel',760,190],['g_machine',300,236]])sc.props.push(propObj(C2ENV[k],x,y));
  sc.en=[];sc.arcs=[];sc.sh=HALL_SHOOT.map((x,i)=>Object.assign(mk('guarda',x,66,{face:'d'}),{sh:1,cd:120+i*50,st:'idle',t:0}));sc.bolts=[];sc.wave=0;sc.wall=HALL_WAVES[0].x+260;
  sc.ints=[];sc.font=mkFont(sc,790,236,()=>{G.prog.c2hallClear=1;saveCk('c2hall',{at:[790,262]})},{off:true});
  P.x=40;P.y=220;P.face='s';sc.ji=mk('jinichi',30,204,{face:'s'});sc.actors=[P,sc.ji,...sc.sh];
  if(G.prog.c2hallClear){sc.wave=HALL_WAVES.length;sc.wall=L.W;for(const s of sc.sh){s.down=1;s.hidden=true}fontOn(sc.font,true);if(a&&a.at){P.x=a.at[0];P.y=a.at[1];sc.ji.x=P.x-24;sc.ji.y=P.y+4}}sc.done=false;camSnap(sc,P.x,P.y);MUS.state('combat',1);saveCk('c2hall',a&&a.at?{at:a.at}:{});G.fade=1;
  (async()=>{G.cut=true;await fadeTo(0,24);if(!G.prog.seen.hallIn){G.prog.seen.hallIn=1;await narr('Lá dentro, o cenário era perturbador.');
    sc.focus={x:420,y:70};await wait(50);await narr('Dezenas de guardas nas passarelas, armados com canhões de Tensão Vital. Um brilho verde, doentio, que cheirava a decomposição.');sc.focus=null;
    sc.ji.aura=1;await say('jinichi','— Avança, Hakkai! Deixa essa plateia comigo.','grin')}
   sc.ji.aura=1;G.cut=false;obj('Abra caminho até a câmara do reator');hint('Os canhões miram onde você está: saia do círculo verde');setTimeout(()=>hint(''),5000)})()},
 targets(){return humTargets(this)},
 update(){const sc=this,L=sc.L;sc.t++;updPlayer(sc);updActors(sc);humUpdate(sc);updInts(sc);
  if(!G.cut&&P.x>sc.wall-4){P.x=sc.wall-4;if(sc.t%90===0)bark('jinichi','— Limpa esses primeiro!',80)}
  /* ondas de guardas no chão */
  const W_=HALL_WAVES[sc.wave];if(W_&&!W_.on&&P.x>W_.x&&!G.cut){W_.on=1;let k=0;for(const[t,n]of W_.n)for(let i=0;i<n;i++){const e=humSpawn(sc,t,Math.min(L.W-40,P.x+120+k*14),L.WL+24+((k*47)%130));e.z=30;k++}sfx.warn();toast('Guardas!')}
  if(W_&&W_.on&&!humAlive(sc)){sc.wave++;const n=HALL_WAVES[sc.wave];sc.wall=n?n.x+260:L.W;if(!n){obj('Chegue à porta da câmara do reator');fontOn(sc.font,true);toast('A fonte de latão voltou a correr')}}
  for(const e of sc.en)if(e.z>0){e.z=Math.max(0,e.z-2);if(e.z===0)burst(e.x,e.y,6,['#8a8478'],1,12,1)}
  /* Jinichi luta no chão e salta até a passarela para derrubar os atiradores */
  stepLeaps([sc.ji]);hallJi(sc);for(const a of sc.arcs)a.t--;sc.arcs=sc.arcs.filter(a=>a.t>0);
  for(const s of sc.sh){if(s.fall){s.fall.t++;s.y=66+Math.min(1,s.fall.t/24)**2*70;s.lie=s.fall.t>20;if(s.fall.t>60)s.hidden=true;continue}
   if(G.cut||Math.abs(s.x-P.x)>220){s.st='idle';continue}s.t++;
   if(s.st==='idle'&&--s.cd<=0){s.st='aim';s.t=0;s.tx=P.x;s.ty=P.y;sfx.fire()}
   else if(s.st==='aim'){if(s.t<26){s.tx+=(P.x-s.tx)*.08;s.ty+=(P.y-s.ty)*.08}if(s.t>44){s.st='idle';s.cd=170+Math.random()*110;sc.bolts.push({x:s.x,y:s.y-18,tx:s.tx,ty:s.ty,t:0,T:22})}}}
  for(const b of sc.bolts){b.t++;if(b.t%2===0)part({x:b.x+(b.tx-b.x)*b.t/b.T,y:b.y+(b.ty-b.y)*b.t/b.T,vx:0,vy:0,l:12,L:12,c:'#5aff7a',s:1,g:0,add:1});if(b.t===b.T){burst(b.tx,b.ty,14,['#5aff7a','#c8ffd0','#1a4a24'],2,20,1);sfx.boom();if(dist(P.x,P.y,b.tx,b.ty)<16)hurt(8,b.tx,b.ty)}}
  sc.bolts=sc.bolts.filter(b=>b.t<b.T);
  if(!sc.done&&!G.cut&&sc.wave>=HALL_WAVES.length&&!humAlive(sc)&&P.x>L.door[0]-70){
   if(progView().lv>=accessLv.reactor||G.prog.c2hall)sc.end();
   else{
    obj('Reator · nível '+accessLv.reactor+' · derrote os reforços');
    for(let i=0;i<3;i++)humSpawn(sc,'guarda',P.x-110-i*23,L.WL+32+i*44).z=30;
    sfx.danger()
   }
  }
  camFollow(sc,(sc.focus||P).x,(sc.focus||P).y-(sc.focus?0:52),.16)},
 async end(){const sc=this,L=sc.L;sc.done=true;G.cut=true;obj('');await until(()=>!sc.ji.leap);await walkTo(P,L.door[0]-18,L.WL+16,1.2);P.face='u';
  for(const s of sc.sh)if(!s.down){s.down=1;s.fall={t:0}}
  await walkTo(sc.ji,L.door[0]+30,L.WL+26,2.2);sc.ji.face='s';sc.ji.flip=true;await frameOn(sc,[P,sc.ji],1.8,18);
  await narr('Atrás da porta redonda, centenas de vozes abafadas. Gritos sem boca.');
  P.shiver=true;await narr('E, no meio delas, uma assinatura de Fluxo que Hakkai conhecia de cor.');P.shiver=false;
  await say('hakkai','— Ele está aí dentro, Jinichi.','angry');
  await say('jinichi','— Então vai. Eu seguro essa porta. Ninguém entra atrás de você.','grin');
  sfx.hiss&&sfx.hiss();shake(4,40);sc.doorOpen=1;await wait(40);G.prog.c2hall=1;G.prog.c2hallClear=1;gainXP(60);saveCk('c2hall',{at:[790,262]});
  await walkTo(P,L.door[0],L.WL+6,1);await fadeTo(1,30);go('c2reactor',{})},
 onDeath(){deathMenu(this,()=>go('c2hall',G.ck&&G.ck.name==='c2hall'&&G.ck.arg?G.ck.arg:{}))},
 draw(){const sc=this,L=sc.L;hDraw(sc,'rgba(6,16,10,.42)',{floor(){ctx.globalCompositeOperation='lighter';glow(888,78,50+Math.sin(G.t*.08)*6,'#5aff7a',sc.doorOpen?.9:.35);ctx.globalCompositeOperation='source-over';
   for(const s of sc.sh)if(!s.down&&s.st==='aim')TELE.mark(()=>{const k=Math.min(1,s.t/44);ctx.globalAlpha=.3+.4*k;ctx.strokeStyle='#5aff7a';ctx.lineWidth=1;ctx.beginPath();ctx.arc(s.tx,s.ty,16-k*4,0,7);ctx.stroke();ctx.beginPath();ctx.moveTo(s.tx-3,s.ty);ctx.lineTo(s.tx+3,s.ty);ctx.moveTo(s.tx,s.ty-3);ctx.lineTo(s.tx,s.ty+3);ctx.stroke();ctx.globalAlpha=1})},
   top(){humTele(sc);for(const s of sc.sh)if(!s.down){ctx.globalCompositeOperation='lighter';glow(s.x,s.y-28,5,'#5aff7a',.55);ctx.globalCompositeOperation='source-over';ctx.fillStyle='#1a2a1a';ctx.fillRect(Math.round(s.x)+2,Math.round(s.y)-22,10,3);if(s.st==='aim'){ctx.globalCompositeOperation='lighter';glow(s.x+12,s.y-21,6+s.t/8,'#5aff7a',.8);ctx.globalCompositeOperation='source-over'}}
    for(const a of sc.arcs){ctx.strokeStyle=pick(['#fff6a0','#ffe070','#ffffff']);ctx.lineWidth=1;ctx.beginPath();let x=a.x0,y=a.y0;ctx.moveTo(x,y);for(let k=1;k<=5;k++){x=a.x0+(a.x1-a.x0)*k/5+(k<5?rnd(-3,3):0);y=a.y0+(a.y1-a.y0)*k/5+(k<5?rnd(-3,3):0);ctx.lineTo(x,y)}ctx.stroke();ctx.globalCompositeOperation='lighter';glow(a.x1,a.y1,12,'#ffe070',.6);ctx.globalCompositeOperation='source-over'}
    if(!G.cut&&sc.wall<L.W&&sc.wall-cam.x<VIEW.w+20){ctx.globalAlpha=.25+.15*Math.sin(G.t*.2);ctx.fillStyle='#5aff7a';ctx.fillRect(sc.wall,L.WL+4,2,L.H-L.WL-8);ctx.globalAlpha=1}}})},
 lights(sc){const L=[{x:888,y:80,r:sc.doorOpen?160:90,a:.6,c:'#5aff7a',ca:.14},{x:P.x,y:P.y-20,r:60,a:.4},{x:sc.ji.x,y:sc.ji.y-20,r:40,a:.4,c:'#ffe070',ca:.06}];for(const b of sc.bolts)L.push({x:b.tx,y:b.ty,r:30,a:.5,c:'#5aff7a',ca:.1});for(let x=55;x<900;x+=90)L.push({x,y:22,r:40,a:.3,c:'#5aff7a',ca:.04});return L}};
function c2Block3End(){const V=progView();openMenu({title:'CAPÍTULO 2 · CONTINUA',sub:'A SEGUIR: JULIOS, O ALQUIMISTA',stats:[['NÍVEL',V.lv],['MOEDAS',coins()],['HORA','22:56']],
 items:[{t:'CONTINUAR NO GALPÃO',fn:()=>{closeMenu();G.fade=0;G.cut=false;obj('A câmara do reator — em breve')}},{t:'TÍTULO',fn:()=>go('title')}]})}

/* =====================================================================
   FONTES DE LATÃO — pontos de save visíveis (como a Fonte Fantasma de Psico):
   a água espectral não molha, cura tudo e grava o progresso ali.
   ===================================================================== */
function mkFont(sc,x,y,save,o={}){const f={x,y,save,off:!!o.off,draw(){drawFont(this)}};sc.props=sc.props||[];sc.props.push(f);sc.solids=sc.solids||[];sc.solids.push({x:x-17,y:y-9,w:34,h:12});
 const it={x,y:y+14,r:26,label:'Fonte de latão',off:f.off,fn:()=>useFont(sc,f)};f.it=it;(sc.ints||(sc.ints=[])).push(it);(sc.fonts||(sc.fonts=[])).push(f);return f}
function fontOn(f,on){f.off=!on;if(f.it)f.it.off=!on}
async function useFont(sc,f){if(f.off)return;econFlush();P.hp=P.hpMax;P.ten=Math.max(P.ten,50);sfx.ok();A.tone(880,.2,'sine',.05);A.tone(1320,.3,'sine',.04,0,.12);
 burst(f.x,f.y-14,24,['#7ae8e8','#ffffff','#bfe8ff'],2,26,1);f.pulse=40;f.save();
 const k='font_'+G.name;if(!G.prog.seen[k]){G.prog.seen[k]=1;G.cut=true;await narr('Água espectral escorre do latão. Não molha. Mas a dor recua.');G.cut=false}toast('Vida cheia · progresso salvo')}
function drawFont(f){const x=Math.round(f.x),y=Math.round(f.y),t=G.t,E=(cx,cy,rx,ry,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(cx,cy,rx,ry,0,0,7);ctx.fill()};
 E(x,y+2,22,7,'rgba(0,0,0,.4)');E(x,y-1,20,8,'#2a2620');E(x,y-3,20,7,'#726c60');E(x,y-4,19,6,'#a49e8e');E(x,y-4,16,4.6,'#1a3a3e');
 E(x-4,y-5,8,1.6,f.off?'#2a4a4e':'#7ae8e8');
 ctx.fillStyle='#5a3a10';ctx.fillRect(x-3,y-30,6,26);ctx.fillStyle='#a8782a';ctx.fillRect(x-3,y-30,4,26);ctx.fillStyle='#e0b050';ctx.fillRect(x-3,y-30,1,26);
 E(x,y-31,8,3,'#6a4a18');E(x,y-32,7,2.4,'#e0b050');E(x,y-32,5,1.4,'#1a3a3e');
 ctx.fillStyle='#c8942a';for(let i=0;i<8;i++){const a=i*Math.PI/4+t*.01;ctx.fillRect(Math.round(x+Math.cos(a)*5)-1,Math.round(y-18+Math.sin(a)*5)-1,2,2)}E(x,y-18,3.4,3.4,'#e0b050');E(x,y-18,1.4,1.4,'#5a3a10');
 if(f.off)return;
 LUZ.fountain(x,y-4,true);
 ctx.globalCompositeOperation='lighter';glow(x,y-14,26+(f.pulse>0?f.pulse:0),'#7ae8e8',.35+(f.pulse>0?f.pulse/60:0));ctx.globalCompositeOperation='source-over';if(f.pulse>0)f.pulse--;
 if(t%14===0)part({x:x+rnd(-8,8),y:y-6,vx:0,vy:-rnd(.2,.5),l:40,L:40,c:'#bfe8ff',s:1,g:0,add:1})}

SCN.beltRoof.ownBlack=true;if(SCN.c2room)SCN.c2room.noBlack=true;if(SCN.c2chain)SCN.c2chain.noBlack=true;if(SCN.c2cave)SCN.c2cave.noBlack=true;
/* inimigos mais duros em todo o jogo: criaturas de Psico e brasas do Capítulo 1 */
for(const k in C2E){C2E[k].hp=Math.round(C2E[k].hp*1.3);C2E[k].dmg=Math.round(C2E[k].dmg*1.25)}
Object.assign(ETYPE.brasa,{spd:1.12,dmg:9,hp:4});Object.assign(ETYPE.maior,{spd:.6,hp:10,dmg:12});ETYPE.lasca.hp=7;

// Canal das Fundições. A mesma geometria delimita a água, as passarelas e os encontros.
const CANAL=(()=>{
 const W=1700,H=830,bridges=[212,781,1320];
 const roads=[[0,165,690,170],[600,165,320,490],[130,535,1570,160],[1090,165,610,170]];
 for(const x of bridges)roads.push([x,305,104,260]);
 const inside=(x,y)=>roads.some(([X,Y,w,h])=>x>=X&&x<X+w&&y>=Y&&y<Y+h);
 const sites=[[340,254],[218,627],[630,580],[776,258],[866,467],[1050,621],[1378,301],[1502,607]];
 let bg;
 function build(){
  const [c,g]=mkC(W,H),rng=prng(326);
  const block=(x,y,w,h,color)=>{g.fillStyle=color;g.fillRect(x,y,w,h)};
  g.imageSmoothingEnabled=false;
  block(0,0,W,H,'#132137');
  for(let i=0;i<5300;i++)block(rng()*W|0,rng()*H|0,2+(rng()*22|0),1,rng()<.6?'#263a50':'#102031');
  Fundicoes.skyline(g,W,165);
  const bricks=Psico.pattern(g,'stone');
  for(const x of [0,142,296,348,611,834,940,1294,1412,1643])Psico.stamp(g,'freight',x,165,46);
  for(const x of [33,448,724,1170,1460,1685])Psico.stamp(g,'lamp',x,162,25);
  for(const [x,y,w,h] of roads){
   block(x,y,w,h,bricks);block(x,y,w,h,'#2b335f4c');
   for(let i=0;i<w;i++){
    if(!inside(x+i,y-1)){
     block(x+i,y,1,5,'#181825');block(x+i,y,1,1,'#a89170')
    }
    if(!inside(x+i,y+h)){
     block(x+i,y+h,1,17,'#111523');block(x+i,y+h,1,6,i%32<2?'#272332':'#524453');
     block(x+i,y+h,1,1,'#be9261')
    }
   }
  }
  for(const x of bridges){
   if(x===781)continue;
   for(let y=335;y<535;y+=8){
    block(x,y,104,7,y%3?'#9d654b':'#834c3c');block(x,y,104,1,'#ad8262');
    for(const i of [x,x+100])block(i,y,4,8,'#393042')
   }
  }
  for(const x of [55,445,720,1140,1450,1630]){
   for(const y of [167,681]){
    block(x,y-36,3,36,'#171522');block(x-3,y-40,9,12,'#392634');block(x-1,y-38,5,8,'#ffc875');
    const r=g.createRadialGradient(x,y-35,0,x,y-35,59);
    r.addColorStop(0,'#ffbe6270');r.addColorStop(1,'#ffbe6200');block(x-60,y-95,120,120,r)
   }
  }
  for(const x of [264,1372])for(const side of [-1,1]){
   const u=x+side*49;
   for(let y=348;y<532;y+=38)Psico.stamp(g,'post',u,y,17);
   for(const y of [356,522])Psico.stamp(g,'lamp',u,y,22)
  }
  for(const x of [346,794,1246,1580])Psico.mosaic(g,x,612,50,30,'#d0a676');
  for(const x of [173,430,950,1290,1580])Psico.stamp(g,'dock',x,827,140);
  return c
 }
 return {W,H,inside,sites,draw(){if(!bg)bg=build();ctx.drawImage(bg,0,0)}}
})();
SCN.c2canal={
 enter(a){
  resetPlayerFlags();c2Init();c2UseEnv();beltDress();
  const {W,H,inside}=CANAL;
  Object.assign(this,{mapW:W,mapH:H,bounds:{x:12,y:165,w:W-24,h:530},voidAt:(x,y)=>!inside(x,y),
   combat:true,en:[],knives:[],actors:[P],props:[],solids:[],ints:[],fonts:[],nextStrike:0,camps:CANAL.sites.map(([x,y],i)=>({x,y,i,next:0})),t:0});
  [P.x,P.y]=a.at||[66,253];P.face='s';P.flip=!!a.back;P.hpMax=hpBase();if(a.retry)P.hp=P.hpMax;
  for(const [x,y] of [[95,202],[707,570],[1550,209]])mkFont(this,x,y,()=>saveCk('c2canal',{at:[x,y+28]}));
  for(const [x,y] of [[242,675],[1604,642],[1110,197]]){
   const key='canal'+x;
   this.ints.push({x,y,r:25,label:({242:'Recuperar o manifesto',1604:'Cortar o reforço',1110:'Desviar a patrulha'})[x],key,off:!!G.prog.talked[key],
    fn:async()=>{if(!talkOnce(key,0))return;
     this.ints.find(i=>i.key===key).off=true;
     const found=[242,1604,1110].filter(id=>G.prog.talked['canal'+id]).length;
     const intel=G.prog.c2inv||{},bonus=Number(!!intel.tav)+Number(!!intel.cais);
     const need=Math.max(0,XPN[19]-G.prog.xp);
     gainXP(Math.max(275+50*bonus,Math.ceil(need/(4-found))),P.x,P.y-34);
     heal(35);sfx.ok();toast('Patrulha desviada · '+found+'/3');saveCk('c2canal',{at:[P.x,P.y]})}})
  }
  camSnap(this,P.x,P.y);G.hud=true;G.cut=false;MUS.state('hunt',.4);fadeTo(0,16);
  saveCk('c2canal',{at:[P.x,P.y]})
 },
 targets(){return humTargets(this)},
 onDeath(){deathMenu(this,()=>go('c2canal',{...G.ck?.arg,retry:true}))},
 update(){
  this.t++;updPlayer(this);updInts(this);camFollow(this,P.x,P.y-20);
  if(G.cut||P.dead)return;
  const lv=progView().lv;
  const route=P.y>=535?(P.x<1320?'Siga a leste':P.x>=1424?'Volte à ponte a oeste':'Suba pela ponte'):
    P.x>=1090?(P.y>=335?'Suba pela ponte':'Galpão a leste'):
    P.x<212?'Ponte a leste':P.x<316||P.x>=600?'Desça até o cais sul':'Desça pelo cais central a leste';
  const hints=G.prog.talked;
  const plan=!hints.canal242?'Manifesto no cais sudoeste':!hints.canal1604?'Reforço no cais sudeste':'Patrulha a noroeste do galpão';
  obj(lv<20?plan+' · '+(XPN[19]-G.prog.xp)+' XP até Nv. 20':route+' · Nv. 20');
  for(const camp of this.camps){
   if(camp.i<3?hints.canal242:camp.i<6?hints.canal1604:hints.canal1110)continue;
   const d=dist(camp.x,camp.y,P.x,P.y);
   if(d>185||d<58||camp.next>this.t||this.en.filter(e=>!e.dead).length>=4||this.en.some(e=>e.camp===camp&&!e.dead))continue;
   camp.next=this.t+930;
   for(const i of [-1,1])humSpawn(this,i<0?'guarda':'capanga',camp.x+19*i,camp.y,{camp})
  }
  humUpdate(this);
  if(P.x>1655&&P.y<335){
   if(levelBarrier(this,'Galpão',20))return;
   G.cut=true;fadeTo(1,14).then(()=>go('c2gate',{}))
  }
 },
 draw(){
  worldBegin();CANAL.draw();LUZ.canal(CANAL.inside);
  for(const [x,y,span]of [[455,431,76],[1126,435,119],[1552,417,83]]){
   const t=RM?0:G.t,px=x+Math.sin(t*.004+x)*span,py=y+Math.sin(t*.057)*2;
   Psico.ripple(px,py,45,7,t+x,'#8accd6');Psico.stamp(ctx,'boat',px,py,81)
  }
  for(const it of this.ints)if(it.key&&!it.off){
   ctx.drawImage(C2.chest,it.x-12,it.y-17);text('◆',it.x,it.y-28,'#ffdd77',1,'c')
  }
  for(const [x,y,dir] of [[264,316,1],[785,316,1],[1372,559,-1]]){
   for(let i=0;i<2;i++)for(let j=-6;j<=6;j++){
    ctx.fillStyle=i?'#ca9661':'#ffdc84';
    ctx.fillRect(x+j,y+dir*(i*8-Math.abs(j)),1,2)
   }
  }
  text('GALPÃO  >',1630,239,'#ffe99d',1,'c');
  sortDraw(this.actors,this.props,this.en);humTele(this);drawPts();
  lighting('rgba(15,12,30,.19)',[{x:P.x,y:P.y-15,r:64,a:.4}])
 }
};
