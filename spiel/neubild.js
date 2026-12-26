// Bilder einzelner Stellen im Handyformat: node neubild.js <Level:Spalte> ... macht v-<Level>.png
const pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
(async()=>{const b=await pw.chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome'}),g=await b.newPage({viewport:{width:393,height:780}});await g.route('**/fonts.g*/**',require('./schrift.js'));await g.goto('file://'+process.cwd()+'/test.html');await g.waitForTimeout(300);
for(const q of process.argv.slice(2)){const [l,x]=q.split(':').map(Number);await g.evaluate(([l,x])=>{G.play(l-1);G.p.x=x*40;G.p.y=60;G.p.inv=9;for(let i=0;i<90;i++)G.step()},[l,x]);await g.waitForTimeout(90);await g.screenshot({path:`v-${l}.png`})}
await b.close()})();
