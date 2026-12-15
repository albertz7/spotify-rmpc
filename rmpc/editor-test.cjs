const {chromium}=require('playwright'),assert=require('node:assert/strict');
process.chdir(__dirname);
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
  const page=await browser.newPage({viewport:{width:1440,height:840}});
  page.setDefaultTimeout(2800);
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.route('https://fixture.test/',r=>r.fulfill({contentType:'text/html',body:'<body></body>'}));
  await page.goto('https://fixture.test/');
  await page.evaluate(()=>{
   const u=(type,n)=>'spotify:'+type+':'+String(n).padStart(22,'0');
   const artist={name:'MF DOOM',uri:u('artist',1),type:'artist'};
   const album={name:'Madvillainy',uri:u('album',1),type:'album',artists:[artist]};
   const songs=['All Caps','Doomsday','All Caps','One Beer','Accordion','Fancy Clown','Meat Grinder','Hoe Cakes'].map((name,i)=>({
    name,uri:u('track',i===2?0:i),artists:[artist],album,duration:{milliseconds:130000},uid:'song'+i
   }));
   const onQueue=t=>({contextTrack:{uid:t.uid,uri:t.uri,metadata:{title:t.name,artist_name:artist.name,album_title:album.name,album_uri:album.uri}}});
   const list=['boom','i like','playlist  ','Evening','playlist deluxe','rock and roll','kpop','Zebra'].map((name,i)=>({
    uri:u('playlist',i),name,type:'playlist',canAddTo:true,lastPlayedAt:'2026-10-0'+(i+1)
   }));
   const clone=t=>JSON.parse(JSON.stringify(t));
   window.rows=clone(songs);window.calls=[];window.editable=true;
   window.q=songs.map(onQueue);
   const pos=(rows,at)=>at.after==='end'?rows.length:rows.findIndex(a=>(a.contextTrack||a).uid===(at.after||at.before).uid)+(at.after?1:0);
   function move(rows,ref,at){
    const i=rows.findIndex(a=>(a.contextTrack||a).uid===ref.uid);
    const t=rows.splice(i,1)[0];rows.splice(pos(rows,at),0,t)
   }
   window.Spicetify={
    Player:{data:{item:onQueue(songs[5]).contextTrack},getDuration:()=>130000,getProgress:()=>5000,getVolume:()=>.55,isPlaying:()=>false},
    Queue:{nextTracks:q},Platform:{History:{location:{pathname:'/'},push(){}},
     UserAPI:{_user:{username:'fixture'}},PlayerAPI:{
      play:(a,l,v)=>calls.push(['play',a.uri,v.skipTo]),addToQueue:a=>calls.push(['queue',a[0].uri]),
      removeFromQueue:([t])=>{q.splice(q.findIndex(x=>x.contextTrack.uid===t.uid),1)},
      reorderQueue:([t],p)=>move(q,t,p),
      insertIntoQueue:([t],p)=>q.splice(pos(q,p),0,onQueue(songs.find(x=>x.uri===t.uri)))
     },
     LibraryAPI:{getContents:async()=>({items:[list[0],artist,album]})},RootlistAPI:{getContents:async()=>({items:list})},
     PlayHistoryAPI:{getContents:async()=>({items:[songs[0],songs[1],songs[0]].map(track=>({track}))})},
     PlaylistAPI:{
      getMetadata:async()=>({canEditItems:window.editable}),getContents:async()=>({items:clone(rows),totalLength:rows.length}),
      getItem:async()=>null,add:async(u,[uri],at)=>{calls.push(['add',u,uri]);if(u===list[0].uri)rows.splice(pos(rows,at),0,{...songs.find(x=>x.uri===uri),uid:'fresh'})},
      remove:async(u,[t])=>{calls.push(['remove',t.uid]);rows.splice(rows.findIndex(x=>x.uid===t.uid),1)},
      move:async(u,[t],at)=>move(rows,t,at)
     }
    },
    GraphQL:{Definitions:{},Request:async({name},vars)=>{
     if(name==='getAlbum')return {data:{albumUnion:{...album,tracksV2:{totalCount:songs.length,items:songs.map(track=>({track}))}}}};
     if(name==='queryArtistOverview')return {data:{artistUnion:{discography:{topTracks:{items:songs.map(track=>({track:{...track,album:{uri:track.uid==='song1'?'spotify:album:other':album.uri}}}))},popularReleasesAlbums:{items:[album]}}}}};
     if(vars.query==='delay')await new Promise(r=>setTimeout(r,600));
     const tracks=songs.map(s=>({item:{data:{uri:s.uri,name:s.name,albumOfTrack:album,artists:{items:[{profile:{name:artist.name}}]},duration:{totalMilliseconds:130000}}}}));
     return {data:{searchV2:{artists:{items:[{data:artist}]},albumsV2:{items:[{data:album}]},tracksV2:{items:tracks},playlists:{items:[{data:list[0]}]}}}};
    }}
   }
  });
  await page.addScriptTag({path:'rmpc-desktop.js'});
  const get=s=>page.locator(s),click=s=>get(s).first().click(),tab=name=>page.getByRole('button',{name,exact:true}).first().click();
  const wait=async s=>get(s).first().waitFor(),song=i=>get('#songRows .songRow').nth(i);
  const shot=name=>process.env.PREVIEW? page.screenshot({path:process.env.PREVIEW+'/'+name+'.png'}):Promise.resolve();
  await click('#tracks .albumJump');
  await wait('#songRows .songRow');assert.equal(await get('#playlistName').innerText(),'Madvillainy');
  await song(1).dblclick();assert.match(await page.evaluate(()=>calls.at(-1)[1]),/^spotify:album/);
  await page.keyboard.press('Escape');
  await click('#tracks .row:nth-child(2)');
  await page.keyboard.press('Alt+ArrowDown');assert.equal(await page.evaluate(()=>q[1].contextTrack.uid),'song0');
  await page.keyboard.press('Control+z');assert.equal(await page.evaluate(()=>q[0].contextTrack.uid),'song0');
  await click('#tracks .row:nth-child(4)');await page.keyboard.press('Backspace');
  assert.equal(await page.evaluate(()=>q.some(x=>x.contextTrack.uid==='song2')),false);
  await click('.undo');assert.equal(await page.evaluate(()=>q.length),8);
  await tab('Home');
  assert.equal(await get('nav button').filter({hasText:'Library'}).count(),0);
  await wait('.recentItems .item');
  assert.deepEqual(await get('.recentItems').evaluateAll(groups=>groups.map(n=>n.children.length)),[2,1,1]);
  await get('#filter').fill('Madvillainy');
  await click('[data-group=Albums] .item');
  await wait('#songRows .songRow');assert.equal(await get('#playlistName').innerText(),'Madvillainy');
  await page.keyboard.press('Escape');await wait('.recentItems .item');
  assert.equal(await get('#filter').inputValue(),'Madvillainy');
  await get('#filter').fill('');
  await click('[data-group=Artists] .item');await wait('.popular');
  await page.keyboard.press('Escape');await wait('.recentItems .item');
  for(const width of [1920,1366,1024,800,520]){
   await page.setViewportSize({width,height:740});
   assert.ok(await get('#list').evaluate(n=>n.scrollWidth<=n.clientWidth+1&&[...n.querySelectorAll('.recentItems')].every(g=>g.clientHeight>0&&g.scrollWidth<=g.clientWidth+1)));
  }
  await page.setViewportSize({width:1440,height:840});
  await get('#list .item').first().click({button:'right'});
  await wait('#destItems button');
  const choices=()=>get('#destItems .ellipsis').allTextContents();
  assert.deepEqual((await choices()).slice(0,2),['playlist','Zebra']);
  assert.equal((await choices()).length,6);
  await get('#destInput').fill('i like');await get('#destInput').press('Enter');
  assert.equal(await page.evaluate(()=>calls.at(-1)[0]),'add');
  await get('#list .item').first().click({button:'right'});
  await wait('#destItems button');assert.deepEqual((await choices()).slice(0,2),['playlist','i like']);
  await page.keyboard.press('Escape');await tab('Saved');await wait('#list .item');assert.equal(await get('nav .on').innerText(),'Home');await click('#list .item');
  await song(2).click();await click('#quickQueue');
  assert.equal(await page.evaluate(()=>calls.at(-1)[0]),'queue');
  await song(2).click({button:'right'});await wait('#destItems button');await shot('picker');
  await page.keyboard.press('Escape');await song(2).press('Backspace');
  assert.deepEqual(await page.evaluate(()=>calls.at(-1)),['remove','song2']);
  await click('.undo');await wait('#songRows .songRow');
  assert.equal(await page.evaluate(()=>rows[2].uid),'fresh');
  await song(1).dragTo(song(3));assert.equal(await page.evaluate(()=>rows[3].uid),'song1');
  await page.keyboard.press('Control+z');
  assert.equal(await page.evaluate(()=>rows[1].uid),'song1');
  await page.evaluate(()=>window.editable=false);
  await song(1).click();await page.keyboard.press('Backspace');
  assert.equal(await page.evaluate(()=>rows.length),8);
  await get('#songFilter').fill('All');await get('#songFilter').press('Backspace');
  assert.equal(await get('#songFilter').inputValue(),'Al');
  await tab('Search');const query=get('#query');await query.fill('delay');await page.waitForTimeout(300);
  await query.fill('MF DOOM');await query.press('Enter');await wait('.feature .item');
  await page.waitForTimeout(670);await shot('results');
  assert.equal(await get('.feature .musicHeading').innerText(),'Artists');
  await click('.feature .item');await wait('.popular');assert.equal(await get('.popular .record').first().innerText(),'Madvillainy');assert.equal(await get('.mine .plays').first().innerText(),'2');assert.equal(await get('.popular .record').nth(1).innerText(),'Madvillainy');await shot('artist');
  await click('#profile .musicGrid .item');await wait('#songRows .songRow');await page.keyboard.press('Escape');
  assert.ok(await get('#profile').isVisible());await page.keyboard.press('Escape');
  for(const [term,label] of [['All Caps','Songs'],['Madvillainy','Albums'],['boom','Playlists']]){
   await query.fill(term);await query.press('Enter');await wait('.feature .item');
   assert.equal(await get('.feature .musicHeading').innerText(),label)
  }
  for(const width of [1920,1366,1024,800,520]){
   await page.setViewportSize({width,height:740});
   assert.ok(await get('#results').evaluate(n=>n.scrollWidth<=n.clientWidth+1));
  }
  assert.deepEqual(errors,[]);
  console.log('Queue, picker, selection, edits, undo, history, relevance, album navigation and responsive layout passed')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

