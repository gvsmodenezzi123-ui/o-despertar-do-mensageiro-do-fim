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
 function water(sc){
  make();ctx.drawImage(sky,0,0);
  const t=G.t,q=RM?129:R((t*1.56+691)%1570-460);
  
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
  text('CRUZAMENTO',10,169,'#fff1c7');text('RUA DO CAFÉ',770,169,'#fff1c7',1,'r')
 }
 function petals(){
  if(RM)return;
  for(let i=0;i<56;i++){
   const u=(G.t*.0026+i*.618)%1,x=(i*241+80*u+8*sin(u*6+i))%780;
   px(x,49+218*u,2+sin(i+u*12),1+i%2,i%3?'#ffcbcb':'#f996ad')
  }
 }
 return {vending,bank,freeze,omen,haze,water,petals}
})();
SCN.river={
 enter(a){
  resetPlayerFlags();this.mapW=780;this.mapH=284;this.bounds={x:7,y:186,w:766,h:85};this.solids=[];
  this.actors=[P];this.ints=[cityLink([16,222,-18,0],'Voltar ao cruzamento','scramble',{x:SCR.W-58,y:410}),cityLink([764,222,18,0],'Subir à rua do café','street',{x:994,y:248})];
  this.props=[];this.commuters=[];this.reflection=false;
  Campus.commuter(this,'ped2',123,248,666,248,30);Campus.commuter(this,'ped1',541,212,71,212,24);
  Campus.person(this,'npc3',368,188,'Olhar o rio',async()=>{
   const s=shibuya();if(s.river)return say('npc3:PESCADOR','— Nem uma mordida. Até as carpas se esconderam.');
   await walkTo(P,338,191,1.55);P.face='u';await zoomTo(1.8,349,168,16,.25);
   await say('npc3:PESCADOR','— Dá uma olhada na água. Avisa quando passar o próximo trem.');
   this.reflection=true;sfx.heart();await wait(52);this.reflection=false;
   await say('hakkai',s.freeze?'— Passou no cruzamento também. Não era um trem.':'— O que foi aquilo?');
   await say('npc3:PESCADOR','— Pois é. Agora olha pra cima.');await zoomReset(14);s.river=true
  },{face:'u'});
  P.x=a.ret?.x||52;P.y=222;P.face='s';P.flip=P.x>390;camSnap(this,P.x,149);
  G.fade=1;fadeTo(0,14);A.loop('city');MUS.play('city');obj('Siga a margem até a rua do café')
 },
 update(){if(G.t%1006===425)A.noise(.92,.023,503);updPlayer(this);updActors(this);updInts(this);Campus.routines(this);camFollow(this,P.x,P.y-71,.1)},
 draw(){worldBegin();Passeio.water(this);sortDraw(this.actors);Passeio.petals();viewBegin();fogLayer(cam.x*.5-G.t*.16,56,.27,95);vign(VIEW.w,VIEW.h,.23)}
};
