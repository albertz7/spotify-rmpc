function jamBoard(area,send){
 const view=$('jPaper'),rail=$('jRail');
 const overlay=makeLyricsOverlay(view,rail,seek,noMotion);
 const svg=tag=>document.createElementNS('http://www.w3.org/2000/svg',tag);
 const ink=svg('svg');
 ink.setAttribute('viewBox','0 0 1200 1200');
 ink.setAttribute('fill','none');
 ink.setAttribute('stroke-linecap','round');
 ink.setAttribute('stroke-linejoin','round');
 let rendered,trackId='',animation=0,start=null,drawing=false;
 function tick(){
  if(uri&&!lyricState)loadLyrics();
  const key=/^spotify:track:[a-zA-Z0-9]+$/.test(uri)?uri:"";
  if(rendered===lyrics&&trackId===key)return;
  stop();rendered=lyrics;trackId=key;
  overlay.setLines(lyrics);rail.append(ink);redraw()
 }
 function follow(now){
  if(mode!=='Jam'){animation=0;return}
  if(pointer===null&&!document.hidden&&rendered===lyrics)
   overlay.frame(now,seeking?+$('seek').value:now<seekGuard?time:position());
  animation=requestAnimationFrame(follow)
 }
 function show(){
  overlay.reflow();
  if(!animation)animation=requestAnimationFrame(follow)
 }
 const colors=['#7dcfff','#ff9eaa','#e0af68','#9ece6a','#bb9af7','#e1e6ff'];
 const names=['Sky','Rose','Amber','Leaf','Lilac','Chalk'];
 const sizes=[3,7,14];
 const mine=[],theirs=[];
 let color=0,width=0,clock=0,guest=false,pointer=null,frame=0;
 // The SVG moves with Vinyl's lyric rail. Both axes use the same width-based scale.
 function paint(){
  frame=0;
  $('jUndo').disabled=$('jClear').disabled=!mine.some(s=>s.id===trackId);
  const strokes=guest?[...theirs,...mine]:[...mine,...theirs];
  const visible=strokes.filter(s=>s.id===trackId).sort((a,b)=>a.t-b.t);
  ink.replaceChildren(...visible.map(s=>{
   if(!s.path){
    s.path=svg('polyline');s.path.setAttribute('stroke',colors[s.c]);
    s.path.setAttribute('stroke-width',sizes[s.w])
   }
   if(s.count!==s.points.length){
    const p=s.points;
    s.path.setAttribute('points',p.length===2?[...p,p[0]+.01,p[1]].join(' '):p.join(' '));
    s.count=p.length
   }
   return s.path
  }))
 }
 function redraw(){if(!frame)frame=requestAnimationFrame(paint)}
 function select(i){
  color=i;
  Array.from($('jColors').children).forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)))
 }
 colors.forEach((value,i)=>{
  const b=btn('',()=>select(i));b.style.backgroundColor=value;b.title=names[i];
  b.setAttribute('aria-label',names[i]);$('jColors').append(b)
 });
 $('jSize').onclick=()=>{
  width=(width+1)%sizes.length;
  $('jSize').textContent='Pen · '+sizes[width]
 };
 function point(e){
  const r=rail.getBoundingClientRect(),scale=1200/r.width;
  return [Math.round(clamp((e.clientX-r.left)*scale,0,1200)),Math.round(clamp((e.clientY-r.top)*scale,-10000,1000000))]
 }
 function add(list,s){
  if(list.length===200)list.shift();
  list.push(s);redraw()
 }
 function stop(){
  if(pointer!==null&&view.hasPointerCapture(pointer))view.releasePointerCapture(pointer);
  pointer=null
 }
 view.onpointerdown=e=>{
  if(e.button!==0||pointer!==null)return;
  e.preventDefault();view.setPointerCapture(e.pointerId);pointer=e.pointerId;
  let line=e.target.closest('button');
  if(line){
   const range=document.createRange();range.selectNodeContents(line);
   if(!Array.from(range.getClientRects()).some(r=>e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom))line=null
  }
  start={x:e.clientX,y:e.clientY,line,p:point(e)};
  drawing=false
 };
 function begin(){
  drawing=true;
  const s={id:trackId,t:++clock,c:color,w:width,points:start.p};
  add(mine,s);send({k:'ink',...s})
 }
 view.onpointermove=e=>{
  if(e.pointerId!==pointer)return;
  if(!drawing){
   if(Math.hypot(e.clientX-start.x,e.clientY-start.y)<3)return;
   begin()
  }
  const s=mine.at(-1),p=point(e);
  if(s.points.length>=8192)return stop();
  if(p[0]===s.points.at(-2)&&p[1]===s.points.at(-1))return;
  s.points.push(...p);send({k:'move',t:s.t,points:p});redraw()
 };
 view.onpointerup=e=>{
  if(e.pointerId!==pointer)return;
  if(!drawing){
   if(start.line)start.line.click();
   else if(!view.classList.contains('reading'))begin();
   else overlay.resync(position())
  }
  stop()
 };
 view.onpointercancel=view.onlostpointercapture=e=>{if(e.pointerId===pointer)stop()};
 view.addEventListener('wheel',e=>{if(pointer!==null){e.preventDefault();e.stopImmediatePropagation()}},{capture:true,passive:false});
 function remove(list,id,all){
  for(let i=list.length-1;i>=0;i--)if(list[i].id===id){
   list.splice(i,1);if(!all)break
  }
  redraw()
 }
 for(const k of ['undo','clear'])$(k==='undo'?'jUndo':'jClear').onclick=()=>{
  stop();remove(mine,trackId,k==='clear');send({k,id:trackId})
 };
 function receive({k,t,c,w,points,id}){
  if(k!=='move'&&(typeof id!=='string'||(id&&!/^spotify:track:[a-zA-Z0-9]{1,32}$/.test(id))))return;
  if(k==='undo'||k==='clear')return remove(theirs,id,k==='clear');
  if(!Array.isArray(points)||points.length!==2||!points.every(Number.isInteger)||points[0]<0||points[0]>1200||points[1]<-10000||points[1]>1000000)return;
  if(k==='ink'&&Number.isSafeInteger(t)&&t>0&&t<1e12&&Number.isInteger(c)&&colors[c]&&Number.isInteger(w)&&sizes[w]){
   clock=Math.max(clock,t);add(theirs,{id,t,c,w,points})
  }else if(k==='move'){
   const s=theirs.at(-1);
   if(s&&s.t===t&&s.points.length<8192){s.points.push(...points);redraw()}
  }
 }
 function reset(second){
  stop();guest=second;mine.length=theirs.length=clock=0;select(guest?1:0);redraw()
 }
 reset(false);
 return {reset,receive,stop,tick,show}
}
