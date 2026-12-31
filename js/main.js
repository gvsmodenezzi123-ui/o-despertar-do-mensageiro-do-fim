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

/* legenda: uma frase inteira por vez (até duas linhas).
   prefere pontuação e só separa por palavras se ainda faltar espaço. */
function chunkText(text,who){
 const tx=$('stx'),el=$('sub'),cs=getComputedStyle(tx);
 MCX.font=cs.fontStyle+' '+cs.fontSize+' '+cs.fontFamily;
 const width=tx.clientWidth||el.clientWidth||VIEW.w*S*.7;
 const fits=s=>MCX.measureText(s+' ▸').width<=Math.max(80,width-16)*1.76,out=[];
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
 dlg.chunks=chunkText(text,who);dlg.ci=0;showChunk()})}
const narr=t=>say(null,t);
function choose(opts,prompt){return new Promise(r=>{dlg.on=true;dlg.res=null;dlg.who=null;dlg.ch={opts,sel:0,r};const sub=$('sub');sub.hidden=false;sub.classList.add('narr');$('snm').textContent='';dlg.chunks=[prompt||'Escolha:'];dlg.ci=0;showChunk();
 const box=$('schoice');box.hidden=false;box.innerHTML='';opts.forEach((o,i)=>{const b=document.createElement('button');b.type='button';b.textContent=o;b.addEventListener('pointerdown',e=>e.stopPropagation());b.addEventListener('click',e=>{e.stopPropagation();pickChoice(i)});box.appendChild(b)});markChoice()})}
function markChoice(){[...$('schoice').children].forEach((b,i)=>b.classList.toggle('on',i===dlg.ch.sel))}
function pickChoice(i){const c=dlg.ch;if(!c)return;dlg.ch=null;$('schoice').innerHTML='';$('schoice').hidden=true;dlg.on=false;$('sub').hidden=true;sfx.ok();c.r(i)}
function updDlg(){if(!dlg.on)return;
 const done=dlg.i>=dlg.full.length;
 if(!done){const prev=dlg.i|0;dlg.i=Math.min(dlg.full.length,dlg.i+1.4);$('stx').textContent=dlg.full.slice(0,dlg.i|0);if((dlg.i|0)!==prev&&prev%3===0&&dlg.full[prev]!==' ')A.tone(420+Math.random()*60,.02,'square',.022);if(dlg.i>=dlg.full.length&&!dlg.ch)$('smore').hidden=false}
 if(dlg.ch){if(inp.p('up')||inp.p('left')){dlg.ch.sel=(dlg.ch.sel+dlg.ch.opts.length-1)%dlg.ch.opts.length;markChoice();sfx.menu()}if(inp.p('down')||inp.p('right')){dlg.ch.sel=(dlg.ch.sel+1)%dlg.ch.opts.length;markChoice();sfx.menu()}if(inp.p('atk')){inp.eat('atk');pickChoice(dlg.ch.sel)}return}
 if(inp.p('atk')){inp.eat('atk');if(!done){dlg.i=dlg.full.length;$('stx').textContent=dlg.full;$('smore').hidden=false}else if(dlg.ci<dlg.chunks.length-1){dlg.ci++;showChunk();sfx.menu()}else{dlg.on=false;$('sub').hidden=true;const r=dlg.res;dlg.res=null;r&&r()}}}
function closeDlg(){dlg.on=false;dlg.res=null;dlg.ch=null;$('sub').hidden=true;$('schoice').hidden=true}
$('sub').addEventListener('pointerdown',e=>{if(!dlg.ch){e.preventDefault();tapKey('atk')}});
function banner(t,f=120,big=false){const b=$('ban');b.querySelector('p').textContent=t;b.classList.toggle('big',big);b.classList.add('on');return wait(f).then(()=>{b.classList.remove('on');return wait(18)})}
let toastT=null;function toast(t){if(G.climax)return;const el=$('toast');if(el.textContent===t&&el.classList.contains('on'))return;el.textContent=t;el.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>el.classList.remove('on'),2600)}
let OBJ='',HINT='',QTE=null;const obj=t=>OBJ=t||'',hint=t=>HINT=t||'',qte=(a,b)=>QTE=a==null?null:{a,b:b||''};

/* ---------- menus ---------- */
function openMenu(m){G.menu=Object.assign({sel:0},m);const el=$('menu');el.hidden=false;el.classList.toggle('title',!!m.titleScreen);el.classList.toggle('city-guide',!!m.cityGuide);el.classList.toggle('phone',!!m.phone);el.classList.toggle('atlas',!!m.atlas);el.classList.toggle('training',!!m.training);$('mt').textContent=m.title||'';$('ms').textContent=m.sub||'';
 const dl=$('mstats');dl.innerHTML='';if(m.stats)for(const[k,v]of m.stats){const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=k;dd.textContent=v;dl.append(dt,dd)}
 const tx=$('mtext');tx.innerHTML='';if(m.text)for(const blk of m.text){const h=document.createElement('h3');h.textContent=blk.t;const p=document.createElement('p');p.textContent=blk.x;tx.append(h,p)}tx.hidden=!m.text;
 const it=$('mitems');it.innerHTML='';m.items.forEach((o,i)=>{const b=document.createElement('button');b.type='button';b.textContent=o.t;b.addEventListener('pointerdown',e=>e.stopPropagation());b.addEventListener('click',()=>{if(!G.menu)return;G.menu.sel=i;menuPick()});it.appendChild(b)});
 $('mhelp').textContent=m.help||'';it.classList.toggle('c2',m.items.length>6);it.classList.toggle('c3',m.items.length>14);markMenu();sfx.menu();fitMenu()}
