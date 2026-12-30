/* Luz e matéria. Animação por tempo de simulação. Nenhum sorteio de combate. */
const LUZ=(()=>{
 const {sin,cos,round:ro,PI}=Math,TAU=PI*2;
 const px=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(ro(x),ro(y),ro(w),ro(h))};
 function ring(x,y,r,flat,c,a=1,start=0,end=TAU,w=1){
  ctx.strokeStyle=c;ctx.globalAlpha=a;ctx.lineWidth=w;ctx.beginPath();
  ctx.ellipse(x,y,r,r*flat,0,start,end);ctx.stroke();ctx.globalAlpha=1
 }
 function line(x,y,X,Y,w,c,a=1){
  ctx.globalAlpha=a;ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();
  ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.stroke();ctx.globalAlpha=1
 }
 // Línguas se dobram, se desprendem e esfriam. 24 fases cíclicas em pixels inteiros.
 const atlas=[];
 function tile(t){
  if(atlas[t])return atlas[t];
  const [cv,g]=mkC(48,68),a=t*TAU/24;
  const ink=['#973144','#de3631','#ff6123','#ff9a28','#ffdb51','#fffabe'];
  for(let k=0;k<6;k++)for(let j=0;j<9;j++){
   const d=(j%2?-1:1)*((8-j)>>1)*3.9,off=j*4.2,
    f=a*(1+j%2)+off,h=ro((41-Math.abs(d)*1.55)*(.76+.19*sin(f)+.12*cos(a*3+off)));
   {
    const H=ro(h*(1-k*.105));
    g.fillStyle=ink[k];
    for(let i=0;i<H;i++){
     const u=i/h,v=i/H,bend=sin(u*8-2*a+off)*u*4+sin(u*5-a)*u*5;
     const x=24+d*(1-.44*u)+bend;
     const r=(1-v**1.6)*(6-k*.69)*(.92+.26*sin(8*u-f));
     if(i>h*.56&&sin(i*.5-2*a+off)>.93)continue;
     g.fillRect(ro(x-r),62-i,Math.max(1,ro(r*2)),1)
    }
   }
  }
  for(let i=0;i<12;i++){
   const u=(t/24+i*.618)%1;
   g.fillStyle=i%2?'#ffae29':'#ffed94';
   g.fillRect(ro(7+i*11%33+4*sin(u*8+i)),ro(49-u*48),i%2+1,ro(1+3*(1-u)))
  }
  return atlas[t]=cv
 }
 function flame(x,y,size=1,smoke=true){
  if(!G.cine&&(x<cam.x-65||x>cam.x+VIEW.w+65))return;
  const opacity=ctx.globalAlpha,t=G.t+ro(x*3+y*7),k=Math.floor(t/(RM?6:3))%24;
  ctx.save();
  if(smoke&&QL>0)for(let j=0;j<4;j++){
   const u=((t+j*31)%124)/124;
   glow(x+size*(sin(u*9+j)*7+u*12),y-size*(25+57*u),size*(12+u*24),'#251933',.43*(1-u))
  }
  ctx.globalCompositeOperation='lighter';
  glow(x,y-10*size,ro(56*size),'#ff5820',opacity*(.37+.06*sin(t*.19)));
  ctx.globalCompositeOperation='source-over';
  ctx.globalAlpha=opacity;ctx.drawImage(tile((k+24)%24),ro(x-24*size),ro(y-62*size),ro(48*size),ro(68*size));
  ctx.globalCompositeOperation='lighter';glow(x,y-9*size,size*24,'#ff9f18',opacity*.46);ctx.globalAlpha=opacity;
  ctx.globalCompositeOperation='source-over';
  for(let j=0;j<8;j++){
   const u=j/8;
   px(x+size*(10*sin(j*7+t*.09)-8),y+2+j*size*1.6,(19-u*11)*size,1,j%2?'#ff793140':'#ffcb5e55')
  }
  if(!RM){
   // Partículas com aceleração ascendente. A brisa desloca a coluna e
   // a cor do pavio cai de amarelo a vermelho conforme a brasa esfria.
   const count=QL===2?7:QL?4:2;
   for(let i=0;i<count;i++){
    const u=((t+137*i)%73+73)%73/73,h=52+17*(i%3);
    const X=x+size*((i*19%29)-13+7*sin(i+u*8)+u*u*15);
    const Y=y-size*(17+h*(u*.5+.5*u*u));
    ctx.globalAlpha=opacity*(1-u*u);
    px(X,Y,1+(i%5===0),1+ro(size*2*u),u<.45?'#ffefa0':u<.8?'#ff983d':'#ed4641')
   }
  }
  ctx.restore()
 }
 function jet(x,y,H){
  ctx.save();
  for(let j=0;j<H;j+=2){
   const u=j/H,a=G.t*.35-j*.25,w=3+u*7+2*sin(a),X=x+sin(j*.18-G.t*.23)*u*3;
   px(X-w,y+j,2*w,2,'#ed4324d9');px(X-w*.75,y+j,1.5*w,2,'#ffab2b');
   px(X-w*.37,y+j,Math.max(1,w*(.71+.32*sin(a))),2,'#fff6b0')
  }
  for(let j=0;j<4;j++)flame(x+(j%2?6:-6),y+H*(1-j*.19),.65-j*.08,j===0);
  ctx.restore()
 }
 function pool(x,y,w,h,blue=false){
  const t=G.t*.047;ctx.save();ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,TAU);ctx.clip();
  const g=ctx.createLinearGradient(0,y-h,0,y+h);
  g.addColorStop(0,blue?'#192c56':'#234261');g.addColorStop(.5,blue?'#148995':'#337f92');g.addColorStop(1,blue?'#5df4e2':'#76d4cb');
  ctx.fillStyle=g;ctx.fillRect(x-w,y-h,w*2,h*2);
  for(let i=0;i<w*1.8;i++){
   const a=sin(i*13+t*1.9),X=x-w+(i*31.6)%(2*w)+3*a,Y=y-h+(i*9.6)%(2*h)+sin(t+i);
   px(X,Y,2+(i%6)+a,1,i%3?'#bbeef677':'#16456cb0')
  }
  for(let i=0;i<4;i++){
   const u=(G.t/77+i*.25)%1;
   ring(x+cos(i*9)*w*.52,y+sin(i*3)*h*.46,w*u*.49,h/w,'#e8ffff',.88*(1-u))
  }
  ctx.restore()
 }
 // A água tem 32 poses desenhadas sob demanda e compartilhadas entre
 // mapas. A cintilação, os respingos e as ondas continuam em tempo real.
 const jets=[[],[]];
 function fountain(x,y,small=false){
  if(x+64<cam.x||x-64>cam.x+VIEW.w||y+30<cam.y||y-76>cam.y+VIEW.h)return;
  const cache=jets[+small],i=RM?4:(G.t>>1)%32;
  let cv=cache[i];
  if(!cv){
   cv=cache[i]=mkC(120,100)[0];inner(cv,()=>drawWater(60,70,small,i*2),0)
  }
  ctx.drawImage(cv,ro(x)-60,ro(y)-70);
  if(!RM)for(let j=0;j<(small?4:9);j++){
   const u=(G.t*.038+j*.618)%1,X=x+sin(j*35)*u*(small?17:44);
   px(X,y-3-u*(1-u)*(26+j*3),1+(j%4===0),1,'#e9ffff')
  }
 }
 function drawWater(x,y,small,tick){
  const t=tick,scale=small?.39:1,H=small?28:33;
  ctx.save();pool(x,y,small?16:44,small?4:10,small);
  if(!small){
   for(let j=0;j<10;j++)px(x-6+sin(j+t*.13)*2,y+j,13-j*.8,1,'#22334991');
   px(x-6,y-27,12,26,'#58556a');px(x-5,y-27,8,24,'#d3bd9d');px(x-4,y-27,2,24,'#ffebc1');
   px(x-11,y-3,22,4,'#928289');px(x-9,y-3,15,2,'#efd9b7');
   ctx.fillStyle='#6e6675';ctx.beginPath();ctx.ellipse(x,y-H+2,25,6,0,0,TAU);ctx.fill();
   pool(x,y-H,23,5)
  }
  for(const s of [-1,1])for(let i=0;i<4;i++){
   const dx=(i*5+20)*scale,z=i%2?-3:3,phase=t*.12+i*2+s;
   const start=(small?3:14)+i*scale*2;
   for(let j=0;j<=38;j++){
    const u=j/38,ang=u*23-phase*2;
    const X=x+s*(start+(dx-start)*u+sin(ang)*u*.9),Y=y-H+(H+z)*u*u-14*u*(1-u);
    px(X-1,Y,3,2,'#76d6eb8a');
    if(sin(ang)<.62)px(X,Y,1,2,'#edffff')
   }
   const X=x+s*dx,Y=y+z;
   ring(X,Y,2+(t+i*6)%25*.31,.32,'#d4ffff',.9-(t+i*6)%25*.03);
   for(let j=0;j<3;j++){
    const u=((t+j*7+i*3)%21)/21;
    px(X+sin(j*4+i)*9*u,Y-24*u*(1-u),2,1,'#ffffff')
   }
  }
  if(!small)for(let j=-3;j<=3;j++)for(let i=0;i<29;i++){
   const u=((t+i+j*j*4)%29)/29;
   px(x+j*5*u,y-H-4*(16-Math.abs(j)*3)*u*(1-u),1+(j===0),2,i%3?'#ccfff4':'#89d3ed')
  }
  ctx.globalCompositeOperation='lighter';glow(x,y-21,40,'#70dfe8',.22);ctx.restore()
 }
 function canal(inside){
  const t=G.t*.027;
  for(let y=Math.max(176,Math.floor(cam.y/4)*4);y<Math.min(830,cam.y+VIEW.h);y+=4){
   for(let x=Math.floor(cam.x/42)*42;x<cam.x+VIEW.w;x+=42){
    const X=x+ro(sin(y*5+x+t)*11);
    if(inside(X,y)||inside(X+21,y))continue;
    px(X,y,5+13*(.5+.5*sin(x+y+t)),1,y%12?'#5984a274':'#6599acaa')
   }
   if(y>712)for(const X of [445,720,1140,1450,1630]){
    if(X<cam.x-20||X>cam.x+VIEW.w+20)continue;
    px(X+sin(y*2+t*2)*9-5,y,9+7*sin(y*.8+t),2,y%12?'#f89a435e':'#ffe195ad')
   }
  }
 }
 const shadeCache=new WeakMap();
 function cast(a,img,x,y,z){
  if(a.lie||a.hidden||z>62||a.alpha===0||!img.width)return;
  let im=shadeCache.get(img);
  if(!im){const [c,g]=mkC(img.width,img.height);g.drawImage(img,0,0);g.globalCompositeOperation='source-in';g.fillStyle='#1e132e';g.fillRect(0,0,c.width,c.height);shadeCache.set(img,c);im=c}
  const fire=G.name==='yard'||G.scene?.crise||G.scene?.ruin;
  let source=G.name==='yard'?D.hx:G.name==='studio'?x<221?98:375:Math.floor(x/240)*240+110;
  if(G.scene?.crise){
   const c=G.scene.crise;
   let best=1e6;
   for(const [X,Y] of c.d.lights){
    const m=(X-x)**2+(Y-y)**2;
    if(m<best){source=X;best=m}
   }
   for(const [X,Y,,i] of c.d.fronts||[]){
    const m=(X-x)**2+(Y-y)**2;
    if(!shibuya()['valve'+i]&&m<best){source=X;best=m}
   }
   if(c.warn&&c.warn.t>c.warn.T*.52&&Math.abs(c.warn.x-x)<87)source=c.warn.x
  }
  const slope=fire?clamp((source-x)*.006,-.91,.91)+.034*sin(G.t*.2+x):G.name==='cidade'?-.59:-.42;
  ctx.save();ctx.globalAlpha=(a.alpha??1)*(fire?.46:.31)*clamp(1-z/85,.2,1);
  ctx.translate(x,y);ctx.transform(a.flip?-1:1,0,slope,fire?-.45:-.34,0,0);
  ctx.drawImage(im,-img.width/2,-FY-z);ctx.restore()
 }
 function aura(a,x,y){
  if(a.lie||a.hidden||a.necro)return;
  const aw=a===P&&a.awakeMul>1,red=a.passiva||a.aura==='red',ice=a.aura==='ice'||a.id==='lucios',gold=a.id==='estein'||a.id==='kaiser';
  if(!(aw||a.aura||a.power||a.passiva||a.raise||a===P&&a.eyesV))return;
  const color=red?'#ff1843':gold?'#ffb538':ice?'#50ddff':'#b55aff',core=red?'#250819':gold?'#fff5a8':ice?'#cdffff':'#fce8ff';
  const t=G.t*(RM?.04:.105),r=aw?22:15;
  ctx.save();ctx.globalCompositeOperation='lighter';glow(x,y-18,r*2.4,color,aw?.31:.3);ctx.globalCompositeOperation='source-over';
  for(let j=0;j<(aw?7:5);j++){
   const b=t+j*2.4,side=j%2?-1:1,h=(aw?57:41)*(.69+.29*sin(b*.79)),v=side*(r+2*sin(b));
   let X=x+v*.6,Y=y-2;
   for(let k=1;k<=8;k++){
    const u=k/8,U=x+v*(.56+sin(u*PI)*.47)+sin(u*9-b*2)*4+u*side*4,V=y-u*h;
    line(X,Y,U,V,(1-u)*5+.5,red?'#140d1f':color,.62);line(X,Y,U,V,1.3,j%3?core:color,.68);
    X=U;Y=V
   }
   px(x+v+sin(b)*6,y-((G.t+j*7)%52),2,3,core)
  }
  if(!RM&&QL!==0){
   const c=red?'#ff274a':ice?'#abfaff':gold?'#fff1ab':'#ffe6ff';
   for(let j=0;j<(aw?18:10);j++){
    const u=(j*.618+G.t*(.014+.002*(j%4)))%1,b=j*2.4+t*.7;
    const X=x+(r+6)*cos(b)*(1-u*.37),Y=y-2-u*(aw?61:46)+sin(b)*5;
    ctx.globalAlpha=sin(PI*u)*.94;
    px(X,Y,1+j%2,1+(j%3),j%3?c:core)
   }
  }
  for(let j=0;j<3;j++)ring(x,y-1,r+3,.28,j?color:core,.75,t+j*2.1,t+j*2.1+1.45,1.6);
  ctx.restore()
 }
 function slash(p,x,y){
  const spin=p.combo===4,u=clamp(((spin?18:14)-p.atkT)/11,0,1),dir=p.combo===2?-1:1;
  const a=Math.atan2(p.fy,p.fx)+dir*(spin?u*7.1:u*2.95-1.38);
  const r=spin?35:p.weapon?28:p.awakeMul>1?31:22;
  const c=p.passiva?'#e12c45':p.awakeMul>1?'#be7cff':p.combo>=3?'#ffc15d':'#8fcef0';
  ctx.save();
  for(let i=0;i<16;i++){
   const k=i/16,q=a-dir*k*(spin?4.8:1.92)*Math.min(1,u*3),X=x+cos(q)*r,Y=y-16+sin(q)*r*.63;
   line(X,Y,x+cos(q-dir*.15)*r,y-16+sin(q-dir*.15)*r*.63,1+6*(1-k),c,(1-k)*.68);
   px(X,Y,2,2,i<9?'#fffbd4':c)
  }
  ctx.restore()
 }
 function ray(x,y,X,Y,fire=false,scale=1){
  const a=Math.atan2(Y-y,X-x),d=Math.hypot(Y-y,X-x),t=G.t,c=fire?'#ff5011':'#962cff',hot=fire?'#ffba24':'#de92ff';
  ctx.save();ctx.translate(x,y);ctx.rotate(a);
  // Nos golpes à queima-roupa, os anéis cabem entre a mão e o alvo.
  const spread=clamp(d/100,.33,1);
  scale*=.61+.39*spread;
  for(let i=0;i<d;i+=3){
   const v=i/d,w=scale*(fire?4+v*16:8+v*3),j=sin(i*.17-t*.56)*w*.18;
   px(i,j-w*1.3,4,w*2.6,c+'bc');px(i,j-w,4,w*2,hot);px(i,-w*.49,4,w,'#fff8dc')
  }
  ctx.globalCompositeOperation='lighter';
  for(let k=0;k<3;k++){
   let U=0,V=0;
   for(let j=1;j<=22;j++){
    const u=j/22,h=spread*sin(u*PI)*(sin(j*14+t*.67+k*2)*8+cos(k*7+j*2-t*.3)*13);
    line(U,V,u*d,h,k===1?2:1,hot,.9);U=u*d;V=h
   }
  }
  for(let j=0;j<=5;j++)glow(d*j/5,0,28,c,.32*spread);
  for(let j=0;j<3;j++){
   const u=((t*2+j*17)%50)/50;
   ctx.save();ctx.translate(u*d,0);ctx.rotate(PI/2);ring(0,0,(11+16*u)*spread,.25,'#fff2cd',.9-u*.6,0,TAU,2);ctx.restore()
  }
  glow(d,0,40,hot,.63*spread);glow(0,0,30,hot,.52*spread);ctx.restore()
 }
 function pulse(p){
  const u=(G.t-p.shockStart)/23;if(!(u>=0&&u<=1))return;
  const r=52*(1-(1-u)**3),x=p.x,y=p.y-10;
  ctx.save();ctx.globalCompositeOperation='lighter';
  for(let i=0;i<7;i++){
   const a=i*TAU/7+u*.95;ring(x,y,r,.59,i%2?'#9fdfff':'#cd70ff',1-u,a,a+.76,2+5*(1-u));
   line(x+cos(a)*r*.69,y+sin(a)*r*.42,x+cos(a)*r,y+sin(a)*r*.59,2,'#ddaaff',1-u)
  }
  glow(x,y,64,'#af53ff',.66*(1-u));ctx.restore()
 }
 return {px,ring,line,flame,jet,pool,fountain,canal,cast,aura,slash,ray,pulse}
})();
