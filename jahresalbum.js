'use strict';
// Read the same season-specific stores the editors use. No copies are persisted.
const jahresalbum=(()=>{
  function readPhotos(id){
    return new Promise((resolve,reject)=>{
      if(!window.indexedDB){reject(Error('Kein Fotospeicher'));return}
      const open=indexedDB.open('prag.reisebilder.'+id);
      let absent=false;
      open.onupgradeneeded=()=>{absent=true;open.transaction.abort()};
      open.onerror=()=>absent?resolve([]):reject(open.error);
      open.onblocked=()=>reject(Error('Fotospeicher blockiert'));
      open.onsuccess=()=>{
        const db=open.result;
        try{
          const tx=db.transaction('bilder','readonly');
          const req=tx.objectStore('bilder').getAll();
          tx.oncomplete=()=>resolve(req.result);
          tx.onabort=()=>reject(tx.error);
        }catch(error){reject(error)}
        finally{db.close()}
      };
    });
  }
  async function collect(kinds,session,unsaved,livePhotos){
    const chapters=[],errors=[];
    for(const season of pragSaison.editions){
      const prefix=pragSaison.prefix(season.id),here=season.id===pragSaison.id;
      const rows=new Map();
      function put(r){
        if(!r||typeof r.key!=='string'||typeof r.title!=='string'||typeof r.kind!=='string')return;
        const entry=rows.get(r.key)||{key:r.key,kind:r.kind,title:r.title,season:season.id,seasonTitle:season.title,
          place:r.place||kinds[r.kind]?.[0]||'Prag',text:'',time:0,personal:[]};
        entry.time=Math.max(entry.time,Number(r.time)||0);
        if(r.blob)entry.personal.push({id:r.id,time:r.time,blob:r.blob,caption:String(r.caption||'').trim()});
        else if(typeof r.text==='string'){entry.text=r.text;entry.noteTime=r.time}
        rows.set(r.key,entry);
      }
      try{
        for(const key of Object.keys(localStorage)){
          if(!key.startsWith(prefix))continue;
          const id=key.slice(prefix.length);
          if(here&&unsaved.has(id))continue;
          try{
            const r=JSON.parse(localStorage.getItem(key));
            if(r?.key===id&&r.text?.trim())put(r);
          }catch{errors.push(season.title)}
        }
      }catch{
        errors.push(season.title);
        if(here)session.forEach(put);
      }
      if(here)for(const key of unsaved)put(session.get(key));
      let photos=[];
      try{photos=await readPhotos(season.id)}
      catch{errors.push(season.title);if(here)photos=Array.from(livePhotos())}
      photos.sort((a,b)=>a.time-b.time).forEach(put);
      if(rows.size)chapters.push({season,rows:[...rows.values()].sort((a,b)=>a.time-b.time)});
    }
    return {chapters,errors:[...new Set(errors)]};
  }
  return {collect};
})();