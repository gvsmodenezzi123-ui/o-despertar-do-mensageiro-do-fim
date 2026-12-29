/* =====================================================================
   s_city.js — Dōgenzaka, cruzamento, beco dos caçadores, galeria e portão
   ===================================================================== */
/* carro ordenado pela base, translúcido quando o jogador passa atrás; hitbox = pegada no asfalto */
function carObj(c,base){return{y:base,x:c.x,draw(){const im=c.img,y=base-im.height+4,fa=behind(c.x,y,im.width,im.height,base)?.5:1;ctx.globalAlpha=fa;if(c.dir<0){ctx.save();ctx.translate(Math.round(c.x+im.width),y);ctx.scale(-1,1);ctx.drawImage(im,0,0);ctx.restore()}else ctx.drawImage(im,Math.round(c.x),y);ctx.globalAlpha=1;ctx.fillStyle='rgba(0,0,0,.28)';ctx.fillRect(Math.round(c.x+6),base+2,im.width-12,2);const hx=c.dir>0?c.x+im.width:c.x,hy=y+im.height*.5;ctx.globalAlpha=.18;ctx.fillStyle='#fff6cf';ctx.beginPath();ctx.moveTo(hx,hy);ctx.lineTo(hx+c.dir*110,hy-16);ctx.lineTo(hx+c.dir*110,hy+20);ctx.fill();ctx.globalAlpha=1}}}
function carHit(c,base){return P.y>base-17&&P.y<base+4&&P.x>c.x+5&&P.x<c.x+c.img.width-5}
function signalObj(lx,ly,ped){return{y:ly,x:lx,draw(){const fa=behind(lx-4,ly-48,10,48,ly)?.45:1;ctx.globalAlpha=fa;ctx.fillStyle='#2a2a30';ctx.fillRect(lx,ly-34,2,34);ctx.fillStyle='#111';ctx.fillRect(lx-3,ly-46,8,12);const p=ped();ctx.fillStyle=p?'#1a3a1a':'#ff3b2f';ctx.fillRect(lx-2,ly-45,6,5);ctx.fillStyle=p?'#3dff6b':'#2a1a1a';ctx.fillRect(lx-2,ly-39,6,5);ctx.globalAlpha=1;ctx.globalCompositeOperation='lighter';glow(lx+1,p?ly-37:ly-43,10,p?'#3dff6b':'#ff3b2f',.6);ctx.globalCompositeOperation='source-over'}}}
const baseSolid=(x,base,w)=>({x:x,y:base-5,w:w,h:5});
/* pedestres: desviam de postes/máquinas e esbarram no jogador em vez de atravessá-lo */
function pedStep(p,sc,W){
 p.home0??=p.y;
 const end=p.sp>0?sc.bounds.x+sc.bounds.w:sc.bounds.x;
 if(Passos.toward(sc,p,end,p.home0,Math.abs(p.sp),true)){
  if(Math.abs(p.x-end)<1){const pos=Passos.near(sc,p.sp>0?sc.bounds.x:sc.bounds.x+sc.bounds.w,p.home0);if(pos)Object.assign(p,pos)}
  else p.sp=-p.sp
 }
 if(!G.cut&&!P.hidden){
  const d=dist(P.x,P.y,p.x,p.y);
  if(d<10){
   const ux=(P.x-p.x)/(d||1),uy=(P.y-p.y)/(d||1);
   if(P.moving)move(P,ux*.6,uy*.6,sc);
   move(p,0,Math.abs(uy)<.1?-.65:-uy*.9,sc);
   if(!sc.bumpT){sc.bumpT=50;A.noise(.05,.05,800)}
  }
 }
 if(sc.bumpT>0)sc.bumpT--
}
/* fala curta que não trava o jogador (uma linha, some sozinha) */
let barkT=null;
function bark(who,text,f=150){if(dlg.on)return;const sub=$('sub');sub.hidden=false;sub.classList.toggle('narr',!who);$('schoice').hidden=true;$('smore').hidden=true;
 const W=whoOf(who);who=W.id;if(who)FACES.show($('spc'),who,'n',portraitV(who));const nm=$('snm');nm.textContent=W.name;nm.style.color=who?NCOL[who]||'#fff':''
 $('stx').textContent=text;clearTimeout(barkT);barkT=setTimeout(()=>{if(!dlg.on)sub.hidden=true},f*16.7)}
function drawCat(x,y,st,t){x=Math.round(x);y=Math.round(y);ctx.fillStyle='#0c0a10';if(st==='run'){const l=(t>>2)&1;ctx.fillRect(x-6,y-5,11,4);ctx.fillRect(x+4,y-7,4,4);ctx.fillRect(x+4,y-9,1,2);ctx.fillRect(x+7,y-9,1,2);ctx.fillRect(x-9,y-7+l,4,1);ctx.fillRect(x-5+l*2,y-1,1,2);ctx.fillRect(x+2-l*2,y-1,1,2)}
 else if(st==='hiss'){ctx.fillRect(x-6,y-8,10,4);ctx.fillRect(x-7,y-5,2,5);ctx.fillRect(x+3,y-5,2,5);ctx.fillRect(x+3,y-10,5,5);ctx.fillRect(x+4,y-12,1,2);ctx.fillRect(x+7,y-12,1,2);for(let i=0;i<5;i++)ctx.fillRect(x-6+i*2,y-10,1,2);ctx.fillRect(x-9,y-12,1,6)}
 else{ctx.fillRect(x-3,y-7,7,7);ctx.fillRect(x-2,y-11,5,5);ctx.fillRect(x-2,y-13,1,2);ctx.fillRect(x+2,y-13,1,2);ctx.fillRect(x+4,y-3,4,1);ctx.fillRect(x+7,y-6,1,3)}
 ctx.fillStyle='#f2d23a';if(st!=='run'){ctx.fillRect(x+(st==='hiss'?4:-1),y-(st==='hiss'?9:9),1,1);ctx.fillRect(x+(st==='hiss'?6:1),y-9,1,1)}}

