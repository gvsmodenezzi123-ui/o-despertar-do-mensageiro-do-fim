/* =====================================================================
   post.js — Shaders dinâmicos + orçamento de render
   ---------------------------------------------------------------------
   PIPELINE (por quadro)
     1. a cena é desenhada no canvas 2D de baixa resolução (cv), como antes;
     2. Lente compõe luz difusa e tons por ambiente. Os avisos também são carimbados numa MÁSCARA DE PROTEÇÃO (TELE);
     3. cv e máscara viram texturas; um único passe de fragmento aplica:
        clima/atmosfera · ondas de choque · aberração cromática · bordas de
        Tensão/Risco · vinheta direcional + dessaturação do Clímax · campo da
        barreira · "luz devorada" da Lâmina Negra · punch sincronizado ao áudio;
        onde a máscara existe, nada distorce, dessatura ou embaça;
     4. o canvas cv é limpo e recebe só os controles de toque, por cima.
   FALLBACK: sem WebGL, contexto perdido ou qualidade BAIXO -> Lente em Canvas 2D.
   HUD é DOM: nenhum shader toca em HP, Tensão, Risco ou na barra do chefe.
   ===================================================================== */
const QUAL=[
 {n:'BAIXO',gl:0,res:1,parts:.5, rain:.45,chroma:0,fbm:0,taps:0},
 {n:'MÉDIO',gl:1,res:1,parts:.8, rain:.75,chroma:0,fbm:1,taps:0},
 {n:'ALTO', gl:1,res:2,parts:1,  rain:1,  chroma:1,fbm:2,taps:1}];
let QL=TOUCH?1:2,QMAN=false;try{const v=localStorage.getItem('chumon_q');if(v!=null){QL=clamp(+v|0,0,2);QMAN=true}}catch(e){}
const PBUD={explore:220,fight:380,awake:520};

/* clima por cena: [poeira de Shibuya, céu esmeralda, névoa/chuva violeta, vapor de Belt] */
function atmoFor(name,sc){switch(name){
 case 'campus':return [sc.period==='fire'?.72:sc.period==='ash'?.24:.08,0,0,0];
 case 'studio':case 'schoolLoop':return [.57,0,0,0];
 case 'dogen':return[.22,0,0,0];
 case 'river':return[.29,0,0,0];
 case 'scramble':return[sc?.freezeT?.71:.35,0,0,0];
 case 'street':return[.33+.15*clamp(P.x/1300,0,1),0,0,0];
 case 'alley':return[.4,0,0,0];
 case 'corridor':return[.55,0,0,0];case 'yard':return[1,0,0,0];case 'epi':return[.8,0,.1,0];
 case 'classroom':return[.09+(sc?.tint||0)*.62,0,0,0];
 case 'school':case 'room':return[.12,0,0,0];
 case 'c2cave':return[0,.35,.45,0];
 case 'c2room':{const R=sc&&sc.R;if(R&&R.belt)return[0,.25,.15,1];return[0,.9,R&&R.rain?.85:sc&&sc.id==='covil'?1:.35,0]}
 case 'belt':return[0,.25,.15,1];
 default:return[0,0,0,0]}}
/* humor da trilha -> vinheta e dessaturação global */
const MOOD={title:[0,0],explore:[.12,0],warm:[.08,0],tension:[.24,.05],combat:[.2,0],ruin:[.38,.22],sad:[.3,.12],psico:[.16,0]};

