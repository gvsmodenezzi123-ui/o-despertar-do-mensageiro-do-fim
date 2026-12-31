// Rotinas e preparativos da manhã. O progresso é do bairro, os atores são da sala.
const MeiryoVida=(()=>{
 const {round:R,floor:F}=Math;
 function leave(sc,a,x,y,delay){
  wait(delay).then(async()=>{
   if(sc!==G.scene||!sc.actors.includes(a))return;
   await walkTo(a,x,y,1.32);a.hidden=true
  })
 }
 function welcome(sc){
  const s=shibuya();
  sc.lucios=npcObj(sc,'lucios',s.metPair?172:205,s.metPair?252:239,{face:'s'});
  if(!s.metPair)sc.jin=npcObj(sc,'jinichi',351,245,{face:'s',flip:true});
  sc.juniors=[npcObj(sc,Moradores.key(221),138,273),npcObj(sc,Moradores.key(222),156,281)];
  sc.ints.push({a:sc.lucios,r:24,label:'Ensaio com Lúcios',fn:()=>rehearse(sc,s)});
  for(const [i,a] of sc.juniors.entries()){
   sc.ints.push({a,r:17,label:i?'Falar com Riku':'Falar com Mei',fn:async()=>{
    await say(a.id+(i?':RIKU':':MEI'),s.drill?(i?'— Se eu perder a Mei de vista, espero na faixa. Não volto pra escada.':'— Agora eu consigo achar a saída de olhos fechados.'):(i?'— Ela não ouve o alarme direito. Será que a luz acende junto?':'— O sinal do recreio e o de incêndio parecem iguais.'))
   }})
  }
 }
 function depart(sc){
  leave(sc,sc.jin,535,219,6);
  leave(sc,sc.kuroMorning,451,143,27);
  leave(sc,sc.haruMorning,278,145,52);
  walkTo(sc.lucios,172,252,1.25);
  Missoes.refresh();toast(TOUCH?'Escada central · mapa na pausa':'Escada central · C abre a planta')
 }
 async function rehearse(sc,s){
  if(s.drill)return say('lucios','— A Mei vai pela faixa, o Riku cuida da porta. Pode ir, Shin. Eu fico com eles.');
  await say('lucios','— O alarme falhou duas vezes. Me ajuda a ensaiar com os dois? Uma luz na porta, outra no chão, outra na saída.');
  if(await choose(['Ensaiar os três sinais','Ir depois'],'Aperte Ação quando a marca cruzar a faixa verde. X cancela.'))return;
  const d=sc.drill={n:0,t:0,hit:0,rest:0};
  await new Promise(resolve=>waiters.push({r:resolve,c:()=>{
   if(inp.p('dash')){inp.eat('dash');return true}
   if(d.rest){--d.rest;return false}
   d.t=(d.t+1)%104;
   if(!inp.p('atk'))return false;
   inp.eat('atk');
   if(!RM&&Math.abs(d.t-52)>[14,11,9][d.n]){
    d.t=0;d.rest=18;d.hit=-1;sfx.fizzle();return false
   }
   d.n++;d.t=0;d.rest=14;d.hit=1;sfx.blip();
   for(const [i,a] of sc.juniors.entries())walkTo(a,147+d.n*27+i*17,275-i*12,1.6);
   return d.n===3
  }}));
  sc.drill=null;if(d.n<3){toast('Ensaio interrompido');return}
  s.drill=true;talkOnce('meiryoDrill',12);sfx.ok();
  await say(sc.juniors[0].id+':MEI','— Já sei. Se o som sumir, olho pro chão. Riku, vem comigo!');
  await say('lucios','— Se a escada fechar, a gente se encontra aqui. O Jinichi está na manutenção, depois do pátio.')
 }
 async function power(s){
  await say('jinichi',s.circuit?'— Ainda dá tempo de mudar a ligação. Depois do sinal a caixa trava.':'— Só sobrou uma bateria. Posso ligar o alto-falante pra avisar a turma ou iluminar a rota de saída. Qual você conhece melhor?');
  const c=await choose(['Luzes · guiar a saída','Alto-falante · avisar antes','Deixar como está'],'Energia de emergência');
  if(c!==0&&c!==1)return;
  s.circuit=c?'voice':'lamp';talkOnce('emergencyPower',10);sfx.ok();await wait(14);
  await say('jinichi',c?'— Quando ouvir a minha voz, olhe pro chão. A luz aparece antes da queda.':'— Siga a faixa azul. Se a fumaça subir, procure a luz perto do chão.')
 }
 // O aviso das 8h30 altera a posição de Yui ou dos calouros no saguão.
 async function call(sc,s){
  for(const a of sc.cls)a.shiver=false;
  await say('haru',s.casos?.channel==='school'?'— A Chie disse que isso ia acontecer. Shin, olha a hora da mensagem.':
   s.radio?'— É o mesmo ruído da gravação que você me mostrou.':'— Shin... seu celular tá tocando. O meu também.');
  sfx.phone();await wait(15);
  await say('hakkai',s.home?.reply==='dream'?'— É o meu número de novo. Haru, no sonho foi aqui que o vidro estourou.':'— O número que ligou pra Haru de madrugada... tá ligando pra sala inteira.');
  const k=await choose(['Afastar a turma das janelas','Mandar Kuro avisar o térreo'],'A chamada das 8h30');
  if(k===0){
   s.call='window';
   await say('hakkai','— Yui, sai da janela! Pessoal, pro meio da sala!');
   await Promise.all([walkTo(sc.cls[3],268,193,1.82),walkTo(sc.cls[4],213,232,1.75)]);
   await say('teacher:PROF. MORI','— Todos para o corredor entre as carteiras. Abaixem a cabeça!')
  }else{
   s.call='stairs';sc.kuro.pose='reach';sfx.phone();
   await say('kuro',s.drill?'— A Mei respondeu. Eles viram as luzes do ensaio!':'— A Mei atendeu! Pedi pra ela tirar o primeiro ano da escada.');
   sc.kuro.pose=null
  }
 }
 function enter(name,sc,arg){
  sc.campusLife=null;
  if(!G.prog?.shibuya?.openCity)return;
  const s=shibuya();
  if(name==='classroom'&&arg.broken){Retirada.resume(sc,arg);return}
  if(sc.crise){
   if(sc.crise.id==='lobby'&&sc.kids)sc.kids.forEach((a,i)=>a.look=Moradores.key(221+i));
   return
  }
  if(!Planta.active())return;
  const id=Guia.locationId();sc.campusLife={id,t:0};
  if(id==='service'){
   sc.tech=Campus.person(sc,'jinichi',395,207,'Bateria com Jinichi',()=>power(s),{face:'s',flip:true});
   Campus.commuter(sc,Moradores.key(225),83,228,311,242,56)
  }
  if(id==='court'){
   const pair=[226,227];
   for(let j=0;j<2;j++)Campus.commuter(sc,Moradores.key(pair[j]),119+j*23,285,405+j*25,272,34+j*31)
  }
  if(id==='canteen'){
   const a=Campus.person(sc,Moradores.key(224),206,250,'Conversar com Taki',async()=>{
    if(s.sharedLunch)return say(a.id+':TAKI','— Guardei o embrulho pra escrever meu nome. Se perder a mochila, pelo menos sabem quem sou.');
    if(!G.prog.items.pao)return say(a.id+':TAKI','— Esqueci a carteira no ônibus. Já volto, ainda dá tempo de pedir o lanche.');
    if(await choose(['Dividir um pão','Guardar o pão'],'Taki procura moedas nos bolsos.'))return;
    G.prog.items.pao--;s.sharedLunch=true;talkOnce('lunchTaki',8);
    await say(a.id+':TAKI','— Metade pra cada um. Minha mãe guarda uma caixa de curativos atrás do balcão. Se precisar, pode pegar.')
   })
  }
 }
 function tick(){
  const sc=G.scene,d=sc?.campusLife;
  if(!d||G.cut||dlg.on||G.cine||sc.blackout||sc.escape2B)return;
  const s=shibuya();d.t++;
  if(d.t===112&&d.id==='lobby'&&!s.heardBell){
   s.heardBell=true;sfx.bell();bark('lucios','— Foi o sinal de saída. A aula nem começou...',131);
   Manha.save()
  }
  if(d.t===72&&d.id==='service'&&!s.circuit)bark('jinichi','— Shin, a bateria! Preciso decidir antes da aula.',105);
  if(d.t===96&&d.id==='court'&&!s.shiver){
   s.shiver=true;shake(1,16);sfx.rubble();bark('st2:NAO',s.casos?.pond===4?'— A mesma pulsação que a Suzu mediu...':'— A água subiu sozinha. Você viu?',130);Manha.save()
  }
  if(d.t===64&&d.id==='classroom'&&s.circuit==='voice')bark('jinichi','— Teste. Sala 2-B, conseguem ouvir?',112)
 }
 function draw(){
  const sc=G.scene,d=sc?.campusLife;
  if(!d||sc.blackout||sc.escape2B||G.cine)return;
  const s=shibuya(),{label,box,mint,dark,white,cream,red}=MapaArte;
  ctx.save();worldBegin();
  if(d.id==='lobby')Promessa.draw(sc);
  if(d.id==='service'){
   const on=!!s.circuit;
   box(ctx,383,120,44,26,'#201f37','#ffc36f');
   for(let i=0;i<5;i++){ctx.fillStyle=on&&i<4?mint:'#7a495e';ctx.fillRect(388+i*7,136,5,6)}
   label(ctx,on?s.circuit==='lamp'?'LUZ':'SOM':'AUX',405,125,cream,'c')
  }
  const cue=a=>{if(a&&!a.hidden)Missoes.marker(a,'?')};
  if(!G.cut){
   if(d.id==='service'&&!s.circuit)cue(sc.tech);
   if(d.id==='lobby'&&!s.drill)cue(sc.lucios);
   if(d.id==='court'&&!s.trainPrint)cue(sc.actors.find(a=>a.id==='st2'));
   if(d.id==='gym'&&!s.volley)cue(sc.kuro);
   if(d.id==='roof'&&!s.roof)cue(sc.friend);
   Planta.guide()
  }
  if(sc.drill){
   const a=sc.drill,x=R(cam.x)+F(VIEW.w/2),y=R(cam.y)+39,span=[14,11,9][a.n]||9;
   box(ctx,x-69,y-4,138,35,'#14172d',cream);
   label(ctx,'SINAL '+(a.n+1)+'/3  ·  '+(TOUCH?'AÇÃO':'Z')+' NO VERDE',x,y+2,white,'c');
   ctx.fillStyle='#565073';ctx.fillRect(x-52,y+16,104,7);
   ctx.fillStyle=a.hit<0&&a.rest?red:mint;ctx.fillRect(x-span,y+15,span*2+1,9);
   ctx.fillStyle=cream;ctx.fillRect(x+(RM?0:a.t-52)-1,y+12,3,15)
  }
  ctx.restore()
 }
 return {enter,tick,draw,welcome,depart,call}
})();
