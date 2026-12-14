'use strict';
const pragerNotizen = (() => {
  const by = id => document.getElementById(id);
  const paper = by('zettel'), field = by('gedanke'), status = by('tinte');
  const collection = by('sammlung'), list = by('blaetter');
  const prefix = 'zizkov.notiz.v1.';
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
  function label(button) {
    const {key,kind,title} = button.dataset;
    const wording = records.has(key) ? revisit[kind] : kinds[kind][2];
    if(button.textContent===wording && button.getAttribute('aria-label')===wording+' · '+title)return;
    button.innerHTML = pencil;
    button.append(document.createTextNode(wording));
    button.setAttribute('aria-label',wording+' · '+title);
    button.classList.toggle('beschrieben',records.has(key));
  }
  function refresh() {
    document.querySelectorAll('.stift').forEach(label);
    by('meineNotizen').textContent = 'Was von Prag bleibt'+(records.size?' ('+records.size+')':'');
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
    button.onclick = () => edit({key,kind,title});
  }
  function edit(meta) {
    current = {...meta};
    load(meta.key);
    paper.dataset.kind=meta.kind;
    by('papierart').textContent=kinds[meta.kind][1]+'  ·  '+kinds[meta.kind][0];
    by('notizTitel').textContent=meta.title;
    field.value=records.get(meta.key)?.text || '';
    field.placeholder=meta.kind==='bier'?'Der Stift liegt noch auf dem Tisch …':'Was mir geblieben ist …';
    status.textContent=blocked||unsaved.has(meta.key)?'Speichern nicht möglich. Bitte als Text sichern.':'Speichert automatisch in diesem Browserprofil.';
    by('alleZettel').hidden=collection.open;
    paper.showModal();
    paper.scrollTop=0;
    field.focus({preventScroll:true});
  }
  function save() {
    const {key,kind,title}=current, text=field.value;
    const record={key,kind,title,text,time:Date.now()};
    if (text.trim()) records.set(key,record); else records.delete(key);
    try {
      if (text.trim()) localStorage.setItem(prefix+key,JSON.stringify(record));
      else localStorage.removeItem(prefix+key);
      unsaved.delete(key);
      status.textContent=text.trim()?'In diesem Browser gespeichert.':'Das Blatt ist leer.';
    } catch {
      unsaved.add(key);
      status.textContent='Speichern nicht möglich. Bitte als Text sichern.';
    }
    refresh();
  }
  field.addEventListener('input',save);
  by('fertig').onclick=()=>paper.close();
  paper.addEventListener('close',()=>{if(collection.open) render()});
  const entries=()=>[...records.values()].sort((a,b)=>b.time-a.time);
  function render(){
    list.replaceChildren();
    by('mitnehmen').disabled=!records.size;
    by('buchExport').hidden=!records.size;
    by('buchStatus').textContent='';
    by('lokal').textContent=blocked||unsaved.size?'Speichern nicht zuverlässig möglich. Sichere deine Notizen als Text.':'Was du hier schreibst, bleibt in diesem Browserprofil. Wer es mitbenutzt, kann mitlesen. Leere einen Eintrag, um ihn zu entfernen.';
    if(!records.size)list.textContent='Hier ist noch Platz. Über den kleinen Stift bei jeder Episode kannst du etwas festhalten.';
    for(const r of entries()){
      const b=document.createElement('button'), heading=document.createElement('strong'), line=document.createElement('span');
      heading.textContent=kinds[r.kind][0]+' · '+r.title;
      line.textContent=r.text;
      b.append(heading,line);
      b.onclick=()=>edit(r);
      list.append(b);
    }
  }
  function showList(){render();collection.showModal();collection.scrollTop=0}
  by('meineNotizen').onclick=showList;
  by('alleZettel').onclick=()=>{paper.close();if(!collection.open)showList()};
  by('zuklappen').onclick=()=>collection.close();
  by('buchPDF').onclick=async()=>{
    if(!records.size)return;
    const btn=by('buchPDF'),message=by('buchStatus');
    btn.disabled=true;
    message.textContent='Die Seiten werden gesetzt …';
    try{
      const rows=entries().reverse().map(r=>({...r,place:kinds[r.kind][0]}));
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
      if(missing) message.append(' · '+(missing===1?'Ein Bild fehlt.':missing+' Bilder fehlen.')+' Alle Texte sind enthalten. Bitte versuche es später noch einmal.');
      link.click();
      link.removeAttribute('download');
      const url=link.href;
      setTimeout(()=>{URL.revokeObjectURL(url);link.remove()},120000);
    }catch{
      message.textContent='Das PDF konnte nicht erstellt werden. Bitte prüfe die Verbindung und versuche es erneut. Du kannst den Text auch unten sichern.';
    }finally{btn.disabled=false}
  };
  collection.addEventListener('close',()=>{by('buchName').value=''});
  by('mitnehmen').onclick=()=>{
    const text=entries().reverse().map(r=>kinds[r.kind][0]+' · '+r.title+'\n'+r.text).join('\n\n');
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
  for(const h of document.querySelectorAll('#film .spread h3,#autor h2,#autor h3')){
    const name=h.textContent.trim(), cinema=h.closest('#film');
    if(cinema && name==='Liebe nach Fahrplan')continue;
    let node=h;
    while(node.nextElementSibling && !node.nextElementSibling.matches('h3,.ext,.cta'))node=node.nextElementSibling;
    if(node===h)continue;
    if(name==='Liebe nach Fahrplan')attach(by('watchTrains'),'autor','zuege',name);
    else attach(node,cinema?'kino':'autor',name,name);
  }
  refresh();
  return {attach};
})();
