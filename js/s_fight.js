/* =====================================================================
   s_fight.js — corredor em chamas, fuga pelo pátio, a barreira,
   o teto desabou, Voto de Sacrifício e despertar
   (ritmo), despertar e Pulso Exponencial jogável.
   PLUG: sprites finais do executor em sprites.js (DRG.*), Brasas em enemies.js.
   ===================================================================== */
const D={};
function resetDragon(){Object.assign(D,{x:280,y:96,hx:280,hy:150,tx:280,ty:150,mouth:0,mt:0,wing:0,wingK:0,hp:500,max:500,cd:120,arm:null,gone:false,stag:0,floorMsg:false,fly:false,alive:true,vy:0,eye:0})}
/* antes do despertar as escamas seguram (só pontos abertos ferem de verdade, e a barra não passa de 70%); depois, cada golpe conta */
/* telegraphs do pátio (sopro, pisões, rochas, cauda, estilhaços, sombras seguras): também na máscara de proteção */
function corTele(sc){for(const hz of sc.hz){if(hz.k==='panel'){const k=hz.t/hz.tele;ctx.globalAlpha=.25+k*.5;ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(hz.x,hz.y,hz.r*k,hz.r*.5*k,0,0,6.3);ctx.fill();ctx.globalAlpha=1;if(k>.5)ctx.drawImage(P2.panel,Math.round(hz.x-17),Math.round(hz.y-(1-k)*120-10))}
   if(hz.k==='boom'){ctx.strokeStyle=(hz.t>>2)&1?'#ff5a2a':'#ffd23a';ctx.beginPath();ctx.ellipse(hz.x,hz.y,hz.r,hz.r*.6,0,0,6.3);ctx.stroke()}}}
function yardTele(sc){
  for(const h of sc.hz){if(h.t<0)continue;const a=.35+.25*Math.sin(G.t*.5);
   if(h.k==='lane'){if(h.t<h.tele){const k=h.t/h.tele;ctx.globalAlpha=a*.4;ctx.fillStyle='#ff9f1a';ctx.fillRect(h.x,h.y,h.w,h.h);ctx.globalAlpha=.5;ctx.fillStyle='#ff4a1a';ctx.fillRect(h.x,h.y,h.w,Math.round(h.h*k));ctx.globalAlpha=1;ctx.fillStyle='#fff6c8';ctx.fillRect(h.x,h.y,2,h.h);ctx.fillRect(h.x+h.w-2,h.y,2,h.h);text('!',h.x+h.w/2,h.y+4,'#ffffff',1,'c');ctx.strokeStyle='#ffd23a';ctx.lineWidth=1;ctx.strokeRect(h.x+.5,h.y+.5,h.w-1,h.h-1);for(let y=h.y+((G.t*2)%12);y<h.y+h.h;y+=12){ctx.fillStyle='rgba(255,240,170,.55)';ctx.fillRect(h.x+3,y,h.w-6,1)}}else{ctx.globalAlpha=.8;ctx.fillStyle='#ffcf3a';ctx.fillRect(h.x,h.y,h.w,h.h);ctx.globalAlpha=.95;ctx.fillStyle='#fff6c8';ctx.fillRect(h.x+9,h.y,h.w-18,h.h);ctx.globalAlpha=1}}
   if(h.k==='gf'){ctx.globalAlpha=.25*(1-h.t/h.life);ctx.fillStyle='#ff5a1a';ctx.fillRect(h.x,h.y,h.w,h.h);ctx.globalAlpha=1}
   if(h.k==='slam'&&h.t<h.tele){ART.target(h.x,h.y,h.r,h.r*.6,h.t/h.tele,'#ffae42');ctx.fillStyle='rgba(255,90,42,.9)';ctx.fillRect(Math.round(h.x-h.r),Math.round(h.y),h.r*2,1);ctx.fillRect(Math.round(h.x),Math.round(h.y-h.r*.6),1,Math.round(h.r*1.2));ctx.strokeStyle='#ff5a2a';ctx.lineWidth=1;ctx.globalAlpha=.85;ctx.beginPath();ctx.ellipse(h.x,h.y,h.r,h.r*.6,0,0,6.3);ctx.stroke();ctx.globalAlpha=a*.5;ctx.fillStyle='#ff5a2a';ctx.beginPath();ctx.ellipse(h.x,h.y,h.r*(h.t/h.tele),h.r*.6*(h.t/h.tele),0,0,6.3);ctx.fill();ctx.globalAlpha=1;if(h.t>12){for(let q=0;q<3;q++){ctx.fillStyle=q<h.defl?'#9fe8ff':'#2a2440';ctx.fillRect(Math.round(h.x-8+q*6),Math.round(h.y-h.r*.6-8),4,4)}}}
   if(h.k==='rock'&&h.t<h.tele){const k=h.t/h.tele;ctx.strokeStyle='rgba(255,210,58,.8)';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(h.x,h.y,h.r,h.r*.6,0,0,6.3);ctx.stroke();ctx.globalAlpha=.25+k*.5;ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(h.x,h.y,h.r*k,h.r*.6*k,0,0,6.3);ctx.fill();ctx.globalAlpha=1;if(k>.55)ctx.drawImage(PROP.chunk[(h.x|0)%3],Math.round(h.x-8),Math.round(h.y-(1-k)*160-14))}
   if(h.k==='drop'){const k=h.t/h.tele;ctx.globalAlpha=.3+k*.5;ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(h.x,h.y,9*k,4*k,0,0,6.3);ctx.fill();ctx.globalAlpha=1;ctx.drawImage(ESPR.lasca[0],Math.round(h.x-ESPR.lasca[0].width/2),Math.round(h.y-ESPR.lasca[0].height-(1-k)*170))}
   if(h.k==='ring'){ctx.strokeStyle='rgba(255,240,170,.85)';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(h.x,h.y,h.r,h.r*.6,0,0,6.3);ctx.stroke()}
   if(h.k==='tail'){if(h.t<h.tele){ctx.globalAlpha=a*.5;ctx.fillStyle='#ff5a2a';ctx.fillRect(0,h.y-12,AR.W,24);ctx.globalAlpha=1;for(let x=(G.t*3*h.dir)%24;x<AR.W;x+=24)text(h.dir>0?'▸':'◂',x<0?x+AR.W:x,h.y-3,'#ffd23a',1,'c')}else{ctx.fillStyle='#c8941a';ctx.beginPath();ctx.ellipse(h.sx,h.y-6,26,9,0,0,6.3);ctx.fill();ctx.fillStyle='#fff6b8';ctx.fillRect(Math.round(h.sx-20),Math.round(h.y-12),40,2)}}
   if(h.k==='beam'&&D.alive){const k=Math.min(1,h.t/(h.T*.7));ctx.strokeStyle='rgba(61,255,156,.75)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(D.hx,D.hy+2);ctx.lineTo(D.hx+(h.x-D.hx)*k,D.hy+2+(h.y-D.hy-2)*k);ctx.stroke();ctx.fillStyle='#3dff9c';ctx.fillRect(Math.round(D.hx+(h.x-D.hx)*k)-1,Math.round(D.hy+2+(h.y-D.hy-2)*k)-1,3,3)}
   if(h.k==='boom'){ctx.strokeStyle=(h.t>>2)&1?'#ff5a2a':'#ffd23a';ctx.beginPath();ctx.ellipse(h.x,h.y,h.r,h.r*.6,0,0,6.3);ctx.stroke()}
   if(h.tele&&h.t<h.tele&&h.t>h.tele-12&&(G.t>>1)&1){ctx.strokeStyle='#ffffff';ctx.lineWidth=2;if(h.k==='lane')ctx.strokeRect(h.x+.5,h.y+.5,h.w-1,h.h-1);else if(h.k==='tail')ctx.strokeRect(.5,h.y-12.5,AR.W-1,24);else if(h.r){ctx.beginPath();ctx.ellipse(h.x,h.y,h.r,h.r*.6,0,0,6.3);ctx.stroke()}}}
  /* leitura do perigo no chão: o que vai cair cresce e pisca mais rápido perto do impacto */
  if(sc.bigTele){const b=sc.bigTele,k=b.t/b.T,bl=k>.7&&(G.t>>1)&1;ctx.globalAlpha=.25+k*.35;ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(b.x,b.y,b.r*k,b.r*.5*k,0,0,6.3);ctx.fill();ctx.globalAlpha=1;ctx.strokeStyle=bl?'#ffffff':'#ff5a2a';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(b.x,b.y,b.r,b.r*.5,0,0,6.3);ctx.stroke()}
  if(sc.fall)for(const f of sc.fall){if(f.t<0)continue;const k=Math.min(1,f.t/f.T);ctx.globalAlpha=.2+k*.5;ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(f.x,f.y,12*k+3,5*k+1,0,0,6.3);ctx.fill();ctx.globalAlpha=1;if(k>.5)ctx.drawImage(PROP.chunk[(f.x|0)%4],Math.round(f.x-8),Math.round(f.y-(1-k)*150-14))}
  if(sc.phase===2&&!G.cut&&D.alive){const on=!sc.haru.down&&dist(P.x,P.y,sc.haru.x,sc.haru.y)<60;for(let i=0;i<3;i++){const k=((G.t*.04+i/3)%1);ctx.globalAlpha=(on?.85:.35)*(1-k);ctx.fillStyle=on?'#ffd23a':'#8a8478';const x=Math.round(60-k*36),y=296;ctx.fillRect(x,y-6,2,2);ctx.fillRect(x-2,y-4,2,2);ctx.fillRect(x-4,y-2,2,2);ctx.fillRect(x-2,y,2,2);ctx.fillRect(x,y+2,2,2)}ctx.globalAlpha=1}
  /* durante o aviso do sopro, a sombra segura atrás de cada cobertura acende no chão */
  if(sc.hz.some(z=>z.k==='lane'&&z.t<z.tele))for(const c of sc.covers)if(!c.dead){const p=.18+.1*Math.sin(G.t*.3);ctx.globalAlpha=p;ctx.fillStyle='#7fe0ff';ctx.fillRect(c.x,c.base-4,c.w,40);ctx.globalAlpha=.7;ctx.fillRect(c.x,c.base+35,c.w,1);ctx.globalAlpha=1}
}
function dmgDragon(n,x,y,weak){if(D.hp<=0)return;const sc=G.scene,aw=sc&&sc.phase===4,dm=Math.min(D.hp,Math.round((aw?n*(weak?1.3:1):n*(weak?1:.35))*10)/10);D.hp-=dm;addNum(dm,x+rnd(-4,4),y,aw?'#e5b8ff':'#fff2a8');D.stag+=dm;if(typeof POST!=="undefined")POST.hit(x,y,aw?1:.5);
 if(!aw&&D.hp===0&&!D.floorMsg){D.floorMsg=true;D.cd+=120;addWord('ESCAMAS QUEBRADAS',x,y-14,'#ffd23a')}
 if(aw&&D.hp<=0&&sc.finale)sc.finale();
 if(D.stag>=(aw?40:14)){D.stag=0;D.cd+=45;addWord('RECUOU',D.hx,D.hy-20,'#fff');shake(2,10);D.hy-=6}}
const FIRES=[[40,118],[130,116],[210,120],[360,118],[470,116],[530,120],[90,168],[500,214],[180,236]];
const RUBS=[[130,190,3],[150,256,4],[56,250,5],[236,214,2],[330,236,4],[404,196,3],[262,290,1],[452,246,5],[196,300,0]];
function arenaProps(){return[propObj(PROP.locker,420,232,{base:270}),propObj(PROP.locker,452,234,{base:272}),propObj(PROP.desk[1],360,290),propObj(PROP.desk[0],500,206),propObj(PROP.desk[1],30,180),propObj(PROP.crate,20,282,{base:300})]}
function drawArena(sc){ctx.drawImage(MeiryoArt.bg('gym',true),0,0);Rupture.scars(sc);
 const g=ctx.createLinearGradient(0,0,0,30);g.addColorStop(0,sc.crack?'#6a4a14':'#1a1a24');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,AR.W,30);
 if(sc.crack)rift(280,10,420*sc.crack,sc.crack,'#ffd23a','#f2c230',false,7);
 for(const[x,y]of FIRES){const f=Math.sin(G.t*.3+x)*2;ctx.fillStyle='#ff9f1a';ctx.beginPath();ctx.moveTo(x-6,y+4);ctx.lineTo(x,y-11-f);ctx.lineTo(x+6,y+4);ctx.fill();ctx.fillStyle='#fff2a8';ctx.beginPath();ctx.moveTo(x-3,y+4);ctx.lineTo(x,y-4-f);ctx.lineTo(x+3,y+4);ctx.fill()}
 if(sc.crater){
  ctx.save();ctx.globalCompositeOperation='lighter';
  glow(280,161,67,'#742394',.15+.04*Math.sin(G.t*.06));
  ctx.restore();

 }}