function fitMenu(){const el=$('menu');let w=$('mwrap');if(!w){w=document.createElement('div');w.id='mwrap';while(el.firstChild)w.appendChild(el.firstChild);el.appendChild(w)}
 if(G.menu?.atlas){G.menu.atlas.resize();return}
 if(el.classList.contains('title')){w.style.transform='';return}const r=el.getBoundingClientRect();
 if(G.menu?.training){fitBox(w,r.width*.99,r.height*.93,r);return}
 fitBox(w,r.width*.94,r.height*.92)}
addEventListener('resize',()=>{if(G.menu)fitMenu();if(INV.on)renderInv()});
function markMenu(){if(!G.menu)return;[...$('mitems').children].forEach((b,i)=>b.classList.toggle('on',i===G.menu.sel))}
function menuTap(){}
function menuPick(){const m=G.menu;if(!m)return;const it=m.items[m.sel];G.menu=null;$('menu').hidden=true;sfx.ok();it.fn()}
function updMenu(){const m=G.menu;if(!m)return;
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
 if(m.guide&&(inp.p('left')||inp.p('right'))){m.shift(inp.p('left')?-1:1);return}if(inp.p('up')){m.sel=(m.sel+m.items.length-1)%m.items.length;markMenu();sfx.menu()}if(inp.p('down')){m.sel=(m.sel+1)%m.items.length;markMenu();sfx.menu()}if(inp.p('atk')){inp.eat('atk');menuPick()}if(inp.p('skip')&&m.back){inp.eat('skip');menuPick.call(null,m.sel=m.title==='PAUSA'?0:m.items.length-1)}}
function closeMenu(){G.menu=null;$('menu').hidden=true}
function gallery(back){const text=[];MEMS.forEach((m,i)=>text.push(G.col.mem.includes(i)?{t:'Memória · '+Promessa.lembranca(i).t,x:Promessa.lembranca(i).x}:{t:'Memória · ???',x:'Ainda não encontrada.'}));CODEX.filter(c=>!c.req||(G.prog&&G.prog[c.req])).forEach(c=>{const g=c.pg!=null&&G.col.pages.includes(c.pg);text.push({t:'Códice · '+c.t,x:c.x+(g?' — Conto de Ninar: '+PAGES[c.pg].x:'')})});
 openMenu({title:'MEMÓRIAS E CÓDICE',sub:'',text,items:[{t:'VOLTAR',fn:back}],back:true})}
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
function pause(){if(G.name==='cidade'||G.name==='visita')return Cidade.map();if(G.tutDone||INV.on||G.menu||G.name==='title'||G.name==='prologue')return;G.paused=true;openMenu({title:'PAUSA',sub:'',items:[{t:'CONTINUAR',fn:()=>{G.paused=false}},...(!G.cut&&(Manha.active()&&!G.scene.blackout&&!G.scene.escape2B||G.scene.crise)?[{t:'MAPA',fn:()=>Guia.open()}]:[]),...(!G.cut&&['apt','river','campus','dogen','arcade','scramble','street','school','classroom','studio','corridor','schoolLoop','yard','epi'].includes(G.name)||(!G.cut&&G.name==='room'&&G.scene.R?.from)?[{t:'MISSÕES',fn:shibuyaJournal}]:[]),...(G.scene?.trilha&&!G.cut?[{t:'MAPA DA REGIÃO',fn:()=>ROTAS.open(G.scene)},{t:'MISSÕES',fn:()=>ROTAS.journal(G.scene)}]:[]),...(G.cut||dlg.on||['a3kaiser','a3estein'].includes(G.name)?[]:[{t:'INVENTÁRIO',fn:()=>{G.paused=false;openInv()}}]),{t:'MEMÓRIAS E CÓDICE',fn:()=>gallery(()=>{G.paused=false;pause()})},{t:'SOM: '+(A.on?'LIGADO':'DESLIGADO'),fn:()=>{A.mute();G.paused=false;pause()}},{t:'GRÁFICOS',fn:()=>qualMenu(()=>{G.paused=false;pause()})},{t:'TÍTULO',fn:()=>{G.paused=false;go('title')}}],back:true})}

