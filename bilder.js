// smaczneGO! Gericht-Illustrationen: ein Teller von oben, aus wenigen Bausteinen zusammengesetzt.
// Aufruf: dishSVG(rezept) gibt einen SVG-String zurück (viewBox 0 0 200 200).
(function(){
const SPEC={
 bolo:{e:[['spaghetti','main','#e8c26a'],['sauce','c','#c8402a'],['cheese','c'],['herb','c']]},
 mac:{e:[['sauce','main','#f2a33a'],['macaroni','main','#f6b84a'],['sauceGloss','main']]},
 nug:{e:[['nuggets','l','#d6923c'],['fries','r','#f08a24'],['dip','dip','#f4f1e6']]},
 frik:{e:[['rice','l'],['sauce','r','#c8402a'],['meatballs','r','#8a4a2a']]},
 cur:{e:[['rice','l'],['sauce','r','#f0b429'],['chicken','r'],['peas','r']]},
 fisch:{e:[['mash','l','#f3e6c4'],['sticks','r','#e3a23c']]},
 tsup:{d:'bowl',c:'#d9462f',e:[['stars','main'],['toast','side']]},
 ksup:{d:'bowl',c:'#e9d397',e:[['slices','main','#d9776f'],['herb','main']]},
 ques:{e:[['tortilla','main','#ecbd73']]},
 reis:{e:[['rice','main','#f2dc9b'],['egg','main'],['peas','main'],['chicken','main']]},
 hulk:{e:[['rolls','main','#69b84a']]},
 chili:{e:[['rice','l'],['sauce','r','#a8321e'],['beans','r'],['corn','r']]},
 lachs:{e:[['potatoes','l'],['salmon','r'],['dip','dip','#f3f6ee']]},
 erbs:{e:[['fusilli','main','#e8c26a'],['sauce','c','#a9d27a'],['ham','c']]},
 gno:{d:'dish',e:[['gnocchi','main','#d9462f']]},
 pizza:{e:[['snails','main'],['cucumber','side']]},
 lasa:{e:[['lasagna','main']]},
 gyros:{e:[['rice','l'],['strips','r','#a8622f'],['dip','dip','#f3f6ee']]},
 kauf:{d:'dish',e:[['gratin','main','#e9b44c']]},
 schn:{e:[['mash','l','#f2a65a'],['cutlet','r']]},
 riso:{e:[['risotto','main','#f2a33a'],['chicken','c'],['cheese','c']]},
 thun:{e:[['penne','main','#e8c26a'],['sauce','c','#c8402a'],['corn','c']]},
 burg:{e:[['burger','l'],['wedges','r']]},
 hsup:{d:'bowl',c:'#f1d36b',e:[['noodles','main'],['carrots','main'],['chicken','main']]},
 lspa:{e:[['spaghetti','main','#e8c26a'],['sauce','c','#bfe08f'],['salmonbits','c']]},
 trei:{e:[['rice','main','#e8875f'],['slices','main','#d9776f'],['corn','main']]},
 flam:{e:[['flatbread','main'],['cucumber','side']]},
 apfp:{e:[['pancakes','l'],['dip','dip','#fbf3e4'],['apple','r']]}
};
const BYBASE={Nudeln:{e:[['fusilli','main','#e8c26a'],['sauce','c','#c8402a'],['cheese','c']]},Reis:{e:[['rice','l'],['sauce','r','#8a4a2a'],['chicken','r']]},Kartoffel:{e:[['potatoes','l'],['chicken','r']]},Suppe:{d:'bowl',c:'#e9a23b',e:[['carrots','main'],['herb','main']]},Teig:{e:[['pancakes','main']]},Brot:{e:[['burger','l'],['wedges','r']]},Wrap:{e:[['tortilla','main','#ecbd73']]}};
const KW=[[/gulasch/i,{e:[['spaetzle','l'],['stew','r','#8a3b1e']]}],[/caprese/i,{e:[['potatoes','l'],['caprese','r']]}],[/käsesoße|kaesesosse/i,{e:[['fusilli','main','#e8c26a'],['sauce','c','#f3d27a'],['chicken','c']]}],[/suppe/i,BYBASE.Suppe],[/burger/i,BYBASE.Brot],[/pfannkuchen/i,BYBASE.Teig]];
const RG={main:[100,100,62],l:[70,102,42],r:[132,100,40],c:[100,96,32],dip:[146,142,17],side:[150,58,22]};
const okCol=c=>typeof c==='string'&&/^#[0-9a-f]{3,8}$/i.test(c)?c:null;
function shade(hex,f){const h=hex.replace('#','');const n=h.length===3?h.split('').map(x=>x+x).join(''):h.slice(0,6);let o='#';for(let i=0;i<3;i++){let v=parseInt(n.substr(i*2,2),16);v=f<0?v*(1+f):v+(255-v)*f;o+=Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,'0')}return o}
function seedOf(s){let h=2166136261;for(const ch of String(s))h=Math.imul(h^ch.charCodeAt(0),16777619);return (h>>>0)%2147483646+1}
const f1=n=>Math.round(n*10)/10;

function dishSVG(r){
  let sp=null;
  if(r&&r.bild&&Array.isArray(r.bild.e))sp=r.bild;
  else if(r&&SPEC[r.id])sp=SPEC[r.id];
  else{for(const [re,s] of KW)if(re.test(r&&r.n||'')){sp=s;break}}
  if(!sp)sp=BYBASE[r&&r.base]||BYBASE.Nudeln;
  let seed=seedOf(r&&r.id||'x');const R=()=>(seed=seed*16807%2147483647)/2147483647;
  const rnd=(a,b)=>a+R()*(b-a);
  const inR=(g,k=1)=>{const a=R()*Math.PI*2,d=Math.sqrt(R())*g[2]*k;return[g[0]+Math.cos(a)*d,g[1]+Math.sin(a)*d]};
  const blob=(cx,cy,rad,wob)=>{let p='';const n=10;const pts=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2,rr=rad*(1-wob/2+R()*wob);pts.push([cx+Math.cos(a)*rr,cy+Math.sin(a)*rr])}
    for(let i=0;i<n;i++){const p0=pts[i],p1=pts[(i+1)%n];const mx=(p0[0]+p1[0])/2,my=(p0[1]+p1[1])/2;p+=(i?'':'M'+f1((pts[n-1][0]+p0[0])/2)+' '+f1((pts[n-1][1]+p0[1])/2))+' Q'+f1(p0[0])+' '+f1(p0[1])+' '+f1(mx)+' '+f1(my)}return p+'Z'};
  let o='';
  const d=sp.d||'plate';
  // Geschirr
  o+='<ellipse cx="104" cy="108" rx="92" ry="90" fill="#000" opacity=".12"/>';
  if(d==='bowl'){const c=okCol(sp.c)||'#e9a23b';o+='<circle cx="100" cy="100" r="92" fill="#ffffff"/><circle cx="100" cy="100" r="92" fill="none" stroke="#e6e0d8" stroke-width="2"/><circle cx="100" cy="100" r="74" fill="'+shade(c,-.25)+'"/><circle cx="100" cy="102" r="70" fill="'+c+'"/><ellipse cx="80" cy="76" rx="26" ry="12" fill="#fff" opacity=".18"/>'}
  else if(d==='dish'){o+='<rect x="14" y="30" width="172" height="140" rx="40" fill="#f4f1ec"/><rect x="14" y="30" width="172" height="140" rx="40" fill="none" stroke="#e1dad0" stroke-width="2"/><rect x="26" y="42" width="148" height="116" rx="30" fill="#c9732f"/>'}
  else{o+='<circle cx="100" cy="100" r="92" fill="#ffffff"/><circle cx="100" cy="100" r="92" fill="none" stroke="#e6e0d8" stroke-width="2"/><circle cx="100" cy="100" r="72" fill="#f7f4ef"/><circle cx="100" cy="100" r="72" fill="none" stroke="#ece6de" stroke-width="1.5"/>'}
  const E={
   sauce(g,c){o+='<path d="'+blob(g[0],g[1],g[2],.3)+'" fill="'+shade(c,-.2)+'"/><path d="'+blob(g[0]-1,g[1]-2,g[2]*.88,.3)+'" fill="'+c+'"/><ellipse cx="'+f1(g[0]-g[2]*.3)+'" cy="'+f1(g[1]-g[2]*.35)+'" rx="'+f1(g[2]*.35)+'" ry="'+f1(g[2]*.15)+'" fill="#fff" opacity=".28"/>';for(let i=0;i<6;i++){const[x,y]=inR(g,.7);o+='<circle cx="'+f1(x)+'" cy="'+f1(y)+'" r="'+f1(rnd(1.5,3))+'" fill="'+shade(c,-.3)+'" opacity=".6"/>'}},
   sauceGloss(g,c){for(let i=0;i<5;i++){const[x,y]=inR(g,.8);o+='<ellipse cx="'+f1(x)+'" cy="'+f1(y)+'" rx="'+f1(rnd(5,10))+'" ry="'+f1(rnd(2,4))+'" fill="#fff" opacity=".22"/>'}},
   spaghetti(g,c){const dk=shade(c,-.18);for(let i=0;i<44;i++){const[x,y]=inR(g,.9);const a=R()*6.28,l=rnd(20,38);const x2=x+Math.cos(a)*l,y2=y+Math.sin(a)*l;const cx=(x+x2)/2+rnd(-14,14),cy=(y+y2)/2+rnd(-14,14);const pth='M'+f1(x)+' '+f1(y)+' Q'+f1(cx)+' '+f1(cy)+' '+f1(x2)+' '+f1(y2);o+='<path d="'+pth+'" stroke="'+dk+'" stroke-width="5" fill="none" stroke-linecap="round"/><path d="'+pth+'" stroke="'+c+'" stroke-width="3.2" fill="none" stroke-linecap="round"/>'}},
   noodles(g){E.spaghetti([g[0],g[1],g[2]*.85],'#f3d27a')},
   macaroni(g,c){const dk=shade(c,-.25);for(let i=0;i<44;i++){const[x,y]=inR(g,.95);const a=R()*360;o+='<path d="M-7 0 A7 7 0 0 1 7 0" transform="translate('+f1(x)+' '+f1(y)+') rotate('+f1(a)+')" stroke="'+dk+'" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-7 0 A7 7 0 0 1 7 0" transform="translate('+f1(x)+' '+f1(y)+') rotate('+f1(a)+')" stroke="'+c+'" stroke-width="4.5" fill="none" stroke-linecap="round"/>'}},
   fusilli(g,c){const dk=shade(c,-.25);for(let i=0;i<26;i++){const[x,y]=inR(g,.95);const a=R()*360;o+='<g transform="translate('+f1(x)+' '+f1(y)+') rotate('+f1(a)+')"><rect x="-10" y="-4" width="20" height="8" rx="4" fill="'+c+'" stroke="'+dk+'" stroke-width="1.2"/><path d="M-6-4l4 8M-1-4l4 8M4-4l4 8" stroke="'+dk+'" stroke-width="1.4"/></g>'}},
   penne(g,c){const dk=shade(c,-.25);for(let i=0;i<24;i++){const[x,y]=inR(g,.95);const a=R()*360;o+='<g transform="translate('+f1(x)+' '+f1(y)+') rotate('+f1(a)+')"><path d="M-11-4h18l4 8h-18z" fill="'+c+'" stroke="'+dk+'" stroke-width="1.2" stroke-linejoin="round"/><path d="M-6-3l2 6M0-3l2 6" stroke="'+dk+'" stroke-width="1"/></g>'}},
   spaetzle(g){for(let i=0;i<30;i++){const[x,y]=inR(g,.95);o+='<path d="'+blob(x,y,rnd(3,5),.8)+'" fill="#f2cf5b" stroke="#d9ae38" stroke-width="1"/>'}},
   gnocchi(g,c){E.sauce([100,100,66],c);for(let i=0;i<22;i++){const[x,y]=inR([100,100,60]);o+='<ellipse cx="'+f1(x)+'" cy="'+f1(y)+'" rx="7" ry="5" transform="rotate('+f1(rnd(0,180))+' '+f1(x)+' '+f1(y)+')" fill="#f0d58a" stroke="#c9a850"/>'}for(let i=0;i<9;i++){const[x,y]=inR([100,100,52]);o+='<path d="'+blob(x,y,rnd(8,12),.5)+'" fill="#fbf6e8"/><circle cx="'+f1(x+2)+'" cy="'+f1(y+1)+'" r="3" fill="#d9a441" opacity=".7"/>'}E.herb([100,100,50])},
   cheese(g){for(let i=0;i<16;i++){const[x,y]=inR(g,.8);o+='<rect x="'+f1(x)+'" y="'+f1(y)+'" width="'+f1(rnd(4,8))+'" height="2" rx="1" transform="rotate('+f1(rnd(0,180))+' '+f1(x)+' '+f1(y)+')" fill="#fff6cf"/>'}},
   herb(g){for(let i=0;i<7;i++){const[x,y]=inR(g,.8);o+='<ellipse cx="'+f1(x)+'" cy="'+f1(y)+'" rx="3.2" ry="1.8" transform="rotate('+f1(rnd(0,180))+' '+f1(x)+' '+f1(y)+')" fill="#3c9a4a"/>'}},
   rice(g,c){c=c||'#f6f1e4';o+='<path d="'+blob(g[0],g[1],g[2],.25)+'" fill="'+shade(c,-.12)+'"/><path d="'+blob(g[0]-1,g[1]-1,g[2]*.92,.25)+'" fill="'+c+'"/>';for(let i=0;i<Math.round(g[2]*1.6);i++){const[x,y]=inR(g,.85);o+='<ellipse cx="'+f1(x)+'" cy="'+f1(y)+'" rx="2.6" ry="1.2" transform="rotate('+f1(rnd(0,180))+' '+f1(x)+' '+f1(y)+')" fill="#fff" stroke="'+shade(c,-.15)+'" stroke-width=".5"/>'}},
   risotto(g,c){E.rice(g,c);E.sauceGloss(g)},
   mash(g,c){o+='<path d="'+blob(g[0],g[1],g[2],.3)+'" fill="'+shade(c,-.12)+'"/><path d="'+blob(g[0],g[1]-1,g[2]*.9,.3)+'" fill="'+c+'"/><path d="M'+f1(g[0]-g[2]*.5)+' '+f1(g[1])+' q'+f1(g[2]*.25)+' -'+f1(g[2]*.4)+' '+f1(g[2]*.5)+' 0 t'+f1(g[2]*.5)+' 0" stroke="'+shade(c,-.18)+'" stroke-width="2.5" fill="none" stroke-linecap="round"/><rect x="'+f1(g[0]-5)+'" y="'+f1(g[1]-g[2]*.45)+'" width="10" height="8" rx="2" fill="#ffe27a"/>'},
   fries(g,c){for(let i=0;i<20;i++){const[x,y]=inR(g,.8);o+='<rect x="'+f1(x-3.5)+'" y="'+f1(y-14)+'" width="7" height="28" rx="2.5" transform="rotate('+f1(rnd(-50,50))+' '+f1(x)+' '+f1(y)+')" fill="'+c+'" stroke="'+shade(c,-.25)+'" stroke-width="1.2"/>'}},
   wedges(g){for(let i=0;i<9;i++){const[x,y]=inR(g,.6);o+='<path d="M-17 5 Q0 -17 17 5 Z" transform="translate('+f1(x)+' '+f1(y)+') rotate('+f1(rnd(0,360))+')" fill="#e8b04a" stroke="#b9802a" stroke-width="1.5"/>'}},
   potatoes(g){for(let i=0;i<6;i++){const[x,y]=inR(g,.65);o+='<ellipse cx="'+f1(x)+'" cy="'+f1(y)+'" rx="13" ry="10" transform="rotate('+f1(rnd(0,180))+' '+f1(x)+' '+f1(y)+')" fill="#d9a441"/><ellipse cx="'+f1(x)+'" cy="'+f1(y)+'" rx="9" ry="6.5" transform="rotate('+f1(rnd(0,180))+' '+f1(x)+' '+f1(y)+')" fill="#f6dc8e"/>'}E.herb(g)},
   nuggets(g,c){for(let i=0;i<7;i++){const[x,y]=inR(g,.55);o+='<path d="'+blob(x,y,rnd(12,15),.45)+'" fill="'+c+'" stroke="'+shade(c,-.3)+'" stroke-width="1.5"/>';for(let k=0;k<4;k++)o+='<circle cx="'+f1(x+rnd(-6,6))+'" cy="'+f1(y+rnd(-6,6))+'" r="1.2" fill="'+shade(c,-.35)+'"/>'}},
   sticks(g,c){for(let i=0;i<5;i++){const y=g[1]-g[2]*.7+i*g[2]*.35;o+='<rect x="'+f1(g[0]-g[2]*.8)+'" y="'+f1(y)+'" width="'+f1(g[2]*1.6)+'" height="11" rx="4" fill="'+c+'" stroke="'+shade(c,-.3)+'" stroke-width="1.5" transform="rotate(-12 '+f1(g[0])+' '+f1(y)+')"/>'}},
   cutlet(g){o+='<path d="'+blob(g[0],g[1],g[2]*.95,.35)+'" fill="#c98a33"/><path d="'+blob(g[0]-1,g[1]-1,g[2]*.85,.35)+'" fill="#e3a646"/>';for(let k=0;k<14;k++){const[x,y]=inR(g,.7);o+='<circle cx="'+f1(x)+'" cy="'+f1(y)+'" r="1.4" fill="#b8772b"/>'}o+='<circle cx="'+f1(g[0]+g[2]*.55)+'" cy="'+f1(g[1]-g[2]*.6)+'" r="10" fill="#ffe14d" stroke="#f2c200" stroke-width="2"/><path d="M'+f1(g[0]+g[2]*.55)+' '+f1(g[1]-g[2]*.6-8)+'v16M'+f1(g[0]+g[2]*.55-8)+' '+f1(g[1]-g[2]*.6)+'h16" stroke="#fff3a6" stroke-width="1.5"/>'},
   salmon(g){o+='<rect x="'+f1(g[0]-g[2]*.75)+'" y="'+f1(g[1]-g[2]*.5)+'" width="'+f1(g[2]*1.5)+'" height="'+f1(g[2])+'" rx="12" fill="#e9734f" transform="rotate(-10 '+g[0]+' '+g[1]+')"/>';for(let i=0;i<4;i++){const x=g[0]-g[2]*.5+i*g[2]*.33;o+='<path d="M'+f1(x)+' '+f1(g[1]-g[2]*.4)+'q6 '+f1(g[2]*.4)+' 0 '+f1(g[2]*.8)+'" stroke="#ffc6ad" stroke-width="2.5" fill="none" transform="rotate(-10 '+g[0]+' '+g[1]+')"/>'}E.herb([g[0],g[1],g[2]*.5])},
   salmonbits(g){for(let i=0;i<7;i++){const[x,y]=inR(g,.8);o+='<rect x="'+f1(x-5)+'" y="'+f1(y-4)+'" width="10" height="8" rx="2.5" fill="#f08a64" stroke="#d2603d"/>'}},
   meatballs(g,c){for(let i=0;i<6;i++){const[x,y]=inR(g,.55);o+='<circle cx="'+f1(x)+'" cy="'+f1(y)+'" r="9" fill="'+c+'"/><circle cx="'+f1(x-3)+'" cy="'+f1(y-3)+'" r="3" fill="#fff" opacity=".25"/>'}},
   chicken(g){for(let i=0;i<7;i++){const[x,y]=inR(g,.7);o+='<rect x="'+f1(x-6)+'" y="'+f1(y-5)+'" width="12" height="10" rx="3" transform="rotate('+f1(rnd(0,90))+' '+f1(x)+' '+f1(y)+')" fill="#f1cf98" stroke="#c99a58" stroke-width="1.2"/>'}},
   strips(g,c){for(let i=0;i<14;i++){const[x,y]=inR(g,.7);o+='<rect x="'+f1(x-12)+'" y="'+f1(y-4)+'" width="24" height="8" rx="4" transform="rotate('+f1(rnd(0,180))+' '+f1(x)+' '+f1(y)+')" fill="'+c+'" stroke="'+shade(c,-.3)+'"/>'}},
   stew(g,c){E.sauce(g,c);for(let i=0;i<8;i++){const[x,y]=inR(g,.6);o+='<path d="'+blob(x,y,rnd(5,7),.5)+'" fill="'+shade(c,-.35)+'"/>'}},
   caprese(g){o+='<path d="'+blob(g[0],g[1],g[2],.25)+'" fill="#c8402a"/>';for(let i=0;i<3;i++){const x=g[0]-14+i*14,y=g[1]-8+i*8;o+='<circle cx="'+x+'" cy="'+y+'" r="12" fill="#fbf7ea" stroke="#e8dfc4"/>'}E.herb(g)},
   peas(g){for(let i=0;i<10;i++){const[x,y]=inR(g,.8);o+='<circle cx="'+f1(x)+'" cy="'+f1(y)+'" r="3" fill="#62b84a" stroke="#3f8f2f" stroke-width=".8"/>'}},
   corn(g){for(let i=0;i<10;i++){const[x,y]=inR(g,.8);o+='<rect x="'+f1(x-2.5)+'" y="'+f1(y-2.5)+'" width="5" height="5" rx="1.5" fill="#ffd23f" stroke="#e0a800" stroke-width=".8"/>'}},
   beans(g){for(let i=0;i<8;i++){const[x,y]=inR(g,.7);o+='<ellipse cx="'+f1(x)+'" cy="'+f1(y)+'" rx="5" ry="3" transform="rotate('+f1(rnd(0,180))+' '+f1(x)+' '+f1(y)+')" fill="#7a2418"/>'}},
   carrots(g){for(let i=0;i<10;i++){const[x,y]=inR(g,.8);o+='<rect x="'+f1(x-3)+'" y="'+f1(y-3)+'" width="6" height="6" rx="1.5" fill="#f28c28" stroke="#d06b10" stroke-width=".8"/>'}},
   egg(g){for(let i=0;i<7;i++){const[x,y]=inR(g,.75);o+='<path d="'+blob(x,y,rnd(4,6),.6)+'" fill="#ffe27a" stroke="#fff6d0" stroke-width="1.5"/>'}},
   ham(g){for(let i=0;i<9;i++){const[x,y]=inR(g,.8);o+='<rect x="'+f1(x-3)+'" y="'+f1(y-3)+'" width="6" height="6" rx="1.5" fill="#f2a1a1" stroke="#d97b7b" stroke-width=".8"/>'}},
   slices(g,c){for(let i=0;i<9;i++){const[x,y]=inR(g,.8);o+='<circle cx="'+f1(x)+'" cy="'+f1(y)+'" r="6" fill="'+c+'" stroke="'+shade(c,-.25)+'" stroke-width="1.5"/>'}},
   stars(g){for(let i=0;i<16;i++){const[x,y]=inR(g,.9);o+='<path d="M0-4l1.2 2.6 2.8.3-2.1 1.9.6 2.8L0 2.2-2.5 3.6l.6-2.8L-4-1.1l2.8-.3z" transform="translate('+f1(x)+' '+f1(y)+') rotate('+f1(rnd(0,72))+')" fill="#ffe08a"/>'}},
   toast(g){o+='<g transform="translate('+(g[0]+4)+' '+(g[1]+2)+') rotate(18)"><rect x="-20" y="-18" width="40" height="36" rx="8" fill="#c98a33"/><rect x="-16" y="-14" width="32" height="28" rx="6" fill="#efc46a"/><path d="M-16 2q8 6 16 0t16 2v4h-32z" fill="#ffd23f"/></g>'},
   tortilla(g,c){for(let i=0;i<4;i++){const a=i*90+rnd(-8,8);o+='<g transform="translate(100 100) rotate('+f1(a)+')"><path d="M4 4 L64 10 A60 60 0 0 1 10 64 Z" fill="'+c+'" stroke="'+shade(c,-.3)+'" stroke-width="2"/><path d="M14 22l34 4M14 36l28 6" stroke="'+shade(c,-.25)+'" stroke-width="3" opacity=".5"/><path d="M60 14q4 20-8 36" stroke="#ffcf3a" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="58" cy="22" r="2.5" fill="#c8402a"/><circle cx="52" cy="40" r="2.5" fill="#ffd23f"/><circle cx="44" cy="52" r="2.5" fill="#7a2418"/></g>'}},
   rolls(g,c){for(let i=0;i<3;i++){const y=g[1]-28+i*28;o+='<rect x="'+(g[0]-48)+'" y="'+(y-11)+'" width="96" height="22" rx="11" fill="'+c+'" stroke="'+shade(c,-.3)+'" stroke-width="2"/><ellipse cx="'+(g[0]+42)+'" cy="'+y+'" rx="7" ry="10" fill="'+shade(c,.25)+'" stroke="'+shade(c,-.3)+'"/><path d="M'+(g[0]+42)+' '+(y-5)+'a4 4 0 1 1 -1 8" stroke="#f2a1a1" stroke-width="2.5" fill="none"/>'}},
   snails(g){const P=[[0,0],[-34,-20],[34,-20],[-30,26],[30,26]];for(const[dx,dy] of P){const x=g[0]+dx,y=g[1]+dy;o+='<circle cx="'+f1(x)+'" cy="'+f1(y)+'" r="21" fill="#e9b65c" stroke="#c48a32" stroke-width="2"/><path d="M'+f1(x)+' '+f1(y)+'m0-2a3 3 0 1 1-3 4a7 7 0 1 1 9-8a11 11 0 1 1-15 12a15 15 0 1 1 21-15" stroke="#c8402a" stroke-width="3.5" fill="none" stroke-linecap="round"/>'}},
   cucumber(g){for(let i=0;i<4;i++){o+='<rect x="'+(g[0]-20+i*10)+'" y="'+(g[1]-16)+'" width="7" height="32" rx="3" fill="#7fc458" stroke="#3f8f2f" stroke-width="1.5" transform="rotate(30 '+g[0]+' '+g[1]+')"/>'}},
   apple(g){for(let i=0;i<5;i++){const[x,y]=inR(g,.6);o+='<path d="M-10 0a10 10 0 0 0 20 0z" transform="translate('+f1(x)+' '+f1(y)+') rotate('+f1(rnd(0,360))+')" fill="#fff4d6" stroke="#e5484d" stroke-width="2.5"/>'}},
   lasagna(g){o+='<g transform="rotate(-8 100 100)"><rect x="52" y="58" width="96" height="84" rx="10" fill="#e0a43a"/><rect x="52" y="58" width="96" height="16" rx="8" fill="#f4c25a"/><rect x="52" y="82" width="96" height="10" fill="#c8402a"/><rect x="52" y="96" width="96" height="8" fill="#f5ecd2"/><rect x="52" y="108" width="96" height="10" fill="#c8402a"/><rect x="52" y="122" width="96" height="8" fill="#f5ecd2"/></g>';for(let i=0;i<8;i++){o+='<circle cx="'+f1(rnd(60,140))+'" cy="'+f1(rnd(60,72))+'" r="'+f1(rnd(2,4))+'" fill="#b8772b" opacity=".7"/>'}E.herb([100,66,20])},
   gratin(g,c){o+='<rect x="32" y="48" width="136" height="104" rx="26" fill="'+c+'"/>';for(let i=0;i<20;i++){o+='<circle cx="'+f1(rnd(42,158))+'" cy="'+f1(rnd(56,144))+'" r="'+f1(rnd(3,7))+'" fill="#c98a33" opacity=".6"/>'}for(let i=0;i<10;i++){o+='<circle cx="'+f1(rnd(44,156))+'" cy="'+f1(rnd(58,142))+'" r="2.5" fill="#f2a1a1"/>'}},
   burger(g){o+='<circle cx="'+g[0]+'" cy="'+g[1]+'" r="'+(g[2]+4)+'" fill="#6b3b1f"/><circle cx="'+g[0]+'" cy="'+g[1]+'" r="'+(g[2]+1)+'" fill="#ffd23f" opacity=".9"/><circle cx="'+g[0]+'" cy="'+g[1]+'" r="'+g[2]+'" fill="#d98a35"/><circle cx="'+(g[0]-8)+'" cy="'+(g[1]-10)+'" r="'+(g[2]*.55)+'" fill="#e9a54d"/>';for(let i=0;i<12;i++){const[x,y]=inR(g,.75);o+='<ellipse cx="'+f1(x)+'" cy="'+f1(y)+'" rx="2.2" ry="1.2" transform="rotate('+f1(rnd(0,180))+' '+f1(x)+' '+f1(y)+')" fill="#fff6dc"/>'}},
   flatbread(g){o+='<g transform="rotate(-10 100 100)"><rect x="40" y="56" width="120" height="88" rx="14" fill="#d9a441"/><rect x="46" y="62" width="108" height="76" rx="10" fill="#fbf1d8"/></g>';for(let i=0;i<12;i++){const[x,y]=inR([100,100,40]);o+='<circle cx="'+f1(x)+'" cy="'+f1(y)+'" r="'+f1(rnd(3,6))+'" fill="#e9b44c" opacity=".8"/>'}E.ham([100,100,44]);E.cheese([100,100,40])},
   pancakes(g){for(let i=0;i<4;i++){const x=g[0]-6+i*4,y=g[1]+8-i*6;o+='<circle cx="'+x+'" cy="'+y+'" r="'+f1(g[2]*1.0)+'" fill="#c98a33"/><circle cx="'+x+'" cy="'+(y-1)+'" r="'+f1(g[2]*.92)+'" fill="#ecb75a"/>'}for(let k=0;k<10;k++){const[x,y]=inR([g[0]+6,g[1]-10,g[2]*.5]);o+='<circle cx="'+f1(x)+'" cy="'+f1(y)+'" r="1.4" fill="#f28c28"/>'}},
   dip(g,c){o+='<circle cx="'+g[0]+'" cy="'+(g[1]+2)+'" r="'+(g[2]+3)+'" fill="#000" opacity=".12"/><circle cx="'+g[0]+'" cy="'+g[1]+'" r="'+(g[2]+3)+'" fill="#fff" stroke="#e6e0d8"/><circle cx="'+g[0]+'" cy="'+g[1]+'" r="'+g[2]+'" fill="'+c+'"/>';for(let i=0;i<5;i++){const[x,y]=inR(g,.6);o+='<circle cx="'+f1(x)+'" cy="'+f1(y)+'" r="1.6" fill="#7fc458"/>'}}
  };
  for(const el of sp.e||[]){
    if(!Array.isArray(el))continue;
    const fn=E[el[0]],g=RG[el[1]]||RG.main,c=okCol(el[2])||'#e8c26a';
    if(typeof fn==='function')fn(g,c);
  }
  return '<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">'+o+'</svg>';
}
window.dishSVG=dishSVG;
})();
