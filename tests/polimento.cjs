// CHROME_BIN=... node tests/polimento.cjs http://127.0.0.1:8000/index.html
// Contextos descartáveis. Usa os centros que o jogador vê, inclusive nas áreas
// em que o navegador encaminha um toque para o botão HTML mais próximo.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const url=new URL(process.argv[2]||'http://127.0.0.1:8000/index.html');
if(!['localhost','127.0.0.1','[::1]'].includes(url.hostname))throw Error('Use uma cópia local');

async function run(browser,width,height,mobile=true){
 const page=await browser.newPage({viewport:{width,height},hasTouch:mobile,isMobile:mobile});
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('console',m=>{if(m.type()==='error'&&!m.text().startsWith('Failed to load resource'))errors.push(m.text())});
 await page.addInitScript(()=>{
  localStorage.setItem('chumon_q','0');window.requestAnimationFrame=()=>0
 });
 const read=s=>page.evaluate(s),ok=async expr=>assert(await read(expr),width+' · '+expr);
 const tick=(n=1)=>page.evaluate(async n=>{
  while(n--){step();await Promise.resolve()}
  render()
 },n);
 const point=async sel=>{
  const r=await page.locator(sel).boundingBox();
  assert(r&&r.x>=-1&&r.y>=-1&&r.x+r.width<=width+1&&r.y+r.height<=height+1,sel+' fora da tela');
  return {x:r.x+r.width/2,y:r.y+r.height/2}
 };
 async function tap(sel){
  const {x,y}=await point(sel);
  if(mobile)await page.touchscreen.tap(x,y);else await page.mouse.click(x,y);
  await tick()
 }
 async function use(id){
  if(mobile)return tap('#caps [data-a='+id+']');
  await page.keyboard.press({atk:'z',pulse:'c',dash:'x'}[id]);await tick()
 }
 await page.goto(url.href);
 await page.waitForFunction(()=>window.__G?.menu?.titleScreen,null,{polling:30});
 await tick(8);
 await ok('new Set(["fear","smile","cry"].map(e=>FACES.frame("haru",e))).size===3');
 await ok('FACES.frame("hakkai","n")!==FACES.frame("hakkai","cry")');
 await tap('#mitems button:last-child');
 await page.waitForFunction(()=>G.name==='cidade',null,{polling:45});
 await tick(50);await use('atk');await ok('G.name==="visita"&&Transicao.active()&&!G.cut');
 await page.keyboard.down('ArrowLeft');await tick(3);
 await ok('P.moving&&Transicao.active()');await page.keyboard.up('ArrowLeft');await tick(20);
 await ok('!Transicao.active()');
 await read('RM=true');await use('atk');await ok('G.name==="cidade"&&!Transicao.active()');
 await read('RM=false;go("title");Limiar.hide();closeMenu();devBoot();Journey.init();go("apt",{skipIntro:true})');
 await tick(110);await ok('!G.cut&&!!HINT&&G.scene.started===false');
 if(mobile&&height>width)await ok('PANEL.h/H<.30');
 if(mobile){
  const session=await page.context().newCDPSession(page);
  const drag=(type,points)=>session.send('Input.dispatchTouchEvent',{type:'touch'+type,touchPoints:points});
  const pos=await read('P.y'),x=width*.083,y=await read('PANEL.mode==="panel"?innerHeight*.798:innerHeight*.48');
  await drag('Start',[{x,y,id:1}]);await tick(2);
  await ok('stickV.on&&!P.moving&&!!stickV.dx&&P.y==='+pos);
  await drag('Move',[{x,y:y-48,id:1}]);await tick(4);
  await ok('P.moving&&P.y<'+pos+'&&G.scene.started&&!HINT');
  // O protocolo de toque pode confirmar o envio antes do pointercancel.
  await read('window.cancelSeen=false;cv.addEventListener("pointercancel",()=>{window.cancelSeen=true},{once:true});void 0');
  await drag('Cancel',[]);
  await page.waitForFunction(()=>window.cancelSeen,null,{polling:15,timeout:2000});
  await tick();await ok('!stickV.on&&!stickV.dx&&!P.moving&&!ptrs.size')
 }
 await ok('!blocked(P.x,P.y,G.scene)');
 await page.keyboard.down('ArrowUp');await tick(18);await page.keyboard.up('ArrowUp');await tick();
 await ok('G.scene.near===G.scene.ints[0]');
 if(mobile)await ok('document.querySelector("[data-role=pegar]")!==null');
 await use('atk');await tick(49);await ok('!!CINE&&dlg.on&&dlg.i===dlg.full.length');
 await tap('#sub');await page.waitForTimeout(80);await tick(85);
 await ok('!CINE&&dlg.who==="haru"&&!$("sub").hidden');
 for(let i=0;i<5&&!await read('!!dlg.ch');i++){
  await tap('#sub');await page.waitForTimeout(75);await tick(73)
 }
 await ok('dlg.ch?.opts.length===3');
 if(mobile){
  await page.touchscreen.tap(width*.55,height*.15);await tick();
  await ok('dlg.ch?.opts.length===3&&!G.scene.st.reply')
 }
 for(let i=1;i<=3;i++)await point('#schoice button:nth-child('+i+')');
 await tap('#schoice button:nth-child(2)');await ok('G.scene.st.reply==="ok"');
 await read('closeDlg();releaseControls();G.prog.tut=false;go("corridor",{retry:true})');
 await tick(50);
 await ok('G.paused&&!!G.tutDone&&$("tutk").querySelectorAll("svg").length===4');
 await ok('$("tutk").querySelectorAll("kbd").length==='+ (mobile?0:4));
 await tap('#goFight');await ok('!G.paused&&!G.tutDone&&!P.atkT');await tick(35);
 await read('Object.assign(P,{ten:78,risk:80,follow:0,skillCd:0,stun:0});render()');
 await ok('$("brk").classList.contains("danger")&&$("brk").querySelector("b").style.width==="20%"');
 await read('P.follow=20;render()');
 await ok('!$("brk").classList.contains("danger")&&$("brk").querySelector("b").style.width==="12%"');
 await ok('$("bten").classList.contains("ready")&&$("lten").textContent==="78"');
 if(mobile){
  for(const id of ['guard','dash','atk','pulse']){
   const {x,y}=await point('#caps [data-a='+id+']');
   await ok('document.elementFromPoint('+x+','+y+')===cv')
  }
 }
 await use('pulse');await ok('P.skillCd>0&&P.ten<50&&P.risk>90&&!G.menu');
 if(mobile)await ok('document.querySelector("[data-role=pulso]").classList.contains("charging")');
 await read('void say("haru","— Shin?");render()');
 await ok('getComputedStyle($("hud")).visibility==="hidden"||getComputedStyle($("hud")).display==="none"||$("hud").hidden');
 await read('closeDlg();G.cut=false;trainExecutor(4);P.ten=100');await tick(20);
 await use('pulse');await ok('G.scene.phase===4&&!!G.scene.sphere&&P.skillCd>0&&P.ten<50');
 if(mobile)await ok('!!document.querySelector("[data-role=esfera].charging")');
 await read('trainExecutor(3);render()');
 await tick(20);
 await ok('G.bossBar().n.includes(TOUCH?"REBATA COM GOLPE":"REBATA COM Z")');
 await read('G.scene.hz=[{k:"slam",t:12,tele:50,defl:2}]');
 await ok('G.bossBar().n.startsWith("GARRA 2/3")');
 await read('trainExecutor(4);G.scene.opening=88;P.ten=49;P.skillCd=0');
 await ok('G.bossBar().n.includes("RECUPERE TENSÃO")');
 await read('P.ten=50');
 await ok('G.bossBar().n.includes("ESFERA · 50 TV")');
 assert.deepEqual(errors,[]);await page.close();
 console.log(width+'×'+height+' · passagem, controles, ligação, escolhas, risco e Esfera OK')
}
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||undefined,
  args:['--disable-accelerated-2d-canvas','--disable-gpu-rasterization','--enable-unsafe-swiftshader']});
 try{
  await run(browser,320,568);await run(browser,390,844);await run(browser,844,390);
  await run(browser,568,320);await run(browser,1280,720,false)
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