const POST={on:false,ok:false,cv:null,gl:null,pr:null,u:{},ts:null,tm:null,buf:null,W:0,H:0,
 waves:[0,0,0,0].map(()=>({x:0,y:0,t:99,T:14,s:0})),WV:new Float32Array(16),
 atmo:[0,0,0,0],punch:0,chroma:0,mood:'explore',vig:0,ds:0,gate:{x:0,y:0,s:0,p:0,hold:0},blade:{x:0,y:0,s:0,hold:0},
 fps:60,dtE:16.7,last:0,slow:0,msg:'',
 /* ---------- WebGL ---------- */
 init(){if(this.ok)return true;try{
   const c=document.createElement('canvas');c.id='gl';c.style.cssText='position:fixed;left:0;top:0;display:block;image-rendering:pixelated;image-rendering:crisp-edges;pointer-events:none';
   const gl=c.getContext('webgl',{alpha:false,antialias:false,depth:false,stencil:false,premultipliedAlpha:false,preserveDrawingBuffer:false,powerPreference:'high-performance'});
   if(!gl)return false;
   const hp=gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER,gl.HIGH_FLOAT),prec=hp&&hp.precision>0?'highp':'mediump';
   const sh=(t,src)=>{const s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s};
   const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,POST_VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,'precision '+prec+' float;\n'+POST_FS));gl.linkProgram(p);
   if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));gl.useProgram(p);
   const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
   const al=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
   const tex=u=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,t);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.NEAREST],[gl.TEXTURE_MAG_FILTER,gl.NEAREST],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);return t};
   this.ts=tex(0);this.tm=tex(1);TELE.up=0;
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,null);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
   for(const n of['S','M','R','VW','T','CAM','ATM','TN','WV','CH','VG','FC','DS','GT','BL','ZC','MK','PU','QF','RK','ENV','ORB','CITY'])this.u[n]=gl.getUniformLocation(p,n);
   gl.uniform1i(this.u.S,0);gl.uniform1i(this.u.M,1);
   // Uma textura periódica de 4 KiB substitui quatro hashes por amostra
   // de fumaça. Semente local para manter o sorteio do combate intacto.
   this.noise=tex(2);
   const bytes=new Uint8Array(64*64);let seed=71231;
   for(let i=0;i<bytes.length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;bytes[i]=seed>>>24}
   gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,64,64,0,gl.LUMINANCE,gl.UNSIGNED_BYTE,bytes);
   for(const k of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.LINEAR);
   for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.REPEAT);
   gl.uniform1i(gl.getUniformLocation(p,'NS'),2);this.W=0;
   c.addEventListener('webglcontextlost',e=>{e.preventDefault();this.ok=false;this.on=false;this.fall('contexto WebGL perdido')});
   c.addEventListener('webglcontextrestored',()=>{this.ok=false;this.cv&&this.cv.remove();this.cv=null;this.setQ(QL,true)});
   cv.parentNode.insertBefore(c,cv);this.cv=c;this.gl=gl;this.pr=p;this.ok=true;return true}
  catch(err){console.warn('post: WebGL indisponível, seguindo em 2D —',err&&err.message);this.ok=false;return false}},
 fall(why){this.on=false;if(this.cv)this.cv.style.display='none';if(why&&G.hud)toast('Gráficos: modo 2D ('+why+')')},
 setQ(l,silent){QL=clamp(l,0,2);const q=QUAL[QL];PCAP=Math.round(PBUD.fight*q.parts);
  if(q.gl&&this.init()){this.on=true;this.cv.style.display='block';this.resize()}else this.fall(q.gl&&!silent?'sem WebGL':'');
  if(!silent)toast('Gráficos: '+q.n+(q.gl&&!this.on?' · 2D':''))},
 resize(){if(!this.on)return;const r=QUAL[QL].res,w=W*r,h=H*r;if(this.cv.width!==w||this.cv.height!==h){this.cv.width=w;this.cv.height=h;this.gl.viewport(0,0,w,h);this.W=0}
  this.cv.style.left=cv.style.left;this.cv.style.top=cv.style.top;this.cv.style.width=cv.style.width;this.cv.style.height=cv.style.height},
 /* ---------- eventos do jogo e do áudio ---------- */
 wave(x,y,s){let w=this.waves[0];for(const o of this.waves)if(o.t>w.t)w=o;w.x=x;w.y=y;w.t=0;w.T=s>1?18:13;w.s=s;},
 hit(x,y,s){this.wave(x,y,s);this.chroma=Math.max(this.chroma,.5+s*.5);if(s>=1)this.punch=Math.max(this.punch,.35)},
 gateAt(x,y,s){const g=this.gate;g.x=x;g.y=y;g.s=s;g.hold=2},gateKick(){this.gate.p=1},
 bladeAt(x,y,s){const b=this.blade;b.x=x;b.y=y;b.s=s;b.hold=2},
 /* ---------- passo lógico (60 Hz, roda também durante o hitstop) ---------- */
 tick(){for(const w of this.waves)if(w.t<99)w.t++;this.punch*=.86;this.chroma*=.88;const g=this.gate;g.p*=.9;if(g.hold>0)g.hold--;else g.s*=.8;if(this.blade.hold>0)this.blade.hold--;else this.blade.s*=.7;
  const tg=atmoFor(G.name,G.scene);for(let i=0;i<4;i++)this.atmo[i]+=(tg[i]-this.atmo[i])*.025;
  const m=MOOD[this.mood]||MOOD.explore;this.vig+=(m[0]-this.vig)*.04;this.ds+=(m[1]-this.ds)*.04;
  /* orçamento de partículas pelo estado do jogo */
  const st=G.climax||(P&&P.awakeMul>1)?'awake':G.scene&&G.scene.combat&&((G.scene.en&&G.scene.en.length)||G.boss||G.bossBar)?'fight':'explore';PCAP=Math.round(PBUD[st]*QUAL[QL].parts)},
 /* ---------- conversão mundo -> pixel da tela (inclui o zoom de câmera) ---------- */
 sx(x){let s=VIEW.x+x-cam.x;if(ZM.on)s=VIEW.x+(s-VIEW.x-ZM.cs[0])*ZM.cs[2];return s},
 sy(y){let s=VIEW.y+y-cam.y;if(ZM.on)s=VIEW.y+(s-VIEW.y-ZM.cs[1])*ZM.cs[2];return s},
 /* ---------- quadro ---------- */
 begin(){if(TELE.used){TELE.cx.setTransform(1,0,0,1,0,0);TELE.cx.clearRect(0,0,TELE.cv.width,TELE.cv.height);TELE.used=false}TELE.on=this.on&&!G.cine},
 frame(){const now=performance.now(),dt=now-this.last;this.last=now;if(dt>8&&dt<100){this.dtE+=(dt-this.dtE)*.05;this.fps=1000/this.dtE;
   /* qualidade adaptativa: só se o jogador não escolheu manualmente */
   if(!QMAN&&QL>0&&this.dtE>24&&document.visibilityState==='visible'){if(++this.slow>240){this.slow=0;this.setQ(QL-1)}}else this.slow=0}
  if(!this.on)return false;const gl=this.gl,u=this.u,r=QUAL[QL].res;
  if(this.cv.width!==W*r||this.cv.height!==H*r||cv.style.width!==this.cv.style.width||cv.style.height!==this.cv.style.height||cv.style.left!==this.cv.style.left||cv.style.top!==this.cv.style.top)this.resize();
  gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,this.ts);
  if(this.W!==W||this.H!==H){gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,cv);this.W=W;this.H=H;TELE.size()}
  else gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,cv);
  const mk=TELE.used?1:0;if(mk){gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,this.tm);if(TELE.up!==W*1e4+H){gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,TELE.cv);TELE.up=W*1e4+H}else gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,TELE.cv)}
  const z=ZM.on?ZM.cs[2]:1;
  gl.uniform2f(u.R,W,H);gl.uniform4f(u.VW,VIEW.x,VIEW.y,VIEW.w,VIEW.h);gl.uniform1f(u.T,(G.t%36000)/60);gl.uniform2f(u.CAM,Math.round(cam.x),Math.round(cam.y));
  const A=this.atmo;gl.uniform4f(u.ATM,A[0],A[1],A[2],A[3]);
  const p=P&&G.hud&&!P.necro?P:null,ten=p?clamp(p.ten/100,0,1):0,risk=p?clamp(p.risk/100,0,1):0,aw=p&&p.awakeMul>1?1:p&&p.buffT>0?.45:0;gl.uniform3f(u.TN,ten,risk,aw);
  const WV=this.WV;for(let i=0;i<4;i++){const w=this.waves[i],k=w.t/w.T,o=i*4;if(k>=1||RM){WV[o+3]=0;continue}WV[o]=this.sx(w.x);WV[o+1]=this.sy(w.y);WV[o+2]=(6+k*(w.s>1?90:46))*z;WV[o+3]=w.s*(w.s>1?2.6:1.8)*Math.pow(1-k,1.6)}
  gl.uniform4fv(u.WV,WV);gl.uniform1f(u.CH,QUAL[QL].chroma&&!RM?Math.min(1.5,this.chroma+aw*.35+risk*risk*.5):0);
  /* clímax: foco no plano de combate (Hakkai <-> ameaça), vinheta aberta para o lado da ameaça */
  const B=bossPos();if(G.climax&&p&&B){const fx=this.sx((p.x+B.x)/2),fy=this.sy((p.y-14+B.y)/2),d=Math.hypot(B.x-p.x,B.y-p.y)||1,rad=(Math.max(70,d*.55+60))*z;
    gl.uniform4f(u.VG,.5,(B.x-p.x)/d,(B.y-p.y)/d,.9);gl.uniform4f(u.FC,fx,fy,rad,.6)}
  else{gl.uniform4f(u.VG,this.vig,0,0,0);gl.uniform4f(u.FC,0,0,1,0)}
  gl.uniform1f(u.DS,this.ds);const g=this.gate;gl.uniform4f(u.GT,this.sx(g.x),this.sy(g.y),g.s,g.p);
  const b=this.blade;gl.uniform4f(u.BL,this.sx(b.x),this.sy(b.y),17*z,b.s);
  gl.uniform4f(u.ZC,ZM.on?ZM.cs[0]:0,ZM.on?ZM.cs[1]:0,z,ZM.on?1:0);gl.uniform1f(u.MK,mk);gl.uniform1f(u.PU,RM?0:this.punch);gl.uniform1f(u.QF,QUAL[QL].fbm);gl.uniform1f(u.RK,QUAL[QL].taps);
  const sc=G.scene,o=sc?.sphere;
  const water=G.name==='river',hot=!!sc?.crise||G.name==='yard'&&!sc?.crater;
  const sun=G.name==='a3room'||G.name==='a3mag'?1:water||G.name==='street'||sc?.period==='day'?.62:0;
  gl.uniform4f(u.ENV,water?1:0,hot?1:0,sun,RM?0:1);
  const exterior=G.name==='cidade';
  gl.uniform2f(u.CITY,exterior?1:0,exterior?CidadeLuz.night:0);
  if(o)gl.uniform4f(u.ORB,this.sx(o.x),this.sy(o.y),o.r*z,o.final?Math.max(0,1-(G.t-o.start)/65):o.impact?Math.max(0,1-o.impact/15):1);
  else gl.uniform4f(u.ORB,0,0,1,0);
  gl.drawArrays(gl.TRIANGLES,0,3);
  /* cv vira só a camada dos controles de toque */
  screenBegin();ctx.clearRect(0,0,W,H);return true}};
