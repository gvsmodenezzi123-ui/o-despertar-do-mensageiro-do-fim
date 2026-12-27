/* Executor de Aetheria. O relógio de cada golpe pertence à simulação.
   A escolta ensina cobertura, a defesa exige resposta, o duelo alterna pressão e abertura. */
const Executor=(()=>{
 const {sin,cos,PI,round}=Math,TAU=2*PI,{line,ring,px}=LUZ;
 function begin(sc,phase){
  Object.assign(sc,{pattern:0,scales:0,opening:0,enraged:false,chargeName:'',moveT:0,jaw:0,flinch:0});
  D.stag=0;D.arm=null;D.armTop=false;D.mt=0;D.ty=148;D.tx=phase===3?166:280;
  D.cd=phase===2?30:phase===3?98:50;
  sc.noPulse=phase===4;sc.speedMul=phase===4?1.4:1;
  if(phase===4){D.hp=D.max=790;D.wingK=1}
  sc.baseHint='';
  G.bossBar=()=>{
   if(G.cut||D.fly||!D.alive)return null;
   if(sc.phase===3)return {n:(sc.hz.some(h=>h.k==='slam')?'GARRA ×3':'REBATA')+' · ESCAMAS '+sc.scales+'/3',hp:sc.bar.hp,max:100};
   if(sc.phase===2)return {n:sc.haru.down?'SEGURE GOLPE JUNTO DE HARU':'HARU · SAÍDA À ESQUERDA',hp:sc.haru.down?sc.haru.lift||0:clamp((500-sc.haru.x)/444,0,1),max:1};
   return {n:sc.opening?'EXECUTOR · VULNERÁVEL':sc.chargeName||(sc.enraged?'EXECUTOR · FÚRIA':'EXECUTOR DE AETHERIA'),hp:D.hp,max:D.max}
  }
 }
 function crack(sc){
  if(sc.phase!==3||G.cut||sc.scales>=3)return;
  sc.scales++;sc.flinch=19;D.cd=Math.max(D.cd,72);
  POST.hit(D.hx,D.hy,1.3);sfx.glass();sfx.heavy();shake(3,11);
  burst(D.hx,D.hy+4,22,['#ffcc66','#ffffc3','#c78a37'],3,26,2,.06);
  addWord('ESCAMA PARTIDA  '+sc.scales+'/3',D.hx,D.hy-22,'#ffe699');
  sc.bar.hp=Math.min(100,sc.bar.hp+8);
  if(sc.scales===3){sc.baseHint='';hint('');sc.climax()}
 }
 function barrier(sc){
  if(G.cut||P.dead)return;
  sc.t3++;sc.jiAI();G.stats.barrier=Math.round(sc.t3/60);
  if(sc.bar.hp<=0){P.hp=0;P.dead=true;sc.onDeath();return}
  if(sc.t3%580===399&&sc.en.length<2)spawnEnemy(sc,'brasa',325,220,{goal:{x:150,y:262}})
 }
 function launch(sc){
  // Duas trajetórias convergem na barreira. O primeiro disparo sempre cruza o posto de Shin.
  const guard=sc.phase===3;
  D.tx=guard?164:clamp(P.x,120,440);D.ty=137;D.mt=1;sc.jaw=68;
  for(let i=0;i<(guard?2:3);i++){
   const tx=guard?(i?94:149):clamp(P.x+48*(i-1),25,535),ty=guard?274:P.y;
   sc.hz.push({k:'fb',tx,ty,t:-32-i*(guard?48:18),v:guard?1.37:1.91,ref:false})
  }
  sfx.fire()
 }
 function orb(sc,h){
  if(!h.init){
   h.init=true;h.x=D.hx;h.y=D.hy+26;sfx.swing();
   const len=Math.hypot(h.tx-h.x,h.ty-h.y)||1;
   h.vx=h.v*(h.tx-h.x)/len;h.vy=h.v*(h.ty-h.y)/len
  }
  if(h.ref){
   const dx=D.hx-h.x,dy=D.hy+15-h.y,l=Math.hypot(dx,dy);
   if(l<8){
    if(sc.phase===3)crack(sc);else dmgDragon(74,D.hx,D.hy,true);
    burst(h.x,h.y,18,['#ddffff','#71ffff','#77a5ff'],2.5);sfx.deflect();return true
   }
   h.vx=dx*5/l;h.vy=dy*5/l
  }
  h.x+=h.vx;h.y+=h.vy;
  if(h.ref)return false;
  if(dist(P.x,P.y-12,h.x,h.y)<12){
   if(hurt(9,h.x,h.y)&&sc.bar.on)sc.barHit(6,h.x);
   burst(h.x,h.y,9,['#ffc273','#fffacb'],2);return true
  }
  if(sc.bar.on&&h.y>=262&&h.x<204){sc.barHit(13,h.x);return true}
  return h.x<0||h.x>560||h.y>340||h.y<0||h.t>310
 }
 function cue(sc,name,duration,cd){
  sc.chargeName=name;sc.moveT=duration;D.cd=cd;sfx.warn();
  A.tone(103,.4,'triangle',.08,62)
 }
 function choose(sc){
  const i=sc.pattern++,x=clamp(P.x,68,492),y=clamp(P.y,186,302);
  if(sc.phase===2){
   switch(i%4){
    case 0:sc.atkLane(false);D.cd=115;break;
    case 1:sc.atkTail();D.cd=112;break;
    case 2:sc.atkSlam(x,y,false);D.cd=138;break;
    case 3:sc.atkLane(true);D.cd=162;break
   }
   return
  }
  if(sc.phase===3){
   if(i%2===0){launch(sc);D.cd=210}
   else{D.tx=155;sc.atkSlam(i%4===1?144:91,266,true);D.cd=142}
   return
  }
  if(!sc.enraged&&D.hp<=D.max*.5){
   sc.enraged=true;D.wingK=1.5;sc.pattern=1;
   sfx.roar();shake(4,14);POST.hit(D.hx,D.hy,1.3);
   for(const c of sc.covers)if(!c.dead&&c.hp===1)sc.hitCover(c);
   burst(D.hx,D.hy,25,['#e6452d','#ffd150','#fff3b5'],3.2)
  }
  const rage=sc.enraged;
  // Não sobrepor a queda ao regresso da cauda. A zona perigosa fica travada na preparação.
  const cycle=rage?['cross','dive','sun','talon','fan','nova']:['dive','talon','fan','sun','nova'];
  let next=cycle[i%cycle.length];
  if(rage&&sc.comboTurn===0)next='cross';
  if(!rage&&next==='fan'&&dist(P.x,P.y,D.hx,D.hy+24)<48)next='nova';
  if(next==='cross'){
   sc.comboTurn++;cue(sc,'CAUDA + SOPRO',150,184);sc.atkTail();sc.atkLane(false);sc.hz.at(-1).t=-59;
  }else if(next==='dive'){
   const tele=rage?57:71;
   cue(sc,'MERGULHO',tele,tele+18);
   sc.hz.push({k:'dive',x,y,t:0,tele,r:52});D.tx=x;D.ty=78;D.wingK=1.3;
   A.noise(.67,.14,590)
  }else if(next==='nova'){
   cue(sc,'ONDA SOLAR',55,151);
   sc.hz.push({k:'nova',x:clamp(D.hx,80,480),y:193,t:0,tele:55,r:0});D.ty=145;D.mt=1;sc.jaw=57;
   A.tone(85,.85,'triangle',.13,300)
  }else if(next==='sun'){
   cue(sc,'SOPRO SOLAR',113,150);sc.atkLane(true)
  }else if(next==='talon'){
   cue(sc,'GARRA · REBATA 3×',66,114);D.tx=x;sc.atkSlam(x,y,false)
  }else{
   cue(sc,'SALVA DE BRASAS',98,154);launch(sc)
  }
 }
 function tick(sc){
  D.wing+=.045+D.wingK*.25;D.wingK*=.968;D.mouth+=(D.mt-D.mouth)*.21;
  D.hx+=(D.tx-D.hx)*.067;D.hy+=(D.ty-D.hy)*.09;
  if(D.eye>0)D.eye--;
  if(D.fly){D.y-=D.vy;D.hy-=D.vy;D.vy*=1.06;return}
  if(G.cut||D.gone||!D.alive||P.dead)return;
  if(sc.flinch>0)sc.flinch--;
  if(sc.jaw>0&&!--sc.jaw)D.mt=0;
  if(sc.moveT>0&&!--sc.moveT)sc.chargeName='';
  const dip=sc.hz.find(h=>h.k==='dive'&&h.t<=h.tele);
  const lean=dip?clamp((dip.t-dip.tele+20)/20,0,1):0;
  const Y=dip?60+lean*83:sc.opening?126:95;
  D.y+=(Y-D.y)*.13;D.x+=(clamp(D.hx,142,418)-D.x)*.048;
  if(sc.opening>0){
   if(!--sc.opening){D.ty=143;D.cd=Math.max(D.cd,25);sc.chargeName='';D.wingK=.87}
   return
  }
  if(--D.cd<=0)choose(sc)
 }
 function hazard(sc,h){
  if(h.k==='dive'){
   if(h.t===h.tele-20){D.ty=h.y-32;D.wingK=1.2;sfx.dash()}
   if(h.t===h.tele){
    D.hx=h.x;D.hy=h.y-32;D.ty=D.hy;D.tx=h.x;sc.opening=sc.enraged?53:70;
    POST.hit(h.x,h.y,1.6);shake(5,13,0,1);chunks(h.x,h.y,18);sfx.boom();Rupture.mark({...h,k:'slam'});
    if(Math.hypot(P.x-h.x,(P.y-h.y)/.62)<h.r)hurt(19,h.x,h.y-10);
    addWord('ATAQUE A CABEÇA',h.x,h.y-64,'#adfff6')
   }
   return h.t>=h.tele+15
  }
  if(h.t===h.tele){sfx.boom();D.wingK=1;POST.hit(h.x,h.y,1.45);shake(3,12)}
  if(h.t>=h.tele){
   h.r+=sc.enraged?3.8:3.2;
   if(!h.hit&&Math.abs(Math.hypot(P.x-h.x,(P.y-h.y)/.68)-h.r)<7){
    h.hit=true;if(!P.guard)hurt(14,h.x,h.y);else{sfx.deflect();P.ten=Math.min(100,P.ten+12)}
   }
  }
  return h.r>568
 }
 // Efeitos em coordenadas do mundo. Mesma geometria para aviso e dano.
 function floor(sc){
  ctx.save();
  if(sc.phase===2&&!G.cut){
   glow(27,293,60,'#73efff',.55);ctx.drawImage(PROP.chunk[0],2,310);
   for(let i=0;i<3;i++){const x=22+((G.t*.52+i*11)%35);line(x+5,288,x,294,2,'#beffff');line(x,294,x+5,300,2,'#beffff')}
  }
  if(sc.enraged&&!sc.crater&&D.alive){
   for(const x of [40,161,356,475])LUZ.flame(x,131,1.14);
   glow(D.x,D.y,157,'#ff3520',.29)
  }
  for(const h of sc.hz){
   if(h.t<0)continue;
   if(h.k==='gf'){
    ctx.save();ctx.globalAlpha=.63*(1-h.t/h.life);
    for(let i=0;i<6;i++)LUZ.flame(h.x+9+(i%2)*21,h.y+17+i*24,.44,false);
    ctx.restore()
   }
   if(h.k==='lane'&&h.t>=h.tele){
    LUZ.jet(h.x+h.w/2,h.y,h.h);
    for(let i=0;i<7;i++)LUZ.flame(h.x+11+(i%2)*22,h.y+23+i*21,.76,false)
   }
  }
  ctx.restore()
 }
 function tele(h){
  const {x,y,t,tele,r}=h,k=clamp(t/tele,0,1),angle=t*.07;
  ctx.save();
  if(h.k==='dive'){
   if(k<1){
    ctx.fillStyle='#37152994';ctx.beginPath();ctx.ellipse(x,y,r,r*.62,0,0,TAU);ctx.fill();
    ring(x,y,r,.62,'#ff703c',1,0,TAU,2);ring(x,y,r*(1-k),.62,'#fff6aa',.96);
    for(let i=0;i<4;i++)ring(x,y,r+5,.62,'#ffdb7a',.9,angle+i*PI/2,angle+i*PI/2+.66,2)
   }else ring(x,y,r+(t-tele)*2,.62,'#ffe6a4',1-(t-tele)/16,0,TAU,2)
  }else if(k<1){
   for(let i=0;i<4;i++)ring(x,y,16+(1-k)*45,.68,'#ffca68',.93,i*PI/2-angle,i*PI/2+1-angle,2);
   text('GUARDA OU ESQUIVA',x,y+17,'#fffab7',1,'c')
  }else{
   ring(x,y,r,.68,'#e65326',.89,0,TAU,9);ring(x,y,r,.68,'#ffac34',1,0,TAU,5);
   ring(x,y,r+2,.68,'#fff9bb',1,0,TAU,2);
   for(let i=0;i<39;i++)ring(x,y,Math.max(1,r-7+sin(i*7+t*.18)*5),.68,'#ffed9a',.84,i*.17,i*.17+.085)
  }
  ctx.restore()
 }
 function tail(h){
  if(h.t<h.tele){
   px(0,h.y-14,560,28,'#ed583246');
   for(const i of [-14,14])px(0,h.y+i,560,1,'#ffc977');
   for(let j=0;j<23;j++){
    const x=j*26+(G.t*2*h.dir)%26;
    line(x,h.y-4,x+6*h.dir,h.y,2,'#ffcb77');line(x,h.y+4,x+6*h.dir,h.y,2,'#ffcb77')
   }
  }else{
   const x=h.sx??(h.dir>0?-20:580);
   for(let i=10;i>=0;i--){
    const X=x-i*7*h.dir,Y=h.y-7+sin(i*.6)*3;
    px(X-5,Y-7,10,14,'#52252c');px(X-4,Y-6,8,10,'#ba6524');px(X-4,Y-5,8,4,'#ffd251');
    px(X-3,Y-6,6,2,'#fff1a4')
   }
   ctx.drawImage(DRG.spade,round(x)-7,h.y-20)
  }
 }
 function face(sc){
  if(!D.alive||D.fly||D.gone||G.cut)return;
  const x=D.hx,y=D.hy+14,t=G.t;
  ctx.save();
  if(sc.phase===3)for(let j=0;j<3;j++){
   const X=x-17+17*j,Y=y-62+(j===1?0:4);
   ctx.fillStyle=j<sc.scales?'#4e304a':'#fff3a2';ctx.strokeStyle='#451929';ctx.lineWidth=2;
   ctx.beginPath();ctx.moveTo(X,Y-8);ctx.lineTo(X+6,Y);ctx.lineTo(X,Y+8);ctx.lineTo(X-6,Y);ctx.closePath();ctx.fill();ctx.stroke();
   px(X-2,Y-3,4,6,j<sc.scales?'#271527':'#f48828')
  }
  if(sc.opening){
   glow(x,y,34,'#5bffff',.43);
   for(let i=0;i<3;i++)ring(x,y,23,.79,'#aaffff',.95,t*.08+i*2.1,t*.08+i*2.1+1.3,2)
  }
  if(sc.enraged||sc.flinch){
   for(const s of [-1,1]){
    glow(x+s*14,y-13,18,'#ff3a17',.8);
    for(let j=0;j<4;j++)line(x+s*(12+j*3),y-16-j*3,x+s*(14+j*3),y-19-j*3,1,'#fff5ae')
   }
  }
  if(sc.jaw>0||sc.hz.some(h=>h.k==='lane'&&h.t>8&&h.t<h.tele)){
   ctx.globalCompositeOperation='lighter';glow(x,y+7,31,'#ff6319',.72);
   for(let i=0;i<13;i++){
    const u=(t+i*7)%32/32,a=i*4+t*.06;
    px(x+cos(a)*u*32,y+8+sin(a)*u*19,2,2,'#ffe092')
   }
  }
  for(const h of sc.hz)if(h.k==='lane'&&h.t>=h.tele)LUZ.ray(x,y+7,h.x+h.w/2,Math.max(y+22,h.y+66),true);
  ctx.restore()
 }
 function barrierArt(sc){
  const k=sc.bar.hp/100,t=G.t;
  ctx.save();ctx.globalCompositeOperation='lighter';
  for(let x=14;x<204;x+=2){
   const r=.5+.5*sin(t*.08-x*.11);
   px(x,222+r*12,2,40-r*12,'#348be62c');
   px(x,259+r*3,2,3,k<.3?'#ff8272':'#90fbff')
  }
  for(let j=0;j<14;j++){
   const x=21+13*j,y=244+sin(t*.08+j)*2;
   glow(x,y+7,21,k<.3?'#ff4156':'#396cd7',.48);
   for(let i=0;i<6;i++){
    const a=i*PI/3;
    line(x+7*sin(a),y+10*cos(a),x+7*sin(a+PI/3),y+10*cos(a+PI/3),1,'#71faff',.18+.5*k)
   }
  }
  ctx.restore()
 }
 function drawOrb(h){
  ctx.save();
  const c=h.ref?'#52faff':'#ff6224';
  ctx.globalCompositeOperation='lighter';glow(h.x,h.y,22,c,.9);
  for(let i=0;i<9;i++){
   const x=h.x-h.vx*i*1.55,y=h.y-h.vy*i*1.55;
   px(x-3+sin(G.t*.32+i)*2,y-4,8-i*.6,7-i*.5,i%3?c:'#ffe196')
  }
  ring(h.x,h.y,8,1,'#ffdf8f',1,G.t*.18,G.t*.18+4,2);px(h.x-3,h.y-3,6,6,'#fffed2');ctx.restore()
 }
 return {begin,crack,barrier,launch,orb,tick,hazard,floor,tele,tail,face,barrierArt,drawOrb}
})();
