/* O conto dos cinco povos. O foco indica a ação que deve permanecer
   enquadrada até no recorte vertical. Um atlas contém quatro planos. */
const Contos=(()=>{
 const tracks=[
  // passos, atlas, quadrante, foco x/y, voz, texto
  [226,'lar',0,.682,.49,'Shin','Tia… se os humanos eram de Chūmon, como a gente veio parar na Terra?'],
  [214,'lar',1,.52,.41,'Tio','Toda vez que a gente chega nessa parte, você já tá dormindo.'],
  [168,'lar',2,.58,.40,'Shin','Hoje eu fico acordado. Prometo.'],
  [192,'lar',3,.53,.42,'Tia','Fecha os olhos. Imagina que não existe nada.'],
  [192,'origem',0,.31,.46,'Tia','Só a Entidade. Ela chamava e ouvia a própria voz.'],
  [190,'origem',1,.52,.44,'Tio','De tanta solidão, arrancou um pedaço de si.'],
  [141,'origem',2,.50,.39,'Tio','Da ferida nasceu Chūmon.'],
  [171,'origem',3,.49,.48,'Tia','Dessa vez, cinco povos responderam.'],
  [176,'nacoes',0,.73,.32,'Tio','Os demônios. O fogo deles queimava até a alma.'],
  [192,'nacoes',1,.51,.36,'Tia','Os anjos curavam com a luz. E se achavam os melhores.'],
  [182,'nacoes',2,.415,.39,'Tio','Os psicopombos guiavam os mortos com suas lanternas.'],
  [149,'nacoes',3,.53,.42,'Tia','E acima das nuvens vivia o povo de Aetheria.'],
  [191,'lar',1,.548,.46,'Tio','Dos humanos, como a gente. Olha quem vivia lá com ele.'],
  [201,'guerra',0,.48,.50,'Shin','Tio! E o menino de capa vermelha? É de qual povo?'],
  [234,'guerra',1,.535,.35,'Tia','Anjos e demônios brigaram pelo céu. Começou a Primeira Conflagração.'],
  [195,'guerra',2,.50,.46,'Tio','Quando Aetheria entrou na guerra, cidades viraram cinza.'],
  [151,'guerra',3,.52,.42,'Shin','E o menino? Pra onde ele correu?'],
  [177,'abrigo',0,.79,.48,'Tio','Pra baixo. A gente não tinha asas. Tinha picaretas.'],
  [208,'abrigo',1,.49,.47,'Tia','Os humanos cavaram túneis. Quem saía voltava pra buscar os outros.'],
  [181,'abrigo',2,.53,.47,'Shin','Olha, tio! Ele dividiu o pão com a mãe.'],
  [207,'abrigo',3,.52,.46,'Tio','Lá em cima, eram tantos os mortos que até os psicopombos se perderam.'],
  [180,'origem',0,.32,.51,'Tia','A Entidade ouviu as vozes sumindo, uma por uma.'],
  [216,'chumon',0,.55,.42,'Tia','Antes que a última se calasse, ela separou Chūmon em camadas.'],
  [198,'ceu',0,.78,.62,'Tio','E deu aos humanos a mais quieta de todas. A Terra.'],
  [152,'lar',2,.61,.38,'Shin','Então a gente ainda tá em Chūmon…'],
  [192,'amanha',0,.46,.46,'Shin','Tio… e se um dia a guerra chegar aqui?'],
  [232,'amanha',1,.50,.42,'Tio','Dá duas batidinhas na parede. Assim, ó. A gente vem.'],
  [105,'amanha',0,.39,.54,'Shin','Os dois?'],
  [156,'amanha',2,.50,.47,'Tia','Os dois.'],
  [202,'amanha',3,.52,.53,'Shin Hakkai','Hoje eu já nem lembro direito da voz deles.'],
  [122,'amanha',3,.52,.74,'','Shibuya    ·    06:20']
 ];
 const scenes=tracks.map(([len,atlas,cell,u,v,who,line],i)=>({len,atlas,cell,u,v,who,line,i,key:atlas+cell}));
 // Os efeitos pertencem ao quadro de origem, independentemente da ordem da narração.
 const shots=[...scenes.slice(0,8),scenes[13],scenes[12],...scenes.slice(8,12),...scenes.slice(14)];
 function cue(s){
  switch(s.i){
   case 0:A.loop('wind');A.sweep(-.55,.55,2.8,800,.085);break;
   case 1:case 12:case 24:A.stop('wind');A.sweep(.4,-.55,.58,2400,.065);break;
   case 2:case 3:case 7:case 11:case 13:case 17:case 20:case 25:A.sweep(.73,-.85,.48,2650,.086);break;
   case 4:A.sweep(.42,-.77,.45,2650,.084);MUS.hush(500,false);sfx.heart();break;
   case 5:MUS.unhush(.5);A.sweep(-.85,.92,1.8,1650,.13);break;
   case 6:MUS.state('warm',.7);break;
   case 8:sfx.fire();break;
   case 9:A.sweep(-.48,.62,.9,3600,.11);break;
   case 10:A.sweep(-.65,.5,2.7,2200,.09);A.loop('wind');break;
   case 23:A.loop('wind');break;
   case 14:A.stop('wind');MUS.state('tension',.7);A.sweep(-1,.6,1.4,1250,.21);break;
   case 15:A.loop('fire');sfx.rubble();break;
   case 18:A.stop('fire');A.stop('wind');MUS.state('sad',.6);break;
   case 21:MUS.hush(500,false);sfx.heart();break;
   case 22:MUS.unhush(.7);sfx.rift();break;
   case 26:MUS.hush(600,false);break;
   case 27:MUS.unhush(.46);break;
   case 29:MUS.hush(900,false);A.loop('wind');break
  }
 }
 function beat(i,f){
  if(i===5&&f===95)sfx.rift();
  if(i===14){
   if(f===65||f===166)A.sweep(f===65?.83:-.83,0,.47,880,.23);
   if(f===96||f===197)sfx.boom()
  }
  if(i===17&&(f===32||f===106)){sfx.heavy();A.sweep(.82,.38,.32,4400,.08)}
  if(i===22&&f===77)sfx.crack();
  if((i===26&&(f===105||f===129))||(i===30&&(f===55||f===79)))knock()
 }
 function knock(){
   A.noise(.066,.29,510);A.tone(125,.148,'sine',.29,-53);A.tone(206,.117,'sine',.085,-81)
 }
 return {shots,cue,beat,knock}
})();
