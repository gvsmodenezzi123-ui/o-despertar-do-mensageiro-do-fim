/* =====================================================================
   c2_julios.js — Capítulo 2, Bloco 4 (livro, cap. 4, 22:56–23:59)
   Câmara do reator: Julios, o Alquimista (fase humana → estrangulamento →
   Lâmina Negra com dreno → Abominação de Tensão Negativa → corte final por
   ESQUIVA). Encerramento no relógio central: "Vamos para Aetheria."
   ===================================================================== */
{const SK=RMP('#fff0e0','#f0d0b4','#c89a7a','#8a6248');
 SPEC.julios=Object.assign({},SPEC.ped1,{b:'t',skin:SK,umb:false,hair:RMP('#f4f0e0','#d8d0b8','#a89e86','#6a6250'),top:RMP('#5a3a5a','#3e2640','#2a1a2c','#140c16'),shirt:RMP('#ffffff','#e0e8d8','#a8b8a0','#6a7a64'),pants:RMP('#3a2a3a','#261a28','#18101a','#0c080e'),cloth:RMP('#4a6a3a','#2e4a24','#1e3016','#0e180a'),shoe:RMP('#4a3c34','#2a201a','#18120e','#0a0706'),trim:PK('#e0b050'),out:'tactical',ex:'grin'});
 SPEC.julios_b=Object.assign({},SPEC.julios,{noArmR:true});
 addEventListener('DOMContentLoaded',()=>Object.assign(NAMES,{julios:'JULIOS',julios_b:'JULIOS'}))}
for(const k of['c2reactor','c2clock'])if(!CKS.includes(k))CKS.push(k);

/* ---------- Lâmina Negra: força enorme, mas consome a Tensão (e depois a vida) ---------- */
{const _pw=pwr;pwr=function(){return _pw()*(P&&P.katana?2.4:1)}}
/* direção da lâmina (8 sprites pré-rotacionados, 0 = direita, sentido horário) e mão do Hakkai */
function katPose(){
 const p=handPoint(P),base=P.face==='d'?2:P.face==='u'?6:P.flip?4:0;
 const k=clamp((14-P.atkT)/5,0,2),dir=(P.combo===2?-1:1)*(P.flip?-1:1);
 const di=(base+(P.atkT>0?Math.round((k-1)*2)*dir:0)+8)%8;
 return {...p,di}
}
function drawKatana(behind){if(!P||!P.katana||P.hidden||P.lie)return;const kp=katPose();if(!!behind!==(P.face==='u'))return;
 const fr=(G.t>>2)%3,im=C2ENV['kat_'+kp.di+'_'+fr];if(!im)return;
 if(P.kForm>0){P.kForm--;if(P.kForm>12||(P.kForm&2))return}
 ctx.drawImage(im,kp.x-(im.width>>1),kp.y-(im.height>>1));
 if(G.t%2===0){const a=kp.di*Math.PI/4,k=rnd(.3,1);part({x:kp.x+Math.cos(a)*30*k,y:kp.y+Math.sin(a)*30*k-1,vx:rnd(-.2,.2),vy:-rnd(.3,.8),l:14,L:14,c:pick(['#05030a','#1a0a24','#6a24a8']),s:1,g:0})}}
function drawKSlash(){if(!P||!P.katana||P.lie||P.hidden||!(P.atkT>0))return;const f=Math.min(3,((14-P.atkT)/3.5)|0),d4=P.face==='d'?1:P.face==='u'?3:P.flip?2:0,im=C2ENV['kslash_'+d4+'_'+f];if(!im)return;
 const ox=[16,0,-16,0][d4],oy=[-14,0,-14,-26][d4];ctx.drawImage(im,Math.round(P.x+ox-im.width/2),Math.round(P.y+oy-im.height/2))}
function katBreak(){const kp=katPose(),a=kp.di*Math.PI/4;for(let k=0;k<26;k++){const t=k/26;part({x:kp.x+Math.cos(a)*36*t+rnd(-1,1),y:kp.y+Math.sin(a)*36*t+rnd(-1,1),vx:rnd(-.4,.4),vy:-rnd(.2,1.1),l:50,L:50,c:pick(['#05030a','#1a0a24','#6a24a8','#b45cff']),s:1,g:-.004})}}
function katForm(){P.katana=true;P.kForm=40;for(let k=0;k<40;k++){const a=rnd(0,6.28),r=rnd(30,60);part({x:P.x+Math.cos(a)*r,y:P.y-16+Math.sin(a)*r*.6,vx:-Math.cos(a)*r/30,vy:-Math.sin(a)*r*.6/30,l:30,L:30,c:pick(['#05030a','#6a24a8','#d690ff']),s:1,g:0})}}
/* habilidades da Lâmina: Corte Sombrio (PULSO) e Lua Negra (golpe carregado) */
{const _dp=doPulse;doPulse=function(p,sc){if(p.katana&&G.prog.kUnlock){const id=KSK[G.prog.kSel||0].id;return sc.kUse?sc.kUse(id):kUseAny(sc,id)}return _dp(p,sc)}}

/* ---------- desenho do Julios (fase B: braço de almas maior que o corpo) ---------- */
/* ombro "de verdade" do sprite (32×48, pés em y-3): lateral = cx+1, frente = cx+6.2; altura ≈ y-18 */
function julShoulder(J){const x=Math.round(J.x),y=Math.round(J.y-(J.z||0));if(J.face==='s'){const s=J.flip?-1:1;return{x:x+s*1,y:y-18,s}}if(J.face==='u')return{x:x-6,y:y-17,s:-1};return{x:x+6,y:y-17,s:1}}
function drawJulios(J){if(J.hidden)return;const x=Math.round(J.x),y=Math.round(J.y-(J.z||0));
 if(J.armCut)J.id='julios_b';
 const sh=julShoulder(J),big=J.big>0&&!J.dead,back=J.face==='u';
 const arm=()=>{const pose=J.armPose||'idle',im=ART.relief(C2ENV['jarm_'+pose]),M=C2LAY.fx['arm_'+pose];if(!im||!M)return;const k=Math.min(1,J.big);ctx.save();ctx.translate(sh.x,sh.y);if(sh.s<0)ctx.scale(-1,1);
  if(k<1){ctx.globalAlpha=k;if((G.t>>1)&1&&k<.6)ctx.globalAlpha=k*.4}ctx.drawImage(im,-M.ax,-M.ay);ctx.globalAlpha=1;ctx.restore();
  ctx.globalCompositeOperation='lighter';glow(sh.x+sh.s*16,sh.y+12,16,'#5aff7a',.16+.1*Math.sin(G.t*.15));ctx.globalCompositeOperation='source-over'};
 if(big&&back)arm();
 drawActor(J);
 if(J.armCut&&!big){ctx.fillStyle='#3a0a10';ctx.fillRect(sh.x-1,sh.y,3,6);ctx.fillStyle='#7a1a24';ctx.fillRect(sh.x-1,sh.y+5,3,2)}
 if(big&&!back)arm();
 if(!J.armCut&&!J.lie&&(G.t>>4)%4===0){ctx.fillStyle='#fff6c8';ctx.fillRect(x+(J.flip?-3:2),y-40,1,1)}
 if(J.hitT>0&&(J.hitT&2)){ctx.globalCompositeOperation='lighter';glow(x,y-24,22,'#ffffff',.4);ctx.globalCompositeOperation='source-over'}}
