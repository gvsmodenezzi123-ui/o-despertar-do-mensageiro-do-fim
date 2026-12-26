// Atlas locais do duelo. O ponto de apoio acompanha os pés e não o centro da capa.
const DUELO=(()=>{
 const art={}, {round,cos,sin,PI}=Math;
 for(const id of ['lucios','frigs','impacto','promessa']){
  const im=new Image();im.onload=()=>{art[id]=im};im.onerror=()=>{};im.src='cinema/'+id+'.webp'
 }
 const frames=[
  [10,45,262,240],[294,28,316,273],[622,16,302,289],[935,30,302,265],
  [15,340,264,260],[294,320,320,280],[615,311,314,290],[942,324,305,276],
  [0,645,304,220],[297,626,320,252],[627,628,330,250],[973,618,248,264],
  [57,879,166,328],[268,900,300,304],[575,967,333,234],[915,933,333,276]
 ];
 function stamp(i,x,y,w,h=w,rot=0,alpha=1,flip=false){
  if(!art.impacto||alpha<=0||w<=0||h<=0)return;
  const [u,v,a,b]=frames[i];
  ctx.save();ctx.globalAlpha*=Math.min(1,alpha);ctx.translate(round(x),round(y));
  if(rot)ctx.rotate(rot);if(flip)ctx.scale(-1,1);
  ctx.drawImage(art.impacto,u/2,v/2,a/2,b/2,-round(w/2),-round(h/2),round(w),round(h));ctx.restore()
 }
 // Reposo, corrida, arrancada, bloqueio, recuo, palma, base baixa, gancho,
 // joelho, chute, salto, mergulho, impacto, dor, canalização, exaustão.
 const soles=[[296,296,297,296,611,611,611,611,924,924,897,921,1237,1237,1239,1237],
              [292,290,286,291,599,599,597,599,918,918,886,882,1234,1234,1236,1233]];
 function pose(s,a){
  if(a.frame!=null)return a.frame;
  if(a.lie)return 13;
  if(s.result==='won'&&a.moving)return 13;
  if(a===s.k&&a.evade)return 2;
  if(a.recoil>0&&!a.freeze)return a.recoil>4?12:13;
  if(a===s.l&&!G.cut){
   if(a.stun)return 12;
   if(a.dash)return 2;
   if(a.guard)return 3;
   if(a.atk){
    const t=a.contact-a.atk;
    return t<-1?[4,6,8][a.combo]:t<5?[5,7,9][a.combo]:t<8?[4,8,4][a.combo]:0
   }
  }
  if(a===s.k&&s.attack){
   const b=s.attack,t=b.age-b.wind;
   if(t<0)return ({carga:6,joelho:8,chutes:8,calcanhar:t<-21?6:10,armadura:3,nevoa:4,chicote:4})[b.id]??14;
   return ({carga:5,joelho:10,chutes:[9,8,10,8,11,6][Math.floor(t/4)%6],calcanhar:11,armadura:3,nevoa:9,chicote:5})[b.id]??14
  }
  return ({hurt:12,slump:13,guard:3,raise:14,atk1:5,atk2:5,atk3:9,dash:2,crouch:15,fist:4})[a.pose]??(a.moving?1:0)
 }
 function fighter(s,a,i=pose(s,a),alpha=1){
  if(a.hidden)return;
  const king=a===s.k?1:0,img=king?art.frigs:art.lucios;
  if(!img){drawActor(a);return}
  const x=round(a.x),z=round(a.z),y=round(a.y)-z,dir=a.flip?-1:1;
  const h=king?60:57;
  const base=round((soles[king][i]-Math.floor(i/4)*313.5)*h/314);
  const sway=RM||a.freeze||a.lie?0:round(sin(s.t*.105+king)*1.1);
  const bob=i===0?sway:i===1?round(2*sin(a.anim*.45)):0;
  if(!king||!s.fx.roof)ART.shadow(a,x,round(a.y),z);
  ctx.save();ctx.translate(x,y);ctx.scale(dir,1);ctx.globalAlpha=alpha;
  if(a.lie){ctx.translate(0,-7);ctx.rotate(-PI/2);ctx.translate(0,19)}
  else if(a.tilt)ctx.rotate(a.tilt);
  else if(i===1)ctx.rotate(.07*sin(a.anim*.45));
  if(a.freeze)ctx.globalAlpha*=.82;
  ctx.drawImage(img,i%4*157,Math.floor(i/4)*157,157,157,-round(h/2)+(i===9?5:i===5?3:0),-base+bob,h,h-bob);
  ctx.restore()
 }
 function trail(s,a,n=3){
  if(RM)return;
  a.trace??=[];
  for(let i=0;i<a.trace.length;i++){
   const p=a.trace[i],k=(i+1)/(n+1);
   ctx.save();ctx.globalAlpha=k*.37;
   const im=a===s.l?art.lucios:art.frigs;
   if(im){ctx.translate(round(p.x),round(p.y-p.z));ctx.scale(p.flip?-1:1);ctx.drawImage(im,314,0,157,157,-29,-54,58,58)}
   ctx.restore()
  }
 }
 function tick(s){
  for(const a of [s.l,s.k]){
   if(a.recoil>0)a.recoil--;
   a.trace??=[];
   if(a.evade||a.dash||a.launch||a.pose==='dash'||a.tracing){
    a.trace.push({x:a.x,y:a.y,z:a.z,flip:a.flip});if(a.trace.length>3)a.trace.shift()
   }else a.trace.shift()
  }
  if(!G.cut&&s.combat){
   const {l,k}=s;
   const wide=Math.abs(l.x-k.x)>150||['cruz','onda','chuva','brocas'].includes(s.attack?.id);
   ZM.k=.14;ZM.tx=(l.x+k.x)/2;ZM.ty=(l.y+k.y)/2-27;
   ZM.tz=RM||VIEW.w<350||wide?1:s.grip?1.88:k.freeze?1.43:1.19;
   ZM.tvig=k.freeze?.42:.18
  }
 }
 function hit(s,a,gold,force=3){
  const heavy=force>=4;
  (s.fx.hits??=[]).push({x:a.x,y:a.y-28-a.z,at:s.t,gold,heavy,angle:s.t%6});
  if(!a.freeze&&!a.lie)a.recoil=heavy?11:7;
  if(heavy){A.tone(83,.48,'sine',.34,-53,.02);A.noise(.33,.25,590,.045)}
  else A.tone(gold?137:184,.13,'triangle',.14,-91);
 }
 function hits(s){
  const f=s.fx;
  if(f.hits){
   f.hits=f.hits.filter(p=>s.t-p.at<19);
   for(const p of f.hits){
    const t=s.t-p.at,r=p.heavy?59:32;
    stamp(p.gold?6:2,p.x,p.y,r+t*2,r+t*2,p.angle,1-t/8);
    stamp(p.gold?7:3,p.x,p.y,12+t*4,12+t*3,p.angle,.79-t/20)
   }
  }
  if(f.dust){
   const {x,y,at}=f.dust,t=s.t-at;
   if(t<33)for(const d of [-1,1])stamp(15,x+d*t*1.65,y-6-t*.38,42+t*1.6,26+t*.86,0,.8-t/42,d===1)
  }
 }
 function sweep(a,i,r,angle=0,alpha=1){
  const d=a.flip?-1:1;
  stamp(i,a.x+d*r*.21,a.y-a.z-26,r,r*.87,angle*d,alpha,d<0)
 }
 function cut(s){
  const f=s.fx;
  if(f.close==null||!art.promessa)return;
  const w=VIEW.w,h=round(w*9/16),i=f.close,p=RM?0:Math.min(1,(s.t-f.cutAt)/112),z=round(4+16*p*(2-p));
  ctx.save();ctx.globalAlpha=f.strength??1;
  ctx.fillStyle='#0c0813';ctx.fillRect(0,0,w,VIEW.h);
  ctx.drawImage(art.promessa,i%2*672+z,(i>>1)*378+round(z*.56),672-z*2,378-round(1.12*z),0,round((VIEW.h-h)/2),w,h);
  ctx.restore()
 }
 return {fighter,stamp,sweep,hit,hits,tick,trail,cut,ready:()=>Object.keys(art).length===4}
})();
