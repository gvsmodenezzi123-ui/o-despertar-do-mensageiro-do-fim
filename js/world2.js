/* =====================================================================
   world2.js — cenários novos da v3: apartamento de 4 cômodos, Dōgenzaka,
   cruzamento de Shibuya e corredor do colégio. Tudo pré-renderizado.
   PLUG: troque ENV.apt / ENV.dogen / ENV.scr / ENV.cor por tilesets finais.
   ===================================================================== */
const P2={};
const APT={W:420,H:320};
const DG={W:980,H:290,road:[128,238]};
const SCR={W:660,H:500,road:[156,344],vroad:[180,480]};
const COR={W:980,H:270,top:96};

function aptProps(){
 P2.shelf=propC(24,44,(pb,M)=>{const m=M();m.rect(1,1,22,42);paint(pb,m,RMP('#9a7254','#7a563e','#56382a','#2e1c12'),{deep:true});for(const y of[12,24,36])lineP(pb,2,y,21,y,PK('#2e1c12'));const r=prng(4);for(const y of[3,15,27])for(let x=3;x<20;x+=3){const c=PK(pick2(r,['#8a3a3a','#3a5a8a','#3a6a4a','#c8a050','#d8d0c0']));for(let k=0;k<8;k++)pb.set(x,y+k,c);pb.set(x+1,y+1,c)}
  const bk=M();bk.rect(14,27,6,8);paint(pb,bk,RMP('#ffe8a0','#d8a840','#9a6a1a','#4a3008'))});
 P2.sink=propC(28,34,(pb,M)=>{const c=M();c.rect(2,10,24,23);paint(pb,c,RMP('#f0f0f4','#d0d4dc','#9aa0ac','#5a606c'),{deep:true});lineP(pb,14,12,14,31,PK('#9aa0ac'));const b=M();b.ell(14,9,12,5);paint(pb,b,RMP('#ffffff','#e8ecf2','#b8bec8','#7a808c'));const i=M();i.ell(14,9,8,3);fill(pb,i,PK('#8a98b0'));const t=M();t.rect(13,1,2,6);paint(pb,t,RMP('#e8e8f0','#b8bcc8','#80848e','#40444c'))});
 P2.toilet=propC(20,28,(pb,M)=>{const k=M();k.rect(3,1,14,9);paint(pb,k,RMP('#ffffff','#e8ecf2','#b8bec8','#7a808c'));const b=M();b.ell(10,17,8,7);b.rect(6,18,8,9);paint(pb,b,RMP('#ffffff','#eef0f4','#c0c4cc','#7a808c'),{deep:true});const l=M();l.ell(10,15,5.5,4);fill(pb,l,PK('#c0c4cc'))});
 P2.tub=propC(60,46,(pb,M)=>{const m=M();m.rect(1,8,58,37);paint(pb,m,RMP('#f4f6fa','#d8dce6','#a4aab8','#5e6474'),{deep:true});const t=M();t.rect(1,4,58,8);paint(pb,t,RMP('#ffffff','#eef0f4','#c4c8d2','#7a808c'));const w=M();w.rect(5,6,50,5);fill(pb,w,PK('#8ab0d0'));for(let x=8;x<54;x+=7)pb.set(x,7,PK('#c8e0f4'))});
 P2.fridge=propC(26,54,(pb,M)=>{const m=M();m.rect(1,1,24,52);paint(pb,m,RMP('#f0f0ec','#d4d4cc','#a0a098','#5a5a54'),{deep:true});lineP(pb,2,18,24,18,PK('#7a7a74'));const h=M();h.rect(20,6,2,9);h.rect(20,22,2,14);paint(pb,h,RMP('#e8e8f0','#b8bcc8','#80848e','#40444c'));const n=M();n.rect(5,26,6,8);fill(pb,n,PK('#ffe05a'));pb.set(7,28,PK('#8a3a3a'));pb.set(8,30,PK('#8a3a3a'))});
 P2.counter=propC(74,44,(pb,M)=>{const b=M();b.rect(1,12,72,31);paint(pb,b,RMP('#c8b8a0','#a89678','#7a6a52','#3e3428'),{deep:true});for(const x of[25,49])lineP(pb,x,16,x,41,PK('#5e5040'));for(const x of[13,37,61])pb.set(x,20,PK('#e8d8a0'));const t=M();t.rect(1,7,72,7);paint(pb,t,RMP('#e8e8e4','#c8c8c4','#9a9a96','#5a5a58'));const s=M();s.rect(6,8,20,5);fill(pb,s,PK('#8a98a8'));const st=M();st.rect(46,8,22,5);fill(pb,st,PK('#2a2a30'));for(const x of[51,62]){pb.set(x,10,PK('#5a5a64'));pb.set(x+1,10,PK('#5a5a64'))}const k=M();k.ell(57,5,5,3);paint(pb,k,RMP('#9aa0aa','#6a707a','#3a4048','#1a1e24'));const f=M();f.rect(14,1,2,7);paint(pb,f,RMP('#e8e8f0','#b8bcc8','#80848e','#40444c'))});
 P2.ktable=propC(48,26,(pb,M)=>{const t=M();t.rect(1,3,46,12);paint(pb,t,RMP('#a87e5c','#8a6448','#5e4230','#2e1e14'),{deep:true});const l=M();l.rect(4,14,3,10);l.rect(41,14,3,10);paint(pb,l,RMP('#6a4a34','#4a3222','#2e1e14','#160e08'));for(const[x,y,c]of[[8,4,'#e8e2d4'],[14,6,'#f4ecd8'],[22,3,'#e0d8c4']]){const e=M();e.rect(x,y,9,6);paint(pb,e,RMP(c,c,'#b0a894','#6a6250'));pb.set(x+7,y+1,PK('#c84a4a'))}const cp=M();cp.ell(37,7,3,2);paint(pb,cp,RMP('#ffffff','#e8e2d4','#b0a894','#6a6250'))});
 P2.altar=propC(36,46,(pb,M)=>{const b=M();b.rect(2,8,32,37);paint(pb,b,RMP('#5a3a2a','#3e2618','#28180e','#140a06'),{deep:true});const ins=M();ins.rect(6,12,24,22);fill(pb,ins,PK('#1a0e08'));const r=M();r.rect(2,4,32,6);paint(pb,r,RMP('#c8a050','#a07828','#6a4e14','#3a2a08'));
  for(const x of[11,21]){const t=M();t.rect(x,15,5,15);t.ell(x+2.5,15,2.5,2);paint(pb,t,RMP('#3a3030','#221a1a','#140e0e','#080404'));lineP(pb,x+2,18,x+2,27,PK('#c8a050'))}const s=M();s.rect(8,36,20,4);paint(pb,s,RMP('#c8a050','#a07828','#6a4e14','#3a2a08'));const c=M();c.ell(18,35,3,2);paint(pb,c,RMP('#9aa0aa','#6a707a','#3a4048','#1a1e24'));pb.set(17,30,PK('#8a8680'));pb.set(18,31,PK('#8a8680'))});
 P2.shoes=propC(32,26,(pb,M)=>{const m=M();m.rect(1,6,30,19);paint(pb,m,RMP('#a8845e','#8a6448','#5e4230','#2e1e14'),{deep:true});lineP(pb,2,15,30,15,PK('#2e1e14'));for(const[x,y,c]of[[4,10,'#2a2a30'],[13,10,'#d8d8e0'],[4,19,'#3a2a20'],[17,19,'#2a2a30']]){const s=M();s.ell(x+3,y,4,2);paint(pb,s,RMP(c,c,dk(PK(c),.7)>>>0?'#141418':'#141418','#0a0a0c'))}const u=M();u.rect(24,0,6,8);paint(pb,u,RMP('#5a6a8a','#3a4a6a','#26324a','#121a28'))});
 P2.crt=propC(32,34,(pb,M)=>{const s=M();s.rect(2,24,28,9);paint(pb,s,RMP('#6a4a34','#4a3222','#2e1e14','#160e08'));const t=M();t.rect(4,2,24,22);paint(pb,t,RMP('#5a5a62','#3a3a42','#24242a','#101014'),{deep:true});const sc=M();sc.rect(7,5,17,14);fill(pb,sc,PK('#1a2028'));pb.set(9,7,PK('#3a4858'));pb.set(10,7,PK('#3a4858'))});
}

