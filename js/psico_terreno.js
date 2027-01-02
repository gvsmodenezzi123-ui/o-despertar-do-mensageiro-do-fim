/* Trilhas de Psico. O chão caminhável, o leito e as pontes são carimbados
   na mesma passagem que grava a máscara de colisão. */
const TerrenoPsico=(()=>{
 const {round:R,sin,cos,abs,min,max}=Math;
 const {stamp,rect,oval,plant}=Psico;
 const center=(d,y)=>R(d.river[0]+21*sin(y*.012)+8*sin(y*.022+1));
 const radius=y=>R(52+6*sin(y*.019)+3*sin(y*.036+1));
 function liquid(d,x,y,pad=0){
  if(d.river&&abs(x-center(d,y))<=radius(y)+pad)return true;
  return d.ponds.some(([u,v,w,h])=>((x-u)/(w+pad))**2+((y-v)/(h+pad))**2<=1)
 }
 function texture(g,k){
  const img=PsicoAtlas[k][2],w=img.width,h=img.height;
  if(!w||!h)return k==='relva'?'#67913c':'#534153';
  const [im,z]=mkC(w*2,h*2);
  for(const dx of [1,-1])for(const dy of [1,-1]){
   z.setTransform(dx,0,0,dy,w,h);z.drawImage(img,0,0)
  }
  return g.createPattern(im,'repeat')
 }
 function path(line,seed){
  const p=new Path2D();p.moveTo(...line[0]);
  for(let i=1;i<line.length;i++){
   const [x,y]=line[i-1],[a,b]=line[i],n=Math.ceil(Math.hypot(a-x,b-y)/30);
   for(let j=1;j<=n;j++){
    const t=j/n,s=sin(Math.PI*t)*9;
    p.lineTo(R(x+(a-x)*t+s*sin(seed+i+t*5)),R(y+(b-y)*t+s*cos(i-seed+t*4)))
   }
  }
  return p
 }
 function stroke(g,p,w,c,a=1){
  g.globalAlpha=a;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.strokeStyle=c;g.stroke(p);g.globalAlpha=1
 }
 function mask(m,W,H){
  const bytes=new Uint8Array(W*H);
  for(let y=0;y<H;y+=96){
   const a=m.getImageData(0,y,W,min(96,H-y)).data;
   for(let i=0,u=y*W;i<a.length;i+=4)bytes[u++]=+(a[i]>127&&a[i+3]>127)
  }
  return bytes
 }
 function light(g,x,y,r,c){
  const grad=g.createRadialGradient(x,y,0,x,y,r);grad.addColorStop(0,c);grad.addColorStop(1,'#00000000');
  rect(g,x-r,y-r,2*r,2*r,grad)
 }
 // Margens rochosas de contorno irregular. O mesmo perfil recorta a
 // superfície animada, o fundo claro da borda e o limite do jogador.
 function rim(x,y,w,h,t){
  const a=1-.062*(1+cos(5*t+x))-.052*(1+sin(8*t+y))-.03*(1+cos(12*t));
  return [R(x+cos(t)*a*w),R(y+sin(t)*a*h)]
 }
 function lake(g,m,x,y,w,h,d,r,wet,colors){
  function shape(inset,brush,paint,record=false){
   const p=new Path2D();
   for(let i=0;i<112;i++){
    const [u,v]=rim(x,y,w+inset,h+inset,i*Math.PI/56);
    if(!i){p.moveTo(u,v);if(record)wet.moveTo(u,v)}
    else{p.lineTo(u,v);if(record)wet.lineTo(u,v)}
   }
   p.closePath();if(record)wet.closePath();brush.fillStyle=paint;brush.fill(p);return p
  }
  shape(7,m,'#000');
  const {fire,forest}=d;
  const bed=shape(12,g,colors[0]);
  g.save();g.clip(bed);
  for(const [i,dr]of [11,8,1,-1,-5,-16].entries())shape(dr,g,colors[i]);
  const grad=g.createLinearGradient(0,y-h,0,y+h);
  grad.addColorStop(0,fire?'#ff8b2866':'#06364eb0');grad.addColorStop(1,fire?'#ff3100aa':'#31e6c255');
  const surface=shape(0,g,grad,true);
  g.clip(surface);
  for(let i=0;i<w*h/36;i++){
   const u=x-w+2*w*r(),v=y-h+2*h*r(),k=r();
   rect(g,u,v,2+r()**2*16,1,fire?(k>.65?'#ffbd535f':'#660d295f'):(k>.81?'#cffde84f':'#031b5d39'))
  }
  if(forest)for(const [u,v]of [[.52,.33],[.25,.42],[-.57,-.24]])stamp(g,'lago',R(x+w*u),R(y+h*v),R(w*.28));
  g.restore();
  for(let j=0;j<112;j++){
   const a=Math.PI*j/56,[u,v]=rim(x,y,w+8,h+8,a),s=2+r()*6;
   oval(g,u,v,s,s*.65,'#201831');oval(g,u,v-2,s*.84,s*.5,fire?'#984145':forest?'#647547':'#53526a');
   rect(g,u-1,v-3,3,1,fire?'#ffc961':'#bcc1a5');
   if(j%8===0&&sin(a)<.2)stamp(g,forest?'samambaia':'rock',u,v+1,R(12+17*r()),r()>.5)
  }
 }
 function fringe(g,d,r){
  // Tufos, cascalho e falhas de piso seguem as curvas de cada trilha.
  for(const [i,points]of d.paths.entries())for(let j=1;j<points.length;j++){
   const [x,y]=points[j-1],[a,b]=points[j],len=Math.hypot(a-x,b-y);
   for(let n=0;n<len;n+=1+r()*3){
    const t=n/len,s=sin(Math.PI*t)*9,u=x+(a-x)*t+s*sin(i+9+j+t*5),v=y+(b-y)*t+s*cos(j-i-9+t*4);
    for(const side of [-1,1]){
     const offset=side*((i?18:31)+r()*14-4);
     const X=R(u-(b-y)/len*offset),Y=R(v+(a-x)/len*offset);
     const pale=r()<.43;
     const c=d.forest?(pale?'#baa05a76':'#48633378'):(pale?'#c0997280':'#19183390');
     oval(g,X,Y,r()*5+1,1+r()*2,c);
     if(r()<.18){
      rect(g,X,Y,3,2,'#251c3377');rect(g,X,Y-1,2,1,pale?'#e2ca96':'#808091');
      if(d.forest){rect(g,X+4,Y-3,1,4,'#97ab47');rect(g,X+6,Y-1,2,2,'#c9ce72')}
     }
    }
   }
  }
 }
 function bridge(g,m,x,y,fire){
  const dark=fire?'#231f34':'#462434';
  rect(g,x-102,y-34,204,75,'#1d142b96');
  rect(g,x-102,y-33,204,66,dark);
  for(let j=0;j<17;j++){
   const u=x-101+j*12,v=y-31+(j%3===0?1:0);
   rect(g,u,v,11,62,fire?['#776577','#867280','#7b6877'][j%3]:['#be794b','#ab6643','#bc8052'][j%3]);
   rect(g,u,v,2,59,fire?'#bda29b':'#e29e59');
   rect(g,u+6,v+5+(j*19)%23,1,22,'#321d3744');
   for(const a of [4,54])rect(g,u+5,v+a,2,2,dark)
  }
  for(const t of [-32,31]){
   rect(g,x-104,y+t-3,208,6,dark);rect(g,x-104,y+t-4,208,2,'#f7b667');
   for(let j=-100;j<=100;j+=40){
    rect(g,x+j-5,y+t-13,10,18,dark);rect(g,x+j-3,y+t-9,6,11,fire?'#857082':'#955038');
    rect(g,x+j-5,y+t-13,10,4,'#ffc767');rect(g,x+j-3,y+t-12,6,2,'#fff5bd')
   }
  }
  rect(m,x-104,y-27,208,54,'#fff')
 }
 function water(d,g,m,r){
  const {fire,H}=d,wet=new Path2D(),bridges=d.river?.slice(1)||[];
  const colors=fire?['#271529','#6d2d38','#ffb33c','#f46120','#c62c22','#8c2735']:['#302034','#8b705b','#b1f5ca','#42c3b4','#197c9a','#184673'];
  if(d.river){
   for(let y=0;y<H;y+=2){
    const x=center(d,y),w=radius(y);
    rect(m,x-w-6,y,w*2+12,2,'#000');
    for(const [i,mul]of [w+9+R(r()*4),w+6,w+1,w-2,w-8-R(r()*5),w-18+R(4*sin(y*.064))].entries())
     rect(g,x-mul,y,2*mul,2,colors[i]);
    if(!bridges.some(b=>abs(y-b)<35))wet.rect(x-w,y,2*w,2)
   }
   const roll=prng(d.seed+51);
   for(let j=2;j<H;j+=3){
    if(bridges.some(v=>abs(v-j)<39))continue;
    const x=center(d,j),w=radius(j);
    for(const a of [1,-1]){
     const u=x+(w+4+R(roll()*4))*a;
     const width=2+roll()*6;
     oval(g,u,j,width,width*.65,'#19162a');oval(g,u,j-2,width*.88,width*.54,fire?'#723343':'#505d5b');
     rect(g,u-1,j-3,3,1,fire?'#ff995c':'#c8c989');
     rect(g,x+a*(w-13-roll()*7),j,2,4,fire?'#ffae4d77':'#7ae0cf7a');
     if(roll()<.08)stamp(g,fire?'rock':'samambaia',u,j,R(14+roll()*16))
    }
    for(let i=0;i<6;i++){
     const a=roll()*2-1,u=x+a*w*.8;
     rect(g,u,j,2+roll()*10,1,fire?(i%3?'#ff5a2a99':'#5c142655'):(i%4?'#0a376b48':'#cffdff52'))
    }
   }
   for(const v of bridges)bridge(g,m,center(d,v),v,fire)
  }
  const rng=prng(d.seed+11);
  for(const [x,y,w,h]of d.ponds)lake(g,m,x,y,w,h,d,rng,wet,colors);
  return {wet,tex:CidadeAgua.waves(false)}
 }
 function decor(d,st,g,r,ok){
  const {forest,W,H,fire}=d;
  const tree=()=>r()<.16?'outono':r()<.44?'pinheiro':'carvalho';
  const keep=[d.spring,d.prize,d.from,d.to,...d.altars,...d.chests,...d.packs];
  const reserved=(x,y)=>keep.some(([u,v])=>abs(x-u)<72&&abs(y-v)<65);
  // A borda próxima é ordenada por profundidade. O fundo distante fica no mosaico.
  for(let j=0;j<H+40;j+=32)for(let i=0;i<W+22;i+=35){
   const x=R(i+r()*22),y=R(j+r()*18);
   if(ok(x,y)||liquid(d,x,y,34)||reserved(x,y))continue;
   const above=ok(x,y+26),below=ok(x,y-24);
   if(!above&&!below&&!ok(x-32,y)&&!ok(x+32,y))continue;
   if(!forest&&above&&!below){stamp(g,'paredao',x,y+10,R(79+r()*39),r()<.5);continue}
   const k=forest?(r()<.74?tree():r()<.5?'samambaia':'penedo'):r()<.38?'cristal':r()<.27?'fungo':'agulha';
   const big=forest&&['carvalho','outono','pinheiro'].includes(k);
   const w=R((big?72:k==='agulha'?53:k==='fungo'||k==='samambaia'?23:30)*(1+r()*.46));
   if(below&&w>42&&r()<.45)continue;
   plant(st,k,x,y,w,0,0,r()<.5)
  }
  for(const [x,y] of d.rooms){
   light(g,x,y,185,forest?'#ffef8e2e':fire?'#ff6c2928':'#7deeff24');
   for(let i=0;i<9;i++){
    const t=r()*6.28,u=R(x+cos(t)*(110+r()*54)),v=R(y+sin(t)*(76+r()*52));
    if(!ok(u,v)||reserved(u,v)||liquid(d,u,v,35)||st.props.some(p=>abs(p.x-u)<38&&abs(p.y-v)<35))continue;
    const k=forest?(i===0?tree():i%3===0?'tronco':i%2?'penedo':'samambaia'):i%2===0?'fungo':i%3?'cristal':'agulha';
    const w=R((i===0&&forest?73:k==='fungo'||k==='samambaia'?17:31)+r()*17);
    plant(st,k,u,v,w,k==='fungo'||k==='samambaia'?0:w*.48,9,r()<.5)
   }
  }
  // Os lampiões ficam de um lado da trilha. Nas pontes ficam alinhados
  // aos quatro postes, sem fechar a passagem ou estreitar o rio.
  for(const [i,[x,y]]of d.rooms.entries()){
   const u=R(x+68*(i%2?1:-1)),v=R(y-49);
   if(!ok(u,v)||liquid(d,u,v,20)||keep.some(([X,Y])=>Math.hypot(u-X,v-Y)<38)||st.props.some(p=>Math.hypot(p.x-u,p.y-v)<27))continue;
   plant(st,forest?'lamp':'torch',u,v,forest?23:17,11,6);
   if(!forest)stamp(g,'coals',u,v+4,23);
   light(g,u,v-6,46,'#ffb03c48')
  }
  if(d.river)for(const y of d.river.slice(1))for(const a of [-1,1])for(const b of [-1,1]){
   const u=center(d,y)+a*100,v=y+b*32;
   plant(st,forest?'lamp':'torch',u,v,forest?21:18,10,6);
   light(g,u,v,50,'#ff953643')
  }
  if(d.id==='galerias'){
   stamp(g,'tunel',d.to[0],93,122);
   for(let i=0;i<10;i++){
    const y=H-78+i*8;rect(g,373,y,102,8,'#372b45');rect(g,373,y,102,6,'#807593');rect(g,373,y,102,2,'#b8acb7');
    for(const dx of [0,1,2]){rect(g,381+dx*32+i%3*4,y,1,6,'#392e47');rect(g,382+dx*32+i%3*4,y,1,6,'#b7b2b9')}
    for(const dx of [0,1])stamp(g,'rock',373+dx*102,y+5,17+(i%3)*4)
   }
  }
  for(const [x,y]of [d.from,d.to])for(const s of [-1,1]){
   const vertical=d.id==='galerias';
   plant(st,'marco',x+(vertical?s*67:0),y+(vertical?0:s*61),34,16,7,s<0)
  }
  for(const [x,y]of d.altars)plant(st,'marco',x,y,51,27,10);
  plant(st,'well',...d.spring,58,39,11);
  plant(st,forest?'raposa':'saint',d.prize[0],d.prize[1],76,38,11);
  for(const [i,[x,y]]of d.chests.entries()){
   const p=plant(st,'arca',x,y,30,24,9);
   p.draw=()=>stamp(ctx,G.scene.loot['c'+i]?'aberta':'arca',x,y,30)
  }
  for(const p of st.props)Psico.shadow(g,p)
 }
 function build(room){
  if(room.cv)return;
  const d=room.wild,{W,H,forest,fire}=d,r=prng(d.seed),[cv,g]=mkC(W,H),[map,m]=mkC(W,H),[base,z]=mkC(W,H);
  const st=room.st={solids:[],props:[],flowers:[],ghosts:[]};
  const grass=texture(g,forest?'relva':'laje'),track=texture(g,forest?'terra':fire?'ouro':'laje');
  const paths=d.paths.map((line,i)=>path(line,i+9));
  for(const [i,p]of paths.entries()){
   const w=(i?153:196)+(forest?21:0);stroke(m,p,w,'#fff');
   for(const [x,y]of d.paths[i])oval(m,x,y,w*.62,w*.57,'#fff')
  }
  for(const [x,y]of d.rooms)oval(m,x,y,188,143,'#fff');
  const initial=mask(m,W,H);
  const ok=(x,y)=>x>=0&&x<W&&y>=0&&y<H&&initial[(y|0)*W+(x|0)];
  for(let j=0;j<H;j+=18)for(let i=0;i<W;i+=20){
   if(ok(i,j)&&(!ok(i+19,j)||!ok(i-19,j)||!ok(i,j-17)||!ok(i,j+17)))oval(m,i,j,17+r()*23,15+r()*19,'#fff')
  }
  rect(g,0,0,W,H,forest?'#1d382b':'#1c1c33');
  for(let j=22;j<H+116;j+=50)for(let i=0;i<W+62;i+=64){
   const x=R(i+r()*30),y=R(j+r()*28);
   if(ok(x,y)&&ok(x-55,y-60)&&ok(x+55,y-60)||liquid(d,x,y,35))continue;
   const k=forest?(r()<.22?'outono':r()<.55?'carvalho':'pinheiro'):(r()<.3?'agulha':'paredao');
   stamp(g,k,x,y,R(102+r()*38),r()<.5)
  }
  rect(g,0,0,W,H,forest?'#0b233f55':fire?'#36152576':'#11133166');
  rect(z,0,0,W,H,grass);
  if(!forest)rect(z,0,0,W,H,fire?'#71202c59':'#26396530');
  for(const [i,p] of paths.entries()){
   const w=i?30:57;
   stroke(z,p,w+24,forest?'#b49a4a':'#8a6571',.34);
   stroke(z,p,w+11,track,forest?.50:.46);
   stroke(z,p,w,forest||fire?track:'#b3a08d',forest?.92:fire?.52:.28)
  }
  fringe(z,d,prng(d.seed+77));
  for(let i=0;i<W*H/137;i++){
   const x=R(r()*W),y=R(r()*H);
   if(!ok(x,y))continue;
   const w=R(1+r()**3*6);
   rect(z,x,y,w,2,'#19142544');rect(z,x+1,y-1,w,1,forest?'#fffaa47d':'#c7c4ec55');
   if(forest&&i%37===0)st.flowers.push({x,y,c:i%3?'#ffd5ae':'#ff9cb5',t:0})
  }
  z.globalCompositeOperation='destination-in';z.drawImage(map,0,0);g.drawImage(base,0,0);base.width=1;
  room.surf=water(d,g,m,r);
  room.alpha=mask(m,W,H);map.width=1;
  const floor=(x,y)=>x>=0&&y<H&&x<W&&y>=0&&room.alpha[y*W+x];
  decor(d,st,g,r,floor);
  room.grove=Psico.grove(st.props);room.cv=cv
 }
 function mini(room){
  if(!room.small){
   const [c,g]=mkC(room.W>>1,room.H>>1);g.imageSmoothingEnabled=true;g.scale(.5,.5);g.drawImage(room.cv,0,0);
   for(const p of [...room.st.props].sort((a,b)=>a.y-b.y))stamp(g,p.kind,p.x,p.y,p.sw,p.flip);
   room.small=c
  }
  return room.small
 }
 function release(room){
  if(!room?.wild||!room.cv)return;
  room.cv.width=1;room.cv=room.alpha=room.grove=room.st=room.surf=room.small=null
 }
 function draw(sc){
  const {R:room,wild:d}=sc,{tex,wet}=room.surf,t=RM?0:G.t;
  ctx.drawImage(room.cv,0,0);
  if(d.forest)CidadeLuz.ground(room.grove,.16);
  ctx.save();ctx.clip(wet);ctx.globalCompositeOperation='lighter';
  const x0=Math.floor((cam.x+t*.24)/384)*384-R(t*.24),y0=Math.floor((cam.y-t*.32)/224)*224+R(t*.32);
  ctx.globalAlpha=d.fire?.39:.76;
  for(let x=x0-1;x<cam.x+VIEW.w+4;x+=384)for(let y=y0-1;y<cam.y+VIEW.h+4;y+=224)ctx.drawImage(tex,x,y);
  for(const [x,y,w,h] of d.ponds){
   if(abs(P.x-x)>VIEW.w||abs(P.y-y)>VIEW.h)continue;
   for(let j=0;j<3;j++){
    const k=(t*.012+j/3)%1;CidadeAgua.ring(x+cos(j*7)*w*.58,y+sin(j*3+5)*h*.46,k*23,(1-k)*.65)
   }
  }
  if(d.river&&abs(P.x-d.river[0])<VIEW.w)for(let j=0;j<14;j++){
   const y=cam.y+((t*(d.fire?.22:.8)+j*23-cam.y)%320+320)%320;
   ctx.globalAlpha=.6;rect(ctx,center(d,y)+42*sin(j*17),y,2,4+4*(j%4),d.fire?'#ffa818':'#b6f8fa')
  }
  ctx.restore()
 }
 function lights(sc,L){
  const d=sc.wild,t=RM?0:G.t;
  for(const p of sc.props){
   const {x,y,kind:k}=p;
   if(abs(x-P.x)>VIEW.w||abs(y-P.y)>VIEW.h)continue;
   if(k==='cristal'||k==='marco'||k==='well'||k==='fungo'||k==='lamp'){
    const c=k==='marco'||k==='lamp'?'#ffb639':k==='fungo'?'#f364ff':'#62e8ff';
    L.push({x,y:y-p.sh*.6,r:37+sin(x+t*.04)*4,a:.65,c,ca:.17})
   }
  }
  if(d.forest){
   ctx.save();ctx.globalCompositeOperation='lighter';
   const u=Math.floor(cam.x/92),v=Math.floor(cam.y/78);
   for(let i=u-1;i<=u+Math.ceil(VIEW.w/92);i++)for(let j=v-1;j<=v+Math.ceil(VIEW.h/78);j++){
    const a=i*11+j*45;
    const x=R(i*92+37*sin(a)+23*cos(a+t*.023)),y=R(j*78+23*cos(a)+11*sin(t*.028+j));
    ctx.globalAlpha=.54+.4*cos(t*.044+a);glow(x,y,8,'#ffe96f',.43);rect(ctx,x,y,1,1,'#fff7aa')
   }
   ctx.restore()
  }
  if(d.fire&&abs(P.x-d.river[0])<VIEW.w)for(let j=-2;j<=1;j++)L.push({x:d.river[0],y:P.y+j*72,r:120,a:.7,c:'#ff4618',ca:.23})
 }
 return {build,release,draw,lights,liquid,center,mini}
})();
