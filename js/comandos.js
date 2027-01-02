// Desenho e toque usam os mesmos centros em CTRL. A camada nítida acima
// do jogo não recebe ponteiros, inclusive durante a troca de orientação.
const Comandos=(()=>{
 const live=typeof HTMLCanvasElement!=='undefined',icons={
  acao:['AÇÃO','#ffe2a4','M32 8L37 24 53 31 37 37 32 54 27 37 11 31 27 24Z M32 21L29 28 23 31 29 33 32 41 35 33 41 31 35 28Z M46 11L48 16 53 18 48 20 46 25 44 20 39 18 44 16Z'],
  golpe:['GOLPE','#ffd09c','M14 31L18 22 21 22 21 35 26 35 26 19 31 18 31 34 36 34 36 17 41 18 41 33 45 32 45 21 50 24 51 38 43 49 25 49 13 39 11 32Z M20 37L27 43 40 43 43 38Z'],
  mapa:['MAPA','#98f7e4','M10 19L24 13 40 19 54 13V45L40 51 24 45 10 51Z M14 22V45L22 41V18Z M26 18V41L38 46V23Z M42 23V46L50 42V19Z M28 27L32 23 36 27 32 35Z'],
  correr:['CORRER','#a0eaff','M30 13L38 12 42 18 38 23 31 22 28 17Z M13 24L26 20 38 26 44 31 51 23 55 26 46 38 36 34 31 39 39 43 35 55 29 54 31 47 19 42 29 29 25 27 16 30Z M9 45L18 38 18 44 25 47 12 51Z'],
  esquiva:['ESQUIVA','#9bdcff','M13 17L23 17 38 32 23 47 13 47 28 32Z M31 17L41 17 56 32 41 47 31 47 46 32Z M9 29H20L23 32 20 35H9Z'],
  guarda:['GUARDA','#ade6ff','M32 10L51 17 49 35 43 44 32 53 21 44 15 35 13 17Z M32 16L19 21 21 34 26 41 32 46 38 41 43 34 45 21Z M32 19L41 23 39 33 32 41Z'],
  pulso:['PULSO','#cdb2ff','M32 9L39 24 55 32 39 39 32 55 25 39 9 32 25 24Z M32 22L28 29 22 32 29 36 32 42 36 35 42 32 35 28Z M12 26A21 21 0 0 1 26 12L23 18 18 23Z M52 38A21 21 0 0 1 38 52L41 46 46 41Z'],
  esfera:['ESFERA','#93ffff','M47 32A15 15 0 1 1 17 32A15 15 0 1 1 47 32 M23 34Q24 21 37 23Q28 25 23 34 M8 30Q10 11 31 8L24 13Q14 18 12 28Z M56 34Q54 53 33 56L40 51Q50 46 52 36Z'],
  gelo:['GELO','#b0f5ff','M29 10H35V24L46 17 50 23 37 32 50 40 46 46 35 39V54H29V39L17 46 13 40 26 32 13 23 17 17 29 24Z'],
  sair:['SAIR','#ffd39d','M13 32L30 15 35 20 26 28H51V36H26L35 44 30 49Z'],
  pegar:['PEGAR','#a1ffcb','M13 18L22 12 30 24 24 30Q27 37 34 40L40 34 52 42 46 51Q35 54 22 42T13 18Z'],
  porta:['SAIR','#ffdf93','M13 13L34 9V55L13 51Z M25 32L28 35 31 32 28 29Z M37 14H49V27H44V19H37Z M37 30H46V25L55 33 46 41V36H37Z'],
  ler:['AVANÇAR','#ffe7aa','M17 17L36 32 17 47Z M38 17L55 32 38 47Z']
 };
 const frame='<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="29" fill="none" stroke="currentColor" stroke-width=".9" stroke-dasharray="17 8" pathLength="100" transform="rotate(14 32 32)"/><circle class="tempo" cx="32" cy="32" r="29" pathLength="100" fill="none" stroke="currentColor" stroke-width="3" transform="rotate(-90 32 32)"/><path fill="currentColor" fill-rule="evenodd" class="glifo"/></svg>';
 const compass='<svg viewBox="0 0 104 104" fill="none" aria-hidden="true"><circle cx="52" cy="52" r="50" stroke="#f4d693" stroke-opacity=".75"/><circle cx="52" cy="52" r="45" stroke="#e2b774" stroke-width="2.5" stroke-dasharray=".6 3.4" pathLength="100"/><circle cx="52" cy="52" r="33" stroke="#ae9ad0" stroke-opacity=".65"/>'+
  [0,90,180,270].map(d=>'<path d="M52 4L59 15 52 12 45 15Z" transform="rotate('+d+' 52 52)" fill="#ffe7a8" stroke="#4a3144"/>').join('')+'</svg><div class="thumb"><svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#ffe6a3" d="M24 3L28 18 41 24 28 29 24 44 20 29 7 24 20 18Z"/><path fill="#764980" d="M24 15L28 24 24 33 20 24Z"/></svg></div>';
 let pad,knob,buttons=[],sx,sy,portrait,visible=false,prior='',changed=0;
 function layout(){
  if(!live)return;
  const container=$('caps');container.replaceChildren();buttons=[];visible=false;prior='';
  if(!PANEL){container.className='';container.hidden=true;return}
  portrait=PANEL.mode==='panel';sx=innerWidth/W;sy=innerHeight/H;
  container.className=portrait?'deck':'glass';
  container.style.setProperty('--p-top',PANEL.y*sy+'px');
  container.classList.toggle('short',portrait&&PANEL.h*sy-SA.b<213);
  container.setAttribute('aria-hidden','true');
  const node=(x,y,r,style,html)=>{
   const el=document.createElement('div'),size=Math.round(r*2*Math.min(sx,sy));
   el.className=style;el.style.cssText='left:'+x*sx+'px;top:'+y*sy+'px;width:'+size+'px;height:'+size+'px';
   el.innerHTML=html;container.appendChild(el);return el
  };
  const st=CTRL.stick;
  pad=node(st.cx,st.cy,st.r,'stick',compass);knob=pad.lastElementChild;
  for(const b of CTRL.btns){
   const el=node(b.x,b.y,b.r,'keycap',frame+'<b></b>');
   el.dataset.a=b.a;
   buttons.push({b,el,path:el.querySelector('.glifo'),ring:el.querySelector('.tempo'),caption:el.lastElementChild})
  }
 }
 function action(){
  const sc=G.scene;
  if(dlg.on)return 'ler';
  if(G.name==='apt'&&!G.cut&&sc.near){
   if(!sc.st.phone&&sc.near===sc.ints[0])return 'pegar';
   if(sc.st.phone&&sc.near===sc.ints[0])return 'mapa';
   if(sc.near.keep&&sc.st.uni)return 'porta'
  }
  return sc?.combat&&!sc.near?'golpe':'acao'
 }
 function kind(a){
  if(a==='atk')return action();
  if(a==='guard')return 'guarda';
  if(a==='dash')return Casos.measuring||G.scene?.drill||cityView(G.name)&&G.scene.shot?'sair':cityView(G.name)||BeltWorld.local()?'correr':'esquiva';
  if(cityView(G.name)||BeltWorld.local()||Planta.shortcut())return 'mapa';
  if(G.name==='yard'&&G.scene.phase===4)return 'esfera';
  return G.name==='a3kaiser'?'gelo':'pulso'
 }
 // O arco mostra a recarga real. Antes do primeiro lançamento mostra
 // a fração do custo que já está disponível, inclusive na fase da Esfera.
 function charge(id){
  if(voteActive())return 1;
  if(id==='acao'&&G.name==='epi'&&WP?.progress!=null)return WP.progress||1;
  if(id==='golpe'&&G.name==='yard'&&G.scene.haru?.down)return G.scene.haru.lift||1;
  const l=G.name==='a3kaiser'?G.scene.l:null;
  if(id==='esquiva')return l?1-l.cd/43:1-P.dashCd/(c1Gear()==='shoes'?18:24);
  if(id==='guarda'&&P.strain&&!l)return 1-P.strain/100;
  if(id==='golpe'&&P.chg&&!l)return P.chg/30;
  if(id==='gelo')return 1-(l?.zero||0)/346;
  if(id!=='esfera'&&id!=='pulso')return 1;
  const orb=id==='esfera',skill=!orb&&P.katana&&G.prog?.kUnlock?KSK[G.prog.kSel||0]:null;
  if(P.skillCd)return 1-P.skillCd/(orb?68:skill?skill.c===15?18:28:24);
  if(orb)return G.scene.sphere?0:P.ten/Esfera.cost;
  if(skill)return P.buffT>0?P.buffT/(skill.c*4):P.ten/skill.c;
  return G.name==='corridor'||G.scene?.crise||G.name==='yard'?P.ten/30:1
 }
 function opacity(el,x,y,r,held,player){
  let v=1;
  if(!portrait){
   const gap=player&&!player.hidden?dist(x,y,player.x-cam.x,player.y-16-cam.y)-r:100;
   v=lerp(held?.42:.19,held?1:G.t-changed<145?.9:.69,clamp((gap-3)/27,0,1))
  }
  const a=Math.round(v*20)/20;
  if(el._light!==a){el._light=a;el.style.opacity=a}
  if(el._down!==held){el._down=held;el.classList.toggle('down',held)}
 }
 function paint(){
  if(!live||!PANEL||!pad)return;
  const show=!hideOverlay()&&!inBedroomIntro()&&!CINE&&!dlg.ch;
  if(visible!==show||$('caps').hidden===show){$('caps').hidden=!show;visible=show}
  if(!show)return;
  const sc=G.scene,player=G.name==='a3kaiser'?sc.l:P,st=CTRL.stick;
  const mode=G.name+(sc.combat?'!':'')+(dlg.on?'d':'')+(G.closeView?'m':'');
  if(mode!==prior){prior=mode;changed=G.t}
  const fixed=!stickActive(),vote=voteActive(),hand=G.name==='epi'&&!!WP;
  $('caps').classList.toggle('beat',vote);
  $('caps').classList.toggle('reaching',hand);
  $('caps').classList.toggle('catching',!!sc.paper);
  if(pad.hidden!==!!fixed)pad.hidden=!!fixed;
  if(!fixed){
   const x=st.cx+stickV.dx,y=st.cy+stickV.dy;
   if(pad._x!==x||pad._y!==y){pad._x=x;pad._y=y;pad.style.left=x*sx+'px';pad.style.top=y*sy+'px'}
   const dx=Math.round(stickV.x*st.r*.58*sx),dy=Math.round(stickV.y*st.r*.58*sy);
   if(dx!==knob._x||dy!==knob._y){knob._x=dx;knob._y=dy;knob.style.transform='translate('+dx+'px,'+dy+'px)'}
   opacity(pad,x,y,st.r,stickV.on,player)
  }
  for(const q of buttons){
   const {b,el}=q,enabled=controlActive(b.a)&&(!dlg.on||b.a==='atk');
   if(el.hidden===enabled)el.hidden=!enabled;
   if(!enabled)continue;
   const id=kind(b.a),k=icons[id],held=inp.h(b.a)||b.downUntil>G.t;
   if(q.id!==id||id==='gelo'&&q.power!==!!sc.l?.power){
    q.power=!!sc.l?.power;
    q.id=id;el.dataset.role=id;el.style.setProperty('--ac',k[1]);q.path.setAttribute('d',k[2]);
    q.caption.textContent=id==='esfera'?'ESFERA · '+Esfera.cost:id==='gelo'&&!sc.l?.power?'ZERO':k[0]
   }
   const f=Math.round(100*clamp(charge(id),0,1))||0;
   if(q.p!==f){
    q.p=f;el.classList.toggle('charging',f<100);q.ring.style.strokeDasharray=f+' 100';
   }
   const charged=id==='golpe'&&P.chg>=30;
   if(q.charged!==charged){q.charged=charged;el.classList.toggle('charged',charged)}
   const ready=vote?sc.voto.win&&!sc.voto.pressed:sc.paper?sc.paper.ready:
    hand||id==='pegar'||id==='porta'||b.a==='atk'&&!!sc.near&&!dlg.on&&!G.cut||
    id==='esfera'&&!!sc.opening&&f>=100||id==='golpe'&&WP?.act==='atk';
   if(q.ready!==ready){q.ready=ready;el.classList.toggle('ready',ready)}
   opacity(el,b.x,b.y,b.r,held,player)
  }
 }
 function lesson(){
  if(!live)return;
  const moves=[
   ['golpe','Z','Segure e solte para girar.'],
   ['esquiva','X','Desvie na direção escolhida.'],
   ['guarda','Shift','Apare no impacto e revide.'],
   ['pulso','C','Metade do risco após o 3º golpe.']
  ];
  $('tutk').innerHTML=moves.map(([id,key,note])=>{
   const [name,c,path]=icons[id];
   const icon='<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="'+path+'"/></svg>';
   return '<div style="color:'+c+'">'+icon+'<p><b>'+name+'</b>'+(TOUCH?'':'<kbd>'+key+'</kbd>')+'<br>'+note+'</p></div>'
  }).join('');
  $('goFight').textContent=TOUCH?'Continuar':'Continuar  ·  Z'
 }
 // Mesmo desenho no cenário e sob o polegar. Um Path2D por símbolo.
 const paths=new Map();
 function symbol(id){
  const [,color,path]=icons[id];
  // Na grade de 11 pixels, preserve as quatro pontas e o centro vazado.
  if(id==='acao'){
   ctx.save();ctx.fillStyle=color;
   for(let i=-5;i<=5;i++){
    const r=[5,3,2,1,0,0][Math.abs(i)];
    ctx.fillRect(-r,i,r*2+1,1)
   }
   ctx.fillStyle='#302038';ctx.fillRect(-1,0,3,1);ctx.fillRect(0,-1,1,3);
   ctx.fillStyle=color;ctx.fillRect(4,-5,1,3);ctx.fillRect(3,-4,3,1);
   ctx.restore();return
  }
  if(!paths.has(id))paths.set(id,new Path2D(path));
  ctx.save();ctx.scale(.204,.204);ctx.translate(-32,-32);
  ctx.fillStyle=color;ctx.fill(paths.get(id),'evenodd');ctx.restore()
 }
 return {layout,paint,lesson,symbol}
})();
