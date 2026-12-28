/* =====================================================================
   enemies.js — Brasas de Aetheria, Brasa Maior e Lascas Douradas
   (fagulhas e escamas do executor que ganham forma)
   PLUG: ESPR.* são os quadros; troque por spritesheet final.
   ===================================================================== */
const ESPR={};
function enemySprites(){if(ESPR.brasa)return;
 const flame=(w,h,k,f)=>{const pb=new PB(w,h),m=new MK(w,h),cx=w/2,b=h-3,sw=Math.sin(f*1.57)*1.4*k;
  m.poly([[cx-6*k,b-5*k],[cx-7*k+sw,b-12*k],[cx-3*k,b-15*k],[cx-1*k-sw,b-22*k],[cx+2*k,b-16*k],[cx+5*k+sw,b-19*k],[cx+5*k,b-11*k],[cx+7*k,b-6*k],[cx+3*k,b-1*k],[cx-3*k,b-1*k]]);m.ell(cx,b-6*k,6.6*k,5.4*k);
  paint(pb,m,RMP('#fff6c8','#ffc838','#e07a10','#8a3a04'),{deep:true});const c=new MK(w,h);c.ell(cx,b-6*k,3.6*k,3*k);c.poly([[cx-2*k,b-8*k],[cx,b-13*k-sw],[cx+2*k,b-8*k]]);fill(pb,c,PK('#fffbe8'));
  for(const s of[-1,1]){pb.set(cx+s*2.4*k-.5,b-7*k,PK('#0a6a3a'));pb.set(cx+s*2.4*k+.5,b-7*k,PK('#3dff9c'));pb.set(cx+s*2.4*k,b-8*k,PK('#e8fff0'))}outline(pb,.4);return pb.canvas()};
 ESPR.brasa=[0,1,2,3].map(f=>flame(20,26,1,f));ESPR.maior=[0,1,2,3].map(f=>flame(30,38,1.55,f));
 ESPR.lasca=[0,1].map(f=>{const pb=new PB(22,30),m=new MK(22,30);m.poly([[11,1],[18,12],[15,27],[7,27],[4,12]]);paint(pb,m,f?RMP('#ffffff','#fff2a8','#e2b244','#8a6408'):GOLD,{tex:scaleTex(GOLD),deep:true});lineP(pb,11,3,11,25,PK('#fffbe0'));const e=new MK(22,30);e.ell(11,13,2.4,3.2);fill(pb,e,PK('#1fd876'));pb.set(11,12,PK('#e8fff0'));outline(pb);return pb.canvas()});
 ESPR.shard=(()=>{const pb=new PB(8,8),m=new MK(8,8);m.poly([[4,0],[7,4],[4,7],[1,4]]);paint(pb,m,RMP('#ffffff','#fff2a8','#e2b244','#8a6408'));outline(pb);return pb.canvas()})()}