const BPOS={x:0,y:0};function bossPos(){if(G.name==='yard'&&typeof D!=='undefined'&&D&&D.alive){BPOS.x=D.hx;BPOS.y=D.hy+30;return BPOS}const q=G.scene&&G.scene.q;if(q&&!q.dead&&q.st!=='hide'){BPOS.x=q.x;BPOS.y=q.y-50;return BPOS}return null}

/* ---------- máscara de proteção dos telegraphs ----------
   TELE.mark(fn,a,b) desenha normalmente e, com o shader ativo, desenha de novo na máscara
   com a mesma transformação. O shader lê a máscara e deixa aqueles pixels intactos. */
const TELE={cv:null,cx:null,used:false,on:false,up:0,
 size(){if(!this.cv){this.cv=document.createElement('canvas');this.cx=this.cv.getContext('2d')}if(this.cv.width!==W||this.cv.height!==H){this.cv.width=W;this.cv.height=H;this.up=0}},
 mark(fn,a,b){fn(a,b);if(!this.on)return;if(!this.cv)this.size();const m=ctx.getTransform(),o=ctx;ctx=this.cx;ctx.setTransform(m);fn(a,b);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.lineWidth=1;ctx.setLineDash([]);ctx=o;this.used=true}};

/* ---------- shaders ---------- */
const POST_VS='attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
const POST_FS=`
varying vec2 v;
uniform sampler2D S,M,NS;uniform vec2 R,CAM,CITY;uniform vec4 VW,ATM,VG,FC,GT,BL,ZC,WV[4],ENV,ORB;uniform vec3 TN;uniform float T,CH,DS,MK,PU,QF,RK;
float h1(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float nz(vec2 p){return texture2D(NS,(p+.5)/64.).r;}
float fb(vec2 p){float n=nz(p);if(QF>1.5)n=n*.65+nz(p*2.03+7.1)*.35;return n;}
float mask(vec2 p){if(MK<.5)return 0.;vec2 m=ZC.w>.5?VW.xy+ZC.xy+(p-VW.xy)/ZC.z:p;float a=texture2D(M,m/R).a;
 if(RK>.5){a=max(a,texture2D(M,(m+vec2(2.,0.))/R).a);a=max(a,texture2D(M,(m-vec2(2.,0.))/R).a);a=max(a,texture2D(M,(m+vec2(0.,2.))/R).a);a=max(a,texture2D(M,(m-vec2(0.,2.))/R).a);}
 return step(.03,a);}
// Sol rasante, penumbra fria e partículas atmosféricas. Os fachos pertencem
// ao mundo e as coordenadas de amostragem sempre respeitam o pixel da arte.
vec3 shibuyaLight(vec3 c,vec2 p,vec2 uv,float t){
 vec2 w=floor(p)+.5;
 float dusk=CITY.y;
 float axis=w.x*.92-w.y*.54;
 float veil=nz(vec2(axis*.021+t*.084,3.5+sin(t*.32)*.19));
 float slit=nz(vec2(axis*.158-t*.12,14.2));
 float cloud=nz(w*vec2(.0055,.009)+vec2(-t*.098,t*.036));
 float shafts=smoothstep(.37,.86,veil)*(.56+.62*slit);
 float air=clamp(.83-uv.y*.76,0.,1.);
 float sun=clamp(shafts*.73+.48*cloud,0.,1.);
 float y=dot(c,vec3(.23,.68,.09));
 vec3 cool=c*vec3(.82,.87,1.01)+vec3(.002,.012,.033);
 vec3 warm=c*vec3(1.14,1.025,.89)+vec3(.037,.012,.0);
 vec3 day=mix(cool,warm,sun);
 day+=vec3(.27,.174,.073)*shafts*air*(.62+.58*y);
 day+=vec3(.049,.018,.003)*smoothstep(.53,.97,y);
 day=mix(day,day*day*(3.-2.*day),.11);
 vec3 blue=c*vec3(.92,.95,1.073)+vec3(.01,.004,.023);
 float glow=smoothstep(.07,.39,c.r-c.b);
 blue+=glow*vec3(.11,.058,.023);
 blue+=vec3(.04,.04,.095)*air*cloud;
 vec3 result=mix(day,blue,dusk);
 // A superfície só altera a luz. A refração em si já foi aplicada
 // na camada abaixo de objetos, corrimãos, folhagem e personagens.
 float pool=0.;
 if(w.y>=1585.&&w.y<1718.&&abs(w.x-470.)>52.&&abs(w.x-920.)>104.&&abs(w.x-1570.)>52.)pool=1.;
 vec2 d=(w-vec2(1690.,978.))/vec2(132.,97.);
 if(abs(w.x-1690.)>35.&&dot(d,d)<1.)pool=.46;
 if(pool>.01&&c.b>c.r+.04&&c.g>c.r+.035){
  vec2 u=w*vec2(.052,.33);
  float current=t*pool;
  float chop=nz(u+vec2(-current*.47,current*.21));
  float swell=nz(u*vec2(.56,.49)+vec2(-current*.32,-current*.71));
  float r=chop*.60+swell*.40;
  float glint=smoothstep(.73,.96,r)*(.25+sun);
  result+=vec3(.019,.104,.112)*(r-.06);
  result+=mix(vec3(.89,.65,.33),vec3(.28,.46,.62),dusk)*glint;
  result*=.93+.12*chop;
 }
 return result;
}
void main(){
 vec2 p=v*R;
 if(p.x<VW.x||p.y<VW.y||p.x>VW.x+VW.z||p.y>VW.y+VW.w){gl_FragColor=texture2D(S,v);return;}
 float pr=mask(p);
 if(pr>.99){gl_FragColor=texture2D(S,v);return;}
 vec2 world=(p-VW.xy)/ZC.z+CAM+ZC.xy;
 float time=T*ENV.w;
 float water=0.;
 if(ENV.x>.5)water=smoothstep(128.,134.,world.y)*(1.-smoothstep(151.,158.,world.y));
 float crest=0.;
 float field=0.;

 /* deslocamentos: ondas de choque radiais e o campo da barreira */
 vec2 off=vec2(0.);
 for(int i=0;i<4;i++){vec4 w=WV[i];if(w.w>.01){vec2 d=p-w.xy;float r=length(d)+.001;float b=exp(-(r-w.z)*(r-w.z)/28.);off+=d/r*b*w.w;}}
 if(GT.z>.01){float dx=p.x-GT.x;float b=exp(-dx*dx/180.)*(1.-smoothstep(40.,110.,abs(p.y-GT.y)));off.x+=sin(p.y*.23+T*7.)*b*GT.z*(1.4+GT.w*2.4);}
 // Deslocamentos curtos, ancorados no chão. A máscara de golpes e
 // o modo de movimento reduzido têm prioridade sobre a refração.
 if(water>.001){
  crest=sin(world.x*.081+world.y*.76+time*2.7)+sin(world.y*1.47-time*2.);
  off.x+=water*crest*.98;
 }
 if(ENV.y>.5&&world.y<195.&&ENV.w>.5){
  float hot=1.-smoothstep(96.,195.,world.y);
  off.x+=hot*1.1*sin(world.y*.29+time*5.3+world.x*.016);
 }
 if(ORB.w>.001&&abs(p.x-ORB.x)<ORB.z*4.&&abs(p.y-ORB.y)<ORB.z*4.){
  vec2 delta=p-ORB.xy;float r=length(delta)/max(ORB.z,1.);
  field=ORB.w*(1.-smoothstep(.65,3.75,r));
  off+=delta/(length(delta)+.5)*sin(r*6.-time*9.)*field*1.8;
 }
 off*=(1.-pr)*ENV.w;
 vec2 q=clamp(p+off,VW.xy+.5,VW.xy+VW.zw-.5);
 vec2 c0=(q-VW.xy)/VW.zw-.5;float e=dot(c0,c0);
 vec3 col;
 if(CH>.01&&pr<.5){vec2 dc=normalize(c0+.0001)*CH*smoothstep(.04,.3,e);col=vec3(texture2D(S,(q+dc)/R).r,texture2D(S,q/R).g,texture2D(S,(q-dc)/R).b);}
 else col=texture2D(S,q/R).rgb;
 vec3 base=col;
 vec2 wp=world;float ny=(q.y-VW.y)/VW.w;
 if(QF>.5&&pr<.5){
  // Luz oblíqua entre árvores e telhados. A posição não desliza
  // quando a câmera acompanha o personagem ou aproxima o cenário.
  if(ENV.z>.01){
   float lane=wp.x*.042+wp.y*.022+time*.12;
   float sun=smoothstep(.22,1.7,sin(lane)+.73*sin(lane*2.27+1.3));
   col+=vec3(.109,.078,.035)*sun*ENV.z*(1.-ny)*(.42+col);
  }
  if(ENV.y>.01){
   float smoke=fb(wp*vec2(.012,.021)+vec2(-time*.16,time*.38));
   col=mix(col,vec3(.23,.105,.18),smoothstep(.48,.98,smoke)*.29*(1.-ny));
   col+=vec3(.115,.044,.009)*smoothstep(.19,.59,col.r-col.b)*(.36+.73*smoke);
  }
  if(water>.01){
   col+=water*smoothstep(1.25,1.96,crest)*vec3(.48,.35,.16);
   col+=vec3(.018,.067,.086)*water;
  }
  if(field>.01)col+=field*vec3(.17,.085,.32);
  /* Shibuya: poeira e fumaça em camadas, ancoradas no mundo */
  if(ATM.x>.01&&ENV.y<.5){float n=fb(wp*vec2(.011,.022)+vec2(T*.12,-T*.03));col=mix(col,vec3(.56,.49,.41),ATM.x*.17*smoothstep(.42,.9,n));col+=vec3(.05,.035,.02)*ATM.x*(1.-ny)*.6;}
  /* Psicopomba: céu esmeralda que pulsa e tinge as sombras */
  if(ATM.y>.01){float pu=.5+.5*sin(T*1.5);col+=vec3(.03,.2,.13)*ATM.y*pow(1.-ny,2.2)*(.45+.55*pu)*.7;float l=dot(col,vec3(.3,.59,.11));col=mix(col,col*vec3(.86,1.07,.98),ATM.y*.35*(1.-l));}
  /* névoa violeta rente ao chão + véu de chuva fantasma */
  if(ATM.z>.01){float n=fb(wp*vec2(.009,.03)+vec2(T*.06,T*.015));col=mix(col,vec3(.44,.31,.64),ATM.z*.2*n*smoothstep(.3,1.,ny));
   if(QF>1.5){float cx=floor((wp.x+q.y*.3)/3.);float s=fract(q.y*.012-T*1.7+h1(vec2(cx,7.))*9.);col+=vec3(.22,.14,.32)*ATM.z*step(.93,h1(vec2(cx,1.)))*smoothstep(.0,.05,s)*(1.-smoothstep(.05,.16,s))*.6;}}
  /* Belt: vapor industrial subindo */
  if(ATM.w>.01){float n=fb(vec2(wp.x*.018,wp.y*.012+T*.55));col=mix(col,vec3(.8,.78,.74),ATM.w*.22*smoothstep(.55,.92,n)*smoothstep(.1,.8,ny));}
 }
 if(CITY.x>.5)col=shibuyaLight(col,world,(p-VW.xy)/VW.zw,time);
 /* Tensão Vital nas bordas (violeta), Risco perto de romper (pulso rubro), despertar (grade violeta) */
 float edge=smoothstep(.1,.42,e);
 col+=vec3(.16,.05,.24)*TN.x*edge*.32;
 col+=vec3(.34,.02,.12)*smoothstep(.6,1.,TN.y)*edge*(.55+.45*sin(T*7.5))*.4;
 col=mix(col,col*vec3(1.06,.9,1.16)+vec3(.02,0.,.04),TN.z*.45);
 /* Lâmina Negra: a luz em volta da lâmina é devorada (com borda de ruído) */
 if(BL.w>.01){float d=length(q-BL.xy)/BL.z;float k=BL.w*(1.-smoothstep(.35,1.,d+(nz(q*.35+T*4.)-.5)*.35));col*=1.-k*.42*(1.-pr);}
 /* dessaturação: global (humor) e fora do plano de combate (clímax) */
 float lum=dot(col,vec3(.299,.587,.114));
 float dsat=DS;if(FC.w>.01){vec2 d=(q-FC.xy)/vec2(1.,.78);dsat=max(dsat,FC.w*smoothstep(FC.z*.82,FC.z*1.45,length(d)));}
 col=mix(col,vec3(lum)*vec3(.93,.92,1.),dsat*(1.-pr));
 /* vinheta; no clímax ela fica aberta do lado da ameaça */
 vec2 vc=c0-VG.yz*VG.w*.16;float vg=smoothstep(.12,.55,dot(vc,vc)*1.15);col*=1.-VG.x*vg*(1.-pr*.7);
 /* punch do áudio: contraste curto nos golpes pesados e nos stings */
 col=mix(col,(col-.5)*1.18+.52,PU);
 /* Sombras frias, luz solar e compressão suave das altas luzes. */
 float luma=dot(col,vec3(.2126,.7152,.0722));
 col+=vec3(-.025,.011,.058)*luma*(1.-luma)*3.;
 col+=vec3(.044,.016,-.024)*smoothstep(.48,.92,luma);
 col=mix(col,col*col*(3.-2.*col),.115);
 /* onde há telegraph, a cor da cena volta inteira */
 col=mix(col,base,pr*.85);
 gl_FragColor=vec4(col,1.);
}`;

