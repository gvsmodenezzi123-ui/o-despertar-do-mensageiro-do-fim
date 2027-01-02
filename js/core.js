/* =====================================================================
   core.js — tela cheia adaptativa, entrada (teclado + toque no canvas),
   áudio Web Audio, agendador de cutscenes, partículas e iluminação
   ===================================================================== */
const $=id=>document.getElementById(id);
const cv=$('cv');let ctx=cv.getContext('2d');const MAINCTX=ctx;
const TOUCH=matchMedia('(pointer:coarse)').matches||matchMedia('(hover:none)').matches;
function preference(key,initial){
 try{const v=localStorage.getItem('chumon_'+key);return v===null||v===undefined?initial:v==='1'}
 catch{return initial}
}
function rememberOption(key,on){try{localStorage.setItem('chumon_'+key,on?'1':'0')}catch{}}
let RM=preference('reducao',matchMedia('(prefers-reduced-motion: reduce)').matches);
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>v<a?a:v>b?b:v,dist=(a,b,c,d)=>Math.hypot(a-c,b-d),pick=a=>a[(Math.random()*a.length)|0],lerp=(a,b,t)=>a+(b-a)*t;
function prng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

/* ---------- layout: canvas cobre a tela inteira ----------
   retrato no toque: jogo em cima + painel de console embaixo (no mesmo canvas)
   paisagem/desktop: jogo na tela toda, controles sobrepostos no toque */
let W=320,H=200,S=3,US=1,PANEL=null;const VIEW={x:0,y:0,w:320,h:200};const CTRL={stick:null,btns:[],small:[]};const SA={t:0,r:0,b:0,l:0};
/* tela cheia: o canvas cobre a janela inteira (inclusive as áreas do entalhe);
   controles e textos ficam dentro da área segura (SA, em px de CSS) */
function readSafe(){const p=$('sa');if(!p)return;const cs=getComputedStyle(p);SA.t=parseFloat(cs.paddingTop)||0;SA.r=parseFloat(cs.paddingRight)||0;SA.b=parseFloat(cs.paddingBottom)||0;SA.l=parseFloat(cs.paddingLeft)||0}
// O enquadramento base da cidade é de 15 × 10 tiles. O espaço extra revela mais cenário.
const CITY_FRAME=Object.freeze({cols:15,rows:10,tile:16});
function cityView(name){return name==='cidade'||name==='visita'}
// A escala é uniforme. Primeiro dimensionamos a área útil, depois limitamos
// a câmera ao cenário real. A faixa de comandos em pé também pertence ao canvas.
function layout(bounds=true){
 readSafe();
 const vw=Math.max(1,innerWidth),vh=Math.max(1,innerHeight);
 const close=G.closeView??cityView(G.name),panel=TOUCH&&vh>vw*1.05;
 const sc=bounds&&G.scene,fit=sc&&sc.mapW>0&&sc.mapH>0&&!['title','prologue','c2flash'].includes(G.name);
 const maxW=fit?sc.mapW:Infinity,maxH=fit?sc.mapH:Infinity;
 const oldW=VIEW.w,oldH=VIEW.h;
 const trail=G.name==='c2room'&&!['t3','covil'].includes(G.scene?.id);
 const belt=G.name==='belt'&&!panel;
 const baseW=belt?346:close?CITY_FRAME.cols*CITY_FRAME.tile:trail?332:480;
 const baseH=belt?212:close?CITY_FRAME.rows*CITY_FRAME.tile:trail?194:270;
 // Na exploração o direcional e o botão principal continuam ao alcance.
 // O painel maior de quatro comandos só é necessário durante as lutas.
 const quiet=G.name==='apt'||G.name==='epi'||close&&!sc?.combat;
 const deck=quiet?Math.min(vh*.34,Math.max(Math.min(164,vh*.30),vh*.249,vw*.39)):Math.min(vh*.40,Math.max(vh*.32,vw*.52));
 const ph=panel?Math.round(Math.min(vh*.40,deck+SA.b)):0;
 const available=vh-ph;
 const base=panel?vw/(close?baseW:208):Math.min(vw/baseW,available/baseH);
 S=Math.max(base,vw/maxW,available/maxH);
 W=Math.max(1,Math.round(vw/S));H=Math.max(1,Math.round(vh/S));
 const play=panel?Math.round(available/S):H;
 Object.assign(VIEW,{x:0,y:0,w:W,h:play});
 PANEL=!TOUCH?null:panel?{mode:'panel',x:0,y:play,w:W,h:H-play}:{mode:'overlay',x:0,y:0,w:W,h:H};
 if(cv.width!==W||cv.height!==H){
  releaseControls();cv.width=W;cv.height=H;ctx.imageSmoothingEnabled=false;
  if(fit)camSnap(sc,cam.x+oldW/2,cam.y+oldH/2)
 }
 US=S<2.6?2:1;
 Object.assign(cv.style,{left:'0px',top:'0px',width:vw+'px',height:vh+'px'});
 const ui=$('ui');ui.classList.toggle('tour',close);
 for(const el of [ui,$('caps')])Object.assign(el.style,{left:'0px',top:'0px',width:vw+'px',height:vh+'px'});
 ui.style.height=(vh*play/H)+'px';
 const rs=document.documentElement.style;
 rs.setProperty('--s',Math.min(4,S)+'px');rs.setProperty('--sbt',(panel?0:SA.b)+'px');
 rs.setProperty('--st',SA.t+'px');rs.setProperty('--sl',SA.l+'px');rs.setProperty('--sr',SA.r+'px');
 const sl=SA.l/S,sr=SA.r/S,sb=SA.b/S;
 CTRL.btns=[];CTRL.stick=null;
 let dl=0,dr=0;
 if(panel){
  const usable=H-play-sb,cy=Math.round(play+.57*usable);
  const r=Math.round(Math.min(usable*(quiet?.289:.275),W*.16)),d=Math.round(Math.min(usable*.246,W*.15)),br=Math.round(Math.max(quiet?22/S:0,d*.58));
  CTRL.stick={cx:Math.round(W*.24),cy,r};
  const bx=Math.round(W*.72),by=cy-3;
  CTRL.btns=[{a:'atk',x:bx+d,y:by,r:br},{a:'dash',x:bx,y:by+d,r:br},{a:'pulse',x:bx,y:by-d,r:br},{a:'guard',x:bx-d,y:by,r:br}]
 }else if(TOUCH){
  const unit=Math.min(H,W*.64),r=Math.round(unit*.155),m=Math.round(unit*.046);
  const d=Math.round(unit*.133),br=Math.round(d*.61),bx=W-m-d-br-sr,by=H-m-d-br-sb;
  CTRL.stick={cx:m+r+sl,cy:H-m-r-sb,r};
  CTRL.btns=[{a:'atk',x:bx+d,y:by,r:br},{a:'dash',x:bx,y:by+d,r:br},{a:'pulse',x:bx,y:by-d,r:br},{a:'guard',x:bx-d,y:by,r:br}];
  dl=(m+2*r+sl+3)*S;dr=(2*d+2*br+m+sr+3)*S
 }
 if(G.name==='apt')CTRL.btns=CTRL.btns.filter(b=>b.a==='atk');
 else if(close&&!sc?.combat)CTRL.btns=CTRL.btns.filter(b=>b.a!=='guard');
 ui.style.setProperty('--dl',dl+'px');ui.style.setProperty('--dr',dr+'px');
 if(typeof onLayout==='function')onLayout()
}

