// Cada índice permanece ligado ao mesmo morador em todas as visitas.
const Moradores=(()=>{
 const rooms={school:36,clinic:39,konbini:40,cafe:41,book:42,cinema:43,shrine:44,ramen:45,music:47,gallery:49,station:51,hotel:54,inn:55};
 const colors=['274263','a43f48','438475','dd9052','845685','3e5f96','77834e','9e5951','574663','368698','ba667c','745145','40516c'];
 const hair=['362331','563328','344052','963e31','c2884d','292636','706178','534435','bab0af','50313f','323643'];
 function ramp(h){
  const n=parseInt(h,16);
  return [1.48,1,.67,.38].map((k,j)=>PK('#'+[16,8,0].map(b=>Math.min(255,Math.round(((n>>b)&255)*k+(j?0:22))).toString(16).padStart(2,'0')).join('')))
 }
 function style(i){
  const id='bairro'+i,cut=i%13;
  HAIR[id]=(m,x,y,k,d,layer)=>{
   const {E,C,P}=hairKit(m,x,y,k),side=d==='s';
   const base=['ped','haru','ped','kuro','lucios','ped','ped','ped','haru','ped','ped','lucios','ped'][cut];
   HAIR[base](m,x,y,k,d,layer);
   if(layer==='back'){
    if(cut===5||cut===8)C(-6,-2,-10,9,3,1.4);
    if(cut===8&&!side)C(6,-2,10,9,3,1.4);
    if(cut===10)E(-1,2,8,8);
    return
   }
   if(cut===1||cut===5)E(side?-6:-2,-9,4,3.7);
   if(cut===2||cut===9)for(let n=0;n<7;n++)E(n*2.2-7,-4-4*Math.sin(n*.51),cut===9?3.5:2.3,2+n%2);
   if(cut===6||cut===8)for(const s of [-1,1])E(s*7,-6,3.6,3.5);
   if(cut===7){C(-6,-6,1,-10,2.5,2);P([[-4,-6],[8,-11],[4,-5]])}
   if(cut===12)for(let n=0;n<4;n++)P([[n*3-6,-4],[n*3-9,-10-n%2*2],[n*3-2,-6]]);
   if(d!=='u'&&[1,2,4,5,7,9,10,11,12].includes(cut)){
    const u=side?2:i%7-3;P([[u-3,-5],[u+2,-5],[u+1,i%4-1]])
   }
  };
  return id
 }
 function details(pb,sp,x,y,d){
  const i=sp.resident,side=d==='s',[hi,mid,low,dark]=sp.acc;
  function strip(u,v,w,c){for(let a=0;a<w;a++)pb.set(Math.round(x+u+a),Math.round(y+v),c)}
  if(i%4===0){
   for(let n=0;n<5;n++)strip(-6-Math.min(1,n),-9+n,n?15:13,n===4?low:n===1?hi:mid);
   strip(side?-1:-8,-4,side?12:17,dark);strip(-4,-6,3,PK('#ffe9c4'))
  }else if(i%8===3){
   strip(-7,-5,15,low);strip(-7,-6,15,mid);strip(-3,-6,3,hi)
  }else if(i%8===1||i%8===6){
   const u=side?-5:5;strip(u-1,-4,3,low);strip(u-1,-5,3,hi);strip(u,-6,1,hi)
  }
  if(d!=='u'&&i%6===2){
   for(const u of side?[3]:[-3,3]){
    strip(u-2,0,5,PK('#251b32'));strip(u-2,3,5,PK('#3a2739'));strip(u-2,1,1,hi);strip(u+2,2,1,dark)
   }
   strip(side?-2:-1,1,side?4:3,dark)
  }
 }
 function key(i){
  const id='morador'+i;if(SPEC[id])return id;
  const look=i%7,uniform=i>=6&&i<=10;
  SPEC[id]={...SPEC.ped1,...SPEC[['ped1','st3','st2','ped3','npc1'][i%5]],b:['n','g','t','n','b','g','n'][look],umb:false,
   hs:style(i),resident:i,details,skin:SPEC[['st3','ped1','obaa','st2'][i%4]].skin,
   hair:ramp(hair[(7*i+2)%11]),top:ramp(uniform?'394668':colors[(5*i+3)%13]),
   pants:ramp(colors[(i+8)%13]).slice(1).concat(PK('#1a1621')),skirt:ramp(colors[(i+2)%13]),
   acc:ramp(colors[(i+5)%13]),shirt:ramp(['eee4c6','aebbd7','d9b6a2'][i%3]),
   out:uniform?(look===1?'girl':'blazer'):['coat','girl','open','blazer','coat','girl','tee'][look]};
  return id
 }
 function school(sc,name){
  const n=['school','classroom','lobby','canteen','roof','court','gym','studio','service','lane'].indexOf(name==='campus'?sc.id:name);
  if(n<0)return;
  let slot=0;
  for(const a of sc.actors)if(/^(npc|ped)\d+$/.test(a.id))a.look=key(60+n*16+slot++)
 }
 return {key,rooms,school}
})();
