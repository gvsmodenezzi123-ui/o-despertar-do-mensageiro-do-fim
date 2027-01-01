/* =====================================================================
   sprites.js — personagens, retratos, dragão e veículos
   PLUG DE SPRITES FINAIS:
   · charFrame(id,dir,pose,frame,variant) → canvas 32x48, pés em (16,45)
   · bustFrame(id,expr,variant,size)      → retrato quadrado
   · DRG.* → partes do dragão
   Para usar arte final, troque essas funções por recortes de spritesheet
   mantendo os mesmos pivôs.
   ===================================================================== */
const FW=32,FH=48,FY=45;
const SKIN=RMP('#ffe9d2','#f8cca4','#dc9b70','#a0603c');
const SKN=RMP('#e7a2ff','#a64ccc','#6b2388','#3b0f50');
const UNI={top:RMP('#56669c','#323e6c','#20284c','#121831'),pants:RMP('#454b62','#2b3044','#1c1f2e','#10121b'),shirt:RMP('#ffffff','#edf0f7','#bcc3d6','#8a91aa'),shoe:RMP('#6a5246','#3b2c24','#221812','#0f0a07')};
const SPEC={
 hakkai:Object.assign({b:'n',skin:SKIN,hair:RMP('#ffffff','#e6ebf4','#adb7cf','#6c7796'),hs:'hakkai',eye:['#2a1206','#7c461e','#c4884c'],acc:RMP('#ff7584','#d92e44','#951b2c','#5a0c18'),out:'blazer',ex:'n'},UNI),
 haru:Object.assign({b:'g',skin:RMP('#fff1e2','#fcd6b4','#e2a27e','#aa6846'),hair:RMP('#ffc47a','#ff8626','#d6560e','#8c2f06'),hs:'haru',eye:['#053a20','#1fa060','#7af0b0'],acc:RMP('#8af7c0','#2fc070','#1a8048','#0c4426'),skirt:RMP('#9a4458','#6c2840','#4a182c','#2a0c18'),sock:RMP('#4a5478','#2c3352','#1b2038','#0e1120'),out:'girl',ex:'n'},UNI),
 kuro:Object.assign({b:'n',skin:RMP('#ffe4c8','#efc398','#cc8e62','#94582f'),hair:RMP('#75739e','#3e3c5c','#26253c','#141322'),hs:'kuro',eye:['#1c0e04','#5a3618','#8a5c34'],acc:RMP('#ff7584','#d92e44','#951b2c','#5a0c18'),out:'open',ex:'grin'},UNI),
 lucios:{b:'t',skin:RMP('#f6e0ca','#e2bf9f','#b88c6c','#7c583e'),hair:RMP('#7898e6','#2c3e6c','#18244a','#0a1028'),hs:'lucios',eye:['#08243c','#3f9ee0','#bdeaff'],top:RMP('#6a7660','#424d3c','#2a3226','#151a13'),pants:RMP('#464b55','#2a2d35','#1a1c22','#0c0d11'),shirt:RMP('#5a4a3a','#3a2e24','#261e18','#140f0b'),cloth:RMP('#cc7448','#94442a','#622a18','#36140a'),shoe:RMP('#4a3c34','#2a201a','#18120e','#0a0706'),trim:PK('#f2cc58'),out:'tactical',ex:'cold'},
 jinichi:{b:'b',skin:RMP('#ffe2c0','#ecb98c','#c4865a','#84522e'),hair:RMP('#fff8be','#f6d444','#ca9a18','#866208'),hs:'jinichi',eye:['#3a2400','#d08e10','#ffe070'],top:RMP('#56565e','#34343c','#202026','#101014'),pants:RMP('#6a6e54','#464a36','#2e3124','#171910'),shirt:RMP('#56565e','#34343c','#202026','#101014'),shoe:RMP('#4a3c34','#2a201a','#18120e','#0a0706'),out:'tank',ex:'n'},
};
// pijama de Hakkai (antes de vestir o uniforme), colegas, vizinha
SPEC.hakkai_pj=Object.assign({},SPEC.hakkai,{top:RMP('#9aa6c0','#6e7a96','#4c566e','#2a3040'),pants:RMP('#7e8598','#5a6072','#3e4352','#22252e'),shoe:RMP('#d8d8e0','#a8a8b4','#7a7a86','#44444e'),out:'tee'});
SPEC.st1=Object.assign({},UNI,{b:'n',skin:RMP('#ffe6cc','#f4c49a','#d0905e','#985a34'),hair:RMP('#a07850','#6a4a2c','#46301c','#24180c'),hs:'kuro',eye:['#24140a','#5a3618','#8a5c34'],acc:RMP('#ff7584','#d92e44','#951b2c','#5a0c18'),out:'blazer',ex:'shock'});
SPEC.st2=Object.assign({},UNI,{b:'g',skin:RMP('#fff1e2','#fcd6b4','#e2a27e','#aa6846'),hair:RMP('#4a4458','#2a2636','#1a1824','#0c0b12'),hs:'haru',eye:['#141020','#3a3458','#6a6290'],acc:RMP('#8ab4ff','#3a6ad8','#1e3a8a','#0e1c44'),skirt:SPEC.haru.skirt,sock:SPEC.haru.sock,out:'girl',ex:'fear'});
SPEC.st3=Object.assign({},UNI,{b:'n',skin:RMP('#f0d0b0','#d8aa84','#b07850','#704424'),hair:RMP('#8a3a3a','#5a1e22','#3a1014','#1e0608'),hs:'lucios',eye:['#1c0e04','#4a2c14','#7a5030'],acc:RMP('#ff7584','#d92e44','#951b2c','#5a0c18'),out:'blazer',ex:'shock'});
SPEC.obaa={b:'n',skin:RMP('#f4dcc4','#dcbc9c','#b08a6a','#74563e'),hair:RMP('#e8e8f0','#c4c4d0','#9a9aa8','#64646e'),hs:'ped',eye:['#2a2024','#3a3034','#5a5058'],top:RMP('#a888c0','#7a5a96','#54406a','#2e2240'),pants:RMP('#5a5466','#3e3848','#2a2632','#16141a'),shirt:RMP('#e8e0d0','#c8c0b0','#9a9280','#5a5448'),shoe:RMP('#5a4a42','#3a2e28','#221a16','#100c0a'),out:'coat',ex:'smile'};
// transeuntes na neblina (paletas dessaturadas)

[['#5a5e6c','#3c3f4a'],['#6c5e58','#463c38'],['#4e5a5c','#333c3e'],['#605a6c','#3e3a48'],['#6a6a6a','#444444']].forEach((c,i)=>{SPEC['ped'+i]={b:i===3?'g':'n',skin:RMP('#c8bcb4','#aaa098','#8a807a','#5e5650'),hair:RMP('#6a6a72','#44444c','#2c2c32','#18181c'),hs:'ped',eye:['#202024','#303034','#505058'],top:RMP(c[0],c[0],c[1],'#1e2026'),pants:RMP('#4a4c54','#34363c','#24262c','#141518'),shirt:RMP('#9a9aa0','#80808a','#5c5c66','#3a3a40'),shoe:RMP('#3a3a3e','#242428','#18181a','#0c0c0e'),skirt:RMP('#5a5a62','#3c3c44','#28282e','#141418'),sock:RMP('#3a3a42','#28282e','#1a1a1e','#0e0e10'),acc:RMP('#7a7a84','#5c5c66','#44444c','#2a2a30'),out:'coat',ex:'n',umb:i%2===0}});
{const mk2=(b,top)=>Object.assign({},SPEC[b],{top:RMP(...top),out:'coat'});
 SPEC.npc1=mk2('ped1',['#8ad0a0','#4a9a6a','#2e6a46','#163a24']);SPEC.npc2=mk2('ped3',['#e8c8a8','#b08a64','#7a5a3e','#3e2a1a']);SPEC.npc3=mk2('ped1',['#c8a8e0','#8a6ab0','#5a4078','#2a1a40']);SPEC.teacher=mk2('ped3',['#9aa0b0','#6a7080','#4a5060','#24282e'])}
const BLD={n:{leg:8,tor:9,r:6.6,sh:5.6,wa:4.6,ar:1.9,lr:2.1},g:{leg:8,tor:8,r:6.8,sh:5,wa:4.2,ar:1.7,lr:1.8},t:{leg:10,tor:10,r:6.4,sh:6,wa:4.7,ar:2,lr:2.1},b:{leg:9,tor:10,r:6.5,sh:8,wa:6,ar:2.7,lr:2.7}};

