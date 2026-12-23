// Retratos de 64 px. As chaves de animação dependem só do relógio e do texto.
const FACES=(()=>{
 const cache=new Map(),black=PK('#1a1024'),light=PK('#fff9ec'),brass=PK('#ffc768'),ruby=PK('#9e374a');
 function hero(){return SPEC[P.id]?P.id:'hakkai'}
 function mood(){
  if(P.hurtT>0||P.lie||P.dot)return 'pain';
  if(P.necro)return 'cry';
  if(P.atkT>4||P.chg>12)return 'angry';
  if(P.hp<P.hpMax*.28)return 'worry';
  return P.guard||P.eyesV||P.passiva?'cold':'n'
 }
 function at(id,voice=false){
  if(RM)return 0;
  const t=G.t,phase=(t+id.length*39+id.charCodeAt(0)*7)%203;
  const talk=voice&&dlg.on&&(dlg.who===id||id.startsWith(dlg.who+'_'))&&dlg.i>0&&dlg.i<dlg.full.length&&!/[.!?,…]/.test(dlg.full[Math.ceil(dlg.i)-1]||'');
  return (phase<7?4:phase>136&&phase<178?8:0)+(talk?[1,2,1,0,2,1,0][Math.floor((t-dlg.shotAt)/4)%7]:0)
 }
 function art(id,ex,v,f){
  const pb=new PB(64,64),mask=()=>new MK(64,64);
  const box=(x,y,w,h,c)=>fill(pb,mask().rect(x,y,w,h),c);
  const dot=(x,y,c)=>pb.set(x,y,c),line=(...a)=>lineP(pb,...a);
  const poly=(c,...pts)=>fill(pb,mask().poly(pts),c);
  const oval=(x,y,r,h,c)=>fill(pb,mask().ell(x,y,r,h),c);
  if(!SPEC[id]){
   for(let i=0;i<11;i++){
    const h=4+Math.round((1+Math.sin(i*7+f))*7);box(10+i*4,32-h,2,h*2,i%2?brass:PK('#cdbbff'))
   }
   return pb.canvas()
  }
  const sp=SPEC[id],skin=sp.skin,hair=sp.hair,coat=sp.top,style=sp.hs,seed=[...id].reduce((n,a)=>n+a.charCodeAt(0),0);
  const female=sp.b==='g'||/^(haru|sora|nomade|tia|obaa|belt2|magc2|quiosque)$/.test(id);
  const broad=sp.b==='b'||/julios|malik|guarda|carrasco|taberneiro/.test(id);
  const old=/obaa|teacher|reliq|tio|taberneiro/.test(id);
  const face=mask().poly([[15,22],[22,14],[43,14],[50,24],[48,41],[broad?45:43,48],[36,53],[31,53],[19,45],[15,37]]);
  const lit=v.includes('v'),injured=v.includes('d')||id.endsWith('_b');
  const angry=ex==='angry',hurt=ex==='pain',fear=ex==='fear'||ex==='shock',cry=ex==='cry'||ex==='sadsmile',worry=cry||ex==='worry'||ex==='fear';
  const calm=ex==='half'||ex==='cold'||ex==='sadsmile',happy=ex==='grin'||ex==='smile'||ex==='sadsmile';
  const eyes=lit?['#391067','#ad53ff','#f6baff']:sp.eye;
  const iris=eyes.map(PK),dark=dk(skin[3],.67),trim=sp.trim||brass;
  const locks=mask(),back=mask();
  const hs=HAIR[style]||HAIR.ped;
  const k=style==='jinichi'?1.84:style==='hakkai'?2.18:2.48;
  hs(back,31,31,k,'d','back');hs(locks,31,31,k,'d','front');
  if(female||/malik|kaiser/.test(id))back.poly([[12,20],[49,18],[54,45],[59,54],[47,51],[42,58],[19,55],[7,58],[11,48]]);
  paint(pb,back,dkR(hair,.69));
  // Lapelas, gola e luz lateral da roupa.
  poly(coat[3],[0,64],[3,56],[22,46],[41,46],[60,55],[64,64]);
  for(const d of [-1,1]){
   const u=x=>31+d*x;
   poly(coat[d===1?2:1],[u(30),64],[u(27),55],[u(9),48],[u(4),63]);
   line(u(27),55,u(10),48,coat[0]);line(u(29),54,u(15),50,coat[0]);
   if(sp.out==='tank')poly(skin[2],[u(34),64],[u(26),53],[u(20),51],[u(24),64]);
   else{
    poly(coat[0],[u(19),54],[u(13),46],[u(6),64],[u(16),57]);
    poly(coat[2],[u(18),53],[u(13),48],[u(6),64],[u(14),56]);
    if(sp.out==='tactical')line(u(12),57,u(19),53,trim)
   }
  }
  poly(skin[3],[23,43],[40,43],[41,52],[33,60],[22,52]);
  poly(skin[1],[25,48],[37,54],[33,58],[25,53]);
  if(/blazer|girl|open/.test(sp.out)){
   poly(light,[21,49],[32,58],[42,51],[37,64],[27,64]);
   poly(ruby,[28,57],[36,57],[34,61],[36,64],[29,64],[30,61]);
   if(female)for(const d of [-1,1])poly(ruby,[32,59],[32+d*10,55],[32+d*10,63]);
  }
  for(const x of [15,49]){oval(x,35,4,6,skin[2]);oval(x,35,2,4,skin[3])}
  fill(pb,face,skin[1]);
  face.each((x,y)=>{
   if(x<21+(y-30)*.27||x>46||y<27+(x%8)/2||y>48&&x<32)dot(x,y,skin[2]);
   if(x<18||y<24)dot(x,y,skin[3])
  });
  line(19,44,31,52,skin[3]);line(35,52,44,46,skin[3]);
  if(female)for(const x of [19,42])for(let i=0;i<3;i++)line(x+i*2,40,x+i*2+1,38,PK('#eb9079'));
  poly(skin[2],[34,34],[37,41],[34,42]);dot(36,41,dark);line(33,39,34,40,skin[0]);
  if(old){line(26,39,29,38,skin[2]);line(42,39,46,38,skin[2]);line(29,42,27,46,skin[2])}
  // Olhos, pálpebras e direção do olhar.
  for(const d of [-1,1]){
   const x=d<0?25:42,y=33,half=calm||broad&&!fear;
   const width=d<0?6:5;
   if(ex==='closed'||hurt||f&4){
    line(x-width,34,x,34+(hurt?1:0),black);line(x,34+(hurt?1:0),x+width,33,black);
    if(hurt)line(x-width,32,x,34,black)
   }else{
    const top=y-(fear?5:half?1:3),bottom=y+(fear?4:half?2:3);
    poly(light,[x-width,top+1],[x+width,top],[x+width-1,bottom],[x-width+2,bottom]);
    const X=x+((f&8)?-1:1);
    const r=fear?2:3;
    for(let j=top;j<=bottom;j++){
     const w=j===bottom?r-1:r;
     for(let i=-w;i<=w;i++){
      const c=Math.abs(i)===w||j===top?iris[0]:j>=bottom-1?iris[2]:Math.abs(i)<2?black:iris[1];dot(X+i,j,c)
     }
    }
    line(x-width,top+1,x+width,top,black);
    line(x-width+2,top,x+width-1,top-1,black);
    if(female)line(x+d*(width-1),top+1,x+d*(width+1),top-1,black);
    dot(X-1,top+1,light);dot(X,top+1,light);dot(X+1,bottom,lit?light:iris[2]);
    if(lit)line(x-width+1,bottom+1,x+width-1,bottom+1,iris[1])
   }
   if(cry){const X=x+d*3;line(X,37,X+d,44,PK('#78bbdc'));line(X+1,37,X+1+d,43,light);dot(X+d,45,light)}
  }
  const mouth=f&3,m=45,open=mouth||ex==='shock'||ex==='cry'||ex==='grin';
  if(open){
   const w=ex==='grin'?7:fear?3:5,h=mouth===2||fear||ex==='cry'?5:3;
   poly(black,[34-w,m-(happy?2:0)],[34+w,m-1],[34+w-2,m+h-1],[33,m+h],[35-w,m+h-1]);
   if(happy||angry||hurt)line(35-w,m,32+w,m-1,light);
   if(h>=4)line(32,m+h-2,35,m+h-2,PK('#ee8079'))
  }else{
   line(29,m+(worry?1:0),34,m+(happy?1:0),dark);line(34,m+(happy?1:0),39,m-(happy?1:0),dark);
   if(hurt)line(31,m+1,37,m+1,light)
  }
  line(32,50,35,50,skin[2]);
  if(injured||/malik|julios/.test(id)){
   line(20,37,23,42,ruby);line(21,38,24,41,skin[3]);line(44,40,41,43,dark)
  }
  if(id==='julios_b')for(let i=0;i<4;i++)line(17+i,29+i*3,24+i,43+i,PK('#5fa86b'));
  if(style==='ped'){
   if(seed%4===0)locks.cut((x,y)=>y<17);
   if(seed%4===1)locks.ell(29,9,8,6);
   const part=21+seed%19;
   locks.poly([[13,24],[14,15],[24,9],[41,10],[49,18],[51,30],[part,20],[17,32],[14,38]]);
   if(seed%2)locks.poly([[17,16],[12,11],[33,14],[26,27]]);
   if(seed%3===1)locks.poly([[24,11],[40,5],[34,13],[55,11],[47,23]]);
  }
  // Desenha as mechas em camadas sem alterar os sprites de corpo inteiro.
  locks.cut((x,y)=>y>26&&x>18&&x<48&&(x<29||x>35));
  paint(pb,locks,hair,{cast:[[0,1,.72],[1,2,.88]],deep:true});
  locks.each((x,y)=>{
   if(y===16+Math.floor(Math.abs(x-29)/5)&&x%8<5)dot(x,y,hair[0]);
   if(!locks.has(x-1,y))dot(x,y,x<27?hair[0]:hair[2]);
   if(!locks.has(x+1,y))dot(x,y,hair[3])
  });
  for(const d of [-1,1]){
   const x=d<0?25:42,dy=angry||hurt?3:worry?-3:ex==='cold'?2:1;
   const Y=fear?25:calm?29:27;
   line(x+d*5,Y-1,x-d*5,Y+dy-1,hair[3]);line(x+d*5,Y,x-d*5,Y+dy,black)
  }
  const spiked=style==='jinichi'||style==='hakkai';
  // Três planos de mechas, com risca diferente para cada silhueta.
  const parting=style==='lucios'?19:style==='haru'?35:style==='hakkai'?39:22+seed%20;
  for(let i=0;i<6;i++){
   const x=14+i*6,j=(seed+i*23)%7,Y=14+j%3;
   const L=spiked&&style!=='hakkai'?21+j%3:23+j;
   const tip=x+Math.sign(x-parting)*(2+j%4)-1;
   const wedge=mask().poly([[x,Y],[x+7,Y-1],[tip,L]]);
   wedge.each((X,y)=>{
    if(!locks.has(X,y)&&y<25)return;
    if(y>22&&y>=L-1)dot(X,y+1,skin[2]);
    dot(X,y,X<tip+1?hair[2]:hair[1]);
    if(!wedge.has(X+1,y)&&y>Y+3)dot(X,y,hair[3]);
    if(y===Y+3&&j%3)dot(X,y,hair[0])
   })
  }
  if(style==='hakkai'||style==='kuro')poly(hair[1],[26,18],[34,16],[32,32]);
  if(style==='lucios')poly(hair[1],[20,16],[36,16],[30,24],[18,28]);
  if(style==='haru')for(const x of [14,48]){line(x,21,x-1,44,hair[2]);line(x+1,25,x,39,hair[0])}
  if(/^(coletor|coletor2|capanga|carrasco|falange|informante)$/.test(id)){
   poly(coat[2],[16,39],[32,42],[48,38],[45,49],[32,55],[20,47]);
   line(20,41,35,45,coat[0]);line(34,45,47,40,coat[1])
  }
  if(id==='haru'){for(let i=0;i<2;i++)line(45,23+i*3,50,19+i*3,PK('#72ffb6'));dot(47,21,light)}
  if(/^(teacher|alfaiate|reliq|npc3|julios)$/.test(id)){
   for(const x of [19,37]){line(x,32,x+11,32,black);line(x,33,x+1,38,black);line(x+10,38,x+11,32,black);line(x+1,38,x+10,38,black);line(x+2,35,x+4,33,light)}
   line(30,33,37,33,black)
  }
  if(/malik|kaiser|guardaD/.test(id)){
   poly(brass,[12,16],[25,20],[32,16],[42,20],[51,15],[43,23],[32,22],[24,23]);
   poly(ruby,[32,16],[35,21],[32,25],[29,21]);dot(32,19,light)
  }
  if(/mercador|nomade|magc|guarda|falange|soldado|carrasco/.test(id)){
   poly(coat[1],[9,24],[15,11],[31,6],[45,10],[54,23],[33,17]);
   line(12,22,32,16,brass);line(32,16,52,22,brass);line(28,17,42,11,coat[0])
  }
  if(/taberneiro|tio|mercador/.test(id))for(const d of [-1,1])line(34,43,34+d*7,45,hair[3]);
  if(/sora|haru|lucios|malik|nomade|suip/.test(id)){box(14,39,2,5,brass);dot(14,42,light)}
  outline(pb);return pb.canvas()
 }
 function frame(id,ex,v='',size=64,f=at(id,true)){
  ex=ex||SPEC[id]?.ex||'n';
  const key=[id,ex,v,size,f].join('/');
  if(cache.has(key))return cache.get(key);
  let cv=art(id,ex,v,f);
  if(size!==64){const [c,g]=mkC(size,size);g.imageSmoothingEnabled=false;g.drawImage(cv,0,0,size,size);cv=c}
  if(cache.size>=230)cache.delete(cache.keys().next().value);
  cache.set(key,cv);return cv
 }
 function show(el,id,ex,v='',voice=false){
  const f=at(id,voice),key=[id,ex,v,f].join('/');
  if(el.faceKey===key)return;
  const g=el.getContext('2d');g.imageSmoothingEnabled=false;g.clearRect(0,0,el.width,el.height);
  g.drawImage(frame(id,ex,v,64,f),0,0,el.width,el.height);el.faceKey=key
 }
 return {hero,mood,frame,show,at}
})();
bustFrame=FACES.frame;
