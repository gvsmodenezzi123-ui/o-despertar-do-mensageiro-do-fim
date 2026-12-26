/* =====================================================================
   c3_askad.js — ARCO DE AETHERIA · parte 2
   Cap. 7: o meteoro e o Corte dos Mil Mundos, a corrida sob a chuva de
           projéteis (i-frames do dash + cobertura das rochas).
   Cap. 8: a subida por impulso de Tensão (erro = volta à última pedra
           segura com penalidade), Al-Zaman e os Carrascos de Malik.
   Cap. 10: a Praça de Askaddin — ondas em pool, aliados com IA de apoio,
           a entrada de Malik e o soco que depende do seu tempo.
   Cap. 11: Estein · Vontade de Zeus contra Malik (postura, punição,
           descarga final executada pelo jogador) e a duna (Malik com
           barra própria, vitrificação; vence por HP ou sobrevivendo).
   Nada aqui vence ou perde sozinho: tudo tem HP, hitbox e aviso.
   ===================================================================== */

/* ---------- elenco ---------- */
{const SK=RMP('#ffe2c4','#eebc94','#c88a62','#8a5634'),SKD=RMP('#e8b48a','#c08458','#8e5634','#56301a'),DRG=['#3a1400','#ff8a1a','#ffe070'];
 const hum=(b,o)=>Object.assign({},SPEC[b],{skin:SK,umb:false,out:'tactical',cloth:RMP('#5a4a3a','#3a2e24','#261e18','#140f0b'),trim:PK('#e8b84a')},o);
 SPEC.estein=hum('ped1',{b:'b',eye:DRG,hs:'jinichi',hair:RMP('#c8783a','#9a4e1e','#6a300c','#3a1804'),top:RMP('#e8ecf4','#b8bcc8','#868a98','#4a4c58'),shirt:RMP('#ffe08a','#e8b84a','#b8862a','#7a5a1a'),pants:RMP('#5a5e6c','#3e424e','#2a2c36','#16171c'),cloth:RMP('#ffe08a','#e8b84a','#b8862a','#7a5a1a'),out:'tank',skin:SKD,ex:'grin'});
 SPEC.sora=Object.assign({},SPEC.haru,{eye:DRG,hair:RMP('#e8e8f0','#b8b8c8','#8a8a9c','#4a4a5a'),acc:RMP('#c8d0e0','#8a94a8','#5a6278','#2a3040'),top:RMP('#8a94a8','#5a6278','#3a4054','#1a1e2a'),ex:'n'});
 SPEC.timb=hum('ped1',{eye:DRG,hs:'kuro',hair:RMP('#4a4a5a','#2e2e3a','#1e1e26','#0e0e12'),top:RMP('#cfd6e4','#9aa2b4','#6a7284','#3a4050'),pants:RMP('#3a3e4a','#26282e','#18191e','#0c0c0e')});
 SPEC.suip=Object.assign({},SPEC.timb,{hair:RMP('#e8e8f0','#c4c4d0','#9a9aa8','#64646e')});
 SPEC.malik=hum('ped1',{b:'b',eye:['#3a2a00','#ffc83a','#fff6b0'],hs:'lucios',hair:RMP('#8a8a96','#5a5a66','#3a3a44','#1a1a20'),top:RMP('#2c2c3a','#1e1e28','#121218','#06060a'),shirt:RMP('#ffe08a','#e8b84a','#b8862a','#7a5a1a'),pants:RMP('#1e1e28','#121218','#0a0a0e','#040406'),cloth:RMP('#ffe08a','#e8b84a','#b8862a','#7a5a1a'),ex:'grin'});
 SPEC.malik_b=Object.assign({},SPEC.malik,{top:RMP('#3a2a24','#241a16','#160f0c','#0a0606'),skin:RMP('#d8a888','#8a5a48','#4a2a20','#1a0a08')});
 SPEC.soldado=hum('ped1',{eye:DRG,hair:RMP('#2a2a36','#1a1a24','#101018','#06060a'),top:RMP('#5a78a8','#3e5888','#2a3c62','#1a2640'),pants:RMP('#3a3e48','#2a2c34','#1a1c22','#0c0c10'),cloth:RMP('#cdd2da','#a6acb6','#7e8590','#5a606c'),trim:PK('#cdd2da')});
 SPEC.falange=Object.assign({},SPEC.soldado,{b:'t',top:RMP('#3e5888','#2a3c62','#1a2640','#0e1424'),cloth:RMP('#3e3e50','#2c2c3a','#1e1e28','#121218')});
 SPEC.carrasco=hum('ped1',{b:'t',eye:['#3a0000','#ff3a3a','#ffb0b0'],hair:RMP('#1e1e28','#121218','#0a0a0e','#040406'),top:RMP('#3e3e50','#2c2c3a','#1e1e28','#121218'),shirt:RMP('#3e3e50','#2c2c3a','#1e1e28','#121218'),pants:RMP('#1e1e28','#121218','#0a0a0e','#040406'),cloth:RMP('#5a3a8a','#3a2460','#24163e','#120a20'),trim:PK('#b45cff')});
 addEventListener('DOMContentLoaded',()=>{Object.assign(NAMES,{estein:'ESTEIN',sora:'SORA',timb:'TIMB',suip:'SUIP',malik:'MALIK',malik_b:'MALIK',soldado:'SOLDADO',falange:'FALANGE',carrasco:'CARRASCO',voz:'VOZ'});Object.assign(NCOL,{estein:'#ffb05a',sora:'#cfd6ff',timb:'#bfc8d8',suip:'#e8e8f0',malik:'#ffd23a',malik_b:'#ffd23a'})})}
Object.assign(HUMT,{soldado:{hp:13,r:8,dmg:10,spd:1.25,xp:9,coin:3,wind:15,knife:1},falange:{hp:20,r:9,dmg:12,spd:.95,xp:12,coin:4,wind:18,block:.7,combo:2},carrasco:{hp:34,r:9,dmg:15,spd:1.35,xp:30,coin:12,wind:12,block:.5,combo:2,knife:1}});

/* ---------- Tensão Passiva: estado jogável (liga/desliga no PULSO) ---------- */
{const _p=pwr;pwr=function(){return _p()*1*(P&&P.id==='estein'?2.4:1)}}
{const _h=hurt;hurt=function(d,...r){if(P&&P.passiva)d*=.5;if(P&&P.id==='estein'&&P.guard){d*=.4;if(G.scene&&G.scene.onBlock)G.scene.onBlock()}const ok=_h(d,...r);return ok}}
/* ===== barra de poderes: duas TRANSFORMAÇÕES (Lâmina do Julgamento, Tensão Passiva) + golpes da lâmina =====
   PODER usa a marcada. A lâmina não multiplica o dano base: o dano dela se SOMA a cada golpe. */
/* Tensão Passiva: dobra os status e consome Tensão Vital enquanto dura; PODER de novo desliga.
   Quanto mais nível (e mais uso), mais devagar ela drena. A lâmina não é transformação:
   ela surge na mão só durante Corte Sombrio / Lua Negra. */
const PASSIVA_T=1;
KSK.push({id:'passiva',n:'TENSÃO PASSIVA',c:20,d:'Liga/desliga. Dobra força, defesa e agilidade enquanto consome Tensão Vital. Com mais nível e prática, drena mais devagar.'});
{const _bi=buildIcons;buildIcons=function(){_bi();
 mkIco('sk_passiva',12,12,(pb,M)=>{const m=M();m.ell(6,6,5.5,5.5);paint(pb,m,RMP('#f2d8ff','#b45cff','#6a24a8','#1a0a24'));const i=M();i.ell(6,6,3,3);fill(pb,i,PK('#ffffff'))})}}
function kOk(i){const k=KSK[i];if(!k)return false;if(k.id==='passiva')return!!G.prog.passiva;return!!G.prog.kUnlock}
kSel=function(dir=1){if(!G.prog.kUnlock&&!G.prog.passiva)return;let i=G.prog.kSel||0;for(let n=0;n<KSK.length;n++){i=(i+dir+KSK.length)%KSK.length;if(kOk(i))break}G.prog.kSel=i;sfx.menu();kHud(true);if(P)addWord(KSK[i].n,P.x,P.y-56,'#d690ff')};
{const _kh=kHud;kHud=function(force){if(P&&P.id==='estein'){if(KH)KH.hidden=true;return}if(G.prog&&!kOk(G.prog.kSel||0))G.prog.kSel=Math.max(0,KSK.findIndex((k,i)=>kOk(i)));const fake=P&&!P.katana&&G.prog&&(G.prog.kUnlock||G.prog.passiva);if(fake)P.katana=true;try{_kh(force)}finally{if(fake)P.katana=false}}}
/* status dobrados na Passiva */
{const _p=pwr;pwr=function(){return _p()*(P&&P.passiva?2:1)}}
function passivaDrain(){const lv=(G.prog&&G.prog.lv)||1,mx=(G.prog&&G.prog.passXP)||0;return Math.max(.035,.42*Math.pow(.93,Math.max(0,lv-12))/(1+mx/5400))}
function passivaOn(){if(!G.prog.passiva||P.id==='estein'||G.cut)return;
 if(P.passiva){P.passiva=false;P.aura=0;addWord('PASSIVA DESLIGADA',P.x,P.y-50,'#cfd6e4');sfx.fizzle();return}
 if(P.ten<20){addWord('TENSÃO BAIXA',P.x,P.y-50,'#cfd6e4');sfx.fizzle();return}
 P.passStart=G.t;P.passiva=true;P.aura='v';sfx.violet(.8);burst(P.x,P.y-20,18,['#b45cff','#e5b8ff','#ffffff'],2,22,1);addWord('TENSÃO PASSIVA',P.x,P.y-56,'#e5b8ff')}
/* golpes da lâmina: ela se forma na mão só para o golpe e some depois */
{const _ka=kUseAny;kUseAny=function(sc,id){if(P.id==='estein')return;if(id==='passiva')return passivaOn();
 if(P.ten<(id==='lua'?15:20)){addWord('SEM TENSÃO',P.x,P.y-48,'#bbb');sfx.fizzle();return}
 const had=P.katana;if(!had){P.katana=true;katForm&&katForm()}P.kTemp=had&&!P.kTemp?0:70;_ka(sc,id)}}
{const _up=updPlayer;updPlayer=function(sc){_up(sc);
  if(P.kTemp>0&&--P.kTemp===0&&!P.katanaLock){P.katana=false;katBreak&&katBreak()}
  if(sc&&sc.noPulse&&!P.katana&&G.prog&&(G.prog.kUnlock||G.prog.passiva)&&!G.cut&&P.id!=='estein'&&inp.p('pulse')){inp.eat('pulse');kUseAny(sc,KSK[G.prog.kSel||0].id)}}}
addEventListener('DOMContentLoaded',()=>{const r=SCN.c2reactor;if(r&&r.kUse){const _k=r.kUse;r.kUse=function(id){if(id==='passiva'){addWord('AINDA NÃO',P.x,P.y-50,'#cfd6e4');return}return _k.call(this,id)}}});
/* sem despertar por "segurar" depois que a lâmina foi liberada; nunca no Estein */
{const _cb=c2Balance;c2Balance=function(sc){if(P.id==='estein')return;if(G.prog&&G.prog.kUnlock&&P.buffT<=0){if(P.balT>0){P.balT=0;sc.speedMul=1}return}return _cb(sc)}}
function passivaUpd(sc){if(P.passiva){const d=passivaDrain();P.ten-=d;G.prog.passXP=(G.prog.passXP||0)+1;P.aura='v';sc.speedMul=1.6;G.tenLabel='PASSIVA';
  if(P.ten<=0){P.ten=0;P.passiva=false;P.aura=0;sc.speedMul=1;G.tenLabel=null;addWord('A PELÍCULA SE DESFEZ',P.x,P.y-52,'#cfd6e4');sfx.fizzle()}}
 else{if(P.aura==='v')P.aura=0;if(G.tenLabel==='PASSIVA'){G.tenLabel=null;sc.speedMul=1}}}
{const _go=go;go=function(n,a){if(P){P.passiva=false;P.passivaT=0;if(P.aura==='v')P.aura=0}return _go(n,a)}}
function passivaHit(){if(P.passiva)P.ten=Math.min(100,P.ten+3)}
function drawPassiva(a){return;ctx.globalCompositeOperation='lighter';glow(a.x,a.y-20,26,'#b45cff',.35+.1*Math.sin(G.t*.2));ctx.globalCompositeOperation='source-over'}

