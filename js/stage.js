// Arte dos chefes e direção de cena. Coordenadas em pixels lógicos.
// Os efeitos leem os estados de combate, sem gerar eventos ou consumir o RNG.
const STAGE=(()=>{
 const ink='#200f23',dark='#482039',rust='#933f29',bronze='#b55d26',
  gold='#f2a632',sun='#ffda68',white='#fff5cc',violet='#b076ff',ice='#6cecff',acid='#70ffad';
 const dot=(g,x,y,c,w=1,h=1)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
 function stroke(g,x,y,u,v,c,n=1){
  const m=Math.ceil(Math.max(Math.abs(x-u),Math.abs(y-v)))||1;
  for(let i=0;i<=m;i++)dot(g,x+(u-x)*i/m,y+(v-y)*i/m,c,n,n);
 }
 function poly(g,c,...p){
  let lo=Infinity,hi=-Infinity;
  for(let i=1;i<p.length;i+=2){lo=Math.min(lo,p[i]);hi=Math.max(hi,p[i])}
  for(let y=Math.floor(lo);y<=hi;y++){
   const ends=[];
   for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){
    const a=p[i+1],b=p[j+1];
    if((a>y)!==(b>y))ends.push(p[i]+(p[j]-p[i])*(y-a)/(b-a));
   }
   ends.sort((a,b)=>a-b);
   for(let i=1;i<ends.length;i+=2)dot(g,ends[i-1],y,c,Math.round(ends[i])-Math.round(ends[i-1])+1);
  }
 }
 function oval(g,x,y,r,h,c){
  for(let i=-h;i<=h;i++){
   const u=Math.round(r*Math.sqrt(1-(i/(h+.2))**2));dot(g,x-u,y+i,c,2*u+1);
  }
 }
 function mirror(g,x,fn){
  for(const d of [-1,1]){g.save();g.translate(x,0);g.scale(d,1);fn(d);g.restore()}
 }
 // Placas sobrepostas, com uma face clara e bisel na borda superior.
 function plate(g,x,y,r,h,c=gold,shade=rust){
  poly(g,ink,x-r-1,y,x,y-h*.3-1,x+r+1,y,x+r*.7,y+h*.65,x,y+h+2,x-r*.7,y+h*.65);
  poly(g,shade,x-r,y,x,y-h*.3,x+r,y,x+r*.65,y+h*.58,x,y+h,x-r*.65,y+h*.58);
  poly(g,c,x-r,y,x,y-h*.3,x+r,y,x,y+h*.46);
  stroke(g,x-r,y,x,y-h*.3,sun);
 }
 function wing(k){
  const [cv,g]=mkC(150,110),up=k*6;
  const A=[88,37-up],tip=[6,22-up],toes=[[7,77-up],[36,100-up*.45],[78,106-up*.25],[116,101],[144,87]];
  const p=(c,...a)=>poly(g,c,...a);
  for(let i=0;i<4;i++){
   const [x,y]=toes[i],[u,v]=toes[i+1],m=(x+u)/2,n=(y+v)/2-17;
   p(ink,...A,x,y,m,n,u,v);
   p('#83322b',...A,x+2,y-5,m,n-2,u-2,v-5);
   p('#b54922',...A,x+3,y-7,m,n-5);
   p('#e07328',...A,x+4,y-10,m-4,n-6);
   for(let j=1;j<5;j++)stroke(g,A[0],A[1],x+(m-x)*j/5,y-10+(n-y)*j/6,'#ffb64752');
  }
  p(ink,...tip,57,33-up,87,24-up,145,71,137,86,79,42-up,5,77-up);
  p(bronze,9,25-up,53,36-up,86,27-up,142,72,139,82,81,40-up,7,70-up);
  p(sun,9,25-up,54,35-up,86,27-up,140,70,85,33-up,54,40-up);
  for(const [x,y] of toes){
   stroke(g,...A,x,y,ink,4);stroke(g,...A,x,y,bronze,3);stroke(g,...A,x,y,sun);
  }
  for(let j=0;j<5;j++)plate(g,90+11*j,32-up+j*(9+up/5),8,11);
  p(ink,77,34-up,94,7-up*.35,96,33-up);
  p(white,81,32-up,93,10-up*.35,90,30-up);
  plate(g,86,31-up,10,12);
  return cv;
 }
 function crown(m){
  const [cv,g]=mkC(88,103),p=(c,...a)=>poly(g,c,...a),jaw=69+m*7;
  // O pivô dos olhos está em (44,44), na mesma linha da mira do sopro.
  mirror(g,44,()=>{
   p(ink,4,43,13,18,27,14,37,0,33,24,23,41,43,29,36,50,25,55,36,57,18,68,0,66);
   p(bronze,9,38,16,19,29,14,36,3,30,23,19,41);
   p(white,14,32,18,20,29,14,36,3,28,19);
   p(gold,11,49,40,33,31,48,20,56,34,58,17,64);
   p(sun,22,45,39,34,28,46);
   for(let j=0;j<3;j++)stroke(g,16+j*4,23-j*2,20+j*4,25-j*2,rust);
  });
  oval(g,44,48,25,25,ink);
  oval(g,44,47,23,24,bronze);
  poly(g,ink,23,54,65,54,59,jaw,44,jaw+6,29,jaw);
  poly(g,'#8e2641',28,60,60,60,56,jaw-2,44,jaw+1,32,jaw-2);
  oval(g,44,jaw-5,10,4,'#e65032');
  for(let j=0;j<7;j++){
   const x=30+j*4;
   p(white,x,jaw-1,x+2,jaw-6,x+4,jaw-1);
   p(white,x,61,x+2,67,x+4,61);
  }
  mirror(g,44,()=>{
   p(ink,2,40,24,31,19,48,8,49);
   p('#09b57a',6,43,21,38,17,46,10,46);
   p('#8affb9',7,43,19,40,14,45);
   dot(g,13,40,ink,2,7);dot(g,11,42,white,2);
   p(gold,1,34,28,24,21,35,5,42);
   stroke(g,3,35,26,25,white);
   p(rust,9,49,23,47,18,59,12,55);
   p(sun,10,50,24,46,18,52);
   p(ink,12,57,23,55,17,75);
   p(white,14,58,21,56,17,71);
   p(bronze,0,jaw+4,16,jaw-4,20,jaw-10,16,jaw+1,0,jaw+8);
   stroke(g,1,jaw+4,16,jaw-3,sun);
  });
  for(let i=0;i<4;i++)plate(g,44,35-i*7,6+i*2,11,i===3?sun:gold);
  p(ink,44,2,50,18,44,27,38,18);p(sun,44,5,48,18,44,24,40,18);
  p('#44f7ba',44,10,46,18,44,21,42,18);
  plate(g,44,50,12,12);oval(g,44,58,15,6,ink);oval(g,44,57,14,5,gold);
  for(const x of [36,52]){oval(g,x,56,4,2,rust);oval(g,x,57,3,1,ink)}
  stroke(g,40,53,48,53,white);
  return cv;
 }
 function dragon(d){
  d.wings=[0,1,2,3].map(wing);d.heads=[0,1,2,3].map(crown);
  const [cv,g]=mkC(124,92);oval(g,62,48,54,39,ink);oval(g,62,48,51,37,rust);
  mirror(g,62,()=>{
   for(let j=4;j>=0;j--){
    const x=j*8+5;
    poly(g,ink,x-8,46,x+14,2+j*2,x+14,44);
    poly(g,gold,x-5,45,x+13,7+j*2,x+10,43);
    for(let k=3;k>=0;k--)plate(g,x+4,51+k*8-j*4,10,12,k>1?bronze:gold);
   }
   for(let i=3;i>=0;i--)plate(g,22+i*8,13+i*5,13,16,sun,bronze);
  });
  for(let y=72;y>=21;y-=10)plate(g,62,y,18,12,sun,bronze);
  d.body=cv;
  for(const scale of [1,1.6,2.1]){
   const [c,a]=mkC(Math.ceil(36*scale),Math.ceil(32*scale));a.scale(scale,scale);
   oval(a,18,11,14,9,ink);
   for(let i=0;i<3;i++){
    const x=8+i*10,dy=i===1?2:0;
    poly(a,ink,x-4,11,x+5,13,x+4,23,x-3,29+dy);
    poly(a,white,x-2,14,x+4,16,x+2,23,x-2,27+dy);
    plate(a,x,9,6,9);
   }
   plate(a,18,3,10,9);d.claw[scale]=c;
  }
 }

 function shine(x,y,r,c,a=.55){
  ctx.save();ctx.globalCompositeOperation='lighter';glow(x,y,r,c,a);ctx.restore();
 }
 function arc(x,y,r,h,c,start=0,len=6.29,n=1){
  ctx.save();ctx.lineWidth=n;ctx.strokeStyle=c;ctx.beginPath();
  ctx.ellipse(x,y,r,h,0,start,start+len);ctx.stroke();ctx.restore();
 }
 function sigil(x,y,r,c,k=1){
  const a=G.t*.024;
  arc(x,y,r,r*.48,c,a,k*6.29);
  for(let i=0;i<6;i++){
   const u=a+i*1.047,v=u+2.094;
   stroke(ctx,x+Math.cos(u)*r,y+Math.sin(u)*r*.48,x+Math.cos(v)*r,y+Math.sin(v)*r*.48,c+'84');
   dot(ctx,x+Math.cos(u)*r,y+Math.sin(u)*r*.48,white,2,2);
  }
 }
 function sparks(x,y,r,c,t,n=20){
  for(let j=0;j<n;j++){
   const a=j*2.4+t*.018,k=((t+j*19)%51)/51;
   const X=x+Math.cos(a)*k*r,Y=y+Math.sin(a)*k*r*.7;
   stroke(ctx,X,Y,X+Math.cos(a)*k*5,Y+Math.sin(a)*k*4,j%3?c:white);
  }
 }
 function bolt(x,y,u,v,c,t){
  let X=x,Y=y;
  for(let i=1;i<=11;i++){
   const k=i/11,bend=Math.sin(k*Math.PI)*Math.sin(i*32+Math.floor(t*.35))*6;
   const U=x+(u-x)*k+bend,V=y+(v-y)*k+bend*.7;
   stroke(ctx,X-1,Y-1,U-1,V-1,c+'9a',3);stroke(ctx,X,Y,U,V,white);X=U;Y=V;
  }
 }
 function entrance(t,w,h){
  dragonInit();grad(w,h,'#200f28','#ec7641');const x=w/2,y=h*.39,k=Math.min(1,t/45);
  rift(x,y,w*.83,1,sun,gold,false,7);
  for(let j=0;j<6;j++)bolt(x,y,w*j/5,j%2?h:0,gold,t+j);
  speed(w,h,x,y,white,45,t,.18);
  ctx.save();ctx.translate(Math.round(x),Math.round(h*(.24+k*.22)));
  const s=Math.min(w/330,h/165)*(.12+1.04*k*k);ctx.scale(s,s);
  drawDragon({x:0,y:0,hx:0,hy:42,mouth:k,wing:t*.27});ctx.restore();
  sparks(x,y,w*.54,gold,t,37);vign(w,h,.4);
 }
 function eye(t,w,h){
  grad(w,h,'#160d1e','#692321');const x=w/2,y=h/2,k=clamp((t-17)/15,0,1);
  ctx.save();ctx.translate(Math.round(x),Math.round(y));
  for(let j=-3;j<=3;j++)for(let i=-4;i<=4;i++)plate(ctx,36*i+18*(j&1),j*19,21,24,j<0?bronze:rust,dark);
  const r=Math.floor(Math.min(w*.4,76));
  for(let i=-r;i<=r;i++){
   const a=i/r,v=Math.round((1-a*a)*(1+26*k)),Y=Math.round(i*.13);
   dot(ctx,i,Y-v-3,ink,1,2*v+6);
   if(v>1)dot(ctx,i,Y-v+1,Math.abs(i)<v*.19?ink:Math.abs(i)<v*.34?white:Math.abs(i)<v?'#18df90':'#125044',1,2*v-1);
   dot(ctx,i,Y-v-4,sun,1,2);
  }
  shine(0,0,62,'#38ff94',.36*k);if(k>.6)oval(ctx,-11,-10,6,3,white);
  ctx.restore();vign(w,h,.76);
 }
 function fall(t,w,h){
  dragonInit();const k=clamp(t/38,0,1),x=w/2,y=h*.52;
  grad(w,h,'#31192f','#ffb04a');ctx.drawImage(SCENERY.bake(ART.map(ENV.arena,'arena'),'arena'),0,0,w,h);
  ctx.save();ctx.translate(x,y-32*(1-k));const s=Math.min(w/345,h/160);ctx.scale(s,s);
  drawDragon({x:0,y:0,hx:0,hy:42,mouth:.8,wing:t*.12});ctx.restore();
  arc(x,h*.8,k*w*.7,k*h*.18,sun,0,6.29,2);shine(x,h*.75,80,gold,1-k);
  for(let j=0;j<27;j++){
   const a=j*2.4;dot(ctx,x+Math.cos(a)*w*k*.6,h*.77-Math.sin(k*3.14)*((j*13)%80),ink,3,3);
  }vign(w,h,.4);
 }
 function fire(t,w,h){
  dragonInit();grad(w,h,'#331220','#a7481e');const x=w/2,y=h*.36,k=clamp(t/26,0,1);
  ctx.save();ctx.translate(x,y);drawDragon({x:0,y:-43,hx:0,hy:0,mouth:k,wing:t*.08});ctx.restore();
  for(let j=0;j<23;j++){
   const u=(j-11)/11,a=x+u*k*w*.7;
   poly(ctx,j%3?'#ff9f23':'#e55420',x-4,y+26,a-13,h+6,a+10,h+6,x+4,y+26);
  }
  poly(ctx,white,x-3,y+25,x-w*.29*k,h,x+w*.29*k,h,x+3,y+25);
  shine(x,y+26,54,gold,k);sparks(x,y+31,w*.52,sun,t,45);vign(w,h,.34);
 }
 function phone(st){
  return (t,w,h)=>{
   grad(w,h,'#192541','#865962');
   for(let i=0;i<5;i++)dot(ctx,i*37,10,'#f8ba8050',29,46);
   shine(30,42,64,gold,.34);
   const k=ease(clamp(t/23,0,1)),buzz=st.buzz?Math.sin(t*2)*2:0;
   ctx.save();ctx.translate(Math.round(w/2+buzz),Math.round(h*.5+(1-k)*h));
   ctx.rotate((1-k)*-.31+buzz*.009);
   poly(ctx,'#212239',-65,95,-38,13,10,16,18,92);
   oval(ctx,-9,38,35,30,'#c47b64');
   for(let i=0;i<3;i++){oval(ctx,30,i*11-4,8,6,ink);oval(ctx,30,i*11-4,7,5,'#e8a57d')}
   dot(ctx,-34,-49,68,100,ink);dot(ctx,-32,-51,64,104,ink);
   dot(ctx,-32,-49,'#688099',64,98);dot(ctx,-31,-48,'#0f1120',62,98);
   dot(ctx,-7,-47,'#566284',14,2);
   if(t>25){
    for(let i=0;i<88;i++)dot(ctx,-29,-43+i,'hsl('+(218+i*.65)+',47%,'+(28+i*.23)+'%)',58);
    poly(ctx,'#483565',-29,24,-9,1,6,12,18,4,28,12,28,44,-29,44);
    text('06:20',0,-39,white,2,'c');text('AULA EM 40 MIN',0,-26,white,1,'c');
    const cards=[['3 CHAMADAS','PERDIDAS'],['VOCÊ VEM','HOJE, NÉ?']];
    cards.forEach(([a,b],i)=>{
     const life=t-48-i*40;if(life<0)return;
     const d=ease(clamp(life/12,0,1)),x=Math.round(-27+16*(1-d)),y=-15+27*i;
     ctx.globalAlpha=d;dot(ctx,x,y,'#f0ecff',54,24);dot(ctx,x,y,'#e87054',2,24);
     oval(ctx,x+8,y+5,3,3,'#bd4f56');text('HARU',x+14,y+3,ink,1,'l',null);
     text(a,x+5,y+10,ink,1,'l',null);text(b,x+5,y+17,ink,1,'l',null);ctx.globalAlpha=1;
    });
    shine(0,-7,65,'#7fcaff',.13);dot(ctx,-9,42,white,18,1);
   }
   const y=10+Math.sin(t*.078)*3;
   poly(ctx,'#804556',-42,43,-45,y,-36,y-17,-27,y-11,-29,34);
   oval(ctx,-36,y,7,17,'#e6a17e');oval(ctx,-34,y-9,4,6,'#ffccb0');
   ctx.restore();vign(w,h,.39);
  };
 }
 function sleeve(t,w,h){
  grad(w,h,'#67849c','#ffdeb1');const x=Math.round(w/2),y=Math.round(h*.52);
  for(let j=0;j<w;j+=17)dot(ctx,j,0,'#3543616b',3,h);
  shine(w*.17,h*.21,84,white,.66);
  const k=ease(clamp((t-7)/25,0,1)),pull=ease(clamp((t-32)/15,0,1));
  ctx.save();ctx.translate(x+Math.round((1-k)*2*Math.sin(t*.8)-pull*4),y);
  const p=(c,...a)=>poly(ctx,c,...a);
  // Punho de Hakkai e dobras que convergem no ponto em que Haru segura.
  p(ink,0,-h,68,-h,29,h,-34,h);
  p('#323553',5,-h,64,-h,26,h,-31,h);
  p('#596083',7,-h,22,-h,1,1,-15,61,-27,65);
  for(let j=0;j<4;j++)p('#20213b',0,5,43,10+j*12,31,12+j*12);
  stroke(ctx,34,-56,18,62,'#9ba0be',2);
  p(ink,-w,4,-34,-4,-23,31,-w,73);
  p('#424b6d',-w,8,-37,-1,-28,30,-w,68);
  p('#fff3d6',-46,0,-33,-3,-22,28,-37,32);
  ctx.translate(Math.round(-36*(1-k)),Math.round(11*(1-k)));
  p('#8b4951',-39,-2,-14,-15,10,-10,7,18,-31,28);
  p('#e79a7e',-39,0,-13,-13,8,-9,5,14,-30,26);
  for(let i=3;i>=0;i--){
   const X=10-i*2-k*(i+2),Y=-10+i*7+(1-k)*(i-2)*5;
   oval(ctx,X-8,Y,14,4,'#9b5254');oval(ctx,X-9,Y-1,14,3,'#ffc49b');
   dot(ctx,X,Y-2,'#ffe0be',4,2);
  }
  p('#a45152',-33,1,-16,-16,0,-20,5,-14,-18,5);
  p('#ffcca2',-34,-1,-16,-15,0,-19,3,-15,-17,3);
  stroke(ctx,-7,-15,-2,-17,white,2);
  ctx.restore();vign(w,h,.43);
 }

 function chimera(cv,key){
  const g=cv.getContext('2d'),w=cv.width,h=cv.height;
  g.save();g.globalCompositeOperation='source-atop';
  const data=g.getImageData(0,0,w,h),p=data.data;
  for(let i=0;i<p.length;i+=4){
   if(!p[i+3])continue;
   const x=i/4%w,y=Math.floor(i/4/w),v=(p[i]+p[i+1]+p[i+2])/3;
   const fac=.82+.18*Math.sin((x+Math.sin(y*.18)*4)*.17)+.04*Math.sin(x*1.3+y);
   if(key.startsWith('q_')){
    p[i]*=fac;p[i+1]*=fac*.86;p[i+2]=p[i+2]*fac+12;
   }else{
    p[i]=v*.79;p[i+1]=v*.89+4;p[i+2]=v*1.23+15;
   }
  }
  g.putImageData(data,0,0);
  if(key.startsWith('qw')){
   for(let i=0;i<17;i++){
    const x=8+i*9;
    for(let j=0;j<5;j++){
     const y=23+j*13+Math.round((x-60)**2*.005);
     poly(g,'#17152d90',x,y,x+8,y-2,x-3,y+23);
     stroke(g,x+6,y,x-3,y+20,'#ada6fa85');
    }
   }
  }else if(key.startsWith('qt')){
   for(let j=0;j<h;j+=5)for(let i=0;i<w;i+=7)stroke(g,i,j,i+3,j+2,'#89ffd585');
  }else{
   for(let i=0;i<5;i++){
    const x=53+i*12;
    poly(g,'#4a1722be',x,49,x+7,48,x+9,70,x+3,60,x,79);
   }
   for(let x=44;x<141;x+=15)plate(g,x,82,8,6,'#c57947','#66273a');
   if(key!=='q_dead_0'){
    const low=key==='q_stun_0'?8:0;
    g.translate(0,low);
    for(let i=0;i<13;i++){
     const a=1.46+i*.28;
     const x=136+Math.cos(a)*22,y=61+Math.sin(a)*20;
     poly(g,i%2?'#b14220':'#642330',x-7,y-6,x+7,y+4,x+Math.cos(a)*24,y+Math.sin(a)*28);
     stroke(g,x,y,x+Math.cos(a)*15,y+Math.sin(a)*17,gold);
    }
    poly(g,ink,125,52,161,53,168,60,143,64);
    poly(g,gold,121,46,149,53,157,58,135,54);
    poly(g,'#ff6940',145,56,157,59,152,61,147,60);
    dot(g,152,58,white,3,2);
    for(let i=0;i<4;i++)stroke(g,131,62+i*4,145,65+i*4,'#3b1829');
    for(let i=0;i<3;i++)plate(g,116-i*4,66+i*10,7,9,'#ac4b28',dark);
    g.globalCompositeOperation='source-over';
    poly(g,ink,128,49,110,26,142,48);poly(g,white,131,46,115,31,139,46);
    poly(g,ink,155,73,161,73,157,83);poly(g,white,156,74,160,74,157,81);
   }
  }
  g.restore();
 }
 function beast(q){
  if(q.dead)return;
  const t=q.t||0,x=q.x,y=q.y-(q.z||0),s=q.face<0?-1:1;
  ctx.save();ctx.translate(Math.round(x),Math.round(y));ctx.scale(s,1);
  if(q.st==='swipe'){
   if(t<32){
    // A pata acompanha o arco do golpe, da guarda até tocar o chão.
    const lift=clamp(t/15,0,1),down=ease(clamp((t-17)/10,0,1));
    ctx.save();ctx.translate(24,-28);ctx.rotate(1.28-lift*2.06+down*1.34);
    poly(ctx,ink,-5,-8,14,-10,33,-5,44,-9,51,-4,50,8,33,9,15,6,0,10);
    poly(ctx,'#71372d',-4,-6,11,-9,33,-3,44,-7,49,-3,48,6,32,7,15,4,0,8);
    poly(ctx,'#bb6441',0,-5,12,-8,31,-2,17,0,8,-2,0,3);
    for(let j=-1;j<=1;j++){
     const v=j*5,u=47-Math.abs(j)*2;
     poly(ctx,ink,u-5,v-4,u+7,v-2,u+12,v+5,u,v+2,u-5,v+2);
     poly(ctx,'#a35634',u-6,v-3,u+2,v-2,u+1,v+1,u-6,v+1);
     poly(ctx,white,u+2,v-2,u+6,v-1,u+10,v+4,u+2,v+1);
    }
    ctx.restore();
   }
   if(t<18)for(let i=0;i<3;i++)arc(43,-25,20+i*6,24+i*6,gold,-1.5,t/12);
   else if(t<31)for(let i=0;i<3;i++)arc(38,-25,39+i*5,29+i*4,i===1?white:'#ff773a',-1.6+(t-18)*.12,1.86,3);
  }
  if(q.st==='tail'){
   arc(-96,0,28,13,acid,0,6.29*Math.min(1,t/22));
   if(t>=19&&t<30)bolt(-72,-61,-96,0,acid,t);
  }
  if(q.st==='fire'){
   for(let j=0;j<3;j++)arc(71,-44,8+j*4,6+j*4,ice,t*.19+j*2,2.2);
   shine(71,-44,24,ice,Math.min(.8,t/30));
  }
  if(q.st==='gust'||q.st==='roar'){
   for(let j=0;j<4;j++){const r=(t*3+j*26)%106;arc(0,-34,r,r*.47,'#b7f8ffaa',t*.08+j,2.7,2)}
  }
  ctx.restore();
  if(q.st==='pounce'&&t<=38&&q.tx!=null)sigil(q.tx,q.ty,32,'#ff8351',Math.min(1,t/22));
 }
 function hero(a,x,y){
  if(a!==P||a.hidden)return;
  const t=G.t,sc=G.scene,awakening=G.name==='yard'&&(sc.crk||sc.col);
  if(a.passiva||awakening||a.eyesV&&G.name==='yard'){
   const k=a.passiva?clamp((t-(a.passStart??0))/40,0,1):1;
   const size=awakening?42:a.passiva?23:29;
   // A energia sobe em duas espirais abertas, deixando os pés visíveis.
   for(let i=0;i<2;i++){
    const u=((RM?0:t)+i*26)%52/52;
    arc(x,y-5-u*26,size*(.86-u*.38),6+u*4,'#b076ffab',u*6.28+i*3,2.6,2);
   }
   if(k<1)arc(x,y-8,k*68,k*32,'#eccaff',0,6.29,2);
   shine(x,y-20,size*1.33,violet,.43);
   for(let i=0;i<12;i++){
    const u=((t*1.7+i*37)%55)/55,dir=i%2?1:-1;
    const X=x+dir*(8+Math.sin(u*6+i)*6+u*8),Y=y-u*(size+29);
    poly(ctx,i%3?'#8a45f5a8':'#e1b6ffbf',X,Y,X-3,Y+9,X+dir*6,Y-9);
   }
   if(awakening||a.passiva&&k<1)for(const d of [-1,1])bolt(x,y-21,x+d*size,y-48,violet,t);
   if(!a.passiva&&!a.lie)for(const d of [-1,1]){
    const u=Math.sin(t*.06)*4;
    poly(ctx,'#56267bb8',x,y-22,x+d*33,y-41-u,x+d*19,y-19,x+d*21,y-9);
    for(let i=0;i<3;i++)stroke(ctx,x+d*9,y-18,x+d*(33-i*4),y-41-u+i*8,'#d695ff');
   }
  }
 }
 function alchemy(sc){
  const j=sc.J,x=j.x,y=j.y,t=j.t||0,c=j.phase==='B'?acid:violet;
  if(G.cut||/W$/.test(j.st))sigil(x,y,24+8*(j.big||0),c);
  if(sc.grabbing&&G.cut&&!j.armCut){
   const u=P.x,v=P.y-28-(P.z||0);
   stroke(ctx,x-2,y-25,u-2,v,'#1a172e',5);stroke(ctx,x,y-24,u,v,'#88728c',2);
   shine(u,v,17,violet,.46);
  }
  if(sc.suck||sc.rxCrack&&G.cut&&!sc.rxBroken){
   const X=sc.L.feed[0],Y=sc.L.core[1]+96;
   for(let i=0;i<14;i++){
    const k=((G.t+i*17)%79)/79,a=G.t*.07+i*2.4;
    const u=X+(x-X)*k+Math.cos(a)*48*(1-k),v=Y+(y-26-Y)*k+Math.sin(a)*22;
    oval(ctx,u,v,2,3,white);shine(u,v,10,acid);
    stroke(ctx,u,v,u+Math.sin(a)*6,v-6,ice);
   }
   shine(x,y-23,44,acid,.4);
  }
  if(sc.slash||sc.fin)for(let i=0;i<3;i++)arc(x,y-20,25+i*5,14+i*4,violet,G.t*.16+i*2,1.6,2);
  if(j.st==='sweepW'&&j.sa!=null)arc(x,y,60,40,acid,j.sa-1.4,2.8*t/28,2);
  if(j.armT>0&&j.sa!=null&&j.armPose==='sw')arc(x,y-9,60,40,acid,j.sa-1.4,2.8,3);
  if(j.st==='dash'||j.st==='charge'){
   for(let i=0;i<4;i++)stroke(ctx,x,y-i*8,x-j.dx*(26+i*6),y-i*8-j.dy*32,c);
  }
  if(j.st==='slamW'&&j.tx!=null)sigil(j.tx,j.ty,26,acid,t/40);
  if(j.st==='flaskW')sparks(x,y-40,16,acid,t,12);
  for(const f of sc.flasks){
   const k=f.t/f.T,X=f.sx+(f.tx-f.sx)*k,Y=f.sy+(f.ty-f.sy)*k-Math.sin(k*Math.PI)*40;
   shine(X,Y,13,acid);oval(ctx,X,Y,4,4,'#256861');arc(X,Y,4,4,white);dot(ctx,X-1,Y-7,white,3,4);
  }
  for(const p of sc.pools)for(let i=0;i<5;i++){
   const k=(G.t+i*13)%38;arc(p.x+Math.sin(i*11)*12,p.y-k*.44,1+k/22,1+k/22,'#a7ff8ba6');
  }
  for(const r of sc.rings)if(r.r>2)arc(r.x,r.y,r.r,r.r*.5,c,G.t*.1,3.6,2);
 }

 function aether(sc){
  const t=G.t,m=sc.m||sc.mk;
  if(G.cut&&sc.key){
   const light=sc.key==='a_alzaman'||sc.key==='a_ascent'?ice:gold;
   for(let i=0;i<38;i++){
    const x=cam.x+((i*57+t*.14)%VIEW.w),y=cam.y+VIEW.h-((i*31+t*.35)%VIEW.h);
    dot(ctx,x,y,light+'ac',i%6?1:3,1);
   }
   if(sc.key==='a_throne')for(const x of [136,344])sparks(x,156,21,sun,t,9);
   if(sc.key==='a_ascent'&&P&&!P.hidden)shine(P.x,P.y-9,46,ice,.33);
   if(sc.key==='a_dune'&&sc.ji?.aura){
    const {x,y}=sc.ji;
    shine(x,y-16,36,'#ff1023',.32);
    for(const side of [-1,1])for(let i=0;i<4;i++){
     const X=x+side*(10+i*3),Y=y-4-i*3,H=14+(i*13+Math.floor((RM?0:t)/3))%27;
     poly(ctx,'#12030e',X-3,Y,X+side*4,Y-H*.45,X+side*2,Y-H,X+side*7,Y-H*.52,X+3,Y);
     stroke(ctx,X,Y,X+side*4,Y-H*.45,'#ff0b26',2);
     stroke(ctx,X+side*4,Y-H*.45,X+side*2,Y-H,'#b50922');
    }
   }
  }
  if(G.name==='a3estein'&&sc.zeus&&!P.hidden){
   const x=P.x,y=P.y;
   sigil(x,y,26,sun);
   for(const d of [-1,1]){
    const r=t*.045+d;
    bolt(x+d*7,y-18,x+d*(16+Math.sin(r)*7),y-48+Math.cos(r)*8,ice,t+d*15);
   }
   if(P.guard)for(let j=0;j<3;j++)arc(x,y-19,21+j*2,24+j*2,ice,t*.07+j*2,1.85,2);
   if(sc.dis)shine(x,y-20,55,sun,.16+sc.dis.g*.005);
  }
  if(sc.bolt&&m){
   for(let j=0;j<4;j++)bolt(P.x,P.y-20+j,m.x,m.y-20,j%2?gold:ice,t+j*23);
   sparks(m.x,m.y-18,69,sun,t,36);
  }
  if(sc.hilt)shine(P.x,P.y,52,sun,.4);
  if(!m||m.hidden||m.x==null)return;
  const x=m.x,y=m.y-(m.z||0);
  if(m.st==='broken')sparks(x,y-22,23,sun,t,10);
  if(m.st==='orbs'||m.st==='roar'||m.st==='spikes'||m.st==='quake'){
   const c=m.st==='spikes'?violet:gold;
   for(let i=0;i<5;i++){
    const u=t*.08+i*1.257;
    const X=x+Math.cos(u)*28,Y=y-20+Math.sin(u)*20;
    oval(ctx,X,Y,4,4,ink);arc(X,Y,4,4,c);shine(X,Y,13,c);
   }
  }
  if(m.st==='flurry'||m.st==='claws'||m.st==='knee'){
   const a=Math.atan2(m.ay||0,m.ax||1);
   for(let i=0;i<3;i++)arc(x,y-19,13+i*4,12+i*3,i===1?white:gold,a-.84,1.65);
  }
  if(m.st==='quake'&&m.qr)for(let i=0;i<12;i++){
   const a=i*.524;stroke(ctx,x+Math.cos(a)*m.qr,y+Math.sin(a)*m.qr*.5,x+Math.cos(a)*(m.qr+9),y+Math.sin(a)*(m.qr+9)*.5,sun,2);
  }
 }
 function shot(s){
  const c=s.claw?gold:violet;
  for(let i=1;i<6;i++)dot(ctx,s.x-s.vx*i*.9,s.y-s.vy*i*.9,i<3?white:c+'9a',6-i,6-i);
  shine(s.x,s.y,16,c);
 }
 function framing(){
  if(!G.cut||G.menu||!G.scene)return;
  const ae=G.name.startsWith('a3'),rx=G.name==='c2reactor',aw=G.name==='yard'&&(G.scene.echo||G.scene.crk||G.scene.col);
  if(!ae&&!rx&&!aw)return;
  ctx.save();viewBegin();
  const w=VIEW.w,h=VIEW.h,c=aw?violet:rx?acid:/a3(estein|zaman|isle|ascent)/.test(G.name)?ice:sun;
  const band=Math.floor(h*.04);
  for(const y of [0,h-band])dot(ctx,0,y,'#0d0916e6',w,band);
  if(aw&&G.scene.crk>.38&&!G.scene.col&&!CINE){
   const k=clamp((G.scene.crk-.38)/.56,0,1),x=Math.round((ease(Math.min(1,k*2))-1)*96);
   ctx.save();ctx.translate(x,band);
   ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(92,0);ctx.lineTo(68,29);ctx.lineTo(0,29);ctx.clip();
   ctx.drawImage(eyeCU('vio',ease(k)),-3,-6);
   shine(39,15,18,violet,k*.65);stroke(ctx,0,28,70,28,violet,1);stroke(ctx,67,28,90,0,white,2);
   ctx.restore();
  }
  const who=dlg.who;
  if(dlg.on&&who&&SPEC[who]&&!dlg.ch&&!CINE){
   const s=Math.min(74,Math.floor(w*.23),Math.floor(h*.36));
   const left=/^(hakkai|estein|haru|jinichi|lucios)/.test(who);
   const k=ease(clamp((G.t-dlg.shotAt)/12,0,1));
   const x=left?0:w-s,y=band+5;
   ctx.translate(Math.round(x+(left?-1:1)*(1-k)*s),y);
   if(!left){ctx.translate(s,0);ctx.scale(-1,1)}
   poly(ctx,'#110e22db',0,0,s+17,0,s-3,s,0,s);
   stroke(ctx,s+17,0,s-3,s,c,2);stroke(ctx,0,s,s-3,s,c);
   shine(s/2,s*.5,s*.63,c,.26);
   const im=bustFrame(speakerId(who),dlg.shotEx,portraitV(who),s);
   ctx.drawImage(im,0,Math.round(Math.sin(G.t*.048)),s,s);
  }
  ctx.restore();
 }
 function scales(path,r1,r2){
  let len=0;
  for(let i=1;i<path.length;i++)len+=Math.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]);
  const a=path[0],b=path[path.length-1],n=Math.max(1,Math.ceil(len/8));
  const neck=path.length>3;
  for(let i=0;i<=n;i++){
   const k=i/n,r=Math.round(r1+(r2-r1)*k+(neck?6:1)*(1-k));
   const side=Math.sin(k*Math.PI)*(neck?Math.min(16,len*.16):5);
   const x=a[0]+(b[0]-a[0])*k-side,y=a[1]+(b[1]-a[1])*k;
   ctx.save();ctx.translate(Math.round(x),Math.round(y));
   ctx.rotate(Math.atan2(b[1]-a[1],b[0]-a[0])-Math.PI/2);
   oval(ctx,0,0,r+1,10,ink);oval(ctx,0,0,r,9,rust);
   for(const d of [-1,1]){
    poly(ctx,ink,d*r,3,d*(r+6),-9,d*r*.6,-3);
    poly(ctx,gold,d*r,0,d*(r+4),-7,d*r*.6,-3);
   }
   plate(ctx,0,-5,r-1,12,i%3?gold:sun,bronze);
   ctx.restore();
  }
 }
 // Cartografia de Magnólia e Askaddin. O traçado cresce no tempo da narração.
 function atlas(x,y,w,h,t){
  const pen='#754939',a=x+.21*w,b=y+.68*h,u=x+.76*w,v=y+.32*h;
  ctx.save();ctx.beginPath();ctx.rect(x+6,y+6,w-12,h-12);ctx.clip();
  for(let i=0;i<7;i++){
   const X=x+w*(.13+i*.065),Y=y+h*(.31+.05*Math.sin(i*2));
   poly(ctx,'#ad8965',X-7,Y,X+1,Y-9,X+8,Y);
   poly(ctx,'#e8d1a0',X-5,Y,X+1,Y-8,X,Y-1);
   stroke(ctx,X-7,Y,X+1,Y-9,pen);
  }
  for(let i=0;i<6;i++)arc(x+w*(.53+.067*i),y+h*(.73+.06*Math.sin(i*2)),9,4,'#ad8965',3.3,2.3);
  for(let j=-1;j<=1;j++){
   const X=a+j*7,Y=b-11+4*Math.abs(j);
   dot(ctx,X-3,Y,pen,7,b-Y);dot(ctx,X-2,Y,'#e7a84a',4,b-Y);
   poly(ctx,pen,X-5,Y,X,Y-7,X+5,Y);poly(ctx,'#f2c74c',X-3,Y-1,X,Y-6,X+2,Y-1);
   dot(ctx,X-1,Y+2,'#433348',2,4);
  }
  stroke(ctx,a-12,b,a+12,b,'#459090',2);
  poly(ctx,'#332442',u-16,v-2,u+16,v-2,u+10,v+4,u,v+8,u-11,v+4);
  for(let j=-2;j<=2;j++){
   const X=u+j*5,Y=v-15+Math.abs(j)*4;
   dot(ctx,X-2,Y,'#392f51',5,v-Y);
   stroke(ctx,X-2,Y,X-2,v-2,'#68648b');
   poly(ctx,'#30213d',X-3,Y,X,Y-5,X+3,Y);dot(ctx,X,Y+1,ice,1,3);
   if(j%2)dot(ctx,X,v+5,'#38a2aa',2,4+Math.floor(Math.sin(t*.12)*2));
  }
  const k=clamp(t/300,0,1);
  let X=a,Y=b;
  for(let i=0;i<=Math.floor(k*90);i++){
   const f=i/90;X=a+(u-a)*f;Y=b+(v-b)*f-Math.sin(f*12.566)*h*.048;
   if(i%6<3)dot(ctx,X,Y,'#953736',2,2);
  }
  arc(X,Y,5+Math.sin(t*.12),5+Math.sin(t*.12),'#883133');
  oval(ctx,X,Y,3,3,'#542448');oval(ctx,X,Y,1,1,white);
  ctx.restore();
  ctx.save();ctx.textAlign='center';ctx.font='7px "Press Start 2P",monospace';ctx.fillStyle='#492735';
  ctx.fillText('MAGNÓLIA',a,Math.min(y+h-7,b+12),Math.min(58,w*.36));
  ctx.fillText('ASKADDIN',u,v+20,Math.min(58,w*.39));ctx.restore();
 }
 function island(x,y,w,h,t){
  ctx.save();
  for(const [fx,fy] of [[.42,.65],[.58,.74],[.74,.65]]){
   const X=x+w*fx,Y=y+h*fy,l=13+Math.sin(t*.13+fx*21)*3;
   shine(X,Y,26,ice,.5);
   poly(ctx,'#6ae4ff77',X-5,Y,X+5,Y,X+2,Y+l,X,Y+l*1.6,X-3,Y+l);
   poly(ctx,'#eaffff',X-2,Y,X+2,Y,X,Y+l);
   for(let i=0;i<6;i++)dot(ctx,X+Math.sin(i*32)*4,Y+(i*11+t*.75)%31,ice,1,2);
  }
  // Bancos de nuvens em dois planos, à frente dos propulsores.
  for(let j=0;j<2;j++)for(let i=0;i<5;i++){
   const X=((i*113+t*(.13+j*.17)+j*53)%(VIEW.w+100))-50;
   const Y=VIEW.h*(.84+j*.12)+Math.sin(i*17+t*.012)*5;
   for(let r=0;r<4;r++){
    const p=X+r*10,q=Y+Math.cos(r*2+i)*4;
    oval(ctx,p,q,15,6,j?'#8a77af72':'#d7cafa40');
    arc(p,q,15,6,'#ffeaff77',3.45,1.6);
   }
  }
  ctx.restore();
 }
 return {atlas,island,scales,dragon,eye,entrance,fire,fall,sleeve,phone,chimera,beast,hero,alchemy,aether,framing,shot,bolt,arc,shine,sparks};
})();
