// Acabamento na grade lógica. Nenhum dos desenhos consome o RNG da partida.
// Os fundos são canvases privados do jogo. Pintar uma vez antes do primeiro blit
// evita uma segunda cópia de cada mapa na memória do telefone.
const ART = (() => {
  const painted = new WeakSet(), lit = new WeakSet();
  const sand = /^a_(d[1-5]|dune|route|escape)$/;
  const tau = Math.PI * 2;
  function pixel(g, x, y, c, w=1, h=1) {
    g.fillStyle=c;
    g.fillRect(Math.round(x),Math.round(y),w,h);
  }
  function oval(g,x,y,w,h,c) {
    g.fillStyle=c;
    for(let j=-h;j<=h;j++){
      const r=Math.round(w*Math.sqrt(1-j*j/(h+.4)**2));
      g.fillRect(Math.round(x)-r,Math.round(y)+j,2*r+1,1);
    }
  }
  function carve(g,x,y,r,random) {
    const h=Math.ceil(r*(.45+random()*.55)), slope=random()*.35-.175;
    oval(g,x+r*.36,y+1,r*1.18,Math.ceil(r*.37),'#632d454f');
    const face=['#592b39','#723546','#914451','#ac5652','#c16957','#d88162','#e79970','#f6b27a','#ffdb9b'];
    const phase=random()*6;
    for(let i=-r;i<=r;i++){
      const a=i/r, edge=Math.sqrt(1-a*a);
      const cut=Math.floor(1.8*Math.sin(i*.32+phase)+.7*Math.sin(i*.73)+random());
      const top=Math.floor(-h*(.68+.32*edge)+i*slope+cut);
      const lip=Math.floor(top+r*.29*edge), base=Math.floor(edge*r*.25+cut*.46);
      const flank=Math.floor(Math.sin(i*.18+phase)*.9+Math.sin(i*.48)*.45-a*1.4);
      for(let j=top;j<=base;j++){
        const band=Math.floor((j-lip)/Math.max(2,r*.18))%3;
        const v=j===top?8:j<lip?7-a*.7:j===lip?6:j===base?0:
          3+flank+(band===1?-1:0)-(j>base-3?1:0);
        pixel(g,x+i,y+j,face[clamp(Math.round(v+(random()-.5)*.98),0,8)]);
      }
    }
  }
  // A silhueta do terreno vem da mesma máscara que hVoid. As saídas
  // continuam livres. Preservar poço, lajes, ossos e portões do mapa original.

  let cliff;
  function sandstone(){
    if(cliff)return cliff;
    const size=384,random=prng(13277);
    cliff=document.createElement('canvas');cliff.width=cliff.height=size;
    const g=cliff.getContext('2d');
    g.fillStyle='#853e49';g.fillRect(0,0,size,size);
    for(let y=0;y<size;y+=24)for(let x=0;x<size;x+=42){
      const cx=x+(random()*22|0),cy=y+(random()*13|0),r=22+(random()*21|0);
      const id=random();
      for(const dx of [-size,0,size])for(const dy of [-size,0,size])
        rock(g,cx+dx,cy+dy,r,()=>id);
    }
    return cliff;
  }
  function outside(sc){
    if(!sand.test(sc.key))return;
    const g=ctx;
    g.save();
    g.fillStyle=g.createPattern(sandstone(),'repeat');
    g.fillRect(Math.floor(cam.x)-18,Math.floor(cam.y)-18,VIEW.w+36,VIEW.h+36);
    g.restore();
  }
  function dunes(g,w,h,key,mask,random){
    const data=mask.getContext('2d').getImageData(0,0,w,h).data;
    const open=(x,y)=>x>=0&&x<w&&y>=0&&y<h&&data[(y*w+x)*4]>127;
    const gate=key==='a_d5';
    const limit=gate?w-94:w;
    const tile=sandstone();
    g.fillStyle=g.createPattern(tile,'repeat');
    for(let y=0;y<h;y++){
      let start=-1;
      for(let x=0;x<=limit;x++){
        const cliffHere=x<limit&&!open(x,y)&&!open(x,y+5)&&!open(x,y-4);
        if(cliffHere&&start===-1)start=x;
        if(!cliffHere&&start!==-1){g.fillRect(start,y,x-start,1);start=-1}
      }
    }
    // Bancadas menores na linha de contato com a areia.
    for(let y=1;y<h-1;y+=3)for(let x=1;x<limit-1;x+=4){
      if(!open(x,y))continue;
      const dx=+open(x-4,y)-open(x+4,y),dy=+open(x,y-3)-open(x,y+3);
      if(!dx&&!dy||x<6||x>w-6||y<6||y>h-6)continue;
      if(random()<.25)rock(g,x+dx*9,y+dy*6,6+(random()*10|0),random);
      for(let i=0;i<3;i++){
        const j=random()*15;
        const sx=x-dx*j+random()*5, sy=y-dy*j+random()*3;
        pixel(g,sx,sy,'#92465488',2);pixel(g,sx,sy-1,'#ffdf9f');
      }
    }
    for(let i=0;i<w*h/5600;i++){
      const x=random()*w|0,y=random()*h|0;
      if(!open(x,y)||x>=limit)continue;
      const length=20+random()*54,bend=random()*6;
      for(let n=0;n<4;n++){
        for(let t=0;t<length;t++){
          const xx=x+t,yy=Math.round(y+n*4-t*.32+4*Math.sin(bend+t*.057+n*.18));
          if(!open(xx,yy)||xx>=limit)continue;
          g.globalAlpha=Math.sin(Math.PI*t/length)*(.32-.05*n);
          pixel(g,xx,yy,'#bb6d63');pixel(g,xx,yy+1,'#ffefbc');
        }
      }
      g.globalAlpha=1;
      if(random()<.67){
        for(let j=0;j<5;j++){
          const px=x+Math.floor(random()*16),py=y+Math.floor(random()*7);
          pixel(g,px,py,'#8e4b51aa',3);pixel(g,px,py-1,'#df916b',2);pixel(g,px,py-1,'#fff3bf');
        }
      }
    }
    if(key==='a_dune'){
      for(const [x,y,r] of [[245,323,39],[277,324,27],[301,329,17],[260,343,22],[282,348,11],[319,337,7],[629,502,38],[594,508,21],[568,514,8],[592,320,9],[323,506,7]])
        rock(g,x,y,r,random);
    }
  }

  function map(c,key){
    if(!c||painted.has(c))return c;
    const w=c.width,h=c.height,g=c.getContext('2d'),mask=C2ENV[key+'_m'];
    if(sand.test(key)&&!mask)return c;
    let seed=712;
    for(const ch of key)seed=(seed*31+ch.charCodeAt(0))|0;
    const random=prng(seed);
    g.save();
    g.globalCompositeOperation='source-atop';
    if(sand.test(key))dunes(g,w,h,key,mask,random);
    else{
      const school=/^(apt|room_|classroom|corClean)/.test(key);
      const street=/^(street|dogen|scr|alley)$/.test(key);
      const psico=/^(t[1-4]|ninho|fonte|corrente|covil|cave)$/.test(key);
      const hot=/^(cor|arena)$/.test(key);
      const gold=key.startsWith('a_');
      const light=school?'#ffedbf':street?'#ccdfff':psico?'#78ffd4':hot?'#ff9b52':gold?'#ffde87':'#ffc471';
      // Luz recortada das janelas e reflexos entre as fachadas.
      if(school||street){
        const y=school?Math.floor(h*.38):Math.floor(h*.51);
        const stride=school?136:214;
        for(let x=26;x<w;x+=stride){
          if(street&&random()<.28)continue;
          const end=y+Math.round(h*(.18+.24*random()));
          for(let j=y;j<end;j++){
            const k=(j-y)/(end-y);
            g.globalAlpha=(1-k)*.15;
            for(let n=0;n<3;n++)pixel(g,x+n*18+(j-y)*.56,j,light,16);
          }
        }
        g.globalAlpha=1;
      }
      for(let i=0;i<w*h/1600;i++){
        const x=random()*w|0,y=random()*h|0;
        if(y<h*.42&&!psico)continue;
        if(psico){
          for(let n=0;n<6;n++){
            const u=x+(random()*13|0),v=y+(random()*6|0);
            pixel(g,u,v,'#1122348c',2);
            pixel(g,u+n%2,v-1,n===1?'#9dc675a0':'#58b17f75',1,2);
          }
        }else if(street||hot){
          const r=1+(random()*3|0);
          pixel(g,x,y,'#1c122957',r+1);pixel(g,x,y-1,hot?'#f29b5390':'#cfa878aa',r);
          pixel(g,x+4,y+1,'#251e364f',2);
        }else{
          pixel(g,x,y,'#22183233',4);pixel(g,x,y+1,'#ffedc433',3);
        }
      }
      for(let x=24;x<w;x+=110+(random()*90|0)){
        const y=h*(.15+.46*random()),radius=80+random()*80;
        const grad=g.createRadialGradient(x,y,1,x,y,radius);
        grad.addColorStop(0,light+'26');grad.addColorStop(1,light+'00');
        g.fillStyle=grad;g.fillRect(x-radius,y-radius,radius*2,radius*2);
      }
    }
    const edge=g.createLinearGradient(0,0,0,h);
    edge.addColorStop(0,'#180d253d');edge.addColorStop(.19,'#180d2500');
    edge.addColorStop(.78,'#180d2500');edge.addColorStop(1,'#180d2530');
    g.fillStyle=edge;g.fillRect(0,0,w,h);
    g.restore();painted.add(c);
    return c;
  }
  // Reutilizar os blocos de arenito nas sete áreas, inclusive no modo 2D.
  const stones=new Map();
  function rock(g,x,y,r,random){
    const id=r*4+(random()*4|0);
    let c=stones.get(id);
    if(!c){
      c=document.createElement('canvas');c.width=r*4+8;c.height=r*3+12;
      carve(c.getContext('2d'),2*r+4,2*r+5,r,prng(id*193));
      stones.set(id,c);
    }
    g.drawImage(c,x-2*r-4,y-2*r-5);
  }

  // Luz vinda do alto à esquerda, bem estreita para não substituir o contorno.
  // Trabalhar no próprio quadro antes de empacotar no atlas.
  function relief(c){
    if(!c||lit.has(c))return c;
    const w=c.width,h=c.height,g=c.getContext('2d'),im=g.getImageData(0,0,w,h),a=im.data;
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const i=(y*w+x)*4;
      if(!a[i+3])continue;
      const light=y<2||x<2||!a[i-8*w+3]||!a[i-5];
      const shade=y>=h-2||x>=w-2||!a[i+8*w+3]||!a[i+11];
      const dark=a[i]+a[i+1]+a[i+2]<95;
      if(light){
        a[i]+=dark?17:25;a[i+1]+=dark?13:19;a[i+2]+=dark?22:11;
      }else if(shade){
        a[i]*=.83;a[i+1]*=.82;a[i+2]=a[i+2]*.92+6;
      }else if(!dark){
        const k=(.45-y/h)*.19;
        a[i]+=a[i]*k;a[i+1]+=a[i+1]*k;a[i+2]+=Math.max(0,-k)*75;
      }
    }
    g.putImageData(im,0,0);lit.add(c);return c;
  }
  function wardrobe(pb,id,dir,x,top,hip){
    const a=Math.round(x),y=Math.round(top),belt=Math.round(hip)-1;
    if(id==='hakkai_belt'||id==='hakkai'){
      if(dir==='d')for(let i=0;i<3;i++)pb.set(a,y+3+i*3,PK('#b3adab'));
      if(dir==='u'){
        lineP(pb,a-3,y+2,a,y+4,PK('#474059'));
        lineP(pb,a,y+4,a+3,y+2,PK('#39364d'));
      }
      pb.set(a-2,belt,PK('#81718b'));pb.set(a-1,belt,PK('#bfb0ae'));
    }else if(id==='malik_b'){
      for(let j=0;j<7;j++){
        const px=a+(dir==='s'?0:3)-Math.floor(j*.5);
        pb.set(px,y+2+j,PK(j%3?'#b3422c':'#ffe598'));
        pb.set(px-1,y+2+j,PK('#672431'));
      }
    }else if(id==='jinichi'||id==='estein'||id==='sora'){
      const c=PK(id==='sora'?'#b694b5':'#ebbd60');
      pb.set(a,belt,c);pb.set(a-1,belt,c);
    }
  }
  function shadow(a,x,y,z){
    const k=(a.alpha??1)*clamp(1-z/60,.18,1);
    ctx.save();
    ctx.globalAlpha=k;
    const r=a.lie?13:7;
    oval(ctx,x+3,y,r+2,3,'#26162b42');
    oval(ctx,x,y,r,2,'#190e2559');
    if(!a.lie&&z<1){
      pixel(ctx,x-4,y,'#21152680',3);pixel(ctx,x+1,y,'#21152680',3);
    }
    ctx.restore();
  }
  // Partículas analíticas: o mesmo quadro congelado sempre produz a mesma arte.
  // A onda percorre a altura da chama. Cada crista cresce, desprende e se extingue.
  const ignitions=new WeakMap();
  function crimson(a,x,y,front){
    if(a.id!=='jinichi'||!a.aura||a.lie||a.hidden)return;
    let clock=ignitions.get(a);
    if(!clock){
      clock={start:G.t};ignitions.set(a,clock)
    }
    const age=G.t-clock.start,t=RM?age*.23:age;
    const dune=G.name==='a3dune',duel=dune&&G.scene.duel;
    const beat=duel?G.scene.runTime%104:-100;
    const punch=RM?0:Math.max(0,1-Math.abs(beat-23)/12,1-Math.abs(beat-75)/9);
    const ignition=RM?0:Math.max(0,1-age/24);
    const surge=Math.pow(.5+.5*Math.sin(t*.126-.8),2);
    const scale=(dune?1:.79)*(RM?.82:1);
    const reach=scale*(.84+.29*surge+.3*punch+.55*ignition);
    const sway=Math.sin(t*.101)*7+Math.sin(t*.21)*3;
    const dark='#18051a',red='#f20a30',hot='#ff6748';
    ctx.save();ctx.globalAlpha=a.alpha??1;
    if(!front){
      glow(x,y-22,42+22*surge+18*punch,'#ff0829',.32+.24*surge);
      oval(ctx,x,y-1,Math.round(17+11*surge),5,'#47081f7a');
      // Desenha em faixas de um pixel para preservar a grade mesmo com zoom.
      for(const side of [-1,1])for(let i=0;i<3;i++){
        const phase=(t/(i===1?31:43)+i*.31+(side===1?.18:0))%1;
        const lift=Math.max(0,(phase-.63)/.37);
        const top=Math.round(reach*(19+(i===0?62:46)*Math.sin(phase*Math.PI*.72)));
        const base=Math.round(lift*lift*top);
        const width=(i===0?11:7)*scale;
        for(let j=base;j<top;j++){
          const u=j/top,v=(j-base)/(top-base),wave=t*.184-j*.113+i*2.4+side;
          const r=Math.round(width*Math.sin((.20+.80*v)*Math.PI)*(1-lift*.65)*(1+.23*Math.sin(wave*1.65)));
          if(r<1)continue;
          const offset=6+i*4+Math.sin(Math.PI*u)*(7+5*surge)+u*(i===0?-6:8)+Math.sin(wave)*(4+5*u);
          const cx=x+side*offset*scale+sway*u,cy=y-2-j;
          pixel(ctx,cx-r,cy,dark,2*r+1);
          if(r>1)pixel(ctx,cx-r+1,cy,'#930528',2*r-1);
          if(r>2)pixel(ctx,cx-r*.62,cy,red,Math.ceil(r*1.24));
          if(r>3)pixel(ctx,cx-side*r*.38,cy,hot,1+Math.round(r*.18));
          if(r>5&&Math.sin(wave)>.35)pixel(ctx,cx-side*r*.38,cy,'#ffd492');
        }
      }
      for(let i=0;i<20;i++){
        const p=(t/(28+i%5*4)+i*.618)%1,side=i%2?1:-1;
        const cx=x+side*(11+p*(17+i%6*3)+Math.sin(t*.18+i)*4)*scale;
        const cy=y-3-p*(47+i%6*7)*reach;
        pixel(ctx,cx,cy,dark,3,4);pixel(ctx,cx+1,cy-1,red,1,4);
        if(p<.55)pixel(ctx,cx+1,cy,hot)
      }
    }else{
      // Línguas em primeiro plano atravessam os pés, sem encobrir o rosto.
      for(const side of [-1,1]){
        const p=(t/33+(side===1?.5:0))%1;
        const cx=x+side*(4+21*p)*scale,cy=y+2-38*p*p*scale;
        for(let j=0;j<14;j++){
          const k=j/14,xx=cx+side*(k*9+Math.sin(k*5+t*.16)*3),yy=cy-k*(10+14*p);
          const r=Math.ceil((1-k)*(1-p)*4);
          pixel(ctx,xx-r,yy,dark,2*r+1,2);pixel(ctx,xx-r+1,yy-1,red,r,2);
          if(r>1)pixel(ctx,xx,yy-1,hot)
        }
      }
    }
    ctx.restore()
  }
  function energy(a,x,y){
    if(a.lie||a.hidden)return;
    if(a.id==='jinichi'){if(a.aura)crimson(a,x,y,false);else ignitions.delete(a);return}
    const violet=a===P&&a.passiva, burnt=a.id==='malik_b';
    if(!violet&&!burnt)return;
    const t=RM?12:G.t;
    ctx.save();
    ctx.globalAlpha=a.alpha??1;
    if(burnt){
      for(let i=0;i<5;i++){
        const p=(i*13+t)%56;
        const sx=x+7+Math.sin(p*.14+i)*3,sy=y-27-p*.6;
        pixel(ctx,sx,sy,p<14?'#ffb140':'#52334288',2,2);
        if(p>21)pixel(ctx,sx-2,sy-2,'#39203755',4,3);
      }
    }else{
      const color='#ba75ff';
      for(let i=0;i<7;i++){
        const p=(i*13+t)%36,side=i%2?1:-1;
        const px=x+side*(9+(i%5)*2+p*.14),py=y-6-p;
        const len=2+i%3;
        for(let j=0;j<len;j++){
          pixel(ctx,px+side*j*.34,py-j,j<len/2?'#fffaff':color,j<len/2?2:1);
        }
      }
    }
    ctx.restore();
  }
  function moon(l){
    const x=Math.round(l.x),y=Math.round(l.y-14);
    ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(l.vy,l.vx));
    glow(0,0,23,'#b45cff',.35);
    for(let j=-14;j<=14;j++){
      const k=1-Math.abs(j)/14,px=Math.round(7-j*j*.072);
      const w=Math.round(6*k)+1;
      pixel(ctx,px-w-3,j,'#7822ce88',w+6);
      pixel(ctx,px-w-1,j,'#5814ab',w+3);
      pixel(ctx,px-w,j,'#120723',w);
      pixel(ctx,px,j,'#cf83ff',2);
      if(k>.18)pixel(ctx,px+1,j,'#fffaff');
    }
    for(let i=0;i<10;i++){
      const t=(i*7+l.t*2)%19;
      pixel(ctx,-6-t,Math.sin(i*4)*11,i%3?'#7425baaa':'#ca8bff',1+i%4);
    }
    ctx.restore();
  }
  function sting(e){
    ctx.save();ctx.translate(Math.round(e.x),Math.round(e.y));
    ctx.rotate(Math.atan2(e.ay,e.ax));
    const k=clamp(e.t/22,0,1);
    for(let j=-12;j<=12;j++){
      const x=21-Math.round(j*j*.055);
      pixel(ctx,x,j,'#77201a',3);
      pixel(ctx,x+1,j,'#ffc34a',2);
      if(Math.abs(j)<12*k)pixel(ctx,x+2,j,'#fff6bd');
      if(Math.abs(j)<8)pixel(ctx,x+4,j,'#ff8228');
    }
    ctx.restore();
  }
  function fracture(m,ji){
    if(!m.hidden){
      const x=m.x,y=m.y;
      for(let i=0;i<13;i++){
        const a=i*tau/13,len=14+(i*17)%24;
        for(let j=0;j<len;j++){
          const b=a+.1*Math.sin(j*.49+i);
          pixel(ctx,x+Math.cos(b)*j,y+Math.sin(b)*j*.46,j%7<3?'#ffcd70':'#9f4b39',2);
        }
      }
    }
    if(!ji.aura)return;
    // Fissuras assimétricas abertas pelo impacto na areia.
    for(let i=0;i<9;i++){
      const a=i*2.4;
      for(let r=3;r<18+(i*13)%33;r++){
        const x=ji.x+Math.cos(a)*r+Math.sin(r*.72+i)*1.5;
        const y=ji.y+Math.sin(a)*r*.44;
        pixel(ctx,x,y,'#2a0b17',3,2);
        if(r%7<5)pixel(ctx,x,y,'#eb1926',2);
      }
    }
  }
  // Atmosfera de baixa intensidade, após o mundo e antes do HUD e dos controles.
  function finish(){
    if(!G.scene)return;
    ctx.save();viewBegin();
    const w=VIEW.w,h=VIEW.h;
    const color=G.name==='title'||G.name==='prologue'?'#ffd27d':
      G.name.startsWith('a3')?'#ffe2a0':G.name.startsWith('c2')?'#79fbd8':'#efe3e7';
    const t=RM?0:G.t;
    if(G.cut||CINE||G.name==='school'||G.name==='classroom'){
      for(let i=0;i<18;i++){
        const x=((i*107+t*.09)%(w+6))-3,y=h+2-(i*63+t*(.09+i%3*.03))%(h+4);
        ctx.globalAlpha=.28+.2*Math.sin(t*.04+i);pixel(ctx,x,y,color);
      }
    }
    ctx.globalAlpha=1;
    const v=ctx.createRadialGradient(w/2,h*.46,Math.min(w,h)*.32,w/2,h*.5,Math.hypot(w,h)*.53);
    v.addColorStop(0,'#1c0d2700');v.addColorStop(1,G.cut||CINE?'#190b283e':'#190b281d');
    ctx.fillStyle=v;ctx.fillRect(0,0,w,h);
    ctx.restore();
  }
  // A corrente tem piso próprio, sem mapa de fundo. Bordas orgânicas com
  // o mesmo verde frio, musgo e fissuras das outras ilhas de Psico.
  let island;
  function ledge(x,y,flip){
    if(!island){
      const [c,g]=mkC(148,146),random=prng(7419);
      island=c;
      for(let i=0;i<138;i++){
        const u=(i-69)/70,d=Math.sqrt(1-u*u);
        const top=43-Math.round(39*d+3*Math.sin(i*.15)+random()*3);
        const rim=43+Math.round(37*d+3*Math.cos(i*.21)+random()*3);
        const end=rim+Math.round(d*(32+8*Math.sin(i*.34)+random()*9));
        for(let j=top;j<end;j++){
          const n=Math.sin(i*.13+j*.19)+Math.sin(i*.43-j*.7)+random()*1.6;
          const c=j<rim-3?(n>2?'#326651':n<0?'#173f3e':'#245741'):
            j<rim?(n>1?'#497951':'#203e36'):j<rim+4?'#0d2126':
            Math.sin(i*.41+j*.08)+n*.28>1?'#30303e':'#19192b';
          pixel(g,i+4,j,j===top?'#519268':c);
        }
        if(i%7===0)pixel(g,i+4,rim,'#428156',1,2+(random()*9|0));
      }
      for(let i=0;i<100;i++){
        const a=i*7.31,r=Math.sqrt(random());
        const x=72+Math.cos(a)*r*61,y=44+Math.sin(a)*r*31;
        pixel(g,x,y,'#132730',3,2);pixel(g,x,y-1,'#569771',2);
        if(i%9===0)pixel(g,x+1,y-2,'#a9efea');
      }
    }
    ctx.save();ctx.translate(x,Math.round(y));if(flip)ctx.scale(-1,1);
    ctx.drawImage(island,-68,-43);ctx.restore();
  }

  function charge(x,y,r,color,phase){
    const k=clamp(phase,0,1);
    ctx.save();
    for(let i=0;i<8;i++){
      const a=i*tau/8+(RM?0:G.t*.048),d=r*(1.16-.62*k);
      pixel(ctx,x+Math.cos(a)*d,y+Math.sin(a)*d*.74,i%2?color:'#fff2ce',i%2?2:1);
    }
    ctx.restore();
  }
  function target(x,y,r,ry,k,color){
    ctx.save();
    for(let j=0;j<4;j++){
      const a=j*Math.PI/2;
      const px=x+Math.cos(a)*r,py=y+Math.sin(a)*ry;
      for(let i=0;i<4;i++){
        pixel(ctx,px+Math.cos(a)*i,py+Math.sin(a)*i,i===0?'#fff5c8':color,2,2);
      }
    }
    ctx.strokeStyle=color;ctx.globalAlpha=.4+.5*clamp(k,0,1);ctx.lineWidth=1;
    ctx.beginPath();ctx.ellipse(x,y,r,ry,0,-Math.PI/2,tau*clamp(k,0,1)-Math.PI/2);ctx.stroke();
    ctx.restore();
  }
  function playerTrail(a,x,y){
    if(a.lie||a.hidden||RM)return;
    if(a.dashT>0||a.kTemp>0&&a.atkT>5){
      const dash=a.dashT>0,dx=dash?a.dvx:a.fx,dy=dash?a.dvy:a.fy;
      const color=a.katana||a.passiva?'#ba6cff':'#98e6ff';
      ctx.save();
      ctx.translate(x,y-17);ctx.rotate(Math.atan2(dy,dx));
      for(let i=0;i<7;i++){
        const p=(G.t*3+i*17)%24;
        ctx.globalAlpha=(1-p/24)*.8;
        pixel(ctx,-12-p,(i*13)%27-14,color,3+i%5);
      }
      ctx.restore();
    }
    if(a.guard&&a.id==='estein')charge(x+a.fx*13,y-18,14,'#84e3ff',.4);
  }
  return {ledge,charge,target,playerTrail,outside,hasCliffs:sc=>sand.test(sc.key),map,relief,wardrobe,shadow,energy,crimson,moon,sting,fracture,finish};
})();
