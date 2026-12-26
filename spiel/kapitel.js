// Neue Kapitel entwerfen, ohne das Spiel zu ändern: node kapitel.js <Entwurf> prüft, ordnet und bewertet. node kapitel.js <Entwurf> uebernehmen hängt sie an levelplan.js an, wenn alles bestanden ist.
// Entwurf: „# Kapitelname | Stufe“, darunter je Zeile „Levelname | Szene | Bausteine“. Mehrere Kapitel hintereinander, leichte zuerst.
const fs=require('fs'),{execSync}=require('child_process'),{baue}=require('./bausteine.js'),plan=require('./levelplan.js'),punkte=require('./punkte.js');
const [,,datei,tun]=process.argv,neu=JSON.parse(fs.readFileSync('level-neu.json'));
// Stufe: [Punkte im Schnitt mindestens, höchstens, Techniken je Level, Kombinationen je Kapitel, Extras-Level je Kapitel, Takt-Level je Kapitel]. Punkte nach den ersten 200 Leveln.
const stufen={'leicht':[.8,1.6,2,0,0,1],'mittel':[1.2,2.4,3,2,1,3],'schwer':[1.7,3.2,3,4,2,4],'sehr schwer':[2.6,5,4,6,2,5],'super schwer':[3.6,9,4,8,2,5]};
const T=(name,s)=>s.split(' ').map(b=>[b,name]),technik={};
for(const [b,t] of [...T('Präzision','luecke inseln bretter saeulen dornen dornstufen dornenweg turm treppe'),...T('Takt','faehre doppelfaehre lift liftkette wechsel wechselweg wechselturm kraehe kraehengrube maulwuerfe spinnen falter wespen torlift torwechsel rinnenbluete sprengerbluete pilzblatt kruemelkraehe bluetenrinne torfaehre eisbluete matschbluete spinnenbruecke rankenblatt pilzfalter gangbluete'),
  ...T('Wand','klettenwand kamin klettenhang torklette kletterflug dornenkamin rinnenwand kruemelkletten grubenkamin'),...T('Schwung','rinne gegenstrom weitsprung rinneninseln eis eisinseln eisdach matsch matschinseln rinnenbluete bluetenrinne eisbluete matschbluete rinnenwand'),
  ...T('Luft','pilz pilzkette pilzturm pilzdornen torpilz sprenger sprengerkette sprengerturm sprengerdornen torsprenger ranke rankenkette torranke sprengerbluete kletterflug pilzblatt rankenblatt pilzfalter'),
  ...T('Zerfall','kruemel kruemelinseln kruemelturm torkruemel topfdach topftablett kruemelkraehe spinnenbruecke kruemelkletten kaeferbruecke'),...T('Weg','tor torturm torranke torpilz torkruemel torgrube torlift torkeller torklette torgang torsprenger torwechsel torfaehre gang gangturm gangbluete'),
  ...T('Kampf','wache posten tunnel kuerbis kuerbispaar arena kaeferbruecke'),...T('Extra','pustegrube raketengrube saatgrube bohnengrube chilidornen')])(technik[b]??=[]).push(t);
const kombi=/^(rinnenbluete|sprengerbluete|kletterflug|pilzblatt|kruemelkraehe|bluetenrinne|dornenkamin|torfaehre|eisbluete|matschbluete|spinnenbruecke|rinnenwand|kruemelkletten|rankenblatt|pilzfalter|gangbluete|kaeferbruecke|grubenkamin)$/;
const teile=p=>p.split(/\s+/).filter(q=>!/^(start|ziel|lauf)/.test(q)).map(q=>q.replace(/!\w$/,'')),art=q=>q.match(/^<?([a-z]+)/)[1];
const alte=plan.flatMap(k=>k.level.map(l=>[l.name,new Set(teile(l.plan))])),namen=new Set(neu.level.map(l=>l.name));
const kap=[];for(const z of fs.readFileSync(datei,'utf8').split('\n').map(z=>z.trim()).filter(z=>z&&!z.startsWith("# Beispiel"))){if(z[0]==='#'){const [t,s]=z.slice(1).split('|').map(x=>x.trim());if(!stufen[s])throw Error(`Stufe „${s}“ unbekannt, möglich: `+Object.keys(stufen).join(', '));kap.push({titel:t,stufe:s,zeilen:[]})}else kap.at(-1).zeilen.push(z.replace(/\s*\|\s*/g,'|'))}
let fehler=0;const nein=t=>{fehler++;console.log('  NEIN '+t)},rat=t=>console.log('  Hinweis '+t);
let nr=1000;const alle=[];
for(const k of kap){k.level=plan.lies([k.titel,k.stufe,k.zeilen.join('\n')]).level;for(const [i,l] of k.level.entries()){l.nr=nr++;l.zeile=k.zeilen[i];if(namen.has(l.name))nein(`Name „${l.name}“ gibt es schon`);namen.add(l.name);
  for(let H=10;H<=16&&!l.rows;H++)try{l.rows=baue(l.plan,H)}catch(e){if(!/ragt/.test(e.message)||H===16)throw Error(l.name+': '+e.message)}
  if(l.rows[0].length>200)nein(`${l.name}: ${l.rows[0].length} Felder breit, höchstens 200`);alle.push(l)}}
