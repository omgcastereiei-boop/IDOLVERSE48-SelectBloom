// =====================================================================================
//  IDOLVERSE48 accounts + online save (Cloudflare Pages Function, D1 database bound as "DB")
// -------------------------------------------------------------------------------------
//  · Accounts have a login name and a password, no e-mail. The browser stretches the password (PBKDF2) and sends only
//    the result; here it is hashed again with a random salt. Session tokens are stored as hashes.
//  · A save is sent in parts and becomes the current one only at "commit", so an interrupted upload never damages
//    the save that is already online. One older save per account is kept as a backup.
//  · Paths that start with g/ belong to SELECT BLOOM! GALLERY (../_gallery.js): same accounts, same database.
//  · play and stats count the players (../_stats.js).
//  · The tables create themselves. Without the binding /api/ping answers db:false and the game hides the feature.
// =====================================================================================
import{gallery,gwipe}from'../_gallery.js';
import{stats,swipe}from'../_stats.js';
const PART=950000,PARTS=12,DAY=864e5,SESS=400*DAY;
const H={'content-type':'application/json; charset=utf-8','cache-control':'no-store','access-control-allow-origin':'*','x-content-type-options':'nosniff'};
const J=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:H}),bad=(e,s=400)=>J({err:e},s);
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
const sha=async t=>hex(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)));
const rnd=n=>hex(crypto.getRandomValues(new Uint8Array(n)));
const isHex=s=>typeof s=='string'&&/^[0-9a-f]{64}$/.test(s),isUp=s=>typeof s=='string'&&/^[0-9a-z]{8,32}$/.test(s);
const nm=s=>{s=String(s||'').trim().toLowerCase();return/^[a-z0-9_]{3,20}$/.test(s)?s:null};
const same=(a,b)=>{if(typeof a!='string'||typeof b!='string'||a.length!=b.length)return false;let d=0;for(let i=0;i<a.length;i++)d|=a.charCodeAt(i)^b.charCodeAt(i);return d==0};
let ready=null;
const init=db=>ready||(ready=db.batch([
 `CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY,name TEXT NOT NULL UNIQUE,salt TEXT NOT NULL,hash TEXT NOT NULL,rhash TEXT NOT NULL,made INTEGER,cur TEXT,cn INTEGER,cmeta TEXT,cat INTEGER,prev TEXT,pn INTEGER,pmeta TEXT,pat INTEGER,pset INTEGER)`,
 `CREATE TABLE IF NOT EXISTS sess(tok TEXT PRIMARY KEY,uid INTEGER NOT NULL,exp INTEGER NOT NULL)`,`CREATE INDEX IF NOT EXISTS sess_uid ON sess(uid)`,
 `CREATE TABLE IF NOT EXISTS parts(uid INTEGER NOT NULL,up TEXT NOT NULL,i INTEGER NOT NULL,d TEXT NOT NULL,PRIMARY KEY(uid,up,i))`,
 `CREATE TABLE IF NOT EXISTS tries(k TEXT PRIMARY KEY,n INTEGER NOT NULL,til INTEGER NOT NULL)`].map(q=>db.prepare(q))).catch(e=>{ready=null;throw e}));
// counts an attempt; true when the limit of this time window is passed
async function over(db,k,max,ms){const t=Date.now(),r=await db.prepare('INSERT INTO tries(k,n,til) VALUES(?1,1,?2) ON CONFLICT(k) DO UPDATE SET n=CASE WHEN til<?3 THEN 1 ELSE n+1 END,til=CASE WHEN til<?3 THEN ?2 ELSE til END RETURNING n').bind(k,t+ms,t).first();return r.n>max}
const pub=u=>({name:u.name,cur:u.cur?{id:u.cur,n:u.cn,meta:JSON.parse(u.cmeta||'{}'),at:u.cat}:null,prev:u.prev?{id:u.prev,n:u.pn,meta:JSON.parse(u.pmeta||'{}'),at:u.pat}:null});
async function session(db,uid){const tok=rnd(32);await db.prepare('INSERT INTO sess(tok,uid,exp) VALUES(?,?,?)').bind(await sha(tok),uid,Date.now()+SESS).run();return tok}
const user=async(db,req)=>{const m=/^Bearer ([0-9a-f]{64})$/.exec(req.headers.get('authorization')||'');if(!m)return null;return db.prepare('SELECT u.* FROM sess s JOIN users u ON u.id=s.uid WHERE s.tok=? AND s.exp>?').bind(await sha(m[1]),Date.now()).first()};
function cleanMeta(m){m=m&&typeof m=='object'?m:{};const s=(v,n)=>String(v==null?'':v).slice(0,n),n=v=>Number.isFinite(+v)?+v:0;return{co:s(m.co,60),day:n(m.day),fans:n(m.fans),date:s(m.date,40),ts:n(m.ts),dev:s(m.dev,20)}}

