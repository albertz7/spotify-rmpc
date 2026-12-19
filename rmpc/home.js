// Recent groups come from the same play history as the artist view.
// Keep them separate from curated favorites and the saved collection.
let homeGroups=null;
const recentScroll={},artistPhotos=new Map();
function libraryCard(t){
 const b=btn('',()=>activateItem(t),'item'),img=el('div','art'),info=el('div','ellipsis');
 const name=t.name||t.title||t.uri;
 const by=t.subtitle||t.artists?.map(a=>a.name).join(', ')||t.owner?.name||String(t.type||'').replaceAll('_',' ');
 setArt(img,artOf(t).length?artOf(t):artOf(t.album),name);
 info.append(el('div','ellipsis',name),el('small','ellipsis',by));
 b.append(img,info);configureItem(b,t);
 if(!editing&&((mode==='Playlists'&&canonical(t.uri).startsWith('spotify:playlist:'))||
              (mode==='Albums'&&t.uri.startsWith('spotify:album:')))){
  const card=el('div','playlistCard');
  img.querySelector('.start')?.remove();
  const shortcut=btn('▶',()=>playPlaylist(t,shortcut),'playCover');
  shortcut.title='Play '+name;shortcut.setAttribute('aria-label',shortcut.title);
  card.append(b,shortcut);
  return card
 }
 if(mode==='Home'&&t.uri.startsWith('spotify:artist:')&&!artOf(t).length&&!demo)portraitObserver.observe(img);
 return b
}
async function recentHome(){
 const hist=await platform.PlayHistoryAPI?.getContents?.().catch(()=>null);
 const tracks=unique(arrayOf(hist).map(e=>e?.track||e).filter(t=>/^spotify:(track|episode|local):/.test(t?.uri)));
 const songs=tracks.slice(0,30);
 const albums=[],artists=[];
 for(const t of tracks){
  const album=t.album;
  if(album?.uri?.startsWith('spotify:album:')&&album.name){
   const credits=arrayOf(t.artists);
   albums.push({...album,type:'album',artists:credits,images:artOf(album).length?album.images:t.images})
  }
  for(const artist of arrayOf(t.artists)){
   if(!artist?.uri?.startsWith('spotify:artist:')||!artist.name)continue;
   artists.push({...artist,type:'artist',artists:null,subtitle:t.name})
  }
 }
 if(!tracks.length||!albums.length||!artists.length){
  const saved=await content('').catch(()=>[]);
  for(const t of saved.filter(t=>t.lastPlayedAt).sort((a,b)=>Date.parse(b.lastPlayedAt)-Date.parse(a.lastPlayedAt))){
   if(t.type==='artist')artists.push(t);
   if(t.type==='album')albums.push(t);
   if(t.type==='track')songs.push(t)
  }
 }
 return [{name:'Songs',rows:unique(songs).slice(0,30)},{name:'Albums',rows:unique(albums).slice(0,30)},{name:'Artists',rows:unique(artists).slice(0,30)}]
}
function renderRecent(filter){
 const list=$('list');list.replaceChildren();list.scrollTop=0;
 portraitObserver.disconnect();portraitJobs.clear();
 list.classList.add('recentGrid');
 const groups=homeGroups.map(g=>({...g,rows:g.rows.filter(t=>[t.name,t.album?.name,t.subtitle,...arrayOf(t.artists).map(a=>a.name)].filter(Boolean).join(' ').toLowerCase().includes(filter))}));
 if(!groups.some(g=>g.rows.length)){list.textContent='No matches.';return}
 for(const g of groups){
  const column=el('section','recentColumn'),body=el('div','recentItems');
  body.dataset.group=g.name;
  body.onscroll=()=>{if(body.isConnected)recentScroll[g.name]=body.scrollTop};
  column.append(heading(g.name),body);
  for(const t of g.rows)body.append(libraryCard(t));
  if(!g.rows.length)body.append(el('small','recentEmpty',filter?'No matches.':'Nothing played recently.'));
  list.append(column)
 }
}
const portraitJobs=new Set();
let loadingPhotos=0;
const portraitObserver=new IntersectionObserver(entries=>{
 for(const e of entries){
  if(e.isIntersecting)portraitJobs.add(e.target);
  else portraitJobs.delete(e.target)
 }
 fillPortraits()
});
function fillPortraits(){
 while(loadingPhotos<2&&portraitJobs.size){
  const img=portraitJobs.values().next().value;
  portraitJobs.delete(img);
  if(!img.isConnected||mode!=='Home')continue;
  portraitObserver.unobserve(img);
  const b=img.closest('.item'),id=b.dataset.uri;
  loadingPhotos++;
  (async()=>{
   let urls=artistPhotos.get(id);
   if(!urls){
    const r=await musicQuery('queryArtistOverview',{uri:id,locale:navigator.language,preReleaseV2:false,includeMusicVideoPreviews:false});
    urls=artOf(r?.artistUnion);
    if(urls.length){
     if(artistPhotos.size>=120)artistPhotos.delete(artistPhotos.keys().next().value);
     artistPhotos.set(id,urls)
    }
   }
   if(img.isConnected&&urls.length){
    const overlay=img.querySelector('.start');
    setArt(img,urls,img.title);
    if(overlay)img.append(overlay)
   }
  })().catch(()=>{}).finally(()=>{loadingPhotos--;fillPortraits()})
 }
}
