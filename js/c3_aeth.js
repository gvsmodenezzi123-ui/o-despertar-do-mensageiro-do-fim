/* =====================================================================
   c3_aeth.js — ARCO DE AETHERIA · parte 1
   Cap. 5: deserto em salas (Mar de Dunas → Desfiladeiro do Vento → Vila
   Esquecida → Vale dos Ossos → Portões de Magnólia), ciclo dia/noite,
   Tensão rarefeita (piso de 15% fora de combate), vazamento da Relíquia
   (aumenta o raio de caça dos predadores), sede de dia e frio à noite,
   fogueira, poços de save, caravana-loja e a missão dos escaravelhos.
   Cap. 6: Magnólia (feira, tenda de relíquias, guardas-dragão) e a sala
   do trono do Rei Kaiser (algemas por input), mapa da viagem.
   ===================================================================== */

/* ---------- elenco de Aetheria ---------- */
{const SK=RMP('#ffe2c4','#eebc94','#c88a62','#8a5634'),SKD=RMP('#e8b48a','#c08458','#8e5634','#56301a'),DRG=['#3a1400','#ff8a1a','#ffe070'];
 const hum=(b,o)=>Object.assign({},SPEC[b],{skin:SK,umb:false,out:'coat',cloth:RMP('#5a4a3a','#3a2e24','#261e18','#140f0b'),trim:PK('#e8b84a')},o);
 SPEC.kaiser=hum('ped1',{b:'t',hs:'lucios',eye:DRG,hair:RMP('#ff7a4a','#e03a1a','#a01a0a','#5a0a04'),top:RMP('#d83a3a','#a01e24','#6a1218','#3a080c'),shirt:RMP('#ffe08a','#e8b84a','#b8862a','#7a5a1a'),pants:RMP('#4a1a20','#2e1014','#1e0a0c','#0e0406'),cloth:RMP('#ffe08a','#e8b84a','#b8862a','#7a5a1a'),out:'tactical',ex:'grin'});
 SPEC.guardaD=hum('ped1',{b:'t',eye:DRG,hair:RMP('#3a2a24','#241a16','#160f0c','#0a0606'),top:RMP('#e8ecf4','#b8bcc8','#868a98','#4a4c58'),shirt:RMP('#ffe08a','#e8b84a','#b8862a','#7a5a1a'),pants:RMP('#9a9eac','#6e7280','#4a4c58','#24262e'),cloth:RMP('#ffe08a','#e8b84a','#b8862a','#7a5a1a'),out:'tactical',ex:'cold'});
 SPEC.mercador=hum('ped1',{skin:SKD,hair:RMP('#f0ece0','#d0c8b8','#a09884','#605848'),top:RMP('#e8a03a','#c07a1e','#8a5210','#4a2a06'),shirt:RMP('#f8f0dc','#e0d4b4','#b0a280','#6a604a'),pants:RMP('#f8f0dc','#e0d4b4','#b0a280','#6a604a')});
 SPEC.nomade=hum('ped3',{skin:SKD,hair:RMP('#e8e4f0','#c8c4d4','#9894a8','#585468'),top:RMP('#5a7ac8','#3a5aa0','#24386a','#121c38'),pants:RMP('#3a3a5a','#26263e','#18182a','#0c0c16')});
 SPEC.reliq=hum('ped1',{skin:SKD,hair:RMP('#2a1a12','#1a100a','#100804','#060302'),top:RMP('#6a3a8a','#4a2466','#301644','#180a22'),shirt:RMP('#ffe08a','#e8b84a','#b8862a','#7a5a1a')});
 SPEC.magc1=hum('ped0',{hair:RMP('#c8a060','#9a7238','#6a4a1c','#3a280c'),top:RMP('#3aa8a0','#22807a','#145854','#0a302e')});
 SPEC.magc2=hum('ped3',{skin:SKD,hair:RMP('#2a1a12','#1a100a','#100804','#060302'),top:RMP('#f0f0f4','#c8c8d0','#9a9aa4','#5a5a62')});
 SPEC.magc3=hum('ped1',{hair:RMP('#8a3a2a','#5a2016','#3a120c','#1c0806'),eye:DRG,top:RMP('#c8962a','#9a6e18','#6a4a0c','#3a2806')});
 addEventListener('DOMContentLoaded',()=>{Object.assign(NAMES,{kaiser:'REI KAISER',guardaD:'GUARDA-DRAGÃO',mercador:'RAZIM, O CARAVANEIRO',nomade:'ISHARA, A NÔMADE',reliq:'VENDEDOR DE RELÍQUIAS',magc1:'MERCADOR',magc2:'MERCADORA',magc3:'CIDADÃO'});Object.assign(NCOL,{kaiser:'#ff8a5a',guardaD:'#ffd090',mercador:'#ffd27a',nomade:'#9ab8ff',reliq:'#d6a8ff'})})}

/* ---------- itens e lojas do deserto ---------- */
Object.assign(ITEMS,{
 agua:{n:'Cantil d’Água',d:'Água de poço, morna e preciosa. Recupera 15 de HP e acaba com a sede.',hp:15,price:10,agua:1},
 tamara:{n:'Tâmaras de Ouro',d:'Doces como mel. Recupera 35 de HP.',hp:35,price:16},
 cuscuz:{n:'Cuscuz de Cordeiro',d:'Prato quente das caravanas. Recupera 60 de HP.',hp:60,price:28},
 incenso:{n:'Incenso de Âmbar',d:'Fumaça que acende o sangue. Por 45 s seus golpes causam +35% de dano.',hp:0,buff:'atk',bt:2700,price:42},
 oleo:{n:'Óleo de Escaravelho',d:'Endurece a pele. Por 45 s você recebe 40% menos dano.',hp:0,buff:'def',bt:2700,price:42}});
SHOPS.caravana={name:'CARAVANA DE RAZIM',who:'mercador',greet:'Água, comida e sorte. Só a sorte não está à venda.',stock:['agua','tamara','cuscuz','incenso','oleo','frag']};
SHOPS.bazar={name:'BAZAR DE MAGNÓLIA',who:'magc2',greet:'Bem-vindos, bem-vindos! Tudo aqui brilha, até o preço.',stock:['agua','tamara','cuscuz','incenso','oleo','cerveja']};
{const _bi=buildIcons;buildIcons=function(){_bi();
 mkIco('agua',10,14,(pb,M)=>{const m=M();m.ell(5,8.5,4.4,5);paint(pb,m,RMP('#e8d0a0','#b8905a','#7a5a30','#3a2a14'));const n=M();n.rect(3.5,1,3,3);fill(pb,n,PK('#5a3a20'));pb.set(4,7,PK('#bff4ff'));pb.set(5,8,PK('#7ad0ff'))});
 mkIco('tamara',13,12,(pb,M)=>{for(const[x,y]of[[3.5,7],[8,6],[6,3.6]]){const m=M();m.ell(x,y,3,2.2);paint(pb,m,RMP('#d88a3a','#a0521a','#6a300c','#341604'))}});
 mkIco('cuscuz',14,11,(pb,M)=>{const b=M();b.ell(7,7,6.4,3.6);paint(pb,b,RMP('#d8b88a','#a8865a','#7a5a34','#3a2a14'));const c=M();c.ell(7,5,5,2.4);paint(pb,c,RMP('#fff0b0','#f0d070','#c8a040','#806020'))});
 mkIco('incenso',10,14,(pb,M)=>{const m=M();m.rect(4,6,2,8);fill(pb,m,PK('#8a5a2a'));const s=M();s.ell(5,4,3,3);paint(pb,s,RMP('#fff0d0','#ffc870','#e8803a','#8a3a10'))});
 mkIco('oleo',10,14,(pb,M)=>{const m=M();m.ell(5,9,4,4.4);paint(pb,m,RMP('#bff4ff','#5ac8d8','#2a8098','#0e3a48'));const n=M();n.rect(4,2,2,4);fill(pb,n,PK('#e8b84a'))});
 mkIco('talis',12,14,(pb,M)=>{const m=M();m.ell(6,8,5,5.6);paint(pb,m,RMP('#fff6c0','#e8b84a','#a8761a','#5a3a06'));const g=M();g.ell(6,3,2,1.6);fill(pb,g,PK('#3aa8c8'));lineP(pb,6,4,6,13,PK('#7a5010'))})}}
{const _ue=useItem;useItem=function(k){const ok=_ue(k);if(ok&&ITEMS[k]&&ITEMS[k].agua&&G.prog.ae){G.prog.ae.sede=0;addWord('SEDE −',P.x,P.y-62,'#7ad0ff')}return ok}}

/* ---------- talismãs de escaravelho: +10 de HP máximo cada ---------- */
const TALIS=['t1','t2','t3','t4','t5','t6'];
function talisN(){const t=G.prog&&G.prog.talis;return t?TALIS.filter(k=>t[k]).length:0}
{const _hb=hpBase;hpBase=function(){return _hb()+10*talisN()+(G.prog&&G.prog.talisDone?20:0)}}
{const _st=stats;stats=function(){const s=_st();if(G.prog&&G.prog.ae)s.push(['ESCARAVELHOS',talisN()+' / 6']);return s}}

