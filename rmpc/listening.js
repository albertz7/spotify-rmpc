// Per-account aggregates. No audio, playlist membership or event log is stored.
const statsView=$('listening');
const totals=new Map(),dirtyStats=new Set();
let ledger=null,statsSince=0,statsLoading=false,statsAccount='',statsIssue='',nextAttempt=0;
let resumePoint=null,playSession=null,previousPoint=null,statsKind='Songs',statsOrder='count',statsLimit=60;
let lastStatsWrite=0,lastStatsPaint=0,artistStats=null;
function loadLedger(user){
 return new Promise((resolve,reject)=>{
  const request=indexedDB.open('rmpc.listening.v1.'+user,1);
  request.onupgradeneeded=()=>{
   request.result.createObjectStore('tracks',{keyPath:'uri'});
   request.result.createObjectStore('settings')
  };
  request.onerror=()=>reject(request.error);
  request.onsuccess=()=>{
   const db=request.result;
   const tx=db.transaction(['tracks','settings'],'readwrite');
   const rows=tx.objectStore('tracks').getAll(),settings=tx.objectStore('settings');
   const resume=settings.get('resume'),start=settings.get('since'),now=Date.now();
   start.onsuccess=()=>{if(!start.result)settings.put(now,'since')};
   tx.oncomplete=()=>resolve({db,rows:rows.result,resume:resume.result,since:start.result||now});
   tx.onabort=()=>{db.close();reject(tx.error)}
  }
 })
}
async function startLedger(){
 if(demo||statsLoading||ledger||Date.now()<nextAttempt)return;
 statsLoading=true;
 try{
  const users=platform.UserAPI;
  const user=users?._user?.username||(await users?.getUser?.())?.username;
  if(!user)throw Error('Account unavailable');
  const data=await loadLedger(user);
  statsAccount=user;statsSince=data.since;resumePoint=data.resume;ledger=data.db;
  for(const record of data.rows)totals.set(record.uri,record);
  statsIssue='';sampleStats()
 }catch{
  nextAttempt=Date.now()+15000;
  statsIssue='Waiting for your Spotify account and local storage.'
 }finally{statsLoading=false;updateStats()}
}
function flushStats(){
 if(!ledger||!dirtyStats.size)return;
 const changed=[...dirtyStats];dirtyStats.clear();
 const failed=()=>{
  for(const id of changed)dirtyStats.add(id);
  statsIssue='Could not save listening stats on this PC.';updateStats()
 };
 try{
  const tx=ledger.transaction(['tracks','settings'],'readwrite'),store=tx.objectStore('tracks');
  // One checkpoint keeps a continued play from counting again after restarting the client.
  const session=playSession,point=previousPoint;
  if(session&&point?.uri===session.record.uri){
   tx.objectStore('settings').put({uri:point.uri,pos:point.pos,heard:session.heard,counted:session.counted},'resume')
  }
  tx.onabort=failed;
  tx.oncomplete=()=>{if(statsIssue){statsIssue='';updateStats()}};
  for(const id of changed)store.put(totals.get(id));
  lastStatsWrite=Date.now()
 }catch{failed()}
}
function statSong(item){
 const t=raw(item),m=t.m,artists=[];
 for(const key of Object.keys(m)){
  if(!/^artist_name(?::\d+)?$/.test(key)||!m[key])continue;
  const id=m[key.replace('name','uri')];
  artists.push({name:m[key],uri:id?.startsWith('spotify:artist:')?id:''})
 }
 for(const a of arrayOf(item.artists)){
  const name=a.profile?.name||a.name;
  if(!name)continue;
  const found=artists.find(x=>x.uri&&x.uri===a.uri||x.name===name);
  if(found)found.uri ||= a.uri;
  else artists.push({name,uri:a.uri})
 }
 if(!artists.length&&t.artist)artists.push({name:t.artist,uri:''});
 return {uri:t.uri,title:t.title,artist:artists.map(a=>a.name).join(', '),artists,album:t.album,albumUri:t.albumUri,
  cover:t.cover.filter(v=>imageUrl(v)).slice(0,2),ms:0,count:0}
}
function refreshSong(record,item){
 const updated=statSong(item);
 if(!updated.title)return;
 record.title=updated.title;
 if(updated.artists.length>=record.artists.length&&updated.artists.length){
  for(const a of updated.artists)if(!a.uri)a.uri=record.artists.find(b=>b.name===a.name)?.uri||'';
  record.artists=updated.artists;record.artist=updated.artist
 }
 if(updated.album)record.album=updated.album;
 if(updated.albumUri)record.albumUri=updated.albumUri
}
function statPoint(){
 const snapshot=state(),item=snapshot?.item||P.data?.item;
 if(!item?.uri?.startsWith('spotify:track:'))return null;
 const duration=Number(safe(()=>P.getDuration(),0)||snapshot?.duration||item.metadata?.duration?.milliseconds||item.metadata?.duration);
 const pos=Number(position());
 if(!(duration>0)||!Number.isFinite(pos))return null;
 return {uri:item.uri,uid:item.uid,item,pos:clamp(pos,0,duration),duration,stamp:performance.now(),
  active:readControl('play')&&!snapshot?.isBuffering}
}
function creditTime(session,ms){
 if(!(ms>0))return;
 const song=session.record;
 if(!song.title){session.pending=(session.pending||0)+ms;return}
 ms+=session.pending||0;session.pending=0;
 session.heard+=ms;song.ms+=ms;
 const play=!session.counted&&session.heard>=Math.min(30000,session.duration*.9);
 if(play){song.count++;session.counted=true}
 totals.set(song.uri,song);dirtyStats.add(song.uri);
 if(play||Date.now()-lastStatsWrite>=10000)flushStats();
 if(play)updateStats();
 else if(mode==='Listening stats'&&Date.now()-lastStatsPaint>=4000&&
         !statsView.contains(selectedTrack)&&!statsView.contains(root.activeElement))renderStats()
}
function sampleStats(){
 if(!ledger){startLedger();return}
 if(platform.UserAPI?._user?.username&&platform.UserAPI._user.username!==statsAccount){
  flushStats();ledger.close();ledger=null;totals.clear();playSession=previousPoint=null;statsSince=0;
  statsView.replaceChildren();artistStats=null;$('personal')?.parentElement.replaceChildren();updateStats();startLedger();return
 }
 const p=statPoint(),old=previousPoint;
 if(!p){
  flushStats();
  const missing=(state()?.item||P.data?.item)?.uri;
  if(missing&&missing!==playSession?.record.uri)playSession=null;
  previousPoint=null;return
 }
 previousPoint=p;
 const dt=old?p.stamp-old.stamp:0;
 const same=old&&p.uri===old.uri;
 // A queue refresh may replace a UID without starting a new play.
 const restart=same&&old.uid&&p.uid&&old.uid!==p.uid&&p.pos<2000&&old.pos>p.pos;
 const wrap=same&&old.active&&p.pos<old.pos&&dt>0&&dt<90000&&Math.abs(old.duration-old.pos+p.pos-dt)<600;
 const fresh=!playSession||p.uri!==playSession.record.uri||wrap||restart;
 if(!fresh&&(!playSession.record.title||!playSession.record.artists.length||old?.item!==p.item)){
  refreshSong(playSession.record,p.item)
 }
 // When background timers are throttled, require matching media and wall clocks.
 if(old&&old.active&&dt>0&&(dt<90000||Math.abs((fresh?old.duration+p.pos:p.pos)-old.pos-dt)<1500)){
  const advance=fresh?old.duration-old.pos:p.pos-old.pos;
  // A position jump is a seek. Credit only progress consistent with elapsed playback.
  if(advance>0&&advance<=dt+850&&(!fresh||Math.abs(advance+p.pos-dt)<1500))creditTime(playSession,Math.min(advance,dt+100))
 }
 if(fresh){
  const resume=resumePoint?.uri===p.uri&&p.pos>0&&Math.abs(resumePoint.pos-p.pos)<2500?resumePoint:null;
  resumePoint=null;
  const record=totals.get(p.uri)||statSong(p.item);
  if(totals.has(p.uri))refreshSong(record,p.item);
  playSession={record,duration:p.duration,heard:resume?.heard||0,counted:!!resume?.counted};
  if(old){
   const remaining=old.duration-old.pos;
   if(old.active&&dt>0&&p.pos>0&&remaining<=dt+100&&Math.abs(remaining+p.pos-dt)<850)
    creditTime(playSession,Math.min(p.pos,Math.max(0,dt-remaining)));
   flushStats()
  }
 }
 if(!p.active&&old?.active){
  flushStats();
  if(mode==='Listening stats'&&!statsView.contains(selectedTrack))renderStats()
 }
}
function pollStats(){safe(sampleStats)}
function formatHours(ms){
 const seconds=Math.floor(ms/1000),minutes=Math.floor(seconds/60);
 return minutes>=60?Math.floor(minutes/60)+'h '+minutes%60+'m':minutes?minutes+'m '+seconds%60+'s':seconds+'s'
}
function rankByPlays(a,b){return b.count-a.count||b.ms-a.ms}
function listeningRows(kind){
 if(kind==='Songs')return [...totals.values()];
 const seen=new Map();
 for(const t of totals.values()){
  const entities=kind==='Artists'?t.artists:[{name:t.album,uri:t.albumUri}];
  const used=new Set();
  for(const a of entities){
   if(!a.name)continue;
   const id=a.uri||a.name;
   if(used.has(id))continue;
   used.add(id);
   if(!seen.has(id))seen.set(id,{name:a.name,uri:a.uri,ms:0,count:0,artist:kind==='Albums'?t.artist:''});
   const r=seen.get(id);r.ms+=t.ms;r.count+=t.count
  }
 }
 return [...seen.values()]
}
function renderStats(){
 if(mode!=='Listening stats')return;
 lastStatsPaint=Date.now();
 const scroll=$('statsRows')?.scrollTop||0;
 const summary=el('section','statsSummary'),panel=el('section','statsTable');
 const {plays,ms}=Array.from(totals.values()).reduce((v,t)=>({plays:v.plays+t.count,ms:v.ms+t.ms}),{plays:0,ms:0});
 const since=statsSince?new Date(statsSince).toLocaleDateString(undefined,{year:'numeric',month:'short',day:'numeric'}):'';
 summary.append(heading('Listening stats'),el('small','',since?'Since '+since+' · This PC':'This PC'));
 for(const [label,val] of [['Time listened',formatHours(ms)],['Plays',plays.toLocaleString()],['Unique songs',[...totals.values()].filter(t=>t.count).length.toLocaleString()]]){
  const box=el('div','statValue');box.append(el('b','',val),el('div','',label));summary.append(box)
 }
 const tabs=el('div','statsTabs');
 for(const name of ['Songs','Artists','Albums']){
  const tab=btn(name,()=>{statsKind=name;statsLimit=60;$('statsRows').scrollTop=0;renderStats()},statsKind===name?'on':'');
  tab.setAttribute('aria-pressed',String(name===statsKind));tabs.append(tab)
 }
 const header=el('div','statLine statHeader');
 header.append(el('span','','#'),el('span','',statsKind.slice(0,-1)),el('span','statBy',statsKind==='Artists'?'':'Artist'));
 for(const [field,label] of [['count','Plays'],['ms','Time']]){
  const b=btn(label+(statsOrder===field?' ↓':''),()=>{statsOrder=field;$('statsRows').scrollTop=0;renderStats()});
  b.classList.toggle('ordered',statsOrder===field);
  b.title='Rank by '+label.toLowerCase();header.append(b)
 }
 const list=el('div');list.id='statsRows';
 const rows=listeningRows(statsKind).filter(t=>t.count||statsOrder==='ms').sort((a,b)=>b[statsOrder]-a[statsOrder]||rankByPlays(a,b));
 function append(){
  list.querySelector('.load')?.remove();
  const start=list.childElementCount;
  for(let i=start;i<Math.min(rows.length,statsLimit);i++){
   const t=rows[i],song=statsKind==='Songs';
   const b=el('button','statLine'+(song?' statSong':''));
   b.append(el('span','rank',i+1),el('span','ellipsis',t.title||t.name),el('span','ellipsis statBy',t.artist),el('span','statCount',t.count.toLocaleString()),el('span','statTime',formatHours(t.ms)));
   b.title=[t.title||t.name,t.artist].filter(Boolean).join(' · ');
   if(song)bindTrack(b,t,()=>playItem(t));
   else if(t.uri)b.onclick=()=>execute(()=>statsKind==='Artists'?openArtist(t):openPlaylist(t));
   else b.disabled=true;
   list.append(b)
  }
  if(rows.length>statsLimit)list.append(btn('Load more ↓',()=>{statsLimit+=60;append()},'load'))
 }
 append();
 if(!rows.length)list.append(el('div','statsEmpty',!ledger?'Opening local stats…':'Play a song to start your rankings.'));
 panel.append(tabs,header,list);
 if(statsView.contains(selectedTrack))selectTrack(null);
 statsView.replaceChildren(summary,panel);
 if(statsIssue)summary.append(el('div','statsWarning',statsIssue));
 summary.append(el('small','statsHint','A play counts after 30 seconds or 90% of the song, whichever comes first.'));
 list.scrollTop=scroll
}
function updateStats(){
 if(mode==='Listening stats')renderStats();
 if(mode==='Artist'&&artistStats?.panel.isConnected)artistStats.show()
}
function trackedTop(t){
 return [...totals.values()].filter(s=>s.count&&s.artists.some(a=>a.uri?a.uri===t.uri:a.name===t.name)).sort(rankByPlays).slice(0,3)
}
if(!demo){
 setInterval(pollStats,1000);
 for(const type of ['songchange','onplaypause','onseek'])safe(()=>P.addEventListener(type,pollStats));
 document.addEventListener('visibilitychange',()=>{pollStats();flushStats()});
 window.addEventListener('pagehide',()=>{pollStats();flushStats()});
 startLedger()
}
