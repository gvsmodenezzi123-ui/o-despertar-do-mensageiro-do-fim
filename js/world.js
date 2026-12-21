/* =====================================================================
   world.js — texturas, objetos e cenários pré-renderizados
   (cada cenário é desenhado uma vez num canvas grande; só o que se mexe
   é desenhado por quadro). PLUG: troque ENV.* por tilesets/imagens finais.
   ===================================================================== */
const ENV={};
function mkC(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.imageSmoothingEnabled=false;return[c,g]}
const Rg=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
function noiseFill(g,x,y,w,h,base,amt,seed,spk){const r=prng(seed);const b=hex3(base);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const n=(r()-.5)*amt;let c=[b[0]+n,b[1]+n,b[2]+n];if(spk&&r()<spk){const k=r()<.5?-amt*1.4:amt*1.4;c=c.map(v=>v+k)}g.fillStyle=`rgb(${c[0]|0},${c[1]|0},${c[2]|0})`;g.fillRect(x+i,y+j,1,1)}}
function pat(w,h,fn){const[c,g]=mkC(w,h);fn(g);return c}
function propC(w,h,fn){const pb=new PB(w,h),M=()=>new MK(w,h);fn(pb,M);outline(pb);return pb.canvas()}
const TX={};
function texInit(){if(TX.asph)return;
 TX.asph=pat(64,64,g=>{noiseFill(g,0,0,64,64,'#3b3d45',10,11,.04);const r=prng(5);for(let i=0;i<6;i++){g.fillStyle='rgba(150,160,180,.06)';g.fillRect(r()*64|0,r()*64|0,8+r()*14|0,1)}});
 TX.walk=pat(32,16,g=>{noiseFill(g,0,0,32,16,'#7c7f88',8,12,.03);for(const x of[0,16]){Rg(g,x,0,16,1,'#959aa4');Rg(g,x,0,1,16,'#8d929c');Rg(g,x+15,0,1,16,'#5e626c');}Rg(g,0,15,32,1,'#5e626c')});
 TX.wood=pat(64,32,g=>{const r=prng(3);for(let p=0;p<4;p++){const c=['#6a4c38','#634632','#70523c','#5e422f'][p];noiseFill(g,0,p*8,64,8,c,7,20+p,0);Rg(g,0,p*8+7,64,1,'#3a281c');const o=(p*23)%64;Rg(g,o,p*8,1,7,'#3a281c');for(let k=0;k<3;k++)Rg(g,r()*64|0,p*8+1+r()*5|0,6+r()*10|0,1,'rgba(40,24,14,.35)')}});
 TX.paper=pat(16,16,g=>{Rg(g,0,0,16,16,'#3e4566');for(let x=0;x<16;x+=4)Rg(g,x,0,1,16,'#454d72');Rg(g,2,3,1,1,'#525b84');Rg(g,10,11,1,1,'#525b84')});
 TX.brick=pat(32,16,g=>{Rg(g,0,0,32,16,'#26232a');const r=prng(9);for(let row=0;row<2;row++)for(let i=-1;i<3;i++){const x=i*16+(row?8:0),c=['#4a3a3a','#523f3c','#45373a','#4e3c3e'][(r()*4)|0];Rg(g,x+1,row*8+1,15,7,c);Rg(g,x+1,row*8+1,15,1,'rgba(255,255,255,.07)');Rg(g,x+1,row*8+7,15,1,'rgba(0,0,0,.25)')}});
 TX.tile=pat(32,32,g=>{noiseFill(g,0,0,32,32,'#7a7880',7,31,.03);Rg(g,0,0,32,1,'#8c8a92');Rg(g,0,0,1,32,'#8c8a92');Rg(g,0,31,32,1,'#55535c');Rg(g,31,0,1,32,'#55535c');Rg(g,16,0,1,32,'#66646c');Rg(g,0,16,32,1,'#66646c')});
 TX.lino=pat(24,24,g=>{Rg(g,0,0,24,24,'#8a9a8c');Rg(g,0,0,12,12,'#7e8e80');Rg(g,12,12,12,12,'#7e8e80');Rg(g,0,0,24,1,'#9aac9c')});
 TX.conc=pat(32,32,g=>{noiseFill(g,0,0,32,32,'#9a968c',6,41,.02);Rg(g,0,31,32,1,'#7c786e')});
}
function patFill(c,x,y,w,h){ctx.fillStyle=ctx.createPattern(c,'repeat');ctx.fillRect(x,y,w,h)}

