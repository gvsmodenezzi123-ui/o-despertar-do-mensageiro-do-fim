// Ilustrações de 256 px, descritas na ordem de leitura de cada prancha.
// Cada papel pode ter reações próprias mesmo compartilhando o sprite de mapa.
const FACES=(()=>{
 const fallback=bustFrame;
 const sheets={
  heroes:'hakkai haru.smile kuro.grin lucios jinichi.grin desperto',
  duo:'hakkai.smile hakkai.shock hakkai.angry haru.grin haru.worry haru.cry',
  allies:`kuro kuro.smile kuro.shock kuro.cry
          lucios.smile lucios.worry lucios.angry lucios.pain
          jinichi jinichi.smile jinichi.angry jinichi.pain`,
  kings:`estein.grin estein estein.angry estein.pain
         malik.grin malik malik.angry malik_b
         julios julios.grin julios.angry julios_b`,
  school:`st1 st2 st3 teacher
          obaa ped0 ped3 ped1
          npc1 npc2 npc3 hakkai_pj.closed`,
  belt:`belt1 belt2 belt3.angry coletor
        alfaiate taberneiro.grin quiosque informante
        capanga guarda tio tia`,
  market:`kaiser guardaD mercador nomade
          reliq magc1 magc2 magc3
          soldado falange carrasco kaiser.angry`,
  world:`sora sora.worry timb suip
         hakkai_belt hakkai_belt.smile hakkai_belt.worry hakkai_belt.angry
         desperto.cold desperto.angry desperto.pain desperto.cry`,
  drama:`hakkai.cry hakkai.pain hakkai.sadsmile hakkai.worry
         haru.fear haru kuro.angry lucios.shock
         jinichi.fear jinichi.red hakkai_belt.pain hakkai_belt.shock`,
  reactions:`st1.shock st2.shock st3.shock teacher.shock
             tia.fear coletor2 taberneiro belt3
             reliq.fear guardaD.angry hakkai_pj.shock hakkai_pj`,
  roles:`atendente enfermeira barista bibliotecaria
         passiva passiva.angry sora.cold sora.angry
         voz ped2 ped4 zelador`
 };
 const art=new Map(),cache=new Map(),images={};
 const ready=Promise.all(Object.entries(sheets).map(([name,list])=>{
  const cells=list.trim().split(/\s+/),cols=cells.length===6?3:4;
  cells.forEach((key,i)=>art.set(key,{name,x:i%cols*256+4,y:Math.floor(i/cols)*256+4}));
  return new Promise(resolve=>{
   const img=new Image();
   img.onload=()=>{images[name]=img;resolve(true)};
   img.onerror=()=>{console.warn('Retratos indisponíveis',name);resolve(false)};
   img.src='portraits/'+name+'.webp'
  })
 }));
 function hero(){return SPEC[P.id]?P.id:'hakkai'}
 function mood(){
  if(P.hurtT>0||P.lie||P.dot)return 'pain';
  if(P.necro)return 'cry';
  if(P.atkT>4||P.chg>12)return 'angry';
  if(P.hp<P.hpMax*.28)return 'worry';
  return P.guard||P.eyesV||P.passiva?'cold':'n'
 }
 const similar={fear:'shock',shock:'fear',smile:'grin',grin:'smile',closed:'pain',half:'worry',sadsmile:'cry',worry:'fear',pain:'cry'};
 function select(id,ex,v=''){
  ex=ex||SPEC[id]?.ex||'n';
  if(id==='hakkai'&&v.includes('v'))id='desperto';
  if(id==='hakkai_belt'&&v.includes('v')&&ex!=='pain')id='passiva';
  if(id==='hakkai'&&v.includes('n')&&['cry','pain'].includes(ex))id='desperto';
  if(id==='hakkai_pj'&&['half','pain'].includes(ex))ex='closed';
  if(id==='belt3'&&ex==='cold')ex='angry';
  if(id==='jinichi'&&v.includes('r'))ex='red';
  if(id==='haru'&&ex==='shock')ex='fear';
  for(const key of [id+'.'+ex,id+'.'+similar[ex],id])if(art.has(key))return key;
  return 'voz'
 }
 function crop(key,size){
  const cell=art.get(key),img=images[cell.name],token=key+'/'+size;
  if(cache.has(token))return cache.get(token);
  if(!img){
   const [id,ex]=key.split('.');
   return fallback(id==='desperto'?'hakkai':id,ex,id==='desperto'?'v':'',size)
  }
  const [c,g]=mkC(size,size);
  g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
  g.drawImage(img,cell.x,cell.y,248,248,0,0,size,size);
  if(cache.size>=160)cache.delete(cache.keys().next().value);
  cache.set(token,c);return c
 }
 function frame(id,ex,v='',size=48){return crop(select(id,ex,v),size)}
 function display(el,key){
  const token=images[art.get(key).name]?key:'loading/'+key;
  if(el.faceKey===token)return;
  const g=el.getContext('2d');
  g.clearRect(0,0,el.width,el.height);
  g.drawImage(crop(key,el.width),0,0);
  el.faceKey=token
 }
 function show(el,id,ex,v=''){display(el,select(id,ex,v))}
 return {hero,mood,frame,show,ready,select,display,keys:[...art.keys()]}
})();
bustFrame=FACES.frame;