/* ---------------- 2A — DŌGENZAKA ---------------- */
// As duas rotas da manhã compartilham a primeira aparição dos caçadores.
function cityLink(way,label,to,ret){
 const [x,y,dx,dy]=way;
 return {x,y,way,r:to==='arcade'?17:22,exit:to,label,fn:async()=>{
  G.cut=true;
  await walkTo(P,x+dx,y+dy,2);
  await fadeTo(1,18);
  if(to==='street'&&!G.prog.seen.hunters){
   A.stop('city');
   go('alley',{ret});
  }else go(to,{ret});
 }}
}
function restoreFriends(sc){
 sc.gate=0;sc.walk=0;sc.sleeveDone=0;sc.focus=null;sc.honkT=0;
 if(!G.prog.seen.friends)return;
 sc.gate=1;sc.walk=1;sc.sleeveDone=G.prog.seen.promise?2:0;
 sc.haru.pose=null;sc.haru.x=P.x-18;sc.haru.y=P.y;
 sc.kuro=mk('kuro',P.x+18,P.y,{speed:2.4});
 sc.actors.push(sc.kuro);
}
SCN.dogen={enter(a){resetPlayerFlags();this.mapW=DG.W;this.mapH=DG.H;this.bounds={x:8,y:132,w:DG.W-12,h:102};this.solids=[];
  this.lamps=[90,270,450,630,810].map(x=>({x,f:1}));this.props=this.lamps.map(l=>propObj(PROP.lamp,l.x,60,{base:130}));
  for(const x of[160,550,880])this.props.push(propObj(PROP.pole,x,-10,{base:130}));this.props.push(propObj(PROP.vend[0],300,84,{base:128}),propObj(PROP.vend[1],742,84,{base:128}),propObj(PROP.bike,560,104,{base:128}));this.solids=[baseSolid(300,134,PROP.vend[0].width),baseSolid(742,134,PROP.vend[1].width)];
  this.obaa=mk('obaa',212,136,{face:'s',flip:false});this.cat={x:448,y:96,st:'sit',vx:0,t:0};this.talked=false;if(shibuya().catHome)this.cat.st='gone';
  this.peds=[mk('ped0',700,214,{face:'s',flip:true}),mk('ped2',120,226,{face:'s'}),mk('ped4',880,150,{face:'s',flip:true})];this.peds.forEach((p,i)=>{p.sp=[-.45,.4,-.35][i];p.moving=true;p.keepMoving=true});
  this.actors=[P,this.obaa,...this.peds];P.x=20;P.y=200;P.face='s';P.flip=false;camSnap(this,P.x,P.y);
  this.pg={x:640,y:138,got:G.col.pages.includes(1)};this.ints=[{a:this.obaa,r:26,label:'Cumprimentar',fn:()=>this.greet()},{x:640,y:140,r:16,label:'Folha no santuário',off:this.pg.got,fn:async()=>{this.pg.got=true;this.ints[1].off=true;await narr('Uma página presa entre as oferendas.');gotPage(1)}}];
  this.ints.push({x:392,y:134,r:20,label:'Entrar: Konbini',fn:()=>enterRoom('konbini',{x:392,y:154,doorY:119}),keep:true});
  Campus.link(this,[666,134,0,-18],'Subir ao santuário',()=>Campus.goTo('lane',C1WAY.laneBack));
  this.ints.push(cityLink(C1WAY.dogen,'Entrar na galeria','arcade',landing(C1WAY.arcWest)));
  Passeio.vending(this);
  A.loop('city');MUS.play('city');G.fade=1;if(a.ret||a.retry){arriveStreet(a.ret||{x:20,y:192});camSnap(this,P.x,P.y);fadeTo(0,16);G.cut=false;obj('Colégio via galeria ou cruzamento');this.lamps.forEach(l=>l.f=1);return}(async()=>{G.cut=true;await fadeTo(0,40);await say('hakkai','— O sinal tá aberto... eu acho.');G.cut=false;obj('Colégio via galeria ou cruzamento')})()},
 async greet(){this.obaa.face='s';this.obaa.flip=P.x<this.obaa.x;const s=shibuya();
  if(s.catHome)return say('obaa','— Mugi tá em casa, dormindo no meu avental. Obrigada, Hakkai-kun.','smile');
  await say('obaa','— Hakkai-kun, ouviu um guizo? O Mugi fugiu. Anda pelos telhados até a escadaria do santuário.');
  await say('hakkai','— O pretinho? Se eu correr atrás, ele some.');
  await say('obaa','— Chega pertinho e fica quieto. Ele vem cheirar seu tênis.');s.fumiko=true},
 update(){const sc=this;updPlayer(sc);updActors(sc);updInts(sc);camFollow(sc,P.x,P.y-40,.1);
  for(const l of sc.lamps){const d=Math.abs(P.x-l.x);l.f=d<46?((G.t+l.x)%9<4?.1:1):Math.min(1,l.f+.05)}
  const c=sc.cat;c.t++;if(c.st==='sit'&&Math.abs(P.x-c.x)<70){c.st='hiss';c.t=0;sfx.cat()}else if(c.st==='hiss'&&c.t>40){c.st='run';c.vx=2.6}else if(c.st==='run'){c.x+=c.vx;c.y-=.25;if(c.x>DG.W+20)c.st='gone'}
  for(const p of sc.peds)pedStep(p,sc,DG.W)
  if(G.t%40===0)sc.obaa.anim+=8;
  if(!G.cut&&P.x>=DG.W-90&&!sc.near)hint(P.y<206?'Siga pela calçada de baixo':'');
  if(!G.cut&&P.x>=DG.W-14&&P.y>=206){G.cut=true;(async()=>{await fadeTo(1,26);go('scramble',{})})()}},
 draw(){const sc=this,w=VIEW.w,h=VIEW.h;viewBegin();grad(w,h,'#9aa2ae','#c4c9d0');worldBegin();SCENERY.draw(ENV.dogen,'dogen');
  for(const hs of ENV.dgHouses)if(hs.lit){ctx.globalCompositeOperation='lighter';glow(hs.lx||hs.x+23,hs.ly||44,16,'#ffd8a0',.25);ctx.globalCompositeOperation='source-over'}
  {const kx=364;ctx.fillStyle='#e8eef0';ctx.fillRect(kx,52,58,44);ctx.fillStyle='#3a9a5a';ctx.fillRect(kx,46,58,6);ctx.fillStyle='#e84a4a';ctx.fillRect(kx,52,58,3);ctx.fillStyle='#bfe8f4';ctx.fillRect(kx+4,60,22,34);ctx.fillRect(kx+32,60,22,34);ctx.fillStyle='rgba(255,255,255,.5)';ctx.fillRect(kx+6,62,3,30);for(const dx of [4,32]){ctx.fillStyle='#364759';ctx.fillRect(kx+dx,68,22,2);ctx.fillRect(kx+dx+10,60,2,33);ctx.fillStyle='#c47444';ctx.fillRect(kx+dx+6,79,10,2)}text('KONBINI',kx+29,47,'#ffffff',1,'c');ctx.globalCompositeOperation='lighter';glow(kx+29,74,40,'#e8fff4',.25);ctx.globalCompositeOperation='source-over'}
  drawAccess(sc);const ob=sc.obaa;sortDraw(sc.props.concat(sc.actors,[{y:ob.y+1,draw(){const k=Math.sin(G.t*.12)*3;ctx.strokeStyle='#8a6a3a';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(ob.x+6,ob.y-22);ctx.lineTo(ob.x+10+k,ob.y);ctx.stroke();ctx.fillStyle='#c8a860';ctx.fillRect(Math.round(ob.x+7+k),Math.round(ob.y-2),6,3)}}]));
  if(sc.cat.st!=='gone')drawCat(sc.cat.x,sc.cat.y,sc.cat.st,G.t);if(!sc.pg.got){ctx.drawImage(P2.page,633,124+Math.sin(G.t*.08)*1.5);ctx.globalCompositeOperation='lighter';glow(640,132,10,'#fff6c8',.4);ctx.globalCompositeOperation='source-over'}
  ctx.strokeStyle='#1e1e24';for(const[x0,x1]of[[164,524],[524,884]])for(const dy of[2,6]){ctx.beginPath();ctx.moveTo(x0,dy);ctx.quadraticCurveTo((x0+x1)/2,dy+14,x1,dy);ctx.stroke()}
  drawPts();const L=sc.lamps.map(l=>({x:l.x+6,y:66,r:60*l.f,a:.75*l.f,c:'#ffe8b0',ca:.18*l.f}));L.push({x:P.x,y:P.y-20,r:50,a:.3},{x:312,y:104,r:30,a:.6,c:'#ffb0b0',ca:.12},{x:754,y:104,r:30,a:.6,c:'#e0f0ff',ca:.12});
  lighting('rgba(60,66,84,.32)',L);viewBegin();fogLayer(cam.x*1.1-G.t*.25,h*.4,.22,110);fogLayer(cam.x*1.3+G.t*.1,h*.08,.16);ctx.fillStyle='rgba(200,206,216,.12)';ctx.fillRect(0,0,w,h)}};

