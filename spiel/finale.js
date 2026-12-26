// Finale: Spieler-Programm gegen die Riesenschnecke (echte Physik, Eingaben alle 0,1 s), Regeln des Kampfs, Musik, Bilder f*.png
const fs=require('fs'),pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const ok=(n,v)=>{console.log(v?'ok  ':'FAIL',n);if(!v)process.exitCode=1};
(async()=>{const b=await pw.chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome'});const x=await b.newContext({viewport:{width:393,height:780},deviceScaleFactor:2,hasTouch:true,isMobile:true});await x.route('**/fonts.g*/**',require('./schrift.js'));
const g=await x.newPage(),errs=[];g.on('pageerror',e=>errs.push(e.message));await g.goto('file://'+process.cwd()+'/test.html');await g.waitForTimeout(300);
await g.evaluate(()=>{
 // slip: Anteil falscher Eingaben, lag: Reaktionszeit in 0,1 s
 window.bot=(slip,lag,seed=1)=>{const L=10;G.play(L);G.mode='test';const R=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
  const plan=[],seen=[],hits=[];let held=0,hp=3,hop=0;
  for(let t=0;t<3000&&!G.done;t++){const p=G.p,b=G.boss;seen.push({x:b.x,d:b.d,st:b.st,q:b.q,s:G.slime.map(o=>({...o}))});const v=seen[Math.max(0,seen.length-1-lag)];
   let d=1,j=0;const cx=p.x+13,arena=p.x>=b.a-2,top=b.floor-120;
   if(b.st==='dead'||!arena){ // laufen, über Lücken und Schnecken springen
     const col=Math.floor((p.x+26+18)/40),row=Math.floor((p.y+34)/40);
     const gap=p.floor&&!G.at(col,row).solid&&!G.at(col,row).oneway,foe=G.foes.some(f=>!f.dead&&f.x>p.x&&f.x-p.x<95&&Math.abs(f.y-p.y)<40);
     if(gap||foe)hop=5;j=hop>0;hop--;
   }else{const dx=v.x-cx,a=Math.abs(dx);
     const danger=v.st==='roll',open=v.st==='crawl'||v.st==='dizzy'||v.st==='spit';
     if(danger){d=0;if(p.floor&&Math.sign(-dx)===v.d&&a<150)hop=6}
     else if(v.st==='shell'){d=a<170?(cx<b.a+120?1:cx>b.b-120?-1:-Math.sign(dx)):0}
     else if(open){d=Math.sign(dx);if(p.floor&&a<135&&a>60)hop=6;if(p.floor&&a<=60){d=-d}if(!p.floor&&a<14)d=0}
     else d=+(v.st==='sleep');
     if(v.s.some(o=>Math.abs(o.x-cx)<70&&o.vy>0&&p.floor))hop=4;
     j=hop>0;hop--}
   if(R()<slip){d=[-1,0,1][R()*3|0];j=R()<.5}
   j=+j;G.key.left=+(d<0);G.key.right=+(d>0);if(j&&!held)G.press();if(!j&&held)G.release();held=j;
   plan.push([1,0,-1].indexOf(d)*2+j);for(let k=0;k<12&&!G.done;k++)G.step();
   if(b.hp<hp){hp=b.hp;hits.push(+(t/10).toFixed(1))}}
  return{done:G.done,sec:plan.length/10,deaths:G.deaths,hits,hp,plan,drops:G.coins.filter(c=>c.hit).length}}});
let best=null;
for(const [slip,lag] of [[0,0],[0,2],[.05,2],[.15,2],[.3,3]]){const n=slip?20:1,r=[];for(let i=1;i<=n;i++){const q=await g.evaluate(([s,l,i])=>bot(s,l,i*7919),[slip,lag,i]);r.push(q);if(q.done&&(!best||q.deaths<best.deaths||q.deaths===best.deaths&&q.sec<best.sec))best=q}
 const m=k=>{const a=r.map(q=>q[k]).sort((a,b)=>a-b);return a[a.length>>1]};console.log(`Fehler ${slip*100}%, Reaktion ${lag/10} s: geschafft ${r.filter(q=>q.done).length}/${n}, Zeit ${m('sec')} s, Fehlversuche ${m('deaths')}`,n<2?r[0].hits+' hp '+r[0].hp:'')}
ok('Finale schaffbar: '+best?.sec+' s, '+best?.deaths+' Fehlversuche',best?.done);if(best)fs.writeFileSync('plan10.json',JSON.stringify(best.plan));
// Regeln
const r=await g.evaluate(()=>{const o={},b0=()=>{G.play(10);G.mode='test';const b=G.boss;G.p.x=b.home-260;G.p.y=b.floor-34;for(let i=0;i<20;i++)G.step();return b};
 let b=b0();o.wach=b.st;for(let i=0;i<150;i++)G.step();o.kriecht=b.st;
 const hit=()=>{G.p.x=b.x-13;G.p.y=b.floor-130;G.p.vy=150;for(let i=0;i<20;i++)G.step()};
 hit();o.treffer=[b.hp,b.st];hit();o.imHaus=b.hp;
 G.p.x=b.a+4;G.p.y=b.floor-34;G.p.vy=0;const d=G.deaths;for(let i=0;i<900&&G.deaths===d;i++){G.p.x=b.a+4;G.step()}o.rolltAn=[G.deaths-d,b.hp,b.st,Math.round(b.x-b.home)];
 o.zu=!!G.open.C;for(let k=0;k<2;k++){b.st='crawl';b.q=0;hit()}o.ende=[b.hp,b.st,!!G.open.C];
 G.reset();o.neu=[b.hp,b.st,!!G.open.C];return o});console.log(JSON.stringify(r));
ok('Kampfregeln',r.wach==='wake'&&r.kriecht==='crawl'&&r.treffer+''==='2,shell'&&r.imHaus===2&&r.rolltAn+''==='1,2,crawl,0'&&!r.zu&&r.ende+''==='0,dead,true'&&r.neu+''==='3,sleep,false');
// Bilder
const pose=async(n,st,q,px,extra='')=>{await g.evaluate(([st,q,px,extra])=>{G.play(10);const b=G.boss;G.mode='test';G.p.x=b.a+px;G.p.y=b.floor-34;b.x=b.ox=b.a+330;b.hp=st==='sleep'?3:2;if(st==='sleep')b.x=b.ox=b.home;for(let i=0;i<300;i++){b.st='sleep';b.q=-9;G.p.floor=false;const a=b.a;b.a=1e9;b.x=b.ox;try{G.step()}catch{}b.a=a;b.x=b.ox}b.x=b.ox=st==='sleep'?b.home:b.a+330;b.st=st;b.q=q;b.shot=false;eval(extra);window.keepB={...b}},[st,q,px,extra]);
 await g.evaluate(()=>{G.mode='menu';for(let i=0;i<4;i++)G.draw(1,900)});await g.waitForTimeout(50);await g.screenshot({path:n})};
await g.evaluate(()=>{G.play(10);const b=G.boss;G.p.x=b.home-290;G.p.y=b.floor-34;for(let i=0;i<300;i++)G.step()});await g.waitForTimeout(120);await g.screenshot({path:'f1.png'});await pose('f2.png','crawl',1,180);await pose('f3.png','spit',.5,180);await pose('f4.png','roll',.5,180,'b.spin=1');await pose('f5.png','dizzy',.5,180);await pose('f6.png','dead',2,180,'b.hp=0');
// Musik: jede Melodie wird offline berechnet und gemessen
const mus=await g.evaluate(async()=>{const o={};for(const n in G.tunes){const t=G.tunes[n],e=30/t.bpm,len=e*64+3;const a=new OfflineAudioContext(1,44100*len,44100);const band=G.newBand(a);for(let i=0;i<64;i++)G.playBeat(a,band.g,t,i,.1+i*e);
  const d=(await a.startRendering()).getChannelData(0);let m=0,s=0;d.forEach(v=>{m=Math.max(m,Math.abs(v));s+=v*v});
  // Zusammenklang: auf den Zählzeiten 1 und 3 soll die Melodie im Akkord liegen
  let off=[];for(let i=0;i<64;i+=4){const q=+t.line[i];if(q&&![0,2,4].includes((q-t.chords[i>>3]+14)%7))off.push(`Takt ${(i>>3)+1}`)}
  o[n]={laenge:t.line.length,sek:+(e*64).toFixed(0),spitze:+m.toFixed(3),dB:+(10*Math.log10(s/d.length)).toFixed(1),neben:off.join()}}return o});console.log(JSON.stringify(mus,null,1));
ok('Musik: 64 Achtel, keine Übersteuerung, Töne passen',Object.values(mus).every(m=>m.laenge===64&&m.spitze<.7&&!m.neben));
// Schalten
await g.reload();await g.waitForTimeout(200);const tune=()=>g.evaluate(()=>G.tune);ok('vor Berührung still',await tune()==='');
await g.locator('.lv').nth(0).tap();await g.waitForTimeout(250);ok('Frühling',await tune()==='fruehling');
for(const [l,n] of [[2,'sommer'],[6,'herbst'],[9,'winter'],[10,'fruehling']]){await g.evaluate(l=>G.play(l),l);await g.waitForTimeout(80);ok('Level '+(l+1)+' '+n,await tune()===n)}
await g.evaluate(()=>{G.boss.st='crawl'});await g.waitForTimeout(80);ok('Kampfmusik',await tune()==='finale');
await g.evaluate(()=>{G.boss.st='dead'});await g.waitForTimeout(80);ok('danach wieder Frühling',await tune()==='fruehling');
await g.locator('#snd').tap();await g.waitForTimeout(80);ok('Ton aus = Musik aus',await tune()==='');await g.locator('#snd').tap();
await g.locator('#open').tap();await g.locator('#mus').tap();await g.waitForTimeout(80);ok('Musik aus, Ton an',await tune()===''&&await g.textContent('#snd2')==='Ton: an');await g.locator('#mus').scrollIntoViewIfNeeded();await g.screenshot({path:'f7.png'});
await g.reload();ok('bleibt aus',await g.textContent('#mus')==='Musik: aus');
ok('keine Skriptfehler '+errs,!errs.length);await b.close()})()