/* ---------- HUD (DOM) ---------- */
const UIc={};const setT=(id,t)=>{if(UIc[id]!==t){UIc[id]=t;$(id).textContent=t}};const setW=(el,v)=>{const k=el.id||el.parentNode.id;const w=(clamp(v,0,1)*100).toFixed(1)+'%';if(UIc['w'+k]!==w){UIc['w'+k]=w;el.style.width=w}};
function inBedroomIntro(){return G.name==='apt'&&G.scene.inBed}
function hideOverlay(){
 const sc=G.scene;
 if(Casos.measuring)return false;
 if(G.name==='campus'&&sc.game||G.name==='school'&&sc.bread)return false;
 if(G.name==='yard'&&(sc.protecting||sc.voto&&!sc.voto.done)||G.name==='epi'&&sc.rising)return false;
 return PANEL?.mode==='overlay'&&((G.cut&&!QTE&&!G.menu)||CINE&&!QTE||G.name==='a3epitafio'||G.name==='a3goldweek'||(G.name==='a3kaiser'&&G.cut)||inBedroomIntro()||!!STAGE.sideSpeaker())}
function syncSpeaker(){
 const who=STAGE.sideSpeaker(),face=$('speaker'),ui=$('ui');
 ui.classList.toggle('hasSpeaker',!!who);
 ui.classList.toggle('reading',!!dlg.on);
 ui.classList.toggle('dueling',G.name==='a3kaiser'&&PANEL?.mode!=='panel');
 const rescue=G.name==='yard'&&(G.scene.protecting||G.scene.voto&&!G.scene.voto.done);
 ui.classList.toggle('watching',!!(G.cut&&!Casos.measuring&&!rescue&&!QTE&&!WP&&!G.scene?.game&&!G.menu&&G.name!=='prologue'&&G.name!=='title'));
 ui.classList.toggle('measuring',Casos.measuring);
 ui.classList.toggle('inspecting',!!(G.menu||INV.on||SHOP.on));
 ui.classList.toggle('waking',!!inBedroomIntro());
 face.hidden=true;
 return !!who
}
function syncUI(){MUS.update(!!dlg.on);const side=syncSpeaker(),showHud=!side&&G.hud&&!CINE&&G.fade<.5,cl=!!G.climax,ui=$('ui');$('hud').hidden=!showHud;
 if(showHud&&P)$('hud').style.opacity=P.x-cam.x<113&&P.y-cam.y<72&&!P.hidden?'.28':'';ui.classList.toggle('climax',cl);
 if(SHOP.on)FACES.show($('spf'),SHOPS[SHOP.id].who,'smile');
 if(showHud){if(!cl){
  FACES.show($('pf'),FACES.hero(),FACES.mood(),portraitV('hakkai'));
  const nb=document.querySelector('#hud .hnm b'),nm=P.id==='estein'?'ESTEIN':'SHIN HAKKAI';
  if(nb&&nb.textContent!==nm)nb.textContent=nm;
  setT('hlv',P.id==='estein'?'ZEUS':'NV '+progView().lv)
 }
  /* só o que importa agora: fora de combate, só a vida; em combate, vida + Tensão + Risco; no Modo Clímax, vida + um estado */
  const combat=!!(G.scene&&G.scene.combat),showTen=cl?G.climaxBar!=='risk':(combat||P.ten>0),showRisk=cl?G.climaxBar==='risk':combat&&(P.risk>1||P.ten>=30);
  $('rten').hidden=!showTen;$('rrk').hidden=!showRisk;
  const hp=$('bhp');hp.style.width=Math.min(100,60+P.hpMax*.4)+'%';setT('hhpn',Math.ceil(P.hp)+'/'+P.hpMax);{const k=P.hp/P.hpMax;UIc.gh=UIc.gh==null||k>UIc.gh?k:(UIc.ghD>0?(UIc.ghD--,UIc.gh):Math.max(k,UIc.gh-.012));if(k<UIc.ghK)UIc.ghD=18;UIc.ghK=k;$('bhpg').style.width=(UIc.gh*100).toFixed(1)+'%'}$('bxp').style.width=Math.round(progView().xpK*100)+'%';hp.classList.toggle('low',P.hp<30);setW(hp.querySelector('i'),P.hp/P.hpMax);setW($('bten').firstChild,P.ten/100);$('bten').classList.toggle('v',!!(P.necro||P.eyesV||cl));setT('lten',G.name==='yard'&&G.scene.phase===4?Math.floor(P.ten)+' / 100':G.tenLabel||'');
  setW($('brk').firstChild,P.risk/100);{const can=P.ten>=30&&combat&&!G.cut,nx=Math.min(100,P.risk+24),danger=can&&P.risk+24>=100||P.risk>=76,b=$('brk').querySelector('b');$('brk').classList.toggle('cost',can);$('brk').classList.toggle('danger',danger);if(can){b.style.left=P.risk+'%';b.style.width=(nx-P.risk)+'%'}else{b.style.width='0'}}}
 {const bb=!side&&G.bossBar&&!CINE&&G.fade<.5?G.bossBar():null;$('bossbar').hidden=!bb;if(bb){setT('bbn',bb.n);setW($('bbb').querySelector('i'),Math.max(0,bb.hp/bb.max));{const k=Math.max(0,bb.hp/bb.max);UIc.bg=UIc.bg==null||k>UIc.bg?k:(UIc.bgD>0?(UIc.bgD--,UIc.bg):Math.max(k,UIc.bg-.008));if(k<UIc.bgK)UIc.bgD=20;UIc.bgK=k;$('bbg').style.width=(UIc.bg*100).toFixed(1)+'%'}$('bbb').classList.toggle('low',bb.hp/bb.max<.3)}}
 const nb=G.npcBar&&!CINE&&!cl?G.npcBar():null;$('npc').hidden=nb==null;if(nb!=null){$('npc').style.top=($('hud').offsetHeight+($('hud').offsetTop||0)+8)+'px';setW($('npc').querySelector('i'),nb/100)}
 const o=CINE||G.menu||cl||G.scene?.paper?'':Manha.active()&&!G.cut?Guia.hud():G.scene?.crise?Guia.fireHud():OBJ;setT('obj',o);const narrow=VIEW.w<300;$('obj').classList.toggle('wide',narrow);const skill=$('hsk'),climate=$('aeh');
 if(narrow&&showHud){
  const hudEnd=$('hud').offsetTop+$('hud').offsetHeight+6;
  const extra=Math.max($('npc').hidden?0:$('npc').offsetHeight+6,skill?.offsetHeight?skill.offsetHeight+4:0);
  $('obj').style.top=(hudEnd+extra)+'px'
 }else $('obj').style.top='';
 if(climate)climate.style.top=showHud&&o&&!climate.hidden?($('obj').offsetTop+$('obj').offsetHeight+3)+'px':'';
 setT('hint',dlg.on||G.menu||CINE||cl?'':HINT);ui.classList.toggle('bossOn',!$('bossbar').hidden);
 if(QTE&&!cl){$('qte').hidden=false;setT('qte-a',QTE.a);setT('qte-b',QTE.b)}else $('qte').hidden=true;
 $('bskip').hidden=G.name!=='prologue';const nm=G.name==='title'||G.name==='prologue'||!!G.menu;$('bmenu').hidden=nm;$('binv').hidden=['a3kaiser','a3estein'].includes(G.name)||G.cut||dlg.on||G.paused||nm||INV.on||(!G.hud&&(!Manha.active()||G.cut))}

