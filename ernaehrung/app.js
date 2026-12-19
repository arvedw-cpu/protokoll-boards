/* Oberfläche der Ernährungs-App. Daten und Rechnungen kommen aus core.js (ERN). */
'use strict';
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const r0 = n => Math.round(n || 0);
const r1 = n => (Math.round((n || 0) * 10) / 10).toLocaleString('de-DE');
const zahl = n => (+n).toLocaleString('de-DE', {maximumFractionDigits:2});
const datumText = d => { const t = new Date(d + 'T12:00'); const h = ERN.heute(); const g = ERN.heute(new Date(Date.now() - 864e5));
 return d === h ? 'Heute' : d === g ? 'Gestern' : t.toLocaleDateString('de-DE', {weekday:'short', day:'numeric', month:'short'}); };
const MZ = id => (ERN.MAHLZEITEN.find(m => m.id === id) || {}).name || '';
const ORT = id => ERN.ORTE.find(o => o.id === id) || {name:id, icon:''};
const GER = id => (ERN.GERAETE.find(g => g.id === id) || {}).name || id;

ERN.laden();
const S = () => ERN.S;
const U = {auswahl:{}, weg:{}, mult:{}, extra:{}, datum:ERN.heute(), mahlzeit:null, kueche:null, edit:null, sterne:0, woche:0, text:'', textMz:null, textDatum:null, sportText:'', sportDatum:null, edits:{essen:{}, sport:{}}};
// Gewählte Eiweiß-Extras; ohne Auswahl die vom letzten Mal.
function extrasVon(r) { const ok = ERN.boosterFuer(r).map(x => x.b.id); return (U.extra[r.id] || r.letzteExtras || []).filter(id => ok.includes(id)); }

function toast(t) { const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.append(d); setTimeout(() => d.remove(), 2600); }

/* ---------- Bausteine der Oberfläche ---------- */
function nwKacheln(nw, mitZiel = true) {
 const z = ERN.ziele(), pz = (v, g) => mitZiel && g ? ` · ${r0(v / g * 100)} %` : '';
 return `<div class="nw">
  <div><b>${r0(nw.kcal)}</b><small>kcal${pz(nw.kcal, z.kcal)}</small></div>
  <div><b>${r0(nw.p)} g</b><small>Eiweiß${pz(nw.p, z.p)}</small></div>
  <div><b>${r0(nw.kh)} g</b><small>Kohlenhydr.${pz(nw.kh, z.kh)}</small></div>
  <div><b>${r0(nw.f)} g</b><small>Fett${pz(nw.f, z.f)}</small></div>
  <div><b>${r0(nw.bal)} g</b><small>Ballaststoffe</small></div>
  <div><b>${r0(nw.zu)} g</b><small>Zucker gesamt</small></div></div>`;
}
function zuckerBox(h) {
 let s = '';
 if (h.ja.length) s += `<div class="hinweis">⚠️ <b>Zugesetzter Zucker:</b> ${h.ja.map(esc).join(', ')}</div>`;
 if (h.pruefen.length) s += `<div class="hinweis">🔎 <b>Etikett prüfen</b> (enthält oft Zucker): ${h.pruefen.map(esc).join(', ')}</div>`;
 if (!s) s = `<div class="hinweis gut">✓ Kein zugesetzter Zucker. Der Zucker stammt aus Obst, Gemüse oder Milch.</div>`;
 return s;
}
function chips(name, liste, aktiv, multi) {
 return `<div class="chips">${liste.map(x => `<button class="chip" data-a="${name}" data-v="${esc(x.id)}" aria-pressed="${multi ? aktiv.includes(x.id) : aktiv === x.id}">${x.icon ? x.icon + ' ' : ''}${esc(x.name)}</button>`).join('')}</div>`;
}
function sterneHtml(n) { return `<div class="sterne">${[1,2,3,4,5].map(i => `<button type="button" data-a="stern" data-v="${i}" class="${i <= n ? 'an' : ''}" aria-label="${i} Sterne">★</button>`).join('')}</div>`; }
function schnitt(r) { const b = r.bewertungen.slice(-5); return b.length ? b.reduce((s, x) => s + x.sterne, 0) / b.length : null; }
function mengeText(e, faktor) {
 const z = ERN.zutat(e.z), u = e.u || 'g';
 if (u === 'nB') return 'nach Belieben';
 const m = e.m * faktor;
 if (u === 'g' || u === 'ml') return `${zahl(Math.round(m))} ${u}`;
 const g = ERN.gramm({...e, m});
 return `${zahl(Math.round(m * 4) / 4)} ${u}${g && z ? ` <small>(${r0(g)} g)</small>` : ''}`;
}

