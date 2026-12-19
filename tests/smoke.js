// Rauchtest für smaczneGO: node tests/smoke.js [http://localhost:8790/]
// Prüft alle Bereiche an mehreren Tagen auf Fehler, Überbreite und Kernfunktionen. Exit-Code 1 bei Problemen.
const {chromium}=require('playwright');const fs=require('fs'),os=require('os'),path=require('path');
const URL=process.argv[2]||'http://localhost:8790/';const fail=[];const ok=(c,m)=>{if(!c)fail.push(m)};
(async()=>{
const b=await chromium.launch();
for(const [w,date] of [[390,'2026-12-14T09:00:00'],[375,'2026-12-16T12:00:00'],[430,'2026-12-19T18:00:00']]){
  const ctx=await b.newContext({viewport:{width:w,height:844},acceptDownloads:true});const p=await ctx.newPage();
  p.on('pageerror',e=>fail.push(date+' pageerror '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/images\.pexels\.com/.test(m.text()))fail.push(date+' console '+m.text())});
  await p.clock.install({time:new Date(date)});await p.goto(URL);await p.waitForTimeout(900);
  ok(await p.locator('.heute').count()===1,date+' keine Heute-Karte');
  for(const t of['woche','prep','einkauf','rezepte','einst']){await p.click(`[data-act=tab][data-t=${t}]`);await p.waitForTimeout(150);
    const sw=await p.evaluate(()=>document.documentElement.scrollWidth);ok(sw<=w,`${date} ${t} zu breit (${sw})`)}
  await p.click('[data-act=tab][data-t=prep]');
  for(const v of['zeit','ger']){await p.click(`[data-act=pv][data-v=${v}]`);ok(await p.locator('#app .ck').count()>3,date+' Prep '+v+' leer')}
  await p.click('[data-act=tab][data-t=einkauf]');await p.click('[data-act=sv][data-v=markt]');ok(await p.locator('#app .cat').count()>0,date+' Einkauf nach Markt leer');
  {const sw=await p.evaluate(()=>document.documentElement.scrollWidth);ok(sw<=w,date+' Markt-Ansicht zu breit')}
  await p.click('[data-act=sv][data-v=kat]');
  await p.click('[data-act=tab][data-t=woche]');await p.click('[data-act=wk][data-d="1"]');await p.click('[data-act=gen]');
  ok(await p.locator('.day').count()===7,date+' nächste Woche kein Plan');
  const imgs=await p.locator('.slot img').evaluateAll(a=>a.filter(i=>i.complete&&i.naturalWidth===0).map(i=>i.src));ok(!imgs.filter(s=>!/pexels/.test(s)).length,date+' kaputte Bilder '+imgs);
  await ctx.close();
}
// Sicherung hin und zurück, Bewertung, Vorrat
const ctx=await b.newContext({viewport:{width:390,height:844},acceptDownloads:true});const p=await ctx.newPage();
p.on('pageerror',e=>fail.push('bk pageerror '+e.message));
await p.goto(URL);await p.waitForTimeout(900);
await p.click('[data-act=tab][data-t=rezepte]');await p.locator('.rc').first().click();await p.locator('#sheet .rb[data-v="1"]').first().click();await p.click('[data-act=close]');
await p.click('[data-act=tab][data-t=einkauf]');const n0=await p.locator('.srow').count();await p.locator('.srow .pan').first().click();ok(await p.locator('.srow').count()===n0-1,'Vorrat entfernt nichts');
await p.click('[data-act=tab][data-t=einst]');
const [dl]=await Promise.all([p.waitForEvent('download'),p.click('[data-act=bk]')]);const f=path.join(os.tmpdir(),'smaczneGO-bk-test.json');await dl.saveAs(f);
const j=JSON.parse(fs.readFileSync(f));ok(j.app==='smaczneGO'&&j.state&&j.state.rate&&j.state.pan,'Sicherung unvollständig');
await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForTimeout(700);await p.click('[data-act=tab][data-t=einst]');
await p.setInputFiles('input[data-imp]',f);await p.waitForTimeout(300);await p.click('[data-act=impyes]');await p.waitForTimeout(500);
const st=await p.evaluate(()=>JSON.parse(localStorage.getItem('smaczneGO.v2')));ok(st.rate&&st.pan&&st.pan.length===1,'Wiederherstellung unvollständig');
await b.close();
if(fail.length){console.log('FEHLER:\n- '+fail.join('\n- '));process.exitCode=1}else console.log('Rauchtest ok');
})();