/* ---------- controles de toque em pixel art ---------- */
const CTLC={};
function ctlBase(r){const k='b'+r;if(CTLC[k])return CTLC[k];const s=r*2+6,pb=new PB(s,s),m=new MK(s,s);m.ell(s/2,s/2,r+.5,r+.5);paint(pb,m,RMP('#4a4064','#2e2846','#1c182c','#0c0a14'),{deep:true});const i=new MK(s,s);i.ell(s/2,s/2,r*.72,r*.72);paint(pb,i,RMP('#1a1628','#221c34','#3a3254','#4a4068'),{nohi:true});
 for(const[dx,dy]of[[0,-1],[0,1],[-1,0],[1,0]]){const ax=s/2+dx*r*.84,ay=s/2+dy*r*.84,t=new MK(s,s);t.poly([[ax+dx*2.4,ay+dy*2.4],[ax-dy*2.6-dx*1.2,ay+dx*2.6-dy*1.2],[ax+dy*2.6-dx*1.2,ay-dx*2.6-dy*1.2]]);fill(pb,t,PK('#8a7cc8'))}outline(pb);return CTLC[k]=pb.canvas()}
function ctlKnob(r){const k='k'+r;if(CTLC[k])return CTLC[k];const s=r*2+6,pb=new PB(s,s),m=new MK(s,s);m.ell(s/2,s/2,r,r);paint(pb,m,RMP('#d8c8ff','#8a6ae0','#5a3ab0','#2a1a60'),{deep:true});outline(pb);return CTLC[k]=pb.canvas()}
const BTNS={atk:['#ff8a8a','#d8324a','#8a1a2a','#4a0a14'],dash:['#9ad0ff','#3a7ad8','#1e4a8a','#0e2448'],pulse:['#e8b4ff','#9a4ae0','#5e2a9a','#2e104e'],guard:['#c8c8d8','#6a6a82','#40405a','#1e1e2e']};
function ctlBtn(a,r,on){const k=a+r+on;if(CTLC[k])return CTLC[k];const s=r*2+6,pb=new PB(s,s),m=new MK(s,s),c=s/2;m.ell(c,c+(on?1:0),r,r);const R=BTNS[a];paint(pb,m,on?dkR(RMP(...R),.8):RMP(...R),{deep:true});
 if(!on){const sh=new MK(s,s);sh.ell(c,c+1.5,r,r);sh.sub(m);fill(pb,sh,PK('#0c0a14'))}const q=Math.max(1,Math.round(r/9)),W2=PK('#ffffff'),ic=new MK(s,s),o=on?1:0;
 if(a==='atk'){ic.rect(c-3*q,c-2*q+o,6*q,5*q);ic.rect(c-3*q,c-4*q+o,2*q,2*q);ic.rect(c-1*q,c-4*q+o,2*q,2*q);ic.rect(c+1*q,c-4*q+o,2*q,2*q);ic.rect(c-5*q,c-1*q+o,2*q,3*q)}
 if(a==='dash'){for(let i=0;i<3;i++)ic.rect(c-5*q+i*q,c-3*q+i*2*q+o,4*q-i*q,q);ic.poly([[c+q,c-3*q+o],[c+5*q,c+o],[c+q,c+3*q+o]])}
 if(a==='pulse'){ic.ell(c,c+o,4.4*q,4.4*q);const i2=new MK(s,s);i2.ell(c,c+o,2.6*q,2.6*q);ic.sub(i2);ic.ell(c,c+o,1.2*q,1.2*q)}
 if(a==='guard'){ic.poly([[c-4*q,c-4*q+o],[c+4*q,c-4*q+o],[c+4*q,c+o],[c,c+5*q+o],[c-4*q,c+o]])}
 fill(pb,ic,W2);ic.each((x,y)=>{if(!ic.has(x,y+1))pb.set(x,y+1,dk(PK(R[2]),.7))});outline(pb);return CTLC[k]=pb.canvas()}
