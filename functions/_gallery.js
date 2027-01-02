// =====================================================================================
//  SELECT BLOOM! GALLERY — server part. Used by api/[[path]].js for every path that starts with "g/".
// -------------------------------------------------------------------------------------
//  · Same accounts, same D1 database and same attempt counter as the online save. Tables g_* create themselves.
//  · The login name is never shown: a creator has a separate public name and a random public id (pid).
//  · Pictures are JPEG only, checked byte by byte for type and size, and served with "nosniff" and no script rights.
//  · A downloadable creation carries one JSON package. Its shape is checked here against its category, and the game
//    checks and cleans it again before anything reaches a save. Groups, singles / albums and concerts never have one.
//  · Moderation: word and link filter, limits per account, reports (5 different people hide an item until it is
//    reviewed), block. Moderators = login names in the Cloudflare variable GALLERY_MODS (separated by commas).
//  · A group may carry an archive (g_ar): the data of its showcase pages. It is only ever read (GET g/arc), is never a
//    package and cannot be downloaded or imported. Its pictures belong to the creation like all others.
// =====================================================================================
const DAY=864e5,HR=36e5,PG=24,IMG=360000,DATA=900000,RPN=5,GIM=46,GMAX=12;
const CAT={group:['group'],member:['look'],single:['single','album'],stage:['theater','team','unit','solo','revival','rh'],costume:['song','set'],cover:['tpl'],concert:['concert']};
const DL=new Set(['member','stage','costume','cover']);           // the only categories that may carry a package
const WHY=['copy','bad','spam','real','hate','other'];
let gok=null;
const T=[
 `CREATE TABLE IF NOT EXISTS g_prof(uid INTEGER PRIMARY KEY,pid TEXT NOT NULL UNIQUE,disp TEXT NOT NULL,dk TEXT NOT NULL UNIQUE,bio TEXT NOT NULL DEFAULT '',av TEXT NOT NULL DEFAULT '',made INTEGER,ban INTEGER NOT NULL DEFAULT 0)`,
 `CREATE TABLE IF NOT EXISTS g_cr(id TEXT PRIMARY KEY,uid INTEGER NOT NULL,cat TEXT NOT NULL,typ TEXT NOT NULL,mode TEXT NOT NULL,name TEXT NOT NULL,descr TEXT NOT NULL,grp TEXT NOT NULL,tags TEXT NOT NULL,meta TEXT NOT NULL,imgs TEXT NOT NULL,q TEXT NOT NULL,v INTEGER NOT NULL,fmt INTEGER NOT NULL,made INTEGER NOT NULL,upd INTEGER NOT NULL,likes INTEGER NOT NULL DEFAULT 0,dls INTEGER NOT NULL DEFAULT 0,cms INTEGER NOT NULL DEFAULT 0,bms INTEGER NOT NULL DEFAULT 0,hide INTEGER NOT NULL DEFAULT 0)`,
 `CREATE INDEX IF NOT EXISTS g_cr_u ON g_cr(uid)`,`CREATE INDEX IF NOT EXISTS g_cr_c ON g_cr(cat,made)`,`CREATE INDEX IF NOT EXISTS g_cr_m ON g_cr(made)`,
 `CREATE TABLE IF NOT EXISTS g_dt(cid TEXT NOT NULL,v INTEGER NOT NULL,d TEXT NOT NULL,note TEXT NOT NULL DEFAULT '',at INTEGER NOT NULL,PRIMARY KEY(cid,v))`,
 `CREATE TABLE IF NOT EXISTS g_im(k TEXT PRIMARY KEY,uid INTEGER NOT NULL,cid TEXT NOT NULL DEFAULT '',at INTEGER NOT NULL,d TEXT NOT NULL)`,`CREATE INDEX IF NOT EXISTS g_im_c ON g_im(cid,at)`,`CREATE INDEX IF NOT EXISTS g_im_u ON g_im(uid)`,
 `CREATE TABLE IF NOT EXISTS g_lk(cid TEXT NOT NULL,uid INTEGER NOT NULL,PRIMARY KEY(cid,uid))`,`CREATE INDEX IF NOT EXISTS g_lk_u ON g_lk(uid)`,
 `CREATE TABLE IF NOT EXISTS g_bm(cid TEXT NOT NULL,uid INTEGER NOT NULL,col TEXT NOT NULL DEFAULT '',at INTEGER NOT NULL,PRIMARY KEY(cid,uid))`,`CREATE INDEX IF NOT EXISTS g_bm_u ON g_bm(uid,at)`,
 `CREATE TABLE IF NOT EXISTS g_dl(cid TEXT NOT NULL,uid INTEGER NOT NULL,v INTEGER NOT NULL,at INTEGER NOT NULL,nm TEXT NOT NULL,cat TEXT NOT NULL,off INTEGER NOT NULL DEFAULT 0,PRIMARY KEY(cid,uid))`,`CREATE INDEX IF NOT EXISTS g_dl_u ON g_dl(uid,at)`,
 `CREATE TABLE IF NOT EXISTS g_fo(uid INTEGER NOT NULL,who INTEGER NOT NULL,at INTEGER NOT NULL,PRIMARY KEY(uid,who))`,`CREATE INDEX IF NOT EXISTS g_fo_w ON g_fo(who)`,
 `CREATE TABLE IF NOT EXISTS g_bl(uid INTEGER NOT NULL,who INTEGER NOT NULL,PRIMARY KEY(uid,who))`,
 `CREATE TABLE IF NOT EXISTS g_cm(id INTEGER PRIMARY KEY,cid TEXT NOT NULL,uid INTEGER NOT NULL,t TEXT NOT NULL,at INTEGER NOT NULL,hide INTEGER NOT NULL DEFAULT 0)`,`CREATE INDEX IF NOT EXISTS g_cm_c ON g_cm(cid,id)`,`CREATE INDEX IF NOT EXISTS g_cm_u ON g_cm(uid,at)`,
 `CREATE TABLE IF NOT EXISTS g_rp(k TEXT NOT NULL,ref TEXT NOT NULL,uid INTEGER NOT NULL,ip TEXT NOT NULL,why TEXT NOT NULL,t TEXT NOT NULL,at INTEGER NOT NULL,ok INTEGER NOT NULL DEFAULT 0,PRIMARY KEY(k,ref,uid))`,
 `CREATE TABLE IF NOT EXISTS g_ok(v INTEGER PRIMARY KEY)`];
