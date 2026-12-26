// Bausteine für die Level ab 12. Jeder Baustein ist ein Geländestück, das links und rechts auf Bodenhöhe endet.
// y zählt Felder über dem Boden: 0 ist das Feld, in dem die Rübe steht, -1 die oberste Bodenreihe.
// In levelplan.js steht je Level eine Folge wie „luecke:3 turm:6@1 wache:S,8!K“: @1 hebt das Gelände um 1, !K ersetzt den höchsten Tropfen durch ein Power-up, < spiegelt.
const G=-9; // tiefer als jeder Boden
function stueck(w){const m=new Map(),k=(x,y)=>x+','+y;const o={w,m,
  set(x,y,ch){if(x<0||x>=o.w)throw Error('neben dem Baustein: '+[x,y,ch]);ch==='.'?m.delete(k(x,y)):m.set(k(x,y),ch);return o},
  s(x,y,t){[...t].forEach((c,i)=>c!==' '&&o.set(x+i,y,c));return o},
  v(x,y,t){[...t].forEach((c,i)=>c!==' '&&o.set(x,y+i,c));return o},
  blk(x,y,w,h,ch='#'){for(let i=0;i<w;i++)for(let j=0;j<h;j++)o.set(x+i,y+j,ch);return o},
  pit(x,n,floor='.'){for(let i=0;i<n;i++){if(floor==='^'){o.set(x+i,-1,'^')}else for(let j=-1;j>=G;j--)o.set(x+i,j,'.')}return o},
  top(x,n,ch){for(let i=0;i<n;i++)o.set(x+i,-1,ch);return o}};
  for(let i=0;i<w;i++)for(let j=-1;j>=G;j--)o.set(i,j,'#');return o}
