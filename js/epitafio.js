// A fronteira. Atores locais para que os ferimentos, a arma e as poses não vazem para o save.
SCN.a3epitafio={
 ownBlack:true,
 enter(a){
  const h=mk(P.id==='hakkai_belt'?'hakkai_belt':'hakkai',370,359,{face:'s'}),
   j=mk('jinichi',175,324,{face:'s',aura:'red'}),
   s=mk('sora',390,297,{face:'s'}),
   m=mk('malik_b',487,326,{face:'s',flip:true,burnt:1});
  const sc=this;
  sc.cast={h,j,s,m};sc.fx={cold:0,shade:0,glass:0,night:0,rift:0,scar:0,age:0};
  sc.actors=[h,j,s,m];sc.mapW=900;sc.mapH=620;sc.city=false;sc.combat=false;sc.shot='fronteira';
  sc.t=0;sc.focus={x:450,y:310};sc.ints=[];sc.props=[];
  G.cut=true;G.hud=false;G.fade=1;obj('');hint('');WP=null;
  aeState();camSnap(sc,450,310);MUS.unhush();MUS.state('malik',.4);
  sc.play()
 },
 update(){this.t++;this.fx.age++;const l=this.lu;
  if(this.city){
   camSnap(this,l.x-12,l.y-26);
   if(l.moving&&this.t%19===0){A.noise(.14,.15,740);A.tone(92,.15,'sine',.12,-54)}
   if(this.t%43===0)A.noise(.56,.07,420);
   if(this.t%29===0)A.noise(.046,.045,1800+this.t%1100)
  }
  else camSnap(this,this.focus.x+(VIEW.w<300?this.fx.offset||0:0),this.focus.y)},
 async play(){
  const sc=this,{h,j,s,m}=sc.cast,f=sc.fx;
  const shot=name=>{sc.shot=name;f.age=0};
  const ramp=(n,fn)=>{let i=0;return wait(n,()=>fn(++i/n))};
  const glide=(a,x,y,n,high=0,trail=false)=>{
   const x0=a.x,y0=a.y,z=a.z;
   return ramp(n,u=>{
    if(trail&&!RM&&sc.t%3===0)ghost(a);
    a.x=lerp(x0,x,u);a.y=lerp(y0,y,u);a.z=z*(1-u)+high*4*u*(1-u);a.anim+=2
   })
  };
  const close=(a,b=a,n=14)=>zoomTo(Math.min(2,VIEW.w/(Math.abs(a.x-b.x)+100),VIEW.h/(Math.abs(a.y-b.y)+88)),(a.x+b.x)/2,(a.y+b.y)/2-17,n,.48);
  const insert=async(key,n)=>{
   f.plate=key;f.start=sc.t;
   await ramp(9,u=>f.opacity=u);await wait(n);
   if(key!=='missao'){await ramp(13,u=>f.opacity=1-u);f.plate=null}
  };
  function impact(dx,c){
   G.hitstop=Math.max(G.hitstop,5);shake(5,14,dx,.23);flash(c,.23);
   A.noise(.065,.33,3900);A.tone(168,.27,'sine',.42,-129,.012);
   A.noise(.36,.19,480,.05);A.tone(69,.42,'sine',.18,-36,.085)
  }
  function hit(a,c='#ffcb72'){
   impact(a===m?1:-1,c);
   burst(a.x,a.y-18-a.z,16,[c,'#fff3d5','#512336'],2.2,15,1)
  }
  const down=async(a,x,y,n,z)=>{
   const X=a.x,Y=a.y,Z=a.z,dir=Math.sign(x-X)||1;
   a.pose='hurt';a.lie=true;a.lieR=.01;
   if(z)A.noise(n/60,.19,1460);
   await ramp(n,u=>{
    const k=u*(1.4-.4*u);
    if(z&&!RM&&sc.t%3===0)ghost(a);
    a.x=lerp(X,x,k);a.y=lerp(Y,y,k);a.z=Z*(1-u)+4*z*u*(1-u);
    a.lieR=dir*(1.48*u+(z>20?Math.PI*2*u:0))
   });
   a.lieR=dir*1.48;sfx.thud(1);shake(z?3:1.4,10,0,1);
   burst(x,y,16,['#be725b','#fde3aa'],1.8,18,1);
   if(z)await glide(a,x+dir*9,y,9,Math.min(6,z*.32))
  };
  await fadeTo(0,20);await ramp(38,u=>f.cold=u);
  await narr('A areia ainda queimava. Mesmo assim, Hakkai viu a própria respiração.');
  sfx.static();j.pose='dash';await glide(j,424,326,22,4,true);j.pose='crouch';j.shiver=true;
  await say('sora','— Jinichi! Como você nos alcançou?!','shock');
  await say('jinichi','— Segui o vidro na areia. Ele nem tentou esconder o caminho.','angry');
  await close(j,m);
  await say('malik','— Não pensem que essas queimaduras vão lhes dar alguma vantagem!','grin');
  await say('malik','— Estein morreu achando que faria diferença. Nem conseguiu arrancar o braço que me restava! Hahaha!','grin');
  shot('palmas');j.shiver=false;j.pose='dash';f.spark=1;sfx.dash();
  await glide(j,467,327,8,2,true);j.pose='fist';
  await say('malik','— Eletricidade? E do que esse Traço é capaz?','grin');
  j.pose='atk2';await say('jinichi','— Traço da Alma: Toque de Thor!','angry');
  shot('thor');m.pose='hurt';sfx.static();impact(1,'#c2eaff');A.noise(.72,.31,630,.15);flash('#d2eeff',.75);shake(4,20);
  f.spark=2;f.glass=1;f.shade=.7;await wait(31);
  shot('recuo');f.smoke=1;f.spark=0;j.pose='dash';j.flip=false;
  await Promise.all([ramp(16,u=>f.offset=-22*u),zoomReset(16),glide(j,409,338,21,29),ramp(24,u=>f.shade=.7*(1-u))]);
  j.pose='slump';m.pose=null;
  await say('malik','— Então você também dá nomes de deuses às suas técnicas?','cold');
  shot('fumaca');m.moving=true;await Promise.all([glide(m,460,332,32),ramp(32,u=>f.smoke=1-u)]);m.moving=false;f.eyes=true;
  await say('malik','— O que lhes faz pensar...','cold');
  m.hidden=true;sfx.dash();await wait(8);m.x=427;m.y=337;m.hidden=false;m.pose='fist';j.pose='hurt';j.aura=0;
  shot('aperto');hit(j);await Promise.all([close(j,m),ramp(14,u=>j.z=14*u)]);
  await say('malik','— ...QUE SÃO DIGNOS DE USAR NOMES DE DEUSES EM VÃO?!','angry');
  h.v='v';f.violet=true;h.pose='guard';sfx.violet(1);
  await say('hakkai','— SOLTA ELE!','angry');
  shot('soco');h.pose='dash';await glide(h,411,344,8,6,true);h.pose='atk2';hit(m,'#a374ff');
  m.pose='hurt';m.flip=false;burst(m.x,m.y-25,8,['#781e3b','#a63847'],1.5,11,1);await wait(6);
  await Promise.all([glide(m,477,336,16,13,true),glide(j,388,316,16,6),zoomReset(13)]);
  j.pose='crouch';h.pose='fist';await close(h,m);
  await say('malik','— É a segunda vez que você me acerta assim... Shin Hakkai...','cold');
  m.flip=true;await say('malik','— MALDITO SHIN HAKKAI!','angry');
  m.pose='atk3';sfx.swing();await glide(m,428,343,5,0,true);hit(h);f.violet=false;
  await Promise.all([down(h,222,354,26,38),zoomReset(10),ramp(25,u=>sc.focus.x=450-174*u)]);h.hidden=true;
  shot('nevoa');s.pose='dash';sfx.dash();await Promise.all([glide(s,439,339,19,38),ramp(17,u=>sc.focus.x=276+174*u)]);m.pose='hurt';s.flip=true;s.pose='fist';s.z=8;
  await close(s,m);await say('sora','— Não parem! Traço da Alma: Névoa Fria!','angry');
  sfx.glass();await ramp(40,u=>f.ice=u);
  await say('sora','— Jinichi, não se preocupe comigo! Eu aguento!','angry');
  j.aura='red';j.pose='raise';f.spark=1;await close(j,m);
  await ramp(30,u=>f.shade=.48*u);sfx.static();
  await say('jinichi','— Toque de Thor: Força Total! Morre logo, seu desgraçado!','angry');
  shot('forca');j.pose='atk2';await glide(j,408,344,8,0,true);f.spark=3;hit(m,'#92cdff');await wait(26);
  await zoomReset(16);h.hidden=h.lie=false;h.pose='dash';h.y=368;f.violet=true;
  await glide(h,368,361,26,3,true);h.pose='guard';
  await narr('Tudo ou nada. As palavras de Estein voltaram no ritmo dos passos de Hakkai.');
  await say('hakkai','Eu não sei se vai funcionar. Mas não vou deixar mais ninguém morrer!','angry');
  await close(h,j);shot('lamina');f.spark=1;h.pose='fist';sfx.violet(1);
  A.tone(182,.63,'triangle',.13,692);await ramp(36,u=>f.sword=u);
  A.noise(.21,.15,5500);for(const v of [1360,2037,3170])A.tone(v,1.2,'sine',.057,-41);
  await insert('lamina',74);
  await say('hakkai','— Traço da Alma: Lâmina do Julgamento!','angry');
  await zoomReset(14);MUS.hush(800,false);f.spark=0;f.shade=.76;m.pose=null;shot('sorriso');
  await narr('A lâmina parou de tremer. Do outro lado do fio negro, Malik sorriu.');
  await close(m);await say('malik','— Traço da Alma: Epitáfio do Firmamento...','grin');
  shot('casulo');sfx.clang();f.ice=0;s.z=0;
  await Promise.all([ramp(26,u=>f.shell=u),glide(s,469,300,19,10),glide(j,391,314,18,9)]);
  await zoomReset(12);sfx.glass();s.pose='hurt';j.pose='slump';j.aura=0;h.pose='dash';
  shot('correntes');for(let i=0;i<6;i++){A.noise(.09,.11,4800,i*.041);A.tone(900+i*119,.18,'triangle',.085,-330,i*.041)}await Promise.all([ramp(10,u=>f.lances=u),glide(h,350,358,15,25)]);
  await say('hakkai','— SORA!!','shock');
  sfx.swing();flash('#ffbea0',.4);await fadeTo(1,4);sfx.thud(1);await wait(22);
  f.shell=f.lances=f.sword=0;f.shade=.16;f.cold=0;f.night=.45;
  s.lie=true;s.lieR=1.53;s.y=301;f.fallen=true;h.pose='slump';
  await fadeTo(0,20);shot('silencio');await close(s,m);
  await narr('O elo dourado atravessou o pescoço de Sora. A névoa se desfez. Ela não se levantou.');
  await say('malik','— Ora, ora... Não aguentou a pressão?','grin');
  await zoomReset(12);await say('hakkai','— FILHO DA PUTA!','angry');
  h.pose='dash';await glide(h,402,345,10,1,true);m.pose='fist';f.pierce=true;hit(h);
  h.pose='hurt';await ramp(13,u=>h.z=u*22);await wait(12);f.pierce=f.violet=false;
  await down(h,369,365,18,7);f.wound=true;h.v='';m.pose=null;
  j.pose='slump';await glide(j,409,332,40);await close(j,m);
  await say('jinichi','— Ainda não... acabou...','hurt');
  await say('malik','— Ainda pode falar? Medíocre.','cold');
  m.pose='atk3';sfx.swing();await wait(5);hit(j);await down(j,343,310,18,17);m.pose=null;
  await zoomReset(20);shot('poente');m.flip=false;m.moving=true;
  await Promise.all([glide(m,496,362,55),ramp(55,u=>{f.night=.45+.45*u;f.offset=-22*(1-u)})]);
  f.offset=0;m.moving=false;await say('malik','— Acho que você falhou de novo, não é, irmão...','cold');
  sfx.heart();await wait(35);m.flip=true;f.eyes=false;
  await say('malik','— Hã?... Não é mais você, não é?','shock');
  shot('reliquia');f.dark=1;h.lie=false;h.pose='slump';f.wound=false;
  await Promise.all([close(h),ramp(14,u=>f.offset=-37*u)]);await wait(22);h.pose='idle';h.face='d';sfx.heart();
  await ramp(32,u=>f.shade=.16+.27*u);A.tone(86,1.6,'sine',.33,-56);
  await insert('reliquia',88);f.shade=.16;
  await narr('Hakkai estava de pé. Já não ofegava. Já não sangrava. A escuridão ao redor dele engolia a luz.');
  await say('malik','Que Tensão avassaladora...','shock');
  await Promise.all([zoomReset(12),ramp(12,u=>f.offset=-37*(1-u))]);h.face='s';sfx.fizzle();h.x=478;h.y=363;await wait(6);
  m.pose='dash';await glide(m,527,363,13,17);m.pose='guard';
  await say('malik','— O quê?!','shock');
  shot('ravina');await ramp(16,u=>sc.focus.x=450+65*u);h.pose='raise';await wait(32);sfx.rubble();impact(1,'#bf97ff');A.noise(1.3,.33,320,.14);shake(6,32,1,.35);
  await ramp(26,u=>f.scar=u);await wait(35);h.pose='idle';m.pose=null;
  await say('malik','— A Relíquia se manifestou? O custo disso vai ser alto, garoto...','cold');
  await say('malik','— Você despertou meu interesse, Shin Hakkai!','grin');
  shot('fenda');m.flip=false;m.pose='atk1';sfx.glass();await ramp(20,u=>f.rift=u);
  await say('malik','— Nos veremos novamente.','cold');
  await glide(m,555,363,17);m.hidden=true;f.rift=0;sfx.fizzle();f.dark=0;await wait(9);
  await Promise.all([down(h,479,367,13,0),ramp(13,u=>sc.focus.x=515-65*u)]);f.veins=true;shot('queda');await close(h);
  await narr('Veias roxas e negras pulsavam sob a pele de Hakkai. A Relíquia cobrara o preço.');
  await zoomReset(18);await narr('Sora estava morta. Jinichi mal respirava. No último raio de sol, a missão em Askaddin terminou em massacre.');
  await fadeTo(1,42);
  sc.city=true;sc.focus={x:270,y:273};sc.mapW=C2ENV.a_magnolia.width;sc.mapH=C2ENV.a_magnolia.height;
  sc.lu=mk('lucios',394,300,{face:'s',flip:true,moving:true});sc.actors=[sc.lu];
  shot('magnolia');MUS.unhush();MUS.state('tension',1);sfx.fire();await fadeTo(0,42);
  await narr('Naquela noite, em Magnólia...');
  await glide(sc.lu,204,370,112);sfx.rubble();shake(2,12);sc.lu.moving=false;
  await narr('As avenidas ardiam. Entre um desabamento e outro, ouviam-se passos a caminho do portão.');
  sc.lu.moving=true;await glide(sc.lu,91,415,72);await close(sc.lu,sc.lu,22);sc.lu.moving=false;
  shot('missao');A.tone(112,1.8,'sine',.22,-77);await insert('missao',68);await narr('Numa das mãos, a figura trazia a cabeça de quem, horas antes, governava Magnólia.');
  await narr('Lúcios havia cumprido sua missão.');
  await fadeTo(1,46);await zoomReset(2);
  const ae=aeState();ae.dune=ae.epitafio=1;delete ae.duneWin;
  saveCk('a3epitafio',{});aeEnd2()
 },
 draw(){EPITAFIO.draw(this)}
};

