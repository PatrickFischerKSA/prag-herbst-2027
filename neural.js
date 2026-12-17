'use strict';
// Piper de_DE-kerstin-low and de_DE-thorsten-low (CC0 datasets).
// The worker fetches fixed binaries only. The conversation stays in memory.
const cdn='https://cdn.jsdelivr.net/npm/', piper=cdn+'@diffusionstudio/piper-wasm@1.0.0/build/piper_phonemize.', ortBase=cdn+'onnxruntime-web@1.18.0/dist/';
const files={
  phon:[piper+'js','/vDC/EQtJP3vXHx8w31dojFEB2QP4Rqxv+NHxyPf8Zs='],
  data:[piper+'data','KfECXrI6W1wZLNFKbvvORQlAL/JlQFBy7m99Ggm3j4w='],
  wasm:[piper+'wasm','t3fNEHqR0rzGoepG8sJqZip0BzlP6EWJGYrqqD3XqdY='],
  runtime:[ortBase+'ort.min.js','dJRYZnKDAKBXRqNzh6xIhjqL5c3DdgMEtH0BNtfQ3Fs='],
  simd:[ortBase+'ort-wasm-simd.wasm','9TO18heQVj11VsYRw4NaxlhI7jJtomiarFTtfZzIxqQ=']
};
for(const [name,hash] of [['kerstin','01KnZBiSzr8pA4Wa+U6bqBoUERAhX+OUO82n99pAG3o='],['thorsten','msJ/rRfOxcGnkRYZdqZPAm8W/AWLQAsf6mJWW4ss83U=']]){
 files[name]=['https://huggingface.co/rhasspy/piper-voices/resolve/main/de/de_DE/'+name+'/low/de_DE-'+name+'-low.onnx',hash]
}
async function binary(key){
 const [url,sum]=files[key];
 let cache,bytes;
 try{cache=await caches.open('prag-piper-1');bytes=await (await cache.match(url))?.arrayBuffer()}catch{}
 if(bytes&&btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))))===sum)return bytes;
 const r=await fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',integrity:'sha256-'+sum});
 if(!r.ok)throw Error(key);
 bytes=await r.arrayBuffer();
 try{await cache?.put(url,new Response(bytes))}catch{}
 return bytes
}
let phonemes,init,latest;
const sessions={};
async function setup(){
 const [js,rt,data,wasm,simd]=await Promise.all(['phon','runtime','data','wasm','simd'].map(binary));
 const scripts=[js,rt].map(b=>URL.createObjectURL(new Blob([b],{type:'text/javascript'})));
 try{importScripts(...scripts)}finally{scripts.forEach(u=>URL.revokeObjectURL(u))}
 ort.env.wasm.numThreads=1;
 ort.env.wasm.wasmPaths={'ort-wasm-simd.wasm':URL.createObjectURL(new Blob([simd],{type:'application/wasm'}))};
 return createPiperPhonemize({noInitialRun:true,wasmBinary:new Uint8Array(wasm),getPreloadedPackage:()=>data,
   print:s=>{phonemes=JSON.parse(s).phoneme_ids}})
}
async function render({text,id,pavel,accent}){
 const name=pavel?'thorsten':'kerstin';
 const [mod,session]=await Promise.all([init??=setup(),sessions[name]??=binary(name).then(async b=>{
   await init;return ort.InferenceSession.create(b,{executionProviders:['wasm']})
 })]);
 const parts=text.match(/[^.!?…]+[.!?…]*/gu)?.filter(s=>/[\p{L}\d]/u.test(s))||[];
 if(!parts.length)throw Error('empty');
 for(const [index,phrase] of parts.entries()){
   if(latest!==id)return;
   phonemes=null;
   mod.callMain(['-l','de','--input',JSON.stringify([{text:phrase.trim().replace(/\bAhoi\b/gi,'Ah-hoj')}]),'--espeak_data','/espeak-ng-data']);
   // The pinned German Piper voices share the same IPA map. A softer
   // voicing contrast at the start of German words (z -> s), except Zeman.
   const compatible=[];
   // New eSpeak emits decomposed ç. Keep the base phoneme for these older voices.
   for(let k=0;k<phonemes.length;k++){
     if(phonemes[k]===16&&phonemes[k+2]===140){compatible.push(16);k+=2}
     else if(phonemes[k]<130)compatible.push(phonemes[k]);else if(phonemes[k+1]===0)k++
   }
   const ids=compatible.map((v,k,a)=>accent&&v===38&&(k===2||a[k-2]===3)&&!phrase.includes('Sehmann')?31:v);
   const speed=(pavel?1.13:1.01)+(phrase.endsWith('…')?.06:phrase.endsWith('?')?.02:0);
   const {output}=await session.run({
     input:new ort.Tensor('int64',BigInt64Array.from(ids,BigInt),[1,ids.length]),
     input_lengths:new ort.Tensor('int64',BigInt64Array.of(BigInt(ids.length)),[1]),
     scales:new ort.Tensor('float32',Float32Array.of(.65,speed,.72),[3])
   });
   const pcm=output.data.slice();
   if(!pcm.length)throw Error('silent');
   self.postMessage({id,pcm,last:index===parts.length-1,gap:phrase.endsWith('…')?.34:.14},[pcm.buffer])
 }
}
self.onmessage=({data})=>{
 latest=data.id;
 if(data.text)render(data).catch(err=>{console.warn('Piper',err.message);self.postMessage({id:data.id,error:true})})
};
