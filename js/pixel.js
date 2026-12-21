/* =====================================================================
   pixel.js — motor de pixel art procedural
   Máscaras → sombreamento cel (luz de cima-esquerda, pontilhado GBA)
   → contorno seletivo. Também: fonte bitmap 5px com acentos.
   ===================================================================== */
const hex3=s=>{const n=parseInt(s.slice(1),16);return[n>>16&255,n>>8&255,n&255]};
const pk=(r,g,b,a=255)=>((a<<24)|(b<<16)|(g<<8)|r)>>>0;
const PK=s=>{const c=hex3(s);return pk(c[0],c[1],c[2])};
const unpk=c=>[c&255,(c>>>8)&255,(c>>>16)&255,c>>>24];
function dk(c,f){const u=unpk(c);return pk(Math.min(255,u[0]*f)|0,Math.min(255,u[1]*f)|0,Math.min(255,u[2]*f)|0,u[3])}
function mixc(a,b,t){const u=unpk(a),v=unpk(b);return pk(u[0]+(v[0]-u[0])*t|0,u[1]+(v[1]-u[1])*t|0,u[2]+(v[2]-u[2])*t|0,255)}
const css=c=>{const u=unpk(c);return`rgb(${u[0]},${u[1]},${u[2]})`};
const RMP=(a,b,c,d)=>[PK(a),PK(b),PK(c),PK(d)];
const dkR=(R,f=.76)=>R.map(c=>dk(c,f));
const tintR=(R,col,t)=>R.map(c=>mixc(c,PK(col),t));
const OUTC=PK('#120a1c');
const SEP=[[1,0,.6],[-1,0,.6],[0,1,.6],[0,-1,.6]];

class PB{constructor(w,h){this.w=w;this.h=h;this.d=new Uint32Array(w*h)}
 get(x,y){x|=0;y|=0;return x<0||y<0||x>=this.w||y>=this.h?0:this.d[y*this.w+x]}
 set(x,y,c){x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<this.w&&y<this.h)this.d[y*this.w+x]=c}
 canvas(){const c=document.createElement('canvas');c.width=this.w;c.height=this.h;const g=c.getContext('2d'),im=g.createImageData(this.w,this.h);new Uint32Array(im.data.buffer).set(this.d);g.putImageData(im,0,0);return c}}

class MK{constructor(w,h){this.w=w;this.h=h;this.d=new Uint8Array(w*h)}
 has(x,y){return x>=0&&y>=0&&x<this.w&&y<this.h&&this.d[y*this.w+x]===1}
 put(x,y){if(x>=0&&y>=0&&x<this.w&&y<this.h)this.d[y*this.w+x]=1}
 del(x,y){if(x>=0&&y>=0&&x<this.w&&y<this.h)this.d[y*this.w+x]=0}
 ell(cx,cy,rx,ry){rx=Math.max(.5,rx);ry=Math.max(.5,ry);for(let y=Math.floor(cy-ry);y<=Math.ceil(cy+ry);y++)for(let x=Math.floor(cx-rx);x<=Math.ceil(cx+rx);x++){const dx=(x+.5-cx)/rx,dy=(y+.5-cy)/ry;if(dx*dx+dy*dy<=1)this.put(x,y)}return this}
 rect(x,y,w,h){for(let j=Math.round(y);j<Math.round(y+h);j++)for(let i=Math.round(x);i<Math.round(x+w);i++)this.put(i,j);return this}
 poly(p){let a=1e9,b=-1e9;for(const q of p){a=Math.min(a,q[1]);b=Math.max(b,q[1])}
  for(let y=Math.floor(a);y<=Math.ceil(b);y++){const yc=y+.5,xs=[];for(let i=0;i<p.length;i++){const u=p[i],v=p[(i+1)%p.length];if((u[1]<=yc&&v[1]>yc)||(v[1]<=yc&&u[1]>yc))xs.push(u[0]+(yc-u[1])/(v[1]-u[1])*(v[0]-u[0]))}xs.sort((m,n)=>m-n);for(let k=0;k+1<xs.length;k+=2)for(let x=Math.round(xs[k]);x<Math.round(xs[k+1]);x++)this.put(x,y)}return this}
 cap(x1,y1,x2,y2,r1,r2){if(r2==null)r2=r1;const R=Math.max(r1,r2)+1,dx=x2-x1,dy=y2-y1,L=dx*dx+dy*dy||1;
  for(let y=Math.floor(Math.min(y1,y2)-R);y<=Math.ceil(Math.max(y1,y2)+R);y++)for(let x=Math.floor(Math.min(x1,x2)-R);x<=Math.ceil(Math.max(x1,x2)+R);x++){const px=x+.5,py=y+.5;let t=((px-x1)*dx+(py-y1)*dy)/L;t=t<0?0:t>1?1:t;const r=r1+(r2-r1)*t,ex=x1+dx*t-px,ey=y1+dy*t-py;if(ex*ex+ey*ey<=r*r)this.put(x,y)}return this}
 chain(pts,r1,r2){for(let i=0;i<pts.length-1;i++){const t1=i/(pts.length-1),t2=(i+1)/(pts.length-1);this.cap(pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],r1+(r2-r1)*t1,r1+(r2-r1)*t2)}return this}
 cut(fn){for(let y=0;y<this.h;y++)for(let x=0;x<this.w;x++)if(this.d[y*this.w+x]&&fn(x+.5,y+.5))this.d[y*this.w+x]=0;return this}
 and(m){for(let i=0;i<this.d.length;i++)this.d[i]&=m.d[i];return this}
 sub(m){for(let i=0;i<this.d.length;i++)if(m.d[i])this.d[i]=0;return this}
 or(m){for(let i=0;i<this.d.length;i++)this.d[i]|=m.d[i];return this}
 each(fn){for(let y=0;y<this.h;y++)for(let x=0;x<this.w;x++)if(this.d[y*this.w+x])fn(x,y)}}