/* ---------- utilidades ---------- */
function fallingOrb(sc,tx,ty,o={}){const h={tx,ty,sx:tx+(o.dx??140),sy:ty-(o.h??260),t:-(o.delay||0),T:o.T||48,r:o.r||18,dmg:o.dmg||16,big:o.big,c:o.c||'#ff8a3a'};sc.orbs.push(h);return h}
function drawOrbs(sc){for(const h of sc.orbs){if(h.t<0)continue;const k=h.t/h.T;ART.target(h.tx,h.ty,h.r,h.r*.45,k,'#ffa84f');ctx.strokeStyle=`rgba(255,120,60,${.25+.5*k})`;ctx.beginPath();ctx.ellipse(h.tx,h.ty,h.r*(.4+.6*k),h.r*.45*(.4+.6*k),0,0,7);ctx.stroke();ctx.fillStyle=`rgba(40,10,10,${.15+.25*k})`;ctx.beginPath();ctx.ellipse(h.tx,h.ty,h.r*k,h.r*.45*k,0,0,7);ctx.fill();
  const x=h.sx+(h.tx-h.sx)*k,y=h.sy+(h.ty-h.sy)*k;ctx.globalCompositeOperation='lighter';glow(x,y,h.big?40:14,h.c,.9);ctx.strokeStyle=h.c;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+(h.sx-h.tx)*.12,y+(h.sy-h.ty)*.12);ctx.stroke();ctx.lineWidth=1;ctx.globalCompositeOperation='source-over';ctx.fillStyle='#fff6d0';ctx.beginPath();ctx.arc(x,y,h.big?6:2.5,0,7);ctx.fill()}}
function updOrbs(sc,onLand){for(let i=sc.orbs.length;i--;){const h=sc.orbs[i];h.t++;if(h.t<h.T)continue;sc.orbs.splice(i,1);if(onLand&&onLand(h)===false)continue;
  sfx.boom();shake(h.big?5:2.5,h.big?20:10,0,1);burst(h.tx,h.ty,h.big?30:16,['#ffd07a','#ff8a3a','#ffffff'],h.big?3:2.2,22,2);sc.rings.push({x:h.tx,y:h.ty,r:4,max:h.r*1.6,c:'#ffb07a'});if(dist(P.x,P.y,h.tx,h.ty)<h.r)hurt(h.dmg,h.tx,h.ty)}}
function drawRings(sc){for(const r of sc.rings){ctx.strokeStyle=r.c;ctx.globalAlpha=Math.max(0,QAL-r.r/r.max);ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(r.x,r.y,r.r,r.r*.5,0,0,7);ctx.stroke();ctx.globalAlpha=QAL;ctx.lineWidth=1}}
function updRings(sc){for(let i=sc.rings.length;i--;){const r=sc.rings[i];r.r+=2.4;if(r.r>r.max)sc.rings.splice(i,1)}}
/* montante de Estein: nas costas ou no golpe */
let MONT=null;function montC(){if(MONT)return MONT;const c=document.createElement('canvas');c.width=44;c.height=9;const g=c.getContext('2d'),R=(x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(x,y,w,h)};
 R(0,3,8,3,'#4a2a16');R(1,3,6,1,'#7a4a2a');R(8,0,3,9,'#b07a1c');R(8,0,1,9,'#ffd25a');R(11,2,30,5,'#8a90a0');R(11,2,30,2,'#e8ecf4');R(11,4,30,1,'#ffffff');R(41,3,2,3,'#cfd6e4');R(43,4,1,1,'#cfd6e4');R(14,4,24,1,'#5a606c');MONT=c;return c}
function drawMontante(a,swing){const x=Math.round(a.x),y=Math.round(a.y-(a.z||0));const fx=a.fx!=null?a.fx:(a.flip?-1:1),fy=a.fy||0,base=Math.atan2(fy,fx);let ang,px=x+fx*4,py=y-20;
 if(swing){const T=a===P?14:14,k=a===P?1-(P.atkT||0)/14:1-(a.swing||0)/14;ang=base-1.6+k*3;ctx.globalAlpha=.5*(1-k*.6);ctx.strokeStyle='#ffffff';ctx.lineWidth=3;ctx.beginPath();ctx.arc(px,py,34,base-1.6,ang);ctx.stroke();ctx.strokeStyle='#ffe08a';ctx.lineWidth=1;ctx.beginPath();ctx.arc(px,py,30,base-1.6,ang);ctx.stroke();ctx.globalAlpha=1}
 else{ang=a.flip?-2.3:-.85;px=x+(a.flip?5:-5);py=y-14}
 ctx.save();ctx.translate(px,py);ctx.rotate(ang);if(swing){STAGE.bolt(3,0,36,0,'#6cecff',G.t);STAGE.shine(32,0,16,'#ffe08a')}ctx.drawImage(montC(),-6,-4);ctx.restore()}
/* barba de Malik e queimaduras */
function drawMalikExtra(m){if(m.hidden)return;const x=Math.round(m.x),y=Math.round(m.y);ctx.globalCompositeOperation='lighter';glow(x,y-20,30,'#ffc83a',.22+.06*Math.sin(G.t*.1));ctx.globalCompositeOperation='source-over';
 if(G.t%5===0)part({x:x+rnd(-10,10),y:y-rnd(4,40),vx:0,vy:-.7,l:18,L:18,c:pick(['#ffd23a','#1e1e28','#5a3a8a']),s:1,g:0});if(m.burnt&&G.t%6===0)part({x:x+rnd(-6,4),y:y-rnd(10,30),vx:0,vy:-.4,l:30,L:30,c:'#5a5058',s:1,g:0})}
/* habilidades absurdas de Malik: meteoro de Tensão, garras-de-dragão em onda, espinhos de obsidiana, rugido */
function mSpecial(sc,m,dx,dy,d){const st=m.st;if(!['meteor','claws','spikes','roar'].includes(st))return false;
 if(st==='meteor'){m.pose='raise';if(m.t===1){sfx.danger();addWord('METEORO DE TENSÃO',m.x,m.y-56,'#ffd23a');fallingOrb(sc,P.x,P.y,{big:1,r:56,dmg:38,T:84,c:'#ffd23a',dx:60,h:320});for(let i=0;i<4;i++)fallingOrb(sc,P.x+rnd(-90,90),P.y+rnd(-60,60),{r:22,dmg:16,T:60+i*8,c:'#b45cff'})}if(m.t>70){m.st='rec';m.t=0}}
 else if(st==='claws'){m.pose='guard';if(m.t===1){sfx.danger();addWord('GARRA DO DRAGÃO',m.x,m.y-56,'#ffd23a')}if(m.t===22||m.t===34||m.t===46){m.pose='atk2';sfx.heavy();const a=Math.atan2(dy,dx)+(m.t===34?0:m.t===22?-.35:.35);sc.shots.push({x:m.x,y:m.y-14,vx:Math.cos(a)*3.6,vy:Math.sin(a)*3.6,t:0,claw:1,a})}if(m.t>56){m.st='rec';m.t=0}}
 else if(st==='spikes'){m.pose='fist';if(m.t===1){sfx.danger();addWord('ESPINHOS DE OBSIDIANA',m.x,m.y-56,'#b45cff');const a=Math.atan2(dy,dx);for(let i=1;i<=10;i++)sc.spk.push({x:m.x+Math.cos(a)*i*18,y:m.y+Math.sin(a)*i*18,t:-i*4,hit:0});for(let i=0;i<6;i++){const b=i/6*6.28;sc.spk.push({x:P.x+Math.cos(b)*30,y:P.y+Math.sin(b)*16,t:-30,hit:0})}}if(m.t>70){m.st='rec';m.t=0}}
 else if(st==='roar'){m.pose='raise';if(m.t===1){sfx.danger()}if(m.t===30){sfx.roar();shake(6,30);addWord('RUGIDO',m.x,m.y-60,'#ffd23a');sc.roar={x:m.x,y:m.y,r:4,hit:0}}if(m.t>60){m.st='rec';m.t=0}}
 return true}
function mFxUpd(sc){for(const k of sc.spk){k.t++;if(k.t===24){sfx.glass();burst(k.x,k.y-8,8,['#1e1e28','#5a5068','#b45cff'],1.8,14,1);if(!k.hit&&dist(P.x,P.y,k.x,k.y)<13){k.hit=1;hurt(16,k.x,k.y)}}}sc.spk=sc.spk.filter(k=>k.t<60);
 const R=sc.roar;if(R){R.r+=4;if(!R.hit&&Math.abs(dist(P.x,P.y,R.x,R.y)-R.r)<10){R.hit=1;if(hurt(14,R.x,R.y)){const a=Math.atan2(P.y-R.y,P.x-R.x);for(let i=0;i<8;i++)move(P,Math.cos(a)*4,Math.sin(a)*4,sc);P.stun=Math.max(P.stun,30)}}if(R.r>170)sc.roar=null}
 updOrbs(sc)}
function mFxDraw(sc){for(const k of sc.spk){if(k.t<0)continue;if(k.t<24){ART.target(k.x,k.y,9,4,k.t/24,'#db86ff');ctx.strokeStyle=`rgba(180,92,255,${.3+.4*Math.sin(G.t*.8)})`;ctx.beginPath();ctx.ellipse(k.x,k.y,9,4,0,0,7);ctx.stroke()}else{const h=Math.min(1,(k.t-24)/4)*(1-Math.max(0,(k.t-48)/12))*22;ctx.fillStyle='#0a0a12';ctx.beginPath();ctx.moveTo(k.x-6,k.y);ctx.lineTo(k.x,k.y-h);ctx.lineTo(k.x+6,k.y);ctx.fill();ctx.fillStyle='#5a5070';ctx.beginPath();ctx.moveTo(k.x-1,k.y-1);ctx.lineTo(k.x,k.y-h);ctx.lineTo(k.x+2,k.y-1);ctx.fill()}}
 if(sc.roar){const R=sc.roar;ctx.strokeStyle=`rgba(255,210,58,${1-R.r/170})`;ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(R.x,R.y,R.r,R.r*.5,0,0,7);ctx.stroke();ctx.lineWidth=1}drawOrbs(sc)}
function mShotDraw(s){STAGE.shot(s);if(s.claw){ctx.save();ctx.translate(s.x,s.y);ctx.rotate(s.a);ctx.strokeStyle='#ffd23a';ctx.lineWidth=3;ctx.beginPath();ctx.arc(-8,0,14,-1.1,1.1);ctx.stroke();ctx.strokeStyle='#ffffff';ctx.lineWidth=1;ctx.beginPath();ctx.arc(-8,0,12,-.9,.9);ctx.stroke();ctx.restore();return true}return false}
/* a ilha flutuante de Askaddin no céu (sobreposição em tela) */
function drawAskaddinSky(k,yOff=0){const w=VIEW.w,h=VIEW.h,cx=w*.62,cy=h*.18+yOff;ctx.globalAlpha=k;ctx.fillStyle='#14182a';ctx.beginPath();ctx.moveTo(cx-170,cy);ctx.lineTo(cx+170,cy);ctx.lineTo(cx+120,cy+26);ctx.lineTo(cx+40,cy+58);ctx.lineTo(cx-30,cy+50);ctx.lineTo(cx-120,cy+24);ctx.closePath();ctx.fill();
 for(const[dx,hh,ww]of[[-120,30,10],[-90,52,8],[-40,70,12],[0,96,10],[30,60,14],[80,74,9],[120,40,12]]){ctx.fillRect(cx+dx,cy-hh,ww,hh);ctx.fillRect(cx+dx+ww/2-1,cy-hh-8,2,8)}
 ctx.globalCompositeOperation='lighter';for(const dx of[-80,0,80])glow(cx+dx,cy+30,18,'#7ae8f0',.7*k);ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1}
async function talkSeq(L){for(const[w,t,e]of L)await (w?say(w,t,e||'n'):narr(t))}

/* =====================================================================
   CAP. 7 — A ROTA: meteoro + chuva de projéteis
   ===================================================================== */