const JUL={A:280,B:425};
SCN.c2reactor={enter(a){const sc=this,L=C2LAY.reactor;hBase(sc,L,'rx_room');sc.combat=true;sc.noPulse=true;sc.bounds={x:12,y:L.WL+30,w:L.W-24,h:L.H-L.WL-38};
  sc.props=[propObj(C2ENV.rx_core,L.core[0],L.core[1],{noSolid:true,base:L.feed[1]+20,noFade:true})];sc.solids=[];
  const J=sc.J=mk('julios',L.feed[0]+34,L.feed[1]+34,{face:'d',hp:JUL.A,max:JUL.A,phase:'A',st:'intro',t:0,cd:60,vx:0,vy:0,hitT:0,big:0,speed:1.2,dodgeCd:0});J.draw=function(){drawJulios(this)};
  sc.actors=[P,J];sc.luas=[];sc.flasks=[];sc.pools=[];sc.rings=[];sc.souls=[];sc.done=false;sc.grabbing=0;sc.fin=null;sc.choke=0;sc.cyc=0;
  P.x=L.door[0];P.y=L.H-30;P.face='u';P.katana=false;camSnap(sc,P.x,P.y-30);G.fade=1;saveCk('c2reactor',{phase:a&&a.phase||'A'});
  if(a&&a.phase==='B'){sc.rxCrack=3;sc.rxBroken=1;G.prog.kUnlock=1;J.phase='B';J.armCut=true;J.big=1;J.hp=J.max=JUL.B;P.katana=true;P.katanaLock=true;P.ten=100;J.st='idle';J.t=0;J.x=L.feed[0];J.y=L.feed[1]+34;P.y=L.H-60}
  (async()=>{G.cut=true;MUS.state('tension',1);await fadeTo(0,30);
   if(J.phase==='A'){if(!G.prog.seen.julIn){G.prog.seen.julIn=1;
     await narr('Hakkai correu pelo corredor central até uma câmara ampla, dominada por um reator cilíndrico.');
     await narr('Centenas de potes de almas giravam num fluxo centrífugo. No centro, um homem de trajes finos, manchados de reagentes.');
     await walkTo(P,L.door[0],L.H-80,1.2);await frameOn(sc,[P,J],1.8,18);
     await say('julios','— Quem é você?','n');
     await say('hakkai','— O sobrinho de uma das almas que você escravizou nesse reator.','angry');
     sfx.laugh&&sfx.laugh();await say('julios','— Ah, um vingador! Prazer, eu sou Julios, o Alquimista.','grin');
     await say('julios','— O arquiteto da nova era de combustível espiritual.','grin');
     await say('hakkai','— Eu não perguntei seu nome.','cold');sc.focus=null;await zoomReset(12)}
    hint('Esquive (X) dos golpes e puna Julios quando ele se recuperar');setTimeout(()=>hint(''),5000)}
   else{hint('A Lâmina Negra consome sua Tensão: ataque sem parar');setTimeout(()=>hint(''),5000)}
   J.st='idle';J.t=0;MUS.state('combat',1);G.climax=true;G.climaxBar='ten';G.tenLabel=P.katana?'LÂMINA':null;
   G.bossBar=()=>sc.J&&!sc.J.dead&&!G.cut?{n:sc.J.phase==='B'?'JULIOS · ABOMINAÇÃO':'JULIOS, O ALQUIMISTA',hp:Math.max(0,sc.J.hp),max:sc.J.max}:null;
   obj('Derrote Julios, o Alquimista');G.cut=false})()},
 targets(){const sc=this,J=sc.J,L=[];if(J&&!J.dead&&J.st!=='intro'&&!G.cut){L.push({x:J.x+(J.big?(J.flip?-16:16):0),y:J.y-22,r:(J.big?24:11)+(P.katana?10:0),hit:(n,h)=>sc.hitJ(n,h)})}return L},
 hitJ(n,heavy){const sc=this,J=sc.J;if(J.st==='final'||sc.fin)return;
  if(J.phase==='A'&&J.dodgeCd<=0&&(J.st==='idle')&&Math.random()<.4){J.dodgeCd=150;const a=Math.atan2(J.y-P.y,J.x-P.x)+(Math.random()<.5?1.4:-1.4);J.vx=Math.cos(a)*5;J.vy=Math.sin(a)*5;ghost(J);sfx.dash();addWord('ESQUIVOU',J.x,J.y-46,'#d8c8ff');if(!sc.lento){sc.lento=1;bark('julios','— Lento. Muito lento.',90)}return}
  const m=J.st==='rec'?1.6:J.st==='stun'?2:1,d=Math.min(J.hp,Math.round(n*m*10)/10);J.hp-=d;J.hitT=8;J.shiver=true;addNum(d,J.x,J.y-50,m>1?'#ffffff':'#ffe08a');burst(J.x,J.y-22,8,P.katana?['#d690ff','#1a0a24','#ffffff']:['#ffffff','#ffe08a'],1.8,14,1);if(P.katana)P.ten=Math.min(100,P.ten+5);
  if(J.phase==='A'&&J.hp<=J.max*.5&&!sc.grabbing)sc.grab();
  if(J.phase==='B'&&J.hp<=0&&J.st!=='final'){J.hp=0;J.st='final';J.vx=J.vy=0;P.dashCd=0;sc.pools=[];sc.rings=[];sc.flasks=[];sc.luas=[];J.t=0;sfx.heavy();G.slow=20;toast('Esquive através de Julios para finalizar')}},
 kUse(id){const p=P;if(!skillReady(p))return;if(id==='lua')return this.kLua(p);return this.kSkill(p)},
 /* Lua Negra: meia-lua de chamas negras à distância (custa 15) */
 kLua(p){const sc=this;if(G.cut||sc.fin)return;if(!kPay(p,15))return;p.atkT=10;p.combo=1;sc.luas.push({x:p.x+(p.fx??1)*8,y:p.y+(p.fy??0)*8,vx:(p.fx??1)*4.6,vy:(p.fy??0)*4.6,t:0,hit:0});sfx.violet&&sfx.violet();sfx.swing()},
 /* Corte Sombrio: avanço cortante (custa 20 de Tensão) */
 kSkill(p){const sc=this,J=sc.J;if(G.cut||sc.fin)return;if(!kPay(p,20))return;const fx=p.fx??1,fy=p.fy??0,sx=p.x,sy=p.y;p.iframe=Math.max(p.iframe,18);sfx.dash();sfx.violet&&sfx.violet();
  let hit=false;for(let i=1;i<=72;i++){const nx=sx+fx*i,ny=sy+fy*i,b=sc.bounds;if((b&&(nx<b.x||ny<b.y||nx>b.x+b.w||ny>b.y+b.h))||blocked(nx,ny,sc))break;p.x=nx;p.y=ny;if(i%9===0)part({img:frameOf(p),flip:p.flip,x:p.x,y:p.y,l:14,L:14,vx:0,vy:0,g:0});if(!hit&&J&&!J.dead&&dist(p.x,p.y-10,J.x,J.y-22)<30){hit=true}}
  sc.slash={t:14,x:(sx+p.x)/2,y:(sy+p.y)/2-14,ang:Math.atan2(p.y-sy,p.x-sx),len:Math.hypot(p.x-sx,p.y-sy)/2+10};shake(3,10);
  if(hit){G.hitstop=6;sc.hitJ(5*pwr(),true);addWord('CORTE SOMBRIO',J.x,J.y-60,'#d690ff')}},
 /* ---------- IA ---------- */
 ai(){const sc=this,J=sc.J,L=sc.L;J.t++;if(J.hitT>0&&--J.hitT===0)J.shiver=false;if(J.dodgeCd>0)J.dodgeCd--;J.vx*=.82;J.vy*=.82;move(J,J.vx,J.vy,sc);
  if(G.cut||J.st==='intro')return;const dx=P.x-J.x,dy=P.y-J.y,d=Math.hypot(dx,dy)||1;J.pose=null;
  const face=()=>{J.face='s';J.flip=dx<0},go=(st)=>{J.st=st;J.t=0};
  if(J.st==='final'){J.pose='hurt';J.shiver=G.t%4<2;if(!sc.fin&&(sc.dashing||P.dashT>0)){
    // A esquiva aproxima Hakkai. O corte completa a travessia, inclusive junto à parede.
    const along=dx*P.dvx+dy*P.dvy,across=Math.abs(dx*P.dvy-dy*P.dvx);
    if(across<=22&&along>=-18&&along<=5)sc.finish()
   }return}
  if(J.phase==='A'){
   if(J.st==='idle'){face();const want=72,k=d>want+10?1:d<want-10?-1:0,tx=-dy/d,ty=dx/d;move(J,dx/d*k*1.1+tx*.6,dy/d*k*1.1+ty*.6,sc);J.moving=true;J.anim++;
    if(J.t>Math.max(24,54-sc.cyc*2)){const seq=['dash','flask','dash','wave','dash','flask','wave'];go(seq[sc.cyc++%seq.length]+'W')}}
   else if(J.st==='dashW'){face();J.moving=false;J.pose='guard';const wu=J.chain?12:24;if(J.t<wu-10){J.dx=dx/d;J.dy=dy/d}if(J.t>wu){go('dash');sfx.dash()}}
   else if(J.st==='dash'){J.pose='atk1';move(J,J.dx*6,J.dy*6,sc);if(J.t%2===0)ghost(J);if(!J.hitP&&dist(J.x,J.y,P.x,P.y)<16){J.hitP=1;hurt(11,J.x,J.y)}if(J.t>13){J.hitP=0;if(!J.chain&&Math.random()<.45){J.chain=1;go('dashW')}else{J.chain=0;go('rec')}}}
   else if(J.st==='rec'){J.moving=false;if(J.t%12===0)addWord('!',J.x,J.y-50,'#ffffff');if(J.t>40)go('idle')}
   else if(J.st==='flaskW'){face();J.moving=false;J.pose='raise';if(J.t>24){sfx.swing();for(const[ox,oy]of[[0,0],[34,14],[-30,-14]])sc.flasks.push({sx:J.x,sy:J.y-30,tx:clamp(P.x+ox,30,L.W-30),ty:clamp(P.y+oy,L.WL+40,L.H-20),t:0,T:38});go('rec2')}}
   else if(J.st==='rec2'){if(J.t>30)go('idle')}
   else if(J.st==='waveW'){face();J.moving=false;J.pose='guard';if(J.t%2===0)part({x:J.x+rnd(-30,30),y:J.y-20+rnd(-20,20),vx:0,vy:0,l:14,L:14,c:'#1a0a24',s:2,g:0});if(J.t>34){sc.rings.push({x:J.x,y:J.y,r:6,max:150,w:8,hit:0,dmg:10,c:'#5a1a7a'});sfx.boom();shake(2,10);go('rec')}}}
  else{ /* fase B: abominação */
   const sp=.85;if(J.armT>0&&--J.armT===0)J.armPose='idle';if(J.st==='idle'||J.st==='rec'||J.st==='stun')J.armPose=J.armT>0?J.armPose:'idle';
   if(J.st==='idle'){face();if(d>50){move(J,dx/d*sp,dy/d*sp,sc);J.moving=true;J.anim++}else J.moving=false;if(J.t>Math.max(22,44-sc.cyc)){const seq=['slam','charge','sweep','slam','sweep','charge','slam'];go(seq[sc.cyc++%seq.length]+'W')}}
   else if(J.st==='slamW'){J.moving=false;if(J.t===1){J.tx=P.x;J.ty=P.y}if(J.t<18){J.tx+=(P.x-J.tx)*.06;J.ty+=(P.y-J.ty)*.06}J.armPose='up';if(J.t>40){J.armPose='idle';sfx.explode&&sfx.explode();shake(5,16);burst(J.tx,J.ty,24,['#5aff7a','#1a0a24','#8a8478'],2.6,24,1);if(dist(P.x,P.y,J.tx,J.ty)<26)hurt(18,J.tx,J.ty);sc.rings.push({x:J.tx,y:J.ty,r:8,max:86,w:7,hit:0,dmg:12,c:'#2e8a3a'});go('rec')}}
   else if(J.st==='chargeW'){face();J.moving=false;J.armPose='sw';if(J.t<20){J.dx=dx/d;J.dy=dy/d}if(J.t>30){go('charge');sfx.roar&&sfx.roar();J.cx0=J.x;J.cy0=J.y}}
   else if(J.st==='charge'){const ox=J.x,oy=J.y;move(J,J.dx*5,J.dy*5,sc);if(J.t%2===0)ghost(J);if(!J.hitP&&dist(J.x,J.y,P.x,P.y)<24){J.hitP=1;hurt(16,J.x,J.y)}const stuck=Math.hypot(J.x-ox,J.y-oy)<1;if(stuck||J.t>24){J.hitP=0;if(stuck){shake(4,14);sfx.clang();go('stun')}else go('rec')}}
   else if(J.st==='sweepW'){face();J.moving=false;J.armPose='up';if(J.t===2)J.sa=Math.atan2(dy,dx);if(J.t>28){J.armPose='sw';J.armT=18;sfx.heavy();shake(3,10);const a=Math.atan2(P.y-J.y,P.x-J.x),da=Math.abs(((a-J.sa)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI);if(d<60&&da<1.4)hurt(14,J.x,J.y);go('rec')}}
   else if(J.st==='rec'){J.moving=false;if(J.t>36)go('idle')}
   else if(J.st==='stun'){J.moving=false;J.pose='hurt';if(J.t%10===0)part({x:J.x+rnd(-8,8),y:J.y-52,vx:0,vy:-.3,l:20,L:20,c:'#ffe08a',s:1,g:0});if(J.t>90)go('idle')}}},
 update(){const sc=this,L=sc.L,J=sc.J;sc.t++;sc.dashing=P.dashT>0;updPlayer(sc);updActors(sc);sc.ai();
  /* frascos, poças, anéis */
  for(const f of sc.flasks){f.t++;if(f.t>=f.T){f.done=1;sfx.glass();burst(f.tx,f.ty,12,['#5aff7a','#c8ffd0'],1.6,18,1);sc.pools.push({x:f.tx,y:f.ty,r:17,t:0,T:280})}}sc.flasks=sc.flasks.filter(f=>!f.done);
  for(const p of sc.pools){p.t++;if(p.t%4===0)part({x:p.x+rnd(-p.r,p.r),y:p.y+rnd(-p.r*.5,p.r*.5),vx:0,vy:-.3,l:20,L:20,c:'#5aff7a',s:1,g:0,add:1});if(!G.cut&&dist(P.x,P.y,p.x,p.y)<p.r&&p.t%30===0)hurt(4,p.x,p.y)}sc.pools=sc.pools.filter(p=>p.t<p.T);
  sc.speedMul=sc.pools.some(p=>dist(P.x,P.y,p.x,p.y)<p.r)?.65:1;
  for(const r of sc.rings){r.r+=3.2;if(!r.hit&&!G.cut&&Math.abs(dist(P.x,P.y,r.x,r.y)-r.r)<r.w&&!(P.iframe>0)){r.hit=1;hurt(r.dmg,r.x,r.y)}}sc.rings=sc.rings.filter(r=>r.r<r.max);
  /* Lua Negra: o golpe carregado com a lâmina lança uma meia-lua de chamas negras */
  for(const l of sc.luas){l.t++;for(let i=0;i<5;i++){l.x+=l.vx/5;l.y+=l.vy/5;if(blocked(l.x,l.y,sc)){l.dead=true;break}}if(l.dead)continue;if(l.t%2===0)part({x:l.x,y:l.y-14,vx:0,vy:-.3,l:12,L:12,c:pick(['#05030a','#6a24a8']),s:1,g:0});if(!l.hit&&J&&!J.dead&&dist(l.x,l.y-14,J.x+(J.big?(J.flip?-16:16):0),J.y-22)<26){l.hit=1;sc.hitJ(4*pwr(),true);burst(l.x,l.y-14,14,['#05030a','#d690ff'],2,16,1)}}sc.luas=sc.luas.filter(l=>l.t<46&&!l.hit);
  /* Lâmina Negra: dreno contínuo */
  if(P.katanaLock&&!G.cut&&!sc.fin&&J.st!=='final'){P.ten=Math.max(0,P.ten-.17);G.tenLabel='LÂMINA';if(P.ten<=0){P.hp-=.14;if(G.t%120===0)addWord('A LÂMINA TE CONSOME',P.x,P.y-52,'#d690ff');if(P.hp<=0){P.hp=0;P.dead=true;sc.onDeath()}}}
  /* almas libertas */
  for(const s of sc.souls){s.t++;s.x+=s.vx+Math.sin(s.t*.05+s.ph)*.3;s.y+=s.vy}sc.souls=sc.souls.filter(s=>s.y>-40);
  if(sc.suck)for(let i=0;i<(sc.suck>1?6:3);i++){const sx=sc.suck>1?L.feed[0]+rnd(-36,36):rnd(10,L.W-10),sy=sc.suck>1?L.core[1]+rnd(46,140):rnd(20,150);part({x:sx,y:sy,vx:(J.x+(J.flip?-8:8)-sx)/30,vy:(J.y-30-sy)/30,l:30,L:30,c:pick(['#bfe8ff','#ffffff','#8ad0ff','#5aff7a']),s:1,g:0,add:1})}
  if(sc.rxBroken&&sc.t%9===0)part({x:L.feed[0]+rnd(-40,40),y:L.core[1]+rnd(50,140),vx:rnd(-.6,.6),vy:rnd(-1.2,.2),l:16,L:16,c:pick(['#fff6a0','#5aff7a']),s:1,g:.05,add:1});
  camFollow(sc,(sc.focus||P).x,(sc.focus||P).y-26,.16)},
 /* ---------- o estrangulamento e a Lâmina Negra ---------- */
 async grab(){const sc=this,J=sc.J,L=sc.L;sc.grabbing=1;G.cut=true;obj('');sc.flasks=[];sc.pools=[];sc.rings=[];J.st='cut';
  await walkTo(J,P.x+(J.x<P.x?-14:14),P.y,4.5);J.face='s';J.flip=J.x>P.x;J.pose='atk1';sfx.heavy();shake(4,12);P.hurtT=20;burst(P.x,P.y-30,10,['#ffffff','#ff8a8a'],1.8,14,1);await wait(16);
  await say('julios','— Lento. Muito lento.','grin');J.pose="reach";P.pose="hurt";for(let i=0;i<20;i++){P.z=i*.28;await wait(1)}
  await frameOn(sc,[P,J],2.2,18);await say('julios','— Você é só uma criança brava.','grin');
  sc.choke=1;MUS.state('sad',2);await narr('O oxigênio acabou. As bordas do mundo ficaram borradas.');
  await say('tio','— Ser homem é enfrentar a si mesmo, para que sua vida não saia do lugar.','n');
  await narr('Ele não podia parar ali. Não agora.');sc.choke=0;
  for(let i=0;i<24;i++){part({x:P.x+rnd(-4,4),y:P.y-30-P.z+rnd(-4,4),vx:rnd(-1,1),vy:rnd(-1,1),l:20,L:20,c:pick(['#b45cff','#05030a','#d690ff']),s:1,g:0,add:i%2});await wait(1)}
  sfx.violet&&sfx.violet();G.flash={a:1,c:'#ffffff'};G.hitstop=6;shake(7,26);sc.slash={t:20,x:J.x+(J.flip?-6:6),y:J.y-28};await wait(2);
  J.armCut=true;J.pose='hurt';sfx.scream&&sfx.scream();J.vx=J.flip?4:-4;for(let i=0;i<14;i++){P.z=Math.max(0,P.z-1.2);await wait(1)}P.z=0;P.pose=null;P.lie=true;
  await narr('Um corte seco e invisível. O braço que segurava Hakkai caiu na altura do cotovelo.');
  P.lie=false;P.face='d';sfx.violet&&sfx.violet();katForm();P.katanaLock=true;P.ten=100;await wait(30);G.flash={a:.7,c:'#b45cff'};burst(P.x,P.y-20,30,['#05030a','#6a24a8','#d690ff'],2.6,30,1);shake(4,20);await wait(14);
  await narr('Entre suas mãos, uma lâmina negra e irregular. Uma katana bruta, feita de fogo líquido.');
  await say('jinichi','(Traço da alma?! Mas já?!)','fear');
  await say('julios','— SEU VERME! VOCÊ ACHA QUE ISSO É PODER?','angry');
  await say('julios','— EU VOU TE MOSTRAR O PODER DO SACRIFÍCIO!','angry');
  sc.focus=null;await zoomReset(10);J.speed=3;await walkTo(J,L.feed[0],L.feed[1]+30,3);J.face='u';
  /* foco no Julios: ele quebra o vidro do reator e suga as almas */
  const rcx=L.feed[0],rcy=L.core[1]+96;sc.focus={x:rcx,y:J.y-28};await zoomTo(1.6,rcx,J.y-58,22,.6);
  await narr('Julios cravou a mão que restava no vidro do reator.');
  for(let k=1;k<=3;k++){J.pose='raise';await wait(14);J.pose='atk1';sc.rxCrack=k;sfx.clang();sfx.glass();shake(3+k,12);burst(rcx+rnd(-20,20),rcy+rnd(-30,20),10+k*6,['#c8ffd0','#ffffff','#5aff7a'],1.8+k*.4,18,1);G.flash={a:.25*k,c:'#5aff7a'};await wait(18)}
  sc.rxBroken=1;sfx.explode&&sfx.explode();sfx.glass();shake(8,30);G.flash={a:.9,c:'#c8ffd0'};
  for(let i=0;i<60;i++)part({x:rcx+rnd(-40,40),y:rcy+rnd(-50,40),vx:rnd(-2.6,2.6),vy:rnd(-2.8,1),l:40,L:40,c:pick(['#c8ffd0','#ffffff','#7ae8e8','#5aff7a']),s:1,g:.08});
  await say('julios','— VENHAM! TODAS VOCÊS!','angry');
  sc.suck=2;J.face='d';J.pose='raise';sfx.rift&&sfx.rift();
  for(let i=0;i<110;i++){J.big=Math.min(1,i/100);J.shiver=true;if(i%14===0){shake(2+i/30,10);G.flash={a:.15,c:'#5aff7a'}}if(i%22===0)sfx.heart&&sfx.heart();await wait(1)}
  sc.suck=0;J.shiver=false;J.pose=null;J.armPose='up';sfx.roar&&sfx.roar();shake(9,34);G.flash={a:.7,c:'#ffffff'};await wait(30);J.armPose='idle';
  await frameOn(sc,[J],1.8,16);await say('julios','— Isso é o ápice da alquimia! O sofrimento de mil almas em um único golpe!','angry');
  sc.focus=null;await zoomReset(10);await say('hakkai','— Tsk. Que nojento.','cold');
  J.phase='B';J.hp=J.max=JUL.B;J.st='idle';J.t=0;J.speed=1;sc.cyc=0;MUS.state('combat',1);G.tenLabel='LÂMINA';G.prog.kUnlock=1;saveCk('c2reactor',{phase:'B'});
  if(!G.prog.seen.kTut){G.prog.seen.kTut=1;await kTutorial()}
  obj('Termine o que começou');hint('A Lâmina Negra consome sua Tensão: ataque sem parar');setTimeout(()=>hint(''),5000);G.cut=false},
 /* ---------- o corte final ---------- */
 async finish(){const sc=this,J=sc.J;sc.fin=1;G.cut=true;G.bossBar=null;obj('');let tx=J.x,ty=J.y;
  for(let i=1;i<=42;i++){
   const x=J.x+i*P.dvx,y=J.y+i*P.dvy,b=sc.bounds;
   if(x<b.x||x>b.x+b.w||y<b.y||y>b.y+b.h||blocked(x,y,sc))break;
   tx=x;ty=y
  }
  P.dashT=0;
  for(let i=0;i<8;i++){P.x+=(tx-P.x)/(8-i);P.y+=(ty-P.y)/(8-i);ghost(P);await wait(1)}
  G.flash={a:1,c:'#ffffff'};G.hitstop=6;sfx.violet&&sfx.violet();shake(8,30);sc.slash={t:30,x:J.x,y:J.y-30,big:1};await wait(2);
  P.face='s';P.flip=P.dvx<0;await wait(30);
  katBreak();P.katana=false;P.katanaLock=false;
  await narr('A katana de chamas negras se desfez em fumaça. Por um segundo, houve silêncio.');
  J.dead=true;J.lie=true;J.big=0;burst(J.x,J.y-20,30,['#05030a','#5aff7a','#3a1a3e'],2.4,30,1);sfx.thud(1);
  await narr('Então Julios desabou. O corte tinha sido tão limpo que a Tensão Negativa nem teve tempo de reagir.');
  G.climax=false;G.climaxBar=null;G.tenLabel=null;MUS.state('sad',2);
  for(let i=0;i<120;i++){sc.souls.push({x:rnd(10,sc.L.W-10),y:rnd(60,260),vx:rnd(-.2,.2),vy:-rnd(.6,1.4),t:0,ph:rnd(0,6)});if(i%2)await wait(1)}
  for(let i=0;i<30;i++){J.alpha=1-i/30;await wait(1)}J.hidden=true;
  await narr('As almas presas deixaram o reator, uma a uma, subindo para o teto aberto do estaleiro.');
  sc.warm={x:P.x-40,y:P.y-60,t:0};P.face='d';await frameOn(sc,[P],2.4,24);await wait(40);
  await say('tio','— Que orgulho, Shin.','n');
  await narr('Uma lágrima solitária escorreu pelo rosto sujo de fuligem de Hakkai.');sc.warm=null;
  G.prog.c2julios=1;gainXP(200);G.stats.julios=1;sc.focus=null;await zoomReset(16);
  await timeCard('23:59','RELÓGIO CENTRAL');go('c2clock',{})},
 onDeath(){const sc=this;deathMenu(sc,()=>go('c2reactor',{phase:sc.J&&sc.J.phase==='B'?'B':'A'}))},
 draw(){const sc=this,L=sc.L,J=sc.J;hDraw(sc,'rgba(4,14,10,.4)',{floor(){
   drawKatana(true);
   for(const p of sc.pools){ctx.globalAlpha=Math.min(1,(p.T-p.t)/40)*.7;ctx.fillStyle='#1a4a24';ctx.beginPath();ctx.ellipse(p.x,p.y,p.r,p.r*.5,0,0,7);ctx.fill();ctx.fillStyle='#5aff7a';ctx.globalAlpha*=.5;ctx.beginPath();ctx.ellipse(p.x-3,p.y-1,p.r*.5,p.r*.2,0,0,7);ctx.fill();ctx.globalAlpha=1}
   for(const f of sc.flasks){const k=f.t/f.T;TELE.mark(()=>{ctx.globalAlpha=.3+.4*k;ctx.strokeStyle='#5aff7a';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(f.tx,f.ty,17,8.5,0,0,7);ctx.stroke();ctx.globalAlpha=1})}
   if(J.phase==='A'&&J.st==='dashW')TELE.mark(()=>{ctx.globalAlpha=.5;ctx.strokeStyle='#ff5a3a';ctx.setLineDash([3,3]);ctx.beginPath();ctx.moveTo(J.x,J.y);ctx.lineTo(J.x+J.dx*90,J.y+J.dy*90);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1});
   if(J.st==='waveW')TELE.mark(()=>{ctx.globalAlpha=.25+.25*Math.sin(J.t*.5);ctx.strokeStyle='#b45cff';ctx.beginPath();ctx.ellipse(J.x,J.y,40,20,0,0,7);ctx.stroke();ctx.globalAlpha=1});
   if(J.st==='slamW')TELE.mark(()=>{const k=J.t/40;ART.target(J.tx,J.ty,26,13,k,'#74ff93');ctx.globalAlpha=.3+.5*k;ctx.fillStyle='rgba(90,255,122,.15)';ctx.strokeStyle='#5aff7a';ctx.beginPath();ctx.ellipse(J.tx,J.ty,26,13,0,0,7);ctx.fill();ctx.stroke();ctx.globalAlpha=1});
   if(J.st==='chargeW')TELE.mark(()=>{ctx.globalAlpha=.25;ctx.fillStyle='#ff5a3a';ctx.save();ctx.translate(J.x,J.y);ctx.rotate(Math.atan2(J.dy,J.dx));ctx.fillRect(0,-10,140,20);ctx.restore();ctx.globalAlpha=1});
   if(J.st==='sweepW')TELE.mark(()=>{ctx.globalAlpha=.25+.2*(J.t/30);ctx.fillStyle='#ff5a3a';ctx.beginPath();ctx.moveTo(J.x,J.y);ctx.ellipse(J.x,J.y,60,40,0,J.sa-1.4,J.sa+1.4);ctx.closePath();ctx.fill();ctx.globalAlpha=1});
   for(const r of sc.rings){ctx.globalAlpha=.75*(1-r.r/r.max);ctx.strokeStyle=r.c;ctx.lineWidth=r.w*.6;ctx.beginPath();ctx.ellipse(r.x,r.y,r.r,r.r*.5,0,0,7);ctx.stroke();ctx.lineWidth=1;ctx.globalAlpha=1}},
  top(){
   /* potes girando dentro do vidro do reator */
   const cx=L.feed[0],top=L.core[1]+46,bot=L.core[1]+148;
   if(sc.rxCrack){ctx.strokeStyle='#e8fff0';ctx.lineWidth=1;const segs=[[0,70,-14,52,-26,40],[0,70,12,50,30,46],[0,70,-6,96,-22,118],[0,70,16,92,28,110],[-14,52,-30,64],[12,50,22,30],[-6,96,6,124]];for(let k=0;k<Math.min(segs.length,sc.rxCrack*3);k++){const g=segs[k];ctx.beginPath();ctx.moveTo(cx+g[0],L.core[1]+g[1]);for(let q=2;q<g.length;q+=2)ctx.lineTo(cx+g[q],L.core[1]+g[q+1]);ctx.stroke()}}
   if(sc.rxBroken){ctx.fillStyle='rgba(4,14,8,.75)';ctx.beginPath();ctx.moveTo(cx-24,top+12);ctx.lineTo(cx+20,top+6);ctx.lineTo(cx+30,top+60);ctx.lineTo(cx+6,top+86);ctx.lineTo(cx-28,top+70);ctx.closePath();ctx.fill();ctx.fillStyle='#c8ffd0';for(let k=0;k<10;k++)ctx.fillRect(cx-30+((k*37)%60),top+70+((k*13)%30),2,1)}
   if(!sc.rxBroken)for(let i=0;i<14;i++){const a=G.t*.05+i*.45,x=cx+Math.cos(a)*40,yy=top+((i*29+G.t*.6)%(bot-top));if(Math.sin(a)<0)continue;ctx.fillStyle='#bfe8ff';ctx.fillRect(Math.round(x)-2,Math.round(yy)-3,4,6);ctx.globalCompositeOperation='lighter';glow(x,yy,5,'#bfe8ff',.4);ctx.globalCompositeOperation='source-over'}
   STAGE.alchemy(sc);drawKatana(false);drawKSlash();for(const l of sc.luas){ART.moon(l)}for(const f of sc.flasks){const k=f.t/f.T,x=f.sx+(f.tx-f.sx)*k,y=f.sy+(f.ty-f.sy)*k-Math.sin(k*Math.PI)*40;ctx.fillStyle='#c8ffd0';ctx.fillRect(Math.round(x)-2,Math.round(y)-3,4,5);ctx.fillStyle='#2e8a3a';ctx.fillRect(Math.round(x)-1,Math.round(y)-1,2,3)}
   if(sc.slash){const s=sc.slash;s.t--;const a=s.ang!=null?s.ang:(s.big?-.12:.3),Ln=s.len||(s.big?80:30),dx=Math.round(Math.cos(a)*Ln),dy=Math.round(Math.sin(a)*Ln),n=Math.max(Math.abs(dx),Math.abs(dy));if(!(s.t&1)||s.t>6)for(let k=-n;k<=n;k++){const px=Math.round(s.x+dx*k/n),py=Math.round(s.y+dy*k/n),w=Math.round((1-Math.abs(k)/n)*(s.big?3:2));ctx.fillStyle='#ffffff';ctx.fillRect(px,py-w,1,w*2+1);ctx.fillStyle='#b45cff';ctx.fillRect(px,py-w-1,1,1);ctx.fillRect(px,py+w+1,1,1)}if(s.t<=0)sc.slash=null}
   for(const s of sc.souls){ctx.globalAlpha=.8;ctx.fillStyle='#e8f8ff';ctx.fillRect(Math.round(s.x),Math.round(s.y),2,2);ctx.globalCompositeOperation='lighter';glow(s.x,s.y,6,'#bfe8ff',.5);ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1}
   if(sc.warm){const w=sc.warm;w.t++;w.x+=(P.x+8-w.x)*.02;w.y+=(P.y-34-w.y)*.02;ctx.globalCompositeOperation='lighter';glow(w.x,w.y,14+Math.sin(w.t*.1)*2,'#ffd884',.9);glow(w.x,w.y,4,'#ffffff',1);ctx.globalCompositeOperation='source-over'}
   if(J.st==='final'&&!sc.fin){ctx.font='8px "Press Start 2P",monospace';ctx.textAlign='center';ctx.fillStyle=(G.t>>3)&1?'#ffffff':'#d690ff';ctx.fillText(TOUCH?'ESQUIVA!':'X!',J.x,J.y-62);ctx.textAlign='left'}}});
  if(sc.choke){viewBegin();const g=ctx.createRadialGradient(VIEW.w/2,VIEW.h/2,VIEW.h*.15,VIEW.w/2,VIEW.h/2,VIEW.h*.7);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.9)');ctx.fillStyle=g;ctx.fillRect(0,0,VIEW.w,VIEW.h)}},
 lights(sc){const L=sc.L,Ls=[{x:L.feed[0],y:L.core[1]+90,r:140,a:.7,c:'#5aff7a',ca:.12},{x:P.x,y:P.y-20,r:60,a:.45}];if(P.katana)Ls.push({x:P.x,y:P.y-18,r:50,a:.6,c:'#b45cff',ca:.16});for(const p of sc.pools)Ls.push({x:p.x,y:p.y,r:30,a:.5,c:'#5aff7a',ca:.1});if(sc.souls.length)Ls.push({x:L.W/2,y:80,r:200,a:.5,c:'#bfe8ff',ca:.1});return Ls}};

/* =====================================================================
   RELÓGIO CENTRAL DE BELT — 23:59
   ===================================================================== */
SCN.c2clock={enter(a){const sc=this,L=C2LAY.clock;hBase(sc,L,'ck_plaza');sc.bounds={x:10,y:L.F+8,w:L.W-20,h:L.H-L.F-16};
  sc.props=[propObj(C2ENV.ck_bench,L.bench[0],L.bench[1],{noFade:true})];for(const x of[90,390])sc.props.push(propObj(C2ENV.gaslamp||PROP.lamp,x-6,L.F+40-50,{base:L.F+40}));
  const bx=L.bench[0]+35,by=L.bench[1]+32;P.x=bx-13;P.y=by;P.face='d';P.pose='crouch';P.katana=false;P.dirty=true;sc.ji=mk('jinichi',bx+13,by,{face:'d',pose:'crouch'});sc.lu=mk('lucios',-20,by+10,{face:'r'});
  sc.actors=[P,sc.ji,sc.lu];sc.focus={x:bx,y:VIEW.h/2+30};camSnap(sc,sc.focus.x,sc.focus.y-30);G.fade=1;G.hud=false;saveCk('c2clock',{});MUS.state('sad',1.5);
  (async()=>{G.cut=true;await fadeTo(0,50);await narr('O relógio de Belt estava prestes a marcar a virada.');
   await narr('Lúcios chegou ao ponto de encontro, o manto balançando com o vento gélido da noite.');
   sc.lu.face='r';await walkTo(sc.lu,bx-56,by+10,1);sc.lu.face='s';sc.lu.flip=false;await wait(30);
   await narr('Os dois rapazes estavam sentados no banco de pedra, sujos de óleo e sangue seco.');
   await narr('Hakkai tinha um corte no nariz e marcas roxas de dedos no pescoço. Jinichi parecia entediado, limpando a poeira das mangas.');
   await zoomTo(1.35,bx-20,by-30,24,.4);
   await narr('Lúcios não perguntou o que aconteceu. A aura de Hakkai, embora exausta, estava diferente.');
   for(let i=0;i<12;i++){sfx.bell&&sfx.bell();shake(1,6);await wait(22)}
   await say('lucios','— Temos que ir.','cold');
   await say('lucios','— Vamos para Aetheria.','cold');
   await wait(30);await zoomReset(20);await fadeTo(1,60);G.prog.c2done=1;saveCk('c2clock',{});c2Finale()})()},
 update(){const sc=this;sc.t++;updPlayer(sc);updActors(sc);if(sc.t%9===0)part({x:rnd(0,sc.L.W),y:sc.L.F+rnd(0,160),vx:rnd(.1,.4),vy:-rnd(.05,.2),l:90,L:90,c:'#6a7a7a',s:2,g:0});camFollow(sc,(sc.focus||P).x,(sc.focus||P).y-30,.08)},
 draw(){const sc=this,L=sc.L;viewBegin();c2Sky(VIEW.w,VIEW.h,G.t);worldBegin();const bg=C2ENV.ck_plaza;if(bg){bgExtend(bg);SCENERY.draw(bg,sc.key)}
  /* ponteiros quase na meia-noite */
  const[cx,cy]=L.face;ctx.strokeStyle='#1a0e08';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx-1,cy-20);ctx.stroke();ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx-2,cy-30);ctx.stroke();
  ctx.globalCompositeOperation='lighter';glow(cx,cy,52,'#fff0c0',.35);ctx.globalCompositeOperation='source-over';
  sortDraw(sc.actors,sc.props);drawPts();lighting('rgba(6,8,22,.5)',[{x:cx,y:cy,r:90,a:.7,c:'#fff0c0',ca:.1},{x:90,y:L.F-4,r:70,a:.6,c:'#ffd884',ca:.1},{x:390,y:L.F-4,r:70,a:.6,c:'#ffd884',ca:.1},{x:P.x,y:P.y-20,r:60,a:.35}]);
  viewBegin();fogLayer(G.t*.2,VIEW.h*.6,.1,90)}};