const CAP={atk:'GOLPE',dash:'ESQUIVA',pulse:'PULSO',guard:'GUARDA'};
function drawControls(){screenBegin();if(hideOverlay())return;
 if(PANEL&&PANEL.mode==='panel'){const{y,h}=PANEL;const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#241e34');g.addColorStop(1,'#120e1c');ctx.fillStyle=g;ctx.fillRect(0,y,W,h);ctx.fillStyle='#3a3254';ctx.fillRect(0,y,W,1);ctx.fillStyle='#0a0812';ctx.fillRect(0,y+1,W,2);
  for(let i=0;i<W;i+=4)for(let j=y+6;j<y+h;j+=4)if(((i+j)>>2)%5===0){ctx.fillStyle='rgba(255,255,255,.025)';ctx.fillRect(i,j,1,1)}
  for(const[sx,sy]of[[5,y+7],[W-7,y+7]]){ctx.fillStyle='#0c0a14';ctx.fillRect(sx-1,sy-1,3,3);ctx.fillStyle='#4a4064';ctx.fillRect(sx,sy,1,1)}}
 const show=PANEL&&(PANEL.mode==='panel'||!G.menu);if(show&&CTRL.stick){const st=CTRL.stick,a=PANEL.mode==='overlay'?overlayAlpha(.55):1;ctx.globalAlpha=a;const b=ctlBase(st.r);ctx.drawImage(b,Math.round(st.cx-b.width/2),Math.round(st.cy-b.height/2));const kr=Math.round(st.r*.46),k=ctlKnob(kr);ctx.drawImage(k,Math.round(st.cx+stickV.x*st.r*.55-k.width/2),Math.round(st.cy+stickV.y*st.r*.55-k.height/2));
  for(const bt of CTRL.btns){if(Casos.measuring&&bt.a==='pulse')continue;const on=inp.h(bt.a),im=ctlBtn(bt.a,bt.r,on);ctx.drawImage(im,Math.round(bt.x-im.width/2),Math.round(bt.y-im.height/2))}ctx.globalAlpha=1}}
function overlayAlpha(base){
 if(!P||P.hidden||!G.scene?.mapW)return base;
 const a=G.name==='a3kaiser'?G.scene.l:P;if(!a)return base;const x=a.x-cam.x,y=a.y-cam.y-13;
 const clearance=Math.min(dist(x,y,CTRL.stick.cx,CTRL.stick.cy)-CTRL.stick.r,
  ...CTRL.btns.map(b=>dist(x,y,b.x,b.y)-b.r));
 return lerp(.13,base,clamp((clearance-8)/34,0,1));
}
function onLayout(){const caps=$('caps');caps.innerHTML='';for(const bt of CTRL.btns){const sp=document.createElement('span');sp.dataset.a=bt.a;sp.textContent=CAP[bt.a];sp.style.left=bt.x*S+'px';sp.style.top=(bt.y+bt.r+2)*S+'px';if(PANEL&&PANEL.mode==='overlay')sp.style.display='none';caps.appendChild(sp)}
 const sb=$('sbtn');if(PANEL&&PANEL.mode==='panel'){sb.style.left='50%';sb.style.transform='translateX(-50%)';sb.style.top=(parseFloat(cv.style.top)+PANEL.y*S+7)+'px';sb.style.right='';sb.style.bottom=''}else{sb.style.left='';sb.style.transform='';sb.style.bottom='';sb.style.top=(parseFloat(cv.style.top)+4*S+SA.t)+'px';sb.style.right=(4*S+SA.r+parseFloat(cv.style.left))+'px';
 if(PANEL?.mode==='lateral'){sb.style.left=(parseFloat(cv.style.left)+(W-VIEW.x/2-SA.r/S*.35)*S)+'px';sb.style.right='';sb.style.transform='translateX(-50%)'}}
 document.documentElement.style.setProperty('--obt',PANEL&&PANEL.mode==='panel'?'0px':(sb.offsetHeight+6)+'px')}
