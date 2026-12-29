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
// Estein usa os atributos fixos de combate, sem os multiplicadores de Hakkai.
{const _h=hurt;hurt=function(d,...r){if(P&&P.passiva)d*=.5;if(P&&P.id==='estein'&&P.guard&&!P.iframe&&!G.cut){if(G.scene&&G.scene.onBlock)G.scene.onBlock()}const ok=_h(d,...r);return ok}}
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
{const _ka=kUseAny;kUseAny=function(sc,id){if(P.id==='estein'||!skillReady(P))return;
 if(id==='passiva'){if(!G.prog.passiva)return;passivaOn();P.skillCd=15;return}
 if(!G.prog.kUnlock||!['lua','corte'].includes(id))return;
 if((P.buffT>0?P.buffT/4:P.ten)<(id==='lua'?15:20)){addWord('SEM TENSÃO',P.x,P.y-48,'#bbb');sfx.fizzle();return}
 const had=P.katana;if(!had){P.katana=true;katForm&&katForm()}P.kTemp=had&&!P.kTemp?0:70;_ka(sc,id)}}
{const _up=updPlayer;updPlayer=function(sc){_up(sc);
  if(P.kTemp>0&&--P.kTemp===0&&!P.katanaLock){P.katana=false;katBreak&&katBreak()}
  if(sc&&sc.noPulse&&!P.katana&&G.prog&&(G.prog.kUnlock||G.prog.passiva)&&!G.cut&&P.id!=='estein'&&inp.p('pulse')){inp.eat('pulse');kUseAny(sc,KSK[G.prog.kSel||0].id)}}}
