// Prüft Level mit der echten Spielphysik: node pruef.js <Datei mit [{name,rows,scene}]> <Teil> <Teile>
// 1. Ohne Gegner: alle erreichbaren Orte, Tropfen und Sackgassen. 2. Mit Gegnern: ein Weg ohne Treffer, Eingaben alle 0,1 s, ohne Power-ups.
// 3. Der Weg wird von vorn nachgespielt.
// Ist das Ziel so nicht erreichbar und liegt ein Pflicht-Power-up (U, L, s, D, Q) im Level, zählt ein zweiter Durchgang mit diesen Power-ups, jedes nur mit EINEM Einsatz.
//    Dann gilt „braucht Extras“. Nach einem verlorenen Leben wachsen Power-ups nach. Von jedem Ort, auch nach jedem möglichen Fehlversuch, muss das Ziel wieder erreichbar sein, sonst Sackgasse.
// 4. `min`: kleinstes Zeitfenster aller Sprünge in 0,1 s, `hart`: Summe über alle Sprünge, enge Fenster zählen viel.
const fs=require('fs'),crypto=require('crypto'),G=require('./motor.js')();
const [,,file,part=0,of=1]=process.argv,levels=JSON.parse(fs.readFileSync(file)),engine=crypto.createHash('md5').update(fs.readFileSync('rest.txt','utf8').split('// ==== Zeichenhelfer')[0]+fs.readFileSync(__filename)).digest('hex');
const N=12,acts=[[1,0],[1,1],[0,0],[0,1],[-1,0],[-1,1],[1,0,1],[1,1,1],[0,0,1]];let mit=false;const PFLICHT='ULsDQ'; // ab 6: Power-up nutzen | mit: Durchgang mit Power-ups
const halt=a=>a<6?a&6:a<8?0:2; // gleiche Richtung, ohne Sprung und Power-up
// Zaubersaat nur im Fallen über Leere säen: über Boden bringt sie nichts und bläht die Suche auf
const leer=p=>{const i=(p.x+13)/40|0;for(let r=(p.y+34)/40|0;r<G.grid.length;r++)if(G.at(i,r).solid)return false;return true};
const wahl=s=>mit&&s.it&&(s.it!=='s'||s.p.vy>100&&leer(s.p))?9:6;fs.mkdirSync('cache',{recursive:true});
const act=(a,held)=>{const [d,j,u]=acts[a];if(u)G.useItem();G.key.left=+(d<0);G.key.right=+(d>0);if(j&&!held)G.press();if(!j&&held)G.release();return j};
const PAIR=(x,y)=>(x/20|0)*64+(y/20|0)+10;
function snap(held,g,par,a){const p=G.p,s={p:{...p},o:{...G.open},t:G.time,held,g,par,a,done:G.done};
  if(G.foes.length)s.f=G.foes.map(f=>({x:f.x,y:f.y,d:f.d,dead:f.dead,up:f.up,q:f.q,m:f.m,k:f.k}));if(G.frails.length)s.r=G.frails.map(o=>o.gone?-o.q-1:o.q);if(G.seeds.length)s.s=G.seeds.map(o=>({...o}));if(mit){s.it=G.item;s.tw=G.twice;s.ho=G.hot;s.gh=G.gifts.map(g=>g.hit);s.pd=G.pads.map(o=>({...o}))}return s}
function put(s){G.p={...s.p};G.open={...s.o};G.time=s.t;G.done=s.done;G.hold=!!s.held;G.mode='play';G.lives=3;G.item=mit?s.it:null;G.uses=1;G.shield=false;if(mit){G.twice=s.tw;G.hot=s.ho;G.gifts.forEach((g,i)=>g.hit=s.gh[i]);G.pads.length=0;G.pads.push(...s.pd.map(o=>({...o})))}
  if(s.f)G.foes.forEach((f,i)=>Object.assign(f,s.f[i]));if(s.r)G.frails.forEach((o,i)=>{const v=s.r[i];o.gone=v<0;o.q=v<0?-v-1:v});
  for(const m of G.movers){G.setMover(m,s.t)}G.seeds.length=0;if(s.s)G.seeds.push(...s.s.map(o=>({...o})))}
