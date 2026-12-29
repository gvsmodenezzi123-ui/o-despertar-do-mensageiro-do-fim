// Acabamento na grade lógica. Nenhum dos desenhos consome o RNG da partida.
// Os fundos são canvases privados do jogo. Pintar uma vez antes do primeiro blit
// evita uma segunda cópia de cada mapa na memória do telefone.
const ART = (() => {
  const painted = new WeakSet(), lit = new WeakSet();
  const sand = /^a_(d[1-5]|dune|route|escape|bacia)$/;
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
    const compact=(key==='a_bacia'||key==='a_escape')&&HMASK[key];
    const data=compact||mask.getContext('2d').getImageData(0,0,w,h).data;
    const open=(x,y)=>x>=0&&x<w&&y>=0&&y<h&&(compact?data[y*w+x]===1:data[(y*w+x)*4]>127);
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
  // Folha transparente de Jinichi, 3 × 3 quadros de 48 px.
  const wisps=new Image();
  wisps.src='data:image/png;base64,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';
  // Nove quadros desenhados, uma paleta por tipo de Tensão. Máscara atrás do ator.
  const vapor=new Map();
  function energy(a,x,y){
    if(a.lie||a.hidden||!wisps.width)return;
    const active=a.aura||a.power||a.passiva||(a===P&&(a.eyesV||a.id==='estein'&&G.scene.zeus));
    if(!active)return;
    const hue=a.id==='jinichi'?null:a.id==='estein'||a.id==='kaiser'?'#ffc246':a.id==='lucios'||a.aura==='ice'?'#67deff':'#b273ff';
    let sheet=wisps;
    if(hue){
      if(!vapor.has(hue)){
        const [c,g]=mkC(144,144);g.drawImage(wisps,0,0);
        g.globalCompositeOperation='source-in';g.fillStyle=hue;g.fillRect(0,0,144,144);
        vapor.set(hue,c)
      }
      sheet=vapor.get(hue)
    }
    const frame=Math.floor(G.t/(RM?9:5))%9;
    ctx.save();ctx.globalAlpha*=.83;
    ctx.drawImage(sheet,48*(frame%3),48*Math.floor(frame/3),48,48,x-20,y-39,40,42);
    ctx.restore()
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
    if(m){
      const x=m.x,y=m.y;
      for(let i=0;i<13;i++){
        const a=i*tau/13,len=14+(i*17)%24;
        for(let j=0;j<len;j++){
          const b=a+.1*Math.sin(j*.49+i);
          pixel(ctx,x+Math.cos(b)*j,y+Math.sin(b)*j*.46,j%7<3?'#ffcd70':'#9f4b39',2);
        }
      }
    }
    if(!ji)return;
    // Fissuras assimétricas abertas pelo impacto na areia.
    for(let i=0;i<9;i++){
      const a=i*2.4;
      for(let r=3;r<18+(i*13)%33;r++){
        const x=ji.x+Math.cos(a)*r+Math.sin(r*.72+i)*1.5;
        const y=ji.y+Math.sin(a)*r*.44;
        pixel(ctx,x,y,'#542837',2,1);
        if(r%7<5)pixel(ctx,x,y,'#ad4e43',1);
      }
    }
  }
  // Atmosfera de baixa intensidade, após o mundo e antes do HUD e dos controles.
  let softEdge;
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
    if(!softEdge||softEdge.width!==w||softEdge.height!==h){
      const [c,g]=mkC(w,h);
      const v=g.createRadialGradient(w/2,h*.46,Math.min(w,h)*.32,w/2,h*.5,Math.hypot(w,h)*.53);
      v.addColorStop(0,'#1c0d2700');v.addColorStop(1,'#190b283e');
      g.fillStyle=v;g.fillRect(0,0,w,h);softEdge=c
    }
    ctx.globalAlpha=G.cut||CINE?1:.47;ctx.drawImage(softEdge,0,0);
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
  return {ledge,charge,target,playerTrail,outside,hasCliffs:sc=>sand.test(sc.key),map,relief,wardrobe,shadow,energy,moon,sting,fracture,finish};
})();