/* =====================================================================
   Efeitos por sprite (2D, máscaras geradas uma vez e guardadas em cache)
   ===================================================================== */
/* rim light: pixels da borda direita/superior do quadro; cor por estado */
const RIMC=new WeakMap();
function rimOf(img,col){let m=RIMC.get(img);if(!m){m={};RIMC.set(img,m)}let c=m[col];if(c)return c;const w=img.width,h=img.height,one=(dx,dy)=>{const[k,g]=mkC(w,h);g.drawImage(img,0,0);g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,w,h);g.globalCompositeOperation='destination-out';g.drawImage(img,dx,dy);return k};
 const[k,g]=mkC(w,h);g.drawImage(one(-1,0),0,0);g.drawImage(one(0,1),0,0);return m[col]=k}
function rimFx(a,img){const p=P;if(a!==p||p.lie||p.necro)return;const aw=p.awakeMul>1,k=aw?.66:clamp(p.ten/100*.55+p.risk/100*.45+(p.buffT>0?.35:0),0,.85);if(k<.08)return;
 const col=aw?'#f2d2ff':p.risk>=76?'#ff8ab8':'#c98bff',ga=ctx.globalAlpha;ctx.globalAlpha=ga*k;ctx.drawImage(rimOf(img,col),-img.width/2,-FY);if(!aw&&p.risk>=76){ctx.globalAlpha=ga*k*.5;ctx.drawImage(rimOf(img,col),-img.width/2-1,-FY)}ctx.globalAlpha=ga}