function keyOf(foes){const p=G.p;let k=PAIR(p.x,p.y)+'|'+Math.round(p.vx/245)+Math.round(p.vy/300)+(G.hold?'h':'')+(p.floor?'f':'')+(G.open.A?'A':'')+(G.open.B?'B':'')+(G.open.C?'C':'')+(p.flow?p.flow>0?'>':'<':'')+(p.kick>0?'k':'')+(p.port?'O':'')+(p.wall>0?'w'+p.side:'');
  if(!p.floor&&(p.wall>0||p.kick>0||G.jets.some(o=>Math.abs(o.x+20-p.x-13)<60)))k+='y'+(Math.round(p.y/10)&1)+(p.kick>.05?'K':'');
  if(G.frails.some(o=>o.kind==='beat'&&Math.abs(o.x-p.x)<200))k+='~'+Math.floor(G.time%4*2);
  for(const m of G.movers)if(Math.abs(m.hx-p.x)<330)k+=','+(Math.floor((G.time*m.f+m.ph)/(Math.PI*2)*10)%10);
  G.frails.forEach((o,i)=>{if(o.kind!=='beat'&&(o.q||o.gone))if(Math.abs(o.x-p.x)<(o.kind==='pot'?200:90))k+=';'+i+(o.gone?o.kind==='pot'?'x':o.q>2?'v':'w':o.q>.28?'b':'a')});
  if(mit)k+='!'+tasche()+(G.twice&&p.twice?'t':'')+(G.hot>0?Math.ceil(G.hot*2):'')+(p.glide>0?'g'+(p.glide*2|0):'')+(p.dash>0?'d'+(p.dash*10|0):'')+G.pads.filter(o=>Math.abs(o.x+42-p.x)<120&&o.y>p.y).map(o=>'p'+(o.x/40|0)+'_'+(o.y/40|0)+(o.t<1.5?'_':'')).join('');
  if(foes){G.foes.forEach((f,i)=>{if(f.dead){if(Math.abs(f.x-p.x)<240)k+=':'+i+'x';return}if(Math.abs(f.x-p.x)>=240)return;const t=f.t;
    k+=':'+i+(t.every?Math.floor(f.q%3*4):t.drop?Math.floor(f.q%4.4*3):t.spit?Math.floor(f.q*3):t.chase?(f.x/30|0)+'_'+(f.y/30|0):t.hop?(f.x/20|0)+'_'+Math.floor(f.q%1.7*5)+f.d:t.swoop?(f.x/30|0)+'_'+Math.floor(f.q%3.6*4)+f.d:t.charge?(f.x/20|0)+(f.d>0?'r':'l')+f.m+(f.m?Math.floor(f.k*5):''):(f.x/20|0)+(f.d>0?'r':'l'))});
    for(const o of G.seeds)if(Math.abs(o.x-p.x)<200)k+='s'+(o.x/30|0)}
  return k}
const tasche=()=>mit?(G.item||'-')+(G.twice?'D':'')+(G.hot>0?'Q':'')+G.gifts.map(g=>g.hit?'x':'o').join(''):'';
function go(a,held){const d0=G.deaths,j=act(a,held);for(let i=0;i<N&&!G.done;i++){G.step();if(G.deaths!==d0)return -1;if(mit&&G.uses>1)G.uses=1}return j}
let reps=1;
function goes(a,held,k,foes){let h=go(a,held);reps=1;if(a===2&&k)while(h>=0&&!G.done&&G.p.floor&&reps<15&&keyOf(foes)===k){h=go(2,h);reps++}return h}
class Heap{constructor(){this.a=[]}push(k,v){const a=this.a;let i=a.length;a.push([k,v]);while(i){const q=i-1>>1;if(a[q][0]<=a[i][0])break;[a[q],a[i]]=[a[i],a[q]];i=q}}
  pop(){const a=this.a,r=a[0],l=a.pop();if(a.length){a[0]=l;let i=0;for(;;){let c=2*i+1;if(c>=a.length)break;if(c+1<a.length&&a[c+1][0]<a[c][0])c++;if(a[i][0]<=a[c][0])break;[a[c],a[i]]=[a[i],a[c]];i=c}}return r[1]}get size(){return this.a.length}}
