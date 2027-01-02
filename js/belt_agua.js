/* Água de Belt. O recorte segue o canal, inclusive embaixo de pontes e trapiches.
   As imagens refletidas se movem separadamente das margens e dos personagens. */
const BeltAgua=(()=>{
 const {floor:F,round:R,min,max,abs,sin,cos}=Math;
 const top=1000;
 const piers=[[39,1034,130,71],[710,1035,93,81],[1916,1010,157,99]];
 function prepare(s){
  const {coast,south,stream,bridges}=BeltArte;
  const {W}=s;
  const clip=new Path2D(),inlet=new Path2D();
  const [mirror,g]=mkC(W,266),[bank,z]=mkC(W,344);
  z.drawImage(s.bg,0,780,W,344,0,0,W,344);
  z.translate(0,-780);
  for(const p of s.props)if(p.y>776&&p.y<1100)Psico.stamp(z,p.kind,p.x,p.y,p.sw,p.flip);
  g.save();g.scale(1,-1);
  for(let x=0;x<W;x+=4){
   const y=coast(x),v=18+y-top;
   // Cada coluna reflete sua margem local. A imagem fica pronta para a refração.
   g.drawImage(bank,x,y-780-243,4,243,x,-v-111,4,111)
  }
  g.restore();bank.width=1;
  // Vãos disjuntos mantêm os barcos inteiros ao entrar e sair da sombra de uma ponte.
  let from=-1,base=0;
  for(let x=0;x<=W;x+=3){
   const bridge=bridges.some(([u,w])=>abs(u-x)<w/2+9);
   const pier=piers.find(([u,v,w])=>x>=u-5&&x<u+w+5);
   const y=max(coast(x)+17,pier?pier[1]+pier[3]+6:0);
   if(x===W||bridge||base!==y){
    if(from>=0)clip.rect(from,base,x-from,south(from)-base-1);
    from=bridge||x===W?-1:x;base=y
   }
   if(!bridge&&from<0&&x<W){from=x;base=y}
  }
  for(let y=596;y<1076;y+=3){
   if(y<831||y>905)inlet.rect(BeltArte.west(y)+2,y,BeltArte.eastBank(y)-BeltArte.west(y)-4,3)
  }
  s.water={clip,inlet,mirror,flow:CidadeAgua.waves(false),calm:CidadeAgua.waves(true)}
 }
 function surface(tex,x0,x1,y,dx,dy,a){
  const w=tex.width,h=tex.height;
  ctx.globalAlpha=a;
  for(let x=F((x0-dx)/w)*w+dx;x<x1;x+=w){
   ctx.drawImage(tex,x,y+dy);
   if(dy>0)ctx.drawImage(tex,x,y+dy-h)
  }
 }
 function wake(x,y,t){
  for(let j=0;j<3;j++){
   const d=(t+j/3)%1;
   CidadeAgua.ring(x,y,d*12,.82*(1-d),.26)
  }
 }
 // Cada passo perto da borda produz uma onda no ponto de contato. Ao se
 // afastar, Hakkai deixa para trás o centro da onda e o cardume se reagrupa.
 function step(s,sc){
  if(RM||G.cut||!P.moving||sc.ripple&&sc.t-sc.ripple.start<65)return;
  for(const p of s.ponds){
   const dx=P.x-p.x,dy=P.y-p.y,dist=Math.hypot(dx/p.rx,dy/p.ry);
   if(dist<1||dist>1.48)continue;
   sc.ripple={pond:p,start:sc.t,x:p.x+.92*dx/dist,y:p.y+.92*dy/dist};
   break
  }
 }
 function ponds(s,sc,t,left,right,up,down){
  for(const p of s.ponds){
   const {x,y,rx,ry,clip}=p;
   if(x-rx>right||x+rx<left||y-ry>down||y+ry<up)continue;
   ctx.save();ctx.clip(clip);
   if(x<500){ctx.beginPath();ctx.rect(x-rx,582,rx*2,ry+1);ctx.clip()}
   const wave=!RM&&sc.ripple?.pond===p?sc.ripple:null;
   const age=wave?(sc.t-wave.start)/85:1;
   if(x>500)CidadeAgua.fish(t,x,y,31,41,wave,age);
   else CidadeAgua.fish(t,x,y+14,78,10,wave,age);
   surface(s.water.calm,x-rx,x+rx,y-ry,R(t*6)%384,0,.85);
   ctx.globalCompositeOperation='lighter';
   CidadeAgua.glint(x+6,y-ry+5,t,33,ry*1.74,.56,false);
   if(age<1){
    CidadeAgua.ring(wave.x,wave.y,48*age,.67*(1-age),.54);
    CidadeAgua.ring(wave.x,wave.y,34*age,.48*(1-age),.54)
   }
   for(let i=0;i<6;i++){
    const d=(t*.5+i*.37)%1;
    CidadeAgua.ring(x+rx*.71*sin(i*8),y+ry*.67*cos(i*5),d*16,.55*(1-d))
   }
   ctx.restore()
  }
  for(const [x,y,w,h]of s.falls){
   if(x<left-30||x>right+30||y<up-h-15||y>down)continue;
   Psico.fall(x,y,w,h)
  }
 }
 function draw(s,sc,t){
  const left=max(0,F(cam.x)-8),right=min(s.W,Math.ceil(cam.x+VIEW.w)+8);
  const up=F(cam.y)-3,down=up+VIEW.h+6;
  if(down<518||up>1270)return;
  const {clip,inlet,mirror,flow}=s.water,{coast,stream}=BeltArte;
  if(up<835)ponds(s,sc,t,left,right,up,down);
  if(left<1540&&right>1335&&down>587&&up<1077){
   ctx.save();ctx.clip(inlet);
   for(let y=594;y<1076;y+=224){
    if(y>down||y+225<up)continue;
    surface(flow,1330,1548,y,1320,R(sc.waterTime*29)%224,.85)
   }
   ctx.globalCompositeOperation='lighter';
   for(let y=588;y<1080;y+=7){
    const x=stream(y),u=y+R(sin(t*2+y)*2);
    ctx.globalAlpha=.33+.21*sin(t*1.3+y);
    ctx.fillStyle='#aaecfa';ctx.fillRect(x+R(32*sin(t+y*.22)),u,5,1)
   }
   CidadeAgua.glint(1401,688,t,21,140,.58,sc.light>.5);
   ctx.restore()
  }
  if(down<top)return;
  ctx.save();ctx.clip(clip);
  const stride=QL?2:3;
  for(let y=max(top,up);y<min(1265,down);y+=stride){
   const d=y-top;
   const wave=sin(d*.37+t*2.5)+.75*sin(d*.75-t*3.1)+.21*sin(d*2.88+t);
   const offset=R(wave*2.7);
   ctx.globalAlpha=.44-min(.25,d*.0012);
   ctx.drawImage(mirror,left,d+R(wave),right-left,stride,left+offset,y,right-left,stride)
  }
  for(const a of sc.actors){
   if(a.hidden||a.x<left-24||a.x>right+24)continue;
   const y=coast(a.x);
   if(a.y<y-60||a.y>y+74)continue;
   const im=frameOf(a);
   const surfaceY=R(y+18+abs(y-a.y)*.72);
   if(a.moving&&a.y>y-16)wake(a.x,surfaceY,t);
   ctx.save();ctx.translate(R(a.x),surfaceY);ctx.scale(a.flip?-1:1,-1);ctx.globalAlpha=.5;
   for(let i=0;i<FY;i+=3)ctx.drawImage(im,0,i,im.width,3,-R(im.width/2)+R(2*sin(t*4+i)),R((i-FY)*.67),im.width,2);
   ctx.restore()
  }
  for(let y=top;y<1265;y+=224)surface(flow,left,right,y,R(sc.waterTime*22)%384,0,.87);
  ctx.globalCompositeOperation='lighter';
  for(let x=F(left/60)*60;x<right+48;x+=60){
   const v=coast(x);
   for(let j=0;j<11;j++){
    const k=x+j*37.61,shine=sin(k+t*(1.1+j%3));
    if(shine<0)continue;
    const u=x+R((k+t*16)%60),y=R(v+21+k*3.63%104+sin(t+k)*2);
    ctx.globalAlpha=.2+.47*shine;ctx.fillStyle=j%3?'#a5fffa':'#ffefa9';ctx.fillRect(u,y,2+R(shine*4),1);
    if(shine>.989)CidadeLuz.star(u+2,y,3,'#fffde9',.83)
   }
  }
  for(const [u,v,r]of s.lights){
   if(v<940||v>1080||r>66||u<left-24||u>right+24)continue;
   CidadeAgua.glint(u,coast(u)+19,t,26,97,.34+sc.light*.61,true)
  }
  ctx.globalCompositeOperation='source-over';
  for(let i=0;i<4;i++){
   const flip=i%2===1,dir=flip?-1:1;
   const x=R((2350+((dir*t*19+i*585)%2350))%2350)-90;
   if(x<left-68||x>right+68)continue;
   const y=coast(x)+109+R(2*sin(t*2+i)),im=PsicoAtlas.boat[2];
   if(!im.width)continue;
   ctx.save();ctx.translate(x,y);ctx.scale(flip?-1:1,1);
   for(let j=0;j<17;j++){
    ctx.globalAlpha=.55-j*.031;
    ctx.drawImage(im,0,im.height-1-j,im.width,1,-46+R(1.8*sin(t*3+j)),j,93,1)
   }
   wake(-36,0,t*.75);
   ctx.globalAlpha=1;ctx.drawImage(im,-46,-33);ctx.restore()
  }
  ctx.restore()
 }
 return {prepare,step,draw,piers}
})();