SCN.a3route={
 enter(a){const sc=this,L=C3LAY.route;hBase(sc,L,'a_route');sc.L=L;sc.combat=true;sc.noPulse=true;sc.orbs=[];sc.rings=[];sc.t=0;sc.rain=0;sc.blocked=0;sc.outFill=C2ENV.a_mtn;sc.outDark=.6;
  sc.props=layProps(L.props.filter(p=>p[0]!=='a_scorp_big'));autoSolids(sc);sc.covers=L.covers;const sp=L.props.find(p=>p[0]==='a_scorp_big')||['',60,150];const sim=C2ENV.a_scorp_big;
  sc.scorp={x:sp[1],y:sp[2],cx:sp[1]+sim.width/2,base:sp[2]+sim.height};sc.props.push(propObj(sim,sp[1],sp[2],{noFade:true,base:sc.scorp.base-30}));sc.solids.push({x:sp[1]+20,y:sc.scorp.base-26,w:sim.width-40,h:20});
  P.x=a&&a.at?a.at[0]:(a&&a.skip?sc.scorp.cx+90:sc.scorp.cx);P.y=a&&a.at?a.at[1]:(a&&a.skip?sc.scorp.base-10:sc.scorp.base-28);P.face='s';
  sc.es=mk('estein',P.x+30,P.y-10,{face:'s'});sc.so=mk('sora',P.x-10,P.y+20,{face:'s'});sc.ti=mk('timb',P.x+20,P.y+30,{face:'s'});sc.su=mk('suip',P.x+36,P.y+34,{face:'s'});sc.ji=mk('jinichi',P.x-20,P.y-14,{face:'s'});
  sc.allies=[sc.es,sc.so,sc.ti,sc.su,sc.ji];sc.actors=[P].concat(sc.allies);sc.ints=[];
  camSnap(sc,P.x,P.y-30);G.cut=false;MUS.state('askaddin',1);obj('Corra para o leste — use o dash e as rochas');fadeTo(0,14);
  if(a&&a.skip){sc.rain=1;sc.lead=P.x+80;return}
  const S0=sc.scorp;[[P,0],[sc.es,30],[sc.so,-26],[sc.ti,14],[sc.su,-12],[sc.ji,40]].forEach(([c,o],i)=>{c.x=S0.cx+o-6;c.y=S0.base-28+(i%2)*3;c.z=34;c.face='s'});sc.opening()},
 onDeath(){deathMenu(this,()=>go('a3route',{skip:1,retry:true}))},
 targets(){const sc=this;return sc.orbs.filter(h=>h.t>h.T*.55).map(h=>{const k=h.t/h.T;return{x:h.sx+(h.tx-h.sx)*k,y:h.sy+(h.ty-h.sy)*k,r:8,hit:()=>{h.t=-999;sc.orbs.splice(sc.orbs.indexOf(h),1);burst(P.x+P.fx*14,P.y-20,10,['#ffd07a','#ffffff'],1.8,14,1);addWord('REBATEU',P.x,P.y-50,'#ffd07a')}}})},
 async opening(){const sc=this,es=sc.es;G.cut=true;G.hud=false;MUS.hush(1000,false);await wait(20);
  await narr('No deserto, rumo a Askaddin, montados num escorpião gigante. Então o céu se acende.');
  const M={x:P.x+60,y:P.y-30,s:0};sc.meteor=M;sfx.heart();for(let i=0;i<90;i++){M.s=i/90;shake(1+i/40,2);await wait(1)}
  await say('jinichi','— O que você tá fazendo, idiota?! Isso vai te pulverizar!','fear');
  sc.focus={x:es.x,y:es.y-80};es.z=34;await leapTo(es,es.x+30,es.y,30,170);es.z=140;es.hold=1;
  await say('estein','— Traço da Alma... Força de Hércules!','angry');sc.herc=1;sfx.violet(1);flash('#ff8a3a',.5);await wait(30);
  await say('estein','— Corte dos Mil Mundos!','angry');MUS.sting();sfx.explode();flash('#ffffff',1);G.hitstop=10;sc.cut=1;M.split=1;
  for(let i=0;i<40;i++){M.sp=i;await wait(1)}sc.meteor=null;sfx.boom();shake(8,40,0,1);for(let k=-1;k<=1;k+=2)burst(P.x+k*200,P.y-20,40,['#ffd07a','#ff8a3a','#ffffff'],3,30,2);
  es.hold=0;es.z=0;es.x=sc.scorp.cx+60;es.y=sc.scorp.base+16;sc.herc=0;sfx.thud(1.5);burst(es.x,es.y,16,['#d8ccd2','#b8a8bc'],2,20,1);sc.focus=null;MUS.unhush();sc.dead=1;
  await narr('O impacto do salto afunda a carapaça. O escorpião gigante desaba.');for(const[c,ox]of[[P,0],[sc.so,-40],[sc.ti,30],[sc.su,-20],[sc.ji,50]]){c.z=0;leapTo(c,sc.scorp.cx+ox+40,sc.scorp.base+14+rnd(0,16),18,24);await wait(6)}await wait(24);
  await talkSeq([['sora','— Parabéns, você nos salvou... mas agora estamos oficialmente sem transporte.'],['estein','— É, acho que me empolguei na decolagem! Hahaha!','grin'],[null,'"Ele se empolgou?!" Aquele golpe partiu um meteoro ao meio.'],['estein','— Estamos perto de Askaddin. O deserto é pequeno para quem não tem escolha.']]);
  await say('hakkai','— Acho melhor a gente se apressar... muito rápido.','fear');sfx.danger();for(let i=0;i<14;i++)fallingOrb(sc,P.x+rnd(80,500),P.y+rnd(-120,120),{delay:i*6});
  await say('estein','— Corram! Eu abro o caminho, não parem por nada!','angry');G.cut=false;G.hud=true;sc.rain=1;sc.lead=P.x+80;saveCk('a3route',{skip:1});
  tutBox('CHUVA DE PROJÉTEIS',[['DASH','Tem invulnerabilidade: atravesse a explosão.'],['ROCHAS','Fique atrás delas (lado oeste): os projéteis explodem nelas.'],['GOLPE','Acerte um projétil no fim da queda para rebatê-lo.']])},
 shelter(x,y){for(const[cx,cy]of this.covers){const dx=x-cx,dy=y-cy;if(dx<4&&dx>-34&&dy>-6&&dy<26)return[cx,cy]}return null},
 update(){const sc=this,L=sc.L;sc.t++;stepLeaps(sc.actors);if(!P.leap)updPlayer(sc);updActors(sc);const f=sc.focus||P;camFollow(sc,f.x,f.y-30,.1);updRings(sc);
  if(sc.rain&&!G.cut){sc.lead=Math.max(sc.lead,P.x+70);
   /* aliados correm à frente (Estein abre caminho) */
   sc.allies.forEach((a,i)=>{const tx=Math.min(L.W-40,sc.lead+[60,10,40,48,0][i]),ty=clamp(P.y+[-20,24,-34,34,6][i],95,L.H-80);if(!a.goal&&dist(a.x,a.y,tx,ty)>12)walkTo(a,tx,ty,1.6)});
   /* a chuva: mira em você (com antecipação), mais densa quanto mais você demora */
   const prog=P.x/L.W,rate=Math.max(16,44-sc.t/90|0);
   if(sc.t%rate===0){const lead=P.moving?18:0,tx=P.x+P.fx*lead+rnd(-12,12),ty=P.y+P.fy*lead*.6+rnd(-8,8);fallingOrb(sc,tx,ty,{dmg:14+prog*8|0})}
   if(sc.t%(rate+7)===0)fallingOrb(sc,P.x+rnd(-140,200),clamp(P.y+rnd(-110,110),20,L.H-20),{dmg:14});
   if(sc.t%420===0)fallingOrb(sc,P.x+rnd(40,90),P.y+rnd(-20,20),{big:1,r:34,dmg:26,T:70});
   if(P.x>L.W-60&&!sc.done){sc.done=1;sc.finish()}}
  updOrbs(sc,h=>{const es=sc.es;if(dist(h.tx,h.ty,es.x,es.y)<30&&!h.big){burst(es.x+16,es.y-30,12,['#ffd07a','#ffffff'],2,14,1);sfx.clang();es.swing=8;return false}
   for(const t of[sc.ti,sc.su])if(dist(h.tx,h.ty,t.x,t.y)<22&&Math.random()<.5){burst(t.x,t.y-24,8,['#cfd6e4','#ffffff'],1.6,12,1);sfx.swing();return false}
   const sh=sc.shelter(h.tx,h.ty);if(sh){sfx.boom();burst(sh[0],sh[1]-20,14,['#ffd07a','#8a7a6a'],2,18,1);chunks(sh[0],sh[1]-10,4);if(!sc.blocked++)bark('sora','— Isso! Use as rochas!',100);return false}});
  for(const a of sc.allies)if(a.swing>0)a.swing--},
 async finish(){const sc=this;G.cut=true;sc.rain=0;sc.orbs.length=0;MUS.state('desert',2);await fadeTo(1,30);sc.dawn=1;for(const a of sc.allies){a.goal=null;a.pose='slump'}P.pose='slump';await fadeTo(0,30);
  await narr('Quando o último brilho no céu se apaga, o sol mostra um deserto crivado de crateras.');
  await talkSeq([['hakkai','— Como você fez aquilo? Você disse "Traço da Alma"...'],['jinichi','— É a sua digital espiritual. Tensão todo mundo tem, até barata. O Traço da Alma é como você molda essa energia pra fora do corpo.'],
   ['sora','— A Tensão é o combustível. O Traço da Alma é o motor. O do Estein condensa a energia nas fibras até ficarem mais duras que o aço.'],['sora','— O seu ainda está enterrado aí dentro, esperando o momento de sair.'],
   ['estein','— Descansem. Assim que o sol estiver alto, iniciaremos a invasão.'],['hakkai','— Invasão do quê? Aqui só tem cratera e areia.'],['estein','— Não olhe para a areia, garoto. Olhe para onde o ataque veio.','grin']]);
  P.pose=null;await fadeTo(1,30);go('a3isle',{})},
 draw(){const sc=this,L=sc.L,night=sc.dawn?0:1;
  hDraw(sc,sc.dawn?'rgba(60,30,40,.18)':'rgba(10,10,40,.6)',{floor(){for(const[cx,cy]of sc.covers){ctx.fillStyle='rgba(30,20,50,.22)';ctx.beginPath();ctx.ellipse(cx-14,cy+10,18,9,0,0,7);ctx.fill()}drawRings(sc);drawOrbs(sc)},
   top(){drawMontante(sc.es,sc.es.swing>0||sc.es.hold);if(sc.herc){ctx.globalCompositeOperation='lighter';glow(sc.es.x,sc.es.y-20-sc.es.z,40,'#ff8a3a',.7);ctx.globalCompositeOperation='source-over'}
    const M=sc.meteor;if(M){const r=10+M.s*60;if(!M.split){ctx.globalCompositeOperation='lighter';glow(M.x,M.y-200+M.s*90,r*1.8,'#ff8a3a',.9);ctx.globalCompositeOperation='source-over';ctx.fillStyle='#fff0c0';ctx.beginPath();ctx.arc(M.x,M.y-200+M.s*90,r*.6,0,7);ctx.fill()}
     else for(const k of[-1,1]){const x=M.x+k*M.sp*8,y=M.y-110-M.sp*2;ctx.globalCompositeOperation='lighter';glow(x,y,50,'#ff8a3a',.8);ctx.globalCompositeOperation='source-over';ctx.fillStyle='#fff0c0';ctx.beginPath();ctx.arc(x,y,20,k>0?-1.57:1.57,k>0?1.57:4.71);ctx.fill()}}
    if(sc.cut){ctx.fillStyle='#ffffff';ctx.fillRect(sc.es.x-200,sc.es.y-142,400,2);sc.cut=Math.max(0,sc.cut-.05)}}},);
  sc.lights=()=>{const Ls=[{x:P.x,y:P.y-20,r:80,a:.5}];for(const h of sc.orbs)if(h.t>0){const k=h.t/h.T;Ls.push({x:h.sx+(h.tx-h.sx)*k,y:h.sy+(h.ty-h.sy)*k,r:h.big?90:40,a:.8,c:'#ff8a3a',ca:.2})}if(sc.meteor)Ls.push({x:sc.meteor.x,y:sc.meteor.y-150,r:300,a:1,c:'#ffb07a',ca:.3});return Ls};
  viewBegin();
  if(!sc.dawn){ctx.fillStyle='#fff';for(let i=0;i<30;i++){if((G.t+i*7)%80<60){ctx.globalAlpha=.4;ctx.fillRect((i*131)%VIEW.w,(i*47)%(VIEW.h*.4),1,1)}}ctx.globalAlpha=1}}};

/* =====================================================================
   CAP. 8 — A SUBIDA: segure PULSO para carregar o impulso, solte para saltar
   ===================================================================== */
