// Vorschaubild thumb.png für die Galerie: der Titelbildschirm ohne Knöpfe
const pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
(async()=>{const b=await pw.chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome'});const g=await b.newPage({viewport:{width:1200,height:630}});
await g.goto('file://'+process.cwd()+'/index.html');await g.addStyleTag({content:'#go,.fly{display:none!important}#front>*{width:44vw!important}#logo{max-height:none!important}'});
await g.waitForTimeout(900);await g.screenshot({path:'thumb.jpg',type:'jpeg',quality:88});await b.close()})()
