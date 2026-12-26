// Gegenprobe: Der Löser muss schlechte Level ablehnen. node falle.js
const fs=require('fs'),{execSync}=require('child_process'),g='#'.repeat(24),e='.'.repeat(24);
const L=(name,...r)=>({name,scene:'sommertag',rows:[...Array(9-r.length).fill(e),...r]});
const list=[L('Wand mit Pusteblume, ohne Einsatz kein Ausweg','............##..........','............##..........','............##..........','............##..........','.P..U.......##........F.',g,g),
 L('Grube mit Pusteblume','.P..U.................F.','########........########','########........########'),
 L('Grube 8 ohne Power-up','.P....................F.','########........########','########........########'),
 L('Loch ohne Ausweg','.P....................F.','#####...################','#####...################','#####...################','#####...################','########################')];
fs.writeFileSync('falle.json',JSON.stringify(list.map((l,nr)=>({nr:'x'+nr,...l}))));
const out=execSync('node pruef.js falle.json').toString().trim().split('\n');
const soll=[/ ok .*Sackgassen/,/ ok .*braucht Extras U(?!.*Sackgassen)/,/FEHLER Ziel unerreichbar/,/Sackgassen/];
out.forEach((z,i)=>{const gut=soll[i].test(z);console.log(gut?'ok  ':'FAIL',z.slice(0,170));if(!gut)process.exitCode=1});
