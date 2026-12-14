const {chromium}=require('playwright');const fs=require('fs');
const s=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8');const B=eval(s.match(/const BASE=(\[[\s\S]*?\]);\n/)[1]);
const o=JSON.parse(fs.readFileSync(require('path').join(__dirname,'..','angebote.json')));const R={};for(const r of B.concat(o.rezepte))R[r.id]=r;
(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.goto((process.argv[2]||'http://localhost:8790/')+'index.html');
for(const fri of [false,true]){
 await p.evaluate(f=>{localStorage.clear();const S={v:2,set:{adults:1,kcal:2000,kids:[5,8],fri:f,cheatDay:5,cheatMeal:'d',markets:['Lidl','Aldi Süd','REWE']},plans:{},checks:{},extra:[],fav:[],no:[],tab:'woche',pb:0,sd:{},filt:'alle'};localStorage.setItem('smaczneGO.v2',JSON.stringify(S))},fri);
 await p.reload();await p.waitForTimeout(500);
 let shelfBad=0,sameDay=0,identDays=0,n=0,uniq=[],cnt={};
 for(let i=0;i<150;i++){await p.click('[data-act=gen]');const sl=await p.evaluate(()=>{const x=JSON.parse(localStorage.getItem('smaczneGO.v2'));return x.plans[x.sel].slots});
  n++;const blocks=fri?[[0,1,2],[3,4],[5,6]]:[[0,1,2],[3,4,5,6]],cook=fri?[0,3,4]:[0,3];
  blocks.forEach((bl,bi)=>{for(const d of bl){for(const m of "ld"){const id=sl[d+m];if(!id)continue;if(d-cook[bi]>=R[id].shelf&&!R[id].frz)shelfBad++;cnt[id]=(cnt[id]||0)+1}}})
  for(let d=0;d<7;d++)if(sl[d+'l']&&sl[d+'l']===sl[d+'d'])sameDay++;
  for(let d=1;d<7;d++)if(sl[d+'l']&&sl[d+'l']===sl[(d-1)+'l']&&sl[d+'d']===sl[(d-1)+'d'])identDays++;
  uniq.push(new Set(Object.values(sl)).size);}
 const avgU=uniq.reduce((a,c)=>a+c,0)/uniq.length;const never=Object.keys(R).filter(k=>!cnt[k]);
 if(shelfBad||sameDay)process.exitCode=1;console.log('fri',fri,'plans',n,'shelfViolations',shelfBad,'sameDishLunch+Dinner',sameDay,'identicalConsecutiveDays',identDays,'avgDishesPerWeek',avgU.toFixed(2),'neverPicked',never.join(','));
 const top=Object.entries(cnt).sort((a,b)=>b[1]-a[1]);console.log(' most',top.slice(0,4).map(x=>x.join(':')).join(' '),' least',top.slice(-4).map(x=>x.join(':')).join(' '));
}
await b.close()})();