function c2Finale(){const V=progView(),S=G.stats||{};G.hud=true;openMenu({title:'CAPÍTULO 2 · CONCLUÍDO',sub:'PRÓXIMO DESTINO: AETHERIA',stats:[['NÍVEL',V.lv],['INIMIGOS DERROTADOS',S.brasas||0],['MOEDAS',coins()],['QUEDAS',S.deaths||0]],
 items:[{t:'VOLTAR À PRAÇA',fn:()=>{closeMenu();G.fade=0;G.cut=false;G.hud=true;P.pose=null;const sc=G.scene;if(sc){sc.focus=null;if(sc.ji)sc.ji.pose=null}obj('Capítulo 3 — em breve')}},{t:'TÍTULO',fn:()=>go('title')}]})}

/* =====================================================================
   HABILIDADES DA LÂMINA — painel sob o retrato do HUD:
   [⟳] troca a habilidade marcada · [✦] usa a marcada · teclado: V troca, C usa
   ===================================================================== */
const KSK=[{id:'corte',n:'CORTE SOMBRIO',c:20,d:'Avança cortando tudo no caminho, invulnerável durante o avanço.'},{id:'lua',n:'LUA NEGRA',c:15,d:'Lança uma meia-lua de chamas negras à distância.'}];
{const _bi=buildIcons;buildIcons=function(){_bi();
 mkIco('sk_corte',12,12,(pb,M)=>{const m=M();m.poly([[1,10],[9,1],[11,2],[3,11]]);paint(pb,m,RMP('#f2d8ff','#b45cff','#6a24a8','#1a0a24'));lineP(pb,2,10,10,2,PK('#ffffff'))});
 mkIco('sk_lua',12,12,(pb,M)=>{const m=M();m.ell(6,6,5.5,5.5);const c=M();c.ell(8.5,5,4.5,4.6);m.sub(c);paint(pb,m,RMP('#f2d8ff','#b45cff','#6a24a8','#1a0a24'))})}}
