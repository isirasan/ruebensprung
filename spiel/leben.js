// Leben, Power-ups und Nutzen-Knopf: Regeln, Touch-Bedienung und Bilder l*.png
const pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const ok=(n,v)=>{console.log(v?'ok  ':'FAIL',n);if(!v)process.exitCode=1};
(async()=>{const b=await pw.chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome'});
const mk=async(w,h)=>{const x=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:2,hasTouch:true,isMobile:true});await x.route('**/fonts.g*/**',require('./schrift.js'));const g=await x.newPage();g.on('pageerror',e=>errs.push(e.message));await g.goto('file://'+process.cwd()+'/test.html');await g.waitForTimeout(300);return[g,x]};
const errs=[],[g,ctx]=await mk(393,780),vis=s=>g.locator(s).isVisible();
const r=await g.evaluate(()=>{const o={},go=(l,x,y)=>{G.play(l);G.mode='test';if(x!=null){G.p.x=x*40+7;G.p.y=y*40+6}},st=n=>{for(let i=0;i<n;i++)G.step()},grab=(l,ch)=>{go(l);const q=G.gifts.find(q=>q.ch===ch);G.p.x=q.x-13;G.p.y=q.y-17;G.step();return q};
 grab(1,'H');o.herz=G.lives;grab(1,'K');o.blatt=G.shield;
 go(2);const pit=()=>{G.p.y=G.levels[0].rows.length*40+400;G.step()};pit();o.grube=[G.lives,G.p.inv>1];
 // Dornen mit Kohlblatt, danach kurz unverwundbar, danach nicht mehr
 go(2,7,7);G.shield=true;G.step();o.schutz=[G.lives,G.shield,G.p.inv>1];for(let i=0;i<400&&G.lives===3;i++){G.p.x=287;G.step()}o.danach=[G.lives];
 // Neustart: unverwundbar gegen Gegner, Grube zählt trotzdem
 go(0);pit();pit();o.zwei=G.lives;
 // Pusteblume
 grab(1,'U');o.beutel=[G.item,G.uses];st(60);const y0=G.p.y;G.useItem();let top=1e9,t=0,vmax=0;while(t<600){G.step();t++;top=Math.min(top,G.p.y);if(G.p.glide>0)vmax=Math.max(vmax,G.p.vy);if(G.p.floor)break}o.flug=[+((y0-top)/40).toFixed(1),+(t/120).toFixed(2),Math.round(vmax),G.uses,G.p.glide];
 G.useItem();G.useItem();o.leer=[G.item,G.uses];G.useItem();
 // Rettung aus der Grube
 go(0,12,7);G.item='U';G.uses=1;G.p.y=300;st(12);G.key.right=1;G.useItem();for(let i=0;i<500&&!G.p.floor&&G.lives===3;i++){if(i>50)G.key.right=0;G.step()};G.key.right=0;o.rettung=[G.lives,G.p.floor];
 // Erbsen gegen jeden Gegner
 for(const [n,l,ch] of [['schnecke',0,'S'],['igel',7,'I'],['maulwurf',8,'M'],['falter',9,'N']]){go(l);const f=G.foes.find(f=>f.ch===ch);if(ch==='M')while(f.up<28)G.step();G.p.x=f.x-90;G.p.y=f.y+6;G.p.vy=0;G.p.face=1;G.item='E';G.uses=1;G.useItem();for(let i=0;i<60&&!f.dead;i++)G.step();o[n]=!!f.dead}
 // Riesenschnecke: Erbsen prallen ab
 go(10);const B=G.boss;G.p.x=B.home-120;G.p.y=B.floor-34;G.p.face=1;B.st='crawl';G.item='E';G.uses=1;G.useItem();st(40);o.boss=[B.hp,G.peas.length];
 // Nach einem verlorenen Leben wachsen Power-ups nach, Herzen nicht. Das Kohlblatt fängt den Treffer ab, dabei wächst nichts nach
 go(1);{const hit=ch=>G.gifts.find(q=>q.ch===ch);G.gifts.forEach(q=>q.hit=1);G.lives=3;G.item='U';G.uses=1;pit();o.nach=[!hit('U').hit,!hit('K').hit,!!hit('H')?.hit,G.item,G.uses]}
 go(1);G.gifts.forEach(q=>q.hit=1);G.shield=true;G.struck();o.nachBlatt=G.gifts.every(q=>q.hit);
 // Schweben über die Wand am Ende der Arena ist nicht möglich
 go(10);G.p.x=61*40;G.p.y=60;G.key.right=1;for(let i=0;i<8;i++){G.item='U';G.uses=3;G.useItem();st(30)}G.key.right=0;o.wand=G.p.x<62*40;
 return o});
