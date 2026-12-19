/* Sport erzählen: „40 Minuten joggen, 380 Kalorien“ oder „15 Kettlebell Swings mit 16 Kilo, fünf Liegestütze und drei Klimmzüge“.
   Ergebnis ist der Mehrverbrauch gegenüber Ruhe in kcal – wie die „Aktivkalorien“ der Apple Watch.
   Ausdauer: MET-Werte (Kompendium körperlicher Aktivitäten, gerundet). Übungen: grobe kcal je Wiederholung bei 80 kg. */
const ERN_SPORT = (() => {
// Name, Namen im Text, MET (moderat), Minuten je km (für „5 km joggen“ ohne Zeitangabe)
const DAUER = [
 ['Joggen', 'joggen|gejoggt|joggt|laufen|gelaufen|lauf|dauerlauf|rennen|jogging|laufband', 9, 6],
 ['Gehen', 'gehen|spazieren|spaziergang|spazieren gegangen|gegangen|walken|nordic walking|zu fuß', 3.8, 12],
 ['Wandern', 'wandern|gewandert|wanderung|bergwandern', 6, 15],
 ['Radfahren', 'radfahren|rad gefahren|fahrrad|fahrrad gefahren|radeln|geradelt|radtour|mountainbike|rennrad|spinning|ergometer|heimtrainer', 7, 3],
 ['E-Bike', 'e-bike|ebike|e bike', 4, 2.5],
 ['Schwimmen', 'schwimmen|geschwommen|bahnen', 7, 30],
 ['Animal Flow', 'animal flow|animalflow|flow', 6],
 ['Krafttraining', 'krafttraining|fitnessstudio|gym|gerätetraining|hanteltraining|kraft|workout|training|trainiert', 5],
 ['Kettlebell-Training', 'kettlebell training|kettlebelltraining|kettlebell|kettlebells', 8],
 ['Calisthenics / Bodyweight', 'calisthenics|bodyweight|eigengewicht|körpergewicht', 6],
 ['HIIT / Zirkel', 'hiit|zirkeltraining|zirkel|tabata|crossfit|intervalltraining|bootcamp', 8],
 ['Frühsport', 'frühsport|morgensport|morgengymnastik|gymnastik|aufwärmen|warm-up|warmup|warm up', 4],
 ['Yoga', 'yoga|power yoga', 3],
 ['Mobility / Dehnen', 'dehnen|gedehnt|stretching|mobility|mobilität|beweglichkeit', 2.5],
 ['Pilates', 'pilates', 3.5],
 ['Rudern', 'rudern|rudergerät|geudert', 7],
 ['Crosstrainer', 'crosstrainer|ellipsentrainer|stepper', 7],
 ['Seilspringen', 'seilspringen|seil springen|springseil', 11],
 ['Boxen', 'boxen|kickboxen|kampfsport|sandsack', 9],
 ['Klettern / Bouldern', 'bouldern|klettern|geklettert|gebouldert', 8],
 ['Tennis / Squash', 'tennis|squash|badminton|padel|tischtennis', 7],
 ['Fußball', 'fußball|fussball|kicken|basketball|volleyball|handball', 8],
 ['Tanzen', 'tanzen|getanzt|zumba', 5],
 ['Treppensteigen', 'treppen|treppensteigen|treppe', 8],
 ['Skifahren', 'skifahren|ski|langlauf|snowboard', 6.5],
 ['Gartenarbeit', 'gartenarbeit|garten|rasen mähen|schnee schippen', 4],
];
// Name, Namen, kcal je Wiederholung bei 80 kg, Bezugsgewicht (kcal wächst mit dem Gewicht der Kettlebell/Hantel)
const WDH = [
 ['Kettlebell Swings', 'kettlebell swings|kettlebell swing|kb swings|swings|swing', 0.5, 16],
 ['Goblet Squats', 'goblet squats|goblet squat|goblet kniebeugen', 0.5, 16],
 ['Kettlebell Cleans / Press', 'cleans|clean|clean and press|press|drücken|schulterdrücken|thruster|thrusters', 0.6, 16],
 ['Kettlebell Snatches', 'snatches|snatch|reißen', 0.7, 16],
 ['Turkish Get-ups', 'turkish get-ups|turkish get-up|get-ups|get-up|getups|aufsteher', 3, 16],
 ['Rudern mit Kettlebell', 'kettlebell rudern|rows|row|rudern einarmig', 0.4, 16],
 ['Kreuzheben', 'kreuzheben|deadlifts|deadlift', 0.6, 30],
 ['Liegestütze', 'liegestütze|liegestützen|liegestütz|push-ups|pushups|push ups|push-up', 0.4],
 ['Klimmzüge', 'klimmzüge|klimmzug|pull-ups|pullups|pull ups|chin-ups|chinups', 1.0],
 ['Dips', 'dips|dip', 0.6],
 ['Kniebeugen', 'kniebeugen|kniebeuge|squats|squat|air squats', 0.35],
 ['Ausfallschritte', 'ausfallschritte|ausfallschritt|lunges|lunge', 0.4],
 ['Burpees', 'burpees|burpee', 1.2],
 ['Sit-ups / Crunches', 'sit-ups|situps|sit ups|crunches|crunch|bauchpressen', 0.25],
 ['Hampelmänner', 'hampelmänner|hampelmann|jumping jacks', 0.2],
 ['Mountain Climbers', 'mountain climbers|mountain climber|bergsteiger', 0.2],
 ['Beinheben', 'beinheben|leg raises|hanging leg raises', 0.3],
 ['Handstand-Übungen', 'handstand|handstände|handstand üben|wall walks|wall walk', 1.0],
];
// Halten in Sekunden/Minuten: kcal je Minute bei 80 kg
const HALTEN = [ ['Plank / Unterarmstütz', 'plank|planks|unterarmstütz|stütz', 5], ['Wandsitzen', 'wandsitzen|wall sit', 5], ['Dead Hang', 'dead hang|hängen', 3] ];

const ZAHL = {ein:1, eine:1, einen:1, einer:1, eins:1, zwei:2, drei:3, vier:4, fünf:5, sechs:6, sieben:7, acht:8, neun:9, zehn:10, elf:11, zwölf:12, fünfzehn:15, zwanzig:20, dreißig:30, vierzig:40, fünfzig:50, hundert:100,
 dreizehn:13, vierzehn:14, sechzehn:16, siebzehn:17, achtzehn:18, neunzehn:19, fünfundzwanzig:25, halbe:0.5, halben:0.5, anderthalb:1.5, eineinhalb:1.5, zweieinhalb:2.5};
const INTENS = [ [/sehr intensiv|maximal|vollgas|all out|brutal/, 1.3], [/intensiv|hart|anstrengend|schnell|zügig|zuegig|kräftig|schwer/, 1.2], [/locker|leicht|gemütlich|ruhig|langsam|easy/, 0.75], [/moderat|mittel|normal/, 1] ];
const TRENN = /[,;.!?+\n]|\b(?:und|dazu|sowie|plus|danach|außerdem|anschließend|dann)\b/;

let L = null;
function aufbauen() {
 L = [];
 DAUER.forEach(([name, a, met, minKm]) => a.split('|').forEach(x => L.push({alias:x, name, art:'dauer', met, minKm})));
 WDH.forEach(([name, a, kcal, bezug]) => a.split('|').forEach(x => L.push({alias:x, name, art:'wdh', kcal, bezug})));
 HALTEN.forEach(([name, a, kcal]) => a.split('|').forEach(x => L.push({alias:x, name, art:'halten', kcal})));
 L.sort((a, b) => b.alias.length - a.alias.length);
}
const escRe = s => s.replace(/[.*+?^${}()|[\]\\-]/g, '\\$&');
const WORT = '[a-zäöüß0-9-]';
const zahlWort = w => /^\d+(\.\d+)?$/.test(w) ? parseFloat(w) : ZAHL[w];

function erkennen(text, kg = 80) {
 if (!L) aufbauen();
 const posten = [], unbekannt = [];
 const t = ' ' + text.toLowerCase().replace(/(\d),(\d)/g, '$1.$2').replace(/[„“"'()]/g, ' ').replace(/\s+/g, ' ') + ' ';
 t.split(TRENN).forEach(seg => {
  seg = ' ' + seg.trim() + ' '; if (!seg.trim()) return;
  // Zahlen als Wörter in Ziffern umwandeln, damit die Muster unten greifen
  seg = seg.replace(new RegExp(`(?<!${WORT})(${Object.keys(ZAHL).sort((a, b) => b.length - a.length).join('|')})(?!${WORT})`, 'g'), (m, w) => ' ' + ZAHL[w] + ' ').replace(/\s+/g, ' ');
  // Kalorien, Gewicht, Dauer, Strecke, Sätze vorab herauslesen
  let kcal = null, gewicht = null, min = null, km = null, saetze = 1, faktor = 1;
  seg = seg.replace(/(\d+(?:\.\d+)?)\s*(?:aktiv\w*\s*)?(?:kcal|kalorien|kilokalorien|cal)\b/, (m, x) => { kcal = +x; return ' '; })
   .replace(/(?:kcal|kalorien|aktivkalorien)\s*(\d+)/, (m, x) => { kcal = +x; return ' '; });
  seg = seg.replace(/(\d+(?:\.\d+)?)\s*(?:kg|kilo|kilogramm)(?![a-zäöüß])/, (m, x) => { gewicht = +x; return ' '; });
  seg = seg.replace(/(\d+(?:\.\d+)?)\s*(?:km|kilometer)(?![a-zäöüß])/, (m, x) => { km = +x; return ' '; });
  seg = seg.replace(/(\d+(?:\.\d+)?)\s*(?:std\.?|stunden?|h)(?![a-zäöüß])(?:\s*(\d+)\s*(?:min|minuten))?/, (m, h, mm) => { min = +h * 60 + (+mm || 0); return ' '; })
   .replace(/(?:eine\s+)?(0\.5)\s*stunde/, () => { min = 30; return ' '; })
   .replace(/halbe\s+stunde/, () => { min = 30; return ' '; })
   .replace(/viertelstunde/, () => { min = 15; return ' '; });
  if (min == null) seg = seg.replace(/(\d+(?:\.\d+)?)\s*(?:min|minuten|minute|mins)(?![a-zäöüß])/, (m, x) => { min = +x; return ' '; });
  let sek = null;
  seg = seg.replace(/(\d+)\s*(?:sek|sekunden|s)(?![a-zäöüß])/, (m, x) => { sek = +x; return ' '; });
  seg = seg.replace(/(\d+)\s*(?:sätze|saetze|runden|durchgänge|serien)(?:\s*(?:à|a|mit|zu|von|je))?/, (m, x) => { saetze = +x; return ' '; })
   .replace(/(\d+)\s*x\s*(\d+)/, (m, a, b) => { saetze = +a; return ' ' + b + ' '; });
  let intensWort = false;
  INTENS.some(([re, f]) => { if (re.test(seg)) { faktor = f; intensWort = true; return true; } return false; });
  // Übungen und Sportarten finden (längste Namen zuerst, ohne Überlappung)
  const treffer = [];
  L.forEach(x => { const re = new RegExp(`(?<!${WORT})${escRe(x.alias)}(?!${WORT})`); const m = re.exec(seg);
   if (m && !treffer.some(y => m.index < y.b && m.index + m[0].length > y.a)) treffer.push({...x, a:m.index, b:m.index + m[0].length}); });
  treffer.sort((x, y) => x.a - y.a);
  const hatWdh = treffer.some(x => x.art === 'wdh' || x.art === 'halten');
  treffer.forEach(x => {
   if (x.art === 'wdh') {
    const vor = seg.slice(Math.max(0, x.a - 25), x.a).trim().split(' '), nach = seg.slice(x.b, x.b + 12).trim().split(' ');
    let n = zahlWort(vor[vor.length - 1]); if (n == null) n = zahlWort(vor[vor.length - 2]); if (n == null) n = zahlWort(nach[0]); if (n == null) n = 10;
    const wdh = n * saetze, g = x.bezug ? (gewicht || x.bezug) / x.bezug : 1;
    const proWdh = x.kcal * g * kg / 80;
    posten.push({name:x.name, art:'wdh', wert:wdh, einheit:'Wdh.', schritt:wdh <= 12 ? 1 : 5, proEinheit:proWdh,
     info:`${saetze > 1 ? saetze + ' × ' + n : wdh} Wdh.${x.bezug ? ` mit ${gewicht || x.bezug} kg` : ''}`, kcal:kcal != null && treffer.length === 1 ? kcal : wdh * proWdh, uhr:kcal != null && treffer.length === 1});
   } else if (x.art === 'halten') {
    const m_ = min != null ? min : sek != null ? sek / 60 : 1;
    posten.push({name:x.name, art:'dauer', wert:Math.round(m_ * saetze * 10) / 10, einheit:'min', schritt:0.5, proEinheit:x.kcal * kg / 80, info:`${Math.round(m_ * saetze * 60)} Sek. gesamt`, kcal:m_ * saetze * x.kcal * kg / 80});
   } else {
    if (min == null && kcal == null && km == null && hatWdh) return; // „mit einer 16-kg-Kettlebell“ ist keine eigene Sporteinheit
    if (treffer.filter(y => y.art === 'dauer').indexOf(x) > 0) return; // pro Satzteil nur eine Ausdauer-Sportart
    let m_ = min, geschaetzt = false;
    if (m_ == null && km != null && x.minKm) m_ = km * x.minKm;
    if (m_ == null) { m_ = 30; geschaetzt = kcal == null; }
    const proMin = (x.met * faktor - 1) * kg / 60;
    posten.push({name:x.name, art:'dauer', wert:Math.round(m_), einheit:'min', schritt:5, proEinheit:proMin,
     info:[km ? km.toLocaleString('de-DE') + ' km' : '', faktor > 1 ? 'intensiv' : faktor < 1 ? 'locker' : '', geschaetzt ? 'Dauer geschätzt' : '', kcal != null ? 'kcal von der Uhr' : ''].filter(Boolean).join(' · '),
     kcal:kcal != null ? kcal : m_ * proMin, uhr:kcal != null});
   }
  });
  const letzter = posten[posten.length - 1];
  if (!treffer.length && letzter && letzter.art === 'dauer' && !letzter.uhr && (kcal != null || intensWort)) {
   // „…, 380 Kalorien“ oder „…, sehr intensiv“ gehört zum vorigen Satzteil
   if (kcal != null) { letzter.kcal = kcal; letzter.uhr = true; letzter.info = [letzter.info, 'kcal von der Uhr'].filter(Boolean).join(' · '); }
   else if (faktor !== 1) { letzter.proEinheit *= faktor; letzter.kcal = letzter.wert * letzter.proEinheit; letzter.info = [letzter.info, faktor > 1 ? 'intensiv' : 'locker'].filter(Boolean).join(' · '); }
   return;
  }
  if (!treffer.length) {
   if (kcal != null) posten.push({name:'Sport', art:'dauer', wert:min || 0, einheit:'min', schritt:5, proEinheit:0, info:'kcal von der Uhr', kcal, uhr:true});
   else if (/[a-zäöüß]{4,}/.test(seg) && faktor === 1 && !/^\s*(heute|gestern|habe|hab|ich|gemacht|noch|morgens|abends)(\s+(heute|gestern|habe|hab|ich|gemacht|noch|morgens|abends))*\s*$/.test(seg)) unbekannt.push(seg.trim());
  }
 });
 posten.forEach(p => { p.kcal = Math.round(p.kcal); p.proEinheit = Math.round(p.proEinheit * 100) / 100; });
 return {posten, unbekannt, kcal:posten.reduce((s, p) => s + p.kcal, 0)};
}
return {erkennen};
})();
