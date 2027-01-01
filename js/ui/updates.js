// =====================================================================================
//  Updates & contact
//  · One announcement each time the player enters the game (once per page load, on the title screen).
//  · Management & Settings › Updates: contact link and the list of recent updates.
//  To post a new announcement: change UPD_NEWS. To add to the list: put an entry first in UPD_LOG.
// =====================================================================================
const UPD_FB='https://www.facebook.com/share/1KJEF9VA81/';
const updT=(en,th)=>UIP.lang=='th'?th:en;
const UPD_NEWS={t:['The game now has a Facebook page!','เกมมีเพจ Facebook แล้ว!'],d:['Report a bug or suggest a game system by messaging the page.','พบบัค หรืออยากเสนอระบบเกมใหม่ ๆ ติดต่อได้ทางเพจเลย']};
const UPD_LOG=[
 ['2027-01-01',['Facebook page opened','เปิดเพจ Facebook'],[
  ['Contact us there about bugs and ideas for the game.','ติดต่อเรื่องบัคและข้อเสนอระบบเกมได้ที่เพจ'],
  ['Updates are now listed on this page.','ดูรายการอัปเดตได้ที่หน้านี้']]],
 ['2027-01-01',['New look and Costume Studio','โฉมใหม่และสตูดิโอชุด'],[
  ['Pastel flower colours and a sakura pink logo.','ปรับสีเกมเป็นพาสเทลดอกไม้ และโลโก้สีชมพูซากุระ'],
  ['Garment parts are filed in their own categories, so you can mix them freely.','แยกชิ้นส่วนเสื้อผ้าลงหมวดต่าง ๆ เลือกผสมกันเองได้'],
  ['Fixed Theater pages that failed in long saves.','แก้หน้าเธียเตอร์ที่เปิดไม่ได้ในเซฟที่เล่นมานาน']]],
 ['2027-01-01',['Gallery','แกลเลอรี'],[
  ['Share groups, members, costumes and covers with other players.','แบ่งปันวง เมมเบอร์ ชุด และปกซีดีกับผู้เล่นคนอื่น'],
  ['New CD jacket template, poses and a unique face generator.','เพิ่มเทมเพลตปกซีดี ท่าโพส และระบบสุ่มหน้าตาไม่ซ้ำ']]],
 ['2026-12-31',['Accounts and online save','บัญชีและเซฟออนไลน์'],[
  ['Save online and continue on another device.','เซฟออนไลน์ แล้วเล่นต่อในเครื่องอื่นได้'],
  ['New main menu, song picker by team and search for old saves.','หน้าหลักใหม่ เลือกเพลงตามทีมได้ และค้นหาเซฟเก่าได้']]]];
const updFb=c=>`<a class="b p updfb ${c||''}" href="${UPD_FB}" target="_blank" rel="noopener noreferrer">${updT('Open the Facebook page','ไปที่เพจ Facebook')}</a>`;
const updDate=d=>{try{return new Date(d+'T00:00:00').toLocaleDateString(UIP.lang=='th'?'th-TH-u-ca-gregory':'en-GB',{day:'numeric',month:'short',year:'numeric'})}catch(e){return d}};
function updGo(){ui.mod=null;goView('updates')}
V.updates=function(){return`<div data-notr><h2 class="ht">${updT('Updates','อัปเดต')}</h2><div class="c"><h3>${updT('Contact us','ติดต่อเรา')}</h3><p>${updT(...UPD_NEWS.d)}</p><div class="row">${updFb()}</div></div>${UPD_LOG.map(([d,t,L])=>`<div class="c"><h3>${updT(...t)}</h3><p class="st">${updDate(d)}</p><ul class="updl">${L.map(x=>`<li>${updT(...x)}</li>`).join('')}</ul></div>`).join('')}</div>`};
{const s=SECS.find(x=>x.k=='manage');if(s&&!s.v.some(x=>x[0]=='updates'))s.v.push(['updates','Updates']);I18N_TH['Updates']='อัปเดต'}
{const f=V.manage;V.manage=function(){return`<div class="c" data-notr><h3>${updT('Updates and contact','อัปเดตและติดต่อ')}</h3><p class="st">${updT(...UPD_NEWS.d)}</p><div class="row"><button class="b" onclick="updGo()">${updT('See updates','ดูอัปเดต')}</button>${updFb()}</div></div>`+f.apply(this,arguments)}}
// once per entry: shown over the title screen as soon as it is up
let UPD_SHOWN=0;
{const f=render;render=function(){try{if(!UPD_SHOWN&&ui.t&&!ui.mod&&SV.ready){UPD_SHOWN=1;ui.mod={t:'html',upd:1,h:`<div data-notr class="updn"><h2 class="ht">ประกาศอัปเดต · Update</h2><p><b>${UPD_NEWS.t[1]}</b></p><p>${UPD_NEWS.d[1]}</p><p class="st">${UPD_NEWS.t[0]} ${UPD_NEWS.d[0]}</p><div class="row"><a class="b p updfb" href="${UPD_FB}" target="_blank" rel="noopener noreferrer">ไปที่เพจ Facebook</a></div></div>`}}}catch(e){console.error(e)}return f.apply(this,arguments)}}
