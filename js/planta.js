// A planta local segue as ligações das portas. Pinos de atividades nunca teleportam Hakkai.
const Planta=(()=>{
 const {label,width,wrap,box,icon,badge,star,compass,cream,mint,white,dark,red,blue}=MapaArte;
 const {round:R,floor:F,min,max,abs,sin}=Math;
 // Coordenadas lógicas, nome curto e pictograma. As salas são as mesmas nos dois períodos.
 const morning={
  library:[22,24,'Livros','book'],nurse:[67,24,'Saúde','clinic'],club:[112,24,'Artes','art'],
  classroom:[157,24,'2-B','desk'],roof:[151,74,'Terraço','terrace'],
  school:[90,68,'2º ANDAR','steps'],service:[155,110,'Ala B','relay'],
  canteen:[24,108,'Cantina','lunch'],gym:[95,109,'Quadra','quadra'],
  lobby:[37,148,'Saguão','school'],court:[98,148,'Pátio','fonte'],
  street:[37,189,'Portão','flag'],garden:[98,189,'Jardim','garden']
 };
 const incident={
  ren:[21,22,'Ren','clinic'],studio:[65,22,'Artes','art'],souta:[109,22,'Souta','relay'],haru:[155,22,'Haru','flag'],
  corridor:[89,64,'CORREDOR','steps'],sala_2b:[23,73,'2-B','desk'],ala_b:[110,103,'Ala B','relay'],
  roof:[154,128,'Terraço','terrace'],lobby:[50,137,'Saguão','school'],canteen:[19,181,'Cantina','lunch'],
  patio_interno:[98,176,'Pátio','fonte'],yard:[154,182,'Ginásio','quadra']
 };
 function active(){
  if(!G.prog?.shibuya?.openCity||!G.scene)return false;
  if(G.scene.crise)return !!incident[G.scene.crise.id];
  return Manha.active()&&!G.scene.blackout&&!G.scene.escape2B&&!!morning[Guia.locationId()]
 }
 const shortcut=()=>active()&&!G.scene.crise&&!G.cut&&!G.cine&&!dlg.on&&!INV.on&&!G.menu&&!G.paused;
 const here=()=>G.scene.crise?.id||Guia.locationId();
 function main(){
  if(!G.scene.crise)return 'classroom';
  if(!P.weapon)return 'corridor';
  if(!G.prog.haruExit)return 'haru';
  return progView().lv<accessLv.gym?'patio_interno':'yard'
 }
 function graph(){
  if(G.scene.crise){
   return c1Unlocked()&&P.weapon?[...Guia.fireEdges,['ala_b','haru','Passagem da 2-A a oeste.']]:Guia.fireEdges
  }
  const edges=Guia.edges.filter(([a,b])=>morning[a]&&morning[b]);
  if(shibuya().sketch)edges.push(['court','garden','Portão sudoeste do pátio.']);
  return edges
 }
 function done(k,s){
  return k==='ren'&&s.saved.includes('st1')||k==='studio'&&s.saved.includes('st2')||
   k==='souta'&&s.saved.includes('st3')||k==='haru'&&G.prog.haruExit
 }
 function notes(){
  const s=shibuya();
  return G.scene.crise?{
   ren:'Ren bate no cano da enfermaria.',studio:'Ajude Nao a abrir a saída de Artes.',
   souta:'Religue o painel da 2-B com Souta.',haru:'Chegue à 2-A e abra caminho para Haru.',
   lobby:s.children?'Kuro abriu o atalho para a 2-A.':'Kuro precisa tirar dois alunos do saguão.',
   canteen:s.meds?'O armário já está vazio.':'Procure curativos no balcão.',
   corridor:P.weapon?'Verifique as portas emperradas.':'Pegue o cano junto à porta VIA 2-B.',
   ala_b:c1Unlocked()?'Atalho da 2-A liberado.':'Feche os registros para liberar a 2-A.',
   roof:'Confira o rádio na mochila.',sala_2b:'Vasculhe a bolsa de atletismo.',
   patio_interno:'Prepare a travessia com Haru. Ginásio a partir do nível '+accessLv.gym+'.',
   yard:!G.prog.haruExit?'Encontre Haru antes de seguir.':progView().lv<accessLv.gym?'Treine no pátio até o nível '+accessLv.gym+'.':'Conduza Haru até o ginásio.'
  }:{
   street:'Portão principal para Shibuya.',garden:'Saída lateral para o jardim de Meiryo.',
   school:'Siga o corredor até a sala 2-B.',classroom:'Sente perto da janela para iniciar a aula.',
   lobby:s.drill?'Os calouros conhecem o sinal.':'Ensaie o sinal de saída com Lúcios.',
   service:s.circuit?'Jinichi pode mudar o circuito.':'Escolha com Jinichi onde usar a bateria.',
   canteen:s.breakfast?'Kuro guardou o seu lugar.':'Divida o café da manhã com Kuro.',
   gym:s.volley?'Passe ensaiado com Kuro.':'Acerte três passes com Kuro.',
   court:s.trainPrint?'O desenho está na bolsa.':s.trainPhoto?'Entregue a foto a Nao.':s.sketch?'Vá pelo jardim até o vão leste.':'Converse com Nao junto à fonte.',
   roof:s.roof?'Haru guarda a lembrança de vocês.':'Passe alguns minutos com Haru.',
   nurse:s.given?'Ren aprendeu o sinal.':s.bird?'Entregue a dobradura a Ren.':'Descubra o que aflige Ren.',
   club:s.ren&&!s.bird?'Peça a dobradura a Nao.':'Examine o cavalete do canto.',
   library:s.radio&&!s.map?'Mostre a gravação a Souta.':'Fale com Souta sobre o rádio.'
  }
 }
 function optional(k,s){
  return G.scene.crise?['ren','studio','souta'].includes(k)&&!done(k,s)||k==='lobby'&&!s.children||k==='canteen'&&!s.meds:
   ({lobby:!s.drill,service:!s.circuit,canteen:!s.breakfast,gym:!s.volley,roof:!s.roof,
    nurse:!s.given&&(!s.ren||s.bird),club:s.ren&&!s.bird,court:!s.trainPrint,library:s.radio&&!s.map})[k]
 }
 // Saída de cada ambiente, na mesma posição usada pelas interações.
 const doors={
  lobby:{school:Campus.up,court:Campus.east,street:Campus.south,canteen:[451,138]},
  court:{lobby:Campus.west,garden:C1WAY.courtGate,service:Campus.east,gym:Campus.gate},
  canteen:{lobby:Campus.south},gym:{court:Campus.south},roof:{school:Campus.west},
  service:{school:C1WAY.maintenance,court:Campus.west},
  school:{lobby:C1WAY.school,service:[860,233],roof:[962,181],library:[141,112],
   nurse:[351,112],club:[561,112],classroom:[781,112]},
  classroom:{school:C1WAY.classroom}
 };
 let last='',way=[];
 function route(at,to){
  const key=[at,to,!!shibuya().sketch].join('/');
  if(key!==last){last=key;way=Guia.path(at,to,graph())}
  return way
 }
 function guide(){
  const s=shibuya(),at=here(),to=s.track||'classroom';
  if(!morning[at]||G.scene.crise)return;
  const next=route(at,to)[1],door=doors[at]?.[next];
  let x,y;
  if(door)[x,y]=door;
  else if(at==='classroom'&&to===at){x=G.scene.hseat.x;y=G.scene.hseat.y+14}
  else if(G.name==='room'&&next){x=G.scene.mapW/2;y=G.scene.mapH-12}
  else return;
  const left=R(cam.x),top=R(cam.y),right=left+VIEW.w,bot=top+VIEW.h;
  const u=clamp(R(x),left+12,right-12),v=clamp(R(y)-31,top+27,bot-30);
  if(u===x&&v===R(y)-31){
   badge(ctx,u,v+(RM?0:R(sin(G.t*.08))),to==='classroom'?'!':'?');return
  }
  // Fora do enquadramento, uma seta aponta só até a próxima porta.
  const dx=x-u,dy=y-31-v,angle=abs(dx)>abs(dy)?dx>0?0:Math.PI:dy>0?Math.PI/2:-Math.PI/2;
  ctx.save();ctx.translate(u,v);ctx.rotate(angle);
  for(let i=-4;i<=4;i++){
   const z=3-abs(i);fill(ctx,z-2,i-1,6,3,dark)
  }
  for(let i=-4;i<=4;i++)fill(ctx,2-abs(i),i,3,1,to==='classroom'?cream:mint);
  ctx.restore()
 }
 function hud(){
  const s=shibuya(),fire=G.scene.crise,at=here(),field=fire?'escape':'track';
  if(G.scene.evacuating||G.scene.rescuing)return OBJ;
  const target=s[field];
  if(target&&(target===at||fire&&done(target,s)))delete s[field];
  if(s[field]){
   const key=[at,s[field],!!P.weapon,!!s.sketch,!!fire,c1Unlocked()].join('/');
   if(G.routeId!==key){
    const edges=graph(),p=Guia.path(at,s[field],edges);
    if(p.length<2){delete s[field];return OBJ}
    G.routeId=key;G.routeText=Guia.heading(p,edges)
   }
   return G.routeText
  }
  if(fire)return OBJ;
  return ({lobby:'2-B · escada central',school:'Sala 2-B · corredor leste',classroom:'Iniciar aula · carteira da janela',
   court:s.outside?'Saída do jardim a sudoeste':null})[at]||OBJ||'Volte à sala 2-B'
 }
 function open(target){
  const s=shibuya(),fire=!!G.scene.crise,at=here(),nodes=fire?incident:morning;
  const keys=Object.keys(nodes).filter(k=>k!=='garden'||s.sketch),edges=graph(),goal=main(),info=notes();
  const name=k=>({garden:'Portão do jardim',street:'Portão principal',school:'Corredor do 2º andar',service:'Manutenção · Ala B',
    yard:'Ginásio',ren:'Enfermaria · Ren',souta:'Painel · Souta',haru:'Sala 2-A · Haru',studio:'Artes · Nao',classroom:'Sala 2-B'})[k]||(fire?Guia.evacuation:Guia.school)[k][2];
  const [canvas,g]=mkC(1,1),v={campus:true,canvas,g,stage:-1,page:-1,buttons:[],at,nodes,fire,keys,edges,goal,
   name,info,hit:[],time:performance.now(),hints:keys.filter(k=>optional(k,s)),saved:keys.filter(k=>fire&&done(k,s))};
  const api={view:v,frame,resize,back,zoom:()=>select(goal),shift};
  function shown(){return G.menu?.atlas===api}
  function frame(force=false){
   if(!shown()||!v.layout)return;
   const now=performance.now();
   if(!force&&v.sel===G.menu.sel&&(RM||now-v.last<32))return;
   v.sel=G.menu.sel;v.last=now;paint(v,now)
  }
  function select(k){
   v.selected=k;v.start=performance.now();v.path=Guia.path(at,k,edges);
   v.step=v.path.length>1?Guia.heading(v.path,edges):'Você está aqui.';
   v.note=v.saved.includes(k)?'Já saiu em segurança.':info[k];
   canvas.setAttribute('aria-label',name(k)+'. '+v.note+' '+v.step);
   frame(true)
  }
  function shift(n){select(keys[(keys.indexOf(v.selected)+n+keys.length)%keys.length]);sfx.blip()}
  function back(){if(shown())closeMenu();G.paused=false;releaseControls()}
  function mark(){
   const k=v.selected,field=fire?'escape':'track';
   if(k===at||v.saved.includes(k))delete s[field];else s[field]=k;
   if(!fire&&k!=='street'&&k!=='garden')delete s.outside;
   if(fire)Incendio.save();else Manha.save();
   back();toast(v.path.length>1?v.step:v.note)
  }
  function resize(){
   if(!shown())return;
   MapaTela.measure(v);$('mtext').appendChild(canvas);
   const {w,h}=v.layout;
   for(let i=0;i<v.buttons.length;i++){
    const a=v.buttons[i],b=$('mitems').children[i];if(!b)continue;
    Object.assign(b.style,{left:a.x*100/w+'%',top:a.y*100/h+'%',width:a.w*100/w+'%',height:a.h*100/h+'%'});
    b.onfocus=()=>{if(shown()){G.menu.sel=i;markMenu();frame(true)}}
   }
   frame(true)
  }
  function add(key,t,fn,icon){v.buttons.push({key,t,fn,label:t,icon})}
  function cycle(){
   const a=v.hints.length?v.hints:[goal];
   select(a[(a.indexOf(v.selected)+1)%a.length]);display()
  }
  function display(){
   openMenu({title:'MEIRYO',text:[],items:v.buttons,cityGuide:true,atlas:api,guide:true,shift,back:true})
  }
  G.paused=true;releaseControls();
  add('primary','MARCAR ROTA',mark,'route');add('goal','Objetivo',()=>{select(goal);display()},'flag');
  add('prev','Anterior',()=>{shift(-1);display()});add('next','Próximo',()=>{shift(1);display()});
  add('help',fire?'Resgates':'Shibuya',fire?cycle:()=>Cidade.plan(display),fire?'clinic':'school');
  add('back','Fechar',back);
  canvas.id='mapa-meiryo';canvas.setAttribute('role','img');canvas.setAttribute('aria-live','polite');
  canvas.addEventListener('pointerdown',e=>{
   if(!shown()||e.button>0)return;
   e.preventDefault();e.stopPropagation();
   const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*v.layout.w/r.width,y=(e.clientY-r.top)*v.layout.h/r.height;
   const near=v.hit.filter(h=>abs(x-h.x)<=h.w&&abs(y-h.y)<=16)
    .sort((a,b)=>dist(x,y,a.x,a.y)-dist(x,y,b.x,b.y))[0];
   if(near){select(near.id);sfx.blip()}
  });
  const first=target||s[fire?'escape':'track'];
  select(keys.includes(first)?first:goal);display()
 }
 const fill=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 function backdrop(k,fire){
  const room=({street:'lobby',garden:'court',patio_interno:'court',yard:'gym'})[k]||k;
  if(['lobby','court','gym','canteen','roof','service'].includes(room))return MeiryoArt.bg(room,fire);
  if(['classroom','sala_2b'].includes(k))return SR.cls||C1ENV.classroom;
  const id=({studio:'club',ren:'nurse'})[k]||k;
  if(ROOMS[id])return ROOMS[id].cv||C1ENV['room_'+id];
  return fire?ENV.cor:ENV.corClean
 }
 function panel(v,g,t){
  const {room:{x,y,w,h},top}=v.layout,k=v.selected;
  const note=wrap(v.note,w-16),steps=wrap(v.step,w-16),tint=v.saved.includes(k)?mint:v.fire?'#ffac85':cream;
  const split=top-10-steps.length*10,mid=split-note.length*10-9;
  const height=mid-y-25;
  const img=backdrop(k,v.fire);
  box(g,x,y,w,mid-y-2,'#1b1930','#a28599');
  if(height>6&&img?.width){
   const W=w-6,f=min(img.width/W,img.height/height,1.86),sw=R(f*W),sh=R(f*height);
   const cor=img===ENV.cor||img===ENV.corClean;
   const center=cor?({ren:141,studio:561,souta:781,haru:921,school:781,corridor:781})[k]||img.width/2:img.width/2;
   const sx=clamp(R(center-sw/2),0,img.width-sw);
   const sy=clamp(R((cor?88:k==='lobby'?178:k==='court'?156:(k==='classroom'||k==='sala_2b')?151:img.height*.4)-sh*.5),0,img.height-sh);
   g.drawImage(img,sx,sy,sw,sh,x+3,y+3,W,height);
   if((k==='classroom'||k==='sala_2b')&&PROP.desk?.length){
    g.save();g.beginPath();g.rect(x+3,y+3,W,height);g.clip();
    for(let j=0;j<4;j++)for(let i=0;i<5;i++){
     const im=PROP.desk[(i+j)&1];
     g.drawImage(im,x+3+R((46+i*72-sx)*W/sw),y+3+R((112+j*42-sy)*height/sh),R(im.width*W/sw),R(im.height*height/sh))
    }
    g.restore()
   }
   const who=({lobby:v.fire?'kuro':'lucios',service:'jinichi',court:'st2',studio:'st2',gym:'kuro',haru:'haru',nurse:'st1',ren:'st1',library:'st3',souta:'st3',classroom:'teacher',roof:v.fire?null:'haru'})[k];
   if(who&&height>21&&!v.saved.includes(k)){
    const frame=charFrame(who,'d','idle',F(t/12)%2),z=min(1.37,height/48),w1=R(32*z);
    g.drawImage(frame,x+R(.68*w)-F(w1*.5),y+3+height-R(48*z),w1,R(48*z))
   }
   if(v.fire)fill(g,x+3,y+3,W,height,'#5214304d');
   if(!RM)for(let i=0;i<11;i++){
    const u=x+4+((i*41+F(t/4))%(W-3)),j=(i*13+F(t/3))%(height-2);
    fill(g,u,y+4+(v.fire?height-j-2:j),2,1,v.fire?'#ffd175':'#ffbcd2')
   }
  }
  g.drawImage(icon(v.nodes[k][3]),x+5,mid-20);
  label(g,v.name(k),x+23,mid-16,tint);
  note.forEach((l,i)=>label(g,l,x+6,mid+2+i*10,white));
  box(g,x,split-3,w,top-split+1,'#212139','#6b628e');
  steps.forEach((l,i)=>label(g,l,x+7,split+3+i*10,mint))
 }
 function paint(v,now){
  const {g,layout:{w,h,map:m},fire,at,goal,keys,nodes,selected:k}=v;
  const t=RM?0:F((now-v.time)*.03),elapsed=RM?5000:now-v.start;
  const dim='#a9afd3',accent=fire?'#ff9876':cream;
  g.setTransform(2,0,0,2,0,0);MapaTela.sky(v,g,t);
  compass(g,15,14);label(g,'MEIRYO',30,9,'#683453','l',2);label(g,'MEIRYO',30,7,accent,'l',2);
  if(w>290)label(g,fire?'EVACUAÇÃO':'ANTES DO SINAL',119,10,white);
  if(w>362)label(g,fire?'SALVOS '+shibuya().saved.length+'/3':Manha.time(),w-90,10,mint,'r');
  const x0=m.x,y0=m.y,pt=id=>{const [x,y]=nodes[id];return [x0+R(x*m.w/180),y0+R(y*m.h/210)]};
  box(g,m.x-4,m.y-4,m.w+8,m.h+8,'#151933',accent,'#655174');
  g.save();g.beginPath();g.rect(m.x,m.y,m.w,m.h);g.clip();
  for(let y=1;y<m.h;y+=8)for(let x=1;x<m.w;x+=8)fill(g,x+x0,y+y0,1,1,fire?'#683949':'#333558');
  function link(a,b){
   const [x,y]=pt(a),[u,j]=pt(b),path=[[x,y]];
   const trunk=a==='school'||b==='school'||a==='corridor'||b==='corridor';
   if((a==='lobby'&&b==='school')||(b==='lobby'&&a==='school')){
    const col=x0+R(m.w*0.29);
    path.push([col,y],[col,j])
   }else if((a==='court'&&b==='service')||(a==='service'&&b==='court')){
    const west=a==='court';
    path.push(west?[u,y]:[x,j])
   }else if(abs(x-u)>2&&abs(y-j)>2){
    const k=trunk&&min(y,j)<y0+40?y0+R(m.h*.219):R((y+j)/2);
    path.push([x,k],[u,k])
   }
   path.push([u,j]);return path
  }
  for(const [a,b] of v.edges){
   const p=link(a,b);
   for(let i=1;i<p.length;i++){
    const [x,y]=p[i-1],[u,j]=p[i];
    for(const size of [2,1])fill(g,min(x,u)-size,min(y,j)-size,abs(u-x)+1+size*2,abs(j-y)+1+size*2,size===2?'#252644':fire?'#845665':'#63658b')
   }
  }
  let n=0;
  for(let i=1;i<v.path.length;i++){
   const p=link(v.path[i-1],v.path[i]);
   for(let j=1;j<p.length;j++){
    const [x,y]=p[j-1],[u,b]=p[j],d=max(1,abs(u-x),abs(b-y));
    for(let h=0;h<=d;h++,n++){
     if(n>elapsed*.42)break;
     fill(g,x+R(h*(u-x)/d)-1,y+R(h*(b-y)/d)-1,3,3,(n+2000-F(t/2))%10<4?'#fff5be':'#ed9544')
    }
   }
  }
  v.hit.length=0;
  for(const id of keys){
   const [x,y]=pt(id),short=nodes[id][2],wide=width(short),size=max(13,F(wide/2)+2);
   const current=id===at,focus=k===id,safe=v.saved.includes(id);
   const col=current?blue:focus?cream:safe?mint:'#9e88a4';
   fill(g,x-size-1,y-12,2*size+3,28,dark);fill(g,x-size,y-11,2*size+1,25,col);
   fill(g,x-size+1,y-10,2*size-1,23,current?'#223857':focus?'#51334a':fire?'#392239':'#262743');
   fill(g,x-size+1,y+4,2*size-1,9,'#15152b');
   g.drawImage(icon(nodes[id][3]),x-7,y-11);
   label(g,short,x,y+5,col===blue?blue:white,'c');
   if(id===goal||v.hints.includes(id)){
    const sign=id===goal?'!':'?',h=R(sin(t*.16));
    badge(g,x+10,y-10+h,sign)
   }
   if(safe)label(g,'OK',x+4,y-11,mint);
   if(current)MapaTela.diamond(g,x-10,y-10,blue);
   if(focus){
    const d=R(max(0,4-elapsed/65));MapaTela.brackets(g,x,y,15+d,cream);
    if(t%50<15)star(g,x-14,y+13,white,2)
   }
   v.hit.push({id,x,y,w:max(16,size)})
  }
  g.restore();panel(v,g,t);
  for(let i=0;i<v.buttons.length;i++)MapaTela.button(g,v.buttons[i],v.sel===i,v,t)
 }
 return {open,active,shortcut,hud,main,graph,guide}
})();
