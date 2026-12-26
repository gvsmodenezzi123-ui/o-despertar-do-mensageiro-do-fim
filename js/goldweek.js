// Magnólia antes do incêndio. O elenco desta lembrança é independente do grupo.
SCN.a3goldweek={
 ownBlack:true,
 enter(){
  const l=mk('lucios',240,306,{face:'u'}),k=mk('kaiser',240,150,{face:'d'});
  const guards=[-1,1].map(d=>mk('guardaD',240+78*d,201,{face:'s',flip:d>0}));
  Object.assign(this,{l,k,guards,actors:[k,l,...guards],props:[],ints:[],solids:[],
   mapW:C3LAY.throne.W,mapH:C3LAY.throne.H,combat:false,t:0,shot:'muralha',
   fx:{ice:0,spears:0,opacity:0},focus:{x:240,y:200}});
  G.cut=true;G.hud=false;G.fade=1;obj('');hint('');WP=null;camSnap(this,240,200);
  MUS.unhush();MUS.state('magnolia',.7);this.play()
 },
 update(){
  this.t++;if(this.fx.roof)DUELO.tick(this);
  camSnap(this,this.focus.x,this.focus.y);
  if(this.fx.roof&&this.shot==='telhados')this.k.z=60+Math.sin(this.t*.062)*(RM?1:4)
 },
 draw(){GOLDWEEK.draw(this)},
 async play(){
  const sc=this,{l,k,guards,fx:f}=sc;
  const L=(line,e='cold')=>say('lucios','— '+line,e),K=(line,e='n')=>say('kaiser','— '+line,e);
  const shot=id=>{sc.shot=id;f.since=sc.t};
  function ramp(n,fn){let i=0;return wait(n,()=>fn(++i/n))}
  const plate=async(id,n=10)=>{f.frame=id;f.start=sc.t;await ramp(n,u=>f.opacity=u)};
  const clear=()=>ramp(10,u=>f.opacity=1-u);
  function moveTo(a,x,y,z,n,arc=0){
   const X=a.x,Y=a.y,Z=a.z;
   return ramp(n,u=>{
    a.x=lerp(X,x,u);a.y=lerp(Y,y,u);a.z=lerp(Z,z,u)+arc*4*u*(1-u);a.anim+=2
   })
  }
  function hit(x,y,dir,c){
   G.hitstop=5;shake(5,16,dir,.3);flash(c,.28);
   A.noise(.075,.32,3700);A.tone(140,.36,'sine',.39,-108);
   A.noise(.54,.26,510,.05);burst(x,y,26,[c,'#fffcec','#9feaff'],3,23,1)
  }
  // O atalho da prévia pode abrir antes da decodificação dos cenários.
  await until(()=>GOLDWEEK.loaded()||sc.t>=180);
  for(const [id,x,y] of [['thronechair',205,58],['brazier',128,150],['brazier',336,150],['tbanner',60,118],['tbanner',396,118]])
   if(C2ENV['a_'+id])sc.props.push(propObj(C2ENV['a_'+id],x,y,{noFade:true,noSolid:true,base:id==='thronechair'?140:undefined}));
  f.frame=0;f.opacity=1;f.start=0;A.noise(1.5,.09,560);
  await fadeTo(0,34);
  await narr('Magnólia, horas antes. Do alto da muralha, Lúcios viu o grupo partir para Askaddin.');
  await narr('Quando o cabelo branco de Hakkai sumiu entre as dunas, ele apagou o cigarro.');
  await fadeTo(1,21);f.opacity=0;shot('audiencia');MUS.state('tension',1);sfx.door();
  l.moving=true;
  await Promise.all([fadeTo(0,22),moveTo(l,240,235,0,60),ramp(60,u=>{
   sc.focus.y=222-46*u;if(sc.t%18===0)sfx.thud(.72)
  })]);l.moving=false;
  await L('Partiram. Exatamente como você queria.');
  k.pose='raise';await K('Ora! Que a Entidade os proteja no caminho.');k.pose=null;
  await zoomTo(2,240,131,22,.45);await wait(16);
  await narr('Um tremor no canto do olho. Lúcios conhecia aquele olhar. Kaiser esperava alguma coisa.');
  await zoomReset(14);l.moving=true;await moveTo(l,240,218,0,16);l.moving=false;
  await L('Só eles, Majestade?');await K('Como?');
  await L('Malik é um dos seres mais poderosos de Aetheria. E você mandou crianças. Quem você acha que elas são pra enfrentar aquele monstro?');
  await K('Confie neles, meu caro Lúcios! São guerreiros de elite. Escolhi cada um pela coragem e pela eficácia.','grin');
  await L('Então por que eu fiquei? Sou o mais forte deste reino. Se você quisesse vencer, eu estaria à frente deles.');
  await K('Gosto do seu orgulho! Mas os jovens precisam florescer. Não queremos um portador de Relíquia cambaleando por aí a vida inteira, queremos?','grin');
  await zoomTo(1.5,240,167,18,.4);
  await L('Realmente. Não queremos que o portador fique forte o bastante pra estragar os planos do rei... não é, Kaiser?');
  await wait(27);await K('O que está insinuando?','angry');
  await L('Não se faça de imbecil!','angry');
  shot('lancas');sfx.swing();
  await Promise.all([moveTo(guards[0],201,208,0,10),moveTo(guards[1],279,208,0,10),ramp(10,u=>f.spears=u)]);
  sfx.clang();shake(2,7);await say('guardaD','— Como ousa?!','angry');
  k.pose='raise';await K('Parem! Está tudo bem.','angry');
  await ramp(16,u=>f.spears=1-u);k.pose=null;
  await L('Era pro Malik estar morto! Eu estive naquela guerra. Eu vi como aquilo terminou!','angry');
  await K('Você está equivocado, Lúcios. Memórias de guerra são turvas...');
  await L('Ora, seu reizinho de bosta! Nós dois sabemos que Ressonância o Malik executa!','angry');
  l.pose='atk2';await wait(5);f.broken=true;sfx.snap();hit(240,187,0,'#dc9962');await wait(20);l.pose=null;
  await K('Lúcios...','angry');
  await L('As correntes dele roubam a Tensão Vital de quem elas atingem.','angry');
  shot('cicatriz');A.noise(.22,.14,1900);await plate(1);await wait(32);
  await narr('“FOI ELE QUEM FEZ ISSO COMIGO!”');await clear();
  await L('Vocês estão juntos desde o início, não estão, Kaiser Frigs?!','angry');
  shot('pacto');MUS.hush(500,false);k.pose='slump';await zoomTo(2,240,130,21,.61);await wait(52);
  k.pose=null;k.shiver=true;await K('Ha... Hahahaha!','grin');k.shiver=false;
  await K('De todas as pessoas pra quem ensaiei um discurso de despedida, você não foi uma delas, Lúcios Goldweek.','grin');
  MUS.unhush();MUS.state('malik',1);
  await K('Meu irmão estava fraco depois da guerra. Tive de forjar a morte dele. Malik precisava se recuperar longe dos seus olhos.');
  await K('Você era o único à nossa altura.','grin');await zoomReset(19);
  await L('Seu... monstro...','pain');
  k.moving=true;await moveTo(k,240,171,0,23);k.moving=false;
  await K('Mas você facilitou tudo! Foi embora. Qual era o plano mesmo? “Matar todos os soberanos”?','grin');
  await K('Você desapareceu e deixou o caminho livre pro meu irmão voltar.','grin');
  await L('Filho da puta...','angry');
  await K('Malik só precisa esmagar as vítimas antes de sugar a energia delas. Fizemos um acordo.');
  await K('Todo ano eu mandava uma encomenda. Em troca, ele garantia que ninguém tomasse o meu trono. Nem mesmo você.','grin');
  await K('E veja a ironia! Você me trouxe dois idiotas metidos a heróis e um portador de Relíquia pronto pra colheita.','grin');
  await zoomTo(1.65,240,176,24,.52);
  await K('Seus pupilos estão indo pro matadouro, Lúcios. Eles já pertencem ao meu irmão.','grin');
  shot('geada');MUS.hush(900,false);sfx.heart();await wait(44);
  await L('É... Aquela vez que você me disse aquilo...');
  A.noise(1.5,.18,3100);A.tone(158,.86,'sine',.24,-120);
  await ramp(76,u=>{f.ice=u;if(sc.t%21===0)sfx.snap()});
  await L('“Pessoas podres merecem a morte, assim como pensamentos podres merecem desaparecer.”');
  l.moving=true;await moveTo(l,225,202,0,22);l.moving=false;sfx.glass();
  await L('Lembra disso, Kaiser?');await wait(18);await L('Você estava certo.');
  shot('parede');l.pose='dash';sfx.dash();await moveTo(l,232,183,0,4);
  k.pose='hurt';l.pose='fist';f.grip=true;
  await Promise.all([moveTo(k,241,126,10,7),moveTo(l,234,138,0,7),zoomReset(7)]);
  hit(240,102,1,'#b1efff');sfx.glass();f.cracks=true;
  await Promise.all(guards.map((a,i)=>{
   const d=i?1:-1;a.lie=true;
   return Promise.all([moveTo(a,240+d*176,232,0,26,44),ramp(26,u=>a.lieR=d*u*1.53)])
  }));
  sfx.thud();shake(2,9,0,1);await plate(2,6);await wait(72);await clear();
  await zoomTo(1.8,240,105,18,.48);await K('Tsk... Você... não muda mesmo...','angry');
  shot('vitral');f.grip=false;k.pose='raise';l.pose='hurt';
  await ramp(19,u=>f.heat=u);hit(240,105,-1,'#ffbe58');sfx.explode();
  await Promise.all([moveTo(l,63,134,28,16,16),zoomReset(12),ramp(16,u=>sc.focus.x=240-132*u)]);
  sfx.glass();shake(4,12,-1,0);f.window=true;f.smash=sc.t;
  await moveTo(l,-33,144,18,9);await fadeTo(1,8);
  f.roof=true;sc.mapW=480;sc.mapH=270;sc.actors=[l,k];sc.focus={x:224,y:134};
  Object.assign(l,{x:173,y:203,z:167,flip:false,face:'s',pose:'dash'});
  Object.assign(k,{x:329,y:203,z:248,flip:true,face:'s',pose:null});
  shot('pouso');MUS.unhush();MUS.state('combat',.35);
  await Promise.all([fadeTo(0,12),moveTo(l,142,203,0,23)]);
  l.pose='crouch';sc.fx.dust={x:l.x,y:l.y,at:sc.t};hit(l.x,l.y,0,'#9ceaff');await wait(17);
  await moveTo(k,306,203,60,30);l.pose=null;shot('telhados');
  await zoomTo(VIEW.w<300?1:1.12,219,148,20,.28);
  await L('Sim... O objetivo era eliminar todos os soberanos.');
  l.pose='fist';await L('Vamos começar...','angry');
  await K('Há séculos eu espero por isso, seu maldito!','angry');
  shot('choque');await zoomReset(10);l.pose=k.pose='dash';sfx.swing();
  await Promise.all([moveTo(l,231,203,58,13,9),moveTo(k,249,203,58,13,5)]);
  l.pose=k.pose='atk2';MUS.hush(900,false);flash('#fffce7',.35);G.hitstop=6;
  await wait(8);DUELO.hit(sc,l,false,4);DUELO.hit(sc,k,true,4);hit(240,126,1,'#fff6ce');sfx.glass();
  await ramp(32,u=>f.wave=u);await plate(3,6);await wait(78);
  await narr('Por três quarteirões, todas as janelas de Magnólia estilhaçaram ao mesmo tempo.');
  await narr('A batalha pelo Reino de Magnólia havia começado.');
  await fadeTo(1,38);MUS.unhush();aeState().goldweek=1;go('a3kaiser',{})
 }
};

