// Um avião de papel. Somente a resposta concluída e o autor da recepção vão para o save.
const Promessa=(()=>{
 const haru=s=>s.home?.reply==='silent'?'— Depois da aula a gente fica junto, tá?':'— Depois da aula você vai me contar desse sonho.';
 const mesa='— Guarda três lugares na janela. Eu levo o baralho.';
 const pao='— O pão é por sua conta. Eu levo o refrigerante.';
 const pegar='— Sabia que você ia pegar!';
 const salvar='— Se cair na prova, a Haru pega pra mim também?';
 const resposta='— Vocês dois são impossíveis.';
 const trato='— Então tá combinado. Nós três.';
 const foto='— Manda assim mesmo. Dá pra ouvir a gente rindo só de olhar.';
 const sinal='— Então aperta duas vezes. Assim eu sei que você tá aí, mesmo se eu não ouvir.';
 const frase=s=>s.bilhete?.plano==='pao'?pao:mesa;
 function lembranca(i){
  const b=G.prog?.shibuya?.bilhete;
  if(i!==2||!b)return MEMS[i];
  const quem=b.pegou?'Peguei o avião do Kuro antes de cair.':'Haru salvou o avião do Kuro.';
  return {t:'Depois do sinal',x:quem+(b.plano==='pao'?' Vou levar pão de melão para dividir em três.':' Vou guardar a mesa junto da janela. Kuro vai levar o baralho.')}
 }
 async function encontro(sc,s){
  const h=sc.haruMorning,k=sc.kuroMorning;
  P.face='s';P.flip=true;h.face='s';h.flip=false;
  await walkTo(h,P.x-17,P.y-3,1.2);
  await zoomTo(1.65,P.x-4,P.y-19,15,.27);
  h.pose='reach';P.pose='lean';await wait(13);
  await say('haru',s.home?.tieBad?'— Fica quieto. Se eu puxar essa ponta, desmancha tudo.':'— A sua gravata tá reta. Deixa eu fingir que arrumei.');
  await say('hakkai','— Você faz isso desde o primeiro dia.','half');
  h.pose=null;P.pose=null;
  if(s.home?.reply==='silent'){
   await wait(23);h.pose='lean';await say('haru','— A gente pode ficar assim mais um pouquinho.','smile');
   h.pose=null
  }else{
   await say('haru',s.home?.reply==='dream'?'— E você ainda não me contou o fim do sonho.':'— Eu fiquei acordada desde as quatro, Shin.');
   if(s.home?.reply!=='dream')await say('hakkai','— Foi um sonho com os meus tios. Eu ia te contar.')
  }
  await say('haru',haru(s),'smile');await zoomReset(12);
  k.pose='reach';P.flip=false;
  await say('kuro','— Correspondência urgente pra mesa do canto! Pega, Shin!','grin');
  const a=sc.paper={u:0,hit:false,ready:!!RM};
  const cue=(TOUCH?'AÇÃO':'Z')+' · PEGUE O AVIÃO',duration=RM?102:74;
  let tempo=0,lastTap=-20;
  inp.eat('atk');sfx.swing();qte(a.ready?cue:'PREPARE-SE');
  await until(()=>{
   a.u=++tempo/duration;
   if(!a.ready&&a.u>=.39){a.ready=true;qte(cue)}
   if(inp.p('atk')){inp.eat('atk');lastTap=tempo}
   // Mesma tolerância de sete passos usada pelos comandos de combate.
   a.hit=a.ready&&tempo-lastTap<=7
   if(a.hit||a.u>=1){a.ready=false;qte(null);return true}
   return false
  });
  k.pose=null;
  if(a.hit){P.pose='reach';a.u=1;sfx.ok()}
  else{h.pose='lean';for(let j=0;j<17;j++){a.v=(j+1)/17;await wait(1)}h.pose='reach';sfx.step()}
  await wait(10);sc.paper=null;P.pose=h.pose=null;
  await say('kuro',a.hit?pegar:salvar,'grin');await say('haru',resposta,'smile');
  const plano=await choose(['Guardar a mesa da janela','Levar pão de melão'],'O que você promete para depois da aula?')?'pao':'mesa';
  P.pose='lean';sfx.blip();await wait(15);P.pose=null;
  await say('kuro',plano==='pao'?pao:mesa,'grin');
  await say('hakkai',plano==='pao'?'— Em três pedaços iguais. Dessa vez eu corto.':'— E sem esconder o ás na manga dessa vez.','half');
  await say('haru',trato,'smile');
  s.bilhete={plano,pegou:a.hit};G.prog.seen.promise=1
 }
 function draw(sc){
  const a=sc.paper;if(!a)return;
  const k=sc.kuroMorning,h=sc.haruMorning,u=RM?.85:a.u,v=a.v||0;
  const x=Math.round((k.x-7)*(1-u)+(P.x+6)*u+(h.x-P.x-2)*v),y=Math.round(k.y-19+(P.y-k.y)*u-12*Math.sin(Math.PI*u)+v*2);
  const {px,line}=LUZ;
  px(x-6,P.y-2,12,2,'#170e234d');
  if(a.ready)LUZ.ring(x,y,10,1,'#8cffeb',.81,0,6.29,1);
  ctx.save();ctx.translate(x,y);
  if(!RM)ctx.rotate(.34*Math.cos(Math.PI*u));
  Regalia.poly('#322640',-10,0,8,-6,5,0,8,5,-2,2);
  Regalia.poly('#fff6cf',-8,0,7,-5,3,0,6,4);
  line(-7,0,5,-1,1,'#7b819e');line(-7,0,4,3,1,'#c5c5dd');px(3,-3,2,1,'#ee625a');ctx.restore()
 }
 function haruEco(s){return s.roof==='dream'?sinal:s.roof==='photo'?foto:s.bilhete?haru(s):'— Te espero na entrada do Meiryo.'}
 function kuroEco(s){
  if(s.bilhete)return frase(s);
  if(s.children&&s.breakfast)return '— Dei a mão. Pedi pra ele me levar. O moleque foi todo orgulhoso.';
  return s.metPair?'— A gente ouviu um estrondo na quadra. Esses dois vieram ver se alguém se machucou.':'— Shin, me empresta a lição de matemática?'
 }
 function ecos(s){
  if(!s.bilhete){
   const l=[];
   if(s.roof)l.push(['haru',haruEco(s)]);
   if(s.breakfast)l.push(['kuro','— Dei a mão. Pedi pra ele me levar. O moleque foi todo orgulhoso.']);
   if(s.metPair)l.push(['haru','— Shin! Sua mão tá gelada. Segura na minha manga.']);
   else if(G.prog.seen.promise)l.push(['haru',haru(s)]);
   return l
  }
  if(s.roof)return [['haru',haruEco(s)],['kuro',frase(s)],['haru',trato]];
  return [['kuro',s.bilhete.pegou?pegar:salvar],['haru',resposta],['kuro',frase(s)]]
 }
 async function twice(h,reply){
  const hold=reply?'sinal':'segurar';
  for(let i=0;i<2;i++){
   h.pose=reply?'aperto':'apertar';if(reply)P.pose='aperto';
   sfx.thud(.4);await wait(7);
   h.pose=hold;if(reply)P.pose=hold;
   if(!i)await wait(12)
  }
 }
 async function terrace(h){
  await walkTo(h,P.x+16,P.y,1.1);
  setFacing(P,1,0);setFacing(h,-1,0);
  await zoomTo(RM?1:1.95,P.x+8,P.y-16,15,.28);
  h.pose=P.pose='sinal';await wait(12);
  await twice(h,true);await say('haru',sinal,'smile');
  h.pose=P.pose=null;await zoomReset(14)
 }
 async function despedida(s){
  if(s.bilhete){
   await say('hakkai',s.bilhete.plano==='pao'?'— O pedaço maior é seu, tá? Não deixa o Kuro pegar.':'— Guarda meu lugar na janela, tá?','sadsmile');
   if(s.roof==='dream'){await twice(G.scene.haru,false);await narr('Dois apertos. Desta vez, os dedos dele não conseguiram responder.')}
   else if(s.roof==='photo')await say('haru','— Eu queria tanto aquela foto...','cry');
   else await narr('Haru segurou a manga dele. A mesma dobra de manhã.');
   if(G.prog.talked.afterClass)await narr('No desenho dela, ainda havia três copos na mesa.')
  }else if(s.roof==='dream'&&s.farewell==='haru'){
   await twice(G.scene.haru,false);await narr('Dois apertos. Mesmo tremendo, Haru ainda lembrava do sinal.')
  }else if(s.roof)await narr('“'+haruEco(s).slice(2).split('.')[0]+'.”');
  else if(G.prog.talked.afterClass)await say('hakkai','— Guarda meu lugar na janela, tá?','sadsmile');
  else await narr('Haru tentou desfazer a dobra na manga de Shin.')
 }
 return {encontro,terrace,draw,lembranca,haruEco,kuroEco,ecos,despedida}
})();