/* ---------------- 2B — O CRUZAMENTO ---------------- */
SCN.scramble={enter(a){resetPlayerFlags();this.mapW=SCR.W;this.mapH=SCR.H;this.bounds={x:8,y:92,w:SCR.W-16,h:SCR.H-128};this.solids=[];carsInit();
  this.L={ped:false,t:120};this.tv={st:0,done:false};const[h0,h1]=SCR.road;
  this.cars=[[40,1,0],[300,1,1],[560,1,4],[180,-1,3],[440,-1,5],[700,-1,2]].map(([x,d,i])=>({x,dir:d,img:CARS[i],v:d*rnd(2.2,2.8)}));
  const corners=[[20,150,96,146],[490,640,96,146],[20,150,352,456],[490,640,352,456]];this.corners=corners;
  this.crowd=Array.from({length:36},(_,i)=>{const c=corners[i%4],p=mk('ped'+(i%5),rnd(c[0],c[1]),rnd(c[2],c[3]),{face:'d'});p.home=i%4;p.sp=rnd(.55,.85);p.wait=rnd(0,60);return p});
  this.props=[];for(const[x,y]of[[150,140],[476,140],[150,360],[476,360]])this.props.push(propObj(PROP.pole,x,y-140,{base:y}));
  for(const [x,y] of [[146,146],[484,146],[146,352],[484,352]])this.solids.push(baseSolid(x-2,y,6));
  this.pg={x:60,y:124,got:G.col.pages.includes(2)};this.ints=[{x:60,y:126,r:16,label:'Folha no banco',off:this.pg.got,fn:async()=>{this.pg.got=true;this.ints[0].off=true;await narr('Outra página, esquecida num banco.');gotPage(2)}}];this.ints.push(cityLink(C1WAY.bairro,'Voltar ao bairro','dogen',landing([DG.W-12,226,12,0],43)));
  this.freezeT=0;this.ints.push(cityLink([SCR.W-15,409,15,0],'Pela margem do rio','river',landing(C1WAY.riverWest,39)));this.actors=[P,...this.crowd];P.x=a.ret?.x??58;P.y=a.ret?.y??410;P.face=a.ret?.face||'s';P.flip=!!a.ret?.flip;camSnap(this,P.x,P.y);MUS.play('city');A.loop('city');
  G.fade=1;(async()=>{G.cut=true;await fadeTo(0,30);if(!a.ret&&!a.retry)await narr('O cruzamento. Um mar de gente na névoa.');G.cut=false;obj('Atravesse e siga pela calçada a nordeste');this.baseHint=''})()},
 inRoad(x,y){return y>SCR.road[0]+4&&y<SCR.road[1]-2},
 update(){const sc=this,[h0,h1]=SCR.road;if(Passeio.freeze(this))return;updPlayer(sc);updActors(sc);updInts(sc);camFollow(sc,P.x,P.y-40,.1);
  const L=sc.L;L.t++;if(L.t>(L.ped?420:300)){L.t=0;L.ped=!L.ped;sfx.blip();if(L.ped){for(const p of sc.crowd){const opp=[3,2,1,0][p.home],side=Math.random()<.5?[1,0,3,2][p.home]:[2,3,0,1][p.home],tg=Math.random()<.45?opp:side,c=sc.corners[tg];p.tg={x:rnd(c[0],c[1]),y:rnd(c[2],c[3])};p.home=tg;p.wait=rnd(0,50)}}}
  for(const c of sc.cars){const base=c.dir>0?236:300,cw=c.img.width;let v=c.v;if(L.ped||L.t>270&&!L.ped){if(c.dir>0&&c.x+cw<SCR.vroad[0]-46&&c.x+cw>SCR.vroad[0]-90)v=0;if(c.dir<0&&c.x>SCR.vroad[1]+46&&c.x<SCR.vroad[1]+90)v=0}
   c.x+=v;if(c.x>SCR.W+140)c.x=-240;if(c.x<-240)c.x=SCR.W+140}
  if(!G.cut)for(const c of sc.cars){const base=c.dir>0?236:300;if(carHit(c,base)){sfx.honk();sfx.thud();shoveTo(P.x,P.y<base-8?base-22:base+10);shake(2,10);sc.honkT=120;hint('Cuidado com os carros');break}}
  if(!G.cut&&!L.ped&&sc.inRoad(P.x,P.y)){sfx.honk();const up=P.y<(h0+h1)/2;shoveTo(P.x,up?h0-6:h1+8,16);shake(2,10);sc.honkT=120;hint('Espere o sinal dos pedestres')}
  if(sc.honkT>0&&--sc.honkT===0)hint('');
  for(const p of sc.crowd){if(p.wait>0){p.wait--;p.moving=false;continue}if(p.tg&&(L.ped||sc.inRoad(p.x,p.y))){
    if(Passos.toward(sc,p,p.tg.x,p.tg.y,p.sp*(L.ped?1:1.8)))p.tg=null
   }else p.moving=false;
   const d=dist(P.x,P.y,p.x,p.y);if(d<9&&!G.cut){const ux=(P.x-p.x)/(d||1),uy=(P.y-p.y)/(d||1);move(P,ux*1.6,uy*1.6,sc);move(p,-ux*.6,-uy*.6,sc);if(!sc.bumpT){sc.bumpT=40;A.noise(.05,.05,800);addWord('ESBARRÃO',P.x,P.y-50,'#cfd6e4')}}}
  if(sc.bumpT>0)sc.bumpT--;
  if(sc.tv.st>0)sc.tv.st--;
  if(!G.cut&&!sc.honkT&&!sc.near)hint(!L.ped&&(Math.abs(P.y-h0)<16||Math.abs(P.y-h1)<16)?'Sinal fechado — espere':'');
  if(!G.cut&&P.x>=SCR.W-20&&P.y<150){G.cut=true;hint('');(async()=>{await fadeTo(1,30);A.stop('city');if(G.prog.seen.hunters)go('street',{});else go('alley',{})})()}},
 drawTV(){const x=24,y=4,w=132,h=48,tv=this.tv;if(tv.st>0){for(let yy=0;yy<h;yy+=2)for(let xx=0;xx<w;xx+=3){ctx.fillStyle=Math.random()<.5?'#b45cff':(Math.random()<.5?'#2a0a40':'#e8c4ff');ctx.fillRect(x+xx,y+yy,3,2)}ctx.globalCompositeOperation='lighter';glow(x+w/2,y+h/2,60,'#b45cff',.4);ctx.globalCompositeOperation='source-over';return}
  ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();
  ctx.fillStyle='#162338';ctx.fillRect(x,y,w,h);
  ctx.drawImage(SCENERY.bake(ENV.sky2,'sky2'),78,32,250,118,x,y,w,h);
  ctx.fillStyle='#071d39a8';ctx.fillRect(x,y,w,h);
  ctx.fillStyle='#b42949';ctx.fillRect(x+4,y+3,52,12);
  text('ALERTA',x+8,y+5,'#fff8ee');text('TÓQUIO',x+79,y+5,'#a6f6ff');
  ctx.fillStyle='#081321';ctx.fillRect(x,y+30,w,18);
  text('NÉVOA  ·  50 M',x+w/2,y+35,'#ffcc7b',1,'c');
  ctx.fillStyle='#92ecff';ctx.fillRect(x,y+29,1+(G.t>>1)%w,1);ctx.restore()},
 draw(){const sc=this,w=VIEW.w,h=VIEW.h;viewBegin();grad(w,h,'#9aa2ae','#c4c9d0');worldBegin();if(ENV.scr.customPreview)ctx.drawImage(ENV.scr,0,0);else SCENERY.draw(ENV.scr,'scr');sc.drawTV();Passeio.bank('scramble');
  for(const b of ENV.scrBlds){ctx.globalCompositeOperation='lighter';glow(b.x+b.w/2,48,22,b.sign,.25);ctx.globalCompositeOperation='source-over'}
  const sig=[[146,146],[484,146],[146,352],[484,352]].map(([lx,ly])=>signalObj(lx,ly,()=>sc.L.ped)),cars=sc.cars.map(c=>carObj(c,c.dir>0?236:300));
  if(!sc.pg.got){ctx.fillStyle='#5a4a3a';ctx.fillRect(40,120,40,4);ctx.fillRect(42,124,2,6);ctx.fillRect(76,124,2,6);ctx.drawImage(P2.page,53,106+Math.sin(G.t*.08)*1.5)}
  drawAccess(sc);sortDraw(sc.props,sc.actors,cars,sig);drawPts();
  if(sc.freezeT)Passeio.omen(sc);
  lighting('rgba(60,66,84,.28)',[{x:90,y:28,r:110,a:.8,c:sc.tv.st>0?'#b45cff':'#6a9aff',ca:.15},{x:P.x,y:P.y-20,r:50,a:.3}].concat(sc.cars.map(c=>({x:c.dir>0?c.x+c.img.width+30:c.x-30,y:c.dir>0?226:290,r:46,a:.6,c:'#fff6cf',ca:.1}))));
  viewBegin();fogLayer(cam.x*1.1-G.t*.25,h*.35,.2,110);fogLayer(cam.x*1.3+G.t*.1,h*.05,.15);ctx.fillStyle='rgba(200,206,216,.1)';ctx.fillRect(0,0,w,h)}};

