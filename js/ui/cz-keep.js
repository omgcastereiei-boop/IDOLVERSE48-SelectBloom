// =====================================================================================
//  "Save to library": a button of its own beside Save in every costume editor.
//  Saved designs (keep:1) are independent copies: nothing removes them except the player's Delete.
// =====================================================================================
const CZK_T=(en,th)=>(typeof UIP!='undefined'&&UIP.lang=='th')?th:en;
{const f=czGridHtml;czGridHtml=function(){return f.apply(this,arguments).replace(/(<button class="b p" onclick="czSave\(\)">[^<]*<\/button>)/,`$1<button class="b czkeep" onclick="czKeepOpen()">${CZK_T('Save to library','เซฟชุดลงคลัง')}</button>`)}}
function czkName(n){n=String(n||'').slice(0,40);const L=czLib().ds,has=x=>L.some(d=>d.name==x);if(!has(n))return n;let i=2;while(has(`${n.slice(0,34)} (${i})`))i++;return`${n.slice(0,34)} (${i})`}
function czKeepOpen(){const E=ui.czE;if(!E||!E.p)return;let d=null;try{d=view=='costume'?czEditing():null}catch(e){}const m=get(E.mid)||czPrevMember(),n=czkName(d?d.name:m?CZK_T(`${m.name}'s costume`,`ชุดของ ${m.name}`):CZK_T('My costume','ชุดของฉัน'));
 ui.mod={t:'html',h:`<h2 class="ht">${CZK_T('Save to library','เซฟชุดลงคลัง')}</h2><p class="st">${CZK_T('A copy of this costume is kept in the Costume Library. It stays there until you delete it.','เก็บสำเนาชุดนี้ไว้ในคลังชุด จะอยู่ในคลังจนกว่าคุณจะลบเอง')}</p><div class="czkm">${csImg(E.p,84,m)}<label class="st">${CZK_T('Costume name','ชื่อชุด')}<input id="czkn" maxlength="40" value="${esc(n)}"></label></div><div class="row"><button class="b p" onclick="czKeepGo()">${CZK_T('Save to library','เซฟชุดลงคลัง')}</button><button class="b" onclick="ui.mod=null;render()">${CZK_T('Cancel','ยกเลิก')}</button></div>`};render()}
// written to the device at once, not only on the next day
function czkStore(){CS_SYT=0;try{SVA_AT=0;svAct()}catch(e){console.error(e)}}
function czKeepGo(){const E=ui.czE,el=document.getElementById('czkn'),n=cleanName(el?el.value:'');if(!E||!E.p)return;if(!n)return toast(CZK_T('Enter a name.','ใส่ชื่อชุดก่อน'),'err');const Z=czLib(),h=csHr(E.p),o=Z.ds.find(d=>d.keep&&d.p&&csHr(d.p)==h);
 if(o){ui.mod=null;toast(CZK_T(`This costume is already in the library as “${o.name}”.`,`ชุดนี้อยู่ในคลังแล้ว ชื่อ “${o.name}”`));return render()}
 const d={id:czId(),name:czkName(n),p:czClone(E.p),style:E.style||'',created:S.day,updated:S.day,keep:1};Z.ds.push(d);ui.csO=ui.csO||{};ui.csO.lib='kept';ui.mod=null;czkStore();toast(CZK_T(`“${d.name}” saved to the Costume Library.`,`เซฟ “${d.name}” ลงคลังชุดแล้ว`));render()}
function czKeepDel(id){const d=czD(id);if(!d)return;ask(CZK_T(`Delete “${d.name}” from the library?`,`ลบ “${d.name}” ออกจากคลังชุด?`),()=>{const Z=czLib();let used=false;const k=S.czLib;try{S.czLib=null;used=JSON.stringify(S).includes(`"${id}"`)}finally{S.czLib=k}
  if(used){delete d.keep;d.auto=1/* a song still refers to it: it leaves the saved list and goes away with that song */}else Z.ds=Z.ds.filter(x=>x!==d);
  if(!used&&ui.czE&&ui.czE.did==id){const n=Z.ds[0];Object.assign(ui.czE,{did:n?n.id:null,p:n?czClone(n.p):null,style:n?n.style||'':'',dirty:0})}czkStore();toast(CZK_T('Deleted from the library.','ลบออกจากคลังแล้ว'));render()},CZK_T('Delete','ลบ'))}
// first group of every library list
{const f=csGroups;csGroups=function(){const G=f.apply(this,arguments),K=czLib().ds.filter(d=>d&&d.p&&d.keep);if(!K.length)return G;const own=G.find(g=>g.key=='own');if(own)own.it=own.it.filter(e=>!e.d.keep);
 return[{key:'kept',kind:'own',gid:null,t:CZK_T('Saved to library','ชุดที่เซฟลงคลัง'),sub:CZK_T('Kept until you delete them','อยู่จนกว่าจะลบเอง'),rank:-1,it:K.slice().reverse().map(d=>({d,p:d.p,h:csH(d.p),c:0,o:0,n:0}))},...G.filter(g=>g.it.length)]}}
// automatic numbering of song costumes never renames a design the player named
{const f=plCzNum;plCzNum=function(){const K=czLib().ds.filter(d=>d&&d.keep).map(d=>[d,d.name]);try{return f.apply(this,arguments)}finally{K.forEach(([d,n])=>{d.name=n})}}}
