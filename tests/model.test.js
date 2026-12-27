const fs=require('fs'),vm=require('vm'),assert=require('assert');
class Element {
 constructor(){this.textContent='';this.children=[];this.handlers={};this.map={};this.classList={toggle:(k,v)=>this.map[k]=v};}
 append(b){this.children.push(b)} addEventListener(k,fn){this.handlers[k]=fn} setAttribute(k,v){} querySelector(s){return this[s]??=new Element()}
}
const els=new Map(), document=new Element();document.createElement=()=>new Element();document.querySelector=s=>{if(!els.has(s))els.set(s,new Element());return els.get(s)};
let scheduled=[],stopped=0,decoded=0;
class AudioContext{constructor(){this.currentTime=0;this.destination={}}createGain(){return {gain:{value:0},connect(){},disconnect(){}}}resume(){return Promise.resolve()}decodeAudioData(b){assert.equal(Buffer.from(b).subarray(0,4).toString(),'RIFF');decoded++;return Promise.resolve({length:b.byteLength})}createBufferSource(){return {connect(){},disconnect(){},start(t){scheduled.push(t)},stop(){stopped++;}}}}
const ctx=vm.createContext({document,window:{AudioContext},atob,Uint8Array,requestAnimationFrame:()=>{},setInterval:()=>1,clearInterval:()=>{},console,assert});
const src=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8').match(/<script>([\s\S]*)<\/script>/)[1];new vm.Script(src).runInContext(ctx);
const evaljs=s=>vm.runInContext(s,ctx);const key=(key,opts={})=>document.handlers.keydown({key,preventDefault(){},...opts});
(async()=>{
assert.equal(evaljs('mode'),'paint');
key('a'); key('e'); key('u');
assert(evaljs('[0,2,4].every(i=>steps[i].sample===0&&steps[i].velocity===100)'));
key('Enter');key('k');key('l');key('J',{shiftKey:true});key('Enter');
assert(evaljs('brush.sample===1 && brush.velocity===90'));
key('a'); assert(evaljs('steps[0].sample===1 && steps[0].velocity===90'));
key('a'); assert(evaljs('steps[0].sample===1 && undoStack.length===4'));
key('z',{ctrlKey:true});assert(evaljs('steps[0].sample===0 && steps[0].velocity===100'));
key('y',{ctrlKey:true});assert(evaljs('steps[0].sample===1 && steps[0].velocity===90'));
key('Tab');key('a');key('v');key('r');assert.equal(evaljs('selected.join(",")'),'0,1,2,3');
key('Enter');key('l');key('K',{shiftKey:true});key('Enter');
assert(evaljs('steps.slice(0,4).every(s=>s.velocity===110)'));
assert(evaljs('steps[0].sample===1 && steps[1].sample===-1 && steps[2].sample===0'));
key('z',{ctrlKey:true});assert(evaljs('steps[0].velocity===90 && steps[2].velocity===100'));
key('z',{ctrlKey:true,shiftKey:true});assert(evaljs('steps[0].velocity===110'));
key('Delete');assert(evaljs('steps.slice(0,4).every(s=>s.sample===-1)'));
key('z',{ctrlKey:true});assert(evaljs('steps[0].sample===1'));
key('Tab');key('Enter');key('k');key('Escape');assert(evaljs('brush.sample===1'));
key('q');assert(evaljs('steps[8].sample===1 && steps[8].velocity===90 && redoStack.length===0'));
await evaljs('toggle()');assert(evaljs('playing'));assert.equal(decoded,4);assert(scheduled.length);evaljs('ctx.currentTime=.5;scheduler()');await evaljs('toggle()');assert.equal(evaljs('playing'),false);assert(stopped>0);
console.log('OK: paint, replacement, idempotent stamp, full parameter copy, brush editing, range, atomic undo/redo, erase, cancel, scheduling (simulated audio/DOM)');
})().catch(e=>{console.error(e);process.exit(1)});