function updCaps(){
 const tour=G.name==='cidade'||G.name==='visita';
 const dash=$('caps').querySelector('[data-a=dash]');
 const labelDash=Casos.measuring||G.scene?.shot?'SAIR':tour?'CORRER':CAP.dash;
 if(dash&&dash.textContent!==labelDash)dash.textContent=labelDash;
 const skill=$('caps').querySelector('[data-a=pulse]');
 if(skill){
  const label=Casos.measuring?'':tour||Planta.shortcut()?'MAPA':G.name==='yard'&&G.scene.phase===4?'ESFERA · '+Esfera.cost:G.name==='a3kaiser'?(G.scene.l?.power?'GELO':'ZERO'):CAP.pulse;
  if(skill.textContent!==label)skill.textContent=label
 }
 const sp=$('caps').querySelector('[data-a=atk]');if(sp){const t=G.scene&&G.scene.combat?'GOLPE':'AÇÃO';if(sp.textContent!==t)sp.textContent=t}}

/* ---------- início ---------- */
/* ---------- laço ---------- */
function step(){if(!G.paused)G.t++;captureActions();if(!G.paused)updDlg();updMenu();updInv();if(G.tutDone&&!$('tut').hidden&&++G.tutT>40&&(inp.p('atk')||inp.p('dash')||inp.p('skip'))){inp.eat('atk');inp.eat('skip');const d=G.tutDone;G.tutDone=null;d()}
 if(inp.p('mute'))A.mute();if(inp.p('skip')&&!G.paused&&!G.menu&&!INV.on&&G.name!=='prologue'&&G.name!=='title'){inp.eat('skip');pause()}
 if(G.paused){inp.clear();return}
 if(inp.p('pulse')&&Planta.shortcut()){inp.eat('pulse');Planta.open();inp.clear();return}
 if(G.hitstop>0){G.hitstop=Math.min(6,G.hitstop)-1;updFxPts();inp.clear();return}
 if(G.slow>0){G.slow--;if(G.slow&1){updFxPts();inp.clear();return}}
 for(let i=0;i<waiters.length;i++){const w=waiters[i];let done=false;if(w.c)done=w.c();else{w.tick&&w.tick();done=--w.t<=0}if(done){waiters.splice(i--,1);w.r()}}
 G.scene&&G.scene.update();MeiryoVida.tick();stepDepartures(G.scene);updCine();zoomStep();updFxPts();if(G.sh.t>0)G.sh.t--;if(G.flash){G.flash.a*=.9;if(G.flash.a<.02)G.flash=null}inp.clear()}
function render(){if(G.menu?.atlas){G.menu.atlas.frame();return}POST.begin();screenBegin();ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);ctx.save();ctx.beginPath();ctx.rect(VIEW.x,VIEW.y,VIEW.w,VIEW.h);ctx.clip();
 if(!G.scene?.vista||!CINE||CINE.t<CINE.fade||CINE.outT){
  G.scene&&G.scene.draw();MeiryoVida.draw();
  if(G.scene&&!G.scene.ownBlack&&!G.scene.noBlack&&!ART.hasCliffs(G.scene))blackOut(G.scene);
  RELICS.border(G.scene);applyZoom()
 }
 renderCine();ART.finish();STAGE.framing();viewBegin();if(G.name==='yard')Quadra.overlay(G.scene);if(G.name==='a3kaiser'&&G.scene.result!=='complete')COROA.overlay(G.scene);if(inBedroomIntro())G.scene.eyelids();if(G.slow>0){ctx.fillStyle='rgba(120,200,255,.06)';ctx.fillRect(0,0,VIEW.w,VIEW.h)}if(G.flash){ctx.globalAlpha=G.flash.a;ctx.fillStyle=G.flash.c;ctx.fillRect(0,0,VIEW.w,VIEW.h)}if(G.fade>0){ctx.globalAlpha=clamp(G.fade,0,1);ctx.fillStyle='#000';ctx.fillRect(0,0,VIEW.w,VIEW.h)}ctx.globalAlpha=1;
 ctx.restore();Lente.finish();PERF.volumes();POST.frame();drawControls();syncUI();updCaps();PERF.draw()}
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
(function boot(){layout();addEventListener('resize',()=>setTimeout(layout,50));if(window.visualViewport)visualViewport.addEventListener('resize',()=>setTimeout(layout,50));
 const f=frameCanvas('ui').toDataURL(),fd=frameCanvas('dark').toDataURL(),fg=frameCanvas('gold').toDataURL();document.documentElement.style.setProperty('--frame',`url(${f})`);document.documentElement.style.setProperty('--frameD',`url(${fd})`);document.documentElement.style.setProperty('--frameG',`url(${fg})`);
 $('bdev').addEventListener('click',e=>{e.currentTarget.blur();if(G.menu)closeMenu();devMenu()});$('binv').addEventListener('click',e=>{A.init();if(INV.on)closeInv();else openInv();e.currentTarget.blur()});$('bskip').addEventListener('click',e=>{tapKey('skip');e.currentTarget.blur()});$('bmenu').addEventListener('click',e=>{A.init();pause();e.currentTarget.blur()});
 const de=document.documentElement,canFS=!!(de.requestFullscreen||de.webkitRequestFullscreen);$('bfull').hidden=!canFS;$('bfull').addEventListener('click',e=>{e.currentTarget.blur();try{const p=document.fullscreenElement?(document.exitFullscreen||document.webkitExitFullscreen).call(document):(de.requestFullscreen||de.webkitRequestFullscreen).call(de);if(p&&p.then)p.then(()=>{try{screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(()=>{})}catch(_){}setTimeout(layout,200)}).catch(()=>{})}catch(_){}});
 buildIcons();$('pf').addEventListener('click',()=>openInv());
 POST.setQ(QL,true);texInit();propsInit();buildRoom();buildStreet();buildAlley();buildArena();buildWorld2();dragonInit();carsInit();enemySprites();for(const v of Object.values(ESPR))if(Array.isArray(v))v.forEach(ART.relief);newPlayer();G.stats=newStats();c1UseEnv();prewarm();
 const hot=window.claude&&window.claude.hot;if(hot){try{hot.snapshot(()=>({ck:G.ck}))}catch(e){}}
 const go0=d=>{if(d&&d.ck)G.hotCk=d.ck;go('title');requestAnimationFrame(frame)};hot&&hot.ready?hot.ready(go0):go0(hot&&hot.data||{})})();