/* poses: L/R = pé distante/próximo, hl/hr = mãos, lean = inclinação */
function POSE(n,f,dir){const p={bob:0,L:[0,0],R:[0,0],hl:[0,0],hr:[0,0],lean:0,ex:null,hy:0};const side=dir==='s';
 // Somente no duelo. Base, transferência de peso, contato e retorno.
 if(side&&n.startsWith('lk_')){
  const [lean,bob,hx,hy,lx,ly,rx,ry,px,py]=DUELO.pose(n.slice(3),f);
  return {...p,lean,bob,hr:[hx,hy],hl:[lx,ly],R:[rx,ry],L:[px,py]}
 }
 if(n==='idle'){p.bob=f&1;p.hl=[0,f&1?.5:0];p.hr=[0,f&1?.5:0]}
 else if(n==='walk'){if(side){const T=[[-3,-1,3.5,0],[-.5,-1.6,.5,0],[3.5,0,-3,-1],[.5,0,-.5,-1.6]][f&3];p.L=[T[0],T[1]];p.R=[T[2],T[3]];p.hl=[-T[0]*.8,0];p.hr=[-T[2]*.8,0]}else{const T=[[1,-1.6],[0,-.5],[-1.6,1],[-.5,0]][f&3];p.L=[0,T[0]];p.R=[0,T[1]];p.hl=[0,-T[0]*.9];p.hr=[0,-T[1]*.9]}p.bob=f&1?-1:0}
 else if(n==='atk1'){if(side){p.hr=[10,-6.5];p.hl=[3,-6];p.lean=1;p.L=[-2,0];p.R=[2,0]}else if(dir==='u'){p.hr=[-1.5,-10];p.hl=[0,-3]}else{p.hr=[-3,4.5];p.hl=[0,-2]}}
 else if(n==='atk2'){if(side){p.hl=[11,-7];p.hr=[3,-6];p.lean=2;p.L=[3,0];p.R=[-2,0]}else if(dir==='u'){p.hl=[1.5,-10];p.hr=[0,-3]}else{p.hl=[3,4.5];p.hr=[0,-2]}}
 else if(n==='atk3'){if(side){p.R=[9,-8];p.L=[-2,0];p.hl=[-1,-8];p.hr=[2,-8];p.lean=-1}else if(dir==='u'){p.hl=[1,-11];p.hr=[-1,-11];p.bob=-1}else{p.hl=[2,5.5];p.hr=[-2,5.5];p.bob=1}}
 if(n.startsWith('atk')&&f){
   // Antecipação e retorno, sem mover a origem do golpe ou o pé de apoio.
   const k=f===1?.48:.74;p.lean=side?(f===1?-1:p.lean*k):0;
   p.bob=f===1?1:0;p.hy=f===1?0:-.5;
   for(const hand of [p.hl,p.hr]){hand[0]*=k;hand[1]*=k}
 }
 else if(n==='dash'){if(side){p.lean=3;p.hl=[-6,-3];p.hr=[-7,-2];p.L=[-4,-1];p.R=[3,0]}else{p.hl=[-1,-3];p.hr=[1,-3];p.bob=1}}
 else if(n==='hurt'){p.ex='pain';p.bob=1;if(side){p.lean=-2;p.hl=[-3,-7];p.hr=[-2,-6]}else{p.hl=[-1,-7];p.hr=[1,-7]}}
 else if(n==='guard'){if(side){p.hl=[5,-10];p.hr=[6,-9]}else{p.hl=[3.6,-10];p.hr=[-3.6,-10]}p.bob=1}
 else if(n==='fist'){p.hr=side?[1,-19]:[-1.5,-19]}
 // A mão sobe em etapas, com o cotovelo abaixo do pulso. O apoio
 // dos pés fica estável depois do último passo da despedida.
 else if(n.startsWith('toque')){
  const a=Number(n.slice(5))/9;
  p.hr=[1+8*a,-2-10.5*a];p.lean=.45*a;p.ex='sadsmile';p.elbow=1.6*a
 }
 else if(n==='sinal'||n==='aperto'){
  const firm=n==='aperto';p.hr=[6.8,firm?-6:-4.6];p.elbow=1.8;p.ex=firm?'closed':'half'
 }
 else if(n==='apertar'){
  p.hr=[5.3,-10.8];p.elbow=1.2;p.ex='closed'
 }
 else if(n==='acolher'||n==='repouso'||n==='segurar'){
  p.ex=n==='repouso'?'closed':n==='segurar'?'cry':'worry';
  p.hr=n==='acolher'?[5,-4.5]:[6.7,-8.7];p.elbow=1.3
 }
 else if(n==='reach'){p.hr=side?[9,-10]:[-2,-9];p.ex='cry'}
 else if(n==='raise'){p.hl=side?[6,-12]:[-2,-13];p.hr=side?[7,-11]:[2,-13]}
 else if(n==='slump'){p.bob=2;p.hl=[0,2];p.hr=[0,2];p.ex='pain'}
 else if(n==='crouch'){p.crouch=1}
 else if(n==='lean'){p.hl=[1.6,-1];p.hr=[-1.6,-1]}
 return p}

/* cabelos — coordenadas normalizadas (raio 6.5), escaladas por k */
function hairKit(m,cx,cy,k){return{P:a=>m.poly(a.map(q=>[cx+q[0]*k,cy+q[1]*k])),E:(x,y,rx,ry)=>m.ell(cx+x*k,cy+y*k,rx*k,ry*k),C:(x1,y1,x2,y2,r1,r2)=>m.cap(cx+x1*k,cy+y1*k,cx+x2*k,cy+y2*k,r1*k,(r2==null?r1:r2)*k),CUT:fn=>m.cut((x,y)=>fn((x-cx)/k,(y-cy)/k))}}
const HAIR={
 hakkai(m,cx,cy,k,dir,ly){if(ly==='back')return;const{P,E,CUT}=hairKit(m,cx,cy,k);const sp=()=>{P([[-5,-5],[-10.5,-10],[-2,-7.5]]);P([[-2.5,-7.5],[-3,-13.5],[1.5,-8]]);P([[.5,-8],[4.5,-13],[4.8,-7]]);P([[4,-6],[10,-9.5],[6.6,-2.5]])};
  if(dir==='d'){E(0,-2.8,7.7,6.2);CUT((x,y)=>y>-1.6&&Math.abs(x)<5.6);sp();P([[-7.7,-3.5],[-8.4,5.5],[-5.4,0]]);P([[7.7,-3.5],[8.4,5.5],[5.4,0]]);P([[-6.6,-3.5],[-5.2,3],[-3.2,-2]]);P([[-4,-3.5],[-1.4,3.6],[.6,-2.5]]);P([[0,-3.5],[2.6,3.2],[3.6,-2.5]]);P([[3,-3.5],[5.6,2.2],[7,-2]])}
  else if(dir==='u'){E(0,-1.6,7.7,7.4);sp();P([[-7.7,-3.5],[-8.4,5.5],[-5.4,0]]);P([[7.7,-3.5],[8.4,5.5],[5.4,0]]);P([[-5.5,3],[-3.6,7.5],[-1.6,3]]);P([[-1.6,3.5],[0,8],[1.6,3.5]]);P([[1.6,3],[3.6,7.5],[5.5,3]])}
  else{E(-1,-2.4,7.3,6.4);CUT((x,y)=>x>.2&&y>-1.4);P([[-5,-4],[-11.5,-6.5],[-6,-1]]);P([[-6.5,0],[-10.5,3.5],[-5,3]]);P([[-3,-7],[-2.5,-13],[1.5,-8]]);P([[1,-8],[6.5,-11.5],[4.5,-5.5]]);P([[2,-4.5],[7.2,2.5],[6.8,-3.8]]);P([[0,-4.5],[3,3.4],[4.2,-3]]);P([[-1.6,-2],[-1,4.5],[1.2,0]])}},
 haru(m,cx,cy,k,dir,ly){const{P,E,CUT}=hairKit(m,cx,cy,k);
  if(ly==='back'){if(dir==='d')P([[-8,-2],[8,-2],[8.3,6],[6.5,7.6],[-6.5,7.6],[-8.3,6]]);return}
  const ah=()=>P([[-1,-8.4],[2,-11.2],[1.4,-7.8]]);
  if(dir==='d'){E(0,-2.3,7.7,6.6);CUT((x,y)=>y>-2.2&&Math.abs(x)<5.8);P([[-6.9,-4.2],[6.9,-4.2],[6.6,-1.2],[4.4,-.3],[3.2,-1.5],[1.2,-.1],[-.8,-1.4],[-2.9,-.1],[-4.8,-1.3],[-6.6,-.4]]);P([[-7.9,-3],[-5.5,-3],[-5.3,6.4],[-6.8,7.4],[-8.6,5.8]]);P([[7.9,-3],[5.5,-3],[5.3,6.4],[6.8,7.4],[8.6,5.8]]);ah()}
  else if(dir==='u'){E(0,-1.8,7.7,7.4);P([[-8.2,0],[8.2,0],[7.7,6.8],[0,7.8],[-7.7,6.8]]);ah()}
  else{E(-.8,-2.3,7.4,6.6);CUT((x,y)=>x>.4&&y>-1.6);P([[-8.2,-2],[-1.5,-2],[-1,6.8],[-7.8,6.6]]);P([[0,-4.6],[7,-3.6],[6.8,-.8],[3,-.4],[.4,-1.6]]);ah()}},
 kuro(m,cx,cy,k,dir,ly){if(ly==='back')return;const{P,E,CUT}=hairKit(m,cx,cy,k);const sp=()=>{for(let i=-3;i<=3;i++)P([[i*2.2-1.6,-5.5],[i*2.6+(i<0?-.8:i>0?.8:0),-11.5+Math.abs(i)*.9],[i*2.2+1.6,-5.5]])};
  if(dir==='d'){E(0,-2.6,7.5,6);CUT((x,y)=>y>-1.8&&Math.abs(x)<5.6);sp();P([[-6.4,-3],[-4.8,1.4],[-3.2,-3]]);P([[-3.4,-3],[-1.6,2],[0,-3]]);P([[0,-3],[1.8,1.6],[3.4,-3]]);P([[3.2,-3],[4.9,1.8],[6.4,-3]]);P([[-7.5,-3],[-7.6,3],[-5.6,-1]]);P([[7.5,-3],[7.6,3],[5.6,-1]])}
  else if(dir==='u'){E(0,-1.6,7.5,7.2);sp();P([[-4,3],[-2,6.5],[0,3]]);P([[0,3],[2,6.5],[4,3]])}
  else{E(-1,-2.5,7.2,6.2);CUT((x,y)=>x>.3&&y>-1.4);sp();P([[-5,-3],[-11,-3],[-6,1]]);P([[1.5,-4.5],[6.8,1.5],[6.4,-4]]);P([[-1.4,-2],[-1,4],[1,0]])}},
 lucios(m,cx,cy,k,dir,ly){const{P,E,C,CUT}=hairKit(m,cx,cy,k);
  if(ly==='back'){if(dir==='s')C(-6,2,-9,9,1.7,1.1);return}
  if(dir==='d'){E(0,-2.8,7.3,5.8);CUT((x,y)=>y>-2.4&&Math.abs(x)<5.5);P([[-7.3,-3],[-7.2,3.4],[-5.4,-1]]);P([[7.3,-3],[7.2,3.4],[5.4,-1]]);P([[.6,-4],[4.6,3.8],[6.2,-3.4]]);P([[-1.6,-3.4],[0,-1.4],[1.6,-3.4]])}
  else if(dir==='u'){E(0,-1.8,7.3,7.1);C(0,5,.4,12,1.9,1.1)}
  else{E(-1,-2.6,7,6.1);CUT((x,y)=>x>.2&&y>-1.8);P([[1,-4.4],[6.6,2.8],[6.4,-3.6]]);P([[-1.4,-2],[-1,4.4],[1,0]])}},
 jinichi(m,cx,cy,k,dir,ly){if(ly==='back')return;const{P,E,CUT}=hairKit(m,cx,cy,k);const sp=()=>{P([[-6,-4],[-8.6,-13],[-3,-6]]);P([[-3.6,-6],[-3.4,-15.5],[0,-7]]);P([[-.6,-7],[1.6,-16.5],[3,-6.5]]);P([[2.5,-6],[5.8,-14.5],[5.6,-4.5]]);P([[5,-4],[9.4,-11.5],[6.8,-1.5]])};
  if(dir==='d'){E(0,-2.2,7,5.8);CUT((x,y)=>y>-2.4&&Math.abs(x)<5.4);sp();P([[-5,-3.5],[-3.5,-.6],[-1.5,-3.5]]);P([[1,-3.5],[3,-.8],[5,-3.5]])}
  else if(dir==='u'){E(0,-1.4,7,7);sp()}
  else{E(-1,-2.2,6.8,6);CUT((x,y)=>x>.2&&y>-2);sp();P([[1,-3.6],[5.6,-.4],[5.6,-3.6]])}},
 ped(m,cx,cy,k,dir,ly){if(ly==='back')return;const{P,E,CUT}=hairKit(m,cx,cy,k);
  if(dir==='d'){E(0,-2.6,7.2,6);CUT((x,y)=>y>-2&&Math.abs(x)<5.6);P([[-6.4,-3.6],[6.4,-3.6],[5.6,-1.4],[-5.6,-1.4]])}else if(dir==='u')E(0,-1.6,7.2,7.2);else{E(-1,-2.4,7,6.2);CUT((x,y)=>x>.4&&y>-1.6)}}
};

