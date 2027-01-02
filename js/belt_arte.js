/* Belt, da acrópole ao porto. As mesmas curvas recortam a água e o chão caminhável.
   Só o cenário fixo é pintado na montagem. Atores e vegetação entram na ordem de profundidade. */
const BeltArte=(()=>{
 const {round:R,abs,sin,cos,PI}=Math;
 const {rect,oval,line,stamp,plant,shadow,pattern}=Psico;
 const stairs=[572,1050,1896],bridges=[[342,80],[1050,118],[1770,88]];
 const east=1440,pass=868;
 function coast(x){
  return R(1052+23*sin(x*.006+.8)+14*cos(x*.011)+14*sin(x*.002))
 }
 function south(x){return coast(x)+151+R(15*sin(x*.008+.8))}
 function stream(y){return R(east+20*sin((y-pass)/89)+14*sin((y-pass)/53))}
 // A largura da cabeceira inclui a projeção de todas as bicas da usina.
 function west(y){return stream(y)-45-R(65*clamp((674-y)/71,0,1))}
 function eastBank(y){return stream(y)+45}
 function path(points){
  const p=new Path2D();p.moveTo(...points[0]);
  for(let i=1;i<points.length;i++)p.lineTo(...points[i]);
  return p
 }
 function ribbon(horizontal,start,end,a,b){
  const p=new Path2D();
  for(let i=start;i<=end;i++)horizontal?p.lineTo(i,a(i)):p.lineTo(a(i),i);
  for(let i=end;i>=start;i--)horizontal?p.lineTo(i,b(i)):p.lineTo(b(i),i);
  p.closePath();return p
 }
 function make({W,H,PORT,VALVE,relays}){
  const [bg,g]=mkC(W,H),[mask,m]=mkC(W,H),rand=prng(183721),rn=n=>Math.floor(rand()*n);
  const s={bg,solids:[],props:[],lights:[],smoke:[],leaves:[],falls:[],ponds:[],fronts:[],W,H};
  const b=(x,y,w,h,c)=>rect(g,x,y,w,h,c),dot=(x,y,w,h,c)=>oval(g,x,y,w,h,c);
  const solid=(x,y,w,h)=>s.solids.push({x,y,w,h});
  const add=(k,x,y,w,bw=0,bh=0,flip=false)=>plant(s,k,x,y,w,bw,bh,flip);
  const cut=(p,colour='#000')=>{m.fillStyle=colour;m.fill(p)};
  function clip(p,paint){g.save();g.clip(p);paint();g.restore()}
  function fill(p,c){g.fillStyle=c;g.fill(p)}
  function stroke(p,c,w){g.strokeStyle=c;g.lineWidth=w;g.stroke(p)}
  function fade(x,y,w,h,...colors){
   const gradient=g.createLinearGradient(x,y,x,y+h);
   colors.forEach((c,i)=>gradient.addColorStop(i/(colors.length-1),c));b(x,y,w,h,gradient)
  }
  function paving(w,h,colors,grout,shine){
   const [c,z]=mkC(10*w,12*h);
   rect(z,0,0,c.width,c.height,grout);
   for(let j=0;j<12;j++)for(let i=-1;i<10;i++){
    const x=i*w+(j%2?w/2:0),y=h*j;
    rect(z,x+1,y+1,w-1,h-1,colors[rn(colors.length)]);
    rect(z,x+1,y+1,w-1,1,shine);rect(z,x+1,y+1,1,h-1,'#fff0bc29');
    for(let k=0;k<7;k++)rect(z,x+rn(w-4)+1,y+rn(h-2)+1,1+rn(4),1,k%2?'#fff1ca29':'#29194115')
   }
   return g.createPattern(c,'repeat')
  }
  const stone=paving(20,11,['#b9a398','#c2aa9b','#b6a097','#bda59a','#af9c95'],'#938489','#e0c3a7');
  const mauve=paving(17,10,['#9b8a91','#9d8b91','#93848c','#9a8a8e'],'#7a6c7e','#beaaaa');
  const grey=paving(26,14,['#837f90','#858597','#8e8795','#898092'],'#62647b','#aba6ab');
  const brick=paving(15,8,['#b8775e','#b57c63','#b57960','#c1846b'],'#8b5958','#e2a17b');
  const deck=paving(54,8,['#a97251','#b0795b','#9c6a52','#b37e59'],'#583a42','#d39f6e');
  const wall=paving(25,12,['#827181','#82747b','#8e797b','#8a7780'],'#514961','#b39b90');
  const [lawn,lg]=mkC(194,156);
  rect(lg,0,0,194,156,'#588654');
  for(let i=0;i<6500;i++)rect(lg,rn(194),rn(156),2+rn(4),1+rn(3),['#d2da644f','#285c5066','#72be6a63','#1841464c','#fff49431'][i%5]);
  const grass=g.createPattern(lawn,'repeat');
  function walk(points,width,tone=stone){
   const p=path(points);
   for(const [k,c]of [[10,'#4532488a'],[7,'#f0d19c'],[4,'#887271'],[0,tone]])stroke(p,c,k+width)
  }
  function rail(x,X,y){
   b(x,y-5,X-x,8,'#403248');b(x,y-5,X-x,3,'#c8a479');b(x,y-5,X-x,1,'#fee6a6');
   for(let i=x;i<X;i+=7){
    b(i,y-20,2,16,'#322b46');b(i,y-19,1,13,'#847077')
   }
   for(const a of [13,20]){b(x,y-a,X-x,3,'#353049');b(x,y-a,X-x,1,'#dfa968')}
   for(let i=x;i<X;i+=42){
    b(i-2,y-24,6,23,'#332842');b(i-1,y-24,3,22,'#907074');
    b(i-3,y-25,8,4,'#6f4745');b(i-2,y-25,6,2,'#fcc776')
   }
  }
  function tree(k,x,y,w=100){
   add(k,x,y,w,k==='bosque'?R(w*.45):R(w*.21),9,rn(2)===1);
   s.leaves.push([x,y,k])
  }
  function garden(x,y,rx,ry){
   const p=new Path2D();p.ellipse(x,y,rx,ry,0,0,PI*2);
   stroke(p,'#372a4277',10);stroke(p,'#ffe5b6',6);stroke(p,'#7f6e69',3);fill(p,grass);
   for(let i=0;i<rx*.75;i++){
    const a=rand()*PI*2,u=R(x+cos(a)*(rx-7)),v=R(y+sin(a)*(ry-5));
    b(u,v,3,3,'#275c52');b(u-1,v-1,3,2,['#ffeab5','#ffab87','#eca5bd'][rn(3)])
   }
  }
  function lamp(x,y){add('lamp',x,y,25,9,5);s.lights.push([x,y-35,62,'#ffbb62'])}
  function building(k,x,y,w,depth,door=x){
   const p=add(k,x,y,w,w-5,depth);s.fronts.push(p);
   const d=R(w/2);
   b(x-d-3,y-4,w+6,11,'#392d4360');b(x-d,y+3,w,2,'#ebc499');
   for(let i=0;i<3;i++){
    b(door-23-i*2,y+i*3,46+i*4,3,'#6c5661');b(door-23-i*2,y+i*3,46+i*4,1,'#efd49b')
   }
   s.lights.push([door,y-25,58,'#ffc467']);
   for(const sign of [-1,1])s.lights.push([x+R(w*.32*sign),y-R(p.sh*.35),R(w*.32),'#ffb352']);
   return p
  }
  function pond(x,y,rx,ry){
   const p=new Path2D();p.ellipse(x,y,rx,ry,0,0,PI*2);
   s.ponds.push({x,y,rx,ry,clip:p});
   stroke(p,'#42294798',14);stroke(p,'#e4c49f',10);stroke(p,'#71596a',6);
   fill(p,'#123954');cut(p);m.lineWidth=9;m.strokeStyle='#000';m.stroke(p);
   clip(p,()=>{
    fade(x-rx,y-ry,rx*2,ry*2,'#112b4d','#1d888e','#48bba7','#1e6f7e');
    for(let i=0;i<rx*6;i++)b(x-rx+rn(rx*2),y-ry+rn(ry*2),rn(9)+1,1,i%3?'#8fffed40':'#0a294c47')
   })
  }
  // Falésias recortadas sobre o céu. A cornija também define o fim do piso ao sul.
  const skyline=PsicoAtlas.sky[2];
  b(0,0,W,H,'#549792');
  if(skyline.width){
   g.drawImage(skyline,0,0,W,666);g.drawImage(skyline,0,1060,W,600)
  }
  const edge=x=>R(1564+22*cos((x-270)/97)-24*sin(x/183)+9*sin(x/45));
  const island=ribbon(true,24,W-24,x=>157+R(11*sin(x*.02)),edge);
  for(let x=21;x<W-18;x+=76)stamp(g,'penhasco',x,edge(x)+72+rn(32),112+rn(26),!!rn(2));
  fill(island,stone);cut(island,'#fff');
  m.fillStyle='#000';m.fillRect(0,0,W,185);
  for(let x=0;x<W;x+=4){
   b(x,edge(x)-4,4,6,'#4b3a48');b(x,edge(x)-5,4,3,'#b39580');b(x,edge(x)-6,4,1,'#ffe6a2')
  }
  g.lineJoin='round';g.lineCap='butt';
  // Faixas de fundo variam em altura para dar continuidade ao casario no alto.
  g.save();g.globalAlpha=.76;
  for(let x=78;x<W+90;x+=183+rn(50))stamp(g,'torres',x,174+rn(35),245+rn(62),!!rn(2));
  g.restore();
  for(let x=30;x<W+35;x+=55+rn(45)){
   stamp(g,x<610?(x%3?'bosque':'bordo'):x>1470?'cipreste':x%2?'ipe':'bosque',x,202+rn(41),85+rn(48),!!rn(2))
  }
  b(24,207,2136,267,mauve);
  b(24,211,595,263,grass);b(1510,214,650,260,grey);
  walk([[50,325],[185,323],[328,385],[462,354],[718,352]],48);
  walk([[173,328],[168,426],[303,430],[525,385],[572,488]],40);
  walk([[714,352],[980,360],[1170,360],[1432,360],[1530,369],[1648,375],[1901,366],[2099,377]],79,stone);
  walk([[1896,404],[1896,493]],59,brick);
  walk([[1050,281],[1050,495]],149,stone);
  Psico.mosaic(g,1050,375,117,75,'#e6c180');
  for(const [x,y,w,h] of [[783,436,101,31],[1317,438,96,30],[430,430,65,29]])garden(x,y,w,h);
  for(let i=0;i<4;i++){b(934+i*5,297+i*4,232-i*10,4,'#705967');b(934+i*5,297+i*4,232-i*10,2,'#e5d1ac')}
  building('greenhouse',205,284,256,115);building('loggia',467,265,218,98);
  building('cantina',708,290,244,114,772);
  building('books',880,291,124,113);
  building('clock',1050,293,213,116);
  building('house',1192,296,89,119);building('house',1356,296,91,119);
  building('industria',1526,287,267,121);
  building('forge',1753,278,192,121);building('dock',2031,304,188,137);
  add('caldeira',1891,289,98,88,44);
  s.smoke.push([1483,153],[1525,152],[1568,154],[1711,90],[1777,95],[1899,214]);
  // O acesso do Coletor só abre ao sul. As laterais ficam visíveis na aproximação.
  b(1234,132,76,169,wall);fade(1234,141,76,159,'#131029ed','#19204090','#18163519');
  stamp(g,'torres',1272,143,120);
  for(const u of [1235,1304]){
   b(u,154,5,146,'#462e36');b(u+1,154,2,146,'#c68e62');
   for(let i=160;i<300;i+=24){b(u-1,i,7,4,'#453241');b(u-1,i,7,1,'#ffe39a')}
  }
  for(let i=0;i<9;i++)b(1248+i*6,176,3,92,'#12132924');
  b(1234,148,76,4,'#755658');b(1234,148,76,1,'#eab879');
  for(let i=0;i<5;i++){b(1234,297+i*4,76,4,'#73616e');b(1234,297+i*4,76,1,'#c4ae97')}
  solid(1226,108,91,62);solid(1220,146,17,148);solid(1309,146,18,148);
  add('freight',1247,227,26,20,11);add('freight',1297,205,22,14,10);
  // A muralha separa o jardim, o relógio e as fundições da rua baixa.
  b(24,475,W-48,102,wall);fade(24,476,W-48,105,'#21172e99','#1216340d','#24142da0');
  b(24,574,W-48,12,'#37234073');
  for(let x=46;x<2155;x+=48){
   for(const [r,c] of [[19,'#b89d88'],[17,'#534058'],[14,'#241d36']]){
    dot(x,510,r,r,c);b(x-r,510,r*2,57,c)
   }
   b(x-23,492,7,82,'#584756');b(x-23,494,5,76,'#b1957c');b(x-23,495,2,76,'#e3c098');
   b(x-25,492,12,4,'#dbbd8e');b(x-25,565,12,9,'#92766d')
  }
  b(24,471,W-48,14,'#4d3e50');b(24,471,W-48,8,'#b39580');b(24,471,W-48,3,'#f6dba6');
  let left=24;
  for(const x of [...stairs,W+55]){
   const end=x-58;
   rail(left,end,474);solid(left,466,end-left,109);
   for(let a=left+30;a<end-10;a+=54)if(rand()<.57)stamp(g,'mureta',a,485,58);
   if(x<W){
    b(x-57,465,114,115,stone);
    if(PsicoAtlas.escada)stamp(g,'escada',x,580,125);
    else for(let v=478;v<580;v+=7)b(x-56,v,112,3,'#755664');
    for(const a of [x-58,x+44])solid(a,467,14,108)
   }
   left=x+58
  }
  pond(230,583,182,48);
  for(const x of [115,230,345]){stamp(g,'bica',x,582,119);s.falls.push([x-9,551,18,33])}
  for(let i=0;i<4;i++)stamp(g,'lago',141+i*58,613+rn(9),35);
  // Rua das sedas, duas galerias semicirculares e a fonte. O centro permanece livre.
  b(24,633,802,396,brick);b(1523,581,637,451,mauve);
  walk([[0,869],[380,869],[589,866],[806,888],[938,872]],84,stone);
  walk([[572,580],[572,726],[596,863],[590,939],[365,1017],[342,1112]],67,stone);
  walk([[1050,580],[1050,1118]],100,mauve);
  walk([[1130,872],[1353,868],[1536,868],[1677,872],[1912,884],[2110,844]],79,stone);
  walk([[1896,580],[1896,865],[1770,994],[1770,1090]],61,stone);
  for(const [radius,c] of [[246,'#685363'],[243,'#f3d2a0'],[239,grey],[221,'#dcbd8e'],[218,stone],[165,'#69596c'],[162,'#f2d6a7'],[159,mauve]]){
   dot(1050,827,radius,radius*.675,c)
  }
  for(let i=0;i<64;i++){
   const a=i*PI/32;
   line(g,1050+cos(a)*222,827+sin(a)*150,1050+cos(a)*238,827+sin(a)*161,'#d6b280',2)
  }
  // Flor das Águas. O desenho em pedra acompanha a base da fonte.
  for(const [r,c] of [[138,'#806573'],[136,'#f9d09a'],[132,'#44616f'],[126,'#ebbb88'],[124,stone]])dot(1050,826,r,r*.64,c);
  g.save();g.translate(1050,826);g.scale(1,.64);
  for(let i=0;i<16;i++){
   g.rotate(PI/8);
   const petal=new Path2D();
   petal.moveTo(0,33);petal.quadraticCurveTo(-28,93,0,119);petal.quadraticCurveTo(28,93,0,33);
   stroke(petal,'#6e5761',4);stroke(petal,'#f9cd90',2);fill(petal,i%2?'#678788':'#486877');
   line(g,0,39,0,105,'#b8bba5',2);dot(0,110,3,3,'#ffda9c')
  }
  g.restore();
  for(const [r,c]of [[53,'#f9cd90'],[50,'#5d4d5a'],[47,grey]])dot(1050,826,r,r*.64,c);
  garden(675,728,91,113);pond(674,741,75,82);
  garden(125,984,97,57);garden(1290,995,102,52);
  garden(1996,969,132,57);garden(1585,973,64,56);
  for(const [x,y] of [[625,769],[683,813],[628,726],[707,707]])stamp(g,'lago',x,y,31);
  building('house',134,767,117,90);building('sedas',350,792,296,131,338);
  building('loggia',838,704,210,102);
  building('court',1242,708,184,112);
  building('pub',1685,794,263,122,1702);
  building('tenements',2037,763,228,129);
  for(const [x,y] of [[928,812],[1172,812]])add('estrela',x,y,57,34,13,x>1050);
  add('fountain',1050,824,93,80,30);s.lights.push([1050,791,75,'#a6f9fd']);
  for(const [x,y] of relays)add('sun',x,y,46,31,14);
  // Cais, mercado e pátio da biblioteca descem até o rebordo da ilha.
  clip(island,()=>{
   b(23,1190,660,461,brick);b(683,1190,715,461,mauve);b(1398,1190,768,465,deck);
   walk([[43,1440],[296,1416],[523,1441],[852,1436],[1074,1427],[1388,1431]],62,stone);
   walk([[342,1200],[342,1450],[335,1601]],55);
   walk([[1050,1170],[1050,1416],[1067,1496]],88);
   walk([[1770,1170],[1770,1391],[1740,1450],[2044,1433]],53,deck);
   for(let x=1405;x<2150;x+=105)for(let y=1248;y<1595;y+=144){
    b(x,y,73,5,'#39283b86');b(x,y,73,1,'#faaf69');
    for(const a of [x+4,x+66])b(a,y+1,2,2,'#ffdaa0')
   }
  });
  garden(799,1500,115,48);garden(1257,1497,102,53);
  building('peixe',170,1364,233,101);
  building('cantina',559,1374,236,126);
  building('biblioteca',841,1364,278,109);
  building('tenements',1259,1377,234,119);
  building('hangar',1552,1354,278,117);building('gate',...PORT,146,106);
  add('guindaste',1862,1359,111,59,19);add('caldeira',2111,1374,62,43,16);
  // Canal principal e braço da usina. As faixas pintadas e a máscara compartilham cada margem.
  const rio=ribbon(true,0,W,coast,south),braço=ribbon(false,577,1130,west,eastBank);
  for(const p of [rio,braço]){
   stroke(p,'#635269',20);stroke(p,'#edd0a5',15);stroke(p,'#876e6a',9);
   cut(p);m.lineWidth=12;m.strokeStyle='#000';m.stroke(p);
   fill(p,'#216573')
  }
  clip(braço,()=>{
   for(let y=575;y<1100;y++){
    const x=west(y),w=eastBank(y)-x;b(x,y,w,1,'#227c83');
    for(let i=0;i<12;i++)b(x+1+rn(w-3),y,rn(2)+1,4+rn(9),i%5?'#b1fff627':'#17254740');
    for(const d of [-1,1])for(let v=0;v<18;v+=3)b(x+(d<0?v:w-3-v),y,3,1,'rgba(12,30,60,'+(.72-v*.039)+')')
   }
  });
  const ux=stream(577);
  add('usina',ux,598,223,208,107);
  const [vx,vy]=VALVE;
  add('valve',vx,vy,31,25,10);s.lights.push([vx,vy-18,33,'#72eeef']);

  clip(rio,()=>{
   for(let x=0;x<W;x+=3){
    const y=coast(x),h=south(x)-y;
    fade(x,y,3,h,'#0c2746','#154968','#277c84','#339494','#1e697a','#123351');
    if(x<stream(y)-42||x>stream(y)+42){
     b(x,y,3,14,wall);b(x,y,3,4,'#5f495a');b(x,y+15,3,2,'#0c1c38');b(x,y+19,3,1,'#93e9da7f')
    }
   }
   for(let i=0;i<16400;i++){
    const x=rn(W),y=coast(x)+19+rn(142);
    b(x,y,rn(12)+1,1,i%2?'#11244733':'#abfff23a')
   }
  });
  // As três pontes têm materiais e guarda-corpos próprios. Só o tabuleiro é transitável.
  for(const [x,w] of bridges){
   const a=coast(x)-18,h=south(x)-a+16;
   const half=w/2;
   b(x-half-10,a,w+26,h+5,'#231c3980');b(x-half-8,a,w+16,h,'#3f3447');
   b(x-half,a,w,h,x===1050?stone:x===342?brick:deck);
   for(const d of [-1,1]){
    const u=x+d*half;
    b(u-4,a,8,h,'#41293c');b(u-3,a,5,h,'#936b58');b(u-3,a,2,h,'#ffe5aa');
    b(u-d*8,a,2,h,'#583e49');b(u-d*11,a,1,h,'#ffe8a9');
    for(let i=0;i<=4;i++){
     const y=R(a+h*i/4);
     b(u-7,y-5,14,14,'#362a41');b(u-6,y-6,12,12,'#956654');
     b(u-5,y-6,10,9,'#e2c087');b(u-3,y-4,6,6,'#b37f55');
     if(i===0||i===4)lamp(u,y)
    }
   }
   for(const y of [a,a+h-7])for(let i=0;i<3;i++){
    b(x-half+5,y+i*3,w-10,3,'#745561');b(x-half+5,y+i*3,w-10,1,'#eac489')
   }
   if(x===1050)Psico.mosaic(g,x,a+R(h/2),38,28);
   m.fillStyle='#fff';m.fillRect(x-half+9,a,w-18,h)
  }
  b(1367,829,147,86,'#1e233f7f');b(1360,835,160,68,grey);
  for(const y of [835,898]){rail(1360,1520,y);solid(1360,y-4,160,6)}
  m.fillStyle='#fff';m.fillRect(1361,843,158,49);
  // Trapiches sobre a margem norte e a beira do porto.

  for(const [x,y,w,h]of [...BeltAgua.piers,[1550,1510,115,96],[1817,1528,210,87],[226,1518,236,70]]){
   b(x-3,y+2,w+6,h+3,'#251f36');b(x,y,w,h,deck);
   for(const v of [x+6,x+w-6]){b(v-2,y,4,h,'#7b5147');stamp(g,'post',v,y+h,20)}
   m.fillStyle='#fff';m.fillRect(x+6,y,w-12,h-6)
  }
  // O cargueiro fica atracado antes dos estaleiros. O leme e as velas passam pela ordenação de profundidade.
  add('galeao',2046,1170,132);
  for(const [x,y]of [[618,427],[696,454],[921,447],[1743,449],[1439,448],[2080,452]])lamp(x,y);
  for(const x of [469,677,962,1134,1631,1835,1965,2100]){
   tree(x>1500?'cipreste':'bosque',x,634,70+(x%38))
  }
  for(const x of [25,W-24]){
   for(let y=290;y<1550;y+=83){
    if(y>=1030&&y<=1260||y>800&&y<939&&x<100||y>=445&&y<630)continue;
    tree(x>1400?'cipreste':'bosque',x,y,74+y%34)
   }
  }
  // O patamar de chegada prolonga os elos da corrente invisível.
  b(0,830,77,74,grey);b(0,841,77,52,stone);
  for(const v of [829,902])for(let i=0;i<74;i+=13){
   dot(i,v,9,4,'#2b2339');dot(i,v,8,3,'#ffd08a');dot(i,v,6,2,'#3e4353')
  }
  // Vegetação agrupada junto ao passeio, com corredores limpos em frente às portas.
  for(const [k,list]of Object.entries({
   bosque:[[49,300,125],[389,286,84],[530,287,86],[84,430,110],[487,451,81],[42,778,126],[70,1009,116],[538,810,102],[634,633,70],[746,834,72],[888,726,83],[1285,1021,105],[2041,986,93],[2138,808,116],[2091,976,96],[85,1513,102],[685,1379,81],[862,1506,93]],
   bordo:[[104,285,95],[257,454,94],[377,445,103],[188,999,104],[485,769,87],[53,1430,118],[605,1516,114],[50,678,89],[1556,962,95],[1888,973,102]],
   cipreste:[[591,272,74],[850,453,67],[1166,454,61],[1242,454,61],[1567,319,62],[655,667,54],[798,835,63],[1194,726,70],[1356,770,70],[788,991,56],[1206,1006,55],[1800,795,52],[1992,973,66],[948,1396,52],[1345,1476,63]],
   ipe:[[760,455,94],[1340,459,99],[794,737,88],[1338,724,104],[743,987,98],[1340,990,98],[743,1518,122],[1238,1518,113]],
   willow:[[54,629,70],[380,630,66],[622,842,72],[2108,1003,78],[1108,1540,84],[1328,1527,91]]
  }))for(const [x,y,w]of list)tree(k,x,y,w);
  for(const [x,y]of [[112,424],[203,443],[309,451],[715,448],[820,462],[1190,455],[1318,471],[168,1014],[75,1022],[764,998],[1257,1017],[1332,1026],[1952,992],[2045,1001],[834,1530],[1184,1521],[709,1536]])add('rosa',x,y,55,39,10);
  for(const [x,y]of [[912,445],[1183,444],[979,716],[1121,716],[458,1014],[233,1002],[943,954],[1158,956],[1815,964],[959,1516],[1139,1511]])add('bench',x,y,48,44,12);
  for(const [x,y]of [[82,1513],[221,1516],[427,1530],[653,1376],[1553,1557],[2028,812]])add('fruit',x,y,78,68,23);
  for(const [x,y]of [[434,1003],[519,1003],[197,800],[439,1383],[529,1515],[119,1514]])add('tecidos',x,y,76,62,29);
  for(const [x,y]of [[254,812],[416,810],[912,743],[1185,748],[1863,807],[928,1371],[1126,1388],[268,303],[451,299],[1269,1030],[702,988],[923,982]])add('flowers',x,y,49,40,9);
  for(const [x,y]of [[1711,982],[1833,1012],[1997,839],[1497,714],[657,312],[805,318],[577,1380],[252,1374]])add('mesa',x,y,61,53,14);
  for(const [x,y]of [[1447,1368],[1588,1370],[1831,1390],[1889,1380],[2112,1408],[2042,1535],[1955,1524],[1683,1546],[1588,1582],[200,1387],[615,1382],[1971,336],[1500,305],[2025,455],[1564,289],[1687,311],[2073,422],[2105,409]])add('freight',x,y,46,36,14);
  for(const [x,y]of [[1428,313],[2040,390],[1683,441],[1508,430]])add('boiler',x,y,77,65,27);
  for(const [x,y]of [[1578,441],[2085,443]]){add('caldeira',x,y,87,77,23);s.smoke.push([x+6,y-65])}
  for(const [x,y]of [[1522,1576],[2098,1506],[1889,1538]])add('guindaste',x,y,103,61,19);
  for(const [x,y]of [[69,798],[484,815],[793,955],[524,1501],[1850,1545],[1997,1020]])add('wagon',x,y,55,43,15);
  for(const x of stairs)for(const d of [-1,1])for(const y of [466,589])lamp(x+d*66,y);
  for(const [x,y]of [[330,311],[60,393],[725,404],[945,308],[1158,307],[1220,323],[1324,323],[1618,316],[1853,319],[2103,315],[88,824],[228,822],[449,822],[525,935],[110,943],[153,1052],[722,850],[841,788],[928,936],[1176,936],[1266,793],[1351,843],[1531,845],[1590,817],[1812,818],[2061,1023],[160,1401],[284,1376],[438,1400],[577,1508],[736,1403],[970,1400],[1138,1402],[1358,1413],[1540,1412],[1701,1386],[1924,1386],[2104,1388],[1685,1512],[1871,1498]])lamp(x,y);
  for(let x=82;x<W-45;x+=125){
   if(bridges.some(([u])=>abs(x-u)<87)||abs(x-1455)<92)continue;
   const y=coast(x)-12;
   if(x<180||x>1910&&x<2075)continue;
   add('post',x,y,19,12,5);
   if(rn(3)===0)add('lago',x+20,y+43,45)
  }
  // Sombra projetada no chão, sem escurecer o personagem que passa na frente.
  for(const p of s.props){
   const {x,y,sw:w,sh:h}=p;
   if(w>=60&&p.kind!=='galeao'){
    g.save();g.globalAlpha=.19;g.fillStyle='#2b1039';
    g.beginPath();g.moveTo(x-w*.43,y);g.lineTo(x+w*.44,y);g.lineTo(x+w*.54+h*.15,y-h*.15);g.lineTo(x-w*.3,y-h*.11);g.fill();g.restore()
   }
   shadow(g,p)
  }
  for(const [x,y,k]of s.leaves)for(let i=0;i<29;i++){
   b(x+rn(111)-55,y+rn(26)-11,rn(3)+1,1,k==='bordo'?'#ffc767':k==='ipe'?'#e6aaf4':'#efdf88')
  }
  s.props.sort((a,b)=>a.y-b.y);
  const ground=new Uint8Array(W*H);
  for(let y=0;y<H;y+=80){
   const pixels=m.getImageData(0,y,W,Math.min(80,H-y)).data;
   for(let i=0;i<pixels.length;i+=4)ground[y*W+(i>>2)]=pixels[i]>128?1:0
  }
  mask.width=1;
  s.voidAt=(x,y)=>x<35||x>W-35||y<111||y>H-23||!ground[(y|0)*W+(x|0)];
  s.grove=Psico.grove(s.props);BeltAgua.prepare(s);
  return s
 }
 function windows(s,sc,t){
  if(!sc.light)return;
  ctx.save();ctx.globalCompositeOperation='screen';
  for(const p of s.fronts){
   if(p.px>cam.x+VIEW.w||p.px+p.sw<cam.x||p.py>cam.y+VIEW.h||p.y<cam.y)continue;
   if(!p.lit)p.lit=CidadeLuz.windowMask({img:p.img,w:p.img.width,h:p.img.height});
   ctx.globalAlpha=(.42+.045*sin(t*.026+p.x))*sc.light;ctx.drawImage(p.lit,p.px,p.py,p.sw,p.sh)
  }
  ctx.restore()
 }
 return {make,windows,stairs,bridges,stream,coast,south,west,eastBank}
})();
