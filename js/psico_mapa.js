/* Vista da região. As ligações do capítulo seguem a campanha mesmo nos
   lugares em que há só uma passagem entre dois mapas exploráveis. */
const AtlasPsico=(()=>{
 const {rect,oval,line,stamp}=Psico;
 const sites=[
  ['c2cave','Gruta das Runas','tunel'],['galerias','Galerias de Âmbar','cristal'],['t1','Trilha Negra','thorn'],['mata','Mata das Lanternas','raposa'],
  ['t2','Bosque de Vidro','glass','ninho'],['ecos','Arquipélago dos Ecos','beacon'],['t3','Ponte de Corda','arch'],['furnas','Furnas do Trovão','agulha'],
  ['t4','Planície da Chuva','pillar','fonte'],['covil','Covil da Quimera','tunel'],['corrente','A Corrente','angel'],['belt','Belt','clock']
 ];
 function current(){return G.name==='c2room'?G.scene.id:G.name==='c2chain'?'corrente':G.name}
 function draw(g,w,h,sel=-1){
  const wide=w>h,cols=wide?4:2,rows=sites.length/cols,top=wide?61:75,bottom=wide?71:87;
  const dx=w/cols,dy=(h-top-bottom)/rows,r=wide?37:41;
  const now=current(),gold='#ffdb88',white='#fff7da',teal='#8de8e5',ink='#141733';
  function print(s,x,y,size,c,align='center'){
   g.fillStyle=c;g.font='bold '+size+'px monospace';g.textAlign=align;g.fillText(s,x,y)
  }
  const sky=PsicoAtlas.sky[2];
  rect(g,0,0,w,h,ink);
  if(sky.width){g.globalAlpha=.24;g.drawImage(sky,0,0,w,h);g.globalAlpha=1}
  const seed=prng(2110);
  for(let i=0;i<385;i++){
   const x=seed()*w,y=seed()*h;
   rect(g,x,y,2,1,'#c5ffec7d');
   if(i%17===0){rect(g,x-2,y,6,1,'#fcffc977');rect(g,x,y-2,1,5,'#ebffc781')}
  }
  rect(g,0,0,w,top-10,ink);rect(g,0,top-12,w,2,'#856659');
  print('PSICO   /   CAPÍTULO 2',24,34,wide?25:22,gold,'left');
  print('●  VOCÊ',w-24,34,19,teal,'right');
  const pos=sites.map((s,i)=>{
   const j=Math.floor(i/cols),k=j%2?cols-i%cols-1:i%cols;
   return {x:Math.round((k+.5)*dx),y:Math.round(top+(j+.38)*dy)}
  });
  for(let i=1;i<pos.length;i++){
   const a=pos[i-1],b=pos[i];
   line(g,a.x,a.y,b.x,b.y,ink,8);line(g,a.x,a.y,b.x,b.y,'#d5ad74',3);
   if(a.y===b.y){
    const mid=(a.x+b.x)*.5,sign=Math.sign(b.x-a.x);
    for(const t of [-1,1])line(g,mid-6*sign,b.y+t*6,mid+3*sign,b.y,gold,3)
   }
  }
  for(const [i,[id,name,k,side]] of sites.entries()){
   const {x,y}=pos[i],active=now===id||!!side&&now===side,c=active?teal:i===sel?gold:'#b98962';
   const size=wide?17:18,ww=Math.min(dx-14,Math.ceil(size*.61*name.length+23));
   if(active)oval(g,x,y,r+9,r+9,'#38cbd84a');
   oval(g,x,y,r+4,r+4,ink);oval(g,x,y,r+2,r+2,c);oval(g,x,y,r,r,'#262344');
   g.save();g.beginPath();g.arc(x,y,r-2,0,7);g.clip();
   const img=CenariosPsico.cenarios[({t1:'trilha',t2:'vidro',t4:'chuva',covil:'covil',corrente:'corrente'})[id]];
   if(img?.width)g.drawImage(img,0,0,img.width,img.height,x-1.55*r,y-r,r*3.1,2*r);
   else{
    const forest=id==='mata'||id==='ecos';
    const bg=PsicoAtlas[forest?'relva':id==='belt'?'ouro':'laje'][2];
    if(bg.width)g.drawImage(bg,x-r,y-r,2*r,2*r);
    rect(g,x-r,y-r,2*r,2*r,'#130e2857');
    stamp(g,k,x,y+r-2,Math.round(r*(k==='clock'||k==='beacon'||k==='pillar'?1.21:1.72)))
   }
   g.restore();
   const v=y+r+2;
   rect(g,x-ww/2,v,ww,24,active?teal:ink);
   print(name,x,v+18,size,active?ink:white);
   if(side){
    const label=C2R[side].n;
    rect(g,x-91,v+25,182,19,ink);
    print('↳ '+label,x,v+40,15,now===side?gold:teal)
   }
   if(active){
    oval(g,x+r-4,y-r+6,10,10,ink);oval(g,x+r-4,y-r+6,7,7,teal)
   }
  }
  const y=h-bottom+14;
  rect(g,0,y-7,w,bottom,ink);rect(g,0,y-7,w,2,'#856659');
  const boxes=[[16,y+2,w*.49-18,bottom-20],[w*.51,y+2,w*.49-16,bottom-20]];
  if(sel!==-1){
   for(const [i,[x,t,b,l]]of boxes.entries()){
    rect(g,x,t,b,l,i===sel?gold:'#514361');rect(g,x+2,t+2,b-4,l-4,i===sel?'#69452b':'#24243e');
    print(i?'RETOMAR':BeltWorld.local()||G.scene?.wild||G.scene?.trilha?'MAPA LOCAL':'PAUSA',x+b*.5,t+l*.5+7,21,white)
   }
  }else print('Ponte · nível 6     /     Covil · nível '+C2BOSS,w*.5,h-21,wide?19:17,gold);
  return boxes
 }
 function preview(){const [im,g]=mkC(1024,584);draw(g,im.width,im.height);return im}
 function open(){
  G.paused=true;releaseControls();
  const [im,g]=mkC(2,2);let last=-1;
  const exit=()=>{closeMenu();releaseControls();G.paused=false};
  const local=()=>{
   if(BeltWorld.local()||G.scene.wild)BeltWorld.map();
   else if(G.scene.trilha)ROTAS.open(G.scene);
   else pause()
  };
  function frame(force){
   if(!G.menu||!force&&last===G.menu.sel)return;
   last=G.menu.sel;const boxes=draw(g,im.width,im.height,last);
   Array.from($('mitems').children).forEach((b,i)=>{
    if(!boxes[i])return;
    const [x,y,w,h]=boxes[i];Object.assign(b.style,{left:x/im.width*100+'%',top:y/im.height*100+'%',width:w/im.width*100+'%',height:h/im.height*100+'%'})
   })
  }
  function resize(){
   const sw=innerWidth-SA.l-SA.r,sh=innerHeight-SA.t-SA.b,wide=sw>=sh;
   im.width=wide?1024:570;im.height=wide?584:1012;
   const k=Math.min(sw/im.width,sh/im.height);
   for(const [key,value]of [['w',im.width*k],['h',im.height*k],['x',(SA.l-SA.r)/2],['y',(SA.t-SA.b)/2]])$('mwrap').style.setProperty('--mapa-'+key,value+'px');
   $('mtext').appendChild(im);frame(true)
  }
  const shift=()=>{G.menu.sel=1-G.menu.sel;markMenu();frame(true)};
  openMenu({title:'Psico',sel:0,text:[],items:[{t:BeltWorld.local()||G.scene.wild||G.scene.trilha?'Mapa local':'Pausa',fn:local},{t:'Retomar',fn:exit}],back:true,cityGuide:true,guide:true,shift,atlas:{resize,frame,zoom:local,back:exit,shift}})
 }
 return {open,preview,draw}
})();