/* olhos grandes (retratos) — L cílio, s esclera, w brilho, i íris, p pupila, j íris clara, l cílio inferior */
const EYE={n:['LLLLLL','Liiiis','swipis','siipis','.jjjj.','..ll..'],closed:['......','......','LLL...','...LLL','LLL...','......'],half:['......','LLLLLL','siipis','sijjis','..ll..','......'],shock:['LLLLLL','Lsssss','ssiiss','ssipss','.ssss.','..ll..'],glow:['LLLLLL','Liiiis','swiiis','siiiis','.jjjj.','..ll..']};

function drawHead(pb,sp,cx,cy,r,dir,ex,o={}){const k=r/6.5,M=()=>new MK(pb.w,pb.h),big=!!o.big;
 const hb=M();(HAIR[sp.hs]||HAIR.ped)(hb,cx,cy,k,dir,'back');(big?paint:fabric)(pb,hb,dkR(sp.hair,.86));
 if(dir!=='s'){const e=M();e.ell(cx-r+.2,cy+1.4*k,1.3*k,1.9*k);e.ell(cx+r-.2,cy+1.4*k,1.3*k,1.9*k);(big?paint:fabric)(pb,e,sp.skin,{nohi:true})}else{const e=M();e.ell(cx-1.2*k,cy+1.5*k,1.4*k,2*k);(big?paint:fabric)(pb,e,sp.skin,{nohi:true})}
 const f=M();if(dir==='u')f.ell(cx,cy+.6*k,r-.6,r-.4);else if(dir==='s'){f.ell(cx+.4*k,cy+.5*k,r-.8,r-.5);f.poly([[cx-2*k,cy+1.4*k],[cx+r-.6*k,cy+1.2*k],[cx+r-1.2*k,cy+r-.8*k],[cx+1.4*k,cy+r+.4*k]])}else{f.ell(cx,cy+.4*k,r-.6,r-.6);f.poly([[cx-r+1.2*k,cy+1.2*k],[cx+r-1.2*k,cy+1.2*k],[cx+1.4*k,cy+r+.4*k],[cx-1.4*k,cy+r+.4*k]])}
 (big?paint:fabric)(pb,f,sp.skin,{nohi:true,deep:big});
 if(dir==='s'){const n=M();n.poly([[cx+r-1.4*k,cy+.6*k],[cx+r+.9*k,cy+2.3*k],[cx+r-1.2*k,cy+2.8*k]]);(big?paint:fabric)(pb,n,sp.skin,{nohi:true})}
 if(dir!=='u'){(big?eyesBig:eyesSmall)(pb,sp,cx,cy,k,dir,ex,o);mouth(pb,sp,cx,cy,k,dir,ex,big)}
 const h=M();(HAIR[sp.hs]||HAIR.ped)(h,cx,cy,k,dir,'front');(big?paint:fabric)(pb,h,sp.hair,{cast:[[0,1,.76],[0,2,.86],[1,1,.82]],deep:big});
 // brilho anelar do cabelo (anime)
 if(dir!=='s'&&big){const y0=Math.round(cy-6.4*k);for(let x=Math.round(cx-5*k);x<cx+4*k;x++)if(h.has(x,y0)&&((x+y0)%3))pb.set(x,y0,sp.hair[0])}
 if(big&&dir==='d')brows(pb,sp,cx,cy,k,ex);
 if(sp.hs==='haru'&&dir!=='u'){const c=PK('#3ee08a'),c2=PK('#ffffff');if(dir==='d'){pb.set(cx+4.4*k,cy-3.6*k,c);pb.set(cx+5.3*k,cy-3.6*k,c);pb.set(cx+4.4*k,cy-4.4*k,c2)}else{pb.set(cx+1*k,cy-3.8*k,c);pb.set(cx+2*k,cy-3.8*k,c)}}
 if(sp.hs==='lucios'&&dir==='u'){pb.set(cx,cy+5*k,sp.trim||PK('#f2cc58'));pb.set(cx+1,cy+5*k,sp.trim||PK('#f2cc58'))}
 if(o.dirty&&dir!=='u'){const g=PK('#5c5660'),b=PK('#b8323c');pb.set(cx+3*k,cy+2.2*k,g);pb.set(cx-3.6*k,cy+4.2*k,g);pb.set(cx+2.2*k,cy-1*k,b);if(big){pb.set(cx+2.2*k,cy-1*k+1,b);pb.set(cx+3*k,cy+2.2*k+1,g);pb.set(cx-5*k,cy+3*k,g)}}
}
function eyesSmall(pb,sp,cx,cy,k,dir,ex,o){const e=(o.vio?['#4a1478','#b65cff','#f4d6ff']:sp.eye).map(PK),L=PK('#1a0c16'),Wt=PK('#ffffff'),y0=Math.round(cy+.6*k);
 if(sp.hs==='ped'){for(const x of dir==='s'?[cx+2.6*k]:[cx-3*k,cx+2.4*k])pb.set(x,y0+1,e[0]);return}
 const xs=dir==='s'?[Math.round(cx+2.2*k)]:[Math.round(cx-3.9*k),Math.round(cx+2.1*k)];
 xs.forEach((x0,i)=>{if(ex==='pain'||ex==='closed'){pb.set(x0,y0+1,L);pb.set(x0+1,y0+1,L);if(dir!=='s')pb.set(i?x0+2:x0-1,y0+(ex==='pain'?0:1),L);return}
  if(ex==='cold'||ex==='half'){pb.set(x0,y0+1,L);pb.set(x0+1,y0+1,L);pb.set(x0,y0+2,e[1]);pb.set(x0+1,y0+2,e[2]);if(dir!=='s')pb.set(i?x0+2:x0-1,y0+1,L);return}
  pb.set(x0,y0,L);pb.set(x0+1,y0,L);
  if(dir==='s'){pb.set(x0+2,y0,L);pb.set(x0+1,y0+1,e[1]);pb.set(x0+1,y0+2,e[2]);pb.set(x0,y0+1,ex==='shock'?Wt:e[0])}
  else{pb.set(i?x0+2:x0-1,y0,L);pb.set(x0,y0+1,i?e[1]:Wt);pb.set(x0+1,y0+1,i?Wt:e[1]);pb.set(x0,y0+2,e[2]);pb.set(x0+1,y0+2,e[1]);if(ex==='shock'){pb.set(x0,y0+1,Wt);pb.set(x0+1,y0+1,Wt)}}
  if(ex==='cry'){pb.set(x0+(i?1:0),y0+3,PK('#a8e8ff'));pb.set(x0+(i?1:0),y0+4,PK('#d8f6ff'))}})}
function eyesBig(pb,sp,cx,cy,k,dir,ex,o){const e=(o.vio?['#3a0c66','#b65cff','#f6dcff']:sp.eye).map(PK),C={L:PK('#1a0c16'),s:PK('#fbf6ff'),w:PK('#ffffff'),i:e[1],p:e[0],j:e[2],l:mixc(sp.skin[2],PK('#1a0c16'),.25)};
 const pat=EYE[ex==='pain'||ex==='closed'?'closed':ex==='cold'||ex==='half'||ex==='sadsmile'?'half':ex==='shock'||ex==='fear'?'shock':o.vio?'glow':'n'];
 const y0=Math.round(cy+.2*k);[[Math.round(cx-4.9*k),false],[Math.round(cx+1.4*k),true]].forEach(([x0,mir])=>{for(let r=0;r<6;r++)for(let c=0;c<6;c++){const ch=pat[r][mir?5-c:c];if(ch!=='.')pb.set(x0+c,y0+r,C[ch])}
  if(ex==='cry'||ex==='sadsmile'||ex==='fear'){const tx=x0+(mir?1:4);for(let t=0;t<5;t++)pb.set(tx,y0+6+t,t%2?PK('#d8f6ff'):PK('#8ad8ff'))}});
 if(ex==='pain'){pb.set(cx+5.8*k,cy-1*k,PK('#bfeaff'));pb.set(cx+5.8*k,cy-1*k+1,PK('#8ad8ff'))}}
function brows(pb,sp,cx,cy,k,ex){const c=sp.hair[3],y=Math.round(cy-1.3*k);const sl=ex==='angry'||ex==='pain'?1:ex==='worry'||ex==='cry'||ex==='fear'||ex==='sadsmile'?-1:0;
 for(let i=0;i<5;i++){pb.set(cx-5*k+i,y+(sl?Math.round((i-2)*sl*.5):0),c);pb.set(cx+1.6*k+i,y+(sl?Math.round((2-i)*sl*.5):0),c)}}
