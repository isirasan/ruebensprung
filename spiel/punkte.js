// gemessener Anspruch eines Levels: Sprungfenster (hart), Gegner, Länge. Fahrende Blätter messen zu hoch und sind gedeckelt, die Riesenschnecke steht immer am Ende.
module.exports=(rows,hart,gegner)=>{const j=rows.join('');return j.includes('R')?99:Math.min(hart,/[wv]/.test(j)?1.2:99)+gegner*.06+rows[0].length*.008};