const EPITAFIO=(()=>{
 const {sin,cos,round}=Math;
 const art={};
 for(const key of ['poente','lamina','incendio']){
  const img=new Image();img.onload=()=>{art[key]=img};img.onerror=()=>{};img.src='cinema/'+key+'.webp'
 }
 function plate(sc){
  const f=sc.fx,k=f.plate;
  if(!k||!f.opacity)return;
  const img=art[k==='lamina'?k:'poente'];if(!img)return;
  const w=VIEW.w,h=round(w*9/16),y=round((VIEW.h-h)/2),fire=k==='missao',dark=k==='reliquia';
  const t=RM?0:sc.t-f.start,p=Math.min(1,t/120),z=round(12*p*(2-p));
  ctx.save();ctx.globalAlpha=f.opacity;box(0,0,w,VIEW.h,'#080611');
  ctx.drawImage(img,z,(fire?540:0)+round(z*.5625),960-2*z,540-round(z*1.125),0,y,w,h);
  for(let i=0;i<28;i++){
   const x=((i*73+t*.25)%w),v=(i*41+t*(.32+i%5*.11))%h;
   box(x,y+h-v,1,i%3?1:2,dark?'#a181df88':fire?'#ffc082':'#f1ccff')
  }
  ctx.restore()
 }
 function katana(x,y,u,t){
  ctx.save();ctx.translate(round(x),round(y));ctx.rotate(-.58-.32*u);
  // Da mão à ponta são 26 px, como no alcance visual do golpe em combate.
  const guard=4,edge=22,len=round(edge*u);
  box(-5,-1,8,3,'#100c21');for(let i=-4;i<3;i+=2)box(i,0,1,1,'#83589e');
  box(-6,-1,1,3,'#e6b468');box(2,-3,2,7,'#4a2535');box(3,-3,1,7,'#ffcf7e');
  for(let i=0;i<len;i++){
   const b=-round(2*(i/edge)**2),h=Math.min(3,edge-i);
   box(guard+i,b-1,1,h,'#090616');box(guard+i,b-1,1,1,'#8954b3');
   box(guard+i,b+h-1,1,1,'#cf8eff');box(guard+i,b+h,1,1,'#752aec')
  }
  const a=u<1?len:Math.floor((t%92)*edge/46);
  if(a<=len){const b=1-round(2*(a/edge)**2);glow(guard+a,b,6,'#a760ff',.86);box(guard+a,b-2,1,5,'#ffeaff')}
  ctx.restore()
 }
 function box(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(round(x),round(y),w,h)}
 function shade(c,a){ctx.save();ctx.globalAlpha=a;box(cam.x,cam.y,VIEW.w,VIEW.h,c);ctx.restore()}
 function pixelLine(x,y,X,Y,c,w=1){
  const n=Math.max(1,Math.ceil(Math.hypot(X-x,Y-y)));
  ctx.fillStyle=c;
  for(let i=0;i<=n;i++)ctx.fillRect(round(lerp(x,X,i/n)),round(lerp(y,Y,i/n)),w,w)
 }
 function bolt(x,y,X,Y,t,k){
  let u=x,v=y;
  for(let i=1;i<=12;i++){
   const a=i/12,d=sin(a*Math.PI)*k,b=lerp(x,X,a)+d*sin(i*24+t),h=lerp(y,Y,a)+d*cos(i*17+t);
   pixelLine(u,v,b,h,'#7565e2',3);pixelLine(u+1,v+1,b+1,h+1,'#dfffff');u=b;v=h
  }
 }
 function chain(x,y,X,Y,t,bend){
  const n=Math.max(2,round(Math.hypot(X-x,Y-y)/5)),a=Math.atan2(Y-y,X-x);
  for(let i=0;i<n;i++){
   const u=i/n,d=sin(Math.PI*u)*bend*sin(t*.12+u*5);
   ctx.save();ctx.translate(round(lerp(x,X,u)-d*sin(a)),round(lerp(y,Y,u)+d*cos(a)));ctx.rotate(a);
   const h=i%2?1:2;box(-1,-h-1,8,h*2+3,'#55243a');box(0,-h,6,h*2+1,'#df8425');
   box(0,-h,5,1,'#fff2a6');if(h===2)box(1,-1,4,3,'#592d39');ctx.restore()
  }
 }
 function city(sc,t){
  const l=sc.lu;
  SCENERY.draw(C2ENV.a_magnolia,'a_magnolia');shade('#1d1026',.71);
  const sheet=art.incendio;
  function fire(x,y,size){
   if(Math.abs(x-cam.x-VIEW.w/2)>VIEW.w/2+size)return;
   const i=Math.floor((t+x)/(5+x%3))%9;
   glow(x,y-size*.3,size*1.32,'#fa4815',.49+.08*sin(t*.14+x));
   if(sheet)ctx.drawImage(sheet,i%3*96,Math.floor(i/3)*96,96,96,x-size/2,y-round(size*.86),size,size);
   else aeFire(x,y,t);
   for(let j=-7;j<=7;j++){
    const b=x+j*size*.049,h=2+round(3+3*sin(x+13*j)),v=y+sin(j*7)*2;
    box(b-4,v-h,8,h+2,'#2b1520');box(b-4,v-h,6,1,j%3?'#ae3d21':'#ff9e43');
    if(j%2)box(b,v+4,4,1,'#ad4429')
   }
  }
  for(const a of [[119,226,92],[187,212,62],[215,229,108],[320,210,104],[369,246,68],[480,235,122],[36,324,80],[174,353,44],[437,353,84]])fire(...a);
  for(let i=0;i<74;i++){
   const x=44+(i*79)%470,y=215+(i*37)%211;
   if(Math.abs(y-311)>25||i%7===0){
    box(x,y,5+i%10,4,'#23162c');box(x,y-1,4+i%7,1,'#a25746')
   }
  }
  sortDraw(sc.actors);
  // A contraluz mantém em segredo a identidade da vítima.
  const x=l.x-10,y=l.y-9+sin(t*.16)*(l.moving?2:.4);
  pixelLine(l.x-6,l.y-17,x,y-3,'#26152b',2);
  for(let i=-5;i<=5;i++){
   const w=round(Math.sqrt(30-i*i));box(x-w,y+i,2*w+1,1,'#130e1c')
  }
  for(let i=-1;i<=1;i++)box(x+3*i,y-8+Math.abs(i),2,4,'#dd8b38');
  box(x-4,y-5,9,1,'#ffc26a');box(x-5,y,1,4,'#873338');
  for(const a of [[36,489,128],[156,484,76],[226,499,136],[346,433,86],[491,471,114]])fire(...a);
  for(let i=0;i<60;i++)box(30+((i*71+t*.48)%510),420-(i*37+t*.68)%300,1,2,i%3?'#ff955d':'#f9dbb8');
  drawPts()
 }
 function draw(sc){
  const {h,j,s,m}=sc.cast,f=sc.fx,t=RM?Math.floor(sc.t/3):sc.t;
  ctx.save();worldBegin();
  if(sc.city){city(sc,t);ctx.restore();return}
  ctx.drawImage(C2ENV.a_dune,0,0);
  shade('#1d3b70',.39*f.cold);shade('#912838',.46*f.night);shade('#120f31',f.night*.46+f.shade);
  if(f.glass){
   for(let i=0;i<100;i++){
    const a=i*2.4,r=Math.sqrt(i)*2.8;
    box(479+cos(a)*r,326+sin(a)*r*.38,5,2,i%5?'#282032':'#9775a3')
   }
  }
  if(f.scar){
   for(let i=0;i<220*f.scar;i++){
    const x=538+i,y=349-i*.36+sin(i*.19)*3+sin(i*.65)*2,w=1+Math.floor(i*.07);
    box(x,y-w-2,1,2*w+5,'#a46c7d');box(x,y-w,1,2*w+1,'#0e0a18');
    if((i*23)%61<3){const side=i%2?1:-1;pixelLine(x,y+side*w,x+8+i%19,y+side*(2*w+3+i%8),'#230f24',2)}
   }
  }
  for(const a of [f.fallen&&s,f.wound&&h])if(a){
   for(let i=0;i<35;i++)box(a.x+sin(i)*i*.45,a.y-3+cos(i*7)*i*.14,5,2,'#651a2d')
  }
  if(f.violet&&!h.hidden)glow(h.x,h.y-19-h.z,36,'#9f55ff',.68+.09*sin(t*.19));
  if(f.dark){
   const x=h.x,y=h.y-19;
   const g=ctx.createRadialGradient(x,y,7,x,y,78+5*sin(t*.09));
   g.addColorStop(0,'#040208');g.addColorStop(.45,'#080311cd');g.addColorStop(1,'#04020b00');
   ctx.fillStyle=g;ctx.fillRect(x-86,y-86,172,172);
   for(let i=0;i<25;i++){
    const r=12+(i*17-t%44+44)%44;box(x+cos(i*7)*r,y+sin(i*7)*r*.7,2,3,'#090510')
   }
  }
  if(f.rift)aeRift(555,363,t,f.rift);
  sortDraw(sc.actors);
  if(f.dark){
   const img=frameOf(h);ctx.globalAlpha=.6;ctx.drawImage(silhouette(img,'#06040e'),round(h.x-img.width/2),h.y-FY);ctx.globalAlpha=1;
   box(h.x+(h.face==='s'?3:-4),h.y-25,h.face==='s'?4:9,2,'#040208')
  }
  if(f.veins)for(let i=0;i<6;i++){
   const x=h.x-11+i*4;pixelLine(x,h.y-10,x+3,h.y-6+(i%3),sin(t*.1)>.1?'#632774':'#210c32')
  }
  if(f.eyes&&!m.hidden)box(m.x+(m.flip?-5:3),m.y-25,3,1,'#ff2342');
  if(sc.shot==='aperto'){
   pixelLine(m.x-4,m.y-18,j.x+5,j.y-j.z-22,'#24172b',5);
   pixelLine(m.x-3,m.y-19,j.x+5,j.y-j.z-22,'#986051',2);
   box(j.x+4,j.y-j.z-22,5,4,'#d59463')
  }
  if(f.ice){
   pixelLine(m.x+6,m.y-26,m.x-5,m.y-23,'#b3cdec',3);
   for(let i=0;i<48*f.ice;i++){
    const u=(i*13+t)%53;box(m.x+sin(i*3+u*.02)*(9+u*.25),m.y-u,2,2,i%2?'#bafaff':'#72adf7')
   }
   glow(m.x,m.y-15,34,'#89f6ff',.42)
  }
  if(sc.shot==='palmas'||sc.shot==='thor'||sc.shot==='forca'||sc.shot==='lamina'){
   for(const side of [-1,1]){
    pixelLine(j.x+5,j.y-16,m.x-5,m.y-18+side*3,'#3d2833',4);
    pixelLine(j.x+5,j.y-17,m.x-5,m.y-18+side*3,'#dc9163',2);
    box(m.x-6,m.y-20+side*3,4,4,'#fff3cb')
   }
  }
  if(f.spark){
   const x=j.x+10,y=j.y-18,q=Math.floor(t/4);
   glow(x,y,f.spark===1?18:46,'#b8edff',.86);
   for(let i=0;i<4;i++){
    const a=i*1.57+q*.32,r=f.spark===1?10:36;
    bolt(x,y,x+cos(a)*r,y+sin(a)*r,q+i,5)
   }
   if(f.spark===3&&f.age<34)bolt(m.x-14,m.y-230,m.x,m.y-16,q,17)
  }
  if(f.smoke){
   ctx.globalAlpha=f.smoke*.77;
   for(let i=0;i<56;i++){
    const u=(t+i*23)%65;box(471+sin(i*13)*21+u*.22,327-u,10,10,i%3?'#433447':'#6c535d')
   }
   ctx.globalAlpha=1
  }
  if(f.sword)katana(h.x+7,h.y-14-h.z,f.sword,t);
  if(f.shell){
   const x=m.x,y=m.y-18;
   for(let i=0;i<6;i++){
    const a=i*.52+t*.018;
    chain(x-cos(a)*22*f.shell,y-sin(a)*26*f.shell,x+cos(a)*22*f.shell,y+sin(a)*26*f.shell,t+i,17)
   }
   if(f.lances){
    for(let i=0;i<12;i++){
     const a=i*.524,r=f.lances*(75+i%3*19);
     chain(x,y,x+r*cos(a),y+r*sin(a)*.7,t+i,6)
    }
    chain(x,y,s.x,s.y-24,t,0)
   }
  }
  if(f.pierce){chain(m.x,m.y-18,h.x-11,h.y-h.z-13,t,2);box(h.x-8,h.y-h.z-10,3,5,'#881138')}
  drawPts();ctx.restore()
 }
 return {draw,plate}
})();
