// A defesa, o contra-ataque e os ataques da quadra usam o mesmo relógio do combate.
const CombateMeiryo=(()=>{
 const {sin,cos,PI,round:R}=Math,{px,line,ring}=LUZ;
 const active=sc=>G.name==='yard'||!!sc?.crise;
 function evade(p,sc){
  // Só a parte rápida da esquiva abre a resposta. Invencibilidade por dano não conta.
  if(!active(sc)||p.stepWindow<=0||p.pdCd)return false;
  p.stepWindow=0;p.riposte=35;p.parryCd=0;p.strain=0;
  p.turnFlash=18;p.follow=32;
  A.sweep(-p.dvx*.7,p.dvx*.75,.26,3100,.17);
  return true
 }
 function turn(p,x,y){
  // No fim da esquiva é possível corrigir o rumo, sem inverter a passada no ar.
  const len=Math.hypot(x,y);
  if(len<.24||p.dashT>5)return;
  const a=Math.atan2(p.dvy,p.dvx),s=clamp((y*p.dvx-x*p.dvy)/len,-1,1);
  p.dvx=cos(a+s*.124);p.dvy=sin(a+s*.124)
 }
 function impact(p,x,y,heavy){
  if(!heavy)return;
  p.strikeFx={x,y,t:G.t,angle:Math.atan2(p.fy,p.fx),counter:p.counter};
  if(p.counter){
   p.ten=Math.min(100,p.ten+6);p.risk=Math.max(0,p.risk-7);
   A.sweep(-p.fx*.33,p.fx*.68,.19,2160,.21)
  }
 }
 function effects(p,x,y){
  if(p.dead||G.cut)return;
  if(p.turnFlash>0&&!RM){
   const a=1-p.turnFlash/18;
   for(let i=0;i<3;i++){
    const angle=a*1.7+i*PI*2/3;
    ring(x,y-2,10+a*18,.44,i?'#befff0':'#579ecf',1-a,angle,angle+1.2,2)
   }
  }
  if(p.follow>0&&!p.riposte&&p.ten>=30&&G.name!=='yard'){
   for(let j=0;j<2;j++)px(x+(j?1:-1)*(6+R(3*sin(p.follow*.27))),y-11,2,3,'#89ffde')
  }
  const f=p.strikeFx;if(!f||G.t-f.t>10||RM)return;
  const u=(G.t-f.t)/11;
  for(let i=0;i<9;i++){
   const a=f.angle+i*2.399,r=3+u*(i%3?16:28);
   const X=f.x+cos(a)*r,Y=f.y+sin(a)*r*.72;
   const c=f.counter?'#88ffe6':p.awakeMul>1?'#df9fff':'#ffcb75';
   px(X-1,Y-1,3,3,c);px(X,Y,1,1,'#fffce4')
  }
 }
 // As três áreas de queda são fixadas no anúncio.
 function rain(sc,x,y){
  sc.rainUsed=true;sc.rainPerfect=false;
  D.tx=clamp(x,106,454);D.ty=95;D.wingK=1.5;
  const dir=x>280?-1:1;
  for(let i=0;i<3;i++){
   const xx=clamp(x+dir*i*65,30,530),yy=clamp(y+(i===1?(y<245?30:-30):0),179,310);
   sc.hz.push({k:'scale',x:xx,y:yy,i,r:33,tele:74+i*25,t:0})
  }
  A.sweep(-dir*.87,dir*.87,1.12,1660,.26)
 }
 function scaleTick(sc,h){
  const {x,y,r,t,tele,i}=h;
  if(t===tele-14){sfx.pipe();A.sweep(0,(x-280)/300,.21,3500,.15)}
  if(t===tele){
   const near=Math.hypot(P.x-x,(P.y-y)/.63)<r;
   if(near){
    const before=G.stats.perfect,guard=P.riposte;
    hurt(14,x,y-16);
    if(G.stats.perfect!==before||P.riposte>guard)sc.rainPerfect=true
   }
   Rupture.mark(h);sfx.thud(.66);POST.hit(x,y,.7);shake(1.9,8,0,1);
   burst(x,y-2,12,['#fffade','#ffb839','#ba4b24'],2.2,18,2,.11);
   if(i===2&&!P.dead){
    const perfect=sc.rainPerfect;
    Executor.expose(sc,perfect?101:63,clamp(x,90,470),y-34);
    if(perfect){P.ten=Math.min(100,P.ten+9);addWord('ESCAMAS QUEBRADAS',x,y-50,'#adfff3')}
   }
  }
  return t>tele+16
 }
 function tele(h){
  const {x,y,t,tele,r}=h,dt=tele-t;
  if(dt<0){ring(x,y,r-dt,.63,'#ffc560',Math.max(0,1+dt/16));return}
  const warn=dt<15?'#fff3b4':'#ffa254';
  for(let i=-19;i<=19;i+=2){
   const w=R(Math.sqrt(Math.max(0,r*r-i*i/.3969)));
   px(x-w,y+i,w*2,2,dt<15?'#ff54265a':'#ea46262e')
  }
  ring(x,y,r,.63,'#1d122c',.97,0,PI*2,5);
  ring(x,y,r,.63,warn,.98,0,PI*2,2);
  const inner=r*dt/tele;
  ring(x,y,inner,.63,'#fff4c0',.91);
  for(let i=0;i<4;i++){
   const a=i*PI/2;
   px(x+cos(a)*r-2,y+sin(a)*r*.63-1,5,3,warn)
  }
 }
 function number(h){
  const dt=h.tele-h.t,x=clamp(h.x,cam.x+16,cam.x+VIEW.w-16);
  // No modo retrato a área seguinte pode estar além da borda. A seta indica o lado.
  const Y=h.y+11,edge=dt<=14?'#fffad9':'#ffba55';
  px(x-8,Y-6,17,13,'#1e0d23');px(x-7,Y-5,15,11,edge);px(x-6,Y-4,13,9,'#36142c');
  text(String(h.i+1),x,Y-3,'#fff8d9',1,'c');
  if(h.x!==x){
   const side=Math.sign(h.x-x);
   for(let j=0;j<5;j++)px(x+(9+j)*side,Y+j-4,1,9-2*j,edge)
  }else if(dt<=14)for(let j=0;j<3;j++){
   px(x-14+j,Y+j-2,2,5-j*2,edge);px(x+13-j,Y+j-2,2,5-j*2,edge)
  }
 }
 function falling(sc){
  for(const h of sc.hz){
   if(h.k!=='scale')continue;
   const dt=h.tele-h.t;
   if(dt<0)continue;
   TELE.mark(number,h);
   if(dt>46)continue;
   const k=1-dt/46,x=R(h.x+(1-k)*32),y=R(h.y-9-(1-k*k)*247);
   if(y<cam.y-40)continue;
   if(!RM)for(let j=0;j<6;j++)line(x-5+j*2,y-5,x+j*2-2,y-17-(j*17%31),2,j%2?'#ffba37':'#e8501c',.55);
   ctx.drawImage(Regalia.sprite('escama-em-queda',21,33,()=>{
    for(let j=0;j<32;j++){
     const w=Math.min(j+2,9,R((32-j)*.4));
     px(10-w,j,w*2+1,1,'#4a1b29');px(11-w,j,Math.max(0,2*w-1),1,'#e77a25');
     px(10,j,Math.max(1,w-1),1,'#ffce52');px(10,j,1,1,'#fffbe5');
     if(j%6===2&&w>2)px(11-w,j,w-1,1,'#ac4725')
    }
   }),x-10,y-22)
  }
 }
 function gauge(sc){
  if(G.cut||P.dead||sc.phase!==4||!sc.opening)return;
  const x=clamp(R(D.hx-cam.x),28,VIEW.w-28),y=clamp(R(D.hy-cam.y+40),60,VIEW.h-21);
  const n=clamp(sc.opening/(sc.openMax||sc.opening),0,1);
  px(x-24,y-1,48,5,'#1e142b');px(x-23,y,46*n,3,n<.24?'#ffb251':'#8bffe5');
  if(!P.skillCd&&P.ten>=Esfera.cost&&!sc.sphere){
   px(x-3,y+6,7,5,'#723fb0');px(x-2,y+5,5,7,'#d6aeff');px(x-1,y+6,2,2,'#ffffff')
  }
 }
 function failure(sc){
  if(sc.voto&&sc.voto.done&&sc.voto.n<3)return 'Toque no encontro dos anéis. São três acertos.';
  if(sc.rescue&&!sc.rescue.ok)return 'Esquive perto de Haru quando o teto cair.';
  if(sc.phase===2)return 'A guarda também protege Haru de perto.';
  if(sc.phase===3)return 'Rebata o fogo ou acerte a garra três vezes.';
  if(P.ten<=0)return 'Ataque para recuperar Tensão Vital.';
  if(sc.lastMove==='eclipse')return 'No eclipse, fique no centro do anel.';
  if(sc.lastMove==='rain')return 'Saia das três marcas antes da queda.';
  return 'Quando a cabeça baixar, mire nela.'
 }
 return {active,evade,turn,impact,effects,rain,scaleTick,tele,falling,gauge,failure}
})();
