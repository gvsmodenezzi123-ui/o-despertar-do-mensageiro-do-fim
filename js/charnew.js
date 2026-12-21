/* =====================================================================
   charnew.js — liga as sprites do autor (charart.js) ao jogo.
   Quadro 48x48, âncora nos pés (x24, y45). charFrame/bustFrame antigos
   ficam como reserva para quem não tem arte nova.
   ===================================================================== */
const FX=24;
const _oldCF=charFrame,_oldBF=bustFrame,NCC=new Map(),NBC=new Map();
function cellCanvas(i){const c=document.createElement('canvas');c.width=48;c.height=48;const g=c.getContext('2d');const cols=CHARMETA.cols;g.drawImage(CHARIMG,(i%cols)*48,Math.floor(i/cols)*48,48,48,0,0,48,48);return c}
const FR=n=>CHARMETA.frames[n];
/* recolore pixel a pixel; fn(r,g,b,a,x,y)->[r,g,b,a]|null */
function recolor(src,fn){const c=document.createElement('canvas');c.width=src.width;c.height=src.height;const g=c.getContext('2d');g.drawImage(src,0,0);const d=g.getImageData(0,0,c.width,c.height),p=d.data;
 for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++){const i=(y*c.width+x)*4;if(!p[i+3])continue;const r=fn(p[i],p[i+1],p[i+2],p[i+3],x,y);if(r){p[i]=r[0];p[i+1]=r[1];p[i+2]=r[2];if(r[3]!=null)p[i+3]=r[3]}}g.putImageData(d,0,0);return c}
const lum=(r,g,b)=>.3*r+.59*g+.11*b;
const isSkin=(r,g,b)=>r>150&&g>95&&b>55&&r>g&&g>b&&r-b>45;
function headBox(src){const g=src.getContext('2d'),d=g.getImageData(0,0,48,48).data;let top=48;for(let y=0;y<48;y++){for(let x=0;x<48;x++)if(d[(y*48+x)*4+3]){top=y;break}if(top<48)break}return{top,bot:top+20}}
/* costas: o rosto vira cabelo; gravata e camisa viram paletó */
function makeBack(src,hair,coat){const hb=headBox(src);return recolor(src,(r,g,b,a,x,y)=>{if(y<hb.bot&&(isSkin(r,g,b)||y>hb.top+6&&lum(r,g,b)<90&&lum(r,g,b)>30))return hair(lum(r,g,b));if(y>=hb.bot&&(r>150&&g<90||lum(r,g,b)>200))return coat;return null})}
const shade=(c,l)=>{const k=Math.max(.45,Math.min(1.25,l/150));return[Math.min(255,c[0]*k|0),Math.min(255,c[1]*k|0),Math.min(255,c[2]*k|0)]};
/* olhos violeta: pixels escuros entre pele, na faixa dos olhos */
function violetEyes(src){const hb=headBox(src),g=src.getContext('2d'),d=g.getImageData(0,0,48,48).data,sk=(x,y)=>{const i=(y*48+x)*4;return d[i+3]&&isSkin(d[i],d[i+1],d[i+2])};
 return recolor(src,(r,g2,b,a,x,y)=>{if(y<hb.top+9||y>hb.top+17||isSkin(r,g2,b)||lum(r,g2,b)<28)return null;if(sk(x-1,y)||sk(x+1,y)||sk(x,y+1)){return lum(r,g2,b)>150?[255,236,255]:[200,122,255]}return null})}