export async function onRequest({request:req,env}){
 if(req.method=='OPTIONS')return new Response(null,{status:204,headers:{...H,'access-control-allow-methods':'GET,POST,PUT','access-control-allow-headers':'authorization,content-type','access-control-max-age':'86400'}});
 const url=new URL(req.url),path=url.pathname.replace(/^\/api\//,'').replace(/\/$/,''),db=env.DB,at=req.method+' '+path;
 if(!db)return at=='GET ping'?J({ok:1,db:false}):bad('off',503);
 try{await init(db);if(at=='GET ping')return J({ok:1,db:true});return await route(at,req,url,db,env)}
 catch(e){const m=String(e&&e.message||e);console.error(at,m);if(/UNIQUE/.test(m))return bad('taken',409);if(/maximum DB size|SQLITE_FULL|exceeded/i.test(m))return bad('full',507);return at=='GET ping'?J({ok:1,db:false,why:'error'}):bad('server',500)}}

async function route(at,req,url,db,env){const now=Date.now();
 let ip=req.headers.get('cf-connecting-ip')||'-';if(ip.includes(':'))ip=ip.split(':').slice(0,4).join(':');ip=(await sha('ip|'+ip)).slice(0,16);
 const body=async()=>{if(+(req.headers.get('content-length')||0)>4000)return{};try{const t=await req.text();return t.length>4000?{}:JSON.parse(t)||{}}catch(e){return{}}};
 if(/ g\//.test(at))return gallery(at,req,url,db,{J,bad,over,rnd,user,ip,env,H});
 if(at=='POST play'||at=='GET stats')return stats(at,req,db,{J,bad,over,user,ip,env,body});
 if(at=='POST register'){const b=await body(),name=nm(b.name);if(!name)return bad('name');if(!isHex(b.key)||!isHex(b.rkey))return bad('data');
  if(await over(db,'reg|'+ip,15,36e5))return bad('slow',429);
  await db.batch([db.prepare('DELETE FROM tries WHERE til<?').bind(now),db.prepare('DELETE FROM sess WHERE exp<?').bind(now)]);
  if(await db.prepare('SELECT 1 a FROM users WHERE name=?').bind(name).first())return bad('taken',409);
  const salt=rnd(16),r=await db.prepare('INSERT INTO users(name,salt,hash,rhash,made) VALUES(?,?,?,?,?) RETURNING id').bind(name,salt,await sha(salt+b.key),await sha(salt+b.rkey),now).first();
  return J({ok:1,tok:await session(db,r.id),name,cur:null,prev:null})}
 if(at=='POST login'||at=='POST recover'){const b=await body(),name=nm(b.name),rec=at=='POST recover';if(!name)return bad('login',401);
  if(await over(db,'ip|'+ip,60,9e5)||await over(db,'u|'+name+'|'+ip,10,9e5)||await over(db,'u|'+name,60,36e5))return bad('slow',429);
  const u=await db.prepare('SELECT * FROM users WHERE name=?').bind(name).first(),k=rec?b.rkey:b.key;
  if(!u||!isHex(k)||!same(await sha(u.salt+k),rec?u.rhash:u.hash))return bad(rec?'code':'login',401);
  if(rec){if(!isHex(b.key)||!isHex(b.nrkey))return bad('data');const salt=rnd(16);await db.batch([db.prepare('UPDATE users SET salt=?,hash=?,rhash=? WHERE id=?').bind(salt,await sha(salt+b.key),await sha(salt+b.nrkey),u.id),db.prepare('DELETE FROM sess WHERE uid=?').bind(u.id)])}
  await db.prepare('DELETE FROM tries WHERE k=?').bind('u|'+name+'|'+ip).run();return J({ok:1,tok:await session(db,u.id),...pub(u)})}
 const u=await user(db,req);if(!u)return bad('auth',401);
 if(at=='GET me')return J({ok:1,...pub(u)});
 if(at=='POST logout'){await db.prepare('DELETE FROM sess WHERE tok=?').bind(await sha(req.headers.get('authorization').slice(7))).run();return J({ok:1})}
 if(at=='POST password'||at=='POST delete'){const b=await body();if(await over(db,'pw|'+u.id,10,9e5))return bad('slow',429);if(!isHex(b.key)||!same(await sha(u.salt+b.key),u.hash))return bad('login',403);
  if(at=='POST delete'){await gwipe(db,u.id);await swipe(db,u.id);await db.batch([['parts','uid'],['sess','uid'],['users','id']].map(([t,c])=>db.prepare(`DELETE FROM ${t} WHERE ${c}=?`).bind(u.id)));return J({ok:1})}
  if(!isHex(b.nkey)||!isHex(b.nrkey))return bad('data');const salt=rnd(16);
  await db.batch([db.prepare('UPDATE users SET salt=?,hash=?,rhash=? WHERE id=?').bind(salt,await sha(salt+b.nkey),await sha(salt+b.nrkey),u.id),db.prepare('DELETE FROM sess WHERE uid=?').bind(u.id)]);return J({ok:1,tok:await session(db,u.id)})}
 const up=url.searchParams.get('up'),i=+url.searchParams.get('i');
 if(at=='GET part'){if(!isUp(up)||(up!=u.cur&&up!=u.prev))return bad('gone',404);const r=await db.prepare('SELECT d FROM parts WHERE uid=? AND up=? AND i=?').bind(u.id,up,i).first();return r?new Response(r.d,{headers:{...H,'content-type':'text/plain'}}):bad('gone',404)}
 if(at=='PUT part'){if(!isUp(up)||up==u.cur||up==u.prev||!Number.isInteger(i)||i<0||i>=PARTS)return bad('data');if(+(req.headers.get('content-length')||0)>PART)return bad('big',413);
  if(await over(db,'up|'+u.id,1500,DAY))return bad('slow',429);const d=await req.text();if(!d||d.length>PART||!/^[A-Za-z0-9+/=]+$/.test(d))return bad('data');
  // only the current save, its backup and this upload may take space
  await db.batch([db.prepare('DELETE FROM parts WHERE uid=?1 AND up<>?2 AND up<>?3 AND up<>?4').bind(u.id,up,u.cur||'',u.prev||''),db.prepare('INSERT OR REPLACE INTO parts(uid,up,i,d) VALUES(?,?,?,?)').bind(u.id,up,i,d)]);return J({ok:1})}
 if(at=='POST commit'){const b=await body(),n=+b.n;if(!isUp(b.up)||b.up==u.cur||b.up==u.prev||!(n>0&&n<=PARTS))return bad('data');
  if(!b.force&&(b.base||null)!==(u.cur||null))return J({err:'conflict',...pub(u)},409);
  const c=await db.prepare('SELECT COUNT(*) c FROM parts WHERE uid=? AND up=? AND i<?').bind(u.id,b.up,n).first();if(c.c!=n)return bad('parts');
  const m=cleanMeta(b.meta),o=JSON.parse(u.cmeta||'{}');
  // the backup is replaced once a day, or at once when a different / older game would take the place of the current one
  const keep=u.cur&&(!u.prev||b.force||o.co!=m.co||m.day<o.day||now-(u.pset||0)>DAY);
  const q=keep?db.prepare('UPDATE users SET prev=cur,pn=cn,pmeta=cmeta,pat=cat,pset=?5,cur=?1,cn=?2,cmeta=?3,cat=?5 WHERE id=?4 AND cur IS ?6'):db.prepare('UPDATE users SET cur=?1,cn=?2,cmeta=?3,cat=?5 WHERE id=?4 AND cur IS ?6');
  const r=await q.bind(b.up,n,JSON.stringify(m),u.id,now,u.cur).run();if(!r.meta.changes)return J({err:'conflict'},409);
  await db.prepare('DELETE FROM parts WHERE uid=?1 AND up<>?2 AND up<>?3').bind(u.id,b.up,(keep?u.cur:u.prev)||'').run();
  return J({ok:1,cur:b.up,at:now})}
 return bad('path',404)}
