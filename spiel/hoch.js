// Handy-Hochformat: Menü (oben, unten), Startschild und Eis neben Schnee -> h0..h7.png; misst auch die Startzeit
const pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
(async()=>{const b=await pw.chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome'});const x=await b.newContext({viewport:{width:393,height:780},deviceScaleFactor:2,hasTouch:true,isMobile:true});await x.route('**/fonts.g*/**',require('./schrift.js'));
const g=await x.newPage();g.on('pageerror',e=>console.log('FEHLER',e.message));const t=Date.now();await g.goto('file://'+process.cwd()+'/test.html');console.log('Laden ms',Date.now()-t);await g.waitForTimeout(300);
await g.screenshot({path:'h0.png'});await g.evaluate(()=>document.getElementById('menu').scrollTop=99999);await g.screenshot({path:'h1.png'});
let n=2;for(const [l,col,steps,wait] of [[0,1,60,300],[1,30,400,1100],[5,4,60,300],[8,57,400,1100],[9,63,400,1100],[7,40,400,1100]]){
 await g.evaluate(([l,col,steps])=>{G.play(l);G.p.x=col*40;G.p.y=40;for(let i=0;i<steps;i++)G.step()},[l,col,steps]);await g.waitForTimeout(wait);await g.screenshot({path:`h${n++}.png`})}
await b.close()})()
