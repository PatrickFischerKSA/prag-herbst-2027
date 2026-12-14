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
  async function create(notes,owner){
    const [body,bold,display]=await Promise.all(['font0.ttf','font3.ttf','font20.ttf'].map(font).concat(library()));
    const doc=new window.jspdf.jsPDF({unit:'pt',format:'a4',compress:true,putOnlyUsedFonts:true});
    const W=doc.internal.pageSize.width,H=doc.internal.pageSize.height;
    const ink='#123936',green='#245851',paper='#fffaf0',gold='#edb66a',rust='#994626',light='#f7e7c6';
    for(const [name,bytes] of [['Man',body],['Bold',bold],['DM',display]]){
      doc.addFileToVFS(name+'.ttf',bytes);doc.addFont(name+'.ttf',name,'normal');
      if(!doc.getFont(name).metadata?.cmap)throw Error('Schrift nicht lesbar');
    }
    doc.setProperties({title:'Was von Prag bleibt',subject:'Mein Prager Reisetagebuch'});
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
      mid('Mein Prager Reisetagebuch',275,'Man',16,light);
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
      mid(notes.length===1?'Ein Eintrag':notes.length+' Einträge',774,'DM',19,light);
      mid(period,799,'Man',11,gold);
    }
    const date=t=>new Date(t).toLocaleDateString('de-CH',{day:'numeric',month:'long',year:'numeric'});
    const first=date(notes[0].time),last=date(notes.at(-1).time),period=first===last?first:first+' – '+last;
    cover();
    let y;
    const bottom=757;
    function leaf(){
      doc.addPage();box(0,0,W,H,paper);
      write('Was von Prag bleibt',49,52,'DM',15,ink);
      write('P R A H A',W-49,51,'Bold',9,rust,'right');
      rule(49,67,W-49,67,'#c5b69b');star(W/2,67,6,rust);
      rule(49,786,W-49,786,'#c5b69b');
      write('PRAG    /    REISETAGEBUCH',49,806,'Bold',8.5,green);
      y=111;
    }
    const num=n=>String(n).padStart(2,'0');
    leaf();
    for(const [index,r] of notes.entries()){
      const lines=wrap(r.text.trim(),'Man',12.5,445);
      const titles=wrap(r.title,'DM',22,448);
      let i=0;
      do{
        const next=i>0;
        const header=next?34:36+titles.length*25;
        const need=header+Math.min(lines.length-i,3)*20;
        if(y>111 && (y+need>bottom || (y+header+lines.length*20>bottom && 111+header+lines.length*20<=bottom)))leaf();
        if(y>111)rule(94,y-29,148,y-29,'#c69968',1.4);
        dot(62,y-4,15,green);
        write(num(index+1),62,y-.5,'Bold',10,paper,'center');
        write(r.place.toLocaleUpperCase('de-CH')+(next?'   /   FORTSETZUNG':''),94,y,'Bold',10,rust);
        write(date(r.time),W-50,y,'Man',10,green,'right');
        y+=next?31:29;
        if(!next){
          for(const title of titles){write(title,94,y,'DM',22,ink);y+=25}
          y+=6;
        }
        let capacity=Math.floor((bottom-y)/20)+1;
        if(lines.length-i===capacity+1 && capacity>2)capacity--;
        const until=Math.min(i+capacity,lines.length);
        for(;i<until;i++){write(lines[i],94,y,'Man',12.5,'#203632');y+=20}
        if(i<lines.length)leaf();
      }while(i<lines.length);
      y+=33;

    }
    const total=doc.getNumberOfPages();
    for(let page=2;page<=total;page++){
      doc.setPage(page);
      write(num(page-1)+'   /   '+num(total-1),W-49,806,'Bold',10,green,'right');
    }
    return doc.output('blob');
  }
  return {create};
})();
