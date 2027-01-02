/* Nação Psicopomba · luz, marcos e terreno em pixels do mundo. */
const Psico=(()=>{
 const {round:R,sin,cos,PI}=Math;
 const rect=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(R(x),R(y),R(w),R(h))};
 function oval(g,x,y,w,h,c){
  g.fillStyle=c;g.beginPath();g.ellipse(R(x),R(y),w,h,0,0,7);g.fill()
 }
 function line(g,x,y,X,Y,c,w=1){
  g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()
 }
 function pattern(g,k){
  const img=PsicoAtlas[k][2];
  return img.width?g.createPattern(img,'repeat'):(k==='grass'?'#245952':'#837b80')
 }
 function stamp(g,k,x,y,w,flip=false){
  const [a,b,img]=PsicoAtlas[k];if(!img.width)return;
  w=w||a;const h=R(w*b/a);g.save();g.translate(R(x),R(y));if(flip)g.scale(-1,1);
  g.drawImage(img,-(w>>1),-h,w,h);g.restore()
 }
 function ripple(x,y,w,h,t,col){
  ctx.save();ctx.strokeStyle=col;ctx.lineWidth=1;
  for(let i=0;i<3;i++){
   const k=(t*.016+i/3)%1;
   ctx.globalAlpha*=1-k;ctx.beginPath();ctx.ellipse(x,y,w*k,h*k,0,0,7);ctx.stroke()
  }
  ctx.restore()
 }
 function fall(x,y,w,h,t=RM?0:G.t){
  for(let i=0;i<w;i+=2){
   const d=(i*13+t*(1+(i%5)*.2))%h;
   rect(ctx,x+i,y+d,1,Math.min(h-d,4+i%9),'#d0ffff9e')
  }
  for(let i=0;i<9;i++)rect(ctx,x-2+(i*29)%(w+5),y+h-5*Math.abs(sin(t*.09+i)),2,1,'#d7fffb');
  ripple(x+w/2,y+h,w+9,4,t,'#caffff')
 }
 const foliage=new Set(['oak','tree','willow','vine','glass','thorn','bosque','cipreste','bordo','ipe','carvalho','pinheiro','outono']);
 // Os ramos e as silhuetas de sombra usam o mesmo vento de Shibuya.
 const crowns=new WeakMap();
 function grove(props){
  const cityProps=[];
  for(const p of props){
   if(!p.img?.width||!foliage.has(p.kind))continue;
   if(!crowns.has(p.img))crowns.set(p.img,CidadeLuz.crown('psico',p.img));
   p.crown=crowns.get(p.img);p.root=p.x;cityProps.push(p)
  }
  return {cityProps}
 }
 function prop(k,x,y,w,flip=false){
  const [a,b,img]=PsicoAtlas[k];w=w||a;const h=R(b*w/a),px=x-(w>>1),py=y-h;
  return {img,px,py,x,y,sw:w,sh:h,noSolid:true,kind:k,flip,draw(){
   const t=RM?0:G.t;
   ctx.save();
   if(P.y<y+1&&P.y>=py-5&&Math.abs(P.x-x)<w*.5+5){
    const inset=Math.min(P.y-py,w*.5-Math.abs(P.x-x));
    ctx.globalAlpha=clamp(.65-inset*.06,.22,.68)
   }
   if(this.crown){
    if(flip){ctx.translate(2*px+w,0);ctx.scale(-1,1)}
    CidadeLuz.object(this)
   }else if(k==='galeao'){
    const bob=R(1.5*sin(t*.04)),water=y+bob;
    stamp(ctx,k,x,water,w);
    ctx.save();
    for(let j=0;j<10;j++){
     ctx.globalAlpha=.38-j*.035;
     ctx.drawImage(img,0,b-j*2-2,a,2,px+R(sin(j+t*.09)*2),water+j,w,1)
    }
    ctx.restore()
   }else stamp(ctx,k,x,y,w,flip);
   if(k==='valve'){
    ctx.save();ctx.translate(x,y-25);ctx.rotate((G.scene.flow||0)*PI*.9);
    for(let i=0;i<5;i++){ctx.rotate(PI*.4);rect(ctx,-1,0,2,11,'#edab59')}
    oval(ctx,0,0,4,4,'#edb45c');oval(ctx,0,0,3,3,G.prog.beltFlow?'#67fff7':'#da503c');ctx.restore()
   }
   if(k==='fountain'&&w===93)CidadeAgua.fountain(this,t/60);
   if(k==='usina'&&a===258){
    const power=G.scene.flow||0,clock=G.scene.waterTime||0;
    for(const d of [-81,-40,0]){
     const u=x+d;
     const depth=R(13*(1-power));
     if(depth){
      rect(ctx,u-11,y-24,22,depth,'#503341');
      for(let j=1;j<depth;j+=4)rect(ctx,u-10,y-24+j,20,2,'#a26841');
      rect(ctx,u-11,y-25+depth,22,2,'#dfae66')
     }
     rect(ctx,u-8,y-20+depth,16,24-depth,'rgba(115,238,255,'+(.36*power)+')');
     fall(u-8,y-22+depth,16,27-depth,clock*60);
     if(power>0)for(let j=0;j<12;j++){
      const f=(clock*.85+j/12)%1;
      rect(ctx,u+(j%2?1:-1)*(3+f*12),y+6-29*f*(1-f)*power,2,1,'#deffff')
     }
    }
    // A roda usa as pás da fachada. A borda e o suporte de pedra ficam no lugar.
    ctx.save();ctx.translate(px,py);ctx.scale(w/a,h/b);
    ctx.save();ctx.translate(199,110);ctx.scale(1,1.15);ctx.rotate(clock*.57);
    ctx.beginPath();ctx.arc(0,0,30,0,PI*2);ctx.clip();
    for(let i=0;i<2;i++){
     ctx.drawImage(img,169,75,60,35,-30,-30,60,30);ctx.rotate(PI)
    }
    ctx.restore();
    ctx.drawImage(img,190,111,68,52,190,111,68,52);ctx.restore()
   }
   if(k==='well')fall(x-2,y-h*.54,5,R(h*.29));
   if(k==='clock'){
    const cy=R(py+h*.60),theta=(G.scene.night?4.63:3.41)+t*.00017;
    for(const [ang,len] of [[theta,18],[t*.002,29]]){
     const X=x+sin(ang)*len,Y=cy-cos(ang)*len;
     line(ctx,x,cy,X,Y,'#542719',4);line(ctx,x,cy,X,Y,'#ffe9a0',2)
    }
    oval(ctx,x,cy,4,4,'#fff4bb')
   }
   if(k==='lamp'||k==='torch'||k==='beacon'){
    ctx.globalCompositeOperation='lighter';glow(x,py+h*.23,k==='beacon'?47:23,'#ffad57',.21+.06*sin(x+t*.11))
   }
   ctx.restore()
  }}
 }
 function plant(sc,k,x,y,w,bw,bh,flip){
  const p=prop(k,x,y,w,flip);sc.props.push(p);
  if(bw)sc.solids.push({x:x-bw*.5,y:y-bh,w:bw,h:bh});return p
 }
 function shadow(g,p){
  const {x,y,sw:w,sh:h}=p;if(!w)return;
  const tree=foliage.has(p.kind);
  oval(g,x-3,y-2,w*.48,Math.min(h*.22,16),'#1d153039');
  oval(g,x-1,y-2,w*(tree?.26:.44),Math.min(h*.16,8),'#130d2a59');
  oval(g,x,y-1,w*(tree?.18:.43),Math.min(h*.13,4),'#14091e86')
 }
 function sky(w,h){
  const t=RM?0:G.t,img=PsicoAtlas.sky[2];if(!img.width){c2Sky(w,h,t);return}
  const H=Math.max(h+42,Math.ceil(w*.48)),W=H*3;
  const k=clamp(cam.x/Math.max(1,G.scene.mapW-w),0,1);
  const off=R((W-w)*(.13+.72*k)+8*sin(t*.002)),v=R(18+clamp(cam.y*.025,-15,21)+2*sin(t*.006));
  ctx.drawImage(img,-off,-v,W,H);
  for(let i=0;i<6;i++){
   const X=((i*149+t*.06+cam.x*.16)%(w+100))-75;
   rect(ctx,X,h*.69+i*6+sin(i+t*.019)*5,19+i*6,1,'#d8fff84a')
  }
 }
 function dust(w,h,c='#edffba',n=26){
  if(RM)return;
  ctx.save();ctx.fillStyle=c;
  for(let i=0;i<n;i++){
   const t=G.t+i*211,x=(i*141.9+sin(t*.017)*11+t*.033-cam.x*.83)%(w+8);
   const y=(h*4+i*77.9-t*(.04+i%5*.018)-cam.y*.86)%(h+4);
   ctx.globalAlpha=.48+.41*sin(t*.06);
   ctx.fillRect(R(x<0?x+w:x),R(y<0?y+h:y),i%5?1:2,1)
  }
  ctx.restore()
 }
 // A saída reconhecível no alto leva à boca da caverna na face sul do rochedo.
 function cave(sc,a){
  sc.mapW=792;sc.mapH=528;sc.bounds={x:31,y:128,w:732,h:344};
  sc.combat=false;sc.rising=false;sc.props=[];sc.actors=[P];sc.solids=[];sc.noPulse=true;
  sc.voidAt=(x,y)=>y<179&&(x<380||x>428)||y<133||y>463||(x<170&&y>421)||(x>687&&y>446);
  for(const [k,x,y,w]of [['rock',64,226,56],['pillar',109,221,43],['gem',146,228,35],['rock',300,248,52],['gem',269,253,42],['pillar',310,235,32],['gem',43,328,35],['rock',324,399,62],['rock',275,408,46],['gem',304,413,46],['pillar',135,405,32],['gem',161,410,30],['pillar',512,238,45],['rock',556,240,60],['gem',529,253,38],['pillar',485,407,38],['rock',543,418,77],['gem',504,427,41],['rock',730,386,55],['saint',681,286,78],['torch',364,192,18],['torch',442,192,18]]){
   plant(sc,k,x,y,w,R(w*.72),R(w*.29))
  }
  sc.solids.push({x:196,y:283,w:22,h:10},{x:134,y:319,w:40,h:9});
  sc.props.push({x:207,y:293,draw(){stamp(ctx,'coals',207,299,37);blackFire(207,290,G.t)}});
  sc.ints=[{x:207,y:298,r:25,label:'Fogueira',fn:()=>narr('Fogo negro. A luz branca machuca os olhos.')},
   {x:155,y:330,r:22,label:'Saco de dormir',fn:()=>narr('Alguém o deixou ali. E costurou as bandagens.')},
   {x:681,y:293,r:28,label:'Ler inscrição',fn:async()=>{
    await narr('“Para os que acordam sem saber onde estão. Siga o fio de luz. A escada fica entre duas chamas.”');
    if(!G.prog.seen.caveGift){G.prog.seen.caveGift=1;giveItem('erva')}
   }}];
  Object.assign(P,{x:a.back?404:173,y:a.back?189:311,face:a.back?'d':'s',hidden:false,lie:false,lieR:null});
  camSnap(sc,P.x,P.y-36);MUS.state('psico');A.loop('wind')
 }
 function caveDraw(sc){
  viewBegin();sky(VIEW.w,VIEW.h);worldBegin();
  const t=RM?0:G.t,img=PsicoAtlas.cave[2];
  // Repetição espelhada apenas fora do enquadramento normal em telas ultralargas.
  if(img.width)for(let i=-1;i<=1;i++){
   ctx.save();if(i){ctx.translate(i>0?1584:0,0);ctx.scale(-1,1)}ctx.drawImage(img,0,0);ctx.restore()
  }
  for(const p of sc.props)shadow(ctx,p);
  for(const [x,y,w,h]of [[191,50,14,108],[569,105,12,58],[590,51,9,102]])fall(x,y,w,h);
  for(const [x,y]of [[192,163],[575,164],[395,186]])ripple(x,y,35,6,t,'#9ef9e1');
  // O fio atravessa o piso a partir do acampamento e se apaga na escada.
  if(!G.cut)for(let i=0;i<17;i++){
   const d=(i+t*.014)%17/17,x=214+190*(1-(1-d)**2),y=311-134*d*d;
   const k=sin(PI*d);
   ctx.globalAlpha=.27+.5*k;rect(ctx,x,y,2,1,'#bcffef');rect(ctx,x+1,y-1,1,3,'#8fece0')
  }
  ctx.globalAlpha=1;
  stamp(ctx,'roll',151,334,40);
  if(!G.prog.seen.caveGift)glow(681,246,26,'#8dffe8',.54+.2*sin(t*.07));
  sortDraw(sc.actors,sc.props);drawPts();
  ctx.save();ctx.globalCompositeOperation='lighter';
  for(let i=0;i<3;i++){
   const x=383+i*19+R(4*sin(t*.018+i)),w=9+i*3;
   const light=ctx.createLinearGradient(x,5,x,246);
   light.addColorStop(0,'#cafeda49');light.addColorStop(1,'#6ddfe900');
   ctx.fillStyle=light;ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+w,0);
   ctx.lineTo(x+w+31,246);ctx.lineTo(x-27,246);ctx.fill()
  }
  ctx.restore();
  lighting('rgba(7,7,32,.33)',[{x:207,y:282,r:112,a:.9,c:'#f3ceff',ca:.12},{x:404,y:161,r:142,a:.94,c:'#81ffd4',ca:.19},{x:P.x,y:P.y-16,r:62,a:.6}]);
  viewBegin();dust(VIEW.w,VIEW.h,'#96ffee');fogLayer(t*.14,VIEW.h*.66,.055,44)
 }

 function mosaic(g,x,y,w,h,metal='#dfc185'){
  g.save();g.translate(x,y);g.scale(1,h/w);
  for(const [r,c]of [[1,'#171f34'],[.98,metal],[.96,'#26384b'],[.84,metal],[.81,'#172734'],[.79,pattern(g,'stone')],[.35,'#22364c'],[.31,metal],[.28,'#22364c']])oval(g,0,0,w*r,w*r,c);
  for(let i=0;i<48;i++){
   g.rotate(PI/24);
   rect(g,-1,w*.87,2,4,metal);
   if(i%6===5){
    g.beginPath();g.moveTo(-6,0);g.lineTo(0,w*.76);g.lineTo(7,0);g.closePath();g.fillStyle='#263747';g.fill();
    line(g,0,6,0,w*.69,metal,2)
   }
  }
  oval(g,0,0,8,8,metal);oval(g,0,0,5,5,'#143149');g.restore()
 }
 function trail(g,points,w,k='stone'){
  g.save();g.lineJoin='round';g.lineCap='round';g.beginPath();
  for(const [x,y]of points)g.lineTo(x,y);
  for(const [add,col]of [[11,'#14253745'],[5,'#23334694'],[2,'#bfbaa492'],[0,pattern(g,k)]]){
   g.lineWidth=w+add;g.strokeStyle=col;g.stroke()
  }
  g.restore()
 }
 function bridge(g,left,right,y,alpha,W){
  const r=prng(left+19);
  for(let x=left;x<right;x+=8){
   const w=Math.min(8,right-x),a=R(r()*2),b=R(r()*5);
   rect(g,x,y-24+a,w,52,'#241829');rect(g,x,y-24+a,w-1,46+b,'#603836');
   rect(g,x,y-23+a,w-2,44+b,['#ab6947','#a35a3c','#bc7950'][b%3]);
   rect(g,x,y-22+a,1,43+b,'#edb97c');
   for(let i=0;i<6;i++)rect(g,x+2+r()*3,y-20+r()*33,1,3+r()*7,'#60323280');
   for(const s of [-1,1]){
    rect(g,x+2,y+s*18,2,2,'#291d2b');rect(g,x+2,y+s*18,1,1,'#ffce95')
   }
  }
  for(const s of [-1,1]){
   const v=y+s*21;
   rect(g,left,v,right-left,2,'#442434');
   for(let x=left;x<right;x+=64){
    rect(g,x-3,v-19,7,25,'#2b1c30');rect(g,x-2,v-18,4,22,'#875043');
    rect(g,x-3,v-15,7,3,'#f3bc61');rect(g,x-2,v-21,5,3,'#7df5eb');
    for(let i=0;i<64&&x+i<right;i++){
     const h=v-13+sin(i/64*PI)*10;
     rect(g,x+i,h,1,3,'#422c33');rect(g,x+i,h,1,1,'#dfb276')
    }
   }
  }
  for(let h=y-19;h<=y+19;h++)alpha.fill(1,h*W+left,h*W+right)
 }
 // Cada faixa de pintura alinha o pé do paredão e o trilho à malha jogável.
 const scenes={t1:['trilha',.34,184],t2:['vidro',.32,185],t4:['chuva',.36,203],
  covil:['covil',.32,172],ninho:['ninho',.36,159],fonte:['santuario',.34,150],corrente:['corrente',.36,190]};
 function relief(room,g,ground,rock,edge){
  const {W,H,id,wall,gapN}=room,[key,split,road]=scenes[id];
  const img=CenariosPsico.cenarios[key],wide=room.chain?470:W;
  if(!img)return false;
  const h=img.height,mid=R(h*split),last=R(h*.64),top=wall[2]+8;
  // A borda da ilha segue a mesma função da colisão, inclusive ao longo dos penhascos.
  g.save();g.beginPath();g.moveTo(0,0);g.lineTo(wide,0);
  for(let x=wide;x>=0;x--)g.lineTo(x,edge[x===wide?x-1:x]);
  g.closePath();g.clip();
  for(const [a,b,y,Y]of [[0,mid,0,top],[mid,last,top,road],[last,h,road,H]]){
   g.drawImage(img,0,a,img.width,b-a,0,y,wide,Y-y)
  }
  if(id==='t1'){
   // Degraus gastos estendem a soleira da caverna até o caminho.
   for(let i=0;i<8;i++){
    const x=102-i+R(3*sin(i)),y=81+i*8;
    rect(g,x,y,27+i,5,'#32314293');rect(g,x,y,27+i,3,'#ada580a8')
   }
  }
  if(gapN){
   const [a,b]=gapN;
   for(let y=0;y<top;y+=6){
    rect(g,a,y,b-a,5,'#3c37555a');rect(g,a,y,b-a,1,'#d1d1c781')
   }
  }
  g.restore();
  if(!room.voids.length){
   const x=W/2;
   rect(g,0,H,W,72,rock);
   for(let u=0;u<W;u+=66)stamp(g,'penhasco',u,H+77,95,!!(u%4));
   for(let y=H-3;y<H+62;y+=6){
    rect(g,x-28,y,56,6,'#423849');rect(g,x-26,y,52,4,'#88838c');rect(g,x-26,y,52,1,'#d7ceb9')
   }
  }else{
   for(let x=10;x<wide;x+=67+R(sin(x)*15)){
    const w=77+x%34;
    stamp(g,'penhasco',x,edge[x]+R(.88*w),w,!!(x%2))
   }
  }
  room.illustrated=true;
  return true
 }
 function island(Rm){
  if(Rm.cv)return;
  const {id,W,H,wall,gapN,paths=[],boss}=Rm,r=prng(W+H);
  const [c,g]=mkC(W,H+94),north=wall?.[2]||0,rock=pattern(g,'slate'),grass=pattern(g,'grass');
  const ground=boss?pattern(g,'stone'):grass;
  const A=Rm.alpha=new Uint8Array(W*H);
  Rm.ext=48;Rm.cv=c;
  if(Rm.bridge){
   for(const x of [0,640]){
    for(let a=0;a<79;a+=40)stamp(g,'penhasco',x+22+a,248,82);
    rect(g,x,90,80,101,grass);stamp(g,'lago',x+32,111,60);
    stamp(g,'cipreste',x+50,105,56);stamp(g,'rosa',x+55,191,39);
    for(let i=90;i<=190;i++)A.fill(1,i*W+x,i*W+x+80)
   }
   bridge(g,64,656,140,A,W);return
  }
  const lower=Rm.voids?.find(p=>p[0][0]===0),size=Rm.chain?470:W;
  const edges=new Uint16Array(size);
  for(let x=0;x<size;x++){
   const edge=lower?R(lower[0][1]-5+4*sin(x*.031)+5*cos(x*.068)+2*sin(x*.3)):H;
   edges[x]=edge;
   const top=gapN&&x>gapN[0]&&x<gapN[1]?0:north;
   for(let y=top;y<edge;y++)A[y*W+x]=1;
   rect(g,x,top,1,edge-top,ground);
   if(!lower)continue;
   const depth=R(61+17*sin(x*.063)+13*cos(x*.11)+r()*10);
   rect(g,x,edge,1,depth,rock);
   rect(g,x,edge,1,depth,'rgba(11,7,38,'+(.2+.23*(1+sin(x*.17)))+')');
   rect(g,x,edge-2,1,4,'#609092');rect(g,x,edge,1,r()*10,ground)
  }
  if(relief(Rm,g,ground,rock,edges))return;
  for(let x=0;x<size;x+=16){
   if(gapN&&x+8>=gapN[0]-5&&x+8<=gapN[1]+4)continue;
   const h=R(26+r()*38);
   rect(g,x,north-h,16,h+1,rock);rect(g,x,north-h,16,h,'#15143597');
   if(x%32===0)stamp(g,x%64?'pillar':'rock',x,north+5,30+R(r()*28),r()>.5)
  }
  if(gapN)for(let y=0;y<north;y+=6){
   rect(g,gapN[0]-3,y,58,6,'#293145');rect(g,gapN[0]-3,y,58,3,'#b4b099')
  }
  for(let i=0;i<paths.length;i+=2)trail(g,paths[i],paths[i+1]);
  if(id==='t1'){
   trail(g,[[110,77],[110,180]],35);
   for(let y=79;y<140;y+=6)rect(g,91,y,38,2,'#d8c9ad9c');
   stamp(g,'arch',110,93,110)
  }
  if(id==='t2'){
   for(const [x,y]of [[41,98],[214,88],[465,91],[590,96]])stamp(g,'ruin',x,y,54);
   for(const [x,y]of [[124,224],[428,227],[73,129],[178,248],[532,222]])stamp(g,'bush',x,y,43);
   mosaic(g,315,163,48,32,'#92dbc6')
  }
  if(id==='ninho')mosaic(g,240,152,87,52,'#cd9278');
  if(id==='t4')mosaic(g,422,201,48,28,'#acd8ec');
  if(Rm.spring)mosaic(g,210,128,75,41,'#b5ffe6');
  if(boss){
   rect(g,0,70,W,208,'#411c3890');
   mosaic(g,320,184,147,86,'#cf8c71');stamp(g,'arch',470,92,119);
   for(let i=0;i<52;i++){
    const x=R(r()*W),y=R(96+r()*168);line(g,x,y,x+7,y-3,'#c7ada4',2);
    rect(g,x,y,2,2,'#ffe6b8')
   }
  }
  if(Rm.chain){rect(g,426,164,44,52,rock);stamp(g,'angel',456,143,54)}
  if(id==='t1'||id==='t4'){
   const x=id==='t1'?334:152;Rm.cascade=x;
   oval(g,x+7,north+29,42,17,'#142946');oval(g,x+7,north+29,35,14,'#16596a');
   rect(g,x,0,15,north+27,'#53b9c3b9')
  }
 }
 function ecology(r,g,road,branches){
  const meadow=CenariosPsico.cenarios.prado;
  if(meadow){
   // Espelhar as bordas mantém o gramado contínuo entre as ilhas.
   const [tile,z]=mkC(960,480);
   for(const sx of [1,-1])for(const sy of [1,-1]){
    z.setTransform(sx,0,0,sy,sx<0?960:0,sy<0?480:0);z.drawImage(meadow,0,0)
   }
   rect(g,0,0,3200,1800,g.createPattern(tile,'repeat'))
  }else rect(g,0,0,3200,1800,pattern(g,'grass'));
  for(const [i,[x,y]]of r.nodes.entries()){
   const col=['#0f1b5790','#13775fa6','#8248959e','#167b978f','#6f4a6d99'][i%5],light=g.createRadialGradient(x,y,0,x,y,382);
   light.addColorStop(0,col);light.addColorStop(1,col.slice(0,7)+'00');rect(g,x-382,y-382,764,764,light);
   if([5,10,12,14,17,20,21,23,26,27].includes(i))mosaic(g,x,y,97,64,i%2?'#c68ce0':'#e7c884')
  }
  for(const [x,y]of branches)oval(g,x,y,13,9,'#745c6055');
  const stone=pattern(g,'stone');
  for(const [x,y]of road)oval(g,x,y,21,17,'#263a4299');
  for(const [x,y]of road)oval(g,x,y,18,14,stone);
  for(const [x,y]of r.steps){rect(g,x,y,3,2,'#dbfcd2');rect(g,x+1,y-1,1,4,'#c8ffb0')}
 }
 function dress(room,st){
  const {id}=room;
  st.props=[];
  for(const [x,y]of room.trees||[]){
   const k=id==='t1'?'bosque':id==='t2'?'glass':id==='ninho'?'thorn':id==='fonte'?'vine':id==='t4'?'willow':y>1360?(x<1300?'willow':'bordo'):y<560?'ipe':(x+y)%2?'glass':'bosque';
   st.props.push(prop(k,x,y,62+x%30))
  }
  for(const [x,y]of room.rocks||[])st.props.push(prop(x%3===0||id==='covil'?'rock':'gem',x,y,31+x%10));
  for(const [x,y]of room.columns||[])st.props.push(prop((x+y)%4||id==='covil'?'pillar':'saint',x,y,id==='covil'?31:38));
  for(const [x,y]of room.lanterns||[])st.props.push(prop('torch',x,y,20));
  if(room.spring&&!(id==='fonte'&&room.illustrated))st.props.push(prop('well',room.spring[0],room.spring[1]-5,67));
  if(id==='ecos'){
   st.props.push(prop('beacon',2890,630,128));
   for(const [k,x,y]of [['saint',335,267],['arch',840,234],['angel',2850,192],['arch',1900,1460],['well',1410,250],['sun',1230,485],['saint',2160,1390]])st.props.push(prop(k,x,y))
  }
  if(id==='fonte'&&room.illustrated)st.solids.push({x:175,y:68,w:70,h:32});
  room.grove=grove(st.props);
  for(const p of st.props)shadow(room.cv.getContext('2d'),p)
 }
 function terrain(sc){
  const room=sc.R;ctx.drawImage(room.cv,0,0);
  if(room.grove)CidadeLuz.ground(room.grove,room.rain?.75:.25);
  if(room.cascade!=null)fall(room.cascade,0,14,room.wall[2]+28);
  if(room.illustrated){
   const t=RM?0:G.t;
   if(room.id==='t4'){
    fall(90,9,23,21);fall(101,32,17,36);ripple(119,73,28,7,t,'#ccfaff')
   }else if(room.id==='fonte'){
    fall(202,23,15,16);fall(195,42,30,24);ripple(210,67,37,6,t,'#aeffff')
   }else if(room.boss){
    ctx.save();ctx.globalCompositeOperation='lighter';
    for(const x of [47,311,579]){
     glow(x,60,68,'#ff621d',.32+.09*sin(x+t*.065));
     for(let j=0;j<8;j++){
      const d=(j*13+t*.29+x)%67;
      rect(ctx,x+sin(j+x+d*.05)*11,70-d,1,2,'#ffb34d')
     }
    }
    ctx.restore()
   }
  }
  if(sc.trilha){
   ECOS.draw(sc);
   if(Math.abs(P.x-2890)<360&&Math.abs(P.y-650)<240){
    ctx.save();ctx.globalCompositeOperation='lighter';glow(2890,504,67,sc.loot[10]?'#affffb':'#ffba56',.4+.08*sin(G.t*.056));ctx.restore()
   }
  }
 }
 function horizon(w,h){
  sky(w,h);
  const d=clamp((P.x-250)/1200,0,1);
  if(d<=0)return;
  const size=R(130+300*d),x=R(w*(1.2-.55*d)),y=R(h*.4+size*.21);
  ctx.save();ctx.globalAlpha=.44+.5*d;stamp(ctx,'floating',x,y,size);
  ctx.globalAlpha=.16;rect(ctx,0,0,w,h,'#4d98b4');ctx.restore()
 }
 function link(x,y,wave,near){
  const wide=(x/30)%2;
  ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan((chY(x+8)-chY(x-8))/16));
  ctx.globalAlpha=Math.min(1,.42+wave*.45+near*.56);
  for(const [weight,dy,color]of [[8,2,'#17142f'],[6,1,'#24435d'],[4,0,'#5f8f9f'],[2,-1,'#c4ffff']]){
   ctx.strokeStyle=color;ctx.lineWidth=weight;
   ctx.beginPath();if(wide)ctx.ellipse(0,dy,19,10,0,0,7);else{ctx.moveTo(-17,dy);ctx.lineTo(17,dy)}ctx.stroke()
  }
  if(wide)for(const s of [-1,1]){
   rect(ctx,s*14-3,-5,6,10,'#482631');rect(ctx,s*14-2,-4,4,7,'#c18b4c');rect(ctx,s*14-2,-4,4,2,'#ffed8c')
  }
  ctx.restore()
 }
 return {link,grove,rect,oval,line,mosaic,trail,pattern,stamp,prop,plant,shadow,sky,dust,ripple,fall,cave,caveDraw,island,ecology,dress,terrain,bridge,horizon}
})();
