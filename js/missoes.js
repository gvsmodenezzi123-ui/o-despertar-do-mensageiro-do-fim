const Missoes=(()=>{
 const nodes=['escada470','vermelha','central','cedro','escada1570'];
 const masks=[1,7,14,28,24];
 const trip=['clinic','konbini','central','station'];
 const labels=['Último embarque','Retirar gelo','Ponte de pedra','Entregar na estação'];
 function state(){return shibuya().bairro??={leg:0,ticks:0,power:20,live:false,moves:0}}
 function board(q){return nodes.map((_,i)=>String(q.power>>i&1)).join(' · ')}
 let current,marks,leads,base;
 function refresh(){
  current=null;marks=null;leads=null;base=null
 }
 function jobs(){
  const q=shibuya();
  if(current!==q){refresh();current=q}
  return leads??=Casos.entries()
 }

 function entries(){
  const q=state(),d=q.leg===4,r=q.power===31;
  const rows=[
   {id:'trip',title:labels[0],who:56,started:q.leg>0,done:d,place:trip[q.leg],
    note:d?'A irmã de Mio embarcou. A recepção do colégio tem um kit de emergência.':[
     'Mio precisa despachar o estojo da irmã antes da partida do trem.',
     'Pegue gelo na porta do konbini. Segure '+(TOUCH?'Correr':'X')+' para correr.',
     'Passe pelo posto na ponte de pedra e confirme a passagem.',
     'Passe pelo vão sob os trilhos e entregue o estojo na porta da estação.'][q.leg],
    clue:q.attempts&&!d?'A saída da ponte tem um muro. Vire à esquerda até o vão oeste e passe sob os trilhos.':''},
   {id:'siren',title:'Antes do silêncio',who:57,started:q.live,done:r,place:q.live?nodes[q.last??0]:'orla',
    note:r?'A equipe saiu do túnel. Os alunos ouvirão o aviso da defesa civil.':q.live?'Painel   '+board(q)+'   /   Restam '+(4-q.moves)+' manobras. Acenda as cinco luzes.':'Rei perdeu contato com o pessoal do viaduto. As sirenes do rio estão mudas.',
    clue:q.live&&!r?'O primeiro relé só inverte a própria luz. Os demais invertem a sua e as vizinhas. Escolha um dos cinco ? na margem.':''},
   ...jobs()
  ];
  for(const item of rows)item.location=item.investigate?'Vãos sob os trilhos':Cidade.points.find(p=>p.id===item.place)?.name||'';
  return rows
 }
 function pins(){
  const jobsNow=jobs();
  if(marks)return marks;
  const a={...original()};
  for(const e of jobsNow)if(!e.done&&!a[e.place])a[e.place]=['?',e.title];
  Casos.extraPins(a);Passagens.pins(a);
  return marks=a
 }
 function original(){
  if(base)return base;
  const q=state(),a={school:['!',shibuya().metPair?'Voltar ao colégio':'Encontrar Haru']};
  if(q.power!==31){
   if(q.live)nodes.forEach((id,i)=>a[id]=['?','Relé '+(i+1)+' · '+(q.power>>i&1?'ligado':'desligado')]);
   else a.orla=['?','Antes do silêncio']
  }
  if(q.leg<4)a[trip[q.leg]]=['?',labels[q.leg]];
  return base=a
 }
 function save(){
  if(!cityView(G.name)||G.practice||G.replay)return;
  const sc=SCN.cidade,inside=G.name==='visita',door=inside?G.scene.door:null;
  Vida.remember(sc);
  const follow=Casos.busy()?Casos.escort:null;
  const start=follow?.home;
  saveCk('cidade',{x:start?.x??door?.x??P.x,y:start?.y??door?.land??P.y,
   target:follow?'vao599':sc.target?.id??null,room:door?.id,night:!!CidadeLuz.target})
 }
 function target(sc,id){
  sc.target=sc.points.find(p=>p.id===id)||null;sc.route=null
 }
 function postpone(sc){
  Object.assign(state(),{ticks:0,leg:0});refresh();target(sc,'clinic');save();
  toast('Mio vai esperar na clínica para a próxima saída.')
 }
 function tick(sc){
  const q=state();
  if(q.ticks&&!--q.ticks){
   q.leg=0;q.attempts=(q.attempts||0)+1;refresh();target(sc,'clinic');save();toast('O trem partiu. Volte à clínica para a próxima saída.')
  }
 }
 function near(sc){
  if(Casos.busy())return;
  const a=original(),q=state();
  return sc.points.find(p=>(q.ticks?p.id===trip[q.leg]:a[p.id])&&p.id!=='school'&&dist(P.x,P.y,p.x,p.y)<22&&Passos.clear(sc,P.x,P.y,p.x,p.y))
 }
 async function act(sc,id){
  const q=state();G.cut=true;P.moving=false;hint('');sc.chat=null;obj('');
  Casos.page=id===trip[q.leg]?0:1;
  try{
   if(id===trip[q.leg]){
    if(!q.leg){
     await Vida.voice(56,q.attempts?'O primeiro trem se foi. A moça da bilheteria pediu que minha irmã espere o próximo. Ainda dá tempo.':'A linha sul vai fechar. Minha irmã já está na estação e a insulina dela ficou aqui.');
     if(await choose(['Levar o estojo','Agora não'],'24 s até a partida. Pegue gelo no konbini, passe pela ponte de pedra e entregue na estação. Segure '+(TOUCH?'Correr':'X')+'.'))return;
     q.ticks=1440
    }else if(q.leg===1){
     toast('Gelo no estojo · atravesse a ponte de pedra')
    }else if(q.leg===2){
     toast('Estação ao sul · passe por baixo dos trilhos')
    }else if(q.leg===3){
     q.express=q.ticks>=300;
     q.ticks=0;G.prog.items.curativo+=2;gainXP(40);
     if(q.express){
      G.prog.items.onigiri++;
      await Vida.voice(51,'Ainda faltam cinco segundos. Toma meu onigiri. Você correu a cidade inteira!')
     }
     await narr('A enfermeira embarca com o estojo. Ela deixa dois curativos com você e avisa que há um kit na recepção do colégio. +40 XP.')
    }
    q.leg++;target(sc,trip[q.leg]);sfx.ok()
   }else if(q.ticks){toast('Termine a entrega antes de operar os relés.');return}
   else if(id==='orla'&&!q.live){
    await Vida.voice(57,'Tem gente trabalhando sob o viaduto. Se o rio subir, ninguém lá embaixo vai ouvir o alarme.');
    if(await choose(['Assumir o painel','Agora não'],'Acenda os cinco relés em quatro manobras. Cada um inverte a si e aos vizinhos. O primeiro está isolado e só inverte a si.'))return;
    q.live=true;target(sc,nodes[0])
   }else if(q.live&&nodes.includes(id)&&q.power!==31){
    const i=nodes.indexOf(id),change=nodes.flatMap((_,j)=>masks[i]>>j&1?[j+1]:[]);
    if(await choose(['Inverter '+change.join(' e '),'Voltar'],'Relé '+(i+1)+'   /   '+board(q)+'   (1 = ligado)   /   '+(4-q.moves)+' manobras'))return;
    q.power^=masks[i];q.moves++;q.last=i;sfx.blip();
    if(q.power===31){
     q.clean=!q.tripped;
     if(q.clean){G.prog.items.cha++;await Vida.voice(57,'Nenhuma queda de tensão. Até a bateria reserva ficou inteira. Um chá a mais pra você!')}
     gainXP(60);G.prog.items.cha++;sfx.ok();target(sc,null);
     await narr('O aviso atravessa o rio. Pelo rádio, Rei confirma que as duas equipes deixaram o túnel. Você recebe chá e 60 XP.')
    }else if(q.moves===4){
     q.tripped=true;q.power=20;q.moves=0;await narr('O disjuntor abriu. Nova tentativa com os relés 3 e 5 ligados. Só o primeiro não afeta vizinhos.')
    }else toast('Painel   '+board(q)+'   /   Restam '+(4-q.moves))
   }
  }finally{G.cut=false;refresh();releaseControls();save()}
 }
 function marker(p,sign){
  const x=Math.round(p.x),y=Math.round(p.y-46+(RM?0:2*Math.sin(G.t*.06)));
  const color=sign==='!'?'#ffd260':'#91ffe3';
  ctx.fillStyle='#16162c';ctx.fillRect(x-6,y-3,13,13);ctx.fillRect(x-4,y-5,9,17);
  ctx.fillStyle=color;ctx.fillRect(x-5,y-2,11,11);ctx.fillRect(x-3,y-4,7,15);ctx.fillRect(x-1,y+11,3,2);
  text(sign,x,y+1,'#131528',1,'c',null)
 }
 function draw(sc){
  if(Casos.measuring||sc.shot)return;
  const a=pins(),q=state();
  for(const p of sc.points){
   if(!a[p.id]||Math.abs(p.x-P.x)>145||Math.abs(p.y-P.y)>135)continue;
   if(q.ticks&&p.id!==trip[q.leg]||Casos.busy()&&p.id!==Casos.data().shelter)continue;
   if(q.live&&q.power!==31&&nodes.includes(p.id)){
    const idx=nodes.indexOf(p.id);
    ctx.fillStyle='#191b34';ctx.fillRect(p.x-8,p.y-22,16,14);
    ctx.fillStyle=q.power>>idx&1?'#8ffbca':'#f38676';ctx.fillRect(p.x-6,p.y-20,12,10);
    text(idx+1,p.x,p.y-18,'#10142c',1,'c',null)
   }
   marker(p,a[p.id][0])
  }
  if(q.ticks){
   const x=Math.round(cam.x+VIEW.w/2),y=Math.round(cam.y)+5;
   ctx.fillStyle='#12172ce0';ctx.fillRect(x-72,y,144,13);
   text(Math.ceil(q.ticks/60)+'s  '+labels[q.leg],x,y+4,q.ticks<300?'#ff9881':'#fff1ce',1,'c')
  }
 }
 return {state,pins,tick,save,postpone,act,draw,near,nodes,entries,refresh,jobs,marker,target}
})();