/* ---------------- OS CAÇADORES ---------------- */
SCN.alley={enter(a){this.mapW=400;this.mapH=270;this.bounds=null;this.solids=[];this.open=0;this.melt=0;this.pulse=0;
  this.lu=mk('lucios',80,186,{speed:1});this.ji=mk('jinichi',80,190,{speed:1});this.lu.hidden=this.ji.hidden=true;this.actors=[this.lu,this.ji];
  this.props=[propObj(PROP.bags,40,196,{base:212}),propObj(PROP.crate,300,190),propObj(PROP.crate,316,196),propObj(PROP.ac,140,70,{base:126}),propObj(PROP.ac,212,60,{base:126})];
  G.fade=1;camSnap(this,160,180);A.loop('wind');MUS.play('hunt');this.run(a.ret)},
 async run(ret){G.cut=true;await fadeTo(0,30);await banner('DUAS QUADRAS DALI...',100);

  for(let i=0;i<36;i++){this.melt=i/36;await wait(1)}
  sfx.rift();cine(PN.riftOpen,{fade:10});await wait(64);await cineEnd(10);this.open=1;
  this.lu.hidden=false;walkTo(this.lu,170,176,.8);await wait(24);this.ji.hidden=false;this.ji.static=true;await walkTo(this.ji,152,196,.8);this.lu.face='d';this.ji.face='d';
  await zoomTo(1.85,161,161,14,.36);
  await say('jinichi','— Lúcios. Peguei o pulso do Núcleo Exponencial.');
  this.ji.face='s';this.ji.pose='reach';this.scan=1;sfx.blip();
  await wait(24);A.tone(830,.08,'sine',.06);await wait(14);sfx.static();
  await say('jinichi','— Na estação. Espera... agora tem seis.');this.scan=0;this.ji.pose=null;
  this.lu.pose='slump';this.pulse=1;await wait(52);this.lu.pose='lean';this.lu.face='s';this.lu.flip=true;
  await say('lucios','— É o mesmo pulso. A névoa devolve o sinal de todos os lados.','cold');
  this.lu.pose=null;this.lu.flip=false;this.ji.face='s';
  await say('lucios','— Jinichi, pega os telhados. Vou seguir onde as luzes apagam.');await zoomReset(12);
  sfx.snap();shake(3,10);for(let i=0;i<14;i++){this.open=1-i/14;await wait(1)}this.open=0;for(let i=0;i<40;i++)part({x:80+rnd(-6,6),y:rnd(150,200),vx:rnd(-.3,.3),vy:rnd(-.4,0),l:60,L:60,c:pick(['#9fe8ff','#d9c2ff']),s:1,g:0,add:1});
  await wait(10);
  walkTo(this.lu,338,128,1.3);await walkTo(this.ji,346,132,1.3);this.lu.face=this.ji.face='u';
  for(let i=0;i<50;i++){this.lu.y-=2.2;this.ji.y-=(i>8?2.2:0);this.lu.anim+=2;this.ji.anim+=2;await wait(1)}sfx.dash();

  await fadeTo(1,30);A.stop('wind');G.prog.seen.hunters=1;go('street',{ret})},
 update(){updActors(this);camFollow(this,(this.lu.hidden?160:this.lu.x),Math.max(150,this.lu.hidden?180:this.lu.y),.05);if(this.melt>0&&G.t%3===0)part({x:80+rnd(-14,14),y:200+rnd(-3,3),vx:0,vy:-.3,l:30,L:30,c:pick(['#ff9f1a','#ffd23a']),s:1,g:0,add:1});if(this.open>0&&G.t%2===0)ember(80+rnd(-4,4),rnd(150,210),pick(['#ff5a2a','#ff9f1a']))},
 draw(){worldBegin();SCENERY.draw(ENV.alley,'alley');
  if(this.melt){ctx.globalCompositeOperation='lighter';glow(80,202,40*this.melt,'#ff7a1a',.5);ctx.globalCompositeOperation='source-over';ctx.fillStyle='#ff9f1a';ctx.globalAlpha=.55*this.melt;ctx.beginPath();ctx.ellipse(80,204,22*this.melt,5*this.melt,0,0,7);ctx.fill();ctx.globalAlpha=1}
  rift(80,168,70,this.open,'#ff6a3a','#ff2a1a',true,2);sortDraw(this.props.concat(this.actors));drawPts();
  if(this.scan){
   const x=this.ji.x+10,y=this.ji.y-17;
   ctx.fillStyle='#1d1229';ctx.fillRect(x-3,y-4,7,6);
   ctx.fillStyle='#c7acff';ctx.fillRect(x-2,y-3,5,3);glow(x,y,12,'#b290fc',.58);
   for(let i=0;i<2;i++)STAGE.arc(x,y,6+(G.t+i*10)%20,5+(G.t+i*10)%20,'#baa6ff',-.65,.65,1)
  }
  if(this.pulse){for(let i=0;i<3;i++){const r=((G.t*1.4+i*50)%150);ctx.strokeStyle='#b45cff';ctx.globalAlpha=Math.max(0,.5-r/300);ctx.beginPath();ctx.arc(440,180,r+30,Math.PI*.7,Math.PI*1.3);ctx.stroke()}ctx.globalAlpha=1}
  const lamp=(G.t%97<4)?.2:1;lighting('rgba(6,4,14,.6)',[{x:186,y:44,r:70*lamp,a:.8,c:'#ffe8b0',ca:.12*lamp},{x:80,y:180,r:120*Math.max(this.open,this.melt*.6),a:1,c:'#ff5a2a',ca:.3},{x:400,y:180,r:120,a:.7,c:'#c8d0e0',ca:.08}]);
  viewBegin();fogLayer(G.t*.2,VIEW.h*.4,.15);fogLayer(-G.t*.15,VIEW.h*.6,.13)}};

