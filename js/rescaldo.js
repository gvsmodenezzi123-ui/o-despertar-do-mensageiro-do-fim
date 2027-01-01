// Do terraço do Meiryo. As duas passagens mostram a mesma margem do rio.
const Rescaldo=(()=>{
 const {round:R,sin,cos,PI,min,max}=Math,{line,px}=LUZ,{poly,sprite}=Regalia;
 const ink='#261831',red='#9b3142',sun='#ffe6a0',fire='#ff6d35';
 const smooth=v=>{v=clamp(v,0,1);return v*v*(3-2*v)};
 const loaded=()=>!!(CidadeArte.sprites.cafe&&CidadeArte.sprites.gallery&&CidadeArte.sprites.pink);
 function prepare(){CidadeArte.load().catch(()=>{})}
 // Um atalho de treino pode chegar à cidade antes do primeiro download dos prédios.
 async function skyline(){
  if(loaded())return;
  let failed=false;
  CidadeArte.load().catch(()=>{failed=true});
  cine((t,w,h)=>{
   const z=max(h/156,w/458);
   ctx.save();ctx.scale(z,z);ctx.drawImage(sprite('sombra-ceu',800,286,sky),R(w/z/2)-352,0);
   smoke(w/z/2+58,126,t,.91);smoke(w/z/2-99,141,t,1.05);ctx.restore();
   if(t>24)text('SHIBUYA',w/2,h*.74,sun,2,'c');
   vign(w,h,.58,'24,7,32')
  },{z:1,fade:8});
  await until(()=>loaded()||failed||CINE.t>=360)
 }
 function disk(x,y,r,c){
  for(let j=-r;j<=r;j++){
   const h=R(Math.sqrt(r*r-j*j));px(x-h,y+j,2*h+1,1,c)
  }
 }
 function sky(){
  const rnd=prng(1528);
  const g=ctx.createLinearGradient(0,0,0,144);
  for(const [a,c] of [[0,'#332443'],[.37,'#bd4650'],[.66,'#ff8740'],[.9,'#ffcc67'],[1,sun]])g.addColorStop(a,c);
  px(0,0,800,286,g);
  glow(352,73,113,'#ffbd29',.9);disk(352,73,23,'#ffe78a');disk(352,71,20,'#fff8cc');
  for(let i=0;i<60;i++){
   const x=rnd()*800,y=4+rnd()*82,w=8+rnd()*73;
   px(x,y,w,1,'#ffb4668c');px(x+7,y-2,w*.77,2,y<44?'#582e4e9e':'#eb544e86');
   if(y<40)px(x+10,y-4,w*.54,2,'#582e4e9e')
  }
  for(let i=0;i<3;i++){
   for(let x=0;x<800;){
    const y=R(80+i*16+rnd()*36),w=R(8+rnd()*19),c=['#ed7350','#b24649','#633050'][i];
    px(x,y,w,82,c);px(x+3,y-3,5,4,c);px(x+w-3,y,3,62,'#61204447');
    px(x,y,1,64,'#ffbe6894');
    if(rnd()<.4)px(x+5,y-13,1,12,c);
    for(let j=x+2;j<x+w-3;j+=4)for(let k=y+3;k<145;k+=5)if(rnd()<.36)px(j,k,2,2,'#ffc665a3');
    x+=w+R(rnd()*3)
   }
  }
  for(const x of [221,471]){
   for(let j=0;j<2;j++){
    const d=j?1:-1;
    line(x,42,x+9*d,105,2,'#853345');line(x+9*d,105,x+22*d,136,3,'#792b41');
    for(let y=61;y<115;y+=7)line(x+d*(y-42)/7,y,x-d*(y-35)/7,y+7,1,'#853345')
   }
   px(x-1,23,2,35,'#692941');px(x-8,69,17,6,'#853345');px(x-11,98,23,7,'#692941');
   px(x-8,69,17,1,'#ffb667');glow(x,24,9,fire);px(x-1,23,3,2,sun)
  }
 }
 function tower(){
  px(0,20,54,126,ink);px(5,13,34,7,ink);px(6,12,31,1,fire);px(12,3,2,13,ink);
  px(20,6,1,9,ink);px(2,22,34,120,'#843651');px(36,21,2,108,'#592849');
  for(let y=25;y<136;y+=8){
   px(2,y,33,6,'#4f2c4e');px(38,y,14,6,'#381f3c');
   for(let x=3;x<51;x+=5)if((x*y)%19<5)px(x,y,3,5,(x+y)%3?'#ef6451':sun);
   px(1,y,1,5,'#ffac54')
  }
  for(let j=5;j<56;j+=8)px(j,20,1,113,'#21183158');
  poly(ink,0,82,18,76,23,65,41,72,54,67,54,78,30,82,0,86);
  line(2,82,22,74,2,fire);line(26,78,45,74,2,sun)
 }
 function collapse(t,after){
  const u=after?1:clamp((t-22)/89,0,1),v=u*u;
  ctx.save();ctx.beginPath();ctx.rect(306,0,245,160);ctx.clip();
  ctx.translate(405,145+R(85*v));ctx.rotate((RM?.09:.36)*v);
  ctx.drawImage(sprite('queda-torre',54,146,tower),-27,-133);ctx.restore();
  if(u<=0||u>=1||RM)return;
  for(let i=0;i<48;i++){
   const d=max(0,u*96-i),x=405+(i%2?1:-1)*(22+d*(.18+i%7*.13)),y=82+i%14+.019*d*d;
   if(y<155)px(x,y,2+i%4,1+i%3,i%6?ink:fire)
  }
  if(u<.6)glow(405,89,68,'#ffb542',sin(u/.6*PI))
 }
 const buildings=[['home',30,101],['clinic',131,114],['shop',238,105],['gallery',333,95],['blue',435,110],['cafe',548,118],['noodle',655,102],['home',752,106]];
 function street(){
  const rnd=prng(71);
  function place(id,x,y,w){
   const b=CidadeArte.sprites[id];
   if(b){const h=R(w*b.height/b.width);ctx.drawImage(b,R(x-w/2),y-h,w,h)}
   else if(id!=='pink'){
    // Silhuetas de emergência caso o navegador esteja sem acesso aos atlas.
    const h=51+x%34;
    px(x-w/2,y-h,w-2,h,'#41213b');px(x-w/2,y-h,w-2,2,'#b44f49');
    px(x-12,y-h-9,18,9,'#43203b');px(x-8,y-h-20,1,14,ink);
    for(let a=4;a<w-8;a+=10)for(let j=6;j<h-6;j+=9)px(x-w/2+a,y-h+j,6,5,(a+j+x)%7?'#582840':'#fd8155')
   }
  }
  px(0,151,800,41,'#602841');
  for(const [id,x,w] of buildings)place(id,x,177,w);
  for(const x of [73,182,257,374,483,592,697])place('pink',x,181,58);
  ctx.globalCompositeOperation='source-atop';px(0,0,800,180,'#701c375e');ctx.globalCompositeOperation='source-over';
  for(let i=0;i<77;i++){
   const x=rnd()*800,y=R(131+rnd()*39);
   if(x>492&&x<603)continue;
   px(x,y,4,6,ink);px(x,y+4,3,2,i%4?'#dd4940':'#ffc962')
  }
  for(const x of [198,325,417,612]){
   poly(ink,x-21,174,x-6,145,x+3,156,x+15,142,x+29,177);
   line(x-18,173,x+13,150,3,'#a54d50');line(x+10,147,x+23,169,1,'#fc814b')
  }
  px(0,175,800,40,ink);px(0,176,800,16,'#41233d');px(0,191,800,2,'#96505a');
  for(let x=0;x<800;x+=28){px(x,185,16,1,'#d08b72');px(x,198,25,5,'#452542');px(x+11,204,24,5,'#412747')}
  for(let i=0;i<284;i++){const x=rnd()*800,y=rnd()*5+174;px(x,y,1+rnd()*6,1+rnd()*3,i%4?ink:'#a55953')}
  for(let j=0;j<8;j++){
   const x=53+j*106,y=j===3?157:112,X=x+(j===3?48:3);
   line(x,180,X,y,3,ink);px(X-8,y,17,2,ink);
   if(j===7)break;
   for(let k=0;k<2;k++){
    ctx.beginPath();ctx.moveTo(X,y+k*5);ctx.quadraticCurveTo(X+48,146+k*13,x+(j===2?154:109),j===2?157+k*5:112+k*5);ctx.strokeStyle=ink;ctx.lineWidth=1;ctx.stroke()
   }
  }
  const g=ctx.createLinearGradient(0,212,0,286);g.addColorStop(0,'#a43e54');g.addColorStop(1,'#291c3e');px(0,212,800,74,g);
  for(let i=0;i<780;i++)px(rnd()*800,rnd()*74+212,rnd()*18+1,1,i%3?'#41234070':'#ffa95e55')
 }
 function cloud(i){
  return sprite('humo'+i,61,51,()=>{
   const rnd=prng(i+42);
   for(let j=0;j<14;j++){
    const x=R(14+rnd()*33),y=R(9+rnd()*23),r=R(6+rnd()*7);
    disk(x,y+3,r,'#913847');disk(x,y,r,['#48203a','#592443','#6f2e49'][i])
   }
  })
 }
 function smoke(x,y,t,scale){
  for(let i=6;i>=0;i--){
   const u=((i/7+t/198+x*.017)%1),w=R((23+58*u)*scale);
   ctx.globalAlpha=.95*(1-u*u*u);
   ctx.drawImage(cloud(i%3),R(x-w/2+(u*u*62+6*sin(u*6+x))*scale),R(y-w*.5-u*106*scale),w,R(w*.82))
  }
  ctx.globalAlpha=1
 }
 function heli(x,y,t){
  const d=sin(t*.035)*43;
  ctx.save();ctx.translate(R(x),R(y));
  poly('#ffe19927',3,6,10,6,77+d,151,4+d,151);
  poly(ink,-32,-9,-5,-5,7,-7,17,-1,18,3,11,7,-5,7,-11,2,-27,-5,-32,-4);
  poly('#ffc976',5,-5,10,-4,15,0,6,0);
  px(-29,-14,2,13,ink);px(-3,-10,2,5,ink);px(-7,6,1,4,ink);px(8,6,1,4,ink);px(-13,10,26,1,ink);
  const r=R(6+22*Math.abs(cos(t*.75)));px(-3-r,-11,2*r,1,ink);
  glow(10,5,10,sun,.75);px(9,5,3,2,'#ffffff');if((t%32)<10)px(-30,-13,3,2,'#fff3df');
  ctx.restore()
 }
 function van(x,t){
  ctx.save();ctx.translate(R(x),188);
  px(-17,-14,30,14,ink);px(-16,-13,23,12,'#fbe8cd');px(6,-10,6,9,'#ebc6ac');
  px(7,-9,5,5,'#423452');px(14,-5,4,5,ink);px(-16,-5,30,2,'#d02c45');
  px(-11,-12,2,6,red);px(-13,-10,6,2,red);px(-4,-12,7,5,'#605067');
  for(const u of [-10,9]){disk(u,0,3,ink);px(u-1,-1,2,2,'#ad8096')}
  const c=(t%20<10)?'#ff2345':'#40baff';px(1,-15,6,2,c);glow(5,-15,RM?8:22,c,.9);px(15,-5,3,2,sun);glow(18,-4,14,sun,.65);
  ctx.restore()
 }
 const deck=x=>R(242-31*sin(PI*(x-81)/640));
 function bridge(front){
  for(let x=0;x<800;x++){
   const y=deck(x);
   if(!front){
    if(x%142<24){px(x,y,1,82,ink);if(x%142<5)px(x,y+16,1,65,'#793449')}
    px(x,y,1,19,ink);px(x,y,1,8,x%15?'#ae5650':'#7c3442');px(x,y+10,1,5,'#62273c');
    if(x%21<3)px(x,y-12,1,13,'#61243d');px(x,y-11,1,2,'#9e4347')
   }else{
    if(x%24<4){px(x,y-8,1,18,ink);px(x,y-8,1,14,red)}
    px(x,y-5,1,5,ink);px(x,y-5,1,3,red);px(x,y-5,1,1,'#ff9a5e');px(x,y+6,1,2,'#dd603a');
    if(x%142===12){
     px(x-4,y-29,9,38,ink);px(x-3,y-28,3,32,'#913242');px(x-6,y-32,13,12,ink);px(x-4,y-31,9,8,'#ff893d');
     px(x-3,y-30,6,6,sun);px(x-8,y-34,17,3,ink);px(x-4,y-36,9,2,ink);glow(x,y-27,19,fire,.56)
    }
   }
  }
 }
 function scene(t,w,h,after){
  const z=max(h/286,w/480),view=w/z,center=RM?402:after?275+smooth(t/368)*247:358+smooth(t/134)*63;
  const L=R(center-view*.5),H=h/z,clock=RM?t*.28:t;
  ctx.save();ctx.scale(z,z);ctx.translate(0,min(0,R((H-270)*.45)));
  ctx.drawImage(sprite('sombra-ceu',800,286,sky),-R(138+(L-138)*.28),0);
  ctx.translate(-L,0);
  for(const x of [194,285,471,638])smoke(x,121,clock,1.3);
  collapse(t,after);heli(134+(t*.98)%610,44+6*sin(clock*.046),clock);
  ctx.drawImage(sprite('sombra-rua'+!!CidadeArte.sprites.cafe+!!CidadeArte.sprites.pink+!!CidadeArte.sprites.gallery,800,286,street),0,0);
  for(const x of [199,325,418,612]){
   if(x<L-110||x>L+view+60)continue;
   if(x!==418||after||t>72)smoke(x,160,clock,x===418?1.12:.76);
   for(let i=-1;i<2;i++)LUZ.flame(x+12*i,174-i*2,i===0?1.28:.72,false);
   glow(x,165,51,fire,.55+.09*sin(clock*.18+x));
   for(let i=0;i<30;i++){
    const j=(i*13+clock*.46)%74;px(x+sin(i*31)*14+sin(j)*6,212+j,4+(i%8),1,i%4?'#ff725594':'#ffc06c')
   }
  }
  van(96+1.28*t%643,clock);if(after)van(311+(1.28*t+20)%643-134,clock+5);
  ctx.drawImage(sprite('ponte-fundo',800,286,()=>bridge(false)),0,0);
  ctx.save();ctx.scale(-1,1);
  for(let i=0;i<17;i++){
   const x=R(806-((i*177+(.6+i%4*.16)*t)%832));
   if(x<L-20||x>L+view+20)continue;
   const im=charFrame(Moradores.key(i+11),'s','walk',((t+i*3)>>3)&3,'');
   const size=29+i%5;
   ctx.drawImage(im,-x-(size>>1),deck(x)-size+2+i%3,size,size)
  }
  ctx.restore();
  ctx.drawImage(sprite('ponte-frente',800,286,()=>bridge(true)),0,0);
  for(let i=0;i<(RM?6:55);i++){
   const x=L+(i*149+clock*.47)%view,y=(1000+i*73-clock*.5)%265;
   px(x,y,i%4?1:3,1,i%4?'#ffc67d':'#fa6943')
  }
  ctx.restore();vign(w,h,.47,'24,7,32')
 }
 // Contracampo do café. O vidro e a mesa ficam em planos separados do incêndio.
 function interior(){
  const wood='#382039',shadow='#190f25',rim='#dc6352',warm='#ffad66';
  for(let x=0;x<480;x+=91){
   px(x,0,4,186,shadow);px(x+3,0,1,185,rim)
  }
  px(0,0,480,13,shadow);px(0,13,480,4,wood);px(0,17,480,1,rim);
  for(let x=8;x<484;x+=46){
   px(x,4,2,12,'#673147');px(x,11,46,2,'#733747')
  }
  // A vitrine foi atingida. Ainda há poeira no ar.
  for(const a of [[313,57,324,19],[313,57,278,49],[313,57,371,38],[313,57,320,82],[320,82,309,115],[313,57,288,72],[288,72,276,105],[313,57,326,50],[326,50,349,65]]){
   line(...a,1,'#ffe4af',.55)
  }
  for(let j=0;j<2;j++){
   const x=j?362:168,h=j?35:48;
   px(x-1,10,2,h,shadow);px(x-4,h+9,8,6,shadow);
   poly(shadow,x-9,h+13,x+9,h+13,x+21,h+27,x-21,h+27);
   px(x-19,h+27,39,2,'#b4454b');px(x-14,h+27,28,1,warm);px(x-4,h+28,8,2,'#ffca7b');
   glow(x,h+30,37,'#fd672a',.29)
  }
  px(0,152,480,118,'#1e1229');px(0,152,480,3,rim);
  px(0,156,480,4,wood);px(0,162,480,17,'#391c34');
  for(let x=0;x<480;x+=28)px(x,162,3,16,'#200e22');
  for(let x=-60;x<540;x+=73){
   const k=R((x-240)*.77);
   poly('#472035',x-k,180,x-k+15,180,x+64,270,x,270);
   line(x-k,180,x,270,1,'#82404a')
  }
  // Uma cadeira de frente e duas puxadas para os lados.
  function chair(x,y,d){
   ctx.save();ctx.translate(x,y);ctx.scale(d||1,1);
   const a=d?-29:-24,b=d?-6:24;
   for(const u of [a,b]){
    px(u-2,-40,6,80,shadow);px(u-2,-39,2,46,'#814153');px(u,-40,3,1,warm)
   }
   for(let u=a+5;u<b;u+=6){px(u,-30,3,31,shadow);px(u,-30,1,26,'#804157')}
   poly(shadow,a,-41,b,-41,b,-30,a,-30);px(a,-41,b-a,2,rim);
   px(a+2,-36,b-a-2,1,'#6b2f41');
   poly('#893444',a,0,b,-3,25,2,2,6);px(a,3,27-a,6,shadow);
   px(20,8,5,35,shadow);px(20,8,1,30,'#793449');ctx.restore()
  }
  chair(240,170,0);
  px(235,175,12,65,shadow);px(236,180,2,56,'#9e3b42');px(218,236,44,4,shadow);
  for(let y=-12;y<=12;y++){
   const dx=R(Math.sqrt(1-y*y/169)*65);
   px(240-dx,175+y,dx*2,10,shadow);px(240-dx,173+y,dx*2,2,y<-5?'#e06c4d':y%4?'#a54646':'#74334a')
  }
  px(204,167,52,1,'#ffb76b');px(222,170,41,1,'#ef7857');px(189,176,34,1,'#ed7556');
  for(const x of [226,259,245])px(x,181,12,1,'#ea7252');
  // O vaso e as três pequenas flores da mesa junto à janela.
  px(237,155,8,17,wood);px(236,161,10,10,shadow);px(237,163,2,6,'#b45850');px(236,155,10,1,warm);
  for(let i=-1;i<=1;i++){
   const x=240+i*10,y=i?140+i*2:132;
   line(240,155,x,y,1,ink);disk(x,y,4,red);disk(x-1,y-1,3,i?'#ffc3a0':'#ff8350');px(x,y-1,2,2,sun)
  }
  chair(188,203,1);chair(292,203,-1);
  // Folhagem em primeiro plano.
  for(let i=0;i<16;i++){
   const x=i%2?386:87,X=x+R(43*sin(i*7)),Y=74+i*9;
   poly(shadow,x,228,X-5,Y+26,X,Y,X+9,Y+22);
   line(x,228,X,Y+13,1,'#482239')
  }
  for(const x of [87,386]){
   poly(shadow,x-28,215,x+28,215,x+19,259,x-19,259);
   px(x-30,212,60,7,'#3d1e33');px(x-30,212,60,1,'#a94842')
  }
  px(0,256,480,14,shadow);px(0,255,480,1,'#683043')
 }
 function cafe(t,w,h){
  const z=max(w/480,h/270),dx=RM?0:R(6*smooth(t/160));
  ctx.save();ctx.translate(R(w/2),R(h/2));ctx.scale(z,z);ctx.translate(-240,-135);
  ctx.drawImage(sprite('sombra-ceu',800,286,sky),-105-dx,0);
  for(const x of [103,202,312,410]){
   smoke(x-dx,142,t+380,1.15);LUZ.flame(x-dx,145,1.7,false)
  }
  px(0,0,480,190,'#52233c44');px(0,149,480,6,'#4d1e32');
  for(const x of [129,268,367]){px(x,107,5,49,ink);px(x-3,96,11,13,ink);px(x-2,97,9,8,sun)}
  line(0,109,480,111,2,ink);line(0,129,480,131,2,ink);
  px(0,0,480,210,'#2c0a2426');
  const c=RM?0:R(3*sin(t*.04));
  ctx.drawImage(sprite('cafe-vazio',480,270,interior),0,0);
  glow(233,157,79,'#fe6134',.23+c*.027);
  if(!RM){
   const r=(t*3)%760-140;
   glow(r,141,57,'#f72d5b',.36);glow(r-32,148,66,'#5295ff',.33);
   for(let i=0;i<38;i++)px(104+(i*47+t*.12)%276,24+(i*61+t*.17)%186,1,1,'#ffd989b3')
  }
  ctx.restore();vign(w,h,.64,'24,7,32')
 }
 function bulletins(s){
  const notices=[];
  if(s.bairro?.power===31)notices.push('As sirenes voltaram a tempo. O último grupo já saiu do túnel.');
  if(s.casos?.channel==='school')notices.push('Aqui é a Chie. Recebemos o chamado do Meiryo. As equipes estão a caminho.');
  if(s.casos?.channel==='all')notices.push('Aqui é a Chie. O bairro recebeu o aviso. A ponte está livre para pedestres.');
  if(s.casos?.boat===4)notices.push('Daigo concluiu a travessia. Dezoito pessoas em segurança.');
  if(s.casos?.bus===4)notices.push('Para a família do Hibiki. Ele está a salvo na '+(s.casos.shelter==='inn'?'pensão.':'estação.'));
  if(s.casos?.pond===4)notices.push('A pressão voltou. Os aspersores estão funcionando no Meiryo.');
  if(s.bairro?.leg===4)notices.push('A irmã da Mio chegou ao abrigo. Estamos chamando as famílias.');
  if(!notices.length)notices.push('A rua da estação cedeu. Quem ainda estiver na margem norte deve seguir pela ponte.');
  return notices
 }
 function radio(s){return bulletins(s)[0]}
 async function shock(){
  if(!loaded())await skyline();
  cine((t,w,h)=>scene(t,w,h,false),{z:1,fade:6});
  await wait(30);sfx.rubble();if(!RM)shake(2,11);
  await wait(61);sfx.boom();if(!RM)shake(2,15);await wait(39)
 }
 async function panorama(sc){
  const hud=G.hud;sc.vista=true;G.hud=false;G.fade=0;
  if(!loaded())await skyline();
  cine((t,w,h)=>scene(t,w,h,true),{z:1,fade:19});
  A.loop('siren');sfx.heli();await wait(82);sfx.static();await narr('Rádio de emergência. '+radio(shibuya()));
  if(CINE.t<209)await wait(209-CINE.t);
  sfx.heli();await wait(88);
  if(shibuya().bilhete){
   cine(cafe,{z:1,fade:14});await wait(42);
   await narr(shibuya().bilhete.plano==='mesa'?'A mesa da janela. Três lugares vazios.':'A mesa dos três ficou vazia.')
  }
  await wait(56);await cineEnd(18);sc.vista=false;G.hud=hud
 }
 return {prepare,shock,panorama,radio,bulletins}
})();
