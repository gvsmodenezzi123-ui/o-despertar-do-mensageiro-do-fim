/* =====================================================================
   s_end.js — O Recibo (epílogo jogável) e tela final
   ===================================================================== */
PN.clock=(t,w,h)=>{grad(w,h,'#1a1420','#0a0810');const cx=w/2,cy=h/2,r=Math.min(w,h)*.32;ctx.fillStyle='#3a3440';ctx.beginPath();ctx.arc(cx,cy,r+5,0,7);ctx.fill();ctx.fillStyle='#e8e2d0';ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.fill();
 for(let i=0;i<12;i++){const a=i/12*6.28;ctx.fillStyle='#2a2a2a';ctx.fillRect(Math.round(cx+Math.cos(a)*r*.84)-1,Math.round(cy+Math.sin(a)*r*.84)-1,i%3?2:3,i%3?2:3)}
 const hm=(7+3/60)/12*6.28-1.57,mm=3/60*6.28-1.57;ctx.strokeStyle='#1a1a1a';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+Math.cos(hm)*r*.5,cy+Math.sin(hm)*r*.5);ctx.stroke();ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+Math.cos(mm)*r*.78,cy+Math.sin(mm)*r*.78);ctx.stroke();
 ctx.strokeStyle='rgba(255,255,255,.75)';ctx.lineWidth=1;for(const[a,b,c2,d]of[[-.2,-.6,.3,.1],[.3,.1,.7,.2],[.3,.1,.1,.6],[-.2,-.6,-.6,-.3]]){ctx.beginPath();ctx.moveTo(cx+a*r,cy+b*r);ctx.lineTo(cx+c2*r,cy+d*r);ctx.stroke()}
 ctx.fillStyle='rgba(40,30,30,.35)';ctx.fillRect(cx-r,cy+r*.2,r*2,r*.8);text('07:03',cx,cy+r+10,'#e8e2d0',1,'c');vign(w,h,.6)};
PN.monster=(t,w,h)=>{grad(w,h,'#1a0208','#000');if(!PN.monster.img)PN.monster.img=bigText('MONSTRO.',3,RMP('#ffd8e0','#ff4a6a','#a01a34','#4a0a14'));const im=PN.monster.img,sc=Math.max(1,Math.floor(w*.8/im.width)),x=Math.round(w/2-im.width*sc/2),y=Math.round(h/2-im.height*sc/2);ctx.drawImage(im,x+(t<10?rnd(-2,2):0),y,im.width*sc,im.height*sc);
 const k=Math.min(1,Math.max(0,(t-16)/20));if(k>0){ctx.strokeStyle='#ffffff';ctx.lineWidth=1;const cx=w/2+6,cy=h/2;for(let i=0;i<9;i++){const a=i*.7+.3;ctx.beginPath();ctx.moveTo(cx,cy);let px=cx,py=cy;for(let s=1;s<=4;s++){px+=Math.cos(a+(s%2?.3:-.25))*w*.08*k;py+=Math.sin(a+(s%2?.3:-.25))*w*.05*k;ctx.lineTo(px,py)}ctx.stroke()}ctx.fillStyle='rgba(0,0,0,.5)';ctx.fillRect(Math.round(cx)-1,Math.round(cy)-1,3,3)}vign(w,h,.6)};
