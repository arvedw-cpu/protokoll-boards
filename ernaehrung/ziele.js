/* Trainingsziele: Stufenpläne mit Tests, Übungsbausteine für eine Einheit von 30–40 Minuten und das Erkennen von Testwerten aus Text.
   Ziel 1 ist der freie Handstand; Beweglichkeit (Hände flach auf den Boden) und Kraft arbeiten ihm zu. */
const ERN_ZIELE = (() => {
// Tests: hoch = höher ist besser. Namen im Text für „Ergebnis erzählen“.
const TESTS = {
 wand:{name:'Handstand an der Wand (Bauch zur Wand)', einheit:'s', hoch:true, namen:'handstand an der wand|wandhandstand|an der wand|bauch zur wand|wand|handstand'},
 frei:{name:'Freier Handstand', einheit:'s', hoch:true, namen:'freier handstand|frei stehen|freihandstand|frei|freistehend'},
 elefant:{name:'Elefantenstand / Krähe', einheit:'s', hoch:true, namen:'elefantenhandstand|elefantenstand|elefant|krähe|kraehe|frosch'},
 pike:{name:'Pike-Halten (Hände und Füße am Boden)', einheit:'s', hoch:true, namen:'pike-halten|pike halten|pike position|pike-position|pike'},
 taps:{name:'Schulter-Taps an der Wand', einheit:'Wdh.', hoch:true, namen:'schulter-taps|schultertaps|schulter taps|taps'},
 heel:{name:'Balance mit gelösten Fersen an der Wand', einheit:'s', hoch:true, namen:'fersen gelöst|fersen lösen|fersen von der wand|heel pulls|heel pull|fersen'},
 finger:{name:'Vorbeuge: Fingerspitzen bis Boden', einheit:'cm', hoch:false, namen:'fingerspitzen|finger'},
 ballen:{name:'Vorbeuge: Handballen bis Boden', einheit:'cm', hoch:false, namen:'handballen|ballen|handballen zum boden'},
 flach:{name:'Handflächen flach am Boden halten', einheit:'s', hoch:true, namen:'handflächen flach|hände flach|flach'},
 klimmzug:{name:'Klimmzüge am Stück', einheit:'Wdh.', hoch:true, namen:'klimmzüge|klimmzug|pull-ups|pullups'},
 liegestuetz:{name:'Liegestütze am Stück', einheit:'Wdh.', hoch:true, namen:'liegestütze|liegestützen|liegestütz|push-ups|pushups'},
 pikepushup:{name:'Pike Push-ups am Stück', einheit:'Wdh.', hoch:true, namen:'pike push-ups|pike pushups|pike push ups|pike-liegestütze|pike liegestütze'},
};
const UEBUNG = {
 // Warm-up, 10 Minuten
 hg_kreisen:['Handgelenke vorbereiten', '1 Min.', 'Im Vierfüßler: Handgelenke kreisen, dann Finger nach vorn, hinten und zur Seite gedreht leicht Gewicht nach vorn verlagern.'],
 schulter:['Schultern öffnen', '1 Min.', 'Arme kreisen, dann mit Besenstiel oder Handtuch „Dislocates“: gestreckte Arme über den Kopf nach hinten und zurück.'],
 katze:['Katze-Kuh und Brustwirbel-Rotation', '1 Min.', 'Im Vierfüßler rund und hohl, dann eine Hand an den Hinterkopf und den Ellbogen zur Decke aufdrehen.'],
 halos:['Kettlebell Halos', '8 kg · 2 × 5 je Richtung', 'Kettlebell am Horn kopfüber halten und eng um den Kopf führen, Rumpf fest.'],
 good:['Good Mornings und Hüftkreisen', '1 Min.', 'Hände hinter den Kopf, mit langem Rücken aus der Hüfte nach vorn neigen; danach große Hüftkreise.'],
 flow:['Animal-Flow-Einstieg', '2 Min.', 'Beast Hold → Crab Reach → Beast, im eigenen Tempo, 5–6 Runden.'],
 scap:['Schulterblatt-Aktivierung', '10 Scapula-Push-ups + 5 Scapula-Pulls', 'In der Liegestützposition nur die Schulterblätter zusammen und auseinander; am Klimmzugbalken hängend die Schultern nach unten ziehen.'],
 inchworm:['Inchworm in den Pike', '5 Wdh.', 'Aus dem Stand mit gestreckten Beinen die Hände vorlaufen in die Liegestützposition, dann mit den Füßen zu den Händen in den Pike.'],
 finger_lift:['Fingerspitzen-Lifts', '10 Wdh.', 'Im Vierfüßler die Handflächen anheben, nur Finger am Boden – stärkt Finger und Handgelenke für die Balance.'],
 // Handstand
 pike_hold:['Pike-Halten', '3 × 30 s', 'Hüfte hoch, Arme gestreckt neben den Ohren, Schultern aktiv „lang“ – Druck über die Hände in den Boden.'],
 wall_walk:['Wall Walk', '3 × 2', 'Bauch zum Boden, Füße an der Wand hochlaufen, Hände dabei näher an die Wand bringen. Kontrolliert zurück.'],
 wand_hs:['Handstand Bauch zur Wand', '3 × 20–30 s', 'Arme durchgestreckt, Schultern zu den Ohren schieben, Rippen rein, Po fest, Blick zwischen die Hände.'],
 wand_hs2:['Handstand Bauch zur Wand', '4 × 30–45 s', 'Hände nur eine Handbreit von der Wand, nur Zehenspitzen an der Wand – gerade Linie von Händen bis Füßen.'],
 elefant:['Elefantenstand / Krähe', '3 × 20–30 s', 'Gewicht über die Finger nach vorn verlagern; Fingerspitzen drücken zum Bremsen.'],
 taps:['Schulter-Taps an der Wand', '3 × 6', 'Im Handstand Bauch zur Wand Gewicht auf eine Hand verlagern und mit der anderen kurz die Schulter antippen.'],
 pike_pu:['Pike Push-ups', '3 × 5–8', 'Im Pike die Stirn vor die Hände Richtung Boden senken, Ellbogen etwa 45°; später Füße erhöht.'],
 hollow:['Hollow Body Hold', '3 × 20 s', 'Rückenlage, unterer Rücken am Boden, Arme über Kopf, Beine gestreckt knapp über dem Boden – die Handstand-Form im Liegen.'],
 kickup:['Kick-up mit Rücken zur Wand', '6–8 ×', 'Kontrolliert hochschwingen, nur leicht an die Wand tippen. Vorher das Abrollen oder die Radwende als Ausstieg üben.'],
 ausstieg:['Ausstieg üben', '5 ×', 'Aus dem Handstand zur Seite drehen und mit einem Fuß landen (Radwende), damit freie Versuche angstfrei werden.'],
 heel:['Fersen von der Wand lösen', '5 × 3–5 s', 'Rücken zur Wand: über Finger-Druck die Fersen kurz von der Wand lösen und die Balance halten.'],
 frei_vers:['Freie Versuche', '10–15 kurze Versuche', 'Kick-up in die Raummitte, Balance über die Finger, sicher aussteigen. Lieber viele kurze, saubere Versuche.'],
 tuck:['Tuck-Handstand / Krähe zum Handstand', '5 × kurz', 'Aus der Krähe die Hüfte über die Schultern bringen und die Knie gebeugt halten – baut Balance auf.'],
 // Beweglichkeit
 jefferson:['Jefferson Curl', '8 kg · 2 × 8 langsam', 'Auf einer Stufe stehend Wirbel für Wirbel nach unten rollen, Kettlebell hängt locker, unten 2 Sek. halten, langsam hoch.'],
 pike_sitz:['Pike-Sitz mit Kettlebell', '2 × 45 s', 'Beine gestreckt sitzen, mit langem Rücken aus der Hüfte nach vorn, Kettlebell (8–12 kg) auf den Unterschenkeln ziehen lassen.'],
 beinheben:['Beinheben im Sitz (Pike Compression)', '3 × 10', 'Beine gestreckt sitzen, Hände neben den Knien, beide Fersen aktiv vom Boden heben – stärkt den Hüftbeuger für den Handstand.'],
 elefant_walk:['Elephant Walks', '2 × 10', 'Hände flach (oder Finger) am Boden, abwechselnd ein Knie beugen, das andere strecken.'],
 vorbeuge_halt:['Vorbeuge halten', '3 × 30 s', 'Beine gestreckt, Bauch zu den Oberschenkeln, die Hände so weit wie möglich flach auf den Boden; mit jedem Ausatmen tiefer.'],
 palms_under:['Handflächen unter die Füße', '3 × 30 s', 'Handflächen nach oben unter die Fußballen schieben – dehnt Beinrückseite und Handgelenke zugleich.'],
 // Kraft A
 swings:['Kettlebell Swings', '16 kg · 5 × 15 (jede Minute)', 'Hüfte schiebt explosiv, Arme sind nur Seile, oben Po und Bauch fest.'],
 klimmzug_cluster:['Klimmzüge in Clustern', '5 × 2 + 3 Negative à 5 s', 'Lieber viele saubere Einzelwiederholungen als einen Satz bis zum Versagen. Negative: hochspringen, 5 Sek. langsam ablassen.'],
 klimmzug_saetze:['Klimmzüge', '4 × 4–5', 'Sauber vom toten Hang bis Kinn über die Stange.'],
 liegestuetz:['Liegestütze', '3 × 10–12', 'Körper als Brett, Ellbogen nah am Körper – Kraft für die Handstand-Linie.'],
 // Kraft B
 goblet:['Goblet Squats', '16–20 kg · 3 × 8', 'Tief und aufrecht, Ellbogen zwischen die Knie.'],
 press:['Kettlebell Press', '12 kg · 3 × 5 je Seite', 'Aus der Rack-Position gerade nach oben, oben Arm neben dem Ohr – wie im Handstand.'],
 rows:['Kettlebell Rudern', '16–20 kg · 3 × 8 je Seite', 'Rücken lang, Ellbogen nah am Körper nach hinten ziehen.'],
};
// Stufen: Kriterien sind Testwerte (min bei „höher ist besser“, max bei „niedriger ist besser“). Übungen je Stufe.
const ZIELE = [
 {id:'handstand', name:'Freier Handstand', icon:'🤸', prio:1, stufen:[
  {name:'Fundament', ziel:'Wand, Elefantenstand und Pike je 30 s', krit:{wand:30, elefant:30, pike:30}, uebungen:['pike_hold','wall_walk','wand_hs','elefant']},
  {name:'Gerade Linie an der Wand', ziel:'60 s an der Wand, 10 Schulter-Taps, 8 Pike Push-ups', krit:{wand:60, taps:10, pikepushup:8}, uebungen:['wand_hs2','taps','pike_pu','hollow']},
  {name:'Balance an der Wand', ziel:'5 s mit gelösten Fersen', krit:{heel:5}, uebungen:['ausstieg','kickup','heel','wand_hs2']},
  {name:'Erste freie Sekunden', ziel:'3 s frei', krit:{frei:3}, uebungen:['ausstieg','frei_vers','heel','tuck']},
  {name:'Frei 10 Sekunden', ziel:'10 s frei', krit:{frei:10}, uebungen:['frei_vers','tuck','wand_hs2']},
  {name:'Frei 30 Sekunden', ziel:'30 s frei', krit:{frei:30}, uebungen:['frei_vers','wand_hs2','taps']},
 ]},
 {id:'boden', name:'Hände flach auf den Boden', icon:'🙇', prio:2, fuer:'Voraussetzung für einen guten Einstieg in den Handstand', stufen:[
  {name:'Fingerspitzen am Boden', ziel:'Fingerspitzen erreichen den Boden', krit:{finger:0}, uebungen:['jefferson','pike_sitz','beinheben']},
  {name:'Fingerknöchel am Boden', ziel:'Handballen höchstens 4 cm über dem Boden', krit:{ballen:4}, uebungen:['jefferson','vorbeuge_halt','beinheben','elefant_walk']},
  {name:'Handballen am Boden', ziel:'Handflächen ganz am Boden', krit:{ballen:0}, uebungen:['jefferson','vorbeuge_halt','beinheben','elefant_walk']},
  {name:'Flach halten', ziel:'Handflächen 30 s flach halten', krit:{flach:30}, uebungen:['palms_under','pike_sitz','beinheben']},
 ]},
 {id:'kraft', name:'Kraft für Handstand und Muskeln', icon:'💪', prio:3, fuer:'Schultern, Rücken und Rumpf tragen den Handstand', stufen:[
  {name:'Basis', ziel:'5 Klimmzüge, 20 Liegestütze, 5 Pike Push-ups', krit:{klimmzug:5, liegestuetz:20, pikepushup:5}},
  {name:'Aufbau', ziel:'8 Klimmzüge, 25 Liegestütze, 10 Pike Push-ups', krit:{klimmzug:8, liegestuetz:25, pikepushup:10}},
  {name:'Stark', ziel:'10 Klimmzüge, 30 Liegestütze', krit:{klimmzug:10, liegestuetz:30}},
 ]},
];
const WARMUP = ['hg_kreisen','schulter','katze','halos','good','flow','scap','inchworm','finger_lift'];

let S = null;
function init(state) {
 S = state;
 // Startwerte aus deinen Angaben vom 19.12.2026
 S.ziele ||= {tests:{wand:[{datum:'2026-12-19', wert:25}], elefant:[{datum:'2026-12-19', wert:25}], pike:[{datum:'2026-12-19', wert:30}], finger:[{datum:'2026-12-19', wert:0}],
  klimmzug:[{datum:'2026-12-19', wert:3}], liegestuetz:[{datum:'2026-12-19', wert:12}]}, einheiten:[], bauch:[]};
}
function bester(id) { const l = (S.ziele.tests[id] || []); if (!l.length) return null; const t = TESTS[id]; return l.reduce((b, x) => (t.hoch ? x.wert > b : x.wert < b) ? x.wert : b, l[0].wert); }
function erfuellt(id, soll) { const b = bester(id); if (b == null) return false; return TESTS[id].hoch ? b >= soll : b <= soll; }
function stufe(z) { const i = z.stufen.findIndex(s => !Object.entries(s.krit).every(([t, v]) => erfuellt(t, v))); return i < 0 ? z.stufen.length : i; }
function testEintragen(id, wert, datum) { (S.ziele.tests[id] ||= []).push({datum, wert}); }

function winter(d = new Date()) { const m = d.getMonth(); return m >= 10 || m <= 2; }
// Einheit: 10 Min. Warm-up, Handstand (~12 Min.), Beweglichkeit (~6 Min.), Kraft im Wechsel A/B (~10 Min.)
function einheit() {
 const hs = ZIELE[0], bo = ZIELE[1], kr = ZIELE[2];
 const shs = Math.min(stufe(hs), hs.stufen.length - 1), sbo = Math.min(stufe(bo), bo.stufen.length - 1);
 const tagB = S.ziele.einheiten.length % 2 === 1;
 const kraft = tagB ? ['goblet','press','rows'] : ['swings', bester('klimmzug') >= 6 ? 'klimmzug_saetze' : 'klimmzug_cluster', 'liegestuetz'];
 const u = id => ({id, name:UEBUNG[id][0], dosis:UEBUNG[id][1], tipp:UEBUNG[id][2]});
 return {min:winter() ? 35 : 40, ort:winter() ? 'Frühsport drinnen' : 'Feierabend im Garten', bloecke:[
  {name:'Warm-up', min:10, uebungen:WARMUP.map(u)},
  {name:`Handstand · Stufe ${shs + 1}: ${hs.stufen[shs].name}`, min:12, uebungen:hs.stufen[shs].uebungen.map(u)},
  {name:`Beweglichkeit · ${bo.stufen[sbo].name}`, min:6, uebungen:bo.stufen[sbo].uebungen.map(u)},
  {name:`Kraft ${tagB ? 'B: Beine, Drücken, Ziehen' : 'A: Swings, Klimmzüge, Liegestütze'}`, min:10, uebungen:kraft.map(u)},
 ], tagB, stufeKraft:stufe(kr)};
}
// „Handstand an der Wand 35 Sekunden, 4 Klimmzüge, Handballen noch 3 cm“
function erkennen(text) {
 const ZW = {null:0, ein:1, eine:1, einen:1, zwei:2, drei:3, vier:4, fünf:5, sechs:6, sieben:7, acht:8, neun:9, zehn:10, elf:11, zwölf:12, fünfzehn:15, zwanzig:20, dreißig:30, vierzig:40, fünfzig:50, sechzig:60};
 const namen = []; Object.entries(TESTS).forEach(([id, t]) => t.namen.split('|').forEach(n => namen.push({id, n})));
 namen.sort((a, b) => b.n.length - a.n.length);
 const aus = [];
 text.toLowerCase().replace(/(\d),(\d)/g, '$1.$2').split(/[,;.!?\n]|\bund\b/).forEach(seg => {
  seg = ' ' + seg.replace(new RegExp(`\\b(${Object.keys(ZW).join('|')})\\b`, 'g'), (m, w) => ZW[w]) + ' ';
  const z = seg.match(/(\d+(?:\.\d+)?)\s*(min|minuten|minute)?/); if (!z) return;
  let wert = +z[1]; if (z[2]) wert *= 60;
  if (/flach am boden|komplett am boden|ganz am boden/.test(seg) && /handballen|ballen/.test(seg) && !/cm|zentimeter/.test(seg)) wert = 0;
  const t = namen.find(x => new RegExp(`(?<![a-zäöüß])${x.n.replace(/[-]/g, '\\-')}(?![a-zäöüß])`).test(seg));
  if (t && !aus.some(a => a.id === t.id)) aus.push({id:t.id, name:TESTS[t.id].name, wert, einheit:TESTS[t.id].einheit});
 });
 return aus;
}
return {TESTS, ZIELE, UEBUNG, init, bester, erfuellt, stufe, testEintragen, einheit, erkennen, winter};
})();