/* ---------- objetos ---------- */
const PROP={};
function propsInit(){if(PROP.vend)return;
 PROP.vend=[0,1].map(v=>propC(26,44,(pb,M)=>{const b=M();b.rect(1,2,24,41);paint(pb,b,v?RMP('#ffffff','#e8ecf2','#b8bec8','#7a808c'):RMP('#ff8a8a','#d83a3a','#9a2020','#5a0e0e'));const p=M();p.rect(4,5,18,20);fill(pb,p,PK('#20283a'));const cols=['#ff5a5a','#5ab4ff','#ffe05a','#5aff9a','#ff9a5a','#ffffff'];for(let r=0;r<3;r++)for(let c=0;c<5;c++){const x=5+c*3.4,y=7+r*6;pb.set(x,y,PK(cols[(r*5+c+v)%6]));pb.set(x,y+1,PK(cols[(r*5+c+v)%6]));pb.set(x,y+2,PK('#c8d0e0'))}const s=M();s.rect(4,32,18,6);fill(pb,s,PK('#14141a'));pb.set(20,28,PK('#ffe05a'));pb.set(20,29,PK('#3a3a40'))}));
 PROP.bags=propC(30,18,(pb,M)=>{for(const[x,y,r,c]of[[8,11,7,'#2a2c36'],[18,10,7.5,'#3a4a6a'],[24,13,5,'#2a2c36']]){const m=M();m.ell(x,y,r,r*.8);m.poly([[x-1.5,y-r*.8],[x,y-r-2],[x+1.5,y-r*.8]]);paint(pb,m,RMP(c,c,'#141418','#0a0a0c'));pb.set(x-2,y-2,PK('#6a7a9a'))}});
 PROP.ac=propC(26,18,(pb,M)=>{const m=M();m.rect(1,1,24,16);paint(pb,m,RMP('#e8e8e0','#c8c8c0','#8a8a84','#4a4a46'));const f=M();f.ell(9,9,5.5,5.5);fill(pb,f,PK('#3a3a40'));for(let a=0;a<6.28;a+=1.05)pb.set(9+Math.cos(a)*3,9+Math.sin(a)*3,PK('#8a8a90'));for(let y=4;y<15;y+=2)lineP(pb,17,y,23,y,PK('#8a8a84'))});
 PROP.crate=propC(20,18,(pb,M)=>{const m=M();m.rect(1,1,18,16);paint(pb,m,RMP('#8a6a48','#6a4e34','#4a3420','#2a1c10'));lineP(pb,2,6,18,6,PK('#4a3420'));lineP(pb,2,11,18,11,PK('#4a3420'))});
 PROP.desk=[0,1].map(v=>propC(24,22,(pb,M)=>{const t=M();t.poly(v?[[2,4],[21,1],[22,8],[3,11]]:[[2,3],[22,3],[22,10],[2,10]]);paint(pb,t,RMP('#d8b88a','#b8945e','#8a6a3a','#4a3418'));const l=M();l.rect(4,10,2,10);l.rect(18,v?8:10,2,10);paint(pb,l,RMP('#9aa0aa','#6a707a','#3a4048','#1a1e24'))}));
 PROP.chunk=[0,1,2,3,4,5].map(i=>{const r=prng(70+i),w=14+i*3,h=10+i*2;return propC(w+4,h+4,(pb,M)=>{const m=M(),n=7,pts=[];for(let k=0;k<n;k++){const a=k/n*6.28,rr=.7+r()*.3;pts.push([w/2+2+Math.cos(a)*w/2*rr,h/2+2+Math.sin(a)*h/2*rr])}m.poly(pts);paint(pb,m,RMP('#c8c4bc','#9a968e','#6a665e','#3a3832'),{deep:true});for(let k=0;k<3;k++){const x=r()*w+2,y=r()*h+2;if(m.has(x|0,y|0))pb.set(x,y,PK('#5a5650'))}if(i%2)lineP(pb,3,h/2+2,w-2,h/2,PK('#8a4a2a'))})});
 PROP.pillar=propC(26,58,(pb,M)=>{const m=M();m.poly([[3,10],[23,6],[23,56],[3,56]]);m.cut((x,y)=>y<14&&x>8&&x<20&&y<10+((x*7)%5));paint(pb,m,RMP('#d8d4cc','#a8a49c','#78746c','#3a3832'),{deep:true});lineP(pb,6,20,10,34,PK('#5a5650'));lineP(pb,10,34,8,44,PK('#5a5650'));lineP(pb,18,8,18,2,PK('#8a4a2a'));lineP(pb,12,9,11,3,PK('#8a4a2a'))});
 PROP.bike=propC(32,20,(pb,M)=>{const w=M();w.ell(7,13,6,6);w.ell(25,13,6,6);const i=M();i.ell(7,13,4.4,4.4);i.ell(25,13,4.4,4.4);w.sub(i);fill(pb,w,PK('#1c1c22'));const f=M();f.cap(7,13,15,6,.8);f.cap(15,6,25,13,.8);f.cap(15,6,13,13,.8);f.cap(13,13,7,13,.8);f.cap(15,6,23,5,.8);paint(pb,f,RMP('#7ab4ff','#3a74c8','#204a8a','#0e2448'));pb.set(13,4,PK('#1c1c22'));pb.set(14,4,PK('#1c1c22'));pb.set(23,4,PK('#1c1c22'))});
 PROP.lamp=propC(12,70,(pb,M)=>{const m=M();m.rect(5,8,2,60);m.rect(3,66,6,3);m.rect(2,4,8,5);paint(pb,m,RMP('#7a8088','#545a62','#363a40','#1c1e22'));pb.set(4,9,PK('#fff6c8'));pb.set(5,9,PK('#fff6c8'));pb.set(6,9,PK('#fff6c8'));pb.set(7,9,PK('#fff6c8'))});
 PROP.tree=propC(60,70,(pb,M)=>{const t=M();t.rect(28,40,5,28);paint(pb,t,RMP('#6a5040','#4a3628','#2e2018','#160e08'));const c=M();for(const[x,y,r]of[[30,26,18],[18,32,12],[42,30,13],[30,14,12],[22,20,10],[40,18,10]])c.ell(x,y,r,r*.85);paint(pb,c,RMP('#7aa86a','#4a7a48','#2e5434','#16301e'),{deep:true});c.each((x,y)=>{if((x*7+y*13)%11===0)pb.set(x,y,PK('#8ac07a'))})});
 PROP.pole=propC(10,140,(pb,M)=>{const m=M();m.rect(3,4,5,136);paint(pb,m,RMP('#b8b4ac','#8a8680','#5e5a54','#2e2c28'));const a=M();a.rect(0,10,10,3);a.rect(0,22,10,2);paint(pb,a,RMP('#6a6660','#4a4640','#2e2c28','#16140f'));const t=M();t.rect(1,30,8,10);paint(pb,t,RMP('#9aa0a8','#6a7078','#40464e','#1e2226'));for(let y=50;y<130;y+=6)pb.set(4,y,PK('#5e5a54'))});
 PROP.locker=propC(30,40,(pb,M)=>{const m=M();m.poly([[2,4],[28,1],[28,39],[2,39]]);paint(pb,m,RMP('#9ab0c8','#6a809a','#465a70','#22303e'),{deep:true});for(const x of[10,19])lineP(pb,x,4,x,38,PK('#22303e'));for(const x of[6,15,24])for(let y=8;y<14;y+=2)lineP(pb,x-2,y,x+2,y,PK('#22303e'))});
 PROP.shoji=null}

