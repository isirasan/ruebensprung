// lädt die echte Spielphysik aus test.html ohne Browser
const fs=require('fs');
module.exports=()=>{const src=fs.readFileSync(__dirname+'/test.html','utf8').split('<script>')[1].split('</script>')[0];
const el=()=>new Proxy(function(){}, {get:(t,k)=>k===Symbol.toPrimitive?()=>0:k==='children'?[]:k==='getBoundingClientRect'?()=>({width:0}):(k in t&&k!=='name'&&k!=='length'?t[k]:t[k]=el()),set:(t,k,v)=>{t[k]=v;return true},apply:()=>el()});
globalThis.Option=class{};globalThis.document={querySelectorAll:()=>[],getElementById:el,createElement:el,addEventListener(){} ,activeElement:null};
globalThis.window=globalThis;globalThis.Path2D=class{};globalThis.devicePixelRatio=1;globalThis.ResizeObserver=class{observe(){}};globalThis.requestAnimationFrame=()=>{};globalThis.addEventListener=()=>{};
(0,eval)(src);return globalThis.G};
