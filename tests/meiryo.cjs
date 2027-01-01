// node tests/meiryo.cjs [desktop|phone|land]
if(typeof G==='undefined'){
 process.env.TEST_MEIRYO='1';require('./arte.cjs')
}else (async()=>{
 devBoot();Journey.init();
 const check=(ok,why)=>{if(!ok)throw Error(why+' · '+[G.name,G.scene.id,G.cut,dlg.full,P.x,P.y])};
 const at=(x,y)=>{Object.assign(P,{x,y});camSnap(G.scene,x,y-18)};
 const pick=t=>{
  const m=G.menu;m.sel=m.items.findIndex(i=>i.t.startsWith(t));check(m.sel>=0,'falta '+t);menuPick()
 };
 const shot=name=>{render();saveFrame(name,cv)};
 const heard=[];let sawYui=false;
 async function frames(n,choice=0){
  for(let i=0;i<n;i++){
   const girl=G.scene.rescueFocus;
   if(girl&&girl.shiver){
    check(G.cut&&!G.scene.escape2B&&girl.x>cam.x+8&&girl.x<cam.x+VIEW.w-8&&girl.y>cam.y+30&&girl.y<cam.y+VIEW.h,'enquadrar Yui antes de devolver o controle');
    sawYui=true
   }
   if(!alt&&G.scene.paper?.u>.60)pressed.atk=true;
   if(dlg.on){if(heard.at(-1)!==dlg.full)heard.push(dlg.full);if(dlg.ch)dlg.ch.sel=choice;pressed.atk=true}
   if((G.tutDone&&G.tutT>40)||G.scene.drill?.t===51)pressed.atk=true;
   step();await Promise.resolve()
  }
 }
 async function use(label,n=165,choice=0){
  const it=G.scene.ints.find(o=>o.label===label&&!o.off);check(it,'falta '+label);
  const a=it.a||it;at(a.x,a.y);pressed.atk=true;await frames(n,choice);
  check(!G.cut,'travou '+label)
 }
 async function street(id,n=20){
  const a=G.scene.points.find(p=>p.id===id);
  at(a.x,a.y);pressed.atk=true;await frames(n)
 }
 function inspect(fire){
  check(G.menu?.atlas,'abrir planta');const v=G.menu.atlas.view,t=G.t;
  for(let i=0;i<v.keys.length;i++){
   const k=v.selected;check(v.path.length>0,'sem caminho até '+k);
   const {room,top,w,h}=v.layout;
   for(const b of v.buttons)check(b.x>=0&&b.x+b.w<=w&&b.y+b.h<=h&&MapaArte.width(b.label)<=b.w-6,'corte '+b.label);
   check(MapaArte.width(v.name(k))<=room.w-26,'título muito longo '+k);
   const rows=[v.note,v.step].reduce((n,l)=>n+MapaArte.wrap(l,room.w-16).length,0);
   check(top-room.y-10*rows>46,'sem espaço '+k);
   if(k===v.goal)saveFrame(fire?'evacuacao':'planta',v.canvas);
   G.menu.shift(1);step()
  }
  check(G.t===t,'a planta avançou o relógio')
 }
 const alt=process.argv[2]==='phone';
 await Cidade.campaign();const s=shibuya();
 s.home={phone:true,uni:true,reply:alt?'silent':'ok'};
 await frames(2);check(!HINT,'sem convite para voltar de costas para a porta');
 held.up=true;await frames(2);held.up=false;check(HINT.includes('Apartamento'),'virar para a porta');
 held.down=true;await frames(90);held.down=false;
 check(s.heardMori&&!s.radio&&!G.cut&&G.scene.signal>0&&readCampaign().prog.shibuya.heardMori,'pista na travessia');
 const tick=G.scene.signal;await frames(tick+1);check(!G.scene.signal,'fim da transmissão');
 await street('school',600);check(s.metPair&&G.scene.id==='lobby','chegada');
 check(heard.some(x=>x.includes('um sonho com os meus tios'))!==alt,'respeitar o silêncio da ligação');
 check(s.bilhete?.pegou===!alt&&s.bilhete.plano==='mesa','avião de Kuro');
 check(readCampaign().prog.shibuya.bilhete.pegou===!alt,'bilhete salvo');
 shot('chegada');pressed.pulse=true;await frames(1);inspect(false);
 pick('Shibuya');await frames(5);check(G.menu?.atlas.view.city&&G.paused,'abrir mapa externo');
 pick('CONTINUAR');check(G.menu.atlas.view.campus,'voltar ao mapa local');pick('Fechar');
 await use('Ensaio com Lúcios',430);check(s.drill,'ensaio');
 await use('Ir ao pátio');await use('Ver o esboço de Nao',245);check(s.sketch,'esboço');
 await use('Sair pelo jardim de Meiryo');check(G.name==='cidade'&&P.x<1165&&!blocked(P.x,P.y,G.scene)&&G.scene.target?.id==='vao1264','saída lateral');
 await street('vao1264',3);check(G.scene.shot,'foto');
 pressed.atk=true;await frames(2);check(!s.trainPhoto,'foto antes da hora');
 while(G.scene.shot.t<98)await frames(1);
 shot('foto');pressed.atk=true;await frames(2);check(s.trainPhoto&&G.scene.target.id==='lateral','foto na hora');
 await street('lateral');check(G.scene.id==='court'&&P.x<95,'voltar ao pátio');
 await use('Ver o esboço de Nao',180);check(s.trainPrint,'entregar foto');
 await use('Conhecer a Ala B');await use('Bateria com Jinichi',155,alt?1:0);
 check(s.circuit===(alt?'voice':'lamp'),'bateria');shot('jinichi');
 await use('Voltar ao pátio');await use('Voltar à recepção');await use('Voltar a Shibuya');
 check(G.name==='cidade'&&P.y===G.scene.doors.find(d=>d.id==='school').land,'portão');
 await street('gallery');check(G.scene.door.id==='gallery','galeria');
 for(const x of [236,190,282]){at(x,97);pressed.atk=true;await frames(220)}
 check(s.radio,'sintonizar os rádios na galeria aberta');
 at(G.scene.exit.x,G.scene.exit.y);pressed.atk=true;await frames(8);
 await street('torii');check(G.scene.id==='lane','escadaria');
 await use('Subir ao santuário');check(G.name==='cidade'&&!blocked(P.x,P.y,G.scene),'desembarque no templo');
 await street('shrine');at(238,91);pressed.atk=true;await frames(50);check(G.scene.id==='lane','acesso no templo');
 await use('Descer para o torii');check(G.name==='cidade'&&!blocked(P.x,P.y,G.scene),'voltar do torii');
 await street('school',45);await use('Subir para o segundo andar',260);
 check(G.name==='school','escada');await use('Entrar na sala 2-B',220);
 await use('Sentar na sua carteira',670);check(s.call==='window','aviso antes do impacto');check(G.scene.blackout,'apagão');
 await use(alt?'Destravar a porta':'Proteger os colegas',1290);
 check(sawYui&&!G.scene.rescueFocus,'o foco volta para Shin');
 check(G.scene.escape2B&&readCampaign()?.arg.broken,'controle na 2-B');check(!G.scene.escape2B.girl.hidden&&G.scene.escape2B.girl.x===268,'Yui no centro');shot('escape');
 await use('Ajudar Yui a levantar',101);check(G.scene.escape2B.following,'resgate');
 shibuyaJournal();check(G.menu.text[0].x===Guia.hud(),'orientação da Yui');closeMenu();
 start(readCampaign());await frames(32);
 check(G.scene.escape2B?.following&&shibuya().circuit===s.circuit,'retomar com Yui');
 for(let i=0;i<530&&dist(P.x,P.y,210,281)>4;i++){
  Passos.toward(G.scene,P,210,281,1.62,true);await frames(1)
 }
 await frames(145);check(dist(P.x,P.y,210,281)<10&&dist(G.scene.escape2B.girl.x,G.scene.escape2B.girl.y,210,281)<48,'escolta na sala');
 pressed.atk=true;await frames(510);check(G.name==='corridor'&&shibuya().helped2B,'sair com Yui');
 check(!shibuya().saved.length,'a escolta não resolve os resgates do corredor');
 check(!G.paused&&!G.tutDone,'fechar guia de combate');Guia.open();inspect(true);pick('Fechar');
 const ck=localStorage.getItem(MORNING_SAVE);
 for(const name of ['meiryo','impacto']){
  G.skipTraining=false;location.search='?treino='+name;go('title');await frames(570);
  check(G.practice&&shibuya().openCity&&(name==='meiryo'?G.scene.id==='lobby':G.scene.blackout),'atalho '+name);
  if(name==='impacto'){
   await use('Observar a luz',1320);
   check(G.scene.escape2B&&!G.scene.escape2B.girl.hidden,'evacuação direta');
   await use('Sair para o corredor',110,0);check(G.name==='classroom','voltar para ajudar');
   await use('Sair para o corredor',512,1);check(G.name==='corridor'&&shibuya().helped2B===false,'Mori assume resgate')
  }else{
   await use('Subir para o segundo andar',270);await use('Entrar na sala 2-B',140);
   await use('Sentar na sua carteira',45,1);check(!G.scene.blackout,'cancelar início da aula');
   const desk=G.scene.ints.find(i=>i.label==='Sentar na sua carteira');
   at(desk.x,desk.y);pressed.atk=true;await frames(35);await frames(560,1);
   check(shibuya().call==='stairs'&&G.scene.blackout,'aviso pelo telefone')
  }
  go('title');check(localStorage.getItem(MORNING_SAVE)===ck,'treino alterou o save')
 }
 console.log(process.argv[2],'OK · portões, foto, planta, turma, alarme, evacuação, save, treinos');process.exit()
})().catch(e=>{console.error(e);process.exit(1)})
