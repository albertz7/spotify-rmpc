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
  const stats=async()=>{
   await page.locator('nav button').getByText('More',{exact:true}).click();
   await page.locator('#more button').getByText('Listening stats',{exact:true}).click();
   await page.locator('.statsSummary small').filter({hasText:'Since'}).waitFor()
  };
  async function init(user){
   await page.evaluate(user=>{
    window.WebSocket=class{close(){}};
    const events={};
    let clock=0,playing=false,pos=0,length=60000;
    Object.defineProperty(performance,'now',{value:()=>clock});
    const data={};
    window.step=(elapsed,progress,active=true,name,duration=60000)=>{
     clock+=elapsed;pos=progress;playing=active;
     if(name){
      length=duration;
      data.item={uri:'spotify:track:'+name,metadata:{title:name,artist_name:'Artist A',artist_uri:'spotify:artist:a',album_title:'Album A',album_uri:'spotify:album:a','artist_name:1':'Artist B','artist_uri:1':'spotify:artist:b'}}
     }
     for(const fn of events[name?'songchange':'onplaypause']||[])fn()
    };
    window.Spicetify={Player:{data,isPlaying:()=>playing,getProgress:()=>pos,getDuration:()=>length,getVolume:()=>.5,addEventListener:(key,fn)=>(events[key]??=[]).push(fn)},
     Platform:{History:{push(){},location:{pathname:'/'}},UserAPI:{_user:{username:user}}}}
   },user);
   await page.addScriptTag({path:'rmpc-desktop.js'});
   await stats()
  }
  const values=()=>page.locator('.statValue b').allTextContents();
  await init('first');
  assert.deepEqual(await values(),['0s','0','0']);
  await page.locator('nav button').getByText('Spotify',{exact:true}).click();
  await page.evaluate(()=>{
   step(0,0,true,'Skipped');
   step(5000,5000);
   step(1,45000);
   step(0,0,true,'Favorite');
   step(16000,16000,false);
   step(50000,16000);
   step(14000,30000);
   step(29000,59000);
   step(1000,0);
   step(30000,30000,false);
  });
  await page.keyboard.press('Alt+Shift+r');
  assert.deepEqual(await values(),['1m 35s','2','1']);
  await page.evaluate(()=>{
   step(0,0,true,'Short',10000);
   step(8900,8900);
  });
  assert.equal((await values())[1],'2');
  await page.evaluate(()=>step(100,9000,false));
  assert.deepEqual(await values(),['1m 44s','3','2']);
  assert.deepEqual(await page.locator('#statsRows .statCount').allTextContents(),['2','1']);
  await page.locator('.statHeader button').last().click();
  assert.equal(await page.locator('#statsRows .statLine').count(),3);
  await page.locator('.statsTabs button').last().click();
  assert.deepEqual(await page.locator('#statsRows .statCount').allTextContents(),['3']);
  await page.locator('.statsTabs button').nth(1).click();
  assert.deepEqual(await page.locator('#statsRows .statCount').allTextContents(),['3','3']);
  for(const width of [620,860,1366,1920]){
   await page.setViewportSize({width,height:720});
   assert.ok(await page.locator('#listening').evaluate(x=>x.scrollWidth<=x.clientWidth&&x.scrollHeight<=x.clientHeight&&x.querySelector('#statsRows').scrollWidth<=x.querySelector('#statsRows').clientWidth))
  }
  await page.locator('#statsRows button').first().click();
  await page.locator('.historyNote').filter({hasText:'Tracked plays'}).waitFor();
  assert.deepEqual(await page.locator('.mine .plays').allTextContents(),['2','1']);
  await page.reload();
  await init('first');
  assert.deepEqual(await values(),['1m 44s','3','2']);
  await page.evaluate(()=>{
   step(0,9000,true,'Short',10000);
   step(1,0);
   step(9000,9000,false)
  });
  assert.deepEqual(await values(),['1m 53s','3','2']);
  await page.locator('nav button').getByText('Vinyl',{exact:true}).click();
  await page.locator('#disc').focus();
  await page.evaluate(()=>{
   window.keys=[];
   window.addEventListener('keydown',e=>{if(e.ctrlKey&&e.key.startsWith("Arrow")&&!e.defaultPrevented)keys.push(e.key)})
  });
  await page.keyboard.press('Control+ArrowRight');
  await page.keyboard.press('Control+ArrowLeft');
  assert.deepEqual(await page.evaluate(()=>keys),['ArrowRight','ArrowLeft']);
  await page.reload();
  await init('second');
  assert.deepEqual(await values(),['0s','0','0']);
  await page.evaluate(()=>{
   step(0,0,true,'Background',240000);
   Spicetify.Player.data.item.uid='a';
   step(15000,15000);
   Spicetify.Player.data.item.uid='b';
   step(18000,33000);
   step(120000,153000,false);
  });
  assert.deepEqual(await values(),['2m 33s','1','1']);
  await page.evaluate(()=>{
   step(0,0,true,'Delayed',180000);
   const m=Spicetify.Player.data.item.metadata;
   m.title='';step(10000,10000);
   m.title='Delayed';step(20000,30000);
   step(120000,31000,false)
  });
  assert.deepEqual(await values(),['3m 3s','2','2']);
  assert.deepEqual(errors,[]);
  console.log('Listening stats passed: hidden playback, seek, pause, repeat, short tracks, rankings, artist page, responsive layout, reload and account isolation.');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