// O raio de interação permite iniciar o gesto de qualquer lado.
// O contato termina no mesmo par de poses, espelhado conforme a aproximação.
const Despedida=(()=>{
 const frames=143;
 function reset(sc){
  sc.touchK=0;sc.approach=null;P.pose=null
 }
 function join(sc){
  const h=sc.haru;
  if(!sc.approach){
   const side=P.x<h.x?-1:1;
   sc.approach={x:P.x,y:P.y,side};
   h.face=P.face='s';h.flip=side<0;P.flip=side>0;
   P.stun=0;P.sq=0;P.moving=false
  }
  const a=sc.approach,k=++sc.touchK,u=clamp(k/64,0,1),f=u*u*(3-2*u);
  P.x=lerp(a.x,h.x+16*a.side,f);P.y=lerp(a.y,h.y+1,f);
  P.moving=k<64&&dist(P.x,P.y,h.x+16*a.side,h.y+1)>.8;
  if(P.moving)P.anim++;
  P.pose=k<65?null:'toque'+Math.round(9*clamp((k-65)/72,0,1));
  h.pose=k>126?'repouso':'acolher';
  if(k===48||k===108)sfx.heart();
  if(k>66&&!RM&&k%24===0)shake(.38,4);
  ZM.tx=(P.x+h.x)/2;ZM.ty=(P.y+h.y)/2-20;
  WP.progress=k/frames;
  return k>=frames
 }
 function gesture(sc){
  const h=sc.haru,near=dist(P.x,P.y,h.x,h.y)<36;
  if(!near){
   if(WP){WP=null;reset(sc);zoomReset(12);obj('Vá até Haru')}
   return false
  }
  if(!WP){
   zoomTo(2,(P.x+h.x)/2,h.y-19,18,.55);
   obj('');
   wprompt('atk',()=>({x:(P.x+h.x)/2,y:Math.min(P.y,h.y)+2}),'SEGURE');WP.progress=0
  }
  if(inp.h('atk'))return join(sc);
  if(sc.approach){
   reset(sc);P.moving=false;h.pose='acolher';WP.progress=0
  }
  h.face='s';h.flip=P.x<h.x;
  ZM.tx=(P.x+h.x)/2;ZM.ty=(P.y+h.y)/2-20;
  return false
 }
 return {gesture}
})();
SCN.epi={enter(a={}){resetPlayerFlags();const sc=this;sc.back=!!(a.back||a.reunion);sc.reunion=a.reunion;sc.yui=null;sc.tear=null;sc.exhaustion=0;sc.focus=null;sc.noBack=false;sc.mapW=AR.W;sc.mapH=AR.H;sc.bounds={x:12,y:168,w:536,h:154};sc.solids=[{x:217,y:143,w:126,h:43},{x:244,y:186,w:72,h:8}];sc.crack=0;sc.free=false;sc.rising=false;sc.witnesses=[];sc.crater=true;sc.hz=[];sc.rings=[];
  P.eyesV=true;P.pose='fist';P.dirty=true;P.x=280;P.y=262;P.face='d';P.hpMax=100;P.hp=Math.max(P.hp,30);P.weapon=false;
  sc.haru=mk('haru',104,228,{pose:'crouch',v:'f'});sc.lu=mk('lucios',-24,320);sc.ji=mk('jinichi',440,224,{lie:true});sc.actors=[P,sc.haru,sc.lu,sc.ji];sc.props=arenaProps();
  sc.clock={x:420,y:216,seen:!!shibuya().sawClock};sc.page={x:150,y:300,got:G.col.pages.includes(4)};sc.heli=[{x:-80,y:30,v:.5},{x:600,y:12,v:-.35}];sc.smoke=1;
  sc.fenda=null;sc.touchK=0;sc.approach=null;sc.lastStep=false;sc.goodbye=false;sc.baseHint='';sc.depart=false;G.hud=true;camSnap(sc,280,230);
  if(a.fenda&&G.practice){
   Object.assign(P,{x:81,y:214,pose:null,eyesV:false,necro:true,hp:32,hpMax:45,ten:0});
   Object.assign(sc.haru,{x:62,y:214,v:'c',shiver:true});
   Object.assign(sc.lu,{x:187,y:221});sc.ji.lie=false;sc.depart=true;sc.smoke=.25;
   sc.ints=[];c1Aftermath(sc);sc.ints=null;camSnap(sc,sc.lu.x,196);G.fade=0;MUS.state('sad',2);A.loop('siren');
   sc.leave();return
  }
  sc.vista=false;sc.run(a.panorama)},
 async run(panorama){const sc=this;G.cut=true;if(!sc.back){
  if(panorama){Rescaldo.prepare();G.fade=1;await wait(15);await Rescaldo.panorama(sc)}
  await wait(50);
  P.pose=null;setFacing(P,-1,0);sfx.heart();await wait(18);
  await say('haru','— Shin?','worry');
  sfx.thud();P.pose='reach';await wait(20);
  await narr('Shin tentou fechar a mão duas vezes. Os dedos não se mexeram.');
  P.eyesV=false;P.pose=null;P.lie=true;P.lieR=-Math.PI/2;sfx.scream();shake(4,17,0,1);
  await wait(21);sfx.thud();shake(2,8,0,1);
  P.necro=true;G.status='RECIBO DA TENSÃO';P.hpMax=45;P.hp=Math.min(P.hp,45);P.dot=true;P.ten=0;P.risk=70;flash('#7a2f8c',.36);
  MUS.state('ruin',1);await zoomTo(3,P.x,P.y-8,24,.75,'30,0,40');await narr('Uma linha violeta correu do pulso até o ombro.');
  sfx.violet(.6);shake(1.5,10);await narr('Os dois braços estavam necrosados.');await zoomReset(14);
  sc.rising=true;hint(TOUCH?'USE O ANALÓGICO PARA LEVANTAR':'MOVA-SE PARA LEVANTAR');let mv=0;await until(()=>{if(inp.h('left')||inp.h('right')||inp.h('up')||inp.h('down'))mv++;return mv>20});sc.rising=false;hint('');P.lie=false;P.lieR=null;P.pose=null;sfx.hurt();shake(2,10);
  }else{
   const saved=sc.reunion;
   Object.assign(P,{x:saved?.x??501,y:saved?.y??224,pose:null,eyesV:false,necro:true,dot:true,hpMax:45,hp:clamp(saved?.hp??sc.returnHP??30,1,45)});
   G.status='RECIBO DA TENSÃO';Object.assign(sc.lu,{x:306,y:212});camSnap(sc,P.x,P.y);G.fade=1;fadeTo(0,14)
  }
  MUS.state('explore',2);A.loop('siren');sc.siren=.4;walkTo(sc.lu,306,212,1.4);sc.speedMul=.7;G.cut=false;sc.free=true;sc.depart=false;
  obj('Procure os colegas ou fale com Lúcios');sc.ints=[{x:sc.clock.x,y:sc.clock.y+10,r:20,label:'Relógio do colégio',fn:()=>sc.seeClock()},{x:sc.page.x,y:sc.page.y,r:16,label:'Folha chamuscada',off:sc.page.got,fn:()=>sc.takePage()},{a:sc.lu,r:28,label:'Falar com Lúcios',keep:true,fn:async()=>{
   if(await choose(['Ouvir Lúcios e partir','Procurar os colegas'],'Sair de Meiryo encerra a busca.')){
    G.cut=false;return
   }
   sc.remember();sc.depart=true
  }}];
  c1Aftermath(sc);
  const s=shibuya();
  if(s.left2B||s.helped2B){
   sc.yui=npcObj(sc,Moradores.key(76),168,251,{dirty:true,face:'s'});
   sc.ints.push({a:sc.yui,r:24,label:'Falar com Yui',fn:async()=>{
    if(s.yuiTalk)return say(sc.yui.id+':YUI','— Eu fico com a professora. Pode ir.');
    await say(sc.yui.id+':YUI',s.helped2B?'— Você me esperou na porta, mesmo com a sala caindo.':'— A Mori voltou por mim. Ela disse que você avisou.');
    await say(sc.yui.id+':YUI','— Shin, olha a sua mão... Posso fechar o zíper da sua bolsa?');
    await narr('Yui fechou a bolsa e prendeu a alça no ombro dele.');
    s.yuiTalk=true;sc.exhaustion=0;
    if(s.helped2B){
     await say(sc.yui.id+':YUI','— Passei a alça por baixo do seu outro braço. Assim ela não escorrega.');
     toast('Bolsa ajustada · menos tropeços')
    }
   }})
  }
  sc.remember();
  Campus.link(sc,[542,219,14,0],'Voltar ao pátio',()=>{sc.returnHP=P.hp;Campus.goTo('court',Campus.gate,'ash')});
  await until(()=>sc.depart);sc.free=false;sc.ints=null;G.cut=true;obj('');hint('');
  sc.ji.lie=false;await walkTo(sc.lu,P.x-26,P.y+4,.9);sc.lu.face='s';sc.lu.flip=false;P.face='s';P.flip=true;
  if(shibuya().phoneBack)await narr(shibuya().roof==='photo'?'Shin tentou guardar a foto no bolso. Os dedos já não fechavam.':'O celular vibrou. Shin só percebeu pelo som.');
  if(shibuya().kuBye)await say('hakkai','— Dezenove. O Kuro conseguiu tirar dezenove.','pain');
  await say('lucios','— Isso nos seus braços, garoto, é o recibo.','cold');
  await say('hakkai','— Q-Que... porra é essa... em mim?','pain');
  await say('lucios','— Um Voto de Sacrifício. Sua alma fez um acordo com a realidade.','cold');
  await say('lucios','— Seus braços, em troca de poder. O Núcleo aceitou.','n');
  await say('hakkai',s.metPair?'— Lúcios... como você sabia que ia acontecer?':'— Quem... quem são vocês?','pain');
  await say('lucios',s.metPair?'— Eu senti o chão vibrar no saguão. Achei que ainda dava tempo de esvaziar a escola.':'— O tempo de apresentações acabou.','cold');sc.siren=1;
  await say('lucios','— O exército está vindo. E os coletores das outras Nações.','angry');await say('lucios','— Vão caçar qualquer um que estava perto de você.','cold');

  const h=sc.haru;h.pose=null;h.v='d';h.face='s';h.flip=false;sc.focus={x:150,y:230};
  await zoomTo(2,h.x,h.y-16,20,.5);await narr('Haru. De pé. Coberta de poeira.');await narr('Viva.');
  await say('haru','— ...Shin?','worry');walkTo(h,h.x+10,h.y+2,.5);await narr('Um passo. O mesmo de todas as manhãs.');await wait(30);
  await zoomTo(3,h.x,h.y-18,10,.7,'10,0,20');h.v='df';h.shiver=true;await narr('Então viu os braços.');sfx.heart();await wait(40);h.shiver=false;await zoomReset(14);
  sc.focus=null;G.cut=false;obj('Vá até Haru');
  await until(()=>dist(P.x,P.y,h.x,h.y)<70);G.cut=true;obj('');
  await say('hakkai','— Haru...','pain');walkTo(h,h.x-10,h.y,.5);h.v='df';
  await say('haru','— O que... o que você é?','fear');
  await say('hakkai','— Eu não queria que você morresse.','cry');
  await say('haru','— Aquela luz não é humana!','fear');
  await say('hakkai','— Haru, sou eu! Por favor!','cry');move(P,-6,0,sc);sfx.hurt();shake(2,10);P.stun=20;
  await say('haru','— Não chega perto!','fear');await zoomTo(2,P.x,P.y-24,8,.6,'30,0,10');await say('haru','— Você é um monstro igual àquilo!','fear');
  walkTo(h,62,214,.9);await wait(30);h.pose='crouch';h.shiver=true;
  sfx.glass();shake(3,10,1,0);await banner('MONSTRO.',60,true);sfx.snap();await zoomReset(12);
  await walkTo(sc.lu,P.x+18,P.y+2,1.2);sc.lu.face='s';sc.lu.flip=true;
  await say('lucios','— Deixa, moleque. Pra ela, você virou uma arma.','cold');
  await say('lucios','— Se ficar, o governo prende você e apaga ela.','cold');await say('lucios','— Se vier, ela vive achando que foi um pesadelo.','cold');
  {const sv=progView();if(sv.saved>=sv.savedT)await say('lucios','— Os três que você tirou de lá vão viver. Ela também, se você for.','n');else if(sv.saved>0)await say('lucios','— Os que você tirou de lá vão viver. Ela também, se você for.','n');else await say('lucios','— Daqueles três, ainda não tenho notícia. A Haru tá viva.','cold')}
  await say('lucios','— Se quer proteger a Haru, precisa partir.','angry');
  const c=await choose(['Perguntar pelos colegas','Pedir um instante com Haru'],'Antes de partir');
  s.farewell=c===0?'friends':'haru';
  if(c===0&&s.yuiTalk)await say('lucios','— A menina que te ajudou com a bolsa chegou à ambulância. Ela está com a professora.','n');
  else if(c===0)await say('lucios',progView().saved?'— Os que saíram com vida precisam que você suma daqui.':'— Não dá mais pra voltar àquele corredor.','cold');
  else await say('lucios','— Um instante. Eu vigio a entrada.','n');
  if(s.children&&s.farewell==='friends')await narr('Do outro lado do portão, Mei e Riku esperavam juntos na faixa.');
  sc.focus={x:h.x+16,y:h.y};h.shiver=false;h.face='s';h.flip=P.x<h.x;
  await zoomTo(1.8,h.x,h.y-16,18,.48);h.pose='slump';await wait(13);
  h.pose='acolher';h.v='dc';await say('haru','— Shin… aqui.','cry');
  await zoomReset(15);sc.focus=null;
  P.dot=false;sc.goodbye=true;G.cut=false;obj('Vá até Haru');
  await until(()=>Despedida.gesture(sc));
  WP=null;sc.approach=null;sc.goodbye=false;G.cut=true;G.hud=false;obj('');
  await zoomTo(3,(P.x+h.x)/2,h.y-19,20,.7,'20,0,30');
  await narr('Ela fechou os olhos.');await narr('Ele só tocou o rosto dela.');

  await say('hakkai','— Desculpa, Haru.','sadsmile');await say('hakkai','— Eu te amo. Sempre amei.','sadsmile');
  MUS.state('sad',2);h.pose='segurar';await narr('A mão dela tocou a dele. Uma última vez.');
  await say('haru','— Shin... não vai...','cry');
  await Promessa.despedida(s);
  await narr('Ele sorriu. Sem vida.');
  await say('hakkai','— Fica viva.','sadsmile');
  await wait(18);
  for(let i=8;i>=0;i--){P.pose='toque'+i;if(i===5)h.pose='acolher';await wait(3)}
  P.pose=null;await zoomReset(16);h.pose='crouch';h.v='c';
  await sc.leave()
 },
 async leave(){
  const sc=this,h=sc.haru;
  await Fenda.open(sc);
  G.cut=false;obj('Siga para a direita até a fenda');sc.noBack=true;sc.speedMul=.37;sc.sobT=0;
  const echoes=Promessa.ecos(shibuya());let ei=0;
  await until(()=>{if(ei<echoes.length&&P.x>132+ei*80){bark(echoes[ei][0],echoes[ei][1],134);ei++}return P.x>=346});
  G.cut=true;obj('');sfx.sob();await wait(20);await say('haru','— SHIN!','cry');await wait(30);await narr('Ele parou.');await wait(50);await narr('Não se virou.');await wait(30);G.cut=false;sc.noBack=false;sc.lastStep=true;obj('Aproxime-se da luz no chão');
  await until(()=>dist(P.x,P.y,Fenda.x,Fenda.y)<24);sc.lastStep=false;G.cut=true;obj('');
  setFacing(P,1,0);
  await zoomTo(3,P.x,P.y-23,24,.75,'10,0,20');sc.tear=0;await wait(14);await narr('Uma lágrima cortou a poeira.');await wait(30);await zoomReset(16);

  await Fenda.finish(sc);
  sc.focus={x:h.x,y:h.y};await zoomTo(3,h.x,h.y-16,40,.8,'10,0,20');await wait(40);await say('haru','— ...Depois da aula.','cry');await wait(40);await zoomReset(30);G.hud=false;A.stop('siren');sc.siren=0;await fadeTo(1,60);
  await banner('Shin Hakkai deixou de existir em Shibuya.',190);
  await banner('Agora, restava apenas a guerra.',190,true);c1ToC2()},
 remember(){
  if(this.free)saveCk('epi',{reunion:{x:P.x,y:P.y,hp:P.hp}})
 },
 async seeClock(){this.clock.seen=true;shibuya().sawClock=true;this.focus=this.clock;await zoomTo(3,this.clock.x,this.clock.y,20,.6);await narr('O relógio do colégio. Parado.');await narr('Os ponteiros pararam antes da primeira aula.');await zoomReset(14);this.focus=null},
 async takePage(){this.ints[1].off=true;this.page.got=true;await narr('Outra página do livro de contos.');gotPage(4)},
 onBack(){if(++this.sobT%80===1)sfx.sob()},
 update(){const sc=this;if(!sc.approach)updPlayer(sc);updActors(sc);
  if(sc.fenda?.hold){setFacing(sc.lu,1,0);setFacing(sc.ji,-1,0)}
  updInts(sc);const f=sc.focus||P;camFollow(sc,f.x,f.y-30,.08);
  if(sc.tear!=null&&sc.tear<62)sc.tear++;
  if(sc.noBack&&!G.cut&&inp.h('left'))hint('NÃO OLHE PARA TRÁS.');
  if(sc.noBack&&!G.cut&&P.x>195&&P.x<322&&P.y<197)hint('Desça para contornar a cratera');
  if(sc.free){if(inp.p('atk')&&!sc.near){addWord('OS BRAÇOS NÃO RESPONDEM',P.x,P.y-54,'#e5b8ff');sfx.fizzle();P.risk=Math.min(100,P.risk+2)}if(P.moving&&!G.cut&&!P.stun&&++sc.exhaustion>=(shibuya().yuiTalk&&shibuya().helped2B?420:255)){sc.exhaustion=0;P.stun=14;sfx.hurt();shake(1.5,8);addWord('TROPEÇOU',P.x,P.y-50,'#cfd6e4')}}
  for(const hl of sc.heli){hl.x+=hl.v;if(hl.x>720)hl.x=-120;if(hl.x<-140)hl.x=700}if(G.t%50===0&&sc.siren)sfx.heli();
  sc.smoke=Math.max(.25,sc.smoke-.0008);if(G.t%3===0)ash();if(sc.noBack&&G.t%140===0)sfx.sob()},
 draw(){const sc=this;worldBegin();drawArena(sc);if(sc.lastStep)Fenda.guide();if(sc.free)drawAccess.side(sc,219,true,'PÁTIO');Fenda.draw(sc.fenda);
  ctx.save();ctx.translate(sc.clock.x,sc.clock.y);ctx.rotate(-.35);ctx.fillStyle='#3a3440';ctx.beginPath();ctx.arc(0,0,9,0,7);ctx.fill();ctx.fillStyle='#d8d2c0';ctx.beginPath();ctx.arc(0,0,7,0,7);ctx.fill();ctx.strokeStyle='#1a1a1a';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(2,-4);ctx.moveTo(0,0);ctx.lineTo(1,-6);ctx.stroke();ctx.restore();
  if(!sc.page.got){ctx.drawImage(P2.page,sc.page.x-7,sc.page.y-14);ctx.globalCompositeOperation='lighter';glow(sc.page.x,sc.page.y-8,10,'#fff6c8',.4);ctx.globalCompositeOperation='source-over'}
  sortDraw(sc.actors,sc.props);Fenda.traveller(sc.fenda);c1Ruins(sc);
  if(sc.tear!=null&&sc.tear<62){
   const t=sc.tear,u=Math.max(0,t-37),x=Math.round(P.x)+3+Math.min(2,Math.floor(t/15));
   const y=Math.round(P.y)-21+((G.t>>5)&1)+Math.min(4,Math.floor(t/9))+Math.min(17,Math.round(u*u*.036));
   LUZ.px(x,y-1,1,2,'#9bdfff');LUZ.px(x,y,1,1,'#f8fffe');
   if(t>28&&t<39)glow(x,y,4,'#bbffff',.43)
  }
  if(sc.free&&sc.yui&&!shibuya().yuiTalk)c1Cue(sc.yui.x,sc.yui.y-47);
  if(sc.free&&!G.cut)Missoes.marker(sc.lu,'!');
  drawPts();
  const L=[{x:280,y:252,r:110,a:.7,c:'#7d22c0',ca:.15}];if(!P.hidden)L.push({x:P.x,y:P.y-20,r:60,a:.5});if(P.necro&&!P.hidden)L.push({x:P.x,y:P.y-20,r:30,a:.6,c:'#b45cff',ca:.25});Fenda.lights(sc.fenda,L);
  for(const hl of sc.heli){const bx=hl.x+Math.sin(G.t*.02+hl.y)*60;L.push({x:bx,y:240,r:40,a:.7,c:'#e8f0ff',ca:.12})}
  lighting('rgba(14,8,30,.55)',L);
  for(const hl of sc.heli){const x=Math.round(hl.x),y=hl.y;ctx.fillStyle='#0a0810';ctx.fillRect(x-8,y,16,5);ctx.fillRect(x+6,y+1,10,2);ctx.fillRect(x-12,y-2,24,1);ctx.fillStyle=(G.t>>3)&1?'#ff3b2f':'#2a0a0a';ctx.fillRect(x-8,y+5,1,1);const bx=hl.x+Math.sin(G.t*.02+hl.y)*60;ctx.globalAlpha=.07;ctx.fillStyle='#e8f0ff';ctx.beginPath();ctx.moveTo(x-2,y+5);ctx.lineTo(x+2,y+5);ctx.lineTo(bx+30,250);ctx.lineTo(bx-30,250);ctx.fill();ctx.globalAlpha=1}
  if(sc.goodbye&&WP)drawWP();
  viewBegin();if(sc.siren){ctx.globalAlpha=(.1+.06*Math.sin(G.t*.15))*sc.siren;ctx.fillStyle=(G.t>>4)%2?'#ff2a2a':'#2a6aff';ctx.fillRect(0,0,VIEW.w,VIEW.h);ctx.globalAlpha=1}fogLayer(G.t*.15,VIEW.h*.6,.18*sc.smoke+.05)}};

