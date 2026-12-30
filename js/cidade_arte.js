/* Shibuya · a planta dos exteriores define também o piso de colisões, as portas e o guia. */
const CidadeArte=(()=>{
 const sheets={"bairro":{"home":[2,2,213,191],"apt":[219,2,246,215],"blue":[469,2,209,186],"shop":[2,221,223,190],"cafe":[229,221,217,198],"noodle":[450,221,213,182],"music":[2,423,196,182],"book":[202,423,197,185],"clinic":[403,423,202,180]},"marcos":{"school":[2,2,398,270],"station":[404,2,370,234],"shrine":[778,2,274,194],"cinema":[2,276,218,254],"gallery":[224,276,247,232],"tower":[475,276,186,249],"pink":[665,276,156,144],"green":[825,276,158,143],"sakura":[2,534,152,131]},"rua":{"vending":[2,2,33,46],"bench":[39,2,59,30],"bike":[102,2,61,34],"shelter":[167,2,119,88],"shrub":[290,2,53,30],"rock":[347,2,61,38],"lamp":[2,94,53,90],"stone":[59,94,39,51],"torii":[102,94,149,129],"fountain":[255,94,100,90],"table":[359,94,65,67],"stand":[2,227,76,68],"train":[82,227,163,66],"bus":[249,227,143,64],"taxi":[2,299,94,43],"boat":[100,299,110,42]}};
 const width=1900,height=2200,steps=[202,470,1224,1570,1798],bridges=[[470,88],[920,192],[1570,88]];
 const {round:R,abs,sin,cos,PI,sqrt}=Math,ink='#282335';
 const sprites={};let ready;
 function load(){
  if(!ready)ready=Promise.all(Object.entries(sheets).map(([key,rects])=>new Promise((resolve,reject)=>{
   const src=new Image();
   // O CDN pode redirecionar os atlas para outro domínio. O pós-processamento lê o canvas.
   src.crossOrigin='anonymous';
   src.onload=()=>{
    for(const [id,[x,y,w,h]] of Object.entries(rects)){
     const [sprite,g]=mkC(w,h);g.drawImage(src,x,y,w,h,0,0,w,h);sprites[id]=sprite
    }
    resolve()
   };
   src.onerror=()=>reject(Error('Falha ao abrir '+key));
   src.src='assets/shibuya/'+key+'.webp'
  }))).catch(e=>{ready=null;throw e});
  return ready
 }
 function build(){
  const [bg,g]=mkC(width,height),W=width,H=height,random=prng(21036),rand=n=>Math.floor(random()*n);
  const boats=[],buildings=[],props=[],solids=[],doors=[],lights=[],flowers=[],points=[],stairs=[];
  g.imageSmoothingEnabled=false;
  const b=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(R(x),R(y),R(w),R(h))};
  function line(x,y,X,Y,c,n=1){
   const m=Math.max(abs(X-x),abs(Y-y))||1;
   for(let i=0;i<=m;i++)b(x+i*(X-x)/m,y+i*(Y-y)/m,n,n,c)
  }
  function oval(x,y,w,h,c){
   for(let j=-h;j<=h;j++){const r=R(w*sqrt(1-(j/(h+.1))**2));b(x-r,y+j,r*2+1,1,c)}
  }
  function fade(x,y,w,h,...colors){
   const c=g.createLinearGradient(0,y,0,y+h);colors.forEach((s,i)=>c.addColorStop(i/(colors.length-1),s));b(x,y,w,h,c)
  }
  function solid(x,y,w,h){if(w>0&&h>0)solids.push({x:R(x),y:R(y),w:R(w),h:R(h)})}
  function shadow(x,y,w,h){
   oval(x+5,y-2,w+5,h+3,'#36264929');oval(x+2,y-1,w+2,h,'#24183145');oval(x,y-1,R(w*.78),Math.max(1,h-2),'#281c3457')
  }
  function point(id,name,x,y,group){points.push({id,name,x:R(x),y:R(y),group})}
  function prop(key,x,y,scale=1,w=0,h=0){
   const img=sprites[key],sw=R(img.width*scale),sh=R(img.height*scale);
   props.push({key,img,px:R(x-sw*.5),py:y-sh,sw,sh,x,y});
   if(w)solid(x-w/2,y-h,w,h)
  }
  function tile(w,h,palette,mortar,shine){
   const [c,p]=mkC(w*8,h*10);p.fillStyle=mortar;p.fillRect(0,0,c.width,c.height);
   for(let j=0;j<10;j++)for(let i=-1;i<8;i++){
    const x=i*w+(j%2?w/2:0),y=j*h;
    p.fillStyle=palette[rand(palette.length)];p.fillRect(x+1,y+1,w-1,h-1);
    p.fillStyle=shine;p.fillRect(x+1,y+1,w-1,1);p.fillRect(x+1,y+2,1,h-2);
    for(let k=0;k<w*h/28;k++){
     p.fillStyle=k%2?'#412b5215':'#ffe6c529';p.fillRect(x+2+rand(w-5),y+2+rand(h-3),1+rand(3),1)
    }
   }
   return g.createPattern(c,'repeat')
  }
  const stone=tile(24,14,['#bfaa9f','#bba59c','#b9a09b','#c5afa0','#b39d99'],'#9d8688','#e5c7b1');
  const grey=tile(18,12,['#9692a3','#8b899d','#928da2','#9893a5','#9d9aab'],'#746e86','#ada8b4');
  const brick=tile(16,8,['#bd7464','#bf7e6f','#c78c73','#b67b6f','#cc9279'],'#955e60','#e8af8b');
  const deck=tile(52,7,['#ad7156','#be815b','#bf8668','#a46850'],'#714654','#de9f6d');
  const slate=tile(28,16,['#757184','#6c697c','#746f7f','#827889'],'#534f65','#a89aa1');
  const blocks=tile(24,10,['#887784','#817180','#7c697b','#8d7581'],'#544055','#b89895');
  function grain(base,colors){
   const [c,p]=mkC(186,163);p.fillStyle=base;p.fillRect(0,0,186,163);
   for(let i=0;i<9700;i++){p.fillStyle=colors[rand(colors.length)];p.fillRect(rand(186),rand(163),1+rand(4),1+rand(2))}
   return g.createPattern(c,'repeat')
  }
  const road=grain('#53526a',['#fff2d310','#251d3c1a']),lawn=grain('#739456',['#b4c96477','#42694a88','#749a5377','#efd96c77','#4a795555']);
  function curb(x,y,w,v=1){
   b(x,y,w,v*5,'#484055');b(x,y,w,v*3,'#d3bdac');b(x,y,w,v,'#f7d9ba');
   for(let i=0;i<w;i+=21)b(x+i,y,1,v*3,'#837786')
  }
  function rail(x,X,y,h=20,stop=true){
   b(x,y-2,X-x,4,'#443849');b(x,y-2,X-x,1,'#c8b5a0');
   for(let k=x;k<=X;k+=7){b(k,y-h,2,h,ink);b(k,y-h,1,h-3,'#48526a')}
   for(const d of [h,6]){b(x,y-d,X-x,4,ink);b(x,y-d,X-x,2,'#918a91')}
   for(let k=x;k<=X;k+=42){
    b(k-2,y-h-3,5,h+5,ink);b(k-1,y-h-2,2,h+2,'#48526a');
    b(k-3,y-h-4,7,3,'#272138');b(k-2,y-h-4,5,1,'#e2b47a')
   }
   if(stop)solid(x-1,y-5,X-x+2,7)
  }
  function tactile(x,y,n,vert=false){
   for(let t=0;t<n;t+=7){
    const a=x+(vert?0:t),d=y+(vert?t:0);
    b(a,d,7,7,'#a97750');b(a,d,6,6,'#eeb75e');b(a,d,6,1,'#ffda85');
    for(let i=1;i<6;i+=2)b(a+(vert?i:1),d+(vert?1:i),vert?1:4,vert?4:1,'#bd8540')
   }
  }
  function plaque(x,y,s,w=64,tint='#245866'){
   b(x-w/2,y-6,w,14,ink);b(x-w/2+1,y-5,w-2,11,tint);b(x-w/2+1,y-5,w-2,1,'#e5b784');
   const old=ctx;ctx=g;text(s,R(x),R(y-2),'#ffedc5',1,'c');ctx=old
  }
  function post(x,y,label,colour){
   b(x-2,y-39,5,39,ink);b(x-1,y-38,2,36,'#b8a49b');b(x-4,y-3,9,4,ink);
   plaque(x,y-34,label,Math.max(44,textW(label,1)+10),colour);solid(x-3,y-6,6,7)
  }
  function tree(x,y,type='green',s=1){
   const offset=type==='sakura'?R(.255*s*sprites[type].width):0;
   shadow(x+5,y-3,R(44*s),R(12*s));prop(type,x+offset,y,s);solid(x-10*s,y-13*s,21*s,12*s);
   if(type!=='green'){
    flowers.push({x,y});
    for(let i=0;i<135;i++){
     const a=random()*2*PI,r=rand(59)+7;
     b(x+cos(a)*r,y-4+sin(a)*r*.42,rand(3)+1,1+rand(2),i%4?'#ffbec4bd':'#fff0dce0')
    }
   }
  }
  function bush(x,y,s=1,key='shrub'){
   shadow(x,y,R(22*s),6);prop(key,x,y,s,41*s,14*s)
  }
  function obj(id,x,y,s=1){
   const [w,h]={vending:[31,16],bench:[54,13],bike:[51,11],shelter:[109,22],lamp:[10,8],stone:[21,11],table:[52,21],stand:[66,24],taxi:[84,17],bus:[134,20],fountain:[94,34]}[id];
   shadow(x,y,R(w*s*.57),R(h*s*.52));
   if(id==='lamp')for(const side of [-1,1])lights.push([R(x+16*side*s),R(y-68*s),18]);
   if(id==='stone'||id==='vending')lights.push([x,y-29*s,23]);prop(id,x,y,s,w*s,h*s)
  }
  function bed(x,y,w,h){
   b(x-3,y-3,w+6,h+8,'#766063');b(x-2,y-3,w+4,h+3,'#e6be93');b(x,y,w,h,lawn);
   for(let i=0;i<w*h/54;i++)b(x+rand(w),y+rand(h),2,2,i%4?'#f3cb85':'#ffe1c4')
  }
  function house(id,key,x,y,name,group,style,dx=0){
   const im=sprites[key],w=im.width,h=im.height,X=x-R(w/2),Y=y-h,d=x+dx;
   buildings.push({id,img:im,x:X,y:Y,w,h,d});
   // A saliência da fachada projeta uma sombra curta sobre a calçada.
   for(let j=0;j<26;j++)b(X+R(j*1.28),y+j,w,1,j<18?'#241c422b':'#1d21451b');
   b(X-5,y-5,w+10,11,'#634d5c');b(X-5,y-6,w+10,9,slate);
   for(let j=0;j<17;j++)b(X+j,y+j-6,w,1,'#2b1b3938');
   g.drawImage(im,X,Y);solid(X+1,Y+6,w-2,h-5);
   for(let i=0;i<3;i++){
    b(d-24-i*2,y-3+i*4,48+i*4,4,'#614c56');b(d-24-i*2,y-3+i*4,48+i*4,3,i===2?'#b9a299':'#d2bda4');
    b(d-24-i*2,y-3+i*4,48+i*4,1,'#ffe4bc')
   }
   point(id,name,d,y+23,group);
   if(style){doors.push({id,x:d,y:y+9,style,name,land:y+28});lights.push([d,y-8,26])}
  }
  // Os vãos dos degraus e da ponte são subtraídos do muro e da colisão juntos.
  function wall(left,right,y,h,openings){
   const xs=[left,...openings.flatMap(([x,w])=>[x-w/2,x+w/2]),right];
   for(let i=0;i<xs.length;i+=2){
    const x=xs[i],end=xs[i+1],w=end-x;
    b(x,y,w,h,blocks);fade(x,y,w,h,'#2c22403b','#221a3d85');
    for(let u=x+12;u<end-19;u+=71){
     b(u,y,7,h,'#453a526d');b(u+1,y,2,h-1,'#bfa09145');
     for(let j=0;j<36;j++)b(u+rand(25)-8,y+rand(15),2+rand(5),2,['#505c42','#618143','#76944c','#b5b955'][rand(4)])
    }
    curb(x,y,w);b(x,y+h-3,w,5,'#48374e');b(x,y+h,w,2,'#ad8a7c');
    fade(x,y+h+2,w,13,'#2d1f475b','#261b3800');rail(x,end,y,20,false);solid(x,y-3,w,h+5)
   }
  }
  function stair(x,y,w,h){
   stairs.push({x,y,w,h});const a=x-w/2;
   b(a,y-4,w,h+9,'#5e4a54');
   for(let i=0;i<h/5;i++){
    const t=y+i*5;b(a,t,w,5,'#655467');b(a,t,w,3,i%2?'#bba89e':'#c6b1a0');b(a,t+2,w,1,'#ecd4b6');
    for(let j=0;j<6;j++)b(a+rand(w-8),t,rand(6)+1,1,'#83717888');
    for(let j=15*(i%2)+9;j<w;j+=30)b(a+j,t,1,3,'#715b6f8a')
   }
   for(const side of [-1,1]){
    const X=x+side*(w/2-3);
    b(X-5,y-2,10,h+6,'#3d3348');b(X-4,y,8,h+3,'#9c8183');b(X-3,y,2,h+3,'#e1b893');
    for(let k=y;k<=y+h;k+=h/3){b(X-2,k-18,5,20,ink);b(X-1,k-18,2,19,'#b99b83')}
    b(X-2,y-21,5,h+4,'#24243a');b(X-1,y-21,2,h+2,'#d6a26b');
    for(const Y of [y-1,y+h]){
     b(X-5,Y-21,11,21,'#493a50');b(X-4,Y-20,7,19,'#846862');b(X-6,Y-25,13,6,ink);b(X-5,Y-24,11,3,'#ffda86');lights.push([X,Y-22,15])
    }
    solid(X-5,y-4,10,h+9)
   }
  }
  function avenue(y,h,main){
   b(0,y,W,h,road);
   for(const side of [0,1]){
    const Y=side?y+h:y,d=side?-1:1;curb(0,Y,W,d);
    for(let x=24;x<W;x+=127){
     b(x,Y+d*5,22,7*d,'#383442');
     for(let i=2;i<21;i+=3)b(x+i,Y+d*6,1,5*d,'#817989')
    }
    b(0,Y+d*12,W,2,'#dfd1bb');b(0,Y+d*16,W,1,'#897e8c')
   }
   for(let x=0;x<W;x+=42){b(x,y+h/2,24,2,'#f9d78e');if(main)b(x,y+h/2+5,24,1,'#e3b979')}
   b(800,main?y:y+5,240,h-5,road);
   for(const x of [110,470,main?1224:1388,1740,800,1040]){
    for(let k=0;k<h-18;k+=10)b(x-20,y+k+10,42,6,'#eae1d5');
    for(const d of [-1,1]){b(x-23,y+(d<0?-4:h),47,6,'#c79976');tactile(x-17,y+(d<0?-11:h+5),35)}
   }
   if(main)for(const s of [-1,1])for(let i=-8;i<=8;i++){
    for(let t=-13;t<=13;t++)b(920+i*10+R(t*.7),y+h/2+s*i*7-t*s,6,1,'#eee5d9')
   }
   for(let i=0;i<3000;i++)b(rand(W),y+rand(h),rand(4)+1,1,i%2?'#2117391f':'#fff1d520');
   for(let x=35;x<1890;x+=213){
    oval(x,y+28,9,6,'#333246');oval(x,y+27,8,5,'#8b8490');oval(x,y+27,7,4,'#47465b');
    for(let j=0;j<5;j++)b(x-4+j*2,y+24,1,7,'#696377')
   }
  }
  function paving(){
   b(0,0,W,H,stone);b(0,0,W,340,lawn);b(0,319,W,120,grey);b(0,420,811,238,brick);
   b(0,800,W,402,grey);b(46,841,734,316,brick);b(1042,817,850,329,lawn);b(1050,842,421,315,brick);
   b(0,1353,W,89,grey);b(0,1492,W,86,deck);b(0,1734,W,93,deck);b(0,1880,W,320,grey);
   b(848,730,144,550,road);
   for(let j=786;j<1196;j+=40)b(919,j,3,24,'#efc47f');
   for(const x of [848,988]){
    b(x,788,6,425,'#443648');b(x,788,4,425,'#dac3ae');
    for(let k=792;k<1210;k+=26)b(x,k,4,1,'#8a7a89');b(x===848?860:980,789,2,424,'#f6e7ce')
   }
   avenue(692,96,false);avenue(1210,138,true);
   for(const y of [666,1181,1371]){tactile(0,y,810);tactile(1012,y,887)}
   for(const x of [823,1010])tactile(x,820,356,true);
   for(const y of [655,808,1178,1373])for(const x of [767,1059]){
    const a=y===655||y===1373;
    b(x-3,y-48,6,47,'#393448');b(x-2,y-47,2,46,'#a09598');b(x-8,y-57,17,24,ink);b(x-6,y-56,13,21,'#3b3d50');
    oval(x,y-50,4,4,a?'#ff7267':'#734554');oval(x,y-40,4,4,a?'#3c665a':'#86f3b4');solid(x-4,y-8,9,8)
   }
   for(const y of [822,1156])for(let x=858;x<986;x+=10)b(x,y,6,32,'#eee4d0');
   for(const y of [877,1119])for(const x of [878,962]){
    const v=x===878?1:-1;b(x-2,y-13,5,26,'#e5dbc6');
    for(let j=0;j<=8;j++)b(x-j,y+v*(12-j*1.4),j*2+1,2,'#efe4cd')
   }
  }
  function north(){
   b(0,0,W,85,'#345151');
   for(let x=-32;x<1940;x+=51)g.drawImage(sprites[x%3?'green':'pink'],x-92,rand(51)-89,177,160);
   solid(0,0,W,72);b(54,90,512,215,grey);b(60,97,497,207,stone);
   house('apt','apt',231,257,'Apartamento de Hakkai',0,'apt');
   house('vizinha','blue',478,248,'Casa das glicínias',0,null,-18);
   for(const x of [65,362,567]){
    bed(x-19,145,38,117);tree(x,217,x===362?'green':'pink',.83);bush(x,263,.92)
   }
   for(const x of [38,396,551])tree(x,325,x===396?'pink':'green',.83);
   b(171,303,121,22,stone);b(432,303,87,22,stone);rail(0,163,322);rail(298,426,322);rail(524,576,322);
   obj('bike',133,286);obj('vending',328,278);obj('lamp',172,322);
   obj('bench',461,411);post(286,306,'DOGENZAKA');b(0,359,622,43,slate);
   for(let x=0;x<618;x+=30)b(x,378,15,2,'#e4c8a997');
   for(const x of [202,216,230,244,258])b(x,362,8,37,'#dcd4c8');
   b(603,83,529,230,lawn);b(688,87,319,190,slate);b(765,235,152,174,slate);b(790,385,128,92,slate);
   b(782,415,260,232,slate);
   for(let k=0;k<3;k++)b(698+k*2,232+6*k,286-k*4,5,'#c7aa91');
   house('shrine','shrine',841,230,'Santuário',0,'shrine');
   wall(590,1130,303,55,[[841,110]]);stair(841,303,110,55);
   solid(586,71,10,235);solid(1125,71,12,235);
   for(const s of [-1,1]){
    obj('stone',841+s*78,289);obj('stone',841+s*74,383,.78);
    for(const k of [125,199,268,347]){
     const X=841+s*(186+rand(43));
     tree(X,k,k===199?'pink':'green',.79+random()*.24);bush(X+12,k+16,.92,k===268?'rock':'shrub')
    }
    solid(841+s*45-10,279,20,14)
   }
   prop('torii',841,291);point('torii','Torii e escadaria',841,379,0);
   for(const x of [646,690,738,992,1047,1114])bush(x,381,.86,'rock');
   b(1148,80,701,456,stone);b(1159,94,680,228,grey);
   for(let d=0;d<3;d++){b(1248+d*4,269+6*d,444-d*8,6,'#7e6570');b(1248+d*4,269+6*d,444-d*8,3,'#cfb499')}
   house('school','school',1470,270,'Colégio Meiryo',1,'school',4);
   for(const x of [1207,1743]){
    bed(x-38,167,76,144);tree(x+2,194,'green');tree(x,286,'pink',1.15);bush(x-14,301);bush(x+21,304,1,'rock')
   }
   b(1594,332,219,158,'#62797a');b(1600,337,207,148,'#b27b65');
   for(const y of [341,477])b(1604,y,198,2,'#f3d8b4');for(const x of [1604,1702,1800])b(x,341,2,136,'#ffd9b1');
   for(const x of [1604,1800]){
    const d=x===1604?1:-1;oval(x+39*d,411,27,23,'#f1d5b3');oval(x+39*d,411,25,21,'#aa7569');
    b(x,389,39*d,44,'#dfb28e');b(x+d,391,35*d,40,'#907078');
    b(x-2,371,5,40,'#43364b');b(x-5,363,11,19,ink);b(x-3,365,6,14,'#f7dcc8');
    oval(x+d*7,377,7,4,'#a34243');oval(x+d*7,377,5,2,'#dbab81');solid(x-3,403,7,10)
   }
   oval(1702,410,25,21,'#ffe4c2');oval(1702,410,23,19,'#b77967');point('quadra','Quadra esportiva',1702,414,1);
   for(const x of [1162,1843]){
    if(x===1162){solid(x,68,6,310);solid(x,452,6,89)}else solid(x,68,6,474);
    for(let y=95;y<546;y+=7)if(x>1800||y<378||y>451){b(x,y-8,8,9,ink);b(x+1,y-8,5,7,'#938493')}
   }
   obj('bike',1250,352,1.1);obj('vending',1308,349);obj('bench',1232,475);obj('bench',1313,475);
   for(const x of [1200,1335,1552,1817])bush(x,524,.92);
   for(let i=0;i<5;i++)oval(1459,418,105-i*12,71-i*8,[slate,stone,brick,grey,stone][i]);
   obj('fountain',1459,431);point('fonte','Fonte do pátio',1459,458,1);
   for(const x of [1349,1566])obj('lamp',x,483,.88);
   rail(1158,1412,542,35);rail(1510,1847,542,35);
   for(const x of [1400,1520]){
    b(x-12,479,24,67,'#513748');b(x-11,480,19,62,blocks);b(x-16,475,32,6,'#34263a');b(x-14,476,27,3,'#efd098');solid(x-11,528,22,18)
   }
   plaque(1341,519,'MEIRYO',76);point('portao','Portão de Meiryo',1460,565,1);
   point('lateral','Entrada do jardim',1165,419,1);
   for(const x of [1123,1837])tree(x,565,'pink',.95);
   obj('bike',1734,571);obj('shelter',1587,622);point('onibus','Parada de ônibus',1587,647,1);
   for(const x of [1170,1272,1366,1776]){bed(x-33,584,66,39);tree(x,617,x>1200?'sakura':'green',.88);bush(x-8,622,.85)}
   obj('bus',1587,727);obj('lamp',1494,665);post(1430,627,'MEIRYO','#393866')
  }
  function shops(){
   house('clinic','clinic',166,614,'Clínica',2,'clinic');
   house('konbini','shop',421,615,'Konbini',2,'konbini');
   house('book','book',672,614,'Livraria',2,'book',-3);
   obj('vending',292,622);obj('bike',552,648);
   for(const x of [24,312,613,1088,1482,1852])obj('lamp',x,670,.9);
   tree(34,612,'green',.92);bush(48,623,.82);tree(804,608,'pink',.81);bush(797,608,.8);
   for(const x of [847,991]){bed(x-17,451,34,95);tree(x,504,x===847?'pink':'green',.72);bush(x,541,.75)}
   for(const x of [858,983])obj('bench',x,605,.94);
   point('praca','Praça das cerejeiras',915,575,2);
   post(1080,452,'MEIRYO','#57527c');post(575,397,'SANTUÁRIO','#934840');
   for(const x of [171,673,1136,1318,1661]){bush(x,807,.9);obj('lamp',x+34,810,.83)}
   house('cinema','cinema',174,1092,'Cinema',2,'cinema',5);
   house('gallery','gallery',439,1088,'Galeria coberta',2,'gallery');
   house('music','music',701,1090,'Loja de discos',2,'music');
   obj('vending',289,1133);obj('vending',591,1133);
   for(const x of [38,795])tree(x,1110,'green',.9);
   for(let k=0;k<15;k++){
    const x=94+k*46;b(x,1104,46,63,'#32203b17');line(x,1108,x+12,1167,'#3b2e4952',2);
    for(let j=0;j<3;j++)b(x+5,1118+j*21,37,2,'#fff2bc32')
   }
   // A marquise projeta sombra sobre as vitrines. Só a sapata de cada pilar ocupa o chão.
   const [col,cg]=mkC(15,125);
   for(const [l,t,w,h,c] of [[3,0,9,124,ink],[5,0,4,124,'#336565'],[6,0,1,121,'#89b5a4'],[0,117,15,8,ink],[1,118,12,3,'#d29868']]){
    cg.fillStyle=c;cg.fillRect(l,t,w,h)
   }
   for(const x of [90,247,325,554,637,773]){
    shadow(x,1162,9,4);solid(x-6,1153,13,10);
    props.push({key:'pillar',img:col,x,y:1162,px:x-7,py:1037,sw:15,sh:125})
   }
   fade(84,1056,721,31,'#2518349e','#25183400');
   for(let i=0;i<30;i++){
    const x=84+i*24;b(x,1027,24,28,'#263545ed');b(x+1,1029,21,22,'#71a4a7cc');b(x+2,1029,18,3,'#c3cbbb');
    line(x+9,1033,x+3,1047,'#edf1cc91',3);b(x+1,1050,21,3,'#366569')
   }
   b(84,1054,721,3,'#79514b');plaque(439,1048,'GALERIA',84);
   for(const x of [140,221,342,538,665,727]){
    b(x-2,1057,4,7,ink);oval(x,1067,5,7,'#b84042');b(x-2,1061,4,12,'#ff9975');lights.push([x,1067,19])
   }
   obj('taxi',344,1246);obj('bike',62,1188);point('crossing','Cruzamento de Shibuya',920,1279,2);
   house('cafe','cafe',1167,1056,'Café da esquina',2,'cafe',5);
   house('ramen','noodle',1390,1057,'Casa de lámen',2,'noodle');
   for(const x of [1085,1158,1260])obj('table',x,1145,.9);
   obj('stand',1458,1150,.88);obj('vending',1317,1103);
   for(const x of [1450,1684,1870])obj('lamp',x,1182,.83);
   obj('bench',1630,1174);obj('taxi',1475,1325,.96);
   post(1317,1171,'CAFÉ');post(727,1175,'CENTRO','#764067')
  }
  function water(x,y,w,h,small=false){
   fade(x,y,w,h,'#193945','#23576a','#3a8791','#50a9ac','#70bfb4','#387f8a');
   for(let i=0;i<w*h/20;i++){
    b(x+rand(w),y+rand(h),rand(18)+2,1+rand(2),['#c4eee749','#94dddb38','#29668155','#193c5b30','#98eacf36'][rand(5)])
   }
   for(let i=0;i<w/5;i++){
    const X=x+rand(w),Y=y+rand(h),l=rand(19)+4;
    b(X,Y,l,1,'#c9f3d878');b(X+6,Y+2,rand(l),1,'#eeffde4a')
   }
   if(!small)for(let k=0;k<21;k++){
    const X=rand(w),l=30+rand(115),c=rand(2)?'#223f623b':'#ed99a835';
    for(let d=0;d<l;d+=2)b(X+rand(14)+d*.34,y+d,7+rand(33),2,c)
   }
  }
  function park(){
   const x=1690,y=978;
   for(const d of [0,1,2])oval(x,y,170-d*13,132-d*12,[stone,'#758e56','#514c5e'][d]);
   const coast=new Path2D();
   for(let j=-103;j<=103;j++){
    const r=R(138*sqrt(1-(j/104)**2)+3*sin(j*.087));coast.rect(x-r,y+j,2*r,1);
    if(r>19){solid(x-r,y+j,r-19,1);solid(x+19,y+j,r-19,1)}
   }
   g.save();g.clip(coast);water(x-150,y-109,310,225,true);
   for(let i=0;i<48;i++){
    const X=x-120+rand(240),Y=y-98+rand(196);oval(X,Y,5,3,'#205960');oval(X,Y-1,4,2,'#99b846');
    if(i%5===0)oval(X,Y-3,2,2,'#fbafbf')
   }
   g.restore();
   for(let i=0;i<58;i++){
    const a=i*PI/29,X=x+cos(a)*143,Y=y+sin(a)*107;if(abs(X-x)<28)continue;
    oval(X,Y,10+rand(7),7,'#364551');oval(X,Y-3,11,6,'#747471');oval(X,Y-5,8,3,'#a59e82')
   }
   bridge(x,867,1089,54,0);point('park','Jardim das carpas',1690,988,3);
   for(const [X,Y] of [[1540,887],[1820,903],[1545,1063],[1830,1089],[1731,877],[1608,1098]]){
    bush(X,Y,1.04,'rock');bush(X+27,Y+8,.77)
   }
   for(const [X,Y] of [[1544,880],[1840,967],[1785,1125],[1512,1085]])tree(X,Y,X>1700?'sakura':'pink',.81);
   obj('stone',1650,1084);obj('stone',1728,900);obj('bench',1582,1140);obj('bike',1827,1176)
  }
  function bridge(x,top,bottom,w,kind){
   const a=x-w/2,e=x+w/2,h=bottom-top,red=kind===1,marble=kind===2;
   const dark=marble?'#474153':red?'#672337':'#4b3441',beam=marble?'#96868a':red?'#c04436':'#99604a';
   b(a-6,top,w+12,h,dark);b(a-1,top,w+2,h,marble?stone:deck);
   if(marble){
    b(a+16,top,w-32,h,slate);b(a+27,top,w-54,h,grey);
    for(let j=top+2;j<bottom-3;j+=12)for(const X of [a+19,e-24]){
     b(X,j,5,5,'#bb9162');b(X+1,j+1,3,3,'#f6cf88')
    }
    for(let i=0;i<3;i++){
     const Y=top+80+i*84;oval(x,Y,29,21,'#726a7c');oval(x,Y,26,18,'#b59278');oval(x,Y,24,16,slate);
     for(let j=0;j<8;j++){const u=PI*j/4;line(x+cos(u)*4,Y+sin(u)*3,x+cos(u)*18,Y+sin(u)*13,'#eacc9b',2)}
    }
   }else{
    for(let j=top;j<bottom-2;j+=7){
     b(a+6,j,w-12,2,'#f8bd8765');b(a+7,j+2,2,2,'#432239');b(e-9,j+2,2,2,'#432239')
    }
    fade(a+3,top,w-6,h,'#40263a4a','#ffe88824','#27173e55')
   }
   for(const X of [a,e]){
    b(X-5,top,12,h,dark);b(X-3,top,7,h,beam);solid(X-6,top-1,12,h+2);
    const n=Math.ceil(h/53);
    for(let i=0;i<=n;i++){
     const Y=R(top+h*i/n);b(X-6,Y-20,13,21,dark);b(X-4,Y-19,9,18,beam);b(X-3,Y-18,2,15,'#ffcb8d');
     b(X-7,Y-23,15,5,ink);b(X-5,Y-22,11,3,'#daa867');
     if(!i||i===n||marble&&i===3){
      b(X-5,Y-35,11,13,ink);b(X-4,Y-34,9,11,'#ffbd57');b(X-2,Y-33,5,8,'#fff4cd');
      b(X-7,Y-36,15,2,ink);b(X-4,Y-39,9,3,ink);lights.push([X,Y-28,23])
     }
    }
    b(X-2,top-15,5,h+1,dark);b(X-1,top-15,2,h,'#e99f6d')
   }
   for(const Y of [top,bottom-4]){b(a+6,Y,w-12,4,'#593442');b(a+6,Y,w-12,2,'#f7c482')}
  }
  function banks(){
   const top=1438,shore=1564,far=1734;
   wall(0,W,top,60,[...steps.map(x=>[x,86]),bridges[1]].sort((a,b)=>a[0]-b[0]));
   for(const x of steps){
    stair(x,top,86,60);tactile(x-24,top-13,49);post(x-66,top-5,'RIO');
    point('escada'+x,({202:'Escada do cinema',470:'Escada da galeria',1224:'Escada do café',1570:'Escada do jardim',1798:'Escada do cais'})[x],x,top+29,3)
   }
   b(0,shore,W,far-shore,blocks);water(0,shore+18,W,far-shore-18);
   for(let x=12;x<W;x+=68)b(x,shore,6,18,'#473749');
   b(0,shore+15,W,4,'#27233e');fade(0,shore+18,W,24,'#1b203db3','#12274c00');
   for(let i=0;i<2020;i++)b(rand(W),shore+18+rand(5),rand(8)+1,1,'#8acabb7b');
   let last=0;
   function bank(X){
    rail(last,X,shore,19);rail(last,X,far,15);solid(last,shore,X-last,far-shore)
   }
   for(const [x,w] of bridges){
    bank(x-w/2);last=x+w/2;
    for(let i=0;i<far-shore;i++){
     const l=R(6+sin(PI*i/(far-shore))*37);
     b(x+w/2,shore+i,l+rand(4),1,'#21234474');b(x-w/2-8-rand(5),shore+i,13,1,'#3b2b555a')
    }
   }
   bank(W);bridge(470,1554,1741,88,1);bridge(920,top,1754,192,2);bridge(1570,1554,1741,88,0);
   point('vermelha','Ponte vermelha',470,1648,3);point('central','Ponte de pedra',920,1600,3);
   point('cedro','Ponte de cedro',1570,1648,3);point('orla','Calçadão do rio',1340,1530,3);
   for(const x of [357,702,1096,1431,1683,1870]){
    bed(x-24,1386,48,39);tree(x,1421,x===702||x===1431?'green':'pink',.74);bush(x-7,1426,.7)
   }
   for(const x of [55,300,712,773,1043,1160,1501,1728,1870])obj('lamp',x,1515,.75);
   for(const x of [106,347,623,1108,1379,1679])obj('bench',x,1515,.9);
   for(const x of [85,588,1316,1797]){
    const y=x%2?1634:1692;oval(x,y+3,58,9,'#1e3c587a');boats.push({x,y});
    for(let i=0;i<23;i++)b(x+rand(96)-48,y+rand(13),rand(6)+2,1,'#e1f5da87')
   }
   for(const x of [35,200,366,561,770,1074,1371,1487,1772,1860]){
    bush(x,1747,.68,'rock');if(x!==770&&x!==1487)tree(x,1761,x<650?'sakura':'green',.73)
   }
  }
  function station(){
   // O viaduto tem dois vãos livres, um de cada lado do edifício da estação.
   b(0,1802,W,90,slate);
   for(const center of [599,1264]){
    b(center-74,1800,148,400,brick);tactile(center-3,1786,387,true);
    point('vao'+center,center<900?'Passagem oeste':'Passagem leste',center,1844,4)
   }
   for(const [a,e] of [[0,525],[673,1190],[1338,W]]){
    b(a,1811,e-a,94,blocks);solid(a,1816,e-a,87);
    for(let x=a;x<e-20;x+=23){b(x,1812,15,88,'#483f50');b(x+1,1812,3,88,'#957e7f')}
   }
   for(const X of [523,674,1188,1340]){
    b(X-6,1815,12,89,'#544256');b(X-4,1821,6,82,'#bf9482');b(X-10,1893,20,11,ink);solid(X-10,1836,20,68)
   }
   fade(0,1801,W,118,'#221834d6','#37244200');
   b(0,1810,W,35,'#212234');b(0,1812,W,4,'#87848e');b(0,1816,W,24,'#334957');
   for(let i=0;i<W;i+=38){line(i,1816,i+19,1839,'#79979c',3);line(i+19,1839,i+38,1816,'#79979c',3)}
   b(0,1840,W,4,ink);b(0,1843,W,2,'#9c7b66');b(0,1806,W,4,'#38334a');b(0,1805,W,1,'#e1cfc6');
   for(let x=36;x<W;x+=218){
    b(x,1741,3,68,ink);b(x-14,1744,46,3,ink);b(x-2,1738,6,4,'#b2a997');
    for(let i=0;i<218;i++)b(x+i,1747+sin(i/218*PI)*5,1,1,'#352e49')
   }
   b(0,1901,W,295,grey);b(512,1899,844,300,stone);
   for(const center of [599,1264])tactile(center-3,1894,248,true);
   tactile(596,2137,668);tactile(916,2092,46,true);
   for(const X of [600,1264])plaque(X,1831,'ESTAÇÃO',64);
   house('station','station',920,2072,'Estação de Shibuya',4,'station');
   house('inn','home',154,2075,'Pensão das flores',4,'inn',24);
   house('moradia','blue',394,2085,'Casarão do cais',4,null,-15);
   house('hotel','tower',1481,2080,'Hotel da estação',4,'hotel',13);
   house('south','home',1735,2088,'Vila do sul',4,null,24);
   for(const x of [42,270,509,1364,1605,1868]){
    tree(x,2053,x===509||x===1605?'pink':'green',.85);bush(x,2079,.93)
   }
   for(const X of [696,1146]){obj('vending',X,2042);obj('bike',X,2098);obj('lamp',X,2141)}
   for(const x of [58,304,499,1413,1643,1823]){obj('stand',x,2178,.93);obj('lamp',x+45,2170,.8)}
   for(const x of [774,1066]){obj('bench',x,2168);bush(x-44,2178);bush(x+44,2178)}
   point('feira','Feira do cais',305,2133,4);point('pracaSul','Praça da estação',920,2145,4);
   for(let x=-24;x<1952;x+=44)g.drawImage(sprites.green,x,2188,112,106);
   rail(0,W,2207,11,false)
  }
  paving();north();shops();park();banks();station();
  for(const p of props)if(['green','pink','sakura'].includes(p.key)){
   for(let j=0;j<130;j++){
    const a=random()*PI*2,k=random();
    b(p.x+34+cos(a)*k*p.sw*.37,p.y+6+sin(a)*k*p.sw*.18,4+rand(15),2+rand(4),j%4?'#2e224415':'#ffe7a31a')
   }
  }
  for(const [x,y,r] of lights){
   const l=g.createRadialGradient(x,y,0,x,y,r*1.7);
   l.addColorStop(0,'#fff4b743');l.addColorStop(1,'#f3944700');b(x-r*2,y-r*2,r*4,r*4,l)
  }
  props.sort((a,b)=>a.y-b.y);
  return {bg,props,solids,doors,lights,flowers,points,stairs,buildings,boats}
 }
 return {load,build,sprites,width,height,steps,bridges}
})();