/* ---------- estado do clima e do dia ---------- */
const AE_DAY=7*3600;                                   // um dia inteiro de Aetheria = 7 min
function aeState(){const p=G.prog;if(!p.ae)p.ae={clk:.12,sede:0,camp:0,morning:0,arrive:0,mag:0};return p.ae}
function aeNight(){const c=aeState().clk;if(c<.5)return 0;if(c<.56)return(c-.5)/.06;if(c<.92)return 1;return 1-(c-.92)/.08}
function aePhase(){const n=aeNight(),c=aeState().clk;return n>.5?'NOITE':c>.9||c<.04?'AMANHECER':c>.46?'ENTARDECER':'DIA'}
let AEH=null;
function aeHud(sc){const on=!!(sc&&sc.aeRoom&&G.hud&&!G.cut&&!G.menu);
 if(!AEH){AEH=document.createElement('div');AEH.id='aeh';AEH.innerHTML='<span id="aeT"></span><span id="aeS"><i></i></span><span id="aeL">VAZAMENTO</span>';$('ui').appendChild(AEH)}
 AEH.hidden=!on;if(!on)return;const n=aeNight(),S=aeState();$('aeT').textContent=(n>.5?'☾ ':'☀ ')+aePhase()+(n>.5?' · FRIO':' · CALOR');
 const s=$('aeS');s.hidden=n>.5;s.firstChild.style.width=Math.round(S.sede*100)+'%';s.classList.toggle('hot',S.sede>.75);$('aeL').classList.toggle('on',!!sc.leak)}
{const st=document.createElement('style');st.textContent=`#aeh{position:absolute;right:calc(var(--sr,0px) + var(--s)*3);top:calc(var(--st,0px) + max(74px,calc(var(--s)*25)));display:flex;flex-direction:column;align-items:flex-end;gap:max(3px,calc(var(--s)*1));pointer-events:none;font:max(13px,calc(var(--s)*4.4))/1 VT323,monospace;color:#f4ecff;text-shadow:1px 1px 0 #000}
#aeh>span{background:rgba(10,6,22,.72);padding:max(2px,calc(var(--s)*.8)) max(6px,calc(var(--s)*2));clip-path:polygon(5% 0,100% 0,100% 100%,0 100%)}
#aeS{width:max(70px,calc(var(--s)*26));height:max(6px,calc(var(--s)*2));padding:0!important;position:relative;border:1px solid #6a5a8a}#aeS i{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(90deg,#ffd07a,#ff6a3a)}#aeS.hot i{animation:aeb .5s steps(2) infinite}
#aeh[hidden]{display:none}#aeL{opacity:.25;color:#d690ff}#aeL.on{opacity:1;animation:aeb .8s steps(2) infinite}@keyframes aeb{50%{filter:brightness(1.8)}}`;document.head.appendChild(st)}

/* ---------- predadores do deserto ---------- */
Object.assign(C2E,{escorp:{hp:24,r:13,dmg:11,xp:20},verme:{hp:30,r:11,dmg:15,xp:30}});
/* o nível não trava mais no 15 */
while(XPN.length<40){const n=XPN.length;XPN.push(XPN[n-1]+500+(n-15)*90)}
const MAG_LV=14;
function aeAggro(sc){return(sc.leak?230:140)*(aeNight()>.5?.8:1)}
function aeStep(sc,e,dx,dy,d,sp){const nx=e.x+dx/d*sp,ny=e.y+dy/d*sp;if(!blocked(nx,e.y,sc))e.x=nx;if(!blocked(e.x,ny,sc))e.y=ny}
function aeAi(sc,e){if(e.k!=='escorp'&&e.k!=='verme')return c2Ai(sc,e);const T=C2E[e.k];e.t++;if(e.hitT>0)e.hitT--;e.x+=e.vx;e.y+=e.vy;e.vx*=.78;e.vy*=.78;if(e.stun>0){e.stun--;return}
 const dx=P.x-e.x,dy=P.y-e.y,d=Math.hypot(dx,dy)||1,R=aeAggro(sc);if(d<R&&!G.cut){if(!e.aw){e.aw=1;addWord('!',e.x,e.y-30,'#ff5a5a')}}else if(d>R*1.7)e.aw=0;if(e.aw)sc.anyAware=1;
 if(e.k==='escorp'){
  if(e.st==='idle'){if(!e.aw){if(e.t%90===0){e.tx=e.home[0]+rnd(-40,40);e.ty=e.home[1]+rnd(-30,30)}const wx=(e.tx||e.x)-e.x,wy=(e.ty||e.y)-e.y,wd=Math.hypot(wx,wy);if(wd>3){aeStep(sc,e,wx,wy,wd,.35);e.mv=1;e.face=wx<0?-1:1}else e.mv=0;return}
   e.face=dx<0?-1:1;const fl=Math.sin(e.t*.05+e.home[0])*.6;if(d>44)aeStep(sc,e,dx+dy*fl,dy-dx*fl,d,.85);else aeStep(sc,e,-dy,dx,d,.5);e.mv=1;
   if(--e.cd<=0&&d<64){e.st='raise';e.t=0;e.ax=dx/d;e.ay=dy/d;sfx.danger()}}
  else if(e.st==='raise'){e.mv=0;if(e.t>22){e.st='sting';e.t=0;sfx.dash()}}
  else if(e.st==='sting'){const sp=3.4;if(!blocked(e.x+e.ax*sp,e.y,sc))e.x+=e.ax*sp;if(!blocked(e.x,e.y+e.ay*sp,sc))e.y+=e.ay*sp;if(!e.bit&&dist(e.x+e.ax*12,e.y+e.ay*8,P.x,P.y)<e.r+9){e.bit=1;if(hurt(T.dmg,e.x,e.y)){P.poison=200;addWord('VENENO',P.x,P.y-50,'#9aff5a')}}if(e.t>9){e.st='rec';e.t=0;e.bit=0}}
  else if(e.st==='rec'){e.mv=0;if(e.t>30){e.st='idle';e.cd=rnd(40,90)|0}}}
 else{ /* verme da areia: viaja enterrado (invulnerável), marca o chão e irrompe; exposto fica vulnerável e cospe areia */
  if(e.st==='idle'){e.st='under';e.hide=true}
  if(e.st==='under'){e.hide=true;if(e.aw){aeStep(sc,e,dx,dy,d,1.05);if(e.t%4===0)part({x:e.x+rnd(-5,5),y:e.y,vx:rnd(-.4,.4),vy:-rnd(.3,.9),l:18,L:18,c:pick(['#d8ccd2','#b8a8bc','#ffffff']),s:1,g:.05});if(--e.cd<=0&&d<26){e.st='mark';e.t=0;e.tx=P.x;e.ty=P.y;sfx.danger();A.noise(.5,.06,300)}}else if(e.t%30===0)part({x:e.x,y:e.y,vx:0,vy:-.4,l:14,L:14,c:'#d8ccd2',s:1,g:0})}
  else if(e.st==='mark'){if(e.t%3===0)part({x:e.tx+rnd(-14,14),y:e.ty+rnd(-6,6),vx:0,vy:-rnd(.5,1.4),l:14,L:14,c:'#ece4e2',s:1,g:.06});if(e.t>34){e.st='erupt';e.t=0;e.x=e.tx;e.y=e.ty;e.hide=false;sfx.boom();shake(3,10,0,1);burst(e.x,e.y,18,['#ece4e2','#b8a8bc','#8e7c9e'],2.4,22,1);sc.rings.push({x:e.x,y:e.y,r:4,max:30,c:'#fff6dc'});if(dist(P.x,P.y,e.x,e.y)<26)hurt(T.dmg,e.x,e.y)}}
  else if(e.st==='erupt'){if(e.t>16){e.st='out';e.t=0}}
  else if(e.st==='out'){e.face=dx<0?-1:1;if(e.t===44&&!G.cut){sfx.fire();const a=Math.atan2(dy+4,dx);for(const o of[-.22,0,.22])sc.ep.push(epNew(e.x,e.y-22,Math.cos(a+o)*2.2,Math.sin(a+o)*2.2))}if(e.t>110){e.st='dive';e.t=0}}
  else if(e.st==='dive'){if(e.t===1)burst(e.x,e.y,10,['#d8ccd2','#b8a8bc'],1.4,16,1);if(e.t>14){e.st='under';e.t=0;e.cd=rnd(70,130)|0;e.hide=true}}}
 if(sc.bounds){const b=sc.bounds;e.x=clamp(e.x,b.x,b.x+b.w);e.y=clamp(e.y,b.y,b.y+b.h)}}
{const _d=c2DrawE;c2DrawE=function(e){if(e.k==='escorp')return aeDrawScorp(e);if(e.k==='verme')return aeDrawWorm(e);return _d(e)}}
function aeShadow(x,y,rx,ry){ctx.fillStyle='rgba(40,20,60,.28)';ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,7);ctx.fill()}
function aeFlash(e,img,x,y,fl){ctx.save();ctx.translate(Math.round(x),Math.round(y));if(fl)ctx.scale(-1,1);ctx.drawImage(e.hitT>0&&e.hitT%2?silhouette(img,'#ffffff'):img,-img.width/2,-img.height);ctx.restore()}
function aeDrawScorp(e){const im=C2ENV[(e.mv&&(e.t>>3)&1)?'a_scorp1':'a_scorp0'];if(!im)return;aeShadow(e.x,e.y,13,4);const lift=e.st==='raise'?-1:0,lunge=e.st==='sting'?e.face*3:0;aeFlash(e,im,e.x+lunge,e.y+1+lift,e.face>0);
 if(e.st==='raise'){const tx=e.x-e.face*6,ty=e.y-24-Math.sin(e.t*.4)*2;ctx.globalCompositeOperation='lighter';glow(tx,ty,8,'#ff3a3a',.6+.3*Math.sin(e.t*.8));ctx.globalCompositeOperation='source-over'}}