SCN.a3ascent={
 enter(a){const sc=this,L=C3LAY.ascent;hBase(sc,L,'a_ascent');sc.L=L;sc.combat=false;sc.noPulse=true;sc.t=0;sc.rings=[];sc.props=[];sc.ints=[];sc.outFill='#5e5278';
  const p0=L.plats[0];P.x=p0[0];P.y=p0[1];P.face='u';sc.safe=[P.x,P.y];sc.chg=0;sc.jump=null;sc.falls=0;
  sc.es=mk('estein',p0[0]+30,p0[1]-6,{face:'u'});sc.so=mk('sora',p0[0]-30,p0[1]+4,{face:'u'});sc.ti=mk('timb',p0[0]+46,p0[1]+10,{face:'u'});sc.su=mk('suip',p0[0]-46,p0[1]+10,{face:'u'});sc.ji=mk('jinichi',p0[0]-10,p0[1]+14,{face:'u'});
  sc.allies=[sc.es,sc.so,sc.ti,sc.su,sc.ji];sc.actors=[P].concat(sc.allies);camSnap(sc,P.x,P.y-30);MUS.state('desert',2);obj('Suba até a ilha — segure PULSO e solte');fadeTo(0,14);G.cut=false;sc.intro()},
 onDeath(){deathMenu(this,()=>go('a3ascent',{retry:true}))},targets(){return[]},
 async intro(){const sc=this;G.cut=true;await narr('Para os dragões de Magnólia, a gravidade é só uma sugestão.');
  /* os outros sobem por conta própria, cada um do seu jeito */
  (async()=>{const L=sc.L,top=L.plats.length-1;for(const[a,d]of[[sc.es,0],[sc.ti,12],[sc.su,24],[sc.so,30],[sc.ji,40]]){await wait(d);(async()=>{for(let i=2;i<=top;i+=2+((a===sc.es)|0)){const p=L.plats[i];await leapTo(a,p[0]+rnd(-10,10),p[1],a===sc.ji?14:30,a===sc.ji?10:40);if(a===sc.ji)burst(a.x,a.y-10,8,['#7ad8ff','#ffffff'],1.6,10,1);else chunks(a.x,a.y,3);await wait(30)}await leapTo(a,200+rnd(-60,120),70+rnd(-20,30),30,40)})()}})();
  await wait(40);await say('jinichi','— Vai na frente que eu fico de olho. Concentra a Tensão na sola dos pés.','n');G.cut=false;
  tutBox('IMPULSO DE TENSÃO',[['SEGURE PULSO','A barra enche e o alvo do salto se afasta.'],['DIREÇÃO','Aponte com o direcional enquanto carrega.'],['SOLTE','Salta. Errou a pedra? Volta à última pedra segura e perde Tensão.'],['CUIDADO','Segurar demais faz a Tensão estourar para dentro.']])},
 aim(){let dx=0,dy=0;if(stickV.on&&Math.hypot(stickV.x,stickV.y)>.22){dx=stickV.x;dy=stickV.y}else{dx=(inp.h('right')?1:0)-(inp.h('left')?1:0);dy=(inp.h('down')?1:0)-(inp.h('up')?1:0)}if(!dx&&!dy){dx=P.fx||0;dy=P.fy||-1}const l=Math.hypot(dx,dy)||1;return[dx/l,dy/l]},
 update(){const sc=this,L=sc.L;sc.t++;stepLeaps(sc.allies);updActors(sc);updRings(sc);
  if(sc.jump){const J=sc.jump;J.t++;const k=Math.min(1,J.t/J.T);P.x=J.sx+(J.tx-J.sx)*k;P.y=J.sy+(J.ty-J.sy)*k;P.z=Math.sin(k*Math.PI)*J.h;P.pose='dash';if(G.t%2===0)ghost(P);
   if(k>=1){P.z=0;P.pose=null;sc.jump=null;if(sc.voidAt(P.x,P.y))sc.fall();else{sc.safe=[P.x,P.y];sfx.step();burst(P.x,P.y,6,['#d8ccd2','#8e7c9e'],1.2,12,1);if(P.y<L.goal+10&&!sc.won){sc.won=1;sc.top()}}}}
  else if(!G.cut&&!sc.falling){updPlayer(sc);
   if(inp.h('pulse')){sc.chg++;P.speed=0;const[ax,ay]=sc.aim();sc.ax=ax;sc.ay=ay;setFacing(P,ax,ay);if(sc.chg%6===0)part({x:P.x+rnd(-6,6),y:P.y-2,vx:0,vy:-.5,l:14,L:14,c:sc.chg>80?'#ff8a8a':'#e5b8ff',s:1,g:0,add:1});
    if(sc.chg>110){sc.chg=0;sc.backfire()}}
   else{P.speed=1.45;if(sc.chg>6){const d=30+Math.min(1,sc.chg/70)*160;const tx=P.x+sc.ax*d,ty=P.y+sc.ay*d*.9;sc.jump={sx:P.x,sy:P.y,tx,ty,t:0,T:18+d/12|0,h:14+d/6};sfx.dash();P.ten=Math.max(0,P.ten-4);burst(P.x,P.y,10,['#b45cff','#e5b8ff'],1.6,14,1)}sc.chg=0}}
  const f=sc.focus||P;camFollow(sc,f.x,f.y-30-P.z,.12)},
 async backfire(){const sc=this;sfx.hurt();shake(3,12);addWord('A PELÍCULA ESTOUROU!',P.x,P.y-56,'#ff8a8a');const a=rnd(0,6.28),d=rnd(60,140);sc.jump={sx:P.x,sy:P.y,tx:P.x+Math.cos(a)*d,ty:P.y+Math.sin(a)*d,t:0,T:22,h:30};
  if(!sc.saidBF){sc.saidBF=1;bark('jinichi','— Dá pra parar de tentar ser gênio por cinco minutos?!',150)}},
 async fall(){const sc=this;sc.falling=1;G.cut=true;sfx.danger();for(let i=0;i<30;i++){P.z=-i*3;P.alpha=1-i/30;await wait(1)}P.alpha=null;P.z=0;
  sc.falls++;const lines=['— Controla essa porra, Hakkai! Você move uma montanha mas não sobe uma escada de pedra?','— Merda! Peguei você. De novo.','— Não lute contra a Tensão! Sinta o fluxo!'];
  const who=sc.falls%3===0?'sora':'jinichi';sc.ji.x=sc.safe[0]+14;sc.ji.y=sc.safe[1]+4;P.x=sc.safe[0];P.y=sc.safe[1];camSnap(sc,P.x,P.y-30);burst(P.x,P.y-20,12,['#7ad8ff','#ffffff'],1.8,14,1);
  P.ten=Math.max(0,P.ten-20);P.hp=Math.max(1,P.hp-8);addWord('-20 TENSÃO',P.x,P.y-50,'#e5b8ff');bark(who,lines[(sc.falls-1)%3],150);await wait(20);G.cut=false;sc.falling=0},
 async top(){const sc=this;G.cut=true;await wait(20);await narr('Exausto e humilhado, Hakkai desaba sobre o solo da borda inferior da ilha.');
  await say('jinichi','— Bem-vindos ao topo do mundo. Tenta não beijar o chão por muito tempo, garoto. O comitê de boas-vindas não usa flores.','grin');await fadeTo(1,30);go('a3zaman',{})},
 draw(){const sc=this;hDraw(sc,'rgba(40,20,60,.08)',{floor(){if(!sc.jump&&sc.chg>6){const d=30+Math.min(1,sc.chg/70)*160,tx=P.x+sc.ax*d,ty=P.y+sc.ay*d*.9,ok=!sc.voidAt(tx,ty);
    ctx.strokeStyle=ok?'#7aff9a':'#ff5a5a';ctx.setLineDash([2,3]);ctx.beginPath();ctx.moveTo(P.x,P.y);ctx.lineTo(tx,ty);ctx.stroke();ctx.setLineDash([]);ctx.beginPath();ctx.ellipse(tx,ty,8,4,0,0,7);ctx.stroke()}
    if(P.z>0){ctx.fillStyle='rgba(20,10,30,.35)';ctx.beginPath();ctx.ellipse(P.x,P.y,7,3,0,0,7);ctx.fill()}},
   top(){drawMontante(sc.es,0);if(sc.chg>0){const k=Math.min(1,sc.chg/70),x=Math.round(P.x-14),y=Math.round(P.y-56);ctx.fillStyle='#0a0616';ctx.fillRect(x-1,y-1,30,5);ctx.fillStyle=sc.chg>80?(G.t&4?'#ff5a5a':'#ffb0b0'):'#b45cff';ctx.fillRect(x,y,Math.round(28*k),3)}}});
  viewBegin();ctx.globalCompositeOperation='lighter';const g=ctx.createLinearGradient(0,0,0,VIEW.h);g.addColorStop(0,'rgba(90,120,200,.12)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,VIEW.w,VIEW.h);ctx.globalCompositeOperation='source-over';
  for(let i=0;i<10;i++){const x=(i*173+G.t*.6)%(VIEW.w+80)-40,y=(i*97)%VIEW.h;ctx.globalAlpha=.18;ctx.fillStyle='#e8e4f0';ctx.fillRect(x,y,30,2);ctx.globalAlpha=1}}};

/* =====================================================================
   CAP. 8 → 10 — AL-ZAMAN: carrascos, a estátua, o sino e a praça
   ===================================================================== */
const ZA_SP=[[550,60],[60,440],[1040,440],[550,730],[200,440],[900,440]];
SCN.a3zaman={
 enter(a){const sc=this,L=C3LAY.alzaman;hBase(sc,L,'a_alzaman');sc.L=L;sc.combat=true;sc.noPulse=true;sc.t=0;sc.rings=[];sc.arcs=[];sc.en=[];sc.knives=[];sc.orbs=[];
  sc.props=[propObj(C2ENV.a_statue,L.statue[0],L.statue[1])];autoSolids(sc);sc.ints=[];
  const st=a&&a.stage||0;sc.stage=st;const at=a&&a.at||(st>=1?[550,600]:L.arrive);sc.outFill=C2ENV.a_roofpat;P.x=at[0];P.y=at[1];P.face='u';
  sc.es=mk('estein',P.x+26,P.y+10,{face:'u'});sc.so=mk('sora',P.x-24,P.y+14,{face:'u'});sc.ti=mk('timb',P.x+40,P.y+26,{face:'u'});sc.su=mk('suip',P.x-40,P.y+26,{face:'u'});sc.ji=mk('jinichi',P.x-10,P.y+20,{face:'u'});
  sc.allies=[sc.es,sc.so,sc.ti,sc.su,sc.ji];sc.actors=[P].concat(sc.allies);for(const x of sc.allies)x.cd=rnd(60,160)|0;
  sc.wave=0;sc.queue=0;sc.killed=0;sc.fog=0;sc.fatigue=0;
  camSnap(sc,P.x,P.y-30);MUS.state(st>=1?'askaddin':'tension',1.5);fadeTo(0,14);G.cut=false;
  if(st===0){obj('Avance pelas ruas de Al-Zaman');sc.arrive()}else{obj('Defenda a praça');sc.battle(true)}},
 onDeath(){const sc=this;deathMenu(sc,()=>go('a3zaman',{stage:sc.stage>=1?1:0,retry:true,at:sc.stage>=1?[550,600]:null}))},
 targets(){const sc=this,L=humTargets(sc);if(sc.mk&&sc.mk.hitOK)L.push({x:sc.mk.x,y:sc.mk.y-20,r:12,hit:()=>{}});return L},
 async arrive(){const sc=this;G.cut=true;await wait(20);await narr('Al-Zaman: uma miragem de ferro e vidro. Azul-cobalto, prata fosca, gosto metálico no ar.');
  await say('sora','— Estranho... Onde estão os civis? Al-Zaman deveria ser o centro comercial do reino.','n');
  await say('estein','— Eles não estão escondidos. Estão observando. Malik sabe exatamente onde cada um de nós pisou.','cold');
  G.cut=false;saveCk('a3zaman',{stage:0})},
 /* emboscadas de carrascos pelo caminho (elites) */
 ambush(n){const sc=this;sfx.danger();for(let i=0;i<n;i++){const x=P.x+(i%2?70:-70)+rnd(-10,10),y=P.y-70-i*10,e=humSpawn(sc,'carrasco',x,y);e.z=50;leapTo(e,x,y+40,24,40)}
  bark('estein',n>1?'— Carrascos! Fiquem juntos!':'— Cuidado, de cima!',120)},
 async statue(){const sc=this;G.cut=true;sc.focus={x:550,y:300};await zoomTo(1.6,550,290,20,.5);
  await narr('Malik, esculpido em rocha vulcânica vítrea: num trono de espinhos de obsidiana, o queixo na mão, a outra segurando uma esfera de ônix.');
  await narr('O rosto não tem olhos. Só fendas que parecem seguir cada passo.');await zoomReset(14);sc.focus=null;
  await say('jinichi','— Bela forma de dizer "eu sou dono das suas vidas". O ego desse cara flutua mais alto que a ilha.','angry');
  MUS.hush(800,false);sfx.boom();shake(2,30);await narr('No topo da torre mais alta, um sino pesado badala uma única vez.');sc.bell=60;
  await say('voz','— Eles chegaram.','cold');
  sc.focus={x:940,y:40};await wait(40);await narr('Numa sacada que parece tocar o céu, uma figura solitária num trono de pedra observa, com o queixo apoiado na mão.');sc.focus=null;
  await say('estein','— Hakkai, Jinichi, fiquem no centro! Sora, não saia da minha sombra!','angry');await say('jinichi','— Preparem-se. Vai começar.','angry');MUS.unhush();
  sc.stage=1;saveCk('a3zaman',{stage:1});sc.battle(false)},
 /* ---- ondas em pool: nunca mais que N vivos; o resto entra conforme caem ---- */
 async battle(retry){const sc=this;G.cut=true;sc.stage=1;
  for(const[a,x,y]of[[sc.es,550,560],[sc.so,515,580],[sc.ti,605,590],[sc.su,490,600],[sc.ji,590,565]]){a.goal=null;a.x=retry?x:a.x;a.y=retry?y:a.y;walkTo(a,x,y,1.4)}
  await wait(30);MUS.state('askaddin',.5);await say('estein','— Retalhem!','angry');G.cut=false;
  sc.wave=1;sc.queue=34;sc.maxAlive=6;sc.waveT=0;obj('Onda 1 · sobreviva');bossCard('PRAÇA DE ASKADDIN','SOLDADOS DE MALIK')},
 spawnOne(){const sc=this,[x,y]=pick(ZA_SP),k=sc.wave===1?(Math.random()<.85?'soldado':'carrasco'):(Math.random()<.55?'falange':Math.random()<.85?'soldado':'carrasco');const e=humSpawn(sc,k,x+rnd(-20,20),y+rnd(-10,10));e.max=e.hp;sc.queue--},
 allyAI(){const sc=this,live=sc.en.filter(e=>!e.dead&&!(e.z>0));const slow=1+sc.fatigue;
  for(const a of sc.allies){if(a.leap)continue;a.cd=(a.cd||0)-1;if(a.atkT>0&&--a.atkT===0)a.pose=null;
   if(a===sc.so&&a.cd<=0&&P.hp<P.hpMax*.6){a.cd=(240*slow)|0;P.hp=Math.min(P.hpMax,P.hp+8);addWord('+8',P.x,P.y-50,'#6aff8a');burst(P.x,P.y-20,10,['#6aff8a','#ffffff'],1.4,16,1);sc.arcs.push({x0:a.x,y0:a.y-22,x1:P.x,y1:P.y-20,t:6,c:'#6aff8a'});continue}
   let t=a.tg;if(!t||t.dead||dist(t.x,t.y,P.x,P.y)>170||G.t%90===0){t=null;let bd=1e9;for(const e of live){const d=dist(e.x,e.y,a.x,a.y)*.5+dist(e.x,e.y,P.x,P.y)*1.5;if(d<bd){bd=d;t=e}}a.tg=t}
   if(t&&dist(a.x,a.y,P.x,P.y)>200){const dx=P.x-a.x,dy=P.y-a.y,l=Math.hypot(dx,dy);move(a,dx/l*2,dy/l*2,sc);setFacing(a,dx,dy);a.moving=true;a.anim++;continue}
   if(!t){a.moving=false;if(dist(a.x,a.y,P.x,P.y)>70){const dx=P.x-a.x,dy=P.y-a.y,l=Math.hypot(dx,dy);move(a,dx/l*1.3,dy/l*1.3,sc);setFacing(a,dx,dy);a.moving=true;a.anim++}continue}
   const reach=a===sc.ji?130:a===sc.es?30:a===sc.so?24:18,dx=t.x-a.x,dy=t.y-a.y,d=Math.hypot(dx,dy)||1;setFacing(a,dx,dy);
   if(d>reach){const sp=(a===sc.ti||a===sc.su)?1.9:a===sc.es?1.25:1.4;if((a===sc.ti||a===sc.su)&&d<110&&a.cd<=0&&Math.random()<.05){leapTo(a,t.x-dx/d*14,t.y-dy/d*8,12,10);continue}{const ox=a.x,oy=a.y;move(a,dx/d*sp,dy/d*sp,sc);if(Math.hypot(a.x-ox,a.y-oy)<.3){const s2=(a.side||(a.side=Math.random()<.5?1:-1));move(a,-dy/d*sp*s2,dx/d*sp*s2,sc)}}a.moving=true;a.anim++;continue}
   a.moving=false;t.engaged=40;if(a.cd>0)continue;
   if(a===sc.es){a.cd=(66*slow)|0;a.swing=14;a.pose='atk3';a.atkT=12;sfx.heavy();a.n=(a.n||0)+1;const big=a.n%4===0,R=big?62:38;sc.rings.push({x:a.x+dx/d*10,y:a.y,r:6,max:R,c:'#ffd07a'});for(const e of live)if(dist(e.x,e.y,a.x+dx/d*12,a.y+dy/d*8)<R)humHit(sc,e,big?7:5,true);if(big)shake(2,8);if(!sc.saidE){sc.saidE=1;addWord('RETALHEM!',a.x,a.y-50,'#ffd07a')}}
   else if(a===sc.ji){a.cd=(52*slow)|0;a.pose='fist';a.atkT=10;sfx.static&&sfx.static();sc.arcs.push({x0:a.x+4,y0:a.y-24,x1:t.x,y1:t.y-16,t:8});humHit(sc,t,4,true);a.n=(a.n||0)+1;if(a.n%4===0){let k=0;for(const e of live)if(e!==t&&dist(e.x,e.y,t.x,t.y)<70&&k<2){k++;sc.arcs.push({x0:t.x,y0:t.y-16,x1:e.x,y1:e.y-16,t:8});humHit(sc,e,3,true)}}if(!sc.saidJ){sc.saidJ=1;bark('jinichi','— Dez milhões de volts.',90)}}
   else if(a===sc.so){a.cd=(60*slow)|0;a.pose='atk1';a.atkT=10;sfx.swing();humHit(sc,t,2.5,false)}
   else{a.cd=(30*slow)|0;a.pose=(a.n=(a.n||0)+1)%2?'atk1':'atk2';a.atkT=9;sfx.swing();burst(t.x,t.y-18,5,['#cfd6e4','#ffffff'],1.4,10,1);humHit(sc,t,2.6,(a.n%3)===0)}}},
 update(){const sc=this,L=sc.L;sc.t++;stepLeaps(sc.actors.concat(sc.en));if(!sc.mal)updPlayer(sc);updActors(sc);updInts(sc);const f=sc.focus||P;camFollow(sc,f.x,f.y-30,.1);updRings(sc);
  for(const r of sc.arcs)r.t--;sc.arcs=sc.arcs.filter(r=>r.t>0);if(sc.bell>0)sc.bell--;
  if(!G.cut&&sc.stage>=1){c2Balance(sc);passivaUpd(sc)}
  humUpdate(sc);
  if(sc.stage===0&&!G.cut){for(const a of sc.allies)if(!a.goal&&dist(a.x,a.y,P.x,P.y)>46)follow(sc,a,30+sc.allies.indexOf(a)*8);
   if(P.y<640&&!sc.amb1){sc.amb1=1;sc.ambush(1)}if(P.y<540&&!sc.amb2&&sc.en.every(e=>e.dead)){sc.amb2=1;sc.ambush(2)}
   if(!sc.stOK&&sc.amb2&&sc.en.every(e=>e.dead)&&dist(P.x,P.y,550,455)<110){sc.stOK=1;sc.statue()}else if(!sc.stOK&&sc.amb2&&sc.en.every(e=>e.dead))obj('A praça central — a estátua')}
  if(sc.wave&&!G.cut){const live=sc.en.filter(e=>!e.dead).length;sc.waveT++;
   if(sc.queue>0&&live<sc.maxAlive&&sc.t%24===0)sc.spawnOne();
   sc.allyAI();if(sc.fog>0)sc.fog--;
   for(const e of sc.en)if(!e.dead&&sc.fog>0&&e.cd>0&&G.t%2)e.cd++;   // Apagão: os soldados perdem o sentido de distância
   obj((sc.wave===1?'Onda 1':'Onda 2 · falange')+' · restam '+(sc.queue+live));
   if(sc.queue<=0&&live===0&&!sc.next){sc.next=1;sc.wave===1?sc.wave2():sc.exhausted()}}
  if(sc.mk)sc.malikUpd()},
 async wave2(){const sc=this;G.cut=true;sfx.boom();shake(2,30);await narr('O sino badala de novo, mais forte. Das avenidas, uma falange fecha todas as saídas.');await say('jinichi','— Eles não param...','fear');
  sc.fog=900;sfx.fizzle();await say('sora','— Apagão.','cold');await narr('Uma névoa acinzentada engole a praça. Não esconde a visão: rouba o instinto.');
  G.cut=false;sc.wave=2;sc.queue=44;sc.maxAlive=8;sc.next=0;sc.fatigue=.6;saveCk('a3zaman',{stage:1})},
 async exhausted(){const sc=this;G.cut=true;sc.wave=0;MUS.hush(1500,false);await wait(30);
  for(const a of sc.allies){a.goal=null;a.pose='slump'}P.pose='slump';await narr('O último soldado cai. Um a um, o vigor desaparece. Estein crava a espada no mármore e desaba sobre ela.');
  for(let i=0;i<3;i++){sfx.clang();addWord('CLAP',550+rnd(-20,20),200,'#ffd23a');await wait(30)}
  const m=mk('malik',550,170,{face:'d'});sc.mk=m;sc.actors.push(m);sc.focus=m;await zoomTo(1.4,m.x,m.y-24,20,.4);await walkTo(m,550,370,.7);await zoomReset(14);sc.focus={x:550,y:(370+P.y)/2+22};MUS.state('malik',1);
  await say('malik','— Vocês venceram duzentos e cinquenta soldados, mas já estão esgotados!','grin');
  sfx.heart();await narr('A mesma vibração abissal do Dragão Dourado que rasgou os céus da Terra.');await say('estein','— Malik...','angry');
  await say('malik','— O erro dos dragões é acreditar num rei que mal se importa com vocês. Askaddin é onde as esperanças de Magnólia vêm apodrecer.','cold');
  await say('jinichi','— Morrer pra um velho barbudo igual a você? Não tá nos planos.','grin');for(const a of sc.allies)a.pose=null;P.pose=null;
  await sc.punch()},
 /* o soco de abertura: aperte ATAQUE quando o anel encontrar o centro */
 async punch(){const sc=this,m=sc.mk;let tries=0;
  while(true){await say('malik',tries?'— Insistente... Um demônio e um humano se juntando a meros dragões para enfrentar um—':'— Um demônio e um humano se juntando a meros dragões de classe inferior somente para enfrentar um—','cold');
   G.cut=false;sc.ring={t:0,T:70};sc.mal=1;let res=null;wprompt('atk',P,'AGORA?');
   await until(()=>{const R=sc.ring;R.t++;const k=1-R.t/R.T;if(inp.p('atk')){inp.eat('atk');res=Math.abs(k)<.12?'ok':'cedo'}if(R.t>R.T+8&&!res)res='tarde';return!!res});
   WP=null;sc.ring=null;sc.mal=0;G.cut=true;if(res==='ok')break;tries++;
   sfx.danger();await wait(8);G.cut=false;m.pose='atk1';hurt(26,m.x,m.y,{force:true});m.pose=null;G.cut=true;if(P.dead)return;
   await say('malik',res==='cedo'?'— Ansioso demais.':'— Lento.','cold')}
  /* o ar se rasga */
  G.hitstop=12;sfx.explode();flash('#ffffff',1);const sx=P.x;P.x=m.x;P.y=m.y+14;P.face='u';P.pose='atk3';shake(10,30,0,-1);MUS.sting();
  for(let i=0;i<30;i++){m.y-=4;m.pose='hurt';if(i%3===0)burst(m.x,m.y+10,8,['#cfd6e4','#8a8478'],1.6,14,1);await wait(1)}m.pose=null;chunks(m.x,m.y,10);
  G.prog.passiva=1;P.passStart=G.t;P.passiva=true;P.aura='v';G.prog.kSel=KSK.findIndex(k=>k.id==='passiva');P.ten=Math.max(P.ten,70);await say('jinichi','— Você finalmente conseguiu!','grin');
  await narr('Uma silhueta violeta, densa e constante, envolve o corpo dele como uma segunda pele. Sem chamas, sem desperdício. Tensão Passiva.');
  await narr('A batalha final finalmente havia começado.');toast('NOVA HABILIDADE: TENSÃO PASSIVA — barra de poderes (PODER liga/desliga)');P.pose=null;G.prog.ae.plaza=1;saveCk('a3estein',{});await fadeTo(1,30);go('a3estein',{})},
 malikUpd(){},
 draw(){const sc=this;hDraw(sc,'rgba(10,20,50,.18)',{floor(){drawRings(sc);for(const a of sc.arcs){ctx.strokeStyle=a.c||(G.t&2?'#bff4ff':'#7ad8ff');ctx.beginPath();ctx.moveTo(a.x0,a.y0);for(let i=1;i<5;i++)ctx.lineTo(a.x0+(a.x1-a.x0)*i/5+rnd(-4,4),a.y0+(a.y1-a.y0)*i/5+rnd(-4,4));ctx.lineTo(a.x1,a.y1);ctx.stroke()}
    if(sc.ring){const m=sc.mk,R=sc.ring,k=Math.max(0,1-R.t/R.T);ctx.strokeStyle='#ffffff';ctx.beginPath();ctx.ellipse(m.x,m.y-16,12,6,0,0,7);ctx.stroke();ctx.strokeStyle=k<.12?'#7aff9a':'#b45cff';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(m.x,m.y-16,12+k*80,6+k*40,0,0,7);ctx.stroke();ctx.lineWidth=1}},
   top(){drawMontante(sc.es,sc.es.swing>0);if(sc.es.swing>0)sc.es.swing--;if(sc.mk)drawMalikExtra(sc.mk);drawPassiva(P);humTele(sc)}});
  viewBegin();if(sc.fog>0){ctx.globalAlpha=Math.min(.35,sc.fog/200);fogLayer(G.t*.3,VIEW.h*.3,1,VIEW.h*.6);ctx.globalAlpha=1}if(sc.bell>0){ctx.fillStyle=`rgba(255,255,255,${sc.bell/300})`;ctx.fillRect(0,0,VIEW.w,VIEW.h)}}};
{const _hh=humHit;humHit=function(sc,e,n,h){const was=e.dead;_hh(sc,e,n,h);if(!was&&G.scene===sc)passivaHit()}}

/* =====================================================================
   CAP. 11 · FASE 1 — ESTEIN, VONTADE DE ZEUS × MALIK
   ===================================================================== */
const MK_MAX=600;
SCN.a3estein={
 enter(a){const sc=this,L=C3LAY.alzaman;hBase(sc,L,'a_alzaman');sc.L=L;sc.combat=true;sc.noPulse=true;sc.t=0;sc.rings=[];sc.orbs=[];sc.shots=[];sc.ints=[];sc.spk=[];sc.roar=null;
  sc.props=[propObj(C2ENV.a_statue,L.statue[0],L.statue[1])];autoSolids(sc);
  sc.hk={id:P.id==='estein'?(G.prog.c2outfit?'hakkai_belt':'hakkai'):P.id,ten:60};P.id='estein';P.passiva=false;P.hpMax=320;P.hp=320;P.ten=60;P.speed=1.45;
  sc.outFill=C2ENV.a_roofpat;P.x=550;P.y=600;P.face='u';const m=mk('malik',550,340,{face:'d'});sc.m=m;Object.assign(m,{hp:MK_MAX,max:MK_MAX,post:0,st:'intro',t:0,cd:60,hitT:0});
  sc.actors=[P,m];camSnap(sc,550,470);MUS.state('malik',1);obj('');fadeTo(0,20);G.cut=true;sc.intro()},
 onDeath(){const sc=this;deathMenu(sc,()=>go('a3estein',{retry:true}))},
 leave(){const h=this.hk;if(h){P.id=h.id;P.hpMax=hpBase();P.hp=P.hpMax;P.ten=h.ten}},
 async intro(){const sc=this,m=sc.m;sc.focus={x:m.x,y:m.y};await zoomTo(1.5,m.x,m.y-24,20,.5);await narr('Askaddin geme sob o peso de dois deuses em colisão. O ar gélido vira um calor seco, eletrizado.');
  await say('estein','— Ressonância: Vontade de Zeus...','angry');sc.zeus=1;sfx.violet(1);flash('#ffe08a',.6);shake(4,30);
  await say('malik','— Um dragão de classe baixa acessando a Ressonância? Patético... e fascinante!','grin');await zoomReset(14);sc.focus={x:(P.x+m.x)/2,y:(P.y+m.y)/2};
  await say('estein','— Os garotos são o futuro. É meu dever garantir que o Mensageiro viva!','angry');
  bossCard('MALIK','O REI DISSIDENTE');G.bossBar=()=>({n:'MALIK · POSTURA '+Math.round(sc.m.post)+'%',hp:sc.m.hp,max:sc.m.max});G.hud=true;
  tutBox('ESTEIN · VONTADE DE ZEUS',[['ATAQUE','Golpes de montante. Pesado (segure) quebra a postura.'],['GUARDA','Escudo de plasma: bloqueia 60% e enche a POSTURA do Malik. No tempo certo, enche muito.'],['PULSO','Punho de Zeus: área enorme, gasta 25 de Tensão.'],['POSTURA 100%','Malik fica atordoado e leva dano dobrado.']]);
  sc.focus=null;sc.m.st='walk';G.cut=false},
 targets(){const sc=this,m=sc.m,L=[];if(m&&m.st!=='vanish'&&m.st!=='intro'&&m.st!=='gone')L.push({x:m.x,y:m.y-18,r:26,hit:(n,h)=>sc.hitM(n,h)});for(const s of sc.shots)L.push({x:s.x,y:s.y,r:6,hit:()=>{s.dead=1;burst(s.x,s.y,8,['#b45cff','#ffffff'],1.6,12,1)}});return L},
 hitM(n,heavy){const sc=this,m=sc.m,mul=m.st==='broken'?2:1,d=Math.round(n*mul*10)/10;m.hp=Math.max(sc.phaseEnd?1:0,m.hp-d);m.hitT=6;addNum(d,m.x,m.y-40,mul>1?'#ffffff':'#ffe08a');burst(m.x,m.y-20,6,['#ffe08a','#ffffff'],1.6,12,1);P.ten=Math.min(100,P.ten+2);
  if(m.st!=='broken'){m.post=Math.min(100,m.post+(heavy?14:3));if(m.post>=100)sc.breakP()}if(m.hp<=MK_MAX*.5&&!sc.phaseEnd){sc.phaseEnd=1;sc.morra()}},
 breakP(){const m=this.m;m.st='broken';m.t=0;m.post=100;sfx.heavy();shake(4,14);addWord('POSTURA QUEBRADA!',m.x,m.y-56,'#ffe08a');m.pose='slump'},
 onBlock(){const m=this.m;if(!m||m.st==='broken')return;const perfect=P.guardT!=null&&G.t-P.guardT<10;m.post=Math.min(100,m.post+(perfect?32:14));if(perfect){addWord('BLOQUEIO PERFEITO',P.x,P.y-56,'#bff4ff');m.st='stag';m.t=0;sfx.clang()}if(m.post>=100)this.breakP()},
 /* IA de Malik: diretos em sequência, joelhada, sumiço com gancho, pisão, esferas */
 mAI(){const sc=this,m=sc.m;if(G.cut||!m)return;m.t++;if(m.hitT>0)m.hitT--;const dx=P.x-m.x,dy=P.y-m.y,d=Math.hypot(dx,dy)||1,rage=m.hp<MK_MAX*.7;
  if(m.st!=='broken'&&m.st!=='vanish')setFacing(m,dx,dy);if(m.st!=='broken'&&m.post>0&&m.t%3===0)m.post=Math.max(0,m.post-.25);
  const pick2=()=>{m.t=0;const r=Math.random();m.st=d<40?(r<.5?'knee':r<.75?'flurry':'roar'):r<.2?'flurry':r<.34?'vanish':r<.46?'orbs':r<.58?'quake':r<.7?'meteor':r<.82?'claws':r<.92?'spikes':'roar';m.n=0;if(m.st!=='vanish')sfx.danger()};
  if(mSpecial(sc,m,dx,dy,d)){}
  else if(m.st==='walk'){m.pose=null;if(d>34){move(m,dx/d*(rage?1.1:.85),dy/d*(rage?1.1:.85),sc);m.moving=true;m.anim++}else m.moving=false;if(--m.cd<=0)pick2()}
  else if(m.st==='flurry'){/* 3 diretos: linha de aviso, depois avanço */const T=rage?18:24;const ph=m.t%(T+10);if(ph===1){m.ax=dx/d;m.ay=dy/d}if(ph<T){m.pose='guard';m.tele={x0:m.x,y0:m.y,x1:m.x+m.ax*90,y1:m.y+m.ay*90}}
   else{m.tele=null;m.pose='atk1';move(m,m.ax*7,m.ay*7,sc);if(!m.hitP&&dist(m.x,m.y,P.x,P.y)<16){m.hitP=1;hurt(18,m.x,m.y)}if(ph===T+9){m.hitP=0;m.n++;if(m.n>=3){m.st='rec';m.t=0}}}}
  else if(m.st==='knee'){m.pose='guard';if(m.t===18){m.pose='atk3';sfx.swing();sc.rings.push({x:m.x,y:m.y,r:4,max:30,c:'#ffd23a'});if(d<30)hurt(22,m.x,m.y)}if(m.t>30){m.st='rec';m.t=0}}
  else if(m.st==='vanish'){if(m.t===1){burst(m.x,m.y-20,14,['#1e1e28','#ffd23a'],2,16,1);sfx.dash();m.hide=1;m.hidden=true}
   if(m.t===26){const s=Math.random()<.5?-1:1;m.tx=P.x+s*26;m.ty=P.y;sfx.danger();m.mark=1}if(m.t===52){m.x=m.tx;m.y=m.ty;m.hidden=false;m.hide=0;m.mark=0;m.pose='atk2';sfx.swing();if(dist(m.x,m.y,P.x,P.y)<36)hurt(30,m.x,m.y)}if(m.t>66){m.st='rec';m.t=0}}
  else if(m.st==='quake'){m.pose='raise';if(m.t===30){sfx.boom();shake(4,16);m.qr=1}if(m.qr){m.qr+=3.2;if(!m.qhit&&Math.abs(dist(P.x,P.y,m.x,m.y)-m.qr)<8){m.qhit=1;hurt(16,m.x,m.y)}if(m.qr>150){m.qr=0;m.qhit=0;m.st='rec';m.t=0}}}
  else if(m.st==='orbs'){m.pose='fist';if(m.t===24){sfx.fire();const a=Math.atan2(dy,dx);for(let i=-2;i<=2;i++)sc.shots.push({x:m.x,y:m.y-20,vx:Math.cos(a+i*.22)*2.4,vy:Math.sin(a+i*.22)*2.4,t:0})}if(m.t>40){m.st='rec';m.t=0}}
  else if(m.st==='stag'){m.pose='hurt';if(m.t>24){m.st='walk';m.cd=20}}
  else if(m.st==='broken'){if(m.t>150){m.st='walk';m.post=0;m.cd=30;m.pose=null}}
  else if(m.st==='rec'){m.pose=null;if(m.t>(rage?20:32)){m.st='walk';m.cd=rnd(20,50)|0}}
  m.x=clamp(m.x,160,940);m.y=clamp(m.y,210,680)},
 /* "MORRA!": o gancho que vem de onde ninguém espera. Bloqueie ou esquive — o dano é real */
 async morra(){const sc=this,m=sc.m;G.cut=true;m.st='gone';m.tele=null;await wait(10);await say('malik','— Isso! Se proteja, verme! SE PROTEJA!','angry');G.cut=false;
  m.hidden=true;burst(m.x,m.y-20,20,['#1e1e28','#ffd23a'],2.4,20,1);sfx.dash();await wait(20);const s=P.fx>0?1:-1;m.x=P.x+s*28;m.y=P.y;m.mark=1;sfx.danger();
  await say('malik','— MORRA!','angry');G.cut=false;await wait(16);m.mark=0;m.hidden=false;m.pose='atk2';sfx.heavy();
  if(dist(m.x,m.y,P.x,P.y)<40)hurt(45,m.x,m.y);if(P.dead)return;shake(8,24);m.pose=null;
  /* a descarga final: segure PULSO para fundir Zeus à lâmina, sobreviva às esferas e solte na hora certa */
  G.cut=true;await narr('"Ele é um abismo... eu sou apenas uma chama. Mas até uma chama pode cegar um rei."');
  await say('estein','— Eu já disse... não é por você. É por eles!','angry');m.st='orbs';m.t=0;sc.dis={g:0,win:null};G.cut=false;obj('Segure PULSO para carregar · solte no anel');
  tutBox('DESCARGA FINAL',[['SEGURE PULSO','A Vontade de Zeus funde-se à espada.'],['SOBREVIVA','Ser atingido drena a carga.'],['SOLTE NO ANEL','Quando o anel fechar no Malik. Cedo ou tarde demais desperdiça a carga.']])},
 disUpd(){const sc=this,D=sc.dis,m=sc.m;if(!D||G.cut)return;
  if(m.st==='walk'||m.st==='rec'){m.st='orbs';m.t=0}
  if(D.win==null){if(inp.h('pulse')){D.g=Math.min(100,D.g+.7);P.speed=.6;if(G.t%3===0)part({x:P.x+rnd(-8,8),y:P.y-rnd(10,40),vx:0,vy:-1,l:14,L:14,c:'#ffe08a',s:1,g:0,add:1})}else{P.speed=1.45;D.g=Math.max(0,D.g-.3)}
   if(P.hurtT===17)D.g=Math.max(0,D.g-25);if(D.g>=100){D.win=0;sfx.heart()}}
  else{D.win++;const k=1-D.win/60;if(!inp.h('pulse')||D.win>70){const ok=Math.abs(k)<.14;if(ok)sc.final();else{addWord(k>0?'CEDO DEMAIS':'TARDE DEMAIS',P.x,P.y-56,'#ff8a8a');D.g=40;D.win=null;sfx.fizzle()}}}},
 async final(){const sc=this,m=sc.m;sc.dis=null;G.cut=true;P.speed=1.45;obj('');sc.focus={x:P.x,y:P.y};await zoomTo(1.5,P.x,P.y-24,16,.5);await say('estein','— Eu vou primeiro, SEU REI FILHO DA PUTA!','angry');await zoomReset(8);
  sc.focus={x:(P.x+m.x)/2,y:(P.y+m.y)/2};sfx.explode();MUS.sting();G.hitstop=14;for(let i=0;i<12;i++){flash('#ffe08a',.13+.26*(1-i/12));sc.bolt={x0:P.x,y0:P.y-20,x1:m.x,y1:m.y-20};await wait(2)}
  await say('malik','— MALDITO!','angry');m.claw=1;shake(10,60,0,1);for(let i=0;i<30;i++){flash('#ffffff',.55*(1-i/30));await wait(1)}sc.bolt=null;m.claw=0;
  /* Malik é arremessado para longe */
  const a=Math.atan2(m.y-P.y,m.x-P.x),hp0=m.hp,hp1=Math.round(MK_MAX*.18);sfx.boom();m.pose='hurt';
  for(let i=0;i<34;i++){const sp=9*(1-i/34);m.x=clamp(m.x+Math.cos(a)*sp,160,940);m.y=clamp(m.y+Math.sin(a)*sp,200,690);if(i%3===0){burst(m.x,m.y,8,['#cfd6e4','#8a8478','#ffe08a'],1.8,14,1);chunks(m.x,m.y,2)}sc.focus={x:m.x,y:m.y};await wait(1)}
  sfx.boom();shake(8,24,0,1);chunks(m.x,m.y,14);sc.rings.push({x:m.x,y:m.y,r:6,max:60,c:'#ffe08a'});m.pose='slump';G.bossBar=()=>({n:'MALIK',hp:m.hp,max:m.max});
  /* foco em Estein: ele vira partículas */
  MUS.hush(3000,false);sc.focus={x:P.x,y:P.y};await zoomTo(1.7,P.x,P.y-24,24,.6);await wait(20);sc.zeus=0;
  for(let i=0;i<90;i++){P.alpha=1-i/90;if(i%2===0)for(let k=0;k<3;k++)part({x:P.x+rnd(-8,8),y:P.y-rnd(0,40),vx:rnd(-.4,.6),vy:-rnd(.3,1.2),l:50,L:50,c:pick(['#ffe08a','#bff4ff','#ffffff','#5a5058']),s:1,g:-.01,add:1});if(i%20===0)sfx.fizzle();await wait(1)}
  P.hidden=true;P.alpha=null;sc.hilt=1;await narr('O corpo de Estein se desfaz em cinzas e luz. Fica só o cabo de uma espada quebrada e o cheiro de ozônio.');await zoomReset(14);
  /* foco em Malik: o estrago do golpe final */
  sc.focus={x:m.x,y:m.y};await zoomTo(1.6,m.x,m.y-24,24,.5);m.burnt=1;m.id='malik_b';m.pose=null;
  for(let i=0;i<60;i++){m.hp=Math.round(hp0+(hp1-hp0)*ease(i/59));if(i%6===0)addNum(Math.round((hp0-hp1)/10),m.x+rnd(-10,10),m.y-40-rnd(0,10),'#ffffff');await wait(1)}
  addWord('-'+(hp0-hp1)+' · CORTE DOS MIL MUNDOS',m.x,m.y-70,'#ffe08a');sfx.heavy();await wait(30);
  await narr('Malik continua de pé. A armadura desintegrada, metade do corpo carbonizada, o braço de dragão tremendo.');
  await say('malik','— Tsk... você me ferrou bastante, seu desgraçado...','angry');await zoomReset(14);
  await narr('O Rei Malik havia vencido.');MUS.unhush();G.bossBar=null;G.prog.ae.estein=1;saveCk('a3dune',{});await fadeTo(1,40);sc.leave();go('a3dune',{})},
 update(){const sc=this,m=sc.m;sc.t++;if(!G.cut&&inp.p('guard'))P.guardT=G.t;updPlayer(sc);updActors(sc);if(sc.focus)camFollow(sc,sc.focus.x,sc.focus.y-30,.12);else camFollow(sc,P.x*.72+m.x*.28,P.y*.72+m.y*.28-30,.08);updRings(sc);
  if(!G.cut){P.ten=Math.min(100,P.ten+.05);
   if(inp.p('pulse')&&!sc.dis){inp.eat('pulse');if(P.ten>=25){P.ten-=25;const x=P.x+P.fx*30,y=P.y+P.fy*20;sc.rings.push({x,y,r:6,max:70,c:'#ffe08a'});sfx.boom();shake(4,12);burst(x,y-10,24,['#ffe08a','#7ad8ff','#ffffff'],2.6,22,2);if(dist(x,y,m.x,m.y)<70&&m.st!=='vanish'&&!m.hidden)sc.hitM(5*pwr(),true)}else addWord('TENSÃO BAIXA',P.x,P.y-50,'#cfd6e4')}
   sc.mAI();sc.disUpd()}
  for(const s of sc.shots){s.t++;s.x+=s.vx;s.y+=s.vy;if(!s.dead&&!G.cut&&dist(s.x,s.y,P.x,P.y-14)<(s.claw?14:9)){s.dead=1;hurt(s.claw?18:12,s.x,s.y)}}sc.shots=sc.shots.filter(s=>!s.dead&&s.t<160);if(!G.cut)mFxUpd(sc)},
 draw(){const sc=this,m=sc.m;hDraw(sc,'rgba(20,10,30,.25)',{floor(){drawRings(sc);mFxDraw(sc);if(sc.zeus&&!P.hidden&&P.id==='estein'){const fr=frameOf(P),sl=silhouette(fr,'#ffe08a'),k=2.6;ctx.globalAlpha=.2+.05*Math.sin(G.t*.15);ctx.drawImage(sl,Math.round(P.x-fr.width*k/2),Math.round(P.y-FY*k-4),fr.width*k,fr.height*k);ctx.globalAlpha=1}if(m.tele){ctx.strokeStyle=`rgba(255,80,60,${.4+.3*Math.sin(G.t*.8)})`;ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(m.tele.x0,m.tele.y0);ctx.lineTo(m.tele.x1,m.tele.y1);ctx.stroke();ctx.lineWidth=1}
    if(m.mark){ctx.strokeStyle=G.t&4?'#ff3a3a':'#ffd23a';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(m.x,m.y,16,8,0,0,7);ctx.stroke();ctx.lineWidth=1}
    if(m.qr){ctx.strokeStyle='#ffd23a';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(m.x,m.y,m.qr,m.qr*.5,0,0,7);ctx.stroke();ctx.lineWidth=1}
    if(sc.dis&&sc.dis.win!=null){const k=Math.max(0,1-sc.dis.win/60);ctx.strokeStyle='#ffffff';ctx.beginPath();ctx.ellipse(m.x,m.y-16,14,7,0,0,7);ctx.stroke();ctx.strokeStyle=k<.14?'#7aff9a':'#ffe08a';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(m.x,m.y-16,14+k*90,7+k*45,0,0,7);ctx.stroke();ctx.lineWidth=1}
    if(sc.hilt){ctx.fillStyle='#8a90a0';ctx.fillRect(P.x-1,P.y-8,3,8);ctx.fillStyle='#e8b84a';ctx.fillRect(P.x-3,P.y-9,7,2)}},
   top(){if(!P.hidden&&P.id==='estein'){drawMontante(P,P.atkT>0);if(sc.zeus){ctx.globalCompositeOperation='lighter';glow(P.x,P.y-30,44,'#ffe08a',.3+.1*Math.sin(G.t*.2));if(G.t%5===0)part({x:P.x+rnd(-20,20),y:P.y-rnd(20,90),vx:0,vy:-.6,l:12,L:12,c:'#bff4ff',s:1,g:0,add:1});ctx.globalCompositeOperation='source-over'}
     if(P.guard){ctx.strokeStyle='#7ad8ff';ctx.globalAlpha=.7;ctx.beginPath();ctx.ellipse(P.x+P.fx*10,P.y-18,10,18,0,0,7);ctx.stroke();ctx.globalAlpha=1}
     if(sc.dis){const x=Math.round(P.x-16),y=Math.round(P.y-58);ctx.fillStyle='#0a0616';ctx.fillRect(x-1,y-1,34,5);ctx.fillStyle='#ffe08a';ctx.fillRect(x,y,Math.round(32*sc.dis.g/100),3)}}
    drawMalikExtra(m);if(m.claw){ctx.fillStyle='#1e1e28';ctx.beginPath();ctx.moveTo(m.x,m.y-20);ctx.lineTo(m.x-50,m.y-70);ctx.lineTo(m.x-30,m.y-30);ctx.lineTo(m.x-60,m.y-40);ctx.lineTo(m.x-10,m.y-10);ctx.fill()}
    for(const s of sc.shots){if(mShotDraw(s))continue;ctx.fillStyle='#05030a';ctx.beginPath();ctx.arc(s.x,s.y,4,0,7);ctx.fill();ctx.globalCompositeOperation='lighter';glow(s.x,s.y,9,'#b45cff',.6);ctx.globalCompositeOperation='source-over'}
    if(sc.bolt){const b=sc.bolt;ctx.strokeStyle='#ffffff';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(b.x0,b.y0);for(let i=1;i<8;i++)ctx.lineTo(b.x0+(b.x1-b.x0)*i/8+rnd(-8,8),b.y0+(b.y1-b.y0)*i/8+rnd(-8,8));ctx.lineTo(b.x1,b.y1);ctx.stroke();ctx.lineWidth=1}}});
  viewBegin()}};

/* =====================================================================
   CAP. 11 · FASE 2 — A DUNA: Malik ferido, vitrificação; vence por HP ou sobrevivendo
   ===================================================================== */
const DUNE_SURV=100*60;
SCN.a3dune={
 enter(a){const sc=this,L=C3LAY.dune;hBase(sc,L,'a_dune');sc.L=L;sc.combat=true;sc.noPulse=true;sc.t=0;sc.rings=[];sc.orbs=[];sc.glass=[];sc.ints=[];sc.props=[];sc.arcs=[];sc.surv=0;sc.fogT=0;sc.speedMul=1;
  P.iframe=P.dashCd=P.hurtT=P.combo=P.comboWin=0;P.guard=false;sc.recoil=null;sc.over=1;sc.shots=[];sc.spk=[];sc.roar=null;
  if(P.id==='estein')P.id=G.prog.c2outfit?'hakkai_belt':'hakkai';P.hpMax=hpBase();if(!a||!a.retry)P.hp=P.hpMax;P.ten=Math.max(P.ten,60);
  sc.outFill=C2ENV.a_mtn;P.x=402;P.y=451;P.face='u';P.flip=false;sc.ji=mk('jinichi',440,465,{face:'u'});sc.so=mk('sora',478,451,{face:'u'});const m=mk('malik_b',440,350,{face:'d',burnt:1});sc.m=m;
  Object.assign(m,{hp:Math.round(MK_MAX*.18),max:MK_MAX,st:'intro',t:0,cd:60,hitT:0,hidden:true});sc.actors=[P,sc.ji,sc.so,m];sc.ji.cd=200;
  camSnap(sc,P.x,P.y-30);MUS.state('desert',1);obj('');fadeTo(0,20);G.cut=true;G.hud=true;sc.intro(a&&a.retry)},
 onDeath(){deathMenu(this,()=>go('a3dune',{retry:true}))},
 async intro(retry){const sc=this,m=sc.m;
  if(!retry){await narr('A quilômetros dali, Jinichi, Hakkai e Sora correm rumo à fronteira de Magnólia.');sfx.boom();shake(4,40);await narr('O solo vibra. Um rugido seco, depois um silêncio que pesa mais que o calor. Eles já sabiam.');
   await talkSeq([['hakkai','— Por que deixamos ele lá?! Juntos, a gente podia vencer!','angry'],['jinichi','— Cala a boca! Você mal segura a Tensão Passiva e acha que encara um Soberano?!','angry'],['hakkai','— Mas você consegue, Jinichi! Por que deixou ele morrer sozinho?!','angry'],
    ['sora','— Hakkai... pare. O Estein não ficou lá para vencer. Ficou para que a gente tivesse um amanhã.','n']]);
   MUS.state('malik',.5);await say('malik','— Fez para salvá-los e, ainda assim, foi em vão, não é?!','grin')}
  sc.focus={x:m.x,y:m.y+10};await zoomTo(1.5,m.x,m.y-24,20,.5);m.hidden=false;burst(m.x,m.y-10,30,['#d8ccd2','#1e1e28','#ffd23a'],2.6,26,1);sfx.boom();
  for(let i=0;i<4;i++){sc.glass.push({x:m.x+rnd(-26,26),y:m.y+rnd(-10,10),r:16+i*4,t:0,born:sc.t,life:99999});await wait(10)}
  await narr('Malik surge no topo da duna. As queimaduras do golpe de Estein ainda fumegam no peito, mas a areia sob seus pés vira vidro negro.');
  await zoomReset(14);sc.focus={x:440,y:420};
  await say('jinichi','— Seu... MALDITO!','angry');sc.ji.aura='red';sc.recoil=sc.t;sfx.explode();shake(6,30);burst(sc.ji.x,sc.ji.y-20,30,['#ff1329','#10060d','#86091c'],3,24,2);
  await narr('A Tensão de Jinichi explode e abre uma cratera na areia. A onda de choque empurra Sora e Hakkai para trás.');
  await narr('O Rei Dissidente dá um passo à frente, o sorriso de um predador que finalmente encurralou a presa.');await wait(30);
  await narr('O veredito final estava apenas começando.');
  sc.focus=null;sc.over=0;m.st='walk';m.t=0;G.cut=false;MUS.state('malik',.5);
  G.bossBar=()=>({n:'MALIK',hp:m.hp,max:m.max})},
 targets(){const sc=this,m=sc.m,L=[];if(!sc.over&&!G.cut&&m&&!m.hidden&&m.st!=='intro'&&m.st!=='leap')L.push({x:m.x,y:m.y-18,r:14,hit:(n,h)=>sc.hitM(n,h)});return L},
 hitM(n,heavy,ally=false){if(this.over||G.cut||P.dead)return;const sc=this,m=sc.m,d=Math.round(n*10)/10;m.hp-=d;m.hitT=6;addNum(d,m.x,m.y-40,'#ffe08a');burst(m.x,m.y-20,6,['#ffe08a','#ffffff'],1.6,12,1);if(!ally)passivaHit();if(heavy&&m.st==='walk'){m.st='rec';m.t=0}if(m.hp<=0&&!sc.over){m.hp=0;sc.end(true)}},
 mAI(){const sc=this,m=sc.m;if(G.cut||!m||m.hidden)return;m.t++;if(m.hitT>0)m.hitT--;const dx=P.x-m.x,dy=P.y-m.y,d=Math.hypot(dx,dy)||1;setFacing(m,dx,dy);
  if(mSpecial(sc,m,dx,dy,d)){}
  else if(m.st==='walk'){m.pose=null;if(d>40){move(m,dx/d*.9,dy/d*.9,sc);m.moving=true;m.anim++}else m.moving=false;if(--m.cd<=0){m.t=0;const r=Math.random();m.st=d<50?(r<.45?'claw':r<.7?'vitri':'roar'):r<.2?'vitri':r<.36?'leap':r<.48?'claw':r<.58?'storm':r<.72?'meteor':r<.86?'claws':'spikes';if(m.st==='leap'){m.tx=P.x;m.ty=P.y}if(m.st==='claw'){m.ax=dx/d;m.ay=dy/d}sfx.danger()}}
  else if(m.st==='vitri'){m.pose='raise';if(m.t===1){m.spots=[];const n=4+(m.hp<MK_MAX*.25?2:0);for(let i=0;i<n;i++)m.spots.push([clamp(P.x+rnd(-70,70),80,sc.L.W-80),clamp(P.y+rnd(-50,50),90,sc.L.H-80)]);m.spots[0]=[P.x,P.y]}
   if(m.t===40){sfx.glass();for(const[x,y]of m.spots){sc.glass.push({x,y,r:22,t:0,life:480});burst(x,y,10,['#1e1e28','#5a5068','#ffd23a'],1.8,16,1);if(dist(P.x,P.y,x,y)<22)hurt(14,x,y)}m.spots=null}if(m.t>56){m.st='rec';m.t=0}}
  else if(m.st==='claw'){m.pose='guard';if(m.t===26){m.pose='atk2';sfx.heavy();const a=Math.atan2(dy,dx),ea=Math.atan2(m.ay,m.ax);if(d<70&&Math.abs(((a-ea+Math.PI*3)%(Math.PI*2))-Math.PI)<.7)hurt(26,m.x,m.y);m.clawT=10}if(m.t>40){m.st='rec';m.t=0}}
  else if(m.st==='leap'){if(m.t<36){m.pose='crouch'}else if(m.t<56){const k=(m.t-36)/20;m.x+=(m.tx-m.x)*.2;m.y+=(m.ty-m.y)*.2;m.z=Math.sin(k*Math.PI)*40;m.pose='dash'}else if(m.t===56){m.z=0;sfx.boom();shake(5,16);sc.rings.push({x:m.x,y:m.y,r:6,max:50,c:'#ffd23a'});burst(m.x,m.y,20,['#d8ccd2','#b8a8bc'],2.4,20,1);if(dist(P.x,P.y,m.x,m.y)<40)hurt(24,m.x,m.y);sc.glass.push({x:m.x,y:m.y,r:26,t:0,life:360})}else if(m.t>70){m.st='rec';m.t=0}}
  else if(m.st==='storm'){m.pose='raise';if(m.t>20&&m.t<110){const a=Math.atan2(m.y-P.y,m.x-P.x);move(P,Math.cos(a)*.9,Math.sin(a)*.9,sc);if(m.t%3===0)part({x:m.x+rnd(-60,60),y:m.y+rnd(-30,30),vx:rnd(-2,2),vy:rnd(-1,1),l:20,L:20,c:'#d8ccd2',s:1,g:0})}if(m.t===110){sfx.boom();sc.rings.push({x:m.x,y:m.y,r:6,max:40,c:'#ffd23a'});if(d<36)hurt(20,m.x,m.y)}if(m.t>124){m.st='rec';m.t=0}}
  else if(m.st==='rec'){m.pose=null;if(m.t>28){m.st='walk';m.cd=rnd(20,50)|0}}
  m.x=clamp(m.x,90,sc.L.W-90);m.y=clamp(m.y,100,sc.L.H-90)},
 async end(won){if(this.over||P.dead)return;obj('');const sc=this,m=sc.m;sc.over=1;G.cut=true;G.bossBar=null;
  if(won){m.pose='slump';sfx.boom();await narr('Malik cai de joelhos na areia vitrificada. A regeneração borbulha, lenta demais.');await say('malik','— Garoto... você tem o fedor do Dragão Dourado...','angry');await say('sora','— Agora! Apagão — corram para a fronteira!','angry')}
  else{await say('sora','— Agora! Apagão! Corram para a fronteira!','angry');sc.fogT=1;await narr('A névoa de Sora engole a duna. Malik perde a noção de distância, golpeando o ar.')}
  sc.fogT=1;await narr('Eles correm. Atrás deles, o rugido do Rei Dissidente rasga o vácuo das dunas.');G.prog.ae.dune=1;G.prog.ae.duneWin=won?1:0;saveCk('a3dune',{});await fadeTo(1,40);aeEnd2(won)},
 update(){const sc=this,m=sc.m;sc.t++;updPlayer(sc);updActors(sc);
  if(sc.recoil!=null){
   const t=RM?1:Math.min(1,(sc.t-sc.recoil)/22),k=ease(t);
   P.x=402-37*k;sc.so.x=478+37*k;
   P.y=sc.so.y=451+9*k;P.z=sc.so.z=Math.sin(t*Math.PI)*7;
   P.face=sc.so.face='s';P.flip=false;sc.so.flip=true;
   if(t===1)sc.recoil=null;
  }
  {const f=sc.focus||P;camFollow(sc,f.x,f.y-30,.1)}updRings(sc);for(const a of sc.arcs)a.t--;sc.arcs=sc.arcs.filter(a=>a.t>0);
  for(const s of sc.shots){s.t++;s.x+=s.vx;s.y+=s.vy;if(!s.dead&&!G.cut&&dist(s.x,s.y,P.x,P.y-14)<14){s.dead=1;hurt(18,s.x,s.y)}}sc.shots=sc.shots.filter(s=>!s.dead&&s.t<160);
  if(!G.cut&&!sc.over&&!P.dead){aeHeatUpd(sc,.9);if(!G.prog.c2bal)c2Balance(sc);passivaUpd(sc);mFxUpd(sc);
   if(G.cut||P.dead)return;
   sc.mAI();if(G.cut||P.dead)return;
   const escape=sc.surv++>=DUNE_SURV;
   obj(escape?'Esquive para baixo para fugir':'Vença Malik · fuga em '+Math.ceil((DUNE_SURV-sc.surv)/60)+'s');
   if(escape&&inp.p('dash')&&P.dashT===9&&P.dvy>.7)return sc.end(false);
   if(--sc.ji.cd<=0&&m.hp>4&&m.st!=='leap'){sc.ji.cd=210;sc.arcs.push({x0:sc.ji.x,y0:sc.ji.y-22,x1:m.x,y1:m.y-20,t:8});sfx.static&&sfx.static();sc.hitM(4,false,true)}
   for(const g of sc.glass){g.t++;if(dist(P.x,P.y,g.x,g.y)<g.r&&g.t%40===0&&P.z<=0){hurt(5,g.x,g.y);addWord('VIDRO',P.x,P.y-50,'#cfd6e4')}}sc.glass=sc.glass.filter(g=>g.t<g.life);
   if(dist(sc.ji.x,sc.ji.y,P.x,P.y)>60&&!sc.ji.goal)walkTo(sc.ji,P.x+rnd(-40,40),P.y+rnd(10,30),1.3);if(dist(sc.so.x,sc.so.y,P.x,P.y)>80&&!sc.so.goal)walkTo(sc.so,P.x+rnd(-50,50),P.y+rnd(20,40),1.2)}},
 draw(){const sc=this,m=sc.m;hDraw(sc,'rgba(60,20,10,.06)',{floor(){aePrints(sc);mFxDraw(sc);for(const s of sc.shots)mShotDraw(s);for(const g of sc.glass){const k=Math.min(1,(g.born==null?g.t:sc.t-g.born)/10);ctx.fillStyle='rgba(10,6,14,.85)';ctx.beginPath();ctx.ellipse(g.x,g.y,g.r*k,g.r*.5*k,0,0,7);ctx.fill();ctx.strokeStyle='#5a5068';ctx.beginPath();for(let i=0;i<5;i++){ctx.moveTo(g.x,g.y);ctx.lineTo(g.x+Math.cos(i*1.3)*g.r*k,g.y+Math.sin(i*1.3)*g.r*.5*k)}ctx.stroke()}
    ART.fracture(m,sc.ji);
    if(m.spots)for(const[x,y]of m.spots){ctx.strokeStyle=`rgba(255,140,40,${.4+.4*Math.sin(G.t*.6)})`;ctx.beginPath();ctx.ellipse(x,y,22,11,0,0,7);ctx.stroke()}
    if(m.st==='leap'&&m.t<56){ctx.strokeStyle='#ff5a3a';ctx.beginPath();ctx.ellipse(m.tx,m.ty,40,20,0,0,7);ctx.stroke()}
    if(m.st==='claw'&&m.t<26){const a=Math.atan2(m.ay,m.ax);ctx.fillStyle=`rgba(255,70,50,${.15+.15*Math.sin(G.t*.7)})`;ctx.beginPath();ctx.moveTo(m.x,m.y);ctx.arc(m.x,m.y,70,a-.7,a+.7);ctx.fill()}
    drawRings(sc);for(const a of sc.arcs){ctx.strokeStyle=G.t&2?'#ff1428':'#13050d';ctx.beginPath();ctx.moveTo(a.x0,a.y0);for(let i=1;i<5;i++)ctx.lineTo(a.x0+(a.x1-a.x0)*i/5+rnd(-4,4),a.y0+(a.y1-a.y0)*i/5+rnd(-4,4));ctx.lineTo(a.x1,a.y1);ctx.stroke()}},
   top(){drawMalikExtra(m);drawPassiva(P);if(m.clawT>0){m.clawT--;ctx.strokeStyle='#ffd23a';ctx.lineWidth=2;const a=Math.atan2(m.ay,m.ax);for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(m.x,m.y-14,40+i*6,a-.6,a+.6);ctx.stroke()}ctx.lineWidth=1}}});
  viewBegin();if(sc.fogT){ctx.globalAlpha=.5;fogLayer(G.t*.4,VIEW.h*.2,1,VIEW.h*.8);ctx.globalAlpha=1}
  aeHeat(.9)}};
