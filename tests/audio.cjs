const fs=require('fs'),vm=require('vm'),assert=require('assert')
let requests=[],nodes=[],retry,good=false
function gain(){return {gain:{value:0,cancelScheduledValues(){},linearRampToValueAtTime(){},setValueAtTime(){}},connect(){},disconnect(){}}}
const ac={currentTime:1,createGain:gain,createBufferSource(){let n={connect(){},disconnect(){},start(t,s){this.offset=s;nodes.push(this)},stop(){this.stopped=true}};return n},decodeAudioData:async()=>({numberOfChannels:2,length:168*44100})}
let c={A:{ac,m:gain()},performance,console,AbortController,clearTimeout,setTimeout,addEventListener:(n,f)=>{if(n==='online')retry=f},fetch:(url,{signal})=>new Promise(r=>{requests.push({url,signal,go:()=>r({ok:good,status:503,arrayBuffer:async()=>new ArrayBuffer(1)})})})}
vm.createContext(c);vm.runInContext(fs.readFileSync(require('path').join(__dirname,'../js/album.js'),'utf8')+';this.music=MUS',c)
const m=c.music,tick=()=>new Promise(r=>setImmediate(r));
(async()=>{
m.scene('apt');requests[0].go();await tick();assert(!nodes.length)
good=true;retry();requests[1].go();await tick();assert.equal(nodes.length,1)
m.scene('c2room');m.scene('a3dune');assert(requests[2].signal.aborted)
requests[2].go();requests[3].go();await tick();m.state('tension');assert.equal(nodes.at(-1).offset,46);m.update(true);m.update(false)
m.stop();nodes.at(-1).onended();assert(nodes.every(n=>n.stopped)); console.log('audio OK',requests.length,nodes.length)
})()
