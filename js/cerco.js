/* Somente durante a evacuação. As criaturas do ginásio continuam a
   obedecer à IA de escolta e da barreira. */
const Cerco=(()=>{
 const {px,line,ring}=LUZ,{sin,cos,round:R}=Math;
 function waves(sc){
  const s=shibuya();
  for(const w of sc.waves){
   if(!w.on||w.done||sc.en.some(e=>!e.dead&&e.pack===w.x))continue;
   w.done=true;c1RememberWave(w);heal(6);c1Save()
  }
  if(sc.rescuing||P.dead||G.cut||!P.weapon)return;
  const w=sc.waves.findLast(w=>P.x>w.x&&P.x<=w.x+(w.x===830?150:116));
  if(!w||w.on||w.done||w.x!==830&&sc.en.filter(e=>Math.abs(P.x-e.x)<216).length>=4)return;
  w.on=true;
  const pack=w.x===830&&s.tank===1?w.s.slice(1):w.s;
  for(const [type,x,y] of pack){
   // As criaturas emergem da parte incendiada da própria seção.
   const X=clamp(x,w.x-84,Math.min(958,w.x+148));
   const e=spawnEnemy(sc,type,X,y,{pack:w.x,home:X,side:sc.en.length%2?1:-1});
   if(blocked(e.x,e.y,sc))e.y=y<175?119:237
  }
  sfx.roar();shake(1.4,11);addWord(w.x===830?'2-A':'BRASAS!',P.x,P.y-56,'#ffd23a')
 }
 function awaken(sc){
  const c=sc.crise,s=shibuya();
  if(c.fx>122)return;
  s.core=Math.min(3,(s.core||0)+1);c.fx=134;
  P.ten=Math.min(100,P.ten+4);sfx.heart();POST.hit(P.x,P.y-18,.55);
  if(s.core===1)bark('hakkai','— Meu coração... bateu duas vezes. Agora!',112);
  if(s.core===3&&!s.unfold){s.unfold=true;toast('Núcleo Exponencial · o próximo golpe ficou mais forte')}
 }
 function parry(sc,e,x,y){
  if(!P.guard||!sc.crise.guard)return false;
  if(e){e.st='rec';e.t=0;e.hitT=14;e.vx=-e.dx*2;e.vy=-e.dy*2}
  G.hitstop=5;sfx.perfect();burst(x,y-10,16,['#f3f7ff','#7edfff','#ff735a'],2.3,19,1);
  addWord('APAROU!',P.x,P.y-44,'#a6f6ff');awaken(sc);return true
 }
 function aim(e){
  const d=dist(e.x,e.y,P.x,P.y)||1;
  e.dx=(P.x-e.x)/d;e.dy=(P.y-e.y)/d
 }
 function enter(e,st){e.st=st;e.t=0}
 function stepMob(sc,e){
  if(e.dead)return;
  const c=sc.crise;
  const dx=P.x-e.x,dy=P.y-e.y,d=Math.hypot(dx,dy)||1;
  const tank=e.type==='maior',ranged=e.type==='lasca';
  e.t++;e.z=(tank?2:5)+sin(e.t*.11+e.ph)*(tank?1:2.8);
  if(e.hitT>0)e.hitT--;
  if(e.kbT>0)e.kbT--;
  if(Math.abs(e.vx)+Math.abs(e.vy)>.08){move(e,e.vx,e.vy,sc);e.vx*=.8;e.vy*=.8}
  if(e.st==='in'){if(e.t>24)enter(e,'move');return}
  if(e.st==='rec'){if(e.t>(tank?61:ranged?51:34)){e.cd=tank?45:ranged?66:35;enter(e,'move')}return}
  if(e.st==='move'){
   const far=e.home!=null&&Math.abs(P.x-e.home)>235;
   const side=e.side??(sin(e.ph)<0?1:-1),speed=tank?.55:ranged?.67:1.12;
   const tx=far?e.home-e.x:dx,ty=far?176-e.y:dy;
   const distHome=Math.hypot(tx,ty)||1;
   const chase=far?(distHome<9?0:1):ranged?clamp((d-117)*.044,-.9,1):d<(tank?28:20)?.2:1;
   const flank=far||tank?0:side*(ranged?.49:clamp((d-38)/90,0,.71));
   let vx=(tx*chase-ty*flank)*speed/distHome,vy=(ty*chase+tx*flank)*speed/distHome;
   if(blocked(e.x+vx*9,e.y+vy*9,sc)){
    if(!blocked(e.x,e.y+side*8,sc)){vy=side*speed;vx=0}
    else{vx=side*speed;vy=0}
   }
   move(e,vx,vy,sc);
   if(!far&&--e.cd<=0&&d<(tank?40:ranged?171:68)&&!e.hitT&&c.m.t>=(c.turn||0)){
    enter(e,'wind');aim(e);
    e.T=tank?53:ranged?47:31;c.turn=c.m.t+21;
    A.tone(tank?98:ranged?560:320,.19,'triangle',.045,tank?43:ranged?1110:537)
   }
   return
  }
  if(e.st==='wind'){
   if(ranged&&e.t<18)aim(e);
   if(tank)e.z=4+sin(Math.PI*e.t/e.T)*18;
   e.glow=e.t>e.T*.55;
   if(e.t<e.T)return;
   e.glow=false;
   if(tank){
    e.z=0;sfx.heavy();shake(2.7,9,0,1);chunks(e.x,e.y,6);
    if(Math.hypot(dx,dy*1.38)<49&&!parry(sc,e,e.x,e.y))hurt(14,e.x,e.y);
    for(const b of c.blocks)if(!b.hidden&&dist(b.x,b.y,e.x,e.y)<47)Incendio.breakBox(sc,b,3);
    enter(e,'rec')
   }else if(ranged){
    const a=Math.atan2(e.dy,e.dx);
    for(const j of [-.29,0,.29])sc.ep.push({x:e.x,y:e.y-12,vx:cos(a+j)*2.2,vy:sin(a+j)*2.2,t:0,src:e});
    sfx.glass();enter(e,'rec')
   }else{sfx.dash();enter(e,'dash')}
   return
  }
  if(e.st==='dash'){
   move(e,e.dx*4.35,e.dy*4.35,sc);if(!(e.t%2))ember(e.x,e.y-10);
   if(dist(e.x,e.y,P.x,P.y)<14){
    if(!parry(sc,e,e.x,e.y))hurt(8,e.x,e.y);
    enter(e,'rec')
   }else if(e.t>=16)enter(e,'rec')
  }
 }
 function enemies(sc){
  if(G.cut||P.dead)return;
  for(const e of sc.en)stepMob(sc,e);
  sc.en=sc.en.filter(e=>!e.dead);
  for(let i=0;i<sc.en.length;i++)for(let j=i+1;j<sc.en.length;j++){
   const a=sc.en[i],b=sc.en[j],l=dist(a.x,a.y,b.x,b.y);
   if(!l||l>=a.r+b.r||a.st!=='move'||b.st!=='move')continue;
   const k=(a.r+b.r-l)*.34/l,x=(a.x-b.x)*k,y=(a.y-b.y)*k;
   move(a,x,y,sc);move(b,-x,-y,sc)
  }
  for(const p of sc.ep){
   if(p.dead)continue;
   p.t++;p.x+=p.vx;p.y+=p.vy;
   if(p.ref){
    const e=sc.en.find(e=>!e.dead&&dist(p.x,p.y+12,e.x,e.y)<e.r+6);
    if(e){dmgEnemy(sc,e,3,true);p.dead=true}
   }else if(dist(p.x,p.y,P.x,P.y-12)<10){
    if(parry(sc,null,p.x,p.y+12)){
     const a=Math.atan2(p.src.y-p.y-12,p.src.x-p.x);
     p.vx=cos(a)*3.68;p.vy=sin(a)*3.68;p.ref=true;p.t=0
    }else{hurt(8,p.x,p.y);p.dead=true}
   }
   for(const b of sc.crise.blocks)if(!b.hidden&&dist(b.x,b.y,p.x,p.y+12)<13){p.dead=true;break}
  }
  sc.ep=sc.ep.filter(p=>!p.dead&&p.t<140&&p.y>58&&p.y<sc.mapH);
  if(sc.crise.id!=='corridor'){
   for(let i=sc.hz.length;i--;){
    const a=sc.hz[i];if(++a.t<a.tele)continue;
    if(dist(P.x,P.y,a.x,a.y)<a.r)hurt(13,a.x,a.y);
    sfx.explode();sc.hz.splice(i,1)
   }
   for(const r of sc.rings)r.r+=3;
   sc.rings=sc.rings.filter(r=>r.r<r.max)
  }
 }
 function tell(e){
  const {x,y,dx,dy}=e,k=e.t/e.T;
  if(e.type==='maior'){
   ring(x,y,49,.73,'#ff785c',1);ring(x,y,49*k,.73,'#ffdb85',.85,0,6.29,2);
   for(let i=0;i<8;i++)px(x+cos(i*.785)*49,y+sin(i*.785)*36,2,2,'#fffbd5')
  }else if(e.type==='lasca'){
   const a=Math.atan2(dy,dx);
   for(const off of [-.29,0,.29])line(x,y-12,x+cos(a+off)*161,y-12+sin(a+off)*161,1,'#ffde89',.2+.5*k)
  }else{
   line(x,y,x+dx*70,y+dy*70,6,'#ff5535',.25);
   line(x,y,x+dx*70*k,y+dy*70*k,2,'#fff498',.86);
   for(const s of [-1,1])line(x+dx*70,y+dy*70,x+dx*61+s*dy*5,y+dy*61-s*dx*5,1,'#ffbf49')
  }
 }
 function playFx(p,x,y){
  const c=G.scene.crise,t=G.t;
  if(p.dashT){
   const f=(10-p.dashT)/10;
   for(let i=0;i<10;i++){
    const u=sin(i*3+t*.068),h=3+i*2.6;
    const X=x-p.dvy*u*11-p.dvx*6,Y=y-h+p.dvx*u*4;
    line(X,Y,X-p.dvx*(19+f*20),Y-p.dvy*(19+f*20),1,c.fx?'#ef3c53':'#a1efff',.35+.16*u)
   }
   ring(x-p.dvx*8,y-p.dvy*8,9+15*f,.27,'#c2eafb',.63*(1-f))
  }
  if(c.fx){
   const g=handPoint(p),r=8+shibuya().core*3;
   glow(g.x,g.y,r*1.75,'#fe123d',.44+.15*sin(t*.32));
   for(let j=0;j<3;j++){
    const a=t*.13+j*2.1;
    ring(g.x,g.y,r,.83,'#210d20',.94,a,a+1.8,3);
    ring(g.x,g.y,r,.83,'#ff3c54',.94,a,a+1.52,1)
   }
  }
  if(!p.atkT||p.lie||!p.weapon||p.atkT<3)return;
  const spin=p.combo===4,fin=p.combo===3,side=p.combo===2?-1:1;
  const u=clamp(((spin?18:14)-p.atkT)/(spin?14:10),0,1);
  const a=Math.atan2(p.fy,p.fx),red=c.fx||c.flash>c.m.t;
  const point=(v,L)=>{
   const h=clamp(v,0,1),k=h*h*(3-2*h);
   const angle=a+side*(k-.5)*(spin?8.8:fin?1.8:3.04);
   return [x+cos(angle)*L,y-15+sin(angle)*L*(spin?.43:fin?1:.72)+(fin?17*k-9:0)]
  };
  const r=spin?34:fin?32:27,metal=red?'#ff2858':fin?'#ffbb60':'#b3ddfb';
  for(let j=14;j>=1;j--){
   const f=j/15,U=u-f*(spin?.48:.31);if(U<0)continue;
   const A=point(U,r),B=point(U+.035,r);
   line(...A,...B,2+6*(1-f),red?'#26081d':'#381d34',.62*(1-f));
   line(...A,...B,1+3*(1-f),metal,.94*(1-f));px(A[0],A[1],1,1,'#fffdea')
  }
  const X=point(u,5),Y=point(u,r-1);
  line(...X,...Y,4,'#392633');line(...X,...Y,2,'#b4b6ca');line(...point(u,11),...Y,1,'#fffcdf');
  px(Y[0]-1,Y[1]-1,3,3,metal)
 }
 function impact(sc,x,y){
  const c=sc.crise;if(!c.fx)return;
  c.fx=0;c.flash=c.m.t+10;
  sfx.heart();POST.wave(x,y,.77);burst(x,y,15,['#ff1c49','#261125','#ffb9a4'],2.8,19,2)
 }
 return {waves,enemies,tell,playFx,awaken,impact}
})();
