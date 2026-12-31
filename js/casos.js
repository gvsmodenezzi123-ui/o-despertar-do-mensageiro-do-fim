// Só estados concluídos, pistas e decisões ficam no save. As referências à cena são transitórias.
const Casos=(()=>{
 const defs=[
  {id:'film',title:'O domingo que faltava',who:0,steps:[
   ['vizinha',0,'Fumiko encontrou um envelope com o nome de Shin na casa das glicínias.'],
   ['book',42,'Na livraria, pergunte a Itsuki pelo livro que seu tio deixou para encadernar.'],
   ['shrine',44,'Mostre a tira de filme a Yuna no santuário.','O livro vem imediatamente antes do portão.'],
   ['cinema',43,'Kino pode montar o filme na sala de projeção do cinema.','Livro, depois portão. A chuva cai logo após o portão. O banco já está molhado.']
  ]},
  {id:'bus',title:'O banco da janela',who:11,steps:[
   ['onibus',11,'Akari espera o irmão no ponto. A linha já terminou o percurso.'],
   ['hotel',54,'Descubra o que Yoko viu da janela do hotel da estação.'],
   ['station',51,'Confira os horários com Akio dentro da estação.','A câmera marcou 7h19 na passagem do trem e 7h16 quando o menino passou.'],
   ['vao599',29,'Encontre Hibiki perto dos trilhos. Descubra qual passagem ele usou.','O trem passou às 7h12. Na gravação, o trem aparece às 7h19 e o menino às 7h16. O vão leste abriu às 7h10.']
  ]},
  {id:'radio',title:'Voz no canal zero',who:47,steps:[
   ['music',47,'Chie captou uma chamada de emergência na loja de discos. A data é de amanhã.'],
   ['ramen',45,'Compare a gravação com o rádio de Mako na casa de lámen.'],
   ['crossing',null,'Meça a interferência no cruzamento de Shibuya.','A primeira leitura é cinco.'],
   ['music',47,'Volte à loja e ajuste os seletores do receptor.','Alinhe as somas A+B, B+C e A+B+C com 5, 0 e 3. A contagem recomeça a cada seis.']
  ]},
  {id:'pond',title:'O rio ao contrário',who:19,steps:[
   ['park',19,'As carpas de Suzu estão nadando contra uma corrente que não existe.'],
   ['fonte',null,'Registre a pulsação da fonte de Meiryo.','Aperte Ação quando os dois anéis coincidirem.'],
   ['torii',null,'A água passa sob os degraus do torii. Registre dois pulsos seguidos.'],
   ['park',19,'Volte à ponte do jardim e sincronize três pulsações.']
  ]},
  {id:'boat',title:'A barca do cais',who:31,steps:[
   ['feira',31,'A barca do Daigo só poderá fazer três travessias. Há dezoito pessoas no cais.'],
   ['gallery',49,'Natsuki reuniu a lista de passageiros na galeria coberta.'],
   ['cafe',41,'Pergunte à Nozomi, no café da esquina, qual grupo precisa partir primeiro.','As crianças precisam ir com o guia e antes da feira.'],
   ['feira',31,'Volte ao Daigo e organize as três viagens.','Seis vagas por viagem. Primeiro a clínica. Crianças e guia antes da feira.']
  ]}
 ];
 const indoor=new Set(['book','shrine','cinema','hotel','station','music','ramen','gallery','cafe']);
 const data=()=>shibuya().casos??={film:0,bus:0,radio:0,pond:0,boat:0,dials:[0,0,0]};
 let water=null,escort=null,page=0;
 function reset(){water=null;escort=null;page=0}
 function ended(d,q){
  switch(d.id){
   case 'film':return q.print==='album'?'O negativo ficou com Fumiko. Você leva uma tira do álbum costurada à mão.':'Você guardou a foto da manga do seu tio. Há um ponto de costura estranho na borda.';
   case 'bus':return q.shelter==='inn'?'Hibiki se abrigou na pensão. Tae reservou pão para a turma de Meiryo.':'Hibiki chegou à estação. Akio emprestou uma lanterna para sinalizar a queda de escombros.';
   case 'radio':return q.channel==='school'?'A escola recebeu o aviso. Você ganhou tempo para desviar dos desabamentos.':'A gravação foi transmitida para o bairro. Os moradores já sabem aonde ir.';
   case 'pond':return 'Suzu reabriu o desvio do jardim. O corredor de Meiryo agora tem aspersores de emergência.';
   case 'boat':return q.cargo==='clinic'?'O posto recebeu os curativos da barca. Há suprimentos extras na recepção.':'Ferramentas entregues à oficina. O mosquetão do Daigo pode ajudar em Belt.'
  }
 }
 function entries(){
  const q=data();
  return defs.map((d,n)=>{
   const step=q[d.id],done=step===4;
   let [place,person,note,clue]=done?[null,null,ended(d,q)]:d.steps[step];
   if(d.id==='bus'&&escort&&!escort.returning){
    place=q.shelter;person=null;note='Acompanhe Hibiki até '+(place==='inn'?'a pensão':'a estação')+'. Ande perto dele e pare nos tremores.';
    clue='A barra indica confiança. Espere por ele para recuperar. Use Ação na entrada.'
   }
   const investigate=d.id==='bus'&&step===3&&!escort;
   return {...d,place,person,note,clue,investigate,inside:indoor.has(place)&&person!==null,started:step>0,done,index:n+2}
  })
 }
 function point(id){return SCN.cidade.points.find(p=>p.id===id)}
 const sirens={
  21:'A luz do primeiro relé ainda está acesa. Dessa vez não vou precisar segurar o fio.',
  23:'Três toques longos. Fazia anos que a sirene não chegava até aqui.',
  25:'Ouvi o encarregado pelo rádio. Já contou a equipe toda lá em cima.',
  28:'O primeiro toque assustou os pombos. No terceiro, o último operário saiu do túnel.'
 };
 const broadcast={
  1:'Ouvi a Chie no alto-falante. Vou levar as crianças pela escada do santuário.',
  6:'Se a quadra tremer de novo, a turma sabe pra onde correr.',
  9:'Deixei a bola pra trás assim que ouvi o aviso. Alcançar o time é mais importante.',
  13:'Tirei as bancas debaixo do teto de vidro. Foi a Chie que avisou?',
  15:'Aquela agulha de reserva fez falta, hein? Até aqui ouvi a gravação da Mori.',
  17:'Apaguei o fogão na hora do aviso. Agora estou contando gente em vez de tigelas.',
  23:'O aviso do rádio chegou até a ponte vermelha. Minha mãe já está a caminho.',
  32:'Passei o aviso pro maquinista. O trem vai esperar a plataforma esvaziar.',
  35:'Ouvi o aviso da Chie e separei mais dois cobertores. Pode mandar o pessoal.',
  54:'Desliguei os elevadores assim que o rádio chiou. Quem descer vai pela escada.'
 };
 function reaction(i){
  const q=data(),r=Missoes.state();
  if(r.power===31&&i===57)return 'As duas equipes já saíram. Ouvi até os alunos do Meiryo testando o sinal.';
  if(q.bus===4&&i===28)return 'Encontrei o dono daquela luva! A irmã dele passou aqui correndo.';
  if(r.power===31&&sirens[i])return sirens[i];
  if(r.leg===4&&i===56)return 'Minha irmã mandou uma foto do trem. Obrigada por ter corrido por nós, Shin.';
  if(r.leg===4&&i===40)return 'O maquinista confirmou pelo rádio. O estojo chegou antes da partida!';
  if(q.film===4&&i===0)return q.print==='album'?'Montei uma página só pra vocês. Vou deixar uma cópia na sua caixa de correio.':'Ainda consigo reconhecer o casaco do seu tio por aquela manga.';
  if(q.bus===4&&i===29)return 'Contei até oito, abri os olhos e você ainda estava lá.';
  if(q.bus===4&&i===11)return q.shelter==='inn'?'A Tae ligou da pensão. Ele já pediu um segundo prato.':'Meu irmão me mandou uma foto da plataforma. Vou buscá-lo agora.';
  if(q.radio===4&&i===47)return 'A fita acabou, mas olha a agulha. Ela continua gravando.';
  if(q.channel==='all'&&broadcast[i])return broadcast[i];
  if(q.pond===4&&i===18)return 'Desenhei a sombra da carpa de novo. Ainda bem que trouxe a borracha.';
  if(q.pond===4&&i===19)return 'As carpas estão comendo de novo. Uma delas tinha uma fita da escola presa na cauda.';
  if(q.boat===4&&i===31)return 'Dezoito nomes riscados, um por um. A mochila do guia ficou na barca. Vou levar pra ele.';
  if(q.boat===4&&i===41)return 'Fiz um bule de café pra cada viagem. O Daigo trouxe os três de volta vazios.';
  if(q.boat===4&&i===49)return 'Os feirantes ligaram do outro lado. As crianças querem dar outra volta!';
  if(q.bus===4&&q.shelter==='inn'&&i===55)return 'Deixei a cortina aberta. Ele quer ver a irmã vir pela praça.';
  if(i===56&&r.attempts)return 'Já avisei que você vai pelo vão dos trilhos. Temos mais uma chance.';
  return ''
 }
 async function film(q){
  switch(q.film){
   case 0:
    await Vida.voice(0,'Seu tio fugia das fotos, lembra? Até no domingo em que me emprestou a câmera.');
    await Vida.voice(0,'Achei meio rolo de filme. A outra metade ficou num livro que ele levou pro Itsuki. Quer procurar?');
    return !(await choose(['Procurar o filme','Outra hora'],'A borda do envelope tem a data do último domingo dos seus tios.'));
   case 1:
    await Vida.voice(42,'Olha só. O livro no balcão e, no quadro seguinte, o portão vermelho. As perfurações encaixam.');
    await Vida.voice(42,'Tem uma fita do santuário enrolada no rolo. A Yuna deve reconhecer.');
    return true;
   case 2:
    await Vida.voice(44,'Lembro desse dia. Começou a chover logo depois da foto do portão. Vocês sentaram num banco molhado.');
    await narr('Por dentro da fita há uma folha dobrada do velho livro.');gotPage(1);return true;
   case 3:
    await Vida.voice(43,'Se eu emendar na ordem errada, o último quadro some na passagem da luz. Me ajuda?');
    if(!await Celular.photo())return false;
    await narr('No vidro atrás do banco vazio, uma manga escura cobre a cabeça de Shin. Ele ouve o som da chuva na gola.');
    await say('hakkai','— Ele dizia que não ia chover. E levava o casaco mesmo assim.');
    q.print=await choose(['Ficar com a foto','Dar o filme a Fumiko'],'O negativo só aguenta mais uma cópia.')?'album':'photo';
    await narr(q.print==='album'?'Fumiko recebe o filme. Ela deixa com Shin uma tira de tecido do álbum da família.':'Shin guarda a foto no bolso da camisa. Há um fio dourado na manga do tio.');
    return true
  }
 }
 async function radio(q){
  switch(q.radio){
   case 0:
    await Vida.voice(47,'Escuta. Essa é a professora Mori chamando a turma no pátio. Só que a gravação tem a data de amanhã.');
    return !(await choose(['Rastrear a voz','Agora não'],'O receptor da casa de lámen também gravou o sinal.'));
   case 1:
    await Vida.voice(45,'O ponteiro parou no cinco quando a professora falou. A seguir veio um ruído dos semáforos.');
    return true;
   case 2:
    sfx.static();await narr('As faixas do receptor pulsam junto com os semáforos. O segundo canal fica mudo. O terceiro pisca três vezes.');
    await say('hakkai','— Cinco, zero, três. Preciso voltar à loja.');return true;
   case 3:
    if(!await Celular.radio(q.dials))return false;
    await say('teacher:PROF. MORI  ·  GRAVAÇÃO','— Afastem-se da luz no chão! É onde a viga vai cair!');
    await Vida.voice(47,'Só temos bateria pra um aviso. Escolhe uma frequência.');
    q.channel=await choose(['Meiryo','Bairro inteiro'],'Escola recebe um alerta preciso. A transmissão aberta alcança os moradores.')?'all':'school';
    if(q.channel==='all')G.prog.items.curativo++;
    return true
  }
 }
 async function boat(q){
  switch(q.boat){
   case 0:
    await Vida.voice(31,'Quando fecharem as pontes, vou ter dezoito pessoas na margem e seis coletes. Dá tempo de cruzar três vezes.');
    return !(await choose(['Montar as equipes','Mais tarde'],'Natsuki tem a lista na galeria.'));
   case 1:
    await Vida.voice(49,'São cinco crianças e um guia. Eles não se separam e precisam embarcar antes do pessoal da feira.');
    await Vida.voice(49,'Deixei a escala de plantão com a Nozomi no café.');return true;
   case 2:
    await Vida.voice(41,'A dupla da clínica tem que ir primeiro. Os quatro da oficina carregam a maca juntos. Ninguém pode ficar pra trás.');
    return true;
   case 3:
    if(!await Celular.ferry())return false;
    await Vida.voice(31,'Fechado. Três viagens, sem separar ninguém. A caixa impermeável cabe debaixo do meu banco.');
    q.cargo=await choose(['Curativos','Ferramentas'],'Qual carga vai seca? Curativos ajudam no colégio. Ferramentas rendem um mosquetão.')?'tools':'clinic';
    return true
  }
 }
 // O anel interno é o alvo. Os três locais têm velocidades e janelas diferentes.
 function measure(count){
  return new Promise(resolve=>{
   G.tapAdvance=true;$('toast').classList.remove('on');
   water={count,hit:0,t:0,period:[0,96,84,74][count]*(RM?1.6:1),tol:[0,10,8,7][count]*(RM?1.6:1),resolve}
  })
 }
 async function pond(q){
  if(!q.pond){
   await Vida.voice(19,'O reflexo das carpas está nadando um instante à frente delas. A mesma água passa por baixo do colégio.');
   return !(await choose(['Medir o pulso','Depois'],'Compare a fonte, o torii e este lago.'))
  }
  await narr('Toque em '+(TOUCH?'Ação':'Z')+' quando o círculo tocar o anel dourado. Acerte '+q.pond+' '+(q.pond===1?'vez':'vezes seguidas')+'. '+(TOUCH?'Sair':'X')+' cancela.');
  if(!await measure(q.pond))return false;
  if(q.pond===1)await narr('O anel aponta para a escadaria do santuário. A água está correndo morro acima.');
  if(q.pond===2)await narr('O eco sob os degraus denuncia uma comporta travada. Volte ao jardim das carpas.');
  if(q.pond===3)await Vida.voice(19,'Soltou! Agora a água do jardim consegue abastecer os aspersores do Meiryo.');
  return true
 }
 function pulse(){
  const w=water;if(!w)return false;
  w.t++;
  if(inp.p('dash')){inp.eat('dash');water=null;G.tapAdvance=false;w.resolve(false);return true}
  if(inp.p('atk')){
   inp.eat('atk');
   if(Math.abs(w.t-w.period*.67)<=w.tol){
    w.hit++;sfx.blip();w.t=0;
    if(w.hit===w.count){water=null;G.tapAdvance=false;w.resolve(true)}
   }else{w.hit=0;w.t=0;w.miss=24;sfx.fizzle()}
  }else if(w.t>w.period){w.t=0;w.hit=0;w.miss=24}
  if(w.miss)w.miss--;
  return true
 }
 function rings(){
  const w=water;if(!w)return;
  const x=Math.round(P.x),y=Math.round(P.y-20);
  const ok=Math.abs(w.t-w.period*.67)<=w.tol;
  ctx.save();ctx.fillStyle='#0b15316e';ctx.fillRect(cam.x,cam.y,VIEW.w,VIEW.h);
  function circle(r,color,l){ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.strokeStyle=color;ctx.lineWidth=l;ctx.stroke()}
  circle(23,'#ffc66574',92*w.tol/w.period);circle(23,'#ffe091',1.5);
  circle(23+46*(.67-w.t/w.period),ok?'#98ffdd':'#afeaff',2);
  ctx.fillStyle='#13162d';ctx.fillRect(x-47,y+38,94,13);
  text((w.miss?'REPETIR':ok?'AGORA':'PULSO')+'   '+w.hit+'/'+w.count,x,y+42,w.miss?'#ffafa6':ok?'#82f8d8':'#ffebbd',1,'c');
  ctx.restore()
 }
 async function bus(q,sc,id){
  switch(q.bus){
   case 0:
    await Vida.voice(11,'Meu irmão me mandou uma foto nossa no ônibus. Eu nem saí daqui. Quem está sentada no meu lugar?');
    return !(await choose(['Procurar Hibiki','Ainda não'],'A câmera do hotel cobre os trilhos.'));
   case 1:
    await Vida.voice(54,'A câmera marcou 7h19 na passagem do trem e 7h16 quando vi o menino. Nosso relógio está adiantado.');
    return true;
   case 2:
    await Vida.voice(51,'O último trem passou às 7h12. Só abrimos a passagem leste às 7h10. Antes disso, todo mundo saía pelo oeste.');
    return true;
   case 3:
    if(!escort){
     if(id==='vao1264'){await narr('O cadeado ainda estava fechado quando ele passou. A gravação estava sete minutos adiantada.');return false}
     await Vida.voice(29,'Ela tinha a voz da minha irmã. Mas o vidro do ônibus não mostrava ninguém ao meu lado.');
     const dest=await choose(['Pensão','Estação','Esperar'],'Leve Hibiki a um abrigo. Ande perto dele e pare quando o chão tremer.');
     if(dest===2)return false;
     q.shelter=dest?'station':'inn';
     const a=sc.byPerson[29];
     escort={a,trust:100,t:0,trail:[],home:{x:a.x,y:a.y}};
     toast('Espere por Hibiki se ele ficar para trás.');
     return false
    }
    if(dist(P.x,P.y,escort.a.x,escort.a.y)>48){toast('Espere Hibiki chegar.');return false}
    await Vida.voice(29,'Dessa vez sou eu que vou escolher o banco. Fico na janela.');
    escort.a.hidden=true;escort=null;
    if(q.shelter==='inn')G.prog.items.pao++;
    else G.prog.items.cha++;
    return true
  }
 }
 function release(sc){
  const e=escort;
  if(!e||e.returning)return;
  e.returning=true;e.back=sc.grid.route(e.a,e.home);
  Missoes.target(sc,'vao599');Missoes.refresh();Missoes.save();
  toast('Hibiki vai esperar no vão oeste. As pistas foram mantidas.')
 }
 function follow(sc){
  if(!escort)return;
  const e=escort,a=e.a,d=dist(P.x,P.y,a.x,a.y);
  if(e.returning){
   const p=e.back[0]||e.home;
   if(Passos.toward(sc,a,p.x,p.y,1.45,true)){
    e.back.shift();
    if(dist(a.x,a.y,e.home.x,e.home.y)<3){escort=null;Missoes.refresh();Missoes.save()}
   }
   return
  }
  const p=e.trail.at(-1)||a;
  if(dist(P.x,P.y,p.x,p.y)>5)e.trail.push({x:P.x,y:P.y});
  const phase=++e.t%205;
  if(phase===134)sfx.rubble();
  if(phase>=160){
   a.moving=false;if(P.moving)e.trust-=1.6
  }else{
   if(e.trail.length&&d>17){
    const n=e.trail[0];if(Passos.toward(sc,a,n.x,n.y,1.65,true))e.trail.shift()
   }else{a.moving=false;e.trail.length=0}
   if(d<35&&!P.moving)e.trust=Math.min(100,e.trust+.48)
  }
  if(d>62)e.trust-=1;
  if(e.trust<=0)release(sc)
 }
 function busy(){return !!(water||escort&&!escort.returning)}
 function contact(sc,entry){
  if(entry.done)return null;
  if(sc===SCN.visita)return entry.inside&&entry.place===sc.door.id?sc.byPerson[entry.person]:null;
  if(entry.inside)return null;
  if(entry.id==='bus'&&escort?.returning)return null;
  return entry.person===null?point(entry.place):sc.byPerson[entry.person]
 }
 function near(sc,entries){
  if(Missoes.state().ticks)return;
  for(const e of entries){
   if(escort&&!escort.returning&&e.id!=='bus')continue;
   const a=contact(sc,e);
   if(a&&!a.hidden&&dist(P.x,P.y,a.x,a.y)<26&&Passos.clear(sc,P.x,P.y,a.x,a.y))return e;
   if(e.id==='bus'&&data().bus===3&&!escort&&sc===SCN.cidade){
    const east=point('vao1264');
    if(dist(P.x,P.y,east.x,east.y)<22)return {...e,place:east.id}
   }
  }
 }
 const actions={film,radio,pond,bus,boat};
 async function act(sc,e){
  const q=data(),id=e.id,who=contact(sc,e);
  G.cut=true;P.moving=false;sc.chat=null;hint('');obj('');page=e.index;
  if(who?.resident!=null){
   who.moving=false;setFacing(who,P.x-who.x,P.y-who.y);setFacing(P,who.x-P.x,who.y-P.y)
  }
  try{
   const success=await actions[id](q,sc,e.place);
   if(success)q[id]++;
   Missoes.refresh();
   if(success||escort&&!escort.returning){
    const job=entries().find(a=>a.id===id);
    if(job.done){
     gainXP(24);sfx.ok();Missoes.target(SCN.cidade,null);
     toast(job.title+' · +24 XP')
    }else if(job.investigate){
     Missoes.target(SCN.cidade,null);toast('Compare os horários no diário e escolha uma passagem.')
    }else{
     Missoes.target(SCN.cidade,job.place);
     toast('Próxima pista · '+point(job.place).name)
    }
   }
  }finally{releaseControls();G.cut=false;Missoes.save()}
 }
 function draw(sc,entries){
  if(water){rings();return}
  if(escort&&!escort.returning){
   const x=Math.round(cam.x+VIEW.w/2),y=Math.round(cam.y+5),t=escort.t%205;
   ctx.fillStyle='#121729';ctx.fillRect(x-56,y,112,17);
   text(t>=160?'PARE':t>=134?'ATENÇÃO':escort.trust<50?'ESPERE':'HIBIKI',x,y+3,t>=160?'#ff8888':'#fff0bd',1,'c');
   ctx.fillStyle=t>=160?'#ff8589':'#89eed0';ctx.fillRect(x-51,y+11,Math.round(102*escort.trust/100),3)
  }
  if(sc!==SCN.visita)return;
  for(const e of entries){
   const a=contact(sc,e);if(!a)continue;
   Missoes.marker(a,'?')
  }
 }
 function extraPins(pins){
  if(data().bus===3&&!escort){
   pins.vao599=['?','Verificar passagem'];pins.vao1264=['?','Verificar passagem']
  }
 }
 return {entries,data,reaction,reset,busy,follow,release,near,act,pulse,draw,extraPins,
  get page(){return page},set page(v){page=v},get escort(){return escort},get measuring(){return !!water}}
})();
