// Keep local metadata for favorites that aren't saved to the Spotify library.
const catalogs={
 Artists:{type:'artist',field:'artists',detail:'queryArtistOverview',node:'artistUnion'},
 Albums:{type:'album',field:'albumsV2',detail:'getAlbum',node:'albumUnion'},
 Playlists:{type:'playlist',field:'playlists'}
};
let matches=null,searchVersion=0,cards=[];
function clearSearch(){
 searchVersion++;matches=null;
 const find=$('findCollection');if(find)find.disabled=false
}
function card(entry,type){
 const a=entry?.data||entry;
 const name=a?.profile?.name||a?.name;
 const uri=a?.uri?.replace(/^spotify:user:[^:]+:playlist:/,'spotify:playlist:');
 if(!name||!uri?.startsWith('spotify:'+type+':')||!/^spotify:\w+:[a-zA-Z0-9]{22}$/.test(uri))return null;
 const images=a.visuals?.avatarImage?.sources||a.coverArt?.sources||a.images?.items?.[0]?.sources||a.images?.sources||a.images;
 const result={name,uri,type,images:Array.isArray(images)?images.slice(0,3).map(i=>({url:i.url||i.src})):[]};
 if(type==='album'){
  const artists=a.artists?.items||a.artists;
  if(Array.isArray(artists))result.artists=artists.map(t=>({name:t?.profile?.name||t?.name})).filter(t=>t.name)
 }
 if(type==='playlist'){
  const owner=a.ownerV2?.data||a.owner;
  const by=owner?.name||owner?.displayName||owner?.display_name||owner?.username;
  if(by)result.owner={name:by}
 }
 return result
}
async function lookup(q,tab){
 const {type,field,detail,node}=catalogs[tab];
 const link=q.match(/^(?:spotify:(?:user:[^:]+:)?|https:\/\/open\.spotify\.com\/(?:intl-[\w-]+\/)?(?:embed\/)?)(artist|album|playlist)[:/]([\da-zA-Z]{22})(?:[/?#].*)?$/);
 if((link&&link[1]!==type)||(!link&&/^(?:https?:|spotify:)/i.test(q)))throw Error('Invalid link');
 const id=link?.[2],target=id&&'spotify:'+type+':'+id;
 const normalize=rows=>unique((rows||[]).map(t=>card(t,type)).filter(t=>t&&(!target||t.uri===target)));
 if(target){
  const local=normalize([...items,...cards]);
  if(local.length)return local
 }
 if(demo)return items.filter(t=>t.name.toLowerCase().includes(q.toLowerCase()));
 if(target&&type==='playlist'&&platform.PlaylistAPI?.getMetadata){
  try{
   const meta=await platform.PlaylistAPI.getMetadata(target);
   const found=normalize([{uri:target,...meta}]);
   if(found.length)return found
  }catch{}
 }
 const gql=S.GraphQL,defs=gql?.Definitions;
 const queries=id?[defs?.[detail]]:[defs?.['search'+tab],defs?.searchSuggestions];
 for(const def of queries.filter(Boolean)){
  try{
   const vars=id?{uri:target,locale:navigator.language,includePrerelease:false,offset:0,limit:1}:
    {query:q,searchTerm:q,offset:0,limit:30,numberOfTopResults:30,includeAuthors:false,includeAlbumPreReleases:false,includeEpisodeContentRatingsV2:false,includeAudiobooks:false,includePreReleases:false};
   const r=await gql.Request(def,vars);
   const search=r?.data?.searchV2;
   const rows=id?[r?.data?.[node]]:search?.[field]?.items??search?.topResultsV2?.itemsV2?.map(t=>t.item);
   const found=normalize(rows);
   if(found.length)return found
  }catch{}
 }
 if(!id&&type!=='playlist'){
  const results=await fetchMusic(q,true).catch(()=>null);
  if(results?.[tab]?.length)return results[tab]
 }
 const path=id?type+'s/'+id:'search?type='+type+'&limit=10&q='+encodeURIComponent(q);
 const r=await S.CosmosAsync.get('https://api.spotify.com/v1/'+path);
 const rows=id?[r]:r?.[type+'s']?.items;
 if(!rows||r?.error)throw Error('Lookup failed');
 return normalize(rows)
}
async function findCollection(){
 const q=$('filter').value.trim(),{type}=catalogs[mode];
 if(!q){$('filter').focus();return notice('Enter a name or paste a Spotify '+type+' link.')}
 const version=++searchVersion;
 $('findCollection').disabled=true;
 try{
  const results=await lookup(q,mode);
  if(version!==searchVersion)return;
  matches=results;renderItems()
 }catch{
  if(version===searchVersion)notice('Could not find that '+type+'. Try a Spotify '+type+' link or a name.')
 }finally{if(version===searchVersion)$('findCollection').disabled=false}
}
let curated=false, editing=false, favorites=[], collectionKey='', moving='';
function resetCollection(name){
 clearSearch();cards=[];$('filter').placeholder='Filter';
 curated=!!catalogs[name]&&!ref;
 editing=false;moving='';favorites=[];
 $('actions').replaceChildren();$('filter').value='';
 if(!curated)return;
 const account=safe(()=>S.Platform.UserAPI._user.username,'local');
 collectionKey='rmpc.favorites.v1.'+account+'.'+name;
 const saved=safe(()=>JSON.parse(localStorage.getItem(collectionKey)),[]);
 if(Array.isArray(saved))favorites=[...new Set(saved.filter(u=>typeof u==='string'))];
 const find=btn('Find',findCollection);find.id='findCollection';find.hidden=true;
 const {type}=catalogs[name];
 find.title='Search Spotify by '+type+' name or link';
 const savedCards=safe(()=>JSON.parse(localStorage.getItem(collectionKey+'.cards')),[]);
 if(Array.isArray(savedCards))cards=savedCards.map(t=>card(t,type)).filter(Boolean)
 if(type!=='playlist')find.textContent='+ Add';
 const edit=btn('Edit',()=>{
  clearSearch();editing=!editing;moving='';
  find.hidden=!editing;
  $('filter').placeholder=editing?name.slice(0,-1)+' name or link · Enter':'Filter';
  edit.textContent=editing?'Done':'Edit';
  edit.setAttribute('aria-pressed',String(editing));
  $('filter').value='';renderItems()
 });
 edit.title='Select favorites and drag to arrange them. Done locks the order.';
 $('actions').append(edit,find);
}
function collectionItems(){
 if(!curated)return items;
 const available=unique([...items,...cards]);
 const lookup=new Map(available.map(t=>[t.uri,t]));
 const selected=favorites.map(u=>lookup.get(u)).filter(Boolean);
 if(!editing)return selected;
 const kept=new Set(favorites);
 return selected.concat(available.filter(t=>!kept.has(t.uri)))
}
function storeOrder(next,focusUri){
 const list=$('list'),scroll=list.scrollTop;
 const count=list.querySelectorAll('.item').length;
 favorites=next;
 try{
  cards=cards.filter(t=>next.includes(t.uri));
  localStorage.setItem(collectionKey+'.cards',JSON.stringify(cards))
  localStorage.setItem(collectionKey,JSON.stringify(next))
 }
 catch{notice('Favorites are available for this session only.')}
 renderItems();
 while(list.querySelector('.load')&&list.querySelectorAll('.item').length<count)list.querySelector('.load').click();
 list.scrollTop=scroll;
 const b=[...list.children].find(n=>n.dataset.uri===focusUri);
 if(b)b.focus({preventScroll:true})
}
function reorder(from,to){
 const a=favorites.indexOf(from),b=favorites.indexOf(to);
 if(a<0||b<0||a===b)return;
 const next=favorites.slice();next.splice(a,1);next.splice(b,0,from);
 storeOrder(next,from)
}
function playable(t){return /^spotify:(track|episode|local|artist|album|playlist|user:[^:]+:playlist):/.test(t.uri)}
async function playItem(t){
 if(demo)return S.rmpcExample.play(t);
 if(t.uri===uri&&readControl('play'))return;
 if(t.uri===uri)return transport('play');
 if(origin()?.play)return origin().play({uri:t.uri},{},{});
 return P.playUri(t.uri)
}
function activateItem(t){
 if(editing){
  const has=favorites.includes(t.uri);
  const saved=card(t,catalogs[mode].type);
  if(!has&&saved)cards=unique([saved,...cards]);
  storeOrder(has?favorites.filter(u=>u!==t.uri):[...favorites,t.uri],t.uri);
  return
 }
 if(/^spotify:(?:user:[^:]+:)?playlist:/.test(t.uri))return openPlaylist(t);
 if(t.uri.startsWith('spotify:artist:'))return openArtist(t);
 if(t.uri.startsWith('spotify:album:'))return openPlaylist(t);
 if(playable(t))return playItem(t);
 return openURI(t.uri)
}
function configureItem(b,t){
 b.dataset.uri=t.uri;
 if(editing){
  const selected=favorites.includes(t.uri);
  b.setAttribute('aria-pressed',String(selected));
  const small=b.querySelector('small'),by=small.textContent;
  const action=selected?'Selected · click to remove':'Click to add';
  small.textContent=by&&by!==catalogs[mode].type?by+' · '+action:action;
  b.title=selected?'Click to hide · Drag to reorder · Alt + arrow keys to move':'Click to add to favorites';
  if(!selected)return;
  if(matches){b.title='Click to remove from favorites';return}
  b.draggable=true;
  b.ondragstart=e=>{moving=t.uri;e.dataTransfer.setData('text/plain',moving);e.dataTransfer.effectAllowed='move'};
  b.ondragover=e=>{if(moving){e.preventDefault();b.classList.add('dropTarget')}};
  b.ondragleave=()=>b.classList.remove('dropTarget');
  b.ondragend=()=>{moving='';b.classList.remove('dropTarget')};
  b.ondrop=e=>{
   e.preventDefault();b.classList.remove('dropTarget');
   const from=moving;moving='';reorder(from,t.uri)
  };
  b.onkeydown=e=>{
   if(!e.altKey||!e.key.startsWith('Arrow'))return;
   e.preventDefault();e.stopPropagation();
   const step=['ArrowUp','ArrowLeft'].includes(e.key)?-1:1;
   reorder(t.uri,favorites[favorites.indexOf(t.uri)+step])
  };
  return
 }
 if(!playable(t))return;
 const isList=/:(playlist|artist|album):/.test(t.uri);
 if(!isList)bindPicker(b,raw(t));
 b.title=(isList?'View tracks':'Play')+' · Shift-click or Shift+Enter to open in Spotify';
 b.firstElementChild.append(el('span','start',isList?'→':'▶'));
 b.onclick=e=>execute(()=>e.shiftKey?openURI(t.uri):activateItem(t));
 b.onkeydown=e=>{if(e.key==='Enter'&&e.shiftKey){e.preventDefault();openURI(t.uri)}}
}
