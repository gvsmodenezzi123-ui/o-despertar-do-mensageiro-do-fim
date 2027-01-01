/* =====================================================================
   combat.js — atores, jogador, Tensão Vital, Risco de Ruptura, golpes
   ===================================================================== */
let P;
function mk(id,x,y,o){return Object.assign({id,x,y,face:'d',flip:false,moving:false,anim:0,z:0,speed:1.2,v:''},o)}
function newPlayer(){P=mk('hakkai',0,0,{speed:1.45,hp:100,hpMax:100,ten:0,risk:0,fx:0,fy:1,dashT:0,dashCd:0,dvx:0,dvy:0,iframe:0,atkT:0,combo:0,comboWin:0,stun:0,hurtT:0,pdCd:0,guard:false})}
function resetPlayerFlags(){if(!P)newPlayer();Object.assign(P,{chg:0,lie:false,crouch:false,pose:null,dead:false,goal:null,hidden:false,eyesV:false,necro:false,dot:false,alpha:null,z:0,speed:1.45,dirty:false,shiver:false,atkT:0,dashT:0,stun:0})}
function setFacing(a,dx,dy){const l=Math.hypot(dx,dy)||1;a.fx=dx/l;a.fy=dy/l;if(Math.abs(dx)>Math.abs(dy)*.8){a.face='s';a.flip=dx<0}else a.face=dy<0?'u':'d'}
function boxHit(x,y,r){return x+5>r.x&&x-5<r.x+r.w&&y>r.y&&y-5<r.y+r.h}
// As trilhas usam obstáculos fixos. Cada entrada cria uma nova lista.
const solidCells=new WeakMap(),noSolids=[];
function nearbySolids(sc,x,y){
 const list=sc.solids||noSolids;
 if(list.length<16)return list;
 let grid=solidCells.get(list);
 if(!grid||grid.count!==list.length){
  grid={count:list.length,cells:new Map()};
  for(const r of list){
   for(let j=Math.floor(r.y/96);j<=Math.floor((r.y+r.h+5)/96);j++)
    for(let i=Math.floor((r.x-5)/96);i<=Math.floor((r.x+r.w+5)/96);i++){
     const k=j*128+i;
     if(!grid.cells.has(k))grid.cells.set(k,[]);
     grid.cells.get(k).push(r)
    }
  }
  solidCells.set(list,grid)
 }
 return grid.cells.get(Math.floor(y/96)*128+Math.floor(x/96))||noSolids
}
function blocked(x,y,sc){if(sc.voidAt&&sc.voidAt(x,y))return true;for(const s of nearbySolids(sc,x,y))if(boxHit(x,y,s))return true;return false}
/* poder do golpe: cresce com o nível; Equilíbrio de Tensão e o Despertar multiplicam */
function pwr(){if(P.id==='estein')return 4.2;
 const lv=G.prog?G.prog.lv:1;return(1+.16*(lv-1))*(P.buffT>0?2:1)*(P.awakeMul||1)}
