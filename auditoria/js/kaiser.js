// Os dois lutadores são locais. P e o inventário continuam pertencendo a Hakkai.
const COROA=(()=>{
 const ice='#8decff',gold='#ffc553',white='#fff4ce',red='#c32145';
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
 function reset(s){
  const max=[265,440][s.phase];
  s.l=mk('lucios',174,176,{face:'s',power:!!s.phase,hp:165,max:165,ifr:0,stun:0,atk:0,combo:0,dash:0,cd:0,zero:0,guard:false});
  s.k=mk('kaiser',306,176,{face:'s',flip:true,hp:max,max,freeze:0,stored:0,slow:0});
  s.shards=[];s.turn=0;s.attack=null;s.rest=30;s.tip='';s.tipT=0;s.waves=[];s.rain=[];s.t=0;
  s.fx={opacity:0};s.focus=240;s.result='';s.combat=false;G.cut=true;G.hud=false;
  camSnap(s,240,135)
 }
 function tip(s,msg,n=80){s.tip=msg;s.tipT=n}
 async function insert(s,index,t){
  s.fx.index=index;s.fx.start=s.t;
  await ramp(8,u=>s.fx.opacity=u);await wait(t);
  await ramp(10,u=>s.fx.opacity=1-u)
 }
 function ground(s,a){
  s.fx.dust={x:a.x,y:a.y,at:s.t};sfx.rubble();shake(3,12,0,1)
 }
 const {act,stamp,sweep}=DUELO;
 const names=['KAISER FRIGS','MAR DE SANGUE'];
 const moves={ // preparação, ação, recuperação, dano
  carga:[34,13,34,22],chutes:[28,26,35,15],nevoa:[32,11,35,16],
  chuva:[29,16,18,19],calcanhar:[34,9,33,31],brocas:[26,14,20,22]
 };
 async function startRound(s){
  reset(s);saveCk('a3kaiser',{phase:s.phase,retry:true});
  MUS.unhush();MUS.state('combat',.45);
  await until(()=>imgs.praca&&imgs.dominios&&imgs.juramento&&DUELO.ready()||s.t>=180);
  await fadeTo(0,18);
  fight(s)
 }
 function fight(s){
  G.cut=false;s.combat=true;s.result='';pending.clear();
  tip(s,s.phase?(TOUCH?'GELO À DISTÂNCIA · ESQUIVA CORTANTE':'C  ONDA DE GELO    X  ESQUIVA CORTANTE'):(TOUCH?'ZERO ABSOLUTO DE PERTO':'C  ZERO ABSOLUTO DE PERTO'),170)
 }
 function transform(s){
  const {l,k}=s;
  G.cut=true;s.combat=false;s.result='change';s.attack=null;s.shards=[];s.rain=[];s.waves=[];
  const x=l.x,y=l.y,X=k.x,Y=k.y,d=x>X?-1:1;
  l.atk=l.dash=l.z=k.freeze=k.z=0;l.moving=k.moving=false;
  l.pose='slump';k.pose='hurt';MUS.hush(650);sfx.heart();
  return ramp(64,u=>{
   const v=1-(1-Math.min(1,2*u))**3;
   l.x=lerp(x,240-d*66,v);k.x=lerp(X,240+d*66,v);
   l.y=lerp(y,176,v);k.y=lerp(Y,176,v);k.z=15*sin(v*PI);
   l.flip=d<0;k.flip=!l.flip;
   s.fx.change=u;
   if(u===.5){sfx.glass();sfx.boom();shake(3,12);s.phase=1;l.power=true}
   if(u>.25){act(l,'rise',16*(u-.25));act(k,'rise',16*(u-.25))}
  }).then(()=>{
   reset(s);s.l.x=240-d*66;s.k.x=240+d*66;s.l.flip=d<0;s.k.flip=d>0;
   saveCk('a3kaiser',{phase:1,retry:true});MUS.unhush();fight(s)
  })
 }
 function hurt(s,n,dir,pierce=false){
  const a=s.l;
  if(a.ifr||a.hp<=0){
   if(a.dash&&!a.counter){
    a.counter=31;A.noise(.21,.18,2700);sfx.clang()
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
 function strike(s,n,heavy=false){
  const {l,k}=s,dir=k.x<l.x?-1:1;
  k.hp=Math.max(0,k.hp-n);impact(k,ice,dir,heavy?4:2);
  if(k.freeze){k.stored+=n;return}
  G.hitstop=heavy?5:3;
  if(!s.attack&&!k.launch&&!k.evade){
   k.pose='hurt';k.flinch=6;
   if(heavy){k.launch=14;k.force=dir*3.1}
   else place(k,k.x+dir*4,k.y)
  }
 }
 function freeze(s){
  const k=s.k;
  k.freeze=120;k.stored=0;k.moving=false;sfx.glass();shake(2,8);
  A.tone(158,.53,'sine',.2,-115);burst(k.x,k.y-18,12,[ice,'#fff'],2,19,1)
 }
 function wave(s,dx,dy,cold){
  const l=s.l;
  s.waves.push({x:l.x,y:l.y,dx,dy,cold,age:0});sfx.swing()
 }
 function iceStep(s){
  for(const w of s.waves){
   w.x+=w.dx*6;w.y+=w.dy*6;w.age++;
   if(w.cold)for(const b of s.shards)if(b.life&&apart(w,b)<20){
    b.life=0;burst(b.x,b.y-16,5,[ice,gold],1.1,11,1)
   }
   if(s.k.z<17&&!s.k.evade&&apart(w,s.k)<22){
    if(w.cold)freeze(s);
    strike(s,w.cold?18:12);w.age=99
   }
  }
  s.waves=s.waves.filter(w=>w.age<(w.cold?48:23))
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
  const [dx,dy]=aim(a,k);
  if(!a.dash&&(!a.atk||a.atk<6)&&pending.has('dash')&&!a.cd){
   inp.eat('dash');a.dash=12;a.cd=43;a.ifr=14;a.atk=0;a.cut=false;
   a.dx=d?x/d:dx;a.dy=d?y/d:dy;sfx.dash()
  }
  if(a.dash){
   const t=12-a.dash--,v=3+5*sin(PI*t/12);
   a.flip=a.dx<0;act(a,'skate',t);
   place(a,a.x+a.dx*v,a.y+a.dy*v);
   if(a.power&&!a.cut&&apart(a,k)<22&&k.z<15){a.cut=true;strike(s,14)}
   if(!RM&&a.dash%4===2)ghost(a);return
  }
  a.guard=inp.h('guard')&&!a.atk;
  if(!a.atk&&pending.has('pulse')){
   inp.eat('pulse');
   if(!a.zero&&(a.power||(apart(a,k)<46&&k.z<13&&!k.evade))){
    a.zero=346;a.skill=true;a.atk=a.duration=15;a.guard=false;
    if(a.power)wave(s,dx,dy,true);else freeze(s)
   }else if(!a.zero)tip(s,'APROXIME-SE',35)
  }
  if(!a.atk&&!a.guard&&pending.has('atk')){
   inp.eat('atk');a.combo=a.chain?(a.combo+1)%3:0;a.chain=42;a.skill=false;
   a.atk=a.duration=[14,17,22][a.combo];a.contact=[4,6,8][a.combo]
  }
  if(a.atk){
   const t=a.duration-a.atk,c=a.skill?4:a.contact;
   const beat=t<=c?8*(t/c)**2:8+4*(t-c)/(a.duration-c);
   act(a,a.skill?'palm':['jab','upper','kick'][a.combo],beat);
   if(!a.skill){
    if(t<=c&&apart(a,k)>22)place(a,a.x+dx*2.2,a.y+dy*2.2);
    if(t===c-2)sfx.swing();
    if(t===c){
     if(apart(a,k)<36&&k.z<17){
      strike(s,a.counter?25:[10,12,19][a.combo],a.combo===2);a.counter=0
     }else if(a.power&&a.combo===2)wave(s,dx,dy,false)
    }
   }
   a.atk--
  }else{
   if(a.guard)a.pose='guard';
   else if(!d)act(a,'ready',4+4*sin(s.t*.13));
   else a.pose=null
  }
  if(d){
   const v=(a.atk?.48:a.guard?.84:a.power?2.36:2.07)/d;
   place(a,a.x+x*v,a.y+y*v);a.moving=true;a.anim+=x*dx+y*dy<0?-2:2
  }
  if(apart(a,k)<18&&!k.z)place(a,a.x-dx*3,a.y-dy*3)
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
   const u=1-(--k.evade)/22;act(k,'skate',12*u);
   k.flip=k.fromX>240;
   place(k,lerp(k.fromX,240,u),lerp(k.fromY,k.toY,u));k.z=round(45*sin(PI*u));
   if(!k.evade){sfx.thud();aim(k,a);s.rest=19;k.pose=null}
   return
  }
  if(k.slow&&--k.slow%3===0)return;
  if(k.flinch){if(!--k.flinch)k.pose=null;return}
  const range=apart(a,k);
  if(s.rest>0){
   s.rest--;aim(k,a);k.moving=false;
   if(s.rest<16&&range<62){
    k.pose=null;k.moving=true;k.anim-=2;
    place(k,k.x+(k.flip?.85:-.85),k.y+(k.y>180?-1:1))
   }else act(k,'ready',4+4*sin(s.t*.14));
   return
  }
  if(!s.attack){
   const [dx,dy]=aim(k,a),j=s.turn%4;
   const id=s.phase?['brocas','chuva',range<48?'chutes':'carga','calcanhar'][j]:
    ['carga',range<55?'chutes':'nevoa','nevoa',range<55?'chutes':'carga'][j];
   if(range>(id==='chutes'?41:158)){
    k.pose=null;k.moving=true;k.anim+=2;place(k,k.x+dx*2.35,k.y+dy*2.35);return
   }
   const [wind,active,recovery,damage]=moves[id];
   s.turn++;k.moving=false;sfx.warn();
   s.attack={id,wind:wind-(s.phase?4:0),active,damage,recovery:s.phase?recovery-6:recovery,
    age:0,x:k.x,y:k.y,dx,dy,r:Math.min(179,range+21),target:{x:a.x,y:a.y}}
  }
  const b=s.attack,{id,wind,active,target,damage}=b,t=++b.age-wind;
  const pose={carga:'jab',chutes:'kick',nevoa:'palm',chuva:'rise',calcanhar:'dive',brocas:'palm'}[id];
  if(t<0){
   act(k,pose,5*b.age/wind);
   if(id==='calcanhar'&&t>=-21){
    const u=(21+t)/21;
    k.z=62*sin(u*PI/2);k.x=lerp(b.x,target.x,u);k.y=lerp(b.y,target.y,u)
   }
   return
  }
  if(!t){
   sfx.swing();
   if(id==='nevoa'||id==='brocas'){
    const drill=id==='brocas',v=drill?3.6:2.8;
    for(let i=-1;i<=1;i++){
     const angle=Math.atan2(b.dy,b.dx)+i*(drill?.43:.29);
     s.shards.push({x:k.x,y:k.y,vx:cos(angle)*v,vy:sin(angle)*v,life:90,drill})
    }
   }
   if(id==='chuva'){
    sfx.clang();
    for(let i=0;i<3;i++)s.rain.push({age:-i*16})
   }
  }
  const u=t/active,p=id==='chutes'?t%13/13:u;
  act(k,id==='chutes'&&t<13?'upper':pose,p<.34?5+9*p:8+(p-.34)*6);
  let touch=false;
  if(id==='carga'){
   const v=1-(1-u)**2;
   place(k,b.x+b.dx*b.r*v,b.y+b.dy*b.r*v);touch=apart(a,k)<24;
   if(!RM&&t%4===1)ghost(k)
  }else if(id==='chutes'){
   if(t===13)sfx.swing();
   touch=t%13===4&&apart(a,k)<38
  }else if(id==='calcanhar'){
   k.z=62*(1-u*u);touch=t===active&&apart(a,target)<35;
   if(t===active)ground(s,k)
  }
  if(touch)hurt(s,damage,Math.sign(a.x-k.x)||1);
  if(t>=active){k.z=0;k.pose=null;s.attack=null;s.rest=b.recovery}
 }
 // O ouro que já saiu do corpo de Kaiser continua em movimento no Zero Absoluto.
 function goldStep(s){
  for(const b of s.shards){
   if(b.life<=0)continue;
   b.life--;b.x+=b.vx;b.y+=b.vy;
   if(apart(s.l,b)<(b.drill?14:10)){b.life=0;hurt(s,b.drill?22:16,Math.sign(b.vx),!b.drill)}
  }
  s.shards=s.shards.filter(b=>b.life>0);
  for(const r of s.rain){
   if(++r.age===1){r.x=s.l.x;r.y=s.l.y}
   if(r.age===29){
    sfx.thud();burst(r.x,r.y,6,[gold,white],1.6,10,1);
    if(apart(s.l,r)<26)hurt(s,19,s.l.x<r.x?-1:1)
   }
  }
  s.rain=s.rain.filter(r=>r.age<35)
 }
 function fall(s){
  s.combat=false;s.result='loss';G.cut=true;G.stats.deaths++;s.l.lie=true;sfx.thud();
  wait(39).then(()=>openMenu({title:'LÚCIOS CAIU',sub:names[s.phase],items:[
   {t:'TENTAR DE NOVO',fn:()=>go('a3kaiser',{retry:true,phase:s.phase})},
   {t:'TÍTULO',fn:()=>go('title')}]}))
 }
 async function ending(s){
  G.cut=true;s.combat=false;s.result='won';s.k.freeze=1;MUS.hush(500,false);
  sfx.glass();await insert(s,2,74);
  sfx.boom();A.noise(1.8,.27,780);shake(6,32,0,1);
  await ramp(32,u=>s.fx.steam=u);s.k.hidden=true;s.l.pose='slump';s.l.x=240;s.l.y=177;s.l.power=false;s.l.flip=false;await zoomReset(10);
  await wait(64);await ramp(60,u=>s.fx.steam=1-u);
  s.l.face='d';s.l.pose=null;s.l.moving=true;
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
  await fadeTo(1,46);aeState().kaiser=1;saveCk('a3kaiser',{phase:1,complete:true});aeEnd2()
 }
 function update(s){
  const {l,k}=s;s.t++;
  s.focus=lerp(s.focus,l.x+clamp(k.x-l.x,-70,70)*.5,.21);
  camSnap(s,VIEW.w<400?s.focus:240,135);
  if(G.cut||G.menu)return;
  if(s.tipT)s.tipT--;
  player(s);iceStep(s);
  if(!k.hp){
   if(!s.phase)return transform(s);
   s.attack=null;s.rain=[];s.shards=[];s.waves=[];
   l.atk=l.z=l.dash=k.z=0;l.pose='guard';k.pose='hurt';l.moving=k.moving=false;
   return ending(s)
  }
  enemy(s);goldStep(s);
  if(!l.hp)fall(s)
 }
 function mark(p,r,u){
  STAGE.arc(p.x,p.y,r,r*.8,'#5a192dcc',0,PI*2,3);
  STAGE.arc(p.x,p.y,r,r*.8,gold,-PI/2,PI*(2*u-.5),2)
 }
 function draw(s){
  const {l,k,fx:f,attack:b}=s;
  ctx.save();worldBegin();box(cam.x-10,cam.y-10,VIEW.w+20,VIEW.h+20,'#14152a');
  const bg=imgs[s.phase?'dominios':'praca'];
  if(bg)ctx.drawImage(bg,0,0,480,270);
  else ctx.drawImage(C2ENV.a_magnolia,0,0);
  if(b&&!k.freeze){
   const u=Math.min(1,b.age/b.wind);
   if(b.id==='calcanhar')mark(b.target,35,u);
   else if(u<1){
    if(b.id==='carga'){
     const x=b.x+b.dx*b.r,y=b.y+b.dy*b.r;
     line(b.x,b.y,x,y,'#6e222ca8',3);
     line(b.x,b.y,lerp(b.x,x,u),lerp(b.y,y,u),gold)
    }
    if(b.id==='chutes')mark(k,38,u);
    glow(k.x+(k.flip?-8:8),k.y-18,8+u*9,gold,.25+.65*u)
   }
  }
  for(const r of s.rain)if(r.age>0&&r.age<=29){
   mark(r,26,r.age/29);
   if(r.age>12)stamp(12,r.x,r.y-12-(29-r.age)*6,15,36)
  }
  if(s.result==='won')for(let i=0;i<l.y-177;i+=4)box(240+sin(i)*2,177+i,4,2,'#5a112a');
  for(const a of l.y<k.y?[l,k]:[k,l]){
   if(a.hidden)continue;
   DUELO.fighter(s,a);
   if(a===k&&k.freeze){
    stamp(11,k.x,k.y-k.z-16,28,37,0,.37);
    box(k.x-11,k.y-k.z-43,22*k.freeze/120,2,ice)
   }
   if(!a.freeze&&a.beat>=6&&a.beat<=10&&['lk_upper','lk_kick','lk_jab','lk_dive','lk_palm'].includes(a.pose)){
    const t=a.beat-6;
    sweep(a,(a===k?4:0)+Number(a.pose==='lk_upper'),23+t*5,(t-2)*.44,.82-t*.13)
   }
  }
  for(const w of s.waves){
   const h=(w.cold?42:24)+sin(w.age*.55)*4;
   stamp(10,w.x,w.y-h/2,h*1.24,h,Math.atan2(w.dy,Math.abs(w.dx)),.94,w.dx<0)
  }
  for(const q of s.shards){
   if(q.drill)stamp(8,q.x,q.y-17,31,12+3*sin(q.life*.8),Math.atan2(q.vy,q.vx));
   else{
    line(q.x,q.y-17,q.x-5*q.vx,q.y-17-5*q.vy,red,3);
    line(q.x,q.y-17,q.x-4*q.vx,q.y-17-4*q.vy,gold)
   }
  }
  if(f.change){
   const u=f.change;
   for(const a of [l,k])stamp(a===l?3:7,a.x,a.y-18,100*u,110*u,0,sin(PI*u));
  }
  if(s.result==='won'&&k.hidden){
   const x=l.x+(l.lie?-19:-5),y=l.y-(l.lie?6:l.pose==='raise'?43:l.pose==='crouch'?9:16);
   if(!l.lie)line(l.x-4,l.y-(l.pose==='raise'?27:18),x,y-4,'#222037',3);
   ctx.save();ctx.beginPath();ctx.ellipse(x,y,7,8,0,0,PI*2);ctx.clip();
   ctx.drawImage(FACES.frame('kaiser','angry','',16),round(x-8),round(y-8));ctx.restore();
   stamp(11,x,y,17,18,.2,.35)
  }
  drawPts();DUELO.hits(s);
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
  if(f.change){
   box(w/2-65,39,130,43,'#100e20df');
   text('RESSONÂNCIA',w/2,44,white,1,'c');text('Toque do Dominador',w/2,58,ice,1,'c');text('Mar de Sangue',w/2,70,gold,1,'c')
  }
  if(G.cut||G.menu)return;
  const width=Math.min(142,Math.floor(w/2)-13),margin=w>=390?round((w-width*2-26)/2):8;
  function bar(a,x,n,c){
   box(x-3,7,width+6,24,'#100e20ee');text(n,x,10,c);
   box(x,21,width,6,'#483544');box(x,21,width*a.hp/a.max,6,c);box(x,21,width*a.hp/a.max,1,white)
  }
  bar(l,margin,'LÚCIOS',ice);bar(k,w-width-margin,names[s.phase],gold);
  text(l.zero?Math.ceil(l.zero/60)+'S':l.power?'GELO':'ZERO',margin+width,10,ice,1,'r');
  box(margin,31,width,3,'#142342');box(margin,31,width*(1-l.zero/346),3,ice);
  if(w>=390){
   for(const [x,id,c] of [[margin-34,'lucios',ice],[w-margin+6,'kaiser',gold]]){
    box(x-2,5,30,30,'#100e20');box(x-1,6,28,28,c);ctx.drawImage(FACES.frame(id,'n','',26),x,7)
   }
  }
  const msg=s.tipT?s.tip:'';if(msg){const mw=textW(msg,1);box(w/2-mw/2-4,39,mw+8,12,'#151021da');text(msg,w/2,41,white,1,'c')}
  if(k.x<cam.x||k.x>cam.x+w){const left=k.x<cam.x;text(left?'< KAISER':'KAISER >',left?6:w-6,k.y-cam.y-22,gold,1,left?'l':'r')}
 }
 return {startRound,update,draw,overlay}
})();
SCN.a3kaiser={
 ownBlack:true,
 enter(a){
  Object.assign(this,{phase:[1,2].includes(a.phase)?1:0,mapW:480,mapH:270,ints:[],props:[],solids:[],actors:[]});
  G.fade=1;obj('');hint('');WP=null;
  if(a.complete){G.cut=true;this.combat=false;this.result='complete';aeEnd2();return}
  COROA.startRound(this,a.retry)
 },
 update(){if(this.result!=='complete')COROA.update(this)},
 draw(){if(this.result!=='complete')COROA.draw(this)}
};
