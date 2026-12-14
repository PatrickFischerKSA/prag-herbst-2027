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
 const outside=active==='heiligabend'&&![9,10,11,14,30,31,32,33,65,67,68,69].includes(night[momentIndex].start)||['stadt','reise'].includes(active)&&!(active==='reise'&&place===3);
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
  const link=document.createElement('a');link.href='#heiligabend-65';link.className='dec';link.textContent='Dasselbe Aquarium, sieben Jahre später →';p.append(link)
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
const night=JSON.parse($('#winterbook').textContent);
const volume=$('#volume'),picker=$('#leavesMenu');
let momentIndex=0;
night.forEach(({pics, start},i)=>{
 const place=({5:'Hauptbahnhof · Anfang',17:'Eisenbahnbrücke',62:'Unter der Kuppel',65:'Im Ausgeschossenen Auge',70:'Am Bahnsteig'})[start];
 picker.add(new Option((i+1)+' · '+(place||pics[0][1]),i))
});
function december(n){
 momentIndex=n;const backLink=$('#returnMap');backLink.hidden=true;$('#prose').prepend(backLink);
 const {pics,lines,start}=night[n];
 picker.value=n;
 $('#passageLink').href='Weihnachten-in-Prag.pdf#page='+lines[0][0];
 $('#passageLink').hidden=n===0;
 $('#earlier').disabled=!n;
 $('#later').textContent=n===night.length-1?'In die Kneipe →':'Weiter →';
 $('#folio').textContent=(n+1)+' / '+night.length;
 $('#murmur').replaceChildren(...lines.map(([,line])=>{
  const p=document.createElement('p');p.textContent=line;return p
 }));
 $('#prints').replaceChildren(...pics.map(([file,alt])=>{
  const button=document.createElement('button'),img=new Image();
  img.src=file;img.alt=alt;button.append(img);
  button.setAttribute('aria-label',alt+' · vergrössern');
  button.onclick=()=>{$('#enlarged').replaceChildren(img.cloneNode());volume.showModal()};
  return button
 }));
 $('#prints').classList.toggle('pair',pics.length>1);
 for(const a of all('#stops a'))a.toggleAttribute('data-here',a.hash===(n?'#heiligabend-'+start:'#heiligabend'));
 ambient()
}
function turn(n){
 if(n>=night.length){location.hash='kneipe';return}
 if(n<0)return;
 history.replaceState(null,'',n?'#heiligabend-'+night[n].start:'#heiligabend');
 december(n);window.scrollTo(0,0);
}
picker.onchange=()=>turn(Number(picker.value));
$('#earlier').onclick=()=>turn(momentIndex-1);
$('#later').onclick=()=>turn(momentIndex+1);
$('#volume').onclick=()=>volume.close();
function route(){
 if(volume?.open)volume.close();
 const id=location.hash.slice(1),atTable=['text','fische'].includes(id);
 const target=id.match(/^heiligabend-(\d+)-p(\d+)-ort(\d+)$/);
 const selected=night.findIndex(item=>(target?'heiligabend-'+target[1]:id)==='heiligabend-'+item.start);
 active=/^karte(-\d+)?$/.test(id)?'karte':selected>=0?'heiligabend':['heiligabend','stadt','reise','lied','autor','film'].includes(id)?id:/^radio-[0-5]$/.test(id)?'lied':'kneipe';
 for(const el of all('section'))el.hidden=el.id!==active;
 for(const a of all('nav a'))a.hash==='#'+active?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');
 reader.hidden=!atTable;$('#welcome').hidden=atTable;
 if(active!=='lied')player.pause();
 if(atTable)read(id==='fische'?5:pos);
 if(active==='heiligabend')december(Math.max(0,selected));
 if(active==='karte')atlas.open(id);
 if(active==='reise')draw(true,place);
 if(active==='stadt')draw(false,view);
 if(active==='lied'){sound=false;if(id.startsWith('radio-'))tune(Number(id.slice(-1)),true);else if(channel===-1)tune(0)}
 if($('#screen').open)$('#screen').close();
 ambient();window.scrollTo(0,0);
 if(target&&selected>=0){
  const point=placesInPrague.find(r=>r[0]===Number(target[3]));
  const line=$('#murmur').children[Number(target[2])-1];
  if(point&&line){
   const a=$('#returnMap');a.hidden=false;a.href='#karte-'+point[0];a.textContent='← '+point[1]+' · Zur Karte';
   line.classList.add('fromMap');line.before(a);a.scrollIntoView({block:'start'});
  }
 }
 const nav=$('nav');nav.scrollLeft=$('nav [aria-current]').offsetLeft-nav.offsetLeft-16;
}
window.addEventListener('hashchange',route);
document.addEventListener('keydown',e=>{
 if($('dialog[open]')||['INPUT','SELECT'].includes(e.target.tagName))return;
 if(e.key==='Escape'&&!reader.hidden)location.hash='kneipe';
 const dir=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!dir)return;
 if(active==='karte')atlas.step(dir);
 else if(active==="heiligabend")turn(Math.min(night.length-1,Math.max(0,momentIndex+dir)));
 else if(!reader.hidden)read(Math.max(0,Math.min(6,pos+dir)));
 else if(active==='reise')draw(true,Math.min(3,Math.max(0,place+dir)));
 else if(active==='stadt')draw(false,view+dir)
});
route();
