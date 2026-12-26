// Neuerungen vom 2026-12-26 einzeln mit der echten Physik: Wasserrinne, Wechselblüte, Rasensprenger, Klettenwand, Maulwurfsgang, Krähe, Nashornkäfer, Möhrenrakete, Zaubersaat
const G=require('./motor.js')();
let bad=0;const ok=(n,v)=>{if(!v)bad++;console.log(v?'ok  ':'FAIL',n)};
const go=(...rows)=>{const w=Math.max(...rows.map(r=>r.length));G.begin({name:'x',id:'x',rows:rows.map(r=>r.padEnd(w,'.')),scene:'sommertag'},-1);if(G.mode!=='play')throw Error('Level fehlerhaft '+rows)};
const run=(s,f)=>{for(let i=0;i<s*120;i++){if(f?.(i/120))return i/120;G.step()}return -1},keys=(l,r)=>{G.key.left=l;G.key.right=r};
const E='.....................',B='#####################',F='....................F',S='.P..................F';
keys(0,0);
// Rinne
go(E,E,E,E,E,F,'..P..................','>>>>>>>>>>>>>>>>>>>>>');let x=G.p.x;run(1);ok('Rinne trägt '+Math.round(G.p.x-x),Math.abs(G.p.x-x-95)<4);
keys(0,1);run(.3);x=G.p.x;run(.5);ok('mit der Strömung '+Math.round((G.p.x-x)*2),Math.abs((G.p.x-x)*2-340)<6);x=G.p.x;G.press();run(.5);ok('Schwung bleibt im Sprung',Math.abs((G.p.x-x)*2-340)<6);G.release();keys(0,0);
go(E,E,E,E,E,F,'...........P.........','<<<<<<<<<<<<<<<<<<<<<');keys(0,1);run(.3);x=G.p.x;run(.5);ok('gegen die Strömung '+Math.round((G.p.x-x)*2),Math.abs((G.p.x-x)*2-150)<6);keys(0,0);run(8);ok('am Rand bleibt sie stehen',G.p.x===0&&G.lives===3);
go(E,E,E,E,E,F,'..P..#...............','>>>>>>>>>>>>>>>>>>>>>');run(3);ok('Wand hält die Strömung auf',G.p.x===5*40-26);
// Wechselblüte
go(E,E,E,E,'.P...................','.uuu.nnn.............',E,F,B);run(1.9);ok('rote zuerst offen',G.p.floor&&!G.frails[0].gone&&G.frails[3].gone);run(.4);ok('nach 2 s Wechsel, Figur fällt',!G.p.floor&&G.frails[0].gone&&!G.frails[3].gone);run(2);ok('wieder zurück',!G.frails[0].gone&&G.frails[3].gone);
go(E,E,E,E,E,E,S,B.replace('##','#n').slice(0,21));G.p.x=40;G.p.y=7*40+3;let stuck=0;G.reset();run(.2);
go(E,E,E,E,E,'.P.n................F',B,B);run(.2);G.p.x=3*40+5;G.p.vx=0;run(2.5);ok('öffnet sich nicht um die Figur',G.frails[0].gone&&Math.abs(G.p.x-125)<2);keys(1,0);run(.4);keys(0,0);run(.1);ok('danach öffnet sie sich',!G.frails[0].gone);G.reset();ok('Neustart beginnt mit Rot',G.frails[0].gone);
// Rasensprenger
go(E,E,E,E,E,E,S,'###i#################',B);G.p.x=127;let hi=1e9;run(3,()=>{hi=Math.min(hi,G.p.y+34)});let h=(7*40-hi)/40;ok('Strahl hebt '+h.toFixed(1)+' Felder',h>4.2&&h<5);let lo=0;run(3,()=>{lo=Math.max(lo,G.p.y+34)});ok('oben schwebt sie',(7*40-lo)/40>3.6);
go(E,E,E,'...##................',E,E,S,'###i#################',B);G.p.x=127;run(3);ok('Strahl endet an der Decke',G.p.y>=4*40-1&&G.jets[0].h===120);
// Klettenwand
go(E,E,'.....h...............','.....h...............','.....h...............','.....h...............','.P...h..............F',B);G.p.x=5*40-26;G.p.y=100;G.p.vy=400;keys(0,1);run(.3);ok('rutscht langsam '+Math.round(G.p.vy),G.p.vy<=71);G.press();G.step();ok('Wandsprung nach links',G.p.vy<-600&&G.p.vx<-200);G.release();
G.reset();keys(0,1);run(.6);let up=run(6,()=>{const t=Math.floor(G.time*10)%4;if(!t)G.press();else if(t===3)G.release();return G.p.floor&&G.p.y<2*40});ok('allein durch Halten und Springen hinauf in '+up.toFixed(1)+' s',up>0);keys(0,0);G.release();
go(E,E,'.....#...............','.....#...............','.....#...............','.....#...............','.P...#..............F',B);G.p.x=5*40-26;G.p.y=100;keys(0,1);run(.2);G.press();G.step();ok('gewöhnliche Wand: kein Wandsprung',G.p.vy>0);keys(0,0);G.release();
// Maulwurfsgang
go(E,E,E,E,E,E,'.P.O...#....O..O..O.F',B);keys(0,1);run(.7,()=>G.p.x>400);keys(0,0);ok('durch den Gang',Math.abs(G.p.x-12*40-7)<20);run(1);ok('nicht gleich zurück',G.p.x>400);keys(0,1);run(.2);keys(1,0);run(.35);keys(0,0);ok('zurück geht es auch: '+Math.round(G.p.x),G.p.x<200);
go(E,E,E,E,E,E,'.P.O................F',B);keys(0,1);run(1);keys(0,0);ok('einzelner Gang tut nichts',G.p.x>200);
// Krähe
go(E,E,'........V............',E,E,E,S,B);{const f=G.foes[0];let lo=0,a=1e9,b=0;run(12,()=>{lo=Math.max(lo,f.y);a=Math.min(a,f.x);b=Math.max(b,f.x)});ok('Krähe stößt herab '+((lo-f.y0)/40).toFixed(1)+', fliegt '+((b-a)/40).toFixed(1),lo-f.y0>150&&lo-f.y0<170&&b-a>280)}
{const f=G.foes[0];G.p.x=f.x;G.p.y=f.y-30;G.p.vy=200;run(.2);ok('Krähe besiegbar',f.dead)}
// Nashornkäfer
go(E,E,E,E,E,E,'.P......J...........F',B);{const f=G.foes[0],m=new Set();let v=0;G.p.x=150;run(4,()=>{const o=f.x;m.add(f.m);v=Math.max(v,Math.abs(f.x-f.ox)*120);return G.lives<3});ok('Käfer stürmt los '+Math.round(v)+', trifft',G.lives===2&&m.has(1)&&m.has(2)&&v>200);
 G.p.x=600;G.p.inv=0;run(3,()=>f.m===3);G.p.x=f.x;G.p.y=6*40+6;G.p.inv=0;const l=G.lives;run(.3);ok('schwindlig ist er harmlos',f.m===3&&G.lives===l);G.p.y-=60;G.p.vy=100;run(.4);ok('Käfer besiegbar',f.dead)}