/* ===== controles de toque no mesmo desenho do HUD (placas chanfradas, aro dourado) ===== */
const CTLA={atk:'#ff6a5a',dash:'#6ac8ff',pulse:'#c08aff',guard:'#c8ccd8'};
function octo(m,c,r){const k=r*.42;m.poly([[c-k,c-r],[c+k,c-r],[c+r,c-k],[c+r,c+k],[c+k,c+r],[c-k,c+r],[c-r,c+k],[c-r,c-k]])}
ctlBase=function(r){const k='B'+r;if(CTLC[k])return CTLC[k];const s=r*2+6,c=s/2,pb=new PB(s,s),o=new MK(s,s);o.ell(c,c,r+.5,r+.5);paint(pb,o,RMP('#fff0b0','#f3c96b','#a8742a','#5a3a10'));
 const i=new MK(s,s);i.ell(c,c,r-1.2,r-1.2);paint(pb,i,RMP('#2a2044','#1a1230','#120c22','#0a0716'),{nohi:true});
 const v=new MK(s,s);v.ell(c,c,r*.56,r*.56);const v2=new MK(s,s);v2.ell(c,c,r*.56-1,r*.56-1);v.sub(v2);fill(pb,v,PK('#4a2e7a'));
 for(const[dx,dy]of[[0,-1],[1,0],[0,1],[-1,0]]){const d=new MK(s,s),x=c+dx*r*.8,y=c+dy*r*.8;d.poly([[x,y-2],[x+2,y],[x,y+2],[x-2,y]]);fill(pb,d,PK('#f3c96b'))}
 outline(pb);return CTLC[k]=pb.canvas()};
ctlKnob=function(r){const k='K'+r;if(CTLC[k])return CTLC[k];const s=r*2+6,c=s/2,pb=new PB(s,s),o=new MK(s,s);octo(o,c,r);paint(pb,o,RMP('#fff0b0','#f3c96b','#a8742a','#5a3a10'),{deep:true});
 const i=new MK(s,s);octo(i,c,r-1.6);paint(pb,i,RMP('#3a2a60','#241a40','#160f2a','#0c0818'),{nohi:true});
 const g=new MK(s,s);g.poly([[c,c-r*.42],[c+r*.42,c],[c,c+r*.42],[c-r*.42,c]]);paint(pb,g,RMP('#f2d8ff','#b77cff','#6a2ab0','#2e0a54'));outline(pb);return CTLC[k]=pb.canvas()};