// added later, so it has its own check: databases from before the archives already have g_ok
const TA=[`CREATE TABLE IF NOT EXISTS g_ar(cid TEXT PRIMARY KEY,uid INTEGER NOT NULL,fp TEXT NOT NULL,h TEXT NOT NULL,day INTEGER NOT NULL,au INTEGER NOT NULL DEFAULT 1,at INTEGER NOT NULL,d TEXT NOT NULL)`,`CREATE INDEX IF NOT EXISTS g_ar_u ON g_ar(uid,fp)`];
export const ginit=db=>gok||(gok=(async()=>{for(const[q,L]of[['SELECT v FROM g_ok LIMIT 1',T],['SELECT cid FROM g_ar LIMIT 1',TA]])try{await db.prepare(q).first()}catch(e){await db.batch(L.map(x=>db.prepare(x)))}})().catch(e=>{gok=null;throw e}));

// ---- text -------------------------------------------------------------------------------------------------------------------------------
// plain text only: no markup, no control characters; optional line breaks
const txt=(v,n,nl)=>{let s=String(v==null?'':v).normalize('NFC').replace(/[<>]/g,'').replace(nl?/[\u0000-\u0009\u000b-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff]/g:/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff]/g,' ');s=nl?s.replace(/[ ]+/g,' ').replace(/\n{3,}/g,'\n\n'):s.replace(/\s+/g,' ');return[...s.trim()].slice(0,n).join('').trim()};
const LINK=/https?:|www\.|:\/\/|\b[\w-]+\.(com|net|org|xyz|info|me|ly|gg|io|co|link|site|shop|top|online|app|tv|cc)\b|(^|[^a-z])(line|ไลน์)\s*(id|ไอดี)?\s*[:：@]/i;
const WEN=new Set('fuck,fucks,fucked,fucker,fucking,motherfucker,shit,shitty,bullshit,bitch,bitches,cunt,cunts,dick,dicks,cock,cocks,pussy,slut,sluts,whore,whores,asshole,bastard,nigger,niggers,nigga,faggot,faggots,retard,retards,rape,raped,rapist,porn,porno,pornhub,hentai,nude,nudes,naked,nsfw,sex,sexy,blowjob,handjob,cum,cumshot,dildo,boobs,tits,titties,penis,vagina,anal,loli,lolicon,shota,shotacon,pedo,pedophile,kys'.split(','));
const WTH=['ควย','เย็ด','เหี้ย','ไอ้สัตว์','ไอสัตว์','ไอ้สัส','สัสๆ','อีสัส','อีดอก','ดอกทอง','แตดๆ','หีแม่','หน้าหี','เงี่ยน','โม๊ค','ชักว่าว','พ่อมึงตาย','แม่มึงตาย','ไปตายซะ','ข่มขืน','หนังโป๊','คลิปหลุด','คลิปโป๊','รูปโป๊','ภาพโป๊','ขายตัว','เปลือยกาย','死ね','エロ','ちんこ','まんこ','セックス'];
const bare=s=>s.toLowerCase().replace(/[@4]/g,'a').replace(/[1!|]/g,'i').replace(/0/g,'o').replace(/3/g,'e').replace(/[$5]/g,'s');
export function rude(s){s=String(s||'');const b=bare(s),j=s.replace(/[\s.\-_*·]+/g,'');if(WTH.some(w=>j.includes(w)))return true;const W=b.split(/[^a-z]+/).concat(s.toLowerCase().split(/[^a-z]+/));if(W.some(w=>WEN.has(w)||WEN.has(w.replace(/(.)\1+/g,'$1'))))return true;
 // letters written one by one: f u c k
 return(b.match(/(?:\b[a-z][\s.\-_*]+){2,}[a-z]\b/g)||[]).some(x=>WEN.has(x.replace(/[^a-z]/g,'')))}
const badTx=(...a)=>a.some(x=>x&&LINK.test(x))?'link':a.some(rude)?'words':'';