function buildApt(){aptProps();const[c,g]=mkC(APT.W,APT.H),r=prng(31);
 Rg(g,0,0,APT.W,APT.H,'#0c0a12');
 // QUARTO
 g.fillStyle=g.createPattern(TX.paper,'repeat');g.fillRect(6,0,224,64);Rg(g,6,0,224,4,'#4a3426');Rg(g,6,58,224,6,'#4a3426');Rg(g,6,58,224,1,'#6a4c38');Rg(g,6,63,224,1,'#20140c');
 g.fillStyle=g.createPattern(TX.wood,'repeat');g.fillRect(6,64,224,106);for(let y=64;y<170;y++){g.fillStyle=`rgba(0,0,0,${(y-64)/106*.16})`;g.fillRect(6,y,224,1)}
 Rg(g,118,6,60,46,'#2a1e16');Rg(g,121,9,54,40,'#b8c4d4');for(let y=9;y<49;y++){g.fillStyle=`rgba(255,255,255,${(49-y)/40*.3})`;g.fillRect(121,y,54,1)}
 for(const[x,w,h]of[[122,9,24],[133,12,32],[147,8,20],[157,11,29],[170,5,16]]){Rg(g,x,49-h,w,h,'#8e9aac');for(let yy=49-h+3;yy<47;yy+=4)for(let xx=x+2;xx<x+w-1;xx+=3)Rg(g,xx,yy,1,2,'#7c889a')}
 Rg(g,121,30,54,19,'rgba(210,218,230,.55)');Rg(g,147,9,2,40,'#2a1e16');Rg(g,121,28,54,2,'#2a1e16');Rg(g,116,50,64,4,'#5a4230');
 for(const[x]of[[110],[178]])for(let i=0;i<8;i++)Rg(g,x+i,4,1,56,(i%4<2)?'#5a6a96':'#46557e');
 Rg(g,64,12,20,24,'#e8e2d4');Rg(g,64,12,20,5,'#c84a4a');for(let rr=0;rr<4;rr++)for(let k=0;k<5;k++){const x=66+k*3.6,y=19+rr*4;Rg(g,x,y,3,3,'#cfc8b8');if(rr*5+k<17){Rg(g,x,y,1,1,'#8a2a2a');Rg(g,x+2,y+2,1,1,'#8a2a2a');Rg(g,x+1,y+1,1,1,'#8a2a2a')}}
 Rg(g,92,20,3,4,'#d8d4c8');
 Rg(g,96,112,92,46,'#2a3250');Rg(g,99,115,86,40,'#34406a');for(let x=102;x<182;x+=6){Rg(g,x,117,3,2,'#4a5a8a');Rg(g,x,151,3,2,'#4a5a8a')}
 // BANHEIRO
 for(let y=0;y<64;y+=8)for(let x=246;x<414;x+=8){Rg(g,x,y,8,8,((x+y)/8)%2?'#c8d0d8':'#bcc4cc');Rg(g,x,y,8,1,'#d8dee4');Rg(g,x,y,1,8,'#d8dee4')}Rg(g,246,0,168,3,'#6a7078');Rg(g,246,58,168,6,'#8a9098');Rg(g,246,63,168,1,'#5a6068');
 for(let y=64;y<170;y+=6)for(let x=246;x<414;x+=6){Rg(g,x,y,6,6,((x+y)/6)%2?'#9ab0b8':'#8ea4ac');Rg(g,x,y,6,1,'#a8bec6')}
 Rg(g,262,8,32,34,'#6a7078');Rg(g,264,10,28,30,'#9ab4c8');for(let i=0;i<5;i++)Rg(g,266+i*5,12+i*4,8,1,'rgba(255,255,255,.4)');
 Rg(g,372,8,30,16,'#6a7078');Rg(g,374,10,26,12,'#c8d4e0');Rg(g,386,10,1,12,'#6a7078');
 Rg(g,350,6,2,50,'#9aa0aa');Rg(g,346,6,10,4,'#9aa0aa');
 // DIVISÓRIA QUARTO/BANHEIRO (porta y122-166)
 const vwall=(x,y0,y1)=>{Rg(g,x,y0,16,y1-y0,'#2a2430');Rg(g,x+1,y0,1,y1-y0,'#4a4058');Rg(g,x+14,y0,1,y1-y0,'#16121c')};
 vwall(230,0,122);vwall(230,166,170);Rg(g,230,122,16,44,'#6a4c38');Rg(g,230,122,16,2,'#2a1c14');Rg(g,232,124,12,40,'#5e422f');
 // PAREDE HORIZONTAL (porta x150-186) — face y178-226
 Rg(g,6,170,408,8,'#2a2430');Rg(g,6,170,408,1,'#4a4058');Rg(g,6,177,408,1,'#16121c');
 g.fillStyle=g.createPattern(TX.paper,'repeat');g.fillRect(6,178,294,48);Rg(g,6,220,294,6,'#4a3426');Rg(g,6,220,294,1,'#6a4c38');
 for(let y=180;y<214;y+=6)for(let x=8;x<112;x+=6){Rg(g,x,y,6,6,((x+y)/6)%2?'#d8d0c0':'#ccc4b4');Rg(g,x,y,6,1,'#e8e0d0')}
 Rg(g,316,178,98,48,'#7a7268');noiseFill(g,316,178,98,48,'#7a7268',6,44,.02);Rg(g,316,220,98,6,'#4a4440');
 Rg(g,350,174,36,52,'#3a2a20');Rg(g,353,177,30,49,'#5a4a3e');Rg(g,355,180,26,20,'#4e4034');Rg(g,355,203,26,21,'#4e4034');Rg(g,377,200,3,4,'#e8c050');Rg(g,366,183,4,2,'#2a2018');Rg(g,353,177,30,1,'#7a6a5a');
 Rg(g,150,170,36,56,'#6a4c38');g.fillStyle=g.createPattern(TX.wood,'repeat');g.fillRect(150,170,36,56);Rg(g,150,170,1,56,'#16121c');Rg(g,185,170,1,56,'#16121c');
 Rg(g,196,186,14,14,'#e8e2d4');Rg(g,197,187,12,12,'#f4f0e8');Rg(g,203,189,1,4,'#2a2a2a');Rg(g,203,193,3,1,'#2a2a2a');
 // SALA/COZINHA: piso de cozinha + tatame
 g.fillStyle=g.createPattern(TX.lino,'repeat');g.fillRect(6,226,108,86);
 for(let ty=226;ty<312;ty+=43)for(let tx=114;tx<300;tx+=62){Rg(g,tx,ty,62,43,'#a8a870');noiseFill(g,tx+2,ty+2,58,39,'#b4b47a',6,tx+ty,0);for(let yy=ty+3;yy<ty+41;yy+=2)Rg(g,tx+2,yy,58,1,'rgba(90,90,40,.12)');Rg(g,tx,ty,62,2,'#3a4a2a');Rg(g,tx,ty+41,62,2,'#3a4a2a')}
 Rg(g,112,226,2,86,'#5a4a3a');
 // GENKAN
 vwall(300,170,248);vwall(300,290,312);g.fillStyle=g.createPattern(TX.wood,'repeat');g.fillRect(300,248,16,42);
 g.fillStyle=g.createPattern(TX.conc,'repeat');g.fillRect(316,226,98,86);Rg(g,316,226,98,1,'#5a5650');Rg(g,334,226,2,86,'#6a665e');Rg(g,316,226,18,86,'rgba(255,255,255,.06)');
 Rg(g,0,312,APT.W,8,'#14101a');Rg(g,0,0,6,APT.H,'#1c1824');Rg(g,414,0,6,APT.H,'#1c1824');
 ENV.apt=c}

