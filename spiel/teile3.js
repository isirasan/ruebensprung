// Pflicht-Power-ups und Kombinationen einzeln prüfen: node teile3.js && node pruef.js teile.json
const {baue}=require('./bausteine.js'),fs=require('fs');
const list=process.argv[2]?process.argv.slice(2):`pustegrube:7 pustegrube:8 pustegrube:9 pustegrube:10 pustegrube:11 raketengrube:7 raketengrube:8 raketengrube:9 saatgrube:7 saatgrube:8 saatgrube:9 saatgrube:8,N rinnenbluete rinnenbluete:5 sprengerbluete sprengerbluete:4 sprengerbluete:3,V kletterflug kletterflug:4 kletterflug:3,4,N pilzblatt pilzblatt:4,S kruemelkraehe bluetenrinne bluetenrinne:3,3 bluetenrinne:2,4 dornenkamin dornenkamin:9 torfaehre torfaehre:b,V`.split(/\s+/);
fs.writeFileSync('teile.json',JSON.stringify(list.map((q,i)=>({nr:i,name:q,scene:'sommertag',rows:baue(`start ${q} ziel`,13)}))));
if(process.env.BILD)for(const l of JSON.parse(fs.readFileSync('teile.json')))console.log(l.name+'\n'+l.rows.join('\n'));
