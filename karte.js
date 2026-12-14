'use strict';
const atlas=(()=>{
 const by=id=>document.getElementById(id),list=placesInPrague,select=by('places');
 let map,cluster,pins=[],current=0;
 const hash=i=>'#karte-'+list[i][0];
 const text=(s,p,i)=>'#heiligabend-'+s+'-p'+(p+1)+'-ort'+list[i][0];
 const placeEndings={
 "0": "Ein Bahnsteig ist ganz schön lang, wenn man erst sechs ist.",
 "1": "Das zweite Bier kann man überall trinken. Das erste hat eine feste Adresse.",
 "3": "Oben am Palais ist es schon dunkel. Unten im Pflaster hält sich der Himmel noch ein bisschen.",
 "4": "Auf dem Netzplan sind es ein paar Zentimeter. Unterwegs reicht die Zeit, um es sich anders zu überlegen.",
 "5": "Beim Gedanken an die Sauna beschlägt schon die Scheibe der Tram.",
 "6": "Noch bevor der Zug zu sehen ist, weiss das Geländer, dass er kommt.",
 "7": "Für ein paar Strassen hat die Kälte hier einen Geruch nach Malz.",
 "8": "Beide bleiben stehen. Hat eigentlich einer von ihnen gesagt, wohin es geht?",
 "9": "Auf der leeren Brücke hört man, wie oft zwei Leute beim Gehen aus dem Takt kommen.",
 "10": "Die Nachttram kommt wieder. Das macht es so leicht, die nächste auch noch fahren zu lassen.",
 "12": "Die Stadt hat hier für alle paar Schritte einen neuen Strassennamen. Ein Gespräch kommt mit einem einzigen Satz um die Ecke.",
 "13": "Drüben im Theater wäre jetzt Zeit für die Pause. Hier an der Kreuzung tritt gerade erst jemand auf.",
 "14": "Ein Fensterplatz im Slavia. An diesem Tisch hätte man die ganze Nacht vor sich und die beste Aussicht auf ihr Ende.",
 "15": "Mit einem Mal liegt im Namen der Kirche schon der Schnee, auf den draussen alle warten.",
 "16": "Seltsam, dass man sich ausgerechnet unter dieser Uhr so leicht in der Zeit vertut.",
 "17": "Ausgerechnet auf dem Friedhof muss man dazusagen, welchen Kafka man meint.",
 "18": "Bis zum ersten Zug ist der Weg durch den Park viel zu kurz.",
 "19": "Die Fische kennen die Stammgäste vermutlich besser als der Wirt. Sie haben den ganzen Abend Zeit zum Schauen.",
 "20": "Von oben sieht die Stadt so klein aus. Zu Pferd müsste man in ein paar Minuten beim Bier sein.",
 "21": "Unter dem Pferd stehen lauter Menschen, die gleich unter all den anderen einen einzigen erkennen werden.",
 "22": "Die Güterzüge fuhren weiter. Für die Männer von der Schicht war hier die Reise zu Ende.",
 "23": "Vom ganzen Dom nimmt man an so einem Abend vielleicht nur das Licht in einem einzigen Fenster mit.",
 "24": "Seit das Pflaster Katzenköpfe heisst, setzt man den Fuss ein wenig vorsichtiger auf."
};
 const secondary={
  0:[62,0,'Unter der Kuppel'],1:[9,1,'Beim ersten Bier'],6:[21,3,'Der Ertrunkene'],9:[28,0,'Mit Hana'],13:[41,1,'Die Italienerin'],16:[57,2,'Unter dem Weihnachtsbaum'],19:[65,1,'Die Fische']
 };
 list.forEach((r,i)=>select.add(new Option((i+1)+' · '+r[1],i)));
 const allBounds=()=>map.fitBounds(list.map(r=>r.slice(3,5)),{padding:[33,33],animate:false});
 function init(){
  map=L.map('citymap',{minZoom:11,maxZoom:19,zoomSnap:.5,scrollWheelZoom:false,attributionControl:false});
  L.control.attribution({prefix:false}).addTo(map);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',maxZoom:19}).addTo(map);
  cluster=L.markerClusterGroup({maxClusterRadius:34,showCoverageOnHover:false,animate:false,iconCreateFunction:g=>L.divIcon({className:'townGroup',html:'+'+g.getChildCount(),iconSize:[36,36]})});
  pins=list.map(([id,name,de,lat,lng],i)=>{
   let m=L.marker([lat,lng],{title:name,alt:name,icon:L.divIcon({className:'townPin',html:String(i+1),iconSize:[30,30]})});
   m.bindTooltip(name,{direction:'top',offset:[0,-13]});
   m.on('click',()=>choose(i,false));return m
  });
  cluster.addLayers(pins);map.addLayer(cluster);
  map.on('zoomend moveend',mark);
  allBounds()
 }
 function mark(){
  by('citymap').querySelectorAll('.isHere').forEach(e=>e.classList.remove('isHere'));
  const marker=cluster.getVisibleParent(pins[current]);
  marker?.getElement()?.classList.add('isHere')
 }
 function choose(i,focus=true,change=true){
  current=(i+list.length)%list.length;select.value=current;
  const [id,name,de,lat,lon,s,p,q,kind,[author,license,url,src]]=list[current];
  if(change)history.replaceState(null,'',hash(current));
  by('postImage').src='orte/'+id+'.jpg';by('postImage').alt=de+' · '+name;
  by('sourcePic').textContent=author+' ↗';by('sourcePic').href=src;
  by('licensePic').textContent=license;by('licensePic').href=url;
  by('stopKind').textContent=kind+'   ·   '+(current+1)+' / '+list.length;
  by('czName').textContent=name;by('deName').textContent=de;
  by('fragment').textContent='»'+q+(/[.!?]$/.test(q)?'':' …')+'«';
  by('fragmentEnd').textContent=placeEndings[id];
  pragerNotizen.attach(by('fragmentEnd'),'karte',id,de);
  by('chapterLink').href=text(s,p,current);
  const extra=secondary[id],a=by('secondLink');
  a.hidden=!extra;if(extra){a.href=text(extra[0],extra[1],current);a.textContent=extra[2]+' →'}
  if(focus)map.setView([lat,lon],Math.max(16,map.getZoom()),{animate:false});
  mark()
 }
 by('overview').onclick=()=>{allBounds();mark()};
 by('nextStop').onclick=()=>choose(current+1);
 by('previousStop').onclick=()=>choose(current-1);
 select.onchange=()=>choose(+select.value);
 by('bigPhoto').onclick=()=>{const photo=new Image();photo.src=by('postImage').src;photo.alt=by('postImage').alt;by('enlarged').replaceChildren(photo);by('volume').showModal()};
 return {
  open(id){
   if(!map)init();map.invalidateSize();
   const k=list.findIndex(r=>id==='karte-'+r[0]);
   if(k<0)allBounds();
   choose(k<0?0:k,k>=0,false)
  },
  step:dir=>choose(current+dir)
 }
})();