function aeDrawWorm(e){if(e.st==='under'||e.st==='mark'){if(e.st==='mark'){ctx.strokeStyle=`rgba(255,90,70,${.45+.35*Math.sin(e.t*.6)})`;ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(e.tx,e.ty,26,11,0,0,7);ctx.stroke();ctx.beginPath();ctx.ellipse(e.tx,e.ty,26*(e.t/34),11*(e.t/34),0,0,7);ctx.stroke()}
  else{ctx.fillStyle='rgba(120,100,140,.35)';ctx.beginPath();ctx.ellipse(e.x,e.y,9,3.5,0,0,7);ctx.fill()}return}
 const k=e.st==='erupt'?Math.min(1,e.t/8):e.st==='dive'?1-e.t/14:1,im=C2ENV['a_worm'+((e.t>>3)%3)];if(!im)return;ctx.fillStyle='#8e7c9e';ctx.beginPath();ctx.ellipse(e.x,e.y,14,5,0,0,7);ctx.fill();
 ctx.save();ctx.beginPath();ctx.rect(e.x-30,e.y-64,60,64);ctx.clip();aeFlash(e,im,e.x,e.y+(1-k)*im.height,e.face>0);ctx.restore();
 if(e.st==='out'&&e.t>30&&e.t<44){ctx.globalCompositeOperation='lighter';glow(e.x+e.face*4,e.y-26,7,'#ffd07a',.7);ctx.globalCompositeOperation='source-over'}}

/* ---------- desenhos de cenário vivos ---------- */
function aeRift(x,y,t,k=1){ctx.save();ctx.globalCompositeOperation='lighter';glow(x,y-30,60*k,'#b45cff',.5);glow(x,y-30,34*k,'#5aff9a',.35);ctx.globalCompositeOperation='source-over';
 for(let i=0;i<14;i++){const a=i/14*6.28,r=(18+Math.sin(t*.13+i*2.1)*5)*k;ctx.fillStyle=i%2?'#b45cff':'#5aff9a';ctx.fillRect(Math.round(x+Math.cos(a)*r*.55),Math.round(y-30+Math.sin(a)*r),2,2)}
 ctx.fillStyle='#0a0414';ctx.beginPath();ctx.moveTo(x,y-58*k);ctx.lineTo(x+7*k,y-36*k);ctx.lineTo(x+3*k,y-26*k);ctx.lineTo(x+8*k,y-8*k);ctx.lineTo(x,y);ctx.lineTo(x-6*k,y-14*k);ctx.lineTo(x-3*k,y-30*k);ctx.lineTo(x-8*k,y-44*k);ctx.closePath();ctx.fill()}
function aeFire(x,y,t){ctx.globalCompositeOperation='lighter';glow(x,y-8,46,'#ff8a2a',.5+.08*Math.sin(t*.3));ctx.globalCompositeOperation='source-over';
 for(let i=0;i<6;i++){const f=Math.sin(t*.35+i*1.7)*2,h=10+((i*5)%6)+f;ctx.fillStyle=i%3===0?'#fff0a0':i%3===1?'#ffb03a':'#e8501a';ctx.beginPath();ctx.moveTo(x-7+i*2.6,y-2);ctx.lineTo(x-6+i*2.6+Math.sin(t*.2+i)*2,y-2-h);ctx.lineTo(x-4+i*2.6,y-2);ctx.fill()}
 if(t%5===0)part({x:x+rnd(-4,4),y:y-12,vx:rnd(-.2,.2),vy:-rnd(.6,1.2),l:30,L:30,c:pick(['#ffd07a','#ff8a2a']),s:1,g:0,add:1})}
function aeTalisDraw(x,y,t){const b=Math.sin(t*.08)*2,im=C2ENV.a_talis;ctx.globalCompositeOperation='lighter';glow(x,y-10+b,16,'#ffe08a',.5+.2*Math.sin(t*.15));ctx.globalCompositeOperation='source-over';if(im)ctx.drawImage(im,Math.round(x-im.width/2),Math.round(y-20+b));if((t>>3)%5===0){ctx.fillStyle='#fff';ctx.fillRect(x+4,y-20+b,1,1)}}
/* sombras de dragões passando bem alto (dia) e aurora (noite) */
function aeSkyOver(sc){const w=VIEW.w,h=VIEW.h,n=aeNight();
 if(n<.9){ctx.globalAlpha=(1-n)*.22;ctx.fillStyle='#2a1440';for(const s of sc.drag){s.x+=s.v;if(s.x>sc.mapW+200)s.x=-200;const x=s.x-cam.x,y=s.y-cam.y+Math.sin(G.t*.01+s.x*.01)*6;if(x<-120||x>w+120)continue;
  ctx.beginPath();ctx.ellipse(x,y,22*s.k,6*s.k,0,0,7);ctx.fill();const fl=Math.sin(G.t*.08+s.v)*8*s.k;ctx.beginPath();ctx.moveTo(x-4*s.k,y);ctx.lineTo(x-28*s.k,y-20*s.k-fl);ctx.lineTo(x-18*s.k,y-2);ctx.moveTo(x+4*s.k,y);ctx.lineTo(x-24*s.k,y+20*s.k+fl);ctx.lineTo(x-14*s.k,y+2);ctx.fill();ctx.fillRect(x+18*s.k,y-2*s.k,10*s.k,4*s.k)}ctx.globalAlpha=1}
 if(n>.05){ctx.globalCompositeOperation='lighter';for(let i=0;i<3;i++){const g=ctx.createLinearGradient(0,0,0,h*.5);const c=i===1?'180,90,255':'90,255,170';g.addColorStop(0,`rgba(${c},${.13*n})`);g.addColorStop(1,`rgba(${c},0)`);ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(0,0);
  for(let x=0;x<=w;x+=16)ctx.lineTo(x,h*(.18+.08*i)+Math.sin(x*.02+G.t*.01+i*2)*18);ctx.lineTo(w,0);ctx.fill()}ctx.globalCompositeOperation='source-over';
  ctx.fillStyle='#fff';for(let i=0;i<40;i++){const x=(i*97+((cam.x*.1)|0))%w,y=(i*53)%(h*.45);if((G.t+i*13)%90<70){ctx.globalAlpha=.5*n;ctx.fillRect(x,y,1,1)}}ctx.globalAlpha=1}
 if(n<.5){ctx.globalCompositeOperation='soft-light';ctx.fillStyle='rgba(255,200,240,.08)';ctx.fillRect(0,0,w,h);ctx.globalCompositeOperation='source-over'}}

/* ---------- o calor do dia: tremor do ar, sol estourado, poeira, pegadas, suor ---------- */
function aeHeat(k){if(k<=.02)return;const c=ctx.canvas,w=VIEW.w,h=VIEW.h,sx=c.width/w,sy=c.height/h,t=G.t,st=Math.max(1,Math.ceil(2*sy));
 ctx.save();ctx.setTransform(1,0,0,1,0,0);for(let y=Math.floor(c.height*.18);y<c.height-st;y+=st){const d=Math.round(Math.sin(y/sy*.085+t*.12)*k*1.4*sx);if(d)ctx.drawImage(c,0,y,c.width,st,d,y,c.width,st)}ctx.restore();
 ctx.globalCompositeOperation='soft-light';ctx.fillStyle=`rgba(255,120,40,${.22*k})`;ctx.fillRect(0,0,w,h);
 ctx.globalCompositeOperation='screen';let g=ctx.createRadialGradient(w*.08,-h*.25,10,w*.08,-h*.25,w*.95);g.addColorStop(0,`rgba(255,236,190,${.55*k})`);g.addColorStop(.45,`rgba(255,200,140,${.16*k})`);g.addColorStop(1,'rgba(255,180,120,0)');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
 g=ctx.createLinearGradient(0,h*.55,0,h);g.addColorStop(0,'rgba(255,220,180,0)');g.addColorStop(1,`rgba(255,210,170,${.1*k})`);ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
 ctx.globalCompositeOperation='multiply';g=ctx.createRadialGradient(w/2,h/2,h*.35,w/2,h/2,w*.75);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(1,`rgba(200,110,80,${.35*k})`);ctx.fillStyle=g;ctx.fillRect(0,0,w,h);ctx.globalCompositeOperation='source-over';
 for(let i=0;i<3;i++){const x=(w*.08+i*w*.12+Math.sin(t*.01)*4),y=(-h*.25+i*h*.2+h*.1);ctx.globalAlpha=.12*k;ctx.fillStyle='#fff2d0';ctx.beginPath();ctx.arc(x+i*20,y+h*.25+i*18,6+i*5,0,7);ctx.fill()}ctx.globalAlpha=1}
function aeHeatUpd(sc,k){if(k<=.05||G.cut)return;if(sc.t%3===0)part({x:cam.x-10+Math.random()*(VIEW.w+20),y:cam.y+Math.random()*VIEW.h,vx:1.4+Math.random(),vy:.12,l:46,L:46,c:pick(['#fff0dc','#f4cfb0','#ffffff']),s:1,g:0});
 if(P.moving&&sc.t%9===0){(sc.prints||(sc.prints=[])).push({x:P.x+((sc.t/9)%2?-2:2),y:P.y,t:0});if(sc.prints.length>70)sc.prints.shift()}
 const S=aeState();if(S.sede>.35&&sc.t%(S.sede>.7?14:34)===0)part({x:P.x+rnd(-5,5),y:P.y-rnd(26,34),vx:rnd(-.3,.3),vy:.6,l:20,L:20,c:'#bff4ff',s:1,g:.08})}
