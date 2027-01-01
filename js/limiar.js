/* O menu e o conto compartilham o relógio, os controles e os recursos
   visuais. As imagens seguintes são carregadas antes da troca de plano. */
const Limiar=(()=>{
 const live=typeof HTMLCanvasElement!=='undefined',art={},root=$('limiar');
 let active='',last='',box,manual=preference('manual',false);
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
  const im=art[k]=new Image(),src='cinema/'+(k==='chumon'?'':'contos/')+k+'.webp';
  im.decoding='async';
  im.onerror=()=>{im.onerror=null;im.src=src+'?recuperar=1'};
  im.src=src
 }
 if(live){
  load('ceu');load('corrida');
  $('skip-film').addEventListener('click',ev=>{ev.stopPropagation();A.init();finish(true)});
  root.addEventListener('click',()=>{if(G.name==='prologue'){A.init();next(G.scene)}})
 }
 function title(ck,focus){
  const items=[];
  if(ck)items.push({t:'Continuar',fn:()=>previewJourney(ck)});
  items.push({t:'Nova jornada',fn:()=>ck?openMenu({sheet:true,title:'NOVA JORNADA',sub:'O próximo ponto salvo substituirá seu progresso nesta versão.',items:[
   {t:'VOLTAR',fn:()=>go('title')},{t:'COMEÇAR',fn:()=>start()}],cancel:()=>go('title')}):start()});
  items.push({t:'Coleção',fn:()=>{
   if(ck?.prog)G.prog=Object.assign(newProg(),JSON.parse(JSON.stringify(ck.prog)));
   if(ck?.col)G.col=ck.col;
   gallery(()=>go('title'))
  }},{t:'Configurações',fn:()=>Pausa.settings()},{t:'Explorar Shibuya',fn:Cidade.start});
  openMenu({titleScreen:true,items,sel:Math.max(0,items.findIndex(item=>item.t===focus))});
  if(!live)return;
  $('mt').innerHTML=logo;
  $('mt').setAttribute('aria-label','O Despertar do Mensageiro do Fim');
  $('mhelp').innerHTML=TOUCH?'':'<kbd>↑</kbd><kbd>↓</kbd> Selecionar <kbd>Z</kbd> Confirmar';
  show('title');paint();
  load('lar')
 }
 const story=Contos.shots;
 function cut(s,i){
  s.i=i;s.frame=s.lag=0;
  const shot=story[i];
  if(live){
   // O plano que sai permanece sob a nova camada durante a transição.
   if(box&&active==='film')box.b.drawImage(box.g.canvas,0,0);
   for(const a of story.slice(i,i+6))load(a.atlas);
   $('film-name').textContent=shot.who;$('film-line').textContent=shot.line;
   $('film-words').classList.toggle('time',!shot.who);
   $('film-words').style.opacity=0;
   $('film-next').hidden=!manual
  }
  Contos.cue(shot)
 }
 function begin(s){
  Object.assign(s,{mapW:W,mapH:H,actors:[],ending:false});
  G.cut=true;G.fade=0;releaseControls();MUS.play('sad');
  show('film');cut(s,0);paint()
 }
 function finish(skip){
  if(G.name!=='prologue'||G.scene.ending)return;
  G.scene.ending=true;releaseControls();MUS.unhush(.35);
  if(live){
   // As páginas já lidas ficam no cache do navegador, sem manter seus bitmaps no jogo.
   for(const k of Object.keys(art))if(k!=='ceu'&&k!=='corrida')delete art[k];
   $('film-bg').width=$('film-fx').width=1;box=null
  }
  A.stop('wind');A.stop('fire');gotPage(0);show('');go('apt',{skipIntro:skip})
 }
 function next(s){
  if(s.i+1>=story.length)finish(false);
  else cut(s,s.i+1)
 }
 function tick(s){
  if(inp.p('skip')){finish(true);return}
  if(inp.p('atk')||inp.p('dash')){next(s);return}
  const shot=story[s.i];
  if(live&&!art[shot.atlas].complete&&s.lag++<195)return;
  Contos.beat(shot.i,++s.frame);
  if(s.frame>=shot.len&&(!manual||!shot.who))next(s)
 }
 function show(mode){
  if(!live||active===mode)return;
  active=mode;last='';root.hidden=!mode;root.className=mode;
  document.body.classList.toggle('na-abertura',!!mode);
  if(!mode)$('mt').removeAttribute('aria-label')
 }
 function resize(film,w,h){
  const vertical=w/h<1.04,view=film||!vertical?h:Math.min(w*1.19,h*.513);
  const scale=Math.min(devicePixelRatio,1390/w,1000/view);
  const bg=$('film-bg'),fg=$('film-fx');
  for(const c of [bg,fg]){
   c.width=Math.round(w*scale);c.height=Math.round(view*scale);
   c.style.height=view+'px'
  }
  const b=bg.getContext('2d'),g=fg.getContext('2d');
  g.imageSmoothingEnabled=film;fg.style.opacity=1;
  box={b,g,w:fg.width,h:fg.height,vertical,drawn:false,ready:false,frame:-1};
 }
 function menu(bx,t){
  const {g,b,w,h,vertical}=bx;
  if(!bx.drawn&&art.ceu?.naturalWidth){
   const a=h*.797,width=Math.max(a*2,w),height=width/2;
   b.drawImage(art.ceu,vertical?w*.70-width*.80:(w-width)*.69,a-height,width,height);
   bx.drawn=true
  }
  if(bx.ready&&bx.frame===t)return;
  bx.ready=!!art.corrida?.naturalWidth;bx.frame=t;
  g.clearRect(0,0,w,h);
  Travessia.draw(g,w,h,art,t,vertical)
 }
 function paint(){
  if(!live)return false;
  const film=G.name==='prologue',s=G.scene;
  if(!film&&!(G.name==='title'&&(G.menu?.titleScreen||G.menu?.sheet))){show('');return false}
  show(film?'film':'title');
  const w=innerWidth,h=innerHeight,key=active+w+'-'+h;
  if(last!==key){resize(film,w,h);last=key}
  if(!film){menu(box,RM?4:Math.floor(G.t/2)*2);return true}
  const shot=story[s.i],len=shot.len,f=s.frame;
  const wait=manual&&!!shot.who;
  if(box.frame!==s.i||!box.ready||((!RM||shot.i===26)&&box.time!==Math.floor(f/2))){
   box.frame=s.i;box.time=Math.floor(f/2);
   const im=art[shot.atlas];
   box.ready=!!im?.naturalWidth;
   if(box.ready)Fabula.draw(box,im,shot,f);
   else if(art.ceu?.naturalWidth){
    // Falhas na entrega de uma página não removem a legenda do conto.
    box.g.canvas.style.opacity=1;box.g.drawImage(art.ceu,0,0,box.w,box.h)
   }
  }
  const fadeOut=wait||s.i!==story.length-1?1:clamp((len-f)/35,0,1);
  const first=s.i===0&&!RM?clamp(f/20,0,1):1;
  const exposure=Math.min(first,fadeOut);
  $('film-veil').style.opacity=box.ready?1-exposure*exposure*(3-2*exposure):.64;
  $('film-words').style.opacity=clamp((f-7)/11,0,1)*(wait?1:clamp((len-f)/10,0,1))*fadeOut;
  $('film-progress').style.transform='scaleX('+((s.i+Math.min(f/len,1))/story.length)+')';
  return true
 }
 return {title,begin,tick,paint,hide:()=>show(''),get manual(){return manual},toggle(){manual=!manual;rememberOption('manual',manual)}}
})();