function aeEnd2(){const V=progView();G.hud=true;openMenu({title:'CAPÍTULO 3 · CONTINUA',sub:'O VEREDITO FINAL ESTAVA APENAS COMEÇANDO',stats:[['NÍVEL',V.lv],['ESCARAVELHOS',talisN()+' / 6'],['MOEDAS',coins()],['QUEDAS',(G.stats&&G.stats.deaths)||0]],
 items:[{t:'REJOGAR A DUNA',fn:()=>{closeMenu();go('a3dune',{})}},{t:'TÍTULO',fn:()=>go('title')}]})}

/* o mapa da viagem agora segue para a rota */
SCN.a3map.run=async function(){await wait(40);await banner('RUMO A ASKADDIN',150,true);await wait(160);await fadeTo(1,30);go('a3route',{})};
for(const k of['a3route','a3ascent','a3zaman','a3estein','a3dune'])if(!CKS.includes(k))CKS.push(k);

/* inimigos travados por um aliado duelam com ele em vez de correr atrás do Hakkai */
{const _hu=humUpdate;humUpdate=function(sc){if(sc&&sc.en)for(const e of sc.en)if(!e.dead&&e.engaged>0){e.engaged--;if(e.st==='move'||e.st==='in'){e.st='guard';e.t=8}}_hu(sc)}}

