export function drawTiming(signals,history,end,empty){
 const canvas=document.createElement('canvas'),row=32,left=225,right=840;
 canvas.width=860;canvas.height=66+row*Math.max(1,signals.length);
 const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);
 ctx.font='15px system-ui';ctx.fillStyle='#25394f';
 if(empty){ctx.fillText(empty,14,38,820);return canvas;}
 const from=history[0]?.time||0,x=t=>left+(right-left)*(t-from)/Math.max(.001,end-from);
 for(let i=0;i<=5;i++){const px=left+(right-left)*i/5;ctx.fillStyle='#42576d';ctx.fillText((from+(end-from)*i/5).toFixed(2)+' s',px-20,20);ctx.strokeStyle='#dae1e9';ctx.beginPath();ctx.moveTo(px,27);ctx.lineTo(px,canvas.height-10);ctx.stroke();}
 signals.forEach((s,i)=>{const base=53+i*row;ctx.fillStyle='#193c55';ctx.fillText(s.name,8,base,206);ctx.strokeStyle='#285b8d';ctx.lineWidth=2;ctx.beginPath();let y=base;
  history.forEach((v,j)=>{const next=base-(v.values[s.id]?17:0);if(!j)ctx.moveTo(x(v.time),next);else{ctx.lineTo(x(v.time),y);ctx.lineTo(x(v.time),next);}y=next;});
  ctx.lineTo(right,y);ctx.stroke();
 });return canvas;
}
function loadImage(url){return new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=reject;img.src=url;});}
// Raster pages embed the browser's Thai glyphs and the same circuit drawing seen by students.
export async function exportReport(data){
 const pages=[],W=1240,H=1754,pad=76;let canvas,ctx,y;
 function page(){canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;ctx=canvas.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,W,H);ctx.fillStyle='#294760';ctx.font='21px sans-serif';ctx.fillText('RelayLab',pad,42);ctx.fillText(String(pages.length+1),W-pad,42);y=94;pages.push(canvas);}
 function text(str,size=27,bold=false){
  const font=(bold?'600 ':'')+size+'px sans-serif',lh=Math.ceil(size*1.6);
  ctx.font=font;
  const draw=line=>{if(y+lh>H-pad)page();ctx.font=font;ctx.fillStyle=bold?'#173e61':'#26384a';ctx.fillText(line,pad,y);y+=lh;};
  for(const paragraph of String(str).split('\n')){
   const words=Intl.Segmenter?[...new Intl.Segmenter('th',{granularity:'word'}).segment(paragraph)].map(v=>v.segment):Array.from(paragraph);
   let line='';for(const w of words){if(ctx.measureText(line+w).width>W-2*pad&&line){draw(line.trimEnd());line='';}if(ctx.measureText(w).width>W-2*pad){for(const ch of w){if(ctx.measureText(line+ch).width>W-2*pad){draw(line);line='';}line+=ch;}}else line+=w;}draw(line.trimEnd());
  }
 }
 function graphic(img,maxHeight){const s=Math.min((W-2*pad)/img.width,maxHeight/img.height);if(y+img.height*s>H-pad)page();ctx.drawImage(img,pad,y,img.width*s,img.height*s);y+=img.height*s+35;}
 page();text(data.heading,40,true);text(data.title,33,true);text(data.student);text(data.date);text(data.circuitHeading,29,true);
 const url=URL.createObjectURL(new Blob([data.svg],{type:'image/svg+xml'}));
 try{graphic(await loadImage(url),710);}finally{URL.revokeObjectURL(url);}
 text(data.timingHeading,29,true);graphic(data.timing,580);
 for(const [head,lines] of data.sections){text(head,30,true);for(const line of lines)text(line);y+=14;}
 const chunks=[],offsets=[0];let bytes=0;
 const put=v=>{v=typeof v==='string'?new TextEncoder().encode(v):v;chunks.push(v);bytes+=v.length;};
 function obj(n,body){offsets[n]=bytes;put(n+' 0 obj\n');put(body);put('\nendobj\n');}
 put('%PDF-1.4\n');obj(1,'<< /Type /Catalog /Pages 2 0 R >>');obj(2,'<< /Type /Pages /Count '+pages.length+' /Kids ['+pages.map((_,i)=>(3+i*3)+' 0 R').join(' ')+'] >>');
 for(const [i,p] of pages.entries()){
  const n=3+i*3,blob=await new Promise(r=>p.toBlob(r,'image/jpeg',.9));if(!blob)throw Error('JPEG');const image=new Uint8Array(await blob.arrayBuffer());
  obj(n,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /I '+(n+1)+' 0 R >> >> /Contents '+(n+2)+' 0 R >>');
  offsets[n+1]=bytes;put((n+1)+' 0 obj\n<< /Type /XObject /Subtype /Image /Width '+W+' /Height '+H+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+image.length+' >>\nstream\n');put(image);put('\nendstream\nendobj\n');
  const draw='q 595 0 0 842 0 0 cm /I Do Q';obj(n+2,'<< /Length '+draw.length+' >>\nstream\n'+draw+'\nendstream');p.width=p.height=1;
 }
 const xref=bytes;put('xref\n0 '+offsets.length+'\n0000000000 65535 f \n');for(const pos of offsets.slice(1))put(String(pos).padStart(10,'0')+' 00000 n \n');put('trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF');return new Blob(chunks,{type:'application/pdf'});
}
