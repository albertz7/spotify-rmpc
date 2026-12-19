const {chromium}=require('playwright'),assert=require('node:assert/strict'),url=require('node:url'),path=require('node:path');
(async()=>{
 process.chdir(__dirname);
 const b=await chromium.launch({channel:'chrome',headless:true});
 try{
 const p=await b.newPage({viewport:{width:1444,height:807}});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(2500);
 await p.goto(url.pathToFileURL(path.resolve('Compare.html')).href);
 const get=s=>p.locator(s),click=s=>get(s).click(),tab=s=>p.getByRole('button',{name:s,exact:true}).click();
 await p.evaluate(()=>document.fonts.ready);await click('#port');
 await p.mouse.move(100,100);
 await p.waitForTimeout(300);
 await p.screenshot({path:'Port.png'});
 console.log('source tabs',await get('nav').innerText());
 await p.keyboard.press('3');
 const color=()=>get('#shell').evaluate(n=>getComputedStyle(n).getPropertyValue('--accent'));
 const accents=[];
 for(let i=0;i<3;i++){
  await p.waitForTimeout(390);
  accents.push(await color());
  if(i===0)await p.screenshot({path:'Queue.png'});
  await click('#next')
 }
 // Return to original track and time for the seek tests.
 await p.evaluate(()=>Spicetify.Player.seek(117000));
 console.log('Sample accents',accents);assert.equal(new Set(accents).size,3);
 await tab('Home');
 await p.waitForTimeout(350);assert.equal(await color(),accents[0]);
 await click('#play');await p.waitForTimeout(340);assert.equal(await color(),'#7aa2f7');
 await click('#play');await p.waitForTimeout(340);assert.equal(await color(),accents[0]);
 assert.equal(await get('#list').evaluate(n=>getComputedStyle(n).scrollbarWidth),'none');
 assert.ok(await get('.recentItems').first().evaluate(n=>{
  const more=Array.from({length:64},()=>n.firstElementChild.cloneNode(true));n.append(...more);
  n.scrollTop=80;const offset=n.scrollTop;more.forEach(el=>el.remove());return offset>0
 }));
 assert.equal(await get('.item').count(),3);await tab('Albums');assert.equal(await get('.item').count(),0);await tab('Edit');await get('#filter').fill('fall');assert.equal(await get('.item').count(),1);
 await click('.item');await tab('Done');await tab('Artists');await tab('Albums');assert.equal(await get('.item').count(),1);
 await tab('Queue');await tab('More');await tab('Hide spectrum');assert.equal(await get('#meter').isVisible(),false);
 await tab('More');await tab('Show spectrum');assert.equal(await get('#meter').isVisible(),true);
 await tab('Queue');await tab('Vinyl');await click('#play');await p.waitForTimeout(400);
 const getTime=()=>p.evaluate(()=>window.Spicetify.Player.getProgress());
 async function turn(direction,interrupt,start=0){
 const r=await get('#disc').boundingBox(),x=r.x+r.width/2,y=r.y+r.height/2,a=r.width*.39;
 const t=await getTime();await p.mouse.move(x+a*Math.cos(start),y+a*Math.sin(start));await p.mouse.down();
 for(let i=1;i<=24;i++)await p.mouse.move(x+a*Math.cos(start+direction*i*Math.PI/12),y+a*Math.sin(start+direction*i*Math.PI/12));
 if(interrupt)await p.evaluate(()=>window.Spicetify.Player.next());
 await p.mouse.up();const after=await getTime();
 if(interrupt)assert.equal(after,0);else assert.ok(Math.abs(after-t-direction*30000)<75,JSON.stringify([t,after]));
 }
 const layout=async name=>get('#vinyl[data-layout="'+name+'"]').waitFor();
 const slide=async dir=>{
  const r=await get('#disc').boundingBox(), x=r.x+r.width*.76,y=r.y+r.height*.5;
  const stamp=await getTime();
  await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x+dir*r.width*.22,y+4,{steps:8});await p.mouse.up();
  assert.equal(await getTime(),stamp)
 };
 assert.equal(await get('#showWords,#tip').count(),0);
 const checkClick=async()=>{
  const r=await get('#disc').boundingBox(),x=r.x+r.width*.76,y=r.y+r.height*.5;
  const playing=()=>p.evaluate(()=>Spicetify.Player.isPlaying());
  assert.equal(await playing(),false);
  await p.mouse.click(x,y);assert.equal(await playing(),true);
  await p.mouse.click(x,y);assert.equal(await playing(),false);
  await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x+6,y);await p.mouse.move(x,y);await p.mouse.up();
  assert.equal(await playing(),false)
 };
 await layout('sleeved');await checkClick();await slide(1);await layout('lyrics');
 await p.waitForTimeout(720);
 await checkClick();
 await turn(1);await turn(-1);
 await turn(1,false,-Math.PI/2);await turn(-1,false,Math.PI/2);
 const active=await get('#lines .lit').elementHandle();
 await p.evaluate(()=>window.Spicetify.Player.seek(132000));
 await p.waitForTimeout(500);
 assert.ok(await active.evaluate(n=>n.isConnected&&!n.classList.contains('lit')));
 await p.mouse.move(10,10);await p.screenshot({path:'Vinyl.png'});
 await turn(-1,true);await layout('centered');await p.waitForTimeout(710);
 const bounds=await get('#disc').boundingBox();assert.ok(Math.abs(bounds.x+bounds.width/2-722)<2);
 assert.equal(await get('#sleeve').evaluate(n=>getComputedStyle(n).opacity),'0');
 await checkClick();await slide(-1);await layout('sleeved');await p.waitForTimeout(700);
 await slide(1);await layout('centered');await click('#next');await layout('lyrics');
 await p.waitForTimeout(700);await slide(-1);await layout('sleeved');await click('#next');await layout('sleeved');
 await get('#disc').focus();await p.keyboard.press('Enter');await layout('lyrics');
 const vol=get('#volume');
 const vv=await vol.boundingBox();
 await p.mouse.move(vv.x+10,vv.y+vv.height/2);await p.mouse.down();
 await p.mouse.move(vv.x+vv.width*.73,vv.y+vv.height/2,{steps:6});
 assert.ok(Math.abs(parseFloat(await get('#percent').textContent())-73)<3);
 await p.mouse.up();
 assert.ok(Math.abs(await p.evaluate(()=>window.Spicetify.Player.getVolume())-.73)<.03);
 // Simulate a delayed Spotify device and a command which is never acknowledged.
 await p.evaluate(()=>{
  const P=window.Spicetify.Player;
  const old=P.togglePlay;P.togglePlay=()=>setTimeout(old,550);
  P.toggleShuffle=()=>{};
 });
 await click('#play');assert.equal(await get('#play').textContent(),'Ⅱ');
 await click('#shuffle');assert.equal(await get('#shuffle').getAttribute('aria-pressed'),'true');
 await click('#repeat');assert.equal(await get('#repeat').getAttribute('aria-pressed'),'true');
 await p.waitForTimeout(370);
 assert.equal(await get('#play').textContent(),'Ⅱ');
 await p.waitForTimeout(1550);assert.equal(await get('#shuffle').getAttribute('aria-pressed'),'false');
 console.log('Gestures, stable lyric nodes, missing lyrics, volume and delayed feedback passed');
 await tab('More');await tab('Marketplace');await get('dialog').waitFor();await tab('Close');
 await tab('Queue');
 await get('#tracks').evaluate(list=>{
  for(let i=0;i<40;i++)list.append(list.firstElementChild.cloneNode(true));
  list.lastElementChild.lastElementChild.textContent='1234:56'
 });
 for(const [width,height] of [[1920,1080],[1280,720],[1024,640],[901,640],[800,600],[480,700]]){
 await p.setViewportSize({width,height});
 assert.ok(await get('#right').evaluate(right=>{
  const list=right.querySelector('#tracks'),label=right.querySelector('#lengthLabel');
  const headers=[...right.querySelectorAll('.labels span')].map(h=>h.getBoundingClientRect());
  for(const row of list.querySelectorAll('.row')){
   for(const [i,cell] of [...row.children].entries()){
    const rect=cell.getBoundingClientRect();
    if(Math.abs(rect.left-headers[i].left)>.5||Math.abs(rect.right-headers[i].right)>.5)return false
   }
  }
  list.scrollTop=100;
  return list.scrollTop>0&&getComputedStyle(list).scrollbarWidth==='none'&&label.textContent==='Length'&&
   [...right.querySelectorAll('.row span:last-child')].every(cell=>cell.scrollWidth<=cell.clientWidth&&
    Math.abs(cell.getBoundingClientRect().right-label.getBoundingClientRect().right)<1)
 }), 'Queue fit at '+width);
 console.log(width,await get('nav').evaluate(n=>[n.scrollWidth,n.clientWidth]));
 assert.equal(await get('#seek').isVisible(),true)
 }
 await p.setViewportSize({width:1280,height:720});
 await tab('Artists');await tab('Edit');
 const cards=get('#list .item'),uris=()=>cards.evaluateAll(nodes=>nodes.map(n=>n.dataset.uri));
 const all=await uris();
 await cards.nth(0).click();await cards.nth(1).click();
 await cards.nth(1).dragTo(cards.nth(0));await tab('Done');
 assert.deepEqual(await uris(),[all[1],all[0]]);
 await tab('Playlists');assert.equal(await cards.count(),0);
 await tab('Edit');await cards.first().click();await tab('Done');
 await tab('More');await tab('Hide spectrum');
 await p.reload();await p.keyboard.press('3');
 assert.ok(await get('#meter').isHidden());
 await tab('Artists');assert.deepEqual(await uris(),[all[1],all[0]]);
 await tab('Edit');await cards.first().click();await tab('Done');
 assert.deepEqual(await uris(),[all[0]]);
 await tab('Playlists');assert.equal(await cards.count(),1);
 await p.waitForTimeout(400);const beforeTrack=await color();await click('#next');
 await p.waitForTimeout(120);const mid=await color();await p.waitForTimeout(390);
 assert.notEqual(await color(),beforeTrack);assert.notEqual(mid,beforeTrack);assert.notEqual(mid,await color());
 await tab('More');await tab('Show spectrum');await cards.first().click();
 await get('#songRows .songRow').first().waitFor({timeout:2500});
 await p.screenshot({path:__dirname+'/Playlist-view.png'});
 await click('#backList');
 console.log('Curation, drag, reload, hidden spectrum and color blending passed');
 assert.deepEqual(errors,[]);console.log('Passed');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
