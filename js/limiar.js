/* Relógio da abertura em passos de 1/60 s, inclusive sem o navegador.
   A arte de cada plano só é repintada no corte ou ao girar a tela. */
const Limiar=(()=>{
 const live=typeof HTMLCanvasElement!=='undefined',art={},root=$('limiar');
 let active='',last='',box,valid=false;
 const mark='<svg viewBox="0 0 220 96" aria-hidden="true" fill="none" stroke="currentColor">'+
  '<g stroke-width=".85"><path d="M0 49h77m66 0h77M48 45l36 4-36 4m124-8-36 4 36 4M89 28l42 42m0-42L89 70" opacity=".75"/>'+
  '<circle cx="110" cy="49" r="28" stroke-dasharray="22 4 11 7"/><path d="M83 49q27-38 54 0-27 38-54 0Z"/>'+
  '<path d="M114 24a25 25 0 1 0 15 42 23 23 0 0 1-15-42Z" fill="currentColor"/>'+
  '<path d="M110 1l4 41 25 7-25 6-4 40-4-40-25-6 25-7Z" fill="#291a32"/>'+
  '<path d="M110 12l2 33 15 4-15 3-2 33-2-33-15-3 15-4Z" fill="#fff4c5"/>'+
  '<path d="M39 49l5-3 5 3-5 3zm132 0 5-3 5 3-5 3z" fill="#ffc776"/></g></svg>';
 const logo=mark+'<span>O Despertar do</span><strong>Mensageiro</strong><em>Do Fim</em>';
 function load(k){
  if(!live||art[k])return;
  const im=art[k]=new Image();im.decoding='async';im.src='cinema/'+k+'.webp'
 }
 if(live){
  load('limiar');
  $('skip-film').addEventListener('click',ev=>{ev.stopPropagation();A.init();finish(true)});
  root.addEventListener('click',()=>{if(G.name==='prologue'){A.init();next(G.scene)}})
 }
 function title(ck){
  const items=[];
  if(ck)items.push({t:'Continuar',fn:()=>previewJourney(ck)});
  items.push({t:'Nova jornada',fn:()=>ck?openMenu({sheet:true,title:'NOVA JORNADA',sub:'O próximo ponto salvo substituirá seu progresso nesta versão.',items:[
   {t:'VOLTAR',fn:()=>go('title')},{t:'COMEÇAR',fn:()=>start()}],cancel:()=>go('title')}):start()});
  items.push({t:'Coleção',fn:()=>{
   if(ck?.prog)G.prog=Object.assign(newProg(),JSON.parse(JSON.stringify(ck.prog)));
   if(ck?.col)G.col=ck.col;
   gallery(()=>go('title'))
  }},{t:'Explorar Shibuya',fn:Cidade.start});
  openMenu({titleScreen:true,items});
  if(!live)return;
  $('mt').innerHTML=logo;
  $('mt').setAttribute('aria-label','O Despertar do Mensageiro do Fim');
  $('mhelp').innerHTML=TOUCH?'':'<kbd>↑</kbd><kbd>↓</kbd> Selecionar <kbd>Z</kbd> Confirmar';
  show('title');paint();
  for(const k of ['retorno','leitura','chumon'])load(k)
 }
 const story=[
  [208,'olhos','Shin','Tio… por que ele tá olhando pra mim?','heart'],
  [112,'leitura','Tio','Quem, Shin?'],
  [232,'livro','Shin','O dragão. Ontem ele olhava pro castelo.'],
  [150,'leitura','Tia','Você lembra como começa?'],
  [254,'chumon','Shin','A Entidade se sentia tão sozinha que arrancou um pedaço de si.','rift'],
  [190,'chumon','Tia','E desse pedacinho nasceu Chūmon.'],
  [240,'retorno','Tio','Cinco povos debaixo do mesmo céu. Até que veio a guerra.','rubble'],
  [260,'mundos','Tia','A Entidade separou os mundos e deu aos humanos um lugar seguro.','crack'],
  [210,'leitura','Shin','E se o dragão achar o caminho pra cá?'],
  [172,'leitura','Tio','Aí você chama a gente.'],
  [216,'livro','Shin Hakkai','Faz anos que eu tento lembrar a voz deles.','heart'],
  [91,'olhos','','','roar'],
  [115,'fenda','','Shibuya    ·    06:20','boom']
 ];
 const plates={olhos:'retorno',livro:'leitura',mundos:'chumon',fenda:'limiar'};
 function cut(s,i){
  s.i=i;s.frame=s.lag=0;
  const [,shot,who,line,fx]=story[i];
  if(live){
   $('film-name').textContent=who;$('film-line').textContent=line;
   $('film-words').classList.toggle('time',shot==='fenda');
   $('film-words').style.opacity=0
  }
  if(fx)sfx[fx]();
  if(i===0)A.loop('wind');
  if(i===1||i===8){A.stop('wind');A.sweep(-.5,.4,.58,2700,.074)}
  if(i===2||i===10)A.sweep(.6,-.42,.48,1600,.096);
  if(i===4){A.loop('wind');A.sweep(-.85,.92,2.8,1650,.14)}
  if(i===10)MUS.hush(1000,false);
  if(i===11)A.sweep(.92,-.92,1.2,570,.36)
 }
 function begin(s){
  Object.assign(s,{mapW:W,mapH:H,actors:[],ending:false});
  G.cut=true;G.fade=0;releaseControls();MUS.play('sad');
  for(const k of ['retorno','leitura','chumon','limiar'])load(k);
  show('film');cut(s,0);paint()
 }
 function finish(skip){
  if(G.name!=='prologue'||G.scene.ending)return;
  G.scene.ending=true;releaseControls();MUS.unhush(.35);
  A.stop('wind');gotPage(0);show('');go('apt',{skipIntro:skip})
 }
 function next(s){
  if(s.i+1>=story.length)finish(false);
  else cut(s,s.i+1)
 }
 function tick(s){
  if(inp.p('skip')){finish(true);return}
  if(inp.p('atk')||inp.p('dash')){next(s);return}
  const [len,shot]=story[s.i];
  if(live&&!art[plates[shot]||shot]?.complete&&s.lag++<150)return;
  if(s.i===0&&s.frame===82||s.i===10&&s.frame===140)sfx.heart();
  if(s.i===7&&s.frame===97)A.sweep(.8,-.6,1.1,620,.2);
  if(++s.frame>=len)next(s)
 }
 function show(mode){
  if(!live||active===mode)return;
  active=mode;last='';root.hidden=!mode;root.className=mode;
  document.body.classList.toggle('na-abertura',!!mode);
  if(!mode)$('mt').removeAttribute('aria-label')
 }
 function compose(id,w,h){
  const k=plates[id]||id,im=art[k],bg=$('film-bg'),fx=$('film-fx');
  const portrait=w/h<1.04,home=id==='limiar',tall=portrait&&home;
  const bottom=tall?h*.57:portrait?Math.min(h*.87,w*(id==='leitura'?.93:1.22)):h;
  const y0=tall?0:Math.max(0,(h-bottom)*.39);
  const [scale,u,v]=({
   limiar:[1,tall?.90:.72,0],fenda:[1.48,.627,.36],olhos:[portrait?1.57:2.64,.524,.27],
   livro:[portrait?1.26:1.60,.498,.49],mundos:[1.38,.551,.4]
  })[id]||[1,.5,0];
  const dh=Math.max(bottom,w*9/16)*scale,dw=dh*16/9;
  let x=(w-dw)*u,y=y0+(bottom-dh)*v;
  if(['livro','olhos','mundos','fenda'].includes(id)){
   x=clamp(w*.5-dw*u,w-dw,0);y=y0+clamp(bottom*.44-dh*v,bottom-dh,0)
  }
  const density=Math.min(2,devicePixelRatio,2160/w,1660/h);
  bg.width=Math.round(w*density);bg.height=Math.round(h*density);
  const b=bg.getContext('2d');b.scale(density,density);
  const ratio=Math.min(1,1050/w,850/h);
  fx.width=Math.round(w*ratio);fx.height=Math.round(h*ratio);
  box={g:fx.getContext('2d'),x,y,dw,dh,w,h,k,ratio,top:y0,bottom:y0+bottom};
  b.fillStyle='#0c081a';b.fillRect(0,0,w,h);
  if(y0&&im?.naturalWidth){
   // A luz do plano continua nas margens do enquadramento vertical.
   const halo=b.createRadialGradient(w*.5,h*.32,0,w*.5,h*.32,h*.83);
   halo.addColorStop(0,({leitura:'#773720',chumon:'#422b74',retorno:'#762126',limiar:'#642440'})[k]);
   halo.addColorStop(1,'#0c081a');b.fillStyle=halo;b.fillRect(0,0,w,h)
  }
  b.save();b.beginPath();b.rect(0,y0,w,bottom);b.clip();
  valid=!!im?.naturalWidth;
  if(valid)b.drawImage(im,x,y,dw,dh);
  else if(art.limiar?.naturalWidth)b.drawImage(art.limiar,w*.8-bottom*16/9*.8,y0,bottom*16/9,bottom);
  b.restore();
  function shade(x1,y1,x2,y2,stops){
   const c=b.createLinearGradient(x1,y1,x2,y2);
   for(const [p,color]of stops)c.addColorStop(p,color);
   b.fillStyle=c;b.fillRect(0,0,w,h)
  }
  if(tall)shade(0,0,0,bottom,[[0,'#0c081a00'],[.5,'#0c081a00'],[.8,'#0c081aae'],[1,'#0c081a']]);
  else if(home){
   shade(0,0,w,0,[[0,'#09061ab8'],[.31,'#0c071a8c'],[.58,'#09051b00']]);
   shade(0,0,0,h,[[.5,'#0c081a00'],[1,'#0806189c']])
  }else{
   if(y0)shade(0,0,0,y0+bottom*.15,[[0,'#0c081a55'],[y0/(y0+bottom*.15),'#0c081a'],[1,'#0c081a00']]);
   shade(0,y0,0,y0+bottom,[[.55,'#0c081a00'],[.75,'#0c081a64'],[1,'#0c081a']])
  }
 }
 function lights(t,id){
  const {g,w,h,x,y,dw,dh,k,ratio,top,bottom}=box;
  g.setTransform(ratio,0,0,ratio,0,0);g.clearRect(0,0,w,h);
  const px=Math.max(1,Math.round(Math.min(w,h)/400)),X=u=>x+u*dw,Y=v=>y+v*dh;
  const sin=Math.sin,frac=n=>n-Math.floor(n);
  function glow(u,v,r,color,a){
   const xx=X(u),yy=Y(v),size=dh*r;
   const l=g.createRadialGradient(xx,yy,0,xx,yy,size);
   l.addColorStop(0,color);l.addColorStop(1,color+'00');
   g.fillStyle=l;g.globalAlpha=a;g.fillRect(xx-size,yy-size,2*size,2*size)
  }
  g.globalCompositeOperation='lighter';
  const fire=.49+.19*sin(t*.038)+.08*sin(t*.21);
  // Cometa e fratura percorrem coordenadas do plano, nunca da tela.
  function trail(path,phase,length,color,intensity){
   const n=path.length-1;
   for(let i=0;i<36;i++){
    const a=(phase-i*length/36)*n;
    if(a<0||a>=n)continue;
    const j=Math.floor(a),p=path[j],q=path[j+1],r=a-j;
    const u=p[0]+(q[0]-p[0])*r,v=p[1]+(q[1]-p[1])*r;
    if(!i)glow(u,v,.06,color,intensity*.67);
    const size=(1-i/42)*px*1.75;
    g.fillStyle=i<10?'#fff3b0':color;g.globalAlpha=intensity*(1-i/36);
    g.fillRect(X(u)-size*.5,Y(v)-size*.5,size,size)
   }
  }
  if(k==='limiar'){
   glow(.577,.112,.093,'#ff6a10',fire);glow(.595,.69,.2,'#f9570e',fire*.58);
   glow(.973,.126,.017,'#ff3040',Math.pow(.5+.5*sin(.07*t),5));
   const path=[[.66,0],[.651,.044],[.656,.074],[.643,.142],[.648,.16],[.632,.186],[.625,.22],[.638,.248],[.631,.282],[.634,.325],[.622,.36],[.63,.394],[.618,.475],[.625,.495]];
   const phase=id==='fenda'?G.scene.frame/66:frac(t/215)*1.85;
   trail(path,phase,.21,'#ffac20',.96);
   if(id==='fenda')glow(.617,.47,.24,'#ff922b',Math.max(0,.87-Math.abs(phase-1)))
  }else if(k==='leitura'){
   glow(.5,.565,.225,'#ff9a36',fire*.71);glow(.959,.22,.124,'#ff8e2b',fire*.45);
   trail([[.278,.49],[.35,.51],[.43,.54],[.495,.59],[.528,.55],[.635,.49],[.713,.476]],frac(t/221)*1.65,.14,'#ffba53',.8);
   g.fillStyle='#a0bfff';g.globalAlpha=.42;
   for(let j=0;j<76;j++){
    const u=.15+.76*frac(j*.5432),v=frac(j*.729+t*.025)*.22;
    if(u>.42&&u<.56&&v<.092||u>.782&&u<.91&&v<.17||u<.196&&v<.194)g.fillRect(X(u),Y(v),px*.52,dh*.019)
   }
  }else if(k==='retorno'){
   for(const u of [.49,.558])glow(u,.274,.045,'#47ffab',fire);
   glow(.59,.5,.21,'#ff6414',fire*.52);
   const pulse=G.scene.i===11?.96:Math.max(0,sin(t*.041)*.5);
   for(const u of [.49,.558]){
    g.fillStyle='#c1ffa0';g.globalAlpha=pulse*.8;
    g.fillRect(X(u-.023),Y(.274),dw*.046,px*.76)
   }
   for(const [u,v] of [[.143,.68],[.257,.74],[.547,.605],[.672,.74],[.841,.81],[.916,.696]])glow(u,v,.072,'#ef591c',.25+.16*sin(t*.16+56*u))
  }else{
   glow(.678,.39,.17,'#ff922c',fire*.75);glow(.39,.08,.11,'#ffd179',fire*.6);
   trail([[.243,.379],[.206,.438],[.185,.49],[.19,.536],[.216,.584],[.275,.622],[.367,.641],[.46,.627],[.6,.57],[.713,.485],[.827,.395],[.89,.321],[.917,.259],[.902,.216],[.842,.194],[.68,.195]],frac(t/174)*1.17,.099,'#ffc760',.93);
   if(id==='mundos'){
    const a=G.scene.frame/125;
    trail([[.459,.337],[.537,.311],[.588,.306],[.655,.29],[.742,.283]],a,.48,'#ffdb84',.9);
    trail([[.5,.489],[.59,.448],[.68,.406],[.75,.382]],a-.71,.48,'#ffdb84',.95)
   }
  }
  for(let i=0;i<86;i++){
   let u=frac(i*.618034),v=frac(i*.036395+t*(.0005+.00011*(i%9)));
   const a=sin(v*Math.PI)*(.54+.42*sin(t*.05+i*4.51));
   let xx=u*w,yy=bottom-v*(bottom-top);
   if(k==='leitura'){
    xx=X(.5+(u-.5)*(.16+v*.31)+.012*sin(t*.02+i));yy=Y(.566-v*(.18+.08*(i%4)))
   }else if(k==='chumon'){
    yy=Y(frac(i*.383));if(xx>X(.3)&&xx<X(.7)&&yy<Y(.73))continue
   }else{
    yy+=.08*h*sin(3*u);xx+=w*(.18*v+.015*sin(t*.03+i)-.08);
    if(id==='limiar'&&xx<w*.44&&yy<h*.76)continue
   }
   const size=i%7?px:px*1.6;
   g.globalAlpha=a;g.fillStyle=i%3?'#ffa649':'#fff0ad';
   g.fillRect(Math.floor(xx),Math.floor(yy),size,size);
   if(i%3===0&&a>.57){
    g.globalAlpha=a*.65;g.fillRect(xx-2*px,yy,5*px,px*.65);g.fillRect(xx,yy-3*px,px*.65,7*px)
   }
  }
  g.globalAlpha=1;g.globalCompositeOperation='source-over'
 }
 function paint(){
  if(!live)return false;
  const film=G.name==='prologue',s=G.scene;
  if(!film&&!G.menu?.titleScreen){show('');return false}
  show(film?'film':'title');
  const [len,id]=film?story[s.i]:[1,'limiar'];
  const w=innerWidth,h=innerHeight,key=id+'-'+w+'-'+h;
  const dirty=key!==last||(!valid&&art[plates[id]||id]?.naturalWidth);
  if(dirty){compose(id,w,h);last=key}
  if(dirty||!RM&&G.t%2===0)lights(RM?50:G.t,id);
  if(film){
   const f=s.frame,prev=story[s.i-1]?.[1],after=story[s.i+1]?.[1];
   const fade=Math.min(id===prev?1:f/15,id===after?1:(len-f)/18,1);
   // A luz do livro apaga antes de voltarmos ao olhar do dragão.
   const memory=s.i===10?clamp((f-88)/121,0,.93):0;
   $('film-veil').style.opacity=Math.max(1-fade,memory);
   $('film-words').style.opacity=clamp(Math.min((f-6)/12,(len-f)/12),0,1);
   $('film-progress').style.transform='scaleX('+((s.i+f/len)/story.length)+')'
  }
  return true
 }
 return {title,begin,tick,paint,hide:()=>show('')}
})();
