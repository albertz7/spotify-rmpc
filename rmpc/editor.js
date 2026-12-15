// One track picker across the library, queue, playlist, artist and search views.
const accountId=safe(()=>platform.UserAPI._user.username,'local');
const recentKey='rmpc.destinations.v1.'+accountId;
const canonical=u=>u?.replace(/^spotify:user:[^:]+:playlist:/,'spotify:playlist:');
let recentLists=safe(()=>JSON.parse(localStorage.getItem(recentKey)),[]);
if(!Array.isArray(recentLists))recentLists=[];
function rememberList(u){
 recentLists=[u,...recentLists.filter(v=>u!==v)].slice(0,40);
 safe(()=>localStorage.setItem(recentKey,JSON.stringify(recentLists)))
}
let destCache=null,destTime=0,pickerId=0,selectedTrack=null,editBusy=false,undoEdit=null;
const picker=$('destination'),quick=$('quickQueue'),queueAPI=()=>platform.PlayerAPI||origin();
function closePicker(){pickerId++;picker.hidden=true}
async function destinations(){
 if(destCache&&Date.now()-destTime<30000)return destCache;
 const r=await platform.RootlistAPI?.getContents?.().catch(()=>null);
 const all=r?.items?flatten(r.items):await content('');
 destCache=unique(all.filter(p=>p.uri?.includes(':playlist:')&&p.name&&!p.isBooklist)
  .filter(p=>p.canAddTo??p.canAdd??p.canEditItems??p.isOwnedBySelf??true)
  .map(p=>({...p,name:p.name.replace(/[\u200B-\u200D\uFEFF]/g,'').trim(),uri:canonical(p.uri)})));
 destTime=Date.now();return destCache
}
function byRecent(p){
 const i=recentLists.indexOf(p.uri);
 return i>=0?1e14-i:Date.parse(p.lastPlayedAt||p.addedAt)||0
}
function bindPicker(b,t){
 if(!/^spotify:(track|episode|local):/.test(t.uri))return;
 b.oncontextmenu=e=>{
  e.preventDefault();e.stopPropagation();
  if(b._track)selectTrack(b);
  execute(()=>showPicker(t,e.clientX,e.clientY,b))
 }
}
async function showPicker(t,x,y,b){
 const seq=++pickerId,field=$('destInput'),list=$('destItems'),title=$('destTitle');
 $('more').hidden=true;
 const caption=el('b','ellipsis',t.title);caption.title=t.title;
 title.replaceChildren(caption);
 if(!b._track)title.append(btn('+ Queue',()=>{closePicker();return enqueue(t)}));
 field.value='';field.oninput=null;list.textContent='Loading…';
 const rect=b.getBoundingClientRect();
 const left=x||rect.left+20,top=y||rect.bottom;
 picker.hidden=false;
 function positionPicker(){
  picker.style.left=clamp(left,5,Math.max(5,innerWidth-picker.offsetWidth-5))+'px';
  picker.style.top=clamp(top,5,Math.max(5,innerHeight-picker.offsetHeight-5))+'px'
 }
 positionPicker();field.focus({preventScroll:true});
 try{
  const choices=(await destinations()).slice().sort((a,b)=>Number(b.name.toLowerCase()==='playlist')-Number(a.name.toLowerCase()==='playlist')||byRecent(b)-byRecent(a));
  if(seq!==pickerId)return;
  function render(){
   list.replaceChildren();
   const q=field.value.trim().toLowerCase();
   const subset=q?choices.filter(p=>p.name.toLowerCase().includes(q)):choices.slice(0,6);
   for(const p of subset){
    const dest=btn('',()=>{closePicker();return addSong(p,t)});
    const cover=el('div','art');
    setArt(cover,(p.images||[]).map(i=>i.url||i),p.name);
    dest.append(cover,el('span','ellipsis',p.name));
    dest.title=p.name;
    if(opened?.uri===p.uri&&opened.rows.some(s=>s.uri===t.uri)){
     dest.disabled=true;dest.append(el('span','','✓'))
    }
    list.append(dest)
   }
   if(!subset.length)list.textContent=q?'No matching playlists.':'No editable playlists.';
   list.scrollTop=0
  }
  field.oninput=render;render();positionPicker()
 }catch{if(seq===pickerId){list.textContent='Could not load playlists.';positionPicker()}}
}
document.addEventListener('pointerdown',e=>{
 if(!picker.hidden&&!e.composedPath().includes(picker))closePicker()
},true);
function placeQuick(){
 const b=selectedTrack;
 quick.hidden=true;
 if(!b?.isConnected||!b._track?.uri||!b.offsetHeight)return;
 const box=b.getBoundingClientRect(),panel=b.closest('#tracks,#upcoming,#songRows,#results,#profileTracks,#personal,#statsRows')||b.parentElement;
 const view=panel.getBoundingClientRect();
 if(box.top<view.top-1||box.bottom>view.bottom+1)return;
 quick.style.cssText='left:'+box.left+'px;top:'+box.top+'px;height:'+box.height+'px';
 quick.hidden=false
}
function selectTrack(b){
 if(selectedTrack!==b)selectedTrack?.classList.remove('picked');
 selectedTrack=b;
 if(b){b.classList.add('picked');b.focus({preventScroll:true})}
 placeQuick()
}
root.addEventListener('scroll',placeQuick,true);
window.addEventListener('resize',()=>{closePicker();placeQuick()});
const resizeQuick=new ResizeObserver(placeQuick);
for(const id of ['tracks','songRows','upcoming','results','profile','listening'])resizeQuick.observe($(id));
quick.onclick=()=>{const b=selectedTrack;if(b?.isConnected){b.focus({preventScroll:true});execute(()=>enqueue(b._track))}};
async function enqueue(t){
 if(quick.disabled)return;
 quick.disabled=true;
 try{
  const api=queueAPI(),entries=[{uri:t.uri,uid:null}];
  if(api?.addToQueue)await api.addToQueue(entries);
  else await S.addToQueue(entries);
  notice('Queued · '+t.title)
 }finally{quick.disabled=false}
}
function bindTrack(b,t,play,edit=null){
 b._track=t;b._edit=edit;
 b.onclick=e=>{
  if(e.target.closest('.albumJump'))return;
  selectTrack(b);
  if(e.detail===0)execute(play)
 };
 b.ondblclick=e=>{if(!e.target.closest('.albumJump'))execute(play)};
 bindPicker(b,t);
 b.onkeydown=e=>{
  if(!['ArrowUp','ArrowDown'].includes(e.key))return;
  e.preventDefault();e.stopPropagation();
  const direction=e.key==='ArrowUp'?-1:1;
  const step=direction<0?'previousElementSibling':'nextElementSibling';
  let next=b[step];while(next?.disabled)next=next[step];
  if(!next?._track)return;
  if(e.altKey){if(edit&&next._edit===edit)execute(()=>moveTrack(b,next));return}
  next.scrollIntoView({block:'nearest'});selectTrack(next)
 };
 if(edit){
  b.draggable=true;
  b.ondragstart=e=>{selectTrack(b);e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',t.uri);movingTrack=b};
  b.ondragover=e=>{
   if(movingTrack!==b&&movingTrack?._edit===edit&&movingTrack.parentElement===b.parentElement){
    e.preventDefault();b.classList.add(movingTrack.compareDocumentPosition(b)&4?'afterRow':'beforeRow')
   }
  };
  b.ondragleave=clearDrop;
  b.ondrop=e=>{
   const from=movingTrack;movingTrack=null;clearDrop();
   if(!from||from===b||from._edit!==edit||from.parentElement!==b.parentElement)return;
   e.preventDefault();execute(()=>moveTrack(from,b))
  };
  b.ondragend=()=>{movingTrack=null;clearDrop()}
 }
}
let movingTrack=null;
function clearDrop(){root.querySelectorAll('.afterRow,.beforeRow').forEach(n=>n.classList.remove('afterRow','beforeRow'))}
function editorKey(e){
 const path=e.composedPath(),target=path[0],k=e.key;
 if(!picker.hidden){
  if(k==='Escape'){e.preventDefault();closePicker();selectedTrack?.focus({preventScroll:true})}
  else if(k==='Enter'&&target===$('destInput')){e.preventDefault();$('destItems').querySelector('button:not(:disabled)')?.click()}
  else if(['ArrowDown','ArrowUp'].includes(k)){
   e.preventDefault();const nodes=[$('destInput'),...$('destItems').querySelectorAll('button:not(:disabled)')];
   nodes[(nodes.indexOf(target)+(k==='ArrowDown'?1:-1)+nodes.length)%nodes.length].focus()
  }
  e.stopPropagation();return true
 }
 if(target===$('query')&&k!=='Escape'){
  if(k==='Enter'&&!e.isComposing){e.preventDefault();searchMusic(true)}
  if(k==='ArrowDown'){e.preventDefault();$('results').querySelector('.item,.musicLine')?.focus()}
  e.stopPropagation();return true
 }
 if(target.tagName==='INPUT')return false;
 if(path.includes(host)&&undoEdit&&(e.ctrlKey||e.metaKey)&&k.toLowerCase()==='z'){
  e.preventDefault();e.stopPropagation();execute(undoLast);return true
 }
 if(!selectedTrack||target!==selectedTrack||!target.isConnected)return false;
 if(['Delete','Backspace','+'].includes(k)){
  e.preventDefault();e.stopPropagation();
  if(!e.repeat)execute(()=>k==='+'?enqueue(target._track):removeTrack(target));
  return true
 }
 return false
}
function renderQueueRows(list,rows,compact=false){
 const prev=list.contains(selectedTrack)?selectedTrack._track:null,scroll=list.scrollTop;
 const keepFocus=prev&&root.activeElement===selectedTrack;
 if(prev)selectTrack(null);
 list.replaceChildren();
 let focus;
 idx=Math.max(0,rows.findIndex(t=>t.now));
 rows.forEach((t,i)=>{
  const b=el('button',(compact?'mini':'row')+(t.now?(compact?' now':' current'):''));
  b.title=t.artist+' — '+t.title+' · Double-click or Enter to play';
  const len=t.len?fmt(t.len):'–';
  for(const s of compact?[(t.now?'▶ ':'')+t.title,len]:[t.artist,t.title,t.album,len])b.append(el('span','ellipsis',s||'—'));
  if(!compact&&t.album){
   const album=b.children[2];album.className='albumJump';album.title='Open '+t.album;
   album.onclick=e=>{e.stopPropagation();execute(()=>albumForTrack(t))}
  }
  bindTrack(b,t,()=>playRow(t),t.upcoming?'queue':null);
  if(prev&&t.uid&&prev.uid===t.uid&&prev.uri===t.uri)focus=b;
  list.append(b)
 });
 if(focus){list.scrollTop=scroll;if(keepFocus)selectTrack(focus)}
 else list.scrollTop=!compact&&idx>0?(idx-1)*list.children[0].offsetHeight:0
}
$('cover').onclick=()=>execute(()=>albumForTrack(track));
$('cover').title='Open album';
$('album').onclick=()=>execute(()=>albumForTrack(track));
const trackRef=t=>({uri:t.uri,uid:t.uid});
function locate(rows,t){
 if(!t?.uid||rows.some(r=>r.uri===t.uri&&!r.uid))return -1;
 const index=rows.findIndex(x=>x.uid===t.uid&&x.uri===t.uri);
 return index>=0&&rows.filter(x=>x.uid===t.uid).length===1?index:-1
}
function verifyEdit(ok,msg='This list changed. Reopen it and try again.'){
 if(!ok)throw Object.assign(Error(msg),{display:msg})
}
async function writeMusic(fn){
 if(editBusy)return notice('Finishing the previous edit…');
 editBusy=true;
 try{await fn()}
 catch(e){console.warn('[rmpc] edit',e);notice(e.display||'Spotify could not apply the edit. Check playlist permissions.')}
 finally{editBusy=false}
}
async function addSong(p,t){
 await writeMusic(async()=>{
  const api=platform.PlaylistAPI;
  if(api.getItem&&await api.getItem(p.uri,t.uri))return notice('Already in '+p.name);
  await api.add(p.uri,[t.uri],{after:'end'},{silent:true});
  rememberList(p.uri);notice('Added to '+p.name);
  if(opened?.uri===p.uri)await reloadPage(opened)
 })
}
async function reloadPage(page){
 if(opened!==page)return;
 const scroll=$('songRows').scrollTop;
 opened={...page,rows:[],buttons:new Map(),ms:0,rendered:0,done:false,current:null};
 if($('songRows').contains(selectedTrack))selectTrack(null);
 $('songRows').replaceChildren();
 const next=opened;
 await loadSongs(next);
 if(opened===next)$('songRows').scrollTop=scroll
}
async function editRows(owner){
 if(owner==='queue')return (queueData().nextTracks||[]).map(raw);
 verifyEdit(owner===opened&&owner.done&&!owner.failed&&!owner.album);
 const api=platform.PlaylistAPI;
 const info=await api.getMetadata(owner.uri);
 verifyEdit((info?.canEditItems??info?.capabilities?.canEditItems??info?.isOwnedBySelf??owner.info?.isOwnedBySelf)===true,'This playlist is read-only.');
 verifyEdit(owner===opened);
 return owner.rows
}
function undoNotice(label,fn){
 undoEdit=fn;notice(label);
 $('notice').append(btn('Undo',undoLast,'undo'))
}
async function undoLast(){
 if(!undoEdit)return;
 await writeMusic(async()=>{
  const fn=undoEdit;undoEdit=null;await fn();notice('Edit undone.')
 })
}
async function editTrack(b,dest){
 const owner=b._edit,t=b._track;
 if(!owner)return;
 const q=owner==='queue',api=q?queueAPI():platform.PlaylistAPI;
 if(!q&&dest&&$('songFilter').value.trim())return notice('Clear the filter to reorder tracks.');
 const rows=await editRows(owner),i=locate(rows,t);
 verifyEdit(owner==='queue'?['Queue','Playlist'].includes(mode):mode==='Playlist');
 verifyEdit(i>=0&&b.isConnected,'Cannot safely identify this track. Reopen the list and retry.');
 const j=dest?locate(rows,dest._track):-1;
 if(dest)verifyEdit(j>=0&&i!==j&&dest.isConnected);
 const ref=trackRef(t);
 const adjacent=rows[i+1]||rows[i-1];
 if(adjacent)verifyEdit(locate(rows,adjacent)>=0);
 const restore=adjacent?{[rows[i+1]?'before':'after']:trackRef(adjacent)}:{after:'end'};
 async function move(to){
  if(q)await api.reorderQueue([ref],to);
  else await api.move(owner.uri,[ref],to)
 }
 if(dest)await move({[j<i?'before':'after']:trackRef(rows[j])});
 else if(q)await api.removeFromQueue([ref]);
 else await api.remove(owner.uri,[ref]);
 if(q){key='';refreshQueueIfActive()}
 else if(owner===opened){
  rows.splice(i,1);
  if(dest)rows.splice(j,0,t);
  else owner.ms-=t.len;
  rows.forEach((r,n)=>r.index=n);
  const scroll=$('songRows').scrollTop;
  renderSongs(true);$('songRows').scrollTop=scroll;
  if(dest&&mode==='Playlist'){
   const n=owner.buttons.get(t.uri)?.find(b=>b.dataset.uid===t.uid);
   if(n){n.scrollIntoView({block:'nearest'});selectTrack(n)}
  }
 }
 undoNotice((dest?'Moved · ':'Removed · ')+t.title,async()=>{
  if(q){
   const now=(queueData().nextTracks||[]).map(raw);
   if(adjacent)verifyEdit(locate(now,adjacent)>=0);
   if(dest)verifyEdit(locate(now,t)>=0);
   else verifyEdit(locate(now,t)<0)
  }
  if(dest)await move(restore);
  else if(!q)await api.add(owner.uri,[t.uri],restore,{silent:true});
  else if(adjacent)await api.insertIntoQueue([{uri:t.uri,uid:null}],restore);
  else await api.addToQueue([{uri:t.uri,uid:null}]);
  if(q){key='';refreshQueueIfActive()}
  else if(opened?.uri===owner.uri)await reloadPage(opened)
 })
}
function refreshQueueIfActive(){if(mode==='Queue'||mode==='Playlist')refreshQueue()}
const removeTrack=b=>writeMusic(()=>editTrack(b,null));
const moveTrack=(b,to)=>writeMusic(()=>editTrack(b,to));
