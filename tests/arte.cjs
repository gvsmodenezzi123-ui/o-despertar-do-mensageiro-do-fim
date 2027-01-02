// Na raiz do projeto, com Node 22+
// npm install --no-save --package-lock=false @napi-rs/canvas@0.1.100
// node tests/arte.cjs
// FRAMES=/tmp/quadros node tests/arte.cjs  (salva PNGs opcionais)
// Canvas 2D real, DOM e armazenamento simulados. Não acessa saves do jogador.
if(!process.argv[2]){
 for(const mode of ['desktop','phone','land']){
  require('child_process').execFileSync(process.execPath,[__filename,mode],{stdio:'inherit'})
 }
 process.exit(0)
}
const ready=[];
const fs=require('fs'),vm=require('vm');process.chdir(require('path').join(__dirname,'..'))
const noop=()=>{},els={},data={},el=()=>new Proxy({children:[],style:{setProperty:noop,getPropertyValue:()=>''},classList:{toggle:noop,add:noop,remove:noop,contains:()=>false},dataset:{},getContext:s=>s==='2d'?el():null,querySelector:el,querySelectorAll:()=>[],appendChild(b){this.children.push(b)},getBoundingClientRect:()=>({width:400,height:240}),clientWidth:400,clientHeight:240,offsetWidth:20,offsetHeight:20,createLinearGradient:el,createRadialGradient:el,measureText:s=>({width:s.length*6}),firstChild:null,set innerHTML(html){this._html=html;if(this.id==='hcx')this.firstChild=html?el():null},get innerHTML(){return this._html},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4).fill(255)}),createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)})},{get:(a,k)=>k in a?a[k]:['parentNode','firstElementChild'].includes(k)?el():noop})
Object.assign(global,{location:{search:""},window:global,innerWidth:1280,innerHeight:720,matchMedia:()=>({matches:false}),getComputedStyle:()=>({fontSize:'12px'}),document:Object.assign(el(),{documentElement:el(),head:el(),body:el(),getElementById:k=>els[k]??=Object.assign(el(),{firstChild:k==='menu'?null:el()}),createElement:el}),localStorage:{setItem:(k,v)=>data[k]=v,getItem:k=>data[k],removeItem:k=>delete data[k]},addEventListener:(ev,f)=>{if(ev==='DOMContentLoaded')ready.push(f)},requestAnimationFrame:noop})
const {createCanvas,Image,ImageData}=require('@napi-rs/canvas')
const raw=document.createElement,byId=document.getElementById
function surface(w=300,h=150){
 const c=createCanvas(w,h);c.style=el().style;c.addEventListener=noop;c.setAttribute=noop;c.classList=el().classList;c.getBoundingClientRect=el().getBoundingClientRect
 const get=c.getContext.bind(c); c.getContext=(s,...a)=>s==='2d'?get(s,...a):null
 return c
}
document.createElement=k=>k==='canvas'?surface():raw()
document.getElementById=k=>['cv','spc','pf','speaker'].includes(k)?(els[k]??=surface(36,36)):byId(k)
global.Path2D=require('@napi-rs/canvas').Path2D;global.Image=Image;global.ImageData=ImageData
global.saveFrame=(name,c)=>{
 if(process.env.FRAMES){
  const dir=require('path').resolve(process.env.FRAMES,process.argv[2])
  fs.mkdirSync(dir,{recursive:true})
  fs.writeFileSync(dir+'/'+name+'.png',c.toBuffer('image/png'))
 }
}
global.requestIdleCallback=f=>setTimeout(()=>f({timeRemaining:()=>8}),500)
if(process.argv[2]!=="desktop"){innerWidth=process.argv[2]=='land'?844:390;innerHeight=process.argv[2]=='land'?390:844;matchMedia=x=>({matches:x.includes('coarse')})}
let seed=1; Math.random=()=>((seed=seed*16807%2147483647)/2147483647)
global.resetTestSeed=()=>{seed=1}
for(let [,f] of fs.readFileSync('index.html','utf8').matchAll(/script src="([^"]+)"/g))vm.runInThisContext(fs.readFileSync(f.split('?')[0],'utf8'),{filename:f})

setTimeout(()=>{
 ready.forEach(f=>f())
 if(process.env.TEST_PSICO)return vm.runInThisContext(fs.readFileSync('tests/psico.cjs','utf8'),{filename:'tests/psico.cjs'})
 if(process.env.TEST_ETAPA2)return vm.runInThisContext(fs.readFileSync('tests/etapa2.cjs','utf8'),{filename:'tests/etapa2.cjs'})
 if(process.env.TEST_MEIRYO)return vm.runInThisContext(fs.readFileSync('tests/meiryo.cjs','utf8'),{filename:'tests/meiryo.cjs'})
 if(process.env.TEST_MAPA)return vm.runInThisContext(fs.readFileSync('tests/mapa.cjs','utf8'),{filename:'tests/mapa.cjs'})
 if(process.env.TEST_VIDA)return vm.runInThisContext(fs.readFileSync('tests/vida.cjs','utf8'),{filename:'tests/vida.cjs'})
 if(process.env.TEST_CIDADE){global.Path2D=require('@napi-rs/canvas').Path2D;return vm.runInThisContext(fs.readFileSync('tests/cidade.cjs','utf8'),{filename:'tests/cidade.cjs'})}
 if(process.env.TEST_MUNDO)return vm.runInThisContext(fs.readFileSync('tests/mundo.cjs','utf8'),{filename:'tests/mundo.cjs'})
 if(process.env.TEST_JOURNEY)return vm.runInThisContext(fs.readFileSync('tests/jornada.cjs','utf8'),{filename:'tests/jornada.cjs'})
 vm.runInThisContext('('+run.toString()+')()').catch(e=>{console.error(e);process.exit(1)})
},800)

