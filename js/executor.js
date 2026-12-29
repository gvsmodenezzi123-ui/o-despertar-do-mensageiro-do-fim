/* O Executor de Aetheria. A simulação usa quadros de controle, inclusive
   para o tempo de guarda e o travamento do alvo. Não consulta o render. */
const Executor=(()=>{
 const {sin,cos,PI,round}=Math,TAU=2*PI,{line,ring,px}=LUZ;
 function begin(sc,phase){
  Object.assign(sc,{pattern:0,scales:phase===4?3:0,opening:0,enraged:false,chargeName:'',moveT:0,jaw:0,flinch:0,
   guardTime:0,chain:0,seenMoves:{},lastMove:'',special:false,age:0,gotPerfect:G.stats.perfect});
  Object.assign(D,{stag:0,arm:null,armTop:false,mt:0,ty:145,tx:phase===3?155:280,still:false,eyeA:1,
    cd:phase===2?28:phase===3?82:57});
  sc.noPulse=phase===4;sc.speedMul=phase===4?1.4:1;
  if(phase===4){D.hp=D.max=890;D.wingK=1}
  sc.baseHint='';
  G.bossBar=()=>{
   if(G.cut||D.fly||!D.alive)return null;
   if(sc.phase===3)return {n:(sc.hz.some(h=>h.k==='slam')?'GARRA ×3':'REBATA')+' · ESCAMAS '+sc.scales+'/3',hp:sc.bar.hp,max:100};
   if(sc.phase===2)return {n:sc.haru.down?'SEGURE GOLPE JUNTO DE HARU':'HARU · PORTA À ESQUERDA',hp:sc.haru.down?sc.haru.lift||0:clamp((500-sc.haru.x)/444,0,1),max:1};
   return {n:sc.opening?'EXECUTOR · VULNERÁVEL':sc.chargeName||(sc.enraged?'EXECUTOR · FÚRIA':'EXECUTOR DE AETHERIA'),hp:D.hp,max:D.max}
  }
 }
 function crack(sc){
  if(sc.phase!==3||G.cut||sc.scales>=3)return;
  sc.scales++;sc.flinch=19;D.cd=Math.max(D.cd,59);
  POST.hit(D.hx,D.hy,1.3);sfx.glass();sfx.heavy();shake(3,11);
  burst(D.hx,D.hy-18,22,['#ffcc66','#ffffc3','#c78a37'],3,26,2,.06);
  addWord('ESCAMA PARTIDA  '+sc.scales+'/3',D.hx,D.hy-22,'#ffe699');
  sc.bar.hp=Math.min(100,sc.bar.hp+8);
  if(sc.scales===3){sc.baseHint='';hint('');sc.climax()}
 }
 function barrier(sc){
  if(G.cut||P.dead)return;
  if(sc.bar.flash>0)sc.bar.flash--;
  sc.t3++;sc.jiAI();G.stats.barrier=round(sc.t3/60);
  if(sc.bar.hp<=0){P.hp=0;P.dead=true;sc.onDeath();return}
  if(sc.t3%580===399&&sc.en.length<2)spawnEnemy(sc,'brasa',325,220,{goal:{x:150,y:262}})
 }
 function launch(sc){
  const guard=sc.phase===3;
  D.tx=guard?139:clamp(P.x,114,446);D.ty=126;D.mt=1;sc.jaw=88;
  const goals=guard?(sc.scales===0?[165,62]:sc.scales===1?[61,74]:[166,153]):[-1,0,1].map(i=>clamp(P.x+72*i,22,538));
  goals.forEach((tx,i)=>sc.hz.push({k:'fb',tx,ty:guard?268:Math.max(220,P.y),t:-37-i*(guard?58:17),v:guard?1.55:2.22,ref:false}));
  sfx.fire()
 }
 function storeCharge(sc){
  if(sc.phase!==4||sc.chain===3)return;
  sc.chain++;sfx.beat(sc.chain);
  if(sc.chain===3)addWord('PULSO PLENO',P.x,P.y-47,'#f9d8ff')
 }
 function reflect(sc,h,parry=false){
  if(h.ref)return;
  h.ref=true;POST.hit(h.x,h.y,.86);h.vx=(D.hx-h.x)/40;h.vy=-4.2;G.stats.deflect++;
  G.hitstop=5;sfx.deflect();shake(2,8,0,-1);P.sq=1;WP=null;sc.taught.fb=2;
  if(parry){P.ten=Math.min(100,P.ten+10);addWord('GUARDA PERFEITA',P.x,P.y-54,'#99ffec')}
  sc.rings.push({x:h.x,y:h.y,r:4,max:30,c:'#a7fff8'});burst(h.x,h.y,14,['#ffffff','#a7fff8'],2.4,14,1)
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
    if(sc.phase===3)crack(sc);
    else{storeCharge(sc);dmgDragon(78,D.hx,D.hy,true);if(D.hp>0)expose(sc,47,clamp(P.x,82,478),Math.min(250,P.y-34))}
    burst(h.x,h.y,18,['#ddffff','#71ffff','#77a5ff'],2.5);sfx.deflect();return true
   }
   h.vx=dx*5/l;h.vy=dy*5/l
  }
  h.x+=h.vx;h.y+=h.vy;
  if(h.ref)return false;
  if(dist(P.x,P.y-12,h.x,h.y)<13){
   if(P.guard&&sc.guardTime<=10){reflect(sc,h,true);return false}
   if(!P.iframe||P.dashCd>10){
    const hit=hurt(10,h.x,h.y);
    if(hit&&sc.bar?.on&&!P.guard)sc.barHit(6,h.x);
    if(hit){burst(h.x,h.y,9,['#ffc273','#fffacb'],2);return true}
   }
  }
  if(sc.bar?.on&&h.y>=262&&h.x<204){sc.barHit(14,h.x);return true}
  return h.x<0||h.x>560||h.y>340||h.y<0||h.t>310
 }
 function cue(sc,name,duration,cd){
  sc.chargeName=name;sc.moveT=duration;D.cd=cd;sfx.warn();A.tone(103,.4,'triangle',.08,62)
 }
 // A posição ao escolher importa. Um golpe já anunciado nunca muda para perseguir o jogador.
 function decide(sc,x,y){
  const far=Math.hypot(x-D.hx,y-D.hy-32)>101;
  if(sc.enraged&&!sc.comboTurn)return 'cross';
  if(!sc.special&&D.hp<=D.max*.26)return 'eclipse';
  if(sc.pattern===1)return 'dive';
  // Alternar respostas. Travar a trajetória ao anunciar o ataque.
  const rooted=sc.stationary>67,block=sc.blockedTime>40;
  const options=block?['talon','sun','dive']:rooted?['sun','nova','fan']:
    far?['fan','dive','sun']:['nova','talon','fan'];
  if(sc.enraged)options.push('cross');
  const pool=options.concat('dive','talon','sun','fan','nova');
  let choice='',best=-Infinity;
  for(const [index,id] of pool.entries()){
   const age=sc.pattern-(sc.seenMoves[id]??-2);
   if(age<3)continue;
   const score=Math.min(age,8)*2-index+(sc.seenMoves[id]?0:3);
   if(score>best){best=score;choice=id}
  }
  sc.stationary=sc.blockedTime=0;
  return choice
 }
  function choose(sc){
  const i=sc.pattern++,x=clamp(P.x,52,508),y=clamp(P.y,180,310);
  if(sc.phase===2){
   if(!i){sc.atkLane(false);D.cd=111}
   else if(i===1||P.guard&&sc.lastMove!=='tail'){sc.atkTail();D.cd=117;sc.lastMove='tail'}
   else if(sc.lastMove!=='slam'&&Math.abs(sc.haru.x-P.x)<43){sc.atkSlam(x,y,false);D.cd=131;sc.lastMove='slam'}
   else{sc.atkLane(true);D.cd=171;sc.lastMove='sun'}
   return
  }
  if(sc.phase===3){
   if(i%2===0){launch(sc);D.cd=201}
   else{const post=sc.scales===1?68:164;sc.atkSlam(post,257,true);D.cd=143}
   return
  }
  if(!sc.enraged&&D.hp<=D.max*.5){
   sc.enraged=true;D.wingK=1.5;sfx.roar();shake(4,14);POST.hit(D.hx,D.hy,1.3);
   burst(D.hx,D.hy,25,['#e6452d','#ffd150','#fff3b5'],3.2)
  }
  const rage=sc.enraged,next=decide(sc,x,y);
  sc.lastMove=next;sc.seenMoves[next]=sc.pattern;
  if(next==='cross'){
   sc.comboTurn++;
   const delayed=sc.comboTurn%2===0;
   cue(sc,delayed?'SOPRO + GARRA':'CAUDA + SOPRO',delayed?164:147,delayed?193:181);
   if(delayed){sc.atkLane(false);sc.atkSlam(x,y,false);sc.hz.at(-1).t=-82}
   else{sc.atkTail();sc.atkLane(false);sc.hz.at(-1).t=-57}
  }else if(next==='dive'){
   const tele=rage?54:68;
   cue(sc,'MERGULHO',tele,tele+8);
   sc.hz.push({k:'dive',x,y,t:0,tele,r:52});D.tx=x;D.ty=78;D.wingK=1.3;
   A.noise(.67,.14,590)
  }else if(next==='nova'){
   cue(sc,'ONDA SOLAR · GUARDA',58,154);
   sc.hz.push({k:'nova',x:clamp(D.hx,80,480),y:193,t:0,tele:58,r:0});D.ty=145;D.mt=1;sc.jaw=60;
   A.tone(85,.85,'triangle',.13,300)
  }else if(next==='sun'){
   cue(sc,'SOPRO SOLAR',147,185);sc.atkLane(true)
  }else if(next==='talon'){
   cue(sc,'GARRA · REBATA 3×',76,107);D.tx=x;sc.atkSlam(x,y,false)
  }else if(next==='eclipse'){
   sc.special=true;D.tx=clamp(x,78,482);D.ty=y-38;D.wingK=1.65;
   cue(sc,'ECLIPSE · ENTRE NO OLHO',98,118);
   sc.hz.push({k:next,t:0,tele:98,x:D.tx,y,r:119,inner:37});
   sfx.roar();A.tone(68,1.54,'triangle',.12,280)
  }else{cue(sc,'SALVA · REBATA',112,160);launch(sc)}
 }
 function tick(sc){
  D.wing+=.046+D.wingK*.16;D.wingK*=.968;D.mouth+=(D.mt-D.mouth)*.21;
  if(!D.alive)return;
  if(D.fly){D.y-=D.vy;D.hy-=D.vy;D.vy*=1.051;return}
  D.hx+=(D.tx-D.hx)*.083;D.hy+=(D.ty-D.hy)*.102;
  if(D.eye>0)D.eye--;
  if(G.cut||D.gone||P.dead)return;
  if(!sc.age){sc.stationary=sc.blockedTime=0;sc.anchor=[P.x,P.y]}
  if(dist(P.x,P.y,...sc.anchor)>27){sc.anchor=[P.x,P.y];sc.stationary=0}else sc.stationary++;
  if(P.guard)sc.blockedTime++;
  sc.age++;sc.guardTime=P.guard?sc.guardTime+1:0;
  if(sc.gotPerfect<G.stats.perfect){storeCharge(sc);sc.gotPerfect=G.stats.perfect}
  if(sc.flinch>0)sc.flinch--;
  if(sc.jaw>0&&!--sc.jaw)D.mt=0;
  if(sc.moveT>0&&!--sc.moveT)sc.chargeName='';
  const dip=sc.hz.find(h=>h.k==='dive'&&h.t<=h.tele);
  const lean=dip?clamp((dip.t-dip.tele+20)/20,0,1):0;
  const Y=dip?60+lean*(dip.y-148):sc.opening?Math.max(112,D.hy-87):100;
  D.y+=(Y-D.y)*.126;D.x+=(clamp(D.hx,104,456)-D.x)*.054;
  if(sc.opening>0){
   if(!--sc.opening){D.ty=142;D.cd=31;sc.chargeName='';D.wingK=.87}
   return
  }
  if(--D.cd<=0)choose(sc)
 }
 function expose(sc,time,x,y){
  sc.opening=time;D.ty=y;D.tx=x;sc.chargeName='';sc.moveT=0
 }
 function hazard(sc,h){
  if(h.k==='dive'||h.k==='eclipse'){
   const dive=h.k==='dive';
   if(h.t===h.tele-20){D.ty=h.y-32;D.wingK=1.2;sfx.dash()}
   if(h.t===h.tele){
    D.hx=h.x;D.hy=h.y-32;expose(sc,dive?(sc.enraged?55:70):97,h.x,D.hy);
    POST.hit(h.x,h.y,1.6);shake(5,13,0,1);chunks(h.x,h.y,18);sfx.boom();Rupture.mark({...h,k:'slam',r:dive?h.r:65});
    const d=Math.hypot(P.x-h.x,(P.y-h.y)/.62);
    if(d<h.r&&d>=(h.inner||0))hurt(dive?19:26,h.x,h.y-10);
    else if(!dive&&d<h.inner){storeCharge(sc);P.ten=Math.min(100,P.ten+14)}
    
   }
   return h.t>=h.tele+15
  }
  if(h.t===h.tele){sfx.boom();D.wingK=1;POST.hit(h.x,h.y,1.45);shake(3,12)}
  if(h.t>=h.tele){
   h.r+=sc.enraged?3.8:3.2;
   if(!h.hit&&Math.abs(Math.hypot(P.x-h.x,(P.y-h.y)/.68)-h.r)<7){
    h.hit=true;if(!P.guard)hurt(14,h.x,h.y);
    else{sfx.deflect();P.ten=Math.min(100,P.ten+12);if(sc.guardTime<=10)storeCharge(sc)}
   }
  }
  return h.hit||h.r>580
 }
 // Posição e duração do abrigo são as mesmas no sopro e nas brasas que ele deixa.
 const safe=(h,p)=>h.shelter.some(s=>p.x>=s.x&&p.x<=s.x+s.w&&p.y>=s.y&&p.y<=s.y+s.h);
 function lane(sc,h){
  const hot=h.k==='lane',cx=h.x+h.w/2;
  const burns=p=>p.x>=h.x&&p.x<=h.x+h.w&&p.y>=h.y&&p.y<=h.y+h.h&&!safe(h,p);
  if(!hot){
   if(h.t%30===0&&h.t<h.life&&burns(P))hurt(4,cx,P.y-10);
   return h.t>=h.life
  }
  if(h.t===1){D.tx=cx;D.ty=135}
  if(h.t===h.tele){
   Rupture.mark(h);POST.hit(cx,201,.89);D.mt=1;sfx.fire();shake(1.5,h.act);
   h.shelter=h.shelter.filter(s=>!s.cover.dead);
   for(const s of h.shelter)sc.hitCover(s.cover);
   if(sc.bar.on&&h.x<200)sc.barHit(3,cx)
  }
  if(h.t<h.tele)return false;
  if(h.t<h.tele+h.act){
   for(let j=0;j<2;j++)ember(h.x+rnd(0,h.w),h.y+rnd(0,h.h));
   if(!h.hit&&burns(P)&&hurt(16,cx,P.y-20))h.hit=true;
   if(burns(sc.haru))sc.haruHit(sc.haru.x,sc.haru.y,99);
   return false
  }
  if(!sc.hz.some(z=>z!==h&&z.k==='lane'&&z.t>=z.tele))D.mt=0;
  sc.hz.push({...h,k:'gf',t:0,life:94});return true
 }
 function pulse(sc){
  P.ten=Math.max(0,P.ten-.068);
  if(P.moving&&G.t%3===0)ghost(P);
  if(sc.beamT>0&&--sc.beamT===0)sc.beam=null;
  if(inp.p('pulse')&&skillReady(P)){
   inp.eat('pulse');
   if(P.ten>=30){
    const n=sc.chain;sc.chain=0;
    P.skillCd=35;P.shockStart=G.t;G.stats.pulses++;P.ten-=30;sfx.violet(1.3);G.hitstop=6;
    shake(3+n,14,0,-1);POST.wave(P.x,P.y-12,1+n*.24);sc.beam={x:D.hx,y:D.hy+20,n};sc.beamT=16;
    for(let k=0;k<3;k++)sc.rings.push({x:P.x,y:P.y-10,r:6+k*10,max:90,c:k%2?'#b45cff':'#ffffff'});
    dmgDragon(round((12+6*n)*P.awakeMul),D.hx,D.hy+10,true)
   }else{sfx.fizzle();addWord('SEM TENSÃO',P.x,P.y-50,'#bbb')}
  }
  if(P.ten<=0&&!P.dead&&D.hp>0&&!sc.finaleOn){addWord('O FLUXO APAGOU',P.x,P.y-56,'#ff8aa0');hurt(9999,P.x,P.y,{force:true})}
 }
 function fire(sc){
  for(const h of sc.hz){
   const {x,y,w,t}=h;
   if(t<0)continue;
   if(h.k==='lane'||h.k==='gf'){
    const live=h.k==='lane',hot=!live||t>=h.tele;
    if(!hot)continue;
    ctx.save();ctx.beginPath();ctx.rect(x,y,w,h.h);
    for(const a of h.shelter)ctx.rect(a.x,a.y,a.w,a.h);
    ctx.clip('evenodd');ctx.beginPath();ctx.rect(x,y,w,h.h);ctx.clip();
    const u=live?1:1-t/h.life;
    ctx.globalAlpha=u;px(x,y,w,h.h,live?'#ff54296e':'#df411642');
    if(live)LUZ.jet(x+w/2,y,h.h);
    for(let i=0;i<8;i++)LUZ.flame(x+9+(i%2)*25,y+22+i*20,live?.69:.52*u+.06,false);
    ctx.restore()
   }
  }
 }
 function tele(sc){
  for(const h of sc.hz){
   const {x,y,t,tele,r,inner}=h,k=clamp(t/tele,0,1);
   if(t<0){
    if(h.k==='fb'&&sc.bar.on&&t>-48){
     const u=1+t/48;
     ring(h.tx,258,8+9*(1-u),.4,'#ffbf59',.82,0,TAU,2);
     line(h.tx,252,h.tx,229,1,'#fff6af',.7)
    }
    continue
   }
   const c=k>.77?'#fff0aa':'#ff9960',m=h.k;
   if(m==='lane'||m==='gf'){
    if(t<tele&&m==='lane'){
     px(x,y,h.w,h.h,'#f452252c');
     for(const s of [-1,1]){
      const X=x+h.w*(1+s)/2;
      px(X,y,1,h.h,c);px(X,y+round(h.h*(1-k)),2,h.h*k,'#ffee9b');
      for(let j=0;j<4;j++){
       const Y=y+12+(j*37+G.t)%145;
       line(X-s*7,Y,X,Y+5,1,c,.85)
      }
     }
    }
    for(const s of h.shelter){
     if(m==='lane'&&t<tele&&s.cover.dead)continue;
     const X=Math.max(s.x,x),W=Math.min(s.x+s.w,x+h.w)-X;
     px(X,s.y,W,s.h,'#1e929d69');px(X,s.y+s.h,W,1,'#80ffee');
     if(t<tele&&m==='lane')ring(X+W/2,s.y+12,5,1,'#b3fff2',.9,0,PI,2)
    }
   }else if(m==='tail'&&k<1){
    px(0,y-14,560,28,'#ed583236');
    for(const j of [-14,14])px(0,y+j,560,1,c);
    for(let j=0;j<15;j++){
     const X=j*40+(G.t*2*h.dir)%40;
     line(X,y-4,X+6*h.dir,y,1,c);line(X,y+4,X+6*h.dir,y,1,c)
    }
   }else if(m==='slam'||m==='dive'||m==='eclipse'){
    const flat=m==='slam'?.6:.62,b=h.defl>=3?'#8cfff0':c;
    if(k<1){
     ctx.beginPath();ctx.ellipse(x,y,r,r*flat,0,0,TAU);
     if(inner){ctx.moveTo(x+inner,y);ctx.ellipse(x,y,inner,inner*flat,0,0,TAU)}
     ctx.fillStyle='#ed342f4d';ctx.fill('evenodd');
     ring(x,y,r,flat,b,.97,0,TAU,2);
     ring(x,y,(inner||0)+(r-(inner||0))*(1-k),flat,'#ffedb7',.84);
     if(inner)ring(x,y,inner,flat,'#9bfff0',1,0,TAU,2);
     if(m==='slam'){
      for(let j=0;j<3;j++){px(x-12+j*9,y+9,8,5,'#260f24');px(x-11+j*9,y+10,6,3,j<h.defl?'#75fff1':'#d09950')}
     }
    }else ring(x,y,r+(t-tele)*1.8,flat,b,Math.max(0,1-(t-tele)/16),0,TAU,2)
   }else if(m==='ring')ring(x,y,r,.6,'#fff1b6',.8,0,TAU,2);
   else if(m==='fb'&&!h.ref&&sc.bar.on){
    const X=h.tx,Y=258;
    if(!h.init)continue;
    line(h.x,h.y,X,Y,1,'#ffaf56',.48);ring(X,Y,11,.37,'#fff197',.94,0,TAU,2)
   }else if(m==='nova'){
    if(k<1){
     for(let i=0;i<4;i++)ring(x,y,16+(1-k)*45,.68,c,.93,i*PI/2-t*.07,i*PI/2+1-t*.07,2)
    }else{
     ring(x,y,r,.68,'#e65326',.89,0,TAU,9);ring(x,y,r,.68,'#ffac34',1,0,TAU,5);
     ring(x,y,r+2,.68,'#fff9bb',1,0,TAU,2)
    }
   }
  }
 }
 function barrierArt(sc){
  const k=sc.bar.hp/100,t=G.t;
  if(sc.bar.flash>0){
   const {x,flash}=sc.bar;
   ring(x,250,4+(15-flash)*1.6,.67,'#b0ffff',flash/15,0,TAU,2);
   glow(x,251,38,'#79e7ff',flash/16)
  }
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
 return {begin,crack,barrier,launch,orb,reflect,tick,hazard,lane,storeCharge,expose,pulse,fire,tele,barrierArt,drawOrb}
})();
