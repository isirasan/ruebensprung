// Bilder der neuen Blöcke, Gegner und Power-ups: node bilder2.js -> x*.png
const pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright'),fs=require('fs');
const lv=JSON.parse(fs.readFileSync('roh.json')).filter(l=>l.nr>100);
(async()=>{const b=await pw.chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome'});
const g=await(await b.newContext({viewport:{width:1000,height:480}})).newPage();g.on('pageerror',e=>console.log('FEHLER',e.message));
await g.route('**/fonts.g*/**',require('./schrift.js'));await g.goto('file://'+process.cwd()+'/test.html');await g.waitForTimeout(300);
for(const [k,i,x,t] of [[1,0,30,1],[2,1,16,2.4],[3,2,12,1],[4,3,24,1],[5,4,8,1],[6,5,12,2.6],[7,6,9,.6],[8,7,8,1]]){
 await g.evaluate(([l,x,t])=>{G.begin({...l,id:'x'},-1);G.p.x=x*40;G.p.y=60;G.p.inv=99;for(let i=0;i<t*120;i++)G.step();if(l.name==='Möhrenrakete'){G.item='L';G.uses=3;G.useItem();for(let i=0;i<5;i++)G.step()}if(l.name==='Die erste Krähe'){G.item='s';G.uses=4;G.p.y-=80;G.useItem()}G.p.inv=0},[lv[i],x,t]);
 await g.waitForTimeout(60);await g.screenshot({path:`x${k}.png`})}
await g.evaluate(()=>{G.openEditor({...G.blank(),id:'e'})});await b.close()})()
