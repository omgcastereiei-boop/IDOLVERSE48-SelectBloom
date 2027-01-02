// Builds dist/IDOLVERSE48_Select_Bloom.html — the whole game inlined into ONE file
// (same as the original distribution format). Usage: node tools/build.js
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
const idx=path.join(root,'index.html'),src=fs.readFileSync(idx,'utf8');
// every game file gets ?v=<content hash>, so a browser can never mix files of two versions
const ver=f=>f+'?v='+require('crypto').createHash('sha1').update(fs.readFileSync(path.join(root,f))).digest('hex').slice(0,8);
let html=src.replace(/(<link rel="stylesheet" href="|<script src="|<script data-later="|<script data-o48="|<link data-o48 href=")((?:css|js)\/[^"?]+)(?:\?v=\w*)?"/g,(_,a,f)=>`${a}${ver(f)}"`);
// art version: pictures of members kept on the players' devices stay valid until a file that draws characters changes
const artF=fs.readdirSync(path.join(root,'js/art')).filter(f=>!/^(doc-bg|gm-art|sa-art|cover-|mv-|bg-|xe-)/.test(f)).map(f=>'js/art/'+f).concat(['appearance-ui','costume-designer2','cz-acc','cz-layers','cz-studio3','grad2','naevis','song-hair'].map(f=>`js/ui/${f}.js`)).sort();
const artV=require('crypto').createHash('sha1').update(artF.map(f=>fs.readFileSync(path.join(root,f))).join('\n')).digest('hex').slice(0,10);
html=html.replace(/<meta name="art-v" content="\w*">/,`<meta name="art-v" content="${artV}">`);
if(html!=src)fs.writeFileSync(idx,html);
html=html.replace(/<link (?:rel="stylesheet"|data-o48) href="([^"?]+)(?:\?v=\w+)?">/g,(_,f)=>`<style>\n${fs.readFileSync(path.join(root,f),'utf8')}\n</style>`);
// pictures used by scripts go into the single file as data
const pics=s=>s.replace(/img\/upd\/[\w-]+\.jpg/g,f=>'data:image/jpeg;base64,'+fs.readFileSync(path.join(root,f)).toString('base64'));
html=html.replace(/<script (?:src|data-later|data-o48)="([^"?]+)(?:\?v=\w+)?"><\/script>/g,(_,f)=>`<script>\n${pics(fs.readFileSync(path.join(root,f),'utf8')).replace(/<\/script/gi,'<\\/script')}\n</script>`);
fs.mkdirSync(path.join(root,'dist'),{recursive:true});
const out=path.join(root,'dist','IDOLVERSE48_Select_Bloom.html');fs.writeFileSync(out,html);
console.log('Built',path.relative(root,out),(html.length/1024).toFixed(0)+' KB');
