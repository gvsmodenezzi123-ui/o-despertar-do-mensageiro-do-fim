/* Bolsa de viagem. A lista e a previsão de uso descrevem o estado da partida.
   O desenho usa uma prancheta por orientação. Coordenadas de toque em CSS. */
const INV={on:false,tab:0,sel:0,actions:[],canvas:document.createElement('canvas'),host:document.createElement('div')};
INV.host.id='satchel';INV.host.hidden=true;INV.host.role='dialog';INV.host.ariaLabel='Inventário';
INV.host.appendChild(INV.canvas);document.body.appendChild(INV.host);

function previewItem(k){
 const it=ITEMS[k];
 if(!it||!P||P.dead||P.hp<=0||P.id==='estein'||!(G.prog?.items[k]>0))return null;
 const hp=Math.min(it.hp||0,Math.max(0,P.hpMax-P.hp));
 const ten=Math.min(it.ten||(it.buff==='ten'?30:0),Math.max(0,100-P.ten));
 const water=it.agua&&G.prog.ae?.sede>0;
 const buff=it.buff&&!(G.buff[it.buff]>0)?it.buff:null;
 const effects=[];
 if(hp)effects.push('+'+Math.ceil(hp)+' HP');
 if(ten)effects.push('+'+Math.ceil(ten)+' de Tensão Vital');
 if(water)effects.push('Mata a sede');
 if(buff)effects.push(BUFFN[buff]+' por '+it.bt/60+' s');
 const label=effects.join('   ·   ')||(it.buff?'Efeito ativo por mais '+Math.ceil(G.buff[it.buff]/60)+' s':'Sem efeito agora');
 return {hp,ten,water,buff,label,ok:effects.length>0}
}
function useItem(k){
 const t=previewItem(k);if(!t?.ok)return false;
 G.prog.items[k]--;P.hp+=t.hp;P.ten+=t.ten;
 if(t.water)G.prog.ae.sede=0;
 if(t.buff)G.buff[t.buff]=ITEMS[k].bt;
 addWord(t.label,P.x,P.y-48,'#8cf5c7');sfx.ok();econHud(true);return true
}
function invEntries(){
 const pr=G.prog;
 if(INV.tab===0)return Object.keys(ITEMS).filter(k=>pr.items[k]>0).sort((a,b)=>+(b===pr.pin)-+(a===pr.pin))
  .map(k=>({k,n:ITEMS[k].n,d:ITEMS[k].d,c:pr.items[k],preview:previewItem(k)}));
 if(INV.tab===1){
  const l=[];
  for(const [i,s] of KSK.entries())if(kOk(i))l.push({n:s.n,d:s.d,k:s.id,skill:i,c:s.c+' TV'});
  if(G.name==='yard'&&G.scene.phase===4)l.push({n:'Esfera',k:'pulse',c:Esfera.cost+' TV',d:'A esfera busca a cabeça do Executor. Lance quando ele baixar a guarda. Rebatidas e esquivas perfeitas acumulam até três cargas.'});
  else if(!l.length)l.push({n:'Pulso',k:'pulse',c:'30 TV',d:'Após o terceiro golpe, use Pulso para dobrar o dano da onda e reduzir o risco de Ruptura.'});
  if(pr.c2bal&&!pr.kUnlock)l.push({n:'Equilíbrio',k:'lua',d:'Com a Tensão Vital cheia, segure Pulso para dobrar a força e acelerar os movimentos por 15 segundos.'});
  if(progView().awake)l.push({n:'Voto de Sacrifício',k:'voto',d:'No ginásio, cada batida acertada ampliou a força de Shin Hakkai.'+(pr.vow?' Multiplicador alcançado no despertar ×'+pr.vow.toFixed(1).replace('.',',')+'.':'')});
  l.push({n:'Esquiva',k:'dash',d:'Indique uma direção e use a esquiva. Se passar por um golpe no último instante, você ganha uma abertura para atacar.'});
  l.push({n:'Guarda',k:'shield',d:'Apare de frente no instante do impacto e ataque em seguida. Solte a guarda antes de esgotar a barra.'});
  if(P.weapon)l.push({n:'Cano',k:'cano',d:'Aumenta o alcance dos golpes e o dano contra as brasas.'});
  if(c1Gear())l.push({n:c1Gear()==='guard'?'Proteção':'Tênis',k:c1Gear()==='guard'?'shield':'dash',d:c1Gear()==='guard'?'A guarda reduz o dano recebido em 75%.':'Reduz o intervalo entre esquivas.'});
  return l
 }
 if(INV.tab===2)return Guia.memories().filter(m=>m.got).map(m=>({...m,k:'mem'}))
  .concat(MEMS.flatMap((m,i)=>G.col.mem.includes(i)?[{n:Promessa.lembranca(i).t,d:Promessa.lembranca(i).x,k:'mem'}]:[]));
 return CODEX.filter(e=>!e.req||pr[e.req]).map(e=>({n:e.t,d:e.x,k:"page"}))
  .concat(PAGES.flatMap((e,i)=>G.col.pages.includes(i)?[{n:e.t,d:e.x,k:"mem"}]:[]))
}
function releaseControls(){pending.clear();inp.clear();ptrs.clear();stickEnd();for(const k in held)held[k]=false}
function openInv(){
 if(INV.on||G.menu||G.paused||G.cut||dlg.on||SHOP.on||!P||P.dead||P.id==='estein'||['title','prologue','a3estein','a3kaiser'].includes(G.name))return;
 releaseControls();Object.assign(INV,{on:true,tab:0,sel:0,notice:''});
 G.paused=true;INV.host.hidden=false;sfx.menu();renderInv()
}
function closeInv(){
 if(!INV.on)return;INV.on=false;INV.host.hidden=true;G.paused=false;releaseControls();sfx.menu();
 if(INV.fromPause){INV.fromPause=false;pause(2)}
}
function invSelect(i,tab=INV.tab){
 INV.tab=(tab+4)%4;const count=Math.max(1,invEntries().length);INV.sel=(i%count+count)%count;
 INV.notice='';renderInv();sfx.menu()
}
function invUse(pin=false){
 const e=invEntries()[INV.sel];if(!e)return;
 if(e.preview){
  if(pin){G.prog.pin=e.k===G.prog.pin?null:e.k;invSelect(invEntries().findIndex(o=>o.k===e.k));return}
  if(!useItem(e.k))return;INV.notice=e.n+'   ·   '+e.preview.label
 }else if(e.skill!=null){G.prog.kSel=e.skill;kHud(true);sfx.ok()}
 renderInv()
}
function updInv(){
 if(!INV.on)return;
 if(INV.resume){
  if(inp.p('atk'))confirmJourney(true);
  else if(inp.p('skip')||inp.p('dash'))confirmJourney(false);
  return
 }
 if(inp.p('skip')||inp.p('dash')){closeInv();return}
 if(inp.p('left'))invSelect(INV.sel-1);
 if(inp.p('right'))invSelect(INV.sel+1);
 if(inp.p('up')||inp.p('down')){
  const step=invEntries().length>5?5:1;
  invSelect(INV.sel+(inp.p('up')?-step:step))
 }
 if(inp.p('atk')){inp.eat('atk');invUse()}
}
addEventListener('keydown',e=>{
 if(e.repeat||INV.resume)return;
 const k=e.key.toLowerCase();
 if(k==='i'&&G.menu?.rest){Pausa.bag();return}
 if(k==='i')INV.on?closeInv():openInv();
 if(!INV.on)return;
 if(k==='e'||k==='q')invSelect(0,INV.tab+(k==='e'?1:-1));
 if(k==='f')invUse(true)
});
// Finalizar o gesto no próprio canvas impede o clique de cair no botão
// que passar a ocupar o mesmo lugar após fechar a bolsa ou a revisão do save.
INV.canvas.addEventListener('click',ev=>{
 if(!INV.on)return;
 ev.preventDefault();const c=INV.canvas,r=c.getBoundingClientRect(),x=(ev.clientX-r.left)*c.width/r.width,y=(ev.clientY-r.top)*c.height/r.height;
 INV.actions.find(a=>x>=a.x&&x<a.x+a.w&&y>=a.y&&y<a.y+a.h)?.run()
});
/* A arte é estática, mas a grade, os indicadores, a seleção e o preço
   de cada técnica são montados a partir da partida atual. */
