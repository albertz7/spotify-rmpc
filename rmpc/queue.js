const original=/*PALETTE*/null;
let palette=original,painted=null,coverRequest=0;
const spectrum=$('meter');
const spectrumKey='rmpc.spectrum.v1';
let hideSpectrum=safe(()=>localStorage.getItem(spectrumKey)==='hidden',false);
function toggleSpectrum(){
 hideSpectrum=!hideSpectrum;
 safe(()=>localStorage.setItem(spectrumKey,hideSpectrum?'hidden':'shown'));
 $('more').hidden=true;updateMeter()
}
let frame=0,visiblePalette=original;
function paintQueue(){
 const p=playing&&uri&&!ref?palette:original;
 if(p===painted)return;
 painted=p;
 cancelAnimationFrame(frame);
 if(noMotion.matches||ref||document.hidden){drawPalette(p);return}
 const from=visiblePalette,start=performance.now();
 function blend(now){
  const t=clamp((now-start)/265,0,1);
  if(t>=1){drawPalette(p);return}
  const w=t*t*(3-2*t);
  const mix=(a,b)=>'#'+[1,3,5].map(i=>{
   const x=parseInt(a.slice(i,i+2),16),y=parseInt(b.slice(i,i+2),16);
   return Math.round(x+(y-x)*w).toString(16).padStart(2,'0')
  }).join('');
  const mid={};
  for(const k of Object.keys(p))mid[k]=k==='meter'?p[k].map((c,i)=>mix(from[k][i],c)):mix(from[k],p[k]);
  drawPalette(mid);frame=requestAnimationFrame(blend)
 }
 frame=requestAnimationFrame(blend)
}
function drawPalette(p){
 visiblePalette=p;
 for(const [k,v] of Object.entries(p))if(k!=='meter')shell.style.setProperty('--'+k,v);
 const gradient=p.meter.map((c,i)=>c+' '+i*100/14+'% '+(i+1)*100/14+'%').join(',');
 spectrum.style.setProperty('--spectrum','linear-gradient(to top,'+gradient+')')
}
async function sampleCover(t){
 const job=++coverRequest;
 let result=original;
 if(demo)result=coverPalette(S.rmpcExample.samples[Number(t.uri?.split(':').pop())]||[],original,true);
 else{
  // A separate anonymous image keeps the visible cover intact if a CDN denies canvas access.
  for(const url of new Set(t.cover.map(imageUrl).filter(Boolean))){
   if(job!==coverRequest)return;
   try{
    const img=new Image();img.crossOrigin='anonymous';img.src=url;
    await img.decode();
    if(job!==coverRequest)return;
    const canvas=el('canvas');canvas.width=canvas.height=48;
    const ctx=canvas.getContext('2d');ctx.drawImage(img,0,0,48,48);
    result=coverPalette(ctx.getImageData(0,0,48,48).data,original);
    break
   }catch{}
  }
 }
 if(job===coverRequest){palette=result;paintQueue()}
}
function meter(values){
 const empty=!values?.length;
 if(spectrum.hidden!==empty){
  $('right').classList.toggle('plain',empty);spectrum.hidden=empty;
  if(!empty&&!ref&&mode==='Queue'){
   const list=$('tracks'),row=list.children[idx];
   if(row&&row.offsetTop-list.offsetTop>=list.scrollTop+list.clientHeight)list.scrollTop=Math.max(0,(idx-1)*row.offsetHeight)
  }
 }
 if(empty)return;
 if(spectrum.children.length!==values.length)
  spectrum.replaceChildren(...Array.from(values,()=>el('i')));
 values.forEach((n,i)=>{
  const bar=spectrum.children[i],height=clamp(Math.round(n),0,14);
  if(height!==bar._height){
   bar._height=height;bar.style.setProperty('--cut',(14-height)*100/14+'%')
  }
 })
}
let socket=null,retryAt=0,lastPacket=0;
const floor=new Array(23).fill(0);
function disconnect(){
 const old=socket;socket=null;old?.close();
 if(old)retryAt=0;
 if(!spectrum.hidden)meter(null)
}
function updateMeter(){
 if(!ref&&hideSpectrum){disconnect();return}
 if(demo){if(mode==='Queue'||mode==='Playlist')meter(S.rmpcExample.levels);return}
 if((mode!=='Queue'&&mode!=='Playlist')||document.hidden||!uri||!readControl('play')){disconnect();return}
 const now=performance.now();
 if(socket){
  if(now-lastPacket>2500){disconnect();meter(null);retryAt=now+2500}
  return
 }
 if(now<retryAt)return;
 retryAt=now+5000;
 try{
  const ws=socket=new WebSocket('ws://127.0.0.1:17643/rmpc-spectrum-v1');
  lastPacket=now;ws.binaryType='arraybuffer';
  ws.onmessage=({data})=>{
   if(socket!==ws||!(data instanceof ArrayBuffer)||data.byteLength!==23)return;
   lastPacket=performance.now();
   spectrum.title='Spotify · Live spectrum · 35 Hz – 16 kHz';
   meter(new Uint8Array(data))
  };
  ws.onclose=()=>{if(socket===ws){socket=null;meter(null);retryAt=performance.now()+4500}}
 }catch{meter(null)}
}
document.addEventListener('visibilitychange',updateMeter);
window.addEventListener('pagehide',disconnect);
