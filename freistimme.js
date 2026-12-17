'use strict';
// Run the unmodified meSpeak modules in an isolated worker. Only fixed, integrity-checked assets are loaded.
const freiStimme=(()=>{
 const files={
  'src/index.js':'wmHD1dgzxsk/LmBifdIDDX7/uQDUzUo71odhrxMmjPU=',
  'src/ESpeak.js':'jFs6bql42vkYH5WaPKzT4NCcSPtzyrUcEEQWvraK/Gs=',
  'src/mespeak_config.json':'MEGjopmOxuqQPUY/Y7bE2pQOUsoUiZe0aDUHTR75mDU=',
  'voices/de.json':'PKSGsJr/KsyS7ffD2GwFAw/BJbTyDhXd2CfGZ+nGk8Q='
 };
 let engine,job=0,audio,url,context,source;
 function prepare(){
   const AC=window.AudioContext||window.webkitAudioContext;
   if(!AC)return;
   try{context??=new AC();if(context.state==='suspended')context.resume().catch(()=>{})}catch{}
 }
 function build([wrapper,core,config,voice]){
   return `const lib={exports:{}};
   (function(module){${core}\n})(lib);
   const main={exports:{}};
   (function(module,require){${wrapper}\n})(main,()=>lib.exports);
   const m=main.exports;
   m.loadConfig(${config});
   m.loadVoice(${voice});
   self.onmessage=({data:{text,pavel,id}})=>{
     const bytes=m.speak(text,{variant:pavel?'m3':'f2',pitch:pavel?41:55,speed:pavel?149:161,amplitude:95,rawdata:'arraybuffer'});
     if(!bytes?.byteLength)throw Error('Audio');
     self.postMessage({bytes,id},[bytes])
   };`;
 }
 async function load(){
   const filesText=await Promise.all(Object.entries(files).map(async([p,sum])=>{
     const r=await fetch('https://cdn.jsdelivr.net/npm/mespeak@2.0.2/'+p,{integrity:'sha256-'+sum,credentials:'omit',referrerPolicy:'no-referrer',cache:'force-cache'});
     if(!r.ok)throw Error('Sprachmodul');
     return r.text()
   }));
   const path=URL.createObjectURL(new Blob([build(filesText)],{type:'text/javascript'}));
   try{return new Worker(path)}finally{URL.revokeObjectURL(path)}
 }
 function stop(){
   job++;
   if(source){source.onended=null;try{source.stop()}catch{}source=null}
   if(audio){audio.pause();audio=null}
   if(url){URL.revokeObjectURL(url);url=null}
 }
 async function play(text,pavel,ready,done){
   stop();const id=job;
   try{
     const w=await (engine??=load());
     if(job!==id)return;
     w.onerror=()=>{engine=null;w.terminate();if(job===id)done(true)};
     w.onmessage=async e=>{
       if(job!==id||id!==e.data.id)return;
       try{
         const bytes=e.data.bytes;
         if(context?.state==='running'){
           const sound=await context.decodeAudioData(bytes);
           if(job!==id)return;
           source=context.createBufferSource();source.buffer=sound;
           source.connect(context.destination);source.onended=()=>{if(id===job)done(false)};
           source.start()
         }else{
           url=URL.createObjectURL(new Blob([bytes],{type:'audio/wav'}));
           audio=new Audio(url);audio.onended=()=>{if(id===job)done(false)};
           audio.onerror=()=>{if(id===job)done(true)};await audio.play()
         }
         if(id===job)ready()
       }catch{if(id===job)done(true)}
     };
     w.postMessage({text,pavel,id})
   }catch{engine=null;if(id===job)done(true)}
 }
 return {prepare,stop,play};
})();