/* ---------- QUARTO (320x236) — móveis na escala dos personagens ---------- */
function buildRoom(){const[c,g]=mkC(320,236);
 Rg(g,0,0,320,236,'#0c0a12');
 g.fillStyle=g.createPattern(TX.wood,'repeat');g.fillRect(6,98,308,130);for(let y=98;y<228;y++){g.fillStyle=`rgba(0,0,0,${(y-98)/130*.18})`;g.fillRect(6,y,308,1)}
 g.fillStyle=g.createPattern(TX.paper,'repeat');g.fillRect(6,0,308,98);Rg(g,6,0,308,5,'#4a3426');Rg(g,6,5,308,1,'#2a1c14');Rg(g,6,90,308,8,'#4a3426');Rg(g,6,90,308,1,'#6a4c38');Rg(g,6,97,308,1,'#20140c');
 Rg(g,0,0,6,236,'#1c1824');Rg(g,314,0,6,236,'#1c1824');Rg(g,6,228,308,8,'#14101a');
 // janela
 Rg(g,146,14,72,56,'#2a1e16');Rg(g,150,18,64,48,'#b8c4d4');for(let y=18;y<66;y++){g.fillStyle=`rgba(255,255,255,${(66-y)/48*.35})`;g.fillRect(150,y,64,1)}
 for(const[x,w,h]of[[152,10,28],[164,14,38],[180,9,24],[191,13,34],[206,8,20]]){Rg(g,x,66-h,w,h,'#8e9aac');for(let yy=66-h+3;yy<64;yy+=4)for(let xx=x+2;xx<x+w-1;xx+=3)Rg(g,xx,yy,1,2,'#7c889a')}
 Rg(g,150,40,64,26,'rgba(210,218,230,.55)');Rg(g,181,18,2,48,'#2a1e16');Rg(g,150,41,64,2,'#2a1e16');Rg(g,144,68,76,5,'#5a4230');Rg(g,144,68,76,1,'#7a5a42');
 for(const[x,f]of[[138,1],[214,-1]]){for(let i=0;i<12;i++){Rg(g,x+i,10,1,70+((i*f)%3),(i%4<2)?'#5a6a96':'#46557e')}Rg(g,x,8,12,3,'#2a1e16')}
 // calendário, prateleira, interruptor
 Rg(g,96,22,22,26,'#e8e2d4');Rg(g,96,22,22,6,'#c84a4a');for(let rr=0;rr<4;rr++)for(let k=0;k<5;k++){const x=98+k*4,y=30+rr*4;Rg(g,x,y,3,3,'#cfc8b8');if(rr*5+k<13){Rg(g,x,y,1,1,'#8a2a2a');Rg(g,x+1,y+1,1,1,'#8a2a2a');Rg(g,x+2,y+2,1,1,'#8a2a2a')}}
 Rg(g,72,52,42,3,'#6a4c38');Rg(g,72,55,42,1,'#2a1c14');Rg(g,75,42,3,10,'#8a3a3a');Rg(g,78,44,3,8,'#3a5a8a');Rg(g,81,41,3,11,'#3a6a4a');Rg(g,98,42,10,10,'#8a7458');Rg(g,100,44,6,6,'#1e1a24');
 Rg(g,268,56,3,5,'#d8d4c8');
 // porta
 Rg(g,272,32,36,66,'#3a2a20');Rg(g,275,35,30,63,'#6a4a34');Rg(g,277,37,26,26,'#5e4230');Rg(g,277,67,26,29,'#5e4230');Rg(g,300,62,2,3,'#e8c050');Rg(g,275,35,30,1,'#8a6248');Rg(g,270,98,40,10,'#5a3a3a');Rg(g,272,100,36,6,'#6a4848');
 // tapete
 Rg(g,104,148,92,56,'#2a3250');Rg(g,107,151,86,50,'#34406a');for(let x=110;x<192;x+=6){Rg(g,x,154,3,2,'#4a5a8a');Rg(g,x,196,3,2,'#4a5a8a')}
 ENV.room=c;
 ENV.bed=propC(50,76,(pb,M)=>{const f=M();f.rect(2,4,46,70);paint(pb,f,RMP('#8a6448','#6a4a34','#4a3222','#2a1a10'),{deep:true});const hb=M();hb.rect(2,0,46,10);paint(pb,hb,RMP('#9a7254','#7a563e','#56382a','#2e1c12'));const mt=M();mt.rect(4,10,42,62);paint(pb,mt,RMP('#ffffff','#e6e9f0','#b8bdcc','#8a90a4'));const pl=M();pl.ell(25,17,15,5);paint(pb,pl,RMP('#ffffff','#f2f4f8','#c4c8d6','#8a90a4'),{deep:true})});
 ENV.blanket=[0,1].map(v=>propC(46,v?28:46,(pb,M)=>{const m=M();if(v)m.poly([[2,3],[44,2],[44,24],[26,27],[2,25]]);else m.poly([[2,3],[44,2],[44,42],[2,44]]);paint(pb,m,RMP('#7a8cc8','#46589a','#2e3c70','#182044'),{deep:true});const h=v?26:44;for(let y=7;y<h-3;y+=6)lineP(pb,4,y+((y/6)%2),42,y+1,PK('#2e3c70'));for(let x=8;x<42;x+=12)for(let y=7;y<h-5;y+=12)pb.set(x+((y/12|0)%2)*6,y+3,PK('#8a9cd8'))}));
 ENV.nstand=propC(22,24,(pb,M)=>{const t=M();t.rect(1,1,20,7);paint(pb,t,RMP('#9a7254','#7a563e','#56382a','#2e1c12'));const b=M();b.rect(2,7,18,15);paint(pb,b,RMP('#7a563e','#62452f','#44301f','#24180e'),{deep:true});lineP(pb,3,14,19,14,PK('#24180e'));pb.set(11,10,PK('#e8c050'));pb.set(11,18,PK('#e8c050'))});
 ENV.desk=propC(66,30,(pb,M)=>{const t=M();t.rect(1,1,64,9);paint(pb,t,RMP('#9a7254','#7a563e','#56382a','#2e1c12'));const l=M();l.rect(3,9,3,19);l.rect(42,9,22,19);paint(pb,l,RMP('#7a563e','#62452f','#44301f','#24180e'),{deep:true});lineP(pb,44,18,62,18,PK('#24180e'));pb.set(53,13,PK('#e8c050'));pb.set(53,22,PK('#e8c050'));
  const bk=M();bk.rect(5,-1,10,4);paint(pb,bk,RMP('#d86a6a','#a83a3a','#7a2424','#3a0e0e'));const nb=M();nb.rect(20,2,14,6);paint(pb,nb,RMP('#ffffff','#e8e8e0','#b8b8b0','#7a7a74'));lineP(pb,27,2,27,7,PK('#b8b8b0'));const mg=M();mg.ell(40,4,2,2);paint(pb,mg,RMP('#ffffff','#e8e2d4','#b0a894','#6a6250'))});
 ENV.chair=propC(20,22,(pb,M)=>{const s=M();s.rect(2,5,16,8);paint(pb,s,RMP('#5a6a8a','#3a4a6a','#26324a','#121a28'));const b=M();b.rect(3,0,14,6);paint(pb,b,RMP('#6a7a9a','#4a5a7a','#2e3a54','#16202e'));const l=M();l.rect(9,13,2,5);l.rect(4,17,12,2);paint(pb,l,RMP('#8a9098','#5a6068','#3a4048','#1a1e22'))});
 ENV.dlamp=propC(14,24,(pb,M)=>{const m=M();m.cap(7,22,7,10,.9);m.cap(7,10,3,4,.9);m.rect(3,21,8,3);paint(pb,m,RMP('#4a4a52','#2e2e36','#1c1c22','#0c0c10'));const h=M();h.poly([[0,5],[6,0],[9,5],[4,8]]);paint(pb,h,RMP('#e8e0c8','#c8b88a','#8a7a54','#4a3e24'))});
 ENV.bag=propC(18,16,(pb,M)=>{const m=M();m.rect(2,4,14,11);m.ell(9,4,7,3);paint(pb,m,RMP('#5a4a3a','#3a2e24','#261e18','#140f0b'),{deep:true});lineP(pb,3,9,15,9,PK('#261e18'));pb.set(9,11,PK('#c8a050'))});
 ENV.wardrobe=propC(38,68,(pb,M)=>{const m=M();m.rect(1,1,36,66);paint(pb,m,RMP('#9a7254','#7a563e','#56382a','#2e1c12'),{deep:true});lineP(pb,19,3,19,64,PK('#2e1c12'));pb.set(16,34,PK('#e8c050'));pb.set(22,34,PK('#e8c050'));lineP(pb,3,4,35,4,PK('#b08a6a'))});
 ENV.table=propC(42,22,(pb,M)=>{const t=M();t.ell(21,8,19,7);paint(pb,t,RMP('#a87e5c','#8a6448','#5e4230','#2e1e14'),{deep:true});const l=M();l.rect(7,12,3,8);l.rect(32,12,3,8);paint(pb,l,RMP('#6a4a34','#4a3222','#2e1e14','#160e08'));const cp=M();cp.ell(15,6,3,1.6);paint(pb,cp,RMP('#ffffff','#e8e2d4','#b0a894','#6a6250'))});
 ENV.cushion=propC(18,10,(pb,M)=>{const m=M();m.ell(9,5,8,4);paint(pb,m,RMP('#d87a7a','#a84a52','#7a2a34','#3a0e14'),{deep:true})});
 ENV.basket=propC(20,18,(pb,M)=>{const m=M();m.rect(2,4,16,13);paint(pb,m,RMP('#d8c8a0','#b8a070','#8a7448','#4a3c20'),{deep:true});for(let y=6;y<16;y+=3)lineP(pb,3,y,17,y,PK('#8a7448'));const c=M();c.ell(10,4,7,3);paint(pb,c,RMP('#8a9cd8','#5a6aa8','#3a4a7a','#1e284a'))});
}
/* ---------- SHIBUYA (1500x300) ---------- */
const ST={W:1500,H:330,top:118,road:[148,240],side2:[240,272],lanes:[194,230]};
function buildStreet(){const[c,g]=mkC(ST.W,ST.H),r=prng(77);
 let x=0;const BLDS=[];while(x<1240){const w=90+((r()*70)|0);BLDS.push({x,w,c:pick2(r,['#8a8478','#6e7076','#7a6e64','#5e6470','#8c8a84','#6a5e5a']),sign:pick2(r,['#ff5fa2','#5fe0ff','#ffd25f','#8aff7a','#ff8a4a','#c89aff']),aw:pick2(r,['#c84a4a','#3a6ac8','#3a9a5a','#c8a03a','#6a4ac8']),lit:r()<.6,v:r()<.5,vend:r()<.4,top:r()<.3?0:((r()*24)|0)});x+=w}
 ENV.blds=BLDS;
 for(const b of BLDS){const{x,w}=b,tp=b.top;Rg(g,x,tp,w,ST.top-tp,b.c);Rg(g,x,tp,w,2,shade(b.c,.18));Rg(g,x,tp+2,w,1,shade(b.c,-.35));Rg(g,x+w-2,tp,2,ST.top-tp,shade(b.c,-.28));
  if(tp>6){const k=r();if(k<.45){const tx=x+8+r()*(w-30);Rg(g,tx,tp-10,18,10,'#8a9098');Rg(g,tx,tp-10,18,2,'#aab0b8')}else if(k<.8){for(let i=0;i<2;i++)Rg(g,x+8+i*24,tp-6,16,6,'#c8c8c0')}if(r()<.4)Rg(g,x+w-12,tp-18,1,18,'#3a3e46')}
  for(const fy of[2,28]){if(fy<tp+3)continue;Rg(g,x,fy+22,w,2,'rgba(0,0,0,.25)');for(let wx=x+6;wx<x+w-18;wx+=22){Rg(g,wx,fy,16,18,'#2a3040');Rg(g,wx+1,fy+1,14,16,(r()<.25)?'#e8c890':'#5a6a82');Rg(g,wx+1,fy+1,14,2,'rgba(255,255,255,.25)');Rg(g,wx+7,fy+1,1,16,'#2a3040');Rg(g,wx-1,fy+18,18,2,'#c8c8c8')}}
  Rg(g,x,56,w,62,'#2e2a30');Rg(g,x+4,64,w-8,50,b.lit?'#f0d8a0':'#4a5a70');Rg(g,x+4,64,w-8,50,'rgba(0,0,0,.15)');
  if(b.lit){for(let i=0;i<6;i++)Rg(g,x+8+r()*(w-28),78+r()*22,8,12,pick2(r,['#c8644a','#4a8ac8','#e8e0c8','#8ac86a']));Rg(g,x+4,104,w-8,10,'#a88a5a')}
  const dx=Math.round(x+w/2-10);Rg(g,dx,66,20,52,'#1e1a20');Rg(g,dx+1,67,18,51,b.lit?'#c8b088':'#3a4a5a');Rg(g,dx+9,67,1,51,'#1e1a20');Rg(g,dx+15,90,2,4,'#e8e0c8');
  for(let i=0;i<w;i+=10){Rg(g,x+i,52,10,10,(i/10)%2?b.aw:'#e8e4dc');Rg(g,x+i,61,10,1,'rgba(0,0,0,.35)')}
  Rg(g,x+6,40,w-12,12,'#1e1c24');Rg(g,x+7,41,w-14,10,b.sign);for(let gx=x+10;gx<x+w-14;gx+=9){Rg(g,gx,43,6,1,'#1e1c24');Rg(g,gx+2,44,1,4,'#1e1c24');Rg(g,gx,48,6,1,'#1e1c24')}
  if(b.v&&tp<4){Rg(g,x+w-14,0,12,40,'#1e1c24');Rg(g,x+w-13,1,10,38,b.sign);for(let gy=4;gy<36;gy+=8){Rg(g,x+w-11,gy,6,1,'#1e1c24');Rg(g,x+w-9,gy+1,1,4,'#1e1c24');Rg(g,x+w-11,gy+5,6,1,'#1e1c24')}}
  Rg(g,x,0,1,ST.top,'rgba(0,0,0,.35)')}
 // escola
 Rg(g,1240,0,260,64,'#d8d2c2');for(const fy of[4,32])for(let wx=1248;wx<1494;wx+=24){Rg(g,wx,fy,18,20,'#5a6a82');Rg(g,wx+1,fy+1,16,8,'#7a8aa2');Rg(g,wx+8,fy,1,20,'#a8a294');Rg(g,wx-1,fy+20,20,2,'#a8a294')}
 Rg(g,1350,0,50,10,'#c8c2b2');Rg(g,1362,0,26,10,'#f4f0e4');Rg(g,1374,1,1,6,'#2a2a2a');Rg(g,1374,5,5,1,'#2a2a2a');
 Rg(g,1240,60,260,ST.top+8-60,'#a8a49a');noiseFill(g,1240,60,260,ST.top+8-60,'#a8a49a',8,99,.02);for(let wx=1240;wx<1500;wx+=20)Rg(g,wx,60,1,66,'#8e8a80');Rg(g,1240,58,260,4,'#c8c4b8');Rg(g,1240,ST.top+6,260,2,'#6e6a62');
 Rg(g,1360,60,50,ST.top+8-60,'#6e7268');g.fillStyle=g.createPattern(TX.conc,'repeat');g.fillRect(1362,62,46,ST.top+6-62);for(const px of[1350,1410]){Rg(g,px,46,10,ST.top+10-46,'#b8b4a8');Rg(g,px,46,10,3,'#d8d4c8');Rg(g,px+9,46,1,ST.top+10-46,'#7e7a70')}Rg(g,1334,78,14,18,'#c8b888');Rg(g,1335,79,12,16,'#2a2a2a');for(let gy=82;gy<93;gy+=3)Rg(g,1337,gy,8,1,'#c8b888');
 // calçada superior
 g.fillStyle=g.createPattern(TX.walk,'repeat');g.fillRect(0,ST.top,ST.W,ST.road[0]-ST.top);Rg(g,0,ST.top,ST.W,1,'rgba(0,0,0,.35)');Rg(g,0,ST.road[0]-4,ST.W,4,'#a8aab0');Rg(g,0,ST.road[0]-1,ST.W,1,'#5a5c62');
 // rua (duas faixas largas)
 const r0=ST.road[0],r1=ST.road[1],mid=(r0+r1)/2;g.fillStyle=g.createPattern(TX.asph,'repeat');g.fillRect(0,r0,ST.W,r1-r0);
 for(let x=0;x<ST.W;x+=36)if(x<670||x>810)Rg(g,x,mid,18,2,'#d8d8d4');
 for(let y=r0+4;y<r1-4;y+=8)Rg(g,702,y,86,5,'#e4e4e0');Rg(g,690,r0+2,3,r1-r0-4,'#e4e4e0');Rg(g,797,r0+2,3,r1-r0-4,'#e4e4e0');
 for(const[mx,my]of[[260,170],[980,220],[1180,176]]){g.fillStyle='#2a2c32';g.beginPath();g.ellipse(mx,my,9,5,0,0,7);g.fill();Rg(g,mx-5,my-1,10,1,'#45474e');Rg(g,mx-5,my+1,10,1,'#45474e')}
 for(const[px,py,w]of[[420,210,36],[880,168,28],[1100,226,40]]){g.fillStyle='rgba(150,170,200,.22)';g.beginPath();g.ellipse(px,py,w,5,0,0,7);g.fill()}
 Rg(g,0,r1,ST.W,4,'#a8aab0');Rg(g,0,r1,ST.W,1,'#c8cad0');
 g.fillStyle=g.createPattern(TX.walk,'repeat');g.fillRect(0,r1+4,ST.W,ST.side2[1]-r1-4);
 for(let x=0;x<ST.W;x+=40)if(x<680||x>810){Rg(g,x,r1-10,2,14,'#e8e8e8');Rg(g,x,r1+3,2,1,'#5a5a5a')}for(const yy of[r1-9,r1-4])for(let x=0;x<ST.W;x++)if(x<680||x>810)Rg(g,x,yy,1,1,'#f0f0f0');
 Rg(g,0,ST.side2[1],ST.W,ST.H-ST.side2[1],'#2a2830');for(let x=0;x<ST.W;x+=90){Rg(g,x+4,ST.side2[1]+6,82,48,'#34313a');Rg(g,x+10,ST.side2[1]+12,18,10,'#4a4650');Rg(g,x+60,ST.side2[1]+20,16,12,'#4a4650')}
 for(let x=20;x<ST.W;x+=60){Rg(g,x,ST.side2[1]-4,30,8,'#4a4038');for(let i=0;i<30;i+=3)Rg(g,x+i,ST.side2[1]-8+((i*7)%4),3,5,'#3a5a3a')}
 ENV.street=c;
 const[fc,fg]=mkC(900,140);const r2=prng(5);let fx2=0;while(fx2<900){const w=30+r2()*40,h=40+r2()*90;Rg(fg,fx2,140-h,w,h,'#9aa2b0');for(let y=140-h+4;y<136;y+=6)for(let xx=fx2+3;xx<fx2+w-3;xx+=5)if(r2()<.5)Rg(fg,xx,y,2,3,'#a8b0bc');if(r2()<.3)Rg(fg,fx2+w/2,140-h-12,1,12,'#9aa2b0');fx2+=w+2}ENV.sky1=fc;
 const[mc,mg]=mkC(1100,150);const r3=prng(8);let mx2=0;while(mx2<1100){const w=40+r3()*50,h=60+r3()*80;Rg(mg,mx2,150-h,w,h,'#7e8696');for(let y=150-h+5;y<146;y+=7)for(let xx=mx2+4;xx<mx2+w-4;xx+=6)Rg(mg,xx,y,3,4,r3()<.15?'#d8c890':'#8a92a2');if(r3()<.4){Rg(mg,mx2+6,150-h+10,w*.5,14,'#2a2a34');Rg(mg,mx2+7,150-h+11,w*.5-2,12,pick2(r3,['#4ab4ff','#ff5fa2','#ffd25f']))}mx2+=w+4}ENV.sky2=mc;
}
function pick2(r,a){return a[(r()*a.length)|0]}

