/* Persistência da campanha. Um único setItem por ponto, cópia independente
   em memória. Repetições, treino e partidas normais têm destinos distintos. */
const MORNING_SAVE='mensageiro.jornada.1';
const Journey=(()=>{
 const copy=x=>JSON.parse(JSON.stringify(x));
 const slots=[MORNING_SAVE,'chumon_ck3_shibuya_amanhecer','chumon_ck3'];
 let volatile=null;
 function valid(s){
  return !!(s&&typeof s.name==='string'&&Object.hasOwn(SCN,s.name)&&s.prog&&Number.isInteger(s.prog.lv)&&s.prog.lv>0&&s.prog.lv<=XPN.length&&Number.isFinite(s.prog.xp)&&s.prog.xp>=0&&(!s.arg||typeof s.arg==='object')&&(!s.version||s.version===1))
 }
 function read(){
  if(volatile)return copy(volatile);
  for(const key of slots)try{
   const d=JSON.parse(localStorage.getItem(key));
   if(valid(d)){
    if(d.name==='a3mag'&&d.prog.ae?.throne&&d.arg?.at?.[0]===1300&&key!==MORNING_SAVE){d.name='a3map';d.arg={}}
    return d
   }
  }catch{}
  return valid(G.hotCk)?copy(G.hotCk):null
 }
 function save(name,arg){
  if(!P||!G.prog||G.practice||G.replay||!Object.hasOwn(SCN,name))return;
  const stats={...G.stats,elapsed:Math.max(0,performance.now()-(G.stats?.start||0))};delete stats.start;
  const data={version:1,name,arg:arg||null,stats,prog:G.prog,col:G.col,weapon:!!P.weapon,
   p:{hp:P.hp,ten:P.ten,risk:P.risk||0},saved:progView().saved,buff:G.buff,
   respawn:Math.max(0,(G.prog.training?.until||0)-G.t)};
  const bytes=JSON.stringify(data);G.ck=JSON.parse(bytes);
  try{localStorage.setItem(MORNING_SAVE,bytes);volatile=null}
  catch{
   if(!volatile)toast('Sem espaço para salvar. Mantenha esta aba aberta.');
   volatile=JSON.parse(bytes)
  }
 }
 function init(ck){
  if(INV.on)closeInv();releaseControls();closeMenu();CD.length=0;
  G.replay=false;G.paused=false;G.status='';G.buff={ten:0,atk:0,def:0};
  G.stats=newStats();G.prog=newProg();newPlayer();
  if(!G.practice)G.ck=ck?copy(ck):null;
  if(!ck)return;
  const c=copy(ck),pr=G.prog;
  Object.assign(pr,c.prog);if(!c.version&&c.prog)migrateXP(pr);pr.items={...newProg().items,...c.prog?.items};
  pr.col=c.prog?.col||c.col||{pages:[],mem:[]};
  if(pr.training)pr.training.until=c.respawn?G.t+clamp(c.respawn,0,900):0;
  if(c.saved&&!pr.saved)pr.saved=c.saved;
  if(c.stats){Object.assign(G.stats,c.stats);G.stats.start=performance.now()-Math.max(0,c.stats.elapsed||0)}
  if(!pr.vow&&G.stats.voto)pr.vow=G.stats.voto;
  for(const key of Object.keys(G.buff))G.buff[key]=clamp(Number(c.buff?.[key])||0,0,key==='ten'?3600:2700);
  P.hpMax=hpBase();P.hp=clamp(c.p?.hp??P.hpMax,1,P.hpMax);P.ten=clamp(c.p?.ten||0,0,100);
  P.risk=clamp(c.p?.risk||0,0,100);P.weapon=!!c.weapon
 }
 function retry(){
  const c=G.ck;if(!c||G.practice||G.replay||G.name!==c.name)return false;
  const deaths=G.stats.deaths;
  init(c);G.stats.deaths=deaths;P.hp=P.hpMax;
  go(c.name,{...copy(c.arg||{}),retry:true});return true
 }
 function repeat(name){
  G.replay=true;G.prog=copy(G.prog);G.stats=copy(G.stats);
  CD.length=0;G.buff={ten:0,atk:0,def:0};go(name,{})
 }
 function locationOf(d){
  const a=d.arg||{};
  if(d.name==='epi'&&a.reunion)return 'Meiryo · reencontros';
  if(d.name==='yard')return a.vow?'Voto de Sacrifício':a.rescue?'Resgate de Haru':a.phase===4?'Duelo desperto':a.phase===3?'Barreira':'Escolta de Haru';
  if(d.name==='a3zaman')return ['Al-Zaman','Defesa da praça','Falange'][a.stage||0];
  if(d.name==='a3kaiser')return a.complete?'Fim do capítulo':'Kaiser';
  if(d.name==='c2room')return C2R[a.id]?.n||'Ilhas de Psico';
  if(d.name==='c2cave')return 'Gruta das Runas';
  if(d.name==='c2chain')return 'Corrente Invisível';
  if(d.name==='beltRoof')return 'Telhados de Belt';
  if(d.name==='beltTailor')return 'Alfaiataria';
  if(d.name==='beltTav')return 'Taverna';
  if(d.name==='c2docks')return 'Cais do Leste';
  if(d.name==='c2reactor')return 'Julios · '+(a.phase||'A');
  return ({apt:'Apartamento',cidade:'Shibuya',campus:'Escola',classroom:'Sala 2-B',corridor:'Corredor',schoolLoop:'Meiryo',epi:'Ginásio',a3map:'Rumo a Askaddin',a3dune:'Duna',a3estein:'Estein',a3mag:'Magnólia',a3malik:'Malik',c2canal:'Canal',c2hall:'Estaleiro'})[d.name]||
   (d.name.startsWith('a3')?'Aetheria':/^(belt|c2)/.test(d.name)?'Belt':'Shibuya')
 }
 return {read,save,init,retry,repeat,locationOf}
})();
function readCampaign(){return Journey.read()}
function saveCk(name,arg){Journey.save(name,arg)}
function start(ck){
 A.init();Journey.init(ck);
 if(!ck){G.fade=1;go('prologue');return}
 if(ck.name==='cidade'){Cidade.campaign(ck.arg||{});return}
 go(ck.name,{...JSON.parse(JSON.stringify(ck.arg||{})),retry:true})
}