/* ---------- Router ---------- */
function route() {
 const h = (location.hash || '#/jetzt').slice(2).split('/');
 ERN_ZIELE.init(S());
 const tab = {ziele:'ziele', einheit:'ziele', ztest:'ziele', jetzt:'jetzt', erzaehlen:'heute', sport:'heute', woche:'woche', einkauf:'woche', rezepte:'rezepte', r:'rezepte', e:'rezepte', v:'rezepte', heute:'heute', mehr:'mehr', zutaten:'mehr', z:'mehr'}[h[0]] || 'jetzt';
 document.querySelectorAll('nav.tabs a').forEach(a => a.dataset.tab === tab ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
 $('#zur').hidden = !['r','e','v','zutaten','z','einkauf','erzaehlen','sport','einheit','ztest'].includes(h[0]);
 $('#kopf').innerHTML = '';
 $('#main').className = '';
 const f = {ziele:vZiele, einheit:vEinheit, ztest:vZtest, jetzt:vJetzt, erzaehlen:vErzaehlen, sport:vSport, woche:vWoche, einkauf:vEinkauf, rezepte:vRezepte, r:vRezept, e:vEdit, v:vVerlauf, heute:vHeute, mehr:vMehr, zutaten:vZutaten, z:vZutat}[h[0]] || vJetzt;
 f(...h.slice(1).map(decodeURIComponent));
}
function titel(t) { $('#titel').textContent = t; document.title = t + ' · Essen'; }
window.addEventListener('hashchange', () => { route(); window.scrollTo(0, 0); });
$('#zur').onclick = () => history.length > 1 ? history.back() : (location.hash = '#/rezepte');

/* ---------- Jetzt: Was esse ich gerade? ---------- */
function vJetzt() {
 titel('Was esse ich jetzt?');
 const L = S().lage, ger = ERN.verfuegbareGeraete(L), rest = L.ort === 'restaurant';
 const mz = U.mahlzeit || ERN.mahlzeitJetzt();
 const z = ERN.ziele(), sum = ERN.tagSumme(ERN.heute());
 const treffer = ERN.passendeWege(L, mz);
 const restK = z.kcal - sum.kcal, restP = z.p - sum.p;
 $('#main').innerHTML = `
 <div class="grid2" style="margin-bottom:12px"><a class="treffer" href="#/erzaehlen" style="border-color:var(--acc);margin:0"><b>🎙️ Essen erzählen</b><div class="meta"><span>Diktieren – die App schätzt die Nährwerte</span></div></a>
 <a class="treffer" href="#/sport" style="border-color:var(--acc);margin:0"><b>🏃 Sport erzählen</b><div class="meta"><span>z. B. „40 Min. joggen, 380 kcal“</span></div></a></div>
 ${einheitLink()}
 ${heutePlanHtml(true)}
 <div class="karte lage">
  <h3>Wo bist du?</h3>${chips('ort', ERN.ORTE, L.ort)}
  ${rest ? '' : `<h3>Wie viel Zeit hast du?</h3>${chips('zeit', ERN.ZEITEN.map(t => ({id:String(t.m), name:t.name})), String(L.zeit))}
  <h3>Was ist da? <button class="link klein" data-a="geraeteStd">${L.geraete ? 'Standard für ' + esc(ORT(L.ort).name) : ''}</button></h3>
  ${chips('geraet', ERN.GERAETE, ger, true)}
  <p class="mute klein" style="margin-top:6px">Besteck ist immer dabei.</p>
  <h3>Mahlzeit</h3>${chips('mahlzeit', ERN.MAHLZEITEN, mz)}`}
 </div>
 <p class="mute klein">Heute noch offen: <b>${r0(Math.max(0, restK))} kcal</b> und <b>${r0(Math.max(0, restP))} g Eiweiß</b>${z.training.length ? ' · 🏋️ Trainingstag' : ''}.</p>
 ${rest ? restaurantHtml() : treffer.length ? treffer.map(t => trefferHtml(t)).join('') : `<div class="leer">Dafür passt gerade nichts.<br>Mehr Zeit wählen oder ein anderes Gerät antippen.</div>`}`;
}
function restaurantHtml() {
 const R = ERN_RESTAURANT, k = R.kuechen.find(x => x.id === U.kueche);
 const favs = S().rezepte.filter(r => r.wege.some(w => (w.orte || []).includes('restaurant')));
 const li = l => `<ul class="klein" style="margin:0;padding-left:20px">${l.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
 return `${favs.length ? `<h3>Deine Imbiss-Favoriten</h3>${favs.map(r => trefferHtml({rezept:r, weg:r.wege.find(w => w.orte.includes('restaurant'))})).join('')}` : ''}
 <div class="karte"><h2>Welche Küche?</h2>${chips('kueche', R.kuechen, U.kueche)}</div>
 ${k ? `<div class="karte"><h2>${k.icon} Gute Wahl</h2>
  ${k.gut.map((g, i) => `<div class="eintrag"><div class="t">${esc(g.name)}<small>ca. ${g.kcal} kcal · ${g.p} g Eiweiß${g.zz ? ' · ⚠️ meist mit Zucker' : ''}</small></div><button class="klein" data-a="restEintragen" data-k="${k.id}" data-v="${i}">Eintragen</button></div>`).join('')}
  <h3>✅ So bestellen</h3>${li(k.tricks)}<h3>⛔ Vorsicht</h3>${li(k.meiden)}</div>` : ''}
 <div class="karte"><h2>Die 7 Regeln fürs Auswärtsessen</h2>${R.regeln.map(([i, t, x]) => `<p><b>${i} ${esc(t)}</b><br><span class="klein">${esc(x)}</span></p>`).join('')}
  <h3>Einfach fragen</h3><p class="klein">${R.saetze.map(x => '„' + esc(x) + '“').join('<br>')}</p></div>
 <button style="width:100%" data-a="freiDlg">＋ Etwas anderes eintragen (geschätzt)</button>`;
}
function trefferHtml({rezept:r, weg:w}) {
 const nw = ERN.naehrwerte(r), offen = r.merkzettel.filter(n => n.offen).length, s = schnitt(r);
 return `<a class="treffer" href="#/r/${encodeURIComponent(r.id)}/${encodeURIComponent(w.id)}">
  <b>${esc(r.name)}</b>
  <div class="meta"><span>${esc(w.name)}</span><span>⏱ ${w.zeit} min</span><span>${r0(nw.kcal)} kcal · ${r0(nw.p)} g Eiweiß</span>${s ? `<span>★ ${r1(s)}</span>` : ''}</div>
  <div class="meta">${w.vorbereitet ? `<span class="badge warn">📦 braucht Vorbereitung: ${esc(w.vorbereitung || 'vorher zubereiten')}</span>` : ''}
   ${r.gekauft ? '<span class="badge">🛒 kaufen</span>' : ''}${ERN.istNeu(r) ? '<span class="badge">✨ Neu zum Ausprobieren</span>' : ''}${offen ? `<span class="badge note">📝 ${offen} Merkzettel</span>` : ''}</div></a>`;
}

/* ---------- Rezepte ---------- */
function vRezepte() {
 titel('Rezepte');
 $('#kopf').innerHTML = `<button class="klein" data-a="neuesRezept">＋ Neu</button>`;
 const F = {alle:() => true, neu:ERN.istNeu, fav:r => (schnitt(r) || 0) >= 4, kaufen:r => r.gekauft};
 const f = F[U.rFilter] ? U.rFilter : 'alle', anzNeu = S().rezepte.filter(F.neu).length;
 $('#main').innerHTML = chips('rFilter', [{id:'alle', name:'Alle'}, {id:'neu', name:`✨ Neu (${anzNeu})`}, {id:'fav', name:'★ Lieblinge'}, {id:'kaufen', name:'🛒 Fertig kaufen'}], f)
 + (f === 'neu' ? `<p class="mute klein">Noch nie gegessen. Sobald du ein Gericht als gegessen einträgst oder bewertest, wandert es zu deinen bekannten Rezepten. Der Wochenplan streut pro Woche bis zu ${ERN.neuProWoche()} neue Gerichte ein (einstellbar unter Mehr).</p>` : '')
 + (f === 'fav' && !S().rezepte.some(F.fav) ? `<div class="leer">Noch keine Lieblinge – Gerichte mit 4 oder 5 Sternen erscheinen hier.</div>` : '')
 + ERN.MAHLZEITEN.map(m => {
  const l = S().rezepte.filter(r => r.mahlzeit === m.id && F[f](r));
  if (!l.length) return '';
  return `<h3>${esc(m.name)}</h3>` + l.map(r => {
   const nw = ERN.naehrwerte(r), s = schnitt(r), offen = r.merkzettel.filter(n => n.offen).length;
   const var_ = r.bausteine.reduce((n, b) => n * Math.max(1, b.optionen.length), 1);
   return `<a class="treffer" href="#/r/${encodeURIComponent(r.id)}"><b>${esc(r.name)}</b>
    <div class="meta">${r.herkunft ? `<span>${esc(r.herkunft)}</span>` : ''}<span>${r0(nw.kcal)} kcal · ${r0(nw.p)} g Eiweiß</span><span>${r.wege.length} ${r.wege.length === 1 ? 'Weg' : 'Wege'}</span>${var_ > 1 ? `<span>${var_} Varianten</span>` : ''}${s ? `<span>★ ${r1(s)}</span>` : ''}</div>
    ${offen || (ERN.istNeu(r)) ? `<div class="meta">${ERN.istNeu(r) ? '<span class="badge">✨ Neu</span>' : ''}${offen ? `<span class="badge note">📝 ${offen} Merkzettel</span>` : ''}</div>` : ''}</a>`;
  }).join('');
 }).join('');
}

function vRezept(id, wegId) {
 const r = ERN.rezept(id);
 if (!r) { titel('Nicht gefunden'); $('#main').innerHTML = '<div class="leer">Dieses Rezept gibt es nicht mehr.</div>'; return; }
 titel(r.name);
 $('#kopf').innerHTML = `<button class="klein" data-a="rezeptMenue" data-id="${esc(r.id)}" aria-label="Mehr">•••</button>`;
 if (wegId && U.wegQuelle !== location.hash) { U.weg[r.id] = wegId; U.wegQuelle = location.hash; }
 const aus = ERN.auswahlVon(r, U.auswahl[r.id]), ex = extrasVon(r);
 const w = r.wege.find(x => x.id === U.weg[r.id]) || r.wege[0];
 const n = U.mult[r.id + ':' + (w && w.id)] || (w && w.mal) || r.portionen;
 const faktor = n / r.portionen;
 const nw = ERN.naehrwerte(r, aus, ex);
 const offen = r.merkzettel.filter(x => x.offen);
 const planB = r.planB && ERN.rezept(r.planB);
 $('#main').className = 'mitaktion';
 $('#main').innerHTML = `
 ${r.beschreibung ? `<p class="mute">${esc(r.beschreibung)}</p>` : ''}
 ${offen.length ? `<div class="karte"><h2>📝 Merkzettel fürs nächste Mal</h2>${offen.map(x => `<div class="notiz"><p>${x.sterne ? '★'.repeat(x.sterne) + ' · ' : ''}${esc(x.text)}</p>
   <div class="zeile"><span class="mute klein weit">${new Date(x.datum).toLocaleDateString('de-DE')}</span>
   <button class="klein" data-a="uebernehmen" data-id="${esc(r.id)}" data-n="${esc(x.id)}">Ins Rezept übernehmen</button>
   <button class="klein" data-a="notizErledigt" data-id="${esc(r.id)}" data-n="${esc(x.id)}">Erledigt</button></div></div>`).join('')}</div>` : ''}
 ${planB ? `<a class="treffer" href="#/r/${encodeURIComponent(planB.id)}"><b>🛒 Keine Zeit? Plan B: ${esc(planB.name)}</b><div class="meta"><span>${r0(ERN.naehrwerte(planB).kcal)} kcal · ${r0(ERN.naehrwerte(planB).p)} g Eiweiß</span></div></a>` : ''}
 ${r.bausteine.some(b => b.optionen.length > 1) ? `<div class="karte"><div class="zeile" style="margin-bottom:8px"><h2 class="weit" style="margin:0">Variante</h2>
   <button class="klein" data-a="standard" data-id="${esc(r.id)}">Standard</button><button class="klein pri" data-a="ueberrasch" data-id="${esc(r.id)}">🎲 Überrasch mich</button></div>
   ${r.bausteine.filter(b => b.optionen.length > 1).map(b => `<div class="bst"><small>${esc(b.name)}</small>
   <div class="chips">${b.optionen.map(o => `<button class="chip" data-a="option" data-id="${esc(r.id)}" data-b="${esc(b.id)}" data-v="${esc(o.id)}" aria-pressed="${aus[b.id] === o.id}">${esc(o.name)}</button>`).join('')}</div></div>`).join('')}</div>` : ''}
 <div class="karte"><h2>Nährwerte je Portion</h2>${nwKacheln(nw)}${zuckerBox(ERN.zuckerHinweise(r, aus, ex))}</div>
 ${eiweissKarte(r, aus, ex, nw)}
 ${w ? `<div class="karte"><h2>Zubereitung</h2>
   ${r.wege.length > 1 ? `<div class="chips" style="margin-bottom:10px">${r.wege.map(x => `<button class="chip" data-a="weg" data-id="${esc(r.id)}" data-v="${esc(x.id)}" aria-pressed="${x.id === w.id}">${esc(x.name)}</button>`).join('')}</div>` : ''}
   <div class="meta mute klein zeile"><span>⏱ ${w.zeit} min${w.aktiv && w.aktiv < w.zeit ? ` (davon ${w.aktiv} min Arbeit)` : ''}</span>
   <span>🔌 ${w.geraete.length ? w.geraete.map(GER).map(esc).join(', ') : 'nur Besteck'}</span>
   <span>📍 ${w.orte.map(o => ORT(o).icon + ' ' + ORT(o).name).map(esc).join(', ')}</span></div>
   ${w.vorbereitet ? `<div class="hinweis">📦 Braucht Vorbereitung: ${esc(w.vorbereitung || 'vorher zubereiten')}</div>` : ''}
   ${w.hinweis ? `<div class="hinweis gut">${esc(w.hinweis)}</div>` : ''}
   <ol class="schritte">${w.schritte.map(s => `<li>${esc(s)}</li>`).join('')}</ol></div>` : ''}
 <div class="karte"><div class="zeile" style="margin-bottom:6px"><h2 class="weit" style="margin:0">Zutaten</h2>
   <span class="mute klein">für</span><select data-a="mult" data-id="${esc(r.id)}" data-w="${esc(w ? w.id : '')}" style="width:auto">${[1,2,3,4,5,6].map(i => `<option value="${i}" ${i === n ? 'selected' : ''}>${i} ${i === 1 ? 'Portion' : 'Portionen'}</option>`).join('')}</select></div>
   <ul class="zut">${ERN.zutatenListe(r, aus, ex).map(e => { const z = ERN.zutat(e.z);
    return `<li><span class="m">${mengeText(e, faktor)}</span><span>${esc(z ? z.name : e.z)}${e.t ? ` <span class="mute">(${esc(e.t)})</span>` : ''}${e.extra ? ' <span class="badge">💪 Extra</span>' : ''}${z && z.zz ? ` <span class="badge warn">${z.zz === 'ja' ? 'Zucker' : 'prüfen'}</span>` : ''}</span></li>`; }).join('')}</ul></div>
 ${r.merkzettel.some(x => !x.offen) ? `<details class="karte"><summary>Erledigte Notizen (${r.merkzettel.filter(x => !x.offen).length})</summary>${r.merkzettel.filter(x => !x.offen).map(x => `<p class="klein" style="margin-top:8px">✓ ${esc(x.text)} <span class="mute">– ${new Date(x.datum).toLocaleDateString('de-DE')}</span></p>`).join('')}</details>` : ''}
 <div class="aktion"><button data-a="notizDlg" data-id="${esc(r.id)}">📝 Notiz</button><button class="pri" data-a="gegessenDlg" data-id="${esc(r.id)}">✓ Gegessen</button></div>`;
}

function eiweissKarte(r, aus, ex, nw) {
 if (r.mahlzeit === 'snack') return '';
 const z = ERN.ziele(), ziel = z.proMahlzeit, fehlt = ziel - nw.p;
 const tausch = ERN.tauschVorschlaege(r, aus), bl = ERN.boosterFuer(r);
 return `<div class="karte"><h2>💪 Eiweiß aufstocken</h2>
  <p class="klein">Ziel je Mahlzeit: <b>ca. ${ziel} g</b> (${z.p} g am Tag auf ${S().profil.mahlzeiten} Mahlzeiten, ohne Snack). Diese Portion: <b>${r0(nw.p)} g</b>${fehlt > 3 ? ` – es fehlen noch <b>${r0(fehlt)} g</b>.` : ' ✓'}</p>
  ${tausch.length ? `<h3>Tauschen</h3><div class="chips">${tausch.map(t => `<button class="chip" data-a="option" data-id="${esc(r.id)}" data-b="${esc(t.baustein.id)}" data-v="${esc(t.option.id)}" aria-pressed="false">→ ${esc(t.option.name)} (+${r0(t.plus)} g)</button>`).join('')}</div>` : ''}
  ${bl.length ? `<h3>${r.gekauft ? 'Dazukaufen' : 'Dazugeben'}</h3><div class="chips">${bl.map(x => `<button class="chip" data-a="extra" data-id="${esc(r.id)}" data-v="${esc(x.b.id)}" aria-pressed="${ex.includes(x.b.id)}">${esc(x.b.name)} · +${r0(x.nw.p)} g</button>`).join('')}</div>
  <p class="mute klein" style="margin-top:6px">Angetippte Extras zählen bei Nährwerten, Zutaten und „Gegessen“ mit und sind beim nächsten Mal wieder ausgewählt.</p>` : ''}</div>`;
}

/* ---------- Dialoge ---------- */
function dialog(html, onSubmit) {
 const d = $('#dlg');
 d.innerHTML = `<form method="dialog">${html}</form>`;
 U.sterne = 0;
 const f = d.querySelector('form');
 f.onsubmit = e => { if (e.submitter && e.submitter.value === 'ab') return; e.preventDefault(); if (onSubmit(new FormData(f), f) !== false) d.close(); };
 d.showModal();
}
function gegessenDlg(r) {
 const aus = ERN.auswahlVon(r, U.auswahl[r.id]), ex = extrasVon(r), vt = ERN.variantenText(r, aus, ex);
 dialog(`<h2>Gegessen: ${esc(r.name)}</h2>
  ${vt ? `<p class="mute klein">${esc(vt)}</p>` : ''}
  <div class="grid3"><label>Tag<input type="date" name="d" value="${ERN.heute()}"></label>
  <label>Mahlzeit<select name="mz">${ERN.MAHLZEITEN.map(m => `<option value="${m.id}" ${m.id === r.mahlzeit ? 'selected' : ''}>${m.name}</option>`).join('')}</select></label>
  <label>Portionen<select name="p">${[0.5,1,1.5,2].map(x => `<option value="${x}" ${x === 1 ? 'selected' : ''}>${zahl(x)}</option>`).join('')}</select></label></div>
  <h3 style="margin:4px 0 0">Wie war's? (freiwillig)</h3>${sterneHtml(0)}
  <label>Was soll nächstes Mal besser werden?<textarea name="t" placeholder="z. B. weniger Currypaste, Zucchini kürzer garen, mehr Limette"></textarea></label>
  <div class="knoepfe"><button value="ab">Abbrechen</button><button class="pri">Eintragen</button></div>`, fd => {
  ERN.gegessen(fd.get('d'), r, aus, U.weg[r.id] || (r.wege[0] && r.wege[0].id), fd.get('mz'), +fd.get('p'), ex);
  if (U.sterne || (fd.get('t') || '').trim()) ERN.notiz(r, fd.get('t'), U.sterne);
  toast('Eingetragen.'); route();
 });
}
function notizDlg(r) {
 dialog(`<h2>Notiz zu ${esc(r.name)}</h2>${sterneHtml(0)}
  <label>Was soll nächstes Mal besser werden?<textarea name="t" required placeholder="z. B. mehr Salz an die Süßkartoffel, Linsen 5 Min. kürzer"></textarea></label>
  <p class="mute klein">Die Notiz erscheint beim nächsten Mal oben im Rezept. Dort kannst du sie mit „Ins Rezept übernehmen“ dauerhaft einbauen.</p>
  <div class="knoepfe"><button value="ab">Abbrechen</button><button class="pri">Merken</button></div>`, fd => {
  ERN.notiz(r, fd.get('t'), U.sterne); toast('Gemerkt.'); route();
 });
}
function restDlg(k, g) {
 dialog(`<h2>${esc(g.name)}</h2><p class="mute klein">Geschätzt: ca. ${g.kcal} kcal und ${g.p} g Eiweiß für eine übliche Portion.</p>
  <div class="grid2"><label>Portion<select name="f"><option value="0.75">eher klein</option><option value="1" selected>normal</option><option value="1.3">eher groß</option></select></label>
  <label>Mahlzeit<select name="mz">${ERN.MAHLZEITEN.map(m => `<option value="${m.id}" ${m.id === ERN.mahlzeitJetzt() ? 'selected' : ''}>${m.name}</option>`).join('')}</select></label></div>
  <div class="knoepfe"><button value="ab">Abbrechen</button><button class="pri">Eintragen</button></div>`, fd => {
  const f = +fd.get('f'), nw = {}; ERN.NW.forEach(x => nw[x] = (g[x] || 0) * f);
  ERN.eintragen(ERN.heute(), {rezeptId:null, name:`${k.name}: ${g.name}`, mahlzeit:fd.get('mz'), nw, zz:g.zz ? ['restaurant'] : []});
  toast('Eingetragen.'); route();
 });
}
function freiDlg() {
 dialog(`<h2>Freier Eintrag</h2><p class="mute klein">Für alles ohne Rezept, z. B. Restaurant oder Kantine. Schätzen ist in Ordnung.</p>
  <label>Was?<input name="n" required placeholder="z. B. Gyros-Teller mit Salat"></label>
  <div class="grid3"><label>Mahlzeit<select name="mz">${ERN.MAHLZEITEN.map(m => `<option value="${m.id}" ${m.id === ERN.mahlzeitJetzt() ? 'selected' : ''}>${m.name}</option>`).join('')}</select></label>
  <label>kcal<input name="kcal" type="number" inputmode="numeric" required></label><label>Eiweiß g<input name="p" type="number" inputmode="decimal"></label>
  <label>Kohlenhydr. g<input name="kh" type="number" inputmode="decimal"></label><label>Fett g<input name="f" type="number" inputmode="decimal"></label><label>Ballastst. g<input name="bal" type="number" inputmode="decimal"></label></div>
  <label class="check"><input type="checkbox" name="zz"> enthielt zugesetzten Zucker</label>
  <div class="knoepfe"><button value="ab">Abbrechen</button><button class="pri">Eintragen</button></div>`, fd => {
  const nw = {}; ERN.NW.forEach(k => nw[k] = +(fd.get(k) || 0));
  ERN.eintragen(location.hash.startsWith('#/heute') ? U.datum : ERN.heute(), {rezeptId:null, name:fd.get('n'), mahlzeit:fd.get('mz'), nw, zz:fd.get('zz') ? ['frei'] : []});
  route();
 });
}

/* ---------- Heute ---------- */
function vHeute() {
 titel('Tagesbilanz');
 const d = U.datum, z = ERN.ziele(d), s = ERN.tagSumme(d), l = ERN.tag(d);
 const balken = (name, v, g, einheit, mehrGut) => `<div class="balken ${!mehrGut && v > g * 1.05 ? 'ueber' : ''}"><div class="k"><span>${name}</span><span><b>${r0(v)}</b> / ${r0(g)} ${einheit}</span></div><div class="s"><i style="width:${Math.min(100, v / g * 100)}%"></i></div></div>`;
 const zz = l.filter(e => e.zz && e.zz.length);
 const restP = z.p - s.p, restK = z.kcal - s.kcal;
 let tipp = '';
 if (l.length && restP > 10) {
  const offen = d === ERN.heute() ? ['fruehstueck','mittag','abend'].filter(m => !l.some(e => e.mahlzeit === m)) : [];
  if (offen.length) {
   const bl = ERN.boosterFuer({mahlzeit:offen[0]}).slice(0, 3);
   tipp = `<div class="hinweis">💪 Noch <b>${r0(restP)} g Eiweiß</b> offen – etwa ${r0(restP / offen.length)} g je restlicher Mahlzeit (${offen.map(MZ).join(', ')}).
    Fürs ${esc(MZ(offen[0]))} z. B.: ${bl.map(x => `${esc(x.b.name)} (+${r0(x.nw.p)} g)`).join(', ')}. Im Rezept unter „Eiweiß aufstocken“ antippen.</div>`;
  } else {
   const snacks = S().rezepte.filter(r => r.mahlzeit === 'snack').map(r => ({r, nw:ERN.naehrwerte(r)})).filter(x => x.nw.kcal <= Math.max(restK, 150) + 50).sort((a, b) => b.nw.p / b.nw.kcal - a.nw.p / a.nw.kcal).slice(0, 2);
   tipp = `<div class="hinweis">💪 Heute fehlen noch <b>${r0(restP)} g Eiweiß</b>. Morgen beim Mittag- oder Abendessen gleich aufstocken${snacks.length ? '; wenn es heute noch sein soll: ' + snacks.map(x => `<a href="#/r/${encodeURIComponent(x.r.id)}">${esc(x.r.name)}</a> (${r0(x.nw.p)} g)`).join(', ') : ''}.</div>`;
  }
 }
 const tage = [...Array(7)].map((_, i) => ERN.heute(new Date(new Date(d + 'T12:00').getTime() - i * 864e5)));
 const sich = S().gesichert, aend = S().geaendert;
 const mahnen = aend && (!sich || (sich < aend && Date.now() - new Date(sich) > 3 * 864e5));
 $('#main').innerHTML = `
 ${mahnen ? `<div class="hinweis zeile"><span class="weit">💾 ${sich ? 'Letzte Sicherung: ' + new Date(sich).toLocaleDateString('de-DE') : 'Noch keine Sicherung.'}</span><button class="klein" data-a="sichern">Jetzt sichern</button></div>` : ''}
 <div class="zeile" style="margin:6px 0 10px"><button class="klein" data-a="tag" data-v="-1" aria-label="Tag zurück">◀</button><h2 class="weit" style="margin:0;text-align:center">${datumText(d)}</h2><button class="klein" data-a="tag" data-v="1" aria-label="Tag vor" ${d >= ERN.heute() ? 'disabled' : ''}>▶</button></div>
 ${z.training.length ? `<div class="hinweis gut">🏋️ ${z.training[0].erfasst ? 'Sport erzählt' : 'Trainingstag (geplant)'}: ${z.training.map(t => esc(t.name) + ' (+' + t.kcal + ' kcal)').join(', ')} – heute ist mehr drin, vor allem Kohlenhydrate rund ums Training.</div>` : ''}
 <div class="karte">
  ${balken('Kalorien', s.kcal, z.kcal, 'kcal')}${balken('Eiweiß', s.p, z.p, 'g')}${balken('Kohlenhydrate', s.kh, z.kh, 'g')}${balken('Fett', s.f, z.f, 'g')}${balken('Ballaststoffe (mind.)', s.bal, z.bal, 'g', true)}
  ${l.length ? (zz.length ? `<div class="hinweis">⚠️ Zugesetzter Zucker in: ${zz.map(e => esc(e.name)).join(', ')}</div>` : `<div class="hinweis gut">✓ Kein zugesetzter Zucker</div>`) : ''}
  ${tipp}
 </div>
 ${d === ERN.heute() ? heutePlanHtml() : ''}
 <div class="karte"><div class="zeile"><h2 class="weit" style="margin:0">Gegessen</h2><a class="klein" href="#/erzaehlen" style="color:var(--acc);font-weight:600;margin-right:8px">🎙️ Erzählen</a><button class="klein" data-a="freiDlg">＋ Werte</button></div>
  ${l.length ? ERN.MAHLZEITEN.map(m => l.filter(e => e.mahlzeit === m.id).map(e => `<div class="eintrag"><div class="t">${e.rezeptId ? `<a href="#/r/${encodeURIComponent(e.rezeptId)}">${esc(e.name)}</a>` : esc(e.name)}<small>${esc(m.name)}${e.portionen !== 1 ? ' · ' + zahl(e.portionen) + ' Portionen' : ''}${e.variante ? ' · ' + esc(e.variante) : ''}${e.text ? ' · 🎙️ geschätzt' : ''}</small></div>
   <span class="klein">${r0(e.nw.kcal * e.portionen)} kcal<br><span class="mute">${r0(e.nw.p * e.portionen)} g Eiw.</span></span><button class="klein danger" data-a="austragen" data-v="${esc(e.id)}" aria-label="Löschen">✕</button></div>`).join('')).join('')
  : `<div class="leer">Noch nichts eingetragen. Im Rezept auf „Gegessen“ tippen.</div>`}
 </div>
 ${sportKarte(d)}
 <div class="karte"><h2>Letzte 7 Tage</h2><table class="woche"><tr><th>Tag</th><th>kcal</th><th>Eiweiß</th><th>Ballastst.</th></tr>
  ${tage.map(t => { const x = ERN.tagSumme(t), leer_ = !ERN.tag(t).length; return `<tr><td>${datumText(t)}</td><td>${leer_ ? '–' : r0(x.kcal)}</td><td>${leer_ ? '–' : r0(x.p) + ' g'}</td><td>${leer_ ? '–' : r0(x.bal) + ' g'}</td></tr>`; }).join('')}</table></div>`;
}

/* ---------- Mehr: Profil, Ziele, Orte, Sicherung ---------- */
function vMehr() {
 titel('Einstellungen');
 const p = S().profil, z = ERN.ziele();
 const opt = (liste, wert) => liste.map(([v, t]) => `<option value="${v}" ${+v === +wert ? 'selected' : ''}>${t}</option>`).join('');
 $('#main').innerHTML = `
 <div class="karte"><h2>Ich</h2>
  <div class="grid3"><label>Alter<input data-p="alter" type="number" inputmode="numeric" value="${p.alter}"></label>
  <label>Gewicht kg<input data-p="gewicht" type="number" inputmode="decimal" step="0.1" value="${p.gewicht}"></label>
  <label>Größe cm<input data-p="groesse" type="number" inputmode="numeric" value="${p.groesse}"></label></div>
  <div class="grid1" style="margin-top:8px"><label>Geschlecht<select data-p="geschlecht"><option value="m" ${p.geschlecht === 'm' ? 'selected' : ''}>männlich</option><option value="w" ${p.geschlecht === 'w' ? 'selected' : ''}>weiblich</option></select></label>
  <label>Alltag (ohne Sport)<select data-p="alltag">${opt(ERN.ALLTAG.map(a => [a.f, a.name]), p.alltag)}</select></label>
  <label>Defizit pro Tag<select data-p="defizit">${opt([[0,'0 – Gewicht halten'],[250,'250 kcal – sanft'],[400,'400 kcal – moderat'],[500,'500 kcal – zügig']], p.defizit)}</select></label>
  <label>Eiweiß pro kg<select data-p="eiweissProKg">${opt([[1.6,'1,6 g'],[1.8,'1,8 g'],[2.0,'2,0 g – Muskelaufbau'],[2.2,'2,2 g']], p.eiweissProKg)}</select></label>
  <label>Eiweiß verteilen auf<select data-p="mahlzeiten">${opt([[3,'3 Mahlzeiten (ohne Snack)'],[4,'3 Mahlzeiten + 1 Snack']], p.mahlzeiten)}</select></label>
  <label>Neue Gerichte im Wochenplan<select data-p="neuProWoche">${opt([[0,'keine'],[1,'1 pro Woche'],[2,'2 pro Woche'],[3,'3 pro Woche'],[5,'5 pro Woche – viel Neues']], ERN.neuProWoche())}</select></label></div>
 </div>
 <div class="karte"><h2>Training</h2><p class="mute klein">Mit Wochentag: An diesem Tag gibt es mehr Kalorien. Ohne festen Tag: Der Verbrauch wird auf die Woche verteilt.</p>
  ${p.training.map((t, i) => `<div class="ed-box"><div class="zeile"><input class="weit" data-tr="${i}.name" value="${esc(t.name)}"><button class="klein danger" data-a="trDel" data-v="${i}" aria-label="Training löschen">✕</button></div>
   <div class="chips" style="margin-top:8px">${[1,2,3,4,5,6,0].map(d => `<button class="chip" data-a="trTag" data-i="${i}" data-v="${d}" aria-pressed="${(t.tage || []).includes(d)}">${ERN.WOCHENTAGE[d]}</button>`).join('')}</div>
   <div class="${(t.tage || []).length ? 'grid2' : 'grid3'}" style="margin-top:8px">${(t.tage || []).length ? '' : `<label>Mal pro Woche<input data-tr="${i}.proWoche" type="number" inputmode="numeric" value="${t.proWoche || 0}"></label>`}
   <label>Minuten<input data-tr="${i}.min" type="number" inputmode="numeric" value="${t.min}"></label>
   <label>Intensität<select data-tr="${i}.met">${ERN.INTENSITAET.map(x => `<option value="${x.met}" ${+t.met === x.met ? 'selected' : ''}>${x.name}</option>`).join('')}</select></label></div>
   <p class="mute klein" style="margin:6px 0 0">≈ ${ERN.trainingKcal(t, p.gewicht)} kcal Mehrverbrauch je Einheit</p></div>`).join('')}
  <button class="klein" data-a="trPlus">＋ Training</button></div>
 <div class="karte"><h2>Dein Tagesziel</h2>
  <div class="nw"><div><b>${z.kcal}</b><small>kcal</small></div><div><b>${z.p} g</b><small>Eiweiß</small></div><div><b>${z.kh} g</b><small>Kohlenhydrate</small></div>
  <div><b>${z.f} g</b><small>Fett</small></div><div><b>≥ ${z.bal} g</b><small>Ballaststoffe</small></div><div><b>0 g</b><small>zugesetzter Zucker</small></div></div>
  ${tagesArten()}
  <p class="mute klein" style="margin-top:10px">Grundumsatz ${z.bmr} kcal (Mifflin-St Jeor), mit Alltag ${z.alltag} kcal, dazu das Training, minus ${p.defizit} kcal Defizit.
  Viel Eiweiß schützt die Muskeln im Defizit und macht satt. Das sind Richtwerte – wenn du dauerhaft Hunger hast oder schlapp bist, das Defizit verkleinern.</p></div>
 <div class="karte"><h2>Geräte je Ort</h2><p class="mute klein">Was an welchem Ort normalerweise da ist. Auf „Jetzt“ kannst du es für den Moment ändern.</p>
  ${ERN.ORTE.filter(o => o.id !== 'restaurant').map(o => `<h3>${o.icon} ${esc(o.name)}</h3><div class="chips">${ERN.GERAETE.map(g => `<button class="chip" data-a="ortGeraet" data-o="${o.id}" data-v="${g.id}" aria-pressed="${(S().orte[o.id] || []).includes(g.id)}">${esc(g.name)}</button>`).join('')}</div>`).join('')}</div>
 <a class="treffer" href="#/zutaten"><b>🥕 Zutaten und Nährwerte</b><div class="meta"><span>${S().zutaten.length} Zutaten · eigene ergänzen, z. B. vom Etikett</span></div></a>
 <div class="karte"><h2>Sicherung</h2>
  <p class="mute klein">Alles bleibt auf diesem Gerät. Zum Übertragen aufs andere Gerät oder als Sicherung eine Datei speichern, am besten in iCloud Drive oder OneDrive, und dort wieder laden.
  ${S().gesichert ? '<br>Letzte Sicherung: ' + new Date(S().gesichert).toLocaleString('de-DE') : ''}</p>
  <div class="zeile"><button data-a="sichern">💾 Sicherung speichern</button><button data-a="laden">📂 Sicherung laden</button></div>
  <p style="margin-top:12px"><button class="link danger" data-a="reset">Alles zurücksetzen</button></p></div>`;
}

function tagesArten() {
 const tage = [...Array(7)].map((_, i) => { const d = ERN.heute(new Date(Date.now() + i * 864e5)); return {d, z:ERN.ziele(d)}; });
 const ruhe = tage.find(t => !t.z.training.length), tr = tage.find(t => t.z.training.length);
 return `<div class="grid3" style="margin-top:8px">${ruhe ? `<div class="hinweis" style="margin:0"><b>${ruhe.z.kcal} kcal</b><br><span class="klein">Ruhetag</span></div>` : ''}
  ${tr ? `<div class="hinweis gut" style="margin:0"><b>${tr.z.kcal} kcal</b><br><span class="klein">Trainingstag</span></div>` : ''}
  <div class="hinweis" style="margin:0"><b>${tage[0].z.schnitt} kcal</b><br><span class="klein">Wochenschnitt</span></div></div>`;
}

/* ---------- Zutaten ---------- */
function vZutaten() {
 titel('Zutaten');
 $('#kopf').innerHTML = `<button class="klein" data-a="neueZutat">＋ Neu</button>`;
 const l = [...S().zutaten].sort((a, b) => a.name.localeCompare(b.name, 'de'));
 $('#main').innerHTML = `<p class="mute klein">Richtwerte je 100 g. Antippen zum Ändern, z. B. mit den Werten vom Etikett deiner Produkte.</p>
  <div class="karte">${l.map(z => `<a class="eintrag" href="#/z/${encodeURIComponent(z.id)}" style="color:inherit;text-decoration:none"><div class="t">${esc(z.name)}${z.zz ? ` <span class="badge warn">${z.zz === 'ja' ? 'Zucker' : 'prüfen'}</span>` : ''}<small>${r0(z.kcal)} kcal · ${r1(z.p)} g Eiweiß · ${r1(z.kh)} g KH · ${r1(z.f)} g Fett</small></div><span class="mute">›</span></a>`).join('')}</div>`;
}
function vZutat(id) {
 const neu = id === '_neu';
 const z = neu ? {id:'', name:'', kcal:0, p:0, kh:0, f:0, bal:0, zu:0, e:{}} : ERN.zutat(id);
 if (!z) { location.hash = '#/zutaten'; return; }
 titel(neu ? 'Neue Zutat' : z.name);
 const f = (k, t) => `<label>${t}<input name="${k}" type="number" inputmode="decimal" step="0.1" value="${z[k] ?? 0}"></label>`;
 const e = Object.entries(z.e || {});
 $('#main').innerHTML = `<form class="karte" id="zf" style="display:flex;flex-direction:column;gap:10px">
  <label>Name<input name="name" required value="${esc(z.name)}"></label>
  <p class="mute klein" style="margin:0">Je 100 g (bzw. 100 ml):</p>
  <div class="grid3">${f('kcal','kcal')}${f('p','Eiweiß g')}${f('kh','Kohlenhydr. g')}${f('f','Fett g')}${f('bal','Ballastst. g')}${f('zu','davon Zucker g')}</div>
  <label>Zugesetzter Zucker?<select name="zz"><option value="">Nein</option><option value="pruefen" ${z.zz === 'pruefen' ? 'selected' : ''}>Etikett prüfen (oft zugesetzt)</option><option value="ja" ${z.zz === 'ja' ? 'selected' : ''}>Ja</option></select></label>
  <h3 style="margin:4px 0 0">Einheiten <span class="mute klein">(wie viel Gramm sind 1 EL, 1 Stück …)</span></h3>
  <div id="einh">${(e.length ? e : [['', '']]).map(([n, g]) => `<div class="grid2" style="margin-bottom:6px"><input name="en" placeholder="z. B. EL" value="${esc(n)}"><input name="eg" type="number" inputmode="decimal" placeholder="Gramm" value="${g}"></div>`).join('')}</div>
  <button type="button" class="klein" data-a="einheitPlus">＋ Einheit</button>
  ${z.info ? `<p class="mute klein">${esc(z.info)}</p>` : ''}
  <div class="zeile">${!neu ? `<button type="button" class="danger" data-a="zutatLoeschen" data-id="${esc(z.id)}">Löschen</button>` : ''}<span class="weit"></span><button class="pri">Speichern</button></div></form>`;
 $('#zf').onsubmit = ev => {
  ev.preventDefault();
  const fd = new FormData(ev.target), o = neu ? {id:'z_' + ERN.uid()} : z;
  o.name = fd.get('name').trim(); ERN.NW.forEach(k => o[k] = +fd.get(k) || 0);
  if (fd.get('zz')) o.zz = fd.get('zz'); else delete o.zz;
  const en = fd.getAll('en'), eg = fd.getAll('eg'); o.e = {};
  en.forEach((n, i) => { n = n.trim(); if (n && +eg[i] > 0 && !['g','ml','nB'].includes(n)) o.e[n] = +eg[i]; });
  o.eigen = true;
  if (neu) S().zutaten.push(o);
  ERN.speichern(); toast('Gespeichert.');
  if (U.edit && U.editZurueck) { const h = U.editZurueck; U.editZurueck = null; location.hash = h; } else history.back();
 };
}

/* ---------- Rezept bearbeiten ---------- */
const NEUER_WEG = () => ({id:'w_' + ERN.uid(), name:'Zubereitung', geraete:[], orte:['zuhause'], zeit:20, aktiv:15, schritte:[]});
function vEdit(id) {
 if (!U.edit || U.edit.id !== id) {
  const r = ERN.rezept(id);
  U.edit = r ? ERN.clone(r) : {id, name:'', mahlzeit:'mittag', portionen:1, beschreibung:'', basis:[], bausteine:[], wege:[NEUER_WEG()]};
  ['versionen','merkzettel','bewertungen','letzteAuswahl'].forEach(k => delete U.edit[k]);
  U.editNeu = !r; U.editNotizen = U.editNotizen || [];
 }
 const E = U.edit, r = ERN.rezept(id);
 titel(U.editNeu ? 'Neues Rezept' : 'Bearbeiten');
 const notizen = r ? r.merkzettel.filter(n => U.editNotizen.includes(n.id)) : [];
 const zutOpts = [...S().zutaten].sort((a, b) => a.name.localeCompare(b.name, 'de'));
 const zutEd = (liste, pfad) => liste.map((e, i) => { const z = ERN.zutat(e.z); return `<div class="ed-zut">
   <select data-f="${pfad}.${i}.z">${zutOpts.map(o => `<option value="${esc(o.id)}" ${o.id === e.z ? 'selected' : ''}>${esc(o.name)}</option>`).join('')}</select>
   <input data-f="${pfad}.${i}.m" type="number" inputmode="decimal" step="any" value="${e.m}">
   <select data-f="${pfad}.${i}.u">${ERN.einheiten(z).map(u => `<option ${u === (e.u || 'g') ? 'selected' : ''}>${esc(u)}</option>`).join('')}</select>
   <button type="button" data-a="edDel" data-p="${pfad}" data-i="${i}" aria-label="Entfernen">✕</button>
   <input class="t" data-f="${pfad}.${i}.t" placeholder="Hinweis (optional)" value="${esc(e.t || '')}"></div>`; }).join('')
  + `<button type="button" class="klein" data-a="edZut" data-p="${pfad}">＋ Zutat</button>`;
 const nw = ERN.teilen(ERN.summe(editZutaten()), E.portionen);
 $('#main').className = 'mitaktion';
 $('#main').innerHTML = `
 ${notizen.length ? `<div class="karte"><h2>📝 Das soll umgesetzt werden</h2>${notizen.map(n => `<div class="notiz">${esc(n.text)}</div>`).join('')}<p class="mute klein">Beim Speichern werden diese Notizen als erledigt markiert. Die bisherige Fassung bleibt im Verlauf.</p></div>` : ''}
 <div class="karte" style="display:flex;flex-direction:column;gap:8px">
  <label>Name<input data-f="name" value="${esc(E.name)}" placeholder="z. B. Linsen-Dal"></label>
  <label>Kurzbeschreibung<input data-f="beschreibung" value="${esc(E.beschreibung || '')}"></label>
  <div class="grid2"><label>Mahlzeit<select data-f="mahlzeit">${ERN.MAHLZEITEN.map(m => `<option value="${m.id}" ${m.id === E.mahlzeit ? 'selected' : ''}>${m.name}</option>`).join('')}</select></label>
  <label>Rezept ergibt Portionen<input data-f="portionen" type="number" inputmode="numeric" min="1" value="${E.portionen}"></label></div>
 </div>
 <div class="karte"><h2>Nährwerte je Portion (Standard-Variante)</h2><div id="edNw">${nwKacheln(nw)}</div></div>
 <div class="karte"><h2>Feste Zutaten</h2>${zutEd(E.basis, 'basis')}</div>
 <div class="karte"><h2>Bausteine zum Variieren</h2><p class="mute klein">Ein Baustein ist z. B. „Gemüse“ mit mehreren Möglichkeiten. Die gefüllte Option ist der Standard.</p>
  ${E.bausteine.map((b, bi) => `<div class="ed-box"><div class="zeile"><input class="weit" data-f="bausteine.${bi}.name" value="${esc(b.name)}"><button type="button" class="klein danger" data-a="edDel" data-p="bausteine" data-i="${bi}">Baustein löschen</button></div>
   ${b.optionen.map((o, oi) => `<div class="ed-box" style="margin-top:8px"><div class="zeile" style="margin-bottom:6px">
    <button type="button" class="chip" data-a="edStd" data-b="${bi}" data-v="${esc(o.id)}" aria-pressed="${b.standard === o.id}" title="Standard">${b.standard === o.id ? '★' : '☆'}</button>
    <input class="weit" data-f="bausteine.${bi}.optionen.${oi}.name" value="${esc(o.name)}"><button type="button" class="klein" data-a="edDel" data-p="bausteine.${bi}.optionen" data-i="${oi}" aria-label="Option löschen">✕</button></div>
    ${zutEd(o.zutaten, `bausteine.${bi}.optionen.${oi}.zutaten`)}</div>`).join('')}
   <button type="button" class="klein" style="margin-top:8px" data-a="edOpt" data-b="${bi}">＋ Möglichkeit</button></div>`).join('')}
  <button type="button" class="klein" data-a="edBst">＋ Baustein</button></div>
 <div class="karte"><h2>Zubereitungswege</h2>
  ${E.wege.map((w, wi) => `<div class="ed-box">
   <div class="zeile"><input class="weit" data-f="wege.${wi}.name" value="${esc(w.name)}"><button type="button" class="klein danger" data-a="edDel" data-p="wege" data-i="${wi}">Löschen</button></div>
   <div class="grid3" style="margin-top:8px"><label>Minuten gesamt<input data-f="wege.${wi}.zeit" type="number" inputmode="numeric" value="${w.zeit}"></label>
   <label>davon Arbeit<input data-f="wege.${wi}.aktiv" type="number" inputmode="numeric" value="${w.aktiv || ''}"></label>
   <label>Portionen dabei<input data-f="wege.${wi}.mal" type="number" inputmode="numeric" value="${w.mal || ''}" placeholder="${E.portionen}"></label></div>
   <h3>Geräte</h3><div class="chips">${ERN.GERAETE.map(g => `<button type="button" class="chip" data-a="edListe" data-p="wege.${wi}.geraete" data-v="${g.id}" aria-pressed="${w.geraete.includes(g.id)}">${esc(g.name)}</button>`).join('')}</div>
   <h3>Wo essbar / machbar</h3><div class="chips">${ERN.ORTE.map(o => `<button type="button" class="chip" data-a="edListe" data-p="wege.${wi}.orte" data-v="${o.id}" aria-pressed="${w.orte.includes(o.id)}">${o.icon} ${esc(o.name)}</button>`).join('')}</div>
   <label class="check" style="margin-top:8px"><input type="checkbox" data-f="wege.${wi}.vorbereitet" ${w.vorbereitet ? 'checked' : ''}> braucht Vorbereitung (z. B. Meal-Prep-Box)</label>
   ${w.vorbereitet ? `<label>Was vorbereitet sein muss<input data-f="wege.${wi}.vorbereitung" value="${esc(w.vorbereitung || '')}"></label>` : ''}
   <label style="margin-top:8px">Schritte (ein Schritt pro Zeile)<textarea data-f="wege.${wi}.schritte" rows="6">${esc(w.schritte.join('\n'))}</textarea></label>
   <label style="margin-top:8px">Hinweis (optional)<input data-f="wege.${wi}.hinweis" value="${esc(w.hinweis || '')}"></label></div>`).join('')}
  <button type="button" class="klein" data-a="edWeg">＋ Weg</button></div>
 <div class="karte"><label>Was hast du geändert? (für den Verlauf)<input id="edGrund" value="${esc(U.editGrund || notizen.map(n => n.text).join('; '))}" placeholder="z. B. weniger Currypaste"></label></div>
 <div class="aktion"><button data-a="edAbbruch">Abbrechen</button><button class="pri" data-a="edSpeichern">Speichern</button></div>`;
}
function editZutaten() {
 const E = U.edit, l = E.basis.slice();
 E.bausteine.forEach(b => { const o = b.optionen.find(o => o.id === b.standard) || b.optionen[0]; if (o) l.push(...o.zutaten); });
 return l;
}
function pfad(p) { return p.split('.').reduce((o, k) => o[k], U.edit); }
function setzen(p, v) { const t = p.split('.'), k = t.pop(), o = t.reduce((o, k) => o[k], U.edit); o[k] = v; }

/* ---------- Verlauf ---------- */
function vVerlauf(id) {
 const r = ERN.rezept(id); if (!r) return;
 titel('Verlauf: ' + r.name);
 const b = r.bewertungen.slice().reverse();
 $('#main').innerHTML = `
 <div class="karte"><h2>Frühere Fassungen</h2>${r.versionen.length ? r.versionen.map((v, i) => [v, i]).reverse().map(([v, i]) => `<div class="eintrag"><div class="t">${esc(v.grund)}<small>${new Date(v.datum).toLocaleString('de-DE')} – so sah es <i>vor</i> dieser Änderung aus</small></div><button class="klein" data-a="versionZurueck" data-id="${esc(r.id)}" data-v="${i}">Zurückholen</button></div>`).join('') : '<p class="mute">Noch keine Änderungen.</p>'}</div>
 <div class="karte"><h2>Bewertungen</h2>${b.length ? b.map(x => `<div class="eintrag"><div class="t">${'★'.repeat(x.sterne)}${'☆'.repeat(5 - x.sterne)}</div><span class="mute klein">${new Date(x.datum).toLocaleDateString('de-DE')}</span></div>`).join('') : '<p class="mute">Noch keine Bewertungen.</p>'}</div>
 <div class="karte"><h2>Alle Notizen</h2>${r.merkzettel.length ? r.merkzettel.slice().reverse().map(n => `<p class="klein">${n.offen ? '📝' : '✓'} ${esc(n.text)} <span class="mute">– ${new Date(n.datum).toLocaleDateString('de-DE')}</span></p>`).join('') : '<p class="mute">Noch keine Notizen.</p>'}</div>`;
}

/* ---------- Erzählen: Freitext → geschätzte Nährwerte ---------- */
function vErzaehlen() {
 titel('Erzählen, was du gegessen hast');
 U.textMz ||= ERN.mahlzeitJetzt(); U.textDatum ||= ERN.heute();
 const sprache = window.SpeechRecognition || window.webkitSpeechRecognition;
 $('#main').innerHTML = `
 <div class="karte">
  <label>Was hast du gegessen und getrunken?<textarea id="freitext" rows="5" placeholder="z. B. Zwei Brötchen mit Käse, ein Cappuccino und eine Banane">${esc(U.text)}</textarea></label>
  <p class="mute klein" style="margin:6px 0 0">${sprache ? '' : ''}Tipp: Auf dem iPhone einfach das 🎤 auf der Tastatur antippen und sprechen. Mengen helfen: „200 g“, „zwei Scheiben“, „große Portion“, „halbe Pizza“.</p>
  ${sprache ? `<button class="klein" data-a="diktat" style="margin-top:8px">🎤 Diktieren</button>` : ''}
  <div class="grid2" style="margin-top:10px"><label>Mahlzeit<select id="textMz">${ERN.MAHLZEITEN.map(m => `<option value="${m.id}" ${m.id === U.textMz ? 'selected' : ''}>${m.name}</option>`).join('')}</select></label>
  <label>Tag<input id="textDatum" type="date" value="${U.textDatum}"></label></div>
 </div>
 <div id="schaetzung"></div>`;
 schaetzungZeigen();
}
/* Bearbeitbare Ergebnisliste (Essen und Sport): wischen oder ✕ zum Entfernen, − / + oder Zahl für die Menge.
   Änderungen hängen an „Name#Vorkommen“ und bleiben erhalten, wenn du am Text weiterdiktierst. */
function anwenden(typ, posten) {
 const zaehl = {}, ed = U.edits[typ];
 posten.forEach(p => {
  p.sig = p.name + '#' + (zaehl[p.name] = (zaehl[p.name] || 0) + 1);
  p.wert0 ??= p.wert; p.kcal0 ??= p.kcal;
  const e = ed[p.sig] || {};
  p.weg = !!e.weg;
  if (e.wert != null) p.wert = e.wert;
  if (typ === 'essen') { const f = p.einheit === 'g' ? p.wert / 100 : p.wert; ERN.NW.forEach(k => p.nw[k] = (p.basis[k] || 0) * f);
   p.menge = p.einheit === 'g' ? `${zahl(p.wert)} g` : `${zahl(p.wert)} ${p.wert === 1 ? 'Portion' : 'Portionen'}`; }
  else p.kcal = Math.round(p.uhr ? (p.wert0 ? p.kcal0 * p.wert / p.wert0 : p.kcal0) : p.wert * p.proEinheit);
 });
 return posten;
}
function schritt(typ, p) { return typ === 'sport' ? p.schritt : p.einheit === 'g' ? Math.max(10, Math.round(p.wert0 * 0.25 / 10) * 10) : 0.5; }
function listeHtml(typ, posten) {
 const da = posten.filter(p => !p.weg), weg = posten.filter(p => p.weg);
 return da.map(p => `<div class="wisch" data-typ="${typ}" data-sig="${esc(p.sig)}"><div class="wisch-rot">Entfernen</div><div class="wisch-inhalt eintrag">
   <div class="t">${esc(p.name)}${p.zz ? ' <span class="badge warn">Zucker</span>' : ''}${p.uhr ? ' <span class="badge">⌚</span>' : ''}<small>${typ === 'essen' ? '' : esc(p.info || '')}</small>
    <div class="menge"><button class="klein" data-a="mengeMinus" data-typ="${typ}" data-sig="${esc(p.sig)}" aria-label="Weniger">−</button>
    <input type="number" inputmode="decimal" step="any" data-menge="${typ}" data-sig="${esc(p.sig)}" value="${p.wert}"><span class="mute klein">${esc(p.einheit)}</span>
    <button class="klein" data-a="mengePlus" data-typ="${typ}" data-sig="${esc(p.sig)}" aria-label="Mehr">+</button></div></div>
   <span class="klein" style="text-align:right">${typ === 'essen' ? `${r0(p.nw.kcal)} kcal<br><span class="mute">${r0(p.nw.p)} g Eiw.</span>` : `${p.kcal} kcal`}</span>
   <button class="klein" data-a="postenWeg" data-typ="${typ}" data-sig="${esc(p.sig)}" aria-label="Entfernen">✕</button></div></div>`).join('')
  + (weg.length ? `<p class="mute klein" style="margin-top:8px">Entfernt: ${weg.map(p => `<button class="link klein" data-a="postenZurueck" data-typ="${typ}" data-sig="${esc(p.sig)}">${esc(p.name)} ↺</button>`).join(' ')}</p>` : '')
  + (da.length ? `<p class="mute klein" style="margin-top:6px">Nach links wischen oder ✕ zum Entfernen, Menge mit − / + oder direkt eingeben.</p>` : '');
}
function schaetzungZeigen() {
 const box = $('#schaetzung'); if (!box) return;
 if (!U.text.trim()) { box.innerHTML = `<div class="leer">Sobald du etwas schreibst, erscheint hier die Schätzung.</div>`; return; }
 const r = ERN_LM.schaetzen(U.text); anwenden('essen', r.posten);
 const da = r.posten.filter(p => !p.weg); ERN.NW.forEach(k => r.nw[k] = da.reduce((s_, p) => s_ + (p.nw[k] || 0), 0)); r.zz = da.filter(p => p.zz).map(p => p.name);
 U.schaetzung = r;
 box.innerHTML = `<div class="karte"><h2>Geschätzt</h2>
  ${r.posten.length ? listeHtml('essen', r.posten) : '<p class="mute">Noch nichts erkannt.</p>'}
  ${r.unbekannt.length ? `<div class="hinweis">❓ Nicht erkannt: <b>${r.unbekannt.map(esc).join('</b>, <b>')}</b>. Anders formulieren (z. B. „Hähnchen mit Reis“) – oder unten die Werte anpassen.</div>` : ''}
  ${da.length ? `<div style="margin-top:12px">${nwKacheln(r.nw)}</div>${r.zz.length ? `<div class="hinweis">⚠️ Zugesetzter Zucker wahrscheinlich in: ${r.zz.map(esc).join(', ')}</div>` : ''}` : ''}
  <details style="margin-top:10px"><summary class="klein">Summe selbst überschreiben</summary>
   <div class="grid3" style="margin-top:8px">${[['kcal','kcal'],['p','Eiweiß g'],['kh','Kohlenhydr. g'],['f','Fett g'],['bal','Ballastst. g']].map(([k, t]) => `<label>${t}<input id="anp_${k}" type="number" inputmode="decimal" placeholder="${r0(r.nw[k])}"></label>`).join('')}</div></details>
  <button class="pri" style="width:100%;margin-top:12px" data-a="textEintragen" ${da.length || r.unbekannt.length ? '' : 'disabled'}>✓ Eintragen</button>
  <p class="mute klein" style="margin-top:8px">Das sind Richtwerte für übliche Portionen – genau genug, um den Tag im Blick zu behalten.</p></div>`;
}
function textEintragen() {
 const r = U.schaetzung, nw = {...r.nw}, da = r.posten.filter(p => !p.weg);
 ['kcal','p','kh','f','bal'].forEach(k => { const v = $('#anp_' + k) && $('#anp_' + k).value; if (v !== '' && v != null) nw[k] = +v.replace(',', '.'); });
 const kurz = U.text.trim().replace(/\s+/g, ' ');
 ERN.eintragen(U.textDatum, {rezeptId:null, name:kurz.length > 70 ? kurz.slice(0, 68) + '…' : kurz, text:U.text.trim(), mahlzeit:U.textMz, nw, zz:r.zz,
  variante:da.map(p => `${p.name} (${p.menge})`).join(', '), posten:da.map(p => ({name:p.name, menge:p.menge, nw:p.nw}))});
 U.text = ''; U.schaetzung = null; U.textMz = null; U.textDatum = null; U.edits.essen = {};
 toast('Eingetragen.'); location.hash = '#/heute';
}

/* ---------- Sport erzählen ---------- */
function vSport() {
 titel('Sport erzählen');
 U.sportDatum ||= ERN.heute();
 $('#main').innerHTML = `
 <div class="karte">
  <label>Was hast du gemacht?<textarea id="sporttext" rows="4" placeholder="z. B. 40 Minuten joggen, 380 Kalorien – oder: 15 Kettlebell Swings mit 16 Kilo, fünf Liegestütze und drei Klimmzüge">${esc(U.sportText)}</textarea></label>
  <p class="mute klein" style="margin:6px 0 0">Am besten mit Dauer oder Wiederholungen. Die <b>Aktivkalorien</b> der Apple Watch einfach mitsagen („380 Kalorien“) – die sind genauer als jede Schätzung. „Locker“ oder „intensiv“ passt die Schätzung an.</p>
  ${window.SpeechRecognition || window.webkitSpeechRecognition ? `<button class="klein" data-a="diktat" data-ziel="sporttext" style="margin-top:8px">🎤 Diktieren</button>` : ''}
  <label style="margin-top:10px">Tag<input id="sportDatum" type="date" value="${U.sportDatum}"></label>
 </div>
 <div id="sportErgebnis"></div>`;
 sportZeigen();
}
function sportZeigen() {
 const box = $('#sportErgebnis'); if (!box) return;
 if (!U.sportText.trim()) { box.innerHTML = `<div class="leer">Sobald du etwas schreibst, erscheint hier der geschätzte Verbrauch.</div>`; return; }
 const r = ERN_SPORT.erkennen(U.sportText, S().profil.gewicht); anwenden('sport', r.posten);
 const da = r.posten.filter(p => !p.weg); r.kcal = da.reduce((s_, p) => s_ + p.kcal, 0); U.sportErgebnis = r;
 box.innerHTML = `<div class="karte"><h2>Erkannt</h2>
  ${r.posten.length ? listeHtml('sport', r.posten) : '<p class="mute">Noch nichts erkannt.</p>'}
  ${r.unbekannt.length ? `<div class="hinweis">❓ Nicht erkannt: <b>${r.unbekannt.map(esc).join('</b>, <b>')}</b>. Mit Dauer und Sportart sagen, z. B. „30 Minuten Radfahren“.</div>` : ''}
  ${da.length ? `<div class="nw" style="margin-top:12px;grid-template-columns:1fr 1fr"><div><b>${r.kcal} kcal</b><small>Mehrverbrauch</small></div><div><b>+${r.kcal} kcal</b><small>fürs Tagesziel</small></div></div>
  ${r.kcal < 60 && da.every(p => p.art === 'wdh') ? `<div class="hinweis gut">Ein paar Sätze Kraftübungen verbrauchen wenig Kalorien – ihr Nutzen ist der Muskelaufbau, nicht der Verbrauch. 💪</div>` : ''}` : ''}
  <label style="margin-top:10px">Verbrauch selbst überschreiben (kcal)<input id="sportKcal" type="number" inputmode="numeric" placeholder="${r.kcal}"></label>
  <button class="pri" style="width:100%;margin-top:12px" data-a="sportEintragen" ${da.length ? '' : 'disabled'}>✓ Eintragen</button>
  <p class="mute klein" style="margin-top:8px">Sobald für einen Tag Sport erzählt ist, zählt an diesem Tag dein tatsächlicher Sport statt des geplanten Trainings.</p></div>`;
}
function sportEintragen() {
 const r = U.sportErgebnis, da = r.posten.filter(p => !p.weg), v = $('#sportKcal').value;
 const kcal = v !== '' ? Math.round(+v.replace(',', '.')) : r.kcal;
 ERN.sportEintragen(U.sportDatum, {name:da.map(p => p.name).join(', '), text:U.sportText.trim(), kcal, posten:da.map(p => ({name:p.name, wert:p.wert, einheit:p.einheit, kcal:p.kcal}))});
 U.sportText = ''; U.sportErgebnis = null; U.sportDatum = null; U.edits.sport = {};
 toast('Sport eingetragen.'); location.hash = '#/heute';
}
function sportKarte(d) {
 const l = S().sport[d] || [];
 return `<div class="karte"><div class="zeile"><h2 class="weit" style="margin:0">🏃 Sport</h2><a class="klein" href="#/sport" style="color:var(--acc);font-weight:600">＋ Sport erzählen</a></div>
  ${l.length ? l.map(e => `<div class="eintrag"><div class="t">${esc(e.name)}<small>${esc(e.posten.map(p => `${p.name} ${zahl(p.wert)} ${p.einheit}`).join(' · '))}</small></div><span class="klein">${e.kcal} kcal</span><button class="klein danger" data-a="sportWeg" data-v="${esc(e.id)}" aria-label="Löschen">✕</button></div>`).join('')
   + `<p class="mute klein" style="margin:8px 0 0">Zählt statt des geplanten Trainings: +${l.reduce((s_, e) => s_ + e.kcal, 0)} kcal im Tagesziel.</p>`
  : `<p class="mute klein" style="margin:8px 0 0">Noch nichts erzählt${ERN.ziele(d).training.length ? ' – bis dahin zählt das geplante Training' : ''}.</p>`}</div>`;
}

/* ---------- Ziele: Handstand, Beweglichkeit, Kraft, Bauchumfang ---------- */
const ZT = id => ERN_ZIELE.TESTS[id];
const wertText = (id, w) => w == null ? '–' : ZT(id).einheit === 's' && w >= 60 ? `${zahl(Math.floor(w / 60))}:${String(Math.round(w % 60)).padStart(2, '0')} min` : `${zahl(w)} ${ZT(id).einheit}`;
function tageSeit(d) { return Math.round((new Date(ERN.heute() + 'T12:00') - new Date(d + 'T12:00')) / 864e5); }
function einheitLink() {
 const e = ERN_ZIELE.einheit(), l = S().ziele.einheiten, heute = l.some(x => x.datum === ERN.heute());
 return `<a class="treffer" href="#/einheit" style="margin:0 0 12px"><b>🤸 ${heute ? 'Heute schon trainiert ✓' : `Trainingseinheit · ${e.min} Min.`}</b><div class="meta"><span>${esc(e.ort)} · ${esc(e.bloecke[1].name.replace('Handstand · ', 'Handstand '))}</span></div></a>`;
}
function testBalken(id, soll) {
 const t = ZT(id), b = ERN_ZIELE.bester(id), ok = ERN_ZIELE.erfuellt(id, soll);
 let pz;
 if (b == null) pz = 0; else if (t.hoch) pz = Math.min(100, b / soll * 100); else pz = ok ? 100 : Math.max(5, 100 - (b - soll) * 8);
 const ziel = t.hoch ? wertText(id, soll) : soll === 0 ? 'am Boden' : `≤ ${soll} cm`;
 return `<div class="balken"><div class="k"><span>${ok ? '✓ ' : ''}${esc(t.name)}</span><span class="mute">${b == null ? 'noch nicht getestet' : wertText(id, b)} / ${ziel}</span></div><div class="s"><i style="width:${r0(pz)}%"></i></div></div>`;
}
function vZiele() {
 titel('Ziele');
 const Z = S().ziele, e = ERN_ZIELE.einheit(), p = S().profil;
 const woche = Z.einheiten.filter(x => tageSeit(x.datum) < 7).length;
 const letzte = Object.values(Z.tests).flat().map(x => x.datum).sort().pop();
 const bauch = Z.bauch.slice().sort((a, b) => a.datum < b.datum ? -1 : 1), bl = bauch[bauch.length - 1], bz = r1(p.groesse * 0.5);
 $('#main').innerHTML = `
 <a class="treffer" href="#/einheit" style="border-color:var(--acc)"><b>🤸 Heutige Einheit · ${e.min} Minuten</b>
  <div class="meta"><span>${ERN_ZIELE.winter() ? '❄️' : '☀️'} ${esc(e.ort)}</span><span>10 Min. Warm-up</span><span>Kraft ${e.tagB ? 'B' : 'A'}</span></div>
  <div class="mute klein" style="margin-top:4px">Diese Woche: ${woche} ${woche === 1 ? 'Einheit' : 'Einheiten'} · Plan: 2 pro Woche neben Animal Flow</div></a>
 ${ERN_ZIELE.ZIELE.map(z => { const i = ERN_ZIELE.stufe(z), fertig = i >= z.stufen.length, st = z.stufen[Math.min(i, z.stufen.length - 1)];
  return `<div class="karte"><div class="zeile"><h2 class="weit" style="margin:0">${z.icon} ${esc(z.name)}</h2><span class="badge">Ziel ${z.prio}</span></div>
  ${z.fuer ? `<p class="mute klein" style="margin:4px 0 0">${esc(z.fuer)}</p>` : ''}
  <h3>${fertig ? '🏆 Alle Stufen geschafft!' : `Stufe ${i + 1} von ${z.stufen.length}: ${esc(st.name)}`}</h3>
  ${fertig ? '' : `<p class="klein" style="margin:0 0 4px">Ziel: ${esc(st.ziel)}</p>${Object.entries(st.krit).map(([t, v]) => testBalken(t, v)).join('')}`}
  <details><summary class="klein">Alle Stufen</summary><ol class="klein" style="margin:6px 0 0;padding-left:20px">${z.stufen.map((x, j) => `<li style="${j < i ? 'color:var(--mute)' : ''}">${j < i ? '✓ ' : j === i ? '👉 ' : ''}<b>${esc(x.name)}</b> – ${esc(x.ziel)}</li>`).join('')}</ol></details></div>`; }).join('')}
 <div class="karte"><div class="zeile"><h2 class="weit" style="margin:0">📏 Tests</h2><a class="klein" href="#/ztest" style="color:var(--acc);font-weight:600">＋ Ergebnis erzählen</a></div>
  <p class="mute klein" style="margin:6px 0 0">${letzte ? `Letzter Test vor ${tageSeit(letzte)} ${tageSeit(letzte) === 1 ? 'Tag' : 'Tagen'}. ` : ''}Alle zwei Wochen am Ende einer Einheit testen, ausgeruht und ohne Druck. Die Stufen schalten sich mit deinen Bestwerten automatisch weiter.</p>
  ${!(Z.tests.ballen || []).length ? `<div class="hinweis">🔎 Miss beim nächsten Mal in der Vorbeuge, wie viele Zentimeter <b>die Handballen</b> noch vom Boden entfernt sind – das ist dein Startwert für „Hände flach“.</div>` : ''}
  <details><summary class="klein">Alle Testwerte</summary>${Object.keys(ERN_ZIELE.TESTS).filter(id => (Z.tests[id] || []).length).map(id => `<h3>${esc(ZT(id).name)}</h3>${Z.tests[id].map((x, i) => [x, i]).reverse().map(([x, i]) => `<div class="eintrag"><div class="t">${wertText(id, x.wert)}<small>${datumText(x.datum)}</small></div><button class="klein danger" data-a="testWeg" data-t="${id}" data-v="${i}" aria-label="Löschen">✕</button></div>`).join('')}`).join('')}</details></div>
 <div class="karte"><h2>Bauchumfang</h2>
  <p class="mute klein" style="margin:4px 0 8px">Besser als das Gewicht: Wenn Muskeln wachsen und Fett schwindet, bleibt die Waage gleich – der Bauch wird trotzdem schmaler. Gesund ist ein Bauchumfang unter der halben Körpergröße, bei dir also <b>unter ${bz} cm</b>.</p>
  ${bl ? `<div class="nw" style="grid-template-columns:1fr 1fr 1fr"><div><b>${r1(bl.cm)} cm</b><small>${datumText(bl.datum)}</small></div><div><b>${(bl.cm / p.groesse).toLocaleString('de-DE', {maximumFractionDigits:2})}</b><small>Taille ÷ Größe (Ziel &lt; 0,5)</small></div>
   <div><b>${bauch.length > 1 ? `${bl.cm - bauch[0].cm > 0 ? '+' : ''}${r1(bl.cm - bauch[0].cm)} cm` : '–'}</b><small>${bauch.length > 1 ? 'seit ' + datumText(bauch[0].datum) : 'Verlauf ab 2. Messung'}</small></div></div>` : ''}
  <div class="grid2" style="margin-top:10px"><label>Umfang in cm<input id="bauchCm" type="number" inputmode="decimal" step="0.5" placeholder="z. B. 92"></label><label>Tag<input id="bauchDatum" type="date" value="${ERN.heute()}"></label></div>
  <button class="pri" style="width:100%;margin-top:10px" data-a="bauchEintragen">Messung eintragen</button>
  <details style="margin-top:8px"><summary class="klein">So misst du richtig</summary><ul class="klein" style="margin:6px 0 0;padding-left:20px"><li>Einmal pro Woche, morgens nüchtern, nach der Toilette.</li><li>Stehend, Maßband waagerecht auf Höhe des Bauchnabels, ohne einzuschnüren.</li><li>Locker ausatmen, Bauch nicht einziehen – dann ablesen.</li><li>Auf Wochentrends schauen: ±1 cm von Tag zu Tag sind normal.</li></ul></details>
  ${bauch.length > 1 ? `<details style="margin-top:6px"><summary class="klein">Alle Messungen</summary>${Z.bauch.map((x, i) => [x, i]).sort((a, b) => a[0].datum < b[0].datum ? 1 : -1).map(([x, i]) => `<div class="eintrag"><div class="t">${r1(x.cm)} cm<small>${datumText(x.datum)}</small></div><button class="klein danger" data-a="bauchWeg" data-v="${i}" aria-label="Löschen">✕</button></div>`).join('')}</details>` : ''}
 </div>`;
}
function bauchEintragen() {
 const cm = +String($('#bauchCm').value).replace(',', '.'), d = $('#bauchDatum').value || ERN.heute();
 if (!(cm > 40 && cm < 200)) { toast('Bitte den Umfang in Zentimetern eingeben.'); return; }
 const Z = S().ziele; Z.bauch = Z.bauch.filter(x => x.datum !== d); Z.bauch.push({datum:d, cm}); ERN.speichern();
 toast('Messung gespeichert.'); const y = scrollY; route(); scrollTo(0, y);
}
function vEinheit() {
 const e = ERN_ZIELE.einheit(); titel(`Einheit · ${e.min} Minuten`);
 U.haken ||= {};
 $('#main').innerHTML = `
 <p class="mute klein">${ERN_ZIELE.winter() ? '❄️' : '☀️'} ${esc(e.ort)}. Haken setzen, was du gemacht hast – Antippen einer Übung zeigt, worauf es ankommt.</p>
 ${e.bloecke.map((bl, bi) => `<div class="karte"><div class="zeile"><h2 class="weit" style="margin:0">${esc(bl.name)}</h2><span class="badge">${bl.min} Min.</span></div>
  ${bl.uebungen.map(u => { const k = bi + ':' + u.id, an = !!U.haken[k]; return `<div class="ueb ${an ? 'fertig' : ''}"><button class="haken" data-a="uebHaken" data-v="${k}" aria-pressed="${an}" aria-label="Erledigt">✓</button>
   <details class="weit"><summary><b>${esc(u.name)}</b> <span class="mute klein">${esc(u.dosis)}</span></summary><p class="klein" style="margin:4px 0 0">${esc(u.tipp)}</p></details></div>`; }).join('')}</div>`).join('')}
 <div class="karte"><div id="einheitStand" class="mute klein"></div>
  <label style="margin-top:8px">Dauer in Minuten<input id="einheitMin" type="number" inputmode="numeric" value="${e.min}"></label>
  <button class="pri" style="width:100%;margin-top:10px" data-a="einheitFertig">✓ Einheit erledigt</button>
  <p class="mute klein" style="margin-top:8px">Wird als Sport eingetragen und zählt dann statt des geplanten Frühsports im Tagesziel. ${S().ziele.einheiten.length % 4 === 3 ? '<b>Heute ist ein guter Tag für Tests</b> – am Ende kurz deine Werte messen.' : ''}</p></div>`;
 einheitFortschritt();
}
function einheitFortschritt() {
 const n = $('#main').querySelectorAll('.ueb').length, f = $('#main').querySelectorAll('.ueb.fertig').length, box = $('#einheitStand');
 if (box) box.textContent = `${f} von ${n} Übungen erledigt`;
}
function einheitFertig() {
 const e = ERN_ZIELE.einheit(), min = +$('#einheitMin').value || e.min, d = ERN.heute();
 const kcal = ERN.trainingKcal({met:5, min}, S().profil.gewicht);
 const gemacht = e.bloecke.flatMap((bl, bi) => bl.uebungen.filter(u => U.haken[bi + ':' + u.id]).map(u => u.name));
 ERN.sportEintragen(d, {name:'Trainingseinheit Handstand, Beweglichkeit, Kraft', text:gemacht.join(', '), kcal, posten:[{name:'Trainingseinheit', wert:min, einheit:'min', kcal}]});
 S().ziele.einheiten.push({datum:d, min, tagB:e.tagB, uebungen:gemacht}); ERN.speichern(); U.haken = {};
 toast(`Stark! ${kcal} kcal eingetragen.`); location.hash = '#/ziele';
}
function vZtest() {
 titel('Testergebnis erzählen');
 $('#main').innerHTML = `<div class="karte">
  <label>Was hast du geschafft?<textarea id="zieltext" rows="4" placeholder="z. B. Handstand an der Wand 35 Sekunden, Handballen noch 3 cm, 4 Klimmzüge">${esc(U.zielText || '')}</textarea></label>
  ${window.SpeechRecognition || window.webkitSpeechRecognition ? `<button class="klein" data-a="diktat" data-ziel="zieltext" style="margin-top:8px">🎤 Diktieren</button>` : ''}
  <p class="mute klein" style="margin:8px 0 0">Erkannt werden: ${Object.values(ERN_ZIELE.TESTS).map(t => esc(t.name)).join(' · ')}.</p></div>
 <div id="zielErgebnis"></div>`;
 zielTestZeigen();
}
function zielTestZeigen() {
 const box = $('#zielErgebnis'); if (!box) return;
 const l = U.zielErkannt = ERN_ZIELE.erkennen(U.zielText || '');
 box.innerHTML = !l.length ? `<div class="leer">Sobald du etwas schreibst, erscheinen hier die erkannten Werte.</div>`
  : `<div class="karte"><h2>Erkannt</h2>${l.map((x, i) => { const b = ERN_ZIELE.bester(x.id), neu = b == null || (ZT(x.id).hoch ? x.wert > b : x.wert < b);
   return `<div class="eintrag"><div class="t">${esc(x.name)}${neu ? ' <span class="badge">🎉 Bestwert</span>' : ''}<small>bisher bester: ${wertText(x.id, b)}</small></div>
   <input type="number" inputmode="decimal" step="any" style="width:76px" id="zt_${i}" value="${x.wert}"><span class="mute klein">${esc(x.einheit)}</span></div>`; }).join('')}
  <button class="pri" style="width:100%;margin-top:12px" data-a="zielTestEintragen">✓ Eintragen</button></div>`;
}
function zielTestEintragen() {
 const d = ERN.heute(), vorher = ERN_ZIELE.ZIELE.map(z => ERN_ZIELE.stufe(z));
 U.zielErkannt.forEach((x, i) => { const v = +String($('#zt_' + i).value).replace(',', '.'); if (v >= 0 && $('#zt_' + i).value !== '') ERN_ZIELE.testEintragen(x.id, v, d); });
 ERN.speichern(); U.zielText = '';
 const auf = ERN_ZIELE.ZIELE.filter((z, i) => ERN_ZIELE.stufe(z) > vorher[i]);
 toast(auf.length ? `🎉 Nächste Stufe: ${auf.map(z => z.name).join(', ')}!` : 'Testwerte gespeichert.'); location.hash = '#/ziele';
}

/* ---------- Wochenplan ---------- */
function slotHtml(d, mz, kompakt) {
 const s_ = ERN.slot(d, mz), r = s_ && ERN.rezept(s_.rezeptId);
 if (!r) return `<div class="eintrag"><div class="t"><span class="mute">${esc(MZ(mz))}: –</span></div><button class="klein" data-a="planWahl" data-d="${d}" data-m="${mz}">＋</button></div>`;
 const nw = ERN.naehrwerte(r, s_.auswahl, s_.extras), vt = ERN.variantenText(r, s_.auswahl, s_.extras);
 return `<div class="eintrag"><div class="t">${s_.gegessen ? '✓ ' : ''}<a href="#/r/${encodeURIComponent(r.id)}" data-a="planOeffnen" data-d="${d}" data-m="${mz}" style="color:inherit;font-weight:600">${esc(r.name)}</a>
  <small>${esc(MZ(mz))} · ${r0(nw.kcal)} kcal · ${r0(nw.p)} g Eiweiß${!kompakt && vt ? ' · ' + esc(vt) : ''}</small></div>
  ${d === ERN.heute() && !s_.gegessen ? `<button class="klein pri" data-a="planGegessen" data-d="${d}" data-m="${mz}" aria-label="Gegessen">✓</button>` : ''}
  ${kompakt ? '' : `<button class="klein" data-a="planWahl" data-d="${d}" data-m="${mz}" aria-label="Ändern">✎</button>`}</div>`;
}
function heutePlanHtml(kompakt) {
 const d = ERN.heute(); if (!ERN.PLAN_MZ.some(mz => ERN.slot(d, mz))) return '';
 return `<div class="karte"><div class="zeile"><h2 class="weit" style="margin:0">📅 Heute geplant</h2><a class="klein" href="#/woche" style="color:var(--acc);font-weight:600">Woche</a></div>${ERN.PLAN_MZ.map(mz => slotHtml(d, mz, kompakt)).join('')}</div>`;
}
function vWoche() {
 titel('Wochenplan');
 const start = ERN.wochenStart(new Date(), U.woche), tage = ERN.wochenTage(start), h = ERN.heute();
 const kw = t => new Date(t + 'T12:00').toLocaleDateString('de-DE', {day:'numeric', month:'short'});
 // Gerichte mit Meal-Prep-Weg, die mehrfach geplant sind
 const anzahl = {}; tage.filter(d => d >= h).forEach(d => ERN.PLAN_MZ.forEach(mz => { const s_ = ERN.slot(d, mz); if (s_ && !s_.gegessen) anzahl[s_.rezeptId] = (anzahl[s_.rezeptId] || 0) + 1; }));
 const prep = Object.entries(anzahl).map(([id, n]) => ({r:ERN.rezept(id), n})).filter(x => x.r && x.n >= 2 && x.r.wege.some(w => w.mal));
 $('#main').innerHTML = `
 <div class="zeile" style="margin:6px 0 10px"><button class="klein" data-a="woche" data-v="-1" aria-label="Woche zurück">◀</button><h2 class="weit" style="margin:0;text-align:center">${kw(tage[0])} – ${kw(tage[6])}</h2><button class="klein" data-a="woche" data-v="1" aria-label="Woche vor">▶</button></div>
 <div class="zeile" style="margin-bottom:12px"><button class="pri weit" data-a="planFuellen">🎲 Leere Tage füllen</button><a href="#/einkauf" class="klein" style="display:inline-flex;align-items:center;min-height:44px;padding:0 14px;border:1px solid var(--line);border-radius:10px;background:var(--btn);color:inherit;text-decoration:none">🛒 Einkaufsliste</a></div>
 ${prep.length ? `<div class="hinweis gut" style="margin-bottom:12px">📦 Meal-Prep lohnt sich: ${prep.map(x => `<a href="#/r/${encodeURIComponent(x.r.id)}">${esc(x.r.name)}</a> ${x.n}×`).join(', ')} – am besten in einem Rutsch vorbereiten (Rezept → Weg „Meal-Prep“).</div>` : ''}
 ${tage.map(d => { const z = ERN.ziele(d), nw = ERN.planNaehrwerte(d), leer_ = !ERN.PLAN_MZ.some(mz => ERN.slot(d, mz));
  return `<div class="karte" ${d === h ? 'style="border-color:var(--acc)"' : ''}><div class="zeile"><h2 class="weit" style="margin:0">${datumText(d)}${d === h ? '' : ''}</h2>${z.training.length ? '<span class="badge">🏋️ Training</span>' : ''}${leer_ ? '' : `<button class="klein link" data-a="tagLeeren" data-d="${d}">leeren</button>`}</div>
   ${ERN.PLAN_MZ.map(mz => slotHtml(d, mz)).join('')}
   ${leer_ ? '' : `<p class="klein mute" style="margin:8px 0 0">Geplant: <b>${r0(nw.kcal)}</b> / ${z.kcal} kcal · <b>${r0(nw.p)}</b> / ${z.p} g Eiweiß${z.kcal - nw.kcal > 250 ? ` · noch ${r0(z.kcal - nw.kcal)} kcal Spielraum${z.training.length ? ' (Trainingstag: gern mehr Reis, Obst, Haferflocken)' : ''}` : ''}</p>`}</div>`; }).join('')}`;
}
function planWahlDlg(d, mz) {
 const l = S().rezepte.filter(r => r.mahlzeit === mz || (mz !== 'fruehstueck' && ['mittag','abend'].includes(r.mahlzeit)));
 const akt = ERN.slot(d, mz);
 dialog(`<h2>${esc(MZ(mz))} · ${datumText(d)}</h2>
  ${l.map(r => { const nw = ERN.naehrwerte(r); return `<button type="button" data-a="planSetzen" data-d="${d}" data-m="${mz}" data-v="${esc(r.id)}" style="justify-content:space-between;text-align:left;${akt && akt.rezeptId === r.id ? 'border-color:var(--acc)' : ''}"><span>${esc(r.name)}</span><span class="mute klein">${r0(nw.kcal)} kcal</span></button>`; }).join('')}
  <div class="knoepfe">${akt ? `<button type="button" class="danger" data-a="planLeeren" data-d="${d}" data-m="${mz}">Entfernen</button>` : ''}<button value="ab">Schließen</button></div>`, () => {});
}

/* ---------- Einkaufsliste ---------- */
function vEinkauf() {
 titel('Einkaufsliste');
 const start = ERN.wochenStart(new Date(), U.woche), h = ERN.heute();
 const tage = ERN.wochenTage(start).filter(d => d >= h), key = start + ':';
 const l = ERN.einkaufsliste(tage), ab = S().einkauf.abgehakt;
 const zeile = (id, text, menge) => `<label class="check eintrag" style="font-size:16px"><input type="checkbox" data-a="abhaken" data-v="${esc(key + id)}" ${ab[key + id] ? 'checked' : ''}><span class="t" style="${ab[key + id] ? 'text-decoration:line-through;color:var(--mute)' : ''}">${esc(text)}${menge ? `<small>${esc(menge)}</small>` : ''}</span></label>`;
 $('#kopf').innerHTML = `<button class="klein" data-a="einkaufTeilen">Teilen</button>`;
 $('#main').innerHTML = `
 <p class="mute klein">Für alle geplanten Mahlzeiten ${tage.length < 7 ? 'ab heute' : 'der Woche'} (${tage.length ? datumText(tage[0]) + ' – ' + datumText(tage[tage.length - 1]) : 'keine Tage mehr'}). Plan ändern unter „Woche“.</p>
 ${!l.gruppen.length && !l.fertig.length ? '<div class="leer">Noch nichts geplant. Im Wochenplan „Leere Tage füllen“ antippen.</div>' : ''}
 ${l.gruppen.map(g => `<div class="karte"><h2>${esc(g.name)}</h2>${g.posten.map(p => zeile(p.id, p.name, ERN.einkaufsMenge(p))).join('')}</div>`).join('')}
 ${l.fertig.length ? `<div class="karte"><h2>Fertig kaufen</h2>${l.fertig.map(x => zeile('r_' + x.rezept.id, x.rezept.name, x.n + '×')).join('')}</div>` : ''}
 <div class="karte"><h2>Sonstiges</h2>${S().einkauf.extra.map(x => `<div class="zeile">${zeile('x_' + x.id, x.text, '').replace('class="check eintrag"', 'class="check eintrag weit"')}<button class="klein danger" data-a="einkaufWeg" data-v="${esc(x.id)}" aria-label="Entfernen">✕</button></div>`).join('')}
  <form id="einkaufPlus" class="zeile" style="margin-top:8px"><input class="weit" name="t" placeholder="z. B. Spülmittel" required><button class="klein">＋</button></form></div>`;
 $('#einkaufPlus').onsubmit = e => { e.preventDefault(); const t = new FormData(e.target).get('t').trim(); if (t) { S().einkauf.extra.push({id:ERN.uid(), text:t}); ERN.speichern(); route(); } };
}
async function einkaufTeilen() {
 const start = ERN.wochenStart(new Date(), U.woche), tage = ERN.wochenTage(start).filter(d => d >= ERN.heute()), key = start + ':';
 const l = ERN.einkaufsliste(tage), ab = S().einkauf.abgehakt;
 let t = 'Einkaufsliste\n';
 l.gruppen.forEach(g => { const p = g.posten.filter(x => !ab[key + x.id]); if (p.length) t += `\n${g.name}\n` + p.map(x => `- ${x.name}${ERN.einkaufsMenge(x) ? ': ' + ERN.einkaufsMenge(x) : ''}`).join('\n') + '\n'; });
 if (l.fertig.length) t += '\nFertig kaufen\n' + l.fertig.map(x => `- ${x.rezept.name} ${x.n}×`).join('\n') + '\n';
 const ex = S().einkauf.extra.filter(x => !ab[key + 'x_' + x.id]); if (ex.length) t += '\nSonstiges\n' + ex.map(x => '- ' + x.text).join('\n') + '\n';
 try { if (navigator.share) { await navigator.share({text:t}); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
 try { await navigator.clipboard.writeText(t); toast('Liste kopiert.'); } catch (e) { toast('Teilen ist hier nicht möglich.'); }
}

/* ---------- Sicherung ---------- */
async function sichern() {
 const name = `Essen ${ERN.heute()}.essen.json`, data = ERN.exportieren(), type = 'application/json';
 let file = null; try { file = new File([data], name, {type}); } catch (e) {}
 if (file && navigator.canShare && navigator.canShare({files:[file]})) {
  try { await navigator.share({files:[file]}); toast('Gesichert.'); route(); return; } catch (e) { if (e && e.name === 'AbortError') return; }
 }
 const a = document.createElement('a'), u = URL.createObjectURL(new Blob([data], {type}));
 a.href = u; a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 5000);
 toast(`„${name}“ gespeichert.`); route();
}
$('#datei').onchange = async e => {
 const f = e.target.files[0]; e.target.value = ''; if (!f) return;
 try { ERN.importieren(await f.text()); toast('Sicherung geladen.'); route(); } catch (err) { toast(err.message || 'Die Datei ließ sich nicht lesen.'); }
};

/* ---------- Klicks ---------- */
document.addEventListener('click', e => {
 const b = e.target.closest('[data-a]'); if (!b || b.tagName === 'SELECT') return;
 const a = b.dataset.a, v = b.dataset.v, L = S().lage, r = b.dataset.id && ERN.rezept(b.dataset.id);
 const nochmal = () => { const y = window.scrollY; route(); window.scrollTo(0, y); };
 switch (a) {
  case 'ort': L.ort = v; L.geraete = null; ERN.speichern(); nochmal(); break;
  case 'zeit': L.zeit = +v; ERN.speichern(); nochmal(); break;
  case 'geraet': { const g = new Set(ERN.verfuegbareGeraete(L)); g.has(v) ? g.delete(v) : g.add(v); L.geraete = [...g]; ERN.speichern(); nochmal(); break; }
  case 'geraeteStd': L.geraete = null; ERN.speichern(); nochmal(); break;
  case 'mahlzeit': U.mahlzeit = v; nochmal(); break;
  case 'woche': U.woche += +v; nochmal(); break;
  case 'planFuellen': ERN.planFuellen(ERN.wochenTage(ERN.wochenStart(new Date(), U.woche)).filter(d => d >= ERN.heute())); toast('Plan gefüllt – einzelne Mahlzeiten mit ✎ ändern.'); nochmal(); break;
  case 'planWahl': planWahlDlg(b.dataset.d, b.dataset.m); break;
  case 'planSetzen': { const rz = ERN.rezept(v); ERN.planSetzen(b.dataset.d, b.dataset.m, ERN.planEintrag(rz, false)); $('#dlg').close(); nochmal(); break; }
  case 'planLeeren': ERN.planSetzen(b.dataset.d, b.dataset.m, null); $('#dlg').close(); nochmal(); break;
  case 'tagLeeren': if (confirm('Alle Mahlzeiten dieses Tages aus dem Plan nehmen?')) { ERN.PLAN_MZ.forEach(mz => ERN.planSetzen(b.dataset.d, mz, null)); nochmal(); } break;
  case 'planOeffnen': { const s_ = ERN.slot(b.dataset.d, b.dataset.m); if (s_) { U.auswahl[s_.rezeptId] = s_.auswahl; U.extra[s_.rezeptId] = s_.extras || []; } break; }
  case 'planGegessen': { const s_ = ERN.slot(b.dataset.d, b.dataset.m), rz = s_ && ERN.rezept(s_.rezeptId); if (!rz) break;
   ERN.gegessen(b.dataset.d, rz, s_.auswahl, (rz.wege.find(w => w.vorbereitet) || rz.wege[0] || {}).id, b.dataset.m, 1, s_.extras || []);
   s_.gegessen = true; ERN.speichern(); toast('Eingetragen.'); nochmal(); break; }
  case 'abhaken': { const ab = S().einkauf.abgehakt; b.checked ? ab[v] = true : delete ab[v]; ERN.speichern(); nochmal(); break; }
  case 'einkaufWeg': S().einkauf.extra = S().einkauf.extra.filter(x => x.id !== v); ERN.speichern(); nochmal(); break;
  case 'einkaufTeilen': einkaufTeilen(); break;
  case 'textEintragen': textEintragen(); break;
  case 'uebHaken': { const h = U.haken ||= {}; h[v] = !h[v]; b.setAttribute('aria-pressed', h[v]); b.closest('.ueb').classList.toggle('fertig', h[v]); einheitFortschritt(); break; }
  case 'einheitFertig': einheitFertig(); break;
  case 'zielTestEintragen': zielTestEintragen(); break;
  case 'bauchEintragen': bauchEintragen(); break;
  case 'bauchWeg': if (confirm('Diese Messung löschen?')) { S().ziele.bauch.splice(+v, 1); ERN.speichern(); nochmal(); } break;
  case 'testWeg': if (confirm('Diesen Testwert löschen?')) { S().ziele.tests[b.dataset.t].splice(+v, 1); ERN.speichern(); nochmal(); } break;
  case 'sportEintragen': sportEintragen(); break;
  case 'sportWeg': if (confirm('Diesen Sport-Eintrag löschen?')) { ERN.sportAustragen(U.datum, v); nochmal(); } break;
  case 'postenWeg': case 'postenZurueck': { const ed = U.edits[b.dataset.typ]; (ed[b.dataset.sig] ||= {}).weg = a === 'postenWeg'; ergebnisNeu(b.dataset.typ); break; }
  case 'mengeMinus': case 'mengePlus': {
   const typ = b.dataset.typ, p = (typ === 'essen' ? U.schaetzung : U.sportErgebnis).posten.find(x => x.sig === b.dataset.sig); if (!p) break;
   const st = schritt(typ, p), w = Math.max(0, Math.round((p.wert + (a === 'mengePlus' ? st : -st)) * 100) / 100);
   (U.edits[typ][p.sig] ||= {}).wert = w; ergebnisNeu(typ); break; }
  case 'diktat': { const SR = window.SpeechRecognition || window.webkitSpeechRecognition; const rec = new SR(); rec.lang = 'de-DE'; rec.interimResults = false;
   const z_ = b.dataset.ziel || 'freitext', feld = {sporttext:'sportText', zieltext:'zielText', freitext:'text'}[z_];
   b.textContent = '🎤 Ich höre zu …'; rec.onresult = ev => { U[feld] = (U[feld] ? U[feld].trim() + ', ' : '') + ev.results[0][0].transcript; $('#' + z_).value = U[feld]; ({sporttext:sportZeigen, zieltext:zielTestZeigen, freitext:schaetzungZeigen})[z_](); };
   rec.onend = () => { b.textContent = '🎤 Diktieren'; }; rec.onerror = () => toast('Diktieren ging nicht – das 🎤 auf der Tastatur funktioniert immer.'); rec.start(); break; }
  case 'rFilter': U.rFilter = v; nochmal(); break;
  case 'kueche': U.kueche = U.kueche === v ? null : v; nochmal(); break;
  case 'restEintragen': { const k = ERN_RESTAURANT.kuechen.find(x => x.id === b.dataset.k); restDlg(k, k.gut[+v]); break; }
  case 'extra': { const l = extrasVon(r), i = l.indexOf(v); i < 0 ? l.push(v) : l.splice(i, 1); U.extra[r.id] = l; nochmal(); break; }
  case 'trTag': { const t = S().profil.training[+b.dataset.i]; t.tage ||= []; const i = t.tage.indexOf(+v); i < 0 ? t.tage.push(+v) : t.tage.splice(i, 1); ERN.speichern(); nochmal(); break; }
  case 'trPlus': S().profil.training.push({id:ERN.uid(), name:'Training', tage:[], proWoche:1, min:30, met:4.5}); ERN.speichern(); nochmal(); break;
  case 'trDel': if (confirm('Dieses Training entfernen?')) { S().profil.training.splice(+v, 1); ERN.speichern(); nochmal(); } break;
  case 'option': U.auswahl[r.id] = {...ERN.auswahlVon(r, U.auswahl[r.id]), [b.dataset.b]:v}; nochmal(); break;
  case 'ueberrasch': U.auswahl[r.id] = ERN.ueberrasch(r, U.auswahl[r.id]); nochmal(); break;
  case 'standard': U.auswahl[r.id] = ERN.standardAuswahl(r); nochmal(); break;
  case 'weg': U.weg[r.id] = v; nochmal(); break;
  case 'gegessenDlg': gegessenDlg(r); break;
  case 'notizDlg': notizDlg(r); break;
  case 'freiDlg': freiDlg(); break;
  case 'stern': U.sterne = +v; b.parentElement.querySelectorAll('button').forEach((x, i) => x.classList.toggle('an', i < U.sterne)); break;
  case 'notizErledigt': { const n = r.merkzettel.find(x => x.id === b.dataset.n); n.offen = false; ERN.speichern(); nochmal(); break; }
  case 'uebernehmen': U.edit = null; U.editNotizen = [b.dataset.n]; U.editGrund = ''; location.hash = '#/e/' + encodeURIComponent(r.id); break;
  case 'rezeptMenue': dialog(`<h2>${esc(r.name)}</h2>
    <button type="button" data-a="bearbeiten" data-id="${esc(r.id)}">✎ Bearbeiten</button>
    <button type="button" data-a="kopie" data-id="${esc(r.id)}">⧉ Als neues Rezept kopieren</button>
    <button type="button" data-a="verlauf" data-id="${esc(r.id)}">🕘 Verlauf, Bewertungen, Notizen</button>
    <button type="button" class="danger" data-a="rezeptLoeschen" data-id="${esc(r.id)}">Löschen</button>
    <div class="knoepfe"><button value="ab">Schließen</button></div>`, () => {}); break;
  case 'bearbeiten': $('#dlg').close(); U.edit = null; U.editNotizen = []; U.editGrund = ''; location.hash = '#/e/' + encodeURIComponent(r.id); break;
  case 'verlauf': $('#dlg').close(); location.hash = '#/v/' + encodeURIComponent(r.id); break;
  case 'kopie': { $('#dlg').close(); const c = ERN.clone(r); c.id = 'r_' + ERN.uid(); c.name = r.name + ' (Kopie)'; delete c.planB;
   ['versionen','merkzettel','bewertungen','letzteAuswahl'].forEach(k => delete c[k]); U.edit = c; U.editNeu = true; U.editNotizen = []; location.hash = '#/e/' + c.id; break; }
  case 'rezeptLoeschen': if (confirm(`„${r.name}“ wirklich löschen?`)) { $('#dlg').close(); ERN.rezeptLoeschen(r.id); location.hash = '#/rezepte'; } break;
  case 'neuesRezept': U.edit = null; U.editNotizen = []; U.editGrund = ''; location.hash = '#/e/r_' + ERN.uid(); break;
  case 'versionZurueck': if (confirm('Diese Fassung wiederherstellen? Die aktuelle bleibt im Verlauf.')) { ERN.versionZurueck(r, +v); toast('Wiederhergestellt.'); location.hash = '#/r/' + encodeURIComponent(r.id); } break;
  case 'tag': { const d = new Date(U.datum + 'T12:00'); d.setDate(d.getDate() + +v); U.datum = ERN.heute(d); nochmal(); break; }
  case 'austragen': ERN.austragen(U.datum, v); nochmal(); break;
  case 'ortGeraet': { const l = S().orte[b.dataset.o] ||= []; const i = l.indexOf(v); i < 0 ? l.push(v) : l.splice(i, 1); ERN.speichern(); nochmal(); break; }
  case 'sichern': sichern(); break;
  case 'laden': $('#datei').click(); break;
  case 'reset': if (confirm('Wirklich alles löschen: Protokoll, Notizen und eigene Rezepte? Vorher am besten sichern.')) { ERN.zuruecksetzen(); toast('Zurückgesetzt.'); location.hash = '#/jetzt'; route(); } break;
  case 'neueZutat': location.hash = '#/z/_neu'; break;
  case 'einheitPlus': $('#einh').insertAdjacentHTML('beforeend', `<div class="grid2" style="margin-bottom:6px"><input name="en" placeholder="z. B. EL"><input name="eg" type="number" inputmode="decimal" placeholder="Gramm"></div>`); break;
  case 'zutatLoeschen': {
   const id = b.dataset.id, benutzt = S().rezepte.filter(x => JSON.stringify([x.basis, x.bausteine]).includes(`"z":"${id}"`));
   if (benutzt.length) { toast('Wird noch verwendet in: ' + benutzt.map(x => x.name).join(', ')); break; }
   if (confirm('Zutat löschen?')) { S().zutaten = S().zutaten.filter(z => z.id !== id); ERN.speichern(); location.hash = '#/zutaten'; } break; }
  // Editor
  case 'edZut': pfad(b.dataset.p).push({z:'magerquark', m:100, u:'g'}); nochmal(); break;
  case 'edDel': pfad(b.dataset.p).splice(+b.dataset.i, 1); { const bs = U.edit.bausteine; bs.forEach(x => { if (!x.optionen.some(o => o.id === x.standard)) x.standard = x.optionen[0] && x.optionen[0].id; }); } nochmal(); break;
  case 'edStd': U.edit.bausteine[+b.dataset.b].standard = v; nochmal(); break;
  case 'edOpt': { const bs = U.edit.bausteine[+b.dataset.b]; bs.optionen.push({id:'o_' + ERN.uid(), name:'Neue Möglichkeit', zutaten:[]}); if (!bs.standard) bs.standard = bs.optionen[0].id; nochmal(); break; }
  case 'edBst': { const o = {id:'o_' + ERN.uid(), name:'Möglichkeit 1', zutaten:[]}; U.edit.bausteine.push({id:'b_' + ERN.uid(), name:'Neuer Baustein', standard:o.id, optionen:[o]}); nochmal(); break; }
  case 'edWeg': U.edit.wege.push(NEUER_WEG()); nochmal(); break;
  case 'edListe': { const l = pfad(b.dataset.p), i = l.indexOf(v); i < 0 ? l.push(v) : l.splice(i, 1); b.setAttribute('aria-pressed', i < 0); break; }
  case 'edAbbruch': U.edit = null; U.editNotizen = []; history.back(); break;
  case 'edSpeichern': {
   const E = U.edit;
   if (!E.name.trim()) { toast('Bitte einen Namen eingeben.'); break; }
   if (!E.wege.length) { toast('Mindestens einen Zubereitungsweg anlegen.'); break; }
   E.portionen = Math.max(1, +E.portionen || 1);
   E.wege.forEach(w => { w.zeit = +w.zeit || 0; w.aktiv = +w.aktiv || 0; if (+w.mal > 0) w.mal = +w.mal; else delete w.mal; if (!w.vorbereitet) { delete w.vorbereitet; delete w.vorbereitung; } if (!w.hinweis) delete w.hinweis; });
   ERN.rezeptAendern(E, $('#edGrund').value.trim() || 'Geändert', U.editNotizen);
   const id = E.id; U.edit = null; U.editNotizen = []; U.editGrund = '';
   toast('Gespeichert.'); location.replace('#/r/' + encodeURIComponent(id)); break; }
 }
});
document.addEventListener('change', e => {
 const t = e.target;
 if (t.dataset.a === 'mult') { U.mult[t.dataset.id + ':' + t.dataset.w] = +t.value; const y = scrollY; route(); scrollTo(0, y); return; }
 if (t.dataset.tr) { const [i, k] = t.dataset.tr.split('.'); S().profil.training[+i][k] = k === 'name' ? t.value : +t.value; ERN.speichern(); const y = scrollY; route(); scrollTo(0, y); return; }
 if (t.dataset.p && (S().profil[t.dataset.p] !== undefined || t.dataset.p === 'neuProWoche')) {
  S().profil[t.dataset.p] = t.dataset.p === 'geschlecht' ? t.value : +t.value; ERN.speichern(); const y = scrollY; route(); scrollTo(0, y); return; }
 if (t.dataset.f && U.edit) {
  // Zutat gewechselt: Einheit muss zur neuen Zutat passen, daher neu zeichnen.
  if (/\.z$/.test(t.dataset.f)) { setzen(t.dataset.f, t.value); const e2 = pfad(t.dataset.f.replace(/\.z$/, '')); if (!ERN.einheiten(ERN.zutat(t.value)).includes(e2.u)) e2.u = 'g'; const y = scrollY; route(); scrollTo(0, y); }
  else if (/vorbereitet$/.test(t.dataset.f)) { setzen(t.dataset.f, t.checked); const y = scrollY; route(); scrollTo(0, y); }
 }
});
document.addEventListener('input', e => {
 const t = e.target, f = t.dataset.f; if (!f || !U.edit || /\.z$|vorbereitet$/.test(f)) return;
 let v = t.value;
 if (/\.schritte$/.test(f)) v = v.split('\n').map(s => s.trim()).filter(Boolean);
 else if (/\.m$|portionen$/.test(f)) v = +v.replace(',', '.') || 0;
 setzen(f, v);
 const box = $('#edNw'); if (box) box.innerHTML = nwKacheln(ERN.teilen(ERN.summe(editZutaten()), Math.max(1, +U.edit.portionen || 1)));
});
document.addEventListener('input', e => {
 if (e.target.id === 'edGrund') U.editGrund = e.target.value;
 if (e.target.id === 'freitext') { U.text = e.target.value; clearTimeout(U.tt); U.tt = setTimeout(schaetzungZeigen, 250); }
 if (e.target.id === 'textMz') U.textMz = e.target.value;
 if (e.target.id === 'sporttext') { U.sportText = e.target.value; clearTimeout(U.tt); U.tt = setTimeout(sportZeigen, 250); }
 if (e.target.id === 'sportDatum') U.sportDatum = e.target.value;
 if (e.target.id === 'zieltext') { U.zielText = e.target.value; clearTimeout(U.tt); U.tt = setTimeout(zielTestZeigen, 250); }
 if (e.target.id === 'textDatum') U.textDatum = e.target.value;
});

function ergebnisNeu(typ) { const y = scrollY; typ === 'essen' ? schaetzungZeigen() : sportZeigen(); scrollTo(0, y); }
document.addEventListener('change', e => {
 const t = e.target; if (!t.dataset.menge) return;
 const v = +String(t.value).replace(',', '.'); if (!(v >= 0)) return;
 (U.edits[t.dataset.menge][t.dataset.sig] ||= {}).wert = v; ergebnisNeu(t.dataset.menge);
});
// Wischen nach links entfernt einen Posten
let W = null;
document.addEventListener('touchstart', e => { const w = e.target.closest('.wisch'); if (!w || e.target.closest('input,button')) return;
 W = {w, x:e.touches[0].clientX, y:e.touches[0].clientY, dx:0, aktiv:false}; }, {passive:true});
document.addEventListener('touchmove', e => { if (!W) return; const dx = e.touches[0].clientX - W.x, dy = e.touches[0].clientY - W.y;
 if (!W.aktiv && Math.abs(dy) > Math.abs(dx)) { W = null; return; }
 if (Math.abs(dx) > 8) W.aktiv = true;
 W.dx = Math.min(0, dx); W.w.querySelector('.wisch-inhalt').style.transform = `translateX(${W.dx}px)`; }, {passive:true});
document.addEventListener('touchend', () => { if (!W) return; const {w, dx} = W; W = null; const inh = w.querySelector('.wisch-inhalt');
 if (dx < -90) { inh.style.transition = 'transform .15s'; inh.style.transform = 'translateX(-110%)';
  setTimeout(() => { (U.edits[w.dataset.typ][w.dataset.sig] ||= {}).weg = true; ergebnisNeu(w.dataset.typ); }, 150); }
 else { inh.style.transition = 'transform .15s'; inh.style.transform = ''; setTimeout(() => inh.style.transition = '', 160); } });

route();
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('../sw.js').catch(() => {});
