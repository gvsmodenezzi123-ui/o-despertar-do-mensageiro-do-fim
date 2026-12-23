// Efeitos sincronizados ao relógio da simulação. Sem temporizadores ou sorteios.
const POWERS=(()=>{
 const violet='#ab60ff',frost='#6cdeff',sun='#ffbd42',fire='#ff5828',mint='#57ff9b',
  red='#ff183c',ink='#12081e',white='#fff9de',tau=Math.PI*2;
 const sin=Math.sin,cos=Math.cos,round=Math.round,unit=x=>clamp(x,0,1);
 const now=()=>RM?G.t*.18:G.t;
 const dense=()=>!RM&&QL>0;
 const lit=STAGE.shine;
 function point(x,y,c,w=1,h=w){ctx.fillStyle=c;ctx.fillRect(round(x),round(y),w,h)}
 function line(x,y,u,v,c,w=1){
  ctx.beginPath();ctx.moveTo(round(x)+.5,round(y)+.5);ctx.lineTo(round(u)+.5,round(v)+.5);
  ctx.lineWidth=w;ctx.strokeStyle=c;ctx.stroke()
 }
 function star(x,y,c,size){
  const r=Math.max(1,round(size));
  point(x-r,y,c,2*r+1,1);point(x,y-r,c,1,r*2+1);point(x-1,y-1,white,3,3)
 }
 // Faixa afilada com um fio de luz na borda de ataque.
 function crescent(x,y,r,ry,start,span,c,width=4){
  if(r<=0||ry<=0||!span)return;
  const n=dense()?20:12;
  for(let j=0;j<2;j++){
   ctx.beginPath();
   for(let i=0;i<=n*2;i++){
    const k=i>n?(2*n-i)/n:i/n,a=start+span*k;
    const d=i>n?width*Math.sin(k*Math.PI)*(j?.32:1):0;
    const X=round(x+(r-d)*cos(a)),Y=round(y+(ry-d*.7)*sin(a));
    if(i)ctx.lineTo(X,Y);else ctx.moveTo(X,Y)
   }
   ctx.fillStyle=j?white:c;ctx.fill()
  }
 }
 function gather(x,y,c,r,strength){
  const t=now(),n=dense()?9:4;
  lit(x,y,14+18*strength,c,.22+.34*strength);
  for(let i=0;i<n;i++){
   const f=((t+i*17)%29)/29,a=i*2.4+f*.95+t*.023,q=r*(1-f);
   const X=x+q*cos(a),Y=y+q*sin(a)*.77;
   line(X,Y,X+cos(a-.35)*5,Y+sin(a-.35)*4,c);point(X,Y,white)
  }
  star(x,y,c,2+strength*4)
 }
 function flame(x,y,c,len,dir,phase){
  const t=now(),s=.55+.45*sin(t*.15+phase);
  const height=len*(.73+.27*s),w=1+len*.09;
  for(let j=0;j<height;j++){
   const k=j/height,X=x+dir*(sin(k*5+t*.16+phase)*2.2+k*k*4);
   const size=round(w*(1-k)*(1+.3*sin(k*6+t*.2)));
   point(X-size,y-j,c,size*2+1,1);
   if(k<.65)point(X,y-j,white,1,1)
  }
 }
 function tint(a){
  if(a.id==='jinichi')return (G.name==='a3dune'||a.aura)?red:sun;
  if(a.id==='estein')return frost;
  if(a.id==='sora')return mint;
  if(a.id==='lucios')return '#79c6ff';
  if(a.id==='timb')return '#ff9358';
  if(a.id==='suip')return '#68f5d4';
  if(a===P&&a.risk>=76)return red;
  return a===P||a.aura==='v'?violet:sun
 }
 function actor(a,x,y){
  if(a.hidden||a.lie||a.alpha===0)return;
  const hero=a===P,t=now(),c=tint(a),ten=hero?unit((a.ten||0)/100):0;
  const active=a.aura||a.passiva||a.buffT>0||a.eyesV&&G.scene?.combat;
  const k=active?1:hero&&G.scene?.combat&&!G.cut?ten:0;
  if(G.scene?.voto&&!G.scene.voto.done&&hero)return;
  if(!k&&!a.raise&&!a.static&&!a.swing&&!a.leap&&!a.atkT&&!a.guard&&!a.chg&&!(a.kForm>0))return;
  ctx.save();ctx.globalAlpha=a.alpha??1;
  if(k>.07){
   const beat=.5+.5*sin(t*(.085+k*.045)),r=12+k*15+beat*3;
   lit(x,y-14,r,c,.06+k*.16);
   ctx.save();ctx.translate(x,y);ctx.scale(1,.32);lit(0,0,r*1.32,c,.18+k*.33);ctx.restore();
   const n=dense()?Math.ceil(3+6*k):3;
   for(let i=0;i<n;i++){
    const u=((t*(.6+k*.65)+17*i)%44)/44,d=i%2?-1:1;
    const X=x+d*(7+4*sin(u*5+i)+k*6*u)-(a.moving?(a.fx||0)*u*10:0);
    const Y=y-2-u*(22+24*k);
    ctx.globalAlpha=(a.alpha??1)*sin(Math.PI*u)*(.25+.75*k);
    line(X,Y,X+d*sin(t*.15+i)*2,Y+2+5*k,c,2);point(X,Y,white)
   }
   ctx.globalAlpha=a.alpha??1;
   if(active&&a.id!=='jinichi'&&dense())for(const d of [-1,1])flame(x+d*9,y-3,c+'a8',14+6*beat,d,d*4);
  }
  if(a.raise||a.static||a.chg>=15||(a.kForm>0&&a.katana)){
   const f=a.flip?-1:1;
   gather(x+f*8,y-(a.raise?32:17),a.chg>=15?sun:c,16,unit((a.chg||a.kForm||20)/35))
  }
  if(!hero&&a.leap)for(let i=0;i<3;i++)line(x,y-6-i*7,x-12*(a.fx||1),y-3-i*7,c+'ab');
  ctx.restore()
 }
 function strike(a,x,y){
  if(a.lie||a.hidden)return;
  const swing=a.atkT>0||a.swing>0;
  if(!swing&&!a.guard)return;
  const c=tint(a),angle=Math.atan2(a.fy??0,a.fx??(a.flip?-1:1));
  ctx.save();
  if(a.guard){
   const q=now()*.15;
   for(let i=0;i<3;i++){
    const z=angle-1.2+i*.83;
    crescent(x,y-15,17+sin(q+i),19,z,.76,frost,3)
   }
   const z=angle+sin(q*.53);star(x+cos(z)*17,y-15+sin(z)*19,frost,2)
  }
  if(swing){
   const heavy=a.combo>=3||a.id==='estein',dir=a.combo===2||a.pose==='atk2'?-1:1;
   const max=a.combo===4?18:14,u=unit(1-(a.atkT||a.swing)/max);
   const reach=a.id==='estein'?36:a.katana||a.blade?28:heavy?22:17;
   const z=angle+dir*(a.combo===4?u*tau:2.7*u-1.25);
   ctx.globalAlpha=Math.max(.08,Math.sin(u*Math.PI));
   crescent(x,y-14,reach,reach*.84,z,-dir*(heavy?2.6:1.8),c,heavy?6:4);
   if(dense())crescent(x,y-14,reach+4,reach*.84+3,z-dir*.25,-dir*1.22,c,2);
   const X=x+cos(z)*reach,Y=y-14+sin(z)*reach*.84;
   if(u>.1&&u<.8){lit(X,Y,14,c,.4);star(X,Y,c,3)}
  }
  ctx.restore()
 }
 function slash(s){
  const angle=s.ang??(s.big?-.12:.3),r=s.len||(s.big?80:30),k=unit(s.t/(s.len?14:s.big?30:20));
  ctx.save();ctx.translate(s.x,s.y);ctx.rotate(angle);
  const size=(s.big?8:5)*k;
  ctx.globalAlpha=unit(k*3);
  for(let i=-r;i<=r;i++){
   const f=Math.max(0,1-Math.abs(i/r)),w=round(size*f);
   point(i,-w-1,violet,1,2*w+3);point(i,-w,ink,1,2*w+1);point(i,0,white);
   if(i%5===0){
    const d=i%2?-1:1;
    point(i,d*(w+1+(1-k)*16*f),i%3?white:violet,2,1)
   }
  }
  for(const d of [-1,1]){
   line(-r*.67,d*(1-k)*11,r*.77,d*(1-k)*-8,violet);
   lit(d*r*.58,0,21,violet,k*.48)
  }
  star(r*(1-2*k),0,violet,6*k);ctx.restore()
 }
 function moon(l){
  ctx.save();ctx.translate(l.x,l.y-14);ctx.rotate(Math.atan2(l.vy,l.vx));
  const t=now();
  for(const d of [-1,1]){
   for(let i=1;i<24;i++){
    const u=i/24;
    point(-7-i,d*(13-u*7+sin(i*.25+t*.26)*u*4),i%5?violet:'#e9cdff',2,1)
   }
   star(-7,13*d,violet,2+sin(t*.24+d))
  }
  ctx.restore()
 }
 // Luz e estilhaços dos impactos compartilham o tempo do golpe.
 const impacts=[];
 function hit(x,y,c,size=18){
  if(impacts.length>=18)impacts.shift();
  impacts.push({x,y,c,size,t:G.t})
 }
 function clear(){impacts.length=0}
 function impact(o,age){
  const {x,y,c,size}=o,k=age/18,n=dense()?11:6;
  ctx.save();ctx.globalAlpha=1-k;
  lit(x,y,size*1.55,c,.55*(1-k));
  for(let i=0;i<n;i++){
   const z=i*2.4+o.t,r=(.45+.55*((i*37)%11)/10)*size;
   const q=r*(1-(1-k)**3),a=q*(.4+.6*k);
   const X=x+cos(z)*q,Y=y+sin(z)*q*.73;
   line(x+cos(z)*a,y+sin(z)*a*.73,X,Y,c,2);
   point(X,Y,white)
  }
  if(age<7)star(x,y,c,size*(1-age/7)*.52);
  ctx.restore()
 }
 function visible(x,y,r=42){return x>=cam.x-r&&x<cam.x+VIEW.w+r&&y>=cam.y-r&&y<cam.y+VIEW.h+r}
 function comet(x,y,dx,dy,c,r=4){
  if(!visible(x,y))return;
  const t=now(),angle=Math.atan2(dy,dx);
  ctx.save();ctx.translate(round(x),round(y));ctx.rotate(angle);
  lit(0,0,r*4,c,.56);
  const n=dense()?4:2;
  for(let i=0;i<n;i++){
   const k=(t*1.8+i*11)%19,u=r*(i%2?1:-1)*.7;
   line(-k,u+sin(t*.24+i),-k-r*2,u*1.6,c,i<2?2:1)
  }
  for(let i=0;i<r*4;i++){
   const q=i/(r*4),w=round(r*(1-q)*(1+.14*sin(t*.26+i*.7)));
   point(-i,-w,c,1,2*w+1);
   if(q<.5)point(-i,-w*.5,white,1,w+1)
  }
  star(1,0,c,r);ctx.restore()
 }
 function stream(x,y,u,v,c){
  const dx=u-x,dy=v-y,len=Math.hypot(dx,dy),t=now();
  ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(dy,dx));
  for(let i=0;i<3;i++){
   for(let j=0;j<12;j++){
    const k=(j+1)/12,f=j/12;
    const bend=q=>sin(q*Math.PI)*(5+i*2)*sin(q*7+t*.26+i*2);
    line(len*f,bend(f),len*k,bend(k),i?c:white,i?1:2)
   }
  }
  star(len*(t%9)/9,0,c,4);lit(len,0,20,c,.55);ctx.restore()
 }
 function surge(o,flatten=.5){
  const {x,y,r,max,c}=o;
  if(!(r>3&&max>0)||!visible(x,y,r))return;
  const k=unit(r/max),t=now(),col=c||violet;
  ctx.save();ctx.globalAlpha=1-k;
  for(let i=0;i<3;i++){
   const z=t*.07+i*tau/3;
   crescent(x,y,r,r*flatten,z,1.45,col,3);
   if(dense())point(x+r*cos(z),y+r*flatten*sin(z)-k*9,col,2)
  }
  if(k<.48)lit(x,y,24,col,.26*(1-k));
  ctx.restore()
 }
 // Textura vertical contínua dentro da faixa de dano. Preserva as duas bordas.
 function breath(h){
  const phase=now()*.28;
  ctx.save();ctx.translate(h.x,h.y);
  point(0,0,'#ac241eab',h.w,h.h);
  for(let j=0;j<h.h;j+=2){
   const z=j*.092-phase,mid=h.w*.5+sin(z)*3;
   const r=15+sin(2*z)*2+sin(j*.31-phase)*2;
   point(mid-r,j,fire,round(2*r),2);
   point(mid-r*.7,j,sun,round(1.4*r),2);
   for(const d of [-1,1]){
    const X=mid+d*(4+sin(z*1.8+d*2)*4);
    point(X-2,j,'#fff4af',4+round(2*cos(z+d)),2);
    if((j+round(phase*11))%13<3)point(mid+d*(r+1),j,white,2,2)
   }
  }
  for(const x of [0,h.w-1])point(x,0,'#ffeb93',1,h.h);
  ctx.restore()
 }
 function dragon(sc){
  const t=now();
  if(sc.beam){
   const x=P.x,y=P.y-20,u=sc.beam.x,v=sc.beam.y;
   stream(x,y,u,v,violet);gather(x,y,violet,22,1);
   for(let i=0;i<3;i++){
    const k=((t+i*6)%18)/18;
    const X=x+(u-x)*k,Y=y+(v-y)*k;
    crescent(X,Y,10+k*8,6+k*3,t*.3+i,4,violet,3)
   }
   lit(u,v,48,violet,.47)
  }
  if(sc.dome)for(let i=0;i<3;i++)crescent(P.x,P.y-4,30,28,Math.PI+i*1.05,.52+.18*sin(t*.2+i),violet,3);
  if(sc.bar?.on){
   const x=sc.bar.x2,y=sc.bar.y;
   if(sc.lu?.raise&&!sc.lu.hidden){
    const a=sc.lu,energy=unit(sc.bar.hp/100);
    for(const d of [-1,1]){
     const X=clamp(a.x+d*42,0,x);
     for(let i=0;i<6;i++){
      const f=((i*7+t)%42)/42;
      point(a.x+(X-a.x)*f,a.y-30+(y-a.y+30)*f-12*sin(f*Math.PI),frost,2)
     }
    }
    for(let i=0;i<8;i++){
     const X=12+24*i;
     crescent(X,y,12,4,Math.PI,3.14,energy>.3?frost:red,2)
    }
   }
   for(let i=0;i<14;i++){
    const u=(i*17+t*.8)%x;
    point(u,y-1-sin(u*.09+t*.12)*2,i%2?frost:white,3,1)
   }
  }
 }
 function hazard(h){
  if(h.t<0)return;
  const t=now(),x=h.x,y=h.y,k=unit(h.t/(h.tele||h.T||1));
  if(h.k==='lane'||h.k==='gf'){
   const active=h.k==='gf'||k>=1;
   if(!visible(x,y,h.h))return;
   if(!active){
    for(const d of [0,h.w-2])for(let i=0;i<5;i++){
     const Y=y+(t*2+i*h.h/5)%h.h;
     line(x+d,Y,x+d,Y+4,sun,2)
    }
    gather(x+h.w*.5,y,fire,18,k)
   }else{
    const f=h.k==='gf'?unit(1-h.t/h.life):1;
    for(let i=0;i<(dense()?15:7);i++){
     const X=x+5+(i*19)%(h.w-10),Y=y+(i*41+t*(h.k==='gf'?.25:3))%h.h;
     flame(X,Y,i%2?fire:sun,5+f*(h.k==='gf'?10:23),i%2?1:-1,i*5)
    }
    lit(x+h.w/2,y+h.h/2,65,fire,.26*f)
   }
  }else if(h.k==='fb'&&h.init)comet(x,y,h.vx,h.vy,h.ref?violet:fire,5);
  else if(h.k==='qfb')comet(x,y,h.tx-h.sx,h.ty-h.sy-113*cos(k*Math.PI),frost,5);
  else if(h.k==='beam'&&G.name==='yard'&&Number.isFinite(x))stream(D.hx,D.hy+8,x,y,mint);
  else if(h.k==='tail'&&h.sx!=null)comet(h.sx,y,h.dir,0,sun,8);
  else if(h.k==='wing'||h.k==='gust'){
   for(let i=0;i<14;i++){
    const d=i%2?-1:1,f=((t*(1+k*4)+i*39)%120)/120;
    const X=cam.x+VIEW.w*(.5+d*f*.55),Y=cam.y+VIEW.h*((i*.37+f*.3)%1);
    line(X,Y,X+d*(6+18*k),Y+5,'#ffefc194')
   }
  }else if(h.k==='ring')surge({x,y,r:h.r,max:420,c:sun},.6);
  else if(['rock','slam','panel','drop','rain','shard','boom'].includes(h.k)&&Number.isFinite(x)&&h.t<(h.tele||h.T)){
   const r=h.r||12;for(let i=0;i<3;i++)crescent(x,y,r,r*.5,t*.09+i*2,.55+k,sun,2);
   if(h.k==='rock'||h.k==='drop'||h.k==='shard'||h.k==='rain')comet(x,y-110*(1-k),0,1,h.k==='rain'?violet:h.k==='shard'?mint:sun,3)
  }
 }
 function beast(q){
  if(q.dead||q.st==='hide'||q.hidden)return;
  const s=q.face<0?-1:1,x=q.x+s*52,y=q.y-44-(q.z||0),t=now();
  if(q.st==='fire')gather(x,y,frost,27,unit(q.t/26));
  if(q.st==='swipe'&&q.t>=14&&q.t<31){
   const k=(q.t-14)/17;
   for(let i=0;i<3;i++)crescent(x-s*10,y+21,38+i*5,28+i*5,(s<0?Math.PI:0)+s*(k*3-1.5),-s*1.4,fire,4)
  }
  if(q.st==='pounce'&&q.z>0)comet(q.x,q.y-q.z-20,q.tx-q.px,q.ty-q.py,sun,6);
  if(q.st==='tail')for(let i=0;i<3;i++)crescent(q.x-96,q.y,17+i*5,10+i*3,t*.14+i,1.9,mint);
  if(q.st==='gust'||q.st==='roar')for(let i=0;i<6;i++){
   const u=(t*2+i*14)%84;
   crescent(q.x,q.y-22,u,u*.52,i*2+t*.08,1.5,frost,3)
  }
 }
 function alchemist(sc){
  const j=sc.J,c=j.big?mint:violet,t=now();
  if(!j.hidden&&/W$/.test(j.st))gather(j.x+(j.flip?-11:11),j.y-26,c,25,unit(j.t/32));
  if(j.st==='dash'||j.st==='charge')for(let i=0;i<3;i++)comet(j.x-j.dx*9,j.y-9-i*9,j.dx,j.dy,c,3);
  if(j.st==='slamW'&&j.tx!=null)for(let i=0;i<4;i++){
   const a=i*1.57+t*.07;point(j.tx+cos(a)*26,j.ty+sin(a)*13,mint,2)
  }
  for(const f of sc.flasks){
   const k=f.t/f.T;
   comet(f.sx+(f.tx-f.sx)*k,f.sy+(f.ty-f.sy)*k-sin(k*Math.PI)*40,f.tx-f.sx,f.ty-f.sy-126*cos(k*Math.PI),mint,3)
  }
  for(const p of sc.pools){
   for(let i=0;i<3;i++)crescent(p.x,p.y,p.r,p.r*.5,i*2+t*.055,1.3,mint,2);
   lit(p.x,p.y,23,mint,.25+.08*sin(t*.12))
  }
 }
 function malik(sc,m){
  if(!m||m.hidden)return;
  const x=m.x,y=m.y-(m.z||0),t=now(),u=m.t||0;
  if(/^(orbs|meteor|storm|roar|spikes|vitri|quake|claws)$/.test(m.st)){
   const c=/storm|meteor|roar/.test(m.st)?fire:violet;
   gather(x,y-33,c,30,unit(u/24));
   for(let i=0;i<5;i++){
    const z=t*.08+tau*i/5;
    const X=x+cos(z)*23,Y=y-18+sin(z)*14;
    line(X,Y,X+cos(z)*4,Y-7,ink,3);point(X,Y,c,2)
   }
  }
  if(/^(claw|flurry|knee|claws)$/.test(m.st)){
   const z=Math.atan2(m.ay??P.y-y,m.ax??P.x-x);
   for(let i=0;i<3;i++){
    crescent(x,y-16,25+i*5,22+i*4,z+.84*sin(t*.33),-1.65,i===1?sun:red,4)
   }
  }
  if(m.st==='vanish'||m.st==='leap')for(let i=0;i<10;i++){
   const X=x+sin(i*12)*14,Y=y-(i*7+t*2)%56;
   line(X,Y,X,Y+10,i%2?ink:violet)
  }
  if(m.spots)for(const [X,Y] of m.spots)for(let i=0;i<3;i++)crescent(X,Y,22,11,t*.11+i*2,1,fire,2);
  if(m.qr&&m.st==='quake')surge({x,y,r:m.qr,max:220,c:sun});
  if(sc.roar)surge({...sc.roar,max:170,c:sun});
  for(const s of sc.spk||[]){
   if(s.t<24||s.t>60)continue;
   const h=22*unit((s.t-24)/4)*unit((60-s.t)/12);
   line(s.x-5,s.y,s.x,s.y-h,violet);line(s.x+4,s.y,s.x,s.y-h,ink,2);
   if(s.t<34)star(s.x,s.y-h,violet,3)
  }
 }
 function sky(sc){
  const t=now();
  for(const h of sc.orbs||[]){
   if(h.t<0)continue;
   const k=h.t/h.T;
   comet(h.sx+(h.tx-h.sx)*k,h.sy+(h.ty-h.sy)*k,h.tx-h.sx,h.ty-h.sy,h.c||fire,h.big?9:4)
  }
  if(sc.herc&&sc.es){
   const a=sc.es;
   for(const d of [-1,1])flame(a.x+d*9,a.y-(a.z||0),fire,26,d,d);
   gather(a.x,a.y-30-(a.z||0),sun,21,.65)
  }
  if(sc.meteor){
   const m=sc.meteor,x=m.x,y=m.y-200+m.s*90,r=10+m.s*60;
   if(!m.split){
    for(let i=0;i<6;i++){
     const z=t*.06+i*1.047;
     crescent(x,y,r+4,r+4,z,.84,fire,8);
     comet(x+r*cos(z),y+r*sin(z),-1,2,sun,4)
    }
   }else if(sc.es&&sc.cut>0)slash({x:sc.es.x,y:sc.es.y-142,ang:0,len:190,t:14*sc.cut,big:true})
  }
  if(sc.zeus&&P.id==='estein'){
   for(let i=0;i<3;i++){
    const z=t*.09+i*2.1;
    crescent(P.x,P.y-16,25,29,z,1.15,i?frost:sun,3)
   }
   if(sc.dis)gather(P.x,P.y-33,sun,36,unit(sc.dis.g/100));
   if(sc.bolt)stream(sc.bolt.x0,sc.bolt.y0,sc.bolt.x1,sc.bolt.y1,frost)
  }
  if(sc.fogT&&sc.so){
   for(let i=0;i<8;i++){
    const x=sc.so.x+((t*1.2+i*57)%182)-91;
    crescent(x,sc.so.y-i*5,28,7,.4,2.3,'#98ffe697',2)
   }
  }
 }
 function allies(sc){
  const t=now();
  if(sc.zap&&sc.col&&sc.ji)stream(sc.ji.x-4,sc.ji.y-20,sc.col.x,sc.col.y-20,sun);
  if(G.name==='yard'&&sc.ji&&!sc.ji.hidden&&/^atk/.test(sc.ji.pose||'')){
   const a=sc.ji,z=Math.atan2(a.fy||0,a.fx||(a.flip?-1:1));
   crescent(a.x,a.y-16,19,17,z+(t%10)*.19,-1.8,sun,4)
  }
  if(sc.jump&&G.name==='a3ascent'){
   const j=sc.jump;
   for(let i=1;i<=8;i++){
    const f=unit((j.t-i)/j.T);
    const X=j.sx+(j.tx-j.sx)*f,Y=j.sy+(j.ty-j.sy)*f-j.h*sin(Math.PI*f);
    point(X,Y-5,i%2?violet:white,2,2)
   }
  }else if(sc.chg>6&&G.name==='a3ascent')gather(P.x,P.y-4,violet,23,unit(sc.chg/70));
  for(const b of sc.knives||[]){
   if(!Number.isFinite(b.vx+b.vy)||b.dead)continue;
   line(b.x,b.y,b.x-b.vx*3,b.y-b.vy*3,'#9cfaffac');
   if(b.t%9<3)star(b.x,b.y,frost,2)
  }
  for(const v of sc.vents||[])if(v.st==='jet'&&visible(v.x,v.y)){
   for(let i=0;i<4;i++){
    const k=((i*9+t)%36)/36;
    crescent(v.x+sin(k*6)*3,v.y-k*27,4+5*k,4,Math.PI,2.86,'#ace6fa88',2)
   }
  }
 }
 function field(sc){
  if(!sc||!sc.mapW||!P)return;
  ctx.save();
  allies(sc);
  if(G.name==='yard')dragon(sc);
  if(sc.q&&G.name==='c2room')beast(sc.q);
  if(G.name==='c2reactor'&&sc.J)alchemist(sc);
  if(G.name.startsWith('a3')){
   if(G.name==='a3dune'||G.name==='a3estein')malik(sc,sc.m);
   sky(sc)
  }
  for(const h of sc.hz||[])hazard(h);
  for(const r of sc.rings||[])surge(r);
  for(const a of sc.arcs||[]){
   if(!Number.isFinite(a.x0+a.y0+a.x1+a.y1))continue;
   const c=a.c||(G.name==='a3dune'?red:sun);
   stream(a.x0,a.y0,a.x1,a.y1,c);
   if(a.c===mint||a.c==='#6aff8a'){
    for(let i=0;i<4;i++)star(a.x1+sin(i*7)*12,a.y1+10-(now()+i*11)%30,mint,3)
   }
  }
  for(const b of sc.bolts||[]){
   const k=b.t/b.T;
   if(Number.isFinite(k))comet(b.x+(b.tx-b.x)*k,b.y+(b.ty-b.y)*k,b.tx-b.x,b.ty-b.y,mint,4)
  }
  for(const e of sc.en||[]){
   if(e.dead||e.hidden||e.hide||!visible(e.x,e.y))continue;
   const x=e.x,y=e.y-(e.z||0)-12,c=e.type?fire:e.k==='verme'?sun:mint;
   if(/^(rear|aim|coil|wind|raise|warn|mark|sting|jet|zap)$/.test(e.st))gather(x,y,c,14,unit(e.t/30));
   if(/^(dash|dive|charge|lunge|strike|erupt)$/.test(e.st)){
    const z=Math.atan2(e.dy??P.y-e.y,e.dx??P.x-x);
    crescent(x,y,16,12,z-.9,1.8,c,4)
   }
  }
  for(const e of sc.ep||[])if(!e.dead&&Number.isFinite(e.vx+e.vy))comet(e.x,e.y,e.vx,e.vy,G.name==='yard'?sun:mint,3);
  for(let i=impacts.length-1;i>=0;i--){
   const o=impacts[i],age=G.t-o.t;
   if(age>=18||age<0)impacts.splice(i,1);
   else if(visible(o.x,o.y))impact(o,age)
  }
  ctx.restore()
 }
 // Limite de fontes móveis para evitar preencher o canvas inteiro por partícula.
 function lighting(sc,lights){
  const out=lights.slice(),t=now(),limit=out.length+(dense()?9:4);
  function add(x,y,r,c,k){
   if(out.length>=limit||!visible(x,y,r)||!Number.isFinite(x+y+r+k))return;
   out.push({x,y,r:round(r/4)*4,c,a:unit(k),ca:k*.11})
  }
  if(!RM)for(let i=0;i<lights.length;i++){
   const L=lights[i];if(!L.c||!visible(L.x,L.y,L.r))continue;
   const wave=1+.065*sin(t*.105+L.x)+.04*sin(t*.17+L.y);
   out[i]={...L,ca:(L.ca??.22)*wave,a:unit((L.a??1)*wave)}
  }
  if(!sc)return out;
  for(const a of sc.actors||[]){
   if(a.hidden||a.lie)continue;
   const k=a.aura||a.passiva||a.eyesV?1:a.atkT>4?.72:a===P&&sc.combat?unit(P.ten/100)*.6:0;
   if(k>.12)add(a.x,a.y-16-(a.z||0),28+24*k+sin(t*.12)*3,tint(a),k*.66)
  }
  for(const h of sc.hz||[]){
   if(h.t<0)continue;
   if(h.k==='lane'&&h.t>=h.tele)add(h.x+h.w/2,h.y+65,80,fire,.8);
   if((h.k==='fb'&&h.init)||h.k==='qfb')add(h.x,h.y,36,h.k==='qfb'?frost:fire,.77)
  }
  for(const e of impacts){
   const k=unit(1-(G.t-e.t)/18);if(k>0)add(e.x,e.y,40,e.c,k*.72)
  }
  return out
 }
 return {breath,actor,strike,slash,moon,field,lighting,hit,clear};
})();