ctlBtn=function(a,r,on){const key='N'+a+r+on;if(CTLC[key])return CTLC[key];const s=r*2+6,c=s/2,pb=new PB(s,s),o=new MK(s,s),y0=on?1:0;
 if(!on){const sh=new MK(s,s);octo(sh,c,r);sh.each((x,y)=>{if(y+2<s)pb.set(x,y+2,PK('#05030a'))})}
 const m=new MK(s,s);octo(m,c+0,r);paint(pb,m,RMP('#fff0b0','#f3c96b','#a8742a','#5a3a10'));
 const i=new MK(s,s);octo(i,c,r-1.5);paint(pb,i,on?RMP('#fff0b0','#f3c96b','#c98d2e','#8a5a14'):RMP('#2e2250','#1e1638','#140e28','#0c0818'),{nohi:!on});
 const ac=new MK(s,s);ac.rect(Math.round(c-r*.36),Math.round(c+r*.62),Math.round(r*.72),1);fill(pb,ac,PK(CTLA[a]));
 const q=Math.max(1,Math.round(r/9)),ic=new MK(s,s),cc=c,oy=y0;
 if(a==='atk'){ic.rect(cc-3*q,cc-2*q+oy,6*q,5*q);ic.rect(cc-3*q,cc-4*q+oy,2*q,2*q);ic.rect(cc-1*q,cc-4*q+oy,2*q,2*q);ic.rect(cc+1*q,cc-4*q+oy,2*q,2*q);ic.rect(cc-5*q,cc-1*q+oy,2*q,3*q)}
 if(a==='dash'){for(let k=0;k<3;k++)ic.rect(cc-5*q+k*q,cc-3*q+k*2*q+oy,4*q-k*q,q);ic.poly([[cc+q,cc-3*q+oy],[cc+5*q,cc+oy],[cc+q,cc+3*q+oy]])}
 if(a==='pulse'){ic.ell(cc,cc+oy,4.4*q,4.4*q);const i2=new MK(s,s);i2.ell(cc,cc+oy,2.6*q,2.6*q);ic.sub(i2);ic.ell(cc,cc+oy,1.2*q,1.2*q)}
 if(a==='guard'){ic.poly([[cc-4*q,cc-4*q+oy],[cc+4*q,cc-4*q+oy],[cc+4*q,cc+oy],[cc,cc+5*q+oy],[cc-4*q,cc+oy]])}
 ic.each((x,y)=>{if(!ic.has(x,y+1))pb.set(x,y+1,PK(on?'#fff0b0':'#05030a'))});fill(pb,ic,PK(on?'#1a0e04':'#f3c96b'));outline(pb);return CTLC[key]=pb.canvas()};
drawControls=function(){screenBegin();if(hideOverlay())return;
 if(PANEL?.mode==='lateral'){
  const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#182038');g.addColorStop(1,'#0b0e20');ctx.fillStyle=g;
  ctx.fillRect(0,0,VIEW.x,H);ctx.fillRect(W-VIEW.x,0,VIEW.x,H);
  for(const x of [VIEW.x-1,W-VIEW.x]){
   ctx.fillStyle='#534253';ctx.fillRect(x,0,1,H);ctx.fillStyle='#f8c784';
   for(const y of [7,H-12])ctx.fillRect(x,y,1,5)
  }
 }
 if(PANEL&&PANEL.mode==='panel'){const{y,h}=PANEL;const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#140c26');g.addColorStop(.5,'#0c0818');g.addColorStop(1,'#07050d');ctx.fillStyle=g;ctx.fillRect(0,y,W,h);
  const gl=ctx.createLinearGradient(0,0,W,0);gl.addColorStop(0,'rgba(243,201,107,0)');gl.addColorStop(.5,'#f3c96b');gl.addColorStop(1,'rgba(243,201,107,0)');ctx.fillStyle=gl;ctx.fillRect(0,y,W,1);
  const gv=ctx.createLinearGradient(0,0,W,0);gv.addColorStop(0,'rgba(183,124,255,0)');gv.addColorStop(.5,'rgba(183,124,255,.7)');gv.addColorStop(1,'rgba(183,124,255,0)');ctx.fillStyle=gv;ctx.fillRect(0,y+2,W,1);
  for(const sx of[6,W-7]){ctx.fillStyle='#f3c96b';ctx.fillRect(sx-1,y+6,3,1);ctx.fillRect(sx,y+5,1,3);ctx.fillStyle='#5a3a10';ctx.fillRect(sx,y+9,1,1)}
  ctx.globalAlpha=.06;ctx.fillStyle='#b77cff';for(let i=0;i<W;i+=6)for(let j=y+8;j<y+h;j+=6)if(((i+j)/6|0)%4===0)ctx.fillRect(i,j,1,1);ctx.globalAlpha=1}
 const show=PANEL&&(PANEL.mode==='panel'||!G.menu);if(show&&CTRL.stick){const st=CTRL.stick,a=PANEL.mode==='overlay'?overlayAlpha(.62):1;ctx.globalAlpha=a;const b=ctlBase(st.r);ctx.drawImage(b,Math.round(st.cx-b.width/2),Math.round(st.cy-b.height/2));const kr=Math.round(st.r*.44),k=ctlKnob(kr);ctx.drawImage(k,Math.round(st.cx+stickV.x*st.r*.55-k.width/2),Math.round(st.cy+stickV.y*st.r*.55-k.height/2));
  for(const bt of CTRL.btns){if(Casos.measuring&&bt.a==='pulse')continue;const on=inp.h(bt.a),im=ctlBtn(bt.a,bt.r,on);ctx.drawImage(im,Math.round(bt.x-im.width/2),Math.round(bt.y-im.height/2)+(on?1:0));
   if(bt.a==='pulse'&&P&&G.name==='yard'&&G.scene.phase===4){
    const color=P.ten>=Esfera.cost&&!P.skillCd?'#b8ffff':'#efa1b7',X=Math.round(bt.x),Y=Math.round(bt.y+bt.r*.58);
    ctx.fillStyle='#25102f';ctx.fillRect(X-8,Y-1,17,10);text(''+Esfera.cost,X,Y,color,1,'c')
   }
  }ctx.globalAlpha=1}};

