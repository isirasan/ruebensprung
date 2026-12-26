// erschöpfende Suche mit der echten Spielphysik, Eingaben im 0,1-s-Raster
const fs=require('fs'),src=fs.readFileSync('test.html','utf8').split('<script>')[1].split('</script>')[0];
const el=()=>new Proxy(function(){}, {get:(t,k)=>k===Symbol.toPrimitive?()=>0:k==='children'?[]:k==='getBoundingClientRect'?()=>({width:0}):(k in t&&k!=='name'&&k!=='length'?t[k]:t[k]=el()),set:(t,k,v)=>{t[k]=v;return true},apply:()=>el()});
globalThis.Option=class{};globalThis.document={querySelectorAll:()=>[],getElementById:el,createElement:el,addEventListener(){} ,activeElement:null};
globalThis.window=globalThis;globalThis.Path2D=class{};globalThis.devicePixelRatio=1;globalThis.ResizeObserver=class{observe(){}};
globalThis.requestAnimationFrame=()=>{};globalThis.addEventListener=()=>{};
(0,eval)(src);
const N=12,acts=[];for(const d of[1,0,-1])for(const j of[0,1])acts.push([d,j]);
const plans={};
G.levels.forEach((L,li)=>{if(li!=process.argv[2])return;
  G.play(li);const shut=process.argv[3];if(shut)for(const c of shut)if(c==='T'){G.T.T.bounce=0;G.T.T.solid=false}else if(c==='C')G.boss=null;
  // Schnecken am Neustartpunkt?
  const warn=[];for(const f of G.foes){let i=f.home/40|0,r=f.y/40+1;while(G.at(i-1,r).solid&&!G.at(i-1,r-1).solid&&!G.at(i-1,r-1).deadly)i--;if(G.at(i,r).solid&&f.a<(i+1)*40)warn.push(f.ch+' am Neustart Spalte '+i)}
  const snap=(par,a,held)=>({p:{...G.p},o:{...G.open},f:G.foes.map(f=>({...f})),par,a,held});
  const put=s=>{G.p={...s.p};G.open={...s.o};G.foes.forEach((f,i)=>Object.assign(f,s.f[i]));G.done=false;G.mode='play'};
  const keyOf=(s)=>[s.p.x/20|0,s.p.y/20|0,Math.round(s.p.vx/245),Math.round(s.p.vy/300),s.held,s.p.floor|0,Object.keys(s.o),s.f.map(f=>f.t.every&&Math.abs(f.x-s.p.x)<140?(f.dead?'x':f.q%3*2|0):'')].join();
  const seen=new Map(),q=[snap(-1,0,0)],rev=[[]];seen.set(keyOf(q[0]),0);const goal=[];const coin=new Set(),gift=new Set();
  let first=-1;
  for(let h=0;h<q.length&&q.length<400000;h++){
    const s=q[h];if(s.g)continue;
    for(let a=0;a<6;a++){put(s);const d0=G.deaths;const[d,j]=acts[a];
      G.key.left=+(d<0);G.key.right=+(d>0);
      if(j&&!s.held)G.press();if(!j&&s.held)G.release();
      let dead=0;for(let i=0;i<N&&!dead&&!G.done;i++){G.step();if(G.deaths!==d0)dead=1}
      G.coins.forEach((c,i)=>{if(c.hit){if(!dead)coin.add(i);}});G.coins.forEach(c=>c.hit=0);G.gifts.forEach((c,i)=>{if(c.hit&&!dead)gift.add(i);c.hit=0});G.item=null;G.shield=false;G.lives=3;
      if(dead||shut&&Object.keys(G.open).some(k=>shut.includes(k)))continue;
      const t=snap(h,a,j);t.g=G.done;const k=(t.g?'G':'')+keyOf(t);
      if(seen.has(k)){rev[seen.get(k)].push(h);continue}
      seen.set(k,q.length);rev.push([h]);if(t.g){goal.push(q.length);if(first<0)first=q.length}q.push(t)}}
  const ok=new Set(goal),st=[...goal];while(st.length)for(const x of rev[st.pop()])if(!ok.has(x)){ok.add(x);st.push(x)}
  const stand={};q.forEach((s,i)=>{if(s.p.floor&&!s.g){const k=((s.p.x+13)/40|0)+','+((s.p.y+34)/40|0);stand[k]=stand[k]||ok.has(i)}});
  const plan=[];for(let i=first;i>0;i=q[i].par)plan.unshift(q[i].a);plans[li]=plan;
  console.log(li+1,L.name,L.rows[0].length+'x'+L.rows.length,'Zustände',q.length,first<0?'ZIEL UNERREICHBAR':'Ziel in '+plan.length/10+' s','Tropfen',coin.size+'/'+G.coins.length,'Power-ups',gift.size+'/'+G.gifts.length,
   'fehlend',JSON.stringify(G.coins.map((c,i)=>coin.has(i)?0:[c.x/40|0,c.y/40|0]).filter(x=>x)),'Sackgassen',Object.keys(stand).filter(k=>!stand[k]).join(' ')||'keine',warn.join('; '));
  // Mit Sperre (zweites Argument) darf das Ziel nicht erreichbar sein, sonst muss alles erreichbar sein
  const gut=shut?first<0:first>=0&&coin.size===G.coins.length&&gift.size===G.gifts.length&&!Object.keys(stand).some(k=>!stand[k]);
  if(!gut){console.log('FAIL',L.name,shut?'ohne '+shut+' lösbar':'nicht vollständig lösbar');process.exitCode=1}
});
if(!process.argv[3])fs.writeFileSync('plan'+process.argv[2]+'.json',JSON.stringify(plans[process.argv[2]]));
