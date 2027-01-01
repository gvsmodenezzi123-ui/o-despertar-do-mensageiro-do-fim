/* Rotas de uso cotidiano e de evacuação. Dados persistentes ficam em shibuya(). */
const Campus=(()=>{
 const names={lane:'Escadaria do santuário',lobby:'Recepção',canteen:'Cantina',roof:'Terraço',court:'Pátio interno',gym:'Ginásio',studio:'Clube de artes',service:'Ala B'};
 const west=[18,219,-14,0],east=[542,219,14,0],south=[280,310,0,15],up=[277,147,0,-22],gate=[464,154,0,-21];
 function link(sc,way,label,fn){
  const [x,y,dx,dy]=way;
  const it={x,y,r:22,exit:label,way,label,fn:async()=>{
   if(sc.evacuating){toast('Leve os dois até Kuro primeiro');return}
   await walkTo(P,x+dx,y+dy,2);sfx.door();await fadeTo(1,13);await fn()
  }};
  sc.ints.push(it);return it
 }
 function task(sc,x,y,label,fn,r=23){
  const it={x,y,label,fn,r};sc.ints.push(it);return it
 }
 function person(sc,id,x,y,label,fn,opt){
  const a=npcObj(sc,id,x,y,opt);sc.ints.push({a,r:26,label,fn});return a
 }
 function prop(sc,im,x,y){sc.props.push(propObj(im,x-Math.round(im.width/2),y-im.height,{base:y}))}
 function goTo(id,at,period='day'){go('campus',{id,at,period})}
 function follow(sc){
  if(!P.moving||G.cut)return;
  sc.trace.push([P.x,P.y]);if(sc.trace.length>40)sc.trace.shift()
 }
 function trail(sc,a,n){
  const v=sc.trace[sc.trace.length-n];
  if(!v||G.cut||!a)return;
  const x=v[0]-a.x,y=v[1]-a.y,l=Math.hypot(x,y);
  a.moving=l>2;
  if(a.moving){Passos.toward(sc,a,v[0],v[1],1.85)}
 }
 function commuter(sc,id,x,y,X,Y,pause=90){
  const a=npcObj(sc,id,x,y,{face:'s'});
  (sc.commuters??=[]).push({a,x,y,X,Y,delay:pause,back:false})
 }
 function routines(sc){
  if(G.cut)return;
  for(const p of sc.commuters||[]){
   if(p.a.goal||--p.delay>0)continue;
   walkTo(p.a,p.back?p.x:p.X,p.back?p.y:p.Y,.69);p.back=!p.back;p.delay=97
  }
 }
 // Passagem de serviço descoberta com Nao. Não existe na evacuação.
 function riverside(sc){
  if(shibuya().openCity){
   link(sc,C1WAY.courtGate,'Sair pelo jardim de Meiryo',()=>Passagens.exit('lateral')).sign='JARDIM';return
  }
  link(sc,C1WAY.courtGate,'Descer ao rio pelo portão lateral',()=>go('river',{ret:landing(C1WAY.riverGate)})).sign='RIO'
 }
 function doors(sc){
  const a=sc.period==='ash',morning=!sc.ruin;
  function join(way,label,id,at,sign){
   const d=link(sc,way,label,()=>goTo(id,at,sc.period));d.sign=sign
  }
  function exit(way,label,sign,fn){link(sc,way,label,fn).sign=sign}
  switch(sc.id){
   case 'lane':
    if(shibuya().openCity){
     exit(C1WAY.laneBack,'Descer para o torii','SHIBUYA',()=>Passagens.exit('torii'));
     exit(C1WAY.laneUp,'Subir ao santuário','TEMPLO',()=>Passagens.exit('shrine'));break
    }
    exit(C1WAY.laneBack,'Voltar a Dōgenzaka','BAIRRO',()=>go('dogen',{ret:landing([666,134,0,-18])}));
    exit(C1WAY.laneUp,'Descer para a galeria','LOJAS',()=>go('arcade',{ret:landing(C1WAY.stair)}));break;
   case 'lobby':
    if(morning){
     exit(south,shibuya().openCity?'Voltar a Shibuya':'Voltar à rua do café','PORTÃO',()=>{
      if(shibuya().openCity)return Passagens.exit('school');
      go('street',{ret:{x:1385,y:137}})
     });
     exit(up,'Subir para o segundo andar','2º ANDAR',()=>go('school',G.prog.seen.upper?{ret:landing(C1WAY.school)}:{}))
    }else if(!a)exit([87,310,0,16],'Subir pela Ala B','ALA B',()=>go('schoolLoop',{room:'ala_b',entry:[561,110,0,-12]}));
    join([451,138,0,-12],'Visitar a cantina','canteen',south);
    if(sc.period==='fire')exit(east,'Ir ao pátio','PÁTIO',()=>go('schoolLoop',{room:'patio_interno',entry:[18,227,-14,0]}));
    else join(east,'Ir ao pátio','court',west,'PÁTIO');break;
   case 'canteen':join(south,'Voltar à recepção','lobby',[451,138,0,-12],'SAGUÃO');break;
   case 'roof':
    if(morning)exit(west,'Descer para o segundo andar','SALAS',()=>go('school',{ret:landing([962,181,14,0],44)}));
    else if(!a){
     exit([109,310,0,16],'Descer pela Ala B','ALA B',()=>go('schoolLoop',{room:'ala_b',entry:[921,110,0,-12]}));
     exit([493,145,0,-15],'Descer a escada de incêndio','PÁTIO',()=>go('schoolLoop',{room:'patio_interno',entry:south}))
    }
    if(a)join(west,'Voltar à escada','court',east,'PÁTIO');break;
   case 'court':
    join(west,'Voltar à recepção','lobby',east,'SAGUÃO');
    if(a){
     exit(gate,'Voltar a Lúcios','GINÁSIO',()=>go('epi',{back:true,noCk:true}));
     join(east,'Subir ao terraço','roof',west,'TERRAÇO')
    }else{
     if(morning&&shibuya().sketch)riverside(sc);
     join(gate,'Entrar no ginásio','gym',south);
     join(east,'Conhecer a Ala B','service',west,'ALA B')
    }
    break;
   case 'service':
    join(west,'Voltar ao pátio','court',east,'PÁTIO');
    exit(C1WAY.maintenance,'Subir para a 2-A','2-A',()=>go('school',{ret:landing([860,233,0,16])}));break;
   case 'gym':join(south,'Voltar ao pátio','court',gate,'PÁTIO');break
  }
 }
 function lane(sc,s){
  const a=npcObj(sc,'obaa',253,169,{face:'u'});
  sc.ints.push({a,r:25,label:'Ouvir dona Fumiko',fn:async()=>{
   if(s.catHome)return say('obaa','— A sineta já estava na coleira quando adotei o Mugi. Obrigada por trazer ele de volta.');
   s.catAsked=true;
   await say('obaa','— Ouve esse sininho? É o Mugi. Fugiu na hora do banho. Ele volta se a gente se abaixa e espera.');
   await say('hakkai','— O pretinho? Deixa comigo.')
  }});
  sc.solids.push({x:30,y:166,w:108,h:10});
  sc.cat={x:s.catHome?277:452,y:s.catHome?166:254,flee:0};
  task(sc,265,141,'Ler o pedido na madeira',async()=>{
   await narr('“Quero que minha irmã consiga subir estes degraus sem parar pra descansar.”');
   await narr('A assinatura é um desenho de passarinho. Uma das asas é enorme.');
   s.wish=true;talkOnce('wish',5)
  },16);
  prop(sc,PROP.bike,90,278);prop(sc,PROP.bags,420,278);
  commuter(sc,'ped2',50,187,154,188)
 }
 function cat(sc,s){
  if(s.catHome||G.cut)return;
  const c=sc.cat,d=dist(P.x,P.y,c.x,c.y);
  if(c.flee){
   c.flee--;c.x+=c.vx;c.y+=c.vy;return
  }
  if(d<86&&G.t%80===0){A.tone(1260,.14,'sine',.055);A.tone(1730,.23,'sine',.04,0,.12)}
  if(d<32&&P.moving){
   sc.calm=0;P.pose=null;
   const X=c.x>280?140:451,Y=c.y>220?196:254;
   c.flee=84;c.vx=(X-c.x)/84;c.vy=(Y-c.y)/84;sfx.cat();toast('Mugi se assusta de perto. Pare a alguns passos dele.');return
  }
  if(d<72&&!P.moving){
   if(!sc.calm)sc.calm=0;
   if(++sc.calm===6){P.pose='crouch';P.face='s';P.flip=c.x<P.x;sfx.cat()}
   if(sc.calm>25&&d>15){c.x+=(P.x-c.x)/d;c.y+=(P.y-c.y)/d}
   if(sc.calm>30&&d<16){
    s.catHome=true;P.pose=null;sfx.ok();talkOnce('mugi',12);Manha.save();
    walkTo(sc.actors[1],c.x-14,c.y+1,1.5);
    bark('obaa','— Mugi! O moço da cantina é meu filho. Fala que eu mandei caprichar no seu lanche.',240)
   }
  }else if(sc.calm){sc.calm=0;P.pose=null}
 }
 function morning(sc,s){
  switch(sc.id){
   case 'lane':lane(sc,s);return;
   case 'lobby':
    prop(sc,SR.p.tdesk,105,198);prop(sc,PROP.locker,522,149);
    person(sc,'npc1',106,173,'Pedir informações',async()=>{
     await say('npc1:ZELADOR','— A escada no centro sobe pras salas. A cantina fica aqui embaixo, pela porta de vidro.');
     await say('npc1:ZELADOR','— A quadra fica depois da fonte. O Kuro anda treinando lá antes da aula.')
    });
    if(s.openCity){
     for(const [i,...walk] of [[36,35,245,285,170,3],[37,515,193,390,152,21],[38,100,263,475,263,52]]){
      commuter(sc,Moradores.key(i),...walk);
      const a=sc.commuters.at(-1).a;a.resident=i;
      sc.ints.push({a,r:20,label:Vida.name(i),fn:()=>Vida.talk(sc,a)})
     }
    }else{
     commuter(sc,'ped2',35,245,285,170,3);commuter(sc,'ped4',515,193,390,152,21);
     commuter(sc,'ped1',100,263,475,263,52)
    }
    break;
   case 'canteen':
    for(const x of [112,255,395])for(const y of [207,275])prop(sc,SR.p.table,x,y);
    prop(sc,SR.p.cooler,495,156);
    person(sc,'npc2',181,161,'Pedir o lanche',async()=>{
     if(s.lunch&&(!s.catHome||s.extraBread))return say('npc2:CANTINEIRO','— O resto é pro turno da tarde, campeão.');
     await say('npc2:CANTINEIRO',s.catHome?'— Foi você que achou o gato da mãe? Leva esse também. Ainda tá quentinho.':'— É o último pão de melão. O Kuro passou aqui três vezes.');
     if(!s.lunch)giveItem('pao');if(s.catHome&&!s.extraBread){giveItem('pao');s.extraBread=true}s.lunch=true;sfx.ok()
    });
    person(sc,'kuro',358,220,'Dividir o café com Kuro',async()=>{
     if(s.breakfast)return say('kuro','— Na quadra eu te ensino o passe. Sem quebrar nada, juro.','grin');
     await say('kuro','— Sabia que eu passei três vezes na primeira série? Ia deixar meu irmão na porta e ele me puxava de volta.');
     await say('hakkai','— E como ele entrou na quarta?');
     await say('kuro','— Dei a mão. Pedi pra ele me levar. O moleque foi todo orgulhoso.');
     s.breakfast=true;talkOnce('breadStory',8)
    });
    commuter(sc,'ped3',450,238,181,238);npcObj(sc,'ped4',259,218);break;
   case 'roof':
    prop(sc,PROP.crate,475,166);
    person(sc,'haru',277,164,'Ficar com Haru',async()=>{
     if(s.roof)return say('haru',s.roof==='dream'?'— Duas vezes na minha mão se ficar com medo. Eu aperto de volta.':'— Guarda esse pedacinho de céu só pra gente, tá?','smile');
     await walkTo(P,250,165,1.7);P.face='u';sc.friend.face='u';
     await say('haru',s.home?.reply==='dream'?'— Pensei no que você falou. Quer me contar o resto?':s.home?.reply==='silent'?'— Aqui dá pra conversar sem o Kuro ouvindo. Por que você ligou às quatro?':'— Eu conheço seu “bom dia”. Tem um pedacinho faltando nessa história.');
     const k=await choose(['Contar o sonho','Fotografar a manhã'],'O vento quase leva a gravata de Shin.');
     s.roof=k?'photo':'dream';
     if(k){
     P.pose='reach';sfx.phone();flash('#fff4df',.2);await MeiryoDay.photo();P.pose=null;
      await say('hakkai','— Saiu tremida.');await say('haru','— Manda assim mesmo. Dá pra ouvir a gente rindo só de olhar.','smile')
     }else{
      await say('hakkai','— Eu gritava seu nome. Você continuava andando. Acordei com a mão doendo.');
      await Promessa.terrace(sc.friend)
     }
     talkOnce('onRoof',12)
    },{face:'u'});sc.friend=sc.actors.at(-1);break;
   case 'court':
    person(sc,'st2',215,187,'Ver o esboço de Nao',async()=>{
     if(!s.sketch){
      await say('st2:NAO','— Preciso pintar a escola do jeito que vou lembrar dela. Se você só pudesse guardar uma coisa daqui, qual seria?');
      s.sketch=await choose(['A fonte','As cerejeiras'],'Nao vira a folha.')?'trees':'water';
      await say('st2:NAO',s.sketch==='water'?'— Então segura o papel. Quero pegar a água no ar.':'— Ainda bem que trouxe o vermelho. Me avisa quando bater o vento.');
      talkOnce('paint',10);riverside(sc);
      if(s.openCity){
       Missoes.refresh();s.outside='vao1264';
       await say('st2:NAO','— Quero pintar o primeiro vagão no vão leste. Pelo portão do jardim dá pra ir a pé. Marquei o viaduto no seu mapa.')
      }else await say('st2:NAO','— Ouviu o trem? Sempre desenho a ponte vazia. Queria pegar o vagão da frente bem no meio dela. O portão ali embaixo, à esquerda, dá no rio.')
     }
     if(s.openCity&&s.trainPhoto&&s.outside==='lateral')delete s.outside;
     if(s.trainPhoto&&!s.trainPrint){
      await say('hakkai','— Olha. A janela da frente até pegou a luz.');
      await say('st2:NAO',s.sketch==='water'?'— E o reflexo parece a água da fonte. Me empresta o celular um minuto?':'— A faixa vermelha... é a cor que faltava nas cerejeiras.');
      await narr('Nao assina o verso do esboço e destaca a folha para Shin.');
      s.trainPrint=true;Missoes.refresh();talkOnce('trainPrint',15);toast('Memória · A ponte de Nao')
     }else if(s.trainPrint)await say('st2:NAO','— A segunda cópia fica comigo. Ainda falta desenhar alguém nela.')
     else if(s.openCity){s.outside='vao1264';s.track='garden';toast('Vão leste · passe pelo jardim e siga para o sul.')}
     else {obj('Foto para Nao · portão do rio a sudoeste');if(!s.track)toast('Na margem, procure a câmera à direita do pescador.')}
    });
    commuter(sc,'ped2',107,254,434,254);commuter(sc,'ped3',437,213,334,211);break;
   case 'gym':
    sc.kuro=person(sc,'kuro',353,212,'Treinar passes',async()=>{
     if(s.volley)return say('kuro','— Três passes! Se eu chamar, já sabe. Manda na altura do peito.');
     await say('kuro','— Três acertos em cinco. Aperta a ação quando o círculo encostar na sua mão.');
     await walkTo(P,208,212,2);P.face='s';P.flip=false;
     sc.game={time:0,round:0,hits:0,x:353,y:190};sc.kuro.pose='reach';
     await until(()=>!sc.game);
     sc.kuro.pose=null;P.pose=null;
     if(s.volley)await say('kuro','— Eu nem precisei olhar pra saber que você ia pegar.','grin')
    },{face:'s',flip:true});break;
   case 'service':
    person(sc,'npc1',248,164,'Ler a planta com o zelador',async()=>{
     await say('npc1:ZELADOR','— Se faltar luz, os três disjuntores voltam do menor pro maior. Escuta.');
     for(const f of [330,440,660]){A.tone(f,.23,'sine',.09);await wait(18)}
     s.breakers=true;talkOnce('breakers',5);toast('Disjuntores · grave, médio, agudo')
    });prop(sc,PROP.locker,362,157);prop(sc,PROP.crate,101,202);break
  }
 }
 function volley(sc){
  const v=sc.game,t=++v.time,T=[65,52,43,54,65][v.round],u=Math.min(1,t/T);
  v.x=353-145*u;v.y=190-51*Math.sin(Math.PI*u);
  if(v.back){
   const k=++v.back/34;v.x=208+145*k;v.y=190-38*Math.sin(k*Math.PI);
   if(v.back<34)return
  }else{
   if(t===1){sfx.swing();P.pose=null}
   if(t===T-11)wprompt('atk',P,'PASSE');
   if(inp.p('atk')){
    inp.eat('atk');
    if(t>=T-11&&t<=T+10){sfx.ok();v.hits++;v.back=1;P.pose='reach';WP=null;return}
    if(t>6){sfx.thud();v.time=T+11}
   }
   if(v.time<=T+10)return;
   sfx.thud(.7)
  }
  WP=null;v.time=0;v.back=0;v.round++;P.pose=null;
  if(v.hits>=3||v.round>=5){
   if(v.hits>=3){shibuya().volley=true;talkOnce('volley',12);sfx.ok();toast('Três passes · sintonia com Kuro')}
   else toast('Treino livre · pode tentar de novo');
   sc.game=null
  }else toast('Passes · '+v.hits+'/3')
 }
 function ruins(sc,s){
  const after=sc.period==='ash';
  if(sc.id==='lobby'){
   prop(sc,SR.p.tdesk,105,198);prop(sc,PROP.locker,522,149);
   sc.solids.push({x:195,y:133,w:164,h:31});
   for(const x of [199,223,247,287,317,345])prop(sc,PROP.chunk[x%5],x,159);
   if(!after){
    if(s.casos?.cargo==='clinic'&&!s.casos.unpacked){
     const supplies=task(sc,166,214,'Abrir caixa da barca',async()=>{
      supplies.off=s.casos.unpacked=true;giveItem('curativo',2);
      await narr('Sob a lona da barca, dois curativos secos. Daigo escreveu o nome da escola na tampa.')
     });
     prop(sc,PROP.crate,167,205)
    }
    if(s.bairro?.leg===4&&!s.bairro.aid){
     task(sc,106,211,'Usar kit da clínica',async()=>{
      if(s.bairro.aid)return;
      if(P.hp===P.hpMax)return narr('Mio deixou um kit aqui. Guarde para quando se machucar.');
      s.bairro.aid=true;P.hp=Math.min(P.hpMax,P.hp+45);sfx.ok();await narr('Você usou o kit que Mio deixou na recepção.')
     })
    }
    sc.kuro=person(sc,'kuro',79,222,'Ajudar Kuro',async()=>{
     if(s.children)return say('kuro','— A Mori levou os dois. Destravei a grade da 2-A por aqui. Vai pela Ala B!');
     await say('kuro',s.drill?'— Os dois repetiram o sinal que vocês ensaiaram. Estão na faixa! Traz eles até mim!':s.call==='stairs'?'— A Mei atendeu a ligação. Eles saíram da escada, estão perto da faixa. Traz os dois!':s.bairro?.power===31?'— O alarme do rio avisou a turma! Dois alunos pararam perto da escada. Traz eles até mim!':'— Dois do primeiro ano no fundo, atrás dos armários! Se eu soltar a porta ela cai.');
     await say('hakkai',s.breakfast?'— Igual ao seu irmão, lembra? Vou pedir pra eles me guiarem.':'— Segura aí. Vou trazer os dois.');
     s.search=true;obj('Procure os dois alunos à direita')
    },{pose:'reach',dirty:true});
    if(!s.children){
     const early=s.bairro?.power===31||s.drill||s.call==='stairs',cx=s.drill?263:early?345:481;
     sc.kids=[npcObj(sc,'ped0',cx-10,early?215:166,{pose:'crouch'}),npcObj(sc,'ped4',cx+11,early?215:162,{pose:'crouch'})];
     const it=task(sc,cx,early?219:174,'Chamar os dois alunos',async()=>{
      await say('hakkai',s.breakfast?'— Preciso de dois guias. Vocês me levam até aquele grandão?':'— O Kuro está segurando o portão. Fiquem atrás de mim.');
      it.off=true;sc.evacuating=true;sc.trace=[];for(const k of sc.kids)k.pose=null;
      obj('Leve as crianças pela parte de baixo até Kuro')
     },28)
    }
   }else{
    const k=npcObj(sc,'kuro',86,200,{dirty:true,pose:'crouch'});
    if(s.children){npcObj(sc,'ped0',109,209);npcObj(sc,'ped4',126,212)}
    task(sc,k.x,k.y,'Sentar ao lado de Kuro',async()=>{
     await say('kuro',s.children?'— O menor não largava a minha mão. Disse que tava com medo de eu me perder.':'— A Mori continuou voltando lá dentro. Eu só conseguia segurar a porta.');
     await say('hakkai','— E quantos passaram por ela, Kuro?');await wait(35);
     await say('kuro','— Dezenove passaram pela recepção. Eu contei.');
     if(s.bilhete)await say('kuro',s.bilhete.plano==='pao'?'— Separei um pão pra gente. Tá na cantina. Se esfriou, a culpa é sua.':'— O ás tá na minha manga, Shin. Era pra você achar.');
     s.kuBye=true
    })
   }
  }
  if(sc.id==='canteen'){
   for(const x of [112,255,395])for(const y of [207,275])prop(sc,x===255?PROP.chunk[2]:SR.p.table,x,y);
   prop(sc,SR.p.cooler,495,156);
   task(sc,181,148,after?'Abrir a última marmita':'Procurar suprimentos',async()=>{
    if(after)return narr(s.lunch&&s.catHome?'O bilhete diz “Pro menino que achou o Mugi”. A tinta borrou no vapor.':'Três fatias de pão num saquinho. Kuro tinha separado a maior pra Haru.');
    if(!s.meds){s.meds=true;giveItem('curativo',s.sharedLunch?2:1);sfx.ok();c1Save();toast(s.sharedLunch?'Taki indicou a caixa · 2 curativos':'Curativo encontrado')}
    else await narr('O armário de primeiros socorros está vazio.')
   });
   prop(sc,SR.p.cab,181,133)
  }
  if(sc.id==='roof'){
   prop(sc,PROP.crate,475,166);prop(sc,PROP.bags,290,160);
   if(after){Rescaldo.prepare();task(sc,201,162,'Olhar a cidade',()=>Rescaldo.panorama(sc))}
   const reports=after?Rescaldo.bulletins(s):[];
   const replay='Ouvir boletins no celular';
   const phone=task(sc,290,168,after?s.phoneBack&&reports.length>1?replay:'Recuperar o celular':'Ouvir a transmissão',async()=>{
    if(after){
     if(s.phoneBack&&reports.length>1){
      for(let i=0;i<reports.length;i++){
       sfx.static();await narr('Boletim '+(i+1)+' de '+reports.length+'. '+reports[i])
      }
      return
     }
     await narr(s.roof==='photo'?'A última foto está fora de foco. Haru ria. O reflexo de Shin ainda tem os dois braços levantados.':s.roof?'Uma gravação de quatro segundos. O vento no microfone. Duas batidas.':'Na tela rachada, um lembrete para depois da aula. Café, três lugares.');
     s.phoneBack=true;
     if(reports.length>1){phone.label=replay;toast('Celular · '+reports.length+' boletins salvos')}
     return
    }
    s.breakers=true;await say('st3:SOUTA','— Se alguém ouvir, tenta o painel da 2-B. Grave, médio e agudo. O teto tá cedendo!');
    toast('Painel da 2-B · sequência anotada')
   })
  }
  if(sc.id==='court'){
   prop(sc,SR.p.easel,215,191);
   task(sc,215,200,'Examinar a tela rasgada',async()=>{
    await narr(s.sketch==='trees'?'As cerejeiras de Nao ainda estão inteiras na tela. As da escola perderam todas as flores.':s.sketch?'A água que Nao desenhou ainda brilha. Na fonte só resta cinza.':'Um cavalete tombado. O papel está manchado de água e fuligem.');
    if(s.trainPrint)await narr('No fundo da tela, o trem vermelho atravessa a ponte. Shin ainda tem a primeira versão na bolsa.');
    if(s.sketch)await narr('No canto que faltava terminar, Shin segura a folha para o vento não levar.');
    s.canvasBack=true
   });
   prop(sc,PROP.chunk[3],449,164)
  }
 }
 function kids(sc,s){
  if(!sc.evacuating||G.cut)return;
  trail(sc,sc.kids[0],11);trail(sc,sc.kids[1],22);
  if(dist(P.x,P.y,79,222)>35||sc.kids.some(a=>dist(a.x,a.y,79,222)>65))return;
  sc.evacuating=false;s.children=true;talkOnce('evacuated',35);sfx.ok();sc.kuro.pose=null;
  for(const a of sc.kids)walkTo(a,4,221,1.5).then(()=>a.hidden=true);
  bark('kuro',s.volley?'— Na altura do peito, Shin! Toma!':'— Levo os dois até a Mori. Ainda dá tempo de voltar por eles!',180);
  if(s.volley){giveItem('curativo');toast('Kuro passou um curativo para você')}
  s.kuro=true;obj('Kuro liberou a passagem para a 2-A');c1Save()
 }
 function render(sc){
  worldBegin();ctx.drawImage(sc.art,0,0);Incendio.draw(sc);
  for(const d of sc.ints)if(d.way){
   if(d.x===451){ctx.save();ctx.translate(0,28);drawAccess.north(451,'CANTINA',true);ctx.restore();continue}
   if(d.way[3]>0){drawAccess.sill(d.x,330);text(d.sign||'SAÍDA',d.x,316,'#fff0ca',1,'c');continue}
   if(d.y<=145&&d.way[3]<0){
    ctx.save();ctx.translate(0,d.y-110);drawAccess.north(d.x,d.sign||'ESCADA',true);ctx.restore();continue
   }
   if(d.way===up){text('2 ANDAR',277,29,'#ffedb1',1,'c');continue}
   if(d.way===C1WAY.courtGate){Passeio.waymark(19,d.y,false,d.sign);continue}
   if(d.way===gate){drawAccess.gym(464,true);continue}
   drawAccess.side(sc,d.y,d.x>280,d.sign,sc.ruin?'hall':'outside')
  }

  
  // A água pertence ao plano da bacia. A silhueta de quem passa por
  // trás continua visível e os jatos nunca apagam a cabeça de Shin.
  if(sc.id==='court'&&!sc.ruin)LUZ.fountain(274,184);
  sortDraw(sc.actors,sc.props);
  if(sc.cat)drawCat(Math.round(sc.cat.x),Math.round(sc.cat.y),sc.cat.flee?'run':'sit',G.t);
  if(sc.game){
   const {x,y}=sc.game;MeiryoDay.pass(sc.game);
   ctx.fillStyle='#331d3755';ctx.fillRect(Math.round(x)-6,211,13,3);
   ctx.fillStyle='#47263b';ctx.fillRect(Math.round(x)-5,Math.round(y)-4,11,10);
   ctx.fillStyle='#ff9d51';ctx.fillRect(Math.round(x)-4,Math.round(y)-3,9,8);
   ctx.fillStyle='#ffecb2';ctx.fillRect(Math.round(x)-2,Math.round(y)-3,4,2)
  }
  MeiryoArt.air(sc.id,sc.ruin,sc.period==='ash');drawPts();
  const a=sc.period==='ash'?[{x:P.x,y:P.y-12,r:73,a:.68,c:'#b698fa',ca:.16}]:sc.ruin?[{x:184,y:102,r:120,a:.85,c:'#ff883d',ca:.18},{x:P.x,y:P.y-20,r:82,a:.72}]:[{x:271,y:80,r:200,a:.6,c:'#ffdc90',ca:.1}];
  lighting(sc.period==='ash'?'rgba(21,25,47,.35)':sc.ruin?'rgba(30,12,36,.39)':'rgba(31,31,63,.1)',Incendio.light(sc,a))
 }
 SCN.campus={
  enter({id,at,period='day'}){
   const sc=this,s=shibuya();
   roomProps();resetPlayerFlags();
   Object.assign(sc,{id,period,ruin:period!=='day',mapW:560,mapH:330,actors:[P],props:[],solids:[],ints:[],trace:[],evacuating:false,commuters:[],game:null,cat:null,calm:0,
    bounds:{x:12,y:136,w:536,h:182},baseHint:'',near:null,speedMul:period==='ash'?.78:1});
   sc.art=MeiryoArt.bg(id,sc.ruin);P.dirty=sc.ruin;if(period==='ash'){P.necro=true;G.status='RECIBO DA TENSÃO'}arriveAt(at||west);
   if(id==='court'){sc.bounds.y=134;sc.bounds.h=184;
    fountainBase(sc);
    sc.solids.push({x:23,y:143,w:48,h:12},{x:336,y:143,w:48,h:12})}
   if(id==='lobby'&&!sc.ruin)Object.assign(G.prog.seen,{inSchool:1,friends:1,hunters:1,meiryo:1});
   doors(sc);
   if(sc.ruin){
    if(period==='fire'){c1Attach(sc);A.loop('fire')}else A.loop('siren');
    ruins(sc,s)
   }else{morning(sc,s);MeiryoDay.routine(sc)}
   camSnap(sc,P.x,P.y-38);G.hud=period==='fire';G.cut=false;G.fade=1;fadeTo(0,18);
   if(period==='day'&&id!=='lane'){A.stop('city');MUS.state('warm')}

   obj(direction(sc));
   if(!sc.ruin&&id==='lobby'&&s.openCity){
    MeiryoVida.welcome(sc);
    if(!s.metPair){
     sc.paper=null;sc.haruMorning=npcObj(sc,'haru',245,266,{face:'s'});sc.kuroMorning=npcObj(sc,'kuro',315,272,{face:'s',flip:true});
     G.cut=true;
     (async()=>{
      await wait(18);
      await say('haru','— Shin! Sua mão tá gelada. Segura na minha manga.');
      await say('kuro','— A gente ouviu um estrondo na quadra. Esses dois vieram ver se alguém se machucou.');
      await say('lucios','— Sou Lúcios. Sente o piso vibrar? Fique longe das janelas. Vou manter livre a saída do pátio.');
      await say('jinichi','— Jinichi. Se a luz cair, siga a faixa junto à parede. Vou conferir as escadas da Ala B.');
      if(s.bairro?.leg===4)await say('lucios','— A Mio avisou que a irmã dela embarcou. Deixou um kit de emergência na recepção.');
      if(s.bairro?.power===31)await say('jinichi','— As sirenes que você religou cobrem até o colégio. Pedi pra turma descer ao primeiro sinal.');
      if(s.casos?.channel==='school')await say('kuro','— A Chie avisou pelo rádio. Se o piso acender, sai de baixo da viga!');
      if(s.casos?.pond===4)await say('haru','— A Suzu ligou. O corredor já tem água de novo.');
      await say('hakkai','— Shin Hakkai. Minha turma fica no segundo andar. Eu aviso o pessoal.');
      await Promessa.encontro(sc,s);
      await say('haru','— Eu vou com você. A escada é aquela ali no meio.');
      gotMem(2);s.metPair=true;s.arrived=true;G.cut=false;MeiryoVida.depart(sc);Manha.save()
     })()
    }
   }else if(!sc.ruin&&id==='lobby'&&!s.arrived){s.arrived=true;bark('haru','— A escada do meio dá na nossa sala. Se quiser um pouco de ar, vou estar lá em cima.',217)}
   if(id==='lane')sfx.cat()
  },
  update(){
   const sc=this;
   if(sc.game){volley(sc);return}
   updPlayer(sc);updActors(sc);updInts(sc);routines(sc);
   if(sc.period==='fire'){c1Follow(sc);Incendio.tick(sc)}
   if(sc.evacuating){follow(sc);kids(sc,shibuya())}
   if(sc.cat)cat(sc,shibuya());
   if(!G.cut&&sc.id==='roof'&&G.t%220===0)A.noise(.92,.022,360);
   if(sc.period==='fire'&&G.t%6===0)ash();
   if(!G.cut&&sc.id==='lobby'&&!sc.ruin&&G.t%470===20)bark(shibuya().openCity?Moradores.key(37)+':FUMI':'ped2:ALUNO','— Corre, a Mori já pegou o diário!',104);
   camFollow(sc,P.x,P.y-36,.1)
  },
  draw(){render(this)}
 };
 function direction(sc){
  if(sc.period==='ash')return sc.id==='court'?'Lúcios no ginásio · siga quando quiser':'Volte pelo pátio para encontrar Lúcios';
  if(sc.period==='fire')return sc.id==='lobby'?(shibuya().children?'Kuro abriu a 2-A · Ala B a oeste':'Ajude Kuro · Ala B a oeste'):sc.id==='roof'?'Rádio na mochila · escada a leste':'Suprimentos no balcão';
  return {lobby:'Escada central · 2-B no andar de cima',roof:'Terraço · escada a oeste',gym:'Quadra · converse com Kuro',lane:shibuya().openCity?'Santuário acima · torii ao sul':'Santuário · galeria a leste',court:'Fonte · ginásio ao norte',service:'Manutenção · salas a leste',canteen:'Cantina · recepção a oeste'}[sc.id]
 }
 return {link,task,person,prop,goTo,west,east,up,south,gate,routines,commuter,names,direction}
})();
