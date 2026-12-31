// Faixas aprovadas, em segundos. Cada par delimita um trecho da gravação.
const MUS=(()=>{
 const album=[
  {file:'01-Shibuya-Estendida',calm:[[0,42],[96,119]],warm:[[22,42],[0,22]],fight:[[42,82],[120,154]],sad:[[82,119],[154,166]]},
  {file:'02-Belt-Estendida',calm:[[0,21],[96,118]],warm:[[39,60],[96,118]],fight:[[21,39],[60,84],[120,154]],sad:[[84,94],[96,118],[154,164]]},
  {file:'03-Aetheria-Estendida',calm:[[0,46],[78,119]],warm:[[23,46],[96,119]],fight:[[46,78],[120,154]],sad:[[78,119],[154,166]]}
 ];
 let chapter=-1,room='',buffer=null,loading=null,current=null,selection=null;
 let bus,dialogue,playingSpeech=false,quiet=false,retryAt=0;
 function ramp(param,value,seconds){
  const t=A.ac.currentTime;
  const v=param.value;param.cancelScheduledValues(t);param.setValueAtTime(v,t);
  param.linearRampToValueAtTime(value,t+seconds)
 }
 function init(){
  if(!A.ac||bus)return;
  bus=A.ac.createGain();bus.gain.value=.9;bus.connect(A.m);
  dialogue=A.ac.createGain();dialogue.connect(bus)
 }
 function fadeOut(seconds){
  if(!current)return;
  const {source,level}=current;current=null;
  ramp(level.gain,0,seconds);
  source.stop(A.ac.currentTime+seconds+.02)
 }
 function playPart(index,fade){
  if(!buffer||!selection||!A.ac)return;
  const ac=A.ac,source=ac.createBufferSource(),level=ac.createGain();
  const [from,to]=selection[index];
  source.buffer=buffer;source.connect(level);level.connect(dialogue);
  level.gain.value=0;
  source.onended=()=>{source.disconnect();level.disconnect();if(current?.source===source){current=null;if(selection&&buffer)playPart((index+1)%selection.length,.12)}};
  fadeOut(fade);ramp(level.gain,1,fade);
  current={source,level,index,end:ac.currentTime+to-from};
  source.start(ac.currentTime,from,to-from)
 }
 function first(){
  if(selection)playPart(selection===album[1].fight&&room==='c2reactor'?1:0,.45)
 }
 async function load(){
  if(!selection||!A.ac||chapter<0||buffer||loading||performance.now()<retryAt)return;
  init();
  const request=loading=new AbortController();
  const timeout=setTimeout(()=>request.abort(),20000);
  try{
   const res=await fetch('audio/'+album[chapter].file+'.mp3',{signal:request.signal});
   if(!res.ok)throw Error('HTTP '+res.status);
   const bytes=await res.arrayBuffer();
   if(request!==loading)return;
   const decoded=await A.ac.decodeAudioData(bytes);
   if(request!==loading)return;
   buffer=decoded;api.decodedMiB=decoded.length*decoded.numberOfChannels*4/1048576;
   retryAt=0;first()
  }catch(err){
   if(request===loading){retryAt=performance.now()+12000;console.warn('Trilha indisponível',err)}
  }finally{clearTimeout(timeout);if(request===loading)loading=null}
 }
 function scene(name){
  room=name;
  if(quiet)api.unhush(.4);
  const next=name.startsWith('a3')?2:/^(c2|belt)/.test(name)?1:0;
  if(next===chapter){
   if(!api.cur||selection===album[next].fight)state('explore');
   return
  }
  if(loading)loading.abort();
  loading=null;buffer=null;api.decodedMiB=0;retryAt=0;fadeOut(.55);
  chapter=next;selection=null;api.cur=null;api.unhush(.3);state('explore')
 }
 function state(name,fade=.7){
  if(chapter<0)return;
  const record=album[chapter];
  if(quiet&&name==='malik')api.unhush(.6);
  const key=['combat','askaddin','malik','tension'].includes(name)?'fight':
   ['ruin','sad','desertNight'].includes(name)?'sad':
   ['warm','magnolia'].includes(name)||(chapter===1&&name==='explore')?'warm':'calm';
  api.cur=name;
  if(selection===record[key])return;
  selection=record[key];
  if(buffer)playPart(key==='fight'&&room==='c2reactor'?1:0,Math.min(.8,fade));
  else load()
 }
 function update(speaking){
  if(!A.ac||!selection)return;
  if(!buffer){load();return}
  if(playingSpeech!==speaking){
   playingSpeech=speaking;ramp(dialogue.gain,speaking?.58:1,.25)
  }
  if(current&&A.ac.currentTime>=current.end-.65)playPart((current.index+1)%selection.length,.65)
 }
 addEventListener('online',()=>{retryAt=0;if(selection)load()});
 // Uma única linha do tempo. Ao voltar da tela bloqueada, a faixa continua do mesmo ponto.
 let resuming=null,stopping=null,hidden=false;
 function unlock(){
  const ac=A.ac;
  if(hidden||resuming||stopping||!ac||!['suspended','interrupted'].includes(ac.state))return;
  resuming=ac.resume().catch(()=>{}).finally(()=>{resuming=null})
 }
 function visibility(hide){
  hidden=hide;
  const ac=A.ac;if(!ac)return;
  if(!hide){unlock();return}
  if(stopping||!ac.suspend||ac.state==='closed')return;
  stopping=ac.suspend().catch(()=>{}).finally(()=>{stopping=null;if(!hidden)unlock()})
 }
 addEventListener('visibilitychange',()=>visibility(document.hidden));
 addEventListener('pagehide',()=>visibility(true));
 addEventListener('pageshow',()=>visibility(document.hidden));
 for(const e of ['pointerdown','keydown','touchend'])addEventListener(e,unlock,{passive:true});
 const api={scene,state,update,cur:null,resume(){unlock();if(selection)load()},
  play(name){state(({apt:'explore',city:'explore',hunt:'tension',haru:'warm',boss:'combat'})[name]||name)},
  stop(fade=.8){api.cur=null;selection=null;fadeOut(fade)},
  hush(ms=700,back=true){
   quiet=!back;if(!bus)return;
   ramp(bus.gain,0,.08);
   if(back)bus.gain.linearRampToValueAtTime(.9,A.ac.currentTime+ms/1000+.6)
  },
  unhush(f=.6){quiet=false;if(bus)ramp(bus.gain,.9,f)},
  duck(k=.35,ms=320){
   if(quiet||!bus)return;
   ramp(bus.gain,.9*k,.05);bus.gain.linearRampToValueAtTime(.9,A.ac.currentTime+ms/1000+.1)
  },
 sting(){if(!A.ac)return;init();const ac=A.ac,t=ac.currentTime;for(const[f,ty,v]of[[34.6,'sine',.5],[69.3,'sawtooth',.08],[138.6,'square',.04]]){const o=ac.createOscillator(),g=ac.createGain();o.type=ty;o.frequency.setValueAtTime(f*1.5,t);o.frequency.exponentialRampToValueAtTime(f,t+.4);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+1.6);o.connect(g);g.connect(bus);o.start(t);o.stop(t+1.7)}},
 };return api
})();
