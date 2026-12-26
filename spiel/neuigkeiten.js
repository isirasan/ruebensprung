// Versionsnummer und Change Notes für den Titelbildschirm.
// Neue Version: `version` erhöhen und oben in `notizen` einen Eintrag ergänzen. Ohne Eintrag für `version` ist der Knopf „Change Notes“ ausgegraut.
// Dieselbe Nummer beim Bauen der App an bauen.sh übergeben, sonst bricht es ab.
const version='1.5.1';
const notizen={
  '1.5.1':['In zehn älteren Leveln führt jetzt eine Ranke zurück zum Schalter, wenn du ihn übersprungen hast'],
  '1.5':['89 neue Level in neun Kapiteln: 212 bis 300, von mittel bis super schwer','Neue Geländestücke, zum Beispiel Blüten zwischen Eisschollen, bröckelnde Spinnenbrücken und Rinnen vor Kletterwänden','Springbohne und Chilischote sind in manchen Leveln jetzt der einzige Weg'],
  '1.4.1':['Credits und Change Notes sind jetzt kleine Symbole auf dem Titelbild'],
  '1.4':['Elf neue Level in zwei Kapiteln: 201 bis 211','Eingesammelte Power-ups wachsen nach, wenn du ein Leben verlierst. Herz-Erdbeeren nicht','Credits, Change Notes und Versionsnummer auf dem Titelbild'],
  '1.3':['Hundert neue Level: 101 bis 200','Neue Blöcke, zum Beispiel Wasserrinnen, Kletterwände und Maulwurfsgänge','Neue Gegner: Krähe und Nashornkäfer','Neue Power-ups: Möhrenrakete und Zaubersaat'],
  '1.2':['Herstellerhinweis auf dem Titelbild'],
  '1.1':['Hundert Level in zehn Kapiteln'],
  '1.0':['Erste Version als Android-App, mit elf Leveln und Leveleditor'],
};
const html=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
// Platzhalter in tpl.html; die aktuelle Version steht oben, ältere darunter
const seite=(v=version,n=notizen)=>({
  __VERSION__:html(v),
  __NONOTES__:n[v]?'':' disabled',
  __NOTES__:[v,...Object.keys(n).filter(k=>k!==v)].filter(k=>n[k]).map(k=>`<h3>Version ${html(k)}</h3><ul>${n[k].map(z=>`<li>${html(z)}</li>`).join('')}</ul>`).join('\n'),
});
module.exports={version,notizen,seite,html};
