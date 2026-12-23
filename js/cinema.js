/* =====================================================================
   cinema.js — cutscenes: painéis em close com zoom 2x, letterbox,
   linhas de velocidade e animação própria. Cada painel é uma função
   (t, w, h) desenhada num canvas de meia resolução e ampliado.
   ===================================================================== */
let CINE=null;const CC=document.createElement('canvas');let ccx=CC.getContext('2d');
/* CBG: o painel está por cima do cenário real (fundos viram só tinta translúcida). CW: canto do mundo no painel. */
let CBG=false;const CW={x:0,y:0};const w2c=(x,y)=>[x-CW.x,y-CW.y];
function cine(draw,o={}){CINE={draw,t:0,z:o.z||2,bars:false,a:0,fade:o.fade==null?8:o.fade,out:0,ly:0,world:o.world||null};G.cine=true}
function cineEnd(f=8){if(!CINE)return wait(0);CINE.out=f;CINE.outT=f;return wait(f).then(()=>{CINE=null;G.cine=false})}
async function shot(draw,frames,o){cine(draw,o);await wait(frames)}
function updCine(){if(CINE){CINE.t++;if(CINE.out>0)CINE.out--}}
function renderCine(){if(!CINE)return;const z=CINE.z,w=Math.ceil(VIEW.w/z),h=Math.ceil(VIEW.h/z);if(CC.width!==w||CC.height!==h){CC.width=w;CC.height=h;ccx=CC.getContext('2d')}
 const main=ctx;ccx.setTransform(1,0,0,1,0,0);ccx.imageSmoothingEnabled=false;ccx.clearRect(0,0,w,h);ctx=ccx;
 if(CINE.world&&G.scene&&G.scene.draw){const sc=G.scene,wv=typeof CINE.world==='function'?CINE.world():CINE.world,sv={x:VIEW.x,y:VIEW.y,w:VIEW.w,h:VIEW.h},sc0={x:cam.x,y:cam.y},push=1+Math.min(1,CINE.t/240)*.0;
  VIEW.x=0;VIEW.y=0;VIEW.w=w;VIEW.h=h;cam.x=clamp(wv.x-w/2,0,Math.max(0,(sc.mapW||w)-w));cam.y=clamp(wv.y-h/2,0,Math.max(0,(sc.mapH||h)-h));CW.x=cam.x;CW.y=cam.y;const wasCine=G.cine;try{sc.draw()}catch(e){console.error(e)}VIEW.x=sv.x;VIEW.y=sv.y;VIEW.w=sv.w;VIEW.h=sv.h;cam.x=sc0.x;cam.y=sc0.y;ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';CBG=true}
 try{CINE.draw(CINE.t,w,h)}catch(e){console.error(e)}CBG=false;ctx=main;
 let a=Math.min(1,CINE.t/Math.max(1,CINE.fade));if(CINE.outT)a*=CINE.out/CINE.outT;viewBegin();ctx.globalAlpha=a;const s=G.sh;let ox=0,oy=0;if(s.t>0){const k=s.t/s.T;ox=rnd(-1,1)*s.m*k;oy=rnd(-1,1)*s.m*k}if(!CINE.world){ctx.fillStyle='#000';ctx.fillRect(0,0,VIEW.w,VIEW.h)}ctx.drawImage(CC,Math.round(ox),Math.round(oy),w*z,h*z);ctx.globalAlpha=1;
 if(CINE.bars){const bh=Math.round(VIEW.h*.085*Math.min(1,CINE.t/12)*a);ctx.fillStyle='#000';ctx.fillRect(0,0,VIEW.w,bh);ctx.fillRect(0,VIEW.h-bh,VIEW.w,bh)}}

/* ---------- utilidades de painel ---------- */
function grad(w,h,a,b){const g=ctx.createLinearGradient(0,0,0,h);g.addColorStop(0,a);g.addColorStop(1,b);ctx.fillStyle=g;if(CBG){const ga=ctx.globalAlpha;ctx.globalAlpha=ga*.38;ctx.fillRect(0,0,w,h);ctx.globalAlpha=ga}else ctx.fillRect(0,0,w,h)}
function speed(w,h,cx,cy,col,n,t,inner=.25){ctx.strokeStyle=col;ctx.lineWidth=1;for(let i=0;i<n;i++){const a=i/n*6.283+((i*7919)%13)*.01,r1=Math.max(w,h)*(inner+((i*31+t*3)%17)/60),r2=Math.max(w,h)*.9;ctx.globalAlpha=.25+((i*13)%7)/14;ctx.beginPath();ctx.moveTo(cx+Math.cos(a)*r1,cy+Math.sin(a)*r1);ctx.lineTo(cx+Math.cos(a)*r2,cy+Math.sin(a)*r2);ctx.stroke()}ctx.globalAlpha=1}
function hlines(w,h,col,t,sp=4){ctx.fillStyle=col;for(let i=0;i<14;i++){const y=(i*37)%h,x=((i*97+t*sp*(1+i%3))%(w+60))-60;ctx.globalAlpha=.3;ctx.fillRect(w-x,y,40+(i%4)*10,1)}ctx.globalAlpha=1}
function vign(w,h,a=.6,c='0,0,0'){const g=ctx.createRadialGradient(w/2,h/2,Math.min(w,h)*.3,w/2,h/2,Math.max(w,h)*.75);g.addColorStop(0,`rgba(${c},0)`);g.addColorStop(1,`rgba(${c},${a})`);ctx.fillStyle=g;ctx.fillRect(0,0,w,h)}
const ease=t=>t<0?0:t>1?1:1-Math.pow(1-t,3);
const SIL=new Map();function silhouette(img,col){const k=col+img.width+'_'+(img.__id||(img.__id=Math.random()));let c=SIL.get(k);if(!c){const[cc,g]=mkC(img.width,img.height);g.drawImage(img,0,0);g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,cc.width,cc.height);c=cc;SIL.set(k,c)}return c}
function bust(id,ex,v,x,y,size=48){const b=bustFrame(id,ex,v,size);ctx.drawImage(b,Math.round(x-b.width/2),Math.round(y-b.height/2));return b}
function sweat(x,y,t){for(let i=0;i<3;i++){const yy=y+((t*.6+i*9)%18);ctx.fillStyle='#bfeaff';ctx.fillRect(Math.round(x+i*5),Math.round(yy),1,2);ctx.fillStyle='#ffffff';ctx.fillRect(Math.round(x+i*5),Math.round(yy),1,1)}}

