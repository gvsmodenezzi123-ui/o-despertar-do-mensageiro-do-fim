// Atlas locais do duelo. O ponto de apoio acompanha os pés e não o centro da capa.
const DUELO=(()=>{
 const art={}, {round,cos,sin,PI}=Math;
 for(const id of ['impacto','promessa']){
  const im=new Image();im.onload=()=>{art[id]=im};im.onerror=()=>{};im.src='cinema/'+id+'.webp'
 }
 const frames=[
  [10,45,262,240],[294,28,316,273],[622,16,302,289],[935,30,302,265],
  [15,340,264,260],[294,320,320,280],[615,311,314,290],[942,324,305,276],
  [0,645,304,220],[297,626,320,252],[627,628,330,250],[973,618,248,264],
  [57,879,166,328],[268,900,300,304],[575,967,333,234],[915,933,333,276]
 ];
 function stamp(i,x,y,w,h=w,rot=0,alpha=1,flip=false){
  if(!art.impacto||alpha<=0||w<=0||h<=0)return;
  const [u,v,a,b]=frames[i];
  ctx.save();ctx.globalAlpha*=Math.min(1,alpha);ctx.translate(round(x),round(y));
  if(rot)ctx.rotate(rot);if(flip)ctx.scale(-1,1);
  ctx.drawImage(art.impacto,u/2,v/2,a/2,b/2,-round(w/2),-round(h/2),round(w),round(h));ctx.restore()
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
 function fighter(s,a){
  drawActor(a);
  if(!a.power||a.lie||a.hidden)return;
  const img=frameOf(a),x=round(a.x),y=round(a.y-a.z);
  ctx.save();ctx.translate(x,y);if(a.flip)ctx.scale(-1,1);
  ctx.globalAlpha=.23+.06*sin(s.t*.12);
  ctx.drawImage(silhouette(img,'#77edff'),-img.width/2,-FY);
  ctx.globalAlpha=.76;
  for(let i=0;i<4;i++){
   const t=(s.t+i*9)%36;
   ctx.fillStyle=i%2?'#94eaff':'#eeffff';
   ctx.fillRect(round(-10+4*cos(t*.13+i*3)), -4-t,2,1)
  }
  ctx.restore()
 }
 function hit(s,a,gold,force=3){
  const heavy=force>=4;
  (s.fx.hits??=[]).push({x:a.x,y:a.y-19-a.z,at:s.t,gold,heavy,angle:s.t%6});
  if(!a.freeze&&!a.lie)a.recoil=heavy?11:7;
  if(heavy){A.tone(83,.48,'sine',.34,-53,.02);A.noise(.33,.25,590,.045)}
  else A.tone(gold?137:184,.13,'triangle',.14,-91);
 }
 function hits(s){
  const f=s.fx;
  if(f.hits){
   f.hits=f.hits.filter(p=>s.t-p.at<19);
   for(const p of f.hits){
    const t=s.t-p.at,r=p.heavy?35:20;
    stamp(p.gold?6:2,p.x,p.y,r+t*2,r+t*2,p.angle,1-t/8);
    stamp(p.gold?7:3,p.x,p.y,8+t*2,8+t*2,p.angle,.79-t/20)
   }
  }
  if(f.dust){
   const {x,y,at}=f.dust,t=s.t-at;
   if(t<33)for(const d of [-1,1])stamp(15,x+d*t*1.65,y-6-t*.38,42+t*1.6,26+t*.86,0,.8-t/42,d===1)
  }
 }
 function sweep(a,i,r,angle=0,alpha=1){
  const d=a.flip?-1:1;
  stamp(i,a.x+d*r*.21,a.y-a.z-18,r,r*.87,angle*d,alpha,d<0)
 }
 function cut(s){
  const f=s.fx;
  if(f.close==null||!art.promessa)return;
  const w=VIEW.w,h=round(w*9/16),i=f.close,p=RM?0:Math.min(1,(s.t-f.cutAt)/112),z=round(4+16*p*(2-p));
  ctx.save();ctx.globalAlpha=f.strength??1;
  ctx.fillStyle='#0c0813';ctx.fillRect(0,0,w,VIEW.h);
  ctx.drawImage(art.promessa,i%2*672+z,(i>>1)*378+round(z*.56),672-z*2,378-round(1.12*z),0,round((VIEW.h-h)/2),w,h);
  ctx.restore()
 }
 return {fighter,stamp,sweep,hit,hits,pose,act,cut,ready:()=>!!art.impacto&&!!art.promessa}
})();
