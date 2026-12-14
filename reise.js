'use strict';
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s));
const asset=file=>document.getElementById('localfiles')?localfilesMap[file]:'media/'+file;
const localfilesMap=JSON.parse(document.getElementById('localfiles')?.textContent||'{}');
const data=JSON.parse($('#data').textContent);
const bed=$('#room'), player=$('#tuner'), reader=$('#reader');
let pos=0,room='',sound=false,channel=-1,place=0,view=0,active='';
const names=[
 ['Nesem vám noviny','Wir bringen euch Neuigkeiten','2:14','«Nesem vám noviny, poslouchejte…» Auf dem Altstädter Ring geht die erste Zeile noch im Stimmengewirr unter. Beim zweiten «poslouchejte» – hört zu – dreht sich schon die halbe Reihe um.','Noten & Strophen'],
 ['Narodil se Kristus Pán','Christus, der Herr, ist geboren','2:29','«Veselme se, radujme se.» Freuen wir uns. Die Kinder im Chor müssen für das lange á in Pán noch einmal Luft holen.','Noten & Strophen'],
 ['Aschenbrödel ist 50','Karel Gott und der Schnee','18:47','Im Herbst 1973 lief der Film im Kino, an Weihnachten 1974 im tschechoslowakischen Fernsehen. Bis er jedes Jahr an Heiligabend lief, vergingen noch zwei Jahrzehnte.','Radio Prag · Text und Videos'],
 ['Grandhotel','Jaroslav Rudiš in Liberec','9:26','Ein Hotel über den Wolken, ein Mann, der das Wetter beobachtet, und der Wunsch, einmal aus Liberec fortzukommen. Jaroslav Rudiš erzählt, wie sein Roman ins Kino kam.','Radio Prag · Interview'],
 ['Die Kafka Band','Jaroslav Rudiš und Jaromír 99','29:55','K. kommt im Winter in einem Dorf an. Auf der Bühne stehen ein Schriftsteller und ein Comiczeichner. Aus Kafkas «Schloss» haben sie zehn Lieder gemacht.','Radio Prag · Musik und Gespräch'],
 ['Neboj','Unter dem Vítkov','4:57','Die schwere Tür mitten im Fussgängertunnel hat kein Schild. In Prag geht das Gerücht, dahinter beginne eine andere Galaxie. Martin Karlík war schon dort.','Radio Prag · Bilder und Text']
];
const walks=[
 ['neboj','Karlín · Thámova','Neboj.','Fünf Buchstaben über dem schwarzen Loch am Ende der Strasse. «Hab keine Angst.» Ein Radfahrer verschwindet darin. Seine Klingel hört man noch eine ganze Weile.','In den Tunnel'],
 ['tunnel','Unter dem Vítkov','Ein Schritt, zwei Echos','Der Weg steigt an. An der Wand laufen die Kacheln um die Kurve. Für einen Augenblick ist von beiden Stadtteilen nichts zu sehen.','Um die Kurve'],
 ['rad','Prag 3 · Tachovské náměstí','Oben ist Žižkov','Am Ausgang riecht es nach nassem Laub. Ein Tram biegt irgendwo quietschend ab. Von hier geht es die Husitská hinunter, dann rechts in die U Božích bojovníků. Hausnummer drei.','Zur Hausnummer 3'],
 ['kneipe','U Vystřelenýho oka','Die Tür klemmt','Ein kräftiger Schubs. Warme Luft, beschlagene Brillengläser. Jemand hebt hinten unter der Lampe die Hand. Max.','Zu Max']
];
const photos=[
 ['bruecke','Karlův most','Karlsbrücke','Zwei Tauben auf dem Pflaster. Vom anderen Ufer her kommt einer mit einem Besen. Noch haben die beiden die ganze Brücke für sich.'],
 ['theater','Národní divadlo','Am Nationaltheater','Auf der anderen Seite der Moldau ist es noch ein paar Minuten lang Nachmittag. Hier unten hat schon jemand in der Küche Licht gemacht.'],
 ['moldau','Vltava','Schnee auf der Moldau','Auf der Mauer liegt er handbreit. Im Fluss hält er sich keine Sekunde.'],
 ['markt','Staroměstské náměstí','Altstädter Ring','Es schlägt fünf. Ein Kind wird auf die Schultern gehoben. Für einen Augenblick sieht es über sämtliche Mützen hinweg bis zu den Türmen der Teynkirche.'],
 ['baum','Staré Město','Unter dem Baum','Jemand stimmt «Nesem vám noviny» an. Ein paar Meter weiter, hinter den Buden, singt eine zweite Stimme mit.']
];
function ambient(){
 const outside=active==='heiligabend'&&momentIndex>0||['stadt','reise'].includes(active)&&!(active==='reise'&&place===3);
 const next=outside?'praha':'hospoda';
 if(next!==room){bed.src=asset(next+'.mp3');room=next}
 bed.volume=pos===5&&!reader.hidden&&active==='kneipe'?.11:.38;
 if(sound&&player.paused&&!$('#screen').open&&active!=='lied'){
  bed.play().catch(e=>{if(e.name!=='AbortError'){sound=false;showSound()}})
 }else bed.pause();
 showSound()
}
function showSound(){
 $('#sound').setAttribute('aria-pressed',String(sound||!player.paused));
 $('#sound span').textContent=!player.paused||sound?'Ton aus':'Ton an';
}
$('#sound').onclick=()=>{
 if(!player.paused){sound=false;player.pause()}else if(active==='lied'){sound=false;playTrack()}else sound=!sound;
 ambient()
};
function read(n){
 if($('#originalPage'))$('#originalPage').hidden=n<3;
 pos=n;const p=$('#page');p.replaceChildren();
 $('#byline').textContent=data.private?'Jaroslav Rudiš':'Warten am Bahnübergang';
 const heading=document.createElement('h2');heading.textContent=data.titles[n];p.append(heading);
 for(const t of data.paragraphs[n].split('\n\n')){
  const par=document.createElement('p');par.textContent=t;p.append(par)
 }
 if(n===5||n===6){
  const link=document.createElement('a');link.href='#heiligabend';link.className='dec';link.textContent='Dasselbe Aquarium, sieben Jahre später →';p.append(link)
 }
 $('#dots').replaceChildren();
 data.titles.forEach((title,i)=>{
  const b=document.createElement('button');b.setAttribute('aria-label',title);b.title=title;b.setAttribute('aria-pressed',String(i===n));b.onclick=()=>read(i);$('#dots').append(b)
 });
 $('#back').disabled=!n;
 $('#forward').textContent=n===6?'Aufstehen →':'Weiter →';
 $('#sit').firstChild.textContent='Weiterlesen ';
 p.scrollTop=0;
 if(window.matchMedia?.('(max-width:900px)').matches&&window.scrollY>reader.offsetTop)reader.scrollIntoView();
 ambient()
}
$('.glass').onclick=()=>{if(!reader.hidden)read(0);else pos=0};
$('#back').onclick=()=>read(pos-1);
$('#forward').onclick=()=>{if(pos<6)read(pos+1);else{location.hash='kneipe';pos=0;$('#sit').firstChild.textContent='Platz nehmen '}};
$('#close').onclick=()=>location.hash='kneipe';
function draw(w,i){
 const items=w?walks:photos;i=(i+items.length)%items.length;
 if(w)place=i;else view=i;
 const [pic,locationName,head,copy,action]=items[i];
 const img=$(w?'#streetphoto':'#snowphoto');img.src=asset(pic+(pic==='kneipe'?'.png':'.jpg'));img.alt=locationName;
 $(w?'#place':'#winterplace').textContent=locationName;$(w?'#corner':'#viewname').textContent=head;$(w?'#streettext':'#wintertext').textContent=copy;
 if(w){$('#ahead').textContent=action+' →';$('#goback').disabled=i===0}
 const el=$(w?'#walks':'#photos');el.replaceChildren();
 items.forEach(([file,loc],n)=>{
 const b=document.createElement('button');b.style.backgroundImage='url("'+asset(file+(file==='kneipe'?'.png':'.jpg'))+'")';b.title=loc;b.setAttribute('aria-label',loc);b.setAttribute('aria-pressed',String(i===n));b.onclick=()=>draw(w,n);el.append(b)
 });
 if(!w&&i===4){const go=document.createElement('a');go.href='#radio-0';go.textContent=' ▶ Zum Lied';$('#wintertext').append(go)}
 if(w&&i===1){const go=document.createElement('a');go.href='#radio-5';go.textContent=' ▶ Der Tunnel im Radio';$('#streettext').append(go)}
 ambient()
}
$('#ahead').onclick=()=>place===3?location.hash='text':draw(true,place+1);
$('#goback').onclick=()=>draw(true,place-1);
$('#prev').onclick=()=>draw(false,view-1);$('#next').onclick=()=>draw(false,view+1);
names.forEach(([name,subtitle,time],i)=>{
 const b=document.createElement('button');
 b.innerHTML='<span class="tracknumber">0'+(i+1)+'</span><span>'+name+'<small>'+subtitle+'</small></span><small>'+time+'</small>';
 b.onclick=()=>{if(channel===i&&!player.paused)player.pause();else tune(i,true)};
 $('#choices').append(b);
});
function tune(i,start=false){
 channel=(i+names.length)%names.length;player.pause();
 const [name,,time,description,label]=names[channel];
 $('#song').textContent=name;$('#description').textContent=description;
 player.src=$('#direct').href=data.tracks[channel][0];$('#record').href=data.tracks[channel][1];$('#record').textContent=label+' ↗';
 $('#needle').style.left=(8+channel*16.7)+'%';$('#clock').textContent=time;$('#seek').value=0;
 all('#choices button').forEach((b,j)=>b.setAttribute('aria-pressed',String(channel===j)));
 $('#err').textContent='';if(start)playTrack()
}
function playTrack(){bed.pause();$('#err').textContent='';player.play().catch(e=>{if(e.name!=='AbortError')$('#err').textContent='Der Sender ist gerade nicht erreichbar. Unten geht es zur Originalaufnahme.'})}
$('#play').onclick=()=>player.paused?playTrack():player.pause();
$('#skip').onclick=()=>tune(channel+1,true);$('#skipback').onclick=()=>tune(channel-1,true);
player.onplay=()=>{bed.pause();$('#play').textContent='Ⅱ';$('#play').setAttribute('aria-label','Pause');showSound()};
player.onpause=()=>{$('#play').textContent='▶';$('#play').setAttribute('aria-label','Abspielen');ambient()};
player.onwaiting=()=>$('#err').textContent='Lädt …';player.onplaying=()=>$('#err').textContent='';
player.ontimeupdate=()=>{if(Number.isFinite(player.duration)){$('#seek').value=100*player.currentTime/player.duration;$('#clock').textContent=Math.floor(player.currentTime/60)+':'+String(Math.floor(player.currentTime%60)).padStart(2,'0')}};
$('#seek').oninput=e=>{if(Number.isFinite(player.duration))player.currentTime=player.duration*e.target.value/100};
all('.clip').forEach(b=>b.onclick=()=>{
 player.pause();bed.pause();const frame=document.createElement('iframe');
 frame.src='https://www.youtube-nocookie.com/embed/'+b.dataset.video+'?autoplay=1';frame.title=b.textContent;frame.allow='autoplay; fullscreen';frame.allowFullscreen=true;
 $('#yt').href='https://www.youtube.com/watch?v='+b.dataset.video;$('#clabel').textContent=b.textContent;$('#projector').replaceChildren(frame);$('#screen').showModal()
});
$('#endfilm').onclick=()=>$('#screen').close();
$('#screen').onclose=()=>{$('#projector').replaceChildren();ambient()};
$('#sources').onclick=()=>$('#credits').showModal();$('#exit').onclick=()=>$('#credits').close();
$('#archive').onclick=()=>{
 let out=[];try{for(const k of Object.keys(localStorage))if(k.startsWith('praha27-')&&localStorage[k])out.push(k.slice(8)+'\n'+localStorage[k])}catch{}
 if(!out.length){$('#archive').textContent='Keine früheren Notizen auf diesem Gerät';return}
 const a=document.createElement('a');a.download='Prag-Notizen.txt';a.href=URL.createObjectURL(new Blob([out.join('\n\n')],{type:'text/plain;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
};
const night=[
 ['kneipe.png',66,'Žižkov  ·  Unter der Theke',
 'Der Wirt fährt mit dem Lappen über den Tisch. Von den vier Gläsern bleiben vier helle Ringe. Ein Adventskranz, für einen Augenblick. Dann wischt er noch einmal drüber.',
 'Max hätte in den Fischen da unten sich und seinen Freund erkannt. Heute sitzt Kafka auf seinem Stuhl. Er beugt sich so weit vor, dass seine Brille fast ans Glas stösst.',
 '«Tote Dichter.»',
 'Dem Mann mit der Brille nach'],
 ['moldau.jpg',17,'Ein paar Stunden früher  ·  Eisenbahnbrücke',
 'Mitten auf der Brücke leuchtet ein Kopf im Nebel. Von Nahem sieht man, dass der Mann zu dünn angezogen ist. Er schwitzt.',
 'Kavka heisst er. Kafka sagen alle. Er sortiert bei der Post die Briefe. Früher, erzählt er, konnte ein Kollege die Liebesbriefe schon an der Marke erkennen.',
 'Von Smíchov her rollt ein Zug über die Brücke. Jetzt kann man sehen, wie rot die Ohren des Mannes sind.',
 'Den Gleisen entlang'],
 ['bruecke.jpg',63,'Praha hlavní nádraží  ·  Unter der Kuppel',
 'Von unten klingt es, als hätte jemand im leeren Bahnhof ein Radio stehen lassen. Auf der Rolltreppe hört man dann, wie die Sängerin zwischen zwei Zeilen Luft holt.',
 'Oben steht Mária neben Jozef am Keyboard. Ein Mann in Eisenbahneruniform schiebt einen Gepäckwagen durch die Leute. Wer eine Weile hier wohnt, erkennt das Christkind auch in Uniform.',
 'Jára sucht in der Menge nach seinem Vater.',
 'Noch einmal sechs sein'],
 ['theater.jpg',6,'Am Bahnsteig  ·  Ein paar Tage vor Weihnachten',
 '«Das erste Mal im Leben ging ich am Prager Hauptbahnhof verloren.»',
 'Der Vater hat beide Hände voll. In der einen das Bier, in der anderen die Kofola für den Buben. Er kann niemanden am Ärmel festhalten. Er muss warten, bis sich jemand nach ihm umdreht.',
 'Und während er den Bahnsteig auf und ab läuft, darf er keinen Tropfen verschütten. Der Bub hat ja Durst.',
 'Zurück an den Tisch']
];
let momentIndex=0;
function december(n){
 momentIndex=n;
 const [pic,page,where,...lines]=night[n];
 if($('#passageLink')){
  $('#passageLink').hidden=page===6;
  $('#passageLink').href='Weihnachten-in-Prag.pdf#page='+page;
 }
 $('#nightpic').src=asset(pic);
 $('#heiligabend').dataset.scene=n;
 $('#when').textContent=where;
 $('#later').textContent=lines.pop()+' →';
 $('#earlier').disabled=!n;
 $('#murmur').replaceChildren(...lines.map(t=>{
  const p=document.createElement('p');p.textContent=t;if(t.startsWith('«'))p.className='spoken';return p
 }));
 ambient();
}
$('#earlier').onclick=()=>december(momentIndex-1);
$('#later').onclick=()=>{if(momentIndex===night.length-1){momentIndex=0;location.hash='kneipe'}else december(momentIndex+1)};
const volume=$('#volume');
let leaf=1,leaves;
function flip(n){
 if(!leaves)leaves=JSON.parse($('#leaves').textContent);
 leaf=Math.max(1,Math.min(leaves.length,n));
 const img=document.createElement('img');img.src=leaves[leaf-1];img.alt='Weihnachten in Prag · Blatt '+leaf;
 $('#paper').replaceChildren(img);$('#paper').scrollTop=0;
 $('#folio').textContent=leaf+' / '+leaves.length;
 $('#leftleaf').disabled=leaf===1;$('#rightleaf').disabled=leaf===leaves.length
}
if(volume){
 $('#readStart').onclick=()=>{volume.showModal();flip(6)};
 $('#firstleaf').onclick=()=>flip(1);$('#leftleaf').onclick=()=>flip(leaf-1);$('#rightleaf').onclick=()=>flip(leaf+1);
$('#openbook').onclick=()=>{
 volume.showModal();
 flip(night[momentIndex][1]);
};
$('#shut').onclick=()=>volume.close();
volume.onclose=()=>$('#paper').replaceChildren();

}
function route(){
 if(volume?.open)volume.close();
 const id=location.hash.slice(1),atTable=['text','fische'].includes(id);
 active=['heiligabend','stadt','reise','lied','autor','film'].includes(id)?id:/^radio-[0-5]$/.test(id)?'lied':'kneipe';
 for(const el of all('section'))el.hidden=el.id!==active;
 for(const a of all('nav a'))a.hash==='#'+active?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');
 reader.hidden=!atTable;$('#welcome').hidden=atTable;
 if(active!=='lied')player.pause();
 if(atTable)read(id==='fische'?5:pos);
 if(active==='heiligabend')december(momentIndex);
 if(active==='reise')draw(true,place);
 if(active==='stadt')draw(false,view);
 if(active==='lied'){sound=false;if(id.startsWith('radio-'))tune(Number(id.slice(-1)),true);else if(channel===-1)tune(0)}
 if($('#screen').open)$('#screen').close();
 ambient();window.scrollTo(0,0);
 const nav=$('nav');nav.scrollLeft=$('nav [aria-current]').offsetLeft-nav.offsetLeft-16;
}
window.addEventListener('hashchange',route);
document.addEventListener('keydown',e=>{
 if(volume?.open&&leaves&&['ArrowLeft','ArrowRight'].includes(e.key))flip(leaf+(e.key==='ArrowRight'?1:-1));
 if($('dialog[open]')||e.target.tagName==='INPUT')return;
 if(e.key==='Escape'&&!reader.hidden)location.hash='kneipe';
 const dir=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!dir)return;
 if(active==="heiligabend")december(Math.min(night.length-1,Math.max(0,momentIndex+dir)));
 else if(!reader.hidden)read(Math.max(0,Math.min(6,pos+dir)));
 else if(active==='reise')draw(true,Math.min(3,Math.max(0,place+dir)));
 else if(active==='stadt')draw(false,view+dir)
});
if(document.getElementById('leaves')&&!location.hash)location.hash='heiligabend';
route();
