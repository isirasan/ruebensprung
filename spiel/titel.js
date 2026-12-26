// Titelbildschirm, Levelauswahl und Tafeln in sechs Bildschirmformaten, dazu die Bedienung. Bilder t-*.png
const pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const ok=(n,v)=>{console.log(v?'ok  ':'FAIL',n);if(!v)process.exitCode=1};
(async()=>{const b=await pw.chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome'}),errs=[];
const open=async(w,h,touch)=>{const x=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:touch?2:1,hasTouch:touch,isMobile:touch});await x.route('**/fonts.g*/**',require('./schrift.js'));const g=await x.newPage();g.on('pageerror',e=>errs.push(e.message));await g.goto('file://'+process.cwd()+'/test.html#titel');await g.waitForTimeout(1300);return g};
const inside=g=>g.evaluate(()=>{const l=[...document.querySelectorAll('#title button,#logo,#maker,#version')].map(e=>e.getBoundingClientRect());return l.every(r=>r.left>=0&&r.top>=0&&r.right<=innerWidth&&r.bottom<=innerHeight)&&l.every((r,i)=>l.every((q,j)=>i>=j||r.right<=q.left+1||q.right<=r.left+1||r.bottom<=q.top+1||q.bottom<=r.top+1))});
await Promise.all([[393,780,1],[360,600,1],[780,360,1],[820,1180,1],[1024,768,0],[1440,810,0],[2200,900,0],[640,320,1]].map(async([w,h,t])=>{
 const g=await open(w,h,!!t),n=`${w}x${h}`;ok(n+' Titel: alles im Bild, nichts überlappt',await inside(g)&&await g.isVisible('#t-play'));await g.screenshot({path:`t-${n}.png`});
 await g.click('#t-list');await g.waitForTimeout(700);ok(n+' alle Kartenbilder',await g.evaluate(()=>G.shots.size)>=11);ok(n+' Auswahl nicht zu breit',await g.evaluate(()=>{const m=document.getElementById('menu');return m.scrollWidth<=m.clientWidth}));await g.screenshot({path:`t-${n}-liste.png`});
 await g.evaluate(()=>{G.play(0);G.time=12.3;G.p.x=G.goals[0].x+5;G.p.y=G.goals[0].y+6;G.step()});await g.waitForTimeout(500);await g.screenshot({path:`t-${n}-ziel.png`});
 await g.evaluate(()=>{G.play(2);G.lives=1;G.p.y=900});await g.waitForTimeout(600);await g.screenshot({path:`t-${n}-weg.png`});
}));
const g=await open(393,780,true),vis=s=>g.isVisible(s),txt=s=>g.textContent(s),mode=()=>g.evaluate(()=>G.mode);
ok('neu: Spielen',await txt('#t-play')==='Spielen');await g.tap('#t-play');ok('startet Level 1',await txt('#open')==='Level 1'&&await mode()==='play'&&!await vis('#title'));
await g.evaluate(()=>{G.p.x=900;G.p.y=60;for(let i=0;i<200;i++)G.step()});await g.tap('#open');
const state=()=>g.evaluate(()=>JSON.stringify([G.p.x,G.p.y,G.foes.map(f=>[f.x,f.y]),G.coins.map(c=>c.hit),G.scene.label,G.grid.map(r=>r.join('')),G.time]));
const s0=await state();await g.evaluate(()=>{G.shots.clear();for(const l of G.levels)G.snapshot(l,10)});ok('Kartenbilder lassen den pausierten Level unverändert',s0===await state());
await g.tap('#home');ok('zurück zum Titel, Weiterspielen',await vis('#title')&&!await vis('#menu')&&await txt('#t-play')==='Weiterspielen');
await g.tap('#t-list');ok('Pause überlebt den Weg über die Auswahl',await vis('#resume')&&await txt('#resume')==='Weiterspielen');await g.tap('#home');
await g.tap('#t-play');ok('weitergespielt am selben Ort',await mode()==='play'&&await g.evaluate(()=>G.p.x)>800);
await g.keyboard.press('Escape');await g.tap('#home');await g.tap('#t-snd');ok('Ton aus',await g.getAttribute('#t-snd','aria-pressed')==='false'&&await g.getAttribute('#snd','aria-pressed')==='false'&&await g.isDisabled('#t-mus'));await g.tap('#t-snd');await g.tap('#t-mus');ok('Musik aus',await txt('#mus')==='Musik: aus');
await g.tap('#t-edit');ok('Editor vom Titel',await vis('#edit')&&!await vis('#title'));await g.tap('#eback');ok('Editor führt zur Auswahl',await vis('#menu')&&await txt('#resume')==='Weiter mit Level 1');
await g.keyboard.press('Escape');ok('Escape zum Titel',await vis('#title'));await g.evaluate(()=>document.activeElement.blur());await g.keyboard.press('Enter');ok('Enter startet',await mode()==='play');
{const {version,notizen,seite}=require('./neuigkeiten.js');
await g.keyboard.press('Escape');await g.tap('#home');ok('Version unten rechts',await txt('#version')==='v'+version&&await g.evaluate(()=>{const r=document.getElementById('version').getBoundingClientRect();return innerWidth-r.right<20&&innerHeight-r.bottom<14}));
ok('Change Notes nur mit Eintrag',await g.isEnabled('#t-notes')===!!notizen[version]&&seite('9.9').__NONOTES__===' disabled'&&seite('9.9',{'9.9':['x']}).__NONOTES__==='');
for(const [k,t] of [['credits','MIT-Lizenz'],['notes','Version '+version]]){await g.evaluate(k=>{document.getElementById('t-'+k).disabled=false},k);await g.tap('#t-'+k);ok(k+' offen',await vis('#'+k)&&(await txt('#'+k)).includes(t));await g.waitForTimeout(100);await g.screenshot({path:`t-${k}.png`});
 await g.keyboard.press('Escape');ok(k+' zu mit Escape, Titel bleibt',!await vis('#'+k)&&await vis('#title'));await g.tap('#t-'+k);await g.tap(`#${k}x`);ok(k+' zu mit Knopf',!await vis('#'+k)&&await mode()==='title')}
await g.tap('#t-credits');for(const d of await g.locator('#credits summary').all())await d.tap();ok('Lizenztexte vollständig',(await txt('#credits')).includes('Mit Unterstützung durch KI erstellt')&&!/Flow/.test(await txt('#credits'))&&(await txt('#credits')).includes('THE SOFTWARE IS PROVIDED "AS IS"')&&(await txt('#credits')).includes('OTHER DEALINGS IN THE FONT SOFTWARE'));
{const c=await g.context().newCDPSession(g);await c.send('Input.synthesizeScrollGesture',{x:200,y:600,yDistance:-300});ok('Credits lassen sich schieben',await g.evaluate(()=>document.querySelector('#credits>div').scrollTop)>100)}
await g.tap('#creditsx');await g.evaluate(()=>{document.getElementById('t-notes').disabled=true});await g.waitForTimeout(100);await g.screenshot({path:'t-notes-aus.png'});await g.tap('#t-play')}
ok('Herstellerhinweis',await txt('#maker')==='Ein Spiel von Christian Gießler'&&(await g.content()).split('Ein Spiel von').length===2);
ok('neuer Name',await g.title()==='Kraut und Rüben'&&await g.getAttribute('#title h1','aria-label')==='Kraut und Rüben');
ok('neuer und alter Leveltext lesbar',await g.evaluate(()=>{const l={...G.demo,name:'Mein Beet'},n=G.asText(l),o=n.replace('Kraut-und-Rüben-Level','Rübensprung-Level');return n.startsWith('Kraut-und-Rüben-Level: Mein Beet')&&[n,o].every(t=>{const q=G.fromText(t).level;return q.name===l.name&&q.scene===l.scene&&q.rows.join()===l.rows.join()})}));
ok('keine Skriptfehler '+errs,!errs.length);await b.close()})();