addEventListener('DOMContentLoaded',()=>{const r=SCN.c2reactor;if(r&&r.kUse){const _k=r.kUse;r.kUse=function(id){if(id==='passiva'){addWord('AINDA NÃO',P.x,P.y-50,'#cfd6e4');return}return _k.call(this,id)}}});
/* sem despertar por "segurar" depois que a lâmina foi liberada; nunca no Estein */
{const _cb=c2Balance;c2Balance=function(sc){if(sc.balanceTick===G.t)return;sc.balanceTick=G.t;if(P.id==='estein')return;if(G.prog&&G.prog.kUnlock&&P.buffT<=0){if(P.balT>0){P.balT=0;sc.speedMul=1}return}return _cb(sc)}}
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
function drawMontante(a,swing){const x=Math.round(a.x),y=Math.round(a.y-(a.z||0));const fx=a.fx!=null?a.fx:(a.flip?-1:1),fy=a.fy||0,base=Math.atan2(fy,fx);if(a.exitJump||a.hidden||a.lie)return;const grip=handPoint(a);let ang,px=grip.x,py=grip.y;
 if(swing){
  const u=clamp((14-(a===P?P.atkT:a.swing||0))/10,0,1),dir=(a.flip?-1:1)*(a.combo===2?-1:1);
  ang=base+dir*(u-.5)*2.6;
  if(u>0&&u<1){
   ctx.save();ctx.globalAlpha*=.65*Math.sin(Math.PI*u);
   ctx.strokeStyle='#fff4c4';ctx.lineWidth=2;ctx.beginPath();ctx.arc(px,py,35,ang-dir*Math.min(.93,u*2.6),ang,dir<0);ctx.stroke();ctx.restore()
  }
 }
 else{ang=a.flip?-2.3:-.85}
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
  await say('estein','— Corte dos Mil Mundos!','angry');MUS.sting();sfx.explode();flash('#ffffff',1);G.hitstop=6;sc.cut=1;M.split=1;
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
   sc.allies.forEach((a,i)=>{a.trailing=true;leaveParty(a);const tx=Math.min(L.W-40,sc.lead+[60,10,40,48,0][i]),ty=clamp(P.y+[-20,24,-34,34,6][i],95,L.H-80);if(!a.goal&&dist(a.x,a.y,tx,ty)>12)walkTo(a,tx,ty,1.6)});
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
  sc.stOK=sc.amb1=sc.amb2=0;sc.mk=null;sc.next=0;sc.mal=0;sc.wave=0;sc.queue=0;sc.killed=0;sc.fog=0;sc.fatigue=0;
  camSnap(sc,P.x,P.y-30);MUS.state(st>=1?'askaddin':'tension',1.5);fadeTo(0,14);G.cut=false;
  if(st===0){obj('Avance pelas ruas de Al-Zaman');sc.arrive()}else{obj('Defenda a praça');sc.battle(true)}},
 onDeath(){const sc=this;deathMenu(sc,()=>go('a3zaman',{stage:sc.stage,retry:true,at:sc.stage>=1?[550,600]:null}))},
 targets(){const sc=this,L=humTargets(sc);
  if(sc.wave===2)for(const t of L){
   if(t.owner?.k!=='falange')continue;
   const hit=t.hit;t.hit=(n,h)=>{
    const e=t.owner;
    if(h&&!e.cracked){
     e.cracked=true;sc.mistLinks++;sc.fog=Math.min(670,sc.fog+135);
     sc.arcs.push({x0:sc.so.x,y0:sc.so.y-15,x1:e.x,y1:e.y-20,t:14,c:'#96ffde'});
     addWord('APAGÃO +',e.x,e.y-44,'#96ffde')
    }
    hit(n*(e.cracked?1.32:1),h)
   }
  }
  if(sc.mk&&sc.mk.hitOK)L.push({x:sc.mk.x,y:sc.mk.y-20,r:12,hit:()=>{}});return L},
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
  sc.stage=1;sc.battle(false)},
 async battle(retry){
  const sc=this;G.cut=true;
  for(const [a,x,y] of [[sc.es,550,560],[sc.so,515,580],[sc.ti,605,590],[sc.su,490,600],[sc.ji,590,565]]){
   a.exitJump=null;a.goal=null;
   if(retry){a.x=x;a.y=y}
   walkTo(a,x,y,1.4)
  }
  await wait(30);MUS.state('askaddin',.5);
  if(sc.stage!==2)await say('estein','— Retalhem!','angry');
  sc.deploy(sc.stage===2?2:1)
 },
 deploy(stage){
  const second=stage===2;
  this.stage=this.wave=stage;this.next=this.waveT=this.nextStrike=0;
  this.queue=second?16:12;this.maxAlive=second?6:5;this.fatigue=second?.4:0;
  this.fog=second?540:0;this.order=0;this.mistLinks=0;
  obj(second?'Quebre a falange · golpes pesados prolongam o Apagão':'Proteja a praça');
  bossCard(second?'APAGÃO':'PRAÇA DE ASKADDIN',second?'QUEBRE A FALANGE':'SOLDADOS DE MALIK');
  G.cut=false;saveCk('a3zaman',{stage})
 },
 spawnOne(){
  const second=this.wave===2,i=this.order++;
  const types=second?['falange','falange','carrasco','soldado']:['soldado','soldado','carrasco','soldado'];
  const path=second?[4,5,3,5,4,3]:[4,5,4,3];
  const [x,y]=ZA_SP[path[i%path.length]];
  const e=humSpawn(this,types[i%4],x+(i%3-1)*17,y+((i*13)%23)-11);
  e.max=e.hp;this.queue--
 },
 allyAI(){const sc=this,live=sc.en.filter(e=>!e.dead&&!(e.z>0));const slow=1+sc.fatigue;
  for(const a of sc.allies){if(a.leap)continue;a.cd=(a.cd||0)-1;if(a.atkT>0&&--a.atkT===0)a.pose=null;
   if(a===sc.so&&a.cd<=0&&P.hp<P.hpMax*.6){a.cd=(240*slow)|0;P.hp=Math.min(P.hpMax,P.hp+8);addWord('+8',P.x,P.y-50,'#6aff8a');burst(P.x,P.y-20,10,['#6aff8a','#ffffff'],1.4,16,1);sc.arcs.push({x0:a.x,y0:a.y-22,x1:P.x,y1:P.y-20,t:6,c:'#6aff8a'});continue}
   let t=a.tg;if(!t||t.dead||dist(t.x,t.y,P.x,P.y)>170||G.t%90===0){t=null;let bd=1e9;for(const e of live){const d=dist(e.x,e.y,a.x,a.y)*.5+dist(e.x,e.y,P.x,P.y)*1.5;if(d<bd){bd=d;t=e}}a.tg=t}
   if(t&&dist(a.x,a.y,P.x,P.y)>200){const dx=P.x-a.x,dy=P.y-a.y,l=Math.hypot(dx,dy);move(a,dx/l*2,dy/l*2,sc);setFacing(a,dx,dy);a.moving=true;a.anim++;continue}
   if(!t){a.moving=false;if(dist(a.x,a.y,P.x,P.y)>70){const dx=P.x-a.x,dy=P.y-a.y,l=Math.hypot(dx,dy);move(a,dx/l*1.3,dy/l*1.3,sc);setFacing(a,dx,dy);a.moving=true;a.anim++}continue}
   const reach=a===sc.ji?130:a===sc.es?30:a===sc.so?24:18,dx=t.x-a.x,dy=t.y-a.y,d=Math.hypot(dx,dy)||1;setFacing(a,dx,dy);
   if(d>reach){const sp=(a===sc.ti||a===sc.su)?1.9:a===sc.es?1.25:1.4;if((a===sc.ti||a===sc.su)&&d<110&&a.cd<=0&&sc.waveT%19===0){leapTo(a,t.x-dx/d*14,t.y-dy/d*8,12,10);continue}{const ox=a.x,oy=a.y;move(a,dx/d*sp,dy/d*sp,sc);if(Math.hypot(a.x-ox,a.y-oy)<.3){const s2=(a.side||(a.side=Math.random()<.5?1:-1));move(a,-dy/d*sp*s2,dx/d*sp*s2,sc)}}a.moving=true;a.anim++;continue}
   a.moving=false;t.engaged=40;if(a.cd>0)continue;
   if(a===sc.es){a.cd=(66*slow)|0;a.swing=14;a.pose='atk3';a.atkT=12;sfx.heavy();a.n=(a.n||0)+1;const big=a.n%4===0,R=big?62:38;sc.rings.push({x:a.x+dx/d*10,y:a.y,r:6,max:R,c:'#ffd07a'});for(const e of live)if(dist(e.x,e.y,a.x+dx/d*12,a.y+dy/d*8)<R)humHit(sc,e,big?7:5,true);if(big)shake(2,8);if(!sc.saidE){sc.saidE=1;addWord('RETALHEM!',a.x,a.y-50,'#ffd07a')}}
   else if(a===sc.ji){a.cd=(52*slow)|0;a.pose='fist';a.atkT=10;sfx.static&&sfx.static();sc.arcs.push({x0:a.x+4,y0:a.y-24,x1:t.x,y1:t.y-16,t:8});humHit(sc,t,4,true);a.n=(a.n||0)+1;if(a.n%4===0){let k=0;for(const e of live)if(e!==t&&dist(e.x,e.y,t.x,t.y)<70&&k<2){k++;sc.arcs.push({x0:t.x,y0:t.y-16,x1:e.x,y1:e.y-16,t:8});humHit(sc,e,3,true)}}if(!sc.saidJ){sc.saidJ=1;bark('jinichi','— Dez milhões de volts.',90)}}
   else if(a===sc.so){a.cd=(60*slow)|0;a.pose='atk1';a.atkT=10;sfx.swing();humHit(sc,t,2.5,false)}
   else{a.cd=(30*slow)|0;a.pose=(a.n=(a.n||0)+1)%2?'atk1':'atk2';a.atkT=9;sfx.swing();burst(t.x,t.y-18,5,['#cfd6e4','#ffffff'],1.4,10,1);humHit(sc,t,2.6,(a.n%3)===0)}}},
 update(){const sc=this,L=sc.L;sc.t++;stepLeaps(sc.actors.concat(sc.en));if(!sc.mal)updPlayer(sc);updActors(sc);updInts(sc);const f=sc.focus||P;camFollow(sc,f.x,f.y-30,.1);updRings(sc);
  for(const r of sc.arcs)r.t--;sc.arcs=sc.arcs.filter(r=>r.t>0);if(sc.bell>0)sc.bell--;
  if(!G.cut&&sc.stage>=1){c2Balance(sc);passivaUpd(sc)}
  humUpdate(sc);
  if(sc.stage===0&&!G.cut){for(const a of sc.allies)if(!a.goal)follow(sc,a,30+sc.allies.indexOf(a)*8);
   if(P.y<640&&!sc.amb1){sc.amb1=1;sc.ambush(1)}if(P.y<540&&!sc.amb2&&sc.en.every(e=>e.dead)){sc.amb2=1;sc.ambush(2)}
   if(!sc.stOK&&sc.amb2&&sc.en.every(e=>e.dead)&&dist(P.x,P.y,550,455)<110){sc.stOK=1;sc.statue()}else if(!sc.stOK&&sc.amb2&&sc.en.every(e=>e.dead))obj('A praça central — a estátua')}
  if(sc.wave&&!G.cut){const live=sc.en.filter(e=>!e.dead).length;sc.waveT++;
   if(sc.queue>0&&live<sc.maxAlive&&sc.t%24===0)sc.spawnOne();
   sc.allyAI();if(sc.fog>0)sc.fog--;
   for(const e of sc.en)if(!e.dead&&sc.fog>0&&e.cd>0&&G.t%2)e.cd++;   // Apagão: os soldados perdem o sentido de distância
   obj((sc.wave===1?'Defenda a praça':sc.fog?'Apagão '+Math.ceil(sc.fog/60)+' s · golpe pesado':'Rompa a falange')+' · '+(sc.queue+live));
   if(sc.queue<=0&&live===0&&!sc.next){sc.next=1;sc.wave===1?sc.wave2():sc.exhausted()}}
  if(sc.mk)sc.malikUpd()},
 async wave2(){const sc=this;G.cut=true;sfx.boom();shake(2,30);await narr('O sino badala de novo, mais forte. Das avenidas, uma falange fecha todas as saídas.');await say('jinichi','— Eles não param...','fear');
  sc.fog=900;sfx.fizzle();await say('sora','— Apagão.','cold');await narr('Uma névoa acinzentada engole a praça. Não esconde a visão: rouba o instinto.');
  sc.deploy(2)},
 async exhausted(){const sc=this;G.cut=true;sc.wave=0;MUS.hush(1500,false);await wait(30);
  for(const a of sc.allies){a.goal=null;a.pose='slump'}P.pose='slump';await narr('O último soldado cai. Um a um, o vigor desaparece. Estein crava a espada no mármore e desaba sobre ela.');
  for(let i=0;i<3;i++){sfx.clang();addWord('CLAP',550+rnd(-20,20),200,'#ffd23a');await wait(30)}
  const m=mk('malik',550,170,{face:'d'});sc.mk=m;sc.actors.push(m);sc.focus=m;await zoomTo(1.4,m.x,m.y-24,20,.4);await walkTo(m,550,370,.7);await zoomReset(14);sc.focus={x:550,y:(370+P.y)/2+22};MUS.state('malik',1);
  await say('malik','— Mal romperam a falange e já estão esgotados!','grin');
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
  const statue=sc.props[0],sx=P.x,sy=P.y;
  sc.focus={x:m.x,y:m.y+28};camSnap(sc,m.x,m.y);P.pose='dash';
  for(let i=1;i<=16;i++){
   const k=i/16;P.x=lerp(sx,m.x,k);P.y=lerp(sy,m.y+14,k);
   if(i===7&&statue){
    statue.hidden=true;sc.solids=sc.solids.filter(o=>o!==statue._sol);
    sfx.boom();shake(5,14);chunks(statue.px+statue.img.width/2,statue.y,22);
    burst(m.x,m.y+45,38,['#d4d4ec','#635278','#b475ff'],3,32,2)
   }
   if(i%2===0)ghost(P);await wait(1)
  }
  G.hitstop=6;sfx.explode();flash('#ffffff',.7);P.face='u';P.pose='atk3';shake(10,30,0,-1);MUS.sting();
  for(let i=0;i<30;i++){m.y-=4;m.pose='hurt';if(i%3===0)burst(m.x,m.y+10,8,['#cfd6e4','#8a8478'],1.6,14,1);await wait(1)}m.pose=null;chunks(m.x,m.y,10);
  G.prog.passiva=1;P.passStart=G.t;P.passiva=true;P.aura='v';G.prog.kSel=KSK.findIndex(k=>k.id==='passiva');P.ten=Math.max(P.ten,70);await say('jinichi','— Você finalmente conseguiu!','grin');
  await narr('Uma silhueta negra de bordas vermelhas, densa e constante, envolve o corpo dele como uma segunda pele. Sem chamas, sem desperdício. Tensão Passiva.');
  await narr('A batalha final finalmente havia começado.');toast('NOVA HABILIDADE: TENSÃO PASSIVA — barra de poderes (PODER liga/desliga)');P.pose=null;G.prog.ae.plaza=1;saveCk('a3estein',{});await fadeTo(1,30);go('a3estein',{})},
 malikUpd(){},
 draw(){const sc=this;hDraw(sc,'rgba(10,20,50,.18)',{floor(){drawRings(sc);for(const a of sc.arcs){ctx.strokeStyle=a.c||(G.t&2?'#bff4ff':'#7ad8ff');ctx.beginPath();ctx.moveTo(a.x0,a.y0);for(let i=1;i<5;i++)ctx.lineTo(a.x0+(a.x1-a.x0)*i/5+rnd(-4,4),a.y0+(a.y1-a.y0)*i/5+rnd(-4,4));ctx.lineTo(a.x1,a.y1);ctx.stroke()}
    if(sc.ring){const m=sc.mk,R=sc.ring,k=Math.max(0,1-R.t/R.T);ctx.strokeStyle='#ffffff';ctx.beginPath();ctx.ellipse(m.x,m.y-16,12,6,0,0,7);ctx.stroke();ctx.strokeStyle=k<.12?'#7aff9a':'#b45cff';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(m.x,m.y-16,12+k*80,6+k*40,0,0,7);ctx.stroke();ctx.lineWidth=1}},
   top(){if(!sc.es.exitJump)drawMontante(sc.es,sc.es.swing>0);if(sc.es.swing>0)sc.es.swing--;if(sc.mk)drawMalikExtra(sc.mk);drawPassiva(P);humTele(sc)}});
  viewBegin();if(sc.fog>0){ctx.globalAlpha=Math.min(.35,sc.fog/200);fogLayer(G.t*.3,VIEW.h*.3,1,VIEW.h*.6);ctx.globalAlpha=1}if(sc.bell>0){ctx.fillStyle=`rgba(255,255,255,${sc.bell/300})`;ctx.fillRect(0,0,VIEW.w,VIEW.h)}}};
{const _hh=humHit;humHit=function(sc,e,n,h){const was=e.dead;_hh(sc,e,n,h);if(!was&&G.scene===sc)passivaHit()}}

