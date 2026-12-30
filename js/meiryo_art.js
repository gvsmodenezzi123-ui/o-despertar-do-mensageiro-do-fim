/* Meiryo • Arquitetura em pixels. A mesma planta e a mesma semente antes e depois do impacto.
   Nenhum sorteio da decoração consome o gerador de combate. */
const MeiryoArt=(()=>{
 const cache=new Map(),ink='#292435',edge='#473948',gold='#d49c63',cream='#fff0c5';
 function build(id,broken){
  const W=560,H=330,[cv,g]=mkC(W,H);
  let seed=139;
  const rand=n=>{seed=seed*48271%2147483647;return Math.floor(n*seed/2147483647)};
  const b=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
  const line=(x,y,X,Y,c,z=1)=>{
   const n=Math.ceil(Math.max(Math.abs(X-x),Math.abs(Y-y),1));
   for(let i=0;i<=n;i++)b(x+i*(X-x)/n,y+i*(Y-y)/n,z,z,c)
  };
  function panel(x,y,w,h,c,lit='#cfbb99',dark=ink){
   b(x,y,w,h,dark);b(x+1,y+1,w-2,h-3,c);b(x+2,y+1,w-4,1,lit);b(x+1,y+2,1,h-5,lit)
  }
  function disk(x,y,rx,ry,c){
   for(let i=-ry;i<=ry;i++){const v=Math.round(rx*Math.sqrt(1-i*i/(ry*ry)));b(x-v,y+i,2*v+1,1,c)}
  }
  function glass(x,y,w,h){
   panel(x,y,w,h,'#758799','#e8c99b');
   b(x+3,y+4,w-6,h-8,'#b4cad2');
   for(let i=0;i<w-10;i+=6){let n=5+rand(14);b(x+3+i,y+h-4-n,6,n,'#8f9cac');b(x+4+i,y+h-n,2,2,cream)}
   for(let j=0;j<h-8;j++)b(x+4+Math.floor((h-j-8)*.56),y+4+j,4,1,'#ffffff60');
   b(x+w/2,y,2,h,edge);b(x,y+12,w,2,edge);b(x-2,y+h,w+4,2,ink)
  }
  function shaft(x,y,w){
   for(let i=0;i<150;i++)b(x+i*.43,y+i,w,1,'#fff0b81c');
   for(let i=0;i<120;i++)b(x+i*.43-7,y+i,4,1,'#fff0b81a')
  }
  function cloud(x,y,size,sakura){
   const col=sakura?['#744157','#aa5666','#d47a88','#f4a6ab','#ffd2bf']:['#243d4b','#37575c','#486e63','#729064','#afbb72'];
   disk(x,y,size,Math.floor(size*.65),col[0]);
   for(let k=0;k<140;k++){
    const dx=rand(2*size)-size,dy=rand(size*1.45)-size*.82;
    if(dx*dx+dy*dy*1.5>size*size)continue;
    const q=Math.min(4,Math.max(1,Math.floor(2.8-dy*1.9/size)+rand(2)-1));
    disk(x+dx,y+dy,3+rand(5),2+rand(4),col[q]);b(x+dx-1,y+dy-4,3,1,col[Math.min(q+1,4)])
   }
  }
  function tree(x,y,pink){
   disk(x,y,50,6,'#1b172a48');
   for(const d of [-1,1]){
    line(x-5,y-4,x-4+d*4,y-80,ink,10);line(x,y-50,x+35*d,y-101,edge,7);
    line(x,y-3,x+14*d,y-1,edge,4);line(x+2*d,y-2,x+d*5,y-78,d>0?'#4c3540':'#83504a',3);
    cloud(x+32*d,y-94,39,pink)
   }
   cloud(x-3,y-118,47,pink)
  }
  function sky(){
   for(let j=0;j<137;j++)b(0,j,W,1,j<23?'#8ba4c5':j<48?'#a3b9ce':j<84?'#d9c6bd':'#f7d6ae');
   for(let i=0;i<40;i++)b(rand(W),rand(70),rand(70),1+rand(3),'#fff2dc59');
   for(let l=0;l<2;l++)for(let x=-10;x<W;){
    const w=18+rand(34),y=22+rand(65)+l*28;
    b(x,y,w,140-y,l?'#657187':'#939fb1');b(x+2,y-4,10,5,'#8493a6');
    b(x+w-6,y,6,138-y,'#36426344');
    for(let j=y+4;j<130;j+=8)for(let k=3;k<w-7;k+=6)b(x+k,j,3,4,rand(5)?'#b9c1ca':'#ffe5b6');
    x+=w+2
   }
  }
  function tiles(wood){
   b(0,126,W,204,wood?'#583736':'#696577');
   for(let y=127,j=0;y<330;y+=wood?7:16,j++)for(let x=-(j%2)*12;x<W;){
    const w=wood?36+rand(55):24;
    b(x,y,w-1,wood?6:15,(wood?['#a86646','#ba7951','#ad704b','#97614b']:['#8b8890','#908c91','#979295','#948e8a'])[rand(4)]);
    b(x,y,w-2,1,'#fffad927');b(x+3,y+3,rand(w-6),1,'#4130481e');x+=w
   }
   for(let i=0;i<970;i++)b(rand(W),127+rand(200),rand(3)+1,1,rand(2)?'#37294127':'#f7dca931');
   for(let i=0;i<26;i++)b(0,127+i,W,1,'rgba(32,23,51,'+(.32-i*.012)+')')
  }
  function rail(x,w,y){
   for(let a=0;a<w;a+=8){b(x+a,y,3,36,ink);b(x+a,y,1,34,'#8495a7')}
   panel(x,y-3,w,6,'#59617a','#b6bcc3');panel(x,y+33,w,6,'#464259','#999891')
  }
  function stairs(x,y){
   panel(x-49,y,98,98,'#343145','#766073');
   for(let j=0;j<13;j++){
    const w=27+j*1.5;
    b(x-w,y+21+j*6,w*2,5,'#776673');b(x-w,y+21+j*6,w*2,2,'#c8af97')
   }
   for(const s of [-1,1]){
    for(let i=0;i<6;i++)b(x+s*(25+i*4),y+8+i*14,3,18,ink);
    line(x+s*25,y+6,x+s*45,y+76,ink,4);line(x+s*25,y+6,x+s*45,y+76,gold,2)
   }
   panel(x-34,y-5,68,14,'#406264',gold)
  }
  function banner(x,y,c){
   b(x-4,y,30,4,ink);b(x,y+3,22,55,ink);b(x+1,y+4,20,51,c);
   for(let i=0;i<3;i++){b(x+3+i*7,y+4,2,51,'#19133330');b(x+2,y+40+4*i,17,1,gold)}
   for(const d of [-1,1]){line(x+10,y+15,x+10+6*d,y+21,cream,2);line(x+10+6*d,y+21,x+10,y+27,cream,2)}
  }
  function clock(x,y){
   disk(x,y,14,14,ink);disk(x,y,12,12,gold);disk(x,y,11,11,cream);
   for(let i=0;i<12;i++)b(x+9*Math.cos(i*.524),y+9*Math.sin(i*.524),1,1,ink);
   line(x,y,x-6,y-2,edge,2);line(x,y,x-7,y-6,ink)
  }
  const gym=id==='gym',outside=['roof','court','lane'].includes(id);
  tiles(gym||id==='canteen');
  if(outside){
   sky();rail(0,W,88);
   for(let i=0;i<24;i++)line(i*24,128,i*24+22,152,'#251d392a',2)
  }else{
   b(0,0,W,128,'#bfab94');
   for(let i=0;i<1240;i++)b(rand(W),rand(124),1+rand(6),1,rand(2)?'#43233821':'#fffbdc28');
   b(0,89,W,38,'#455662');
   for(let x=0;x<W;x+=6)b(x,91,2,34,'#303547');
   for(const y of [3,11,88,123])panel(0,y,W,6,'#634850','#c59371');
   for(let x=8;x<540;x+=76)glass(x,28,65,52)
  }
  if(id==='lobby'){
   for(const x of [6,394])for(let i=0;i<6;i++)for(let j=0;j<5;j++){
    const a=x+i*24,y=40+j*17;
    panel(a,y,24,17,'#587584','#b0bcc0');b(a+4,y+5,10,4,'#d9d3b4');b(a+16,y+5,3,3,ink);b(a+6,y+12,12,1,ink)
   }
   stairs(277,29);clock(184,35);
   for(const x of [154,362])banner(x,49,'#963e4e');
   for(let i=0;i<4;i++){b(215-i*5,128+i*5,124+i*10,5,'#53415a');b(215-i*5,128+i*5,124+i*10,2,'#d6b999')}
   for(const x of [44,192,392])shaft(x,42,46);
   for(let i=0;i<2;i++)b(0,282+i*4,W,2,'#5b535f')
  }
  if(id==='service'){
   for(const y of [15,21,116]){
    panel(0,y,560,6,'#776169','#c09172');
    for(let x=21;x<560;x+=84)panel(x,y-2,5,10,'#4a4656')
   }
   for(const x of [138,181,302])panel(x,8,7,112,'#a27658');
   panel(130,40,80,70,'#465266');panel(135,46,68,58,'#262539');
   for(let i=0;i<3;i++){
    const x=140+21*i;
    panel(x,62,16,32,'#705b52');b(x+4,67,8,18,ink);
    panel(x+2,63,12,10,'#ba6e45');b(x+4,53,8,4,'#a4ebbb')
   }
   panel(224,35,81,69,'#705050');panel(228,40,73,60,'#ddcda4');
   for(let i=0;i<4;i++)for(let j=0;j<2;j++)panel(233+16*i,44+30*j,15,20,'#899ba0');
   b(235,68,61,2,'#a74238');b(266,50,2,19,'#a74238');shaft(389,40,67)
  }
  if(id==='canteen'){
   panel(39,22,327,105,'#513642','#ffdda3');
   for(let x=48;x<348;x+=39){
    panel(x,31,36,27,'#ecd5ad','#fff1b2');
    for(let j=0;j<4;j++)b(x+6,36+4*j,13+rand(12),1,'#995446')
   }
   for(let j=0;j<2;j++){
    for(let x=55;x<330;x+=24){
     disk(x,74+j*21,8,4,'#f2ddc7');b(x-6,72+j*21,12,3,j?'#91ad69':'#e19549')
    }
    panel(48,78+j*21,301,6,'#9c5e44',gold)
   }
   for(let x=42;x<351;x+=26){b(x,20,25,12,'#993d46');b(x+3,24,18,2,'#e58a69')}
   panel(38,104,330,23,'#713d3a',gold);clock(396,27);shaft(460,44,57)
  }
  if(id==='lane'){
   for(let x=0;x<560;x+=40)panel(x,79,42,50,'#674346','#b8694d');
   for(let x=0;x<560;x+=8)b(x,85,2,38,'#402b3c');
   tree(70,127,true);tree(470,126,true);tree(365,124,false);
   panel(189,48,148,80,'#582f38',gold);
   for(let x=194;x<330;x+=7)b(x,50,3,72,'#301f2c');
   for(let i=0;i<10;i++)panel(163+i*6,47-i*4,200-i*12,6,'#3d4051','#918790');
   for(const x of [199,313]){
    panel(x,51,13,82,'#a43c37','#f78151');panel(x-2,117,17,18,'#49405a',gold);
    panel(x+3,57,7,35,'#381c32',gold)
   }
   for(let j=0;j<5;j++)panel(212-j*5,113+j*5,101+j*10,6,'#877076','#d7b896');
   for(let x=225;x<301;x+=18){disk(x,70,7,11,'#ffb96c');b(x-7,69,15,2,'#d9683f');b(x-4,58,9,3,ink)}
   for(let i=0;i<6;i++)panel(30+i*18,163,18,13,'#b16a44',gold);
   for(let i=0;i<480;i++)b(rand(W),131+rand(190),2+rand(3),1+rand(2),rand(2)?'#ffc6bf':'#b26979')
  }
  if(id==='roof'){
   for(const x of [24,412]){
    panel(x,67,76,60,'#586277','#bdc7ce');
    for(let j=0;j<8;j++)b(x+6,77+j*5,62,2,'#292d43');
    b(x+20,0,4,67,ink);b(x+12,14,40,2,ink);b(x+9,30,26,2,ink)
   }
   for(let i=0;i<2;i++)for(let j=0;j<364;j++)b(45+j,12+18*i+Math.sin(j/364*Math.PI)*44,1,2,edge);
   for(let i=0;i<9;i++){const x=70+i*41,y=12+Math.sin((x-45)/364*Math.PI)*44;b(x,y,2,12,ink);disk(x+1,13+Math.round(y),3,4,'#fff0ac')}
   panel(128,136,258,5,'#56556a','#c5b399');b(0,302,W,3,'#cabb9e')
  }
  if(id==='court'){
   for(let x=0;x<W;x+=74){
    b(x,0,74,116,'#785455');glass(x+6,4,62,48);glass(x+6,60,62,51)
   }
   for(const y of [0,53,112])panel(0,y,W,7,'#765361','#ecc99e');
   rail(0,W,91);tree(37,126,false);tree(226,128,true);tree(321,127,true);
   g.save();g.translate(0,18);
   for(let j=0;j<3;j++){disk(274,175-j*3,51,15,'#57495c');disk(274,173-j*3,50,14,'#c3aa90')}
   disk(274,166,45,11,'#668f98');disk(274,162,16,6,'#45536b');panel(269,135,11,30,'#bfa493','#e2d0b6');
   disk(274,136,24,6,'#514358');disk(274,134,23,5,'#a5c1ba');g.restore();
   for(let i=0;i<260;i++)b(rand(W),136+rand(190),rand(3)+1,2,'#fac5b995')
  }
  if(gym){
   for(let x=0;x<W;x+=80){
    panel(x,0,10,128,'#503744','#a47155');
    line(x,8,x+80,42,edge,3);line(x+80,8,x,42,edge,3)
   }
   for(const x of [14,110,386,482])banner(x,20,'#9f3e42');
   for(let i=0;i<4;i++){panel(0,96+i*9,W,10,'#884544',gold);b(0,98+i*9,W,2,'#ba6c4e')}
   for(const x of [63,497]){
    panel(x-28,51,56,39,'#e1d2af','#fff3d6');panel(x-13,65,26,19,'#b85842','#fff2d9');
    for(let s=-2;s<3;s++){line(x+s*5,87,x+s*3,100,cream);line(x+s*5,87,x-s*3,100,cream)}
    b(x-13,85,27,3,'#ee512d')
   }
   panel(216,18,128,61,'#253144','#a99074');
   for(const x of [232,302])for(const j of [0,15]){
    panel(x+j,34,13,23,'#4f3839','#eb9444');b(x+j+2,36,9,19,'#ed9457');b(x+j+4,39,5,13,'#392735')
   }
   clock(280,44);
   for(let j=0;j<2;j++){b(18,151+j*155,524,2,cream);b(18+j*523,151,2,155,cream)}
   for(const k of [32,54])for(let i=0;i<450;i++)b(280+Math.cos(i/71)*k,228+Math.sin(i/71)*k*.73,2,2,cream);
   b(279,153,2,153,cream);for(const x of [20,435]){b(x,191,105,2,cream);b(x,266,105,2,cream);b(x<50?124:x,191,2,76,cream)}
   for(const x of [40,180,350])shaft(x,41,48)
  }
  /* Plantas junto ao rodapé e reflexos ficam no cenário estático. */
  function flowers(x,y,w,h){
   disk(x+w/2,y+1,w/2+6,4,'#2c1b3c54');
   panel(x,y-13,w,14,'#884f47','#d4a16f');
   panel(x-2,y-16,w+4,6,'#a66551','#f1c58e');
   for(let j=0;j<w;j+=2){
    const u=x+j,v=y-15-rand(h);
    line(u,y-16,u+rand(8)-3,v,'#38524c',2);
    for(let k=0;k<6;k++)b(u+rand(7)-4,v+rand(8)-4,2+rand(5),2,['#30394a','#395954','#629271','#a4b97e'][rand(4)]);
    if(!broken&&j%4===0){
     b(u-1,v-5,4,4,j%8?'#ffd3b1':'#c76a7a');b(u,v-4,2,2,'#ffca71')
    }
   }
  }
  if(id==='roof'){
   for(const x of [118,328])flowers(x,134,53,13);
   for(let i=0;i<14;i++)line(i*42,301,i*42+33,329,'#241c3835',3);
   for(let x=0;x<W;x+=5)b(x,302,2,2,ink)
  }
  if(id==='court'||id==='lane'){
   for(const x of [53,363])flowers(x,id==='court'?146:127,49,13);
   for(let i=0;i<200;i++){
    const x=rand(W),y=rand(110)+129;
    if(x>202&&x<346||x>416&&id==='court')continue;
    b(x,y,3+rand(12),1+rand(3),'#2a204120')
   }
  }
  if(id==='lobby'){
   // Tapete do portão até a escada e o brasão de Meiryo no mosaico do saguão.
   const x=280,y=221;
   b(x-39,148,78,182,ink);b(x-37,149,74,181,'#73334d');
   for(const s of [-1,1]){
    b(x+s*35,149,2,181,gold);b(x+s*30,149,1,181,'#cf785f');
    for(let j=153;j<327;j+=5)b(x+s*33,j,2,2,cream)
   }
   for(let j=151;j<330;j+=4)b(x-29,j,59,1,'#481d372c');
   for(const [rx,ry,c] of [[59,44,ink],[57,42,gold],[55,40,cream],[54,39,'#30334d'],[49,35,'#ae724f'],[48,34,'#2d3457']])disk(x,y,rx,ry,c);
   disk(x,y-4,11,10,'#da7446');disk(x,y-6,10,8,'#f7ac5a');
   for(const s of [-1,1]){
    for(let j=0;j<25;j++){
     const z=Math.floor(j*.42);
     b(x+j*s,y+4-z,1,13,'#b67648');
     b(x+j*s,y+2-z,1,11,j%5===0?'#df9a52':'#ffdc8c');
     b(x+j*s,y+2-z,1,2,cream)
    }
    for(let j=0;j<5;j++){
     const u=x+s*(29+Math.floor(Math.sin(j*.7)*6)),v=y+12-j*6;
     line(u,v,u+s*3,v-3,gold,2);line(u,v,u-s*2,v-4,'#ebad6c')
    }
    for(let j=0;j<3;j++)b(x+s*(7+j*4),y-19+j*2,2,2,cream)
   }
   b(x,y+5,1,13,'#784654');
   for(const x of [151,351])flowers(x,134,32,22);
   for(let i=0;i<5;i++){
    const x=78+8*i;
    panel(x,159,8,13,'#e1c59e','#fff2c8');b(x+2,163,4,5,'#993d43')
   }
  }
  if(id==='canteen'){
   for(let x=374;x<529;x+=51){
    panel(x,87,48,36,'#795451',gold);
    for(let j=0;j<7;j++){panel(x+4+6*j,93,6,18,'#685345','#ccb98c');b(x+6+6*j,95,2,11,'#dfa563')}
   }
  }
  if(id==='service'){
   // Conduítes de cobre do banco de baterias no abrigo de manutenção.
   for(let i=0;i<3;i++){
    const u=347+7*i,v=59-6*i;
    line(306,v,u,v,ink,5);line(u,v,u,107,ink,5);
    line(307,v+1,u+1,v+1,'#95564a',3);line(u+1,v+1,u+1,107,'#95564a',3);
    line(u+1,v+1,u+1,107,'#e89662');line(307,v+1,u+1,v+1,'#e89662');
    panel(u-1,72,7,6,'#676274')
   }
   for(let i=0;i<2;i++){
    const u=372+25*i;
    panel(u,83,24,29,'#384055','#939eb2');
    disk(u+11,94,8,8,ink);disk(u+11,94,7,7,'#f0d4a2');
    line(u+11,94,u+8+i*8,90,'#8c3a42',2);b(u+5,105,13,2,'#da6845')
   }
  }
  if(id==='court'){
   for(const s of [-1,1])for(let i=0;i<10;i++){
    const u=274+s*(81+i*6),v=278-i*9;
    line(u,v,u-s*3,v+7,'#635867',3);
    line(u+1,v,u-s*3+1,v+6,'#cdc1a0',2)
   }
   for(let j=0;j<4;j++){
    const w=39+j*4;panel(464-w,126+j*5,w*2,6,'#715968','#ecbd93')
   }
  }
  if(gym||id==='service'){
   for(const x of gym?[172,409]:[64,452]){
    panel(x,81,44,38,'#83554e',gold);
    for(let j=0;j<4;j++)panel(x+2,84+8*j,40,4,'#96614f',gold);
    if(!broken)for(let a=0;a<3;a++){
     const k=x+7+a*14;
     disk(k,81,8,7,ink);disk(k,80,7,6,'#d36c3f');
     line(k,74,k,86,'#622f35');line(k-7,80,k+6,80,'#622f35');b(k-4,76,3,2,'#ffc38a')
    }
   }
  }
  if(broken){
   for(const x of [74,260,485]){
    const y=147+rand(118);
    for(let t=0;t<9;t++){
     let u=x,v=y;
     for(let i=0;i<10;i++){
      let X=u+Math.cos(t*.7)*rand(12),Y=v+Math.sin(t*.7)*rand(9);
      line(u,v,X,Y+1,'#d1a78e');line(u,v,X,Y,'#3c3041',i<3?2:1);u=X;v=Y
     }
    }
    for(let j=0;j<155;j++)b(x+rand(108)-54,y+rand(46)-23,1+rand(5),1+rand(3),rand(2)?'#46314099':'#76474788')
   }
   for(let j=0;j<35;j++){
    const x=rand(W);line(x,0,x-10,rand(50),ink,1+rand(3))
   }
   for(let j=0;j<16;j++){
    const x=rand(W);line(x,115,x+rand(18)-9,53+rand(41),ink,2);line(x,99,x+rand(25)-12,87,ink)
   }
   if(id==='lobby'||gym){
    const x=gym?280:277;
    for(let i=-58;i<=58;i++){
     const h=115-Math.abs(i)*1.35-rand(13);b(x+i,0,1,h,ink);b(x+i,0,1,h-9,'#513340')
    }
    for(let j=0;j<44;j++){const a=x+rand(120)-60,y=102+rand(25);panel(a,y,rand(23)+6,rand(14)+3,'#4d3e49','#896756')}
   }
   b(0,0,W,H,'#3e182840')
  }
  if(!broken&&id!=='lane'){
   for(let i=0;i<65;i++)b(rand(W),rand(115)+130,rand(26)+1,1,'#ffefcd15')
  }
  return cv
 }
 function bg(id,ruin=false){
  const key=id+Number(ruin);
  if(!cache.has(key))cache.set(key,build(id,ruin));
  return cache.get(key)
 }
 function air(id,ruin,after=false){
  const t=G.t;
  if(ruin&&!after){
   for(const x of id==='roof'?[85,440]:id==='court'?[106,358]:[157,390]){
    glow(x,118,53+Math.sin(t*.08)*9,'#ff732e',.35);
    for(let j=0;j<14;j++){
     const y=130-(j*11+t*.46)%42;
     ctx.fillStyle=j%3?'#fa9641aa':'#ffdd86';
     ctx.fillRect(Math.round(x+Math.sin(t*.057+j)*12),Math.floor(y),1,2)
    }
   }
  }
  if(after){
   ctx.fillStyle='#9aaaca23';ctx.fillRect(0,0,560,330);
   for(let i=0;i<29;i++){
    ctx.fillStyle='#f0e4df9c';ctx.fillRect(Math.floor((t*.16+i*53)%560),Math.floor((t*.3+i*78)%330),2,1)
   }
  }
  if(ruin&&!after){
   if(id==='lobby')for(const x of [234,262,313])LUZ.flame(x,138,x===262?1.1:.7);
   else for(const x of [105,364])LUZ.flame(x,128,.65)
  }
  if(ruin||['lane','roof','court'].includes(id)){
   for(let i=0;i<38;i++){
    const x=(i*137+Math.floor(t*.36)+Math.round(9*Math.sin(i+t*.04)))%560,y=(i*49+Math.floor(t*(ruin?-.24:.38))%330+330)%330;
    ctx.fillStyle=ruin?i%5||after?'#f1d2b680':'#ff9f55':i%3?'#ffc4c9':'#ffe2d1';ctx.fillRect(x,y,2+i%2,i%2+1)
   }
  }
 }
 return {bg,air}
})();
