'use strict';
// Each season has its own entry page, photo database and note namespace.
// Add a path once the corresponding edition is ready to visit.
const pragSaison = (() => {
  const editions = [
    {id:'advent', title:'Prag im Advent', path:'./#kneipe', mark:'✳'},
    {id:'fruehling', title:'Prager Frühling', mark:'✿'}
  ];
  const selected=editions.find(s=>s.id===document.documentElement.dataset.season);
  const menu=document.getElementById('saisons'), choices=document.getElementById('jahreslauf');
  for(const edition of editions){
    const active=edition===selected;
    const item=document.createElement(edition.path?'a':'div');
    if(edition.path)item.href=active?'#kneipe':edition.path;
    if(active)item.setAttribute('aria-current','page');
    const icon=document.createElement('span'),label=document.createElement('strong'),hint=document.createElement('small');
    icon.textContent=edition.mark;icon.setAttribute('aria-hidden','true');
    label.textContent=edition.title;
    hint.textContent=active?'Geöffnet':edition.path?'Entdecken →':'In Vorbereitung';
    item.append(icon,label,hint);
    item.onclick=()=>menu.close();
    choices.append(item);
  }
  document.getElementById('saisonwahl').onclick=()=>menu.showModal();
  document.getElementById('saisonZu').onclick=()=>menu.close();
  // The original Advent keys stay valid. Edition IDs must remain stable.
  const prefix=id=>id==='advent'?'zizkov.notiz.v1.':'prag.'+id+'.notiz.v1.';
  return {...selected,editions,prefix};
})();