/* =====================================================================
   CAP. 11 · FASE 1 — ESTEIN, VONTADE DE ZEUS × MALIK
   ===================================================================== */
const MK_MAX=600;
SCN.a3estein={
 enter(a){const sc=this,L=C3LAY.alzaman;hBase(sc,L,'a_alzaman');sc.L=L;sc.combat=true;sc.noPulse=true;sc.t=0;sc.rings=[];sc.orbs=[];sc.shots=[];sc.ints=[];sc.spk=[];sc.roar=null;
  sc.props=[];sc.phaseEnd=0;sc.dis=null;sc.bolt=null;sc.hilt=0;sc.zeus=0;
  sc.hk={id:P.id==='estein'?(G.prog.c2outfit?'hakkai_belt':'hakkai'):P.id,ten:60};P.id='estein';P.passiva=P.katana=P.katanaLock=false;P.hpMax=320;P.hp=320;P.ten=60;P.speed=1.45;
  sc.outFill=C2ENV.a_roofpat;P.x=493;P.y=497;P.face='s';P.flip=false;const m=mk('malik',607,419,{face:'s',flip:true});sc.m=m;Object.assign(m,{hp:MK_MAX,max:MK_MAX,post:0,st:'intro',t:0,cd:60,hitT:0});
  sc.actors=[P,m];camSnap(sc,550,444);MUS.state('malik',1);obj('');fadeTo(0,20);G.cut=true;sc.intro()},
 onDeath(){const sc=this;deathMenu(sc,()=>go('a3estein',{retry:true}))},
 leave(){const h=this.hk;if(h){P.id=h.id;P.hpMax=hpBase();P.hp=P.hpMax;P.ten=h.ten}},
 async intro(){const sc=this,m=sc.m;sc.focus={x:550,y:474};await zoomTo(clamp(Math.min(VIEW.w/220,VIEW.h/215),1,1.22),550,444,20,.28);await narr('Askaddin geme sob o peso de dois deuses em colisão. O ar gélido vira um calor seco, eletrizado.');
  await say('estein','— Ressonância: Vontade de Zeus...','angry');sc.zeus=1;sfx.violet(1);flash('#ffe08a',.6);shake(4,30);
  await say('malik','— Um dragão de classe baixa acessando a Ressonância? Patético... e fascinante!','grin');await zoomReset(14);sc.focus={x:(P.x+m.x)/2,y:(P.y+m.y)/2};
  await say('estein','— Os garotos são o futuro. É meu dever garantir que o Mensageiro viva!','angry');
  bossCard('MALIK','O REI DISSIDENTE');G.bossBar=()=>({n:'MALIK · POSTURA '+Math.round(sc.m.post)+'%',hp:sc.m.hp,max:sc.m.max});G.hud=true;
  tutBox('ESTEIN · VONTADE DE ZEUS',[['ATAQUE','Golpes de montante. Pesado (segure) quebra a postura.'],['GUARDA','Escudo de plasma: bloqueia 60% e enche a POSTURA do Malik. No tempo certo, enche muito.'],['PULSO','Punho de Zeus: área enorme, gasta 25 de Tensão.'],['POSTURA 100%','Malik fica atordoado e leva dano dobrado.']]);
  sc.focus=null;sc.m.st='walk';G.cut=false},
 targets(){const sc=this,m=sc.m,L=[];if(m&&!sc.phaseEnd&&!G.cut&&m.st!=='vanish'&&m.st!=='intro'&&m.st!=='gone')L.push({owner:m,x:m.x,y:m.y-18,r:26,hit:(n,h)=>sc.hitM(n,h)});for(const s of sc.shots)L.push({owner:s,x:s.x,y:s.y,r:6,hit:()=>{s.dead=1;burst(s.x,s.y,8,['#b45cff','#ffffff'],1.6,12,1)}});return L},
 hitM(n,heavy){const sc=this,m=sc.m,mul=m.st==='broken'?2:1,d=Math.min(m.hp,Math.round(n*mul*10)/10);if(sc.phaseEnd||G.cut)return;m.hp-=d;m.hitT=6;addNum(d,m.x,m.y-40,mul>1?'#ffffff':'#ffe08a');burst(m.x,m.y-20,6,['#ffe08a','#ffffff'],1.6,12,1);P.ten=Math.min(100,P.ten+2);
  if(m.st!=='broken'){m.post=Math.min(100,m.post+(heavy?14:3));if(m.post>=100)sc.breakP()}if(m.hp<=MK_MAX*.5&&!sc.phaseEnd){sc.phaseEnd=1;G.bossBar=null;sc.morra()}},
 breakP(){const m=this.m;m.st='broken';m.t=0;m.post=100;sfx.heavy();shake(4,14);addWord('POSTURA QUEBRADA!',m.x,m.y-56,'#ffe08a');m.pose='slump'},
 onBlock(){const m=this.m;if(!m||m.st==='broken')return;const perfect=P.guardT!=null&&G.t-P.guardT<10;m.post=Math.min(100,m.post+(perfect?32:14));if(perfect){addWord('BLOQUEIO PERFEITO',P.x,P.y-56,'#bff4ff');m.st='stag';m.t=0;sfx.clang()}if(m.post>=100)this.breakP()},
 /* IA de Malik: diretos em sequência, joelhada, sumiço com gancho, pisão, esferas */
 mAI(){const sc=this,m=sc.m;if(G.cut||!m)return;m.t++;if(m.hitT>0)m.hitT--;const dx=P.x-m.x,dy=P.y-m.y,d=Math.hypot(dx,dy)||1,rage=m.hp<m.max*.7;
  if(m.st!=='broken'&&m.st!=='vanish')setFacing(m,dx,dy);if(m.st!=='broken'&&m.post>0&&m.t%3===0)m.post=Math.max(0,m.post-.25);
  const pick2=()=>{
   m.t=0;
   const later=G.name==='a3malik';
   const close=later?['knee','flurry','vanish','quake']:['flurry','knee','roar','claws'];
   const far=later?['claws','vanish','orbs','quake']:['orbs','meteor','spikes','vanish'];
   const plan=d<43?close:far;
   const pref=P.guard?'quake':P.chg>15?'vanish':plan[(m.turn||0)%plan.length];
   m.turn=(m.turn||0)+1;
   const next=[pref,...plan].find(id=>id!==m.last&&id!==m.prev);
   m.prev=m.last;m.st=m.last=next;m.n=0;if(m.st!=='vanish')sfx.danger()};
  if(mSpecial(sc,m,dx,dy,d)){}
  else if(m.st==='walk'){m.pose=null;if(d>34){move(m,dx/d*(rage?1.1:.85),dy/d*(rage?1.1:.85),sc);m.moving=true;m.anim++}else m.moving=false;if(--m.cd<=0)pick2()}
  else if(m.st==='flurry'){/* 3 diretos: linha de aviso, depois avanço */const T=rage?18:24;const ph=m.t%(T+10);if(ph===1){m.ax=dx/d;m.ay=dy/d}if(ph<T){m.pose='guard';m.tele={x0:m.x,y0:m.y,x1:m.x+m.ax*90,y1:m.y+m.ay*90}}
   else{m.tele=null;m.pose='atk1';move(m,m.ax*7,m.ay*7,sc);if(!m.hitP&&dist(m.x,m.y,P.x,P.y)<16){m.hitP=1;hurt(18,m.x,m.y)}if(ph===T+9){m.hitP=0;m.n++;if(m.n>=3){m.st='rec';m.t=0}}}}
  else if(m.st==='knee'){m.pose='guard';if(m.t===18){m.pose='atk3';sfx.swing();sc.rings.push({x:m.x,y:m.y,r:4,max:30,c:'#ffd23a'});if(d<30)hurt(22,m.x,m.y)}if(m.t>30){m.st='rec';m.t=0}}
  else if(m.st==='vanish'){if(m.t===1){burst(m.x,m.y-20,14,['#1e1e28','#ffd23a'],2,16,1);sfx.dash();m.hide=1;m.hidden=true}
   if(m.t===26){const s=Math.random()<.5?-1:1;m.tx=clamp(P.x+s*26,sc.bounds.x,sc.bounds.x+sc.bounds.w);m.ty=P.y;sfx.danger();m.mark=1}if(m.t===52){m.x=m.tx;m.y=m.ty;m.hidden=false;m.hide=0;m.mark=0;m.pose='atk2';sfx.swing();if(dist(m.x,m.y,P.x,P.y)<36)hurt(30,m.x,m.y)}if(m.t>66){m.st='rec';m.t=0}}
  else if(m.st==='quake'){m.pose='raise';if(m.t===30){sfx.boom();shake(4,16);m.qr=1}if(m.qr){m.qr+=3.2;if(!m.qhit&&Math.abs(dist(P.x,P.y,m.x,m.y)-m.qr)<8){m.qhit=1;hurt(16,m.x,m.y)}if(m.qr>150){m.qr=0;m.qhit=0;m.st='rec';m.t=0}}}
  else if(m.st==='orbs'){m.pose='fist';if(m.t===24){sfx.fire();const a=Math.atan2(dy,dx);for(let i=-2;i<=2;i++)sc.shots.push({x:m.x,y:m.y-20,vx:Math.cos(a+i*.22)*2.4,vy:Math.sin(a+i*.22)*2.4,t:0})}if(m.t>40){m.st='rec';m.t=0}}
  else if(m.st==='stag'){m.pose='hurt';if(m.t>24){m.st='walk';m.cd=20}}
  else if(m.st==='broken'){if(m.t>150){m.st='walk';m.post=0;m.cd=30;m.pose=null}}
  else if(m.st==='rec'){m.pose=null;if(m.t>(rage?20:32)){m.st='walk';m.cd=23+((m.turn||0)*7)%24}}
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
  sc.focus={x:(P.x+m.x)/2,y:(P.y+m.y)/2};sfx.explode();MUS.sting();G.hitstop=6;for(let i=0;i<12;i++){flash('#ffe08a',.13+.26*(1-i/12));sc.bolt={x0:P.x,y0:P.y-20,x1:m.x,y1:m.y-20};await wait(2)}
  await say('malik','— MALDITO!','angry');m.claw=1;shake(10,60,0,1);for(let i=0;i<30;i++){flash('#ffffff',.55*(1-i/30));await wait(1)}sc.bolt=null;m.claw=0;
  /* Malik é arremessado para longe */
  const a=Math.atan2(m.y-P.y,m.x-P.x),hp0=m.hp,hp1=Math.min(hp0,Math.round(MK_MAX*.18));sfx.boom();m.pose='hurt';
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
  await narr('O Rei Malik havia vencido.');MUS.unhush();G.bossBar=null;G.prog.ae.estein=1;G.prog.ae.malikHP=hp1;saveCk('a3dune',{});await fadeTo(1,40);sc.leave();go('a3dune',{})},
 update(){const sc=this,m=sc.m;sc.t++;if(!G.cut&&inp.p('guard'))P.guardT=G.t;updPlayer(sc);updActors(sc);if(sc.focus)camFollow(sc,sc.focus.x,sc.focus.y-30,.12);else camFollow(sc,P.x*.72+m.x*.28,P.y*.72+m.y*.28-30,.08);updRings(sc);
  if(!G.cut){P.ten=Math.min(100,P.ten+.05);
   if(inp.p('pulse')&&!sc.dis&&skillReady(P)){inp.eat('pulse');if(P.ten>=25){P.skillCd=32;P.ten-=25;const x=P.x+P.fx*30,y=P.y+P.fy*20;sc.rings.push({x,y,r:6,max:70,c:'#ffe08a'});sfx.boom();shake(4,12);burst(x,y-10,24,['#ffe08a','#7ad8ff','#ffffff'],2.6,22,2);if(dist(x,y,m.x,m.y)<70&&m.st!=='vanish'&&!m.hidden)sc.hitM(5*pwr(),true)}else addWord('TENSÃO BAIXA',P.x,P.y-50,'#cfd6e4')}
   sc.mAI();sc.disUpd()}
  for(const s of sc.shots){s.t++;s.x+=s.vx;s.y+=s.vy;if(!s.dead&&!G.cut&&dist(s.x,s.y,P.x,P.y-14)<(s.claw?14:9)){s.dead=1;hurt(s.claw?18:12,s.x,s.y)}}sc.shots=sc.shots.filter(s=>!s.dead&&s.t<160);if(!G.cut)mFxUpd(sc)},
 draw(){const sc=this,m=sc.m;hDraw(sc,'rgba(20,10,30,.25)',{floor(){drawRings(sc);mFxDraw(sc);if(m.tele){ctx.strokeStyle=`rgba(255,80,60,${.4+.3*Math.sin(G.t*.8)})`;ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(m.tele.x0,m.tele.y0);ctx.lineTo(m.tele.x1,m.tele.y1);ctx.stroke();ctx.lineWidth=1}
    if(m.mark){ctx.strokeStyle=G.t&4?'#ff3a3a':'#ffd23a';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(m.tx,m.ty,16,8,0,0,7);ctx.stroke();ctx.lineWidth=1}
    if(m.qr){ctx.strokeStyle='#ffd23a';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(m.x,m.y,m.qr,m.qr*.5,0,0,7);ctx.stroke();ctx.lineWidth=1}
    if(sc.dis&&sc.dis.win!=null){const k=Math.max(0,1-sc.dis.win/60);ctx.strokeStyle='#ffffff';ctx.beginPath();ctx.ellipse(m.x,m.y-16,14,7,0,0,7);ctx.stroke();ctx.strokeStyle=k<.14?'#7aff9a':'#ffe08a';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(m.x,m.y-16,14+k*90,7+k*45,0,0,7);ctx.stroke();ctx.lineWidth=1}
    if(sc.hilt){ctx.fillStyle='#8a90a0';ctx.fillRect(P.x-1,P.y-8,3,8);ctx.fillStyle='#e8b84a';ctx.fillRect(P.x-3,P.y-9,7,2)}},
   top(){if(!P.hidden&&P.id==='estein'){drawMontante(P,P.atkT>0);
     if(P.guard){ctx.strokeStyle='#7ad8ff';ctx.globalAlpha=.7;ctx.beginPath();ctx.ellipse(P.x+P.fx*10,P.y-18,10,18,0,0,7);ctx.stroke();ctx.globalAlpha=1}
     if(sc.dis){const x=Math.round(P.x-16),y=Math.round(P.y-58);ctx.fillStyle='#0a0616';ctx.fillRect(x-1,y-1,34,5);ctx.fillStyle='#ffe08a';ctx.fillRect(x,y,Math.round(32*sc.dis.g/100),3)}}
    drawMalikExtra(m);if(m.claw){ctx.fillStyle='#1e1e28';ctx.beginPath();ctx.moveTo(m.x,m.y-20);ctx.lineTo(m.x-50,m.y-70);ctx.lineTo(m.x-30,m.y-30);ctx.lineTo(m.x-60,m.y-40);ctx.lineTo(m.x-10,m.y-10);ctx.fill()}
    for(const s of sc.shots){if(mShotDraw(s))continue;ctx.fillStyle='#05030a';ctx.beginPath();ctx.arc(s.x,s.y,4,0,7);ctx.fill();ctx.globalCompositeOperation='lighter';glow(s.x,s.y,9,'#b45cff',.6);ctx.globalCompositeOperation='source-over'}
    if(sc.bolt){const b=sc.bolt;ctx.strokeStyle='#ffffff';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(b.x0,b.y0);for(let i=1;i<8;i++)ctx.lineTo(b.x0+(b.x1-b.x0)*i/8+rnd(-8,8),b.y0+(b.y1-b.y0)*i/8+rnd(-8,8));ctx.lineTo(b.x1,b.y1);ctx.stroke();ctx.lineWidth=1}}});
  viewBegin()}};

