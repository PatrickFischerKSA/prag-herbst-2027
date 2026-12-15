'use strict';
const fotoEcke=(()=>{
  const by=id=>document.getElementById(id);
  const field=by('reisefotos'),tray=by('fotostreifen'),info=by('fotoInfo');
  const images=new Map();
  let active,db,changed,busy=false;
  function run(mode,action){
    return new Promise((resolve,reject)=>{
      const tx=db.transaction('bilder',mode),req=action(tx.objectStore('bilder'));
      tx.oncomplete=()=>resolve(req.result);
      tx.onabort=()=>reject(tx.error);
    });
  }
  const photos=key=>[...images.values()].filter(p=>p.key===key).sort((a,b)=>a.time-b.time);
  const control=by('fotoWahl');
  function notice(s){info.textContent=s}
  function draw(){
    tray.replaceChildren();
    if(!active)return;
    photos(active.key).forEach((p,i)=>{
      const tile=document.createElement('div'),img=document.createElement('img'),caption=document.createElement('input'),remove=document.createElement('button');
      img.src=p.url;img.alt='Reisefoto '+(i+1);img.loading='lazy';
      caption.type='text';caption.placeholder='Ein paar Worte …';caption.maxLength=52;caption.value=p.caption;
      caption.setAttribute('aria-label','Bildlegende für Foto '+(i+1));
      caption.oninput=()=>{
        p.caption=caption.value;
        const {url,...data}=p;
        run('readwrite',s=>s.put(data)).then(()=>albumSync.changed()).catch(()=>notice('Die Bildlegende konnte nicht gespeichert werden.'));
      };
      remove.type='button';remove.textContent='×';remove.setAttribute('aria-label','Foto '+(i+1)+' aus dem Album nehmen');
      remove.onclick=()=>{
        const ask=document.createElement('div'),yes=document.createElement('button'),no=document.createElement('button');
        ask.className='fotoFrage';ask.setAttribute('role','group');
        ask.append('Aus dem Album nehmen?');
        yes.textContent='Entfernen';no.textContent='Behalten';
        yes.type=no.type='button';
        no.onclick=()=>{ask.remove();remove.focus()};
        ask.append(no,yes);tile.append(ask);no.focus();
        yes.onclick=async()=>{
        yes.disabled=true;no.disabled=true;
        try{
          await run('readwrite',s=>s.delete(p.id));
          URL.revokeObjectURL(p.url);images.delete(p.id);albumSync.changed('p/'+p.id);draw();changed();notice('Foto aus dem Album genommen.');
        }catch{ask.remove();notice('Das Foto konnte nicht entfernt werden.')}
        };
      };
      tile.append(img,caption,remove);tray.append(tile);
    });
  }
  function mount(row){
    images.set(row.id,{...row,url:URL.createObjectURL(row.blob)});
  }
  async function init(callback){
    changed=callback;
    try{
      db=await new Promise((resolve,reject)=>{
        const req=indexedDB.open('prag.reisebilder.'+pragSaison.id,1);
        req.onupgradeneeded=()=>req.result.createObjectStore('bilder',{keyPath:'id'});
        req.onsuccess=()=>resolve(req.result);
        req.onerror=()=>reject(req.error);req.onblocked=()=>reject(Error('Speicher blockiert'));
      });
      const rows=await run('readonly',s=>s.getAll());
      rows.forEach(mount);
      control.disabled=false;draw();changed();
    }catch{
      control.disabled=true;notice('Dieser Browser lässt keinen lokalen Fotospeicher zu. Texte bleiben möglich.');
    }
  }
  async function shrink(file){
    const url=URL.createObjectURL(file);
    try{
      const image=new Image();image.src=url;await image.decode();
      const scale=Math.min(1,1680/Math.max(image.naturalWidth,image.naturalHeight));
      const canvas=document.createElement('canvas');
      canvas.width=Math.max(1,Math.round(image.naturalWidth*scale));
      canvas.height=Math.max(1,Math.round(image.naturalHeight*scale));
      const context=canvas.getContext('2d');
      context.fillStyle='#fff';context.fillRect(0,0,canvas.width,canvas.height);
      context.drawImage(image,0,0,canvas.width,canvas.height);
      return await new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(Error()),'image/jpeg',.87));
    }finally{URL.revokeObjectURL(url)}
  }
  control.onclick=()=>field.click();
  field.onchange=async()=>{
    const files=Array.from(field.files),episode={...active};
    field.value='';
    if(!files.length||!episode.key||busy)return;
    const {key,kind,title}=episode;
    busy=true;control.disabled=true;by('alleZettel').disabled=true;by('fertig').disabled=true;
    let bad=0,full=false;
    try{
      for(const [i,file] of files.entries()){
        notice('Foto '+(i+1)+' von '+files.length+' wird eingeklebt …');
        let blob;
        try{blob=await shrink(file)}catch{bad++;continue}
        const row={id:crypto.randomUUID(),key,kind,title,blob,caption:'',time:Date.now()};
        try{await run('readwrite',s=>s.add(row))}catch{full=true;break}
        mount(row);albumSync.changed();changed();
      }
      draw();
      notice(full?'Nicht alle Fotos konnten gespeichert werden. Prüfe den freien Speicherplatz.':bad?bad+' nicht lesbar. Bitte JPEG, PNG oder WebP wählen.':'Im Album gespeichert.');
    }finally{
      busy=false;control.disabled=false;by('alleZettel').disabled=false;by('fertig').disabled=false;
    }
  };
  by('zettel').addEventListener('cancel',e=>{if(busy)e.preventDefault()});
  return {init,photos,update(rows){for(const row of rows){const old=images.get(row.id);if(old)URL.revokeObjectURL(old.url);if(row.remove)images.delete(row.id);else mount(row)}},all:()=>images.values(),open(meta){
    active=meta;if(db)notice('');draw();
  }};
})();