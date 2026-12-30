/* A ruptura. Cada porta conserva seu estado quando se volta de outro andar. */
const Rupture=(()=>{
 const box=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),w,h)};
 // A luz vem da rua. A asa e os prédios ficam sempre atrás dos quatro caixilhos.
 const glass=[22,76,302,356];
 function cover(t,x){
  if(!t)return 0;
  const d=t-39-(x-22)*.134;
  return clamp(Math.min(d/11,(47-d)/15),0,1)
 }
 function panes(sc){
  const t=sc.flyover,{round:R,sin}=Math;
  for(const x of glass){
   const shade=cover(t,x),out=R((x-22)*.134),u=t-39-out;
   ctx.save();ctx.beginPath();ctx.rect(x,10,40,34);ctx.clip();
   box(x,10,40,34,'#da8967');box(x,10,40,14,'#9a5360');box(x,10,40,8,'#623959');
   for(let i=0;i<5;i++)box(x+(i*23+x)%42-6,13+i*3,14,1,'#ffc283');
   box(22,20,374,1,'#efb283');
   // A borda de cada rêmige só atravessa o pedaço de céu visível.
   if(u>-5&&u<51){
    for(let j=0;j<40;j++){
     const z=u-j*.134,dy=R(9+Math.min(z*3.1,(45-z)*2.5,34)-((j+x)>>3)%3);
     if(dy>10){
      box(x+j,10,1,dy-9,'#f6bb67');
      box(x+j,10,1,dy-10,'#48243e');
      box(x+j,10,1,Math.max(0,dy-14),'#211936')
     }
    }
   }
   for(let i=0;i<7;i++){
    const a=x+i*7-2,y=30+((x*7+i*17)%9);
    box(a,y,7,16,'#593952');box(a,y,6,1,'#a26159');
    box(a+1,y+2,2,1,'#ffb864');box(a+4,y+2,1,1,'#c1775e')
   }
   for(let i=0;i<3;i++){
    const a=x+((i*11+Math.floor(t*.6))%40);
    box(a,36-((i*13+Math.floor(t*.33))%26),2,1,'#ffcd75')
   }
   for(let j=0;j<22;j++)box(x+10-Math.floor(j/2),11+j,2,1,'#ffdbb01e');
   ctx.restore();
   box(x,26,40,2,'#322437');box(x+19,10,2,34,'#322437');box(x+21,10,1,34,'#f2b58b69');
   box(x-2,45,44,2,'#604a4e');box(x-2,44,44,1,shade>.65?'#93746b':'#ffcf99');
   // Frestas de luz seguem a perspectiva dos batentes e perdem intensidade no piso.
   for(let j=0;j<46;j+=2){
    ctx.globalAlpha=(1-shade)*.17*(1-j/46);
    const dx=R((210-x)*.002*j);
    for(let i=0;i<2;i++)box(x+dx+i*21,47+j,18,2,'#ffd28e')
   }
   ctx.globalAlpha=1
  }
 }
 async function crossing(sc){
  A.stop('drone');sc.flick=0;sc.flyover=1;sc.panGlass=true;
  for(const a of sc.cls)if(!a.hidden)a.face='u';
  P.face='u';sc.teacher.face='u';
  await wait(29);A.sweep(-.95,.95,1.42,550,.36);
  await wait(21);sfx.knock();if(!RM)shake(.95,13,1,0);
  await wait(38);A.sweep(.35,.94,.57,1130,.13);
  await wait(39);sc.flyover=0;
  await narr('Então, silêncio. Nem os carros.')
 }
 function clear(sc){
  if(Incendio.near(sc)||sc.rescuing){toast('Afaste as criaturas primeiro');return false}
  P.atkT=0;return true
 }
 function unlock(sc,d){
  const s=shibuya(),x=d.x+21;if(d.who==='st1')s.beamOpen=true;
  if(d.who==='st2'){
   s.studioOpen=true;
   const it=Campus.task(sc,x,111,'Entrar em Artes',async()=>{
    if(!clear(sc))return;
    c1Save();await walkTo(P,x,94,2);await fadeTo(1,13);go('studio')
   });
   d.access=it;return
  }
  if(d.who==='st3'){
   s.fuseOpen=true;
   const it=Campus.task(sc,x,113,'Religar o painel da 2-B',async()=>{
    if(!clear(sc))return;
    const notes=['Grave','Médio','Agudo'];
    await say('st3:SOUTA','— A trava é elétrica! Primeiro a chave do som mais baixo. A mais alta é a última!');
    for(let i=0;i<3;i++){
     if(s.breakers||s.radio||s.map){
      const skip=await choose(['Repetir a sequência anotada','Sair'],'Grave, médio, agudo. Shin reconheceu os fios.');
      if(skip)return;
      d.step=0;for(const f of [330,440,660]){d.step++;A.tone(f,.22,'sine',.1);await wait(16)}
      break
     }
     const order=[2,0,1],j=await choose([...order.map(n=>notes[n]),'Sair'],'Disjuntor '+(i+1)+' de 3');
     if(j===3)return;
     A.tone([330,440,660][order[j]],.22,'sine',.09);
     d.step=i+1;if(order[j]!==i){d.step=0;sfx.fizzle();await say('st3:SOUTA','— Caiu de novo. Grave, médio, agudo. Tenta mais uma vez.');return}
    }
    it.off=true;sfx.ok();d.saved=true;
    if(c1Rescue('st3'))gainXP(25,x,75);
    c1Save();corObj();
    const a=npcObj(sc,'st3',x,106,{dirty:true});await walkTo(a,x-23,146,1.3);
    await say('st3:SOUTA',s.radio?'— Essa era a frequência do rádio. Você também ouviu, né?':'— Vou ligar o alto-falante. Se o teto ceder de novo, eu te aviso!');
    walkTo(a,-24,180,1.6).then(()=>a.hidden=true)
   });return
  }
  if(d.who==='st1'&&!s.given){
   d.knocks=0;
   const it=Campus.task(sc,x,114,'Bater duas vezes nos escombros',async()=>{
    if(!clear(sc))return;
    sfx.thud(.7);d.knocks++;d.ping=26;
    if(d.knocks===1){it.label='Bater mais uma vez';await wait(12);return}
    it.off=true;await wait(16);sfx.thud(.36);await wait(14);sfx.thud(.36);
    await say('st1:REN','— Tô embaixo da viga! Fica aqui e levanta devagar.');
    student(sc,d)
   });return
  }
  student(sc,d)
 }
 function student(sc,d){
  const a=npcObj(sc,d.who,d.x+21,112,{face:'d',pose:'crouch',shiver:true});
  a.door=d;sc.studs.push(a);bark('st1',shibuya().given?'— Duas batidas! Shin, aqui!':'— Um pouco mais... segura!',135)
 }
 function restore(sc){
  for(const d of sc.doors){
   if(!d.saved&&(d.who==='st1'&&shibuya().beamOpen||d.who==='st2'&&shibuya().studioOpen||d.who==='st3'&&shibuya().fuseOpen)){
    d.open=true;unlock(sc,d)
   }
  }
 }
 function knock(sc){
  const d=sc.doors[0];if(d.ping)d.ping--;
  if(!d.saved&&!G.cut&&Math.abs(P.x-351)<133&&(G.t%180===10||G.t%180===26)){
   sfx.thud(.36);d.ping=18
  }
 }
 function detail(sc){
  const [ren,nao,souta]=sc.doors;
  if(ren.ping)for(const side of [-1,1])for(let i=0;i<3;i++)
   box(351+side*(23+i*3+(18-ren.ping)*.35),70+i*3,2,4,'#ffedac');
  if(!ren.saved)for(let i=0;i<4;i++)ctx.drawImage(PROP.chunk[i],326+i*10,93-i%2*5);
  if(!nao.saved&&nao.open){glow(563,87,52,'#ff6021',.46);if((G.t>>3)&1)box(552,87,2,5,'#ffd390')}
  box(793,60,22,29,'#272131');box(795,62,18,25,'#58606c');
  for(let i=0;i<3;i++){
   box(797+5*i,69,4,13,'#252235');box(797+5*i,souta.saved||i<souta.step?70:77,4,4,'#c5c2bf');
   box(797+5*i,65,3,2,souta.saved||i<souta.step?'#72f6ab':(G.t>>4)&1?'#ff744e':'#763942')
  }
 }
 function collapse(sc){
  if(sc.room!=='ala_b'||!G.prog.haruExit||G.cut)return;
  const s=shibuya(),warn=s.roof==='dream'?94:69;
  for(const x of [837,428]){
   const key='fall'+x;
   let f=sc.collapses.find(v=>v.x===x);
   if(!f&&(s[key]||Math.abs(P.x-x)<102)){
    const y=184;
    f={x,y,t:s[key]?0:warn};sc.collapses.push(f);
    if(f.t){sfx.rubble();bark('haru',s.roof==='dream'?'— Shin! Duas vezes. O teto! Pela parede!':'— O teto! Encosta na parede!',100)}
   }
   if(!f||f.done)continue;
   if(f.t>0){
    f.t--;if(f.t%4===0)part({x:x+rnd(-40,40),y:70,vx:.02,vy:2,l:49,L:49,c:'#c09072',s:2,g:.012});
    if(f.t)continue;
    shake(4,12);sfx.rubble();chunks(x,f.y,19);
    if(Math.abs(P.x-x)<43&&Math.abs(P.y-f.y)<22){
     P.y=P.y<f.y?155:215;hurt(8,x,f.y)
    }
   }
   f.done=true;if(!s[key]){s[key]=true;c1Save()}sc.solids.push({x:x-38,y:f.y-8,w:76,h:18})
  }
 }
 function warning(sc){
  for(const f of sc.collapses){
   const {x,y,t}=f;
   if(t){box(x-40,y-9,80,18,'#23152d65');for(let i=0;i<7;i++)box(x-36+11*i,y-61+(i*7+G.t*2)%53,2,3,'#fdc178')}
   else for(let i=0;i<7;i++){const im=PROP.chunk[i%5];ctx.drawImage(im,x-43+11*i,y+8-im.height-i%2*6)}
  }
 }
 function mark(h){
  const s=shibuya(),list=s.scars??=[];
  list.push([h.k,Math.round(h.x),Math.round(h.y),h.w||h.r]);if(list.length>16)list.shift()
 }
 // Reaproveita uma única superfície. Um impacto novo ou a restauração
 // de um ponto de retorno trocam a última marca ou a lista inteira.
 let damageLayer,previous,tail,crater,amount;
 function scars(sc){
  const marks=shibuya().scars,tip=marks?.at(-1);
  if(!marks?.length&&!sc.crater)return;
  if(!damageLayer)damageLayer=mkC(560,205)[0];
  if(previous!==marks||tail!==tip||crater!==sc.crater||amount!==marks?.length){
   previous=marks;tail=tip;crater=sc.crater;amount=marks?.length;
   inner(damageLayer,()=>{ctx.clearRect(0,0,560,205);ctx.save();ctx.translate(0,-125);
    scorch(marks,crater);ctx.restore()
   },0)
  }
  ctx.drawImage(damageLayer,0,125)
 }
 function scorch(marks,deep){
  for(const [k,x,y,w] of marks||[]){
   if(k==='lane'){
    for(let j=0;j<7;j++)box(x+5+j*(w-12)/7,y+j*4,Math.floor(w/7),210,'#25162681');
    for(let j=0;j<34;j++)box(x+(j*23)%w,y+(j*37)%158,4+j%6,1,j%5?'#2b172ad0':'#ff805370')
   }else fracture(x,y,w*.83,false)
  }
  if(deep)fracture(280,162,81,true)
 }
 function fracture(x,y,r,deep){
  for(let i=0;i<13;i++){
   const a=i*2.4;let X=x,Y=y;
   for(let j=1;j<=5;j++){
    const u=x+Math.round(Math.cos(a)*r*j*.29+Math.sin(i*j)*6),v=y+Math.round(Math.sin(a)*r*j*.14+Math.cos(i*j)*4);
    ctx.strokeStyle=deep&&j<4?'#995391':'#2a172aed';ctx.lineWidth=j<3?3:1;
    ctx.beginPath();ctx.moveTo(X,Y);ctx.lineTo(u,v);ctx.stroke();X=u;Y=v
   }
  }
  for(let j=0;j<r*.7;j++){
   const w=Math.round(Math.sqrt(Math.max(0,r*r-j*j*2))*.61);
   box(x-w,y+(j%2?-1:1)*Math.floor(j/2),2*w,1,deep?'#21182d':'#30203299')
  }
 }
 let rack;
 function bench(){
  if(rack)return rack;
  const [cv,g]=mkC(66,38);rack=cv;
  for(const x of [6,51]){
   g.fillStyle='#252133';g.fillRect(x,3,9,35);g.fillStyle='#afa899';g.fillRect(x+1,6,3,28)
  }
  for(let i=0;i<3;i++){
   g.fillStyle='#291e30';g.fillRect(0,i*10,66,11);
   g.fillStyle='#975644';g.fillRect(2,i*10+2,62,8);g.fillStyle='#d8915a';g.fillRect(2,i*10+2,62,2);
   for(const x of [9,54]){g.fillStyle='#362538';g.fillRect(x,i*10+5,3,3)}
  }
  return rack
 }
 function relic(i,x,y){
  if(!i){ctx.drawImage(P2.page,x-7,y-15);box(x-4,y-9,6,2,'#ac4248');return}
  box(x-10,y-12,20,13,'#271c30');box(x-9,y-11,18,10,i===1?'#b36440':'#426090');
  if(i===1)for(let j=0;j<3;j++){box(x-7,y-10+j*3,14,2,'#e9b77c');box(x+5,y-10+j*3,3,2,['#579eb2','#ed8479','#f9de6a'][j])}
  else{box(x-6,y-11,2,10,'#24223c');box(x-2,y-10,8,4,'#fff3c6')}
 }
 return {crossing,panes,cover,unlock,restore,knock,detail,collapse,warning,mark,scars,bench,relic}
})();

