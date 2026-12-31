/* Salas de evacuação. Entradas e saídas compartilham a mesma soleira. */
const schoolGraph={
 corredor_principal:['sala_2b','ala_b'],
 sala_2b:['corredor_principal','ala_b'],
 ala_b:['sala_2b','corredor_principal','patio_interno'],
 patio_interno:['ala_b','ginasio_selado']
};
const roomNames={corredor_principal:'Corredor principal',sala_2b:'Sala 2-B',ala_b:'Ala B',patio_interno:'Pátio interno',ginasio_selado:'Ginásio selado'};
function setZone(name,a){
 const room=({apt:'quarto_hakkai',studio:'artes',school:'corredor_principal',classroom:'sala_2b',corridor:'corredor_principal',yard:'ginasio_selado',schoolLoop:a?.room})[name];
 G.room=room||(name==='campus'?a.id:name);G.zone=name==='campus'?(a.id==='lane'?'SHIBUYA':'ESCOLA'):name==='apt'?'QUARTO':name==='yard'?'ARENA_BOSS':room||name==='room'?'ESCOLA':name
}
const accessLv={gym:4,bridge:6,reactor:20,village:13};
function levelBarrier(sc,label,level){
 if(progView().lv>=level)return false;
 move(P,-18,0,sc);
 if(!sc.lockUntil||G.t>=sc.lockUntil){
  sc.lockUntil=G.t+90;sfx.thud(.6);toast(label+' · nível '+level+' · faltam '+(XPN[level-1]-G.prog.xp)+' XP')
 }
 return true
}
async function schoolDoor(room,from,way){
 const east=way===C1WAY.shortcut||way===C1WAY.east;
 if(!schoolGraph[from]?.includes(room))return;
 if(from==='corredor_principal'&&G.scene.rescuing){toast('Afaste-se da viga para interromper o resgate');return}
 if(room==='ginasio_selado'&&!G.prog.haruExit){await narr('Haru ainda está no corredor. Preciso encontrá-la.');return}
 if(room==='ginasio_selado'&&progView().lv<accessLv.gym){
  toast('Ginásio · nível '+accessLv.gym+' · treine no pátio');return
 }
 if(room==='ginasio_selado'){
  const s=shibuya(),pending=Object.entries(C1People).filter(([id])=>!s.saved.includes(id)).map(([,name])=>name);
  if(!s.children)pending.push('Mei','Riku');
  const last=pending.pop();
  const aviso=last?(pending.length?'Faltam ':'Falta ')+(pending.length?pending.join(', ')+' e ':'')+last+'. ':'Todos saíram. ';
  const voltar='Voltar ao pátio',entrar='Entrar com Haru';
  const choices=last?[voltar,entrar]:[entrar,voltar];
  const n=await choose(choices,aviso+'O jogo salva aqui e encerra os resgates.');
  if(choices[n]!==entrar)return;
  await Queda.threshold(G.scene);A.stop('fire');go('yard',{phase:2});return
 }
 else c1Save();
 const [x,y,dx,dy]=way;
 await walkTo(P,x+dx,y+dy,2);sfx.door();await fadeTo(1,12);
 if(room==='corredor_principal'){

  go('corridor',{resume:from,east,noCk:true});return
 }
 go('schoolLoop',{room,from,east})
}
// Planta comum ao pátio de manhã, durante a fuga e depois do incêndio.
// A borda da bacia e o suporte central deixam passagem junto ao gradil.
function fountainBase(sc){
 sc.solids.push({x:224,y:179,w:100,h:22},{x:239,y:172,w:70,h:33},{x:251,y:151,w:46,h:57})
}
// Cada passagem usa o ponto de interação e a direção em que se cruza a soleira.
const C1WAY={
 dogen:[502,134,0,-18],street:[386,128,0,-10],bairro:[16,410,-12,0],praca:[16,256,-12,0],
 arcWest:[64,263,0,17],arcEast:[657,263,0,17],school:[65,238,0,15],
 riverGate:[764,241,16,0],courtGate:[18,285,-14,0],
 riverSt:[951,261,0,16],riverUp:[710,188,0,-16],riverWest:[16,222,-18,0],
 stair:[407,263,0,16],laneUp:[454,143,0,-14],laneBack:[122,310,0,16],
 lobby:[280,310,0,16],maintenance:[465,142,0,-16],annexSide:[18,230,-14,0],classroom:[210,283,0,12],
 annex:[141,110,0,-12],west:[18,180,-14,0],east:[962,180,14,0],
 lateral:[400,176,16,0],patio:[781,110,0,-12],shortcut:[18,180,-14,0],gym:[464,171,0,-21]
};
// Retorno compartilhado pelas duas pontas e pelo save de manhã.
// A margem coloca o jogador fora do raio de ativação da porta.
function landing([x,y,dx,dy],depth=34){
 return {x:x-Math.sign(dx)*depth,y:y-Math.sign(dy)*depth,face:dx?'s':dy>0?'u':'d',flip:dx>0,fx:-Math.sign(dx),fy:-Math.sign(dy)}
}
function arriveStreet(ret){
 Object.assign(P,ret.face?ret:{x:ret.x,y:ret.y+8,face:'d',flip:false})
}
function galleryReturn(side){return landing(C1WAY[side],side==='street'?24:29)}