function canStep(sc,a,x,y){
 if(sc.voidAt?.(x,y))return false;
 for(const r of nearbySolids(sc,x,y)){
  if(!boxHit(x,y,r))continue;
  // Permite sair caso um desabamento crie um sólido sobre o personagem.
  if(!boxHit(a.x,a.y,r))return false;
  const cx=r.x+r.w/2,cy=r.y+r.h/2;
  if((x-cx)**2+(y-cy)**2<=(a.x-cx)**2+(a.y-cy)**2)return false
 }
 return true
}
function move(a,dx,dy,sc=G.scene,border=false){
 const n=Math.max(1,Math.ceil(Math.max(Math.abs(dx),Math.abs(dy))/2)),b=border?null:sc.bounds;
 for(let i=0;i<n;i++){
  const nx=b?clamp(a.x+dx/n,b.x,b.x+b.w):a.x+dx/n;
  const ny=b?clamp(a.y+dy/n,b.y,b.y+b.h):a.y+dy/n;
  if(nx!==a.x&&canStep(sc,a,nx,a.y))a.x=nx;
  if(ny!==a.y&&canStep(sc,a,a.x,ny))a.y=ny
 }
}
function walkTo(a,x,y,sp){return new Promise(r=>{a.goal={x,y,sp:sp||a.speed||1,r}})}
/* nada de teletransporte na frente da câmera: perto -> caminha; longe -> corte com fade */
async function placeP(x,y,sp=1.6){const d=Math.hypot(P.x-x,P.y-y);if(d<2){P.x=x;P.y=y;return}if(d<200){await walkTo(P,x,y,sp);return}await fadeTo(1,10);P.x=x;P.y=y;camSnap(G.scene,x,y-30);await fadeTo(0,16)}
/* empurrão animado (carro, faixa, parede invisível) em vez de pular de posição */
function shoveTo(x,y,T=12){P.shv={sx:P.x,sy:P.y,x,y,t:0,T};P.stun=Math.max(P.stun||0,T)}
/* investida curta com rastro: o corpo atravessa o espaço em vez de sumir e reaparecer */
async function dashTo(a,x,y,n=8){const sx=a.x,sy=a.y;setFacing(a,x-sx,y-sy);for(let i=1;i<=n;i++){const k=ease(i/n);a.x=sx+(x-sx)*k;a.y=sy+(y-sy)*k;ghost(a);await wait(1)}}
function stepGoal(a){Passos.step(a)}
function updActors(sc){for(const a of sc.actors)if(a!==P){if(a.goal)stepGoal(a);else if(!a.keepMoving)a.moving=false;if(a.fly){const f=a.fly;f.t++;const k=f.t/f.T;a.x=f.sx+(f.tx-f.sx)*k;a.y=f.sy+(f.ty-f.sy)*k;a.z=Math.sin(k*Math.PI)*f.h;if(f.t>=f.T){a.fly=null;a.z=0;a.lie=true;burst(a.x,a.y,12,['#8d8a94','#6c6873'],1.2)}}}}
function vOf(a){if(a!==P)return a.v||'';
 const desgaste=G.name==='yard'&&P.eyesV&&G.scene.strain?'w'+G.scene.strain:'';
 return desgaste+(P.eyesV?'v':'')+(P.necro?((G.t>>4)&1?'nq':'n'):'')+(P.dirty?'d':'')+(P.cry?'c':'')}
function handPoint(a){
 const [dx,dy]=frameOf(a).grip||[4,-14],q=a.sq||0;
 return {x:Math.round(a.x+dx*(a.flip?-1:1)*(1+.14*q)),y:Math.round(a.y-(a.z||0)+dy*(1-.1*q))}
}
function frameOf(a){let pn=a.pose,f=0;
 const side=a.face==='s';
 if(!a.lie&&side&&a===P&&!pn&&P.atkT>0&&!P.dashT){
  const t=P.atkT,beat=t>9?Math.max(0,8-(t-9)*1.6):8+4*(9-t)/9;
  const name=G.scene?.crise&&P.weapon?['jab','upper','palm','palm'][P.combo-1]:P.katana||P.id==='estein'||P.weapon?'palm':['jab','upper','kick','palm'][(P.combo||1)-1];
  return charFrame(a.id,'s','lk_'+name,Math.round(beat),vOf(a))
 }
 if(!a.lie&&side&&a.hum&&(a.st==='strike'||a.st==='wind')){
  const u=a.st==='wind'?Math.min(5,a.t*.38):Math.min(12,5+a.t*1.3);
  return charFrame(a.id,'s',a.combo1?'lk_upper':'lk_jab',Math.round(u),vOf(a))
 }
 if(a.id&&!a.lie&&!pn&&!a.moving&&!a.atkT&&!a.dashT&&dlg.on&&dlg.who&&(a.id===dlg.who||a.id.startsWith(dlg.who+'_'))){
  const t=G.t-dlg.shotAt,ex=dlg.shotEx;
  if(t>=0&&t<36){
   if(['cry','pain','worry','fear'].includes(ex))pn=t<12?'hurt':'slump';
   else if(['angry','shock'].includes(ex))pn=t<7?'guard':t<22?'reach':'lean';
   else pn=t<14?'lean':'idle'
  }
 }
 if(a===P&&!pn){if(P.dashT>0)pn='dash';else if(P.atkT>4)pn=P.combo===4?'atk3':'atk'+(P.combo||1);else if(P.hurtT>10)pn='hurt';else if(P.guard)pn='guard'}
 if(!pn)pn=a.moving?'walk':'idle';if(a===P&&pn.startsWith('atk'))f=P.atkT>10?1:P.atkT<8?2:0;else if(pn==='walk')f=(a.anim>>3)&3;else if(pn==='idle')f=(G.t>>5)&1;
 const dir=a.lie?'s':a.face||'d';return charFrame(a.look||a.id,dir,pn,pn.startsWith('lk_')?a.beat:f,vOf(a))}