/* ---------- DŌGENZAKA (980x290) ---------- */
/* casas irregulares: alturas, telhados, materiais, varandas e muros diferentes; céu aparece entre elas */
function wallTex(g,x,y,w,h,c,mat,r){Rg(g,x,y,w,h,c);const d=shade(c,-.14),l=shade(c,.1);
 if(mat==='siding')for(let yy=y+2;yy<y+h;yy+=3)Rg(g,x,yy,w,1,d);
 else if(mat==='tile'){for(let yy=y;yy<y+h;yy+=4)Rg(g,x,yy,w,1,d);for(let yy=y;yy<y+h;yy+=4)for(let xx=x+((yy/4)%2?0:2);xx<x+w;xx+=4)Rg(g,xx,yy,1,4,d)}
 else for(let i=0;i<w*h/18;i++)Rg(g,x+r()*w,y+r()*h,1,1,r()<.5?d:l);
 Rg(g,x,y,1,h,l);Rg(g,x+w-2,y,2,h,shade(c,-.25))}
function shade(c,k){const v=hex3(c).map(n=>Math.max(0,Math.min(255,Math.round(k<0?n*(1+k):n+(255-n)*k))));return'rgb('+v.join(',')+')'}
function dgHouse(g,r,x,w){const P=pick2(r,[['#c8bca6','#5a4a3a'],['#a8b0b4','#3a4250'],['#d4c4a8','#6a3a30'],['#b8a898','#3a3a44'],['#9aa894','#4a3a38'],['#c4b0a0','#2e3440'],['#e0d8c8','#4a5058']]);
 const wc=P[0],rc=P[1],two=r()<.78,top=two?16+((r()*16)|0):46+((r()*8)|0),roof=pick2(r,['hip','hip','gable','flat','shed']),mat=pick2(r,['plaster','siding','siding','tile']);
 const h={x,w,wall:wc,roof:rc,lit:r()<.45,top};
 /* telhado */
 if(roof==='flat'){Rg(g,x,top-5,w,5,shade(wc,-.2));Rg(g,x,top-5,w,1,shade(wc,.15));for(let px=x+3;px<x+w-2;px+=5)Rg(g,px,top-11,1,6,'#5a5e66');Rg(g,x+2,top-11,w-4,1,'#6a6e76');if(r()<.7){const tx=x+6+r()*(w-30);Rg(g,tx,top-16,16,11,'#8a9098');Rg(g,tx,top-16,16,2,'#aab0b8');Rg(g,tx+14,top-16,2,11,'#5a6068')}if(r()<.5)Rg(g,x+w-14,top-24,1,19,'#3a3e46')}
 else{const rh=roof==='shed'?10:12+((r()*8)|0);g.fillStyle=rc;g.beginPath();
  if(roof==='hip'){g.moveTo(x-4,top);g.lineTo(x+w+4,top);g.lineTo(x+w-10,top-rh);g.lineTo(x+10,top-rh)}
  else if(roof==='gable'){g.moveTo(x-4,top);g.lineTo(x+w+4,top);g.lineTo(x+w/2+4,top-rh-6);g.lineTo(x+w/2-4,top-rh-6)}
  else{g.moveTo(x-3,top);g.lineTo(x+w+3,top);g.lineTo(x+w+3,top-rh+5);g.lineTo(x-3,top-rh)}g.closePath();g.fill();
  g.save();g.clip();for(let yy=top-rh-8;yy<top;yy+=3){Rg(g,x-6,yy,w+12,1,shade(rc,.18))}if(roof==='shed')for(let xx=x;xx<x+w;xx+=4)Rg(g,xx,top-rh-2,1,rh+2,shade(rc,-.2));else for(let yy=top-rh-8;yy<top;yy+=3)for(let xx=x-6+((yy/3)%2?0:3);xx<x+w+6;xx+=6)Rg(g,xx,yy,1,3,shade(rc,-.18));g.restore();
  Rg(g,x-4,top-1,w+8,2,shade(rc,-.35))}
 /* fachada */
 wallTex(g,x,top,w,96-top,wc,mat,r);Rg(g,x,top,w,3,'rgba(0,0,0,.28)');
 const f2=two?top+6:null;
 if(two){const nb=w>130?2:1,bal=r()<.5;for(let k=0;k<nb;k++){const wx=Math.round(x+(nb===1?w/2-14:k?w-40:12)),ww=28;Rg(g,wx,f2,ww,18,'#2e323a');Rg(g,wx+1,f2+1,ww-2,16,h.lit&&k===0?'#e8c890':'#6a7a90');Rg(g,wx+ww/2,f2+1,1,16,'#2e323a');Rg(g,wx+1,f2+1,ww-2,2,'rgba(255,255,255,.3)');if(r()<.5){Rg(g,wx+1,f2+1,8,16,shade('#c8a0a0',r()*.4-.2))}
   if(bal){Rg(g,wx-4,f2+15,ww+8,2,'#7a7e86');for(let bx=wx-4;bx<wx+ww+4;bx+=3)Rg(g,bx,f2+17,1,7,'#6a6e76');Rg(g,wx-4,f2+24,ww+8,1,'#5a5e66');if(r()<.7){Rg(g,wx-2,f2+9,ww+4,1,'#9a9690');for(let i=0;i<4;i++)Rg(g,wx+i*7,f2+10,5,6+(i%2)*3,pick2(r,['#e8e8f0','#8aa8d8','#d88a8a','#e8d8a0','#a8d8a0']))}}
   else Rg(g,wx-2,f2+18,ww+4,2,shade(wc,-.3));if(k===0){h.lx=wx+ww/2;h.ly=f2+9}}
  if(r()<.6){const ax=x+(r()<.5?4:w-24);Rg(g,ax,f2+22,20,12,'#e4e4dc');Rg(g,ax+2,f2+24,8,8,'#3a3a40');Rg(g,ax+12,f2+25,6,1,'#9a9a94');Rg(g,ax+12,f2+28,6,1,'#9a9a94')}}
 else{h.lx=x+20;h.ly=top+20}
 /* térreo: porta com marquise, janelinha, cano, medidor */
 const dx=Math.round(x+w*(.35+r()*.3)-11),door=pick2(r,['#6a5848','#4a5a6a','#7a6a50','#5a4a40']);Rg(g,dx,62,22,34,'#2a2420');Rg(g,dx+1,63,20,33,door);Rg(g,dx+1,63,20,2,shade(door,.2));Rg(g,dx+16,79,2,3,'#e8c050');if(r()<.5)Rg(g,dx+3,66,14,10,'rgba(180,200,220,.5)');
 Rg(g,dx-5,57,32,3,'#2a2a30');Rg(g,dx-5,60,32,1,'rgba(0,0,0,.3)');
 const sw=dx>x+w/2?x+8:x+w-30;Rg(g,sw,66,22,14,'#2e323a');Rg(g,sw+1,67,20,12,'#7a8aa0');for(let i=1;i<5;i++)Rg(g,sw+1,67+i*3,20,1,'#5a6a80');
 Rg(g,x+w-5,top+2,2,94-top,'#6a6e76');Rg(g,x+w-6,top+2,4,2,'#5a5e66');
 if(r()<.7){Rg(g,dx+25,70,6,8,'#d8d8d0');Rg(g,dx+26,71,4,4,'#3a3a40')}Rg(g,dx-14,68,7,4,'#e8e0c8');
 /* muro / cerca na frente (y 96..126) */
 const fz=pick2(r,['block','block','hedge','wood','metal']),gx=dx-4,gw=30;
 if(fz==='block'){Rg(g,x,96,w,30,'#8e8a84');for(let by=96;by<126;by+=6)for(let bx=x+((by/6)%2?0:8);bx<x+w;bx+=16){Rg(g,bx,by,15,5,'#9a968e');Rg(g,bx,by,15,1,'#aaa69e')}Rg(g,x,95,w,2,'#6e6a64')}
 else if(fz==='wood'){Rg(g,x,98,w,28,'#5a4230');for(let bx=x;bx<x+w;bx+=4){Rg(g,bx,98,3,28,'#7a5a3c');Rg(g,bx,98,1,28,'#8a6a48')}Rg(g,x,102,w,2,'#4a3424');Rg(g,x,118,w,2,'#4a3424')}
 else if(fz==='metal'){Rg(g,x,112,w,14,'#8e8a84');Rg(g,x,112,w,1,'#aaa69e');for(let bx=x;bx<x+w;bx+=4)Rg(g,bx,98,1,14,'#4a4e56');Rg(g,x,98,w,2,'#5a5e66')}
 else{Rg(g,x,108,w,18,'#8e8a84');Rg(g,x,108,w,1,'#aaa69e');for(let i=0;i<w/5;i++){g.fillStyle=pick2(r,['#2e5a2e','#3e6a38','#4e7a42','#2a4a28']);g.beginPath();g.arc(x+i*5+r()*3,100+r()*6,4+r()*3,0,7);g.fill()}}
 if(fz!=='hedge'){Rg(g,gx,96,gw,30,'#34343a');for(let i=0;i<gw;i+=4)Rg(g,gx+i,97,2,28,'#5a5a62')}
 for(let i=0;i<2+((r()*3)|0);i++){const px=x+6+i*10+(fz==='hedge'?0:0);if(px+8>gx&&px<gx+gw)continue;Rg(g,px,100,8,8,pick2(r,['#7a4a30','#8a5a3a','#5a5a64']));g.fillStyle=pick2(r,['#3a6a3a','#4a7a40','#5a8a48']);g.beginPath();g.arc(px+4,98,4+r()*2,0,7);g.fill()}
 return h}
