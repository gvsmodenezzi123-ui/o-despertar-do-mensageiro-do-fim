/* =====================================================================
   main.js — legendas de diálogo (1 linha por vez), HUD, controles,
   menus (título, pausa, galeria, fim), laço principal e inicialização
   ===================================================================== */
function newStats(){return{start:performance.now(),hits:0,taken:0,dashes:0,perfect:0,pulses:0,rupt:0,maxTen:0,voto:0,deflect:0,rubble:0,barrier:0,deaths:0,brasas:0,saved:0,spins:0}}

/* ---------- legenda: uma linha por vez ---------- */
const dlg={on:false,res:null,chunks:[],ci:0,full:'',i:0,ch:null,who:null};
const NAMES={teacher:'PROF. MORI',hakkai:'HAKKAI',haru:'HARU',kuro:'KURO',lucios:'LÚCIOS',jinichi:'JINICHI',obaa:'VIZINHA',st1:'COLEGA',st2:'COLEGA',st3:'COLEGA',belt1:'CIDADÃO',belt2:'CIDADÃ',belt3:'ESTIVADOR',coletor:'COLETOR'};
const NCOL={hakkai:'#dfe8ff',haru:'#ffae5e',kuro:'#c4bdf0',lucios:'#8fc6ff',jinichi:'#ffe070',obaa:'#d8b8f0',st1:'#cfd6e4',st2:'#cfd6e4',st3:'#cfd6e4'};
const MCX=document.createElement('canvas').getContext('2d');
function portraitV(who){
 if(who==='jinichi'&&(G.name==='a3dune'||G.name==='a3epitafio'))return 'r';
 if(who==='hakkai')return(P&&(P.eyesV||P.passiva)?'v':'')+(P&&P.necro?'n':'')+(P&&P.dirty?'d':'');if(who==='haru'&&(G.name==='yard'||G.name==='epi'))return'd';return''}
const roleFaces={'ATENDENTE':'atendente','ZELADOR':'zelador','ENFERMEIRA':'enfermeira','BARISTA':'barista','BIBLIOTECÁRIA':'bibliotecaria','CLIENTE':'ped1'};
function speakerId(who){
 if(roleFaces[dlg.role])return roleFaces[dlg.role];
 let id=who;
 if(who==='hakkai'&&P?.id?.startsWith('hakkai'))id=P.id;
 if(who==='malik'&&G.scene?.m?.id==='malik_b')id='malik_b';
 if(who==='julios'&&(G.scene?.J?.big||G.scene?.J?.armCut))id='julios_b';
 return id
}

/* Uma frase por vez. No painel abaixo do cenário cabe uma linha a mais.
   Prefere pontuação e só separa por palavras se ainda faltar espaço. */
