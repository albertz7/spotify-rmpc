// Prefer the running client's definitions. The desktop search bundle can be lazy-loaded.
const bundledQueries=/*QUERIES*/{};
async function musicQuery(name,variables){
 const gql=S.GraphQL,hash=bundledQueries[name];
 const definition=gql?.Definitions?.[name]||(hash&&{name,operation:'query',sha256Hash:hash,value:null});
 if(!definition||!gql?.Request)throw Error(name+' unavailable');
 return (await gql.Request(definition,variables))?.data
}
const arrayOf=a=>Array.isArray(a)?a:Array.isArray(a?.items)?a.items:[];
const artOf=a=>arrayOf(a?.coverArt?.sources||a?.visuals?.avatarImage?.sources||a?.images?.items?.[0]?.sources||a?.images?.sources||a?.images).map(x=>x?.url||x?.src||x).filter(Boolean);
function normalizeSong(entry,parent){
 const value=entry?.item||entry;
 const t=value?.track||value?.data||value;
 if(!t?.uri?.startsWith('spotify:track:'))return null;
 const album=t.albumOfTrack||t.album||parent;
 const artists=arrayOf(t.artists).map(x=>({uri:x.uri,name:x.profile?.name||x.name})).filter(x=>x.name);
 return {uri:t.uri,uid:entry.uid||t.uid,title:t.name||t.title||'',artist:artists.map(x=>x.name).join(', '),artists,
  len:Number(t.duration?.totalMilliseconds||t.duration?.milliseconds||t.duration_ms||t.trackDuration?.totalMilliseconds)||0,
  album:album?.name||'',albumUri:album?.uri,cover:artOf(album),unavailable:t.playability?.playable===false||t.is_playable===false}
}
async function albumTracks(page,offset){
 const limit=50;
 try{
  const a=(await musicQuery('getAlbum',{uri:page.uri,locale:navigator.language,offset,limit}))?.albumUnion;
  const tracks=a?.tracksV2||a?.tracks;
  if(!tracks?.items)throw Error('No album');
  return {items:tracks.items.map(x=>normalizeSong(x,a)||{unavailable:true}),totalLength:tracks.totalCount??offset+tracks.items.length}
 }catch{
  const r=await S.CosmosAsync.get('https://api.spotify.com/v1/albums/'+page.uri.split(':').pop()+'/tracks?limit='+limit+'&offset='+offset);
  if(!r?.items)throw Error('Album unavailable');
  return {items:r.items.map(x=>normalizeSong(x,page.info)||{unavailable:true}),totalLength:r.total}
 }
}
async function albumForTrack(t){
 const source=mode;
 let u=t.albumUri||t.m?.album_uri,name=t.album;
 if(!u&&t.uri?.startsWith('spotify:track:')){
  const r=await musicQuery('getTrack',{uri:t.uri,trackUri:t.uri,locale:navigator.language}).catch(()=>null);
  const album=r?.trackUnion?.albumOfTrack||r?.track?.albumOfTrack;
  u=album?.uri;name||=album?.name;
  if(!u){
   const song=await S.CosmosAsync.get('https://api.spotify.com/v1/tracks/'+t.uri.split(':').pop());
   u=song?.album?.uri;name||=song?.album?.name
  }
 }
 if(mode!==source)return;
 if(!u?.startsWith('spotify:album:'))return notice('No album available for this track.');
 if(opened?.uri===u&&mode==='Playlist')return;
 if(mode==='Playlist')closePlaylist();
 return openPlaylist({uri:u,name})
}
const groupNames=['Artists','Playlists','Albums','Songs'];
function artBox(urls,label){
 const box=el('div','art');setArt(box,urls,label);return box
}
function musicCard(t){
 const song=!!t.title;
 const b=btn('',()=>song?playItem(t):t.type==='artist'?openArtist(t):openPlaylist(t),'item');
 const name=t.title||t.name,sub=t.artist||t.owner?.name||t.artists?.map(x=>x.name).join(', ')||t.type;
 const info=el('div','ellipsis');
 info.append(el('div','ellipsis',name),el('small','ellipsis',sub));
 b.append(artBox(t.cover||artOf(t),name),info);
 b.title=name+' · '+sub;b.dataset.uri=t.uri;
 if(song){bindPicker(b,t);b.disabled=!!t.unavailable}
 return b
}
function musicLine(t,i,style=''){
 const b=el('button','musicLine '+style);
 b.dataset.uri=t.uri;b.title=t.title+' · '+t.artist;b.disabled=!!t.unavailable;
 if(style==='mine')b.append(el('span','ellipsis',t.title),el('span','plays',t.count));
 else{
  if(style==='popular')b.append(el('span','rank',i+1));
  b.append(artBox(t.cover,t.album),el('span','ellipsis',t.title));
  if(style!=='popular')b.append(el('span','ellipsis',t.artist));
  b.append(el('span','ellipsis record',t.album||(style==='popular'?'':'—')),el('span','duration',t.len?fmt(t.len):'—'))
  if(style==='popular'&&!t.album)missingRelease(t,b.querySelector('.record'))
 }
 bindTrack(b,t,()=>playItem(t));
 return b
}
let marked='';
function markDiscovery(force=false){
 if(!force&&marked===mode+uri)return;
 marked=mode+uri;
 for(const n of $(mode==='Artist'?'profile':'results').querySelectorAll('.musicLine'))n.classList.toggle('current',n.dataset.uri===uri)
}
const heading=text=>el('div','musicHeading',text);
let artistPage=null;
function leaveArtist(){
 const old=artistPage;if(!old)return;
 artistPage=null;switchTo(old.source,old)
}
async function artistData(t){
 try{
  const a=(await musicQuery('queryArtistOverview',{uri:t.uri,locale:navigator.language,preReleaseV2:false,includeMusicVideoPreviews:false}))?.artistUnion;
  const d=a?.discography;
  if(!d)throw Error('Artist unavailable');
  const releases=[...arrayOf(d.popularReleasesAlbums),...['albums','singles'].flatMap(k=>arrayOf(d[k]).flatMap(x=>arrayOf(x.releases)))];
  const discs=unique(releases.map(x=>card(x,'album')));
  const tracks=arrayOf(d.topTracks).map(x=>normalizeSong(x)).filter(Boolean);
  for(const song of tracks){
   const disc=discs.find(r=>r.uri===song.albumUri)||discs.find(r=>artOf(r).some(url=>song.cover.includes(url)));
   song.album||=disc?.name||'';
   song.albumUri||=disc?.uri
  }
  return {images:artOf(a),tracks,releases:discs}
 }catch{
  const base='https://api.spotify.com/v1/artists/'+t.uri.split(':').pop();
  const [tracks,discs]=await Promise.allSettled([S.CosmosAsync.get(base+'/top-tracks?market=from_token'),S.CosmosAsync.get(base+'/albums?include_groups=album,single&limit=20')]);
  if(!tracks.value?.tracks&&!discs.value?.items)throw Error('Artist unavailable');
  return {images:[],tracks:arrayOf(tracks.value?.tracks).map(x=>normalizeSong(x)).filter(Boolean),releases:unique(arrayOf(discs.value?.items).map(x=>card(x,'album')))}
 }
}
// The artist overview sometimes omits the title of a track's particular release.
async function missingRelease(t,cell){
 try{
  if(!t.albumUri){
   const info=await musicQuery('getTrack',{uri:t.uri,trackUri:t.uri,locale:navigator.language});
   const album=info?.trackUnion?.albumOfTrack;
   t.albumUri=album?.uri;t.album=album?.name
  }
  if(!t.album&&t.albumUri){
   const info=await musicQuery('getAlbum',{uri:t.albumUri,locale:navigator.language,limit:1,offset:0});
   t.album=info?.albumUnion?.name
  }
  if(cell.isConnected&&t.album)cell.textContent=t.album
 }catch{}
}
async function personalTracks(t,panel){
 const counts=new Map(),slot=el('div','personalStats');
 panel.append(slot);
 let shown='';
 function show(){
  if(!panel.isConnected)return;
  const lifetime=trackedTop(t);
  const entries=lifetime.length?lifetime:[...counts.values()].sort((a,b)=>b.count-a.count).slice(0,3);
  const stamp=JSON.stringify([!!lifetime.length,entries.map(s=>[s.uri,s.count])]);
  if(shown===stamp)return;
  shown=stamp;
  if(slot.contains(selectedTrack))selectTrack(null);
  slot.replaceChildren();
  if(!entries.length)return;
  slot.append(heading('Your most played'));
  const list=el('div');list.id='personal';slot.append(list);
  entries.forEach((s,i)=>list.append(musicLine(s,i,'mine')));
  slot.append(el('small','historyNote',lifetime.length?'Tracked plays · This PC':'Plays in recent history'));
  if(mode==='Artist')markDiscovery(true)
 }
 artistStats={panel,show};show();
 if(slot.childElementCount)return;
 const r=await platform.PlayHistoryAPI?.getContents?.();
 for(const entry of arrayOf(r)){
  const s=normalizeSong(entry);
  if(!s||!s.artists.some(a=>a.uri?a.uri===t.uri:a.name===t.name))continue;
  const old=counts.get(s.uri);
  if(old)old.count++;else counts.set(s.uri,{...s,count:1})
 }
 show()
}
function openArtist(t){
 artistPage={source:mode,query:$('filter').value,scroll:$('list').scrollTop};
 switchTo('Artist');
 const profile=$('profile'),side=el('section','portrait'),main=el('section','bioMusic'),title=el('div','profileTitle');
 const back=btn('←',leaveArtist);back.title='Back · Escape';
 title.append(back,el('b','ellipsis',t.name));
 side.append(artBox(artOf(t),t.name),el('b','ellipsis',t.name));
 const list=el('div');list.id='profileTracks';
 main.append(title,list);profile.replaceChildren(side,main);
 personalTracks(t,side).catch(()=>{});
 async function load(){
  list.textContent='Loading…';
  try{
   const r=await artistData(t);if(!list.isConnected)return;
   if(r.images.length)setArt(side.firstChild,r.images,t.name);
   list.replaceChildren();
   if(r.tracks.length){
    const h=heading('Popular songs'),songs=el('div','popularSongs');list.append(h,songs);
    const more=btn('Show all',()=>{expanded=!expanded;show()});
    let expanded=false;
    function show(){
     if(songs.contains(selectedTrack))selectTrack(null);
     more.textContent=expanded?'Show less':'Show all';
     songs.replaceChildren(...r.tracks.slice(0,expanded?undefined:5).map((s,i)=>musicLine(s,i,'popular')))
    }
    if(r.tracks.length>5)h.append(more);
    show()
   }
   if(r.releases.length){
    const grid=el('div','musicGrid');
    grid.append(...r.releases.slice(0,18).map(musicCard));
    list.append(heading('Popular albums & singles'),grid)
   }
   if(!list.childElementCount)list.textContent='No available releases.';
   if(mode==='Artist')markDiscovery(true)
  }catch{
   list.replaceChildren(btn('Retry',load),btn('Open in Spotify',()=>openURI(t.uri)))
  }
 }
 load()
}
const fold=s=>String(s||'').toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
function groupResults(data){
 const groups={Artists:[],Playlists:[],Albums:[],Songs:[]};
 const top=arrayOf(data.topResultsV2?.itemsV2||data.topResults).map(x=>x.item||x);
 for(const name of groupNames){
  const source=name==='Songs'?data.tracksV2||data.tracks:data[catalogs[name].field]||data[name.toLowerCase()];
  groups[name]=unique([...arrayOf(source),...top].map(x=>name==='Songs'?normalizeSong(x):card(x,catalogs[name].type)))
 }
 return groups
}
async function fetchMusic(q,full){
 const vars={query:q,searchTerm:q,offset:0,limit:full?30:10,numberOfTopResults:10,includeArtistHasConcertsField:false,includeLocalConcertsField:false,
  includeAudiobooks:false,includeAuthors:false,includePreReleases:false,includeAlbumPreReleases:false,includeEpisodeContentRatingsV2:false,isPrefix:!full};
 let best,total=-1;
 for(const op of full?['searchDesktop','searchSuggestions']:['searchSuggestions','searchDesktop']){
  const data=(await musicQuery(op,vars).catch(()=>null))?.searchV2;
  if(!data)continue;
  const groups=groupResults(data);
  const count=groupNames.reduce((n,k)=>n+groups[k].length,0);
  if(count>total){best=groups;total=count}
  if(count)return best
 }
 if(best)return best;
 const r=await S.CosmosAsync.get('https://api.spotify.com/v1/search?type=artist,playlist,album,track&limit=10&q='+encodeURIComponent(q));
 if(!r||r.error)throw Error('Search unavailable');
 return groupResults(r)
}
let searchTimer,musicSeq=0;
const query=$('query'),results=$('results');
function presentSearch(q,groups,full,only=''){
 if(results.contains(selectedTrack))selectTrack(null);
 const words=fold(q);
 const exactArtist=groups.Artists.find(t=>fold(t.name)===words);
 function score(t){
  const name=fold(t.title||t.name);
  return name===words?4:name&&words===name+' '+fold(t.artist||t.artists?.[0]?.name)?3:name.startsWith(words)?2:name.includes(words)?1:0
 }
 let order=groupNames.filter(k=>groups[k].length);
 for(const k of order)groups[k].sort((a,b)=>score(b)-score(a));
 const explicit=order.find(k=>new RegExp('^'+k.slice(0,-1)+'s?[: ]','i').test(q));
 const lead=explicit||(exactArtist?'Artists':order.find(k=>score(groups[k][0])>=3));
 if(lead==='Artists'&&exactArtist){
  const credit=t=>Number(t.artists?.some(a=>fold(a.name)===words)||false);
  for(const k of ['Songs','Albums'])groups[k].sort((a,b)=>credit(b)-credit(a))
 }
 if(lead)order=[lead,...order.filter(k=>k!==lead)];
 results.replaceChildren();results.scrollTop=0;
 if(!order.length){results.textContent='No matches.';return}
 if(!full){
  const list=el('div','liveResults');
  const first=order.map(k=>groups[k][0]),other=order.flatMap(k=>groups[k].slice(1));
  list.append(...first.concat(other).sort((a,b)=>score(b)-score(a)).slice(0,10).map(musicCard));
  results.append(list);return
 }
 const body=el('div','resultGroups');
 if(only)order=[only];
 else if(lead&&order.length>1){
  const left=el('section','feature');
  left.append(heading(lead),musicCard(groups[lead][0]));
  if(groups[lead].length>1)left.append(btn('All '+lead.toLowerCase()+' ›',()=>presentSearch(q,groups,true,lead),'allMatches'));
  results.append(left);order.shift()
 }
 results.append(body);
 for(const k of order){
  const arr=groups[k],limit=only?arr.length:k==='Songs'?5:3;
  const label=heading(only?'':k);
  if(only)label.append(btn('← '+k,()=>presentSearch(q,groups,true)));
  else if(arr.length>limit)label.append(btn('Show all',()=>presentSearch(q,groups,true,k)));
  const list=el('div',k==='Songs'?'musicSongs':'musicGrid');
  for(const [i,t] of arr.slice(0,limit).entries())list.append(k==='Songs'?musicLine(t,i):musicCard(t));
  body.append(label,list)
 }
 if(mode==='Search')markDiscovery(true)
}
function searchMusic(full){
 clearTimeout(searchTimer);const seq=++musicSeq,q=query.value.trim();
 if(results.contains(selectedTrack))selectTrack(null);
 results.replaceChildren();
 if(!q)return;
 searchTimer=setTimeout(async()=>{
  if(seq!==musicSeq)return;
  results.textContent='Searching…';
  try{
   const groups=await fetchMusic(q,full);
   if(seq===musicSeq)presentSearch(q,groups,full)
  }catch{
   if(seq===musicSeq)results.replaceChildren(btn('Search failed · Retry',()=>searchMusic(full)),btn('Open in Spotify',()=>route('/search/'+encodeURIComponent(q))))
  }
 },full?0:240)
}
query.oninput=e=>{if(!e.isComposing)searchMusic(false)};
$('submitQuery').onclick=()=>searchMusic(true);
$('clearQuery').onclick=()=>{query.value='';searchMusic(false);query.focus()};
