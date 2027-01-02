/* Superfícies de água em espaço de mundo. Só os reflexos passam pela refração.
   Barcos, peixes, espuma e fontes são desenhados em planos independentes. */
const CidadeAgua=(()=>{
 const {floor:F,round:R,sin,cos,max,min,PI,abs}=Math;
 let margem,lago,river,pond,flow,pondLight,boats;
 const silk='#b9ffff',white='#fff7dd';
 function prepare(city){
  boats=city.boats;
  // Separa o tabuleiro das pontes, as pedras da borda e os guarda-corpos.
  river=new Path2D();let x=0;
  for(const [c,w] of CidadeArte.bridges){
   river.rect(x,1585,c-w/2-8-x,133);x=c+w/2+8
  }
  river.rect(x,1585,CidadeArte.width-x,133);
  pond=new Path2D();
  for(let j=-94;j<=94;j++){
   const r=F(134*Math.sqrt(1-(j/99)**2)+3*sin(j*.087));
   if(r>35){pond.rect(1690-r,978+j,r-35,1);pond.rect(1725,978+j,r-35,1)}
  }
  function bank(x,y,w,h){
   const [a,g]=mkC(w,h);g.drawImage(city.bg,x,y,w,h,0,0,w,h);
   for(const p of city.props)if(p.px+p.sw>x&&p.px<x+w&&p.py<y+h&&p.y>=y&&p.y<=y+h+20)
     g.drawImage(p.img,p.px-x,p.py-y,p.sw,p.sh);
   return a
  }
  margem=bank(0,1300,1900,284);lago=bank(1528,735,324,150);
  const seed=prng(48319);
  flow=waves(false,seed);pondLight=waves(true,seed)
 }
 // Padrão periódico com filetes de luz, fundo escuro e cristas fragmentadas.
 function waves(calm,seed=prng(48319)){
  const [im,g]=mkC(384,224);
  for(let i=0;i<(calm?610:1580);i++){
   const x=F(seed()*384),y=F(seed()*224),w=R(2+seed()**2*26),d=seed();
   g.fillStyle=d<.42?'#043653':d<.94?'#9bf4ec':'#fff5cf';
   g.globalAlpha=(d<.94?.13:.48)*(.4+seed()*.6);
   for(let k=-1;k<=0;k++){
    g.fillRect(x+k*384,y,w,1);g.fillRect(x+k*384-2,y+1,R(w*.44),1)
   }
  }
  return im
 }
 function ring(x,y,r,a,ratio=.33){
  if(a<=0||r<1)return;
  ctx.globalAlpha=a;ctx.fillStyle=silk;
  const h=max(1,R(r*ratio));
  for(let j=-h;j<=h;j++){
   const b=R(r*Math.sqrt(max(0,1-(j/(h+.12))**2))),w=abs(j)===h?max(1,R(r*.47)):2;
   const u=R(x),v=R(y)+j;
   ctx.fillRect(u-b,v,w,1);ctx.fillRect(u+b-w,v,w,1)
  }
 }
 function glint(x,y,t,w,h,amp,evening){
  // Rastro especular de uma luz que se reflete nas pequenas ondas da superfície.
  ctx.fillStyle=evening?'#ffab57':'#ffefd1';
  for(let j=0;j<h;j+=2){
   const v=sin(j*6.52+x+t*2.1)+sin(j*.51-t*3.6);
   if(v<-.8)continue;
   const d=j/h,r=1+R((.15+.82*d)*w*(.64+v*.29));
   ctx.globalAlpha=amp*(1-d)*(.58+.22*v);
   ctx.fillRect(R(x-r*.5+w*(.17+.46*d)*sin(t*1.8+j*5.2)),y+j,r,1)
  }
 }
 function reflect(src,l,r,base,top,bottom,time,calm,night){
  // O reflexo perde intensidade com a distância da margem.
  const stride=QL===0?3:2;
  for(let y=top;y<bottom;y+=stride){
   const v=y-base,d=v/(calm?188:133);
   const wave=sin(y*.43+time*2.1)+.58*sin(y*.91-time*3.3)+.32*sin(y*6.08-time);
   const ox=R(wave*(1+2.5*d)),dy=R(wave*1.4);
   const sy=src.height-stride-max(0,F(v*(calm?.74:2.06))+dy);
   if(sy<0)continue;
   ctx.globalAlpha=(calm?.27:.39)*(1-.78*d)+.04*night;
   ctx.drawImage(src,l-(calm?1528:0),sy,r-l,stride,l+ox,y,r-l,stride)
  }
 }
 function reflectedActors(sc,t){
  for(const a of sc.actors){
   if(a.hidden||a.y<1495||a.y>1568||a.x<cam.x-21||a.x>cam.x+VIEW.w+21)continue;
   const im=frameOf(a),k=R(1591+(1564-a.y)*.5);
   ctx.save();ctx.translate(R(a.x),k);ctx.scale(a.flip?-1:1,-1);
   ctx.globalAlpha=.43;
   for(let i=0;i<FY;i+=3)ctx.drawImage(im,0,i,im.width,3,-im.width/2+R(sin(t*4+i)*1.8),R((i-FY)*.68),im.width,2);
   ctx.restore()
  }
 }
 function fish(t,cx=1690,cy=978,rx=78,ry=49,wave=null,impact=1){
  for(let i=0;i<10;i++){
   const s=i%2?1:-1,v=t*(.29+(i%4)*.044)+i*4.237;
   let x=cx+s*(rx+(22+i%3*4)*sin(v)*rx/78),y=cy+ry*cos(v)+8*sin(v*1.36+i);
   let dx=s*(22+i%3*4)*cos(v)*rx/78,dy=-ry*sin(v)+11*cos(v*1.36+i);
   if(wave&&impact<1){
    const a=x-wave.x,b=y-wave.y,d=Math.hypot(a,b);
    const push=max(0,1-d/90)*min(1,impact*5)*(1-impact)**2;
    x+=a*push;y+=b*push;
    dx+=a*push*2;dy+=b*push*2
   }
   const kick=sin(6*t+i*2.33);
   ctx.save();ctx.translate(R(x),R(y));
   ctx.rotate(Math.atan2(dy,dx));
   ctx.globalAlpha=.37;ctx.fillStyle='#072639';ctx.fillRect(-6,3,14,5);
   ctx.globalAlpha=.83;ctx.fillStyle=i%3?'#ff873d':'#fff4d8';
   ctx.fillRect(-6,-2,12,4);ctx.fillRect(-3,-3,7,6);
   ctx.fillRect(-8,R(kick)-1,3,2);ctx.fillRect(-10,R(kick*2)-2,3,4);
   ctx.fillStyle=i%3?'#fff3c5':'#eb6438';ctx.fillRect(0,-2,3,4);
   ctx.fillRect(-5,-1,2,2);ctx.fillStyle='#112833';ctx.fillRect(4,-2,1,1);
   ctx.restore();
   const age=(t*.48+i*.31)%1;
   ring(x-s*6,y,age*11,.25*(1-age))
  }
 }
 function surface(sc,calm){
  const t=CidadeLuz.t,night=CidadeLuz.night;
  const base=calm?884:1585,top=max(F(cam.y)-2,base),bottom=min(F(cam.y)+VIEW.h+2,calm?1074:1718);
  const left=max(F(cam.x)-10,calm?1546:0),right=min(F(cam.x)+VIEW.w+10,calm?1834:1900);
  if(left>=right||top>=bottom)return;
  ctx.save();ctx.clip(calm?pond:river);
  ctx.fillStyle=calm?'#0d596e':'#145a70';ctx.globalAlpha=.33;
  ctx.fillRect(left,top,right-left,bottom-top);
  if(calm)fish(t);
  reflect(calm?lago:margem,left,right,base,top,bottom,calm?t*.58:t,calm,night);
  if(!calm)reflectedActors(sc,t);
  const scroll=R((t*(calm?3:21))%384),Y=base-2;
  ctx.globalAlpha=calm?.68:.85;
  for(let x=F((left-scroll)/384)*384+scroll;x<right;x+=384)ctx.drawImage(calm?pondLight:flow,x,Y);
  ctx.globalCompositeOperation='lighter';
  const motion=calm?3:18;
  for(let k=0;k<(QL===0?50:115);k++){
   const x=F((k*97.23+t*motion+(calm?sin(t+k)*4:0))%(calm?290:381))+(calm?1545:0);
   const y=base+F((k*37.37+sin(k*.63+t*.53)*2)%(calm?187:133));
   const spark=sin(k*2.71+t*(1.7+k%5*.48));
   if(spark<.06||y<top-3||y>bottom+3)continue;
   let u=calm?x:x+Math.ceil((left-x-9)/381)*381;
   while(u<right){
    ctx.fillStyle=k%5===0?'#ffe795':'#92f4ff';ctx.globalAlpha=.13+.46*spark*spark;
    ctx.fillRect(u,y,2+R(spark*(k%7)),1);
    if(spark>.975&&k%2===0)CidadeLuz.star(u+2,y,3,'#fffade',.69);
    u+=calm?290:381
   }
  }
  if(!calm)for(const [x,y,r] of sc.lights){
   if(y<1430||y>1547||x<left-23||x>right+23||r>22)continue;
   glint(x,1587,t,25,123,.35+.64*night,true)
  }
  else{
   glint(1729,908,t*.7,17,90,.25+.56*night,true);
   glint(1608,922,t*.74,26,92,.4-.19*night,false)
  }
  ctx.globalCompositeOperation='source-over';
  if(!calm)for(const p of boats){
   if(p.x+68<left||p.x-68>right)continue;
   const x=p.x+R(1.6*sin(t*.89+p.x)),y=p.y+R(1.16*sin(t*1.82+p.x));
   const im=CidadeArte.sprites.boat;
   for(let j=0;j<19;j++){
    ctx.globalAlpha=.47-j*.022;
    ctx.drawImage(im,0,35-j,110,1,x-55+R(sin(t*3+j)*2),y+3+j,110,1)
   }
   for(let j=0;j<3;j++){
    const age=(t*.54+j/3)%1;ring(x+39+age*15,y-1,age*16,.64*(1-age),.25)
   }
   ctx.globalAlpha=1;ctx.drawImage(im,x-55,y-36)
  }
  for(let k=0;k<(calm?10:19);k++){
   const age=(t*.45+k*.47)%1;
   ring(calm?1570+k*173%249:k*317%1895,base+16+k*193%(calm?149:109),age*18,.5*(1-age))
  }
  ctx.restore()
 }
 function fountain(p,t=CidadeLuz.t){
  ctx.save();ctx.translate(p.px,p.py);
  const alpha=ctx.globalAlpha;
  // Cascata em três níveis. As gotas nascem no bocal, aceleram e terminam na bacia.
  function jet(x,y,dx,dy,lift,phase,spread){
   const n=QL===0?10:19;
   const bend=.95*sin(t*2.8+phase)+.4*sin(t*5.1+phase);
   ctx.fillStyle='#74dceb';ctx.globalAlpha=.29*alpha;
   ctx.beginPath();ctx.moveTo(x,y);
   ctx.quadraticCurveTo(x+dx*.54+bend,y-lift*2,x+dx,y+dy);
   ctx.strokeStyle='#94f5ff';ctx.lineWidth=1.7;ctx.stroke();
   for(let i=0;i<n;i++){
    const f=(t*(lift>8?1.22:1.57)+phase+i/n)%1;
    const u=x+dx*f+2*bend*f*(1-f),v=y+dy*f*f-4*lift*f*(1-f);
    ctx.globalAlpha=alpha*(.48+.37*cos(i*4+phase+t*3));
    ctx.fillStyle=i%3?'#eaffff':'#7cdbe9';
    ctx.fillRect(R(u),R(v),1,1+F(f*2))
   }
   const a=(t*2+phase)%1;
   ring(x+dx,y+dy,a*spread,(1-a)*.85*alpha,.28);
   for(let k=0;k<4;k++){
    const r=(a+k*.25)%1;
    ctx.globalAlpha=(1-r)*alpha;ctx.fillStyle=white;
    ctx.fillRect(R(x+dx+(k%2?-1:1)*r*(5+k)),R(y+dy-13*r*(1-r)),1,2)
   }
  }
  if(p.kind==='fountain'){
   // Na praça de Belt a água sai da concha sob a águia.
   for(const side of [-1,1]){
    jet(46+side*6,49,side*10,16,4,.35*side+1,6);
    jet(46+side*18,67,side*3,13,2,.25*side+2,4);
    jet(46+side*29,67,side*2,13,1,.55*side+3,4)
   }
   jet(46,49,0,16,1,.35,6);
   const boost=G.scene.flow||0;
   if(boost>0)for(const sign of [-1,1])jet(46+4*sign,49,25*sign,29,12*boost,.2*sign+3,7);
   ctx.restore();return
  }
  for(const side of [-1,1]){
   jet(50,20,side*8,5,13+sin(t*2)*1.2,side*.3+1,4);
   jet(50+side*14,26,side*3,15,2.1,side*.16+2,5);
   jet(50+side*25,42,side*4,20,2.3,side*.73+3,7);
   jet(50+side*17,44,side*2,23,1.24,side*.21+4,6)
  }
  jet(50,27,0,15,1,.24,4);jet(50,44,0,25,1,.95,7);
  for(let i=0;i<20;i++){
   const x=15+i*17%71,y=63+R(4*sin(i));
   ctx.fillStyle='#b9ffff';ctx.globalAlpha=alpha*(.42+.39*sin(4*t+i*3.1));ctx.fillRect(x,y,4,1)
  }
  ctx.restore()
 }
 // Reflexos emissivos ficam acima da luz ambiente, sempre dentro da água.
 function lanterns(sc){
  const x=cam.x,X=x+VIEW.w,y=cam.y,Y=y+VIEW.h,n=CidadeLuz.night,t=CidadeLuz.t;
  if(n<.02)return;
  if(Y>1584&&y<1719){
   ctx.save();ctx.clip(river);
   for(const [u,v,r] of sc.lights){
    if(v<1430||v>1547||u<x-32||u>X+32||r>22)continue;
    CidadeLuz.halo(u,1605,23,62,'#ffa038',.47*n);
    glint(u,1586,t,28,105,.95*n,true)
   }
   for(const [a,w] of CidadeArte.bridges){
    if(a+w/2<x-50||a-w/2>X+50)continue;
    for(let side=-1;side<=1;side+=2){
     const u=a+side*(w/2+12);
     CidadeLuz.halo(u,1593,22,52,'#f59c51',.43*n);
     glint(u,1586,t+.16*side,27,83,.92*n,true);
     if(a!==920){
      CidadeLuz.halo(u,1715,25,33,'#ffac56',.56*n);
      glint(u,1697,t+side,19,25,.67*n,true)
     }
    }
   }
   ctx.restore()
  }
  if(X>1557&&y<1074&&Y>884){
   ctx.save();ctx.clip(pond);
   CidadeLuz.halo(1732,926,24,49,'#ffa130',n*.5);glint(1731,906,t*.66,23,73,n*.77,true);
   CidadeLuz.halo(1647,1051,22,41,'#ff9230',n*.51);glint(1646,1038,t*.8,18,41,n*.68,true);
   ctx.restore()
  }
 }
 return {prepare,surface,fountain,lanterns,waves,glint,ring,fish}
})();
