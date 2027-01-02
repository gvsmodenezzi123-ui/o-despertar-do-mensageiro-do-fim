// Coordenadas do mundo. Cada trilha liga os centros de duas clareiras.
// A máscara de colisão e o mapa de bolso vêm do mesmo traçado.
const ROTAS=(()=>{
 const W=3200,H=1800;
 const bacia={
  key:'a_bacia',end:12,
  nodes:[
   [50,940,'Passo de Razim'],[360,940,'Pedra do Vigia','sphinx'],[620,680,'Colunas Partidas','pillar'],
   [1030,690,'Mercado Soterrado','tent1'],[1200,990,'Poço das Três Luas','palm'],
   [1600,980,'Pátio das Lanternas','lamp'],[1880,760,'Santuário de Sal','statue'],
   [1890,420,'Escadaria do Sol','obelisk'],[2280,370,'Arcos Gêmeos','dome'],
   [2500,670,'Estrada dos Reis','sphinxL'],[2650,990,'Muralha Caída','wall2'],
   [2910,970,'Vigília da Vila','banner'],[3160,970,'Vila Esquecida'],
   [360,1330,'Poço Seco','wagon'],[780,1500,'Costa das Costelas','ribL'],
   [1090,1350,'Campo de Urnas','jar1'],[1550,1510,'Pedreira','rock2'],
   [2100,1390,'Ninho da Matriarca','skull'],[2320,1110,'Acampamento Vazio','ntent'],
   [2950,1460,'Túmulo sem Nome','head'],[900,280,'Altar do Poente','sphinx'],
   [1430,310,'Ponte dos Ventos','pillar'],[300,300,'Abrigo dos Cartógrafos','tent2'],
   [2870,290,'Farol Extinto','brazier']
  ],
  routes:[[0,1,2,3,4,5,6,9,10,11,12],[1,13,14,15,4],[15,16,17,18,10],[5,17],[10,19],[2,20,21,7,8,9],[3,20],[20,22],[7,6],[9,23]],
  main:[0,1,2,3,4,5,6,9,10,11,12],
  caches:{13:'agua',22:'selo',14:'selo',19:'selo',23:'cofre',8:'incenso',16:'tamara',18:'oleo'},
  foes:[2,3,6,7,8,9,10,13,14,15,16,17,18,19,20,22,23],water:4
 };
 const fuga={
  key:'a_escape',end:11,
  nodes:[
   [440,420,'Duna do Duelo'],[730,440,'Sentinela','tbanner'],[980,740,'Desfiladeiro Rubro','rib'],
   [880,1100,'Baixada dos Espinhos','skull'],[1270,1230,'Caravana Perdida','wagon'],
   [1590,980,'Cisterna de Basalto','palm'],[1920,990,'Portão das Cinzas','wall3'],
   [2160,750,'Torre Quebrada','pillar'],[2540,770,'Campo de Estandartes','tbanner'],
   [2560,1130,'Fosso dos Reis','head'],[2780,1350,'Último Marco','obelisk'],
   [3020,1350,'Fronteira de Magnólia'],[1180,260,'Trilha dos Batedores','tent0'],
   [1540,420,'Dorso do Dragão','ribL'],[1950,260,'Águia de Pedra','sphinx'],
   [2190,440,'Posto da Guarda','ntent'],[540,850,'Esconderijo','wall4'],
   [380,1330,'Fonte Velada','palm'],[800,1550,'Sepultura do Guia','statue'],
   [1610,1540,'Leito do Rio','rock1'],[2020,1480,'Refúgio das Brasas','brazier'],
   [2240,1210,'Quebra-Vento','wall1'],[2950,480,'Fenda de Âmbar','colossus'],
   [2700,230,'Bastião','banner']
  ],
  routes:[[0,1,2,3,4,5,6,7,8,9,10,11],[1,12,13,14,15,7],[13,5],[2,16,17,18,3],[4,19,20,21,9],[6,21],[8,22,23],[15,23]],
  main:[0,1,2,3,4,5,6,7,8,9,10,11],
  caches:{12:'incenso',17:'agua',18:'oleo',4:'tamara',14:'cuscuz',20:'cuscuz',22:'ouro',23:'tamara'},water:5,
  foes:[1,2,3,4,6,7,8,9,10,12,13,14,15,16,18,19,21,22,23]
 };
 const room=C3LAY.rooms.bacia={W,H,name:'BACIA DAS TRÊS LUAS',props:[],spawns:[],well:[1240,948],
  exits:[{side:'w',a:865,b:1015,to:'d2',at:[1050,400]},{side:'e',a:895,b:1045,to:'d3',at:[44,330]}]};
 for(const [id,to,at] of [['d2','d3',[60,940]],['d3','d2',[3140,970]]]){
  Object.assign(C3LAY.rooms[id].exits.find(e=>e.to===to),{to:'bacia',at})
 }
 function build(r){
  if(C2ENV[r.key])return;
  const [c,g]=mkC(W,H),[mask,m]=mkC(W,H),rand=prng(r===bacia?335:901);
  const tile=C2ENV.a_dune;
  for(let i=0;i<5;i++)for(let j=0;j<5;j++){
   g.save();g.translate((i+i%2)*710,(j+j%2)*420);g.scale(i%2?-1:1,j%2?-1:1);
   g.drawImage(tile,95,120,710,420,0,0,710,420);g.restore()
  }
  // Variação de cor local entre o sal, a argila e a areia da caravana.
  for(const [i,color] of r===bacia?[[14,'#b0453959'],[6,'#fff4dd75'],[23,'#dc8e3460'],[4,'#66c6ac44']]:[[3,'#9c334965'],[19,'#56335360'],[14,'#f6c56b70'],[5,'#4e808852']]){
   const [x,y]=r.nodes[i],light=g.createRadialGradient(x,y,60,x,y,670);
   light.addColorStop(0,color);light.addColorStop(1,color.slice(0,7)+'00');
   g.fillStyle=light;g.fillRect(x-670,y-670,1340,1340)
  }
  r.props=[];r.steps=[];
  const paths=[];
  for(const seq of r.routes)for(let i=1;i<seq.length;i++){
   const [x,y]=r.nodes[seq[i-1]],[X,Y]=r.nodes[seq[i]];
   const n=Math.ceil(Math.hypot(X-x,Y-y)/4);
   for(let j=0;j<=n;j++)paths.push([x+(X-x)*j/n,y+(Y-y)*j/n])
  }
  function prop(k,x,y){
   const im=C2ENV['a_'+k];
   // Corredor livre para correr e esquivar em qualquer entroncamento.
   const fits=(u,v)=>!paths.some(([px,py])=>Math.abs(px-u)<im.width*.40+13&&Math.abs(py-v+3)<16)
    && !r.props.some(([id,l,t])=>{
      const o=C2ENV[id];return Math.abs(l+o.width/2-u)<(im.width+o.width)*.37&&Math.abs(t+o.height-v)<19
    });
   const offsets=[[0,0],[-32,0],[32,0],[0,-30],[0,32],[-55,-23],[55,-23],[0,-60],[-66,26],[66,26],[96,0],[-96,0]];
   for(const [dx,dy] of offsets)if(fits(x+dx,y+dy)){
    r.props.push(['a_'+k,Math.round(x+dx-im.width/2),Math.round(y+dy-im.height)]);return
   }
  }
  m.fillStyle='white';
  function sand(x,y,a,b){
   m.beginPath();m.ellipse(x,y,a,b,0,0,Math.PI*2);m.fill()
  }
  for(const seq of r.routes)for(let i=1;i<seq.length;i++){
   const u=seq[i-1],v=seq[i],[x,y]=r.nodes[u],[X,Y]=r.nodes[v],d=Math.hypot(X-x,Y-y);
   const main=seq===r.routes[0],width=main?94:73;
   const bend=(rand()-.5)*65;
   for(let t=0;t<d;t+=10){
    const s=t/d,q=Math.sin(Math.PI*s)*bend,px=x+(X-x)*s-(Y-y)*q/d,py=y+(Y-y)*s+(X-x)*q/d;
    const w=width+rand()*9+10*Math.sin(s*9);
    sand(px,py,w,w*.91);
    if(t%90===40&&d-t>60){
     const side=rand()<.5?-1:1;
     prop('rock'+Math.floor(rand()*3),px+side*(Y-y)*w/d,py-side*(X-x)*w*.91/d+7)
    }
    if(main&&t%90===40)r.steps.push([Math.round(px),Math.round(py),Math.atan2(Y-y,X-x)])
    for(let n=0;n<15;n++){
     g.fillStyle=n%3?'#fff1af39':'#92374035';
     g.fillRect(Math.floor(px+rand()*26-13),Math.floor(py+rand()*22-11),1+rand()*3|0,1)
    }
   }
  }
  r.nodes.forEach(([x,y,name,k],i)=>{
   const start=r===fuga&&i===0;
   sand(x,y,start?210:158+rand()*28,start?164:120+rand()*21);
   if(!k)return;
   prop(k,x-56,y-45);
   if(/tent|wagon/.test(k)){prop('jar0',x+53,y-38);prop('tent3',x+94,y-52)}
   else if(/rib|skull/.test(k)){prop('rib',x+86,y-48);prop('ribL',x+115,y-32)}
   else if(/palm/.test(k)){prop('palm',x+60,y-50);prop('jar0',x+32,y-16)}
   else if(/sphinx|obelisk|statue|dome|head|pillar/.test(k)){prop('pillar',x+79,y-45);prop('brazier',x+54,y-30)}
   else {prop('rock0',x+74,y-51);prop('rock1',x+114,y-23)}
   if(r.caches[i])r.props.push(['a_jar1',x+12,y+6,'nosolid'])
  });
  if(r===bacia){
   room.props=r.props;
   for(const i of r.foes){
    const [x,y]=r.nodes[i];room.spawns.push([x-33,y+16,i%3?'scorp':'worm']);
    if([8,14,17,19].includes(i))room.spawns.push([x+58,y+40,'scorp'])
   }
  }else{
   r.props.push(['a_well',1602,890]);prop('obelisk',3020,1275);prop('obelisk',3020,1430);
  }
  C2ENV[r.key]=c;C2ENV[r.key+'_m']=mask;
  r.blocked=hVoid(r.key,W,H);
  ART.map(c,r.key);
  // A navegação já possui uma cópia compacta da máscara.
  delete C2ENV[r.key+'_m'];mask.width=1;
  const [mini,mg]=mkC(104,58);r.mini=mini;

  mg.fillStyle='#100e24de';mg.fillRect(0,0,104,58);
  for(let y=0;y<58;y++)for(let x=0;x<104;x++)if(!r.blocked(x*W/104,y*H/58)){
   mg.fillStyle='#79617a';mg.fillRect(x,y,1,1)
  }
 }
 function enter(sc,r){
  sc.trilha=r;sc.visited=new Set();sc.patrols=new Set();sc.local=-1;
  const state=aeState();sc.loot=state[r.key]||(state[r.key]={});
  if(r!==fuga)return;
  build(r);sc.key=r.key;sc.mapW=W;sc.mapH=H;sc.L={W,H};
  sc.bounds={x:4,y:4,w:W-8,h:H-8};sc.voidAt=r.blocked;
  sc.props=layProps(r.props);autoSolids(sc);
 }
 function seals(sc){return [14,19,22].filter(i=>sc.loot[i]).length}
 function take(sc,i){
  const r=sc.trilha,k=r.caches[i];
  if(!k||sc.loot[i])return;
  if(k==='cofre'&&seals(sc)<3){
   if(!sc.locked){toast('Farol · encontre os três selos violeta');sc.locked=true}
   return
  }
  sc.loot[i]=1;sfx.ok();burst(P.x,P.y-16,12,['#fff4b0','#e89549'],1.3,20,1);
  if(k==='selo'){gainXP(40);toast('Selo do Farol · '+seals(sc)+'/3')}
  else if(k==='cofre'){addCoins(120);gainXP(180);toast('Tesouro do Farol · 120 moedas + 180 XP')}
  else if(k==='ouro'){addCoins(80);toast('Soldos da guarda · 80 moedas')}
  else giveItem(k)
 }
 function tick(sc){
  const r=sc.trilha;
  if(!r||G.cut||P.dead)return;
  let best=Infinity;
  r.nodes.forEach(([x,y],i)=>{
   const d=(P.x-x)**2+(P.y-y)**2;
   if(d<best){best=d;sc.local=i}
   if(d<110*110&&!sc.visited.has(i)){
    sc.visited.add(i);
    if(r===bacia&&i!==0&&i!==r.end)awardVisit('bacia/'+i,r.caches[i]?100:65)
   }
   if(r.caches[i]&&(P.x-x-23)**2+(P.y-y-43)**2<27*27)take(sc,i);
   if(r!==fuga)return;
   if(i===r.water&&d<64*64&&!sc.refuge){
    sc.refuge=true;P.hp=P.hpMax;sfx.ok();saveCk('a3dune',{refuge:true});
    toast('Cisterna · vida recuperada e progresso salvo')
   }
   if(d<198*198&&r.foes.includes(i)&&!sc.patrols.has(i)){
    sc.patrols.add(i);sc.spawn++;
    humSpawn(sc,[3,6,9,13,15,22].includes(i)?'carrasco':'soldado',x,y);
    if([4,8,14,19,23].includes(i))humSpawn(sc,'soldado',x+32,y+16)
   }
  });
  const name=r.nodes[sc.local][2];
  obj(r===bacia?name+' · '+(seals(sc)===3&&!sc.loot[23]?'Farol a nordeste':'Vila · Nv. '+accessLv.village)+' · '+seals(sc)+'/3 selos':name+' · Fuja até a fronteira');
 }
 function floor(sc){
  const r=sc.trilha;if(!r)return;
  ctx.save();
  for(const [x,y,a] of r.steps){
   if(Math.abs(x-P.x)>VIEW.w||Math.abs(y-P.y)>VIEW.h)continue;
   for(let j=-5;j<=5;j++){
    const u=2-Math.abs(j),xx=x+Math.round(u*Math.cos(a)-j*Math.sin(a)),yy=y+Math.round(u*Math.sin(a)+j*Math.cos(a));
    ctx.fillStyle='#8e4936';ctx.fillRect(xx-1,yy,4,2);
    ctx.fillStyle='#fff2af';ctx.fillRect(xx,yy,2,1)
   }
  }
  for(const id in r.caches)if(!sc.loot[id]){
   const [x,y]=r.nodes[id];if(dist(P.x,P.y,x,y)>VIEW.w)continue;
   const color=r.caches[id]==='selo'?'#b562ff':'#ffd666';
   const h=y+1+(RM?0:Math.round(3*Math.sin(G.t*.08+Number(id))));
   glow(x+23,h,16,color,.52);
   for(let j=-5;j<=5;j++){
    const w=3-Math.floor(Math.abs(j)*.6);
    ctx.fillStyle='#441933';ctx.fillRect(x+22-w,h+j,3+2*w,1);
    ctx.fillStyle=j<0?'#fff6db':color;ctx.fillRect(x+23-w,h+j,1+2*w,1)
   }
  }
  ctx.restore()
 }
 // O mapa pequeno e o grande usam a mesma rota por trechos de trilha.
 // O cálculo só é refeito ao mudar de clareira ou de destino.
 const itineraries=new WeakMap();
 function target(sc){
  const r=sc.trilha;
  if(G.prog.sideGoal===(r.labels?'ecos':r.key)){
   if(r===fuga)return sc.loot[22]?r.end:22;
   const steps=r===bacia?[22,14,19,23]:[12,21,17,10];
   return steps.find(i=>!sc.loot[i])??r.end
  }
  return r.end
 }
 function route(sc){
  const r=sc.trilha,to=target(sc);
  let from=0,nearest=Infinity;
  for(let i=0;i<r.nodes.length;i++){
   const n=r.nodes[i],d=(n[0]-P.x)**2+(n[1]-P.y)**2;
   if(d<nearest){nearest=d;from=i}
  }
  const keep=itineraries.get(r);
  if(keep&&keep.from===from&&keep.to===to)return keep;
  const cost=r.nodes.map(()=>Infinity),prev=[],done=new Set();cost[from]=0;
  while(done.size<r.nodes.length){
   let u=-1,best=Infinity;
   for(let i=0;i<cost.length;i++)if(!done.has(i)&&cost[i]<best){u=i;best=cost[i]}
   if(u<0||u===to)break;
   done.add(u);
   for(const seq of r.routes)for(let k=1;k<seq.length;k++){
    const a=seq[k-1],b=seq[k],v=u===a?b:u===b?a:-1;
    if(v<0||done.has(v))continue;
    const U=r.nodes[u],V=r.nodes[v],d=cost[u]+Math.hypot(V[0]-U[0],V[1]-U[1]);
    if(d<cost[v]){cost[v]=d;prev[v]=u}
   }
  }
  const points=[];for(let i=to;i!=null;i=prev[i])points.unshift(i);
  const plan={from,to,points};itineraries.set(r,plan);return plan
 }
 function drawRoute(sc,g,sx,sy,width){
  const r=sc.trilha,{points,to}=route(sc);
  g.save();g.lineWidth=width;g.strokeStyle=to===r.end?'#ffcc76':'#85ffdd';
  g.beginPath();
  for(const i of points){const n=r.nodes[i];g.lineTo(sx(n[0]),sy(n[1]))}
  g.stroke();
  const [x,y]=r.nodes[to],radius=width===1?3:6;
  g.lineWidth=width===1?1:2;g.strokeRect(sx(x)-radius,sy(y)-radius,2*radius+1,2*radius+1);
  g.restore()
 }
 function journal(sc){
  const r=sc.trilha,island=!!r.labels,basin=r===bacia,id=island?'ecos':r.key;
  const goal=island?'Cruze a Ponte de Corda · Nv. '+accessLv.bridge:basin?'Chegue à vila a leste · Nv. '+accessLv.village:'Atravesse as dunas até a fronteira.';
  const quest=island?'Farol das Almas':basin?'Tesouro do Farol':'Soldos da guarda';
  const done=sc.loot[island?10:basin?23:22];
  const note=done?'Concluída.':island?'Almas '+ECOS.count(sc)+'/3 · Derrote os guardiões, liberte as almas e acenda o farol.':basin?'Selos '+seals(sc)+'/3 · Reúna os selos e abra o cofre no Farol Extinto.':'Procure a bolsa da guarda na Fenda de Âmbar.';
  const mark=side=>{
   if(side)G.prog.sideGoal=id;else delete G.prog.sideGoal;
   open(sc)
  };
  openMenu({title:'MISSÕES',text:[
   {t:'Capítulo '+(island?2:3)+' · '+r.nodes[r.end][2],x:goal},
   {t:quest+' · Opcional',x:note},
   {t:'Rota marcada',x:r.nodes[target(sc)][2]}
  ],items:[{t:'MARCAR PRINCIPAL',fn:()=>mark(false)},...(!done?[{t:'MARCAR OPCIONAL',fn:()=>mark(true)}]:[]),{t:'VOLTAR',fn:pause}],back:true})
 }
 function mini(sc){
  const r=sc.trilha;
  if(!r||!G.hud||G.cut||G.menu||dlg.on||sc.near||P.dead)return;
  ctx.save();viewBegin();
  ctx.translate(Math.round(VIEW.w/2)-52,VIEW.h-64);
  ctx.fillStyle='#291c34';ctx.fillRect(-2,-2,108,62);
  ctx.fillStyle='#bd9355';ctx.fillRect(-1,-1,106,60);
  ctx.drawImage(r.mini,0,0);
  drawRoute(sc,ctx,x=>Math.round(x*104/W),y=>Math.round(y*58/H),1);
  const dot=(x,y,c,n)=>{ctx.fillStyle=c;ctx.fillRect(Math.round(x*104/W)-n,Math.round(y*58/H)-n,2*n+1,2*n+1)};
  r.nodes.forEach(([x,y],i)=>{
   const k=r.caches[i];
   if(i===r.end)dot(x,y,'#ffc344',2);
   else if(i===r.water)dot(x,y,'#64e4ea',2);
   else if(k&&!sc.loot[i])dot(x,y,(k==='selo'||k==='alma')?'#e0a4ff':'#ffe192',1);
   else if(sc.visited.has(i))dot(x,y,'#dba682',1)
  });
  dot(P.x,P.y,'#150e27',2);dot(P.x,P.y,'#fff',1);
  ctx.restore()
 }
 const terrain=new WeakMap();
 function atlas(sc){
  const r=sc.trilha,[c,g]=mkC(480,300),sx=x=>Math.round(x*.14)+16,sy=y=>Math.round(y*.14)+10;
  if(terrain.has(r))g.drawImage(terrain.get(r),0,0);
  else{
  g.fillStyle='#161227';g.fillRect(0,0,480,300);
  const inside=(x,y)=>!r.blocked((x-16)/.14,(y-10)/.14);
  for(let y=2;y<263;y++)for(let x=1;x<479;x++){
   if(!inside(x,y))continue;
   g.fillStyle=!inside(x,y-1)||!inside(x-1,y)?'#e5b67e':!inside(x,y+2)||!inside(x+1,y)?'#413857':'#62516c';
   g.fillRect(x,y,1,1)
  }
  const [tile,painter]=mkC(480,300);painter.drawImage(c,0,0);terrain.set(r,tile)
  }
  function mark(x,y,c){
   g.fillStyle='#22132e';g.fillRect(x-4,y-4,9,9);
   for(let j=-3;j<=3;j++){
    const w=3-Math.abs(j);g.fillStyle=c;g.fillRect(x-w,y+j,2*w+1,1)
   }
  }
  function label(x,y,t){
   g.font='bold 11px monospace';g.textAlign='center';
   x=clamp(x,6+t.length*3.5,474-t.length*3.5);
   g.fillStyle='#151127ed';g.fillRect(x-Math.ceil(t.length*3.5)-2,y-10,Math.ceil(t.length*7)+4,13);
   g.fillStyle='#ffe6bc';g.fillText(t,x,y)
  }
  drawRoute(sc,g,sx,sy,2);
  for(const [x,y] of r.steps){g.fillStyle='#edc184';g.fillRect(sx(x),sy(y),2,2)}
  r.nodes.forEach(([x,y],i)=>{
   const k=r.caches[i],a=sx(x),b=sy(y);
   if(i===r.end)mark(a,b,'#ffae3d');
   else if(i===r.water)mark(a,b,'#5defef');
   else if(k&&!sc.loot[i])mark(a,b,(k==='selo'||k==='alma')?'#cf85ff':'#ffe389');
   else if(sc.visited.has(i)){g.fillStyle='#c99e82';g.fillRect(a-2,b-2,4,4)}
  });
  const labels=r.labels||(r===bacia?{0:'Caravana',4:'Poço',6:'Santuário',12:'Vila',14:'Costelas',17:'Ninho',22:'Abrigo',23:'Farol'}:
   {0:'Duelo',3:'Baixada',5:'Cisterna',11:'Fronteira',13:'Dorso',19:'Rio seco',22:'Fenda'});
  for(const i in labels){const [x,y]=r.nodes[i];label(sx(x),sy(y)+(r.labels&&Number(i)===r.end?18:-10),labels[i])}
  mark(sx(P.x),sy(P.y),'#ffffff');
  g.fillStyle='#896451';g.fillRect(12,266,456,1);
  const legend=[['#ffffff','Você'],['#ffae3d','Destino'],['#5defef','Salvar'],['#ffe389','Tesouro']];
  if(r.labels)legend.push(['#cf85ff','Alma '+ECOS.count(sc)+'/3']);
  if(r===bacia)legend.push(['#cf85ff','Selo '+seals(sc)+'/3']);
  legend.forEach(([color,text],i)=>{
   const x=Math.round(24+455*i/legend.length);mark(x,283,color);
   g.textAlign='left';g.fillStyle='#f7e8d3';g.fillText(text,x+8,287)
  });
  return c
 }
 function open(sc){
  openMenu({title:sc.trilha.title||(sc.trilha===bacia?'BACIA DAS TRÊS LUAS':'DUNAS DA FRONTEIRA'),sub:'Destino · '+sc.trilha.nodes[target(sc)][2],text:[],items:[{t:'RETOMAR',fn:()=>{G.paused=false}},{t:'MISSÕES',fn:()=>journal(sc)},...(G.name==='c2room'?[{t:'REGIÃO',fn:AtlasPsico.open}]:[]),{t:'VOLTAR',fn:pause}],back:true});
  const c=atlas(sc);
  c.style.width='min(78vw, 88vh, 580px)';c.style.display='block';c.style.imageRendering='pixelated';
  $('mtext').appendChild(c);fitMenu()
 }
 return {bacia,fuga,build,enter,tick,floor,mini,atlas,open,route,journal}
})();