function deathMenu(sc,retry){G.cut=true;G.stats.deaths++;P.lie=true;sfx.scream();shake(5,20);setTimeout(()=>{if(G.scene===sc&&P.dead)openMenu({title:P.id==='estein'?'ESTEIN CAIU':'HAKKAI CAIU',sub:G.name==='a3dune'?'SORA AINDA PRECISA DE VOCÊ.':G.name==='yard'?'O EXECUTOR NÃO PARA.':'TENTE OUTRA VEZ.',items:[{t:'TENTAR DE NOVO',fn:()=>{resetPlayerFlags();P.hp=Math.max(P.hp,100);P.dead=false;retry()}},{t:'TÍTULO',fn:()=>go('title')}]})},900)}
function heal(n){P.hp=Math.min(P.hpMax,P.hp+n);addWord('+'+n+' HP',P.x,P.y-50,'#6aff8a');sfx.ok()}

/* ---------------- 6.1 — CORREDOR EM CHAMAS ---------------- */
/* 3 colegas presos (não o Kuro, que evacua outros): a contagem fica no objetivo e vai para a tela final */
function corObj(){
 const task=G.prog.haruExit?'Saia pela Ala B':P.weapon?'Haru · 2-A a leste':'Pegue o cano a oeste';
 obj(task+' · salvos '+progView().saved+'/3')
}
SCN.corridor={enter(a){
 if(a.resume&&this.ints){
  resetPlayerFlags();this.hz=[];this.ep=[];arriveAt(a.resume==='studio'?[561,111,0,-14]:a.east?C1WAY.east:a.resume==='sala_2b'?C1WAY.annex:C1WAY.west);
  this.actors=this.actors.filter(a=>a.id!=='haru');c1Attach(this);
  G.hud=true;G.cut=false;camSnap(this,P.x,P.y-30);fadeTo(0,14);corObj();return
 }
 if(!a.retry)G.prog.haruExit=false;resetPlayerFlags();const sc=this;sc.combat=true;sc.mapW=COR.W;sc.mapH=COR.H;sc.bounds={x:8,y:104,w:COR.W-16,h:142};sc.solids=[];sc.en=[];sc.ep=[];sc.hz=[];sc.rings=[];
  P.dirty=true;P.hp=a.retry?hpBase():Math.max(P.hp,80);P.weapon=!!(a.retry&&(G.ck?.weapon||shibuya().pipe));sc.blur=a.retry?0:1;sc.lockR=null;sc.lockL=null;sc.rescuing=null;
  sc.waves=[{x:200,s:[['brasa',300,140],['brasa',300,220]]},{x:400,s:[['brasa',540,130],['brasa',540,230],['brasa',260,180]]},{x:600,s:[['brasa',740,140],['maior',760,200],['brasa',470,210]]},{x:720,s:[['lasca',860,150],['brasa',860,230],['brasa',600,140]]},{x:830,s:[['brasa',960,140],['lasca',950,220],['maior',700,190]]}].map(w=>Object.assign(w,{on:false,done:shibuya().cleared.includes(w.x)}));
  sc.jets=[{x:300,t:0},{x:640,t:80}];sc.doors=[{x:330,who:'st1',hp:3},{x:540,who:'st2',hp:3},{x:760,who:'st3',hp:3},{x:900,who:'haru',hp:4}].map(d=>Object.assign(d,{open:false,saved:false,prog:0}));
  for(const d of sc.doors)if(shibuya().saved.includes(d.who)||d.who==='haru'&&G.prog.haruExit)d.saved=d.open=true;
  sc.leftWarn=false;sc.kuroDone=!!shibuya().kuro;sc.baseHint='';
  sc.pipe={x:120,y:208,got:P.weapon};sc.photo={x:610,y:226,got:false};sc.page={x:700,y:236,got:G.col.pages.includes(3)};sc.panelT=200;
  sc.studs=[];sc.actors=[P];P.x=(a.east??G.prog.haruExit)?880:40;P.y=190;c1Attach(sc);P.face='s';P.flip=false;camSnap(sc,P.x,P.y);A.loop('fire');G.hud=true;
  sc.ints=[{x:sc.pipe.x,y:sc.pipe.y,r:18,label:'Pegar o cano de ferro',off:sc.pipe.got,fn:()=>sc.takePipe()},{x:sc.photo.x,y:sc.photo.y,r:16,label:'Foto no chão',fn:()=>sc.takePhoto()},{x:sc.page.x,y:sc.page.y,r:16,label:'Folha de papel',off:sc.page.got,fn:()=>sc.takePage()}];
  corridorDoors(sc);Rupture.restore(sc);
  if(shibuya().side==='door'||shibuya().radio)sc.baseHint='ATALHO · ALA B A OESTE';
  if(a.retry){G.fade=1;fadeTo(0,20);G.cut=false;MUS.play('hunt');corObj();hudTutorial()}else sc.intro()},
 async intro(){const sc=this;G.cut=true;P.lie=true;P.lieR=Math.PI/2;A.loop('tinnitus');G.fade=1;await fadeTo(0,60);
  await narr('Zumbido. Fumaça. Cabelo queimado.');
  P.lie=false;P.lieR=null;shake(2,20);sfx.hurt();await narr('Ele só procurou a cor laranja.');
  (async()=>{for(let i=0;i<900&&G.scene===sc;i++){sc.blur=1-i/900;await wait(1)}sc.blur=0;A.stop('tinnitus')})();MUS.play('hunt');
  G.cut=false;corObj();await hudTutorial();toast('Três colegas presos nas salas. Dá pra salvar todos.');sc.baseHint=TOUCH?'':'Z GOLPE (SEGURE: GIRO) · X ESQUIVA · C PULSO · SHIFT GUARDA'},
 async takePipe(){const sc=this;sc.pipe.got=true;sc.ints[0].off=true;P.weapon=true;shibuya().pipe=true;corObj();c1Save();sfx.heavy();addWord('CANO DE FERRO',P.x,P.y-52,'#c8ccd8');await narr('Um cano solto do teto. Pesado, quente. Serve.');toast('Cano de ferro: mais alcance. Segure GOLPE para girar.')},
 async takePhoto(){this.ints[1].off=true;this.photo.got=true;await narr('A foto da turma. Kuro fazendo careta.');gotMem(1)},
 async takePage(){this.ints[2].off=true;this.page.got=true;await narr('Uma página chamuscada.');gotPage(3)},
 onDeath(){deathMenu(this,()=>go('corridor',{retry:true}))},
 targets(){const sc=this,L=enemyTargets(sc);for(const d of sc.doors)if(!d.open&&Math.abs(P.x-(d.x+21))<34&&P.y<136)L.push({x:d.x+21,y:110,r:14,hit:n=>sc.hitDoor(d,n)});return L},
 hitDoor(d,n){if(d.open||G.cut)return;
  if(d.who==='haru'&&this.en.some(e=>!e.dead)){addWord('PROTEJA A PORTA',P.x,P.y-53,'#ffcf8a');return}
  if(d.who==='haru'&&!this.leftWarn&&progView().saved<SAVED_T){this.leftWarn=1;bark('hakkai','— Ainda tem gente presa lá atrás...',140)}if(!P.weapon){if(!d.warn){d.warn=1;addWord('EMPERRADA',d.x+21,92,'#cfd6e4')}sfx.hit();return}d.hp-=n;sfx.heavy();shake(2,6);burst(d.x+21,100,8,['#a8845e','#5e4630'],1.6,18,2,.05);
  if(d.hp<=0){d.open=true;sfx.rubble();burst(d.x+21,96,20,['#a8845e','#5e4630','#a8c0d0'],2.2,26,2,.06);if(d.who==='haru')this.foundHaru(d);else Rupture.unlock(this,d)}},
 update(){const sc=this;updPlayer(sc);updActors(sc);updInts(sc);updEnemies(sc);Rupture.knock(sc);c1Follow(sc);camFollow(sc,P.x,P.y-30,.1);
  for(const w of sc.waves){if(!w.on&&!w.done&&sc.lockR==null&&P.x>w.x&&P.x<=w.x+(w.x===830?150:96)&&!G.cut){w.on=true;sc.lockR=w.x+150;sc.lockL=w.x===830?822:w.x-110;for(const[t,x,y]of w.s)spawnEnemy(sc,t,x,y);sfx.roar();shake(2,20);addWord('BRASAS!',P.x,P.y-56,'#ffd23a')}
   if(w.on&&!w.done&&!sc.en.length&&!sc.rescuing){w.done=true;c1RememberWave(w);sc.lockR=sc.lockL=null;heal(6)}}
  if(sc.lockR!=null){if(P.x>sc.lockR)P.x=sc.lockR;if(P.x<sc.lockL)P.x=sc.lockL}
  for(const j of sc.jets){if(shibuya()['valve'+(j.x===300?0:1)]){j.tele=j.on=false;continue}j.t=(j.t+1)%170;const on=j.t>=60&&j.t<100;j.on=on;j.tele=j.t>=30&&j.t<60;if(j.tele&&G.t%4===0)part({x:j.x+rnd(-3,3),y:108,vx:0,vy:.6,l:20,L:20,c:'#ffb050',s:1,g:0,add:1});if(on){if(G.t%2===0)for(let k=0;k<3;k++)ember(j.x+rnd(-8,8),rnd(104,246));if(Math.abs(P.x-j.x)<11&&!G.cut)hurt(10,j.x,P.y-10)}}
  if(--sc.panelT<=0&&!G.cut){sc.panelT=rnd(150,240);sc.hz.push({k:'panel',x:clamp(P.x+rnd(-30,50),20,COR.W-20),y:clamp(P.y+rnd(-20,20),110,240),r:15,t:0,tele:54})}
  for(let i=sc.hz.length;i--;){const h=sc.hz[i];h.t++;if(h.k==='panel'&&h.t===h.tele){sfx.rubble();shake(1.5,6,0,1);burst(h.x,h.y,12,['#e8e4d8','#8a8478'],2,20,2,.05);if(dist(P.x,P.y,h.x,h.y)<h.r)hurt(12,h.x,h.y-6);for(const e of sc.en)if(dist(e.x,e.y,h.x,h.y)<h.r)dmgEnemy(sc,e,2,true);sc.hz.splice(i,1)}
   else if(h.k==='boom'&&h.t===h.tele){sfx.explode();shake(3,10);burst(h.x,h.y-8,24,['#fff2a8','#ffd23a','#ff9f1a'],2.6,24,2);if(dist(P.x,P.y,h.x,h.y)<h.r)hurt(14,h.x,h.y);sc.hz.splice(i,1)}}
  for(let i=sc.rings.length;i--;){const r=sc.rings[i];r.r+=3;if(r.r>r.max)sc.rings.splice(i,1)}
  sc.rescuing=null;for(const s of sc.studs){if(s.saved)continue;const d=s.door,near=dist(P.x,P.y,d.x+21,124)<26;if(near&&!P.moving&&!G.cut&&P.atkT===0){sc.rescuing=s;if(!d.ws){d.ws=1;spawnEnemy(sc,'brasa',d.x-60,200);spawnEnemy(sc,'brasa',d.x+100,210)}d.prog+=1/(s.id==='st1'&&shibuya().given?85:180);if(d.prog>=1){s.saved=d.saved=true;if(c1Rescue(s.id))gainXP(25,s.x,s.y-60);c1Save();s.pose=null;s.shiver=false;addWord(C1People[s.id].toUpperCase()+' A SALVO!',s.x,s.y-50,'#6aff8a');sfx.ok();corObj();bark(s.id,({st1:'— Minha irmã tá me esperando!',st2:'— Vi a Haru na 2-A!',st3:'— Vou buscar a lista!'})[s.id],125);walkTo(s,-30,180,1.6).then(()=>{s.hidden=true})}}}
  if(sc.rescuing){const d=sc.rescuing.door;qte('TIRANDO O COLEGA','▮'.repeat(Math.round(d.prog*10))+'▯'.repeat(10-Math.round(d.prog*10)))}else if(QTE&&QTE.a==='TIRANDO O COLEGA')qte(null);
  if(!sc.kuroDone&&P.x>=440&&!G.cut){sc.kuroDone=true;shibuya().kuro=true;sc.kuroScene()}
  if(G.t%3===0)ash();if(G.t%5===0)ember(rnd(cam.x,cam.x+VIEW.w),rnd(104,140));
  if(!G.cut&&!sc.pipe.got&&P.x>200&&!sc.pipeHint){sc.pipeHint=1;toast('O cano de ferro ficou perto da entrada!');}},
 async kuroScene(){const sc=this;G.cut=true;const k=mk('kuro',Math.min(915,P.x+60),110,{face:'d',dirty:true});k.v='d';sc.actors.push(k);for(let i=0;i<3;i++){const s=mk('ped'+(2*i),k.x+i*12,104,{face:'s'});s.flip=true;sc.actors.push(s);walkTo(s,-30,170+i*10,1.4).then(()=>{s.hidden=true})}
  await walkTo(k,k.x-14,150,1.4);k.face='s';k.flip=true;await zoomTo(2,k.x,k.y-20,14,.45);await say('kuro','— Tem gente presa nas salas! Tira quem der!','angry');await say('kuro','— Vou segurar o portão da recepção! Tem dois pequenos lá embaixo!','angry');await zoomReset(12);corObj();
  walkTo(k,-30,180,1.5).then(()=>{k.hidden=true});await narr('Kuro sumiu na fumaça.');G.cut=false},
 async foundHaru(d){const sc=this;G.cut=true;sc.en.forEach(e=>killEnemy(sc,e,true));sc.ep=[];sc.hz=[];obj('');const h=mk('haru',d.x+21,116,{pose:'crouch',shiver:true,v:'f'});sc.actors.push(h);await walkTo(P,d.x+21,138,1.2);P.face='u';
  await narr('Laranja. No canto, encolhida.');await say('haru','— Shin... você veio.','cry');await say('hakkai','— Vem. Segura em mim.','angry');sfx.heavy();await zoomTo(2,P.x,P.y-30,10,.5);shake(2,8,0,1);
  await narr('Ele agarrou o pulso dela e puxou.');sfx.rubble();chunks(P.x+30,P.y-6,14);shake(4,12,1,0);await wait(20);await zoomReset(10);
  await say('haru',progView().saved===3?'— Ouvi o Kuro chamar os três. Vamos pela Ala B.':'— Tem gente batendo nas portas. Eu consigo andar com você.');
  G.prog.haruExit=true;talkOnce('haruSafe',130);
  sc.partner=h;sc.path=[];h.pose=null;h.shiver=false;
  c1Save();corObj();sc.baseHint='ALA B A LESTE · OU VOLTE PELOS COLEGAS';G.cut=false},
 draw(){const sc=this,w=VIEW.w,h=VIEW.h;worldBegin();SCENERY.draw(ENV.cor,'cor');drawAccess(sc);
  for(const d of sc.doors){if(!d.open&&d.who!=='haru'&&Math.abs(P.x-d.x-21)<170){const bob=Math.round(Math.sin(G.t*.15)*2),bx=d.x+21,by=COR.top-76+bob;text(C1People[d.who],bx,by+6,'#ffe6b0',1,'c');ctx.fillStyle='#0a0612';ctx.fillRect(bx-6,by-8,12,11);ctx.fillStyle='#ffe08a';ctx.fillRect(bx-5,by-7,10,9);text('!',bx,by-5,'#8a1a2a',1,'c');if(!d.yell&&Math.abs(P.x-d.x-21)<90){d.yell=1;bark(d.who,'— Socorro! A porta emperrou!',110)}}
   if(!d.open)ctx.drawImage(SCENERY.prop(P2.door,'door'),d.x,COR.top-74+4);else{ctx.fillStyle='#120c0a';ctx.fillRect(d.x+3,COR.top-66,36,66);ctx.globalCompositeOperation='lighter';glow(d.x+21,COR.top-30,24,'#ff7a2a',.4);ctx.globalCompositeOperation='source-over'}if(d.prog>0&&d.prog<1){ctx.fillStyle='#0a0612';ctx.fillRect(d.x+5,COR.top-82,32,4);ctx.fillStyle='#6aff8a';ctx.fillRect(d.x+6,COR.top-81,Math.round(30*d.prog),2)}}
  for(const j of sc.jets){ctx.fillStyle='#4a4e56';ctx.fillRect(j.x-4,0,8,COR.top-8);ctx.fillRect(j.x-7,COR.top-12,14,5);if(j.tele){ctx.globalAlpha=.25+.2*Math.sin(G.t*.6);ctx.fillStyle='#ff9f1a';ctx.fillRect(j.x-10,COR.top+8,20,COR.H-COR.top-28);ctx.globalAlpha=1}
   if(j.on){for(let y=COR.top-8;y<COR.H-20;y+=4){const k=Math.sin(y*.3+G.t*.8)*3;ctx.fillStyle='#ff8a1a';ctx.fillRect(Math.round(j.x-8+k),y,16,4);ctx.fillStyle='#fff2a8';ctx.fillRect(Math.round(j.x-3+k),y,6,4)}}}
  if(!sc.pipe.got){ctx.drawImage(P2.pipe,sc.pipe.x-14,sc.pipe.y-8);if((G.t>>4)&1){ctx.fillStyle='#fff6c8';ctx.fillRect(sc.pipe.x+8,sc.pipe.y-12,1,1)}}
  if(!sc.photo.got)ctx.drawImage(P2.photo,sc.photo.x-9,sc.photo.y-10);if(!sc.page.got){ctx.drawImage(P2.page,sc.page.x-7,sc.page.y-14+Math.sin(G.t*.08)*1.5);ctx.globalCompositeOperation='lighter';glow(sc.page.x,sc.page.y-8,10,'#fff6c8',.4);ctx.globalCompositeOperation='source-over'}
  Rupture.detail(sc);TELE.mark(corTele,sc);
  sortDraw(sc.actors.concat(enemyObjs(sc)));drawEnemyProj(sc);
  for(const r of sc.rings){ctx.strokeStyle=r.c;ctx.globalAlpha=1-r.r/r.max;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(r.x,r.y,r.r,r.r*.7,0,0,6.3);ctx.stroke();ctx.globalAlpha=1}
  if(sc.lockR!=null){for(const lx of[sc.lockL-8,sc.lockR+8]){ctx.globalAlpha=.35+.2*Math.sin(G.t*.2);ctx.fillStyle='#ff9f1a';for(let y=COR.top;y<COR.H-20;y+=6)ctx.fillRect(lx-1+Math.sin(y*.2+G.t*.3)*2,y,3,4);ctx.globalAlpha=1}}
  drawPts();const L=[{x:20,y:119,r:80,a:.82,c:'#ffc379',ca:.16},{x:141,y:62,r:78,a:.74,c:'#ffbd78',ca:.14},{x:960,y:119,r:80,a:.82,c:'#ffc379',ca:.16},{x:P.x,y:P.y-20,r:64,a:.6},{x:930,y:110,r:80,a:.6,c:'#ff9a3a',ca:.25}];for(const j of sc.jets)if(j.on)L.push({x:j.x,y:170,r:70,a:.9,c:'#ff9f1a',ca:.25});for(const e of sc.en)L.push({x:e.x,y:e.y-12,r:30,a:.6,c:'#ffb02a',ca:.12});for(let x=60;x<COR.W;x+=150)L.push({x,y:100,r:50,a:.5,c:'#ff7a2a',ca:.12});
  lighting('rgba(26,10,8,.6)',L);viewBegin();const g=ctx.createRadialGradient(w/2,h/2,40,w/2,h/2,w*.7);g.addColorStop(0,'rgba(30,24,26,0)');g.addColorStop(1,'rgba(30,24,26,.7)');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);fogLayer(G.t*.3,h*.15,.3,120);
  if(P.x<820){ctx.globalCompositeOperation='lighter';glow(w-6,h*.4,30+Math.sin(G.t*.1)*6,'#ff7a1a',.5);ctx.globalCompositeOperation='source-over';text('▸',w-10,h*.4-3,'#ffb050',1,'c')}
  if(sc.blur>0){ctx.globalAlpha=sc.blur*.45;ctx.drawImage(cv,0,0,W,H,2,1,W,H);ctx.drawImage(cv,0,0,W,H,-2,-1,W,H);ctx.globalAlpha=sc.blur*.25;ctx.fillStyle='#e8e4f0';ctx.fillRect(0,0,w,h);ctx.globalAlpha=1}}};

