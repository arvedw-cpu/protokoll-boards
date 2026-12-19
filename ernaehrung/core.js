/* Kern der Ernährungs-App: Daten, Speicher, Nährwerte, Ziele und Lage-Filter.
   Die Oberfläche (index.html) nutzt nur diese Funktionen. */
const ERN = (() => {
const KEY = 'ernaehrung-v1';

const ORTE = [
 {id:'zuhause', name:'Zuhause', icon:'🏠'},
 {id:'buero', name:'Büro', icon:'💼'},
 {id:'unterwegs', name:'Unterwegs', icon:'🚆'},
 {id:'draussen', name:'Draußen', icon:'🌳'},
 {id:'restaurant', name:'Restaurant / Imbiss', icon:'🍴'},
];
const GERAETE = [
 {id:'herd', name:'Herd + Topf/Wok'},
 {id:'ofen', name:'Backofen'},
 {id:'thermomix', name:'Thermomix'},
 {id:'schnellkochtopf', name:'Schnellkochtopf'},
 {id:'elektrotopf', name:'Elektro-Kochtopf / Reiskocher'},
 {id:'wasserkocher', name:'Wasserkocher'},
 {id:'mikrowelle', name:'Mikrowelle'},
 {id:'kuehlschrank', name:'Kühlschrank'},
];
const MAHLZEITEN = [
 {id:'fruehstueck', name:'Frühstück'},
 {id:'mittag', name:'Mittag'},
 {id:'abend', name:'Abend'},
 {id:'snack', name:'Snack'},
];
const ZEITEN = [ {m:5, name:'5 min'}, {m:15, name:'15 min'}, {m:30, name:'30 min'}, {m:60, name:'1 Std.'}, {m:999, name:'egal'} ];
// Alltag ohne Sport (Faktor auf den Grundumsatz); Sport wird je Einheit dazugerechnet.
const ALLTAG = [
 {f:1.2, name:'Überwiegend sitzend, kaum Wege'},
 {f:1.3, name:'Büro mit etwas Alltagsbewegung'},
 {f:1.45, name:'Viel auf den Beinen'},
];
const INTENSITAET = [ {met:4.5, name:'moderat'}, {met:6, name:'intensiv'}, {met:8, name:'sehr intensiv'} ];
const WOCHENTAGE = ['So','Mo','Di','Mi','Do','Fr','Sa'];
const TRAINING_START = [
 {id:'af', name:'Animal Flow / Bodyweight', tage:[3,0], min:90, met:6},
 {id:'fs', name:'Frühsport mit Kettlebell, Liegestütze, Klimmzüge', tage:[], proWoche:2, min:30, met:4.5},
];
const NW = ['kcal','p','kh','f','bal','zu'];

const clone = o => JSON.parse(JSON.stringify(o));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const heute = (d = new Date()) => { const z = n => String(n).padStart(2, '0'); return `${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}`; };

function neuerZustand() {
 return {
  app:'ernaehrung', v:1, datenVersion:ERN_DATEN.version,
  profil:{alter:49, gewicht:80, groesse:183, geschlecht:'m', alltag:1.3, defizit:400, eiweissProKg:2.0, fettProKg:0.8, mahlzeiten:3, training:clone(TRAINING_START)},
  orte:{
   zuhause:['herd','ofen','thermomix','schnellkochtopf','wasserkocher','mikrowelle','kuehlschrank'],
   buero:['wasserkocher','mikrowelle','kuehlschrank'],
   unterwegs:[], draussen:[], restaurant:[],
  },
  lage:{ort:'zuhause', zeit:30, geraete:null},
  zutaten:clone(ERN_DATEN.zutaten),
  rezepte:clone(ERN_DATEN.rezepte).map(r => ({...r, merkzettel:[], versionen:[], bewertungen:[]})),
  log:{},
  gesichert:null, geaendert:null,
 };
}

let S;
function laden() {
 try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) { S = null; }
 if (!S || S.app !== 'ernaehrung') S = neuerZustand();
 ergaenzen();
 return S;
}
// Neue Zutaten und Rezepte aus einem Update übernehmen, ohne eigene Änderungen anzutasten.
function ergaenzen() {
 // Neuere Startdaten: unveränderte Zutaten und nie bearbeitete Rezepte auf den neuen Stand bringen.
 if ((S.datenVersion || 1) < ERN_DATEN.version) {
  S.zutaten = S.zutaten.map(z => { const n = ERN_DATEN.zutaten.find(x => x.id === z.id); return n && !z.eigen ? clone(n) : z; });
  S.rezepte = S.rezepte.map(r => { const n = ERN_DATEN.rezepte.find(x => x.id === r.id);
   return n && !r.versionen.length ? {...clone(n), merkzettel:r.merkzettel, versionen:[], bewertungen:r.bewertungen} : r; });
 }
 const p = S.profil;
 if (p.alltag == null) p.alltag = 1.3;
 delete p.aktivitaet;
 p.training ||= clone(TRAINING_START);
 p.mahlzeiten ||= 3;
 S.orte.restaurant ||= [];
 const zids = new Set(S.zutaten.map(z => z.id));
 ERN_DATEN.zutaten.forEach(z => { if (!zids.has(z.id)) S.zutaten.push(clone(z)); });
 const rids = new Set(S.rezepte.map(r => r.id).concat(S.geloescht || []));
 ERN_DATEN.rezepte.forEach(r => { if (!rids.has(r.id)) S.rezepte.push({...clone(r), merkzettel:[], versionen:[], bewertungen:[]}); });
 S.rezepte.forEach(r => { r.merkzettel ||= []; r.versionen ||= []; r.bewertungen ||= []; r.bausteine ||= []; r.basis ||= []; r.wege ||= []; });
 S.datenVersion = ERN_DATEN.version;
}
function speichern() {
 S.geaendert = new Date().toISOString();
 try { localStorage.setItem(KEY, JSON.stringify(S)); return true; } catch (e) { return false; }
}

/* ---------- Zutaten und Nährwerte ---------- */
const zutat = id => S.zutaten.find(z => z.id === id);
const booster = id => ERN_DATEN.booster.find(b => b.id === id);
function einheiten(z) { return ['g', 'ml', ...Object.keys((z && z.e) || {}), 'nB']; }
function gramm(eintrag) {
 const z = zutat(eintrag.z); if (!z) return 0;
 const u = eintrag.u || 'g';
 if (u === 'g' || u === 'ml') return +eintrag.m || 0;
 if (u === 'nB') return 0;
 return (+eintrag.m || 0) * ((z.e && z.e[u]) || 0);
}
function leer() { const o = {}; NW.forEach(k => o[k] = 0); return o; }
function summe(liste) {
 const o = leer();
 liste.forEach(e => { const z = zutat(e.z); if (!z) return; const g = gramm(e) / 100; NW.forEach(k => o[k] += (z[k] || 0) * g); });
 return o;
}
function teilen(nw, n) { const o = {}; NW.forEach(k => o[k] = nw[k] / (n || 1)); return o; }

/* ---------- Rezepte und Varianten ---------- */
const rezept = id => S.rezepte.find(r => r.id === id);
function standardAuswahl(r) { const a = {}; r.bausteine.forEach(b => a[b.id] = b.standard || (b.optionen[0] && b.optionen[0].id)); return a; }
function auswahlVon(r, a) {
 const st = standardAuswahl(r), aus = {...st, ...(r.letzteAuswahl || {}), ...(a || {})};
 r.bausteine.forEach(b => { if (!b.optionen.some(o => o.id === aus[b.id])) aus[b.id] = st[b.id]; });
 return aus;
}
function zutatenListe(r, a, extras) {
 const aus = auswahlVon(r, a), l = r.basis.map(e => ({...e}));
 r.bausteine.forEach(b => { const o = b.optionen.find(o => o.id === aus[b.id]); if (o) o.zutaten.forEach(e => l.push({...e, baustein:b.name})); });
 // Extras sind je Portion angegeben, das Rezept gilt für r.portionen.
 (extras || []).map(booster).filter(Boolean).forEach(b => b.zutaten.forEach(e => l.push({...e, m:e.m * r.portionen, extra:b.name})));
 return l;
}
function naehrwerte(r, a, extras) { return teilen(summe(zutatenListe(r, a, extras)), r.portionen); }
function zuckerHinweise(r, a, extras) {
 const ja = [], pruefen = [];
 zutatenListe(r, a, extras).forEach(e => { const z = zutat(e.z); if (!z) return;
  if (z.zz === 'ja' && !ja.includes(z.name)) ja.push(z.name);
  if (z.zz === 'pruefen' && !pruefen.includes(z.name)) pruefen.push(z.name); });
 return {ja, pruefen};
}
function variantenText(r, a, extras) {
 const aus = auswahlVon(r, a);
 return r.bausteine.filter(b => b.optionen.length > 1).map(b => { const o = b.optionen.find(o => o.id === aus[b.id]); return o ? o.name : ''; })
  .concat((extras || []).map(booster).filter(Boolean).map(b => b.name)).filter(Boolean).join(' · ');
}

/* ---------- Eiweiß aufstocken ---------- */
// Zugaben, die zur Mahlzeit passen; bei gekauften Gerichten nur, was man dazukaufen kann. Beste Eiweiß-Ausbeute je kcal zuerst.
function boosterFuer(r) {
 const mz = r.mahlzeit === 'snack' ? 'mittag' : r.mahlzeit;
 return ERN_DATEN.booster.filter(b => b.mahlzeiten.includes(mz) && (!r.gekauft || b.kaufbar))
  .map(b => ({b, nw:summe(b.zutaten)})).sort((x, y) => y.nw.p / Math.max(1, y.nw.kcal) - x.nw.p / Math.max(1, x.nw.kcal));
}
// Bausteine, bei denen eine andere Möglichkeit deutlich mehr Eiweiß bringt.
function tauschVorschlaege(r, a) {
 const aus = auswahlVon(r, a), l = [];
 r.bausteine.forEach(b => {
  const p = o => summe(o.zutaten).p / r.portionen, akt = b.optionen.find(o => o.id === aus[b.id]); if (!akt) return;
  let best = null; b.optionen.forEach(o => { const d = p(o) - p(akt); if (d >= 4 && (!best || d > best.plus)) best = {baustein:b, option:o, plus:d, statt:akt}; });
  if (best) l.push(best);
 });
 return l.sort((x, y) => y.plus - x.plus);
}

// Überrasch mich: Optionen, die in den letzten 21 Tagen selten dran waren, haben bessere Chancen.
function ueberrasch(r, aktuell) {
 const zaehl = {}, grenze = heute(new Date(Date.now() - 21 * 864e5));
 Object.keys(S.log).filter(d => d >= grenze).forEach(d => S.log[d].forEach(e => {
  if (e.rezeptId === r.id && e.auswahl) Object.entries(e.auswahl).forEach(([b, o]) => { zaehl[b + ':' + o] = (zaehl[b + ':' + o] || 0) + 1; });
 }));
 const zieh = b => {
  const gew = b.optionen.map(o => 1 / (1 + 2 * (zaehl[b.id + ':' + o.id] || 0)));
  let x = Math.random() * gew.reduce((s, g) => s + g, 0);
  for (let i = 0; i < gew.length; i++) { x -= gew[i]; if (x <= 0) return b.optionen[i].id; }
  return b.optionen[b.optionen.length - 1].id;
 };
 const alt = auswahlVon(r, aktuell);
 for (let i = 0; i < 20; i++) {
  const a = {}; r.bausteine.forEach(b => a[b.id] = zieh(b));
  if (r.bausteine.length === 0 || JSON.stringify(a) !== JSON.stringify(alt)) return a;
 }
 return alt;
}

/* ---------- Lage: was geht gerade? ---------- */
function verfuegbareGeraete(lage) { return lage.geraete || S.orte[lage.ort] || []; }
function passendeWege(lage, mahlzeit) {
 if (lage.ort === 'restaurant') return [];
 const ger = new Set(verfuegbareGeraete(lage)), aus = [];
 S.rezepte.forEach(r => {
  if (mahlzeit && r.mahlzeit !== mahlzeit) return;
  r.wege.forEach(w => {
   const passt = (w.orte || []).includes(lage.ort) && (w.zeit || 0) <= lage.zeit && (w.geraete || []).every(g => ger.has(g));
   if (passt) aus.push({rezept:r, weg:w});
  });
 });
 const schnitt = r => { const b = r.bewertungen.slice(-5); return b.length ? b.reduce((s, x) => s + x.sterne, 0) / b.length : 3.5; };
 aus.sort((x, y) => (x.weg.vorbereitet ? 1 : 0) - (y.weg.vorbereitet ? 1 : 0) || schnitt(y.rezept) - schnitt(x.rezept) || x.weg.zeit - y.weg.zeit);
 return aus;
}
function mahlzeitJetzt(d = new Date()) {
 const h = d.getHours() + d.getMinutes() / 60;
 return h < 10.5 ? 'fruehstueck' : h < 15 ? 'mittag' : h < 17 ? 'snack' : 'abend';
}

/* ---------- Ziele ---------- */
const trainingKcal = (t, kg) => Math.round(Math.max(0, (+t.met || 0) - 1) * kg * (+t.min || 0) / 60); // Mehrverbrauch über Ruhe
function ziele(datum = heute(), p = S.profil) {
 const bmr = 10 * p.gewicht + 6.25 * p.groesse - 5 * p.alter + (p.geschlecht === 'w' ? -161 : 5);
 const wt = new Date(datum + 'T12:00').getDay(), alltag = bmr * (p.alltag || 1.3);
 let sport = 0, schnitt = 0; const einheiten = [];
 (p.training || []).forEach(t => {
  const k = trainingKcal(t, p.gewicht), tage = t.tage || [];
  if (tage.length) { schnitt += k * tage.length / 7; if (tage.includes(wt)) { sport += k; einheiten.push({name:t.name, kcal:k}); } }
  else { const n = +t.proWoche || 0; schnitt += k * n / 7; sport += k * n / 7; }
 });
 const r10 = x => Math.round(x / 10) * 10;
 const kcal = r10(alltag + sport - p.defizit);
 const ei = Math.round(p.eiweissProKg * p.gewicht), fett = Math.round(p.fettProKg * p.gewicht);
 const kh = Math.max(0, Math.round((kcal - ei * 4 - fett * 9) / 4));
 return {bmr:Math.round(bmr), alltag:Math.round(alltag), tdee:Math.round(alltag + sport), kcal, p:ei, f:fett, kh, bal:30,
  training:einheiten, schnitt:r10(alltag + schnitt - p.defizit), proMahlzeit:Math.round(ei / (p.mahlzeiten || 3))};
}

/* ---------- Tagesprotokoll ---------- */
function tag(d) { return S.log[d] || []; }
function tagSumme(d) { const o = leer(); tag(d).forEach(e => NW.forEach(k => o[k] += (e.nw[k] || 0) * (e.portionen || 1))); return o; }
function eintragen(d, eintrag) { (S.log[d] ||= []).push({id:uid(), zeit:Date.now(), portionen:1, ...eintrag}); speichern(); }
function gegessen(d, r, a, weg, mahlzeit, portionen = 1, extras = []) {
 const aus = auswahlVon(r, a);
 r.letzteAuswahl = aus; r.letzteExtras = extras;
 const z = zuckerHinweise(r, aus, extras);
 eintragen(d, {rezeptId:r.id, wegId:weg, auswahl:aus, extras, mahlzeit:mahlzeit || r.mahlzeit, portionen,
  name:r.name, variante:variantenText(r, aus, extras), nw:naehrwerte(r, aus, extras), zz:z.ja});
}
function austragen(d, id) { S.log[d] = tag(d).filter(e => e.id !== id); if (!S.log[d].length) delete S.log[d]; speichern(); }

/* ---------- Merkzettel, Bewertungen, Versionen ---------- */
function notiz(r, text, sterne) {
 const d = new Date().toISOString();
 if (sterne) r.bewertungen.push({datum:d, sterne});
 if (text && text.trim()) r.merkzettel.push({id:uid(), datum:d, text:text.trim(), sterne:sterne || null, offen:true});
 speichern();
}
function schnappschuss(r) { const c = clone(r); delete c.versionen; delete c.merkzettel; delete c.bewertungen; delete c.letzteAuswahl; delete c.letzteExtras; return c; }
// Neue Fassung speichern; die alte bleibt im Verlauf. erledigt = IDs der Notizen, die damit umgesetzt sind.
function rezeptAendern(neu, grund, erledigt = []) {
 const i = S.rezepte.findIndex(r => r.id === neu.id);
 if (i < 0) {
  S.rezepte.push({...neu, merkzettel:[], versionen:[], bewertungen:[]});
 } else {
  const alt = S.rezepte[i];
  const v = alt.versionen.concat([{datum:new Date().toISOString(), grund:grund || 'Geändert', rezept:schnappschuss(alt)}]).slice(-30);
  const mz = alt.merkzettel.map(n => erledigt.includes(n.id) ? {...n, offen:false, umgesetzt:new Date().toISOString()} : n);
  S.rezepte[i] = {...neu, versionen:v, merkzettel:mz, bewertungen:alt.bewertungen, letzteAuswahl:alt.letzteAuswahl, letzteExtras:alt.letzteExtras};
 }
 speichern();
}
function versionZurueck(r, idx) {
 const v = r.versionen[idx]; if (!v) return;
 rezeptAendern({...clone(v.rezept), id:r.id}, 'Zurück auf Fassung vom ' + new Date(v.datum).toLocaleDateString('de-DE'));
}
function rezeptLoeschen(id) {
 S.rezepte = S.rezepte.filter(r => r.id !== id);
 if (ERN_DATEN.rezepte.some(r => r.id === id)) (S.geloescht ||= []).push(id);
 speichern();
}

/* ---------- Sicherung ---------- */
function exportieren() { S.gesichert = new Date().toISOString(); speichern(); return JSON.stringify(S, null, 1); }
function importieren(text) {
 const d = JSON.parse(text);
 if (!d || d.app !== 'ernaehrung') throw new Error('Das ist keine Sicherung der Ernährungs-App.');
 S = d; ergaenzen(); speichern(); return S;
}
function zuruecksetzen() { S = neuerZustand(); ergaenzen(); speichern(); return S; }

return {ORTE, GERAETE, MAHLZEITEN, ZEITEN, ALLTAG, INTENSITAET, WOCHENTAGE, NW, trainingKcal, booster, boosterFuer, tauschVorschlaege, clone, uid, heute,
 laden, speichern, get S() { return S; },
 zutat, einheiten, gramm, summe, teilen, rezept, standardAuswahl, auswahlVon, zutatenListe, naehrwerte, zuckerHinweise, variantenText, ueberrasch,
 verfuegbareGeraete, passendeWege, mahlzeitJetzt, ziele, tag, tagSumme, eintragen, gegessen, austragen,
 notiz, rezeptAendern, versionZurueck, rezeptLoeschen, exportieren, importieren, zuruecksetzen};
})();
