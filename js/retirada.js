// A 2-B passa de sala de aula a rota de fuga sem trocar o cenário.
const Retirada=(()=>{
 const {round:R,sin,cos}=Math;
 const {px,line}=LUZ;
 const exit={x:210,y:281},east={x:346,y:143};
 function save(sc){
  if(!sc.escape2B||P.dead)return;
  const {girl,following,t,fallen}=sc.escape2B;
  saveCk('classroom',{broken:true,x:P.x,y:P.y,gx:girl.x,gy:girl.y,following,t,fallen})
 }
 function resume(sc,a){
  sc.teacher=npcObj(sc,'teacher',193,277,{face:'u'});sc.haru.hidden=true;
  for(const kid of [sc.kuro,sc.cls[0],sc.cls[1],sc.cls[2],sc.cls[4]])kid.hidden=true;
  P.x=a.x;P.y=a.y;P.pose=null;sc.chuva=G.t-100||-99;sc.tint=.74;sc.flight=100;
  setup(sc,a);camSnap(sc,P.x,P.y-30);G.fade=1;fadeTo(0,17)
 }
 async function begin(sc){
  const s=shibuya();
  sc.teacher.pose=null;P.pose=null;
  for(const [i,a] of [sc.cls[0],sc.cls[1],sc.kuro,sc.cls[4]].entries()){
   if(a.hidden)continue;
   a.pose=null;
   wait(5+i*13).then(async()=>{
    if(G.scene!==sc)return;
    await walkTo(a,201+6*i,275,2.15);a.hidden=true
   })
  }
  const souta=sc.cls[2];souta.pose=null;
  walkTo(souta,372,169,2.25).then(()=>souta.hidden=true);
  walkTo(sc.teacher,193,277,2.35);
  const girl=sc.cls[3];Object.assign(girl,position(s));girl.hidden=false;girl.pose='crouch';girl.dirty=true;
  await say('st3:SOUTA',s.call==='window'?'— Vou cortar a corrente! A Yui ficou presa na fileira do meio!':'— Vou cortar a corrente! A Yui ficou junto à janela da direita!');
  if(s.circuit==='voice')await say('jinichi','— A 2-A ainda está ocupada! Quando o teto estalar, saiam de baixo da luz.');
  if(s.circuit==='lamp')await say('hakkai','— A faixa do Jinichi acendeu. Ela leva até a Mori!');
  // O tempo das quedas só corre depois de o jogador retomar o controle.
  obj('');hint('');
  if(!RM){
   // O zoom recorta somente o chão já desenhado. Primeiro traga a
   // carteira para a câmera, mesmo quando a janela fica fora da tela.
   sc.rescueFocus=girl;await wait(11);
   await zoomTo(1.5,girl.x,girl.y-17,15,.36);
   setFacing(girl,P.x-girl.x,P.y-girl.y);
   girl.shiver=true;await wait(22);girl.shiver=false;
   sc.rescueFocus=null;await zoomReset(14);await wait(10)
  }else await wait(18);
  setup(sc,{});save(sc)
 }
 function position(s){return s.call==='window'?{x:268,y:193}:east}
 function setup(sc,a){
  const girl=sc.cls[3];
  sc.escape2B={girl,t:a.t||0,following:!!a.following,fallen:a.fallen||0,stun:0};
  const start=position(shibuya());
  girl.hidden=false;girl.x=a.gx??start.x;girl.y=a.gy??start.y;
  girl.pose=a.following?null:'crouch';girl.dirty=true;
  if(!a.following)setFacing(girl,P.x-girl.x,P.y-girl.y);
  sc.ints=[];sc.blackout=false;sc.campusLife=null;
  const help=Campus.task(sc,girl.x,girl.y,'Ajudar Yui a levantar',async()=>{
   await say(girl.id+':YUI','— Eu tentei levantar, mas a alça da mochila prendeu no pé da mesa.');
   P.pose='reach';sfx.crack();await wait(19);P.pose=null;
   girl.pose=null;help.off=true;sc.escape2B.following=true;
   await say('hakkai','— Deixa a mochila. Vem pelo corredor entre as mesas. Eu te espero na porta.');
   save(sc)
  },26);
  help.off=!!a.following;
  const door=Campus.task(sc,exit.x,exit.y,'Sair para o corredor',async()=>{
   const d=sc.escape2B,s=shibuya();
   if(!d.following){
    if(!await choose(['Voltar até Yui','Pedir ajuda à professora e sair'],s.call==='window'?'Yui ainda está no meio da sala.':'Yui ainda está junto à janela da direita.')){
     G.cut=false;return
    }
    await say('teacher:PROF. MORI','— Eu vou buscá-la! Avise o Kuro que estamos aqui.');
    s.helped2B=false
   }else{
    if(dist(girl.x,girl.y,exit.x,exit.y)>48){
     toast('Espere Yui junto à porta.');G.cut=false;return
    }
    await say(girl.id+':YUI','— A Haru foi pra 2-A. Eu vi uma coisa comprida no chão do corredor. Usa pra forçar a porta!');
    await say('teacher:PROF. MORI','— Obrigada, Shin. Daqui eu levo a Yui. Toma, é o último curativo da sala.');
    s.helped2B=true;if(talkOnce('escortedYui',16))giveItem('curativo')
   }
   s.left2B=true;delete s.track;delete s.outside;delete s.escape;
   await walkTo(P,210,288,1.85);sfx.door();await fadeTo(1,13);go('corridor',{})
  },23);door.keep=true;
  P.dirty=true;P.pose=null;G.cut=false;G.hud=false;sc.baseHint='';hint('');
  A.loop('fire');Passos.settle(sc);updateGoal(sc)
 }
 function goal(sc){
  if(sc.escape2B.following)return 'Acompanhe Yui · saída ao sul';
  return shibuya().call==='window'?'Yui no meio da sala · saída ao sul':'Yui a nordeste · saída ao sul'
 }
 function updateGoal(sc){obj(goal(sc))}
 // As duas quedas são antecipadas em posições fixas. O entulho baixo só atrasa a passagem.
 const points=[[305,166],[122,225]];
 function tick(sc){
  const d=sc.escape2B;if(!d||G.cut||dlg.on)return;
  const s=shibuya();
  const before=s.circuit==='voice'?145:101;
  d.t++;updateGoal(sc);
  const p=points[d.fallen],due=230+d.fallen*328;
  if(p&&d.t===due-before){
   sfx.crack();shake(1,10);
   if(s.circuit==='voice')bark('jinichi',d.fallen?'— A viga perto da janela oeste!':'— Cuidado à direita das carteiras!',104)
  }
  if(p&&d.t>=due){
   const [x,y]=p;d.fallen++;shake(3,17,0,1);sfx.rubble();
   burst(x,y,17,['#ffe6b4','#734455','#422f47'],2);
   if(dist(P.x,P.y,x,y)<29){d.stun=38;P.pose='guard';toast('A poeira atrasa seus passos.')}
   save(sc)
  }
  if(d.stun&&!--d.stun)P.pose=null;
  sc.speedMul=d.stun?.35:d.following?.88:1;
  if(d.following){
   const a=d.girl,far=dist(a.x,a.y,P.x,P.y)>16;
   if(far)Passos.toward(sc,a,P.x,P.y,1.59);else a.moving=false
  }
 }
 function lights(id,t){
  if(shibuya().circuit!=='lamp')return;
  const row={corridor:[111,942,233],ala_b:[55,945,205],lobby:[83,461,249],patio_interno:[50,459,235],room:[56,350,278]}[id];
  if(!row)return;
  for(let x=row[0];x<row[1];x+=14){
   const u=row[2],active=RM||((t>>2)+Math.floor(x/14))%11<4;
   px(x-2,u-1,12,4,'#1f2538');px(x,u,8,2,active?'#acfff2':'#57859a');
   if(active)px(x+2,u-2,4,5,'#75fffe45')
  }
 }
 function floor(sc){
  const d=sc.escape2B;if(!d)return;
  const t=d.t,s=shibuya();
  Incendio.classFloor(t);
  lights('room',t);
  for(let i=0;i<points.length;i++){
   const [x,y]=points[i],until=230+i*328-t;
   if(i<d.fallen){
    for(let j=0;j<23;j++){
     const u=R(x+sin(j*7)*(6+j*.8)),v=R(y+cos(j*3)*j*.39);
     px(u,v,6,3,'#382332');px(u,v-1,5,2,j%3?'#966753':'#e39d69')
    }
   }else if(until<=(s.circuit==='voice'?145:101)){
    LUZ.ring(x,y,26,1,until<34?'#ff7952':'#ffc16d',.95,0,Math.PI*2,2);
    for(let j=0;j<13;j++){
     const a=j*.47,r=RM?18:4+(until+j*3)%22;
     px(x+cos(a)*r,y+sin(a)*.5*r,2,2,'#ffb765')
    }
    if(until<14)px(x-28,y-6-until*9,58,6,'#602e36')
   }
  }
  for(const x of [24,377]){
   LUZ.flame(x,112,.6);glow(x,103,42,'#ff7838',.28)
  }
  for(let i=0;i<3;i++){
   const y=275+i*5;
   line(205,y,210,y+3,1,'#8effe7',1);line(210,y+3,215,y,1,'#8effe7',1)
  }
 }
 function air(sc){
  const age=G.t-sc.chuva;
  if(!sc.chuva||!shibuya().openCity)return;
  if(!RM&&age<72){
   for(let j=0;j<42;j++){
    const t=age-j%14;if(t<0)continue;
    const x=R(25+(37*j)%355+sin(j)*t*.77),y=R(60+t*2+j%53+sin(t*.15+j)*15);
    px(x,y,3+(j%5),1+(t+j)%3,j%3?'#ffffdb':'#ddad79')
   }
  }
  const d=sc.escape2B;if(!d)return;
  const mark=d.following?exit:d.girl;
  const visible=mark.x>cam.x+9&&mark.x<cam.x+VIEW.w-9&&mark.y>cam.y+49&&mark.y<cam.y+VIEW.h+29;
  if(!d.following&&visible)Missoes.marker(d.girl,'?');
  if(!G.cut&&!visible){
   const x=R(clamp(mark.x,cam.x+14,cam.x+VIEW.w-15));
   const y=R(clamp(mark.y-21,cam.y+32,cam.y+VIEW.h-28));
   MapaArte.badge(ctx,x,y,d.following?'!':'?')
  }
  if(!RM)for(let i=0;i<36;i++){
   const x=(i*83+R(11*sin(d.t*.023+i)))%420,y=302-((i*53+Ftime(d.t,i))%310);
   px(x,y,1+i%2,2,i%3?'#ffb863':'#ffe68f')
  }
 }
 function Ftime(t,i){return Math.floor(t*(.35+.12*(i%5)))}
 return {tick,begin,resume,save,floor,air,lights,goal}
})();
