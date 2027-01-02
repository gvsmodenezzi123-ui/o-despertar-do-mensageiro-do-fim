/* Luz de Shibuya. Tudo usa o relógio da cena e as coordenadas do mundo.
   Os desenhos auxiliares têm sementes próprias e não participam da física. */
const CidadeLuz=(()=>{
 const {abs,round:R,sin,cos,max,min,PI}=Math,TAU=2*PI;
 const trees=new Map(),casts=new WeakMap(),glows=new Map();
 let target=0,night=0,clock=0,ready=false,shaft,lightLayer;
 function set(value,snap=false){
  target=value?1:0;
  if(snap||RM)night=target
 }
 function tick(){
  night+=clamp(target-night,-1/100,1/100);
  if(abs(night-target)<.001)night=target
 }
 function wind(x,y,t){return .71*sin(t*1.54-x*.009-y*.004)+.28*sin(t*2.76-x*.016+y*.006)+.16*sin(t*.73+x*.003)}
 function shade(im){
  if(casts.has(im))return casts.get(im);
  const [c,g]=mkC(im.width,im.height);
  g.drawImage(im,0,0);g.globalCompositeOperation='source-in';g.fillStyle='#1b2043';g.fillRect(0,0,c.width,c.height);
  casts.set(im,c);return c
 }
 // As folhas pertencem a ramos distintos, articulados em forquilhas fixas.
 // Uma faixa de sobreposição de três pixels mantém a copa fechada.
 function crown(key,img){
  const w=img.width,h=img.height,lean=key==='sakura';
  const seeds=key==='psico'?
   [[.16,.48],[.32,.26],[.52,.41],[.83,.49],[.62,.23],[.86,.34],[.52,.11],[.72,.51],[.15,.31]]
    .map(([x,y])=>[R(x*w),R(y*h)]):lean?[[32,74],[22,95],[55,55],[89,40],[136,56],[103,69],[118,26],[83,21]]:
   [[21,84],[47,65],[89,71],[128,88],[65,39],[112,48],[76,17],[132,61],[27,47]];
  const base=mkC(w,h),buffer=base[1];buffer.drawImage(img,0,0);
  const frame=buffer.getImageData(0,0,w,h),data=frame.data;
  const branches=seeds.map(([sx,sy],i)=>{
   const l=max(0,sx-57),t=max(0,sy-46),ww=min(w-l,114),hh=min(h-t,92);
   const [cv,g]=mkC(ww,hh);
   const joint=lean?28+(sx-28)*.56:w*.5+(sx-w*.5)*.55;
   return {sx,sy,l,t,ww,hh,cv,g,px:R(joint),py:min(h-23,R(sy+33)),buf:g.createImageData(ww,hh),phase:i*1.94}
  });
  const random=prng(294),dist=new Float32Array(seeds.length);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const i=(y*w+x)*4;
   if(!data[i+3]||y>=h-22)continue;
   const bark=data[i]>data[i+1]*1.13&&data[i+1]>=data[i+2]*.94&&data[i]<182;
   if(y>h*.54&&bark)continue;
   let best=1e5;
   for(let k=0;k<branches.length;k++){
    const b=branches[k],dx=x-b.sx,dy=(y-b.sy)*1.24,d=Math.sqrt(dx*dx+dy*dy)+random()*1.7;
    dist[k]=d;best=min(best,d)
   }
   for(let k=0;k<branches.length;k++){
    if(dist[k]>best+5)continue;
    const b=branches[k],a=x-b.l,j=y-b.t;
    if(a<0||a>=b.ww||j<0||j>=b.hh)continue;
    const o=4*(j*b.ww+a),p=b.buf.data;
    p[o]=data[i];p[o+1]=data[i+1];p[o+2]=data[i+2];p[o+3]=data[i+3]
   }
   // Folhas internas escuras atrás dos ramos. As extremidades ficam livres para balançar.
   if(y<5||x<4||x>=w-4||y>=h-4||!data[i-4*w*3+3]||!data[i+4*w*3+3]||!data[i-12+3]||!data[i+12+3])data[i+3]=0;
   else{data[i]*=.76;data[i+1]*=.76;data[i+2]*=.85}
  }
  buffer.putImageData(frame,0,0);
  for(const b of branches){b.g.putImageData(b.buf,0,0);b.buf=null}
  // Reutiliza poses em vez de criar superfícies por árvore ou por quadro.
  const poses=[];
  for(let i=-6;i<=6;i++){
   const [c,g]=mkC(w+10,h+8);
   g.translate(5,4);g.drawImage(base[0],0,0);
   for(const b of branches){
    let v=i/6;
    const k=v*(1.13-.48*b.sy/h)*(.93+.22*sin(b.phase));
    g.save();g.translate(b.px,b.py);
    g.rotate(k*.071);g.drawImage(b.cv,b.l-b.px,b.t-b.py);g.restore()
   }
   poses.push({img:c,shadow:shade(c)})
  }
  return poses
 }
 function glow(color){
  if(glows.has(color))return glows.get(color);
  const [c,g]=mkC(112,112),a=g.createRadialGradient(56,56,0,56,56,56);
  for(const [i,k] of [[0,'ff'],[.08,'d2'],[.23,'82'],[.51,'36'],[.75,'10'],[1,'00']])a.addColorStop(i,color+k);
  g.fillStyle=a;g.fillRect(0,0,112,112);glows.set(color,c);return c
 }
 function halo(x,y,w,h,c,a){
  ctx.globalAlpha=a;ctx.drawImage(glow(c),R(x-w),R(y-h),R(w*2),R(h*2))
 }
 function star(x,y,s,c,a){
  ctx.fillStyle=c;ctx.globalAlpha=a;ctx.fillRect(x-s,y,s*2+1,1);ctx.fillRect(x,y-R(s*.68),1,R(s*.68)*2+1);
  ctx.globalAlpha=a*.6;ctx.fillRect(x-1,y-1,3,3)
 }
 // Somente pixels de vidro e letreiros. A máscara é construída uma vez, no tamanho da fachada.
 function windowMask(b){
  const {img,w,h}=b,[c,g]=mkC(w,h);g.drawImage(img,0,0);
  const d=g.getImageData(0,0,w,h),p=d.data;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const j=4*(y*w+x),r=p[j],v=p[j+1],z=p[j+2];
   const warm=r>157&&v>95&&r-z>56&&v>z+16;
   const glass=z>v&&v>=r+9&&z>76&&z-r>31&&v<186;
   const sign=(b.id==='music'||b.id==='cinema')&&r>138&&z>112&&v<r*.78;
   if(!p[j+3]||y<h*.23||(!warm&&!glass&&!sign)){p[j+3]=0;continue}
   if(glass){
    const lit=sin(Math.floor((x+4)/24)*16.33+Math.floor(y/34)*5.4)>.2;
    p[j]=lit?255:84;p[j+1]=lit?169:195;p[j+2]=lit?71:255;p[j+3]=lit?134:61
   }else{p[j]=255;p[j+1]=sign?82:191;p[j+2]=sign?188:87;p[j+3]=clamp((r-100)*1.7,48,212)}
  }
  g.putImageData(d,0,0);return c
 }
 function prepare(city){
  if(ready)return;
  for(const key of ['green','pink','sakura'])trees.set(key,crown(key,CidadeArte.sprites[key]));
  for(const p of city.props){
   p.crown=trees.get(p.key);
   if(!p.crown)p.cast=shade(p.img);
   p.root=p.key==='sakura'?p.x-R(p.sw*.255):p.x
  }
  for(const b of city.buildings)b.lit=windowMask(b);
  // Faróis e lanternas ficam nos pixels emissores, não no centro das placas.
  for(const p of city.props){
   if(p.key==='stand'||p.key==='shelter')city.lights.push([p.x,p.py+13,17]);
   if(p.key==='fountain')city.lights.push([p.x,p.y-26,35,1],[p.x,p.y-66,20,1]);
   if(p.key==='torii')city.lights.push([p.x,p.py+40,32])
  }
  const [s,g]=mkC(416,200);shaft=s;
  for(const [x,w] of [[-40,67],[38,9],[47,27],[145,59],[288,25],[336,4]]){
   const grad=g.createLinearGradient(x,0,x+w,0);grad.addColorStop(0,'#ffeda800');grad.addColorStop(.35,'#ffdb858f');grad.addColorStop(1,'#ffede100');
   g.save();g.transform(1,0,.5,1,0,0);g.fillStyle=grad;g.fillRect(x,0,w,200);g.restore()
  }
  ready=true
 }
 function object(p){
  if(p.crown){
   const im=p.pose?.img||p.img;
   if(p.pose)ctx.drawImage(im,p.px-R(5*p.sw/p.img.width),p.py-R(4*p.sh/p.img.height),p.sw+R(5*p.sw/p.img.width)*2,p.sh+R(4*p.sh/p.img.height)*2);
   else ctx.drawImage(im,p.px,p.py,p.sw,p.sh)
  }else ctx.drawImage(p.img,p.px,p.py,p.sw,p.sh)
 }
 function ground(sc,shadeLevel=night){
  clock=RM?0:G.t/60;
  const l=cam.x,r=l+VIEW.w,t=cam.y,b=t+VIEW.h;
  ctx.save();
  for(const p of sc.cityProps){
   if(p.px>r+6||p.px+p.sw+p.sh*.68<l||p.py>b+6||p.y+p.sh*.42<t)continue;
   const tree=!!p.crown;
   const bend=tree&&!RM?wind(p.root,p.y,clock):0;
   if(tree)p.pose=p.crown[clamp(R(6+6*bend),0,12)];
   if(p.y>b+8||p.y+p.sh*.42<t||p.key==='pillar'||p.key==='boat')continue;
   ctx.save();
   const drift=tree?bend*.018:0;
   ctx.translate(p.root,p.y-3);
   ctx.transform(1,0,-.59-drift,-.34,0,0);
   ctx.globalAlpha=(tree?.32:.28)*(1-shadeLevel*.64);
   if(p.flip)ctx.scale(-1,1);
   if(tree){
    ctx.drawImage(p.pose.shadow,p.px-p.root-5,-p.sh-4,p.sw+10,p.sh+8);
   }else ctx.drawImage(p.cast,p.px-p.root,-p.sh,p.sw,p.sh);
   ctx.restore()
  }
  ctx.restore()
 }
 function finish(sc){
  const x=R(cam.x),y=R(cam.y),X=x+VIEW.w,Y=y+VIEW.h,t=clock;
  // Máscara de iluminação independente. A luz das vitrines não atravessa quem
  // está à frente delas e um personagem no escuro conserva o recorte do sprite.
  if(!lightLayer||lightLayer[0].width!==VIEW.w||lightLayer[0].height!==VIEW.h)lightLayer=mkC(VIEW.w,VIEW.h);
  const scene=ctx;
  ctx=lightLayer[1];ctx.save();ctx.setTransform(1,0,0,1,-x,-y);
  ctx.clearRect(x,y,VIEW.w,VIEW.h);
  // A luz ambiente azul é aplicada antes das fontes de emissão e da interface.
  if(night>.001){
   scene.save();scene.fillStyle='#161945';scene.globalAlpha=night*.43;scene.fillRect(x,y,VIEW.w,VIEW.h);scene.restore()
  }
  ctx.globalCompositeOperation='lighter';
  CidadeAgua.lanterns(sc);
  for(const b of sc.buildings){
   if(b.x>X+8||b.x+b.w<x-16||b.y+b.h<y-52||b.y>Y+10)continue;
   ctx.globalAlpha=.052+night*.64;ctx.drawImage(b.lit,b.x,b.y);
   const doorY=b.y+b.h;
   halo(b.d,doorY-29,55,61,'#ff7828',.065+night*.27);
   halo(b.d+8,doorY+13,58,22,'#ff9840',.04+night*.24);
   if(night>.25){
    ctx.globalAlpha=.085*night;
    ctx.save();ctx.translate(b.d,doorY+3);ctx.transform(1,0,-.2,-.32,0,0);
    ctx.drawImage(b.lit,b.x-b.d,-b.h);ctx.restore()
   }
  }
  for(const lamp of sc.lights){
   const lx=lamp[0],ly=lamp[1],r=lamp[2],blue=lamp[3];
   if(lx<x-r*3||lx>X+r*3||ly<y-r*4||ly>Y+r*3)continue;
   const power=(blue?.54:r>23?.59:1)*(.96+.04*sin(lx*.1+t*2.1));
   const tint=blue?'#40cfff':'#ff8a29';
   halo(lx,ly,2*r,2*r,tint,(.145+.4*night)*power);
   halo(lx,ly,r*.64,r*.53,blue?'#97faff':'#ffce6b',(.28+.45*night)*power);
   if(!blue&&r<=23){
    halo(lx+2,ly+r*2.4,r*1.82,r*.66,tint,.025+night*.28);
    if(sin(t*1.7+lx*.72)>.72)star(lx,ly,4,'#fff5bf',(.26+night*.25)*max(0,sin(t*1.7+lx*.72)*3.57-2.57))
   }
  }
  if(!POST.on){
   ctx.globalAlpha=.22*(1-night);const offset=R((x-y*.5+sin(t*.4)*13)%400);
   for(let i=-1;i<=1;i++)ctx.drawImage(shaft,x-offset+400*i,y)
  }
  if(!RM){
   for(let i=0;i<(QL?48:20);i++){
    const dx=R((i*143.3+t*4.6+sin(t*.75+i)*6-x)%291+291)%291;
    const dy=R((i*72.38+cos(t*.52+i)*5-t*(1+i%3)-y)%199+199)%199;
    if(dx>VIEW.w||dy>VIEW.h)continue;
    const a=sin(t*(1+i%4*.17)+i*.57);
    if(a<.32)continue;
    ctx.globalAlpha=(a-.32)*.98;ctx.fillStyle=night>.5?'#ffd663':'#ffdf90';ctx.fillRect(x+dx,y+dy,1,1);
    if(a>.94)halo(x+dx,y+dy,4,4,'#ffb23d',.32)
   }
  }
  ctx.globalCompositeOperation='destination-out';
  for(const a of sc.actors){
   if(a.x<x-18||a.x>X+18||a.y<y-4||a.y>Y+45||a.hidden)continue;
   const im=frameOf(a);
   ctx.save();ctx.translate(R(a.x),R(a.y));ctx.scale(a.flip?-1:1,1);
   ctx.globalAlpha=.91*(a.alpha??1);ctx.drawImage(im,-im.width/2,-FY);
   ctx.restore()
  }
  ctx.restore();ctx=scene;
  ctx.save();ctx.globalCompositeOperation='screen';
  ctx.drawImage(lightLayer[0],x,y);
  if(night>.01){
   const im=frameOf(P);
   ctx.translate(R(P.x),R(P.y));ctx.scale(P.flip?-1:1,1);
   ctx.globalAlpha=night*.34;ctx.drawImage(im,-im.width/2,-FY)
  }
  ctx.restore()
 }
 return {prepare,ground,object,finish,crown,windowMask,halo,star,wind,set,tick,get night(){return night},get target(){return target},get t(){return clock}}
})();