function kSel(dir=1){if(!G.prog.kUnlock)return;G.prog.kSel=((G.prog.kSel||0)+dir+KSK.length)%KSK.length;sfx.menu();kHud(true);const s=KSK[G.prog.kSel];if(P)addWord(s.n,P.x,P.y-56,'#d690ff')}
function kUseBtn(){if(P&&G.scene?.combat&&skillReady(P))tapKey('pulse')}
let KH=null;
function kHud(force){const on=!!(G.prog&&G.prog.kUnlock&&P&&P.katana&&((G.hud&&!G.cut)||(KH&&KH.classList.contains('tut'))));
 if(!KH){KH=document.createElement('div');KH.id='hsk';KH.innerHTML='<button id="hskSel" type="button" aria-label="Trocar habilidade"><svg viewBox="0 0 16 16"><path d="M8 2a6 6 0 0 1 5.6 3.8L15 4v5h-5l1.9-1.9A4 4 0 0 0 4.2 6.6L2.3 5.9A6 6 0 0 1 8 2zm-6 7h5l-1.9 1.9a4 4 0 0 0 7.7-1.5l1.9.7A6 6 0 0 1 2.4 10.2L1 12z"/></svg></button><button id="hskP" type="button" aria-label="Habilidade marcada (toque para trocar)"><img id="hskI" alt=""><span><b id="hskN"></b><em id="hskC"></em></span><i id="hskDots"></i></button>';$('ui').appendChild(KH);
  for(const b of KH.querySelectorAll('button'))b.addEventListener('pointerdown',e=>e.stopPropagation());
  $('hskSel').onclick=e=>{e.currentTarget.blur();kSel(1)};$('hskP').onclick=e=>{e.currentTarget.blur();kSel(1)};force=true}
 if(KH.hidden!==!on){KH.hidden=!on;force=true;const cp=document.querySelector('#caps span[data-a="pulse"]');if(cp)cp.textContent=on?'PODER':'PULSO'}if(!on)return;
 if(force||G.t%20===0){const hud=$('hud').getBoundingClientRect(),ui=$('ui').getBoundingClientRect();KH.style.left=(hud.left-ui.left)+'px';KH.style.top=(hud.bottom-ui.top+4)+'px'}
 const s=KSK[G.prog.kSel||0];if(force||KH._s!==s.id){KH._s=s.id;$('hskI').src=ICO['sk_'+s.id]||'';$('hskN').textContent=s.n;$('hskC').textContent=s.c+' TENSÃO';$('hskDots').innerHTML=KSK.map((k,i)=>'<u class="'+(i===(G.prog.kSel||0)?'on':'')+'"></u>').join('')}
 KH.classList.toggle('low',!(P.buffT>0)&&P.ten<s.c);{const cp=document.querySelector('#caps span[data-a="pulse"]');if(cp)cp.textContent=on?'PODER':'PULSO'}$('hskC').textContent=P.buffT>0?(Math.ceil(P.buffT/60)+'s DE DESPERTAR'):s.c+' TENSÃO'}
