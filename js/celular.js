// Telas do celular e dos objetos de investigação. O relógio fica parado entre as escolhas.
const Celular=(()=>{
 const ink='#11182c',milk='#fff1d2',amber='#ffd08b',mint='#82f0d5',lilac='#bbbde7';
 const pad=n=>String(n).padStart(2,'0');
 function plate(height=130){
  const [c,g]=mkC(300,height);g.imageSmoothingEnabled=false;
  const bar=(x,y,w,h,color)=>{g.fillStyle=color;g.fillRect(x,y,w,h)};
  function type(s,x,y,col=milk,size=13,align='left'){
   g.font='bold '+size+'px monospace';g.fillStyle=col;g.textAlign=align;g.fillText(s,x,y)
  }
  bar(0,0,300,height,ink);bar(0,0,300,2,amber);
  return {c,g,bar,type}
 }
 function panel(title,sub,item,card,text,shift,sel=0){
  openMenu({title,sub,text:[],items:item,cityGuide:true,phone:true,guide:!!shift,shift,back:true,sel});
  const tx=$('mtext');tx.append(card);
  for(const line of text){
   const row=document.createElement('p');row.textContent=line;tx.append(row)
  }
  fitMenu()
 }
 function journal(page,route,back){
  const cases=Missoes.entries();
  const index=(page+cases.length)%cases.length,job=cases[index];
  Casos.page=index;
  const {c,bar,type,g}=plate(98);
  const color=job.done?mint:job.started?amber:lilac;
  const who=Moradores.key(job.who);
  bar(7,10,62,62,color);g.drawImage(FACES.frame(who,'n','',30),8,11,60,60);
  type(Vida.name(job.who).toUpperCase(),80,26,milk,15);
  type(job.done?'CONCLUÍDA':job.started?'EM ANDAMENTO':'DISPONÍVEL',80,45,color,12);
  type(job.done?'Desfecho registrado':job.location,80,64,lilac,12);
  for(let i=0;i<cases.length;i++){
   bar(8+41*i,82,37,5,i===index?milk:cases[i].done?mint:'#3d466b');
   if(i===index)bar(8+41*i,89,37,2,amber)
  }
  const shift=d=>journal(index+d,route,back);
  const items=[];
  if(job.investigate)items.push({t:'IR AO VÃO LESTE',fn:()=>route('vao1264')},{t:'IR AO VÃO OESTE',fn:()=>route('vao599')});
  else if(!job.done)items.push({t:'TRAÇAR ROTA',fn:()=>route(job.place)});
  items.push({t:'ANTERIOR',fn:()=>shift(-1)},{t:'PRÓXIMA',fn:()=>shift(1)},{t:'VOLTAR AO MAPA',fn:back});
  panel(job.title,'Diário   '+pad(index+1)+' / '+pad(cases.length)+'    ·    '+cases.filter(q=>q.done).length+' concluídas',items,c,[job.note,job.clue].filter(Boolean),shift)
 }
 // O cenário e os retratos usados no negativo são os próprios sprites do jogo.
 function negative(order){
  const {c,g,bar,type}=plate(143);
  const sc=SCN.cidade;
  const shots=[[915,576],[334,350],[841,287],[668,624]];
  for(let i=0;i<4;i++){
   const x=5+i*73,[u,v]=shots[i];
   bar(x,9,70,95,'#694f3c');
   g.save();g.beginPath();g.rect(x+2,17,66,78);g.clip();
   g.drawImage(sc.bg,u-33,v-56,66,78,x+2,17,66,78);
   for(const p of sc.cityProps)if(p.px<u+33&&p.px+p.sw>u-33&&p.py<v+22&&p.py+p.sh>v-56)
    g.drawImage(p.img,x+35+p.px-u,73+p.py-v,p.sw,p.sh);
   const actor=charFrame('hakkai','d','idle',0);
   if(i===1)g.drawImage(CidadeArte.sprites.bench,x+6,53,60,34);
   else g.drawImage(actor,x+19,41,32,48);
   if(i===0)for(let n=0;n<55;n++)bar(x+2+n*17%66,17+n*37%77,1,5,'#c6efffac');
   if(i===3){bar(x+24,65,23,14,'#65324a');bar(x+26,66,19,11,'#e0b882');bar(x+35,66,1,13,'#623541')}
   bar(x+2,17,66,78,'#e5965338');g.restore();
   for(let k=0;k<7;k++)for(const y of [11,98])bar(x+4+k*9,y,5,4,ink);
   type(['CHUVA','BANCO','PORTÃO','LIVRO'][i],x+35,117,lilac,11,'center');
   const number=order.indexOf(i);
   type(number<0?'·':String(number+1),x+35,137,amber,16,'center')
  }
  return c
 }
 function puzzle(draw){
  G.paused=true;releaseControls();
  return new Promise(resolve=>{
   const end=ok=>{G.paused=false;releaseControls();resolve(ok)};
   function refresh(sel=0){draw(end,refresh,sel)}
   refresh()
  })
 }
 function photo(){
  const order=[];let feedback='';
  return puzzle((end,refresh)=>{
   const items=['Chuva','Banco','Portão','Livro'].flatMap((t,i)=>order.includes(i)?[]:[{t,fn:()=>{
    order.push(i);feedback='';
    if(order.length===4){
     if(order.join('')==='3201')return end(true);
     order.length=0;feedback='A emenda ficou invertida. Tente outra ordem.'
    }
    refresh()
   }}]);
   if(order.length)items.push({t:'DESFAZER',fn:()=>{order.pop();refresh()}});
   items.push({t:'SAIR',fn:()=>end(false)});
   panel('Sala de projeção','Escolha os quadros em ordem',items,negative(order),
    ['O portão e o livro ocupam quadros vizinhos. Choveu logo depois do portão. O banco já estava molhado.',feedback].filter(Boolean))
  })
 }
 function dial(values){
  const {c,bar,type}=plate(150);
  const [a,b,d]=values,signals=[(a+b)%6,(b+d)%6,(a+b+d)%6],targets=[5,0,3];
  for(let i=0;i<3;i++){
   const x=55+i*95,v=values[i];
   type('ABC'[i]+'   '+v,x,22,amber,15,'center');
   for(let j=0;j<6;j++){
    const y=111-13*j;
    bar(x-29,y,58,9,j<=signals[i]?(targets[i]===signals[i]?mint:'#ac94de'):'#303957');
    if(j===targets[i]){bar(x-36,y,5,9,amber);bar(x+31,y,5,9,amber)}
   }
   type(['A+B','B+C','A+B+C'][i]+' = '+signals[i],x,139,milk,12,'center')
  }
  return c
 }
 function radio(values){
  return puzzle((end,refresh,sel)=>{
   const items=values.map((v,i)=>({t:'GIRAR '+'ABC'[i]+'   '+v,fn:()=>{
    values[i]=(v+1)%6;
    const [a,b,c]=values;
    if((a+b)%6===5&&(b+c)%6===0&&(a+b+c)%6===3)return end(true);
    refresh(i)
   }}));
   items.push({t:'GUARDAR AJUSTE',fn:()=>end(false)});
   panel('Canal zero','Alvos   5   /   0   /   3',items,dial(values),
    ['Alinhe as três barras às marcas douradas. Cada soma volta a zero ao atingir seis. Um seletor muda mais de uma barra.'],null,sel)
  })
 }
 const groups=[['Crianças',5],['Oficina',4],['Feira',3],['Clínica',2],['Guia',1],['Pensão',3]];
 function seats(trips){
  const {c,bar,type}=plate(135);
  for(let i=0;i<3;i++){
   const y=11+i*41;
   type(pad(i+1),9,y+17,amber);let seat=0;
   const list=trips[i]||[];
   for(let j=0;j<6;j++)bar(42+40*j,y,36,13,'#313859');
   for(const id of list)for(let j=0;j<groups[id][1];j++)bar(42+40*seat++,y,36,13,id%2?mint:'#e3ab80');
   type(list.map(k=>groups[k][0]).join(' + ')||'Livre',42,y+29,lilac,12);
   bar(42,y+33,236,1,'#414966')
  }
  return c
 }
 function ferry(){
  const trips=[[]];let message='';
  return puzzle((end,refresh)=>{
   const items=groups.flatMap(([group,n],i)=>trips.some(t=>t.includes(i))?[]:[{t:group+'  ×'+n,fn:()=>{
    const last=trips.at(-1),count=last.reduce((acc,j)=>acc+groups[j][1],n);
    if(count>6)message='Peso demais. Refaça a distribuição.';
    else{
     last.push(i);message='';
     if(count===6){
      if(trips.length<3)trips.push([]);
      else if(trips[0].includes(3)&&trips[1].includes(0)&&trips[1].includes(4))return end(true);
      else message='A ordem deixaria gente para trás. Reveja os horários.'
     }
    }
    refresh()
   }}]);
   items.push({t:'REFAZER',fn:()=>{trips.splice(0,trips.length,[]);message='';refresh()}},{t:'SAIR',fn:()=>end(false)});
   panel('A barca do cais','Três saídas   ·   Seis lugares',items,seats(trips),
    ['A clínica precisa ir primeiro. Crianças e guia viajam juntos, antes da feira. Mantenha cada grupo unido.',message].filter(Boolean))
  })
 }
 return {journal,photo,radio,ferry}
})();
