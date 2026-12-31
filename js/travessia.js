/* Travessia de Shibuya. A cena tem 360 px de altura lógica. Cada faixa
   usa a distância percorrida no chão e sua própria profundidade. */
const Travessia=(()=>{
 const {cos,sin,PI,round:R}=Math;
 const pos=(x,w)=>((x%w)+w)%w;
 const bands={};
 function strip(id,w,h,build){
  if(bands[id])return bands[id];
  const [c,p]=mkC(w,h),rand=prng(819+id.length);
  const r=(x,y,u,v,color)=>{p.fillStyle=color;p.fillRect(R(x),R(y),R(u),R(v))};
  build(p,r,rand,w,h);
  return bands[id]=c
 }
 function skyline(p,r,rnd,w,h){
  const body=['#251d44','#2c244e','#302242','#372552','#171537'],windows=['#feab65','#b78cab','#df6680','#985b8f','#8770b0','#ffdd88'];
  for(let x=0;x<w;){
   const b=23+R(rnd()*55),y=29+R(rnd()*64)+(x%350<180?17:-9),face=b*.67;
   r(x,y,b,h-y,body[Math.floor(rnd()*5)]);r(x,y,b,1,'#fb9173');r(x,y,1,h,'#181336');
   r(x+face,y+1,b-face,h,'#ae4e613d');r(x+b-1,y,1,h,'#e5736e');
   for(let a=0;a<2;a++)r(x+4+rnd()*(b-16),y-5,8,5,'#37224c');
   if(rnd()>.45){
    r(x+b/2,y-21,1,18,'#382145');r(x+b/2-3,y-17,7,1,'#382145');r(x+b/2,y-23,1,2,'#ff4a43')
   }
   const c=windows[R(rnd()*5)];
   for(let j=y+4;j<h;j+=7){
    r(x+1,j-1,b-2,5,'#110f2a80');
    for(let i=3;i<b-4;i+=5){
     r(x+i,j,3,3,rnd()>.69?c:'#544065');
     if(rnd()>.91)r(x+i,j,2,1,'#ffe39f')
    }
   }
   x+=b+R(rnd()*3)
  }
 }
 function deck(p,r,rnd,w,h){
  const fill=p.createLinearGradient(0,0,0,h);fill.addColorStop(0,'#372345');fill.addColorStop(.45,'#693859');fill.addColorStop(1,'#150e2c');r(0,0,w,h,fill);
  for(let i=0;i<6;i++){
   const y=[0,5,12,21,32,46][i],size=48+i*16;
   r(0,y,w,1,'#1a102c');r(0,y+1,w,1,'#b8656188');
   for(let j=0;j<w;j+=size){
    r(j,y,2,5+i*2,'#211539');r(j+2,y,1,4+i*2,'#a95160');
    for(let k=0;k<7;k++)r(j+3+rnd()*(size-8),y+2+rnd()*(3+i),rnd()*10,1,rnd()>.5?'#f071653b':'#130d282e')
   }
  }
  for(let i=0;i<1400;i++)r(rnd()*w,rnd()*h,2+rnd()*8,1,rnd()<.4?'#f7ad843d':'#38224970');
  r(0,0,w,2,'#dd785e');r(0,3,w,1,'#090a20')
 }
 function fence(p,r,rnd,w,h){
  const violet='#191431';
  for(let x=0;x<w;x+=16){
   r(x,6,3,h,violet);r(x+2,7,1,h,'#9d4b5d');r(x+4,7,1,h,'#2e1c3b')
  }
  for(let i=0;i<w;i+=128){
   r(i,0,9,h,violet);r(i+1,4,3,h,'#492a51');r(i+7,3,1,h,'#c15c63');
   r(i-1,1,11,4,violet);r(i,1,9,1,'#ff9964');r(i-2,h-9,13,9,violet)
  }
  for(const y of [5,15,h-11]){
   r(0,y,w,5,violet);r(0,y,w,1,y===5?'#f9a070':'#9d4b5d');r(0,y+3,w,1,'#3f2a48')
  }
  r(0,h-4,w,5,'#100e23')
 }
 function train(p,r,rnd,w,h){
  for(let x=0;x<w;x+=140){
   r(x,3,140,30,'#140d23');r(x+2,2,136,28,'#776181');r(x+3,1,134,2,'#ffb095');
   r(x+3,7,134,14,'#211a3c');r(x+3,22,134,3,'#a92b43');
   for(let i=x+6;i<x+127;i+=18){
    r(i,8,15,11,'#ffb764');r(i,8,15,2,'#fff4b5');
    if(rnd()>.3){r(i+6,12,3,4,'#50344b');r(i+4,16,7,3,'#39233f')}
    r(i+10,8,1,12,'#391f40')
   }
   r(x+21,2,36,2,'#985873');r(x+36,0,44,2,'#4f385b');
   for(const door of [20,91]){
    r(x+door,4,19,25,'#3b2947');r(x+door+1,5,17,23,'#776181');r(x+door+2,7,15,10,'#ffc77f');r(x+door+9,5,1,23,'#2e2140')
   }
  }
 }
 function poles(p,r,rnd,w,h){
  const x=122;
  for(const [start,dy] of [[50,27],[60,18],[82,43]]){
   for(let j=0;j<w;j++){
    const v=pos(j-x,w)/w;r(j,start+4*dy*v*(1-v),1,1,'#1d1634')
   }
   r(x-18,start,38,3,'#1e132e');r(x-12,start-4,4,5,'#231631');r(x+9,start-3,3,5,'#231631')
  }
  r(x-3,28,6,h,'#160e29');r(x-3,28,1,h,'#7f434c');r(x+2,28,1,h,'#cb6453');
  r(x-7,27,13,3,'#301b38');r(x-7,26,13,1,'#ffb473');
  for(let k=0;k<9;k++)r(x-4,32+k*13,8,2,'#402039');
  r(x+3,101,9,28,'#211531');r(x+4,103,7,1,'#a76152')
 }
 function scroll(g,layer,dist,y,width){
  for(let x=-R(pos(dist,layer.width));x<width;x+=layer.width)g.drawImage(layer,x,R(y))
 }
 function birds(g,t,w,h,color='#281a3d'){
  g.fillStyle=color;
  for(let i=0;i<8;i++){
   const x=R(pos(.93*w-t*18-11*i,w+90)-42),y=R(h*.208+10*sin(.7*t+i*.32)+Math.abs(4-i)*5);
   const a=sin(t*12+i*.27),s=1+i%2;
   for(let j=-3;j<=3;j++)g.fillRect(x+s*j,y-R(1.32*Math.abs(j)*a),s,1.5)
  }
 }
 function light(g,x,y,r,c,a){
  const f=g.createRadialGradient(x,y,0,x,y,r);f.addColorStop(0,c);f.addColorStop(1,c+'00');
  g.save();g.globalCompositeOperation='lighter';g.globalAlpha=a;g.fillStyle=f;g.fillRect(x-r,y-r,2*r,2*r);g.restore()
 }
 function breeze(g,t,w,h,front){
  for(let i=0;i<(front?16:49);i++){
   const seed=i+(front?78:0),freq=seed*71.8;
   const x=pos(freq*11-t*(front?420+i*12:70+i*2.3),w+44)-22;
   const y=pos(seed*67+t*18+sin(t*2+freq)*8,h+32)-20;
   const s=front?2:1;
   g.fillStyle=i%2?'#ffb0a2':'#ffddaf';
   g.save();g.translate(R(x),R(y));g.rotate(sin(freq+t*2)*.92);
   g.globalAlpha=front?.68:.85;g.fillRect(-s,0,3*s,s);g.fillRect(0,-s,s,1+sin(t*6+i)*s);g.restore()
  }
 }
 function draw(g,w,h,imgs,time,vertical,mini=false){
  const t=time/60,baseW=w/h*360,ground=304,dist=t*459;
  g.save();g.scale(w/baseW,h/360);
  const xHero=baseW*(vertical?.535:.73)+sin(t*.95)*4;
  // Horizonte fixo, bairros, viaduto, trem, fiação, grade e piso.
  scroll(g,strip('predios',1480,154,skyline),dist*.046,140,baseW);
  birds(g,t,baseW,360);
  g.fillStyle='#2b1d41';g.fillRect(0,250,baseW,16);g.fillStyle='#df775d';g.fillRect(0,250,baseW,1);
  const trainX=baseW-pos((t+.86)*248,baseW+1690);
  g.drawImage(strip('trem',840,33,train),R(trainX),217);
  for(let i=0;i<20;i++)g.fillRect(R(trainX-3+i),236,1,1);
  light(g,trainX,236,23,'#ff8654',.7);
  scroll(g,strip('postes',488,234,poles),dist*.29,19,baseW);
  light(g,baseW*(vertical?.70:.83),200,89,'#fc7221',.32+.09*sin(t*2));
  breeze(g,t,baseW,270,false);
  scroll(g,strip('grade',512,68,fence),dist*.8,210,baseW);
  scroll(g,strip('piso',768,86,deck),dist,277,baseW);
  const n=Math.floor(time/4)%8,air=n%4===0;
  g.fillStyle='#150b2799';g.beginPath();g.ellipse(xHero-15,ground+3,air?56:65,4,0,0,Math.PI*2);g.fill();
  const hero=imgs.corrida;
  if(hero?.naturalWidth){
   const size=mini?158:211,side=size/409;
   const sx=Math.round((n%4)*hero.naturalWidth/4),sy=n<4?0:444;
   const origin=xHero-208*side,top=ground-409*side;
   const step=()=>g.drawImage(hero,sx,sy,443,430,R(origin),R(top),443*side,430*side);
   g.save();g.translate(0,ground*2+1);g.scale(1,-1);g.globalAlpha=.2;step();g.restore();
   step()
  }
  if(!RM){
   for(let i=0;i<14;i++){
    const q=pos(t*3.75+i*.023,1);
    g.fillStyle=i%2?'#ffc585':'#e87351';g.globalAlpha=(1-q)*.68;
    g.fillRect(R(xHero+15-q*(123+i*2)),R(ground-Math.sin(q*PI)*(i%6)*2.5),R(5-4*q),1)
   }
   g.globalAlpha=1;breeze(g,t,baseW,342,true)
  }
  // Contraste reservado ao logotipo, sem cobrir a silhueta de Shin.
  const shade=g.createLinearGradient(0,0,vertical?0:baseW,vertical?358:0);
  if(vertical){shade.addColorStop(.65,'#0c081a00');shade.addColorStop(.87,'#0c081a2b');shade.addColorStop(1,'#0c081a')}
  else{shade.addColorStop(0,'#09071bfa');shade.addColorStop(.28,'#0d0922e9');shade.addColorStop(.43,'#0d0621b8');shade.addColorStop(.59,'#0e081900')}
  g.fillStyle=shade;g.fillRect(0,0,baseW,361);g.restore()
 }
 return {draw,birds,light}
})();
