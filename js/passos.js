/* Deslocamento no chão. A mesma pegada de 10 × 5 vale para controle,
   caminhada automática, escolta e recuo. Saltos têm sua própria trajetória. */
const Passos=(()=>{
 const Q=6,MAX=24576,queue=new Int32Array(MAX),parent=new Int32Array(MAX);
 const routes=new WeakMap(),neighbors=[1,-1,0,0];
 function inside(b,x,y){return !b||x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h}
 function near(sc,x,y,b=sc.bounds){
  if(b){x=clamp(x,b.x,b.x+b.w);y=clamp(y,b.y,b.y+b.h)}
  if(!blocked(x,y,sc))return {x,y};
  for(let r=1;r<=52;r+=1){
   for(let i=0;i<=r;i+=2)for(let s=-1;s<=1;s+=2){
    const t=i*s;
    for(let j=0;j<4;j++){
     const u=x+(j<2?t:j===2?-r:r),v=y+(j>=2?t:j?r:-r);
     if(inside(b,u,v)&&!blocked(u,v,sc))return {x:u,y:v}
    }
   }
  }
  return null
 }
 function settle(sc){
  if(!sc.actors||!sc.bounds)return;
  for(const a of sc.actors){
   if(!a||a.hidden||a.lie||a.fly||a.leap||a.z>0||!inside(sc.bounds,a.x,a.y)||!blocked(a.x,a.y,sc))continue;
   const pos=near(sc,a.x,a.y);
   if(pos){a.x=pos.x;a.y=pos.y}
  }
 }
 // Teste de segmento só ao definir uma meta ou ao encurtar uma rota.
 function clear(sc,x,y,X,Y){
  const dx=X-x,dy=Y-y,n=Math.ceil(Math.max(Math.abs(dx),Math.abs(dy))/2);
  for(let i=1;i<=n;i++){
   const X=x+dx*i/n,Y=y+dy*i/n;
   if(blocked(X,Y,sc)||dx&&dy&&(blocked(X,Y-dy/n,sc)||blocked(X-dx/n,Y,sc)))return false
  }
  return true
 }
 // Busca local em grade de seis pixels. Reutiliza os buffers e descarta
 // trechos intermediários quando os dois pontos já se enxergam.
 function plan(sc,a,X,Y){
  const b=sc.bounds;
  const left=Math.max(b.x,Math.min(a.x,X)-108),right=Math.min(b.x+b.w,Math.max(a.x,X)+108),
   top=Math.max(b.y,Math.min(a.y,Y)-108),bottom=Math.min(b.y+b.h,Math.max(a.y,Y)+108);
  const cx=Math.floor((a.x-left)/Q),cy=Math.floor((a.y-top)/Q),ox=a.x-cx*Q,oy=a.y-cy*Q;
  const w=1+Math.floor((right-ox)/Q),h=1+Math.floor((bottom-oy)/Q),size=w*h,root=cx+cy*w;
  if(size>MAX||w<1||h<1||root<0||root>=size)return [];
  parent.fill(-1,0,size);parent[root]=root;queue[0]=root;
  neighbors[2]=w;neighbors[3]=-w;
  let best=root,dmin=Infinity;
  for(let rd=0,end=1;rd<end;rd++){
   const k=queue[rd],u=k%w,x=ox+u*Q,y=oy+Math.floor(k/w)*Q;
   const d=(x-X)**2+(y-Y)**2;
   if(d<dmin){best=k;dmin=d}
   if(d<144&&clear(sc,x,y,X,Y)){best=k;break}
   for(let j=0;j<4;j++){
    const i=k+neighbors[j];if(i<0||i>=size||parent[i]!==-1||j===0&&u===w-1||j===1&&!u)continue;
    const dx=j===0?Q:j===1?-Q:0,dy=j===2?Q:j===3?-Q:0;
    if(blocked(x+dx,y+dy,sc)){parent[i]=-2;continue}
    if(blocked(x+dx/2,y+dy/2,sc))continue;
    parent[i]=k;queue[end++]=i
   }
  }
  const list=[];
  // Remova somente vértices internos de um segmento reto. O nó da
  // esquina deve ser preservado antes de testar os atalhos diagonais.
  for(let i=best,child=-1;i!==root;child=i,i=parent[i]){
   if(child>=0&&child-i===i-parent[i])continue;
   list.push({x:ox+i%w*Q,y:oy+Math.floor(i/w)*Q})
  }
  const path=[];let x=a.x,y=a.y;
  while(list.length){
   let i=0;while(i<list.length-1&&!clear(sc,x,y,list[i].x,list[i].y))i++;
   const p=list[i];path.push(p);x=p.x;y=p.y;list.length=i
  }
  if(clear(sc,x,y,X,Y))path.push({x:X,y:Y});
  return path
 }
 function toward(sc,a,x,y,sp,goal=false){
  let r=routes.get(a);
  // Em cenas, portas e atores entrando pelo lado de fora podem cruzar a borda.
  const edge=goal&&(!inside(sc.bounds,a.x,a.y)||!inside(sc.bounds,x,y));
  if(!r||r.list!==sc.solids||r.n!==sc.solids?.length||Math.abs(r.x-x)+Math.abs(r.y-y)>(goal?0:22)){
   const target=near(sc,x,y,edge?null:sc.bounds)||a;
   const direct=clear(sc,a.x,a.y,target.x,target.y);
   const path=direct||edge||!sc.bounds?[{x:target.x,y:target.y}]:plan(sc,a,target.x,target.y);
   r={list:sc.solids,n:sc.solids?.length,x,y,path,i:0,stuck:0,direct};
   routes.set(a,r)
  }
  let p=r.path[r.i];
  if(!goal&&r.direct&&inside(sc.bounds,x,y)&&!blocked(x,y,sc)){p.x=x;p.y=y}
  if(!p){routes.delete(a);a.moving=false;return true}
  const dx=p.x-a.x,dy=p.y-a.y,d=Math.hypot(dx,dy),k=Math.min(1,sp/(d||1)),sx=a.x,sy=a.y;
  move(a,dx*k,dy*k,sc,edge);
  a.moving=Math.abs(a.x-sx)+Math.abs(a.y-sy)>.001;
  if(a.moving){a.anim++;setFacing(a,a.x-sx,a.y-sy);r.stuck=0}
  else r.stuck++;
  if(Math.hypot(a.x-p.x,a.y-p.y)<.02)r.i++;
  if(r.i===r.path.length||r.stuck>=3){
   routes.delete(a);return true
  }
  return false
 }
 function step(a){
  const g=a.goal;
  if(toward(G.scene,a,g.x,g.y,g.sp,true)){a.goal=null;a.moving=false;g.r()}
 }
 return {settle,near,toward,step,clear,plan}
})();
