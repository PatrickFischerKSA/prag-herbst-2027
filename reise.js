'use strict';
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s));
const asset=file=>document.getElementById('localfiles')?localfilesMap[file]:'media/'+file;
const localfilesMap=JSON.parse(document.getElementById('localfiles')?.textContent||'{}');
const data=JSON.parse($('#data').textContent);
const bed=$('#room'), player=$('#tuner'), reader=$('#reader');
let pos=0,room='',sound=false,channel=-1,place=0,view=0,active='';
const names=[
 ['Nesem vám noviny','Wir bringen euch Neuigkeiten','2:14','«Nesem vám noviny, poslouchejte…» Auf dem Altstädter Ring geht die erste Zeile noch im Stimmengewirr unter. Beim zweiten «poslouchejte» – hört zu – dreht sich schon die halbe Reihe um. Die Neuigkeit muss noch einen Augenblick warten. Erst müssen auch die ganz hinten wissen, dass es eine gibt.','Noten & Strophen'],
 ['Narodil se Kristus Pán','Christus, der Herr, ist geboren','2:29','«Veselme se, radujme se.» Freuen wir uns. Die Kinder im Chor müssen für das lange á in Pán noch einmal Luft holen. Für einen Atemzug hängt das ganze Weihnachtsfest an diesem einen Vokal.','Noten & Strophen'],
 ['Aschenbrödel ist 50','Karel Gott und der Schnee','18:47','Im Herbst 1973 lief der Film im Kino, an Weihnachten 1974 im tschechoslowakischen Fernsehen. Bis er jedes Jahr an Heiligabend lief, vergingen noch zwei Jahrzehnte. Irgendwann hat jemand zum ersten Mal gesagt, ohne den Film sei es kein richtiges Weihnachten. Im Jahr davor ging es offenbar noch.','Radio Prag · Text und Videos'],
 ['Grandhotel','Jaroslav Rudiš in Liberec','9:26','Ein Hotel über den Wolken, ein Mann, der das Wetter beobachtet, und der Wunsch, einmal aus Liberec fortzukommen. Jaroslav Rudiš erzählt, wie sein Roman ins Kino kam. Vom Fenster aus kann er den Wolken bis weit hinter Liberec nachschauen. Für heute sind wenigstens die schon unterwegs.','Radio Prag · Interview'],
 ['Die Kafka Band','Jaroslav Rudiš und Jaromír 99','29:55','K. kommt im Winter in einem Dorf an. Auf der Bühne stehen ein Schriftsteller und ein Comiczeichner. Aus Kafkas «Schloss» haben sie zehn Lieder gemacht. K. ist noch immer nicht im Schloss. Der Schlagzeuger ist längst beim nächsten Stück.','Radio Prag · Musik und Gespräch'],
 ['Neboj','Unter dem Vítkov','4:57','Die schwere Tür mitten im Fussgängertunnel hat kein Schild. In Prag geht das Gerücht, dahinter beginne eine andere Galaxie. Martin Karlík war schon dort. Auf dem Rückweg durch den Tunnel wird man vor der Tür wohl einen Schritt langsamer gehen. Auch wenn man jetzt weiss, was dahinterliegt.','Radio Prag · Bilder und Text']
];
const walks=[
 ['neboj','Karlín · Thámova','Neboj.','Fünf Buchstaben über dem schwarzen Loch am Ende der Strasse. «Hab keine Angst.» Ein Radfahrer verschwindet darin. Seine Klingel hört man noch eine ganze Weile. Erst als die Klingel verstummt, liest man die fünf Buchstaben ein zweites Mal.','In den Tunnel'],
 ['tunnel','Unter dem Vítkov','Ein Schritt, zwei Echos','Der Weg steigt an. An der Wand laufen die Kacheln um die Kurve. Für einen Augenblick ist von beiden Stadtteilen nichts zu sehen. Für die paar Schritte bis zur Biegung hat man also Gesellschaft.','Um die Kurve'],
 ['rad','Prag 3 · Tachovské náměstí','Oben ist Žižkov','Am Ausgang riecht es nach nassem Laub. Ein Tram biegt irgendwo quietschend ab. Von hier geht es die Husitská hinunter, dann rechts in die U Božích bojovníků. Hausnummer drei. Nach dem langen Echo tut es gut, dass das Tram bloss einmal quietscht.','Zur Hausnummer 3'],
 ['kneipe','U Vystřelenýho oka','Die Tür klemmt','Ein kräftiger Schubs. Warme Luft, beschlagene Brillengläser. Jemand hebt hinten unter der Lampe die Hand. Max. Die Brille kann ruhig noch ein bisschen beschlagen bleiben. Die Hand würde man überall erkennen.','Zu Max']
];
const photos=[
 ['bruecke','Karlův most','Karlsbrücke','Zwei Tauben auf dem Pflaster. Vom anderen Ufer her kommt einer mit einem Besen. Noch haben die beiden die ganze Brücke für sich. Der Mann mit dem Besen wird als Erster zur Seite gehen. So viel steht schon fest.'],
 ['theater','Národní divadlo','Am Nationaltheater','Auf der anderen Seite der Moldau ist es noch ein paar Minuten lang Nachmittag. Hier unten hat schon jemand in der Küche Licht gemacht. Von der Brücke aus könnte man sich noch aussuchen, wie spät es ist.'],
 ['moldau','Vltava','Schnee auf der Moldau','Auf der Mauer liegt er handbreit. Im Fluss hält er sich keine Sekunde. Weiter unten am Ufer schneit es immer noch in denselben Fluss. Keine Flocke kommt dort an.'],
 ['markt','Staroměstské náměstí','Altstädter Ring','Es schlägt fünf. Ein Kind wird auf die Schultern gehoben. Für einen Augenblick sieht es über sämtliche Mützen hinweg bis zu den Türmen der Teynkirche. Später, unten zwischen den Mänteln, weiss das Kind als einziges, wo es langgeht.'],
 ['baum','Staré Město','Unter dem Baum','Jemand stimmt «Nesem vám noviny» an. Ein paar Meter weiter, hinter den Buden, singt eine zweite Stimme mit. Die beiden sehen einander wohl erst, wenn sie an derselben Stelle Luft holen und sich wundern, wie still es plötzlich ist.']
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
const tableEndings=[
 "Der Stuhl kratzt über die Dielen. Max hat die Frage eben noch für zwei gestellt. Jetzt sind sie zu dritt.",
 "Bis zum Wort «verliebt» war es der schönste Satz, den Max je von Julie gehört hatte.",
 "Vom anderen Tisch aus sieht man den leeren Stuhl jetzt besonders gut.",
 "In Schweden geht die Schranke wieder hoch. Max lässt den Film noch einmal von vorn laufen.",
 "Wer damals recht hatte, weiss am Tisch keiner mehr so genau. Wer am nächsten Abend zuerst wieder da war, schon.",
 "Unter der Theke fährt jetzt auch ein Zug. Zwischen zwei Schnarchern hält er kurz.",
 "So weit ist es mit Max gekommen. Jetzt hofft er schon auf ein schlechtes Bier in Köln."
];
function read(n){
 if($('#originalPage'))$('#originalPage').hidden=n<3;
 pos=n;const p=$('#page');p.replaceChildren();
 $('#byline').textContent=data.private?'Jaroslav Rudiš':'Warten am Bahnübergang';
 const heading=document.createElement('h2');heading.textContent=data.titles[n];p.append(heading);
 for(const t of data.paragraphs[n].split('\n\n')){
  const par=document.createElement('p');par.textContent=t;p.append(par)
 }
 if(typeof pragerRandnotizen!=='undefined'&&pragerRandnotizen.atTable){
   pragerRandnotizen.atTable(n,p);
   if(n===0){
     const hint=document.createElement('div');hint.className='lesespur';
     hint.textContent='Gepunktete Wörter erzählen mehr. Kurz darüberfahren oder antippen.';
     heading.after(hint)
   }
 }
 const ending=document.createElement('aside');
 ending.className='nachklang';
 ending.setAttribute('aria-label','Ergänzung zur Szene');
 ending.textContent=tableEndings[n];p.append(ending);
 pragerNotizen.attach(ending,'bier',n,data.titles[n]);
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
 pragerNotizen.attach($(w?'#streettext':'#wintertext'),w?'weg':'winter',pic,head);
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
 pragerNotizen.attach($('#err'),'radio',channel,name);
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
const nightEndings={
 "5": "Für den Vater muss der Bahnhof in diesem Augenblick noch viel grösser geworden sein.",
 "7": "Wenn er wenigstens eine Hand frei hätte, der Vater. Zum Winken.",
 "9": "Ob der Vater damals schon auf denselben Ochsen geschaut hat, bevor er den ersten Schluck nahm?",
 "10": "Man rückt ein Stück zur Seite. Auch alte Gewohnheiten brauchen Platz am Tisch.",
 "11": "Beim Namen Kafka schaut man sich in dieser Kneipe sicherheitshalber erst einmal um.",
 "14": "Beim Hinausgehen nimmt man vom warmen Lokal gerade genug mit, dass man die Kälte zweimal spürt.",
 "15": "Im schwarzen Wasser geht das erste Licht an. Oben, wo es herkommt, hat man es gar nicht bemerkt.",
 "17": "Solange das Licht näher kommt, hat man immerhin jemanden, auf den man warten kann.",
 "18": "Ein Liebesbrief fängt also schon da an, wo einer sich besonders viel Mühe gibt, eine Adresse zu schreiben.",
 "19": "Jetzt, wo die Dichter endlich ihre Ruhe haben, steht man oben auf der Brücke und versucht, sie am Flug zu erkennen.",
 "20": "Ein Glück, dass die Moldau im Dunkeln so breit ist. Da haben auch die grosszügigsten Rechnungen Platz.",
 "21": "Von Prag bis zur Nordsee ist es ein weiter Weg. Für einen, der schon ertrunken ist, hat es wohl keine Eile.",
 "23": "Für einen Moment schaut man unwillkürlich nach oben. Die Dichter da unten im Fluss haben das Nachsehen.",
 "25": "Bei diesem Licht könnte der Schatten eines Vogels im Wasser gut ein Fisch sein.",
 "27": "Ausgerechnet jetzt möchte man sich jeden einzelnen Heiligen genau ansehen.",
 "28": "Die Brücke hat man in ein paar Minuten hinter sich. Der Weg mit Hana bergauf dauert noch immer an.",
 "29": "Man steht mit beiden Füssen in Prag und ist auf einmal schrecklich weit vom nächsten Ufer weg.",
 "30": "Ein bisschen vom Glanz der versunkenen Sterne hat sich bis in diesen Mund gerettet.",
 "31": "Die Frage nach den Geschenken kommt mit dem Geruch von Bratwurst. Jetzt ist es tatsächlich Heiligabend.",
 "32": "Ein Geheimnis hat den Vorteil, dass man morgen noch einmal vorbeikommen muss.",
 "33": "Das Christkind hat es heute leicht. Es braucht bloss den dreien hinterherzugehen.",
 "35": "Eben noch war er in Gedanken beim kalten Essen für morgen. Jetzt geht er vorsichtshalber ein bisschen gerader.",
 "36": "Wenn sogar die Schienen brennen, wo soll dann die letzte Tram wenden?",
 "38": "Irgendjemand muss ja nach dem Fest all die Leute nach Hause fahren, die heute frei hatten.",
 "41": "Dreimal verloren. Und jedes Mal kann er noch ganz genau sagen, mit wem.",
 "43": "Das erste Taschentuch hat man in der Tasche, weil es Winter ist. Beim zweiten möchte man Kafka umarmen.",
 "45": "Man würde ihm gern die Tür aufhalten. Nur weiss man bei einem König nie, ob er gerade zu Besuch kommt oder hier wohnt.",
 "47": "Der Mann mit der Tuba muss mitten in der stillen Nacht gelegentlich sehr tief Luft holen.",
 "48": "Während die beiden noch um die schönste Kirche streiten, hat die Italienerin längst den schönsten Namen gefunden.",
 "50": "Auf einer Kirchenbank sehen die Knie eines Königs genauso aus wie die aller anderen.",
 "51": "Wer so leuchtet wie Kafka, hat es schwer, sich heimlich zu verlieben.",
 "53": "Und keiner der vier hätte am Morgen gewusst, für wen er bestimmt ist.",
 "55": "Ein einziges kleines r. Bis die beiden sich darüber einig sind, müssen sie wohl noch eine Weile zusammenbleiben.",
 "57": "Wenn die Fackeln um die Ecke sind, dauert es eine Weile, bis man die Sterne wieder sieht.",
 "59": "Das erste Mal hätte man die Frage nach Hana noch im Wind überhören können.",
 "60": "Im Italienischen fällt der Schnee ein kleines bisschen langsamer.",
 "62": "Von allen Orten in Prag ausgerechnet der Bahnhof. Dabei wartet hier ohnehin schon jeder auf jemanden.",
 "64": "Mit dem Kopf auf Kafkas Schulter lässt es sich offenbar auch bei Licht gut schlafen.",
 "65": "Auf der anderen Seite der Scheibe ziehen die Fische ihre Runden. Alle paar Sekunden kommen sie wieder an Weihnachten vorbei.",
 "67": "Für den Karpfen fängt das Fest in dem Augenblick an, in dem er von der Speisekarte verschwindet.",
 "68": "Jahrelang passt ein ganzer Bahnsteig in einen hinein. Dann steht man wieder da.",
 "69": "Für den Jungen dauert es nur einen kurzen Besuch auf der Lok. Wie spät mag es inzwischen beim Vater sein?",
 "70": "Immer noch die beiden Becher. Als könnte der Junge jeden Augenblick kommen und sagen, er habe Durst.",
 "71": "Jetzt wäre noch einmal Zeit für den ersten Schluck Kofola. Diesmal zu zweit."
};
function december(n){
 momentIndex=n;const backLink=$('#returnMap');backLink.hidden=true;$('#prose').prepend(backLink);
 const {pics,lines,start}=night[n];
 picker.value=n;
 $('#murmurEnd').textContent=nightEndings[start];
 pragerNotizen.attach($('#murmurEnd'),'buch',start,picker.options[n].text);
 $('#passageLink').href='Weihnachten-in-Prag.pdf#page='+lines[0][0];
 $('#passageLink').hidden=n===0;
 $('#earlier').disabled=!n;
 $('#later').textContent=n===night.length-1?'In die Kneipe →':'Weiter →';
 $('#folio').textContent=(n+1)+' / '+night.length;
 $('#murmur').replaceChildren(...lines.map(([,line])=>{
  const p=document.createElement('p');p.textContent=line;return p
 }));
 if(typeof pragerRandnotizen!=='undefined')pragerRandnotizen.annotate(start,$('#murmur'));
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
 if($('dialog[open]')||['INPUT','SELECT','TEXTAREA'].includes(e.target.tagName))return;
 if(e.key==='Escape'&&!reader.hidden)location.hash='kneipe';
 const dir=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!dir)return;
 if(active==='karte')atlas.step(dir);
 else if(active==="heiligabend")turn(Math.min(night.length-1,Math.max(0,momentIndex+dir)));
 else if(!reader.hidden)read(Math.max(0,Math.min(6,pos+dir)));
 else if(active==='reise')draw(true,Math.min(3,Math.max(0,place+dir)));
 else if(active==='stadt')draw(false,view+dir)
});
route();