/* ---------- BECO (400x270) ---------- */
function buildAlley(){const[c,g]=mkC(400,270);
 g.fillStyle=g.createPattern(TX.brick,'repeat');g.fillRect(0,0,400,124);g.fillRect(0,232,400,38);g.fillRect(0,0,26,270);
 for(let y=0;y<124;y++){g.fillStyle=`rgba(0,0,0,${y/124*.3})`;g.fillRect(0,y,400,1)}Rg(g,26,120,374,4,'#1c1a20');
 g.fillStyle=g.createPattern(TX.asph,'repeat');g.fillRect(26,124,374,108);
 for(let y=124;y<232;y++){g.fillStyle=`rgba(10,8,14,${.35-(y-124)/108*.2})`;g.fillRect(26,y,374,1)}
 Rg(g,26,124,4,108,'rgba(0,0,0,.4)');
 for(const[px,py,w]of[[160,200,26],[300,170,34],[90,214,18]]){g.fillStyle='rgba(120,140,170,.18)';g.beginPath();g.ellipse(px,py,w,5,0,0,7);g.fill()}
 Rg(g,220,210,16,8,'#1a1a1e');for(let i=0;i<16;i+=3)Rg(g,220+i,210,1,8,'#3a3a40');
 // canos e medidores
 for(const px of[120,250]){Rg(g,px,0,5,122,'#4a4e56');Rg(g,px,0,1,122,'#6a6e76');for(let y=20;y<120;y+=30)Rg(g,px-1,y,7,3,'#3a3e46')}
 Rg(g,60,8,220,4,'#3a3e46');Rg(g,60,8,220,1,'#5a5e66');
 Rg(g,168,40,36,64,'#3a3c44');Rg(g,170,42,32,62,'#50545e');Rg(g,170,42,32,1,'#6a6e78');Rg(g,196,74,3,3,'#c8c8c8');Rg(g,176,50,20,6,'#2a2c32');
 Rg(g,280,56,14,18,'#c8c8c0');Rg(g,282,58,10,8,'#3a5a3a');Rg(g,300,56,14,18,'#c8c8c0');Rg(g,302,58,10,8,'#3a5a3a');
 Rg(g,330,18,4,104,'#3a3c44');Rg(g,352,18,4,104,'#3a3c44');for(let y=22;y<120;y+=8)Rg(g,330,y,26,2,'#3a3c44');
 Rg(g,46,20,30,22,'#2a2830');Rg(g,48,22,10,8,'#8a3a5a');Rg(g,60,26,12,10,'#3a6a8a');
 ENV.alley=c}