/* fim do Capítulo 1: só o cartão do próximo capítulo, sem menu; o progresso segue */
async function c1ToC2(){if(G.practice&&shibuya().demo){go('title');return}G.prog.c1done=1;G.hud=false;G.cut=true;MUS.stop(1.5);await fadeTo(1,50);await wait(30);sfx.beat&&sfx.beat(4);await banner('CAPÍTULO 2',160,true);await wait(20);startC2()}
function showEnd(){const s=G.stats,t=Math.round((performance.now()-s.start)/1000);MUS.play('sad');
 const V=progView(),rows=[['TEMPO',Math.floor(t/60)+'M '+String(t%60).padStart(2,'0')+'S'],['NÍVEL',V.lv],['COLEGAS SALVOS',V.saved+'/'+V.savedT],['MEMÓRIAS',V.mem+'/'+V.memT],['CONTOS DE NINAR',V.pages+'/'+V.pagesT],['PULSO EXPONENCIAL','×'+(s.voto||1)],['ESQUIVAS PERFEITAS',s.perfect],['QUEDAS',s.deaths]];
 G.hud=false;
 openMenu({title:'CAPÍTULO 1 CONCLUÍDO',sub:'A GUERRA COMEÇOU',stats:rows,items:[{t:'CAPÍTULO 2 ▸',fn:()=>startC2()},{t:'REJOGAR',fn:()=>start()},{t:'REJOGAR A LUTA',fn:()=>{newPlayer();G.stats=newStats();go('corridor',{retry:true,noCk:true})}},{t:'MEMÓRIAS E CÓDICE',fn:()=>gallery(showEnd)},{t:'TÍTULO',fn:()=>go('title')}]})}

