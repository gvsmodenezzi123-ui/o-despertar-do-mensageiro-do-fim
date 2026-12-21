/* =====================================================================
   c2_julios.js — Capítulo 2, Bloco 4 (livro, cap. 4, 22:56–23:59)
   Câmara do reator: Julios, o Alquimista (fase humana → estrangulamento →
   Lâmina Negra com dreno → Abominação de Tensão Negativa → corte final por
   ESQUIVA). Encerramento no relógio central: "Vamos para Aetheria."
   ===================================================================== */
{const SK=RMP('#fff0e0','#f0d0b4','#c89a7a','#8a6248');
 SPEC.julios=Object.assign({},SPEC.ped1,{b:'t',skin:SK,umb:false,hair:RMP('#f4f0e0','#d8d0b8','#a89e86','#6a6250'),top:RMP('#5a3a5a','#3e2640','#2a1a2c','#140c16'),shirt:RMP('#ffffff','#e0e8d8','#a8b8a0','#6a7a64'),pants:RMP('#3a2a3a','#261a28','#18101a','#0c080e'),cloth:RMP('#4a6a3a','#2e4a24','#1e3016','#0e180a'),shoe:RMP('#4a3c34','#2a201a','#18120e','#0a0706'),trim:PK('#e0b050'),out:'tactical',ex:'grin'});
 addEventListener('DOMContentLoaded',()=>Object.assign(NAMES,{julios:'JULIOS'}))}
for(const k of['c2reactor','c2clock'])if(!CKS.includes(k))CKS.push(k);

/* ---------- Lâmina Negra: força enorme, mas consome a Tensão (e depois a vida) ---------- */
{const _pw=pwr;pwr=function(){return _pw()*(P&&P.katana?2.4:1)}}
function drawKatana(){if(!P||!P.katana||P.hidden)return;const fx=P.fx||1,fy=P.fy||0,a0=Math.atan2(fy,fx),hx=P.x+fx*5,hy=P.y-16+fy*3;
 let ang=a0+.9,len=24;if(P.atkT>0){const k=1-P.atkT/14;ang=a0-1.4+k*2.8;len=30}
 const ex=hx+Math.cos(ang)*len,ey=hy+Math.sin(ang)*len*.8;
 if(P.atkT>0){ctx.globalAlpha=.55;ctx.strokeStyle='#1a0a24';ctx.lineWidth=5;ctx.beginPath();ctx.arc(hx,hy,len*.9,a0-1.4,ang,false);ctx.stroke();ctx.strokeStyle='#b45cff';ctx.lineWidth=1;ctx.stroke();ctx.globalAlpha=1}
 ctx.strokeStyle='#05030a';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(hx,hy);ctx.lineTo(ex,ey);ctx.stroke();ctx.strokeStyle='#2a1238';ctx.lineWidth=2;ctx.stroke();ctx.strokeStyle='#d690ff';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(hx+1,hy-1);ctx.lineTo(ex,ey-1);ctx.stroke();
 for(let i=0;i<2;i++){const k=Math.random();part({x:hx+(ex-hx)*k+rnd(-2,2),y:hy+(ey-hy)*k+rnd(-2,2),vx:rnd(-.2,.2),vy:-rnd(.3,.9),l:16,L:16,c:pick(['#0a0610','#1a0a24','#6a24a8']),s:1,g:0})}
 ctx.globalCompositeOperation='lighter';glow((hx+ex)/2,(hy+ey)/2,14,'#6a24a8',.3);ctx.globalCompositeOperation='source-over'}