/* aura bicolor do Jinichi (Tensão Passiva): anel de 2 px vermelho+preto com ruído estável;
   4 variantes pré-geradas trocadas a cada 8 quadros. Escura de propósito: não soma brilho
   e some quando o alvo pisca de dano. */
const AURC=new WeakMap();
function auraOf(img,v){let m=AURC.get(img);if(!m){m=[];AURC.set(img,m)}if(m[v])return m[v];const w=img.width+8,h=img.height+8,[c,g]=mkC(w,h),s=silhouette(img,'#000000');
 for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)if(dx*dx+dy*dy<=5&&(dx||dy))g.drawImage(s,4+dx,4+dy);
 g.globalCompositeOperation='destination-out';g.drawImage(img,4,4);g.globalCompositeOperation='source-over';
 const d=g.getImageData(0,0,w,h),D8=d.data,r=prng(9001+v*77+img.width*13+img.height);
 for(let i=0;i<D8.length;i+=4){if(!D8[i+3])continue;const n=r();if(n<.14){D8[i+3]=0;continue}const red=r()<.55,vi=v>=4;if(v>=8){D8[i]=red?178:50;D8[i+1]=red?249:173;D8[i+2]=255;D8[i+3]=220;continue}D8[i]=vi?(red?180:30):(red?196:12);D8[i+1]=vi?(red?92:8):(red?24:4);D8[i+2]=vi?(red?255:52):(red?40:10);D8[i+3]=red?200+((r()*55)|0):235}
 g.putImageData(d,0,0);return m[v]=c}