addEventListener('keydown',e=>{if(e.repeat||!G.prog||!G.prog.kUnlock||G.paused)return;if(e.key.toLowerCase()==='v')kSel(1)});
addEventListener("DOMContentLoaded",()=>{const _su=syncUI;syncUI=function(){_su();kHud()}});
function kTutorial(){return new Promise(r=>{G.paused=true;sfx.menu();const el=document.createElement('div');el.id='ktut';
 el.innerHTML=`<div class="kt"><h3>HABILIDADES DA LÂMINA</h3><p>A Lâmina Negra destravou um painel embaixo da sua foto.</p>
 <ul><li><i class="b">⟳</i><span>Toque no painel (ou no ⟳) para trocar a habilidade marcada${TOUCH?'':' · tecla V'}.</span></li><li><i class="b p">◉</i><span>O botão roxo de PULSO usa a habilidade marcada${TOUCH?'':' · tecla C'}.</span></li>
 <li><img src="${ICO.sk_corte}" alt=""><span><b>Corte Sombrio</b> · 20 · avança cortando, invulnerável.</span></li><li><img src="${ICO.sk_lua}" alt=""><span><b>Lua Negra</b> · 15 · meia-lua de chamas à distância.</span></li></ul>
 <button type="button">ENTENDI</button></div>`;$('ui').appendChild(el);G.hud=true;kHud(true);if(KH){KH.hidden=false;KH.classList.add('tut')}
 const done=()=>{el.remove();G.paused=false;if(KH)setTimeout(()=>KH.classList.remove('tut'),3500);r()};el.querySelector('button').onclick=done;el.addEventListener('pointerdown',e=>e.stopPropagation());
 const kd=e=>{const k=e.key.toLowerCase();if(k==='z'||k==='enter'||k===' '){removeEventListener('keydown',kd,true);e.preventDefault();done()}};addEventListener('keydown',kd,true)})}

