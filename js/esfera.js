/* A esfera do Despertar usa o relógio do combate. Cada disparo consome a
   carga uma vez. Acertar a abertura depende do momento da colisão. */
const Esfera=(()=>{
 const cost=50,charge=11;
 const {sin,cos,round:R,PI}=Math,TAU=PI*2;
 const {px,ring,line}=LUZ;
 function create(sc){
  if(sc.sphere||!skillReady(P))return;
  if(P.ten<cost){
   sfx.fizzle();addWord('ESFERA · '+cost+' TV',P.x,P.y-50,'#f7c3dd');return
  }
  const n=sc.chain;
  sc.strain=Math.min(3,(sc.strain||0)+1);
  P.ten-=cost;P.skillCd=68;G.stats.pulses++;sc.chain=0;
  sc.sphere={x:P.x,y:P.y-29,n,age:0,r:2,flight:0,impact:0,trail:new Float32Array(12),power:P.awakeMul};
  sfx.violet(.72);P.sq=.35
 }
 function impact(sc,o){
  o.x=D.hx;o.y=D.hy+18;o.impact=1;
  sfx.heavy();G.hitstop=6;shake(2+o.n,12,0,-1);
  POST.wave(o.x,o.y,1.15+.22*o.n);
  burst(o.x,o.y,22+o.n*5,['#fffbea','#d7f5ff','#f097ff','#ac63ff'],3.4,23,2,.064);
  for(let i=0;i<2;i++)sc.rings.push({x:o.x,y:o.y,r:5+9*i,max:65+o.n*9,c:i?'#e9b7ff':'#b6fcff'});
  // O bônus exige tanto uma defesa bem-sucedida quanto acertar na abertura.
  const bonus=sc.opening&&o.n?2:0;
  dmgDragon(R((21+9*o.n+bonus)*o.power),o.x,o.y,true)
 }
 function tick(sc){
  const o=sc.sphere;if(!o)return;
  o.age++;
  if(o.impact){if(++o.impact>=15)sc.sphere=null;return}
  if(o.age<=charge){
   const k=o.age/charge;
   o.x=P.x+clamp(D.hx-P.x,-13,13)*k;o.y=P.y-27-k*19;
   o.r=(10+o.n*1.6)*Math.sqrt(k);
   if(o.age===charge){
    sfx.violet(1.27);P.sq=-.48;POST.wave(o.x,o.y,.54);
    burst(o.x,o.y,9,['#cf73ff','#ebfaff'],1.65,12,1)
   }
   return
  }
  const dx=D.hx-o.x,dy=D.hy+18-o.y,d=Math.hypot(dx,dy);
  const speed=Math.min(19,8+o.flight*.82);
  if(d<=speed+o.r*.45){impact(sc,o);return}
  o.trail.copyWithin(2,0,10);o.trail[0]=o.x;o.trail[1]=o.y;
  o.x+=dx/d*speed;o.y+=dy/d*speed;o.flight++;
  if(!RM)spawnPt(o.x,o.y,-dy/d*.52,dx/d*.52,9,9,'#edb6ff',2,0,1);
  if(o.flight>54)sc.sphere=null
 }
 function update(sc){
  if(P.moving&&G.t%3===0)ghost(P);
  const cast=inp.p('pulse')&&skillReady(P);
  if(cast){inp.eat('pulse');create(sc)}
  // O último disparo ainda pode acertar. Ficar sem fluxo não concede
  // imunidade a ataques, nem encerra uma vitória antes da colisão.
  if(!cast||!sc.sphere)P.ten=Math.max(0,P.ten-.068);
  tick(sc);
  if(P.ten>22)sc.lowTV=false;
  if(!sc.lowTV&&P.ten>0&&P.ten<=12&&D.hp>0&&!sc.finaleOn){
   sc.lowTV=true;addWord('GOLPEIE · POUCA TENSÃO',P.x,P.y-52,'#ffd69b');sfx.heart()
  }
  if(P.ten<=0&&(!sc.sphere||sc.sphere.impact)&&!P.dead&&D.hp>0&&!sc.finaleOn){
   addWord('O FLUXO APAGOU',P.x,P.y-56,'#ff8aa0');hurt(9999,P.x,P.y,{force:true})
  }
 }
 function finish(sc,x,y){
  sc.sphere={x,y,n:3,age:0,start:G.t,r:21,impact:1,flight:0,final:true}
 }
 function draw(sc){
  const o=sc.sphere;if(!o)return;
  const t=RM?0:G.t*.16,x=R(o.x),y=R(o.y),n=o.n;
  const f=o.final?Math.min(1,(G.t-o.start)/65):o.impact/15;
  const r=o.r*(o.impact?1+f*1.7:1)*(1+.033*sin(t*2));
  ctx.save();
  if(o.impact)ctx.globalAlpha=1-f;
  if(o.impact&&f>.55&&!o.final){
   ring(x,y,r+7,.86,'#f3cdff',1-f);ctx.restore();return
  }
  ctx.globalCompositeOperation='lighter';
  if(!RM&&!o.impact)for(let i=Math.min(o.flight,6)-1;i>=0;i--){
   glow(o.trail[i*2],o.trail[i*2+1],r*(1-i*.108),'#9952ea',.6-i*.08)
  }
  glow(x,y,r*3.4,'#7732d8',.75*(1-f));
  ctx.globalCompositeOperation='source-over';
  // Contorno em degraus, polo claro deslocado e órbitas opostas.
  const disk=(X,Y,r,c)=>{
   r=Math.max(1,R(r));ctx.fillStyle=c;
   for(let j=-r;j<=r;j++){
    const w=Math.floor(Math.sqrt(r*r-j*j));ctx.fillRect(R(X)-w,R(Y)+j,2*w+1,1)
   }
  };
  ctx.globalAlpha=1-f;
  disk(x,y,r+1,'#fff5fc');disk(x,y,r,'#6731c3');disk(x-1,y-1,.84*r,'#ad4ff7');
  disk(x-r*.09,y-r*.09,r*.69,'#e59cff');disk(x-r*.17,y-r*.19,r*.53,'#f9eeff');
  disk(x-r*.22,y-r*.24,r*.36,'#fffef8');
  for(let j=0;j<3;j++){
   const a=t*(j===1?-1.8:1.3)+j*2.1;
   ctx.save();ctx.translate(x,y);ctx.rotate(j*1.03-.7);
   ring(0,0,r+3+j,.61,j===1?'#b4fcff':'#fff4ff',.94*(1-f),a,a+PI*1.4,1.3);
   ctx.restore()
  }
  if(!RM)for(let j=0;j<(QL?14:7)+n;j++){
   const u=(j*.381+o.age*.074)%1,a=j*2.4+t*.46;
   const d=o.impact?r+u*18:r+(1-u)*(o.flight?7:20);
   px(x+cos(a)*d,y+sin(a)*d,1+j%2,1+(j%3===0),j%3?'#fffdeb':'#87faff')
  }
  if(o.impact){
   ring(x,y,r+f*39,.65,'#bbfaff',1-f,0,TAU,2);
   if(!RM)for(let i=0;i<9;i++){
    const a=i*TAU/9,dr=r+(1-f)*(12+i%3*6);
    line(x+r*cos(a),y+r*sin(a),x+dr*cos(a),y+dr*sin(a),1.5,'#ffdaff',1-f)
   }
  }
  ctx.restore()
 }
 return {cost,update,draw,finish}
})();
