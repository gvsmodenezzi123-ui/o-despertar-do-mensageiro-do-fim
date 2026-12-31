/* O mesmo telhado antes do choque, no impacto e à entrada do ginásio. */
const Queda=(()=>{
 const {line,ring,px}=LUZ,{sin,cos,round:R,floor:F}=Math;
 const k=(v,t,n)=>clamp((v-t)/n,0,1);
 const cache=new Map();
 function layer(id,w,h,draw){
  if(!cache.has(id)){
   const [c]=mkC(w,h);inner(c,draw,0);cache.set(id,c)
  }
  return cache.get(id)
 }
 function disc(x,y,r,f,c){
  ctx.fillStyle=c;
  for(let j=-Math.ceil(r*f);j<=r*f;j++){
   const a=R(Math.sqrt(Math.max(0,r*r-j*j/(f*f))));
   ctx.fillRect(R(x)-a,R(y)+j,2*a,1)
  }
 }
 // Três camadas de nuvens iluminadas por baixo.
 function cloud(i){
  return layer('cloud'+i,320,94,()=>{
   const rng=prng(140+i),colors=[['#ffac70','#b55b59','#713953','#56334e'],['#bd6259','#79344a','#48263e','#38263e'],['#7e4152','#4b2b45','#281c35','#241d33']][i];
   for(let a=0;a<48;a++){
    const x=rng()*320,y=24+rng()*37,r=8+rng()*35;
    for(const xx of [x,x+(x<160?320:-320)])for(let j=0;j<4;j++)disc(xx,y-j*2,r,.54,colors[j])
   }
  })
 }
 function sky(t,w,h,opening){
  const x=F(w/2),y=F(h*.36),m=RM?.16:1;
  grad(w,h,'#291733','#ff9651');glow(x,y+14,118,'#ff9231',.66);
  for(let i=0;i<3;i++){
   const off=R((t*(.2+i*.14)*m+i*59)%320);
   for(let u=-off;u<w;u+=320)ctx.drawImage(cloud(i),u,y-43-i*20-R(opening*21))
  }
  if(!opening)return;
  const span=R(w*.47*opening),power=opening*opening;
  glow(x,y,Math.max(1,span), '#ff7722',power*.8);
  for(let i=-span;i<span;i++){
   const a=Math.max(0,1-i*i/span/span),v=R(y+sin(i*.12)*1.6+sin(i*.63)+sin(i*.047)*4),r=R(power*a*(10+sin(i*.18+t*.2)*2));
   px(x+i,v-r-3,1,7+r*2,'#fa772dbb');px(x+i,v-r-1,1,3+2*r,'#fff5ae');
   if(r>1)px(x+i,v-r+1,1,2*r-1,'#1a0d27')
  }
  for(let j=0;j<6;j++){
   const a=t+17*j;
   if((a%42)<16)STAGE.bolt(x+sin(j*42)*span*.81,y,w*j*.2,j%2?h:-10,'#ffb22e',a)
  }
  for(let j=0;j<44;j++){
   const p=(t+j*17)%60/60;
   px(x+cos(j*9)*span*p,y+sin(j*81)*p*(10+j%32),1+j%2,1,'#fff3bb')
  }
 }
 function school(broken){
  return layer('campus'+broken,520,110,()=>{
   const rng=prng(40);
   for(let j=0;j<54;j++){
    const x=rng()*520,y=rng()*42+30;
    px(x,y,11,86,'#48263f');px(x+4,y-6,1,11,'#43253e');
    for(let i=0;i<6;i++)px(x+2+i%2*5,y+2+F(i/2)*6,3,2,'#da7455')
   }
   for(const side of [-1,1]){
    const x=side<0?0:331;
    px(x,27,189,83,'#663c49');px(x,26,189,2,'#dc8861');px(x,28,189,3,'#39233a');
    for(let j=0;j<3;j++)for(let i=0;i<13;i++){
     const u=x+i*15,v=34+23*j;
     px(u,v,14,16,'#321f38');px(u+1,v+1,12,12,'#935050');px(u+1,v+1,12,5,'#502e46');
     px(u+7,v,1,13,'#38223b');px(u,v+14,14,1,'#ed9d6a');px(u+13,v-4,1,21,'#ce7c60')
    }
   }
   px(173,43,174,67,'#74414a');
   for(let i=-85;i<=85;i++){
    const x=i+260,y=F(16+i*i*.0037);
    if(broken&&Math.abs(i)<49+rng()*12){
     const v=F(48+rng()*14);
     px(x,43,1,30,'#1b1023');px(x,v,1,67,'#44283a');px(x,v,1,2,'#ffab5b');
     if(i%7===0)line(x,v,x+i*.21,v-rng()*23,1,'#251a2d');
     continue
    }
    px(x,y,1,48-y,'#96534c');px(x,y,1,5,'#3c2231');px(x,y,1,1,'#efaa75');px(x,y+6,1,1,'#d48356');
    if(i%5===0)px(x,y+8,1,40-y,'#7a4346')
   }
   for(let i=0;i<14;i++){
    const x=177+i*12;px(x,55,11,19,'#3d253c');px(x+1,56,9,13,'#ea9158');px(x+1,56,9,9,'#754052');px(x+5,56,1,13,'#38253d');
    px(x-1,47,2,58,'#512b3d');px(x-1,47,1,58,'#b86a52')
   }
   if(!broken){
    disc(260,33,9,1,'#442439');disc(260,33,7,1,'#ffdf9e');line(260,33,260,38,1,'#2e1b2b');line(260,33,256,34,1,'#2e1b2b')
   }
   px(169,75,182,5,'#332038');px(169,75,182,1,'#df905d');px(225,81,70,29,'#251827');
   for(let i=0;i<6;i++){px(228+i*11,84,9,13,'#965344');px(228+i*11,84,9,7,'#3d273e')}
   for(let j=0;j<400;j++)px(rng()*520,54+rng()*56,1,1,'#fcc68752')
  })
 }
 function facade(t,w,h){
  const x=F(w/2),y=F(h*.54),d=t-48,down=k(t,0,48),heat=k(d,45,35);
  sky(t+115,w,h,.84);
  const sy=y-58,roof=school(d>=0);
  ctx.drawImage(roof,x-260,sy);
  ctx.save();ctx.translate(x,y-53-125*(1-down*down)+Math.min(15,Math.max(0,d)*1.8)-k(d,9,24)*23);
  const s=.42+.28*down;
  ctx.scale(s,s);drawDragon({x:0,y:0,hx:0,hy:42,mouth:k(d,26,27),wing:t*.15});ctx.restore();
  if(d>=0){
   // A frente de pressão corre do telhado para as janelas de cada ala.
   if(d<48&&!RM)for(let side of [-1,1]){
    const X=x+side*(d*4+9);
    for(let j=0;j<12;j++){
     const u=X+side*(j*4-21),v=sy+46+j*4;
     px(u,v,7,2,j%3?'#fdb56c':'#fffde5');px(u-side*9,v-2,4,1,'#ffe4a5');
     px(u+R(sin(j)*6),v+d%7,2,2,'#ffd488')
    }
    glow(X,sy+47,38,'#ff9955',(48-d)/80)
   }
   ctx.drawImage(roof,0,56,520,54,x-260,sy+56,520,54);
   const u=k(d,0,50);
   ring(x,y-3,2+u*w,.16,'#ffe7a2',1-u,0,6.29,2);
   for(let j=0;j<80;j++){
    const v=d-j%9;if(v<0)continue;
    const a=R(x+sin(23*j)*(v*(.8+j%5*.26)+25)),b=R(y-12+v*(.053*v-(1+j%16*.21))),r=1+j%4;
    px(a,b,r,r+1,j%3?'#311f32':'#bf6545');px(a,b,r,1,'#feb864')
   }
   for(let i=-4;i<=4;i++)LUZ.flame(x+i*13,y+i%2*4,(.4+sin(i*23)*.14)*k(d,0,14));
   if(d>26){
    const u=k(d,26,22);
    glow(x,y-12,u*42,'#ff8c28',.9);disc(x,y-12,u*4,1,'#fffaae')
   }
   if(heat){
    for(let j=38;j>=0;j--){
     const u=j/38,dy=u*heat*84,xx=x+sin(7*u+t*.27)*dy*.085,yy=y-12+dy;
     disc(xx,yy,(4+dy*.59)*(.86+sin(j*35+t*.5)*.19),.36,'#ed4915');
     disc(xx,yy,(3+dy*.44),.48,'#ffad22');disc(xx,yy,(2+dy*.23),.54,'#fffbd4')
    }
    for(let j=0;j<46;j++){
     const a=(j*37+t*2)%79*heat,side=j%2?1:-1;
     px(x+side*(.25+(j%8)*.079)*a+sin(t+j)*3,y-12+a,1,2+j%4,j%2?'#ffd04a':'#fff9bc')
    }
    for(let j=-8;j<=8;j++)LUZ.flame(x+j*17,y+40,Math.max(0,heat*1.7-Math.abs(j)*.12));
    glow(x,y,138,'#ffbe54',heat*.64)
   }
  }
  px(0,y+49,w,70,'#371f31');
  for(let j=0;j<9;j++){
   const sign=j%2?1:-1,u=x+sign*(j*7+t*(.7+j%3*.19)-14),v=y+54+j%4*3;
   const f=charFrame('ped'+j%5,'s','walk',((t+j)>>2)&3,'');
   ctx.save();ctx.translate(R(u),v);ctx.scale(sign*.43,.43);ctx.drawImage(f,-f.width/2,-FY);ctx.restore()
  }
  vign(w,h,.49)
 }
 function windows(sc){
  for(const x of [22,76,302,356]){
   px(x,10,40,34,'#80263e');px(x,22,40,21,'#d05436');px(x,29,40,14,'#ffa450');
   for(let i=0;i<5;i++)px(x+8*i,36-sin(i*6.7+x)*5,8,10,'#532d43');
   if(sc.chuva)LUZ.flame(x+19,47,.63);
   px(x,26,40,2,'#322038');px(x+19,10,2,34,'#322038')
  }
 }
 function glass(sc){
  const t=G.t-sc.chuva;
  for(let i=0;i<66;i++){
   const u=t-i%7;
   if(u<0)continue;
   const x=[42,96,322,376][i%4]+sin(i*17)*Math.min(u,47)*1.64,y=Math.min(110+i*2,22+u*(1.7+i%6*.4+u*.035));
   line(x,y,x+1+i%4,y-(i%3),1,i%2?'#ffe9bc':'#86c3d8',y>=110+i*2?.58:1)
  }
 }
 async function impact(sc){
  const z=VIEW.w<280?1:2;
  cine((t,w,h)=>{sky(t,w,h,k(t,16,62));ctx.drawImage(school(false),F(w/2)-260,F(h*.67));vign(w,h,.55)},{z});
  await wait(17);sfx.warn();await wait(13);sfx.crack();shake(2,24);await wait(38);sfx.rift();await wait(26);
  cine(STAGE.eye,{fade:4});await wait(20);sfx.roar();shake(3,22);await wait(31);
  if(shibuya().freeze||shibuya().river)await say('hakkai','— Era isso que passou na janela...','shock');
  cine(STAGE.entrance,{z,fade:2});sfx.roar();await wait(44);
  cine(facade,{z,fade:2});await wait(48);sfx.boom();sfx.rubble();shake(7,24,0,1);await wait(28);sfx.glass();await wait(18);sfx.fire();await wait(42);
  if(shibuya().openCity)await Rescaldo.shock();
  flash('#ffe1a3',RM?.13:.78);sfx.glass();sc.panGlass=false;camSnap(sc,P.x,P.y-40);await cineEnd(5);
  sc.chuva=G.t;sc.teacher.pose='reach';P.pose='guard';shake(4,23);
  for(const a of sc.cls)if(!a.hidden)a.pose='crouch';
  await wait(21);await say('teacher:PROF. MORI','— Pro corredor, junto à parede! Ren, pega a caixa da enfermaria!');
  P.pose=null;
  if(shibuya().openCity)return Retirada.begin(sc);
  for(const [i,a] of sc.cls.slice(0,3).entries()){
   a.pose=null;
   if(i===2){walkTo(a,311,235,2.2);continue}
   walkTo(a,237,a.y+10,2.4).then(()=>walkTo(a,224+i*12,288,2.6)).then(()=>a.hidden=true)
  }
  bark('st3','— Vou desligar a corrente da 2-B! Sai, Shin!',150);
  await walkTo(P,P.x,276,2.5);await walkTo(P,210,292,2.5);sfx.door();await fadeTo(1,9);go('corridor',{})
 }
 function train(skip){
  G.practice={col:G.col,prog:G.prog,stats:G.stats,buff:G.buff};
  const prog=newProg();Object.assign(prog,{lv:2,xp:95,tut:true});
  start({name:skip?'corridor':'classroom',prog,arg:{ruptura:true}})
 }
 // O pátio já é a antecâmara do confronto. A câmera segue os dois na escada.
 async function threshold(sc){
  obj('');hint('');P.atkT=P.chg=0;const h=sc.partner,s=shibuya();
  sc.stairs=1;G.hud=false;
  await walkTo(P,470,174,1.5);P.face='u';
  if(h){await walkTo(h,451,174,Math.max(1.6,dist(h.x,h.y,451,174)/31));h.face='u'}
  await zoomTo(VIEW.w<300?1.45:1.86,461,121,22,.46,'32,12,7');
  sfx.heart();await wait(18);
  if(h){h.face='s';h.flip=false;h.pose='reach'}
  if(s.roof==='dream'){sfx.thud(.45);await wait(16);sfx.thud(.45)}
  bark('haru',s.roof==='dream'?'— Duas vezes. Eu ainda tô aqui, Shin.':s.saved.length===3?'— Contei de novo. Saíram os três.':'— Escuta. Tem alguma coisa respirando lá dentro.',144);
  sfx.rubble();shake(2,13,0,1);sc.stairs=2;await wait(42);
  P.face='s';P.flip=true;await wait(19);P.face='u';sfx.door();
  if(h){h.face='u';h.pose=null;walkTo(h,453,117,1.25)}
  await walkTo(P,470,113,1.45);await fadeTo(1,13)
 }
 function gate(sc){
  const t=G.t,X=464,k=sc.stairs===2?1:.26;
  ctx.save();ctx.globalCompositeOperation='lighter';
  glow(X,106,67,'#ff751f',k*(.55+.12*sin(t*.16)));
  glow(X,118,27,'#ffcd72',k*(.42+.19*sin(t*.13)));
  for(let j=0;j<26;j++){
   const v=(t+31*j)%66/66;
   px(X+sin(j*73+v*.66)*18,121-v*46,1,1+j%2,j%3?'#ff8f4f':'#ffea94')
  }
  ctx.restore()
 }
 return {threshold,gate,impact,windows,glass,train,facade,school,sky,disc}
})();