/* =====================================================================
   DESPERTAR (Equilíbrio de Tensão): 15 s. Depois do Julios, a Lâmina do
   Julgamento surge junto e libera as habilidades; quando o despertar
   assenta, a lâmina some. Na luta contra o Julios ela fica até o fim.
   ===================================================================== */
const AWAKE_T=900;
function skillReady(p){
 return !G.cut&&!G.menu&&!dlg.on&&!G.paused&&!p.dead&&!p.stun&&!p.dashT&&!p.skillCd&&!p.goal&&!p.lie&&!p.crouch
}
function kPay(p,c){
 if(!skillReady(p))return false;
 if(p.buffT>0){
  if(p.buffT<c*4){sfx.fizzle();return false}
  p.buffT-=c*4;
  if(!p.buffT){G.scene.speedMul=1;G.tenLabel=null;p.eyesV=false;p.ten=0;if(!p.katanaLock)p.katana=false}
  p.skillCd=c===15?18:28;return true
 }
 if(p.ten<c){sfx.fizzle();addWord('SEM TENSÃO',p.x,p.y-48,'#bbb');return false}p.ten-=c;p.skillCd=c===15?18:28;return true}
c2Balance=function(sc){if(P.katanaLock)return;if(P.buffT>0){P.buffT--;sc.speedMul=1.5;P.ten=P.buffT/(AWAKE_T/100);G.tenLabel=Math.ceil(P.buffT/60)+'s';if(P.moving&&G.t%3===0)ghost(P);if(G.t%4===0)part({x:P.x+rnd(-6,6),y:P.y-rnd(6,34),vx:0,vy:-.6,l:16,L:16,c:pick(['#ffd06a','#e5b8ff']),s:1,g:0,add:1});
  if(P.buffT===0){sc.speedMul=1;G.tenLabel=null;P.eyesV=false;P.band=true;P.ten=0;if(P.katana){katBreak();P.katana=false}addWord('O FLUXO ASSENTOU',P.x,P.y-52,'#cfd6e4');sfx.fizzle()}return}
 if(P.ten>=100&&!G.prog.seen.bal){G.prog.seen.bal=1;wprompt('pulse',P,'SEGURE');bark('hakkai','— Se eu segurar o Fluxo no ponto certo...',150)}
 if(inp.h('pulse')&&P.ten>=100){P.balT=(P.balT||0)+1;sc.speedMul=.4;if(P.balT%6===0){sfx.heart();part({x:P.x+rnd(-24,24),y:P.y-rnd(0,40),vx:0,vy:0,l:12,L:12,c:'#ffe08a',s:1,g:0,add:1})}
  if(P.hurtT>0){P.balT=0;P.ten=70;sc.speedMul=1;addWord('DESEQUILIBROU',P.x,P.y-52,'#ff8aa0');sfx.fizzle();return}
  if(P.balT>=45){P.balT=0;P.buffT=AWAKE_T;G.prog.c2bal=1;WP=null;P.eyesV=true;P.band='hot';sc.speedMul=1.5;sfx.violet(1);MUS.sting();flash('#fff6c8',.5);shake(3,14);(sc.rings||(sc.rings=[])).push({x:P.x,y:P.y-10,r:6,max:60,c:'#ffe08a'});
   if(G.prog.kUnlock){katForm();addWord('LÂMINA DO JULGAMENTO',P.x,P.y-60,'#d690ff')}else addWord('EQUILÍBRIO DE TENSÃO',P.x,P.y-56,'#ffe08a')}}
 else{if(P.balT>0){P.balT=0;sc.speedMul=1}if(inp.p('pulse')&&!P.katana&&(!sc.balMsg||G.t-sc.balMsg>90)){sc.balMsg=G.t;addWord(P.ten<100?'TENSÃO INCOMPLETA':'SEGURE',P.x,P.y-52,'#bbb');sfx.fizzle()}}};