/* =====================================================================
   CAP. 11 · Rastro de vidro
   ===================================================================== */
SCN.a3dune={
 enter(a){const sc=this,L=C3LAY.dune;hBase(sc,L,'a_dune');sc.L=L;sc.combat=true;sc.noPulse=true;sc.t=0;sc.rings=[];sc.orbs=[];sc.malikImpact=sc.jinichiImpact=null;sc.ints=[];sc.props=[];sc.arcs=[];sc.surv=0;sc.fogT=0;sc.speedMul=1;sc.prints=[];
  P.iframe=P.dashCd=P.hurtT=P.combo=P.comboWin=0;P.guard=false;sc.recoil=null;sc.over=1;sc.shots=[];sc.spk=[];sc.roar=null;
  if(P.id==='estein')P.id=G.prog.c2outfit?'hakkai_belt':'hakkai';P.hpMax=hpBase();if(!a||!a.retry)P.hp=P.hpMax;P.ten=Math.max(P.ten,60);
  sc.outFill=C2ENV.a_mtn;P.x=402;P.y=451;P.face='u';P.flip=false;sc.ji=mk('jinichi',440,465,{face:'u'});sc.so=mk('sora',478,451,{face:'u'});const m=mk('malik_b',440,350,{face:'d',burnt:1});sc.m=m;sc.en=[];sc.knives=[];sc.spawn=0;sc.runTime=0;sc.duel=false;sc.finish=false;ROTAS.enter(sc,ROTAS.fuga);sc.refuge=!!a?.refuge;
  Object.assign(m,{hp:Math.round(MK_MAX*.18),max:MK_MAX,st:'intro',t:0,cd:60,hitT:0,hidden:true});sc.actors=[P,sc.ji,sc.so,m];sc.ji.cd=200;
  camSnap(sc,P.x,P.y-30);MUS.state('desert',1);obj('');fadeTo(0,20);G.cut=true;G.hud=true;if(sc.refuge){
   P.x=1590;P.y=980;P.hp=P.hpMax;sc.m.hidden=false;sc.m.st='duel';sc.ji.aura='red';
   sc.malikImpact={x:m.x,y:m.y};sc.jinichiImpact={x:sc.ji.x,y:sc.ji.y};
   sc.duel=true;sc.over=0;G.cut=false;sc.so.hidden=true;camSnap(sc,P.x,P.y);MUS.state('combat',.5)
  }else sc.intro(a&&a.retry)},
 onDeath(){deathMenu(this,()=>go('a3dune',{retry:true,refuge:this.refuge}))},
 async intro(retry){const sc=this,m=sc.m;
  if(!retry){await narr('A quilômetros dali, Jinichi, Hakkai e Sora correm rumo à fronteira de Magnólia.');sfx.boom();shake(4,40);await narr('O solo vibra. Um rugido seco, depois um silêncio que pesa mais que o calor. Eles já sabiam.');
   await talkSeq([['hakkai','— Por que deixamos ele lá?! Juntos, a gente podia vencer!','angry'],['jinichi','— Cala a boca! Você mal segura a Tensão Passiva e acha que encara um Soberano?!','angry'],['hakkai','— Mas você consegue, Jinichi! Por que deixou ele morrer sozinho?!','angry'],
    ['sora','— Hakkai... pare. O Estein não ficou lá para vencer. Ficou para que a gente tivesse um amanhã.','n']]);
   MUS.state('malik',.5);await say('malik','— Fez para salvá-los e, ainda assim, foi em vão, não é?!','grin')}
  sc.focus={x:m.x,y:m.y+10};await zoomTo(1.5,m.x,m.y-24,20,.5);m.hidden=false;burst(m.x,m.y-10,30,['#d8ccd2','#1e1e28','#ffd23a'],2.6,26,1);sfx.boom();
  sc.malikImpact={x:m.x,y:m.y};await wait(40);
  await narr('Malik surge no topo da duna. As queimaduras do golpe de Estein ainda fumegam no peito, mas a areia sob seus pés vira vidro negro.');
  await zoomReset(14);sc.focus={x:440,y:420};
  await say('jinichi','— Seu... MALDITO!','angry');sc.jinichiImpact={x:sc.ji.x,y:sc.ji.y};sc.ji.aura='red';sc.recoil=sc.t;sfx.explode();shake(6,30);burst(sc.ji.x,sc.ji.y-20,30,['#ff1329','#10060d','#86091c'],3,24,2);
  await narr('A Tensão de Jinichi explode e abre uma cratera na areia. A onda de choque empurra Sora e Hakkai para trás.');
  await narr('O Rei Dissidente dá um passo à frente, o sorriso de um predador que finalmente encurralou a presa.');await wait(30);
  sc.duel=true;m.st='duel';sc.focus={x:440,y:418};
  await say('jinichi','— Sora, leve o Hakkai! Eu seguro o Malik!','angry');
  await say('sora','— Hakkai, por aqui! Siga os marcos até a fronteira!');
  sc.focus=null;sc.over=0;G.cut=false;MUS.state('combat',.5);leaveParty(sc.so);
  obj('Fuja para leste · siga os marcos')},

 targets(){return G.cut||this.over?[]:humTargets(this)},
 duelStep(){
  const j=this.ji,m=this.m,t=this.runTime%104;
  const lunge=(at)=>Math.max(0,1-Math.abs(t-at)/18);
  j.y=449-58*lunge(23);m.y=360+57*lunge(75);
  j.x=440+10*Math.sin(this.runTime*.06);m.x=440-8*Math.sin(this.runTime*.06);
  j.pose=t<12?'crouch':t<32?'atk3':t<64?'fist':t<86?'guard':null;
  m.pose=t<32?'guard':t<57?null:t<72?'raise':t<86?'atk2':'crouch';
  if(t===23||t===75){
   const y=t===23?362:422;
   if(Math.abs(P.x-440)<VIEW.w*.6){sfx.heavy();shake(2,6);burst(440,y,18,['#ff133e','#170717','#ffcf75'],2,18,1)}
   this.rings.push({x:440,y,r:4,max:42,c:t===23?'#fd1737':'#ffc36c'})
  }
 },
 async caught(){
  const sc=this,m=sc.m;sc.finish=true;sc.over=1;sc.rings.length=0;G.cut=true;obj('');sc.duel=false;sc.m.st='caught';sc.en=[];sc.knives=[];
  sc.ji.hidden=true;sc.so.hidden=false;sc.so.exitJump=null;sc.so.x=P.x-27;sc.so.y=P.y+12;sc.so.face='s';sc.so.flip=false;
  P.atkT=P.dashT=0;P.face='s';P.flip=false;P.pose='slump';m.hidden=true;
  sc.focus={x:P.x+24,y:P.y+8};MUS.hush(800,false);
  await wait(28);await say('sora','— Estamos quase lá. Só mais um pouco, Hakkai...');
  m.x=P.x+68;m.y=P.y-5;m.hidden=false;m.pose='crouch';m.face='s';m.flip=true;
  sfx.boom();shake(5,20);burst(m.x,m.y,32,['#181322','#e2ae71','#ffe1a5'],3,22,2);
  MUS.unhush();MUS.state('malik',.5);await wait(27);P.pose=null;m.pose=null;
  await say('hakkai','— Malik?! Onde está o Jinichi?!','shock');
  await say('malik','— Vocês correram bastante.','grin');
  await narr('Entre Hakkai, Sora e a fronteira, o Rei Dissidente ergue a mão.');
  await fadeTo(1,22);go('a3malik',{})
 },
 update(){
  const sc=this;sc.t++;updPlayer(sc);updActors(sc);updRings(sc);
  if(sc.recoil!=null){
   const k=RM?1:ease(Math.min(1,(sc.t-sc.recoil)/22));
   P.x=402-37*k;sc.so.x=478+37*k;P.y=sc.so.y=451+9*k;P.z=sc.so.z=Math.sin(k*Math.PI)*7;
   if(k>=1)sc.recoil=null
  }
  const f=sc.focus||P;camFollow(sc,f.x+(G.cut?0:45),f.y-25,.12);
  if(sc.duel){sc.runTime++;sc.duelStep()}
  if(G.cut||P.dead||sc.over)return;
  aeHeatUpd(sc,.9);if(!G.prog.c2bal)c2Balance(sc);passivaUpd(sc);
  ROTAS.tick(sc);
  humUpdate(sc);if(P.dead||G.cut)return;
  const [x,y]=sc.trilha.nodes[sc.trilha.end];
  if(dist(P.x,P.y,x,y)<53)return sc.caught()
 },
 draw(){
  const sc=this;hDraw(sc,'rgba(60,20,10,.07)',{floor(){
   aePrints(sc);drawRings(sc);
   ROTAS.floor(sc);
   if(sc.malikImpact&&cam.x<sc.malikImpact.x+56)ART.fracture(sc.malikImpact,sc.jinichiImpact);
   for(let i=0;i<38;i++){
    const x=Math.floor(cam.x+VIEW.w-((i*97+G.t*(1.1+i%3))%(VIEW.w+36)));
    const y=Math.floor(cam.y+(i*41)%VIEW.h+Math.sin(G.t*.05+i)*4);
    ctx.fillStyle=i%2?'#fff1cb88':'#af573a58';ctx.fillRect(x,y,i%8+2,1)
   }
  },top(){if(!sc.m.hidden)drawMalikExtra(sc.m);drawPassiva(P);humTele(sc)}});
  aeHeat(.85);ROTAS.mini(sc)
 }};