function chunkText(text,who){
 const tx=$('stx'),el=$('sub'),cs=getComputedStyle(tx);
 MCX.font=cs.fontStyle+' '+cs.fontSize+' '+cs.fontFamily;
 const width=tx.clientWidth||el.clientWidth||VIEW.w*S*.7;
 const lines=PANEL?.mode==='panel'&&G.cut&&!QTE?2.72:1.76;
 const fits=s=>MCX.measureText(s+' ▸').width<=Math.max(80,width-16)*lines,out=[];
 const parts=text.match(/[^.!?…]+(?:[.!?…]+["”»)]?|$)/g)||[text];let cur='';
 for(let p of parts){p=p.trim();if(!p)continue;const t=cur?cur+' '+p:p;if(cur&&fits(t)&&t.length<70){cur=t;continue}if(cur)out.push(cur);cur='';if(fits(p)){cur=p;continue}let c2='';for(const s of p.split(/(?<=[,;:])\s+/)){const t2=c2?c2+' '+s:s;if(!c2||fits(t2))c2=t2;else{out.push(c2);c2=s}}cur=c2}
 if(cur)out.push(cur);
 const pages=[];
 for(const phrase of out){
  let line='';
  for(const word of phrase.split(/\s+/)){
   if(line&&!fits(line+' '+word)){pages.push(line);line=''}
   line+=line?' '+word:word
  }
  if(line)pages.push(line)
 }
 return pages.length?pages:[text]}
function showChunk(){dlg.full=dlg.chunks[dlg.ci]||'';dlg.i=0;$('stx').textContent='';$('smore').hidden=true}
function whoOf(who){if(!who)return{id:null,name:''};const i=who.indexOf(':');return i<0?{id:who,name:NAMES[who]||who.toUpperCase()}:{id:who.slice(0,i),name:who.slice(i+1)}}
function say(who0,text,ex){const W=whoOf(who0),who=W.id;return new Promise(r=>{dlg.on=true;dlg.res=r;dlg.ch=null;dlg.shotAt=G.t;dlg.shotEx=ex;dlg.role=W.name;dlg.who=who;const sub=$('sub');sub.hidden=false;sub.classList.toggle('narr',!who);$('schoice').innerHTML='';$('schoice').hidden=true;
 const nm=$('snm');nm.textContent=W.name;nm.style.color=who?NCOL[who]||'#fff':'';

 if(who)FACES.show($('spc'),speakerId(who),ex,portraitV(who));
 syncSpeaker();dlg.chunks=chunkText(text,who);dlg.ci=0;showChunk()})}
const narr=t=>say(null,t);
function choose(opts,prompt){return new Promise(r=>{dlg.on=true;dlg.res=null;dlg.who=null;dlg.ch={opts,sel:0,r};const sub=$('sub');sub.hidden=false;sub.classList.add('narr');$('snm').textContent='';dlg.chunks=[prompt||'Escolha:'];dlg.ci=0;showChunk();
 const box=$('schoice');box.hidden=false;box.innerHTML='';opts.forEach((o,i)=>{const b=document.createElement('button');b.type='button';b.textContent=o;b.onfocus=()=>{if(dlg.ch){dlg.ch.sel=i;markChoice()}};b.addEventListener('pointerdown',e=>e.stopPropagation());b.addEventListener('click',e=>{e.stopPropagation();pickChoice(i)});box.appendChild(b)});markChoice()})}
function markSelection(group,index){
 const list=$(group),buttons=[...list.children];
 buttons.forEach((b,i)=>b.classList.toggle('on',i===index));
 if(buttons.includes(document.activeElement)&&document.activeElement!==buttons[index])
  buttons[index]?.focus({preventScroll:true})
}
function markChoice(){markSelection('schoice',dlg.ch.sel)}
function pickChoice(i){const c=dlg.ch;if(!c)return;dlg.ch=null;$('schoice').innerHTML='';$('schoice').hidden=true;dlg.on=false;$('sub').hidden=true;sfx.ok();c.r(i)}
function updDlg(){if(!dlg.on)return;
 const done=dlg.i>=dlg.full.length;
 if(!done){const prev=dlg.i|0;dlg.i=Math.min(dlg.full.length,dlg.i+1.4);$('stx').textContent=dlg.full.slice(0,dlg.i|0);if((dlg.i|0)!==prev&&prev%3===0&&dlg.full[prev]!==' ')A.tone(420+Math.random()*60,.02,'square',.022);if(dlg.i>=dlg.full.length&&!dlg.ch)$('smore').hidden=false}
 if(dlg.ch){if(inp.p('up')||inp.p('left')){dlg.ch.sel=(dlg.ch.sel+dlg.ch.opts.length-1)%dlg.ch.opts.length;markChoice();sfx.menu()}if(inp.p('down')||inp.p('right')){dlg.ch.sel=(dlg.ch.sel+1)%dlg.ch.opts.length;markChoice();sfx.menu()}if(inp.p('atk')){inp.eat('atk');pickChoice(dlg.ch.sel)}return}
 if(inp.p('atk')){inp.eat('atk');if(!done){dlg.i=dlg.full.length;$('stx').textContent=dlg.full;$('smore').hidden=false}else if(dlg.ci<dlg.chunks.length-1){dlg.ci++;showChunk();sfx.menu()}else{dlg.on=false;$('sub').hidden=true;const r=dlg.res;dlg.res=null;r&&r()}}}
function closeDlg(){dlg.on=false;dlg.res=null;dlg.ch=null;$('sub').hidden=true;$('schoice').hidden=true}
$('sub').addEventListener('pointerdown',e=>{if(!dlg.ch){e.preventDefault();advanceText()}});
function banner(t,f=120,big=false){const b=$('ban');b.querySelector('p').textContent=t;b.classList.toggle('big',big);b.classList.add('on');return wait(f).then(()=>{b.classList.remove('on');return wait(18)})}
let toastT=null;function toast(t){if(G.climax)return;const el=$('toast');if(el.textContent===t&&el.classList.contains('on'))return;el.textContent=t;el.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>el.classList.remove('on'),2600)}
let OBJ='',HINT='',QTE=null;const obj=t=>OBJ=t||'',hint=t=>HINT=t||'',qte=(a,b)=>QTE=a==null?null:{a,b:b||''};

/* ---------- menus ---------- */
// Se o mapa abriu entre o início e o fim do toque no jogo, o navegador pode
// enviar o clique sintetizado ao botão que acabou de surgir sob o dedo.
cv.addEventListener('touchend',e=>{
 if(G.menu?.atlas&&e.cancelable)e.preventDefault()
},{passive:false});
function openMenu(m){G.menu=Object.assign({sel:0},m);const el=$('menu');el.hidden=false;el.classList.toggle('sheet',!!m.sheet);el.classList.toggle('rest',!!m.rest);el.classList.toggle('title',!!m.titleScreen);el.classList.toggle('city-guide',!!m.cityGuide);el.classList.toggle('phone',!!m.phone);el.classList.toggle('atlas',!!m.atlas);el.classList.toggle('training',!!m.training);$('mt').textContent=m.title||'';$('ms').textContent=m.sub||'';
 const dl=$('mstats');dl.innerHTML='';if(m.stats)for(const[k,v]of m.stats){const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=k;dd.textContent=v;dl.append(dt,dd)}
 const tx=$('mtext');tx.innerHTML='';tx.scrollTop=0;if(m.text)for(const blk of m.text){const h=document.createElement('h3');h.textContent=blk.t;const p=document.createElement('p');p.textContent=blk.x;tx.append(h,p)}tx.hidden=!m.text;
 const it=$('mitems');it.innerHTML='';m.items.forEach((o,i)=>{const b=document.createElement('button');b.type='button';b.textContent=o.t;
  b.onfocus=()=>{if(G.menu?.items===m.items){G.menu.sel=i;markMenu()}};
  if(m.rest||m.titleScreen||m.sheet)b.addEventListener('pointerenter',e=>{
   if(!b.disabled&&e.pointerType==='mouse'&&G.menu?.items===m.items&&G.menu.sel!==i){G.menu.sel=i;markMenu()}
  });
  b.addEventListener('pointerdown',e=>e.stopPropagation());
  // Depois de arrastar o mapa, o navegador pode omitir o próximo clique
  // sintetizado. Consuma o toque uma só vez e apenas se terminar no botão.
  if(m.atlas)b.addEventListener('touchend',e=>{
   if(!e.cancelable||e.touches.length||e.changedTouches.length!==1)return;
   e.preventDefault();
   const p=e.changedTouches[0];
   if(document.elementFromPoint(p.clientX,p.clientY)===b)b.click()
  },{passive:false});
  b.addEventListener('click',()=>{if(G.menu?.items!==m.items)return;G.menu.sel=i;menuPick()});it.appendChild(b)});
 $('mhelp').textContent=m.help||'';it.classList.toggle('c2',!m.atlas&&m.items.length>6);it.classList.toggle('c3',!m.atlas&&m.items.length>14);markMenu();sfx.menu();fitMenu()}
function fitMenu(){const el=$('menu');let w=$('mwrap');if(!w){w=document.createElement('div');w.id='mwrap';while(el.firstChild)w.appendChild(el.firstChild);el.appendChild(w)}
 if(G.menu?.atlas){G.menu.atlas.resize();return}
 if(G.menu?.rest||G.menu?.sheet||el.classList.contains('title')){w.style.transform='';return}const r=el.getBoundingClientRect();
 if(G.menu?.training){fitBox(w,r.width*.99,r.height*.93,r);return}
 fitBox(w,r.width*.94,r.height*.92)}
let resizeTimer;
function updateViewport(){
 clearTimeout(resizeTimer);
 resizeTimer=setTimeout(()=>{
  layout();
  if(G.menu)fitMenu();
  if(INV.on)renderInv();
  if(SHOP.on)renderShop();
  if(typeof POST!=='undefined'&&POST.on)POST.resize()
 },32)
}
function markMenu(){if(G.menu)markSelection('mitems',G.menu.sel)}
function menuTap(){}
function menuPick(){const m=G.menu;if(!m||$('mitems').children[m.sel]?.disabled===true)return;const it=m.items[m.sel];document.activeElement?.blur?.();if(m.titleScreen)Limiar.hide();G.menu=null;$('menu').hidden=true;sfx.ok();it.fn()}
function updMenu(){const m=G.menu;if(!m)return;
 if(m.cancel&&inp.p('skip')){inp.eat('skip');m.cancel();return}
 if(m.rest){
  if(inp.p('skip')||inp.p('dash')){Pausa.resume();return}
  if(inp.p('pulse')){inp.eat('pulse');Pausa.map();return}
 }
 if(m.atlas){
  if(inp.p('dash')){inp.eat('dash');m.atlas.back();return}
  if(inp.p('pulse')){inp.eat('pulse');m.atlas.zoom();return}
 }
 if(m.training){
  const vertical=Number(inp.p('down'))-Number(inp.p('up'));
  const horizontal=Number(inp.p('right'))-Number(inp.p('left'));
  if(vertical||horizontal){
   const columns=innerHeight>=innerWidth?1:2;
   const step=vertical?vertical*columns:horizontal;
   m.sel=(m.sel+step+m.items.length)%m.items.length;markMenu();sfx.menu();return
  }
 }
 if(m.guide&&(inp.p('left')||inp.p('right'))){m.shift(inp.p('left')?-1:1);return}const delta=Number(inp.p('down'))-Number(inp.p('up'));
 if(delta){
  for(let i=0;i<m.items.length;i++){
   m.sel=(m.sel+m.items.length+delta)%m.items.length;
   if($('mitems').children[m.sel]?.disabled!==true)break
  }
  markMenu();sfx.menu()
 }
 if(inp.p('atk')){inp.eat('atk');menuPick();return}
 if(inp.p('skip')&&m.back){inp.eat('skip');m.sel=m.items.length-1;menuPick()}}
function closeMenu(){G.menu=null;$('menu').hidden=true}
function gallery(back){const text=[];MEMS.forEach((m,i)=>{if(G.col.mem.includes(i))text.push({t:'Memória · '+Promessa.lembranca(i).t,x:Promessa.lembranca(i).x})});
 if(text.length<MEMS.length)text.unshift({t:'Memórias · '+text.length+' de '+MEMS.length,x:'Examine objetos e converse com as pessoas para recuperar as lembranças de Shin.'});
 CODEX.filter(c=>!c.req||(G.prog&&G.prog[c.req])).forEach(c=>{const g=c.pg!=null&&G.col.pages.includes(c.pg);text.push({t:'Códice · '+c.t,x:c.x+(g?' — Conto de Ninar: '+PAGES[c.pg].x:'')})});
 openMenu({sheet:true,title:'MEMÓRIAS E CÓDICE',sub:'',text,items:[{t:'VOLTAR',fn:back}],back:true})}
function shibuyaJournal(){
 if(Manha.active())return Guia.missions();
 const p=G.prog,t=p.talked,s=shibuya();
 const main={
  apt:'Pegue o celular, vista o uniforme e saia.',
  dogen:'Encontre Haru no colégio. A galeria depois do konbini leva ao café. A leste fica o cruzamento.',
  arcade:'Oeste para o bairro, leste para o café. Ouça os rádios das bancas.',
  scramble:'Atravesse para nordeste ou volte ao bairro pelo sudoeste.',
  street:'O portão fica a leste. A galeria e a praça levam de volta ao bairro.',
  studio:'Válvula vermelha no alto à direita. Alcance Nao e volte pela porta sul.',
  campus:G.name==='campus'?Campus.direction(G.scene):'',
  school:'Entre na 2-B. Escada sudoeste para a recepção. A leste, o terraço.',
  classroom:G.scene.blackout?'Ajude Mori à direita ou observe a janela no alto à esquerda.':'Sente-se para começar a aula ou saia ao sul.',
  corridor:p.haruExit?'Volte pelos colegas ou entre na Ala B no fim do corredor, após a 2-A.':'Cano a oeste. Haru na 2-A a leste. Escute Ren, entre em Artes e ligue a 2-B.'+(c1Unlocked()?' Atalho pela Ala B a oeste.':''),
  schoolLoop:p.haruExit?'Chegue ao ginásio pelo pátio. Nível 4.':c1Unlocked()?'Na Ala B, use a passagem oeste para a 2-A. Leve o cano.':'Pegue o cano no corredor e procure Haru na 2-A.',
  yard:G.scene.phase===4?'Golpes recuperam Tensão. Acerte a garra 3 vezes ou devolva uma esfera. Na abertura, ataque a cabeça. Esquivas perfeitas e rebatidas reforçam a Esfera. Custa 50 de Tensão Vital e atinge a cabeça após o lançamento. No Eclipse, entre no olho claro.':G.scene.phase===3?'Quebre três escamas antes que a barreira caia. Rebata com Golpe ou inicie a guarda no impacto. Acerte a garra três vezes antes da queda.':'Leve Haru à saída iluminada no canto inferior esquerdo. Segure o golpe perto dela se cair.',
  epi:'Explore as ruínas e procure Lúcios.'
 };
 const key=G.name==='room'?G.scene.R.from:G.name==='campus'&&G.scene.ruin?(G.scene.period==='ash'?'epi':'schoolLoop'):G.name;
 const notes=[{t:'O início do fim',x:G.name==='campus'?main.campus:main[key]}];
 if(['studio','corridor','schoolLoop','yard','epi'].includes(key)){
  notes.push({t:'Última chamada · '+s.saved.length+'/3',x:Object.entries(C1People).map(([id,n])=>n+' · '+(s.saved.includes(id)?'a salvo':key==='epi'||key==='yard'?'sem notícias':'preso')).join(' / ')});
  if(s.left2B||s.children)notes.push({t:'Saída com os adultos',x:[s.left2B?(s.helped2B?'Acompanhei Yui até Mori.':'Mori voltou para ajudar Yui.'):'',s.children?'Mei e Riku saíram com Kuro.':''].filter(Boolean).join(' ')});
  if(key==='epi'&&s.visited.length)notes.push({t:'Nas ruínas',x:s.visited.map(id=>s.saved.includes(id)?'Falei com '+C1People[id]+'.':'Encontrei '+({st1:'a receita de Ren',st2:'o estojo de Nao',st3:'o caderno de Souta'})[id]+'.').join(' ')});
  if(key!=='epi')notes.push({t:'Atletismo',x:!s.gear?'Procure a bolsa na 2-B.':s.gear==='shoes'?'Tênis · recarga da esquiva 25% menor.':'Munhequeira · guarda absorve 75%.'});
  if(G.scene.crise){
   notes.push({t:'Caixa de água · Ala B',x:s.tank==null?'No painel entre o kit e a recepção, escolha entre a enfermaria e a 2-A. A reserva só dá para um lado.':s.tank?'A água protege a 2-A. Há menos um inimigo na porta.':'A água liberou a viga de Ren. Fique junto a ele para erguê-la.'});
   notes.push({t:'Escada de incêndio',x:'Do terraço a leste, desça ao pátio. A escada volta pelo sul. '+(s.children?'Kuro abriu a 2-A.':'Ajude Kuro na recepção para abrir o atalho da 2-A.')});
   if(s.core)notes.push({t:'Núcleo Exponencial · '+s.core+'/3',x:'Apare a Lasca com a guarda ou esquive no último instante. Use o golpe seguinte enquanto a mão estiver vermelha.'})
  }
  if(key==='epi')notes.push({t:'O que ficou',x:'Procure os três sinais entre os escombros. '+s.visited.length+'/3.'});
  else if(key!=='yard')notes.push({t:'Ala B',x:(s.map?'Registros na parede norte, antes de cada jato. ':'Feche os registros para cortar o vapor nos dois corredores. ')+[s.valve0,s.valve1].filter(Boolean).length+'/2'})
 }else{
  notes.push({t:'Asas de papel',x:s.given?'Ren ficou com o pássaro. Duas batidas.':s.bird?'Leve o pássaro à enfermaria.':s.ren?'Peça ajuda a Nao em Artes.':'Conheça Ren na enfermaria ou Nao em Artes.'});
  notes.push({t:'Sinal adiantado',x:s.radio?(s.map?'Souta marcou os registros.':'Trava da Ala B descoberta. Mostre o sinal a Souta na biblioteca.'):'Visite a galeria. Sintonize os rádios do grave ao agudo. '+s.signal.length+'/3.'});
  notes.push({t:'Depois da aula · opcional',x:t.afterClass?'Concluída · três lugares junto da janela.':t.c_mem?'Procure o cavalete no clube de artes.':t.a_mem?'Examine a mesa do canto no café.':'Investigue o café e o clube de artes em qualquer ordem.'})
 }
 if(key==='campus'||key==='school'||key==='classroom'){
  notes.push({t:'Antes do sinal',x:[s.roof?'Terraço visitado':'Haru no terraço',s.volley?'Treino concluído':'Kuro no ginásio',s.sketch?'Esboço escolhido':'Nao junto à fonte',s.catHome?'Mugi voltou':'Gato no santuário'].join(' · ')})
 }else if(key==='corridor'||key==='schoolLoop'||key==='epi'){
  notes.push({t:'Rotas de fuga',x:key==='epi'?'Saia pela lateral do ginásio para rever a escola.':(s.children?'Alunos com Kuro. ':'Kuro espera no térreo, pela Ala B. ')+(s.breakers||s.radio?'Painel da 2-B · grave, médio, agudo.':'Ouça os disjuntores da 2-B.')})
 }
 openMenu({title:'SHIBUYA',text:notes,items:[{t:'VOLTAR',fn:pause}],back:true})
}

/* ---------- HUD (DOM) ---------- */
const UIc={};const setT=(id,t)=>{if(UIc[id]!==t){UIc[id]=t;$(id).textContent=t}};const setW=(el,v)=>{const k=el.id||el.parentNode.id;const w=(clamp(v,0,1)*100).toFixed(1)+'%';if(UIc['w'+k]!==w){UIc['w'+k]=w;el.style.width=w}};
function inBedroomIntro(){return G.name==='apt'&&G.scene.inBed}
// Aplicar a mesma regra ao desenho, à legenda e à área de toque.
function voteActive(){
 return G.name==='yard'&&!!G.scene?.voto&&!G.scene.voto.done
}
function stickActive(){
 const sc=G.scene;
 return !dlg.on&&!voteActive()&&!sc?.paper&&!sc?.tie&&!sc?.drill&&!Casos.measuring&&!(cityView(G.name)&&sc?.shot)
}
function controlActive(a){
 const sc=G.scene;
 if(G.name==='epi')return a==='atk'&&(sc.free||sc.goodbye&&!!WP);
 if(voteActive())return a==='atk'||a==='pulse';
 if(G.name==='yard'&&sc.protecting)return a==='dash';
 if(sc?.paper)return a==='atk';
 if(G.name==='c2chain')return a==='guard';
 if(a==='atk')return true;
 if(BeltWorld.local())return a==='dash'||a==='pulse';
 if(sc?.drill||(cityView(G.name)&&sc?.shot)||Casos.measuring)return a==='dash';
 if(G.closeView&&!cityView(G.name)&&!sc?.combat)return a==='pulse'&&Planta.shortcut();
 return true
}
function watchingScene(){
 const sc=G.scene;
 if(!G.cut||Casos.measuring||QTE||WP||G.menu||sc?.game||sc?.drill)return false;
 if(G.name==='yard'&&(sc.protecting||sc.voto&&!sc.voto.done))return false;
 if(G.name==='school'&&sc.bread||(G.name==='epi'||G.name==='c2cave')&&sc.rising)return false;
 return G.name!=='prologue'&&G.name!=='title'
}
function hideOverlay(){
 if(G.menu||INV.on||SHOP.on||G.tutDone||watchingScene())return true;
 const sc=G.scene;
 if(Casos.measuring)return false;
 if(G.name==='campus'&&(sc.game||sc.drill)||G.name==='school'&&sc.bread)return false;
 if(G.name==='yard'&&(sc.protecting||sc.voto&&!sc.voto.done)||(G.name==='epi'||G.name==='c2cave')&&sc.rising)return false;
 return PANEL?.mode==='overlay'&&((G.cut&&!QTE&&!G.menu)||CINE&&!QTE||G.name==='a3epitafio'||G.name==='a3goldweek'||(G.name==='a3kaiser'&&G.cut)||inBedroomIntro()||!!STAGE.sideSpeaker())}
function syncSpeaker(){
 const who=STAGE.sideSpeaker(),face=$('speaker'),ui=$('ui');
 ui.classList.toggle('hasSpeaker',!!who);
 ui.classList.toggle('reading',!!dlg.on);
 ui.classList.toggle('home',G.name==='apt');
 ui.classList.toggle('reduced',!!RM);
 ui.classList.toggle('arriving',Transicao.active());
 ui.classList.toggle('fighting',!!G.scene?.combat);
 ui.classList.toggle('tying',!!G.scene?.tie);
 ui.classList.toggle('incoming',G.name==='apt'&&!!CINE&&dlg.on&&!G.scene.st.phone);
 ui.classList.toggle('dueling',G.name==='a3kaiser'&&PANEL?.mode!=='panel');
 ui.classList.toggle('watching',watchingScene());
 ui.classList.toggle('measuring',Casos.measuring);
 ui.classList.toggle('inspecting',!!(G.menu||INV.on||SHOP.on));
 ui.classList.toggle('waking',!!inBedroomIntro());
 face.hidden=true;
 return !!who
}
// O rastro de dano usa o tempo de simulação, mesmo em monitores de 120 Hz.
function healthTrail(id,fraction,rate,hold){
 const state=UIc[id+'Trail']??={last:fraction,value:fraction,until:0,t:G.t};
 if(fraction<state.last)state.until=G.t+hold;
 const dt=Math.max(0,G.t-Math.max(state.until,state.t));
 state.value=Math.max(fraction,state.value-rate*dt);
 state.last=fraction;state.t=G.t;setW($(id),state.value)
}
function syncGauges(combat,cl){
 const orb=G.name==='yard'&&G.scene.phase===4,ten=$('bten'),risk=$('brk');
 const pulse=combat&&!cl&&!G.scene.noPulse&&!(P.katana&&G.prog?.kUnlock);
 const cost=orb?Esfera.cost:pulse?30:0;
 const hp=clamp(P.hp/P.hpMax,0,1),vital=Math.floor(P.ten);
 $('rten').hidden=cl?G.climaxBar==='risk':!(combat||P.ten>0);
 $('rrk').hidden=cl?G.climaxBar!=='risk':!combat;
 setT('hhpn',Math.max(0,Math.ceil(P.hp))+'/'+P.hpMax);
 $('bhp').classList.toggle('low',hp<=.30);
 setW($('bhp').querySelector('i'),hp);
 healthTrail('bhpg',hp,.012,18);
 setW($('bxp'),progView().xpK);
 setW(ten.firstChild,P.ten/100);
 ten.classList.toggle('v',!!(P.necro||P.eyesV||cl));
 if(UIc.price!==cost){UIc.price=cost;ten.style.setProperty('--cost',cost+'%');ten.classList.toggle('price',cost>0)}
 const ready=cost>0&&P.ten>=cost&&skillReady(P)&&(!orb||!G.scene.sphere);
 ten.classList.toggle('ready',ready);
 setT('lten',orb?String(vital):G.tenLabel||String(vital));
 const delta=pulseRisk(P),can=ready&&pulse,b=risk.querySelector('b');
 setW(risk.firstChild,P.risk/100);
 setT('lrisk',String(Math.ceil(P.risk)));
 risk.classList.toggle('cost',can);
 risk.classList.toggle('danger',can&&P.risk+delta>=100||P.risk>=100);
 if(can){b.style.left=P.risk+'%';b.style.width=Math.min(100-P.risk,delta)+'%'}
}
// A geometria só muda ao trocar de tela ou revelar linhas do HUD.
// Evita forçar o navegador a medir o painel a cada atualização das barras.
const hudObserver=typeof ResizeObserver==='function'?new ResizeObserver(()=>{UIc.bounds=null}):null;
hudObserver?.observe($('hud'));
function hudBounds(){
 if(!hudObserver||!UIc.bounds){
  const el=$('hud');
  UIc.bounds={right:el.offsetLeft+el.offsetWidth,bottom:el.offsetTop+el.offsetHeight}
 }
 return UIc.bounds
}
function syncUI(){MUS.update(!!dlg.on);
 const side=syncSpeaker(),showHud=!!(!side&&!dlg.on&&G.hud&&!(G.name==='epi'&&G.scene.goodbye&&WP)&&!CINE&&G.fade<.5),cl=!!G.climax,ui=$('ui');
 if($('hud').hidden===showHud){$('hud').hidden=!showHud;UIc.bounds=null}
 ui.classList.toggle('climax',cl);
 if(UIc.scene!==G.scene){UIc.scene=G.scene;UIc.bhpgTrail=UIc.bbgTrail=null}
 if(SHOP.on)FACES.show($('spf'),SHOPS[SHOP.id].who,'smile');
 if(showHud){if(!cl){
  FACES.show($('pf'),FACES.hero(),'n','');
  const nb=document.querySelector('#hud .hnm b'),nm=P.id==='estein'?'ESTEIN':'SHIN HAKKAI';
  if(nb&&nb.textContent!==nm)nb.textContent=nm;
  setT('hlv',P.id==='estein'?'ZEUS':'NV '+progView().lv)
 }
  syncGauges(G.scene?.combat,cl);
  const hud=$('hud');
  if(P){
   const x=(P.x-cam.x)*innerWidth/W,y=(P.y-cam.y)*innerHeight/H;
   const edge=hudBounds();
   hud.classList.toggle('clear',!P.hidden&&x<edge.right+9*S&&y<edge.bottom+34*S)
  }
 }
 const bb=!side&&G.bossBar&&!CINE&&G.fade<.5?G.bossBar():null;
 $('bossbar').hidden=!bb;
 if(bb){
  const fraction=clamp(bb.hp/bb.max,0,1);
  setT('bbn',bb.n);setW($('bbb').querySelector('i'),fraction);
  healthTrail('bbg',fraction,.008,20);
  $('bbb').classList.toggle('low',fraction<.3)
 }else UIc.bbgTrail=null;
 const nb=G.npcBar&&!CINE&&!cl?G.npcBar():null;$('npc').hidden=nb==null;if(nb!=null){$('npc').style.top=(hudBounds().bottom+8)+'px';setW($('npc').querySelector('i'),nb/100)}
 const o=CINE||G.menu||cl||G.scene?.paper?'':Manha.active()&&!G.cut?Guia.hud():G.scene?.crise?Guia.fireHud():OBJ;setT('obj',o);
 const area=G.name==='apt'?'DOGENZAKA   ·   '+Manha.time():
  G.name==='cidade'&&G.scene.target?(G.t<G.scene.arrival?'SHIBUYA   ·   '+Manha.time():'DESTINO'):'OBJETIVO';
 if(UIc.area!==area){UIc.area=area;$('obj').dataset.area=area}
 $('obj').classList.toggle('destination',G.name==='cidade'&&!!G.scene.target);
 // Em Belt e na gruta o painel de vida continua visível durante a exploração.
 // Reserve também a margem dos botões antes de pôr o objetivo ao lado dele.
 const guide=$('obj'),alongside=showHud&&(BeltWorld.local()||G.scene?.wild)&&VIEW.w>=300;
 const left=alongside?hudBounds().right+10:0;
 const room=innerWidth-SA.r-left-(TOUCH?140:218),row=alongside&&room>=210;
 const narrow=VIEW.w<300||alongside&&!row;
 guide.style.left=row?left+'px':'';
 guide.style.maxWidth=row?room+'px':'';
 guide.classList.toggle('wide',narrow);const skill=$('hsk'),climate=$('aeh');
 if(narrow&&showHud){
  const hudEnd=hudBounds().bottom+6;
  const extra=Math.max($('npc').hidden?0:$('npc').offsetHeight+6,skill?.offsetHeight?skill.offsetHeight+4:0);
  $('obj').style.top=(hudEnd+extra)+'px'
 }else $('obj').style.top='';
 if(climate)climate.style.top=showHud&&o&&!climate.hidden?($('obj').offsetTop+$('obj').offsetHeight+3)+'px':'';
 setT('hint',dlg.on||G.menu||CINE||cl?'':HINT);ui.classList.toggle('bossOn',!$('bossbar').hidden);
 if(QTE&&!cl){$('qte').hidden=false;setT('qte-a',QTE.a);setT('qte-b',QTE.b)}else $('qte').hidden=true;
 $('bskip').hidden=G.name!=='prologue';const nm=G.name==='title'||G.name==='prologue'||!!G.menu||(cityView(G.name)&&!!G.scene?.shot);$('bmenu').hidden=nm||G.paused;$('binv').hidden=['a3kaiser','a3estein'].includes(G.name)||G.cut||dlg.on||G.paused||nm||INV.on||(!G.hud&&!Manha.active()&&!cityView(G.name))}

/* ---------- controles de toque em pixel art ---------- */
function onLayout(){
 UIc.bounds=null;Comandos.layout();
 $('ui').classList.toggle('decked',PANEL?.mode==='panel');
 if(PANEL)$('ui').style.setProperty('--deck',Math.round(PANEL.h*innerHeight/H-SA.b)+'px');
 const sx=innerWidth/W,sy=innerHeight/H;
 const sb=$('sbtn');if(PANEL&&PANEL.mode==='panel'){sb.style.left=PANEL.h*sy-SA.b<236&&CTRL.btns.length>1&&G.name!=='epi'?'35%':'50%';sb.style.transform='translateX(-50%)';sb.style.top=(PANEL.y*sy+7)+'px';sb.style.right='';sb.style.bottom=''}else{sb.style.left='';sb.style.transform='';sb.style.bottom='';sb.style.top=(4*sy+SA.t)+'px';sb.style.right=(4*sx+SA.r)+'px'}
 document.documentElement.style.setProperty('--obt',PANEL&&PANEL.mode==='panel'?'0px':(sb.offsetHeight+6)+'px')}
/* ---------- início ---------- */
/* ---------- laço ---------- */
function step(){if(!G.paused)G.t++;captureActions();if(!G.paused)updDlg();updMenu();updInv();if(G.tutDone&&!$('tut').hidden&&++G.tutT>40&&(inp.p('atk')||inp.p('dash')||inp.p('skip'))){inp.eat('atk');inp.eat('skip');const d=G.tutDone;G.tutDone=null;d()}
 if(inp.p('mute')){
  A.mute();
  if(G.menu?.title==='CONFIGURAÇÕES')Pausa.settings(G.menu.sel)
 }
 if(inp.p('skip')&&!G.paused&&!G.menu&&!INV.on&&G.name!=='prologue'&&G.name!=='title'){inp.eat('skip');pause()}
 if(G.paused){inp.clear();return}
 if(inp.p('pulse')&&Planta.shortcut()){inp.eat('pulse');Planta.open();inp.clear();return}
 if(G.hitstop>0){G.hitstop=Math.min(6,G.hitstop)-1;updFxPts();inp.clear();return}
 if(G.slow>0){G.slow--;if(G.slow&1){updFxPts();inp.clear();return}}
 for(let i=0;i<waiters.length;i++){const w=waiters[i];let done=false;if(w.c)done=w.c();else{w.tick&&w.tick();done=--w.t<=0}if(done){waiters.splice(i--,1);w.r()}}
 G.scene&&G.scene.update();MeiryoVida.tick();stepDepartures(G.scene);updCine();zoomStep();updFxPts();if(G.sh.t>0)G.sh.t--;if(G.flash){G.flash.a*=.9;if(G.flash.a<.02)G.flash=null}inp.clear()}
function render(){if(Limiar.paint()){MUS.update(false);return}if(G.menu?.atlas){G.menu.atlas.frame();return}POST.begin();screenBegin();ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);ctx.save();ctx.beginPath();ctx.rect(VIEW.x,VIEW.y,VIEW.w,VIEW.h);ctx.clip();
 if(!G.scene?.vista||!CINE||CINE.t<CINE.fade||CINE.outT){
  G.scene&&G.scene.draw();MeiryoVida.draw();
  if(G.scene&&!G.scene.ownBlack&&!G.scene.noBlack&&!ART.hasCliffs(G.scene))blackOut(G.scene);
  RELICS.border(G.scene);applyZoom()
 }
 renderCine();ART.finish();STAGE.framing();viewBegin();if(G.name==='apt'&&!CINE)Manha.guide(G.scene);if(G.name==='yard')Quadra.overlay(G.scene);if(G.name==='a3kaiser'&&G.scene.result!=='complete')COROA.overlay(G.scene);if(inBedroomIntro())G.scene.eyelids();if(G.slow>0){ctx.fillStyle='rgba(120,200,255,.06)';ctx.fillRect(0,0,VIEW.w,VIEW.h)}if(G.flash){ctx.globalAlpha=G.flash.a;ctx.fillStyle=G.flash.c;ctx.fillRect(0,0,VIEW.w,VIEW.h)}if(G.fade>0){ctx.globalAlpha=Transicao.alpha();ctx.fillStyle='#000';ctx.fillRect(0,0,VIEW.w,VIEW.h)}ctx.globalAlpha=1;
 ctx.restore();Lente.finish();Transicao.frame();PERF.volumes();POST.frame();drawControls();syncUI();Comandos.paint();PERF.draw()}
let last=performance.now(),acc=0;
const TICK_MS=1000/60;
let frameMs=TICK_MS;
document.addEventListener('visibilitychange',()=>{acc=0;last=performance.now()});
function frame(now){
 if(document.hidden){last=now;acc=0;requestAnimationFrame(frame);return}
 frameMs=Math.max(0,now-last);last=now;
 acc=Math.min(TICK_MS*4-1e-6,acc+Math.min(50,frameMs));
 const draw=acc+1e-9>=TICK_MS||!G.t;
 while(acc+1e-9>=TICK_MS){step();acc-=TICK_MS}
 if(draw&&!INV.on)render();requestAnimationFrame(frame)
}
window.__G=G;window.__go=go;window.__P=()=>P;window.__D=D;window.__step=step;window.__render=render;

/* ---------- boot ---------- */
(function boot(){layout();addEventListener('resize',updateViewport);
 window.visualViewport?.addEventListener('resize',updateViewport);
 for(const event of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(event,updateViewport);
 const f=frameCanvas('ui').toDataURL(),fd=frameCanvas('dark').toDataURL(),fg=frameCanvas('gold').toDataURL();document.documentElement.style.setProperty('--frame',`url(${f})`);document.documentElement.style.setProperty('--frameD',`url(${fd})`);document.documentElement.style.setProperty('--frameG',`url(${fg})`);
 $('bdev').addEventListener('click',e=>{e.currentTarget.blur();if(G.menu)closeMenu();devMenu()});$('binv').addEventListener('click',e=>{A.init();if(INV.on)closeInv();else openInv();e.currentTarget.blur()});$('bskip').addEventListener('click',e=>{tapKey('skip');e.currentTarget.blur()});$('bmenu').addEventListener('click',e=>{A.init();pause();e.currentTarget.blur()});
 const de=document.documentElement,full=$('bfull'),request=de.requestFullscreen||de.webkitRequestFullscreen;
 full.hidden=!request||document.fullscreenEnabled===false;
 full.addEventListener('click',async()=>{
  full.blur();
  try{
   if(document.fullscreenElement||document.webkitFullscreenElement)
    await (document.exitFullscreen||document.webkitExitFullscreen).call(document);
   else await request.call(de);
   updateViewport()
  }catch{toast('Tela cheia indisponível neste navegador.')}
 });
 buildIcons();$('pf').addEventListener('click',()=>openInv());
 POST.setQ(QL,true);texInit();propsInit();buildRoom();buildStreet();buildAlley();buildArena();buildWorld2();dragonInit();carsInit();enemySprites();for(const v of Object.values(ESPR))if(Array.isArray(v))v.forEach(ART.relief);newPlayer();G.stats=newStats();c1UseEnv();prewarm();
 const hot=window.claude&&window.claude.hot;if(hot){try{hot.snapshot(()=>({ck:G.ck}))}catch(e){}}
 const go0=async d=>{
  // Quem entra diretamente em Psico pode chegar antes da decodificação dos mapas.
  if(['psico','galerias','mata','furnas','ecos','quimera','belt','cacada','corrente'].includes(new URLSearchParams(location.search).get('treino')))await CenariosPsico.pronto;
  if(d&&d.ck)G.hotCk=d.ck;go('title');$('boot-sky').hidden=true;requestAnimationFrame(frame)};hot&&hot.ready?hot.ready(go0):go0(hot&&hot.data||{})})();
function drawControls(){screenBegin();if(!PANEL)return;
 if(PANEL.mode==='panel'){const{y,h}=PANEL;const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#140c26');g.addColorStop(.5,'#0c0818');g.addColorStop(1,'#07050d');ctx.fillStyle=g;ctx.fillRect(0,y,W,h);
  const gl=ctx.createLinearGradient(0,0,W,0);gl.addColorStop(0,'rgba(243,201,107,0)');gl.addColorStop(.5,'#f3c96b');gl.addColorStop(1,'rgba(243,201,107,0)');ctx.fillStyle=gl;ctx.fillRect(0,y,W,1);
  const gv=ctx.createLinearGradient(0,0,W,0);gv.addColorStop(0,'rgba(183,124,255,0)');gv.addColorStop(.5,'rgba(183,124,255,.7)');gv.addColorStop(1,'rgba(183,124,255,0)');ctx.fillStyle=gv;ctx.fillRect(0,y+2,W,1);
  for(const sx of[6,W-7]){ctx.fillStyle='#f3c96b';ctx.fillRect(sx-1,y+6,3,1);ctx.fillRect(sx,y+5,1,3);ctx.fillStyle='#5a3a10';ctx.fillRect(sx,y+9,1,1)}
  ctx.globalAlpha=.06;ctx.fillStyle='#b77cff';for(let i=0;i<W;i+=6)for(let j=y+8;j<y+h;j+=6)if(((i+j)/6|0)%4===0)ctx.fillRect(i,j,1,1);ctx.globalAlpha=1}
}
