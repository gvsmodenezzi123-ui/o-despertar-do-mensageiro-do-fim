/* Mapa de conexões. Os destinos e itinerários não alteram a posição do personagem. */
const Guia=(()=>{
 const city={
  apt:[34,38,'Casa'],konbini:[35,96,'Konbini'],dogen:[116,96,'Dogenzaka'],lane:[136,38,'Santuário'],
  arcade:[217,68,'Galeria'],scramble:[121,149,'Cruzamento'],river:[302,149,'Rio'],
  street:[302,99,'Rua do café'],cafe:[234,104,'Café'],lobby:[302,38,'Meiryo'],court:[217,131,'Pátio']
 };
 const school={
  street:[35,147,'Portão'],lobby:[111,147,'Recepção'],canteen:[36,91,'Cantina'],
  court:[211,147,'Pátio'],gym:[303,147,'Ginásio'],service:[300,91,'Ala B'],
  school:[149,91,'2º andar'],library:[36,37,'Biblioteca'],nurse:[104,37,'Enfermaria'],
  club:[169,37,'Artes'],classroom:[228,37,'2-B'],roof:[301,37,'Terraço']
 };
 const edges=[
  ['apt','dogen','Porta de entrada, no canto inferior direito.'],
  ['dogen','konbini','Porta de vidro antes da galeria.','Porta ao sul.'],
  ['dogen','lane','Suba pelo portão vermelho.','Desça os degraus a sudoeste.'],
  ['dogen','arcade','Entre na passagem coberta depois do konbini.','Saída ao sul, à esquerda.'],
  ['lane','arcade','Passagem a nordeste.','Escada ao sul.'],
  ['dogen','scramble','Siga pela calçada de baixo até a direita.','Calçada a sudoeste.'],
  ['scramble','street','Atravesse no verde e siga para nordeste.','Calçada inferior a oeste.'],
  ['scramble','river','Pegue os degraus a sudeste.','Pelo caminho a oeste.'],
  ['river','court','Portão lateral no fim da margem a leste.','Passe pelo portão a sudoeste, abaixo da recepção.'],
  ['river','street','Suba ao norte, depois da cerejeira.','Degraus na calçada sul, a leste da faixa.'],
  ['arcade','street','Escada ao sul, à direita.','Galeria à esquerda do café.'],
  ['street','cafe','Porta do café, à direita da galeria.','Porta ao sul.'],
  ['street','lobby','Portão a leste, na calçada de cima.','Porta sul do saguão.'],
  ['lobby','canteen','Porta de vidro no canto superior direito.','Volte pela porta sul.'],
  ['lobby','court','Portão a leste.','Portão a oeste.'],
  ['court','gym','Portão no canto superior direito.','Volte pela porta sul.'],
  ['court','service','Passagem leste.','Passagem oeste.'],
  ['lobby','school','Escada central para o segundo andar.','Escada no canto inferior esquerdo.'],
  ['service','school','Escada no alto à direita.','Desça pela escada ao sul da 2-A.'],
  ['school','roof','Escada no fim do corredor, a leste.','Escada a oeste.'],
  ['school','library','Primeira porta à esquerda.','Porta ao sul.'],
  ['school','nurse','Segunda porta a partir da esquerda.','Porta ao sul.'],
  ['school','club','Porta de Artes, antes da 2-B.','Porta ao sul.'],
  ['school','classroom','Porta da 2-B, depois de Artes.','Porta ao sul.']
 ];
 // O mapa de evacuação usa apenas ligações ainda transitáveis. Não há viagem rápida.
 const evacuation={
  corridor:[67,91,'Corredor'],ren:[82,36,'Ren'],studio:[145,36,'Artes'],souta:[215,36,'Souta'],haru:[298,36,'2-A · Haru'],
  sala_2b:[33,143,'Sala 2-B'],ala_b:[115,143,'Ala B'],lobby:[181,93,'Recepção'],canteen:[248,80,'Cantina'],
  patio_interno:[291,133,'Pátio'],yard:[310,80,'Ginásio'],roof:[201,155,'Terraço']
 };
 const fireEdges=[
  ['corridor','ren','Use o cano na enfermaria. Siga as batidas.'],
  ['corridor','souta','Quebre a trava da 2-B e ligue o painel.'],
  ['corridor','haru','Vá à última porta a leste com o cano.'],
  ['corridor','studio','Use o cano na porta de Artes e entre.','Saia pela porta ao sul.'],
  ['corridor','sala_2b','Pela porta VIA 2-B, junto ao cano.','Saia pela porta sul.'],
  ['corridor','ala_b','Saia por uma das pontas do corredor.','Volte pela extremidade leste.'],
  ['sala_2b','ala_b','Saída a leste.','Saída da 2-B no canto sudoeste.'],
  ['ala_b','lobby','Desça pela escada TÉRREO.','Escada no canto inferior esquerdo.'],
  ['ala_b','roof','Escada do terraço, no alto à direita.','Desça pela escada a sudoeste.'],
  ['ala_b','patio_interno','Saia pela porta PÁTIO, antes do terraço.','Escada a sudeste para a Ala B.'],
  ['lobby','canteen','Porta no alto à direita.','Volte ao sul.'],
  ['lobby','patio_interno','Vá pelo portão à direita.','Volte pela passagem oeste.'],
  ['roof','patio_interno','Escada de incêndio, a leste.','Escada de incêndio, ao sul.'],
  ['patio_interno','yard','Leve Haru até a escada a nordeste. Nível 4.']
 ];
 function fireHint(here,to){
  const p=path(here,to,fireEdges);
  if(here==='ala_b'&&to==='haru'&&c1Unlocked()&&P.weapon)return 'Passagem para a 2-A no extremo oeste.';
  return heading(p,fireEdges)
 }
 function fireHud(){
  if(Planta.active())return Planta.hud();
  const s=shibuya(),id=G.scene.crise.id,dest=s.escape;
  if(!dest)return OBJ;
  if(id===dest||dest==='haru'&&G.prog.haruExit||dest==='ren'&&s.saved.includes('st1')||dest==='souta'&&s.saved.includes('st3')){
   delete s.escape;return OBJ
  }
  if(G.cut)return OBJ;
  const key='fire'+id+dest+!!P.weapon+c1Unlocked();
  if(G.routeId!==key){G.routeId=key;G.routeText=fireHint(id,dest)}
  return G.routeText
 }
 function locationId(){return G.name==='room'||G.name==='campus'?G.scene.id:G.name}
 function hidden(x,y){return x==='river'&&y==='court'&&!shibuya().sketch}
 function path(a,b,graph=edges){
  const queue=[[a]],seen=new Set([a]);
  for(const p of queue){
   const u=p[p.length-1];if(u===b)return p;
   for(const [x,y] of graph){
    if(hidden(x,y))continue;
    const v=x===u?y:y===u&&x!=='apt'?x:null;
    if(v&&!seen.has(v)){seen.add(v);queue.push([...p,v])}
   }
  }
  return []
 }
 function heading(p,graph=edges){
  for(const [x,y,f,r] of graph){
   if(x===p[0]&&y===p[1])return f;
   if(x===p[1]&&y===p[0])return r
  }
  return 'Você chegou.'
 }
 function atlas(nodes,at,to,graph=edges){
  const [c]=mkC(344,178),route=path(at,to,graph);
  inner(c,()=>{
   const {px,line}=LUZ;
   grad(344,178,'#171935','#2b213c');
   for(let x=0;x<344;x+=12)for(let y=0;y<178;y+=12)px(x,y,1,1,'#43435c');
   if(nodes===city){
    for(let y=0;y<180;y++){
     const x=190+Math.round(Math.sin(y/37)*24);px(x,y,16,1,'#244565');if(y%7===1)px(x+4,y,9,1,'#3f6585')
    }
   }
   for(const hot of [false,true])for(const [a,b] of graph){
    if(!nodes[a]||!nodes[b]||hidden(a,b))continue;
    const i=route.indexOf(a);if((i>=0&&(route[i+1]===b||route[i-1]===b))!==hot)continue;
    const [x,y]=nodes[a],[u,v]=nodes[b];line(x,y,u,v,hot?4:3,hot?'#ffb564':'#717891');line(x,y,u,v,1,hot?'#fff5c3':'#a1a2b9')
   }
   const s=nodes===evacuation?shibuya():null;
   for(const [id,[x,y,label]] of Object.entries(nodes)){
    if(nodes===city&&id==='court'&&!shibuya().sketch)continue;
    if(s&&(id==='haru'&&G.prog.haruExit||id==='lobby'&&s.children||s.saved.includes(({ren:'st1',studio:'st2',souta:'st3'})[id]))){
     line(x+7,y-2,x+10,y+2,2,'#a4f5bb');line(x+10,y+2,x+15,y-5,2,'#a4f5bb')
    }
    const col=id===at?'#87f5e7':id===to?'#ffcb77':'#e4e3f6';
    px(x-6,y-6,13,13,'#121528');px(x-4,y-4,9,9,col);px(x-2,y-2,5,5,'#282540');
    if(id===at){px(x-1,y-1,3,3,col);px(x-3,y-13,7,2,col);px(x-2,y-11,5,2,col);px(x-1,y-9,3,2,col)}
    px(x-textW(label,1)/2-3,y+7,textW(label,1)+6,11,'#18182e');text(label,x,y+9,col,1,'c')
   }
   text('VOCÊ',9,6,'#87f5e7');text('DESTINO',334,6,'#ffcb77',1,'r')
  },0);return c
 }
 function open(view,target){
  if(Planta.active())return Planta.open(target);
  if(G.name==='apt'&&G.scene.st?.phone){G.paused=false;return Cidade.lesson()}
  if(G.name==='campus'&&G.scene.id==='lane'&&shibuya().openCity){
   G.paused=true;return Cidade.plan(()=>{G.paused=false;releaseControls()})
  }
  G.paused=true;
  const fire=G.scene?.crise,here=fire?fire.id:locationId(),s=shibuya(),nodes=fire?evacuation:view||(here==='lobby'||here!=='street'&&school[here]?school:city);
  const valid=Object.keys(nodes).filter(k=>(k!=='apt'||here==='apt')&&(nodes!==city||k!=='court'||shibuya().sketch));
  const dest=target||(fire?s.escape||(G.prog.haruExit?'yard':'haru'):s.track||'classroom'),p=path(here,dest,fire?fireEdges:edges),instruction=fire?fireHint(here,dest):heading(p);
  const name=(nodes[dest]||school[dest]||city[dest])[2];
  const show=nodes===city?'SHIBUYA':'MEIRYO';
  openMenu({title:fire?'MEIRYO · EVACUAÇÃO':show+' · '+Manha.time(),text:[],guide:true,items:[
   fire?{t:'LIMPAR ROTA',fn:()=>{delete s.escape;G.paused=false}}:{t:nodes===city?'VER MEIRYO':'VER SHIBUYA',fn:()=>open(nodes===city?school:city,dest)},
   {t:'SEGUIR · '+name,fn:()=>{if(fire){s.escape=dest;Incendio.save()}else{s.track=dest;Manha.save()}G.paused=false;toast(instruction)}},
   {t:'VOLTAR',fn:pause}
  ],back:true,help:(TOUCH?'Toque num local':'Clique ou use ← →')+' para traçar o caminho'});
  const graph=fire&&here==='ala_b'&&dest==='haru'&&P.weapon&&c1Unlocked()
   ?[...fireEdges,['ala_b','haru']]:fire?fireEdges:edges;
  const c=atlas(nodes,here,dest,graph);
  c.style.width='min(78vw,94vh,560px)';c.style.maxWidth='100%';c.style.display='block';c.style.imageRendering='pixelated';
  c.addEventListener('pointerdown',e=>{
   e.preventDefault();e.stopPropagation();
   const b=c.getBoundingClientRect(),x=(e.clientX-b.left)*344/b.width,y=(e.clientY-b.top)*178/b.height;
   const d=k=>dist(x,y,nodes[k][0],nodes[k][1]+4);
   const pick=valid.sort((a,b)=>d(a)-d(b))[0];if(d(pick)<27)open(nodes,pick)
  });
  const caption=document.createElement('p');caption.textContent=name+' · '+instruction;
  $('mtext').appendChild(c);$('mtext').appendChild(caption);fitMenu();
  G.menu.shift=n=>open(nodes,valid[(valid.indexOf(dest)+n+valid.length)%valid.length])
 }
 function missions(page=0){
  const s=shibuya(),p=G.prog,t=p.talked;
  const entries=[
   ['Asas de papel',s.given?'Ren aprendeu o sinal de duas batidas.':s.bird?'Leve a dobradura a Ren na enfermaria.':s.ren?'Peça ajuda a Nao no clube de artes.':'Procure Ren na enfermaria.',s.given],
   ['Sinal adiantado',s.radio?s.map?'Souta marcou os registros. A gravação está na galeria.':'Mostre a gravação a Souta na biblioteca.':s.mistuned?'Uma, duas e três barras. Som, flores, chá.':'Ouça os rádios da galeria, do grave ao agudo. '+s.signal.length+'/3.',s.radio],
   ['Depois da aula',t.afterClass?'Três lugares junto da janela.':t.c_mem?'Veja o cavalete do clube de artes.':t.a_mem?'Veja a mesa no canto do café.':'Junte as pistas do café e do clube de artes.',t.afterClass],
   ['O pequeno fugitivo',s.catHome?s.extraBread?'Mugi em casa. Lanche recebido.':'Dona Fumiko agradeceu. Fale com o cantineiro.':'Na escadaria do santuário, pare perto de Mugi e espere.',s.catHome],
   ['Só mais um passe',s.volley?'Kuro sabe que pode contar com seu passe.':'Acerte três passes com Kuro no ginásio.',s.volley],
   ['Antes do sinal',s.roof==='photo'?'Uma foto no celular.':s.roof?'Duas vezes na mão.':'Encontre Haru no terraço do colégio.',s.roof],
   ['A ponte de Nao',s.trainPrint?'Nao deixou uma cópia do esboço na sua bolsa.':s.trainPhoto?'Volte ao pátio e entregue a foto a Nao.':s.sketch?s.openCity?'Saia pelo jardim e fotografe o trem na passagem leste.':'Portão a sudoeste do pátio. Na margem, fotografe o trem.':'Fale com Nao perto da fonte no pátio.',s.trainPrint],
   ['Páginas esquecidas',p.col.pages.length+'/5 · '+(!p.col.pages.includes(0)?'Estante de casa.':!p.col.pages.includes(1)?'Procure nas oferendas do santuário.':!p.col.pages.includes(2)?'Banco no cruzamento ou biblioteca.':'As últimas duas ficam para depois da aula.'),p.col.pages.length>=5]
  ];
  const notes=entries.slice(page*3,page*3+3).map(([t,x,done])=>({t:t+(done?' · OK':''),x}));
  const goal=G.scene.escape2B?Retirada.goal(G.scene):G.scene.blackout?'Ajude Mori, proteja seus colegas ou observe a luz na janela.':G.name==='apt'?OBJ:hereGoal();
  function hereGoal(){return locationId()==='classroom'?'Sente na carteira junto da janela para começar.':heading(path(locationId(),'classroom'))}
  notes.unshift({t:'A vida antes do fim · '+Manha.time(),x:goal});
  if(s.openCity&&page===0&&s.metPair)notes.push({t:'Preparação para o alarme',x:(s.drill?'Ensaio concluído. ':'Lúcios espera no saguão. ')+(s.circuit?'Bateria ligada à '+(s.circuit==='lamp'?'iluminação.':'rádio escolar.'):'Visite Jinichi na manutenção.')});
  if(page===2)notes.push({t:'Horário das aulas',x:'A manhã avança com as visitas. Só sentar e confirmar a aula encerra a exploração.'});
  openMenu({title:'MISSÕES · '+(page+1)+'/3',text:notes,items:[{t:page===2?'INÍCIO':'MAIS MISSÕES',fn:()=>missions((page+1)%3)},...(!G.scene.blackout&&!G.scene.escape2B?[{t:'MAPA',fn:()=>open()}]:[]),{t:'VOLTAR',fn:pause}],back:true})
 }
 function memories(){
  const p=G.prog,s=p.shibuya;if(!s)return [];
  const l=[],add=(n,d)=>l.push({n,d,ico:'mem',got:true});
  if(s.home?.phone)add('Ligação da Haru',s.home.reply==='dream'?'Contei a Haru que sonhei com meus tios.':s.home.reply==='silent'?'Fiquei sem responder a Haru.':'Disse a Haru que só tinha dormido mal.');
  if(s.casos){
   for(const e of Casos.entries())if(e.done)add(e.title,e.note);
   if(s.casos.seam)add('Costura de domingo','O alfaiate de Belt repetiu o ponto do casaco do meu tio.');
   if(s.casos.pouch)add('Bolsa do cais','Ainda tem sal de Shibuya no mosquetão.')
  }
  if(s.phoneBack)for(const [i,news] of Rescaldo.bulletins(s).entries())add('Rádio de Shibuya · '+(i+1),news);
  if(s.drill)add('O sinal da turma','O primeiro ano ensaiou a saída com Lúcios e Shin.');
  if(s.circuit)add('Bateria de emergência',s.circuit==='lamp'?'Jinichi ligou a faixa de luz da Ala B.':'Jinichi alimentou os alto-falantes.');
  if(s.helped2B)add('A última carteira','Shin tirou uma colega dos escombros da 2-B.');
  if(p.gift)add('Pêssego',p.gift===2?'Haru guardou a lata.':'O preferido de Haru.');
  if(s.bird)add('Asas de papel',s.given?'O pássaro ficou com Ren.':'Uma dobradura para Ren.');
  if(s.radio)add('Gravação · 08:30',MeiryoDay.message);
  if(s.roof)add('Terraço',s.roof==='photo'?'A foto tremida que Haru pediu.':'Dois apertos na mão.');
  if(s.trainPrint)add('A ponte de Nao',s.sketch==='trees'?'Um trem vermelho da cor das cerejeiras. Nao assinou atrás.':'A luz do trem refletida na água da fonte. Nao assinou atrás.');
  if(s.catHome)add('Mugi','O gato voltou para dona Fumiko.');
  return l
 }
 function hud(){
  if(Planta.active())return Planta.hud();
  const s=shibuya(),k=locationId();
  if(s.track&&!G.scene.blackout){
   if(k===s.track){delete s.track;toast('Você chegou.')}
   else{const key=k+s.track+!!s.sketch;if(G.routeId!==key){G.routeId=key;G.routeText=heading(path(k,s.track))}return G.routeText}
  }
  return OBJ
 }
 return {edges,fireEdges,heading,fireHud,fireHint,evacuation,open,missions,path,locationId,atlas,city,school,memories,hud}
})();
