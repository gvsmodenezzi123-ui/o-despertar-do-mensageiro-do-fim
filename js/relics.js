// Pixel art em coordenadas locais. As máscaras, bases e sólidos pertencem ao mapa.
const RELICS=(()=>{
 const ink='#241930',deep='#253153',lapis='#395082',blue='#5988ad',jade='#5eebe1',
  umber='#633738',clay='#ae6545',sand='#df9d60',sun='#ffda80',milk='#fff1bb';
 function brushes(g){
  function b(x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
  function l(x,y,u,v,c,r=1){
   const n=Math.max(1,Math.ceil(Math.max(Math.abs(x-u),Math.abs(y-v))));
   for(let i=0;i<=n;i++)b(x+(u-x)*i/n,y+(v-y)*i/n,r,r,c)
  }
  function p(c,...a){
   const ys=a.filter((_,i)=>i%2);
   for(let y=Math.floor(Math.min(...ys));y<=Math.max(...ys);y++){
    const row=[];
    for(let i=0,j=a.length-2;i<a.length;j=i,i+=2){
     const u=a[i+1],v=a[j+1];
     if((u>y)!==(v>y))row.push(Math.round(a[i]+(y-u)*(a[j]-a[i])/(v-u)))
    }
    row.sort((a,b)=>a-b);
    for(let i=0;i<row.length;i+=2)b(row[i],y,row[i+1]-row[i]+1,1,c);
   }
  }
  function gem(x,y,r,c=jade){
   p(ink,x,y-r-2,x+r+1,y,x,y+r+2,x-r-1,y);
   p(c,x,y-r,x+r-1,y,x,y+r,x-r+1,y);l(x-r+1,y,x,y-r,milk)
  }
  function trim(x,y,w){
   b(x,y,w,6,ink);b(x,y,w,1,sun);b(x,y+4,w,1,clay);
   for(let j=2;j<w-2;j+=5)b(x+j,y+1,2,3,j%2?jade:sand);
  }
  function base(x,y,w,h){
   b(x,y,w,h,ink);b(x+2,y+2,w-4,h-4,umber);b(x+3,y+2,w-8,h-6,clay);
   for(let i=3;i<w-10;i+=16){b(x+i,y+3,14,h-8,sand);b(x+i,y+3,1,h-8,sun)}
   trim(x,y,w);b(x-2,y+h-3,w+4,3,ink);b(x-1,y+h-3,w+2,1,sand)
  }
  return {b,l,p,gem,trim,base}
 }
 function gate(g,light){
  const {b,l,p,gem,trim}=brushes(g);
  // Rempart et grand portail oriental, seuil à x=810.
  b(815,0,85,560,deep);
  for(let y=0;y<560;y+=12)for(let x=815-(y%24?12:0);x<900;x+=24){
   const u=Math.max(815,x);b(u,y,x+23-u,11,lapis);b(u,y,x+23-u,1,blue);
   l(u+1,y+10,x+20,y+2,'#5495ac55')
  }
  for(const x of [814,883]){
   b(x,0,15,560,ink);b(x+2,0,11,560,clay);b(x+3,0,6,560,sand);b(x+3,0,2,560,sun);
   for(let y=22;y<560;y+=45){trim(x-1,y,17);gem(x+7,y+24,5)}
  }
  b(807,192,93,178,ink);b(811,195,89,170,umber);
  for(let j=0;j<10;j++){
   const Y=200+16*j;
   b(813,Y,87,15,j%2?'#97573d':'#a66343');b(815,Y,85,1,sand);
   for(let x=818;x<900;x+=20)b(x,Y+9,9,1,'#5727456b')
  }
  for(const x of [816,852,889]){b(x,200,5,160,ink);b(x+1,200,2,160,sand)}
  for(let y=218;y<=342;y+=31)for(let x=823;x<900;x+=20)gem(x,y,3,sun);
  for(const d of [-1,1]){
   g.save();g.translate(855,280);g.scale(d,1);
   for(let i=0;i<4;i++){
    const y=i*6-10;
    p(ink,0,y,42-i*4,y-16,32-i*4,y-3,0,y+9);
    p(sand,0,y+2,37-i*4,y-12,29-i*4,y-4,0,y+6);
    l(4,y+1,37-i*4,y-12,sun)
   }
   g.restore();
  }
  gem(855,280,17,sun);gem(855,280,12,lapis);gem(855,280,7);light(855,280,jade,40);
  for(const y of [191,357]){
   b(797,y-9,103,27,ink);b(800,y-6,100,18,lapis);trim(798,y-8,102);trim(798,y+10,102);
   for(let x=807;x<900;x+=18){gem(x,y+4,6);light(x,y+4,jade,25)}
  }
  for(const y of [155,388]){
   b(792,y,42,24,ink);b(795,y+1,35,19,clay);b(796,y+2,30,14,sand);trim(792,y+14,42);
   for(let x=795;x<832;x+=12)p(deep,x,y+5,x+5,y-9,x+10,y+5);
   gem(812,y+1,9);light(812,y,jade,45);
  }
 }
 function cave(g,light){
  const {b,l,p}=brushes(g);
  // Pedras de aduela irregulares e uma segunda camada de rocha sobre a abertura.
  const r=prng(529);
  for(let row=0;row<3;row++)for(let j=0;j<10;j++){
   const x=47+j*13+(row%2)*6,y=row*9-5+(r()*4|0);
   const w=16+(r()*5|0);
   p('#171828',x,y+3,x+w-4,y,x+w,y+9,x+w-5,y+14,x+1,y+11);
   p(row===0?'#345548':'#393752',x,y+3,x+w-5,y,x+w-2,y+6,x+4,y+10);
   l(x+2,y+3,x+w-6,y,row?'#5c5972':'#699460',2)
  }
  p('#090917',88,68,89,42,96,30,107,25,119,26,130,42,132,68);
  for(let i=0;i<13;i++){
   const point=(j,q)=>[110+Math.cos(Math.PI*j/13)*(22+q),67-Math.sin(Math.PI*j/13)*(42+q)];
   const a=point(i,0),b=point(i+1,0),c=point(i+1,11),d=point(i,11),e=point(i+.5,12+r()*6);
   p('#131526',...a,...b,...c,...e,...d);
   p(['#44445c','#353751','#504c65'][i%3],...point(i+.1,3),...point(i+.92,3),...c,...e,...d);
   l(...c,...e,'#69657c',2);l(...e,...d,'#4a665b',2);
   if(i%3===1)l(...point(i+.3,10),...point(i+.5,6),ink)
  }
  for(const x of [79,137]){
   b(x,64,6,10,ink);b(x,48,6,13,'#154447');b(x+2,50,2,8,jade);light(x+3,54,jade,32);
   for(let i=0;i<7;i++){const X=x+i*2-6,Y=10+(i*7)%16;l(X,0,X,Y,'#34634a');b(X,Y,3,3,'#558a62')}
  }
  for(let i=0;i<3;i++){
   const x=82-i*4,y=69+i*4;b(x,y,220-2*x,5,ink);
   for(let j=x;j<220-x-6;j+=11)b(j,y,10,2,'#656078')
  }
 }
 function sculpt(g,n,w,h){
  const {p,b,l,gem,trim,base}=brushes(g);
  if(n==='a_head'){
   base(5,82,120,17);
   for(const d of [1,-1]){
    g.save();g.translate(65,0);g.scale(d,1);
    p(ink,0,2,28,6,47,24,43,49,56,82,18,83,0,77);
    for(let j=0;j<12;j++){
     const y=6+j*6,x=Math.min(44,24+j*7)+Math.max(0,j-7)*2;
     p(j%2?lapis:sand,0,y,x,y+1,x+1,y+7,0,y+6);
     l(1,y,x,y+1,j%2?blue:sun)
    }
    p(umber,0,19,31,22,25,63,12,80,0,81);
    p(d<0?'#ffc784':'#e9a361',0,21,28,24,22,61,10,76,0,78);
    p(clay,13,51,27,43,22,61,10,75);
    p(ink,4,35,19,30,27,32,16,33,5,39);
    p(ink,4,43,12,38,28,37,16,46,7,46);
    p(jade,7,43,13,40,21,40,15,44);b(12,40,3,5,ink);
    l(22,43,24,49,deep,2);l(3,44,7,56,clay,2);l(2,57,7,56,umber);
    p(umber,0,62,4,61,12,64,0,66);l(0,67,7,66,sun);
    l(29,22,40,70,ink,3);l(27,21,38,70,sun,2);g.restore()
   }
   trim(33,18,64);gem(65,18,10);b(60,72,11,13,ink);
   for(let j=0;j<4;j++)b(61,73+j*3,9,2,sand);
   l(41,24,49,32,umber);l(49,32,45,37,umber);
   return true
  }
  if(/^a_sphinx/.test(n)){
   g.save();if(n.endsWith('L')){g.translate(w,0);g.scale(-1,1)}
   base(5,64,94,19);
   p(ink,8,64,4,50,11,37,35,40,53,33,60,21,55,0,72,13,78,2,81,19,101,27,99,34,79,35,74,55,99,59,101,64);
   p(clay,10,63,7,49,12,39,36,42,54,35,62,20,58,6,72,17,77,9,79,21,98,28,95,31,76,33,70,60,95,60,96,63);
   p(sand,10,48,13,40,39,43,56,35,67,26,60,46,33,48);
   p(sand,64,21,77,20,95,28,82,28,75,26,69,38);
   p(deep,55,29,68,16,58,57,45,56);for(let i=0;i<6;i++)l(54-i,31+i*4,63-i,28+i*4,sun,2);
   p(ink,68,21,82,22,70,26);b(73,22,3,2,jade);b(94,26,5,3,ink);
   p(umber,13,61,15,48,28,45,36,55,49,60);
   trim(63,39,12);gem(68,45,4);
   for(let i=0;i<3;i++)l(88+i*4,59,90+i*4,63,sun);
   g.restore();return true
  }
  if(n==='a_statue'){
   const steel='#8a97ae',edge='#d0d9db',shadow='#424660';
   for(let i=-3;i<=3;i++){
    const x=50+i*12,y=3+Math.abs(i)*7;
    p(ink,x-6,90,x-5,y+11,x,y,x+5,y+11,x+6,90);
    b(x-3,y+12,7,73-y,shadow);l(x-3,y+10,x-3,80,steel);
    gem(x,y+11,5,steel);b(x-4,y+20,9,2,sand);
   }
   base(6,98,88,31);b(8,106,84,19,deep);
   for(let i=0;i<5;i++)gem(18+i*16,115,6,i===2?jade:steel);
   p(ink,18,98,27,72,23,50,38,41,38,24,49,16,62,25,61,42,73,48,79,74,82,98);
   p(shadow,21,96,29,73,25,52,42,43,58,43,70,50,75,73,79,96);
   p(steel,39,29,49,19,59,27,58,42,51,46,41,39);
   p(deep,40,31,50,35,59,31,55,41,50,43,43,40);
   l(41,33,47,35,jade);l(52,35,58,33,jade);
   for(const d of [-1,1]){
    g.save();g.translate(50,0);g.scale(d,1);
    p(steel,6,46,20,44,28,57,18,60,9,54);l(6,46,20,44,edge);
    p(deep,3,70,17,65,23,95,7,95);p(steel,5,70,16,68,18,77,11,90);
    p(steel,19,60,26,59,23,70,3,65,3,59);l(4,60,22,65,edge);
    l(1,55,13,48,sun,2);g.restore()
   }
   b(48,43,5,53,ink);b(49,45,2,36,sun);b(38,67,25,3,sun);gem(50,67,5);
   p(edge,47,71,53,71,50,99);l(50,71,50,94,blue);
   return true
  }
  if(/^(a_obelisk|a_pillar|column|pillar)$/.test(n)){
   const x=w>>1,r=Math.floor(w*.32),y=n==='a_obelisk'?18:8;
   base(1,h-11,w-2,11);
   p(ink,x-r,h-11,x-r+2,y,x,0,x+r-2,y,x+r,h-11);
   p(sand,x-r+2,h-11,x-r+4,y,x,3,x+r-4,y,x+r-2,h-11);
   p(clay,x+2,h-11,x,3,x+r-4,y,x+r-2,h-11);
   l(x-r+4,y,x-r+2,h-12,sun,2);
   trim(x-r,y,w-2*(x-r));gem(x,y,5);
   for(let v=y+12;v<h-15;v+=10){gem(x,v,3,deep);b(x,v+3,1,4,umber)}
   return true
  }
  if(/^a_jar/.test(n)){
   p(ink,4,2,17,2,16,7,21,16,15,28,6,28,0,16,5,7);
   p(clay,6,3,15,3,14,7,19,16,14,26,7,26,2,16,7,7);
   p(sand,7,8,14,8,10,24,6,21,4,16);
   b(4,2,13,2,sun);trim(3,13,16);gem(11,15,3);b(6,25,9,2,umber);
   if(n.endsWith('1')){l(14,3,10,9,ink);l(10,9,14,12,ink)}
   return true
  }
  return false
 }
 // Acabamento recortado pela silhueta original, uma vez por sprite.
 function finish(g,n,w,h){
  const {p,b,l,gem,trim}=brushes(g);
  const x=w>>1,y=h>>1;
  if(/desk|table|counter|shelf|stool|bench|cab|bar$|wardrobe|altar|stand|shoes|chair|sew/.test(n)){
   const top=Math.round(h*.36);
   for(let i=2;i<w;i+=8){l(i,0,i-3,top,'#3a192953');b(i,top+3,1,h-top,'#40223573')}
   b(0,top,w,1,'#fff8d195');b(0,top+1,w,2,'#2d142ab0');
   for(let u=3;u<w-8;u+=17){b(u,top+4,14,7,'#1b10284a');b(u+4,top+6,5,1,sand)}
  }else if(/rock|chunk|rubble|wall|dome|colossus/.test(n)){
   for(let j=2;j<h-3;j+=9){
    for(let i=-(j%2)*8;i<w;i+=17){
     const u=i+(j*17+i*i)%5;
     p('#ffe2a951',u,j+1,u+10,j-2,u+14,j+1,u+3,j+4);
     l(u+1,j+5,u+13,j+3,'#36153188');l(u+13,j+3,u+17,j+6,'#36153188');
    }
   }
   l(x+4,0,x-4,y-1,umber);l(x-4,y,x+1,y+3,umber);l(x+1,y+3,x-3,y+9,umber)
  }else if(/lamp|lantern|brazier/.test(n)){
   const v=Math.round(h*.24);
   b(0,v-7,w,2,ink);b(0,v+6,w,3,umber);
   gem(x,v,5,n==='a_lamp'?jade:sun);b(x-1,v,1,h-v-5,sand);trim(0,h-8,w)
  }else if(/tree|palm/.test(n)){
   for(let i=0;i<40;i++){
    const u=(i*17+i*i)%w,v=(i*19)%Math.floor(h*.58);
    p('#132d3d88',u-5,v+4,u+1,v-1,u+7,v+1,u,v+5);l(u-4,v+2,u,v,'#9bce739f',2)
   }
   for(let j=Math.floor(h*.58);j<h;j+=5)l(x-7,j,x+6,j+3,'#32122380',2)
  }else if(/crate|cont|box|drum|barrel|tank|machine|vent|ac$|core|chim|pipe|panel|vend|crt|fridge|locker/.test(n)){
   for(const u of [1,w-4]){b(u,0,3,h,'#23162c88');b(u,0,1,h,'#fff6d174')}
   b(4,y-3,w-8,6,ink);b(5,y-2,w-10,4,'#51526a');
   for(let u=6;u<w-7;u+=5)b(u,y-1,3,1,u%2?jade:sun);
   for(let j=2;j<h;j+=8)b(2,j,1,1,milk)
  }else if(/tent|wagon|banner|rack|chair|hut|shoji|gate|sky/.test(n)){
   for(let i=5;i<w;i+=10){l(i,1,i-4,h-3,'#230f2438',2);gem(i,Math.floor(h*.55),4,sand)}
   trim(0,h-10,w)
  }else if(/bone|rib|skull/.test(n)){
   for(let i=0;i<w;i+=10){l(i,y-7,i+5,y+4,umber);l(i+5,y+4,i,y+12,clay);l(i+1,y-7,i+6,y+4,milk)}
  }else if(/well|fount/.test(n)){
   trim(0,h-9,w);for(let i=5;i<w;i+=10)gem(i,h-15,4);
   for(let i=0;i<w;i+=7)b(i,y+(i%3),4,1,jade)
  }else{
   const v=Math.floor(h*.67);
   b(0,v,w,2,'#2a152776');b(0,v-1,w,1,'#ffdfab77');
   for(let i=4;i<w;i+=13){b(i,v+1,2,2,umber);b(i,v,2,1,sun)}
   for(let i=3;i<h;i+=7)l(w-4,i,w-1,i-2,'#40203588')
  }
 }
 // Salas menores que a tela recebem paredes laterais ou uma cornija.
 function border(sc){
  if(!sc||!sc.mapW||!sc.mapH||sc.camLock||sc.ownBlack||(sc.noBlack&&!/^c2(cave|room)$/.test(G.name)))return;
  if(sc.mapW>=VIEW.w&&sc.mapH>=VIEW.h)return;
  const cave=/^c2(cave|room)$/.test(G.name),belt=G.name.startsWith('belt');
  const dark=cave?'#0e1521':belt?'#1e1321':'#1b1a2a';
  const mid=cave?'#293744':belt?'#4e3435':'#373647';
  const rim=cave?'#475366':belt?'#936348':'#686179';
  ctx.save();viewBegin();
  const {b,l}=brushes(ctx);
  function wall(u,v,angle,span,size){
   if(size<=0)return;
   ctx.save();ctx.translate(u,v);ctx.rotate(angle);
   ctx.beginPath();ctx.rect(0,0,span,size);ctx.clip();
   b(0,0,span,size,dark);
   for(let j=1;j<size;j+=10)for(let i=j%20===1?-11:0;i<span;i+=23){
    b(i,j,22,9,mid);b(i,j,21,1,rim);b(i+1,j+1,20,7,'#08091744');
    if(cave)l(i+2,j+2,i+8,j+5,dark)
   }
   b(0,0,span,5,dark);b(0,1,span,1,rim);
   for(let x=8;x<span;x+=42){
    b(x,0,7,size,dark);b(x+1,1,4,size,mid);b(x+1,2,1,size,rim);
    b(x+2,2,2,2,cave?jade:belt?sand:'#aaa0a1')
   }
   ctx.restore()
  }
  const w=VIEW.w,h=VIEW.h,x=Math.round(-cam.x),y=Math.round(-cam.y);
  if(sc.mapH<h){wall(w,y,Math.PI,w,y);wall(0,y+sc.mapH,0,w,h-y-sc.mapH)}
  if(sc.mapW<w){wall(x,0,Math.PI/2,h,x);wall(x+sc.mapW,h,-Math.PI/2,h,w-x-sc.mapW)}
  ctx.restore()
 }
 function market(g,light){
  const {b,l,p,gem,trim}=brushes(g);
  // Face interna do portão, diante da passarela da feira.
  for(const y of [218,478]){
   b(0,y,52,140,deep);
   for(let j=0;j<140;j+=14){
    b(0,y+j,49,13,lapis);
    for(let x=0;x<49;x+=16)l(x,y+j+12,x+10,y+j,blue,2)
   }
   for(let j=0;j<140;j+=35){trim(0,y+j,51);gem(23,y+j+19,8)}
   b(47,y,4,139,sand);b(48,y,1,139,milk)
  }
  b(0,356,54,122,umber);
  for(let y=360;y<475;y+=10){b(0,y,52,8,clay);b(0,y,51,1,sand)}
  for(const x of [5,41]){b(x,360,4,114,deep);b(x+1,360,1,114,sun)}
  for(const y of [350,470]){
   trim(0,y,54);gem(28,y+2,9,jade);light(28,y+2,jade,34)
  }
  for(const d of [-1,1])p(sand,24,415,24+d*17,399,24+d*13,411,24,425);
  gem(24,415,10)
 }
 return {sculpt,finish,gate,cave,border,market};
})();
