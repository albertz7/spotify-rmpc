let opened=null;
function closePlaylist(){
 const old=opened;if(!old)return;
 opened=null;switchTo(old.source,old)
}
$('backList').onclick=closePlaylist;
async function playPlaylist(t,button){
 if(button.disabled)return;
 button.disabled=true;
 try{
  const target=canonical(t.uri);
  await playItem({...t,uri:target});
  if(target.startsWith('spotify:playlist:'))rememberList(target)
 }finally{button.disabled=false}
}
$('playPlaylist').onclick=()=>execute(()=>playPlaylist(opened.info,$('playPlaylist')));
$('songFilter').oninput=()=>renderSongs(true);
function renderSideQueue(rows){
 const panel=$('upcoming');
 renderQueueRows(panel,rows,true);
 if(!rows.length)panel.textContent='Queue empty'
}
function playSong(page,t){
 if(demo)return S.rmpcExample.play(t);
 const log={featureIdentifier:page.album?'album':'playlist',referrerIdentifier:'other'};
 const options={skipTo:t.uid?{uri:t.uri,uid:t.uid}:{uri:t.uri,index:t.index}};
 return origin()?.play?origin().play({uri:page.uri},log,options):P.playUri(page.uri,log,options)
}
function markCurrent(){
 if(!opened)return;
 const token=[uri,track.uid,playing].join('/');
 if(opened.token===token)return;
 opened.token=token;
 const old=opened.current;
 if(old){old.classList.remove('now');old.firstChild.textContent=old.dataset.number}
 const matches=opened.buttons.get(uri)||[];
 const b=opened.current=matches.find(n=>n.dataset.uid===track.uid)||matches[0];
 if(b){b.classList.add('now');if(playing)b.firstChild.textContent='▶'}
}
function renderSongs(reset=false){
 const page=opened;if(!page)return;
 const list=$('songRows'),q=$('songFilter').value.trim().toLowerCase();
 if(reset){
  if(list.contains(selectedTrack))selectTrack(null);
  list.replaceChildren();list.scrollTop=0;page.buttons=new Map();page.rendered=0
 }
 const frag=document.createDocumentFragment();
 for(const t of page.rows.slice(page.rendered)){
  if(q&&![t.title,t.artist,t.album].some(s=>s.toLowerCase().includes(q)))continue;
  const b=el('button','songRow');
  b.disabled=!t.uri||t.unavailable;
  b.dataset.number=t.index+1;b.dataset.uid=t.uid||'';
  b.title=[t.artist,t.title,t.album].filter(Boolean).join(' — ');
  for(const s of [t.index+1,t.artist,t.title||'Unavailable',t.album,t.len?fmt(t.len):'—'])b.append(el('span','ellipsis',s||'—'));
  if(!b.disabled)bindTrack(b,t,()=>playSong(page,t),page.album?null:page);
  if(!page.buttons.has(t.uri))page.buttons.set(t.uri,[]);
  page.buttons.get(t.uri).push(b);frag.append(b)
 }
 page.rendered=page.rows.length;
 $('playPlaylist').disabled=page.done&&!page.rows.some(t=>t.uri&&!t.unavailable);
 list.querySelector('.status')?.remove();list.append(frag);
 page.token=null;markCurrent();
 const mins=Math.floor(page.ms/60000),n=page.rows.length;
 $('songCount').textContent=(q?list.childElementCount+' / ':'')+n+(n===1?' track':' tracks')+' · '+(mins>=60?Math.floor(mins/60)+'h ':'')+mins%60+'m';
 if(page.failed)list.append(btn('Couldn’t load tracks · Retry',()=>loadSongs(page),'status'));
 else if(!page.done)list.append(el('div','status','Loading…'));
 else if(!list.childElementCount)list.append(el('div','status',n?'No matches.':'Empty playlist.'))
}
function openPlaylist(t){
 const page=opened={source:mode,album:t.uri.startsWith('spotify:album:'),info:t,query:$('filter').value,scroll:$('list').scrollTop,
  uri:t.uri.replace(/^spotify:user:[^:]+:playlist:/,'spotify:playlist:'),rows:[],buttons:new Map(),ms:0,rendered:0};
 const playButton=$('playPlaylist');
 playButton.hidden=false;
 playButton.title=page.album?'Play album':'Play playlist';
 playButton.setAttribute('aria-label',playButton.title);
 $('playlistName').textContent=t.name||t.title||(page.album?'Album':'Playlist');
 $('backList').setAttribute('aria-label','Back to '+mode);
 if(!page.album)rememberList(page.uri);
 $('songFilter').value='';$('songRows').replaceChildren();
 switchTo('Playlist');$('songRows').scrollTop=0;
 return loadSongs(page)
}
async function loadSongs(page){
 page.failed=false;renderSongs();
 try{
  while(opened===page){
   const offset=page.rows.length,limit=100;
   const data=demo?{items:S.rmpcExample.rows,totalLength:S.rmpcExample.rows.length}:page.album?await albumTracks(page,offset):await platform.PlaylistAPI.getContents(page.uri,{offset,limit,trackExtensions:[]});
   if(opened!==page)return;
   if(!Array.isArray(data?.items))throw Error('Missing playlist items');
   const total=data.totalLength??data.total;
   if(!data.items.length&&offset<total)throw Error('Incomplete playlist');
   for(const item of data.items){
    const t=demo||page.album?{...item}:raw(item);
    t.index=page.rows.length;t.uid=item?.uid||t.uid;
    t.unavailable=t.unavailable||item?.isPlayable===false||item?.track?.isPlayable===false||item?.playability?.playable===false;
    page.rows.push(t);page.ms+=t.len||0
   }
   page.done=total!=null?page.rows.length>=total:data.items.length<limit;
   renderSongs();if(page.done)return
  }
 }catch(err){
  if(opened===page){console.warn('[rmpc] Playlist',err);page.failed=true;renderSongs()}
 }
}