function aePrints(sc){if(!sc.prints)return;for(const p of sc.prints){p.t++;const a=Math.max(0,.45-p.t/1400);if(a<=0)continue;ctx.globalAlpha=a;ctx.fillStyle='#8e5866';ctx.fillRect(Math.round(p.x)-1,Math.round(p.y),2,1)}ctx.globalAlpha=1;sc.prints=sc.prints.filter(p=>p.t<620)}

/* ---------- a cena das salas do deserto ---------- */
SCN.a3room={aeRoom:true,
 enter(a){const sc=this,R=C3LAY.rooms[a.id];aeState();hBase(sc,{W:R.W,H:R.H},'a_'+a.id);sc.id=a.id;sc.R=R;sc.combat=true;sc.noPulse=true;sc.speedMul=1;
  if(!sc.en){sc.en=[];sc.ep=[]}keep(sc.en,NO,ENP);keep(sc.ep,NO,EPP);sc.rings=[];sc.drops=[];sc.leaving=0;sc.t=0;sc.jars={};
  sc.props=layProps(R.props);autoSolids(sc);sc.outFill=C2ENV.a_mtn;sc.prints=[];
  if(R.fire)sc.props.push(propObj(C2ENV.a_fire,R.fire[0]-20,R.fire[1]-12,{noSolid:true}));
  for(const k of['well'])if(R[k]){const[x,y]=R[k];sc.props.push(propObj(C2ENV.a_well,x-28,y-46));sc.solids.push({x:x-22,y:y-10,w:44,h:12})}
  /* predadores voltam a cada visita (pool), posições pela seed da sala + nº da visita */
  R.visit=(R.visit||0)+1;const rs=prng(R.W*31+R.H*7+R.visit*977);for(const[x,y,k]of R.spawns||[])c2Spawn(sc,k==='worm'?'verme':'escorp',x+rs()*30-15,y+rs()*20-10,rs);
  for(const e of sc.en){e.aw=0;if(e.k==='verme'){e.st='under';e.hide=true}}
  const at=a.at||(R.rift?[R.rift[0]+40,R.rift[1]+10]:[R.W/2,R.H/2]);P.x=at[0];P.y=at[1];P.face='s';
  sc.lu=mk('lucios',P.x-24,P.y-10,{face:'s'});sc.ji=mk('jinichi',P.x-20,P.y+14,{face:'s'});sc.actors=[P,sc.lu,sc.ji];sc.npcs=[];
  sc.drag=[{x:rnd(0,R.W),y:rnd(60,R.H-60),v:.9,k:1.3},{x:rnd(0,R.W),y:rnd(60,R.H-60),v:.6,k:.9},{x:rnd(0,R.W),y:rnd(60,R.H-60),v:1.2,k:1.7}];
  sc.ints=[];const S=aeState();
  if(R.shop){const m=mk('mercador',R.shop[0],R.shop[1],{face:'d'});sc.actors.push(m);sc.ints.push({x:m.x,y:m.y+8,r:28,label:'Caravana de Razim',fn:async()=>{if(!G.prog.talked.razim){talkOnce('razim');await say('mercador','— Viajantes vindos do nada, com cara de quem caiu do céu. Água primeiro, perguntas depois.','grin')}openShop('caravana')}})}
  if(R.nomad){const n=mk('nomade',R.nomad[0],R.nomad[1],{face:'d'});sc.actors.push(n);sc.ints.push({x:n.x,y:n.y+8,r:26,label:'Ishara, a nômade',fn:()=>sc.ishara()})}
  if(R.well)sc.ints.push({x:R.well[0],y:R.well[1]+10,r:30,label:'Poço antigo (salvar)',fn:async()=>{P.hp=P.hpMax;S.sede=0;sfx.ok();burst(P.x,P.y-20,16,['#7ad0ff','#ffffff'],1.8,22,1);saveCk('a3room',{id:sc.id,at:[R.well[0],R.well[1]+24]});await narr('S água do fundo é gelada. S garganta para de arder.');toast('Vida cheia · sede zerada · progresso salvo')}});
  if(R.fire)sc.ints.push({x:R.fire[0],y:R.fire[1]+6,r:30,label:'Fogueira',fn:()=>sc.campfire()});
  for(const p of R.props)if(p[0]==='a_jar0'){const id=p[1]+'_'+p[2];sc.ints.push({x:p[1]+8,y:p[2]+22,r:20,label:'Jarro de barro',fn:async()=>{if(sc.jars[id]){toast('Vazio.');return}sc.jars[id]=1;S.sede=Math.max(0,S.sede-.45);P.hp=Math.min(P.hpMax,P.hp+8);sfx.ok();addWord('ÁGUA',P.x,P.y-50,'#7ad0ff')}})}
  if(R.gate)sc.ints.push({x:R.gate[0],y:R.gate[1],r:40,label:'Portões de Magnólia',fn:()=>sc.toMagnolia()});
  camSnap(sc,P.x,P.y-30);G.cut=false;sc.music();A.loop&&A.loop('wind');obj(sc.objective());fadeTo(0,12);
  if(a.opening)return sc.opening();
  if(sc.id==='d3'&&!S.camp)sc.nightfall();
  else if(sc.id==='d5'&&S.camp&&!S.morning)sc.morning();
  else if(sc.id==='d2'&&!G.prog.seen.ae_d2)sc.caravanHello()},
 music(){MUS.state(aeNight()>.5?'desertNight':'desert',2)},
 objective(){const S=aeState(),n=talisN();if(!S.camp)return(this.id==='d3'?'Acampe na vila — fogueira':'Atravesse o deserto rumo ao brilho dourado — leste')+(G.prog.talisQ&&n<6?' · escaravelhos '+n+'/6':'');
  if(progView().lv<MAG_LV)return'Magnólia exige nível '+MAG_LV+' (você: '+progView().lv+') — cace no deserto';if(!S.morning)return'Siga para os Portões de Magnólia — leste';return'Entre em Magnólia'+(G.prog.talisQ&&n<6?' · escaravelhos '+n+'/6':'')},
 onDeath(){const sc=this;deathMenu(sc,()=>{const ck=G.ck;if(ck&&ck.name==='a3room')go('a3room',Object.assign({},ck.arg,{retry:true}));else go('a3room',{id:sc.id,retry:true})})},
 targets(){const sc=this,L=[];for(const e of sc.en)if(!e.dead&&!e.hide)L.push({x:e.x,y:e.y-10,r:e.r+3,hit:(n,h)=>c2Hit(sc,e,n,h)});
  for(const p of sc.ep)L.push({x:p.x,y:p.y,r:5,hit:()=>{p.dead=true;burst(p.x,p.y,6,['#ece4e2','#ffffff'],1.4,12,1)}});return L},
 /* ---- história ---- */
 async opening(){const sc=this,R=sc.R,[rx,ry]=R.rift,S=aeState();G.cut=true;G.hud=false;P.hidden=sc.lu.hidden=sc.ji.hidden=true;sc.rift=1;P.x=rx+30;P.y=ry+8;sc.lu.x=rx+12;sc.lu.y=ry-4;sc.ji.x=rx+20;sc.ji.y=ry+22;camSnap(sc,rx+60,ry-30);G.fade=1;await fadeTo(0,30);
  MUS.hush(1200,false);sfx.glass();shake(4,24,0,1);flash('#b45cff',.6);await wait(30);for(const a of[sc.lu,sc.ji,P]){a.hidden=false;burst(a.x,a.y-16,14,['#b45cff','#5aff9a','#ffffff'],2,20,1);sfx.thud(.8);await wait(12)}
  P.lie=true;await wait(30);P.lie=false;MUS.unhush();sc.music();sfx.hurt();S.arrive=1;
  await narr('O calor não vem só do sol. Brota da própria areia.');await zoomTo(1.6,P.x,P.y-20,18,.5);await say('hakkai','— Meus pulmões... tá queimando...','fear');await zoomReset(12);
  sc.focus={x:P.x+120,y:P.y-60};await wait(30);await narr('Dunas de areia branca. Um céu roxo. Lá no alto, dragões de escamas polidas cruzam o calor em silêncio.');sc.focus=null;
  await say('lucios','— Você é um idiota, Jinichi. Eu esperava os portões da cidade, não este cemitério de areia.','cold');
  await say('jinichi','— Os mantimentos de Tensão pra manter a fenda acabaram no meio do túnel. Um metro a mais e a gente virava poeira entre os planos.','angry');
  await say('hakkai','— S Tensão aqui é rala... é como respirar no topo de uma montanha.','n');
  await say('lucios','— Duas vezes menor que a da Nação Psicopomba. E a sua Relíquia vaza como um farol. Os predadores vão sentir.','cold');
  await say('hakkai','— Ir pro coração de Aetheria não é suicídio? Eles vão me sentir a quilômetros.','fear');
  await say('lucios','— Você está comigo. E eu sou o mais forte nesse local.','cold');
  sc.rift=0;sfx.fizzle();await wait(20);G.cut=false;G.hud=true;obj(sc.objective());
  tutBox('DESERTO DE AETHERIA',['☀ De dia a <b>sede</b> sobe — beba em poços, jarros ou cantis.','☾ À noite faz <b>frio</b> e a visão encurta.','S Tensão rarefeita cai até <b>15%</b> fora de combate.','Tensão alta = <b>VAZAMENTO</b>: predadores te sentem de longe.'])},
 async nightfall(){const sc=this,S=aeState();G.cut=true;await wait(20);for(let i=0;i<60;i++){S.clk=Math.max(S.clk,.5+i/59*.08);await wait(1)}S.clk=Math.max(S.clk,.6);sc.music();
  await narr('S noite cai de uma vez, como se alguém tivesse apagado o céu roxo.');await say('lucios','— Acampamos aqui. Nesta vila não sobrou ninguém para reclamar.','n');
  walkTo(sc.ji,sc.R.fire[0]-30,sc.R.fire[1]+16,1.2);await say('jinichi','— Finalmente... eu queimei o resto do combustível naquela fenda. Acordem-me no fim do mundo.','grin');sc.ji.lock=1;await wait(30);sc.ji.lie=true;
  walkTo(sc.lu,sc.R.fire[0]+40,sc.R.fire[1]-36,1.2);sc.lu.lock=1;G.cut=false;obj('Descanse perto da fogueira')},
 async campfire(){const sc=this,S=aeState();
  if(!S.camp){G.cut=true;await placeP(sc.R.fire[0]-6,sc.R.fire[1]+22,1.4);P.lie=true;await narr('Hakkai fecha os olhos. Procura o gatilho, o ponto de equilíbrio. S Relíquia rosna numa jaula de vidro.');await wait(30);P.lie=false;
   await placeP(sc.lu.x-14,sc.lu.y+6,1.2);P.face='u';sc.lu.face='u';sc.auro=1;await zoomTo(1.5,sc.lu.x-6,sc.lu.y-30,24,.5);await narr('No céu, véus verdes e púrpuras dançam entre as estrelas.');
   await say('hakkai','— Por que eu?','n');await say('lucios','— O quê?','n');
   await say('hakkai','— Eu não controlo meu fluxo, não entendo de planos... Se essa Relíquia é tão importante, por que não a arrancaram de mim de uma vez?','angry');
   sc.cig=1;sfx.fire();await wait(40);await say('lucios','— Você também tem uma vida, Hakkai. Momentos bons, momentos ruins. Cicatrizes e memórias que são suas.','n');
   await say('lucios','— Se eu arrancasse essa Relíquia de você, estaria admitindo que vidas são só combustível. E eu já vi combustível demais ser gasto por nada.','cold');
   await narr('S frieza dele não é falta de empatia. É uma armadura contra um mundo que trata gente como Julios tratava almas.');
   await zoomReset(14);await fadeTo(1,30);P.hp=P.hpMax;S.sede=0;S.clk=.93;S.camp=1;sc.cig=0;sc.auro=0;sc.ji.lie=false;sc.ji.lock=0;sc.lu.lock=0;sc.music();saveCk('a3room',{id:'d3',at:[sc.R.fire[0],sc.R.fire[1]+30]});
   await fadeTo(0,30);await narr('O sol de Aetheria não nasce: explode no horizonte e pinta o roxo de âmbar.');G.cut=false;obj(sc.objective());toast('Progresso salvo');return}
  const ch=await choose(['Descansar até o amanhecer','Só aquecer e salvar'],'S fogueira estala.');P.hp=Math.min(P.hpMax,P.hp+P.hpMax*.5);sfx.ok();
  if(ch===0){await fadeTo(1,20);S.clk=.93;S.sede=0;sc.music();await fadeTo(0,20)}
  saveCk('a3room',{id:sc.id,at:[P.x,P.y]});const L=[['lucios','— Durma. Eu vigio. Eu nunca durmo.'],['jinichi','— Se aparecer escorpião, é seu. Eu tô de folga.'],['lucios','— Respira devagar. S Tensão segue a respiração.'],['jinichi','— Esse deserto come gente devagar. Bebe água, garoto.']];const l=L[(G.t>>4)%L.length];bark(l[0],l[1],170);toast('Metade da vida recuperada · progresso salvo')},
 async morning(){const sc=this,S=aeState();G.cut=true;await wait(20);
  await say('jinichi','— O que você sentiu? Naquele momento no estaleiro.','n');await say('hakkai','— Hã? Do que você tá falando?','n');
  await say('jinichi','— Você manifestou o seu Traço da Alma. Pela primeira vez. O que sentiu quando aquela katana se formou?','n');
  await say('hakkai','— Minha mão queimava como lava... mas os braços não implodiram. Parecia que as engrenagens finalmente encaixaram. Como se alguém soprasse: "esse é o seu poder, use-o".','n');
  await narr('Uma Magia Única que nasce do instinto de sobrevivência. Jinichi não sabe se fica fascinado ou preocupado.');S.morning=1;G.cut=false;obj(sc.objective())},
 async caravanHello(){const sc=this;G.prog.seen.ae_d2=1;G.cut=true;await wait(10);sc.focus={x:sc.R.shop[0],y:sc.R.shop[1]};await wait(30);await say('jinichi','— Uma caravana! Água, finalmente.','grin');
  await say('lucios','— Compre o que precisar. E não fale da Relíquia.','cold');sc.focus=null;G.cut=false},
 async ishara(){const sc=this,pr=G.prog,n=talisN();
  if(!pr.talisQ){await say('nomade','— Essa sua energia... vaza como água de jarro rachado, menino. Os bichos da areia adoram isso.','n');
   await say('nomade','— Quando a Vila Esquecida caiu, seis escaravelhos de ouro se perderam nas dunas. Cada um guarda um sopro de vida.','n');
   await say('nomade','— Um no Mar de Dunas, um neste desfiladeiro, um na vila, dois no Vale dos Ossos e um diante dos portões. Encontre-os e o deserto te deixa viver um pouco mais.','n');
   pr.talisQ=1;toast('MISSÃO: Os Seis Escaravelhos');obj(sc.objective());return}
  if(pr.talisDone){await say('nomade','— Que o sol não te seque, menino.','n');return}
  if(n<6){await say('nomade','— '+n+' de seis. As dunas ainda escondem '+(6-n)+'. O vale guarda os dele só para quem cala os vermes.','n');return}
  await say('nomade','— Os seis... S vila agradece, mesmo morta. Leve a bênção do sol.','n');pr.talisDone=1;P.hpMax=hpBase();P.hp=P.hpMax;addCoins(150);sfx.ok();burst(P.x,P.y-20,24,['#ffe08a','#ffffff'],2.2,26,1);toast('Bênção do Sol: HP máximo +20 · +150 moedas');gainXP(80,P.x,P.y-40)},
 async toMagnolia(){const sc=this,S=aeState();if(!S.camp){bark('lucios','— Ainda não. Primeiro passamos a noite.',140);return}
  if(progView().lv<MAG_LV){G.cut=true;POST.gateKick&&POST.gateKick();shake(3,14,-1,0);sfx.thud(1);for(let i=0;i<14;i++){move(P,-3,0,sc);await wait(1)}if(!G.prog.seen.magGate){G.prog.seen.magGate=1;await say('lucios','— A barreira dos dragões sente a sua Tensão. Fraco assim, Magnólia nem abre o portão.','cold');await say('jinichi','— Volta pro deserto e caça. Os bichos voltam sempre que você retorna às salas.','n')}else bark('lucios','— Ainda fraco.',100);toast('NÍVEL '+MAG_LV+' PARA ENTRAR EM MAGNÓLIA · VOCÊ: NÍVEL '+progView().lv);G.cut=false;return}
  if(!S.morning)await sc.morning();G.cut=true;await say('lucios','— Chegamos.','cold');await narr('Depois da última crista de duna, uma civilização que desafia a lógica do deserto morto.');await fadeTo(1,30);go('a3mag',{arrive:true})},
 update(){const sc=this,R=sc.R,S=aeState();sc.t++;sc.anyAware=0;
  updPlayer(sc);updActors(sc);updInts(sc);const f=sc.focus||P;camFollow(sc,f.x,f.y-30,.1);
  if(!G.cut){follow(sc,sc.lu,44);follow(sc,sc.ji,30)}
  if(!G.cut){for(const e of sc.en)if(!e.dead)aeAi(sc,e);keep(sc.en,e=>!e.dead,ENP);c2Balance(sc);
   /* clima: relógio do dia, sede de dia, frio de noite, Tensão rarefeita */
   S.clk=(S.clk+1/AE_DAY)%1;const n=aeNight(),nm=n>.5?'desertNight':'desert';if(MUS.cur!==nm&&MUS.cur!=='askaddin')MUS.state(nm,3);
   const nearFire=R.fire&&dist(P.x,P.y,R.fire[0],R.fire[1])<70,nearWell=R.well&&dist(P.x,P.y,R.well[0],R.well[1])<50;
   if(n<.5&&!nearWell)S.sede=Math.min(1,S.sede+1/(150*60));if(nearWell)S.sede=Math.max(0,S.sede-.004);
   let sp=1;if(S.sede>=1){sp=.86;if(sc.t%50===0){P.hp=Math.max(1,P.hp-1);addWord('SEDE',P.x,P.y-46,'#ffb07a')}if(sc.t%900===0)bark('hakkai','— Água... preciso de água...',120)}
   if(n>.5&&!nearFire){sp*=.92;if(sc.t%6===0&&P.moving)part({x:P.x+P.fx*4,y:P.y-30,vx:P.fx*.3,vy:-.3,l:16,L:16,c:'#e8f0ff',s:1,g:0})}
   if(P.buffT<=0)sc.speedMul=sp;
   const floor=n>.5&&!nearFire?10:15;if(!sc.anyAware&&P.buffT<=0&&P.ten>floor)P.ten=Math.max(floor,P.ten-.03);
   sc.leak=P.ten>55||P.buffT>0;if(sc.leak&&sc.t%5===0)part({x:P.x+rnd(-8,8),y:P.y-rnd(6,34),vx:0,vy:-.6,l:20,L:20,c:pick(['#b45cff','#e5b8ff']),s:1,g:0,add:1});
   aeHeatUpd(sc,(1-n)*.85);
   if(P.poison>0){P.poison--;if(P.poison%40===0){P.hp=Math.max(1,P.hp-1);addWord('-1',P.x,P.y-44,'#9aff5a')}if(sc.t%4===0)part({x:P.x+rnd(-6,6),y:P.y-rnd(8,30),vx:0,vy:-.4,l:14,L:14,c:'#9aff5a',s:1,g:0})}
   if(sc.anyAware&&MUS.cur!=='askaddin'&&sc.en.filter(e=>e.aw&&!e.dead).length>=2)MUS.state('askaddin',1);else if(!sc.anyAware&&MUS.cur==='askaddin')sc.music()}
  for(const p of sc.ep){p.t++;p.x+=p.vx;p.y+=p.vy;if(p.t%3===0)spawnPt(p.x,p.y,0,0,10,10,'#ece4e2',1,0,0);if(!p.dead&&!G.cut&&dist(p.x,p.y,P.x,P.y-12)<8){if(hurt(8,p.x,p.y))p.dead=true}}keep(sc.ep,p=>!p.dead&&p.t<140,EPP);
  for(let i=sc.rings.length;i--;){const r=sc.rings[i];r.r+=2.4;if(r.r>r.max)sc.rings.splice(i,1)}
  for(const d of sc.drops){d.t++;if(!d.got&&d.t>20&&dist(d.x,d.y,P.x,P.y)<12){d.got=1;giveItem(d.k)}}sc.drops=sc.drops.filter(d=>!d.got);
  /* escaravelhos: o do vale só aparece com a sala limpa */
  if(!G.cut){const tl=G.prog.talis||(G.prog.talis={});for(const[x,y,k]of R.talis||[]){if(tl[k]||!sc.talisOn(k))continue;if(dist(P.x,P.y,x,y)<14){tl[k]=1;P.hpMax=hpBase();P.hp=Math.min(P.hpMax,P.hp+10);sfx.ok();A.tone&&A.tone(880,.12,'square',.05);burst(x,y-10,22,['#ffe08a','#fff6c0','#3aa8c8'],2,24,1);toast('Escaravelho de ouro '+talisN()+'/6 · HP máximo +10');gainXP(20,x,y-30);if(!G.prog.talisQ)bark('hakkai','— Um escaravelho de ouro...? Tá quente na mão.',140);obj(sc.objective())}}}
  if(!G.cut&&!sc.leaving){for(const ex of R.exits){const s=ex.side,hit=s==='e'?P.x>R.W-12&&P.y>ex.a&&P.y<ex.b:s==='w'?P.x<12&&P.y>ex.a&&P.y<ex.b:s==='n'?P.y<14&&P.x>ex.a&&P.x<ex.b:P.y>R.H-14&&P.x>ex.a&&P.x<ex.b;
    if(!hit)continue;if(sc.id==='d3'&&ex.to==='d5'&&!S.camp){move(P,-10,0,sc);bark('lucios','— S noite aqui mata. Acampamos primeiro.',120);break}
    sc.leaving=1;G.cut=true;(async()=>{await fadeTo(1,10);go('a3room',{id:ex.to,at:ex.at})})();break}}
  aeHud(sc)},
 talisOn(k){if(k==='t4'||k==='t5')return this.id!=='d4'||!this.en.some(e=>!e.dead&&e.k==='verme');return true},
 lights(sc){const n=aeNight(),R=sc.R,L=[{x:P.x,y:P.y-20,r:60+(1-n)*40,a:.5}];if(R.fire)L.push({x:R.fire[0],y:R.fire[1]-6,r:110,a:.95,c:'#ff9a3a',ca:.2*n});if(R.well)L.push({x:R.well[0],y:R.well[1]-10,r:46,a:.5,c:'#7ad0ff',ca:.1});
  if(sc.rift&&R.rift)L.push({x:R.rift[0],y:R.rift[1]-30,r:90,a:.9,c:'#b45cff',ca:.25});if(sc.cig)L.push({x:sc.lu.x+4,y:sc.lu.y-30,r:20,a:.6,c:'#ff8a3a',ca:.3});for(const[x,y,k]of R.talis||[])if(!(G.prog.talis||{})[k]&&sc.talisOn(k))L.push({x,y:y-10,r:30,a:.6,c:'#ffe08a',ca:.12});return L},
 draw(){const sc=this,R=sc.R,n=aeNight();sc.ji.aura=0;
  const amb=`rgba(${Math.round(60-50*n)},${Math.round(20-12*n)},${Math.round(10+32*n)},${(.03+.72*n).toFixed(3)})`;sc.outDark=n*.72;
  hDraw(sc,amb,{floor(){aePrints(sc);if(R.gate&&progView().lv<MAG_LV&&typeof POST!=='undefined'&&POST.gateAt){for(let yy=200;yy<370;yy+=3){ctx.globalAlpha=.3+.15*Math.sin(yy*.3-G.t*.2);ctx.fillStyle=(yy+G.t)%12<6?'#ffd25a':'#fff6c0';ctx.fillRect(808+Math.sin(yy*.15+G.t*.12)*3,yy,2,2)}ctx.globalAlpha=1;POST.gateAt(810,clamp(P.y,210,360)-14,.5)}if(sc.rift&&R.rift)aeRift(R.rift[0],R.rift[1],G.t);if(R.fire)aeFire(R.fire[0],R.fire[1],G.t);
    if(R.well){const[x,y]=R.well;for(let i=0;i<2;i++){const k=(G.t*.015+i/2)%1;ctx.strokeStyle=`rgba(150,230,255,${.4*(1-k)})`;ctx.beginPath();ctx.ellipse(x,y-16,4+k*10,1.5+k*3,0,0,7);ctx.stroke()}}
    for(const[x,y,k]of R.talis||[])if(!(G.prog.talis||{})[k]&&sc.talisOn(k))aeTalisDraw(x,y,G.t);
    for(const r of sc.rings){ctx.strokeStyle=r.c;ctx.globalAlpha=QAL-r.r/r.max;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(r.x,r.y,r.r,r.r*.5,0,0,7);ctx.stroke();ctx.globalAlpha=QAL;ctx.lineWidth=1}
    for(const d of sc.drops){const b=Math.sin(d.t*.15)*2;ctx.drawImage(ICOC(d.k),Math.round(d.x-6),Math.round(d.y-14+b))}
    for(const e of sc.en)if(!e.dead&&e.k==='escorp'&&e.st==='raise'){ctx.strokeStyle=`rgba(255,70,60,${.35+.3*Math.sin(e.t*.7)})`;ctx.beginPath();ctx.ellipse(e.x+e.ax*16,e.y+e.ay*10,16,8,0,0,7);ctx.stroke()}},
   top(){for(const p of sc.ep){ctx.fillStyle='#ece4e2';ctx.beginPath();ctx.arc(p.x,p.y,2.5,0,7);ctx.fill()}if(sc.cig){ctx.fillStyle=G.t&8?'#ffb03a':'#ff6a1a';ctx.fillRect(Math.round(sc.lu.x+5),Math.round(sc.lu.y-31),1,1);if(G.t%8===0)part({x:sc.lu.x+5,y:sc.lu.y-33,vx:rnd(-.1,.2),vy:-.35,l:50,L:50,c:'#cfc8d8',s:1,g:0})}}});
  viewBegin();aeSkyOver(sc);aeHeat((1-n)*.85);if(sc.auro){ctx.globalCompositeOperation='lighter';ctx.fillStyle='rgba(90,255,170,.06)';ctx.fillRect(0,0,VIEW.w,VIEW.h);ctx.globalCompositeOperation='source-over'}
  if(n<.4&&aeState().sede>.6){ctx.globalAlpha=(aeState().sede-.6)*.6;ctx.fillStyle='#ff7a3a';ctx.fillRect(0,0,VIEW.w,VIEW.h);ctx.globalAlpha=1}}};

