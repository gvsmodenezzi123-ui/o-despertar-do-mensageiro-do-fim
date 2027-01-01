/* A vida antes do fim. Só escolhas e marcos vão para o save. */
const Manha=(()=>{
 const {px,line,ring}=LUZ,{round:R,sin,cos}=Math;
 const streets=['apt','dogen','scramble','river','arcade','street','school','classroom'];
 function active(){return !!G.prog&&(streets.includes(G.name)||G.name==='campus'&&!G.scene.ruin||G.name==='room'&&['street','school','dogen'].includes(G.scene.R?.from))}
 function enter(name,arg){
  if(!active())return;
  const s=shibuya();G.tieBad=!!s.home?.tieBad;
  const a=arg||{};
  // A origem da sala é estável, mesmo que se salve perto de uma porta.
  G.morningEntry={name,arg:{id:a.id,at:a.at,period:a.period,ret:a.ret,uni:a.uni}};
  if(name==='scramble'||name==='river'||name==='arcade')advance(1);
  if(name==='street')advance(2);
  if(name==='school'||name==='campus'&&G.scene.id!=='lane')advance(3);
  if(name==='classroom')advance(6);
  if(a.broken)return;
  save()
 }
 function advance(n){const s=shibuya();s.hour=Math.max(s.hour||0,n)}
 function time(){const s=shibuya();return G.name==='apt'?(s.home?.uni?'06:32':s.home?.phone?'06:24':'06:20'):['06:52','07:14','07:38','07:52','08:00','08:10','08:25','08:30'][s.hour||0]}
 function save(){
  if(!active()||G.name!==G.morningEntry?.name||G.scene.blackout||G.scene.evacuating)return;
  if(G.scene.escape2B)return Retirada.save(G.scene);
  saveCk(G.name,G.morningEntry.arg)
 }
 function actor(id,x,y,dir='d',pose='idle',flip=false,scale=1,v=''){
  const f=charFrame(id,dir,pose,0,v);
  ctx.save();ctx.translate(R(x),R(y));ctx.scale(flip?-scale:scale,scale);ctx.drawImage(f,-f.width/2,-FY);ctx.restore()
 }
 function dust(t,x,y,w,h,n,c){
  for(let i=0;i<n;i++){
   const u=(t*(.001+i%3*.00055)+i*.618)%1;
   ctx.globalAlpha=.76*sin(u*3.14);
   px(x+i*79%w+5*sin(i+t*.03),y+h-u*h,1+(i%6===0),1,c)
  }ctx.globalAlpha=1
 }
 // O toque que o tio ensinou volta na mesa de cabeceira e na ligação.
 async function phone(s){
  if(!s.phone){
   CidadeArte.load().catch(()=>{}); // a aula do mapa permite repetir a carga se a rede falhar
   P.face='u';P.pose='reach';
   const st={buzz:true};cine(PN.phone(st),{fade:9,z:VIEW.h<225?1:2});sfx.phone();
   await wait(32);
   const incoming=narr(TOUCH?'Toque para atender':'Z  ·  Atender');
   // A primeira ação aceita a ligação, inclusive quando a legenda acaba de aparecer.
   dlg.i=dlg.full.length;$('stx').textContent=dlg.full;
   await incoming;
   st.buzz=false;sfx.blip();await cineEnd(13);
   await say('haru','— Shin? Você me ligou às quatro. Ouvi duas batidinhas e depois só a sua respiração.','worry');
   const k=await choose(['Contar do sonho','Dizer que está bem','Ficar em silêncio'],'O que responder?');
   s.reply=['dream','ok','silent'][k];
   if(k!==2)await say('hakkai',k?'— Bom dia pra você também. Tô bem, Haru.':'— Sonhei com meus tios. Quando eu batia duas vezes, eles vinham. Os dois.');
   else await wait(22);
   await say('haru',[
    '— Se acontecer de novo, bate aqui no telefone. Eu vou ouvir. Te espero no Meiryo.',
    '— Esse seu “bom dia” não me engana. Te espero na entrada do Meiryo.',
    '— Pode ficar quietinho. Eu fico aqui com você até dar a hora de ir pro Meiryo.'
   ][k],k===2?'worry':'smile');
   sfx.blip();P.pose=null;s.phone=true;G.scene.ints[0].label='Abrir o mapa'
  }
  await Cidade.lesson()
 }
 // A porta do armário passa em primeiro plano. Cada quadro usa um
 // sprite inteiro e a troca acontece quando a madeira cobre o corpo.
 async function uniform(){
  cine((t,w,h)=>{
   const x=R(w*.5),y=R(h*.52),k=clamp(t/56,0,1),z=Math.min(3.3,h/52,w/42);
   const shift=RM?0:R(7*(1-k)),open=clamp((t-12)/30,0,1);
   grad(w,h,'#735347','#30223b');
   ctx.save();ctx.translate(x+shift,y);
   ctx.scale(z,z);ctx.drawImage(ENV.apt,-200,-72);
   ctx.drawImage(ENV.desk,-84,-14);ctx.drawImage(ENV.dlamp,-34,-28);
   ctx.drawImage(ENV.wardrobe,-12,-58);
   ctx.fillStyle='#2719337d';ctx.fillRect(-w,-h,2*w,2*h);
   glow(-18,-10,35,'#ffdb86',.41);
   const step=t<14?0:t<28?1:t<42?2:3;
   actor(step<2?'hakkai_pj':'hakkai',0,21,'d',['lean','raise','reach','idle'][step]);
   ctx.restore();
   if(QL&&!RM)dust(t,x-w*.45,1,R(w*.9),h-2,19,'#fff6bf');
   if(t>12&&t<42){
    const a=RM?Math.min(1,(t-12)/12,(42-t)/12):1,sz=R(w*.84);
    const off=RM?0:R(-sz+(w+sz)*open*open*(3-2*open));
    ctx.save();ctx.globalAlpha=a;
    if(RM)px(0,0,w,h,'#443249');
    else{
     px(off-3,0,sz+6,h,'#29192d');px(off,0,sz,h,'#654047');
     for(let i=0;i<5;i++){
      const u=off+R((i+.03)*sz/5);
      px(u,0,R(sz*.18),h,'#513245');px(u+1,0,2,h,'#86524f')
     }
     px(off+3,0,1,h,'#fcc480');px(off+sz-5,0,2,h,'#dda267');
     px(off+9,y-9,4,20,'#20192a');px(off+10,y-10,2,18,'#ffc17b')
    }
    ctx.restore()
   }
   vign(w,h,.46)
  },{fade:7});
  for(let i=0;i<4;i++){A.noise(.15,.025,1100+i*170);await wait(14)}
  await cineEnd(8)
 }
 function prompt(sc){
  if(G.cut||sc.st.phone||sc.started)return '';
  if(P.moving||sc.near){sc.started=true;return ''}
  return TOUCH?'Arraste o direcional para andar':'WASD ou setas para andar'
 }
 // Indica a interação à altura do objeto. Nas curvas, aponta para a
 // próxima passagem livre do apartamento, sem mover o jogador.
 function guide(sc){
  if(G.cut||G.menu||INV.on||dlg.on||G.fade>.1||sc.inBed)return;
  const {phone,uni}=sc.st,goal=!phone?sc.ints[0]:!uni?sc.ints[1]:sc.ints.at(-1);
  if(goal===sc.near)return;
  const t=RM?0:G.t,beat=R(sin(t*.098)*1.4),c=!phone?'#9ffcf3':'#ffe194';
  let X=goal.x,Y=!phone?59:!uni?39:195;
  if(uni){
   if(P.y<166&&P.x<230){X=168;Y=168}
   else if(P.y<225&&P.x<230){X=168;Y=240}
   else if(P.x<301){X=291;Y=261}
  }
  const dx=R(X-cam.x),dy=R(Y-cam.y),m=14;
  let x=clamp(dx,m,VIEW.w-m),y=clamp(dy,m,VIEW.h-m);
  const edge=x!==dx||y!==dy;
  // Evita que um alvo fora da câmera fique atrás do texto ou da cruz de ação.
  if(edge)y=clamp(y,R(VIEW.h*.28),R(VIEW.h*.47));
  const angle=edge?Math.atan2(dy-y,dx-x)-Math.PI/2:0;
  ctx.save();ctx.translate(x,y+beat);ctx.rotate(angle);
  glow(0,0,11,c,.35);
  for(let i=0;i<4;i++){px(-7+i,1+i,15-i*2,2,'#18162a');px(-5+i,1+i,11-i*2,1,c)}
  if(!edge){
   px(-1,-8,3,8,'#231833');px(0,-7,1,6,c);px(-3,-4,7,1,c);px(-1,-5,3,3,'#fffdee');
   if(!phone&&!RM){
    const u=t%72;
    if(u<36)for(const a of [-.45,Math.PI-.45])ring(0,-3,7+u*.2,1,c,1-u/36,a,a+.9,1.3)
   }
  }
  ctx.restore()
 }
 function home(sc){
  const t=RM?0:G.t,b=R(sin(t*.08)),on=!sc.st.phone;
  for(let j=0;j<2;j++)for(let i=0;i<45;i++){
   const xx=(j?172:121)+(j?-1:1)*(3+sin(i*.08+t*.035)*i/14);
   px(xx,8+i,3,1,'#ede1d385');px(xx+1,8+i,1,1,'#fffcea8e')
  }
  if(QL)dust(t,123,40,62,98,32,'#fff7c6');
  if(sc.echo&&!RM){
   const u=(G.t-sc.echo.t)/22;
   if(u<1)ring(sc.echo.x,sc.echo.y,3+u*14,.85,'#ffdfa0',.8*(1-u))
  }
  if(on){glow(69,74,12+2*b,'#76dfff',.54);px(66+(t%96<27?Math.floor(t/2)%3-1:0),74,7,3,'#c8ffff')}
  px(263,32,33,31,'#372e41');px(264,33,31,29,'#bdb7b2');px(265,34,29,27,'#626880');
  ctx.save();ctx.beginPath();ctx.rect(265,34,29,27);ctx.clip();
  if(P.x>236&&P.y<156){
   actor(P.id,280+(P.x-280)*.67,65-(P.y-92)*.42,P.face==='u'?'d':P.face==='d'?'u':'s',sc.glitch?'reach':P.pose||'idle',P.flip,.86,sc.glitch?'v':'');
   if(sc.glitch)glow(280,53,10,'#ff3e78',.86)
  }
  for(let i=0;i<2;i++)line(262+i*7,59,277+i*7,33,i?2:5,'#e1ffff',.2);ctx.restore()
 }
 return {active,enter,advance,time,save,actor,dust,phone,uniform,home,prompt,guide}
})();

