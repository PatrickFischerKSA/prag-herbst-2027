'use strict';
const atlas=(()=>{
 const by=id=>document.getElementById(id),list=placesInPrague,select=by('places');
 let map,cluster,pins=[],current=0;
 const hash=i=>'#karte-'+list[i][0];
 const text=(s,p,i)=>'#heiligabend-'+s+'-p'+(p+1)+'-ort'+list[i][0];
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