/* sombreamento cel: borda inferior-direita = sombra, superior-esquerda = luz,
   faixa pontilhada entre luz e sombra (estilo GBA) */
function paint(pb,m,R,o={}){const M=(x,y)=>m.has(x,y);
 if(o.cast)m.each((x,y)=>{for(const c of o.cast){const nx=x+c[0],ny=y+c[1];if(!M(nx,ny)){const e=pb.get(nx,ny);if(e>>>24)pb.set(nx,ny,dk(e,c[2]||.74))}}});
 m.each((x,y)=>{let s=1;const r=M(x+1,y),d=M(x,y+1);
  if(o.flat)s=1;else if(!r&&!d)s=3;else if(!r||!d)s=2;else if(o.dither!==false&&(!M(x+2,y+1)||!M(x+1,y+2))&&((x+y)&1))s=2;else if(o.deep&&(!M(x+3,y+2)||!M(x+2,y+3))&&!((x+y)&1))s=2;else if(!o.nohi&&(!M(x,y-1)||!M(x-1,y)))s=0;
  let c=R[s];if(o.tex){const t=o.tex(x,y,s);if(t!=null)c=t}pb.set(x,y,c)});return pb}
function fill(pb,m,c){m.each((x,y)=>pb.set(x,y,c));return pb}
function outline(pb,f=.3){const w=pb.w,h=pb.h,s=pb.d.slice();for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(s[i]>>>24)continue;let n=0;if(x>0&&s[i-1]>>>24)n=s[i-1];else if(x<w-1&&s[i+1]>>>24)n=s[i+1];else if(y>0&&s[i-w]>>>24)n=s[i-w];else if(y<h-1&&s[i+w]>>>24)n=s[i+w];if(n)pb.d[i]=mixc(dk(n,f),OUTC,.55)}return pb}
function lineP(pb,x1,y1,x2,y2,c,step=1){const n=Math.max(1,Math.ceil(Math.hypot(x2-x1,y2-y1)/step));for(let i=0;i<=n;i++)pb.set(x1+(x2-x1)*i/n,y1+(y2-y1)*i/n,c)}