function aeEnd2(){const V=progView();G.hud=true;openMenu({title:'CAPÍTULO 3 · CONTINUA',sub:'A BATALHA POR MAGNÓLIA',stats:[['NÍVEL',V.lv],['ESCARAVELHOS',talisN()+' / 6'],['MOEDAS',coins()],['QUEDAS',(G.stats&&G.stats.deaths)||0]],
 items:[{t:'LUTAR COM KAISER',fn:()=>Journey.repeat('a3kaiser')},{t:'REVER LÚCIOS',fn:()=>Journey.repeat('a3goldweek')},{t:'LUTAR COM MALIK',fn:()=>Journey.repeat('a3malik')},{t:'REVER O CONFRONTO',fn:()=>Journey.repeat('a3epitafio')},{t:'REJOGAR A DUNA',fn:()=>{closeMenu();Journey.repeat('a3dune')}},{t:'TÍTULO',fn:()=>go('title')}]})}

/* o mapa da viagem agora segue para a rota */
SCN.a3map.run=async function(){await wait(40);await banner('RUMO A ASKADDIN',150,true);await wait(160);await fadeTo(1,30);go('a3route',{})};
for(const k of['a3route','a3ascent','a3zaman','a3estein','a3dune','a3epitafio','a3goldweek'])if(!CKS.includes(k))CKS.push(k);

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

