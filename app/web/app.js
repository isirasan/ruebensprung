// Brücke zwischen Spiel und App. Das Spiel selbst bleibt unverändert, hier werden nur Browserfunktionen ersetzt, die eine WebView nicht mitbringt.
{
const app=window.Geraet;
// Zurück-Taste: schließt zuerst Tafeln, dann geht es zur Levelauswahl und zum Titelbild. Liefert false, wenn die App in den Hintergrund soll.
window.zurueck=()=>{
  const $=i=>document.getElementById(i);
  const tafel=document.querySelector('.veil:not([hidden])');
  if(!$('title')||!$('title').hidden&&!tafel)return false;
  if(!$('menu').hidden&&!tafel){$('home').click();return true}
  document.activeElement?.blur();
  dispatchEvent(new KeyboardEvent('keydown',{code:'Escape',key:'Escape'}));return true};
if(app){
  const replace=(o,k,v)=>Object.defineProperty(o,k,{value:v,configurable:true});
  if(navigator.clipboard)replace(navigator.clipboard,'writeText',async t=>app.kopieren(String(t)));
  else replace(navigator,'clipboard',{writeText:async t=>app.kopieren(String(t))});
  replace(navigator,'share',async d=>app.teilen(d.title||'',[d.text,d.url].filter(Boolean).join('\n')));
  replace(navigator,'canShare',d=>!d?.files);
  // Links mit `download` speichern über den Dateidialog des Geräts
  const save=async a=>{
    const blob=await(await fetch(a.href)).blob(),r=new FileReader();
    r.onload=()=>app.speichern(a.download||'kraut-und-rueben.txt',blob.type.split(';')[0]||'text/plain',r.result.slice(r.result.indexOf(',')+1));
    r.readAsDataURL(blob)};
  const local=a=>a?.hasAttribute('download')&&/^(blob|data):/.test(a.href);
  addEventListener('click',e=>{const a=e.target.closest?.('a[download]');if(local(a)){e.preventDefault();save(a)}},true);
  const click=HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click=function(){if(local(this)&&!this.isConnected)save(this);else click.call(this)};
}
}