/* ---------------- A GALERIA E O PORTÃO ---------------- */
PN.sleeve=STAGE.sleeve;
PN.impact=(t,w,h)=>{const k=Math.min(1,t/50);grad(w,h,'#3a2a14','#100804');ctx.fillStyle='#1a120c';ctx.fillRect(0,h*.55,w,h);for(let i=0;i<5;i++){ctx.fillStyle='#24180e';ctx.fillRect(Math.round(w*.1+i*w*.18),Math.round(h*.25),Math.round(w*.12),Math.round(h*.3))}
 ctx.globalCompositeOperation='lighter';glow(w/2,h*.6,w*.6*k,'#ffd23a',.7);glow(w/2,h*.62,w*.25,'#ffffff',.8*(1-k*.5));ctx.globalCompositeOperation='source-over';
 for(let i=0;i<16;i++){const a=-Math.PI*(.1+.8*((i*7)%16)/16),r=k*w*(.3+((i*13)%7)/10),x=w/2+Math.cos(a)*r,y=h*.6+Math.sin(a)*r*.7+k*k*30;ctx.save();ctx.translate(Math.round(x),Math.round(y));ctx.rotate(t*.1+i);if(i%3===0)ctx.drawImage(silhouette(charFrame('ped'+(i%5),'s','hurt',0,''),'#0a0604'),-16,-24);else{ctx.fillStyle='#3a2e24';ctx.fillRect(-3,-2,6+(i%4),4)}ctx.restore()}vign(w,h,.5)};
