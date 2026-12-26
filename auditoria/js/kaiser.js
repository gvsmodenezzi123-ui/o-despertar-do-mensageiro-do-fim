// Os dois lutadores são locais. P e o inventário continuam pertencendo a Hakkai.
const COROA=(()=>{
 const ice='#8decff',gold='#ffc553',white='#fff4ce',red='#c32145';
 const names=['KAISER FRIGS','SANGUE DE OURO','MAR DE SANGUE'];
 const patterns=[['carga','chutes','cruz'],['nevoa','joelho','chicote','armadura'],['onda','brocas','chuva','calcanhar']];
 const moves={
  // preparação, execução, recuperação, dano
  carga:[38,14,42,22],chutes:[27,24,41,14],cruz:[54,12,61,29],
  nevoa:[36,16,38,12],joelho:[27,16,45,23],chicote:[42,15,47,23],armadura:[29,50,32,13],
  onda:[60,22,44,26],brocas:[46,32,42,24],chuva:[48,60,38,17],calcanhar:[45,11,59,32]
 };
 const labels={carga:'INVESTIDA',chutes:'CHUTES',cruz:'CRUZ',nevoa:'AGULHAS',joelho:'JOELHADA',chicote:'CHICOTE',armadura:'ESPINHOS',onda:'MAR DE SANGUE',brocas:'BROCAS',chuva:'CHUVA DO IMPERADOR',calcanhar:'CALCANHAR'};
 const imgs={};
 for(const key of ['praca','dominios','juramento']){
  const img=new Image();img.onload=()=>{imgs[key]=img};img.onerror=()=>{};img.src='cinema/'+key+'.webp'
 }
 const {sin,cos,round,hypot,PI}=Math;
 function box(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(round(x),round(y),round(w),round(h))}
 function line(x,y,X,Y,c,w=1){
  ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(round(x),round(y));ctx.lineTo(round(X),round(Y));ctx.stroke()
 }
 function place(a,x,y){a.x=clamp(x,39,441);a.y=clamp(y,117,244)}
 function apart(a,b){return hypot(a.x-b.x,(a.y-b.y)*1.25)}
 function aim(a,b){
  const x=b.x-a.x,y=b.y-a.y,d=hypot(x,y)||1;
  a.flip=x<0;return [x/d,y/d]
 }
 function impact(a,c,dx,force=3){
  DUELO.hit(G.scene,a,c===gold,force);
  burst(a.x,a.y-23-a.z,8,[c,white,'#805985'],2,17,1);
  shake(force,9,dx,.2);sfx.thud();A.noise(.08,.22,2100);A.tone(117,.23,'sine',.23,-82)
 }
 const ramp=(n,fn)=>{let i=0;return wait(n,()=>fn(++i/n))};
 const L=(s,e='cold')=>say('lucios','— '+s,e),K=(s,e='angry')=>say('kaiser','— '+s,e);
 function reset(s){
  const max=[180,255,315][s.phase];
  s.l=mk('lucios',174,176,{face:'s',hp:165,max:165,ifr:0,stun:0,atk:0,combo:0,dash:0,cd:0,zero:0,guard:false});
  s.k=mk('kaiser',306,176,{face:'s',flip:true,hp:max,max,freeze:0,stored:0,slow:0});
  s.shards=[];s.turn=0;s.attack=null;s.rest=30;s.tip='';s.tipT=0;s.grip=0;s.t=0;s.heavy=0;
  s.fx={opacity:0};s.focus=240;s.result='';s.combat=false;G.cut=true;G.hud=false;
  camSnap(s,240,135)
 }
 function tip(s,msg,n=80){s.tip=msg;s.tipT=n}
 async function insert(s,index,t){
  s.fx.index=index;s.fx.start=s.t;
  await ramp(8,u=>s.fx.opacity=u);await wait(t);
  await ramp(10,u=>s.fx.opacity=1-u)
 }
 // Plano fechado, com o ambiente suspenso enquanto os dois tentam se recompor.
 async function closeup(s,id,ticks){
  const f=s.fx;f.close=id;f.cutAt=s.t;
  await ramp(6,u=>f.strength=u);await wait(ticks);
  await ramp(11,u=>f.strength=1-u);f.close=null
 }
 function track(s,z,n){
  const {l,k}=s;
  return zoomTo(RM?1:Math.min(z,VIEW.w/(Math.abs(l.x-k.x)+80)),(l.x+k.x)/2,(l.y+k.y-l.z-k.z)/2-27,n,.46)
 }
 async function travel(a,x,y,n,h=0,z=0){
  const X=a.x,Y=a.y,Z=a.z;
  a.tracing=n<20;
  await ramp(n,u=>{
   a.x=lerp(X,x,u);a.y=lerp(Y,y,u);a.anim+=2;
   a.z=lerp(Z,z,u)+h*4*u*(1-u)
  });
  a.tracing=false
 }
 function ground(s,a){
  s.fx.dust={x:a.x,y:a.y,at:s.t};sfx.rubble();shake(3,12,0,1)
 }
 async function opening(s){
  const {l,k}=s;
  k.frame=6;await track(s,1.8,20);await wait(12);
  k.frame=2;sfx.dash();await travel(k,218,176,8,3);
  l.tilt=-.43;l.frame=4;k.frame=5;
  await travel(k,199,176,5);
  sfx.glass();shake(3,8,-1,0);s.fx.swipe=s.t;
  await track(s,2.3,11);
  l.tilt=0;l.frame=6;await wait(7);
  l.frame=5;l.x+=3;impact(k,ice,1,4);G.hitstop=5;
  k.frame=12;k.freeze=120;sfx.glass();MUS.hush(800,false);
  await L('Traço da Alma: Zero Absoluto.');
  await ramp(120,u=>{
   const i=round(u*120);
   k.freeze=120-i;
   if(i===15)l.frame=6;
   if(i===24){l.frame=7;k.z=6}
   if([24,48,60,71,81,90,98].includes(i)){
    if(i>24)l.frame=5;
    l.x=179;impact(k,ice,1,i===24?4:1.6)
   }
   if([38,53,65,76,86,94,103].includes(i)){l.x=174;l.frame=4}
   if(i===112)l.frame=8
  });
  MUS.unhush(.3);l.frame=9;sfx.glass();impact(k,ice,1,5);G.hitstop=6;
  await Promise.all([travel(k,355,151,22,37),zoomReset(17)]);
  k.frame=15;ground(s,k);await travel(k,374,151,10,5);
  l.frame=0;await wait(21);k.frame=13;
  await wait(19);l.frame=k.frame=null
 }
 async function exchange(s){
  const {l,k}=s;
  l.flip=l.x>k.x;k.flip=!l.flip;
  const d=l.flip?-1:1;
  l.frame=2;k.frame=3;sfx.dash();
  await travel(l,k.x-d*26,k.y,12,5);
  await track(s,2.2,13);
  for(const [a,b,frame] of [[l,k,5],[k,l,10],[l,k,7],[k,l,5],[l,k,9]]){
   a.frame=frame;b.frame=12;impact(b,a===l?ice:gold,a===l?d:-d);
   G.hitstop=3;await wait(6);a.frame=4;b.frame=3;await wait(4)
  }
  k.frame=4;sfx.clang();s.heavy=90;await wait(18);
  k.frame=5;impact(l,gold,-d,5);l.frame=12;G.hitstop=5;
  await Promise.all([zoomReset(20),travel(l,clamp(l.x-d*65,28,450),189,21,14),travel(k,clamp(k.x+d*65,28,450),161,21,11)]);
  l.frame=k.frame=15;ground(s,l);MUS.hush(900,false);sfx.heart();await wait(51)
 }
 async function startRound(s,retry){
  reset(s);
  const p=s.phase;
  saveCk('a3kaiser',{phase:p,retry:true});
  MUS.unhush();MUS.state('combat',.45);
  await until(()=>imgs.praca&&imgs.dominios&&imgs.juramento&&DUELO.ready()||s.t>=180);
  await fadeTo(0,18);
  if(!retry){
   if(!p){
    await K('Vou mostrar por que eu assumi o trono e você nunca passou de um cão de guarda!');
    await opening(s);
    await narr(TOUCH?'Controle Lúcios. Aproxime-se e use o botão superior (Zero) para congelar Kaiser por dois segundos. Ataque durante a pausa.':'Controle Lúcios. C congela Kaiser de perto por dois segundos. Z golpeia, X esquiva e Shift defende.');
   }else if(p===1){
    s.k.frame=15;await track(s,1.7,14);
    await K('Maldito... Acha que um truque de paralisia vai me derrubar?');
    await L('O trono não lhe deu poder, Kaiser. Ele só lhe deu um lugar mais alto pra cair.');
    s.k.frame=null;await closeup(s,0,49);
    await K('Você sempre foi técnico demais. Técnica é só uma tentativa de organizar o caos... e o caos é o meu elemento!','grin');
    await K('Traço da Alma: Sangue de Ouro.');
    sfx.clang();await insert(s,0,69);
    const {l,k}=s;
    await zoomReset(12);k.pose='dash';sfx.dash();
    await ramp(12,u=>{k.x=306-111*u;if(!RM&&s.t%3===0)ghost(k)});
    l.pose='guard';k.pose='atk3';sfx.clang();shake(2,8);await track(s,2.35,16);
    s.shards=[-1,0,1].map(i=>({x:k.x-5,y:k.y+i*4,vx:-2,vy:0,life:100}));
    await L('Zero Absoluto!','angry');MUS.hush(800,false);k.freeze=120;sfx.glass();
    await ramp(120,u=>{
     k.freeze=120-round(120*u);
     if(u<=.34)for(const b of s.shards)b.x=190-48*u;
     if(k.freeze===80){impact(l,gold,-1);l.pose='hurt';s.shards=[];s.heavy=120}
    });
    await closeup(s,1,43);sfx.heart();await wait(19);MUS.unhush();
    k.frame=10;impact(l,gold,-1);l.frame=13;G.hitstop=5;
    await wait(14);k.frame=4;await wait(9);k.frame=5;l.frame=12;impact(l,gold,-1,5);G.hitstop=6;
    zoomReset(18);
    await ramp(19,u=>{l.x=174-64*u;l.z=sin(u*Math.PI)*18});
    l.frame=k.frame=null;l.pose='slump';l.z=0;k.pose=null;ground(s,l);
    await K('Você sabe bem como ele funciona, Lúcios!','grin');
    await L('O sangue... Já tinha saído do corpo dele.','pain');
    await K('Vamos, Lúcios. Encoste em mim outra vez.','grin');
    l.pose=null;
   }else{
    s.l.frame=s.k.frame=13;sfx.heart();
    await K('Dois segundos... É tudo o que você tem, Lúcios. Mas o meu sangue corre pra sempre.','grin');
    await L('É... Não vai dar mais pra continuar brincando...','pain');
    s.l.frame=0;await wait(25);s.k.frame=0;await K('Você tem razão.');
    MUS.hush(700,false);await wait(30);await narr('A uma só voz, os dois pronunciaram a mesma palavra.');
    await narr('— Ressonância.');
    s.l.frame=7;await L('Toque do Dominador.');s.k.frame=14;await K('Mar de Sangue!');
    s.fx.domain=true;
    sfx.glass();sfx.boom();shake(4,22);await insert(s,1,90);
    await narr('Quarenta metros em volta de cada um. De um lado, pessoas imóveis sob o gelo. Do outro, casas inteiras afundando em ouro.');
    MUS.unhush();await K('Vejo que os anos nas sombras não enferrujaram seus instintos, desertor!');
    await L('CALA A BOCA, SEU VERME!','angry');
    s.l.frame=s.k.frame=null;s.l.pose='atk2';s.k.pose='raise';sfx.swing();
    await ramp(39,u=>s.fx.tide=u);impact(s.k,white,1,5);sfx.boom();s.fx.tide=0;
    burst(240,150,42,[ice,gold,white],3.6,34,1);shake(5,20);flash(white,.4);
    await ramp(40,u=>s.fx.steam=.78*(1-u));s.l.pose=s.k.pose=null;
    await narr('Use o Zero Absoluto para estagnar as brocas próximas. Mantenha a guarda para erguer a cúpula contra a chuva.');
   }
  }
  s.fx.domain=true;s.l.pose=s.k.pose=null;G.cut=false;s.combat=true;pending.clear();
  tip(s,['ZERO ABSOLUTO DE PERTO','EVITE OS ESPINHOS','GUARDA CONTRA A CHUVA'][p],128)
 }
 function hurt(s,n,dir,pierce=false){
  const a=s.l;
  if(a.ifr||a.hp<=0){
   if(a.dash&&!a.counter){
    a.counter=31;A.noise(.21,.18,2700);sfx.clang();tip(s,'CONTRA-ATAQUE',31)
   }
   return
  }
  const guard=a.guard&&!pierce;
  if(guard){
   sfx.clang();s.k.slow=52;burst(a.x,a.y-20,9,[ice,'#fff'],1.3,10,1)
  }else{
   a.stun=12;a.atk=0;a.pose='hurt';impact(a,gold,dir);if(!s.k.freeze)G.hitstop=4;
   a.knock=dir*(n>20?6:3);
  }
  a.hp=Math.max(0,a.hp-(guard?Math.ceil(n*.18):n));a.ifr=guard?14:23
 }
 function spiked(s){
  const b=s.attack;
  return b?.id==='armadura'&&(s.k.freeze||b.age>=b.wind)
 }
 function freeze(s){
  const a=s.l,k=s.k;

  if(s.attack?.id==='brocas'&&s.attack.age>=s.attack.wind&&apart(a,s.attack.target)<54){
   s.fx.shatter={...s.attack.target,at:s.t};s.attack=null;s.rest=72;a.zero=110;sfx.glass();tip(s,'ESTAGNAR');burst(a.x,a.y-10,23,[gold,ice],2.6,28,1);return
  }
  if(a.zero){tip(s,'RECARGA '+Math.ceil(a.zero/60)+' S',32);return}
  if(apart(a,k)>50||k.evade||k.z>12){tip(s,'APROXIME-SE',38);return}
  a.zero=346;k.freeze=120;k.stored=0;a.pose='fist';sfx.glass();shake(2,8);
  A.tone(158,.53,'sine',.2,-115);burst(k.x,k.y-18,22,[ice,'#fff'],2,19,1);
  tip(s,s.attack?.id==='armadura'?'ESPINHOS ATIVOS':'ZERO ABSOLUTO',60)
 }
 function player(s){
  const a=s.l,k=s.k;
  for(const key of ['ifr','stun','cd','zero','chain','counter'])if(a[key]>0)a[key]--;
  let x=Number(inp.h('right'))-Number(inp.h('left')),y=Number(inp.h('down'))-Number(inp.h('up'));
  if(stickV.on&&hypot(stickV.x,stickV.y)>.22){x=stickV.x;y=stickV.y}
  const d=hypot(x,y);a.guard=false;a.moving=false;
  if(a.stun){
   if(a.knock){place(a,a.x+a.knock,a.y);a.knock*=.85;a.z=sin(a.stun*PI/12)*7}
   return
  }
  a.z=0;a.knock=0;
  if(!a.dash&&(!a.atk||a.atk<6)&&pending.has('dash')&&!a.cd){
   inp.eat('dash');a.dash=10;a.cd=37;a.ifr=14;a.atk=0;
   const sign=a.x<k.x?1:-1;
   a.dx=d?x/d:sign;a.dy=d?y/d:0;
   a.arc=d?0:(a.y>180?-1:1);sfx.dash()
  }
  if(a.dash){
   a.dash--;a.pose='dash';
   const bend=a.arc*6*sin(PI/10)*(sin(PI*(10-a.dash)/10)-sin(PI*(9-a.dash)/10))*10;
   place(a,a.x+a.dx*5.8,a.y+a.dy*5.8+bend);
   if(!RM&&a.dash%3===0)ghost(a);return
  }
  const [dx,dy]=aim(a,k);
  a.guard=inp.h('guard')&&!a.atk;
  if(!a.atk)a.pose=a.guard?'guard':null;
  if(!a.atk&&pending.has('pulse')){inp.eat('pulse');freeze(s)}
  if(!a.atk&&!a.guard&&pending.has('atk')){
   inp.eat('atk');a.combo=a.chain?(a.combo+1)%3:0;a.chain=38;
   a.atk=(a.combo===2?23:16)+(s.heavy?5:0);a.contact=a.atk-5;
   a.pose='atk'+(a.combo+1);sfx.swing();
   a.step=apart(a,k)>24?(a.counter?5:1.75):0
  }
  if(a.atk>a.contact&&a.step)place(a,a.x+a.step*dx,a.y+a.step*dy);
  if(a.atk&&--a.atk===a.contact&&apart(a,k)<39&&k.z<17){
   const spikes=spiked(s);
   if(spikes){s.heavy=100;hurt(s,12,-Math.sign(dx),true);sfx.clang();return}
   const damage=a.counter?23:a.combo===2?17:10;a.counter=0;
   k.hp=Math.max(0,k.hp-damage);impact(k,ice,dx,a.combo===2?4:2);
   if(k.freeze)k.stored+=damage;
   else{
    G.hitstop=a.combo===2?5:3;
    if(a.combo===2&&!k.evade&&!s.attack){k.launch=13;k.force=dx*3.5;k.pose='hurt';s.rest=20}
    else if(!s.attack)place(k,k.x+dx*4,k.y+dy*4)
   }
  }
  if(d){
   const v=(a.atk?.5:a.guard?.76:1.92)/d;
   place(a,a.x+x*v,a.y+y*v);a.moving=true;a.anim+=2
  }
  if(apart(a,k)<19&&!k.z)place(a,a.x-dx*2,a.y-dy*2)
 }
 function begin(s){
  const a=s.l,k=s.k,seq=patterns[s.phase],id=seq[s.turn++%seq.length];
  const [wind,active,recovery,damage]=moves[id],[dx,dy]=aim(k,a);
  const target={x:a.x,y:a.y},r=Math.min(175,apart(a,k)+20);
  s.attack={id,wind,active,recovery,damage,dx,dy,target,age:0,x:k.x,y:k.y,r};
  k.pose='guard';sfx.warn();
  if(id==='chuva'){MUS.hush(500);A.noise(.75,.14,1750)}
  if(id==='brocas')A.tone(90,.68,'triangle',.18,390)
 }
 function enemy(s){
  const k=s.k,a=s.l;
  if(k.freeze){
   if(!--k.freeze){
    sfx.glass();
    if(k.stored){
     const dir=a.x<k.x?1:-1;
     k.launch=14;k.force=dir*Math.min(7,2+k.stored*.08);k.stored=0;
     s.attack=null;s.rest=36;k.pose='hurt';impact(k,ice,dir,4)
    }
   }
   return
  }
  if(k.launch){
   k.z=sin(--k.launch*Math.PI/14)*14;place(k,k.x+k.force,k.y);
   if(!k.launch){
    ground(s,k);k.z=0;k.pose=null;
    if(k.x<100||k.x>380){
     k.evade=22;k.fromX=k.x;k.fromY=k.y;k.toY=k.y<180?224:129
    }
   }return
  }
  if(k.evade){
   const u=1-(--k.evade)/22;
   k.flip=k.fromX>240;
   place(k,lerp(k.fromX,240,u),lerp(k.fromY,k.toY,u));k.z=round(45*sin(PI*u));
   if(!k.evade){sfx.thud();aim(k,a);s.rest=19}
   return
  }
  if(k.slow&&--k.slow%3===0)return;
  if(s.rest>0){
   s.rest--;
   if(s.rest<18&&s.rest>1&&apart(a,k)<62){
    aim(k,a);k.moving=true;k.anim+=2;
    place(k,k.x+(k.flip?.72:-.72),k.y+(k.y>180?-1.12:1.12))
   }else k.moving=false;
   return
  }
  if(!s.attack){
   const seq=patterns[s.phase],id=seq[s.turn%seq.length];
   const [x,y]=aim(k,a);
   const reach={chutes:44,armadura:48,nevoa:85,chicote:118,joelho:93,carga:154}[id];
   if(reach&&apart(a,k)>reach){
    place(k,k.x+2.18*x,k.y+2.18*y);k.moving=true;k.anim+=2;return
   }
   k.moving=false;begin(s)
  }
  const b=s.attack,{id,wind,active,target,damage}=b;
  const t=++b.age-wind;
  if(t<0){
   if(id==='calcanhar'&&t>-22){k.z=90*(t+22)/22;k.x=lerp(b.x,target.x,(t+22)/22);k.y=lerp(b.y,target.y,(t+22)/22)}
   return
  }
  if(!t){
   k.pose=id==='cruz'||id==='chuva'?'raise':'atk3';sfx.swing();
   if(id==='nevoa'){
    for(let i=-2;i<=2;i++){
     const angle=Math.atan2(b.dy,b.dx)+i*.24;
     s.shards.push({x:k.x,y:k.y,vx:cos(angle)*2.65,vy:sin(angle)*2.65,life:115})
    }
   }
   if(id==='chuva'){sfx.clang();tip(s,'CHUVA DO IMPERADOR')}
   if(id==='onda'||id==='cruz')sfx.boom();
   if(id==='chicote')sfx.snap()
  }
  const u=t/active,X=a.x-target.x,Y=a.y-target.y;
  let touch=false;
  switch(id){
   case 'carga':case 'joelho':
    place(k,b.x+b.dx*b.r*u,b.y+b.dy*b.r*u);touch=apart(a,k)<26;
    if(!RM&&t%3===0)ghost(k);break;
   case 'chutes':touch=t%8===0&&apart(a,k)<49;break;
   case 'cruz':touch=Math.abs(X)<13||Math.abs(Y)<12;break;
   case 'chicote':{
    const r=(a.x-k.x)*b.dx+(a.y-k.y)*b.dy;
    touch=r>=0&&r<136&&Math.abs((a.x-k.x)*b.dy-(a.y-k.y)*b.dx)<13;break
   }
   case 'onda':touch=Math.abs(a.x-(b.x>b.target.x?480-480*u:480*u))<20;break;
   case 'brocas':touch=apart(a,target)<36;break;
   case 'chuva':touch=t%15===0;break;
   case 'calcanhar':k.z=90*(1-u);touch=u>.68&&apart(a,k)<36;break;
   case 'armadura':touch=apart(a,k)<24;break
  }
  if(id==='chutes'&&t%8===0)sfx.swing();
  if(id==='calcanhar'&&t===active)ground(s,k);
  if(id==='chuva'&&touch){sfx.thud();DUELO.hit(s,a,true,2)}
  if(touch)hurt(s,damage,Math.sign(a.x-k.x)||1);
  if(t>=active){k.z=0;k.pose=null;s.attack=null;s.rest=b.recovery}
 }
 function needles(s){
  for(const b of s.shards){
   b.life--;b.x+=b.vx;b.y+=b.vy;
   if(apart(s.l,b)<11){b.life=0;if(!s.l.ifr){s.heavy=90;hurt(s,16,Math.sign(b.vx),true)}}
  }
  s.shards=s.shards.filter(b=>b.life>0)
 }
 function fall(s){
  s.combat=false;s.result='loss';G.cut=true;G.stats.deaths++;s.l.lie=true;sfx.thud();
  wait(39).then(()=>openMenu({title:'LÚCIOS CAIU',sub:names[s.phase],items:[
   {t:'TENTAR DE NOVO',fn:()=>go('a3kaiser',{retry:true,phase:s.phase})},
   {t:'TÍTULO',fn:()=>go('title')}]}))
 }
 async function advance(s){
  s.combat=false;s.result='break';G.cut=true;s.attack=null;s.shards=[];
  const {l,k}=s;k.freeze=0;k.pose='hurt';k.z=0;l.pose='atk3';l.guard=false;
  l.atk=l.dash=l.stun=k.launch=k.evade=0;l.z=0;l.moving=k.moving=false;
  l.tilt=0;l.trace=[];k.trace=[];
  const x=k.x,y=k.y;impact(k,ice,1,5);G.hitstop=5;
  if(s.phase===0){
   zoomReset(15);k.tracing=true;
   await ramp(36,u=>{
    k.x=lerp(x,240,u);k.y=lerp(y,107,u);k.z=27*sin(u*Math.PI);
    if(scatter(u)){sfx.rubble();burst(k.x,k.y-k.z,19,['#b97861',white,'#885555'],3,25,1)}
   });
   function scatter(u){return [8,18,29].includes(round(u*36))}
   k.tracing=false;k.lie=true;l.pose='slump';ground(s,k);sfx.thud();
   await wait(34);
  }else if(s.phase===1)await exchange(s);
  if(s.phase<2){
   await fadeTo(1,20);s.phase++;await startRound(s,false);return
  }
  // Última defesa do rei. O contato exige ação contínua do jogador.
  await zoomReset(12);
  l.frame=3;k.frame=10;MUS.hush(700,false);
  await Promise.all([travel(l,213,177,24,2),travel(k,266,177,24,26,64)]);
  k.frame=11;l.flip=false;k.flip=true;await track(s,1.7,16);
  await K('Você não pode congelar o que já está morto, Lúcios!');
  sfx.heart();await closeup(s,2,48);await wait(14);
  l.frame=2;
  await Promise.all([travel(l,222,177,9),travel(k,248,177,10)]);
  impact(l,gold,-1,4);l.frame=13;G.hitstop=6;sfx.clang();
  await wait(18);l.frame=5;k.frame=12;impact(k,ice,1,4);await track(s,2.4,20);
  await L('Eu já disse... O seu trono... acabou.','angry');
  sfx.heart();
  s.result='hold';s.limit=330;s.grip=0;G.cut=false;s.combat=true;pending.clear()
 }
 async function ending(s){
  G.cut=true;s.combat=false;s.result='won';s.k.freeze=1;MUS.hush(500,false);
  sfx.glass();await insert(s,2,74);s.l.frame=s.k.frame=null;
  sfx.boom();A.noise(1.8,.27,780);shake(6,32,0,1);
  await ramp(32,u=>s.fx.steam=u);s.k.hidden=true;s.l.pose='slump';s.l.x=240;s.l.frame=15;await zoomReset(10);
  await wait(64);await ramp(60,u=>s.fx.steam=1-u);
  s.l.face='d';s.l.frame=null;s.l.pose=null;s.l.moving=true;
  await ramp(108,u=>{
   s.l.y=177+44*u;s.l.x=240+1.8*sin(PI*u*8);s.l.anim++;s.l.tilt=.07*sin(PI*u*8);
   if(s.t%27===0){sfx.thud(.72);A.noise(.43,.085,870)}
  });
  s.l.tilt=0;s.l.moving=false;s.l.pose='raise';MUS.state('sad',.9);
  await zoomTo(RM?1:1.65,240,185,36,.48);
  await narr('Lúcios atravessou o portão em ruínas. Na mão esquerda, a cabeça de Kaiser Frigs, presa em gelo e ouro.');
  s.fx.index=3;s.fx.start=s.t;await ramp(22,u=>s.fx.opacity=u);await wait(60);
  await wait(23);await ramp(14,u=>s.fx.opacity=1-u);
  s.l.pose='slump';await wait(22);A.noise(.66,.095,860);
  s.fx.close=3;s.fx.cutAt=s.t;await ramp(18,u=>s.fx.strength=u);await wait(50);
  await narr('“O primeiro caiu, meu amor...”');await wait(55);MUS.unhush(1.8);
  await ramp(25,u=>s.fx.strength=1-u);s.fx.close=null;
  s.l.pose='crouch';await wait(26);s.l.lie=true;sfx.thud();shake(2,8,0,1);
  await wait(42);await zoomReset(52);
  await narr('Lúcios Goldweek cumprira sua palavra.');
  await narr('De Magnólia restava um cemitério de gelo e ouro.');
  await fadeTo(1,46);aeState().kaiser=1;saveCk('a3kaiser',{phase:2,complete:true});aeEnd2()
 }
 function update(s){
  s.t++;DUELO.tick(s);const {l,k}=s;
  if(VIEW.w<400){
   const dx=clamp(k.x-l.x,-70,70);
   s.focus=lerp(s.focus,l.x+dx*.5,.22)
  }else s.focus=240;
  camSnap(s,s.focus,135);
  if(G.cut||G.menu)return;
  if(s.result==='hold'){
   s.grip=clamp(s.grip+(inp.h('atk')?1:-2),0,100);
   if(s.grip>=100){ending(s);return}
   if(--s.limit%45===0){impact(l,gold,-1);sfx.clang()}
   if(!s.limit){l.hp=0;fall(s)}return
  }
  if(s.tipT)s.tipT--;if(s.heavy)s.heavy--;
  player(s);
  if(!l.hp){fall(s);return}
  if(!k.hp){advance(s);return}
  enemy(s);needles(s);
  if(!l.hp)fall(s)
 }
 function hazards(s){
  const {attack:b,k}=s;if(!b)return;
  const {id,target:o,age,wind,active,dx,dy,x,y}=b;
  const t=age-wind,u=Math.max(0,t/active),hot=t>=0;
  const c=hot?white:'#ffdf89';
  ctx.save();ctx.globalAlpha=hot?.94:.58+.17*sin(age*.25);
  if(['carga','joelho','chicote'].includes(id)){
   const r=id==='chicote'?136:b.r;
   if(!hot)line(x,y,x+r*dx,y+r*dy,'#921f3577',id==='chicote'?25:35);
   if(!hot)for(const d of [-1,1])for(let j=0;j<r;j+=15){
    const X=x+dx*j+dy*d*13,Y=y+dy*j-dx*d*13;
    line(X,Y,X+dx*9,Y+dy*9,c,1.5)
   }
   if(id==='chicote'&&hot){
    let X=x,Y=y-25;
    for(let i=1;i<=r;i++){
     const v=sin(i*.074-t*.61)*sin(PI*i/r)*(18-10*u),px=x+dx*i+dy*v,py=y-25+dy*i-dx*v;
     line(X,Y,px,py,'#953715',6);line(X,Y,px,py,gold,4);line(X,Y,px,py,white,1);
     X=px;Y=py
    }
    DUELO.stamp(6,X,Y,36)
   }
  }else if(id==='cruz'){
   for(const v of [-1,1]){
    line(o.x+v*13,0,o.x+v*13,270,c);line(0,o.y+v*12,480,o.y+v*12,c)
   }
   if(hot){
    line(o.x,0,o.x,270,'#ff9234',25);line(0,o.y,480,o.y,'#ff9234',24);
    for(let i=0;i<480;i+=31){
     DUELO.stamp(13,i,o.y-12,55,42,0,.96);
     if(i<300)DUELO.stamp(6,o.x,i,54,61,t*.25)
    }
    DUELO.stamp(6,o.x,o.y,116)
   }else DUELO.stamp(6,o.x,o.y,20+age*.56,28,age*.08)
  }else if(id==='onda'){
   const sign=x>o.x?-1:1,X=sign<0?480-480*u:480*u;
   if(!hot)for(let j=1;j<=3;j++){
    const px=s.l.x-sign*(30+13*j);
    line(px,o.y-7,px+8*sign,o.y,c,2);line(px,o.y+7,px+8*sign,o.y,c,2)
   }
   // Uma só crista ocupa a faixa de combate. A espuma acompanha a frente de dano.
   const front=X-sign*(hot?39:-5),rise=hot?1:age/wind;
   DUELO.stamp(9,front,249-98*rise,148,203*rise,0,1,sign<0);
   for(let i=0;i<35;i++){
    const y=113+i*4,x=X+sign*(5*sin(i*.41+age*.33)-7);
    const w=7+4*cos(age*.51+i);
    box(x-w,y,2*w,5,'#ffa22299');
    box(x+sign*w,y,3,4,white);
    if(i%6===0)DUELO.stamp(7,x,y,32,31,age*.05,.68)
   }
   glow(X,178,96,'#ff8c21',.48)
  }else if(id==='chuva'){
   for(let i=0;i<17;i++){
    const X=i*71%480,Y=hot?(t*11+i*53)%330-44:30+sin(i+age*.1)*13;
    DUELO.stamp(12,X,Y,17,50,.16,.94)
   }
   if(hot)DUELO.stamp(12,s.l.x,s.l.y-90+(t%15)*9,27,86);
  }else if(id==='nevoa'){
   for(let i=-2;i<=2;i++){
    const a=Math.atan2(dy,dx)+i*.24;
    line(x,y,x+cos(a)*92,y+sin(a)*92,red,2)
   }
  }else{
   const here=id==='armadura'||id==='chutes',X=here?k.x:o.x,Y=here?k.y:o.y;
   const r=id==='chutes'?49:id==='armadura'?24:36;
   STAGE.arc(X,Y,r,r*.8,'#9d193f',0,6.29,4);STAGE.arc(X,Y,r,r*.8,c,0,6.29,2);
   if(id==='brocas')for(let i=0;i<5;i++){
    const a=i*1.257+(hot?0:t*.009),L=hot?27+5*sin(t*.4):62-t;
    DUELO.stamp(8,X+cos(a)*L,Y+sin(a)*L*.8-12,64,26+sin(age+i)*4,a+PI)
   }
  }
  ctx.restore()
 }
 function draw(s){
  const {l,k,fx:f}=s;
  ctx.save();worldBegin();box(cam.x-10,cam.y-10,VIEW.w+20,VIEW.h+20,'#14152a');
  const bg=imgs[s.phase===2&&(s.fx.domain||!G.cut)?'dominios':'praca'];
  if(bg)ctx.drawImage(bg,0,0,480,270);
  else ctx.drawImage(C2ENV.a_magnolia,0,0);
  if(s.phase===1)box(0,0,480,270,'#871c2636');
  if(f.swipe&&s.t-f.swipe<16)DUELO.stamp(5,l.x,l.y-38,74,32,-.3,1-(s.t-f.swipe)/16,true);
  if(s.attack&&!k.freeze)hazards(s);
  if(f.shatter)DUELO.stamp(7,f.shatter.x,f.shatter.y-16,100,91,0,1-(s.t-f.shatter.at)/27);
  if(s.phase===2&&f.domain&&!RM){
   for(let i=0;i<54;i++){
    const x=(i*79+s.t*.12)%480,dy=(i*67+s.t*.45)%270;
    box(x,x<240?dy:270-dy,1,2,x<240?ice:gold)
   }
  }
  if(s.result==='won')for(let i=0;i<l.y-177;i+=4)box(240+sin(i)*2,177+i,4,2,'#5a112a');
  const {stamp,sweep}=DUELO;
  for(const a of l.y<k.y?[l,k]:[k,l]){
   if(a.hidden)continue;
   const x=a.x,y=a.y-a.z,c=a===l?ice:gold;
   glow(x,y-23,32,c,.35);
   DUELO.trail(s,a);DUELO.fighter(s,a);
   if(a===l){
    if(l.dash)stamp(1,x-(l.dx||0)*17,y-18,49,28,-.24,.57,l.dx>0);
    if(l.atk&&l.atk>=l.contact-5&&l.atk<=l.contact+2){
     const v=l.contact-l.atk;
     sweep(l,l.combo===1?1:0,l.combo===2?72:55,(l.combo===1?-1:1)*v*.21,1-Math.abs(v)*.15)
    }
    if(s.heavy)for(let i=0;i<3;i++)line(x-11,y-34+i*3,x-4,y-30+i*3,gold,2);
    if(l.guard){
     if(s.phase===2&&s.attack?.id==='chuva')stamp(14,x,y-25,92,67,0,.92);
     else stamp(0,x+(a.flip?-15:15),y-28,22,42,0,.85,a.flip)
    }
   }else{
    if(k.freeze||s.grip){
     const p=s.grip?s.grip/100:1;
     stamp(11,x,y-32*p,46,68*p,0,.47+.09*cos(s.t*.22));
     if(k.freeze&&!s.result&&!G.cut)box(x-15,y-61,30*k.freeze/120,2,ice)
    }
    if(spiked(s))stamp(7,x,y-27,64,68,s.t*.026,.92);
    if(s.attack&&!k.freeze){
     const b=s.attack,t=b.age-b.wind;
     if(t>=0&&['chutes','joelho','carga','calcanhar'].includes(b.id))
      sweep(k,b.id==='calcanhar'?5:4,69,((t%8)-3)*.21);
     if(t<0)glow(x+(a.flip?-11:11),y-30,19,gold,b.age/b.wind)
    }
   }
  }
  for(const b of s.shards){
   const x=b.x,y=b.y-22;
   line(x,y,x-7*b.vx,y-7*b.vy,'#ae421988',4);
   line(x,y,x-5*b.vx,y-5*b.vy,b.life>106?red:gold,2);
   box(x,y,2,2,white)
  }
  if(s.result==='hold'||s.grip===100&&!k.hidden){
   for(let i=0;i<Math.min(6,7-s.limit/50);i++){
    const a=-.75+i*.29;
    const px=l.x-32*cos(a),py=l.y-26-32*sin(a);
    stamp(8,px,py,65,7,a,.91);
    glow(px,py,12,gold,.48)
   }
   glow(l.x+15,l.y-36,30,ice,s.grip*.009)
  }
  if(s.result==='won'&&k.hidden){
   const x=l.x+(l.lie?-19:-5),y=l.y-(l.lie?6:l.pose==='raise'?60:l.pose==='crouch'?9:16);
   if(!l.lie)line(l.x-4,l.y-(l.pose==='raise'?48:23),x,y-4,'#222037',3);
   ctx.save();ctx.beginPath();ctx.ellipse(x,y,7,8,0,0,PI*2);ctx.clip();
   ctx.drawImage(FACES.frame('kaiser','angry','',16),round(x-8),round(y-8));ctx.restore();
   stamp(11,x,y,17,18,.2,.35)
  }
  drawPts();DUELO.hits(s);
  if(f.tide){
   for(let i=-1;i<=1;i++){
    stamp(10,156+47*f.tide,149+i*28,102*f.tide,76,0,.94);
    stamp(9,324-47*f.tide,147+i*29,104*f.tide,75,0,.97,true)
   }
  }
  if(f.steam){
   for(let i=0;i<10;i++)stamp(15,10+i*53,130+sin(i+s.t*.03)*27,224,245,0,f.steam*.84);
   ctx.globalAlpha=f.steam*.84;box(0,0,480,270,'#e7f4ff')
  }
  ctx.restore()
 }
 function overlay(s){
  const {fx:f,l,k}=s,w=VIEW.w,h=VIEW.h;
  if(f.opacity&&imgs.juramento){
   const i=f.index,z=4+(RM?0:Math.min(14,Math.floor((s.t-f.start)/8))),H=round(w*9/16);
   ctx.save();ctx.globalAlpha=f.opacity;box(0,0,w,h,'#0a0a16');
   ctx.drawImage(imgs.juramento,i%2*836+z,(i>>1)*471+z,836-2*z,470-2*z,0,round((h-H)/2),w,H);
   ctx.restore()
  }
  DUELO.cut(s);
  if(G.cut||G.menu)return;
  const width=Math.min(142,Math.floor(w/2)-13),margin=w>=390?round((w-width*2-26)/2):8;
  function bar(a,x,n,c){
   box(x-3,7,width+6,24,'#100e20ee');text(n,x,10,c);
   box(x,21,width,6,'#483544');box(x,21,width*a.hp/a.max,6,c);box(x,21,width*a.hp/a.max,1,white)
  }
  bar(l,margin,'LÚCIOS',ice);bar(k,w-width-margin,names[s.phase],gold);
  text(l.zero?Math.ceil(l.zero/60)+'S':'ZERO',margin+width,10,ice,1,'r');
  box(margin,31,width,3,'#142342');box(margin,31,width*(1-l.zero/346),3,ice);
  if(w>=390){
   for(const [x,id,c] of [[margin-34,'lucios',ice],[w-margin+6,'kaiser',gold]]){
    box(x-2,5,30,30,'#100e20');box(x-1,6,28,28,c);ctx.drawImage(FACES.frame(id,'n','',26),x,7)
   }
  }
  const b=s.attack;
  const msg=s.result==='hold'?(TOUCH?'SEGURE GOLPE · NÃO SOLTE':'SEGURE Z · NÃO SOLTE'):b&&!k.freeze?labels[b.id]:s.tipT?s.tip:'';
  if(msg){const mw=textW(msg,1);box(w/2-mw/2-4,39,mw+8,12,'#151021da');text(msg,w/2,41,white,1,'c')}
  if(s.phase===2&&s.attack?.id==='chuva'&&!k.freeze)text('GUARDA',w/2,55,ice,1,'c')
  if(s.result==='hold'){box(w/2-50,54,100,5,red);box(w/2-50,54,s.grip,5,ice)}
  if(k.x<cam.x||k.x>cam.x+w){const left=k.x<cam.x;text(left?'< KAISER':'KAISER >',left?6:w-6,k.y-cam.y-22,gold,1,left?'l':'r')}
 }
 return {startRound,update,draw,overlay}
})();
SCN.a3kaiser={
 ownBlack:true,
 enter(a){
  Object.assign(this,{phase:[0,1,2].includes(a.phase)?a.phase:0,mapW:480,mapH:270,ints:[],props:[],solids:[],actors:[]});
  G.fade=1;obj('');hint('');WP=null;
  if(a.complete){G.cut=true;this.combat=false;this.result='complete';aeEnd2();return}
  COROA.startRound(this,a.retry)
 },
 update(){if(this.result!=='complete')COROA.update(this)},
 draw(){if(this.result!=='complete')COROA.draw(this)}
};
