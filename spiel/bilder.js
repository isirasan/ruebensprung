const pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
(async()=>{const b=await pw.chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome'});
const g=await(await b.newContext({viewport:{width:1300,height:640}})).newPage();g.on('pageerror',e=>console.log(e.message));
await g.goto('file://'+process.cwd()+'/test.html');await g.waitForTimeout(400);await g.screenshot({path:'d0.png'});
for(const [l,x] of [[0,2100],[2,1000],[4,2200]]){await g.evaluate(([l,x])=>{G.play(l);G.p.x=x;G.p.y=40;for(let i=0;i<150;i++)G.step()},[l,x]);await g.waitForTimeout(700);await g.screenshot({path:`d${l+1}.png`});console.log(await g.textContent('#fps'))}
await b.close()})()