const arc=(o,x,n,y=2)=>{for(let i=0;i<n;i++)if(n<3||i%2===(n%2?0:1)||n<4)o.set(x+i,y+(i>0&&i<n-1?1:0),'o');return o};
const B={
  start:(w=5)=>stueck(w).s(1,0,'P'),
  ziel:(w=5)=>stueck(w).s(w-2,0,'F'),
  lauf:(w=6,ch='.')=>{const o=stueck(w);o.s((w>>1)-1,2,'o o');if(ch!=='.')o.s(w>>1,0,ch);return o},
  // ---- Lücken und Stege
  luecke:(n=3,ch='')=>{const o=arc(stueck(n+4).pit(2,n),2,n);if(ch)o.s(2+(n>>1),1,ch);return o},
  inseln:(n=3,k=2,b=2,ch='')=>{const o=stueck(4+n*(k+1)+b*k);let x=2;for(let i=0;i<=k;i++){o.pit(x,n);if(i%2)o.set(x+(n>>1),2,'o');x+=n;if(i<k){if(ch&&i%2===0)o.set(x+(b>>1),0,ch);o.set(x,2,'o');x+=b}}return o},
  bretter:(spec='3/1/2-3/2/2',boden='.',ch='')=>{const l=spec.split('-').map(q=>q.split('/').map(Number)),end=3,w=2+l.reduce((a,q)=>a+q[0]+q[2],0)+end+2,o=stueck(w).pit(2,w-4,boden==='^'?'^':'.');let x=2;
    l.forEach(([d,y,n],i)=>{x+=d;o.s(x,y,'='.repeat(n));o.s(x+(n>>1),y+2,'o');if(ch&&i%2===(l.length>1?1:0))o.s(x+(n>>1),y+1,ch);x+=n});return o},
  saeulen:(hs='121',d=2,b=1,boden='^',ch='')=>{const o=stueck(4+hs.length*(b+d)+d);let x=2;o.pit(2,o.w-4,boden);[...hs].forEach((h,i)=>{x+=d;o.blk(x,-1,b,+h+1);for(let j=-2;j>=G;j--)for(let a=0;a<b;a++)o.set(x+a,j,'#');if(ch&&i%2)o.set(x+(b>>1),+h,ch);else o.set(x+(b>>1),+h+1,'o');x+=b});return o},
  treppe:(h=3,b=2,ch='')=>{const o=stueck(2+h*b+4);for(let i=1;i<=h;i++){o.blk(2+(i-1)*b,0,b,i);if(i<h)o.set(2+(i-1)*b,i+1,'o')}o.blk(2+h*b,0,2,h);if(ch)o.set(2+h*b,h,ch);return o},
  // ---- Dornen
  dornen:(n=2,k=1,d=3)=>{const o=stueck(4+n*k+d*(k-1));for(let i=0;i<k;i++){o.s(2+i*(n+d),0,'^'.repeat(n));o.set(2+i*(n+d)+(n>>1),2,'o')}return o},
  dornstufen:(k=3)=>{const o=stueck(4+k*4);for(let i=0;i<k;i++){const x=2+i*4;o.blk(x,0,4,i+1);o.set(x+3,i+1,i<k-1?'.':'o');if(i<k-1)o.set(x+2,i+1,'^')}return o},
  // ---- nach oben
  turm:(h=6,art='=',ch='')=>{const o=stueck(12);o.blk(8,0,2,h);let y=2,l=(Math.ceil((h-2)/3)+1)%2;for(;y<h;y+=3,l^=1){o.s(l?1:5,y,art.repeat(2));if(y+3<h)o.set(l?1:6,y+2,'o')}o.s(8,h,'oo');if(ch)o.set(4,0,ch);return o},
  kruemelturm:(h=6)=>{const o=stueck(12);o.blk(8,0,2,h);let l=(Math.ceil((h-1)/2)+1)%2;for(let y=1;y<h;y+=2,l^=1){o.s(l?1:5,y,'kk');if(l)o.set(1,y+2,'o')}o.s(8,h,'oo');return o},
  topfdach:(ch='')=>{const o=stueck(12);o.blk(2,2,7,1).blk(2,3,1,3).blk(8,0,2,5).s(4,2,'tt').s(4,4,'oo').set(7,3,'o');if(ch)o.set(6,0,ch);return o},
  topftablett:(n=3,ch='')=>{const o=stueck(n+4).s(2,2,'t'.repeat(n)).s(2,3,'o'.repeat(n));if(ch)o.set(2+(n>>1),0,ch);return o},
  ranke:(h=5,ch='',fuss='')=>{const o=stueck(8);o.blk(3,0,4,h).v(2,1,'r'.repeat(h));o.s(4,h+1,'o');if(ch)o.set(5,h,ch);if(fuss)o.set(1,0,'.').set(2,0,'.');return o},
  rankenkette:(ys='020',d=3,l=3,ch='')=>{const n=ys.length,o=stueck(5+n*(d+1)+d);o.pit(2,o.w-4);let x=2;[...ys].forEach((y,i)=>{x+=d;o.v(x,+y,'r'.repeat(l));o.set(x,+y+l+1,'o');if(ch&&i%2)o.set(x-2,+y+l,ch);x++});return o},
  // ---- Eis und Matsch
  eis:(w=8,was='',ch='')=>{const o=stueck(w+4).top(2,w,'~');if(was)o.s(2+((w-was.length)>>1),0,was);if(ch)o.set(w-1,0,ch);o.set(3,2,'o').set(w,2,'o');return o},
  eisinseln:(n=3,k=2,b=3)=>{const o=stueck(4+n*(k+1)+b*k);let x=2;for(let i=0;i<=k;i++){o.pit(x,n);x+=n;if(i<k){o.top(x,b,'~').set(x+(b>>1),2,'o');x+=b}}return o},
  eisdach:(k=3,ch='')=>{const o=stueck(4+k*5);for(let i=0;i<k;i++){o.blk(2+i*5,0,3,i%2+1).blk(2+i*5,i%2,3,1,'~').set(3+i*5,i%2+2,'o');if(i<k-1)o.s(5+i*5,0,'^^')}if(ch)o.set(o.w-3,0,ch);return o},
  matsch:(w=7,was='',ch='')=>{const o=stueck(w+4).top(2,w,'m');if(was)o.s(2+((w-was.length)>>1),0,was);if(ch)o.set(w,0,ch);o.set(3,2,'o').set(w,1,'o');return o},
  matschinseln:(n=2,k=2,b=3)=>{const o=stueck(4+n*(k+1)+b*k);let x=2;for(let i=0;i<=k;i++){o.pit(x,n);x+=n;if(i<k){o.top(x,b,'m').set(x+(b>>1),1,'o');x+=b}}return o},
  // ---- Krümelerde
  kruemel:(n=6,was='')=>{const o=stueck(n+4).pit(2,n).top(2,n,'k');if(was)[...was].forEach((c,i)=>c!=='.'&&o.set(2+i,0,c));for(let i=1;i<n;i+=3)o.set(2+i,2,'o');return o},
  kruemelinseln:(k=3,d=2,b=1,ys='')=>{const o=stueck(4+k*(b+d)+d);o.pit(2,o.w-4);let x=2;for(let i=0;i<k;i++){x+=d;const y=+(ys[i]||0)-1;o.s(x,y,'k'.repeat(b)).set(x+(b>>1),y+2,'o');x+=b}return o},
  // ---- fahrende Blätter
  faehre:(n=11,boden='.',ch='',dach=0)=>{const o=stueck(n+4).pit(2,n,boden),m=2+(n>>1);if(boden==='^'){for(let i=0;i<n;i++)o.set(2+i,-1,'.').set(2+i,-2,'^');}o.set(m,-1,'w').s(m-2,2,'o o o');if(ch)o.set(m,2,ch);if(dach)o.blk(4,3,n-4,1);return o},
  doppelfaehre:(ch='',boden='.')=>{const o=stueck(28).pit(2,11).pit(16,10);o.set(7,-1,'w').set(21,-1,'w').s(6,2,'o o').s(20,2,'o o');if(boden==='^')for(let x=2;x<26;x++)if(x<13||x>15)o.set(x,-2,'^');if(ch)o.set(14,0,ch);return o},
  lift:(h=5,boden='.',ch='')=>{const o=stueck(10).pit(2,3,boden);o.blk(5,0,3,h).set(3,Math.max(1,h-3),'v').set(3,h+1,'o').set(6,h+1,'o');if(ch)o.set(6,h,ch);return o},
  liftkette:(k=3,d=2,boden='.',ch='')=>{const o=stueck(4+k*(1+d)+d).pit(2,k*(1+d)+d,boden);let x=2;for(let i=0;i<k;i++){x+=d;o.set(x,i%2?2:1,'v').set(x,i%2?6:5,'o');if(ch&&i<k-1)o.set(x+1+(d>>1),3,ch);x++}return o},
  // ---- Pilze
  pilz:(h=4,ch='')=>{const o=stueck(10);o.set(3,-1,'T').blk(5,0,3,h).v(3,2,'o o').set(6,h+1,'o');if(ch)o.set(6,h,ch);return o},
  pilzkette:(k=2,n=4)=>{const o=stueck(4+k+(k+1)*n);let x=2;o.pit(2,o.w-4);for(let i=0;i<k;i++){x+=n;for(let j=-2;j>=G;j--)o.set(x,j,'#');o.set(x,-1,'T').set(x,3,'o');x++}return o},
  pilzturm:()=>{const o=stueck(13);o.set(3,-1,'T').blk(5,0,3,4).set(6,3,'T').blk(8,0,3,8).set(3,2,'o').set(6,6,'o').set(9,9,'o');return o},
  pilzdornen:(n=4)=>{const o=stueck(n+6);o.set(2,-1,'T').s(3,0,'^'.repeat(n)).set(3+(n>>1),4,'o');return o},
  // ---- Schalter und Tore: s der Schalter (a oder b)
  tor:(s='a',ch='')=>{const o=stueck(12);o.s(2,2,'===').set(3,3,s).set(3,5,'o').blk(8,3,2,40).blk(8,0,1,3,s.toUpperCase());if(ch)o.set(5,0,ch);return o},
  torturm:(s='a',ch='')=>{const o=stueck(13);o.s(6,2,'==').s(2,5,'===').set(3,6,s).set(6,4,'o').set(2,8,'o').blk(9,3,2,40).blk(9,0,1,3,s.toUpperCase());if(ch)o.set(5,0,ch);return o},
  torranke:(s='a',ch='')=>{const o=stueck(12);o.blk(3,4,2,1).v(2,1,'rrrr').set(4,5,s).set(3,6,'o').blk(8,3,2,40).blk(8,0,1,3,s.toUpperCase());if(ch)o.set(6,0,ch);return o},
  torpilz:(s='a',ch='')=>{const o=stueck(12);o.set(2,-1,'T').s(4,4,'==').set(5,5,s).set(2,3,'o').blk(8,3,2,40).blk(8,0,1,3,s.toUpperCase());if(ch)o.set(5,0,ch);return o},
  torkruemel:(s='a')=>{const o=stueck(14);o.s(6,1,'kk').s(2,3,'kk').s(6,5,'kk').set(6,6,s).set(2,5,'o').blk(10,3,2,40).blk(10,0,1,3,s.toUpperCase());return o},
  torgrube:(s='a',ch='')=>{const o=stueck(15);o.pit(2,7).s(4,0,'==').s(4,3,'==').set(4,4,s).set(7,2,'o').blk(11,3,2,40).blk(11,0,1,3,s.toUpperCase());if(ch)o.set(7,1,ch);return o},
  torlift:(s='a',ch='')=>{const o=stueck(13);o.set(6,2,'v').s(2,5,'===').set(2,6,s).set(3,7,'o').blk(9,3,2,40).blk(9,0,1,3,s.toUpperCase());if(ch)o.set(4,0,ch);return o},
  torkeller:(s='a',ch='S')=>{const o=stueck(16);o.blk(2,2,9,2).s(3,0,s).set(5,0,ch).s(6,1,'o').blk(11,3,2,40).blk(11,0,1,3,s.toUpperCase());return o},
  // ---- Gegner
  wache:(ch='S',w=8,ch2='')=>{const o=stueck(w+2);o.set((w>>1)+1,0,ch);if(ch2)o.set(w-1,0,ch2);o.set(2,2,'o').set(w-1,2,'o');return o},
  posten:(ch='I',n=3,b=7)=>{const o=stueck(4+2*n+b).pit(2,n).pit(2+n+b,n);o.set(2+n+(b>>1),0,ch).set(2+n+(b>>1),3,'o').set(2+(n>>1),2,'o').set(2+n+b+(n>>1),2,'o');return o},
  maulwuerfe:(k=3,d=4)=>{const o=stueck(4+(k-1)*d+1);for(let i=0;i<k;i++){o.set(2+i*d,0,'M');if(i<k-1)o.set(4+i*d,2,'o')}return o},
  kuerbis:(h=2,d=6)=>{const o=stueck(d+6);o.blk(d+1,0,3,h).set(d+2,h,'X').set(3,2,'o').set(d,h+1,'o');return o},
  kuerbispaar:(w=8)=>{const o=stueck(w+6);o.blk(2,0,1,2).set(2,2,'o').set(w+2,0,'X').blk(w>>1,0,1,1).set((w>>1)+1,2,'o');return o},
  falter:(n=4,k=2,b=2)=>{const o=stueck(4+n*k+b*(k-1));let x=2;for(let i=0;i<k;i++){o.pit(x,n).set(x+(n>>1),1+i%2,'N').set(x+(n>>1)-1,3,'o');x+=n+b}return o},
  wespen:(w=10,k=1)=>{const o=stueck(w);for(let i=0;i<k;i++)o.set(4+i*5,4,'W');o.s(3,1,'o').s(w-3,2,'o');return o},
  spinnen:(k=3,boden='',h=4)=>{const o=stueck(4+k*4);o.blk(1,h+1,o.w-2,1);for(let i=0;i<k;i++){o.set(3+i*4,h,'Z');o.set(5+i*4,i%2?1:2,'o');if(boden)o.s(5+i*4,0,boden)}return o},
  tunnel:(w=8,ch='S',was='',hoch=2)=>{const o=stueck(w+2);o.blk(1,hoch,w,2);if(ch)o.set(1+(w>>1),ch==='Z'?hoch-1:0,ch);if(was)[...was].forEach((c,i)=>c!=='.'&&o.set(1+i,0,c));o.set(2,0,'o').set(w-1,0,'o');return o},
  // ---- Wasserrinnen
  rinne:(w=8,was='',ch='')=>{const o=stueck(w+4).top(2,w,'>');if(was)o.s(2+((w-was.length)>>1),0,was);if(ch)o.set(w,0,ch);o.set(4,2,'o').set(w,2,'o');return o},
  gegenstrom:(w=8,was='',ch='')=>{const o=stueck(w+4).top(2,w,'<');if(was)o.s(2+((w-was.length)>>1),0,was);if(ch)o.set(w,0,ch);o.set(4,2,'o').set(w,2,'o');return o},
  weitsprung:(n=5,ch='')=>{const o=stueck(n+10).top(2,5,'>').pit(7,n).set(7+(n>>1),3,'o').set(8+(n>>1),3,'o');if(ch)o.set(7+(n>>1),1,ch);return o},
  rinneninseln:(n=3,k=2,b=3,art='><')=>{const o=stueck(4+n*(k+1)+b*k);let x=2;for(let i=0;i<=k;i++){o.pit(x,n);x+=n;if(i<k){o.top(x,b,art[i%art.length]).set(x+(b>>1),2,'o');x+=b}}return o},
  // ---- Wechselblüten: u beginnt offen, n beginnt zu
  wechsel:(k=4,b=2,d=1,ys='',ch='')=>{const o=stueck(4+k*(b+d)+d).pit(2,k*(b+d)+d);let x=2;for(let i=0;i<k;i++){x+=d;const y=+(ys[i]||0)-1;o.s(x,y,'un'[i%2].repeat(b));if(i%2)o.set(x+(b>>1),y+2,'o');if(ch&&i%2)o.set(x,y+3,ch);x+=b}return o},
  wechselweg:(n=4,k=2,boden='.')=>{const o=stueck(4+n*k).pit(2,n*k);for(let i=0;i<k;i++){o.s(2+i*n,-1,'un'[i%2].repeat(n)).set(2+i*n+(n>>1),1,'o');if(boden==='^')for(let j=0;j<n;j++)o.set(2+i*n+j,-3,'^')}return o},
  wechselturm:(h=6)=>{const o=stueck(12).blk(8,0,2,h);let l=(Math.ceil((h-1)/2)+1)%2,n=0;for(let y=1;y<h;y+=2,l^=1,n^=1){o.s(l?1:5,y,'un'[n].repeat(2));if(l)o.set(1,y+2,'o')}o.s(8,h,'oo');return o},
  // ---- Rasensprenger
  sprenger:(h=4,ch='')=>{const o=stueck(10).set(3,-1,'i').blk(5,0,3,h).set(3,2,'o').set(6,h+1,'o');if(ch)o.set(6,h,ch);return o},
  sprengerkette:(k=2,n=3,boden='.',ch='')=>{const o=stueck(4+k+(k+1)*n);let x=2;o.pit(2,o.w-4,boden);for(let i=0;i<k;i++){x+=n;for(let j=-2;j>=G;j--)o.set(x,j,'#');o.set(x,-1,'i').set(x,3,'o');if(ch&&i<k-1)o.set(x+1+(n>>1),4,ch);x++}return o},
  sprengerturm:()=>{const o=stueck(13).set(3,-1,'i').blk(5,0,3,4).set(6,3,'i').blk(8,0,3,8).set(3,2,'o').set(6,6,'o').set(9,9,'o');return o},
  sprengerdornen:(n=3)=>{const o=stueck(n+6).set(2,-1,'i').s(3,0,'^'.repeat(n)).set(3+(n>>1),4,'o');return o},
  // ---- Klettenwände
  klettenwand:(h=6,ch='')=>{const o=stueck(9).blk(4,0,3,h).v(4,0,'h'.repeat(h)).set(3,h-1,'o').set(5,h+1,'o');if(ch)o.set(5,h,ch);return o},
  kamin:(h=7,d=3)=>{const o=stueck(d+8);o.v(2,2,'h'.repeat(h-1)).blk(3+d,0,3,h).v(3+d,0,'h'.repeat(h)).set(3+(d>>1),3,'o').set(3+(d>>1),h-1,'o').set(4+d,h+1,'o');return o},
  klettenhang:(n=3,k=1,h=4,boden='.')=>{const o=stueck(4+n*(k+1)+k).pit(2,n*(k+1)+k,boden);let x=2;for(let i=0;i<k;i++){x+=n;o.v(x,0,'h'.repeat(h)).set(x,h+1,'o');x++}return o},
  // ---- Maulwurfsgänge, immer paarweise von links nach rechts
  gang:(w=4,ch='')=>{const o=stueck(w+11).set(3,0,'O').blk(5,0,w,40).set(w+6,0,'O').set(1,2,'o').set(w+8,2,'o');if(ch)o.set(w+9,0,ch);return o},
  gangturm:(h=7)=>{const o=stueck(12).set(3,0,'O').blk(5,0,5,h).set(6,h,'O').set(8,h+1,'o').set(1,2,'o');return o},
  torgang:(s='a',ch='')=>{const o=stueck(17).set(2,0,'O').blk(4,3,7,6).s(5,4,'.....').s(5,5,'.....').s(5,6,'.....').set(6,4,'O').set(8,4,s).set(8,6,'o').blk(13,3,2,40).blk(13,0,1,3,s.toUpperCase());if(ch)o.set(8,0,ch);return o},
  torsprenger:(s='a',ch='')=>{const o=stueck(12).set(2,-1,'i').s(4,3,'==').set(5,4,s).set(2,3,'o').blk(8,3,2,40).blk(8,0,1,3,s.toUpperCase());if(ch)o.set(5,0,ch);return o},
  torklette:(s='a',h=5,ranke=0)=>{const o=stueck(15).blk(4,0,3,h).v(4,0,'h'.repeat(h)).set(5,h,s).set(3,h-1,'o').set(9,2,'o').blk(11,3,2,40).blk(11,0,1,3,s.toUpperCase()); // ranke=1 (immer angeben): Rückweg nach oben, sonst kann man den Schalter überspringen und sitzt vor dem Tor fest
    if(ranke)o.v(7,1,'r'.repeat(h));return o},
  torwechsel:(s='a',ch='')=>{const o=stueck(14).s(2,1,'uu').s(5,3,'nn').s(2,5,'===').set(2,6,s).set(3,7,'o').set(5,5,'o').blk(10,3,2,40).blk(10,0,1,3,s.toUpperCase());if(ch)o.set(7,0,ch);return o},
  // ---- Krähe und Nashornkäfer
  kraehe:(w=12,k=1,ch='')=>{const o=stueck(w);for(let i=0;i<k;i++)o.set(5+i*7,4,'V');if(ch)o.set(w-3,0,ch);o.set(2,2,'o').set(w-3,2,'o');return o},
  kraehengrube:(n=3,k=2,b=3)=>{const o=stueck(4+n*(k+1)+b*k);let x=2;for(let i=0;i<=k;i++){o.pit(x,n);x+=n;if(i<k){if(i%2===0)o.set(x+1,4,'V');o.set(x+(b>>1),2,'o');x+=b}}return o},
  // ---- Power-up ist Pflicht: liegt am Rand der Grube, ein Einsatz reicht hinüber. Immer über einer Grube oder über Dornen: Ein Fehlversuch kostet ein Leben, danach wächst das Power-up nach und niemand sitzt fest.
  pustegrube:(n=8,ch='')=>{const o=stueck(n+8).pit(6,n);o.set(3,0,'U').s(5+(n>>1),4,'o.o');if(ch)o.set(6+(n>>1),1,ch);return o},
  raketengrube:(n=8,ch='')=>{const o=stueck(n+8).pit(6,n);o.set(3,0,'L').s(5+(n>>1),2,'ooo');if(ch)o.set(6+(n>>1),3,ch);return o},
  saatgrube:(n=8,ch='')=>{const o=stueck(n+8).pit(6,n);o.set(3,0,'s').set(6+(n>>1),2,'o');if(ch)o.set(6+(n>>1),4,ch);return o},
  bohnengrube:(n=7,ch='')=>{const o=stueck(n+8).pit(6,n);o.set(3,0,'D').s(5+(n>>1),3,'o.o');if(ch)o.set(6+(n>>1),1,ch);return o},
  chilidornen:(n=9,ch='')=>{const o=stueck(n+8).s(6,0,'^'.repeat(n));o.set(3,0,'Q').s(5+(n>>1),1,'o.o');if(ch)o.set(6+(n>>1),2,ch);return o},
  // ---- Zwei Techniken auf einem Bildschirm
  rinnenbluete:(n=4,b=3)=>{const o=stueck(2*n+b+11).top(2,5,'>').pit(7,2*n+b-1);o.s(7+n,-1,'u'.repeat(b)).set(7+n+(b>>1),1,'o').set(7+(n>>1),3,'o');return o},
  sprengerbluete:(n=3,ch='')=>{const o=stueck(2*n+9).pit(2,2*n+5);for(let j=-2;j>=G;j--)o.set(2+n,j,'#');o.set(2+n,-1,'i').s(3+2*n,2,'un').set(3+2*n,4,'o').set(2+n,3,'o');if(ch)o.set(4+n,4,ch);return o},
  kletterflug:(n=3,h=4,ch='')=>{const o=stueck(3*n+6).pit(2,3*n+2);o.v(2+n,0,'h'.repeat(h)).set(2+n,h+1,'o');for(let j=-2;j>=G;j--)o.set(3+2*n,j,'#');o.set(3+2*n,-1,'i').set(3+2*n,3,'o');if(ch)o.set(3+n,h+1,ch);return o},
  pilzblatt:(n=3,ch='')=>{const o=stueck(2*n+13).pit(2,2*n+3);for(let j=-2;j>=G;j--)o.set(2+n,j,'#');o.set(2+n,-1,'T').set(2+n,3,'o').set(3+2*n,3,'v').set(3+2*n,7,'o').blk(6+2*n,0,3,5);if(ch)o.set(7+2*n,5,ch);return o},
  kruemelkraehe:(n=12,was='....^....^..')=>{const o=stueck(n+4).pit(2,n).top(2,n,'k');[...was].forEach((c,i)=>c!=='.'&&i<n&&o.set(2+i,0,c));o.set(5,4,'V').set(3,2,'o').set(n,2,'o');return o},
  bluetenrinne:(k=2,n=3,was='..^..')=>{const o=stueck(4+k*(5+n)+n).pit(2,k*(5+n)+n);let x=2;for(let i=0;i<k;i++){x+=n;o.s(x,-1,(i%2?'>':'<').repeat(5)).s(x,0,was).set(x+2,2,'o');x+=5}for(let i=0;i<=k;i++)o.set(2+i*(5+n)+(n>>1),-1,'un'[i%2]);return o},
  dornenkamin:(h=7)=>{const o=stueck(11);o.v(2,2,'h'.repeat(h-1)).blk(6,0,3,h).v(6,0,'h'.repeat(h)).s(3,0,'^').set(5,0,'^').set(4,3,'o').set(4,h-1,'o').set(7,h+1,'o');return o},
  torfaehre:(s='a',ch='N')=>{const o=stueck(20).pit(2,11);o.set(7,-1,'w').s(6,3,'==').set(7,4,s).set(4,2,'o').set(10,2,'o').blk(15,3,2,40).blk(15,0,1,3,s.toUpperCase());if(ch)o.set(10,1,ch);return o},
  // ---- Weitere Kombinationen für die Level ab 212
  eisbluete:(k=2,n=3,b=2,was='')=>{const o=stueck(4+k*(n+5+b)+2).pit(2,k*(n+5+b)+2);let x=2;for(let i=0;i<k;i++){x+=n;o.top(x,3,'~');for(let j=-2;j>=G;j--)o.s(x,j,'###');o.set(x+1,2,'o');if(was)o.set(x+2,0,was);x+=5;o.s(x,-1,'un'[i%2].repeat(b)).set(x,1,'o');x+=b}return o},
  matschbluete:(k=2,n=2,b=2)=>{const o=stueck(4+k*(n+5+b)+2).pit(2,k*(n+5+b)+2);let x=2;for(let i=0;i<k;i++){x+=n;o.top(x,3,'m');for(let j=-2;j>=G;j--)o.s(x,j,'###');o.set(x+1,1,'o');x+=5;o.s(x,-1,'nu'[i%2].repeat(b)).set(x,1,'o');x+=b}return o},
  spinnenbruecke:(n=10,k=2,was='')=>{const o=stueck(n+4).pit(2,n).top(2,n,'k').blk(1,5,n+2,1);for(let i=0;i<k;i++)o.set(4+i*4,4,'Z').set(6+i*4,2,'o');if(was)[...was].forEach((c,i)=>c!=='.'&&o.set(2+i,0,c));return o},
  rinnenwand:(n=4,h=5,ch='')=>{const o=stueck(n+12).top(2,5,'>').pit(7,n).blk(7+n,0,3,h).v(7+n,0,'h'.repeat(h)).set(7+(n>>1),3,'o').set(6+n,h-1,'o').set(8+n,h+1,'o');if(ch)o.set(8+n,h,ch);return o},
  kruemelkletten:(k=1,n=2,h=4)=>{const o=stueck(4+k*(2*n+3)+n+2).pit(2,k*(2*n+3)+n+2);let x=2;for(let i=0;i<k;i++){x+=n;o.s(x,-1,'kk').set(x,1,'o');x+=2+n;o.v(x,0,'h'.repeat(h)).set(x,h+1,'o');x++}x+=n;o.s(x,-1,'kk');return o},
  rankenblatt:(n=3,ch='')=>{const o=stueck(2*n+9).pit(2,2*n+2).v(2+n,0,'rrrr').set(2+n,5,'o').set(3+2*n,3,'v').set(3+2*n,7,'o').blk(4+2*n+1,0,3,5).set(6+2*n,6,'o');if(ch)o.set(6+2*n,5,ch);return o},
  pilzfalter:(k=2,n=4,ch='N')=>{const o=stueck(4+k+(k+1)*n);let x=2;o.pit(2,o.w-4);for(let i=0;i<k;i++){x+=n;for(let j=-2;j>=G;j--)o.set(x,j,'#');o.set(x,-1,'T').set(x,3,'o').set(x+(n>>1),1,ch);x++}return o},
  gangbluete:(h=5,ch='')=>{const o=stueck(18).set(3,0,'O').set(1,2,'o').blk(5,0,4,h).set(6,h,'O').set(8,h+1,'o').pit(9,7).s(10,h-3,'uu').set(10,h,'o').s(13,-1,'nn').set(13,2,'o');if(ch)o.set(13,3,ch);return o},
  kaeferbruecke:(n=4,b=7,ch='J')=>{const o=stueck(4+2*n+b).pit(2,n).pit(2+n+b,n).top(2,n,'k').top(2+n+b,n,'k').set(2+n+(b>>1),0,ch).set(3,2,'o').set(2+n+(b>>1),3,'o').set(3+n+b,2,'o');return o},
  grubenkamin:(h=7,d=3)=>{const o=stueck(d+8).pit(2,d+1);o.v(2,2,'h'.repeat(h-1)).blk(3+d,0,3,h).v(3+d,0,'h'.repeat(h)).set(3+(d>>1),3,'o').set(3+(d>>1),h-1,'o').set(4+d,h+1,'o');return o},
  // Dornen auf unebenem Boden, je Abschnitt Höhe und Zahl der Dornen: 03-12-03
  dornenweg:(spec='02-12-02')=>{const l=spec.split('-').map(q=>[+q[0],+q[1]]),o=stueck(4+l.reduce((a,[,n])=>a+n+4,0));let x=2;for(const [h,n] of l){if(h)o.blk(x,0,n+4,h);o.s(x+2,h,'^'.repeat(n)).set(x+2+(n>>1),h+2,'o');x+=n+4}return o},
  // ---- Riesenschnecke
  arena:(n=20,br='4/2/3-12/2/3')=>{const o=stueck(n+10).pit(1,2);for(const q of br.split('-').filter(Boolean)){const [x,y,l]=q.split('/').map(Number);o.s(3+x,y,'='.repeat(l)).set(4+x,y+2,'o')}
    o.set(n-6,0,'R').blk(n+3,3,2,40).blk(n+3,0,1,3,'C');return o},
};
function spiegel(o){const m=new Map();for(let [k,c] of o.m){c={'<':'>','>':'<'}[c]||c;const [x,y]=k.split(',').map(Number);m.set((o.w-1-x)+','+y,c)}o.m=m;return o}
function baue(plan,H){
  let W=0;const parts=plan.trim().split(/\s+/).map(q=>{const m=q.match(/^(<?)([a-z]+)(?::([^@!]*))?(?:@(\d))?(?:!(\w))?$/);if(!m||!B[m[2]])throw Error('Baustein? '+q);
    const args=(m[3]===undefined?[]:m[3].split(',')).map(a=>a===''?undefined:/^\d+$/.test(a)&&!(m[2]==='saeulen'&&a.length>1)&&!(m[2]==='rankenkette'&&a.length>1)&&!(m[2]==='wechsel'&&a.length>1)?+a:a);
    if(m[2]==='saeulen')args[0]=String(args[0]??'121');if(m[2]==='rankenkette')args[0]=String(args[0]??'020');if(m[2]==='kruemelinseln'&&args[3]!==undefined)args[3]=String(args[3]);
    let o=B[m[2]](...args);if(m[1])o=spiegel(o);const at=W;W+=o.w;
    if(m[5]){const c=[...o.m].filter(([,c])=>c==='o').map(([k])=>k).sort((a,b)=>b.split(',')[1]-a.split(',')[1])[0];if(!c)throw Error('kein Tropfen für '+q);o.m.set(c,m[5])}
    return{o,at,lift:+(m[4]||0),q}});
  const rows=Array.from({length:H},()=>Array(W).fill('.'));
  for(const {o,at,lift,q} of parts)for(const [k,c] of o.m){const [x,y]=k.split(',').map(Number),r=H-3-lift-y;
    if(r<0){if(!'#ABC'.includes(c))throw Error(`${q}: „${c}“ ragt oben heraus, Höhe mindestens ${H-r}`);continue}if(r<H)rows[r][at+x]=c}
  return rows.map(r=>r.join(''))}
module.exports={B,baue};
