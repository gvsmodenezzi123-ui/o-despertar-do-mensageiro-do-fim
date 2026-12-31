/* Cenas do livro. O desenho usa coordenadas locais de 832 × 468.
   A câmera enquadra a cena primeiro, depois entram os planos e os efeitos. */
const Fabula=(()=>{
 const {cos,sin,PI,sqrt,round:R}=Math,TAU=PI*2;
 const frac=x=>x-Math.floor(x),ease=x=>x*x*(3-2*x),unit=x=>clamp(x,0,1);
 const light=Travessia.light;
 function rect(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(R(x),R(y),w,h)}
 function line(g,ax,ay,bx,by,c,w){
  g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(ax,ay);g.lineTo(bx,by);g.stroke()
 }
 function polygon(g,c,...points){
  g.fillStyle=c;g.beginPath();
  for(const [x,y] of points)g.lineTo(x,y);
  g.closePath();g.fill()
 }
 function star(g,x,y,r,c){
  if(r<1)return;
  polygon(g,c,[x,y-r],[x+r*.12,y-r*.14],[x+r*.86,y],[x+r*.12,y+r*.14],[x,y+r],[x-r*.12,y+r*.14],[x-r*.86,y],[x-r*.12,y-r*.14]);
  rect(g,x-1,y-1,2,2,'#fffce4')
 }
 function ring(g,x,y,r,color,alpha,width=2){
  g.save();g.globalAlpha=unit(alpha);g.strokeStyle=color;g.lineWidth=width;g.beginPath();g.arc(x,y,r,0,TAU);g.stroke();g.restore()
 }
 function rain(g,t,a,b,c,d,n=84){
  g.save();g.beginPath();g.rect(a,b,c,d);g.clip();
  for(let i=0;i<n;i++){
   const z=frac(i*.634),x=a+frac(i*.3718-t*.035)*c,y=b+frac(i*.8263+t*(.74+z*1.43))*d;
   line(g,x,y,x-1.6-z*2,y+7+z*17,i%2?'#98ceff58':'#faf5ff3f',.78+z*.8)
  }
  g.restore()
 }
 function dust(g,t,c,amount,fall=1){
  g.save();
  for(let i=0;i<amount;i++){
   const z=frac(i*.634),phase=frac(i*.446+t*(.031+.088*z)*fall);
   const x=832*frac(i*.3617-.039*t*z)+12*sin(i+t*2.8),y=phase*466;
   g.globalAlpha=sin(phase*PI)*(.61+.38*sin(i+t*3));
   rect(g,x,y,z*3+1,z*2+1,c);
   if(z>.92)star(g,x,y,4+3*sin(t*4+i),c)
  }
  g.restore()
 }
 function wind(g,t,color){
  for(let i=0;i<22;i++){
   const s=1+i%3,x=970*frac(i*.328-t*.11*(1+i%3))-72,y=30+385*frac(i*.78+t*.1)+31*sin(i+2*t);
   g.save();g.translate(x,y);g.rotate(t*2+i);g.fillStyle=color;g.beginPath();
   g.ellipse(0,0,s*3.5,1+s*(.6+.44*sin(t*3+i)),0,0,TAU);g.fill();g.restore()
  }
 }
 function falls(g,t,sets,color){
  for(const [x,y,w,h] of sets){
   for(let i=0;i<25;i++){
    const a=frac(i*.631+t*(1.1+.08*(i%8))),dx=x+frac(i*.936)*w;
    rect(g,dx,y+h*a*a,1+i%2,2+7*a,color);
    if(i%3===0)rect(g,dx+sin(t*5+i)*4,y+h-a*9,3,2,'#e1ffff91')
   }
  }
 }
 function swirl(g,t,x,y,scale=1){
  g.save();g.translate(x,y);g.rotate(-.4);g.globalCompositeOperation='lighter';
  for(let i=1;i<265;i++){
   const a=i*2.4+t*1.58,d=frac(i*.06314+t*.133),r=scale*(15+255*d);
   const b=a+r*.005,X=r*cos(b),Y=.42*r*sin(b);
   g.globalAlpha=.89*sin(d*PI);
   rect(g,X,Y,1+i%3,1+i%2,'#ffd25e');if(i%14===0)star(g,X,Y,4+(i%3)*3,'#fff7bf')
  }
  g.restore();light(g,x,y,105*scale,'#ffad3a',.53+.26*sin(t*3))
 }
 function spurt(g,t,x,y,d,count,col){
  for(let i=0;i<count;i++){
   const p=frac(t*.74+i*.618),dir=(i*.842)%TAU,r=5+p*d;
   const u=x+r*cos(dir),v=y+r*sin(dir)*.7;
   line(g,u,v,u-(4+16*p)*cos(dir),v-(3+9*p)*sin(dir),col,2.6*(1-p))
  }
 }
 function veil(g,t,lost){
  // Os fachos convergem para a lanterna. Com a guerra, passam direto pelo guia.
  const n=lost?42:12;
  for(let i=0;i<n;i++){
   const v=frac(i*.618+t*(.15+.04*(i%3))),z=frac(i*.942);
   const point=q=>lost?[50+660*q+65*sin(q*5+i),330-225*q+65*cos(i+q*4)]:
    [845-449*q+80*sin(i+q*4)*(1-q),365-241*q+87*sin(i*.42+q*6)*(1-q)];
   const [x,y]=point(v),r=2+z*4;
   g.save();g.globalAlpha=sin(v*PI);
   for(let k=0;k<13;k++){
    const [a,b]=point(v-k*.009),[c,d]=point(v-(k+1)*.009);
    line(g,a,b,c,d,'#91fff380',r*.74*(1-k/14))
   }
   light(g,x,y,5*r,'#4cffe0',.71);
   g.fillStyle='#dcfff6';g.beginPath();g.arc(x,y,r,0,TAU);g.fill();g.restore()
  }
  light(g,lost?216:404,lost?341:134,99,'#51efa8',.52+.23*sin(4*t))
 }
 function comet(g,t,x,y,u,v,a,c){
  const pos=p=>[x+(u-x)*p,y+(v-y)*p+a*sin(p*PI)];
  for(let i=0;i<16;i++){
   const [x0,y0]=pos(t-i*.014),[x1,y1]=pos(t-(i+1)*.014);
   line(g,x0,y0,x1,y1,c,5*(1-i/16))
  }
  const [ex,ey]=pos(t);light(g,ex,ey,34,c,.9);star(g,ex,ey,11,'#ffffff')
 }
 function conflict(g,t,f){
  for(let i=0;i<7;i++){
   const k=i%2,at=frac(i*.27+t*.93);
   comet(g,at,k?902:-65,55+i*29,445,143,(i%3-1)*76,k?'#ff4824':'#ffea97')
  }
  const r=frac((f-96)/101);
  ring(g,445,146,585*r,'#ffdf9c',.98*(1-r),8*(1-r)+.5);
  ring(g,445,146,531*r,'#fffacd',.72*(1-r));
  light(g,445,146,140+180*r,'#ffb647',.34+.65*(1-r));
  spurt(g,t*1.6,446,144,204,54,'#fff1bb')
 }
 function fire(g,t,sites){
  for(const [x,y,z] of sites){
   for(let k=0;k<19;k++){
    const p=frac(k*.69+t*(1.5+k%4*.09)),dx=x+z*(frac(.399*k)-.5)*1.7;
    const u=dx+z*p*(.21+.19*sin(14*p+k)),v=y-p*z,r=(1-p)*z*.16;
    polygon(g,k%2?'#f9922878':'#ffcf227d',[u-r,v],[u,v-r*4],[u+r,v],[u,v+r])
   }
   light(g,x,y-13,z*1.75,'#ff5312',.49+.14*sin(t*11+x)+.1*sin(t*4+y))
  }
  dust(g,t,'#ffb357',118,-1.4)
 }
 function strike(g,f){
  const a=frac((f-32)/74);
  if(a<.6){
   g.save();g.globalAlpha=1-a/.6;
   for(let k=0;k<42;k++){
    const x=749-a*(193+320*frac(k*.145)),y=254+400*a*a-694*a*frac(k*.6432);
    line(g,x,y,x-6,y+a*7-4,'#ffac43',2);rect(g,x,y,3,2,'#fff6a8')
   }
   g.restore()
  }
  light(g,749,254,107,'#ff9929',Math.max(.08,1-a*5))
 }
 function waves(g,t,i,f){
  if(i===5){
   const p=unit(f/114);
   for(let j=0;j<6;j++){
    let x=336,y=250;
    for(let k=1;k<=12;k++){
     const v=k/12,u=x,old=y;
     x=336+p*157*v+sin(k*22+t*43+j)*13;
     y=250-p*62*v+sin(k*8+j+t*21)*18;
     line(g,u,old,x,y,j%2?'#ffca40aa':'#ffffc2',1.5)
    }
   }
   light(g,332,251,151,'#ffad37',.84);light(g,494,186,72+55*p,'#ffe773',p);
   spurt(g,t,491,185,197,67,'#ffce66')
  }else if(i===6||i===22){
   const x=i===6?414:415,y=i===6?187:199;
   for(let j=0;j<5;j++){
    const a=t*1.34+j*TAU/5,dx=x+175*cos(a),dy=y+64*sin(a)-55*cos(a);
    light(g,dx,dy,31,['#ff4400','#fff4b5','#47ffd4','#85b3ff','#ffcd72'][j],.88);
    star(g,dx,dy,13,'#fffcd2')
   }
   if(i===22){
    const p=unit((f-77)/122);
    if(p>0){
     ring(g,x,y,p*550,'#ffba60',1-p,4);
     spurt(g,p*.8,x,y,510,90,'#f7b748');
     light(g,539,188,162,'#ffaa2b',.6+.35*sin(PI*p))
    }
   }
  }
 }
 function scene(g,s,t,f){
  const blink=.46+.1*sin(t*16)+.1*cos(t*8),i=s.i;
  if(i===0){
   rain(g,t,0,0,832,468,371);light(g,564,235,153,'#ff8822',blink);
   for(let j=0;j<29;j++){
    const x=frac(j*.382)*310,y=354+110*frac(j*.954),a=frac(j*.772+t*1.6);
    g.save();g.translate(x,y);g.scale(1,.28);ring(g,0,0,a*15,'#87d7ff',1-a);g.restore()
   }
   wind(g,t*.68,'#ffb4ceab')
  }else if(i===1||i===12){
   rain(g,t,359,0,141,58,29);rain(g,t,710,0,33,103,15);
   dust(g,t,'#ffbd52',45,-.78);light(g,447,345,154,'#ff922c',blink);
   star(g,567,386,25+14*sin(3*t),'#fff89f')
  }else if(i===2||i===24){
   swirl(g,t,432,159);star(g,555,202,31+20*sin(t*3),'#fffde3');
   if(i===2)light(g,438,159,91+700*unit((f-126)/42),'#fffacd',unit((f-120)/46))
  }else if(i===3){
   rain(g,t,465,0,196,165,61);rain(g,t,456,173,36,129,26);
   light(g,61,106,130,'#ffd25f',blink);dust(g,t,'#ffda84',37,-1)
  }else if(i===4||i===21){
   dust(g,t,'#aeaaff',161,-.34);
   for(let j=0;j<3;j++){
    const p=frac(t*.33+j/3);ring(g,244,214,422*p,'#9997fe',.51*sin(PI*p),1.5)
   }
   if(i===21)for(let k=0;k<5;k++){
    const v=unit((f-26*k)/73),x=350+k*85,y=184+72*cos(k);
    const a=i===21?1-v:v;star(g,x,y,18*a,'#fff2bb');light(g,x,y,35,'#a789ff',a*.75)
   }
  }else if(i===5||i===6||i===22){
   dust(g,t,'#ffd276',100,-1);waves(g,t,i,f)
  }else if(i===7||i===11){
   falls(g,t,i===7?[[295,230,24,79],[348,331,14,94],[640,92,4,77]]:[[354,197,33,105],[540,295,19,127],[110,160,10,75]],'#cff5ff8c');
   light(g,i===7?485:374,i===7?144:92,180,'#ffda82',.48);Travessia.birds(g,t*2,780,440,'#162448');
   wind(g,t*.44,i===11?'#fff6d8':'#f3df72')
  }else if(i===8){
   fire(g,t,[[215,259,33],[276,168,16],[548,91,39]]);
   spurt(g,t*.71,548,86,98,42,'#ff433b');light(g,549,75,76,'#b80207',blink);
   falls(g,t,[[192,253,21,72],[128,355,18,84],[341,362,37,87]],'#ffde638c')
  }else if(i===9){
   swirl(g,t,281,220,.43);wind(g,t*.65,'#fffdea');
   for(let j=0;j<3;j++){
    const q=frac(j*.333+t*.76);ring(g,281,220,q*101,'#ffedb7',1-q,3)
   }
  }else if(i===10||i===20){
   veil(g,t,i===20);dust(g,t,'#befff8',71,-1)
  }else if(i===13){
   wind(g,t*.54,'#ffdd8399');Travessia.birds(g,t,700,336);falls(g,t,[[563,253,90,48]],'#fffbe6a6')
  }else if(i===14){conflict(g,t,f)}
  else if(i===15){fire(g,t,[[522,184,52],[171,215,57],[289,260,51],[84,321,39],[427,382,56],[426,166,37]])}
  else if(i===16){fire(g,t,[[63,413,90],[221,303,52],[781,204,53],[139,144,42]]);wind(g,t*1.2,'#ffad7288')}
  else if(i===17){strike(g,f);light(g,423,103,94,'#ffb937',blink);dust(g,t,'#fac272',40)}
  else if(i===18){for(const [x,y] of [[182,58],[438,254],[628,161],[691,249]])light(g,x,y,66,'#ffac32',.35+.26*sin(t*7+x));dust(g,t,'#cfbf99',87)}
  else if(i===19){fire(g,t,[[464,176,29]]);light(g,183,64,115,'#fda435',blink)}
  else if(i===23){Travessia.birds(g,t*2,745,850);wind(g,t*.68,'#ffbda3');light(g,666,348,130,'#ffb743',blink)}
  else if(i===25||i===27){rain(g,t,154,0,155,128,53);light(g,781,68,114,'#ff853e',blink)}
  else if(i===26||i===30){
   const x=i===26?406:425,y=i===26?293:338;
   for(const start of [55,79]){
    const v=unit((f-start)/37);
    if(v>0&&v<1){ring(g,x,y,v*103,'#ffdaa2',1-v,2);light(g,x,y,111,'#ff8e2d',1-v)}
   }
   star(g,x,y,13+8*sin(t*3),'#fffaba')
  }else if(i===28){
   rain(g,t,77,0,109,129,25);rain(g,t,637,0,99,115,23);
   light(g,796,88,125,'#f6732b',blink);dust(g,t,'#ffc877',31,-.7)
  }else if(i===29){
   light(g,535,83,182,'#ff6c47',.17+t*.049);dust(g,t,'#dec5df',74,-.34)
  }
 }
 // Uma folha cobre o corte entre trechos do conto. A curva e o brilho
 // acompanham a borda do papel. Nenhum dos quadros é esticado.
 function leaf(g,w,h,p){
  const arc=Math.sin(p*PI),x=w*(1.1-1.25*ease(p)),sw=h*.17*arc;
  const edge=(offset=0)=>{
   g.moveTo(x+offset-h*.036*arc,0);
   g.quadraticCurveTo(x+offset+sw,h*.55,x+offset-h*.09*arc,h)
  };
  g.save();g.globalCompositeOperation='destination-out';g.fillStyle='#000';
  g.beginPath();edge();g.lineTo(-w,h);g.lineTo(-w,0);g.closePath();g.fill();g.restore();
  const bands=[[.146,'#1609142c'],[.116,'#12071661'],[.086,'#613538'],[.08,'#ae6d4c'],[.065,'#ffe5ad'],[.059,'#ffefcb'],[.033,'#ffe6b4'],[.019,'#d29259'],[.006,'#ffeec3']];
  g.save();g.translate(-h*.038*arc,0);
  for(const [size,c] of bands){
   g.beginPath();edge();g.lineWidth=Math.max(.2,size*h*arc);g.strokeStyle=c;g.stroke()
  }
  for(let j=1;j<17;j++){
   const k=j/17;
   star(g,x+(-.036*(1-k)**2+.34*(1-k)*k-.09*k*k)*h*arc-h*.02*arc,k*h,h*.009*arc,'#996340')
  }
  g.restore()
 }
 function draw(box,im,s,frame){
  const {g,w,h,vertical}=box,{i,len,u,v}=s,reduce=RM;
  const f=reduce?54:frame,t=f/60,q=ease(unit(f/len));
  const single=s.atlas==='ceu'||s.atlas==='chumon',a=single?1:2;
  const sw=im.naturalWidth/a,sh=im.naturalHeight/a,sx=(s.cell%2)*sw+3,sy=Math.floor(s.cell/2)*sh+3;
  const scale=[0,4,5,6,14,16,21,22,25,29].includes(i)?.22:.135;
  const distance=i===12||i===27||i===30?.29:0;
  const zoom=1.022+distance+scale*([3,6,7,11,13,18,21,23,28].includes(i)?1-q:q);
  const band=vertical?Math.min(.78*h,w*([1,3,9,10,13,14,19,25,27,28].includes(i)?.88:1.18)):h;
  const top=vertical?(h-band)*.335:0;
  const dh=Math.max(band,w*9/16)*zoom,dw=dh*16/9;
  const j=reduce?0:i===17?Math.exp(-frac((f-32)/74)*24)*.014:i===14?Math.exp(-frac((f-96)/101)*24)*.021:0;
  const pan=(q-.5)*(i%2?1:-1)*.117;
  const x=clamp(w*.5-(u+pan*(vertical?.53:1))*dw+w*j*cos(f),w-dw,0);
  const y=top+clamp(band*.44-dh*v+band*j*sin(3*f),band-dh,0);
  const page=!reduce&&[2,4,8,13,17,24].includes(i);
  g.canvas.style.opacity=reduce||page?1:Math.min(f/(i===29?54:i===0?23:18),1);
  g.fillStyle='#0b081b';g.fillRect(0,0,w,h);
  g.save();g.beginPath();g.rect(0,top,w,band);g.clip();
  g.drawImage(im,sx,sy,sw-6,sh-6,x,y,dw,dh);
  g.translate(x,y);g.scale(dw/832,dh/468);scene(g,s,t,f);g.restore();
  const shade=g.createLinearGradient(0,top,0,top+band);
  for(const [p,c]of vertical?[[0,'#0b081b'],[.14,'#0b081b00'],[.69,'#0b081b00'],[1,'#0b081b']]:
   [[0,'#0704134d'],[.22,'#09061100'],[.54,'#09071600'],[.78,'#0b081b9a'],[.94,'#0b081be8'],[1,'#0b081b']])shade.addColorStop(p,c);
  g.fillStyle=shade;g.fillRect(0,0,w,h);
  if(vertical)dust(g,f/115,'#ffefae',26,-.47);
  if(page&&f<29)leaf(g,w,h,f/29)
 }
 return {draw}
})();
