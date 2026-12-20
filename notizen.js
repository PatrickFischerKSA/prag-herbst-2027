'use strict';
const pragerNotizen = (() => {
  const by = id => document.getElementById(id);
  const paper = by('zettel'), field = by('gedanke'), status = by('tinte');
  const collection = by('sammlung'), list = by('blaetter');
  const prefix = pragSaison.prefix(pragSaison.id);
  const records = new Map(), unsaved = new Set();
  let current, blocked = false;
  const kinds = {
    bier:['Kneipe','Bierdeckel','Auf den Bierdeckel schreiben'],
    buch:['Heiligabend','Lesezeichen','An den Rand schreiben'],
    karte:['Karte','Postkarte','Auf die Rückseite schreiben'],
    radio:['Radio','Plattenhülle','Auf die Hülle schreiben'],
    kino:['Kino','Kinokarte','Auf die Kinokarte schreiben'],
    autor:['Rudiš','Randnotiz','An den Rand schreiben'],
    weg:['Žižkov','Fahrschein','Auf den Fahrschein schreiben'],
    winter:['Winter','Postkarte','Auf die Rückseite schreiben']
  };
  const pencil = '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" aria-hidden="true"><path d="M4 16 16 4q1-1 2 0l2 2q1 1 0 2L8 20l-5 1Z M14 6l4 4M4 16l4 4"/></svg>';
  function load(key) {
    if (unsaved.has(key)) return;
    try {
      const data = localStorage.getItem(prefix+key);
      if (!data) {records.delete(key); return}
      const r = JSON.parse(data);
      if (r.key === key && Object.hasOwn(kinds,r.kind) && typeof r.title==='string' && typeof r.text==='string') records.set(key,r);
    } catch {blocked = true}
  }
  try {
    for (const key of Object.keys(localStorage)) if (key.startsWith(prefix)) load(key.slice(prefix.length));
  } catch {blocked = true}
  const revisit = {
    bier:'Den Bierdeckel umdrehen', buch:'Am Rand weiterlesen', karte:'Die Postkarte umdrehen',
    radio:'Die Hülle umdrehen',kino:'Die Kinokarte umdrehen',autor:'Am Rand weiterlesen',
    weg:'Den Fahrschein umdrehen',winter:'Die Postkarte umdrehen'
  };
  function combined(){
    const all=new Map(records);
    for(const {key,title,kind,time} of fotoEcke.all()){
      const existing=all.get(key);
      all.set(key,{key,title,kind,text:existing?.text||'',time:Math.max(time,existing?.time||0)});
    }
    return all;
  }
  function label(button) {
    const {key,kind,title} = button.dataset;
    const written=records.has(key)||fotoEcke.photos(key).length>0;
    const wording = written ? revisit[kind] : kinds[kind][2];
    if(button.textContent===wording && button.getAttribute('aria-label')===wording+' · '+title+' · Reisefotos')return;
    button.innerHTML = pencil;
    button.append(document.createTextNode(wording));
    button.setAttribute('aria-label',wording+' · '+title+' · Reisefotos');
    button.classList.toggle('beschrieben',written);
  }
  function refresh() {
    document.querySelectorAll('.stift').forEach(label);
    const count=combined().size;
    by('meineNotizen').textContent = 'Was von Prag bleibt'+(count?' ('+count+')':'');
  }
  function attach(after,kind,id,title) {
    let button = after.nextElementSibling;
    if (!button?.classList.contains('stift')) {
      button = document.createElement('button');
      button.type='button'; button.className='stift';
      button.setAttribute('aria-haspopup','dialog');
      after.after(button);
    }
    const key = kind+'-'+id;
    Object.assign(button.dataset,{kind,key,title});
    label(button);
    button.title='Gedanken und eigene Reisefotos';
    button.onclick = () => edit({key,kind,title});
  }
  function edit(meta) {
    current = {...meta};
    load(meta.key);
    fotoEcke.open(meta);
    paper.dataset.kind=meta.kind;
    by('papierart').textContent=kinds[meta.kind][1]+'  ·  '+kinds[meta.kind][0];
    by('notizTitel').textContent=meta.title;
    
    field.value=records.get(meta.key)?.text || '';
    field.placeholder=meta.kind==='bier'?'Der Stift liegt noch auf dem Tisch …':'Was mir geblieben ist …';
    status.textContent=blocked||unsaved.has(meta.key)?'Speichern nicht möglich. Bitte als Text sichern.':'Auf diesem Gerät gespeichert.';
    by('alleZettel').hidden=collection.open;
    paper.showModal();
    paper.scrollTop=0;
    if(!matchMedia('(pointer: coarse)').matches)field.focus({preventScroll:true});
  }
  function save() {
    if(!by('fotoWahl').disabled)by('fotoInfo').textContent='';
    const {key,kind,title}=current, text=field.value;
    const record={key,kind,title,text,time:Date.now()};
    if (text.trim()) records.set(key,record); else records.delete(key);
    try {
      if (text.trim()) localStorage.setItem(prefix+key,JSON.stringify(record));
      else localStorage.removeItem(prefix+key);
      unsaved.delete(key);albumSync.changed(text.trim()?null:'n/'+key);
      status.textContent=text.trim()?'In diesem Browser gespeichert.':fotoEcke.photos(key).length?'Die Fotos bleiben im Album.':'Das Blatt ist leer.';
    } catch {
      unsaved.add(key);
      status.textContent='Speichern nicht möglich. Bitte als Text sichern.';
    }
    refresh();
  }
  field.addEventListener('input',save);
  by('fertig').onclick=()=>paper.close();
  paper.addEventListener('close',()=>{if(collection.open) render()});
  const entries=()=>[...combined().values()].sort((a,b)=>b.time-a.time);
  const scope=by('umfang'),summary=by('kapitel'),pdfButton=by('buchPDF');
  let chapters=[],warnings=[],generation=0,exporting=false;
  const collect=()=>jahresalbum.collect(kinds,records,unsaved,()=>fotoEcke.all());
  const selected=()=>chapters.filter(c=>scope.value==='*'||scope.value===c.season.id);
  function describe(){
    const parts=selected().map(({season,rows})=>{
      const count=rows.reduce((n,r)=>n+r.personal.length,0);
      return season.title+' · '+rows.length+(rows.length===1?' Erinnerung':' Erinnerungen')+
        (count?' · '+count+(count===1?' Foto':' Fotos'):'');
    });
    if(warnings.length)parts.push('Nicht alles konnte geladen werden. Bitte prüfe den Browserspeicher für '+warnings.join(', ')+'.');
    summary.replaceChildren(...parts.map(text=>{const line=document.createElement('div');line.textContent=text;return line}));
    pdfButton.disabled=exporting||!selected().length;
    by('mitnehmen').disabled=!selected().some(c=>c.rows.some(r=>r.text));
  }
  scope.onchange=()=>{by('buchStatus').textContent='';describe()};
  async function syncAlbum(){
    const ticket=++generation;
    pdfButton.disabled=true;by('mitnehmen').disabled=true;
    summary.textContent='Die Erinnerungen werden zusammengetragen …';
    const data=await collect();
    if(ticket!==generation)return;
    chapters=data.chapters;warnings=data.errors;
    const previous=scope.value;
    scope.replaceChildren(new Option('Alle Jahreszeiten','*'));
    for(const c of chapters)scope.add(new Option(c.season.title,c.season.id));
    scope.value=chapters.some(c=>c.season.id===previous)?previous:'*';
    by('buchExport').hidden=!chapters.length&&!warnings.length;
    if(!combined().size&&chapters.length)list.textContent='In dieser Jahreszeit ist noch Platz für deinen ersten Eintrag.';
    describe();
  }
  function render(){
    list.replaceChildren();
    syncAlbum();
    by('buchStatus').textContent='';
    by('lokal').textContent=blocked||unsaved.size?'Speichern nicht zuverlässig möglich. Sichere deine Notizen als Text.':'Dieses Browserprofil speichert deine Texte und Fotos. Wer es mitbenutzt, kann sie sehen. Sichere dein Album als PDF, bevor du die Browserdaten löschst.';
    if(!combined().size)list.textContent='Hier ist noch Platz. Beim Stift in jeder Episode kannst du schreiben oder ein Reisefoto einkleben.';
    for(const r of entries()){
      const b=document.createElement('button'), heading=document.createElement('strong'), line=document.createElement('span');
      heading.textContent=kinds[r.kind][0]+' · '+r.title;
      line.textContent=r.text;
      const photos=fotoEcke.photos(r.key);
      if(photos.length)heading.textContent+=' · '+photos.length+(photos.length===1?' Foto':' Fotos');
      b.append(heading,line);
      for(const p of photos.slice(0,4)){
        const img=new Image();img.src=p.url;img.alt=p.caption;img.loading='lazy';b.append(img);
      }
      b.onclick=()=>edit(r);
      list.append(b);
    }
  }
  function showList(){albumSync.wake();scope.value="*";render();collection.showModal();collection.scrollTop=0}
  by('meineNotizen').onclick=showList;
  by('alleZettel').onclick=()=>{paper.close();if(!collection.open)showList()};
  by('zuklappen').onclick=()=>collection.close();
  by('buchPDF').onclick=async()=>{
    if(exporting)return;
    const btn=by('buchPDF'),message=by('buchStatus');
    exporting=true;btn.disabled=true;scope.disabled=true;
    const choice=scope.value;
    message.textContent='Die Seiten werden gesetzt …';
    try{
      const data=await collect();
      const rows=data.chapters.filter(c=>choice==='*'||choice===c.season.id).flatMap(c=>c.rows);
      if(!rows.length){message.textContent='Für diese Auswahl gibt es noch keine Einträge.';return}
      const incomplete=data.errors.filter(name=>choice==='*'||rows[0].seasonTitle===name);
      let missing=0;
      const pdf=await reisebuch.create(rows,by('buchName').value.trim(),(step,total,failed=0)=>{
        missing=failed;
        message.textContent='Bilder einkleben … '+step+' / '+total;
      });
      const link=document.createElement('a');
      link.href=URL.createObjectURL(pdf);
      link.download='Was-von-Prag-bleibt.pdf';
      link.textContent='PDF noch einmal öffnen';
      link.target='_blank';link.rel='noopener';
      message.replaceChildren(link);
      if(incomplete.length)message.append(' · Speicher nur teilweise lesbar ('+incomplete.join(', ')+'). Bitte prüfe das Album.');
      if(missing) message.append(' · '+(missing===1?'Ein Bild fehlt.':missing+' Bilder fehlen.')+' Alle Texte sind enthalten. Bitte versuche es später noch einmal.');
      link.click();
      link.removeAttribute('download');
      const url=link.href;
      setTimeout(()=>{URL.revokeObjectURL(url);link.remove()},120000);
    }catch{
      message.textContent='Das PDF konnte nicht erstellt werden. Bitte prüfe die Verbindung und versuche es erneut. Du kannst den Text auch unten sichern.';
     }finally{exporting=false;scope.disabled=false;describe()}
  };
  collection.addEventListener('close',()=>{generation++;chapters=[];by('buchName').value=''});
  by('mitnehmen').onclick=()=>{
    const text=selected().map(c=>c.season.title+'\n\n'+c.rows.filter(r=>r.text).map(r=>r.place+' · '+r.title+'\n'+r.text).join('\n\n')).join('\n\n');
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob(['\uFEFFWas von Prag bleibt\n\n',text],{type:'text/plain;charset=utf-8'}));
    a.download='Was-von-Prag-bleibt.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  };
  window.addEventListener('storage',e=>{
    if(!e.key){for(const key of records.keys())load(key)}
    else if(e.key.startsWith(prefix))load(e.key.slice(prefix.length));
    else return;
    refresh();if(collection.open)render();
  });
  attach(by('welcome').querySelector('p'),'bier','platz','Der freie Stuhl');
  attach(by('watchFilm').closest('.story').querySelector('small'),'kino','aschen','Drei Haselnüsse für Aschenbrödel');
  attach(by('watchTrainsKino').nextElementSibling,'kino','zuege','Liebe nach Fahrplan');
  attach(by('watchPelisky').nextElementSibling,'kino','pelisky','Pelíšky · Kuschelnester');
  for(const h of document.querySelectorAll('#film .spread h3,#autor h2,#autor h3')){
    const name=h.textContent.trim(), cinema=h.closest('#film');
    if(cinema && (name==='Liebe nach Fahrplan'||h.closest('#pelisky')))continue;
    let node=h;
    while(node.nextElementSibling && !node.nextElementSibling.matches('h3,.ext,.cta'))node=node.nextElementSibling;
    if(node===h)continue;
    if(name==='Liebe nach Fahrplan')attach(by('watchTrains'),'autor','zuege',name);
    else attach(node,cinema?'kino':'autor',name,name);
  }
  refresh();
  fotoEcke.init(()=>{refresh();if(collection.open&&!paper.open)render()});
  reiseGepaeck.init(collect,load,()=>{refresh();render()},rows=>!unsaved.size&&rows.every(r=>r.season!==pragSaison.id||Object.hasOwn(kinds,r.kind)));
  albumSync.init(collect,load,()=>{refresh();if(collection.open)render()},()=>!unsaved.size,kind=>Object.hasOwn(kinds,kind));
  return {attach};
})();
