// Efeitos usam as mesmas primitivas de combate da campanha.
const DUELO=(()=>{
 const {round,cos,sin,PI}=Math;
 function shard(x,y,a,length,r,gold){
  const ux=cos(a),uy=sin(a);
  for(let i=0;i<length;i++){
   const w=Math.ceil(r*(1-i/length));
   for(let j=-w;j<=w;j++){
    ctx.fillStyle=j===-w?'#fffbe6':gold?(j>0?'#ae4623':'#ffbd40'):(j>0?'#3877b9':'#83eaff');
    ctx.fillRect(round(x+ux*i-uy*j),round(y+uy*i+ux*j),1,1)
   }
  }
 }
 function vapor(x,y,r,opacity){
  ctx.save();ctx.globalAlpha*=opacity;
  for(let i=0;i<4;i++){
   ctx.fillStyle=i%2?'#ccdeef':'#f4fcff';
   ctx.beginPath();ctx.ellipse(round(x+cos(i*2+G.t*.025)*r*.5),round(y+sin(i*2+G.t*.031)*r*.4),r,r*.73,0,0,2*PI);ctx.fill()
  }
  ctx.restore()
 }
 function frost(x,y,scale){
  for(let i=-2;i<=2;i++)shard(x+i*5,y,-PI/2+i*.17,scale*(21-4*Math.abs(i)),3,false)
 }
 // Mesma sala e mesma origem dos pés do último quadro da audiência.
 let decor;
 const fallen=[-1,1].map(d=>({id:"guardaD",x:240+d*185,y:163,z:0,anim:0,lie:true,lieR:d*1.53,face:"s",flip:d>0}));
 function plaza(t,phase,progress){
  if(!C2ENV.a_throne)return;
  if(!decor)decor=GOLDWEEK.furniture();
  ctx.save();ctx.translate(0,-64);
  GOLDWEEK.room(t,{broken:true,scatter:1,cracks:true},decor);
  for(const guard of fallen)drawActor(guard);
  ctx.restore();
  if(!phase)return;
  const growth=progress?Math.min(1,(progress-.5)*2):1;
  ctx.save();
  for(const d of [-1,1]){
   const cold=d<0,c=cold?'#91eaff':'#ffac33';
   const x=240+155*d;
   glow(x,97,111,c,.29*growth);
   for(let j=0;j<9;j++){
    const X=x+d*(j*17-60),y=89+round(6*sin(j*64));
    const u=clamp(growth*2-j*.09,0,1);
    if(!u)continue;
    if(cold)shard(X,y,-1.7+.45*sin(j*9),u*(7+(j*11)%23),4,false);
    else for(let i=0;i<3;i++)vapor(X,y-(t*.45+i*7+j*9)%26,4,.13*u);
    ctx.fillStyle=c;
    for(let i=0;i<42*u;i++){
     const px=X-d*round(i*.71+sin(i*.4+j)*3),py=y+i;
     ctx.globalAlpha=.47*(1-i/43);ctx.fillRect(px,py,2,1)
    }
    ctx.globalAlpha=.65;ctx.fillRect(X+round(4*sin(t*.04+j)),round(y-(t*.44+j*12)%43),1,2);
    ctx.globalAlpha=1
   }
  }
  ctx.restore()
 }
 // Inclinação, altura, punhos e pés. A malha e as paletas são as da campanha.
 const base=[0,0,4,-7,6,-9,3,0,-3,0];
 const low=[-1,3,-3,-2,6,-8,5,0,-4,0];
 const knee=[-1,1,3,-9,5,-7,5,-8,-2,0];
 const keys={
  jab:[base,[-1,1,1,-5,6,-9,3,-1,-4,0],[2,0,10,-8,3,-7,5,0,-4,-1],base],
  upper:[base,low,[2,-1,8,-15,4,-6,4,0,-3,-2],base],
  kick:[base,knee,[-2,0,3,-8,-3,-4,12,-15,-2,0],base],
  dive:[knee,[1,-1,2,-9,4,-8,9,-17,-3,-4],[3,2,-4,-2,6,-6,9,0,-4,-2],base],
  palm:[base,[-2,1,-2,-4,1,-5,4,0,-4,0],[2,1,10,-6,9,-10,5,0,-5,0],base],
  rise:[base,low,[0,-1,5,-18,-3,-17,4,0,-4,0],base],
  skate:[low,[3,3,-6,-2,4,-6,4,0,-5,-1],[4,1,-8,-4,2,-7,6,-2,-6,0],base],
  ready:[base,[1,1,5,-8,4,-10,3,-1,-3,0],base,base]
 };
 function pose(id,f){
  const i=Math.min(2,f>>2),p=keys[id],u=(f-i*4)/4;
  return p[i].map((v,j)=>v+(p[i+1][j]-v)*u)
 }
 function act(a,id,t){a.pose='lk_'+id;a.beat=Math.round(Math.max(0,Math.min(12,t)))}
 function fighter(s,a){drawActor(a)}
 function hit(s,a,gold,force=3){
  const heavy=force>=4;
  (s.fx.hits??=[]).push({x:a.x,y:a.y-19-a.z,at:s.t,gold,heavy,angle:s.t%6});
  if(!a.freeze&&!a.lie)a.recoil=heavy?11:7;
  if(heavy){A.tone(83,.48,'sine',.34,-53,.02);A.noise(.33,.25,590,.045)}
  else A.tone(gold?137:184,.13,'triangle',.14,-91);
 }
 function hits(s){
  const f=s.fx;
  f.hits=(f.hits||[]).filter(p=>s.t-p.at<12);
  for(const p of f.hits){
   const t=s.t-p.at,c=p.gold?'#ffd775':'#adefff';
   STAGE.shine(p.x,p.y,(p.heavy?21:13)+t,c,.7-t*.055);
   for(let i=0;i<6;i++){
    const a=i*PI/3+p.angle,r=3+t*1.7;
    shard(p.x+cos(a)*r,p.y+sin(a)*r,a,(p.heavy?15:10)-t,1,p.gold)
   }
  }
  if(f.dust){
   const {x,y,at}=f.dust,t=s.t-at;
   if(t<20)for(const d of [-1,1])vapor(x+d*t,y-3-t*.25,4+t*.34,.22-t*.01)
  }
 }
 function sweep(a,id,r,angle,alpha){
  const d=a.flip?-1:1,x=a.x+d*4,y=a.y-a.z-18;
  const start=(a.flip?PI:0)+angle*d-.72;
  ctx.save();ctx.globalAlpha=alpha;
  STAGE.arc(x,y,r*.5,r*.42,id>=4?'#ffaf38':'#6cdaff',start,1.43,3);
  STAGE.arc(x,y,r*.5,r*.42,'#fffafa',start+.15,1.18);
  ctx.restore()
 }
 return {fighter,shard,frost,vapor,plaza,sweep,hit,hits,pose,act}
})();
