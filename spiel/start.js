// Startzeit bei sechsfach gebremstem Rechner: Titel sichtbar, Kartenbilder fertig, längster Hänger
const pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
(async()=>{const b=await pw.chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome'});const x=await b.newContext({viewport:{width:393,height:780},deviceScaleFactor:2});const g=await x.newPage();const d=await x.newCDPSession(g);await d.send('Emulation.setCPUThrottlingRate',{rate:6});
const t=Date.now();await g.goto('file://'+process.cwd()+'/test.html#titel');console.log('geladen',Date.now()-t);
await g.evaluate(()=>{window.m=0;let l=performance.now();(function f(){const n=performance.now();m=Math.max(m,n-l);l=n;requestAnimationFrame(f)})()});
await g.waitForFunction(()=>G.shots.size>=11);console.log('Bilder fertig',Date.now()-t,'max Bild ms',await g.evaluate(()=>Math.round(m)));await b.close()})()
