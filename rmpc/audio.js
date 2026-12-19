// A request opens only while Audio is visible. The helper authenticates the
// Spotify process before accepting a single command, then closes the socket.
const audioPage=$('audioPage');
audioPage.innerHTML=`
 <section class="outputs">
  <div class="musicHeading">Playback outputs<button id="audioRefresh">Refresh</button></div>
  <div id="devices"></div>
  <small>Set default changes Windows playback for all apps. Call settings stay the same.</small>
 </section>
 <section class="routing">
  <div class="musicHeading">Signal check</div>
  <div id="signalTitle" role="status"></div>
  <div id="signalTrack"><i></i></div>
  <dl id="signalDetails"></dl>
  <div id="audioAdvice"></div>
  <div class="musicHeading">Connections</div>
  <div id="audioActions"></div>
 </section>`;
let audioSocket=null,audioTimer=0,lastSignal='',lastSound=0;
function stopAudioCheck(){
 clearTimeout(audioTimer);
 const old=audioSocket;audioSocket=null;
 if(old)old.close()
}
function requestAudio(command='status'){
 if(mode!=='Audio'||document.hidden)return;
 if(audioSocket?._acting)return;
 stopAudioCheck();
 if(demo){showOutputs(null);return}
 let ws;
 function finish(data){
  if(audioSocket!==ws)return;
  stopAudioCheck();
  showOutputs(data);
  audioTimer=setTimeout(()=>requestAudio(),data?950:3400)
 }
 try{
  ws=audioSocket=new WebSocket('ws://127.0.0.1:17643/rmpc-audio-v1');
  ws._acting=command!=='status';
  ws.onopen=()=>{if(ws===audioSocket)ws.send(command)};
  ws.onmessage=e=>{
   const data=safe(()=>JSON.parse(e.data),null);
   finish(Array.isArray(data?.rows)?data:null)
  };
  ws.onclose=()=>finish(null);
  audioTimer=setTimeout(()=>finish(null),3500)
 }catch{audioSocket=null;showOutputs(null)}
}
function startAudioCheck(){
 lastSound=0;lastSignal='';
 $('devices').replaceChildren();$('signalTitle').textContent='Checking outputs…';
 $('signalDetails').replaceChildren();$('audioAdvice').textContent='';
 $('signalTrack').firstChild.style.width='0%';
 requestAudio()
}
const podsName=r=>/airpods/i.test(r.name)&&!/hands.free|headset/i.test(r.name);
function showOutputs(data){
 const rows=data?.rows||[],pods=rows.find(podsName);
 const current=rows.find(r=>r.selected);
 const active=rows.filter(r=>r.active).sort((a,b)=>b.peak-a.peak)[0];
 const playing=readControl('play'),appLevel=safe(()=>P.getVolume(),null);
 const target=active||current,peak=active?.peak||0;
 if(peak>0){lastSignal=active.id;lastSound=Date.now()}
 const signal=active&&lastSignal===active.id&&Date.now()-lastSound<4500;
 const list=$('devices');
 const sorted=[...rows].sort((a,b)=>Number(podsName(b))-Number(podsName(a))||Number(b.selected)-Number(a.selected));
 const stamp=JSON.stringify([!!data,sorted.map(r=>[r.id,r.name,r.selected])]);
 if(list._stamp!==stamp||!list.children.length){
  list._stamp=stamp;list.replaceChildren();
  if(!data)list.append(el('div','audioEmpty',demo?'Audio controls are available in the desktop client.':'Windows helper unavailable. Check that rmpc Spectrum is running, then refresh.'));
  else if(!pods){
   const pair=btn('Bluetooth ↗',()=>requestAudio('bluetooth'),'audioButton');
   const row=el('div','device');
   const desc=el('div');desc.append(el('b','','AirPods'),el('small','','No stereo output available'));
   row.append(desc,pair);list.append(row)
  }
  for(const r of sorted){
   const row=el('div','device'),desc=el('div');
   row.classList.toggle('defaultOutput',r.selected);
   desc.append(el('div','deviceName',r.name),el('small','deviceInfo'));
   const action=r.selected?el('b','defaultLabel','✓ Default'):btn('Set default',()=>requestAudio('use:'+r.id),'audioButton');
   action.title=r.selected?'Windows playback default':'Use '+r.name+' for Windows playback';
   row.append(desc,action);list.append(row)
  }
 }
 list.querySelectorAll('.deviceInfo').forEach((node,i)=>{
  const r=sorted[i];
  node.textContent=[r.active?'Spotify active':'Connected',r.muted?'Muted':r.level>=0?r.level+'%':''].filter(Boolean).join(' · ')
 });
 $('signalTrack').firstChild.style.width=playing&&peak>0?Math.min(100,peak)+'%':'0%';
 const details=$('signalDetails');
 const lines=[['Windows',current?.name||(data?'No default':'Unavailable')],['Spotify',active?.name||(playing?'No local session':'Paused')],['App volume',Number.isFinite(appLevel)?Math.round(appLevel*100)+'%':'Unknown']];
 const key=JSON.stringify(lines);
 if(details._key!==key||!details.children.length){
  details._key=key;details.replaceChildren();
  for(const [k,v] of lines)details.append(el('dt','',k),el('dd','',v))
 }
 let title,advice;
 if(!data){title='No live readings';advice='Spotify Connect can still show where your music is playing.'}
 else if(!rows.length){title='No outputs found';advice='Connect headphones or speakers in Windows.'}
 else if(active&&current&&active!==current){title='Spotify is using another output';advice='Open Volume mixer and set Spotify’s output to Default. Pause and resume if needed.'}
 else if(target?.muted||target?.level===0){title='Windows output is muted';advice='Open Sound to check the output volume.'}
 else if(active?.blocked||appLevel===0){title='Spotify is muted';advice='Check the volume at the top of this window and Spotify’s slider in Volume mixer.'}
 else if(pods&&current&&!pods.selected&&(!active||active!==pods)){title='AirPods available';advice='Choose Set default next to your AirPods to switch Windows playback.'}
 else if(!playing){title='Ready to check';advice='Press play below to check the Spotify signal.'}
 else if(!active){title='No local Spotify session';advice='Open Spotify Connect and choose this PC. Then check Spotify’s output in Volume mixer.'}
 else if(signal){title=podsName(active)?'Signal reaching AirPods':'Spotify signal detected';advice=podsName(active)?'Still silent? Reconnect the AirPods in Bluetooth.':'The active Spotify output matches Windows.'}
 else {title=active.peak<0?'Session active · level unavailable':'Waiting for signal';advice='Try a louder passage, then check Spotify in Volume mixer.'}
 writeText('signalTitle',title);writeText('audioAdvice',advice);
 if(data?.error){writeText('audioAdvice',data.error);notice(data.error)}
 for(const b of $('audioActions').querySelectorAll('[data-windows]'))b.disabled=!data
}
$('audioRefresh').onclick=()=>requestAudio();
for(const [label,command] of [['Bluetooth','bluetooth'],['Volume mixer','apps-volume'],['Sound','sound']]){
 const b=btn(label+' ↗',()=>requestAudio(command),'audioButton');
 b.dataset.windows='';b.disabled=true;$('audioActions').append(b)
}
$('audioActions').append(btn('Spotify Connect ↗',()=>route('/connect-device-picker'),'audioButton'));
document.addEventListener('visibilitychange',()=>{
 if(mode==='Audio'){if(document.hidden)stopAudioCheck();else startAudioCheck()}
});
window.addEventListener('pagehide',stopAudioCheck);
