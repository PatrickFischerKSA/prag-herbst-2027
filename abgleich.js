'use strict';
const albumSync=(()=>{
  const endpoint='https://prag-album-sync-a67ad.patrick-fischer.workers.dev/';
  const by=id=>document.getElementById(id),enc=new TextEncoder(),dec=new TextDecoder();
  const slot='prag.paar.v1',stateKey=slot+'.stand',removed=slot+'.weg.';
  const hex=a=>Array.from(new Uint8Array(a),n=>n.toString(16).padStart(2,'0')).join('');
  const hash=async s=>hex(await crypto.subtle.digest('SHA-256',enc.encode(s)));
  const name=r=>r.season+'/'+(r.id?'p/'+r.id:'n/'+r.key);
  const fingerprint=r=>r?hash(JSON.stringify([r.key,r.text,r.caption,r.blob?.size])):'-';
  const random=()=>hex(crypto.getRandomValues(new Uint8Array(16)));
  async function channel(code){
    const auth=await hash('album/'+code);
    const key=await crypto.subtle.importKey('raw',await crypto.subtle.digest('SHA-256',enc.encode('key/'+code)),'AES-GCM',false,['encrypt','decrypt']);
    async function call(path,body){
      const res=await fetch(endpoint+path,{method:'POST',body,headers:{Authorization:'Bearer '+auth},credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(30000)});
      if(!res.ok)throw Error(String(res.status));
      return res;
    }
    const id=s=>hash('item/'+code+'/'+s);
    const cipher=(iv,k,v)=>({name:'AES-GCM',iv,additionalData:enc.encode(k+'/'+v)});
    async function put(k,v,row){
      const {blob,...meta}=row||{};
      const plain=await new Blob([JSON.stringify(row?meta:null),'\n',blob||'']).arrayBuffer();
      const iv=crypto.getRandomValues(new Uint8Array(12));
      const data=await crypto.subtle.encrypt(cipher(iv,k,v+1),key,plain);
      await call('put/'+k+'/'+v,new Blob([iv,data]));
    }
    async function get(k,v){
      const buf=await (await call('get/'+k)).arrayBuffer();
      const bytes=new Uint8Array(await crypto.subtle.decrypt(cipher(buf.slice(0,12),k,v),key,buf.slice(12)));
      const i=bytes.indexOf(10),r=JSON.parse(dec.decode(bytes.subarray(0,i)));
      if(!r)return null;
      if(!pragSaison.editions.some(s=>s.id===r.season)||typeof r.key!=='string'||!r.key.startsWith(r.kind+'-')||
        typeof r.title!=='string'||!Number.isFinite(r.time)||await id(name(r))!==k)throw Error('format');
      if(r.id){
        if(!/^[a-f0-9-]{36}$/i.test(r.id)||typeof r.caption!=='string'||bytes[i+1]!==255||bytes[i+2]!==216)throw Error('format');
        r.blob=new Blob([bytes.subarray(i+1)],{type:'image/jpeg'});
      }else if(typeof r.text!=='string'||!r.text.trim())throw Error('format');
      return r;
    }
    async function seal(secret){
      const iv=crypto.getRandomValues(new Uint8Array(12));
      const wrapped=await crypto.subtle.encrypt(cipher(iv,'invite',1),key,enc.encode(secret));
      return new Blob([await hash('Bearer '+auth),iv,wrapped]);
    }
    async function redeem(){
      const bytes=await (await call('redeem')).arrayBuffer();
      return dec.decode(await crypto.subtle.decrypt(cipher(bytes.slice(0,12),'invite',1),key,bytes.slice(12)));
    }
    return {call,id,put,get,seal,redeem};
  }
  function flatten(chapters){
    const result=[];
    for(const c of chapters)for(const r of c.rows){
      const {key,kind,season,title}=r,meta={key,kind,season,title};
      if(r.text.trim())result.push({...meta,text:r.text,time:r.noteTime||r.time});
      for(const p of r.personal)result.push({...meta,...p});
    }
    return result;
  }
  async function reconcile(api,chapters,state,hooks){
    const versions=new Map((await (await api.call('list')).json()).map(x=>[x.k,x.v]));
    const local=new Map();
    for(const row of flatten(chapters))local.set(await api.id(name(row)),row);
    for(const k of Object.keys(state))if(!versions.has(k))throw Error('missing');
    const conflicts=[];
    for(const k of new Set([...versions.keys(),...local.keys()])){
      hooks.check();
      const row=local.get(k),base=state[k],v=versions.get(k)||0;
      const f=await fingerprint(row);
      if(base?.v===v&&base.f===f)continue;
      const changed=row?base?.f!==f:base&&base.f!=='-'&&hooks.deleted(base.name);
      if(changed&&v===(base?.v||0)){
        hooks.check();
        await api.put(k,v,row);
        hooks.record(k,{v:v+1,f,name:row?name(row):base.name});
        continue;
      }
      const other=await api.get(k,v),remote=await fingerprint(other);
      const info={v,f:remote,name:other?name(other):row?name(row):base?.name};
      if(f!==remote){
        if(changed){conflicts.push({k,row,other,info,f});continue}
        hooks.check();
        await hooks.apply(row,other);
      }
      hooks.record(k,info);
    }
    return conflicts;
  }
  let timer,run=()=>{},epoch=0;
  function schedule(ms=1200){clearTimeout(timer);timer=setTimeout(run,ms)}
  function changed(deletion){
    epoch++;
    try{
      if(!localStorage.getItem(slot))return;
      if(deletion)localStorage.setItem(removed+pragSaison.id+'/'+deletion,'1');
      by('paarStatus').textContent='Änderungen warten auf den Abgleich …';
      schedule();
    }catch{}
  }
  function init(collect,reload,refresh,ready,valid){
    const msg=t=>by('paarStatus').textContent=t;
    const panel=by('paarWahl'),input=by('paarEin'),paper=by('zettel');
    const code=()=>localStorage.getItem(slot);
    const display=()=>{by('paarAus').hidden=!!code();by('paarAn').hidden=!code();hide()};
    const video=by('qrFilm'),canvas=by('qrBild'),hint=by('qrInfo');
    const library=()=>import('./vendor/album-qr.js?v=2');
    let stream,session=0,frame,timeout,scanned='';
    function stop(){
      session++;clearTimeout(frame);clearTimeout(timeout);
      if(stream)stream.getTracks().forEach(t=>t.stop());
      stream=null;video.srcObject=null;by('qrKamera').hidden=true;
      by('qrStart').hidden=false;
    }
    function cancel(){
      by('qrSchon').hidden=true;by('paarNeu').hidden=false;
      stop();scanned='';hint.textContent='';by('qrOK').hidden=true;
      by('paarNeu').disabled=false;by('qrManuell').hidden=false;
    }
    function hide(){
      cancel();canvas.width=0;canvas.hidden=true;
      by('qrAlternative').open=false;by('qrManuell').open=false;
      by('paarGeheim').hidden=true;by('paarCode').value='';input.value='';
      by('paarZeig').textContent='QR-Code anzeigen';
    }
    async function show(){
      const secret=code();
      if(!secret)return;
      const ticket=++session;
      by('paarGeheim').hidden=false;by('paarCode').value=secret.match(/.{8}/g).join('-');
      by('paarZeig').textContent='QR-Code ausblenden';
      by('qrHinweis').textContent='Der Code wird vorbereitet …';
      try{
        const {draw}=await library();
        if(ticket!==session)return;
        const token=random(),invite=await channel(token),album=await channel(secret);
        timeout=setTimeout(hide,90000);
        await album.call('invite',await invite.seal(secret));
        if(ticket!==session)return;
        draw(canvas,token);canvas.hidden=false;
        by('qrHinweis').textContent='Nur für dich · einmal verwendbar und 90 Sekunden gültig.';
        canvas.scrollIntoView({block:'nearest'});
      }catch{
        if(ticket!==session)return;
        by('qrHinweis').textContent='QR-Code nicht verfügbar. Du kannst den Gerätecode kopieren.';
        by('qrAlternative').open=true;
      }
    }
    async function startScan(){
      if(busy||code())return;
      cancel();by('qrManuell').open=false;by('qrManuell').hidden=true;
      by('paarNeu').disabled=true;by('qrStart').hidden=true;by('qrKamera').hidden=false;
      hint.textContent='Erlaube deiner Kamera den Zugriff und halte den QR-Code mittig ins Bild.';
      const ticket=session;
      function fail(){
        if(ticket!==session)return;
        cancel();hint.textContent='Kamera nicht verfügbar. Prüfe die Kamerafreigabe oder gib den Gerätecode ein.';
        by('qrManuell').open=true;
      }
      timeout=setTimeout(()=>{cancel();hint.textContent='Scan beendet. Du kannst ihn erneut starten.'},90000);
      try{
        const {scan}=await library();
        if(ticket!==session)return;
        const live=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:'environment'},width:{ideal:1280}}});
        if(ticket!==session){live.getTracks().forEach(t=>t.stop());return}
        stream=live;video.muted=true;video.srcObject=stream;
        await video.play();
        if(ticket!==session)return;
        video.scrollIntoView({block:'nearest'});
        const buffer=document.createElement('canvas'),ctx=buffer.getContext('2d',{willReadFrequently:true});
        buffer.width=buffer.height=640;
        function read(){
          if(ticket!==session)return;
          try{
            const w=video.videoWidth,h=video.videoHeight,s=Math.min(w,h);
            if(s&&video.readyState>=2){
              ctx.drawImage(video,(w-s)/2,(h-s)/2,s,s,0,0,640,640);
              const value=scan(ctx.getImageData(0,0,640,640));
              if(value){
                stop();scanned=value;by('qrStart').hidden=true;
                hint.textContent='QR-Code erkannt.';by('qrOK').hidden=false;by('qrJa').focus();return;
              }
            }
            frame=setTimeout(read,180);
          }catch{fail()}
        }
        read();
      }catch{fail()}
    }
    by('qrStart').onclick=startScan;
    by('qrEnde').onclick=by('qrNein').onclick=cancel;
    by('qrJa').onclick=()=>{
      if(!scanned||busy||code())return;
      const secret=scanned;cancel();task(async()=>{try{await connect(false,secret)}finally{by('paarStatus').scrollIntoView({block:'nearest'})}});
    };
    function openInvite(){
      const match=/^#verbinden=([a-f0-9]{32})$/.exec(location.hash);
      if(!match)return;
      history.replaceState(history.state,'',location.pathname+location.search);
      hide();
      if(!by('sammlung').open)by('meineNotizen').click();
      by('paar').open=true;
      if(code()){
        by('qrSchon').hidden=false;by('qrSchon').scrollIntoView({block:'nearest'});return;
      }
      scanned='link:'+match[1];
      by('qrStart').hidden=true;by('paarNeu').hidden=true;by('qrManuell').hidden=true;
      hint.textContent='Dein Prager Album auf diesem Handy';
      by('qrOK').hidden=false;
      by('qrJa').focus();by('qrOK').scrollIntoView({block:'center'});
    }
    window.addEventListener('hashchange',openInvite);
    window.addEventListener('pagehide',hide);
    document.addEventListener('visibilitychange',()=>{if(document.hidden)hide()});
    function reset(){
      epoch++;localStorage.removeItem(slot);localStorage.removeItem(stateKey);
      for(const key of Object.keys(localStorage))if(key.startsWith(removed))localStorage.removeItem(key);
      panel.replaceChildren();display();
    }
    function failed(e){
      msg(({'410':'Dieser QR-Code ist abgelaufen oder bereits verwendet. Zeige auf dem ersten Gerät einen neuen QR-Code an.','404':'Kein Online-Album gefunden. Prüfe den Gerätecode oder trenne das Gerät.',
        '409':'Neue Änderung auf dem anderen Gerät. Erneuter Versuch folgt.',
        '507':'Online-Speicher voll. Sichere dein Album als Reisedatei.',
        '413':'Eine Datei ist zu gross.',busy:'Abgleich nach dem Schliessen des Eintrags.',
        stale:'Änderungen warten auf den Abgleich …',local:'Lokaler Speicher nicht lesbar. Bitte prüfe deine Sicherung.',
        format:'Bitte aktualisiere die Seite für diese Jahreszeit.'})[e.message]||'Abgleich ausstehend. Prüfe die Verbindung. Deine lokalen Einträge bleiben erhalten.');
    }
    let busy=false;
    async function task(fn){
      if(busy)return schedule(2500);
      busy=true;
      const buttons=['qrStart','qrJa','paarNeu','paarMit','paarWeg','paarStop','paarJetzt'].map(by);
      buttons.forEach(b=>b.disabled=true);
      try{await fn()}catch(e){failed(e)}
      finally{busy=false;buttons.forEach(b=>b.disabled=false)}
    }
    async function connect(create,qr){
      if(code()||!by('qrKamera').hidden||scanned)return;
      const secret=create?random():qr?.startsWith('link:')?await (await channel(qr.slice(5))).redeem():qr||input.value.toLowerCase().replace(/[\s-]/g,'');
      if(!/^[0-9a-f]{32}$/.test(secret)){msg('Bitte gib den vollständigen Gerätecode ein.');return}
      msg('Verbindung wird aufgebaut …');
      const api=await channel(secret);
      await api.call(create?'new':'list');
      if(code())return;
      reset();localStorage.setItem(slot,secret);display();if(create)show();else msg('Geräte verbunden.');schedule(10);
    }
    by('paar').addEventListener('toggle',()=>{if(!by('paar').open)hide()});
    by('paarNeu').onclick=()=>task(()=>connect(true));
    by('paarMit').onclick=()=>task(()=>connect(false));
    by('paarZeig').onclick=()=>by('paarGeheim').hidden?show():hide();
    by('paarKopie').onclick=async()=>{
      try{await navigator.clipboard.writeText(by('paarCode').value);by('paarKopie').textContent='Kopiert';setTimeout(()=>by('paarKopie').textContent='Code kopieren',2500)}
      catch{by('paarCode').select()}
    };
    by('sammlung').addEventListener('close',hide);
    by('paarStop').onclick=()=>{
      if(confirm('Nur dieses Gerät trennen? Bewahre den Code auf, um später zurückzukehren.')){reset();msg('Gerät getrennt.')}
    };
    by('paarWeg').onclick=()=>task(async()=>{
      if(!confirm('Die Online-Kopie für alle Geräte endgültig löschen? Die lokalen Einträge bleiben bestehen.'))return;
      await (await channel(code())).call('erase');reset();msg('Online-Kopie gelöscht. Der bisherige Code ist ungültig.');
    });
    async function cycle(){
      const secret=code(),start=epoch;
      if(!secret||document.hidden)return;
      if(!by('uebernehmen').hidden)return;
      const check=()=>{
        if(epoch!==start||code()!==secret)throw Error('stale');
        if(paper.open||!by('uebernehmen').hidden)throw Error('busy');
      };
      check();
      const state=JSON.parse(localStorage.getItem(stateKey)||'{}');
      const {chapters,errors}=await collect();
      if(errors.length||!ready())throw Error('local');
      const api=await channel(secret);
      function record(k,info){
        if(code()!==secret)return;
        state[k]=info;localStorage.setItem(stateKey,JSON.stringify(state));
        if(epoch===start&&info.name)localStorage.removeItem(removed+info.name);
      }
      let dirty=false;
      async function apply(row,other){
        const {season,...data}=other||row;
        if(season===pragSaison.id&&!valid(data.kind))throw Error('format');
        const item={season,data,remove:!other,accept:true,fresh:!row};
        await reiseGepaeck.apply({photos:data.id?[item]:[],notes:data.id?[]:[item]},reload);
        dirty=true;
      }
      msg('Album wird abgeglichen …');
      try{
        const choices=await reconcile(api,chapters,state,{check,deleted:n=>!!localStorage.getItem(removed+n),record,apply});
        check();panel.replaceChildren();
        for(const {k,row,other,info,f} of choices){
          const p=document.createElement('p'),here=document.createElement('button'),there=document.createElement('button');
          const desc=r=>r?r.text||r.caption||'Foto ohne Legende':'Gelöscht';
          p.textContent=(row||other).title+'\nHier · '+desc(row)+'\nAnderes Gerät · '+desc(other);
          here.textContent='Diese Fassung behalten';there.textContent='Andere Fassung übernehmen';
          function decide(local){
            if(busy||start!==epoch||localStorage.getItem(stateKey)!==JSON.stringify(state)){schedule(0);return}
            record(k,local?info:{...info,f,v:0});
            if(local&&!row)localStorage.setItem(removed+info.name,'1');
            panel.replaceChildren();schedule(0);
          }
          here.onclick=()=>decide(true);there.onclick=()=>decide(false);
          panel.append(p,here,there);
        }
        if(choices.length){by('paar').open=true;msg('Zwei Fassungen. Bitte wähle im Album, welche bleiben soll.')}
        else msg('Abgeglichen · '+new Date().toLocaleTimeString('de-CH'));
      }finally{if(dirty)refresh()}
    }
    run=()=>task(()=>navigator.locks?navigator.locks.request(slot,{ifAvailable:true},lock=>lock&&cycle()):cycle());
    by('paarJetzt').onclick=run;
    paper.addEventListener('close',()=>schedule(200));
    by('wechsel').addEventListener('toggle',()=>{if(!by('wechsel').open)schedule(200)});
    window.addEventListener('online',()=>schedule(100));
    window.addEventListener('storage',e=>{if(e.key===slot||!e.key){epoch++;display();panel.replaceChildren();msg('');schedule()}else if(e.key!==stateKey)epoch++});
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)schedule(150)});
    setInterval(()=>{if(!document.hidden&&!busy&&!paper.open)schedule(50)},30000);
    try{display();if(code())schedule(300)}catch{by('paar').hidden=true;return}
    openInvite();
  }
  return {init,changed,channel,reconcile,flatten,wake:()=>schedule(100)};
})();