/* O mesmo ateliê visitado antes da aula, com duas frentes de fogo alternadas. */
SCN.studio={
 enter(){
  const sc=this,R=ROOMS.club;roomProps();fitRoom(R);resetPlayerFlags();
  R.cv??=C1ENV.room_club||buildRoomBG(R.W,R.H,R.bg);
  Object.assign(sc,{mapW:R.W,mapH:R.H,bg:R.cv,actors:[P],ints:[],solids:R.solids.slice(),bounds:{x:10,y:70,w:R.W-20,h:R.H-80},spray:false,leading:false,time:0,trail:[],fires:[{x:330,y:161},{x:380,y:161},{x:426,y:161},{x:142,y:147},{x:95,y:147},{x:42,y:147}]});
  sc.props=R.props(sc);for(const p of sc.props)p.px+=R.dx;
  arriveAt([220,238,0,15]);P.dirty=true;c1Attach(sc);
  sc.nao=npcObj(sc,'st2',95,109,{dirty:true,pose:'crouch'});
  const valve=Campus.task(sc,387,82,'Abrir a água de emergência',async()=>{
   sc.spray=shibuya().spray=true;valve.off=true;sfx.glass();A.noise(.9,.1,980);shake(2,10);
   for(const f of sc.fires)burst(f.x,f.y,10,['#c0d4df','#f2e5cd'],1.8,23,2);
   obj('Ajude Nao à esquerda, nos cavaletes');bark('st2:NAO','— Shin! Aqui embaixo!',120)
  });
  const it=Campus.task(sc,95,109,'Ajudar Nao',async()=>{
   if(!sc.spray)return say('st2:NAO','— A válvula vermelha, na parede da direita! Não dá pra sair assim!');
   await say('st2:NAO',shibuya().sketch?'— A pintura... eu ia terminar hoje.':'— Minha mão tá tremendo tanto que eu não consigo segurar o pincel.');
   await say('hakkai','— Então segura minha manga. Vamos juntos.');
   it.off=true;sc.leading=true;sc.nao.pose=null;obj('Leve Nao à porta ao sul')
  },28);
  Campus.link(sc,[220,238,0,12],'Sair de Artes',()=>{
   if(sc.leading){
    if(c1Rescue('st2'))gainXP(25,P.x,P.y-40);
   sfx.ok()
   }
   go('corridor',{resume:'studio',noCk:true});
   if(sc.leading)bark('st2:NAO','— A Haru estava na 2-A! Eu vou atrás do Kuro!',180)
  });
  G.hud=true;camSnap(sc,P.x,P.y);G.fade=1;fadeTo(0,16);obj('Passe entre as chamas · válvula à direita')
 },
 onDeath(){deathMenu(this,Incendio.retry)},
 update(){
  const sc=this;updPlayer(sc);updActors(sc);updInts(sc);c1Follow(sc);
  Incendio.tick(sc);if(G.cut)return;
  if(sc.leading){
   if(P.moving)sc.trail.push([P.x,P.y]);
   const a=sc.nao;a.moving=false;
   if(sc.trail.length>12||sc.trail.length&&dist(P.x,P.y,a.x,a.y)>24){
    const [x,y]=sc.trail[0],dx=x-a.x,dy=y-a.y,l=Math.hypot(dx,dy)||1;
    const n=Math.min(l,sc.trail.length>18?2.7:1.68);
    if(Passos.toward(sc,a,x,y,n,true))sc.trail.shift()
   }
  }
  sc.time++;
  for(const f of sc.fires){
   f.t=(sc.time+(f.x<200?75:0))%150;
   if(sc.spray){
    if(sc.time%4===0)part({x:f.x+rnd(-18,18),y:39,vx:.1,vy:4,l:35,L:35,c:'#91d3df',s:1,g:.04});continue
   }
   if(f.t<74){
    if(sc.time%3===0)ember(f.x+rnd(-13,13),f.y);
    if(Math.abs(P.x-f.x)<23&&Math.abs(P.y-f.y)<10)hurt(8,f.x,f.y-6)
   }
  }
  camFollow(sc,P.x,P.y-24,.12)
 },
 draw(){
  const sc=this;worldBegin();SCENERY.draw(sc.bg,'room_club');drawAccess.sill(220,sc.mapH);
  ctx.fillStyle='#34132d60';ctx.fillRect(0,0,sc.mapW,sc.mapH);Incendio.draw(sc);
  for(const f of sc.fires){
   ctx.fillStyle='#321a29ac';ctx.fillRect(f.x-23,f.y-3,46,7);
   if(sc.spray){
    for(let i=0;i<7;i++){
     const k=(G.t*3+i*17)%115;
     LUZ.line(f.x-19+i*6,40+k,f.x-18+i*6,48+k,1,'#b5eeff',.57);
     if(k>86)LUZ.ring(f.x-18+i*6,161,1+(k-86)*.23,.28,'#bdf9ff',.56)
    }
   }else if(f.t<74){LUZ.flame(f.x-8,f.y,1);LUZ.flame(f.x+11,f.y,.79,false)}
   else if(f.t>123)LUZ.flame(f.x,f.y,.43,false)
  }
  ctx.fillStyle='#312231';ctx.fillRect(373,0,6,60);ctx.fillRect(370,30,32,37);
  ctx.fillStyle=sc.spray?'#2c8275':'#bf4439';ctx.fillRect(372,32,28,33);
  ctx.strokeStyle='#fff1be';ctx.lineWidth=2;ctx.beginPath();ctx.arc(386,48,9,0,7);ctx.moveTo(377,48);ctx.lineTo(395,48);ctx.moveTo(386,39);ctx.lineTo(386,57);ctx.stroke();
  sortDraw(sc.props,sc.actors);drawPts();
  const lit=sc.fires.filter(f=>!sc.spray&&f.t<74).map(f=>({x:f.x,y:f.y-14,r:87,a:1,c:'#ff6317',ca:.41+.06*Math.sin(G.t*.27+f.x)}));
  lighting('rgba(31,17,40,.41)',Incendio.light(sc,[...lit,{x:385,y:53,r:76,a:.66,c:'#ffba76'},{x:P.x,y:P.y-16,r:82,a:.63}]))
 }
};
