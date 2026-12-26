// Leveleditor: malen, zoomen, rückgängig, testen, speichern, teilen, Abgleich zweier Geräte. Bilder e*.png
const pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const ok=(n,v)=>{console.log(v?'ok  ':'FAIL',n);if(!v)process.exitCode=1};
(async()=>{const b=await pw.chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome'}),errs=[];
const x=await b.newContext({viewport:{width:393,height:700},deviceScaleFactor:2,hasTouch:true,isMobile:true});await x.route('**/fonts.g*/**',require('./schrift.js'));
const g=await x.newPage();g.on('pageerror',e=>errs.push(e.message));const url='file://'+process.cwd()+'/test.html';await g.goto(url);await g.waitForTimeout(300);
const vis=s=>g.locator(s).isVisible(),cdp=await x.newCDPSession(g),shot=n=>g.screenshot({path:n}),E=f=>g.evaluate(f);
const touch=(type,...pts)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map(([x,y],id)=>({x,y,id}))});
const at=(i,r)=>g.evaluate(([i,r])=>{const q=document.getElementById('ecv').getBoundingClientRect();return[q.left+(i+.5)*G.cell-G.ex,q.top+(r+.5)*G.cell-G.ey]},[i,r]);
const drag=async(...cs)=>{const p=[];for(const q of cs)p.push(await at(...q));await touch('touchStart',p[0]);for(const q of p.slice(1))await touch('touchMove',q);await touch('touchEnd');await g.waitForTimeout(40)};
const rows=()=>E(()=>G.ed.rows),ch=async(i,r)=>(await rows())[r][i],pick=async c=>{if(c==='.')return g.locator('#rub').tap();const t=await g.getAttribute(`#kit [data-ch="${c}"]`,'data-group');await g.locator('#tabs button',{hasText:t}).tap();await g.locator(`#kit [data-ch="${c}"]`).tap()},way=w=>g.locator(`[data-way=${w}]`).tap();
await shot('e0.png');ok('eigener Bereich anfangs versteckt',!await vis('#own'));
await g.evaluate(()=>localStorage.setItem('ruebensprung-spielstand',JSON.stringify({round:0,best:{'Erste Sprünge':{time:12.3,drops:5}}})));await g.reload();await g.waitForTimeout(300);
await g.locator('#editor').tap();await g.waitForTimeout(150);ok('Knopf öffnet Editor',await vis('#edit')&&!await vis('#menu'));await shot('e1.png');
ok('leerer Level wird nicht gespeichert',await E(()=>G.mine.length===0));
ok('Knöpfe mindestens 44 breit, Leiste passt',await E(()=>[...document.querySelectorAll('#edit button')].filter(b=>b.offsetParent).every(b=>{const r=b.getBoundingClientRect();return r.width>=43.9&&r.height>=43.9&&r.right<=393&&r.bottom<=innerHeight})));
await pick('=');await drag([3,5],[6,5]);ok('Strich ohne Lücken',(await rows())[5].slice(2,8)==='.====.');
await pick('o');await drag([3,4],[6,4]);await pick('S');await drag([5,7],[8,7]);ok('Figur folgt dem Finger',(await rows())[7].split('S').length===2&&await ch(8,7)==='S');
await pick('P');await drag([2,7]);ok('nur ein Start',(await rows()).join('').split('P').length===2&&await ch(2,7)==='P');
await way('box');await pick('#');await drag([4,2],[6,1]);ok('Rechteck',(await rows())[1].slice(4,7)==='###'&&(await rows())[2].slice(4,7)==='###');
await g.locator('#undo').tap();ok('rückgängig',await ch(4,1)==='.');await g.locator('#redo').tap();ok('wiederholt',await ch(4,1)==='#');await g.locator('#undo').tap();
await way('pen');await pick('.');await drag([4,4]);ok('Radierer',await ch(4,4)==='.');
// zwei Finger: zoomen, kein Strich
{const before=(await rows()).join(),c0=await E(()=>G.cell);await pick('^');const [a,y]=await at(4,3);await touch('touchStart',[a,y]);await touch('touchStart',[a,y],[a+60,y]);for(let i=1;i<8;i++)await touch('touchMove',[a-i*3,y],[a+60+i*3,y]);await touch('touchEnd');await g.waitForTimeout(50);
ok('Zoomen mit zwei Fingern malt nicht',before===(await rows()).join()&&await E(()=>G.cell)>c0*1.3);await g.locator('#zout').tap();
const e0=await E(()=>G.ex);await way('hand');await touch('touchStart',[250,200]);await touch('touchMove',[150,200]);await touch('touchEnd');ok('Verschieben',await E(()=>G.ex)>e0+80&&before===(await rows()).join());await way('pen')}
await shot('e2.png');
// Hinweise
ok('fertiger Level ohne Hinweis',await g.locator('#gaps button').count()===0);
await E(()=>G.openEditor(G.ed));await pick('a');await drag([4,7]);ok('Hinweis: '+await g.textContent('#gaps'),(await g.textContent('#gaps')).includes('Gelbes Tor fehlt'));
await g.locator('#try').tap();ok('unfertig startet nicht',await vis('#edit')&&await E(()=>G.mode)==='edit');
await g.locator('#gaps button').first().tap();ok('Hinweis wählt Block',await g.getAttribute('#kit [data-ch="A"]','aria-pressed')==='true');await shot('e3.png');await g.locator('#undo').tap();
ok('Prüfungen stimmen überein',await E(()=>{const L=G.blank().rows,put=(s)=>{const r=[...L];r[3]='.'+s.padEnd(39,'.');return r};
 return ['','a','A','aA','b','bB','R','RC','C','abAB','F'].every(s=>{const r=put(s);return !G.gaps(r).filter(x=>!x[2]).length===!G.checkLevel(r).length})&&[...'PF'].every(c=>{const r=L.map(x=>x.replace(c,'.'));return G.gaps(r).some(x=>!x[2])&&G.checkLevel(r).length})}));
