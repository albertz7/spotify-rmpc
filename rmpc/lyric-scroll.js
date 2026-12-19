// Adapted from SplashFix's Spicetify Lyrics Overlay v5 (Apache-2.0).
// https://github.com/SplashFix/spicetify-lyrics-plus/blob/main/spicetify-lyrics-overlay.js
// Changes for Vinyl: keep one rail per track, use fractional pixel offsets,
// share the player's animation frame, and recenter wrapped lines on resize.
function makeLyricsOverlay(view, rail, seekTo, reducedMotion) {
 let lines=[], nodes=[], currentIdx=-1, position=0, animation=null, manualUntil=0;
 let lastScrollTarget=null, dirty=true, lastTime=-1;
 let wheel=null;
 function glide(now){
  if(!wheel)return;
  const {from,target,stamp,plain}=wheel;
  // Accumulate notches into one destination, independent of monitor refresh rate.
  const fraction=1-Math.exp(-Math.max(0,now-stamp)/67);
  let y=from+(target-from)*fraction;
  if(reducedMotion.matches||Math.abs(target-y)<.35){y=target;wheel=null}
  else {wheel.from=y;wheel.stamp=Math.max(now,stamp)}
  if(plain)view.scrollTop=y;else move(y)
 }
 const observer=new ResizeObserver(()=>{ dirty=true });
 observer.observe(view);observer.observe(rail);
 function move(y){
  position=y;
  rail.style.transform='translate3d(0,'+(-y)+'px,0)'
 }
 function animateLyricsScroll(targetTop, instant){
  wheel=null;
  const endTop=targetTop;
  if(!instant&&lastScrollTarget!==null&&Math.abs(endTop-lastScrollTarget)<2)return;
  lastScrollTarget=endTop;
  const distance=Math.abs(endTop-position);
  if(instant||reducedMotion.matches||distance<1){
   animation=null;move(endTop);return
  }
  animation={from:position,to:endTop,start:performance.now(),
   duration:Math.max(260,Math.min(480,distance*.88))}
 }
 function step(now){
  if(!animation)return;
  const {from,to,start,duration}=animation;
  const progress=Math.max(0,Math.min(1,(now-start)/duration));
  const eased=(-(Math.cos(Math.PI*progress)-1))/2;
  const nextTop=from+(to-from)*eased;
  if(reducedMotion.matches||progress>=1||Math.abs(to-nextTop)<=.35){
   move(to);animation=null
  }else move(nextTop)
 }
 function updateHighlight(progress, force=false){
  if(!lines.length||view.classList.contains('plainLyrics')||!view.clientHeight)return;
  let lo=0, hi=lines.length-1, idx=0;
  while(lo<=hi){
   const mid=(lo+hi)>>1;
   if(lines[mid].ms<=progress){idx=mid;lo=mid+1}
   else hi=mid-1
  }
  // Ignore small backward playback corrections at a line boundary.
  if(!force&&idx<currentIdx&&lines[currentIdx].ms-progress<110)idx=currentIdx;
  const now=performance.now();
  const manual=manualUntil>now;
  if(manualUntil&&!manual){manualUntil=0;force=true;view.classList.remove('reading')}
  if(idx===currentIdx&&!dirty&&!force)return;
  const instant=dirty||currentIdx<0||Math.abs(currentIdx-idx)>5;
  const previous=currentIdx;
  currentIdx=idx;dirty=false;
  const activeEl=nodes[idx];
  if(previous!==idx){
   if(previous>=0){
    nodes[previous].classList.remove('lit');nodes[previous].tabIndex=-1;
    nodes[previous].removeAttribute('aria-current')
   }
   activeEl.classList.add('lit');activeEl.tabIndex=0;activeEl.setAttribute('aria-current','true');
   const fade=[.48,.34,.24,.15,.09];
   const paint=anchor=>{
    for(let j=Math.max(0,anchor-5);j<=Math.min(nodes.length-1,anchor+5);j++){
     const dist=j-idx;
     const opacity=dist===0 ? 1 : dist<0 ? (dist===-1 ? .23 : .13) : (fade[dist-1]||.09);
     nodes[j].style.setProperty('--opacity',opacity)
    }
   };
   paint(previous);paint(idx)
  }
  if(!manual)animateLyricsScroll(activeEl.offsetTop+activeEl.offsetHeight/2-view.clientHeight*.40,instant)
 }
 function setLines(next){
  wheel=null;
  lines=next;currentIdx=-1;dirty=true;manualUntil=0;lastTime=-1;
  lastScrollTarget=null;animation=null;view.classList.remove('reading');
  const plain=next[0]?.ms===null;
  view.classList.toggle('plainLyrics',plain);
  view.scrollTop=0;move(0);
  if(plain){
   nodes=[];dirty=false;
   rail.replaceChildren(...lines.map(l=>{const line=document.createElement('div');line.textContent=l.text;return line}));
   return
  }
  nodes=lines.map(l=>{
   const b=document.createElement('button');b.textContent=l.text;b.tabIndex=-1;
   b.onclick=()=>{manualUntil=0;view.classList.remove('reading');seekTo(l.ms);updateHighlight(l.ms,true)};
   return b
  });
  rail.replaceChildren(...nodes)
 }
 view.addEventListener('wheel',e=>{
  if(!lines.length||view.inert||e.ctrlKey||!e.deltaY)return;
  e.preventDefault();
  const plain=view.classList.contains('plainLyrics'),now=performance.now();
  if(!plain){
   animation=null;manualUntil=now+2300;
   view.classList.add('reading');lastScrollTarget=null
  }
  const shift=e.deltaY*(e.deltaMode===1?22:e.deltaMode===2?view.clientHeight:1);
  const from=wheel?.from??(plain?view.scrollTop:position);
  const base=wheel&&Math.sign(shift)===Math.sign(wheel.target-from)?wheel.target:from;
  const min=plain?0:-view.clientHeight*.4;
  const max=plain?view.scrollHeight-view.clientHeight:rail.offsetHeight+min;
  wheel={from,target:Math.max(min,Math.min(max,base+shift)),stamp:wheel?.stamp??now,plain};
  if(reducedMotion.matches)glide(now)
 },{passive:false});
 return {setLines, updateHighlight,
  resync(progress){
   if(!manualUntil)return;
   manualUntil=0;wheel=null;view.classList.remove('reading');
   updateHighlight(progress,true)
  },
  frame(now,progress){
   glide(now);
   if(view.classList.contains("plainLyrics"))return;
   if(dirty||manualUntil||Math.abs(lastTime-progress)>16){updateHighlight(progress);lastTime=progress}
   step(now)
  },
  reflow(){wheel=null;dirty=true;animation=null;manualUntil=0;view.classList.remove('reading')}
 }
}