const Satchel=(()=>{
 const icons='onigiri cha curativo pao erva frag cerveja ensopado paob licor tonico agua tamara cuscuz incenso oleo pulse corte lua passiva voto shield dash cano mem page'.split(' ');
 const tabs=['Bolsa','Técnicas','Memórias','Códice'];
 const bg='#0e0b20',pane='#25213c',rim='#6b5b86',ink='#391c31',white='#fff3d7',lilac='#c9c4e8',gold='#ffd278',mint='#75f5bc';
 const letters={
  a:[0,0,14,1,15,17,15],b:[16,16,30,17,17,17,30],c:[0,0,15,16,16,16,15],d:[1,1,15,17,17,17,15],
  e:[0,0,14,17,31,16,15],f:[6,8,28,8,8,8,8],g:[0,0,15,17,17,15,1,14],h:[16,16,30,17,17,17,17],
  i:[4,0,4,4,4,4,4],j:[2,0,2,2,2,2,2,12],k:[16,16,18,20,24,20,18],l:[4,4,4,4,4,4,2],
  m:[0,0,26,21,21,21,21],n:[0,0,30,17,17,17,17],o:[0,0,14,17,17,17,14],p:[0,0,30,17,17,30,16,16],
  q:[0,0,15,17,17,15,1,1],r:[0,0,22,25,16,16,16],s:[0,0,15,16,14,1,30],t:[8,8,30,8,8,8,6],
  u:[0,0,17,17,17,17,15],v:[0,0,17,17,17,10,4],w:[0,0,17,17,21,21,10],x:[0,0,17,10,4,10,17],y:[0,0,17,17,17,15,1,14],z:[0,0,31,2,4,8,31],
  '×':[0,0,17,10,4,10,17],'+':[0,4,4,31,4,4,0],'·':[0,0,0,4,0,0,0],'/':[1,2,2,4,8,8,16],'›':[0,8,4,2,4,8,0],'‹':[0,2,4,8,4,2,0]
 };
 const memo=new Map();
 function glyphInfo(ch){
  if(memo.has(ch))return memo.get(ch);
  const [base,mark]=ch.normalize('NFD');
  const pixels=[],rows=letters[base],shift=base==='i'||base==='l'?2:0;
  let w=6;
  if(rows){
   rows.forEach((row,y)=>{for(let x=0;x<5;x++)if(row&(16>>x))pixels.push([x-shift,y])});
   if(shift)w=3;
   if(mark==='́')pixels.push([3-shift,-1],[2-shift,0]);
   if(mark==='̀')pixels.push([1,-1],[2,0]);
   if(mark==='̂')pixels.push([1,0],[2,-1],[3,0]);
   if(mark==='̃')pixels.push([0,0],[1,-1],[2,-1],[3,0],[4,-1]);
   if(mark==='̧')pixels.push([2,7],[1,8])
  }else if(ch===' ')w=4;
  else{
   const [g,marks]=glyph(ch.toUpperCase());
   w=g.w+2;
   for(let y=0;y<7;y++){
    const row=g.r[[0,1,1,2,3,3,4][y]];
    for(let x=0;x<row.length;x++)if(row[x]==='1')pixels.push([x,y])
   }
   if(marks)pixels.push(...marks)
  }
  const info={w,pixels};memo.set(ch,info);return info
 }
 function width(s){let w=0;for(const c of String(s))w+=glyphInfo(c).w;return w-1}
 function label(s,x,y,color=white,align='l',max=450){
  const w=width(s);if(w>max){ctx.save();ctx.translate(x,y);ctx.scale(max/w,1);x=0;y=0}
  x=Math.round(x-(align==='r'?w:align==='c'?w/2:0));ctx.fillStyle=color;
  for(const ch of String(s)){
   const g=glyphInfo(ch);for(const [u,v] of g.pixels)ctx.fillRect(x+u,y+v,1,1);x+=g.w
  }
  if(w>max)ctx.restore()
 }
 function wrap(s,w){
  const parts=[];let row='';
  for(const word of s.split(/\s+/)){
   if(row&&width(row+' '+word)>w){parts.push(row);row=''}
   row+=row?' '+word:word
  }
  if(row)parts.push(row);
  return parts
 }
 const fill=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};
 function box(x,y,w,h,c,edge=rim){
  fill(x+2,y,w-4,h,edge);fill(x,y+2,w,h-4,edge);
  fill(x+1,y+1,w-2,h-2,c);fill(x+2,y+2,w-4,1,'#ffffff13');fill(x+1,y+h-3,w-2,2,'#0e0b214d');
  if(edge===gold)for(const X of [x+1,x+w-2])for(const Y of [y+1,y+h-2]){
   fill(X-1,Y,3,1,'#ffefbf');fill(X,Y-1,1,3,'#fff0c9')
  }
 }
 function hit(x,y,w,h,run){INV.actions.push({x,y,w,h,run})}
 function button(x,y,w,h,txt,run,active=false){
  const c=active?'#ffdb85':run?'#413858':'#2a2642';
  box(x,y,w,h,c,active?'#ffe9ae':run?rim:'#44395b');
  if(active)fill(x+1,y+h-10,w-2,8,'#ffc769');
  label(txt,x+w/2,y+Math.floor((h-7)/2),active?ink:run?white:'#a099b9','c',w-5);
  if(run)hit(x,y,w,h,run)
 }
 function profile(narrow,entry){
  const v=progView(),region=G.name.startsWith('a3')?2:/^(c2|belt)/.test(G.name)?1:0;
  const right=narrow?235:151,left=narrow?109:16,bottom=narrow?133:229;
  box(5,5,right-5,bottom-5,pane,gold);
  const x=narrow?9:9,y=narrow?9:29,w=narrow?95:138,h=narrow?120:108;
  if(SAT_ART.width){
   if(narrow)ctx.drawImage(SAT_ART,139*region+26,0,86,108,x,y,w,h);
   else ctx.drawImage(SAT_ART,139*region,0,138,108,x,y,w,h)
  }
  const center=narrow?168:78;
  text('SHIN HAKKAI',center,narrow?15:13,white,2,'c');
  const y0=narrow?35:146,bw=right-left-11;
  label('NV.'+v.lv,left,y0,gold);
  label(['SHIBUYA','BELT','AETHERIA'][region],left+(narrow?53:61),y0,lilac,'c');
  const coin=right-11-width(coins())-7;fill(coin-3,y0,7,8,gold);fill(coin-1,y0+1,2,6,'#d88a42');
  label(coins(),right-10,y0,gold,'r',28);
  const it=entry?.preview;
  function stat(i,name,value,max,k,c,preview=0){
   const Y=y0+15+i*(narrow?27:22),X=left;
   if(!i){fill(X,Y,7,4,'#ff5477');fill(X+1,Y+4,5,1,'#ff5477');fill(X+2,Y+5,3,1,'#db355a');fill(X+3,Y,1,1,pane);fill(X+1,Y+1,2,2,white)}
   else if(i===1){for(let j=0;j<5;j++)fill(X+4-j,Y+j,3,1,'#ffc547');fill(X+2,Y+5,1,2,gold)}
   else{fill(X+1,Y+3,6,1,'#d6b3ff');fill(X+3,Y,2,7,'#d6b3ff')}
   label(name,X+11,Y,white,'l',bw-47);
   label(max?Math.ceil(value)+'/'+max:'MÁX',X+bw,Y,white,'r',44);
   fill(X,Y+10,bw,6,bg);fill(X+1,Y+11,bw-2,4,'#423953');
   const n=Math.round((bw-2)*clamp(k,0,1));fill(X+1,Y+11,n,4,c);fill(X+1,Y+11,n,1,'#ffffff77');
   if(preview>0)for(let j=n;j<Math.min(bw-2,n+Math.round(preview*(bw-2)/max));j++)fill(X+1+j,Y+11,1,4,j%2?mint:'#418679')
  }
  stat(0,'HP',P.hp,P.hpMax,P.hp/P.hpMax,'#fb5268',it?.hp);
  stat(1,'Tensão Vital',P.ten,100,P.ten/100,'#ffbd41',it?.ten);
  stat(2,'XP',v.xp,v.next,v.xpK,'#b68aff')
 }
 function draw(narrow,w,h){
  const pr=G.prog,entries=invEntries(),n=entries.length;
  INV.sel=clamp(INV.sel,0,Math.max(0,n-1));
  const current=entries[INV.sel],page=Math.floor(INV.sel/10),pages=Math.ceil(n/10);
  const x=narrow?5:157,y=narrow?139:5,bw=w-x-5,tw=Math.floor((bw-26)/4);
  fill(0,0,w,h,bg);profile(narrow,current);
  tabs.forEach((tab,i)=>button(x+i*tw,y,tw-2,24,tab,()=>invSelect(0,i),i===INV.tab));
  button(w-29,y,24,24,'×',closeInv);
  const gy=y+30,gh=narrow?98:92;
  box(x,gy,bw,gh,'#201b35',gold);
  const stride=narrow?43:49,sw=stride-(narrow?3:6),sh=narrow?42:40,
   left=x+Math.floor((bw-stride*5+stride-sw)/2);
  for(let i=0;i<10;i++){
   const a=left+(i%5)*stride,b=gy+4+Math.floor(i/5)*(sh+2),idx=i+page*10,e=entries[idx],on=e&&idx===INV.sel;
   box(a,b,sw,sh,on?'#834455':e?'#312b49':'#1e1a34',on?gold:e?'#544868':'#332e49');
   const X=a+Math.floor(sw/2);
   if(!e){label('+',X,b+16,'#43385d','c');continue}
   const cell=Math.max(0,icons.indexOf(e.k));
   if(SAT_ART.width)ctx.drawImage(SAT_ART,cell%16*24,108+Math.floor(cell/16)*24,24,24,X-12,b+2,24,24);
   if(e.k===pr.pin||e.skill!=null&&e.skill===(pr.kSel||0))label('+',a+3,b+3,gold);
   const tag=e.preview?'×'+e.c:e.c||String(idx+1);
   label(tag,X,b+sh-11,on?gold:white,'c',sw-4);
   hit(a,b,sw,sh,()=>invSelect(idx))
  }
  const dy=gy+gh+6,dh=(narrow?h-17:229)-dy;
  box(x,dy,bw,dh,pane,gold);
  if(pages>1){
   for(const d of [-1,1])button(x+bw+(d<0?-62:-29),dy+3,26,23,d<0?'‹':'›',()=>invSelect(((page+d+pages)%pages)*10))
  }
  const title=current?.n||'Nada por aqui';
  const tx=x+10,ty=dy+10,mw=bw-(pages>1?84:20);
  if(textW(title,2)<=mw)text(title,tx,ty,gold,2);else label(title,tx,ty,gold,'l',mw);
  fill(tx,dy+25,bw-20,1,'#100c20');fill(tx,dy+24,bw-20,1,'#604963');
  const copy=current?.d||['Procure comida na konbini ou passe na enfermaria.','','Explore a cidade e converse com seus colegas.','Encontre páginas pelo caminho.'][INV.tab];
  const t=current?.preview,skill=current?.skill,by=dy+dh-30,tw2=bw-20;
  const rows=wrap(copy,tw2),space=(t||skill!=null?by:dy+dh)-dy-34;
  const gap=Math.min(11,Math.floor(space/Math.max(1,rows.length)));
  for(const [i,row] of rows.entries())label(row,tx,dy+31+gap*i,white,'l',tw2);
  const btn=narrow?55:68;
  if(t){
   const more=pr.pin===current.k;
   const bud=bw-2*btn-34,lines=wrap(t.label,bud);
   lines.forEach((row,i)=>label(row,tx,by+Math.round(8-5*(lines.length-1))+i*10,t.ok?mint:lilac,'l',bud));
   button(x+bw-2*btn-12,by,btn,24,more?'Desafixar':'Fixar',()=>invUse(true));
   button(x+bw-btn-7,by,btn,24,'Usar ›',t.ok?()=>invUse():null,t.ok)
  }else if(skill!=null){
   const on=(pr.kSel||0)===skill;
   button(x+bw-84,by,77,24,on?'Equipada':'Equipar',on?null:()=>invUse(),!on)
  }
  const tip=INV.notice||(pages>1?'Página '+(page+1)+' / '+pages:TOUCH?'Toque no ícone para escolher': 'Q/E   Abas     Setas   Escolher     Z   Confirmar     F   Fixar     Esc   Fechar');
  label(tip,w/2,h-12,INV.notice?mint:lilac,'c',w-14);
  INV.canvas.ariaLabel=[tabs[INV.tab],current?.n,current?.d,t?.label,INV.notice].filter(Boolean).join('. ')
 }
 return {draw}
})();
function renderInv(){
 if(!INV.on)return;
 const narrow=innerWidth<innerHeight,cv=INV.canvas,review=!!INV.resume;
 const w=review?(narrow?460:1040):narrow?240:440,h=review?(narrow?800:600):narrow?418:248;
 const s=getComputedStyle(INV.host),px=v=>parseFloat(v)||0;
 const k=Math.min((innerWidth-px(s.paddingLeft)-px(s.paddingRight))/w,(innerHeight-px(s.paddingTop)-px(s.paddingBottom))/h);
 if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
 cv.style.width=w*k+'px';cv.style.height=h*k+'px';
 cv.style.imageRendering=review?'auto':'pixelated';INV.actions=[];
 if(review)return drawJourney(cv.getContext('2d'),w,h,narrow);
 inner(cv,()=>Satchel.draw(narrow,w,h),0)
}
SAT_ART.onload=()=>{if(INV.on)renderInv()};
