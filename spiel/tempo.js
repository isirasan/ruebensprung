// Bildrate bei vierfach gebremstem Prozessor im Handyformat, je Szene 2 s
const pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
(async()=>{const b=await pw.chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome'});const x=await b.newContext({viewport:{width:393,height:780},deviceScaleFactor:2,hasTouch:true,isMobile:true});await x.route('**/fonts.g*/**',require('./schrift.js'));
const g=await x.newPage();await g.goto('file://'+process.cwd()+'/test.html');const d=await x.newCDPSession(g);await d.send('Emulation.setCPUThrottlingRate',{rate:4});
for(const l of [0,4,5,6,9]){await g.evaluate(l=>{G.play(l);G.key.right=1},l);await g.waitForTimeout(2600);console.log(l+1,(await g.textContent('#fps')).replace('\n',' '));if(l===9)await g.screenshot({path:'hud.png',clip:{x:0,y:0,width:393,height:80}})}
await b.close()})()
