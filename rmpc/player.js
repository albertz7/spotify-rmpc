// rmpc Desktop. UI and playback adapter for Spicetify. Also used by the offline comparison.
(() => {
'use strict';
function start(){
 const S=window.Spicetify, platform=S?.Platform, H=platform?.History;
 const P=S?.Player;
 if(!P?.getProgress||!H?.push||!document.body) return setTimeout(start,400);
 if(document.getElementById('rmpc-desktop'))return;
 const demo=!!S.rmpcExample;
 // The wrapper can finish loading after the desktop panel. During that gap
 // use the same native PlayerAPI the wrapper delegates to.
 const origin=()=>window.Spicetify.Player.origin||window.Spicetify.Platform?.PlayerAPI;
 const state=()=>origin()?._state||safe(()=>origin().getState(),null);
 const queueData=()=>safe(()=>window.Spicetify.Queue,null)||origin()?._queue?._state||origin()?._queue?._queue||{};
 function position(){
  const v=safe(()=>P.getProgress(),null);
  if(Number.isFinite(v))return v;
  const a=state();
  return a?(a.positionAsOfTimestamp||0)+(a.isPaused||!a.timestamp?0:Date.now()-a.timestamp):0
 }
 function transport(method,...args){
  const native={play:'resume',pause:'pause',next:'skipToNext',back:'skipToPrevious',seek:'seekTo',setShuffle:'setShuffle',setRepeat:'setRepeat'}[method];
  if(!demo&&origin()?.[native])return origin()[native](...args);
  return P[method](...args)
 }
 const host=document.createElement('div'); host.id='rmpc-desktop';
 const root=host.attachShadow({mode:'open'});
 const style=document.createElement('style');style.textContent=/*STYLE*/"";
 // Chromium registers document fonts outside the shadow tree.
 const fonts=document.createElement('style');
 const cut=style.textContent.indexOf('}')+1;
 fonts.textContent=style.textContent.slice(0,cut);
 style.textContent=style.textContent.slice(cut);
 document.head.append(fonts);root.append(style);
 const el=(tag,cls,text)=>{const n=document.createElement(tag); if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
 const shell=el('section');shell.id='shell';root.append(shell);
 shell.innerHTML=`
 <header>
 <div><b id="status"></b><div class="ellipsis"><span id="times"></span> <span id="bit"></span></div></div>
 <div><div class="ellipsis" id="song"></div><div class="ellipsis"><span id="who"></span><span id="album"></span></div></div>
 <div><b><span id="volText">Volume: </span><input aria-label="Volume" id="volume" type="range" step="0.1" min="0" max="100"> <span id="percent"></span></b>
 <div id="modes"><button id="repeat" title="Repeat" aria-label="Repeat">⟳</button><button id="shuffle" title="Shuffle" aria-label="Shuffle">⤨</button><button id="full" title="Full screen" aria-label="Full screen">⛶</button><button id="leave" title="Show Spotify · Escape" aria-label="Show Spotify">×</button></div></div>
 </header><div id="move"></div><nav aria-label="Spotify navigation"></nav><div id="more" hidden></div>
 <main>
 <div id="queue"><div id="art"><div class="art" id="cover"></div></div>
 <div id="right"><div class="row labels"><span>Artist</span><span>Title</span><span>Album</span><span id="lengthLabel">Length</span></div>
 <div id="tracks"></div><div id="meter" hidden></div></div></div>
 <div id="jam" hidden></div>
 <div id="audioPage" hidden></div>
 <div id="listening" hidden></div>
 <div id="discover" hidden><div id="queryBar"><b>Search</b><input id="query" type="text" placeholder="Artists, playlists, albums, songs" spellcheck="false" autocorrect="off" autocomplete="off" aria-label="Search music"><button id="clearQuery" aria-label="Clear search">×</button><button id="submitQuery">Enter ↵</button></div><div id="results"></div></div>
 <div id="profile" hidden></div>
 <div id="playlist" hidden>
  <section id="sideQueue"><b>Queue</b><div id="upcoming"></div></section>
  <section id="songs">
   <div id="playlistTitle"><button id="backList" aria-label="Back to playlists" title="Back · Escape">←</button><b id="playlistName" class="ellipsis"></b><button id="playPlaylist" aria-label="Play playlist" title="Play playlist" hidden>▶</button><small id="songCount"></small><input id="songFilter" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="Filter tracks" aria-label="Filter tracks"></div>
   <div class="songRow labels"><span>#</span><span>Artist</span><span>Title</span><span>Album</span><span>Length</span></div>
   <div id="songRows"></div>
  </section>
 </div>
 <div id="vinyl" data-layout="sleeved" hidden><div id="disc" role="slider" tabindex="0" aria-label="Turn record to seek" aria-valuemin="0"><div class="art" id="label"></div></div><div id="sleeve" class="art"></div><div id="words" inert><div id="lines"></div></div></div>
 <div id="library" hidden><div id="heading"><b id="section"></b><div id="actions"></div><input id="filter" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="Filter" aria-label="Filter items"></div><div id="list"></div></div>
 </main>
 <footer><button id="previous" title="Previous track · Ctrl + ←" aria-label="Previous track">◀</button><button id="play" aria-label="Play or pause">▶</button><button id="next" title="Next track · Ctrl + →" aria-label="Next track">▶</button><input type="range" id="seek" min="0" max="1" value="0" aria-label="Seek"><span id="time"></span></footer>
 <button id="quickQueue" aria-label="Add to queue" title="Add to queue (+)" hidden>+</button>
 <div id="destination" hidden><div id="destTitle"></div><input id="destInput" type="text" placeholder="Find a playlist" aria-label="Find a playlist" autocomplete="off" spellcheck="false" autocorrect="off"><div id="destItems"></div></div>
 <div id="notice" role="status" hidden></div>`;
 const $=id=>root.getElementById(id), nav=root.querySelector('nav');
 // Compact, square-stroke icons keep the same proportions at any font size.
 for(const [id,path] of Object.entries({
  repeat:'M16 3v5h-5 M16 8a7 7 0 1 0 0 5',
  shuffle:'M2 5h2c5 0 6 10 11 10h3m-3-3 3 3-3 3 M2 15h2c2 0 3-1 4-3 M12 7c1-2 2-2 4-2h2m-3-3 3 3-3 3',
  full:'M3 8V4h5 M12 4h5v4 M3 12v4h5 M12 16h5v-4',
  leave:'M9 17H3V3h13v6 M3 6h13 M12 12l6 6m0-6-6 6'
 })){
  $(id).innerHTML='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true"><path d="'+path+'"/></svg>'
 }
 const safe=(fn,d)=>{try{return fn()??d}catch{return d}};
 const btn=(name,fn,cls='')=>{const b=el('button',cls,name);b.onclick=()=>execute(fn);return b};
 const clamp=(n,l,h)=>Math.max(l,Math.min(n,h)), fmt=n=>Math.floor(n/60000)+':'+String(Math.floor(n/1000)%60).padStart(2,'0');
 let timer;
 function notice(t){clearTimeout(timer);$('notice').textContent=t;$('notice').hidden=false;timer=setTimeout(()=>$('notice').hidden=true,3500)}
 async function execute(fn){try{await fn()}catch(e){console.warn('[rmpc]',e);notice('Unavailable here. Use Spotify in the top row.')}}
 let mode='',last='Queue',uri='',track={},time=0,duration=0,playing=false,idx=-1,key='',drag=null,seeking=false,ref=demo&&location.hash==='#reference', request=0, lyrics=[], lyricState='',librarySeq=0,items=[],folder='',angle=0,lastFrame=0;
 const noMotion=matchMedia('(prefers-reduced-motion: reduce)');
 const prep=s=>String(s||'').trim();
 function raw(item){const a=item?.contextTrack||item?.track||item||{}, m=a.metadata||a;return {uri:a.uri||m.uri,uid:a.uid||m.uid,title:m.title||a.name||'',artist:m.artist_name||a.artists?.map(x=>x.name).join(', ')||m.album_artist_name||m.show_name||'',albumUri:m.album_uri||a.album?.uri,album:m.album_title||m.album_name||a.album?.name||'',len:parseInt(m.duration?.milliseconds||m.duration||a.duration_ms)||0,cover:[m.image_xlarge_url,m.image_large_url,m.image_url,m.image_small_url,a.images?.[0]?.url].filter(Boolean),m}}
 function imageUrl(val){
  if(typeof val!=='string')return '';
  if(/^spotify:mosaic:(?:[0-9a-f]{40}:){3}[0-9a-f]{40}$/i.test(val))return 'https://mosaic.scdn.co/300/'+val.split(':').slice(2).join('');
  if(/^spotify:image:[0-9a-f]+$/i.test(val))return 'https://i.scdn.co/image/'+val.slice(14);
  if(/^https:\/\/([a-z0-9.-]+\.)?(scdn\.co|spotifycdn\.com|spotify\.com|spotifycdn\.net)\//i.test(val))return val;
  return '';
 }
 function setArt(box,list,title){
  box.classList.remove('empty');box.textContent='';box.title=title||'';box.style.cssText='';
  if(demo&&S.rmpcExample.art(box,list))return;
  const urls=[...new Set(list.map(imageUrl).filter(Boolean))];
  const id=box._load=(box._load||0)+1;
  function load(){
   if(id!==box._load)return;
   const url=urls.shift();
   if(!url){box.classList.add('empty');box.textContent='♫';return}
   const im=new Image();im.onload=()=>{if(id===box._load)box.style.backgroundImage='url('+JSON.stringify(url)+')'};im.onerror=load;im.src=url;
  }
  load()
 }
 const paths={'Spotify search':'/search','Liked Songs':'/collection/tracks','Your Episodes':'/collection/episodes','Local Files':'/collection/local-files','Genre':'/browse/genres','Browse':'/browse/genres','Live Events':'/concerts','Marketplace':'/marketplace','Settings':'/preferences','Listening history':'/history','Spotify queue':'/queue','Spotify lyrics':'/lyrics','Spotify Home':'/','Discover':'/browse/discover','New releases':'/browse/newreleases','All recents':'/recents'};
 function route(path){
  if(!path)return;
  if(demo)return S.rmpcExample.page(path);
  switchTo('Native');H.push(path)
 }
 function openURI(u){
  if(!u)return;
  const p=u.split(':');
  if(p[1]==='folder'){folder=u;return switchTo('Directories')}
  if(p[1]==='local'||u.includes(':local-files'))return route(paths['Local Files']);
  if(p[1]==='collection')return route(u.includes('episodes')?paths['Your Episodes']:paths['Liked Songs']);
  if(p[1]==='user'&&p[3]==='playlist')return route('/playlist/'+encodeURIComponent(p[4]));
  if(['episode','artist','album','playlist','show','track','user','genre','audiobook'].includes(p[1]))return route('/'+(p[1]==='audiobook'?'show':p[1])+'/'+encodeURIComponent(p[2]));
  return notice('Open this item from Spotify’s library.')
 }
 function choose(name){
  $('more').hidden=true;
  if(name==='More')return;
  if(name==='Spotify'){if(demo)return S.rmpcExample.page('/');return switchTo('Native')}
  if(paths[name])return route(paths[name]);
  if(name==='Playlists'&&mode==='Playlist'&&!opened.album&&opened.source==='Playlists')return closePlaylist();
  if(name==='Playlists'&&mode!=='Playlist'&&!opened?.album&&opened?.source==='Playlists')return switchTo('Playlist');
  folder='';switchTo(name)
 }
 function navigation(){
  const tabs=ref?['Queue','Directories','Artists','Album Artists','Albums','Genre','Playlists','Search']:['Home','Queue','Vinyl','Jam','Artists','Albums','Playlists','Search','More','Spotify'];
  const path=H.location?.pathname;
  const active=mode==='Native'?tabs.find(k=>paths[k]===path)||'Spotify':mode==='Playlist'?(opened?.album?'Albums':'Playlists'):mode==='Artist'?'Artists':mode==='Library'?'Home':['Audio','Listening stats'].includes(mode)?'More':mode;
  nav.replaceChildren();
  for(const name of tabs){
   const b=btn(name,()=>name==='More'?toggleMenu():choose(name),name===active?'on':'');
   b.setAttribute('aria-pressed',String(name===active));nav.append(b)
  }
  const b=nav.querySelector('.on');if(b)nav.scrollLeft=Math.max(0,b.offsetLeft-(nav.clientWidth-b.offsetWidth)/2)
 }
 function toggleMenu(){
  const menu=$('more');menu.hidden=!menu.hidden;if(menu.hidden)return;
  const options=['Audio','Listening stats','Liked Songs','Your Episodes','Directories','Album Artists','Genre','Local Files','Music','Podcasts','Audiobooks','Live Events','All recents','Listening history','Spotify search','Spotify queue','Spotify lyrics','New releases','Discover','Marketplace','Settings','Spotify Home'];
  menu.replaceChildren(...options.map(t=>btn(t,()=>choose(t))));
  menu.prepend(btn(hideSpectrum?'Show spectrum':'Hide spectrum',toggleSpectrum))
 }
 nav.addEventListener('wheel',e=>{
  if(nav.scrollWidth>nav.clientWidth&&Math.abs(e.deltaY)>Math.abs(e.deltaX)){
   e.preventDefault();nav.scrollLeft+=e.deltaY
  }
 },{passive:false});
 function switchTo(name,restore){
  if(demo&&(name==='Off'||name==='Native'))return S.rmpcExample.page('/');
  cancelDrag();seeking=false;closePicker();selectTrack(null);
  if(mode==='Audio')stopAudioCheck();
  mode=name;shell.dataset.page=name;jam.visible(name==='Jam');paintQueue();if(mode!=='Queue'&&mode!=='Playlist')disconnect();
  const meterParent=mode==='Playlist'?$('sideQueue'):$('right');
  if(spectrum.parentElement!==meterParent)meterParent.append(spectrum);
  const native=mode==='Native',off=mode==='Off';
  shell.hidden=native||off;shell.classList.toggle('ref',ref);
  librarySeq++;clearSearch();
  shell.classList.toggle('desktop',!demo&&!native&&!document.fullscreenElement);
  $('move').hidden=demo||native||!!document.fullscreenElement;
  $('more').hidden=true;$('notice').hidden=true;
  if(off||native)return;
  navigation();

  last=name;key='';idx=-1;
  $('queue').hidden=name!=='Queue';$('vinyl').hidden=name!=='Vinyl';
  $('playlist').hidden=name!=='Playlist';
  $('discover').hidden=name!=='Search';$('profile').hidden=name!=='Artist';
  $('library').hidden=['Queue','Vinyl','Playlist','Search','Artist','Listening stats','Audio','Jam'].includes(name);
  $('audioPage').hidden=name!=='Audio';
  if(name==='Audio')startAudioCheck();
  $('listening').hidden=name!=='Listening stats';
  if(name==='Listening stats')renderStats();
  if(name==='Artist'&&restore)artistStats?.show();
  if(name==='Search'&&!restore)$('query').select();
  $('previous').hidden=$('next').hidden=ref;
  $('lengthLabel').textContent=ref?'Len':'Length';
  if(!$('library').hidden)readLibrary(name,restore);
  tick();
  if(mode==='Vinyl'&&openRecord&&uri&&(!lyricState||lyricState==='error'))loadLyrics()
 }
 function fill(r,n){r.value=n;r.style.setProperty('--fill',clamp(n/Number(r.max)*100,0,100)+'%')}
 function seek(n){if(duration>0){seekGuard=performance.now()+280;time=clamp(Math.round(n),0,Math.max(0,duration-1));execute(()=>transport('seek',time));progress(time)}}
 function progress(n){
  const stamp=fmt(n)+' / '+fmt(duration);writeText('time',stamp);writeText('times',stamp);
  $('seek').max=Math.max(1,duration);fill($('seek'),n);
  $('disc').setAttribute('aria-valuemax',duration);$('disc').setAttribute('aria-valuenow',Math.floor(n));$('disc').setAttribute('aria-valuetext',stamp);
  if(mode==='Vinyl')renderWords(n)
 }
 /*LYRIC_ENGINE*/
 const disc=$('disc'),vinyl=$('vinyl'),words=$('words');
 const overlay=makeLyricsOverlay(words,$('lines'),seek,noMotion);
 vinyl.addEventListener('click',e=>{
  if(e.target===vinyl&&layout==='lyrics'&&!drag)overlay.resync(position())
 });
 let openRecord=false,layout='',animation=0,seekGuard=0;
 function layoutVinyl(){
  if(drag||mode!=='Vinyl')return;
  const keepPlace=layout==='lyrics'&&lyricState==='loading';
  const next=!openRecord?'sleeved':lyrics.length||keepPlace?'lyrics':'centered';
  if(layout===next)return;
  layout=next;
  vinyl.dataset.layout=next;
  words.inert=next!=='lyrics';
  disc.setAttribute('aria-description',openRecord?'Drag left to return the record. Turn to seek.':'Drag right to open the record. Turn to seek.');
  if(next==='lyrics'){overlay.reflow();overlay.updateHighlight(time,true)}
 }
 function flip(){
  openRecord=!openRecord;
  if(openRecord&&uri&&!['loading','waiting','ready'].includes(lyricState))loadLyrics();
  layoutVinyl()
 }
 function renderWords(n){
  layoutVinyl();
  if(layout==='lyrics')overlay.updateHighlight(n)
 }
 function spin(){$('label').style.transform='rotate('+angle+'rad)'}
 function clearDrag(){
  const d=drag;
  if(!d)return;
  drag=null;
  if(disc.hasPointerCapture(d.id))disc.releasePointerCapture(d.id);
  vinyl.classList.remove('pulling');
  for(const key of ['--pull','--return','--fade','--travel'])vinyl.style.removeProperty(key);
  return d
 }
 function cancelDrag(){
  const d=clearDrag();if(!d)return;
  if(d.kind==='turn'){angle=d.angle;spin()}
  progress(time)
 }
 disc.onpointerdown=e=>{
  if(e.button!==0||drag||!e.isPrimary)return;
  const r=disc.getBoundingClientRect(),cx=r.x+r.width/2,cy=r.y+r.height/2;
  const dx=e.clientX-cx,dy=e.clientY-cy;
  disc.setPointerCapture(e.pointerId);
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,cx,cy,size:r.width,
   radius:Math.hypot(dx,dy),a:Math.atan2(dy,dx),angle,rotation:0,ms:time,
   at:time,uri,kind:'pending',moved:false,direction:openRecord?-1:1,
   threshold:clamp(r.width*.105,26,56),maxDrift:0};
  e.preventDefault();disc.focus({preventScroll:true})
 };
 function moveRecord(e){
  const d=drag;
  if(!d||d.id!==e.pointerId)return;
  const x=e.clientX-d.x,y=e.clientY-d.y,dx=e.clientX-d.cx,dy=e.clientY-d.cy;
  const distance=Math.hypot(x,y),radius=Math.hypot(dx,dy),a=Math.atan2(dy,dx);
  const delta=Math.atan2(Math.sin(a-d.a),Math.cos(a-d.a));
  d.a=a;
  d.maxDrift=Math.max(d.maxDrift,Math.abs(radius-d.radius));
  if(distance>=5)d.moved=true;
  if(distance<5&&d.kind==='pending'){d.rotation=0;d.a=Math.atan2(d.y-d.cy,d.x-d.cx);return}
  if(radius>d.size*.065)d.rotation+=delta;
  if(d.kind==='pending'){
   // A straight pull wins ambiguous starts. Lock turning once the cursor
   // follows the rim, so the far side of a circle can't return the sleeve.
   if(Math.abs(x)>=Math.abs(y)*1.18&&Math.abs(x)>7)d.kind='slide';
   else if(d.radius>d.size*.10&&Math.abs(d.rotation)>.075&&
           d.maxDrift<distance*.68&&duration&&uri)d.kind='turn'
  }
  if(d.kind==='slide'){
   // A gesture starting at twelve or six o'clock can still curve into a turn.
   const arcing=Math.abs(d.rotation)>.45&&Math.abs(y)>Math.abs(x)*.16&&
     d.maxDrift<Math.max(5,d.radius*.085)&&d.radius>d.size*.17;
   if(arcing&&duration&&uri){
    d.kind='turn';vinyl.classList.remove('pulling');
    vinyl.style.removeProperty('--pull');vinyl.style.removeProperty('--return');
    vinyl.style.removeProperty('--fade');vinyl.style.removeProperty('--travel')
   }
  }
  if(d.kind==='slide'){
   const pull=clamp(x*d.direction,0,d.size*.45),part=clamp(pull/(d.threshold*1.65),0,1);
   vinyl.classList.add('pulling');
   vinyl.style.setProperty('--pull',(d.direction*pull)+'px');
   vinyl.style.setProperty('--travel',(-pull*.48)+'px');
   vinyl.style.setProperty('--fade',String(1-part*.82));
   vinyl.style.setProperty('--return',String(part*.8))
  }else if(d.kind==='turn'){
   angle=d.angle+d.rotation;spin();
   d.ms=clamp(d.at+d.rotation*30000/(Math.PI*2),0,duration);progress(d.ms)
  }
 }
 disc.onpointermove=moveRecord;
 disc.onpointerup=e=>{
  if(drag?.id!==e.pointerId)return;
  moveRecord(e);
  const d=clearDrag();
  if(d.uri!==currentTrack().uri){progress(time);return}
  if(!d.moved&&d.uri){press('play');return}
  const x=(e.clientX-d.x)*d.direction,y=Math.abs(e.clientY-d.y);
  if(d.kind==='slide'&&x>=d.threshold&&x>=y*1.08)flip();
  else if(d.kind==='turn'&&Math.abs(d.ms-d.at)>75){seek(d.ms);return}
  progress(time)
 };
 disc.onpointercancel=disc.onlostpointercapture=cancelDrag;
 window.addEventListener('blur',cancelDrag);
 window.addEventListener('resize',cancelDrag);
 disc.onkeydown=e=>{
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.repeat&&['Enter',' '].includes(e.key)){e.preventDefault();return}
  if(['Enter',' '].includes(e.key)){e.preventDefault();e.stopPropagation();if(!drag)flip()}
  if(['ArrowRight','ArrowLeft','ArrowUp','ArrowDown'].includes(e.key)){
   e.preventDefault();e.stopPropagation();seek(time+(['ArrowRight','ArrowUp'].includes(e.key)?5000:-5000))
  }
 };
 function animate(t){
  if(mode!=='Vinyl'){animation=0;return}
  if(!document.hidden){
   if(playing&&!drag&&!noMotion.matches){
    angle+=Math.max(0,Math.min(t-lastFrame,80))*Math.PI/11500;spin()
   }
   if(layout==='lyrics'){
    const n=drag?.kind==='turn'?drag.ms:seeking?+$('seek').value:
     t<seekGuard?time:clamp(position(),0,duration);
    overlay.frame(t,n)
   }
  }
  lastFrame=t;animation=requestAnimationFrame(animate)
 }
 async function spotifyLyrics(u,id){
  if(demo)return S.rmpcExample.lyrics(u);
  if(!/^spotify:track:[a-zA-Z0-9]+$/.test(u))return null;
  const host='https://spclient.wg.spotify.com/color-lyrics/v2';
  const endpoint='/track/'+u.split(':')[2];
  const builder=platform.RequestBuilder||safe(()=>platform.Registry.resolve(Symbol.for('RequestBuilder')));
  for(let attempt=0;attempt<2;attempt++){
   if(attempt)await new Promise(done=>setTimeout(done,650));
   if(id!==request)return null;
   const art=imageUrl(track.m?.image_url)||imageUrl(track.cover[0]);
   const path=endpoint+(art?'/image/'+encodeURIComponent(art):'');
   let timeout;
   try{
    const lookup=!attempt&&builder?.build?builder.build().withHost(host).withPath(path)
     .withQueryParameters({format:'json',vocalRemoval:false}).withEndpointIdentifier('/track/{trackId}').send():
     S.CosmosAsync.get(host+path+'?format=json&vocalRemoval=false');
    const response=await Promise.race([lookup,new Promise((_,reject)=>{timeout=setTimeout(()=>reject(Error('timeout')),5000)})]);
    const result=response?.body??response;
    const status=response?.status||result?.code||result?.error?.status;
    if(status===429||status===403||status===401)throw Object.assign(Error('lyrics unavailable'),{status});
    if(result?.lyrics?.lines?.length)return result;
    if(attempt){
     if(status>=400&&status!==404||result?.error&&!status)throw Error('lyrics unavailable');
     return null
    }
   }catch(e){
    const status=e?.status||e?.response?.status;
    if(attempt||[401,403,429].includes(status))throw e
   }finally{clearTimeout(timeout)}
  }
 }
 async function loadLyrics(){
  const id=++request, u=uri;
  lyricState='loading';renderWords(time);
  // A short lookup between two vocal tracks shouldn't bounce the disc.
  const settle=setTimeout(()=>{
   if(request===id&&lyricState==='loading'&&layout==='lyrics'){
    lyricState='waiting';layoutVinyl()
   }
  },550);
  try{
   const result=await spotifyLyrics(u,id);
   if(id!==request)return;
   const lines=result?.lyrics?.lines||[];
   const parsed=lines.map(l=>({text:prep(l.words),ms:Number(l.startTimeMs)})).filter(l=>l.text&&l.text!=='♪');
   const timed=parsed.filter(l=>Number.isFinite(l.ms)&&l.ms>=0);
   lyrics=result?.lyrics?.syncType!=='UNSYNCED'&&timed.some(l=>l.ms>0)?
    timed.sort((a,b)=>a.ms-b.ms):parsed.map(l=>({text:l.text,ms:null}));
   lyricState=lyrics.length?'ready':'none'
  }catch(e){if(id!==request)return;lyricState=String(e).includes('404')?'none':'error'}
  finally{clearTimeout(settle)}
  overlay.setLines(lyrics);
  if(mode==='Vinyl')renderWords(time)
 }
 /*QUEUE*/
 /*PLAYLIST*/
 function playRow(t){
  if(demo)return S.rmpcExample.play(t);
  if(t.now)return press('play');
  if(t.upcoming&&origin()?.skipToNext)return origin().skipToNext({uri:t.uri,uid:t.uid??null});
  return origin()?.play?origin().play({uri:t.uri},{},{}):P.playUri(t.uri)
 }
 function refreshQueue(){
  let rows;
  if(demo&&ref)rows=S.rmpcExample.rows;
  else{
   const q=queueData();
   rows=[...(q.prevTracks||[]).slice(-4).map(raw),...(uri?[{...track,len:duration,now:true}]:[]),...(q.nextTracks||[]).slice(0,100).map(t=>({...raw(t),upcoming:true}))].filter(t=>t.uri&&!t.uri.includes('delimiter')&&t.title)
  }
  if(mode==='Playlist')rows=rows.filter(t=>t.now||t.upcoming);
  const k=rows.map(t=>[t.uri,t.uid,t.now,t.title,t.len].join('/')).join('|')||'-';
  if(k===key)return;
  key=k;if(mode==='Playlist')return renderSideQueue(rows);
  const list=$('tracks');
  if(!ref){
   renderQueueRows(list,rows);
   if(!rows.length)list.append(btn('Choose music from your library →',()=>choose('Library')));
   return
  }
  list.replaceChildren();
  idx=ref?2:Math.max(0,rows.findIndex(t=>t.now));
  const select=i=>{list.children[idx]?.classList.remove('chosen');idx=i;list.children[i]?.classList.add('chosen')};
  rows.forEach((t,i)=>{
   const b=btn('',()=>{select(i);b.focus()},'row'+(t.now?' current':'')+(idx===i?' chosen':''));
   b.title='Double-click or press Enter to play • '+t.title;
   for(const s of [t.artist,t.title,t.album,t.len?fmt(t.len):'–'])b.append(el('span','',s||'—'));
   b.ondblclick=()=>execute(()=>playRow(t));
   b.onkeydown=e=>{
    if(['ArrowUp','ArrowDown','Enter'].includes(e.key)){e.stopPropagation();e.preventDefault();
     if(e.key==='Enter')execute(()=>playRow(t));
     else{select(clamp(i+(e.key==='ArrowUp'?-1:1),0,rows.length-1));list.children[idx].focus()}
    }
   };
   list.append(b)
  });
  if(!rows.length)list.append(btn('Choose music from your library →',()=>choose('Library')));
  else if(!ref&&idx>0)list.scrollTop=Math.max(0,(idx-1)*list.children[0].offsetHeight)
 }
 function currentTrack(){
  const api=window.Spicetify.Player;
  const snapshot=state();
  const candidates=[snapshot?.item,api.data?.item,queueData().track,queueData().currentTrack].filter(Boolean);
  const data=candidates.map(x=>raw(x.metadata?{uri:x.uri,metadata:x.metadata,uid:x.uid}:x));
  let t=data.find(x=>x.uri&&x.title)||data.find(x=>x.uri)||raw(null);
  if(demo)return t;
  const bar=document.querySelector('[data-testid="now-playing-widget-v2"],[data-testid="now-playing-widget"],.main-nowPlayingWidget-nowPlaying');
  if(bar){
   const title=bar.querySelector('[data-testid="context-item-link"],a[href*="/track/"],a[href*="/episode/"]');
   const path=title?.getAttribute('href')?.match(/\/(track|episode)\/([A-Za-z0-9]+)/);
   if(!t.uri&&path)t.uri='spotify:'+path[1]+':'+path[2];
   t.title ||= title?.textContent?.trim()||'';
   t.artist ||= [...bar.querySelectorAll('a[href*="/artist/"]')].map(a=>a.textContent).filter(Boolean).join(', ');
   const src=bar.querySelector('img')?.src;
   if(src&&(!path||t.uri?.endsWith(path[2])))t.cover.push(src);
  }
  return t
 }
 function tick(){
  if(mode==='Off'||mode==='Native')return;
  const t=currentTrack();
  duration=Number(safe(()=>P.getDuration(),0)||state()?.duration)||t.len||0;
  if(t.uri!==uri||performance.now()>=seekGuard)time=clamp(position()||0,0,duration);

  const changed=uri!==(t.uri||'');
  if(changed||track.uid!==t.uid||!track.m||track.cover.join()!==t.cover.join()||track.title!==t.title||track.album!==t.album||track.artist!==t.artist){
   track=t;uri=t.uri||'';key='';
   if(changed){
    $('next').classList.remove('waiting');$('previous').classList.remove('waiting');
    cancelDrag();seeking=false;request++;lyricState='';lyrics=[];seekGuard=0;overlay.setLines([]);if(!demo&&!spectrum.hidden)meter(floor);
    if(mode==='Vinyl'&&openRecord&&uri)loadLyrics()
   }
   $('song').textContent=t.title||'Spotify';$('who').textContent=t.artist||'Choose a track';$('album').textContent=t.album?' – '+t.album:'';
   sampleCover(t);
   for(const id of ['cover','label','sleeve'])setArt($(id),t.cover,t.album);
  }
  if(mode==='Search'||mode==='Artist')markDiscovery();
  if(mode==='Queue'||mode==='Playlist'){refreshQueue();updateMeter();if(mode==='Playlist')markCurrent()}
  if(mode==='Vinyl'&&!animation)animation=requestAnimationFrame(animate);
  if(mode==='Jam')jam.tick();
  paintControls();
  if(!seeking&&!drag)progress(time);
  pollVolume();
 }
 const unique=arr=>{const seen=new Set();return arr.filter(t=>t?.uri&&!seen.has(t.uri)&&seen.add(t.uri))};
 const flatten=a=>a.flatMap(t=>t.items?[t,...flatten(t.items)]:[t]);
 async function content(directory=folder){
  const api=platform.LibraryAPI;if(!api?.getContents)throw Error('Library unavailable');
  const a=[];
  for(let offset=0;offset<10000;offset+=200){
   const r=await api.getContents({offset,limit:200,flattenTree:true,...directory?{folderUri:directory}:{}});
   a.push(...r.items);if(!r.items.length||a.length>=r.totalLength||r.items.length<200)break
  }
  return unique(a)
 }
 async function readLibrary(name,restore){
  const id=++librarySeq;
  items=[];homeGroups=null;$('list').classList.remove('recentGrid');
  $('list').textContent='Loading…';$('section').textContent=name==='Home'?'Home / Recently played':name==='Library'?'Home / Saved':name;
  resetCollection(name);
  if(name==='Home'||name==='Library'){
   const recent=name==='Home';
   const toggle=btn(recent?'Saved':'Recently played',()=>choose(recent?'Library':'Home'));
   toggle.title=recent?'Browse your saved library':'Return to recently played';
   $('actions').append(toggle)
  }
  if(folder)$('actions').prepend(btn('← All folders',()=>choose('Directories')));
  let arr=[];
  try{
   if(name==='Home'){
    const groups=await recentHome();
    if(id!==librarySeq||mode!==name)return;
    if(!groups.some(g=>g.rows.length))return switchTo('Library');
    homeGroups=groups;arr=groups.flatMap(g=>g.rows);
   }else if(name==='Playlists'||name==='Directories'&&!folder){
    const r=await platform.RootlistAPI?.getContents?.();
    const a=r?.items?flatten(r.items):await content();
    arr=unique(a.filter(t=>t.type===(name==='Directories'?'folder':'playlist')))
   }else{
    const a=await content();
    const kinds={Artists:['artist'],Albums:['album'],Music:['playlist','album','artist','liked_songs'],Podcasts:['show','podcast','your_episodes'],Audiobooks:['audiobook','book','author']};
    if(name==='Album Artists')arr=unique(a.filter(t=>t.type==='album').flatMap(t=>t.artists||[t.artist]));
    else arr=kinds[name]?a.filter(t=>kinds[name].includes(t.type)):a
   }
   if(id!==librarySeq||mode!==name)return;
   items=arr;if(restore)$('filter').value=restore.query;
   renderItems();if(restore){
    $('list').scrollTop=restore.scroll;
    if(name==='Home')for(const col of $('list').querySelectorAll('.recentItems'))col.scrollTop=recentScroll[col.dataset.group]||0
   }
  }catch(e){
   if(id!==librarySeq)return;
   $('list').textContent='This list could not load. Use Spotify to open your full library.';
   $('actions').prepend(btn('Retry',()=>readLibrary(name)))
  }
 }
 function renderItems(){
  const f=$('filter').value.toLowerCase().trim();
  if(mode==='Home'){
   if(homeGroups)renderRecent(f);
   return
  }
  const results=matches??collectionItems().filter(t=>(t.name+' '+(t.owner?.name||'')+' '+(t.artists||[]).map(a=>a.name).join(' ')).toLowerCase().includes(f));
  const list=$('list');list.replaceChildren();list.scrollTop=0;
  let off=0;
  function batch(){
   const more=list.querySelector('.load');if(more)more.remove();
   for(const t of results.slice(off,off+60)){
    list.append(libraryCard(t))
   }
   off+=60;if(off<results.length)list.append(btn('Load more ↓',batch,'load'))
  }
  batch();if(!results.length)list.textContent=f?'No matches.':curated&&!editing?'Choose favorites with Edit.':'No saved items here.'
 }
 /*HOME*/
 /*COLLECTIONS*/
 $('filter').oninput=()=>{clearSearch();renderItems()};
 // Hold a requested state over stale Spotify reads, with a bounded rollback.
 const pending=new Map();
 const readControl=id=>id==='play'?!!safe(()=>P.isPlaying(),state()?.isPaused===false):
   id==='repeat'?Number(safe(()=>P.getRepeat(),state()?.repeat||0)):!!safe(()=>P.getShuffle(),state()?.shuffle||false);
 function controlState(id){
  const actual=readControl(id), action=pending.get(id);
  if(!action)return actual;
  if(actual===action.value){
   if(performance.now()-action.at>180)pending.delete(id);
   return actual
  }
  if(performance.now()-action.at<1450)return action.value;
  pending.delete(id);return actual
 }
 function writeText(id,s){if($(id).textContent!==s)$(id).textContent=s}
 function paintControls(){
  playing=controlState('play');paintQueue();
  const repeat=controlState('repeat'),shuffle=controlState('shuffle');
  writeText('status',playing?'[Playing]':uri?'[Paused]':'[Stopped]');
  writeText('play',ref?'▶':playing?'Ⅱ':'▶');writeText('bit',ref?'(119 kbps)':'');
  $('repeat').classList.toggle('one',repeat===2);
  $('repeat').title=['Repeat off','Repeat all','Repeat one'][repeat]||'Repeat';
  for(const [id,active] of [['repeat',!!repeat],['shuffle',shuffle],['play',playing]]){
   if(id!=='play')$(id).classList.toggle('chosen',active);
   $(id).setAttribute('aria-pressed',String(active))
  }
 }
 let queuedTick=false;
 function syncSoon(){
  if(queuedTick||document.hidden)return;
  queuedTick=true;
  requestAnimationFrame(()=>{queuedTick=false;safe(tick)})
 }
 function press(id){
  const before=controlState(id), value=id==='repeat'?(before+1)%3:!before;
  const action={at:performance.now(),value};
  pending.set(id,action);paintControls();
  execute(async()=>{
   try{
    if(id==='play'){
     const method=value?'play':'pause';
     if(demo)await P.togglePlay();
     else await transport(method)
    }else if(id==='shuffle')await (P.setShuffle?transport('setShuffle',value):P.toggleShuffle());
    else await (P.setRepeat?transport('setRepeat',value):P.toggleRepeat())
   }catch(error){
    if(pending.get(id)===action){pending.delete(id);paintControls()}
    throw error
   }finally{syncSoon()}
  })
 }
 for(const id of ['play','shuffle','repeat'])$(id).onclick=()=>press(id);
 for(const [id,method] of [['previous','back'],['next','next']]){
  $(id).onclick=()=>execute(async()=>{
   const b=$(id);b.classList.add('waiting');
   clearTimeout(b._wait);b._wait=setTimeout(()=>b.classList.remove('waiting'),1200);
   try{await transport(method)}finally{syncSoon()}
  })
 }
 shell.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(!b||b.disabled)return;
  b.classList.add('pressed');clearTimeout(b._press);
  b._press=setTimeout(()=>b.classList.remove('pressed'),130)
 },true);
 // Draw from input events immediately. Coalesce Spotify writes and ignore
 // delayed device echoes until the final value has had time to settle.
 const volume=$('volume'),percent=$('percent');
 let volumeTimer=0,volumeUntil=0,targetVolume=0,lastWrite=-Infinity,held=false;
 function drawVolume(n){
  const v=clamp(n,0,100);
  fill(volume,v);percent.textContent=Math.round(v)+'%';
  volume.setAttribute('aria-valuetext',percent.textContent)
 }
 function sendVolume(){
  clearTimeout(volumeTimer);volumeTimer=0;
  lastWrite=performance.now();volumeUntil=lastWrite+700;
  execute(()=>P.setVolume(targetVolume/100))
 }
 function pollVolume(){
  if(held||volumeTimer||performance.now()<volumeUntil)return;
  const n=safe(()=>P.getVolume(),null);
  if(Number.isFinite(n))drawVolume(n*100)
 }
 volume.onpointerdown=()=>{held=true};
 const releaseVolume=()=>{if(held){held=false;if(volumeTimer)sendVolume()}};
 window.addEventListener('pointerup',releaseVolume,true);
 window.addEventListener('pointercancel',releaseVolume,true);
 window.addEventListener('blur',releaseVolume);
 volume.oninput=()=>{
  targetVolume=+volume.value;drawVolume(targetVolume);
  const remain=32-(performance.now()-lastWrite);
  if(remain<=0)sendVolume();
  else if(!volumeTimer)volumeTimer=setTimeout(sendVolume,remain)
 };
 volume.onchange=()=>{if(volumeTimer)sendVolume()};
 $('seek').oninput=e=>{seeking=true;progress(+e.target.value)};
 $('seek').onchange=e=>{seeking=false;seek(+e.target.value)};
 $('seek').onpointercancel=()=>{seeking=false};

 $('full').onclick=()=>execute(async()=>{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()});
 document.addEventListener('fullscreenchange',()=>{shell.classList.toggle('desktop',!demo&&mode!=='Native'&&!document.fullscreenElement);$('move').hidden=!!document.fullscreenElement||demo});
 $('leave').onclick=()=>choose('Spotify');
 shell.addEventListener('click',e=>{if(!e.target.closest('#more')&&e.target.textContent!=='More')$('more').hidden=true});
 document.addEventListener('pointerdown',e=>{if(!e.composedPath().includes(host))$('more').hidden=true});
 const toggle=()=>switchTo(mode==='Off'||mode==='Native'?last:'Off');
 document.addEventListener('keydown',e=>{
  if(e.altKey&&e.shiftKey&&e.code==='KeyR'){e.preventDefault();e.stopPropagation();toggle();return}
  if(mode==='Off'||mode==='Native')return;
  if(mode==='Jam'&&e.composedPath().some(t=>t.tagName==='INPUT')&&e.key!=='Escape'){e.stopPropagation();return}
  if(editorKey(e))return;
  if(e.key==='Escape'){
   if(!$('more').hidden)$('more').hidden=true;
   else if(mode==='Playlist')closePlaylist();
   else if(mode==='Artist')leaveArtist();
   else if(mode==='Listening stats'||mode==='Audio'||mode==='Jam')choose('Home');
   else if(drag)cancelDrag();
   else if(document.fullscreenElement||mode==='Native')return;
   else choose('Spotify');
   e.stopPropagation();e.preventDefault()
  }
  if(e.composedPath().includes($('songFilter')))e.stopPropagation();
  if(e.composedPath().includes($('filter'))){
   if(e.key==='Enter'&&curated&&editing&&!e.isComposing){
    e.preventDefault();$('findCollection')?.click()
   }
   e.stopPropagation()
  }
 },true);
 document.body.append(host);
 if(!demo){
  safe(()=>new S.Topbar.Button('rmpc · Alt+Shift+R','<svg viewBox="0 0 24 24" width="20" height="20"><path fill="none" stroke="currentColor" stroke-width="2" d="M2 4h20v16H2zM6 9l3 3-3 3m6 0h6"/></svg>',toggle))
 }
 setInterval(()=>{if(!document.hidden&&mode!=='Off')safe(tick)},350);
 P.addEventListener?.('songchange',()=>{safe(tick);syncSoon()});
 for(const name of ['onplaypause','onvolumechange','onqueuechange'])safe(()=>P.addEventListener?.(name,syncSoon));
 document.addEventListener('visibilitychange',syncSoon);
 $('right').classList.add('plain');switchTo('Queue');
 if(demo)S.rmpcExample.init((action)=>{ref=action==='reference';switchTo(ref?'Queue':action)})
}
start()
})();
