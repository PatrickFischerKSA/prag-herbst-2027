'use strict';
const reisebuch = (() => {
  async function library(){
    if(window.jspdf) return;
    await new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      script.src='vendor/jspdf-4.2.1.umd.min.js';
      script.onload=resolve; script.onerror=reject;document.head.append(script);
    });
  }
  async function font(file){
    const response=await fetch('media/'+file);
    if(!response.ok)throw Error('Schrift fehlt');
    const bytes=new Uint8Array(await response.arrayBuffer());
    let str='';
    for(let i=0;i<bytes.length;i+=8192)str+=String.fromCharCode(...bytes.subarray(i,i+8192));
    return btoa(str);
  }
  function pictures(){
    const books=JSON.parse(document.getElementById('winterbook').textContent);
    const links=Array.from(document.querySelectorAll('#credits a'));
    const link=part=>links.find(a=>a.href.includes(part))?.href;
    const files={
      bruecke:['Karlův most','Davit Magaltadze · Pexels','6621982'],
      markt:['Staroměstské náměstí','helen1 · Pexels','5842627'],
      theater:['Am Nationaltheater','kennymax · Pexels','14000241'],
      moldau:['Die Moldau im Schnee','helen1 · Pexels','14848388'],
      baum:['Unter dem Weihnachtsbaum','Masood Aslami · Pexels','15022214'],
      schloss:['Schloss Moritzburg','osmifotografie · Pexels','35327508'],
      rudis:['Jaroslav Rudiš, 2018','Whyilovethisbook · CC BY 3.0','2018.jpg','by/3.0'],
      jung:['Žižkov, 2006','Michael Werner · CC BY-SA 3.0','Jaroslav_Rudis.jpg','by-sa/3.0'],
      neboj:['Karlín · Neboj','Jeb · CC0','Neboj_Karlinsky'],
      tunnel:['Unter dem Vítkov','Matthias Nonnenmacher · CC BY-SA 4.0','201610.jpg','by-sa/4.0'],
      rad:['Tachovské náměstí','Ben Skála · CC BY-SA 4.0','tunel2024b','by-sa/4.0']
    };
    const photos={};
    for(const [id,[caption,credit,url,lic]] of Object.entries(files)){
      photos[id]={src:'media/'+id+'.jpg',caption,credit,url:link(url),lic:lic&&'https://creativecommons.org/licenses/'+lic+'/'};
    }
    const pub=(caption,rect)=>({src:'media/kneipe.png',caption,rect,credit:'U Vystřelenýho oka · KI-Illustration'});
    photos.kneipe=pub('Die Tür zum warmen Licht');
    const map={};
    for(const [id,caption,,,,,,,,[author,license,lic,url]] of placesInPrague){
      map[id]={src:'orte/'+id+'.jpg',caption,credit:author+' · '+license,lic,url};
    }
    const art={};
    for(const {start,pics} of books){
      art[start]=pics.map(([src,caption])=>({src,caption,credit:'Jaromír 99 · © 2023 Luchterhand Literaturverlag'}));
    }
    const bar=[
      pub('Unter der gelben Lampe',[.35,.03,.65,.95]),
      pub('Max am Fenster',[.46,.16,.36,.61]),
      pub('Ein Platz am Tisch',[.16,.59,.48,.41]),
      pub('Draussen fährt ein Tram',[.74,0,.26,.54]),
      pub('Im warmen Licht der Theke',[.18,.08,.37,.47]),
      pub('Hinter der Scheibe',[.31,.48,.16,.23]),
      pub('Das letzte Glas',[.49,.59,.46,.41])
    ];
    const scenes={
      'bier-platz':pub('Bei Max in Žižkov'),
      'kino-aschen':photos.schloss,'kino-Schnee aus Fischmehl':{...photos.schloss,rect:[.03,.28,.58,.52],caption:'Moritzburg · am Schloss'},
      'kino-Im Ballsaal':{...photos.schloss,rect:[.36,.04,.61,.65],caption:'Die Fenster von Moritzburg'},'kino-zuege':art[71][0],
      'kino-pelisky':art[5][0],
      'autor-Jaroslav Rudiš':photos.rudis,'autor-Der Direktor im Blumentopf':photos.jung,
      'autor-Nachts im Hotel':photos.rudis,'autor-Alois Nebel':art[71][0],
      'autor-Eine Polka für K.':art[48][0],'autor-zuege':map[6],
      'autor-Am Zugfenster':map[0],'autor-Weihnachten in Prag':art[23][0]
    };
    const station=[photos.markt,photos.baum,photos.schloss,photos.rudis,art[48][0],photos.tunnel];
    return ({kind,key})=>{
      const id=key.slice(kind.length+1);
      if(kind==='buch')return art[id]||[];
      const pic=scenes[key]||({bier:bar,radio:station,karte:map,weg:photos,winter:photos})[kind]?.[id];
      return pic?[pic]:[];
    };
  }
  async function loadPicture(src){
    const img=new Image();
    img.decoding='async';
    return new Promise((resolve,reject)=>{
      const timer=setTimeout(()=>{img.src='';reject(Error('Zeitüberschreitung'))},15000);
      img.onload=()=>{clearTimeout(timer);resolve(img)};
      img.onerror=()=>{clearTimeout(timer);reject(Error('Bild fehlt'))};
      img.src=src;
    });
  }
  function printPhoto(img,pic,wide,flip){
    const [l,t,r,b]=pic.rect||[0,0,1,1];
    const sw=img.width*r,sh=img.height*b;
    const factor=Math.min((wide?421:222)/sw,(wide?301:195)/sh);
    const w=sw*factor,h=sh*factor;
    const c=document.createElement('canvas'),scale=3;
    const width=Math.ceil(w+42),height=Math.ceil(h+61);
    c.width=scale*width;c.height=scale*height;
    const g=c.getContext('2d');
    g.scale(scale,scale);g.fillStyle='#fffaf0';g.fillRect(0,0,width,height);
    g.translate(width/2,height/2+3);g.rotate(flip ? .039 : -.042);
    g.shadowColor='#3c281e40';g.shadowBlur=scale*4;g.shadowOffsetY=scale*2;
    g.fillStyle='#ffffff';g.fillRect(-w/2-8,-h/2-9,w+16,h+26);
    g.shadowColor='transparent';
    g.imageSmoothingQuality='high';
    g.drawImage(img,l*img.width,t*img.height,sw,sh,-w/2,-h/2,w,h);
    g.translate(0,-h/2-7);g.rotate(flip?-.15:.12);
    const strip=Math.min(74,w*.67);
    g.fillStyle=flip?'rgba(157,179,160,.74)':'rgba(231,192,131,.76)';
    g.fillRect(-strip/2,-7,strip,15);
    g.strokeStyle='#fff5';g.lineWidth=.6;
    for(let i=-strip/2+4;i<strip/2-5;i+=6){g.beginPath();g.moveTo(i,7);g.lineTo(i+5,-7);g.stroke()}
    const data=c.toDataURL('image/jpeg',.92);c.width=c.height=1;
    return {width,height,data};
  }
  async function create(notes,owner,progress=()=>{}){
    const [body,bold,display]=await Promise.all(['font0.ttf','font3.ttf','font20.ttf'].map(font).concat(library()));
    const doc=new window.jspdf.jsPDF({unit:'pt',format:'a4',compress:true,putOnlyUsedFonts:true});
    const W=doc.internal.pageSize.width,H=doc.internal.pageSize.height;
    const ink='#123936',green='#245851',paper='#fffaf0',gold='#edb66a',rust='#994626',light='#f7e7c6';
    for(const [name,bytes] of [['Man',body],['Bold',bold],['DM',display]]){
      doc.addFileToVFS(name+'.ttf',bytes);doc.addFont(name+'.ttf',name,'normal');
      if(!doc.getFont(name).metadata?.cmap)throw Error('Schrift nicht lesbar');
    }
    doc.setProperties({title:'Was von Prag bleibt',subject:'Mein Prager Erinnerungsalbum'});
    const box=(x,y,w,h,c)=>doc.setFillColor(c).rect(x,y,w,h,'F');
    const dot=(x,y,r,c)=>doc.setFillColor(c).circle(x,y,r,'F');
    const tri=(x,y,w,h,c)=>doc.setFillColor(c).triangle(x-w/2,y,x+w/2,y,x,y-h,'F');
    const rule=(x,y,X,Y,c,t=.65)=>doc.setDrawColor(c).setLineWidth(t).line(x,y,X,Y);
    const face=(f,size)=>doc.setFont(f,'normal').setFontSize(size);
    const glyphs=(s,f)=>{const font=doc.getFont(f).metadata;return Array.from(s).every(c=>font.characterToGlyph(c.codePointAt(0))>0)};
    const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
    function measure(s,f,size){
      if(glyphs(s,f))return face(f,size).getTextWidth(s);
      ctx.font=size*3+'px sans-serif';return ctx.measureText(s).width/3;
    }
    function write(s,x,y,f,size,c,align='left'){
      if(!s)return;
      if(glyphs(s,f)){
        face(f,size).setTextColor(c).text(s,x,y,{align});return;
      }
      // Keep emoji and scripts outside the embedded typefaces legible.
      canvas.width=Math.ceil(measure(s,f,size)*3)+8;canvas.height=Math.ceil(size*5.4);
      ctx.font=size*3+'px sans-serif';ctx.fillStyle=c;ctx.fillText(s,4,size*3.8);
      const w=canvas.width/3;
      doc.addImage(canvas.toDataURL('image/png'),'PNG',x-(align==='center'?w/2:align==='right'?w:1.33),y-size*3.8/3,w,canvas.height/3);
    }
    const segmenter=typeof Intl.Segmenter==='function'?new Intl.Segmenter('de',{granularity:'grapheme'}):null;
    function wrap(input,f,size,width){
      const lines=[];
      for(const p of input.replace(/\r\n?/g,'\n').replace(/\t/g,'    ').split('\n')){
        let row='';
        for(const word of p.match(/\S+|\s+/gu)||[]){
          if(word.length<160 && measure(row+word,f,size)<=width){row+=word;continue}
          if(row.trim()){lines.push(row.trimEnd());row=''}
          if(!word.trim())continue;
          if(word.length<160 && measure(word,f,size)<=width){row=word;continue}
          const parts=segmenter?segmenter.segment(word):word;
          for(const part of parts){
            const ch=part.segment||part;
            if(row&&measure(row+ch,f,size)>width){lines.push(row);row=''}
            row+=ch;
          }
        }
        lines.push(row.trimEnd());
      }
      return lines;
    }
    const middle=W/2;
    const mid=(s,y,f,z,c)=>write(s,middle,y,f,z,c,'center');
    function star(x,y,r,c){
      tri(x,y,r*.55,r,c);tri(x,y,r*.55,-r,c);
      tri(x,y+r*.13,r*1.55,r*.26,c);
    }
    let seed=1973;
    function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
    function cover(){
      box(0,0,W,H,ink);
      for(let n=0;n<170;n++){
        const x=rand()*W,y=rand()*516;
        if(x<50||x>W-50||y>323||y<51)dot(x,y,.28+rand()*.81,'#aac2ac');
      }
      rule(66,82,181,82,gold);rule(W-66,82,W-181,82,gold);
      mid('P R A H A    /    P R A G',86,'Bold',11,gold);
      mid('Was von Prag',170,'DM',60,paper);mid('bleibt',232,'DM',68,paper);
      mid('Mein Prager Erinnerungsalbum',275,'Man',16,light);
      if(owner){
        const rows=wrap(owner,'Bold',15,450);
        rows.forEach((s,i)=>mid(s,309+i*20,'Bold',15,gold));
      }
      for(const [x,y,r] of [[83,372,6],[512,312,5],[285,422,4],[386,374,7],[169,330,4],[446,462,4]])star(x,y,r,gold);
      dot(466,393,40,'#f6cb83');
      for(let x=-10;x<W;x+=24){
        const top=515-44*rand()-24*Math.cos(x/80);
        box(x,top,25,553-top,'#39645b');tri(x+12,top+1,27,7+rand()*20,'#39645b');
      }
      function tower(x,y,w,h,c){
        box(x-w/2,y,w,h,c);tri(x,y+1,w+9,w*1.65,c);
        for(const i of [-1,1]){
          box(x+i*w*.44-3,y-11,6,23,c);tri(x+i*w*.44,y-10,10,22,c);
          box(x+i*5-1.8,y+12,3.6,11,gold);
        }
        rule(x,y-w*1.6,x,y-w*1.6-12,c,1.3);dot(x,y-w*1.6-11,2,gold);
      }
      const night='#0b2628';
      tower(137,424,34,150,night);tower(196,424,34,150,night);
      box(150,464,35,102,night);tri(167,464,44,42,night);
      dot(167,452,5,gold);dot(167,452,3,night);
      dot(374,493,29,night);box(345,493,58,57,night);box(369,451,10,18,night);tri(374,452,15,25,night);
      for(let x=-20;x<W;){
        const w=25+rand()*31,y=510+rand()*38,c=rand()>.48?'#22514e':'#33645c';
        box(x,y,w,568-y,c);tri(x+w/2,y+1,w+3,15+rand()*19,night);
        for(let u=6;u<w-5;u+=10)for(let v=y+7;v<557;v+=13)box(x+u,v,4,7,rand()>.56?gold:night);
        x+=w;
      }
      box(0,563,W,H-563,'#346760');
      for(let i=0;i<125;i++){
        const x=rand()*W,y=570+rand()*155;
        rule(x,y,x+rand()*26,y,Math.abs(x-466)<rand()*52?gold:'#528078',.5+rand()*1.2);
      }
      // Stone bridge over the Vltava
      box(0,583,W,67,night);
      for(let x=0;x<=W+12;x+=100){
        doc.setFillColor('#346760').ellipse(x,650,40,49,'F');
        for(let j=0;j<5;j++)rule(x-20+j*3,627+j*7,x+rand()*21,627+j*7,'#659087',.65);
        rule(x+50,582,x+50,548,night,2);dot(x+50,547,4,gold);
      }
      rule(0,582,W,582,light,2);
      box(247,554,90,27,'#b5482c');box(247,552,90,4,light);
      for(let x=251;x<332;x+=11)box(x,559,8,11,'#ffd893');
      rule(247,572,337,572,light,1.4);
      rule(277,552,294,541,night,1.8);rule(294,541,307,552,night,1.8);
      rule(0,541,W,541,night,.7);
      box(0,729,W,H-729,ink);
      mid((notes.length===1?'Ein Eintrag':notes.length+' Einträge')+(counts.size>1?'   ·   '+counts.size+' Jahreszeiten':''),774,'DM',19,light);
      mid(period,799,'Man',11,gold);
    }
    const date=t=>new Date(t).toLocaleDateString('de-CH',{day:'numeric',month:'long',year:'numeric'});
    const counts=new Map(),times=notes.map(r=>r.time);
    for(const r of notes)counts.set(r.season,(counts.get(r.season)||0)+1);
    let chapter=0,currentSeason,chapterTitle;
    const first=date(Math.min(...times)),last=date(Math.max(...times)),period=first===last?first:first+' – '+last;
    cover();
    let y;
    const bottom=757;
    function leaf(){
      doc.addPage();box(0,0,W,H,paper);
      write(chapterTitle,49,52,'DM',24,ink);
      write(counts.size>1?'KAPITEL   '+num(chapter)+'   /   '+num(counts.size):'P R A H A',W-49,51,'Bold',9,rust,'right');
      rule(49,67,W-49,67,'#c5b69b');star(W/2,67,6,rust);
      rule(49,786,W-49,786,'#c5b69b');
      write('WAS VON PRAG BLEIBT',49,806,'Bold',8.5,green);
      y=111;
    }
    const num=n=>String(n).padStart(2,'0');
    const advent=counts.has('advent')?pictures():null,prints=new Map();
    const choose=r=>r.season==='advent'?advent(r):(pragSaison.editions.find(s=>s.id===r.season)?.pictures?.[r.key]||[]);
    let missing=0,barImage;
    function caption(pic,cx,y,width){
      const label=pic.caption;
      if(pic.blob){
        const rows=wrap(label,'DM',11,width);
        for(const [i,line] of rows.entries())write(line,cx,y+i*14,'DM',11,green,'center');
        if(pic.credit)write(pic.credit,cx,y+rows.length*14,'Man',8,'#695e4e','center');
        return 13+rows.length*14;
      }
      const small=Math.min(11,11*width/Math.max(1,measure(label,'DM',11)));
      write(label,cx,y,'DM',small,green,'center');
      const size=Math.min(8,8*width/Math.max(1,measure(pic.credit,'Man',8)));
      write(pic.credit,cx,y+13,'Man',size,'#695e4e','center');
      if(pic.url?.startsWith('https://'))doc.link(cx-width/2,y-10,width,12,{url:pic.url});
      if(pic.lic?.startsWith('https://'))doc.link(cx-width/2,y+3,width,13,{url:pic.lic});
    }
    async function picture(pic,cx,top,wide,flip){
      const alias=pic.alias||[pic.src,pic.rect,wide,flip].join(':');
      let photo=prints.get(alias);
      if(!photo){
        let img;
        if(pic.blob){
          const url=URL.createObjectURL(pic.blob);
          try{img=await loadPicture(url)}finally{URL.revokeObjectURL(url)}
        }else img=pic.src==='media/kneipe.png'?(barImage??=await loadPicture(pic.src)):await loadPicture(pic.src);
        const {width,height,data}=printPhoto(img,pic,wide,flip);
        photo={width,height};
        doc.addImage(data,'JPEG',cx-width/2,top,width,height,alias);
        prints.set(alias,photo);
      }else{
        doc.addImage(alias,'JPEG',cx-photo.width/2,top,photo.width,photo.height,alias);
      }
      const extra=caption(pic,cx,top+photo.height+4,wide?420:231);
      return photo.height+(extra||24);
    }
    function heading(r,index,x,baseline,width,continuation=false){
      const tag=r.place.toLocaleUpperCase('de-CH')+(continuation?'   /   FORTSETZUNG':'');
      dot(x+12,baseline-4,12,green);
      write(num(index+1),x+12,baseline-1,'Bold',9,paper,'center');
      write(tag,x+32,baseline,'Bold',9,rust);
      write(date(r.time),x+width,baseline,'Man',9,green,'right');
      let pos=baseline+31;
      if(!continuation){
        const titles=wrap(r.title,'DM',22,width-2);
        for(const title of titles){write(title,x,pos,'DM',22,ink);pos+=25}
        rule(x,pos-11,x+37,pos-11,'#c69968',1.3);
        pos+=12;
      }
      return pos;
    }
    function paragraphs(lines,x,base,limit){
      let count=Math.max(0,Math.floor((limit-base)/20)+1);
      if(lines.length===count+1&&count>2)count--;
      for(const s of lines.splice(0,count)){
        write(s,x,base,'Man',12.5,'#203632');base+=20;
      }
      return base;
    }
    for(const [index,r] of notes.entries()){
      if(!chapter||currentSeason!==r.season){
        currentSeason=r.season;
        chapterTitle=r.seasonTitle||pragSaison.title;
        chapter++;
        leaf();y=85;
        doc.outline?.add(null,chapterTitle,{pageNumber:doc.getNumberOfPages()});
      }
      progress(index+1,notes.length);
      const own=(r.personal||[]).map((p,i)=>({...p,alias:'reise-'+index+'-'+i,
        caption:p.caption||'Mein Blick auf Prag',credit:p.caption?'Eigene Aufnahme':''}));
      const group=[...choose(r),...own];
      const pics=group.splice(0,2);
      const flip=index%2===1;
      const duo=pics.length===2;
      const solo=counts.get(r.season)===1;
      let lines=r.text.trim()?wrap(r.text.trim(),'Man',12.5,231):[];
      const wide=duo||solo||!r.text.trim()||lines.length>10||wrap(r.title,'DM',22,230).length>3;
      if(y>85&&(wide||y+316>bottom)) {leaf();y=85}
      if(y>85){
        rule(49,y-17,275,y-17,'#d3c0a0');star(middle,y-17,6,rust);rule(W-275,y-17,W-49,y-17,'#d3c0a0');
      }
      const picturesOnly=own.length>0&&!r.text.trim();
      if(picturesOnly)y=heading(r,index,71,y+16,453)-15;
      let photoHeight=0;
      for(const [n,pic] of pics.entries()){
        const cx=duo?(n===0?165:W-165):wide?middle:flip?W-165:165;
        try{photoHeight=Math.max(photoHeight,await picture(pic,cx,y,wide&&!duo,duo?n===1:flip))}
        catch{missing++}
      }
      if(!pics.length&&r.season==='advent')missing++;
      if(picturesOnly){
        y+=photoHeight+(group.length?5:30);
      }else if(wide||!photoHeight){
        lines=r.text.trim()?wrap(r.text.trim(),'Man',12.5,453):[];
        const start=heading(r,index,71,y+photoHeight+33,453);
        y=paragraphs(lines,71,start,bottom)+37;
      }else{
        const x=flip?49:W-281;
        const height=85+25*(wrap(r.title,'DM',22,229).length-1)+20*lines.length;
        const start=heading(r,index,x,y+Math.max(30,(photoHeight-height)/2+19),231);
        const end=paragraphs(lines,x,start,bottom);
        y=Math.max(y+335,end+34);
      }
      while(lines.length){
        leaf();
        const base=heading(r,index,71,110,453,true);
        y=paragraphs(lines,71,base,bottom)+37;
      }
      while(group.length){
        const pair=group.splice(0,2);
        const big=pair.length===1 && (y<=260||y+315>bottom+14);
        if(y+(big?441:315)>bottom+14){
          leaf();y=95;
          const title=wrap(r.title,'DM',19,450);
          for(const line of title){write(line,71,y,'DM',19,green);y+=23}
          y+=4;
        }
        let high=0;
        for(const [n,pic] of pair.entries()){
          const x=pair.length===1?middle:n===0?165:W-165;
          try{high=Math.max(high,await picture(pic,x,y,big,n===1))}
          catch{missing++}
        }
        y+=high+18;
      }
    }
    if(missing)progress(notes.length,notes.length,missing);
    const total=doc.getNumberOfPages();
    for(let page=2;page<=total;page++){
      doc.setPage(page);
      write(num(page-1)+'   /   '+num(total-1),W-49,806,'Bold',10,green,'right');
    }
    return doc.output('blob');
  }
  return {create};
})();
