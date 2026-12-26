// Level ab 12: Name | Szene | Folge der Bausteine (bausteine.js). Die Reihenfolge innerhalb eines Kapitels legt levelbau.js nach gemessener Schwierigkeit fest, für Kapitel in level-neu.json bleibt sie, wie sie ist.
const kurz={fm:'fruehlingsmorgen',ft:'fruehlingstag',st:'sommertag',sa:'sommerabend',sn:'sommernacht',fr:'frostmorgen',ht:'herbsttag',ha:'herbstabend',wt:'wintertag',wn:'winternacht',fe:'fruehlingserwachen'};
// [Kapitel, Schwierigkeit, Level]; fest: Reihenfolge wie hier
const kapitel=[
['Frisch umgegraben','leicht',`fest
Matschpfützen|ft|start matsch:6 luecke:2 matsch:8,,S!K dornen:1 matschinseln:2,2,3 lauf:6 matsch:7,^ ziel
Der Krümelpfad|fm|start kruemel:4 lauf:5,S kruemel:7!E luecke:3 kruemelinseln:3,2,2 wache:S,8 kruemel:9 ziel
Topfscherben|st|start topftablett:3 luecke:3 topftablett:4,S!H topfdach dornen:2,2,4 topftablett:3 ziel
An der Bohnenranke|fe|start ranke:4 wache:S,7 ranke:5!U luecke:3 ranke:6 lauf:5 rankenkette:00,3 ziel
Blattfahrt|sa|start luecke:3 faehre:11 wache:S,8!K dornen:2 faehre:11,.,N lauf:5 ziel
Der Blattaufzug|ht|start lift:4 dornen:1,2,4 lauf:6,S!E lift:5 treppe:3 liftkette:2,2 ziel
Froschkonzert|sn|start wache:j,9 luecke:3 wache:j,10!D bretter:3/1/3-3/2/3 wache:j,8,S treppe:2,3,j ziel
Kürbiskerne|ha|start wache:X,9 luecke:3 kuerbis:2!K dornen:2 kuerbispaar:9 inseln:3,1,3 kuerbis:1,7 ziel
Hinter den Spinnweben|wn|start spinnen:2!H luecke:3 spinnen:3 treppe:2,2 spinnen:2,^ lauf:6,S ziel`],
['Zwischen den Beeten','leicht',`
Das Wespennest|sa|start wespen:10 luecke:3 topftablett:3!E wespen:11 treppe:3 bretter:3/1/3-3/1/3 wespen:10 ziel
Pilzhüpfer|ht|start pilz:4 luecke:3 pilzkette:1,3!D wache:S,8 pilz:3 pilzkette:2,3 ziel
Regenwetter|ft|start matsch:8,,S matschinseln:2,3,3!K ranke:4 matsch:9,^ luecke:3 matsch:7,,j ziel
Über den Gartenzaun|fm|start treppe:3,2 bretter:3/2/3-3/3/3!H dornen:2,2,4 treppe:4,2,S saeulen:111,2,2 ziel
Das gelbe Tor|st|start tor:a!E luecke:3 wache:S,8 dornen:2,2,4 bretter:3/1/3-3/2/2 topftablett:3 ziel
Regal an Regal|ht|start turm:5 wache:S,8!G bretter:3/1/3-3/2/3-3/1/3 turm:7,=,S luecke:3 ziel
Rutschpartie|wt|start eis:8 eisinseln:3,1,4!K eis:10,^ treppe:2 eisdach:3 luecke:3 ziel
Im Kürbisbeet|ha|start kuerbis:2 kuerbispaar:8!E luecke:3 wache:X,8 kuerbis:2,7 inseln:3,2,2 ziel
Mondscheinspaziergang|sn|start luecke:3 ranke:4!H luecke:3 kuerbis:1,7 wache:S,9 bretter:3/1/3-3/2/3 lauf:6 ziel
Die Schneckenbaronin|fe|start matsch:6,,S ranke:4!K kruemel:6 lauf:5!H arena:20,4/2/3-12/2/3 lauf:6 ziel`],
['Hoch am Rankgitter','mittel',`
Bohnenturm|ft|start ranke:7 luecke:4 rankenkette:010,3!D turm:8 wache:I,9 ranke:6,S ziel
Von Ranke zu Ranke|sa|start rankenkette:020,3 lauf:5 rankenkette:0120,3!H dornen:2 rankenkette:021,3 ziel
Leiterwagen|ht|start turm:6,=,S saeulen:123,2,1,^!E turm:8 bretter:3/2/2-3/1/2-3/3/2,^ ziel
Pilzleiter|sn|start pilzturm dornen:2 pilz:4,S!K pilzkette:2,4 pilzturm luecke:4 ziel
Bröckelnde Stufen|fm|start kruemelturm:5 luecke:3 kruemelturm:7!H kruemelinseln:4,2,1 wache:I,8 kruemelturm:4 ziel
Aufzug im Garten|st|start lift:5 dornen:2,2,3 lift:6,.,S!U liftkette:3,2 luecke:4 ziel
Dachgarten|fe|start treppe:4,2 topfdach:S!G bretter:3/1/3-3/2/3-3/3/2 turm:8 topfdach ziel
Kletterfrost|wt|start eisdach:4 ranke:6!K eisinseln:3,2,3 turm:6 eis:10,^^ ziel
Über den Dächern|sa|start saeulen:234,2,2,^ ranke:7,j!E saeulen:2321,2,1 wespen:10 turm:7 ziel
Himmelsleiter|wn|start turm:8 rankenkette:0202,3!D kruemelturm:8 luecke:4,N ranke:8 ziel`],
['Schalter und Schleusen','mittel',`
Schlüsselblume|fm|start tor:a,S luecke:4!K torranke:b wache:I,9 dornen:2,2,3 ziel
Doppelt verriegelt|st|start torturm:a!E inseln:3,2,2 torpilz:b,S bretter:3/1/2-3/2/2,^ ziel
Der Schalter im Loch|ha|start torgrube:a luecke:4 wache:X,9!H torgrube:b,N dornen:2,3,3 ziel
Im Kartoffelkeller|sn|start torkeller:a,S matsch:8,^ torkeller:b,I!Y luecke:4 maulwuerfe:2,4 ziel
Schleusenwärter|ft|start torlift:a dornen:2 topfdach!U torranke:b,S inseln:3,2,1 ziel
Bröckelschalter|ht|start torkruemel:a kruemel:8 wache:j,9!K torkruemel:b kruemelinseln:3,3,1 ziel
Pilzschloss|sa|start torpilz:a,I pilzkette:1,4!D torpilz:b,S pilzdornen:4 luecke:4 ziel
Vergessener Riegel|wn|start torturm:a,S eisinseln:3,2,3!H torgrube:b eis:10,^^ ziel
Der Türsteher|fe|start wache:I,10 tor:a,I!E falter:4,2,2 torturm:b,j saeulen:121,2,1 ziel
Drei Wege, zwei Tore|wt|start torranke:a eisdach:4!K torlift:b dornen:2,2,3 luecke:4 ziel`],
['Krabbeln und Summen','mittel',`
Igelstraße|ha|start posten:I,3,7 wache:I,9!E posten:I,4,7 dornen:2 tunnel:9,I,,3 ziel
Quakender Teich|st|start inseln:4,3,3,j wache:j,9,S!K posten:j,4,6 luecke:4 inseln:3,3,3,j ziel
Unter der Erde|sn|start maulwuerfe:4,4 posten:M,4,4!H tunnel:12,M,...^....^,3 maulwuerfe:3,3 luecke:4 ziel
Schwarmflug|ft|start wespen:15,2 luecke:4 bretter:3/2/3-3/2/3,.,W!Y wespen:12 inseln:3,3,2 ziel
Im Netz|wn|start spinnen:4,^ luecke:4!K spinnen:3,^^ tunnel:11,Z,,4 spinnen:4 ziel
Kürbisbande|ht|start kuerbis:3 kuerbispaar:9!E posten:X,4,5 wache:X,8,S kuerbis:3,7 luecke:4 ziel
Nachtfalterwald|sa|start falter:4,3,2 rankenkette:010,3,3,N!H falter:3,3,2 saeulen:222,3,1,^,N ziel
Gemischte Gesellschaft|fm|start wache:S,8,j posten:I,3,7!Q maulwuerfe:3,4 wespen:10 kuerbis:2 luecke:4,N ziel
Streit im Salatbeet|fe|start wache:I,9 spinnen:3!K inseln:4,2,3,X wespen:14,2 posten:j,4,6 ziel
Die Schleimkönigin|ha|start posten:I,3,7 falter:4,2,2!K tunnel:9,I,,3 lauf:5!H arena:18,3/2/3-11/2/2 dornen:2 luecke:3 ziel`],
['Frostige Zeiten','schwer',`
Spiegelglatt|wt|start eis:14,^^...^^ eisinseln:4,2,3!H eis:12,^^,S eisinseln:4,3,2 ziel
Eiszapfenweg|wn|start eisdach:5 luecke:4 eis:16,^^..^^...^^!K spinnen:3,^ eisinseln:3,3,2 ziel
Frostschalter|fr|start torturm:a,I eisinseln:4,2,3!E torlift:b eis:14,^^...^^ ziel
Gefrorene Töpfe|wt|start topfdach:I eis:12,^^...^!K eisdach:5 inseln:4,3,1 topfdach:S ziel
Schneeblind|wn|start falter:4,3,1 eis:12,^^,I!H bretter:4/1/2-3/2/1-4/1/2,^ eisinseln:4,2,2 ziel
Winterlift|fr|start lift:6,^ eisinseln:4,2,3!U lift:4,^ eis:12,^^ luecke:4,N ziel
Der gefrorene Teich|wn|start eisinseln:4,4,2 wache:I,8!K faehre:11,^ eis:14,^^...^^,j ziel
Schlittenfahrt|wt|start eis:18,^..^^...^^!Y pilzkette:2,4 eis:14,^^...^^,S saeulen:232,3,1 ziel
Kalte Füße|fr|start saeulen:12321,2,1 eis:12,^^,X!H maulwuerfe:4,3 eisinseln:4,3,2 ziel
Lawinengefahr|wn|start kruemel:10,..^...^ eisdach:5!E kruemelinseln:4,3,1 eis:14,^^...^^ kruemelturm:7 ziel`],
['Wilder Wuchs','schwer',`
Dschungel hinterm Schuppen|st|start rankenkette:0202,3,3,N turm:8,=,I!H saeulen:1313,2,1 wespen:15,2 rankenkette:021,4 ziel
Der lange Atem|ft|start inseln:4,3,2 dornen:2,3,3!K bretter:4/1/2-4/2/2-4/1/2 tunnel:12,I,...^,3 torturm:a,S luecke:4,N ziel
Moor am Morgen|fm|start matschinseln:3,4,2 matsch:12,^...^,I!E lift:5,^ matschinseln:3,3,2,S spinnen:3,^ ziel
Pilzwald|ha|start pilzkette:3,4 pilzdornen:4!K pilzturm dornen:2,3,3 pilzkette:4,4 ziel
Scherbengericht|ht|start topfdach:I inseln:4,3,1!H topftablett:4,S dornen:2,2,3 kruemelinseln:5,3,1 topfdach:j ziel
Fliegender Wechsel|sa|start doppelfaehre!K falter:4,3,1 liftkette:2,3 bretter:3/1/1-4/2/1-4/1/1-4/2/1 ziel
Heckenlabyrinth|fe|start torkeller:a,I saeulen:2323,2,1!E torgrube:b,N dornstufen:3 tunnel:10,I,,3 ziel
Auf Messers Schneide|sn|start saeulen:12121,3,1 dornstufen:4!H saeulen:2323,2,1 dornen:2,3,3 ziel
Kompostberg|ha|start dornstufen:4 kruemelturm:8!K matsch:12,^..^..^ ranke:8,I maulwuerfe:4,3 ziel
Die Panzerschnecke|st|start inseln:4,3,1 dornen:2,3,3!K posten:I,4,7 lauf:5!H arena:16,2/2/2-9/2/3 saeulen:232,3,1 ziel`],
['Dornenhecke','sehr schwer',`
Rosenkrieg|sa|start dornen:3,4,3 saeulen:13131,2,1!H bretter:4/0/1-4/2/1-4/1/1-4/2/1,^ dornstufen:4 falter:4,3,1 ziel
Nadelstiche|ft|start eis:15,^^^....^^^ inseln:4,4,1!K dornen:3,3,3 saeulen:2313,2,1 posten:I,4,6 ziel
Dornröschens Garten|fe|start rankenkette:0213,3,3,N dornen:3,3,3!H torturm:a,I bretter:4/0/1-4/1/1-4/0/1,^ dornstufen:4 ziel
Stachelige Aussichten|ht|start saeulen:121212,3,1!K kruemel:14,..^...^...^ dornen:3,3,3 spinnen:4,^^ inseln:4,3,1 ziel
Im Dickicht|sn|start tunnel:14,I,..^......^,3 falter:4,4,1!H dornstufen:5 saeulen:1313,3,1,^,N maulwuerfe:5,3 ziel
Zerfallende Brücken|ha|start kruemelinseln:6,3,1!K kruemel:14,..^..^...^ kruemelturm:8 kruemelinseln:5,3,1,12321 dornen:3,2,3 ziel
Kalter Stahl|wt|start eis:20,^^^....^^....^^^ eisinseln:4,4,2!Y saeulen:2323,3,1 eisdach:6,I inseln:4,3,1 ziel
Distelfeld|st|start dornen:3,3,3 kuerbispaar:8!E dornen:3,4,3 pilzkette:4,4 posten:X,4,4 dornstufen:4 ziel
Das Nadelkissen|wn|start bretter:3/1/1-3/3/1-4/1/1-4/2/1,^ saeulen:13131,2,1!H eis:14,^^^...^^,I kruemelinseln:5,3,1,02020 ziel
Schalterdornen|fm|start torgrube:a,N dornen:3,3,3!K torkruemel:b saeulen:23232,3,1 tunnel:12,I,...^,3 ziel`],
['Meistergarten','super schwer',`
Gärtnergeselle|ft|start inseln:4,4,1!H dornen:3,3,3 falter:4,3,1 saeulen:131313,2,1 torturm:a,I bretter:4/0/1-4/2/1-4/1/1,^ ziel
Glatteis und Dornen|wn|start eis:21,^^^....^^^....^^^ eisinseln:4,5,2!K eisdach:5,I bretter:4/0/1-4/1/1-4/2/1,^,N inseln:4,3,1 ziel
Schwindelfrei|sa|start rankenkette:02020,3,3,N kruemelinseln:6,3,1,012321!H lift:6,^ saeulen:13131,3,1 bretter:3/1/1-4/2/1-4/1/1-4/2/1 ziel
Der Spießrutenlauf|ha|start dornen:3,4,3 posten:I,4,6!H tunnel:16,I,..^.......^,3 maulwuerfe:4,3 saeulen:2121,3,1,^,N dornstufen:4 ziel
Tausend Scherben|ht|start topfdach:I kruemel:14,..^...^..^..!K inseln:4,3,1 topfdach:j kruemelinseln:5,3,1 dornen:3,4,3 ziel
Schleusenmeister|st|start torkruemel:a dornen:3,3,3!H torgrube:b,N kruemelinseln:4,3,1,1212 falter:4,3,1 posten:I,4,6 ziel
Der Sturmgarten|sn|start bretter:4/0/1-4/2/1-4/3/1-4/2/1,^,N!K wespen:14,2 inseln:4,3,1 pilzkette:3,4 dornstufen:4 eis:15,^^^....^^^ ziel
Gipfel der Gärtner|fe|start dornstufen:4 rankenkette:0213,3,3,N!H kruemelturm:8 saeulen:2132,3,1 torturm:a,I dornen:3,3,3 ziel
Die letzte Hecke|wt|start saeulen:12121,3,1!K eis:20,^^^....^^....^^^,I falter:4,3,1 dornen:3,4,3 torkruemel:a bretter:4/0/1-4/1/1-4/2/1,^ ziel
Das große Erntefest|ha|start inseln:4,3,1 dornen:3,3,3!H torturm:a,I kruemelinseln:4,3,1!K falter:4,2,1 lauf:5!H arena:15,2/2/2-8/2/2 saeulen:131,3,1 ziel`],
['Neue Saat','leicht',`fest
Die Wasserrinne|ft|start rinne:9 luecke:3 rinne:10,^!L weitsprung:5 wache:S,8 gegenstrom:8 luecke:2 ziel
Wechselblüten|st|start wechselweg:4,2 lauf:6,S wechsel:4,2,1!K lauf:5 wechselweg:5,2 dornen:1 ziel
Der Rasensprenger|sa|start sprenger:4 lauf:6 sprenger:3 wache:S,8!s sprengerkette:1,3 dornen:2 sprenger:4 ziel
Kletten im Pelz|ht|start klettenwand:4 lauf:6,S klettenwand:6!H luecke:3 klettenhang:3,1,3 dornen:1 klettenwand:4 ziel
Der Maulwurfsgang|fm|start gang:4 wache:S,8 gang:6!E luecke:3 gangturm:7 dornen:2 ziel
Die erste Krähe|ha|start kraehe:12 luecke:3 kraehe:12!K treppe:3 dornen:2 kraehe:13 ziel
Der Nashornkäfer|st|start wache:J,13 luecke:3 wache:J,12!E treppe:2 wache:J,13 dornen:2 ziel
Möhrenrakete|fe|start lauf:6!L wache:I,9 wache:S,9,S luecke:3 topftablett:3 wache:J,12 matsch:6 ziel
Zaubersaat|fr|start lauf:6!s luecke:4 bretter:3/1/3-3/2/3 klettenwand:4 luecke:4 sprenger:4 ziel
Alles neu macht der Mai|fe|start rinne:8 kraehe:12!L wechselweg:4,2 klettenwand:5 gang:4 wache:J,12 sprenger:4 ziel`],
['Am Wassergraben','leicht bis mittel',`
Bachlauf|ft|start rinneninseln:3,2,3 rinne:12,^^!K weitsprung:5 matsch:6 gegenstrom:10,^^ ziel
Springbrunnen|st|start sprengerkette:2,3 wache:S,8 sprengerturm!H luecke:3 sprengerdornen:3 sprenger:4,S ziel
Gegen den Strom|fm|start gegenstrom:12,^^ luecke:3 rinneninseln:3,3,3,<!s gegenstrom:10,,S treppe:2 gegenstrom:8 ziel
Die Mühlgasse|ht|start rinne:14,^^...^^!E weitsprung:5 kraehe:12 rinneninseln:4,2,3 faehre:11 ziel
Gießkannenwetter|sa|start sprenger:4 rinne:10,,S sprengerkette:2,3!K dornen:2 matschinseln:2,2,3 sprenger:3 ziel
Der übergelaufene Teich|sn|start faehre:11 wache:j,10!L rinneninseln:3,2,3,< sprengerkette:2,3 wache:j,9 ziel
Regenrinne|wn|start weitsprung:5 gegenstrom:10,^ weitsprung:5!H klettenwand:4 rinne:12,^^,S luecke:4 ziel
Wasserspiele|fe|start sprengerkette:3,3!G rinne:10,^^ falter:4,2,2 sprengerturm dornen:2 weitsprung:5 ziel
Im Seerosenbeet|st|start liftkette:2,2 rinneninseln:3,2,3!s faehre:11,.,N sprenger:4 wache:j,9 ziel
Der Dammbruch|ft|start rinne:16,^^....^^!K weitsprung:5 gegenstrom:12,^^,I rinneninseln:4,3,3 ziel`],
['Unter Tage','mittel',`
Maulwurfs U-Bahn|sn|start gang:8,S maulwuerfe:3,4 gangturm:7!H luecke:3 gang:6 tunnel:9,M,,3 ziel
Der verschüttete Schalter|ha|start torgang:a!E luecke:4 maulwuerfe:3,4 dornen:2,2,3 gangturm:8 ziel
Kellertreppe|ht|start torkeller:a,S gang:5 klettenwand:6,S!K torgang:b luecke:4 ziel
Wurzelwerk|fm|start gangturm:8 rankenkette:020,3!L gang:6 ranke:5,S spinnen:3 ziel
Zwei Etagen tiefer|wn|start torgang:a,S gangturm:7!s eis:12,^^ torgang:b,S inseln:3,3,2 ziel
Tunnelblick|sa|start tunnel:12,J,,3 gang:4 tunnel:10,I,,3!H gangturm:6 tunnel:9,Z,,4 ziel
Das Labyrinth der Gärtner|st|start gang:6 torsprenger:a,S gangturm:8!E torklette:b,5,1 gang:4 dornen:2 ziel
Kartoffelexpress|ha|start rinne:12,^^ gang:8!K rinne:10,,S gangturm:7 weitsprung:5 maulwuerfe:3,4 ziel
Schatzkammer|fe|start torklette:a,6,1 gang:5!G torgang:b,I kruemel:8 luecke:4 ziel
Königin der Tunnel|fr|start gang:6,S tunnel:9,M,,3 luecke:3!K torgang:a lauf:5!H arena:20,4/2/3-12/2/3 lauf:6 ziel`],
['Im Takt der Blüten','mittel',`
Erster Walzer|fm|start wechsel:4,2,2 wache:S,8 wechselturm:5!K luecke:3 dornen:2 ziel
Dreivierteltakt|ft|start wechselweg:4,3 klettenwand:6!H wechsel:4,2,2,1212 kraehe:12 ziel
Rot und Lila|sa|start wechsel:5,2,2!s wache:S,9 wechselturm:6 luecke:4 ziel
Blütenbrücke|st|start wechselweg:3,4 sprengerkette:2,3!E wechsel:4,2,2 wache:I,9 ziel
Tanz im Beet|fe|start torwechsel:a,S inseln:3,2,2!L wechselweg:5,3 dornen:2,2,3 ziel
Pünktlich um acht|ht|start wechselturm:7 rinneninseln:3,2,3 wechsel:4,2,2,0101!K posten:I,3,7 ziel
Der Taktstock|ha|start wechsel:4,1,2 turm:6,=,S!H wechselweg:4,2 falter:4,2,2 ziel
Glockenblumen|wt|start wechselturm:5 eis:12,^^!s wechsel:5,2,2 eisinseln:3,2,3 ziel
Synkopen|sn|start wechsel:5,2,2,01010!E spinnen:3,^ wechselweg:4,2 gang:4 ziel
Schlussakkord|wn|start wechselweg:4,2 klettenhang:3,1,4 wechselturm:6!Y luecke:4 wache:J,12 ziel`],
['Klettenwald','mittel',`
Senkrechtstarter|ft|start klettenwand:7 luecke:3 kamin:7!K klettenhang:3,1,4 dornen:2 ziel
Schornsteinfeger|wt|start kamin:8 eisinseln:3,2,3!H kamin:6 klettenwand:7,S luecke:4 ziel
Haftpflicht|ht|start klettenhang:3,2,4 wache:J,12!L klettenhang:4,2,4 dornen:2,2,3 ziel
Der Kletterwald|st|start ranke:6 klettenhang:3,2,4!s rankenkette:020,3 kamin:7 wespen:10 ziel
Über die Mauer|sa|start klettenwand:8,S kraehe:12 torklette:a,6,1!E saeulen:121,2,1 klettenwand:6 ziel
Hoch und wieder runter|fm|start kamin:7 sprengerturm!K klettenwand:8 kruemelinseln:3,3,2 ziel
Das Klettennest|ha|start spinnen:3 klettenhang:4,2,4!H torklette:a,7,1 posten:J,3,9 ziel
Spechtbaum|fr|start klettenwand:6 kruemelturm:7 klettenhang:3,2,5!G turm:8 luecke:4 ziel
Efeu und Eulen|sn|start klettenhang:3,2,4 falter:4,2,2!E kamin:9 falter:3,2,2 klettenwand:5,I ziel
Wand an Wand|fe|start kamin:7,2 klettenhang:4,2,4,^!K kamin:8 weitsprung:5 klettenwand:7,j ziel`],
['Krähenflug','schwer',`
Saatkrähen|ha|start kraehengrube:4,3,3 kraehe:18,2!K inseln:4,2,2 kraehe:12 dornen:2,2,3 ziel
Vogelscheuche gesucht|ht|start kraehe:18,2 bretter:3/1/2-3/2/2-3/1/2!E kraehengrube:4,2,3 posten:I,4,6 ziel
Käferkampf|st|start posten:J,4,8 wache:J,14,S!L tunnel:12,J,,3 luecke:4 posten:J,3,9 ziel
Rammbock|sa|start wache:J,14,I inseln:4,2,3,S!H posten:J,4,7 dornen:3,1 klettenwand:6 ziel
Luftangriff|fm|start kraehengrube:4,3,2 wespen:14,2!Y falter:4,2,1 kraehe:18,2 ziel
Das Käferrennen|ft|start rinne:14,^^...^^ posten:J,4,8!E weitsprung:5 wache:J,14 saeulen:121,3,1 ziel
Dämmerung der Krähen|sn|start kraehe:18,2 sprengerkette:3,4!s kraehengrube:4,3,2 spinnen:3,^ ziel
Horn und Schnabel|fr|start posten:J,4,8 kraehengrube:4,2,2!K wache:J,14,S eisinseln:4,2,3 kraehe:12 ziel
Schwarze Federn|wn|start kraehe:18,2 eis:14,^^...^^!H kraehengrube:4,3,2 klettenhang:4,2,4 ziel
Die Krähenkönigin|ha|start kraehengrube:4,3,3 posten:J,4,8!K dornen:3,1 lauf:5!H arena:17,3/2/3-10/2/2 kraehe:12 luecke:4 ziel`],
['Sommergewitter','schwer',`
Wolkenbruch|sa|start sprengerkette:3,4,^ rinneninseln:4,3,2!K gegenstrom:14,^^...^^ weitsprung:5 ziel
Blitz und Donner|sn|start wechsel:5,2,2 dornen:3,1!H sprengerkette:3,4 falter:4,2,1 ziel
Hochwasser|ft|start rinne:18,^^...^^..^^!E weitsprung:5 rinneninseln:4,4,2 gegenstrom:12,^^,I ziel
Sturmflut|wn|start weitsprung:5 rinneninseln:4,3,2,<!s sprengerkette:3,4,.,N dornen:2,3,3 ziel
Unter Strom|st|start gegenstrom:16,^^....^^,I rinneninseln:4,3,2,<!K posten:J,4,7 weitsprung:5 ziel
Regentanz|fe|start wechselweg:3,4 sprengerkette:3,4!L wechselturm:7 inseln:4,3,1 ziel
Schleuse im Sturm|fm|start torsprenger:a,I weitsprung:5!H torklette:b,6,1 rinneninseln:4,3,2 kraehe:18,2 ziel
Hagelschlag|wt|start eis:14,^^...^^ sprengerkette:3,4,^!Y eisinseln:4,3,2 rinne:14,^^...^^ ziel
Wasserfall aufwärts|sa|start sprengerturm kamin:8 sprengerkette:3,4!K klettenhang:4,2,4 saeulen:232,3,1 ziel
Nach dem Regen|ht|start matsch:12,^...^,I sprengerkette:3,4!E rinneninseln:4,3,2 bretter:4/1/2-4/2/1-4/1/1 ziel`],
['Das große Umgraben','schwer',`
Drunter und drüber|ha|start gangturm:8 klettenhang:4,3,4!H gang:6,I inseln:4,3,1 torgang:a,I ziel
Akkordarbeit|st|start torwechsel:a,I dornen:2,3,3!K posten:J,4,7 sprengerkette:3,4 ziel
Umleitung|ht|start torgang:a,I rinne:14,^^...^^ torklette:b,7,1!L kraehengrube:4,3,2 ziel
Baustelle im Beet|fm|start kruemelinseln:5,3,1 kamin:9!s kruemel:12,..^..^ gang:6,I luecke:4,N ziel
Der Maulwurf mauert|sn|start maulwuerfe:4,3 torgang:a,I!H klettenhang:4,2,5 torsprenger:b,I falter:4,3,1 ziel
Tiefbau und Hochbau|fr|start gangturm:9 eisinseln:4,3,2!E kamin:9,2 saeulen:1313,2,1 posten:J,4,8 ziel
Spatenstich|ft|start dornen:3,2,4 gangturm:8 rinneninseln:4,3,2!K klettenwand:8,I dornstufen:3 ziel
Verkehrte Welt|wt|start gegenstrom:14,^^...^^ sprengerturm wechsel:5,2,2!L eis:14,^^...^^,S ziel
Schacht dreizehn|wn|start kamin:9 torklette:a,7,1!H spinnen:4,^ klettenhang:4,3,4 weitsprung:5 ziel
Die Baggerschnecke|sa|start gang:6,I klettenhang:4,2,4!K dornen:2,3,3 torgang:a lauf:5!H arena:16,2/2/2-9/2/3 weitsprung:5 ziel`],
['Dorniges Erbe','sehr schwer',`
Rosenstrom|fe|start rinne:18,^^...^^...^^!H rinneninseln:4,4,2 dornen:3,3,3 weitsprung:6 klettenhang:4,2,4,^ ziel
Nadel und Faden|sa|start spinnen:4,^^ saeulen:13131,2,1!K kraehengrube:4,3,2 dornen:3,3,3 klettenhang:4,3,4,^ ziel
Dornentakt|fm|start wechsel:5,1,3 dornen:2,3,3!H bretter:4/0/1-4/2/1-4/1/1,^ wechselturm:8 ziel
Stachelige Dusche|st|start sprengerkette:4,4,^!s dornstufen:4 sprengerkette:3,4,^ dornen:3,2,5 ziel
Hörner und Dornen|ht|start posten:J,4,7 dornen:3,3,3!K posten:J,4,6 saeulen:2323,3,1 kraehe:18,2 ziel
Schwarzer Garten|sn|start kraehengrube:4,4,2 dornen:3,3,3!L falter:4,4,1 kamin:9 saeulen:12121,3,1,^,N ziel
Eisige Rinnen|wn|start eis:20,^^^....^^....^^^ rinneninseln:4,4,2,<!H eisinseln:4,4,2 gegenstrom:14,^^...^^,I ziel
Bittere Ernte|ha|start kruemelinseln:6,3,1 torklette:a,7,1!K kruemel:12,..^...^ dornen:3,2,5 klettenhang:4,3,4 ziel
Kein Zurück|wt|start inseln:4,4,1!Y torgang:a,I dornen:3,3,3 sprengerkette:4,4 eisdach:5,I ziel
Hinter der Hecke|ft|start klettenhang:4,4,4,^!H rinneninseln:4,4,2 dornstufen:5 posten:J,4,6 bretter:4/0/1-4/1/1-4/0/1,^ ziel`],
['Garten der Legenden','super schwer',`
Gießkannenkönig|st|start sprengerkette:4,4,^!H rinne:20,^^^....^^^...^^ weitsprung:6 rinneninseln:4,5,2 dornen:3,3,5 ziel
Meisterkletterer|ht|start klettenhang:4,4,4,^ kamin:10!K saeulen:13131,3,1 klettenhang:4,3,5 dornen:3,2,5 torklette:a,8,1 ziel
Der Uhrmacher|sn|start wechsel:5,1,3!L dornen:3,2,5 saeulen:12121,3,1 torwechsel:a,I inseln:4,3,1 ziel
Hornissensommer|sa|start wespen:14,2 posten:J,4,6!H kraehengrube:4,4,2 dornen:3,3,3 falter:4,4,1 posten:J,4,7 ziel
Tausend Meter tief|ha|start torgang:a,I klettenhang:4,3,4,^!K gangturm:9 kruemelinseln:6,3,1 dornen:3,4,3 torsprenger:b,I ziel
Polarnacht|wn|start eis:21,^^^....^^^....^^^ eisinseln:4,5,2!Y sprengerkette:4,4,^ gegenstrom:16,^^....^^,I saeulen:12121,3,1 ziel
Kopf im Wind|ft|start kraehengrube:4,4,2 bretter:4/0/1-4/2/1-4/3/1-4/2/1,^,N!s weitsprung:6 klettenhang:4,3,4 dornen:3,3,3 ziel
Rakete zum Mond|fr|start dornstufen:5 rinneninseln:4,4,2!L kamin:10 posten:J,4,6 saeulen:23232,3,1 sprengerkette:3,4,^ ziel
Alle Register|fm|start inseln:4,4,1!H torklette:a,7,1 rinne:18,^^^....^^^ torgang:b,I kraehengrube:4,3,2 dornen:3,3,3 klettenhang:4,2,4 ziel
Das letzte Kraut|fe|start rinneninseln:4,4,2 dornen:3,3,3!K posten:J,4,6 klettenhang:4,3,4!H sprengerkette:3,4 lauf:5!H arena:15,2/2/2-8/2/2 kraehengrube:4,2,2 dornen:3,2,3 ziel`],
['Werkstatt der Winde','mittel',`
Krähen über Krümeln|ht|start kruemelkraehe luecke:3!H kamin:6 rinne:9 wache:S,9 ziel
Der Flugschein|st|start raketengrube:8 kraehe:12 sprenger:4 bretter:3/1/2-3/2/2 matsch:7,^ ziel
Blühende Dusche|fe|start sprengerbluete dornen:2,2,4 gang:5!K falter:4,2,2 ziel
Pusteprobe|fm|start luecke:4 pustegrube:8 wache:I,8 dornen:2,2,3 wechselweg:4,2 klettenwand:4 ziel
Kletterflug|sa|start kletterflug:3 matsch:8 kruemelinseln:3,2,1 wache:I,9!K kletterflug:4 dornen:2 ziel
Blatt auf Bestellung|ft|start saatgrube:7 klettenwand:5 kruemel:7 luecke:4 wechsel:4,2,2 ziel`],
['Meisterwerkstatt','schwer',`
Rinnenballett|ft|start bluetenrinne:3,3 kamin:8 kraehengrube:4,2,3 saeulen:131,2,1!K dornen:3 ziel
Saat und Sturm|ha|start saatgrube:8,N kruemelkraehe klettenhang:4,2,4!H rinneninseln:4,3,2 dornen:3,2,4 ziel
Vier Winde|sn|start sprengerbluete:3,V posten:J,4,8!K pustegrube:10 dornen:2,3,3 kletterflug:4 ziel
Doppelter Boden|sa|start kruemelkraehe:12,...^....^... wechselweg:4,2 inseln:4,3,1!E posten:I,4,6 kletterflug:4,4,N dornen:2,3,3 ziel
Der Dornenschlot|wt|start dornenkamin:8 eisinseln:4,3,2 raketengrube:9 wechsel:5,2,2 dornen:3,2,5 ziel`],
['Nach dem Winterschlaf','mittel',`
Moosige Wände|fm|start rinnenwand:4,5 matsch:8,,j kruemelkletten:1,2,4!E rinnenwand:4,6 dornen:2 ziel
Bohnensprung|ft|start luecke:3 bohnengrube:6 wache:S,9 matschbluete:2,2 pilz:4 ziel
Scharfe Schoten|st|start chilidornen:9 sprenger:4,S dornen:2,2,4 gang:5,I luecke:4 wache:J,12 ziel
Tiefer Schacht|fe|start grubenkamin:7 kraehe:13 pilzkette:1,4!E grubenkamin:8 luecke:4 dornen:2 ziel
Die Spinnenbrücke|ha|start spinnenbruecke:10,2 inseln:3,2,2!K spinnenbruecke:12,2,......^ ranke:5 dornen:2,2,4 ziel
Der Hinterausgang|sn|start gangbluete:5 falter:3,2,2 bretter:3/1/3-3/2/2!K gangbluete:6 wache:S,9 ziel
Käferbrücke|ht|start kaeferbruecke:4,7 kruemelkletten:2!H wache:I,9 kaeferbruecke:4,8,I dornen:2 ziel
Kandierte Blüten|wt|start eisbluete:1 wache:S,9 eisbluete:2!H klettenwand:5 luecke:3 ziel
Rankenaufzug|sa|start rankenblatt:3 wache:S,10!K rinne:9,^ luecke:4 rankenblatt:3 ziel`],
['Wilde Pfade','schwer',`
Bohnenakrobat|ft|start bohnengrube:7 inseln:4,2,2 kruemelkletten:2,3,5 dornen:2,3,3 wespen:12 ziel
Käferkolonne|fe|start kaeferbruecke:5,6 dornen:2,2,3 posten:J,4,7!K kaeferbruecke:4,6,X klettenhang:4,2,4 ziel
Über den Wildbach|st|start rinnenwand:4,6,I rinneninseln:4,2,2!K rinnenwand:5,6 dornenweg:02-12-02 torklette:a,6,1 ziel
Geheimgang|ht|start gangbluete:6,N inseln:4,3,2!H torgang:a,I kruemelkraehe dornen:2,2,3 ziel
Weberknecht|ha|start spinnenbruecke:14,3 saeulen:212,3,1,^!H spinnen:3,^^ kruemelinseln:4,3,1 grubenkamin:8 ziel
Moorblüten|fm|start matschbluete:3 dornen:2,2,3!K matschinseln:3,3,2 wechselturm:6 luecke:4,N ziel
Luftpost|wn|start rankenblatt:3 eisinseln:4,3,3!H pilzblatt:3 falter:4,2,2 rinnenwand:4,5 ziel
Frostblumen|fr|start eisbluete:2,3,2,^ eis:12,^^ eisbluete:2,3,3!E posten:S,4,6 eisinseln:4,2,2 ziel
Falterpilze|sn|start pilzfalter:2,4 dornen:3,1!E pilzfalter:3,4 bretter:3/1/1-4/2/2,^ kamin:8,2 ziel
Heiße Sohlen|sa|start chilidornen:11 posten:I,4,7 kletterflug:3,5 saeulen:132,2,1 dornen:3,1 ziel`],
['Mondgarten','schwer',`
Der kalte Kamin|fr|start grubenkamin:9 eisinseln:4,3,2!K dornenkamin:9 eis:14,^^...^^,I dornen:2,2,3 ziel
Sternschnuppen|sa|start raketengrube:9 kraehengrube:4,3,2 dornen:3,1 pilzfalter:2,4,V saeulen:1212,3,1 ziel
Schlafende Blüten|fm|start bluetenrinne:2,3 dornenweg:02-22-02!K wechselweg:4,3 bretter:3/1/2-4/2/1-3/0/2 posten:I,4,6 ziel
Eulenruf|ha|start kraehe:18,2 kruemelkraehe:12!H inseln:4,3,1 sprengerkette:2,4,.,N dornstufen:3 ziel
Reifglanz|wn|start eis:16,^^...^^..^^ eisbluete:2,3,2!E eisdach:5 spinnenbruecke:12,2 eisinseln:4,3,2 ziel
Traumfänger|sa|start spinnenbruecke:14,3,......^ rankenkette:0202,3,3,N!H saeulen:12121,3,1 spinnen:3,^^ dornen:2,3,3 ziel
Mondleiter|sn|start klettenhang:4,2,5 dornenkamin:8 wechsel:4,2,2,,V!K dornen:3,2,6 luecke:4 ziel
Glühwürmchenweg|fe|start gangbluete:5 maulwuerfe:4,3 bretter:4/0/1-4/1/1-4/2/1!H tunnel:11,I,...^,3 rinnenwand:5,6,I ziel
Pusteflug bei Nacht|sn|start pustegrube:11 falter:4,3,1 saeulen:1313,3,1 dornen:3,2,5 klettenwand:7,I ziel
Nachtschattengewächs|ha|start matschbluete:3,2 kletterflug:4,5,N!E dornen:3,2,5 torranke:a,I inseln:4,3,1 ziel`],
['Wetterwechsel','schwer',`
Gegenwind|ht|start gegenstrom:16,^^....^^,I saeulen:13131,2,1!K rinneninseln:4,3,2,>< rinnenwand:5,7 dornen:3,2,6 ziel
Donnerbohne|st|start bohnengrube:8 dornen:3,1 kraehengrube:4,3,2 kletterflug:4,4,V inseln:4,3,1 ziel
Regenbogenbrücke|fe|start wechselweg:4,3 matschbluete:2,3!H dornstufen:4 kruemelkletten:2,3,5 saeulen:2323,2,1 ziel
Nebelbank|fr|start kruemelkraehe:14,...^....^..^.. eisdach:5,I!K inseln:4,4,1 grubenkamin:8,2 dornen:3,2,5 ziel
Aprilschauer|fm|start sprengerkette:3,4 dornen:3,2,5!H rinne:16,^^...^^ bretter:4/1/1-4/2/1-4/1/1,^ sprengerbluete:3 ziel
Sonnenbrand|sa|start chilidornen:13 kruemelinseln:5,3,1 posten:I,4,6 sprengerturm dornenweg:03-12-03 ziel
Böen im Beet|ft|start pilzfalter:2,4 rinnenwand:5,6!K falter:4,3,1 dornen:3,2,5 wespen:14,2 torgrube:a,N ziel
Schneetreiben|wn|start eis:18,^^^...^^...^^ eisinseln:4,3,2!E eisbluete:3,3,2 posten:J,4,7 dornen:3,1 ziel
Blitzeis|wt|start eisinseln:4,4,2 eis:15,^^^....^^^!H torturm:a,I eisbluete:2,3,2,^ saeulen:1313,3,1 ziel
Die Gewitterschnecke|ha|start kaeferbruecke:4,7 dornenweg:02-13-02!K bluetenrinne:2,3 lauf:5!H arena:16,2/2/2-9/2/3 inseln:4,2,1 ziel`],
['Dornenreich','sehr schwer',`
Stachelbeerwein|ha|start chilidornen:12 saeulen:12121,3,1 spinnenbruecke:14,3,......^...^ lauf:4 dornen:3,2,5 klettenhang:4,3,4 ziel
Stich um Stich|sn|start bohnengrube:8 wespen:14,2 dornenweg:03-23-03 klettenhang:4,3,4,^ bretter:4/0/1-4/1/1-4/0/1,^ ziel
Im Bann der Ranken|ht|start rankenkette:0213,3,3,N dornen:3,3,3!H torkruemel:a kletterflug:4,4 saeulen:131313,2,1 ziel
Dornenkrone|fe|start dornenkamin:9 dornenweg:03-13-22-13!K kletterflug:4,5,N rinneninseln:4,3,2 lauf:4 saeulen:1312,3,1 ziel
Kaktusblüte|wt|start gangbluete:6 eisinseln:4,4,2!E dornenweg:12-22-12 eisdach:6,I rinnenwand:5,6 ziel
Rosenkavalier|sa|start dornstufen:5 posten:J,4,6!H kruemelkraehe:14,....^...^... saeulen:2323,3,1 grubenkamin:9 ziel
Im Nadelwald|fr|start eis:15,^^^....^^^ dornenkamin:8!E eisbluete:3,3,2,^ saeulen:13131,3,1 pilzfalter:2,4 ziel
Brennnesselbad|fm|start matschbluete:3,3 dornen:3,3,5!K sprengerkette:3,4,^ spinnen:4,^^ matsch:14,^..^...^..^ ziel
Distelsturm|st|start dornen:3,4,3 rinnenwand:5,7,I!H bretter:3/1/1-4/2/1-4/1/1,^ sprengerbluete:3 posten:I,4,6 ziel
Hecke im Wind|ft|start bluetenrinne:3,3 dornenweg:12-23-13-03!K inseln:4,4,1 kruemelkletten:2,3,5 falter:4,3,1 ziel`],
['Zerbrechliche Welt','sehr schwer',`
Eile mit Weile|st|start saatgrube:8 kruemel:12,..^..^ dornen:3,2,5 falter:4,3,1 klettenhang:4,3,5 ziel
Krumme Käfer|sa|start kaeferbruecke:5,6 dornenweg:13-03-13-03!E kaeferbruecke:4,6,I rinneninseln:4,4,2 grubenkamin:9,2 ziel
Spinnfäden|ha|start spinnenbruecke:18,4,......^...^ dornenweg:03-13-03!K torsprenger:a,I bretter:4/0/1-4/2/1-4/1/1 spinnen:3,^^ ziel
Bröselkuchen|ht|start kruemel:12,..^...^ sprengerkette:3,4,^!K kruemelkletten:2,3,5 dornen:3,3,3 saeulen:13131,2,1,^,N ziel
Der seidene Faden|sn|start rankenkette:02020,3,3,N spinnenbruecke:14,3,...^...^!H dornenweg:03-23-12-03 wechselweg:4,3 inseln:4,3,1 ziel
Porzellangarten|ft|start topfdach:I kruemelkletten:2,3,5!H dornenweg:03-12-23-13 kruemelkraehe:14,...^...^....^. inseln:4,4,1 torkruemel:a ziel
Federleicht|fe|start pustegrube:12 kruemelinseln:6,3,1 dornen:3,2,5 kraehengrube:4,4,2 saeulen:12121,3,1 ziel
Das Kartenhaus|fm|start kruemelturm:8 inseln:4,4,1!H kruemelinseln:5,3,1,12321 dornen:3,4,3 rinnenwand:5,7 ziel
Glasgarten|fr|start eisbluete:3,3,2 topfdach:S!E lauf:5 dornen:3,3,3 eisdach:5,I kletterflug:4,5 bretter:4/0/1-4/1/1-4/0/1,^ ziel
Dünnes Eis|wn|start eisinseln:4,5,2 kruemelinseln:5,3,1!K eis:20,^^^....^^....^^^ kruemelkraehe:12 dornen:3,3,3 ziel`],
['Gegen die Zeit','sehr schwer',`
Überstunden|fm|start torklette:a,8,1 inseln:4,4,1 dornen:3,3,3 chilidornen:14 kletterflug:4,5,N bretter:3/0/1-4/2/1-4/1/1,^ ziel
Die Winteruhr|wn|start eisdach:6,I falter:4,4,1!H dornen:3,1 eisbluete:3,3,2,^ kamin:10 saeulen:1313,3,1 ziel
Eiszeit|wt|start eis:21,^^^....^^^....^^^ eisbluete:2,3,2!E dornen:3,2,5 sprengerkette:3,4,^ eisinseln:4,4,2 ziel
Fünf vor zwölf|ha|start wechselturm:8 lauf:5 dornen:3,3,3!H falter:4,4,1 rinnenwand:5,6 lauf:5 saeulen:2323,2,1 ziel
Tick und Tack|fe|start matschbluete:3 spinnen:4,^^!K dornenweg:12-23-13-03 wechselweg:4,3 klettenhang:4,3,5 dornstufen:4 ziel
Stundenblume|sn|start wechsel:5,1,3 dornen:3,3,5!K gangbluete:5 saeulen:12121,3,1 posten:I,4,6 ziel
Wettlauf mit der Krähe|st|start raketengrube:9 kraehengrube:4,4,2 dornen:3,3,3 kraehe:18,2 klettenhang:4,4,4,^ saeulen:2323,3,1 ziel
Keine Atempause|sa|start dornen:3,4,3 kruemelkraehe:14,...^....^..^..!H pilzfalter:3,4 saeulen:13131,3,1 grubenkamin:10 bretter:4/0/1-4/1/1-4/2/1,^ ziel
Rinnenwalzer|ft|start rinnenbluete:4,3 rinneninseln:4,4,2!K dornenweg:03-13-23-03 sprengerbluete:3 inseln:4,3,1 ziel
Die Sanduhrschnecke|ht|start kruemelkletten:2,3,5 dornenweg:03-12-03!K posten:J,4,6 bluetenrinne:2,3 lauf:5!H arena:15,2/2/2-8/2/2 falter:4,2,1 ziel`],
['Königsbeete','super schwer',`
Der Hofnarr|ft|start pilzfalter:3,4 bohnengrube:8 dornen:3,4,3 kruemelinseln:6,3,1 saeulen:12121,3,1 klettenhang:4,4,4 ziel
Die Palastwache|ht|start posten:I,4,6 dornen:3,4,3!K tunnel:16,I,..^.......^,3 kletterflug:4,5,N posten:J,4,6 saeulen:23232,3,1 ziel
Rittersporn|sa|start posten:J,4,6 dornen:3,4,3!H rinnenwand:5,7,I saeulen:21212,3,1,^,N dornenweg:03-23-03 kaeferbruecke:5,6 ziel
Thron aus Dornen|ha|start dornen:3,4,3 torgang:a,I!H dornstufen:5 spinnenbruecke:18,4,...^...^...^ saeulen:13131,3,1 dornenweg:12-23-12 ziel
Die Frostkönigin|wn|start eis:15,^^^....^^^ dornen:3,3,3!K eisinseln:4,5,2 dornenkamin:9 eisbluete:3,3,2,^ bretter:4/1/1-4/2/1,^ ziel
Kronjuwelen|fm|start raketengrube:10 dornen:3,4,3 grubenkamin:10 falter:4,4,1 rinneninseln:4,4,2 bretter:4/1/1-4/2/1-4/1/1,^ ziel
Kaiserkrone|fe|start dornenkamin:10 lauf:5 dornenweg:03-13-22-13-03!K bretter:4/0/1-4/2/1-4/3/1-4/2/1,^ sprengerkette:4,4,^ kruemelkraehe:14,..^...^...^.. inseln:4,4,1 ziel
Königskerze|st|start dornen:3,4,3 kletterflug:4,5,V!H saeulen:131313,3,1 rinneninseln:4,4,2 rinnenbluete:4,3 dornstufen:5 ziel
Hermelinpelz|fr|start eisdach:6,I saeulen:12121,3,1!K dornen:3,4,3 gangbluete:6 eis:20,^^^....^^....^^^ inseln:4,4,1 ziel
Samt und Stacheln|sn|start wechsel:5,1,3 lauf:4 dornen:3,2,5!H kruemelkletten:2,3,5 sprengerbluete:3 saeulen:12121,3,1 dornen:3,3,3 ziel`],
['Krone des Gartens','super schwer',`
Fünf Gewalten|ha|start chilidornen:14 kruemelkraehe:14,...^....^..^.. dornen:3,4,3 rinneninseln:4,5,2 dornenweg:03-13-23-03 klettenhang:4,3,5,^ saeulen:23232,3,1 ziel
Ohne doppelten Boden|st|start inseln:4,5,1 kruemelinseln:6,3,1,012321!K dornen:3,3,5 pilzfalter:3,4 grubenkamin:10,2 saeulen:12321,3,1 dornen:3,3,3 ziel
Bohnen bis zum Himmel|fe|start bohnengrube:9 dornen:3,4,3 kletterflug:4,5 falter:4,4,1 dornstufen:5 saeulen:131313,3,1 ziel
Alles auf Grün|ft|start sprengerkette:4,4,^ dornstufen:5!H bretter:4/0/1-4/2/1-4/1/1-4/2/1,^ kletterflug:4,5,V rinnenbluete:4,3 saeulen:131313,2,1 dornen:3,2,5 ziel
Der vorletzte Halm|ht|start kaeferbruecke:5,6 dornen:3,5,3!H kruemelkletten:2,3,5 saeulen:21212,3,1 bluetenrinne:2,3 dornstufen:5 dornenweg:03-13-03 ziel
Mitternachtsblüte|wn|start gangbluete:6,N dornen:3,4,3!K eisbluete:3,3,2,^ falter:4,4,1 rinnenwand:5,7 lauf:4 dornen:3,3,3 inseln:4,4,1 ziel
Das Nadelöhr|sn|start dornen:3,5,3 spinnenbruecke:18,4,......^...^!H bretter:4/0/1-4/1/1-4/0/1-4/1/1,^ dornenkamin:10 saeulen:12121,3,1,^,N dornenweg:03-13-23-03 ziel
Sturm auf die Hecke|sa|start kraehengrube:4,4,2 dornen:3,4,3!H posten:J,4,6 rinnenwand:5,7,I bretter:4/0/1-4/2/1-4/3/1-4/2/1,^,N dornenweg:03-13-23-03 ziel
Der lange Winter|wt|start eis:21,^^^....^^^....^^^ dornen:3,4,3!K eisbluete:3,3,2,^ saeulen:13131,3,1 rinnenwand:5,7 eisinseln:4,5,2 ziel
Das dreihundertste Beet|fe|start dornen:3,3,3 rinnenwand:5,6!K kletterflug:4,5,N kruemelkraehe:12 lauf:5!H arena:15,2/2/2-8/2/2 spinnenbruecke:14,3 dornenweg:03-13-03 inseln:4,3,1 ziel`]];
const lies=([titel,stufe,t])=>{const z=t.trim().split('\n'),fest=z[0]==='fest';if(fest)z.shift();return{titel,stufe,fest,level:z.map(q=>{const [name,s,plan]=q.split('|').map(x=>x.trim());if(!kurz[s]||!plan)throw Error(q);return{name,scene:kurz[s],plan}})}};
module.exports=kapitel.map(lies);module.exports.lies=lies;