/* ---------- tutorial em caixa (curto, sem rolagem) ---------- */
function tutBox(title,lines){openMenu({title,sub:'',text:lines.map(l=>({t:l[0],x:l[1]})),items:[{t:'ENTENDI',fn:()=>{closeMenu();G.paused=false}}]})}

/* ---------- MAGNÓLIA ---------- */
SCN.a3mag={
 enter(a){const sc=this,L=C3LAY.magnolia;hBase(sc,L,'a_magnolia');sc.L=L;sc.combat=false;sc.bounds={x:8,y:L.F+8,w:L.W-16,h:L.H-L.F-14};
  sc.props=layProps(L.props);autoSolids(sc);sc.ints=[];sc.outFill=C2ENV.a_magpat;
  P.x=a&&a.at?a.at[0]:70;P.y=a&&a.at?a.at[1]:L.gate[1];P.face='s';
  sc.lu=mk('lucios',P.x-10,P.y-18,{face:'s'});sc.ji=mk('jinichi',P.x-14,P.y+16,{face:'s'});sc.npcs=[];
  const npc=(id,x,y,lines,face='d')=>{const n=mk(id,x,y,{face});sc.npcs.push(n);sc.ints.push({x,y:y+8,r:24,label:NAMES[id]||'Conversar',fn:async()=>{const l=lines[(n.k=(n.k||0))%lines.length];n.k++;await say(id,l,'n');talkOnce('mag_'+id+x,4)}});return n};
  npc('magc1',236,300,['— Os trilhos maglev cortam o céu de ponta a ponta. Ninguém em Magnólia anda a pé se puder voar.','— Aqui tudo é dourado. Até as dívidas.']);
  npc('magc3',560,520,['— Dizem que Malik, o Rei Dissidente, morreu na última guerra. Mas as caravanas do leste somem do mesmo jeito...','— Olhou meus olhos, forasteiro? Sangue de dragão. Metade da cidade tem.']);
  npc('magc1',1000,300,['— O Rei Kaiser cobra imposto até do vento. Mas pelo menos ninguém aqui morre de sede.','— Transitores? Nem brinca com isso. Quem cruza planos traz desgraça.']);
  npc('magc2',328,462,['— Bem-vindos!']);sc.ints[sc.ints.length-1].label='Bazar de Magnólia';sc.ints[sc.ints.length-1].fn=()=>openShop('bazar');
  sc.ints.push({x:700,y:552,r:30,label:'Fonte de ouro (salvar)',fn:async()=>{P.hp=P.hpMax;sfx.ok();burst(P.x,P.y-20,16,['#7ae8f0','#ffffff'],1.8,22,1);saveCk('a3mag',{at:[700,570]});toast('Vida cheia · progresso salvo')}});
  const rl=L.relic;sc.rel=mk('reliq',rl[0],rl[1]+8,{face:'d'});sc.npcs.push(sc.rel);
  if(!G.prog.ae.mag)sc.ints.push({x:rl[0],y:rl[1]+18,r:30,label:'Tenda de relíquias',fn:()=>sc.relics()});
  else sc.ints.push({x:L.palace[0],y:L.palace[1],r:40,label:'Palácio',fn:()=>sc.toThrone()});
  sc.guards=[];sc.actors=[P,sc.lu,sc.ji].concat(sc.npcs);
  camSnap(sc,P.x,P.y-30);MUS.state('magnolia',2);obj(G.prog.ae.mag?'O palácio — leste':'Explore a feira de Magnólia');fadeTo(0,14);G.cut=false;
  if(a&&a.arrive&&!G.prog.seen.ae_mag)sc.arrive()},
 onDeath(){deathMenu(this,()=>go('a3mag',{retry:true}))},
 targets(){return[]},
 async arrive(){const sc=this;G.prog.seen.ae_mag=1;G.cut=true;sc.focus={x:400,y:120};await zoomTo(1.2,400,140,30,.3);await wait(40);
  await say('hakkai','— Pelos deuses... de longe parecia uma joia. De perto é um monstro de pedra e ouro.','shock');
  await say('lucios','— É a capital do monopólio. Magnólia não cresce para os lados, cresce para cima, pisando na cabeça de quem está embaixo.','cold');
  await say('lucios','— O que você vê aqui é só a casca.','cold');await zoomReset(16);sc.focus=null;
  await narr('Depois do caos de Belt, Magnólia parece um sonho lúcido. Incenso caro e metal aquecido.');G.cut=false;saveCk('a3mag',{at:[P.x,P.y]})},
 async relics(){const sc=this,L=sc.L,rl=L.relic;G.cut=true;await placeP(rl[0]-26,rl[1]+26,1.3);walkTo(sc.lu,rl[0]+4,rl[1]+22,1);await walkTo(sc.ji,rl[0]-44,rl[1]+40,1);sc.lu.face='u';
  await narr('Lúcios escolhe com frieza cirúrgica: dois Olhos de Dragão, que pulsam com a energia de rasgar a fenda demoníaca...');
  await narr('...e uma Calda Demoníaca, bússola orgânica para o plano inferior.');
  await say('reliq','— I-isso... são itens de trânsito. Vocês são... Transitores?','fear');G.prog.ae.olhos=1;
  MUS.state('tension',1);for(const n of sc.npcs)if(n!==sc.rel)n.face=n.x<P.x?'s':'s';await narr('O silêncio se espalha pelas barracas como uma praga.');
  sfx.step();await wait(20);const gp=[[rl[0]-80,rl[1]+10],[rl[0]+80,rl[1]+16],[rl[0]-60,rl[1]+80],[rl[0]+70,rl[1]+82]];
  for(const[x,y]of gp){const g=mk('guardaD',x<rl[0]?-20:L.W+20,y,{face:'s',flip:x>rl[0]});sc.guards.push(g);sc.actors.push(g);walkTo(g,x,y,2.2);sfx.step()}await wait(60);
  sc.focus=sc.guards[0];await zoomTo(2,sc.guards[0].x,sc.guards[0].y-28,16,.5);await narr('Armaduras prateadas com entalhes em ouro. Olhos alaranjados, verticais. Dragões em forma humana.');await zoomReset(12);sc.focus=null;
  sc.ji.pose='fist';sc.zap=1;sfx.static&&sfx.static();await wait(20);await say('lucios','— Deixe, Jinichi. Isso faz parte do plano...','cold');sc.zap=0;sc.ji.pose=null;
  G.prog.ae.mag=1;await fadeTo(1,30);go('a3throne',{})},
 async toThrone(){G.cut=true;await fadeTo(1,20);go('a3throne',{})},
 update(){const sc=this;sc.t++;updPlayer(sc);updActors(sc);updInts(sc);const f=sc.focus||P;camFollow(sc,f.x,f.y-30,.1);if(!G.cut){follow(sc,sc.lu,40);follow(sc,sc.ji,28)}
  for(const n of sc.npcs)if(!n.goal&&sc.t%200===((n.x|0)%200)&&!G.cut){n.face=pick(['d','s']);n.flip=Math.random()<.5}
  if(sc.zap&&sc.t%3===0)burst(sc.ji.x+6,sc.ji.y-22,3,['#7ad8ff','#ffffff'],1.2,8,1);aeHud(sc)},
 draw(){const sc=this;hDraw(sc,'rgba(40,20,10,.04)',{floor(){/* brilho do trilho maglev passando */const x=(G.t*6)%(sc.L.W+400)-200;ctx.globalCompositeOperation='lighter';glow(x,34,30,'#7ae8f0',.5);ctx.globalCompositeOperation='source-over'}});
  viewBegin();ctx.globalCompositeOperation='soft-light';ctx.fillStyle='rgba(255,210,120,.12)';ctx.fillRect(0,0,VIEW.w,VIEW.h);ctx.globalCompositeOperation='source-over'}};

