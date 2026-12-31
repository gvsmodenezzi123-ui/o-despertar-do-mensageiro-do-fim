/* O início do fim. Só dados serializáveis em G.prog, inclusive nos saves antigos. */
const C1People={st1:'Ren',st2:'Nao',st3:'Souta'};
function shibuya(){
 const p=G.prog;
 if(!p.shibuya){
  const saved=Object.keys(C1People).slice(0,p.saved||0);
  p.shibuya={saved,cleared:[],signal:[],visited:[]};
 }
 return p.shibuya
}
function c1Rescue(id){
 const s=shibuya();
 if(!C1People[id]||s.saved.includes(id))return false;
 s.saved.push(id);G.prog.saved=s.saved.length;
 return true
}
function c1Cue(x,y,color='#ffe294'){
 const b=Math.round(2*Math.sin(G.t*.09+x));
 ctx.fillStyle='#261834';ctx.fillRect(x-4,y-5+b,9,11);
 ctx.fillStyle=color;ctx.fillRect(x-1,y-4+b,3,5);ctx.fillRect(x-1,y+2+b,3,2)
}
function c1Bird(x,y,color){
 ctx.save();ctx.translate(Math.round(x),Math.round(y));
 for(let i=0;i<7;i++){
  ctx.fillStyle=color;ctx.fillRect(i-7,i-5,2+i,1);
  ctx.fillStyle='#fff4dd';ctx.fillRect(6-i,i-6,i+1,1)
 }
 ctx.fillStyle=color;ctx.fillRect(-3,1,7,2);ctx.fillRect(3,-1,2,2);ctx.fillRect(4,-3,3,2);
 ctx.restore()
}
async function c1Student(id){
 const s=shibuya(),who=id+':'+C1People[id].toUpperCase();
 if(id==='st1'){
  if(s.given)return say(who,'— Trouxe linha de pesca. Depois da aula a gente pendura os dois no teto, tá?');
  if(!s.bird){
   s.ren=true;
   await say(who,'— Minha irmã vai sair do hospital hoje. Prometi encher o quarto dela de passarinhos.');
   await say('hakkai','— E quantos você já fez?');
   await say(who,'— Um. E ficou parecendo uma batata. Você pede ajuda pra Nao lá em Artes?');
   toast('Asas de papel · clube de artes');return
  }
  if(await choose(['Dar o pássaro','Guardar por enquanto'],'Ren tenta dobrar um pedaço de receita.'))return;
  if(s.wish)await say('hakkai','— Quando ela subir os degraus do santuário, chama a gente. Eu levo os outros pássaros.');
  s.given=true;talkOnce('wings',20);
  await say(who,'— Olha, as asas mexem! Ei, bate duas vezes na mesa se a Mori entrar. Eu devia estar de repouso.');
  await say('hakkai','— Duas batidas. Combinado.');
  sfx.ok();toast('Asas de papel · sinal combinado');return
 }
 if(id==='st2'){
  if(s.bird)return say(who,s.given?'— Ele mandou uma foto. O dele ainda parece uma batata.':'— Leva pro Ren na enfermaria antes que ele tente usar cola.');
  await say(who,s.ren?'— O Ren te mandou? Senta aqui. Promete que não vai rir do primeiro.':'— Tô fazendo passarinhos pra irmã do Ren. Quer aprender? Ele tá na enfermaria.');
  const k=await choose(['Papel de céu','Papel de sol','Agora não'],'Escolha uma folha para dobrar.');
  if(k===2)return;
  const color=k?'#ff9751':'#58c8ff';await MeiryoDay.fold(color);s.bird=color;
  await say(who,'— O desenho no cavalete do canto é da Haru. Dá uma olhada antes de ir.');
  toast('Asas de papel · entregar a Ren');return
 }
 s.souta=true;
 await say(who,s.radio?'— Você também ouviu?! O alarme da Ala B toca antes da porta travar. Leva esse mapa.':'— Meu rádio gravou o sinal da escola às cinco. A escola nem tinha aberto. Na galeria tem três receptores iguais.');
 if(s.radio){talkOnce('soutaMap',10);s.map=true;toast('Planta da Ala B · registro localizado')}
 else await say(who,'— Sintoniza os três do grave pro agudo. O tom do meio fica na banca de flores.')
}
function c1Room(sc){
 const id=({nurse:'st1',club:'st2',library:'st3'})[sc.id];
 if(!id)return;
 const it=sc.ints.find(i=>i.a?.id===id);
 it.label='Falar com '+C1People[id];it.fn=()=>c1Student(id);it.student=id
}
function c1RoomDraw(sc){
 for(const i of sc.ints)if(i.student){
  const a=i.a,s=shibuya();
  if(i.student==='st1'&&s.given||i.student==='st2'&&s.bird&&!s.given)c1Bird(a.x+11,a.y-19,s.bird);
  else if(i.student==='st3'?!s.map:!s.given)c1Cue(a.x,a.y-55)
 }
}
/* Rua coberta. Fachadas, reflexos e trilhos são preparados uma vez. */
function c1ArcadeArt(){
 const [c,g]=mkC(720,300);
 const rect=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
 rect(0,0,720,300,'#39475c');
 for(let y=126;y<300;y+=12)for(let x=-16;x<720;x+=24){
  const u=x+(y%24?12:0);
  rect(u,y,23,11,(x+y)%7?'#839398':'#889ba3');rect(u,y,23,1,'#afbdba')
 }
 for(const y of [171,244]){
  rect(0,y,720,8,'#536473');rect(0,y+1,720,5,'#d7ac65');
  for(let x=0;x<720;x+=6)rect(x,y+2,4,2,'#ffe5a0')
 }
 for(let x=0;x<720;x+=30){
  rect(x+2,0,27,40,'#92b7c4');rect(x+4,0,22,37,'#cae2db');
  for(let j=0;j<28;j++)rect(x+4+Math.floor(j/2),j,4,1,'#edf3df');
  rect(x,18,30,2,'#65808c')
 }
 for(let i=0;i<6;i++){
  const x=i*120,col=['#a03c47','#2d7779','#ae6741','#6d5477','#476990','#994059'][i];
  rect(x,34,120,97,'#273347');rect(x+5,39,110,87,'#4b4752');
  for(let j=0;j<4;j++){
   const u=x+10+j*25;rect(u,65,23,56,'#21243a');rect(u+2,67,19,50,'#ffcf83');
   for(let k=0;k<4;k++){
    rect(u+2,76+k*11,19,3,'#754839');
    for(let l=0;l<4;l++)rect(u+3+l*4,71+k*11,3,5+(l%2),['#e47455','#819875','#fff0cd','#9074a2'][(l+k+i)%4])
   }
   rect(u+2,66,4,49,'#ffedc255')
  }
  rect(x+8,110,103,16,'#654044');rect(x+8,110,103,2,'#d9a26b');
  for(let j=0;j<12;j++){
   rect(x+j*10,51,10,17,j%2?col:'#f2d599');rect(x+j*10+1,68,8,3,j%2?col:'#f2d599')
  }
  rect(x+21,34,78,19,'#231e34');rect(x+23,36,74,15,col);
  g.fillStyle='#fff1be';g.textAlign='center';g.font='bold 10px monospace';
  g.fillText(['LIVROS','FLORES','SUSHI','SOM','FOTO','CHÁ'][i],x+60,47);
  rect(x,28,6,107,'#253141');rect(x+1,29,2,103,'#78949b');
  // Vitrines, lanternas e equipamentos de cada banca
  if(i===1){
   for(let j=0;j<8;j++){
    const u=x+9+j*13,v=124-j%3*5;
    rect(u,v-12,12,15,'#334745');rect(u+2,v-8,8,10,'#a76145');
    for(let k=0;k<13;k++)rect(u+k*7%14-2,v-10-k*17%13,4,4,['#354941','#569471','#f69b82','#fff1ab','#dd6489'][k%5])
   }
  }
  if(i===2||i===5){
   rect(x+11,72,97,36,'#482536');
   for(let j=0;j<5;j++){
    const u=x+12+j*19;rect(u,72,17,33,i===2?'#8e3735':'#356764');rect(u,73,17,2,'#e7c692');
    rect(u+5,80,8,10,'#fbd79b');rect(u+6,82,6,6,'#b55c40')
   }
   for(const u of [x+6,x+102]){
    rect(u+4,59,4,28,'#23192b');rect(u,72,12,18,'#b43936');rect(u+2,70,8,22,'#e6663e');rect(u+3,72,3,16,'#ffb259');
    for(let y=74;y<90;y+=4)rect(u,y,11,1,'#8f3039')
   }
  }
  if(i===3){
   for(let j=0;j<4;j++){
    const u=x+10+25*j;rect(u,72,22,37,'#191a30');rect(u+2,74,18,31,'#434459');
    for(const [y,r] of [[82,4],[96,7]]){
     g.fillStyle='#171c33';g.beginPath();g.arc(u+11,y,r,0,Math.PI*2);g.fill();
     rect(u+9,y-2,4,4,'#85869b')
    }
   }
  }
  if(i===4){
   rect(x+8,71,100,38,'#2d3e54');
   for(let j=0;j<5;j++){
    const u=x+11+j*19,v=75+j%2*6;
    rect(u,v,16,22,'#ffeec8');rect(u+1,v+1,14,17,'#95b7be');rect(u+1,v+12,14,6,'#678d86');
    rect(u+3+j,v+6,4,7,'#515065')
   }
  }
  for(let y=135;y<240;y+=3)rect(x+9+(y*13%21),y,82-(y%13),2,y%2?col+'22':'#ffeaa62a')
 }
 for(let i=0;i<6;i++){
  const x=120*i+6;
  for(let j=0;j<141;j++)rect(x+Math.round(j*.57),130+j,20+i%3*5,1,'#fff5c813');
  rect(x-4,128,8,4,'#1c2338');rect(x-3,129,6,1,'#959092');
  const shade=g.createLinearGradient(0,123,0,169);
  shade.addColorStop(0,'#19152e80');shade.addColorStop(1,'#27234000');
  g.fillStyle=shade;g.fillRect(x-6,126,120,43)
 }
 for(let i=0;i<120;i++)rect(i*137%720,135+i*79%157,2+i%3,1,'#ede8c880');
 return c
}
const C1Radios=[{x:178,tone:2},{x:418,tone:1},{x:610,tone:3}];
async function c1Tune(r){
 const s=shibuya();
  if(s.radio)return MeiryoDay.radio();
 A.tone(150*r.tone,.35,'sine',.1);
 if(r.tone!==s.signal.length+1){
  s.mistuned=true;s.signal=r.tone===1?[1]:[];sfx.fizzle();
  toast(r.tone===1?'Grave · 1/3':'Estática · comece pelo grave, em SOM');return
 }
 s.signal.push(r.tone);
 if(r.tone<3){toast(r.tone===1?'Grave · procure o tom médio':'Médio · falta o agudo');return}
 s.radio=true;talkOnce('threeTones',20);sfx.bell();shake(1,10);
  await MeiryoDay.radio();
  await narr('Gravado hoje, às 08:30. No celular de Shin ainda são '+Manha.time()+'.');
 toast('Sinal adiantado · trava da Ala B')
}
SCN.arcade={
 enter(a){
  resetPlayerFlags();const sc=this;
  sc.art??=c1ArcadeArt();
  Object.assign(sc,{mapW:720,mapH:300,bounds:{x:9,y:135,w:702,h:134},actors:[P],solids:[],props:[],ints:[
   cityLink(C1WAY.arcWest,'Sair em Dōgenzaka','dogen',galleryReturn('dogen')),
   cityLink(C1WAY.arcEast,'Sair na rua do café','street',galleryReturn('street'))]});
  Campus.link(sc,C1WAY.stair,'Atalho do santuário',()=>Campus.goTo('lane',C1WAY.laneUp));
  for(const r of C1Radios){
   sc.props.push(propObj(PROP.crate,r.x-9,125,{base:145}));
   sc.ints.push({x:r.x,y:151,r:25,label:'Rádio · '+['','grave','médio','agudo'][r.tone],fn:()=>c1Tune(r)})
  }
  for(const x of [80,310,530])sc.props.push(propObj(x===310?PROP.bags:PROP.bike,x,213,{base:240}));
  const florist=npcObj(sc,'npc3',139,151),owner=npcObj(sc,'npc2',478,141);
  sc.ints.push({a:florist,r:23,label:'Falar com a florista',fn:()=>say('npc3:FLORISTA',shibuya().radio?'— Agora até as flores se viraram pro colégio.':'— Eu desliguei esse rádio ontem. Até tirei as pilhas. Tenta o da loja de som primeiro.')},
   {a:owner,r:26,label:'Perguntar sobre os rádios',fn:()=>say('npc2:TÉCNICO',shibuya().radio?'— Oito e meia? Minha loja ainda está fechada.':'— Cada barra é um tom. Suba um degrau de cada vez.')});
  sc.ped=npcObj(sc,'ped2',280,195,{sp:.45,keepMoving:true,moving:true,face:'s'});
  Object.assign(P,a.ret?.face?a.ret:landing((a.ret?.x||62)>500?C1WAY.arcEast:a.ret?.x===405?C1WAY.stair:C1WAY.arcWest));
  camSnap(sc,P.x,174);G.fade=1;fadeTo(0,16);A.loop('city');
  obj('Bairro a oeste · café a leste');
  if(!shibuya().radio)toast('Três rádios · do grave ao agudo')
 },
 update(){
  updPlayer(this);updActors(this);updInts(this);pedStep(this.ped,this,720);
  camFollow(this,P.x,P.y-30)
 },
 draw(){
  worldBegin();ctx.drawImage(this.art,0,0);drawAccess(this);
  sortDraw(this.actors,this.props);
  const lamps=[];
  for(const r of C1Radios){
   const x=r.x,y=119,on=shibuya().signal.includes(r.tone);
   ctx.save();if(P.y>145&&Math.abs(P.x-x)<18)ctx.globalAlpha=.28;
   ctx.fillStyle='#261c35';ctx.fillRect(x-10,y,20,10);ctx.fillRect(x+6,y-8,1,9);
   ctx.fillStyle=on?'#86ffd6':'#ffc371';
   for(let k=0;k<r.tone;k++)ctx.fillRect(x-7+k*4,y+3,2,4);
   ctx.restore();if(!on)c1Cue(x,y-12);else for(let k=0;k<r.tone;k++)LUZ.ring(x,y-4,5+k*3+Math.sin(G.t*.13),1,'#89ffdc',.67,3.4,6.05);
   lamps.push({x,y,r:49,a:.75,c:on?'#64ffc8':'#ffbe73',ca:.22})
  }
  drawPts();lighting('rgba(28,28,56,.23)',lamps)
 }
};