function auraFx(a,img){if(!a.aura||a.lie||a.hidden)return;if(a.hitT>0&&(a.hitT&2))return;const ga=ctx.globalAlpha;ctx.globalAlpha=ga*.9;ctx.drawImage(auraOf(img,((G.t>>3)&3)+(a.aura==='v'?4:a.aura==='ice'?8:0)),-img.width/2-4,-FY-4);ctx.globalAlpha=ga}

/* Lâmina Negra / Katana Bruta: núcleo que devora luz, borda emissiva fina, rastro direcional.
   Sem alocação: rastro em buffer circular fixo. Chamada no lugar do cano quando P.blade. */
const BLT=new Float32Array(24);let BLI=0,BLN=0;const BNZ=[];
function bladeNoise(v){if(BNZ[v])return BNZ[v];const[c,g]=mkC(14,14),d=g.createImageData(14,14),r=prng(4242+v);for(let y=0;y<14;y++)for(let x=0;x<14;x++){const dd=Math.hypot(x-6.5,y-6.5)/7,n=r(),i=(y*14+x)*4;d.data[i]=8;d.data[i+1]=2;d.data[i+2]=14;d.data[i+3]=dd<1&&n>.45+dd*.4?150*(1-dd*.6):0}g.putImageData(d,0,0);return BNZ[v]=c}
function drawBlackBlade(x,y,ang,len,atk){const ca=Math.cos(ang),sa=Math.sin(ang),hx=x+ca*4,hy=y+sa*4,tx=x+ca*len,ty=y+sa*len;
 /* rastro de velocidade: últimas posições da ponta */
 BLT[BLI*2]=tx;BLT[BLI*2+1]=ty;BLI=(BLI+1)%12;BLN=atk?Math.min(12,BLN+1):Math.max(0,BLN-2);
 if(BLN>2){ctx.globalCompositeOperation='source-over';for(let i=1;i<BLN;i++){const j=(BLI-1-i+24)%12,k=(BLI-i+24)%12,a=1-i/BLN;ctx.globalAlpha=a*.55;ctx.fillStyle=i&1?'#1a0a24':'#3a1a5a';ctx.beginPath();ctx.moveTo(hx,hy);ctx.lineTo(BLT[k*2],BLT[k*2+1]);ctx.lineTo(BLT[j*2],BLT[j*2+1]);ctx.fill()}ctx.globalAlpha=1}
 /* halo de ruído escuro (luz devorada) */
 const v=(G.t>>2)&3;for(let i=0;i<3;i++){const k=.3+i*.3;ctx.globalAlpha=atk?.5:.32;ctx.drawImage(bladeNoise((v+i)&3),Math.round(x+ca*len*k-7),Math.round(y+sa*len*k-7))}ctx.globalAlpha=1;
 /* corpo: cunha negra; fio emissivo só de um lado (controlado, 1 px) */
 const nx=-sa,ny=ca;ctx.fillStyle='#040207';ctx.beginPath();ctx.moveTo(hx+nx*1.6,hy+ny*1.6);ctx.lineTo(tx,ty);ctx.lineTo(hx-nx*1.6,hy-ny*1.6);ctx.fill();
 ctx.strokeStyle='#e4c2ff';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(hx+nx*1.6,hy+ny*1.6);ctx.lineTo(tx,ty);ctx.stroke();ctx.strokeStyle='rgba(150,90,220,.7)';ctx.beginPath();ctx.moveTo(hx-nx*1.6,hy-ny*1.6);ctx.lineTo(tx,ty);ctx.stroke();
 ctx.fillStyle='#ffffff';ctx.fillRect(Math.round(tx),Math.round(ty),1,1);
 ctx.fillStyle='#2a2430';ctx.fillRect(Math.round(x-1),Math.round(y-1),3,3);
 POST.bladeAt(x+ca*len*.55,y+sa*len*.55,atk?.8:.45)}

