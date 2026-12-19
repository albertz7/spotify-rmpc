// Jam is independent of Spotify's native session. A connected peer is not proof of membership.
const jam=(()=>{
 const page=$('jam');
 page.innerHTML=`
 <aside>
  <div class="jHeading">Listening together<button id="jNative">Spotify ↗</button></div>
  <div id="jNow"><div class="art" id="jCover"></div>
   <div><strong id="jStatus" role="status"></strong><small id="jDetail"></small></div>
  </div>
  <div class="jListener"><span>You</span><progress id="jLocal" max="1"></progress><span id="jTime"></span></div>
  <div class="jListener"><span>Friend</span><progress id="jRemote" max="1"></progress><span id="jOther"></span></div>
  <div class="jHeading"><span id="jRoom">Private room</span><button hidden id="jLeave">Cancel</button></div>
  <div id="jSetup">
   <small>Start or join a Jam in Spotify first. Pair here to share drawings and playback estimates.</small>
   <div class="jRow"><button id="jInvite" class="on">Create invite</button><button id="jJoin">Join room</button></div>
   <small>Pairing starts a blank room. Share codes privately. Your friend can see your IP. Playback sharing pauses outside this tab.</small>
   <details><summary>Network settings</summary>
    <small>Direct pairing uses Google STUN outside the demo. Optional TURN relay for restricted networks.</small>
    <input id="jTurn" placeholder="turns:relay.example.org:5349" aria-label="TURN URL">
    <input id="jUser" placeholder="TURN username" aria-label="TURN username">
    <input id="jPass" type="password" placeholder="TURN password" aria-label="TURN password" autocomplete="new-password">
   </details>
  </div>
  <small id="jInstruction" role="status"></small>
  <div id="jOutgoing" hidden><input id="jCode" aria-label="Your pairing code" readonly><button id="jCopy">Copy</button></div>
  <div id="jIncoming" hidden><input id="jInput" maxlength="24000" aria-label="Friend’s pairing code"><button class="on" id="jPair">Pair</button></div>
  <small id="jError" role="alert"></small>
 </aside>
 <section>
  <div class="jHeading">Whiteboard<small id="jScope">Only you</small></div>
  <div id="jSketch">
   <div id="jPaper"><div id="jRail"></div></div>
   <div id="jTools"><div id="jColors"></div><button id="jSize">Pen · 3</button><button id="jUndo">Undo</button><button id="jClear">Clear mine</button></div>
  </div>
 </section>`;
 for(const input of page.querySelectorAll('input')){
  input.spellcheck=false;
  if(!input.autocomplete)input.autocomplete='off'
 }
 const board=jamBoard($('jSketch'),send);

 let peer=null,online=false,reply=false,remote=null,aligned=0,seen=0,interval,art,nonce=0;
 const pending=new Map();
 function send(m){peer?.send(m)}
 function sample(){
  const id=mode==='Jam'&&/^spotify:track:[a-zA-Z0-9]+$/.test(uri)?uri:'';
  const ms=safe(()=>P.getProgress(),null),play=safe(()=>P.isPlaying(),null);
  if(!id||currentTrack().uri!==id||!Number.isFinite(ms)||ms<0||typeof play!=='boolean')return {id:'',away:mode!=='Jam'};
  return {id,ms:Math.round(ms),play}
 }
 function probe(){
  if(!online)return;
  if(performance.now()-seen>15000)return end('Connection lost. Pair again.');
  if(pending.size>=20)pending.clear();
  pending.set(++nonce,performance.now());send({k:'ping',n:nonce})
 }
 function receive(m){
  if(!online)return;
  if(m.k==='ping'&&Number.isSafeInteger(m.n))return send({k:'pong',n:m.n,...sample()});
  if(m.k==='away'){remote={away:true};aligned=0;return}
  if(m.k==='pong'&&pending.has(m.n)){
   const now=performance.now(),rtt=now-pending.get(m.n);
   pending.delete(m.n);seen=now;
   const me=sample(),previous=remote;
   remote={away:m.away===true};
   if(/^spotify:track:[a-zA-Z0-9]{1,32}$/.test(m.id)&&typeof m.id==='string'&&
      Number.isFinite(m.ms)&&m.ms>=0&&m.ms<86400000&&typeof m.play==='boolean'){
    remote={id:m.id,ms:m.ms+(m.play?rtt/2:0),raw:m.ms,play:m.play,rtt,local:me.ms}
   }
   const close=me.id&&me.id===remote.id&&me.play&&remote.play&&rtt<500&&Math.abs(me.ms-remote.ms)<=500;
   const moving=previous?.id===me.id&&remote.raw>previous.raw&&me.ms>previous.local;
   aligned=close?(moving?aligned+1:1):0;
   if(mode==='Jam')update(me);
   return
  }
  board.receive(m)
 }
 function update(me){
  const fresh=online&&performance.now()-seen<3500;
  const other=fresh?remote:null;
  const same=!!me.id&&me.id===other?.id;
  const theirTime=other?.id?other.ms+(other.play?performance.now()-seen:0):null;
  const diff=theirTime-me.ms;
  let label='Solo',detail='Pair to compare playback.';
  if(online){
   if(!other){label='Checking…';detail='Waiting for playback data.';aligned=0}
   else if(other.away){label='Friend away';detail='Jam tab closed.'}
   else if(!me.id||!other.id){label='Waiting for music';detail='Both players need a Spotify track.'}
   else if(!same){label='Different tracks';detail='Check your Spotify Jam.'}
   else if(me.play!==other.play){label='One paused';detail=me.play?'Friend paused.':'You paused.'}
   else if(!me.play){label='Both paused';detail='Same track.'}
   else if(other.rtt>=500){label='Same track';detail='Network delay too high.'}
   else {
    label=Math.abs(diff)>500?'Out of sync':aligned>=3?'Looks synced':'Checking…';
    detail='Est. gap '+(Math.abs(diff)/1000).toFixed(1)+' s'+(Math.abs(diff)>500?(diff>0?' · friend ahead':' · you ahead'):'')
   }
  }
  $('jStatus').textContent=label;$('jDetail').textContent=detail;
  $('jTime').textContent=me.id?fmt(me.ms):'–:––';
  $('jOther').textContent=theirTime==null?'–:––':fmt(theirTime);
  $('jLocal').value=duration&&me.id?me.ms/duration:0;
  $('jRemote').value=same&&duration?theirTime/duration:0;

 }
 function tick(){
  if(art!==track){art=track;setArt($('jCover'),track.cover||[],track.album)}
  board.tick();update(sample())
 }
 function end(message=''){
  peer?.close();peer=null;
  if(online){board.reset(false)}
  online=false;reply=false;remote=null;aligned=0;clearInterval(interval);pending.clear();
  $('jRoom').textContent='Private room';$('jScope').textContent='Only you';
  $('jInstruction').textContent='';$('jError').textContent=message;
  $('jSetup').hidden=false;$('jLeave').hidden=$('jOutgoing').hidden=$('jIncoming').hidden=true;
  $('jInput').value=$('jCode').value='';
  if(mode==='Jam')tick()
 }
 function opened(){
  online=true;seen=performance.now();
  board.reset(reply);
  $('jOutgoing').hidden=$('jIncoming').hidden=true;
  $('jCode').value=$('jInput').value='';
  $('jRoom').textContent='● Connected';$('jScope').textContent='Shared · 2';
  $('jLeave').textContent='Leave';
  $('jInstruction').textContent='Comparing player positions only. Sound at your headphones may differ. Leaving clears the room for both of you.';
  $('jError').textContent='';
  interval=setInterval(probe,1000);probe()
 }
 function input(prompt,action){
  $('jIncoming').hidden=false;$('jInput').value='';$('jInput').placeholder=prompt;
  $('jPair').textContent=action;$('jPair').disabled=false;$('jInput').focus()
 }
 function output(code){
  $('jCode').value=code;$('jOutgoing').hidden=false;$('jCopy').textContent='Copy'
 }
 function connect(){
  if(!window.RTCPeerConnection)throw Error('WebRTC unavailable in this client.');
  const servers=demo?[]:[{urls:'stun:stun.l.google.com:19302'}];
  const urls=$('jTurn').value.trim();
  if(urls){
   if(!/^turns?:[^\s]+$/i.test(urls))throw Error('Enter a turn: or turns: address.');
   servers.push({urls,username:$('jUser').value,credential:$('jPass').value})
  }
  try{return jamLink({opened,received:receive,ended:end},servers)}
  catch{throw Error('Could not start WebRTC. Check network settings.')}
 }
 async function startPair(join){
  end();reply=join;
  $('jSetup').hidden=true;$('jLeave').hidden=false;$('jLeave').textContent='Cancel';
  if(join){
   $('jInstruction').textContent='Paste your friend’s invite to create a reply.';
   return input('Paste invite','Create reply')
  }
  let link;
  try{
   link=peer=connect();$('jInstruction').textContent='Creating invite…';
   const code=await link.invite();
   if(peer!==link)return;
   $('jInstruction').textContent='Send this invite privately. Paste the reply below within five minutes.';
   output(code);input('Paste reply','Connect')
  }catch(e){if(!peer||peer===link)end(e.message)}
 }
 $('jInvite').onclick=()=>startPair(false);
 $('jJoin').onclick=()=>startPair(true);
 $('jLeave').onclick=()=>end();
 $('jPair').onclick=async()=>{
  const code=$('jInput').value.trim();
  $('jError').textContent='';$('jPair').disabled=true;
  let link=peer;
  try{
   if(reply)link=peer=connect();
   const answer=reply?await link.join(code):await link.finish(code);
   if(peer!==link||online)return;
   $('jIncoming').hidden=true;$('jOutgoing').hidden=true;
   if(reply)output(answer);
   $('jInstruction').textContent=reply?'Send this reply back within two minutes. Waiting for your friend…':'Connecting…'
  }catch(e){
   if(peer!==link)return;
   if(reply){peer?.close();peer=null}
   $('jError').textContent=e.message;$('jPair').disabled=false
  }
 };
 $('jCopy').onclick=async()=>{
  const field=$('jCode');field.select();
  try{await navigator.clipboard.writeText(field.value);$('jCopy').textContent='Copied'}
  catch{$('jCopy').textContent=document.execCommand('copy')?'Copied':'Select & copy'}
 };
 $('jNative').onclick=()=>choose('Spotify');
 function visible(show){
  if(page.hidden===!show)return;
  page.hidden=!show;
  aligned=0;remote=null;pending.clear();
  if(!show){board.stop();send({k:'away'})}
  else {board.show();if(online)probe()}
 }
 return {visible,tick}
})();