// A vitória abre uma brecha para Jinichi chegar. A fuga e o epílogo têm saves distintos.
SCN.a3malik={
 enter(){
  const sc=this;hBase(sc,C3LAY.dune,'a_dune');
  Object.assign(sc,{combat:true,noPulse:true,props:[],ints:[],orbs:[],rings:[],spk:[],shots:[],roar:null,
   speedMul:1,phaseEnd:false,bounds:{x:259,y:245,w:380,h:166}});
  Object.assign(P,{x:380,y:334,face:'s',flip:false,fx:1,fy:0,hp:hpBase(),hpMax:hpBase(),ten:60,passiva:false});
  const m=sc.m=mk('malik_b',529,334,{face:'s',flip:true,burnt:1,hp:aeState().malikHP||(aeState().estein?Math.round(MK_MAX*.18):MK_MAX),max:MK_MAX,blockade:840,st:'walk',cd:34,post:0,t:0,hitT:0});
  sc.actors=[P,m];G.hud=true;G.cut=false;G.fade=1;saveCk('a3malik',{});
  G.bossBar=()=>!sc.phaseEnd?{n:'MALIK · BLOQUEIO DA FRONTEIRA',hp:m.blockade,max:840}:null;
  camSnap(sc,450,310);fadeTo(0,20);MUS.state('malik',.35);obj('Rompa o bloqueio para Sora · ataque após a investida')
 },
 onDeath(){deathMenu(this,()=>go('a3malik',{}))},
 targets:SCN.a3estein.targets,
 hitM(n,heavy){
  const m=this.m;if(G.cut||m.hidden||this.phaseEnd||P.dead)return;
  const exposed=m.st==='rec'||m.st==='stag';
  const d=Math.min(m.blockade,65,Math.max(1,Math.round(n*(exposed?1.7:1))));
  m.blockade-=d;m.hitT=6;addNum(d,m.x,m.y-42,heavy?'#ffcf87':'#f3eaff');burst(m.x,m.y-18,5,['#ffd489','#bd88ef'],1.8,10,1);
  if(!m.blockade)this.win()
 },
 async win(){
  this.phaseEnd=true;this.combat=false;G.cut=true;G.bossBar=null;obj('');G.hitstop=5;
  this.m.pose='slump';this.m.tele=null;this.m.moving=false;P.atkT=P.dashT=0;
  this.shots=[];this.orbs=[];this.rings=[];this.spk=[];this.roar=null;
  shake(4,15);sfx.heavy();aeState().frontier=1;saveCk('a3epitafio',{});
  await wait(38);await fadeTo(1,18);go('a3epitafio',{})
 },
 update(){
  const m=this.m;this.t++;updPlayer(this);
  if(G.cut||P.dead)return;
  passivaUpd(this);updRings(this);
  SCN.a3estein.mAI.call(this);
  m.x=clamp(m.x,259,639);m.y=clamp(m.y,245,411);
  if(m.st==='walk'&&m.cd>32)m.cd=32;
  if(m.st==='rec'){m.tele=null;m.hitP=0}
  for(const s of this.shots){
   s.x+=s.vx;s.y+=s.vy;s.t++;
   if(!s.dead&&dist(s.x,s.y,P.x,P.y-14)<(s.claw?14:9)){s.dead=true;hurt(s.claw?18:12,s.x,s.y)}
  }
  this.shots=this.shots.filter(s=>!s.dead&&s.t<140);
  if(!P.dead)mFxUpd(this);
  camFollow(this,P.x+clamp((m.x-P.x)*.5,-VIEW.w*.27,VIEW.w*.27),P.y-26,.17)
 },
 draw(){
  const sc=this,m=sc.m;
  hDraw(sc,'rgba(63,17,35,.18)',{floor(){
   drawRings(sc);mFxDraw(sc);
   const b=sc.bounds;ctx.fillStyle='#63312f55';
   for(let i=0;i<b.w;i+=8)for(const y of [b.y,b.y+b.h])ctx.fillRect(b.x+i,y,4,1);
   for(let i=0;i<b.h;i+=8)for(const x of [b.x,b.x+b.w])ctx.fillRect(x,b.y+i,1,4);
   if(m.mark)ART.target(m.tx,m.ty,36,36,(m.t-26)/26,'#ff3d26');
   if(m.qr)STAGE.arc(m.x,m.y,m.qr,m.qr,'#ffd447',0,6.29,2);
   if(m.st==='knee'&&m.t<18)ART.target(m.x,m.y,30,30,m.t/18,'#e64320');
   if(m.tele){ctx.strokeStyle='#a02624';ctx.beginPath();ctx.moveTo(m.x,m.y);ctx.lineTo(m.tele.x1,m.tele.y1);ctx.stroke()}
  },top(){drawMalikExtra(m);for(const s of sc.shots)mShotDraw(s)}})
 }
};
