'use strict';
const pragerKlang=(()=>{
 let worker,context,seq=0;
 const nodes=new Set();
 function stop(){
   seq++;
   worker?.postMessage({id:seq});
   for(const n of nodes){n.onended=null;n.stop()}
   nodes.clear()
 }
 async function play(text,pavel,accent,ready,done){
   stop();
   const id=seq;
   let until=0,started=false;
   function failed(){
     if(seq!==id)return;
     worker?.terminate();worker=null;
     stop();done(true)
   }
   try{
     context??=new (window.AudioContext||window.webkitAudioContext)();
     await context.resume();
     if(seq!==id)return;
     worker??=new Worker('neural.js?v=1');
     worker.onerror=failed;
     worker.onmessage=({data})=>{
       if(seq!==id||data.id!==id)return;
       if(data.error){failed();return}
       try{
         const {pcm,gap,last}=data;
         let peak=0;
         for(const x of pcm)peak=Math.max(peak,Math.abs(x));
         if(!peak)throw Error('silent');
         const buffer=context.createBuffer(1,pcm.length,16000);
         const out=buffer.getChannelData(0);
         for(let j=0;j<pcm.length;j++)out[j]=pcm[j]*.89/peak;
         const n=context.createBufferSource();n.buffer=buffer;n.connect(context.destination);
         nodes.add(n);
         n.onended=()=>{nodes.delete(n);if(last&&seq===id)done(false)};
         until=Math.max(until,context.currentTime);
         n.start(until);until+=buffer.duration+gap;
         if(!started){started=true;ready()}
       }catch{failed()}
     };
     worker.postMessage({text,id,pavel,accent})
   }catch{failed()}
 }
 return {play,stop}
})();
