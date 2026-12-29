/* Percurso do rio e presságios. A paisagem e a composição refletida ficam em cache. */
const Passeio=(()=>{
 const {px,line,ring}=LUZ,{sin,cos,round:R}=Math;
 function vending(sc){
  for(const x of [313,755])sc.ints.push({x,y:145,r:17,label:'Máquina de bebidas',fn:async()=>{
   const s=shibuya();
   if(s.can)return narr('Só sobrou a ficha do metrô no bolso.');
   const gift=G.prog.gift||G.prog.seen.friends;
   const k=await choose(gift?['Chá gelado','Guardar a moeda']:['Pêssego pra Haru','Chá gelado','Guardar a moeda'],'Uma moeda de cem ienes.');
   if(k===(gift?1:2))return;
   P.pose='reach';sfx.blip();await wait(16);sfx.thud(.5);P.pose=null;
   if(!gift&&!k){s.can='peach';G.prog.gift=1;await narr('Pêssego. Dessa vez ele lembrou de pegar a lata sem gás.')}
   else{s.can='tea';giveItem('cha')}
  }})
 }
 function bank(where){
  if(where==='street'){
   for(let i=0;i<5;i++){px(927,263+3*i,48,3,'#434460');px(927,263+3*i,48,1,'#9d99a2')}
   for(const x of [924,973]){px(x,249,3,24,'#2b303e');px(x,249,1,24,'#b5ac9b')}
   px(974,240,28,13,'#322741');px(975,241,26,11,'#27606a');text('RIO',988,243,'#ffecc1',1,'c')
  }else{
   const x=SCR.W;
   for(let i=0;i<7;i++){px(x-26+i*4,388,4,46,'#616179');px(x-26+i*4,389,1,44,'#a0a1b0')}
   for(let y of [388,434]){px(x-39,y-4,40,4,'#21243b');px(x-39,y-4,40,1,'#a8a4ac')}
   px(x-33,370,3,18,'#24233a');px(x-39,364,36,14,'#215660');text('RIO',x-22,367,'#ffecc1',1,'c')
  }
 }
 let beast;
 function shadow(x,y,z,opacity){
  if(!beast){
   dragonInit();beast=mkC(352,188)[0];inner(beast,()=>{
    ctx.translate(176,100);for(let m=0;m<2;m++){ctx.scale(-1,1);ctx.drawImage(DRG.wings[2],-168,-90)}
    ctx.drawImage(DRG.body,-62,-46);ctx.drawImage(DRG.heads[0],-43,-15);
    ctx.globalCompositeOperation='source-in';px(-176,-100,352,188,'#120d27');ctx.globalCompositeOperation='source-over'
   },0)
  }
  ctx.save();ctx.translate(R(x),R(y));ctx.scale(z,z*.64);ctx.globalAlpha=opacity;
  for(let i=0;i<188;i+=4)ctx.drawImage(beast,0,i,352,4,-176+R(2*sin(i*.4+G.t*.1)),i-100,352,4);
  ctx.restore()
 }
 function freeze(sc){
  if(sc.freezeT)return true;
  const s=shibuya();if(G.cut||s.freeze||!sc.L.ped||!sc.inRoad(P.x,P.y)||Math.abs(P.y-(SCR.road[0]+SCR.road[1])/2)>34)return false;
  s.freeze=true;sc.tv.done=true;sc.freezeT=1;G.cut=true;P.moving=false;hint('');A.stop('city');sfx.static();
  (async()=>{
   await wait(16,()=>sc.freezeT++);sfx.heart();await wait(64,()=>sc.freezeT++);
   sfx.blip();sc.freezeT=0;G.cut=false;sc.L.t=Math.min(186,sc.L.t);A.loop('city');
   bark('hakkai',s.river?'— A mesma sombra do rio...':'— Até a chuva parou.',114);Manha.save()
  })();return true
 }
 function omen(sc){
  const t=sc.freezeT,u=sin(Math.PI*t/82),x=P.x,y=P.y-13;
  ctx.save();ctx.globalAlpha=.44*u;px(cam.x,cam.y,VIEW.w,VIEW.h,'#212249');ctx.restore();
  shadow(x+(RM?0:68-t*1.7),y+19,.79,.68*u);
  for(let i=0;i<75;i++)px(x-235+i*87%470,y-125+i*48%234,1,2+i%4,'#b6ecffab');
  for(let j=0;j<5;j++)ring(x+65*sin(j*12),y+j*13,4+t*.23,.29,'#fbd6df',.48*u);
  text(Manha.time(),x,y-52,'#c6f3ff',1,'c')
 }
 function haze(sc,w,h){
  const u=clamp(P.x/1300,0,1);
  fogLayer(cam.x*1.31-G.t*.22,h*.38,.12+.28*u,82);
  for(let i=0;i<16;i++){
   const x=(i*103+G.t*.21)%(w+70)-34;
   px(x,h*(.64+.29*sin(i*2+G.t*.013)),i%3?2:3,1,'#ffe4dee6')
  }
 }
 let sky,train,trees,deck;
 function bloom(x,y,r,seed){
  const rand=prng(seed);
  for(let j=0;j<32;j++){
   const a=rand()*6.28,l=rand()*r,X=R(x+l*cos(a)),Y=R(y+l*.54*sin(a)),size=R(rand()*8+7);
   for(let k=0;k<4;k++){
    const c=['#54384e','#905876','#d68698','#ffc4be'][k],w=size-k*2;
    px(X-w,Y-k*3,w*2,6,c);px(X-w*.74,Y-k*3-3,w*1.48,10,c);
    for(let n=0;n<10;n++)px(X+rand()*(w*2+8)-w-4,Y-k*3+rand()*13-6,rand()*3+1,1+rand()*2,c)
   }
  }
 }
 function rail(x,y){
  px(x,y,5,26,'#333047');px(x+1,y+1,1,24,'#b8a5a1');px(x-1,y-2,7,3,'#564554');px(x,y-2,5,1,'#f4cdae')
 }
 function make(){
  if(deck)return;
  const rand=prng(72),w=780;
  sky=mkC(w,128)[0];inner(sky,()=>{
   grad(w,128,'#766e91','#ffd7ba');glow(360,50,98,'#ffcf88',.7);
   for(let n=0;n<3;n++)for(let x=0;x<w;){
    const bw=R(14+rand()*40),y=R(106-rand()*(110-20*n)+6*n);
    px(x,y,bw,120,['#a590a0','#887f96','#58596f'][n]);px(x,y,bw,2,'#edc3b5');
    px(x+3,y-5,6,5,'#716a80');px(x+bw-7,y-11,1,12,'#70687f');
    for(let j=y+5;j<120;j+=6)for(let i=3;i<bw-3;i+=5)px(x+i,j,3,3,rand()<.2?'#fdd2a8':n===2?'#75788e':'#c9b4b6');
    x+=bw+R(rand()*7)
   }
   for(let i=0;i<w;i+=98){
    px(i,50,3,41,'#39374f');px(i-6,52,13,2,'#4c4057');
    for(let j=0;j<98;j++)px(i+j,55+sin(j*.032)*3,1,1,'#534964')
   }
   px(0,89,w,7,'#3a3146');px(0,90,w,1,'#f6c6a7');
   for(let i=0;i<w;i+=138){px(i,96,14,26,'#494258');px(i,96,23,6,'#312c41');px(i+1,103,3,19,'#997c81')}
   px(0,115,w,13,'#665264');for(let x=0;x<w;x+=3)px(x,112+rand()*5,3,5,rand()<.6?'#ada184':'#76656b');
   for(const x of [95,545,610])bloom(x,104,34,x)
  },0);
  train=mkC(435,24)[0];inner(train,()=>{
   for(let x=0;x<435;x+=109){
    px(x,1,108,22,'#392f42');px(x+1,1,106,18,'#aea7ad');px(x+2,0,104,2,'#f5dfd0');px(x,14,108,3,'#8d4052');
    for(let j=0;j<9;j++){let X=x+j*12+2;px(X,4,9,8,'#57495c');px(X+1,5,7,6,'#ffdfaa');if(j%3)px(X+3,8,3,3,'#8e6b65');else px(X+4,4,1,15,'#514151')}
   }
  },0);
  deck=mkC(w,144)[0];inner(deck,()=>{
   px(0,26,w,118,'#443444');
   for(let y=26;y<144;y+=12)for(let x=(y%24?-12:0);x<w;x+=26){
    px(x,y,25,11,['#776374','#846e79','#8c7780','#7a6976'][Math.floor(rand()*4)]);px(x,y,25,1,'#a18a90');px(x,y+1,1,9,'#8e7981');
    px(x+rand()*23,y+rand()*10,2,1,'#635363')
   }
   for(let x=0;x<w;x+=9)px(x,7,2,22,'#514055');
   for(let x=0;x<w;x+=45)rail(x,4);
   px(0,24,w,5,'#372c43');px(0,5,w,4,'#2b293f');px(0,5,w,1,'#e8c3af');px(0,21,w,2,'#44374b');
   for(let x=0;x<w;x+=12)line(x,29,x+14,43,2,'#291f37',.34);px(0,40,w,3,'#3e2e4355');
   for(let i=0;i<670;i++)px(rand()*w,28+rand()*110,2,1,rand()<.5?'#f4b6b4':'#5b475b')
  },0);
  trees=mkC(w,170)[0];inner(trees,()=>{
   for(const x of [77,650]){
    for(let i=0;i<9;i++){
     const X=x-80+rand()*160,Y=37+rand()*57;
     line(x,166,x-6,106,12,'#35273a');line(x-6,106,X,Y,5,'#382737');line(x-3,110,X+1,Y,1,'#ad6e66');
     bloom(X,Y,25,x+i)
    }
    for(let j=0;j<6;j++)line(x,151,x-18+j*8,168,4,'#39283c')
   }
  },0)
 }
 function waymark(x,y,right,sign){
  const k=right?-1:1;
  for(let i=0;i<4;i++){
   const X=x+k*11*i;
   px(X-5,y-12,11,25,'#40364b');px(X-5,y-12,10,24,i%2?'#997979':'#876b6d');
   px(X-5,y-12,10,1,'#f9daa2')
  }
  px(x-2,y-37,4,25,'#332937');px(x,y-34,1,19,'#bd8262');
  const X=x+k*8;px(X-22,y-45,44,16,'#211e31');px(X-21,y-44,42,13,'#256063');
  text(sign,X,y-41,'#fff5d0',1,'c');
  for(let i=0;i<6;i++)px(x+i*k-1,y-i,3,2*i+1,'#ffe3a2')
 }
 // Temporização em passos da simulação. Em movimento reduzido, o
 // enquadramento fica pronto e só o disparo depende do jogador.
 function shutter(sc){
  const shot=sc.photo;
  shot.age++;
  if(!RM)shot.x=Math.round(-155+shot.age*2.35);
  const aligned=Math.abs(shot.x+381-480)<=61;
  if(shot.age>8&&inp.p('atk')){
   inp.eat('atk');sc.photo=null;P.pose=null;hint('');
   if(!aligned){sfx.thud();toast('Fora do quadro · tente outra foto');return}
   shibuya().trainPhoto=true;sc.camera.off=true;sfx.ok();
   obj('Mostre a foto a Nao · pátio de Meiryo');
   toast('Foto salva · volte pelo portão a leste');Manha.save();return
  }
  if(shot.age>175||inp.p('down')||inp.p('left')||inp.p('right')){
   sc.photo=null;P.pose=null;hint('');return
  }
  hint(aligned?(TOUCH?'AÇÃO':'Z')+' ▸ Fotografar agora':'Enquadre o primeiro vagão no centro')
 }
 function camera(sc){
  if(!sc.camera||sc.camera.off)return;
  if(!sc.photo){c1Cue(480,159,'#91ffdc');return}
  const col=Math.abs(sc.photo.x+381-480)<=61?'#95ffbd':'#fff5d7';
  for(const a of [-1,1])for(const b of [-1,1]){
   const x=480+a*67,y=77+b*24;
   px(x-(a>0?13:0),y,14,2,col);px(x,y-(b>0?9:0),2,11,col)
  }
  px(477,77,7,1,col);px(480,74,1,7,col);
  px(sc.photo.x+377,54,8,3,'#ffcf74');px(sc.photo.x+379,57,4,3,'#ffcf74')
 }
 function water(sc){
  make();ctx.drawImage(sky,0,0);
  const t=G.t,q=sc.photo?sc.photo.x:RM?129:R((t*1.56+691)%1570-460);
  
  ctx.drawImage(train,q,65);
  px(0,128,780,51,'#456079');
  ctx.save();ctx.globalAlpha=.61;
  for(let j=0;j<50;j+=2)ctx.drawImage(sky,0,125-j*2,780,3,R(5*sin(j*.7+t*.04))-4,128+j,790,2);
  ctx.restore();
  if(sc.reflection)shadow(349,159,.46,.68);
  for(let i=0;i<200;i++)px((i*313+t*.16)%780,130+i*29%46,3+sin(i+t*.05)*3+i%9,1,i%4?'#ffdec078':'#596997ad');
  ctx.drawImage(deck,0,153);ctx.drawImage(trees,0,14);
  for(const x of [15,757]){
   px(x,150,3,36,'#312c40');px(x-6,145,16,9,'#312c40');px(x-5,146,14,6,'#f7ce94');glow(x,149,18,'#ffb45c',.38)
  }
  // A escadaria cruza a grade e termina no passeio de cima.
  const x=C1WAY.riverUp[0];
  for(let i=0;i<12;i++){
   const w=17+Math.floor(i*.53),y=140+i*4;
   px(x-w,y,w*2,4,'#3e3b52');px(x-w,y,w*2,2,i%2?'#a19aaa':'#888498');px(x-w,y,w*2,1,'#ead5bb')
  }
  for(const s of [-1,1]){
   line(x+17*s,130,x+25*s,193,4,'#27263c');line(x+16*s,130,x+24*s,193,1,'#ffe8c8');
   px(x+25*s-2,172,4,22,'#333047');px(x+25*s-3,168,6,6,'#fed787')
  }
  px(x-30,123,60,15,'#302b40');px(x-29,124,58,12,'#27606a');
  text('RUA DO CAFÉ',x,128,'#fff1c7',1,'c');
  px(0,205,29,34,'#453845');
  for(let i=0;i<7;i++)px(i*4,205,2,34,'#948593');
  px(3,168,54,13,'#194657');text('CRUZAMENTO',30,172,'#fff1c7',1,'c')
 }
 function petals(){
  if(RM)return;
  for(let i=0;i<56;i++){
   const u=(G.t*.0026+i*.618)%1,x=(i*241+80*u+8*sin(u*6+i))%780;
   px(x,49+218*u,2+sin(i+u*12),1+i%2,i%3?'#ffcbcb':'#f996ad')
  }
 }
 return {vending,bank,freeze,omen,haze,water,petals,shutter,camera,waymark}
})();
SCN.river={
 enter(a){
  resetPlayerFlags();this.mapW=780;this.mapH=284;this.bounds={x:7,y:186,w:766,h:85};
  this.solids=[{x:683,y:173,w:4,h:21},{x:733,y:173,w:4,h:21},{x:754,y:184,w:6,h:11}];
  this.actors=[P];this.ints=[cityLink(C1WAY.riverWest,'Voltar ao cruzamento','scramble',landing([SCR.W-15,409,15,0],43)),cityLink(C1WAY.riverUp,'Subir à rua do café','street',landing(C1WAY.riverSt))];
  this.props=[];this.commuters=[];this.reflection=false;this.photo=null;this.camera=null;
  if(shibuya().sketch){
   Campus.link(this,C1WAY.riverGate,'Voltar ao pátio de Meiryo',()=>Campus.goTo('court',C1WAY.courtGate));
   if(!shibuya().trainPhoto)this.camera=Campus.task(this,480,191,'Enquadrar o trem',async()=>{
    P.face='u';P.pose='reach';this.photo={age:0,x:RM?99:-155}
   },28)
  }
  Campus.commuter(this,'ped2',123,248,666,248,30);Campus.commuter(this,'ped1',541,212,71,212,24);
  Campus.person(this,'npc3',368,188,'Olhar o rio',async()=>{
   const s=shibuya();if(s.river)return say('npc3:PESCADOR','— Nem uma mordida. Até as carpas se esconderam.');
   await walkTo(P,338,191,1.55);P.face='u';await zoomTo(1.8,349,168,16,.25);
   await say('npc3:PESCADOR','— Dá uma olhada na água. Avisa quando passar o próximo trem.');
   this.reflection=true;sfx.heart();await wait(52);this.reflection=false;
   await say('hakkai',s.freeze?'— Passou no cruzamento também. Não era um trem.':'— O que foi aquilo?');
   await say('npc3:PESCADOR','— Pois é. Agora olha pra cima.');await zoomReset(14);s.river=true
  },{face:'u'});
  Object.assign(P,a.ret?.face?a.ret:landing((a.ret?.x||52)>390?C1WAY.riverUp:C1WAY.riverWest));camSnap(this,P.x,149);
  G.fade=1;fadeTo(0,14);A.loop('city');MUS.play('city');obj(shibuya().sketch&&!shibuya().trainPhoto?'Foto para Nao · à direita do pescador':P.face==='d'?'Cruzamento a oeste · escada do café ao norte':'Rua do café · suba a escada depois da cerejeira')
 },
 update(){if(this.photo){Passeio.shutter(this);camFollow(this,480,120,.16);return}if(G.t%1006===425)A.noise(.92,.023,503);updPlayer(this);updActors(this);updInts(this);Campus.routines(this);camFollow(this,P.x,P.y-71,.1)},
 draw(){worldBegin();Passeio.water(this);
  if(shibuya().sketch)Passeio.waymark(761,241,true,'PÁTIO');
  Passeio.camera(this);sortDraw(this.actors);Passeio.petals();viewBegin();fogLayer(cam.x*.5-G.t*.16,56,.27,95);vign(VIEW.w,VIEW.h,.23)}
};
