// Arquipélago dos Ecos, entre o Bosque de Vidro e a Ponte de Corda.
const ECOS=(()=>{
 const W=3200,H=1800;
 const r={title:'ARQUIPÉLAGO DOS ECOS',water:5,end:11,
  nodes:[[55,1060,'Bosque de Vidro'],[380,1060,'Raízes'],[625,700,'Pomar de Cristal'],
   [1150,700,'Travessia dos Corvos'],[1330,1050,'Ruínas Baixas'],[1660,1100,'Fonte dos Ecos'],
   [1830,735,'Passo da Névoa'],[2380,735,'Guarita'],[2540,1070,'Escadaria'],
   [2890,1050,'Terraço'],[2890,650,'Farol das Almas'],[3140,650,'Ponte de Corda'],
   [335,300,'Jardim Mudo'],[840,265,'Torre das Serpes'],[1410,300,'Lago Suspenso'],
   [1870,270,'Mata das Cinzas'],[2430,260,'Altar do Céu'],[2850,230,'Ninho Alto'],
   [390,1490,'Floresta Invertida'],[900,1500,'Ilha das Esporas'],[1410,1500,'Pilares Afogados'],
   [1900,1500,'Claustro'],[2410,1500,'Vigília'],[2860,1510,'Jardim das Lanternas'],
   [850,1060,'Terra das Cascas'],[2140,1110,'Ponta do Vento']],
  routes:[[0,1,2,3,4,5,6,7,8,9,10,11],[1,18,19,24,1],[2,12,13,3],[3,14,15,6],[4,20,21,5],[7,16,17,10],[8,22,23,9],[5,25],[19,20],[21,22]],
  steps:[],labels:{0:'Bosque',5:'Fonte',10:'Farol',11:'Ponte',12:'Jardim',15:'Cinzas',17:'Ninho',19:'Esporas',21:'Claustro',23:'Lanternas'},
  caches:{12:'alma',14:'erva',17:'alma',18:'frag',20:'erva',21:'alma',23:'frag',25:'erva',10:'farol'}
 };
 const bridges=[2,6,19,21],souls=[12,17,21];
 const R=C2R.ecos={id:'ecos',n:'Arquipélago dos Ecos',W,H,trees:[],rocks:[],lanterns:[],columns:[],flowers:220,
  spring:[1660,1082],spawns:[],exits:[{side:'w',to:'t2',at:[566,186]},{side:'e',to:'t3',at:[34,140]}]};
 Object.assign(C2R.t2.exits.find(e=>e.to==='t3'),{to:R.id,at:[60,1060]});
 Object.assign(C2R.t3.exits.find(e=>e.to==='t2'),{to:R.id,at:[3140,650]});
 const guards={12:'mae',17:'carapaca',21:'mae'};
 for(const [i,[x,y]] of r.nodes.entries()){
  if([0,5,10,11].includes(i))continue;
  const k=guards[i]||['serpe','cuspidora','carapaca','corvo'][i%4];
  R.spawns.push([k,x-34,y+18]);
  if([3,4,7,9,12,13,15,17,19,21,23].includes(i))R.spawns.push([i%2?'serpe':'cuspidora',x+52,y-16])
 }
 function build(){
  if(R.cv)return;
  c2Init();c2UseEnv();
  const rand=prng(7351),[c,g]=mkC(W,H),[mask,m]=mkC(W,H);
  const beams=[],road=[],clear=[];
  m.fillStyle='#fff';
  function land(x,y,a,b){m.beginPath();m.ellipse(x,y,a,b,0,0,7);m.fill()}
  for(const seq of r.routes)for(let i=1;i<seq.length;i++){
   const u=seq[i-1],v=seq[i],[x,y]=r.nodes[u],[X,Y]=r.nodes[v];
   const d=Math.hypot(X-x,Y-y),bridge=bridges.includes(u)&&v===u+1;
   if(bridge)beams.push([x,X,y]);
   const bend=bridge?0:rand()*60-30;
   for(let j=0;j<=d;j+=4){
    const t=j/d,b=Math.sin(t*Math.PI)*bend,px=x+(X-x)*t-(Y-y)*b/d,py=y+(Y-y)*t+(X-x)*b/d;
    clear.push([x+(X-x)*t,y+(Y-y)*t]);
    if(!bridge&&j%8===0)land(px,py,86+rand()*20,72+rand()*18);
    if(seq===r.routes[0]){
     if(!bridge)road.push([px,py]);
     if(j%32===0)r.steps.push([px,py])
    }
   }
  }
  for(const [i,[x,y]] of r.nodes.entries()){
   land(x,y,165,119);
   for(let j=0;j<30;j++){
    const a=j*Math.PI/15;
    land(x+145*Math.cos(a),y+100*Math.sin(a),30+rand()*26,24+rand()*18)
   }
   if(i===0||i===11)continue;
   const grove=[1,2,12,15,18,19,23].includes(i);
   for(let j=0;j<14;j++){
    const a=j*2.4+i,px=Math.round(x+(90+rand()*59)*Math.cos(a)),py=Math.round(y+(65+rand()*39)*Math.sin(a));
    if(clear.some(([u,v])=>Math.abs(u-px)<31&&Math.abs(v-py)<26))continue;
    const list=j%5===0?R.lanterns:j%3===0?R.rocks:grove?R.trees:R.columns;
    if(![R.trees,R.columns,R.lanterns,R.rocks].some(l=>l.some(([u,v])=>Math.abs(u-px)<36&&Math.abs(v-py)<24)))list.push([px,py])
   }
  }
  // A relva, as lajes, o veio rochoso e as tábuas usam as texturas da própria nação.
  const [tile,t]=mkC(224,160);
  for(let i=0;i<2;i++)for(let j=0;j<2;j++){
   t.save();t.translate(i*224,j*160);t.scale(i?-1:1,j?-1:1);
   t.drawImage(C2ENV.t2,5,80,112,80,0,0,112,80);t.restore()
  }
  g.fillStyle=g.createPattern(tile,'repeat');g.fillRect(0,0,W,H);
  for(const [i,col] of [[12,'#8744bb66'],[5,'#19c9bb66'],[17,'#5683c766'],[21,'#54308299'],[23,'#be862d44']]){
   const [x,y]=r.nodes[i],light=g.createRadialGradient(x,y,15,x,y,420);
   light.addColorStop(0,col);light.addColorStop(1,col.slice(0,7)+'00');g.fillStyle=light;g.fillRect(x-420,y-420,840,840)
  }
  const [path,p]=mkC(96,20);p.drawImage(C2ENV.t2,0,180,96,20,0,0,96,20);
  g.fillStyle=g.createPattern(path,'repeat');
  for(const [x,y] of road){g.beginPath();g.ellipse(x,y,16+rand()*4,11+rand()*3,0,0,7);g.fill()}
  for(const [x,y] of r.steps){
   g.fillStyle='#85f8d6';g.fillRect(Math.round(x),Math.round(y),2,2)
  }
  g.save();g.beginPath();g.ellipse(1660,1082,61,27,0,0,7);g.clip();
  g.drawImage(C2ENV.fonte,148,90,124,60,1598,1052,124,60);g.restore();
  g.globalCompositeOperation='destination-in';g.drawImage(mask,0,0);g.globalCompositeOperation='source-over';
  const alpha=R.alpha=new Uint8Array(W*H);
  for(let y=0;y<H;y+=100){
   const data=m.getImageData(0,y,W,100).data;
   for(let i=0;i<W*100;i++)alpha[y*W+i]=+(data[i*4+3]>127)
  }
  mask.width=1;
  // Copiar cada fileira de rocha em lotes evita milhares de composições sobre o mapa.
  const rock=C2ENV.t2.getContext('2d').getImageData(0,267,600,90);
  const pixels=new Uint32Array(rock.data.buffer),edge=new Int32Array(W).fill(-100);
  for(let top=0;top<H;top+=100){
   const band=g.getImageData(0,top,W,100),out=new Uint32Array(band.data.buffer);
   for(let j=0;j<out.length;j++){
    const k=top*W+j,x=j%W,y=top+Math.floor(j/W);
    if(alpha[k]){edge[x]=y;continue}
    const h=y-edge[x];
    if(h<90)out[j]=pixels[600*h+(x%600)]
   }
   g.putImageData(band,0,top)
  }
  for(const [a,b,y] of beams){
   const start=a+140,end=b-140;
   for(let x=start;x<end;x+=12){
    const w=Math.min(12,end-x);
    g.drawImage(C2ENV.t3,126+(x-start)%360,118,w,44,x,y-33,w,66);
    if((x-start)%72===0){
     for(const side of [-1,1]){
      g.fillStyle='#392439';g.fillRect(x-2,y+side*23-12,6,18);
      g.fillStyle='#dca663';g.fillRect(x-1,y+side*23-11,4,2)
     }
    }
   }
   for(let h=y-20;h<=y+20;h++)alpha.fill(1,h*W+start,h*W+end)
  }
  R.cv=c;
  r.blocked=(x,y)=>x<0||y<0||x>=W||y>=H||!alpha[(y|0)*W+(x|0)];
  const [mini,mg]=mkC(104,58);r.mini=mini;
  mg.fillStyle='#100e24de';mg.fillRect(0,0,104,58);mg.fillStyle='#417870';
  for(let y=0;y<58;y++)for(let x=0;x<104;x++)if(!r.blocked(x*W/104,y*H/58))mg.fillRect(x,y,1,1)
 }
 function count(sc){return souls.filter(i=>sc.loot[i]).length}
 function enter(sc){
  sc.trilha=r;sc.visited=new Set();sc.loot=G.prog.ecos||(G.prog.ecos={});
  sc.guardians={};
  for(const i of souls){
   const [x,y]=r.nodes[i];sc.guardians[i]=sc.en.find(e=>e.k===guards[i]&&dist(e.x,e.y,x,y)<90)
  }
  for(const id in r.caches){
   if(sc.loot[id])continue;
   const [x,y]=r.nodes[id],k=r.caches[id];
   const it={x,y:y+10,r:34,label:k==='alma'?'Libertar alma':k==='farol'?'Abrir o Farol':'Abrir baú',fn:async()=>{
    if(sc.loot[id])return;
    if(k==='alma'&&sc.guardians[id]&&!sc.guardians[id].dead){toast('Derrote o guardião da ilha');return}
    if(k==='farol'&&count(sc)<3){toast('Liberte as três almas marcadas em violeta');return}
    it.off=true;sc.loot[id]=1;sfx.ok();burst(x,y-12,16,['#88f3fb','#c792ff'],1.7,25,1);
    if(k==='alma'){gainXP(64);toast('Almas libertas · '+count(sc)+'/3')}
    else if(k==='farol'){addCoins(75);gainXP(165);toast('Farol dos Ecos · 75 moedas e 165 XP')}
    else giveItem(k)
   }};
   sc.ints.push(it)
  }
 }
 function update(sc){
  if(G.cut||P.dead)return;
  let d=Infinity,name='';
  r.nodes.forEach(([x,y,n],i)=>{
   const a=dist(P.x,P.y,x,y);
   if(a<120)sc.visited.add(i);
   if(a<d){d=a;name=n}
  });
  obj(name+' · '+(count(sc)===3&&!sc.loot[10]?'Farol a nordeste':'Ponte · Nv. '+accessLv.bridge)+' · '+count(sc)+'/3 almas')
 }
 function draw(sc){
  for(const id in r.caches){
   const [x,y]=r.nodes[id];
   if(sc.loot[id]||dist(P.x,P.y,x,y)>VIEW.w)continue;
   if(r.caches[id]!=='alma'){blit(C2.chest,x-12,y-15);glow(x,y-12,17,'#ffcc70',.38);continue}
   const h=y-17+(RM?0:Math.round(3*Math.sin(G.t*.07)));
   glow(x,h,29,'#aa73fa',.65);ctx.fillStyle='#9055ce';ctx.fillRect(x-4,h-4,9,10);
   ctx.fillStyle='#e3baff';ctx.fillRect(x-3,h-6,7,10);ctx.fillRect(x-1,h-8,3,14);
   ctx.fillStyle='#fff';ctx.fillRect(x-1,h-3,3,5)
  }
 }
 return {build,enter,update,draw,count}
})();
