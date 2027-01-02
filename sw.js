// The page itself: network first (always the newest version of the game when online), the saved copy only when offline.
// Game files with a version: the saved copy first. It is exactly that version, so the phone does not ask the server for
// 500 files every time the game is opened; a new game version has new addresses and is downloaded.
// Game files are requested as name.js?v=<content hash> (written by tools/build.js). A saved copy is used only for exactly the
// same version: a file that fails to download is never replaced by an older one (index.html then reloads / asks to reload).
const C='iv48-v2';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(K=>Promise.all(K.filter(k=>/^iv48-/.test(k)&&k!=C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
// a game file is kept only when its content really is the version that was asked for (?v= = start of its SHA-1)
const good=async(r,res)=>{const v=new URL(r.url).searchParams.get('v');if(!v)return true;const h=new Uint8Array(await crypto.subtle.digest('SHA-1',await res.clone().arrayBuffer()));return[...h].slice(0,4).map(b=>b.toString(16).padStart(2,'0')).join('')==v};
const save=async(r,res,nav)=>{try{if(!await good(r,res))return;const c=await caches.open(C);if(nav||!await c.match(r))await c.delete(r,{ignoreSearch:true});await c.put(r,res)}catch(e){}};
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET'||u.origin!=location.origin||u.pathname.startsWith('/api/'))return;const nav=r.mode=='navigate',ver=u.searchParams.has('v');
 const get=()=>fetch(r).then(res=>{if(res&&res.ok)e.waitUntil(save(r,res.clone(),nav));return res});
 if(ver){e.respondWith(caches.open(C).then(c=>c.match(r)).catch(()=>null).then(m=>m||get().catch(get)).catch(()=>Response.error()));return}
 e.respondWith(get().catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||Response.error()))
 .catch(()=>Response.error()))});
