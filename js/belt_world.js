/* Belt. A mesma planta rege as travessias, o atlas, as rotas e as colisões. */
const BELT={W:2184,H:1660,TAILOR:[338,792],TAVERN:[1702,794],ALLEY:[1272,308],
 CLOCK:[1050,293],PORT:[2018,1360],CAIS:[1744,1480],FONT:[857,980],VALVE:[1545,624]};
const BeltWorld=(()=>{
 const {W,H,TAILOR,TAVERN,ALLEY,CLOCK,PORT,CAIS,FONT,VALVE}=BELT;
 const {rect,oval}=Psico;
 const {abs,round:R,sin,cos}=Math;
 const local=()=>G.name==='belt'||G.name==='c2cave';
 const X=[661,1440],Y=[520,1150];
 const districts=[['Jardins de Âmbar','Praça do Relógio','Distrito das Forjas'],
  ['Rua dos Alfaiates','Praça das Águas','Rua da Taverna'],
  ['Mercado das Velas','Cais dos Livros','Cais do Leste']];
 const area=()=>G.scene?.wild?.n||areaName();
 const areaName=()=>G.name==='c2cave'?'Gruta das Runas':districts[+(P.y>Y[0])+(P.y>Y[1])][+(P.x>X[0])+(P.x>X[1])];
 const relays=[[169,410,'Estufa'],[1942,437,'Caldeiras'],[1044,1518,'Arquivos']];
 const venues=[
  ['tailor','Alfaiataria',...TAILOR],['alley','Beco dos Potes',...ALLEY],['clock','Relógio',...CLOCK],
  ['tav','Taverna',...TAVERN],['cais','Estivador',...CAIS],['port','Estaleiros',...PORT],
  ['font','Fonte de latão',...FONT],['water','Praça das Águas',1050,824],['market','Mercado',427,1530],
  ['garden','Estufa',169,410],['forge','Caldeiras',1942,437],['books','Arquivos',1044,1518],
  ['mill','Comporta',...VALVE]
 ].map(([id,label,x,y])=>({id,label,x,y:y+(id==='alley'?-8:id==='cais'?0:15)}));
 const by=id=>venues.find(q=>q.id===id);
 let cache;
 function build(){return cache||(cache=BeltArte.make({...BELT,relays}))}
 const voidAt=(x,y)=>build().voidAt(x,y);

 function target(){
  if(G.scene?.wild)return G.scene.places[0];
  const p=G.prog,i=p.c2inv||{};
  if(!p.c2outfit)return by('tailor');
  if(!p.c2b2||!p.c2roof)return by('alley');
  if(p.c2docks)return by('clock');
  return by(!i.tav?'tav':!i.cais?'cais':'port')
 }
 function spawn(a){
  const [x,y]=a.at||[94,869];
  if(a.v>=2||!a.at)return [x,y];
  // Pontos gravados antes da expansão usavam a avenida de 1.200 × 440.
  if(x===924)return [ALLEY[0],336];
  if(x===452)return [FONT[0],FONT[1]+23];
  if(x===650)return [TAVERN[0],TAVERN[1]+18];
  if(x===355)return [TAILOR[0],TAILOR[1]+18];
  if(x>980)return [CAIS[0],CAIS[1]-18];
  return [clamp(x,68,519),868]
 }
 function save(at=[P.x,P.y]){saveCk('belt',{v:2,at})}
 function practice(k){
  G.skipTraining=true;G.practice={col:G.col,prog:G.prog,stats:G.stats,buff:G.buff};
  Journey.init();const lv=Regioes[k]?.level||(k==='psico'?6:k==='ecos'?8:10);
  Object.assign(G.prog,{c1done:1,c2:1,tut:true,lv,xp:XPN[lv-1],coins:55});
  P.hp=P.hpMax=hpBase();P.ten=45;P.weapon=true;
  if(Regioes[k]){P.weapon=false;return go('c2room',{id:k,at:Regioes[k].from.slice(0,2)})}
  if(k==='psico')return startC2();
  if(k==='ecos')return go('c2room',{id:'ecos',at:[60,1060]});
  if(k==='quimera')return go('c2room',{id:'covil',at:[130,190]});
  Object.assign(G.prog,{c2boss:1,c2b1:1});
  if(k==='corrente')return go('c2chain',{});
  G.prog.c2belt=1;
  if(k==='cacada'){
   Object.assign(G.prog,{c2outfit:1,c2b2:1,c2roof:1,c2inv:{}});
   return go('belt',{at:[1272,337],v:2,hunt:true})
  }
  const site=new URLSearchParams(location.search).get('local');
  const places={usina:[1545,645],canal:[1050,1149],lago:[780,778],fonte:[1050,874]};
  const at=Object.hasOwn(places,site)?places[site]:null;
  go('belt',at?{at,v:2}:{});
  if(at)SCN.belt.track=by(site==='usina'?'mill':site==='canal'?'books':'water')
 }
 function people(sc){
  const locals=[
   [225,887,434,'— A tesoura de ouro é do alfaiate. Ele costura até pano queimado por Fluxo.'],
   [933,372,1164,'— Se o relógio parar, escute os três astrolábios. A cidade ainda respira por eles.'],
   [1610,871,1850,'— Os homens que saem por último da taverna nunca pagam com moeda.'],
   [126,342,303,'— Os vidros da estufa embaçam por dentro. Mesmo no inverno.'],
   [151,1450,360,'— Era aqui que a gente se despedia dos barcos. Agora só se escuta o apito das fábricas.'],
   [776,874,960,'— A água da fonte de latão trata as feridas. Não beba a do canal.'],
   [1558,1440,1740,'— Quem carrega um pote não passa pela ponte central. O vidro canta perto do relógio.'],
   [946,1420,1184,'— Coleciono os nomes riscados dos livros. Meu irmão foi um deles.'],
   [1666,352,1870,'— As forjas trabalham à noite. De manhã o canal vem cheio de cinza.'],
   [744,344,921],[1663,910,2022],[277,920,528],[1906,1423,2080],[1053,907,1289],
   [348,359,514],[1860,354,2080],[789,1453,935],[74,1416,248],[1850,871,2088],[879,351,1155]
  ];
  const lines=[
   '— No beco, os potes tilintam sozinhos. Prefiro dar a volta.',
   '— Quando o canal corre depressa, dá para ouvir a roda daqui.',
   '— Ouvi dizer que a fonte da águia guarda um fragmento.',
   '— Está vendo a corrente? Só deixam passar quem sabe o que vai encontrar.',
   '— Abra a comporta a leste dos anjos. A água da águia devolve um pouco de Tensão Vital.',
   '— No último verão, a estufa ficou toda dourada.',
   '— O calor das caldeiras faz o ponteiro tremer. Espere ele se firmar.',
   '— Siga as flores roxas. O último astrolábio fica lá embaixo.',
   '— De manhã, os barcos chegam cheios de peixe. À noite, saem vazios.',
   '— Costumavam tocar música na taverna. Hoje todo mundo fala baixo.',
   '— As três escadas sobem até o relógio. A do meio é a mais curta.'
  ];
  sc.cit=[];
  locals.forEach(([x,y,to,msg],i)=>{
   const c=mk('belt'+(1+i%3),R(x+(to-x)*((i*37)%71)*.01),y,{look:Moradores.key(270+i),home:x,to,dir:1,speed:.32+.05*(i%4),keepMoving:true});
   sc.cit.push(c);sc.actors.push(c);
   msg=msg||lines[i-9];
   sc.ints.push({a:c,r:20,label:'Conversar',fn:async()=>{await say(c.id,msg,'n');if(i<3)talkOnce('belt_c'+(i+1),5)}})
  })
 }
 function interactions(sc){
  const p=G.prog;
  function at([x,y],label,fn){sc.ints.push({x,y:y+11,r:23,label,fn})}
  const door=async n=>{sfx.door();await fadeTo(1,16);go(n,{})};
  // A vazão é independente dos gatilhos de história e acompanha a partida.
  const valve={x:VALVE[0],y:VALVE[1]+12,r:26,
   get label(){return p.beltFlow?'Reduzir a vazão':'Abrir a comporta'},
   fn:()=>{
    p.beltFlow=!p.beltFlow;sfx.ok();save();
    burst(VALVE[0],VALVE[1]-22,8,['#ffe59a','#96f7ff'],1.2,18,1);
    toast(p.beltFlow?'A roda acelerou. A água chegou à praça.':'A correnteza voltou ao normal.')
   }
  };
  sc.ints.push(valve);
  at(TAILOR,'Entrar na alfaiataria',()=>door('beltTailor'));
  at(TAVERN,'Entrar na taverna',()=>door('beltTav'));
  at(PORT,'Portão dos estaleiros',async()=>{
   if(!ready()){await narr('Uma corrente fecha o portão. Há marcas recentes de rodas na pedra.');return}
   await timeCard('21:10','ESTALEIROS DESATIVADOS');go('c2docks',{})
  });
  at(CLOCK,'Ouvir o mecanismo',async()=>{
   await narr(p.c2roof?'Os ponteiros já passaram das oito. A cada toque, o vidro das janelas vibra.':'Debaixo dos pés, o mesmo pulso do relógio. Um segundo depois, o eco responde do canal.');
   if(!p.beltStars)toast('Três astrolábios · estufa, caldeiras e arquivos')
  });
  at([1050,824],'Examinar a fonte',async()=>{
   if(p.beltFlow&&P.ten<50){
    P.ten=50;sfx.ok();burst(P.x,P.y-16,18,['#c8ffff','#85e9ee','#fff4aa'],1.8,22,1);
    toast('Tensão Vital recuperada até 50')
   }
   if(p.beltStars===7&&!p.beltReward){
    p.beltReward=true;giveItem('frag');save();
    await narr('Os três reflexos coincidem. A águia abre as garras e solta um fragmento na água.');return
   }
   await narr(p.beltReward?'As três estrelas voltaram a aparecer no fundo da fonte.':'“Quando as três estrelas se alinharem, a águia devolverá o que guarda.”')
  });
  for(const [i,[x,y]]of relays.entries())at([x,y],'Alinhar o astrolábio',async()=>{
   const bit=1<<i;
   if(p.beltStars&bit){toast('Já aponta para a Praça das Águas');return}
   p.beltStars=(p.beltStars||0)|bit;sfx.ok();burst(x,y-36,18,['#ffe091','#90ffff'],1.6,26,1);
   const n=relays.filter((_,j)=>p.beltStars&(1<<j)).length;
   toast(n===3?'Ouviu um clique na Praça das Águas':'Astrolábios de Belt · '+n+'/3');save()
  });
  at([427,1530],'Comprar no mercado',()=>openShop('cais'));
  for(const o of sc.props){
   if((o.kind==='fruit'||o.kind==='tecidos')&&o.x!==427)at([o.x,o.y],'Comprar na banca',()=>openShop('cais'))
  }
  sc.fonts=[];mkFont(sc,...FONT,()=>save([FONT[0],FONT[1]+20]));
  sc.inf=sc.kio=null;
  if(sc.night&&!p.c2docks){
   sc.kio=mk('quiosque',1580,1512,{face:'u'});sc.actors.push(sc.kio);
   sc.ints.push({a:sc.kio,r:24,label:'Comprar no quiosque',fn:()=>openShop('cais')});
   if(!p.c2inv?.cais){
    sc.inf=mk('belt3',...CAIS,{face:'s',flip:true});sc.actors.push(sc.inf);
    sc.ints.push({a:sc.inf,r:24,label:'Interrogar o estivador',fn:()=>sc.docksInf()})
   }
  }
 }
 function ready(){return G.prog.c2roof&&G.prog.c2inv?.tav&&G.prog.c2inv?.cais&&!G.prog.c2docks}
 function enter(sc,a){
  resetPlayerFlags();c2Init();const p=G.prog,s=build();
  Object.assign(sc,{mapW:W,mapH:H,bounds:{x:41,y:111,w:W-82,h:H-173},
   voidAt,solids:s.solids.slice(),props:s.props.slice(),actors:[P],ints:[],combat:false,noPulse:true,
   alleyOn:false,focus:null,near:null,col:null,aura:0,nag:0,night:!!p.c2roof,evening:!!(p.c2roof||p.beltDusk),light:+!!(p.c2roof||p.beltDusk),
   flow:+!!p.beltFlow,waterTime:0,ripple:null,t:0,nav:null,route:[],track:null,aim:null,sector:null});
  const [x,y]=spawn(a);
  if(p.c2outfit)P.id='hakkai_belt';
  Object.assign(P,{x,y,face:a.at?'d':'s',flip:false,hidden:false,alpha:null,z:0});
  sc.ji=mk('jinichi',x+25,y+7,{face:'s',flip:true});sc.actors.push(sc.ji);
  sc.lu=mk('lucios',x-22,y-9,{face:'s'});
  if(!p.c2belt&&a.arrive)sc.actors.push(sc.lu);
  sc.col=null;p.seen.codexBelt=1;p.belt=1;
  interactions(sc);people(sc);Passos.settle(sc);
  sc.nav=cache.nav||(cache.nav=Cidade.grid(sc,W,H,111));
  // Um ponto antigo pode agora cair no canal ou no interior de uma fachada.
  if(a.at&&(blocked(P.x,P.y,sc)||!sc.nav.route(P,target()).length)){
   const fixed=venues.filter(q=>q.id!=='alley').sort((a,b)=>dist(x,y,a.x,a.y)-dist(x,y,b.x,b.y))[0];
   Object.assign(P,{x:fixed.x,y:fixed.y});sc.ji.x=fixed.x;sc.ji.y=fixed.y
  }
  G.hud=true;camSnap(sc,P.x,P.y-41);MUS.state('explore',1);G.fade=1;save();
  G.cut=!!(a.arrive&&!p.c2belt||a.hunt&&!p.seen.invIn)
 }
 function shortcut(){
  if(G.cut||G.menu||dlg.on||!inp.p('pulse'))return false;
  inp.eat('pulse');map();return true
 }
 function progress(sc){
  const p=G.prog;
  if(p.c2outfit&&!p.c2roof&&abs(P.x-ALLEY[0])<39&&P.y<=ALLEY[1]&&P.y>166&&!sc.alleyOn){
   sc.track=null;
   if(p.c2b2){sc.alleyOn=true;go('c2flash',{});return}
   sc.ji.exitJump=null;sc.ji.hidden=false;sc.ji.x=1294;sc.ji.y=324;
   sc.alley();return
  }
  if(!p.c2outfit&&abs(P.x-1272)<37&&P.y<308&&P.y>165){
   if(!sc.nag||sc.t-sc.nag>160){sc.nag=sc.t;bark('jinichi','— Roupa primeiro, Hakkai.',110)}
   shoveTo(P.x,324,14)
  }
  if(sc.track&&dist(P.x,P.y,sc.track.x,sc.track.y)<18)sc.track=null;
  const q=sc.track||target();
  if(sc.aim!==q||sc.t%10===0&&(P.x!==sc.routeX||P.y!==sc.routeY)){
   if(sc.aim!==q)obj(sc.track?'› '+q.label:beltObj());
   sc.route=sc.nav.route(P,q);sc.aim=q;sc.routeX=P.x;sc.routeY=P.y
  }
  const name=area();
  if(name!==sc.sector){
   sc.sector=name;sc.sign=128
  }
  if(sc.sign>0)sc.sign--
 }
 function update(sc){
  if(shortcut())return;
  sc.t++;
  sc.light=RM?+sc.evening:sc.light+clamp(+sc.evening-sc.light,-.012,.012);
  sc.flow+=clamp(+!!G.prog.beltFlow-sc.flow,-.025,.025);
  if(!RM)sc.waterTime+=(1+sc.flow*1.65)/60;
  const stairs=P.y>=465&&P.y<=580&&BeltArte.stairs.some(x=>abs(x-P.x)<56);
  sc.speedMul=(inp.h('dash')?1.92:1.21)*(stairs?.72:1);
  updPlayer(sc);updActors(sc);updInts(sc);BeltAgua.step(cache,sc);
  const f=sc.focus||P;camFollow(sc,f.x,f.y-(sc.focus?29:33),sc.focus?.1:.22);
  if(G.cut)return;
  leaveParty(sc.ji);
  if(sc.ji.exitJump?.done){
   sc.ji.x=P.x;sc.ji.y=P.y;sc.ji.hidden=true
  }
  for(const c of sc.cit){
   if(dist(c.x,c.y,P.x,P.y)>440||sc.near?.a===c){c.moving=false;continue}
   if(Passos.toward(sc,c,c.dir===1?c.to:c.home,c.y,c.speed))c.dir*=-1
  }
  progress(sc)
 }

 function atmosphere(sc,t){
  for(const [x,y]of cache.smoke){
   if(abs(x-P.x)>VIEW.w+64||abs(y-P.y)>VIEW.h+90)continue;
   for(let i=0;i<6;i++){
    const d=(t*.35+i*12)%72;
    oval(ctx,x+d*.37+sin(d*.13+x)*2,y-d,3+d*.14,4+d*.115,'rgba(209,218,215,'+(.39-d*.005)+')')
   }
  }
  for(const [x,y,k]of cache.leaves){
   if(abs(x-P.x)>VIEW.w||abs(y-P.y)>VIEW.h)continue;
   for(let i=0;i<5;i++){
    const d=(t*(.22+.03*i)+i*13+x)%80;
    rect(ctx,x+sin(.12*d+x+i)*11+13*i-38+d*.26,y-69+d,2,1,k==='bordo'?'#ffd466':k==='ipe'?'#ffccfe':'#bdf8aa')
   }
  }
  // Bandeirolas nos dois corredores do mercado.
  if(P.y>1170&&P.x<845){
   for(const x of [93,402])for(let i=0;i<158;i++){
    const h=R(1478+13*sin(i*Math.PI/158));
    rect(ctx,x+i,h,1,1,'#473037');
    if(i%18>12)continue;
    const d=12-Math.abs(i%18-6)*1.7;
    rect(ctx,x+i,h+1+sin(t*.05+i*.15),1,d,['#cf5042','#ffe6b2','#303991'][Math.floor(i/18)%3])
   }
  }
  // As luzes verdes identificam o portão assim que ambas as pistas foram obtidas.
  if(ready()){
   for(const dx of [-41,41])glow(PORT[0]+dx,PORT[1]-43,23,'#60ffe8',.37+.18*sin(t*.06))
  }else{
   for(let i=-4;i<=4;i++){
    const x=PORT[0]+i*9,y=PORT[1]-25+cos(i*.4)*8;
    oval(ctx,x,y,6,3,'#241c2a');oval(ctx,x,y,5,2,'#a8956a');oval(ctx,x,y,3,1,'#281f2a')
   }
  }
  for(const [i,[x,y]]of relays.entries())if(G.prog.beltStars&(1<<i)){
   glow(x,y-37,35,'#75ffde',.46);oval(ctx,x,y-37,3,3,'#fff8cf')
  }
 }
 function drawPath(sc){
  if(G.cut||!sc.aim||sc.near&&dist(P.x,P.y,sc.aim.x,sc.aim.y)<27)return;
  let pos=P,offset=RM?9:7+(G.t*.24)%14,remaining=145;
  const col=sc.track?'#98fff6':'#ffdf84';
  for(const b of sc.route){
   const dx=b.x-pos.x,dy=b.y-pos.y,d=Math.hypot(dx,dy);
   for(;offset<d&&remaining>0;offset+=14,remaining-=14){
    const x=R(pos.x+offset*dx/d),y=R(pos.y+offset*dy/d);
    rect(ctx,x-2,y,5,2,'#472130be');rect(ctx,x-1,y-1,3,4,'#472130be');
    rect(ctx,x-1,y,3,1,col);rect(ctx,x,y-1,1,3,col)
   }
   offset-=d;pos=b;if(remaining<=0)break
  }
 }
 function marker(sc){
  if(G.cut||!sc.aim)return;
  for(const [i,[u,v]]of relays.entries())if(!(G.prog.beltStars&(1<<i))&&sc.aim.x!==u){
   const y=R(v-74+(RM?0:sin(G.t*.08+i)*2));
   oval(ctx,u,y,7,7,'#18253b');oval(ctx,u,y,6,6,'#84fff3');text('?',u,y-3,'#19203b',1,'c',null)
  }
  const {x,y}=sc.aim;
  if(abs(P.x-x)>VIEW.w||abs(P.y-y)>VIEW.h)return;
  const v=R(y-46+(RM?0:2*sin(G.t*.08)));
  oval(ctx,x,v,7,7,'#221730');oval(ctx,x,v,6,6,sc.track?'#7fe6eb':'#ffe294');
  text(sc.track?'?':'!',x,v-3,'#361c26',1,'c',null)
 }
 function draw(sc){
  const t=RM?0:G.t;
  worldBegin();ctx.drawImage(cache.bg,0,0);CidadeLuz.ground(cache.grove,sc.light);
  BeltAgua.draw(cache,sc,t/60);drawPath(sc);
  sortDraw(sc.actors,sc.props);drawPts();atmosphere(sc,t);
  if(sc.col&&!sc.col.hidden){
   for(let i=0;i<4;i++){
    const x=sc.col.x-10+i*6,y=sc.col.y-6+(i%2)*3;rect(ctx,x,y-7,5,7,'#b6ebff9f');glow(x+2,y-3,8,'#bfe8ff',.5+.2*sin(t*.2+i))
   }
  }
  const L=[{x:P.x,y:P.y-14,r:55,a:.65,c:'#f3e5bb',ca:.045}];
  for(const [x,y,r,c]of cache.lights){
   if(x<cam.x-r||x>cam.x+VIEW.w+r||y<cam.y-r||y>cam.y+VIEW.h+r)continue;
   L.push({x,y,r:r+sin(t*.08+x)*2,a:.83,c,ca:.1+.2*sc.light})
  }
  lighting('rgba(13,16,52,'+(.075+.48*sc.light)+')',L);
  BeltArte.windows(cache,sc,t);
  worldBegin();marker(sc);viewBegin();Psico.dust(VIEW.w,VIEW.h,sc.light>.5?'#8ffff8':'#fff1b0',16);
  if(!G.cut&&!sc.near&&sc.sign>0&&sc.sector){
   const a=R(VIEW.w/2),b=VIEW.h-24,w=textW(sc.sector,1)+16;
   ctx.save();ctx.globalAlpha=Math.min(1,sc.sign/18);
   rect(ctx,a-w/2,b-4,w,14,'#141329ce');rect(ctx,a-w/2,b-4,2,14,'#e6bb76');rect(ctx,a+w/2-2,b-4,2,14,'#e6bb76');
   text(sc.sector,a,b,'#ffe6b5',1,'c');ctx.restore()
  }
 }
 function points(){
  if(G.scene.wild)return G.scene.places;
  if(G.name==='c2cave')return [{id:'exit',x:405,y:147,label:'Escadaria'},{id:'camp',x:181,y:314,label:'Acampamento'},{id:'altar',x:681,y:295,label:'Inscrição'}];
  return venues.filter(q=>q.id!=='alley'||G.prog.c2outfit).map(q=>q.id==='cais'&&!G.scene.inf?{...q,label:'Cais do Leste'}:q)
 }
 // Para o atlas e a prévia da pausa existe uma única cópia reduzida do terreno.
 function base(){
  if(G.scene.wild)return TerrenoPsico.mini(G.scene.R);
  if(G.name==='c2cave')return PsicoAtlas.cave[2];
  if(!cache.mini){
   const [c,g]=mkC(W>>1,H>>1);g.imageSmoothingEnabled=true;g.scale(.5,.5);g.drawImage(cache.bg,0,0);
   for(const o of cache.props)Psico.stamp(g,o.kind,o.x,o.y,o.sw,o.flip);
   cache.mini=c
  }
  return cache.mini
 }
 function atlas(g,x,y,w,h,list,selected,mag=1,labels=false){
  const sc=G.scene,p=list[selected],city=G.name==='belt'||!!sc.wild;
  const sx=w*mag/sc.mapW,sy=h*mag/sc.mapH;
  const l=clamp(w*.5-p.x*sx,w*(1-mag),0),t=clamp(h*.5-p.y*sy,h*(1-mag),0);
  const U=a=>R(x+l+a*sx),V=a=>R(y+t+a*sy);
  g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.imageSmoothingEnabled=true;
  g.drawImage(base(),x+l,y+t,w*mag,h*mag);
  rect(g,x,y,w,h,'#11122e46');
  if(city){
   const path=[P,...sc.nav.route(P,p)];
   for(const [width,color]of [[6,'#101329'],[3,'#ffe08f']]){
    g.lineJoin='round';g.lineWidth=width;g.beginPath();for(const q of path)g.lineTo(U(q.x),V(q.y));
    g.strokeStyle=color;g.stroke()
   }
  }
  const pos=list.map(q=>({x:U(q.x),y:V(q.y)}));
  for(let i=0;i<list.length;i++){
   const q=list[i],a=pos[i].x,b=pos[i].y,main=city?q.id===target().id:!i;
   const star=['garden','forge','books'].indexOf(q.id),aligned=q.done||star>=0&&G.prog.beltStars&(1<<star);
   const c=i===selected?'#ffe9a0':main?'#ff9646':aligned?'#86c9a0':'#8feae2',s=i===selected?11:8;
   oval(g,a,b,s+3,s+3,'#13142c');oval(g,a,b,s,s,c);oval(g,a,b,s-4,s-4,'#29203b');
   if(labels){
    const label=(main?'! ':aligned?'✓ ':star>=0||sc.wild&&i>1?'? ':'')+q.label.toUpperCase();g.font='bold 14px monospace';g.textAlign='center';
    const ww=R(g.measureText(label).width+12),xx=clamp(a,x+ww/2+1,x+w-ww/2-1),yy=b>y+h-30?b-23:b+23;
    rect(g,xx-ww/2,yy-11,ww,21,'#12142def');g.fillStyle=c;g.fillText(label,xx,yy+5)
   }
  }
  const u=U(P.x),v=V(P.y);oval(g,u,v,10,10,'#1b1228');oval(g,u,v,7,7,'#fff');oval(g,u,v,4,4,'#4996fd');
  g.restore();return pos
 }
 function preview(){
  const [c,g]=mkC(640,384),a=points(),sel=Math.max(0,a.findIndex(q=>q.id===(G.scene.track||target()).id));
  atlas(g,0,0,640,384,a,sel);return c
 }
 function map(){
  releaseControls();G.paused=true;
  const sc=G.scene,city=G.name==='belt'||!!sc.wild,list=points(),[cv,g]=mkC(2,2);
  let focus=Math.max(0,list.findIndex(q=>q.id===(sc.track||target()).id)),mag=1,boxes,pins,last;
  const back=()=>{closeMenu();G.paused=false;releaseControls()};
  const zoom=()=>{mag=mag===1?2:1;frame(true)};
  const shift=n=>{focus=(focus+n+list.length)%list.length;frame(true);sfx.menu()};
  const choose=()=>{if(city){sc.track=list[focus].id===target().id?null:list[focus];sc.aim=null}back()};
  const primary=()=>{if(city){sc.track=null;sc.aim=null}back()};
  const light=G.name==='belt'&&(!sc.night||G.practice);
  function toggleLight(){
   sc.evening=!sc.evening;G.prog.beltDusk=sc.evening;back();save()
  }
  const buttons=[{t:'Anterior',fn:()=>shift(-1)},{t:'Próximo',fn:()=>shift(1)},{t:'Ampliar',fn:zoom},
   ...(city?[{t:'Traçar rota',fn:choose},{t:'Missão principal',fn:primary}]:[]),
   ...(light?[{t:sc.evening?'Ver dia':'Ver noite',fn:toggleLight}]:[]),
   {t:'Região',fn:AtlasPsico.open},{t:'Voltar',fn:back}];
  const menuItems=buttons.map((a,i)=>({t:a.t,fn:()=>{if(i<=2){open(i);a.fn()}else a.fn()}}));
  function resize(){
   const sw=innerWidth-SA.l-SA.r,sh=innerHeight-SA.t-SA.b,wide=sw>sh*1.12;
   const w=wide?1024:570,h=wide?560:944;
   cv.width=w;cv.height=h;const scale=Math.min(sw/w,sh/h),css=$('mwrap').style;
   for(const [k,v] of [['w',w*scale],['h',h*scale],['x',(SA.l-SA.r)/2],['y',(SA.t-SA.b)/2]])css.setProperty('--mapa-'+k,v+'px');
   $('mtext').appendChild(cv);
   const x=wide?721:20,y=wide?157:620,bw=w-x-20;
   boxes=[[x,y,bw*.48,58],[x+bw*.52,y,bw*.48,58],[x,y+68,bw,55]];
   if(city)boxes.push([x,y+133,bw,55],[x,y+198,bw,55]);
   if(light)boxes.push([x,h-66,bw*.37,50],[x+bw*.39,h-66,bw*.29,50],[x+bw*.7,h-66,bw*.30,50]);
   else boxes.push([x,h-66,bw*.49,50],[x+bw*.51,h-66,bw*.49,50]);
   Array.from($('mitems').children).forEach((b,i)=>{
    if(!boxes[i])return;
    const [left,top,width,height]=boxes[i];
    Object.assign(b.style,{left:left/w*100+'%',top:top/h*100+'%',width:width/w*100+'%',height:height/h*100+'%'})
   });
   frame(true)
  }
  function frame(force){
   if(!G.menu||!boxes||!force&&G.menu.sel===last)return;
   last=G.menu.sel;const W=cv.width,H=cv.height,wide=W>600,w=wide?676:538,h=R(w*.743),x=wide?721:20;
   function print(t,x,y,size,c,align='left'){
    g.font='bold '+size+'px monospace';g.textAlign=align;g.fillStyle=c;g.fillText(t,x,y)
   }
   rect(g,0,0,W,H,'#121328');rect(g,11,18,w+10,h+10,'#74566b');rect(g,13,20,w+6,h+6,'#e4bc7a');
   pins=atlas(g,16,23,w,h,list,focus,mag,true);
   const y=wide?42:h+60;
   print(sc.wild?sc.wild.n.toUpperCase():city?'BELT':'GRUTA DAS RUNAS',x,y,sc.wild?22:28,'#ffda8c');
   print(list[focus].label.toUpperCase(),x,y+41,Math.min(24,Math.floor(445/list[focus].label.length)),'#fffcf0');
   print(city?'Rota dourada  ·  Você em azul':'Você em azul',x,y+76,16,'#95d4d7');
   if(sc.wild){
    const n=+!!sc.loot.a0 + +!!sc.loot.a1;
    print('Selos '+n+'/2   Baús '+sc.wild.chests.filter((_,i)=>sc.loot['c'+i]).length+'/'+sc.wild.chests.length,x+(wide?0:305),y+106,16,'#ffe3a3')
   }else if(city){
    const n=relays.filter((_,i)=>G.prog.beltStars&(1<<i)).length;
    print('Astrolábios '+n+'/3',x+(wide?0:305),y+106,16,'#ffe3a3')
   }
   if(!wide)print('Toque para selecionar',x,y+108,18,'#cac6d8');
   boxes.forEach(([u,v,b,d],i)=>{
    const on=i===last;rect(g,u,v,b,d,on?'#ffe5a2':'#49445e');rect(g,u+2,v+2,b-4,d-4,on?'#835439':'#25243c');
    print((i===2&&mag>1?'Reduzir':buttons[i].t).toUpperCase(),u+b/2,v+d/2+7,wide&&b<115?16:wide?19:22,on?'#fff7ce':'#fff','center')
   })
  }
  cv.onpointerup=e=>{
   const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*cv.width/r.width,y=(e.clientY-r.top)*cv.height/r.height;
   let d=55,i=-1;
   pins.forEach((pt,j)=>{const q=Math.hypot(pt.x-x,pt.y-y);if(q<d){i=j;d=q}});
   if(i!==-1){focus=i;frame(true);sfx.menu()}
  };
  function open(sel){
   openMenu({title:area(),text:[],items:menuItems,sel,cityGuide:true,atlas:{resize,frame,zoom,back,shift},guide:true,shift,back:true})
  }
  open(city?3:2)
 }
 return {street:build,drawPath,enter,update,draw,area,local,map,preview,shortcut,practice,spawn,save,ready,target,venues,voidAt}
})();