/* =====================================================================
   Integração: humor do áudio -> uniforms; menu de qualidade; medidor
   ===================================================================== */
(function hookAudio(){const st=MUS.state,du=MUS.duck,sg=MUS.sting;
 MUS.state=function(n){POST.mood=n;return st.apply(this,arguments)};
 if(du)MUS.duck=function(){POST.punch=Math.max(POST.punch,.22);return du.apply(this,arguments)};
 MUS.sting=function(){POST.punch=Math.max(POST.punch,.6);POST.chroma=Math.max(POST.chroma,1);return sg.apply(this,arguments)}})();
function qualMenu(back){openMenu({sheet:true,title:'GRÁFICOS',sub:'Atual · '+QUAL[QL].n+(POST.on?' · WEBGL':' · CANVAS')+' · '+Math.round(POST.fps)+' FPS',items:QUAL.map((q,i)=>({t:(i===QL?'▸ ':'')+q.n+' — '+['Luz 2D · econômico','Brilho e atmosfera','Brilho intenso e efeitos 2×'][i],fn:()=>{QMAN=true;try{localStorage.setItem('chumon_q',i)}catch(e){}POST.setQ(i);back&&back()}})).concat([{t:'VOLTAR',fn:()=>back&&back()}]),back:true})}
/* medidor de desempenho: tecla F3 ou ?perf na URL */
const PERF={on:/[?&]perf/.test(location.search),el:null,
 draw(){if(!this.on)return;if(!this.el){this.el=document.createElement('div');this.el.style.cssText='position:fixed;left:4px;bottom:4px;z-index:50;font:12px monospace;color:#9fe8ff;background:rgba(0,0,0,.6);padding:2px 6px;pointer-events:none';document.body.appendChild(this.el)}
  if(G.t%6===0){
   const pools=[PFREE,FFREE,ENP,EPP,HZP],sum=k=>pools.reduce((n,p)=>n+p[k],0);
   this.el.textContent=Math.round(POST.fps)+' FPS · '+frameMs.toFixed(1)+' ms · '+(POST.on?'GL':'2D')+
    ' · hitstop '+G.hitstop+' · activeCount '+sum('activeCount')+' · poolMisses '+sum('poolMisses')+
    ' · PCM '+(MUS.decodedMiB||0).toFixed(1)+' MiB · '+G.zone+' / '+G.room+(P?' · '+Math.round(P.x)+','+Math.round(P.y):'')+' · F4 volumes · F5 grade'
  }
 },
 volumes(){
  if(!this.on||!G.scene||!P)return;
  ctx.save();worldBegin();
  if(this.grid&&cityView(G.name)){
   ctx.save();viewBegin();ctx.fillStyle='#b3e7ff63';
   for(let i=0;i<=CITY_FRAME.cols;i++)ctx.fillRect(Math.min(VIEW.w-1,i*CITY_FRAME.tile),0,1,VIEW.h);
   for(let j=0;j<=CITY_FRAME.rows;j++)ctx.fillRect(0,Math.min(VIEW.h-1,j*CITY_FRAME.tile),VIEW.w,1);
   ctx.restore()
  }else if(this.grid){ctx.strokeStyle='#92acff50';for(let x=0;x<VIEW.w+16;x+=16)for(let y=0;y<VIEW.h+16;y+=16)ctx.strokeRect(Math.floor(cam.x/16)*16+x+.5,Math.floor(cam.y/16)*16+y+.5,16,16)}
  if(this.boxes){
   ctx.strokeStyle='#fc8a52';for(const r of G.scene.solids||[])ctx.strokeRect(r.x,r.y,r.w,r.h);
   ctx.strokeStyle='#76ffd8';ctx.strokeRect(P.x-5,P.y-5,10,5);
   ctx.strokeStyle='#ff506b';if(!G.cut)for(const a of G.scene.targets?.()||[]){ctx.beginPath();ctx.arc(a.x,a.y,a.r,0,Math.PI*2);ctx.stroke()}
  }
  ctx.restore()
 }};
addEventListener('keydown',e=>{if(PERF.on&&['F4','F5'].includes(e.key)){e.preventDefault();const k=e.key==='F4'?'boxes':'grid';PERF[k]=!PERF[k]}});
addEventListener('keydown',e=>{if(e.key==='F3'){PERF.on=!PERF.on;if(PERF.el)PERF.el.hidden=!PERF.on;e.preventDefault()}});

/* =====================================================================
   Atlas por capítulo: todos os quadros de inimigos/chefe num único canvas
   (prateleiras por altura). blit() desenha a região; o canvas original fica
   só para o hit-flash (silhueta em cache).
   ===================================================================== */