function buildDogen(){const[c,g]=mkC(DG.W,DG.H),r=prng(91);const[r0,r1]=DG.road;
 Rg(g,0,96,DG.W,DG.H-96,'#2a2830');
 let x=0;ENV.dgHouses=[];while(x<DG.W){const w=100+((r()*56)|0);ENV.dgHouses.push(dgHouse(g,r,x,w));x+=w;
  const gap=r()<.55?6+((r()*8)|0):0;if(gap){Rg(g,x,40,gap,86,'#1c1a22');Rg(g,x,40,gap,1,'#2e2a34');for(let yy=50;yy<126;yy+=9)Rg(g,x+1,yy,gap-2,1,'#26232c');if(r()<.5){Rg(g,x+gap/2-1,6,3,120,'#5a5650');Rg(g,x+gap/2-6,14,13,2,'#4a4640')}}x+=gap}
 g.fillStyle=g.createPattern(TX.asph,'repeat');g.fillRect(0,r0-2,DG.W,r1-r0+2);
 for(let y=r0;y<r1;y++){g.fillStyle=`rgba(0,0,0,${.08+(y-r0)/(r1-r0)*.06})`;g.fillRect(0,y,DG.W,1)}
 for(let xx=0;xx<DG.W;xx++){Rg(g,xx,r0+4,1,2,'#e8e8e4');Rg(g,xx,r1-6,1,2,'#e8e8e4')}
 for(let xx=0;xx<DG.W;xx+=40)Rg(g,xx,(r0+r1)/2,20,2,'#c8c8c0');
 for(const[mx,my]of[[200,190],[620,160],[860,210]]){g.fillStyle='#2a2c32';g.beginPath();g.ellipse(mx,my,9,5,0,0,7);g.fill();Rg(g,mx-5,my,10,1,'#45474e')}
 for(const[px,py,w]of[[330,214,30],[700,150,24]]){g.fillStyle='rgba(150,170,200,.2)';g.beginPath();g.ellipse(px,py,w,4,0,0,7);g.fill()}
 // muros e quintais embaixo
 Rg(g,0,r1,DG.W,DG.H-r1,'#34313a');for(let xx=0;xx<DG.W;xx+=140){Rg(g,xx,r1,138,12,'#8e8a84');for(let i=0;i<138;i+=16)Rg(g,xx+i,r1,15,5,'#9a968e');Rg(g,xx,r1+12,138,40,'#3a4a34');for(let i=0;i<30;i++){g.fillStyle=pick2(r,['#4a6a40','#3a5a34','#5a7a4a']);g.beginPath();g.arc(xx+r()*138,r1+14+r()*36,3+r()*5,0,7);g.fill()}}
 // santuário (hokora)
 const hx=640;Rg(g,hx-26,62,52,4,'#8a2a20');Rg(g,hx-22,66,4,30,'#a83a2a');Rg(g,hx+18,66,4,30,'#a83a2a');Rg(g,hx-30,58,60,5,'#2a2020');Rg(g,hx-20,72,40,3,'#a83a2a');
 Rg(g,hx-10,78,20,18,'#6a5a48');Rg(g,hx-12,74,24,5,'#3a3030');Rg(g,hx-4,84,8,12,'#2a2020');Rg(g,hx-1,82,2,2,'#e8c050');
 ENV.dogen=c}