/* ---------- PÁTIO DESTRUÍDO (560x330) ---------- */
const AR={W:560,H:330};
function buildArena(){const[c,g]=mkC(AR.W,AR.H),r=prng(123);
 Rg(g,0,0,AR.W,AR.H,'#2a2830');
 g.fillStyle=g.createPattern(TX.tile,'repeat');g.fillRect(0,118,AR.W,212);
 g.fillStyle=g.createPattern(TX.lino,'repeat');g.fillRect(390,262,170,68);Rg(g,388,258,172,4,'#5a5a62');for(let x=392;x<560;x+=40)Rg(g,x,258,3,8,'#3a3a40');
 // fachada destruída
 Rg(g,0,0,AR.W,30,'#3a2a24');Rg(g,0,22,AR.W,98,'#8a8478');noiseFill(g,0,22,AR.W,4,'#8a8478',14,7,.1);
 for(let fy=30;fy<108;fy+=22)for(let wx=8;wx<AR.W-10;wx+=26){Rg(g,wx,fy,18,14,'#1a1418');if(r()<.5){Rg(g,wx+2,fy+2,14,10,'#2a1a18')}Rg(g,wx,fy+14,18,2,'#6a665c')}
 for(let i=0;i<9;i++){const hx=r()*AR.W,hw=20+r()*40;g.fillStyle='#2a2830';g.beginPath();g.moveTo(hx,22);for(let k=0;k<=6;k++)g.lineTo(hx+k*hw/6,22+((k%2)?6+r()*14:r()*4));g.lineTo(hx+hw,22);g.fill()}
 g.fillStyle='#1a1418';g.beginPath();g.moveTo(220,22);g.lineTo(340,22);g.lineTo(330,90);g.lineTo(300,118);g.lineTo(250,118);g.lineTo(228,80);g.fill();
 for(let y=22;y<120;y++){g.fillStyle=`rgba(0,0,0,${(y-22)/98*.25})`;g.fillRect(0,y,AR.W,1)}Rg(g,0,116,AR.W,4,'#5a564e');
 // cratera de impacto
 g.fillStyle='#24222a';g.beginPath();g.ellipse(280,150,96,26,0,0,7);g.fill();g.fillStyle='#1c1a20';g.beginPath();g.ellipse(280,148,70,18,0,0,7);g.fill();
 g.strokeStyle='#18161c';g.lineWidth=1;for(let i=0;i<22;i++){const a=r()*6.28,l=40+r()*120;let x=280+Math.cos(a)*90,y=150+Math.sin(a)*24;g.beginPath();g.moveTo(x,y);for(let k=0;k<4;k++){x+=Math.cos(a)*l/4+(r()-.5)*10;y+=Math.sin(a)*l/8+(r()-.5)*6;g.lineTo(x,y)}g.stroke()}
 for(let i=0;i<14;i++){g.fillStyle='rgba(10,8,12,.35)';g.beginPath();g.ellipse(r()*AR.W,140+r()*180,10+r()*24,4+r()*8,0,0,7);g.fill()}
 for(let i=0;i<120;i++)Rg(g,r()*AR.W,140+r()*190,1+(r()*2|0),1,pick2(r,['#5a5650','#8a8680','#3a3832','#e8e4dc']));
 ENV.arena=c}

