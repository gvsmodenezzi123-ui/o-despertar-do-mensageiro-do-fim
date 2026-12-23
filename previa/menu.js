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
