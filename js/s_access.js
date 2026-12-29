/* Acessos de Shibuya. Camada arquitetônica em pixels, atrás dos atores.
   As peças ficam em cache. Só luzes e estados de uso mudam a cada quadro. */
const drawAccess=(()=>{
 const cache=new Map();
 function piece(id,x,y,w,h,paint,mirror=false){
  if(x+w<cam.x||x>cam.x+VIEW.w||y+h<cam.y||y>cam.y+VIEW.h)return;
  if(!cache.has(id)){
   const [tile,g]=mkC(w,h);
   const r=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
   const line=(c,x,y,X,Y,size=1)=>{
    const n=Math.max(1,Math.abs(X-x),Math.abs(Y-y));
    for(let i=0;i<=n;i++)r(c,x+(X-x)*i/n,y+(Y-y)*i/n,size,size)
   };
   paint(r,line);cache.set(id,tile)
  }
  if(mirror){ctx.save();ctx.translate(x+w,y);ctx.scale(-1,1);ctx.drawImage(cache.get(id),0,0);ctx.restore()}
  else ctx.drawImage(cache.get(id),x,y)
 }
 const ink='#282333',steel='#4a5667',rim='#95aaa9',ivory='#ffedbc',brass='#d39759';
 function light(x,y,s,c,a){
  ctx.save();ctx.globalCompositeOperation='lighter';glow(x,y,s,c,a);ctx.restore()
 }
 // A mesma abóbada de vidro e os mesmos toldos nas duas bocas da galeria.
 function arcadeGate(x,y){
  piece('galeria',x-40,y-100,80,106,(r,line)=>{
   r(ink,2,29,76,71);r('#4e4050',6,29,68,67);
   for(let i=0;i<72;i++){
    const z=Math.round(28-24*Math.sqrt(1-((i-35.5)/36)**2));
    r(ink,4+i,z-3,1,35-z);r('#5d887e',4+i,z,1,32-z);
    r('#b6d4bf',4+i,z,1,2);r('#35555a',4+i,z+4,1,2)
   }
   for(let i=-3;i<=3;i++)line('#344451',40,32,40+10*i,6+Math.abs(i*i)*1.1,2);
   r('#9292a2',25,50,30,31);r('#ecd7ac',32,60,16,21);
   for(let i=0;i<23;i++){
    const a=Math.round(i*1.22);
    r(i%5?'#ab917c':'#796776',30-a,78+i,20+2*a,1)
   }
   for(let i=-3;i<=3;i++)line('#766579',40+i*3,78,40+i*13,100);
   for(const sign of [-1,1]){
    const side=(c,d,t,w,h)=>r(c,sign>0?40+d:40-d-w,t,w,h);
    for(const [d,w,h,col] of [[7,5,23,'#867395'],[12,7,34,'#66958e'],[19,11,48,'#aa5651']]){
     const y=74+Math.round(d*.72);
     side(ink,d,y-h,w,h);side('#d1936a',d+1,y-h+6,w-2,h-9);
     side(ivory,d+1,y-h+7,w-2,Math.floor(h*.31));
     side(col,d,y-h,w,6);side('#f5cc8f',d,y-h+1,2,4);
     side('#5f3b46',d+2,y-11,w-4,7);
     side('#fde7a0',d+1,y-h-4,w-2,2)
    }
    line(steel,40+sign*30,38,40+sign*6,57,2);
    line('#ffc877',40+sign*29,41,40+sign*7,58);
    side(ink,29,27,10,74);side('#406766',30,34,7,64);side('#89aca0',30,34,2,60);
    for(const v of [36,40,87,94,98])side(v===94?brass:ink,29,v,10,2);
    side(ink,26,46,9,15);side('#f79659',27,48,7,11);side('#ffe7a1',28,49,5,9);
    side('#9f5843',26,53,9,1)
   }
   r(ink,0,21,80,16);r('#2c5959',2,22,76,12);r('#c59055',2,22,76,1);r('#e5b771',2,33,76,1);
   for(const i of [7,68]){r(brass,i,27,5,2);r(ivory,i+2,26,1,4)}
   r('#f9d692',36,43,8,2);r('#ffefd0',38,51,4,1);
   r('#31243d55',1,101,78,2)
  });
  text('GALERIA',x,y-74,ivory,1,'c');
  for(const k of [-30,30])light(x+k,y-47,17,'#ffae52',.34);
  light(x,y-27,26,'#ffbc83',.22)
 }
 function shop(x,y,k){
  piece(k?'market':'cafe',x-26,y-57,52,64,(r,line)=>{
   r(ink,4,0,44,57);r(k?steel:'#694035',6,2,40,53);
   for(const d of [8,27]){
    r(ink,d,3,17,48);r(k?'#90bfc7':'#ba8261',d+1,4,15,39);
    r(k?'#b5e3e2':'#ffdc91',d+1,4,15,18);
    line('#ffffff68',d+1,17,d+12,5,2);line('#ffffff70',d+3,20,d+15,8);
    r(ink,d,23,17,2);r(ink,d,35,17,1);r(brass,d===8?21:29,26,2,8)
   }
   for(let i=0;i<3;i++){r(ink,4-i*2,52+i*3,44+i*4,3);r(i===0?rim:'#a28f81',4-i*2,52+i*3,44+i*4,1)}
   r(ink,0,0,52,6);r(k?'#47836c':'#965046',1,0,50,4);
   for(let i=2;i<51;i+=8)r('#ffeab8',i,0,3,4)
  });
  light(x,y-32,32,k?'#acf6f1':'#ffbd68',.22)
 }
 // Calçada contínua com guia tátil e balizadores nas esquinas.
 function sidewalk(x,y,right){
  piece('guia',right?x-78:x,y-17,78,36,(r)=>{
   for(let j=0;j<4;j++)for(let i=0;i<5;i++){
    const a=i*14-j%2*7;
    r('#353543',a,j*8,14,8);r((i+j)%2?'#777882':'#696c78',a+1,j*8+1,13,7);
    r('#a2a0a7',a+1,j*8+1,13,1)
   }
   for(let j=0;j<8;j++){r('#775649',j*9,13,9,6);r('#c59759',j*9,13,8,5);r('#e1bf77',j*9+1,14,6,1);r('#937047',j*9+1,16,6,1)}
   for(const a of [12,47]){
    r('#241f3255',a-4,29,12,3);r(ink,a,15,5,16);r(steel,a+1,16,3,13);r(rim,a+1,15,3,2);r(brass,a,20,5,2)
   }
  },right)
 }
 // Passagens laterais. O vão fica alinhado ao corredor, com soleira e luz rasante.
 function side(sc,y,right,label,kind='hall'){
  const x=right?sc.mapW:0,day=kind==='outside',stone=kind==='arcade';
  piece('side'+kind,right?x-81:x,y-91,81,123,(r,line)=>{
   const trim=stone?'#406663':day?'#49616b':'#64403c';
   const edge=stone?brass:day?rim:'#ad7654';
   for(let i=0;i<75;i++)r(day?'#ffdf902c':'#ffa64916',i,64+Math.floor(i/4),1,49-Math.floor(i*.26));
   r(ink,0,7,20,61);r(trim,0,8,18,57);
   r(day?'#b6c7ce':'#342631',0,10,13,54);
   for(let i=0;i<3;i++){r(day?'#eef8df':'#b67750',1,14+i*14,10,12);r('#32293866',3,14+i*14,2,12)}
   for(let i=0;i<17;i++)r(day?'#cab897':'#97775e',i,64-Math.round(i/3),1,48+Math.round(i*.55));
   for(let i=0;i<4;i++)line('#5d5155',0,66+i*14,16,62+i*16);
   r(ink,15,1,7,66);r(trim,16,3,5,61);r(edge,16,5,1,59);r(brass,15,56,7,2);
   r(ink,0,1,41,15);r(trim,1,2,39,12);r(edge,1,3,39,1);r(edge,1,13,39,1);
   r(ink,0,110,23,12);r(trim,0,111,22,8);r(edge,0,111,21,2);
   r(ink,17,23,9,16);r(edge,18,24,7,12);r(ivory,19,25,5,10)
  },right);
  if(label)text(label,right?x-20:20,y-85,ivory,1,'c');
  const k=right?-1:1;
  light(x+k*20,y-61,18,'#ffc16a',.28);light(x+k*3,y-14,56,day?'#ffedbb':'#ffa952',day?.37:.18)
 }
 function sill(x,y){
  piece('sill',x-36,y-31,72,31,(r,line)=>{
   for(let i=0;i<20;i++)r('#ffda8b20',10-i/2,26-i,52+i,1);
   for(let i=0;i<4;i++){
    r(ink,9,19+3*i,54,3);r('#93705c',9,19+3*i,54,2);r('#dcb987',9,19+3*i,54,1)
   }
   for(const i of [2,61]){
    r(ink,i,8,9,23);r('#724838',i+1,10,7,21);r('#a77049',i+2,9,2,22);
    r(brass,i+1,11,7,2);r('#352633',i,9,9,1)
   }
  });
  light(x,y-3,36,'#ffcf83',.19)
 }
 function north(x,label,outside=false){
  piece(outside?'garden':'open',x-28,21,56,83,(r,line)=>{
   r(ink,1,0,54,79);r('#291921',6,10,44,65);
   r(outside?'#9692a4':'#53313c',10,16,36,50);
   r(outside?'#ebbd98':'#97574c',12,23,32,23);
   for(let i=0;i<4;i++)r(ink,12+i*9,22,2,26);
   r(ink,12,39,32,2);r(ink,12,46,32,3);
   for(let i=0;i<5;i++){
    r('#43313c',9-i,62+i*4,38+i*2,4);r(i%2?'#a68369':'#876a58',9-i,62+i*4,38+i*2,2)
   }
   for(const a of [2,49]){r('#7c5147',a,2,5,73);r('#cd9268',a,2,1,73);r(brass,a,63,5,2)}
   r(ink,0,0,56,14);r('#69423d',2,1,52,11);r('#bc855c',2,2,52,1)
  });
  text(label,x,26,ivory,1,'c');light(x,63,35,outside?'#ffdca4':'#ff9950',outside?.36:.22)
 }
 function gym(x,unlocked){
  const open=unlocked??(G.prog.haruExit&&progView().lv>=accessLv.gym);
  piece('gym'+open,x-65,31,130,144,(r,line)=>{
   r(ink,10,8,110,82);r('#57434b',13,10,104,76);
   for(let i=0;i<13;i++)r('#8c6f61',14,14+6*i,102,1);
   r(ink,23,18,84,79);r('#351f30',27,23,76,71);
   for(let i=0;i<10;i++){
    if(!open||i<2||i>7){
     r(steel,29+i*7,26,6,66);r('#747484',29+i*7,27,1,64);
     r(ink,29+i*7,36,6,18);r('#ab7a5f',30+i*7,37,4,16)
    }
   }
   if(!open){line(brass,43,59,85,78,2);line(brass,43,78,85,59,2);r(ink,60,65,10,11);r('#ebac57',62,66,6,8)}
   for(let i=0;i<10;i++){
    r(ink,24-i*2,92+i*5,82+i*4,5);r('#77646a',24-i*2,92+i*5,82+i*4,3);
    r('#b39881',24-i*2,92+i*5,82+i*4,1);
    for(const k of [40,68,96])r('#574852',k+i%2*7,92+i*5,1,3)
   }
   for(const k of [-1,1]){
    const a=65+k*48;
    r(ink,a-6,9,12,89);r('#766268',a-4,11,8,85);r('#a28576',a-3,11,2,85);
    r(ink,a-5,35,10,19);r('#fc9554',a-3,37,6,14);r(ivory,a-2,38,4,9);
    for(let j=0;j<4;j++)r(ink,a+4*j*k-1,81+j*15,3,17);
    line(ink,a-1,79,a+12*k-1,124,4);line('#bf9475',a,79,a+12*k,124,2)
   }
   r(ink,0,0,130,13);r(steel,1,1,128,7);r('#9c8980',1,1,128,2);
   r(ink,32,5,66,17);r('#753e3f',34,6,62,13);r(brass,34,18,62,1)
  });
  text('GINÁSIO',x,41,ivory,1,'c');
  for(const k of [-48,48])light(x+k,74,22,'#ff8e4a',.4)
 }
 function schoolGate(){
  piece('meiryo',1310,14,150,120,(r,line)=>{
   r(ink,23,21,104,89);r('#a7aebe',27,25,96,78);
   // Fachada interna e caminho arborizado, vistos entre as grades recolhidas.
   r('#e1ccad',39,40,72,42);
   for(const y of [42,55,68]){
    r('#695e61',39,y,72,2);
    for(let x=42;x<109;x+=9){r(steel,x,y+3,7,8);r('#a5bdca',x+1,y+4,5,5)}
   }
   r(ink,67,69,16,16);r('#82634f',69,71,12,14);
   for(let j=0;j<27;j++){
    const k=Math.min(48,9+j*2);
    r(j%6?'#c0ae9a':'#94877f',75-k,83+j,2*k,1)
   }
   for(const m of [-1,1]){
    const a=75+m*36;
    r('#58424a',a-3,49,6,43);
    for(let i=0;i<63;i++){
     const dx=(i*29%37)-18,dy=(i*17%31)-15;
     if(dx*dx+dy*dy>311)continue;
     r(['#39505b','#597968','#85a171','#90ad75'][i%4],a+dx-4,47+dy,9,7)
    }
    for(let i=0;i<5;i++){
     const x=75+m*(34+3*i);r(ink,x,38,2,72);r(rim,x,40,1,68)
    }
    for(const y of [45,93,105])r(steel,75+m*40-7,y,16,3);
    const p=75+m*55;
    r(ink,p-10,17,20,96);r('#837673',p-8,18,16,93);
    for(let i=0;i<11;i++){r('#564e57',p-8,25+i*8,16,1);r('#c1aea0',p-7,26+i*8,13,1)}
    r(ink,p-6,34,12,23);r(brass,p-4,36,8,18);r(ivory,p-3,38,6,14);
    r(ink,p-12,104,24,10);r(steel,p-11,105,22,6)
   }
   for(let i=0;i<5;i++){
    r(ink,i*3,14-i*3,150-i*6,4);
    r(steel,i*3,14-i*3,150-i*6,2)
   }
   r(ink,22,16,106,10);r('#65463e',23,17,104,6);r(ink,40,9,70,17);r('#324558',42,10,66,14);
   r(brass,43,11,64,1);r(brass,43,22,64,1);
   r(steel,30,109,90,3);r(rim,30,109,90,1)
  });
  text('COLÉGIO MEIRYO',1385,29,ivory,1,'c');
  for(const x of [1330,1440])light(x,60,18,'#ffbb66',.26)
 }
 function dogenWalk(w){
  piece('dogenWalk',0,207,w,34,(r)=>{
   r(ink,0,0,w,34);
   for(let x=0;x<w;x+=16){
    r('#a2a1a8',x,1,15,2);
    for(let j=0;j<3;j++){
     const a=x-(j%2)*8;
     r((x/16+j)%3?'#6a6a78':'#797985',a,4+j*9,15,8);
     r('#8d8e96',a,4+j*9,15,1)
    }
   }
   for(let i=0;i<w-150;i+=120){
    for(let a=i;a<i+93;a+=30){r(ink,a,17,4,16);r('#788291',a+1,18,2,12);r('#dab17a',a+1,19,2,2)}
    r(ink,i,20,94,4);r(rim,i,20,94,1)
   }
  })
 }
 function utilities(sc){
  for(const [i,v] of sc.valves.entries()){
   const closed=shibuya()['valve'+i];
   piece('registro'+closed,v.x-11,43,72,64,(r,line)=>{
    r(ink,8,0,7,56);r('#928385',9,0,4,54);r('#e0bca2',9,0,1,53);
    r(ink,8,53,65,7);r('#84727a',10,54,62,4);r('#c99e80',10,54,62,1);
    for(const i of [15,40,64])r(steel,i,52,4,9);
    for(let s=9;s>=6;s--){
     const c=s===9?ink:closed?'#7c8891':s===8?'#ffad66':'#ca442c';
     for(let j=0;j<40;j++)r(c,10+s*Math.sin(j*.16),41+s*Math.cos(j*.16),2,2)
    }
    for(const k of [-1,1])line(closed?steel:'#cf5739',5,42+k*5,16,42-k*5,2);
    r(ink,9,40,5,5);r('#e7bc93',10,41,3,3)
   })
  }
  const item=sc.ints.find(i=>i.item);
  if(!item.off)piece('aid',item.x-13,68,26,26,r=>{
   r(ink,0,0,26,26);r('#b6957b',1,1,24,22);r('#f5e4c2',2,2,21,19);
   r('#bf3132',10,4,5,15);r('#bf3132',5,9,15,5)
  })
 }
 function draw(sc){
  switch(G.name){
   case 'dogen':
    piece('shrine',641,42,51,89,(r,line)=>{
     r(ink,5,13,40,73);r('#655065',9,18,32,65);
     for(let j=0;j<10;j++){r('#c6ac99',10-j,40+j*5,30+2*j,2);r('#866e72',10-j,42+j*5,30+2*j,2)}
     for(const a of [4,41]){r(ink,a,6,7,72);r('#a63d3a',a+1,7,4,66)}
     r(ink,0,1,51,8);r('#ae4641',1,6,49,4);r('#7c3434',2,12,46,5);
     r('#432237',8,8,35,13)
    });text('SANTUÁRIO',666,54,'#ffda85',1,'c');
    dogenWalk(sc.mapW);shop(392,121,true);arcadeGate(C1WAY.dogen[0],130);sidewalk(sc.mapW,226,true);break;
   case 'street':
    schoolGate();shop(486,118,false);arcadeGate(C1WAY.street[0],121);sidewalk(0,256,false);break;
   case 'scramble':
    sidewalk(0,410,false);sidewalk(sc.mapW,120,true);break;
   case 'arcade':
    for(const [way,name] of [[C1WAY.arcWest,'BAIRRO'],[C1WAY.stair,'SANTUÁRIO'],[C1WAY.arcEast,'CAFÉ']]){
     sill(way[0],287);text(name,way[0],276,ivory,1,'c')
    }break;
   case 'school':sill(860,256);text('ALA B',860,243,ivory,1,'c');sill(65,256);text('TÉRREO',65,243,ivory,1,'c');side(sc,181,true,'TERRAÇO','outside');break;
   case 'room':sill(sc.mapW/2,sc.mapH);break;
   case 'classroom':
    sill(210,300);
    side(sc,176,true,sc.blackout?'ALA B':'');
    if(sc.blackout)light(45,45,60,'#ffde75',.42);
    else piece('closed',sc.mapW-15,127,15,68,r=>{
     r(ink,0,0,15,68);r('#795041',2,2,13,62);r('#392c3a',4,5,10,24);
     r('#9c9a93',5,7,8,19);r(brass,3,38,4,3)
    })
    break;
   case 'corridor':
    north(141,'VIA 2-B');side(sc,180,false,'ALA B');side(sc,180,true,'ALA B');break;
   case 'schoolLoop':
    if(sc.room==='ala_b'){
     north(561,'TÉRREO');north(921,'TERRAÇO');north(781,'PÁTIO',true);side(sc,180,false,'2-A');side(sc,180,true,'RETORNO');side(sc,230,false,'2-B');utilities(sc)
    }else if(sc.room==='sala_2b'){
     sill(210,300);side(sc,176,true,'ALA B');
     const list=sc.ints.find(i=>i.item);
     if(!list.off)piece('list',list.x-7,list.y-16,14,18,r=>{
      r(ink,0,0,14,18);r('#f1dab0',1,1,12,16);r(steel,4,0,6,3);
      for(let i=0;i<4;i++){r('#956f65',3,5+i*3,7,1);r('#bd4b37',10,5+i*3,1,1)}
     })
    }else{side(sc,227,false,'SAGUÃO');sill(428,330);text('ALA B',428,315,ivory,1,'c');gym(C1WAY.gym[0])}
  }
 }
 return Object.assign(draw,{side,sill,gym,north})
})();
