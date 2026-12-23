// Atalhos disponíveis apenas no endereço de teste.
function previewMenu(){
 const jump=(t,fn)=>({t,fn:()=>{
  closeMenu();G.paused=false;A.init();G.stats=newStats();G.prog=newProg();newPlayer();fn();
 }});
 const film=(t,id)=>jump(t,()=>go('amostra',{id}));
 openMenu({title:'PRÉVIA',sub:'Cenas e combates · save separado',items:[
  film('Celular e Haru','haru'),film('Chegada do dragão','dragon'),
  jump('Dragão no pátio',()=>devGo('yard',{phase:2})),
  jump('Hakkai despertado',()=>devGo('yard',{phase:4,vn:4})),
  jump('Quimera',()=>{G.prog.lv=8;G.prog.xp=XPN[7];devGo('c2room',{id:'covil',at:devC2At('covil')})}),
  jump('Julios',()=>{devB(5);devGo('c2reactor')}),
  jump('Julios · mutação',()=>{devB(5);devGo('c2reactor',{phase:'B'})}),
  jump('Tensão passiva',()=>{devA();G.prog.passiva=1;G.prog.kSel=KSK.findIndex(k=>k.id==='passiva');devGo('a3room',{id:'d1',at:[380,340]});P.ten=100}),
  jump('Estein × Malik',()=>{devA();G.prog.passiva=1;devGo('a3estein')}),
  jump('Duna',()=>{devA();G.prog.passiva=1;devGo('a3dune')}),
  jump('Antes do despertar',()=>{devGo('yard',{phase:3});G.scene.climax()}),
  jump('Mapa da viagem',()=>{devA();devGo('a3map')}),jump('Ilha de Malik',()=>{devA();devGo('a3isle')}),
  {t:'Cenários',fn:()=>openMenu({title:'CENÁRIOS',items:[
   jump('Trilha e caverna',()=>devGo('c2room',{id:'t1',at:[180,94]})),
   jump('Interior da caverna',()=>devGo('c2cave')),
   jump('Belt',()=>{devB(1);devGo('belt',{at:[32,205]})}),
   jump('Portões',()=>{devA();aeState().camp=aeState().morning=1;devGo('a3room',{id:'d5',at:[789,280]})}),
   jump('Esfinge',()=>{devA();aeState().camp=aeState().morning=1;devGo('a3room',{id:'d5',at:[250,417]})}),
   jump('Feira',()=>{devA();devGo('a3mag',{at:[86,415]})}),
   jump('Al-Zaman',()=>{devA();devGo('a3zaman',{stage:0,at:[660,435]})}),
   jump('Jinichi e Malik',()=>{devA();G.prog.passiva=1;devGo('a3dune')}),
   {t:'Voltar',fn:previewMenu}
  ]})},
  {t:'Mais cenas',fn:devMenu},{t:'Voltar',fn:()=>go('title')}
 ]});
}
SCN.amostra={
 noBlack:true,
 async enter({id}){
  G.cut=true;const st={buzz:0};
  const slides=id==='haru'?[[PN.phone(st),164],[PN.sleeve,124]]:
   [[PN.skyCrack({o:()=>clamp((CINE?.t||0)/60,0,1)}),75],[PN.dragonEye,57],[PN.dive,46],[STAGE.fall,72],[PN.breath,77]];
  for(const [draw,T] of slides){
   cine(draw,{fade:4});
   for(let i=0;i<T;i++){
    st.buzz=(i>=48&&i<58)||(i>=88&&i<98);
    if(id==='haru'&&draw!==PN.sleeve&&(i===26||i===48||i===88))sfx.phone();
    if(draw===PN.dive&&i===1)sfx.roar();
    if(draw===STAGE.fall&&i===1)sfx.boom();
    await wait(1);
   }
  }
  await cineEnd(8);go('title');previewMenu();
 },
 update(){},draw(){viewBegin();grad(VIEW.w,VIEW.h,'#17142a','#080617')}
};