function ghost(p){part({img:frameOf(p),flip:p.flip,x:p.x,y:p.y,l:12,L:12,vx:0,vy:0,g:0})}
// A saída é simulada a 60 Hz. Os atores conservam suas marcas para a cena seguinte.
function leaveParty(a){
 if(['haru','kuro'].includes(a.id)||a.exitJump||a.hidden||a.lie||G.cut)return;
 const companions=G.scene.actors.filter(b=>b!==a&&b.exitJump&&!b.exitJump.done);
 const rank=companions.length;
 let side=a.x<P.x?-1:1;
 const left=a.x-cam.x,right=VIEW.w-left;
 if(Math.min(left,right)<VIEW.w*.24)side=left<right?1:-1;
 // Se dois aliados estão do mesmo lado, um cruza a cena acima de Hakkai.
 else if(rank%2&&companions[rank-1].exitJump.side===side)side=-side;
 const actor=Object.create(a);
 Object.assign(actor,{exitJump:null,x:a.x,y:a.y,z:0,face:a.face,flip:a.flip,moving:false,pose:null,sq:0});
 a.exitJump={actor,side,rank,t:-rank*8,done:false}
}
function stepDepartures(sc){
 if(!Array.isArray(sc?.actors))return;
 for(const a of sc.actors){
  const j=a.exitJump;
  if(!j)continue;
  if((G.cut&&!sc.saving)||a.hidden||(G.name==='a3zaman'&&sc.wave)||a.goal&&!a.trailing){
   a.exitJump=null;continue
  }
  if(j.done||G.fade>.03||dlg.on||G.cine||G.menu)continue;
  const b=j.actor,s=j.side,t=++j.t;
  if(t<=6)continue;
  b.face='s';b.flip=s<0;
  if(t<=18){b.pose='crouch';b.sq=.45;continue}
  if(t===19){
   j.x=b.x;j.y=b.y;j.camera=cam.x;
   j.distance=(s<0?b.x-cam.x:cam.x+VIEW.w-b.x)+36;
   j.duration=clamp(Math.round(j.distance/6.5),34,54);
   j.height=Math.min(Math.max(24,b.y-cam.y-41),RM?24:63+8*(j.rank%3));
   if(!RM)for(let k=0;k<9;k++){
    const life=10+k%5;
    part({x:b.x+(k-4)*2,y:b.y-1,vx:(k-4)*.45-s*.42,vy:-.55-(k%3)*.46,
          l:life,L:life,c:['#f6e3bd','#b69178','#fff3dc'][k%3],s:k%2+1,g:.095})
   }
  }
  const u=Math.min(1,(t-18)/j.duration);
  // A correção da câmera cresce até a borda, inclusive se Hakkai correr junto.
  b.x=j.x+s*j.distance*u+(cam.x-j.camera)*u*u;
  b.y=j.y-11*u;b.z=4*j.height*u*(1-u);
  b.pose='dash';b.sq=u<.15?-.32:0;
  if(u===1){
   const outside=s<0?b.x<cam.x-24:b.x>cam.x+VIEW.w+24;
   if(outside)j.done=true;
   else{j.x+=s*7;b.z=0;b.pose='walk';b.anim++}
  }
 }
}
function drawActor(a){if(a.hidden)return;
 if(a.exitJump){if(!a.exitJump.done)drawActor(a.exitJump.actor);return}
const x=Math.round(a.x+(a.shiver?rnd(-.7,.7):0)),y=Math.round(a.y),z=Math.round(a.z||0);
 const img=frameOf(a);LUZ.cast(a,img,x,y,z);ART.shadow(a,x,y,z);LUZ.aura(a,x,y-z);if(a===P)ART.playerTrail(a,x,y-z);if(!a.passiva&&!(a===P&&a.awakeMul>1))ART.energy(a,x,y-z);STAGE.hero(a,x,y-z);
 if(a.alpha!=null)ctx.globalAlpha=a.alpha;
 if(a.lie){ctx.save();ctx.translate(x,y-5-z);ctx.rotate(a.lieR||-Math.PI/2);ctx.drawImage(img,-img.width/2,-FY+8);ctx.restore()}
 else{const q=a.sq||0,sx=(a.flip?-1:1)*(1+.14*q),sy=1-.1*q;if(Math.abs(q)>.02)a.sq*=.78;else a.sq=0;ctx.save();ctx.translate(x,y-z);
 if(a===P&&CombateMeiryo.active(G.scene)&&!RM){
  if(a.dashT){const v=Math.sin(a.dashT*.314);ctx.transform(1,0,-a.dvx*v*.27,1-.15*v,0,0)}
  else if(a.atkT){const v=Math.sin((15-a.atkT)*.33);ctx.rotate(a.fx*v*(a.combo===2?.14:.23))}
 }
 ctx.scale(sx,sy);ctx.drawImage(img,-img.width/2,-FY);rimFx(a,img);ctx.restore()}
 ctx.globalAlpha=1;if(a===P){drawPlayerFx(x,y-z);Manoeuvre.signs(a);if(CombateMeiryo.active(G.scene))CombateMeiryo.effects(a,x,y-z)}
 if(a.raise){ctx.globalCompositeOperation='lighter';glow(x+(a.flip?-8:8),y-20,10,'#7fe0ff',.5);ctx.globalCompositeOperation='source-over'}
 if(a.static&&G.t%5===0)part({x:x+rnd(-8,8),y:y-34+rnd(-6,6),vx:rnd(-.4,.4),vy:rnd(-.4,.1),l:8,L:8,c:pick(['#fff6b0','#ffffff']),s:1,g:0,add:1})}
