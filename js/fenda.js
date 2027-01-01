/* A passagem da quadra. As duas margens são calculadas por linha de pixels.
   O pedaço da Nação à vista acompanha o mesmo céu da abertura do Capítulo 2. */
const Fenda=(()=>{
 const {round:R,sin,cos,PI}=Math,{px}=LUZ,{sprite,poly}=Regalia;
 const X=380,Y=200,H=92,W=88;
 const split=[12,7,3,6,-4,-2,-7,1,-3,-5,1,-2,0];
 const shape=[0,5,10,12,18,23,22,25,22,21,16,17,15];
 function at(path,k){
  const i=Math.min(11,Math.floor(12*k));return lerp(path[i],path[i+1],12*k-i)
 }
 const edgeNoise=prng(171),rows=Array.from({length:H},(_,y)=>{
  const u=y/(H-1);
  return {m:at(split,u),w:at(shape,u),l:edgeNoise()-.5,r:edgeNoise()-.5}
 });
 // As placas de pedra flutuam sobre as nuvens. As cachoeiras terminam na névoa.
 function island(x,y,n){
  poly('#132238',x-n,y,x+n,y-1,x+n-3,y+4,x+5,y+5,x,y+n,x-4,y+5,x-n+2,y+4);
  poly('#31536a',x-n+1,y,x-1,y+1,x,y+n-3,x-4,y+3,x-n+2,y+3);
  for(let i=-n+1;i<n;i+=3)px(x+i,y,2,2+(i*i+9)%5,'#1e3b49');
  px(x-n,y-1,n*2,2,'#3c9986');px(x-n+1,y-2,n*2-4,1,'#b8ffd0');
  for(let i=0;i<3;i++){
   const b=x+R(n*(i-1)*.47),h=[6,11,4][i];
   px(b-1,y-h,3,h-2,'#21354a');px(b-1,y-h,1,h-3,'#508291');
   px(b,y-h-3,1,3,'#142d42');px(b-1,y-h,2,1,'#d8ffc3')
  }
 }
 function distance(){
  const seed=prng(125);
  for(let i=0;i<58;i++)px(seed()*W,seed()*57,1,1,i%3?'#77ebc496':'#fffecd');
  for(let i=0;i<W;i++){
   const j=R(65+sin(i*.13)*4+cos(i*.21)*4+seed()*2);
   px(i,j,1,H-j,'#396475');px(i,j+1,1,6,'#548f8b')
  }
  for(let i=0;i<46;i++){
   const x=seed()*W,y=R(69+sin(x*.17)*4+seed()*14);
   px(x-5,y,12,4,'#5bc2a8');px(x-3,y-1,7,1,'#a6f0c3')
  }
  island(57,39,7);island(36,56,11);
  for(const x of [30,32,58]){
   const y=x>40?39:56;px(x,y,1,29,'#cafde8cb');px(x+1,y,1,23,'#73e9d8ad')
  }
  poly('#193643',0,H,0,63,24,67,39,86,62,78,72,61,W,68,W,H);
  for(let i=0;i<48;i++){
   const x=R(seed()*W),y=R(85-Math.abs(43-x)*.6+seed()*8);
   px(x,y,7,8,'#152b39');px(x,y,6,1,i%3?'#379b88':'#6cdeac')
  }
 }
 let sky;
 function beyond(t){
  if(!sky)sky=mkC(W,H)[0];
  inner(sky,()=>{
   ctx.drawImage(skyStrip(H,R(11+10*sin(t*.034))),0,0,W,H);
   glow(47,46,43,'#32ffc0',.48);
   for(let j=0;j<13;j++){
    const x=R((j*37+t*.13)%121)-28,y=16+(j*23)%49;
    px(x,y,23,1,'#cdffc165');px(x+6,y-1,12,1,'#7efbb949')
   }
   ctx.drawImage(sprite('ilhasDaFenda',W,H,distance),0,0);
   for(let j=0;j<23;j++){
    const y=R((j*41+t*1.55)%H);
    px((j*17+3)%W-y*.18,y,1,3,'#dfaeffab');
    if(j<3)px([30,32,58][j],(j===2?39:56)+(R(t*.63)+9*j)%23,1,2,'#ecfff6')
   }
   for(let j=0;j<7;j++)px(8+(j*23+t*.32)%60,64+j*2,15,1,'#d8ffe0a8')
  });
  return sky
 }
 function spill(k,t){
  if(k<=0)return;
  ctx.save();ctx.globalCompositeOperation='lighter';
  ctx.translate(0,1);ctx.scale(1,.25);
  glow(0,0,78,'#45efdd',.45*k);glow(-24,0,33,'#55aaff',.38*k);
  glow(22,0,32,'#ff465c',.32*k);ctx.restore();
  ctx.save();ctx.globalAlpha=.54*k;
  for(let j=0;j<21;j++){
   const y=j*2,x=R(sin(t*.07+j*3)*3),w=(21-j)*k;
   px(x-w,y,w*1.5,1,'#63f9d97a');
   px(x-w*1.1,y,2+j%6,1,'#6acbff9f');px(x+w*.86,y,5,1,'#ff7a94a0')
  }
  ctx.restore()
 }
 function shine(x,y,c,r){
  ctx.globalCompositeOperation='lighter';glow(x,y,r,c,.63);
  px(x-3,y,7,1,'#fffcde');px(x,y-3,1,7,'#e0fff8');ctx.globalCompositeOperation='source-over'
 }
 function draw(f){
  if(!f||f.cut<=0)return;
  const k=f.width,t=RM?G.t*.22:G.t,limit=R(f.cut*H);
  const other=k>.02?beyond(t):null;
  ctx.save();ctx.translate(X,Y);
  spill(k,t);
  ctx.globalCompositeOperation='lighter';
  glow(0,-41,72,'#684ba8',f.cut*.37);glow(0,-36,43,'#6cfee5',k*.29);
  ctx.globalCompositeOperation='source-over';
  // Uma incisão oblíqua primeiro. Ao firmar as pontas, cada margem se
  // afasta da incisão no seu ritmo. A base continua presa ao mesmo piso.
  for(let j=0;j<limit;j++){
   const row=rows[j],y=j-H,gap=row.w*k,u=sin(j*.23-t*.11);
   const l=R(row.m-gap+row.l*(1+k*2)+u*k),r=R(row.m+gap+row.r*(1+k*2)+cos(j*.28+t*.12)*k);
   px(l-4,y,r-l+9,1,'#150c22');
   px(l-3,y,r-l+7,1,'#ca2559');
   if(other&&r-l>1){
    px(l-3,y,5,1,'#306ed7');px(l-2,y,3,1,'#7ddbff');
    px(r-1,y,4,1,'#ef455e');px(r-1,y,3,1,'#ff987d');
    ctx.drawImage(other,W/2+l,j,r-l,1,l,y,r-l,1);
    px(l,y,1,1,'#c9fffd');px(r-1,y,1,1,'#fff9cc')
   }else px(l,y,2,1,'#fff5cd');
   if(u>.66)px(l-2,y,2,1,'#e7fffd');
   if(u<-.66)px(r,y,2,1,'#fffbd6')
  }
  if(limit<H)shine(rows[limit].m,limit-H,'#ff4866',17);
  if(k>.02){
   px(-16*k,0,32*k,2,'#d1fff9');
   for(let i=0;i<(RM?9:36);i++){
    const j=(i*47+R(t*(i%3===1?.66:1)))%H,row=rows[j],s=i%2?1:-1;
    const x=row.m+s*(row.w*k+5+(i*17+R(t*.3))%17),y=j-H;
    const c=s>0?i%4===1?'#ffb185':'#ff506b':i%4===2?'#69b9ff':'#b9fff9';
    ctx.globalAlpha=k*Math.min(1,j/18,(H-j)/18);
    px(x,y,1,1+i%3,c);if(i%7===0)px(x-1,y+1,3,1,c)
   }
   ctx.globalAlpha=1;
   for(let i=0;i<4;i++){
    const j=6+(R(t*.72)+i*21)%80,s=i%2?1:-1,row=rows[j];
    shine(R(row.m+s*(row.w*k+1)),j-H,s>0?'#ff5160':'#56cbff',8)
   }
  }
  ctx.restore()
 }
 function lights(f,L){
  if(!f?.cut)return;
  L.push({x:X,y:Y-41,r:94,a:f.cut,c:'#54ffe1',ca:.12*f.width});
  if(f.width>0){
   L.push({x:X-30,y:Y-16,r:44,a:f.width*.8,c:'#439eff',ca:f.width*.23},
    {x:X+30,y:Y-16,r:44,a:f.width*.8,c:'#ff423b',ca:f.width*.24})
  }
 }
 // Troca o desenho do ator durante o passo para dentro da abertura. A frente
 // de luz o percorre dos pés à cabeça antes que a silhueta recue na neblina.
 function traveller(f){
  if(!f?.actor)return;
  const a=f.actor,u=f.step,img=frameOf(a),k=clamp((u-.42)/.58,0,1);
  const x=R(a.x),y=R(a.y-13*k),w=R(img.width*(1-.45*k)),h=R(img.height*(1-.45*k));
  const v=R(h*clamp(1-u/.62,0,1)),left=x-Math.floor(w/2),top=y-R(FY*h/img.height);
  ctx.save();
  ctx.globalAlpha=1-k;ctx.drawImage(silhouette(img,'#19384a'),left,top,w,h);
  if(v>0){
   const src=Math.max(1,R(v*img.height/h));
   ctx.drawImage(img,0,0,img.width,src,left,top,w,v);
   ctx.drawImage(silhouette(img,'#cdffed'),0,src-1,img.width,1,left,top+v-1,w,1);
   ctx.globalCompositeOperation='lighter';glow(x,top+v,15,'#6dffed',.41)
  }
  ctx.restore()
 }
 async function cross(f,a){
  await walkTo(a,X,Y+3,a===P?.72:.96);
  setFacing(a,0,-1);a.hidden=true;f.actor=a;f.step=0;
  sfx.violet(.67);
  A.sweep(a.id==='lucios'?-.45:a.id==='jinichi'?.45:0,0,.48,1300,.13);
  const n=a===P?50:36;
  await wait(n,()=>{f.step+=1/n;a.anim++});
  f.actor=null
 }
 async function open(sc){
  const j=sc.ji,l=sc.lu;
  const f=sc.fenda={cut:0,width:0,actor:null,step:0};
  G.cut=true;G.hud=false;sc.siren=.16;sc.focus=l;
  j.lie=false;
  walkTo(j,X+13,Y+4,1.26);
  await walkTo(l,X-17,Y+5,1.69);
  sc.focus={x:X,y:Y-7};
  setFacing(j,-1,0);setFacing(l,1,0);
  await zoomTo(VIEW.w<300?1.55:2,X,Y-39,26,.42,'10,8,26');
  j.pose='fist';await say('jinichi','— Lúcios, segura o outro lado.','angry');
  A.loop('siren');j.aura='red';j.pose='raise';await wait(19);sfx.rift();A.sweep(.57,-.39,.35,1800,.24);
  j.pose='reach';await wait(16,()=>{f.cut=Math.min(1,f.cut+1/16)});
  shake(2,9,0,1);sfx.crack();l.aura='ice';l.pose='raise';await wait(11);
  l.pose='reach';sfx.deflect();A.sweep(-.64,.42,.69,3000,.16);
  f.hold=true;walkTo(l,X-33,Y+4,.46);walkTo(j,X+33,Y+4,.56);
  let n=0;await wait(38,()=>{f.width=ease(++n/38)});
  f.width=1;f.hold=false;
  await wait(22);l.pose=null;l.aura=null;
  setFacing(l,-1,0);await say('lucios','— Eu vou na frente. Vem, Shin.','n');
  await cross(f,l);j.aura=null;await wait(16);
  await zoomReset(21);sc.focus=null;await wait(36)
 }
 async function finish(sc){
  const f=sc.fenda,j=sc.ji;
  sc.focus={x:X,y:Y-7};
  await zoomTo(VIEW.w<300?1.55:2,X,Y-39,26,.45,'10,0,26');
  await cross(f,P);
  await wait(23);j.pose='fist';await wait(11);j.pose=null;
  await cross(f,j);
  let n=0;await wait(26,()=>{f.width=1-ease(++n/26)});
  f.width=0;n=0;await wait(12,()=>{f.cut=1-++n/12});
  sfx.snap();shake(2,8,1,0);sc.fenda=null;
  await wait(22);await zoomReset(12)
 }
 // A luz das duas margens encontra o piso, dentro do raio de travessia.
 function guide(){
  const t=RM?0:G.t*.043,alpha=RM?.75:.71+.18*cos(t);
  ctx.save();ctx.translate(X,Y);ctx.scale(1,.43);ctx.globalCompositeOperation='lighter';
  glow(0,0,29,'#66e3d9',alpha*.7);
  for(let i=0;i<3;i++){
   const u=RM?i/3:(t*.23+i/3)%1;
   ctx.beginPath();ctx.ellipse(0,0,6+u*17,6+u*17,0,0,2*PI);
   ctx.strokeStyle='#abffee';ctx.globalAlpha=(1-u)*alpha;ctx.lineWidth=1.7;ctx.stroke()
  }
  ctx.restore()
 }
 return {open,finish,draw,guide,lights,traveller,x:X,y:Y}
})();
