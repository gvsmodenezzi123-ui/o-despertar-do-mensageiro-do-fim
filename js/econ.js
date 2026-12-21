/* =====================================================================
   econ.js — moedas (caem dos inimigos), efeitos temporários de itens
   e a loja das tavernas/bares de Belt. Tudo cabe na tela (sem rolagem).
   ===================================================================== */
Object.assign(ITEMS,{
 cerveja:{n:'Cerveja de Engrenagem',d:'Escura e amarga. Por 60 s a Tensão Vital enche sozinha (+30 na hora).',hp:0,buff:'ten',bt:3600,price:30},
 ensopado:{n:'Ensopado de Caldeira',d:'Carne, nabo e fumaça. Recupera 50 de HP.',hp:50,price:22},
 paob:{n:'Pão de Fuligem',d:'Casca preta, miolo quente. Recupera 20 de HP.',hp:20,price:8},
 licor:{n:'Licor de Ferrugem',d:'Queima a garganta. Por 45 s seus golpes causam +35% de dano.',hp:0,buff:'atk',bt:2700,price:38},
 tonico:{n:'Tônico de Vapor',d:'Gosto de metal. Por 45 s você recebe 40% menos dano.',hp:0,buff:'def',bt:2700,price:38}});
ITEMS.frag.price=45;ITEMS.curativo.price=18;
const ITEM_BASE=['onigiri','cha','curativo','pao','erva','frag'];
const SHOPS={tav:{name:'TABERNEIRO',who:'taberneiro',greet:'O que vai ser, forasteiro?',stock:['cerveja','ensopado','paob','licor','tonico','frag']},
 cais:{name:'QUIOSQUE DO CAIS',who:'quiosque',greet:'Rápido, que a maré não espera.',stock:['cerveja','paob','tonico','curativo']}};
function coins(){return(G.prog&&G.prog.coins)||0}
function addCoins(n){if(!G.prog)return;G.prog.coins=coins()+n;econHud(true)}

/* ---------- efeitos temporários ---------- */
G.buff={ten:0,atk:0,def:0};
const BUFFC={ten:'#ffc43a',atk:'#ff6a4a',def:'#8ad8ff'},BUFFN={ten:'TENSÃO',atk:'FORÇA',def:'DEFESA'};
{const _pwr=pwr;pwr=function(){return _pwr()*(G.buff.atk>0?1.35:1)}}
{const _hurt=hurt;hurt=function(d,...r){if(G.buff.def>0)d*=.6;return _hurt(d,...r)}}
useItem=function(k){const it=ITEMS[k],pr=G.prog;if(!pr.items[k])return false;
 if(it.buff){pr.items[k]--;G.buff[it.buff]=it.bt;if(it.buff==='ten')P.ten=Math.min(100,P.ten+30);sfx.ok();A.tone(520,.12,'square',.05,240);
  addWord(BUFFN[it.buff]+' +',P.x,P.y-50,BUFFC[it.buff]);burst(P.x,P.y-20,16,[BUFFC[it.buff],'#ffffff'],1.8,22,1);econHud(true);return true}
 if(P.hp>=P.hpMax&&!(it.ten&&P.ten<100)){toast('HP já está cheio.');return false}pr.items[k]--;P.hp=Math.min(P.hpMax,P.hp+it.hp);if(it.ten)P.ten=Math.min(100,P.ten+it.ten);sfx.ok();addWord('+'+it.hp+' HP',P.x,P.y-50,'#6aff8a');return true};

/* ---------- moedas no chão ---------- */
const CD=[];
function coinDrop(x,y,n){n=Math.max(1,Math.round(n));let k=Math.min(8,Math.ceil(n/3));for(let i=0;i<k;i++){const v=i<k-1?Math.floor(n/k):n-Math.floor(n/k)*(k-1),a=rnd(0,6.28),s=rnd(.6,1.6);CD.push({x,y:y-2,vx:Math.cos(a)*s,vy:Math.sin(a)*s*.6,z:6,vz:rnd(1.6,2.6),v,t:0})}}
function econFlush(){let s=0;for(const c of CD)s+=c.v;CD.length=0;if(s)addCoins(s)}
function econTick(sc){
 for(const b in G.buff)if(G.buff[b]>0){G.buff[b]--;if(G.buff[b]===0)econHud(true)}
 if(G.buff.ten>0&&P){P.ten=Math.min(100,P.ten+.28);if(G.t%5===0)part({x:P.x+rnd(-6,6),y:P.y-rnd(4,30),vx:0,vy:-.5,l:16,L:16,c:pick(['#ffc43a','#fff0b0']),s:1,g:0,add:1})}
 if(G.buff.atk>0&&P&&G.t%7===0)part({x:P.x+rnd(-7,7),y:P.y-rnd(4,26),vx:0,vy:-.4,l:14,L:14,c:'#ff6a4a',s:1,g:0,add:1});
 if(G.buff.def>0&&P&&G.t%7===0)part({x:P.x+rnd(-7,7),y:P.y-rnd(4,26),vx:0,vy:-.3,l:14,L:14,c:'#8ad8ff',s:1,g:0,add:1});
 for(const c of CD){c.t++;if(c.z>0||c.vz>0){c.z+=c.vz;c.vz-=.22;c.x+=c.vx;c.y+=c.vy;if(c.z<=0){c.z=0;c.vz=c.vz<-1?-c.vz*.4:0;c.vx*=.5;c.vy*=.5}}
  const d=dist(c.x,c.y,P.x,P.y);if(c.t>24&&(d<64||c.t>150)){const k=Math.min(4.5,1.2+c.t*.02);c.x+=(P.x-c.x)/d*k;c.y+=(P.y-c.y)/d*k}
  if(c.t>18&&d<9){c.got=1;addCoins(c.v);A.tone(1320+rnd(0,200),.05,'square',.04);A.tone(1760,.06,'square',.03,0,.04);part({x:c.x,y:c.y-c.z-3,vx:0,vy:-.6,l:12,L:12,c:'#fff0a0',s:1,g:0,add:1})}}
 for(let i=CD.length-1;i>=0;i--)if(CD[i].got)CD.splice(i,1);
 if(G.prog&&G.prog.c2boss&&!G.prog.c2bossCoin&&sc&&sc.q){G.prog.c2bossCoin=1;coinDrop(sc.q.x,sc.q.y,60)}
 if(G.t%15===0)econHud()}