function check(L,extras=false){mit=extras;
  const out={},big=L.rows.some(r=>r.includes('R'));
  G.begin({...L,id:'x'},-1);if(G.mode!=='play')return{fehler:'Level fehlerhaft '+G.checkLevel(L.rows)};
  const all=G.foes.splice(0),nc=G.coins.length,gifts=G.gifts.splice(0),boss=G.boss;if(mit){out.braucht=gifts.filter(g=>PFLICHT.includes(g.ch)).map(g=>g.ch).join('');G.gifts.push(...gifts.filter(g=>PFLICHT.includes(g.ch)));for(let i=gifts.length;i--;)if(PFLICHT.includes(gifts[i].ch))gifts.splice(i,1)}
  for(const g of gifts)G.coins.push({x:g.x,y:g.y,hx:g.x,hy:g.y});
  // --- 1. ohne Gegner
  if(big){G.boss=null;G.open={C:true}}
  const seen=new Map(),q=[snap(0,0,-1,0)],rev=[[]],goal=[],von=[],coin=new Set();seen.set(keyOf(),0);const CAP=mit?600000:260000;
  for(let h=0;h<q.length&&q.length<CAP;h++){const s=q[h];if(s.done)continue;
    for(let a=0;a<wahl(s);a++){put(s);const held=goes(a,s.held,s.k,false);G.coins.forEach((c,i)=>{if(c.hit){if(held>=0)coin.add(i);c.hit=0}});/* strenger als das Spiel: der Beutel ist danach leer, kein Schutz nach dem Treffer */if(held<0){if(mit&&!G.done){G.item=null;const n=snap(0,0,h,0);n.p.inv=0;put(n);const k=keyOf();let i=seen.get(k);if(i===undefined){i=q.length;seen.set(k,i);rev.push([]);n.k=k;q.push(n)}if(!von[i]?.includes(h))(von[i]??=[]).push(h)}continue}for(const o of G.frails)if(o.kind==='crumble'){o.q=0;o.gone=false}
      const k=(G.done?'G':'')+keyOf();let i=seen.get(k);if(i!==undefined){rev[i].push(h);continue}
      i=q.length;seen.set(k,i);rev.push([h]);if(G.done)goal.push(i);const n=snap(held,0,h,a);n.k=k;q.push(n)}
    }
  out.states=q.length;out.voll=q.length>=CAP;
  const D=new Int32Array(q.length).fill(1e6),st=[...goal];for(const i of goal)D[i]=0;for(let h=0;h<st.length;h++)for(const x of rev[st[h]])if(D[x]===1e6){D[x]=D[st[h]]+1;st.push(x)}
  const ok=k=>k,dist=new Map(),stand={};
  q.forEach((s,i)=>{const o=(s.o.A?'A':'')+(s.o.B?'B':'')+(mit?'!'+(s.it||'-')+(s.tw?'D':'')+(s.ho>0?'Q':'')+s.gh.map(g=>g?'x':'o').join(''):''),k=PAIR(s.p.x,s.p.y)+o;if(D[i]<(dist.get(k)??1e6))dist.set(k,D[i]);
    if(s.p.floor&&!s.done){const c=((s.p.x+13)/40|0)+','+((s.p.y+34)/40|0);stand[c]=stand[c]||D[i]<1e6}});
  out.fehlend=G.coins.map((c,i)=>coin.has(i)?0:[c.x/40|0,c.y/40|0,i<nc?'o':gifts[i-nc].ch]).filter(x=>x);
  out.sack=Object.keys(stand).filter(k=>!stand[k]);
  if(mit){const T=new Uint8Array(q.length),z=[...goal];for(const i of z)T[i]=1;while(z.length){const i=z.pop();for(const x of [...rev[i],...von[i]||[]])if(!T[x]){T[x]=1;z.push(x)}} // auch über verlorene Leben
    out.sack=[...new Set(q.filter((s,i)=>s.p.floor&&!s.done&&!T[i]).map(s=>((s.p.x+13)/40|0)+','+((s.p.y+34)/40|0)))]}
  if(!goal.length&&!mit&&gifts.some(g=>PFLICHT.includes(g.ch)))return check(L,true);
  if(!goal.length){const mx=q.reduce((m,s)=>Math.max(m,s.p.x),0);out.fehler='Ziel unerreichbar, weiteste Spalte '+(mx/40|0);return out}
  q.length=rev.length=0;seen.clear();
  // --- 2. mit Gegnern
  const H=()=>dist.get(PAIR(G.p.x,G.p.y)+(G.open.A?'A':'')+(G.open.B?'B':'')+(mit?'!'+tasche():''))??1e6;
  function find(from,stop,cap,w=mit?2:1.15){ // liefert die Kette der Zustände bis zum Halt
    const list=[from],heap=new Heap(),mark=new Set();put(from);mark.add(keyOf(true));from.g=0;from.j=0;from.par=-1;heap.push(0,0);let ex=0,best=1e6;
    while(heap.size&&ex<cap){const i=heap.pop(),s=list[i];ex++;
      for(let a=0;a<wahl(s);a++){put(s);const held=goes(a,s.held,s.k,true),r=reps;if(held<0)continue;const h=H();if(h>=1e6&&!G.done)continue;
        const k=keyOf(true);if(mark.has(k)&&!G.done)continue;mark.add(k);best=Math.min(best,h);const n=snap(held,s.g+r,i,a);n.n=r;n.k=k;list.push(n);
        if(stop(h)){const c=[];for(let j=list.length-1;j>=0;j=list[j].par)c.unshift(list[j]);return c}
        n.j=s.j+(!s.held&&held?.7:0);heap.push(n.g+n.j+w*h,list.length-1)}}
    out.rest=best;out.ex=ex;return null}
  G.foes.push(...all);G.boss=boss;G.reset();G.coins.length=nc;
  const s0=snap(0,0,-1,0);let chain,plan;
  chain=find(s0,()=>big?boss.st!=='sleep':G.done,150000);
  // beim Suchen darf der Endgegner nicht aufwachen, ohne dass angehalten wird
  if(!chain){out.fehler=(big?'Arena':'Ziel')+' mit Gegnern nicht gefunden, noch '+out.rest/10+' s entfernt, '+out.ex+' Schritte';const f=[...dist].filter(([k,v])=>v===out.rest)[0];if(f)out.fehler+=', bei Spalte '+(((parseInt(f[0])/64)|0)/2);return out}
  const steps=c=>c.slice(1).flatMap(s=>Array(s.n).fill(s.a));plan=steps(chain);let laps=[chain];
  if(big){
    G.reset();let held=0;for(const a of plan)held=go(a,held);
    const keepB=s=>{s.b={...boss};s.sl=G.slime.map(o=>({...o}));return s};let s=keepB(snap(held,0,-1,0));const t0=plan.length;
    while(boss.st!=='dead'){let best=null;for(let seed=1;seed<400&&!best;seed++)best=fight(boss,s,seed);
      if(!best){out.fehler='Riesenschnecke im Test nicht ohne Treffer besiegt, noch '+s.b.hp;return out}plan.push(...best.plan);s=keepB(snap(best.held,0,-1,0))}
    out.kampf=(plan.length-t0)/10;delete s.b;const c=find(s,()=>G.done,60000);if(!c){out.fehler='nach dem Kampf kein Weg';return out}plan.push(...steps(c));laps.push(c)}
  // --- 3. Nachspielen von vorn
  G.reset();{let held=0;for(const a of plan){held=go(a,held);if(held<0)break}}
  if(!G.done||G.deaths){out.fehler='Nachspielen gescheitert';return out}
  out.zeit=plan.length/10;out.plan=plan.join('');
  // --- 4. Spielraum
  let hart=0,min=9,wo=[],n=0;const test=(from,seq)=>{put(from);let held=from.held;const h0=H();for(const a of seq){held=go(a,held);if(held<0)return false;if(G.done)return true}
    const s=snap(held,0,-1,0);return !!find(s,h=>h<=h0-10||G.done||big&&G.boss&&boss.st!=='sleep',500,1.6)};
  for(const c of laps){const f=[c[0]];for(let i=1;i<c.length;i++){if(c[i].n>1){f.length=0}f.push(c[i])} // nur Stücke ohne Warten zählen
    for(let i=1;i<c.length-1;i++){if(!(acts[c[i].a][1]&&!c[i-1].held||c[i].a>5))continue;n++;let w=1;
      for(let k=1;k<=3;k++){if(!test(c[i-1],[...Array(k).fill(halt(c[i-1].a)),c[i].a]))break;w++}
      for(let k=1;k<=3&&i-1-k>=0;k++){if(!test(c[i-1-k],[c[i].a]))break;w++}
      hart+=1/w/w;min=Math.min(min,w);if(w<3)wo.push((c[i-1].p.x/40|0)+':'+w)}}
  out.hart=+hart.toFixed(2);out.min=min;out.wo=wo.join(' ');out.spruenge=n;out.gegner=all.length;return out}