// ---- packages: only plain values, then the shape of the category -------------------------------------------------------------------------
const KEY=/^[\w-]{1,40}$/,NO=/[<>\u0000-\u0009\u000b-\u001f]|javascript:|data:|https?:|url\s*\(|@import|expression\s*\(/i;
function plain(v,d,c){if(d>12||++c.n>60000)return false;if(v===null||typeof v=='boolean')return true;if(typeof v=='number')return Number.isFinite(v)&&Math.abs(v)<1e13;if(typeof v=='string')return v.length<=300&&!NO.test(v);
 if(Array.isArray(v))return v.length<=(c.a||400)&&v.every(x=>plain(x,d+1,c));if(typeof v=='object')return Object.keys(v).length<=400&&Object.keys(v).every(k=>KEY.test(k)&&k!='__proto__'&&k!='constructor'&&k!='prototype'&&plain(v[k],d+1,c));return false}
const obj=v=>!!v&&typeof v=='object'&&!Array.isArray(v),arr=(v,a,b)=>Array.isArray(v)&&v.length>=a&&v.length<=b,str=(v,n)=>typeof v=='string'&&v.length<=n,only=(o,K)=>Object.keys(o).every(k=>K.includes(k)),idx=(n,m)=>Number.isInteger(n)&&n>=0&&n<m;
const LOOK=['gd','fc','ey','br','bth','bln','bhy','bag','bsp','mt','mo','feS','feSp','feY','feA','fbS','fbA','fbY','fbX','fmS','fmW','fmY','fmH','hc','hcx','hc2x','ec','ecx','lcx','bc','bcx','sk','skx','ft','bk','bkx','sx','ah','bt'];
const cos=p=>obj(p)&&Object.keys(p).length>0;
const SHAPE={
 member:d=>only(d,['a','g'])&&['f','m'].includes(d.g)&&obj(d.a)&&Object.keys(d.a).length>=4&&Object.entries(d.a).every(([k,v])=>(LOOK.includes(k)||/^(fe|fb|fm|lens|gl)\w{0,8}$/.test(k))&&(typeof v!='string'||/^#[0-9a-f]{6}$/i.test(v)||/^[\w.-]{1,24}$/.test(v))&&(!obj(v)||JSON.stringify(v).length<400)),
 stage:d=>{if(!only(d,['name','items','enc','un','ds'])||!str(d.name,100)||!arr(d.items,1,160)||!obj(d.enc)||!arr(d.enc.items||[],0,60)||!arr(d.un,0,30)||!arr(d.ds,0,200)||!d.ds.every(obj)||!d.un.every(u=>obj(u)&&str(u.n,30)))return false;let n=0;
  const it=i=>obj(i)&&(i.k=='ov'||i.k=='mc'?str(i.name,40):i.k=='song'&&(++n,str(i.t,100)&&i.t.trim()&&['g','c','l'].every(k=>str(i[k],40))&&(i.u===undefined||idx(i.u,d.un.length))&&arr(i.cz||[],0,64)&&(i.cz||[]).every(z=>idx(z,d.ds.length))));return d.items.every(it)&&(d.enc.items||[]).every(it)&&n>0&&n<=120},
 costume:(d,typ)=>typ=='song'?only(d,['song','ds'])&&str(d.song,100)&&arr(d.ds,1,64)&&d.ds.every(x=>obj(x)&&only(x,['p','name','c','o'])&&str(x.name,40)&&cos(x.p)):only(d,['cz'])&&arr(d.cz,1,30)&&d.cz.every(x=>obj(x)&&only(x,['p','name','style'])&&str(x.name,40)&&cos(x.p)),
 cover:d=>only(d,['ar','bg','fx','layers'])&&['1:1','3:4'].includes(d.ar)&&obj(d.bg)&&str(d.bg.type,12)&&arr(d.layers,1,160)&&d.layers.every(l=>obj(l)&&['m','x','s'].includes(l.t)&&Number.isFinite(l.x)&&Number.isFinite(l.y)&&!('mid' in l)&&!('cd' in l)&&(l.t!='x'||str(l.txt,300)))};
export function checkPack(cat,typ,o){if(!DL.has(cat))return'nodl';if(!obj(o)||o.iv48g!==1||!only(o,['iv48g','cat','typ','fmt','d'])||o.cat!==cat||o.typ!==typ||!Number.isInteger(o.fmt)||o.fmt<1||o.fmt>99)return'pack';if(!obj(o.d)||!plain(o.d,0,{n:0}))return'pack';try{return SHAPE[cat](o.d,typ)?'':'pack'}catch(e){return'pack'}}
// the archive of a group: known parts, plain values, every picture one of the creation
const ARK=['v','day','d','fp','h','g','m','t','r','s','e','p','ph'];
function checkArc(a,im){if(!obj(a)||!only(a,ARK)||a.v!==1||!Number.isInteger(a.day)||!str(a.fp,24)||!str(a.h,24)||!a.fp||!a.h||!obj(a.g)||!obj(a.p)||!obj(a.ph)||!['m','t','r','s','e'].every(k=>arr(a[k],0,3000)&&a[k].every(x=>typeof x=='object'&&x))||!plain(a,0,{n:0,a:3000}))return'arc';
 const ks=new Set(im);let n=0;const walk=v=>{if(typeof v=='string'){if(/^[0-9a-f]{32}$/.test(v)){n++;if(!ks.has(v))n=NaN}}else if(v&&typeof v=='object')Object.values(v).forEach(walk)};walk(a.p);return n>0?'':'img'}
// every text of the archive once, in one pass; the first bad one is named so that the creator can find it
function arcTx(a){const L=new Set(),walk=v=>{if(typeof v=='string'){if(v.length>2&&!/^[\d:-]+$/.test(v))L.add(v)}else if(v&&typeof v=='object')Object.values(v).forEach(walk)};['g','m','t','r','s','e'].forEach(k=>walk(a[k]));const A=[...L];if(!badTx(A.join(' ; ')))return null;const w=A.find(x=>badTx(x));return w?[badTx(w),w]:null}
// the information shown on the page of a creation
function cleanMeta(m){const o={};if(!obj(m))return o;const S=(k,n,nl)=>{const v=txt(m[k],n,nl);if(v)o[k]=v},L=(k,n,f)=>{if(Array.isArray(m[k])){const a=m[k].slice(0,n).map(f).filter(Boolean);if(a.length)o[k]=a}};
 S('concept',300,1);S('prof',500,1);S('center',80);S('song',100);S('venue',100);S('date',40);S('kind',60);S('scale',60);S('gen',60);
 L('mem',120,x=>txt(x,60));L('sen',80,x=>txt(x,60));L('teams',20,x=>txt(x,60));L('pcs',60,x=>txt(x,60));L('units',30,x=>txt(x,60));
 L('set',160,x=>{if(!obj(x))return null;const t=txt(x.t,100);if(!t)return null;const r={k:['song','mc','ov'].includes(x.k)?x.k:'song',t};['g','c','l','u'].forEach(k=>{const v=txt(x[k],60);if(v)r[k]=v});if(x.e)r.e=1;if(Number.isInteger(x.r)&&x.r>0&&x.r<1000)r.r=x.r;if(/^[0-9a-f]{32}$/.test(x.p||''))r.p=x.p;return r});return o}
const metaTx=m=>[m.concept,m.prof,m.center,m.song,m.venue,m.kind,...(m.mem||[]),...(m.sen||[]),...(m.teams||[]),...(m.pcs||[]),...(m.units||[]),...(m.set||[]).map(x=>x.t)].filter(Boolean);

// ---- pictures ---------------------------------------------------------------------------------------------------------------------------
const b64=s=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u};
export function jpeg(u){const n=u.length;if(n<200||u[0]!=255||u[1]!=216||u[2]!=255||u[n-2]!=255||u[n-1]!=217)return null;let i=2;while(i<n-9){if(u[i]!=255)return null;const m=u[i+1],l=u[i+2]*256+u[i+3];if(m>=192&&m<=207&&m!=196&&m!=200&&m!=204){const h=u[i+5]*256+u[i+6],w=u[i+7]*256+u[i+8];return w>=40&&h>=40&&w<=1600&&h<=1600?[w,h]:null}if(m==218||l<2)return null;i+=2+l}return null}

// ---- helpers ----------------------------------------------------------------------------------------------------------------------------
const isId=s=>typeof s=='string'&&/^[0-9a-f]{20}$/.test(s),jp=(s,d)=>{try{return JSON.parse(s)}catch(e){return d}};
const COLS=`c.id,c.cat,c.typ,c.mode,c.name,c.grp,c.tags,c.imgs,c.v,c.made,c.upd,c.likes,c.dls,c.cms,c.bms,c.hide,substr(c.descr,1,160) ds,p.pid,p.disp,p.av,EXISTS(SELECT 1 FROM g_lk WHERE cid=c.id AND uid=?1) lk,EXISTS(SELECT 1 FROM g_bm WHERE cid=c.id AND uid=?1) bm`;
const FROM=`FROM g_cr c JOIN g_prof p ON p.uid=c.uid`,SEEN=`(c.hide=0 AND p.ban=0 OR c.uid=?1)`,NOBL=`NOT EXISTS(SELECT 1 FROM g_bl WHERE uid=?1 AND who=c.uid)`;
const POP=`(c.likes*3.0+c.dls*2.0+c.bms*2.0+c.cms+1.0)/((?2-c.made)/86400000.0+4.0)`;
const card=r=>({id:r.id,cat:r.cat,typ:r.typ,mode:r.mode,name:r.name,grp:r.grp,tags:jp(r.tags,[]),im:jp(r.imgs,[])[0]||'',n:jp(r.imgs,[]).length,v:r.v,made:r.made,upd:r.upd,likes:r.likes,dls:r.dls,cms:r.cms,lk:r.lk?1:0,bm:r.bm?1:0,hide:r.hide?1:0,...(r.cat=='group'&&r.ds?{ds:r.ds}:{}),by:{pid:r.pid,n:r.disp,av:r.av}});

// removes everything an account has in the gallery (used when the account is deleted)
export async function gwipe(db,uid){await ginit(db);const mine='SELECT id FROM g_cr WHERE uid=?1';
 await db.batch([['UPDATE g_cr SET likes=likes-1 WHERE id IN (SELECT cid FROM g_lk WHERE uid=?1)'],['UPDATE g_cr SET bms=bms-1 WHERE id IN (SELECT cid FROM g_bm WHERE uid=?1)'],['UPDATE g_cr SET cms=MAX(0,cms-(SELECT COUNT(*) FROM g_cm m WHERE m.cid=g_cr.id AND m.uid=?1 AND m.hide=0)) WHERE id IN (SELECT cid FROM g_cm WHERE uid=?1)'],
  ...['g_lk','g_bm','g_cm','g_dt','g_ar'].map(t=>[`DELETE FROM ${t} WHERE cid IN (${mine})`]),['DELETE FROM g_im WHERE uid=?1'],...['g_lk','g_bm','g_dl','g_cm','g_rp'].map(t=>[`DELETE FROM ${t} WHERE uid=?1`]),['DELETE FROM g_fo WHERE uid=?1 OR who=?1'],['DELETE FROM g_bl WHERE uid=?1 OR who=?1'],['DELETE FROM g_cr WHERE uid=?1'],['DELETE FROM g_prof WHERE uid=?1']].map(([q])=>db.prepare(q).bind(uid)))}

// ---- routes -----------------------------------------------------------------------------------------------------------------------------
export async function gallery(at,req,url,db,X){const{J,bad,over,rnd,user,ip,env,H}=X,now=Date.now(),Q=k=>url.searchParams.get(k)||'',get=at.startsWith('GET ');at=at.replace(' g/',' ');
 const one=(q,...a)=>db.prepare(q).bind(...a).first(),all=async(q,...a)=>(await db.prepare(q).bind(...a).all()).results||[],run=(q,...a)=>db.prepare(q).bind(...a).run(),st=(q,...a)=>db.prepare(q).bind(...a);
 // pictures: a key never changes its picture, so browsers may keep it
 if(get&&at.startsWith('GET im/')){const k=at.slice(7).replace(/\.jpg$/,'');if(!/^[0-9a-f]{32}$/.test(k))return bad('gone',404);await ginit(db);const r=await one('SELECT d FROM g_im WHERE k=?',k);if(!r)return bad('gone',404);
  return new Response(b64(r.d),{headers:{'content-type':'image/jpeg','cache-control':'public, max-age=2592000, immutable','access-control-allow-origin':'*','x-content-type-options':'nosniff','content-security-policy':"default-src 'none'; sandbox",'cross-origin-resource-policy':'cross-origin'}})}
 await ginit(db);
 const u=await user(db,req),uid=u?u.id:0,mods=String(env.GALLERY_MODS||'').toLowerCase().split(/[\s,]+/).filter(Boolean),mod=!!u&&mods.includes(u.name);
 const sees=`(${SEEN}${mod?' OR 1=1':''})`;
 const list=async(w,a,ord,p)=>{const L=await all(`SELECT ${COLS} ${FROM} WHERE ${sees} AND ${NOBL} AND ?2>0 ${w} ORDER BY ${ord} LIMIT ${PG+1} OFFSET ${p*PG}`,uid,now,...a);return{L:L.slice(0,PG).map(card),more:L.length>PG}};
 if(get){
  if(at=='GET me'){const P=u&&await one('SELECT * FROM g_prof WHERE uid=?',uid),n=u?await one('SELECT (SELECT COUNT(*) FROM g_dl d JOIN g_cr c ON c.id=d.cid WHERE d.uid=?1 AND d.off=0 AND c.v>d.v AND c.hide=0) up',uid):{up:0};return J({ok:1,in:u?1:0,mod:mod?1:0,up:n.up,prof:P?{pid:P.pid,n:P.disp,bio:P.bio,av:P.av,ban:P.ban?1:0}:null})}
  if(at=='GET home'){const top=(w)=>st(`SELECT ${COLS} ${FROM} WHERE c.hide=0 AND p.ban=0 AND ${NOBL} AND ?2>0 ${w} LIMIT 10`,uid,now);
   const ks=Object.keys(CAT),R=await db.batch([top(`ORDER BY ${POP} DESC,c.made DESC`),top(`ORDER BY c.made DESC`),...ks.map(k=>top(`AND c.cat='${k}' ORDER BY ${POP} DESC,c.made DESC`))]),G=i=>(R[i].results||[]).map(card);
   return J({ok:1,top:G(0),new:G(1),cats:Object.fromEntries(ks.map((k,i)=>[k,G(i+2)]))})}
  if(at=='GET list'){const w=[],a=[],add=(s,v)=>{a.push(v);w.push(s.replace('?','?'+(a.length+2)))},cat=Q('cat'),p=Math.min(200,Math.max(0,parseInt(Q('p'))||0)),by=Q('by');
   if(CAT[cat])add('c.cat=?',cat);if(CAT[cat]&&CAT[cat].includes(Q('typ')))add('c.typ=?',Q('typ'));if(Q('mode')=='d'||Q('mode')=='s')add('c.mode=?',Q('mode'));if(Q('pid'))add('p.pid=?',Q('pid').slice(0,40));
   if(Q('fo')){if(!u)return bad('auth',401);w.push('c.uid IN (SELECT who FROM g_fo WHERE uid=?1)')}if(Q('mine')){if(!u)return bad('auth',401);w.push('c.uid=?1')}
   const q=txt(Q('q'),40).toLowerCase();if(q)add(by=='name'?'instr(lower(c.name),?)>0':by=='by'?'instr(p.dk,?)>0':by=='grp'?'instr(lower(c.grp),?)>0':by=='tag'?'instr(c.tags,?)>0':'(instr(c.q,?)>0 OR instr(p.dk,?'+(a.length+3)+')>0)',by=='tag'?q.replace(/^#/,''):q);
   const o={pop:`${POP} DESC,c.made DESC`,new:'c.made DESC',like:'c.likes DESC,c.made DESC',dl:'c.dls DESC,c.made DESC',upd:'c.upd DESC'}[Q('sort')]||`${POP} DESC,c.made DESC`;
   return J({ok:1,...await list(w.map(x=>'AND '+x).join(' '),a,o,p)})}
  if(at=='GET c'){const id=Q('id');if(!isId(id))return bad('gone',404);const r=await one(`SELECT ${COLS},c.descr,c.meta,c.fmt,c.uid,p.ban,(SELECT COUNT(*) FROM g_cr z WHERE z.uid=c.uid AND z.hide=0) pn,(SELECT COUNT(*) FROM g_fo WHERE who=c.uid) pf,EXISTS(SELECT 1 FROM g_fo WHERE uid=?1 AND who=c.uid) fo,EXISTS(SELECT 1 FROM g_bl WHERE uid=?1 AND who=c.uid) bl,(SELECT au FROM g_ar WHERE cid=c.id) ar,(SELECT v FROM g_dl WHERE cid=c.id AND uid=?1 AND off=0) dv,(SELECT col FROM g_bm WHERE cid=c.id AND uid=?1) col ${FROM} WHERE c.id=?2`,uid,id);
   if(!r||((r.hide||r.ban)&&r.uid!=uid&&!mod))return bad('gone',404);const V=await all('SELECT v,note,at FROM g_dt WHERE cid=? ORDER BY v DESC LIMIT 20',id);
   return J({ok:1,c:{...card(r),descr:r.descr,meta:jp(r.meta,{}),imgs:jp(r.imgs,[]),fmt:r.fmt,mine:r.uid==uid?1:0,bl:r.bl?1:0,dv:r.dv||0,col:r.col||'',vs:V,...(r.ar==null?{}:{ar:1,au:r.ar}),by:{pid:r.pid,n:r.disp,av:r.av,cr:r.pn,fo:r.pf,on:r.fo?1:0}}})}
  // the archive of a group showcase: to be read on its pages, there is no download
  if(at=='GET arc'){const id=Q('id');if(!isId(id))return bad('gone',404);const r=await one('SELECT a.d,c.uid,c.hide,p.ban FROM g_ar a JOIN g_cr c ON c.id=a.cid JOIN g_prof p ON p.uid=c.uid WHERE a.cid=?',id);if(!r||((r.hide||r.ban)&&r.uid!=uid&&!mod))return bad('gone',404);return J({ok:1,a:jp(r.d,null)})}
  if(at=='GET cm'){const id=Q('id'),p=Math.min(100,Math.max(0,parseInt(Q('p'))||0));if(!isId(id))return bad('gone',404);const c=await one('SELECT uid FROM g_cr WHERE id=?',id);if(!c)return bad('gone',404);
   const L=await all(`SELECT m.id,m.t,m.at,m.uid,m.hide,p.pid,p.disp,p.av FROM g_cm m JOIN g_prof p ON p.uid=m.uid WHERE m.cid=?2 AND (m.hide=0 AND p.ban=0 OR m.uid=?1${mod?' OR 1=1':''}) AND NOT EXISTS(SELECT 1 FROM g_bl WHERE uid=?1 AND who=m.uid) ORDER BY m.id DESC LIMIT 31 OFFSET ${p*30}`,uid,id);
   return J({ok:1,more:L.length>30,L:L.slice(0,30).map(m=>({id:m.id,t:m.t,at:m.at,hide:m.hide?1:0,mine:m.uid==uid?1:0,del:uid&&(m.uid==uid||c.uid==uid||mod)?1:0,own:m.uid==c.uid?1:0,by:{pid:m.pid,n:m.disp,av:m.av}}))})}
  if(at=='GET prof'){const r=await one(`SELECT p.*,(SELECT COUNT(*) FROM g_cr WHERE uid=p.uid AND hide=0) n,(SELECT COUNT(*) FROM g_fo WHERE who=p.uid) fo,(SELECT COALESCE(SUM(dls),0) FROM g_cr WHERE uid=p.uid AND hide=0) dls,(SELECT COALESCE(SUM(likes),0) FROM g_cr WHERE uid=p.uid AND hide=0) likes,EXISTS(SELECT 1 FROM g_fo WHERE uid=?1 AND who=p.uid) oni,EXISTS(SELECT 1 FROM g_bl WHERE uid=?1 AND who=p.uid) bl FROM g_prof p WHERE p.pid=?2`,uid,Q('pid'));
   if(!r||(r.ban&&r.uid!=uid&&!mod))return bad('gone',404);const C=await all('SELECT cat,COUNT(*) n FROM g_cr WHERE uid=? AND hide=0 GROUP BY cat',r.uid);
   return J({ok:1,p:{pid:r.pid,n:r.disp,bio:r.bio,av:r.av,at:r.made,cr:r.n,fo:r.fo,dls:r.dls,likes:r.likes,on:r.oni?1:0,bl:r.bl?1:0,me:r.uid==uid?1:0,ban:r.ban?1:0,cats:Object.fromEntries(C.map(x=>[x.cat,x.n]))}})}
  if(!u)return bad('auth',401);
  if(at=='GET arcs')return J({ok:1,L:await all('SELECT a.cid id,a.fp,a.h,a.day,a.au,a.at,c.hide FROM g_ar a JOIN g_cr c ON c.id=a.cid WHERE a.uid=? ORDER BY a.at DESC LIMIT 60',uid)});
  if(at=='GET lib'){const[D,B,F,K]=await db.batch([st(`SELECT d.cid,d.v dv,d.at dat,d.nm,d.cat dcat,${COLS} FROM g_dl d LEFT JOIN g_cr c ON c.id=d.cid AND c.hide=0 LEFT JOIN g_prof p ON p.uid=c.uid WHERE d.uid=?1 AND d.off=0 ORDER BY d.at DESC LIMIT 300`,uid),st(`SELECT b.col,b.at bat,${COLS} FROM g_bm b JOIN g_cr c ON c.id=b.cid JOIN g_prof p ON p.uid=c.uid WHERE b.uid=?1 AND c.hide=0 AND p.ban=0 ORDER BY b.at DESC LIMIT 300`,uid),
    st('SELECT p.pid,p.disp,p.av,(SELECT COUNT(*) FROM g_cr WHERE uid=p.uid AND hide=0) n,(SELECT COUNT(*) FROM g_fo WHERE who=p.uid) fo FROM g_fo f JOIN g_prof p ON p.uid=f.who WHERE f.uid=? AND p.ban=0 ORDER BY f.at DESC LIMIT 200',uid),st('SELECT p.pid,p.disp,p.av FROM g_bl b JOIN g_prof p ON p.uid=b.who WHERE b.uid=? LIMIT 200',uid)]);
   return J({ok:1,dl:D.results.map(r=>({id:r.cid,v:r.dv,at:r.dat,nm:r.nm,cat:r.dcat,c:r.id?card(r):null})),bm:B.results.map(r=>({...card(r),col:r.col})),fo:F.results.map(r=>({pid:r.pid,n:r.disp,av:r.av,cr:r.n,fo:r.fo})),bl:K.results.map(r=>({pid:r.pid,n:r.disp,av:r.av}))})}
  if(at=='GET mod'){if(!mod)return bad('path',404);const L=await all(`SELECT k,ref,COUNT(*) n,MAX(at) at,GROUP_CONCAT(why) why,GROUP_CONCAT(t,' / ') t FROM g_rp WHERE ok=0 GROUP BY k,ref ORDER BY n DESC,at DESC LIMIT 60`),O=[];for(const r of L.slice(0,40)){const z=r.k=='c'?await one('SELECT c.name t,c.id cid,c.hide,p.disp,p.pid FROM g_cr c JOIN g_prof p ON p.uid=c.uid WHERE c.id=?',r.ref):await one('SELECT m.t,m.cid,m.hide,p.disp,p.pid FROM g_cm m JOIN g_prof p ON p.uid=m.uid WHERE m.id=?',+r.ref);if(z)O.push({k:r.k,ref:r.ref,n:r.n,why:[...new Set(r.why.split(','))],note:String(r.t||'').slice(0,300),t:z.t,cid:z.cid,hide:z.hide?1:0,by:{pid:z.pid,n:z.disp}})}return J({ok:1,L:O})}
  return bad('path',404)}
 if(!u)return bad('auth',401);
 const P=await one('SELECT * FROM g_prof WHERE uid=?',uid);if(P&&P.ban)return bad('ban',403);
 if(at=='PUT im'){if(+(req.headers.get('content-length')||0)>IMG)return bad('big',413);if(await over(db,'gi|'+uid,400,DAY))return bad('many',429);const d=await req.text();if(!d||d.length>IMG||d.length%4||!/^[A-Za-z0-9+/]+={0,2}$/.test(d))return bad('img');let ok=null;try{ok=jpeg(b64(d))}catch(e){}if(!ok)return bad('img');
  const k=rnd(16);await db.batch([st("DELETE FROM g_im WHERE cid='' AND at<?",now-DAY),st("INSERT INTO g_im(k,uid,cid,at,d) VALUES(?,?,'',?,?)",k,uid,now,d)]);return J({ok:1,k})}
 let B={};try{if(+(req.headers.get('content-length')||0)>DATA)return bad('big',413);const t=await req.text();if(t.length>(at=='POST pub'||at=='POST arc'?DATA:6000))return bad('big',413);B=JSON.parse(t)||{}}catch(e){return bad('data')}
 const lim=async(k,n,ms)=>over(db,k+'|'+uid,n,ms),id=isId(B.id)?B.id:'';
 if(at=='POST prof'){const n=txt(B.n,24),bio=txt(B.bio,200,1),e=badTx(n,bio);if(n.length<2)return bad('pname');if(e)return bad(e);if(await lim('gp',20,DAY))return bad('many',429);const dk=n.toLowerCase();
  if(dk==u.name)return bad('pnlogin');                       // the public name must not give the login name away
  let av=P?P.av:'';if(B.av!==undefined){if(B.av==='')av='';else{const r=/^[0-9a-f]{32}$/.test(B.av||'')&&await one('SELECT k FROM g_im WHERE k=? AND uid=?',B.av,uid);if(!r)return bad('img');av=B.av}}
  const pid=P?P.pid:rnd(8),T=[st('INSERT INTO g_prof(uid,pid,disp,dk,bio,av,made) VALUES(?1,?2,?3,?4,?5,?6,?7) ON CONFLICT(uid) DO UPDATE SET disp=?3,dk=?4,bio=?5,av=?6',uid,pid,n,dk,bio,av,now)];if(av&&(!P||av!=P.av)){T.push(st("UPDATE g_im SET cid=? WHERE k=? AND uid=?",'p'+uid,av,uid),st('DELETE FROM g_im WHERE cid=? AND k<>?','p'+uid,av))}await db.batch(T);return J({ok:1,prof:{pid,n,bio,av,ban:0}})}
 if(at=='POST like'||at=='POST bm'){const bm=at=='POST bm',t=bm?'g_bm':'g_lk',col=bm?'bms':'likes';if(!id)return bad('gone',404);if(await lim('ga',600,HR))return bad('many',429);const c=await one('SELECT uid,hide FROM g_cr WHERE id=?',id);if(!c||(c.hide&&B.on))return bad('gone',404);if(!bm&&c.uid==uid)return bad('own');
  await db.batch([B.on?bm?st('INSERT INTO g_bm(cid,uid,col,at) VALUES(?1,?2,?3,?4) ON CONFLICT(cid,uid) DO UPDATE SET col=?3',id,uid,txt(B.col,30),now):st('INSERT OR IGNORE INTO g_lk(cid,uid) VALUES(?,?)',id,uid):st(`DELETE FROM ${t} WHERE cid=? AND uid=?`,id,uid),st(`UPDATE g_cr SET ${col}=(SELECT COUNT(*) FROM ${t} WHERE cid=?1) WHERE id=?1`,id)]);const r=await one(`SELECT ${col} n FROM g_cr WHERE id=?`,id);return J({ok:1,n:r.n,on:B.on?1:0})}
 if(at=='POST fo'||at=='POST bl'){const w=await one('SELECT uid FROM g_prof WHERE pid=?',String(B.pid||''));if(!w)return bad('gone',404);if(w.uid==uid)return bad('own');if(await lim('gf',120,HR))return bad('many',429);
  if(at=='POST bl'){await db.batch(B.on?[st('INSERT OR IGNORE INTO g_bl(uid,who) VALUES(?,?)',uid,w.uid),st('DELETE FROM g_fo WHERE (uid=?1 AND who=?2) OR (uid=?2 AND who=?1)',uid,w.uid)]:[st('DELETE FROM g_bl WHERE uid=? AND who=?',uid,w.uid)]);return J({ok:1,on:B.on?1:0})}
  if(B.on&&await one('SELECT 1 a FROM g_bl WHERE uid=? AND who=?',w.uid,uid))return bad('blocked',403);await (B.on?run('INSERT OR IGNORE INTO g_fo(uid,who,at) VALUES(?,?,?)',uid,w.uid,now):run('DELETE FROM g_fo WHERE uid=? AND who=?',uid,w.uid));return J({ok:1,on:B.on?1:0})}
 if(at=='POST rp'){const k=B.k=='m'?'m':'c',ref=k=='c'?id:String(Math.abs(B.ref|0)),why=WHY.includes(B.why)?B.why:'other';if(await lim('gr',30,DAY))return bad('many',429);const z=k=='c'?id&&await one('SELECT uid,hide FROM g_cr WHERE id=?',id):await one('SELECT uid,hide FROM g_cm WHERE id=?',+ref);if(!z)return bad('gone',404);if(z.uid==uid)return bad('own');
  await run('INSERT OR IGNORE INTO g_rp(k,ref,uid,ip,why,t,at) VALUES(?,?,?,?,?,?,?)',k,ref,uid,ip,why,txt(B.t,200),now);
  // enough different people on different connections: hidden until a moderator looks at it. Reports a moderator dismissed no longer count.
  const n=await one('SELECT COUNT(DISTINCT ip) n FROM g_rp WHERE k=? AND ref=? AND ok=0',k,ref);if(n.n>=RPN&&!z.hide){if(k=='c')await run('UPDATE g_cr SET hide=1 WHERE id=?',ref);else await db.batch([st('UPDATE g_cm SET hide=1 WHERE id=?',+ref),st('UPDATE g_cr SET cms=(SELECT COUNT(*) FROM g_cm WHERE cid=g_cr.id AND hide=0) WHERE id=(SELECT cid FROM g_cm WHERE id=?)',+ref)])}return J({ok:1})}
 if(at=='POST mod'){if(!mod)return bad('path',404);const k=B.k=='m'?'m':'c',ref=String(B.ref||''),act=B.act,o=k=='c'?await one('SELECT uid FROM g_cr WHERE id=?',ref):await one('SELECT uid FROM g_cm WHERE id=?',+ref);if(!o)return bad('gone',404);
  if(act=='ok'||act=='hide'){await db.batch([st(`UPDATE ${k=='c'?'g_cr':'g_cm'} SET hide=? WHERE id=?`,act=='hide'?2:0,k=='c'?ref:+ref),st('UPDATE g_rp SET ok=1 WHERE k=? AND ref=?',k,ref),...(k=='m'?[st('UPDATE g_cr SET cms=(SELECT COUNT(*) FROM g_cm WHERE cid=g_cr.id AND hide=0) WHERE id=(SELECT cid FROM g_cm WHERE id=?)',+ref)]:[])]);return J({ok:1})}
  if(act=='ban'&&o.uid!=uid){await run('UPDATE g_prof SET ban=? WHERE uid=?',B.on?1:0,o.uid);return J({ok:1})}return bad('data')}
 if(at=='POST unlib'){if(!id)return bad('gone',404);await run('UPDATE g_dl SET off=1 WHERE cid=? AND uid=?',id,uid);return J({ok:1})}
 if(at=='POST del'){const c=id&&await one('SELECT uid FROM g_cr WHERE id=?',id);if(!c||c.uid!=uid)return bad('gone',404);await db.batch([...['g_lk','g_bm','g_cm','g_dt','g_ar','g_im'].map(t=>st(`DELETE FROM ${t} WHERE cid=?`,id)),st("DELETE FROM g_rp WHERE k='c' AND ref=?",id),st('DELETE FROM g_cr WHERE id=?',id)]);return J({ok:1})}
 if(at=='POST get'){const c=id&&await one('SELECT * FROM g_cr WHERE id=?',id);if(!c||(c.hide&&c.uid!=uid))return bad('gone',404);if(c.mode!='d'||!DL.has(c.cat))return bad('nodl',403);if(await lim('gd',200,DAY))return bad('many',429);const d=await one('SELECT d FROM g_dt WHERE cid=? AND v=?',id,c.v);if(!d||!d.d)return bad('gone',404);
  // a download counts once per player, and not for the creator
  await db.batch([st('INSERT INTO g_dl(cid,uid,v,at,nm,cat) VALUES(?1,?2,?3,?4,?5,?6) ON CONFLICT(cid,uid) DO UPDATE SET v=?3,at=?4,nm=?5,off=0',id,uid,c.v,now,c.name,c.cat),st('UPDATE g_cr SET dls=(SELECT COUNT(*) FROM g_dl WHERE cid=?1 AND uid<>g_cr.uid) WHERE id=?1',id)]);return J({ok:1,v:c.v,name:c.name,d:d.d})}
 // from here on other people read what is written: a creator name is needed
 if(!P)return bad('prof',403);
 if(at=='POST cm'){const t=txt(B.t,300,1),e=badTx(t);if(!t)return bad('data');if(e)return bad(e);const c=id&&await one('SELECT uid,hide FROM g_cr WHERE id=?',id);if(!c||c.hide)return bad('gone',404);if(await one('SELECT 1 a FROM g_bl WHERE uid=? AND who=?',c.uid,uid))return bad('blocked',403);
  if(await lim('gc',8,6e5)||await lim('gC',80,DAY))return bad('many',429);if(await one('SELECT 1 a FROM g_cm WHERE uid=? AND t=? AND at>?',uid,t,now-DAY))return bad('same');
  await db.batch([st('INSERT INTO g_cm(cid,uid,t,at) VALUES(?,?,?,?)',id,uid,t,now),st('UPDATE g_cr SET cms=(SELECT COUNT(*) FROM g_cm WHERE cid=?1 AND hide=0) WHERE id=?1',id)]);return J({ok:1})}
 if(at=='POST cmdel'){const m=await one('SELECT m.cid,m.uid,c.uid o FROM g_cm m JOIN g_cr c ON c.id=m.cid WHERE m.id=?',B.ref|0);if(!m||(m.uid!=uid&&m.o!=uid&&!mod))return bad('gone',404);await db.batch([st('DELETE FROM g_cm WHERE id=?',B.ref|0),st('UPDATE g_cr SET cms=(SELECT COUNT(*) FROM g_cm WHERE cid=?1 AND hide=0) WHERE id=?1',m.cid)]);return J({ok:1})}
 const setIm=(cid,im)=>[st(`UPDATE g_im SET cid=? WHERE uid=? AND k IN (${im.map(()=>'?').join()})`,cid,uid,...im),st(`DELETE FROM g_im WHERE cid=? AND k NOT IN (${im.map(()=>'?').join()})`,cid,...im)];
 const setAr=(cid,a)=>st('INSERT INTO g_ar(cid,uid,fp,h,day,au,at,d) VALUES(?1,?2,?3,?4,?5,1,?6,?7) ON CONFLICT(cid) DO UPDATE SET fp=?3,h=?4,day=?5,at=?6,d=?7',cid,uid,a.fp,a.h,a.day,now,JSON.stringify(a));
 const badT=r=>J({err:r[0],w:r[1].slice(0,100)},400);
 // the game sends newer records of a group that is already published; name and description stay as the creator wrote them
 if(at=='POST arc'){const old=id?await one('SELECT c.uid,c.hide,c.meta FROM g_cr c JOIN g_ar a ON a.cid=c.id WHERE c.id=?',id):null;if(!old||old.uid!=uid)return bad('gone',404);
  if(B.au!==undefined){await run('UPDATE g_ar SET au=? WHERE cid=?',B.au?1:0,id);return J({ok:1,au:B.au?1:0})}if(old.hide)return bad('hidden',403);
  const im=Array.isArray(B.imgs)?[...new Set(B.imgs)]:[];if(!im.length||im.length>GIM||!im.every(k=>/^[0-9a-f]{32}$/.test(k)))return bad('noimg');const e=checkArc(B.arc,im);if(e)return bad(e);const w=arcTx(B.arc);if(w)return badT(w);
  const own=await all(`SELECT k FROM g_im WHERE uid=? AND (cid='' OR cid=?) AND k IN (${im.map(()=>'?').join()})`,uid,id,...im);if(own.length!=im.length)return bad('img');if(await lim('gu',60,DAY))return bad('many',429);
  const m=cleanMeta(B.meta),o=jp(old.meta,{});if(badTx(...metaTx(m)))return bad('words');if(o.concept)m.concept=o.concept;await db.batch([st('UPDATE g_cr SET imgs=?,meta=?,upd=? WHERE id=?',JSON.stringify(im),JSON.stringify(m),now,id),setAr(id,B.arc),...setIm(id,im)]);return J({ok:1,id})}
 if(at=='POST pub'){const old=id?await one('SELECT * FROM g_cr WHERE id=?',id):null;if(B.id&&(!old||old.uid!=uid))return bad('gone',404);if(old&&old.hide)return bad('hidden',403);
  const cat=old?old.cat:B.cat,typ=old?old.typ:B.typ;if(!Object.prototype.hasOwnProperty.call(CAT,String(cat))||!CAT[cat].includes(typ))return bad('data');
  const name=txt(B.name,80),descr=txt(B.descr,1000,1),grp=txt(B.grp,60),note=txt(B.note,120),tags=[...new Set((Array.isArray(B.tags)?B.tags:[]).slice(0,20).map(t=>txt(t,24).toLowerCase().replace(/[#,]/g,'').trim()).filter(Boolean))].slice(0,10),meta=cleanMeta(B.meta);
  if(name.length<2)return bad('name0');const e=badTx(name,descr,grp,note,...tags,...metaTx(meta));if(e)return bad(e);
  const arc=cat=='group'&&B.arc?B.arc:null,har=!!(old&&cat=='group'&&!arc&&await one('SELECT cid FROM g_ar WHERE cid=?',id)),im=har?jp(old.imgs,[]):Array.isArray(B.imgs)?[...new Set(B.imgs)]:[],
   // a Stage also has a picture per song; those are named in its setlist
   sp=new Set();(meta.set||[]).forEach(x=>{if(!x.p)return;if(cat=='stage'&&im.includes(x.p))sp.add(x.p);else delete x.p});if(!im.length||im.length>(arc||har?GIM:GIM-3)||!(arc||har)&&im.filter(k=>!sp.has(k)).length>7||!im.every(k=>/^[0-9a-f]{32}$/.test(k)))return bad('noimg');
  const own=await all(`SELECT k FROM g_im WHERE uid=? AND (cid='' OR cid=?) AND k IN (${im.map(()=>'?').join()})`,uid,id||'-',...im);if(own.length!=im.length)return bad('img');
  if(arc){const e=checkArc(arc,im);if(e)return bad(e);const w=arcTx(arc);if(w)return badT(w);if(await one('SELECT 1 a FROM g_ar WHERE uid=? AND fp=? AND cid<>?',uid,arc.fp,id||'-'))return bad('dupg',409);if(!old&&(await one("SELECT COUNT(*) n FROM g_cr WHERE uid=? AND cat='group'",uid)).n>=GMAX)return bad('quota')}
  const mode=B.mode=='d'?'d':'s';if(mode=='d'&&!DL.has(cat))return bad('nodl');let d='',fmt=1;
  if(mode=='d'){if(B.pack){const o=typeof B.pack=='string'?jp(B.pack,null):B.pack,r=checkPack(cat,typ,o);if(r)return bad(r);d=JSON.stringify(o);fmt=o.fmt;if(d.length>DATA-50000)return bad('big',413);
    // free text inside the package is read by players too
    const tx=[];const walk=v=>{if(typeof v=='string'){if(v.length>3&&/[^\w#.\-]/.test(v)||/^[a-z]{3,}$/i.test(v))tx.push(v)}else if(v&&typeof v=='object')Object.values(v).forEach(walk)};if(cat=='cover')o.d.layers.forEach(l=>l.t=='x'&&tx.push(l.txt));else if(cat=='stage'){tx.push(o.d.name);[...o.d.items,...(o.d.enc.items||[]),...o.d.un].forEach(i=>tx.push(i.t,i.name,i.desc,i.n,i.d))}else if(cat=='costume'){[...(o.d.ds||[]),...(o.d.cz||[])].forEach(x=>{tx.push(x.name);walk(x.p.TX||{})})}const r2=badTx(...tx.filter(x=>typeof x=='string'));if(r2)return bad(r2)}
   else if(!old||old.mode!='d')return bad('pack')}
  if(await lim(old?'gu':'gn',old?60:15,DAY))return bad('many',429);const q=[name,grp,...tags].join(' ').toLowerCase();
  if(old){const cur=mode=='d'?await one('SELECT d FROM g_dt WHERE cid=? AND v=?',id,old.v):null,nd=mode=='d'&&d&&(!cur||cur.d!=d),v=nd?old.v+1:old.v;
   await db.batch([st('UPDATE g_cr SET mode=?,name=?,descr=?,grp=?,tags=?,meta=?,imgs=?,q=?,v=?,fmt=?,upd=? WHERE id=?',mode,name,descr,grp,JSON.stringify(tags),JSON.stringify(meta),JSON.stringify(im),q,v,d?fmt:old.fmt,now,id),
    ...(nd?[st('INSERT OR REPLACE INTO g_dt(cid,v,d,note,at) VALUES(?,?,?,?,?)',id,v,d,note,now),st("UPDATE g_dt SET d='' WHERE cid=? AND v<?",id,v)]:[]),...(mode=='s'?[st("UPDATE g_dt SET d='' WHERE cid=?",id)]:[]),
    ...setIm(id,im),...(arc?[setAr(id,arc)]:[])]);return J({ok:1,id,v})}
  const n=await one('SELECT COUNT(*) n FROM g_cr WHERE uid=?',uid);if(n.n>=150)return bad('quota');
  // the same package published twice is a slip, not a second creation
  if(d&&await one('SELECT 1 a FROM g_dt t JOIN g_cr c ON c.id=t.cid AND c.v=t.v WHERE c.uid=? AND t.d=?',uid,d))return bad('dup',409);
  const nid=rnd(10);await db.batch([st('INSERT INTO g_cr(id,uid,cat,typ,mode,name,descr,grp,tags,meta,imgs,q,v,fmt,made,upd) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,1,?,?,?)',nid,uid,cat,typ,mode,name,descr,grp,JSON.stringify(tags),JSON.stringify(meta),JSON.stringify(im),q,fmt,now,now),st('INSERT INTO g_dt(cid,v,d,note,at) VALUES(?,1,?,?,?)',nid,d,'',now),st(`UPDATE g_im SET cid=? WHERE uid=? AND k IN (${im.map(()=>'?').join()})`,nid,uid,...im),...(arc?[setAr(nid,arc)]:[])]);return J({ok:1,id:nid,v:1})}
 return bad('path',404)}
