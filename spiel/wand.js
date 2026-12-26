// Klettenwände mit unregelmäßigem Tippen, wie ein Mensch: nach rechts halten, alle 0,2 bis 0,55 s springen
const G=require('./motor.js')(),{baue}=require('./bausteine.js');let sd=5;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;
for(let h=3;h<=10;h++){const t=[];for(let n=0;n<60;n++){G.begin({name:'x',id:'x',scene:'sommertag',rows:baue(`start klettenwand:${h} ziel`,h+5)},-1);G.key.left=0;G.key.right=1;let next=.5+R()*.3,up=0;while(!G.done&&G.time<30){if(G.time>next){G.press();up=G.time+.1+R()*.2;next=up+.1+R()*.25}if(up&&G.time>up){G.release();up=0}G.step()}t.push(G.time)}
 t.sort((a,b)=>a-b);console.log('Höhe',h,'Mitte',t[30].toFixed(1),'langsamster',t[59].toFixed(1))}