/* ---------- SALA DO TRONO ---------- */
SCN.a3throne={
 enter(a){const sc=this,L=C3LAY.throne;hBase(sc,L,'a_throne');sc.L=L;sc.combat=false;sc.ints=[];sc.outFill='#140a06';
  sc.props=[propObj(C2ENV.a_thronechair,205,58,{base:140,noFade:true}),propObj(C2ENV.a_brazier,128,150,{noFade:true}),propObj(C2ENV.a_brazier,336,150,{noFade:true}),propObj(C2ENV.a_tbanner,60,118,{noFade:true}),propObj(C2ENV.a_tbanner,396,118,{noFade:true})];
  sc.k=mk('kaiser',240,150,{face:'d'});P.x=240;P.y=300;P.face='u';sc.lu=mk('lucios',212,304,{face:'u'});sc.ji=mk('jinichi',268,306,{face:'u'});
  sc.gs=[[150,270],[330,270],[160,200],[320,200],[196,332],[284,332]].map(([x,y])=>mk('guardaD',x,y,{face:x<240?'s':'s',flip:x>240}));
  sc.actors=[P,sc.k,sc.lu,sc.ji].concat(sc.gs);camSnap(sc,240,250);MUS.state('tension',1);obj('');G.cut=true;fadeTo(0,20);sc.run()},
 onDeath(){},targets(){return[]},
 async run(){const sc=this;await wait(30);await narr('Ouro nas paredes; a prata desenha a história de uma nação que se julga divina.');sc.focus={x:240,y:150};await zoomTo(1.5,240,110,24,.5);
  await narr('Sob um estofado vermelho-sangue, o homem que governa o topo do mundo. Cabelo e barba como brasas.');await zoomReset(14);sc.focus=null;
  await say('guardaD','— Ajoelhem-se diante do Rei Kaiser!','angry');P.pose=sc.lu.pose=sc.ji.pose='crouch';sfx.thud(.6);await wait(20);
  await say('lucios','— ...','cold');sfx.clang();burst(sc.lu.x,sc.lu.y-22,10,['#cfd6e4','#ffffff'],1.6,14,1);sc.lu.pose=null;await wait(10);sfx.clang();burst(sc.ji.x,sc.ji.y-22,10,['#cfd6e4','#ffffff'],1.6,14,1);sc.ji.pose=null;
  await narr('Com um estalo seco, as algemas de Lúcios se partem como vidro. Jinichi faz o mesmo. Agora é você.');
  await sc.cuffs();
  for(const g of sc.gs)walkTo(g,g.x+(240-g.x)*.15,g.y-6,1.5);sfx.step();await wait(10);await narr('Os guardas avançam. O Rei ergue uma mão e o salão silencia.');for(const g of sc.gs)g.goal=null;
  MUS.state('magnolia',2);
  await say('kaiser','— Eu já deveria saber que meras algemas de aço não os segurariam.','grin');
  await say('kaiser','— Lúcios, o desertor. Jinichi, o demônio de dois fluxos. E por fim... o portador da 3ª Relíquia, Shin Hakkai.','grin');
  await walkTo(sc.lu,240,230,.8);await say('lucios','— Qual o motivo desse show, Kaiser?','cold');
  await say('kaiser','— Precisava saber se trariam problema ao meu reino. Coisas de quem se importa com o povo. Você não entenderia.','n');
  await say('lucios','— Um rei de verdade uniria as nações. Não as dividiria num monopólio sujo pintado de tinta dourada.','cold');
  shake(1.5,20);await say('kaiser','— Hahahaha! Você não mudou nada! Mas é fato... Magnólia passa por dificuldades.','grin');
  await say('lucios','— E o que temos com isso? Só queremos nossos mantimentos.','cold');
  await say('kaiser','— Não duvido de você... meu honrado braço direito.','grin');
  await zoomTo(1.8,P.x,P.y-24,10,.5,'20,0,0');sfx.heart();await say('hakkai','— Braço... direito?!','shock');await zoomReset(10);
  await say('kaiser','— Malik. Aquele filho da puta construiu um império em cima do sangue dos meus civis. Fora Magnólia, o reino dele é a maior potência de Aetheria.','angry');
  await say('lucios','— Ele não morreu na última guerra?','n');await say('kaiser','— Também achei. Mas depois da sua saída, metade de Aetheria jogou a fé num rei mentiroso. Malik vive.','n');
  await say('lucios','— Deixa eu adivinhar: destruir o império dele em troca dos mantimentos.','cold');
  await say('kaiser','— Melhor. Você fica aqui, Lúcios. O garoto vai com o Jinichi e um grupo meu. Sem você para protegê-lo... motivo perfeito para extrair o potencial máximo dele!','grin');
  await say('hakkai','— Isso é loucura, né? Lúcios?!','fear');MUS.hush(1600,false);await wait(60);
  await zoomTo(1.8,sc.lu.x,sc.lu.y-26,20,.6);await wait(40);await say('lucios','— Aceito.','cold');MUS.sting();await zoomReset(16);
  await narr('A missão está selada no sangue que ainda será derramado: Askaddin, a nação poluída de Malik.');MUS.unhush();
  G.prog.ae.throne=1;saveCk('a3mag',{at:[1300,415]});await fadeTo(1,30);go('a3map',{})},
 /* quebrar as algemas: martele o ataque antes que o guarda aperte o grilhão */
 async cuffs(){const sc=this;let ok=false;while(!ok){let g=0,t=0;G.cut=false;sc.qte=1;G.paused=false;wprompt('atk',P,'MARTELE');
   await until(()=>{t++;if(inp.p('atk')){inp.eat('atk');g+=.11;shake(1,4);sfx.clang();burst(P.x+rnd(-4,4),P.y-24,4,['#cfd6e4','#ffffff'],1.2,10,1)}g=Math.max(0,g-.004);sc.g=g;sc.tq=t;return g>=1||t>240});
   WP=null;sc.qte=0;G.cut=true;if(g>=1){ok=true;sfx.clang();sfx.boom();shake(3,10);burst(P.x,P.y-22,18,['#cfd6e4','#ffffff','#b45cff'],2.2,18,1);P.pose=null;await narr('O aço estoura como vidro.')}
   else{sfx.hurt();shake(2,10);await say('guardaD','— Quieto, humano!','angry');await narr('O grilhão aperta. Tente de novo — mais rápido.')}}},
 update(){const sc=this;sc.t++;updActors(sc);const f=sc.focus||{x:240,y:244};camFollow(sc,f.x,f.y-30,.1);},
 draw(){const sc=this;hDraw(sc,'rgba(30,10,10,.1)',{floor(){ctx.globalCompositeOperation='lighter';for(const x of[136,344])glow(x,150,22+Math.sin(G.t*.3+x)*2,'#ff9a3a',.6);for(let i=0;i<4;i++){ctx.globalAlpha=.06;ctx.fillStyle='#fff0c0';ctx.beginPath();ctx.moveTo(60+i*110,0);ctx.lineTo(90+i*110,0);ctx.lineTo(140+i*110,400);ctx.lineTo(100+i*110,400);ctx.fill()}ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'},top(){const k=sc.k;/* coroa e barba do rei */ctx.fillStyle='#e8b84a';ctx.fillRect(Math.round(k.x-4),Math.round(k.y-44),9,2);for(const dx of[-4,0,4])ctx.fillRect(Math.round(k.x+dx),Math.round(k.y-47),1,3);ctx.fillStyle='#ff4a2a';ctx.fillRect(Math.round(k.x+1),Math.round(k.y-46),1,1);
    if(sc.qte){const x=Math.round(P.x-16),y=Math.round(P.y-54);ctx.fillStyle='#0a0616';ctx.fillRect(x-1,y-1,34,6);ctx.fillStyle='#b45cff';ctx.fillRect(x,y,Math.round(32*sc.g),4);ctx.fillStyle='#ff5a5a';ctx.fillRect(x+Math.round(32*(1-sc.tq/240)),y+4,1,2)}}});viewBegin()}};