function fight(b,s,seed){const s0=seed;seed*=7919;let R=()=>(seed=(seed*16807)%2147483647)/2147483647;for(let i=0;i<5;i++)R();put(s);Object.assign(b,s.b);G.slime.length=0;G.slime.push(...s.sl.map(o=>({...o})));
  const plan=[],seen=[],hp=b.hp,slip=[0,.05,.15,.3][s0%4];let hop=0,held=s.held;
  for(let t=0;t<500;t++){const p=G.p,cx=p.x+13;seen.push({x:b.x,d:b.d,st:b.st,s:G.slime.map(o=>({...o}))});const v=seen[Math.max(0,seen.length-2)];let d=1,j=0;
    if(b.hp<hp&&p.floor)return{plan,held};
    const dx=v.x-cx,a=Math.abs(dx),open=v.st==='crawl'||v.st==='dizzy'||v.st==='spit';
    if(v.st==='roll'){d=0;if(p.floor&&Math.sign(-dx)===v.d&&a<150)hop=6}
    else if(v.st==='shell')d=a<170?(cx<b.a+120?1:cx>b.b-120?-1:-Math.sign(dx)):0;
    else if(open){d=Math.sign(dx);if(p.floor&&a<135&&a>60)hop=6;if(p.floor&&a<=60)d=-d;if(!p.floor&&a<14)d=0}
    if(v.s.some(o=>Math.abs(o.x-cx)<70&&o.vy>0&&p.floor))hop=4;
    if(cx<b.a+20&&d<0)d=0;if(b.st==='dead')d=hop=0;j=hop>0;hop--;if(b.st!=='dead'&&R()<slip){d=[-1,0,1][R()*3|0];j=R()<.5}
    const A=(d>0?0:d?4:2)+(+!!j);plan.push(A);held=go(A,held);if(held<0)return null}
  return null}
