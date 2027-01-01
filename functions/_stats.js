// =====================================================================================
//  Player statistics: who is playing now, players per day, total players, play time
// -------------------------------------------------------------------------------------
//  · While a game is open the browser sends POST play every 2 minutes with a random id of this browser. No name, no
//    address and nothing of the save is kept. The id of a logged-in player is linked to the account, so that a phone and
//    a PC of the same account count as one player.
//  · Play time is measured here from the time between two signals, never taken from the browser. A gap longer than GAP
//    adds nothing. A signal with end:1 (page hidden, closed, or nobody at the device) closes the stretch.
//  · A day runs from midnight to midnight in Thailand. pd = one row per browser and day (kept KEEP days),
//    psum = one row per day (kept for good), pl = one row per browser.
//  · GET stats is only for the login names in the Cloudflare variable GALLERY_MODS.
// =====================================================================================
const DAY=864e5,TZ=7*36e5,GAP=2e5,ONL=2e5,KEEP=40,PEAK=3e5,NEWIP=200;
const T=[`CREATE TABLE IF NOT EXISTS pl(id TEXT PRIMARY KEY,uid INTEGER,f INTEGER NOT NULL) WITHOUT ROWID`,`CREATE INDEX IF NOT EXISTS pl_u ON pl(uid)`,`CREATE INDEX IF NOT EXISTS pl_f ON pl(f)`,
 `CREATE TABLE IF NOT EXISTS pd(day INTEGER NOT NULL,id TEXT NOT NULL,ms INTEGER NOT NULL DEFAULT 0,at INTEGER NOT NULL DEFAULT 0,PRIMARY KEY(day,id)) WITHOUT ROWID`,
 `CREATE TABLE IF NOT EXISTS psum(day INTEGER PRIMARY KEY,n INTEGER NOT NULL DEFAULT 0,ms INTEGER NOT NULL DEFAULT 0,nw INTEGER NOT NULL DEFAULT 0,pk INTEGER NOT NULL DEFAULT 0,pat INTEGER NOT NULL DEFAULT 0,fin INTEGER NOT NULL DEFAULT 0)`];
let ok=null,all=null;const sinit=db=>ok||(ok=db.batch(T.map(q=>db.prepare(q))).catch(e=>{ok=null;throw e}));
const today=t=>Math.floor((t+TZ)/DAY),WHO=`COUNT(DISTINCT COALESCE('u'||p.uid,d.id))`,JN='pd d LEFT JOIN pl p ON p.id=d.id';
export async function swipe(db,uid){await sinit(db);await db.prepare('UPDATE pl SET uid=NULL WHERE uid=?').bind(uid).run()}
const online=async(db,now)=>(await db.prepare(`SELECT ${WHO} n FROM ${JN} WHERE d.day>=? AND d.at>?`).bind(today(now-ONL),now-ONL).first()).n;
const sums=async(db,day)=>{const[a,b]=await db.batch([db.prepare(`SELECT ${WHO} n,COALESCE(SUM(d.ms),0) ms FROM ${JN} WHERE d.day=?`).bind(day),
 db.prepare(`SELECT COUNT(DISTINCT COALESCE('u'||p.uid,p.id)) n FROM pl p WHERE p.f=?1 AND NOT EXISTS(SELECT 1 FROM pl o WHERE o.uid=p.uid AND o.f<?1)`).bind(day)]);return{n:a.results[0].n,ms:a.results[0].ms,nw:b.results[0].n}};
// finished days become one row each; the rows per browser are dropped after a while
async function close(db,day){const L=(await db.prepare('SELECT DISTINCT day FROM pd WHERE day<?1 AND day>COALESCE((SELECT MAX(day) FROM psum WHERE fin=1),-1) ORDER BY day').bind(day).all()).results;
 for(const r of L){const s=await sums(db,r.day);await db.prepare('INSERT INTO psum(day,n,ms,nw,fin) VALUES(?1,?2,?3,?4,1) ON CONFLICT(day) DO UPDATE SET n=?2,ms=?3,nw=?4,fin=1').bind(r.day,s.n,s.ms,s.nw).run()}
 if(L.length)await db.prepare('DELETE FROM pd WHERE day<?').bind(day-KEEP).run()}