/* Revisão do ponto de retorno. A campanha só começa ao confirmar. */
function previewJourney(ck){
 closeMenu();releaseControls();INV.resume=ck;G.paused=INV.on=true;
 INV.host.hidden=false;renderInv()
}
function confirmJourney(ok){
 const ck=INV.resume;INV.resume=null;closeInv();
 if(ok)start(ck);else go('title')
}
function drawJourney(c,w,h,narrow){
 const ck=INV.resume,p=ck.prog,place=Journey.locationOf(ck);
 const chapter=ck.name.startsWith('a3')?3:/^(c2|belt)/.test(ck.name)?2:1;
 const width=narrow?412:740,x=(w-width)/2,y=narrow?84:46,height=h-2*y;
 const ink='#12162c',gold='#ffda96',white='#fff5de',light='#c3c8e4',mint='#96ecda';
 const bar=(x,y,a,b,t)=>{c.fillStyle=t;c.fillRect(x,y,a,b)};
 function label(s,x,y,t,size,max=width-44,align='center'){
  c.fillStyle=t;c.font='bold '+size+'px Arial, sans-serif';c.textAlign=align;c.textBaseline='middle';c.fillText(String(s),x,y,max)
 }
 bar(0,0,w,h,'#0e1126');
 const sky=c.createLinearGradient(0,y,0,h-y);
 sky.addColorStop(0,'#5e456a');sky.addColorStop(.5,'#302c53');sky.addColorStop(1,'#191d37');
 bar(x-2,y-2,width+4,height+4,'#b89a72');bar(x,y,width,height,sky);
 for(let i=0;i<146;i++)bar(x+11+(i*173)%(width-22),y+5+(i*39)%(height-10),2,2,i%3?'#fffae040':'#ffd58480');
 for(const sx of [x,x+width])for(const sy of [y,y+height]){
  for(let j=-6;j<=6;j++)bar(sx+j,sy-6+Math.abs(j),1,13-2*Math.abs(j),gold)
 }
 label('CAPÍTULO '+chapter+'    /    PONTO DE RETORNO',w/2,y+29,gold,16);
 label(place,w/2,y+76,white,narrow?29:36);
 const line=y+117;
 bar(x+32,line,width-64,2,'#ac8793');
 const face=narrow?96:142,fy=line+(narrow?16:52),fx=narrow?(w-face)/2:x+50;
 const id=ck.name==='a3estein'?'estein':ck.name==='a3kaiser'?'lucios':'hakkai';
 bar(fx-3,fy-3,face+6,face+6,gold);bar(fx,fy,face,face,ink);
 c.drawImage(FACES.frame(id,'n',ck.name==='yard'&&ck.arg?.phase===4?'v':'',face),fx,fy,face,face);
 const startX=narrow?x+18:x+228,endX=x+width-(narrow?18:40),startY=line+(narrow?129:29);
 const items=Object.values(p.items||{}).reduce((s,v)=>s+v,0);
 const rows=[['Shin Hakkai','Nv. '+p.lv],['Provisões',items],['Moedas',p.coins||0],['Quedas',ck.stats?.deaths||0]];
 for(const [i,[key,value]]of rows.entries()){
  const yy=startY+50*i;
  bar(startX,yy,endX-startX,46,ink+'a6');
  label(key,startX+18,yy+23,light,18,195,'left');label(value,endX-18,yy+23,mint,20,118,'right')
 }
 const ty=y+height-129;
 const desc=ck.name==='a3zaman'&&ck.arg?.stage===2?'O Apagão já começou. Rompa a falange.':
  ck.name==='yard'&&ck.arg?.phase===4?'Voto de Sacrifício   ×'+(2+(ck.arg.vn??3)*.4).toFixed(1).replace('.',','):
  ck.name==='a3kaiser'&&ck.arg?.complete?'Confronto concluído. Escolha o que deseja rever.':
  ck.version?'Itens e efeitos do último ponto salvo.':'A versão anterior do seu progresso será preservada.';
 label(desc,w/2,ty,white,narrow?16:19);
 const bw=(width-78)/2;
 for(let i=0;i<2;i++){
  const xx=x+30+i*(bw+18),yy=ty+38;
  bar(xx,yy,bw,56,i?gold:ink);
  label(i?'Retomar':'Voltar',xx+bw/2,yy+28,i?ink:white,21);
  INV.actions.push({x:xx,y:yy,w:bw,h:56,run:()=>confirmJourney(!!i)})
 }
 if(!TOUCH)label('Z   Retomar       Esc   Voltar',w/2,h-18,light,15);
 INV.canvas.ariaLabel='Retomar em '+place+'. Nível '+p.lv
}

