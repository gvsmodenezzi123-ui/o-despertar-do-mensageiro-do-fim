/* Escola depois do impacto. A geometria destruída é estática. Água, luz,
   fumaça e fogo são amostrados no relógio local, que para durante diálogos. */
const Incendio=(()=>{
 const {px,ring,line}=LUZ,{sin,cos,round:R,floor:F}=Math;
 const cache=new Map();
 const areas={
  corridor:{holes:[[55,63,76],[456,102,86],[846,70,61]],leak:[188,19,207,135],lights:[[51,99,.88],[457,100,1.07],[835,98,.82]],fronts:[[238,104,1,0],[693,107,1,1]],crates:[[266,174],[509,216],[659,174],[851,204]]},
  ala_b:{holes:[[324,124,76],[620,66,69],[840,68,91]],leak:[438,20,467,154],lights:[[351,93,.67],[839,99,.92]],fronts:[[250,107,1,0],[732,107,-1,1]],crates:[[378,214],[669,146]]},
  sala_2b:{holes:[[52,80,62],[349,66,49]],leak:[300,23,323,102],lights:[[35,74,.79],[82,71,.43],[356,68,.56]],fronts:[],crates:[]},
  patio_interno:{leak:[280,153,315,207],lights:[[109,126,1],[489,129,.85],[372,141,.52]],fronts:[],crates:[[141,263],[414,230]]},
  lobby:{leak:[137,55,160,173],lights:[[229,156,.77],[343,164,.6]]},
  roof:{lights:[[359,142,.77],[110,140,.61]]},
  canteen:{holes:[[84,88,79],[355,117,96]],leak:[425,63,431,210],lights:[[372,131,1],[47,129,.66]]},
  studio:{holes:[[57,68,57],[335,51,47]],lights:[]}
 };
 const visible=(x,r=60)=>x>=cam.x-r&&x<=cam.x+VIEW.w+r;
 function scar(x,y,r,seed){
  const rnd=prng(seed);
  for(let i=0;i<80;i++){
   const a=rnd()*6.28,b=rnd()*r;
   px(x+b*cos(a),y+b*sin(a)*.45,1+8*rnd(),1+3*rnd(),rnd()<.1?'#120e1d88':'#24162735')
  }
  for(let i=0;i<8;i++){
   let u=x,v=y;
   for(let j=0;j<5;j++){
    const X=u+cos(i*.78)*r*.25+rnd()*8-4,Y=v+sin(i*.78)*r*.14+rnd()*4-2;
    line(u,v+1,X,Y+1,1,'#d18a685c');line(u,v,X,Y,1,'#220f21bb');u=X;v=Y
   }
  }
 }
 function breakWall(x,w,h,rng){
  const u=x-w/2;
  const bottom=[];
  for(let i=0;i<w;i++){
   const p=i/w;
   bottom.push(R(h*(.45+.55*sin(3.14*p)**.36)-rng()*9-sin(i*.31)*2))
  }
  ctx.save();ctx.beginPath();ctx.moveTo(u,0);
  for(let i=0;i<w;i+=2)ctx.lineTo(u+i,bottom[i]);
  ctx.lineTo(u+w,0);ctx.closePath();ctx.clip();
  const g=ctx.createLinearGradient(0,0,0,h);
  g.addColorStop(0,'#42243e');g.addColorStop(.55,'#e36146');g.addColorStop(1,'#ffc376');
  ctx.fillStyle=g;ctx.fillRect(u,0,w,h);
  for(let j=0;j<17;j++)px(u+rng()*w,rng()*h*.63,5+rng()*31,1+rng()*3,'#ffb46a52');
  for(let j=0;j<11;j++){
   const X=u+rng()*w,Y=h*(.38+rng()*.52),b=5+R(rng()*17);
   px(X,Y,b,h,'#4d293c');px(X,Y,b,1,'#ffbc77');px(X+4,Y-7,1,7,'#30243a');
   for(let i=2;i<b-1;i+=4)for(let q=3;q<32;q+=4)px(X+i,Y+q,2,2,rng()>.7?'#ffc977':'#925050')
  }
  for(let j=0;j<2;j++)line(u,h*.33+4*j,u+w,h*.13+4*j,1,'#301e31');
  for(let i=0;i<w;i+=2){
   const y=bottom[i];px(u+i,y-4,2,8,'#311d30');px(u+i,y-6,2,2,i%3?'#7a4745':'#f09a59');
   if(i%12===0)line(u+i,y-4,u+i+R(rng()*9),y-8-rng()*21,1,'#1c1221')
  }
  ctx.restore();
  for(let j=0;j<w*.56;j++){
   const i=R(rng()*(w-1)),a=u+i,b=bottom[i]+rng()*14;
   px(a,b,2+rng()*6,2+rng()*4,'#342133');px(a,b,2+rng()*4,1,j%3?'#855351':'#cc7654')
  }
  const m=R(x-w*.39);
  for(let i=0;i<w*.91;i++)px(m+i,4+sin(3.15*i/(w*.91))*h*.28,1,2,'#281b2a');
  line(u-5,0,m+14,h*.49,4,'#221428');line(u-3,0,m+16,h*.48,1,'#a35347')
 }
 function ruins(c,w,h){
  if(cache.has(c.id))return cache.get(c.id);
  const [img]=mkC(w,h);
  inner(img,()=>{
   const rng=prng(w+c.id.charCodeAt(1));
   for(const [x,width,y] of c.d.holes||[]){
    scar(x,y+18,width*.75,x);
    breakWall(x,width,y,rng)
   }
   if(c.id==='corridor'||c.id==='ala_b'){
    const hall=c.id==='ala_b';
    px(0,0,w,11,hall?'#232637':'#22172a');
    for(let i=0;i<w;i+=48){
     px(i,1,47,3,'#604355');px(i,5,40,1,'#362038');px(i+2,2,1,1,'#b6856f')
    }
    if(hall)for(let i=0;i<w;i+=61){
     px(i,11,60,87,'#2348593b');px(i,90,60,5,'#3f6c7266');
     for(let j=0;j<22;j++)px(i+rng()*60,95+rng()*13,4,1,'#7ba1a060')
    }
    for(const x of hall?[54,390,645,865]:[74,220,448,729,852]){
     const end=x+35+R(46*rng());
     for(let i=0;i<3;i++){
      for(let j=x;j<end;j++)px(j,8+sin((j-x)/(end-x)*3.14)*(19+i*5),1,i===0?2:1,i===2?'#965149':'#291a2b')
     }
     line(x+6,1,x+8,45,2,'#261928');line(x+7,42,x+17,59,1,'#241521')
    }
    for(let j=0;j<23;j++){
     const x=F(rng()*w),y=117+F(rng()*128);
     if(j%4===0)scar(x,y,13+rng()*25,73+j);
     for(let i=0;i<15;i++){
      const a=x+rng()*36-12,b=y+rng()*10;
      px(a,b,2+rng()*4,2,'#1b13275d');px(a,b,1+rng()*2,1,i%3?'#cf765747':'#ffcd9d9c')
     }
    }
   }
   if(c.d.leak&&c.id!=='patio_interno'){
    const [x,y]=c.d.leak;
    px(x-6,0,12,y,'#1b1523');px(x-4,0,7,y,'#704d4c');px(x-3,0,2,y,'#c9916e');px(x-7,y-4,14,5,'#392936');px(x-6,y-3,11,1,'#d49e78')
   }
  },0);cache.set(c.id,img);return img
 }
 function water(x,y,w,t,hot){
  for(let i=-13;i<=13;i++){
   const a=sin(i*9)*3,b=w*(1-i*i/190)*(.86+.1*sin(i*7))*.5;
   px(x+a-b,y+i,b*2,1,'#211e37a3');
   px(x+a-b,y+i,i%2?2:5,1,'#afbec883');
   const edge=hot?'#ff6d2e77':'#67b6ca69';
   px(x+a-b*.84+sin(t*.072+i*2)*3,y+i,b*.5,1,edge);
   px(x+a-b*.14+cos(i*4+t*.09)*3,y+i,b*.26,1,i%2?'#9cd7e96a':'#efcf9c60');
   if(i%3===0)px(x+.62*b,y+i,b*.19,1,hot?'#ffc064ae':'#74d8edab')
  }
  for(let j=0;j<4;j++){
   const a=(t+j*13)%51/51;
   ring(x+sin(j*61)*w*.26,y+cos(j*32)*6,1+a*14,.29,'#b5f4ff',.84*(1-a))
  }
 }
 function spray(X,Y,x,y,t,cut=false){
  if(!visible(x,130))return;
  water(x,y,cut?68:108,t,!cut);
  if(cut)return;
  const arc=Y>90?34:6;
  for(let j=0;j<5;j++)for(let i=0;i<11;i++){
   const v=((t*1.75+i*9+j*8)%100)*.01,u=Math.min(1,v+.06+j*.006);
   const a=X+(x-X+(j-2)*9)*v+sin(j*41+t*.18+v*5)*v*3;
   const b=Y+(y-Y)*v*v-sin(v*3.14)*arc;
   line(a,b,a+(x-X+(j-2)*9)*(u-v),Y+(y-Y)*u*u-sin(u*3.14)*arc,j===2?2:1,j%2?'#f3fff9':'#6dcbe8',.35+.23*sin(v*11+j*.3))
  }
  for(let i=0;i<15;i++){
   const v=((t+i*17)%39)/39;
   px(x+sin(i*171)*(6+v*24),y-4*v*(1-v)*(6+i%9),1+i%2,2,'#c9f8ffbd')
  }
  glow(x,y,33,'#91e8ff',.15)
 }
 const smoke=[];
 function billow(j){
  if(smoke[j])return smoke[j];
  const [img]=mkC(68,60);
  inner(img,()=>{
   const rnd=prng(201+j);
   for(let i=0;i<10;i++){
    const x=18+rnd()*32,y=18+rnd()*24,r=6+rnd()*11;
    Queda.disc(x,y+2,r,1,'#6c3c49');Queda.disc(x,y,r,1,i%2?'#2c1d32':'#372334')
   }
  },0);return smoke[j]=img
 }
 function plume(x,y,r,t){
  if(!visible(x))return;
  if(QL>0)for(let j=0;j<5;j++){
   const v=((t+x+31*j)%155)/155,s=R((25+v*75)*r);
   ctx.globalAlpha=(1-v)*.59;
   ctx.drawImage(billow(j),R(x+(9*sin(j*2+v*6)+v*24)*r-s/2),R(y-r*(17+v*75)-s/2),s,s)
  }
  ctx.globalAlpha=1;LUZ.flame(x,y,r,false);LUZ.flame(x-13*r,y+1,r*.58,false);
  for(let i=0;i<11;i++){
   const v=((t*1.25+i*32)%111)/111;
   px(x+sin(i*51+v*4)*22+v*15,y-v*74*r,1,i%3===0?2:1,i%2?'#ffda7bbc':'#ff7518a4')
  }
 }
 function heat(x,y,t){
  if(RM||QL<2||G.cine||!visible(x))return;
  const a=R(x-21),b=R(y-66);
  const sx=R(VIEW.x-cam.x+a),sy=R(VIEW.y-cam.y+b);
  if(sx<0||sy<0||sx+42>W||sy+34>H)return;
  for(let i=0;i<8;i++)ctx.drawImage(cv,sx,sy+i*4,42,4,a+R(sin(t*.19+i*1.4)),b+i*4,42,4)
 }
 // O progresso das chamas, as peças quebradas e os pontos de impacto
 // sobrevivem à troca de andar. O relógio do aviso nunca é salvo a meio.
 function bind(name,a={}){
  const sc=G.scene;
  const id=name==='schoolLoop'?sc.room:name==='campus'?(sc.period==='fire'?sc.id:''):name;
  const d=areas[id];sc.crise=null;if(!d)return;
  const s=shibuya(),mem=s.ruins??={},m=mem[id]??={t:0,broken:[],hits:[]};
  const c=sc.crise={id,d,m,blocks:[],warn:null,ready:132,guard:0,fx:0,save:{name,arg:{room:a.room,entry:a.entry,from:a.from,east:a.east,resume:a.resume,id:a.id,at:a.at,period:a.period}}};
  P.weapon=!!(s.pipe||P.weapon);P.dirty=true;
  for(const [x,y] of d.crates||[]){
   if(m.broken.includes(x))continue;
   const im=PROP.crate,b=propObj(im,x-F(im.width/2),y-im.height,{base:y});
   b.x=x;b.hp=2;
   b.base={x:x-12,y:y-8,w:24,h:9};sc.solids.push(b.base);c.blocks.push(b)
  }
  if(id==='ala_b'&&s.tank==null){
   const it=Campus.task(sc,481,112,'Usar reserva do incêndio',async()=>{
    const side=await choose(['Oeste · liberar Ren','Leste · proteger a 2-A','Decidir depois'],'Água para uma ala. O outro registro ainda pode ser fechado à mão.');
    if(side!==0&&side!==1)return;
    it.off=true;s.tank=side;s['valve'+side]=true;
    sc.ints.find(i=>i.x===sc.valves[side].x).off=true;
    sfx.heavy();A.noise(1.2,.13,990);shake(1,10);
    toast(side?'Aspersores da 2-A · menos uma criatura':'Enfermaria · viga fria e resgate sem emboscada');
    talkOnce('waterReserve',12)
   })
  }
  if(id==='patio_interno'){
   Campus.link(sc,Campus.south,'Subir pela escada de incêndio',()=>Campus.goTo('roof',[493,145,0,-15],'fire'));
   if(!s.huntersSeen){
    s.huntersSeen=true;
    for(const [i,who] of ['lucios','jinichi'].entries()){
     const a=npcObj(sc,who,165-i*52,124,{face:'s'});
     walkTo(a,423,151,1.74+i*.08).then(()=>walkTo(a,454,122,1.52)).then(()=>a.hidden=true)
    }
    bark('jinichi','— Lúcios, ele atravessou a cobertura! Pela escada!',158)
   }
  }
  if(id==='studio'&&s.spray){sc.spray=true;sc.ints.find(i=>i.x===387).off=true;obj('Ajude Nao à esquerda, nos cavaletes')}
  if(id==='corridor'&&a.retry&&s.pipe&&Array.isArray(a.marker)){
   const [x,y]=a.marker;
   if(Number.isFinite(x)&&Number.isFinite(y)&&x>=16&&x<=964&&y>=105&&y<=242&&!blocked(x,y,sc)){
    P.x=x;P.y=y;camSnap(sc,x,y-30);
   }
  }
  if(sc.partner){
   const b=sc.bounds;
   sc.partner.x=P.x;sc.partner.y=P.y;sc.partner.face=P.face;
   for(const [dx,dy] of [[-P.fx*19,-P.fy*19],[-18,4],[18,4],[0,18],[0,-18]]){
    const x=P.x+dx,y=P.y+dy;
    if(x<b.x||x>b.x+b.w||y<b.y||y>b.y+b.h||blocked(x,y,sc))continue;
    sc.partner.x=x;sc.partner.y=y;break
   }
  }
  if(a.retry){P.hp=hpBase();P.iframe=Math.max(45,P.iframe)}
  A.loop('fire');save()
 }
 function save(){
  const c=G.scene?.crise;
  if(!c||P.dead||G.name!==c.save.name)return;
  const {name,arg}=c.save;
  if(name==='corridor')arg.marker=[R(P.x),R(P.y)];
  saveCk(name,arg)
 }
 function retry(){
  const {name,arg}=G.scene.crise.save;
  go(name,{...arg,retry:true,noCk:true})
 }
 function breakBox(sc,b,n){
  if(b.hidden)return;
  b.hp-=n;
  burst(b.x,b.y-9,9,['#fff6b1','#b97847','#603630'],2,18,2,.08);
  if(b.hp>0)return;
  b.hidden=true;
  sc.solids.splice(sc.solids.indexOf(b.base),1);
  sc.crise.m.broken.push(b.x);sfx.rubble();P.ten=Math.min(100,P.ten+4);save()
 }
 function targets(sc){
  const list=enemyTargets(sc);
  for(const b of sc.crise.blocks)if(!b.hidden)list.push({x:b.x,y:b.y-10,r:14,hit:n=>breakBox(sc,b,n)});
  return list
 }
 function near(sc){return sc.en?.some(e=>!e.dead&&dist(e.x,e.y,P.x,P.y)<118)}
 function cooled(i,c){
  const s=shibuya();
  return !!s['valve'+i]||c.id==='corridor'&&s.casos?.pond===4
 }
 function spread(c,draw){
  const t=c.m.t;
  for(const [x,y,dir,i] of c.d.fronts||[]){
   const wet=cooled(i,c);
   if(draw&&wet){spray(x,56,x+dir*20,y+25,t);continue}
   if(wet)continue;
   for(let j=0;j<=5;j++){
    const X=x+dir*7*j,Y=y+9*j,v=t-j*130;
    if(draw){
     if(!visible(X))continue;
     if(v>=0){
      if(j===0)plume(X,Y,.8,t);
      else LUZ.flame(X,Y,.43+.18*clamp(v/45,0,1),false)
     }else if(v>-78){
      glow(X,Y,16,'#ff7720',.25+.15*sin(t*.25));
      for(let n=0;n<6;n++)px(X+8*sin(n*13),Y-(n*9+t)%11,1,1,'#ffcf76')
     }
    }else if(v===0){sfx.fire();save()}
    else if(v>40&&Math.abs(P.x-X)<9&&Math.abs(P.y-Y)<7)hurt(6,X,Y-6)
   }
  }
 }
 function tick(sc){
  const c=sc.crise;if(!c||G.cut||G.cine||dlg.on||P.dead)return;
  const t=++c.m.t,s=shibuya();
  if(c.fx)c.fx--;
  if(c.id==='corridor')voices(sc);
  if(c.guard>0)c.guard--;
  if(c.id==='ala_b'||c.id==='corridor'||c.id==='patio_interno'){
   spread(c,false);
   if(sc.partner&&P.hp<=P.hpMax*.45&&!s.haruAid&&!sc.rescuing){
    s.haruAid=true;sc.partner.pose='reach';c.help=48;
    heal((s.roof==='dream'?38:24)+(G.prog.gift===2?12:0));
    bark('haru',G.prog.gift===2?'— Guardei o pêssego que você me deu. Bebe um pouco.':s.roof==='dream'?'— Duas batidas. Respira comigo, Shin.':'— Deixa que eu faço o curativo. Não solta a minha mão.',140);save()
   }
   if(c.help&&!--c.help&&sc.partner)sc.partner.pose=null
  }
  if(c.d.leak&&t%123===1&&visible(c.d.leak[2]))A.noise(.4,.026,1650);
  if(t%136===0&&c.d.lights.some(([x])=>visible(x,20)))A.noise(.27,.025,440);
  if(sc.rescuing||G.fade>.02)return;
  if(c.id!=='corridor'&&c.id!=='patio_interno')return;
  const outside=c.id==='patio_interno';
  if(!c.warn){
   if(c.m.hits.length>=(outside?2:3)||!outside&&(!P.weapon||P.x<224||P.x>864)||--c.ready>0)return;
   // O ponto é fixo desde o primeiro clarão. Dá para atrair o golpe até uma caixa ou Brasa.
   const x=R(P.x),y=R(P.y);
   if(sc.ints.some(i=>!i.off&&dist(x,y,i.x,i.y)<34)||c.m.hits.some(([a,b])=>dist(x,y,a,b)<64))return;
   const extra=(s.circuit==='voice'?42:0)+(s.side==='light'?25:0)+(s.saved.includes('st3')?30:0)
     +(s.casos?.channel==='school'?24:0)+(s.casos?.bus===4&&s.casos.shelter==='station'?12:0);
   c.warn={x,y,t:0,T:(outside?115:94)+extra,r:outside?49:37};sfx.rubble();A.tone(96,1.15,'triangle',.08,33);
   if(s.circuit==='voice')bark('jinichi',outside?'— Pátio! Saiam da marca no chão!':'— O forro vai ceder! Saia da luz!',103);
   else if(s.saved.includes('st3'))bark('st3:SOUTA','— Shin, tá vibrando de novo! Sai da luz!',90);
   else if(sc.partner)bark('haru',outside?'— Olha a brasa caindo!':'— A viga, Shin!',85);
   return
  }
  const a=c.warn,{x,y,r,T}=a;
  if(++a.t===T-38){A.noise(.48,.1,720);sfx.warn()}
  if(a.t<T)return;
  c.warn=null;c.ready=430;c.m.hits.push([x,y]);
  shake(4,14,0,1);sfx.explode();chunks(x,y,11);POST.hit(x,y,1);
  burst(x,y,34,['#ff732a','#ffd668','#fffbd1','#4e3243'],3,37,2,.08);
  if(Math.hypot(x-P.x,(P.y-y)*1.65)<r)hurt(14,x,y-5);
  for(const e of sc.en||[])if(!e.dead&&Math.hypot(x-e.x,(e.y-y)*1.65)<r+e.r)dmgEnemy(sc,e,4,true);
  for(const b of c.blocks)if(dist(x,y,b.x,b.y)<r+10)breakBox(sc,b,5);
  save()
 }
 function fallout(sc){
  const c=sc.crise,a=c.warn;if(!a)return;
  const {x,y,r,t,T}=a,u=t/T,outside=c.id==='patio_interno';
  const X=outside?460:x+22;
  line(X,71,x,y,4,'#ff7226',.21+u*.21);
  line(X,71,x,y,1,'#ffda71',.36+u*.4);
  const v=clamp(1-(T-t)/29,0,1);
  for(let j=0;j<17;j++)px(x+sin(j*23)*r*.55,y-(T-t+j*5)%91,1,2,'#ffdb8e');
  glow(x,y,r,'#ff5113',.34+u*.53);
  Queda.disc(x,y,r*u,.6,'#38132c80');
  ring(x,y,r,.6,'#ff8748',.76,0,6.29,2);ring(x,y,r,.6,'#fff4a5',1,-1.57,-1.57+u*6.28,2);
  if(v>0){
   const X1=x+(X-x)*(1-v*v),Y1=y-(outside?124:104)*(1-v*v);
   if(outside){LUZ.flame(X1,Y1,1.18);glow(X1,Y1,23,'#fff990',.88)}
   else{ctx.save();ctx.translate(R(X1),R(Y1));ctx.rotate(v*3);px(-24,-6,48,9,'#311a2c');px(-23,-5,46,3,'#b77452');ctx.restore()}
  }
 }
 function courtyard(sc){
  const t=G.t,a=sc.crise.warn,breath=.5+.5*sin(t*.052);
  if(visible(465,120)){
   // As ferragens expostas e a luz na rachadura marcam a origem do disparo.
   const img=Queda.school(true);
   ctx.drawImage(img,167,8,187,52,371,-16,187,52);
   for(const side of [-1,1]){
    line(462+side*22,8,460+side*53,36,3,'#241321');
    line(461+side*22,7,459+side*53,35,1,'#efa165')
   }
   const k=a?clamp(a.t/a.T,0,1):0;
   glow(463,17,67,'#ff6923',.18+.22*breath+.59*k);
   for(let i=-2;i<=2;i++)LUZ.flame(465+i*16,27,.39+.17*sin(i*7)+k*.41,false);
   if(a){
    const u=Math.min(1,3*k);
    line(460,24,460,70,4,'#ffb144',.24*u);glow(460,61,41,'#ff7724',.48*u);
    Queda.disc(460,66,3+5*k,1,'#fff5af')
   }
  }
  if(visible(272)){
   // Na cuba rachada, só resta o retorno lateral sob pressão.
   ctx.save();ctx.translate(0,18);
   px(271,148,6,12,'#452f32');px(274,149,2,11,'#b09272');
   px(272,151,9,4,'#63464a');px(273,151,8,1,'#fff0c6');
   for(let i=0;i<7;i++){
    const u=(i*15+t)%100/100;
    px(275+u*7,157+u*12,2,2,'#8dbbc5')
   }
   ctx.restore()
  }
 }
 function doorSigns(sc){
  const labels=['REN','ARTES','PAINEL','2-A'];
  for(let i=0;i<4;i++){
   const d=sc.doors[i],x=d.x+21;if(!visible(x))continue;
   const near=Math.abs(P.x-x)<119;
   const label=d.saved?(i===3?'HARU':C1People[d.who]).toUpperCase():labels[i];
   const ink=d.saved?'#92efc8':'#ffd69c';
   px(x-20,38,40,12,'#201725');px(x-19,39,38,9,d.saved?'#274047':'#5a302e');
   px(x-19,48,38,1,d.saved?'#538477':'#bf7752');text(label,x,41,ink,1,'c');
   if(!d.open&&near){
    const v=G.t%88/88;
    for(const side of [-1,1])for(let j=0;j<2;j++){
     const r=side*(24+j*4+v*5);
     line(x+r,64,x+r+side*2,69,1,ink,.8*(1-v));line(x+r+side*2,69,x+r,74,1,ink,.8*(1-v))
    }
    if(i>0&&i<3)text(C1People[d.who],x,23,'#ffe9c8',1,'c')
   }
  }
  if(!sc.pipe.got){
   const x=sc.pipe.x,y=sc.pipe.y,v=sin(G.t*.11)*.5+.5;
   glow(x,y,32,'#96e9ff',.2+v*.15);line(x-2,y-5,x+5,y-7,1,'#ffeaad',v);
   px(x+5,y-8,1,4,'#d5ffff');px(x+4,y-7,3,1,'#d5ffff')
  }
 }
 function voices(sc){
  if(G.cut||sc.rescuing||sc.crise.warn)return;
  for(const d of sc.doors){
   if(d.yell||d.open||Math.abs(P.x-d.x-21)>=85)continue;
   d.yell=1;
   bark(d.who,({st1:'— Aqui, Shin! Tô preso debaixo da viga!',st2:'— O registro fica na parede! Me tira daqui!',st3:'— O painel queimou! Dá pra abrir daí?',haru:'— Shin! A maçaneta derreteu!'})[d.who],125);
   return
  }
 }
 function classFloor(t){
  ctx.drawImage(ruins({id:'sala_2b',d:areas.sala_2b},420,300),0,0);
  spray(...areas.sala_2b.leak,t,false);
  for(const [x,y,r] of areas.sala_2b.lights){heat(x,y,t);plume(x,y,r,t)}
 }
 function draw(sc){
  const c=sc.crise;if(!c)return;
  const t=c.m.t,s=shibuya(),d=c.d;
  ctx.drawImage(ruins(c,sc.mapW,sc.mapH),0,0);Retirada.lights(c.id,t);
  if(c.id==='ala_b'){
   px(466,51,30,43,'#231827');px(468,53,26,38,'#97423b');px(470,56,22,14,'#352434');
   for(let j=0;j<2;j++){
    px(472+j*11,58,7,10,s.tank===j?'#6adada':'#72404c');
    line(475+j*11,85,475+j*11,s.tank===j?80:74,3,'#da9260')
   }
   if(s.tank==null)text('ÁGUA',481,40,'#ffebb1',1,'c')
  }
  if(c.id==='patio_interno'){
   courtyard(sc);
   for(let j=0;j<6;j++){
    px(247,303+4*j,66,4,'#302236');px(247,303+4*j,66,1,'#b08378');
    for(const x of [246,313])px(x,300+j*5,2,6,'#c48b67')
   }
   drawAccess.sill(280,330);
   if(P.y>228&&Math.abs(P.x-280)<104)text('TERRAÇO',280,308,'#ffe9b8',1,'c')
  }
  if(d.leak)spray(...d.leak,t,c.id==='corridor'&&s.valve0);
  if(c.id==='studio'&&sc.spray)for(const f of sc.fires)water(f.x,f.y,63,t,false);
  for(const [x,y,r] of d.lights){
   if(visible(x)){heat(x,y,t);plume(x,y,r,t)}
  }
  for(const [x,y] of c.m.hits)if(visible(x)){
   scar(x,y,38,x+y);
   for(let i=0;i<3;i++)ctx.drawImage(PROP.chunk[i],x-18+i*10,y-8);
   LUZ.flame(x+9,y,.39,false)
  }
  for(const [x,y] of d.crates||[])if(c.m.broken.includes(x)){
   for(let j=0;j<9;j++)px(x+sin(j*37)*17,y+sin(j*8)*6,5,2,j%2?'#93604b':'#382132')
  }
  spread(c,true);if(c.warn)TELE.mark(fallout,sc)
 }
 function light(sc,L){
  const c=sc.crise;if(!c)return L;
  for(const [x,y,r] of c.d.lights)if(visible(x,100))L.push({x,y:y-10,r:85*r,a:.85,c:'#ff7a29',ca:.28+.06*sin(c.m.t*.19+x)});
  for(const [x,y,dir,i] of c.d.fronts||[])if(visible(x,120)){
   const wet=cooled(i,c);
   L.push({x:x+dir*10,y:y+15,r:85,a:.77,c:wet?'#69c9ec':'#ff8d29',ca:wet?.19:.33})
  }
  if(c.warn)L.push({x:c.warn.x,y:c.warn.y,r:106,a:.8,c:'#ff8231',ca:.21+.31*c.warn.t/c.warn.T});
  if(c.d.leak)L.push({x:c.d.leak[2],y:c.d.leak[3]-12,r:79,a:.64,c:'#72cdee',ca:.16});
  return L
 }
 return {classFloor,doorSigns,breakBox,bind,save,retry,draw,tick,targets,light,near}
})();
