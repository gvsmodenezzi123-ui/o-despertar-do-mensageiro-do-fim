/* Belt. A mesma planta rege as travessias, o atlas, as rotas e as colisões. */
const BELT={W:2184,H:1660,TAILOR:[338,792],TAVERN:[1702,794],ALLEY:[1272,308],
 CLOCK:[1050,293],PORT:[2018,1360],CAIS:[1744,1480],FONT:[857,980]};
const BeltWorld=(()=>{
 const {W,H,TAILOR,TAVERN,ALLEY,CLOCK,PORT,CAIS,FONT}=BELT;
 const {rect,oval,line,mosaic,stamp,shadow,plant,pattern}=Psico;
 const {abs,round:R,sin,cos,PI}=Math;
 const local=()=>G.name==='belt'||G.name==='c2cave';
 const ax=[342,1050,1770],ay=[360,868,1430];
 const X=[654,1440],Y=[554,1150],waterWidth=55;
 const landsX=[[32,599],[709,1385],[1495,W-32]],landsY=[[102,499],[609,1095],[1205,H-52]];
 const districts=[['Jardins de Âmbar','Praça do Relógio','Distrito das Forjas'],
  ['Rua dos Alfaiates','Praça das Águas','Rua da Taverna'],
  ['Mercado das Velas','Cais dos Livros','Cais do Leste']];
 const area=()=>G.name==='c2cave'?'Gruta das Runas':districts[+(P.y>Y[0])+(P.y>Y[1])][+(P.x>X[0])+(P.x>X[1])];
 const buildings=[
  ['garden',190,297,161],['court',423,299,202],['books',822,297,152],['clock',...CLOCK,213],
  ['house',1189,299,92],['house',1346,299,78],['forge',1650,297,196],['boiler',1842,302,140],['dock',2010,300,148],
  ['house',127,792,99],['tailor',...TAILOR,163],['house',506,788,88],
  ['garden',820,792,130],['court',1247,786,166],['tavern',...TAVERN,184],['house',1887,781,98],['books',2035,794,129],
  ['dock',153,1361,128],['house',462,1361,100],['books',898,1365,151],['house',1262,1361,105],
  ['dock',1613,1358,142],['boiler',1815,1356,115],['gate',...PORT,144]
 ];
 const stalls=[[174,1530],[268,1530],[426,1530],[515,1530],[277,1369],[412,999],[507,999],[1180,1002],[1980,1007]];
 const parks=[[150,412,150,94],[506,406,113,94],[804,409,112,96],[1207,424,121,93],
  [1598,410,126,83],[2014,416,162,84],[175,983,183,132],[806,715,126,107],[1296,987,133,135],
  [1607,978,135,142],[803,1510,123,129],[1260,1506,169,135],[1044,1514,108,80]];
 const relays=[[169,410,'Estufa'],[1942,437,'Caldeiras'],[1044,1518,'Arquivos']];
 const venues=[
  ['tailor','Alfaiataria',...TAILOR],['alley','Beco dos Potes',...ALLEY],['clock','Relógio',...CLOCK],
  ['tav','Taverna',...TAVERN],['cais','Estivador',...CAIS],['port','Estaleiros',...PORT],
  ['font','Fonte de latão',...FONT],['water','Praça das Águas',1050,824],['market','Mercado',427,1530],
  ['garden','Estufa',169,410],['forge','Caldeiras',1942,437],['books','Arquivos',1044,1518]
 ].map(([id,label,x,y])=>({id,label,x,y:y+(id==='alley'?-8:id==='cais'?0:15)}));
 const by=id=>venues.find(q=>q.id===id);
 // Trapiches e reentrâncias são medidos a partir das mesmas margens do cais.
 const piers=[[74,466,123,60],[765,477,72,53],[1517,476,155,52],
  [124,1072,134,54],[1203,1073,111,52],[1620,1069,102,56],[1912,1069,187,56],
  [1534,1557,206,75],[1784,1570,112,63],[1932,1549,161,84],[91,1582,161,50],[978,1582,151,49]];
 const inlets=[[484,1608,92,58],[772,1608,100,63],[1296,1608,90,54],[1971,1095,43,42],[472,499,89,55],[877,1095,76,35]];
 function inlet(x,y){
  return inlets.some(([u,v,w,h])=>((x-u)/(w+6))**2+((y-v)/(h+5))**2<=1)
 }
 const voidAt=(x,y)=>{
  if(x<41||y<111||x>W-41||y>H-31)return true;
  if(y>435&&(y<538||y>1050&&y<1132||y>1535)){
   if(piers.some(([u,v,w,h])=>x>u+5&&x<u+w-5&&y>=v&&y<v+h-5))return false;
   if(inlet(x,y))return true
  }
  if(y>H-62)return true;
  for(const u of X)if(abs(x-u)<waterWidth+6)return !ay.some(v=>abs(y-v)<=32);
  for(const v of Y)if(abs(y-v)<waterWidth+6)return !ax.some(u=>abs(x-u)<=34);
  return false
 };
 let cache;
 function quay(g,x,y,w,h){
  // Parede lateral e friso de calcário em torno de cada ilha.
  rect(g,x,y+8,w,h,pattern(g,'slate'));rect(g,x,y,w,h,'#302536');
  rect(g,x+2,y+1,w-4,h-3,'#e1c195');rect(g,x+3,y+3,w-6,h-8,'#63516a');
  rect(g,x+6,y+7,w-12,h-15,pattern(g,'sand'));
  rect(g,x+6,y+7,w-12,h-15,'#6b526540');
  for(let i=4;i<w-18;i+=14)for(const j of [y+3,y+h-5]){
   rect(g,x+i,j-2,13,4,'#b09886');rect(g,x+i,j-2,13,1,'#f5ddae')
  }
  for(let j=4;j<h-8;j+=10)for(const i of [x,x+w-6]){
   rect(g,i,y+j,5,9,'#a38d7f');rect(g,i,y+j,5,1,'#ead599')
  }
 }
 function span(g,u,v,vertical=false){
  g.save();g.translate(u,v);if(vertical)g.rotate(PI/2);
  rect(g,-64,-40,128,84,'#142239');rect(g,-63,-37,126,75,pattern(g,'stone'));
  for(let x=-60;x<64;x+=7){
   rect(g,x,-35,6,70,'#996957');rect(g,x,-35,1,70,'#c49b6e');
   for(const s of [-1,1])rect(g,x+1,s*24,2,2,'#48303a')
  }
  for(const s of [-1,1]){
   const y=s*36;
   rect(g,-63,y-3,126,6,'#432835');rect(g,-63,y-2,126,2,'#eebe70');
   for(let i=-58;i<=58;i+=29){
    rect(g,i-4,y-4,8,9,'#372340');rect(g,i-3,y-4,6,7,'#a97b53');rect(g,i-3,y-4,6,2,'#ffe097')
   }
   rect(g,-63,s*20,126,1,'#5a3442')
  }
  g.restore()
 }
 function pavement(g,rand){
  const sea=g.createLinearGradient(0,0,0,H);
  for(const [k,v]of [[0,'#102a43'],[.37,'#198d99'],[.7,'#196a82'],[1,'#112d52']])sea.addColorStop(k,v);
  rect(g,0,0,W,H,sea);
  for(let i=0;i<18200;i++){
   const x=R(rand()*W),y=R(rand()*H);if(voidAt(x,y))rect(g,x,y,rand()*15+2,1,rand()<.5?'#0d204347':'#bafff532')
  }
  for(const [i,[x,x1]]of landsX.entries())for(const [j,[y,y1]]of landsY.entries()){
   const w=x1-x,h=y1-y,u=ax[i],v=ay[j];quay(g,x,y,w,h);
   if(i===2||j===2){
    if(i===2&&j===2){
     // Estaleiro · tábuas de comprimento irregular, cintas e cravos de latão.
     for(let v=y+10;v<y1-16;v+=7){
      const offset=R(rand()*44);
      rect(g,x+8,v,w-16,7,'#52363c');rect(g,x+8,v,w-16,6,rand()>.5?'#9a6854':'#8d6150');
      rect(g,x+8,v,w-16,1,'#bd8c64');
      for(let a=x+offset+14;a<x1-23;a+=76){
       rect(g,a,v,1,7,'#402c33');rect(g,a+2,v+2,1,1,'#e1b47b');
       rect(g,a+3,v+3,13,1,'#674442')
      }
     }
    }else{
     rect(g,x+8,y+10,w-16,h-20,pattern(g,i===2&&j===0?'slate':'stone'));
     rect(g,x+8,y+10,w-16,h-20,j===2&&i===0?'#dd9a5450':j===2?'#7652a04f':j===0?'#8c432c56':'#853b4547')
    }
   }else if(!j&&!i){
    rect(g,x+9,y+9,w-18,h-18,pattern(g,'grass'));
    Psico.trail(g,[[102,392],[128,301],[232,314],[453,311],[489,406]],42,'sand');
    Psico.trail(g,[[168,410],[349,447],[460,416]],26,'sand')
   }else if(!j){
    for(let i=0;i<3;i++)rect(g,831+i*18,307+7*i,375-36*i,3,'#6546559c')
   }
   const trim=['#b9894b','#30566d','#9b453a'][i];
   rect(g,x+9,v-35,w-18,70,pattern(g,'stone'));rect(g,u-36,y+9,72,h-18,pattern(g,'stone'));
   rect(g,x+9,v-35,w-18,70,'#75403247');rect(g,u-36,y+9,72,h-18,'#29344537');
   for(const s of [-1,1]){
    rect(g,x+9,v+s*34,w-18,4,trim);rect(g,x+9,v+s*34,w-18,1,'#eed398');
    rect(g,u+s*35,y+9,4,h-18,trim);rect(g,u+s*35,y+9,1,h-18,'#ebcd8d');
    if(j===1){
     rect(g,x+8,v+s*15,w-16,3,'#553e43');rect(g,x+8,v+s*15,w-16,1,'#e7ba71')
    }
   }
   if(i===1&&j!==2)mosaic(g,u,v,87,55);
   else if(j===2){
    for(let n=-18;n<=18;n+=6)rect(g,u-34,v+n,69,2,'#3a233642')
   }else for(const a of [-1,1])for(const b of [-1,1]){
    const px=u+34*a,py=v+34*b;oval(g,px,py,8,6,'#343043');oval(g,px,py,6,4,'#cb9f62');oval(g,px,py,4,3,'#21304b')
   }
   for(let n=0;n<120;n++){
    const px=x+10+rand()*(w-20),py=y+10+rand()*(h-20);
    rect(g,px,py,3+rand()*7,2,'#2923352b')
   }
  }
  for(const a of X)for(const s of [-1,1]){
   for(let i=0;i<23;i++){const c='rgba(4,24,57,'+(.6-i*.024)+')';rect(g,a+s*(54-i),0,1,H,c)}
  }
  for(const b of Y)for(const s of [-1,1]){
   for(let i=0;i<22;i++){const c='rgba(5,24,48,'+(.63-i*.025)+')';rect(g,0,b+s*(54-i),W,1,c)}
  }
  for(const [u,v,w,h]of inlets){
   g.save();g.beginPath();g.rect(u-w-5,v-h-5,w*2+10,h+6);g.clip();
   for(const [dw,c]of [[5,'#e3c99a'],[3,'#644352'],[0,'#133655'],[-6,'#245675']])oval(g,u,v,w+dw,h+dw,c);
   g.restore()
  }
  for(const [u,v,w,h]of piers){
   rect(g,u-3,v,w+6,h+5,'#1d2338');
   for(let x=u;x<u+w;x+=7){
    rect(g,x,v,6,h,x%2?'#976552':'#a97158');rect(g,x,v,1,h,'#dfa15f');
    rect(g,x+2,v+2,2,2,'#462a37')
   }
   rect(g,u,v+h-6,w,4,'#5a3633');rect(g,u,v+h-5,w,1,'#cf9558');
   for(const x of [u+5,u+w-5])stamp(g,'post',x,v+h,16)
  }
  // O último elo e o patamar a oeste da alfaiataria.
  rect(g,0,838,63,65,pattern(g,'slate'));rect(g,0,848,78,40,pattern(g,'stone'));
  for(const y of [844,894]){
   rect(g,0,y,61,4,'#cf9e6b');
   for(let x=0;x<47;x+=10){oval(g,x,y,7,4,'#152738');oval(g,x,y,5,2,'#7facab')}
  }
  for(const u of X)for(const v of ay)span(g,u,v);
  for(const v of Y)for(const u of ax)span(g,u,v,true);
  for(const [x,y,w,h]of parks){
   for(const [a,c]of [[4,'#503a40'],[3,'#ebce9b'],[1,'#8a695e'],[0,pattern(g,'grass')]])oval(g,x,y,w/2+a,h/2+a,c);
   for(let i=0;i<70;i++){
    const k=rand()*PI*2,d=.65+rand()*.31,px=x+cos(k)*w*.5*d,py=y+sin(k)*h*.5*d;
    rect(g,px,py,2,3,'#3a6952');rect(g,px-1,py,3,1,['#ffcbc0','#ffe4a6','#be90ef'][i%3])
   }
  }
  // O fundo do beco tem parede contínua e uma só abertura, ao sul.
  rect(g,1234,149,77,162,pattern(g,'slate'));rect(g,1234,149,77,162,'#25143966');
  rect(g,1234,154,77,6,'#eda45f');
  for(let i=0;i<6;i++)rect(g,1235,305+i*4,76,2,'#80738b');
  for(const [x,y]of [[230,850],[790,887],[1569,847],[1921,1445],[1675,366],[1209,320]]){
   rect(g,x-11,y-4,22,8,'#3b3541');for(let j=-9;j<10;j+=3)rect(g,x+j,y-3,1,6,'#ba996f')
  }
 }
 function build(){
  if(cache)return cache;
  const [bg,g]=mkC(W,H),rand=prng(901),s={bg,solids:[],props:[],lights:[],smoke:[],leaves:[]};
  pavement(g,rand);
  const add=(k,x,y,w,bw,bh,flip=false)=>plant(s,k,x,y,w,bw,bh,flip);
  for(const [x,y]of [[84,205],[318,191],[553,243],[227,202],[188,460],[519,166],[758,255],[1331,737],[1622,691],[483,1293],[1139,1351],[1083,1364],[1571,288],[1944,999]])add('tree',x,y,78,17,9);
  for(const [x,y]of [[1973,1548],[2066,1553],[1639,473],[2025,1027],[756,485],[1900,409],[771,1039]])add('freight',x,y,49,40,12);
  for(const [x,y]of [[1131,1358],[1275,728],[217,467],[537,301],[226,398]])add('bush',x,y,45,36,10);
  for(const [k,x,y,w]of buildings){
   const p=add(k,x,y,w,w-6,Math.min(125,R(PsicoAtlas[k][1]*w/PsicoAtlas[k][0]*.67)));
   s.lights.push([x,y-35,70,'#ffc366']);
   for(const side of [-1,1])s.lights.push([x+R(side*w*.32),y-R(p.sh*.37),40,'#ffb861']);
   if(['forge','boiler','tavern','house'].includes(k))s.smoke.push([x+R(w*(k==='house'?-.31:.29)),y-p.sh+11]);
   for(let i=0;i<3;i++){
    rect(g,x-24-i*2,y+i*3,48+i*4,3,'#695665');rect(g,x-24-i*2,y+i*3,48+i*4,1,'#f0d399')
   }
  }
  s.solids.push({x:1148,y:105,w:237,h:65},{x:1210,y:153,w:27,h:140},{x:1309,y:153,w:20,h:140});
  for(const [i,[x,y]]of stalls.entries())add(i%3===2?'vendor':'fruit',x,y,73,65,28);
  // Cada rua tem suas mercadorias e corredores livres entre as bancas.
  for(const [k,coords,w,bw,bh]of [
   ['wagon',[[198,794],[477,810],[797,914],[487,1380],[135,1369],[740,1418]],50,38,15],
   ['vendor',[[1583,1554],[1962,1552],[787,1346],[837,311],[1629,788]],58,47,16],
   ['freight',[[1548,1373],[1665,1369],[1866,1364],[1906,1371],[2087,1518],[2042,1511],[1833,1566],[1695,1561],[1980,307],[1767,277],[1564,263],[1284,217],[1245,233],[755,1513],[85,1535],[171,1549]],43,36,14],
   ['bench',[[251,431],[474,466],[750,407],[931,436],[297,999],[1136,1026],[1220,1060],[766,949],[1671,954],[1811,997],[934,1540],[1129,1541]],44,41,11],
   ['flowers',[[271,805],[406,805],[934,297],[1161,297],[950,843],[1151,843],[920,976],[791,977],[208,309],[449,304],[992,1013],[1106,1013],[1837,806],[1771,813],[818,1387],[963,1379],[1246,1374],[122,1001],[242,1001]],44,41,8],
   ['sign',[[242,940],[944,922],[1129,435],[1665,932],[1824,1526],[412,1372]],36,26,8],
   ['bush',[[126,429],[815,452],[1280,454],[1592,449],[159,1037],[1231,1008],[1021,1548],[1057,1549],[1312,1541],[862,1490]],47,34,8]
  ])for(const [x,y]of coords)add(k,x,y,w,bw,bh);
  for(const [x,x1]of landsX)for(const [y,y1]of landsY){
   for(let a=x+58;a<x1-20;a+=79)for(const b of [y+12,y1-11]){
    if(ax.every(v=>abs(a-v)>60)&&b>135)add('post',a,b,18,10,4)
   }
  }
  add('fountain',1050,824,93,80,30);s.lights.push([1050,791,82,'#77ffff']);
  add('angel',950,810,48,27,12);add('angel',1150,810,48,27,12,true);
  for(const [x,y]of relays)add('sun',x,y,46,31,14);
  for(const x of [970,1130])add('angel',x,1033,44,23,14);
  for(const [x,y,w,h]of parks){
   for(const side of [-1,1]){
    const k=x<610?'oak':x>1530?'thorn':y<470?'vine':'willow';
    const a=x+R(side*w*.34),b=y+R(side*h*.15);
    if(relays.some(([u,v])=>abs(u-a)<33&&abs(v-b)<45))continue;
    add(k,a,b,R(74+rand()*25),19,9);s.leaves.push([a,b,k])
   }
  }
  for(let i=0;i<3;i++)for(let j=0;j<3;j++){
   const [l,r]=landsX[i],[u,d]=landsY[j],v=ay[j];
   for(const x of [l+26,r-26]){
    if(j===0&&i===1&&x>1200)continue;
    add(i===0?'oak':i===1?'vine':'willow',x,u+57,72,19,8);
    add((i+j)%2?'tree':'oak',x,d-27,70,17,8);
    for(const y of [v-45,v+47])add('lamp',x,y,24,9,6)
   }
   for(const x of [ax[i]-48,ax[i]+48])for(const y of [u+18,d-19]){
    if(j===2&&y<1300||j===0&&y<220)continue;
    add('lamp',x,y,24,9,6)
   }
  }
  for(const [x,y]of [[233,808],[442,808],[1577,807],[1820,807],[1223,320],[1321,320],[1925,1373],[2107,1373],[963,305],[1134,305],[960,949],[1139,949],[1570,1495],[1800,1495],[788,1016],[924,1016],[220,1556],[471,1556],[283,1330],[1216,1380],[299,300],[1538,296],[2015,963]])add('lamp',x,y,24,9,6);
  for(const p of s.props){
   if(p.kind==='lamp')s.lights.push([p.x,p.y-33,60,'#ffc264']);
   if(p.kind==='fruit')s.lights.push([p.x,p.y-27,35,'#ff914d']);
   shadow(g,p);
   if(['oak','tree','vine','thorn','willow'].includes(p.kind))for(let i=0;i<38;i++){
    const x=p.x+rand()*90-45,y=p.y+rand()*24-12;
    rect(g,x,y,2,1,p.kind==='oak'?'#ffb552':'#78c498')
   }
  }
  s.props.sort((a,b)=>a.y-b.y);cache=s;return s
 }

 function target(){
  const p=G.prog,i=p.c2inv||{};
  if(!p.c2outfit)return by('tailor');
  if(!p.c2b2||!p.c2roof)return by('alley');
  if(p.c2docks)return by('clock');
  return by(!i.tav?'tav':!i.cais?'cais':'port')
 }
 function spawn(a){
  const [x,y]=a.at||[94,869];
  if(a.v===2||!a.at)return [x,y];
  // Pontos gravados antes da expansão usavam a avenida de 1.200 × 440.
  if(x===924)return [ALLEY[0],336];
  if(x===452)return [FONT[0],FONT[1]+23];
  if(x===650)return [TAVERN[0],TAVERN[1]+18];
  if(x===355)return [TAILOR[0],TAILOR[1]+18];
  if(x>980)return [CAIS[0],CAIS[1]-18];
  return [clamp(x,68,519),868]
 }
 function save(at=[P.x,P.y]){saveCk('belt',{v:2,at})}
 function practice(k){
  G.skipTraining=true;G.practice={col:G.col,prog:G.prog,stats:G.stats,buff:G.buff};
  Journey.init();const lv=k==='psico'?6:k==='ecos'?8:10;
  Object.assign(G.prog,{c1done:1,c2:1,tut:true,lv,xp:XPN[lv-1],coins:55});
  P.hp=P.hpMax=hpBase();P.ten=45;P.weapon=true;
  if(k==='psico')return startC2();
  if(k==='ecos')return go('c2room',{id:'ecos',at:[60,1060]});
  if(k==='quimera')return go('c2room',{id:'covil',at:[130,190]});
  Object.assign(G.prog,{c2boss:1,c2b1:1});
  if(k==='corrente')return go('c2chain',{});
  G.prog.c2belt=1;
  if(k==='cacada'){
   Object.assign(G.prog,{c2outfit:1,c2b2:1,c2roof:1,c2inv:{}});
   return go('belt',{at:[1272,337],v:2,hunt:true})
  }
  go('belt',{})
 }
 function people(sc){
  const locals=[
   [225,887,434,'— A tesoura de ouro é do alfaiate. Ele costura até pano queimado por Fluxo.'],
   [933,372,1164,'— Se o relógio parar, escute os três astrolábios. A cidade ainda respira por eles.'],
   [1610,871,1850,'— Os homens que saem por último da taverna nunca pagam com moeda.'],
   [126,342,303,'— Os vidros da estufa embaçam por dentro. Mesmo no inverno.'],
   [151,1450,360,'— Era aqui que a gente se despedia dos barcos. Agora só se escuta o apito das fábricas.'],
   [776,874,960,'— A água da fonte de latão trata as feridas. Não beba a do canal.'],
   [1558,1440,1740,'— Quem carrega um pote não passa pela ponte central. O vidro canta perto do relógio.'],
   [946,1406,1184,'— Coleciono os nomes riscados dos livros. Meu irmão foi um deles.'],
   [1666,352,1870,'— As forjas trabalham à noite. De manhã o canal vem cheio de cinza.'],
   [744,344,921],[1663,915,2022],[277,929,528],[1906,1423,2080],[1053,907,1289],
   [348,391,543],[1860,376,2080],[789,1453,935],[74,1416,248],[1850,856,2088],[879,351,1155]
  ];
  sc.cit=[];
  locals.forEach(([x,y,to,msg],i)=>{
   const c=mk('belt'+(1+i%3),R(x+(to-x)*((i*37)%71)*.01),y,{look:Moradores.key(270+i),home:x,to,dir:1,speed:.32+.05*(i%4),keepMoving:true});
   sc.cit.push(c);sc.actors.push(c);
   if(msg)sc.ints.push({a:c,r:20,label:'Conversar',fn:async()=>{await say(c.id,msg,'n');if(i<3)talkOnce('belt_c'+(i+1),5)}})
  })
 }
 function interactions(sc){
  const p=G.prog;
  function at([x,y],label,fn){sc.ints.push({x,y:y+11,r:23,label,fn})}
  const door=async n=>{sfx.door();await fadeTo(1,16);go(n,{})};
  at(TAILOR,'Entrar na alfaiataria',()=>door('beltTailor'));
  at(TAVERN,'Entrar na taverna',()=>door('beltTav'));
  at(PORT,'Portão dos estaleiros',async()=>{
   if(!ready()){await narr('Uma corrente fecha o portão. Há marcas recentes de rodas na pedra.');return}
   await timeCard('21:10','ESTALEIROS DESATIVADOS');go('c2docks',{})
  });
  at(CLOCK,'Ouvir o mecanismo',async()=>{
   await narr(p.c2roof?'Os ponteiros já passaram das oito. A cada toque, o vidro das janelas vibra.':'Debaixo dos pés, o mesmo pulso do relógio. Um segundo depois, o eco responde do canal.');
   if(!p.beltStars)toast('Três astrolábios · estufa, caldeiras e arquivos')
  });
  at([1050,824],'Examinar a fonte',async()=>{
   if(p.beltStars===7&&!p.beltReward){
    p.beltReward=true;giveItem('frag');save();
    await narr('Os três reflexos coincidem. A águia abre as garras e solta um fragmento na água.');return
   }
   await narr(p.beltReward?'As três estrelas voltaram a aparecer no fundo da fonte.':'“Quando as três estrelas se alinharem, a águia devolverá o que guarda.”')
  });
  for(const [i,[x,y]]of relays.entries())at([x,y],'Alinhar o astrolábio',async()=>{
   const bit=1<<i;
   if(p.beltStars&bit){toast('Já aponta para a Praça das Águas');return}
   p.beltStars=(p.beltStars||0)|bit;sfx.ok();burst(x,y-36,18,['#ffe091','#90ffff'],1.6,26,1);
   const n=relays.filter((_,j)=>p.beltStars&(1<<j)).length;
   toast(n===3?'Ouviu um clique na Praça das Águas':'Astrolábios de Belt · '+n+'/3');save()
  });
  at([427,1530],'Comprar no mercado',()=>openShop('cais'));
  sc.fonts=[];mkFont(sc,...FONT,()=>save([FONT[0],FONT[1]+20]));
  sc.inf=sc.kio=null;
  if(sc.night&&!p.c2docks){
   sc.kio=mk('quiosque',1580,1512,{face:'u'});sc.actors.push(sc.kio);
   sc.ints.push({a:sc.kio,r:24,label:'Comprar no quiosque',fn:()=>openShop('cais')});
   if(!p.c2inv?.cais){
    sc.inf=mk('belt3',...CAIS,{face:'s',flip:true});sc.actors.push(sc.inf);
    sc.ints.push({a:sc.inf,r:24,label:'Interrogar o estivador',fn:()=>sc.docksInf()})
   }
  }
 }
 function ready(){return G.prog.c2roof&&G.prog.c2inv?.tav&&G.prog.c2inv?.cais&&!G.prog.c2docks}
 function enter(sc,a){
  resetPlayerFlags();c2Init();const p=G.prog,s=build();
  Object.assign(sc,{mapW:W,mapH:H,bounds:{x:41,y:111,w:W-82,h:H-173},
   voidAt,solids:s.solids.slice(),props:s.props.slice(),actors:[P],ints:[],combat:false,noPulse:true,
   alleyOn:false,focus:null,near:null,col:null,aura:0,nag:0,night:!!p.c2roof,t:0,nav:null,route:[],track:null,aim:null,sector:null});
  const [x,y]=spawn(a);
  if(p.c2outfit)P.id='hakkai_belt';
  Object.assign(P,{x,y,face:a.at?'d':'s',flip:false,hidden:false,alpha:null,z:0});
  sc.ji=mk('jinichi',x+25,y+7,{face:'s',flip:true});sc.actors.push(sc.ji);
  sc.lu=mk('lucios',x-22,y-9,{face:'s'});
  if(!p.c2belt&&a.arrive)sc.actors.push(sc.lu);
  sc.col=null;p.seen.codexBelt=1;p.belt=1;
  interactions(sc);people(sc);Passos.settle(sc);
  sc.nav=cache.nav||(cache.nav=Cidade.grid(sc,W,H,111));
  G.hud=true;camSnap(sc,P.x,P.y-41);MUS.state('explore',1);G.fade=1;save();
  G.cut=!!(a.arrive&&!p.c2belt||a.hunt&&!p.seen.invIn)
 }
 function shortcut(){
  if(G.cut||G.menu||dlg.on||!inp.p('pulse'))return false;
  inp.eat('pulse');map();return true
 }
 function progress(sc){
  const p=G.prog;
  if(p.c2outfit&&!p.c2roof&&abs(P.x-ALLEY[0])<39&&P.y<=ALLEY[1]&&P.y>166&&!sc.alleyOn){
   sc.track=null;
   if(p.c2b2){sc.alleyOn=true;go('c2flash',{});return}
   sc.ji.exitJump=null;sc.ji.hidden=false;sc.ji.x=1294;sc.ji.y=324;
   sc.alley();return
  }
  if(!p.c2outfit&&abs(P.x-1272)<37&&P.y<308&&P.y>165){
   if(!sc.nag||sc.t-sc.nag>160){sc.nag=sc.t;bark('jinichi','— Roupa primeiro, Hakkai.',110)}
   shoveTo(P.x,324,14)
  }
  if(sc.track&&dist(P.x,P.y,sc.track.x,sc.track.y)<18)sc.track=null;
  const q=sc.track||target();
  if(sc.aim!==q||sc.t%20===0){
   sc.route=sc.nav.route(P,q);sc.aim=q
  }
  const name=area();
  if(name!==sc.sector){
   sc.sector=name;sc.sign=128
  }
  if(sc.sign>0)sc.sign--
 }
 function update(sc){
  if(shortcut())return;
  sc.t++;sc.speedMul=inp.h('dash')?1.85:1.12;updPlayer(sc);updActors(sc);updInts(sc);
  const f=sc.focus||P;camFollow(sc,f.x,f.y-(sc.focus?29:42),.1);
  if(G.cut)return;
  leaveParty(sc.ji);
  if(sc.ji.exitJump?.done){
   sc.ji.x=P.x;sc.ji.y=P.y;sc.ji.hidden=true
  }
  for(const c of sc.cit){
   if(dist(c.x,c.y,P.x,P.y)>440||sc.near?.a===c){c.moving=false;continue}
   if(Passos.toward(sc,c,c.dir===1?c.to:c.home,c.y,c.speed))c.dir*=-1
  }
  progress(sc)
 }

 function water(t){
  const left=cam.x,top=cam.y,right=left+VIEW.w,bottom=top+VIEW.h;
  for(let y=Math.floor(top/6)*6;y<bottom+6;y+=6)for(let x=Math.floor(left/29)*29;x<right+30;x+=29){
   const k=x*.08+y*.2;
   if(!voidAt(x,y)||!voidAt(x+10,y))continue;
   const on=Y.some(v=>abs(y-v)<49)||X.some(u=>abs(x-u)<48)||y>H-50||y<101;
   if(on)rect(ctx,x+4*sin(t*.036+k),y+sin(t*.04+k),4+4*cos(k+t*.02),1,sin(k+t*.05)>.25?'#aefff994':'#0f34444f')
  }
  for(let i=0;i<2;i++){
   const y=Y[i]+10+R(4*sin(t*.023+i));
   if(y>bottom+55||y<top-40)continue;
   // Recorta o barco contra as pilastras quando passa por baixo da ponte.
   ctx.save();ctx.beginPath();
   let a=0;for(const mid of [...ax,W+50]){ctx.rect(a,y-51,mid-41-a,93);a=mid+41}ctx.clip();
   for(let k=0;k<5;k++){
    const x=R(((i?5000-t*.28:t*.34)+k*474)%2370+2370)%2370-93;
    if(x<left-60||x>right+60)continue;
    oval(ctx,x,y,41,6,'#121e3b80');stamp(ctx,'boat',x,y,87,!!i);
    for(let j=0;j<6;j++)rect(ctx,x-29+5*j+3*cos(j+t*.06),y+2+j*2,53-j*6,1,'#edba6352')
   }
   ctx.restore()
  }
  for(const [u,v,w,h]of inlets){
   if(u+w<left||u-w>right||v<top||v-h>bottom)continue;
   Psico.ripple(u,v-h*.4,w*.5,h*.25,t+u,'#a9e7e8')
  }
  for(const u of X){
   if(u<left-80||u>right+80)continue;
   for(const v of ay)for(const s of [-1,1])for(const d of [-1,1]){
    for(let j=0;j<12;j++)rect(ctx,u+s*44+sin(j+t*.04)*3,v+d*(44+j*2),1+5*abs(sin(j+t*.03)),1,'#ffe3988c')
   }
  }
 }
 function atmosphere(sc,t){
  for(const [x,y]of cache.smoke){
   if(abs(x-P.x)>VIEW.w+64||abs(y-P.y)>VIEW.h+90)continue;
   for(let i=0;i<6;i++){
    const d=(t*.35+i*12)%72;
    oval(ctx,x+d*.37+sin(d*.13+x)*2,y-d,3+d*.14,4+d*.115,'rgba(209,218,215,'+(.39-d*.005)+')')
   }
  }
  for(const [x,y,k]of cache.leaves){
   if(abs(x-P.x)>VIEW.w||abs(y-P.y)>VIEW.h)continue;
   for(let i=0;i<5;i++){
    const d=(t*(.22+.03*i)+i*13+x)%80;
    rect(ctx,x+sin(.12*d+x+i)*11+13*i-38+d*.26,y-69+d,2,1,k==='oak'?'#ffd466':'#9de7af')
   }
  }
  // Bandeirolas nos dois corredores do mercado.
  if(P.y>1170&&P.x<845){
   for(const x of [93,402])for(let i=0;i<158;i++){
    const h=R(1478+13*sin(i*Math.PI/158));
    rect(ctx,x+i,h,1,1,'#473037');
    if(i%18>12)continue;
    const d=12-Math.abs(i%18-6)*1.7;
    rect(ctx,x+i,h+1+sin(t*.05+i*.15),1,d,['#cf5042','#ffe6b2','#303991'][Math.floor(i/18)%3])
   }
  }
  // As luzes verdes identificam o portão assim que ambas as pistas foram obtidas.
  if(ready()){
   for(const dx of [-41,41])glow(PORT[0]+dx,PORT[1]-43,23,'#60ffe8',.37+.18*sin(t*.06))
  }else{
   for(let i=-4;i<=4;i++){
    const x=PORT[0]+i*9,y=PORT[1]-25+cos(i*.4)*8;
    oval(ctx,x,y,6,3,'#241c2a');oval(ctx,x,y,5,2,'#a8956a');oval(ctx,x,y,3,1,'#281f2a')
   }
  }
  for(const [i,[x,y]]of relays.entries())if(G.prog.beltStars&(1<<i)){
   glow(x,y-37,35,'#75ffde',.46);oval(ctx,x,y-37,3,3,'#fff8cf')
  }
 }
 function drawPath(sc){
  if(G.cut||!sc.aim||sc.near&&dist(P.x,P.y,sc.aim.x,sc.aim.y)<27)return;
  let pos=P,offset=RM?9:7+(G.t*.24)%14,remaining=145;
  const col=sc.track?'#98fff6':'#ffdf84';
  for(const b of sc.route){
   const dx=b.x-pos.x,dy=b.y-pos.y,d=Math.hypot(dx,dy);
   for(;offset<d&&remaining>0;offset+=14,remaining-=14){
    const x=R(pos.x+offset*dx/d),y=R(pos.y+offset*dy/d);
    rect(ctx,x-2,y,5,2,'#472130be');rect(ctx,x-1,y-1,3,4,'#472130be');
    rect(ctx,x-1,y,3,1,col);rect(ctx,x,y-1,1,3,col)
   }
   offset-=d;pos=b;if(remaining<=0)break
  }
 }
 function marker(sc){
  if(G.cut||!sc.aim)return;
  const {x,y}=sc.aim;
  if(abs(P.x-x)>VIEW.w||abs(P.y-y)>VIEW.h)return;
  const v=R(y-46+(RM?0:2*sin(G.t*.08)));
  oval(ctx,x,v,7,7,'#221730');oval(ctx,x,v,6,6,sc.track?'#7fe6eb':'#ffe294');
  text(sc.track?'?':'!',x,v-3,'#361c26',1,'c',null)
 }
 function draw(sc){
  const t=RM?0:G.t;
  worldBegin();ctx.drawImage(cache.bg,0,0);water(t);drawPath(sc);
  sortDraw(sc.actors,sc.props);drawPts();atmosphere(sc,t);
  if(sc.col&&!sc.col.hidden){
   for(let i=0;i<4;i++){
    const x=sc.col.x-10+i*6,y=sc.col.y-6+(i%2)*3;rect(ctx,x,y-7,5,7,'#b6ebff9f');glow(x+2,y-3,8,'#bfe8ff',.5+.2*sin(t*.2+i))
   }
  }
  const L=[{x:P.x,y:P.y-14,r:55,a:.65,c:'#f3e5bb',ca:.045}];
  for(const [x,y,r,c]of cache.lights){
   if(x<cam.x-r||x>cam.x+VIEW.w+r||y<cam.y-r||y>cam.y+VIEW.h+r)continue;
   L.push({x,y,r:r+sin(t*.08+x)*2,a:.83,c,ca:sc.night?.29:.115})
  }
  lighting(sc.night?'rgba(10,15,56,.60)':'rgba(27,24,46,.16)',L);
  worldBegin();marker(sc);viewBegin();Psico.dust(VIEW.w,VIEW.h,sc.night?'#8ffff8':'#fff1b0',16);
  if(!G.cut&&!sc.near&&sc.sign>0&&sc.sector){
   const a=R(VIEW.w/2),b=VIEW.h-24,w=textW(sc.sector,1)+16;
   ctx.save();ctx.globalAlpha=Math.min(1,sc.sign/18);
   rect(ctx,a-w/2,b-4,w,14,'#141329ce');rect(ctx,a-w/2,b-4,2,14,'#e6bb76');rect(ctx,a+w/2-2,b-4,2,14,'#e6bb76');
   text(sc.sector,a,b,'#ffe6b5',1,'c');ctx.restore()
  }
 }
 function points(){
  if(G.name==='c2cave')return [{id:'exit',x:405,y:147,label:'Escadaria'},{id:'camp',x:181,y:314,label:'Acampamento'},{id:'altar',x:681,y:295,label:'Inscrição'}];
  return venues.filter(q=>q.id!=='alley'||G.prog.c2outfit).map(q=>q.id==='cais'&&!G.scene.inf?{...q,label:'Cais do Leste'}:q)
 }
 // Para o atlas e a prévia da pausa existe uma única cópia reduzida do terreno.
 function base(){
  if(G.name==='c2cave')return PsicoAtlas.cave[2];
  if(!cache.mini){
   const [c,g]=mkC(W>>1,H>>1);g.imageSmoothingEnabled=true;g.scale(.5,.5);g.drawImage(cache.bg,0,0);
   for(const o of cache.props)g.drawImage(o.img,o.px,o.py,o.sw,o.sh);
   cache.mini=c
  }
  return cache.mini
 }
 function atlas(g,x,y,w,h,list,selected,mag=1,labels=false){
  const sc=G.scene,p=list[selected],city=G.name==='belt';
  const sx=w*mag/sc.mapW,sy=h*mag/sc.mapH;
  const l=clamp(w*.5-p.x*sx,w*(1-mag),0),t=clamp(h*.5-p.y*sy,h*(1-mag),0);
  const U=a=>R(x+l+a*sx),V=a=>R(y+t+a*sy);
  g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.imageSmoothingEnabled=true;
  g.drawImage(base(),x+l,y+t,w*mag,h*mag);
  rect(g,x,y,w,h,'#11122e46');
  if(city){
   const path=[P,...sc.nav.route(P,p)];
   for(const [width,color]of [[6,'#101329'],[3,'#ffe08f']]){
    g.lineJoin='round';g.lineWidth=width;g.beginPath();for(const q of path)g.lineTo(U(q.x),V(q.y));
    g.strokeStyle=color;g.stroke()
   }
  }
  const pos=list.map(q=>({x:U(q.x),y:V(q.y)}));
  for(let i=0;i<list.length;i++){
   const q=list[i],a=pos[i].x,b=pos[i].y,main=city?q.id===target().id:!i;
   const c=i===selected?'#ffe9a0':main?'#ff9646':'#8feae2',s=i===selected?11:8;
   oval(g,a,b,s+3,s+3,'#13142c');oval(g,a,b,s,s,c);oval(g,a,b,s-4,s-4,'#29203b');
   if(labels){
    const label=q.label.toUpperCase();g.font='bold 14px monospace';g.textAlign='center';
    const ww=R(g.measureText(label).width+12),xx=clamp(a,x+ww/2+1,x+w-ww/2-1),yy=b>y+h-30?b-23:b+23;
    rect(g,xx-ww/2,yy-11,ww,21,'#12142def');g.fillStyle=c;g.fillText(label,xx,yy+5)
   }
  }
  const u=U(P.x),v=V(P.y);oval(g,u,v,10,10,'#1b1228');oval(g,u,v,7,7,'#fff');oval(g,u,v,4,4,'#4996fd');
  g.restore();return pos
 }
 function preview(){
  const [c,g]=mkC(640,384),a=points(),sel=Math.max(0,a.findIndex(q=>q.id===(G.scene.track||target()).id));
  atlas(g,0,0,640,384,a,sel);return c
 }
 function map(){
  releaseControls();G.paused=true;
  const sc=G.scene,city=G.name==='belt',list=points(),[cv,g]=mkC(2,2);
  let focus=Math.max(0,list.findIndex(q=>q.id===(sc.track||target()).id)),mag=1,boxes,pins,last;
  const back=()=>{closeMenu();G.paused=false;releaseControls()};
  const zoom=()=>{mag=mag===1?2:1;frame(true)};
  const shift=n=>{focus=(focus+n+list.length)%list.length;frame(true);sfx.menu()};
  const choose=()=>{if(city){sc.track=list[focus].id===target().id?null:list[focus];sc.aim=null}back()};
  const primary=()=>{if(city){sc.track=null;sc.aim=null}back()};
  const buttons=[{t:'Anterior',fn:()=>shift(-1)},{t:'Próximo',fn:()=>shift(1)},{t:'Ampliar',fn:zoom},
   ...(city?[{t:'Traçar rota',fn:choose},{t:'Missão principal',fn:primary}]:[]),{t:'Voltar',fn:back}];
  const menuItems=buttons.map((a,i)=>({t:a.t,fn:()=>{if(i<=2){open(i);a.fn()}else a.fn()}}));
  function resize(){
   const sw=innerWidth-SA.l-SA.r,sh=innerHeight-SA.t-SA.b,wide=sw>sh*1.12;
   const w=wide?1024:570,h=wide?560:944;
   cv.width=w;cv.height=h;const scale=Math.min(sw/w,sh/h),css=$('mwrap').style;
   for(const [k,v] of [['w',w*scale],['h',h*scale],['x',(SA.l-SA.r)/2],['y',(SA.t-SA.b)/2]])css.setProperty('--mapa-'+k,v+'px');
   $('mtext').appendChild(cv);
   const x=wide?721:20,y=wide?157:620,bw=w-x-20;
   boxes=[[x,y,bw*.48,58],[x+bw*.52,y,bw*.48,58],[x,y+68,bw,55]];
   if(city)boxes.push([x,y+133,bw,55],[x,y+198,bw,55]);
   boxes.push([x,h-66,bw,50]);
   Array.from($('mitems').children).forEach((b,i)=>{
    if(!boxes[i])return;
    const [left,top,width,height]=boxes[i];
    Object.assign(b.style,{left:left/w*100+'%',top:top/h*100+'%',width:width/w*100+'%',height:height/h*100+'%'})
   });
   frame(true)
  }
  function frame(force){
   if(!G.menu||!boxes||!force&&G.menu.sel===last)return;
   last=G.menu.sel;const W=cv.width,H=cv.height,wide=W>600,w=wide?676:538,h=R(w*.743),x=wide?721:20;
   function print(t,x,y,size,c,align='left'){
    g.font='bold '+size+'px monospace';g.textAlign=align;g.fillStyle=c;g.fillText(t,x,y)
   }
   rect(g,0,0,W,H,'#121328');rect(g,11,18,w+10,h+10,'#74566b');rect(g,13,20,w+6,h+6,'#e4bc7a');
   pins=atlas(g,16,23,w,h,list,focus,mag,true);
   const y=wide?42:h+60;
   print(city?'BELT':'GRUTA DAS RUNAS',x,y,28,'#ffda8c');
   print(list[focus].label.toUpperCase(),x,y+41,24,'#fffcf0');
   print(city?'Rota dourada  ·  Você em azul':'Você em azul',x,y+76,16,'#95d4d7');
   if(!wide)print('Toque para selecionar',x,y+108,18,'#cac6d8');
   boxes.forEach(([u,v,b,d],i)=>{
    const on=i===last;rect(g,u,v,b,d,on?'#ffe5a2':'#49445e');rect(g,u+2,v+2,b-4,d-4,on?'#835439':'#25243c');
    print((i===2&&mag>1?'Reduzir':buttons[i].t).toUpperCase(),u+b/2,v+d/2+7,wide?19:22,on?'#fff7ce':'#fff','center')
   })
  }
  cv.onpointerup=e=>{
   const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*cv.width/r.width,y=(e.clientY-r.top)*cv.height/r.height;
   let d=55,i=-1;
   pins.forEach((pt,j)=>{const q=Math.hypot(pt.x-x,pt.y-y);if(q<d){i=j;d=q}});
   if(i!==-1){focus=i;frame(true);sfx.menu()}
  };
  function open(sel){
   openMenu({title:area(),text:[],items:menuItems,sel,cityGuide:true,atlas:{resize,frame,zoom,back,shift},guide:true,shift,back:true})
  }
  open(city?3:2)
 }
 return {street:build,enter,update,draw,area,local,map,preview,shortcut,practice,spawn,save,ready,target,venues,voidAt}
})();

