'use strict';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const album=[
 ['bruecke','Karlsbrücke · Karlův most',$('#prompt').textContent,$('#view').alt],
 ['theater','Nationaltheater · Národní divadlo','Im letzten Licht wird ein Dach zur Bühne. Welchen Ton würdet ihr beim Wechsel vom verschneiten Vordergrund zum goldenen Haus einblenden?','Das Nationaltheater im goldenen Licht über der verschneiten Kleinseite'],
 ['moldau','Moldau · Vltava','Die Flocken vor der Kamera sind unscharf. Was verschwindet zuerst, wenn es stärker schneit? Beschreibt die nächste Minute ohne ein einziges Farbwort.','Schneeflocken über der Moldau vor der Prager Burg'],
 ['markt','Altstädter Ring · Staroměstské náměstí','Links die Uhr, hinten die Teynkirche. Findet eine Stelle im Gedränge, von der aus man den Chor hören, aber nicht sehen könnte.','Weihnachtsmarkt zwischen Rathausuhr und Teynkirche']
];
let index=0;
function slide(dir){
 index=(index+dir+album.length)%album.length;
 const [img,title,prompt,alt]=album[index];
 $('#view').src='media/'+img+'.jpg'; $('#view').alt=alt;
 $('#caption').textContent=title;$('#prompt').textContent=prompt;$('#count').textContent='0'+(index+1)+' / 04';
}
$('#prev').onclick=()=>slide(-1);$('#next').onclick=()=>slide(1);
const stops=[['neboj','Karlín · Eingang unter dem Vítkov'],['tunnel','Žižkovský tunel · Richtung Žižkov'],['rad','Auf dem Weg zum Tachovské náměstí']];
all('.steps button').forEach((b,i)=>b.onclick=()=>{
 all('.steps button').forEach((el,n)=>{el.setAttribute('aria-pressed',String(n===i));$('#stop'+n).hidden=i!==n});
 $('#routePhoto').src='media/'+stops[i][0]+'.jpg';
 $('#routePhoto').alt=$('#routeCaption').textContent=stops[i][1]; $('#stop0 audio').pause()
});
all('.task button').forEach(b=>b.onclick=()=>{
 b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
 b.parentNode.querySelector('p').textContent=b.dataset.feedback;
});
const fields=all('textarea');
fields.forEach(t=>{
 const key='praha27-'+t.id;
 try{t.value=localStorage.getItem(key)||''}catch{}
 t.oninput=()=>{try{localStorage.setItem(key,t.value)}catch{$('#privacy').textContent='Dein Browser blockiert lokales Speichern. Lade deine Notizen vor dem Schliessen herunter.'}};
});
function journal(){
 $('#entries').replaceChildren();
 fields.forEach(t=>{
  const a=document.createElement('a'),p=document.createElement('p');
  a.href='#'+t.closest('section').id;a.textContent=t.parentNode.firstChild.textContent+' ↗';
  p.textContent=t.value||'Noch offen';$('#entries').append(a,p)
 });
}
$('#export').onclick=()=>{
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([fields.map(t=>t.parentNode.firstChild.textContent+'\n'+t.value).join('\n\n')],{type:'text/plain;charset=utf-8'}));
 a.download='Praha-2027.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
};
all('audio').forEach(a=>a.onplay=()=>all('audio').forEach(b=>{if(b!==a)b.pause()}));
function route(){
 const current=all('main section').find(el=>'#'+el.id===location.hash)||$('#stadt');
 all('audio').forEach(a=>a.pause());all('section').forEach(s=>s.hidden=s!==current);
 all('header a').forEach(a=>a.hash==='#'+current.id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 journal();window.scrollTo(0,0);
 const active=$('nav [aria-current]');if(active)$('nav').scrollLeft=active.offsetLeft-$('nav').offsetLeft-20;
}
window.addEventListener('hashchange',route);route();
