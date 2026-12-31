// Sequências do ginásio no espaço da quadra. A animação avança na simulação.
const Despertar=(()=>{
 const {sin,cos,round:R,PI}=Math,TAU=2*PI;
 const {ring,px,line}=LUZ;
 const lerp1=(a,b,n)=>a+(b-a)*n;
 const ink='#2b123f',violet='#ab54ff',ice='#94f6ff',light='#fff6ff';
 // Silhuetas pequenas, com os pontos extremos arredondados à grade.
 function shard(x,y,r,a,c,shine){
  const dx=R(cos(a)*r),dy=R(sin(a)*r),u=R(-sin(a)*r*.37),v=R(cos(a)*r*.37);
  x=R(x);y=R(y);
  Regalia.poly(c,x-dx,y-dy,x+u,y+v,x+dx,y+dy,x-u,y-v);
  Regalia.poly(shine,x-dx,y-dy,x+u,y+v,x+dx,y+dy)
 }
 function init(sc){
  sc.surge=sc.roarStart=sc.shatter=0;sc.fragments=[];sc.release=null;sc.breath=0;sc.rupture=null;sc.strain=0;sc.lowTV=false
 }
 // As frestas do teto soltam poeira antes da bola quicar no chão.
 function dust(sc){
  if(!sc.ball&&!sc.roarStart)return;
  const t=sc.roarStart?G.t-sc.roarStart:-1;
  if(t>71||RM)return;
  for(let i=0;i<38;i++){
   const x=130+((73*i)%308),y=(51*i+G.t*.48)%239;
   const push=Math.max(0,t)*.044;
   px(x+(x-280)*push,y+push*19,1+i%3,1,i%3?'#e8bd77a1':'#ffefd8')
  }
  if(t>=0){
   const u=t/71;
   for(let i=0;i<4;i++){
    const r=Math.max(0,3+t*4.2-i*29);
    if(!r)continue;
    ring(280,213,r,.42,'#ffefc1',(1-u)*.6,.12,PI-.12,2);
    for(let j=0;j<8;j++){
     const a=.8*j+.12*i;
     px(280+cos(a)*r,213+sin(a)*r*.42,5,2,'#ffe9b7')
    }
   }
  }
 }
 function breath(sc){
  if(!sc.breath&&!sc.roarStart)return;
  const t=sc.roarStart?G.t-sc.roarStart:0;
  if(t>40)return;
  const k=sc.roarStart?1-t/40:sc.breath;
  const x=R(D.hx),y=R(D.hy)+24;
  glow(x,y,44*k+2,'#ff9b31',k*.46);
  if(RM)return;
  for(let j=0;j<20;j++){
   const a=j*2.4,r=sc.roarStart?(t*3+j%4):((j*11-G.t+2400000)%46);
   px(x+cos(a)*r,y+sin(a)*r*.74,1+j%2,1,j%4?'#fff599':'#fb6a1f')
  }
 }
 function splinter(sc){
  const side=sc.scales===1?-1:1;
  for(let j=0;j<7;j++){
   sc.fragments.push({x:D.hx+(sc.scales===3?0:20*side),y:D.hy-25,dx:side*(.64+.38*j),dy:-1-j%3*1.1,t:G.t,r:3+j%4})
  }
 }
 function scaleBits(sc){
  for(const p of sc.fragments){
   const t=G.t-p.t;if(t>43)continue;
   const x=p.x+p.dx*t,y=p.y+t*(p.dy+.135*t);
   shard(x,y,p.r,t*.25+p.dx,'#ab4424','#ffe395')
  }
 }
 async function wake(sc){
  // Um instante de compressão antes de a palma soltar a garra.
  const s=shibuya();sc.gray=0;sc.echo=null;
  MUS.unhush(.4);MUS.state('ruin',.3);A.loop('core');
  A.sweep(-.7,0,1.3,1300,.18);A.sweep(.7,0,1.3,1300,.18);
  P.weapon=false;
  for(let i=0;i<86;i++){
   sc.crk=(i+1)/86;
   if(i===3||i===36||i===61||i===78){sfx.heart();if(!RM)shake(1.3,7,0,1)}
   if(i%4===0&&!RM)sc.lift.push({x:P.x+sin(i*11)*63,y:P.y+cos(i*7)*17,vy:-.21-(i%7)*.08,i:i%6,r:.012*(i%8-3),a:0});
   if(i===26)sc.shot(P.x,P.y-10,2.72,45,.68,'31,0,54');
   if(i===47){P.pose='reach';sfx.crack()}
   await wait(1)
  }
  A.stop('core');MUS.hush(250,false);await wait(16);MUS.unhush(.31);
  sc.surge=G.t;sc.dome=0;sc.col=1;sfx.violet(1.22);sfx.heavy();MUS.sting();
  flash('#efd1ff',RM?.06:.29);shake(RM?.4:3,14,0,1);
  if(D.arm)for(let i=0;i<12;i++){
   D.arm.lift+=9+i;D.arm.tx+=i*.9;await wait(1)
  }
  D.arm=null;D.armTop=false;D.gone=false;D.tx=239;D.ty=148;
  Object.assign(P,{lie:false,lieR:null,pose:'crouch',face:'s',flip:false,moving:false,eyesV:true,sq:.36});
  sc.crk=0;sc.lift=[];sc.haru.shiver=false;
  await sc.shot(P.x,P.y-22,2.1,14,.49,'32,0,54');
  P.pose='lean';await wait(10);
  P.pose='fist';sfx.scream();A.stop('core');A.sweep(0,-.9,.77,1720,.23);A.sweep(0,.9,.77,1720,.23);
  sc.release={x:P.x,y:P.y,t:G.t};sc.rupture=sc.release;POST.wave(P.x,P.y-14,1.83);
  for(let i=0;i<3;i++)sc.rings.push({x:P.x,y:P.y-3,r:7+8*i,max:159,c:i===0?'#e6faff':'#ce86ff'});
  for(const c of sc.covers)if(!c.dead&&c.k==='c'){c.hp=1;sc.hitCover(c)}
  await wait(24);Object.assign(sc.haru,{lie:false,pose:'crouch',shiver:true,hidden:false});
  P.pose='guard';await wait(12);P.pose=null;sc.focus=null;sc.col=0;
  await Promise.all([zoomReset(27),walkTo(P,174,287,2.78)]);
  sc.release=null;sc.surge=0;P.face='u';P.fx=0;P.fy=-1;
  if(s.helped2B)await say('haru','— Shin... na sala você esperou a Yui na porta. Lembra? Dessa vez eu espero você.','worry')
 }
 // O Voto fica gravado no ponto de impacto, inclusive ao retomar o duelo.
 function floor(sc){
  const a=sc.rupture;if(!a||sc.crater)return;
  const life=G.t-a.t,k=clamp(life/27,0,1),w=158,h=72;
  const draw=light=>{
   const rnd=prng(720);
   for(let j=0;j<10;j++){
    const angle=(j+rnd()*.6)*TAU/10,reach=32+rnd()*42;
    let x=79,y=36;
    for(let i=1;i<7;i++){
     const b=angle+rnd()*.29-.14;
     const X=R(79+cos(b)*reach*i/6),Y=R(36+sin(b)*reach*i/13);
     if(!light)line(x,y+1,X,Y+1,2,'#e5937280');
     line(x,y,X,Y,light?1:i<4?3:2,light?'#e1a7ff':'#1e102a');
     if(i===4)line(x,y,x+R(12*cos(b+.62)),y+R(6*sin(b+.62)),1,light?'#e1a7ff':'#1e102a');
     x=X;y=Y
    }
   }
  };
  ctx.save();ctx.translate(R(a.x)-79,R(a.y)-36);
  if(k<1){ctx.beginPath();ctx.ellipse(79,36,k*85,k*41,0,0,TAU);ctx.clip()}
  ctx.drawImage(Regalia.sprite('voto-piso',w,h,()=>draw(false)),0,0);
  ctx.globalAlpha=RM?.23:.13+.64*Math.max(0,1-life/92)+.08*sin(life*.055);
  ctx.drawImage(Regalia.sprite('voto-luz',w,h,()=>draw(true)),0,0);
  ctx.restore()
 }
 function current(sc){
  const x=R(P.x),y=R(P.y),t=sc.surge?G.t-sc.surge:0;
  if(!sc.crk&&!sc.surge)return;
  const release=sc.release?G.t-sc.release.t:-1;
  if(sc.crk){
   const k=sc.crk;
   glow(x,y-10,16+k*31,violet,.3+.44*k);
   for(let j=0;j<14;j++){
    const a=j*2.399,r=(47+j%4*12)*(1-k)+6;
    const X=x+cos(a)*r,Y=y-9+sin(a)*r*.76;
    if(!RM)line(X,Y,X+cos(a)*5,Y+sin(a)*4,1,j%2?ice:light,.6*k);
    px(X,Y,2,2,j%3?light:violet)
   }
   shard(x,y-9,3+6*k,PI/2,'#cf88ff',light)
  }
  if(sc.surge&&!sc.release){
   for(let j=0;j<4;j++){
    const a=j*PI/2+t*.13;
    ring(x,y-4,13+j*4,.38,j===0?ice:violet,.79,a,a+1.42,2)
   }
  }
  if(release>=0&&release<53){
   const q=release/53,u=1-(1-q)**3,X=sc.release.x,Y=sc.release.y;
   if(!RM){
    for(let j=0;j<40;j++){
     const a=j*2.4,r=u*(47+(j*47)%119);
     const xx=X+r*cos(a),yy=Y-14+r*sin(a)*.65;
     if(j%4===1)line(xx,yy,xx+cos(a)*15*(1-q),yy+sin(a)*10*(1-q),2,ice,1-q);
     shard(xx,yy,2+(1-q)*(j%6),a,ink,j%3?light:violet)
    }
   }
   glow(X,Y-17,83,ice,(1-q)*.52)
  }
  if(sc.surge&&t>13&&t<73){
   for(const side of [-1,1]){
    for(let j=0;j<18;j++){
     const progress=(j*7+t*2)%40;
     const xx=x+side*(8+sin(j*4+progress*.13)*3+progress*.24);
     px(xx,y-progress,1+j%2,1+j%4,j%4?light:violet)
    }
   }
  }
 }
 // A explosão se origina na última posição da criatura. Os estilhaços obedecem à gravidade.
 function burstArt(sc){
  if(!sc.shatter)return;
  const {x,y,start}=sc.shatter,t=G.t-start;if(t>89)return;
  const u=t/89,front=1-(1-u)**4;
  const r=front*198;
  glow(x,y,119,'#ffdc8f',.65*(1-u));
  if(!RM)for(let j=0;j<4;j++){
   const r1=r*(1-j*.145);
   ring(x,y,r1,.64,j%2?light:'#ffb543',.86*(1-u),j*.72,j*.72+4.6,j%2?1:3)
  }
  for(let j=0;j<(RM?16:64);j++){
   const a=j*2.399,v=1.15+(j*17%39)*.092;
   const xx=x+cos(a)*v*t,yy=y+sin(a)*t*v*.64+t*t*.047;
   const size=(1-u)*(3+j%9);
   if(size<1||xx<cam.x-14||xx>cam.x+VIEW.w+14||yy>cam.y+VIEW.h+14)continue;
   if(t<21&&!RM)line(xx,yy,lerp1(xx,x,.46),lerp1(yy,y,.46),2,j%3?light:'#ffd25a',1-u);
   shard(xx,yy,size,a+t*.17,'#a7411d',j%3?'#ffd464':ice)
  }
 }
 return {init,dust,breath,scaleBits,splinter,wake,current,burstArt,floor}
})();