/* ---------- fonte bitmap 5px (maiúsculas + acentos PT) ---------- */
const FONT_SRC={A:'010/101/111/101/101',B:'110/101/110/101/110',C:'011/100/100/100/011',D:'110/101/101/101/110',E:'111/100/110/100/111',F:'111/100/110/100/100',G:'011/100/101/101/011',H:'101/101/111/101/101',I:'111/010/010/010/111',J:'001/001/001/101/010',K:'101/101/110/101/101',L:'100/100/100/100/111',M:'10001/11011/10101/10001/10001',N:'1001/1101/1011/1001/1001',O:'010/101/101/101/010',P:'110/101/110/100/100',Q:'010/101/101/110/011',R:'110/101/110/101/101',S:'011/100/010/001/110',T:'111/010/010/010/010',U:'101/101/101/101/111',V:'101/101/101/101/010',W:'10001/10001/10101/11011/10001',X:'101/101/010/101/101',Y:'101/101/010/010/010',Z:'111/001/010/100/111',
'0':'111/101/101/101/111','1':'010/110/010/010/111','2':'111/001/111/100/111','3':'111/001/011/001/111','4':'101/101/111/001/001','5':'111/100/111/001/111','6':'111/100/111/101/111','7':'111/001/010/010/010','8':'111/101/111/101/111','9':'111/101/111/001/111',
'!':'1/1/1/0/1','.':'0/0/0/0/1',',':'0/0/0/1/1',':':'0/1/0/1/0',';':'0/1/0/1/1','?':'111/001/010/000/010','-':'000/000/111/000/000','—':'0000/0000/1111/0000/0000',"'":'1/1/0/0/0','"':'101/101/000/000/000','×':'000/101/010/101/000','+':'000/010/111/010/000','/':'001/001/010/100/100','(':'01/10/10/10/01',')':'10/01/01/01/10','▸':'100/110/111/110/100','◂':'001/011/111/011/001','%':'101/001/010/100/101',' ':'00/00/00/00/00','·':'0/0/1/0/0','#':'01010/11111/01010/11111/01010','▮':'11/11/11/11/11','▯':'11/11/11/11/11','…':'00000/00000/00000/00000/10101'};
const GL={};for(const k in FONT_SRC){const r=FONT_SRC[k].split('/');GL[k]={w:r[0].length,r}}
const MARK={a:[[2,-2],[1,-1]],g:[[0,-2],[1,-1]],c:[[0,-1],[1,-2],[2,-1]],t:[[1,-2],[2,-2],[0,-1],[1,-1]],m:[[0,-2],[1,-2],[2,-2]],d:[[1,5],[0,6]]};
const ACC={'Á':'Aa','À':'Ag','Â':'Ac','Ã':'At','É':'Ea','Ê':'Ec','Í':'Ia','Ó':'Oa','Ô':'Oc','Õ':'Ot','Ú':'Ua','Ū':'Um','Ç':'Cd'};
function glyph(ch){if(GL[ch])return[GL[ch],null];const a=ACC[ch];if(a)return[GL[a[0]],MARK[a[1]]];return[GL['?'],null]}
function textW(s,sc=1){s=String(s).toUpperCase();let w=0;for(const ch of s)w+=(glyph(ch)[0].w+1)*sc;return Math.max(0,w-sc)}
function text(s,x,y,col,sc=1,al='l',sh='#0b0612'){s=String(s).toUpperCase();const w=textW(s,sc);const px=Math.round(al==='c'?x-w/2:al==='r'?x-w:x);y=Math.round(y);
 for(const pass of sh?[0,1]:[1]){let cx=px;ctx.fillStyle=pass?col:sh;const o=pass?0:Math.max(1,sc/2|0);for(const ch of s){const[g,mk]=glyph(ch);if(ch==='▯'&&pass){ctx.fillStyle='#3a3050'}for(let r=0;r<5;r++){const row=g.r[r];for(let c=0;c<row.length;c++)if(row[c]==='1')ctx.fillRect(cx+c*sc+o,y+r*sc+o,sc,sc)}if(ch==='▯'&&pass)ctx.fillStyle=col;if(mk)for(const[mx,my]of mk)ctx.fillRect(cx+mx*sc+o,y+my*sc+o,sc,sc);cx+=(g.w+1)*sc}}return w}
function textWrap(s,maxW,sc=1){const words=String(s).split(' '),lines=[];let cur='';for(const w of words){const t=cur?cur+' '+w:w;if(textW(t,sc)>maxW&&cur){lines.push(cur);cur=w}else cur=t}if(cur)lines.push(cur);return lines}

/* moldura 9-slice em pixel art (para HUD no canvas e border-image no DOM) */
function framePB(kind){const pb=new PB(24,24),gold=kind==='gold';const O=OUTC,T=PK(gold?'#f2c84a':'#e6dcff'),T2=PK(gold?'#a8741a':'#7c6cb8'),F=PK(kind==='dark'?'#0e0a18':'#1a1430'),F2=PK(kind==='dark'?'#130e20':'#211a3c');
 for(let y=0;y<24;y++)for(let x=0;x<24;x++){let c=((x+y)&1)?F:F2;const e=Math.min(x,y,23-x,23-y);if(e===0)c=O;else if(e===1)c=(x===1||y===1)&&x<22&&y<22?T:T2;else if(e===2)c=O;else if(e===3)c=dk(F,.8);pb.d[y*24+x]=c}
 for(const [x,y] of[[0,0],[23,0],[0,23],[23,23]])pb.d[y*24+x]=0;return pb}
const FRAMES={};
function frameCanvas(kind){return FRAMES[kind]||(FRAMES[kind]=framePB(kind).canvas())}
function drawFrame(x,y,w,h,kind='ui'){const f=frameCanvas(kind),s=6;x=Math.round(x);y=Math.round(y);w=Math.round(w);h=Math.round(h);
 ctx.drawImage(f,s,s,24-2*s,24-2*s,x+s,y+s,w-2*s,h-2*s);
 ctx.drawImage(f,0,0,s,s,x,y,s,s);ctx.drawImage(f,24-s,0,s,s,x+w-s,y,s,s);ctx.drawImage(f,0,24-s,s,s,x,y+h-s,s,s);ctx.drawImage(f,24-s,24-s,s,s,x+w-s,y+h-s,s,s);
 ctx.drawImage(f,s,0,24-2*s,s,x+s,y,w-2*s,s);ctx.drawImage(f,s,24-s,24-2*s,s,x+s,y+h-s,w-2*s,s);ctx.drawImage(f,0,s,s,24-2*s,x,y+s,s,h-2*s);ctx.drawImage(f,24-s,s,s,24-2*s,x+w-s,y+s,s,h-2*s)}