levels.forEach((L,i)=>{if(i%of!=part||process.env.NUR&&!process.env.NUR.split(' ').includes(String(L.nr)))return;
  const c='cache/'+crypto.createHash('md5').update(engine+L.rows.join()).digest('hex')+'.json';let r;
  if(fs.existsSync(c))r=JSON.parse(fs.readFileSync(c));else{const t=Date.now();try{r=check(L)}catch(e){r={fehler:e.stack.slice(0,300)}}r.ms=Date.now()-t;fs.writeFileSync(c,JSON.stringify(r))}
  if(process.env.PLAN)fs.writeFileSync('cache/plan-'+(L.nr??i)+'.txt',JSON.stringify([L.name,r.plan,r.braucht]));
  console.log(String(L.nr??i).padStart(3),L.name.padEnd(26),L.rows[0].length+'x'+L.rows.length,r.fehler?'FEHLER '+r.fehler:`ok ${r.zeit} s, hart ${r.hart} min ${r.min} (${r.spruenge} Sprünge), Gegner ${r.gegner}${r.braucht?', braucht Extras '+r.braucht:''}${r.kampf?', Kampf '+r.kampf:''}`,r.voll?'UNVOLLSTÄNDIG':'',r.fehlend?.length?'fehlend '+r.fehlend.join(' '):'',r.sack?.length?'Sackgassen '+r.sack.join(' '):'',r.states,r.ms+'ms',process.env.WO?r.wo:'')});
