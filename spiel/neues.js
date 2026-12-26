// Neue Blöcke, Extras und Gegner (2026-12-25): jede Mechanik einzeln mit der echten Physik. Danach: Beispiel-Level lösbar?
const fs=require('fs'),src=fs.readFileSync('test.html','utf8').split('<script>')[1].split('</script>')[0];
const el=()=>new Proxy(function(){}, {get:(t,k)=>k===Symbol.toPrimitive?()=>0:k==='children'?[]:k==='getBoundingClientRect'?()=>({width:0}):(k in t&&k!=='name'&&k!=='length'?t[k]:t[k]=el()),set:(t,k,v)=>{t[k]=v;return true},apply:()=>el()});
globalThis.Option=class{};globalThis.document={querySelectorAll:()=>[],getElementById:el,createElement:el,addEventListener(){} ,activeElement:null};
globalThis.window=globalThis;globalThis.Path2D=class{};globalThis.devicePixelRatio=1;globalThis.ResizeObserver=class{observe(){}};globalThis.requestAnimationFrame=()=>{};globalThis.addEventListener=()=>{};
(0,eval)(src);
let bad=0;const ok=(n,v)=>{if(!v)bad++;console.log(v?'ok  ':'FAIL',n)};
const go=(...rows)=>{const w=Math.max(...rows.map(r=>r.length));G.begin({name:'x',id:'x',rows:rows.map(r=>r.padEnd(w,'.')),scene:'sommertag'},-1);if(G.mode!=='play')throw Error('Level fehlerhaft '+rows)};
const run=(s,f)=>{for(let i=0;i<s*120;i++){if(f?.(i/120))return i/120;G.step()}return -1},keys=(l,r)=>{G.key.left=l;G.key.right=r};
const F='....................F',B='#####################',E='.....................';
const foot=()=>(G.p.y+34)/40;
// Matsch
go(E,E,E,E,E,F,'.P...................','mmmmmmmmmmmmmmmmmmmmm');run(.3);let y0=G.p.y,top=y0;G.press();run(1,()=>{top=Math.min(top,G.p.y)});ok('Matsch: Sprung '+((y0-top)/40).toFixed(1)+' Felder',y0-top<85&&y0-top>60);
keys(0,1);run(.5);ok('Matsch: Tempo '+Math.round(G.p.vx),G.p.vx>90&&G.p.vx<125);
// Krümelerde
go(E,E,E,F,'.P...................','##kkkkk##############',E,B);run(.3);keys(0,1);run(.35);keys(0,0);run(.1);const f0=G.p.y;ok('Krümelerde trägt zuerst',G.p.floor);run(.8);ok('Krümelerde zerfällt',G.p.y>f0+30);ok('danach weg',G.frails.some(o=>o.gone));run(4);ok('wächst nach, nicht um die Figur',G.frails.every(o=>!o.gone||Math.abs(o.x-G.p.x)<45));
// Tontopf
go(E,E,E,E,'.t...................',E,'.P..................F',B);run(.2);G.press();run(.5);ok('Topf zerbricht von unten',G.frails[0].gone);run(1);G.release();
G.reset();ok('Neustart stellt ihn wieder her',!G.frails[0].gone);
go(E,E,E,E,E,E,'.P...t..............F',B);run(.1);G.item='E';G.uses=3;G.useItem();run(1);ok('Topf zerbricht durch Erbse',G.frails[0].gone);
go(E,E,E,E,E,'.P...................','.t..................F',B);run(1);ok('Topf trägt',G.p.floor&&!G.frails[0].gone);
// Ranke
go(E,E,'...r.................','...r##...............','...r##...............','...r##...............','.P.r##..............F',B);run(.2);keys(0,1);run(.38);keys(0,0);G.press();run(3);G.release();run(1);ok('Ranke hinauf, oben stehen: Fuß '+foot().toFixed(2),G.p.floor&&Math.abs(foot()-2)<.05);
keys(0,1);G.press();run(.5);G.release();run(.5);ok('von der Ranke weiter',G.p.x>160);
go(E,E,'...r.................','...r.................','...r.................','...r.................','.P.r................F',B);G.p.x=127;G.p.y=130;G.p.vy=0;run(.5);ok('rutscht langsam '+Math.round(G.p.vy),G.p.vy>40&&G.p.vy<=100);
// Blatt quer und hoch
go(E,E,E,E,'......P..............','......w..............',E,F.replace('.','.'),B);{let mn=1e9,mx=0,on=0,n=0;run(12,()=>{n++;on+=!!G.p.on;mn=Math.min(mn,G.p.x);mx=Math.max(mx,G.p.x)});ok('Blatt quer trägt die Figur '+[mn,mx].map(v=>(v/40).toFixed(1))+' '+(on/n).toFixed(2),on/n>.98&&mx-mn>180)}
go(E,E,E,E,'......P..............','......v..............',E,E,F,B);{let mn=1e9,mx=0,on=0,n=0;run(12,()=>{n++;on+=!!G.p.on;mn=Math.min(mn,G.p.y);mx=Math.max(mx,G.p.y)});ok('Blatt hoch trägt '+(on/n).toFixed(2),on/n>.98&&mx-mn>180);G.press();run(.1);ok('Absprung',G.p.vy<-300&&!G.p.on)}
go(E,'.....###.............',E,E,'....#.P#.............','....#.v#.............','....#..#.............','....#..#............F',B);{let bad2=0;run(12,()=>{const t=(x,y)=>G.at(Math.floor(x/40),Math.floor(y/40)).solid;if(t(G.p.x+1,G.p.y+1)||t(G.p.x+25,G.p.y+1)||t(G.p.x+1,G.p.y+32)||t(G.p.x+25,G.p.y+32))bad2++});ok('im Schacht nie eingeklemmt',!bad2)}
go(E,E,E,'...#.P.#.............','.....w...............',E,E,F,B);{let bad2=0;run(12,()=>{const t=(x,y)=>G.at(Math.floor(x/40),Math.floor(y/40)).solid;if(t(G.p.x+1,G.p.y+1)||t(G.p.x+25,G.p.y+1))bad2++});ok('Wand schiebt vom Blatt, nie eingeklemmt',!bad2)}
go('#####................','w...v................',E,E,E,E,'.P..................F',B);ok('Blatt am Rand hat gültigen Ort',G.movers.every(m=>[m.x,m.y,m.f].every(Number.isFinite)&&m.x>=-20));
// Springbohne
go(E,E,E,E,E,E,E,'.PD.................F',B);run(.2);keys(0,1);run(.3);keys(0,0);ok('Springbohne genommen',G.twice);run(.3);{y0=G.p.y;top=y0;G.press();run(.33);G.release();G.press();run(1.2,()=>{top=Math.min(top,G.p.y);G.press&&0});ok('Doppelsprung '+((y0-top)/40).toFixed(1),y0-top>200&&y0-top<260);
G.press();run(.33);G.press();run(.3);const v=G.p.vy;G.press();G.step();ok('kein dritter Sprung',G.p.vy>=v);run(1);G.lives=3;G.p.y=9999;G.step();ok('nach Lebensverlust weg',!G.twice)}
// Chili
go(E,E,E,E,E,E,E,'.PQ..I..^...S.......F',B);run(.1);keys(0,1);run(2.2);ok('Chili: Igel und Dornen egal, Leben '+G.lives,G.lives===3&&G.foes.filter(f=>f.dead).length===2);go(E,E,E,E,E,E,E,'.PQ.................F',B);keys(0,1);run(.3);keys(0,0);run(6.9);ok('Chili läuft ab '+G.hot.toFixed(1),G.hot<=0);
// Honig
go(E,E,E,E,'....oo...............',E,E,'.PG................oF',B);keys(0,1);run(.4);keys(0,0);run(1.2);ok('Honig zieht 2 Tropfen',G.coins.filter(o=>o.hit).length===2&&!G.coins[2].hit);G.pull=0;G.coins[2].x-=60;run(1);ok('Tropfen kehrt zurück',G.coins[2].x===G.coins[2].hx);
// Eisblume
go(E,E,E,E,E,E,E,'.PY...I..X..........F',B);keys(0,1);run(.3);keys(0,0);G.useItem();const ix=G.foes[0].x;run(2);ok('eingefroren',G.foes[0].x===ix&&!G.seeds.length&&G.uses===1);G.p.x=ix;G.step();ok('Berühren ungefährlich',G.lives===3&&!G.foes[0].dead);G.p.y-=60;run(.6);ok('gefrorener Igel besiegbar',G.foes[0].dead);run(3);ok('taut auf',G.frost<=0);
// Gegner
go(E,E,E,E,E,E,E,'.P........j.........F',B);{let hi=0,a=1e9,b=0;run(12,()=>{const f=G.foes[0];hi=Math.max(hi,f.y0-f.y);a=Math.min(a,f.x);b=Math.max(b,f.x)});ok('Frosch hüpft '+[hi,a/40,b/40].map(v=>v.toFixed(1)),hi>40&&b-a>150)}
go(E,E,E,E,'.....W...............',E,E,'.P..................F',B);{let d=1e9;run(6,()=>{const f=G.foes[0];d=Math.min(d,Math.hypot(f.x-G.p.x,f.y-G.p.y));return G.lives<3});ok('Wespe erreicht stehende Figur',G.lives===2);G.p.x=700;run(9);ok('Wespe kehrt um',Math.abs(G.foes[0].x-G.foes[0].home)<3&&Math.abs(G.foes[0].y-G.foes[0].y0)<3)}
go('.....####............','......Z..............',E,E,E,E,E,'.P..................F',B);{const f=G.foes[0];let lo=0;run(9,()=>{lo=Math.max(lo,f.y)});ok('Spinne seilt sich ab '+(lo-f.y0)/40,Math.abs(lo-f.y0-160)<3&&f.top===40)}
go(E,E,E,E,E,E,E,'.P......X...........F',B);{const f=G.foes[0];let n=0;run(9,()=>{n=Math.max(n,G.seeds.length);return G.lives<3});ok('Spuckkürbis trifft',G.lives===2&&n);G.lives=3;G.p.inv=0;run(.05);G.p.x=f.x;G.p.y=f.y-40;G.p.vy=200;run(.3);ok('Spuckkürbis besiegbar',f.dead)}
go(E,E,E,E,E,E,E,'.P......j.W..X.S....F',B);G.item='E';for(const f of [...G.foes]){G.uses=2;G.p.inv=9;if(f.t.chase){f.y=f.y0}f.x;G.peas.push({x:f.x+17,y:f.y+22,ox:0,oy:0,vx:0,vy:0,t:.5});G.step()}ok('Erbsen besiegen alle '+G.foes.map(f=>+!!f.dead),G.foes.every(f=>f.dead));
// alte Texte und alle neuen Zeichen
ok('Beispiel übersteht Text und zurück',G.fromText(G.asText(G.demo)).level.rows.join()===G.demo.rows.join());
ok('alle Zeichen stehen im Editor',Object.keys(G.T).every(ch=>ch==='.'||Object.values(G.kits).flat().some(k=>k[0]===ch)));
// Beispiel-Level: Suche nach einem Weg mit der echten Physik, Zustand jeweils neu abgespielt
{const N=12,A=[];for(const d of[1,0,-1])for(const j of[0,1])A.push([d,j]);let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
 const play=seq=>{G.begin({...G.demo,id:'d'},-1);let h=0,t=0;for(const a of seq){const[d,j]=A[a];keys(+(d<0),+(d>0));if(j&&!h)G.press();if(!j&&h)G.release();h=j;for(let i=0;i<N;i++){G.step();if(G.deaths)return null;if(G.done)return{done:1}}t++}return{x:G.p.x,y:G.p.y,floor:G.p.floor,safe:G.p.floor}};
 // Zellen merken sich den kürzesten Weg dorthin; von zufälligen, eher weit rechts liegenden Zellen geht es weiter
 const cells=new Map([['s',{seq:[],x:0,n:0}]]);let win=null;const t0=Date.now();let tries=0;
 while(!win&&Date.now()-t0<60000){tries++;const list=[...cells.values()].sort((a,b)=>b.x-a.x).slice(0,25),c=list.reduce((m,q)=>q.n*(.5+rnd())<m[0]?[q.n*(.5+rnd()),q]:m,[1e9,list[0]])[1];c.n++;
  let seq=[...c.seq],a=0;const len=4+rnd()*14|0;for(let i=0;i<len;i++){if(!i||rnd()<.35)a=rnd()<.7?(rnd()*2|0):rnd()*6|0;seq.push(a)}
  const r=play(seq);if(!r)continue;if(r.done){win=seq;break}
  const k=[r.x/40|0,r.y/40|0,+r.floor].join(),o=cells.get(k);if(!o||o.seq.length>seq.length)cells.set(k,{seq,x:r.x,n:o?o.n:0})}
 ok(`Beispiel-Level lösbar: ${win?win.length/10+' s':'weiteste Spalte '+(Math.max(...[...cells.values()].map(c=>c.x))/40).toFixed(1)}, ${tries} Versuche`,win);if(win)fs.writeFileSync('plandemo.json',JSON.stringify(win))}
console.log(bad?bad+' FEHLER':'alles gut');if(bad)process.exitCode=1;
