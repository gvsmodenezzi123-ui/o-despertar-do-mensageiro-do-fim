// Fonte de 5 × 7 com largura variável, acentos em linhas extras e ícones do guia.
const MapaArte=(()=>{
 const dark='#121327',white='#fff4da',cream='#ffda82',mint='#64f0c1',blue='#68cdff',red='#ff8a91';
 const colors={k:dark,n:'#2e2e50',v:'#68588c',u:'#aba6dc',w:'#fff6d8',p:'#ffacc8',r:'#ee6060',d:'#9b384e',
  o:'#f09048',y:'#ffdb73',b:'#6bd6ff',a:'#457dc0',s:'#37558a',m:'#9ff4cd',g:'#38b99b',t:'#217178',e:'#917056',h:'#cd945b',f:'#d6e6ff'};
 const rows={
  A:[14,17,17,31,17,17,17],B:[30,17,17,30,17,17,30],C:[14,17,16,16,16,17,14],D:[30,17,17,17,17,17,30],
  E:[31,16,16,30,16,16,31],F:[31,16,16,30,16,16,16],G:[14,17,16,23,17,17,15],H:[17,17,17,31,17,17,17],
  I:[7,2,2,2,2,2,7],J:[7,2,2,2,2,18,12],K:[17,18,20,24,20,18,17],L:[16,16,16,16,16,16,31],
  M:[17,27,21,21,17,17,17],N:[17,25,25,21,19,19,17],O:[14,17,17,17,17,17,14],P:[30,17,17,30,16,16,16],
  Q:[14,17,17,17,21,18,13],R:[30,17,17,30,20,18,17],S:[15,16,16,14,1,1,30],T:[31,4,4,4,4,4,4],
  U:[17,17,17,17,17,17,14],V:[17,17,17,17,10,10,4],W:[17,17,17,21,21,27,17],X:[17,17,10,4,10,17,17],
  Y:[17,17,10,4,4,4,4],Z:[31,1,2,4,8,16,31],
  a:[0,0,14,1,15,17,15],b:[16,16,30,17,17,17,30],c:[0,0,7,8,8,8,7],d:[1,1,15,17,17,17,15],
  e:[0,0,14,17,31,16,14],f:[3,4,15,4,4,4,4],g:[0,0,15,17,17,15,1,14],h:[16,16,30,17,17,17,17],
  i:[1,0,1,1,1,1,1],j:[1,0,1,1,1,1,1,6],k:[8,8,9,10,12,10,9],l:[2,2,2,2,2,2,1],
  m:[0,0,26,21,21,21,21],n:[0,0,22,25,17,17,17],o:[0,0,14,17,17,17,14],p:[0,0,30,17,17,30,16,16],
  q:[0,0,15,17,17,15,1,1],r:[0,0,11,12,8,8,8],s:[0,0,7,8,6,1,14],t:[4,4,15,4,4,4,3],
  u:[0,0,17,17,17,19,13],v:[0,0,17,17,17,10,4],w:[0,0,17,17,21,21,10],x:[0,0,17,10,4,10,17],
  y:[0,0,17,17,17,15,1,14],z:[0,0,15,1,6,8,15],
  0:[14,17,19,21,25,17,14],1:[2,6,2,2,2,2,7],2:[14,17,1,2,4,8,31],3:[30,1,1,14,1,1,30],
  4:[2,6,10,18,31,2,2],5:[31,16,16,30,1,1,30],6:[14,16,16,30,17,17,14],7:[31,1,2,4,8,8,8],
  8:[14,17,17,14,17,17,14],9:[14,17,17,15,1,1,14],
  '!':[1,1,1,1,1,0,1],'?':[14,17,1,2,4,0,4],'.':[0,0,0,0,0,0,1],',':[0,0,0,0,0,1,1,2],
  '/':[1,1,2,4,8,16,16],':':[0,0,1,0,0,1,0],'-':[0,0,0,7,0,0,0],'·':[0,0,0,1,0,0,0],
  '+':[0,4,4,31,4,4,0],'×':[0,17,10,4,10,17,0]
 };
 const font=new Map();
 function letter(ch){
  if(font.has(ch))return font.get(ch);
  const [key,mark]=ch.normalize('NFD'),seq=rows[key]||[],w=seq.length?Math.max(...seq).toString(2).length:2;
  const pts=[];
  for(let y=0;y<seq.length;y++)for(let x=0;x<w;x++)if(seq[y]>>(w-1-x)&1)pts.push([x,y]);
  const k=w>>1,t=key===key.toUpperCase()?-1:1;
  if(mark==='\u0327')pts.push([k,7],[k-1,8]);
  if(mark==='\u0301'||mark==='\u0300'){
   if(key==='i')pts.shift();pts.push([k,t],[k+(mark==='\u0301'?1:-1),t-1])
  }
  if(mark==='\u0302')pts.push([k,t-1],[k-1,t],[k+1,t]);
  if(mark==='\u0303')pts.push([k-2,t],[k-1,t-1],[k,t-1],[k+1,t],[k+2,t-1]);
  const glyph={w,pts};font.set(ch,glyph);return glyph
 }
 function width(s){let n=-1;for(const ch of s)n+=letter(ch).w+1;return n}
 function label(g,s,x,y,color=white,align='l',z=1){
  if(align!=='l')x-=Math.round(width(s)*z/(align==='c'?2:1));
  g.fillStyle=color;
  for(const ch of s){
   const {w,pts}=letter(ch);
   for(const [u,v] of pts)g.fillRect(x+u*z,y+v*z,z,z);
   x+=(w+1)*z
  }
 }
 function wrap(s,w){
  const lines=[];let line='';
  for(const word of s.split(' ')){
   if(line&&width(line+' '+word)>w){lines.push(line);line=''}
   line+=(line?' ':'')+word
  }
  if(line)lines.push(line);return lines
 }
 const icons={
  terrace:'.....y.yy../.....yyyy../..m..yyy.../.mgm..y..../gmgmg....../..t...sssss/.eee..wwwww/..hhh.usuus/..eee.usuus/..eee.usuus/vvvvvvvvvvv',
  garden:'.e.......e./.h.......h./.eyyyyyyye./.eyeeeeeye./.h..m.m..h./.h.mgmgm.h./.e..gtg..e./.e..ttt..e./.h.eeeee.h./.h..hhh..h./vvvveeevvvv',
  lunch:'.........yy/........yy./.......yy../.....yy..../....y....../..ooyooro../.wwwwwwwww./.sbmmmmmbs./..sbbbbbs../...sssss.../....uuu....',
  desk:'..kkkkkkk../.vwwwwwwwv./.vwwbbbwwv./.vwwwwwwwv./.vwwrrrwwv./voeeeeeeeov/oyyyyyyyyyo/.eeoooooee./.vk.....kv./.vk.....kv./uu.......uu',
  art:'.....e...../....eee..w./...eeee.ww./.wwwwwwwv../.wbbwwywv../.wwpggrwv../.wggvvwwv../.yyyyyyyy../..e..e..e../.e...e...e./ee...e...ee',
  relay:'.uuuuuuuuu./uvvvvvvvvvu/uvwwyywwwvu/uvvyywwvvvu/uvyyrrryyvu/uvvvryyvvvu/uvvvryvvvvu/uvvvyvvwvvu/uvvvvvvvvvu/.uuuuuuuuu./..v.....v..',
  apt:'..bbbbbbb../..wwwwwww../..wasaasw../..wwwwwww../..hassash../..wwwwwww../..waswasw../..wwnnwww../..whnnwhw../..eeeeeee..',
  vizinha:'..u......u./..vvpu..uv./...uvvppv../....vvvvu../..ppvupvv../.uvv.vvvuv./.vu..uv..v./.v...v..uv./.....u...u.',
  home:'.....r...../....ryr..h./...ryoyr.h./..ryoooyrh./.ryrhhhryr./rdrwwwwwrdr/..wawhhww../..wbwnewh../..hwwnewh../..eeennhe..',
  shrine:'.....y...../r....r....r/.rryyyyyrr./..orrorrh../...r.y.r.../.rrrrrrrrr./..dr.e.rh../..or...ro../..ro...or../..ss...ss..',
  school:'.....y...../....whw..../...hwywh.../.oowwwwwoo./.wwhwywhww./.bswbnbwsb./.wwwwwwwww./.aswoyowsa./.whwnsnwhw./.eeennneee.',
  clinic:'...wwwww.../.wwwwwwwww./.wwwrrrwww./wwwwrrrwwww/wwrrrrrrrww/wwrrrrrrrww/wwwwrrrwwww/.wwwrrrwww./.wwwwwwwww./...wwwww...',
  book:'.....n...../.yyy.n.mmm./ywwwynmwwwm/ywwwwnwwwwm/yeeeenwwwwm/ywwwwnteetm/ywwwwnwwwwm/yeeeenwwwmm/.hhhyngggg./.....h.....',
  konbini:'..wwwwwww../.rrrrrrrrr./.wwwwwwwww./regregregre/dwgdwgdwgdw/.nhffffffn./.yhhhawabn./.ffffawaan./.aaaasassn./.nnnnnnnnn.',
  music:'...uuu...../..snssnn.../.nsnunnsn../.snnrrnnns./.snnryrnnn./.nnnrrrnun./.nsnnnnsns./..nnnnusn../...nnsns.../...vuvu....',
  cafe:'....w..w.../...w..w..../....w..w.../.wwwwwww.../.hheeeehhw./.wwwwwwwh.y/.wwwwwwh.h./..wwwwh.h../...hhh...../.yyyyyyyyy.',
  ramen:'.....h...y./....h..yy../...hyhy..../...y.y...../..yyyyooo../.wyyoyyoyw./rrrrrrrrrrr/.owrwrwrwo./..ooooooo../....hhh....',
  park:'.....rw..../...rroor.../..wwooor..w/.oowwwoorww/oykoywwrrr./oooorrr..rw/.rrrr....w./....o....../.mmm..bg..b/...bggg..bg',
  cinema:'..www.wwww./.wnwnwnwnw./.nnwnwnnnn./.wwwwwwwww./.rnnyynnrn./.rnnyyynrn./.rnnyynnrn./.rnnnnnnrn./.wwwwwwwww.',
  gallery:'..owwowwo../..owwowwo../.rywwrywwr./.rywwrywwr./.rdwhrdwhd./..e.....e../..eyyyyye../.hhhhhhhhh./.heeeeeehe./.wewewewew.',
  bus:'...yyyyy.../..yooyooy../..ybbbbby../.oybsssayr./.yyasssayy./..yyyyyyy../..ywnnnwy../..ooooooo../..nn...nn..',
  station:'....ooo..../.....y...../...wwwyy.../..wbbbbby../..wssassy../..wsaaasy../..wwwwwww../..oryyyro../..ywnnnwy../.nnhhhhhns.',
  hotel:'..uuuuuuu../..wwwwwww../..wbwwwbw../..wbwwwbw../..wbbbbbw../..wbwwwbw../..wbwwwbw../..hhhhhhh../..wwnsnww../..eeennne..',
  praca:'....ppp..../..wpwrppp../.ppppppwp../pppwprppprp/.rppprrprp./..rrheprr../....ehh..p./.....he..../.g..he..g../..ggmgmgg..',
  steps:'.......wwww/.......uuss/.....wwwwww/.....uuusss/...wwwwwwww/...uuuussss/.wwwwwwwwww/.uuuuusssss',
  bridge:'....www..../..wwyyyww../.yrrooorry./yro.....ory/ryyyyyyyyyr/rhheeeeehhr/rh.......hr/.bggb..gbb./.ttbgmggtt.',
  orla:'.....w...../....ww.r.../...www.rr../..wwww.rrr./.wwwww.rrr./.....h...../yyyyyyyyyyy/.ohhhhhhho./..bbbbbbb../bbggb.bgggb',
  vao:'...wwwww.../..wuuuuuw../.wuuhhhuuw./.wuynnnouw./wnynsssnynw/wunnsssnnuu/wunssbssnuu/wunsbbbsnuu/wusswwwssuu',
  fonte:'....b.b..../..b.m.w.b../.m..w.w..m./...b.b.b.../..m..w..b../...uuuuf.../....usu..../.bmmuuummb./.uuuuuuuuu./..svvvvvv..',
  crossing:'....nnn..../...nrrrn.../...nrrrn.../...nyyyn.../...nyyyn.../...ngmgn.../...ngmgn.../....uuu..../.....u...../..uufufuu..',
  quadra:'...onooo.../..yoonooo../.oyoonoood./.onooonond./.oonoonnod./.ooonnnood./.onnnooood./.nnoonoodd./..doonodd../...ddndd...',
  player:'....w..ff../.w.wwwwwf.w/.ffwwwwwwf./.wwwwwwwww./fwfwffwfuwf/.ufuhhfuhu./.huwhhwhhh./.hhnhhnhhe./..ehhhhhe../...naaan.../..sbwwwbs..',
  flag:'..w......../..wyyyo..../..wyyryyy../..wyrrooo../..wyoo...../..w......../..u......../..u......../.www.......',
  route:'.......yyy./......ywwyy/......yynyy/......oyyyo/...ff..ryr./.bf.....r../.f...bfff../.w...f...../.bwbb......',
  moon:'.....yyy.../...yy....../..yy......./..yh....w../.yyh...wyw./.yyh....w../.yyyh....../..yyyyh..h./...yyyyyh../.....hh....',
  sun:'.....y...../..y.....y../....yyy..../...ywwwy.../y..ywwwy..y/...ywwwy.../....yyy..../..y.....y../.....y.....',
  list:'.........../.y.fffffff./.o.uuuuuuu./.........../.y.fffffff./.o.uuuuuuu./.........../.y.fffffff./.o.uuuuuuu.',
  zoom:'...fff...../..fbbsf..../.fbmmbsf.../.fbmmbaf.../.fbbbbsf.../..faasfu.../...fffuu.../.......uu../........uu./.........uu',
  close:'.........../.ww.....ww./..ww...ww../...ww.ww.../....www..../...ww.ww.../..ww...ww../.ww.....ww./...........'
 };
 const aliases={inn:'home',moradia:'home',south:'home',torii:'shrine',portao:'school',pracaSul:'praca',
  lateral:'praca',feira:'gallery',vermelha:'bridge',central:'bridge',cedro:'bridge',onibus:'bus',vao1264:'vao',vao599:'vao'};
 const cache=new Map();
 function icon(id){
  if(cache.has(id))return cache.get(id);
  const key=id.startsWith('escada')?'steps':aliases[id]||id;
  const lines=icons[key].split('/'),[c,g]=mkC(15,15);
  const palette=id==='vermelha'?{...colors,y:'#ff685d',r:'#c22d45'}:id==='central'?{...colors,y:'#cfc5df',r:'#8589a9'}:colors;
  for(const pass of [0,1])lines.forEach((s,j)=>{
   for(let i=0;i<s.length;i++)if(s[i]!=='.'){
    g.fillStyle=pass?palette[s[i]]:dark;
    if(pass)g.fillRect(i+2,j+2,1,1);
    else{g.fillRect(i+1,j+2,3,2);g.fillRect(i+2,j+1,1,5)}
   }
  });
  cache.set(id,c);return c
 }
 function badge(g,x,y,sign){
  const tone=sign==='!'?cream:mint;
  g.save();g.translate(x,y);
  function cut(w,h,c){
   g.fillStyle=c;g.fillRect(-w,-h+2,w*2+1,h*2-3);g.fillRect(-w+1,-h+1,w*2-1,h*2-1);g.fillRect(-w+2,-h,w*2-3,h*2+1)
  }
  cut(7,7,dark);g.fillRect(-2,7,5,2);g.fillRect(-1,9,3,1);
  cut(6,6,tone);g.fillRect(-1,7,3,1);g.fillRect(0,8,1,1);
  g.fillStyle='#ffffff9e';g.fillRect(-4,-6,8,1);g.fillRect(-5,-5,1,2);
  g.fillStyle=dark;
  if(sign==='!'){g.fillRect(-1,-4,3,5);g.fillRect(-1,2,3,2)}
  else for(const [x,y,w,h] of [[-2,-4,5,2],[-3,-3,2,2],[1,-3,2,3],[0,-1,2,2],[-1,0,2,1],[-1,2,2,2]])g.fillRect(x,y,w,h);
  g.restore()
 }
 function star(g,x,y,c,r=2){
  g.fillStyle=c;g.fillRect(x-r,y,r*2+1,1);g.fillRect(x,y-r,1,r*2+1);
  if(r>2){g.fillRect(x-1,y-1,3,3);g.fillStyle=white;g.fillRect(x,y,1,1)}
 }
 function box(g,x,y,w,h,face,border='#8777a7',shadow='#322953'){
  g.fillStyle=dark;g.fillRect(x+2,y,w-4,h+1);g.fillRect(x,y+2,w,h-3);
  g.fillStyle=shadow;g.fillRect(x+1,y+2,w-2,h-4);g.fillRect(x+2,y+1,w-4,h-2);
  g.fillStyle=border;g.fillRect(x+2,y+1,w-4,1);g.fillRect(x+1,y+2,1,h-5);
  g.fillStyle=face;g.fillRect(x+2,y+2,w-4,h-5);
  g.fillStyle='#fffbdf33';g.fillRect(x+2,y+2,w-4,1)
 }
 function compass(g,x,y){
  for(let i=-9;i<=9;i++){
   const a=Math.round(Math.sqrt(81-i*i));
   g.fillStyle='#a36556';g.fillRect(x-a,y+i,a*2+1,1);
   g.fillStyle='#ffda86';g.fillRect(x-a,y+i,1,1);g.fillRect(x+a,y+i,1,1);
   if(a>1&&Math.abs(i)<8){g.fillStyle='#24203b';g.fillRect(x-a+1,y+i,2*a-1,1)}
  }
  for(let i=-10;i<=10;i++){
   const d=Math.round(i*.43),w=3-Math.floor(Math.abs(i)*.3);
   g.fillStyle=i>0?'#72aad0':'#ee6763';g.fillRect(x-d-w,y+i,2*w+1,1);
   g.fillStyle=i>0?'#c7effa':'#fff1c2';g.fillRect(x-d-w,y+i,w+1,1)
  }
  g.fillStyle=dark;g.fillRect(x-1,y-1,3,3);g.fillStyle=cream;g.fillRect(x,y,1,1)
 }
 return {icon,box,star,badge,compass,label,width,wrap,dark,white,cream,blue,mint,red}
})();
