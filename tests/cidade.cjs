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
  for(const d of sc.doors){
   Object.assign(P,{x:d.x,y:d.land});pressed.atk=true;step();
   ensure(G.name==='visita'&&G.scene.door===d,'entrada '+d.name);
   ensure(G.scene.actors.every(a=>!blocked(a.x,a.y,G.scene)),'interior '+d.name);
   step();render();pressed.atk=true;step();
   ensure(G.scene===sc&&P.x===d.x&&P.y===d.land&&!blocked(P.x,P.y,sc),'retorno '+d.name)
  }
  for(let i=0;i<720;i++){
   step();if(i%60===0)render();
   for(const a of sc.actors)ensure(!blocked(a.x,a.y,sc),'colisão em '+[i,a.id,a.x,a.y])
  }
  pressed.pulse=true;step();ensure(G.paused&&G.menu?.cityGuide,'guia');
  G.menu.shift(19);menuPick();step();ensure(sc.target&&sc.route.length,'trajeto no guia');
  pause();G.menu.sel=G.menu.items.length-2;menuPick();
  ensure(G.name==='title'&&!G.practice&&G.prog===before&&localStorage.getItem(MORNING_SAVE)===save,'campanha alterada');
  console.log(process.argv[2],'OK · 39 pontos, 14 visitas, travessias, cidade e campanha');
  process.exit(0)
 })().catch(e=>{console.error(e);process.exit(1)})
}
