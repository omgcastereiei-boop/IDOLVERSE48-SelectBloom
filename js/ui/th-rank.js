// Theater › Ranking: members with the most Theater stage appearances (all saved performances, every group)
{const s=SECS.find(x=>x.k=='theater');if(s&&!s.v.some(v=>v[0]=='thrank'))s.v.splice(s.v.findIndex(v=>v[0]=='thhist')+1,0,['thrank','Ranking'])}
try{Object.assign(I18N_TH,{'Ranking':'อันดับ','Theater appearance ranking':'อันดับขึ้นสเตจเธียเตอร์มากที่สุด','Shows':'รอบ','Centers':'เซ็นเตอร์','All':'ทั้งหมด','Current members':'เมมเบอร์ปัจจุบัน','No Theater performances yet.':'ยังไม่มีรอบการแสดงเธียเตอร์'})}catch(e){}
V.thrank=function(){const T=thS(),N={},f=ui.thrf||'cur';(T.pf||[]).forEach(p=>(p.mem||[]).forEach(id=>{N[id]=(N[id]||0)+1}));
 let L=Object.entries(N).map(([id,n])=>({m:get(+id)||ctMem(+id),n})).filter(r=>r.m&&(f=='all'||isAct(r.m))).sort((a,b)=>b.n-a.n).slice(0,100);
 const tab=(k,l)=>`<button class="b s ${f==k?'p':''}" onclick="ui.thrf='${k}';render()">${l}</button>`;
 return`<h2 class="ht">Theater appearance ranking</h2><div class="row">${tab('cur','Current members')}${tab('all','All')}</div>
 <div class="c">${L.length?`<table class="cctab"><tr><th>#</th><th></th><th>Name</th><th>Shows</th></tr>${L.map((r,i)=>`<tr><td><b>${i+1}</b></td><td>${ptc(r.m,34)}</td><td>${esc(r.m.name)}<br><small class="st">${esc(gn(r.m.group)||'')}</small></td><td><b>${r.n.toLocaleString()}</b></td></tr>`).join('')}</table>`:'<p class="st">No Theater performances yet.</p>'}</div>`};
