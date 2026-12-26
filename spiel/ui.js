const {execSync}=require('child_process');const root=execSync('npm root -g').toString().trim();
let pw;for(const m of['playwright','playwright-core'])try{pw=require(root+'/'+m);break}catch{}
const fs=require('fs');const ok=(n,v)=>{console.log(v?'ok  ':'FAIL',n);if(!v)process.exitCode=1};
(async()=>{const b=await pw.chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome'}).catch(()=>pw.chromium.launch());
 const ctx=await b.newContext({viewport:{width:393,height:780},hasTouch:true,isMobile:true,deviceScaleFactor:2});
 await ctx.route('**/fonts.g*/**',require('./schrift.js'));
 const g=await ctx.newPage(),errs=[];g.on('pageerror',e=>errs.push(e.message));
 await g.goto('file://'+process.cwd()+'/test.html');await g.waitForTimeout(300);
 await g.screenshot({path:'m1.png'});
 ok("11 Karten",await g.locator(".lv").count()===11);
 const vis=i=>g.locator(i).isVisible();
 for(let i=0;i<11;i++){
  if(i===0)await g.locator('.lv').nth(0).tap();else await g.locator('#next').tap();
  ok(`Level ${i+1} gestartet`,await g.evaluate(()=>G.mode)==='play'&&(await g.textContent('#open'))===`Level ${i+1}`&&!await vis('#menu'));
  if(i>4){await g.waitForTimeout(400);await g.screenshot({path:`p${i}.png`})}
  const plan=JSON.parse(fs.readFileSync(`plan${i}.json`));
  await g.evaluate(plan=>{G.reset();let held=0;for(const a of plan){const d=[1,0,-1][a>>1],j=a&1;G.key.left=+(d<0);G.key.right=+(d>0);if(j&&!held)G.press();if(!j&&held)G.release();held=j;for(let k=0;k<12&&!G.done;k++)G.step()}},plan);
  await g.waitForTimeout(80);
  ok(`Level ${i+1} Ziel im Browser, Text: `+await g.textContent('#res'),await vis('#end'));
 }
 ok('Kapitel geschafft, Weiter-Knopf da: '+await g.textContent('#won'),await vis('#next')&&(await g.textContent('#won')).includes('Gartenjahr'));await g.screenshot({path:'end.png'});
 await g.locator('#pick').tap();ok('Auswahl nach Ende, weiter mit Level 12',await vis('#menu')&&await g.textContent('#resume')==='Weiter mit Level 12');
 await g.locator('.lv').nth(1).tap();
 await g.locator('#right').dispatchEvent('pointerdown',{pointerId:1,clientX:150,clientY:700}).catch(()=>{});
 await g.waitForTimeout(400);await g.locator('#open').tap();
 const x=await g.evaluate(()=>G.p.x);await g.waitForTimeout(400);ok('bewegt und dann pausiert',x>60&&x===await g.evaluate(()=>G.p.x));
 await g.screenshot({path:'m2.png'});
 await g.locator('#resume').tap();ok('weitergespielt',await g.evaluate(()=>G.mode)==='play'&&!await vis('#menu')&&await g.evaluate(()=>G.key.right)===0);
 // Tastatur
 await g.keyboard.press('Escape');ok('Escape oeffnet',await vis('#menu'));await g.keyboard.press('Escape');ok('Escape schliesst',!await vis('#menu'));
 await g.keyboard.press('Escape');await g.keyboard.press('ArrowDown');await g.keyboard.press('Enter');ok('Pfeil+Enter = Level 3',await g.textContent('#open')==='Level 3');
 await g.keyboard.press('Escape');await g.keyboard.press('5');ok('Ziffer 5',await g.textContent('#open')==='Level 5');
 await g.keyboard.down('Space');await g.waitForTimeout(120);ok('Sprung per Taste',await g.evaluate(()=>!G.p.floor));
 await g.evaluate(()=>{for(let i=0;i<200&&!G.p.floor;i++)G.step();G.p.x=G.goals[0].x+5;G.p.y=G.goals[0].y+6;G.step()});
 for(let i=0;i<3;i++)await g.keyboard.down('Space');await g.keyboard.up('Space');await g.waitForTimeout(50);
 ok('gehaltene Leertaste klickt Ende nicht weg',await vis('#end'));
 await g.keyboard.press('Escape');await g.keyboard.press('0');ok('Ziffer 0 = Level 10',await g.textContent('#open')==='Level 10');
 // fehlerhafter Level
 await g.evaluate(()=>{G.levels[1].rows=['..','.'];G.play(1)});ok('Fehlerseite',await vis('#bad'));await g.locator('#back').tap();ok('zurueck zur Auswahl',await vis('#menu')&&!await vis('#bad'));
 await g.setViewportSize({width:780,height:360});await g.waitForTimeout(150);
 const sc=await g.evaluate(()=>{const m=document.getElementById('menu');m.scrollTop=9999;return m.scrollTop});ok('Querformat scrollt',sc>0);
 const cdp=await ctx.newCDPSession(g);await g.evaluate(()=>document.getElementById('menu').scrollTop=0);
 await cdp.send('Input.synthesizeScrollGesture',{x:300,y:250,yDistance:-150});ok('Wischen scrollt',await g.evaluate(()=>document.getElementById('menu').scrollTop)>50);
 await g.evaluate(()=>G.play(3));await g.waitForTimeout(300);await g.screenshot({path:'land.png'});
 ok('keine Skriptfehler '+errs,!errs.length);await b.close()})();