function drawPlayerFx(x,y){const p=P;if(p.blade&&!p.lie){const s=p.flip?-1:1,sw=p.atkT>5,base=Math.atan2(p.fy,p.fx),dir=p.combo===2?-1:1,k=clamp((14-p.atkT)/9,0,1);const grip=handPoint(p);drawBlackBlade(grip.x,grip.y,sw?base+dir*(-1+k*2):(s>0?-.95:-2.2),sw?26:22,sw)}
 if(p.weapon&&!p.blade&&!p.lie&&!(p.atkT>(G.scene?.crise?2:5))){const s=p.flip?-1:1;ctx.strokeStyle='#5a5e6a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x+s*6,y-12);ctx.lineTo(x+s*11,y-26);ctx.stroke();ctx.strokeStyle='#c8ccd8';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x+s*6,y-13);ctx.lineTo(x+s*10,y-25);ctx.stroke()}
 if(p.chg>=30){ctx.globalCompositeOperation='lighter';glow(x,y-16,16+Math.sin(G.t*.5)*3,'#ffe8b0',.5);ctx.globalCompositeOperation='source-over'}
 if(G.scene?.crise)Cerco.playFx(p,x,y);if(!p.lie&&p.atkT>3&&!(G.scene?.crise&&p.weapon))LUZ.slash(p,x,y);LUZ.pulse(p);
 /* rastro do cano: o mesmo arco do golpe, 3 quadros de borrão do metal para o branco */
 if(!G.scene?.crise&&p.weapon&&!p.blade&&p.atkT>5&&p.combo<4){const base=Math.atan2(p.fy,p.fx),dir=p.combo===2?-1:1;for(let s=2;s>=0;s--){const k=clamp((14-p.atkT-s)/9,0,1),a=base+dir*(-1+k*2);ctx.globalAlpha=[1,.55,.28][s];ctx.strokeStyle=s?(p.combo===3?'#ffe08a':'#e8ecf4'):'#c8ccd8';ctx.lineWidth=[3,2,1][s];ctx.beginPath();ctx.moveTo(x+Math.cos(a)*6,y-14+Math.sin(a)*6);ctx.lineTo(x+Math.cos(a)*23,y-14+Math.sin(a)*23);ctx.stroke()}ctx.globalAlpha=1}

 if(p.guard){ctx.strokeStyle='rgba(159,232,255,.8)';ctx.lineWidth=1;const a=Math.atan2(p.fy,p.fx);ctx.beginPath();ctx.arc(x,y-16,13,a-1.1,a+1.1);ctx.stroke()}
 if(p.necro&&!p.lie&&G.t%5===0)part({x:x+rnd(-8,8),y:y-18+rnd(-4,6),vx:rnd(-.1,.1),vy:-.35,l:22,L:22,c:pick(['#b45cff','#e8b4ff']),s:1,g:0,add:1});
 if(p.pose==='fist'&&G.t%3===0)part({x:x+rnd(-1,2),y:y-50,vx:rnd(-.2,.2),vy:rnd(-.6,-.2),l:30,L:30,c:pick(['#b45cff','#d690ff','#6c6873']),s:1,g:0});
 if(p.eyesV&&!p.lie){ctx.globalCompositeOperation='lighter';glow(x,y-30,8,'#c77dff',.29);ctx.globalCompositeOperation='source-over'}
 /* Risco de Ruptura lido no corpo: aura cresce, veias acendem, vapor sobe; perto de romper a aura fica rubra e o coração bate */
 const rk=clamp(p.risk/100,0,1);if((rk>.08||G.riskShow)&&!p.necro){const hot=rk>=.76,warn=p.ten>=30&&p.risk+pulseRisk(p)>=100&&G.scene?.combat&&!G.scene.noPulse&&skillReady(p),pu=hot?.7+.3*Math.sin(G.t*.45):1;
  ctx.globalCompositeOperation='lighter';glow(x,y-18,10+rk*18,hot?'#ff4a8a':'#b45cff',(.1+rk*.38)*pu);ctx.globalCompositeOperation='source-over';
  if(!p.lie){const nV=Math.round(rk*12);for(let i=0;i<nV;i++){const vx=Math.round(x+((i*37+(G.t>>(hot?1:3)))%13)-6),vy=Math.round(y-6-((i*53)%32));ctx.fillStyle=(G.t+i*3)%8<4?'#f0d0ff':(hot?'#ff6aa0':'#b45cff');ctx.fillRect(vx,vy,1,2)}}
  if(G.t%Math.max(2,Math.round(10-rk*8))===0)part({x:x+rnd(-6,6),y:y-rnd(8,34),vx:rnd(-.2,.2),vy:-rnd(.3,.8),l:20,L:20,c:hot?pick(['#ff8aa0','#ffffff']):pick(['#b45cff','#e5b8ff']),s:1,g:0,add:1});
  if(hot&&G.t%32===0)sfx.riskTick(rk);
  if(warn&&(G.t>>2)&1&&!p.lie){const fr=frameOf(p);ctx.save();ctx.globalAlpha=.4;ctx.translate(x,y);if(p.flip)ctx.scale(-1,1);ctx.drawImage(silhouette(fr,'#ffd0e8'),-fr.width/2,-FY);ctx.restore()}}}
function drawActors(sc,extra){sortDraw(sc.actors,extra)}

/* ---------- jogador ---------- */
/* Uma ação de cada vez. As janelas contam só os quadros de controle. */
// A prévia de Ruptura e o golpe consomem o mesmo valor antes de limpar follow.
function pulseRisk(p){return p.follow>0?12:24}
const Manoeuvre=(()=>{
 const times=['skillCd','iframe','dashCd','stun','hurtT','pdCd','riposte','parryCd','comboWin','follow','stepWindow','turnFlash'];
 const rollSpeed=[0,2.2,2.7,3.4,4.2,4.4,4.9,5.4,6,6.4];
 const beats=[null,{duration:14,power:1,reach:14},{duration:14,power:1.18,reach:16},{duration:16,power:2.85,reach:17},{duration:18,power:3.3,reach:0}];
 function direction(){
  if(stickV.on&&Math.hypot(stickV.x,stickV.y)>.22)return [stickV.x,stickV.y];
  return [+inp.h('right')-inp.h('left'),+inp.h('down')-inp.h('up')]
 }
 function roll(p,sc,x,y){
  const norm=Math.hypot(x,y)||1;p.dvx=x/norm;p.dvy=y/norm;setFacing(p,x,y);
  Object.assign(p,{dashT:9,stepWindow:10,iframe:Math.max(16,p.iframe),dashCd:c1Gear()==='shoes'?18:24,
   atkT:0,combo:0,comboWin:0,chg:0,guard:false,guardAge:0,counter:false});
  inp.eat('dash');sfx.dash();G.stats.dashes++;
  burst(p.x,p.y-2,8,['#cfd6e4','#8d8a94'],1.2)
 }
 function strike(p,sc,x,y,spin){
  const chain=p.atkT>0||p.comboWin>0;
  p.combo=spin?4:chain&&p.combo<3?p.combo+1:1;
  p.counter=p.riposte>0;p.riposte=0;p.guard=false;p.guardAge=0;
  p.atkT=beats[p.combo].duration;p.comboWin=0;
  if(x||y)setFacing(p,x,y);
  move(p,p.fx*(p.counter?7:3),p.fy*(p.counter?7:3),sc);
  p.sq=-.55;
  if(spin)G.stats.spins=(G.stats.spins||0)+1;
  p.weapon?sfx.pipe():sfx.swing()
 }
 function advance(p,sc,free,x,y){
  for(const key of times)if(p[key]>0)p[key]--;
  p.risk=Math.max(0,p.risk-.07);
  if(p.dot&&p.hp>p.hpMax*.3)p.hp=Math.max(p.hpMax*.3,p.hp-.013);
  G.stats.maxTen=Math.max(G.stats.maxTen,p.ten);
  const act=sc.combat&&free&&!p.stun;
  if(act&&!sc.mal){
   if(p.skillCd>0)pressed.pulse=false;
   takeBuffered('dash',!p.dashT&&!p.dashCd);
   takeBuffered('atk',!p.dashT&&p.atkT<=5&&!(inp.p('dash')&&!p.dashCd));
   takeBuffered('pulse',!p.dashT&&!p.skillCd)
  }
  if(p.dashT>0){
   if(CombateMeiryo.active(sc)&&act)CombateMeiryo.turn(p,x,y);
   const speed=rollSpeed[p.dashT--];
   move(p,p.dvx*speed,p.dvy*speed,sc);p.guard=false;
   if(!(p.dashT%2))ghost(p);
   p.moving=true;p.anim++;return
  }
  if(p.atkT>0){
   if(--p.atkT===9&&p.combo)doHit(p,sc);
   if(!p.atkT){p.comboWin=p.combo<3?14:0;if(!p.comboWin)p.combo=0;p.counter=false}
  }
  if(act&&inp.p('dash')&&!p.dashCd){
   if(!x&&!y){x=p.fx;y=p.fy}roll(p,sc,x,y);return
  }
  if(act){
   const spin=p.chg>=30&&!inp.h('atk');
   p.chg=inp.h('atk')?(p.chg||0)+1:0;
   if(p.chg===30)sfx.blip();
   if(spin||inp.p('atk')&&p.atkT<=4){
    pending.delete('atk');strike(p,sc,x,y,spin)
   }else if(inp.p('pulse')&&!sc.noPulse&&skillReady(p)){
    inp.eat('pulse');doPulse(p,sc)
   }
  }else p.chg=0;
  // Permite encerrar a recuperação de um golpe já desferido com uma guarda manual.
  if(act&&CombateMeiryo.active(sc)&&p.atkT>0&&p.atkT<=4&&inp.h('guard')&&!p.chg){
   p.atkT=0;p.comboWin=0;p.combo=0;p.counter=false
  }
  const guard=!!(act&&!p.atkT&&inp.h('guard')&&!p.chg);
  if(guard&&!p.guard&&sc.crise)sc.crise.guard=10;
  p.guard=guard;p.guardAge=guard?(p.guardAge||0)+1:0;
  p.strain=clamp((p.strain||0)+(guard?.14:-.8),0,100);
  if(p.atkT>5){p.moving=false;return}
  const len=Math.hypot(x,y),stride=Math.min(1,len)*(sc.speedMul||1);
  p.moving=len>0&&free&&!p.stun;
  if(!p.moving)return;
  const speed=p.speed*(guard?.45:1)*stride;
  move(p,x/len*speed,y/len*speed,sc);if(!guard)setFacing(p,x,y);
  p.anim+=stride<.6?.6:1;if((p.anim|0)%20===0)sfx.step()
 }
 function intercept(p,x,y){
  if(!p.guard||p.id==='estein'||p.parryCd>0||!p.guardAge||p.guardAge>8)return false;
  const dx=x-p.x,dy=y-p.y+10;
  if(dx*p.fx+dy*p.fy<-.3*Math.hypot(dx,dy))return false;
  p.riposte=35;p.iframe=12;p.parryCd=35;p.strain=0;
  p.ten=Math.min(100,p.ten+10);p.risk=Math.max(0,p.risk-12);
  G.stats.parries=(G.stats.parries||0)+1;
  G.hitstop=5;sfx.deflect();addWord('APAROU',p.x,p.y-50,'#94fff3');
  burst(p.x+p.fx*11,p.y-17,12,['#b8fff0','#fff9cb'],2,15,1);return true
 }
 function resolve(p,sc){
  if(!sc.targets)return;
  const spin=p.combo===4,heavy=p.combo>=3||p.counter,b=beats[p.combo]||beats[1],w=p.weapon?5:0;
  const reach=b.reach+(spin?0:w),x=p.x+p.fx*reach,y=p.y-10+p.fy*reach*.74;
  const radius=spin?34:(heavy?16:12)+w;
  const power=pwr()*(sc.crise?.fx?1+.36*(shibuya().core||0):1)*(p.counter?2.1:b.power);
  let hits=0;
  for(const target of sc.targets()){
   if(dist(x,y,target.x,target.y)>=radius+target.r)continue;
   target.hit(power,heavy);hits++
  }
  if(spin)sc.rings?.push({x,y,r:8,max:38,c:'#ffe8b0'});
  if(!hits)return;
  if(sc.crise)Cerco.impact(sc,x,y);
  if(CombateMeiryo.active(sc))CombateMeiryo.impact(p,x,y,heavy);
  if(p.counter)addWord('CONTRA-ATAQUE',p.x,p.y-51,'#a6ffef');
  G.hitstop=Math.max(G.hitstop,heavy?6:p.weapon?4:3);p.sq=1;
  shake(heavy?2.8:1.3,heavy?10:6,p.fx,p.fy);
  p.ten=Math.min(100,p.ten+(heavy?7:4));G.stats.hits++;
  if(p.combo===3||p.counter)p.follow=21;
  if(p.weapon)sfx.pipeHit(heavy);else heavy?sfx.heavy():sfx.hit();
  burst(x,y,heavy?14:7,p.counter?['#9dffdf','#eeffff']:['#ffffff','#fff2a8','#cfd6e4'],heavy?2.4:1.6,14,1);
  if(heavy)fxGet('w','',x,y,'#fff',1);POST.hit(x,y,heavy?1:.45)
 }
 function pulse(p,sc){
  if(p.ten<30){sfx.fizzle();addWord('SEM TENSÃO',p.x,p.y-48,'#bbb');return}
  const linked=p.follow>0,radius=linked?66:52;
  p.risk+=pulseRisk(p);p.follow=0;p.skillCd=24;p.shockStart=G.t;p.ten-=30;
  G.stats.pulses++;sc.rings?.push({x:p.x,y:p.y-10,r:6,max:radius,c:linked?'#80ffd7':'#e0ccff'});
  sfx.violet(1);shake(2,8);G.hitstop=Math.max(G.hitstop,4);POST.wave(p.x,p.y-10,1.4);p.sq=1;
  burst(p.x,p.y-12,22,['#d690ff','#ffffff','#9fe8ff'],2.8,20,1);
  if(sc.hz)sc.hz=sc.hz.filter(h=>{
   if(h.k!=='fb'||h.ref||!h.init||dist(h.x,h.y,p.x,p.y)>=radius+4)return true;
   if(sc.phase===3&&G.name==='yard')return true;
   burst(h.x,h.y,10,['#fff2a8','#ffd23a'],1.8);return false
  });
  for(const t of sc.targets?.()||[])if(dist(p.x,p.y-10,t.x,t.y)<radius+t.r)t.hit(linked?2:1,false,true);
  if(p.risk<100)return;
  p.risk=52;G.stats.rupt++;addWord('RUPTURA!',p.x,p.y-56,'#e5b8ff');
  hurt(12,p.x,p.y-10,{force:true,self:true});p.stun=40;shake(5,20);flash('#b45cff',.5)
 }
 function signs(p){
  if(!p||p.dead||G.cut||!G.scene?.combat||p.id==='estein'||G.name==='a3kaiser')return;
  const bar=p.riposte>0?p.riposte/35:p.guard?1-p.strain/100:0;
  if(!bar)return;
  const x=Math.round(p.x)-12,y=Math.round(p.y)-42;
  ctx.save();ctx.fillStyle='#170e2a';ctx.fillRect(x-1,y-1,26,4);
  ctx.fillStyle=p.riposte>0||p.guardAge<=8&&!p.parryCd?'#86ffe2':bar<.3?'#ff7261':'#f4ca85';
  ctx.fillRect(x,y,Math.round(24*bar),2);ctx.restore()
 }
 return {direction,advance,resolve,intercept,pulse,signs}
})();
function updPlayer(sc){
 const p=P;
 if(p.goal){stepGoal(p);return}
 if(p.shv){
  const s=p.shv,k=ease(++s.t/s.T);move(p,s.sx+(s.x-s.sx)*k-p.x,s.sy+(s.y-s.sy)*k-p.y,sc);
  p.moving=false;if(s.t>=s.T)p.shv=null;return
 }
 const free=!G.cut&&!dlg.on&&!G.cine&&!p.lie&&!p.crouch&&!G.menu&&!p.dead;
 let [x,y]=free?Manoeuvre.direction():[0,0];
 if(sc.noBack&&x<0){x=0;sc.onBack?.()}
 Manoeuvre.advance(p,sc,free,x,y)
}
function doHit(p,sc){Manoeuvre.resolve(p,sc)}
function doPulse(p,sc){Manoeuvre.pulse(p,sc)}
function hurt(dmg,sx,sy,o={}){const p=P;if((!o.force&&(G.cut||G.t<G.safeUntil||G.fade>.05))||p.dead)return false;if(typeof DEV!=='undefined'&&DEV.god)return false;
 if(p.iframe>0&&!o.force){if(CombateMeiryo.active(G.scene)?CombateMeiryo.evade(p,G.scene):p.dashCd>10&&!p.pdCd){p.ten=Math.min(100,p.ten+12);G.stats.perfect++;if(G.scene?.crise)Cerco.awaken(G.scene);addWord('ESQUIVA PERFEITA!',p.x,p.y-52,'#9fe8ff');sfx.perfect();p.pdCd=24;G.slow=22}return false}
 if(!o.self&&!o.force&&p.id!=='estein'){
  const area=areaLevel(G.scene),diff=area-progView().lv;
  const scale=G.name==='a3malik'?2.45:G.name==='c2reactor'?2.05:G.scene?.q&&!G.scene.q.dead?2.15:G.name==='yard'?1.32:area>=20?2:area>=10?1.6:area>=5?1.34:1;
  dmg*=scale*clamp(1+diff*.055,.68,1.32)
 }
 if(!o.self&&!o.force&&Manoeuvre.intercept(p,sx,sy))return false;
 if(p.guard&&!o.self&&!o.force&&p.id!=='estein'){
  p.strain=Math.min(100,(p.strain||0)+23);
  if(p.strain>=100){
   p.stun=28;p.guard=false;p.strain=45;addWord('GUARDA QUEBRADA',p.x,p.y-56,'#ff8c70')
  }
 }
 if(p.guard&&!o.self&&!o.force){dmg*=p.id==='estein'? .4 : c1Gear()==='guard'? .25 : .35;p.risk=Math.min(100,p.risk+5);addWord('GUARDA',p.x,p.y-52,'#bfe9ff')}
 dmg=Math.max(1,Math.round(dmg));p.hp-=dmg;G.stats.taken+=dmg;p.iframe=40;p.hurtT=18;if(!o.self)p.risk=Math.min(100,p.risk+dmg*.5);
 const a=Math.atan2(p.y-sy,p.x-sx);for(let i=0;i<5;i++)move(p,Math.cos(a)*2,Math.sin(a)*2);
 shake(3,12,Math.cos(a),Math.sin(a));G.hitstop=Math.max(G.hitstop,4);sfx.hurt();burst(p.x,p.y-14,10,['#ff5a5a','#8d8a94'],1.6);addNum(Math.round(dmg),p.x,p.y-44,'#ff6b6b');
 if(p.hp<=0){p.hp=0;p.dead=true;G.scene.onDeath&&G.scene.onDeath()}return true}