/* ---------- arte de close (pixel engine, cacheada) ---------- */
const CU={};
/* olho em close: col = paleta da íris; open 0..1 */
function eyeCU(kind,open){const key=kind+Math.round(open*8);if(CU[key])return CU[key];const w=84,h=40,pb=new PB(w,h),M=()=>new MK(w,h);
 const pal={hakkai:['#2a1206','#7c461e','#d0955a',SKIN],vio:['#3a0c66','#a64cff','#f0d0ff',SKIN],drag:['#063a20','#1fd876','#d8ffe8',GOLD]}[kind];const sk=pal[3];
 const s=M();s.rect(0,0,w,h);paint(pb,s,sk===GOLD?GOLD:sk,{tex:sk===GOLD?scaleTex(GOLD):null,nohi:true,dither:false});
 const o=clamp(open,0,1),cy=21,top=cy-12*o,bot=cy+10*o;
 const eye=M();if(kind==='drag')eye.poly([[8,cy],[30,cy-14*o],[60,cy-13*o],[78,cy],[60,cy+11*o],[28,cy+12*o]]);else eye.poly([[6,cy+2],[22,top],[56,top-1],[78,cy-2],[62,bot],[26,bot+1]]);
 if(o>.05){fill(pb,eye,PK(kind==='drag'?'#0a2a16':'#f4f0ff'));
  const ir=M();ir.ell(42,cy+1,kind==='drag'?20:13,kind==='drag'?16:13);ir.and(eye);const ic=pal.map(c=>typeof c==='string'?PK(c):c);
  ir.each((x,y)=>{const d=Math.hypot(x-42,y-cy-1)/13,top2=y<cy-3;pb.set(x,y,top2?ic[0]:d>.8?ic[0]:((x+y)%5===0?ic[2]:ic[1]))});
  if(kind==='drag'){const pp=M();pp.ell(42,cy+1,2.2,12);pp.and(eye);fill(pb,pp,PK('#020804'));ir.each((x,y)=>{if((x*3+y)%7===0)pb.set(x,y,PK('#9affc8'))})}
  else{const pp=M();pp.ell(42,cy+1,5.5,5.5);pp.and(eye);fill(pb,pp,PK('#120608'));const hl=M();hl.ell(36,cy-4,3.2,2.6);hl.ell(48,cy+5,1.6,1.4);hl.and(eye);fill(pb,hl,PK('#ffffff'))}
  eye.each((x,y)=>{if(!eye.has(x,y-1)||!eye.has(x,y-2)||!eye.has(x,y-3)){const c=pb.get(x,y);pb.set(x,y,dk(c,.6))}})}
 const lid=M();if(kind==='drag'){eye.each((x,y)=>{if(!eye.has(x,y-1)){pb.set(x,y-1,GOLD[3]);pb.set(x,y-2,GOLD[2])}})}
 else{for(let x=4;x<80;x++){const t=(x-6)/72,yy=Math.round(lerp(cy+2,cy-2,t)-Math.sin(t*Math.PI)*(12*o+2)-1);for(let k=0;k<3;k++)pb.set(x,yy-k,PK(k?'#1a0c16':'#2a1420'));if(x%5===0&&x>10&&x<74)pb.set(x+1,yy-3,PK('#1a0c16'))}
  for(let x=20;x<66;x++){const t=(x-20)/46,yy=Math.round(cy+2+Math.sin(t*Math.PI)*(9*o+1)+1);pb.set(x,yy,mixc(sk[2],PK('#1a0c16'),.4))}
  for(let x=14;x<70;x++){const yy=Math.round(3+Math.sin((x-14)/56*Math.PI)*-3+6);for(let k=0;k<3;k++)pb.set(x,yy+k,PK(kind==='vio'?'#a9b3cb':'#c8cfe0'))}}
 return CU[key]=pb.canvas()}