/* ---------------- 6.2 / 6.3 / 6.4 / O PÁTIO ---------------- */
const COVERS=[[96,130,'p'],[448,128,'p'],[250,196,'c'],[372,250,'c']];
SCN.yard={enter(a){resetPlayerFlags();const sc=this;sc.combat=true;sc.mapW=AR.W;sc.mapH=AR.H;sc.bounds={x:12,y:168,w:536,h:154};
  resetDragon();shibuya().scars=[];sc.opening=0;sc.focus=null;sc.aim=null;sc.beam=null;sc.beamT=0;sc.finaleOn=0;sc.hz=[];sc.rings=[];sc.trail=[];sc.en=[];sc.ep=[];sc.crack=1;sc.bar={hp:100,on:false,y:262,x2:204};sc.voto=null;sc.aim=null;sc.crater=false;sc.inClimax=0;sc.gray=0;sc.crk=0;sc.lift=[];sc.col=0;sc.charge=0;sc.imp=0;
  sc.haru=mk('haru',P.x,P.y,{v:'f'});sc.lu=mk('lucios',-30,290);sc.ji=mk('jinichi',-30,300);sc.lu.hidden=sc.ji.hidden=true;sc.actors=[P,sc.haru,sc.lu,sc.ji];
  sc.covers=COVERS.map(([x,y,k])=>{const im=k==='p'?PROP.pillar:Rupture.bench();return{x,y,k,im,hp:2,base:k==='p'?y+56:y+38,w:im.width}});
  sc.solids=RUBS.map(([x,y,i])=>{const im=PROP.chunk[i];return{x:x+2,y:y+im.height-10,w:im.width-4,h:8,rub:true,hp:3,img:im,ix:x,iy:y}}).concat(sc.covers.map(c=>{const s={x:c.x+3,y:c.base-10,w:c.w-6,h:8,cover:c};c.solid=s;return s}));
  sc.props=arenaProps();P.dead=false;P.dirty=true;P.hpMax=hpBase();if(a.retry)P.hp=P.hpMax;P.hp=Math.max(P.hp,1);
  G.hud=true;G.boss=false;G.climax=true;G.climaxBar='ten';G.tenLabel=null;sc.protecting=false;sc.fall=null;sc.bigTele=null;sc.echo=null;sc.erase=null;sc.taught={};A.loop('fire');A.loop('drone');MUS.state('combat');sc.phase=a.phase||2;
  G.bossBar=()=>D.alive&&!D.fly&&!G.cut?{n:'ESCAMAS DO EXECUTOR',hp:D.hp,max:D.max}:null;
  if(sc.phase===2)sc.intro2();else if(sc.phase===4){sc.setup3(true);sc.bar.on=false;sc.lu.hidden=sc.ji.hidden=true;sc.start4(a.vn||0)}else sc.setup3(true)},
 async intro2(){const sc=this;G.cut=true;P.x=500;P.y=290;Object.assign(sc.haru,{x:516,y:294,follow:true,pose:null,down:false});
  Object.assign(D,{eyeA:0,still:true,hy:214,ty:214,hx:280,tx:280,wingK:0,hp:0});sc.focus={x:280,y:188};camSnap(sc,280,148);G.fade=1;MUS.stop();A.loop('drone');await fadeTo(0,50);
  await narr(shibuya().volley?'Uma bola quicou na quadra. Uma vez. Depois ficou presa embaixo da garra.':'O teto do ginásio tinha cedido sobre a quadra.');sfx.heart();
  await narr('Sobre os escombros, uma massa dourada respirava devagar.');
  for(let i=0;i<70;i++){sc.focus.y=188-i*.48;D.ty=214-i;if(i%14===0)sfx.rubble();await wait(1)}
  sfx.danger();await zoomTo(2,D.hx,D.hy+6,26,.65,'0,10,4');for(let i=0;i<40;i++){D.eyeA=i/40;await wait(1)}sfx.heart();await wait(30);
  D.still=false;for(let i=0;i<34;i++){D.wingK=1.4;await wait(1)}
  zoomReset(10);MUS.sting();sfx.roar();shake(7,70,0,1);flash('#fff6c8',.5);chunks(D.x-60,214,10);chunks(D.x+60,214,10);for(let k=0;k<4;k++)sc.rings.push({x:D.hx,y:D.hy+20,r:10+k*14,max:260,c:k%2?'#ffd23a':'#fff6c8'});for(let k=0;k<30;k++)part({x:rnd(40,520),y:rnd(200,320),vx:rnd(-.3,.3),vy:-rnd(.6,1.6),l:60,L:60,c:pick(['#8a8680','#b0aca4']),s:2,g:0});
  bossCard('EXECUTOR DE AETHERIA','DRAGÃO DE OURO · NAÇÃO AETHERIA');D.hp=D.max;await wait(150);
  sc.focus=null;camSnap(sc,420,250);MUS.state('combat',.4);A.stop('drone');
  await say('haru','— Shin... aquilo tá olhando pra gente.','fear');await say('hakkai','— Não olha. Segura em mim.','angry');
  await say('haru','— Não me solta.','fear');await say('hakkai','— Nunca.','angry');
  heal(20);G.cut=false;sc.baseHint='';D.cd=80},
 onDeath(){deathMenu(this,()=>go('yard',{phase:this.phase,retry:true,vn:this.vn}))},
 targets(){const sc=this,L=enemyTargets(sc);for(const s of sc.solids)if(s.rub)L.push({x:s.x+s.w/2,y:s.y,r:Math.max(s.w,12)/2,hit:n=>sc.hitRubble(s,n)});
  for(const h of sc.hz){if(h.k==='fb'&&!h.ref&&h.init)L.push({x:h.x,y:h.y,r:9,hit:()=>{h.ref=true;h.vx=(D.hx-h.x)/40;h.vy=-4.2;G.stats.deflect++;addWord('REBATIDA!',h.x,h.y-10,'#ffe08a');G.hitstop=6;sfx.deflect();shake(2.2,8,0,-1);P.sq=1;WP=null;sc.taught.fb=2;flash('#fff6c8',.25);this.rings.push({x:h.x,y:h.y,r:4,max:30,c:'#fff2a8'});burst(h.x,h.y,14,['#ffffff','#fff2a8'],2.4,14,1)}});
   if(h.k==='slam'&&h.t>12&&h.t<h.tele)L.push({x:h.x,y:h.y-10,r:18,hit:n=>{h.defl+=1;dmgDragon(n,h.x,h.y-30,true);if(h.defl>=3&&!h.dw){h.dw=1;addWord('DESVIOU!',h.x,h.y-46,'#9fe8ff');P.ten=Math.min(100,P.ten+12);h.x+=h.x<sc.bar.x2?60:0}}})}
  if(D.alive&&D.hp>0&&!D.fly&&!D.gone)L.push({x:D.hx,y:D.hy+26,r:sc.phase===4?28:18,hit:n=>dmgDragon(n,D.hx,D.hy+6,D.hy>165)});return L},
 hitRubble(s,n){s.hp-=n;burst(s.x+s.w/2,s.y-4,7,['#8a8680','#6a6660','#b0aca4'],1.8,20,2,.05);if(s.hp<=0){this.solids.splice(this.solids.indexOf(s),1);sfx.rubble();G.stats.rubble++;burst(s.x+s.w/2,s.y-4,22,['#8a8680','#6a6660','#b0aca4'],2.4,30,2,.06)}},
 hitCover(c){c.hp--;sfx.rubble();shake(2,8);burst(c.x+c.w/2,c.base-20,14,['#8a8680','#b0aca4','#ffd23a'],2,22,2,.05);if(c.hp<=0){c.dead=true;this.solids.splice(this.solids.indexOf(c.solid),1);burst(c.x+c.w/2,c.base-16,30,['#8a8680','#6a6660','#b0aca4'],2.8,30,2,.06);addWord('COBERTURA CAIU',c.x+c.w/2,c.base-50,'#cfd6e4')}},
 covered(x,y,lx,lw){for(const c of this.covers)if(!c.dead&&c.x+c.w>lx&&c.x<lx+lw&&x>c.x-4&&x<c.x+c.w+4&&y>c.base-6&&y<c.base+40)return c;return null},
 haruHit(x,y,r){const h=this.haru;if(this.phase!==2||!h.follow||h.down)return;if(dist(h.x,h.y,x,y)<r){h.down=true;h.pose='crouch';h.lift=0;sfx.hurt();addWord('HARU CAIU!',h.x,h.y-46,'#ffae5e');shake(1.5,8)}},
 eyeBeam(x,y,T=40){this.hz.push({k:'beam',x,y,t:0,T});D.eye=T},
 dragonAI(){const sc=this;D.wing+=.05+D.wingK*.25;D.wingK*=.97;D.hx+=(D.tx-D.hx)*.05;D.hy+=(D.ty-D.hy)*.06;D.mouth+=(D.mt-D.mouth)*.2;if(D.eye>0)D.eye--;
  if(D.fly){D.y-=D.vy;D.hy-=D.vy;D.vy*=1.06;return}
  if(G.cut||D.gone||!D.alive)return;if(sc.opening>0){sc.opening--;D.ty=191;if(!sc.opening)D.ty=150;return}if(--D.cd>0)return;const r=Math.random();
  if(sc.phase===2){if(r<.3)sc.atkLane(Math.random()<.4);else if(r<.5)sc.atkSlam(P.x,P.y,false);else if(r<.64)sc.atkWing();else if(r<.78)sc.atkTail();else if(r<.9)sc.atkRocks();else sc.atkLasca();D.cd=100+rnd(0,40)}
  else{if(sc.phase===4)D.ty=Math.random()<.55?186:150;
   if(sc.phase===4&&D.hp<D.max*.5&&!(sc.comboTurn++%3)){
    sc.atkTail();sc.atkLane(false);sc.hz.at(-1).t=-54;
    D.cd=134;addWord('CAUDA + SOPRO',D.hx,D.hy-18,'#ffd68b');return
   }
   if(r<.34)sc.atkFire();else if(r<.54)sc.atkSlam(Math.random()<.6?rnd(30,180):P.x,Math.random()<.6?268:P.y,true);else if(r<.68)sc.atkLane(Math.random()<.5);else if(r<.8)sc.atkWing();else sc.atkRocks();D.cd=(84+rnd(0,36))*(sc.phase===4?.72:1)}},
 atkLane(sweep){const base=clamp(P.x-22,14,500),xs=sweep?[base-66,base,base+66].map(x=>clamp(x,14,500)):[base];if(sweep)this.eyeBeam(base+22,P.y,30);xs.forEach((x,i)=>this.hz.push({k:'lane',x,y:168,w:44,h:158,t:-i*16-(sweep?20:0),tele:shibuya().side==='light'?58:44,act:26}));D.tx=xs[0]+22;D.ty=150;sfx.warn()},
 atkSlam(x,y,bar){sfx.warn();this.eyeBeam(x,y,40);this.hz.push({k:'slam',x,y,r:34,t:0,tele:56,defl:0,bar});D.arm={tx:x,ty:y,lift:80,big:1};sfx.roar()},
 atkRocks(){sfx.warn();for(let i=0;i<5;i++)this.hz.push({k:'rock',x:clamp(P.x+rnd(-70,70),20,540),y:clamp(P.y+rnd(-50,50),176,318),r:15,t:-i*7,tele:54});sfx.rubble();shake(2,20,0,1)},
 atkFire(){D.mt=1;D.tx=clamp(P.x,140,420);D.ty=150;setTimeout(()=>{D.mt=0},900);for(let i=0;i<3;i++){const toBar=i<2&&this.bar.on,tx=toBar?rnd(20,190):P.x,ty=toBar?266:P.y-8;this.hz.push({k:'fb',x:D.hx,y:D.hy+30,tx,ty,t:-i*16,v:2,ref:false})}sfx.fire()},
 atkWing(){sfx.warn();this.hz.push({k:'wing',t:0,tele:60,act:26});D.wingK=1;sfx.roar()},
 atkTail(){sfx.warn();this.hz.push({k:'tail',y:clamp(P.y,180,316),t:0,tele:50,dir:P.x<280?1:-1});sfx.roar()},
 atkLasca(){const x=clamp(P.x+rnd(-90,90),40,520),y=clamp(P.y+rnd(-40,40),190,310);this.hz.push({k:'drop',x,y,t:0,tele:46})},
 update(){const sc=this;
  if(sc.fall)for(const f of sc.fall)f.t++;
  if(sc.voto&&!sc.voto.done){sc.updVoto();updActors(sc);camFollow(sc,P.x,P.y-40,.08);return}
  if(sc.aim&&!sc.aim.done){sc.updAim();updActors(sc);camFollow(sc,P.x,P.y-50,.08);return}
  updPlayer(sc);updActors(sc);sc.dragonAI();updInts(sc);updEnemies(sc);
  const f=sc.focus||P;camFollow(sc,f.x,f.y-40,.1);const h=sc.haru;
  if(h.follow&&!h.down){if(P.moving)sc.trail.push([P.x,P.y]);if(sc.trail.length>200)sc.trail.shift();const tp=sc.trail[sc.trail.length-16];if(tp&&dist(h.x,h.y,tp[0],tp[1])>2){const dx=tp[0]-h.x,dy=tp[1]-h.y,l=Math.hypot(dx,dy);h.x+=dx/l*Math.min(l,P.speed*1.05);h.y+=dy/l*Math.min(l,P.speed*1.05);setFacing(h,dx,dy);h.moving=true;h.anim++}else h.moving=false}
  if(h.down&&!G.cut){h.moving=false;const near=dist(P.x,P.y,h.x,h.y)<24;if(!WP||WP.o!==h)wprompt('atk',h,'SEGURE');if(near&&inp.h('atk')){h.lift+=1/50;if(h.lift>=1){h.down=false;h.pose=null;WP=null;sc.trail=[];sfx.ok();bark('haru','— T-tô bem... vai!',90)}}}else if(WP&&WP.o===h)WP=null;
  if(!G.cut&&sc.phase===2&&P.x<70&&P.y>264){if(h.down||dist(P.x,P.y,h.x,h.y)>60){if(!sc.callT||G.t-sc.callT>200){sc.callT=G.t;bark('hakkai','— Haru! Comigo!',100)}}else sc.cut3()}
  if(!G.cut&&sc.phase===3){for(const z of sc.hz)if(z.k==='fb'&&z.init&&!z.ref&&!sc.taught.fb&&dist(z.x,z.y,P.x,P.y-12)<80){sc.taught.fb=1;wprompt('atk',z,'REBATA')}if(sc.taught.fb===1&&WP&&!sc.hz.includes(WP.o)){WP=null;sc.taught.fb=0}
   if(sc.bar.on&&!sc.taught.half&&sc.bar.hp<50){sc.taught.half=1;bark('lucios','— Não vou aguentar muito!',110)}}
  for(let i=sc.hz.length;i--;){const z=sc.hz[i];z.t++;if(z.t<0)continue;if(sc.updHz(z))sc.hz.splice(i,1)}
  for(let i=sc.rings.length;i--;){const r=sc.rings[i];r.r+=3;if(r.r>r.max)sc.rings.splice(i,1)}
  if(sc.phase===3&&sc.bar.on&&!G.cut){sc.t3++;sc.bar.hp-=.012;G.stats.barrier=Math.round(sc.t3/60);if(sc.t3%420===60)for(let k=0;k<2;k++)spawnEnemy(sc,'brasa',k?rnd(260,330):rnd(240,320),rnd(200,240),{goal:{x:rnd(40,180),y:262}});
   sc.jiAI();if(!P.dead&&(sc.bar.hp<=0||sc.t3>3900||D.hp<=0)){sc.bar.hp=0;sc.climax()}}
  /* fase 2 desperta: a Tensão escoa sem parar; acertar devolve; o Pulso Exponencial custa 30 */
  if(sc.phase===4&&!G.cut){P.ten=Math.max(0,P.ten-.08);if(P.moving&&G.t%3===0)ghost(P);if(sc.beamT>0&&--sc.beamT===0)sc.beam=null;
   if(inp.p('pulse')&&skillReady(P)){inp.eat('pulse');if(P.ten>=30){P.skillCd=30;P.ten-=30;sfx.violet(1.3);MUS.sting();G.hitstop=6;flash('#e5b8ff',.35);shake(4,14,0,-1);sc.beam={x:D.hx,y:D.hy+20,t:0};sc.beamT=16;for(let k=0;k<3;k++)sc.rings.push({x:P.x,y:P.y-10,r:6+k*10,max:90,c:k%2?'#b45cff':'#ffffff'});dmgDragon(Math.round(12*P.awakeMul),D.hx,D.hy+10,true)}else{sfx.fizzle();addWord('SEM TENSÃO',P.x,P.y-50,'#bbb')}}
   if(P.ten<=0&&!P.dead&&D.hp>0&&!sc.finaleOn){addWord('O FLUXO APAGOU',P.x,P.y-56,'#ff8aa0');hurt(9999,P.x,P.y,{force:true})}}
  if(G.t%3===0)ash();if(G.t%4===0)for(const fp of FIRES)ember(fp[0],fp[1]);
  if(!sc.opening&&D.alive&&!D.fly&&G.t%90===0&&!G.cut)D.ty=rnd(144,156);if(!sc.opening&&!D.mt&&!G.cut&&G.t%140===0)D.tx=rnd(200,360)},
 jiAI(){const ji=this.ji;if(ji.hidden)return;let best=null,bd=90;for(const e of this.en){const d=dist(ji.x,ji.y,e.x,e.y);if(d<bd){bd=d;best=e}}
  if(best){if(bd>16){const dx=best.x-ji.x,dy=best.y-ji.y;ji.x+=dx/bd*1.3;ji.y+=dy/bd*1.3;setFacing(ji,dx,dy);ji.moving=true;ji.anim++;ji.pose=null}else{ji.moving=false;ji.pose=(G.t>>3)&1?'atk1':'atk2';if(G.t%20===0){dmgEnemy(this,best,.5,false);burst(best.x,best.y-12,6,['#ffe070','#ffffff'],1.4,8,1);sfx.hit()}}}
  else{ji.pose=null;const dx=118-ji.x,dy=300-ji.y,l=Math.hypot(dx,dy);if(l>2){ji.x+=dx/l;ji.y+=dy/l;setFacing(ji,dx,dy);ji.moving=true;ji.anim++}else{ji.moving=false;ji.face='u'}}},
 updHz(h){const sc=this,pin=(x,y,w,hh)=>P.x>x&&P.x<x+w&&P.y>y&&P.y<y+hh;if(h.t===1&&(h.k==='lane'||h.k==='slam'||h.k==='tail'||h.k==='wing'))sfx.danger();
  if(h.k==='beam')return h.t>=h.T;
  if(h.k==='lane'){if(h.t===h.tele){Rupture.mark(h);D.mt=1;sfx.fire();shake(1.5,h.act);for(const c of sc.covers)if(!c.dead&&c.x+c.w>h.x&&c.x<h.x+h.w)sc.hitCover(c)}
   if(h.t>h.tele&&h.t<=h.tele+h.act){for(let j=0;j<4;j++)ember(h.x+rnd(0,h.w),h.y+rnd(0,h.h));if(!h.hit&&pin(h.x,h.y,h.w,h.h)&&!sc.covered(P.x,P.y,h.x,h.w)){if(hurt(16,h.x+h.w/2,P.y-20))h.hit=1}if(sc.haru.x>h.x&&sc.haru.x<h.x+h.w&&!sc.covered(sc.haru.x,sc.haru.y,h.x,h.w))sc.haruHit(sc.haru.x,sc.haru.y,99);if(!h.bh&&sc.bar.on&&h.x<200){h.bh=1;sc.barHit(3,h.x+22)}}
   if(h.t>h.tele+h.act){D.mt=0;sc.hz.push({k:'gf',x:h.x,y:h.y,w:h.w,h:h.h,t:0,life:120});return true}return false}
  if(h.k==='gf'){if(h.t%3===0)ember(h.x+rnd(0,h.w),h.y+rnd(0,h.h));if(h.t%30===0&&pin(h.x,h.y,h.w,h.h))hurt(4,h.x+h.w/2,P.y-10);return h.t>h.life}
  if(h.k==='slam'){if(D.arm){D.arm.tx=h.x;D.arm.ty=h.y;D.arm.lift=Math.max(0,80*(1-h.t/h.tele))}
   if(h.t===h.tele){
    if(sc.phase===4&&h.defl>=3){
     sc.opening=72;D.ty=191;D.tx=clamp(h.x,115,445);
     addWord('GUARDA ABERTA',D.hx,D.hy-37,'#92efee');sfx.glass()
    }
    Rupture.mark(h);const dmg=h.defl>=3?11:22;sfx.boom();shake(4,14,0,1);chunks(h.x,h.y,12);burst(h.x,h.y,26,['#8a8680','#b0aca4','#fff2a8'],2.8,28,2,.04);if(dist(P.x,P.y,h.x,h.y)<h.r)hurt(dmg,h.x,h.y-10);sc.haruHit(h.x,h.y,h.r);if(h.bar&&sc.bar.on&&h.x<204&&h.y>256)sc.barHit(h.defl>=3?4:10,h.x);sc.hz.push({k:'ring',x:h.x,y:h.y,r:8,max:110,t:0})}
   if(h.t>h.tele+18){D.arm=null;return true}return false}
  if(h.k==='ring'){h.r+=3;if(!h.hit&&Math.abs(Math.hypot(P.x-h.x,(P.y-h.y)/.6)-h.r)<5){if(hurt(10,h.x,h.y))h.hit=1}if(!h.hh&&Math.abs(Math.hypot(sc.haru.x-h.x,(sc.haru.y-h.y)/.6)-h.r)<4){h.hh=1;sc.haruHit(sc.haru.x,sc.haru.y,99)}return h.r>h.max}
  if(h.k==='rock'){if(h.t===h.tele){sfx.rubble();shake(1.5,6,0,1);chunks(h.x,h.y,7);burst(h.x,h.y,12,['#8a8680','#6a6660'],2,20,2,.05);if(dist(P.x,P.y,h.x,h.y)<h.r)hurt(12,h.x,h.y-6);sc.haruHit(h.x,h.y,h.r);for(const e of sc.en)if(dist(e.x,e.y,h.x,h.y)<h.r)dmgEnemy(sc,e,2,true);return true}return false}
  if(h.k==='drop'){if(h.t===h.tele){sfx.glass();shake(1.5,6);if(dist(P.x,P.y,h.x,h.y)<12)hurt(10,h.x,h.y);spawnEnemy(sc,'lasca',h.x,h.y);return true}return false}
  if(h.k==='wing'){if(h.t<h.tele){if(G.t%2===0)part({x:rnd(20,540),y:rnd(250,320),vx:rnd(-.3,.3),vy:-rnd(.4,1),l:30,L:30,c:'#8a8478',s:1,g:0})}
   else if(h.t<h.tele+h.act){const dir=P.x<D.hx?-1:1,k=P.guard?.3:1;move(P,dir*2.4*k,1.2*k);for(const e of sc.en){e.vx+=dir*.3}if(h.t===h.tele){sfx.dash();shake(2,20);for(let k2=0;k2<2;k2++)spawnEnemy(sc,'brasa',D.hx+(k2?-60:60),D.hy+90,sc.phase===3?{goal:{x:rnd(40,180),y:262}}:{})}}
   return h.t>h.tele+h.act}
  if(h.k==='tail'){if(h.t===h.tele){h.sx=h.dir>0?-20:AR.W+20;sfx.dash()}if(h.t>h.tele){h.sx+=h.dir*22;if(!h.hit&&Math.abs(P.x-h.sx)<16&&Math.abs(P.y-h.y)<14){if(hurt(12,h.sx,h.y)){h.hit=1;P.stun=30}}if(Math.abs(sc.haru.x-h.sx)<16&&Math.abs(sc.haru.y-h.y)<14)sc.haruHit(sc.haru.x,sc.haru.y,99);shake(1,2)}return h.t>h.tele+30}
  if(h.k==='fb'){if(!h.init){h.init=1;h.x=D.hx;h.y=D.hy+30;const dx=h.tx-h.x,dy=h.ty-h.y,l=Math.hypot(dx,dy)||1;h.vx=dx/l*h.v;h.vy=dy/l*h.v}
   h.x+=h.vx;h.y+=h.vy;if(G.t%2===0)ember(h.x,h.y);
   if(h.ref){part({x:h.x,y:h.y,vx:0,vy:0,l:14,L:14,c:'#fff2a8',s:2,g:0,add:1});if(h.y<D.hy+30){dmgDragon(6,h.x,h.y);sfx.hit();burst(h.x,h.y,14,['#fff2a8','#ffd23a'],2.2);return true}return h.y<0}
   if(dist(P.x,P.y-12,h.x,h.y)<10){hurt(10,h.x,h.y);burst(h.x,h.y,12,['#fff2a8','#ffd23a'],2);return true}
   if(sc.bar.on&&h.y>=262&&h.x<204){sc.barHit(4,h.x);burst(h.x,h.y,12,['#bff4ff','#fff2a8'],2);return true}
   if(Math.abs(h.x-h.tx)<3&&Math.abs(h.y-h.ty)<3){burst(h.x,h.y,10,['#ffd23a'],1.6);return true}return h.y>AR.H||h.x<0||h.x>AR.W}
  if(h.k==='boom'){if(h.t===h.tele){sfx.explode();shake(3,10);burst(h.x,h.y-8,24,['#fff2a8','#ffd23a','#ff9f1a'],2.6,24,2);if(dist(P.x,P.y,h.x,h.y)<h.r)hurt(14,h.x,h.y);return true}return false}
  return true},
 barHit(n,x=110){this.bar.hp-=n;sfx.glass();shake(1.5,6);burst(x,262,10,['#bff4ff','#7fe0ff'],1.8,20,1);if(this.bar.hp<=0&&!G.cut){this.bar.hp=0;this.climax()}},
 async cut3(){const sc=this;G.cut=true;sc.hz=[];D.arm=null;obj('');hint('');sc.en.forEach(e=>killEnemy(sc,e,true));sc.ep=[];
  Object.assign(sc.lu,{hidden:false,x:-20,y:286});Object.assign(sc.ji,{hidden:false,x:-20,y:300});walkTo(sc.lu,60,286,1.4);await walkTo(sc.ji,72,302,1.4);sc.lu.face='u';sc.ji.face='u';
  await narr('Dois estranhos surgiram da fumaça.');sc.lu.pose='raise';sc.lu.raise=true;sc.bar.on=true;sfx.pulse();
  await sc.shot(sc.lu.x,sc.lu.y-20,2,16,.5,'0,20,30');await say('lucios','— Pra trás! Não vou segurar isso por muito tempo!','angry');
  await sc.shot(P.x,P.y-20,2,12,.5,'30,0,0');await say('hakkai','— De onde vocês saíram?!','angry');await zoomReset(12);sc.focus=null;
  saveCk('yard',{phase:3});sc.setup3(false);bark('haru','— Shin... fica perto de mim.',140)},
 setup3(fresh){const sc=this;sc.phase=3;
  if(fresh){Object.assign(sc.haru,{follow:false,down:false,pose:'crouch',shiver:true,x:42,y:312,v:'f'});Object.assign(sc.lu,{hidden:false,x:80,y:290,raise:true,pose:'raise',face:'u'});Object.assign(sc.ji,{hidden:false,x:118,y:304,face:'u',static:true})}
  else{/* vindo da cena: cada um caminha até o posto, ninguém pula de lugar */
   Object.assign(sc.haru,{follow:false,down:false,pose:null,shiver:false,v:'f'});walkTo(sc.haru,42,312,2.2).then(()=>Object.assign(sc.haru,{pose:'crouch',shiver:true}));
   Object.assign(sc.lu,{hidden:false,raise:true,pose:'raise'});walkTo(sc.lu,80,290,1.2).then(()=>{sc.lu.face='u'});
   Object.assign(sc.ji,{hidden:false,static:false});walkTo(sc.ji,118,304,1.2).then(()=>Object.assign(sc.ji,{face:'u',static:true}))}sc.bar={hp:100,on:true,y:262,x2:204};sc.t3=0;
  if(fresh){P.x=150;P.y=280;camSnap(sc,150,250);G.fade=1;fadeTo(0,20)}heal(20);
  P.dead=false;G.npcBar=()=>sc.bar.on?sc.bar.hp:null;G.cut=false;D.cd=60;sc.baseHint='';sc.ints=null},
/* 6.4: linhas curtas, cada uma presa a um impacto; os closes usam o pátio real como fundo */
 /* clímax no próprio pátio: câmera, vinheta e luz; nenhuma moldura recortada. Falas só nas batidas-chave. */
 shot(x,y,z,f=18,vig=.55,vc){this.focus={x,y:y+40};return zoomTo(z,x,y,f,vig,vc)},
 async climax(){const sc=this;if(sc.inClimax)return;sc.inClimax=1;G.cut=true;sc.hz=[];sc.ints=null;WP=null;obj('');hint('');D.arm=null;sc.en.forEach(e=>killEnemy(sc,e,true));sc.ep=[];Object.assign(P,{atkT:0,dashT:0,guard:false,dead:false});G.npcBar=null;MUS.state('tension',.8);
  /* 1. a pata sobre a barreira: telegraph gigante no chão, depois o impacto */
  D.tx=170;D.ty=168;sfx.roar();shake(3,40,0,1);await sc.shot(D.hx,D.hy+10,2,22,.5);await wait(20);
  sfx.danger();D.arm={tx:110,ty:262,lift:120,big:1.9};sc.bigTele={x:110,y:262,r:74,t:0,T:46};await sc.shot(120,226,1,16,.35);
  for(let i=0;i<46;i++){D.arm.lift=120*(1-(i/46)**2);sc.bigTele.t=i;if(i%9===0)sfx.warn();await wait(1)}sc.bigTele=null;
  sfx.boom();sfx.glass();sfx.explode();flash('#bff4ff',.8);shake(8,30,0,1);G.hitstop=6;chunks(110,262,22);
  sc.bar.on=false;sc.bar.hp=0;burst(100,262,60,['#bff4ff','#7fe0ff','#ffffff'],3.4,40,2);sc.lu.raise=false;sc.lu.pose=null;sc.ji.static=false;sc.ji.pose=null;
  sc.lu.fly={sx:sc.lu.x,sy:sc.lu.y,tx:22,ty:196,t:0,T:30,h:30};sc.ji.fly={sx:sc.ji.x,sy:sc.ji.y,tx:250,ty:316,t:0,T:30,h:24};await wait(40);D.arm=null;
  /* 2. as pilastras implodem: sombras de queda crescem sobre Haru; a esquiva vira escudo */
  const hx0=sc.haru.x,hy0=sc.haru.y;Object.assign(sc.haru,{pose:'crouch',shiver:true});sfx.rubble();shake(4,16,0,1);await sc.shot(hx0+10,hy0-28,2,18,.6);
  await narr(TOUCH?'O teto vai cair sobre Haru! Assim que a marca aparecer, toque em ESQUIVA.':'O teto vai cair sobre Haru! Assim que a marca aparecer, aperte X.');
  sc.fall=[[-14,-8],[12,-4],[0,6],[-8,10],[16,8]].map(([dx,dy],k)=>({x:hx0+dx,y:hy0+dy,t:-k*8,T:110}));sfx.danger();
  sc.protecting=true;wprompt('dash',sc.haru,'PROTEJA');let ok=false;await new Promise(r=>{let n=0;waiters.push({c:()=>{n++;if(n%30===1)sfx.warn();if(inp.p('dash')){ok=true;inp.eat('dash')}return ok||n>110},r})});WP=null;sc.protecting=false;
  if(!ok){sc.fall=null;P.hp=0;P.dead=true;sc.onDeath();return}
  P.goal=null;sfx.dash();await dashTo(P,sc.haru.x,sc.haru.y+3,8);Object.assign(sc.haru,{pose:null,lie:true,shiver:true});P.lie=true;P.lieR=-Math.PI/2;sfx.dash();P.sq=1;
  for(const f of sc.fall)f.t=Math.max(f.t,f.T-14);
  for(let i=0;i<5;i++){sfx.rubble();sfx.thud(.8);shake(4,10,0,1);G.hitstop=3;chunks(P.x+rnd(-10,10),P.y-10,5);P.hurtT=12;await wait(14)}sc.fall=null;
  /* 3. a parede sumiu: o dragão está a poucos metros, a garra sobe */
  D.tx=200;D.ty=236;D.y=150;D.x=290;MUS.state('combat',.4);sfx.roar();shake(4,60,1,0);await sc.shot((D.hx+P.x)/2,(D.hy+P.y)/2,1,20,.45);await wait(30);
  D.arm={tx:P.x,ty:P.y,lift:110,big:1.9};D.armTop=true;sc.dome=1;sfx.roar();for(let i=0;i<24;i++){D.arm.lift=110-i*.8;await wait(1)}
  /* 4. Haru, embaixo dele. O mundo encolhe até os dois. */
  MUS.stop(1.2);A.stop('fire');A.stop('drone');await sc.shot(P.x,P.y-12,2,24,.85,'20,0,6');sfx.heart();await wait(40);
  await say('haru','— Shin...','fear');sfx.heart();await wait(30);
  if(shibuya().roof==='dream'){
   sfx.thud(.32);await wait(17);sfx.thud(.32);await narr('Dois apertos na palma da mão. Shin apertou de volta.');
  }else if(shibuya().roof==='photo')await say('haru','— A foto de hoje... você ainda não me mandou.','fear');
  ZM.vc='60,0,10';await say('hakkai','— Não.','cry');sfx.thud(1.2);shake(2,10,0,1);
  await say('hakkai','— Que se foda. Eu não vou deixar.','angry');await say('hakkai','— Mesmo que eu quebre.','angry');
  G.climaxBar='ten';G.riskShow=true;P.risk=Math.max(P.risk,40);sfx.violet(.8);MUS.state('ruin',1.2);await sc.shot(P.x,P.y-12,2,16,.6,'30,0,50');await banner('VOTO DE SACRIFÍCIO',80,true);
  await narr('Acerte pelo menos três das nove batidas. Use ataque ou pulso quando o anel fechar.');
  hint('Acerte pelo menos 3 das 9 batidas');A.loop('core');sc.voto={n:0,beat:0,t:0,per:66,res:[],done:false,flash:0,judge:null};await until(()=>sc.voto.done);
  if(sc.voto.n<3){
   hint('');P.hp=0;P.dead=true;G.cut=true;sc.onDeath();return
  }
  sc.awaken()},
/* Voto: 9 batidas (×2 → ×5,6), sem sorte: tique, tique, CORAÇÃO. O anel encolhe e encosta no
   círculo exatamente na batida (som + clarão + vinheta). Janela ±6 quadros = BOM, ±2 = PERFEITO;
   errar diz se foi CEDO ou TARDE. O custo (Risco) aparece no corpo de Hakkai, não em texto. */
 updVoto(){const v=this.voto,N=9;v.t++;if(v.flash>0)v.flash--;const bt=Math.round(v.per*.8),q=Math.round(v.per*.24);v.bt=bt;
  D.arm.lift=Math.max(64,64+40*(1-(v.beat+v.t/v.per)/N))+(v.t===bt?-3:0);if(v.t===bt)this.domeHit=8;v.r=Math.max(2,12+(bt-v.t)*(34/bt));v.win=Math.abs(v.t-bt)<=6;
  if(v.t===bt-2*q||v.t===bt-q)sfx.metro(false);if(v.t===bt){sfx.heart();sfx.metro(true);v.flash=8;ZM.vig=Math.min(.95,ZM.vig+.3);shake(.6+v.n*.25,6,0,1)}
  P.ten=Math.min(100,v.n/N*100);P.risk=Math.min(100,40+(v.beat+v.t/v.per)/N*60);G.tenLabel='×'+(2+v.n*.4).toFixed(1);
  if(!v.pressed&&(inp.p('pulse')||inp.p('atk'))){inp.eat('atk');v.pressed=true;const dt=v.t-bt,ad=Math.abs(dt),ok=ad<=6;v.res[v.beat]=ok;v.judge={s:ad<=2?'PERFEITO':ok?'BOM':dt<0?'CEDO':'TARDE',t:34,ok};
   if(ok){v.n++;sfx.beat(v.n);sfx.violet(1+v.n*.08);sfx.judge(true);shake(.5+v.n*.35,8,0,1);burst(P.x,P.y-10,8+v.n*2,['#d690ff','#ffffff','#7d22c0'],1+v.n*.25,22,1);G.hitstop=ad<=2?5:3;P.sq=-.8;G.tenLabel='×'+(2+v.n*.4).toFixed(1)}else sfx.judge(false)}
  if(!v.pressed&&v.t===bt+7){v.pressed=true;v.res[v.beat]=false;v.judge={s:'TARDE',t:34,ok:false};sfx.judge(false)}
  if(v.judge&&--v.judge.t<=0)v.judge=null;
  if(v.t>=v.per){v.beat++;v.t=0;v.pressed=false;v.per=Math.max(38,66-v.beat*3);if(v.beat>=N){v.done=true;A.stop('core');G.riskShow=false}}},
 async awaken(){const sc=this,n=sc.voto.n;G.stats.voto=2+n*.4;hint('');sc.baseHint='';
  /* 1. silêncio intencional: a música corta, a cor some, o coração desacelera */
  A.stopAll();MUS.hush(2000,false);await sc.shot(P.x,P.y-14,2,20,.7,'0,0,0');for(let i=0;i<40;i++){sc.gray=i/40;await wait(1)}
  for(const g of[50,70,95]){sfx.heart();shake(.6,6,0,1);await wait(g)}
  /* 2. lembranças como ecos no próprio pátio, ao lado dele */
  sc.echo={id:'haru',ex:'smile',x:P.x-24,y:P.y-2,t:0};flash('#ffffff',.5);await say('haru',shibuya().roof==='dream'?'— Aperta duas vezes. Eu vou saber que você tá aqui.':shibuya().roof==='photo'?'— Manda assim mesmo. Dá pra ouvir a gente rindo.':'— Depois da aula você vai me contar desse sonho.','smile');
  sc.echo={id:'kuro',ex:'grin',x:P.x+24,y:P.y,t:0};flash('#ffffff',.5);await say('kuro',shibuya().children&&shibuya().breakfast?'— Pedi pra ele me levar. E ele foi todo orgulhoso.':shibuya().volley?'— Nem preciso olhar pra saber que você vai pegar.':'— Ninguém foge do café depois da aula.','grin');
  if(shibuya().given){
   sc.echo={id:'st1',ex:'smile',x:P.x-22,y:P.y,t:0};sfx.thud(.45);await wait(14);sfx.thud(.45);
   await narr(shibuya().saved.includes('st1')?'Duas batidas. Ren ainda ia levar o pássaro pra casa.':'Duas batidas. Ele ainda ouvia as duas batidas.');
  }
  if(shibuya().sketch&&shibuya().saved.includes('st2')){
   sc.echo={id:'st2',ex:'smile',x:P.x+22,y:P.y,t:0};await say('st2:NAO','— Ainda falta alguém na pintura.')
  }
  sc.echo=null;flash('#ffffff',.9);sc.gray=0;
  /* 3. a carne racha em luz: rachaduras, escombros subindo, a câmera fecha no peito */
  MUS.unhush(.4);MUS.state('ruin',.3);sfx.violet(.7);A.loop('core');
  for(let i=0;i<90;i++){sc.crk=i/90;if(i%10===0){sfx.heart();shake(1+i/30,8,0,1)}if(i%3===0)sc.lift.push({x:P.x+rnd(-90,90),y:P.y+rnd(-20,30),vy:-rnd(.2,.6),i:(Math.random()*6)|0,r:rnd(-.05,.05),a:0});if(i===50)sc.shot(P.x,P.y-12,3,30,.85,'40,0,70');await wait(1)}
  MUS.sting();sfx.beat(12);await wait(24);sfx.violet(1.4);sfx.explode();
  /* 4. o grito: coluna violeta, anéis, ele se levanta com os olhos acesos */
  sfx.scream();sc.col=1;if(D.arm)(async()=>{for(let i=0;i<14;i++){D.arm&&(D.arm.lift+=12);await wait(1)}})();sc.dome=0;for(let k=0;k<5;k++)sc.rings.push({x:P.x,y:P.y-10,r:6+k*10,max:200,c:k%2?'#b45cff':'#ffffff'});
  P.lie=false;P.lieR=null;P.eyesV=true;P.pose=null;P.sq=-1;flash('#ffffff',1);shake(8,40,0,1);A.stop('core');await sc.shot(P.x,P.y-30,1,14,.4,'30,0,50');
  /* o despertar NÃO encerra a luta: vira a fase 2, jogável */
  sc.col=0;sc.crk=0;sc.lift=[];D.arm=null;D.armTop=false;D.gone=false;Object.assign(sc.haru,{lie:false,pose:null,shiver:false,hidden:false});walkTo(sc.haru,40,312,2.4).then(()=>Object.assign(sc.haru,{pose:'crouch',shiver:true}));if(P.x<170)shoveTo(170,P.y,16);await zoomReset(12);sc.focus=null;sc.start4(n)},
 start4(n){const sc=this;sc.phase=4;sc.comboTurn=0;D.hp=D.max;sc.vn=n;sc.noPulse=true;P.eyesV=true;P.awakeMul=2+n*.4;sc.speedMul=1.4;P.ten=100;P.lie=false;P.lieR=null;P.pose=null;P.dead=false;
  G.climax=true;G.climaxBar='ten';G.tenLabel='×'+P.awakeMul.toFixed(1);G.bossBar=()=>D.alive&&!D.fly?{n:'EXECUTOR DE AETHERIA',hp:D.hp,max:D.max}:null;D.cd=50;D.ty=170;D.tx=280;sc.hz=[];sc.finaleOn=0;
  MUS.state('combat',.3);MUS.sting();G.cut=false;saveCk('yard',{phase:4,vn:n});bark('hakkai','— Agora é a minha vez.',120);
  if(!G.prog.seen.aw4){G.prog.seen.aw4=1;wprompt('pulse',P,'PULSO');setTimeout(()=>{if(WP&&WP.label==='PULSO')WP=null},4000)}},
 /* o golpe final é do jogador: quando a barra zera, a garra é apagada e o executor foge */
 async finale(){const sc=this;if(sc.finaleOn)return;sc.finaleOn=1;G.cut=true;sc.hz=[];WP=null;G.bossBar=null;sc.speedMul=1;G.hitstop=6;G.slow=Math.max(G.slow,30);
  const cx=D.hx,cy=D.hy+12;sc.beam={x:cx,y:cy,t:0};sc.imp=7;sfx.violet(1.6);sfx.explode();MUS.sting();A.tone(40,.8,'sine',.4,-20);await wait(8);flash('#ffffff',1);shake(10,60,0,-1);
  for(let k=0;k<6;k++)sc.rings.push({x:cx,y:cy,r:4+k*8,max:240,c:k%2?'#b45cff':'#ffffff'});D.arm={tx:cx-10,ty:cy+60,lift:50,big:1.9};await wait(16);
  sc.erase={x:cx-10,y:cy+10,t:0};D.gone=true;await sc.shot(cx,cy,2,14,.5,'30,0,50');await wait(56);sc.erase=null;D.arm=null;D.hp=0;
  await narr('A garra deixou de existir.');
  sfx.roar();D.fly=true;D.vy=1.1;sc.beam=null;await sc.shot(280,120,1,20,.3);await wait(60);sfx.snap();sfx.crack();shake(6,20,0,-1);flash('#fff6c8',.6);await wait(40);
  sc.col=0;sc.crk=0;sc.lift=[];D.alive=false;sc.crack=0;A.stopAll();MUS.stop(.3);flash('#fff6c8',.8);await fadeTo(1,6);
  sc.crater=true;sc.solids=sc.solids.filter(s=>dist(s.x,s.y,280,250)>80);sc.lu.hidden=sc.ji.hidden=sc.haru.hidden=true;sc.en=[];P.pose='fist';P.x=280;P.y=262;P.face='d';sc.focus=P;camSnap(sc,280,222);ZM.z=ZM.tz=1;ZM.vig=ZM.tvig=0;fadeTo(0,30);
  await wait(60);await banner('O SILÊNCIO DESABOU SOBRE SHIBUYA.',120);
  await sc.shot(P.x,P.y-24,2,40,.6,'20,0,40');await wait(40);await sc.shot(P.x,P.y-34,3,30,.8,'20,0,40');sfx.violet(1);
  await narr('Os olhos castanhos tinham sumido.');
  await banner('O NÚCLEO EXPONENCIAL HAVIA DESPERTADO.',170,true);await zoomReset(20);G.climax=false;go('epi',{})},
 updAim(){const a=this.aim;a.t++;let dx=0,dy=0;if(stickV.on){dx=stickV.x;dy=stickV.y}else{dx=(inp.h('right')?1:0)-(inp.h('left')?1:0);dy=(inp.h('down')?1:0)-(inp.h('up')?1:0)}
  a.x=clamp(a.x+dx*1.6,P.x-110,P.x+110);a.y=clamp(a.y+dy*1.6,P.y-150,P.y+10);if(D.arm){D.arm.lift=D.arm.lift+(62-D.arm.lift)*.05;D.arm.tx=P.x+Math.sin(a.t*.025)*34;D.arm.ty=P.y}
  if(G.t%2===0)part({x:P.x+rnd(-10,10),y:P.y-rnd(0,30),vx:0,vy:-.4,l:30,L:30,c:pick(['#b45cff','#e5b8ff']),s:1,g:0,add:1});
  if(inp.p('pulse')||inp.p('atk')||a.t>=a.T){inp.eat('atk');a.done=true}},
 draw(){const sc=this;worldBegin();drawArena(sc);
  TELE.mark(yardTele,sc);
  if(D.alive){dragonShadow(D,204);drawDragon(D)}if(D.alive&&D.eye>0){ctx.globalCompositeOperation='lighter';for(const s of[-1,1])glow(D.hx+s*14,D.hy+1,10+D.eye*.2,'#3dff9c',.9);ctx.globalCompositeOperation='source-over'}
  for(const h of sc.hz)if(h.k==='lane'&&h.t>h.tele&&h.t<=h.tele+h.act){ctx.globalAlpha=.65;ctx.fillStyle='#ffd23a';ctx.beginPath();ctx.moveTo(D.hx-7,D.hy+30);ctx.lineTo(D.hx+7,D.hy+30);ctx.lineTo(h.x+h.w,h.y);ctx.lineTo(h.x,h.y);ctx.fill();ctx.globalAlpha=1}
  if(sc.bar.on){const k=clamp(sc.bar.hp/100,0,1);for(let x=14;x<204;x+=3){const y=262+Math.sin(x*.12+G.t*.1)*1.4;ctx.globalAlpha=(.16+.14*Math.sin(x*.3+G.t*.2))*(.4+k*.6);ctx.fillStyle='#7fe0ff';ctx.fillRect(x,y-30,2,30)}ctx.globalAlpha=.6+.3*k;ctx.fillStyle='#dffaff';ctx.fillRect(14,261,190,1);ctx.globalAlpha=1}
  const objs=sc.actors.concat(sc.props,enemyObjs(sc),sc.solids.filter(s=>s.rub).map(s=>({y:s.y+s.h,draw(){ctx.drawImage(SCENERY.prop(s.img,'rubble'),s.ix,s.iy);if(s.hp<3){ctx.fillStyle='#2a2826';ctx.fillRect(s.ix+s.img.width/2,s.iy+3,1,s.img.height-8)}}})),sc.covers.filter(c=>!c.dead).map(c=>({y:c.base,x:c.x,draw(){ctx.globalAlpha=D.alive&&Math.abs(D.hx-c.x-c.w/2)<c.w/2+18&&D.hy>c.base-c.im.height-18&&D.hy<c.base+26?.23:behind(c.x,c.base-c.im.height,c.w,c.im.height,c.base)?.5:1;ctx.drawImage(SCENERY.prop(c.im,'cover'),c.x,c.base-c.im.height);ctx.globalAlpha=1;if(c.hp<2){ctx.fillStyle='#2a2826';ctx.fillRect(c.x+c.w/2,c.base-c.im.height+6,1,c.im.height-10)}}})));sortDraw(objs);
  /* Voto: a cúpula violeta segura a garra acima do corpo de Hakkai */
  if(D.armTop&&D.arm){if(sc.dome){const pu=.5+.5*Math.sin(G.t*.3),hit=sc.domeHit>0?sc.domeHit--/8:0;ctx.globalCompositeOperation='lighter';glow(P.x,P.y-16,34,'#7d22c0',.35+pu*.15+hit*.4);ctx.globalCompositeOperation='source-over';
    ctx.strokeStyle=hit?'#ffffff':'#d690ff';ctx.globalAlpha=.55+pu*.25+hit*.3;ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(P.x,P.y-4,30,28,0,Math.PI,0);ctx.stroke();ctx.globalAlpha=.25;ctx.beginPath();ctx.ellipse(P.x,P.y-4,26,24,0,Math.PI,0);ctx.stroke();ctx.globalAlpha=1;
    if(hit>.9)burst(P.x+rnd(-8,8),P.y-30,10,['#ffffff','#d690ff','#ffd23a'],2.4,18,1);else if(G.t%6===0)burst(P.x+rnd(-10,10),P.y-29,2,['#d690ff','#ffffff'],1.2,12,1)}
   drawClaw(D)}
  if(sc.haru.down&&!sc.haru.hidden){const h=sc.haru;ctx.strokeStyle='#2a2440';ctx.lineWidth=3;ctx.beginPath();ctx.arc(h.x,h.y-20,13,0,6.3);ctx.stroke();ctx.strokeStyle='#ffae5e';ctx.beginPath();ctx.arc(h.x,h.y-20,13,-1.57,-1.57+6.28*(h.lift||0));ctx.stroke()}
  if(sc.erase){const e=sc.erase,c=DRG.claw[2.1];e.t++;const k=Math.min(1,e.t/50);for(let yy=0;yy<c.height;yy+=2){const off=Math.round((Math.random()-.5)*k*30);ctx.globalAlpha=1-k;ctx.drawImage(silhouette(c,(yy>>1)&1?'#ffffff':'#d690ff'),0,yy,c.width,2,Math.round(e.x-c.width/2+off),Math.round(e.y-c.height*.45+yy),c.width,2)}ctx.globalAlpha=1;if(e.t%2===0)burst(e.x+rnd(-14,14),e.y+rnd(-10,10),4,['#ffffff','#d690ff','#7d22c0'],2.2,26,1)}
  drawEnemyProj(sc);
  for(const h of sc.hz)if(h.k==='fb'&&h.t>=0&&h.init){ctx.globalCompositeOperation='lighter';glow(h.x,h.y,14,'#ffd23a',.8);ctx.globalCompositeOperation='source-over';ctx.fillStyle=h.ref?'#ffffff':'#fff2a8';ctx.beginPath();ctx.arc(h.x,h.y,4,0,6.3);ctx.fill()}
  for(const r of sc.rings){ctx.strokeStyle=r.c;ctx.globalAlpha=1-r.r/r.max;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(r.x,r.y,r.r,r.r*.7,0,0,6.3);ctx.stroke();ctx.globalAlpha=1}
  const v=sc.voto;if(v&&!v.done){const cx=P.x,cy=P.y-14;ctx.globalAlpha=v.win?.5:.22;ctx.strokeStyle=v.win?'#6aff8a':'#e8e0ff';ctx.lineWidth=8;ctx.beginPath();ctx.arc(cx,cy,12,0,6.3);ctx.stroke();ctx.globalAlpha=1;
   ctx.strokeStyle=v.flash?'#ffffff':'#e8e0ff';ctx.lineWidth=v.flash?2:1;ctx.beginPath();ctx.arc(cx,cy,12,0,6.3);ctx.stroke();if(v.flash){ctx.globalCompositeOperation='lighter';glow(cx,cy,26,'#ffffff',v.flash/10);ctx.globalCompositeOperation='source-over'}
   if(!v.pressed){ctx.strokeStyle=v.win?'#6aff8a':'#b45cff';ctx.lineWidth=2;ctx.beginPath();ctx.arc(cx,cy,v.r,0,6.3);ctx.stroke()}
   for(let i=0;i<9;i++){const x=Math.round(cx-31+i*7),y=Math.round(cy+28);ctx.fillStyle=i<v.beat?(v.res[i]?'#d690ff':'#4a4060'):i===v.beat?((G.t>>3)&1?'#8a7ab0':'#2a2440'):'#2a2440';ctx.fillRect(x,y,5,4)}
   if(TOUCH){ctx.fillStyle=v.win?'#d690ff':'#5e2a9a';ctx.beginPath();ctx.arc(cx,cy,4,0,6.3);ctx.fill()}else text('C',cx,cy-3,v.win?'#ffffff':'#b9b0d0',1,'c');
   if(v.judge){const j=v.judge;text(j.s,cx,cy-40-(34-j.t)*.3,j.ok?(j.s==='PERFEITO'?'#ffffff':'#6aff8a'):'#ff8aa0',1,'c')}}
  const a=sc.aim;if(a&&!a.done){ctx.strokeStyle='rgba(229,184,255,.7)';ctx.lineWidth=1;ctx.setLineDash([2,3]);ctx.beginPath();ctx.moveTo(P.x,P.y-20);ctx.lineTo(a.x,a.y);ctx.stroke();ctx.setLineDash([]);ctx.strokeStyle='#ffffff';ctx.beginPath();ctx.arc(a.x,a.y,6+Math.sin(G.t*.3),0,6.3);ctx.stroke();ctx.fillStyle='#e5b8ff';ctx.fillRect(Math.round(a.x)-1,Math.round(a.y)-1,3,3)}
  if(sc.crk>0){ctx.strokeStyle='#d690ff';ctx.lineWidth=1;for(let i=0;i<14;i++){const an=i/14*6.28+.3,L=sc.crk*(50+(i*37)%40);let x=P.x,y=P.y;ctx.globalAlpha=.85;ctx.beginPath();ctx.moveTo(x,y);for(let k=1;k<=5;k++){x=P.x+Math.cos(an+Math.sin(k*1.7+i)*.3)*L*k/5;y=P.y+Math.sin(an+Math.sin(k*1.7+i)*.3)*L*k/5*.55;ctx.lineTo(x,y)}ctx.stroke()}ctx.globalAlpha=1;ctx.globalCompositeOperation='lighter';glow(P.x,P.y-10,30+sc.crk*30,'#b45cff',.5*sc.crk);ctx.globalCompositeOperation='source-over'}
  for(const l of sc.lift){l.y+=l.vy;l.a=Math.min(1,l.a+.05);ctx.save();ctx.globalAlpha=l.a;ctx.translate(Math.round(l.x),Math.round(l.y));ctx.rotate(G.t*l.r);ctx.drawImage(PROP.chunk[l.i],-6,-6);ctx.restore()}ctx.globalAlpha=1;
  if(sc.col){const w0=10+Math.sin(G.t*.4)*3;ctx.globalCompositeOperation='lighter';ctx.fillStyle='rgba(180,92,255,.35)';ctx.fillRect(P.x-w0*1.8,0,w0*3.6,P.y);ctx.fillStyle='rgba(255,236,255,.7)';ctx.fillRect(P.x-w0*.4,0,w0*.8,P.y);ctx.globalCompositeOperation='source-over'}
  if(sc.charge>0){for(let k=0;k<3;k++){const r=8+(sc.charge*60+k*20)%60;ctx.strokeStyle=k%2?'#ffffff':'#b45cff';ctx.globalAlpha=.8;ctx.lineWidth=2;ctx.beginPath();ctx.arc(P.x,P.y-20,r,0,6.3);ctx.stroke()}ctx.globalAlpha=1}
  if(sc.beam){const ex=P.x+(sc.beam.x-P.x)*4,ey=P.y-20+(sc.beam.y-P.y+20)*4,j=Math.sin(G.t*.9);ctx.globalCompositeOperation='lighter';for(const[wd,c,a2]of[[22+j*3,'#4a0a7a',.55],[14+j*2,'#b45cff',.75],[7,'#f0d0ff',.9],[3,'#ffffff',1]]){ctx.strokeStyle=c;ctx.globalAlpha=a2;ctx.lineWidth=wd;ctx.beginPath();ctx.moveTo(P.x,P.y-20);ctx.lineTo(ex,ey);ctx.stroke()}ctx.globalAlpha=1;
   for(let k=0;k<6;k++){const u=Math.random();part({x:P.x+(ex-P.x)*u+rnd(-6,6),y:P.y-20+(ey-P.y+20)*u+rnd(-6,6),vx:rnd(-.6,.6),vy:rnd(-.6,.6),l:20,L:20,c:pick(['#ffffff','#d690ff']),s:1,g:0,add:1})}glow(P.x,P.y-20,40,'#b45cff',.8);ctx.globalCompositeOperation='source-over'}
  drawPts();
  const lights=[{x:P.x,y:P.y-20,r:70,a:.6}];for(const[x,y]of FIRES)lights.push({x,y,r:46,a:.9,c:'#ff9f1a',ca:.25});if(D.alive)lights.push({x:D.hx,y:D.hy,r:110,a:.8,c:'#ffd23a',ca:.18},{x:D.x,y:D.y,r:130,a:.6});if(sc.crack)lights.push({x:280,y:10,r:180,a:.7,c:'#ffd23a',ca:.15});if(sc.bar.on)lights.push({x:110,y:250,r:90,a:.6,c:'#7fe0ff',ca:.15});if(P.eyesV)lights.push({x:P.x,y:P.y-30,r:80,a:.8,c:'#b45cff',ca:.3});if(P.risk>40&&!P.necro)lights.push({x:P.x,y:P.y-18,r:30+P.risk*.4,a:.8,c:P.risk>=76?'#ff4a8a':'#b45cff',ca:.08+P.risk/500});if(v&&!v.done)lights.push({x:P.x,y:P.y-10,r:40+v.n*8,a:1,c:'#b45cff',ca:.2+v.n*.04});for(const e of sc.en)lights.push({x:e.x,y:e.y-12,r:28,a:.6,c:'#ffb02a',ca:.1});
  lighting(sc.crater?'rgba(16,8,30,.5)':'rgba(24,8,10,.42)',lights);viewBegin();fogLayer(G.t*.2,VIEW.h*.55,.16,96);
  if(sc.gray>0){ctx.globalCompositeOperation='saturation';ctx.fillStyle=`rgba(128,128,128,${sc.gray})`;ctx.fillRect(0,0,VIEW.w,VIEW.h);ctx.globalCompositeOperation='source-over';ctx.fillStyle=`rgba(0,0,0,${sc.gray*.25})`;ctx.fillRect(0,0,VIEW.w,VIEW.h)}
  /* o eco da lembrança fica em cor sobre o mundo cinza */
  if(sc.echo){worldBegin();const e=sc.echo;e.t++;const fr=charFrame(e.id,'d','idle',(G.t>>5)&1,''),a=Math.min(1,e.t/16)*(.55+.1*Math.sin(G.t*.2));ctx.globalAlpha=a*1.3;ctx.drawImage(fr,Math.round(e.x-fr.width/2),Math.round(e.y-FY));ctx.globalCompositeOperation='lighter';ctx.globalAlpha=a*.22;ctx.drawImage(silhouette(fr,'#ffffff'),Math.round(e.x-fr.width/2),Math.round(e.y-FY));glow(e.x,e.y-22,22,'#fff6e8',.35*a);ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;if(G.t%4===0)part({x:e.x+rnd(-8,8),y:e.y-rnd(0,40),vx:0,vy:-.3,l:24,L:24,c:'#ffffff',s:1,g:0,add:1});viewBegin()}
  if(sc.imp>0&&sc.beam){sc.imp--;const inv=sc.imp%2===0;ctx.fillStyle=inv?'#000':'#fff';ctx.fillRect(0,0,VIEW.w,VIEW.h);worldBegin();ctx.strokeStyle=inv?'#fff':'#000';ctx.lineWidth=14;ctx.beginPath();ctx.moveTo(P.x,P.y-20);ctx.lineTo(P.x+(sc.beam.x-P.x)*4,P.y-20+(sc.beam.y-P.y+20)*4);ctx.stroke();const fr=frameOf(P);ctx.drawImage(silhouette(fr,inv?'#ffffff':'#000000'),Math.round(P.x-fr.width/2),Math.round(P.y-FY));if(D.arm){const c=DRG.claw[2.1];ctx.drawImage(silhouette(c,inv?'#ffffff':'#000000'),Math.round(D.arm.tx-c.width/2),Math.round(D.arm.ty-D.arm.lift-c.height*.45))}}}};
