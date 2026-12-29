/* =====================================================================
   s_fight.js — corredor, ginásio de Meiryo e Voto de Sacrifício.
   Golpes do dragão em executor.js, corpo em regalia.js e quadra em quadra.js.
   ===================================================================== */
const D={};
function resetDragon(){Object.assign(D,{still:false,eyeA:1,armTop:false,x:280,y:96,hx:280,hy:150,tx:280,ty:150,mouth:0,mt:0,wing:0,wingK:0,hp:500,max:500,cd:120,arm:null,gone:false,stag:0,floorMsg:false,fly:false,alive:true,vy:0,eye:0})}

function corTele(sc){for(const hz of sc.hz){if(hz.k==='panel'){const k=hz.t/hz.tele;ctx.globalAlpha=.25+k*.5;ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(hz.x,hz.y,hz.r*k,hz.r*.5*k,0,0,6.3);ctx.fill();ctx.globalAlpha=1;if(k>.5)ctx.drawImage(P2.panel,Math.round(hz.x-17),Math.round(hz.y-(1-k)*120-10))}
   if(hz.k==='boom'){ctx.strokeStyle=(hz.t>>2)&1?'#ff5a2a':'#ffd23a';ctx.beginPath();ctx.ellipse(hz.x,hz.y,hz.r,hz.r*.6,0,0,6.3);ctx.stroke()}}}
function yardTele(sc){Executor.tele(sc)}
function dmgDragon(n,x,y,weak){
 const sc=G.scene;
 if(G.cut||P.dead||D.hp<=0)return;
 if(sc.phase!==4){
  D.stag+=n;
  if(D.stag>=24){D.stag=0;D.cd+=23;sc.flinch=13;addWord('RECUOU',x,y-12,'#ffdc76')}
  POST.hit(x,y,.49);return
 }
 const factor=sc.opening?.86:weak?.46:.21;
 const dm=Math.min(D.hp,Math.max(1,Math.round(n*factor)));
 D.hp-=dm;sc.flinch=6;addNum(dm,x+rnd(-4,4),y,sc.opening?'#a3ffff':'#ffcf86');POST.hit(x,y,.82);
 if(D.hp<=0)sc.finale()
}
const FIRES=[[40,118],[130,116],[210,120],[360,118],[470,116],[530,120],[90,168],[519,192],[186,143]];
const RUBS=[[130,190,3],[150,256,4],[56,250,5],[236,214,2],[330,236,4],[404,196,3],[262,290,1],[452,246,5],[196,300,0]];
function arenaProps(){return[propObj(PROP.locker,420,232,{base:270}),propObj(PROP.locker,452,234,{base:272}),propObj(PROP.desk[1],360,290),propObj(PROP.desk[0],500,206),propObj(PROP.desk[1],30,180)]}
function drawArena(sc){Quadra.floor(sc)}
function deathMenu(sc,retry){const attempt=sc.attempt;G.cut=true;G.stats.deaths++;P.lie=true;sfx.scream();shake(5,20);setTimeout(()=>{if(G.scene===sc&&sc.attempt===attempt&&P.dead)openMenu({title:P.id==='estein'?'ESTEIN CAIU':'HAKKAI CAIU',sub:G.name==='a3dune'?'SORA AINDA PRECISA DE VOCÊ.':G.name==='yard'?'O EXECUTOR NÃO PARA.':'TENTE OUTRA VEZ.',items:[{t:'TENTAR DE NOVO',fn:()=>{if(Journey.retry())return;resetPlayerFlags();P.hp=Math.max(P.hp,100);P.dead=false;retry()}},{t:'TÍTULO',fn:()=>go('title')}]})},900)}
function heal(n){P.hp=Math.min(P.hpMax,P.hp+n);addWord('+'+n+' HP',P.x,P.y-50,'#6aff8a');sfx.ok()}

