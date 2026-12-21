/* =====================================================================
   music.js — máquina de estados de áudio em camadas (Web Audio).
   Uma só pulsação; cada estado define andamento, harmonia e o volume de
   cada camada. Trocar de estado = rampas de volume, nunca corte seco.
     explore  neblina fria: pad + sinos esparsos, muito silêncio
     warm     Haru/escola: pad + melodia clara
     tension  caçada: pad + pulso grave + chimbal
     combat   executor: pulso + percussão contida + pad tenso
     ruin     despertar: drone grave, textura densa e golpes de impacto
     sad      despedida: pad + melodia lenta
   Barramentos: música (MUS.bus) e efeitos (A.fx) separados; MUS.duck()
   abaixa a música nos impactos; MUS.hush() faz o silêncio intencional.
   PLUG: troque as camadas por stems gravados mantendo MUS.state().
   ===================================================================== */
const NOTE={C:0,'C#':1,D:2,'D#':3,E:4,F:5,'F#':6,G:7,'G#':8,A:9,'A#':10,B:11};
const nf=n=>{const m=n.match(/^([A-G]#?)(\d)$/);if(!m)return 0;return 440*Math.pow(2,(NOTE[m[1]]+(+m[2]+1)*12-69)/12)};
const seq=s=>s.trim().split(/\s+/);
/* estados: bpm, acordes por compasso (fundamental, terça, quinta), melodia opcional, mixagem das camadas */
const MSTATES={
 title:{bpm:72,prog:[['E2','G3','B3'],['C2','E3','G3'],['D2','F#3','A3'],['B1','D#3','F#3']],mel:seq('B4 . . . . . E5 . . . . . D5 . . . . . . . . . . . C5 . . . . . B4 . . . . . G4 . . . . . A4 . . . . . . . . . . .'),mix:{pad:.16,bell:.035,pulse:0,perc:0,hat:0,ruin:0}},
 explore:{bpm:68,prog:[['A1','C3','E3'],['F1','A2','C3'],['C2','E3','G3'],['G1','B2','D3']],mel:seq('. . . . E5 . . . . . . . . . . . . . . . . . . . C5 . . . . . . . . . . . . . . . . . . . . . . . B4 . . . . . . . . . . . . . . . . . . . . . . . . . .'),mix:{pad:.13,bell:.022,pulse:0,perc:0,hat:0,ruin:0}},
 warm:{bpm:84,prog:[['C2','E3','G3'],['G1','B2','D3'],['A1','C3','E3'],['F1','A2','C3']],mel:seq('E4 . G4 . A4 . G4 . E4 . D4 . C4 . . . F4 . A4 . C5 . A4 . G4 . E4 . D4 . . . E4 . G4 . A4 . C5 . B4 . G4 . A4 . . . G4 . E4 . D4 . E4 . C4 . . . . . . .'),mix:{pad:.14,bell:.04,pulse:0,perc:0,hat:0,ruin:0}},
 tension:{bpm:112,prog:[['E1','G2','B2'],['F1','A2','C3'],['E1','G2','B2'],['D1','F2','A2']],mel:null,mix:{pad:.1,bell:0,pulse:.06,perc:0,hat:.025,ruin:0}},
 combat:{bpm:142,prog:[['E1','G2','B2'],['C1','E2','G2'],['D1','F#2','A2'],['B0','D#2','F#2']],mel:seq('E4 . . . G4 . . . A4 . G4 . E4 . D4 . E4 . . . B4 . . . A4 . . . G4 . F#4 . E4 . . . G4 . . . A4 . C5 . B4 . A4 . G4 . . . A4 . B4 . E4 . . . . . . .'),mix:{pad:.08,bell:.03,pulse:.075,perc:.3,hat:.035,ruin:0}},
 ruin:{bpm:60,prog:[['C#1','G#1','C#2'],['C#1','G#1','D2'],['C#1','G#1','C#2'],['B0','F#1','C#2']],mel:null,mix:{pad:.05,bell:0,pulse:0,perc:0,hat:0,ruin:.12}},
 psico:{bpm:56,prog:[['D1','F2','A2'],['C#1','E2','G#2'],['D1','F2','A#2'],['A0','C#2','E2']],mel:seq('. . . . A5 . . . . . . . . . . . . . . . . . . . G#5 . . . . . . . . . . . . . . . . . . . . . . . F5 . . . . . . . . . . . . . . . . . . . E5 . . . . . . . . . . . . . . . . . .'),mix:{pad:.12,bell:.02,pulse:0,perc:0,hat:0,ruin:.04}},
 sad:{bpm:60,prog:[['A1','C3','E3'],['E1','G#2','B2'],['D2','F3','A3'],['A1','C3','E3']],mel:seq('E4 . . . D4 . . . C4 . . . B3 . . . A3 . . . C4 . . . B3 . . . . . . . A3 . . . G3 . . . F3 . . . E3 . . . F3 . . . A3 . . . E3 . . . . . . .'),mix:{pad:.15,bell:.05,pulse:0,perc:0,hat:0,ruin:0}}};
/* ---- Aetheria: maqam Hijaz em Ré (D Eb F# G A Bb C), alaúde (oud), darbuka e ney ---- */
const HJ=seq('D3 D#3 F#3 G3 A3 A#3 C4 D4 D#4 F#4 G4 A4 A#4 C5 D5');
Object.assign(MSTATES,{
 desert:{bpm:92,prog:[['D2','A2','D3'],['D2','A2','D3'],['C2','G2','C3'],['D2','A2','D3']],mel:null,
  oud:seq('D4 . . D#4 F#4 . G4 . A4 . . . A#4 A4 G4 . F#4 . . . G4 F#4 D#4 . D4 . . . . . . . A4 . . A#4 A4 . G4 F#4 G4 . A4 . . . . . C5 . A#4 A4 G4 . F#4 . G4 F#4 D#4 F#4 D4 . . . . . . . D5 . . C5 A#4 . A4 . A#4 . A4 . G4 . . . F#4 . G4 . A4 . . . A#4 A4 G4 F#4 G4 . . . A4 . . . G4 F#4 D#4 . F#4 . G4 . F#4 D#4 D4 . . . . . . .'),
  dar:'D.T..TD.D.T..T.k',mix:{pad:.085,bell:0,pulse:0,perc:0,hat:.012,ruin:0,oud:.085,dar:.2,ney:0}},
 desertNight:{bpm:66,prog:[['D2','A2','D3'],['D#2','A#2','D3'],['D2','A2','D3'],['C2','G2','C3']],mel:null,
  ney:seq('A4 . . . . . . . . . . . A#4 . A4 . G4 . . . . . . . . . . . . . . . F#4 . G4 . A4 . . . . . . . D#4 . . . D4 . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .'),
  oud:seq('D4 . . . . . . . . . . . . . . . A3 . . . . . . . . . . . . . . . D4 . . . . . . . . . . . . . . . C4 . . . . . . . A#3 . . . A3 . . .'),
  dar:'D...............',mix:{pad:.11,bell:0,pulse:0,perc:0,hat:0,ruin:0,oud:.05,dar:.12,ney:.06}},
 magnolia:{bpm:104,prog:[['D2','A2','F#3'],['G1','D2','A#2'],['C2','G2','E3'],['D2','A2','F#3']],mel:seq('A5 . . . F#5 . . . G5 . A5 . . . . . D5 . . . . . . . . . . . . . . .'),
  oud:seq('D4 F#4 A4 . F#4 A4 D5 . C5 A#4 A4 . G4 . A4 . G4 A#4 D5 . A#4 G4 D4 . F#4 . G4 . A4 . . . C4 D#4 F#4 . A4 . G4 F#4 G4 . A4 . F#4 . D#4 . D4 F#4 A4 . D5 . C5 A#4 A4 G4 F#4 D#4 D4 . . .'),
  dar:'D.TkD.T.D.TkT.Tk',mix:{pad:.07,bell:.02,pulse:0,perc:0,hat:.015,ruin:0,oud:.075,dar:.2,ney:0}},
 askaddin:{bpm:138,prog:[['D1','A1','D2'],['D#1','A#1','D#2'],['D1','A1','D2'],['C1','G1','C2']],mel:null,
  oud:seq('D4 D4 D#4 F#4 G4 . F#4 D#4 D4 . A3 . D4 . F#4 . G4 A4 A#4 A4 G4 F#4 G4 . A4 . . . C5 A#4 A4 . A4 A4 A#4 A4 G4 F#4 D#4 F#4 G4 . F#4 . D#4 . D4 . D5 C5 A#4 A4 G4 F#4 D#4 D4 F#4 . D#4 . D4 . . .'),
  dar:'D.TkTkD.D.TkT.TT',mix:{pad:.06,bell:0,pulse:.06,perc:.2,hat:.03,ruin:0,oud:.08,dar:.26,ney:0}},
 malik:{bpm:72,prog:[['D1','G#1','D2'],['D1','A1','D#2'],['C#1','G#1','C#2'],['D1','A1','D2']],mel:null,
  ney:seq('D5 . . . . . . . D#5 . . . . . . . D5 . . . C5 . . . A#4 . . . A4 . . . . . . . . . . . G4 . . . . . . . F#4 . . . . . . . D#4 . . . D4 . . . . . . .'),
  dar:'D.......D...T...',mix:{pad:.05,bell:0,pulse:.03,perc:0,hat:0,ruin:.09,oud:0,dar:.24,ney:.05}}});
for(const k in MSTATES)for(const f of['oud','ney','mel'])if(MSTATES[k][f]&&MSTATES[k][f].length%16)while(MSTATES[k][f].length%16)MSTATES[k][f].push('.');
const OLD={apt:'explore',city:'explore',hunt:'tension',haru:'warm',boss:'combat',sad:'sad',title:'title'};
const LAYERS=['pad','bell','pulse','perc','hat','ruin','oud','dar','ney'];
const MUS={cur:null,st:null,step:0,next:0,timer:null,bus:null,L:{},
 init(){if(this.bus||!A.ac)return;const ac=A.ac;this.bus=ac.createGain();this.bus.gain.value=.9;this.bus.connect(A.m);for(const k of LAYERS){const g=ac.createGain();g.gain.value=0;g.connect(this.bus);this.L[k]=g}},
 /* compatível com as chamadas antigas */
 play(name){this.state(OLD[name]||name)},
 state(name,fade=1.6){if(!A.ac){if(MSTATES[name])this.cur=name;return}this.init();if(this.cur===name&&this.timer)return;const S=MSTATES[name];if(!S)return;const ac=A.ac,t=ac.currentTime;this.cur=name;this.st=S;
  for(const k of LAYERS){const g=this.L[k].gain;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(S.mix[k]||0,t+fade)}
  if(!this.timer){this.step=0;this.next=t+.08;this.timer=setInterval(()=>this.tick(),40)}},
 stop(fade=.8){if(!A.ac||!this.bus)return;const t=A.ac.currentTime;for(const k of LAYERS){const g=this.L[k].gain;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(0,t+fade)}this.cur=null},
 /* silêncio intencional: tudo cai a zero por 'ms' e volta (ou não) */
 hush(ms=700,back=true){if(!A.ac||!this.bus)return;const t=A.ac.currentTime,g=this.bus.gain;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(0,t+.08);if(back)g.linearRampToValueAtTime(.9,t+ms/1000+.6)},
 unhush(f=.6){if(!A.ac||!this.bus)return;const t=A.ac.currentTime,g=this.bus.gain;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(.9,t+f)},
 /* ducking: a música abaixa sob golpes pesados e explosões */
 duck(k=.35,ms=320){if(!A.ac||!this.bus)return;const t=A.ac.currentTime,g=this.bus.gain;g.cancelScheduledValues(t);g.setValueAtTime(Math.min(g.value,.9),t);g.linearRampToValueAtTime(.9*k,t+.03);g.linearRampToValueAtTime(.9,t+ms/1000)},
 sting(){if(!A.ac)return;this.init();const ac=A.ac,t=ac.currentTime;for(const[f,ty,v]of[[34.6,'sine',.5],[69.3,'sawtooth',.08],[138.6,'square',.04]]){const o=ac.createOscillator(),g=ac.createGain();o.type=ty;o.frequency.setValueAtTime(f*1.5,t);o.frequency.exponentialRampToValueAtTime(f,t+.4);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+1.6);o.connect(g);g.connect(this.bus);o.start(t);o.stop(t+1.7)}},
 tick(){const ac=A.ac,S=this.st;if(!ac||!S)return;const spb=60/S.bpm/4;
  while(this.next<ac.currentTime+.18){const st=this.step,bar=Math.floor(st/16),ch=S.prog[bar%S.prog.length],t=this.next;
   if(st%16===0){this.voice('pad','triangle',nf(ch[1]),t,spb*16,.9);this.voice('pad','triangle',nf(ch[2]),t,spb*16,.7);this.voice('pad','sine',nf(ch[0]),t,spb*16,1)}
   if(st%32===0){this.voice('ruin','sawtooth',nf(ch[0]),t,spb*32,1,6);this.voice('ruin','sawtooth',nf(ch[0])*1.006,t,spb*32,.8,6);this.voice('ruin','sine',nf(ch[1]),t,spb*32,.7,4);this.noise('ruin',t,spb*32,.5)}
   if(st%2===0)this.voice('pulse',st%8===0?'sawtooth':'square',nf(ch[0])*2,t,spb*1.4,st%8===0?1:.6);
   if(S.mel){const n=S.mel[st%S.mel.length];if(n&&n!=='.')this.voice('bell','square',nf(n),t,spb*3,1)}
   if(S.oud){const n=S.oud[st%S.oud.length];if(n&&n!=='.')this.oud(nf(n),t,st%4===0?1:.75)}
   if(S.ney){const n=S.ney[st%S.ney.length];if(n&&n!=='.'){let L=1;while(L<16&&S.ney[(st+L)%S.ney.length]==='.')L++;this.ney(nf(n),t,spb*L)}}
   if(S.dar){const c=S.dar[st%16];if(c==='D')this.doum(t);else if(c==='T')this.tek(t,1);else if(c==='k')this.tek(t,.45)}
   if(st%8===0)this.kick(t);if(st%16===12||st%16===4&&bar%2)this.snare(t);if(st%2===1)this.hat(t);
   this.step++;this.next+=spb}},
 voice(layer,type,f,t,d,v,att=.01){const ac=A.ac;try{const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+Math.min(att,d*.4));g.gain.exponentialRampToValueAtTime(.001,t+Math.max(.08,d));o.connect(g);g.connect(this.L[layer]);o.start(t);o.stop(t+d+.05)}catch(e){}},
 noise(layer,t,d,v){const ac=A.ac;try{const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=A.nb;s.loop=true;f.type='lowpass';f.frequency.setValueAtTime(220,t);f.frequency.linearRampToValueAtTime(900,t+d*.5);f.frequency.linearRampToValueAtTime(220,t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+d*.4);g.gain.linearRampToValueAtTime(.0001,t+d);s.connect(f);f.connect(g);g.connect(this.L[layer]);s.start(t);s.stop(t+d+.05)}catch(e){}},
 kick(t){const ac=A.ac;try{const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(130,t);o.frequency.exponentialRampToValueAtTime(40,t+.12);g.gain.setValueAtTime(1,t);g.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(g);g.connect(this.L.perc);o.start(t);o.stop(t+.18)}catch(e){}},
 snare(t){const ac=A.ac;try{const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=A.nb;f.type='bandpass';f.frequency.value=1800;g.gain.setValueAtTime(.55,t);g.gain.exponentialRampToValueAtTime(.001,t+.12);s.connect(f);f.connect(g);g.connect(this.L.perc);s.start(t,Math.random());s.stop(t+.14)}catch(e){}},
 hat(t){const ac=A.ac;try{const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=A.nb;f.type='highpass';f.frequency.value=7000;g.gain.setValueAtTime(1,t);g.gain.exponentialRampToValueAtTime(.001,t+.04);s.connect(f);f.connect(g);g.connect(this.L.hat);s.start(t,Math.random());s.stop(t+.06)}catch(e){}},
 oud(f,t,v){const ac=A.ac;try{const lp=ac.createBiquadFilter(),g=ac.createGain();lp.type='lowpass';lp.Q.value=2;lp.frequency.setValueAtTime(3200,t);lp.frequency.exponentialRampToValueAtTime(700,t+.35);
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.004);g.gain.exponentialRampToValueAtTime(.001,t+.55);lp.connect(g);g.connect(this.L.oud);
  for(const[ty,m,a]of[['sawtooth',1,.6],['triangle',1.004,.8],['square',2,.12]]){const o=ac.createOscillator(),og=ac.createGain();o.type=ty;o.frequency.setValueAtTime(f*m*.985,t);o.frequency.linearRampToValueAtTime(f*m,t+.025);og.gain.value=a;o.connect(og);og.connect(lp);o.start(t);o.stop(t+.6)}}catch(e){}},
 doum(t){const ac=A.ac;try{const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.setValueAtTime(115,t);o.frequency.exponentialRampToValueAtTime(58,t+.18);g.gain.setValueAtTime(1,t);g.gain.exponentialRampToValueAtTime(.001,t+.34);o.connect(g);g.connect(this.L.dar);o.start(t);o.stop(t+.36)}catch(e){}},
 tek(t,v){const ac=A.ac;try{const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=A.nb;f.type='bandpass';f.frequency.value=v>.6?3600:2600;f.Q.value=3;g.gain.setValueAtTime(.9*v,t);g.gain.exponentialRampToValueAtTime(.001,t+.06);s.connect(f);f.connect(g);g.connect(this.L.dar);s.start(t,Math.random());s.stop(t+.07);
  const o=ac.createOscillator(),og=ac.createGain();o.frequency.value=v>.6?720:560;og.gain.setValueAtTime(.25*v,t);og.gain.exponentialRampToValueAtTime(.001,t+.05);o.connect(og);og.connect(this.L.dar);o.start(t);o.stop(t+.06)}catch(e){}},
 ney(f,t,d){const ac=A.ac;try{const o=ac.createOscillator(),lfo=ac.createOscillator(),lg=ac.createGain(),g=ac.createGain();o.type='sine';o.frequency.setValueAtTime(f*.97,t);o.frequency.linearRampToValueAtTime(f,t+.12);
  lfo.frequency.value=5.2;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(f*.012,t+Math.min(d*.6,.8));lfo.connect(lg);lg.connect(o.frequency);
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(1,t+.18);g.gain.setValueAtTime(1,t+Math.max(.2,d*.7));g.gain.exponentialRampToValueAtTime(.001,t+d+.3);o.connect(g);g.connect(this.L.ney);o.start(t);lfo.start(t);o.stop(t+d+.35);lfo.stop(t+d+.35);
  const s=ac.createBufferSource(),bf=ac.createBiquadFilter(),bg=ac.createGain();s.buffer=A.nb;s.loop=true;bf.type='bandpass';bf.frequency.value=f*2;bf.Q.value=6;bg.gain.setValueAtTime(.0001,t);bg.gain.linearRampToValueAtTime(.35,t+.1);bg.gain.exponentialRampToValueAtTime(.001,t+d+.2);s.connect(bf);bf.connect(bg);bg.connect(this.L.ney);s.start(t);s.stop(t+d+.25)}catch(e){}},
 resume(){if(this.cur&&!this.timer&&A.ac){const n=this.cur;this.cur=null;this.state(n)}}};
