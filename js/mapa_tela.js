// A janela do mapa desenha em duas densidades. O chão tem o dobro da resolução dos ícones.
const MapaTela=(()=>{
 const {icon,box,star,badge,compass,label,width,wrap,dark,white,cream,blue,mint,red}=MapaArte;
 const {round:R,floor:F,min,max,abs,sin,cos}=Math;
 const W=CidadeArte.width,H=CidadeArte.height,dim='#b6b4d7',gold='#fac571';
 const fill=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 const ease=t=>t*t*(3-2*t);
 function measure(v){
  const sw=innerWidth-(SA.l+SA.r),sh=innerHeight-(SA.t+SA.b),wide=sw>=sh*1.07;
  const factor=wide?min(sw/394,sh/232):min(sw/195,sh/407);
  const snap=F(factor*2)/2,s=snap>=factor*.91?snap:factor;
  const w=min(F(sw/s+.001),wide?472:246),h=min(F(sh/s+.001),wide?306:470);
  const ratio=v.campus?180/210:W/H;
  const mw=min(w-(wide?219:16),F((h-(wide?40:200))*ratio)),mh=R(mw/ratio);
  const x=wide?10:F((w-mw)/2),y=wide?32+F((h-40-mh)/2):32;
  const map={x,y,w:mw,h:mh},rx=wide?x+mw+12:7,ry=wide?y-3:y+mh+9;
  const room={x:rx,y:ry,w:w-rx-7,h:wide?mh+6:h-ry-6};
  v.layout={w,h,map,room,wide};
  const css=$('mwrap').style;
  css.setProperty('--mapa-w',R(w*s)+'px');css.setProperty('--mapa-h',R(h*s)+'px');
  css.setProperty('--mapa-x',R((SA.l-SA.r)*.5)+'px');css.setProperty('--mapa-y',R((SA.t-SA.b)*.5)+'px');
  if(v.canvas.width!==w*2||v.canvas.height!==h*2){
   v.canvas.width=w*2;v.canvas.height=h*2;v.g.imageSmoothingEnabled=false;
   v.sky=null;v.preview=null;v.tile=null
  }
  const bs=v.buttons,place=(item,x,y,w,h)=>Object.assign(item,{x,y,w,h});
  const key=name=>bs.find(b=>b.key===name),rows=[];
  if(v.page>=0){
   const row=F((room.h-24)/6);
   for(let i=0;i<v.subset.length;i++)place(bs[i],rx,ry+19+i*row,room.w,row-1);
   rows.push(['prev','next','back'])
  }else if(v.campus){
   place(key('help'),w-76,4,70,21);
   rows.push(['primary','goal'],['prev','next','back']);
  }else if(v.stage<0){
   place(key('help'),w-62,4,56,21);
   rows.push(['primary','diary'],['list','zoom']);
   const options=['filter','light','clear','title','continue'].filter(key);
   if(options.length>2)rows.push(options.splice(0,2));
   rows.push(options)
  }else rows.push(v.stage===3?['primary','list']:['primary'],['zoom','back']);
  const rowH=clamp(F(room.h*.138),22,28),top=room.y+room.h+2-rowH*rows.length;
  v.layout.top=top;
  rows.forEach((row,i)=>{
   let x=rx;
   const space=room.w-(row.length-1)*2;
   const sizes=row.map(k=>k==='clear'?1.48:(k==='title'||k==='back'&&v.page>=0)?0.89:k==='primary'?1.32:1);
   const total=sizes.reduce((a,b)=>a+b);
   row.forEach((k,j)=>{
    const b=key(k),width=j===row.length-1?rx+room.w-x:R(space*sizes[j]/total);
    place(b,x,top+i*rowH,width,rowH-2);x+=width+2
   })
  })
 }
 function move(v,instant){
  const p=v.points[v.selected],z=v.level;
  const dest={x:clamp(p.x,W/(2*z),W-W/(2*z)),y:clamp(p.y,H/(2*z),H-H/(2*z)),z};
  const cur=v.camera;
  v.flight=instant||!cur||RM||cur.x===dest.x&&cur.y===dest.y&&cur.z===z?null:
   {from:cur,to:dest,start:performance.now(),span:cur.z===z?490:390};
  if(!v.flight)v.camera=dest
 }
 function camera(v,now){
  if(v.flight){
   const {start,span,from,to}=v.flight,k=clamp((now-start)/span,0,1),q=ease(k);
   const z=from.z+(to.z-from.z)*q;
   v.camera={x:from.x+(to.x-from.x)*q,y:from.y+(to.y-from.y)*q,z};
   if(k===1){v.flight=null;v.camera=to}
  }
  const {x,y,z}=v.camera,m=v.layout.map;
  const dw=R(m.w*z*2),dh=R(m.h*z*2),ox=clamp(R(x*dw/W-m.w),0,dw-2*m.w),oy=clamp(R(y*dh/H-m.h),0,dh-2*m.h);
  return {dw,dh,ox,oy,X:a=>m.x+R((a*dw/W-ox)*.5),Y:a=>m.y+R((a*dh/H-oy)*.5)}
 }
 function drawCity(g,c,x,y,w,h,dw,dh){
  g.drawImage(c.bg,x,y,w,h,0,0,dw,dh);
  for(const p of c.props){
   if(p.px+p.sw<x||p.py+p.sh<y||p.px>=x+w||p.py>=y+h)continue;
   g.drawImage(p.img,R((p.px-x)*dw/w),R((p.py-y)*dh/h),R(p.sw*dw/w),R(p.sh*dh/h))
  }
 }
 // A camada do cenário é recalculada somente se mudar o enquadramento.
 function ground(v,g,t){
  const m=v.layout.map,{dw,dh,ox,oy}=t;
  let tile=v.tile;
  if(!tile){
   const [c,p]=mkC(2*m.w,2*m.h);
   tile=v.tile={c,p}
  }
  if(tile.dw!==dw||tile.dh!==dh||tile.ox!==ox||tile.oy!==oy){
   Object.assign(tile,{dw,dh,ox,oy});
   drawCity(tile.p,v.city,W*ox/dw,H*oy/dh,2*m.w*W/dw,2*m.h*H/dh,m.w*2,m.h*2);
   fill(tile.p,0,0,m.w*2,m.h*2,'#1c15342e')
  }
  g.drawImage(tile.c,m.x,m.y,m.w,m.h)
 }
 function route(v,g,t,age,tick){
  if(v.length<12||v.stage===0)return;
  const total=v.length*t.dw/(W*2),to=RM?1:ease(clamp((age-80)/650,0,1));
  const count=total*to;
  g.save();g.scale(.5,.5);
  for(let pass=0;pass<2;pass++){
   let done=0;
   for(let j=1;j<v.path.length;j++){
    const a=v.path[j-1],b=v.path[j],ax=t.X(a.x),ay=t.Y(a.y),dx=t.X(b.x)-ax,dy=t.Y(b.y)-ay;
    const len=Math.hypot(dx,dy),n=max(1,Math.ceil(len*2));
    for(let i=0;i<=n;i++){
     const d=done+i*len/n;if(d>count&&to<1)break;
     const x=R(2*(ax+dx*i/n)),y=R(2*(ay+dy*i/n));
     if(!pass)fill(g,x-3,y-3,7,7,'#28192d');
     else{
      fill(g,x-1,y-1,3,3,'#ffa840');
      if((d+9999-F(tick/2))%9<4)fill(g,x-1,y-1,3,3,'#fff2b4')
     }
    }
    done+=len;if(done>count&&to<1)break
   }
  }
  g.restore()
 }
 function brackets(g,x,y,r,color){
  for(const a of [-1,1])for(const b of [-1,1]){
   const u=x+a*r,w=y+b*r,l=a<0?u:u-5,h=b<0?w:w-5;
   fill(g,l-1,w-1,8,4,dark);fill(g,u-1,h-1,4,8,dark);
   fill(g,l,w,6,2,color);fill(g,u,h,2,6,color)
  }
 }
 function diamond(g,x,y,c){
  for(let i=-5;i<=5;i++){
   const d=5-abs(i);fill(g,x-d,y+i,2*d+1,1,dark);
   if(d>0)fill(g,x-d+1,y+i,2*d-1,1,i<=0?c:'#487dcb')
  }
  fill(g,x-1,y-2,2,2,white)
 }
 const secondary=new Set(['lateral','portao','quadra','torii','pracaSul','moradia','south','vao599','vao1264']);
 function markers(v,g,t,tick,age){
  const m=v.layout.map,p=v.points[v.selected],pin=v.pins[p.id],src=v.origin;
  const tone=v.stage===0?blue:pin?.[0]==='?'?mint:cream;
  const bx=t.X(src.x),by=t.Y(src.y);
  const bounce=RM?0:R(sin(tick*.19)*1.6);
  const selected=v.stage===0?{x:bx,y:by}:{x:t.X(p.x),y:t.Y(p.y)};
  const off=(x,y)=>x<m.x+5||y<m.y+8||x>=m.x+m.w-5||y>=m.y+m.h-3;
  const detailed=v.camera.z>=1.5;
  const nearPlayer=dist(bx,by,selected.x,selected.y)<14;
  v.hit.length=0;
  for(let layer=0;layer<=2;layer++){
   for(const [i,d] of v.points.entries()){
    const sign=v.pins[d.id]?.[0],chosen=i===v.selected&&v.stage!==0;
    if((chosen?2:sign?1:0)!==layer||!sign&&v.only)continue;
    const x=t.X(d.x),y=t.Y(d.y);
    if(off(x,y))continue;
    if(!chosen&&dist(x,y,selected.x,selected.y)<13)continue;
    const minor=!chosen&&!sign&&!detailed&&(secondary.has(d.id)||d.id.startsWith('escada'));
    if(!sign&&!chosen&&v.stage>=0&&v.stage<3)continue;
    const isHint=v.stage===0&&sign==='!'||v.stage===1&&sign==='?';
    const nudge=!RM&&isHint&&v.nudge?max(0,1-(performance.now()-v.nudge)/540):0;
    const py=y-(minor?0:d.id==='station'&&!detailed?11:7)+(isHint||chosen?bounce:0)-R(nudge*5);
    v.hit.push({x,y:py+2,i,r:minor?7:12,priority:sign?3:0});
    if(minor)g.drawImage(icon(d.id),x-5,py-6,10,10);
    else{
     if(sign)badge(g,x,py,sign);
     else{
      fill(g,x-1,py+6,3,3,dark);fill(g,x,py+7,1,1,cream);g.drawImage(icon(d.id),x-7,py-7)
     }
     if(chosen||isHint){
      const r=10+R(3*(1-ease(clamp(age/370,0,1))))+R(nudge*2);
      brackets(g,x,py,r,chosen?tone:sign==='!'?cream:mint);
      if(!RM&&tick%52<17)star(g,x+r-1,py-r+1,white,1+F((tick%52)/6))
     }
    }
   }
  }
  const px=clamp(bx,m.x+8,m.x+m.w-9),py=clamp(by,m.y+9,m.y+m.h-7);
  if(!off(bx,by)&&(!nearPlayer||v.stage===0)){
   const h=py-11+bounce;
   fill(g,px-5,py-1,11,3,dark);diamond(g,px,py,blue);
   g.drawImage(icon('player'),px-7,h-7);
   if(v.stage===0)brackets(g,px,py-7,13,blue)
  }else if(nearPlayer&&!off(bx,by))diamond(g,px,py+3,blue);
  else{
   diamond(g,px,py,blue);
   const angle=Math.atan2(by-py,bx-px);
   for(let j=6;j<9;j++)fill(g,px+R(j*cos(angle)),py+R(j*sin(angle)),1,1,white)
  }
 }
 function glitter(g,t,tick){
  for(let i=0;i<19;i++){
   const phase=(tick+37*i)%80;
   if(phase>18)continue;
   const u=60+(i*179+F(phase/5)*3)%1770,y=1594+i*41%119;
   if(CidadeArte.bridges.some(([x,w])=>abs(x-u)<w/2+9))continue;
   const x=t.X(u),v=t.Y(y);
   fill(g,x,v,phase>10?2:4,1,'#bcfaff');
   if(phase>=6&&phase<11)fill(g,x,v-1,1,3,white)
  }
 }
 function sky(v,g,tick){
  const {w,h}=v.layout;
  if(!v.sky){
   const [c,p]=mkC(w,h),random=prng(8742);
   const stripes=['#141731','#1a1b39','#202044','#272344','#392a53','#55315d','#794065','#955567','#c27975'];
   for(let y=0;y<h;y++){
    const a=clamp((y/h-.26)*12,0,8);
    fill(p,0,y,w,1,stripes[F(a)]);
    if(a%1>.68&&a<8)for(let u=y%2;u<w;u+=2)fill(p,u,y,1,1,stripes[F(a)+1])
   }
   for(let z=0;z<2;z++){
    for(let x=0;x<w;){
     const bw=5+F(random()*15),top=F(h*(.72+z*.14+random()*.2));
     const body=z?'#16162d':'#3b2e52';
     fill(p,x,top,bw,h-top,body);fill(p,x+2,top-3,bw-4,4,body);
     if(random()<.4)fill(p,x+3,top-10,1,9,body);
     for(let u=x+2;u<x+bw-1;u+=4)for(let y=top+3;y<h;y+=5)
      if(random()>.62)fill(p,u,y,2,2,random()<.4?'#d78974':'#68507a');
     x+=bw+1
    }
   }
   v.sky=c
  }
  g.drawImage(v.sky,0,0);
  for(let i=0;i<27;i++){
   const u=(i*139+13)%w,y=(i*237+32)%h;
   if(y>h*.75||y<30)continue;
   star(g,u,y,'#e0a7ac',i%8===0&&(i+F(tick/13))%3===0?2:0)
  }
  if(v.campus)return;
  compass(g,16,14);label(g,'SHIBUYA',32,9,'#723b56','l',2);label(g,'SHIBUYA',32,7,cream,'l',2);
  const a=32+width('SHIBUYA')*2;
  if(w>238||v.stage<0)for(let j=0;j<3;j++)star(g,a+9+j*6,14+[-3,3,-1][j],['#ffafb4','#ffdf94','#aa85af'][j],j===0?2:1);
  if(v.stage>=0){
   if(w>277)label(g,'GUIA DO MAPA',w-114,10,dim,'r');
   for(let i=0;i<4;i++){
    const x=w-(w<218?77:92)+i*(w<218?10:12),d=i===v.stage;
    for(let j=-4;j<=4;j++)fill(g,x-4+abs(j),14+j,9-abs(j)*2,1,i<=v.stage?cream:'#474564');
    if(d)star(g,x,14,white,2)
   }
   label(g,'0'+(v.stage+1)+(w<218?'/04':' / 04'),w-9,10,white,'r')
  }else{
   if(w>255)label(g,'MAPA DA CIDADE',a+29,11,dim);
   if(w>338)label(g,v.only?'Só missões':'Todos os locais',w-71,10,mint,'r')
  }
 }
 function preview(v,g,x,y,w,h,tick,age){
  if(h<12)return;
  const d=v.points[v.selected];
  if(!v.preview||v.preview.width!==2*w||v.preview.height!==2*h){
   const [c,u]=mkC(w*2,h*2),house=v.city.buildings.find(f=>f.id===d.id);
   const scale=max(1.25,min(2.5,(house?house.w*1.4:333)/w)),cw=w*scale,ch=h*scale;
   const X=house?house.x+house.w/2:d.x,Y=house?house.y+house.h-ch*.35:d.y-31;
   const cx=clamp(X-cw/2,0,W-cw),cy=clamp(Y-ch*.5,0,H-ch);
   drawCity(u,v.city,cx,cy,cw,ch,2*w,2*h);v.preview=c
  }
  g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.drawImage(v.preview,x,y,w,h);
  if(v.stage>=0&&v.stage<3){
   const char=v.stage===0?'hakkai':v.stage===1?'haru':v.resident;
   if(char){
    const py=y+h-3,px=x+F(w*.68),z=min(1.25,(h-5)/FY);
    fill(g,px-10,py-2,20,3,'#24162aa6');fill(g,px-7,py-3,14,5,'#24162a64');
    const frame=charFrame(char,'d','idle',RM?0:F(tick/12)%2);
    g.drawImage(frame,px-R(16*z),py-R(FY*z),R(32*z),R(48*z))
   }
  }
  if(!RM){
   for(let i=0;i<11;i++){
    const u=x+F(((i*83-.18*tick+sin(i+tick/14)*5)%w+w)%w),j=y+F((tick*.25+i*61)%h);
    fill(g,u,j,2,1,'#ffe6ca');fill(g,u-1,j+(i%2?1:-1),2,1,'#ff98b0')
   }
   if(age<290)for(let j=0;j<h;j+=3){
    const k=ease(clamp(age/215-j/h*.31,0,1));
    fill(g,x+R(k*w),y+j,w,3,'#18192c');if(k<1)fill(g,x+R(k*w),y+j,1,3,cream)
   }
  }
  g.restore()
 }
 function panel(v,g,tick,age){
  const {room,top}=v.layout,{x,y,w}=room;
  if(v.page>=0){
   label(g,v.only?'MISSÕES':'LOCAIS',x+6,y+5,cream);
   label(g,(v.page+1)+' / '+v.pages,x+w-6,y+5,dim,'r');return
  }
  const p=v.points[v.selected],pin=v.pins[p.id]?.[0],hint=v.stage>=0;
  const color=v.stage===0?blue:v.stage===1?cream:v.stage===2?mint:cream;
  const desc=wrap(v.hint,w-18),warn=v.warning;
  const explain=hint?32+desc.length*11:warn?34:19;
  const ph=top-y-explain-4,previewH=ph-21;
  box(g,x,y,w,ph,'#171930','#b19095');
  preview(v,g,x+3,y+3,w-6,previewH,tick,age);
  const hy=y+ph-13;
  if(previewH>=12)fill(g,x+3,hy-5,w-6,1,'#796075');
  g.drawImage(icon(p.id),x+5,hy-5);
  label(g,p.name,x+23,hy-2,white);
  if(!hint||v.stage===3&&pin){
   const tag=pin==='?'?mint:pin==='!'?cream:dim;
   if(pin)badge(g,x+12,y+13,pin);
   if(previewH>=20){
    const tw=width(v.status);
    fill(g,x+w-tw-14,y+6,tw+8,14,'#11142aeb');label(g,v.status,x+w-10,y+9,tag,'r')
   }
  }
  if(!hint){
   const pos=top-explain+6,cx=x+F(w/2);
   diamond(g,cx-80,pos+2,blue);label(g,'Você',cx-72,pos-1,white);
   label(g,'!',cx-37,pos-1,cream);label(g,'Principal',cx-32,pos-1,white);
   label(g,'?',cx+19,pos-1,mint);label(g,'Secundária',cx+27,pos-1,white);
   if(warn)label(g,warn.endsWith('ESCOLTA')?'Outra rota adia a escolta.':'Outra rota adia a entrega.',cx,pos+13,red,'c')
  }else{
   const dy=top-explain;
   box(g,x,dy,w,explain-3,'#1c203e','#776a99','#16132c');
   if(v.stage===0)diamond(g,x+13,dy+12,blue);
   else if(v.stage<3)badge(g,x+14,dy+11,v.stage===1?'!':'?');
   else g.drawImage(icon('route'),x+6,dy+6);
   label(g,v.head.toUpperCase(),x+26,dy+9,color);
   for(let k=0;k<desc.length;k++){
    const line=desc[k],ty=dy+24+k*11;
    label(g,line,x+9,ty,white);
    for(const sign of ['!','?']){
     const pos=line.indexOf(sign);if(pos<0)continue;
     const left=x+10+width(line.slice(0,pos));
     fill(g,left-1,ty-2,2+width(sign),11,dark);label(g,sign,left,ty,sign==='!'?cream:mint)
    }
   }
  }
 }
 function button(g,b,focused,v,tick){
  const {x,y,w,h,key}=b,primary=key==='primary',highlight=primary||focused;
  const color=primary?cream:focused?mint:'#887baa';
  box(g,x,y,w,h,primary?'#583348':focused?'#253d4c':'#252340',color,primary?'#a25c52':focused?'#347d84':'#423857');
  if(highlight){
   fill(g,x+3,y+3,1,h-7,color);fill(g,x+w-4,y+3,1,h-7,color);
   fill(g,x+3,y+3,4,1,color);fill(g,x+w-7,y+3,4,1,color)
  }
  const item=key==='place',cy=y+F((h-1)*.5);
  const title=key==='zoom'?'Zoom '+v.level+'×':b.label;
  const pic=b.icon&&width(title)+26<w,tx=item?x+26:x+F((w-width(title)+(pic?17:0))/2);
  if(pic){
   const cx=item?x+14:tx-11;
   if(b.icon==='!'||b.icon==='?')badge(g,cx,cy-1,b.icon);
   else g.drawImage(icon(b.icon),cx-7,cy-7)
  }
  label(g,title,tx,cy-3,highlight?color:white);
  if(item&&v.pins[b.icon])label(g,v.pins[b.icon][0],x+w-12,cy-3,v.pins[b.icon][0]==='!'?cream:mint,'r');
  if(focused&&tx-x>(pic?28:12)){
   const n=RM?0:R(1.5*sin(tick*.24));
   for(let j=-2;j<=2;j++)fill(g,x+7+n,cy+j,3-abs(j),1,color)
  }
 }
 function paint(v,now){
  const {g,layout:l}=v,m=l.map,age=RM?9999:now-v.mark,tick=RM?0:F((now-v.born)*.03);
  const t=camera(v,now);
  g.setTransform(2,0,0,2,0,0);sky(v,g,tick);
  box(g,m.x-4,m.y-4,m.w+8,m.h+8,'#171630',gold,'#976052');
  g.save();g.beginPath();g.rect(m.x,m.y,m.w,m.h);g.clip();
  ground(v,g,t);glitter(g,t,tick);route(v,g,t,age,tick);
  const elapsed=now-v.born;
  if(!RM&&elapsed<330)for(let j=0;j<m.w;j+=4){
   const edge=R(m.h*ease(clamp((elapsed-j*75/m.w)/230,0,1)));
   fill(g,m.x+j,m.y+edge,4,m.h-edge,'#16182c');
   if(edge<m.h)fill(g,m.x+j,m.y+edge,4,1,gold)
  }
  markers(v,g,t,tick,age);g.restore();
  for(const x of [m.x-2,m.x+m.w+1])for(const y of [m.y-2,m.y+m.h+1])star(g,x,y,cream,2);
  panel(v,g,tick,age);
  for(let i=0;i<v.buttons.length;i++)button(g,v.buttons[i],v.sel===i,v,tick)
 }
 return {measure,paint,move,sky,button,brackets,diamond,drawCity}
})();
