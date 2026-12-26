// Bilder der Gegner im Handyformat, Prüfung von Ton und Spielstand (mit nachgebauter Datenbank)
const pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const ok=(n,v)=>{console.log(v?'ok  ':'FAIL',n);if(!v)process.exitCode=1};
(async()=>{const b=await pw.chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome'});
const mk=async()=>{const x=await b.newContext({viewport:{width:393,height:780},deviceScaleFactor:2,hasTouch:true,isMobile:true});await x.route('**/fonts.g*/**',require('./schrift.js'));return x};
const url='file://'+process.cwd()+'/test.html',ctx=await mk(),g=await ctx.newPage(),errs=[];g.on('pageerror',e=>errs.push(e.message));
await g.goto(url);await g.waitForTimeout(300);
const shot=async(n,l,col,row,steps)=>{await g.evaluate(([l,col,row,steps])=>{G.play(l);G.p.x=col*40+7;G.p.y=row*40+6;for(let i=0;i<steps;i++){G.step()}},[l,col,row,steps]);await g.waitForTimeout(60);await g.screenshot({path:n})};
await shot('g1.png',7,3,7,150);await shot('g2.png',8,4,7,200);await shot('g3.png',9,4,9,150);await shot('g4.png',8,42,7,170);
// Nahaufnahme aller Gegner
await g.evaluate(()=>{const L=G.levels;L.push({name:'Test',rows:['...............','...............','.........N.....','...P........F..','.....I.........','.....#..M..S...'].map((r,i)=>r).slice(0,3).concat(['.P..I...M..S.F.','###############','###############'])});G.play(L.length-1);for(let i=0;i<1200&&!(G.foes.find(f=>f.ch==='M').up>=28);i++){G.p.x=47;G.p.y=86;G.p.vy=0;G.step()}});
await g.waitForTimeout(30);await g.screenshot({path:'g8.png',clip:{x:0,y:400,width:393,height:220}});await g.evaluate(()=>G.levels.pop());
// Verhalten: Fall von oben und Berührung von der Seite
const r=await g.evaluate(()=>{const out={};
 const drop=(l,ch,want)=>{G.play(l);const f=G.foes.find(f=>f.ch===ch);for(let i=0;i<800&&want&&!(f.up>=want);i++){G.p.x=5;G.step()}
  G.p.x=f.x+4;G.p.y=f.y-40;G.p.vy=200;const d=G.deaths;for(let i=0;i<40&&!f.dead&&G.deaths===d;i++)G.step();return f.dead?'besiegt':G.deaths>d?'verletzt':'nichts'};
 out.S=drop(0,'S');out.I=drop(7,'I');out.M=drop(8,'M',28);out.N=drop(9,'N');
 G.play(8);const f=G.foes[0];while(f.up>0)G.step();let d=G.deaths;G.p.x=f.x+4;G.p.y=f.y+6;for(let i=0;i<20;i++)G.step();out.unten=G.deaths-d;for(let i=0;i<400&&G.deaths===d;i++)G.step();out.oben=G.deaths-d;return out});
console.log(JSON.stringify(r));
ok('Gegner',r.S==='besiegt'&&r.I==='verletzt'&&r.M==='besiegt'&&r.N==='besiegt'&&r.unten===0&&r.oben===1);
// Ton
await g.evaluate(()=>G.play(0));await g.locator('#jump').tap();await g.waitForTimeout(200);
ok('Ton läuft nach Berührung',await g.evaluate(()=>G.audio?.state)==='running');
await g.locator('#snd').tap();ok('Ton aus',await g.getAttribute('#snd','aria-pressed')==='false');
console.log('Pegel',JSON.stringify(await g.evaluate(async()=>{const o={};for(const n in G.sounds){const a=new OfflineAudioContext(1,44100,44100);G.ring(a,G.mixer(a),n);const d=(await a.startRendering()).getChannelData(0);let m=0,e=0;d.forEach((v,i)=>{m=Math.max(m,Math.abs(v));if(Math.abs(v)>.005)e=i});o[n]=[+m.toFixed(2),+(e/44100).toFixed(2)]}return o})));
// Spielstand
const fin=(p,t,n)=>p.evaluate(([t,n])=>{G.play(0);G.coins.slice(0,n).forEach(c=>{G.p.x=c.x-13;G.p.y=c.y-17;G.p.vy=0;G.step()});G.foes.forEach(f=>f.dead=1);const o=G.goals[0];for(let i=0;i<t*120;i++){G.p.x=47;G.p.y=286;G.step()}G.p.x=o.x+5;G.p.y=o.y+6;G.step()},[t,n]);
await fin(g,5,3);ok('erster Lauf ohne Bestzeit-Zeile',!await g.locator('#rec').isVisible());
await fin(g,3,1);ok('neue Bestzeit: '+await g.textContent('#rec'),(await g.textContent('#rec'))==='Neue Bestzeit!');await g.screenshot({path:'g5.png'});
await g.reload();await g.waitForTimeout(300);const card=await g.locator('.lv span').first().textContent();ok('nach Neuladen: '+card,/^3,\d s, 3\/14/.test(card));
ok('Ton bleibt aus',await g.getAttribute('#snd','aria-pressed')==='false');ok('Weiter: '+await g.textContent('#resume'),await g.textContent('#resume')==='Weiter mit Level 2');await g.screenshot({path:'g6.png'});
await g.locator('#wipe').scrollIntoViewIfNeeded();await g.screenshot({path:'g7.png'});
await g.locator('#wipe').tap();ok('Rückfrage',Object.keys(await g.evaluate(()=>G.saved.best)).length===1);await g.locator('#wipe').tap();
ok('gelöscht',!await g.locator('#wipe').isVisible()&&!await g.locator('#resume').isVisible());await g.reload();ok('bleibt gelöscht',!Object.keys(await g.evaluate(()=>G.saved.best)).length);
await g.evaluate(()=>localStorage.setItem('ruebensprung-spielstand','{"best":{"Erste Sprünge":{"time":"<b>","drops":null}},"round":"x"}'));await g.reload();ok('kaputter Stand schadet nicht',await g.locator('.lv').count()===11);
// zwei Geräte, eine Datenbank
let store=null,sets=0;const dev=async()=>{const x=await mk();await x.exposeFunction('dbSet',s=>{store=s;sets++});await x.exposeFunction('dbGet',()=>store);
 await x.addInitScript(()=>{const cb=[];const snap=async()=>{const s=await dbGet();cb.forEach(f=>f({exists:!!s,data:()=>JSON.parse(s),metadata:{fromCache:false}}))};window.sync=snap;
  window.claude={use:async n=>n==='user'?{id:async()=>'u1'}:{doc:p=>({onSnapshot:f=>{cb.push(f);snap()},set:async v=>{await dbSet(JSON.stringify(v));snap()}})}}});
 const p=await x.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(url);await p.waitForTimeout(300);return p};
const A=await dev();await fin(A,5,2);await A.waitForTimeout(150);const B=await dev();
ok('zweites Gerät sieht Stand',/2\/14/.test(await B.locator('.lv span').first().textContent()));
await fin(B,2,0);await B.waitForTimeout(150);await A.evaluate(()=>sync());await A.waitForTimeout(100);
const m=await A.evaluate(()=>G.saved.best['Erste Sprünge']);ok('zusammengeführt '+JSON.stringify(m)+', Schreibvorgänge '+sets,m.time<3&&m.drops===2&&sets===2);
await B.evaluate(()=>document.getElementById('pick').click());await B.locator('#wipe').tap();await B.locator('#wipe').tap();await B.waitForTimeout(150);await A.evaluate(()=>sync());await A.waitForTimeout(100);
ok('Löschen gilt auf beiden',!Object.keys(await A.evaluate(()=>G.saved.best)).length);
ok('keine Skriptfehler '+errs,!errs.length);await b.close()})()