/* O apagão oferece três decisões espaciais. Nenhuma delas resolve os resgates. */
function c1Blackout(sc){
 sc.blackout=true;sc.flick=1;G.cut=false;
 obj('Janela, colegas ou porta lateral');
 const finish=async side=>{
  sc.blackout=false;sc.flick=0;sc.ints=[];obj('');G.cut=true;
  shibuya().side=side;
  if(side==='door'){
   sfx.thud(.8);shake(2,10);P.pose='reach';
   await say('teacher','— Mais um empurrão, Shin! Isso! Vou deixar o caminho aberto até a 2-A.');P.pose=null;
   if(shibuya().radio){shibuya().valve0=true;await say('teacher','— Conhece a trava? Segura aqui que eu fecho o primeiro registro.');toast('Ala B · primeiro registro fechado')}
  }else if(side==='cover'){
   P.pose='guard';sc.cls[0].pose=sc.cls[1].pose='crouch';sfx.glass();
   await say('hakkai','— Ren, Nao! Longe do vidro! Usem as mochilas!');
   await say('st1:REN',shibuya().given?'— O pássaro tá aqui. Toma, põe isso na sua mão.':'— Você cortou a mão! Toma, eu peguei na enfermaria.');
   giveItem('curativo');P.pose=sc.cls[0].pose=sc.cls[1].pose=null
  }else{
   sfx.heart();flash('#f8cd77',.24);
   await say('hakkai','— Haru, abaixa! Tem uma luz correndo pelo chão!');
   await narr('Primeiro o risco de ouro. Depois, o calor. Shin guardou o intervalo entre os dois.');
   toast('Presságio · mais tempo para desviar do sopro')
  }
  await sc.impact()
 };
 sc.ints=[
  {x:49,y:82,r:27,label:'Observar a luz',keep:true,fn:()=>finish('light')},
  {x:199,y:154,r:25,label:'Proteger os colegas',keep:true,fn:()=>finish('cover')},
  {x:385,y:168,r:29,label:'Destravar a porta',keep:true,fn:()=>finish('door')}
 ];
 walkTo(sc.teacher,379,88,1.9).then(()=>{if(G.scene===sc&&sc.blackout)walkTo(sc.teacher,379,154,1.9)});
 bark('teacher','— Shin! A porta lateral emperrou!',140)
}
function c1Attach(sc){
 sc.path=[];sc.partner=null;
 if(G.prog.haruExit)sc.partner=npcObj(sc,'haru',P.x,P.y,{v:'f',dirty:true})
}
function c1Follow(sc){
 const a=sc.partner;if(!a||G.cut||a.goal)return;
 const path=sc.path;
 if(P.moving)path.push([P.x,P.y]);
 a.moving=false;
 if(path.length<=12&&dist(P.x,P.y,a.x,a.y)<22)return;
 // Refaça a curva de Shin, inclusive quando uma esquiva o afasta depressa.
 let budget=path.length>18?3.9:2.1;
 while(path.length&&budget>.01){
  const [x,y]=path[0],dx=x-a.x,dy=y-a.y,l=Math.hypot(dx,dy);
  if(l<.5){path.shift();continue}
  setFacing(a,dx,dy);const n=Math.min(budget,l);
  if(Passos.toward(sc,a,x,y,n,true))path.shift();budget-=n
 }
 if(path.length>100)path.splice(0,path.length-60)
}
function c1Unlocked(){
 const s=shibuya();
 return s.side==='door'||s.radio||s.children||s.valve0&&s.valve1||G.prog.haruExit
}
function c1Hall(sc,east){
 const s=shibuya(),w=sc.mapW;
 Campus.link(sc,[561,110,0,-12],'Descer à recepção',()=>Campus.goTo('lobby',[87,310,0,16],'fire'));
 Campus.link(sc,[921,110,0,-12],'Subir ao terraço',()=>Campus.goTo('roof',[109,310,0,16],'fire'));
 if(east)arriveAt(C1WAY.shortcut);
 sc.ints.push({x:C1WAY.shortcut[0],y:C1WAY.shortcut[1],r:23,label:'Passagem para a 2-A',exit:'shortcut',fn:async()=>{
  if(!P.weapon&&!G.prog.haruExit)return narr('Preciso do cano para abrir as portas. Ficou junto à entrada do corredor.');
  if(!c1Unlocked())return narr('A trava está sob pressão. Feche os dois registros da Ala B ou peça ao Kuro que libere a passagem pela recepção.');
  await schoolDoor('corredor_principal','ala_b',C1WAY.shortcut)
 }});
 sc.valves=[{x:204,y:123},{x:Math.round(w*.71),y:122}];
 for(const [i,v] of sc.valves.entries()){
  sc.ints.push({...v,r:26,label:'Fechar registro '+(i+1),off:!!s['valve'+i],fn:async()=>{
   s['valve'+i]=true;sc.ints.find(it=>it.x===v.x).off=true;
   sfx.heavy();shake(2,10);talkOnce('steam'+i,10);
   toast(c1Unlocked()?'Pressão aliviada · passagem para a 2-A aberta':'Registro fechado · o fogo recuou nos dois corredores')
  }})
 }
 sc.props.push(propObj(PROP.locker,253,94),propObj(PROP.crate,592,184),propObj(PROP.crate,611,189));
 sc.steam=sc.valves.map((v,i)=>({x:v.x+59,offset:i*80}));
}
function c1Steam(sc,draw){
 if(sc.room!=='ala_b')return;
 const s=shibuya();
 sc.steam.forEach(({x,offset},i)=>{
  if(s['valve'+i])return;
  const t=((sc.crise?.m.t??G.t)+offset)%180;
  if(!draw){
   if(t>=110&&t<158&&Math.abs(P.x-x)<10&&!G.cut)hurt(8,x,P.y-10);
   if(t>=110&&t<158&&t%2===0)ember(x,rnd(120,230));
   return
  }
  if(t<60)return;
  if(t<110)for(let j=0;j<17;j++)LUZ.line(x-8,109+j*8,x+8,109+j*8,1,'#ffbf64',.2+.28*Math.sin(j*.7-G.t*.16)**2);
  if(t>=110&&t<158)LUZ.jet(x,106,139);
 })
}
function c1RememberWave(w){
 const s=shibuya();
 if(!s.cleared.includes(w.x))s.cleared.push(w.x)
}
function c1Save(){
 if(G.scene?.crise)Incendio.save();else if(!P.dead)saveCk('corridor',{east:P.x>800})
}
function c1Aftermath(sc){
 const s=shibuya();
 sc.witnesses=[];
 for(const [i,id] of Object.keys(C1People).entries()){
  const x=[57,222,491][i],y=[292,192,304][i],name=C1People[id];
  const alive=s.saved.includes(id);
  const a=alive?npcObj(sc,id,x,y,{dirty:true}):null;
  const dialogue=[
   s.given?'— Duas batidas, lembra? Escutei você do outro lado. Minha irmã vai querer conhecer quem fez o pássaro '+(s.bird==='#58c8ff'?'azul.':'laranja.'):'— O Kuro me carregou até o portão. Eu nem sabia que ele era forte assim.',
   s.bird?'— Você dobrou a asa esquerda torta. Foi assim que eu soube que era o seu.':'— Eu ia pintar esse pátio hoje. Agora não sei por onde começar.',
   s.radio?'— Ouvi a gravação inteira agora. No final dá pra ouvir você chamando a Haru.':'— A lista da turma tá comigo. Vou passar no hospital e chamar um por um.'
  ][i];
  const relic=['receita dobrada','estojo de pincéis','caderno de física'][i];
  const it={x,y,r:24,a,label:alive?'Falar com '+name:'Examinar '+relic,fn:async()=>{
   if(alive)await say(id+':'+name.toUpperCase(),dialogue);
   else{
    await narr(['A receita de Ren está dobrada em quatro. Ele tinha sublinhado a hora da próxima dose.',
     'O estojo de Nao. A tinta da ponta dos pincéis ainda não secou.',
     'O caderno de física de Souta. Na última página, uma lista com os nomes da turma.'][i]);
    if(id==='st2'&&s.sketch)await narr('Na contracapa, um esboço do pátio. Desta vez, com Shin no meio da turma.');
    if(id==='st3'&&s.radio)await narr('Ao lado do nome de Shin, três palavras. “Foi buscar Haru.”')
   }
   if(id==='st1'&&s.given&&!alive)await narr('O pássaro ainda estava ali. Shin bateu duas vezes no concreto. Esperou.');
   if(!s.visited.includes(id))s.visited.push(id)
  }};
  sc.witnesses.push(it);sc.ints.push(it)
 }
}
function c1Ruins(sc){
 if(!sc.free)return;
 const s=shibuya();
 for(const [i,w] of sc.witnesses.entries()){
  if(!w.a)Rupture.relic(i,w.x,w.y);
  if(i===0&&s.given)c1Bird(w.x+8,w.y-(w.a?18:9),s.bird);
  if(!s.visited.includes('st'+(i+1)))c1Cue(w.x,w.y-(w.a?55:24))
 }
}