const MeiryoDay=(()=>{
 const {px,line,ring}=LUZ,{round:R,sin,cos}=Math;
 const message='— Afastem as carteiras! A trava da Ala B fica debaixo da alavanca!';
 function pulse(x,y,t,color){
  for(let i=-6;i<=6;i++){const h=R(2+(7-Math.abs(i))*(1+sin(t*.22+i)));px(x+i*3,y-h/2,2,h,color)}
 }
 async function radio(){
  sfx.static();cine((t,w,h)=>{
   const x=R(w/2),y=R(h*.41);grad(w,h,'#14162a','#352039');
   px(x-44,y-25,88,49,'#090f1d');px(x-43,y-24,86,47,'#223748');
   for(let j=0;j<6;j++)px(x-40,y-11+j*5,80,1,'#304253');
   pulse(x,y,t,'#69e1d3');text('MEIRYO',x-37,y-20,'#a3c5eb');text('08:30',x+37,y-20,'#ffd2a9',1,'r');
   for(let k=0;k<3;k++)px(x-39+k*27,y+15,24,3,t>k*12?'#ffbc68':'#44374f');
   vign(w,h,.35)
  },{fade:5});
  for(const f of [330,440,660]){A.tone(f,.22,'sine',.064);await wait(12)}
  await say('teacher:GRAVAÇÃO  ·  MORI',message);await cineEnd(7)
 }
 async function fold(color){
  let n=0,t0=G.t;
  cine((t,w,h)=>{
   const x=R(w/2),y=R(h*.41),f=Math.min(1,(G.t-t0)/15);
   grad(w,h,'#9f7155','#352137');
   for(let i=-10;i<=10;i++){px(0,y+i*11,w,1,'#4b25343f');px(0,y+i*11+1,w,1,'#ffcf9733')}
   glow(x,y,62,'#ffce80',.37);
   if(n<2){
    for(let j=-24;j<25;j++){
     const dx=24-Math.abs(j),k=n?1:0;
     px(x-dx,y+j,(k?1:2)*dx+1,1,color);
     if(k)px(x,y+j,-dx*R(f),1,'#ffe6ca');
     if(n&&f<1)px(x,y+j,dx*cos(f*3.14),1,'#fff0dd')
    }
    line(x,y-24,x,y+24,1,'#633c49',.45)
   }else{
    ctx.save();ctx.translate(x,y+R(sin(t*.12)*2));ctx.scale(3,1+2*f);c1Bird(0,0,color);ctx.restore()
   }
   vign(w,h,.52)
  },{fade:6});
  for(const str of ['Juntar as duas pontas.','Vincar a asa e puxar a cauda.']){
   await narr(str);A.noise(.14,.025,800);n++;t0=G.t;await wait(15)
  }
  sfx.ok();await wait(17);await cineEnd(7)
 }
 // O papel da lembrança recupera as cores que o jogador escolheu para Nao.
 function print(t,w,h,photo=false){
  const x=R(w/2),y=R(h*.43),s=shibuya(),trees=s.sketch!=='water';
  grad(w,h,'#362b42','#141729');ctx.save();ctx.translate(x,y);
  px(-45,-38,94,89,'#140e23');px(-47,-40,94,87,'#f6dec0');px(-43,-36,86,69,'#9ab2c5');
  for(let i=0;i<9;i++){
   const Y=-24+(i*17%11);px(-43+i*10,Y,i===8?6:10,-Y+3,i%3?'#80798d':'#b59292');
   for(let k=Y+3;k<1;k+=4)px(-41+i*10,k,2,2,'#ffe0b0')
  }
  px(-43,0,86,33,'#80575b');
  if(trees){
   for(let i=0;i<95;i++)px((i*53%82)-43,-36+i*7%15,4,2,i%2?'#ec98a4':'#ffd4ba')
  }else{
   for(let j=0;j<7;j++)for(let k=0;k<=20;k++)px(j*4-12+(j-3)*k/5,-23+(j-3)**2*.6+k,1,1,'#cdffff')
  }
  if(!photo){
   for(let X=-33;X<=33;X+=33)px(X,-36,2,43,'#613944');
   px(-43,-8,86,2,'#6a383b');px(-43,-2,86,4,'#593034')
  }
  const members=photo?['hakkai','haru']:['kuro','haru','hakkai'];
  members.forEach((id,i)=>Manha.actor(id,(i-(members.length-1)/2)*22,18,'d',photo?'reach':i===1?'idle':'lean'));
  if(!photo){
   px(-40,8,80,19,'#b97a56');px(-40,26,80,7,'#573448');
   for(let j=-1;j<=1;j++){px(22*j-5,12,10,7,'#fff0db');px(22*j-4,12,8,3,'#653737');px(22*j+5,14,2,3,'#fbcc96')}
  }
  text(photo?'MEIRYO':'DEPOIS DA AULA',0,36,'#7b4e50',1,'c','#f6dec0');ctx.restore();vign(w,h,.35)
 }
 async function photo(){
  cine((t,w,h)=>print(t,w,h,true),{fade:6});await wait(50);await cineEnd(8)
 }
 async function drawing(){
  cine(print,{fade:6});await say('hakkai','— Três lugares. Ela até guardou o meu junto da janela.','half');await cineEnd(8)
 }
 function routine(sc){
  const s=shibuya();
  if(sc.id==='lobby'){
   const pair=s.hour>=5?['ped4','ped2']:['st3','ped3'];
   for(let i=0;i<2;i++){
    const a=npcObj(sc,pair[i],36+i*18,218+i*10,{face:'s'});
    (async()=>{await wait(22+i*26);await walkTo(a,275,210,1.21);await walkTo(a,275,128,1.13);a.hidden=true})()
   }
  }
  if(sc.id==='gym'||sc.id==='roof')Manha.advance(5);
  else if(['court','service','canteen'].includes(sc.id))Manha.advance(4)
 }
 function pass(v){
  const u=v.back?1:Math.min(v.time/[65,52,43,54,65][v.round],1);
  if(!v.back)ring(211,191,7+(1-u)*17,1,u>.76?'#8afede':'#ffc571',.96);
  for(let i=0;i<3;i++)px(265+i*12,103,9,3,v.hits>i?'#87fbda':'#564962')
 }
 function birds(sc){
  for(const x of [32,74,319,366]){
   const i=x%5,t=sc.flight||0;if(t>69)continue;
   const X=x+R(t*.46),Y=41-R(t*t*.014+sin(t*.12+i)*.8),d=t?R(sin((t+i)*.52)*3):1;
   px(X,Y,6,3,'#39334b');px(X+4,Y-2,3,3,'#40394a');px(X+6,Y-1,2,1,'#ffc871');
   line(X+3,Y,X-2,Y-d,2,'#34354b')
  }
  if(sc.blackout){
   c1Cue(49,61);c1Cue(385,128);c1Cue(178,143);
   const glowX=50+sin(G.t*.07)*5;glow(glowX,84,36,'#ffd36e',.57)
  }
 }
 async function warning(sc){
  const s=shibuya();Manha.advance(7);
  sc.flight=1;A.noise(.4,.045,1100);
  for(let i=0;i<52;i++){sc.tint=i/52*.25;sc.flight+=2;await wait(1)}
  for(const a of sc.cls)a.shiver=true;
  sfx.phone();A.noise(.4,.06,200);await wait(14);sfx.phone();MUS.state('tension',4);
  await say('st1:REN','— Ué. Sem sinal?','shock');
  await say('st3:SOUTA',s.radio?'— Oito e meia. Shin, escuta!':'— O relógio parou. Oito e meia.','shock');
  if(s.openCity)await MeiryoVida.call(sc,s);
  else for(const a of sc.cls)a.shiver=false;
  A.loop('drone');
  for(let i=0;i<48;i++){sc.flick=RM?0:+(i<8||i>27);await wait(1)}
  sc.flick=1;A.noise(.1,.08,700);
  await say('teacher:PROF. MORI',message);
  if(s.radio)await say('hakkai','— Era ela. Palavra por palavra.','worry');
  else if(s.heardMori)await say('hakkai','— Essa voz… Eu ouvi a professora na rua. Antes de chegar aqui.','worry')
 }
 async function split(sc){
  const s=shibuya(),a=sc.haru,b=sc.kuro;
  b.face='s';b.flip=false;
  await say('teacher:PROF. MORI','— Kuro, leva os menores até a recepção! Eu abro a saída da Ala B.');
  await say('kuro',s.breakfast?'— Quem tá com medo segura minha mão. Me mostra o caminho?':'— De dois em dois, comigo! Segurem no meu casaco!');
  await walkTo(b,383,269,2.3);b.face='u';
  for(const kid of sc.cls.slice(s.openCity?4:3))walkTo(kid,380,179,1.7).then(()=>{kid.hidden=true});
  walkTo(b,396,168,1.8).then(()=>{b.hidden=true});
  await say('st2:NAO','— Tem gente batendo na porta da 2-A!');
  a.face='s';a.flip=false;
  await say('haru',s.roof==='dream'?'— Duas batidas, lembra? Vou ajudar o pessoal da 2-A!':'— Vou levar o pessoal da 2-A pela outra escada. Te encontro lá embaixo!');
  await walkTo(a,382,229,2.45);await walkTo(a,396,168,1.9);a.hidden=true
 }
 return {message,radio,fold,photo,drawing,print,routine,pass,birds,warning,split}
})();
