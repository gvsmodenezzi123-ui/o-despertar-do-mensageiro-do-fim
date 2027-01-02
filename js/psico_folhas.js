/* Recortes em pixels nativos. As fachadas também servem de referência para as colisões. */
const CenariosPsico=(()=>{
 const folhas={
  mata:{
   carvalho:[3,8,122,120],
   pinheiro:[145,17,93,111],
   outono:[260,10,119,118],
   portal:[387,12,122,116],
   samambaia:[34,211,60,45],
   penedo:[156,197,72,59],
   tronco:[280,198,80,58],
   raposa:[401,158,94,98],
   paredao:[3,283,121,101],
   agulha:[149,301,86,83],
   cristal:[286,323,67,61],
   tunel:[389,276,118,108],
   fungo:[39,464,49,48],
   marco:[158,435,68,77],
   arca:[299,479,41,33],
   aberta:[428,473,39,39]
  },
  fauna:{
   ambar0:[22,31,36,25],
   ambar1:[102,31,35,25],
   ambar2:[181,32,37,24],
   ambar3:[259,32,42,24],
   asa0:[21,89,38,23],
   asa1:[97,89,45,23],
   asa2:[180,92,40,20],
   asa3:[254,88,51,24],
   basalto0:[18,132,44,36],
   basalto1:[97,133,45,35],
   basalto2:[173,137,54,31],
   basalto3:[247,132,66,36],
   brasa0:[19,197,41,27],
   brasa1:[98,198,43,26],
   brasa2:[177,200,45,24],
   brasa3:[254,198,52,26],
   geada0:[17,253,46,27],
   geada1:[96,253,47,27],
   geada2:[175,257,50,23],
   geada3:[250,251,59,29],
   espora0:[24,312,32,24],
   espora1:[102,312,35,24],
   espora2:[180,314,39,22],
   espora3:[257,311,45,25],
   raio0:[25,364,29,28],
   raio1:[103,364,33,28],
   raio2:[183,367,33,25],
   raio3:[255,364,50,28],
   raiz0:[20,417,39,31],
   raiz1:[98,417,43,31],
   raiz2:[176,419,48,29],
   raiz3:[252,418,56,30]
  },
  chao:{
   relva:[0,0,272,272],
   terra:[272,0,272,272],
   laje:[0,272,272,272],
   ouro:[272,272,272,272]
  },

  belt:{
   sedas:[2,2,285,181],
   cantina:[291,2,250,153],
   tenements:[545,2,262,165],
   loggia:[2,187,244,152],
   greenhouse:[250,187,267,174],
   biblioteca:[521,187,294,182],
   industria:[2,373,270,139],
   hangar:[276,373,288,157],
   pub:[568,373,244,145],
   peixe:[2,534,246,144],
   torres:[252,534,285,170],
   usina:[541,534,258,163],
   bosque:[2,708,137,127],
   cipreste:[143,708,82,91],
   bordo:[229,708,128,125],
   ipe:[361,708,131,126],
   mureta:[496,708,57,41],
   rosa:[557,708,60,51],
   mesa:[621,708,64,68],
   escada:[689,708,116,109],
   caldeira:[2,839,87,87],
   galeao:[93,839,178,153],
   tecidos:[275,839,85,74],
   guindaste:[364,839,107,100],
   lago:[475,839,66,55],
   penhasco:[545,839,112,108],
   bica:[661,839,117,81],
   estrela:[782,839,72,98],
  },
  travessia:{
   chuva:[2,2,640,320],
   ninho:[646,2,480,280],
   corrente:[2,326,470,244],
   prado:[476,326,480,240]
  },
  ilhas:{
   trilha:[2,2,560,300],
   vidro:[566,2,600,300],
   covil:[2,306,620,320],
   santuario:[626,306,420,260],
  },
 };
 // Se a rede falhar, os cenários do atlas interno permitem continuar a campanha.
 const substitutos={carvalho:'tree',pinheiro:'tree',outono:'oak',portal:'arch',samambaia:'bush',penedo:'rock',tronco:'rock',
  raposa:'saint',paredao:'rock',agulha:'pillar',cristal:'gem',tunel:'arch',fungo:'bush',marco:'sun',arca:'freight',aberta:'freight',
  relva:'grass',terra:'stone',laje:'slate',ouro:'stone',sedas:'tailor',cantina:'house',tenements:'house',loggia:'court',greenhouse:'garden',
  biblioteca:'books',industria:'forge',hangar:'dock',pub:'tavern',peixe:'vendor',torres:'court',usina:'boiler',
  bosque:'tree',cipreste:'tree',bordo:'oak',ipe:'vine',mureta:'flowers',rosa:'flowers',mesa:'bench',
  caldeira:'boiler',galeao:'boat',tecidos:'vendor',guindaste:'freight',lago:'bush',penhasco:'rock',bica:'ruin',estrela:'angel'};
 for(const [id,orig] of Object.entries(substitutos))PsicoAtlas[id]=PsicoAtlas[orig];
 // Registro da usina. O volante gira no mesmo eixo em todos os quadros.
 const [valve,v]=mkC(31,40);
 for(const [x,y,w,h,c]of [[3,33,25,6,'#37243c'],[5,32,21,3,'#fbc679'],[10,12,11,21,'#633747'],[12,13,3,19,'#be6c38'],[15,13,2,19,'#ffcd80']]){
  v.fillStyle=c;v.fillRect(x,y,w,h)
 }
 for(const [r,c]of [[15,'#402039'],[13,'#f7cf80'],[11,'#9e5728'],[9,'#272238']]){
  v.fillStyle=c;v.beginPath();v.arc(15,15,r,0,Math.PI*2);v.fill()
 }
 PsicoAtlas.valve=[31,40,valve];
 const cenarios={};
 function carregar(nome){
  return new Promise(resolve=>{
   const img=new Image();
   img.crossOrigin='anonymous';
   img.onload=()=>{
    for(const [id,[x,y,w,h]] of Object.entries(folhas[nome])){
     const [sprite,g]=mkC(w,h);
     g.drawImage(img,x,y,w,h,0,0,w,h);
     if(nome==='ilhas'||nome==='travessia')cenarios[id]=sprite;
     else PsicoAtlas[id]=[w,h,sprite]
    }
    resolve(true)
   };
   img.onerror=()=>resolve(false);
   img.src='assets/psico/'+nome+'.webp'
  })
 }
 const pronto=Promise.all(Object.keys(folhas).map(carregar));
 return {pronto,cenarios}
})();