const ETYPE={brasa:{hp:3,r:8,spd:.95,dmg:8},maior:{hp:8,r:12,spd:.45,dmg:10},lasca:{hp:6,r:9,spd:0,dmg:8}};
function spawnEnemy(sc,type,x,y,o={}){enemySprites();const T=ETYPE[type],e=Object.assign({type,x,y,hp:T.hp,max:T.hp,vx:0,vy:0,st:'in',t:0,hitT:0,dead:false,r:T.r,z:0,cd:rnd(20,60),ph:rnd(0,6.28)},o);e.draw=EDRAW;(sc.en||(sc.en=[])).push(e);burst(x,y-10,10,['#fff2a8','#ffd23a','#ff9f1a'],1.6,20,1);return e}
function enemyTarget(sc,e){if(e.goal&&sc.bar&&sc.bar.on)return e.goal;return P}
function updEnemies(sc){if(!sc.en)return;if(sc.crise)return Cerco.enemies(sc);const free=!G.cut;
 for(const e of sc.en){if(e.dead)continue;e.t++;if(e.hitT>0)e.hitT--;e.x+=e.vx;e.y+=e.vy;e.vx*=.82;e.vy*=.82;const b=sc.bounds;if(b){e.x=clamp(e.x,b.x,b.x+b.w);e.y=clamp(e.y,b.y,b.y+b.h)}
  if(!free)continue;const tg=enemyTarget(sc,e),dx=tg.x-e.x,dy=tg.y-e.y,d=Math.hypot(dx,dy)||1;
  if(e.type==='brasa'){e.z=4+Math.sin(e.t*.12+e.ph)*3;
   if(e.st==='in'){if(e.t>30)e.st='move'}
   else if(e.st==='move'){const zz=Math.sin(e.t*.08+e.ph)*.9;e.x+=dx/d*ETYPE.brasa.spd-dy/d*zz;e.y+=dy/d*ETYPE.brasa.spd+dx/d*zz;if(--e.cd<=0&&d<70){e.st='wind';e.t=0;e.dx=dx/d;e.dy=dy/d}}
   else if(e.st==='wind'){if(e.t>28){e.st='dash';e.t=0;sfx.dash()}}
   else if(e.st==='dash'){e.x+=e.dx*4.2;e.y+=e.dy*4.2;if(e.t%2===0)ember(e.x,e.y-10);if(e.t>14){e.st='rec';e.t=0}}
   else if(e.st==='rec'){if(e.t>40){e.st='move';e.cd=rnd(40,90)}}}
  else if(e.type==='maior'){e.z=2+Math.sin(e.t*.08+e.ph)*2;if(e.t>30){e.x+=dx/d*ETYPE.maior.spd;e.y+=dy/d*ETYPE.maior.spd}}
  else if(e.type==='lasca'){const c=e.t%130;e.glow=c>100;if(c===0&&e.t>60&&d<260){for(const a of[-.32,0,.32]){const an=Math.atan2(dy,dx)+a;(sc.ep||(sc.ep=[])).push({x:e.x,y:e.y-14,vx:Math.cos(an)*2.4,vy:Math.sin(an)*2.4,t:0})}sfx.glass()}}
  // contato
  if(e.type!=='lasca'&&e.hitT<=0&&dist(e.x,e.y,P.x,P.y)<e.r+6&&(e.st==='dash'||e.type==='maior')&&!e.touchCd){if(hurt(ETYPE[e.type].dmg,e.x,e.y)){e.touchCd=50}}
  if(e.touchCd)e.touchCd--;
  if(e.goal&&sc.bar&&sc.bar.on&&e.y>=sc.bar.y-4&&e.x<sc.bar.x2){sc.barHit(6,e.x);killEnemy(sc,e,true)}}
 // separação
 for(let i=0;i<sc.en.length;i++)for(let j=i+1;j<sc.en.length;j++){const a=sc.en[i],c=sc.en[j];if(a.dead||c.dead)continue;const dx=c.x-a.x,dy=c.y-a.y,d=Math.hypot(dx,dy);if(d>0&&d<a.r+c.r){const p=(a.r+c.r-d)/2;a.x-=dx/d*p;a.y-=dy/d*p;c.x+=dx/d*p;c.y+=dy/d*p}}
 sc.en=sc.en.filter(e=>!e.dead);
 if(sc.ep){for(const p of sc.ep){p.t++;p.x+=p.vx;p.y+=p.vy;if(!p.dead&&dist(p.x,p.y,P.x,P.y-12)<8){if(hurt(8,p.x,p.y))p.dead=true}}sc.ep=sc.ep.filter(p=>!p.dead&&p.t<160)}}
function enemyTargets(sc){const L=[];if(sc.en)for(const e of sc.en)if(!e.dead)L.push({owner:e,x:e.x,y:e.y-10-e.z,r:e.r+3,hit:(n,heavy)=>dmgEnemy(sc,e,n,heavy)});if(sc.ep)for(const p of sc.ep)L.push({owner:p,x:p.x,y:p.y,r:5,hit:()=>{p.dead=true;burst(p.x,p.y,6,['#fff2a8','#ffffff'],1.4,12,1)}});return L}
function dmgEnemy(sc,e,n,heavy){const dmg=n*(P.weapon?1.6:1);e.hp-=dmg;e.hitT=8;e.sq=1;const a=Math.atan2(e.y-P.y,e.x-P.x),k=(heavy?5:2.6)*(P.weapon?1.4:1);e.kbT=14;e.vx+=Math.cos(a)*k;e.vy+=Math.sin(a)*k;if(e.st==='dash'||e.st==='wind'){e.st='rec';e.t=0}
 addNum(Math.round(dmg*10)/10,e.x,e.y-26,'#ffe08a');burst(e.x,e.y-12,6,['#fff2a8','#ffd23a'],1.6,14,1);if(e.hp<=0)killEnemy(sc,e)}