/* ---------- entrada ---------- */
const keymap={ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down',ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',KeyZ:'atk',KeyJ:'atk',Enter:'atk',Space:'atk',KeyX:'dash',KeyK:'dash',KeyC:'pulse',KeyL:'pulse',ShiftLeft:'guard',ShiftRight:'guard',Escape:'skip',KeyM:'mute'};
const held={},pressed={},pending=new Map();
const bufferedActions=['atk','dash','pulse'];
function captureActions(){
 if(G.cut||G.menu||G.paused||dlg.on||INV.on||!G.scene?.combat||G.scene.mal||P?.dead){pending.clear();return}
 for(const a of bufferedActions){
  if(pressed[a])pending.set(a,G.t+7);
  if(pending.get(a)<=G.t)pending.delete(a)
 }
}
function takeBuffered(a,ready){
 if(ready&&pending.delete(a))pressed[a]=true
}
function loseFocus(){
 releaseControls();
 if(!G.paused&&!G.menu&&(G.scene?.combat||G.scene?.escape2B)&&!G.cut&&!dlg.on&&!P?.dead)pause()
}
addEventListener('blur',loseFocus);
document.addEventListener('visibilitychange',()=>{if(document.hidden)loseFocus()});
addEventListener('pagehide',loseFocus);
const inp={h:a=>!!held[a],p:a=>!!pressed[a],eat:a=>{pending.delete(a);pressed[a]=false},clear(){for(const k in pressed)pressed[k]=false}};
function press(a){if(!held[a])pressed[a]=true;held[a]=true;A.init()}
function release(a){held[a]=false}
// Ler uma fala só exige uma borda. Soltar por temporizador aqui poderia
// perder um segundo toque ou soltar um golpe mantido após o diálogo.
function advanceText(){if(dlg.on&&!dlg.ch){A.init();pressed.atk=true}}
function tapKey(a){press(a);setTimeout(()=>release(a),60)}
addEventListener('keydown',e=>{const a=keymap[e.code];if(!a)return;if(e.target?.tagName==='BUTTON'&&a==='atk'&&(e.code==='Enter'||e.code==='Space'))return;e.preventDefault();if(!e.repeat)press(a)});
addEventListener('keyup',e=>{const a=keymap[e.code];if(a)release(a)});
const stickV={x:0,y:0,dx:0,dy:0,on:false};const ptrs=new Map();
const toInt=e=>[e.clientX*W/innerWidth,e.clientY*H/innerHeight];
function stickMove(x,y){const st=CTRL.stick;let dx=x-st.cx-stickV.dx,dy=y-st.cy-stickV.dy;const l=Math.hypot(dx,dy),m=st.r;if(l>m){dx*=m/l;dy*=m/l}stickV.x=dx/m;stickV.y=dy/m;stickV.on=true;const t=.34;for(const[a,on]of[['left',stickV.x<-t],['right',stickV.x>t],['up',stickV.y<-t],['down',stickV.y>t]])on?press(a):release(a)}
function stickEnd(){stickV.on=false;stickV.x=stickV.y=stickV.dx=stickV.dy=0;['left','right','up','down'].forEach(release)}
cv.addEventListener('pointerdown',e=>{e.preventDefault();A.init();const[x,y]=toInt(e);
 if(dlg.on){advanceText();return}
 if(CTRL.stick&&!hideOverlay()&&!CINE&&!inBedroomIntro()){
  // As margens generosas dos alvos podem se tocar. Escolha o centro mais próximo.
  let target=null,d=Infinity;
  for(const b of CTRL.btns){
   if(!controlActive(b.a))continue;
   const delta=dist(x,y,b.x,b.y);
   if(delta<b.r+6&&delta<d){target=b;d=delta}
  }
  if(target){
   target.downUntil=G.t+5;
   ptrs.set(e.pointerId,{k:'b',a:target.a});press(target.a);
   try{cv.setPointerCapture(e.pointerId)}catch{}return
  }
  const deck=PANEL.mode==='panel',zone=deck?y>PANEL.y&&x<W*.5:x<W*.45&&y>H*.34;
  if(zone&&!stickV.on&&stickActive()){
   const st=CTRL.stick;
   // Na borda do disco, a direção é imediata. Fora dele, o primeiro
   // contato vira a origem do arrasto, sem desviar o personagem.
   if(dist(x,y,st.cx,st.cy)>st.r*1.1){stickV.dx=x-st.cx;stickV.dy=y-st.cy}
   ptrs.set(e.pointerId,{k:'s'});try{cv.setPointerCapture(e.pointerId)}catch{}
   stickMove(x,y);return
  }
 }
 if(G.tapAdvance)tapKey('atk')},{passive:false});