/* ---------- mapa da viagem ---------- */
SCN.a3map={enter(){const sc=this;sc.t=0;G.hud=false;G.cut=true;MUS.state('desert',2);fadeTo(0,30);sc.run()},
 async run(){const sc=this;await wait(40);await banner('RUMO A ASKADDIN',150,true);await wait(200);await fadeTo(1,30);aeEnd()},
 update(){this.t++},
 draw(){const sc=this,w=VIEW.w,h=VIEW.h,t=sc.t;viewBegin();ctx.fillStyle='#2a1c34';ctx.fillRect(0,0,w,h);
  const mx=w*.08,my=h*.1,mw=w*.84,mh=h*.8;ctx.fillStyle='#e8dcc4';ctx.fillRect(mx,my,mw,mh);ctx.fillStyle='#d8c8a8';for(let i=0;i<60;i++)ctx.fillRect(mx+((i*137)%mw),my+((i*71)%mh),2,1);
  ctx.strokeStyle='#8a6a4a';ctx.lineWidth=2;ctx.strokeRect(mx+4,my+4,mw-8,mh-8);ctx.lineWidth=1;
  for(let i=0;i<9;i++){const x=mx+mw*(.2+(i*.09)%0.7),y=my+mh*(.3+((i*.37)%.6));ctx.strokeStyle='#b8a080';ctx.beginPath();ctx.arc(x,y,10+i%3*4,3.4,6);ctx.stroke()}
  const ax=mx+mw*.18,ay=my+mh*.72,bx=mx+mw*.8,by=my+mh*.28;ctx.fillStyle='#e8b84a';ctx.fillRect(ax-8,ay-14,16,14);ctx.fillStyle='#5ac8d8';ctx.fillRect(ax-10,ay-2,20,3);
  ctx.fillStyle='#2a3a6a';ctx.beginPath();ctx.ellipse(bx,by,22,8,0,0,7);ctx.fill();ctx.fillRect(bx-8,by-16,4,12);ctx.fillRect(bx+2,by-20,4,16);ctx.fillStyle='#7ae8f0';for(const d of[-12,0,12])ctx.fillRect(bx+d,by+7,2,3);
  const k=Math.min(1,t/300);ctx.strokeStyle='#8a2a2a';ctx.setLineDash([3,3]);ctx.beginPath();ctx.moveTo(ax,ay);for(let i=0;i<=40*k;i++){const u=i/40;ctx.lineTo(ax+(bx-ax)*u,ay+(by-ay)*u+Math.sin(u*9)*10)}ctx.stroke();ctx.setLineDash([]);
  const u=k,px=ax+(bx-ax)*u,py=ay+(by-ay)*u+Math.sin(u*9)*10;ctx.fillStyle='#b45cff';ctx.beginPath();ctx.arc(px,py,3+Math.sin(t*.2),0,7);ctx.fill();
  ctx.font='8px "Press Start 2P",monospace';ctx.fillStyle='#4a2a1a';ctx.fillText('MAGNÓLIA',ax-30,ay+14);ctx.fillText('ASKADDIN',bx-30,by+24)}};
