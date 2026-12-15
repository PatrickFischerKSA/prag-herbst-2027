'use strict';
const reiseGepaeck=(()=>{
  const by=id=>document.getElementById(id);
  const magic='PRAG1',encoder=new TextEncoder(),decoder=new TextDecoder();
  function check(ok){if(!ok)throw Error('Ungültige Reisedatei')}
  async function key(code){
    const hex=code.replace(/[\s-]/g,'');
    check(/^[0-9a-f]{32}$/i.test(hex));
    return crypto.subtle.importKey('raw',Uint8Array.from(hex.match(/../g),x=>parseInt(x,16)),'AES-GCM',false,['encrypt','decrypt']);
  }
  async function pack(chapters){
    const rows=[],photos=[];
    for(const chapter of chapters)for(const r of chapter.rows){
      const {season,key,kind,title,text,time,noteTime}=r;
      const personal=r.personal.map(({blob,id,caption,time})=>{
        photos.push(blob);
        return {id,caption,time,size:blob.size};
      });
      rows.push({season,key,kind,title,text,time:noteTime||time,personal});
    }
    check(rows.length);
    const header=encoder.encode(JSON.stringify(rows)),size=new DataView(new ArrayBuffer(4));
    size.setUint32(0,header.length);
    const code=Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('').match(/.{8}/g).join('-');
    const iv=crypto.getRandomValues(new Uint8Array(12));
    const body=await new Blob([size,header,...photos]).arrayBuffer();
    const encrypted=await crypto.subtle.encrypt({name:'AES-GCM',iv},await key(code),body);
    return {code,file:new Blob([magic,iv,encrypted],{type:'application/octet-stream'})};
  }
  async function unpack(file,code){
    check(await file.slice(0,5).text()===magic);
    const iv=await file.slice(5,17).arrayBuffer();
    const body=await crypto.subtle.decrypt({name:'AES-GCM',iv},await key(code),await file.slice(17).arrayBuffer());
    let offset=4+new DataView(body).getUint32(0);
    const rows=JSON.parse(decoder.decode(new Uint8Array(body,4,offset-4)));
    check(Array.isArray(rows)&&rows.length);
    const seen=new Set(),ids=new Set();
    for(const r of rows){
      check(pragSaison.editions.some(s=>s.id===r.season)&&typeof r.key==='string'&&typeof r.kind==='string'&&
        /^[a-z][a-z0-9]*$/.test(r.kind)&&r.key.startsWith(r.kind+'-')&&typeof r.title==='string'&&
        typeof r.text==='string'&&Number.isFinite(r.time)&&Array.isArray(r.personal));
      const name=r.season+'/'+r.key;
      check(!seen.has(name));seen.add(name);
      for(const p of r.personal){
        check(typeof p.id==='string'&&/^[a-f0-9-]{36}$/i.test(p.id)&&!ids.has(p.id)&&typeof p.caption==='string'&&
          Number.isFinite(p.time)&&Number.isSafeInteger(p.size)&&p.size>2&&offset+p.size<=body.byteLength);
        ids.add(p.id);
        check(new DataView(body,offset,2).getUint16(0)===0xffd8);
        p.blob=new Blob([new Uint8Array(body,offset,p.size)],{type:'image/jpeg'});
        offset+=p.size;
      }
    }
    check(offset===body.byteLength);
    return rows;
  }
  function plan(rows,chapters){
    const notes=[],photos=[],conflicts=[];
    for(const r of rows){
      const {season,key,kind,title,text,time}=r;
      const local=chapters.find(c=>c.season.id===season)?.rows.find(e=>e.key===key);
      const meta={key,kind,title};
      function add(target,data,before,after){
        if(before===after)return;
        const item={season,data,fresh:before===undefined,accept:before===undefined};
        target.push(item);
        if(!item.accept)conflicts.push({item,before,after});
      }
      if(text.trim())add(notes,{...meta,text,time},local?.text||undefined,text);
      for(const {id,caption,time,blob} of r.personal){
        const old=local?.personal.find(p=>p.id===id);
        add(photos,{...meta,id,caption,time,blob:old?.blob||blob},old?.caption,caption);
      }
    }
    return {notes,photos,conflicts};
  }
  function writePhotos(season,items){
    return new Promise((resolve,reject)=>{
      const req=indexedDB.open('prag.reisebilder.'+season,1);
      req.onupgradeneeded=()=>req.result.createObjectStore('bilder',{keyPath:'id'});
      req.onerror=req.onblocked=()=>reject(Error('Speicher'));
      req.onsuccess=()=>{
        const db=req.result;
        try{
          const tx=db.transaction('bilder','readwrite'),store=tx.objectStore('bilder');
          tx.oncomplete=()=>resolve();tx.onabort=()=>reject(tx.error);
          for(const item of items){
            if(item.remove)store.delete(item.data.id);
            else if(item.fresh)store.add(item.data);
            else store.put(item.data);
          }
        }catch(e){reject(e)}finally{db.close()}
      };
    });
  }
  async function apply(change,reload){
    for(const {id} of pragSaison.editions){
      const items=change.photos.filter(x=>x.season===id&&x.accept);
      if(!items.length)continue;
      await writePhotos(id,items);
      if(id===pragSaison.id)fotoEcke.update(items.map(x=>({...x.data,remove:x.remove})));
    }
    for(const {season,data,accept,remove} of change.notes){
      if(!accept)continue;
      if(remove)localStorage.removeItem(pragSaison.prefix(season)+data.key);
      else localStorage.setItem(pragSaison.prefix(season)+data.key,JSON.stringify(data));
      if(season===pragSaison.id)reload(data.key);
    }
  }
  function init(collect,reload,refresh,ready){
    const dialog=by('sammlung'),status=by('reiseStatus'),file=by('auspacken'),input=by('codeEin');
    const preview=by('vorschau'),save=by('uebernehmen'),output=by('codeAus');
    let pending,busy=false;
    function clear(){
      pending=null;preview.replaceChildren();save.hidden=true;status.textContent='';
    }
    function lock(on){
      busy=on;
      for(const id of ['packen','pruefen','uebernehmen','auspacken','codeEin','zuklappen'])by(id).disabled=on;
    }
    dialog.addEventListener('cancel',e=>{if(busy)e.preventDefault()});
    dialog.addEventListener('close',()=>{
      clear();file.value=input.value=output.value='';by('schluessel').hidden=true;by('wechsel').open=false;
    });
    file.onchange=input.oninput=clear;
    by('kopieren').onclick=async()=>{
      try{await navigator.clipboard.writeText(output.value);status.textContent='Code kopiert.'}
      catch{output.select();status.textContent='Bitte kopiere den markierten Code.'}
    };
    by('packen').onclick=async()=>{
      clear();lock(true);status.textContent='Das Album wird eingepackt …';
      try{
        const {chapters,errors}=await collect();
        if(errors.length)throw Error();
        if(!chapters.length){status.textContent='Dein Album ist noch leer.';return}
        const {code,file}=await pack(chapters);
        const a=document.createElement('a');
        a.href=URL.createObjectURL(file);a.download='Prag-'+new Date().toISOString().slice(0,19).replace(/:/g,'-')+'.prag';
        output.value=code;by('schluessel').hidden=false;
        a.click();output.scrollIntoView({block:'nearest'});setTimeout(()=>URL.revokeObjectURL(a.href),60000);
        status.textContent='Bitte sichere den neuen Code vor dem Schliessen.';
      }catch{status.textContent='Das Album konnte nicht vollständig eingepackt werden. Prüfe den Browserspeicher.'}
      finally{lock(false)}
    };
    by('pruefen').onclick=async()=>{
      clear();
      if(!file.files.length||!input.value.trim()){status.textContent='Wähle die .prag-Datei und gib ihren Reisecode ein.';return}
      lock(true);status.textContent='Die Datei wird geöffnet …';
      let rows;
      try{
        rows=await unpack(file.files[0],input.value);
        const {chapters,errors}=await collect();
        if(errors.length||!ready(rows))throw Error();
        const change=plan(rows,chapters);
        const count=items=>items.filter(x=>x.fresh).length;
        if(!change.notes.length&&!change.photos.length){status.textContent='Alles schon im Album.';return}
        preview.append('Neue Texte · '+count(change.notes)+' · Neue Fotos · '+count(change.photos)+'. Was nur auf diesem Gerät liegt, bleibt erhalten. Auch früher entfernte Einträge aus der Datei kommen zurück.');
        for(const {item,before,after} of change.conflicts){
          const label=document.createElement('label'),p=document.createElement('p'),select=document.createElement('select');
          label.textContent=pragSaison.editions.find(s=>s.id===item.season).title+' · '+item.data.title+(item.data.id?' · Bildlegende':'');
          p.textContent='Hier\n'+(before||'–')+'\n\nIn der Datei\n'+(after||'–');
          select.add(new Option('Hiesige Fassung behalten','keep'));
          select.add(new Option('Durch Fassung der Datei ersetzen','replace'));
          select.onchange=()=>item.accept=select.value==='replace';
          label.append(p,select);preview.append(label);
        }
        pending=change;save.hidden=false;status.textContent='Noch nichts geändert.';
      }catch{status.textContent=rows?'Bitte sichere zuerst offene Änderungen und prüfe den Browserspeicher.':'Bitte prüfe die Reisedatei und den dazugehörigen Code.'}
      finally{lock(false)}
    };
    save.onclick=async()=>{
      if(!pending||busy)return;
      lock(true);
      try{
        await apply(pending,reload);albumSync.changed();
        clear();input.value=file.value='';
        status.textContent='Dein Album ist bereit. Für den Rückweg speichere eine neue Reisedatei.';
      }catch{clear();status.textContent='Übernahme unvollständig. Prüfe den freien Speicher und öffne die Datei erneut.'}
      finally{lock(false);refresh()}
    };
    window.addEventListener('storage',()=>{if(pending)clear()});
  }
  return {init,pack,unpack,plan,apply};
})();