export async function stats(at,req,db,X){const{J,bad,over,user,ip,env,body}=X,now=Date.now(),day=today(now);await sinit(db);
 const isMod=u=>!!u&&String(env.GALLERY_MODS||'').toLowerCase().split(/[\s,]+/).includes(u.name);
 if(at=='POST play'){const b=await body(),id=b.id,end=b.end?1:0;if(typeof id!='string'||!/^[0-9a-f]{32}$/.test(id))return bad('data');
  const r=await db.prepare('SELECT at FROM pd WHERE day=? AND id=?').bind(day,id).first();
  if(r){if(end||now-r.at>=15000)await db.prepare(`UPDATE pd SET ms=ms+CASE WHEN at>0 AND ?1>at AND ?1-at<=${GAP} THEN ?1-at ELSE 0 END,at=?2 WHERE day=?3 AND id=?4`).bind(now,end?0:now,day,id).run()}
  else if(!end){if(!await db.prepare('SELECT 1 a FROM pl WHERE id=?').bind(id).first()){if(await over(db,'pl|'+ip,NEWIP,DAY))return bad('slow',429);await db.prepare('INSERT OR IGNORE INTO pl(id,f) VALUES(?,?)').bind(id,day).run()}
   await db.prepare('INSERT OR IGNORE INTO pd(day,id,at) VALUES(?,?,?)').bind(day,id,now).run()}
  let mod=0;if(b.a){const u=await user(db,req);if(u){await db.prepare('UPDATE pl SET uid=?1 WHERE id=?2 AND uid IS NOT ?1').bind(u.id,id).run();mod=isMod(u)?1:0}}
  // every 5 minutes one signal also counts the players of that moment, for the highest number of the day
  if(!end){const s=await db.prepare('SELECT pat FROM psum WHERE day=?').bind(day).first();if(!s||now-s.pat>PEAK){const c=await db.prepare('INSERT INTO psum(day,pat) VALUES(?1,?2) ON CONFLICT(day) DO UPDATE SET pat=?2 WHERE pat<?3').bind(day,now,now-PEAK).run();
   if(c.meta.changes){await db.prepare('UPDATE psum SET pk=MAX(pk,?) WHERE day=?').bind(await online(db,now),day).run();if(!s)await close(db,day)}}}
  return J({ok:1,...(b.a?{mod}:{})})}
 if(at=='GET stats'){const u=await user(db,req);if(!u)return bad('auth',401);if(!isMod(u))return bad('mod',403);await close(db,day);const on=await online(db,now),t=await sums(db,day);
  await db.prepare('INSERT INTO psum(day,pk) VALUES(?1,?2) ON CONFLICT(day) DO UPDATE SET pk=MAX(pk,?2)').bind(day,on).run();
  // the count of everyone reads the whole list, so it is renewed only with a new player or every 3 minutes
  if(!all||all.nw!=t.nw||all.day!=day||now-all.at>18e4||now<all.at)all={...await db.prepare("SELECT COUNT(DISTINCT COALESCE('u'||uid,id)) n,MIN(f) f FROM pl").first(),nw:t.nw,day,at:now};
  const[b,c,e]=await db.batch([db.prepare('SELECT COUNT(*) n FROM users'),db.prepare('SELECT day,n,ms,nw,pk FROM psum WHERE day>? ORDER BY day').bind(day-30),db.prepare('SELECT COALESCE(SUM(n),0) n,COALESCE(SUM(ms),0) ms FROM psum WHERE fin=1 AND day<?').bind(day)]);
  return J({ok:1,now,day,on,t:{...t,pk:(c.results.find(x=>x.day==day)||{}).pk||0},all:all.n,first:all.f,acc:b.results[0].n,L:c.results.filter(x=>x.day!=day),sum:{n:e.results[0].n+t.n,ms:e.results[0].ms+t.ms}})}
 return bad('path',404)}