/* A perseguição reaproveita o perfil dos prédios e as calçadas da cidade.
   Os limites e o passo da IA são os definidos pelos encontros originais. */
const Fundicoes=(()=>{
 const {rect,stamp,line,pattern,oval,mosaic}=Psico;
 const {round:R,sin}=Math,cache={};
 function skyline(g,W,y){
  const names=['house','garden','clock','books','court','forge','dock'];
  rect(g,0,0,W,y,'#25536a');
  for(let i=0;i<W+90;i+=65)stamp(g,names[(i/65)%7],i,y-28-(i%22),72);
  rect(g,0,0,W,y,'#08214188');
  for(let i=0;i<W+100;i+=132)stamp(g,['dock','forge','boiler','dock','house'][i/132%5],i,y,136);
  rect(g,0,0,W,y,'#12223933')
 }
 function trim(g,x,y,w){
  rect(g,x,y,w,6,'#271c30');rect(g,x,y+1,w,2,'#dea05e');rect(g,x,y+3,w,1,'#815345');
  for(let i=0;i<w-3;i+=19)rect(g,x+i,y+1,2,2,'#482c33')
 }
 function docks(g,L){
  skyline(g,L.W,L.G0);
  rect(g,0,L.G0,L.W,L.Q-L.G0,pattern(g,'stone'));
  rect(g,0,L.G0,L.W,L.Q-L.G0,'#27324987');
  for(let x=0;x<L.W;x+=68)stamp(g,'freight',x,L.G0,47);
  trim(g,0,L.G0,L.W);
  // A janela que conduz a cena fica alinhada com L.win.
  rect(g,1059,41,43,40,'#35253a');rect(g,1061,43,39,36,'#ffbc69');rect(g,1063,45,35,32,'#4f3031');
  for(const y of [178,326]){
   rect(g,0,y,L.W,6,'#271f2a');rect(g,0,y,L.W,2,'#b99973');
   for(let x=0;x<L.W;x+=18)rect(g,x,y,2,4,'#483240')
  }
  for(const x of [96,461,829,1130])stamp(g,'lamp',x,L.G0,24);
  trim(g,0,L.Q-3,L.W)
 }
 function gate(g,L){
  skyline(g,L.W,148);
  rect(g,0,L.F,L.W,L.H-L.F,pattern(g,'slate'));rect(g,0,L.F,L.W,L.H-L.F,'#16193752');
  stamp(g,'boiler',64,147,139);stamp(g,'dock',410,150,169);
  stamp(g,'gate',240,154,172);trim(g,0,L.F,L.W);
  for(let i=0;i<8;i++){
   const x=65+i*3,y=124-i*19;
   g.strokeStyle='#242338';g.lineWidth=7;g.beginPath();g.ellipse(x,y,i%2?5:10,15,.15,0,7);g.stroke();
   g.strokeStyle='#d6a35e';g.lineWidth=2;g.stroke()
  }
  for(let i=0;i<2;i++){
   rect(g,203+i*37,56,37,94,pattern(g,'slate'));
   rect(g,204+i*37,56,1,94,'#cf9768');rect(g,234+i*8,89,4,6,'#e7c889')
  }
  for(let j=0;j<3;j++)trim(g,187-j*3,L.F+j*5,106+j*6);
  for(let x=206;x<298;x+=64)rect(g,x,166,4,234,'#c58954');
  mosaic(g,240,261,68,41,'#ae8a65');
  stamp(g,'freight',30,155,47);stamp(g,'freight',449,151,58)
 }
 function roofs(g,L){
  skyline(g,L.W,158);
  for(const [i,{x0,x1,rt,rb,k}]of L.B.entries()){
   const w=x1-x0;
   rect(g,x0,rt,w,rb-rt,pattern(g,k==='slate'||k==='tar'?'slate':'stone'));
   rect(g,x0,rt,w,rb-rt,['#15484479','#1f214060','#27304777','#74352351'][i%4]);
   trim(g,x0,rt,w);trim(g,x0,rb-3,w);
   for(let x=x0+14;x<x1-12;x+=51){
    rect(g,x,rt+6,3,rb-rt-9,'#18243899');rect(g,x,rt+6,1,rb-rt-9,'#b3ced377')
   }
   for(const x of [x0+3,x1-6])rect(g,x,rt,3,rb-rt,'#dc9854');
   for(const x of [x0+16,x1-16])stamp(g,'torch',x,rt+3,15);
   for(let x=x0+38;x<x1-18;x+=55){
    rect(g,x-9,rb+24,20,40,'#302234');rect(g,x-7,rb+26,16,32,'#ffc265');
    rect(g,x,rb+24,2,36,'#42283d');rect(g,x-7,rb+46,17,2,'#5e3737')
   }
  }
 }
 function night(sc){
  const map={h_docks:docks,h_gate:gate,h_roofs:roofs}[sc.key];if(!map)return;
  if(!cache[sc.key]){
   const [c,g]=mkC(sc.L.W,sc.L.H);map(g,sc.L);cache[sc.key]=c
  }
  ctx.drawImage(cache[sc.key],0,0);
  if(sc.key==='h_roofs'){
   const t=RM?0:G.t;
   for(const b of sc.L.B){
    if(b.x1<cam.x||b.x0>cam.x+VIEW.w)continue;
    for(let x=b.x0+15;x<b.x1-10;x+=35){
     const y=b.rt-4-10*sin((x-b.x0)*Math.PI/(b.x1-b.x0));
     glow(x,y,10,'#ffe4a2',.34+.1*sin(t*.08+x));rect(ctx,x,y,2,2,'#ffde79')
    }
   }
  }
 }
 function midnight(L){
  const [x,y]=BELT.CLOCK;
  const offX=x-240,offY=y-L.F;
  const street=BeltWorld.street();
  ctx.save();ctx.translate(-offX,-offY);ctx.drawImage(street.bg,0,0);
  for(const p of street.props){
   if(p.px+p.sw<offX||p.px>offX+480||p.py>offY+300||p.y<offY)continue;
   stamp(ctx,p.kind,p.x,p.y,p.sw)
  }
  ctx.restore()
 }
 return {night,skyline,midnight}
})();
