const {chromium}=require('playwright');
const assert=require('node:assert/strict');
process.chdir(__dirname);
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
  const page=await browser.newPage({viewport:{width:1450,height:850}});
  page.setDefaultTimeout(4000);
  const errors=[];
  page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
  await page.route('**/*',r=>r.request().isNavigationRequest()?r.fulfill({contentType:'text/html',body:'<body></body>'}):r.abort());
  await page.goto('https://fixture.test/');

  await page.evaluate(()=>{
   window.WebSocket=class{close(){}};
   const data={},events={};
   window.song=name=>{
    data.item={uri:'spotify:track:'+name,metadata:{title:name,has_lyrics:'false',image_url:'spotify:image:abc'}};
    for(const fn of events.songchange||[])fn()
   };
   song('synced');
   window.lookup=()=>({lyrics:{lines:[{words:'first',startTimeMs:'0'},{words:'second',startTimeMs:'5000'}]}});
   const request={build(){return this},withHost(){return this},withPath(){return this},withQueryParameters(){return this},withEndpointIdentifier(){return this},async send(){return {body:await window.lookup()}}};
   window.Spicetify={Player:{data,getProgress:()=>6000,getDuration:()=>90000,getVolume:()=>.5,isPlaying:()=>false,addEventListener:(k,f)=>(events[k]??=[]).push(f)},
    Platform:{Registry:{resolve:()=>request},History:{push(){},location:{pathname:'/'}}},CosmosAsync:{get:async()=>window.lookup()}}
  });
  await page.addScriptTag({path:'rmpc-desktop.js'});
  await page.locator('nav button').getByText('Vinyl',{exact:true}).click();
  const toggle=()=>page.locator('#disc').press('Enter');
  await toggle();
  const lit=page.locator('#lines .lit');
  await lit.waitFor();assert.equal(await lit.innerText(),'second');
  await page.waitForTimeout(650);
  const words=page.locator('#words');
  const offset=()=>words.evaluate(w=>-new DOMMatrix(getComputedStyle(w.firstElementChild).transform).m42);
  const start=await offset();
  await words.hover();
  await page.mouse.wheel(0,-60);
  await page.waitForTimeout(48);
  const between=await offset();
  assert.ok(between<start&&between>start-60);
  await page.waitForTimeout(450);
  assert.ok(Math.abs(await offset()-start+60)<1);
  await page.waitForTimeout(2300);
  assert.ok(Math.abs(await offset()-start)<1);
  await page.mouse.wheel(0,-60);
  await page.waitForTimeout(110);
  assert.ok(await offset()<start-5);
  await page.locator('#vinyl').click({position:{x:15,y:15}});
  await page.waitForTimeout(410);
  assert.ok(Math.abs(await offset()-start)<1);
  assert.equal(await words.evaluate(w=>w.classList.contains('reading')),false);
  await page.evaluate(()=>{window.lookup=()=>({lyrics:{syncType:'UNSYNCED',lines:Array.from({length:36},()=>({words:'untimed'}))}});song('plain')});
  await page.locator('#words.plainLyrics').waitFor();
  assert.equal(await page.locator('#lines button').count(),0);
  assert.ok(await page.locator('#words').evaluate(w=>{w.scrollTop=100;return w.scrollTop>0}));
  await words.hover();
  await page.mouse.wheel(0,100);await page.mouse.wheel(0,100);
  await page.waitForTimeout(500);
  assert.equal(await words.evaluate(w=>w.scrollTop),300);
  await page.evaluate(()=>{window.lookup=()=>({code:404,error:'missing'});song('missing')});
  await page.locator('#vinyl[data-layout=centered]').waitFor();
  await page.evaluate(()=>{let n=0;window.lookup=()=>++n===1?Promise.reject(Error('timeout')):{lyrics:{lines:[{words:'retry',startTimeMs:1000}]}};song('retry')});
  await lit.waitFor();assert.equal(await lit.innerText(),'retry');
  await page.evaluate(()=>{window.lookup=()=>new Promise(done=>window.finish=done);song('late')});
  await page.evaluate(()=>{window.lookup=()=>({lyrics:{lines:[{words:'latest',startTimeMs:1000}]}});song('new');finish({lyrics:{lines:[{words:'stale',startTimeMs:1000}]}})});
  await lit.waitFor();assert.equal(await lit.innerText(),'latest');
  assert.deepEqual(errors,[]);
  console.log('Synced, untimed, missing, transient failure and late lyrics passed')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
