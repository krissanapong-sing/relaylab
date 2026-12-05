// Simulation sounds, synthesised with Web Audio (no sound files to download).
// Off by default so a room of 30-40 iPads stays quiet until a student opts in.
import {catalog,coilTypes} from './catalog.js?v=ready-20261205';

const KEY='relaylab.sound';
const isBuzzer=c=>/buzzer|bell|ring|siren|horn/i.test(c.type);
// Motors and motor-driven machine loads (pumps, fans, conveyors, compressors, hoists).
const isMotor=c=>(/motor|pump|fan|conveyor|compressor|hoist/i.test(c.type)&&!/breaker/i.test(c.type))||catalog[c.type]?.supply==='3~';

export function createSound(){
 let enabled=false;try{enabled=localStorage.getItem(KEY)==='on';}catch{}
 let ctx=null,master=null,buzz=null,hum=null,noiseBuf=null;
 let prevCoils=null,prevFault=false;

 function audio(){
  if(ctx)return ctx;
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;
  ctx=new AC();master=ctx.createGain();master.gain.value=.6;master.connect(ctx.destination);
  noiseBuf=ctx.createBuffer(1,ctx.sampleRate*.3,ctx.sampleRate);
  const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  return ctx;
 }
 const now=()=>ctx.currentTime;

 // Short mechanical clack: filtered noise burst plus a low thump.
 function click(strength=1,on=true){
  if(!audio())return;const t=now();
  const n=ctx.createBufferSource();n.buffer=noiseBuf;
  const f=ctx.createBiquadFilter();f.type='bandpass';f.frequency.value=on?2600:3400;f.Q.value=1.2;
  const g=ctx.createGain();g.gain.setValueAtTime(.55*strength,t);g.gain.exponentialRampToValueAtTime(.001,t+.045);
  n.connect(f).connect(g).connect(master);n.start(t);n.stop(t+.06);
  const o=ctx.createOscillator();o.type='sine';o.frequency.setValueAtTime(on?180:240,t);o.frequency.exponentialRampToValueAtTime(70,t+.05);
  const og=ctx.createGain();og.gain.setValueAtTime(.35*strength,t);og.gain.exponentialRampToValueAtTime(.001,t+.06);
  o.connect(og).connect(master);o.start(t);o.stop(t+.07);
 }

 // Breaker trip / fuse blow on a short circuit: loud snap followed by a crackle.
 function trip(){
  if(!audio())return;const t=now();click(1.6,true);
  const n=ctx.createBufferSource();n.buffer=noiseBuf;
  const f=ctx.createBiquadFilter();f.type='highpass';f.frequency.value=900;
  const g=ctx.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.45,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+.25);
  n.connect(f).connect(g).connect(master);n.start(t);n.stop(t+.3);
 }

 // Continuous voices fade in/out instead of starting and stopping abruptly.
 function voice(build){const g=ctx.createGain();g.gain.value=0;g.connect(master);return {g,parts:build(g),level:0};}
 function setLevel(v,level,fade=.08){if(!v||v.level===level)return;v.level=level;v.g.gain.cancelScheduledValues(now());v.g.gain.setTargetAtTime(level,now(),fade);}

 function buzzVoice(){
  return voice(g=>{
   const o=ctx.createOscillator();o.type='square';o.frequency.value=400;
   const lfo=ctx.createOscillator();lfo.frequency.value=50;const depth=ctx.createGain();depth.gain.value=30;lfo.connect(depth).connect(o.frequency);
   const f=ctx.createBiquadFilter();f.type='lowpass';f.frequency.value=2200;
   o.connect(f).connect(g);o.start();lfo.start();return {};
  });
 }
 function humVoice(){
  return voice(g=>{
   const o=ctx.createOscillator();o.type='sawtooth';o.frequency.value=100;
   const f=ctx.createBiquadFilter();f.type='lowpass';f.frequency.value=420;
   const w=ctx.createOscillator();w.type='sine';w.frequency.value=40;const wg=ctx.createGain();wg.gain.value=.06;
   o.connect(f).connect(g);w.connect(wg).connect(g);o.start();w.start();
   return {wobble:w};
  });
 }

 function silence(){setLevel(buzz,0);setLevel(hum,0,.25);}

 function update({doc,rt,running,paused}){
  const active=running||paused;
  if(!active){prevCoils=null;prevFault=false;if(ctx)silence();return;}
  const coils={};for(const c of doc.components)if(coilTypes.has(c.type))coils[c.id]=!!rt.tags[c.tag];
  const fault=rt.faults.length>0;
  if(enabled&&audio()){
   if(ctx.state==='suspended')ctx.resume();
   // One clack per update, however many coils changed together, so a big circuit doesn't roar.
   let on=0,off=0;for(const [id,v] of Object.entries(coils))if(v!==(prevCoils?.[id]??false))v?on++:off++;
   if(on)click(Math.min(1.3,.8+on*.15),true);else if(off)click(Math.min(1.1,.6+off*.15),false);
   if(fault&&!prevFault)trip();
   const sounding=running&&!fault;
   const buzzers=sounding&&doc.components.some(c=>isBuzzer(c)&&rt.powered[c.id]);
   const motors=sounding?doc.components.filter(c=>isMotor(c)&&rt.powered[c.id]).length:0;
   if(buzzers&&!buzz)buzz=buzzVoice();
   if(motors&&!hum)hum=humVoice();
   setLevel(buzz,buzzers?.12:0,.02);
   setLevel(hum,motors?Math.min(.3,.18+motors*.04):0,.25);
   if(hum)hum.parts.wobble.frequency.setTargetAtTime(motors?50:25,now(),.4);
  }
  prevCoils=coils;prevFault=fault;
 }

 function setEnabled(v){
  enabled=v;try{localStorage.setItem(KEY,v?'on':'off');}catch{}
  if(v){if(audio()&&ctx.state!=='running')ctx.resume();}else if(ctx)silence();
 }
 return {update,setEnabled,get enabled(){return enabled;},click};
}