fs.writeFileSync('entwurf.json',JSON.stringify(alle.map(({nr,name,scene,rows})=>({nr,name,scene,rows}))));
execSync('bash lauf.sh entwurf.json entwurf-lauf.txt',{stdio:'inherit'});
const tore=alle.filter(l=>/[AB]/.test(l.rows.join('')));if(tore.length){fs.writeFileSync('entwurf-tore.json',JSON.stringify(tore.map(({nr,name,scene,rows})=>({nr,name,scene,rows}))));
  execSync('for i in 0 1 2 3; do node streng.js entwurf-tore.json $i 4 > entwurf-tore.$i & done; wait; cat entwurf-tore.? > entwurf-tore.txt; rm entwurf-tore.?',{stdio:'inherit',shell:'/bin/bash'});
  for(const z of fs.readFileSync('entwurf-tore.txt','utf8').split('\n'))if(z.includes('Sackgassen'))nein('gefangen vor einem Tor: '+z.replace(/\s+/g,' ').slice(0,160))}
const erg=Object.fromEntries(fs.readFileSync('entwurf-lauf.txt','utf8').split('\n').filter(Boolean).map(z=>[z.trim().split(' ')[0],z]));
let vor=0;for(const k of kap){const S=stufen[k.stufe],zahl={kombi:0,extra:0,takt:0},haeufig={};console.log(`\n${k.titel} (${k.stufe})`);
  for(const l of k.level){const z=erg[l.nr],m=z.match(/ ok ([\d.]+) s, hart ([\d.]+) min (\d) .*Gegner (\d+)/),q=teile(l.plan),art_=[...new Set(q.map(art))];l.technik=new Set(art_.flatMap(b=>technik[b]||[]));
    if(!m||/UNVOLLSTÄNDIG|fehlend|Sackgassen/.test(z)){nein(z.replace(/\s+/g,' ').slice(0,260));l.p=0;continue}
    l.zeit=+m[1];l.min=+m[3];l.p=punkte(l.rows,+m[2],+m[4]);const pflicht=l.technik.has('Extra');if(/braucht Extras/.test(z)!==pflicht)nein(`${l.name}: Pflicht-Extra ${pflicht?'eingeplant, aber der Level geht auch ohne':'nicht eingeplant, aber nötig'}`);
    if(l.technik.size<S[2])nein(`${l.name}: nur ${[...l.technik]}, ${S[2]} Techniken verlangt`);if(l.min<2&&['leicht','mittel'].includes(k.stufe)&&!/[wv]/.test(l.rows.join('')))nein(`${l.name}: ein Sprung ist auf 0,1 s genau nötig, zu eng für „${k.stufe}“`);
    const zwilling=alte.find(([n,s])=>n!==l.name&&q.filter(b=>s.has(b)).length>q.length/2);if(zwilling)nein(`${l.name}: mehr als die Hälfte der Bausteine steht genauso in „${zwilling[0]}“`);
    alte.push([l.name,new Set(q)]);zahl.kombi+=q.filter(b=>kombi.test(art(b))).length;zahl.extra+=pflicht;zahl.takt+=l.technik.has('Takt');for(const b of art_)haeufig[b]=(haeufig[b]||0)+1}
  k.level.sort((a,b)=>a.p-b.p);for(const l of k.level)console.log(`  ${l.p===99?'Boss':l.p.toFixed(2)}  ${l.name.padEnd(26)} ${String(l.zeit).padStart(4)} s  min ${l.min}  ${[...l.technik].join(', ')}`);
  const p=k.level.map(l=>l.p).filter(p=>p&&p<99),mittel=p.reduce((a,b)=>a+b,0)/p.length;console.log(`  Schnitt ${mittel.toFixed(2)}, Kombinationen ${zahl.kombi}, Extras-Level ${zahl.extra}, Takt-Level ${zahl.takt}`);
  if(mittel<S[0]||mittel>S[1])nein(`Schnitt passt nicht zu „${k.stufe}“ (${S[0]} bis ${S[1]})`);if(mittel<=vor)nein('nicht schwerer als das Kapitel davor');vor=mittel;if(p.length>4&&p.at(-1)<p[0]*1.3)nein('keine Steigerung im Kapitel, der letzte Level braucht 1,3-mal so viele Punkte wie der erste');
  if(zahl.kombi<S[3])nein(`${S[3]} Kombinationen verlangt`);if(zahl.extra<S[4])nein(`${S[4]} Level mit Pflicht-Extra verlangt`);if(zahl.takt<S[5])nein(`${S[5]} Level mit Takt verlangt`);
  for(const [b,n] of Object.entries(haeufig))if(n>k.level.length/2&&k.level.length>4&&!/^(luecke|dornen|wache)$/.test(b))rat(`„${b}“ steckt in ${n} von ${k.level.length} Leveln`)}
console.log(fehler?`\n${fehler} Einwände, nichts übernommen`:'\nalles bestanden');if(fehler)process.exit(1);
if(tun==='uebernehmen'){let s=fs.readFileSync('levelplan.js','utf8');const i=s.indexOf('`]];');if(i<0)throw Error('Ende von levelplan.js nicht gefunden');
  s=s.slice(0,i+2)+kap.map(k=>`,\n['${k.titel.replace(/'/g,"\\'")}','${k.stufe}',\`\n${k.level.map(l=>l.zeile).join('\n')}\`]`).join('')+s.slice(i+2);fs.writeFileSync('levelplan.js',s);console.log('in levelplan.js übernommen')}
