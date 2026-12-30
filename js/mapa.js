// O relógio do menu é independente da simulação. Nenhuma animação bloqueia a entrada.
const Mapa=(()=>{
 const clues={
  trip:'O trem vai partir e Mio ainda está com o estojo da irmã.',
  siren:'Rei perdeu contato com a equipe do viaduto.',
  film:'Fumiko achou um envelope com o nome de Shin.',
  bus:'O último ônibus passou. O irmão de Akari sumiu.',
  radio:'Chie captou um pedido de socorro datado de amanhã.',
  pond:'As carpas de Suzu lutam contra a água parada.',
  boat:'Daigo tem três viagens para tirar 18 pessoas do cais.'
 };
 function open({city,origin,groups,inRoom,teaching,initial,remember,close,follow,diary,extras}){
  const points=city.points,pins=Missoes.pins(),[canvas,g]=mkC(1,1);
  const leads=Missoes.entries().filter(e=>!e.started&&!e.done);
  const index=id=>points.findIndex(p=>p.id===id);
  const school=index('school'),clinic=index('clinic');
  const home=inRoom?index('apt'):points.reduce((i,p,j)=>dist(p.x,p.y,origin.x,origin.y)<dist(points[i].x,points[i].y,origin.x,origin.y)?j:i,0);
  const v={canvas,g,city,origin,groups,points,pins,inRoom,selected:initial,level:1,only:false,stage:teaching?0:-1,
   page:-1,path:[],buttons:[],hit:[],born:performance.now(),mark:0,warning:extras.find(b=>b[0]==='clear'&&b[1].startsWith('ADIAR'))?.[1]};
  let drag=null,returnTo=null,pickedQuest=null;
  const guide=()=>v.stage>=0;
  const pickable=()=>!guide()||v.stage===3;
  const active=()=>G.menu?.atlas===api;
  const point=()=>points[v.selected];
  const visible=()=>points.filter(p=>!v.only||pins[p.id]);
  const api={resize,frame,back,zoom,shift,view:v};
  function frame(force=false){
   if(!active()||!v.layout)return;
   const now=performance.now();
   if(!force&&v.sel===G.menu.sel&&(RM||now-v.last<32))return;
   v.sel=G.menu.sel;v.last=now;MapaTela.paint(v,now)
  }
  function resize(){
   if(!active())return;
   MapaTela.measure(v);
   $('mtext').appendChild(canvas);
   // As áreas interativas também funcionam com Tab e leitor de tela.
   const buttons=$('mitems').children,{w,h}=v.layout;
   for(let i=0;i<buttons.length;i++){
    const b=buttons[i],a=v.buttons[i];if(!a)continue;
    Object.assign(b.style,{left:100*a.x/w+'%',top:100*a.y/h+'%',width:100*a.w/w+'%',height:100*a.h/h+'%'});
    b.onfocus=()=>{if(active()){G.menu.sel=i;markMenu();frame(true)}}
   }
   frame(true)
  }
  function describe(){
   const d=point();
   const lead=v.stage===2&&leads.find(e=>e.place===d.id);
   v.resident=lead?Moradores.key(lead.who):null;
   const title=[inRoom?'Em casa':'Sua posição','Missão principal','Missão secundária','Escolha sua rota'];
   const hints=[
    'O losango azul é você. '+(TOUCH?'Toque':'Clique')+' no ! dourado para achar o colégio.',
    'O ! é a missão principal. '+(pins.school[1]==='Encontrar Haru'?'Haru está no Meiryo. ':'Volte ao Meiryo. ')+(points.some(p=>pins[p.id]?.[0]==='?')?'Escolha um ? verde.':'Veja as secundárias.'),
    'O ? marca uma missão opcional. '+(lead?clues[lead.id]:pins[d.id]?'Veja a próxima pista no diário.':'Você já concluiu todas elas.'),
    inRoom?'Marque um lugar. Vista o uniforme para seguir a rota ao sair.':'Escolha um ponto no mapa ou na lista. A trilha mostra o caminho a pé.'
   ];
   v.head=title[v.stage]||'Shibuya';v.hint=hints[v.stage]||'';
   v.status=pins[d.id]?.[1]||groups[d.group];
   const text=d.name+'. '+v.status+'. '+v.hint;
   canvas.setAttribute('aria-label',text);$('ms').textContent=text
  }
  function select(i,z=v.level,instant=false){
   if(i<0||i>=points.length)return;
   const changed=i!==v.selected||!v.path.length;
   v.selected=i;v.level=z;v.mark=performance.now();v.nudge=0;
   if(changed){
    v.path=[origin,...city.grid.route(origin,point())];v.length=0;
    for(let j=1;j<v.path.length;j++)v.length+=dist(v.path[j-1].x,v.path[j-1].y,v.path[j].x,v.path[j].y);
    v.preview=null
   }
   describe();MapaTela.move(v,instant);frame(true)
  }
  function shift(delta){
   if(v.page>=0)return list(delta);
   if(!pickable()){
    if(delta<0&&v.stage>0)return stage(v.stage-1);
    if(delta>0)return stage(v.stage+1);
    return
   }
   let i=v.selected;
   do{i=(i+delta+points.length)%points.length}while(v.only&&!pins[points[i].id]);
   select(i);sfx.blip()
  }
  function zoom(){
   if(v.page>=0)return;
   select(v.selected,v.level>=4?1:v.level*2);
   if(!active())display();sfx.blip()
  }
  function jump(i){
   if(v.page>=0){v.page=-1;select(i);display();return}
   if(!pickable()){
    if(v.stage===0&&i===school)return stage(1);
    if(v.stage>0&&pins[points[i].id]?.[0]==='?'){
     pickedQuest=i;
     return stage(v.stage===2&&i===v.selected?3:2,i)
    }
    v.nudge=performance.now();frame(true);return
   }
   select(i);sfx.blip()
  }
  function stage(n,i){
   if(n===0&&!guide())returnTo={index:v.selected,level:v.level,only:v.only};
   if(n<2)pickedQuest=null;
   if(n>=2&&i==null&&pickedQuest!=null)i=pickedQuest;
   if(n===2&&i==null&&!pins.clinic){
    const other=points.findIndex(p=>pins[p.id]?.[0]==='?');
    if(other>=0)i=other
   }
   v.stage=n;v.page=-1;v.only=false;
   select(i??[home,school,clinic,school][n],n===1||n===2?2:1);display()
  }
  function back(){
   if(v.page>=0){v.page=-1;display();return}
   if(guide()){
    if(returnTo&&(v.stage===0||v.stage===3)){
     const saved=returnTo;returnTo=null;v.stage=-1;v.only=saved.only;
     select(saved.index,saved.level);display()
    }else stage(v.stage===0?3:v.stage-1);
    return
   }
   if(active())closeMenu();
   remember(v.selected);close()
  }
  function list(direction=0){
   const all=visible(),size=5;
   v.pages=Math.ceil(all.length/size);
   if(v.page<0)v.page=Math.floor(Math.max(0,all.indexOf(point()))/size);
   else v.page=(v.page+direction+v.pages)%v.pages;
   v.subset=all.slice(v.page*size,v.page*size+size);display()
  }
  function filter(){
   v.only=!v.only;if(v.only&&!pins[point().id])select(school);display()
  }
  function confirm(){remember(v.selected);sfx.blip();follow(point())}
  function display(){
   const buttons=v.buttons=[];
   const add=(key,t,fn,icon,label)=>buttons.push({key,t,fn,icon,label:label||t});
   if(v.page>=0){
    for(const d of v.subset)add('place',d.name,()=>jump(points.indexOf(d)),d.id);
    add('prev','ANTERIOR',()=>list(-1));add('next','PRÓXIMA',()=>list(1));add('back','VOLTAR AO MAPA',back,null,'VOLTAR')
   }else if(guide()){
    if(v.stage<3){
     const t=['LOCALIZAR O COLÉGIO','VER UMA SECUNDÁRIA','ESCOLHER DESTINO'][v.stage];
     add('primary',t,()=>stage(v.stage+1),['!','?','route'][v.stage])
    }else{
     add('primary',inRoom?'MARCAR E VOLTAR AO QUARTO':'MARCAR ROTA',confirm,'route','MARCAR ROTA');
     add('list','LOCAIS',()=>list(),'list')
    }
    add('zoom','AMPLIAR / REDUZIR',zoom,'zoom','Zoom');
    add('back',v.stage===0?returnTo?'FECHAR GUIA':'PULAR GUIA':v.stage===3&&returnTo?'FECHAR GUIA':'VOLTAR',back)
   }else{
    add('primary','GUIAR ATÉ LÁ',confirm,'route');
    add('diary','DIÁRIO',()=>diary(id=>{v.selected=index(id);confirm()},display),'book');
    add('list','LOCAIS',()=>list(),'list');
    add('zoom','AMPLIAR / REDUZIR',zoom,'zoom','Zoom');
    add('filter',v.only?'TODOS OS LOCAIS':'SÓ MISSÕES',filter,v.only?'flag':'?',v.only?'Ver tudo':'Só missões');
    add('help','REVER GUIA',()=>stage(0),'book','Guia');
    for(const b of extras)add(...b);
    add('continue',inRoom?'VOLTAR AO QUARTO':'CONTINUAR',back,'close','Fechar')
   }
   openMenu({title:v.head,sub:v.hint,text:[],items:buttons,cityGuide:true,atlas:api,guide:true,shift,back:true});
   describe()
  }
  function coords(e){
   const r=canvas.getBoundingClientRect();
   return {x:(e.clientX-r.left)*v.layout.w/r.width,y:(e.clientY-r.top)*v.layout.h/r.height}
  }
  canvas.id='mapa-cidade';canvas.setAttribute('role','img');canvas.setAttribute('aria-live','polite');
  canvas.addEventListener('pointerdown',e=>{
   if(!active()||drag||e.button>0)return;
   e.preventDefault();e.stopPropagation();const p=coords(e),m=v.layout.map;
   if(p.x<m.x||p.x>m.x+m.w||p.y<m.y||p.y>m.y+m.h)return;
   drag={...p,id:e.pointerId,camera:{...v.camera}};canvas.setPointerCapture(e.pointerId)
  });
  canvas.addEventListener('pointermove',e=>{
   if(!drag||drag.id!==e.pointerId||!active())return;
   const p=coords(e),dx=p.x-drag.x,dy=p.y-drag.y;
   if(Math.abs(dx)+Math.abs(dy)<4&&!drag.moved)return;
   drag.moved=true;
   if(drag.camera.z<=1)return;
   v.flight=null;
   const {x,y,z}=drag.camera,{width:w,height:h}=CidadeArte,k=w/(z*v.layout.map.w);
   v.camera={x:clamp(x-dx*k,w/(2*z),w-w/(2*z)),y:clamp(y-dy*k,h/(2*z),h-h/(2*z)),z};frame(true)
  });
  canvas.addEventListener('pointerup',e=>{
   if(!drag||drag.id!==e.pointerId)return;
   const first=drag;drag=null;if(first.moved||!active())return;
   const {x,y}=coords(e);let idx=-1,score=Infinity;
   for(const hit of v.hit){
    const k=dist(x,y,hit.x,hit.y);
    if(k<=hit.r&&k-hit.priority<score){idx=hit.i;score=k-hit.priority}
   }
   if(idx!==-1)jump(idx);else if(!pickable()){v.nudge=performance.now();frame(true)}
  });
  canvas.addEventListener('lostpointercapture',()=>{drag=null});
  canvas.addEventListener('wheel',e=>{
   if(!active()||v.page>=0||performance.now()-(v.wheel||-1e3)<180)return;
   e.preventDefault();v.wheel=performance.now();const z=v.level;
   select(v.selected,e.deltaY<0?Math.min(z*2,4):Math.max(z/2,1))
  },{passive:false});
  select(teaching?home:initial,1,true);display()
 }
 return {open}
})();
