/* Regalia de Aetheria. Silhuetas em pixel art, articulações em coordenadas
   da quadra. As placas são rasterizadas uma vez, inclusive a versão partida. */
const Regalia=(()=>{
 const {round:R,cos,sin,PI}=Math,{line,px,ring}=LUZ;
 const atlas=new Map(),dark='#210f20',wine='#542032',red='#a83f27',gold='#e68929',sun='#ffce52',ivory='#ffefac';
 function sprite(key,w,h,fn){
  if(!atlas.has(key)){
   const [c]=mkC(w,h);inner(c,()=>fn(),0);atlas.set(key,c)
  }
  return atlas.get(key)
 }
 // Preenchimento por linhas. O recorte dos chifres fica nítido também em close.
 function poly(c,...v){
  const Y=v.filter((_,i)=>i%2);
  for(let y=Math.min(...Y);y<Math.max(...Y);y++){
   const xs=[];
   for(let i=0,j=v.length-2;i<v.length;j=i,i+=2){
    const a=v[i+1],b=v[j+1];
    if((a>y)!==(b>y))xs.push(R(v[i]+(y-a)*(v[j]-v[i])/(b-a)))
   }
   xs.sort((a,b)=>a-b);
   for(let n=0;n<xs.length;n+=2)px(xs[n],y,xs[n+1]-xs[n],1,c)
  }
 }
 function mirror(fn){
  for(const s of [-1,1]){ctx.save();ctx.scale(s,1);fn(s);ctx.restore()}
 }
 function plate(r,rage){
  return sprite('scale'+r+rage,2*r+6,2*r+6,()=>{
   ctx.translate(r+3,r+3);const h=Math.ceil(r*.78);
   mirror(()=>{
    poly(dark,0,-h+5,r,-h+1,r+2,1,r-2,h-3,0,h+3);
    poly(rage?'#7c2430':red,0,-h+7,r-1,-h+3,r,1,r-3,h-4,0,h+1);
    poly(rage?'#d83d23':gold,0,-h+8,r-2,-h+4,r-3,0,0,h-2);
    poly(rage?'#ff9530':sun,0,-h+8,r-3,-h+4,r-5,-2,0,h-5);
    if(r>10){
     poly(rage?'#e14126':'#bd551e',r-3,-4,r-7,4,3,8,12,0);
     px(2,1,5,1,ivory)
    }
    poly(rage?'#ffdb50':ivory,0,h-6,r-3,-3,r-3,-1,0,h-4);
    if(r>8){poly(wine,r-2,-6,r+3,-10,r,0,r-3,2);poly(gold,r,-6,r+2,-8,r,-2)}
   })
  })
 }
 function trail(a,b,c,r,q,rage){
  const N=Math.max(3,Math.ceil((dist(...a,...b)+dist(...b,...c))/Math.max(4,q*.67)));
  for(let i=0;i<=N;i++){
   const u=i/N,v=1-u,at=k=>R(a[k]*v*v+2*b[k]*v*u+c[k]*u*u);
   const im=plate(R((r*v+q*u)/2)*2,rage);
   const tangent=k=>(b[k]-a[k])*v+(c[k]-b[k])*u;
   ctx.save();ctx.translate(at(0),at(1));ctx.rotate(Math.atan2(-tangent(0),tangent(1)));
   ctx.drawImage(im,-im.width/2,-im.height/2);ctx.restore()
  }
 }
 function crest(stage,rage,mouth){
  return sprite('crest'+stage+rage+mouth,146,140,()=>{
   ctx.translate(73,72);
   mirror(()=>{
    // Lâminas em leque, espigão de marfim e falhas no bordo da juba.
    for(let i=0;i<5;i++){
     ctx.save();ctx.translate(18,-24+9*i);const L=[45,39,48,39,31][i],H=[-20,-8,-8,0,8][i];
     poly(dark,0,0,17,-4,L,H,32,H+7,25,13,0,21);
     poly(rage?'#8b1a2d':wine,0,1,16,-2,L-4,H+2,30,H+7,24,12,0,18);
     poly(rage?'#ed4d1a':red,7,0,18,-2,L-5,H+2,24,7,16,14);
     poly(gold,6,0,20,-2,L-3,H+1,25,3,14,8);
     poly(sun,15,0,L-4,H+1,27,1,16,3);
     px(18,0,4,1,ivory);ctx.restore()
    }
    poly(dark,12,-8,19,-30,37,-39,51,-65,48,-33,35,-17,28,-6);
    poly('#9c5440',15,-9,20,-29,39,-39,50,-61,46,-34,29,-9);
    poly('#efb067',19,-21,40,-40,49,-57,41,-32,24,-18);
    poly('#ffe7ab',21,-28,38,-38,49,-58,41,-36,22,-23);
    for(let i=0;i<3;i++)poly(wine,21+6*i,-27-4*i,36+4*i,-22-5*i,30+5*i,-22-5*i);
   });
   ctx.drawImage(DRG.heads[mouth],-44,-43);
   mirror(s=>{
    // Sobrancelhas, presas e escamas das bochechas.
    poly(dark,2,-6,20,-9,32,-19,25,-4,7,5);
    poly(red,3,-6,22,-11,30,-16,23,-5,8,3);
    poly(sun,3,-8,18,-11,29,-16,17,-6,8,-2);
    poly(ivory,4,-8,29,-16,18,-10,8,-6);
    poly(wine,19,7,36,-2,30,10,21,16,15,14);
    poly(gold,19,7,34,0,28,8,16,13);
    poly(sun,19,7,34,0,21,9);
    poly(dark,16,16,22,12,21,24,14,32);
    poly('#f4bc82',17,16,21,14,19,24,15,29);
    poly('#fff5ca',17,16,20,15,16,26);
    if((stage>0&&s===-1)||stage>1){
     poly(dark,25,-17,16,-13,21,-12,13,-6,24,-12,20,-13);
     poly('#ff8544',25,-17,18,-13,21,-13)
    }
    if(rage){
     poly('#ff6016',22,7,31,4,25,8,29,9,20,14,25,9);
     px(26,6,3,1,ivory)
    }
   });
   // Três escamas físicas se desprendem na defesa da barreira.
   for(const [i,x] of [-20,20,0].entries()){
    ctx.save();ctx.translate(x,x?-24:-32);
    if(i<stage){
     poly(dark,-7,-3,0,1,5,-6,8,-1,0,12);
     poly(rage?'#ff9325':'#e04d21',-5,0,0,3,5,-4,0,8);px(0,3,1,5,sun)
    }else{
     poly(dark,-10,0,0,-18,10,0,0,14);
     poly(gold,-8,0,0,-15,8,0,0,11);
     poly(ivory,-8,0,0,-15,0,8);
     poly(wine,-5,0,0,-11,5,0,0,8);
     poly(x?'#ffdf64':'#58e7a9',-3,0,0,-8,3,0,0,6);px(-1,-3,2,3,'#ffffde')
    }
    ctx.restore()
   }
  })
 }
 function wing(k,rage){
  return sprite('wing'+k+rage,182,122,()=>{
   ctx.drawImage(DRG.wings[k],17,6);
   const b=34-(k*5);
   poly(dark,20,b+1,2,b-19,60,b-1,101,b-5,98,b+5,54,b+7);
   poly(red,20,b,6,b-16,60,b,99,b-4,96,b+3,54,b+6);
   poly(sun,20,b-3,6,b-16,62,b,101,b-4,60,b+3);
   poly(ivory,6,b-16,34,b-6,17,b-10);
   // Nervuras da membrana e borda lascada.
   const g=ctx.createLinearGradient(0,0,0,116);
   g.addColorStop(0,rage?'#ff782768':'#ffbb4829');g.addColorStop(.74,rage?'#e4211279':'#9a203845');g.addColorStop(1,'#270f2896');
   ctx.globalCompositeOperation='source-atop';px(0,0,182,122,g);
   for(let i=0;i<14;i++){
    const X=20+i*6,Y=b+6-Math.floor(i/4);
    line(99,b+4,X,Y+58,1,rage?'#ff7927':'#de7a29',.37);
    line(X,Y+22,X-7,Y+38,1,'#491129',.4)
   }
   ctx.globalCompositeOperation='source-over'
  })
 }
 function claw(sc,a){
  const C=DRG.claw[a.big>1.8?2.1:a.big>1.2?1.6:1],x=R(a.tx-C.width/2),y=R(a.ty-a.lift-C.height*.45);
  if(!sc.erase){ctx.drawImage(C,x,y);return}
  const u=clamp(sc.erase.t/55,0,1),X=x+R(C.width*u);
  if(u<1)ctx.drawImage(C,X-x,0,x+C.width-X,C.height,X,y,x+C.width-X,C.height);
  for(let i=0;i<31;i++){
   const v=(i*23+sc.erase.t*1.8)%31;
   px(X-v*1.6,y+(i*19)%C.height-v*.44,1+i%3,2,i%3?'#d496ff':'#fffafe')
  }
  glow(X,y+31,36,'#ca4fff',.85)
 }
 function appendage(sc,x,y){
  const a=D.arm,attack=a&&(a.side||1);
  for(const s of [-1,1]){
   const use=attack===s&&!D.gone,tx=use?a.tx:x+s*(63+sin(D.wing)*3),ty=use?a.ty-a.lift:y+49+sin(D.wing+s)*4;
   if(D.gone&&s===sc.lostSide){glow(x+s*43,y+11,18,'#a644ff',.58);continue}
   const elbow=[(tx+x)/2+s*(use?54:42),Math.min(y+25,ty-15)];
   const dest=[tx,ty-(use?12:5)];
   if(use&&sc.erase){const u=clamp(sc.erase.t/55,0,1);dest[0]+=u*(x+s*39-tx);dest[1]+=u*(y-ty)}
   trail([x+s*37,y+3],elbow,dest,14,10,sc.enraged);
   if(use){if(!D.armTop)claw(sc,a)}
   else ctx.drawImage(DRG.claw[1],R(tx-18),R(ty-11))
  }
 }
 function beast(sc){
  dragonInit();ctx.save();
  const t=G.t,br=D.still?0:sin(t*.052)*2,x=R(D.x),y=R(D.y+br),X=R(D.hx+(sc.flinch?sin(sc.flinch*1.4)*2:0)),Y=R(D.hy);
  const rage=sc.enraged,swing=sc.hz.find(h=>h.k==='tail'),s=swing?-swing.dir:1;
  if(!D.fly)dragonShadow(D,Math.max(182,y+80));
  const u=swing?clamp(swing.t/swing.tele,0,1):0;
  const tip=[swing?.sx??(x+s*(142+8*sin(t*.032))*(1-u)+(s<0?-20:580)*u),
    (y+36+9*sin(t*.061))*(1-u)+(swing?swing.y-4:0)*u];
  trail([x+s*30,y+14],[x+s*137,y-45+u*95],tip,12,6,rage);
  ctx.drawImage(DRG.spade,R(tip[0]-17),R(tip[1]-15));
  if(swing&&swing.sx!=null){
   line(tip[0],tip[1],tip[0]+s*41,tip[1]-6,3,'#ffb94d',.86);
   line(tip[0],tip[1]+4,tip[0]+s*61,tip[1]+9,1,'#fff1a5',.76)
  }
  mirror(side=>{
   const v=D.still?0:(sin(D.wing+.31*side)+1)/2;
   ctx.translate(side*x,y);ctx.scale(-1,1);
   ctx.rotate(D.still?-.23:(v-.5)*.18);
   ctx.drawImage(wing(Math.min(3,Math.floor(v*4)),rage),-183,-91+R((1-v)*8));
   ctx.drawImage(DRG.claw[1],-64,19)
  });
  ctx.drawImage(DRG.body,x-62,y-46);
  appendage(sc,x,y);
  const bend=sin(D.wing*.5)*12;
  trail([x,y-13],[x+bend,y+(Y-y)*.27],[X,Y-15],20,14,rage);
  ctx.drawImage(crest(sc.scales||0,rage,R(3*D.mouth)),X-73,Y-72);
  if(sc.opening&&!G.cut){
   const p=RM?0:R(1.4*sin(t*.18));
   for(const u of [-1,1]){
    const e=X+u*(23+p);
    for(let i=0;i<6;i++)px(e+u*i,Y-12+i,2,2,'#95ffff')
   }
   glow(X,Y-28,22,'#72fff1',.33)
  }
  for(const side of [-1,1]){
   const e=X+side*14,blink=D.eyeA<.45||sc.flinch>9;
   if(blink){
    px(e-7,Y,14,4,wine);line(e-side*6,Y+4,e+side*7,Y,2,dark);
    if(D.still&&D.eyeA>0)px(e-6,Y+2,12,1,'#73ffdd')
   }
   else{
    const eye=rage?'#ff4718':'#22ffc2';
    if(rage)px(e-4,Y,9,4,'#ff681f');
    const look=R(clamp((P.x-X)*.025,-3,3));
    px(e+look-1,Y-1,2,5,dark);px(e+look-2,Y-1,2,1,'#ffffff');
    ctx.globalCompositeOperation='lighter';glow(e,Y+1,D.eye?24:15,eye,D.eye?.87:.54);ctx.globalCompositeOperation='source-over'
   }
  }
  if(rage){
   for(const s of [-1,1]){
    const h=X+37*s;
    glow(h,Y-4,23,'#ff4222',.38);glow(x+s*54,y+14,33,'#ef3a23',.32);
    for(let j=0;j<6;j++){
     const v=(t+j*9)%53;
     px(h+s*(v*.31+3*cos(t*.17+j)),Y-v,1,2,j%2?'#ffc74a':'#ff793a')
    }
   }
  }
  if(sc.opening){
   glow(X,Y+22,32,'#59f6eb',.33);
   for(const i of [-1,1])for(const j of [-1,1])line(X+22*i,Y+18,X+29*i,Y+18+j*6,2,'#bdfff7')
  }
  if(sc.jaw>0||sc.hz.some(h=>h.k==='lane'&&h.t>4&&h.t<h.tele+h.act)){
   ctx.globalCompositeOperation='lighter';glow(X,Y+26,36,'#ff651c',.74);
   for(let i=0;i<14;i++){
    const v=1-(t+i*7)%32/32,a=i*4+t*.06;
    px(X+cos(a)*v*32,Y+26+sin(a)*v*17,2,2,'#ffd780')
   }
   ctx.globalCompositeOperation='source-over'
  }
  for(const h of sc.hz)if(h.k==='lane'&&h.t>=h.tele)LUZ.ray(X,Y+26,h.x+h.w/2,Math.max(Y+28,h.y+15),true);
  ctx.restore()
 }
 return {beast,claw,poly,sprite}
})();