/* ---------- CRUZAMENTO (660x500) ---------- */
/* prédios com alturas e coberturas diferentes; a avenida vertical corta o quarteirão e segue até a borda do mapa */
function cityBlock(g,r,x,w,base,list,ft){const c=pick2(r,['#6e7076','#7a6e64','#5e6470','#8c8a84','#6a5e5a','#7a7468','#5a5e68']),top=ft!=null?ft:((r()*30)|0),b={x,w,c,top,sign:pick2(r,['#ff5fa2','#5fe0ff','#ffd25f','#8aff7a','#ff8a4a','#c89aff'])};list.push(b);
 Rg(g,x,top,w,base-top,c);Rg(g,x,top,1,base-top,shade(c,.12));Rg(g,x+w-2,top,2,base-top,shade(c,-.3));
 /* cobertura: platibanda, caixa-d'água, antena, condensadoras, letreiro no topo */
 Rg(g,x,top,w,3,shade(c,.18));Rg(g,x,top+3,w,1,shade(c,-.35));
 const k=r();if(k<.4){const tx=x+6+r()*(w-26);Rg(g,tx,top-10,18,10,'#8a9098');Rg(g,tx,top-10,18,2,'#aab0b8');Rg(g,tx+3,top-14,2,4,'#5a6068');Rg(g,tx+13,top-14,2,4,'#5a6068')}
 else if(k<.7){for(let i=0;i<2;i++){const ax=x+6+i*22+r()*6;Rg(g,ax,top-7,16,7,'#c8c8c0');Rg(g,ax+2,top-6,6,5,'#5a5a60')}}
 else{Rg(g,x+4,top-12,w-8,12,'#1e1c24');Rg(g,x+5,top-11,w-10,10,b.sign);for(let gx=x+8;gx<x+w-12;gx+=9)Rg(g,gx,top-8,6,4,'#1e1c24')}
 if(r()<.5)Rg(g,x+w-10,top-22,1,22,'#3a3e46');
 for(let fy=top+6;fy<base-46;fy+=22)for(let wx=x+5;wx<x+w-14;wx+=18){Rg(g,wx,fy,13,16,'#2a3040');Rg(g,wx+1,fy+1,11,14,r()<.3?'#e8c890':'#5a6a82');Rg(g,wx+1,fy+1,11,2,'rgba(255,255,255,.22)')}
 return b}
