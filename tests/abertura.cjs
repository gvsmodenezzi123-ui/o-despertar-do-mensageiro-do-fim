// CHROME_BIN=... node tests/abertura.cjs http://127.0.0.1:8000/index.html
// Perfil limpo por tela, com o relógio do jogo sob controle do teste.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const url=new URL(process.argv[2]||'http://127.0.0.1:8000/index.html');
if(!['localhost','127.0.0.1','[::1]'].includes(url.hostname))throw Error('Use uma cópia local');

async function test(browser,width,height,touch){
 const page=await browser.newPage({viewport:{width,height},hasTouch:touch,isMobile:touch});
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(()=>{
  localStorage.setItem('chumon_q','0');window.requestAnimationFrame=()=>0
 });
 await page.goto(url.href);
 await page.waitForFunction(()=>window.__G?.menu?.titleScreen,null,{polling:30});
 const ticks=n=>page.evaluate(async n=>{
  for(let i=0;i<n;i++){step();await Promise.resolve()}
  if(!INV.on)render()
 },n);
 const press=async key=>{await page.keyboard.press(key);await ticks(1)};
 const click=async sel=>{
  const b=await page.locator(sel).first().boundingBox();
  assert(b&&b.x>=0&&b.y>=0&&b.x+b.width<=width+1&&b.y+b.height<=height+1,sel+' fora da tela');
  const x=b.x+b.width/2,y=b.y+b.height/2;
  if(touch)await page.touchscreen.tap(x,y);else await page.mouse.click(x,y);
  await ticks(1)
 };
 const pick=i=>click('#mitems button:nth-child('+i+')');
 const is=async expr=>assert(await page.evaluate(expr),expr);
 await page.evaluate(()=>document.fonts.ready);await ticks(5);
 await is('document.fonts.check("700 22px Cinzel")');
 // Prova a mudança dos pixels no personagem e no cenário, inclusive em modo retrato.
 const sample=()=>page.evaluate(()=>{
  const c=$('film-fx'),p=c.getContext('2d'),tall=innerWidth/innerHeight<1.04;
  const region=(x,y)=>Array.from(p.getImageData(c.width*x,c.height*y,40,50).data);
  return [region(tall?.46:.69,.54),region(tall?.2:.88,.7)]
 });
 await page.waitForFunction(()=>performance.getEntriesByType('resource').some(r=>r.name.endsWith('/corrida.webp')),null,{polling:70});
 await ticks(1);const a=await sample();await ticks(12);const b=await sample();
 assert.notDeepEqual(a[0],b[0]);assert.notDeepEqual(a[1],b[1]);
 await pick(2);await is('G.menu.sheet');await pick(1);await is('G.menu.titleScreen');
 await pick(3);await is('G.menu.title==="CONFIGURAÇÕES"');
 await pick(1);await is('!A.on');await pick(1);await is('A.on');
 await pick(2);await is('G.menu.title==="GRÁFICOS"');await press('Escape');
 await pick(3);await is('RM');await pick(3);await is('!RM');
 await pick(4);await is('Limiar.manual');
 if(width===390){
  await press('Escape');await pick(1);await ticks(370);await is('G.scene.i===0');
  await click('#limiar');await is('G.scene.i===1');await click('#skip-film');
  await ticks(125);await is('!G.cut&&G.name==="apt"');
  await page.reload();await page.waitForFunction(()=>G.menu?.titleScreen,null,{polling:50});
  await ticks(10);await pick(4);await is('G.menu.title==="CONFIGURAÇÕES"&&Limiar.manual')
 }
 await pick(4);await is('!Limiar.manual');
 await press('Escape');await is('G.menu.titleScreen');
 if(width===390){await pick(2);await pick(2)}else await pick(1);
 await ticks(21);await is('G.name==="prologue"&&G.scene.i===0');
 await click('#limiar');await is('G.scene.i===1');
 if(!touch){
  await page.evaluate(async()=>{
   await Promise.all([...new Set(Contos.shots.map(s=>s.atlas))].map(async k=>{
    const im=new Image();im.src='cinema/'+(k==='chumon'?'':'contos/')+k+'.webp';await im.decode()
   }))
  });
  const count=await page.evaluate(()=>Contos.shots.length);
  for(let i=1;i<count;i++){
   await is('G.scene.i==='+i);
   await ticks(42);
   await ticks(await page.evaluate(()=>Contos.shots[G.scene.i].len-G.scene.frame));
   await page.waitForTimeout(25)
  }
  await ticks(141);await is('G.name==="apt"&&dlg.on');
  await press('z')
 }else await click('#skip-film');
 await ticks(120);
 await is('G.name==="apt"&&!G.cut&&G.col.pages.filter(n=>n===0).length===1&&!G.scene.st.phone');
 await is('!blocked(P.x,P.y,G.scene)&&P.x>62&&P.z===0');
 await page.keyboard.down('ArrowUp');await ticks(20);await page.keyboard.up('ArrowUp');await ticks(1);
 await is('G.scene.near===G.scene.ints[0]');
 await click('#bmenu');await is('G.paused&&G.menu.rest&&G.menu.items.length===3');
 await pick(1);await is('G.menu.title==="CONFIGURAÇÕES"');await press('Escape');
 await pick(2);await is('G.menu.title==="COLEÇÃO"');await press('Escape');
 await pick(3);await is('INV.on');await press('Escape');await is('G.menu.rest');
 await click('.voltar-pausa');await is('!G.paused&&!G.menu');
 const save=await page.evaluate(()=>{Manha.save();go('title');render();return localStorage.getItem(MORNING_SAVE)});
 await pick(2);await is('G.menu.sheet');await press('Escape');
 await pick(1);await is('INV.resume?.name==="apt"');await press('Escape');
 assert.equal(await page.evaluate(()=>localStorage.getItem(MORNING_SAVE)),save);
 await pick(1);await press('Enter');await ticks(50);await is('G.name==="apt"&&!G.paused');
 await page.evaluate(()=>go('title'));await pick(5);
 await page.waitForFunction(()=>G.name==='cidade',null,{polling:50});await ticks(60);
 await press('Escape');await is('G.menu.rest&&G.menu.items.length===3');
 await click('#mtext canvas');await is('G.menu.atlas!=null');
 await press('Escape');await is('!G.paused');
 assert.deepEqual(errors,[]);console.log(width+'×'+height+' · abertura, coleção, pausa, bolsa, save e mapa OK');
 await page.close()
}
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||undefined,args:['--disable-accelerated-2d-canvas','--disable-gpu-rasterization','--enable-unsafe-swiftshader']});
 try{for(const size of [[1280,720,false],[390,844,true],[844,390,true],[320,568,true]])await test(browser,...size)}
 finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
