// Network first (always the newest version of the game when online); saved copies are used only when offline.
// Game files are requested as name.js?v=<content hash> (written by tools/build.js). A saved copy is used only for exactly the
// same version: a file that fails to download is never replaced by an older one (index.html then reloads / asks to reload).
const C='iv48-v2';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(K=>Promise.all(K.filter(k=>/^iv48-/.test(k)&&k!=C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
const save=(r,res,nav)=>caches.open(C).then(async c=>{if(nav||!await c.match(r))await c.delete(r,{ignoreSearch:true});await c.put(r,res)}).catch(()=>{});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET'||u.origin!=location.origin||u.pathname.startsWith('/api/'))return;const nav=r.mode=='navigate',ver=u.searchParams.has('v');
 const get=()=>fetch(r).then(res=>{if(res&&res.ok)e.waitUntil(save(r,res.clone(),nav));return res});
 e.respondWith(get().catch(()=>caches.match(r,{ignoreSearch:!ver}).then(m=>m||(ver?get():Response.error())))
 .catch(()=>Response.error()))});