function buildScramble(){const[c,g]=mkC(SCR.W,SCR.H),r=prng(57);const[h0,h1]=SCR.road,[v0,v1]=SCR.vroad;
 Rg(g,0,84,SCR.W,SCR.H-84,'#2a2830');
 ENV.scrBlds=[];for(const[a0,a1]of[[0,v0-3],[v1+3,SCR.W]]){let x=a0;while(x<a1){const w=Math.min(a1-x,60+((r()*44)|0));if(w<24){Rg(g,x,40,w,44,'#1c1a22');break}const b=cityBlock(g,r,x,w,84,ENV.scrBlds,x<160?14:null);
  Rg(g,x+4,50,w-8,34,'#f0d8a0');Rg(g,x+4,50,w-8,34,'rgba(0,0,0,.25)');for(let i=0;i<4;i++)Rg(g,x+8+r()*(w-24),58+r()*16,6,10,pick2(r,['#c8644a','#4a8ac8','#e8e0c8']));
  Rg(g,x+5,44,w-10,8,b.sign);Rg(g,x,0,1,84,'rgba(0,0,0,.4)');x+=w}}
 Rg(g,20,0,140,58,'#1a1a20');Rg(g,24,4,132,48,'#0a0a10');Rg(g,18,58,144,3,'#3a3a44')
 /* avenida para o norte e para o sul: asfalto até as bordas, faixa central e linha de retenção */
 g.fillStyle=g.createPattern(TX.asph,'repeat');g.fillRect(v0,0,v1-v0,SCR.H);
 for(const xx of[v0-3,v1])Rg(g,xx,0,3,84,'#a8aab0');
 const mid=Math.round((v0+v1)/2);for(let yy=0;yy<h0-46;yy+=24)Rg(g,mid-1,yy,2,12,'#e8d070');for(let yy=h1+46;yy<SCR.H;yy+=24)Rg(g,mid-1,yy,2,12,'#e8d070');
 for(let yy=0;yy<h0-46;yy+=20){Rg(g,v0+(mid-v0)/2,yy,2,10,'#d8d8d4');Rg(g,mid+(v1-mid)/2,yy,2,10,'#d8d8d4')}
 g.fillStyle=g.createPattern(TX.walk,'repeat');g.fillRect(0,84,SCR.W,h0-84);g.fillRect(0,h1,SCR.W,SCR.H-h1);
 g.fillStyle=g.createPattern(TX.asph,'repeat');g.fillRect(0,h0,SCR.W,h1-h0);g.fillRect(v0,84,v1-v0,SCR.H-84);
 for(const y of[h0,h1-3])for(const[a,b]of[[0,v0],[v1,SCR.W]])Rg(g,a,y,b-a,3,'#a8aab0');
 for(const xx of[v0-3,v1])for(const[a,b]of[[84,h0],[h1,SCR.H]])Rg(g,xx,a,3,b-a,'#a8aab0');
 const zH=(x0,x1,y0,y1)=>{for(let xx=x0;xx<x1;xx+=10)Rg(g,xx,y0,6,y1-y0,'#e4e4e0')},zV=(x0,x1,y0,y1)=>{for(let yy=y0;yy<y1;yy+=10)Rg(g,x0,yy,x1-x0,6,'#e4e4e0')};
 zH(v0+4,v1-4,h0-40,h0-8);zH(v0+4,v1-4,h1+8,h1+40);zV(v0-44,v0-10,h0+4,h1-4);zV(v1+10,v1+44,h0+4,h1-4);
 g.save();for(const[ax,ay,bx,by]of[[v0+6,h0+6,v1-6,h1-6],[v0+6,h1-6,v1-6,h0+6]]){const ang=Math.atan2(by-ay,bx-ax),len=Math.hypot(bx-ax,by-ay);g.setTransform(1,0,0,1,ax,ay);g.rotate(ang);g.fillStyle='rgba(228,228,224,.82)';for(let k=8;k<len-8;k+=10)g.fillRect(k,-15,5,30)}g.restore();
 for(const[mx,my]of[[90,250],[560,300]]){g.fillStyle='#2a2c32';g.beginPath();g.ellipse(mx,my,9,5,0,0,7);g.fill()}
 for(const[px,py,w]of[[260,220,40],[420,300,36],[120,180,24]]){g.fillStyle='rgba(150,170,200,.18)';g.beginPath();g.ellipse(px,py,w,5,0,0,7);g.fill()}
 for(let xx=0;xx<SCR.W;xx+=40)if(xx<v0-50||xx>v1+50)Rg(g,xx,(h0+h1)/2,20,2,'#d8d8d4');
 for(const[a0,a1]of[[0,v0-3],[v1+3,SCR.W]]){Rg(g,a0,SCR.H-34,a1-a0,34,'#2e2a30');for(let xx=a0;xx<a1;xx+=12)Rg(g,xx,SCR.H-34,Math.min(10,a1-xx),6,(xx/12|0)%2?'#c84a4a':'#e8e4dc')}
 for(let yy=h1+46;yy<SCR.H;yy+=20){Rg(g,v0+(mid-v0)/2,yy,2,10,'#d8d8d4');Rg(g,mid+(v1-mid)/2,yy,2,10,'#d8d8d4')}
 for(const xx of[v0-3,v1])Rg(g,xx,SCR.H-34,3,34,'#a8aab0');
 for(let yy=0;yy<h0-46;yy+=24)Rg(g,mid-1,yy,2,12,'#e8d070');for(let yy=h1+46;yy<SCR.H;yy+=24)Rg(g,mid-1,yy,2,12,'#e8d070');for(let yy=0;yy<h0-46;yy+=20){Rg(g,v0+(mid-v0)/2,yy,2,10,'#d8d8d4');Rg(g,mid+(v1-mid)/2,yy,2,10,'#d8d8d4')}
 ENV.scr=c}

