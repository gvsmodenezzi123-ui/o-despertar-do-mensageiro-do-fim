// CHROME_BIN=... node tests/tela.cjs http://127.0.0.1:8000/index.html
// O teste usa somente um perfil local descartável. Cliques partem dos pixels
// desenhados no mapa, sem usar o botão HTML invisível para achar a posição.
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const url=new URL(process.argv[2]||'http://127.0.0.1:8000/index.html');
if(!['localhost','127.0.0.1','[::1]'].includes(url.hostname))throw Error('Use uma cópia local');

async function run(browser,touch,sizes){
 const [width,height]=sizes[0];
 const page=await browser.newPage({viewport:{width,height},hasTouch:touch,isMobile:touch});
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(()=>{
  localStorage.setItem('chumon_q','0');
  window.requestAnimationFrame=()=>0
 });
 const wait=expr=>page.waitForFunction(expr,null,{polling:40,timeout:20000});
 const ok=async expr=>assert(await page.evaluate(expr),expr);
 const tick=(n=1)=>page.evaluate(async n=>{
  while(n--){step();await Promise.resolve()}
  if(!INV.on)render()
 },n);
 const key=async code=>{await page.keyboard.press(code);await tick()};
 async function hit(x,y){
  if(touch)await page.touchscreen.tap(x,y);
  else await page.mouse.click(x,y);
  await tick()
 }
 async function click(selector){
  const point=await page.evaluate(sel=>{
   const el=document.querySelector(sel),r=el.getBoundingClientRect();
   const x=r.left+r.width/2,y=r.top+r.height/2;
   return r.width&&el.contains(document.elementFromPoint(x,y))?[x,y]:null
  },selector);
  assert(point,selector+' inacessível');await hit(...point)
 }
 async function atlas(key){
  const points=await page.evaluate(()=>{
   const v=G.menu.atlas.view,c=v.canvas.getBoundingClientRect();
   return v.buttons.map((b,i)=>{
    const x=c.left+(b.x+b.w/2)*c.width/v.layout.w,y=c.top+(b.y+b.h/2)*c.height/v.layout.h;
    return {key:b.key,x,y,active:document.elementFromPoint(x,y)===$('mitems').children[i]}
   })
  });
  assert(points.every(p=>p.active),JSON.stringify(points));
  const b=points.find(p=>p.key===key);
  assert(b,key);await hit(b.x,b.y)
 }
 async function resize([width,height]){
  await page.setViewportSize({width,height});
  await wait('cv.style.width===innerWidth+"px"&&cv.style.height===innerHeight+"px"');
  await tick()
 }
 async function screen(){
  const result=await page.evaluate(()=>{
   const fits=el=>{
    const r=el.getBoundingClientRect();
    return r.x===0&&r.y===0&&r.width===innerWidth&&r.height===innerHeight
   };
   const s=G.scene;
   const bounds=cam.x>=0&&cam.y>=0&&cam.x+VIEW.w<=s.mapW+.01&&cam.y+VIEW.h<=s.mapH+.01;
   const layer=fits(cv)&&(!POST.on||fits(POST.cv));
   const shape=Math.abs(W*innerHeight/H/innerWidth-1)<.009;
   const covers=VIEW.x===0&&VIEW.y===0&&VIEW.w===W&&VIEW.h+(PANEL?.mode==='panel'?PANEL.h:0)===H;
   const edges=POST.on||[[0,0,W,1],[0,VIEW.h-1,W,1],[0,0,1,VIEW.h],[W-1,0,1,VIEW.h]]
    .every(rect=>ctx.getImageData(...rect).data.some((value,i)=>i%4!==3&&value>10));
   return {layer,bounds,shape,covers,edges}
  });
  assert(Object.values(result).every(Boolean),JSON.stringify(result))
 }

 await page.goto(url.href);
 await wait('window.__G?.menu?.titleScreen');await tick(5);
 await key('Tab');await key('ArrowDown');await key('Enter');
 await ok('G.menu.title==="MEMÓRIAS E CÓDICE"');await key('Escape');
 await click('#mitems button:nth-child(3)');
 for(let i=0;i<3;i++)await click('#mitems button');
 await ok('G.menu.title==="CONFIGURAÇÕES"&&!DEV.on');
 await key('m');await ok('A.on===G.menu.items[0].t.endsWith(" ligado")');
 await key('Escape');await click('#mitems button:last-child');
 await wait('G.name==="cidade"');await tick(80);await screen();
 await click('#bmenu');await click('#mtext canvas');await atlas('zoom');
 await ok('G.menu.atlas.view.level===2');
 await resize(sizes[1]);await atlas('zoom');await ok('G.menu.atlas.view.level===4');
 if(touch){
  const session=await page.context().newCDPSession(page);
  const drag=(type,touchPoints)=>session.send('Input.dispatchTouchEvent',{type,touchPoints});
  const [x,y]=await page.evaluate(()=>{
   const v=G.menu.atlas.view,c=v.canvas.getBoundingClientRect(),m=v.layout.map;
   return [c.x+(m.x+m.w/2)*c.width/v.layout.w,c.y+(m.y+m.h/2)*c.height/v.layout.h]
  });
  await drag('touchStart',[{x,y,id:1}]);
  await drag('touchMove',[{x:x+46,y:y-41,id:1}]);
  await drag('touchEnd',[])
 }
 await atlas('zoom');await ok('G.menu.atlas.view.level===1');
 await atlas('diary');await click('#mitems button:last-child');
 await atlas('continue');await ok('!G.menu&&!G.paused');await screen();
 await page.evaluate(()=>POST.setQ(2,true));
 for(const size of sizes){await resize(size);await screen()}
 const gl=await page.evaluate(()=>POST.on);
 await page.evaluate(()=>{
  POST.setQ(0,true);G.skipTraining=true;go('title');Limiar.hide();devBoot();Journey.init();
  Object.assign(shibuya(),{metPair:true,openCity:true,learned:true,home:{uni:true,phone:true}});
  Campus.goTo('lobby',Campus.south)
 });
 await tick(50);await screen();await click('#bmenu');await click('#mtext canvas');
 await ok('G.menu.atlas.view.campus');await resize(sizes[0]);await atlas('back');
 await ok('!G.paused&&!G.menu');
 await page.evaluate(()=>go('apt',{retry:true}));await tick(45);await screen();
 if(touch)await ok('CTRL.btns.length===1&&CTRL.btns[0].a==="atk"');
 await page.evaluate(()=>{G.prog.coins=2000;openShop('tav')});await tick();
 await click('#sclose');await ok('!SHOP.on&&!G.paused');
 await page.evaluate(()=>{Manha.save();go('title')});await tick();
 await click('#mitems button');await ok('INV.on&&INV.resume');
 const back=await page.evaluate(()=>{
  const c=INV.canvas,r=c.getBoundingClientRect(),b=INV.actions[0];
  return [r.x+(b.x+b.w/2)*r.width/c.width,r.y+(b.y+b.h/2)*r.height/c.height]
 });
 await hit(...back);await tick(10);await ok('G.menu?.titleScreen&&!INV.on&&!G.paused');
 await page.goto(new URL('?treino=belt&local=usina',url).href);
 await wait('window.__G?.name==="belt"');await tick(130);
 await ok('G.scene.near?.label==="Abrir a comporta"');
 for(const size of sizes){
  await resize(size);
  const clear=await page.evaluate(()=>{
   const [hud,obj,buttons]=['hud','obj','sbtn'].map(id=>$(id).getBoundingClientRect());
   return obj.width>0&&hud.height>0&&[hud,buttons].every(b=>
    obj.top>=b.bottom||obj.bottom<=b.top||obj.left>=b.right||obj.right<=b.left)
  });
  assert(clear,'Objetivo sobreposto em '+size.join('×'))
 }
 if(touch){
  await resize(sizes[1]);
  const session=await page.context().newCDPSession(page);
  const point=a=>page.evaluate(a=>{
   const b=CTRL.btns.find(b=>b.a===a);
   return [b.x*innerWidth/W,b.y*innerHeight/H]
  },a);
  await hit(...await point('atk'));await tick(45);await ok('G.scene.flow===1');
  const [x,y]=await point('pulse');
  await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y,id:1}]});
  await tick(4);await ok('!!G.menu?.atlas');
  await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  await tick(4);await ok('!!G.menu?.atlas');
  await click('#mitems button:nth-child(6)');await tick(100);
  await ok('!G.menu&&G.scene.light===1&&!G.scene.night')
 }
 assert.deepEqual(errors,[]);
 console.log(touch?'Toque':'Mouse',sizes.map(s=>s.join('×')).join(' → '),gl?'Canvas e WebGL':'Canvas', 'OK');
 await page.close()
}

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||undefined,
  args:['--disable-accelerated-2d-canvas','--disable-gpu-rasterization','--enable-unsafe-swiftshader']});
 try{
  await run(browser,true,[[390,844],[844,390],[768,1024],[1024,768]]);
  await run(browser,true,[[320,568],[568,320],[375,667],[667,375]]);
  await run(browser,false,[[1280,720],[1920,1080],[1366,768],[2560,1080]])
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