/* no despertar a lâmina multiplica menos (o despertar já dobra o dano) */
{const _pw=pwr;pwr=function(){const v=_pw();return P&&P.katana&&P.buffT>0?v/2.4*1.6:v}}
/* habilidades fora da sala do reator: valem para qualquer alvo da cena */
const KP=[],KX=[];
function kUseAny(sc,id){const p=P;if(G.cut)return;
 if(id==='lua'){if(!kPay(p,15))return;p.atkT=10;p.combo=1;KP.push({x:p.x+(p.fx??1)*8,y:p.y+(p.fy??0)*8,vx:(p.fx??1)*4.6,vy:(p.fy??0)*4.6,t:0,hit:new Set()});sfx.violet&&sfx.violet();sfx.swing();return}
 if(!kPay(p,20))return;const fx=p.fx??1,fy=p.fy??0,sx=p.x,sy=p.y;p.iframe=Math.max(p.iframe,18);sfx.dash();sfx.violet&&sfx.violet();
 for(let i=1;i<=72;i++){const nx=sx+fx*i,ny=sy+fy*i,b=sc.bounds;if((b&&(nx<b.x||ny<b.y||nx>b.x+b.w||ny>b.y+b.h))||blocked(nx,ny,sc))break;p.x=nx;p.y=ny;if(i%9===0)part({img:frameOf(p),flip:p.flip,x:p.x,y:p.y,l:14,L:14,vx:0,vy:0,g:0})}
 const ex=p.x,ey=p.y,L2=(ex-sx)**2+(ey-sy)**2||1;let n=0;
 if(sc.targets)for(const t of sc.targets()){const k=clamp(((t.x-sx)*(ex-sx)+(t.y+10-sy)*(ey-sy))/L2,0,1),qx=sx+(ex-sx)*k,qy=sy+(ey-sy)*k-10;if(dist(qx,qy,t.x,t.y)<t.r+16){t.hit(5*pwr(),true);n++}}
 KX.push({t:14,x:(sx+ex)/2,y:(sy+ey)/2-14,ang:Math.atan2(ey-sy,ex-sx),len:Math.hypot(ex-sx,ey-sy)/2+10});shake(3,10);if(n){G.hitstop=6;addWord('CORTE SOMBRIO',ex,ey-56,'#d690ff')}}