/* ---------------- 6.1 — CORREDOR EM CHAMAS ---------------- */
/* 3 colegas presos (não o Kuro, que evacua outros): a contagem fica no objetivo e vai para a tela final */
function corObj(){
 const task=G.prog.haruExit?'Saia pela Ala B':P.weapon?'Haru · 2-A a leste':'Cano abaixo da porta VIA 2-B';
 obj(task+' · salvos '+progView().saved+'/3')
}
SCN.corridor={enter(a){
 const sc=this,back=!!(a.retry||a.resume),s=shibuya();
 if(!back)G.prog.haruExit=false;
 resetPlayerFlags();
 Object.assign(sc,{combat:true,mapW:COR.W,mapH:COR.H,bounds:{x:8,y:104,w:COR.W-16,h:142},solids:[],en:[],ep:[],hz:[],rings:[],actors:[P],pipeHint:false,rescuing:null,lockL:null,lockR:null,blur:back?0:1});
 P.dirty=true;P.hp=a.retry?hpBase():back?P.hp:Math.max(80,P.hp);
 P.weapon=!!(s.pipe||back&&P.weapon);
  sc.waves=[{x:200,s:[['brasa',300,140],['brasa',300,220]]},{x:400,s:[['brasa',540,130],['brasa',540,230],['brasa',260,180]]},{x:600,s:[['brasa',740,140],['maior',760,200],['brasa',470,210]]},{x:720,s:[['lasca',860,150],['brasa',860,230],['brasa',600,140]]},{x:830,s:[['brasa',960,140],['lasca',950,220],['maior',700,190]]}].map(w=>Object.assign(w,{on:false,done:shibuya().cleared.includes(w.x)}));
  sc.jets=[{x:300,t:0},{x:640,t:80}];sc.doors=[{x:330,who:'st1',hp:3},{x:540,who:'st2',hp:3},{x:760,who:'st3',hp:3},{x:900,who:'haru',hp:4}].map(d=>Object.assign(d,{open:false,saved:false,prog:0}));
  for(const d of sc.doors)if(shibuya().saved.includes(d.who)||d.who==='haru'&&G.prog.haruExit)d.saved=d.open=true;
  sc.leftWarn=false;sc.kuroDone=!!(s.kuro||s.children||s.search);sc.baseHint='';
  sc.pipe={x:120,y:208,got:P.weapon};sc.photo={x:610,y:226,got:G.col.mem.includes(1)};sc.page={x:700,y:236,got:G.col.pages.includes(3)};
  sc.studs=[];P.face='s';P.flip=false;
  if(a.resume)arriveAt(a.resume==='studio'?[561,111,0,-14]:a.east?C1WAY.east:a.resume==='sala_2b'?C1WAY.annex:C1WAY.west);
  else if(a.east??G.prog.haruExit){P.x=880;P.y=190}
  else arriveAt(C1WAY.annex);
  c1Attach(sc);camSnap(sc,P.x,P.y-30);G.hud=true;
  sc.ints=[{x:sc.pipe.x,y:sc.pipe.y,r:18,label:'Pegar o cano de ferro',off:sc.pipe.got,fn:()=>sc.takePipe()},{x:sc.photo.x,y:sc.photo.y,r:16,label:'Foto no chão',off:sc.photo.got,fn:()=>sc.takePhoto()},{x:sc.page.x,y:sc.page.y,r:16,label:'Folha de papel',off:sc.page.got,fn:()=>sc.takePage()}];
  corridorDoors(sc);Rupture.restore(sc);
  if(c1Unlocked()&&!G.prog.haruExit)sc.baseHint='ATALHO · ALA B A OESTE';
  if(back){G.fade=1;fadeTo(0,14);G.cut=false;MUS.play('hunt');corObj();hudTutorial()}else sc.intro()},
 async intro(){
  const sc=this;G.cut=true;P.lie=true;P.lieR=Math.PI/2;A.loop('tinnitus');G.fade=1;
  const ren=npcObj(sc,'st1',188,147,{dirty:true}),nao=npcObj(sc,'st2',222,134,{dirty:true});
  walkTo(ren,351,105,2.1).then(()=>ren.hidden=true);
  walkTo(nao,561,105,2.1).then(()=>nao.hidden=true);
  await fadeTo(0,36);bark('st2:NAO','— Vou pegar as máscaras em Artes! Ren, pela enfermaria!',157);
  await wait(47);P.lie=false;P.lieR=null;P.pose='crouch';sfx.rubble();shake(3,13);
  for(let i=0;i<34;i++){sc.blur=1-(i+1)/34;await wait(1)}
  A.stop('tinnitus');P.pose=null;P.face='d';MUS.play('hunt');
  G.cut=false;corObj();await hudTutorial();
  toast('Cano a oeste · portas emperradas cedem a golpes');
  sc.baseHint=TOUCH?'':'Z GOLPE · SEGURE PARA GIRAR · X ESQUIVA · C PULSO · SHIFT GUARDA'
 },
 async takePipe(){const sc=this;sc.pipe.got=true;sc.ints[0].off=true;P.weapon=true;shibuya().pipe=true;corObj();c1Save();sfx.heavy();addWord('CANO DE FERRO',P.x,P.y-52,'#c8ccd8');await narr('Um cano solto do teto. Pesado, quente. Serve.');toast('Cano de ferro: mais alcance. Segure GOLPE para girar.')},
 async takePhoto(){this.ints[1].off=true;this.photo.got=true;await narr('A foto da turma. Kuro fazendo careta.');gotMem(1)},
 async takePage(){this.ints[2].off=true;this.page.got=true;await narr('Uma página chamuscada.');gotPage(3)},
 onDeath(){deathMenu(this,Incendio.retry)},
 targets(){const sc=this,L=Incendio.targets(sc);for(const d of sc.doors)if(!d.open&&Math.abs(P.x-(d.x+21))<34&&P.y<136)L.push({x:d.x+21,y:110,r:14,hit:n=>sc.hitDoor(d,n)});return L},
 hitDoor(d,n){if(d.open||G.cut)return;
  if(d.who==='haru'&&P.weapon&&(Incendio.near(this)||!this.waves[4].done)){addWord('PROTEJA A PORTA',P.x,P.y-53,'#ffcf8a');return}
  if(d.who==='haru'&&!this.leftWarn&&progView().saved<SAVED_T){this.leftWarn=1;bark('hakkai','— Ainda tem gente presa lá atrás...',140)}if(!P.weapon){if(!d.warn){d.warn=1;addWord('EMPERRADA',d.x+21,92,'#cfd6e4')}sfx.hit();return}d.hp-=n;sfx.heavy();shake(2,6);burst(d.x+21,100,8,['#a8845e','#5e4630'],1.6,18,2,.05);
  if(d.hp<=0){d.open=true;sfx.rubble();burst(d.x+21,96,20,['#a8845e','#5e4630','#a8c0d0'],2.2,26,2,.06);if(d.who==='haru')this.foundHaru(d);else{Rupture.unlock(this,d);c1Save()}}},
 update(){const sc=this;updPlayer(sc);updActors(sc);updInts(sc);updEnemies(sc);Rupture.knock(sc);c1Follow(sc);camFollow(sc,P.x,P.y-30,.1);
  if(!G.cut)Cerco.waves(sc);
  Incendio.tick(sc);if(G.cut)return;
  for(const j of sc.jets){if(shibuya()['valve'+(j.x===300?0:1)]){j.tele=j.on=false;continue}j.t=(j.t+1)%170;const on=j.t>=60&&j.t<100;j.on=on;j.tele=j.t>=30&&j.t<60;if(j.tele&&G.t%4===0)part({x:j.x+rnd(-3,3),y:108,vx:0,vy:.6,l:20,L:20,c:'#ffb050',s:1,g:0,add:1});if(on){if(G.t%2===0)for(let k=0;k<3;k++)ember(j.x+rnd(-8,8),rnd(104,246));if(Math.abs(P.x-j.x)<11&&!G.cut)hurt(10,j.x,P.y-10)}}

  for(let i=sc.hz.length;i--;){const h=sc.hz[i];h.t++;if(h.k==='panel'&&h.t===h.tele){sfx.rubble();shake(1.5,6,0,1);burst(h.x,h.y,12,['#e8e4d8','#8a8478'],2,20,2,.05);if(dist(P.x,P.y,h.x,h.y)<h.r)hurt(12,h.x,h.y-6);for(const e of sc.en)if(dist(e.x,e.y,h.x,h.y)<h.r)dmgEnemy(sc,e,2,true);sc.hz.splice(i,1)}
   else if(h.k==='boom'&&h.t===h.tele){sfx.explode();shake(3,10);burst(h.x,h.y-8,24,['#fff2a8','#ffd23a','#ff9f1a'],2.6,24,2);if(dist(P.x,P.y,h.x,h.y)<h.r)hurt(14,h.x,h.y);sc.hz.splice(i,1)}}
  for(let i=sc.rings.length;i--;){const r=sc.rings[i];r.r+=3;if(r.r>r.max)sc.rings.splice(i,1)}
  sc.rescuing=null;for(const s of sc.studs){if(s.saved)continue;const d=s.door,near=dist(P.x,P.y,d.x+21,124)<26;if(near&&!P.moving&&!G.cut&&P.atkT===0){sc.rescuing=s;if(!d.ws){d.ws=1;if(shibuya().tank!==0){spawnEnemy(sc,'brasa',d.x-60,200);if(!sc.partner)spawnEnemy(sc,'brasa',d.x+100,210)}}d.prog+=1/(shibuya().tank===0?58:shibuya().given?85:sc.partner?115:180);if(d.prog>=1){s.saved=d.saved=true;if(c1Rescue(s.id))gainXP(25,s.x,s.y-60);c1Save();s.pose=null;s.shiver=false;addWord(C1People[s.id].toUpperCase()+' A SALVO!',s.x,s.y-50,'#6aff8a');sfx.ok();corObj();bark(s.id,({st1:'— Minha irmã tá me esperando!',st2:'— Vi a Haru na 2-A!',st3:'— Vou buscar a lista!'})[s.id],125);walkTo(s,-30,180,1.6).then(()=>{s.hidden=true})}}}
  if(sc.rescuing){const d=sc.rescuing.door;qte('TIRANDO O COLEGA','▮'.repeat(Math.round(d.prog*10))+'▯'.repeat(10-Math.round(d.prog*10)))}else if(QTE&&QTE.a==='TIRANDO O COLEGA')qte(null);
  if(!sc.kuroDone&&P.x>=440&&P.x<640&&!G.cut&&!sc.rescuing&&!Incendio.near(sc)&&!sc.crise.warn){sc.kuroDone=true;shibuya().kuro=true;sc.kuroScene()}
  if(G.t%3===0)ash();if(G.t%5===0)ember(rnd(cam.x,cam.x+VIEW.w),rnd(104,140));
  if(!G.cut&&!sc.pipe.got&&P.x>200&&!sc.pipeHint){sc.pipeHint=1;toast('O cano de ferro ficou perto da entrada!');}},
 async kuroScene(){
  // Kuro já desceu com os alunos. Sua voz vem da escada da recepção.
  const sc=this;G.cut=true;P.face='u';sfx.thud(.6);
  await say('kuro','— Shin! Tô na recepção. Dois pequenos ficaram atrás dos armários. Não posso soltar o portão!');
  await say('hakkai','— Aguenta aí, Kuro! A escada fica na Ala B?');
  await say('kuro','— Isso! Tira eles daqui e eu libero a passagem da 2-A!');corObj();G.cut=false;c1Save()
 },
 async foundHaru(d){const sc=this;G.cut=true;obj('');const h=mk('haru',d.x+21,116,{pose:'crouch',shiver:true,v:'f'});sc.actors.push(h);await walkTo(P,d.x+21,138,1.2);P.face='u';
  const s=shibuya();await zoomTo(1.77,P.x,P.y-30,12,.47);
  await say('haru',s.roof==='dream'?'— Ouvi as duas batidas. Sabia que era você.':s.roof==='photo'?'— Shin... perdi o celular. Nossa foto...':'— O último saiu pela janela. A estante caiu antes que eu passasse.','worry');
  await say('hakkai','— Me dá a mão. No três, a gente puxa.','angry');
  P.pose='reach';h.pose='reach';h.shiver=false;sfx.heavy();shake(2,8,0,1);
  await wait(13);await Promise.all([walkTo(P,P.x-12,P.y+19,1.45),walkTo(h,P.x-6,142,1.45)]);
  P.pose=h.pose=null;h.dirty=true;sfx.rubble();chunks(d.x+23,109,14);shake(3,13,1,0);await zoomReset(12);
  await say('haru',s.saved.length===3?'— Vi os três saírem. O pátio fica do outro lado da Ala B.':'— Ainda tem gente aqui. Eu cuido dos seus cortes. Você abre caminho.');
  G.prog.haruExit=true;talkOnce('haruSafe',130);
  sc.partner=h;sc.path=[];h.pose=null;h.shiver=false;
  c1Save();corObj();sc.baseHint='ALA B A LESTE · OU VOLTE PELOS COLEGAS';G.cut=false},
 draw(){const sc=this,w=VIEW.w,h=VIEW.h;worldBegin();SCENERY.draw(ENV.cor,'cor');Incendio.draw(sc);drawAccess(sc);
  for(const d of sc.doors){
   if(!d.open)ctx.drawImage(SCENERY.prop(P2.door,'door'),d.x,COR.top-74+4);else{ctx.fillStyle='#120c0a';ctx.fillRect(d.x+3,COR.top-66,36,66);ctx.globalCompositeOperation='lighter';glow(d.x+21,COR.top-30,24,'#ff7a2a',.4);ctx.globalCompositeOperation='source-over'}if(d.prog>0&&d.prog<1){ctx.fillStyle='#0a0612';ctx.fillRect(d.x+5,COR.top-82,32,4);ctx.fillStyle='#6aff8a';ctx.fillRect(d.x+6,COR.top-81,Math.round(30*d.prog),2)}}
  for(const j of sc.jets){ctx.fillStyle='#4a4e56';ctx.fillRect(j.x-4,0,8,COR.top-8);ctx.fillRect(j.x-7,COR.top-12,14,5);if(j.tele){ctx.globalAlpha=.25+.2*Math.sin(G.t*.6);ctx.fillStyle='#ff9f1a';ctx.fillRect(j.x-10,COR.top+8,20,COR.H-COR.top-28);ctx.globalAlpha=1}
   if(j.on)LUZ.jet(j.x,COR.top-8,148)}

  if(!sc.pipe.got){ctx.drawImage(P2.pipe,sc.pipe.x-14,sc.pipe.y-8);if((G.t>>4)&1){ctx.fillStyle='#fff6c8';ctx.fillRect(sc.pipe.x+8,sc.pipe.y-12,1,1)}}
  if(!sc.photo.got)ctx.drawImage(P2.photo,sc.photo.x-9,sc.photo.y-10);if(!sc.page.got){ctx.drawImage(P2.page,sc.page.x-7,sc.page.y-14+Math.sin(G.t*.08)*1.5);ctx.globalCompositeOperation='lighter';glow(sc.page.x,sc.page.y-8,10,'#fff6c8',.4);ctx.globalCompositeOperation='source-over'}
  Incendio.doorSigns(sc);Rupture.detail(sc);TELE.mark(corTele,sc);
  sortDraw(sc.actors,sc.crise.blocks,sc.en);drawEnemyProj(sc);
  for(const r of sc.rings){ctx.strokeStyle=r.c;ctx.globalAlpha=1-r.r/r.max;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(r.x,r.y,r.r,r.r*.7,0,0,6.3);ctx.stroke();ctx.globalAlpha=1}

  drawPts();const L=[{x:20,y:119,r:80,a:.82,c:'#ffc379',ca:.16},{x:141,y:62,r:78,a:.74,c:'#ffbd78',ca:.14},{x:960,y:119,r:80,a:.82,c:'#ffc379',ca:.16},{x:P.x,y:P.y-20,r:64,a:.6},{x:930,y:110,r:80,a:.6,c:'#ff9a3a',ca:.25}];for(const j of sc.jets)if(j.on)L.push({x:j.x,y:170,r:70,a:.9,c:'#ff9f1a',ca:.25});for(const e of sc.en)L.push({x:e.x,y:e.y-12,r:30,a:.6,c:'#ffb02a',ca:.12});for(let x=60;x<COR.W;x+=150)L.push({x,y:100,r:50,a:.5,c:'#ff7a2a',ca:.12});
  lighting('rgba(24,10,22,.4)',Incendio.light(sc,L));viewBegin();const g=ctx.createRadialGradient(w/2,h/2,40,w/2,h/2,w*.7);g.addColorStop(0,'rgba(30,24,26,0)');g.addColorStop(1,'rgba(30,24,26,.7)');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);fogLayer(G.t*.21,h*.11,.15,92);

  if(sc.blur>0){ctx.globalAlpha=sc.blur*.45;ctx.drawImage(cv,0,0,W,H,2,1,W,H);ctx.drawImage(cv,0,0,W,H,-2,-1,W,H);ctx.globalAlpha=sc.blur*.25;ctx.fillStyle='#e8e4f0';ctx.fillRect(0,0,w,h);ctx.globalAlpha=1}}};

