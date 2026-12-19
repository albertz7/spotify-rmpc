const {chromium}=require('playwright'),assert=require('node:assert/strict'),url=require('node:url'),path=require('node:path');
(async()=>{
 // Isolated file contexts cannot resolve each other's mDNS aliases. Only this offline test uses numeric host candidates.
 const b=await chromium.launch({channel:'chrome',headless:true,args:['--disable-features=WebRtcHideLocalIpsWithMdns']});
 const errors=[];
 try{
  const [a,g]=await Promise.all([1280,1024].map(async width=>{
   const p=await b.newPage({viewport:{width,height:760}});
   p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(6500);
   await p.goto(url.pathToFileURL(path.resolve(__dirname,'Compare.html')).href+'#spotify');
   await p.getByRole('button',{name:'Jam',exact:true}).click();
   return p
  }));

  const epoch=Date.now()-10000;
  for(const p of [a,g])await p.evaluate(start=>{Spicetify.Player.getProgress=()=>Date.now()-start},epoch);
  await a.click('#jInvite');await a.waitForSelector('#jCode');
  await g.click('#jJoin');await g.fill('#jInput','invalid');await g.click('#jPair');
  await g.waitForSelector('#jError:has-text("full")');
  await g.fill('#jInput',await a.inputValue('#jCode'));await g.click('#jPair');
  await g.waitForSelector('#jCode');
  await a.fill('#jInput',await g.inputValue('#jCode'));await a.click('#jPair');
  await a.waitForSelector('#jRoom:has-text("Connected")');
  await g.waitForSelector('#jStatus:has-text("Looks synced")');
  console.log('Paired, matched');
  if(process.env.JAM_PREVIEW)await a.screenshot({path:'rmpc/Jam.png'});
  await g.evaluate(()=>Spicetify.Player.togglePlay());
  await a.waitForSelector('#jStatus:has-text("One paused")');
  await a.evaluate(()=>Spicetify.Player.togglePlay());
  await g.waitForSelector('#jStatus:has-text("Both paused")');
  for(const p of [a,g])await p.evaluate(()=>Spicetify.Player.togglePlay());
  for(const p of [a,g]){
   await p.evaluate(()=>{Spicetify.Player.getProgress=()=>52000});
   await p.waitForSelector('#jRail button:nth-child(11).lit');
  }
  const draw=async p=>{
   const r=await p.locator('#jRail .lit').boundingBox();
   await p.mouse.move(r.x+r.width*.15,r.y+r.height*.7);await p.mouse.down();
   await p.mouse.move(r.x+r.width*.55,r.y+r.height*.7,{steps:15});await p.mouse.up()
  };
  await a.evaluate(()=>{window.seeks=[];Spicetify.Player.seek=n=>window.seeks.push(n)});
  await draw(a);await g.waitForSelector('#jRail polyline',{state:'attached'});
  for(const p of [a,g]){
   assert.equal(await p.locator('#jNote,#jLyrics').count(),0);
   const check=await p.locator('#jRail').evaluate(r=>{
    const line=r.querySelector('.lit').getBoundingClientRect(),stroke=r.querySelector('polyline').getBoundingClientRect();
    return stroke.y>=line.y&&stroke.y<=line.bottom
   });
   assert.ok(check,'Ink should overlap the same lyric on both screens')
  }
  if(process.env.JAM_PREVIEW)await a.screenshot({path:'rmpc/Jam.png'});
  await draw(g);await a.click('#jUndo');await g.click('#jClear');
  for(const p of [a,g])await p.waitForSelector('#jRail polyline',{state:'detached'});
  const box=await a.locator('#jRail .lit').boundingBox();
  await a.mouse.click(box.x+14,box.y+box.height/2);
  assert.deepEqual(await a.evaluate(()=>window.seeks),[]);
  await a.mouse.click(box.x+box.width*.18,box.y+box.height/2);
  assert.deepEqual(await a.evaluate(()=>window.seeks),[50000]);
  await a.locator('#jPaper').hover();await a.mouse.wheel(0,170);
  await a.waitForSelector('#jPaper.reading');
  await a.waitForSelector('#jPaper.reading',{state:'detached'});
  await g.evaluate(()=>{Spicetify.Player.getProgress=()=>96000});
  await a.waitForSelector('#jStatus:has-text("Out of sync")');
  await g.evaluate(()=>Spicetify.Player.next());
  await a.waitForSelector('#jStatus:has-text("Different tracks")');
  await g.waitForSelector('#jRail button',{state:'detached'});
  await g.locator('#jPaper').click();
  await g.waitForSelector('#jRail polyline',{state:'attached'});
  await g.getByRole('button',{name:'Queue',exact:true}).click();
  await a.waitForSelector('#jStatus:has-text("Friend away")');
  await a.click('#jLeave');await g.getByRole('button',{name:'Jam',exact:true}).click();
  await g.waitForSelector('#jInvite');
  await g.setViewportSize({width:480,height:760});
  assert.equal(await g.locator('#jam').evaluate(e=>e.scrollWidth<=e.clientWidth),true);
  await g.evaluate(()=>{window.RTCPeerConnection=undefined});
  await g.click('#jInvite');
  await g.waitForSelector('#jError:has-text("unavailable")');
  assert.deepEqual(errors,[]);
  console.log('Drawing, undo, lyric scrolling, drift, track change, away and disconnect passed')
 }catch(e){console.error(errors);throw e}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