function drawCoins(){for(const c of CD){const f=((c.t>>2)+((c.x|0)&3))&3,w=[5,3,1,3][f],x=Math.round(c.x),y=Math.round(c.y-c.z);
  ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(x-2,Math.round(c.y),5,1);
  ctx.fillStyle='#6a4a08';ctx.fillRect(x-(w>>1)-1,y-6,w+2,6);ctx.fillStyle='#f0c040';ctx.fillRect(x-(w>>1),y-6,w,5);ctx.fillStyle='#fff6b0';ctx.fillRect(x-(w>>1),y-6,Math.max(1,w>>1),2)}}
{const _dp=drawPts;drawPts=function(){drawCoins();_dp()}}
{const _up=updPlayer;updPlayer=function(sc){_up(sc);econTick(sc)}}
{const _go=go;go=function(n,a){econFlush();return _go(n,a)}}
/* abates → moedas */
{const _ke=killEnemy;killEnemy=function(sc,e,quiet){const was=e.dead;_ke(sc,e,quiet);if(!was&&!quiet)coinDrop(e.x,e.y,e.type==='maior'?7:e.type==='lasca'?4:2+(Math.random()<.4))}}
{const _ch=c2Hit;c2Hit=function(sc,e,n,h){const was=e.dead;_ch(sc,e,n,h);if(!was&&e.dead)coinDrop(e.x,e.y,Math.max(2,Math.round(C2E[e.k].xp/2.5)))}}
{const _np=newProg;newProg=function(){const p=_np();p.coins=0;return p}}

/* ---------- HUD: moedas e efeitos ---------- */
let HCO=null;
function econHud(force){if(!HCO){const bars=document.querySelector('#hud .bars');if(!bars)return;HCO=document.createElement('div');HCO.id='hcx';HCO.innerHTML='<span id="hco"><i></i><b>0</b></span><span id="hbf"></span>';bars.appendChild(HCO)}
 const b=HCO.querySelector('b'),v=coins();if(b.textContent!==String(v)){b.textContent=v;if(force){HCO.firstChild.classList.remove('pop');void HCO.offsetWidth;HCO.firstChild.classList.add('pop')}}
 let h='';for(const k in G.buff)if(G.buff[k]>0)h+=`<em style="--c:${BUFFC[k]}">${BUFFN[k]} ${Math.ceil(G.buff[k]/60)}s</em>`;const bf=$('hbf');if(bf.innerHTML!==h)bf.innerHTML=h}

/* ---------- loja ---------- */
const SHOP={on:false,sel:0,id:null};
function openShop(id){const S=SHOPS[id];if(!S||SHOP.on)return;SHOP.on=true;SHOP.id=id;SHOP.sel=0;G.paused=true;sfx.menu();
 let el=$('shop');if(!el){el=document.createElement('div');el.id='shop';el.innerHTML='<div class="sp"><header><canvas id="spf" width="36" height="36"></canvas><div><b id="snm2"></b><p id="sgr"></p></div><span id="scn"><i></i><b></b></span><button id="sclose" aria-label="Fechar">✕</button></header><div class="sb"><ul id="sls"></ul><section class="sd"><img id="sdi" alt=""><h3 id="sdn"></h3><p id="sdd"></p><div class="sbuy"><span id="sdp"></span><button id="sbuy">COMPRAR</button></div><small id="sown"></small></section></div></div>';$('ui').appendChild(el);
  $('sclose').onclick=()=>closeShop();$('sbuy').onclick=()=>buySel();el.addEventListener('pointerdown',e=>e.stopPropagation())}
 el.hidden=false;$('snm2').textContent=S.name;$('sgr').textContent='“'+S.greet+'”';
 try{const g=$('spf').getContext('2d');g.imageSmoothingEnabled=false;g.clearRect(0,0,36,36);g.drawImage(bustFrame(S.who,'n','',36),0,0)}catch(e){}
 renderShop()}
