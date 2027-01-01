/* O HUD, a retomada e os diálogos compartilham retratos na grade do jogo.
   Sem carregar as onze pranchas grandes antes do menu inicial. */
const FACES=(()=>{
 const ids=['hakkai','haru','kuro','jinichi','lucios','estein','sora','kaiser','julios','malik','hakkai_belt','desperto'];
 const aliases={zelador:'npc1',atendente:'npc2',enfermeira:'npc2',bibliotecaria:'npc3',barista:'npc3',passiva:'hakkai_belt',malik_b:'malik',julios_b:'julios'};
 const cache=new Map();
 function hero(){return P.id==='hakkai_pj'?'hakkai':SPEC[P.id]?P.id:'hakkai'}
 function mood(){return P.hurtT>0||P.lie?'pain':P.guard?'cold':'n'}
 function select(id,ex,v=''){
  if(id==='hakkai'&&v.includes('v'))return 'desperto';
  return aliases[id]||id
 }
 // Prancha de expressões do autor. O HUD e os marcadores continuam
 // usando a miniatura estável, sem herdar o humor da última fala.
 function pose(id,ex,v){
  if(!CHARIMG.width)return null;
  if(id==='haru')return ex==='cry'?4:['worry','fear','shock','pain'].includes(ex)?5:3;
  if(id==='hakkai'||id==='hakkai_pj'){
   if(v.includes('n'))return 9;
   if(ex==='cry')return 1;
   if(v.includes('v'))return 2;
   return ['sadsmile','pain','closed','fear','worry','half'].includes(ex)?1:0
  }
  return {kuro:6,lucios:7,jinichi:8}[id]??null
 }
 function frame(id,ex,v='',size=48,mini=false){
  const slot=mini?null:pose(id,ex,v);
  if(slot!=null){
   const token='fala:'+slot+':'+size;
   if(cache.has(token))return cache.get(token);
   const tile=CHARMETA.busts[48][slot],[c,g]=mkC(size,size);
   g.imageSmoothingEnabled=false;
   g.drawImage(CHARIMG,tile%CHARMETA.cols*48,Math.floor(tile/CHARMETA.cols)*48,48,48,0,0,size,size);
   if(cache.size>=80)cache.delete(cache.keys().next().value);
   cache.set(token,c);return c
  }
  const key=select(id,ex,v),token=key+':'+size+':'+!!SAT_ART.width;
  if(cache.has(token))return cache.get(token);
  const [c,g]=mkC(size,size),i=ids.indexOf(key);g.imageSmoothingEnabled=false;
  if(i>=0&&SAT_ART.width)g.drawImage(SAT_ART,i*30,156,28,28,0,0,size,size);
  else{
   const f=charFrame(SPEC[key]?key:'ped1','d','idle',0,v);
   const old=g.createLinearGradient(0,0,0,size);old.addColorStop(0,'#141433');old.addColorStop(1,'#786097');
   g.fillStyle=old;g.fillRect(0,0,size,size);
   g.drawImage(f,f.width/2-14,2,28,28,0,0,size,size)
  }
  if(cache.size>=80)cache.delete(cache.keys().next().value);
  cache.set(token,c);return c
 }
 function show(el,id,ex,v=''){
  const mini=el!==$('spc'),slot=mini?null:pose(id,ex,v);
  const key=slot==null?select(id,ex,v)+':'+!!SAT_ART.width:'fala:'+slot;
  if(el.faceKey===key)return;
  const g=el.getContext('2d');g.imageSmoothingEnabled=false;
  g.clearRect(0,0,el.width,el.height);g.drawImage(frame(id,ex,v,mini?28:48,mini),0,0,el.width,el.height);el.faceKey=key
 }
 return {hero,mood,frame,show,select,keys:ids}
})();
bustFrame=FACES.frame;
