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
  if(!l.length)l.push({n:'Pulso',k:'pulse',c:'30 TV',d:'Após o terceiro golpe, use Pulso para dobrar o dano da onda e reduzir o risco de Ruptura.'});
  if(pr.c2bal&&!pr.kUnlock)l.push({n:'Equilíbrio',k:'lua',d:'Com a Tensão Vital cheia, segure Pulso para dobrar a força e acelerar os movimentos por 15 segundos.'});
  if(progView().awake)l.push({n:'Voto de Sacrifício',k:'passiva',d:'No ginásio, cada batida acertada ampliou a força de Shin Hakkai.'+(pr.vow?' Multiplicador alcançado no despertar ×'+pr.vow.toFixed(1).replace('.',',')+'.':'')});
  l.push({n:'Esquiva',k:'dash',d:'Indique uma direção e use a esquiva. Se passar por um golpe no último instante, você ganha uma abertura para atacar.'});
  l.push({n:'Guarda',k:'shield',d:'Apare de frente no instante do impacto e ataque em seguida. Solte a guarda antes de esgotar a barra.'});
  if(P.weapon)l.push({n:'Cano',k:'corte',d:'Aumenta o alcance dos golpes e o dano contra as brasas.'});
  if(c1Gear())l.push({n:c1Gear()==='guard'?'Proteção':'Tênis',k:c1Gear()==='guard'?'shield':'dash',d:c1Gear()==='guard'?'A guarda reduz o dano recebido em 75%.':'Reduz o intervalo entre esquivas.'});
  return l
 }
 if(INV.tab===2)return Guia.memories().filter(m=>m.got).map(m=>({...m,k:'mem'}))
  .concat(MEMS.flatMap((m,i)=>G.col.mem.includes(i)?[{n:m.t,d:m.x,k:'mem'}]:[]));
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
 if(!INV.on)return;INV.on=false;INV.host.hidden=true;G.paused=false;releaseControls();sfx.menu()
}
function invSelect(i,tab=INV.tab){
 INV.tab=(tab+4)%4;INV.sel=(i+Math.max(1,invEntries().length))%Math.max(1,invEntries().length);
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
 if(inp.p('up')||inp.p('left'))invSelect(INV.sel-1);
 if(inp.p('down')||inp.p('right'))invSelect(INV.sel+1);
 if(inp.p('atk')){inp.eat('atk');invUse()}
}
addEventListener('keydown',e=>{
 if(e.repeat||INV.resume)return;
 const k=e.key.toLowerCase();
 if(k==='i')INV.on?closeInv():openInv();
 if(!INV.on)return;
 if(k==='e'||k==='q')invSelect(0,INV.tab+(k==='e'?1:-1));
 if(k==='f')invUse(true)
});
INV.canvas.addEventListener('pointerdown',ev=>{
 if(!INV.on||ev.isPrimary===false)return;
 ev.preventDefault();const c=INV.canvas,r=c.getBoundingClientRect(),x=(ev.clientX-r.left)*c.width/r.width,y=(ev.clientY-r.top)*c.height/r.height;
 INV.actions.find(a=>x>=a.x&&x<a.x+a.w&&y>=a.y&&y<a.y+a.h)?.run()
});
/* Miniaturas desenhadas na grade de 20 x 20. */
function satIcon(c,k,x,y,u){
 c.save();c.translate(x-10*u,y-10*u);c.scale(u,u);
 const r=(a,b,w,h,t)=>{c.fillStyle=t;c.fillRect(a,b,w,h)},line=(a,b,n,t,d=1)=>{for(let i=0;i<n;i++)r(a+i,b+i*d,1,1,t)};
 const ink='#111428',white='#fffbdf',gold='#ffc76a',rose='#fb5965',jade='#47dba9',blue='#83daf9',purple='#b692ff';
 if(k==='onigiri'){
  for(let i=0;i<14;i++){const l=Math.max(1,8-Math.floor(i*.62));r(l,i+3,20-l*2,1,i>11?'#adb7cf':i>9?'#d6d8dc':white)}
  r(3,17,14,1,'#787e98');r(6,11,8,7,ink);r(7,11,6,6,'#234750');r(8,12,1,4,'#438378');r(12,12,1,2,'#35716e');r(9,6,3,2,rose);r(5,10,2,1,'#bfaf88');r(13,8,1,1,ink);r(8,5,1,1,ink)
 }else if(k==='curativo'||k==='mem'||k==='page'){
  r(2,5,16,12,'#ac8a65');r(3,4,14,12,white);r(3,14,14,2,'#dfc993');
  if(k==='curativo'){r(6,2,8,2,'#c7b6a3');r(8,2,4,1,ink);r(3,9,14,2,'#f6a69f');r(6,8,8,3,rose);r(9,6,3,7,rose)}
  else if(k==='mem'){r(4,5,12,8,'#6494bd');r(11,6,3,3,gold);r(4,10,12,3,'#393259');r(6,8,3,4,'#393259')}
  else for(let i=0;i<4;i++)r(5,6+i*2,i===3?5:10,1,'#99654c')
 }else if(k==='pao'||k==='paob'||k==='cuscuz'||k==='ensopado'||k==='tamara'){
  r(3,7,14,9,'#ac4f35');r(1,9,18,5,'#c66742');r(2,8,16,4,k==='paob'?'#724639':gold);r(5,5,10,5,k==='paob'?'#a4724d':gold);
  for(let i=0;i<3;i++){r(5+i*4,7,2,2,white);r(7+i*4,10,2,1,'#c87237')}
  if(k==='cuscuz'||k==='ensopado'){r(1,11,18,2,white);r(3,13,14,3,blue);r(5,16,10,2,'#7085b1')}
 }else if(k==='erva'||k==='dash'||k==='corte'){
  for(let i=0;i<12;i++){r(3+i,14-i,3,3,k==='erva'?jade:blue);r(3+i,14-i,1,1,white)}
  if(k==='corte'){line(2,11,7,gold);r(2,16,2,2,gold)}
  else{r(4,5,4,6,jade);r(9,13,6,2,jade);r(3,4,3,3,white)}
 }else if(['pulse','lua','passiva','frag','shield'].includes(k)){
  const t=k==='passiva'?rose:k==='shield'?jade:k==='pulse'?blue:purple;
  for(let i=0;i<17;i++){const w=1+Math.floor((8-Math.abs(8-i))*.82);r(10-w,i+2,2*w,1,t);r(10,i+2,w,1,'#643965');if(i>3&&i<13)r(10-w,i+2,2,1,white)}
  r(9,8,2,5,white);r(7,10,6,1,white)
 }else{
  const t=({cha:jade,licor:rose,agua:blue,tonico:blue,oleo:jade})[k]||gold;
  r(7,2,6,3,'#ca784d');r(6,5,8,4,t);r(4,8,12,9,t);r(6,17,8,1,t);r(5,9,10,5,white);r(7,1,6,1,gold);r(6,5,8,1,white);r(5,7,2,8,'#ffffff99');r(8,10,4,3,ink);r(9,9,2,4,t);r(13,14,3,3,'#10133166')
 }
 c.restore()
}
function renderInv(){
 if(!INV.on)return;
 const narrow=innerWidth<innerHeight, w=narrow?460:1040,h=narrow?800:600,cv=INV.canvas;
 const style=getComputedStyle(INV.host),px=v=>parseFloat(v)||0;
 const scale=Math.min((innerWidth-px(style.paddingLeft)-px(style.paddingRight))/w,
  (innerHeight-px(style.paddingTop)-px(style.paddingBottom))/h);
 cv.width=w;cv.height=h;cv.style.width=w*scale+'px';cv.style.height=h*scale+'px';
 const c=cv.getContext('2d');c.imageSmoothingEnabled=false;INV.actions=[];
 if(INV.resume)return drawJourney(c,w,h,narrow);
 const p=G.prog,entries=invEntries(),n=entries.length;
 INV.sel=clamp(INV.sel,0,Math.max(0,n-1));
 const entry=entries[INV.sel],pr=progView();
 const ink='#101328',pane='#1c203d',edge='#4d5075',white='#fff3dc',muted='#bdc4e1',gold='#ffd58b',mint='#7ee3d2',coral='#f87975';
 const rect=(x,y,a,b,t)=>{c.fillStyle=t;c.fillRect(x,y,a,b)};
 function box(x,y,a,b,t,o=edge){
  rect(x+4,y,a-8,b,o);rect(x,y+4,a,b-8,o);rect(x+5,y+2,a-10,b-4,t);rect(x+2,y+5,a-4,b-10,t)
 }
 function txt(s,x,y,size,t=white,max=w,align='left',bold=1){
  c.fillStyle=t;c.font=(bold?'bold ':'')+size+'px Arial, sans-serif';c.textBaseline='middle';c.textAlign=align;
  c.fillText(String(s),x,y,max)
 }
 const hit=(x,y,w,h,run)=>INV.actions.push({x,y,w,h,run});
 function sparkle(x,y,t){rect(x-1,y-5,2,10,t);rect(x-5,y-1,10,2,t);rect(x-2,y-2,4,4,t)}
 function copy(s,x,y,max,height){
  let lines=[],size=narrow?18:19;
  for(;size>=13;size--){
   lines=[''];c.font=size+'px Arial, sans-serif';
   for(const word of (s||'').split(/\s+/)){
    const a=lines.at(-1),b=a?a+' '+word:word;
    if(a&&c.measureText(b).width>max)lines.push(word);else lines[lines.length-1]=b
   }
   if(lines.length*(size+5)<=height)break
  }
  lines.forEach((a,i)=>txt(a,x,y+i*(size+5),size,muted,max,'left',0))
 }
 // Cartão de viagem com horizonte de Shibuya ao entardecer
 rect(0,0,w,h,ink);const skyline=narrow?147:156;
 const realm=G.name.startsWith('a3')?2:/^(belt|c2)/.test(G.name)?1:0;
 const sky=c.createLinearGradient(0,0,0,skyline);
 sky.addColorStop(0,'#202046');sky.addColorStop(.5,['#604373','#254f66','#454491'][realm]);sky.addColorStop(.83,['#d97679','#40ac9c','#cf6ce4'][realm]);sky.addColorStop(1,['#ffb77f','#adf4cc','#ffd2ac'][realm]);
 rect(0,0,w,skyline,sky);
 for(let j=0;j<97;j++)rect(j*523%w,3+j*29%78,2,j%4?1:2,'#ffdeb69c');
 const moon=w-110;
 for(let i=-10;i<=10;i++){let l=Math.round(Math.sqrt(109-i*i));rect(moon-l*3,53+i*3,l*6,3,'#ffe4a9')}
 for(let i=0;i<12;i++)rect(w-194+i*67%161,54+i*13%50,18+i*23%79,2,realm?'#eddefb77':i%3?'#f29b90':'#b27792');
 for(let j=0;j<2;j++)for(let i=0;i<w;i+=24){
  const v=(i*37%83)/83,y=skyline-8-Math.floor((j?38:70)*v),t=j?'#171a34':'#412d52';
  rect(i,y,24,skyline-y,t);
  if(realm===2&&i%72===0){
   for(let a=0;a<14;a++)rect(i+a,y-3-a*2,25-a*2,2,t);
   rect(i+11,y-35,2,9,gold)
  }
  if(realm===1&&i%48===0){rect(i+12,y-25,8,29,t);rect(i+10,y-27,12,5,t);rect(i+13,y-22,6,2,'#facc81')}
  rect(i+4,y-4,9,5,t);if(v>.84)rect(i+7,y-17,2,14,t);
  for(let b=y+4;b<skyline;b+=8)for(let a=i+3;a<i+20;a+=7)if((a+b)%5<2)rect(a,b,3,3,j?'#b9737e':'#ffbf80')
 }
 const dusk=c.createLinearGradient(0,0,w,0);dusk.addColorStop(0,"#0b0e2499");dusk.addColorStop(.65,"#0b0e2499");dusk.addColorStop(1,"#0b0e2411");rect(0,0,w,skyline,dusk);
 const photo=narrow?84:122,top=narrow?16:17;
 box(18,top,photo,photo,'#362f54',gold);
 c.drawImage(FACES.frame(FACES.hero(),FACES.mood(),portraitV('hakkai'),photo-6),21,top+3,photo-6,photo-6);
 const x=narrow?115:163,y=narrow?30:45;
 txt('Shin Hakkai',x,y,narrow?23:32,white,narrow?156:230);
 txt('NV. '+pr.lv,narrow?282:412,y,narrow?16:20,gold,72);
 const bar=(x,y,w,label,val,max,t)=>{
  txt(label,x,y,15,white,w-79);txt(Math.ceil(val)+' / '+max,x+w,y,15,white,86,'right');
  rect(x,y+12,w,10,'#100f26');rect(x+1,y+13,Math.round((w-2)*clamp(val/max,0,1)),7,t);
  rect(x+1,y+13,Math.round((w-2)*clamp(val/max,0,1)),2,'#ffffff55')
 };
 if(narrow){bar(x,63,142,'HP',P.hp,P.hpMax,coral);bar(275,63,166,'Tensão',P.ten,100,mint)}
 else{bar(x,95,225,'HP',P.hp,P.hpMax,coral);bar(418,95,227,'Tensão Vital',P.ten,100,mint)}
 const region=['SHIBUYA','BELT','AETHERIA'][realm];
 txt(region,narrow?20:520,narrow?123:46,16,gold,130);
 const xp=pr.next?pr.xp+' / '+pr.next+' XP':'NÍVEL MÁXIMO';
 txt(xp,narrow?147:690,narrow?123:95,16,white,158);
 const cx=narrow?362:701,cy=narrow?122:45;
 rect(cx-7,cy-9,14,18,'#c38149');rect(cx-9,cy-6,18,12,gold);rect(cx-2,cy-6,4,12,'#b57545');txt(coins(),cx+17,cy,18,gold,60);
 box(w-60,12,48,44,ink,'#bc9c97');txt('×',w-36,34,34,white,38,'center');hit(w-70,0,70,65,closeInv);
 const tabs=['Bolsa','Técnicas','Memórias','Códice'],tw=(w-28)/4;
 tabs.forEach((name,i)=>{
  const active=INV.tab===i,tx=14+tw*i;
  rect(tx,skyline,tw-2,52,active?'#37314b':'#1c2038');if(active)rect(tx,skyline+49,tw-2,3,gold);
  if(active&&!narrow)sparkle(tx+45,skyline+26,gold);
  txt(name,tx+tw/2,skyline+27,narrow?17:20,active?gold:muted,tw-8,'center');hit(tx,skyline,tw,52,()=>invSelect(0,i))
 });
 const lx=16,ly=skyline+16+52,lw=narrow?w-32:446,rh=narrow?54:55,rows=narrow?4:5;
 const page=Math.floor(INV.sel/rows),total=Math.ceil(n/rows);
 entries.slice(page*rows,page*rows+rows).forEach((e,j)=>{
  const idx=page*rows+j,active=idx===INV.sel,y=ly+j*rh;
  box(lx,y,lw,rh-4,active?'#49374c':pane,active?gold:'#343959');
  if(active)rect(lx+2,y+7,4,rh-18,gold);
  satIcon(c,e.k,lx+34,y+24,2);txt(e.n,lx+64,y+25,18,active?gold:white,lw-170);
  if(e.k===p.pin||e.skill!=null&&e.skill===(p.kSel||0))sparkle(lx+lw-91,y+25,gold);
  txt(e.preview?'× '+e.c:e.c||'›',lx+lw-18,y+25,18,active?gold:muted,54,'right');
  hit(lx,y,lw,rh,()=>invSelect(idx))
 });
 const pager=ly+rows*rh+1;
 if(total>1)for(let dir of [-1,1]){
  const x=dir<0?lx:lx+lw-82;
  box(x,pager,82,44,pane);txt(dir<0?'‹':'›',x+41,pager+20,32,gold,40,'center');
  hit(x,pager,82,44,()=>invSelect(((page+dir+total)%total)*rows))
 }
 txt(total>1?(page+1)+'  /  '+total:n===1?'1 registro':n+' registros',lx+lw/2,pager+23,16,muted,200,'center');
 const bx=narrow?16:480,by=narrow?pager+53:ly,bw=w-bx-16,bh=narrow?h-by-16:320;
 box(bx,by,bw,bh,pane);rect(bx+14,by+5,bw-28,2,'#333656');
 if(!entry){
  txt('Nada por aqui ainda.',lx+lw/2,ly+90,22,white,lw-30,'center');
  copy(['Procure comida na konbini e suprimentos na enfermaria.','','Converse com os colegas e explore a cidade para guardar novas lembranças.','Encontre páginas ao longo da viagem.'][INV.tab],bx+25,by+48,bw-50,150)
 }else{
  const t=entry.preview,ix=bx+(narrow?49:74),iy=by+(narrow?45:73);
  for(let i=0;i<3;i++){
   const r=(narrow?37:59)-i*7;box(ix-r,iy-r,2*r,2*r,['#29294a','#303050','#373658'][i],['#353858','#3c3c60','#434263'][i])
  }
  satIcon(c,entry.k,ix,iy,narrow?3:5);sparkle(ix+(narrow?28:43),iy-26,gold);
  const tx=bx+(narrow?103:153),mw=bx+bw-tx-18;
  txt(t?'PROVISÕES':tabs[INV.tab].toUpperCase(),tx,iy-17,14,mint,mw);
  txt(entry.n,tx,iy+12,narrow?22:28,gold,mw);
  const btnY=by+bh-63,xx=bx+21,desc=by+(narrow?98:156);
  copy(entry.d,xx,desc,bw-42,t?btnY-desc-32:entry.skill!=null?btnY-desc:bh-(desc-by)-10);
  if(t){
   txt(t.label,xx,btnY-24,17,t.ok?mint:muted,bw-42);
   box(xx,btnY,124,46,pane,edge);txt(p.pin===entry.k?'Desafixar':'Fixar',xx+62,btnY+23,18,gold,110,'center');
   hit(xx,btnY,124,46,()=>invUse(true))
  }
  if(t||entry.skill!=null){
   const a=t?xx+138:xx,b=bx+bw-a-21,ok=t?t.ok:(p.kSel||0)!==entry.skill;
   box(a,btnY,b,46,ok?gold:'#373755',ok?'#ffe4a9':edge);
   txt(t?'Usar':ok?'Equipar':'Equipada',a+b/2,btnY+23,20,ok?ink:muted,b-12,'center');
   if(ok)hit(a,btnY,b,46,()=>invUse())
  }
 }
 if(!narrow)txt(INV.notice||(TOUCH?'Toque em uma linha para ver os detalhes.':'Q / E   Abas        ↑ ↓   Escolher        Z   Confirmar        F   Fixar        Esc   Fechar'),w/2,h-26,16,INV.notice?mint:muted,w-40,'center');
 else if(INV.notice){rect(12,103,w-24,40,ink);txt(INV.notice,w/2,123,16,mint,w-40,'center')}
 INV.canvas.ariaLabel=[tabs[INV.tab],entry?.n,entry?.d,entry?.preview?.label,INV.notice].filter(Boolean).join('. ')
}
