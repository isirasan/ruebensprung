// Bilder aller zehn Szenen: node szenen.js [breite höhe]  -> s1.png bis s10.png, dazu menu.png
const pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const [w,h]=[+process.argv[2]||1100,+process.argv[3]||560];
(async()=>{const b=await pw.chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome'});const g=await b.newPage({viewport:{width:w,height:h}});g.on('pageerror',e=>console.log('FEHLER',e.message));
await g.route('**/fonts.g*/**',require('./schrift.js'));await g.goto('file://'+process.cwd()+'/test.html');await g.waitForTimeout(300);await g.screenshot({path:'menu.png'});
const x=[13,12,30,40,30,2,24,14,10,28,42];
for(let l=0;l<11;l++){await g.evaluate(([l,x])=>{G.play(l);G.p.x=x*40;G.p.y=40;for(let i=0;i<340;i++)G.step()},[l,x[l]]);await g.waitForTimeout(500);await g.screenshot({path:`s${l+1}.png`})}
await b.close()})()