function closeShop(){if(!SHOP.on)return;SHOP.on=false;$('shop').hidden=true;G.paused=false;sfx.menu();econHud(true)}
function renderShop(){const S=SHOPS[SHOP.id],ul=$('sls');ul.innerHTML='';
 S.stock.forEach((k,i)=>{const it=ITEMS[k],li=document.createElement('li');li.className=(i===SHOP.sel?'on ':'')+(coins()<it.price?'no':'');li.innerHTML=`<img src="${ICO[k]||''}" alt=""><span>${it.n}</span><b>${it.price}</b>`;li.onclick=()=>{if(SHOP.sel===i)buySel();else{SHOP.sel=i;sfx.blip();renderShop()}};ul.appendChild(li)});
 const k=S.stock[SHOP.sel],it=ITEMS[k];$('sdi').src=ICO[k]||'';$('sdn').textContent=it.n;$('sdd').textContent=it.d;$('sdp').innerHTML='<i></i>'+it.price;$('sown').textContent='Na bolsa: '+(G.prog.items[k]||0);
 $('sbuy').disabled=coins()<it.price;$('scn').querySelector('b').textContent=coins();fitBox($('shop').querySelector('.sp'))}
function buySel(){const k=SHOPS[SHOP.id].stock[SHOP.sel],it=ITEMS[k];if(coins()<it.price){sfx.fizzle();toast('Moedas insuficientes.');return}
 G.prog.coins-=it.price;G.prog.items[k]=(G.prog.items[k]||0)+1;(G.prog.got||(G.prog.got={}))[k]=1;A.tone(1180,.05,'square',.05);A.tone(1560,.08,'square',.05,0,.05);toast('Comprou: '+it.n);renderShop()}
addEventListener('keydown',e=>{if(!SHOP.on)return;const k=e.key.toLowerCase();e.preventDefault();e.stopImmediatePropagation();const n=SHOPS[SHOP.id].stock.length;
 if(k==='arrowdown'||k==='s'){SHOP.sel=(SHOP.sel+1)%n;sfx.blip();renderShop()}else if(k==='arrowup'||k==='w'){SHOP.sel=(SHOP.sel+n-1)%n;sfx.blip();renderShop()}
 else if(k==='z'||k==='enter'||k===' ')buySel();else if(k==='x'||k==='escape'||k==='i')closeShop()},true);

/* ícones dos itens novos e da moeda */
{const _bi=buildIcons;buildIcons=function(){_bi();
 mkIco('coin',9,9,(pb,M)=>{const m=M();m.ell(4.5,4.5,4,4);paint(pb,m,RMP('#fff6b0','#f0c040','#b8841a','#6a4a08'));const c=M();c.rect(4,2,1,5);fill(pb,c,PK('#8a5a10'))});
 mkIco('cerveja',12,14,(pb,M)=>{const m=M();m.rect(1,3,8,10);paint(pb,m,RMP('#ffe08a','#d89a2a','#9a5a10','#4a2a06'));const f=M();f.rect(1,1,8,3);fill(pb,f,PK('#fffbe8'));const h=M();h.rect(9,5,2,6);paint(pb,h,RMP('#e8e0d0','#b8b0a0','#7a7264','#3a3428'))});
 mkIco('ensopado',14,11,(pb,M)=>{const m=M();m.ell(7,6,6.4,4.4);paint(pb,m,RMP('#8a8a94','#5a5a64','#3a3a44','#1a1a20'));const s=M();s.ell(7,4.4,5,2);paint(pb,s,RMP('#e8a060','#b86a2a','#7a4018','#3a1e08'));pb.set(5,4,PK('#e8e0a0'));pb.set(9,4,PK('#6aa04a'))});
 mkIco('paob',13,10,(pb,M)=>{const m=M();m.ell(6.5,5.5,6,4);paint(pb,m,RMP('#6a5a4a','#3a2e24','#241a14','#100a06'));for(let i=3;i<11;i+=3)pb.set(i,4,PK('#8a7258'))});
 mkIco('licor',9,14,(pb,M)=>{const m=M();m.rect(1,5,7,8);m.rect(3,1,3,5);paint(pb,m,RMP('#ff9a7a','#c8402a','#8a1a10','#3a0804'));const l=M();l.rect(2,8,5,3);fill(pb,l,PK('#e8dcc0'))});
 mkIco('tonico',10,14,(pb,M)=>{const m=M();m.ell(5,9,4,4.4);m.rect(4,1,2,5);paint(pb,m,RMP('#d8f6ff','#6ac8f0','#2a7aa8','#0e3a5a'));pb.set(4,8,PK('#ffffff'))});
 document.documentElement.style.setProperty('--ico-coin',`url(${ICO.coin})`)}}
