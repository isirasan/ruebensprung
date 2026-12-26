// Strengere Suche nach Sackgassen hinter Toren: node streng.js <Datei> <Teil> <Teile>. Prüft jeden Zustand samt Tor und Schalter statt nur jeden Ort, Sterben gilt als Ausweg.
// Nutzt pruef.js und bricht nach dessen erstem Teil ab. Level mit Pflicht-Power-ups laufen weiter durch pruef.js, das dafür schon so streng ist.
const fs=require('fs'),M=require('module');let s=fs.readFileSync(__dirname+'/pruef.js','utf8');
const tausche=(a,b)=>{if(!s.includes(a))throw Error('streng.js passt nicht mehr zu pruef.js: '+a);s=s.replace(a,()=>b)};
tausche("if(held<0){if(mit&&!G.done)","if(held<0){if(!mit)tot[h]=1;if(mit&&!G.done)");
tausche("const seen=new Map(),q=[","const tot=[],seen=new Map(),q=[");
tausche("  if(!goal.length&&!mit&&gifts.some",`  if(!mit&&goal.length){const T=new Uint8Array(q.length),z=[...goal];q.forEach((_,i)=>tot[i]&&z.push(i));for(const i of z)T[i]=1;while(z.length){const i=z.pop();for(const x of rev[i])if(!T[x]){T[x]=1;z.push(x)}}
    return{zeit:0,sack:[...new Set(q.filter((s,i)=>s.p.floor&&!s.done&&!T[i]).map(s=>((s.p.x+13)/40|0)+','+((s.p.y+34)/40|0)))]}}
  if(!goal.length&&!mit&&gifts.some`);
tausche("'cache/'+crypto","'cache/s-'+crypto");
const m=new M(__dirname+'/pruef.js');m.filename=__dirname+"/pruef.js";m.paths=M._nodeModulePaths(__dirname);delete process.env.PLAN;m._compile(s,m.filename);