/* A turma largou o material de atletismo na fuga. A escolha vale até o fim da batalha. */
function c1Gear(){
 return ['corridor','schoolLoop','yard'].includes(G.name)?G.prog?.shibuya?.gear:null
}
function c1ClassRuins(sc){
 const s=shibuya();
 sc.props.push(propObj(PROP.bags,337,137,{base:161}));
 sc.ints.push({x:349,y:172,r:26,label:'Bolsa de atletismo',fn:async()=>{
  const pick=await choose(['Tênis · esquiva mais rápida','Munhequeira · guarda mais forte','Deixar como está'],'Só cabe um. Dá para trocar aqui antes de enfrentar o dragão.');
  if(pick===2)return;
  s.gear=pick?'guard':'shoes';sfx.ok();
  toast(pick?'Guarda · absorção de 75%':'Esquiva · recarga 25% menor')
 }});
 for(const [x,y,k] of [[32,96,4],[54,113,2],[306,94,5],[270,108,3],[157,197,1],[321,225,4]]){
  sc.props.push(propObj(PROP.chunk[k],x,y))
 }
}
function c1Scorch(sc){
 if(sc.room!=='sala_2b')return;
 ctx.save();
 for(const [x,y,r] of [[45,72,99],[302,76,86],[153,196,33]]){
  const g=ctx.createRadialGradient(x,y,6,x,y,r);
  g.addColorStop(0,'#1e1223ee');g.addColorStop(1,'#371d2100');
  ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r);
  for(let i=1;i<37;i++){
   const dx=Math.round(Math.sin(i*47)*i),dy=i*29%52;
   ctx.fillStyle=i%5?'#271421':'#ffa45f';ctx.fillRect(x+dx,y+dy,2+i%4,2)
  }
 }
 ctx.restore()
}