/* Acesso direto para testes. O estado de cada exercício é descartável. */
function journeyPractice(mode='jornada'){
 const world=mode==='mundo';
 const options=world?[
  ['RUA E RIO',3,'street',{ret:landing(C1WAY.riverSt,46)}],
  ['FONTE E NAO',3,'campus',{id:'court',at:[155,202,-1,0]}],
  ['SALA 2-B',3,'classroom',{}],
  ['BOLSA',4,'corridor',{}],
  ['EVACUAÇÃO',2,'evacuate',{}],
  ['ESFERA',4,'yard',{phase:4,vn:5}],
  ['ARQUIPÉLAGO',9,'c2room',{id:'ecos',at:[60,1060]}],
  ['TRÊS LUAS',26,'a3room',{id:'bacia',at:[65,940]}]
 ]:[
  ['ABRIR A BOLSA',4,'corridor',{}],
  ['ESCOLTA DE HARU',4,'yard',{phase:2}],
  ['EXECUTOR',4,'yard',{phase:4,vn:5}],
  ['QUIMERA',10,'c2room',{id:'covil',at:[190,186]}],
  ['CANAL',16,'c2canal',{}],
  ['JULIOS',20,'c2reactor',{phase:'B'}],
  ['FALANGE',28,'a3zaman',{stage:2}],
  ['MALIK',28,'a3malik',{}],
  ['KAISER',28,'a3kaiser',{phase:0}]
 ];
 function play(lv,name,arg){
  if(name==='evacuate'){Queda.train(true);return}
  G.practice={col:G.col,prog:G.prog,stats:G.stats,buff:G.buff};
  const pr=newProg(),later=lv>10,last=lv>20;
  Object.assign(pr,{tut:true,lv,xp:XPN[lv-1],coins:48,c1done:lv>=10||name==='c2room',c2:lv>=10||name==='c2room',
   c2boss:later,c2outfit:later,c2bal:later,kUnlock:lv>=20,passiva:last&&name!=='a3zaman',
   c2inv:later?{tav:true,cais:true}:{},haruExit:name==='yard'});
  Object.assign(pr.items,{onigiri:2,cha:1,curativo:2,pao:1,frag:1});
  if(world&&lv<4){
   Object.assign(pr.seen,{hunters:1,bread:1,seated:1});
   if(name!=='street')Object.assign(pr.seen,{friends:1,promise:1,inSchool:1,meiryo:1})
  }
  if(last)pr.ae={clk:.2,sede:0,estein:name==='a3malik'?1:0};
  if(name==='corridor'){pr.col.mem=[0,1];pr.col.pages=[2];pr.shibuya={saved:[],cleared:[],signal:[],visited:[],radio:true,roof:'photo'}}
  start({name,version:1,prog:pr,weapon:name==='yard',p:{ten:60},arg});
  if(name==='corridor'){
   P.hp=P.hpMax-47;P.ten=44;
   openInv()
  }else if(lv>=10)P.hp=P.hpMax
 }
 if(mode==='bolsa'){G.skipTraining=true;play(4,'corridor',{});return}
 openMenu({title:world?'ETAPA 2 · EXPLORAÇÃO':'JOGABILIDADE',sub:'TREINO · NÃO ALTERA A CAMPANHA',
  items:[...options.map(([t,...args])=>({t,fn:()=>play(...args)})),{t:'JOGO COMPLETO',fn:()=>{G.skipTraining=true;go('title')}}]})
}
