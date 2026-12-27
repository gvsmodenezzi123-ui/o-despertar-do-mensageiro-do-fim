// Cenários em pixels lógicos. Só o fundo é composto uma vez, antes do blit.
// Pontos de luz ficam em coordenadas do mundo. Sem alterar máscaras ou o RNG do jogo.
const SCENERY=(()=>{
 const baked=new WeakMap(),decorated=new WeakMap();
 const ink='#191627',gold='#ecad59',ivory='#fff2ba',mint='#8bfada';
 function box(g,x,y,w,h,c){
  g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
 }
 function line(g,x,y,u,v,c,n=1){
  const len=Math.ceil(Math.max(Math.abs(u-x),Math.abs(v-y)))||1;
  for(let i=0;i<=len;i++)box(g,x+(u-x)*i/len,y+(v-y)*i/len,n,n,c);
 }
 function ellipse(g,x,y,w,h,c){
  for(let j=-h;j<=h;j++){
   const r=Math.round(w*Math.sqrt(1-(j/(h+.25))**2));
   box(g,x-r,y+j,2*r+1,1,c);
  }
 }
 function fade(g,x,y,w,h,a,b){
  const l=g.createLinearGradient(0,y,0,y+h);
  l.addColorStop(0,a);l.addColorStop(1,b);box(g,x,y,w,h,l);
 }
 function halo(g,x,y,r,c){
  const l=g.createRadialGradient(x,y,0,x,y,r);
  l.addColorStop(0,c);l.addColorStop(1,c.slice(0,7)+'00');
  box(g,x-r,y-r,2*r,2*r,l);
 }
 function ring(g,x,y,w,h,c){
  for(let i=0;i<Math.ceil(w*7);i++){
   const a=i*.9/w;box(g,x+w*Math.cos(a),y+h*Math.sin(a),1,1,c);
  }
 }
 function cord(g,x,y,u,v,s,c){
  for(let i=0;i<=u-x;i++){
   const k=i/(u-x);box(g,x+i,y+(v-y)*k+4*k*(1-k)*s,1,2,c);
  }
 }
 function bake(cv,key){
  if(!cv||baked.has(cv))return cv;
  const w=cv.width,h=cv.height,g=cv.getContext('2d'),lights=[];
  const rand=prng([...key].reduce((n,v)=>n*33+v.charCodeAt(0)|0,917));
  const b=(x,y,w,h,c)=>box(g,x,y,w,h,c),l=(...a)=>line(g,...a);
  const oval=(...a)=>ellipse(g,...a),f=(...a)=>fade(g,...a);
  function light(x,y,c,r=46){
   halo(g,x,y,r,c+'45');lights.push([x,y,c,r]);
  }
  function lantern(x,y,c=gold){
   b(x-5,y-8,11,2,ink);b(x-3,y-10,7,2,ink);b(x-4,y-6,9,12,ink);
   b(x-3,y-5,7,9,c);b(x-1,y-4,3,7,ivory);b(x-5,y+5,11,2,ink);
   b(x-1,y+7,3,3,gold);light(x,y,c,40);
  }
  function shaft(x,y,width,len,c,slant=.47){
   for(let j=0;j<len;j++){
    g.globalAlpha=.26*(1-j/len)**1.15;
    for(let i=0;i<3;i++)b(x+j*slant+i*width/3,y+j,width/3-2,1,c);
   }g.globalAlpha=1;
  }
  function trim(x,y,width,c){
   b(x,y,width,5,ink);b(x,y+1,width,2,c);b(x,y+1,width,1,'#fff3ca77');
  }
  function frame(x,y,W,H,c){
   b(x,y,W,H,ink);b(x+1,y+1,W-2,H-2,c);
   b(x+2,y+2,W-3,1,'#ffecbc9a');b(x+2,y+2,1,H-4,'#ffecbc75');
   b(x+2,y+H-3,W-4,2,'#160c225f');
  }
  function pane(x,y,W,H,tone='day'){
   const night=tone==='night',fire=tone==='fire',warm=tone==='amber';
   frame(x-2,y-2,W+4,H+5,'#54515c');
   f(x,y,W,H,night?'#242442':fire?'#312031':warm?'#b55b37':'#729cc4',
    night?'#a08097':fire?'#fd733c':warm?ivory:'#ffefce');
   for(let j=0;j<W-3;j+=4){
    const a=Math.floor(rand()*H*.35)+2;
    b(x+j,y+H-a,4,a,night?'#19182b':warm?'#78333666':'#38365355');
    if(rand()<.45)b(x+j+1,y+H-a+1,1,1,ivory);
   }
   for(let i=0;i<Math.min(H,W);i++)b(x+W-i-1,y+i,1,i%12<5?3:1,'#fff7d958');
   for(let i=1;i<Math.ceil(W/19);i++)b(x+W*i/Math.ceil(W/19),y,2,H,'#342c40');
   b(x,y+Math.floor(H*.32),W,2,'#393345');trim(x-4,y+H,W+8,'#91857d');
   if(fire)for(let i=0;i<5;i++)l(x+W*.6,y+H*.6,x+rand()*(W-1),y+rand()*H,'#221b26');
  }
  // Vitrais: arcos escalonados, montantes e rosetas na grade do cenário.
  function glass(x,y,r,H,c){
   const base=y+H;
   for(let i=-r;i<=r;i++){
    const top=y+Math.round(r-Math.sqrt(r*r-i*i));
    b(x+i,top,1,base-top,ink);
    if(Math.abs(i)<r-1)b(x+i,top+2,1,base-top-4,c);
    b(x+i,top-1,1,2,gold);
   }
   for(let i=0;i<3;i++){
    const u=x+(i-1)*Math.floor(r*.55);
    b(u,y+r,1,H-r,'#201e3f');b(u+1,y+r,1,H-r,'#aadce67a');
   }
   for(let j=y+r+7;j<base-6;j+=10){
    l(x-r+2,j,x,j+7,'#fff7bb9c');l(x,j+7,x+r-2,j,'#fff7bb9c');
   }
   ring(g,x,y+r,r-4,r-4,gold);mosaic(x,y+r,Math.max(4,r-6),'#79cad6');
   trim(x-r-2,base,2*r+5,gold);
  }
  function wood(x,y,W,H,step=12){
   for(let i=x;i<x+W-1;i+=step){
    b(i,y,1,H,'#140e2266');b(i+1,y,1,H,'#ffdda03a');
    b(i+3,y+rand()*H*.4,1,H*.46,'#35172734');
   }
  }
  function leaves(x,y,n,c,d){
   for(let j=0;j<n;j++){
    const dx=x+rand()*14-7,dy=y+rand()*8-4;
    b(dx,dy,4,3,c);b(dx+1,dy-1,2,1,d);
   }
  }
  function drape(x,y,W,H,c){
   for(let j=0;j<H;j++){
    const span=4+Math.round(W*Math.abs(.68-j/H));
    b(x,y+j,span,1,c);b(x+span-2,y+j,2,1,'#ffefa955');
    b(x+span*.5,y+j,1,1,'#35142a66');
   }
   b(x-1,y+H*.67,8,2,gold);
  }
  function poster(x,y,W,H,c){
   b(x+2,y+2,W,H,'#180e274c');b(x,y,W,H,'#e9d6b3');b(x+1,y+2,W-2,4,c);
   for(let j=8;j<H-1;j+=3)b(x+2,y+j,(W-4)*(.45+rand()*.55),1,'#706174');
  }
  function tiles(x,y,W,H,s,c){
   for(let j=y;j<y+H;j+=s){
    b(x,j,W,1,c);b(x,j+1,W,1,'#fff6de22');
    for(let i=x;i<x+W;i+=s)b(i,j,1,Math.min(s,y+H-j),c);
   }
  }
  function hall(){
   const burnt=key==='cor',corr=burnt||key==='corClean',cls=key==='classroom';
   const wall=corr?96:68,base=burnt?'#634746':cls?'#926149':'#507279';
   f(0,0,w,wall, burnt?'#231c29':'#776675',burnt?'#9f7154':'#efd5ae');
   trim(0,0,w,base);b(0,wall-23,w,23,base);wood(0,wall-22,w,22,9);
   trim(0,wall-24,w,base);trim(0,wall-5,w,base);
   f(0,wall,w,17,'#21142891','#24183100');
   if(corr){
    // Jambas ficam atrás das portas interativas e das placas do resgate.
    for(const {x} of DOORS){
     frame(x-6,20,54,76,burnt?'#3a2731':'#735345');
     f(x-3,96,48,14,'#2f182968','#2f182900');trim(x-8,18,58,base);
     b(x-4,98,50,2,'#cdae85');
    }
    for(const x of [18,189,397,613,817]){
     const W=x===817?56:74;
     pane(x,16,W,46,burnt?'fire':'day');drape(x-4,12,15,56,base);
     shaft(x,65,W,160,burnt?'#ff8745':'#ffedb0');light(x+W/2,43,burnt?'#ff6031':'#fff4c4',74);
     if(x!==817){
      frame(x+W+10,21,14,38,base);poster(x+W+12,25,10,19,'#b64845');
     }
    }
    for(const y of [112,239]){b(0,y,w,4,'#3045519a');b(0,y+1,w,1,'#ffdd9dbb')}
    for(let x=0;x<w;x+=52){
     b(x,249,48,15,'#1716266a');trim(x,264,51,base);
     if(burnt)for(let i=0;i<7;i++){
      const X=x+rand()*42,Y=98+rand()*18;
      b(X,Y,3+rand()*6,3,'#302432');b(X,Y,3,1,'#c99879');
      l(X,2,X-8,rand()*42,'#130e1cc7',2);
     }
    }
   }else{
    const shop=key==='room_konbini',sick=key==='room_nurse',club=key==='room_club';
    for(const x of [22,w-110]){
     pane(x,12,88,39);drape(x-6,7,19,54,shop?'#98413d':base);
     shaft(x,56,88,180,ivory);light(x+44,43,ivory,80);
    }
    frame(128,9,w-256,49,'#8f533d');b(132,13,w-264,40,cls?'#234340':'#433140');
    if(cls){
     for(let i=0;i<23;i++)b(142+i%5*24,18+Math.floor(i/5)*6,4+rand()*17,1,'#cee2cc99');
     l(253,27,269,42,ivory);l(269,42,247,42,ivory);l(247,42,253,27,ivory);
     b(238,51,11,2,'#efbc85');trim(128,55,164,'#b7794c');
     for(let row=0;row<4;row++)for(let col=0;col<5;col++)
      b(48+col*72,131+row*42,27,4,'#251b3040');
    }else if(key==='room_library'){
     for(let j=0;j<3;j++)for(let x=132;x<w-135;x+=5){
      b(x,15+j*13,4,11,['#a04e45','#b37d46','#56737c','#81709b'][rand()*4|0]);b(x,22+j*13,4,1,gold);
     }
    }else if(sick){
     b(210,16,12,33,'#e77362');b(200,26,32,12,'#e77362');
    }else if(shop){
     for(let j=0;j<5;j++)b(132,13+j*8,w-264,8,['#4b998a',ivory,'#db5440',ivory,'#4b998a'][j]);
    }else for(let i=0;i<5;i++)poster(139+i*33,17,25,31,club?['#547fa1','#df9c42','#b44942'][i%3]:'#94533c');
    for(const x of [116,w-116]){b(x,0,1,26,ink);lantern(x,32,shop||sick?'#c4fff6':gold)}
    b(5,68,5,h-68,'#312535aa');b(w-10,68,5,h-68,'#312535aa');
    for(const x of [4,w/2+34])trim(x,h-10,w/2-38,base);
    for(let i=0;i<3;i++)b(w/2-32,h-9+i*3,64,2,'#e1b78578');
   }
  }

  function home(){
   trim(4,1,227,'#876557');trim(249,1,166,'#6c94ae');
   pane(119,9,55,39);drape(114,6,15,50,'#57548d');
   shaft(117,53,55,125,ivory);light(133,36,ivory,93);
   poster(69,12,18,23,'#bf664f');poster(34,16,19,28,'#537595');
   for(let i=0;i<2;i++){
    const x=96+i*87,y=116+i*40;
    b(x,116,2,42,gold);b(95,y,90,2,gold);
   }
   for(let i=0;i<9;i++)l(99+10*i,121,104+10*i,127,'#a6adcf');
   tiles(252,6,160,50,10,'#30546a48');pane(359,10,38,21);light(325,34,'#b2faff',75);
   trim(5,170,290,'#815141');wood(5,176,105,30);
   for(let i=0;i<5;i++)frame(8+20*i,177,19,22,'#976a50');
   frame(184,177,36,23,'#714654');poster(188,179,28,18,'#537876');
   lantern(278,194);light(169,71,'#ffbd63');light(56,220,ivory,72);
   wood(312,176,98,29);trim(313,172,100,'#7b5036');
   for(const x of [116,299])b(x,222,3,90,'#3e2b38b0');
  }
  function shopFront(x,y,W,colour){
   frame(x,y-67,W,67,'#493544');
   pane(x+6,y-41,W-12,33,'amber');
   frame(x+W/2-13,y-47,26,47,'#503847');
   pane(x+W/2-9,y-42,18,25,'night');b(x+W/2+6,y-14,2,5,ivory);
   for(let i=0;i<W;i+=8){
    const c=i%16?colour:'#f0d198';
    b(x+i,y-57,8,12,c);oval(x+i+3,y-45,4,2,c);
   }
   trim(x,y-64,W,colour);light(x+W/2,y-39,'#ffbf74',63);
   for(let i=0;i<16;i++)b(x+W*.2+rand()*W*.6,y+4+i*2,rand()*11,1,'#ffde9859');
  }
  function city(){
   const alley=key==='alley',cross=key==='scr',road=key==='street';
   const Y=alley?124:cross?156:road?132:128;
   if(alley){
    for(const x of [25,256,370]){
     b(x,4,6,117,'#201d2a');b(x+1,4,2,117,'#867373');
     for(let y=12;y<120;y+=29)trim(x-2,y,10,'#69505c');
    }
    pane(275,36,47,36,'night');frame(164,41,45,81,'#373641');pane(170,48,33,18,'night');
    b(199,93,3,7,gold);trim(157,32,59,'#987a6b');lantern(150,51,'#ff9864');
    for(const x of [50,65,86,330])poster(x,50+rand()*20,14,23,'#76384d');
    cord(g,0,12,259,5,25,ink);cord(g,0,4,399,31,18,ink);
    shaft(148,59,12,145,'#ff9754',-.26);trim(28,231,370,'#584455');
   }else if(cross){
    for(const [x,y] of [[153,148],[486,148],[153,350],[486,350]]){
     b(x-6,y-5,12,9,ink);b(x-5,y-4,4,6,'#ed5046');light(x,y,'#ff4f4b',38);
     for(let i=0;i<18;i++)b(x-7+rand()*14,y+9+i*2,rand()*7+1,1,'#f58e7475');
    }
    for(let i=0;i<3;i++)shopFront(486+56*i,82,56,['#c14960','#338f93','#b55e42'][i]);
    for(const x of [5,486])for(const y of [91,425]){
     b(x,y,165,3,'#ffd26fa8');for(let j=0;j<165;j+=5)b(x+j,y,2,3,'#422c3466');
    }
   }else{
    const y=road?118:97;
    if(road){
     for(const store of ENV.blds){
      const W=8*Math.floor((store.w-8)/8),x=store.x+4;
      shopFront(x,y,W,store.aw);
      trim(x,45,W,store.sign);
      if(store.x<470&&store.x+store.w>470){
       frame(449,46,42,14,'#673444');b(462,50,10,6,ivory);b(472,51,3,3,gold);
       light(470,64,ivory);
      }
     }
    }else for(let x=4;x<w-60;x+=80){
     if(x+80>336&&x<448)continue;
     shopFront(x,y,80,['#3c838b','#99624e','#65659f','#bd4954'][(x>>4)%4]);
     if(x%160===4){frame(x+2,y-85,12,51,'#a03d46');for(let i=0;i<6;i++)b(x+5,y-80+i*7,6,3,ivory)}
    }
    if(!road)shopFront(336,y,112,'#288779');
    for(let x=0;x<w;x+=180){
     cord(g,x,9,x+180,10,24,ink);cord(g,x,15,x+180,15,27,'#473441');
     for(let j=0;j<18;j++)b(x+rand()*92,Y+26+rand()*68,3+rand()*19,1,'#cee5ff45');
    }
    if(road)for(let x=1250;x<1490;x+=40)pane(x,23,31,34);
    for(let x=0;x<w;x+=10)leaves(x,road?312:269,32,'#234543','#79a068');
   }
   f(0,Y,w,15,'#170f284a','#170f2800');
   if(!cross)for(let x=36;x<w;x+=119){
    frame(x,Y+6,23,7,'#363441');for(let i=2;i<22;i+=3)b(x+i,Y+7,1,5,ink);
   }
  }
  function arena(){
   for(let x=7;x<w-25;x+=32){
    if(x>210&&x<345)continue;
    for(let y=28;y<=71;y+=39)pane(x,y,21,26,'fire');
    b(x-6,21,4,97,'#322738');if(x%3===0)shaft(x,99,22,127,'#ff8844');
   }
   for(let i=0;i<95;i++){
    const a=rand()*6.28,X=279+Math.cos(a)*(89+rand()*46),Y=144+Math.sin(a)*(28+rand()*22);
    b(X,Y,3+rand()*8,4,'#302738');b(X,Y,3,1,'#dda16f');
    if(i%8===0)l(X,Y,X+(X-279)*.43,Y+(Y-144)*1.4,'#312333');
   }
   for(const x of [36,171,380,517])light(x,92,'#ff9442',84);
  }
  function bridge(){
   // Silhueta e tábuas seguem a máscara de travessia. Só as cordas pendem.
   g.globalCompositeOperation='source-over';
   for(let x=62;x<658;x+=9){
    const y=128;
    b(x,y,9,29,'#281d29');b(x+1,y,7,24,['#915436','#b77848','#95593d'][rand()*3|0]);
    b(x+1,y,1,26,'#ffce81');b(x+4,y+4,1,12+rand()*7,'#653332');
    b(x+3,y+2,2,2,ink);b(x+3,y+22,2,2,ink);b(x,y+26,8,3,'#573134');
   }
   for(let i=0;i<=6;i++){
    const x=60+i*100;
    for(const y of [115,151]){
     if(i<6){
      cord(g,x,y-10,x+100,y-10,13,ink);cord(g,x,y-11,x+100,y-11,13,'#c59156');
      for(let j=1;j<5;j++)l(x+j*20,y-10+2*j*(5-j),x+j*20,y+12,'#614538');
     }
     frame(x-3,y-14,7,29,'#8e5237');b(x-2,y-13,2,26,'#f2b470');
     for(const j of [-9,-6,8])b(x-4,y+j,9,2,'#d9b069');
    }
    if(i%2===0)lantern(x,96,mint);
    for(let j=0;j<4;j++){
     const xx=x+rand()*22;
     l(xx,158,xx-3,161+rand()*18,'#21544b');leaves(xx,159,8,'#1b4941','#76ad68');
    }
   }
   for(const x of [6,30,687,706])leaves(x,93,36,'#17463b','#88ac69');
  }
  function psico(){
   if(key==='t3')return bridge();
   if(key==='cave'){
    for(let x=8;x<w-32;x+=11){
     const y=rand()*54;
     for(let i=0;i<y;i++)b(x+i*.09,i,1+(y-i)*.3,1,i<y*.7?'#110f20':'#393046');
     if(x%4===0)light(x,y,'#61bbd4',42);
    }
    for(const [x,y] of [[62,129],[130,227],[350,93],[261,218]]){
     for(let j=-2;j<3;j++)l(x+j*3,y,x+j*5,y-5-rand()*14,mint,2);
     light(x,y-7,mint,54);
    }
    return;
   }
   const R=C2R[key],end=R.wall[2],gap=R.gapN;
   for(let x=4;x<w;x+=13){
    if(gap&&x>gap[0]-10&&x<gap[1]+10)continue;
    if(key==='t1'&&x>75&&x<155||key==='covil'&&x>390&&x<490)continue;
    if(x%65===4){
     frame(x,3,13,end-5,'#423953');trim(x-3,end-9,19,'#504665');
     b(x+4,13,4,17,'#21203c');b(x+5,15,1,13,mint);
     if(rand()<.6)light(x+5,16,mint,37);
    }
    leaves(x,5,29,'#1f433d','#6a935e');
    let length=8+rand()*39;
    for(let j=0;j<length;j+=2){
     const xx=x+Math.sin(j*.2)*2;
     b(xx,6+j,1,3,'#37635c');
     if(rand()<.4)b(xx-2,6+j,4,2,rand()<.13?mint:'#56805c');
    }
   }
   if(key==='t1')RELICS.cave(g,light);
   if(gap)for(const x of [gap[0]-8,gap[1]+8])lantern(x,end-14,mint);
   for(const [x,y] of [...R.trees||[],...R.rocks||[],...R.columns||[]]){
    oval(x+4,y+1,16,5,'#100e265f');leaves(x-8,y-1,14,'#224938','#7f9e63');
   }
   for(const [x,y] of R.trees||[])light(x,y-46,'#41edd8',47);
   if(key==='fonte'||key==='ninho'||key==='covil'){
    const X=w/2,Y=key==='fonte'?121:142,col=key==='fonte'?mint:'#ec9c58';
    for(let i=0;i<19;i++){
     const a=i*6.28/19,x=X+Math.cos(a)*82,y=Y+Math.sin(a)*42;
     b(x,y,5,3,'#1b2033');b(x,y,3,1,col);
    }
    light(X,Y,col,90);
   }
   for(let x=8;x<w;x+=19){
    leaves(x,R.H-3,14,'#183739','#658d59');
    if(rand()<.35)l(x,R.H,x-3,R.H+rand()*31,'#306053');
   }
  }

  function belt(){
   if(key==='int_tailor'||key==='int_tavern'){
    const tav=key==='int_tavern',y=tav?100:92;
    trim(0,1,w,'#97552d');trim(0,y-6,w,'#945832');
    for(const x of tav?[12,126,246,379,465]:[11,157,250,347]){
     b(x-4,4,8,y-11,'#371b26');b(x-2,5,2,y-12,'#9e5e34');
     b(x,0,1,33,gold);lantern(x,41);shaft(x-12,49,24,103,gold,.12);
    }
    if(tav){
     frame(307,67,59,28,'#231422');
     for(let i=0;i<10;i++){
      const X=312+i*5; l(X,91,X+rand()*7,72+rand()*14,'#eb5935',3);
      b(X,88,3,4,ivory);
     }
     light(336,86,'#ff862d',95);
     for(let x=10;x<w;x+=44){b(x,101,5,h-102,'#210d173b');b(x,101,1,h-102,'#ffcf7f2c')}
    }else{
     drape(257,8,32,71,'#832c46');pane(281,17,50,48,'night');
     shaft(281,69,50,134,'#9ccaff',-.54);light(210,53,ivory,68);
     for(let x=117;x<245;x+=8)b(x,129,3,3,gold);
    }
    f(0,y,w,18,'#110b1a9c','#130e1900');return;
   }
   if(key==='belt'||key==='ck_plaza'){
    const plaza=key==='ck_plaza',Y=plaza?150:196;
    for(let x=6;x<w-42;x+=56){
     if(plaza?x>115&&x<297:x>840&&x<954)continue;
     for(let j=0;j<2;j++)pane(x+j*24,Y-91,16,25,rand()<.57?'amber':'night');
     trim(x-3,Y-59,54,'#70493f');wood(x,Y-67,49,9,5);
     if(!plaza&&(Math.abs(x-328)<48||Math.abs(x-622)<48))continue;
     if(rand()<.4){
      glass(x+18,Y-54,16,43,'#8b4948');
     }else{
      pane(x+1,Y-43,36,30,'amber');
      drape(x,Y-44,12,34,'#953b3c');
     }
     if(x%112===6)lantern(x+45,Y-34);
     shaft(x,Y,34,76,gold,-.13);
    }
    if(plaza){
     for(const r of [40,46,52])ring(g,240,53,r,r,gold);
     for(let i=0;i<12;i++)b(239+Math.sin(i*.524)*44,52+Math.cos(i*.524)*44,3,3,ivory);
     for(const x of [190,290])lantern(x,119);light(240,48,gold,95);
     for(const r of [72,75,110])ring(g,240,210,r,r*.38,'#47314280');
    }else{
     for(const x of [355,650]){
      shopFront(x-48,Y,96,x===355?'#346268':'#943849');
      for(const dx of [-51,51])lantern(x+dx,164);
     }
     for(const x of [894,955])lantern(x,149,'#b298ff');
     for(let x=0;x<w;x+=84){
      cord(g,x,345,x+84,345,11,ink);frame(x-2,339,6,27,'#504453');b(x-2,339,6,2,gold);
      for(let i=0;i<26;i++)b(x+rand()*32,383+rand()*50,rand()*21,1,'#efd69553');
     }
    }
    f(0,Y,w,26,'#130e2199','#10051b00');
    return;
   }
   if(key==='h_roofs'){
    for(const {x0,x1,rt,rb} of C2LAY.roofs.B){
     trim(x0,rt,x1-x0,'#837071');trim(x0,rb-4,x1-x0,'#706275');
     for(const x of [x0+4,x1-7]){
      b(x,rt+4,3,rb-rt-8,'#ad948f');b(x+1,rt+4,1,rb-rt-8,ink);
      for(const y of [rt+8,rb-10]){b(x-2,y,7,3,'#ff6549');light(x,y,'#ff502c',32)}
     }
     for(let x=x0+26;x<x1-21;x+=44)pane(x,rb+16,23,24,'amber');
     for(let j=0;j<26;j++)b(x0+rand()*(x1-x0-33),rt+rand()*(rb-rt),18,1,'#bbccff30');
     f(x0,rt+5,x1-x0,22,'#100b1db9','#19132000');
    }
    return;
   }
   const reactor=key==='rx_room',gate=key==='h_gate',dock=key==='h_docks';
   const Y=reactor?170:gate?150:dock?118:132,col=reactor?'#65ffcf':dock?'#8bdaff':'#ff9f51';
   for(let x=4;x<w-9;x+=88){
    if(gate&&x<300||key==='h_hall'&&x>815)continue;
    frame(x,3,14,Y-5,'#515263');b(x+3,5,3,Y-10,'#232037');
    for(let y=13;y<Y-4;y+=28)trim(x-2,y,18,'#727182');
    pane(x+23,19,47,reactor?63:35,'night');
    const y=Y-33;
    frame(x+19,y-2,57,8,'#2d3445');b(x+22,y,51,3,col);
    for(let j=0;j<4;j++)b(x+27+j*13,y,2,3,ink);
    if(x%264===92){
     for(let j=0;j<3;j++)b(x+10+j*6,0,4,y-8,'#7b594c');
     for(let dy=7;dy<y-16;dy+=18)trim(x+8,dy,23,'#526372');
     frame(x+43,y-22,20,15,'#cb893e');l(x+47,y-10,x+53,y-19,ink,2);l(x+53,y-19,x+59,y-10,ink,2);
    }
    light(x+47,y,col,65);shaft(x+19,y+5,54,180,col,.2);
    cord(g,x+6,2,x+94,3,16+rand()*25,ink);
   }
   for(const y of [Y+11,h-(dock?53:19)]){
    b(0,y,w,5,'#211c3082');b(0,y,w,1,'#9c9392');
    for(let x=1;x<w;x+=19)l(x,y+4,x+4,y,'#edaf557f',2);
   }
   if(reactor){
    for(const r of [197,203])ring(g,280,290,r,r*.54,'#67fad496');
    for(let i=0;i<16;i++)light(280+Math.cos(i*.393)*201,290+Math.sin(i*.393)*108,col,29);
   }
   if(gate)for(const x of [188,292]){b(x,45,3,103,col);light(x,117,col)}
   if(dock)for(let x=8;x<w;x+=120){
    b(x,375,9,28,ink);trim(x-3,373,15,'#866558');
    for(let j=0;j<16;j++)b(x+rand()*29,392+rand()*24,rand()*24,1,'#91ccdf85');
   }
  }
  function mosaic(x,y,r,c){
   for(let j=0;j<r;j++){
    const span=Math.floor(r-j);
    b(x-span,y+j,2*span,1,c);b(x-span,y-j,2*span,1,c);
   }
   l(x-r,y,x,y-r,ivory);l(x,y-r,x+r,y,gold);b(x-1,y-1,3,3,ivory);
  }
  function desert(){
   const R=C3LAY.rooms[key.slice(2)]||C3LAY[key.slice(2)];
   for(const [name,x,y] of R?.props||[]){
    const im=C2ENV[name];if(!im||name==='a_scorp_big'||name==='a_lizard')continue;
    const u=x+im.width*.5,v=y+im.height;
    oval(u+8,v,im.width*.55,5,'#581e394a');
    if(/tent|well|obelisk|dome|wagon/.test(name)){
     light(u,v-24,'#ffb247',64);
     for(let i=0;i<18;i++)b(u+rand()*80-40,v+rand()*13,6,1,'#85413186');
    }
   }
   if(key==='a_d1'||key==='a_d5'){
    const y=key==='a_d1'?343:276;
    for(let x=128;x<w-60;x+=35){
     for(const dy of [-41,41]){
      if(rand()<.25)continue;
      b(x,y+dy,32,5,'#89454964');b(x,y+dy,32,1,'#fff4c699');
      mosaic(x+12,y+dy+2,4,'#b86650');
     }
    }
    if(key==='a_d5')RELICS.gate(g,light);
   }else if(key==='a_d2'){
    for(const r of [51,64,71])ring(g,798,513,r,r*.39,'#5c9b88ab');
    for(let i=0;i<26;i++)leaves(789+rand()*134-67,536+rand()*13,10,'#687541','#bbbd58');
    light(792,514,'#7affed',74);
    cord(g,466,265,645,243,38,'#603136');
    for(let i=1;i<9;i++){
     const t=i/9;
     drape(466+179*t,265-22*t+152*t*(1-t),7,14,i%2?'#a9373b':'#367f89');
    }
   }else if(key==='a_d3'){
    for(const [x,y] of [[250,203],[400,190],[620,202],[250,488],[605,480]]){
     light(x,y,'#ff8731',102);shaft(x-8,y,24,85,'#ffb051');
    }
    for(let i=0;i<36;i++)b(246+rand()*388,204+rand()*211,5+rand()*9,3,'#69283245');
   }else if(key==='a_d4'){
    for(let x=160;x<850;x+=17){
     const y=315+27*Math.sin(x*.009);
     l(x,y,x+8,y+12,'#7737446e',5);l(x,y-2,x+7,y+8,'#fff4cc',3);
    }
    light(828,232,'#ffa870',80);
   }else if(key==='a_route'){
    for(const X of [320,1000,1770]){
     const Y=215;
     for(const r of [108,112,165,169])ring(g,X,Y,r,r*.53,'#87334969');
     for(let i=0;i<24;i++){
      const a=i*Math.PI/12,x=X+Math.cos(a)*136,y=Y+Math.sin(a)*72;
      if(rand()<.2)continue;
      mosaic(x,y,6,'#b4674a');
      l(x,y,X+Math.cos(a)*163,Y+Math.sin(a)*87,'#ffedb995');
     }
     for(const dx of [-181,179])light(X+dx,Y-60,'#ffca6c',93);
    }
   }
  }

  function palace(){
   if(key==='a_magnolia'){
    RELICS.market(g,light);
    for(let x=63;x<1360;x+=80){
     if(x%240===143){
      glass(x+37,58,24,78,'#206777');
      drape(x,71,14,70,'#a8314a');drape(x+67,71,14,70,'#a8314a');
     }else{
      glass(x+16,80,13,56,'#387989');glass(x+56,80,13,56,'#405a88');
      mosaic(x+37,76,8,'#2a7482');
     }
     trim(x,142,78,gold);shopFront(x,210,80,x%3?'#2c7c85':'#ac3c4a');
     lantern(x,162);
     shaft(x+10,208,49,126,ivory,.32);
     for(const y of [341,445])mosaic(x,y,8,'#874146');
    }
    for(let x=120;x<=1100;x+=80){
     cord(g,x,232,x+80,232,15,'#6c3a34');
     for(let i=1;i<8;i++)drape(x+i*10,232+i*(8-i),6,9,i%2?'#be4340':'#32767a');
    }
    for(let y=247;y<435;y+=12)b(1255,y,141,2,'#ac6b51ac');
   }else if(key==='a_throne'){
    g.globalCompositeOperation='source-over';
    for(const x of [38,270]){
     f(x,156,172,244,'#463453','#1f1d37');
     tiles(x,156,172,244,43,'#1815268c');
     for(const dx of [3,163])b(x+dx,156,2,244,gold);
    }
    for(const x of [45,106,374,435]){
     glass(x,6,18,86,'#494485');
     shaft(x-20,96,41,246,'#8db8ff',x<240?.36:-.36);
     light(x,67,'#a7baff',87);lantern(x,104);
    }
    for(const x of [176,304]){
     drape(x,0,45,110,'#8b243f');b(x,0,2,111,gold);
    }
    for(let y=162;y<h;y+=25){
     for(const x of [52,129,351,428])mosaic(x,y,8,'#6e5689');
     for(const x of [218,262])b(x,y,2,21,gold);
    }
    light(240,59,gold,103);
   }else if(key==='a_ascent'){
    for(const [x,y,r,ry] of C3LAY.ascent.plats){
     ring(g,x,y,r,ry,'#75496d');ring(g,x,y,r-3,ry-2,'#fff1bf');
     mosaic(x,y,6,'#6666aa');light(x,y+ry+5,'#8df3ff',45);
     for(let i=-2;i<=2;i++){
      const u=x+i*r*.3,v=y+ry+7+rand()*9;
      b(u,v,1,rand()*16,'#c9f5ffb8');b(u-1,v,3,3,ivory);
     }
    }
    for(let j=0;j<4;j++)trim(0,26+9*j,w,'#686594');
   }else if(key==='a_isle'){
    for(let x=190;x<465;x+=21){
     b(x,121,4,8,'#4ca2bf');light(x,122,'#91ecff',24);
    }
    for(let i=0;i<130;i++)b(rand()*w,rand()*69,1,1,ivory);
   }else{
    for(let x=10;x<w;x+=55){
     if(x+48>472&&x<628)continue;
     frame(x,8,48,121,'#344262');glass(x+24,14,17,92,x%2?'#226885':'#433b75');light(x+24,61,'#79dafe',79);
     trim(x,121,49,gold);shaft(x,130,49,152,'#94dcff',.31);
     if(x+48<152||x>948){trim(x,525,48,gold);pane(x+6,552,35,50,'night')}
     trim(x,698,48,gold);pane(x+6,708,35,41,'night');
    }
    for(const r of [140,146,239,244])ring(g,550,440,r,r*.62,'#243b77a6');
    for(let i=0;i<24;i++){
     const a=i*Math.PI/12,x=550+Math.sin(a)*187,y=440+Math.cos(a)*113;
     mosaic(x,y,10,'#365684');if(i%3===0)light(x,y,'#96efff',55);
    }
    for(const x of [475,625]){
     b(x,546,4,211,'#273769');b(x+4,546,2,211,gold);
     for(let y=565;y<750;y+=33)mosaic(x,y,7,'#2c518f');
    }
   }
  }
  g.save();g.globalCompositeOperation='source-atop';
  if(key==='apt')home();
  else if(/^(corClean|cor|classroom|room_)/.test(key)&&key!=='corrente')hall();
  else if(/^(alley|dogen|scr|street)$/.test(key))city();
  else if(key==='arena')arena();
  else if(key==='cave'||Object.prototype.hasOwnProperty.call(C2R,key))psico();
  else if(/^a_(d[1-5]|route|dune|escape|bacia)$/.test(key))desert();
  else if(key.startsWith('a_'))palace();
  else if(key.startsWith('sky')){
   for(let x=7;x<w;x+=39){
    for(let y=43;y<h-4;y+=14)if(rand()<.53)b(x,y,9,3,'#ffc371a1');
    if(rand()<.4)halo(g,x,h*.72,37,'#e47e6c54');
   }
  }else belt();
  g.restore();baked.set(cv,lights);return cv;
 }
 // Uma única janela de terreno estático, com margem para movimento e impacto.
 const windowCache={};
 function terrain(cv){
  const b=windowCache,w=VIEW.w+192,h=VIEW.h+192;
  if(!b.img||b.img.width!==w||b.img.height!==h){
   [b.img,b.g]=mkC(w,h);b.source=null
  }
  if(b.source!==cv||Math.abs(cam.x-b.x-96)>72||Math.abs(cam.y-b.y-96)>72){
   b.x=Math.floor(cam.x)-96;b.y=Math.floor(cam.y)-96;b.source=cv;
   b.g.clearRect(0,0,w,h);b.g.drawImage(cv,-b.x,-b.y)
  }
  ctx.drawImage(b.img,b.x,b.y)
 }
 function draw(cv,key){
  if(!cv)return;
  if(!baked.has(cv)){
   if(/^a_(d[1-5]|dune|route)$/.test(key)&&!C2ENV[key+'_m']){
    ctx.drawImage(cv,0,0);return;
   }
   bake(ART.map(cv,key),key);
  }
  if(key==="a_bacia"||key==="a_escape")terrain(cv);else ctx.drawImage(cv,0,0);
  ctx.save();ctx.globalCompositeOperation='lighter';
  for(const [x,y,c,r] of baked.get(cv)){
   if(x<cam.x-r||x>cam.x+VIEW.w+r||y<cam.y-r||y>cam.y+VIEW.h+r)continue;
   const t=G.t+x*3+y;
   ctx.globalAlpha=.11+.035*Math.sin(t*.046)+.02*Math.sin(t*.093);
   halo(ctx,x,y,r*.8,c);
   for(let j=0;j<4;j++){
    const k=((t+j*67)%190)/190;
    ctx.globalAlpha=.59*Math.sin(k*Math.PI);
    box(ctx,x+Math.sin(j*32+x)*r*.46+Math.sin(k*6+j)*5,y+r*(.77-k),1,1,c);
   }
  }
  ctx.restore();
 }
 // Somente elementos do ambiente. O atlas de atores nunca é escrito aqui.
 function prop(im,name){
  if(!im||!name||/scorp|lizard|worm|mann|^a_fire/.test(name))return im;
  if(decorated.has(im))return decorated.get(im);
  const w=im.width,h=im.height,[cv,g]=mkC(w,h),b=(x,y,W,H,c)=>box(g,x,y,W,H,c);
  if(RELICS.sculpt(g,name,w,h)){decorated.set(im,cv);return cv}
  g.drawImage(im,0,0);g.globalCompositeOperation='source-atop';
  fade(g,0,0,w,h,'#fff3c62b','#180e2869');
  const data=g.getImageData(0,0,w,h),p=data.data;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const i=(y*w+x)*4;
   if(!p[i+3])continue;
   const lit=x===0||y===0||!p[i-1]||!p[i-w*4+3],dark=x===w-1||!p[i+7];
   const value=lit?40:dark?-30:((x*67+y*173+x*y*7)%13)-6;
   for(let j=0;j<3;j++)p[i+j]+=value;
  }
  g.putImageData(data,0,0);
  if(/crate|cont|box|drum|barrel|tank|machine/.test(name)){
   for(const y of [h*.26,h*.75]){
    b(0,y,w,3,ink);b(1,y,w-2,1,'#c08958');
    for(const x of [3,w-5])b(x,y,2,2,ivory);
   }
   if(/crate|box/.test(name))line(g,2,h-4,w-4,5,'#d29354',2);
   else for(let j=0;j<4;j++)line(g,3+j*4,h/2+2,6+j*4,h/2-2,j%2?gold:ink,2);
  }else if(/pillar|obelisk|column|dome|a_wall|a_well|sphinx|a_head|statue/.test(name)){
   for(const y of [h*.24,h*.83]){
    b(0,y,w,4,'#654043');b(0,y+1,w,2,gold);
    for(let x=2;x<w;x+=6)b(x,y+1,3,2,'#1c6269');
   }
   if(/wall|dome/.test(name)){
    for(let y=11;y<h;y+=11)for(let x=y%2*11;x<w;x+=22){
     b(x,y,21,1,'#55233666');b(x,y,1,10,'#51294052');
    }
    b(w*.3,h*.45,9,13,ink);b(w*.3+1,h*.45+1,7,10,gold);b(w*.3+4,h*.45,1,11,ink);
   }else if(/pillar|column|obelisk/.test(name)){
    for(let j=0;j<5;j++){
     const x=w/2,y=h*(.34+j*.09);b(x-2,y,5,1,ink);b(x+j%3-1,y-1,1,4,'#46c7cb');
    }
   }
  }else if(/tent|wagon|banner|rack|chair/.test(name)){
   for(let x=0;x<w;x+=6)line(g,x,h*.48,x+3,h*.55,ivory);
   b(0,h*.46,w,1,gold);b(0,h*.84,w,2,'#ffe09b9e');
  }else if(/tree|palm|rock|rib|skull|rubble/.test(name)){
   for(let j=0;j<w;j++){
    const x=j*37%w,y=(j*23+j*j)%h;
    b(x,y,4,2,'#26193554');b(x,y-1,3,1,'#fffbc26f');
   }
  }else if(name==='cover'){
   for(const y of [3,h-6]){b(1,y,w-2,3,ink);b(2,y,w-4,1,gold)}
   for(let x=4;x<w;x+=7)b(x,3,2,h-8,'#fff0c733');
  }else if(name==='door'){
   b(1,0,w-2,4,'#503741');b(3,3,w-6,2,'#eaac67');
   for(const x of [5,w-8]){b(x,4,2,h-6,'#362238');b(x,5,1,h-7,'#c98a5b')}
   b(9,9,w-18,18,ink);fade(g,10,10,w-20,16,'#496987','#d0ded3');
   b(w/2,10,2,16,ink);b(9,15,w-18,1,ink);
   b(w-11,38,5,3,gold);b(6,h-9,w-12,3,'#452235');
  }else if(/desk|table|counter|shelf|bar|cab|wardrobe/.test(name)){
   b(1,h*.35,w-2,2,'#ffc67da8');b(1,h*.35+2,w-2,2,'#25132686');
   for(let x=3;x<w;x+=13)b(x,h*.59,3,1,gold);
  }
  RELICS.finish(g,name,w,h);
  decorated.set(im,cv);return cv;
 }
 const names=new WeakMap();
 function identify(im){
  if(!im)return '';
  if(!names.has(im)){
   for(const group of [P2,ENV,PROP,SR.p||{},C2ENV]){
    for(const [k,v] of Object.entries(group)){
     if(v===im||Array.isArray(v)&&v.includes(im)){names.set(im,k);return k}
    }
   }
   names.set(im,'');
  }
  return names.get(im);
 }
 function object(im){return prop(im,identify(im))}
 function shade(obj){
  const im=obj.img,k=identify(im);
  if(!k||/scorp|lizard|worm|fire|banner|^ac$/.test(k))return;
  const x=obj.px+im.width/2,y=obj.py+im.height;
  ellipse(ctx,x+3,y-1,Math.max(3,im.width*.49),Math.min(6,2+(im.height>>5)),'#190f294d');
  if(/lamp|vend|brazier/.test(k))halo(ctx,x,obj.py+8,39,'#ffc26962');
 }
 // Camadas de fundo das cenas que não usam mapas.
 function overlook(w,h){
  const y=Math.round(h*.7);
  fade(ctx,0,y,w,h-y,'#38293e','#100e1a');
  for(let x=0;x<w;x+=36){
   box(ctx,x,y-12,2,15,ink);line(ctx,x,y+3,x+(x-w/2)*.55,h,'#130f1c');
   box(ctx,x,y-12,2,1,gold);
  }
  for(const u of [-12,-8,2,4,13,31,61])box(ctx,0,y+u,w,1,u<0?'#776073':'#191324');
  halo(ctx,w/2,y+3,53,'#a575f344');
 }
 function folio(x,y,w,h){
  ctx.save();
  for(const X of [x+8,x+w-8])for(const Y of [y+8,y+h-8]){
   const dx=X<x+w/2?1:-1,dy=Y<y+h/2?1:-1;
   line(ctx,X,Y,X+dx*38,Y,'#b48654');line(ctx,X,Y,X,Y+dy*33,'#b48654');
   for(const r of [3,6])ring(ctx,X+dx*6,Y+dy*6,r,r,'#d9a760');
   line(ctx,X+dx*17,Y,X,Y+dy*17,'#bf8554');
  }
  halo(ctx,x+18,y+h-18,85,'#e88b4360');
  halo(ctx,x+w-10,y+12,73,'#ffc46f47');
  ctx.restore();
 }
 function travel(w,hz,off,night){
  const c=night?'#141628':'#56283e';
  for(let j=0;j<3;j++){
   const y=hz-43-j*18;
   box(ctx,(w*1.3-(off*.09+j*127)%(w*1.3)),y,59,2,'#ffdeac39');
  }
  for(let x=-Math.round(off*.32%55);x<w;x+=55){
   box(ctx,x,hz-44,3,46,c);box(ctx,x-5,hz-40,13,2,c);
   cord(ctx,x,hz-38,x+55,hz-38,7,c);
  }
  for(let x=-Math.round(off*.17%180);x<w;x+=180){
   for(let i=0;i<8;i++){
    const u=x+i*24,y=hz-7-(i*17%23);
    box(ctx,u,y,20,hz-y,c);
    for(let j=0;j<4;j++)box(ctx,u+3+j*4,y+4,2,3,j%2?gold:'#ab6960');
   }
  }
 }
 // Silhuetas reutilizam as rochas, árvores e ruínas de Psico em três planos.
 const cliffs=[];
 function vista(i){
  if(cliffs[i])return cliffs[i];
  const [c,g]=mkC(194,138),rng=prng(779+i);
  g.imageSmoothingEnabled=false;
  const half=52+i*8;
  for(let x=-half;x<=half;x++){
   const k=1-Math.abs(x)/half,y=54+Math.round(4*Math.sin(.09*x+i)+rng()*3);
   const depth=Math.round(6+k*(35+11*Math.cos(x*.16)+9*Math.sin(x*.37))+rng()*7);
   g.drawImage(C2ENV.t1,150+x,292,1,52,97+x,y,1,depth);
   g.drawImage(C2ENV.t1,180+x,85,1,11,97+x,y-6,1,8);
   if(rng()<.08){
    g.fillStyle='#497461';g.fillRect(97+x,y,1,9+rng()*18|0)
   }
  }
  for(let j=0;j<14;j++){
   const x=Math.round(97+(rng()-.5)*half*1.6),h=Math.round(12+28*rng());
   g.drawImage(j%5===i?C2ENV.column:C2ENV['tree'+(j%2)],x-9,53-h,18,h)
  }
  g.globalCompositeOperation='source-atop';g.fillStyle=['#34656499','#20475e88','#2c586455'][i];g.fillRect(0,0,194,138);
  return cliffs[i]=c
 }
 function gulf(w,h,t){
  if(!C2ENV.t1||!C2ENV.column||!C2ENV.tree1)return;
  ctx.save();
  for(let i=0;i<3;i++){
   const stride=257+i*83,shift=Math.floor(cam.x*(.14+i*.12)+t*.025+i*91);
   ctx.globalAlpha=.52+.13*i;
   for(let x=-((shift%stride+stride)%stride);x<w;x+=stride){
    const y=Math.round(h*[.21,.6,.88][i]-35-cam.y*.06+4*Math.sin(t*.017+i));
    ctx.drawImage(vista(i),x,y,114+28*i,81+20*i)
   }
  }
  ctx.restore()
 }
 function edge(cv,key){
  if(!cv||baked.has(cv))return cv;
  const g=cv.getContext('2d'),w=cv.width,h=cv.height;
  g.save();
  if(key==='t_wall'||key==='t_wallw'){
   for(let x=0;x<w;x+=64){
    box(g,x,0,6,h,'#100d1b');box(g,x+1,0,2,h,'#483243');
    for(let y=0;y<h;y+=32){
     box(g,x,y,6,5,'#382439');box(g,x+2,y+1,2,1,'#a87143');
    }
   }
  }else if(key==='t_sea'){
   for(let i=0;i<48;i++)box(g,i*23%w,i*19%h,2+i%15,1,'#70c5d756');
  }else{
   fade(g,0,0,w,h,'#100e1bfa','#222139cf');
   for(let i=0;i<4;i++){
    const y=14+i*29;
    for(let j=0;j<7;j++){
     const x=8+j*17;
     box(g,x,y,9,14,ink);box(g,x+1,y+1,7,11,(j*7+i*3)%5?'#34314c':'#bb7951');
     box(g,x,y+4,9,1,ink);box(g,x+4,y,1,14,ink);
    }
   }
   halo(g,55,54,62,'#da845139');
  }
  g.restore();baked.set(cv,[]);return cv;
 }
 return {draw,bake,prop,object,shade,overlook,folio,travel,gulf,edge};
})();