// Atalhos para as próprias rotinas da campanha, sem estoque ou save compartilhado.
function powerMenu(){
 const start=(t,fn)=>({t,fn:()=>{
  closeMenu();A.init();G.paused=false;G.stats=newStats();G.prog=newProg();newPlayer();fn()
 }});
 function training(id){
  devA();G.prog.passiva=1;G.prog.kSel=KSK.findIndex(k=>k.id===id);
  devGo('a3room',{id:'d1',at:[380,336]});
  const sc=G.scene;
  sc.actors=[P];sc.ji.hidden=sc.lu.hidden=true;sc.en.length=0;
  Object.assign(P,{ten:100,face:'s',flip:false,fx:1,fy:0});
  c2Spawn(sc,'escorp',id==='corte'?438:500,336,prng(372));
  obj('Treino · '+KSK[G.prog.kSel].n);
  (async()=>{
   await wait(44);
   if(G.scene===sc&&!G.cut&&!P.dead&&!P.passiva)kUseAny(sc,id)
  })()
 }
 openMenu({title:'PODERES',sub:'Escolha uma técnica ou combate',items:[
  start('Lua Negra',()=>training('lua')),start('Corte Sombrio',()=>training('corte')),
  start('Tensão Passiva',()=>training('passiva')),
  start('Barreira de Lucios',()=>{devGo('yard',{phase:3});P.ten=100}),
  start('Dragão · fogo',()=>{devGo('yard',{phase:3});D.cd=145;G.scene.atkLane(true);P.ten=100}),
  start('Pulso desperto',()=>devGo('yard',{phase:4,vn:4})),
  start('Quimera',()=>{G.prog.lv=8;G.prog.xp=XPN[7];devGo('c2room',{id:'covil',at:devC2At('covil')})}),
  start('Julios · mutação',()=>{devB(5);devGo('c2reactor',{phase:'B'})}),
  start('Aliados',()=>{devA();devGo('a3zaman',{stage:1})}),
  start('Estein × Malik',()=>{devA();G.prog.passiva=1;devGo('a3estein')}),
  start('Jinichi · duna',()=>{devA();G.prog.passiva=1;devGo('a3dune')}),
  {t:'Voltar',fn:()=>go('title')}
 ]})
}

function portraitMenu(page=0,sel=0){
 const names={hakkai_pj:'Hakkai · pijama',hakkai_belt:'Hakkai · Belt',desperto:'Hakkai desperto',passiva:'Tensão passiva',voz:'Voz',bibliotecaria:'Bibliotecária',malik_b:'Malik · duna',julios_b:'Julios · mutação',npc1:'Morador',npc2:'Moradora',npc3:'Morador'};
 const moods={angry:'Raiva',smile:'Sorriso',grin:'Alegria',pain:'Dor',cry:'Lágrimas',shock:'Susto',worry:'Preocupação',cold:'Foco',fear:'Medo',closed:'Sono',red:'Tensão',sadsmile:'Despedida'};
 const title=key=>{const [id]=key.split('.');return names[id]||NAMES[id]||(id.startsWith('ped')?'Pedestre':id.toUpperCase())};
 const keys=FACES.keys,total=keys.length,count=Math.ceil(total/8),group=keys.slice(page*8,page*8+8);
 function insert(i,key){
  const c=document.createElement('canvas');c.width=c.height=248;
  FACES.display(c,key);$('mitems').children[i].prepend(c)
 }
 function large(index){
  const key=keys[index],m=moods[key.split('.')[1]];
  openMenu({title:title(key)+(m?' · '+m:''),back:true,items:[
   {t:'◀',fn:()=>large((index+total-1)%total)},
   {t:(index+1)+' / '+total,fn:()=>large((index+1)%total)},
   {t:'▶',fn:()=>large((index+1)%total)},
   {t:'VOLTAR',fn:()=>portraitMenu(Math.floor(index/8),index%8)}
  ]});
  insert(1,key);fitMenu()
 }
 const items=group.map((key,i)=>({t:title(key),fn:()=>large(page*8+i)}));
 items.push({t:'◀',fn:()=>portraitMenu((page+count-1)%count)},
  {t:'AMPLIAR',fn:()=>large(page*8)},{t:'▶',fn:()=>portraitMenu((page+1)%count)},
  {t:'VOLTAR',fn:()=>go('title')});
 openMenu({title:'RETRATOS · '+(page+1)+'/'+count,back:true,items,sel});
 group.forEach((key,i)=>insert(i,key));
 const buttons=$('mitems').children;
 buttons[group.length].setAttribute('aria-label','Página anterior');
 buttons[group.length+2].setAttribute('aria-label','Próxima página');
 fitMenu()
}
function previewInventory(){
 closeMenu();G.paused=false;A.init();G.stats=newStats();G.prog=newProg();newPlayer();
 devA();devGo('a3room',{id:'d1',at:[380,340]});
 Object.assign(G.prog.items,{onigiri:3,cha:2,curativo:1,pao:2,erva:4,frag:1});
 P.hp=Math.max(1,P.hpMax-42);openInv()
}