/* mão: tipo 'hold' (segurando o celular), 'reach' (aberta), 'grip' (agarrando pulso), 'touch' (pontas dos dedos) */
function handCU(kind,R,veins){const key='h'+kind+(R===SKN?'n':R===SKIN?'s':'o')+(veins?'v':'');if(CU[key])return CU[key];const w=70,h=70,pb=new PB(w,h),M=()=>new MK(w,h);
 const m=M();if(kind==='hold'){m.ell(35,52,20,14);m.cap(14,40,10,22,4.6,3.6);for(let i=0;i<3;i++)m.cap(56,38+i*7,64,30+i*7,3.6,3.2);m.cap(30,64,40,70,14,14)}
 else if(kind==='reach'){m.ell(30,40,15,17);for(let i=0;i<4;i++)m.cap(40,26+i*8,62,16+i*9,3.6,3);m.cap(24,26,32,10,4,3.4);m.cap(14,52,0,70,10,12)}
 else if(kind==='grip'){m.ell(34,36,16,14);for(let i=0;i<4;i++)m.ell(24+i*8,26,4.6,5.6);m.cap(18,44,8,52,4.4,3.6);m.cap(48,42,64,60,10,11)}
 else{m.ell(22,44,13,14);for(let i=0;i<4;i++)m.cap(28,34+i*6,52+i*1.5,22+i*6,3.2,2.6);m.cap(14,34,22,22,3.6,3);m.cap(10,54,0,70,9,10)}
 paint(pb,m,R,{deep:true});if(kind==='grip')for(let i=0;i<3;i++)lineP(pb,28+i*8,22,28+i*8,30,R[2]);
 if(veins){const c=PK('#f4c4ff');m.each((x,y)=>{if(((x*5+y*3)%23===0||(x+y*2)%29===0)&&m.has(x+1,y)&&m.has(x,y+1))pb.set(x,y,c)})}
 outline(pb);return CU[key]=pb.canvas()}
function grabCU(){if(CU.grab)return CU.grab;const w=150,h=90,pb=new PB(w,h),M=()=>new MK(w,h),HS=RMP('#fff1e2','#fcd6b4','#e2a27e','#aa6846'),NAV=RMP('#56669c','#323e6c','#20284c','#121831');
 const sl=M();sl.cap(152,30,86,36,10,9);paint(pb,sl,dkR(NAV,.9),{deep:true});const cf=M();cf.cap(88,36,84,36,9,9);paint(pb,cf,UNI.shirt);
 const ar=M();ar.cap(84,36,58,38,6,5.4);ar.ell(48,39,9,8);ar.cap(43,34,30,26,2.6,2.2);ar.cap(42,38,28,36,2.6,2.2);ar.cap(43,42,30,47,2.5,2.1);ar.cap(46,45,38,54,2.4,2);ar.cap(52,33,47,25,2.8,2.4);paint(pb,ar,HS,{deep:true});
 const s2=M();s2.cap(22,100,58,60,11,10);paint(pb,s2,NAV,{deep:true,cast:SEP});const pl=M();pl.ell(68,50,10,8);paint(pb,pl,SKIN,{cast:SEP});
 const fg=M();for(let i=0;i<4;i++)fg.cap(58+i*5,46,62+i*5,28,2.6,2.4);fg.cap(56,52,74,50,2.8,2.5);paint(pb,fg,SKIN,{deep:true,cast:SEP});for(let i=0;i<4;i++)pb.set(62+i*5,30,SKIN[2]);
 for(const[x,y]of[[64,40],[69,41],[74,40]])pb.set(x,y,PK('#e86a6a'));outline(pb);return CU.grab=pb.canvas()}