const ATLAS={list:[],pack(name,imgs){const L=imgs.filter(i=>i&&i.width&&!i.__a).sort((a,b)=>b.height-a.height);if(!L.length)return null;
  const AW=2048;let x=0,y=0,rh=0;const pos=[];for(const im of L){if(x+im.width+2>AW){x=0;y+=rh+2;rh=0}pos.push(im,x,y);x+=im.width+2;rh=Math.max(rh,im.height)}
  const AH=y+rh;if(AH>4096)return null;const[c,g]=mkC(AW,AH);for(let i=0;i<pos.length;i+=3){g.drawImage(pos[i],pos[i+1],pos[i+2]);pos[i].__a={cv:c,sx:pos[i+1],sy:pos[i+2]}}
  const a={name,cv:c,n:pos.length/3,w:AW,h:AH};this.list.push(a);return a}};
function blit(im,x,y){const a=im.__a;if(a)ctx.drawImage(a.cv,a.sx,a.sy,im.width,im.height,x,y,im.width,im.height);else ctx.drawImage(im,x,y)}
function packCh1(){if(ATLAS.list.some(a=>a.name==='cap1'))return;const L=[];for(const k in ESPR){const v=ESPR[k];if(Array.isArray(v))L.push(...v);else L.push(v)}ATLAS.pack('cap1',L)}
function packCh2(){if(ATLAS.list.some(a=>a.name==='cap2'))return true;if(Object.keys(C2I).length<Object.keys(C2ART).length)return false;ATLAS.pack('cap2',Object.values(C2I).map(ART.relief));return true}
/* Aquecimento com orçamento por intervalo ocioso. */
function prewarm(){const jobs=[packCh1];
 // Mapas grandes e máscaras ficam para a primeira visita. Os dados de
 // colisão e os atlas só são preparados quando os sprites estão prontos.
 if(!TOUCH)jobs.push(()=>{if(C2ENVN===C2ENVT)c2Init()});
 const ric=window.requestIdleCallback||(f=>setTimeout(()=>f({timeRemaining:()=>8}),50));
 const run=d=>{
  const until=performance.now()+4;
  let count=Math.min(2,jobs.length);
  while(count-->0&&d.timeRemaining()>3&&performance.now()<until){
   try{jobs.shift()()}catch(e){console.warn(e)}
  }
  if(jobs.length)ric(run)
 };ric(run)}

/* Bloom no buffer de jogo, sem ler pixels na CPU. A base nítida fica em resolução nativa.
   Na ausência de GL, mantém contraste, cor e luz de impacto com composição 2D. */
const Lente=(()=>{
 let near,far,veil,last='',bloomTime=-10,bloomScene,oldX,oldY;
 function finish(){
  if(!G.scene||G.fade>=.985||G.name==='title'||G.name==='prologue')return;
  const {x,y,w,h}=VIEW,hot=G.name==='yard'||G.name==='studio'||G.name==='corridor'||G.name==='schoolLoop'||G.scene.period==='fire',
   ash=G.name==='epi'||G.scene.period==='ash',key=w+'x'+h+':'+(hot?2:ash?1:0)+QL+Number(POST.on);
  if(key!==last){
   last=key;bloomTime=-10;
   const [mask,g]=mkC(w,h);veil=mask;
   near=mkC(Math.ceil(w/3),Math.ceil(h/3));far=mkC(Math.ceil(w/10),Math.ceil(h/10));
   const rim=g.createRadialGradient(w*.51,h*.46,Math.min(w,h)*.29,w*.5,h*.5,Math.hypot(w,h)*.53);
   rim.addColorStop(0,'#14122e00');rim.addColorStop(1,hot?'#1d0a286e':'#19102e68');
   const top=g.createLinearGradient(0,0,0,h);
   top.addColorStop(0,hot?'#e843201b':ash?'#a69ffa24':'#ffbc631a');top.addColorStop(.6,'#8f719400');top.addColorStop(1,'#27225028');
   g.fillStyle=top;g.fillRect(0,0,w,h);
   if(!POST.on){g.fillStyle=rim;g.fillRect(0,0,w,h)}
  }
  ctx.save();screenBegin();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();
  const k=1-(G.fade||0);
  if(QL>0){
   const [c,g]=near,[d,e]=far;
   // Só o halo difuso pode sobreviver a um quadro em cena parada.
   // Base, interface, ameaças e luz de impacto continuam a 60 Hz.
   if(G.t-bloomTime>=2||bloomScene!==G.scene||oldX!==cam.x||oldY!==cam.y||G.cut||G.scene.combat||G.flash){
   bloomTime=G.t;bloomScene=G.scene;oldX=cam.x;oldY=cam.y;
   g.imageSmoothingEnabled=true;g.globalCompositeOperation='copy';g.drawImage(cv,x,y,w,h,0,0,c.width,c.height);
   g.globalCompositeOperation='color-burn';g.fillStyle='#434343';g.fillRect(0,0,c.width,c.height);
   e.imageSmoothingEnabled=true;e.drawImage(c,0,0,d.width,d.height);
   }
   ctx.imageSmoothingEnabled=true;ctx.globalCompositeOperation='screen';
   const city=G.name==='cidade';
   ctx.globalAlpha=(POST.on?.24:.32)*k*(city?.76:1);ctx.drawImage(c,x,y,w,h);
   ctx.globalAlpha=(city?.26:hot?.56:.37)*k;ctx.drawImage(d,x,y,w,h)
  }
  ctx.globalCompositeOperation='source-over';ctx.globalAlpha=k;
  ctx.drawImage(veil,x,y);
  if(!POST.on){
   if(!RM&&POST.punch>.05){
    ctx.globalCompositeOperation='screen';ctx.fillStyle='#ffbf8f';ctx.globalAlpha=k*POST.punch*.14;ctx.fillRect(x,y,w,h)
   }
  }
  ctx.restore()
 }
 return {finish}
})();
