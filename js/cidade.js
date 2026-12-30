// Shibuya. Os exteriores compartilham uma única origem, câmera e malha de colisão.
// Na exploração avulsa, Journey impede alterações no save da campanha.
const Cidade=(()=>{
 const {width,height,bridges}=CidadeArte;
 const groups=['Colina de Dogenzaka','Colégio Meiryo','Centro de Shibuya','Jardim e beira-rio','Bairro da estação'];
 const {round:R,sin,cos,abs,hypot}=Math;
 let city,chosen=0;
 function leave(){G.skipTraining=true;G.paused=false;go('title')}
 async function prepare(){
   await CidadeArte.load();
   if(!city){
    const build=CidadeArte.build();
    CidadeLuz.prepare(build);CidadeAgua.prepare(build);city=build;
    for(const p of city.props)p.draw=drawObject;
    city.grid=grid(city);
    city.points=city.points.map(d=>d.id==='clinic'?{...d,x:d.x+48,y:d.y+33}:d)
   }
 }
 async function campaign(args={}){
  const scene=G.scene;
  try{await prepare()}catch{
   openMenu({title:'Sem conexão com Shibuya',items:[{t:'TENTAR NOVAMENTE',fn:()=>campaign(args)},{t:'TÍTULO',fn:leave}]});return
  }
  if(scene!==G.scene)return;
  shibuya().openCity=true;P.id='hakkai';G.prog.seen.hunters=1;
  const door=args.school?city.doors.find(d=>d.id==='school'):null;
  CidadeLuz.set(args.night??false,true);
  go('cidade',{...args,door,first:true});
  const room=city.doors.find(d=>d.id===args.room);
  if(room&&room.id!=='school')go('visita',{door:room})
 }
 async function lesson(){
  try{await prepare()}catch{await narr('Mapa indisponível. Tente abrir o celular outra vez.');return}
  chosen=4;await new Promise(resolve=>map(resolve))
 }
 async function start(){
  G.skipTraining=true;
  openMenu({title:'SHIBUYA',sub:'Abrindo a cidade…',items:[{t:'VOLTAR',fn:leave}]});
  const loading=G.menu;
  try{
   await prepare();if(loading!==G.menu)return;
   G.practice={col:G.col,prog:G.prog,stats:G.stats,buff:G.buff};
   Journey.init();G.prog.tut=true;G.col=G.prog.col;
   const params=new URLSearchParams(location.search);
   CidadeLuz.set(params.get('luz')==='noite',true);
   go('cidade',{first:true,spot:params.get('inicio')})
  }catch(e){
   console.error(e);
   if(G.menu===loading)openMenu({title:'SHIBUYA',sub:'Falha ao abrir os cenários.',items:[{t:'TENTAR DE NOVO',fn:start},{t:'VOLTAR',fn:leave}]})
  }
 }
 // Grade de navegação do guia. A pegada e os obstáculos são os mesmos da caminhada.
 // A busca reversa só roda ao escolher o destino. Seguir as luzes é opcional.
 function grid(sc){
  const q=6,w=Math.ceil(width/q),h=Math.ceil(height/q),n=w*h;
  const ok=new Uint8Array(n),queue=new Int32Array(n),prev=new Int32Array(n);
  const X=i=>i%w*q,Y=i=>Math.floor(i/w)*q;
  for(let i=0;i<n;i++){
   const x=X(i),y=Y(i);
   ok[i]=x>=10&&x<=1890&&y>=80&&y<=2184&&!blocked(x,y,sc)
  }
  function nearest(x,y){
   let best=-1,d=Infinity;
   const c=R(x/q)+w*R(y/q);
   for(let j=-2;j<=2;j++)for(let k=-2;k<=2;k++){
    const a=c+j*w+k;if(!ok[a])continue;
    const v=(X(a)-x)**2+(Y(a)-y)**2;
    if(v<d&&Passos.clear(sc,x,y,X(a),Y(a))){best=a;d=v}
   }
   return best
  }
  let root=-1;
  function build(target){
   root=nearest(target.x,target.y);prev.fill(-1);
   if(root===-1)return;
   prev[root]=root;queue[0]=root;
   const dirs=[1,w,-1,-w];
   for(let i=0,end=1;i<end;i++){
    const a=queue[i];
    for(let j=0;j<4;j++){
     const b=a+dirs[j];
     if(!ok[b]||prev[b]!==-1||blocked((X(a)+X(b))*.5,(Y(a)+Y(b))*.5,sc))continue;
     prev[b]=a;queue[end++]=b
    }
   }
  }
  function route(from,target){
   if(root!==nearest(target.x,target.y))build(target);
   let k=nearest(from.x,from.y);if(k<0||prev[k]<0)return [];
   const points=[];
   for(let last=-1;k!==root;last=k,k=prev[k]){
    if(last<0||prev[k]-k!==k-last)points.push({x:X(k),y:Y(k)})
   }
   points.push({x:X(k),y:Y(k)},target);
   const result=[];
   for(let i=0,p=from;i<points.length;){
    let j=i;
    while(j<points.length-1&&Passos.clear(sc,p.x,p.y,points[j+1].x,points[j+1].y))j++;
    p=points[j];result.push(p);i=j+1
   }
   return result
  }
  return {route}
 }
 function drawObject(){
  const p=this,behind=P.y<p.y&&P.y>p.py-4&&P.x>p.px-6&&P.x<p.px+p.sw+6;
  if(behind){
   const d=Math.min(P.x-p.px,p.px+p.sw-P.x,P.y-p.py);
   ctx.globalAlpha=clamp(.72-d*.06,.23,1)
  }
  CidadeLuz.object(p);
  if(p.key==='fountain')CidadeAgua.fountain(p);
  ctx.globalAlpha=1
 }
 function people(sc){
  const paths=[
   [355,355,126,355],[681,390,1074,390],[884,265,884,265],[116,646,235,646],
   [355,678,738,678],[814,624,1030,624],[1176,385,1400,385],[1508,325,1623,325],
   [1389,461,1389,461],[1670,440,1762,399],[1732,447,1732,447],[1562,642,1770,642],
   [1220,675,1420,675],[700,838,612,838],[104,1187,468,1187],[743,1179,563,1179],
   [1123,1162,1270,1162],[1364,1083,1364,1083],[1618,1136,1595,1136],
   [1690,976,1690,1043],[125,1382,508,1382],[676,1373,1180,1373],[1517,1372,1800,1372],
   [697,1526,466,1526],[965,1495,965,1734],[1310,1548,1382,1548],[1586,1663,1586,1663],
   [1148,1782,1450,1782],[671,1788,391,1788],[587,1849,587,2115],[1256,1962,1256,2145],
   [200,2115,448,2115],[773,2116,1041,2116],[863,2097,863,2097],[1603,2116,1419,2116],
   [1725,2171,1553,2171]
  ];
  Vida.setup(sc,paths)
 }
 function talk(sc,label,action){
  hint((TOUCH?'Ação':'Z')+' · '+label);
  if(inp.p('atk')){inp.eat('atk');action()}
 }
 function civilian(sc){
  if(Casos.busy()||Missoes.state().ticks){hint('');return}
  const a=Vida.nearest(sc);
  if(a)talk(sc,Vida.name(a.resident),()=>Vida.talk(sc,a));else hint('')
 }
 function air(sc){
  const x=cam.x,y=cam.y,X=x+VIEW.w,Y=y+VIEW.h,t=G.t;
  if(Y>1738&&y<1847){
   // A viga fica acima da calçada e perde opacidade durante a passagem.
   const rail=1806,lead=R((t*1.67+1370)%3830)-530;
   const a=clamp((abs(P.y-1804)-42)*.039,.22,1);
   for(let i=0;i<3;i++){
    const u=lead-i*165;if(u>X||u+164<x)continue;
    ctx.globalAlpha=P.x>u-10&&P.x<u+174?a:1;
    ctx.drawImage(CidadeArte.sprites.train,u,rail-66)
   }
   ctx.globalAlpha=a;
   for(const c of [599,1264])ctx.drawImage(sc.bg,c-76,1805,152,40,c-76,1805,152,40);
   ctx.globalAlpha=1
  }
  if(RM)return;
  for(const f of sc.flowers){
   if(f.x<x-130||f.x>X+65||f.y<y-22||f.y>Y+121)continue;
   for(let i=0;i<13;i++){
    const k=((t+i*73+f.x)%243)/243,u=f.x-58+i*7+53*k+sin(k*11+i)*13+6*CidadeLuz.wind(f.x,f.y,CidadeLuz.t),v=f.y-99+k*111+sin(i*19)*8;
    ctx.fillStyle=i%3?'#ffc1d6':'#fff3ed';ctx.fillRect(R(u),R(v),sin(k*17+i)>0?3:1,2)
   }
  }
 }
 function district(x,y){
  if(y>=1805)return y<1904?'Viaduto da estação':x<510||x>1350?'Feira do cais':'Estação de Shibuya';
  if(y>1436){
   for(const [a,w] of bridges)if(abs(x-a)<w/2&&y<1756&&(y>1550||a===920))return a===470?'Ponte vermelha':a===920?'Ponte de pedra':'Ponte de cedro';
   return y<1501?'Escadaria do rio':y>1734?'Cais sul':'Calçadão do rio'
  }
  if(y>1203)return y<1356&&abs(x-920)<184?'Cruzamento de Shibuya':'Avenida do rio';
  if(y>785)return x<820?'Rua da galeria':x<1030?'Avenida central':x<1500?'Rua do café':'Jardim das carpas';
  if(y>684)return 'Rua das cerejeiras';
  if(y<547&&x>1160&&x<1845)return 'Colégio Meiryo';
  if(y<384&&x>583&&x<1134)return 'Santuário';
  return x<779?'Dogenzaka':x<1090?'Praça das cerejeiras':'Alameda de Meiryo'
 }
 function guide(sc){
  if(!sc.target)return;
  if(hypot(sc.target.x-P.x,sc.target.y-P.y)<14){
   toast(sc.target.name);sc.target=null;return
  }
  if(G.t%12===0||!sc.route)sc.route=sc.grid.route(P,sc.target)
 }
 function trail(sc){
  if(!sc.target||!sc.route)return;
  let a=P;
  for(const b of sc.route){
   const d=hypot(a.x-b.x,a.y-b.y),n=Math.ceil(d/14);
   for(let i=1;i<=n;i++){
    const x=R(a.x+(b.x-a.x)*i/n),y=R(a.y+(b.y-a.y)*i/n);
    if(x<cam.x||x>cam.x+VIEW.w||y<cam.y||y>cam.y+VIEW.h)continue;
    ctx.fillStyle='#36202f';ctx.fillRect(x-3,y-3,6,6);ctx.fillStyle='#ffe382';ctx.fillRect(x-2,y-2,4,4)
   }
   a=b
  }
 }
 function onStairs(sc){return sc.stairs.some(a=>P.y>=a.y&&P.y<=a.y+a.h&&abs(P.x-a.x)<a.w/2)}
 function place(sc,x,y,face){
  resetPlayerFlags();Object.assign(P,{x,y,moving:false,flip:false});setFacing(P,0,face);
  G.fade=0;G.cut=false;G.hud=false;camSnap(sc,P.x,P.y-17)
 }
 function atDoor(sc){
  return sc.doors.find(d=>abs(P.x-d.x)<=22&&P.y>=d.y-8&&P.y<d.y+25&&Passos.clear(sc,P.x,P.y,d.x,d.y))
 }
 SCN.cidade={
  enter({first,spot,door,x,y,target,room}){
   if(first||!this.bg){
    Object.assign(this,{bg:city.bg,cityProps:city.props,solids:city.solids,doors:city.doors,points:city.points,grid:city.grid,
     flowers:city.flowers,stairs:city.stairs,lights:city.lights,buildings:city.buildings,mapW:width,mapH:height,bounds:{x:10,y:80,w:1880,h:2104},ints:[],target:null,route:null});
    Casos.reset();Missoes.refresh();people(this);chosen=spot==='rio'?23:4
   }
   const at=door?[door.x,door.land]:spot==='rio'?[1224,1394]:spot==='fonte'?[1401,427]:spot==='lago'?[1690,993]:spot==='ponte'?[470,1620]:[231,290];
   place(this,x??at[0],y??at[1],1);
   if(first&&target!==null&&shibuya().openCity)this.target=this.points.find(p=>p.id===(target||shibuya().destination||'school'))||null;
   if(!room)Missoes.save();
   if(door){sfx.door();this.route=null}
   if(first&&!TOUCH)toast('C abre o mapa · Segure X para correr')
  },
  update(){
   if(Casos.pulse()||G.cut)return;
   if(inp.p('pulse'))return map();
   Missoes.tick(this);CidadeLuz.tick();
   this.speedMul=(inp.h('dash')?1.92:1.21)*(onStairs(this)?.72:1);
   updPlayer(this);Vida.tick(this);Casos.follow(this);guide(this);camFollow(this,P.x,P.y-17,.22);
   const d=atDoor(this),mission=Missoes.near(this),job=Casos.near(this,Missoes.jobs());
   obj(Casos.busy()||Missoes.state().ticks?'':this.target?'› '+this.target.name:district(P.x,P.y));
   if(mission)return talk(this,Missoes.pins()[mission.id][1],()=>Missoes.act(this,mission.id));
   if(job)return talk(this,job.title,()=>Casos.act(this,job));
   if(!d)return civilian(this);
   talk(this,d.name,()=>{
    if(shibuya().openCity&&d.id==='school'){
     if(Casos.busy())Casos.release(this);
     if(Missoes.state().ticks)Missoes.postpone(this);
     Vida.remember(this);shibuya().evening=!!CidadeLuz.target;
     Manha.advance(3);Campus.goTo('lobby',Campus.south);return
    }
    if(Casos.busy()){toast('Vá até o abrigo ou adie a escolta no mapa.');return}
    if(Missoes.state().ticks){toast('Entregue o estojo ou adie a entrega no mapa.');return}
    go('visita',{door:d})
   })
  },
  draw(){
   worldBegin();ctx.drawImage(this.bg,0,0);CidadeLuz.ground(this);
   CidadeAgua.surface(this,false);CidadeAgua.surface(this,true);
   trail(this);sortDraw(this.actors,this.cityProps);air(this);drawPts();CidadeLuz.finish(this);Vida.bubble(this);Missoes.draw(this);Casos.draw(this,Missoes.jobs())
  }
 }
 // Mapa de bolso. Toque num ponto ou escolha seu nome na lista numerada.
 function map(done){
  const lesson=typeof done==="function",pins=Missoes.pins();
  if(G.menu||G.cut&&!lesson||INV.on)return;
  releaseControls();G.paused=true;
  const sc=lesson?{...city,cityProps:city.props}:SCN.cidade,inside=G.name==='visita',player=lesson?sc.points[0]:inside?G.scene.door:P;
  const escort=!lesson&&Casos.busy(),delivery=!lesson&&Missoes.state().ticks>0;
  const resume=()=>{G.paused=false;releaseControls();if(lesson)done()};
  const [c,g]=mkC(475,550);
  const list=document.createElement('select');
  list.setAttribute('aria-label','Destino');
  Object.assign(list.style,{display:'block',width:'100%',fontSize:'16px',background:'#171d34',color:'#ffe7ad',border:'1px solid #838bbe',padding:'6px'});
  let group,z=1,ox=0,oy=0,only=false;
  sc.points.forEach((d,i)=>{
   if(!group||group.label!==groups[d.group]){
    group=document.createElement('optgroup');group.label=groups[d.group];list.appendChild(group)
   }
   const opt=document.createElement('option');opt.textContent=pins[d.id]?pins[d.id][0]+' '+d.name+' · '+pins[d.id][1]:d.name;opt.value=i;group.appendChild(opt)
  });
  // Apenas o recorte visível. Evita uma cópia de 16 MB toda vez que o guia abre.
  function spot(p,r,color){
   g.beginPath();g.arc(p.x/4,p.y/4,r,0,Math.PI*2);g.fillStyle=color;g.fill();g.strokeStyle='#172037';g.lineWidth=2;g.stroke()
  }
  function show(i){
   chosen=(i+sc.points.length)%sc.points.length;list.value=String(chosen);
   const dest=sc.points[chosen];
   ox=clamp(dest.x-width/(2*z),0,width-width/z);oy=clamp(dest.y-height/(2*z),0,height-height/z);
   g.setTransform(z,0,0,z,-ox*z/4,-oy*z/4);g.drawImage(sc.bg,0,0,475,550);
   for(const p of sc.cityProps)if(p.px+p.sw>=ox&&p.px<=ox+width/z&&p.py+p.sh>=oy&&p.py<=oy+height/z)
    g.drawImage(p.img,p.px/4,p.py/4,p.sw/4,p.sh/4);
   g.fillStyle='#15173465';g.fillRect(0,0,475,550);
   const path=sc.grid.route(player,dest);
   g.beginPath();g.moveTo(player.x/4,player.y/4);
   for(const v of path)g.lineTo(v.x/4,v.y/4);
   g.lineWidth=8/z;g.strokeStyle='#15162a';g.stroke();g.lineWidth=4/z;g.strokeStyle='#ffde80';g.stroke();
   if(!only)for(const p of sc.points)spot(p,5/z,'#fff7ea');
   spot(dest,21/z,'#ffcb51');
   for(const p of sc.points)if(pins[p.id]){
    spot(p,15/z,p.id==='school'?'#ffd260':'#86ffda');
    g.fillStyle='#161932';g.textAlign='center';g.font='bold '+(24/z)+'px sans-serif';g.fillText(pins[p.id][0],p.x/4,p.y/4+8/z)
   }
   spot(player,9/z,'#49bbff');g.resetTransform()
  }
  c.style.cssText='height:min(47dvh,72vw,490px);width:auto;display:block;margin:0 auto 7px;cursor:crosshair;touch-action:manipulation';
  c.addEventListener('pointerdown',e=>{
   e.stopPropagation();const r=c.getBoundingClientRect(),x=ox+(e.clientX-r.left)/r.width*width/z,y=oy+(e.clientY-r.top)/r.height*height/z;
   let d=Infinity;sc.points.forEach((p,i)=>{if(only&&!pins[p.id])return;const k=hypot(p.x-x,p.y-y);if(k<d){d=k;chosen=i}});show(chosen)
  });
  list.addEventListener('pointerdown',e=>e.stopPropagation());
  list.addEventListener('keydown',e=>e.stopPropagation());list.addEventListener('change',()=>show(+list.value));
  if(!lesson&&sc.target)chosen=sc.points.indexOf(sc.target);
  function follow(){
   const d=sc.points[chosen];
   if(lesson){shibuya().destination=d.id;shibuya().learned=true}
   else{
    if(escort&&d.id!==Casos.data().shelter)Casos.release(sc);
    if(delivery&&d.id!==Missoes.entries()[0].place)Missoes.postpone(sc);
    Missoes.target(sc,d.id);Missoes.save()
   }
   resume();if(inside)toast('Saia para seguir a rota')
  }
  function journal(){
   Celular.journal(Casos.page,id=>{
    chosen=sc.points.findIndex(d=>d.id===id);follow()
   },()=>display(0))
  }
  function display(n){
   const steps=[
    {t:'!   LOCALIZAR O COLÉGIO',fn:()=>{chosen=4;z=2;display(1)}},
    {t:'?   VER UMA SECUNDÁRIA',fn:()=>{chosen=10;z=2;display(2)}},
    {t:'ESCOLHER MINHA ROTA',fn:()=>{chosen=4;z=1;display(3)}},
    {t:'MARCAR E VOLTAR AO QUARTO',fn:follow}];
   const items=[lesson?steps[n]:{t:'GUIAR ATÉ LÁ',fn:follow},
    ...(!lesson?[{t:'DIÁRIO',fn:journal},{t:only?'TODOS OS LOCAIS':'SÓ MISSÕES',fn:()=>{
     only=!only;for(const option of list.options||[])option.hidden=only&&!pins[sc.points[option.value].id];
     if(only&&!pins[sc.points[chosen].id])chosen=4;display(n)
    }}]:[]),
    {t:'AMPLIAR / REDUZIR',fn:()=>{z=z===4?1:z*2;display(n)}},
    ...(!lesson&&!inside?[{t:CidadeLuz.target?'VER FIM DE TARDE':'VER ANOITECER',fn:()=>{CidadeLuz.set(!CidadeLuz.target);resume()}}]:[]),
    ...(escort?[{t:'ADIAR ESCOLTA',fn:()=>{Casos.release(sc);resume()}}]:
     delivery?[{t:'ADIAR ENTREGA',fn:()=>{Missoes.postpone(sc);resume()}}]:
     sc.target?[{t:'LIMPAR ROTA',fn:()=>{Missoes.target(sc,null);Missoes.save();resume()}}]:[]),
    ...(!lesson?[{t:'VOLTAR AO TÍTULO',fn:()=>{Missoes.save();leave()}},{t:'CONTINUAR',fn:resume}]:[])];
   const titles=['Mapa de Shibuya','!   Missão principal','?   Missão secundária','Escolha o destino'];
   const tips=['Você é o ponto azul. Encontre a escola.','Haru espera no colégio. A linha mostra o caminho.','A clínica precisa de ajuda. Você decide quando ir.','Toque no mapa ou use a lista. Depois, vista o uniforme.'];
   openMenu({title:lesson?titles[n]:'SHIBUYA',sub:lesson?tips[n]:escort||delivery?'Outra rota adia a '+(escort?'escolta':'entrega')+'.':'! Principal   ·   ? Secundária   ·   Azul é você',text:[],items,cityGuide:true,guide:true,back:!lesson,shift:v=>{let i=chosen;do{i=(i+v+sc.points.length)%sc.points.length}while(only&&!pins[sc.points[i].id]);show(i)}});
   $('mtext').append(c,list);show(chosen);fitMenu()
  }
  display(0)
 }
 const oldRooms={konbini:'konbini',cafe:'cafe',clinic:'nurse',book:'library'};
 function shop(sc,id){
  const style={
   shrine:['wood','#813a3b','#cfa05d'],cinema:['tile','#352744','#b63b50'],music:['wood','#4b4260','#b94c79'],
   station:['tile','#546584','#deb267'],ramen:['wood','#8a4837','#d35436'],gallery:['tile','#966054','#459283'],
   hotel:['tile','#55756f','#c6b784'],inn:['wood','#ae825e','#783549']
  }[id];
  const [floor,wallC,color]=style;
  const W=sc.mapW=id==='station'?630:480,H=sc.mapH=280,m=W/2;
  sc.bg=buildRoomBG(W,H,{floor,wallC,windows:id==='cinema'?[]:[26,89,W-132,W-70],signs:[[m-56,112,color]]});
  const g=sc.bg.getContext('2d');
  function r(x,y,w,h,c){g.fillStyle=c;g.fillRect(R(x),R(y),R(w),R(h))}
  function put(im,x,y){sc.props.push(propObj(im,x,y))}
  function visitor(key,x,y,face='d'){sc.actors.push(mk(key,x,y,{face}))}
  r(m-33,66,66,H-76,color);for(const x of [m-32,m+29])r(x,66,3,H-76,'#ffc97d9e');
  for(const x of [11,W-13,m-107,m+104]){r(x,0,3,64,'#1a193949');r(x,1,1,63,'#f9d5976e')}
  for(const x of [22,W-24]){
   for(let i=0;i<6;i++){
    const y=74+i*35;
    r(x-4,y,9,9,'#1d18302b');r(x-2,y+2,5,5,'#ffbd7950')
   }
  }
  for(let y=76;y<H-22;y+=9)for(const x of [m-27,m+25])r(x,y,2,3,'#fff2bf95');
  const save=ctx;ctx=g;text(sc.door.name,m,33,'#fff4ca',1,'c');ctx=save;
  switch(id){
   case 'cinema':
    r(124,6,232,68,'#151322');r(130,12,220,54,'#ede3b7');
    r(133,14,214,48,'#394466');r(133,43,214,19,'#ce7862');
    for(let j=0;j<14;j++)r(280-Math.sqrt(j*(14-j)),18+j,2*Math.sqrt(j*(14-j)),1,'#ffe18c');
    for(let j=0;j<23;j++){let h=4+(j*41%17);r(133+j*9,62-h,10,h,'#211e37');r(137+j*9,64-h,3,2,'#fab36c')}
    for(let j=0;j<3;j++)for(let i=0;i<4;i++)for(const x of [51,288])put(ENV.chair,x+38*i,97+44*j);
    visitor('npc2',380,165,'u');break;
   case 'shrine':
    for(let i=0;i<3;i++)put(P2.altar,m-56+i*38,30);
    for(const x of [53,154,304,398])for(const y of [112,162])put(ENV.cushion,x,y);
    for(const x of [21,95,377,451]){
     r(x,31,7,63,'#461d23');r(x-7,25,21,4,'#38223b');r(x-5,29,17,28,'#da5733');
     for(let y=30;y<57;y+=4)r(x-4,y,15,2,'#ffbd58');
     r(x-7,57,21,4,'#292138');r(x-5,91,17,3,'#1c2334');
     sc.solids.push({x:x-4,y:87,w:15,h:7})
    }
    visitor('npc3',141,87);break;
   case 'ramen':
    for(let i=0;i<4;i++)put(P2.counter,93+i*74,43);
    for(const x of [61,142,309,390])for(const y of [122,184]){put(SR.p.table,x,y);put(ENV.chair,x-15,y+9)}
    visitor('npc1',169,96);visitor('ped3',382,162,'u');break;
   case 'music':case 'gallery':
    for(const side of [0,1])for(let i=0;i<5;i++)put(id==='music'?P2.shelf:SR.p.goods,24+side*278+i*30,id==='music'?25:41);
    for(const x of [55,142,310,395])for(const y of [112,174])put(id==='music'?SR.p.tdesk:SR.p.goods,x,y);
    if(id==='music')for(let i=0;i<4;i++){
     g.beginPath();g.arc(183+i*38,46,14,0,7);g.fillStyle='#232037';g.fill();r(181+i*38,44,5,5,color)
    }
    visitor('npc2',113,100);visitor('ped4',387,161,'u');break;
   case 'station':
    for(const x of [35,474]){
     for(let j=0;j<4;j++)put(PROP.locker,x+j*28,37);
     for(let j=0;j<3;j++)put(ENV.chair,x+45*j,177)
    }
    for(const x of [191,254,359,422]){
     r(x,86,25,51,'#29253a');r(x+2,89,21,45,'#738095');r(x+4,92,17,28,'#c2cecd');
     r(x+5,93,15,9,'#203455');r(x+7,95,11,3,'#7af0ce');r(x+3,120,19,3,'#ffae44');r(x+6,127,13,4,'#20344c');
     sc.solids.push({x,y:105,w:25,h:32})
    }
    visitor('st2',165,129);visitor('npc1',506,113);visitor('ped4',378,186,'u');break;
   default:
    for(const x of [25,61,386,422])put(id==='inn'?P2.shelf:PROP.locker,x,23);
    for(const x of [98,172])put(P2.counter,x,91);
    put(SR.p.table,345,148);put(ENV.chair,319,160);put(ENV.chair,385,160);visitor('npc3',171,93);
    if(id==='inn'){put(P2.altar,329,37);put(ENV.cushion,346,191)}
  }
 }
 SCN.visita={
  enter({door}){
   roomProps();const id=door.id;
   Object.assign(this,{door,actors:[P],props:[],solids:[],ints:[],bg:null,exit:null});
   if(id==='apt'){
    apartmentLayout.call(this);this.bg=ENV.apt;this.exit={x:364,y:236};
   }else if(id==='school'){
    this.mapW=560;this.mapH=330;this.bg=MeiryoArt.bg('lobby',false);
    this.props=[propObj(SR.p.tdesk,85,166),propObj(PROP.locker,510,100)];
    this.actors.push(mk('npc1',100,165),mk('st2',386,204),mk('ped3',366,215,{face:'s'}))
   }else if(oldRooms[id]){
    const key=oldRooms[id],r=ROOMS[key];fitRoom(r);
    this.mapW=r.W;this.mapH=r.H;this.bg=C1ENV['room_'+key]||buildRoomBG(r.W,r.H,r.bg);
    this.solids=r.solids.slice();this.props=r.props(this);for(const p of this.props)p.px+=r.dx;
    if(r.extra){const ext=r.extra(this);this.props.push(...ext.props);this.solids.push(...ext.solids)}
    const [x,y]=({clinic:[258,107],cafe:[216,92],book:[306,86],konbini:[126,137]})[id];
    this.actors.push(mk(id==='konbini'?'npc1':'npc3',x,y))
   }else shop(this,id);
   this.actors.slice(1).forEach((a,i)=>a.id=Moradores.key(Moradores.rooms[id]+i));
   const top=id==='school'?136:74;
   if(!this.exit){
    this.bounds={x:13,y:top,w:this.mapW-26,h:this.mapH-top-11};
    this.exit={x:this.mapW/2,y:this.mapH-14}
   }
   autoSolids(this);Passos.settle({actors:this.actors.slice(1),solids:this.solids,bounds:this.bounds});
   const dir=id==='apt'?1:-1;place(this,this.exit.x,this.exit.y+dir*17,dir);
   Vida.room(this);obj(door.name);sfx.door()
  },
  update(){
   if(inp.p('pulse'))return map();
   if(G.cut)return;
   this.speedMul=inp.h('dash')?1.55:1;updPlayer(this);Vida.tick(this);camFollow(this,P.x,P.y-17,.22);
   const near=hypot(P.x-this.exit.x,P.y-this.exit.y)<31;
   if(near)return talk(this,'Voltar à rua',()=>go('cidade',{door:this.door}));
   const job=Casos.near(this,Missoes.jobs());
   if(job)return talk(this,job.title,()=>Casos.act(this,job));
   civilian(this)
  },
  draw(){
   worldBegin();ctx.drawImage(this.bg,0,0);
   const home=this.door.id==='apt';
   if(home){ctx.drawImage(ENV.bed,8,74);ctx.drawImage(ENV.blanket[1],10,118)}
   const {x,y}=this.exit;ctx.fillStyle='#2e2338';ctx.fillRect(x-18,y-5,36,12);
   text('SAÍDA',x,y-2,'#ffdf88',1,'c');
   sortDraw(this.actors,this.props);drawPts();Vida.bubble(this);Casos.draw(this,Missoes.jobs())
  }
 };
 return {start,lesson,campaign,map,groups,atDoor,onStairs,district}
})();