async function run(){
devBoot();G.prog=newProg();G.stats=newStats();newPlayer();closeMenu()
go('dogen',{ret:{x:510,y:210}})
await ticks(22)
async function visit(label,name,n=60){
 const d=G.scene.ints.find(i=>i.label===label)
 check(d,'missing '+label)
 P.x=(d.a||d).x;P.y=(d.a||d).y;pressed.atk=true;await ticks(n,true);render()
 check(G.name===name&&!G.cut,label+' -> '+G.name+' / '+G.cut)
}
await visit('Entrar na galeria','arcade');await visit('Sair na rua do café','street',3500)
check(G.prog.seen.hunters,'caçadores')
check(P.x===C1WAY.street[0],'volta à galeria na rua do café')
await visit('Entrar na galeria','arcade');await visit('Sair em Dōgenzaka','dogen')
check(P.x===C1WAY.dogen[0],'volta à galeria no bairro')
await visit('Entrar: Konbini','room');await visit('Sair','dogen')
P.x=961;P.y=226;held.right=true;await ticks(6);held.right=false;await ticks(180,true)
check(G.name==='scramble'&&!G.cut,'acesso pela calçada do bairro')
P.x=637;P.y=120;held.right=true;await ticks(5);held.right=false;await ticks(200,true)
check(G.name==='street'&&!G.cut,'saída nordeste do cruzamento')
await visit('Voltar ao cruzamento','scramble')
await visit('Voltar ao bairro','dogen')
await visit('Entrar na galeria','arcade');await visit('Sair na rua do café','street')
await visit('Entrar: Café','room')
await visit('A mesa do canto','room',160)
await visit('Sair','street')
G.prog.seen.friends=G.prog.seen.promise=1
go('school',{ret:{x:120,y:128}})
await ticks(40)
await visit('Entrar na sala 2-B','classroom',110)
await visit('Voltar ao corredor','school')
await visit('Entrar: ARTES','room')
await visit('Cavalete do canto','room',200)
check(G.prog.talked.afterClass,'memória')
await visit('Sair','school')
await visit('Descer à recepção','campus')
await visit('Voltar à rua do café','street')
check(G.scene.walk&&G.scene.kuro&&G.scene.sleeveDone===2,'amigos')
check(P.x===1385&&P.y>=136&&P.y<148,'volta à calçada do colégio')
held.up=true;await ticks(12);held.up=false;await ticks(160,true)
check(G.name==='campus'&&G.scene.id==='lobby'&&!G.cut,'reentrada pelo portão')
await visit('Voltar à rua do café','street')
pause();shibuyaJournal();check(G.menu.text.length===4,'diário');closeMenu();G.paused=false
G.prog=newProg();G.col={pages:[],mem:[]}
go('school',{ret:{x:560,y:135}});await ticks(40)
await visit('Entrar: ARTES','room')
await visit('Cavalete do canto','room',150)
await visit('Sair','school')
await visit('Descer à recepção','campus')
await visit('Voltar à rua do café','street')
await visit('Entrar: Café','room')
await visit('A mesa do canto','room',200)
check(G.prog.talked.afterClass,'ordem inversa')
go('epi',{});held.right=true;await ticks(900,true);held.right=false
await ticks(1100)
check(G.scene.free&&!G.cut,'ruínas sem limite')
await visit('Relógio do colégio','epi',180)
check(G.scene.free&&G.scene.clock.seen,'relógio')
await visit('Folha chamuscada','epi',150)
check(G.scene.page.got,'página')
P.x=306;P.y=220;pressed.atk=true;await ticks(15)
check(dlg.ch&&!G.scene.depart,'confirmar saída de Meiryo')
pressed.atk=true;await ticks(65)
check(G.scene.depart&&!G.scene.free&&dlg.on,'conversa com Lúcios')
console.log('Shibuya OK')
async function shibuyaPaths(){
 const reset=()=>{devBoot();newPlayer();G.prog=newProg();G.stats=newStats();G.prog.tut=true;G.fade=0;closeMenu()};
 reset();
 go('arcade',{ret:{x:420}});await ticks(25);render();saveFrame('galeria',cv);
 await visit('Rádio · agudo','arcade');
 check(!shibuya().signal.length,'erro no rádio');
 for(const t of ['grave','médio','agudo'])await visit('Rádio · '+t,'arcade',230);
 check(shibuya().radio&&c1Unlocked(),'rádio');
 for(const [id,student] of [['nurse','Ren'],['club','Nao'],['nurse','Ren'],['library','Souta']]){
  go('room',{id,ret:{x:100,y:120}});await ticks(30);
  const it=G.scene.ints.find(i=>i.label==='Falar com '+student);
  P.x=it.a.x;P.y=it.a.y+6;pressed.atk=true;await ticks(260,true);
  check(!G.cut&&!dlg.on,'diálogo '+id);render()
 }
 check(shibuya().map&&shibuya().given,'missões');
 for(const side of ['door','light']){
  if(side==='light')reset();
  go('classroom');await ticks(160,true);
  await visit('Sentar na sua carteira','classroom',1400);
  check(G.scene.blackout,'aula');render();saveFrame('apagao',cv);
  await visit(side==='door'?'Destravar a porta':'Observar a luz','corridor',2400);
  check(shibuya().side===side,'resultado do apagão');if(side==='door')check(shibuya().valve0,'Mori fecha o registro com os rádios');
  await visit('Pegar o cano de ferro','corridor',120);
  check(P.weapon,'cano');
  await visit('Sala 2-B','schoolLoop');
  await visit('Bolsa de atletismo','schoolLoop',90);
  check(c1Gear()==='shoes','equipamento');saveFrame('salaQuebrada',cv);
  await visit('Corredor principal','corridor');
  pressed.dash=true;await ticks(1);check(P.dashCd===18,'recarga reduzida');await ticks(30);
  await visit('Ala B','schoolLoop');
  await visit('Fechar registro 1','schoolLoop');render();saveFrame('registro',cv);
  if(side==='light'){
   await visit('Passagem para a 2-A','schoolLoop',160);
   check(!c1Unlocked(),'porta trancada');
   continue
  }
  await visit('Passagem para a 2-A','corridor',450);
  const sc=G.scene;
  check(sc.en.length===3&&P.x>800,'onda leste isolada');
  sc.en.forEach(e=>killEnemy(sc,e));await ticks(10);
  check(!sc.lockR&&shibuya().cleared.length===1,'onda concluída '+JSON.stringify([sc.lockR,sc.en.length,P.x,P.y,shibuya().cleared,P.dead,G.cut]));
  P.x=921;P.y=120;sc.hitDoor(sc.doors[3],10);await ticks(420,true);
  check(G.prog.haruExit&&sc.partner&&!G.cut&&G.name==='corridor','Haru sem salto');
  await visit('Ala B','schoolLoop');
  check(G.scene.partner,'companhia');
  await visit('Corredor principal','corridor');
  P.x=350;P.y=122;sc.hitDoor(sc.doors[0],10);await ticks(3);
  sc.en.forEach(e=>killEnemy(sc,e));await ticks(94);
  check(progView().saved===1&&!c1Rescue('st1'),'resgate único');
  const snapshot=JSON.parse(JSON.stringify(G.ck));
  reset();G.prog=snapshot.prog;go('corridor',{...snapshot.arg,retry:true});await ticks(25);
  check(sc.doors[0].open&&sc.doors[3].open&&sc.partner&&P.weapon,'retomada de save');
  go('epi');held.right=true;await ticks(980,true);held.right=false;await ticks(290);
  check(G.scene.witnesses.filter(i=>i.a).length===1,'testemunhas');
  await visit('Falar com Ren','epi',230);render();saveFrame('ren',cv);
  check(shibuya().visited.includes('st1'),'reencontro')
 }
 go('yard',{phase:3,retry:true});G.scene.climax();await ticks(520,true);
 check(P.dead,'proteger Haru exige esquiva');
 go('yard',{phase:4,vn:3,retry:true});await ticks(30);
 const sc=G.scene;
 sc.atkLane(false);check(sc.hz.at(-1).tele===58,'presságio');
 D.hp=200;D.cd=1;sc.dragonAI();check(sc.hz.slice(-2).map(h=>h.k).join()==='tail,lane','combinação');
 P.ten=.01;await ticks(2);check(P.dead,'dreno real');
 reset();go('yard',{phase:4,vn:4,retry:true});await ticks(30);
 D.hp=1;P.ten=50;pressed.pulse=true;await ticks(2);
 check(!P.dead&&!sc.finaleOn&&D.hp===1&&sc.sphere,'última esfera ainda em voo');
 await ticks(54);
 check(sc.finaleOn&&!P.dead,'golpe final antes do esgotamento');
 reset();console.log('Rotas de Shibuya, resgates e Voto OK')
}
await shibuyaPaths();
// Usa a mesma chave e o mesmo fluxo de Continuar da tela inicial.
async function morningPaths(){
 localStorage.removeItem(MORNING_SAVE);
 const legacy=JSON.stringify({name:'yard',prog:newProg(),arg:{phase:4}});
 localStorage.setItem('chumon_ck3',legacy);check(readCampaign()?.name==='yard','leitura do save anterior');
 const ck=()=>JSON.parse(localStorage.getItem(MORNING_SAVE));
 const resume=async()=>{start(ck());await ticks(45);check(!G.cut&&!dlg.on,'continuar em '+G.name)};
 start();
 const filmLength=Contos.shots.reduce((sum,shot)=>sum+shot.len,0);
 check(Contos.shots.findIndex(s=>s.line.includes('capa vermelha'))<Contos.shots.findIndex(s=>s.atlas==='nacoes'),'Shin interrompe o conto antes dos povos');
 check(filmLength>3600&&filmLength<6000&&new Set(Contos.shots.map(s=>s.key)).size>=24,'cenas do passado');
 check(Contos.shots.every(s=>!['limiar','retorno','leitura'].includes(s.atlas)&&!/dragão/i.test(s.line)),'prólogo sem antecipar o chefe');
 for(let i=0;i<filmLength+600&&(G.name==='prologue'||G.cut);i++){
  if(i%19===0&&dlg.on)pressed.atk=true;
  await ticks(1);if(i%19===0)render()
 }
 check(G.name==='apt'&&!G.cut&&!G.scene.st.phone&&P.id==='hakkai_pj'&&G.col.pages.includes(0),'livro e despertar');
 check(localStorage.getItem('chumon_ck3')===legacy&&readCampaign()?.name==='apt','campanha antiga preservada');
 await resume();check(!G.scene.st.phone,'não antecipar celular');
 await visit('Estante','apt',290);check(!CINE&&!G.scene.st.phone&&G.col.pages.filter(i=>i===0).length===1,'as duas batidas na estante');
 await CidadeArte.load();await visit('Pegar o celular','apt',750);check(shibuya().learned,'tutorial interativo');await resume();
 check(G.scene.st.reply==='dream'&&G.scene.st.phone&&!G.scene.st.uni,'resposta a Haru');
 await visit('Geladeira','apt',160);await visit('Altar dos tios','apt',420);await visit('Espelho','apt',230);await resume();
 check(G.scene.st.inc&&G.scene.st.mirror&&G.scene.st.food,'objetos da casa');
 const d=G.scene.ints.find(i=>i.label==='Guarda-roupa');P.x=d.x;P.y=d.y;pressed.atk=true;
 for(let i=0;i<620;i++){if(G.scene.tie&&G.scene.tie.x<.13||dlg.on&&i%16===0)pressed.atk=true;await ticks(1);if(i%25===0)render()}
 await resume();check(P.id==='hakkai'&&G.tieBad&&G.scene.st.uni,'resultado da gravata');
 const previousHome=ck();await visit('Sair','cidade',650);
 check(G.scene.target.id==='school'&&ck().name==='cidade','escola como rota inicial');
 await resume();check(G.name==='cidade','continuar em Shibuya');
 const school=G.scene.doors.find(d=>d.id==='school');
 P.x=school.x;P.y=school.land;pressed.atk=true;await ticks(1200,true);
 check(G.name==='campus'&&shibuya().metPair&&!G.cut,'apresentação no colégio');
 await visit('Voltar a Shibuya','cidade',130);
 check(P.x===school.x&&P.y===school.land,'retorno ao portão');
 // Regressão dos saves anteriores à integração da cidade.
 Journey.init(previousHome);go('dogen',{retry:true});await ticks(90,true);
 await visit('Máquina de bebidas','dogen',210);
 await resume();check(G.prog.gift===1,'pêssego');
 go('scramble',{ret:{x:40,y:400}});await ticks(45);
 const q=G.scene;q.L.ped=true;q.L.t=10;P.x=330;P.y=248;camSnap(q,P.x,P.y-35);
 const before=q.cars[0].x;await ticks(37);render();saveFrame('pressagio',cv);
 check(q.freezeT&&G.cut&&before===q.cars[0].x,'tempo parado');
 await ticks(68);check(!q.freezeT&&!G.cut&&q.L.ped&&q.L.t>10,'tempo retomado');
 await visit('Pela margem do rio','river',95);await visit('Olhar o rio','river',390);
 await resume();check(G.name==='river'&&shibuya().river&&shibuya().freeze,'margem e travessia');
 await visit('Voltar ao cruzamento','scramble',110);await visit('Pela margem do rio','river');
 await visit('Subir à rua do café','street',1600);check(G.prog.seen.hunters,'caçadores pelo rio');
 await visit('Descer até o rio','river',88);await visit('Subir à rua do café','street',98);
 P.x=1304;P.y=136;await ticks(880,true);
 check(G.scene.walk&&G.prog.gift===2&&!G.cut,'portão e presente');
 P.x=1334;P.y=135;await ticks(310,true);check(G.scene.sleeveDone===2,'manga de Hakkai');
 await resume();check(G.scene.kuro&&G.scene.sleeveDone===2,'amigos ao continuar');
 P.x=1384;P.y=128;await ticks(340,true);check(G.name==='campus'&&G.scene.id==='lobby','portão');
 for(const k of Object.keys({...Guia.city,...Guia.school})){
  check(Guia.path(k,'classroom').length,'itinerário de '+k)
 }
 pause();Guia.open();check(G.paused&&G.menu.guide,'mapa');G.menu.shift(1);
 Guia.missions(1);check(G.menu.text.some(i=>i.t.includes('passe')),'página de missões');
 Guia.missions(2);check(G.menu.text.some(i=>i.t.includes('Páginas')),'coleção');closeMenu();G.paused=false;
 await visit('Visitar a cantina','campus');await visit('Pedir o lanche','campus',180);
 const bread=G.prog.items.pao;Campus.goTo('lane',Campus.west);P.x=405;P.y=254;await ticks(90);await resume();
 check(shibuya().catHome,'Mugi no save');
 Campus.goTo('canteen',Campus.west);await visit('Pedir o lanche','campus',160);await visit('Pedir o lanche','campus',160);
 check(G.prog.items.pao===bread+1,'Mugi depois da cantina, sem duplicação');
 go('room',{id:'nurse',ret:{x:351,y:122}});await ticks(25);await visit('Falar com Ren','room',300);await resume();
 check(shibuya().ren&&G.scene.id==='nurse','enfermaria');await visit('Sair','school',90);
 go('classroom');await ticks(180,true);G.prog.tut=true;
 await visit('Sentar na sua carteira','classroom',1400);check(G.scene.blackout,'apagão');
 const firstAid=G.prog.items.curativo;
 check(!blocked(P.x,P.y,G.scene),'levantar sem colidir com a carteira');
 held.right=true;await ticks(75);held.right=false;held.up=true;await ticks(76);held.up=false;
 held.right=true;await ticks(23);held.right=false;await ticks(3);
 check(G.scene.near?.label==='Proteger os colegas','colegas a pé '+P.x+','+P.y);
 pressed.atk=true;await ticks(2580,true);
 check(G.name==='corridor'&&shibuya().side==='cover'&&G.prog.items.curativo===firstAid+1,'colegas e curativo');
 check(!c1Unlocked(),'escolhas independentes');
 start();await ticks(15);pressed.skip=true;await ticks(1030,true);
 check(G.name==='apt'&&!G.cut,'pular o prólogo');
 await visit('Estante','apt',180);check(G.col.pages.includes(0),'página depois de pular');
 for(const pick of [1,2]){
  const alt=async n=>{
   for(let i=0;i<n;i++){
    if(dlg.ch)dlg.ch.sel=pick;
    if((dlg.on||G.menu?.cityGuide)&&i%16===0)pressed.atk=true;
    await ticks(1);if(i%23===0)render()
   }
  };
  G.prog=newProg();newPlayer();go('apt',{retry:true});await ticks(40);
  P.x=70;P.y=101;pressed.atk=true;await alt(570);
  check(!G.cut&&G.scene.st.reply===(pick===1?'ok':'silent'),'resposta '+pick);
  if(pick===1){
   Campus.goTo('roof',Campus.west);P.x=274;P.y=171;pressed.atk=true;await alt(420);await resume();
   check(shibuya().roof==='photo'&&Guia.memories().some(i=>i.n==='Terraço'),'foto do terraço')
  }
 }
 console.log('Amanhecer, rio, colegas e retomada OK')
}
await morningPaths();

async function meiryoPaths(){
 devBoot();newPlayer();G.prog=newProg();G.stats=newStats();G.prog.tut=true;closeMenu();
 const s=shibuya();
 go('dogen',{ret:galleryReturn('dogen')});await ticks(35);
 await visit('Subir ao santuário','campus');
 P.x=405;P.y=254;await ticks(90);check(s.catHome,'Mugi');
 await visit('Descer para a galeria','arcade');
 await visit('Atalho do santuário','campus');
 await visit('Voltar a Dōgenzaka','dogen');
 Campus.goTo('lobby',Campus.west);await ticks(30);
 await visit('Visitar a cantina','campus');
 await visit('Pedir o lanche','campus',180);await visit('Dividir o café com Kuro','campus',230);
 check(s.lunch&&s.breakfast,'cantina');
 await visit('Voltar à recepção','campus');await visit('Ir ao pátio','campus');
 await visit('Ver o esboço de Nao','campus',370);
 await visit('Entrar no ginásio','campus');
 P.x=350;P.y=211;pressed.atk=true;
 for(let i=0;i<570;i++){
  if(G.scene.game){
   check(!hideOverlay(),'comando de passe oculto');
   if(WP&&!G.scene.game.back)pressed.atk=true
  }
  await ticks(1,dlg.on&&!(i%22))
 }
 check(s.volley&&!G.cut,'treino de passes');
 await visit('Voltar ao pátio','campus');
 await visit('Conhecer a Ala B','campus');await visit('Ler a planta com o zelador','campus',185);
 await visit('Subir para a 2-A','school',110);
 await visit('Subir ao terraço','campus');await visit('Ficar com Haru','campus',300);
 check(s.roof==='dream'&&s.breakers&&s.sketch==='water','memórias');
 await visit('Descer para o segundo andar','school',120);
 await visit('Descer à manutenção','campus');check(G.scene.id==='service','retorno da manutenção');
 Object.assign(s,{cleared:[200,400,600,720,830],pipe:true,kuro:true});
 go('corridor',{retry:true});await ticks(30);
 const sc=G.scene;
 sc.hitDoor(sc.doors[0],10);await visit('Bater duas vezes nos escombros','corridor');
 await visit('Bater mais uma vez','corridor',150);
 sc.en.forEach(e=>killEnemy(sc,e));await ticks(210);
 check(s.saved.includes('st1'),'Ren sem pássaro');
 sc.hitDoor(sc.doors[1],10);await visit('Entrar em Artes','studio');
 await visit('Sair de Artes','corridor');check(!s.saved.includes('st2'),'sair antes de Nao');
 go('corridor',{retry:true});await ticks(26);
 await visit('Entrar em Artes','studio');await visit('Ajudar Nao','studio',145);
 check(!G.scene.leading,'água desligada');
 await visit('Abrir a água de emergência','studio');await visit('Ajudar Nao','studio',165);
 await visit('Sair de Artes','corridor');check(s.saved.includes('st2')&&sc.doors[1].saved,'Nao');
 sc.hitDoor(sc.doors[2],10);
 s.breakers=false;
 await visit('Religar o painel da 2-B','corridor',300);
 check(!s.saved.includes('st3'),'ordem incorreta no painel');
 s.breakers=true;await visit('Religar o painel da 2-B','corridor',310);
 check(s.saved.includes('st3')&&G.prog.saved===3,'Souta');
 G.prog.haruExit=true;go('schoolLoop',{room:'ala_b',from:'corredor_principal'});
 P.x=838;P.y=232;await ticks(120);render();
 check(s.fall837&&blocked(837,184,G.scene),'desabamento');
 await visit('Descer à recepção','campus');
 await visit('Ajudar Kuro','campus',175);await visit('Chamar os dois alunos','campus',140);
 held.down=true;await ticks(36);held.down=false;held.left=true;await ticks(282);held.left=false;
 check(s.children&&!G.scene.evacuating,'crianças '+[P.x,P.y]);
 await visit('Ir ao pátio','schoolLoop');check(G.room==='patio_interno','pátio');
 go('epi');held.right=true;await ticks(1050,true);held.right=false;await ticks(125);
 check(G.scene.witnesses.every(i=>i.a),'três sobreviventes');
 await visit('Voltar ao pátio','campus');check(P.necro&&G.scene.period==='ash','braços no epílogo');
 await visit('Examinar a tela rasgada','campus',180);
 s.bairro={...s.bairro,power:31,leg:4};
 await visit('Subir ao terraço','campus');await visit('Recuperar o celular','campus',145);
 await visit('Ouvir boletins no celular','campus',290);
 check(Guia.memories().filter(item=>item.n.startsWith('Rádio de Shibuya')).length===Rescaldo.bulletins(s).length,'boletins guardados');
 await visit('Voltar à escada','campus');await visit('Voltar à recepção','campus');
 await visit('Sentar ao lado de Kuro','campus',250);await visit('Ir ao pátio','campus');
 await visit('Voltar a Lúcios','epi');
 check(G.scene.free&&P.necro&&s.kuBye&&s.canvasBack&&s.phoneBack,'retorno ao epílogo');
 go('yard',{phase:4,vn:5,retry:true});await ticks(22);
 const arena=G.scene;
 arena.atkSlam(375,255,false);
 const slam=arena.hz.at(-1);slam.t=18;
 for(let j=0;j<3;j++)arena.targets().find(a=>a.x===375&&a.y===245).hit(1);
 slam.t=slam.tele;arena.updHz(slam);
 check(arena.opening===72&&s.scars[0][0]==='slam','contra-ataque na garra');
 arena.atkLane(false);const lane=arena.hz.at(-1);lane.t=lane.tele;arena.updHz(lane);render();
 check(s.scars[1][0]==='lane','madeira queimada');
 console.log('Meiryo, resgates e ruínas OK')
}
await meiryoPaths();

// Verifica os acessos a partir de cada chegada, respeitando as colisões do jogo.
async function testAccess(){
 const seen=new Set();
 function reachable(){
  const sc=G.scene,b=sc.bounds,key=G.name+'/'+(sc.room||(sc.id||'')+(sc.period||''));
  const exits=sc.ints.filter(i=>i.exit||i.label==='Sair'||i.label.startsWith('Entrar'));
  if(G.name==='dogen')exits.push({x:970,y:226,label:'cruzamento',r:8});
  if(G.name==='scramble')exits.push({x:646,y:120,label:'calçada',r:8});
  if(G.name==='street')exits.push({x:1380,y:131,label:'colégio',r:8});
  check(!blocked(P.x,P.y,sc),key+' chegada bloqueada '+P.x+','+P.y);
  for(const e of exits){
   check(!blocked(e.x,e.y,sc),key+' bloqueada '+e.label);
   check(dist(e.x,e.y,P.x,P.y)>=e.r,key+' retorno sobre '+e.label);
   check(Math.min(e.x,b.x+b.w-e.x,e.y-b.y,b.y+b.h-e.y)<22,key+' saída no meio da sala '+e.label)
  }
  const w=Math.floor(b.w/2)+1,h=Math.floor(b.h/2)+1;
  const queue=new Int32Array(w*h),visited=new Uint8Array(w*h);
  const start=Math.round((P.y-b.y)/2)*w+Math.round((P.x-b.x)/2);
  queue[0]=start;visited[start]=1;
  for(let read=0,end=1;read<end;read++){
   const n=queue[read],u=n%w;
   for(const next of [n-1,n+1,n-w,n+w]){
    if(visited[next]!==0||Math.abs(next%w-u)>1)continue;
    const x=b.x+(next%w)*2,y=b.y+Math.floor(next/w)*2;
    if(blocked(x,y,sc)){visited[next]=2;continue}
    visited[next]=1;queue[end++]=next
   }
  }
  for(const e of exits){
   const n=Math.round((e.y-b.y)/2)*w+Math.round((e.x-b.x)/2);
   check(visited[n]===1,key+' sem caminho até '+e.label);
   seen.add(key+e.label+e.x)
  }
 }
 devBoot();newPlayer();G.prog=newProg();G.stats=newStats();G.prog.tut=true;closeMenu();
 Object.assign(G.prog.seen,{hunters:1,seated:1});
 for(const [scene,arg] of [
  ['dogen',{ret:galleryReturn('dogen')}],['arcade',{ret:{x:62}}],['arcade',{ret:{x:656}}],
  ['street',{ret:galleryReturn('street')}],['scramble',{ret:{x:596,y:120}}],
  ['river',{ret:{x:52}}],['river',{ret:{x:725}}],['school',{ret:{x:50,y:190}}],['classroom',{}],
  ...['library','club','nurse','cafe','konbini'].map(id=>['room',{id}]),
  ['corridor',{retry:true}],['schoolLoop',{room:'sala_2b',from:'ala_b'}],
  ['schoolLoop',{room:'ala_b',from:'sala_2b'}],['schoolLoop',{room:'patio_interno',from:'ala_b'}]
 ]){
  go(scene,arg);reachable();render()
 }
 for(const [period,rooms] of [['day',['lane','lobby','canteen','court','gym','roof','service']],['fire',['lobby','canteen','roof']],['ash',['lobby','canteen','roof','court']]]){
  for(const id of rooms){
   Campus.goTo(id,id==='gym'?Campus.east:Campus.west,period);
   for(const door of G.scene.ints.filter(i=>i.way)){
    arriveAt(door.way);reachable();render()
   }
  }
 }
 go('studio');reachable();render();
 console.log(seen.size+' acessos alcançáveis')
}
await testAccess();
async function executorChecks(){
 const saved=G.ck,storage=localStorage.getItem(MORNING_SAVE);
 const fresh=(a)=>{
  resetTestSeed();G.prog=newProg();G.stats=newStats();newPlayer();closeMenu();
  G.prog.tut=true;P.weapon=true;go('yard',{retry:true,...a});return G.scene
 };
 let sc=fresh({phase:3});await ticks(30);
 const c=sc.covers[2];c.hp=1;P.x=c.x+25;P.y=c.base+16;
 const hp=P.hp;
 sc.atkLane(false);const lane=sc.hz.at(-1);
 for(let i=0;i<lane.tele+lane.act;i++){lane.t++;sc.updHz(lane)}
 check(c.dead&&!sc.solids.includes(c.solid)&&P.hp===hp,'última proteção do banco');
 const embers=sc.hz.at(-1);embers.t=30;sc.updHz(embers);
 check(embers.k==='gf'&&P.hp===hp,'sem queimadura residual no abrigo');
 sc.atkLane(false);const next=sc.hz.at(-1);next.t=next.tele;sc.updHz(next);
 check(!next.shelter.length&&P.hp<hp,'o próximo sopro passa');
 sc.checkpoint({phase:3});const restart=JSON.parse(JSON.stringify(sc.restart));
 go('yard',{...restart,retry:true});
 check(sc.covers[2].dead&&shibuya().scars.length===2,'banco e marcas restaurados');
 sc=fresh({phase:3,rescue:true});
 await ticks(126,true);check(sc.protecting&&!hideOverlay(),'controles no resgate');
 pressed.dash=true;await ticks(5);
 check(sc.protecting&&!sc.rescue.ok&&dist(P.x,P.y,sc.haru.x,sc.haru.y)>43,'esquiva à distância');
 await ticks(295);check(P.dead&&sc.restart.rescue,'falha do resgate');
 sc=fresh({phase:3,vow:true});await ticks(118,true);
 check(sc.voto&&!sc.voto.done&&!hideOverlay(),'controles no Voto');
 const beat=sc.voto.t;G.paused=true;await ticks(21);
 check(sc.voto.t===beat,'pausa do Voto');G.paused=false;
 await ticks(570);check(P.dead&&!sc.voto.n&&sc.restart.vow,'o Voto sem comandos falha');
 sc=fresh({phase:4,vn:3});await ticks(32);
 check(!D.fly&&!D.gone&&!D.still&&D.eyeA===1&&!sc.dome&&!P.weapon&&P.awakeMul===3.2,'duelo limpo');
 const orb={k:'fb',t:18,init:true,ref:false,x:P.x,y:P.y-13,vx:0,vy:1};
 P.guard=true;sc.guardTime=4;Executor.orb(sc,orb);
 check(orb.ref&&P.hp===P.hpMax&&G.stats.deflect===1,'guarda no instante da esfera');
 const eclipse={k:'eclipse',x:P.x,y:P.y,t:98,tele:98,r:119,inner:37};
 Executor.hazard(sc,eclipse);check(P.hp===P.hpMax&&sc.opening&&sc.chain===1,'olho do eclipse');
 P.guard=false;P.iframe=0;P.x+=61;Executor.hazard(sc,eclipse);
 check(P.hp<P.hpMax,'faixa quente do eclipse');
 G.hitstop=0;P.stun=0;P.ten=60;pressed.pulse=true;
 const previous=D.hp;
 await ticks(1);check(sc.chain===0&&D.hp===previous&&P.ten===10&&sc.sphere,'esfera consome 50 antes de viajar');
 await ticks(11);check(sc.sphere&&sc.sphere.flight===1&&D.hp===previous,'trajetória da esfera');
 render();saveFrame('esfera',cv);await ticks(40);
 check(D.hp<previous&&P.ten<10,'dano da esfera ao tocar o Executor');
 G.ck=saved;
 if(storage==null)localStorage.removeItem(MORNING_SAVE);else localStorage.setItem(MORNING_SAVE,storage);
 console.log('Cobertura, checkpoint, resgate, Voto, guarda e Eclipse OK')
}
await executorChecks();
async function executorPaths(){
 const saved=G.ck,quality=QL,storage=localStorage.getItem(MORNING_SAVE);
 const search=location.search;
 location.search='?treino=executor';go('title');
 check(G.menu.items.length===5,'menu de treino');
 G.menu.sel=3;menuPick();await ticks(29);
 check(G.practice&&G.scene.phase===4&&P.awakeMul===4,'duelo de treino');
 const hp=P.hp;
 P.guard=true;P.ten=40;
 const wave=()=>({k:'nova',x:P.x-5,y:P.y,t:60,tele:55,r:0});
 Executor.hazard(G.scene,wave());
 check(P.hp===hp&&P.ten===52,'guarda absorve a onda');
 P.guard=false;Executor.hazard(G.scene,wave());
 check(P.hp<hp,'onda sem guarda');
 for(const q of [0,1,2,quality]){POST.setQ(q,true);render()}
 go('title');G.menu.sel=1;menuPick();
 for(let i=0;i<2100&&!P.dead&&!G.scene.inClimax;i++)await ticks(1);
 check(P.dead&&!G.scene.inClimax&&!G.scene.scales,'esperar não resolve a barreira');
 go('title');G.menu.sel=0;menuPick();
 check(G.scene.phase===2&&G.practice,'escolta de treino');
 go('title');G.menu.sel=2;menuPick();await ticks(120,true);
 check(G.scene.protecting,'resgate de treino');
 go('title');G.menu.sel=4;menuPick();location.search=search;
 check(!G.practice&&G.ck===saved&&localStorage.getItem(MORNING_SAVE)===storage,'treino isolado');
 // Os cenários mudam só a preparação. Da escolta ao epílogo, apenas comandos.
 const cases=[{beats:9},{beats:3}];
 if(process.env.BALANCO_C1){
  for(const hp of [127,85])for(const gear of [null,'guard','shoes'])for(let beats=3;beats<=9;beats++)cases.push({hp,gear,beats})
 }
 for(const {beats,hp,gear} of cases){
 resetTestSeed();G.prog=newProg();G.stats=newStats();newPlayer();closeMenu();G.prog.tut=true;
 G.prog.lv=4;G.prog.xp=XPN[3];G.prog.haruExit=1;P.weapon=true;
 if(hp){
  Object.assign(shibuya(),{openCity:true,metPair:true,gear});
  if(gear)Object.assign(shibuya(),{drill:true,helped2B:true,children:true});
  P.hp=hp;P.hpMax=hpBase()
 }
 go('yard',{phase:2,retry:!hp});
 const sc=G.scene;
let timer=0,awake=0,rage=false,broken=false;
for(let i=0;i<8400&&G.name==='yard'&&!P.dead;i++){
 const v=sc.voto;
 for(const k of ['left','right','up','down','guard','atk'])held[k]=false;
 if(dlg.on&&i%13===0)pressed.atk=true;
 if(sc.protecting){
  held.left=P.x>sc.haru.x+4;held.right=P.x<sc.haru.x-4;held.down=P.y<sc.haru.y-4;held.up=P.y>sc.haru.y+4;
  if(dist(P.x,P.y,sc.haru.x,sc.haru.y)<38)pressed.dash=true
 }
 if(v&&!v.done&&v.beat<beats&&v.t+1===Math.round(v.per*.8))pressed.atk=true;
 if(!G.cut&&!G.hitstop){
  timer++;
  if(sc.phase===2){
   const h=sc.haru;
   if(h.down&&dist(P.x,P.y,h.x,h.y)<24)held.atk=true;
   else if(h.down){held.left=P.x>h.x+5;held.right=P.x<h.x-5;held.down=P.y<h.y-5;held.up=P.y>h.y+5}
   else {held.down=P.y<318;held.left=P.y>=318;if(P.dashCd<=0&&P.y>=318&&P.x>100)pressed.dash=true}
   if(timer%12===0)pressed.atk=true
  }else if(sc.phase===3){
   const post=sc.scales===1?68:163;
   held.right=P.x<post-5;held.left=P.x>post+5;held.up=P.y>249;held.down=P.y<241;
   const ball=sc.hz.find(h=>h.k==='fb'&&h.init&&!h.ref);
   if(ball&&dist(ball.x,ball.y,P.x,P.y-12)<51)held.up=true;
   if(P.atkT<=4)pressed.atk=true
  }else{
   awake++;rage||=sc.enraged;
   const dx=D.hx-P.x,dy=D.hy+40-P.y;
   held.right=dx>5;held.left=dx<-5;held.up=dy<-5;held.down=dy>5;
   if(P.atkT<=4&&Math.hypot(dx,dy)<60)pressed.atk=true;
   if(sc.opening&&P.ten>54&&P.skillCd===0)pressed.pulse=true;
   if(sc.hz.some(h=>h.k==='dive'&&h.tele-h.t===5||h.k==='slam'&&h.tele-h.t===4||h.k==='tail'&&Math.abs(h.sx-P.x)<56))pressed.dash=true;
   const fire=sc.hz.find(h=>h.k==='lane'&&h.t>h.tele-29&&h.t<h.tele+h.act&&Math.abs(h.x+22-P.x)<26);
   if(fire){
    held.right=P.x<280;held.left=!held.right;held.up=held.down=false;
    if(fire.t===fire.tele-9&&P.dashCd<=0)pressed.dash=true
   }
   if(sc.hz.some(h=>h.k==='nova'&&h.t>=h.tele-4))held.guard=true
  }
 }
 broken||=sc.scales===3;
 await ticks(1);
 if(i%60===0)render()
}
for(const k of ['left','right','up','down','guard','atk'])held[k]=false;
check(broken&&G.stats.deflect>0,'contra-ataque na barreira');
if(hp){
 check(sc.vn===beats&&G.stats.pulses>0&&(P.dead||G.name==='epi'),'simulação incompleta');
 console.log('Balanço',hp,gear||'direto',beats,G.name==='epi'?'vitória':'derrota',awake,G.stats.pulses,G.stats.taken,G.stats.deflect);
 if(hp===hpBase())check(G.name==='epi','duelo com vida cheia');
 continue
}
check(rage&&awake>600&&sc.vn===beats,'Voto e reação do Executor');
check(!P.dead&&D.hp===0&&G.name==='epi','duelo até o epílogo');
check(!D.alive&&!D.fly&&G.scene.crater,'fuga e continuidade do ginásio');
 console.log('Treino, defesa e duelo OK',beats,'batidas,',awake,'quadros de controle no duelo')
 }
}
await executorPaths();
// A evacuação deve funcionar na campanha, no treino e após recarregar.
async function fireSchool(){
 const prev=G.ck,slot=localStorage.getItem(MORNING_SAVE),search=location.search;
 const clean=()=>{resetTestSeed();newPlayer();G.prog=newProg();G.prog.tut=true;G.stats=newStats();closeMenu();G.paused=false;return shibuya()};
 const quiet=()=>Object.assign(clean(),{pipe:true,kuro:true,cleared:[200,400,600,720,830]});
 let s=clean();location.search='?treino=ruptura';G.skipTraining=false;go('title');
 check(G.menu.items[0].t.includes('APAGÃO'),'atalho da evacuação');
 G.menu.items[0].fn();await ticks(35);check(G.scene.blackout&&G.practice,'início no apagão');
 await visit('Proteger os colegas','corridor',2300);
 check(G.prog.items.curativo===1,'decisão na 2-B');
 go('title');G.menu.items[1].fn();await ticks(160);
 check(!G.cut&&G.name==='corridor','treino direto');
 await visit('Pegar o cano de ferro','corridor',130);
 go('title');check(!G.practice&&prev===G.ck&&slot===localStorage.getItem(MORNING_SAVE),'treinos não gravam campanha');location.search=search;
 s=quiet();go('schoolLoop',{room:'ala_b',from:'corredor_principal'});await ticks(24);
 await visit('Usar reserva do incêndio','schoolLoop',120);
 check(s.tank===0&&s.valve0&&!s.valve1,'tanque para a enfermaria');
 start(JSON.parse(localStorage.getItem(MORNING_SAVE)));await ticks(35);s=shibuya();
 check(G.room==='ala_b'&&s.tank===0&&!G.scene.ints.some(d=>!d.off&&d.label==='Usar reserva do incêndio'),'tanque de uso único');
 await visit('Fechar registro 2','schoolLoop');
 check(c1Unlocked(),'abrir 2-A pelos registros');
 await visit('Subir ao terraço','campus');await visit('Descer a escada de incêndio','schoolLoop');
 check(G.room==='patio_interno'&&!blocked(P.x,P.y,G.scene),'escada no pátio');
 await visit('Subir pela escada de incêndio','campus');
 check(G.scene.id==='roof'&&P.x>450,'retorno pela escada');
 start(JSON.parse(localStorage.getItem(MORNING_SAVE)));await ticks(25);
 check(G.scene.id==='roof'&&G.scene.period==='fire','continuar no terraço');
 Guia.open();check(G.menu.guide&&Guia.fireHint('roof','yard').includes('leste'),'mapa de evacuação');
 closeMenu();G.paused=false;
 await visit('Descer pela Ala B','schoolLoop');await visit('Corredor principal','corridor');
 const sc=G.scene;
 P.x=351;P.y=122;sc.hitDoor(sc.doors[0],10);
 await visit('Bater duas vezes nos escombros','corridor');
 await visit('Bater mais uma vez','corridor',200);
 check(!sc.en.length&&shibuya().saved.includes('st1'),'Ren sem emboscada');
 sc.hitDoor(sc.doors[1],10);await visit('Entrar em Artes','studio');await visit('Abrir a água de emergência','studio');
 start(JSON.parse(localStorage.getItem(MORNING_SAVE)));await ticks(30);
 check(G.name==='studio'&&G.scene.spray,'chuveiros e retorno a Artes');
 await visit('Ajudar Nao','studio',160);await visit('Sair de Artes','corridor');
 check(shibuya().saved.includes('st2'),'Nao após retomar');
 s=quiet();go('corridor',{retry:true});await ticks(56);
 P.x=244;P.y=171;setFacing(P,1,0);check(blocked(266,174,sc),'caixa sólida');
 for(let i=0;i<2;i++){pressed.atk=true;await ticks(24)}
 check(!blocked(266,174,sc)&&s.ruins.corridor.broken.includes(266),'caixa aberta com golpes');
 const saved=JSON.parse(localStorage.getItem(MORNING_SAVE));start(saved);await ticks(50);
 check(!blocked(266,174,sc)&&Math.abs(P.x-250)<11,'caixa e posição persistentes');
 P.x=515;P.y=200;sc.crise.ready=1;await ticks(22);const danger=sc.crise.warn;
 check(danger&&danger.x===515,'aviso fixado no chão');
 const before=danger.t;G.cut=true;await ticks(90);G.cut=false;check(danger.t===before,'aviso pausa no diálogo');
 held.left=true;await ticks(48);held.left=false;await ticks(72);
 check(sc.crise.m.hits.length===1&&P.hp===P.hpMax&&!blocked(509,216,sc),'viga quebra caixa, jogador escapa');
 P.x=380;P.y=174;sc.crise.ready=999;P.iframe=0;
 const shard=spawnEnemy(sc,'lasca',462,174,{st:'wind',t:36,T:47,dx:-1,dy:0,hp:4});
 render();saveFrame('miraLasca',cv);await ticks(42);held.guard=true;await ticks(9);held.guard=false;
 check(shibuya().core===1&&sc.ep.some(p=>p.ref),'guarda perfeita devolve a Lasca');
 await ticks(40);check(shard.dead,'Lasca destruída pelo próprio disparo');
 const h=P.hp;spawnEnemy(sc,'maior',399,174,{st:'wind',t:50,T:53,dx:-1,dy:0});
 await ticks(7);check(P.hp<h,'Brasa Maior acerta pela área');
 s=clean();Object.assign(s,{kuro:true,pipe:true,tank:1,valve1:true});go('corridor',{retry:true,east:true});await ticks(32);
 check(sc.en.length===2,'a água reduz o combate na 2-A');
 held.left=true;await ticks(112);held.left=false;
 check(P.x<819&&!sc.lockL&&!sc.lockR,'passagem livre durante o cerco');
 s=quiet();Object.assign(s,{roof:'dream'});G.prog.haruExit=true;go('schoolLoop',{room:'ala_b',from:'corredor_principal'});
 P.hp=25;await ticks(41);check(P.hp===63&&s.haruAid,'Haru usa o curativo');
 P.hp=25;await ticks(42);check(P.hp===25,'Haru não cura infinitamente');
 s=quiet();go('corridor',{retry:true});await ticks(635);
 P.x=266;P.y=140;P.iframe=0;await ticks(20);check(P.hp<hpBase(),'fogo alcança a quarta seção');
 s.valve0=true;const hp=P.hp;await ticks(115);check(hp===P.hp,'registro interrompe o alastramento');
 s=quiet();go('corridor',{retry:true});await ticks(36);
 P.x=610;P.y=226;setFacing(P,1,0);
 const threat=spawnEnemy(sc,'brasa',627,226,{st:'rec',t:0});
 pressed.atk=true;await ticks(12);
 check(!dlg.on&&threat.hp<threat.max&&!sc.photo.got,'golpe tem prioridade sobre a foto');
 P.x=18;P.y=180;spawnEnemy(sc,'brasa',39,180);pressed.atk=true;await ticks(41);
 check(G.room==='ala_b','recuo pela porta mesmo sob ameaça');
 console.log('Evacuação OK · posições, reservatório, resgates, guarda, rotas e danos')
}
await fireSchool();
// Esta passagem joga apenas com o direcional, seleção da reserva e golpes.
async function completeEvacuation(){
 resetTestSeed();Queda.train(true);
 const s=shibuya();
async function play(n=20,fn=()=>{},until=()=>false){
 for(let i=0;i<n;i++){
  if(until())return;
  if(dlg.on&&i%15===0)pressed.atk=true;
  fn(i);await ticks(1)
 }
}
const clear=()=>{for(const k of ['left','right','up','down','guard','atk'])held[k]=false};
const dir=(x,y)=>{held.left=x<0;held.right=x>0;held.up=y<0;held.down=y>0};
const toward=(x,y,d=2)=>dir(Math.abs(P.x-x)>d?x-P.x:0,Math.abs(P.y-y)>d?y-P.y:0);
const walk=async(x,y,n=650)=>{await play(n,i=>toward(x,y),()=>dist(P.x,P.y,x,y)<4);clear();if(dist(P.x,P.y,x,y)>9){throw Error('stuck '+x+','+y)}};
const use=async(n=46)=>{pressed.atk=true;await play(n)};
await play(159);await walk(120,206);await use(100);await walk(20,183);await use();
await walk(918,225);await walk(200,225);await walk(204,119);await use();
await walk(202,161);await walk(478,161);await walk(481,112);
pressed.atk=true;await play(117,i=>{if(dlg.ch&&dlg.ch.sel===0)pressed.down=true});
await walk(475,225);await walk(44,225);await walk(18,180);await use(32);
for(let i=0;i<1100;i++){
 const sc=G.scene;if(P.dead||!sc.en?.length)break;
 const e=sc.en.filter(e=>!e.dead).sort((a,b)=>dist(P.x,P.y,a.x,a.y)-dist(P.x,P.y,b.x,b.y))[0];if(!e){await ticks(1);continue}
 const d=dist(P.x,P.y,e.x,e.y);toward(e.x,Math.max(106,e.y),2);
 if(P.atkT<=4&&d<36)pressed.atk=true;
 if(P.dashCd<=0&&d>63&&P.atkT===0)pressed.dash=true;
 await ticks(1);if(i%128===0)render()
}
clear();if(P.dead||!G.scene.waves[4].done)throw Error('fight');
await walk(921,117);
await play(440,i=>{if(!G.cut&&!G.prog.haruExit){held.up=true;if(P.atkT<=4)pressed.atk=true}});
clear();if(!G.prog.haruExit)throw Error('Haru');
await walk(960,180);await use();await walk(62,225);await walk(780,225);await walk(781,110);await use();
await walk(476,225);await walk(464,171);pressed.atk=true;await play(265,()=>{if(dlg.ch&&dlg.ch.opts[dlg.ch.sel]!=='Entrar com Haru')pressed.down=true});if(G.name!=='yard')throw Error('gym');
check(s.tank===1&&G.stats.hits>0&&G.stats.brasas>=2&&G.prog.haruExit,'percurso a leste');
 console.log('Do corredor à escada por comandos OK',G.stats.brasas,'inimigos,',G.stats.taken,'de dano recebido');
 go('title');closeMenu()
}
await completeEvacuation();

if(process.env.ONLY_C1)process.exit(0);

let depth=0;for(let k of ["save","restore"]){const f=ctx[k].bind(ctx);ctx[k]=()=>{depth+=k==="save"?1:-1;return f()}}
// As duas orientações, mapas menores que a vista, troca de sala e tremor.
for(const view of [208,270,295,398,450,480,540])for(const size of [250,420,450,900]){
 for(const target of [-400,0,size/2,size,size+400]){
  const pos=cameraAxis(-500,target,size,view,.16);
  if(size<view?Math.abs(pos-(size-view)/2)>.5:pos<0||pos+view>size)throw Error('Câmera fora do mapa');
  if(size>=view)for(const shake of [-12,12]){
   const v=shakeAxis(cameraAxis(size,target,size,view,1),shake,size,view);
   if(v<0||v+view>size)throw Error('Tremor fora do mapa')
  }
 }
}
let iCase=0;
A.init=()=>{};
function submenu(){devC1();G.menu.items.find(i=>i.t.startsWith('Salas')).fn()}
function extra(){openMenu({items:['title','c2flash','a3map','a3isle'].map(n=>({t:n,fn:()=>{devA();devGo(n)}}))})}
for(let m of [devC1,submenu,devC2,devBelt,devAeth,extra]){
 m();for(let {t,fn} of G.menu.items){if(/▸|^VOLTAR|^\+|Meia/.test(t))continue
 try{G.prog=newProg();G.stats=newStats();newPlayer();G.fade=0;G.paused=false;closeMenu();fn()
 for(let j=0;j<90;j++){step();if(j===1||j===89)render();await Promise.resolve()}
 G.fade=0;render();if(depth!==0)throw Error('Canvas depth '+depth);saveFrame(m.name+iCase++,cv)

 }catch(e){console.error(t);throw e}}}
if(iCase!==63)throw Error('Total inesperado de casos '+iCase)
G.tutDone=null;$('tut').hidden=true;devBoot();G.prog=newProg();G.stats=newStats();newPlayer()
devB(5);G.prog.lv=19;G.prog.xp=XPN[18];devGo('c2canal',{});await ticks(30)
const canal=G.scene
for(const [x,y] of [[120,260],[267,408],[623,570],[820,262],[1190,610],[1372,403],[1477,250]]){
 check(!blocked(x,y,canal),'Ponte bloqueada');P.x=x;P.y=y;camSnap(canal,x,y);render();saveFrame('canal'+x,cv)
}
P.x=1660;P.y=255;await ticks(2);check(G.name==='c2canal'&&P.x<1655,'Galpão 19')
gainXP(XPN[19]-G.prog.xp);P.x=1660;await ticks(25);check(G.name==='c2gate','Galpão 20')
G.prog.seen.gateIn=1;devGo('c2gate');await ticks(115)
const gate=G.scene;check(gate.ji.exitJump?.done,'Saída de Jinichi')
P.x=388;P.y=318;pressed.atk=true;await ticks(90,true)
check(G.ck.arg.at?.[0]===388&&gate.ji.exitJump?.done,'Fonte sem nova saída')
devGo('c2reactor',{phase:'B'});await ticks(260,true)
const rx=G.scene;check(!G.cut,'Entrada de Julios')
rx.hitJ(999,true);await ticks(280)
check(rx.J.hp===0&&rx.J.st==='final','Sem regeneração na esquiva')
P.x=rx.J.x-31;P.y=rx.J.y;P.fx=1;P.fy=0;held.right=true;pressed.dash=true;await ticks(16);held.right=false
check(rx.fin,'Esquiva atravessou');await ticks(350,true);check(rx.J.dead,'Julios morreu')
devGo('a3malik');await ticks(25);const king=G.scene
check(king.m.hp===king.m.max&&G.bossBar(),'Rei vivo')
for(let i=0;i<4600&&!G.menu;i++)await ticks(1)
check(P.dead&&G.name==='a3malik','Derrota real na fronteira')
devGo('school');await ticks(220,true)
for(const friend of [G.scene.haru,G.scene.kuro]){
 leaveParty(friend);check(!friend.exitJump,'Colega saiu da tela '+friend.id)
}
// Exercita a ligação de ida e volta sem contornar o covil nem alterar Belt.
G.tutDone=null;$('tut').hidden=true
devBoot();G.prog=newProg();G.stats=newStats();newPlayer()
devGo('c2room',{id:'t2',at:[566,186]})
const ecoWait=async n=>{for(let i=0;i<n;i++){step();await Promise.resolve()}}
await ecoWait(22)
for(const [start,x,y,dir,dest] of [['t2',566,186,'right','ecos'],['ecos',60,1060,'left','t2'],['t2',566,186,'right','ecos'],['ecos',3140,650,'right','t3'],['t3',34,140,'left','ecos']]){
 if(dest==='t3'){
  P.x=3190;P.y=y;await ecoWait(2)
  if(G.scene.leaving||P.x>=3188)throw Error('Ponte sem nível')
  gainXP(XPN[accessLv.bridge-1]-G.prog.xp)
 }
 P.x=x;P.y=y;held[dir]=true
 for(let i=0;i<130&&G.scene.id===start;i++)await ecoWait(1)
 held[dir]=false;await ecoWait(20);render()
 if(G.scene.id!==dest||blocked(P.x,P.y,G.scene)||!!G.scene.trilha!==(dest==='ecos'))throw Error('Saída '+start+' para '+dest+' em '+P.x+','+P.y)
}
const eco=G.scene
if(new Set(eco.en).size!==33||ENP.activeCount!==33)throw Error("Pool duplicado na volta")
for(const road of eco.trilha.routes)for(let i=1;i<road.length;i++){
 const [x,y]=eco.trilha.nodes[road[i-1]],[X,Y]=eco.trilha.nodes[road[i]]
 for(let t=0;t<=500;t++)if(blocked(x+(X-x)*t/500,y+(Y-y)*t/500,eco))throw Error('Ecos · passagem '+road[i])
}
pause();pressed.pulse=true;await ticks(1)
if(G.menu.title!==eco.trilha.title)throw Error('Mapa')
menuPick();menuPick()
const lootAt=i=>eco.ints.find(it=>it.x===eco.trilha.nodes[i][0]&&it.y===eco.trilha.nodes[i][1]+10)
await lootAt(10).fn()
if(eco.loot[10])throw Error('Farol sem almas')
for(const i of [12,17,21]){
 const e=eco.guardians[i]
 if(!e||blocked(e.x,e.y,eco))throw Error('Guardião '+i)
 await lootAt(i).fn()
 if(eco.loot[i])throw Error('Alma desprotegida')
 c2Hit(eco,e,999,true);await lootAt(i).fn()
}
await lootAt(10).fn()
if(!eco.loot[10])throw Error('Farol fechado')
P.x=1660;P.y=1100;pressed.atk=true;await ecoWait(1)
if(G.ck?.arg?.at?.[0]!==1660)throw Error('Fonte')
closeDlg();start(JSON.parse(JSON.stringify(G.ck)));await ecoWait(18)
if(!G.scene.loot[10]||lootAt(10)||blocked(P.x,P.y,G.scene))throw Error('Retorno aos Ecos')
// Os efeitos e a duração dos testes de Shibuya não devem mudar os ataques da duna.
resetTestSeed();devA();gainXP(XPN[25]-G.prog.xp);P.hp=P.hpMax;G.prog.passiva=1;G.prog.ae.estein=1;go('a3dune',{})
for(let j=0;j<3000&&G.cut&&!G.menu;j++){if(dlg.on&&j%32===0)pressed.atk=true;step();await Promise.resolve();if(j%4==0){render();if(G.scene.ji.aura&&j%16===0)saveFrame('dune'+j,cv)}}
if(G.scene.ji.aura!=='red')throw Error('Tensão de Jinichi');
const dune=G.scene
const marks=[dune.malikImpact,dune.jinichiImpact]
if(marks.some((m,i)=>!m||m.x!==440||m.y!==[350,465][i]))throw Error('Impacto fora da origem')
for(let k=0;k<104;k++){
 step();await Promise.resolve()
 if(k%10===0)render()
 if(dune.malikImpact.x!==440||dune.malikImpact.y!==350||dune.jinichiImpact.x!==440||dune.jinichiImpact.y!==465)throw Error('Rachadura móvel')
}
if(G.cut||G.menu||dune.over||dune.targets().length||G.bossBar||!dune.duel)throw Error('Fuga inacessível')
function verifyRoads(sc){
 const r=sc.trilha
 for(const path of r.routes)for(let i=1;i<path.length;i++){
  const [x,y]=r.nodes[path[i-1]],[X,Y]=r.nodes[path[i]]
  for(let t=0;t<=500;t++)if(blocked(x+(X-x)*t/500,y+(Y-y)*t/500,sc))throw Error('Trilha bloqueada '+r.key+' '+path[i-1]+' > '+path[i])
 }
 for(const id in r.caches){
  const [x,y]=r.nodes[id]
  if(blocked(x+23,y+43,sc))throw Error('Prêmio inacessível '+id)
 }
}
verifyRoads(dune)
function playKaiser(sc){
 const {l,k,attack:b}=sc
 held.left=held.right=held.up=held.down=held.guard=held.atk=false
 const d=dist(l.x,l.y,k.x,k.y)
 const shield=b&&!k.freeze&&b.age>=b.wind-9&&b.id!=='nevoa'
 if(l.power&&!l.cd&&d<38&&shield)pressed.dash=true
 held.guard=!!shield
 if(d>23){held.right=k.x-l.x>6;held.left=k.x-l.x<-6;held.up=k.y-l.y<-6;held.down=k.y-l.y>6}
 if(d<44&&!l.zero&&!shield)pressed.pulse=true
 if(d<34&&!shield&&!l.atk)pressed.atk=true
}

const goldShots=new Set(),rounds=new Set()
let waypoint=1
const shots=new Set();let lastHall=null
for(let i=0;i<28000&&!G.menu&&!P.dead;i++){
 if(G.name==='a3epitafio')check(!G.scene.fx.plate,'Ilustração inesperada')
 if(G.name==='a3epitafio'&&!shots.has(G.scene.shot)){
  shots.add(G.scene.shot);render()
  if(!G.cut||G.hud||G.scene.combat||depth)throw Error('Estado da cena '+G.scene.shot)
 }
 if(G.name==='a3goldweek'){
  if(!goldShots.has(G.scene.shot)){render();goldShots.add(G.scene.shot);saveFrame('sala'+G.scene.shot,cv)}
  check(G.cut&&!G.hud,'Audiência sem HUD')
  const {l,k,shot}=G.scene
  if(shot==='desafio')check(l.z===0&&k.z===0,'Desafio no chão')
  if(shot==='choque')lastHall=[l.x,l.y-64,k.x,k.y-64]
 }
 if(!G.cut&&G.name==='a3malik'){
  const m=G.scene.m,dx=m.x-P.x,dy=m.y-P.y
  G.prog.kSel=KSK.findIndex(k=>k.id==='passiva');if(!P.passiva&&P.ten>=25)pressed.pulse=true;
  held.right=dx>9;held.left=dx<-9;held.up=dy<-8;held.down=dy>8
  if(!m.hidden&&Math.hypot(dx,dy)<40&&P.atkT<=4)pressed.atk=true
  if(m.mark&&m.t===46||m.st==='knee'&&m.t===13)pressed.dash=true
  if(G.scene.t%25===0)render()
 }else if(!G.cut&&G.name==='a3kaiser'){
  if(!rounds.size){
   const {l,k}=G.scene
   check(G.fade===0&&[l.x,l.y,k.x,k.y].every((v,i)=>v===lastHall[i]),'Continuidade do salão')
  }
  if(!rounds.has(G.scene.phase)){render();saveFrame('fase'+G.scene.phase,cv)}rounds.add(G.scene.phase);playKaiser(G.scene)
 }else if(!G.cut){
  const r=dune.trilha,[x,y]=r.nodes[r.main[waypoint]]
  if(dist(P.x,P.y,x,y)<14&&waypoint<r.main.length-1)waypoint++
  const dx=x-P.x,dy=y-P.y
  held.right=dx>2;held.left=dx<-2;held.up=dy<-2;held.down=dy>2
  if(P.dashCd<=0&&Math.hypot(dx,dy)>68)pressed.dash=true
 }
 if(dlg.on&&i%25===0)pressed.atk=true;
 step();await Promise.resolve();if(i%100===0)render()
}
held.guard=held.atk=held.right=held.left=held.up=held.down=false
if(!G.menu?.title.includes('CONTINUA')||!dune.finish||dune.spawn<8||!dune.refuge||dune.m.hidden||dune.so.hidden||!dune.ji.hidden||!G.prog.ae.dune||G.prog.ae.duneWin!=null)throw Error('Final da fuga '+P.x+' '+P.y+' hp '+P.hp+' alvo '+waypoint+' encontros '+dune.spawn)
if(!G.prog.ae.epitafio||G.ck.name!=='a3kaiser'||!SCN.a3epitafio.cast.m.hidden||!SCN.a3epitafio.cast.s.lie||!SCN.a3epitafio.cast.j.lie||!SCN.a3epitafio.cast.h.lie)throw Error('Desfecho da fronteira')
check(G.prog.ae.frontier,'Vitória sobre Malik');check(!EPITAFIO.plate&&!GOLDWEEK.plate,'Sem telas externas')
for(const shot of ['thor','aperto','soco','nevoa','forca','lamina','casulo','correntes','reliquia','ravina','fenda','queda','magnolia','missao'])if(!shots.has(shot))throw Error('Corte perdido '+shot)
for(const id of ['entrada','audiencia','lancas','cicatriz','pacto','geada','parede','repulsa','pouso','desafio','choque'])check(goldShots.has(id),id)
check(rounds.size===2&&G.prog.ae.kaiser&&G.scene.l.lie&&G.ck.arg.complete,'Queda de Kaiser')
G.menu.sel=G.menu.items.findIndex(i=>i.t==='REVER O CONFRONTO')
menuPick();await ecoWait(28)
if(G.scene.city||G.scene.fx.fallen||G.scene.shot!=='fronteira'||G.fade>0)throw Error('Rever o confronto')
const originalHp=P.hp,originalId=P.id
for(const phase of [0,1]){
 go('a3kaiser',{phase,retry:true});await ecoWait(30)
 const f=G.scene
 for(let i=0;i<3000&&!G.menu;i++)await ecoWait(1)
 check(G.menu?.title==='LÚCIOS CAIU'&&f.l.hp===0,'Derrota '+phase)
 menuPick();await ecoWait(25)
 check(!G.cut&&G.scene.phase===phase&&f.l.hp===f.l.max&&f.k.hp===f.k.max,'Retorno '+phase)
}
go('a3kaiser',{phase:0,retry:true});await ecoWait(25)
const duel=G.scene
duel.l.x=duel.k.x-30
duel.shards.push({x:duel.l.x-14,y:duel.l.y,vx:2,vy:0,life:90})
pressed.pulse=true;await ecoWait(1)
check(duel.k.freeze===119,'Zero Absoluto')
await ecoWait(118)
check(duel.k.freeze===1&&duel.l.hp<duel.l.max&&duel.k.hp===duel.k.max,'Agulhas durante o congelamento')
await ecoWait(1)
check(duel.k.freeze===0&&P.id===originalId&&P.hp===originalHp,'Duração e isolamento')
// A fase antiga 2 deve abrir diretamente no Mar de Sangue.
go('a3kaiser',{phase:2,retry:true});await ecoWait(25)
check(duel.phase===1&&duel.l.power&&duel.combat,'Ressonância e save antigo')
pressed.pulse=true;await ecoWait(1)
check(duel.waves.length===1&&!duel.k.freeze,'Onda viaja antes do contato')
await ecoWait(20)
check(duel.k.freeze>0&&duel.k.hp===duel.k.max-18,'Onda de gelo à distância')
duel.l.x=duel.k.x-31
pressed.dash=true;await ecoWait(14)
check(duel.l.x>duel.k.x&&duel.k.hp===duel.k.max-32,'Um corte por esquiva')
const hero=duel.l
duel.rain.push({age:28,x:hero.x-60,y:hero.y})
await ecoWait(3)
check(hero.hp===hero.max&&!hero.ifr,'Fora da chuva')
duel.rain.push({age:28,x:hero.x,y:hero.y})
await ecoWait(1)
check(hero.hp===hero.max-19,'Chuva dentro do alvo')
devA();devGo('a3room',{id:'bacia',at:[60,940]})
verifyRoads(G.scene)
await ecoWait(36)
G.prog.ae.camp=0;G.prog.lv=12;G.prog.xp=XPN[11];
P.x=3190;P.y=970;await ecoWait(2)
check(!G.scene.leaving&&P.x<3188,'Vila sem nível')
for(const i of [23,14,19,22,23]){
 const [x,y]=ROTAS.bacia.nodes[i];P.x=x+23;P.y=y+43
 ROTAS.tick(G.scene)
 if(i===23&&!!G.scene.loot[23]!==!!G.scene.loot[22])throw Error('Cofre')
}
render()
gainXP(XPN[12]-G.prog.xp);P.x=3190;P.y=970;await ecoWait(24)
check(G.scene.id==='d3','Entrada da vila')
G.prog=newProg();devB(5);G.prog.seen.hallIn=1;G.prog.c2hallClear=1
devGo('c2hall',{});await ecoWait(36)
const hall=G.scene;P.x=hall.L.door[0]-48;await ecoWait(3)
check(!hall.done&&hall.en.length===3,'Reforços do reator')
gainXP(XPN[19]-G.prog.xp);await ecoWait(2);check(!hall.done,'Reator ainda em combate')
for(const e of hall.en)e.dead=true
await ecoWait(2);check(hall.done,'Reator liberado')
devA();G.prog.passiva=1;G.prog.kUnlock=1;G.prog.kSel=1;
devGo('a3room',{id:'d1',at:[380,340]})
let sc=G.scene;G.cut=false;closeDlg();G.fade=0;G.paused=false;closeMenu();
sc.actors=[P];sc.ji.hidden=sc.lu.hidden=true;P.ten=100;P.fx=1;P.fy=0;P.face='s';P.flip=false;P.x=380;P.y=336;sc.en.length=0;
c2Spawn(sc,'escorp',500,336,prng(372));let mob=sc.en[0];Object.assign(mob,{st:'raise',t:6,face:-1,ax:-1,ay:0,mv:0});
camSnap(sc,440,305);kUseAny(sc,'lua')
for(let j=0;j<11;j++){step();await Promise.resolve();camSnap(sc,440,305);render();if(j===9)saveFrame('lua',cv)}

if(P.ten!==85||KP.length!==1||depth!==0)throw Error('Lua Negra ou pilha do Canvas')
KP.length=0;P.skillCd=0;P.ten=100;P.fx=0;P.fy=-1;P.buffT=0;
kUseAny(sc,'lua')
if(KP.length!==1||KP[0].vx!==0||KP[0].vy!==-4.6)throw Error('Lua vertical')
KP.length=0;P.skillCd=0;P.x=380;P.y=336;
const empty={...sc,solids:[],voidAt:null,targets:()=>[]}
kUseAny(empty,'corte')
if(P.x!==380||P.y!==264)throw Error('Corte vertical')
P.skillCd=0;P.buffT=2;P.ten=100
for(let i=0;i<8;i++)kUseAny(empty,'lua')
if(KP.length||P.buffT!==2)throw Error('Spam')
P.buffT=300;G.prog.c2bal=1;step();if(P.buffT!==299)throw Error('Buff duplicado')
P.buffT=0;P.atkT=6;P.dashT=P.stun=0;G.hitstop=G.slow=0;pressed.atk=true;step();step()
if(P.atkT!==14)throw Error('Buffer')
G.hitstop=4;const before=A.on;pressed.mute=true;for(let i=0;i<5;i++){step();if(A.on===before)throw Error('Mute repetido')}
P.dot=true;P.hp=2;updPlayer(empty);if(P.hp>2)throw Error('Cura pelo DOT')
P.dot=false;
function check(v,msg){if(!v)throw Error(msg)}
async function ticks(n,dlgAuto=false){
 for(let i=0;i<n;i++){if(dlgAuto&&(dlg.on||G.menu?.cityGuide)&&i%22===0)pressed.atk=true;step();await Promise.resolve()}
}
const oldEcon=econHud;econHud=()=>{};devBoot();G.prog.tut=true;devGo('corridor');await ticks(35)
for(const [from,to] of [['corredor_principal','sala_2b'],['sala_2b','ala_b'],['ala_b','patio_interno'],['patio_interno','ala_b'],['ala_b','corredor_principal'],['corredor_principal','ala_b'],['ala_b','patio_interno']]){
 const door=G.scene.ints.find(d=>d.label===roomNames[to]);check(door,from+' door '+to)
 P.x=door.x;P.y=door.y;pressed.atk=true;await ticks(35);render();saveFrame('room'+to,cv)
 await new Promise(r=>setImmediate(r));check(G.room===to,'transition')
 if(to==='patio_interno'&&!G.prog.training.dead.length){killEnemy(G.scene,G.scene.en[0]);await ticks(2)}
}
check(G.scene.en.length===2,'respawn')
econHud=oldEcon;G.prog.haruExit=true;G.prog.lv=3;G.prog.xp=XPN[2];G.cut=false;
const gymDoor=G.scene.ints.find(i=>i.exit==='ginasio_selado');
P.x=gymDoor.x;P.y=gymDoor.y;pressed.atk=true;await ticks(4);
check(G.room==='patio_interno'&&!G.cut,'bloqueio do ginásio')
gainXP(XPN[3]-G.prog.xp);pressed.atk=true;await ticks(2);
check(dlg.ch&&dlg.ch.opts.includes('Entrar com Haru'),'confirmar fim dos resgates');
pickChoice(dlg.ch.opts.indexOf('Entrar com Haru'));await ticks(50);check(G.scene.stairs&&G.cut,'subida com Haru');await ticks(194);check(G.zone==='ARENA_BOSS','arena')
devA();devGo('a3zaman',{stage:0})
for(let k=0;k<900&&G.cut;k++){if(dlg.on&&k%22===0)pressed.atk=true;step();await Promise.resolve()}
const jumping=G.scene.allies, peaks=new Map(),launches=new Set()
for(let i=0;i<115;i++){
 step();await Promise.resolve()
 for(const a of jumping){
  const j=a.exitJump;if(!j)continue;
  if(j.t===19)launches.add(i)
  peaks.set(a,Math.max(peaks.get(a)||0,j.actor.z))
  if(j.done)check(j.actor.x<cam.x||j.actor.x>cam.x+VIEW.w,'Aliado desapareceu dentro da tela')
 }
 if(i%6===0)render()
}
check(jumping.length>0&&launches.size===jumping.length&&jumping.every(a=>a.exitJump?.done&&peaks.get(a)>18),'Salto do grupo incompleto')
devA();G.prog.passiva=0;devGo('a3zaman',{stage:1})
await ticks(160,true);let z=G.scene
check(z.wave&&z.allies.every(a=>!a.hidden&&!a.exitJump),'wave group')
z.en=[];z.knives=[];z.exhausted()
for(let i=0;i<1600&&G.name==='a3zaman';i++){
 if(dlg.on&&i%18===0)pressed.atk=true
 if(z.ring?.t===69)pressed.atk=true;
 step();await Promise.resolve()
 if(G.prog.passiva&&G.name==='a3zaman'&&i%13===0){render();if(G.fade===0)saveFrame('impact',cv)}
}
check(z.props[0].hidden&&!z.solids.includes(z.props[0]._sol),'statue');check(G.name==='a3estein'&&G.prog.passiva,'passiva')
await ticks(58);render();saveFrame('estein',cv)
const heroXP=G.prog.xp
G.buff.atk=60;gainXP(500);openInv()
check(P.hpMax===320&&pwr()===4.2&&!INV.on&&G.prog.xp===heroXP,'Ficha e XP de Estein')
G.buff.atk=0

check(P.y-cam.y<VIEW.h-30&&G.scene.m.y-cam.y>45,'missing fighter')
devGo('a3dune',{retry:true});await ticks(560,true);check(!G.cut,'run');check(P.id!=='estein'&&P.hpMax===hpBase(),'Retorno de Hakkai')
P.hp=1;held.right=true;await ticks(124);held.right=false
for(let i=0;i<1000&&!P.dead;i++)await ticks(1)
check(P.dead,'wipe')
await new Promise(r=>setTimeout(r,950));menuPick();await ticks(580,true);
check(!P.dead&&P.hp>0&&!G.cut&&!G.scene.spawn,'retry');
for(let i=0;i<100;i++){burst(1,1,9,['#fff']);clearFx();const e=epNew(0,0,1,1);EPP.push(e)}

check(!PFREE.activeCount&&!EPP.activeCount,'leak')
console.log(process.argv[2],iCase,'casos, duna e Lua Negra OK')
process.exit(0)
}