cv.addEventListener('pointermove',e=>{const p=ptrs.get(e.pointerId);if(p&&p.k==='s'){const[x,y]=toInt(e);stickMove(x,y)}});
const ptrUp=e=>{const p=ptrs.get(e.pointerId);if(!p)return;ptrs.delete(e.pointerId);if(p.k==='s')stickEnd();else if(![...ptrs.values()].some(q=>q.a===p.a))release(p.a)};
cv.addEventListener('pointerup',ptrUp);cv.addEventListener('pointercancel',ptrUp);cv.addEventListener('lostpointercapture',ptrUp);
cv.addEventListener('contextmenu',e=>e.preventDefault());


/* ---------- áudio ---------- */
const A={ac:null,m:null,on:preference('som',true),loops:{},nb:null,
 init(){if(this.ac)return;try{this.ac=new(window.AudioContext||window.webkitAudioContext)();this.m=this.ac.createGain();this.m.gain.value=this.on?.32:0;this.m.connect(this.ac.destination);this.fx=this.ac.createGain();this.fx.gain.value=1;this.fx.connect(this.m);this.amb=this.ac.createGain();this.amb.gain.value=.85;this.amb.connect(this.m);const n=this.ac.createBuffer(1,this.ac.sampleRate*2,this.ac.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;this.nb=n;setTimeout(()=>{if(typeof MUS!=='undefined')MUS.resume()},0)}catch(e){this.ac=null}},
 tone(f,d,type='square',v=.2,slide=0,delay=0){const ac=this.ac;if(!ac)return;try{const t=ac.currentTime+delay,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(20,f+slide),t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(this.fx||this.m);o.start(t);o.stop(t+d+.05)}catch(e){}},
 noise(d,v=.3,f=1200,delay=0){const ac=this.ac;if(!ac)return;try{const t=ac.currentTime+delay,s=ac.createBufferSource(),bq=ac.createBiquadFilter(),g=ac.createGain();s.buffer=this.nb;bq.type='lowpass';bq.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(bq);bq.connect(g);g.connect(this.fx||this.m);s.start(t,Math.random());s.stop(t+d+.05)}catch(e){}},
 // Efeitos curtos de passagem. A fonte passa pelo mesmo barramento de efeitos e pelo volume geral.
 sweep(from,to,duration,cutoff=950,volume=.2){
  const ac=this.ac;if(!ac||!this.nb||!this.on||!ac.createStereoPanner)return this.on&&this.noise(duration,volume*.5,cutoff);
  const s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain(),pan=ac.createStereoPanner();
  const t=ac.currentTime,end=t+duration,mid=t+.42*duration;
  s.buffer=this.nb;s.loop=true;b.type='lowpass';
  b.frequency.setValueAtTime(cutoff*.3,t);b.frequency.exponentialRampToValueAtTime(cutoff,mid);b.frequency.exponentialRampToValueAtTime(cutoff*.18,end);
  pan.pan.setValueAtTime(clamp(from,-1,1),t);pan.pan.linearRampToValueAtTime(clamp(to,-1,1),end);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(volume,mid);g.gain.exponentialRampToValueAtTime(.0001,end);
  s.connect(b);b.connect(pan);pan.connect(g);g.connect(this.fx||this.m);s.start(t);s.stop(end+.02)
 },
 loop(name){const ac=this.ac;if(!ac||this.loops[name])return;try{const g=ac.createGain(),ns=[];g.gain.value=0;g.connect(this.amb||this.m);let v=.05;
  if(name==='drone'){for(const f of[55,55.6,82.4]){const o=ac.createOscillator();o.type='sawtooth';o.frequency.value=f;const bq=ac.createBiquadFilter();bq.type='lowpass';bq.frequency.value=260;o.connect(bq);bq.connect(g);o.start();ns.push(o)}v=.07}
  if(name==='tinnitus'){const o=ac.createOscillator();o.type='sine';o.frequency.value=4100;o.connect(g);o.start();ns.push(o);v=.035}
  if(name==='fire'||name==='wind'||name==='city'){const s=ac.createBufferSource();s.buffer=this.nb;s.loop=true;const bq=ac.createBiquadFilter();bq.type='lowpass';bq.frequency.value=name==='fire'?900:name==='city'?520:380;s.connect(bq);bq.connect(g);s.start();ns.push(s);v=name==='fire'?.12:name==='city'?.06:.08}
  if(name==='siren'){for(const[f,r]of[[720,.45],[860,.33]]){const o=ac.createOscillator(),l=ac.createOscillator(),lg=ac.createGain();o.type='sine';o.frequency.value=f;l.frequency.value=r;lg.gain.value=180;l.connect(lg);lg.connect(o.frequency);o.connect(g);o.start();l.start();ns.push(o,l)}v=.035}
  if(name==='core'){const o=ac.createOscillator();o.type='triangle';o.frequency.value=98;const l=ac.createOscillator(),lg=ac.createGain();l.frequency.value=1.2;lg.gain.value=30;l.connect(lg);lg.connect(o.frequency);o.connect(g);o.start();l.start();ns.push(o,l);v=.08}
  if(name==='pad'){for(const f of[146.8,220,277.2]){const o=ac.createOscillator();o.type='triangle';o.frequency.value=f;const l=ac.createOscillator(),lg=ac.createGain();l.frequency.value=.15+Math.random()*.1;lg.gain.value=2;l.connect(lg);lg.connect(o.frequency);o.connect(g);o.start();l.start();ns.push(o,l)}v=.03}
  g.gain.linearRampToValueAtTime(v,ac.currentTime+1.2);this.loops[name]={g,ns}}catch(e){}},
 stop(name){const l=this.loops[name];if(!l)return;delete this.loops[name];try{l.g.gain.cancelScheduledValues(this.ac.currentTime);l.g.gain.setValueAtTime(l.g.gain.value,this.ac.currentTime);l.g.gain.linearRampToValueAtTime(0,this.ac.currentTime+.6)}catch(e){}setTimeout(()=>l.ns.forEach(n=>{try{n.stop()}catch(e){}}),800)},
 stopAll(){for(const k in this.loops)this.stop(k)},
 mute(){this.init();this.on=!this.on;rememberOption('som',this.on);if(this.m)this.m.gain.value=this.on?.32:0}};
const sfx={
 blip:()=>A.tone(700,.04,'square',.05),step:()=>A.noise(.04,.05,500),
 swing:()=>A.noise(.07,.09,3500),hit:()=>{A.noise(.07,.28,2400);A.tone(230,.08,'square',.12,-120)},
 heavy:()=>{A.noise(.18,.4,1200);A.tone(120,.18,'square',.22,-70)},dash:()=>A.tone(260,.13,'sine',.14,520),
 hurt:()=>{A.tone(210,.2,'sawtooth',.18,-140);A.noise(.12,.22,900)},pulse:()=>{A.tone(170,.35,'sine',.28,650);A.noise(.22,.16,4200)},
 fizzle:()=>A.tone(110,.12,'square',.08,-40),perfect:()=>{A.tone(1200,.08,'triangle',.12);A.tone(1800,.12,'triangle',.1,0,.06)},
 roar:()=>{A.tone(110,1.5,'sawtooth',.3,-60);A.tone(165,1.3,'square',.12,-90);A.noise(1.4,.28,700)},
 boom:()=>{A.tone(70,.7,'sine',.55,-40);A.noise(.7,.45,520)},crack:()=>{A.noise(.3,.45,5200);A.tone(900,.25,'square',.1,-820)},
 fire:()=>A.noise(.7,.2,1600),rift:()=>{A.tone(60,1.6,'sawtooth',.16,220);A.noise(1.3,.12,2600)},
 bell:()=>[784,659,698,523].forEach((f,i)=>A.tone(f,.5,'triangle',.11,0,i*.45)),
 beat:n=>{A.tone(50+n*9,.2,'sine',.55,-20);A.noise(.05,.15,300)},heart:()=>{A.tone(60,.12,'sine',.4,-20);A.tone(55,.14,'sine',.35,-20,.18)},
 explode:()=>{A.tone(40,2.6,'sawtooth',.42,10);A.noise(2.6,.55,800);A.tone(640,1.3,'sine',.22,-580)},
 scream:()=>{A.tone(430,1,'sawtooth',.14,-210);A.noise(1,.14,2500)},sob:()=>A.tone(520,.35,'sine',.035,-140),
 honk:()=>{A.tone(392,.28,'square',.1);A.tone(494,.28,'square',.08)},glass:()=>{for(let i=0;i<6;i++)A.tone(1800+Math.random()*2400,.16,'triangle',.06,0,i*.03)},
 rubble:()=>{A.noise(.25,.3,900);A.tone(90,.2,'square',.1,-30)},snap:()=>{A.noise(.12,.6,6000);A.tone(160,.3,'square',.25,-120)},
 phone:()=>{A.tone(1320,.06,'sine',.08);A.tone(1760,.08,'sine',.07,0,.08)},door:()=>{A.noise(.2,.2,700);A.tone(140,.15,'square',.06,-40,.05)},
 menu:()=>A.tone(520,.05,'square',.06),ok:()=>{A.tone(660,.06,'square',.07);A.tone(990,.09,'square',.06,0,.06)}};

/* canal dedicado de efeitos de combate: impacto, perigo, pulso violeta, metrônomo */
sfx.thud=(h=1)=>{A.tone(90*h,.12,'sine',.22,-50);A.noise(.1,.16,500)};
sfx.clang=()=>{A.tone(1180,.09,'square',.06,-300);A.tone(760,.14,'triangle',.08,-200);A.noise(.06,.12,3000)};
sfx.warn=()=>{A.tone(520,.07,'square',.045,180);A.tone(700,.07,'square',.045,180,.09)};
sfx.violet=(k=1)=>{A.tone(55,.6,'sine',.28,-20);A.tone(220*k,.35,'sawtooth',.05,660*k);A.noise(.4,.1,1800);A.tone(1320*k,.25,'triangle',.04,-600,.05)};
sfx.metro=(acc)=>A.tone(acc?1046:784,.04,'square',.05);
sfx.judge=(ok)=>ok?(A.tone(880,.06,'triangle',.08),A.tone(1320,.08,'triangle',.07,0,.05)):A.tone(140,.12,'sawtooth',.06,-40);
sfx.static=()=>{A.noise(.5,.12,6000);A.tone(60,.4,'square',.05)};sfx.cat=()=>{A.tone(900,.25,'sawtooth',.05,-400)};sfx.heli=()=>{for(let i=0;i<6;i++)A.noise(.05,.06,300,i*.08)};

/* canal de SFX de combate: cano (metal), rebatida, aviso de perigo, pulso violeta.
   Golpes pesados e explosões abaixam a música (ducking) para o impacto respirar. */
sfx.pipe=()=>{A.noise(.06,.1,5200);A.tone(380,.07,'triangle',.05,-180)};
sfx.pipeHit=(h)=>{A.tone(h?70:110,.14,'sine',.34,-40);A.tone(h?620:900,.1,'square',.05,-500);A.tone(h?1480:1720,.18,'triangle',.05,-300,.01);A.noise(h?.14:.08,h?.34:.22,h?1600:2600)};
sfx.deflect=()=>{A.tone(1560,.08,'square',.06,600);A.tone(2340,.22,'triangle',.07,-900,.04);A.noise(.05,.2,7000)};
sfx.danger=()=>{A.tone(330,.22,'sawtooth',.05,330);A.tone(165,.3,'square',.04,0,.02)};
sfx.knock=()=>{A.noise(.08,.18,900);A.tone(150,.1,'sine',.18,-60)};
sfx.riskTick=(k)=>A.tone(60+k*40,.09,'sine',.18+k*.1,-20);
{const DU={heavy:[.45,300],boom:[.3,600],explode:[.15,1100],roar:[.35,900],snap:[.4,400],crack:[.5,350],rubble:[.65,250],violet:[.5,380],pipeHit:[.6,180],deflect:[.55,200],scream:[.3,800]};
 for(const k in DU){const f=sfx[k];sfx[k]=(...a)=>{if(typeof MUS!=='undefined')MUS.duck(DU[k][0],DU[k][1]);return f(...a)}}}
/* ---------- estado, agendador, câmera ---------- */
const G={slow:0,col:{pages:[],mem:[]},scene:null,name:'',t:0,hitstop:0,cut:false,fade:0,flash:null,sh:{m:0,t:0,T:1,dx:0,dy:0},stats:null,ck:null,menu:null,tapAdvance:false};
const cam={x:0,y:0};
let waiters=[];
const wait=(f,tick)=>new Promise(r=>waiters.push({t:f,r,tick}));
const until=c=>new Promise(r=>waiters.push({c,r}));
const fadeTo=(v,f)=>{const s=G.fade;let i=0;return wait(f,()=>{i++;G.fade=s+(v-s)*Math.min(1,i/f)})};
function shake(m,t,dx=0,dy=0){if(RM)m*=.3;const s=G.sh;if(s.t<=0||m>=s.m*(s.t/s.T)){s.m=m;s.t=t;s.T=t;s.dx=dx;s.dy=dy}}
function flash(c,a=1){G.flash={c,a:RM?a*.4:a}}
/* a câmera pode passar da borda do mapa para manter o personagem no centro (nunca sob o HUD) */
// A interpolação também respeita a borda ao girar o aparelho.
function cameraAxis(pos,target,size,view,k){
 const end=size-view;
 if(end<=0)return Math.round(end/2);
 return clamp(lerp(pos,clamp(target-view/2,0,end),k),0,end);
}
function camFollow(sc,x,y,k=.12){
 cam.x=cameraAxis(cam.x,x,sc.mapW,VIEW.w,k);
 cam.y=cameraAxis(cam.y,y,sc.mapH,VIEW.h,k);
}
function camSnap(sc,x,y){camFollow(sc,x,y,1)}
/* o que fica fora do cenário construído é preto puro (nada esticado) */
function blackOut(sc){if(!sc||!(sc.mapW>0)||!(sc.mapH>0))return;const x0=cam.x-4,y0=cam.y-4,w=VIEW.w+8,h=VIEW.h+8;worldBegin();const of=sc.outFill;ctx.fillStyle=of?(typeof of==='string'?of:(of.__pat||(of.__pat=ctx.createPattern(of,'repeat')))):'#000';const R=(x,y,w,h)=>{ctx.fillRect(x,y,w,h);if(sc.outDark>0){const f=ctx.fillStyle;ctx.fillStyle=sc.outDark>1?sc.outDarkC:'rgba(6,4,20,'+sc.outDark+')';ctx.fillRect(x,y,w,h);ctx.fillStyle=f}};if(x0<0)R(x0,y0,-x0,h);if(x0+w>sc.mapW)R(sc.mapW,y0,x0+w-sc.mapW,h);const xa=Math.max(0,x0),xb=Math.min(x0+w,sc.mapW);if(y0<0&&xb>xa)R(xa,y0,xb-xa,-y0);if(y0+h>sc.mapH&&xb>xa)R(xa,sc.mapH,xb-xa,y0+h-sc.mapH)}
function shakeAxis(pos,offset,size,view){
 if(size>=view&&pos>=0&&pos<=size-view)return clamp(pos-offset,0,size-view);
 return pos-offset;
}
function worldBegin(){const s=G.sh;let ox=0,oy=0;if(s.t>0){const k=s.t/s.T;ox=(rnd(-1,1)*.6+s.dx*Math.cos(G.t*2.3))*s.m*k;oy=(rnd(-1,1)*.6+s.dy*Math.cos(G.t*2.3))*s.m*k}ctx.setTransform(1,0,0,1,Math.round(VIEW.x-shakeAxis(cam.x,ox,G.scene?.mapW,VIEW.w)),Math.round(VIEW.y-shakeAxis(cam.y,oy,G.scene?.mapH,VIEW.h)))}
const screenBegin=()=>ctx.setTransform(1,0,0,1,0,0);
const viewBegin=()=>ctx.setTransform(1,0,0,1,VIEW.x,VIEW.y);


/* ---------- câmera de cena: zoom, vinheta e luz ancorados no mundo ----------
   Substitui os closes recortados: a própria cena é ampliada em torno de um ponto
   do mapa. Zoom inteiro (2x/3x) mantém o pixel limpo; a transição é curta. */
const ZM={z:1,tz:1,x:0,y:0,tx:0,ty:0,vig:0,tvig:0,vc:'0,0,0',lit:null};const ZC=document.createElement('canvas');let zcx=ZC.getContext('2d');
function zoomTo(z,x,y,f=18,vig=.55,vc){ZM.tz=z;ZM.tx=x;ZM.ty=y;if(ZM.z<=1.001){ZM.x=x;ZM.y=y}ZM.tvig=vig;if(vc)ZM.vc=vc;ZM.k=1-Math.pow(.02,1/Math.max(1,f));return wait(f)}
function zoomFollow(o,z=2,vig=.55,vc){ZM.follow=o;ZM.tz=z;ZM.tvig=vig;if(vc)ZM.vc=vc;ZM.k=.12}
function zoomReset(f=16){ZM.tz=1;ZM.tvig=0;ZM.follow=null;ZM.k=1-Math.pow(.02,1/Math.max(1,f));return wait(f)}
function zoomStep(){const k=ZM.k||.12;if(ZM.follow){const o=typeof ZM.follow==='function'?ZM.follow():ZM.follow;ZM.tx=o.x;ZM.ty=o.y}ZM.z+=(ZM.tz-ZM.z)*k;if(Math.abs(ZM.tz-ZM.z)<.01)ZM.z=ZM.tz;ZM.x+=(ZM.tx-ZM.x)*Math.max(k,.1);ZM.y+=(ZM.ty-ZM.y)*Math.max(k,.1);ZM.vig+=(ZM.tvig-ZM.vig)*.1}
function applyZoom(){const z=ZM.z;ZM.on=0;let fx=VIEW.x+(ZM.x-cam.x),fy=VIEW.y+(ZM.y-cam.y);if(z>1.001){const vw=VIEW.w,vh=VIEW.h;if(ZC.width!==vw||ZC.height!==vh){ZC.width=vw;ZC.height=vh;zcx=ZC.getContext('2d')}zcx.imageSmoothingEnabled=false;
  screenBegin();zcx.clearRect(0,0,vw,vh);zcx.drawImage(cv,VIEW.x,VIEW.y,vw,vh,0,0,vw,vh);const sw=vw/z,sh=vh/z;let sx=clamp(fx-VIEW.x-sw/2,0,vw-sw),sy=clamp(fy-VIEW.y-sh/2,0,vh-sh);if(Math.abs(z-Math.round(z))<.01){sx=Math.round(sx);sy=Math.round(sy)}
  ctx.imageSmoothingEnabled=false;ctx.drawImage(ZC,sx,sy,sw,sh,VIEW.x,VIEW.y,vw,vh);ZM.cs=ZM.cs||[0,0,1];ZM.cs[0]=sx;ZM.cs[1]=sy;ZM.cs[2]=z;ZM.on=1;fx=VIEW.x+(fx-VIEW.x-sx)*z;fy=VIEW.y+(fy-VIEW.y-sy)*z}
 if(ZM.vig>.01){screenBegin();const r0=Math.min(VIEW.w,VIEW.h)*.22,r1=Math.hypot(VIEW.w,VIEW.h)*.62,g=ctx.createRadialGradient(fx,fy,r0,fx,fy,r1);g.addColorStop(0,`rgba(${ZM.vc},0)`);g.addColorStop(1,`rgba(${ZM.vc},${Math.min(.95,ZM.vig)})`);ctx.fillStyle=g;ctx.fillRect(VIEW.x,VIEW.y,VIEW.w,VIEW.h)}}

/* ---------- aviso de botão ancorado no mundo (substitui caixas de QTE no clímax) ---------- */
let WP=null;const wprompt=(act,o,label)=>{WP=act?{act,o,label:label||'',t:0}:null};
const KEYCAP={atk:'Z',dash:'X',pulse:'C',guard:'SH'};
function drawWP(){
 if(!WP)return;
 const o=typeof WP.o==='function'?WP.o():WP.o;if(!o)return;
 const act=WP.act,progress=WP.progress,hold=progress!=null;
 const x=Math.round(o.x),y=Math.round(o.y-55+(RM?0:Math.sin(G.t*.095)));
 const gold='#ffe49d';
 ctx.save();ctx.translate(x,y);
 ctx.fillStyle='#151027';ctx.beginPath();ctx.arc(0,0,8,0,6.29);ctx.fill();
 ctx.lineWidth=1.2;ctx.strokeStyle=hold&&progress?'#887456':gold;ctx.stroke();
 if(hold&&progress){
  ctx.strokeStyle='#9dffdc';ctx.lineWidth=2;
  ctx.beginPath();ctx.arc(0,0,8,-Math.PI/2,Math.PI*(progress*2-.5));ctx.stroke()
 }
 if(TOUCH){
  const kind=act==='atk'?(G.scene?.combat?'golpe':'acao'):act==='pulse'?'pulso':act==='guard'?'guarda':'esquiva';
  Comandos.symbol(kind)
 }else text(KEYCAP[act]||'?',0,-3,'#ffffff',1,'c');
 if(WP.label){
  const w=textW(WP.label)+6;
  ctx.fillStyle='#171026e6';ctx.fillRect(-Math.ceil(w/2),10,w,9);
  text(WP.label,0,12,gold,1,'c')
 }
 ctx.restore()
}
/* ---------- partículas e textos flutuantes ---------- */
/* ---------- partículas em pool: nenhum objeto novo por partícula; orçamento por estado (post.js define PCAP) ---------- */
class ObjectPool {
 constructor(){this.free=[];this.active=new Set();this.poolMisses=0}
 get length(){return this.free.length}
 get activeCount(){return this.active.size}
 pop(make){
  let obj=this.free.pop();
  if(!obj){this.poolMisses++;obj=make()}
  this.active.add(obj);return obj
 }
 push(obj){this.active.delete(obj);this.free.push(obj)}
 reset(){for(const obj of this.active)this.free.push(obj);this.active.clear()}
}
const pts=[],fx=[],PFREE=new ObjectPool(),FFREE=new ObjectPool();let PCAP=380;
function newPt(){return{x:0,y:0,vx:0,vy:0,l:0,L:1,c:'#fff',s:1,g:0,gy:null,b:0,add:0,img:null,flip:false}}
for(let i=0;i<640;i++)PFREE.push(newPt());for(let i=0;i<48;i++)FFREE.push({k:'n',s:'',x:0,y:0,t:0,c:'#fff',sc:1,big:false});
function spawnPt(x,y,vx,vy,l,L,c,s,g,add){if(pts.length>=PCAP){PFREE.poolMisses++;return null}const q=PFREE.pop(newPt);q.x=x;q.y=y;q.vx=vx;q.vy=vy;q.l=l;q.L=L;q.c=c;q.s=s;q.g=g;q.add=add;q.gy=null;q.b=0;q.img=null;q.flip=false;pts.push(q);return q}
function part(o){const q=spawnPt(o.x,o.y,o.vx||0,o.vy||0,o.l,o.L||o.l,o.c,o.s||1,o.g||0,o.add||0);if(q){if(o.gy!=null){q.gy=o.gy;q.b=o.b||.35}if(o.img){q.img=o.img;q.flip=!!o.flip}}}
function clearFx(){while(pts.length)PFREE.push(pts.pop());while(fx.length)FFREE.push(fx.pop())}
function burst(x,y,n,cols,sp=1.5,life=24,s=2,g=0){for(let i=0;i<n;i++){const a=rnd(0,6.28),v=rnd(.2,1)*sp;if(!spawnPt(x,y,Math.cos(a)*v,Math.sin(a)*v,rnd(life*.5,life),life,cols[(Math.random()*cols.length)|0],s,g,0))return}}
/* detritos com peso: sobem, caem com gravidade, quicam no chão e param */
const CHK=['#8a8680','#6a6660','#b0aca4','#4a4640'],CHS=[1,2,2,3],EMBC=['#fff2a8','#ffd23a','#ff9f1a'],ASH=['#8d8a94','#6c6873','#b6b2bd'];
function chunks(x,y,n,cols){cols=cols||CHK;for(let i=0;i<n;i++){const a=rnd(-2.9,-.25),v=rnd(1.2,3.4);const q=spawnPt(x+rnd(-4,4),y-2,Math.cos(a)*v,Math.sin(a)*v,rnd(50,80),80,cols[(Math.random()*cols.length)|0],CHS[(Math.random()*4)|0],.22,0);if(!q)return;q.gy=y+rnd(-3,5);q.b=.35}}
function ember(x,y,c){spawnPt(x+rnd(-3,3),y,rnd(-.3,.3),rnd(-1.2,-.35),rnd(18,36),36,c||EMBC[(Math.random()*3)|0],Math.random()<.67?1:2,-.004,1)}
function ash(){spawnPt(cam.x+rnd(-10,VIEW.w+10),cam.y+VIEW.h+4,rnd(-.2,.25),rnd(-.5,-.15),260,260,ASH[(Math.random()*3)|0],1,0,0)}
function fxGet(k,s,x,y,c,sc){if(fx.length>=64){FFREE.poolMisses++;return null}const f=FFREE.pop(()=>({}));f.k=k;f.s=s;f.x=x;f.y=y;f.t=0;f.c=c;f.sc=sc;f.big=false;fx.push(f);return f}
function feedback(kind,s,x,y,c,scale){
 // Evita números sobrepostos e combina golpes simultâneos no mesmo alvo.
 const value=kind==='n'&&typeof s==='number';
 for(let i=fx.length-1;i>=0;i--){
  const other=fx[i];
  if(!other.s||other.t>=28||Math.abs(other.x-x)>(kind==='n'&&other.k==='n'?14:44))continue;
  if(Math.abs(other.y-y)>9*US)continue;
  if(other.k===kind&&other.c===c&&other.t<5){
   if(value&&other.amount!=null){
    other.amount+=s;other.s=String(Math.round(other.amount*10)/10);return other
   }
   if(!value&&other.s===s)return other
  }
  y=other.y-10*US
 }
 const text=value?String(Math.round(s*10)/10):String(s);
 const f=fxGet(kind,text,x,Math.max(cam.y+12,y),c,scale);
 if(f)f.amount=value?s:null;
 return f
}
const addNum=(s,x,y,c,sc=1)=>feedback('n',s,x,y,c,sc);
const addWord=(s,x,y,c)=>feedback('w',s,x,y,c,1);
/* remoção por troca com o último (O(1)) e devolução ao pool: sem splice, sem lixo */
function updFxPts(){for(let i=pts.length;i--;){const q=pts[i];q.x+=q.vx;q.y+=q.vy;q.vy+=q.g;q.vx*=.98;if(q.gy!==null&&q.y>q.gy&&q.vy>0){q.y=q.gy;q.vy*=-(q.b||.35);q.vx*=.6;if(Math.abs(q.vy)<.4){q.vy=0;q.g=0}}if(--q.l<=0){const last=pts.pop();if(last!==q)pts[i]=last;PFREE.push(q)}}
 for(let i=fx.length;i--;){const f=fx[i];f.t++;f.y-=f.k==='w'?.3:.45;if(f.t>(f.big?120:55)){fx.splice(i,1);FFREE.push(f)}}if(typeof POST!=="undefined")POST.tick()}
function drawPts(){const x0=cam.x-8,x1=cam.x+VIEW.w+8,y0=cam.y-8,y1=cam.y+VIEW.h+8;for(let i=0;i<pts.length;i++){const q=pts[i];if(q.x<x0||q.x>x1||q.y<y0||q.y>y1)continue;ctx.globalAlpha=clamp(q.l/q.L,0,1);if(q.img){ctx.globalAlpha*=.42;if(q.flip){ctx.save();ctx.translate(Math.round(q.x),0);ctx.scale(-1,1);ctx.drawImage(q.img,-16,Math.round(q.y)-FY);ctx.restore()}else ctx.drawImage(q.img,Math.round(q.x)-16,Math.round(q.y)-FY)}else{if(q.add)ctx.globalCompositeOperation='lighter';ctx.fillStyle=q.c;ctx.fillRect(Math.round(q.x),Math.round(q.y),q.s,q.s);ctx.globalCompositeOperation='source-over'}}ctx.globalAlpha=1;
 for(const f of fx){if(f.t<3&&!f.big)continue;const a=f.t>40&&!f.big?1-(f.t-40)/15:1;ctx.globalAlpha=clamp(a,0,1);text(f.s,f.x,f.y,f.c,(f.sc||1)*US,'c');ctx.globalAlpha=1}if(G.name!=='epi'||!G.scene.goodbye)drawWP()}

/* ---------- luz ---------- */
/* brilho radial pré-renderizado: um sprite por (cor, raio) em vez de um gradiente novo a cada chamada */
const GLC=new Map();let GLN=0;
function glowSpr(c,ri){let m=GLC.get(c);if(!m){m=[];GLC.set(c,m)}let s=m[ri];if(!s){if(GLN>420){GLC.clear();GLN=0;m=[];GLC.set(c,m)}const d=ri*2,cc=document.createElement('canvas');cc.width=cc.height=d;const g=cc.getContext('2d'),gr=g.createRadialGradient(ri,ri,0,ri,ri,ri);gr.addColorStop(0,c);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,d,d);s=m[ri]=cc;GLN++}return s}
function glow(x,y,r,c,a=1){if(r<=0||a<=0)return;const ri=r<=32?Math.max(1,Math.round(r)):Math.min(96,Math.round(r/8)*8);ctx.globalAlpha=a>1?1:a;ctx.drawImage(glowSpr(c,ri),x-r,y-r,r*2,r*2);ctx.globalAlpha=1}
/* furo de luz (destination-out) pré-renderizado por (raio, intensidade) */
const LHC=new Map();function holeSpr(r,a){const ai=Math.round(a*20),ri=r<=48?Math.round(r):Math.min(112,Math.round(r/8)*8),k=ai*4096+ri;let s=LHC.get(k);if(!s){const A=ai/20,d=Math.max(2,ri*2),cc=document.createElement('canvas');cc.width=cc.height=d;const g=cc.getContext('2d'),gr=g.createRadialGradient(ri,ri,0,ri,ri,ri);gr.addColorStop(0,'rgba(0,0,0,'+A+')');gr.addColorStop(.55,'rgba(0,0,0,'+(A*.55)+')');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,d,d);s=cc;if(LHC.size>=144)LHC.delete(LHC.keys().next().value);LHC.set(k,s)}return s}
const LC=document.createElement('canvas'),lx=LC.getContext('2d');
/* escurece a cena (amb) e abre buracos de luz; luzes coloridas somadas por cima.
   lights: {x,y,r,a(intensidade do buraco),c(cor aditiva),ca(alpha aditivo)} em coordenadas do mundo */