/* ---------- desenho do Julios (fase B: braço de almas maior que o corpo) ---------- */
function drawJulios(J){drawActor(J);if(J.hidden)return;const x=Math.round(J.x),y=Math.round(J.y-(J.z||0)),s=J.flip?-1:1;
 if(!J.armCut&&!J.lie&&(G.t>>4)%4===0){ctx.fillStyle='#fff6c8';ctx.fillRect(x+(J.flip?-3:2),y-40,1,1)}
 if(J.armCut&&!J.big){ctx.fillStyle='#5a0a14';ctx.fillRect(x+s*7-1,y-26,3,3)}
 if(J.big>0&&!J.dead){const g=J.big*1.35,bx=x+s*(10+12*g),by=y-24+(J.armY||0),sw=J.sw||0;ctx.save();ctx.translate(bx,by);ctx.rotate(sw*s);ctx.scale(g,g);
  const E=(cx,cy,rx,ry,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(cx,cy,rx,ry,0,0,7);ctx.fill()};
  E(s*2,-6,16,13,'#05030a');E(s*14,8,18,15,'#05030a');E(s*22,22,14,13,'#05030a');
  E(s*2,-7,14,11,'#3a1a3e');E(s*14,7,16,13,'#4a2050');E(s*22,21,12,11,'#5a2a5a');E(s*0,-10,8,5,'#6a3a6a');E(s*12,3,8,5,'#7a4a7a');
  ctx.strokeStyle='#0a0610';ctx.lineWidth=1;for(let k=0;k<5;k++){ctx.beginPath();ctx.moveTo(s*(-6+k*3),-12+k*2);ctx.quadraticCurveTo(s*(8+k*4),4+k*3,s*(18+k*2),20+k);ctx.stroke()}
  ctx.globalCompositeOperation='lighter';for(let k=0;k<4;k++)glow(s*(4+k*6),-4+k*7,5,'#5aff7a',.35+.25*Math.sin(G.t*.2+k));ctx.globalCompositeOperation='source-over';
  ctx.fillStyle='#e8d8c8';for(let k=0;k<4;k++)ctx.fillRect(s*(28+k%2*3)-1,26+k*2-3,2,3);ctx.restore()}
 if(J.hitT>0&&(J.hitT&2)){ctx.globalCompositeOperation='lighter';glow(x,y-24,22,'#ffffff',.4);ctx.globalCompositeOperation='source-over'}}

