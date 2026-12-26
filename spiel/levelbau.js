// macht aus levelplan.js die Buchstabenzeilen: node levelbau.js > roh.json (Reihenfolge wie im Plan)
const {baue}=require('./bausteine.js');let nr=11;const out=[];
for(const [k,q] of require('./levelplan.js').entries())for(const l of q.level){nr++;let rows,e;for(let H=10;H<=16&&!rows;H++)try{rows=baue(l.plan,H)}catch(x){if(!/ragt/.test(x.message))throw Error(l.name+': '+x.message);e=x}
  if(!rows)throw Error(l.name+': '+e.message);out.push({nr,kapitel:k,name:l.name,scene:l.scene,rows})}
require('fs').writeFileSync('roh.json',JSON.stringify(out));console.error(out.length,'Level, Breite',Math.min(...out.map(l=>l.rows[0].length)),'bis',Math.max(...out.map(l=>l.rows[0].length)),'Höhe bis',Math.max(...out.map(l=>l.rows.length)));

// node levelbau.js fertig: ordnet nach den Messwerten aus lauf.txt und schreibt level-neu.json für build.js. Riesenschnecken stehen am Ende ihres Kapitels.
if(process.argv[2]==='fertig'){
  const wert={};for(const z of require('fs').readFileSync('lauf.txt','utf8').split('\n')){const m=z.match(/^\s*(\d+) .* ok .*hart ([\d.]+) .*Gegner (\d+)/);if(m)wert[m[1]]=[+m[2],+m[3]]}
  const fehlt=out.filter(l=>!wert[l.nr]);if(fehlt.length)throw Error('nicht bestanden: '+fehlt.map(l=>l.name));
  const plan=require('./levelplan.js'),punkte=l=>{const j=l.rows.join('');return j.includes('R')?99:Math.min(wert[l.nr][0],/[wv]/.test(j)?1.2:99)+wert[l.nr][1]*.06+l.rows[0].length*.008};
  // Schon veröffentlichte Kapitel behalten ihre Reihenfolge. NEU=1 ordnet alles neu.
  const alt=process.env.NEU?[]:JSON.parse(require('fs').readFileSync('level-neu.json')).level.map(l=>l.name),fertigK=new Set(process.env.NEU?[]:JSON.parse(require('fs').readFileSync('level-neu.json')).kapitel.map(k=>k.name));
  let from=11;const kapitel=[{name:'Das Gartenjahr',grade:'leicht bis mittel',from:0}],level=[];
  plan.forEach((q,k)=>{const z=out.filter(l=>l.kapitel===k);if(fertigK.has(q.titel))z.sort((a,b)=>alt.indexOf(a.name)-alt.indexOf(b.name));else if(!q.fest)z.sort((a,b)=>punkte(a)-punkte(b));kapitel.push({name:q.titel,grade:q.stufe,from});from+=z.length;level.push(...z.map(({nr,name,scene,rows})=>({nr,name,scene,rows})))});
  const alle=level.map(l=>l.name);if(new Set(alle).size!==189)throw Error('Name doppelt');
  require('fs').writeFileSync('level-neu.json',JSON.stringify({kapitel,level}));console.log(kapitel.map(k=>k.from+1+' '+k.name).join(', '))}