const LCS={};function lighting(amb,lights){const key=VIEW.w+'x'+VIEW.h;let E=LCS[key];if(!E){const c=document.createElement('canvas');c.width=VIEW.w;c.height=VIEW.h;if(Object.keys(LCS).length>=3)delete LCS[Object.keys(LCS)[0]];E=LCS[key]={c,x:c.getContext('2d')};E.x.imageSmoothingEnabled=false}const LC=E.c,lx=E.x;
 lx.globalCompositeOperation='source-over';lx.clearRect(0,0,LC.width,LC.height);lx.fillStyle=amb;lx.fillRect(0,0,LC.width,LC.height);lx.globalCompositeOperation='destination-out';
 for(const L of lights){const x=Math.round(L.x)-Math.round(cam.x),y=Math.round(L.y)-Math.round(cam.y);if(x<-L.r||y<-L.r||x>VIEW.w+L.r||y>VIEW.h+L.r)continue;lx.drawImage(holeSpr(L.r,L.a==null?1:L.a),Math.round(x-L.r),Math.round(y-L.r),Math.round(L.r*2),Math.round(L.r*2))}
 viewBegin();ctx.drawImage(LC,0,0);worldBegin();ctx.globalCompositeOperation='lighter';for(const L of lights)if(L.c&&L.x+L.r>=cam.x&&L.x-L.r<=cam.x+VIEW.w&&L.y+L.r>=cam.y&&L.y-L.r<=cam.y+VIEW.h)glow(L.x,L.y,L.r*(L.cr||.7),L.c,L.ca==null?.22:L.ca);ctx.globalCompositeOperation='source-over'}