function mouth(pb,sp,cx,cy,k,dir,ex,big){const D=PK('#4a1418'),T=PK('#ffffff'),lc=sp.skin[3];
 if(!big){const x=dir==='s'?Math.round(cx+r6(k)):Math.round(cx-.5),y=Math.round(cy+4.6*k);
  if(ex==='grin'){pb.set(x-1,y,T);pb.set(x,y,T);pb.set(x+1,y,T);pb.set(x,y+1,D)}else if(ex==='pain'||ex==='shock'||ex==='fear'){pb.set(x,y,D);pb.set(x,y+1,D)}else pb.set(x,y,lc);return}
 const x=Math.round(cx-.5),y=Math.round(cy+8.2*k);
 if(ex==='smile'||ex==='sadsmile'){pb.set(x-2,y-1,lc);for(let i=-1;i<=1;i++)pb.set(x+i,y,lc);pb.set(x+2,y-1,lc)}
 else if(ex==='grin'){const m=new MK(pb.w,pb.h);m.poly([[x-4,y-1],[x+5,y-1],[x+3,y+3],[x-2,y+3]]);fill(pb,m,D);for(let i=-3;i<=4;i++)pb.set(x+i,y-1,T);pb.set(x,y+2,PK('#d8505a'));pb.set(x+1,y+2,PK('#d8505a'))}
 else if(ex==='shock'||ex==='fear'){const m=new MK(pb.w,pb.h);m.ell(x+.5,y+1,1.8,2);fill(pb,m,D);pb.set(x,y+2,PK('#c84a52'))}
 else if(ex==='pain'||ex==='angry'){for(let i=-3;i<=3;i++){pb.set(x+i,y,T);pb.set(x+i,y+1,T);pb.set(x+i,y-1,D);pb.set(x+i,y+2,D)}for(let i=-2;i<=2;i+=2)pb.set(x+i,y+1,PK('#c8c8d0'))}
 else if(ex==='cry'){pb.set(x-1,y+1,lc);pb.set(x,y,lc);pb.set(x+1,y,lc);pb.set(x+2,y+1,lc)}
 else{for(let i=-1;i<=1;i++)pb.set(x+i,y,lc)}
 if(sp.hs==='haru'||sp.hs==='kuro'){}
 pb.set(cx+.6*k,cy+5.6*k,sp.skin[2]);pb.set(cx+.6*k,cy+5.6*k+1,sp.skin[2])}
const r6=k=>4.2*k;

/* ---------- personagem completo ---------- */
 // Mantém os mesmos moldes de corpo, poses, recortes de cabelo e pontos de apoio.
 function finishHead(pb,sp,cx,cy,r,dir,ex,o={}){
  drawHead(pb,sp,cx,cy,r,dir,ex,o);
  const m=new MK(pb.w,pb.h),k=r/6.5;
  (HAIR[sp.hs]||HAIR.ped)(m,cx,cy,k,dir,'front');
  const x=Math.round(cx),y=Math.round(cy+.6*k),side=dir==='s';
  const [light,mid,low,dark]=sp.hair;
  const lock=(u,v,c)=>{if(m.has(x+u,y+v))pb.set(x+u,y+v,c)};
  // Mechas ancoradas na cabeça, sem ruído que mude a cada passo.
  const streaks={
   hakkai:[[-6,-5,3],[-3,-7,4],[1,-6,3],[4,-5,3]],
   haru:[[-6,-5,2],[-3,-6,3],[1,-6,2],[4,-5,2]],
   kuro:[[-5,-5,3],[-1,-6,3],[3,-5,3]],
   jinichi:[[-5,-6,3],[-2,-9,4],[2,-8,4],[5,-6,3]],
   lucios:[[-5,-5,2],[-2,-6,3],[2,-6,3]]
  };
  for(const [u,v,len] of streaks[sp.hs]||[[-4,-5,2],[-1,-6,2],[3,-5,2]]){
   const a=u-(side?1:0),sl=u<0?-1:1;
   for(let j=0;j<len;j++)lock(a+sl*(j>>1),v+j,mixc(mid,low,.62));
   lock(a-sl,v,light);lock(a-sl,v+1,mixc(light,mid,.48))
  }
  if(dir==='u'||['pain','closed','cry','shock','fear'].includes(ex))return;
  const [iris,tone,lit]=(o.vio?['#43136a','#a345ed','#efbaff']:sp.eye).map(PK);
  const lid=PK('#241527'),white=PK('#fff7ea');
  const put=(u,v,c)=>{if(pb.get(x+u,y+v))pb.set(x+u,y+v,c)};
  for(const sign of side?[1]:[-1,1]){
   const p=(u,v,c)=>put(sign*u,v,c);
   const narrow=ex==='cold'||ex==='half';
   p(2,0,lid);p(3,0,lid);p(4,0,lid);
   p(2,1,side?white:iris);p(3,1,side?iris:tone);p(4,1,side?tone:white);
   if(!narrow){if(sp.hs==="hakkai"){p(3,1,side?iris:PK("#e99b48"));p(4,1,side?PK("#e99b48"):white)}p(2,2,side?sp.skin[1]:tone);p(3,2,side?tone:lit);p(4,2,side?lit:sp.skin[1])}
   if(!m.has(x+sign*4,y-1))p(4,-1,dark);
   if(!m.has(x+sign*3,y-1))p(3,-1,mixc(dark,lid,.6));
   if(!side)p(4,3,mixc(sp.skin[1],PK('#cd5a56'),.36))
  }
  if(ex==='n'||!ex){put(side?4:-1,4,PK('#934d41'));put(side?5:0,4,sp.skin[3])}
 }
 function tailor(pb,sp,B,cx,top,hip,dir,m){
  outfit(pb,sp,B,cx,top,hip,dir,m);
  const seam=mixc(sp.top[0],PK('#b3c9ff'),.19);
  function stitch(u,v,c){
   const x=Math.round(cx+u),y=Math.round(top+v);
   if(m.has(x,y))pb.set(x,y,c)
  }
  if(dir==='u'){
   for(const sign of [-1,1]){
    stitch(2*sign,2,sp.top[0]);stitch(3*sign,2,sp.top[0]);
    stitch(3*sign,hip-top-1,sp.top[2])
   }
  }else if(dir==='d'&&['blazer','girl','open','coat'].includes(sp.out)){
   for(const sign of [-1,1]){
    stitch(3*sign,1,sp.shirt[1]);stitch(3*sign,2,seam);
    stitch(3*sign,3,sp.top[0]);stitch(2*sign,4,sp.top[0])
   }
   if(sp.out==='blazer'){
    stitch(0,2,sp.acc[0]);stitch(0,3,sp.acc[2]);stitch(0,4,sp.acc[1]);
    stitch(3,5,PK('#ffe4a3'));stitch(4,5,PK('#c7894c'))
   }
  }else if(dir==='d'&&sp.out==='tank'){
   for(const sign of [-1,1]){
    stitch(3*sign,2,sp.top[0]);stitch(2*sign,3,sp.top[0]);
    stitch(2*sign,6,sp.top[2]);stitch(3*sign,6,sp.top[2])
   }
  }
 }
 function fabric(pb,m,R,o={}){
  return paint(pb,m,R,{...o,dither:false})
 }
 function contour(pb){
  const src=pb.d.slice();outline(pb);
  for(let i=0;i<src.length;i++){
   if(src[i]||!pb.d[i])continue;
   const top=src[i+pb.w],left=src[i+1];
   pb.d[i]=top||left?mixc(pb.d[i],PK('#343052'),.28):mixc(pb.d[i],PK('#130e21'),.6)
  }
 }