const JUL={A:110,B:150};
SCN.c2reactor={enter(a){const sc=this,L=C2LAY.reactor;hBase(sc,L,'rx_room');sc.combat=true;sc.noPulse=false;sc.bounds={x:12,y:L.WL+30,w:L.W-24,h:L.H-L.WL-38};
  sc.props=[propObj(C2ENV.rx_core,L.core[0],L.core[1],{noSolid:true})];sc.solids=[];
  const J=sc.J=mk('julios',L.feed[0]+40,L.WL+70,{face:'d',hp:JUL.A,max:JUL.A,phase:'A',st:'intro',t:0,cd:60,vx:0,vy:0,hitT:0,big:0,speed:1.2,dodgeCd:0});J.draw=function(){drawJulios(this)};
  sc.actors=[P,J];sc.flasks=[];sc.pools=[];sc.rings=[];sc.souls=[];sc.done=false;sc.fin=null;sc.choke=0;sc.cyc=0;
  P.x=L.door[0];P.y=L.H-30;P.face='u';P.katana=false;camSnap(sc,P.x,P.y-30);G.fade=1;saveCk('c2reactor',{phase:a&&a.phase||'A'});
  if(a&&a.phase==='B'){J.phase='B';J.armCut=true;J.big=1;J.hp=J.max=JUL.B;P.katana=true;P.ten=100;J.st='idle';J.t=0;J.x=L.feed[0];J.y=L.WL+80;P.y=L.H-60}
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
 targets(){const sc=this,J=sc.J,L=[];if(J&&!J.dead&&J.st!=='intro'&&!G.cut){L.push({x:J.x+(J.big?(J.flip?-12:12):0),y:J.y-22,r:(J.big?22:11)+(P.katana?8:0),hit:(n,h)=>sc.hitJ(n,h)})}return L},
 hitJ(n,heavy){const sc=this,J=sc.J;if(J.st==='final'||sc.fin)return;
  if(J.phase==='A'&&J.dodgeCd<=0&&(J.st==='idle')&&Math.random()<.4){J.dodgeCd=150;const a=Math.atan2(J.y-P.y,J.x-P.x)+(Math.random()<.5?1.4:-1.4);J.vx=Math.cos(a)*5;J.vy=Math.sin(a)*5;ghost(J);sfx.dash();addWord('ESQUIVOU',J.x,J.y-46,'#d8c8ff');if(!sc.lento){sc.lento=1;bark('julios','— Lento. Muito lento.',90)}return}
  const m=J.st==='rec'?1.6:J.st==='stun'?2:1,d=Math.round(n*m*10)/10;J.hp-=d;J.hitT=8;J.shiver=true;addNum(d,J.x,J.y-50,m>1?'#ffffff':'#ffe08a');burst(J.x,J.y-22,8,P.katana?['#d690ff','#1a0a24','#ffffff']:['#ffffff','#ffe08a'],1.8,14,1);if(P.katana)P.ten=Math.min(100,P.ten+5);
  if(J.phase==='A'&&J.hp<=J.max*.5&&!sc.grabbing)sc.grab();
  if(J.phase==='B'&&J.hp<=0&&J.st!=='final'){J.hp=0;J.st='final';J.t=0;sfx.heavy();G.slow=20;toast(TOUCH?'Agora! ESQUIVA através dele!':'Agora! X para o corte final!')}},
 /* ---------- IA ---------- */
 ai(){const sc=this,J=sc.J,L=sc.L;J.t++;if(J.hitT>0&&--J.hitT===0)J.shiver=false;if(J.dodgeCd>0)J.dodgeCd--;J.vx*=.82;J.vy*=.82;move(J,J.vx,J.vy,sc);
  if(G.cut||J.st==='intro')return;const dx=P.x-J.x,dy=P.y-J.y,d=Math.hypot(dx,dy)||1;J.pose=null;
  const face=()=>{J.face='s';J.flip=dx<0},go=(st)=>{J.st=st;J.t=0};
  if(J.st==='final'){J.pose='hurt';J.shiver=G.t%4<2;if(J.t>260){J.hp=Math.round(J.max*.2);go('idle');toast('Ele se recompôs!')}if(inp.p('dash')&&d<130&&!sc.fin)sc.finish();return}
  if(J.phase==='A'){
   if(J.st==='idle'){face();const want=72,k=d>want+10?1:d<want-10?-1:0,tx=-dy/d,ty=dx/d;move(J,dx/d*k*1.1+tx*.6,dy/d*k*1.1+ty*.6,sc);J.moving=true;J.anim++;
    if(J.t>Math.max(36,70-sc.cyc*2)){const seq=['dash','flask','dash','wave','flask','dash'];go(seq[sc.cyc++%seq.length]+'W')}}
   else if(J.st==='dashW'){face();J.moving=false;J.pose='guard';if(J.t<12){J.dx=dx/d;J.dy=dy/d}if(J.t>26){go('dash');sfx.dash()}}
   else if(J.st==='dash'){J.pose='atk1';move(J,J.dx*6,J.dy*6,sc);if(J.t%2===0)ghost(J);if(!J.hitP&&dist(J.x,J.y,P.x,P.y)<16){J.hitP=1;hurt(11,J.x,J.y)}if(J.t>13){J.hitP=0;go('rec')}}
   else if(J.st==='rec'){J.moving=false;if(J.t%12===0)addWord('!',J.x,J.y-50,'#ffffff');if(J.t>52)go('idle')}
   else if(J.st==='flaskW'){face();J.moving=false;J.pose='raise';if(J.t>24){sfx.swing();for(const[ox,oy]of[[0,0],[34,14],[-30,-14]])sc.flasks.push({sx:J.x,sy:J.y-30,tx:clamp(P.x+ox,30,L.W-30),ty:clamp(P.y+oy,L.WL+40,L.H-20),t:0,T:38});go('rec2')}}
   else if(J.st==='rec2'){if(J.t>30)go('idle')}
   else if(J.st==='waveW'){face();J.moving=false;J.pose='guard';if(J.t%2===0)part({x:J.x+rnd(-30,30),y:J.y-20+rnd(-20,20),vx:0,vy:0,l:14,L:14,c:'#1a0a24',s:2,g:0});if(J.t>34){sc.rings.push({x:J.x,y:J.y,r:6,max:150,w:8,hit:0,dmg:10,c:'#5a1a7a'});sfx.boom();shake(2,10);go('rec')}}}
  else{ /* fase B: abominação */
   const sp=.7;J.sw=(J.sw||0)*.85;
   if(J.st==='idle'){face();if(d>50){move(J,dx/d*sp,dy/d*sp,sc);J.moving=true;J.anim++}else J.moving=false;if(J.t>Math.max(34,58-sc.cyc)){const seq=['slam','charge','sweep','slam','sweep','charge'];go(seq[sc.cyc++%seq.length]+'W')}}
   else if(J.st==='slamW'){J.moving=false;if(J.t===1){J.tx=P.x;J.ty=P.y}if(J.t<18){J.tx+=(P.x-J.tx)*.06;J.ty+=(P.y-J.ty)*.06}J.armY=-Math.min(14,J.t*.5);if(J.t>40){J.armY=0;sfx.explode&&sfx.explode();shake(5,16);burst(J.tx,J.ty,24,['#5aff7a','#1a0a24','#8a8478'],2.6,24,1);if(dist(P.x,P.y,J.tx,J.ty)<26)hurt(18,J.tx,J.ty);sc.rings.push({x:J.tx,y:J.ty,r:8,max:86,w:7,hit:0,dmg:12,c:'#2e8a3a'});go('rec')}}
   else if(J.st==='chargeW'){face();J.moving=false;if(J.t<20){J.dx=dx/d;J.dy=dy/d}if(J.t>36){go('charge');sfx.roar&&sfx.roar();J.cx0=J.x;J.cy0=J.y}}
   else if(J.st==='charge'){const ox=J.x,oy=J.y;move(J,J.dx*5,J.dy*5,sc);if(J.t%2===0)ghost(J);if(!J.hitP&&dist(J.x,J.y,P.x,P.y)<24){J.hitP=1;hurt(16,J.x,J.y)}const stuck=Math.hypot(J.x-ox,J.y-oy)<1;if(stuck||J.t>24){J.hitP=0;if(stuck){shake(4,14);sfx.clang();go('stun')}else go('rec')}}
   else if(J.st==='sweepW'){face();J.moving=false;J.sw=-.5*Math.min(1,J.t/30);if(J.t===2)J.sa=Math.atan2(dy,dx);if(J.t>30){J.sw=1.1;sfx.heavy();shake(3,10);const a=Math.atan2(P.y-J.y,P.x-J.x),da=Math.abs(((a-J.sa)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI);if(d<60&&da<1.4)hurt(14,J.x,J.y);go('rec')}}
   else if(J.st==='rec'){J.moving=false;if(J.t>46)go('idle')}
   else if(J.st==='stun'){J.moving=false;J.pose='hurt';if(J.t%10===0)part({x:J.x+rnd(-8,8),y:J.y-52,vx:0,vy:-.3,l:20,L:20,c:'#ffe08a',s:1,g:0});if(J.t>90)go('idle')}}},
 update(){const sc=this,L=sc.L,J=sc.J;sc.t++;updPlayer(sc);updActors(sc);sc.ai();
  /* frascos, poças, anéis */
  for(const f of sc.flasks){f.t++;if(f.t>=f.T){f.done=1;sfx.glass();burst(f.tx,f.ty,12,['#5aff7a','#c8ffd0'],1.6,18,1);sc.pools.push({x:f.tx,y:f.ty,r:17,t:0,T:280})}}sc.flasks=sc.flasks.filter(f=>!f.done);
  for(const p of sc.pools){p.t++;if(p.t%4===0)part({x:p.x+rnd(-p.r,p.r),y:p.y+rnd(-p.r*.5,p.r*.5),vx:0,vy:-.3,l:20,L:20,c:'#5aff7a',s:1,g:0,add:1});if(!G.cut&&dist(P.x,P.y,p.x,p.y)<p.r&&p.t%30===0)hurt(4,p.x,p.y)}sc.pools=sc.pools.filter(p=>p.t<p.T);
  sc.speedMul=sc.pools.some(p=>dist(P.x,P.y,p.x,p.y)<p.r)?.65:1;
  for(const r of sc.rings){r.r+=3.2;if(!r.hit&&!G.cut&&Math.abs(dist(P.x,P.y,r.x,r.y)-r.r)<r.w&&!(P.iframe>0)){r.hit=1;hurt(r.dmg,r.x,r.y)}}sc.rings=sc.rings.filter(r=>r.r<r.max);
  /* Lâmina Negra: dreno contínuo */
  if(P.katana&&!G.cut&&!sc.fin){P.ten=Math.max(0,P.ten-.17);G.tenLabel='LÂMINA';if(P.ten<=0){P.hp-=.14;if(G.t%120===0)addWord('A LÂMINA TE CONSOME',P.x,P.y-52,'#d690ff');if(P.hp<=0){P.hp=0;P.dead=true;sc.onDeath()}}}
  /* almas libertas */
  for(const s of sc.souls){s.t++;s.x+=s.vx+Math.sin(s.t*.05+s.ph)*.3;s.y+=s.vy}sc.souls=sc.souls.filter(s=>s.y>-40);
  if(sc.suck)for(let i=0;i<3;i++){const sx=rnd(10,L.W-10),sy=rnd(20,150);part({x:sx,y:sy,vx:(J.x-sx)/40,vy:(J.y-30-sy)/40,l:40,L:40,c:pick(['#bfe8ff','#ffffff','#8ad0ff']),s:1,g:0,add:1})}
  camFollow(sc,(sc.focus||P).x,(sc.focus||P).y-26,.16)},
 /* ---------- o estrangulamento e a Lâmina Negra ---------- */
 async grab(){const sc=this,J=sc.J,L=sc.L;sc.grabbing=1;G.cut=true;obj('');sc.flasks=[];sc.pools=[];sc.rings=[];J.st='cut';
  await walkTo(J,P.x+(J.x<P.x?-14:14),P.y,4.5);J.face='s';J.flip=J.x>P.x;J.pose='atk1';sfx.heavy();shake(4,12);P.hurtT=20;burst(P.x,P.y-30,10,['#ffffff','#ff8a8a'],1.8,14,1);await wait(16);
  await say('julios','— Lento. Muito lento.','grin');J.pose='raise';P.pose='hurt';for(let i=0;i<20;i++){P.z=i*.8;await wait(1)}
  await frameOn(sc,[P,J],2.2,18);await say('julios','— Você é só uma criança brava.','grin');
  sc.choke=1;MUS.state('sad',2);await narr('O oxigênio acabou. As bordas do mundo ficaram borradas.');
  await say('tio','— Ser homem é enfrentar a si mesmo, para que sua vida não saia do lugar.','n');
  await narr('Ele não podia parar ali. Não agora.');sc.choke=0;
  for(let i=0;i<24;i++){part({x:P.x+rnd(-4,4),y:P.y-30-P.z+rnd(-4,4),vx:rnd(-1,1),vy:rnd(-1,1),l:20,L:20,c:pick(['#b45cff','#05030a','#d690ff']),s:1,g:0,add:i%2});await wait(1)}
  sfx.violet&&sfx.violet();G.flash={a:1,c:'#ffffff'};G.hitstop=24;shake(7,26);sc.slash={t:20,x:J.x+(J.flip?-6:6),y:J.y-28};await wait(2);
  J.armCut=true;J.pose='hurt';sfx.scream&&sfx.scream();J.vx=J.flip?4:-4;for(let i=0;i<14;i++){P.z=Math.max(0,P.z-1.2);await wait(1)}P.z=0;P.pose=null;P.lie=true;
  await narr('Um corte seco e invisível. O braço que segurava Hakkai caiu na altura do cotovelo.');
  P.lie=false;sfx.violet&&sfx.violet();P.katana=true;P.ten=100;burst(P.x,P.y-20,30,['#05030a','#6a24a8','#d690ff'],2.6,30,1);shake(4,20);
  await narr('Entre suas mãos, uma lâmina negra e irregular. Uma katana bruta, feita de fogo líquido.');
  await say('jinichi','(Traço da alma?! Mas já?!)','fear');
  await say('julios','— SEU VERME! VOCÊ ACHA QUE ISSO É PODER?','angry');
  await say('julios','— EU VOU TE MOSTRAR O PODER DO SACRIFÍCIO!','angry');
  sc.focus=null;await zoomReset(10);J.speed=3;await walkTo(J,L.feed[0],L.feed[1]+6,3);J.face='u';sc.suck=1;sfx.rift&&sfx.rift();
  for(let i=0;i<70;i++){J.big=Math.min(1,i/60);if(i%10===0)shake(2,8);await wait(1)}sc.suck=0;J.face='d';
  await frameOn(sc,[J],1.8,16);await say('julios','— Isso é o ápice da alquimia! O sofrimento de mil almas em um único golpe!','angry');
  sc.focus=null;await zoomReset(10);await say('hakkai','— Tsk. Que nojento.','cold');
  J.phase='B';J.hp=J.max=JUL.B;J.st='idle';J.t=0;J.speed=1;sc.cyc=0;MUS.state('combat',1);G.tenLabel='LÂMINA';saveCk('c2reactor',{phase:'B'});
  obj('Termine o que começou');hint('A Lâmina Negra consome sua Tensão: ataque sem parar');setTimeout(()=>hint(''),5000);G.cut=false},
 /* ---------- o corte final ---------- */
 async finish(){const sc=this,J=sc.J;sc.fin=1;G.cut=true;G.bossBar=null;obj('');const dir=Math.sign(J.x-P.x)||1,tx=J.x+dir*46,ty=J.y+4;
  for(let i=0;i<8;i++){P.x+=(tx-P.x)/(8-i);P.y+=(ty-P.y)/(8-i);ghost(P);await wait(1)}
  G.flash={a:1,c:'#ffffff'};G.hitstop=40;sfx.violet&&sfx.violet();shake(8,30);sc.slash={t:30,x:J.x,y:J.y-30,big:1};await wait(2);
  P.face='s';P.flip=dir<0;await wait(30);
  P.katana=false;for(let i=0;i<30;i++)part({x:P.x+P.fx*14+rnd(-8,8),y:P.y-18+rnd(-6,6),vx:rnd(-.3,.3),vy:-rnd(.3,1),l:40,L:40,c:pick(['#1a0a24','#3a2a40','#6a24a8']),s:2,g:-.005});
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
   /* potes girando dentro do vidro do reator */
   const cx=L.feed[0],top=L.core[1]+46,bot=L.core[1]+148;for(let i=0;i<14;i++){const a=G.t*.05+i*.45,x=cx+Math.cos(a)*40,yy=top+((i*29+G.t*.6)%(bot-top));if(Math.sin(a)<0)continue;ctx.fillStyle='#bfe8ff';ctx.fillRect(Math.round(x)-2,Math.round(yy)-3,4,6);ctx.globalCompositeOperation='lighter';glow(x,yy,5,'#bfe8ff',.4);ctx.globalCompositeOperation='source-over'}
   for(const p of sc.pools){ctx.globalAlpha=Math.min(1,(p.T-p.t)/40)*.7;ctx.fillStyle='#1a4a24';ctx.beginPath();ctx.ellipse(p.x,p.y,p.r,p.r*.5,0,0,7);ctx.fill();ctx.fillStyle='#5aff7a';ctx.globalAlpha*=.5;ctx.beginPath();ctx.ellipse(p.x-3,p.y-1,p.r*.5,p.r*.2,0,0,7);ctx.fill();ctx.globalAlpha=1}
   for(const f of sc.flasks){const k=f.t/f.T;TELE.mark(()=>{ctx.globalAlpha=.3+.4*k;ctx.strokeStyle='#5aff7a';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(f.tx,f.ty,17,8.5,0,0,7);ctx.stroke();ctx.globalAlpha=1})}
   if(J.phase==='A'&&J.st==='dashW')TELE.mark(()=>{ctx.globalAlpha=.5;ctx.strokeStyle='#ff5a3a';ctx.setLineDash([3,3]);ctx.beginPath();ctx.moveTo(J.x,J.y);ctx.lineTo(J.x+J.dx*90,J.y+J.dy*90);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1});
   if(J.st==='waveW')TELE.mark(()=>{ctx.globalAlpha=.25+.25*Math.sin(J.t*.5);ctx.strokeStyle='#b45cff';ctx.beginPath();ctx.ellipse(J.x,J.y,40,20,0,0,7);ctx.stroke();ctx.globalAlpha=1});
   if(J.st==='slamW')TELE.mark(()=>{const k=J.t/40;ctx.globalAlpha=.3+.5*k;ctx.fillStyle='rgba(90,255,122,.15)';ctx.strokeStyle='#5aff7a';ctx.beginPath();ctx.ellipse(J.tx,J.ty,26,13,0,0,7);ctx.fill();ctx.stroke();ctx.globalAlpha=1});
   if(J.st==='chargeW')TELE.mark(()=>{ctx.globalAlpha=.25;ctx.fillStyle='#ff5a3a';ctx.save();ctx.translate(J.x,J.y);ctx.rotate(Math.atan2(J.dy,J.dx));ctx.fillRect(0,-10,140,20);ctx.restore();ctx.globalAlpha=1});
   if(J.st==='sweepW')TELE.mark(()=>{ctx.globalAlpha=.25+.2*(J.t/30);ctx.fillStyle='#ff5a3a';ctx.beginPath();ctx.moveTo(J.x,J.y);ctx.ellipse(J.x,J.y,60,40,0,J.sa-1.4,J.sa+1.4);ctx.closePath();ctx.fill();ctx.globalAlpha=1});
   for(const r of sc.rings){ctx.globalAlpha=.75*(1-r.r/r.max);ctx.strokeStyle=r.c;ctx.lineWidth=r.w*.6;ctx.beginPath();ctx.ellipse(r.x,r.y,r.r,r.r*.5,0,0,7);ctx.stroke();ctx.lineWidth=1;ctx.globalAlpha=1}},
  top(){drawKatana();for(const f of sc.flasks){const k=f.t/f.T,x=f.sx+(f.tx-f.sx)*k,y=f.sy+(f.ty-f.sy)*k-Math.sin(k*Math.PI)*40;ctx.fillStyle='#c8ffd0';ctx.fillRect(Math.round(x)-2,Math.round(y)-3,4,5);ctx.fillStyle='#2e8a3a';ctx.fillRect(Math.round(x)-1,Math.round(y)-1,2,3)}
   if(sc.slash){const s=sc.slash;s.t--;ctx.globalAlpha=Math.min(1,s.t/10);ctx.strokeStyle='#ffffff';ctx.lineWidth=s.big?3:2;ctx.beginPath();ctx.moveTo(s.x-(s.big?80:30),s.y+(s.big?10:-10));ctx.lineTo(s.x+(s.big?80:30),s.y-(s.big?10:-10));ctx.stroke();ctx.strokeStyle='#b45cff';ctx.lineWidth=1;ctx.stroke();ctx.globalAlpha=1;if(s.t<=0)sc.slash=null}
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
  const bx=L.bench[0]+35,by=L.bench[1]+14;P.x=bx-14;P.y=by+2;P.face='d';P.katana=false;P.dirty=true;sc.ji=mk('jinichi',bx+14,by+2,{face:'d'});sc.lu=mk('lucios',-20,L.F+80,{face:'r'});
  sc.actors=[P,sc.ji,sc.lu];camSnap(sc,L.W/2,L.H/2);sc.focus={x:L.W/2,y:L.H/2-10};G.fade=1;G.hud=false;saveCk('c2clock',{});MUS.state('sad',1.5);
  (async()=>{G.cut=true;await fadeTo(0,50);await narr('O relógio de Belt estava prestes a marcar a virada.');
   await narr('Lúcios chegou ao ponto de encontro, o manto balançando com o vento gélido da noite.');
   sc.lu.face='r';await walkTo(sc.lu,bx-60,by+30,1);sc.lu.face='s';sc.lu.flip=false;await wait(30);
   await narr('Os dois rapazes estavam sentados no banco de pedra, sujos de óleo e sangue seco.');
   await narr('Hakkai tinha um corte no nariz e marcas roxas de dedos no pescoço. Jinichi parecia entediado, limpando a poeira das mangas.');
   await frameOn(sc,[sc.lu,P,sc.ji],1.7,24);
   await narr('Lúcios não perguntou o que aconteceu. A aura de Hakkai, embora exausta, estava diferente.');
   for(let i=0;i<12;i++){sfx.bell&&sfx.bell();shake(1,6);await wait(22)}
   await say('lucios','— Temos que ir.','cold');
   await say('lucios','— Vamos para Aetheria.','cold');
   await wait(30);await fadeTo(1,60);G.prog.c2done=1;saveCk('c2clock',{});c2Finale()})()},
 update(){const sc=this;sc.t++;updPlayer(sc);updActors(sc);if(sc.t%9===0)part({x:rnd(0,sc.L.W),y:sc.L.F+rnd(0,160),vx:rnd(.1,.4),vy:-rnd(.05,.2),l:90,L:90,c:'#6a7a7a',s:2,g:0});camFollow(sc,(sc.focus||P).x,(sc.focus||P).y-30,.08)},
 draw(){const sc=this,L=sc.L;viewBegin();c2Sky(VIEW.w,VIEW.h,G.t);worldBegin();const bg=C2ENV.ck_plaza;if(bg){bgExtend(bg);ctx.drawImage(bg,0,0)}
  /* ponteiros quase na meia-noite */
  const[cx,cy]=L.face;ctx.strokeStyle='#1a0e08';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx-1,cy-20);ctx.stroke();ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx-2,cy-30);ctx.stroke();
  ctx.globalCompositeOperation='lighter';glow(cx,cy,52,'#fff0c0',.35);ctx.globalCompositeOperation='source-over';
  sortDraw(sc.actors,sc.props);drawPts();lighting('rgba(6,8,22,.5)',[{x:cx,y:cy,r:90,a:.7,c:'#fff0c0',ca:.1},{x:90,y:L.F-4,r:70,a:.6,c:'#ffd884',ca:.1},{x:390,y:L.F-4,r:70,a:.6,c:'#ffd884',ca:.1},{x:P.x,y:P.y-20,r:60,a:.35}]);
  viewBegin();fogLayer(G.t*.2,VIEW.h*.6,.1,90)}};
function c2Finale(){const V=progView(),S=G.stats||{};G.hud=true;openMenu({title:'CAPÍTULO 2 · CONCLUÍDO',sub:'PRÓXIMO DESTINO: AETHERIA',stats:[['NÍVEL',V.lv],['INIMIGOS DERROTADOS',S.brasas||0],['MOEDAS',coins()],['QUEDAS',S.deaths||0]],
 items:[{t:'VOLTAR À PRAÇA',fn:()=>{closeMenu();G.fade=0;G.cut=false;G.hud=true;const sc=G.scene;if(sc)sc.focus=null;obj('Capítulo 3 — em breve')}},{t:'TÍTULO',fn:()=>go('title')}]})}
