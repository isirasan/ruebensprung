// Bilder der neuen Blöcke im Handyformat und Prüfung von Eis, Pilz, Schalter, Tor
const pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
(async()=>{const b=await pw.chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome'});
const ctx=await b.newContext({viewport:{width:393,height:780},deviceScaleFactor:2,hasTouch:true,isMobile:true});await ctx.route('**/fonts.g*/**',require('./schrift.js'));
const ok=(n,v)=>{console.log(v?'ok  ':'FAIL',n);if(!v)process.exitCode=1},errs=[];
const g=await ctx.newPage();g.on('pageerror',e=>errs.push(e.message));
await g.goto('file://'+process.cwd()+'/test.html');await g.waitForTimeout(300);
let n=0;const snap=()=>g.screenshot({path:`n${n++}.png`});
const shot=async(l,col,row)=>{await g.evaluate(([l,col,row])=>{if(l>=0)G.play(l);G.p.x=col*40+7;G.p.y=row*40+6;G.p.vx=G.p.vy=0;for(let i=0;i<150;i++)G.step()},[l,col,row]);await g.waitForTimeout(250);await snap()};
await shot(5,5,7);await shot(5,31,4);await shot(5,72,6);await shot(6,7,9);
await g.evaluate(()=>{G.p.x=287;G.p.y=246;G.step()});await g.waitForTimeout(170);await snap();await g.waitForTimeout(500);await snap();
await shot(-1,25,4);await shot(-1,29,9);await shot(6,64,9);
const r=await g.evaluate(()=>{const out={};const run=(l,col)=>{G.play(l);G.p.x=col*40;G.p.y=286;G.p.vy=0;for(let i=0;i<20;i++)G.step();G.p.vx=245;const x=G.p.x;for(let i=0;i<300;i++)G.step();return Math.round(G.p.x-x)};
 out.erde=run(5,1);out.eis=run(5,42);
 G.play(5);G.p.x=1247;G.p.y=200;G.p.vy=0;let m=999;for(let i=0;i<400;i++){G.step();if(i>60)m=Math.min(m,G.p.y)}out.pilzFelder=(7*40-34-m)/40;
 const rows=G.levels[6].rows;out.fehlt=G.checkLevel(rows.map(r=>r.replace('a','.')));out.fehltB=G.checkLevel(rows.map(r=>r.replaceAll('B','.')));
 G.play(6);G.p.x=287;G.p.y=246;G.step();out.offen={...G.open};G.reset();out.nachNeustart={...G.open};return out});
console.log(JSON.stringify(r));
ok('Eis rutscht weiter als Erde',r.eis>r.erde*3);ok('Pilz wirft über 4 Felder hoch',r.pilzFelder>4&&r.pilzFelder<5.5);
ok('fehlender Schalter und fehlendes Tor werden gemeldet',r.fehlt.length===1&&r.fehltB.length===1);
ok('Schalter öffnet Tor, Neustart schließt es',r.offen.A===true&&!Object.keys(r.nachNeustart).length);
ok('keine Skriptfehler '+errs,!errs.length);await b.close()})()
