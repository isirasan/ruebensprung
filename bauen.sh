#!/bin/bash
# Baut das Spiel und legt es mit der mitgelieferten Schrift in docs/ ab.
set -euo pipefail
cd "$(dirname "$0")"
(cd spiel && node build.js >/dev/null)
mkdir -p docs
cp spiel/titel.jpg spiel/titel-quer.jpg app/web/app.css app/web/fredoka.woff2 app/web/fredoka-ext.woff2 app/web/OFL.txt docs/
node - <<'J'
const fs=require('fs');let s=fs.readFileSync('spiel/index.html','utf8'),n=0;
s=s.replace(/<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com\/[^>]*>/g,()=>{n++;return'<link rel="stylesheet" href="app.css">'})
 .replace(/<link rel="artifact-thumbnail"[^>]*>\n?/,'').replace(/<meta name="claude:search"/,'<meta name="description"');
if(n!==1)throw Error('Link zur Google-Schrift nicht genau einmal gefunden');
fs.writeFileSync('docs/index.html',s);
J
echo "Fertig: docs/index.html"