function arriveAt([x,y,dx,dy]){
 P.x=x-38*Math.sign(dx);P.y=y-33*Math.sign(dy);setFacing(P,-dx,-dy)
}
function passage(way,room,from){
 const [x,y]=way;
 return {x,y,r:22,exit:room,way,label:roomNames[room]+(room==='ginasio_selado'?' · Nv. '+accessLv.gym:''),fn:()=>schoolDoor(room,from,way)}
}
function corridorDoors(sc){
 sc.ints.push(passage(C1WAY.annex,'sala_2b','corredor_principal'),passage(C1WAY.west,'ala_b','corredor_principal'),passage(C1WAY.east,'ala_b','corredor_principal'))
}
const annexDoors={
 sala_2b:{corredor_principal:C1WAY.classroom,ala_b:C1WAY.lateral},
 ala_b:{sala_2b:C1WAY.annexSide,corredor_principal:C1WAY.east,patio_interno:C1WAY.patio},
 patio_interno:{ala_b:[428,310,0,15],ginasio_selado:C1WAY.gym}
};
SCN.schoolLoop={
 enter({room,from,east,entry}){
  resetPlayerFlags();roomProps();const yard=room==='patio_interno',hall=room==='ala_b';
  if(!SR.cls)SR.cls=C1ENV.classroom||buildRoomBG(420,300,{floor:'wood',windows:true});
  const bg=yard?MeiryoArt.bg('court',true):hall?ENV.cor:SR.cls,w=bg.width,h=bg.height;
  Object.assign(this,{room,bg,mapW:w,mapH:h,actors:[P],props:[],solids:[],combat:yard||hall,en:[],ep:[],hz:[],rings:[],bounds:{x:14,y:yard?168:hall?105:92,w:w-28,h:yard?146:hall?140:h-108}});
  this.stairs=0;this.collapses=[];this.steam=[];this.ints=schoolGraph[room].map(to=>passage(annexDoors[room][to],to,room));
  arriveAt(entry||annexDoors[room][from]||this.ints[0].way);P.dirty=true;
  if(!yard){
   const key=hall?'ala_socorro':'turma_lista';
   this.ints.push({x:hall?351:w/2,y:hall?111:206,r:24,label:hall?'Usar kit de emergência':'Examinar chamada',off:!!G.prog.talked[key],
    item:key,fn:async()=>{
     if(!talkOnce(key,25))return;
     this.ints.find(i=>i.item===key).off=true;
     if(hall){heal(45);sfx.ok();toast('Kit de emergência · +45 HP')}
     else{P.ten=Math.min(100,P.ten+30);await narr('Três nomes sem resposta. Há colegas atrás das portas emperradas. O cano no corredor pode abri-las.')}
    }})
  }
  if(!hall&&!yard)for(let i=0;i<4;i++)for(let j=0;j<3;j++)this.props.push(propObj(PROP.desk[(i+j)%2],82+i*70,97+j*39));
  if(hall)c1Hall(this,east);
  else if(!yard)c1ClassRuins(this);
  c1Attach(this);
  if(yard){
   Campus.link(this,[18,227,-14,0],'Ir à recepção',()=>Campus.goTo('lobby',Campus.east,'fire'));
   fountainBase(this);
   const state=G.prog.training??={dead:[],until:0};
   state.until=Math.min(state.until,G.t+600);
   if(state.until&&G.t>=state.until){state.dead=[];state.until=0}
   for(const [i,x] of [170,280,390].entries())if(!state.dead.includes(i)){
    spawnEnemy(this,i===1?'lasca':'brasa',x,224);this.en.at(-1).slotID=i
   }
  }
  camSnap(this,P.x,P.y-30);G.hud=true;G.cut=false;fadeTo(0,14);obj(hall?(G.prog.haruExit?'Haru · pátio ao norte':c1Unlocked()?'Atalho para a 2-A a oeste':'Ala B · 2-A trancada'):roomNames[room])
 },
 targets(){return Incendio.targets(this)},
 onDeath(){deathMenu(this,Incendio.retry)},
 update(){
  updPlayer(this);updActors(this);updInts(this);Rupture.collapse(this);c1Steam(this,false);c1Follow(this);camFollow(this,P.x,P.y-30);
  Incendio.tick(this);if(G.cut||!this.combat)return;if(this.room==='ala_b'){updEnemies(this);return}
  updEnemies(this);
  const state=G.prog.training;
  if(!this.en.length&&!state.until)state.until=G.t+600;
  if(!this.en.length&&state.until&&G.t>=state.until&&progView().lv<accessLv.gym){
   state.dead=[];state.until=0;
   for(const [i,x] of [170,280,390].entries()){spawnEnemy(this,i===1?'lasca':'brasa',x,224);this.en.at(-1).slotID=i}
  }
  obj(this.en.length?'Pátio interno · '+this.en.length+' inimigos':progView().lv<accessLv.gym?'Ginásio · Nv. '+accessLv.gym+' · reforços em '+Math.ceil(Math.max(0,state.until-G.t)/60)+'s':G.prog.haruExit?'Ginásio · escada a nordeste':'Volte para procurar Haru')
 },
 draw(){
  worldBegin();if(this.room==='patio_interno'){ctx.drawImage(this.bg,0,0);MeiryoArt.air('court',true)}else SCENERY.draw(this.bg,this.room==='ala_b'?'cor':'classroom');
  c1Scorch(this);Incendio.draw(this);Rupture.warning(this);c1Steam(this,true);drawAccess(this);if(this.stairs)Queda.gate(this);sortDraw(this.actors,this.props,this.crise.blocks,this.en);drawEnemyProj(this);drawPts();
  lighting('rgba(36,12,34,.28)',Incendio.light(this,[{x:P.x,y:P.y-16,r:74,a:.5,c:'#ffb271'}]))
 }
};
