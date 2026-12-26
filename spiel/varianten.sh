# Varianten einzelner Level prüfen: je Zeile „Name :: Bausteine ohne start und ziel“ auf der Standardeingabe
node -e "
const {baue}=require('./bausteine.js'),p=require('fs').readFileSync(0,'utf8').trim().split('\n').map((z,i)=>{const [n,q]=z.split(' :: ');let r;for(let H=10;H<=16&&!r;H++)try{r=baue('start '+q+' ziel',H)}catch(e){if(!/ragt/.test(e.message))throw e}return{nr:i,name:n,scene:'sommertag',rows:r}});require('fs').writeFileSync('var.json',JSON.stringify(p))"
bash lauf.sh var.json var.txt; node -e "
const L=JSON.parse(require('fs').readFileSync('var.json')),p=require('./punkte.js');for(const z of require('fs').readFileSync('var.txt','utf8').trim().split('\n')){const m=z.match(/^\s*(\d+) .*hart ([\d.]+) .*Gegner (\d+)/);console.log(m?p(L[m[1]].rows,+m[2],+m[3]).toFixed(2):'  - ',z.slice(0,210))}"
