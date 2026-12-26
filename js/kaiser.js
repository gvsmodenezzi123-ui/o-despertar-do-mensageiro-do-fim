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
 const {sin,cos,round,hypot}=Math;
 function box(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(round(x),round(y),round(w),round(h))}
 function line(x,y,X,Y,c,w=1){
  ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(round(x),round(y));ctx.lineTo(round(X),round(Y));ctx.stroke()
 }
 function place(a,x,y){a.x=clamp(x,26,454);a.y=clamp(y,117,244)}
 function apart(a,b){return hypot(a.x-b.x,(a.y-b.y)*1.25)}
 function aim(a,b){
  const x=b.x-a.x,y=b.y-a.y,d=hypot(x,y)||1;
  a.flip=x<0;return [x/d,y/d]
 }
 function impact(a,c,dx,force=3){
  burst(a.x,a.y-17-a.z,14,[c,white,'#805985'],2,17,1);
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
 async function startRound(s,retry){
  reset(s);
  const p=s.phase;
  saveCk('a3kaiser',{phase:p,retry:true});
  MUS.unhush();MUS.state('combat',.45);
  if(!imgs.praca||!imgs.dominios||!imgs.juramento)await until(()=>imgs.praca&&imgs.dominios&&imgs.juramento||s.t>=180);
  await fadeTo(0,18);
  if(!retry){
   if(!p){
    await K('Vou mostrar por que eu assumi o trono e você nunca passou de um cão de guarda!');
    await L('Traço da Alma: Zero Absoluto.');
    await narr(TOUCH?'Controle Lúcios. Aproxime-se e use o botão superior (Zero) para congelar Kaiser por dois segundos. Ataque durante a pausa.':'Controle Lúcios. C congela Kaiser de perto por dois segundos. Z golpeia, X esquiva e Shift defende.');
   }else if(p===1){
    await K('Maldito... Acha que um truque de paralisia vai me derrubar?');
    await L('O trono não lhe deu poder, Kaiser. Ele só lhe deu um lugar mais alto pra cair.');
    await K('Você sempre foi técnico demais. Técnica é só uma tentativa de organizar o caos... e o caos é o meu elemento!','grin');
    await K('Traço da Alma: Sangue de Ouro.');
    sfx.clang();await insert(s,0,69);
    const {l,k}=s;
    k.pose='dash';sfx.dash();
    await ramp(12,u=>{k.x=306-111*u;if(!RM&&s.t%3===0)ghost(k)});
    l.pose='guard';k.pose='atk3';sfx.clang();shake(2,8);
    s.shards=[-1,0,1].map(i=>({x:k.x-5,y:k.y+i*4,vx:-2,vy:0,life:100}));
    await L('Zero Absoluto!','angry');k.freeze=120;sfx.glass();
    await ramp(120,u=>{
     k.freeze=120-round(120*u);
     if(u<=.34)for(const b of s.shards)b.x=190-48*u;
     if(k.freeze===80){impact(l,gold,-1);l.pose='hurt';s.shards=[];s.heavy=120}
    });
    k.pose='atk2';impact(l,gold,-1);await wait(12);k.pose='atk3';impact(l,gold,-1);
    await ramp(19,u=>{l.x=174-64*u;l.z=sin(u*Math.PI)*18});
    l.pose='slump';l.z=0;k.pose=null;sfx.rubble();
    await K('Você sabe bem como ele funciona, Lúcios!','grin');
    await L('As agulhas continuam se movendo mesmo quando ele para. E se eu bater nos espinhos, o ouro vai pesar no meu braço.','pain');
    await fadeTo(1,10);l.pose=null;l.x=174;k.x=306;s.heavy=0;await fadeTo(0,14)
   }else{
    await K('Dois segundos... É tudo o que você tem, Lúcios. Mas o meu sangue corre pra sempre.','grin');
    await L('É... Não vai dar mais pra continuar brincando...','pain');
    await K('Você tem razão.');
    MUS.hush(700,false);await wait(30);await narr('A uma só voz, os dois pronunciaram a mesma palavra.');
    await narr('— Ressonância.');
    await L('Toque do Dominador.');await K('Mar de Sangue!');
    sfx.glass();sfx.boom();shake(4,22);await insert(s,1,90);
    await narr('Quarenta metros em volta de cada um. De um lado, pessoas imóveis sob o gelo. Do outro, casas inteiras afundando em ouro.');
    MUS.unhush();await K('Vejo que os anos nas sombras não enferrujaram seus instintos, desertor!');
    await L('CALA A BOCA, SEU VERME!','angry');
    s.l.pose='atk2';s.k.pose='raise';sfx.swing();
    await ramp(39,u=>s.fx.tide=u);impact(s.k,white,1,5);sfx.boom();s.fx.tide=0;
    burst(240,150,42,[ice,gold,white],3.6,34,1);shake(5,20);flash(white,.4);
    await ramp(40,u=>s.fx.steam=.78*(1-u));s.l.pose=s.k.pose=null;
    await narr('Use o Zero Absoluto para estagnar as brocas próximas. Mantenha a guarda para erguer a cúpula contra a chuva.');
   }
  }
  G.cut=false;s.combat=true;pending.clear();
  tip(s,['ZERO ABSOLUTO DE PERTO','EVITE OS ESPINHOS','GUARDA CONTRA A CHUVA'][p],128)
 }
 function hurt(s,n,dir,pierce=false){
  const a=s.l;if(a.ifr||a.hp<=0)return;
  const guard=a.guard&&!pierce;
  if(guard){
   sfx.clang();s.k.slow=52;burst(a.x,a.y-20,9,[ice,'#fff'],1.3,10,1)
  }else{
   a.stun=12;a.atk=0;a.pose='hurt';impact(a,gold,dir);if(!s.k.freeze)G.hitstop=4;
   place(a,a.x+dir*14,a.y)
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
   s.attack=null;s.rest=72;a.zero=110;sfx.glass();tip(s,'ESTAGNAR');burst(a.x,a.y-10,23,[gold,ice],2.6,28,1);return
  }
  if(a.zero){tip(s,'RECARGA '+Math.ceil(a.zero/60)+' S',32);return}
  if(apart(a,k)>50||k.z>12){tip(s,'APROXIME-SE',38);return}
  a.zero=346;k.freeze=120;k.stored=0;a.pose='fist';sfx.glass();shake(2,8);
  A.tone(158,.53,'sine',.2,-115);burst(k.x,k.y-18,22,[ice,'#fff'],2,19,1);
  tip(s,s.attack?.id==='armadura'?'ESPINHOS ATIVOS':'ZERO ABSOLUTO',60)
 }
 function player(s){
  const a=s.l,k=s.k;
  for(const key of ['ifr','stun','cd','zero','chain'])if(a[key]>0)a[key]--;
  let x=Number(inp.h('right'))-Number(inp.h('left')),y=Number(inp.h('down'))-Number(inp.h('up'));
  if(stickV.on&&hypot(stickV.x,stickV.y)>.22){x=stickV.x;y=stickV.y}
  const d=hypot(x,y);a.guard=false;a.moving=false;
  if(a.stun)return;
  if(!a.dash&&!a.atk&&pending.has('dash')&&!a.cd){
   inp.eat('dash');a.dash=10;a.cd=37;a.ifr=14;a.atk=0;
   a.dx=d?x/d:(a.x<k.x?-1:1);a.dy=d?y/d:0;sfx.dash()
  }
  if(a.dash){
   a.dash--;a.pose='dash';place(a,a.x+a.dx*5.8,a.y+a.dy*5.8);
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
   if(apart(a,k)>24)place(a,a.x+dx*7,a.y+dy*7)
  }
  if(a.atk&&--a.atk===a.contact&&apart(a,k)<39&&k.z<17){
   const spikes=spiked(s);
   if(spikes){s.heavy=100;hurt(s,12,-Math.sign(dx),true);sfx.clang();return}
   const damage=a.combo===2?17:10;
   k.hp=Math.max(0,k.hp-damage);impact(k,ice,dx,2);
   if(k.freeze)k.stored+=damage;
   else{G.hitstop=3;place(k,k.x+dx*4,k.y+dy*4)}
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
  k.pose='guard';sfx.warn()
 }
 function enemy(s){
  const k=s.k,a=s.l;
  if(k.freeze){
   if(!--k.freeze){
    sfx.glass();
    if(k.stored){
     const dir=a.x<k.x?1:-1;
     k.launch=14;k.force=dir*Math.min(9,2+k.stored*.1);k.stored=0;
     s.attack=null;s.rest=36;k.pose='hurt';impact(k,ice,dir,4)
    }
   }
   return
  }
  if(k.launch){
   k.z=sin(--k.launch*Math.PI/14)*14;place(k,k.x+k.force,k.y);
   if(!k.launch){shake(2,9);sfx.rubble();k.z=0;k.pose=null}return
  }
  if(k.slow&&--k.slow%3===0)return;
  if(s.rest>0){s.rest--;return}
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
  const x=k.x,y=k.y;impact(k,ice,1,5);G.hitstop=5;
  await ramp(36,u=>{
   k.x=lerp(x,240,u);k.y=lerp(y,107,u);k.z=27*sin(u*Math.PI);
   if(scatter(u)){sfx.rubble();burst(k.x,k.y-k.z,19,['#b97861',white,'#885555'],3,25,1)}
  });
  function scatter(u){return [8,18,29].includes(round(u*36))}
  k.lie=true;l.pose='slump';shake(4,14);sfx.thud();
  await wait(34);
  if(s.phase<2){
   await fadeTo(1,20);s.phase++;await startRound(s,false);return
  }
  // Última defesa do rei. O contato exige ação contínua do jogador.
  await fadeTo(1,15);
  Object.assign(l,{x:222,y:177,pose:'guard',flip:false});
  Object.assign(k,{x:246,y:177,z:76,pose:'atk3',lie:false,flip:true});
  await fadeTo(0,15);
  await K('Você não pode congelar o que já está morto, Lúcios!');
  await ramp(16,u=>{k.z=76*(1-u);l.x=222+7*u});
  impact(l,gold,-1,4);l.pose='fist';k.pose='hurt';sfx.clang();
  await L('Eu já disse... O seu trono... acabou.','angry');
  await narr('Na Ressonância, o gelo dura enquanto houver contato. Segure o golpe até congelar Kaiser.');
  s.result='hold';s.limit=330;s.grip=0;G.cut=false;s.combat=true;pending.clear()
 }
 async function ending(s){
  G.cut=true;s.combat=false;s.result='won';s.k.freeze=1;MUS.hush(500,false);
  sfx.glass();await insert(s,2,74);
  sfx.boom();A.noise(1.8,.27,780);shake(6,32,0,1);
  await ramp(32,u=>s.fx.steam=u);s.k.hidden=true;s.l.pose='slump';s.l.x=240;
  await wait(64);await ramp(60,u=>s.fx.steam=1-u);
  s.l.face='d';s.l.pose=null;s.l.moving=true;
  await ramp(108,u=>{
   s.l.y=177+44*u;s.l.anim++;
   if(s.t%27===0){sfx.thud(.72);A.noise(.43,.085,870)}
  });
  s.l.moving=false;s.l.pose='raise';MUS.unhush();MUS.state('sad',.9);
  await narr('Lúcios atravessou o portão em ruínas. Na mão esquerda, a cabeça de Kaiser Frigs, presa em gelo e ouro.');
  s.fx.index=3;s.fx.start=s.t;await ramp(22,u=>s.fx.opacity=u);await wait(60);
  await narr('“O primeiro caiu, meu amor...”');await wait(32);
  await ramp(17,u=>s.fx.opacity=1-u);
  s.l.pose='crouch';await wait(18);s.l.lie=true;sfx.thud();shake(2,8,0,1);
  await narr('Lúcios Goldweek perdeu os sentidos sem soltar o que carregava. Cumprira sua palavra.');
  await narr('De Magnólia restava um cemitério de gelo e ouro.');
  await fadeTo(1,46);aeState().kaiser=1;saveCk('a3kaiser',{phase:2,complete:true});aeEnd2()
 }
 function update(s){
  s.t++;const {l,k}=s;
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
   line(x,y,x+r*dx,y+r*dy,'#921f35ae',id==='chicote'?25:35);
   for(const d of [-1,1])line(x+dy*d*13,y-dx*d*13,x+r*dx+dy*d*13,y+r*dy-dx*d*13,c);
   if(id==='chicote'&&hot)for(let i=0;i<r;i++){
    const v=8*sin(i*.11-t*.5);
    box(x+dx*i+v*dy,y-12+dy*i-v*dx,3,3,i%4?gold:white)
   }
  }else if(id==='cruz'){
   box(o.x-13,0,26,270,'#b62738c4');box(0,o.y-12,480,24,'#b62738c4');
   const w=hot?24:2;box(o.x-w/2,0,w,270,c);box(0,o.y-w/2,480,w,c)
  }else if(id==='onda'){
   const sign=x>o.x?-1:1,X=sign<0?480-480*u:480*u;
   if(!hot)for(let j=1;j<=3;j++){
    const px=s.l.x-sign*(30+13*j);
    line(px,o.y-7,px+8*sign,o.y,c,2);line(px,o.y+7,px+8*sign,o.y,c,2)
   }
   for(let i=0;i<24;i++){
    const h=i*12;
    const edge=X+sin(i+age*.16)*5;
    for(let j=0;j<7;j++)box(edge-sign*j*6-4,h-3,9,16,['#fff9c7','#ffd85a','#fb961e','#e27617','#da5315af','#be421589','#a9361144'][j]);
    box(edge+sign*9,h,3,4,white)
   }
  }else if(id==='chuva'){
   for(let i=0;i<45;i++){
    const X=i*71%480,Y=(age*(hot?9:1)+i*53)%280;
    line(X,Y,X-3,Y+10,c,2);box(X-3,Y+9,2,3,gold)
   }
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
    const a=i*1.257,L=hot?4:40+(-t);
    for(let j=1;j<=38;j++){
     const v=L+j,h=1+Math.floor(j/4);
     box(X+cos(a)*v-h/2,Y+sin(a)*v*.8-h/2,h,h,(age+j)%9<3?white:'#de8414')
    }
   }
  }
  ctx.restore()
 }
 function draw(s){
  const {l,k,fx:f}=s;
  ctx.save();worldBegin();box(cam.x-10,cam.y-10,VIEW.w+20,VIEW.h+20,'#14152a');
  const bg=imgs[s.phase===2?'dominios':'praca'];
  if(bg)ctx.drawImage(bg,0,0,480,270);
  else ctx.drawImage(C2ENV.a_magnolia,0,0);
  if(s.phase===1)box(0,0,480,270,'#871c2636');
  hazards(s);
  if(s.phase===2&&!RM){
   for(let i=0;i<54;i++){
    const x=(i*79+s.t*.12)%480,dy=(i*67+s.t*.45)%270;
    box(x,x<240?dy:270-dy,1,2,x<240?ice:gold)
   }
  }
  if(s.result==='won')for(let i=0;i<l.y-177;i+=4)box(240+sin(i)*2,177+i,4,2,'#5a112a');
  for(const a of l.y<k.y?[l,k]:[k,l]){
   if(a.hidden)continue;
   const x=a.x,y=a.y-a.z,c=a===l?ice:gold;
   glow(x,y-17,24+sin(s.t*.15)*3,c,.45);
   if(a===l&&l.atk&&l.atk>=l.contact-4&&l.atk<=l.contact+3){
    const dir=Math.atan2(k.y-y,k.x-x),sweep=(l.contact-l.atk)*.21;
    const angle=dir+(l.combo===1?-sweep:sweep);
    for(let i=0;i<6;i++)STAGE.arc(x,y-17,17+i,14+i,i===5?'#edffff':'#52dcff70',angle-.52,.98);
    glow(x+cos(dir)*19,y-17+sin(dir)*15,13,ice,.8)
   }
   drawActor(a);
   if(a===l&&s.heavy)for(let i=0;i<4;i++)box(x-7+i*2,y-18+i,2,4,gold);
   if(a===l&&l.guard){
    const dome=s.phase===2&&s.attack?.id==='chuva';
    STAGE.arc(x,y-16,dome?28:16,dome?30:19,ice,0,6.29,2)
   }
   if(a===k&&(k.freeze||s.grip)){
    const im=frameOf(k);ctx.globalAlpha=.57;ctx.drawImage(silhouette(im,ice),round(x-im.width/2),round(y-FY));ctx.globalAlpha=1;
    if(k.freeze&&!s.result)box(x-15,y-44,30*k.freeze/120,2,ice)
   }
   if(a===k&&spiked(s)){
    for(let j=0;j<16;j++)line(x+cos(j)*8,y-18+sin(j)*10,x+cos(j)*21,y-18+sin(j)*24,gold,3)
   }
  }
  for(const b of s.shards)line(b.x,b.y-14,b.x-4*b.vx,b.y-14-4*b.vy,b.life>106?red:gold,3);
  if(s.result==='hold'||s.grip===100&&f.index!==3&&!s.k.hidden)for(let i=0;i<7-s.limit/50;i++)line(l.x-60,l.y-42+i*10,l.x,l.y-24+i*3,gold,3);
  if(s.result==='won'){
   const x=l.x+12,y=l.y-(l.pose==='raise'?33:10);
   line(l.x+6,l.y-17,x,y-5,'#222037',3);
   for(let i=-5;i<=5;i++){const w=round(Math.sqrt(32-i*i));box(x-w,y+i,w*2,1,i<0?'#87312b':'#8dbbd2')}
   box(x-5,y-4,10,1,gold);box(x-1,y-6,2,2,gold)
  }
  drawPts();
  if(f.tide){
   for(let i=0;i<76;i++){
    const y=98+i*2,w=round(f.tide*(50+sin(i*.4)*11+9*cos(i*.28)));
    box(184,y,w,2,i%5?'#7ecde9':'#dffbff');
    box(296-w,y,w,2,i%6?'#fb9414':'#ffda50');
    box(184+w,y,6,2,'#e7feff');box(290-w,y,6,2,'#fff798')
   }
  }
  if(f.steam){ctx.globalAlpha=f.steam;box(0,0,480,270,'#f1faff')}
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
  const msg=s.result==='hold'?(TOUCH?'SEGURE GOLPE':'SEGURE Z'):b&&!k.freeze?labels[b.id]:s.tipT?s.tip:'';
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