// Möhrenrakete
go(E,E,E,E,E,E,'.P..I.S.t...........F',B);run(.1);G.item='L';G.uses=3;x=G.p.x;G.useItem();run(.3);ok('Rakete '+((G.p.x-x)/40).toFixed(1)+' Felder, Igel besiegt',G.foes[0].dead&&G.lives===3&&G.p.x-x>150);G.useItem();run(.4);ok('zerbricht Topf',G.frails[0].gone&&G.uses===1);
go(E,E,E,E,E,E,'.P..^...............F',B);run(.1);G.item='L';G.uses=3;G.useItem();run(.4);ok('über Dornen',G.lives===3);
// Zaubersaat
go(E,E,E,E,E,S,'##...................',E);G.item='s';G.uses=4;keys(0,1);run(.45);G.useItem();keys(0,0);run(.3);ok('Blatt trägt über der Grube',G.p.floor&&G.uses===3&&G.pads.length===1);G.press();run(.2);ok('Absprung vom Blatt',G.p.vy<-200);G.release();run(4,()=>!G.pads.length);run(1.5);ok('Blatt verschwindet',!G.pads.length&&G.lives===2);
ok('alle Zeichen stehen im Editor',Object.keys(G.T).every(ch=>ch==='.'||Object.values(G.kits).flat().some(k=>k[0]===ch)));
ok('Text und zurück',(()=>{const rows=[E,E,E,E,E,'.O..<>unih.V.J.L.s.O.',S,B];return G.fromText(G.asText({name:'q',scene:'sommertag',rows})).level.rows.join()===rows.join()})());
ok('Text mit Rinne am Rand',(()=>{const rows=[E,E,E,E,E,E,S,'>>>>>>>>>>>##<<<<<<<<'];return G.fromText(G.asText({name:'q',scene:'sommertag',rows})).level?.rows.join()===rows.join()})());
console.log(bad?bad+' FEHLER':'alles gut');if(bad)process.exitCode=1;