function killEnemy(sc,e,quiet){if(e.dead)return;
 if(sc.room==='patio_interno'&&e.slotID!=null&&!quiet)G.prog.training.dead.push(e.slotID);
 e.dead=true;burst(e.x,e.y-12,quiet?10:22,['#fff2a8','#ffd23a','#ff9f1a','#3dff9c'],2.4,26,1);sfx.fizzle();if(!quiet){G.stats.brasas++;P.ten=Math.min(100,P.ten+5);if(G.name!=='yard')gainXP(e.type==='maior'?15:e.type==='lasca'?12:6,e.x,e.y-40)}
 if(e.type==='maior'&&!quiet){(sc.hz||(sc.hz=[])).push({k:'boom',x:e.x,y:e.y,r:30,t:0,tele:60})}}
function drawEnemy(e){const fr=e.type==='lasca'?ESPR.lasca[e.glow?(G.t>>2)&1:0]:ESPR[e.type][(G.t>>3)&3],x=Math.round(e.x-fr.width/2),y=Math.round(e.y-fr.height-e.z);
 ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(e.x,e.y,e.r*.8,e.r*.3,0,0,6.3);ctx.fill();
 if(e.st==='wind'&&G.scene.crise)TELE.mark(Cerco.tell,e);else if(e.st==='wind'){ART.charge(e.x,e.y-e.z-e.r,13,'#ffd477',.5);ctx.strokeStyle='rgba(255,90,40,.7)';ctx.lineWidth=1;ctx.setLineDash([3,3]);ctx.beginPath();ctx.moveTo(e.x,e.y);ctx.lineTo(e.x+e.dx*64,e.y+e.dy*64);ctx.stroke();ctx.setLineDash([])}
 {const q=e.sq||0;if(q>.02){e.sq*=.82;const sx=1+.38*q,sy=1-.3*q;ctx.save();ctx.translate(Math.round(e.x),Math.round(e.y-e.z));ctx.scale(sx,sy);if(e.hitT>0&&(e.hitT&2))ctx.drawImage(silhouette(fr,'#ffffff'),-Math.round(fr.width/2),-fr.height);else blit(fr,-Math.round(fr.width/2),-fr.height);ctx.restore()}else ctx.drawImage(e.hitT>0&&(e.hitT&2)?silhouette(fr,'#ffffff'):fr,x,y)}
 if(e.kbT>0&&!G.scene.crise){e.kbT--;if(e.kbT%3===0)part({x:e.x+rnd(-3,3),y:e.y,vx:-(e.vx||0)*.2,vy:-.3,l:18,L:18,c:'#8a8478',s:1,g:0})}
 ctx.globalCompositeOperation='lighter';glow(e.x,e.y-fr.height*.45-e.z,e.r*2.2,e.type==='lasca'?'#3dff9c':'#ffb02a',e.st==='wind'||e.glow?.7:.35);ctx.globalCompositeOperation='source-over';
 if(e.hp<e.max){const w=e.r*2;ctx.fillStyle='#0a0612';ctx.fillRect(Math.round(e.x-w/2)-1,y-5,w+2,3);ctx.fillStyle='#ffd23a';ctx.fillRect(Math.round(e.x-w/2),y-4,Math.round(w*e.hp/e.max),1)}}
function drawEnemyProj(sc){if(!sc.ep)return;for(const p of sc.ep){if(sc.crise)LUZ.line(p.x,p.y,p.x-p.vx*6,p.y-p.vy*6,2,p.ref?'#ff3555':'#ffb04b',.58);blit(ESPR.shard,Math.round(p.x-4),Math.round(p.y-4));ctx.globalCompositeOperation='lighter';glow(p.x,p.y,6,'#fff2a8',.6);ctx.globalCompositeOperation='source-over'}}
function EDRAW(){drawEnemy(this)}function enemyObjs(sc){return sc.en||NOEN}const NOEN=[];
