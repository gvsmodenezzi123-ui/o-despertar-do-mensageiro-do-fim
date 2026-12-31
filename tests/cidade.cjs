// node tests/cidade.cjs [desktop|phone|land]
// As coordenadas dos testes de marquise, muros e margens usam a planta, não o guia.
if(typeof G==='undefined'){
 process.env.TEST_CIDADE='1';require('./arte.cjs')
}else{
 (async()=>{
  function ensure(v,why){if(!v)throw Error(why)}
  devBoot();const before=G.prog,save=localStorage.getItem(MORNING_SAVE);
  await Cidade.start();const sc=G.scene;
  ensure(G.name==='cidade'&&sc.bg.width===1900&&sc.bg.height===2200,'planta');
  ensure(!G.cut&&sc.points.length===39&&sc.doors.length===14,'locais');
  ensure(CITY_FRAME.cols*CITY_FRAME.tile===240&&CITY_FRAME.rows*CITY_FRAME.tile===160,'grade base de 15 × 10 tiles');
  ensure(VIEW.w>=240&&VIEW.h>=160&&VIEW.w===W&&VIEW.h+(PANEL?.mode==='panel'?PANEL.h:0)===H,'área da câmera');
  ensure(Math.abs(P.x-cam.x-VIEW.w/2)<1&&Math.abs(P.y-cam.y-VIEW.h/2-17)<1,'foco em Hakkai');
  ensure(parseFloat(cv.style.width)===innerWidth&&parseFloat(cv.style.height)===innerHeight,'preenchimento da janela');
  if(PANEL){
   ensure(CTRL.btns.some(b=>b.a==='pulse'),'atalho para o mapa');
   ensure(CTRL.btns.every(b=>b.x+b.r<=W&&b.y+b.r<=H&&b.x-b.r>=0&&b.y-b.r>=(PANEL.mode==='panel'?VIEW.h:0)),'controles dentro da tela')
  }
  const start={x:P.x,y:P.y};
  function walk(x,y,X,Y){
   ensure(!blocked(x,y,sc),'origem bloqueada '+[x,y]);
   const a=mk('hakkai',x,y),n=Math.ceil(Math.hypot(X-x,Y-y)/1.6);
   for(let i=0;i<n;i++)move(a,(X-x)/n,(Y-y)/n,sc);
   ensure(Math.hypot(a.x-X,a.y-Y)<.01,'interrupção '+[x,y,X,Y,a.x,a.y])
  }
  for(const p of sc.points){
   ensure(!blocked(p.x,p.y,sc),'bloqueio em '+p.name);
   let last=start;
   for(const q of sc.grid.route(start,p)){
    ensure(Passos.clear(sc,last.x,last.y,q.x,q.y),'rota inválida para '+p.name);
    walk(last.x,last.y,q.x,q.y);last=q
   }
   ensure(last===p,'ponto sem rota '+p.name)
  }
  for(const x of [202,470,1224,1570,1798]){
   walk(x,1406,x,1530);walk(x,1530,x,1406)
  }
  for(const x of [470,920,1570]){
   walk(x,1527,x,1770);walk(x,1770,x,1527)
  }
  for(const x of [599,1264]){
   walk(x,1781,x,1925);walk(x,1925,x,1781)
  }
  walk(841,385,841,250);walk(1690,854,1690,1100);
  walk(1101,414,1250,414);walk(1460,468,1460,565);
  for(let x=10;x<=1890;x++){
   if(Math.abs(x-920)>96&&[202,470,1224,1570,1798].every(u=>Math.abs(u-x)>43))
    ensure(blocked(x,1461,sc),'muro livre '+x);
   if(Math.abs(x-920)>96&&Math.abs(x-470)>44&&Math.abs(x-1570)>44)
    for(const y of [1567,1621,1730])ensure(blocked(x,y,sc),'margem aberta '+[x,y])
  }
  for(const [x,y] of [[1459,417],[1349,481],[90,1159],[421,589],[172,319],[516,1631],[1600,970]]){
   ensure(blocked(x,y,sc),'obstáculo ausente '+[x,y])
  }
  // Controle físico, sem recarregar a cena nem alterar o eixo horizontal ao descer ou subir.
  Object.assign(P,{x:1224,y:1394});held.down=true;
  for(let i=0;i<95;i++){step();ensure(G.scene===sc&&P.x===1224&&!blocked(P.x,P.y,sc),'descida')}
  ensure(P.y>1509,'escada do café');held.down=false;held.up=true;
  for(let i=0;i<95;i++)step();held.up=false;
  ensure(P.y<1398&&P.x===1224,'volta da margem');
  const f= sc.cityProps.find(p=>p.key==='fountain');
  let alpha;const draw=ctx.drawImage;
  Object.assign(P,{x:1459,y:389});ctx.drawImage=()=>{alpha=ctx.globalAlpha};f.draw();ctx.drawImage=draw;
  ensure(alpha<.34&&ctx.globalAlpha===1,'visibilidade atrás da fonte');
  const residents=sc.actors.slice(1);
  for(const d of sc.doors){
   Object.assign(P,{x:d.x,y:d.land});pressed.atk=true;step();
   ensure(G.name==='visita'&&G.scene.door===d&&VIEW.w<=G.scene.mapW&&VIEW.h<=G.scene.mapH&&VIEW.w===W,'entrada '+d.name);
   residents.push(...G.scene.actors.slice(1));
   ensure(G.scene.actors.every(a=>!blocked(a.x,a.y,G.scene)),'interior '+d.name);
   step();render();pressed.atk=true;step();
   ensure(G.scene===sc&&P.x===d.x&&P.y===d.land&&!blocked(P.x,P.y,sc),'retorno '+d.name)
  }
  const faces=new Set(),keys=new Set();
  const [sheet,g]=mkC(320,288);
  for(const a of residents){
   const frame=charFrame(a.id,'d','idle',0),i=Number(a.id.slice(7));
   keys.add(a.id);faces.add(frame.toBuffer('image/png').toString('base64'));
   g.drawImage(frame,i%10*32,Math.floor(i/10)*48);
   for(const face of ['s','u','d'])for(let j=0;j<4;j++)charFrame(a.id,face,'walk',j)
  }
  console.log('Moradores',residents.length,keys.size,faces.size);
  ensure(faces.size===residents.length&&keys.size===faces.size,'moradores repetidos');
  saveFrame('moradores',sheet);
  for(let i=0;i<720;i++){
   step();if(i%60===0)render();
   for(const a of sc.actors)ensure(!blocked(a.x,a.y,sc),'colisão em '+[i,a.id,a.x,a.y])
  }
  // Varia apenas o relógio de renderização. Sem mover pedestres, câmera ou jogador.
  const anchor=G.t,oldCam={...cam},oldP={x:P.x,y:P.y};
  function frameAt(x,y,t,waterOnly=false){
   Object.assign(P,{x,y});camSnap(sc,x,y-17);G.t=t;
   if(waterOnly){
    worldBegin();CidadeLuz.ground(sc);ctx.drawImage(sc.bg,0,0);
    CidadeAgua.surface(sc,false);CidadeAgua.surface(sc,true)
   }else sc.draw();
   // Compara a mesma região do mundo em qualquer proporção de tela.
   return ctx.getImageData(Math.round(x-cam.x)-120,Math.round(y-cam.y)-97,240,160).data
  }
  function diff(a,b,x,y,w,h){
   let n=0;
   for(let v=y;v<y+h;v++)for(let u=x;u<x+w;u++){
    const i=(u+v*240)*4;
    if(Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>24)n++
   }
   return n
  }
  const fountain=diff(frameAt(1401,427,11),frameAt(1401,427,63),143,15,70,60);
  const lake=diff(frameAt(1690,985,10),frameAt(1690,985,80),14,22,59,99);
  const stream=diff(frameAt(470,1640,23,true),frameAt(470,1640,91,true),2,48,58,79);
  const blocks=diff(frameAt(470,1640,23,true),frameAt(470,1640,91,true),102,103,33,43);
  ensure(fountain>80&&lake>500&&stream>500&&blocks===0,'águas e piso '+[fountain,lake,stream,blocks]);
  const tree=sc.cityProps.find(p=>p.key==='pink'&&p.x===396);
  const crown=tree.crown;
  function pixels(o){return o.img.getContext('2d').getImageData(0,0,o.img.width,o.img.height).data}
  const first=pixels(crown[0]),last=pixels(crown[12]);
  const fixed=(crown[0].img.height-20)*crown[0].img.width*4;
  ensure(first.subarray(fixed).every((a,i)=>a===last[i+fixed]),'raiz da árvore em movimento');
  ensure(first.some((a,i)=>a!==last[i]),'galhos parados');
  Object.assign(P,oldP);Object.assign(cam,oldCam);G.t=anchor;
  pause();Pausa.map();G.menu.sel=G.menu.items.findIndex(item=>item.t==='VER ANOITECER');menuPick();
  for(let i=0;i<105;i++)step();
  ensure(CidadeLuz.night===1&&G.name==='cidade','iluminação noturna');
  render();pause();Pausa.map();G.menu.sel=G.menu.items.findIndex(item=>item.t==='VER FIM DE TARDE');menuPick();
  for(let i=0;i<105;i++)step();
  ensure(CidadeLuz.night===0,'restaurar o sol');
  console.log('Quadro adaptativo, região central 240 × 160, vento, água e luz OK',fountain,lake,stream,blocks);
  pressed.pulse=true;step();ensure(G.paused&&G.menu?.cityGuide,'guia');
  G.menu.shift(19);menuPick();step();ensure(sc.target&&sc.route.length,'trajeto no guia');
  const point=id=>sc.points.find(d=>d.id===id);
  const quest=Missoes.state();
  async function interact(id){
   ensure(Missoes.near(sc)?.id===id,'interação '+id);
   pressed.atk=true;step();
   for(let i=0;i<500&&G.cut;i++){if(dlg.on&&i%12===0)pressed.atk=true;step();await Promise.resolve()}
   ensure(!G.cut,'diálogo '+id)
  }
  Object.assign(P,{x:point('clinic').x,y:point('clinic').y});await interact('clinic');
  quest.ticks=1;step();ensure(quest.leg===0,'prazo');
  await interact('clinic');
  for(const id of ['konbini','central','station']){
   const path=sc.grid.route(P,point(id));ensure(path.length,'rota '+id);
   for(const v of path){
    for(let i=0;i<700;i++){
     const dx=v.x-P.x,dy=v.y-P.y,l=Math.hypot(dx,dy);
     if(l<1.6)break;
     held.dash=true;Object.assign(stickV,{on:true,x:dx/l,y:dy/l});step()
    }
   }
   releaseControls();console.log(id,quest.ticks,P.x,P.y);
   ensure(quest.ticks>0,'prazo da entrega');await interact(id)
  }
  ensure(quest.leg===4,'conclusão da entrega');
  for(const id of ['orla','central','central','central','central','escada470','central','cedro','escada1570']){
   Object.assign(P,{x:point(id).x,y:point(id).y});await interact(id)
  }
  ensure(quest.power===31&&quest.moves===4,'sirenes');
  pause();Pausa.map();G.menu.sel=G.menu.items.length-2;menuPick();
  ensure(G.name==='title'&&VIEW.w!==240&&!G.practice&&G.prog===before&&localStorage.getItem(MORNING_SAVE)===save,'campanha alterada');
  console.log(process.argv[2],'OK · 39 pontos, 14 visitas, travessias, cidade e campanha');
  process.exit(0)
 })().catch(e=>{console.error(e);process.exit(1)})
}