function buildChar(id,dir,pn,f,v){const sp=SPEC[id],B=BLD[sp.b],pb=new PB(FW,FH),cx=16,p=POSE(pn,f,dir),M=()=>new MK(FW,FH);
 const necro=v.includes('n'),vio=v.includes('v'),dirty=v.includes('d'),band=v.includes('b'),side=dir==='s',back=dir==='u';
 const ex=p.ex||(v.includes('c')?'cry':v.includes('f')?'fear':v.includes('p')?'pain':v.includes('h')?'half':sp.ex);
 if(p.crouch)return buildCrouch(sp,B,dir,ex,v);
 const hip=FY-B.leg,top=hip-B.tor+p.bob,ln=p.lean,hcx=cx+ln*1.2,hcy=top-B.r-.4+(p.hy||0);
 const strain=id==='hakkai'&&vio&&v.includes('w')?Number(v[v.indexOf('w')+1]):0;
 const armR=necro?SKN:sp.out==='tank'?sp.skin:sp.top;
 const fL=side?[cx-.5+p.L[0],FY+p.L[1]]:[cx-3+p.L[0],FY+p.L[1]],fR=side?[cx+.5+p.R[0],FY+p.R[1]]:[cx+3+p.R[0],FY+p.R[1]];
 const hL=side?[cx-.6,hip]:[cx-2.4,hip],hR=side?[cx+.6,hip]:[cx+2.4,hip];
 const sL=side?[cx-1+ln,top+2]:[cx-B.sh-.2+ln,top+1.8],sR=side?[cx+1+ln,top+2]:[cx+B.sh+.2+ln,top+1.8];
 const aL=side?[cx-.4+ln+p.hl[0],hip-.5+p.hl[1]]:[sL[0]-1.1+p.hl[0],hip-.4+p.hl[1]],aR=side?[cx+1.2+ln+p.hr[0],hip-.5+p.hr[1]]:[sR[0]+1.1+p.hr[0],hip-.4+p.hr[1]];
 const leg=(h,ft,far)=>{const ank=[ft[0],ft[1]-1.4],m=M();
  if(sp.out==='girl'){m.cap(h[0],h[1],ank[0],ank[1],B.lr,B.lr*.85);fabric(pb,m,far?dkR(sp.skin):sp.skin,{nohi:true});const s=M();s.cap(lerp(h[0],ank[0],.5),lerp(h[1],ank[1],.5),ank[0],ank[1],B.lr*.95,B.lr*.85);fabric(pb,s,far?dkR(sp.sock):sp.sock)}
  else{m.cap(h[0],h[1],ank[0],ank[1],B.lr,B.lr*.86);fabric(pb,m,far?dkR(sp.pants):sp.pants,{cast:far?null:SEP});if(!side)for(let y=Math.round(h[1]+2);y<ank[1]-1;y+=3)pb.set(ft[0]+(ft[0]<cx?1:-1),y,dk(sp.pants[1],.8))}
  const s=M();if(side)s.ell(ft[0]+1.3,ft[1]-.7,2.7,1.5);else s.ell(ft[0],ft[1]-.7,2.2,1.6);fabric(pb,s,far?dkR(sp.shoe):sp.shoe)};
 const arm=(s,h,far,sg)=>{const el=side?[(s[0]+h[0])/2-.8,(s[1]+h[1])/2+.6+(p.elbow||0)]:[(s[0]+h[0])/2+sg*.9,(s[1]+h[1])/2+.3];const m=M();m.cap(s[0],s[1],el[0],el[1],B.ar*1.05,B.ar);m.cap(el[0],el[1],h[0],h[1],B.ar,B.ar*.82);
  fabric(pb,m,far?dkR(band?BAND:armR):band?BAND:armR,{cast:SEP});
  if(band){/* bandagens negras até os ombros, runas violeta que pulsam (B = acesas) */const rc=PK(v.includes('B')?'#f0d0ff':'#9a4ae0');for(let t=.1;t<1;t+=.22){const a=t<.5?t*2:(t-.5)*2,P1=t<.5?s:el,P2=t<.5?el:h;pb.set(P1[0]+(P2[0]-P1[0])*a,P1[1]+(P2[1]-P1[1])*a,rc)}m.each((x,y)=>{if((x+y*3)%7===0&&pb.get(x,y)>>>24)pb.set(x,y,BAND[2])})}
  else if(necro){const vc=PK(v.includes('q')?'#ffffff':'#f4c4ff');for(let t=.12;t<1;t+=.18){const a=t<.5?t*2:(t-.5)*2,P1=t<.5?s:el,P2=t<.5?el:h;pb.set(P1[0]+(P2[0]-P1[0])*a+((t*10|0)%2?.5:-.5),P1[1]+(P2[1]-P1[1])*a,vc)}const st=M();st.ell(s[0],s[1]-.2,B.ar*1.3,B.ar*.9);st.cut((x,y)=>y>s[1]+.6&&((x|0)%2));fabric(pb,st,far?dkR(sp.top||UNI.top):sp.top||UNI.top)}
  else if(sp.out!=='tank'&&sp.out!=='tactical'&&!band){pb.set(h[0]-.5,h[1]-1.6,sp.shirt[1])}
  if(sp.out==='tactical'){const b=M();b.cap(lerp(el[0],h[0],.35),lerp(el[1],h[1],.35),lerp(el[0],h[0],.85),lerp(el[1],h[1],.85),B.ar*1.08);fabric(pb,b,far?dkR(sp.cloth):sp.cloth)}
  // O desgaste começa nos dedos, sobe ao pulso e alcança o cotovelo.
  if(strain>1){
   const k=strain===2?.52:0,x=lerp(el[0],h[0],k),y=lerp(el[1],h[1],k),u=M();
   u.cap(x,y,h[0],h[1],B.ar,B.ar*.82);fabric(pb,u,far?dkR(SKN):SKN,{cast:SEP});
   lineP(pb,x,y,h[0],h[1],PK('#ffdfff'));
   if(strain===3)pb.set(lerp(x,s[0],.43),lerp(y,s[1],.43),PK('#db8dfa'))
  }
  const hm=M();hm.ell(h[0],h[1],1.6*B.ar/1.9,1.6*B.ar/1.9);fabric(pb,hm,id==='jinichi'?RMP('#6a5a4c','#43382e','#2c241e','#16110d'):necro||strain?SKN:far?dkR(sp.skin):sp.skin,{nohi:true});
  if(strain)pb.set(h[0],h[1],PK('#ffe5ff'))};
 const torso=()=>{const m=M();if(side){m.poly([[cx-3.6+ln,top],[cx+3.4+ln,top],[cx+3+ln*.4,hip+1],[cx-3.2+ln*.4,hip+1]]);m.ell(cx+ln,top+1.6,3.7,2.2);if(sp.out==='coat')m.poly([[cx-3.4,hip],[cx+3.2,hip],[cx+3.4,hip+4],[cx-3.6,hip+4]])}
  else{m.poly([[cx-B.sh+ln,top+.4],[cx+B.sh+ln,top+.4],[cx+B.wa,hip+1],[cx-B.wa,hip+1]]);m.ell(cx-B.sh+1.6+ln,top+1.6,1.9,1.7);m.ell(cx+B.sh-1.6+ln,top+1.6,1.9,1.7);if(sp.out==='coat')m.poly([[cx-B.wa,hip],[cx+B.wa,hip],[cx+B.wa+1,hip+4],[cx-B.wa-1,hip+4]])}
  fabric(pb,m,sp.top,{cast:SEP});tailor(pb,sp,B,cx+ln,top,hip,dir,m)};
 const head=()=>{const n=M();n.rect(hcx-1.5,top-2.2,3,3);fabric(pb,n,dkR(sp.skin,.86),{nohi:true});finishHead(pb,sp,Math.round(hcx*2)/2,hcy,B.r,dir,ex,{vio,dirty});sp.details?.(pb,sp,hcx,hcy,dir)};
 if(side){arm(sL,aL,true,-1);leg(hL,fL,true);if(sp.out==='girl')skirt(pb,sp,B,cx,hip,dir);leg(hR,fR,false);torso();if(sp.out==='girl')skirt(pb,sp,B,cx,hip,dir);head();if(!sp.noArmR)arm(sR,aR,false,1)}
 else{if(back&&sp.hs==='lucios'){}leg(hL,fL,false);leg(hR,fR,false);torso();if(sp.out==='girl')skirt(pb,sp,B,cx,hip,dir);arm(sL,aL,false,-1);if(!sp.noArmR)arm(sR,aR,false,1);head()}
 if(sp.umb&&pn!=='atk1'){const u=M(),ux=side?cx+1:cx+5,uy=top-19;u.ell(ux,uy,11,5.2);u.cut((x,y)=>y>uy+1.2);fabric(pb,u,RMP('#8a8e9a','#5e626e','#40434e','#24262e'));const h2=M();h2.rect(ux,uy+1,1,14);fill(pb,h2,PK('#2a2a30'))}
 ART.wardrobe(pb,id,dir,cx+ln,top,hip);
 contour(pb);
 if(necro){const g=PK(v.includes('q')?'#ffffff':'#e8b4ff');for(const a of side?[aR]:[aL,aR]){pb.set(a[0],a[1]-2,g)}}
 const frame=ART.relief(pb.canvas());frame.grip=[aR[0]-cx,aR[1]-FY];return frame}
function outfit(pb,sp,B,cx,top,hip,dir,tm){const side=dir==='s',back=dir==='u',M=()=>new MK(FW,FH),D=sp.top[3],o=sp.out;if(o==='tee'){if(!back&&!side){const n=M();n.ell(cx,top+.2,2.4,1.4);fabric(pb,n,sp.skin,{nohi:true})}lineP(pb,cx-B.wa,hip-.5,cx+B.wa,hip-.5,D);return}
 if(o==='blazer'||o==='girl'||o==='open'||o==='coat'){
  if(back){lineP(pb,cx,top+1.5,cx,hip,dk(sp.top[1],.72));const c=M();c.ell(cx,top+.2,2.6,1.2);fabric(pb,c,sp.shirt,{nohi:true});return}
  if(side){const c=M();c.poly([[cx+1,top],[cx+3.6,top],[cx+3,top+3]]);fabric(pb,c,sp.shirt);if(o==='blazer'){lineP(pb,cx+3,top+1.5,cx+3,top+6,sp.acc[1])}if(o==='girl'){pb.set(cx+3.2,top+1.5,sp.acc[1]);pb.set(cx+3.8,top+2.2,sp.acc[2])}if(o==='open'){const s=M();s.poly([[cx+1.5,top+1],[cx+3.4,top+1],[cx+3,hip+1.5],[cx+1.2,hip+1.5]]);fabric(pb,s,sp.shirt)}return}
  if(o==='open'){const s=M();s.poly([[cx-2.2,top],[cx+2.2,top],[cx+2.4,hip+2],[cx-2.4,hip+2]]);fabric(pb,s,sp.shirt);lineP(pb,cx-2.6,top+.5,cx-2.6,hip+1,D);lineP(pb,cx+2.6,top+.5,cx+2.6,hip+1,D);pb.set(cx,top+3,PK('#c8c8d8'));return}
  const v=M();v.poly([[cx-2.4,top-.2],[cx+2.4,top-.2],[cx,top+(o==='girl'?3.4:4.6)]]);fabric(pb,v,sp.shirt,{nohi:true});
  lineP(pb,cx-2.6,top+.2,cx-.4,top+5.4,D);lineP(pb,cx+2.6,top+.2,cx+.4,top+5.4,D);
  if(o==='blazer'){const t=M();t.cap(cx,top+1.6,cx,top+6.8,.75,.95);t.ell(cx,top+1.3,1.1,.9);fabric(pb,t,sp.acc);pb.set(cx+1.6,top+6.4,PK('#e8c050'));pb.set(cx+1.6,hip-1.2,PK('#e8c050'));lineP(pb,cx-B.wa+1.5,top+6.6,cx-B.wa+3,top+6.6,D)}
  if(o==='girl'){const b=M();b.poly([[cx-2.6,top+.6],[cx,top+1.8],[cx-2.6,top+3]]);b.poly([[cx+2.6,top+.6],[cx,top+1.8],[cx+2.6,top+3]]);fabric(pb,b,sp.acc);pb.set(cx,top+1.8,sp.acc[3])}
  if(o==='coat'){lineP(pb,cx,top+3,cx,hip+3,D);pb.set(cx-1,top+5,D);pb.set(cx-1,top+8,D)}
 }
 if(o==='tactical'){if(!back){const pch=M();pch.rect(cx-4,top+3,2.6,2.6);pch.rect(cx+1.4,top+3,2.6,2.6);if(side){pch.d.fill(0);pch.rect(cx+1,top+3,2.4,3)}fabric(pb,pch,dkR(sp.top,.82))}
  const s=M();if(back)s.poly([[cx+B.sh-1,top],[cx+B.sh+1.4,top],[cx-B.wa+1,hip],[cx-B.wa-1.4,hip-1]]);else if(side)s.poly([[cx-2,top],[cx+.4,top],[cx+3,hip-1],[cx+.6,hip]]);else s.poly([[cx-B.sh,top],[cx-B.sh+2.6,top],[cx+B.wa+.6,hip-1],[cx+B.wa-2,hip+.6]]);fabric(pb,s,sp.cloth);s.each((x,y)=>{if(!s.has(x-1,y)&&(y&1))pb.set(x,y,sp.trim)});
  const sc=M();sc.ell(cx,top+.4,side?2.8:3.8,1.7);fabric(pb,sc,sp.cloth);if(back){const t=M();t.poly([[cx-1.6,top+1],[cx+1.6,top+1],[cx+1,top+9],[cx-1.8,top+8]]);fabric(pb,t,sp.cloth)}
  const bt=M();bt.rect(cx-B.wa,hip-1.2,B.wa*2,1.6);fabric(pb,bt,RMP('#5a4636','#3a2c22','#241a14','#120c08'),{nohi:true});pb.set(cx,hip-.8,sp.trim)}
 if(o==='tank'){if(!back&&!side){const sh=M();sh.ell(cx-B.sh+1.6,top+1.6,2.3,2);sh.ell(cx+B.sh-1.6,top+1.6,2.3,2);fabric(pb,sh,sp.skin);const n=M();n.poly([[cx-2.4,top-.2],[cx+2.4,top-.2],[cx,top+2.6]]);fabric(pb,n,sp.skin,{nohi:true});lineP(pb,cx-3,top+4.6,cx-.6,top+5.2,D);lineP(pb,cx+.6,top+5.2,cx+3,top+4.6,D);pb.set(cx,top+3.4,PK('#d8dce4'));pb.set(cx,top+4.2,PK('#9aa0ac'))}
  else if(side){const sh=M();sh.ell(cx,top+1.6,2.4,2);fabric(pb,sh,sp.skin)}else{const sh=M();sh.ell(cx-B.sh+1.6,top+1.6,2.3,2);sh.ell(cx+B.sh-1.6,top+1.6,2.3,2);fabric(pb,sh,sp.skin);lineP(pb,cx-2,top+3,cx-1,top+7,D);lineP(pb,cx+2,top+3,cx+1,top+7,D)}
  const bt=M();bt.rect(cx-B.wa,hip-1.2,B.wa*2,1.8);fabric(pb,bt,RMP('#5a4636','#3a2c22','#241a14','#120c08'),{nohi:true});if(!back){pb.set(cx,hip-.6,PK('#f2cc58'));pb.set(cx+1,hip-.6,PK('#c89a28'))}}
}
function skirt(pb,sp,B,cx,hip,dir){const m=new MK(FW,FH);if(dir==='s')m.poly([[cx-3.6,hip-1.4],[cx+3.4,hip-1.4],[cx+5,hip+4.6],[cx-4.6,hip+4.6]]);else m.poly([[cx-B.wa-.2,hip-1.4],[cx+B.wa+.2,hip-1.4],[cx+B.wa+1.8,hip+4.6],[cx-B.wa-1.8,hip+4.6]]);fabric(pb,m,sp.skirt,{dither:false});m.each((x,y)=>{if(y>hip&&(x%2===0))pb.set(x,y,dk(pb.get(x,y),.82));if(y===Math.round(hip+2))pb.set(x,y,mixc(pb.get(x,y),PK('#e8b0c0'),.35))})}
function buildCrouch(sp,B,dir,ex,v){const pb=new PB(FW,FH),cx=16,M=()=>new MK(FW,FH),hip=FY-3,top=hip-B.tor+1.5;
 const legs=M();legs.cap(cx-2.6,hip,cx-3.4,hip-4.4,B.lr*1.1);legs.cap(cx+2.6,hip,cx+3.4,hip-4.4,B.lr*1.1);legs.cap(cx-3.4,hip-4.4,cx-3,FY-.5,B.lr);legs.cap(cx+3.4,hip-4.4,cx+3,FY-.5,B.lr);
 const t=M();t.poly([[cx-B.sh+.5,top],[cx+B.sh-.5,top],[cx+B.wa,hip],[cx-B.wa,hip]]);fabric(pb,t,sp.top);
 fabric(pb,legs,sp.out==='girl'?sp.skin:sp.pants,{cast:SEP});if(sp.out==='girl'){const s=M();s.poly([[cx-B.wa-1,hip-2],[cx+B.wa+1,hip-2],[cx+B.wa+2,hip+1.6],[cx-B.wa-2,hip+1.6]]);fabric(pb,s,sp.skirt)}
 const sh=M();sh.ell(cx-3,FY-.6,2.2,1.5);sh.ell(cx+3,FY-.6,2.2,1.5);fabric(pb,sh,sp.shoe);
 const a=M();a.cap(cx-B.sh+.4,top+1.6,cx-1.4,hip-4,B.ar);a.cap(cx+B.sh-.4,top+1.6,cx+1.4,hip-4,B.ar);fabric(pb,a,sp.top,{cast:SEP});const hn=M();hn.ell(cx-1,hip-4,1.5,1.4);hn.ell(cx+1,hip-4,1.5,1.4);fabric(pb,hn,sp.skin,{nohi:true});
 finishHead(pb,sp,cx,top-B.r+.4,B.r,dir==='u'?'u':'d',ex==='n'?'fear':ex,{});contour(pb);return ART.relief(pb.canvas())}