function phoneCU(){if(CU.phone)return CU.phone;const pb=new PB(62,104),m=new MK(62,104);m.rect(2,2,58,100);paint(pb,m,RMP('#4a4a56','#2a2a34','#18181e','#0a0a0e'),{deep:true});const s=new MK(62,104);s.rect(6,10,50,82);fill(pb,s,PK('#05060a'));pb.set(31,6,PK('#3a3a44'));pb.set(30,6,PK('#3a3a44'));lineP(pb,24,97,38,97,PK('#3a3a44'));outline(pb);return CU.phone=pb.canvas()}
function armsCU(t){const key='arms';if(!CU[key]){const w=170,h=110,pb=new PB(w,h),M=()=>new MK(w,h);
  for(const s of[-1,1]){const bx=s<0?-10:180,m=M();m.cap(bx,h+10,85+s*22,52,15,11);m.ell(85+s*22,44,13,12);for(let i=0;i<4;i++)m.cap(85+s*22+s*-4+(i-1.5)*6,40,85+s*24+(i-1.5)*8,18+Math.abs(i-1.5)*3,3.4,2.6);m.cap(85+s*22+s*-10,48,85+s*8,36,3.8,3);paint(pb,m,SKN,{deep:true});
   const c=PK('#f6d0ff');m.each((x,y)=>{if((x*7+y*11)%31===0||(Math.abs(Math.sin(x*.21)*6+y*.6-(x*.4))%9<.6&&(x+y)%2))pb.set(x,y,c)})}
  outline(pb);CU[key]=pb.canvas()}return CU[key]}

/* =====================================================================
   PAINÉIS (cada um retorna uma função de desenho)
   ===================================================================== */
