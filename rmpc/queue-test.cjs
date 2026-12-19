const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
process.chdir(__dirname);
const palette=vm.runInNewContext(fs.readFileSync('palette.js','utf8')+'\ncoverPalette');
const original=require('./original-palette.json');
const lum=color=>color.slice(1).match(/../g).map(x=>parseInt(x,16)/255)
 .map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4)
 .reduce((v,x,i)=>v+x*[.2126,.7152,.0722][i],0);
const contrast=(light,dark)=>(lum(light)+.05)/(lum(dark)+.05);
assert.equal(palette([150,150,150,255],original),original);
assert.equal(palette([],original),original);
let n=0;
for(let r=0;r<=255;r+=17)for(let g=0;g<=255;g+=17)for(let b=0;b<=255;b+=17){
 const p=palette([r,g,b,255],original);if(p===original)continue;
 assert.ok(lum(p.bg)<.018);
 assert.ok(contrast(p.fg,p.bg)>10);
 assert.ok(contrast(p.gold,p.bg)>6);
 assert.ok(contrast(p.accent,p.select)>4.5);
 assert.ok(contrast(p.accent,p.bg)>6);
 assert.equal(p.meter.length,14);
 n++;
}
console.log(n,'dynamic palettes passed contrast checks');
const {chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
  const page=await browser.newPage();
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.route('https://fixture.test/',r=>r.fulfill({contentType:'text/html',body:'<body></body>'}));
  await page.goto('https://fixture.test/');
  await page.evaluate(()=>{
   window.connections=[];
   window.WebSocket=class{
    constructor(url){this.url=url;connections.push(this)}
    close(){this.closed=true}
    deliver(n){this.onmessage({data:new Uint8Array(23).fill(n).buffer})}
   };
   window.isPlaying=true;
   window.Spicetify={
    Player:{data:{item:{uri:'spotify:track:abc',metadata:{title:'Test',image_url:'spotify:image:123456'}}},
     isPlaying:()=>window.isPlaying,getProgress:()=>0,getDuration:()=>90000,getVolume:()=>.5},
    Platform:{History:{push(){},location:{pathname:'/'}}}
   }
  });
  await page.route('https://i.scdn.co/**',route=>route.fulfill({
   contentType:'image/svg+xml',headers:{'access-control-allow-origin':'*'},
   body:'<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"><rect width="32" height="32" fill="#cb332a"/></svg>'
  }));
  await page.addScriptTag({path:'rmpc-desktop.js'});
  await page.waitForFunction(()=>connections.length===1);
  await page.evaluate(()=>connections[0].deliver(10));
  const meter=page.locator('#meter');
  assert.equal(await meter.locator('i').count(),23);
  assert.ok(await meter.isVisible());
  const height=()=>meter.locator('i').first().evaluate(n=>parseFloat(n.style.getPropertyValue('--cut')));
  assert.ok(await height()<30);
  await page.evaluate(()=>connections[0].deliver(2));
  assert.ok(await height()>80);
  await page.waitForFunction(()=>document.querySelector('#rmpc-desktop').shadowRoot.getElementById('shell').style.getPropertyValue('--accent')!=='#7aa2f7',null,{timeout:3000});
  await page.getByRole('button',{name:'More',exact:true}).click();
  await page.getByRole('button',{name:'Hide spectrum',exact:true}).click();
  assert.ok(await page.evaluate(()=>connections[0].closed));
  assert.ok(await meter.isHidden());
  await page.getByRole('button',{name:'More',exact:true}).click();
  await page.getByRole('button',{name:'Show spectrum',exact:true}).click();
  await page.waitForFunction(()=>connections.length===2);
  await page.evaluate(()=>window.isPlaying=false);
  await page.waitForFunction(()=>connections[1].closed);
  await page.evaluate(()=>window.isPlaying=true);
  await page.waitForFunction(()=>connections.length===3);
  await page.getByRole('button',{name:'Vinyl',exact:true}).click();
  assert.ok(await page.evaluate(()=>connections[2].closed));
  await page.evaluate(()=>{
   const S=Spicetify;
   S.Player.data=null;
   S.Player.getDuration=S.Player.getProgress=S.Player.isPlaying=()=>{throw Error('Wrapper still loading')};
   S.Platform.PlayerAPI={_state:{item:{uri:'spotify:track:xyz',metadata:{title:'Recovered'}},duration:123000,positionAsOfTimestamp:20000,isPaused:true},
    resume(){this._state.isPaused=false},pause(){this._state.isPaused=true}};
  });
  await page.getByRole('button',{name:'Queue',exact:true}).click();
  await page.waitForFunction(()=>document.querySelector('#rmpc-desktop').shadowRoot.getElementById('song').textContent==='Recovered',null,{timeout:2500});
  await page.locator('#play').click();
  assert.equal(await page.evaluate(()=>Spicetify.Platform.PlayerAPI._state.isPaused),false);
  await page.locator('#play').click();
  assert.equal(await page.evaluate(()=>Spicetify.Platform.PlayerAPI._state.isPaused),true);
  const tab=name=>page.getByRole('button',{name,exact:true}).click();
  await page.evaluate(()=>{
   window.called=[];
   Spicetify.Platform.PlayerAPI.play=({uri},log,options)=>{called.push(uri);window.skip=options.skipTo};
   Spicetify.Platform.PlayHistoryAPI={getContents:async()=>({items:[{track:{name:'Gorgon',uri:'spotify:track:real',artists:[{name:'Miku'}]}}]})};
   Spicetify.Platform.LibraryAPI={getContents:async()=>({items:[{name:'Artist',type:'artist',uri:'spotify:artist:test'}]})}
  });
  await tab('Home');await page.locator('#filter').fill('miku');
  await page.locator('.item').click();
  assert.equal(await page.locator('#filter').inputValue(),'miku');
  assert.equal(await page.locator('#filter').getAttribute('autocomplete'),'off');
  assert.equal(await page.locator('#links').count(),0);
  await tab('Saved');await page.locator('.item').click();
  assert.deepEqual(await page.evaluate(()=>called),['spotify:track:real']);
  assert.ok(await page.locator('#profile').isVisible());
  await page.evaluate(()=>{
   const artist={uri:'spotify:artist:1234567890123456789012',profile:{name:'Outside library'}};
   Spicetify.GraphQL={Definitions:{searchArtists:'search',queryArtistOverview:'artist'},Request:async(def,v)=>
    def==='artist'?{data:{artistUnion:v.uri===artist.uri?artist:null}}:{data:{searchV2:{artists:{items:[{data:artist}]}}}}};
  });
  await page.evaluate(()=>{Spicetify.Platform.LibraryAPI.getContents=async()=>({items:[]})});
  await tab('Artists');assert.equal(await page.getByText('+ Add',{exact:true}).count(),1);assert.ok(await page.locator('#findCollection').isHidden());await tab('Edit');assert.ok(await page.locator('#findCollection').isVisible());
  await page.locator('#filter').fill('Outside');await page.locator('#filter').press('Enter');
  await page.getByText('Outside library',{exact:true}).click();await tab('Done');
  assert.equal(await page.locator('.item').count(),1);
  await tab('Queue');await tab('Artists');
  await page.getByText('Outside library',{exact:true}).waitFor({timeout:2000});
  await tab('Edit');await page.locator('#filter').fill('https://open.spotify.com/artist/1234567890123456789012?si=abc');
  await tab('+ Add');await page.getByText('Outside library',{exact:true}).click();await tab('Done');
  assert.equal(await page.locator('.item').count(),0);
  await page.evaluate(()=>{
   Spicetify.GraphQL={Definitions:{searchSuggestions:'suggest'},Request:async(def,v)=>({data:{searchV2:{topResultsV2:{itemsV2:[
    {item:{data:{uri:'spotify:artist:1234567890123456789012',profile:{name:v.query}}}}
   ]}}}})};
  });
  await tab('Edit');await page.locator('#filter').fill('Fallback Artist');await tab('+ Add');
  await page.getByText('Fallback Artist',{exact:true}).waitFor({timeout:2000});
  await page.evaluate(()=>{
   const S=Spicetify;
   S.Platform.RootlistAPI={getContents:async()=>({items:[]})};
   S.Platform.PlaylistAPI={getContents:async(uri,{offset,limit})=>({totalLength:132,items:Array.from({length:Math.min(limit,132-offset)},(_,i)=>({uri:"spotify:track:duplicate",uid:"u"+(offset+i),name:"Track "+(offset+i),artists:[{name:"Artist"}],duration:{milliseconds:180000}}))}),getMetadata:async uri=>({uri,name:'Linked playlist',owner:{name:'DJ'}})};
   S.GraphQL={Definitions:{searchAlbums:'album',searchPlaylists:'playlist',getAlbum:'link'},Request:async(def,v)=>{
    if(v.query==='Slow')return new Promise(resolve=>window.release=()=>resolve({data:{searchV2:{albumsV2:{items:[{data:{name:'Late',uri:'spotify:album:1234567890123456789012'}}]}}}}));
    if(def==='link')return {data:{albumUnion:{uri:v.uri,name:'Linked album',artists:{items:[{profile:{name:'Artist B'}}]}}}};
    const a={uri:'spotify:'+def+':1234567890123456789012',name:'Found '+def};
    if(def==='album')a.artists={items:[{profile:{name:'Artist A'}}]};
    else a.ownerV2={data:{name:'Owner A'}};
    return {data:{searchV2:{[def==='album'?'albumsV2':'playlists']:{items:[{data:a},{data:a},null]}}}}
   }};
  });
  for(const type of ['album','playlist']){
   const name=type==='album'?'Albums':'Playlists';
   await tab(name);assert.ok(await page.locator('#findCollection').isHidden());await tab('Edit');
   const input=page.locator('#filter');
   await input.fill('Found');await input.press('Enter');
   const item=page.locator('.item');
   await item.first().waitFor({timeout:2000});
   assert.equal(await item.count(),1);
   assert.ok((await item.innerText()).includes(type==='album'?'Artist A':'Owner A'));
   await item.click();
   await input.fill('https://open.spotify.com/'+type+'/abcdefghij123456789012?si=test');await tab(type==='playlist'?'Find':'+ Add');
   await page.getByText('Linked '+type,{exact:true}).click({timeout:2500});await tab('Done');assert.ok(await page.locator('#findCollection').isHidden());
   assert.equal(await item.count(),2);
   await tab('Home');await tab(name);await item.first().waitFor({timeout:2000});
   assert.equal(await item.count(),2);
   await tab('Edit');assert.equal(await page.locator('.playCover').count(),0);await item.first().click();await tab('Done');
   assert.equal(await item.count(),1);assert.ok((await item.innerText()).includes('Linked '+type));
   if(type==='playlist'||type==='album'){
    await item.hover();
    await page.locator('.playCover').click();
    assert.equal(await page.evaluate(()=>called.at(-1)),'spotify:'+type+':abcdefghij123456789012');
    assert.ok(await item.isVisible())
   }
   await item.click();
   if(type==='album'){
    const before=await page.evaluate(()=>called.length);
    await page.getByRole('button',{name:'Play album',exact:true}).click();
    assert.equal(await page.evaluate(()=>called.length),before+1);
    assert.equal(await page.evaluate(()=>called.at(-1)),'spotify:album:abcdefghij123456789012');
    assert.ok(await page.locator('#playlist').isVisible());
    assert.equal(await page.locator('#playlistName').innerText(),'Linked album');
    await page.keyboard.press('Escape');continue
   }
   if(type==='playlist'){
    const rows=page.locator('#songRows .songRow');
    await rows.nth(131).waitFor({timeout:2500});
    const count=await page.evaluate(()=>called.length);
    await page.locator('#playPlaylist').click();
    assert.equal(await page.evaluate(()=>called.length),count+1);
    assert.equal(await page.evaluate(()=>called.at(-1)),'spotify:playlist:abcdefghij123456789012');
    assert.ok(await page.locator('#playlist').isVisible());
    await page.locator('#songFilter').fill('Track 121');
    assert.equal(await rows.count(),1);
    const before=await page.evaluate(()=>called.length);
    await rows.first().click();
    assert.equal(await page.evaluate(()=>called.length),before);
    assert.ok(await page.locator('#quickQueue').isVisible());
    await rows.first().dblclick();
    assert.deepEqual(await page.evaluate(()=>window.skip),{uri:'spotify:track:duplicate',uid:'u121'});
    await tab('Queue');await tab('Playlists');
    assert.equal(await rows.count(),1);
    await page.keyboard.press('Escape');
    await item.first().waitFor({timeout:2000})
   }
   assert.equal(await page.evaluate(()=>called.at(-1)),'spotify:'+type+':abcdefghij123456789012');
  }
  await tab('Albums');await tab('Edit');await page.locator('#filter').fill('Slow');await tab('+ Add');
  await tab('Playlists');await page.evaluate(()=>window.release());
  assert.ok((await page.locator('#list').innerText()).includes('Linked playlist'));
  console.log('Album and playlist name, link, duplicate, storage, removal, playback and late result checks passed');
  assert.equal(await page.locator('#modes svg').count(),4);
  for(const width of [800,1024,1181,1280,1444,1920]){
   await page.setViewportSize({width,height:800});
   assert.ok(await page.locator('header>div:last-child').evaluate(n=>n.scrollWidth<=n.clientWidth+1),String(width))
  }
  console.log('Artist lookup, link, removal, saved cards and header widths passed');
  await tab('Spotify');
  assert.ok(await page.locator('#shell').isHidden());
  assert.ok(await page.evaluate(()=>!document.body.classList.contains('rmpc-rail')));
  await page.keyboard.press('Alt+Shift+r');
  assert.ok(await page.locator('#shell').isVisible());
  await tab('Search');
  assert.ok(await page.locator('#query').isVisible());
  assert.deepEqual(errors,[]);console.log('Live-mode cover sampling, bar updates, pause, resume and tab exit passed');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