const CHC=new Map();
function charFrame(id,dir,pn,f,v=''){const key=id+'|'+dir+'|'+pn+'|'+f+'|'+v;let c=CHC.get(key);if(!c){c=buildChar(id,dir,pn,f,v);CHC.set(key,c)}return c}

/* ---------- retratos ---------- */
function buildBust(id,ex,v,size){const sp=SPEC[id],pb=new PB(size,size),s=size/48,M=()=>new MK(size,size),cx=size/2,cy=22*s,r=12.6*s;
 const necro=v.includes('n'),vio=v.includes('v'),dirty=v.includes('d');
 const sh=M();sh.poly([[3*s,size],[5*s,41*s],[14*s,36.5*s],[34*s,36.5*s],[43*s,41*s],[45*s,size]]);paint(pb,sh,sp.out==='tank'?sp.skin:sp.top);
 const arms=M();arms.ell(6*s,45*s,5.4*s,7*s);arms.ell(42*s,45*s,5.4*s,7*s);
 if(necro){paint(pb,arms,SKN,{cast:SEP});const vc=PK(v.includes('q')?'#ffffff':'#f4c4ff');for(let y=40*s;y<size;y+=1){pb.set(5*s+((y|0)%3===0?1:0),y,vc);pb.set(43*s-((y|0)%3===0?1:0),y,vc)}}
 else if(sp.out==='tank')paint(pb,arms,sp.skin,{cast:SEP});else paint(pb,arms,sp.top,{cast:SEP});
 const o=sp.out;
 if(o==='tank'){const t=M();t.poly([[15*s,size],[17*s,40*s],[31*s,40*s],[33*s,size]]);paint(pb,t,sp.top);pb.set(cx,43*s,PK('#d8dce4'));pb.set(cx,44*s,PK('#9aa0ac'))}
 else if(o==='tactical'){const c=M();c.poly([[8*s,38*s],[16*s,36*s],[36*s,size],[28*s,size]]);paint(pb,c,sp.cloth);c.each((x,y)=>{if(!c.has(x-1,y)&&(y&1))pb.set(x,y,sp.trim)});const sc=M();sc.ell(cx,37*s,9*s,3.4*s);paint(pb,sc,sp.cloth)}
 else{const vv=M();vv.poly([[18*s,35.5*s],[30*s,35.5*s],[cx,46*s]]);paint(pb,vv,sp.shirt,{nohi:true});if(o==='blazer'||o==='open'){if(o==='blazer'){const t=M();t.cap(cx,38*s,cx,size,1.4*s,1.8*s);t.ell(cx,38*s,2*s,1.6*s);paint(pb,t,sp.acc)}else{const s2=M();s2.rect(19*s,40*s,10*s,8*s);paint(pb,s2,sp.shirt,{nohi:true})}}
  if(o==='girl'){const b=M();b.poly([[cx-6*s,38*s],[cx,40.5*s],[cx-6*s,43*s]]);b.poly([[cx+6*s,38*s],[cx,40.5*s],[cx+6*s,43*s]]);paint(pb,b,sp.acc)}
  lineP(pb,17*s,36*s,cx-1,47*s,sp.top[3]);lineP(pb,31*s,36*s,cx+1,47*s,sp.top[3])}
 const n=M();n.rect(cx-4*s,30*s,8*s,8*s);paint(pb,n,dkR(sp.skin,.84),{nohi:true});
 drawHead(pb,sp,cx,cy,r,'d',ex,{big:true,vio,dirty});
 if(sp.hs==='haru'||sp.hs==='kuro'){const bl=PK('#ff9aa0');for(const x of[cx-8*s,cx-7*s,cx+6*s,cx+7*s])pb.set(x,cy+5.6*s,mixc(pb.get(x,cy+5.6*s)||sp.skin[1],bl,.5))}
 outline(pb);return ART.relief(pb.canvas())}
const BUC=new Map();
function bustFrame(id,ex,v='',size=48){if(id==='hakkai_pj')id='hakkai';if(!SPEC[id])id='ped1';const key=id+ex+v+size;let c=BUC.get(key);if(!c){c=buildBust(id,ex||SPEC[id].ex,v,size);BUC.set(key,c)}return c}

/* =====================================================================
   DRAGÃO — Executor de Aetheria (partes pré-renderizadas)
   ===================================================================== */