/* braços necrosados: pele abaixo da cabeça vira roxo com veias de luz */
function necro(src,bright){const hb=headBox(src);return recolor(src,(r,g,b,a,x,y)=>{if(y<hb.bot-2||!isSkin(r,g,b))return null;const l=lum(r,g,b),vein=((x*7+y*3)%5)===0;return vein?(bright?[255,220,255]:[230,170,255]):[Math.min(255,120+l*.25|0),50+l*.12|0,Math.min(255,150+l*.35|0)]})}
function dirty(src){return recolor(src,(r,g,b,a,x,y)=>{const h=(x*13+y*29)%11;if(h===0)return[r*.45|0,g*.42|0,b*.42|0];return[r*.88|0,g*.86|0,b*.86|0]})}
function pajama(src){const hb=headBox(src);return recolor(src,(r,g,b,a,x,y)=>{if(y<hb.bot)return null;const l=lum(r,g,b);if(b>r&&b>60&&!isSkin(r,g,b))return shade([150,164,196],l*1.6);if(r>150&&g<90)return shade([150,164,196],180);return null})}
function tint(src,map){return recolor(src,(r,g,b,a,x,y)=>{const l=lum(r,g,b);for(const m of map)if(m.test(r,g,b,y))return shade(m.c,l*(m.k||1));return null})}
function squash(src,k){const c=document.createElement('canvas');c.width=48;c.height=48;const g=c.getContext('2d');g.imageSmoothingEnabled=false;const h=Math.round(48*k);g.drawImage(src,0,0,48,48,0,48-h-3+3,48,h);return c}
function umbrella(src,col){const c=document.createElement('canvas');c.width=48;c.height=48;const g=c.getContext('2d');g.drawImage(src,0,0);const hb=headBox(src),y=hb.top-5,x=24;g.fillStyle='#14101c';g.fillRect(x-1,y,1,14);g.fillStyle=col;g.beginPath();g.ellipse(x,y+1,14,6,0,Math.PI,0);g.fill();g.fillStyle='rgba(255,255,255,.25)';g.fillRect(x-10,y-3,6,1);g.fillStyle='#14101c';g.fillRect(x-14,y+1,28,1);return c}
/* quem usa qual arte */
const NEWCH={hakkai:{f:'hakkai',back:null,hair:l=>shade([226,232,244],l*1.1),coat:[38,46,96]},haru:{f:'haru',back:2},kuro:{f:'kuro',hair:l=>shade([36,40,80],l),coat:[38,46,96]},lucios:{f:'lucios',hair:l=>shade([46,70,150],l),coat:[62,84,52]},jinichi:{f:'jinichi',hair:l=>shade([240,200,60],l),coat:[30,30,34]},
 pedA:{f:'pedA',back:2},pedB:{f:'pedB',back:2}};
const PEDS={npc1:['pedB',null,[70,120,84]],npc2:['pedA',null,[160,116,84]],npc3:['pedB',null,[112,84,128]],teacher:['pedB',null,[84,84,96]],ped0:['pedA','#4a6a96',null],ped1:['pedB',null,[96,80,64]],ped2:['pedA','#8a3a3a',[70,76,96]],ped3:['pedB',null,[60,74,60]],ped4:['pedB','#3a3a46',[90,90,96]]};
function baseFrames(key){const k='base|'+key;if(NCC.has(k))return NCC.get(k);const L=FR(key).map(cellCanvas);NCC.set(k,L);return L}
function pickNew(id,dir,pn,f){let key=id,info=NEWCH[id];if(!info)return null;const F=baseFrames(info.f);
 if(id==='hakkai'){const ACT=baseFrames('hakkai_act'),m={atk1:0,atk2:1,atk3:2,dash:3,guard:4,reach:5,fist:6,raise:6,crouch:8,slump:8};if(pn in m)return{img:ACT[m[pn]],flip:false}}
 if(id==='haru'&&(pn==='crouch'||pn==='slump'))return{img:baseFrames('haru_crouch')[0]};
 if(pn==='crouch'||pn==='slump')return{img:squash(F[0],.82),cache:true};
 if(dir==='s'){if(pn==='walk')return{img:F[3+(f&3)]};return{img:F[1]}}
 if(dir==='u'){let b;if(info.back!=null)b=F[info.back];else{const ck='back|'+id;b=NCC.get(ck);if(!b){b=makeBack(F[0],info.hair,info.coat);NCC.set(ck,b)}}return{img:b,bob:pn==='walk'&&(f&1)}}
 if(pn==='walk')return{img:F[(f&2)&&info.back==null?2:0],bob:(f&1)};if(pn==='idle'&&f===1&&info.back==null)return{img:F[2]};return{img:F[0]}}