function aeEnd(){const V=progView();G.hud=true;openMenu({title:'CAPÍTULO 3 · AETHERIA',sub:'A SEGUIR: A ROTA PARA ASKADDIN',stats:[['NÍVEL',V.lv],['ESCARAVELHOS',talisN()+' / 6'],['MOEDAS',coins()],['QUEDAS',(G.stats&&G.stats.deaths)||0]],
 items:[{t:'VOLTAR A MAGNÓLIA',fn:()=>{closeMenu();go('a3mag',{at:[1300,415]})}},{t:'TÍTULO',fn:()=>go('title')}]})}

/* ---------- ligação: fim do Capítulo 2 → Aetheria ---------- */
async function startAeth(){closeMenu();G.prog.c2done=1;G.hud=false;G.cut=true;MUS.stop(1.5);await fadeTo(1,40);await wait(20);await banner('CAPÍTULO 3',150,true);await banner('AETHERIA',120,true);G.hud=true;resetPlayerFlags();P.katana=false;P.katanaLock=false;P.hpMax=hpBase();P.hp=P.hpMax;aeState();go('a3room',{id:'d1',opening:true})}
{const _f=c2Finale;c2Finale=function(){const _o=openMenu;openMenu=m=>{m.items.unshift({t:'CAPÍTULO 3 ▸',fn:startAeth});openMenu=_o;_o(m)};try{_f()}finally{openMenu=_o}}}
for(const k of['a3room','a3mag'])if(!CKS.includes(k))CKS.push(k);
{const _go=go;go=function(n,a){if(AEH)AEH.hidden=true;return _go(n,a)}}