function kTick(sc){for(const l of KP){l.t++;for(let i=0;i<5;i++){l.x+=l.vx/5;l.y+=l.vy/5;if(blocked(l.x,l.y,sc)){l.dead=true;break}}if(l.dead)continue;if(l.t%2===0)part({x:l.x,y:l.y-14,vx:0,vy:-.3,l:12,L:12,c:pick(['#05030a','#6a24a8']),s:1,g:0});
  if(sc&&sc.targets)for(const t of sc.targets()){if(l.dead||l.hit.has(t.owner??sc))continue;if(dist(l.x,l.y-14,t.x,t.y)<t.r+8){l.hit.add(t.owner??sc);t.hit(4*pwr(),true);burst(l.x,l.y-14,10,['#05030a','#d690ff'],2,14,1);l.dead=l.hit.size>=3}}}
 for(let i=KP.length-1;i>=0;i--)if(KP[i].t>46||KP[i].dead)KP.splice(i,1);for(let i=KX.length-1;i>=0;i--)if(--KX[i].t<=0)KX.splice(i,1)}
function kDrawAny(){if(!P)return;if(G.name!=='c2reactor'&&P.katana){drawKatana(P.face==='u');drawKSlash()}
 for(const l of KP){ART.moon(l)}
 for(const s of KX){const a=s.ang,Ln=s.len,dx=Math.round(Math.cos(a)*Ln),dy=Math.round(Math.sin(a)*Ln),n=Math.max(1,Math.abs(dx),Math.abs(dy));if(!(s.t&1)||s.t>6)for(let k=-n;k<=n;k++){const px=Math.round(s.x+dx*k/n),py=Math.round(s.y+dy*k/n),w=Math.round((1-Math.abs(k)/n)*2);ctx.fillStyle='#ffffff';ctx.fillRect(px,py-w,1,w*2+1);ctx.fillStyle='#b45cff';ctx.fillRect(px,py-w-1,1,1);ctx.fillRect(px,py+w+1,1,1)}}}
{const _dp=drawPts;drawPts=function(){kDrawAny();_dp()}}
{const _up=updPlayer;updPlayer=function(sc){_up(sc);if(sc&&sc.noPulse&&P.katana&&G.prog.kUnlock&&!G.cut&&inp.p('pulse')){inp.eat('pulse');const id=KSK[G.prog.kSel||0].id;sc.kUse?sc.kUse(id):kUseAny(sc,id)}if(!G.cut)kTick(sc);if(sc&&sc.combat&&G.prog&&G.prog.c2bal&&sc!==SCN.c2room&&!(sc===SCN.c2reactor&&P.katanaLock)&&!G.cut)c2Balance(sc)}}
{const _go=go;go=function(n,a){if(P){P.katana=false;P.katanaLock=false;P.kForm=0}KP.length=0;KX.length=0;return _go(n,a)}}

/* árvore de poderes vira uma trilha de um caminho só */
SKILLS.length=0;[[10,78],[27,52],[44,74],[61,46],[76,70],[90,40]].forEach(([x,y],i)=>SKILLS.push({x,y,core:i===0?1:0}));SKL.length=0;for(let i=0;i<5;i++)SKL.push([i,i+1]);
{const _ie=invEntries;invEntries=function(){if(INV.tab!==3)return _ie();const pr=G.prog||{},aw=progView().awake;return[
 aw?{n:'Pulso Exponencial',d:'Desperto no Voto de Sacrifício. A Tensão dobra a cada batida e explode num único golpe.',core:1,open:1}:{n:'???',d:'Um poder dorme no peito de Hakkai.',core:1,lock:1},
 pr.c2bal?{n:'Equilíbrio de Tensão',d:'Com a Tensão cheia, segure PULSO até assentar: 15 s de despertar — mais rápido e com o dobro de dano.'+(pr.kUnlock?' A Lâmina do Julgamento surge junto.':''),open:1}:{n:'???',d:'Poder bloqueado. O Núcleo ainda não revelou este caminho.',lock:1},
 pr.kUnlock?{n:'Lâmina do Julgamento (uma versão feia e incompleta)',d:'Katana bruta de chamas negras, nascida no estrangulamento de Julios. Surge com o despertar e libera Corte Sombrio e Lua Negra.',open:1}:{n:'???',d:'Poder bloqueado. O Núcleo ainda não revelou este caminho.',lock:1},
 {n:'???',d:'O caminho continua. Ainda fora do seu alcance.',lock:1},{n:'???',d:'O caminho continua. Ainda fora do seu alcance.',lock:1},{n:'???',d:'O fim da trilha.',lock:1}]}}
