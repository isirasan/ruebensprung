// Bilder und Bedienung des erweiterten Editors: Gruppen, Hintergrundwahl, Beispiel. Bilder n*.png
const pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const ok=(n,v)=>{console.log(v?'ok  ':'FAIL',n);if(!v)process.exitCode=1};
(async()=>{const b=await pw.chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome'}),errs=[];
const x=await b.newContext({viewport:{width:393,height:700},deviceScaleFactor:2,hasTouch:true,isMobile:true});await x.route('**/fonts.g*/**',require('./schrift.js'));
const g=await x.newPage();g.on('pageerror',e=>errs.push(e.message));await g.goto('file://'+process.cwd()+'/test.html');await g.waitForTimeout(300);
const E=(f,a)=>g.evaluate(f,a),shot=n=>g.screenshot({path:n}),tab=t=>g.locator('#tabs button',{hasText:t}).tap(),fits=()=>E(()=>[...document.querySelectorAll('#edit button')].filter(b=>b.offsetParent&&!b.closest('#looks')).every(b=>{const r=b.getBoundingClientRect();return r.width>=43.9&&r.height>=43.9&&r.right<=innerWidth+.5&&r.bottom<=innerHeight+.5}));
// ein Level der vorigen Version samt Bestzeit muss erhalten bleiben
await E(()=>{localStorage.setItem('ruebensprung-eigene',JSON.stringify([{id:'alt1',name:'Alter Level',scene:'winternacht',at:5,rows:G.blank().rows.map(r=>r.replace('....','.oS.')),best:{time:7.5,drops:1}}]));localStorage.setItem('ruebensprung-spielstand',JSON.stringify({round:0,best:{'Erste Sprünge':{time:12.3,drops:5}}}))});
await g.reload();await g.waitForTimeout(300);ok('alter Level und Bestzeiten da',await E(()=>G.mine[0].best.time===7.5&&G.mine[0].scene==='winternacht'&&G.saved.best['Erste Sprünge'].time===12.3)&&(await g.textContent('#ownlist')).includes('7,5 s'));
await g.locator('[data-shelf=own]').tap();await g.locator('#ownlist .b').first().tap();await g.waitForTimeout(150);await shot('n1.png');
for(const [i,t] of ['Blöcke','Extras','Gegner','Tore'].entries()){await tab(t);await g.waitForTimeout(60);ok(t+' passt',await fits());await g.locator('#tray').screenshot({path:`n2-${i}.png`})}
await tab('Hintergrund');await g.waitForTimeout(700);await shot('n3.png');ok('elf Vorschaubilder',await g.locator('#looks canvas').count()===11);ok('jetziger markiert und sichtbar',await E(()=>{const r=document.querySelector('#looks [aria-pressed=true]').getBoundingClientRect();return r.left>=0&&r.right<=innerWidth}));
{const cdp=await x.newCDPSession(g),q=await g.locator('#looks').boundingBox(),s0=await E(()=>document.getElementById('looks').scrollLeft);
 const T=(type,X)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:X?[{x:X,y:q.y+40}]:[]});await T('touchStart',60);for(let i=60;i<330;i+=15){await T('touchMove',i);await g.waitForTimeout(16)}await T('touchEnd');await g.waitForTimeout(200);ok('Streifen lässt sich mit dem Finger schieben',await E(()=>document.getElementById('looks').scrollLeft)<s0-100)}
await g.locator('[data-scene=herbsttag]').tap();await g.waitForTimeout(250);await shot('n4.png');ok('Hintergrund gewechselt und gespeichert, Bestzeit bleibt',await E(()=>{const l=JSON.parse(localStorage['ruebensprung-eigene'])[0];return l.scene==='herbsttag'&&l.best.time===7.5}));
await g.locator('#try').tap();await g.waitForTimeout(200);ok('Test zeigt denselben Hintergrund',await E(()=>G.scene.label)==='Herbsttag');await g.locator('#open').tap();
await g.locator('#rub').tap();ok('Radierer gewählt',await g.getAttribute('#rub','aria-pressed')==='true'&&await g.locator('#kit').isVisible());
await g.locator('#more').tap();await g.waitForTimeout(60);await shot('n5.png');await g.locator('#demo').tap();await g.waitForTimeout(200);ok('Beispiel geöffnet',await E(()=>G.ed.name.startsWith('Beispiel')&&G.mine.length===2));
await E(()=>{for(let i=0;i<14;i++)document.getElementById('zout').click()});await g.waitForTimeout(100);await shot('n6.png');
const ms=await E(()=>{const t=performance.now();for(let i=0;i<10;i++)G.paintEditor(0);return (performance.now()-t)/10});ok('Malen '+ms.toFixed(1)+' ms',ms<50);
// Spielbilder
await g.locator('#try').tap();
const spots=[2,9,17,25,33,41,48,56,63,70,78];
for(const c of [3,15,30,45,58,74,88]){await E(c=>{G.p.x=c*40;G.p.y=100;G.p.inv=9;G.p.vy=0},c);for(let i=0;i<4;i++)await g.waitForTimeout(90);await shot(`n7-${c}.png`);await E(()=>{G.lives=3})}
await E(()=>{G.hot=5;G.pull=5;G.frost=4;G.twice=true;G.p.x=500;G.p.y=200;G.p.inv=0});await g.waitForTimeout(120);await shot('n8.png');
await g.locator('#open').tap();await tab('Hintergrund');for(const [w,h] of [[360,600],[760,350]]){await g.setViewportSize({width:w,height:h});await g.waitForTimeout(200);await shot(`n9-${w}.png`)}
await tab('Blöcke');await g.waitForTimeout(80);await shot('n10.png');await g.setViewportSize({width:360,height:600});await g.waitForTimeout(150);ok('360 breit passt',await fits());await shot('n11.png');
ok('keine Skriptfehler '+errs,!errs.length);await b.close()})();