const GOLD=RMP('#fff6b8','#f2c232','#b7850e','#6a4606'),BELLY=RMP('#fffbe0','#f8df82','#d4aa3c','#8e6812'),IVORY=RMP('#fffcec','#efe2b2','#c0aa6c','#7a6634'),MEMB=RMP('#ffd27a','#e09a2c','#a8641a','#5e340a');
const scaleTex=R=>(x,y,s)=>{if(s>1)return null;const row=(y/4)|0,cy=y%4,cm=(x+(row%2)*3)%6;if(cy===3&&(cm===2||cm===3))return R[2];if(cy===2&&(cm===1||cm===4))return s===0?R[1]:R[2];return null};
const DRG={};
function dragonInit(){if(DRG.body)return;
 {const pb=new PB(124,84),m=new MK(124,84);m.ell(62,46,46,26);m.ell(36,32,18,15);m.ell(88,32,18,15);m.ell(62,60,32,16);paint(pb,m,GOLD,{tex:scaleTex(GOLD),deep:true});
  const b=new MK(124,84);b.ell(62,56,20,13);b.ell(62,44,14,9);paint(pb,b,BELLY,{deep:true});b.each((x,y)=>{if(y%4===0&&b.has(x,y-1))pb.set(x,y,BELLY[2])});
  for(let i=0;i<9;i++){const x=26+i*9;let y=0;while(y<84&&!m.has(x,y))y++;const s=new MK(124,84);s.poly([[x-3.5,y+4],[x+.5,y-6-(i%2)*2],[x+3.5,y+4]]);paint(pb,s,IVORY)}
  lineP(pb,40,40,48,50,GOLD[3]);lineP(pb,84,40,76,50,GOLD[3]);outline(pb);DRG.body=ART.relief(pb.canvas())}
 DRG.wings=[0,.33,.66,1].map(f=>{const pb=new PB(150,110),sh=[140,74],wr=[84,34-f*20],t=[[6,22-f*22],[10,66-f*14],[42,94-f*6],[90,104],[128,96]];
  const sc=(a,b)=>[(a[0]+b[0])/2+(wr[0]-(a[0]+b[0])/2)*.2,(a[1]+b[1])/2+(wr[1]-(a[1]+b[1])/2)*.2];
  const m=new MK(150,110);m.poly([sh,wr,t[0],sc(t[0],t[1]),t[1],sc(t[1],t[2]),t[2],sc(t[2],t[3]),t[3],sc(t[3],t[4]),t[4]]);paint(pb,m,MEMB,{deep:true});
  for(const ti of t.slice(0,4)){lineP(pb,wr[0],wr[1],(wr[0]+ti[0])/2+3,(wr[1]+ti[1])/2+4,MEMB[3],1);lineP(pb,(wr[0]+ti[0])/2+3,(wr[1]+ti[1])/2+4,ti[0],ti[1],MEMB[2],1)}
  const bn=new MK(150,110);bn.cap(sh[0],sh[1],wr[0],wr[1],5,3.4);for(const ti of t.slice(0,3))bn.cap(wr[0],wr[1],ti[0],ti[1],2.8,.9);paint(pb,bn,GOLD,{tex:scaleTex(GOLD)});
  const cl=new MK(150,110);cl.poly([[wr[0]-2,wr[1]-2],[wr[0]-6,wr[1]-10],[wr[0]+2,wr[1]-3]]);paint(pb,cl,IVORY);outline(pb);return ART.relief(pb.canvas())});
 DRG.heads=[0,1,2,3].map(mo=>{const K=1.35,W2=Math.ceil(64*K),H2=Math.ceil(76*K),pb=new PB(W2,H2),j=mo*3;
  const Mk=()=>{const m=new MK(W2,H2);return{m,ell:(x,y,rx,ry)=>m.ell(x*K,y*K,rx*K,ry*K),poly:a=>m.poly(a.map(q=>[q[0]*K,q[1]*K])),chain:(a,r1,r2)=>m.chain(a.map(q=>[q[0]*K,q[1]*K]),r1*K,r2*K)}};
  const P=(x,y,c)=>pb.set(x*K,y*K,c);
  const hn=Mk();hn.chain([[22,24],[15,15],[9,8],[4,1]],4.2,1);hn.chain([[42,24],[49,15],[55,8],[60,1]],4.2,1);paint(pb,hn.m,IVORY);hn.m.each((x,y)=>{if(y%3===0&&hn.m.has(x+1,y)&&hn.m.has(x-1,y))pb.set(x,y,IVORY[2])});
  const fr=Mk();fr.poly([[15,30],[3,25],[6,33],[1,40],[14,39]]);fr.poly([[49,30],[61,25],[58,33],[63,40],[50,39]]);paint(pb,fr.m,MEMB);
  const jw=Mk();jw.poly([[24,46+j],[40,46+j],[38,56+j],[26,56+j]]);jw.ell(32,56+j,6.4,2.6);paint(pb,jw.m,dkR(GOLD,.82),{tex:scaleTex(dkR(GOLD,.82))});
  if(mo>0){const mi=Mk();mi.poly([[25,48],[39,48],[38,48+j+.5],[26,48+j+.5]]);fill(pb,mi.m,PK('#3c0a06'));if(mo>=2)mi.m.each((x,y)=>{if(Math.abs(x-32*K)<4*K&&y>49*K)pb.set(x,y,PK(mo===3?'#fff2a8':'#ff9f1a'))})}
  const sk=Mk();sk.ell(32,28,15.5,11);sk.poly([[18,24],[46,24],[50,32],[44,41],[20,41],[14,32]]);sk.poly([[22,36],[42,36],[40,50],[24,50]]);sk.ell(32,49,8.4,3.6);paint(pb,sk.m,GOLD,{tex:scaleTex(GOLD),deep:true});
  const cr=Mk();cr.poly([[28,18],[32,7],[36,18]]);cr.poly([[23,20],[25,12],[29,19]]);cr.poly([[35,19],[39,12],[41,20]]);paint(pb,cr.m,IVORY);
  for(const x of[26,30,34,38]){const t=Mk();t.poly([[x-1.2,50],[x,53.5],[x+1.2,50]]);fill(pb,t.m,IVORY[0])}
  if(mo>0)for(const x of[28,32,36]){const t=Mk();t.poly([[x-1.1,46+j],[x,43+j],[x+1.1,46+j]]);fill(pb,t.m,IVORY[1])}
  const br=Mk();br.ell(22,29.5,7.2,3.4);br.ell(42,29.5,7.2,3.4);paint(pb,br.m,tintR(GOLD,'#fffbe0',.25));
  const ch=Mk();ch.poly([[20,38],[26,44],[20,44]]);ch.poly([[44,38],[38,44],[44,44]]);sk.m.each((x,y)=>{if(ch.m.has(x,y))pb.set(x,y,GOLD[2])});
  for(const [x,y] of[[28,46],[29,46],[35,46],[36,46]])P(x,y,GOLD[3]);
  outline(pb);
  const ey=Mk();ey.poly([[16,32.5],[27,31],[25.5,35.5],[17.5,35.2]]);ey.poly([[48,32.5],[37,31],[38.5,35.5],[46.5,35.2]]);fill(pb,ey.m,PK('#1fd876'));ey.m.each((x,y)=>{if(!ey.m.has(x,y-1))pb.set(x,y,PK('#0a6a3a'));else if(!ey.m.has(x,y+2))pb.set(x,y,PK('#9affc8'));else pb.set(x,y,PK('#e4fff0'))});
  return ART.relief(pb.canvas())});
 DRG.seg={};for(const r of[5,6,7,8,9,10,11,12,13]){const s=r*2+8,pb=new PB(s,s),m=new MK(s,s);m.ell(s/2,s/2,r,r*.92);paint(pb,m,GOLD,{tex:scaleTex(GOLD),deep:true});const sp=new MK(s,s);sp.poly([[s/2-2.4,s/2-r+3],[s/2,s/2-r-3],[s/2+2.4,s/2-r+3]]);paint(pb,sp,IVORY);outline(pb);DRG.seg[r]=pb.canvas()}
 DRG.claw={};for(const k of[1,1.6,2.1]){const w=Math.ceil(36*k),h=Math.ceil(32*k),pb=new PB(w,h),M=()=>new MK(w,h);const tl=M();tl.chain([[10*k,13*k],[7*k,22*k],[5*k,29*k]],2.8*k,.6);tl.chain([[18*k,14*k],[18*k,23*k],[18*k,30*k]],2.9*k,.6);tl.chain([[26*k,13*k],[29*k,22*k],[31*k,29*k]],2.8*k,.6);tl.chain([[5*k,9*k],[2*k,14*k],[1.5*k,18*k]],2*k,.5);paint(pb,tl,IVORY,{deep:true});
  const pl=M();pl.ell(18*k,10*k,9.5*k,6.6*k);paint(pb,pl,GOLD,{tex:scaleTex(GOLD),deep:true});for(const x of[10,18,26]){const kn=M();kn.ell(x*k,13*k,2.6*k,2.2*k);paint(pb,kn,tintR(GOLD,'#fffbe0',.2))}outline(pb);DRG.claw[k]=pb.canvas()}
 {const pb=new PB(34,30),m=new MK(34,30);m.poly([[2,15],[16,4],[32,15],[16,27]]);paint(pb,m,GOLD,{tex:scaleTex(GOLD),deep:true});const s=new MK(34,30);s.poly([[16,7],[19,15],[16,24],[13,15]]);paint(pb,s,IVORY);outline(pb);DRG.spade=pb.canvas()}
 STAGE.dragon(DRG);
}
function segAt(r){r=Math.round(clamp(r,5,13));return DRG.seg[r]}
const TUBEC=new Map();
/* tubo contínuo (pescoço/patas): cadeia de cápsulas com escamas, sombreado e contorno; cacheado */
/* chave numérica relativa ao 1º ponto: o mesmo formato em outra posição reaproveita o raster (antes, qualquer
   deslocamento do dragão gerava um tubo novo a cada quadro). Confirmação exata dos pontos evita colisão de hash. */
const TUBK=new Int16Array(64);
function tube(pts,r1,r2,R=GOLD,ridge=false){const bx=Math.round(pts[0][0]),by=Math.round(pts[0][1]),n=pts.length;let hk=(r1*73+r2*131+(ridge?7:0)+n*1009)|0;
 const fx0=pts[0][0],fy0=pts[0][1];for(let i=0;i<n;i++){const a=Math.round(pts[i][0]-fx0),b=Math.round(pts[i][1]-fy0);TUBK[i*2]=a;TUBK[i*2+1]=b;hk=(Math.imul(hk,31)+a*977+b)|0}
 let c=TUBEC.get(hk);if(c&&(c.r1!==r1||c.r2!==r2||c.rg!==ridge||c.k.length!==n*2||c.k.some((v,i)=>v!==TUBK[i])))c=null;
 if(c){ctx.drawImage(c.cv,bx+c.dx,by+c.dy);return}
 {let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const q of pts){x0=Math.min(x0,q[0]);y0=Math.min(y0,q[1]);x1=Math.max(x1,q[0]);y1=Math.max(y1,q[1])}const pad=Math.max(r1,r2)+6;x0=Math.floor(x0-pad);y0=Math.floor(y0-pad);const w=Math.ceil(x1+pad)-x0,h=Math.ceil(y1+pad)-y0;
  const pb=new PB(w,h),m=new MK(w,h),lp=pts.map(q=>[q[0]-x0,q[1]-y0]);m.chain(lp,r1,r2);paint(pb,m,R,{tex:scaleTex(R),deep:true});
  const n=lp.length;for(let i=1;i<n-1;i++){const a=lp[i-1],b=lp[i+1],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,r=lerp(r1,r2,i/(n-1));
   const bx=lp[i][0]+nx*r*.55,by=lp[i][1]+ny*r*.55;for(let k=-2;k<=2;k++){const px=Math.round(bx+dx/L*k),py=Math.round(by+dy/L*k);if(m.has(px,py))pb.set(px,py,BELLY[(k+i)&1?1:2])}
   if(ridge&&i%2===0){const s=new MK(w,h),tx=lp[i][0]-nx*r,ty=lp[i][1]-ny*r;s.poly([[tx+dx/L*2.4,ty+dy/L*2.4],[tx-nx*5,ty-ny*5],[tx-dx/L*2.4,ty-dy/L*2.4]]);paint(pb,s,IVORY)}}
  outline(pb);c={cv:pb.canvas(),x:x0,y:y0,dx:x0-bx,dy:y0-by,r1,r2,rg:ridge,k:Array.from(TUBK.subarray(0,n*2))};if(TUBEC.size>700)TUBEC.clear();TUBEC.set(hk,c)}
 ctx.drawImage(c.cv,c.x,c.y)}
