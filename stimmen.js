'use strict';
function kneipenStimmen({el,ask,roomTone,freeAudio,active}){
 const synth=window.speechSynthesis,Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;
 const dialog=el('stimmDialog'),talk=el('reden'),hear=el('hoeren'),status=el('sprechStatus');
 const native=!!(synth&&window.SpeechSynthesisUtterance),available=native||!!window.Worker;
 let reserve=false,confirmed=false;
 const neural=!!(window.Worker&&window.WebAssembly&&(window.AudioContext||window.webkitAudioContext));
 const failed=new Set();
 const menus=[el('stK'),el('stP')];
 const female=/anna|hedda|stefanie|petra|katja|marlene|vicki|helena|amala|conradine|sandra|shelley|sandy|flo\b|lena|elsa|female|heidi|sophie/i;
 const male=/markus|stefan(?!ie)|daniel|michael|conrad|peter|hans|eddy|reed|rocko|martin|ralf|killian|bernd|\bmale\b|thomas|andreas/i;
 let voices=[],enabled=false,recognition=null,playing=null,watchdog,timer,seq=0,permitted=false,kind='',source=null;
 const notify=msg=>{status.textContent=msg;status.hidden=!msg;el("stProbe").textContent=msg;el("stProbe").hidden=!msg};
 function list(){
   if(!available)return;
   const prefs=menus.map(m=>m.value);
   voices=(native?synth.getVoices():[]).filter(v=>/^de([-_]|$)/i.test(v.lang)).sort((a,b)=>Number(b.localService)-Number(a.localService));
   menus.forEach((select,i)=>{
     select.replaceChildren(...(neural?[new Option(i?'Pavel · Prag':'Klára · Prag','prag')]:[]),new Option('Gerätestimme','auto'),new Option('Lokale Ersatzstimme','offline'));
     for(const v of voices)select.add(new Option(v.name+' · '+v.lang+(v.localService?'':' · online'),v.voiceURI));
     select.value=['offline','auto','prag'].includes(prefs[i])||voices.some(v=>v.voiceURI===prefs[i])?prefs[i]:(neural?'prag':'auto');
   })
 }
 function pick(i){
   const candidates=voices.filter(v=>!menus[1-i].value||v.voiceURI!==menus[1-i].value);
   const match=voices.find(v=>v.voiceURI===menus[i].value);
   if(match)return match;
   const first=candidates.find(v=>(i?male:female).test(v.name))||candidates.find(v=>!(i?female:male).test(v.name));
   if(first&&(!i||first!==pick(0)))return first;
   return (i&&candidates.find(v=>v!==pick(0)))||first||candidates[0]||voices[0];
 }
 // Pronunciation hints affect speech only. Keep the original spelling on the page.
 function spoken(line,local=false){
   let s=line.replace(/\[[^\]]*\]/g,' … ').replace(/[«»„“”*]/g,'').replace(/\bEU\b/g,'E U');
   if(!el('akzent').checked)return s;
   const words={klára:'Klara',pavel:'Pavel',jaroslav:'Jarosslaff',rudiš:'Rudisch',václav:'Waazlaff',havel:'Hawell',miloš:'Milosch',zeman:'Sehmann',žižkov:'Schischkoff',praha:'Praha',zázrak:'Saasrack',tajemství:'Tajemstwie',ahoj:'Ahoi',dobře:'Dobrsche',víš:'Wiisch',já:'Jaa',jo:'Jo',děkuji:'Djekuji'};
   s=s.replace(/\p{L}+/gu,w=>Object.hasOwn(words,w.toLowerCase())?words[w.toLowerCase()]:w);
   // Slightly less vowel reduction and less voicing of German s.
   if(local)return s.replace(/^(Also|Aber|Na ja|Ach so) /i,'$1, ');
   return s.replace(/\b(sogar|sicher|sagen|sagte|seine|seinen|sitzen|solche|selber|sehr|sind|soll|sollte|sieht|so)\b/gi,w=>w.replace(/s/i,'ss'))
     .replace(/^(Also|Aber|Na ja|Ach so) /i,'$1, ');
 }
 function buttons(){
   hear.textContent=enabled?'Stimmen aus':'Stimmen an';hear.setAttribute('aria-pressed',String(enabled));
   talk.textContent=!Recognition?'Diktierhilfe':recognition?'Abbrechen':'Frage sprechen';talk.setAttribute('aria-pressed',String(!!recognition));
 }
 function stop(){
   seq++;clearTimeout(watchdog);freiStimme.stop();if(neural)pragerKlang.stop();
   if(playing){playing=null;synth?.cancel()}
   if(source){source.setAttribute('aria-pressed','false');source.textContent='▶';source=null}
 }
 function cancel(){
   clearTimeout(timer);
   if(recognition){const r=recognition;recognition=null;try{r.abort()}catch{}}
   stop();buttons();notify('');roomTone();
 }
 let pending;
 function speak(who,line,button){
   if(!available)return;
   if(!confirmed&&!dialog.open&&menus[Number(who==='Pavel')].value==='prag'){pending={who,line,button};show('replay');return}
   if(source&&source===button){cancel();return}
   cancel();freeAudio();freiStimme.prepare();const token=seq,i=Number(who==='Pavel'),v=pick(i);
   const text=spoken(line).trim().replace(/\s+…/g,'…');
   if(!text)return;
   const chunks=(text.match(/[^.!?…]+[.!?…]*|[.!?…]+/g)||[text]).filter(s=>/[\p{L}\d]/u.test(s));
   let fallback=false;
   source=button;
   if(source){source.textContent='■';source.setAttribute('aria-pressed','true')}
   function done(error){
     if(token!==seq)return;
     stop();roomTone();notify('');
     if(error)notify('Die Stimme ist gerade nicht verfügbar. Tippe auf ▶ oder wähle eine andere Stimme.')
   }
   function offline(rest){
     playing={};roomTone();
     notify('Lokale Stimme wird vorbereitet …');
     clearTimeout(watchdog);watchdog=setTimeout(()=>done(true),90000);
     freiStimme.play(rest,!!i,()=>notify(who+' spricht · lokale Ersatzstimme'),done)
   }
   function standard(){
     if(!native||menus[i].value==='offline'||(reserve&&['auto','prag'].includes(menus[i].value))){offline(text);return}
     next()
   }
   if(neural&&menus[i].value==='prag'&&!failed.has(i)){
     playing={};roomTone();notify(who+' holt Luft … Stimme wird geladen.');
     const fail=()=>{
       if(seq!==token)return;
       clearTimeout(watchdog);pragerKlang.stop();failed.add(i);standard()
     };
     watchdog=setTimeout(fail,75000);
     pragerKlang.play(spoken(line,true),!!i,el('akzent').checked,()=>{
       if(seq!==token)return;
       clearTimeout(watchdog);notify(who+' spricht · Prag')
     },error=>error?fail():done(false));
     return
   }
   function next(){
     if(token!==seq)return;
     const part=chunks.shift()?.trim();if(!part){done();return}
     const u=new SpeechSynthesisUtterance(part),started=Date.now();
     playing=u;u.lang=v?.lang||'de-DE';if(v&&!fallback)u.voice=v;
     const shared=fallback||pick(0)===pick(1);
     u.pitch=i?(shared?.78:.92):(shared?1.17:1.05);
     u.rate=(i?.91:.99)*(el('akzent').checked&&part.endsWith('?')?.97:1);
     function retry(){
       if(playing!==u||seq!==token)return;
       clearTimeout(watchdog);
       if(fallback){reserve=true;offline([part,...chunks].join(' '));return}
       fallback=true;chunks.unshift(part);playing=null;
       setTimeout(next,160)
     }
     u.onstart=()=>{if(playing===u)notify(who+' spricht · '+(!fallback&&v?v.name:'Standardstimme'))};
     u.onend=()=>{
       if(playing!==u)return;
       if(Date.now()-started<Math.min(900,part.length*18)){retry();return}
       clearTimeout(watchdog);playing=null;next()
     };
     u.onerror=retry;
     watchdog=setTimeout(()=>{if(playing===u){playing=null;synth.cancel();offline([part,...chunks].join(' '))}},Math.max(14000,part.length*150));
     roomTone();
     try{if(synth.paused)synth.resume();synth.speak(u)}catch{retry()}
   }
   standard();
 }
 function attach(div,who,line){
   if(!available)return;
   const b=document.createElement('button');b.className='nochmal';b.type='button';b.textContent='▶';
   b.setAttribute('aria-label',who+' anhören oder stoppen');b.setAttribute('aria-pressed','false');
   b.onclick=()=>speak(who,line,b);div.append(b);
   if(enabled&&!dialog.open&&!document.hidden)speak(who,line,b)
 }
 function listen(){
   if(!Recognition||recognition||!active()||document.hidden)return;
   cancel();freeAudio();
   let r;
   try{r=new Recognition()}catch{notify('Nutze bitte die Diktierfunktion der Tastatur.');return}
   recognition=r;buttons();roomTone();
   r.lang='de-DE';r.continuous=false;r.interimResults=true;r.maxAlternatives=1;
   notify('Ich höre zu …');
   const finish=(message,abort=true)=>{
     if(r!==recognition)return false;
     recognition=null;clearTimeout(timer);buttons();roomTone();notify(message);
     if(abort)try{r.abort()}catch{}
     return true;
   };
   r.onresult=e=>{
     if(r!==recognition)return;
     let phrase='',final=false;
     for(const item of Array.from(e.results)){phrase+=item[0].transcript+' ';final=item.isFinal}
     phrase=phrase.trim();
     if(!final){notify(phrase||'Ich höre zu …');return}
     if(!phrase||!active()||document.hidden){finish('Noch einmal?');return}
     if(phrase.length>600){finish('Das war zu lang. Bitte stell eine kürzere Frage.');return}
     if(finish(''))ask(phrase.replace(/^(Clara|Klara)\b/i,'Klára').replace(/^(Pawel|Pawell)\b/i,'Pavel'));
   };
   r.onerror=e=>finish(({'not-allowed':'Mikrofon gesperrt. Bitte erlaube es im Browser oder tippe deine Frage.','audio-capture':'Kein Mikrofon gefunden.','network':'Spracherkennung nicht erreichbar. Nutze die Tastatur.','no-speech':'Ich habe dich nicht gehört. Versuch es noch einmal.'})[e.error]||'Diktieren ist gerade nicht möglich. Schreib deine Frage.',false);
   r.onend=()=>finish('Ich habe dich nicht verstanden. Noch einmal?',false);
   timer=setTimeout(()=>finish('Mikrofon aus. Versuch es noch einmal.'),20000);
   try{r.start()}catch{finish('Das Mikrofon ist nicht verfügbar.')}
 }
 function show(type){
   kind=type;failed.clear();cancel();freeAudio();
   el('stDetails').hidden=!available||(type==='mic'&&confirmed);
   el('mikroText').hidden=type!=='mic'||!Recognition;
   el('stLos').textContent=type==='mic'?'Sprechen und absenden':'Stimmen einschalten';
   el('stLeise').textContent='Zurück';
   dialog.showModal()
 }
 hear.hidden=!available;el('stimmwahl').hidden=!available;
 if(!Recognition){talk.textContent='Diktierhilfe'}
 hear.onclick=()=>{
   if(enabled){enabled=false;cancel();return}
   show('listen')
 };
 el('stimmwahl').onclick=()=>show('settings');
 talk.onclick=()=>{
   if(!Recognition){notify('Nutze das Mikrofon deiner Bildschirmtastatur und tippe danach auf «Fragen».');el('frage').focus();return}
   if(recognition){cancel();return}
   if(el('frage').value.trim()){notify('Sende zuerst deine getippte Frage oder leere das Feld.');return}
   if(permitted)listen();else show('mic')
 };
 el('stZu').onclick=el('stLeise').onclick=()=>{cancel();dialog.close()};
 dialog.addEventListener('cancel',cancel);
 el('stLos').onclick=()=>{
   cancel();dialog.close();confirmed=true;enabled=available;buttons();freiStimme.prepare();
   if(kind==='mic'){permitted=true;listen()}
   else if(kind==='replay'){speak(pending.who,pending.line,pending.button);pending=null}
   else speak('Klára','Ahoj! Rück ruhig näher. Was möchtest du wissen?')
 };
 el('probeK').onclick=()=>speak('Klára','Ahoj, ich bin Klára. Was hat Julie denn wirklich gesagt?');
 el('probeP').onclick=()=>speak('Pavel','Ich bin Pavel. Also, ich würde Max noch mal fragen.');
 list();synth?.addEventListener?.('voiceschanged',list);
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&(playing||recognition))cancel()});
 return {attach,cancel,stop,enabled:()=>enabled,speaking:()=>!!playing,listening:()=>!!recognition,
   busy:value=>{talk.disabled=value},close(){cancel();if(dialog.open)dialog.close();enabled=false;buttons()}};
}
