// One data-only peer. Exchange complete descriptions so no signaling service is needed.
function jamLink({opened,received,ended},servers){
 const pc=new RTCPeerConnection({iceServers:servers});
 let channel,closed=false,timeout,grace;
 function close(reason){
  if(closed)return;
  closed=true;
  clearTimeout(timeout);clearTimeout(grace);
  channel?.close();pc.close();
  if(reason)ended(reason)
 }
 function arm(ms,message){
  clearTimeout(timeout);
  timeout=setTimeout(()=>close(message),ms)
 }
 arm(300000,'Invite expired. Start again.');
 pc.onconnectionstatechange=()=>{
  if(pc.connectionState==='failed')close('No direct path. Try a TURN relay or a different network.');
  clearTimeout(grace);
  if(pc.connectionState==='disconnected')grace=setTimeout(()=>close('Connection lost. Pair again.'),12000)
 };
 function bind(c){
  if(channel||c.label!=='rmpc-jam-2'){c.close();return}
  channel=c;
  c.onopen=()=>{
   if(closed)return;
   clearTimeout(timeout);opened()
  };
  c.onclose=()=>close('Room closed. Pair again to start fresh.');
  c.onmessage=e=>{
   if(typeof e.data!=='string'||e.data.length>4096)return;
   const msg=safe(()=>JSON.parse(e.data),null);
   if(msg&&typeof msg==='object')received(msg)
  }
 }
 pc.ondatachannel=e=>bind(e.channel);
 async function description(){
  // Gather host and server-reflexive candidates before copying the code.
  await pc.setLocalDescription();
  if(pc.iceGatheringState!=='complete')await new Promise(resolve=>{
   const done=()=>{clearTimeout(limit);pc.onicegatheringstatechange=null;resolve()};
   const limit=setTimeout(done,8000);
   pc.onicegatheringstatechange=()=>{if(pc.iceGatheringState==='complete')done()}
  });
  if(closed)return;
  const {type,sdp}=pc.localDescription;
  if(!sdp.includes('a=candidate:'))throw Error('No network candidates. Try other network settings.');
  return 'jam2-'+type+'-'+btoa(sdp)
 }
 async function accept(code,type){
  const prefix='jam2-'+type+'-';
  const sdp=code.startsWith(prefix)&&code.length<24000?safe(()=>atob(code.slice(prefix.length)),''):'';
  const media=sdp.match(/^m=.*/gm)||[];
  if(media.length!==1||!/^m=application \d+ UDP\/DTLS\/SCTP webrtc-datachannel$/.test(media[0])||!sdp.includes('a=candidate:'))
   throw Error('Paste the full '+type+' code from your friend.');
  try{await pc.setRemoteDescription({type,sdp})}
  catch{throw Error('Invalid '+type+'. Check the code and try again.')}
  if(channel?.readyState!=='open')arm(type==='offer'?120000:45000,'Pairing timed out. Try again or configure TURN.')
 }
 return {
  close,
  invite(){bind(pc.createDataChannel('rmpc-jam-2'));return description()},
  async join(code){await accept(code,'offer');return description()},
  finish(code){return accept(code,'answer')},
  send(msg){
   if(closed||channel?.readyState!=='open')return;
   if(channel.bufferedAmount>524288)return close('Network too slow. Pair again.');
   try{channel.send(JSON.stringify(msg))}catch{close('Connection lost. Pair again.')}
  }
 }
}
