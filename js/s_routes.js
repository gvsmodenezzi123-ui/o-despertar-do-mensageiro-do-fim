/* O corredor destruído é preservado enquanto o jogador explora os anexos. */
const schoolGraph={
 corredor_principal:['sala_2b','ala_b'],
 sala_2b:['corredor_principal','ala_b'],
 ala_b:['sala_2b','corredor_principal','patio_interno'],
 patio_interno:['ala_b','ginasio_selado']
};
const roomNames={corredor_principal:'Corredor principal',sala_2b:'Sala 2-B',ala_b:'Ala B',patio_interno:'Pátio interno',ginasio_selado:'Ginásio selado'};
function setZone(name,a){
 const room=({apt:'quarto_hakkai',school:'corredor_principal',classroom:'sala_2b',corridor:'corredor_principal',yard:'ginasio_selado',schoolLoop:a?.room})[name];
 G.room=room||name;G.zone=name==='apt'?'QUARTO':name==='yard'?'ARENA_BOSS':room||name==='room'?'ESCOLA':name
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
async function schoolDoor(room,from,east=false){
 if(!schoolGraph[from]?.includes(room))return;
 if(from==='corredor_principal'&&(G.scene.lockR!=null||G.scene.rescuing||G.scene.en.some(e=>!e.dead))){toast('Termine o resgate ou a onda primeiro');return}
 if(room==='ginasio_selado'&&!G.prog.haruExit){await narr('Haru ainda está no corredor. Preciso encontrá-la.');return}
 if(room==='ginasio_selado'&&progView().lv<accessLv.gym){
  toast('Ginásio · nível '+accessLv.gym+' · treine no pátio');return
 }
 if(from==='corredor_principal')c1Save();
 else if(room!=='ginasio_selado')saveCk('corridor',{east:room==='corredor_principal'?east:!!G.prog.haruExit});
 sfx.door();await fadeTo(1,12);
 if(room==='ginasio_selado'){A.stop('fire');go('yard',{phase:2});return}
 if(room==='corredor_principal'){

  go('corridor',{resume:from,east,noCk:true});return
 }
 go('schoolLoop',{room,from,east:from==='corredor_principal'&&P.x>800})
}
function passage(x,y,room,from){
 return {x,y,r:22,label:roomNames[room]+(room==='ginasio_selado'?' · Nv. '+accessLv.gym:''),fn:()=>schoolDoor(room,from)}
}
function markPassages(sc){
 for(const d of sc.ints)if(d.route&&!d.off){
  const x=d.x,y=d.y;
  ctx.fillStyle='#291d32';ctx.fillRect(x-13,y-4,26,7);
  ctx.fillStyle='#f6c26d';ctx.fillRect(x-12,y-3,24,1);
  for(let i=0;i<6;i++)ctx.fillRect(x-5+i,y-11+i,11-i*2,1);
  text(d.route,x,y-23,'#fff1c0',1,'c')
 }
}
function corridorDoors(sc){
 sc.ints.push(Object.assign(passage(152,236,'sala_2b','corredor_principal'),{route:'2-B'}),
  Object.assign(passage(62,236,'ala_b','corredor_principal'),{route:'ALA B'}))
}
SCN.schoolLoop={
 enter({room,from,east}){
  resetPlayerFlags();roomProps();const yard=room==='patio_interno',hall=room==='ala_b';
  if(!SR.cls)SR.cls=C1ENV.classroom||buildRoomBG(420,300,{floor:'wood',windows:true});
  const bg=yard?ENV.arena:hall?ENV.cor:SR.cls,w=bg.width,h=bg.height;
  Object.assign(this,{room,bg,mapW:w,mapH:h,actors:[P],props:[],solids:[],combat:yard,en:[],ep:[],hz:[],rings:[],bounds:{x:14,y:yard?168:hall?105:92,w:w-28,h:yard?146:hall?140:h-108}});
  const b=this.bounds,y=b.y+b.h-12,links=schoolGraph[room];
  this.steam=[];this.ints=links.map((to,i)=>Object.assign(passage(Math.round(52+(w-104)*i/(links.length-1)),y,to,room),{route:roomNames[to].toUpperCase()}));
  const entry=this.ints.find(d=>d.label===roomNames[from])||this.ints[0];
  P.x=entry.x;P.y=y-32;P.face='u';P.dirty=true;
  if(!yard){
   const key=hall?'ala_socorro':'turma_lista';
   this.ints.push({x:hall?Math.round(w*.35):w/2,y:hall?172:y-37,r:24,label:hall?'Usar kit de emergência':'Examinar chamada',off:!!G.prog.talked[key],
    route:hall?'SOCORRO':'LISTA',fn:async()=>{
     if(!talkOnce(key,25))return;
     this.ints.find(i=>i.route===(hall?'SOCORRO':'LISTA')).off=true;
     if(hall){heal(45);sfx.ok();toast('Kit de emergência · +45 HP')}
     else{P.ten=Math.min(100,P.ten+30);await narr('Três nomes sem resposta. Há colegas atrás das portas emperradas. O cano no corredor pode abri-las.')}
    }})
  }
  if(!hall&&!yard)for(let i=0;i<4;i++)for(let j=0;j<3;j++)this.props.push(propObj(PROP.desk[(i+j)%2],82+i*70,97+j*39));
  if(hall)c1Hall(this,east);
  else if(!yard)c1ClassRuins(this);
  c1Attach(this);
  if(yard){
   this.solids.push({x:227,y:160,w:94,h:27});
   const state=G.prog.training??={dead:[],until:0};
   if(state.until&&G.t>=state.until){state.dead=[];state.until=0}
   for(const [i,x] of [170,280,390].entries())if(!state.dead.includes(i)){
    spawnEnemy(this,i===1?'lasca':'brasa',x,209);this.en.at(-1).slotID=i
   }
  }
  camSnap(this,P.x,P.y-30);G.hud=true;G.cut=false;fadeTo(0,14);obj(hall?(G.prog.haruExit?'Haru · pátio a leste':c1Unlocked()?'Atalho para a 2-A a leste':'Ala B · 2-A trancada'):roomNames[room])
 },
 targets(){return enemyTargets(this)},
 onDeath(){deathMenu(this,()=>go('corridor',{retry:true}))},
 update(){
  updPlayer(this);updInts(this);c1Steam(this,false);c1Follow(this);camFollow(this,P.x,P.y-30);
  if(!this.combat||G.cut)return;
  updEnemies(this);
  const state=G.prog.training;
  if(!this.en.length&&!state.until)state.until=G.t+600;
  if(!this.en.length&&state.until&&G.t>=state.until&&progView().lv<accessLv.gym){
   state.dead=[];state.until=0;
   for(const [i,x] of [170,280,390].entries()){spawnEnemy(this,i===1?'lasca':'brasa',x,209);this.en.at(-1).slotID=i}
  }
  obj(this.en.length?'Pátio interno · '+this.en.length+' inimigos':progView().lv<accessLv.gym?'Ginásio · Nv. '+accessLv.gym+' · reforços em '+Math.ceil(Math.max(0,state.until-G.t)/60)+'s':G.prog.haruExit?'Entre no ginásio a leste':'Volte para procurar Haru')
 },
 draw(){
  worldBegin();SCENERY.draw(this.bg,this.combat?'arena':this.room==='ala_b'?'cor':'classroom');
  c1Scorch(this);c1Steam(this,true);markPassages(this);sortDraw(this.actors,this.props,this.en);drawEnemyProj(this);drawPts();
  lighting('rgba(36,12,34,.28)',[{x:P.x,y:P.y-16,r:74,a:.5,c:'#ffb271'}])
 }
};
