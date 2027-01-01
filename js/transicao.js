// Guarda só a imagem do mundo, antes de o WebGL consumir o canvas. A troca
// de sala continua síncrona e o primeiro comando já vale no novo cenário.
const Transicao=(()=>{
 const live=typeof HTMLCanvasElement!=='undefined';
 let layer,axis=.5,origin='',captured=-100,opening=null;
 function enter(to,arg){
  opening=null;
  if(!live||RM||arg?.retry||G.menu||G.scene?.combat)return;
  const from=G.name,home=from==='apt'&&to==='cidade'&&G.scene.st.uni;
  const inside=from==='cidade'&&(to==='visita'||to==='campus');
  const outside=from==='visita'&&to==='cidade';
  const gate=from==='campus'&&to==='cidade'&&G.fade>.98;
  if(!home&&!inside&&!outside&&!gate)return;
  const snapshot=!gate&&origin===from&&G.t-captured<=6;
  if(!snapshot&&!gate)return;
  opening={start:G.t,snapshot,home,to,duration:home?27:gate?13:18};
  origin=''
 }
 function alpha(){
  const f=clamp(G.fade,0,1);
  if(opening?.to===G.name&&G.name==='campus'&&G.t-opening.start<=18&&!RM)return 0;
  return ['apt','campus','school','classroom','room'].includes(G.name)?f*f*(3-2*f):f
 }
 function keep(){
  if(G.menu||CINE||G.fade>0||dlg.on||G.paused)return;
  // A porta do apartamento já funciona antes da dica de retorno.
  if(cityView(G.name)?!HINT&&!G.scene.leavingHome:G.name!=='apt'||!G.scene.st.uni||!G.scene.near?.keep)return;
  const {x,y,w,h}=VIEW;
  if(!layer||layer[0].width!==w||layer[0].height!==h)layer=mkC(w,h);
  layer[1].drawImage(cv,x,y,w,h,0,0,w,h);
  axis=clamp((P.x-cam.x)/w,0,1);origin=G.name;captured=G.t
 }
 function frame(){
  if(!live)return;
  if(RM){opening=null;origin='';return}
  if(!opening)return keep();
  const {start,to,duration,snapshot,home}=opening;
  const f=clamp((G.t-start+1)/duration,0,1),u=f*f*(3-2*f);
  if(G.name!==to||f>=1||G.menu||G.paused||CINE||G.scene.combat||dlg.on){
   opening=null;return keep()
  }
  const {w,h}=VIEW;
  ctx.save();viewBegin();
  if(!snapshot){
   ctx.globalAlpha=1-u;ctx.fillStyle='#0b0a1d';ctx.fillRect(0,0,w,h)
  }else{
   // Abre a partir de Shin. Recorte em degraus na grade de pixels.
   const x=Math.round(axis*w),span=(Math.max(x,w-x)+h*.07+6)*u;
   const edge=y=>Math.round(Math.max(0,span-Math.abs(y-h*.45)*.12));
   ctx.save();ctx.beginPath();
   for(let y=0;y<h;y+=4){
    const a=edge(y);ctx.rect(0,y,Math.max(0,x-a),4);ctx.rect(x+a,y,Math.max(0,w-x-a),4)
   }
   ctx.clip();ctx.globalAlpha=1;
   // Uma única silhueta. A abertura parte da última posição na sala anterior.
   ctx.drawImage(layer[0],0,0,w,h);
   ctx.globalAlpha=.43*u;ctx.fillStyle='#1b102b';ctx.fillRect(0,0,w,h);ctx.restore();
   const k=Math.sin(f*Math.PI);
   ctx.fillStyle=home?'#ffe09c':'#fff1cd';ctx.globalAlpha=(home?.2:.07)*k;
   ctx.fillRect(0,0,w,h);
   for(let y=0;y<h;y+=4){
    const a=edge(y);if(!a)continue;
    ctx.globalAlpha=.56*k;ctx.fillRect(x-a,y,1,4);ctx.fillRect(x+a,y,1,4);
    ctx.globalAlpha=.15*k;ctx.fillRect(x-a-4,y,5,4);ctx.fillRect(x+a,y,5,4)
   }
  }
  ctx.restore()
 }
 function active(){return !!opening}
 return {enter,frame,alpha,active}
})();
