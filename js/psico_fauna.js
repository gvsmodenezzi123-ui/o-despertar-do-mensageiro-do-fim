/* Os oito habitantes das trilhas usam defesa, hitstop, recuo, XP e itens
   da campanha. Os avisos guardam as coordenadas do início do golpe. */
const Fauna=(()=>{
 const {round:R,sin,cos,abs,min,max,atan2}=Math;
 const types={
  ambar:{n:'Escaravelho',hp:10,r:11,dmg:9,xp:6,c:'#ffb744',range:108,prep:33,sp:.74,cd:72},
  asa:{n:'Morcego do eco',hp:6,r:10,dmg:6,xp:4,c:'#e298ff',range:72,prep:26,sp:1.08,cd:88},
  basalto:{n:'Golem de basalto',hp:17,r:15,dmg:14,xp:10,c:'#ffa952',range:52,prep:47,sp:.52,cd:94},
  brasa:{n:'Salamandra',hp:9,r:12,dmg:8,xp:6,c:'#ff6931',range:125,prep:32,sp:.74,cd:91},
  geada:{n:'Lobo da geada',hp:10,r:12,dmg:9,xp:7,c:'#8decff',range:94,prep:27,sp:1.2,cd:76},
  espora:{n:'Sapo de esporos',hp:8,r:11,dmg:5,xp:5,c:'#a9ed52',range:112,prep:38,sp:.64,cd:108},
  raio:{n:'Medusa celeste',hp:9,r:11,dmg:10,xp:7,c:'#61efff',range:136,prep:41,sp:.76,cd:116},
  raiz:{n:'Ancião da mata',hp:15,r:14,dmg:10,xp:9,c:'#e6cf66',range:102,prep:38,sp:.5,cd:100}
 };
 Object.assign(C2E,types);
 function spawn(sc){
  const rng=prng(sc.wild.seed+sc.R.visit);sc.wards=[];sc.casts=[];
  for(const [x,y,kinds,index]of sc.wild.packs){
   const list=kinds.split(' ');
   for(const [i,k]of list.entries()){
    const ward=i===0&&index!=null;
    if(ward&&sc.loot['a'+index])continue;
    const p=Passos.near(sc,x+i*38-(list.length-1)*19,y+(i?14:-4));if(!p)continue;
    const e=c2Spawn(sc,k,p.x,p.y,rng);
    e.cw=42;e.ward=ward;e.t=0;e.phase=rng()*6;e.struck=false;e.retreat=false;e.back=null;
    if(ward){
     e.hp=e.max=R(e.hp*1.65);e.r+=2;sc.wards[index]=e
    }
   }
  }
 }
 function prepare(sc,e){
  const a=atan2(P.y-e.y,P.x-e.x);
  e.ax=cos(a);e.ay=sin(a);e.tx=P.x;e.ty=P.y;e.st='prep';e.t=0;e.struck=false;
  e.sx=e.x;e.sy=e.y;
  if(e.k==='geada'||e.k==='ambar'){
   const d=e.k==='geada'?114:128;
   for(let j=3;j<d;j+=3){
    const x=e.x+j*e.ax,y=e.y+j*e.ay;
    if(blocked(x,y,sc))break;
    e.tx=x;e.ty=y
   }
  }
  sfx.danger()
 }
 function strike(sc,e){
  const {x,y,ax,ay,tx,ty,k}=e,T=types[k],a=atan2(ay,ax);
  const cast=(u,v,r,duration,delay=0,opt={})=>{
   if(blocked(u,v,sc)||!Passos.clear(sc,x,y,u,v))return;
   sc.casts.push({x:u,y:v,r,k,t:-delay,T:duration,dmg:T.dmg,c:T.c,hit:false,...opt})
  };
  e.st='act';e.t=0;
  switch(k){
   case 'brasa':
    for(const b of [-.32,0,.32])cast(x,y,9,55,0,{vx:cos(a+b)*3.15,vy:sin(a+b)*3.15});
    sfx.thud(.6);break;
   case 'asa':cast(x,y,86,32);sfx.fizzle();break;
   case 'basalto':
    cast(x,y,62,21);sfx.boom();shake(3,10,0,1);
    burst(x,y,17,[T.c,'#b38066','#645458'],2.4,18,2);break;
   case 'espora':cast(tx,ty,29,142);sfx.fizzle();break;
   case 'raio':
    for(const j of [0,1,-1])cast(tx-ay*34*j,ty+ax*34*j,17,14,abs(j)*17);
    sfx.glass();break;
   case 'raiz':
    for(let j=1;j<=6;j++)cast(x+ax*j*21,y+ay*j*21,15,26,j*5);
    sfx.thud(.8);break;
   default:sfx.thud(.8)
  }
 }
 function recover(e){e.st='rec';e.t=0;e.cd=types[e.k].cd}
 function ai(sc,e){
  const T=types[e.k],D=dist(P.x,P.y,e.x,e.y),[u,v]=e.home;
  if(D>265&&e.st==='idle'&&dist(e.x,e.y,u,v)<32)return;
  e.t++;if(e.hitT)e.hitT--;e.mv=0;
  if(abs(e.vx)+abs(e.vy)>.05){move(e,e.vx,e.vy,sc);e.vx*=.78;e.vy*=.78}
  if(e.stun>0){e.stun--;return}
  if(e.st==='prep'){
   if(e.t>=T.prep)strike(sc,e);
   return
  }
  if(e.st==='act'){
   if(e.k==='ambar'||e.k==='geada'){
    const speed=e.k==='ambar'?4.4:5.2,d=dist(e.x,e.y,e.tx,e.ty);
    const x=e.x,y=e.y;
    move(e,(e.tx-x)*min(1,speed/(d||1)),(e.ty-y)*min(1,speed/(d||1)),sc);
    if(e.k==='geada'&&e.t%3===0)sc.casts.push({x,y,k:e.k,r:11,t:0,T:42,c:T.c,dmg:4});
    if(!e.struck&&dist(e.x,e.y,P.x,P.y)<e.r+7&&Passos.clear(sc,e.x,e.y,P.x,P.y)){
     hurt(T.dmg,e.x,e.y);e.struck=true
    }
    if(d<=speed||e.t>35||dist(e.x,e.y,x,y)<.6)recover(e)
   }else if(e.t>=17)recover(e);
   return
  }
  if(e.st==='rec'){if(e.t>=23)e.st='idle';return}
  if(e.cd>0)e.cd--;
  const leash=e.ward?142:205;
  if(dist(e.x,e.y,u,v)>leash||D>188)e.retreat=true;
  if(dist(e.x,e.y,u,v)<18)e.retreat=false;
  if(e.retreat){
   const a=atan2(v-e.y,u-e.x);
   move(e,cos(a)*1.25,sin(a)*1.25,sc);e.face=cos(a)<0?-1:1;e.mv=1;
   if(e.t%40===0&&dist(e.x,e.y,u,v)>40&&!Passos.clear(sc,e.x,e.y,u,v))e.back=Passos.plan(sc,e,u,v)[0]
   if(e.back){
    const b=atan2(e.back.y-e.y,e.back.x-e.x);
    move(e,cos(b)*1.6,sin(b)*1.6,sc);if(dist(e.x,e.y,e.back.x,e.back.y)<4)e.back=null
   }
   return
  }
  if(D>178)return;
  e.face=P.x>e.x?1:-1;
  if(!e.cd&&D<T.range&&sc.casts.length<18&&Passos.clear(sc,e.x,e.y,P.x,P.y)){
   prepare(sc,e);return
  }
  const a=atan2(P.y-e.y,P.x-e.x),k=D>T.range*.64?1:D<32&&T.range>80?-.65:0;
  const side=sin(e.phase+e.t*.036)*(k?.16:.42);
  let dx=(cos(a)*k-sin(a)*side)*T.sp,dy=(sin(a)*k+cos(a)*side)*T.sp;
  for(const f of sc.en){
   if(f===e||abs(f.x-e.x)>30||abs(f.y-e.y)>25)continue;
   const b=dist(e.x,e.y,f.x,f.y);
   if(b>=e.r+f.r+2)continue;
   dx+=(e.x-f.x)*.55/(b||1);dy+=(e.y-f.y)*.55/(b||1)
  }
  move(e,dx,dy,sc);e.mv=abs(dx)+abs(dy)>.15
 }
 function tick(sc){
  for(let i=sc.casts.length;i--;){
   const h=sc.casts[i];
   if(++h.t>=h.T){sc.casts.splice(i,1);continue}
   if(h.t<0)continue;
   if(h.vx!=null){
    if(!Passos.clear(sc,h.x,h.y,h.x+h.vx,h.y+h.vy)){sc.casts.splice(i,1);continue}
    h.x+=h.vx;h.y+=h.vy;
    spawnPt(h.x,h.y-8,0,-.35,10,10,'#ffae32',2,0,1)
   }
   const k=h.k,p=h.t/h.T,d=dist(P.x,P.y,h.x,h.y);
   if(h.hit||d>h.r+4||k==='asa'&&abs(d-h.r*p)>8||k==='basalto'&&d>h.r*min(1,p*2))continue;
   if(!Passos.clear(sc,h.x,h.y,P.x,P.y))continue;
   if(hurt(h.dmg,h.x,h.y)){
    if(k==='espora')h.hit=h.t+45;
    else h.hit=true;
    if(k==='brasa')sc.casts.splice(i,1)
   }
  }
  for(const h of sc.casts)if(h.k==='espora'&&h.hit&&h.t>=h.hit)h.hit=false
 }
 function draw(e){
  const k=e.k,T=types[k],t=G.t+e.phase*15,x=R(e.x),y=R(e.y);
  const f=e.st==='prep'?2:e.st==='act'?3:((e.mv||k==='asa'||k==='raio')&&(t>>3)&1)?1:0;
  const im=PsicoAtlas[k+f]?.[2]||c2Spr('serpe',0);
  if(!im?.width)return;
  const s=e.ward?1.15:1,w=R(im.width*s),h=R(im.height*s);
  const z=R(k==='asa'||k==='raio'?10+sin(t*.13)*3:e.mv?abs(sin(t*.25))*2:0);
  Psico.oval(ctx,x,y-1,e.r+3,5,'#110e2377');
  ctx.save();ctx.translate(x,y-z);ctx.scale(e.face,1);
  ctx.drawImage(e.hitT>3&&e.hitT%4<2?silhouette(im,'#fff'):im,-(w>>1),-h,w,h);
  ctx.restore();
  if(e.ward||e.hp<e.max||e.st==='prep'){
   const v=y-z-h-5;
   Psico.rect(ctx,x-13,v,26,4,'#1a1128');
   Psico.rect(ctx,x-12,v+1,max(1,24*e.hp/e.max),2,e.ward?'#ffd669':'#ff7063');
   if(e.ward)text('GUARDIÃO',x,v-10,'#ffd579',1,'c')
  }
 }
 function circle(x,y,r,c,alpha,fill=false){
  ctx.globalAlpha=alpha;ctx.strokeStyle=ctx.fillStyle=c;
  ctx.beginPath();ctx.arc(R(x),R(y),r,0,6.284);if(fill)ctx.fill();else ctx.stroke()
 }
 function warn(e){
  const {x,y,tx,ty,k}=e,T=types[k],p=e.t/T.prep,c=T.c;
  const zone=(a,b,r)=>{circle(a,b,r,c,.14+p*.16,true);circle(a,b,r,c,.78);circle(a,b,r*min(p,1),'#fff4be',.7)};
  if(k==='basalto'||k==='asa')zone(x,y,k==='asa'?86:62);
  else if(k==='raio'||k==='espora'){
   zone(tx,ty,k==='raio'?17:29);
   if(k==='raio')for(const i of [-1,1])circle(tx-e.ay*i*34,ty+e.ax*i*34,17,c,.55)
  }else{
   const a=atan2(e.ay,e.ax),d=k==='brasa'?150:k==='raiz'?126:dist(x,y,tx,ty);
   for(const b of k==='brasa'?[-.32,0,.32]:[0]){
    const X=x+cos(a+b)*d,Y=y+sin(a+b)*d;
    ctx.globalAlpha=.24;Psico.line(ctx,x,y,X,Y,c,k==='brasa'?9:18);
    ctx.globalAlpha=.86;Psico.line(ctx,x,y,x+(X-x)*p,y+(Y-y)*p,'#fff6ae')
   }
  }
 }
 function effects(sc){
  ctx.save();
  for(const e of sc.en)if(e.st==='prep')warn(e);
  ctx.globalCompositeOperation='lighter';
  for(const {x,y,t,T,k,r,c} of sc.casts){
   const p=t/T;
   if(t<0){circle(x,y,r,c,.64);continue}
   ctx.globalAlpha=1;glow(x,y-3,r*.8,c,.28*(1-p));
   if(k==='asa'||k==='basalto'){
    circle(x,y,r*min(1,p*(k==='asa'?1:2)),c,1-p*.6);
    circle(x,y,r*max(0,p-.14),'#ffefbc',1-p)
   }else if(k==='brasa'){
    glow(x,y-8,17,c,.8);circle(x,y-8,5,'#ff9735',1,true);circle(x,y-8,3,'#fff0ca',.92,true)
   }else if(k==='raio'){
    let a=x;
    for(let i=0;i<10;i++){
     const b=x+sin(i*56+t*2)*10;ctx.globalAlpha=1-p;
     Psico.line(ctx,a,y-i*10,b,y-i*10-10,c,4);Psico.line(ctx,a,y-i*10,b,y-i*10-10,'#fff');a=b
    }
    circle(x,y,r,c,1-p,true)
   }else if(k==='raiz'){
    ctx.save();ctx.globalCompositeOperation='source-over';ctx.globalAlpha=min(1,2-2*p);
    Psico.stamp(ctx,'tronco',x,y+4,R(8+25*sin(p*3.14)),x%2>1);ctx.restore()
   }else if(k==='geada'){
    circle(x,y,11,c,(1-p)*.45,true);
    for(let j=-1;j<=1;j++)Psico.line(ctx,x+4*j,y,x+6*j,y-9,c,2)
   }else{
    circle(x,y,r,c,.16,true);circle(x,y,r,c,.39);
    for(let j=0;j<13;j++)circle(x+sin(j*15+t*.04)*22,y+cos(j*17)*16-t%20,2+j%4,c,(1-p)*.44,true)
   }
  }
  ctx.restore()
 }
 return {types,spawn,ai,tick,draw,effects,recover}
})();
