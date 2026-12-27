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
  save()
 }
 function advance(n){const s=shibuya();s.hour=Math.max(s.hour||0,n)}
 function time(){const s=shibuya();return G.name==='apt'?(s.home?.uni?'06:32':s.home?.phone?'06:24':'06:20'):['06:52','07:14','07:38','07:52','08:00','08:10','08:25','08:30'][s.hour||0]}
 function save(){
  if(!active()||G.name!==G.morningEntry?.name||G.scene.blackout||G.scene.evacuating)return;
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
 // Laços de família. Lâmpada de papel, chuva no vidro e o livro no colo.
 function night(t,w,h){
  const x=R(w/2),y=R(h*.54);if(RM)t=15;
  grad(w,h,'#161326','#432331');
  ctx.save();ctx.translate(x,y);
  for(let i=-150;i<=150;i+=30){px(i,-100,2,150,'#130f20');px(i+2,-90,1,124,'#604036')}
  px(-41,-58,82,60,'#120f20');px(-38,-55,76,52,'#313658');
  const rand=prng(189);for(let i=-38;i<37;i+=6){let H=R(rand()*23)+5;px(i,-4-H,6,H,'#20213c');for(let j=-H;j<-7;j+=4)if(rand()<.5)px(i+1,j,2,1,'#ffd6a2')}
  for(let i=0;i<27;i++)line(i*11%69-36,-54+(i*27+t*.33)%43,i*11%69-38,-47+(i*27+t*.33)%43,1,'#989bc4',.4);
  for(let i=-20;i<=20;i+=20)px(i,-56,2,55,'#140e1c');px(-38,-35,76,3,'#140e1c');
  for(let i=0;i<22;i++){px(-160,4+i*5,320,5,['#543135','#482935','#613c38'][i%3]);px(-160,4+i*5,320,1,'#301c2b')}
  for(const j of [-1,1]){
   const b=j*58;px(b-13,-23,26,29,'#251627');
   for(let i=0;i<9;i++)px(b-12+i*3,-21+i%4,2,19-i%4,['#955439','#4d3d4c','#735d52'][i%3]);
   px(b-14,-25,28,3,'#794339')
  }
  px(33,-96,1,51,'#191321');px(27,-46,12,22,'#bd6439');px(25,-43,16,16,'#ffbb61');
  for(let j=-43;j<-24;j+=3)px(25,j,16,1,'#ffdf86');
  glow(32,-35,44,'#ff9c3d',.55+.06*sin(t*.1));
  for(let i=-1;i<=1;i++){px(i*24-13,6,26,7,'#2c192a');px(i*24-12,6,24,3,'#ad5846')}
  actor('npc2',-22,10,'s','lean');actor('npc1',22,10,'s',t%160<95?'reach':'lean',true);
  actor('hakkai_pj',0,11,'d',t%100>60?'lean':'idle',false,.7);
  for(let i=-12;i<=12;i++){let b=R(Math.abs(i)*.22);px(i,1-b,1,10,'#69243c');px(i,1-b,1,7,'#dab173');px(i,1-b,1,1,'#fff4c3')}
  px(0,1,1,10,'#935533');px(-4,7,1,6,'#e64d39');
  ctx.globalCompositeOperation='lighter';glow(0,2,39,'#ffad46',.47);ctx.globalCompositeOperation='source-over';
  dust(t,-38,-32,79,45,26,'#fff6cc');ctx.restore();vign(w,h,.59)
 }
 function dream(t,w,h){
  const x=R(w/2),y=R(h*.47),pulse=RM?.6:Math.pow(Math.max(0,sin(t*.115)),6);
  grad(w,h,'#09091c','#25112d');glow(x,y,58,'#733391',.4);
  const f=charFrame('hakkai_pj','d','hurt',0,'v');ctx.drawImage(silhouette(f,'#080715'),x-32,y-46,64,96);
  const u=RM?0:t;
  for(let i=0;i<10;i++){
   const a=i*.628+u*.002;let X=x,Y=y;
   for(let j=1;j<=9;j++){
    const r=j*j*.76,ang=a+.12*sin(j*53+i*7),xx=x+cos(ang)*r,yy=y+sin(ang)*r;
    line(X,Y,xx,yy,j<4?1.6:.8,j<4?'#ffe1be':'#ff486a',(.94-j*.08)*(.56+pulse*.42));X=xx;Y=yy
   }
  }
  for(let j=0;j<3;j++){const d=(u+j*21)%63;ring(x,y,d+5,.87,'#f45a8c',.54*(1-d/63))}
  glow(x,y,26+pulse*13,'#ff4278',.95);glow(x,y,11,'#ffce6f',.98);
  for(let j=-4;j<=4;j++)px(x-R(3-Math.abs(j)*.7),y+j,1+R(3-Math.abs(j)*.7)*2,1,'#fff6dc');
  dust(u,x-46,y-53,90,112,52,'#ff9175');vign(w,h,.65)
 }
 async function story(sc){
  cine(night,{fade:18});await fadeTo(0,22);
  await say('npc2:TIO','— Hoje eu paro na página do dragão. Combinado?');
  await say('hakkai_pj:HAKKAI','— Só se você fizer a voz dele.');
  await say('npc1:TIA','— Então senta aqui. Vou fazer a parte da Entidade.');
  await cineEnd(8);cine((t,w,h)=>{if(BOOK.pg)BOOK.t++;bookPanel(t,w,h)},{fade:10});
  await sc.page(PRO.tear,[]);sfx.rift();await say('npc1:TIA','— Cansei de falar sozinha!');await say('npc2:TIO','— E ela arrancou um pedaço de si. Da ferida nasceu Chūmon.');
  await sc.page(PRO.nations,[]);await say('npc2:TIO','— Cinco nações, um céu só. E cada uma queria o céu inteiro.');
  await sc.page(PRO.war,[]);sfx.crack();await say('npc2:TIO','— SAIAM DAS TOCAS, HUMANOS!');
  await say('hakkai_pj:HAKKAI','— Eu não saía. Ficava quietinho lá embaixo.');
  await sc.page(PRO.fracture,[]);await say('npc1:TIA','— Deu certo. Vocês aguentaram até a Entidade separar os mundos.');
  await sc.page(PRO.earth,[]);gotPage(0);
  await say('hakkai_pj:HAKKAI','— Tio... e se um deles achar o caminho de volta?');
  await cineEnd(14);cine(night,{fade:10});await wait(30);
  await say('npc2:TIO','— Aí você chama a gente.');
  await cineEnd(20);cine(dream,{fade:15});
  for(let i=0;i<2;i++){A.tone(87,.6,'sine',.12,34);await wait(13);sfx.crack();await wait(41)}
  await cineEnd(10)
 }
 async function phone(s){
  P.face='u';P.pose='reach';
  if(!s.phone){
   const st={buzz:10};cine(PN.phone(st),{fade:6});sfx.phone();await wait(16);st.buzz=0;await wait(52);
   await wait(40);await narr('06:23  /  Haru  ·  3 chamadas perdidas');await cineEnd(9)
  }
  await say('haru:HARU  ·  06:12','Você me ligou às quatro e ficou sem falar. Só dava pra ouvir sua respiração.');
  await say('haru:HARU  ·  06:19','Me dá um sinal quando acordar? Tô indo pro portão.');
  if(!s.phone){
   const k=await choose(['Contar do sonho','Mandar um bom dia','Guardar o celular'],'Responder a Haru?');
   s.reply=['dream','ok','silent'][k];s.phone=true;
   scLabel();
   if(k!==2){sfx.blip();await say('hakkai',k?'Bom dia. Já tô de pé.':'De novo aquele sonho. Achei que tinha chamado meus tios.');await wait(12);sfx.phone();await say('haru:HARU  ·  06:24',k?'Tá. Agora levanta de verdade.':'Ainda bem que me ligou. Te espero lá.')}
  }else if(s.reply!=='silent')await say('hakkai',s.reply==='dream'?'De novo aquele sonho. Achei que tinha chamado meus tios.':'Bom dia. Já tô de pé.');
  P.pose=null;
  function scLabel(){G.scene.ints[0].label='Mensagens'}
 }
 async function uniform(){
  cine((t,w,h)=>{
   const x=R(w/2),y=R(h*.43);
   grad(w,h,'#544559','#171733');glow(x,y-32,77,'#ffc384',.42);
   ctx.save();ctx.translate(x,y);ctx.scale(3,3);
   const step=Math.min(3,Math.floor(t/14)),pose=['lean','raise','reach','guard'][step];
   const im=charFrame('hakkai','d',pose,0);
   ctx.drawImage(charFrame('hakkai_pj','d',pose,0),-16,-21);
   const cut=step===0?0:step===1?14:step===2?21:32;
   if(cut)ctx.drawImage(im,0,0,cut,48,-16,-21,cut,48);
   ctx.restore();dust(t,x-60,y-65,119,100,33,'#ffeabe');vign(w,h,.62)
  },{fade:5});
  for(let i=0;i<4;i++){A.noise(.15,.025,1100+i*170);await wait(14)}
  await cineEnd(6)
 }
 function home(sc){
  const t=RM?0:G.t,b=R(sin(t*.08)),on=!sc.st.phone;
  for(let j=0;j<2;j++)for(let i=0;i<45;i++){
   const xx=(j?172:121)+(j?-1:1)*(3+sin(i*.08+t*.035)*i/14);
   px(xx,8+i,3,1,'#ede1d385');px(xx+1,8+i,1,1,'#fffcea8e')
  }
  if(QL)dust(t,123,40,62,98,32,'#fff7c6');
  if(on){glow(69,74,12+2*b,'#76dfff',.54);px(66+(t%96<27?Math.floor(t/2)%3-1:0),74,7,3,'#c8ffff')}
  px(263,32,33,31,'#372e41');px(264,33,31,29,'#bdb7b2');px(265,34,29,27,'#626880');
  ctx.save();ctx.beginPath();ctx.rect(265,34,29,27);ctx.clip();
  if(P.x>236&&P.y<156){
   actor(P.id,280+(P.x-280)*.67,65-(P.y-92)*.42,P.face==='u'?'d':P.face==='d'?'u':'s',sc.glitch?'reach':P.pose||'idle',P.flip,.86,sc.glitch?'v':'');
   if(sc.glitch)glow(280,53,10,'#ff3e78',.86)
  }
  for(let i=0;i<2;i++)line(262+i*7,59,277+i*7,33,i?2:5,'#e1ffff',.2);ctx.restore()
 }
 return {active,enter,advance,time,save,actor,dust,story,phone,uniform,home,night,dream}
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
  for(const a of sc.cls)a.shiver=false;
  A.loop('drone');
  for(let i=0;i<48;i++){sc.flick=RM?0:+(i<8||i>27);await wait(1)}
  sc.flick=1;A.noise(.1,.08,700);
  await say('teacher:PROF. MORI',message);
  if(s.radio)await say('hakkai','— Era ela. Palavra por palavra.','worry')
 }
 async function split(sc){
  const s=shibuya(),a=sc.haru,b=sc.kuro;
  b.face='s';b.flip=false;
  await say('teacher:PROF. MORI','— Kuro, leva os menores até a recepção! Eu abro a saída da Ala B.');
  await say('kuro',s.breakfast?'— Quem tá com medo segura minha mão. Me mostra o caminho?':'— De dois em dois, comigo! Segurem no meu casaco!');
  await walkTo(b,383,269,2.3);b.face='u';
  for(const kid of sc.cls.slice(3))walkTo(kid,380,179,1.7).then(()=>{kid.hidden=true});
  walkTo(b,396,168,1.8).then(()=>{b.hidden=true});
  await say('st2:NAO','— Tem gente batendo na porta da 2-A!');
  a.face='s';a.flip=false;
  await say('haru',s.roof==='dream'?'— Duas batidas, lembra? Vou ajudar o pessoal da 2-A!':'— Vou levar o pessoal da 2-A pela outra escada. Te encontro lá embaixo!');
  await walkTo(a,382,229,2.45);await walkTo(a,396,168,1.9);a.hidden=true
 }
 return {message,radio,fold,photo,drawing,print,routine,pass,birds,warning,split}
})();