/* Ginásio de Meiryo */
const COVERS=[[96,130,'p'],[448,128,'p'],[250,196,'c'],[372,250,'c']];
SCN.yard={enter(a){resetPlayerFlags();const sc=this;sc.combat=true;sc.mapW=AR.W;sc.mapH=AR.H;sc.bounds={x:12,y:168,w:536,h:154};
  resetDragon();sc.noPulse=false;sc.speedMul=1;sc.ints=null;sc.baseHint='';sc.enraged=false;sc.jaw=0;sc.dome=0;sc.domeHit=0;sc.flinch=0;
  if(!a.retry||a.phase===2)shibuya().scars=[];sc.opening=0;sc.focus=null;sc.beam=null;sc.beamT=0;sc.finaleOn=0;sc.hz=[];sc.rings=[];sc.trail=[];sc.vn=0;sc.callT=null;sc.en=[];sc.ep=[];sc.crack=1;sc.bar={hp:100,on:false,y:262,x2:204};sc.voto=null;sc.crater=false;sc.inClimax=0;sc.gray=0;sc.crk=0;sc.lift=[];sc.col=0;sc.imp=0;
  sc.haru=mk('haru',P.x,P.y,{v:'f'});sc.lu=mk('lucios',-30,290);sc.ji=mk('jinichi',-30,300);sc.lu.hidden=sc.ji.hidden=true;sc.actors=[P,sc.haru,sc.lu,sc.ji];
  sc.covers=COVERS.map(([x,y,k])=>{const im=k==='p'?PROP.pillar:Rupture.bench();return{x,y,k,im,hp:2,base:k==='p'?y+56:y+38,w:im.width}});
  sc.solids=RUBS.map(([x,y,i])=>{const im=PROP.chunk[i];return{x:x+2,y:y+im.height-10,w:im.width-4,h:8,rub:true,hp:3,img:im,ix:x,iy:y}}).concat(sc.covers.map(c=>{const s={x:c.x+3,y:c.base-10,w:c.w-6,h:8,cover:c};c.solid=s;return s}));
  sc.props=arenaProps();P.dead=false;P.dirty=true;P.hpMax=hpBase();if(a.retry)P.hp=P.hpMax;P.hp=clamp(P.hp,1,P.hpMax);
  G.hud=true;G.boss=false;G.climax=true;G.climaxBar='ten';G.tenLabel=null;sc.protecting=false;sc.fall=null;sc.echo=null;sc.erase=null;sc.taught={};sc.orbCue=null;A.loop('fire');A.loop('drone');MUS.state('combat');sc.phase=a.phase||2;sc.attempt=(sc.attempt||0)+1;
  G.bossBar=null;G.riskShow=false;
  Object.assign(P,{guard:false,iframe:0,pdCd:0,comboWin:0,dashCd:0,combo:0,lieR:null,passiva:false});
  Object.assign(sc,{ball:null,rescue:null,restart:null,scales:0,age:0,chain:0,lostSide:0});
  if(a.stage)sc.restore(a.stage);
  if(sc.phase===2)sc.intro2();
  else if(a.vow||a.rescue){
   sc.recovering=true;sc.setup3(true);sc.recovering=false;sc.scales=3;sc.inClimax=1;sc.bar.on=false;G.cut=true;
   Object.assign(D,{hx:154,tx:154,hy:153,ty:153});sc.afterFall();
   if(a.vow){
    P.x=sc.haru.x+10;P.y=sc.haru.y+2;sc.haru.lie=P.lie=true;P.lieR=Math.PI/2;
    D.arm={tx:P.x,ty:P.y,lift:104,side:-1,big:2};D.armTop=true;sc.dome=1;
    sc.promise(true)
   }else sc.rescueRun()
  }else if(sc.phase===4){
   Object.assign(sc.haru,{x:60,y:290,pose:'crouch'});P.x=200;P.y=263;P.face='u';P.fx=0;P.fy=-1;
   sc.afterFall();camSnap(sc,214,222);G.fade=1;fadeTo(0,20);sc.start4(a.vn??3)
  }else sc.setup3(true)},
 afterFall(){
  Object.assign(this.lu,{x:22,y:196,hidden:false,lie:true,raise:false,pose:null});
  Object.assign(this.ji,{x:440,y:224,hidden:false,lie:true,static:false,pose:null})
 },
 snapshot(){return {hp:this.covers.map(c=>c.hp),rubble:this.solids.filter(s=>s.rub).map(s=>s.ix),scars:JSON.parse(JSON.stringify(shibuya().scars||[]))}},
 restore(stage){
  for(let i=0;i<this.covers.length;i++){const c=this.covers[i];c.hp=stage.hp[i];c.dead=c.hp<=0}
  this.solids=this.solids.filter(s=>s.rub?stage.rubble.includes(s.ix):!s.cover?.dead);
  shibuya().scars=stage.scars.map(a=>a.slice())
 },
 checkpoint(arg){
  this.restart={...arg,stage:this.snapshot()};saveCk('yard',this.restart)
 },
 async intro2(){const sc=this;G.cut=true;P.x=500;P.y=290;Object.assign(sc.haru,{x:516,y:294,follow:false,pose:null,down:false});
  Object.assign(D,{eyeA:0,still:true,hy:207,ty:207,hx:280,tx:280,wingK:0,hp:0});sc.focus={x:428,y:248};camSnap(sc,428,200);G.fade=1;MUS.stop();A.loop('drone');await fadeTo(0,31);
  sc.ball={x:427,y:244,z:38};
  for(let i=0;i<83;i++){
   const b=sc.ball;
   b.x-=1.97;b.y-=.32;b.z=Math.abs(Math.cos(i*.081))*40*(1-i/85);
   if(i===19||i===58)sfx.thud(i===19?.56:.28);
   sc.focus.x=b.x;sc.focus.y=b.y;await wait(1)
  }
  sfx.heart();await say('haru',shibuya().volley?'— É a bola do Kuro. Shin, olha em cima dela.':'— Shin... por que parou de rolar?','fear');
  await sc.shot(D.hx,D.hy+3,2,22,.59,'0,10,4');
  for(let i=1;i<=24;i++){D.eyeA=i/24;if(i===10)sfx.danger();await wait(1)}
  sfx.heart();await wait(18);D.still=false;D.ty=116;D.mt=1;D.wingK=1.3;
  sc.ball=null;zoomReset(16);sc.focus={x:280,y:175};
  MUS.sting();sfx.roar();shake(5,31,0,1);POST.wave(280,181,1.4);
  for(const x of [212,341])chunks(x,182,11);
  for(let k=0;k<3;k++)sc.rings.push({x:D.hx,y:D.hy+20,r:10+k*14,max:260,c:k%2?'#ffd23a':'#fff6c8'});
  bossCard('EXECUTOR DE AETHERIA','DRAGÃO DE OURO · NAÇÃO AETHERIA');D.hp=D.max;await wait(84);
  D.mt=0;sc.focus=P;MUS.state('combat',.4);A.stop('drone');await wait(21);
  await say('haru','— A porta da esquerda! Tem gente do outro lado!','fear');
  await say('hakkai','— Segura em mim. Quando ele soprar, fica atrás dos bancos.','angry');
  sc.focus=null;sc.haru.follow=true;heal(20);G.cut=false;Executor.begin(sc,2);
  if(shibuya().core){P.ten=Math.min(100,P.ten+shibuya().core*6);POST.wave(P.x,P.y,1)}
 },
 onDeath(){const sc=this;A.stop('core');G.riskShow=false;
  const arg=sc.restart||{phase:sc.phase,vn:sc.vn};
  deathMenu(sc,()=>go('yard',{...arg,retry:true}))},
 targets(){const sc=this,L=enemyTargets(sc);for(const s of sc.solids)if(s.rub)L.push({x:s.x+s.w/2,y:s.y,r:Math.max(s.w,12)/2,hit:n=>sc.hitRubble(s,n)});
  for(const h of sc.hz){if(h.k==='fb'&&!h.ref&&h.init)L.push({x:h.x,y:h.y,r:shibuya().volley?14:10,hit:()=>Executor.reflect(sc,h)});
   if(h.k==='slam'&&h.t>6&&h.t<h.tele&&h.defl<3)L.push({x:h.x,y:h.y-10,r:18,hit:n=>{
    h.defl++;dmgDragon(n,h.x,h.y-30,true);
    if(h.defl===3){sfx.deflect();P.ten=Math.min(100,P.ten+12);Executor.storeCharge(sc)}
   }})}
  if(D.alive&&D.hp>0&&!D.fly&&!D.gone)L.push({x:D.hx,y:D.hy+26,r:sc.phase===4?28:18,hit:n=>dmgDragon(n,D.hx,D.hy+6,D.hy>165)});return L},
 hitRubble(s,n){s.hp-=n;burst(s.x+s.w/2,s.y-4,7,['#8a8680','#6a6660','#b0aca4'],1.8,20,2,.05);if(s.hp<=0){this.solids.splice(this.solids.indexOf(s),1);sfx.rubble();G.stats.rubble++;burst(s.x+s.w/2,s.y-4,22,['#8a8680','#6a6660','#b0aca4'],2.4,30,2,.06)}},
 hitCover(c){if(c.dead)return;c.hp--;sfx.rubble();shake(2,8);burst(c.x+c.w/2,c.base-20,14,['#8a8680','#b0aca4','#ffd23a'],2,22,2,.05);if(c.hp<=0){c.dead=true;this.solids=this.solids.filter(s=>s!==c.solid);burst(c.x+c.w/2,c.base-16,30,['#8a8680','#6a6660','#b0aca4'],2.8,30,2,.06);addWord('COBERTURA CAIU',c.x+c.w/2,c.base-50,'#cfd6e4')}},

 haruHit(x,y,r){const h=this.haru;if(this.phase!==2||!h.follow||h.down||G.t<h.safeUntil||(P.guard||P.dashT>0)&&dist(P.x,P.y,h.x,h.y)<42)return;if(dist(h.x,h.y,x,y)<r){h.down=true;h.pose='crouch';h.lift=0;sfx.hurt();addWord('HARU CAIU!',h.x,h.y-46,'#ffae5e');shake(1.5,8)}},
 dragonAI(){Executor.tick(this)},
 atkLane(sweep){
  const a=clamp(P.x-22,sweep?72:13,sweep?444:503);
  const offsets=sweep?[-58,0,58]:[];
  if(!sweep)offsets.push(0);
  offsets.forEach((dx,i)=>{
   const x=a+dx;
   const shelter=this.covers.filter(c=>!c.dead&&c.x+c.w>x&&c.x<x+44).map(c=>({x:c.x-3,y:c.base-5,w:c.w+6,h:54,cover:c}));
   this.hz.push({k:'lane',x,y:168,w:44,h:158,t:-i*31,tele:shibuya().side==='light'?58:47,act:24,shelter})
  });
  D.tx=a+offsets[0]+22;D.ty=137;sfx.warn()
 },
 atkSlam(x,y,bar){
  sfx.warn();D.eye=36;
  const side=x<D.x?-1:1;
  D.tx=clamp(x-62*side,98,462);D.ty=132;this.hz.push({k:'slam',x,y,r:34,t:0,tele:76,defl:0,bar});
  const sx=D.x+side*63,sy=D.y+46;
  D.arm={tx:sx,ty:sy,lift:0,big:1.6,side,sx,sy};sfx.roar()
 },
 atkTail(){sfx.warn();this.hz.push({k:'tail',y:clamp(P.y,180,316),t:0,tele:54,dir:P.x<280?1:-1});sfx.roar()},

 update(){const sc=this;
  if(sc.fall)for(const f of sc.fall)f.t++;
  if(sc.erase)sc.erase.t++;
  if(sc.imp>0)sc.imp--;
  if(sc.domeHit>0)sc.domeHit--;
  if(sc.echo)sc.echo.t++;
  for(const l of sc.lift){l.y+=l.vy;l.a=Math.min(1,l.a+.05)}
  if(sc.protecting){updActors(sc);sc.advanceRescue();return}
  if(sc.voto&&!sc.voto.done){sc.updVoto();updActors(sc);camFollow(sc,P.x,P.y-40,.08);return}
  updPlayer(sc);updActors(sc);sc.dragonAI();updInts(sc);updEnemies(sc);

  const f=sc.focus||P;camFollow(sc,sc.focus||G.cut?f.x:f.x+clamp((D.hx-f.x)*.19,-31,31),f.y-40,.1);const h=sc.haru;
  if(h.follow&&!h.down){
   const end=sc.trail.at(-1)||[h.x,h.y];
   if(dist(P.x,P.y,...end)>1)sc.trail.push([P.x,P.y]);
   let budget=dist(h.x,h.y,P.x,P.y)>29?3.87:1.82;
   h.moving=false;
   while(sc.trail.length&&budget>0){
    const [x,y]=sc.trail[0],dx=x-h.x,dy=y-h.y,l=Math.hypot(dx,dy);
    if(sc.trail.length<15&&dist(P.x,P.y,h.x,h.y)<17)break;
    if(l<.1){sc.trail.shift();continue}
    const step=Math.min(budget,l);h.x+=dx/l*step;h.y+=dy/l*step;
    budget-=step;setFacing(h,dx,dy);h.moving=true;
    if(step===l)sc.trail.shift()
   }
   if(h.moving)h.anim++
  }
  if(h.down&&!G.cut){h.moving=false;const near=dist(P.x,P.y,h.x,h.y)<24;if(!WP||WP.o!==h)wprompt('atk',h,'SEGURE');if(near&&inp.h('atk')){h.lift+=1/50;if(h.lift>=1){h.down=false;h.safeUntil=G.t+145;P.chg=0;h.pose=null;WP=null;sc.trail=[];sfx.ok();bark('haru','— T-tô bem... vai!',90)}}}else if(WP&&WP.o===h)WP=null;
  if(!G.cut&&sc.phase===2&&P.x<70&&P.y>264){if(h.down||dist(P.x,P.y,h.x,h.y)>60){if(!sc.callT||G.t-sc.callT>200){sc.callT=G.t;bark('hakkai','— Haru! Comigo!',100)}}else sc.cut3()}
  if(!G.cut&&sc.phase===3){for(const z of sc.hz)if(z.k==='fb'&&z.init&&!z.ref&&!sc.taught.fb&&dist(z.x,z.y,P.x,P.y-12)<80){sc.taught.fb=1;sc.orbCue=z;wprompt('atk',()=>({x:z.x+25,y:z.y+29}),'REBATA')}if(sc.taught.fb===1&&WP&&!sc.hz.includes(sc.orbCue)){WP=null;sc.taught.fb=0}
   if(sc.bar.on&&!sc.taught.half&&sc.bar.hp<50){sc.taught.half=1;bark('lucios','— Não vou aguentar muito!',110)}}
  for(let i=sc.hz.length;i--&&!G.cut;){const z=sc.hz[i];z.t++;if(z.t<0)continue;if(sc.updHz(z))sc.hz.splice(i,1)}
  for(let i=sc.rings.length;i--;){const r=sc.rings[i];r.r+=3;if(r.r>r.max)sc.rings.splice(i,1)}
  if(sc.phase===3&&sc.bar.on&&!G.cut)Executor.barrier(sc);
  if(sc.phase===4&&!G.cut&&!P.dead)Executor.pulse(sc);
  if(G.t%3===0)ash();if(!sc.crater&&G.t%4===0)for(const fp of FIRES)ember(fp[0],fp[1]);
 },
 jiAI(){const ji=this.ji;if(ji.hidden)return;let best=null,bd=90;for(const e of this.en){const d=dist(ji.x,ji.y,e.x,e.y);if(d<bd){bd=d;best=e}}
  if(best){if(bd>16){const dx=best.x-ji.x,dy=best.y-ji.y;ji.x+=dx/bd*1.3;ji.y+=dy/bd*1.3;setFacing(ji,dx,dy);ji.moving=true;ji.anim++;ji.pose=null}else{ji.moving=false;ji.pose=(G.t>>3)&1?'atk1':'atk2';if(G.t%20===0){dmgEnemy(this,best,.5,false);burst(best.x,best.y-12,6,['#ffe070','#ffffff'],1.4,8,1);sfx.hit()}}}
  else{ji.pose=null;const dx=118-ji.x,dy=300-ji.y,l=Math.hypot(dx,dy);if(l>2){ji.x+=dx/l;ji.y+=dy/l;setFacing(ji,dx,dy);ji.moving=true;ji.anim++}else{ji.moving=false;ji.face='u'}}},
 updHz(h){const sc=this,pin=(x,y,w,hh)=>P.x>x&&P.x<x+w&&P.y>y&&P.y<y+hh;if(h.t===1&&(h.k==='lane'||h.k==='slam'||h.k==='tail'||h.k==='wing'))sfx.danger();
  if(h.k==='nova'||h.k==='dive'||h.k==='eclipse')return Executor.hazard(sc,h);
  if(h.k==='fb')return Executor.orb(sc,h);
  if(h.k==='lane'||h.k==='gf')return Executor.lane(sc,h);
  if(h.k==='slam'){if(D.arm){
   const k=clamp(h.t/h.tele,0,1);
   const reach=ease(clamp(h.t/28,0,1)),a=D.arm;
   a.tx=a.sx+(h.x-a.sx)*reach;a.ty=a.sy+(h.y-a.sy)*reach;
   a.lift=reach*(h.defl>=3?74+Math.max(0,h.t-h.tele)*4:h.t>h.tele?Math.max(0,h.t-h.tele-8)*5:89*(1-k**3))
  }
   if(h.t===h.tele){
    if(sc.phase===3&&h.defl>=3){Executor.crack(sc);if(G.cut)return true}
    if(sc.phase===4&&h.defl>=3){
     Executor.expose(sc,72,h.x,h.y-34);
     sfx.glass()
    }
    POST.hit(h.x,h.y,1.28);Rupture.mark(h);const dmg=h.defl>=3?0:18;sfx.boom();shake(4,14,0,1);chunks(h.x,h.y,12);burst(h.x,h.y,26,['#8a8680','#b0aca4','#fff2a8'],2.8,28,2,.04);if(dmg&&Math.hypot(P.x-h.x,(P.y-h.y)/.6)<h.r)hurt(dmg,h.x,h.y-10);if(dmg)sc.haruHit(h.x,h.y,h.r);if(h.bar&&sc.bar.on&&h.defl<3)sc.barHit(18,h.x);if(h.defl<3)sc.hz.push({k:'ring',x:h.x,y:h.y,r:8,max:110,t:0})}
   if(h.t>h.tele+18){D.arm=null;return true}return false}
  if(h.k==='ring'){h.r+=3;if(!h.hit&&Math.abs(Math.hypot(P.x-h.x,(P.y-h.y)/.6)-h.r)<5){if(hurt(10,h.x,h.y))h.hit=1}if(!h.hh&&Math.abs(Math.hypot(sc.haru.x-h.x,(sc.haru.y-h.y)/.6)-h.r)<4){h.hh=1;sc.haruHit(sc.haru.x,sc.haru.y,99)}return h.r>h.max}
  if(h.k==='tail'){if(h.t===h.tele){h.sx=h.dir>0?-20:AR.W+20;sfx.dash()}if(h.t>h.tele){h.sx+=h.dir*21;if(!h.hit&&Math.abs(P.x-h.sx)<16&&Math.abs(P.y-h.y)<14){if(hurt(12,h.sx,h.y)){h.hit=1;P.stun=30}}if(Math.abs(sc.haru.x-h.sx)<16&&Math.abs(sc.haru.y-h.y)<14)sc.haruHit(sc.haru.x,sc.haru.y,99);shake(1,2)}return h.t>h.tele+30}
  if(h.k==='boom'){if(h.t===h.tele){sfx.explode();shake(3,10);burst(h.x,h.y-8,24,['#fff2a8','#ffd23a','#ff9f1a'],2.6,24,2);if(dist(P.x,P.y,h.x,h.y)<h.r)hurt(14,h.x,h.y);return true}return false}
  return true},
 barHit(n,x=110){
  this.bar.x=x;this.bar.flash=15;this.bar.hp-=n;sfx.glass();shake(1.5,6);burst(x,262,10,['#bff4ff','#7fe0ff'],1.8,20,1);
  if(this.bar.hp<=0&&!G.cut){this.bar.hp=0;P.hp=0;P.dead=true;this.onDeath()}
 },
 async cut3(){
  const sc=this;G.cut=true;sc.haru.follow=false;sc.hz=[];D.arm=null;D.mt=0;WP=null;obj('');hint('');
  [...sc.en].forEach(e=>killEnemy(sc,e,true));sc.ep=[];
  Object.assign(sc.lu,{hidden:false,x:-20,y:286});Object.assign(sc.ji,{hidden:false,x:-20,y:300});
  walkTo(sc.lu,60,286,1.4);await walkTo(sc.ji,72,302,1.4);sc.lu.face='u';sc.ji.face='u';
  sc.lu.pose='raise';sc.lu.raise=true;sc.bar.on=true;sfx.pulse();POST.wave(60,262,1);
  await sc.shot(sc.lu.x,sc.lu.y-20,2,16,.5,'0,20,30');
  await say('lucios','— Jinichi, tira a garota da linha de fogo. Eu seguro a barreira!','angry');
  await zoomReset(12);sc.focus=null;await say('lucios','— Garoto, devolva as bolas de fogo! Quando ele erguer a garra, bata nela três vezes.');
  sc.setup3(false);bark('haru','— Olha a luz na barreira! Ele vai acertar ali!',102)
 },
 setup3(fresh){const sc=this;sc.phase=3;
  if(fresh){Object.assign(sc.haru,{follow:false,down:false,pose:'crouch',shiver:true,x:60,y:290,v:'f'});Object.assign(sc.lu,{hidden:false,x:80,y:290,raise:true,pose:'raise',face:'u'});Object.assign(sc.ji,{hidden:false,x:118,y:304,face:'u',static:true})}
  else{/* vindo da cena: cada um caminha até o posto, ninguém pula de lugar */
   Object.assign(sc.haru,{follow:false,down:false,pose:null,shiver:false,v:'f'});walkTo(sc.haru,60,290,2.2).then(()=>Object.assign(sc.haru,{pose:'crouch',shiver:true}));
   Object.assign(sc.lu,{hidden:false,raise:true,pose:'raise'});walkTo(sc.lu,80,290,1.2).then(()=>{sc.lu.face='u'});
   Object.assign(sc.ji,{hidden:false,static:false});walkTo(sc.ji,118,304,1.2).then(()=>Object.assign(sc.ji,{face:'u',static:true}))}sc.bar={hp:100,on:true,y:262,x2:204};sc.t3=0;
  if(fresh){P.x=150;P.y=244;P.fx=0;P.fy=-1;P.face='u';camSnap(sc,150,250);G.fade=1;fadeTo(0,20)}else heal(20);
  P.dead=false;G.npcBar=null;G.cut=false;Executor.begin(sc,3);sc.ints=null;
  if(!sc.recovering)sc.checkpoint({phase:3})
 },
 shot(x,y,z,f=18,vig=.55,vc){this.focus={x,y:y+40};return zoomTo(z,x,y,f,vig,vc)},
 async climax(){const sc=this;if(sc.inClimax)return;sc.inClimax=1;G.cut=true;sc.hz=[];sc.ints=null;WP=null;obj('');hint('');D.arm=null;[...sc.en].forEach(e=>killEnemy(sc,e,true));sc.ep=[];Object.assign(P,{atkT:0,dashT:0,guard:false,dead:false});G.npcBar=null;MUS.state('tension',.8);
  sc.jaw=0;D.mt=1;D.ty=104;D.tx=181;sc.flinch=0;
  await sc.shot(D.hx,D.hy-8,2,14,.52);sfx.roar();POST.wave(D.hx,D.hy,1.8);
  for(let j=0;j<3;j++){sfx.crack();chunks(76+j*61,170,6);shake(3,12,0,1);await wait(9)}
  // A defesa resistiu. Lúcios gasta o resto da barreira para desviar a viga.
  await sc.shot(115,227,1,16,.32);
  sc.fall=[23,65,124,173].map((x,i)=>({x,y:260,t:-i*2,T:38}));
  await wait(43);sfx.glass();sfx.boom();shake(5,16,0,1);POST.wave(105,250,1.35);
  sc.fall=null;sc.bar.on=false;burst(100,262,52,['#bff4ff','#7fe0ff','#ffffff'],3.4,40,2);
  sc.lu.raise=false;sc.lu.pose=null;sc.ji.static=false;sc.ji.pose=null;
  sc.lu.fly={sx:sc.lu.x,sy:sc.lu.y,tx:22,ty:196,t:0,T:30,h:30};
  sc.ji.fly={sx:sc.ji.x,sy:sc.ji.y,tx:440,ty:224,t:0,T:51,h:42};
  await wait(33);D.mt=0;sc.focus=null;sc.rescueRun()
 },
 async rescueRun(){
  const sc=this,h=sc.haru;
  sc.checkpoint({phase:3,rescue:true});
  Object.assign(h,{pose:'crouch',shiver:true,follow:false,down:false});
  Object.assign(P,{goal:null,atkT:0,dashT:0,guard:false,chg:0,stun:0});
  await zoomReset(12);sc.focus=null;
  await say('haru','— Shin! O teto!','fear');
  await narr(TOUCH?'Corra até Haru. Toque em ESQUIVA perto dela para cobri-la.':'Corra até Haru. Use X perto dela para cobri-la.');
  const max=126+Math.ceil(dist(P.x,P.y,h.x,h.y)/1.9);
  sc.rescue={max,t:0,ok:false};sc.protecting=true;sfx.danger();
  sc.fall=[[-14,-8],[12,-4],[0,6],[-8,10],[16,8]].map(([dx,dy],k)=>({x:h.x+dx,y:h.y+dy,t:-k*3,T:max}));
  await until(()=>!sc.protecting);
  const ok=sc.rescue.ok;P.moving=false;WP=null;
  if(!ok){
   sc.fall=null;sfx.boom();chunks(h.x,h.y,18);P.hp=0;P.dead=true;sc.onDeath();return
  }
  sfx.dash();P.pose='dash';await dashTo(P,h.x+10,h.y+2,8);
  Object.assign(h,{pose:null,lie:true,shiver:true});P.pose=null;P.lie=true;P.lieR=Math.PI/2;P.sq=1;
  for(const f of sc.fall)f.t=f.T-9;
  for(let i=0;i<3;i++){sfx.rubble();sfx.thud(.8);shake(4,10,0,1);G.hitstop=3;chunks(P.x+rnd(-10,10),P.y-10,5);P.hurtT=12;await wait(11)}
  sc.fall=null;D.tx=131;D.ty=199;D.y=135;D.x=192;MUS.state('combat',.4);sfx.roar();
  D.arm={tx:P.x,ty:P.y,lift:120,big:2,side:-1};D.armTop=true;sc.dome=1;
  await sc.shot(100,259,1,18,.45);for(let i=0;i<21;i++){D.arm.lift=120-i*.8;await wait(1)}
  sc.promise(false)
 },
 advanceRescue(){
  const sc=this,h=sc.haru,r=sc.rescue;
  r.t++;
  if(r.t%42===1)sfx.warn();
  let dx=+inp.h('right')-inp.h('left'),dy=+inp.h('down')-inp.h('up');
  if(stickV.on){dx=stickV.x;dy=stickV.y}
  const l=Math.hypot(dx,dy);
  P.moving=l>.2;
  if(P.moving){setFacing(P,dx,dy);move(P,2.5*dx/l,2.5*dy/l,sc);P.anim+=1.4;if(r.t%6===0)ghost(P)}
  const near=dist(P.x,P.y,h.x,h.y)<=43;
  if(inp.p('dash')){
   inp.eat('dash');
   if(near){r.ok=true;sc.protecting=false}
   else if(!r.warned){r.warned=true;sfx.fizzle();addWord('MAIS PERTO',P.x,P.y-50,'#fff6b4')}
  }
  camFollow(sc,P.x+clamp((h.x-P.x)*.45,-40,40),P.y-38,.15);
  if(r.t>=r.max)sc.protecting=false
 },
 async promise(retry){
  const sc=this;sc.checkpoint({phase:3,vow:true});
  if(!retry){
  MUS.stop(1.2);A.stop('fire');A.stop('drone');await sc.shot(P.x,P.y-12,2,24,.85,'20,0,6');sfx.heart();await wait(40);
  await say('haru','— Shin...','fear');sfx.heart();await wait(30);
  if(shibuya().roof==='dream'){
   sfx.thud(.32);await wait(17);sfx.thud(.32);await narr('Dois apertos na palma da mão. Shin apertou de volta.');
  }else if(shibuya().roof==='photo')await say('haru','— A foto de hoje... você ainda não me mandou.','fear');
  ZM.vc='60,0,10';await say('hakkai','— Haru, aperta a minha mão.','cry');
  sfx.thud(.55);await wait(12);sfx.thud(.55);await wait(18);
  await say('hakkai','— Se precisar levar alguma coisa... leva de mim.','angry');
  await banner('VOTO DE SACRIFÍCIO',66,true);
  }
  G.climaxBar='ten';G.riskShow=true;P.risk=Math.max(P.risk,40);sfx.violet(.8);MUS.state('ruin',1.2);
  await sc.shot(P.x,P.y-12,2,16,.6,'30,0,50');
  await narr(TOUCH?'Quando os anéis se encontrarem, toque em GOLPE ou PULSO. Acerte 3 das 9 batidas.':'Quando os anéis se encontrarem, pressione Z ou C. Acerte 3 das 9 batidas.');
  A.loop('core');sc.voto={n:0,beat:0,t:0,per:66,r:56,res:[],done:false,flash:0,judge:null};
  await until(()=>sc.voto.done);
  if(sc.voto.n<3){
   hint('');P.hp=0;P.dead=true;G.cut=true;sc.onDeath();return
  }
  sc.awaken()},
/* Voto: 9 batidas (×2 → ×5,6), sem sorte: tique, tique, CORAÇÃO. O anel encolhe e encosta no
   círculo exatamente na batida (som + clarão + vinheta). Janela ±6 quadros = BOM, ±2 = PERFEITO;
   errar diz se foi CEDO ou TARDE. O custo (Risco) aparece no corpo de Hakkai, não em texto. */
 updVoto(){const v=this.voto,N=9;v.t++;if(v.flash>0)v.flash--;const bt=Math.round(v.per*.8),q=Math.round(v.per*.24);v.bt=bt;
  D.arm.lift=Math.max(62,62+24*(1-(v.beat+v.t/v.per)/N))+(v.t===bt?-3:0);if(v.t===bt){this.domeHit=8;burst(P.x,P.y-28,7,['#e188ff','#ffffff','#8f4df6'],1.7,15,1)};v.r=Math.max(2,24+(bt-v.t)*(32/bt));v.win=Math.abs(v.t-bt)<=6;
  if(v.t===bt-2*q||v.t===bt-q)sfx.metro(false);if(v.t===bt){sfx.heart();sfx.metro(true);v.flash=8;ZM.vig=Math.min(.95,ZM.vig+.3);shake(.6+v.n*.25,6,0,1)}
  P.ten=Math.min(100,v.n/N*100);P.risk=Math.min(100,40+(v.beat+v.t/v.per)/N*60);G.tenLabel='×'+(2+v.n*.4).toFixed(1);
  if(!v.pressed&&(inp.p('pulse')||inp.p('atk'))){inp.eat('atk');inp.eat('pulse');v.pressed=true;const dt=v.t-bt,ad=Math.abs(dt),ok=ad<=6;v.res[v.beat]=ok;v.judge={s:ad<=2?'PERFEITO':ok?'BOM':dt<0?'CEDO':'TARDE',t:34,ok};
   if(ok){v.n++;sfx.beat(v.n);sfx.violet(1+v.n*.08);sfx.judge(true);shake(.5+v.n*.35,8,0,1);burst(P.x,P.y-10,8+v.n*2,['#d690ff','#ffffff','#7d22c0'],1+v.n*.25,22,1);G.hitstop=ad<=2?5:3;P.sq=-.8;G.tenLabel='×'+(2+v.n*.4).toFixed(1)}else sfx.judge(false)}
  if(!v.pressed&&v.t===bt+7){v.pressed=true;v.res[v.beat]=false;v.judge={s:'TARDE',t:34,ok:false};sfx.judge(false)}
  if(v.judge&&--v.judge.t<=0)v.judge=null;
  if(v.t>=v.per){v.beat++;v.t=0;v.pressed=false;v.per=Math.max(38,66-v.beat*3);if(v.beat>=N){v.done=true;A.stop('core');G.riskShow=false}}},
 async awaken(){const sc=this,n=sc.voto.n;G.stats.voto=2+n*.4;hint('');sc.baseHint='';
  A.stopAll();MUS.hush(2000,false);await sc.shot(P.x,P.y-14,2,16,.7,'0,0,0');
  for(let i=0;i<26;i++){sc.gray=i/26;await wait(1)}
  for(const g of[19,27]){sfx.heart();shake(.6,6,0,1);await wait(g)}
  sc.echo={id:'haru',ex:'smile',x:P.x-24,y:P.y-2,t:0};flash('#ffffff',RM?.08:.33);await say('haru',shibuya().roof==='dream'?'— Aperta duas vezes. Eu vou saber que você tá aqui.':shibuya().roof==='photo'?'— Manda assim mesmo. Dá pra ouvir a gente rindo.':'— Depois da aula você vai me contar desse sonho.','smile');
  sc.echo={id:'kuro',ex:'grin',x:P.x+24,y:P.y,t:0};flash('#ffffff',RM?.08:.33);await say('kuro',shibuya().children&&shibuya().breakfast?'— Pedi pra ele me levar. E ele foi todo orgulhoso.':shibuya().volley?'— Nem preciso olhar pra saber que você vai pegar.':'— Ninguém foge do café depois da aula.','grin');
  if(shibuya().given){
   sc.echo={id:'st1',ex:'smile',x:P.x-22,y:P.y,t:0};sfx.thud(.45);await wait(14);sfx.thud(.45);
   await narr(shibuya().saved.includes('st1')?'Duas batidas. Ren ainda ia levar o pássaro pra casa.':'Duas batidas. Ele ainda ouvia as duas batidas.');
  }
  if(shibuya().sketch&&shibuya().saved.includes('st2')){
   sc.echo={id:'st2',ex:'smile',x:P.x+22,y:P.y,t:0};await say('st2:NAO','— Ainda falta alguém na pintura.')
  }
  if(shibuya().map&&shibuya().saved.includes('st3')){
   sc.echo={id:'st3',x:P.x+22,y:P.y,t:0};await say('st3:SOUTA','— Eu guardei um lugar pra você.')
  }
  sc.echo=null;flash('#ecdfff',.35);sc.gray=0;
  /* 3. a carne racha em luz: rachaduras, escombros subindo, a câmera fecha no peito */
  MUS.unhush(.4);MUS.state('ruin',.3);sfx.violet(.7);A.loop('core');
  for(let i=0;i<90;i++){sc.crk=i/90;if(i%10===0){sfx.heart();shake(1+i/30,8,0,1)}if(i%3===0)sc.lift.push({x:P.x+rnd(-90,90),y:P.y+rnd(-20,30),vy:-rnd(.2,.6),i:(Math.random()*6)|0,r:rnd(-.05,.05),a:0});if(i===50)sc.shot(P.x,P.y-12,3,30,.85,'40,0,70');await wait(1)}
  MUS.sting();sfx.beat(12);await wait(24);sfx.violet(1.4);sfx.explode();
  /* 4. o grito: coluna violeta, anéis, ele se levanta com os olhos acesos */
  sfx.scream();sc.col=1;if(D.arm)(async()=>{for(let i=0;i<14;i++){D.arm&&(D.arm.lift+=12);await wait(1)}})();sc.dome=0;for(let k=0;k<5;k++)sc.rings.push({x:P.x,y:P.y-10,r:6+k*10,max:200,c:k%2?'#b45cff':'#ffffff'});
  P.lie=false;P.lieR=null;P.eyesV=true;P.pose=null;P.sq=-1;P.weapon=false;
  POST.wave(P.x,P.y,2.1);flash('#f7caff',RM?.06:.47);shake(6,25,0,1);A.stop('core');await sc.shot(P.x,P.y-30,1,14,.4,'30,0,50');
  for(const c of sc.covers)if(!c.dead&&c.k==='c'){c.hp=1;sc.hitCover(c)}
  sc.crk=0;sc.lift=[];D.arm=null;D.armTop=false;D.gone=false;D.tx=239;D.ty=148;
  Object.assign(sc.haru,{lie:false,pose:'crouch',shiver:true,hidden:false});
  sc.col=0;sc.focus=null;shoveTo(174,287,19);await zoomReset(19);
  await say('lucios','— Esse brilho... Ele está gastando a própria Tensão Vital!','shock');
  await narr('Golpeie para manter a Tensão. Rebata as esferas ou golpeie a garra três vezes. Quando a cabeça baixar, use o Pulso.');
  sc.start4(n)
 },
 start4(n){
  const sc=this;sc.phase=4;sc.comboTurn=0;sc.vn=n;P.eyesV=true;G.prog.vow=P.awakeMul=2+n*.4;P.ten=100;
  Object.assign(P,{lie:false,lieR:null,pose:null,dead:false,weapon:false,atkT:0,dashT:0,guard:false,chg:0,risk:0});
  sc.covers.filter(c=>c.k==='c').forEach(c=>{c.dead=true;c.hp=0});sc.solids=sc.solids.filter(s=>!s.cover?.dead);
  G.climax=true;G.climaxBar='ten';G.tenLabel='×'+P.awakeMul.toFixed(1);sc.hz=[];sc.finaleOn=0;
  Executor.begin(sc,4);sc.checkpoint({phase:4,vn:n});
  MUS.state('combat',.3);MUS.sting();G.cut=false
 },
 async finale(){
  const sc=this;if(sc.finaleOn)return;
  sc.finaleOn=1;G.cut=true;sc.hz=[];WP=null;G.bossBar=null;sc.speedMul=1;G.hitstop=6;
  G.slow=Math.max(G.slow,20);P.guard=false;P.atkT=0;P.dashT=0;P.moving=false;
  const side=P.x<D.x?-1:1,cx=D.hx+side*23,cy=D.hy+24;
  sc.lostSide=side;D.armTop=true;D.arm={tx:cx,ty:cy+32,lift:32,side,big:2};
  sc.beam={x:cx,y:cy,n:3};sc.imp=6;sfx.violet(1.6);sfx.explode();MUS.sting();A.tone(68,.68,'sine',.25,32);
  D.tx=D.hx;D.ty=D.hy;D.mt=1;sc.opening=0;sc.jaw=0;
  await wait(8);POST.wave(cx,cy,2);shake(5,24,0,-1);
  for(let k=0;k<5;k++)sc.rings.push({x:cx,y:cy,r:4+k*8,max:240,c:k%2?'#b45cff':'#ffffff'});
  sc.erase={x:cx,y:cy,t:0};await sc.shot(cx,cy,2,13,.5,'30,0,50');
  for(let k=0;k<7;k++){burst(cx,cy,7,['#ffffff','#d690ff','#7d22c0'],2.4,26,1);await wait(6)}
  sc.erase=null;D.arm=null;D.armTop=false;D.gone=true;D.hp=0;sc.beam=null;
  sfx.roar();D.wingK=1.9;D.tx=280;D.ty=103;sc.enraged=false;
  const sx=D.x,sy=D.y;
  await sc.shot(280,144,1,16,.3);
  for(let j=0;j<=32;j++){const k=ease(j/32);D.x=sx+(280-sx)*k;D.y=sy+(92-sy)*k;await wait(1)}
  D.fly=true;D.vy=1.55;P.pose='guard';
  for(let j=0;j<45;j++){sc.crack=1-j/45;if(j%8===0)chunks(280+rnd(-66,66),160,7);await wait(1)}
  D.fly=false;D.alive=false;sc.crack=0;sc.crater=true;sc.en=[];sc.covers=[];sc.solids=[];
  POST.wave(280,161,2);sfx.snap();sfx.crack();sfx.boom();shake(5,23,0,-1);
  for(let i=0;i<7;i++)chunks(280+rnd(-84,84),165,12);
  A.stopAll();MUS.stop(.5);P.pose=null;sc.focus=P;
  sc.haru.pose=null;sc.haru.shiver=false;walkTo(sc.haru,104,228,1).then(()=>sc.haru.pose='crouch');
  if(!sc.lu.hidden){sc.lu.lie=false;walkTo(sc.lu,-24,320,1.34)}
  if(!sc.ji.hidden)sc.ji.lie=true;
  await walkTo(P,280,262,1.65);P.face='d';P.pose='fist';await wait(30);
  await sc.shot(P.x,P.y-24,2,28,.58,'20,0,40');sfx.heart();await wait(24);
  await sc.shot(P.x,P.y-31,3,24,.65,'20,0,40');sfx.violet(1);
  await banner('NÚCLEO EXPONENCIAL',108,true);await zoomReset(20);
  G.climax=false;go(G.practice?'title':'epi',{})
 },

 draw(){const sc=this;worldBegin();drawArena(sc);
  if(D.alive)Regalia.beast(sc);
  TELE.mark(yardTele,sc);
  if(sc.fall)for(const f of sc.fall){
   if(f.t<0)continue;
   const u=clamp(f.t/f.T,0,1);
   LUZ.ring(f.x,f.y,5+12*u,.36,'#1a0d1c',.55,0,6.3,3);
   ctx.drawImage(PROP.chunk[(f.x|0)%4],Math.round(f.x-8),Math.round(f.y-(1-u*u)*172-14))
  }
  if(sc.bar.on)Executor.barrierArt(sc);
  if(P.lie&&sc.dome){
   const u=sc.domeHit/8;
   for(let i=0;i<5;i++){
    const a=G.t*.047+i*1.25;
    LUZ.ring(P.x,P.y-5,23+u*8,.59,i%2?'#140a1e':'#db173e',.92,a,a+.85,i%2?4:2)
   }
  }
  const objs=sc.actors.concat(sc.props,enemyObjs(sc),sc.solids.filter(s=>s.rub).map(s=>({y:s.y+s.h,draw(){if(D.alive&&dist(s.ix,s.iy,D.hx,D.hy)<60)return;ctx.drawImage(SCENERY.prop(s.img,'rubble'),s.ix,s.iy);if(s.hp<3){ctx.fillStyle='#2a2826';ctx.fillRect(s.ix+s.img.width/2,s.iy+3,1,s.img.height-8)}}})),sc.covers.filter(c=>!c.dead).map(c=>({y:c.base,x:c.x,draw(){ctx.globalAlpha=D.alive&&Math.abs(D.hx-c.x-c.w/2)<c.w/2+18&&D.hy>c.base-c.im.height-18&&D.hy<c.base+26?.23:behind(c.x,c.base-c.im.height,c.w,c.im.height,c.base)?.5:1;ctx.drawImage(SCENERY.prop(c.im,'cover'),c.x,c.base-c.im.height);ctx.globalAlpha=1;if(c.hp<2){ctx.fillStyle='#2a2826';ctx.fillRect(c.x+c.w/2,c.base-c.im.height+6,1,c.im.height-10)}}})));sortDraw(objs);
  /* Voto: a cúpula violeta segura a garra acima do corpo de Hakkai */
  if(D.armTop&&D.arm){if(sc.dome){const pu=.5+.5*Math.sin(G.t*.3),hit=sc.domeHit>0?sc.domeHit/8:0;ctx.globalCompositeOperation='lighter';glow(P.x,P.y-16,34,'#7d22c0',.35+pu*.15+hit*.4);ctx.globalCompositeOperation='source-over';
    ctx.strokeStyle=hit?'#ffffff':'#d690ff';ctx.globalAlpha=.55+pu*.25+hit*.3;ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(P.x,P.y-4,30,28,0,Math.PI,0);ctx.stroke();ctx.globalAlpha=.25;ctx.beginPath();ctx.ellipse(P.x,P.y-4,26,24,0,Math.PI,0);ctx.stroke();ctx.globalAlpha=1;
    if(hit>0)LUZ.ring(P.x,P.y-5,30+7*(1-hit),.87,'#ffcdff',hit,Math.PI,2*Math.PI,2)}
   Regalia.claw(sc,D.arm)}
  if(sc.haru.follow&&!sc.haru.down&&P.guard&&dist(P.x,P.y,sc.haru.x,sc.haru.y)<42){
    LUZ.line(P.x,P.y-12,sc.haru.x,sc.haru.y-14,1,'#92fff6',.67);
    LUZ.ring(sc.haru.x,sc.haru.y-14,16,1,'#99ebff',.75,3.4,6.14,2)
   }
   if(sc.haru.down&&!sc.haru.hidden){const h=sc.haru;ctx.strokeStyle='#2a2440';ctx.lineWidth=3;ctx.beginPath();ctx.arc(h.x,h.y-20,13,0,6.3);ctx.stroke();ctx.strokeStyle='#ffae5e';ctx.beginPath();ctx.arc(h.x,h.y-20,13,-1.57,-1.57+6.28*(h.lift||0));ctx.stroke()}

  drawEnemyProj(sc);
  for(const h of sc.hz)if(h.k==='fb'&&h.t>=0&&h.init)Executor.drawOrb(h);
  for(const r of sc.rings){ctx.strokeStyle=r.c;ctx.globalAlpha=1-r.r/r.max;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(r.x,r.y,r.r,r.r*.7,0,0,6.3);ctx.stroke();ctx.globalAlpha=1}
  const v=sc.voto;
  if(sc.crk>0){ctx.strokeStyle='#d690ff';ctx.lineWidth=1;for(let i=0;i<14;i++){const an=i/14*6.28+.3,L=sc.crk*(50+(i*37)%40);let x=P.x,y=P.y;ctx.globalAlpha=.85;ctx.beginPath();ctx.moveTo(x,y);for(let k=1;k<=5;k++){x=P.x+Math.cos(an+Math.sin(k*1.7+i)*.3)*L*k/5;y=P.y+Math.sin(an+Math.sin(k*1.7+i)*.3)*L*k/5*.55;ctx.lineTo(x,y)}ctx.stroke()}ctx.globalAlpha=1;ctx.globalCompositeOperation='lighter';glow(P.x,P.y-10,30+sc.crk*30,'#b45cff',.5*sc.crk);ctx.globalCompositeOperation='source-over'}
  for(const l of sc.lift){ctx.save();ctx.globalAlpha=l.a;ctx.translate(Math.round(l.x),Math.round(l.y));ctx.rotate(G.t*l.r);ctx.drawImage(PROP.chunk[l.i],-6,-6);ctx.restore()}ctx.globalAlpha=1;
  if(sc.col){
   const {line,px}=LUZ;ctx.save();ctx.globalCompositeOperation='lighter';
   for(let i=0;i<24;i++){
    const x=P.x+Math.sin(i*4+G.t*.075)*(i+1),y=P.y-(G.t*5+i*29)%170;
    line(x,P.y-4,x+Math.sin(i)*6,0,i<5?5:2,i%3?'#a836fa':'#ffe4ff',i<5?.58:.3);
    px(x-1,y,3,17,'#e6afff')
   }
   ctx.restore()
  }
  if(sc.beam)LUZ.ray(P.x,P.y-20,sc.beam.x,sc.beam.y,false,sc.finaleOn?1.8:1+(sc.beam.n||0)*.19);
  drawPts();
  const lights=[{x:P.x,y:P.y-20,r:70,a:.6}];if(!sc.crater)for(const[x,y]of FIRES)lights.push({x,y:y-8,r:69,a:.96,c:'#ff721d',ca:.32+.06*Math.sin(x+G.t*.16)});if(D.alive)lights.push({x:D.hx,y:D.hy,r:110,a:.8,c:'#ffd23a',ca:.18},{x:D.x,y:D.y,r:130,a:.6});if(sc.crack)lights.push({x:280,y:10,r:180,a:.7,c:'#ffd23a',ca:.15});if(sc.bar.on)lights.push({x:110,y:250,r:90,a:.6,c:'#7fe0ff',ca:.15});if(P.eyesV)lights.push({x:P.x,y:P.y-30,r:80,a:.8,c:'#9d4eff',ca:.16});if(P.risk>40&&!P.necro)lights.push({x:P.x,y:P.y-18,r:30+P.risk*.4,a:.8,c:P.risk>=76?'#ff4a8a':'#b45cff',ca:.08+P.risk/500});if(v&&!v.done)lights.push({x:P.x,y:P.y-10,r:40+v.n*8,a:1,c:'#b45cff',ca:.2+v.n*.04});for(const e of sc.en)lights.push({x:e.x,y:e.y-12,r:28,a:.6,c:'#ffb02a',ca:.1});
  lighting(sc.crater?'rgba(16,8,30,.5)':'rgba(24,8,10,.42)',lights);viewBegin();fogLayer(G.t*.2,VIEW.h*.55,.16,96);
  if(sc.gray>0){ctx.globalCompositeOperation='saturation';ctx.fillStyle=`rgba(128,128,128,${sc.gray})`;ctx.fillRect(0,0,VIEW.w,VIEW.h);ctx.globalCompositeOperation='source-over';ctx.fillStyle=`rgba(0,0,0,${sc.gray*.25})`;ctx.fillRect(0,0,VIEW.w,VIEW.h)}
  /* o eco da lembrança fica em cor sobre o mundo cinza */
  if(sc.echo){worldBegin();const e=sc.echo;const fr=charFrame(e.id,'d','idle',(G.t>>5)&1,''),a=Math.min(1,e.t/16)*(.55+.1*Math.sin(G.t*.2));ctx.globalAlpha=a*1.3;ctx.drawImage(fr,Math.round(e.x-fr.width/2),Math.round(e.y-FY));ctx.globalCompositeOperation='lighter';ctx.globalAlpha=a*.22;ctx.drawImage(silhouette(fr,'#ffffff'),Math.round(e.x-fr.width/2),Math.round(e.y-FY));glow(e.x,e.y-22,22,'#fff6e8',.35*a);ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;viewBegin()}
  if(sc.imp>0&&sc.beam&&!RM){ctx.fillStyle='#2509319e';ctx.fillRect(0,0,VIEW.w,VIEW.h);worldBegin();
   LUZ.line(P.x,P.y-20,sc.beam.x,sc.beam.y,9,'#fff6ff');glow(sc.beam.x,sc.beam.y,104,'#bc70ff',.84)}
 }};