/* a revelação da ilha: uma ilustração própria, depois a subida */
SCN.a3isle={enter(){const sc=this;sc.t=0;sc.mapW=0;G.hud=false;G.cut=true;MUS.state('malik',2);fadeTo(0,40);sc.run()},
 async run(){await wait(50);sfx.heart();await narr('Acima das nuvens, uma massa de rocha de proporções continentais, mantida no ar por propulsores azulados.');
  await say('hakkai','— Aquilo... é um reino inteiro?','shock');await narr('Torres negras e muralhas de aço brotam da pedra voadora. O Reino de Askaddin. A ilha de Malik.');
  await say('estein','— Bem-vindo ao domínio do Rei Dissidente. Prepare o fôlego: a subida vai ser o menor dos nossos problemas.','n');await fadeTo(1,30);G.hud=true;go('a3ascent',{})},
 update(){this.t++},
 draw(){const w=VIEW.w,h=VIEW.h,im=SCENERY.bake(C2ENV.a_isle,'a_isle');viewBegin();ctx.fillStyle='#140a26';ctx.fillRect(0,0,w,h);if(!im)return;const k=Math.max(w/im.width,h/im.height)*(1.06-Math.min(.06,this.t/4000)),iw=im.width*k,ih=im.height*k,py=Math.max(0,(ih-h))*(1-Math.min(1,this.t/400));
  ctx.drawImage(im,Math.round((w-iw)/2),Math.round(h-ih+py),Math.round(iw),Math.round(ih));STAGE.island((w-iw)/2,h-ih+py,iw,ih,this.t)}};