/* A perseguição reaproveita o perfil dos prédios e as calçadas da cidade.
   Os limites e o passo da IA são os definidos pelos encontros originais. */
const Fundicoes=(()=>{
 const {rect,stamp,line,pattern,oval,mosaic}=Psico;
 const {round:R,sin}=Math,cache={};
 function skyline(g,W,y){
  const names=['house','garden','clock','books','court','forge','dock'];
  rect(g,0,0,W,y,'#25536a');
  for(let i=0;i<W+90;i+=65)stamp(g,names[(i/65)%7],i,y-28-(i%22),72);
  rect(g,0,0,W,y,'#08214188');
  for(let i=0;i<W+100;i+=132)stamp(g,['dock','forge','boiler','dock','house'][i/132%5],i,y,136);
  rect(g,0,0,W,y,'#12223933')
 }
 function trim(g,x,y,w){
  rect(g,x,y,w,6,'#271c30');rect(g,x,y+1,w,2,'#dea05e');rect(g,x,y+3,w,1,'#815345');
  for(let i=0;i<w-3;i+=19)rect(g,x+i,y+1,2,2,'#482c33')
 }
 function docks(g,L){
  skyline(g,L.W,L.G0);
  rect(g,0,L.G0,L.W,L.Q-L.G0,pattern(g,'stone'));
  rect(g,0,L.G0,L.W,L.Q-L.G0,'#27324987');
  for(let x=0;x<L.W;x+=68)stamp(g,'freight',x,L.G0,47);
  trim(g,0,L.G0,L.W);
  // A janela que conduz a cena fica alinhada com L.win.
  rect(g,1059,41,43,40,'#35253a');rect(g,1061,43,39,36,'#ffbc69');rect(g,1063,45,35,32,'#4f3031');
  for(const y of [178,326]){
   rect(g,0,y,L.W,6,'#271f2a');rect(g,0,y,L.W,2,'#b99973');
   for(let x=0;x<L.W;x+=18)rect(g,x,y,2,4,'#483240')
  }
  for(const x of [96,461,829,1130])stamp(g,'lamp',x,L.G0,24);
  trim(g,0,L.Q-3,L.W)
 }
 function gate(g,L){
  skyline(g,L.W,148);
  rect(g,0,L.F,L.W,L.H-L.F,pattern(g,'slate'));rect(g,0,L.F,L.W,L.H-L.F,'#16193752');
  stamp(g,'boiler',64,147,139);stamp(g,'dock',410,150,169);
  stamp(g,'gate',240,154,172);trim(g,0,L.F,L.W);
  for(let i=0;i<8;i++){
   const x=65+i*3,y=124-i*19;
   g.strokeStyle='#242338';g.lineWidth=7;g.beginPath();g.ellipse(x,y,i%2?5:10,15,.15,0,7);g.stroke();
   g.strokeStyle='#d6a35e';g.lineWidth=2;g.stroke()
  }
  for(let i=0;i<2;i++){
   rect(g,203+i*37,56,37,94,pattern(g,'slate'));
   rect(g,204+i*37,56,1,94,'#cf9768');rect(g,234+i*8,89,4,6,'#e7c889')
  }
  for(let j=0;j<3;j++)trim(g,187-j*3,L.F+j*5,106+j*6);
  for(let x=206;x<298;x+=64)rect(g,x,166,4,234,'#c58954');
  mosaic(g,240,261,68,41,'#ae8a65');
  stamp(g,'freight',30,155,47);stamp(g,'freight',449,151,58)
 }
 function roofs(g,L){
  skyline(g,L.W,158);
  for(const [i,{x0,x1,rt,rb,k}]of L.B.entries()){
   const w=x1-x0;
   rect(g,x0,rt,w,rb-rt,pattern(g,k==='slate'||k==='tar'?'slate':'stone'));
   rect(g,x0,rt,w,rb-rt,['#15484479','#1f214060','#27304777','#74352351'][i%4]);
   trim(g,x0,rt,w);trim(g,x0,rb-3,w);
   for(let x=x0+14;x<x1-12;x+=51){
    rect(g,x,rt+6,3,rb-rt-9,'#18243899');rect(g,x,rt+6,1,rb-rt-9,'#b3ced377')
   }
   for(const x of [x0+3,x1-6])rect(g,x,rt,3,rb-rt,'#dc9854');
   for(const x of [x0+16,x1-16])stamp(g,'torch',x,rt+3,15);
   for(let x=x0+38;x<x1-18;x+=55){
    rect(g,x-9,rb+24,20,40,'#302234');rect(g,x-7,rb+26,16,32,'#ffc265');
    rect(g,x,rb+24,2,36,'#42283d');rect(g,x-7,rb+46,17,2,'#5e3737')
   }
  }
 }
 function night(sc){
  const map={h_docks:docks,h_gate:gate,h_roofs:roofs}[sc.key];if(!map)return;
  if(!cache[sc.key]){
   const [c,g]=mkC(sc.L.W,sc.L.H);map(g,sc.L);cache[sc.key]=c
  }
  ctx.drawImage(cache[sc.key],0,0);
  if(sc.key==='h_roofs'){
   const t=RM?0:G.t;
   for(const b of sc.L.B){
    if(b.x1<cam.x||b.x0>cam.x+VIEW.w)continue;
    for(let x=b.x0+15;x<b.x1-10;x+=35){
     const y=b.rt-4-10*sin((x-b.x0)*Math.PI/(b.x1-b.x0));
     glow(x,y,10,'#ffe4a2',.34+.1*sin(t*.08+x));rect(ctx,x,y,2,2,'#ffde79')
    }
   }
  }
 }
 function midnight(L){
  const [x,y]=BELT.CLOCK;
  const offX=x-240,offY=y-L.F;
  const street=BeltWorld.street();
  ctx.save();ctx.translate(-offX,-offY);ctx.drawImage(street.bg,0,0);
  for(const p of street.props){
   if(p.px+p.sw<offX||p.px>offX+480||p.py>offY+300||p.y<offY)continue;
   stamp(ctx,p.kind,p.x,p.y,p.sw)
  }
  ctx.restore()
 }
 return {night,skyline,midnight}
})();
