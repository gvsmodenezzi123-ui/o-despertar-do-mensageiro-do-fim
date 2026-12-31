// node tests/mapa.cjs [desktop|phone|land] com o mesmo DOM de testes/arte.cjs
if(typeof G==='undefined'){
 process.env.TEST_MAPA='1';require('./arte.cjs')
}else (async()=>{
 const ok=(v,m)=>{if(!v)throw Error(m)};
 const view=()=>G.menu.atlas.view;
 function pick(t){
  const m=G.menu;m.sel=m.items.findIndex(b=>b.t.startsWith(t));
  ok(m.sel>=0,'falta '+t);menuPick()
 }
 function key(k){pressed[k]=true;step()}
 function tapPin(place){
  const v=view(),c=v.canvas,r=c.getBoundingClientRect();
  MapaTela.paint(v,v.mark+850);
  const hit=v.hit.find(h=>v.points[h.i].id===place);
  ok(hit,'marcador ausente em '+place);
  const e={pointerId:7,button:0,preventDefault(){},stopPropagation(){},
   clientX:r.left+hit.x*r.width/v.layout.w,clientY:r.top+hit.y*r.height/v.layout.h};
  c.onpointerdown(e);c.onpointerup(e)
 }
 function checkBounds(){
  const v=view(),{w,h}=v.layout;
  for(const b of v.buttons){
   ok(b.x>=0&&b.y>=0&&b.x+b.w<=w&&b.y+b.h<=h,b.t+' fora do quadro');
   if(b.key!=='zoom')ok(MapaArte.width(b.label)+6<=b.w,'corte em '+b.label)
  }
  if(v.page<0){
   const {room,top}=v.layout;
   ok(MapaArte.width(v.points[v.selected].name)+26<=room.w,'título cortado');
   ok(top-room.y>=(v.stage>=0?32+11*MapaArte.wrap(v.hint,room.w-18).length:19)+38,'sem espaço para a foto')
  }
 }
 devBoot();const saved=localStorage.getItem(MORNING_SAVE);
 const create=document.createElement;
 document.createElement=k=>{
  const c=create(k);
  if(k==='canvas'){
   c.addEventListener=(name,fn)=>c['on'+name]=fn;
   c.setPointerCapture=()=>{};
   c.getBoundingClientRect=()=>({left:11,top:7,width:790,height:460})
  }
  return c
 };
 await Cidade.start(true);
 document.createElement=create;
 ok(view().stage===0&&G.paused,'atalho do guia');
 const time=G.t;
 checkBounds();key('atk');
 ok(view().stage===1&&view().points[view().selected].id==='school','principal');
 checkBounds();let v=view();
 MapaTela.paint(v,v.mark+850);ok(v.camera.z===2,'aproximação');
 key('atk');checkBounds();
 ok(view().stage===2&&view().points[view().selected].id==='clinic','secundária');
 key('dash');ok(view().stage===1,'retorno');
 const leads=Missoes.entries();
 ok(leads.length===7,'secundárias da manhã');
 for(const e of leads){
  pick('AMPLIAR');pick('AMPLIAR');tapPin(e.place);
  ok(view().stage===2&&view().resident===Moradores.key(e.who),'personagem em '+e.place);
  ok(!view().hint.includes('undefined'),'pista em '+e.place);checkBounds();
  pick('ESCOLHER');ok(view().stage===3&&view().points[view().selected].id===e.place,'destino escolhido');
  key('dash');key('dash')
 }
 key('atk');key('atk');checkBounds();ok(view().stage===3,'rota livre');
 ok(view().points[view().selected].id==='school','rota inicial sem selecionar uma secundária');
 pick('LOCAIS');checkBounds();
 const found=new Set();
 for(let n=0;n<8;n++){
  checkBounds();for(const p of view().subset)found.add(p.id);pick('PRÓXIMA')
 }
 ok(found.size===39,'índice incompleto');
 pick('VOLTAR');v=view();const n=v.points.length;
 for(let j=0;j<n;j++){
  G.menu.shift(1);checkBounds();const p=v.points[v.selected];
  ok(v.path.length>1&&v.path.at(-1)===p,'sem rota '+p.id);
  ok(MapaArte.icon(p.id).height>0,'sem sprite '+p.id)
 }
 ok(G.t===time&&localStorage.getItem(MORNING_SAVE)===saved,'o guia interferiu na partida');
 pick('LOCAIS');pick('PRÓXIMA');pick('PRÓXIMA');pick('Clínica');pick('MARCAR');
 ok(!G.menu&&!G.paused&&G.scene.target.id==='clinic','confirmar destino');
 pause();Pausa.map();checkBounds();pick('SÓ MISSÕES');
 for(let i=0;i<12;i++){G.menu.shift(1);ok(view().pins[view().points[view().selected].id],'filtro ignorado')}
 key('pulse');ok(view().level===2,'ampliar');key('pulse');ok(view().level===4,'aproximar');
 const original=view().selected;pick('REVER GUIA');pick('FECHAR GUIA');
 ok(view().selected===original&&view().level===4&&view().only,'rever guia alterou filtro, foco ou zoom');
 key('dash');ok(!G.menu&&!G.paused&&G.scene.target.id==='clinic','sair sem mudar a rota');
 pause();Pausa.map();pick('VOLTAR AO TÍTULO');ok(localStorage.getItem(MORNING_SAVE)===saved,'treino alterou save');
 console.log(process.argv[2],'OK · guia, 39 ícones e rotas, filtro, zoom e salvamento');
 process.exit()
})().catch(e=>{console.error(e);process.exit(1)})
