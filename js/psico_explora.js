/* Exploração opcional entre as cenas da campanha. O progresso dos altares
   e baús pertence ao save, a posição dos inimigos pertence à visita. */
const Explora=(()=>{
 // Perto da trilha principal, o guia acompanha suas curvas e passa pelo
 // centro das pontes. Ao explorar um desvio, a grade encontra o retorno.
 function navigation(sc,d){
  const grid=Cidade.grid(sc,d.W,d.H,8);
  const trail=[d.from,...d.paths[0].slice(1,-1),d.to].map(([x,y])=>({x,y}));
  const paths=[trail,[...trail].reverse()].map(way=>{
   const nodes=[way[0]];
   for(let i=1;i<way.length;i++){
    const a=way[i-1],b=way[i];
    if(Passos.clear(sc,a.x,a.y,b.x,b.y))nodes.push(b);
    else nodes.push(...grid.route(a,b))
   }
   return nodes
  });
  function route(from,target){
   const way=target.id==='exit'?paths[0]:target.id==='back'?paths[1]:null;
   if(way){
    let start=-1,near=103;
    for(let i=1;i<way.length;i++){
     const a=way[i-1],b=way[i],dx=b.x-a.x,dy=b.y-a.y;
     const f=clamp(((from.x-a.x)*dx+(from.y-a.y)*dy)/(dx*dx+dy*dy||1),0,1);
     const gap=dist(a.x+f*dx,a.y+f*dy,from.x,from.y);
     if(gap<=near&&Passos.clear(sc,from.x,from.y,b.x,b.y)){
      near=gap;start=i
     }
    }
    if(start>0){
     if(start+1<way.length&&dist(way[start].x,way[start].y,from.x,from.y)<14&&Passos.clear(sc,from.x,from.y,way[start+1].x,way[start+1].y))start++;
     return way.slice(start)
    }
   }
   return grid.route(from,target)
  }
  return {route}
 }
 function enter(sc){
  const d=sc.wild;
  sc.loot=(G.prog.trilhas??={})[d.id]??={};
  const loot=sc.loot;
  Fauna.spawn(sc);
  sc.nav=navigation(sc,d);sc.route=[];sc.aim=null;sc.track=null;
  sc.places=[];
  function point(id,[x,y,label],dy=0){
   const p={id,x,y:y+dy,label};sc.places.push(p);return p
  }
  function save(){
   saveCk('c2room',{id:d.id,at:[P.x,P.y]})
  }
  function action(p,fn){
   const it={...p,r:25,fn:async()=>{
    if(fn()===false)return;
    if(p.id!=='well'){it.off=true;p.done=true}
    if(sc.track===p){sc.track=null;sc.aim=null}
    sfx.ok();burst(p.x,p.y-28,21,['#ffe6a2','#b6ffed'],2,24,1);save()
   }};
   sc.ints.push(it)
  }
  point('exit',d.to);point('back',d.from);
  const well=point('well',[...d.spring,'Fonte de cura'],18);
  action(well,()=>{
   P.hp=P.hpMax;P.ten=Math.max(P.ten,50);
   toast(G.practice?'Vida restaurada':'Vida restaurada · progresso salvo')
  });
  for(const [i,a]of d.altars.entries()){
   const id='a'+i,p=point(id,a,17);
   if(loot[id]){p.done=true;continue}
   action(p,()=>{
    if(sc.wards[i]&&!sc.wards[i].dead){toast('Derrote o guardião para acender o selo');return false}
    loot[id]=1;gainXP(24,P.x,P.y-42);
    toast(loot.a0&&loot.a1?'Selos acesos · '+d.prize[2]:'Selo aceso · falta um')
   })
  }
  const shrine=point('prize',d.prize,19);
  if(loot.prize)shrine.done=true;
  else action(shrine,()=>{
   if(!loot.a0||!loot.a1){toast('Acenda os selos · '+d.altars.filter((a,i)=>!loot['a'+i]).map(a=>a[2]).join(' e '));return false}
   loot.prize=1;giveItem('frag',2);gainXP(60,P.x,P.y-44);P.ten=100;
   toast('Tensão plena · 2 fragmentos · 60 XP')
  });
  for(const [i,[x,y,k]]of d.chests.entries()){
   const id='c'+i,p=point(id,[x,y,'Baú '+(i+1)],14);
   if(loot[id])p.done=true;
   else action(p,()=>{loot[id]=1;giveItem(k)})
  }
  sc.sign=145
 }
 function update(sc){
  Fauna.tick(sc);
  if(sc.sign>0)sc.sign--;
  if(sc.track&&dist(P.x,P.y,sc.track.x,sc.track.y)<15)sc.track=null;
  const dest=sc.track||sc.places[0];
  if(sc.aim!==dest||sc.t%12===0&&(sc.routeX!==P.x||sc.routeY!==P.y)){
   if(sc.aim!==dest)obj(sc.track?'› '+dest.label:objective(sc));
   sc.route=sc.nav.route(P,dest);sc.aim=dest;sc.routeX=P.x;sc.routeY=P.y
  }
 }
 function objective(sc){
  return sc.wild.n+' · '+(sc.id==='galerias'?'Norte':'Leste')+' até '+sc.wild.to[2]
 }
 function draw(sc){
  TerrenoPsico.draw(sc);
  if(!sc.en.some(e=>e.st==='prep'||dist(e.x,e.y,P.x,P.y)<78))BeltWorld.drawPath(sc);
  Fauna.effects(sc)
 }
 function markers(sc){
  if(G.cut)return;
  for(const q of sc.places){
   const {x,y,id}=q;
   if(Math.abs(x-P.x)>VIEW.w||Math.abs(y-P.y)>VIEW.h)continue;
   if(id==='back'&&sc.track!==q)continue;
   const done=q.done,main=id==='exit',chest=id.startsWith('c');
   if(done&&chest)continue;
   const c=done?'#93ffbb':main?'#ffe58f':chest?'#ffd391':'#91f6ff';
   const v=Math.max(14,Math.round(y-(main||id==='back'?54:chest?46:id==='prize'?113:85)+(RM?0:sinWave(x))));
   ctx.save();ctx.globalCompositeOperation='lighter';glow(x,v,19,c,.27);ctx.restore();
   if(done){Psico.oval(ctx,x,v,3,3,c);continue}
   Psico.oval(ctx,x,v,7,7,'#20152e');Psico.oval(ctx,x,v,6,6,c);
   text(main?'!':id==='well'?'+':'?',x,v-3,'#241c34',1,'c',null)
  }
 }
 function sinWave(x){return Math.sin(G.t*.065+x)*2}
 function name(sc){
  if(sc.sign<=0||G.cut||sc.near)return;
  const a=Math.round(VIEW.w*.5),b=VIEW.h-25,s=sc.wild.n+' · NV. '+sc.wild.level,w=textW(s,1)+20;
  ctx.save();ctx.globalAlpha=Math.min(1,sc.sign/18);
  Psico.rect(ctx,a-w*.5,b-4,w,15,'#101330df');
  Psico.rect(ctx,a-w*.5,b-4,2,15,'#ffc473');Psico.rect(ctx,a+w*.5,b-4,2,15,'#ffc473');
  text(s,a,b,'#ffdc9c',1,'c');ctx.restore()
 }
 return {enter,update,draw,markers,objective,name}
})();
