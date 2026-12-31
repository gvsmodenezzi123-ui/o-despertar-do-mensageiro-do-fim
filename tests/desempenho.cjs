// Inicie um servidor HTTP local na raiz do jogo. Passe a URL e a qualidade (0, 1 ou 2).
// Cada execução usa um perfil Chromium temporário, sem saves da campanha.
const {chromium}=require('playwright');
(async()=>{
 const url=new URL(process.argv[2]||'http://127.0.0.1:8000/index.html');
 if(!['localhost','127.0.0.1','[::1]'].includes(url.hostname))throw Error('Use uma cópia local');
 const quality=Number(process.argv[3]||0);
 const browser=await chromium.launch({
  executablePath:process.env.CHROME_BIN||undefined,
  args:['--disable-accelerated-2d-canvas','--disable-gpu-rasterization','--enable-unsafe-swiftshader']
 });
 try{
  const page=await browser.newPage({viewport:{width:844,height:390},hasTouch:true,isMobile:true});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(q=>{
   localStorage.setItem('chumon_q',q);
   window.requestAnimationFrame=()=>0;
   let seed=1;Math.random=()=>((seed=seed*16807%2147483647)/2147483647)
  },String(quality));
  await page.goto(url.href,{waitUntil:'load'});
  await page.waitForFunction(()=>window.__G?.scene,null,{polling:50,timeout:15000});
  await page.waitForTimeout(1600);
  const values=await page.evaluate(async()=>{
   const result={KiB:Math.round(performance.getEntriesByType('resource').reduce((n,r)=>n+r.transferSize,0)/1024),gl:POST.on};
   devBoot();Journey.init();G.prog.tut=true;G.practice={};G.prog.seen.hunters=G.prog.seen.bread=1;G.prog.lv=4;DEV.god=true;
   for(const [id,a] of [['street',{ret:{x:896,y:245}}],['river',{ret:{x:600}}],['campus',{id:'court'}],['classroom',{}],['corridor',{retry:true}],['yard',{phase:4,vn:4,retry:true}],
    ['cidade',{x:1401,y:427}],['epi',{fenda:true}]]){
    if(id==='cidade'){
     await Cidade.campaign(a);
     if(G.name!=='cidade')throw Error('Não foi possível preparar o mapa aberto')
    }else go(id,a);
    if(id==='epi'){
     // Percorre a cena e mede com a fenda aberta, visível e à espera do jogador.
     for(let i=0;i<1400&&(G.cut||P.x<330);i++){
      if(dlg.on)pressed.atk=true;
      held.right=G.scene.noBack;
      step();await Promise.resolve()
     }
     held.right=false;
     if(!G.scene.noBack||P.x<330||G.scene.fenda?.width!==1)throw Error('A fenda não abriu')
    }
    for(let i=0;i<48;i++){step();await Promise.resolve()}
    if(id==='campus'){P.x=274;P.y=143;camSnap(G.scene,274,166)}
    const times=[];
    for(let i=0;i<130;i++){
     const t=performance.now();step();render();
     // Em Canvas, a leitura de um pixel força a conclusão do desenho.
     // Em WebGL, medimos o envio do quadro sem bloquear a GPU.
     if(!POST.on)ctx.getImageData(0,0,1,1);
     await Promise.resolve();if(i>=30)times.push(performance.now()-t)
    }
    times.sort((a,b)=>a-b);
    result[id]={mediana:+times[49].toFixed(2),p95:+times[94].toFixed(2)}
   }
   return result
  });
  if(errors.length)throw Error(errors.join('\n'));
  if(quality&&!values.gl)throw Error('WebGL indisponível nesta execução');
  console.log(JSON.stringify(values))
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
