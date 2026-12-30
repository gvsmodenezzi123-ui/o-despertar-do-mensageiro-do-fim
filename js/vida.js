// Os índices acompanham Moradores.key. A identidade é a mesma na rua, na loja e no celular.
const Vida=(()=>{
 const elenco=[
  ['Fumiko','Meu marido marcava os domingos com uma câmera, em vez de um calendário.','A casa cheira a glicínia mesmo com as janelas fechadas.'],
  ['Seiji','Conto os degraus do torii todo dia. Hoje deu um a mais.','A moça do santuário ficou para fechar o portão.'],
  ['Masato','Meu filho aprendeu a ler nas placas de madeira daqui.','É mais fácil varrer as pétalas quando o vento dorme.'],
  ['Emi','Deixei meu avental na clínica. Sem ele os pequenos me reconhecem pela voz.','A Mio não larga aquele estojo. Já falou com ela?'],
  ['Isao','Se achar uma moeda de cem ienes, me avisa. Era o meu café.','Sobrou um onigiri na prateleira do fundo.'],
  ['Kaede','Compro livro usado pelas anotações nas margens.','O livreiro guardou uma coisa de família no balcão.'],
  ['Yuta','Corro daqui até o portão em doze segundos. Com mochila, vinte.','A luz da quadra ficou acesa de novo.'],
  ['Mai','A Haru te procurou duas vezes. Não faz ela ligar uma terceira.','Ainda tenho que devolver as chaves da sala de artes.'],
  ['Eri','Olha a sombra da fonte. A água sobe antes do jato.','Quando as lanternas acendem, esse reflexo fica mais forte.'],
  ['Toma','Se a bola cair no lago outra vez, o treinador me mata.','A rede soltou do aro. Fiquei pra amarrar.'],
  ['Kei','Não sou reserva. Sou quem fica com o placar.','Aquele placar ligou sozinho. Marcou zero a zero.'],
  ['Akari','Meu irmão sempre deixa o banco da janela pra mim.','Ainda guardo a passagem dele na capa do celular.'],
  ['Hana','Carrego a chave do portão lateral. É menor que a do armário.','Se a alameda estiver vazia, segue as lanternas.'],
  ['Nori','A galeria tem teto de vidro. Hoje tem duas luas nele.','Fechei minha banca cedo. O céu rachou no reflexo.'],
  ['Shun','Tem um rolo antigo na cabine. O projetor engasga sempre no mesmo rosto.','Minha sessão favorita é a última. Não tem ninguém pra reclamar.'],
  ['Tamaki','Um disco riscado repete a mesma palavra. O da minha loja responde.','Deixei minha agulha de reserva com a Chie.'],
  ['Rui','O café serve o melhor pão da rua antes do primeiro ônibus.','Levo o pão que sobra pra pensão das flores.'],
  ['Goro','Eu conto as tigelas devolvidas. É assim que sei se o pessoal da obra voltou.','Guardei caldo quente pro último turno.'],
  ['Aya','Desenho as carpas sem tirar o lápis do papel. Uma delas parou de ter sombra.','De noite dá pra ver o fundo do jardim por um segundo.'],
  ['Suzu','Eu cuido da água. O estranho é que hoje ela está me olhando de volta.','A fonte e o lago estão ligados por baixo da escola.'],
  ['Koji','Minha bicicleta sumiu. Achei só a campainha no degrau do cinema.','Me ofereceram carona até a ponte. Prefiro caminhar.'],
  ['Chika','O primeiro relé da margem tem um fio cortado. Ele só muda a própria luz.','As luzes da ponte mudam quando você mexe nos relés.'],
  ['Rin','A ponte de cedro range três vezes antes de chover. Escuta.','Hoje nem as tábuas fazem barulho.'],
  ['Tetsu','As marcas brancas no muro são das enchentes. Aquela de cima é deste ano.','Sempre volto pela ponte vermelha. Até no escuro eu conheço as tábuas.'],
  ['Masa','Quem vai pra estação pela ponte de pedra precisa passar por baixo dos trilhos.','A passagem mais perto do hotel fica a leste.'],
  ['Yori','O rádio do Rei pegou um pedido de socorro com a voz dele mesmo.','Fiz uma ronda inteira. Na volta, o relógio estava atrasado.'],
  ['Naoe','Trago flores para as duas margens. Minha avó tinha medo de atravessar.','Viu o brilho na água? Não tem lua hoje.'],
  ['Toru','A passagem leste fica embaixo da placa azul. O trem abafa os passos.','Procura a outra passagem seguindo o muro para oeste.'],
  ['Mina','Achei uma luva de criança na passagem oeste. Está seca por dentro.','Ouvi alguém chamar pela irmã quando o trem passou.'],
  ['Hibiki','A moça do ônibus não tinha sombra. Ela disse que a Akari já tinha descido.','Quando o chão treme, eu conto até oito.'],
  ['Kaname','O concierge do hotel anota até a hora em que o elevador para.','Tem hóspedes dormindo no saguão. Levei mais cobertores.'],
  ['Daigo','A gente só tem uma barca. Se o peso ficar de um lado, ninguém atravessa.','Um barco vazio faz mais barulho que um cheio.'],
  ['Jun','A placa diz embarque, mas o trem chegou de ré.','Não espera o apito. Hoje a partida é no sinal de mão.'],
  ['Sae','Desenhei duas setas nas malas. Uma pra casa e a outra pra onde eu quero ir.','A estação ainda não devolveu minha mala.'],
  ['Ryo','O hotel tem um andar sem botão. Eu entrego toalhas lá aos sábados.','O sino da recepção toca toda vez que passa um trem.'],
  ['Setsu','Deixei a varanda aberta pra quem precisar descansar.','Liguei o aquecedor antes de sair. Temos lugar pra mais dois.'],
  ['Arata','O segundo andar fica pela escada central.','Falta uma chave no meu chaveiro.'],
  ['Fumi','A professora pediu silêncio até no corredor.','Se me achar estudando, me avisa. Eu devo estar dormindo.'],
  ['Kenta','Hoje o treino é no ginásio. O Kuro já apareceu?','Fui o último a sair da quadra.'],
  ['Sana','Deixei a Mio cuidar da encomenda. O trem da irmã dela sai cedo.','Dá uma olhada lá fora. A Mio já devia ter voltado.'],
  ['Osamu','O gelo pra clínica fica separado. Basta mostrar o estojo aqui na porta.','Fechamos tarde nos dias de feira.'],
  ['Nozomi','O café fica por minha conta se você levar os copos de volta.','Guardei água quente pra quem vier do cais.'],
  ['Itsuki','Alguns livros chegam com fotos escondidas entre as folhas.','Vou encadernar o que sobrou dos álbuns antigos.'],
  ['Kino','Aprendi a montar filme olhando a luz pelas perfurações.','Deixo a última lâmpada acesa pra quem perdeu o caminho.'],
  ['Yuna','Tem uma fita presa ao sino desde que você era pequeno.','O vento levou três pedidos. O quarto voltou.'],
  ['Mako','O chiado do rádio some quando a panela ferve.','No silêncio da cozinha ainda ouço uma voz na estática.'],
  ['Jiro','Pedi sem cebolinha. O cozinheiro finge que não me conhece.','Vim jantar e fiquei pelo barulho da chuva.'],
  ['Chie','A antena da loja pegou a chamada de uma turma inteira.','Se ouvir a própria voz, desliga o receptor.'],
  ['Runa','Escuto as gravações da cidade com fones. Consigo separar os bairros pelos trens.','Tenho uma hora de gravação e nenhuma buzina.'],
  ['Natsuki','Os feirantes guardam as caixas aqui quando o rio sobe.','As pilhas estão marcadas pelo peso. Não troque as etiquetas.'],
  ['Kou','Se perder alguém de vista, combina um ponto de encontro debaixo desse teto.','Os letreiros acenderam na ordem errada.'],
  ['Akio','Anoto cada desembarque à mão desde que o relógio da plataforma travou.','Quem sai a pé tem que seguir os vãos iluminados.'],
  ['Mei','A composição da direita está vazia. Por que a da esquerda está lotada?','A luz da plataforma pisca no ritmo das rodas.'],
  ['Kenzo','A última vez que vi neblina assim a gente ficou preso na estação.','Vou esperar a neblina passar aqui dentro.'],
  ['Yoko','Do último andar se veem os dois vãos dos trilhos.','Só o vão oeste tem a placa com uma lua.'],
  ['Tae','Troquei a roupa de cama de todos os quartos. A feira sempre traz gente.','O quarto dos fundos é mais quieto. Não dá pra ouvir os trilhos.'],
  ['Mio','O estojo da minha irmã ainda está comigo.','A clínica tem uma lanterna acesa na janela.'],
  ['Rei','As sirenes têm que funcionar mesmo se a energia do bairro cair.','Faço a última ronda pelas duas margens.']
 ];
 // Um destino com porta vira visita. Os demais são paradas no piso da rua.
 const agendas={
  1:['shrine','torii'],2:['torii','shrine'],3:['clinic','konbini'],4:['konbini','book'],
  5:['book','praca'],6:['lateral','portao'],7:['quadra','fonte'],8:['fonte','lateral'],
  9:['quadra','onibus'],10:['quadra','portao'],12:['onibus','portao'],13:['gallery','music'],
  14:['cinema','gallery'],15:['music','gallery'],16:['cafe','ramen'],17:['ramen','cafe'],
  18:['park','escada1570'],20:['escada202','cinema'],21:['escada470','crossing'],
  22:['escada1570','escada1798'],23:['escada470','vermelha'],24:['central','orla'],
  25:['orla','escada1224'],26:['cedro','escada1570'],27:['vao1264','cedro'],
  28:['vao599','vermelha'],30:['hotel','vao1264'],32:['station','pracaSul'],
  33:['pracaSul','station'],34:['hotel','south'],35:['south','hotel']
 };
 const posts={0:'vizinha',11:'onibus',19:'park',29:'vao599',31:'feira',56:'clinic',57:'orla'};
 const pairs=[
  [1,2,'Quantos degraus?','Conta na volta.'],
  [3,56,'Pegou o estojo?','Ainda estou aqui.'],
  [7,10,'Cadê o Kuro?','Na quadra!'],
  [9,11,'Vai de ônibus?','Vou esperar.'],
  [16,17,'Sopa de novo?','Café primeiro!'],
  [18,19,'Viu o reflexo?','Ele se mexeu.'],
  [25,57,'Tem sinal?','Só ruído.'],
  [28,29,'Quer companhia?','Minha irmã vem.'],
  [32,33,'Qual plataforma?','A última.'],
  [37,38,'Fez a lição?','Metade.'],
  [45,46,'Mais caldo?','Só um pouco.'],
  [47,48,'Está ouvindo?','É uma criança.'],
  [49,50,'Sobe a grade?','Ajuda aqui.'],
  [51,52,'O trem parou?','Por enquanto.']
 ];
 const name=i=>elenco[i][0];
 const voice=(i,line)=>say(Moradores.key(i)+':'+name(i).toUpperCase(),'— '+line);
 function tag(a,i){a.resident=i;return a}
 function point(sc,id){return sc.points.find(d=>d.id===id)}
 function appear(sc,i,x,y){
  const a=tag(mk(Moradores.key(i),x,y,{face:'d',anim:i*6}),i);
  sc.actors.push(a);sc.byPerson[i]=a;return a
 }
 function setup(sc,paths){
  sc.peds=[];sc.actors=[P];sc.byPerson=[];sc.chat=null;sc.social=0;
  const old=shibuya().neighbors||{};
  const itinerary=(i,x,y,X,Y)=>{
   const post=posts[i],pos=post?point(sc,post):Passos.near(sc,x,y);
   const home=Passos.near(sc,pos.x+(post&&i!==56&&i!==57?9:0),pos.y);
   const a=appear(sc,i,home.x,home.y);
   if(post){
    if(i===29&&Casos.data().bus===4)a.hidden=true;
    return
   }
   const dest=id=>sc.doors.find(d=>d.id===id)||point(sc,id);
   const [shop,last]=agendas[i].map(dest);
   const stops=[Passos.near(sc,X,Y),shop,home,last];
   const r={a,stops,n:0,speed:.54+i%5*.075,wait:20+i*23%100,laps:0};
   const v=old[i];
   if(v&&!blocked(v[0],v[1],sc)){
    [a.x,a.y,r.n,r.wait,r.laps,r.door,r.rest]=v;
    a.hidden=!!r.door
   }
   sc.peds.push(r)
  };
  paths.forEach((row,i)=>itinerary(i,...row));itinerary(56);itinerary(57)
 }
 function remember(sc){
  const old=shibuya().neighbors={};
  for(const r of sc.peds)old[r.a.resident]=[r.a.x,r.a.y,r.n,r.wait,r.laps,r.door||null,r.rest||0]
 }
 function room(sc){
  sc.byPerson=[];sc.social=0;sc.chat=null;sc.locals=[];
  const base=Moradores.rooms[sc.door.id];
  sc.actors.slice(1).forEach((a,n)=>{
   const i=base+n;tag(a,i);sc.byPerson[i]=a;
   // O atendente permanece ao alcance enquanto os clientes circulam.
   const dest=Passos.near(sc,a.x+(i%2?23:-27),a.y+13);
   if(dest&&Passos.clear(sc,a.x,a.y,dest.x,dest.y))
    sc.locals.push({a,origin:{x:a.x,y:a.y},dest,wait:120+i%7*17})
  });
  if(Casos.data().bus===4&&sc.door.id===Casos.data().shelter){
   const b=Passos.near(sc,sc.exit.x-60,sc.exit.y-54);appear(sc,29,b.x,b.y)
  }
  for(const r of SCN.cidade.peds)if(r.door===sc.door.id)visit(sc,r)
 }
 function visit(sc,r){
  const i=r.a.resident,exit=sc.exit;
  const a=appear(sc,i,exit.x,exit.y-4);a.face='u';
  const front=Passos.near(sc,exit.x+(i%2?1:-1)*(29+i%4*10),exit.y-56-i%3*13);
  r.visit={sc,a,front,stage:0}
 }
 function leave(r){
  if(r.visit){
   const {sc,a}=r.visit;
   if(sc.byPerson[a.resident]===a){sc.byPerson[a.resident]=null;sc.actors.splice(sc.actors.indexOf(a),1)}
   r.visit=null
  }
  r.a.hidden=false;r.a.face='d';r.a.alpha=.25;r.door=null;r.wait=14
 }
 function advance(r){
  r.n=(r.n+1)%4;
  if(!r.n)r.laps++;
  r.wait=55+(r.a.resident*37+r.laps*17)%135;r.a.moving=false;
  // De noite e depois do primeiro encontro no colégio há mais pausas em locais abrigados.
  if(CidadeLuz.target&&r.n===2)r.wait+=160;
  if(shibuya().metPair&&r.a.resident>=6&&r.a.resident<=10)r.wait+=130
 }
 function outside(sc,r,inside){
  const a=r.a;
  if(r.door){
   if(inside?.door.id!==r.door){
    r.visit=null;if(--r.rest<=0)leave(r);
    return
   }
   if(!r.visit)visit(inside,r);
   const v=r.visit;
   if(v.stage===0){
    if(Passos.toward(inside,v.a,v.front.x,v.front.y,.69)){v.a.moving=false;v.stage=1;v.a.face='s';v.a.flip=v.a.x>inside.exit.x}
   }else if(v.stage===1){if(--r.rest<80)v.stage=2}
   else if(Passos.toward(inside,v.a,inside.exit.x,inside.exit.y-4,.76))leave(r);
   return
  }
  if(r.wait>0){r.wait--;a.moving=false;return}
  const p=r.stops[r.n];
  if(Passos.toward(sc,a,p.x,p.y,r.speed)){
   const reached=Math.hypot(a.x-p.x,a.y-p.y)<2;
   advance(r);
   if(p.style&&reached){
    r.door=p.id;r.rest=365+(a.resident*23)%200+(CidadeLuz.target?140:0);
    a.hidden=true;a.alpha=null
   }else if(!p.style)a.face=r.n%2?'d':'s'
  }
 }
 function social(sc){
  if(sc.chat){
   const c=sc.chat;
   if(--c.time<=0||c.a.hidden||c.b.hidden||!sc.byPerson[c.a.resident]||!sc.byPerson[c.b.resident])sc.chat=null;
   return
  }
  if(++sc.social%30||sc.social<120||Casos.busy()||Missoes.state().ticks)return;
  for(const [i,j,left,right] of pairs){
   const a=sc.byPerson[i],b=sc.byPerson[j];
   if(!a||!b||a.hidden||b.hidden||Math.abs(P.x-a.x)>98||Math.abs(P.y-a.y)>69||
    (a.quiet||0)>G.t||dist(a.x,a.y,b.x,b.y)>72||!Passos.clear(sc,a.x,a.y,b.x,b.y))continue;
   a.quiet=b.quiet=G.t+1400;a.moving=b.moving=false;
   setFacing(a,b.x-a.x,b.y-a.y);setFacing(b,a.x-b.x,a.y-b.y);
   sc.chat={a,b,left,right,time:208};break
  }
 }
 function tick(sc){
  const inside=sc===SCN.visita?sc:null;
  social(sc);
  const speaking=a=>sc.chat&&(sc.chat.a===a||sc.chat.b===a);
  for(const r of SCN.cidade.peds){
   if(speaking(r.a)||speaking(r.visit?.a))continue;
   outside(SCN.cidade,r,inside)
  }
  if(inside)for(const v of inside.locals){
   if(speaking(v.a))continue;
   if(v.wait>0){v.wait--;continue}
   const p=v.back?v.origin:v.dest;
   if(Passos.toward(sc,v.a,p.x,p.y,.35)){v.back=!v.back;v.wait=134+v.a.resident%6*28;v.a.moving=false}
  }
  for(const a of sc.actors)if(a!==P&&!a.hidden){
   const k=Math.abs(a.x-P.x),dy=a.y-P.y;
   a.alpha=dy>=0&&dy<34&&k<17?clamp(Math.max(k*.075,dy*.033),.24,1):null;
   if(!a.moving&&!speaking(a)&&k<26&&Math.abs(dy)<24)setFacing(a,P.x-a.x,-dy)
  }
 }
 function bubble(sc){
  const c=sc.chat;
  if(!c||G.cut||dlg.on||Missoes.state().ticks||Casos.busy())return;
  const a=c.time>105?c.a:c.b,msg=a===c.a?c.left:c.right,w=textW(msg,1)+10;
  if(Math.abs(a.x-P.x)>107||Math.abs(a.y-P.y)>68)return;
  const x=clamp(Math.round(a.x-w/2),cam.x+2,cam.x+238-w),y=Math.round(a.y-51);
  if(y<cam.y+19||y>cam.y+139||Math.abs(a.x-P.x)<w/2+6&&y+12>P.y-36&&y<P.y)return;
  ctx.fillStyle='#1c2034';ctx.fillRect(x,y,w,13);ctx.fillRect(a.x-2,y+12,5,3);
  ctx.fillStyle='#ffe5bb';ctx.fillRect(x+1,y+1,w-2,11);
  text(msg,x+5,y+4,'#252033',1,'l',null)
 }
 function nearest(sc){
  let best,d=25;
  for(const a of sc.actors){
   if(a===P||a.hidden||a.resident==null)continue;
   const k=dist(P.x,P.y,a.x,a.y);
   if(k>=d||!Passos.clear(sc,P.x,P.y,a.x,a.y))continue;
   best=a;d=k
  }
  return best
 }
 async function talk(sc,a){
  sc.chat=null;G.cut=true;P.moving=a.moving=false;hint('');
  const i=a.resident;
  setFacing(a,P.x-a.x,P.y-a.y);setFacing(P,a.x-P.x,a.y-P.y);
  try{
   const log=shibuya().met??={};
   const alt=!!CidadeLuz.target||!!log[i];
   await voice(i,Casos.reaction(i)||elenco[i][alt?2:1]);
   log[i]=1
  }finally{G.cut=false;releaseControls();Missoes.save()}
 }
 return {setup,room,remember,tick,nearest,talk,name,voice,bubble}
})();