const GOLDWEEK=(()=>{
 const images={},ice='#c0f4ff',gold='#ffbb63';
 for(const name of ['goldweek','coroa']){
  const img=new Image();img.onload=()=>{images[name]=img};img.onerror=()=>{};
  img.src='cinema/'+name+'.webp'
 }
 const {sin,cos,round}=Math;
 function box(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(round(x),round(y),w,h)}
 function line(x,y,X,Y,c,w=1){
  const n=Math.max(1,Math.ceil(Math.hypot(X-x,Y-y)));
  for(let i=0;i<=n;i++)box(lerp(x,X,i/n),lerp(y,Y,i/n),w,w,c)
 }
 function fracture(x,y,size){
  for(let i=0;i<9;i++){
   let a=x,b=y;
   for(let j=1;j<=5;j++){
    const r=size*j/5,angle=i*.698+.15*sin(i+3*j),X=x+cos(angle)*r,Y=y+sin(angle)*r*.68;
    line(a,b,X,Y,'#10264c');line(a,b-1,X,Y-1,'#cff9ffbd');a=X;b=Y
   }
  }
 }
 function table(f){
  for(const d of [-1,1]){
   ctx.save();ctx.translate(240,187);ctx.scale(d,1);if(f.broken)ctx.rotate(-.13);
   box(22,3,5,12,'#512229');box(23,4,1,10,gold);
   const x=f.broken?2:0;
   box(x,-5,34,12,'#401d27');box(x,-5,33,8,'#92502c');
   box(x,-5,33,1,'#e39e54');box(x,3,33,1,'#ffc967');
   for(let i=0;i<4;i++)box(x+3+i*6,-3+i%3,5,1,'#6b3425');
   ctx.restore()
  }
 }
 function hall(sc,t){
  const {fx:f,l,k,guards}=sc;
  SCENERY.draw(C2ENV.a_throne,'a_throne');
  for(const x of [138,342])glow(x,143,48,'#ff932c',.45+.065*sin(t*.12));
  if(f.ice){
   ctx.save();ctx.globalAlpha=f.ice;
   box(0,0,480,480,'#17397199');
   for(let i=0;i<52;i++){
    const x=i*10,y=80+12*sin(i*13);
    line(x,y,x-1,y+f.ice*(9+13*cos(i*4)),ice,2)
   }
   for(let i=0;i<7*f.ice;i++)fracture(239+sin(i*19)*i*9,216-i*4,9+i*2);
   ctx.restore()
  }
  if(f.cracks)fracture(240,104,66);
  sortDraw(sc.props);table(f);sortDraw(sc.actors);
  if(f.spears)for(const a of guards){
   const d=Math.sign(l.x-a.x),x=a.x+d*4,y=a.y-16,X=lerp(x,l.x-d*4,f.spears),Y=l.y-23;
   line(x-d*12,y,x,y,'#4e2b1d',3);line(x,y,X,Y,'#321930',3);line(x,y,X,Y,gold);
   for(let i=0;i<8;i++)box(X-i*d,Y-(i>>2),1,1+(i>>2)*2,ice)
  }
  if(f.grip){line(l.x+3,l.y-21,k.x,k.y-k.z-20,'#11182a',5);box(k.x-1,k.y-k.z-20,5,4,'#f7c29b')}
  if(f.ice){
   glow(l.x,l.y-l.z-16,46,'#58cbff',.36*f.ice);
   for(let i=0;i<80*f.ice;i++)box((i*71+t*.36)%480,(i*59+t*.57)%310,1,2,ice);
   for(let i=0;i<9;i++){
    const u=(t+i*2)%50;box(k.x-3-u*.38,k.y-k.z-22-u*.25+sin(i),3,2,'#deffff72')
   }
  }
  if(f.heat)glow(k.x,k.y-26,100*f.heat,gold,.82);
  if(f.window){
   for(let i=0;i<36;i++){
    const r=(sc.t-f.smash)*3;
    line(55+cos(i)*r,105+sin(i)*r,54+cos(i)*(r+5),107+sin(i)*(r+5),i%3?ice:gold,2)
   }
  }
 }
 function rooftops(sc,t){
  const {l,k,fx:f}=sc;
  if(images.coroa)ctx.drawImage(images.coroa,0,0,480,270);
  else ctx.drawImage(C2ENV.a_magnolia,0,0);
  box(0,0,480,270,'#24154330');
  for(const a of [l,k]){
   const x=a.x,y=a.y-a.z-21,c=a===l?ice:gold;
   glow(x,y,37+sin(t*.1)*3,c,.67);
   if(sc.shot==='choque'&&!f.wave&&!RM)for(let i=0;i<16;i++){
    const s=a===l?-1:1;line(x+s*5,y+i-6,x+s*(12+(i*19)%50),y+i-6+(a===l?10:0),i%2?c:'#ffffffaa')
   }
   DUELO.trail(sc,a);DUELO.fighter(sc,a);
   if(sc.shot==='telhados'&&a===l){box(x+3,y-4,3,1,'#9affff');box(x+5,y-4,1,1,'#ff9626')}
  }
  DUELO.hits(sc);
  if(f.wave){
   const r=f.wave*260;STAGE.arc(240,126,r,r*.68,'#fffddb',0,6.29,2);
   for(let i=0;i<80;i++){
    const d=r*(.3+(i*17%61)/80),x=240+d*cos(i),y=126+d*sin(i);
    line(x,y,x+5*cos(i),y+6*sin(i),i%3?ice:'#fff4bb',2)
   }
  }
 }
 function draw(sc){
  const t=RM?0:sc.t;
  if(!sc.fx.opacity&&!sc.t)return;
  ctx.save();worldBegin();box(cam.x-10,cam.y-10,VIEW.w+20,VIEW.h+20,'#130f21');
  if(sc.fx.roof)rooftops(sc,t);else hall(sc,t);
  drawPts();ctx.restore()
 }
 function plate(sc){
  const {opacity,frame:i,start}=sc.fx,img=images.goldweek;
  if(!opacity||!img)return;
  const w=VIEW.w,h=round(w*9/16),top=round((VIEW.h-h)/2),t=RM?0:sc.t-start;
  const z=round(3+Math.min(1,t/160)*14),x=i%2*836+z,y=(i>>1)*471+z;
  ctx.save();ctx.globalAlpha=opacity;box(0,0,w,VIEW.h,'#080818');
  ctx.drawImage(img,x,y,836-z*2,470-z*2,0,top,w,h);
  if(i!==1)for(let j=0;j<26;j++){
   const u=(t*.33+j*33)%h;
   box((j*73+t*.32)%w,top+(i===2?u:h-u),1,1,i===2?ice:'#fff6d8')
  }
  ctx.restore()
 }
 return {draw,plate,loaded:()=>C3ENVN===C3ENVT&&images.goldweek&&images.coroa}
})();