/* FENDA — x,y centro; len comprimento; open 0..1; vertical ou horizontal */
function rift(x,y,len,open,c1,c2,vert,seed=1){if(open<=0)return;const n=16,P=[];for(let i=0;i<=n;i++){const t=i/n,j=Math.sin(i*12.9898*seed+seed)*43758.5453,jit=(j-Math.floor(j)-.5)*len*.1;P.push(vert?[x+jit,y-len/2+t*len]:[x-len/2+t*len,y+jit])}
 const wd=open*(vert?9:6);ctx.globalCompositeOperation='lighter';glow(x,y,len*.6*open,c2,.45*open);ctx.globalCompositeOperation='source-over';
 for(const[w,c]of[[wd*1.9,c2],[wd,c1],[wd*.35,'#ffffff']]){ctx.fillStyle=c;ctx.beginPath();P.forEach((p,i)=>{const s=Math.sin(i/n*Math.PI)*w;i?ctx.lineTo(p[0]+(vert?s:0),p[1]+(vert?0:s)):ctx.moveTo(p[0],p[1])});for(let i=n;i>=0;i--){const p=P[i],s=Math.sin(i/n*Math.PI)*w;ctx.lineTo(p[0]-(vert?s:0),p[1]-(vert?0:s))}ctx.fill()}
 if(G.t%2===0)part({x:P[(Math.random()*n)|0][0],y:P[(Math.random()*n)|0][1],vx:rnd(-.4,.4),vy:rnd(-.5,.2),l:20,L:20,c:c1,s:1,g:0,add:1})}
/* fumaça/neblina */
const fogTex=(()=>{const[c,g]=mkC(256,96);for(let i=0;i<80;i++){const x=Math.random()*256,y=20+Math.random()*56,r=10+Math.random()*26,gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(220,226,234,.2)');gr.addColorStop(1,'rgba(220,226,234,0)');g.fillStyle=gr;for(const ox of[-256,0,256])g.fillRect(x-r+ox,y-r,r*2,r*2)}return c})();
function fogLayer(off,y,a,h=96,tint){ctx.globalAlpha=a;const o=((off%256)+256)%256;for(let x=-o;x<VIEW.w;x+=256)ctx.drawImage(fogTex,x,y,256,h);ctx.globalAlpha=1}
