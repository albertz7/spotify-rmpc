const fs=require('fs'),path=require('path');
process.chdir(__dirname);
const read=f=>fs.readFileSync(f,'utf8');
const font=fs.readFileSync('../Shortlist references/JetBrainsMono-Regular.woff2').toString('base64');
const css=read('player.css').replace('FONT_BINARY',font)+'\n'+read('discovery.css')+'\n'+read('listening.css')+'\n'+read('audio.css')+'\n'+read('jam.css');
const queue=read('palette.js')+'\n'+read('queue.js').replace('/*PALETTE*/null',()=>read('original-palette.json').trim());
// Load the installed client's query IDs for routes that have not been visited yet.
const queries={};
for(const file of ['xpui-modules.js','xpui-routes-search.js']){
 const src=path.join(process.env.APPDATA||'', 'Spotify/Apps/xpui',file);
 if(!fs.existsSync(src))continue;
 for(const [,name,hash] of fs.readFileSync(src,'utf8').matchAll(/Definitions\["(searchDesktop|searchSuggestions|getAlbum|getTrack|queryArtistOverview)"\]=new [^(]+\("[^"]+","query","([a-f0-9]{64})"/g))queries[name]=hash;
}
const js=read('player.js').replace('/*HOME*/',()=>read('home.js')).replace('/*PLAYLIST*/',()=>['playlist.js','editor.js','discovery.js','listening.js','audio.js','jam-link.js','jam-board.js','jam.js'].map(read).join('\n')).replace('/*COLLECTIONS*/',()=>read('collections.js')).replace('/*QUEUE*/',()=>queue).replace('/*LYRIC_ENGINE*/',()=>read('lyric-scroll.js')).replace('/*QUERIES*/{}',()=>JSON.stringify(queries)).replace('/*STYLE*/""',()=>JSON.stringify(css));
const credits=['Visual port of mierak/rmpc with independent Spotify integration.',read('LICENSE-rmpc.txt'),'Adapted lyric scrolling from SplashFix / spicetify-lyrics-plus v5.',read('LICENSE-SplashFix.txt'),read('../Shortlist references/OFL.txt')].join('\n');
fs.writeFileSync('rmpc-desktop.js','/*\n'+credits+'\n*/\n'+js);