charFrame=function(id,dir,pn,f,v=''){const key=id+'|'+dir+'|'+pn+'|'+f+'|'+v;let c=NCC.get(key);if(c)return c;
 let src=id,pj=false,pd=null;if(id==='hakkai_pj'){src='hakkai';pj=true}if(PEDS[id])pd=PEDS[id];
 if(id==='st1'||id==='st3')src='kuro';if(id==='st2')src='haru';if(id==='obaa')src='pedB';
 const r=pickNew(pd?pd[0]:src,dir,pn,f);if(!r){c=_oldCF(id,dir,pn,f,v);NCC.set(key,c);return c}
 let img=r.img;if(r.bob){const b=document.createElement('canvas');b.width=48;b.height=48;b.getContext('2d').drawImage(img,0,-1);img=b}
 if(pj)img=pajama(img);
 if(pd&&pd[2])img=tint(img,[{test:(r,g,b,y)=>y>18&&Math.abs(r-g)<22&&Math.abs(g-b)<30&&lum(r,g,b)>40,c:pd[2],k:1.2}]);
 if(id==='st1')img=tint(img,[{test:(r,g,b,y)=>y<22&&b>r&&lum(r,g,b)<110,c:[120,80,48],k:1.4}]);
 if(id==='st3')img=tint(img,[{test:(r,g,b,y)=>y<22&&b>r&&lum(r,g,b)<110,c:[120,40,44],k:1.4}]);
 if(id==='st2')img=tint(img,[{test:(r,g,b,y)=>y<30&&r>180&&g<150&&b<90,c:[60,52,80],k:.8}]);
 if(id==='obaa')img=tint(img,[{test:(r,g,b,y)=>y>18&&lum(r,g,b)>40&&Math.abs(r-b)<40,c:[150,120,176],k:1.2},{test:(r,g,b,y)=>y<=18&&lum(r,g,b)<120&&!isSkin(r,g,b),c:[200,200,212],k:2}]);
 if(src==='hakkai'&&!pj){if(v.includes('n')){if(dir==='d'&&(pn==='idle'||pn==='walk'))img=baseFrames('hakkai_act')[9];else if(dir==='s'&&pn==='reach')img=baseFrames('hakkai_act')[10];else img=necro(img,v.includes('q'))}if(v.includes('v'))img=violetEyes(img)}
 if(v.includes('d'))img=dirty(img);
 if(pd&&pd[1]&&pn!=='hurt'&&pn!=='crouch')img=umbrella(img,pd[1]);
 NCC.set(key,img);return img};
/* bustos do autor: 0 Hakkai, 1 Hakkai abatido, 2 Hakkai desperto, 3 Haru, 4 Haru chorando, 5 Haru com medo, 6 Kuro, 7 Lúcios, 8 Jinichi, 9 Hakkai chorando (braços roxos) */
function bustIndex(id,ex,v){v=v||'';if(id==='hakkai'||id==='hakkai_pj'){if(v.includes('v'))return 2;if(v.includes('n'))return 9;return['worry','sadsmile','cry','pain','fear','half','shock','closed'].includes(ex)?1:0}
 if(id==='haru')return ex==='cry'?4:['fear','worry','shock','pain'].includes(ex)?5:3;return{kuro:6,lucios:7,jinichi:8}[id]}
bustFrame=function(id,ex,v='',size=48){const bi=bustIndex(id,ex,v);if(bi==null)return _oldBF(SPEC[id]?id:'ped1',ex,v,size);const key=bi+'|'+size+'|'+(v.includes('d')?'d':'');let c=NBC.get(key);if(c)return c;
 const S=size<=40?36:48,L=CHARMETA.busts[S];c=cellCanvas(L[bi]);if(S!==48){const k=document.createElement('canvas');k.width=k.height=S;k.getContext('2d').drawImage(c,0,0);c=k}
 if(size!==S){const k=document.createElement('canvas');k.width=k.height=size;const g=k.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(c,0,0,size,size);c=k}
 if(v.includes('d'))c=dirty(c);NBC.set(key,c);return c};
