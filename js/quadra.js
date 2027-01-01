/* Ginásio de Meiryo. A brecha no teto, os danos e o que sobrou do piso
   acompanham a mesma quadra até a inspeção livre do epílogo. */
const Quadra=(()=>{
 const {sprite,poly}=Regalia,{line,px,ring}=LUZ,{sin,cos,PI,round:R}=Math;
 function roof(cold){
  const rng=prng(246);
  const g=ctx.createLinearGradient(0,0,0,109);
  g.addColorStop(0,cold?'#313054':'#873557');g.addColorStop(.63,cold?'#957597':'#ff9860');g.addColorStop(1,cold?'#e49e91':'#ffe496');
  ctx.beginPath();
  for(let i=0;i<=32;i++){
   const u=i/32;ctx.lineTo(R(100+u*365),R(16+sin(PI*u)*91+rng()*23))
  }
  ctx.lineTo(492,0);ctx.lineTo(72,0);ctx.closePath();ctx.save();ctx.clip();
  px(60,0,445,135,g);
  for(let i=0;i<100;i++)px(100+rng()*366,rng()*86,rng()*54,1+rng()*3,i%2?'#ffe09c38':'#67294740');
  for(let i=0;i<21;i++){
   const X=112+16*i,Y=43+rng()*45;
   px(X,Y,18,72,'#64405a');px(X+1,Y+1,4,72,'#915764');px(X+7,Y-4,8,6,'#634059');px(X+9,Y-8,1,7,'#4d344b');
   for(let j=0;j<20;j++)px(X+7+(j%3)*3,Y+3+Math.floor(j/3)*5,2,3,rng()>.6?'#ffc58a':'#412941')
  }
  for(let i=0;i<16;i++){
   const X=72+i*26,Y=75+rng()*30;
   px(X,Y,28,58,'#39223b');px(X,Y,28,2,'#ee8357');
   for(let j=0;j<4;j++)px(X+2,Y+4+j*6,20,3,j%2?'#563149':'#6a3545')
  }
  ctx.restore();
  for(let s of [1,-1]){
   ctx.save();ctx.translate(s>0?0:560,0);ctx.scale(s,1);
   for(let i=0;i<3;i++){
    const x=73+i*46,y=[2,34,66][i];
    poly('#231726',x-47,0,x-27,0,x+24,y+28,x+22,y+44);
    line(x-46,0,x+23,y+39,2,'#734044');line(x-28,0,x+24,y+29,2,'#d17b58');
    line(x+14,y+28,x+16,y+46,1,'#271526');line(x+14,y+43,x+4,y+50,1,'#180f22')
   }
   const b=s>0?34:12;
   poly('#251622',60,0,245,b,237,b+6,241,b+12,70,18);
   line(70,2,244,b+1,2,'#be6043');line(65,10,237,b+10,2,'#69333b');
   for(let j=0;j<12;j++)px(80+j*14,9+(b-8)*j*.083,2,2,'#be6746');
   for(let j=0;j<28;j++){
    const x=123+rng()*121,y=116-Math.pow((x-240)*.047,2)*.78;
    const w=5+rng()*11,h=7+rng()*10;
    poly('#321b25',x-w,y,x-w*.5,y-h,x+w,y-h*.68,x+w,y+6);
    poly('#885151',x-w+1,y,x-w*.5,y-h+1,x+w,y-h*.66,x+1,y);
    line(x-w*.5,y-h,x+w,y-h*.68,1,'#ffa358')
   }
   ctx.restore()
  }
 }
 function wreck(){
  const rng=prng(233);
  // As tábuas se soltam em lascas, perpendiculares à frente de impacto.
  for(let i=0;i<44;i++){
   const a=i*2.4,r=76+rng()*75;
   let x=280+cos(a)*58,y=162+sin(a)*22;
   for(let j=0;j<5;j++){
    const k=62+(r-62)*(j+1)*.2,X=280+cos(a)*k+rng()*7,Y=162+sin(a)*k*.48+rng()*6;
    line(x,y,X,Y,j<2?4:2,'#21152e');line(x,y+1,X,Y+1,1,i%3?'#b07269':'#e699ff');x=X;y=Y
   }
  }
  for(let j=44;j>=1;j--){
   const x=280,y=163-j*.13,w=R(j*2.25),c=j>40?'#392033':j>36?'#8b4754':j>29?'#512743':j>23?'#361936':'#160e25';
   for(let i=0;i<2;i++)ring(x,y+i,w,.45,c,1,0,2*PI,3)
  }
  for(let i=0;i<118;i++){
   const a=i*2.4,r=73+rng()*34,x=280+cos(a)*r,y=161+sin(a)*r*.46,w=6+rng()*18,h=rng()*10+5;
   ctx.save();ctx.translate(R(x),R(y));ctx.rotate(rng()*.53-.26);
   poly('#1c1224',0,0,w,-h,w-2,1,-1,6);
   poly(i%4?'#71404a':'#aa645d',1,-1,w-1,-h+1,w-2,-h+4,1,2);
   line(0,-1,w-1,-h,1,i%5?'#f2ab7e':'#ffc3ff');
   if(i%4===0)line(1,0,-4,-h,2,'#ffc4ff');ctx.restore()
  }
  for(let i=0;i<190;i++){
   const a=2.41*i,r=rng()*72;
   px(280+cos(a)*r,163+sin(a)*r*.41,rng()*8+1,1,i%13===0?'#bd62ce':i%3?'#46203c':'#622747')
  }
  for(let i=0;i<8;i++)ring(280,163,i*6,.42,i%2?'#c755fb':'#7d3476',.8,i,i+1.2,1)
 }
 function floor(sc){
  const cold=sc.crater,awake=sc.phase===4||cold;
  ctx.drawImage(sprite('gym'+cold,560,330,()=>{
   ctx.drawImage(MeiryoArt.bg('gym',true),0,0);roof(cold);
   const rng=prng(14);
   for(let i=0;i<600;i++){
    const x=R(rng()*560),y=R(129+rng()*201);
    px(x,y,rng()*22,1,i%3?'#e1976426':'#26152840')
   }
   for(let i=0;i<82;i++){
    const x=R(rng()*560),y=R(130+rng()*24);
    px(x,y,1+rng()*8,1,'#381d2a');px(x+1,y-1,rng()*4,1,'#f19872')
   }
   for(let i=0;i<7;i++)poly(cold?'#ebadff0c':'#ffbd7310',80+51*i,43,91+51*i,42,215+42*i,326,129+42*i,325)
  }),0,0);
  Rupture.scars(sc);
  if(sc.crack)rift(280,10,420*sc.crack,sc.crack,'#ffd23a','#f2c230',false,7);
  if(cold){
   ctx.drawImage(sprite('crater',560,330,wreck),0,0);
   glow(280,161,89,'#ab3cdc',.26+.06*sin(G.t*.06));
   for(let j=0;j<24;j++){
    const u=(j*47+G.t*.66)%60;
    px(279+sin(j*7)*74+cos(j+u*.05)*3,166+cos(j*7)*26-u,1,2,u>36?'#9455cf92':'#ffcbfd')
   }
  }else{
   for(const [x,y] of FIRES)LUZ.flame(x,y,(y<140?.94:.62)*(sc.enraged?1.37:1));
   if(sc.enraged)glow(D.x,D.y,153,'#ff3925',.33)
  }
  if(awake){
   for(let j=0;j<10;j++){
    const x=43+j*51,y=122+(j*47)%34;
    px(x,y,6,2,'#4e1d4d');glow(x,y,22,'#a250e0',.33)
   }
   for(const [x,y,k] of COVERS){
    if(k==='p'&&!cold)continue;
    for(let j=0;j<6;j++){
     const X=x+(k==='p'?3:8)*j,Y=y+28+j%2*6;
     px(X,Y,18,6,'#281325b8');line(X,Y-3,X+14,Y,4,'#562d37');line(X,Y-5,X+14,Y-2,1,'#bd7855')
    }
   }
  }
  drawAccess.side(sc,297,false,G.name==='yard'&&sc.phase===2?'SAÍDA':'','outside');
  if(G.name!=='yard')return;
  if(sc.phase===2)glow(16,283,43,'#97fff4',.44);
  Executor.fire(sc);
  if(sc.ball){
   const {x,y,z}=sc.ball;
   px(x-6,y,13,2,'#2f1422bc');
   ctx.drawImage(sprite('ball',16,16,()=>{
    for(let i=0;i<7;i++)ring(8,8,7-i,1,i<1?'#582b33':i<3?'#ea9d2f':'#fff4bf',1,0,6.3,2);
    for(let i=0;i<3;i++)ring(8,8,5,1,'#2966a0',1,i*2.1,i*2.1+1.2,3)
   }),R(x-8),R(y-14-z))
  }
 }
 function overlay(sc){
  const v=sc.voto,cx=R(VIEW.w*(v&&!v.done&&VIEW.w>=300?.66:.5)),cy=R(VIEW.h*(VIEW.w<300?.38:.53));
  if(v&&!v.done){
   const C=v.win?'#97fff0':'#f6d7ff';
   ctx.save();
   for(let i=0;i<4;i++)ring(cx,cy,23+i,1,'#170e2d',.68,0,6.29,3);
   ring(cx,cy,24,1,C,.75,0,6.29,2);
   if(!v.pressed){
    ring(cx,cy,Math.max(1,v.r),1,'#210a2f',.64,0,6.29,4);
    ring(cx,cy,Math.max(1,v.r),1,v.win?'#a1ffda':'#d899ff',.98,0,6.29,2)
   }
   for(let i=0;i<4;i++){
    const a=i*PI/2;
    line(cx+cos(a)*20,cy+sin(a)*20,cx+cos(a)*28,cy+sin(a)*28,2,C)
   }
   if(v.flash)glow(cx,cy,36,'#df99ff',v.flash/13);
   text(v.judge?v.judge.s:TOUCH?(v.win?'TOQUE':'GOLPE'):'Z / C',cx,cy-3,v.judge&&!v.judge.ok?'#ff997d':C,1,'c');
   if(TOUCH&&!v.judge&&!v.win)text('OU PULSO',cx,cy+5,C,1,'c');
   px(cx-52,cy+58,104,22,'#160b27d6');
   for(let i=0;i<9;i++){
    const x=cx-40+i*10,y=cy+65;
    const c=v.res[i]?'#acfff5':v.res[i]===false?'#c8596c':i===v.beat?'#fff0b4':'#594466';
    for(let j=-3;j<=3;j++)px(x-3+Math.abs(j),y+j,7-2*Math.abs(j),1,c)
   }
   text(v.n<3?'VOTO  '+v.n+' / 3':v.n+' / 9    '+G.tenLabel,cx,cy+71,C,1,'c');ctx.restore()
  }
  if(sc.protecting){
   const h=sc.haru,d=dist(P.x,P.y,h.x,h.y),x=clamp(h.x-cam.x,25,VIEW.w-25),y=clamp(h.y-cam.y-51,68,VIEW.h-38);
   px(cx-73,46,146,15,'#1d112bec');
   px(cx-68,57,136*(1-sc.rescue.t/sc.rescue.max),2,'#ffba74');
   text(d>43?'CORRA ATÉ HARU':TOUCH?'ESQUIVA!':'X  PROTEJA HARU',cx,49,'#fff2ac',1,'c');
   if(h.x-cam.x<0)text('< HARU',x,y,'#bafff1',1,'c')
  }
  if(!G.cut&&sc.phase===2&&sc.haru.down){
   const h=sc.haru,X=h.x-cam.x,Y=h.y-cam.y;
   if(X<17||X>VIEW.w-17)text(X<17?'< HARU':'HARU >',clamp(X,24,VIEW.w-24),clamp(Y-44,62,VIEW.h-25),'#fff196',1,'c')
  }
  if(!G.cut&&sc.phase===4&&!P.dead){
   CombateMeiryo.gauge(sc);
   for(let i=0;i<sc.chain;i++){
    const x=P.x-cam.x+(i-(sc.chain-1)*.5)*8,y=P.y-cam.y-48;
    px(x-2,y-2,5,5,'#562362');px(x-1,y-2,3,5,'#ffc6ff');px(x-2,y,5,1,'#ffffff')
   }
  }
 }
 return {floor,overlay}
})();