console.log(JSON.stringify(r));
ok('Leben',r.herz===4&&r.grube+''==='2,true'&&r.zwei===1);
ok('Nachwachsen',r.nach+''==='true,true,true,U,1'&&r.nachBlatt);
ok('Kohlblatt',r.blatt&&r.schutz+''==='3,false,true'&&r.danach+''==='2');
ok('Pusteblume',r.beutel+''==='U,3'&&r.leer+''===',0'&&r.rettung+''==='3,true'&&r.wand);
ok('Erbsen',r.schnecke&&r.igel&&r.maulwurf&&r.falter&&r.boss+''==='3,0');
// Touch: laufen, springen und nutzen gleichzeitig
await g.evaluate(()=>G.play(0));ok('Knopf erst mit Power-up',!await vis('#use'));
await g.evaluate(()=>{const q=G.gifts[0];G.p.x=q.x-13;G.p.y=q.y-17});await g.waitForTimeout(500);ok('Knopf da: '+await g.getAttribute('#use','aria-label'),await vis('#use'));await g.screenshot({path:'l1.png'});
const mid=async s=>{const q=await g.locator(s).boundingBox();return{x:q.x+q.width/2,y:q.y+q.height/2}},cdp=await ctx.newCDPSession(g);
const R=await mid('#right'),U=await mid('#use'),J=await mid('#jump');
await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{...R,id:1}]});await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{...R,id:1},{...U,id:2}]});await g.waitForTimeout(60);
let q=await g.evaluate(()=>[G.uses,G.peas.length,G.key.right,G.item]);await g.screenshot({path:'l2.png'});
await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[{...R,id:1}]});await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{...R,id:1},{...J,id:3}]});await g.waitForTimeout(60);
const air=await g.evaluate(()=>!G.p.floor&&G.key.right===1);await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
ok('Laufen + Nutzen + Springen '+q,q+''==='5,1,1,E'&&air);
await g.keyboard.press('KeyE');ok('Taste E',await g.evaluate(()=>G.uses)===4);
// Bilder
await g.evaluate(()=>{G.play(1);G.item='U';G.uses=3;G.shield=true;G.p.x=7*40;G.key.right=1;G.useItem();for(let i=0;i<70;i++)G.step()});await g.waitForTimeout(80);await g.screenshot({path:'l3.png'});await g.evaluate(()=>{G.key.right=0});
await g.evaluate(()=>{G.play(4);const q=G.gifts.find(q=>q.ch==='U');G.p.x=q.x-13;G.p.y=q.y-17;for(let i=0;i<60;i++)G.step()});await g.waitForTimeout(80);await g.screenshot({path:'l4.png'});
await g.evaluate(()=>{G.play(10);G.lives=4;const q=G.gifts.find(q=>q.ch==='H');G.p.x=q.x-33;G.p.y=q.y-17;G.step()});await g.waitForTimeout(150);await g.screenshot({path:'l5.png'});
ok('Leiste passt',await g.evaluate(()=>document.getElementById('fps').getBoundingClientRect().right<=393&&document.getElementById('hud').scrollWidth<=document.getElementById('hud').clientWidth));
// alle Leben weg
await g.evaluate(()=>{G.play(2);G.lives=1;G.p.y=900});await g.waitForTimeout(200);ok('Alle Leben weg: '+await g.textContent('#lost'),await vis('#over')&&await g.evaluate(()=>G.mode)==='over');await g.screenshot({path:'l6.png'});
await g.locator('#retry').tap();ok('Neustart',!await vis('#over')&&await g.evaluate(()=>[G.lives,G.mode,G.deaths,G.item,G.shield]+'')==='3,play,0,,false');
await g.evaluate(()=>{G.lives=1;G.p.y=900});await g.waitForTimeout(200);await g.locator('#leave').tap();ok('zur Auswahl',await vis('#menu')&&!await vis('#over')&&!await vis('#resume')|0||await vis('#menu'));
await g.evaluate(()=>document.getElementById('menu').scrollTop=330);await g.screenshot({path:'l7.png'});
const [k]=await mk(360,640);await k.evaluate(()=>{G.play(10);G.lives=4;G.item='E';G.uses=6;const q=G.gifts.find(q=>q.ch==='K');G.p.x=q.x-13;G.p.y=q.y-17;G.step()});await k.waitForTimeout(1300);await k.screenshot({path:'l8.png'});
const [w]=await mk(780,360);await w.evaluate(()=>{G.play(3);const q=G.gifts.find(q=>q.ch==='E');G.p.x=q.x-13;G.p.y=q.y-17});await w.waitForTimeout(500);await w.screenshot({path:'l9.png'});
const box=await w.evaluate(()=>['use','jump'].map(i=>{const r=document.getElementById(i).getBoundingClientRect();return[r.left,r.right,r.top,r.bottom].map(Math.round)}));ok('Querformat: Knöpfe getrennt '+JSON.stringify(box),box[0][1]<box[1][0]&&box[0][3]<=360);
ok('keine Skriptfehler '+errs,!errs.length);await b.close()})()
