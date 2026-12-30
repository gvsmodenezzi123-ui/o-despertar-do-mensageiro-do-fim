const Missoes=(()=>{
 const nodes=['escada470','vermelha','central','cedro','escada1570'];
 const masks=[1,7,14,28,24];
 const trip=['clinic','konbini','central','station'];
 const labels=['Último embarque','Retirar gelo','Ponte de pedra','Entregar na estação'];
 function state(){return shibuya().bairro??={leg:0,ticks:0,power:20,live:false,moves:0}}
 function board(q){return nodes.map((_,i)=>String(q.power>>i&1)).join(' · ')}
 function pins(){
  const q=state(),a={school:['!',shibuya().metPair?'Voltar ao colégio':'Encontrar Haru']};
  if(q.power!==31){
   if(q.live)nodes.forEach((id,i)=>a[id]=['?','Relé '+(i+1)+' · '+(q.power>>i&1?'ligado':'desligado')]);
   else a.orla=['?','Antes do silêncio']
  }
  if(q.leg<4)a[trip[q.leg]]=['?',labels[q.leg]];
  return a
 }
 function save(){
  if(G.name==='cidade')saveCk('cidade',{x:P.x,y:P.y,target:G.scene.target?.id})
 }
 function target(sc,id){
  sc.target=sc.points.find(p=>p.id===id)||null;sc.route=null
 }
 function tick(sc){
  const q=state();
  if(q.ticks&&!--q.ticks){
   q.leg=0;target(sc,'clinic');save();toast('O trem partiu. Volte à clínica para a próxima saída.')
  }
 }
 function near(sc){
  const a=pins();
  return sc.points.find(p=>a[p.id]&&p.id!=='school'&&dist(P.x,P.y,p.x,p.y)<22&&Passos.clear(sc,P.x,P.y,p.x,p.y))
 }
 async function act(sc,id){
  const q=state();G.cut=true;P.moving=false;hint('');
  try{
   if(id===trip[q.leg]){
    if(!q.leg){
     await narr('Mio, da clínica · A linha sul vai fechar. Minha irmã já está na estação e a insulina dela ficou aqui.');
     if(await choose(['Levar o estojo','Agora não'],'24 s até a partida. Pegue gelo no konbini, passe pela ponte de pedra e entregue na estação. Segure '+(TOUCH?'Correr':'X')+'.'))return;
     q.ticks=1440
    }else if(q.leg===3){
     q.ticks=0;G.prog.items.curativo+=2;gainXP(40);
     await narr('A enfermeira embarca com o estojo. Ela deixa dois curativos com você e avisa que há um kit na recepção do colégio. +40 XP.')
    }
    q.leg++;target(sc,trip[q.leg]);sfx.ok()
   }else if(q.ticks){toast('Termine a entrega antes de operar os relés.');return}
   else if(id==='orla'&&!q.live){
    await narr('Rei, da defesa civil · Tem gente trabalhando sob o viaduto. Se o rio subir, ninguém lá embaixo vai ouvir o alarme.');
    if(await choose(['Assumir o painel','Agora não'],'Acenda os cinco relés em quatro manobras. Cada um inverte a si e aos vizinhos. O primeiro está isolado e só inverte a si.'))return;
    q.live=true;target(sc,nodes[0])
   }else if(q.live&&nodes.includes(id)&&q.power!==31){
    const i=nodes.indexOf(id),change=nodes.flatMap((_,j)=>masks[i]>>j&1?[j+1]:[]);
    if(await choose(['Inverter '+change.join(' e '),'Voltar'],'Relé '+(i+1)+'   /   '+board(q)+'   (1 = ligado)   /   '+(4-q.moves)+' manobras'))return;
    q.power^=masks[i];q.moves++;sfx.blip();
    if(q.power===31){
     gainXP(60);G.prog.items.cha++;sfx.ok();target(sc,null);
     await narr('O aviso atravessa o rio. Pelo rádio, Rei confirma que as duas equipes deixaram o túnel. Você recebe chá e 60 XP.')
    }else if(q.moves===4){
     q.power=20;q.moves=0;await narr('O disjuntor abriu. Nova tentativa com os relés 3 e 5 ligados. Só o primeiro não afeta vizinhos.')
    }else toast('Painel   '+board(q)+'   /   Restam '+(4-q.moves))
   }
  }finally{G.cut=false;releaseControls();save()}
 }
 function draw(sc){
  const a=pins(),q=state();
  for(const p of sc.points)if(a[p.id]&&Math.abs(p.x-P.x)<145&&Math.abs(p.y-P.y)<135){
   const x=p.x,y=p.y-42+Math.round(2*Math.sin(G.t*.06));
   ctx.fillStyle='#191b34';ctx.fillRect(x-7,y-4,15,15);
   text(a[p.id][0],x,y,a[p.id][0]==='!'?'#ffd260':'#8dfbff',1,'c')
  }
  if(q.ticks){
   const x=Math.round(cam.x)+120,y=Math.round(cam.y)+5;
   ctx.fillStyle='#12172ce0';ctx.fillRect(x-72,y,144,13);
   text(Math.ceil(q.ticks/60)+'s  '+labels[q.leg],x,y+4,q.ticks<300?'#ff9881':'#fff1ce',1,'c')
  }
 }
 return {state,pins,tick,save,act,draw,near,nodes}
})();