/* ---------- CORREDOR DO COLÉGIO (980x270) ---------- */
function buildCorridor(clean){const[c,g]=mkC(COR.W,COR.H),r=prng(201);const T=COR.top;
 Rg(g,0,0,COR.W,COR.H,'#1a161e');
 Rg(g,0,0,COR.W,T,'#c8c0ae');noiseFill(g,0,0,COR.W,T,'#c8c0ae',8,33,.02);Rg(g,0,T-10,COR.W,10,'#7a8a6a');Rg(g,0,T-10,COR.W,1,'#9aaa8a');Rg(g,0,0,COR.W,6,'#8a8478');
 ENV.corDoors=[];for(const dx of[120,330,540,760,900]){ENV.corDoors.push(dx);Rg(g,dx,18,42,T-18,'#4a3a2a');Rg(g,dx+3,21,36,T-21,'#8a6a4a');Rg(g,dx+6,26,14,18,'#a8c0d0');Rg(g,dx+22,26,14,18,'#a8c0d0');Rg(g,dx+3,21,36,1,'#a8845e');Rg(g,dx+32,60,3,6,'#d8d4c8');
  Rg(g,dx+4,6,34,9,'#e8e4d8');Rg(g,dx+5,7,32,7,'#f4f0e4');Rg(g,dx+12,9,18,1,'#5a5a5a');Rg(g,dx+12,11,14,1,'#5a5a5a')}
 for(let wx=20;wx<COR.W;wx+=70){if(ENV.corDoors.some(d=>wx+40>d&&wx<d+46))continue;Rg(g,wx,20,40,40,'#5a6a72');Rg(g,wx+2,22,36,36,'#8aa0b0');Rg(g,wx+19,22,2,36,'#5a6a72');Rg(g,wx+2,38,36,2,'#5a6a72')}
 Rg(g,452,20,32,22,'#e8e2d0');Rg(g,454,22,28,18,'#5a7a5a');for(let i=0;i<6;i++)Rg(g,456+i*4,26+(i%2)*4,3,6,'#e8e8e0');
 for(let fx=0;fx<COR.W;fx+=32)for(let fy=T;fy<COR.H-20;fy+=24){Rg(g,fx,fy,32,24,((fx+fy)/8)%2?'#8a8a82':'#828278');Rg(g,fx,fy,32,1,'#9a9a92');Rg(g,fx,fy,1,24,'#9a9a92')}
 for(let y=T;y<COR.H-20;y++){g.fillStyle=`rgba(20,10,10,${(y-T)/(COR.H-20-T)*.2})`;g.fillRect(0,y,COR.W,1)}
 Rg(g,0,COR.H-20,COR.W,20,'#2a2430');for(let lx=30;lx<COR.W;lx+=110){Rg(g,lx,COR.H-20,40,6,'#5a6a80');Rg(g,lx+2,COR.H-18,36,3,'#3a4a60')}
 if(!clean)for(let i=0;i<12;i++){const sx=r()*COR.W,sw=30+r()*60;g.fillStyle='rgba(20,14,14,.35)';g.beginPath();g.ellipse(sx,T+20+r()*120,sw,6+r()*8,0,0,7);g.fill()}
 if(!clean)for(let i=0;i<10;i++){const bx=r()*COR.W;Rg(g,bx,0,20+r()*30,3+r()*6,'#2a2026')}
 if(clean){ENV.corClean=c;return}ENV.cor=c;
 P2.pipe=propC(28,10,(pb,M)=>{const m=M();m.cap(3,6,25,3,1.8);paint(pb,m,RMP('#c8ccd8','#8a909c','#5a606c','#2a2e36'));pb.set(4,6,PK('#3a3e46'));pb.set(24,3,PK('#3a3e46'))});
 P2.panel=propC(34,14,(pb,M)=>{const m=M();m.poly([[2,4],[30,1],[32,10],[4,13]]);paint(pb,m,RMP('#e8e4d8','#c8c2b0','#9a9480','#5a5444'),{deep:true});lineP(pb,10,4,12,11,PK('#7a7464'))});
 P2.door=propC(42,74,(pb,M)=>{const m=M();m.rect(1,1,40,72);paint(pb,m,RMP('#a8845e','#8a6a4a','#5e4630','#2e2216'),{deep:true});const w=M();w.rect(5,6,14,18);w.rect(23,6,14,18);fill(pb,w,PK('#5a6a72'));for(let i=0;i<5;i++)pb.set(8+i*2,12+i,PK('#e8e8f0'));lineP(pb,3,40,39,46,PK('#2e2216'));lineP(pb,4,52,36,50,PK('#2e2216'))});
 P2.photo=propC(18,14,(pb,M)=>{const m=M();m.rect(1,1,16,12);paint(pb,m,RMP('#e8d8b0','#c8a860','#8a6a2a','#4a3410'));const p=M();p.rect(3,3,12,8);fill(pb,p,PK('#8ab0d0'));for(const x of[5,8,11]){pb.set(x,7,PK('#2a2a30'));pb.set(x,8,PK('#3a4a6a'))}pb.set(8,6,PK('#ff9a3a'))});
 P2.page=propC(14,16,(pb,M)=>{const m=M();m.poly([[2,2],[12,1],[12,14],[2,15]]);paint(pb,m,RMP('#fff8e0','#f0e4c0','#c8b890','#7a6a48'));for(let y=4;y<13;y+=2)lineP(pb,4,y,10,y,PK('#b0a080'))});
 P2.car2=propC(62,40,(pb,M)=>{const b=M();b.poly([[3,12],[58,6],[60,30],[5,36]]);paint(pb,b,RMP('#a8c4ff','#4a64a8','#2a3a6a','#141c38'),{deep:true});const u=M();u.poly([[12,30],[50,26],[50,36],[12,38]]);fill(pb,u,PK('#1e1e24'));for(const[x,y]of[[12,12],[50,8]]){const w=M();w.ell(x,y,6,6);paint(pb,w,RMP('#3a3a40','#1e1e24','#121216','#08080a'));pb.set(x,y,PK('#8a8a90'))}lineP(pb,8,20,56,16,PK('#9aa0aa'))});
 P2.gate=propC(16,60,(pb,M)=>{const m=M();m.rect(2,2,12,57);paint(pb,m,RMP('#7a8088','#545a62','#363a40','#1c1e22'),{deep:true});for(let y=8;y<56;y+=8)lineP(pb,3,y,13,y,PK('#1c1e22'))});
}
function buildWorld2(){buildApt();buildDogen();buildScramble();buildCorridor()}
