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
   window.commands=[];window.playing=false;
   window.rows=[{name:"Speakers (Realtek Audio)",id:"s",selected:true,level:26},
    {name:"Headphones (AirPods Pro)",id:"p",level:55}];
   window.WebSocket=class{
    constructor(){setTimeout(()=>this.onopen?.(),10)}
    send(cmd){
     commands.push(cmd);
     if(window.offline)return this.onclose();
     if(cmd.startsWith('use:'))rows.forEach(r=>r.selected=cmd==='use:'+r.id);
     this.onmessage({data:JSON.stringify({rows})})
    }
    close(){}
   };
   window.Spicetify={Player:{getProgress:()=>0,getDuration:()=>0,getVolume:()=>.45,isPlaying:()=>playing,addEventListener(){}},
    Platform:{History:{push(path){window.pushed=path},location:{pathname:'/'}}}}
  });
  await page.addScriptTag({path:'rmpc-desktop.js'});
  const click=s=>page.locator(s).click();
  const wait=t=>page.locator('#signalTitle').filter({hasText:t}).waitFor();
  const reload=async fn=>{await page.evaluate(fn);await click('#audioRefresh')};
  await page.locator('nav button').getByText('More',{exact:true}).click();
  await page.locator('#more button').getByText('Audio',{exact:true}).click();
  await wait('AirPods available');
  await click('#devices button');
  await page.locator('.defaultOutput').filter({hasText:'AirPods'}).waitFor();
  await reload(()=>{playing=true;rows[0].active=true;rows[0].peak=42});
  await wait('another output');
  await reload(()=>{rows[0].active=false;rows[1].active=true;rows[1].peak=36});
  await wait('Signal reaching AirPods');
  for(const width of [1440,970,700,500]){
   await page.setViewportSize({width,height:710});
   assert.ok(await page.locator('#audioPage').evaluate(n=>[n,...n.children].every(c=>c.scrollWidth<=c.clientWidth+1)));
   if(width===1440&&process.env.PREVIEW)await page.screenshot({path:process.env.PREVIEW})
  }
  await reload(()=>rows[1].blocked=true);await wait('Spotify is muted');
  await reload(()=>rows[1].muted=true);await wait('Windows output is muted');
  await reload(()=>rows.pop());await wait('No local');
  await page.locator('#devices button').first().click();await page.waitForFunction(()=>commands.includes('bluetooth'));
  await reload(()=>window.offline=true);await wait('No live readings');
  await page.locator('#audioActions button').last().click();
  assert.equal(await page.evaluate(()=>pushed),'/connect-device-picker');
  assert.deepEqual(errors,[]);
  console.log('Output selection, routing mismatch, signal, mute, disconnection, helper offline, Connect and sizing passed.')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
