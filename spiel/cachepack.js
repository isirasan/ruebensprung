// packt die gültigen Prüfergebnisse aller Level: node cachepack.js
const fs=require('fs'),c=require('crypto'),b=c.createHash('md5').update(fs.readFileSync('rest.txt','utf8').split('// ==== Zeichenhelfer')[0]+fs.readFileSync('pruef.js')).digest('hex');
const l=JSON.parse(fs.readFileSync('roh.json')).map(l=>'cache/'+c.createHash('md5').update(b+l.rows.join()).digest('hex')+'.json').filter(f=>fs.existsSync(f));
fs.writeFileSync('cache/liste.txt',l.join('\n'));require('child_process').execSync('tar czf cache.tgz -T cache/liste.txt');console.log(l.length,'Ergebnisse in cache.tgz');