SCN.street={enter(a){resetPlayerFlags();this.mapW=ST.W;this.mapH=ST.H;this.bounds={x:8,y:124,w:ST.W-16,h:144};this.solids=[{x:1240,y:0,w:1400,h:126}];
  carsInit();this.cw={x:694,w:100};this.light={t:0,ped:false};this.rot=0;
  this.cars=[[60,1,0],[520,1,1],[1040,1,2],[300,-1,3],[820,-1,4],[1300,-1,5]].map(([x,d,i])=>({x,dir:d,img:CARS[i],v:d*rnd(2,2.5)}));
  this.shops=ENV.blds.map(b=>({b,s:1,on:1}));
  this.solids.push({x:924,y:249,w:3,h:24},{x:973,y:249,w:3,h:24});
  this.props=[];for(const b of ENV.blds)if(b.vend)this.props.push(propObj(PROP.vend[b.x%2],b.x+6,88,{base:134}));for(let x=110;x<1240;x+=230)this.props.push(propObj(PROP.pole,x,4,{base:144}));for(let x=60;x<ST.W;x+=170)this.props.push(propObj(PROP.lamp,x,180,{base:250}));this.props.push(propObj(PROP.bike,560,240,{base:258}),propObj(PROP.bags,1180,116,{base:134}));for(let x=60;x<ST.W;x+=170)this.solids.push(baseSolid(x+3,250,6));for(let x=110;x<1240;x+=230)this.solids.push(baseSolid(x+2,144,6));this.solids.push(baseSolid(686,140,3),baseSolid(804,262,3));
  this.commuters=[];this.haru=mk('haru',1352,136,{pose:'lean',face:'d'});this.actors=[P,this.haru];
  this.peds=Array.from({length:10},(_,i)=>{const p=mk('ped'+(i%5),rnd(30,1200),i%2?rnd(128,142):rnd(250,264));p.sp=(i%3?1:-1)*rnd(.4,.7);p.face='s';p.flip=p.sp<0;p.moving=true;p.keepMoving=true;this.actors.push(p);return p});
  Campus.commuter(this,'ped0',1144,139,1388,136,5);Campus.commuter(this,'ped4',1378,136,1200,139,86);
  this.roof={x:-60,on:false};P.x=42;P.y=256;P.face='s';P.flip=false;this.ints=[{x:486,y:126,r:17,label:'Entrar: Café',fn:()=>enterRoom('cafe',{x:486,y:137,doorY:119}),keep:true}];
  this.ints.push(cityLink(C1WAY.praca,'Voltar ao cruzamento','scramble',landing([SCR.W-15,120,15,0],49)),
   cityLink(C1WAY.riverSt,'Descer até o rio','river',landing(C1WAY.riverUp)),
   cityLink(C1WAY.street,'Entrar na galeria','arcade',landing(C1WAY.arcEast)));
  if(a.ret)arriveStreet(a.ret)
  G.prog.seen.hunters=1;restoreFriends(this);
  camSnap(this,P.x,P.y);A.loop('city');MUS.play('city');if(a.ret||a.retry){camSnap(this,P.x,P.y);this.shops.forEach(s=>{s.s=0;if(s.b.x+s.b.w+50<P.x)s.on=0});fadeTo(0,16);G.fade=1;G.cut=false;obj('Chegue ao colégio — leste');return}
  G.fade=1;(async()=>{G.cut=true;await fadeTo(0,30);sfx.door();G.cut=false;obj('Chegue ao colégio — leste')})()},
 update(){const sc=this;updPlayer(sc);updActors(sc);updInts(sc);Campus.routines(sc);const f=sc.focus||P;camFollow(sc,f.x,f.y-40,.1);
  const L=sc.light;L.t++;if(L.t>(L.ped?280:250)){L.t=0;L.ped=!L.ped;sfx.blip()}
  for(const c of sc.cars){const base=c.dir>0?ST.lanes[0]:ST.lanes[1],cw=c.img.width;let v=c.v;if(L.ped||sc.stopCars){if(c.dir>0&&c.x+cw<sc.cw.x-4&&c.x+cw>sc.cw.x-40)v=0;if(c.dir<0&&c.x>sc.cw.x+sc.cw.w+4&&c.x<sc.cw.x+sc.cw.w+40)v=0}
   if(!G.cut&&v!==0&&carHit(c,base)){sfx.honk();sfx.thud();shoveTo(P.x,P.y<(ST.road[0]+ST.road[1])/2?136:254);shake(2,10);sc.honkT=150;hint('Atravesse na faixa, com sinal aberto')}
   c.x+=v;if(c.x>ST.W+120)c.x=-220;if(c.x<-220)c.x=ST.W+120}
  if(sc.honkT>0&&--sc.honkT===0)hint('');
  for(const p of sc.peds)pedStep(p,sc,ST.W)
  for(const s of sc.shops){const b=s.b;if(P.x>b.x-140)s.s=Math.max(0,s.s-.012);if(P.x>b.x+b.w+50&&s.on>0){s.on=Math.max(0,s.on-.03);if(s.on>0&&s.on<.04)A.tone(120,.05,'square',.03)}}
  const R=sc.roof;if(!R.on&&P.x>260&&P.x<1100){R.on=true;R.x=P.x-200}if(R.on){R.x+=P.moving?2.1:.8;if(R.x>P.x+260)R.on=false}
  if(!G.cut&&!sc.gate&&P.x>=1290&&P.y<160){sc.gate=1;sc.gateScene()}
  if(sc.walk&&!G.cut){const fl=(a,ox,oy)=>{if(!G.cut)leaveParty(a);const tx=P.x+ox,ty=P.y+oy,dx=tx-a.x,dy=ty-a.y,l=Math.hypot(dx,dy);if(l>3){Passos.toward(sc,a,tx,ty,P.speed*.98)}else{a.moving=false;a.face=P.face;a.flip=P.flip}};fl(sc.haru,-18,2);fl(sc.kuro,18,3);
   if(G.t%200===20)bark('kuro',pick(['— ...e aí o professor nem percebeu que eu tava dormindo!','— Hoje tem pão de melão na cantina, eu juro.','— Shin, cê viu o jogo ontem? Não? Cara, perdeu!']),150);if(G.t%200===120)bark('haru',pick(['— Kuro, ninguém acredita nessa história.','— Shin, você vai almoçar com a gente hoje.','— Vocês dois são impossíveis.']),130);
   if(!sc.sleeveDone&&P.x>1330&&P.y<160){sc.sleeveDone=1;sc.sleeve()}if(sc.sleeveDone===2&&P.y<136&&P.x>1360&&P.x<1410){sc.walk=0;sc.hunters()}}
  if(!G.cut&&!sc.gate&&!sc.honkT&&!sc.near)hint(P.x>660&&P.x<830&&!sc.light.ped&&(Math.abs(P.y-ST.road[0])<14||Math.abs(P.y-ST.road[1])<14)?'Sinal fechado — espere':'')},
 async gateScene(){G.cut=true;obj('');hint('');await walkTo(P,1328,136,1);P.face='s';P.flip=false;
  const s=shibuya(),h=s.home||{},a=this.haru;
  sfx.bell();this.focus=a;a.pose=null;a.face='s';a.flip=true;MUS.state('warm');
  await zoomTo(1.85,1341,115,16,.3,'40,24,10');
  await say('haru',h.reply==='silent'?'— Três ligações, Shin. Já tava indo bater na sua porta.':h.reply==='dream'?'— Você falou dormindo de novo. Dessa vez, pediu pra eu ficar.':'— “Bom dia” é muito pouco pra quem me acordou às quatro.','worry');
  const c=await choose(['Pedir desculpa','Perguntar se ela ficou'],'Haru ainda aperta o celular.');
  s.stayed=c===1;
  if(c){await say('hakkai','— E você ficou?');await say('haru','— Vinte e três minutos. Até você começar a roncar.','smile')}
  else{await say('hakkai','— Foi mal te acordar.');await say('haru','— Pode ligar. Só me avisa quando passar, tá?')}
  if(G.prog.gift===1){
   P.pose='reach';a.pose='reach';await wait(16);sfx.ok();G.prog.gift=2;
   await say('haru','— Pêssego! Você sempre lembra.','smile');P.pose=null
  }
  await walkTo(a,1342,136,1);a.pose='reach';P.pose='lean';await wait(18);
  await say('haru',G.tieBad?'— A ponta fina da gravata vai por dentro, Shin. Aqui, ó.':'— Fica quieto. Tem um fio na sua gola.','smile');
  a.pose=null;P.pose=null;await zoomReset(12);this.focus=null;
  const kuro=mk('kuro',1250,134,{speed:2.4});this.kuro=kuro;this.actors.push(kuro);await walkTo(kuro,1304,134,2.6);kuro.pose='atk3';for(let i=0;i<14;i++){kuro.x+=1.3;kuro.z=Math.sin(i/14*Math.PI)*16;await wait(1)}kuro.z=0;kuro.pose=null;kuro.x=1318;kuro.y=138;shake(4,14,0,1);sfx.heavy();P.y+=3;
  await zoomTo(2,kuro.x,kuro.y-24,6,.3);await say('kuro','— Opa! Guarda um espaço pro seu melhor amigo aqui!','grin');await zoomReset(10);walkTo(kuro,1346,142,1.6).then(()=>{kuro.face='s'});
  G.prog.seen.friends=1;this.walk=1;Manha.save();G.cut=false;obj('Entre no colégio com eles');this.baseHint=''},
 async sleeve(){G.cut=true;cine(PN.sleeve,{fade:10});await wait(24);await say('haru','— Ei. Tá tremendo. Segura aqui.','worry');await cineEnd(8);
  await zoomTo(3,this.haru.x,this.haru.y-24,16,.5,'40,24,10');await say('haru','— Depois da aula você vai me contar desse sonho.','smile');await zoomReset(14);gotMem(2);G.prog.seen.promise=1;this.sleeveDone=2;G.cut=false;Manha.save()},
 async hunters(){G.cut=true;obj('');this.haru.moving=this.kuro.moving=false;P.face=this.haru.face=this.kuro.face='d';
  if(!G.prog.seen.meiryo){G.prog.seen.meiryo=1;Manha.advance(3);
   await say('kuro',shibuya().home?.food?'— Tem treino antes da aula. Dessa vez eu até trouxe a bola.':'— Quem chegar por último paga o pão de melão!');
   await say('haru','— Kuro, o último ainda é você.','smile')}
  walkTo(this.haru,1370,119,1.7);walkTo(this.kuro,1400,119,1.7);
  await walkTo(P,1385,111,1.7);await fadeTo(1,40);A.stop('city');Campus.goTo('lobby',Campus.south)},
 draw(){const sc=this,w=VIEW.w,h=VIEW.h;viewBegin();grad(w,h,'#9aa2ae','#c4c9d0');
  const ox1=-((cam.x*.25)%900),ox2=-((cam.x*.5)%1100);for(let x=ox1-900;x<w;x+=900)ctx.drawImage(SCENERY.bake(ENV.sky1,'sky1'),Math.round(x),Math.round(-cam.y*.3+10));fogLayer(cam.x*.3+G.t*.05,10,.8);
  for(let x=ox2-1100;x<w;x+=1100)ctx.drawImage(SCENERY.bake(ENV.sky2,'sky2'),Math.round(x),Math.round(-cam.y*.5+10));
  const R=sc.roof;if(R.on){for(const[k,dx]of[[0,0],[1,-14]]){const x=R.x+dx-cam.x,ph=(G.t*.06+k*.7)%1,y=-cam.y*.5+40-Math.sin(ph*Math.PI)*16;ctx.drawImage(silhouette(charFrame(k?'jinichi':'lucios','s',ph<.5?'dash':'idle',0,''),'#4a4e58'),Math.round(x),Math.round(y))}}
  fogLayer(cam.x*.6+G.t*.08,30,.6);worldBegin();SCENERY.draw(ENV.street,'street');
  for(const s of sc.shops){const b=s.b;if(b.x>cam.x+w+20||b.x+b.w<cam.x-20)continue;if(s.s>0){const sh=Math.round(50*s.s);ctx.fillStyle='#6a6c72';ctx.fillRect(b.x+4,64,b.w-8,sh);ctx.fillStyle='#4a4c52';for(let y=66;y<64+sh;y+=4)ctx.fillRect(b.x+4,y,b.w-8,1)}if(s.on<1){ctx.fillStyle=`rgba(10,10,16,${(1-s.on)*.6})`;ctx.fillRect(b.x+4,40,b.w-8,74)}
   if(s.on>.05){const f=(.55+.25*Math.sin(G.t*.05+b.x))*s.on;ctx.globalCompositeOperation='lighter';glow(b.x+b.w/2,46,26,b.sign,.25*f);if(b.lit)glow(b.x+b.w/2,90,34,'#ffd8a0',.15*s.on);ctx.globalCompositeOperation='source-over'}}
  ctx.strokeStyle='#2a2a30';ctx.lineWidth=1;for(let x=110;x<1010;x+=230){for(const dy of[14,18]){ctx.beginPath();ctx.moveTo(x+5,dy);ctx.quadraticCurveTo(x+120,dy+14,x+235,dy);ctx.stroke()}}
  const sig=[[686,140],[804,262]].map(([lx,ly])=>signalObj(lx,ly,()=>sc.light.ped)),cars=sc.cars.map(c=>carObj(c,c.dir>0?ST.lanes[0]:ST.lanes[1]));
  {const cx=460;ctx.fillStyle='#4a2e20';ctx.fillRect(cx,40,52,10);text('CAFÉ',cx+26,42,'#ffe08a',1,'c');ctx.globalCompositeOperation='lighter';glow(cx+26,90,36,'#ffc880',.3);ctx.globalCompositeOperation='source-over'}
  drawAccess(sc);Passeio.bank('street');sortDraw(sc.props,sc.actors,cars,sig);drawPts();
  Passeio.haze(sc,w,h);
  {const px=P.x-cam.x;for(let i=0;i<9;i++){const x=((i*190-cam.x*1.3)%1710+1710)%1710-60;if(x<w+20){ctx.globalAlpha=Math.abs(x+3-px)<16?.3:1;ctx.fillStyle='#16161c';ctx.fillRect(Math.round(x),Math.round(h*.55),6,h)}}ctx.globalAlpha=1}
  ctx.fillStyle='rgba(200,206,216,.12)';ctx.fillRect(0,0,w,h);if(sc.rot>0){ctx.globalAlpha=sc.rot*.42;ctx.fillStyle='#8a9a2a';ctx.fillRect(0,0,w,h);ctx.globalAlpha=sc.rot*.25;ctx.fillStyle='#2a1a04';ctx.fillRect(0,0,w,h*.4);ctx.globalAlpha=1}}};

