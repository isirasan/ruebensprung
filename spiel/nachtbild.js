// Festes Nachtbild (Level 5) zum Vergleich vor/nach Änderungen: node nachtbild.js datei.png
const pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
(async()=>{const b=await pw.chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome'});const g=await b.newPage({viewport:{width:1300,height:640},reducedMotion:'reduce'});
await g.route('**/fonts.g*/**',require('./schrift.js'));await g.addInitScript(()=>{window.requestAnimationFrame=()=>0});
await g.goto('file://'+process.cwd()+'/test.html');
await g.evaluate(()=>{G.play(4);G.p.x=2200;G.p.y=40;for(let i=0;i<300;i++)G.step();G.draw(1,900)});
await g.screenshot({path:process.argv[2]});await b.close()})()