// Optionen
await g.locator('#more').tap();await shot('e4.png');await g.locator('#name').fill('Omas <b>Beet</b>');await g.selectOption('#scene','winternacht');await g.locator('[id="w+"]').tap();await g.locator('[id="h+"]').tap();
ok('Größe, Name, Jahreszeit',await E(()=>G.ed.rows.length===11&&G.ed.rows[0].length===45&&G.ed.rows[10].endsWith('#####')&&G.ed.name==='Omas <b>Beet</b>'&&G.ed.scene==='winternacht'));
ok('Tippen im Namen startet nichts',await(async()=>{await g.locator('#name').press('5');return E(()=>G.mode==='edit')})());await g.locator('#name').fill('Omas Beet');
await g.locator('#share').tap();await g.waitForTimeout(80);const code=await g.inputValue('#box');ok('kurzer Code, '+code.length+' Zeichen',/^KUR1:[A-Za-z0-9+/]+\.$/.test(code)&&code.length<260);await shot('e5b.png');await g.locator('[data-form=text]').tap();const txt=await g.inputValue('#box');await shot('e5.png');await g.locator('#textx').tap();
// Testen
await g.locator('#try').tap();await g.waitForTimeout(300);ok('Test läuft',await E(()=>G.mode)==='play'&&!await vis('#edit')&&await g.textContent('#open')==='Editor');await shot('e6.png');
await g.locator('#open').tap();ok('zurück in den Editor',await vis('#edit'));
await g.locator('#try').tap();await E(()=>{G.p.x=G.goals[0].x+5;G.p.y=G.goals[0].y+6;G.step()});await g.waitForTimeout(60);await shot('e7.png');
ok('Ziel: '+await g.textContent('#res'),await vis('#end')&&await g.textContent('#next')==='Weiter bearbeiten');
ok('Bestzeiten der festen Level unberührt',await E(()=>JSON.stringify(G.saved.best)==='{"Erste Sprünge":{"time":12.3,"drops":5}}'));
await g.locator('#next').tap();ok('weiter bearbeiten, Bestzeit da',await vis('#edit')&&await E(()=>!!G.ed.best));
await g.locator('#try').tap();await E(()=>{for(let i=0;i<3;i++){G.p.y=9999;G.step()}});await g.waitForTimeout(50);ok('Leben weg: '+await g.textContent('#leave'),await vis('#over'));await g.locator('#leave').tap();
await g.locator('#eback').tap();await g.waitForTimeout(100);ok('Karte in der Auswahl',await g.locator('#ownlist .mine').count()===1);await E(()=>document.getElementById('menu').scrollTop=0);await shot('e8.png');
await g.reload();await g.waitForTimeout(300);await g.locator('[data-shelf=own]').tap();ok('nach Neuladen noch da',await g.locator('#ownlist .mine').count()===1&&(await g.textContent('#ownlist')).includes('Omas Beet'));
await g.locator('#ownlist .lv').tap();ok('Karte spielt',await E(()=>G.mode)==='play');await g.locator('#open').tap();ok('Level-Knopf führt zur Auswahl',await vis('#menu'));
await g.locator('#resume').tap();ok('Weiterspielen',await E(()=>G.mode)==='play');await g.locator('#open').tap();
// Einfügen
await g.locator('#ownlist .b').first().tap();await g.locator('#more').tap();await g.locator('#paste').tap();
const take=async t=>{if(!await vis('#text'))await g.locator('#ownin').tap();await g.locator('#box').fill(t);await g.locator('#textok').tap();await g.waitForTimeout(80)},err=()=>g.textContent('#texte'),told=()=>g.textContent('#ownsay');
await take('hallo');ok('Fehler: '+await err(),await vis('#text'));await shot('e5c.png');
await take(code.slice(0,-30));ok('halber Code: '+await err(),/nicht vollständig/.test(await err()));
await take(code.slice(0,60)+(code[60]==='A'?'B':'A')+code.slice(61));ok('Tippfehler: '+await err(),/beschädigt/.test(await err()));
await take('KUR2:abc.');ok('fremde Nummer: '+await err(),/neueren/.test(await err()));
await take(code);ok('doppelt: '+await told(),await E(()=>G.mine.length===1)&&/schon/.test(await told()));
const other=txt.replace('Omas Beet','Opas Beet');await take('Schau mal, mein Level!\n\n'+other+'\n\nViel Spaß');ok('alter Leveltext: '+await told(),await E(()=>G.mine.length===2&&G.mine[0].rows.join()===G.mine[1].rows.join()&&G.mine[1].scene==='winternacht'&&G.mine[0].id!==G.mine[1].id));await shot('e8b.png');
{const c2=await g.evaluate(t=>G.toCode(t),txt.replace('Omas Beet','Tantes Beet'));await take('Hier: '+c2.replace(/(.{40})/g,'$1\n> ')+' Viel Spaß!');ok('Code mit Umbrüchen und Begleittext: '+await told(),await E(()=>G.mine.length===3&&G.mine[2].name==='Tantes Beet'))}
// alle exportieren, löschen, wieder importieren; Datei
await g.locator('#ownout').tap();await g.waitForTimeout(80);const allCode=await g.inputValue('#box');ok('alle in einem Code: '+allCode.length+' Zeichen',await g.textContent('#texth')==='3 Level exportieren');
{const [d]=await Promise.all([g.waitForEvent('download'),g.locator('#file').tap()]);await d.saveAs('alle.txt');ok('Datei '+d.suggestedFilename(),d.suggestedFilename()==='kraut-und-rueben-eigene-level.txt'&&require('fs').readFileSync('alle.txt','utf8').split('Kraut-und-Rüben-Level:').length===4)}await g.locator('#textx').tap();
for(let i=0;i<2;i++){await g.locator('#ownlist .mine').nth(1).locator('.b',{hasText:'Löschen'}).tap();if(!i){await shot('e8c.png');await g.locator('#dropx').tap();ok('Behalten',await g.locator('#ownlist .mine').count()===3);await g.locator('#ownlist .mine').nth(1).locator('.b',{hasText:'Löschen'}).tap()}await g.locator('#dropok').tap()}ok('gelöscht: '+await told(),await g.locator('#ownlist .mine').count()===1);
await take(allCode);ok('Sicherung zurück: '+await told(),await g.locator('#ownlist .mine').count()===3&&/2 Level sind importiert. Einen hattest/.test(await told()));
await g.locator('#ownlist .mine').nth(1).locator('.b',{hasText:'Löschen'}).tap();await g.locator('#dropok').tap();await g.locator('#ownin').tap();await g.setInputFiles('#pickfile','alle.txt');await g.waitForTimeout(120);ok('Datei importiert: '+await told(),await g.locator('#ownlist .mine').count()===3);
await g.locator('#ownin').tap();await g.keyboard.press('Escape');ok('Escape schließt nur die Tafel',!await vis('#text')&&await vis('#menu'));
// Speichern im Editor
await g.locator('#ownnew').tap();await g.locator('#save').tap();await shot('e12.png');await g.locator('#savename').fill('Probe');await g.keyboard.press('Enter');await g.waitForTimeout(80);ok('Speichern: '+await told(),await vis('#own')&&await E(()=>G.owned().at(-1).name==='Probe'&&JSON.parse(localStorage['ruebensprung-eigene']).some(l=>l.name==='Probe')));await shot('e13.png');
for(const n of ['Probe','Tantes Beet','Opas Beet'])if(await g.locator('.mine',{hasText:n}).count()){await g.locator('.mine',{hasText:n}).locator('.b',{hasText:'Löschen'}).tap();await g.locator('#dropok').tap()}
await take(other);
ok('alle festen Level überstehen Text und zurück',await E(()=>G.levels.every(l=>{const r=G.fromText(G.asText(l)).level;return r&&r.rows.join()===l.rows.join()&&r.scene===l.scene})));
ok('Fehlertexte',await E(()=>/Zeichen „x“/.test(G.fromText('............\n...x........').error)&&/Levelzeile 2/.test(G.fromText('............\n.............').error)&&!!G.fromText('............').error));
// großer Level: jeder feste Level im Editor, dazu 200 x 16
for(const n of [4,6,10]){await E(n=>0);await g.evaluate(n=>G.openEditor({id:'t'+n,...G.levels[n],rows:[...G.levels[n].rows]}),n);await g.waitForTimeout(80);await shot(`e9-${n}.png`)}
const ms=await E(()=>{const r=Array.from({length:16},(_,n)=>n>12?'#'.repeat(200):'..=..^.o.#'.repeat(20));r[12]='.P'+'.'.repeat(197)+'F';G.openEditor({id:'big',name:'Groß',scene:'sommertag',rows:r});for(let i=0;i<14;i++)document.getElementById('zout').click();const t=performance.now();G.paintEditor(0);const a=performance.now();for(let i=0;i<10;i++)G.paintEditor(0);return[a-t,(performance.now()-a)/10].map(Math.round)});ok('200 Felder breit, Malen ms '+ms,ms[1]<60);
// Löschen
await E(()=>G.openEditor(G.owned()[1]));await g.locator('#more').tap();await g.locator('#del').tap();ok('Löschen fragt nach',await E(()=>G.owned().length===2));await g.locator('#dropok').tap();ok('gelöscht',await g.locator('#ownlist .mine').count()===1);
// Abgleich mit nachgebauter Datenbank
const sync=await E(async()=>{const store={},subs=[];const snap=()=>({metadata:{},docs:Object.entries(store).map(([id,d])=>({id,data:()=>d}))});
 const db={collection:()=>({onSnapshot:f=>{subs.push(f);f(snap())}}),doc:p=>({set:async d=>{store[p.split('/').pop()]=d;subs.forEach(f=>f(snap()))}})};
 const first=G.mine.find(l=>!l.gone);store.fremd={id:'fremd',at:5,name:'Vom Tablet',scene:'herbsttag',rows:G.blank().rows};store.kaputt={at:9,rows:['x']};
 store[first.id]={...JSON.parse(JSON.stringify(first)),at:first.at+1000,name:'Neuer Name'};const gone=G.mine.find(l=>l.gone);store[gone.id]={...G.blank(),id:gone.id,at:1};
 G.connectOwn(db,'u');await new Promise(r=>setTimeout(r,60));
 return{namen:G.mine.filter(l=>!l.gone).map(l=>l.name),tot:!!store[gone.id].gone,kaputt:store.kaputt.at===9}});
ok('Abgleich '+JSON.stringify(sync),sync.namen.join()==='Neuer Name,Vom Tablet'&&sync.tot&&sync.kaputt);
await E(()=>G.openEditor(G.owned()[0]));await g.setViewportSize({width:760,height:350});await g.waitForTimeout(200);await shot('e10.png');
ok('Querformat',await E(()=>document.getElementById('ecv').clientWidth>450&&document.getElementById('ecv').clientHeight>250));
await g.setViewportSize({width:360,height:600});await g.waitForTimeout(200);await shot('e11.png');ok('schmales Handy: Leiste passt',await E(()=>document.getElementById('try').getBoundingClientRect().right<=360));
ok('keine Skriptfehler '+errs,!errs.length);await b.close()})();
