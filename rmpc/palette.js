// Queue color roles use OKLCH. Keep perceived brightness stable as the cover hue changes.
// The sampled pixels are either RGBA or a small weighted histogram in the silent preview.
function coverPalette(pixels,original,histogram=false){
 const rad=Math.PI/180;
 function lch(r,g,b){
  const lin=v=>(v/=255)<=.04045?v/12.92:((v+.055)/1.055)**2.4;
  r=lin(r);g=lin(g);b=lin(b);
  const l=Math.cbrt(.412221*r+.536333*g+.051446*b);
  const m=Math.cbrt(.211903*r+.680700*g+.107397*b);
  const s=Math.cbrt(.088302*r+.281719*g+.629979*b);
  const a=1.977998*l-2.428592*m+.450594*s,y=.025904*l+.782772*m-.808676*s;
  return [.210454*l+.793618*m-.004072*s,Math.hypot(a,y),Math.atan2(y,a)/rad]
 }
 function hex(L,C,h){
  // Reduce chroma into sRGB instead of clipping individual channels and shifting hue.
  for(;;C*=.93){
   const a=C*Math.cos(h*rad),b=C*Math.sin(h*rad);
   const l=(L+.396338*a+.215804*b)**3,m=(L-.105561*a-.063854*b)**3,s=(L-.089484*a-1.291486*b)**3;
   const rgb=[4.076742*l-3.307712*m+.23097*s,-1.268438*l+2.609757*m-.341319*s,-.004196*l-.703419*m+1.707615*s];
   if(rgb.every(v=>v>=0&&v<=1))return '#'+rgb.map(v=>Math.round(255*(v<=.0031308?12.92*v:1.055*v**(1/2.4)-.055)).toString(16).padStart(2,'0')).join('')
  }
 }
 const bins=Array.from({length:36},()=>({x:0,y:0,w:0,c:0}));
 let size=0;
 for(let i=0;i<pixels.length;i+=4){
  const n=histogram?pixels[i+3]:pixels[i+3]/255;
  size+=n;
  const [L,C,h]=lch(pixels[i],pixels[i+1],pixels[i+2]);
  if(L<.16||L>.965||C<.027)continue;
  const weight=n*Math.min(C,.2)**1.4*(1-Math.abs(L-.60));
  for(let d=-3;d<=3;d++){
   const bin=bins[(Math.round(h/10)+d+36)%36], w=weight*(1-Math.abs(d)/4);
   bin.x+=w*Math.cos(h*rad);bin.y+=w*Math.sin(h*rad);bin.w+=w;bin.c+=C*w
  }
 }
 const main=bins.sort((a,b)=>b.w-a.w)[0];
 if(!size||main.w<size*.00032)return original;
 const h=Math.atan2(main.y,main.x)/rad, richness=Math.min(1,main.c/main.w*5);
 // Retain the original near-black ground, bright selection, contrasting artist and
 // stepped sweep. Rotate every stop by the same angle as the original blue accent.
 const hue=code=>lch(...code.match(/../g).map(x=>parseInt(x,16)));
 const offset=h-hue(original.accent.slice(1))[2];
 return {
  bg:hex(.203,.012+.007*richness,h),bar:hex(.256,.023,h),fg:hex(.862,.042,h),
  dim:hex(.644,.047,h),accent:hex(.754,.085+.057*richness,h),
  gold:hex(.794,.113,hue(original.gold.slice(1))[2]+offset),select:hex(.307,.05,h),
  meter:original.meter.map(code=>{
   const [L,C,H]=hue(code.slice(1));return hex(L,C*(.73+.27*richness),H+offset)
  })
 }
}