function limb(x1,y1,x2,y2,r1,r2,bend=1){const ex=(x1+x2)/2+(x2>x1?-1:1)*4*bend,ey=(y1+y2)/2-6*bend;STAGE.scales([[x1,y1],[ex,ey],[x2,y2]],r1,r2)}
/* d: {x,y corpo; hx,hy cabeça; mouth 0..1; wing fase; arm:{tx,ty,lift,big}; gone} */
/* sombra de contato: núcleo escuro sob cada pata + mancha larga; a garra erguida projeta sombra que cresce ao descer */
function dragonShadow(d,gy){const a=d.gone?.22:.5,fy=d.y+48+(d.fly?Math.max(0,96-d.y)*0:0);if(d.fly&&d.y<40)return;const k=d.fly?clamp((d.y+40)/140,0,1):1;
 ctx.fillStyle=`rgba(8,4,10,${.26*k})`;ctx.beginPath();ctx.ellipse(d.x,fy-2,150,20,0,0,6.3);ctx.fill();ctx.fillStyle=`rgba(4,2,6,${a*k})`;for(const[dx,ry]of[[-58,5],[58,5],[-46,6],[46,6]]){if(dx===46&&d.arm)continue;ctx.beginPath();ctx.ellipse(d.x+dx,fy+(Math.abs(dx)===46?4:0),20,ry,0,0,6.3);ctx.fill()}
 ctx.fillStyle=`rgba(8,4,10,${.3*k})`;ctx.beginPath();ctx.ellipse(d.x,fy+2,70,9,0,0,6.3);ctx.fill();
 if(d.arm&&!d.gone){const q=1-Math.min(1,d.arm.lift/90);ctx.fillStyle=`rgba(0,0,0,${.25+q*.4})`;ctx.beginPath();ctx.ellipse(d.arm.tx,d.arm.ty,14+q*18,5+q*6,0,0,6.3);ctx.fill()}}
/* articulação mínima: respiração do corpo, balanço do pescoço, asas fora de fase, garras que apertam */
/* garra desenhada por cima dos personagens quando ela pressiona alguém (Voto/despertar) */
function drawClaw(d){const a=d.arm;if(!a||d.gone)return;const big=a.big||1,ck=big>1.8?2.1:big>1.2?1.6:1,c=DRG.claw[ck],tx=a.tx,ty=a.ty-a.lift;ctx.drawImage(c,Math.round(tx-c.width/2),Math.round(ty-c.height*.45))}
function drawDragon(d){dragonInit();const t=G.t&~3,br=d.still?0:Math.sin(t*.045)*2.2,x=d.x,y=d.y+br;d={...d,hx:d.hx+(d.still||d.arm||d.mouth>.3?0:Math.sin(t*.028)*4),hy:d.hy+(d.still?0:Math.sin(t*.05+1)*2.4)+br*.5};
 // cauda
 {const P=[];for(let i=0;i<=6;i++){const u=i/6;P.push([x+34+u*96+Math.sin(t*.03+u*3)*6,y+22-Math.sin(u*Math.PI)*18+u*24])}tube(P,12,5,GOLD,true);const e=P[6];ctx.drawImage(DRG.spade,Math.round(e[0]-6),Math.round(e[1]-15))}
 // asas
 const fl=(Math.sin(d.wing)+1)/2,fr=(Math.sin(d.wing+.45)+1)/2,wi=DRG.wings[Math.min(3,Math.floor(fl*4))],wr=DRG.wings[Math.min(3,Math.floor(fr*4))];
 ctx.drawImage(wi,Math.round(x-26-140),Math.round(y-16-74-fl*3));
 ctx.save();ctx.translate(Math.round(x+26+140),Math.round(y-16-74-fr*3));ctx.scale(-1,1);ctx.drawImage(wr,0,0);ctx.restore();
 // patas traseiras
 limb(x-46,y+10,x-58,y+30,12,9,.6);limb(x+46,y+10,x+58,y+30,12,9,.6);
 {const g=Math.max(0,Math.sin(t*.07))*1.5;ctx.drawImage(DRG.claw[1],Math.round(x-58-18),Math.round(y+26+g-br));ctx.drawImage(DRG.claw[1],Math.round(x+58-18),Math.round(y+26-g-br))}
 /* respiração: o peito expande e a brasa interna pulsa; antes do sopro, a luz sobe pelo pescoço */
 {const inh=d.still?0:(Math.sin(t*.045)+1)/2,sy=1+inh*.035+(d.mouth||0)*.03;ctx.save();ctx.translate(Math.round(x),Math.round(y+30));ctx.scale(1,sy);ctx.drawImage(DRG.body,-62,-76);ctx.restore();if(!d.gone){ctx.globalCompositeOperation='lighter';glow(x,y-6,26+inh*6,'#ff9f1a',.12+inh*.1+(d.mouth||0)*.35);ctx.globalCompositeOperation='source-over'}
  if(!d.still&&!d.gone&&t%46===0)for(const s2 of[-1,1])part({x:d.hx+s2*6,y:d.hy-6,vx:s2*.25,vy:-.5,l:40,L:40,c:pick(['#8d8a94','#6c6873']),s:2,g:-.005})}
 // patas dianteiras
 limb(x-34,y+6,x-46,y+34,10,7);ctx.drawImage(DRG.claw[1],Math.round(x-46-18),Math.round(y+30));
 if(d.arm){const a=d.arm,big=a.big||1,ck=big>1.8?2.1:big>1.2?1.6:1,c=DRG.claw[ck],tx=a.tx,ty=a.ty-a.lift;limb(x+34,y+6,tx,ty-c.height*.3,11,8*Math.min(1.4,big),a.lift>20?1.4:.8);if(!d.gone&&!d.armTop)ctx.drawImage(c,Math.round(tx-c.width/2),Math.round(ty-c.height*.45))}
 else if(!d.gone){limb(x+34,y+6,x+46,y+34,10,7);ctx.drawImage(DRG.claw[1],Math.round(x+46-18),Math.round(y+30))}
 if(d.gone){const sx=x+40,sy=y+16;for(let i=0;i<4;i++){ctx.fillStyle=pick(['#d690ff','#7d22c0','#ffffff']);ctx.fillRect(Math.round(sx+rnd(-6,6)),Math.round(sy+rnd(-4,6)),2,2)}}
 // pescoço (do peito até a cabeça, arqueado)
 {const nx=x,ny=y-4,hx=x+Math.round((d.hx-x)/2)*2,hy=y+Math.round((d.hy-18-y)/2)*2,cxp=(nx+hx)/2,cyp=(ny+hy)/2-10,P=[];for(let i=0;i<=6;i++){const u=i/6,v=1-u;P.push([v*v*nx+2*v*u*cxp+u*u*hx,v*v*ny+2*v*u*cyp+u*u*hy])}STAGE.scales(P,17,11)}
 const hd=DRG.heads[Math.min(3,Math.round((d.mouth||0)*3))];ctx.drawImage(hd,Math.round(d.hx-hd.width/2),Math.round(d.hy-32*1.35));
 ctx.globalCompositeOperation='lighter';for(const s of[-1,1])glow(d.hx+s*14,d.hy+1,16,'#22ff88',.6*(d.eyeA==null?1:d.eyeA));if(d.mouth>.6)glow(d.hx,d.hy+28,28,'#ffd23a',d.mouth*.6);ctx.globalCompositeOperation='source-over'}

/* ---------- veículos ---------- */
function buildCar(col,kind){const K=kind==='van'?1.8:1.65,w=Math.ceil(62*K),h=Math.ceil(31*K),pb=new PB(w,h),R=RMP(col[0],col[1],col[2],col[3]);
 const Mk=()=>{const m=new MK(w,h);return{m,poly:a=>m.poly(a.map(q=>[q[0]*K,q[1]*K])),ell:(x,y,rx,ry)=>m.ell(x*K,y*K,rx*K,ry*K),rect:(x,y,ww,hh)=>m.rect(x*K,y*K,ww*K,hh*K)}};
 const b=Mk();if(kind==='van')b.poly([[4,7],[46,5],[56,11],[57,23],[3,23]]);else b.poly([[3,14],[14,12],[20,5],[40,5],[48,12],[57,14],[57,23],[3,23]]);paint(pb,b.m,R,{deep:true});
 const g=Mk();if(kind==='van'){g.poly([[44,7],[53,12],[44,12]]);g.rect(8,8,30,5)}else{g.poly([[21,7],[29,7],[29,12],[16,12]]);g.poly([[31,7],[39,7],[45,12],[31,12]])}paint(pb,g.m,RMP('#a8c4e0','#4a6488','#2a3a58','#141c30'),{dither:false});g.m.each((x,y)=>{if((x+y)%9===0)pb.set(x,y,PK('#d8ecff'))});
 lineP(pb,4*K,16*K,56*K,16*K,R[2]);lineP(pb,30*K,13*K,30*K,22*K,R[3]);lineP(pb,4*K,19*K,56*K,19*K,dk(R[1],.85));pb.set(34*K,15*K,PK('#e8e8e8'));pb.set(34*K+1,15*K,PK('#e8e8e8'));pb.set(18*K,15*K,PK('#e8e8e8'));
 const bm=Mk();bm.rect(2,21,57,3);paint(pb,bm.m,RMP('#c8ccd4','#8a909a','#5a606a','#2a2e36'));
 for(const wx of[14,46]){const wh=Mk();wh.ell(wx,23.5,5.4,5.4);fill(pb,wh.m,PK('#141418'));const hb=Mk();hb.ell(wx,23.5,2.6,2.6);paint(pb,hb.m,RMP('#e8ecf4','#aab0bc','#6a707e','#2a2e36'))}
 for(let i=0;i<3;i++){pb.set(56.5*K,(14+i)*K,PK('#fff6c8'));pb.set(3*K,(14+i)*K,PK('#ff4a3a'))}outline(pb);return pb.canvas()}
const CARS=[];function carsInit(){if(CARS.length)return;for(const [c,k] of[[['#ff9a8a','#c8423a','#8a2424','#4a1010'],'s'],[['#a8c4ff','#4a64a8','#2a3a6a','#141c38'],'s'],[['#f4f4f0','#c8c8c4','#8a8a88','#4a4a4a'],'van'],[['#5a5a62','#33333a','#1e1e24','#0e0e12'],'s'],[['#c8e090','#7a9a3a','#4a6420','#24320e'],'s'],[['#ffe08a','#d8a828','#8e6a12','#4a3606'],'s']])CARS.push(buildCar(c,k))}