const PN={
 nightmare:(t,w,h)=>{grad(w,h,'#000','#0a0612');const b=bust('hakkai','pain','',w/2,h/2+8);ctx.globalAlpha=.82;ctx.fillStyle='#000';ctx.fillRect(0,0,w,h);ctx.globalAlpha=1;const cx=w/2,cy=h/2+30,f=(Math.sin(t*.5)+1)/2;ctx.globalCompositeOperation='lighter';glow(cx,cy,30+f*16,'#ffffff',.9);glow(cx,cy,70,'#c8d8ff',.35);ctx.globalCompositeOperation='source-over';ctx.strokeStyle='#ffffff';ctx.lineWidth=1;for(let i=0;i<9;i++){const a=i*.7+t*.02;let x=cx,y=cy;ctx.beginPath();ctx.moveTo(x,y);for(let k=0;k<5;k++){x+=Math.cos(a+((i*k)%3-1)*.5)*7;y+=Math.sin(a+((i+k)%3-1)*.5)*7;ctx.lineTo(x,y)}ctx.globalAlpha=.5+f*.5;ctx.stroke()}ctx.globalAlpha=1;vign(w,h,.8)},
 eyeOpen:(t,w,h)=>{grad(w,h,'#1a1a2a','#0a0a14');const o=ease((t-14)/10)*(t>40?1:1);const e=eyeCU('hakkai',t<14?0:o);ctx.drawImage(e,Math.round(w/2-42+(t>14&&t<26?rnd(-1,1):0)),Math.round(h/2-20));sweat(w/2+34,h/2-22,t);vign(w,h,.7)},
 panting:(t,w,h)=>{grad(w,h,'#2a3456','#10142a');const by=h/2+6+Math.sin(t*.25)*1.5;bust('hakkai','pain','',w/2,by);sweat(w/2+12,by-18,t);sweat(w/2-20,by-12,t+7);if(t%30<14){ctx.globalAlpha=.4*(1-(t%30)/14);ctx.fillStyle='#e8f0ff';ctx.fillRect(w/2-2+(t%30)*.6,by+14,3+(t%30)*.4,2);ctx.globalAlpha=1}vign(w,h,.55)},
 phone:STAGE.phone,
 riftOpen:(t,w,h)=>{grad(w,h,'#14121a','#2a1c1c');ctx.globalAlpha=.5;ctx.fillStyle=ctx.createPattern(TX.brick,'repeat');ctx.fillRect(0,0,w,h*.6);ctx.globalAlpha=1;const o=ease(t/40),cx=w/2,cy=h*.48;glow(cx,h*.85,70*o,'#ff7a1a',.6);ctx.fillStyle='#ff9f1a';ctx.globalAlpha=.6*o;ctx.beginPath();ctx.ellipse(cx,h*.86,50*o,8*o,0,0,7);ctx.fill();ctx.globalAlpha=1;rift(cx,cy,h*.8,o,'#ff6a3a','#ff2a1a',true,2);
  if(t>50){const k=ease((t-50)/40);for(const[id,dx]of[['lucios',-9],['jinichi',11]]){const s=silhouette(charFrame(id,'d','walk',(t>>3)&3,''),'#08040a');ctx.drawImage(s,Math.round(cx+dx-s.width/2),Math.round(cy+18-FY+30*k*0))}glow(cx,cy+6,24,'#ff9a5a',.25)}for(let i=0;i<8;i++){ctx.fillStyle='#ffd27a';ctx.fillRect(Math.round(cx+rnd(-20,20)*o),Math.round(cy+rnd(-30,40)),1,1)}vign(w,h,.6)},
 sense:(t,w,h)=>{grad(w,h,'#101428','#1c1030');const op=t>60;bust('lucios',op?'cold':'closed','',w*.38,h/2+6);
  for(let i=0;i<4;i++){const r=((t*1.2+i*28)%110);ctx.strokeStyle='#b45cff';ctx.globalAlpha=Math.max(0,.7-r/110);ctx.lineWidth=1;ctx.beginPath();ctx.arc(w+20,h/2,r+20,Math.PI*.6,Math.PI*1.4);ctx.stroke()}ctx.globalAlpha=1;
  if(op&&t<80){ctx.globalCompositeOperation='lighter';glow(w*.38+6,h/2+1,8,'#9fd8ff',.9-(t-60)/20);ctx.globalCompositeOperation='source-over'}if(t%50===0)sfx.heart();vign(w,h,.6)},
 face:(id,ex,v,bg,o={})=>(t,w,h)=>{grad(w,h,bg[0],bg[1]);if(o.speed)speed(w,h,w/2,h/2,o.speed,36,t);if(o.burst){ctx.fillStyle=o.burst;for(let i=0;i<12;i++){const a=i/12*6.28+t*.01;ctx.globalAlpha=.25;ctx.beginPath();ctx.moveTo(w/2,h/2);ctx.lineTo(w/2+Math.cos(a)*w,h/2+Math.sin(a)*w);ctx.lineTo(w/2+Math.cos(a+.2)*w,h/2+Math.sin(a+.2)*w);ctx.fill()}ctx.globalAlpha=1}
  const sh=o.shake?rnd(-o.shake,o.shake):0,ty=o.rise?Math.round((1-ease(t/14))*20):0;bust(id,ex,v,w/2+sh+(o.dx||0),h/2+6+ty+(o.bob?Math.sin(t*.1):0));
  if(o.sparkle)for(let i=0;i<6;i++){const a=t*.03+i,x=w/2+Math.cos(a)*30,y=h/2+Math.sin(a*1.3)*20;ctx.fillStyle='#fff6d8';ctx.globalAlpha=(Math.sin(t*.2+i)+1)/2;ctx.fillRect(Math.round(x),Math.round(y),1,1);ctx.fillRect(Math.round(x)-1,Math.round(y),3,0);ctx.globalAlpha=1}
  if(o.glow){ctx.globalCompositeOperation='lighter';glow(w/2,h/2,50,o.glow,.3);ctx.globalCompositeOperation='source-over'}if(o.sweat)sweat(w/2+14,h/2-12,t);if(o.tint){ctx.fillStyle=o.tint;ctx.fillRect(0,0,w,h)}vign(w,h,.55)},
 kuro:(t,w,h)=>{grad(w,h,'#ffe27a','#ff9a3a');ctx.fillStyle='#fff6c8';for(let i=0;i<16;i++){const a=i/16*6.28;ctx.globalAlpha=.5;ctx.beginPath();ctx.moveTo(w/2,h/2);ctx.lineTo(w/2+Math.cos(a)*w,h/2+Math.sin(a)*w);ctx.lineTo(w/2+Math.cos(a+.12)*w,h/2+Math.sin(a+.12)*w);ctx.fill()}ctx.globalAlpha=1;const k=ease(t/8);bust('kuro','grin','',w/2+18-18*k,h/2+6-(1-k)*30);bust('hakkai','shock','',w/2-26,h/2+14);text('!!',w/2+40,h/2-30,'#ff4a3a',2,'c')},
 skyCrack:(p)=>(t,w,h)=>{grad(w,h,'#6a6452','#a8a28c');ctx.fillStyle='rgba(60,54,40,.35)';for(let i=0;i<6;i++){const x=((i*53+t*.2)%(w+60))-30;ctx.beginPath();ctx.ellipse(x,h*.3+(i%3)*10,40,10,0,0,7);ctx.fill()}const o=p.o();rift(w/2,h*.38,w*1.1*o,o,'#ffd23a','#f2c230',false,7);ctx.globalCompositeOperation='lighter';glow(w/2,h*.38,w*.6*o,'#ffd23a',.3);ctx.globalCompositeOperation='source-over';
  ctx.fillStyle='#3a3630';for(let i=0;i<5;i++)ctx.fillRect(Math.round(i*w/5+4),Math.round(h*.78),Math.round(w/5-8),Math.round(h*.3));for(let i=0;i<5;i++)for(let k=0;k<3;k++){ctx.fillStyle='#e8c070';ctx.globalAlpha=.5;ctx.fillRect(Math.round(i*w/5+8+k*8),Math.round(h*.82),3,3)}ctx.globalAlpha=1},
 dragonEye:STAGE.eye,
 dive:STAGE.entrance,
 breath:STAGE.fire,
 grab:(t,w,h)=>{grad(w,h,'#2a2430','#14101a');hlines(w,h,'#8a8494',t,3);const k=ease(t/12),g=grabCU();ctx.drawImage(g,Math.round(w/2-g.width/2+(1-k)*-30+(t<16?rnd(-1,1):0)),Math.round(h/2-g.height/2));ctx.globalCompositeOperation='lighter';glow(w/2,h/2,34,'#ff7a1a',.22);ctx.globalCompositeOperation='source-over';vign(w,h,.6)},
 paw:(t,w,h)=>{grad(w,h,'#1c2030','#2a2a34');const k=ease(t/24),c=DRG.claw[2.1],hit=t>22,top=Math.round(CBG?w2c(0,262)[1]:h*.58);
  if(CBG){ctx.globalAlpha=hit?.9:.55;ctx.fillStyle='#bff4ff';ctx.fillRect(0,top-1,w,2);ctx.globalAlpha=1}else{ctx.strokeStyle='#7fe0ff';ctx.lineWidth=1;for(let row=0;row*6<h-top+6;row++)for(let col=-1;col*10<w+10;col++){const x=col*10+(row%2)*5,y=top+row*6,a=hit?.15:.35+.15*Math.sin(t*.2+col+row);ctx.globalAlpha=a;ctx.beginPath();for(let i=0;i<6;i++){const an=i/6*6.283+Math.PI/6;ctx.lineTo(x+Math.cos(an)*4,y+Math.sin(an)*3.4)}ctx.closePath();ctx.stroke()}ctx.globalAlpha=1;ctx.fillStyle=hit?'#ffffff':'#dffaff';ctx.fillRect(0,top-3,w,1)}
  ctx.drawImage(c,Math.round(w/2-c.width/2),Math.round(-c.height+(top+4)*k));
  if(hit){ctx.strokeStyle='#ffffff';for(let i=0;i<10;i++){let x=w/2,y=top;ctx.beginPath();ctx.moveTo(x,y);for(let s=0;s<4;s++){x+=Math.cos(i*.63)*9+rnd(-3,3);y+=Math.abs(Math.sin(i*.63))*5+rnd(0,3);ctx.lineTo(x,y)}ctx.stroke()}for(let i=0;i<24;i++){ctx.fillStyle=pick(['#bff4ff','#ffffff']);ctx.fillRect(Math.round(w/2+rnd(-70,70)),Math.round(top+rnd(-20,30)),2,1)}}
  ctx.globalCompositeOperation='lighter';glow(w/2,top,60,'#7fe0ff',hit?.6:.25);ctx.globalCompositeOperation='source-over';vign(w,h,.5)},
 shield:(t,w,h)=>{grad(w,h,'#2a2630','#16121c');const hr=charFrame('haru','s','idle',0,'f'),hk=charFrame('hakkai','s','hurt',0,'d');const cx=Math.round(w/2),cy=Math.round(h*.5);ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(cx,cy+6,26,7,0,0,7);ctx.fill();
  if(!CBG)for(const[img,dy,dx]of[[hr,4,0],[hk,-3,3]]){ctx.save();ctx.translate(cx+dx,cy+dy);ctx.rotate(-Math.PI/2);ctx.drawImage(img,-img.width/2,-FY+10);ctx.restore()}
  for(let i=0;i<7;i++){const y=((t*3.2+i*37)%(h+50))-40,x=(i*53+13)%w;ctx.drawImage(PROP.chunk[i%6],Math.round(x),Math.round(y))}for(let i=0;i<20;i++){ctx.fillStyle='#8a8494';ctx.globalAlpha=.6;ctx.fillRect(Math.round((i*37+t)%w),Math.round((i*23+t*2)%h),1,1)}ctx.globalAlpha=CBG?.12:.25;ctx.fillStyle='#8a8494';ctx.fillRect(0,0,w,h);ctx.globalAlpha=1;vign(w,h,.7)},
 focus:(t,w,h)=>{grad(w,h,'#3a1c0a','#1a0c06');if(CBG){const[hx,hy]=w2c(D.hx,D.hy);ctx.globalCompositeOperation='lighter';for(const d of[-1,1])glow(hx+d*14,hy+1,14+Math.sin(t*.2)*3,'#22ff88',.9);ctx.globalCompositeOperation='source-over';vign(w,h,.75);return}const s=1+ease(t/60)*.25;ctx.save();ctx.translate(w/2,h*.45);ctx.scale(s,s);const hd=DRG.heads[1];ctx.drawImage(hd,-hd.width/2,-hd.height/2);ctx.restore();ctx.globalCompositeOperation='lighter';for(const d of[-1,1])glow(w/2+d*14*s,h*.45-6,14,'#22ff88',.8);ctx.globalCompositeOperation='source-over';const c=DRG.claw[1.6];ctx.drawImage(c,Math.round(w*.72),Math.round(h*.06-Math.sin(t*.05)*3));vign(w,h,.7)},
 awaken:(t,w,h)=>{const k=clamp((t-10)/30,0,1);grad(w,h,'#0a0412','#1a0a2a');const e=eyeCU(k>.5?'vio':'hakkai',1);if(CBG){const bh=Math.round(Math.min(1,t/8)*28);ctx.fillStyle='rgba(6,2,12,.82)';ctx.fillRect(0,Math.round(h/2-bh),w,bh*2);ctx.fillStyle='#b45cff';ctx.globalAlpha=.6;ctx.fillRect(0,Math.round(h/2-bh),w,1);ctx.fillRect(0,Math.round(h/2+bh)-1,w,1);ctx.globalAlpha=1}ctx.drawImage(e,Math.round(w/2-42+rnd(-k,k)),Math.round(h/2-20));ctx.globalCompositeOperation='lighter';glow(w/2,h/2+1,20+30*k,'#b45cff',k*.9);ctx.globalCompositeOperation='source-over';ctx.strokeStyle='#e8b4ff';ctx.lineWidth=1;for(let i=0;i<6;i++){if(Math.random()>k)continue;let x=w/2+rnd(-60,60),y=rnd(0,h);ctx.beginPath();ctx.moveTo(x,y);for(let s=0;s<4;s++){x+=rnd(-8,8);y+=rnd(-8,8);ctx.lineTo(x,y)}ctx.stroke()}if(t>44){ctx.fillStyle='#ffffff';ctx.globalAlpha=Math.min(1,(t-44)/6);ctx.fillRect(0,0,w,h);ctx.globalAlpha=1}},
 erase:(t,w,h)=>{grad(w,h,'#2a0a3a','#0a0414');const c=DRG.claw[2.1],k=clamp(t/50,0,1);let cx=w/2,cy=h*.12;if(CBG&&D.arm){const[ax,ay]=w2c(D.arm.tx,D.arm.ty-D.arm.lift);cx=ax;cy=ay-c.height*.45}ctx.save();ctx.beginPath();ctx.rect(0,Math.round(cy+(1-k)*0+k*c.height*1.1),w,h);ctx.clip();ctx.drawImage(c,Math.round(cx-c.width/2),Math.round(cy));ctx.restore();for(let i=0;i<30;i++){ctx.fillStyle=pick(['#d690ff','#ffffff','#7d22c0']);ctx.fillRect(Math.round(w/2+rnd(-40,40)),Math.round(h*.1+k*h*.8+rnd(-8,6)-((i*7+t*2)%30)),2,2)}ctx.globalCompositeOperation='lighter';glow(w/2,h,90,'#b45cff',.8);ctx.globalCompositeOperation='source-over';speed(w,h,w/2,h,'#f0d0ff',30,t,.1)},
 repel:(t,w,h)=>{grad(w,h,'#3a2a1a','#6a5a3a');if(CBG){ctx.globalCompositeOperation='lighter';glow(w/2,h,90,'#b45cff',.45);ctx.globalCompositeOperation='source-over';if(t>=50&&t<56){ctx.fillStyle='#fff6c8';ctx.fillRect(0,0,w,h)}vign(w,h,.5);return}const o=t<50?1:Math.max(0,1-(t-50)/10);rift(w/2,h*.2,w*1.1,o,'#ffd23a','#f2c230',false,7);const k=ease(t/45),s=.55-k*.5;if(s>.05){ctx.save();ctx.translate(Math.round(w/2),Math.round(h*.75-k*h*.55));ctx.scale(s,s);ctx.rotate(k*.6);drawDragon({x:0,y:0,hx:0,hy:46,mouth:0,wing:t*.5,gone:true});ctx.restore()}ctx.globalCompositeOperation='lighter';glow(w/2,h,80,'#b45cff',.5*(1-k*.6));ctx.globalCompositeOperation='source-over';if(t>=50&&t<56){ctx.fillStyle='#fff6c8';ctx.fillRect(0,0,w,h)}},
 stand:(t,w,h)=>{grad(w,h,'#1a1424','#2a1a3a');if(CBG){const[px,py]=w2c(P.x,P.y);ctx.globalCompositeOperation='lighter';glow(px-2,py-25,4,'#e8c4ff',1);glow(px+2,py-25,4,'#e8c4ff',1);glow(px+3,py-44,12,'#b45cff',.7);glow(px,py,40,'#7d22c0',.4);ctx.globalCompositeOperation='source-over';for(let i=0;i<24;i++){ctx.fillStyle='#6c6873';ctx.fillRect(Math.round((i*37+t*.2)%w),Math.round(h-((i*53+t*.4)%h)),1,1)}vign(w,h,.6);return}for(let i=0;i<24;i++){ctx.fillStyle='#6c6873';ctx.fillRect(Math.round((i*37+t*.2)%w),Math.round(h-((i*53+t*.4)%h)),1,1)}
  ctx.fillStyle='#120c1a';ctx.beginPath();ctx.ellipse(w/2,h*.86,w*.5,12,0,0,7);ctx.fill();const fr=charFrame('hakkai','d','fist',0,'vnd'),rim=silhouette(fr,'#b45cff'),sil=silhouette(fr,'#0a0610'),x=Math.round(w/2-fr.width/2),y=Math.round(h*.84-FY);
  ctx.globalAlpha=.8;for(const[dx,dy]of[[-1,0],[1,0],[0,-1]])ctx.drawImage(rim,x+dx,y+dy);ctx.globalAlpha=1;ctx.drawImage(sil,x,y);
  ctx.globalCompositeOperation='lighter';glow(w/2-2,y+20,4,'#e8c4ff',1);glow(w/2+2,y+20,4,'#e8c4ff',1);glow(w/2+3,y+2,12,'#b45cff',.7);glow(w/2,h*.84,40,'#7d22c0',.4);ctx.globalCompositeOperation='source-over';if(t%3===0)part({x:0,y:0,vx:0,vy:0,l:1,L:1,c:'#000',s:0});vign(w,h,.6)},
 arms:(t,w,h)=>{grad(w,h,'#1a0a24','#0a0410');const a=armsCU(t);ctx.drawImage(a,Math.round(w/2-a.width/2+rnd(-.6,.6)),Math.round(h-a.height+4+Math.sin(t*.3)));const p=(Math.sin(t*.15)+1)/2;ctx.globalCompositeOperation='lighter';glow(w/2-22,h-50,30,'#b45cff',.25+p*.3);glow(w/2+22,h-50,30,'#b45cff',.25+p*.3);ctx.globalCompositeOperation='source-over';if(t%40===0)sfx.heart();vign(w,h,.6,'40,0,60')},
 farewell:(st)=>(t,w,h)=>{grad(w,h,'#2a2238','#14101c');ctx.globalAlpha=.1;ctx.fillStyle=(G.t>>4)%2?'#ff2a2a':'#2a6aff';ctx.fillRect(0,0,w,h);ctx.globalAlpha=1;
  const hx=w/2+26-(st.leave?ease(st.lt()/30)*60:0);bust('haru',st.stage>=2?'cry':'fear','',w/2-24+(st.stage<2?rnd(-.5,.5):0),h/2+8);bust('hakkai','sadsmile','nd',hx,h/2+8);
  const k=st.stage>=1?st.k():0;if(!st.leave){const hn=handCU('touch',SKN,true);ctx.save();ctx.translate(Math.round(hx-14-k*22+rnd(-.6,.6)),Math.round(h/2+30-k*10));ctx.scale(-.7,.7);ctx.drawImage(hn,-35,-35);ctx.restore();if(st.stage>=2){const hh=handCU('touch',RMP('#fff1e2','#fcd6b4','#e2a27e','#aa6846'));ctx.save();ctx.translate(Math.round(hx-30),Math.round(h/2+24));ctx.scale(.55,.55);ctx.drawImage(hh,-35,-35);ctx.restore()}}
  for(let i=0;i<3;i++){const y=h/2+((t*.5+i*14)%30);ctx.fillStyle='#bfeaff';ctx.fillRect(Math.round(w/2-28+i),Math.round(y),1,2)}vign(w,h,.6)},
 leave:(t,w,h)=>{grad(w,h,'#1a1424','#0a0812');const o=t<120?ease(t/20):Math.max(0,1-(t-120)/8);rift(w*.7,h*.5,h*.8,o,'#3a1450','#7d22c0',true,5);const k=clamp(t/110,0,1),s=silhouette(charFrame('hakkai','s','walk',(t>>3)&3,''),'#06040a');if(k<.95){ctx.drawImage(s,Math.round(w*.25+k*(w*.45)-s.width/2),Math.round(h*.68-FY))}const hs=silhouette(charFrame('haru','s','reach',0,''),'#06040a');ctx.save();ctx.translate(Math.round(w*.18),0);ctx.drawImage(hs,-hs.width/2,Math.round(h*.7-FY));ctx.restore();vign(w,h,.7)},
};
const sin3=t=>Math.sin(t*.7)*3;
function grad2(w,h){ctx.globalAlpha=.6;grad(w,h,'#2a2238','#14101c');ctx.globalAlpha=1}
