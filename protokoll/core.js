/* Gemeinsamer Kern – AUTOMATISCH ERZEUGT aus protokoll/index.html mit tools/kern.js.
   Nicht von Hand ändern: Änderungen gehören in die Desktop-Datei, danach Kern neu erzeugen.
   Genutzt von der Handy-Ansicht (mobil.html). */
'use strict';
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const escRe=s=>String(s).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const uid=p=>(p||'x')+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const pad=n=>String(n).padStart(2,'0');
const iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const fromIso=s=>{ if(!s||!/^\d{4}-\d\d-\d\d$/.test(s)) return null; const [y,m,d]=s.split('-').map(Number); return new Date(y,m-1,d); };
const addD=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
const today=()=>{ const d=new Date(); return new Date(d.getFullYear(),d.getMonth(),d.getDate()); };
const WDN=['So','Mo','Di','Mi','Do','Fr','Sa'];
function fmtD(s,long){ const d=fromIso(s); if(!d) return ''; const y=d.getFullYear(); return `${pad(d.getDate())}.${pad(d.getMonth()+1)}.${long?y:(y!==today().getFullYear()?String(y).slice(2):'')}`; }
function hue(s){ let h=0; for(const ch of String(s).toLowerCase()) h=(h*31+ch.codePointAt(0))>>>0; return h%360; }
function ini(n){ const w=String(n).replace(/^(Hr\.|Fr\.|Herrn?|Frau|Dr\.)\s+/i,'').split(/[\s-]+/).filter(Boolean); return ((w[0]||'?')[0]+(w.length>1?w[w.length-1][0]:'')).toUpperCase(); }
const NCOL=['#ffe970','#ffc7d6','#bfe1ff','#c9efb4','#ffd49e'];
const KV={db:null,mem:new Map(),mode:'mem',
  async open(){
    try{ if(!window.indexedDB) throw 0; this.db=await new Promise((res,rej)=>{ const r=indexedDB.open('protokollboard',1); r.onupgradeneeded=()=>r.result.createObjectStore('kv'); r.onsuccess=()=>res(r.result); r.onerror=()=>rej(r.error); r.onblocked=()=>rej(new Error('blocked')); }); this.mode='idb'; }
    catch(e){ try{ localStorage.setItem('pb:t','1'); localStorage.removeItem('pb:t'); this.mode='ls'; }catch(_){ this.mode='mem'; } }
  },
  get(k){
    if(this.mode==='idb') return new Promise((res,rej)=>{ const r=this.db.transaction('kv').objectStore('kv').get(k); r.onsuccess=()=>res(r.result??null); r.onerror=()=>rej(r.error); });
    if(this.mode==='ls'){ try{ const v=localStorage.getItem(k); return Promise.resolve(v==null?null:JSON.parse(v)); }catch(e){ return Promise.resolve(null); } }
    return Promise.resolve(this.mem.get(k)??null);
  },
  set(k,v){
    if(this.mode==='idb') return new Promise((res,rej)=>{ let t; try{ t=this.db.transaction('kv','readwrite',{durability:'strict'}); }catch(e){ t=this.db.transaction('kv','readwrite'); } const st=t.objectStore('kv'); v==null?st.delete(k):st.put(v,k); t.oncomplete=()=>res(); t.onerror=()=>rej(t.error); t.onabort=()=>rej(t.error); });
    if(this.mode==='ls'){ try{ v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v)); return Promise.resolve(); }catch(e){ return Promise.reject(e); } }
    v==null?this.mem.delete(k):this.mem.set(k,v); return Promise.resolve();
  }
};
const pref=(k,v)=>{ try{ if(v===undefined){ const s=localStorage.getItem('pb:p:'+k); return s==null?null:JSON.parse(s); } localStorage.setItem('pb:p:'+k,JSON.stringify(v)); }catch(e){ return null; } };
let W=null;
let B=null;
function withB(s,fn){ const k=B; B=s; try{ return fn(); } finally{ B=k; } }
const serById=id=>W.series.find(s=>s.id===id);
const serByCard=id=>W.series.find(s=>s.cards[id]);
const serByNote=id=>W.series.find(s=>s.notes.some(n=>n.id===id));
const serByRub=id=>W.series.find(s=>s.rubrics[id]);
const serOf=el=>{ const x=el&&el.closest&&el.closest('.ser'); return x?serById(x.dataset.sid):null; };
function blank(title){
  const rs=['Allgemeines','Planung','Ausführung','Sonstiges'].map(n=>({id:uid('r'),name:n,cards:[]}));
  const rubrics={}; rs.forEach(r=>rubrics[r.id]=r);
  const b={v:1,id:uid('b'),title:title||'Neue Besprechungsreihe',date:iso(today()),turnus:7,people:[],notes:[],cols:rs.map(r=>[r.id]),rubrics,cards:{},history:[],head:{},folded:false};
  if(W) colsFor(b,W.nc); return b;
}
function migrateW(w){
  w.v=2; w.id=w.id||uid('p'); w.name=w.name||''; w.series=(w.series||[]).filter(Boolean).map(migrate); if(!w.series.length) w.series.push(migrate(blank()));
  w.nc=w.nc===2||w.nc===3||w.nc===4?w.nc:w.series[0].cols.length; return w;
}
function migrate(b){
  b.v=1; b.id=b.id||uid('b'); b.people=b.people||[]; b.notes=b.notes||[]; b.cards=b.cards||{}; b.rubrics=b.rubrics||{}; b.history=b.history||[]; b.turnus=b.turnus||7; b.head=b.head||{}; b.folded=!!b.folded;
  const n=b.cols&&(b.cols.length===2||b.cols.length===3)?b.cols.length:4;
  b.cols=(b.cols||[]).slice(0,n); while(b.cols.length<n) b.cols.push([]);
  b.cols=reconcile(b.cols,b.rubrics,null);
  b.people.forEach(p=>{ p.id=p.id||uid('p'); });
  ensureIds(b);
  return b;
}
function reconcile(cols,rubrics,ref){
  const seen=new Set(); cols=cols.map(c=>c.filter(id=>rubrics[id]&&!seen.has(id)&&seen.add(id)));
  const where=new Map(); (ref||[]).forEach((c,ci)=>c.forEach(id=>where.set(id,ci)));
  Object.keys(rubrics).forEach(id=>{ if(!seen.has(id)){ const ci=Math.min(where.has(id)?where.get(id):cols.length-1,cols.length-1); cols[ci].push(id); seen.add(id); } });
  return cols;
}
function colsFor(s,n){
  if(s.cols.length===n) return;
  const alts=s.alts||{}; if(s.alt){ alts[s.alt.n]=s.alt.cols; delete s.alt; }
  const cur=s.cols, stored=alts[n]?alts[n].map(c=>c.slice()):null;
  let next;
  if(stored&&stored.length===n) next=reconcile(stored,s.rubrics,cur);
  else {
    // erste Umstellung: von der breitesten bekannten Anordnung ausgehen, die mehr Spalten hat
    const wider=Object.keys(alts).map(Number).filter(k=>k>n&&k!==cur.length&&alts[k].length===k).sort((a,b)=>b-a)[0];
    const base=cur.length>n?cur:wider?reconcile(alts[wider].map(c=>c.slice()),s.rubrics,cur):cur;
    if(n<base.length){ // Rubriken der wegfallenden Spalten auf die Spalten mit den wenigsten Karten verteilen
      next=base.slice(0,n).map(c=>c.slice()); const load=c=>c.reduce((t,id)=>t+1+(s.rubrics[id]?s.rubrics[id].cards.length:0),0);
      base.slice(n).flat().forEach(id=>{ let k=0; next.forEach((c,i)=>{ if(load(c)<load(next[k])) k=i; }); next[k].push(id); });
    } else { next=base.map(c=>c.slice()); while(next.length<n) next.push([]); }
  }
  alts[cur.length]=cur; s.alts=alts; s.cols=next;
}
const NC_OK=n=>n===2||n===3||n===4;
const allCards=()=>B.cols.flat().flatMap(rid=>(B.rubrics[rid]?B.rubrics[rid].cards:[]).map(id=>B.cards[id])).filter(Boolean);
const rubricOf=cid=>Object.values(B.rubrics).find(r=>r.cards.includes(cid));
const disp=p=>(p.short||p.name||'').trim();
function variants(p){
  const out=new Set(), add=s=>{ s=String(s||'').trim(); if(s.length>=2) out.add(s); };
  add(p.name); add(p.short);
  const core=String(p.name||'').replace(/^(Hr\.|Fr\.|Herrn?|Frau|Dr\.)\s+/i,'').trim(); add(core);
  const ws=core.split(/\s+/).filter(Boolean), firm=/\b(GmbH|AG|KG|mbH|GbR|e\.V\.|Amt|Stadt)\b/.test(core);
  if(!firm&&ws.length>=2){ const last=ws[ws.length-1]; ['Hr.','Herr','Herrn','Fr.','Frau'].forEach(x=>add(x+' '+last)); if(last.length>=3) add(last);
    const first=ws[0]; if(first.length>=3&&/^[A-ZÄÖÜ][\p{Ll}\-]+$/u.test(first)) add(first); } // Vorname allein („Yasemin“)
  else if(!firm&&ws.length===1&&/^(Hr\.|Fr\.|Herrn?|Frau)\s/i.test(p.name||'')) ['Hr.','Herr','Herrn','Fr.','Frau'].forEach(x=>add(x+' '+core));
  return [...out];
}
function allVariants(){ return B.people.flatMap(p=>variants(p).map(t=>({t,p}))).sort((a,b)=>b.t.length-a.t.length); }
function personByText(s){ s=String(s||'').trim().toLowerCase(); if(!s) return null; const v=allVariants().find(x=>x.t.toLowerCase()===s); return v?v.p:null; }
function learnOwner(o){
  o=String(o||'').trim(); if(!o||o.length<2||/[\/,;&]|\bund\b/.test(o)||personByText(o)) return;
  B.people.push({id:uid('p'),name:o,short:'',firm:'',att:false}); // automatisch erkannte Owner: „Weitere Beteiligte“
}
const ABBR=/^(Hr|Fr|Dr|Nr|ca|bzw|ggf|evtl|inkl|zzgl|z\.B|u\.a|d\.h|s\.o|s\.u|o\.ä|Str|Tel|vgl|usw|etc|Abs|Abschn|Kap|Pos|Prof|Dipl|Ing|Mio|Mrd|Tsd|lt|gem|bspw|max|min|ggü|Std|Min|Jan|Feb|Mrz|Apr|Jun|Jul|Aug|Sep|Sept|Okt|Nov|Dez|techn|kaufm|kfm|allg|bzgl|betr|gepl|vorauss|voraussichtl|erforderl|ehem|jew|entspr|insb|insbes|sog|ggfs|mtl|jährl|tägl|wöchentl|monatl|zzt|zz|Anl|Ang|Abt|Abtlg|Fa|Proj|Az|Mitarb|Pers|Verw|vorh|vorl|zw|zust|org|öffentl|priv|ca|Hrsg|Bd|St|u\.U|z\.T|z\.Zt|i\.d\.R|o\.g|u\.g|i\.A|i\.V|Fr)\.$/i;
const ABBR2=/^[a-zäöüß]{2,}(chn|tl|gl|fm|rl|lg|tlg|chtl)\.$/;
const SENT_START=/^(Der|Die|Das|Den|Dem|Ein|Eine|Es|Er|Sie|Wir|Man|Dazu|Danach|Daher|Außerdem|Zudem|Anschließend|Bis|Am|Im|Ab|Hierzu|Herrn?|Frau|Hr\.|Fr\.|Dr\.)(?![\p{L}])/u;
function sentences(t){
  const out=[];
  String(t).split(/\n+/).forEach(line=>{
    let start=0; const re=/[.!?](?=\s+[A-ZÄÖÜ„"(\[\d])/g; let m;
    while((m=re.exec(line))){
      const before=line.slice(start,m.index+1), lw=(before.match(/(\S+)$/)||['',''])[1];
      if(ABBR.test(lw)||ABBR2.test(lw)) continue;
      // einzelner Buchstabe („Variante B.“) nur trennen, wenn erkennbar ein neuer Satz beginnt
      if(/^[A-ZÄÖÜa-z]\.$/.test(lw)&&!SENT_START.test(line.slice(m.index+1).trim())) continue;
      // nach einem Datum („bis 15.1.“) nur trennen, wenn erkennbar ein neuer Satz beginnt
      if(/^\(?\d{1,2}\.(\d{1,2}\.)?$/.test(lw)&&!SENT_START.test(line.slice(m.index+1).trim())) continue;
      out.push(before.trim()); start=m.index+1;
    }
    const rest=line.slice(start).trim(); if(rest) out.push(rest);
  });
  return out.filter(Boolean);
}
function splitTopic(text){
  const t=String(text||'').trim(); const m=t.match(/^([^:\n]{1,60}?):\s*([\s\S]*)$/);
  // Ein Datum im Thema ist erlaubt („Agenda Workshop 16.12.26:“) – nur eine Uhrzeit wie „10:30“ ist kein Thema
  if(m){ const tp=m[1].trim(); if(tp&&tp.split(/\s+/).length<=6&&!(/\d$/.test(tp)&&/^\d/.test(m[2]))&&!/^(Owner|Verantwortlich|Zuständig)$/i.test(tp)) return {topic:tp,body:m[2].trim()}; }
  return {topic:'',body:t};
}
const PFX='(?:Herrn?|Frau|Hr\\.|Fr\\.|Dr\\.)';
const VERBS='sendet|senden|schickt|schicken|prüft|prüfen|klärt|klären|erstellt|erstellen|liefert|liefern|übernimmt|übernehmen|kümmert|kümmern|informiert|informieren|lädt|laden|bereitet|bereiten|meldet|melden|organisiert|organisieren|beauftragt|beauftragen|fragt|fragen|ruft|bespricht|besprechen|stimmt|stimmen|erarbeitet|erarbeiten|aktualisiert|aktualisieren|überarbeitet|überarbeiten|ergänzt|ergänzen|plant|planen|terminiert|koordiniert|koordinieren|verteilt|verteilen|reicht|gibt|geben|holt|holen|fordert|fordern|besorgt|bestellt|bestellen|beantragt|beantragen|veranlasst|veranlassen|teilt|teilen|legt|legen|stellt|stellen|sorgt|sorgen|wird|werden|soll|sollen|muss|müssen|übermittelt|übermitteln|versendet|versenden|leitet|leiten|vereinbart|vereinbaren|lässt|recherchiert|bewertet|bewerten|entscheidet|entscheiden|gibt|präsentiert|stellt|setzt|räumt|nimmt|nehmen|übergibt|benennt|benennen|schreibt|schreiben|definiert|kontaktiert|kontaktieren|überprüft|überprüfen|sichtet|sichten|beauftragt|erinnert';
const STOP=new Set('die der das den dem des ein eine einen es wir man alle bitte dazu hierzu zudem außerdem anschließend danach dann bis zur zum im in am an auf bei mit von für ab nach sobald falls wenn sofern nächste nächsten'.split(' '));
const normPfx=s=>String(s).trim().replace(/^Herrn?\s+/,'Hr. ').replace(/^Frau\s+/,'Fr. ');
function ownerIn(s){
  s=String(s||'').trim(); if(!s) return '';
  const canon=raw=>{ raw=String(raw).trim().replace(/[.:]+$/,''); const p=personByText(raw)||personByText(raw.replace(/^(Herrn?|Frau|Hr\.|Fr\.)\s+/i,'')); return p?disp(p):normPfx(raw); };
  let m=s.match(/(?:^|[\s(])(?:Owner|Verantwortlich|Zuständig)\s*:\s*([^,;()\n]+?)\s*(?:[,;)]|$)/i); if(m) return canon(m[1]);
  m=s.match(/(?:→|->)\s*([^,;.()\d][^,;()]*?)\s*\.?$/); if(m) return canon(m[1]);
  const vs=allVariants();
  for(const v of vs){ if(new RegExp(`^(?:${PFX}\\s+)?${escRe(v.t)}(?![\\p{L}])`,'iu').test(s)) return disp(v.p); }
  let best=null;
  for(const v of vs){ const re=new RegExp(`(?<![\\p{L}])${escRe(v.t)}(?![\\p{L}])`,'giu'); let mm;
    while((mm=re.exec(s))){ const pre=s.slice(0,mm.index);
      if(/(?:^|\s)(an|mit|von|vom|für|bei|zu|zur|zum|und|oder|über|gegenüber|durch|seitens|laut|lt\.|wg\.|wegen)\s+(?:(?:Herrn?|Frau|Hr\.|Fr\.)\s+)?$/i.test(pre)) continue;
      if(!best||mm.index<best.i) best={i:mm.index,p:v.p}; break; } }
  if(best) return disp(best.p);
  m=s.match(new RegExp(`^((?:${PFX}\\s+)?[A-ZÄÖÜ][\\p{L}\\-]+(?:\\s+(?:${PFX}\\s+)?[A-ZÄÖÜ][\\p{L}\\-]+)?(?:\\s+(?:GmbH|AG|KG|GbR|mbH))?(?:\\s+(?:und|&)\\s+(?:${PFX}\\s+)?[A-ZÄÖÜ][\\p{L}\\-]+)?)\\s+(?:${VERBS})(?![\\p{L}])`,'u'));
  if(m&&!STOP.has(m[1].split(/\s+/)[0].toLowerCase())) return normPfx(m[1]);
  return '';
}
const MON={jan:0,jän:0,feb:1,mär:2,mae:2,mrz:2,apr:3,mai:4,jun:5,jul:6,aug:7,sep:8,okt:9,nov:10,dez:11};
const MONRE='januar|jänner|februar|märz|maerz|april|mai|juni|juli|august|september|oktober|november|dezember|jan|jän|feb|mär|mrz|apr|jun|jul|aug|sept|sep|okt|nov|dez';
const monIdx=s=>MON[s.toLowerCase().slice(0,3)]??MON[s.toLowerCase().slice(0,3).replace('ä','ae').slice(0,3)];
const WD={sonntag:0,montag:1,dienstag:2,mittwoch:3,donnerstag:4,freitag:5,samstag:6};
const NUMW={ein:1,eine:1,einer:1,einem:1,einen:1,zwei:2,drei:3,vier:4,fünf:5,sechs:6,sieben:7,acht:8,neun:9,zehn:10};
function isoWeek(d){ const t=new Date(d.getFullYear(),d.getMonth(),d.getDate()+3-(d.getDay()+6)%7); const w1=new Date(t.getFullYear(),0,4); return {w:1+Math.round(((t-w1)/864e5-3+(w1.getDay()+6)%7)/7),y:t.getFullYear()}; }
function kwFriday(w,y){ const j4=new Date(y,0,4), mon=addD(j4,-((j4.getDay()+6)%7)); return addD(mon,(w-1)*7+4); }
const fridayOf=d=>addD(d,4-((d.getDay()+6)%7));
function yearFix(d,ref){ return d<addD(ref,-60)?new Date(d.getFullYear()+1,d.getMonth(),d.getDate()):d; }
function dueIn(s,ref){
  s=String(s||''); if(!s) return ''; const L=s.toLowerCase(); const hits=[];
  const add=(i,d)=>{ if(d&&!isNaN(d)) hits.push({i,d}); };
  let m, re;
  re=/(?<![\d.])(\d{1,2})\.\s?(\d{1,2})\.(?:\s?(\d{4}|\d{2})(?!\d))?/g;
  while((m=re.exec(s))){ const dd=+m[1],mm=+m[2]; if(dd<1||dd>31||mm<1||mm>12) continue; let y=m[3]?+m[3]:ref.getFullYear(); if(y<100) y+=2000; let d=new Date(y,mm-1,dd); if(!m[3]) d=yearFix(d,ref); add(m.index,d); }
  re=new RegExp(`(?<![\\d.])(\\d{1,2})\\.?\\s+(${MONRE})\\.?(?:\\s+(\\d{4}))?(?![\\p{L}])`,'giu');
  while((m=re.exec(s))){ const mo=monIdx(m[2]); if(mo==null) continue; let d=new Date(m[3]?+m[3]:ref.getFullYear(),mo,+m[1]); if(!m[3]) d=yearFix(d,ref); add(m.index,d); }
  re=/\bkw\s?(\d{1,2})(?:\s?\/\s?(\d{2,4}))?/gi;
  while((m=re.exec(L))){ const w=+m[1]; if(w<1||w>53) continue; const rw=isoWeek(ref); let y=m[2]?(+m[2]<100?2000+ +m[2]:+m[2]):rw.y; if(!m[2]&&w<rw.w-10) y++; add(m.index,kwFriday(w,y)); }
  re=new RegExp(`(anfang|mitte|ende)\\s+(${MONRE})(?:\\s+(\\d{4}))?(?![\\p{L}])`,'giu');
  while((m=re.exec(L))){ const mo=monIdx(m[2]); if(mo==null) continue; const y=m[3]?+m[3]:ref.getFullYear(); let d=m[1]==='anfang'?new Date(y,mo,5):m[1]==='mitte'?new Date(y,mo,15):new Date(y,mo+1,0); if(!m[3]) d=yearFix(d,ref); add(m.index,d); }
  re=/(?<![\p{L}])(heute|übermorgen|morgen)(?![\p{L}])/giu;
  while((m=re.exec(L))) add(m.index,addD(ref,m[1]==='heute'?0:m[1]==='morgen'?1:2));
  re=/(?:(nächste[nmr]?|kommende[nmr]?|übernächste[nmr]?)\s+)?(?:am\s+)?(sonntag|montag|dienstag|mittwoch|donnerstag|freitag|samstag)(?![\p{L}])/giu;
  while((m=re.exec(L))){ const wd=WD[m[2]]; let d=addD(ref,1); while(d.getDay()!==wd) d=addD(d,1); if(m[1]&&/^übernächst/.test(m[1])) d=addD(d,7); add(m.index,d); }
  re=/(anfang|mitte|ende)?\s*(?:der\s+)?(nächsten|nächste|kommenden|kommende|übernächsten|übernächste)\s+woche/giu;
  while((m=re.exec(L))){ const base=addD(ref,/^über/.test(m[2])?14:7); const mon=addD(base,-((base.getDay()+6)%7)); add(m.index,m[1]==='anfang'?mon:m[1]==='mitte'?addD(mon,2):addD(mon,4)); }
  re=/(?:ende\s+(?:der|dieser)\s+woche|diese\s+woche|zum\s+wochenende|bis\s+wochenende)/giu;
  while((m=re.exec(L))) add(m.index,fridayOf(ref));
  re=/(?:monatsende|ende\s+(?:des|dieses)\s+monats)/giu;
  while((m=re.exec(L))) add(m.index,new Date(ref.getFullYear(),ref.getMonth()+1,0));
  re=/(?:ende\s+)?(?:des\s+)?(?:nächsten|kommenden)\s+monats|im\s+nächsten\s+monat/giu;
  while((m=re.exec(L))) add(m.index,new Date(ref.getFullYear(),ref.getMonth()+2,0));
  re=/(?<![\p{L}])in\s+(\d+|eine[mnr]?|ein|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn)\s+(tag|tagen|woche|wochen|monat|monaten)(?![\p{L}])/giu;
  while((m=re.exec(L))){ const n=/^\d/.test(m[1])?+m[1]:NUMW[m[1]]||1; const u=m[2]; add(m.index,/^tag/.test(u)?addD(ref,n):/^woche/.test(u)?addD(ref,7*n):new Date(ref.getFullYear(),ref.getMonth()+n,ref.getDate())); }
  re=/(?:nächste[nmr]?|kommende[nmr]?|folgende[nmr]?)\s+(?:besprechung|termin|sitzung|jour[\s-]?fixe|jf|runde|baubesprechung|projektbesprechung|treffen)/giu;
  while((m=re.exec(L))) add(m.index,addD(ref,B?B.turnus||7:7));
  re=/(?<![\p{L}])(sofort|umgehend|asap|kurzfristig)(?![\p{L}])/giu;
  while((m=re.exec(L))) add(m.index,addD(ref,m[1]==='kurzfristig'?3:0));
  if(!hits.length) return '';
  const bis=hits.find(h=>/(?:bis|spätestens|zum|am|ab)\s*(?:zum|zur|am|spätestens|ende|anfang|mitte|in)?\s*$/i.test(L.slice(Math.max(0,h.i-24),h.i)));
  hits.sort((a,b)=>a.i-b.i);
  return iso((bis||hits[0]).d);
}
const HLC={g:'#ffef6e',n:'#b5efbf',r:'#ffc4de',b:'#bfdcff'};
const HLN={g:'Gelb',n:'Grün',r:'Rosa',b:'Blau'};
const HL_OPEN=/⟦[gnrb]:/g;
const plain=t=>String(t||'').replace(HL_OPEN,'').replace(/⟧/g,'');
function hlInfo(raw){ // Klartext + Farbe je Zeichen
  raw=String(raw||''); let plainS='', i=0; const col=[], st=[];
  while(i<raw.length){
    if(raw[i]==='⟦'&&/[gnrb]/.test(raw[i+1]||'')&&raw[i+2]===':'){ st.push(raw[i+1]); i+=3; continue; }
    if(raw[i]==='⟧'){ st.pop(); i++; continue; }
    plainS+=raw[i]; col.push(st.length?st[st.length-1]:''); i++;
  }
  return {plain:plainS,col};
}
function hlSeg(h,from,len){ // Ausschnitt des Klartexts als HTML mit Markierungen
  let out='', cur=null, buf='';
  const flush=()=>{ if(!buf) return; out+=cur?`<mark class="hl" style="--hl:${HLC[cur]}">${esc(buf)}</mark>`:esc(buf); buf=''; };
  for(let k=from;k<from+len&&k<h.plain.length;k++){ const c=h.col[k]||''; if(c!==cur){ flush(); cur=c; } buf+=h.plain[k]; }
  flush(); return out;
}
function hlPart(h,str,hint){ // Teilstück (Thema, Sachverhalt, To-do) mit Markierungen; sonst schlicht
  if(!str) return ''; if(!h.col.some(Boolean)) return esc(str);
  let i=h.plain.indexOf(str,hint||0); if(i<0) i=h.plain.indexOf(str); if(i>=0) return hlSeg(h,i,str.length);
  const s2=str.slice(0,-1); i=h.plain.indexOf(s2,hint||0); if(s2&&i>=0) return hlSeg(h,i,s2.length)+esc(str.slice(-1));
  return esc(str);
}
function hlMarks(raw){ const out=[], st=[]; for(let i=0;i<raw.length;i++){ if(raw[i]==='⟦'&&/[gnrb]/.test(raw[i+1]||'')&&raw[i+2]===':'){ st.push(i); i+=2; } else if(raw[i]==='⟧'&&st.length){ out.push({o:st.pop(),c:i}); } } return out; }
const INFO_RE=/(?:^|[\s.;,:–—-])\(?nur\s+info\)?[.!]?\s*$/i;
function parse(text){
  text=plain(text); // Textmarker spielen für die Erkennung keine Rolle
  const {topic,body}=splitTopic(text);
  if(INFO_RE.test(body)){ let b=body.replace(INFO_RE,'').replace(/[\s;,:–—-]+$/,'').trim(); if(b&&!/[.!?]$/.test(b)) b+='.'; return {topic,ctx:b,todo:'',info:true,owner:'',due:''}; }
  const ss=sentences(body); const ref=fromIso(B&&B.date)||today();
  let todo='', ctx=body;
  if(ss.length>=2){ todo=ss[ss.length-1]; const at=body.lastIndexOf(todo); ctx=at>0?body.slice(0,at).replace(/\s+$/,''):ss.slice(0,-1).join(' '); } // Zeilenumbrüche im Sachverhalt bleiben erhalten
  else if(ss.length===1&&(ownerIn(ss[0])||dueIn(ss[0],ref))){ todo=ss[0]; ctx=''; }
  return {topic,ctx,todo,info:false,owner:ownerIn(todo),due:dueIn(todo,ref)};
}
function autoFields(c){ const p=parse(c.text); if(c.ownerAuto||p.info) c.owner=p.owner; if(c.dueAuto||p.info) c.due=p.due; if(p.info){ c.ownerAuto=true; c.dueAuto=true; } return p; }
function dueState(c){ if(c.done) return 'ok'; const d=fromIso(c.due); if(!d) return ''; const t=today(); if(d<t) return 'over'; if(d<=addD(t,7)) return 'soon'; return ''; }
function dueLabel(c){ if(c.done) return 'erledigt'; const d=fromIso(c.due); if(!d) return ''; const s=`${WDN[d.getDay()]} ${fmtD(c.due)}`; return dueState(c)==='over'?`überfällig · ${s}`:s; }
const HIW={};
function ensureIds(s){
  if(!s||!s.cards) return; let max=0; Object.values(s.cards).forEach(c=>{ if(c&&c.pid>max) max=c.pid; });
  let next=Math.max(s.nextId||1,max+1,HIW[s.id]||1);
  (s.cols||[]).flat().forEach(rid=>{ const r=s.rubrics[rid]; if(r) r.cards.forEach(id=>{ const c=s.cards[id]; if(c&&!c.pid) c.pid=next++; }); });
  Object.values(s.cards).forEach(c=>{ if(c&&!c.pid) c.pid=next++; });
  s.nextId=next; HIW[s.id]=next;
}
const pidW=s=>Math.max(3,String(Math.max(1,(s&&s.nextId||1)-1)).length);
const pidTxt=(s,c)=>c&&c.pid?'[ID'+String(c.pid).padStart(pidW(s),'0')+']':'';
function removeCard(id){ delete B.cards[id]; Object.values(B.rubrics).forEach(r=>r.cards=r.cards.filter(x=>x!==id)); }
function touch(c){ if(!c.nw) c.ed=true; }
const PST='margin:0 0 6pt';
const DEF_GREET='Guten Tag zusammen,';
const fmtY2=s=>{ const d=fromIso(s); return d?`${pad(d.getDate())}.${pad(d.getMonth()+1)}.${String(d.getFullYear()).slice(2)}`:''; };
const isStatus=r=>/^\s*status\s*:?\s*$/i.test(r.name||'');
function ownerLabel(o){ o=String(o||'').trim(); if(!o) return ''; const p=personByText(o), f=p&&p.firm?p.firm.trim():''; return f&&f.toLowerCase()!==o.toLowerCase()?`${f}, ${o}`:o; }
const CUT_PREP='(?:bis\\s+(?:spätestens\\s+)?(?:zum|zur|am|ende|anfang|mitte|in)?|spätestens\\s+(?:am|zum|zur|bis|in)?|am|zum|zur|in|ab)';
const CUT_DATE=['\\d{1,2}\\.\\s?\\d{1,2}\\.(?:\\d{4}|\\d{2})?(?!\\d)',`\\d{1,2}\\.?\\s+(?:${MONRE})\\.?(?:\\s+\\d{4})?`,'kw\\s?\\d{1,2}(?:\\s?\\/\\s?\\d{2,4})?',
  `(?:anfang|mitte|ende)\\s+(?:${MONRE})(?:\\s+\\d{4})?`,'übermorgen|morgen|heute',
  '(?:(?:nächste[nmr]?|kommende[nmr]?|übernächste[nmr]?)\\s+)?(?:sonntag|montag|dienstag|mittwoch|donnerstag|freitag|samstag)',
  '(?:(?:anfang|mitte|ende)\\s+)?(?:der\\s+)?(?:nächsten|nächste|kommenden|kommende|übernächsten|übernächste)\\s+woche',
  'ende\\s+(?:der|dieser)\\s+woche|diese[rn]?\\s+woche|wochenende','monatsende|ende\\s+(?:des|dieses)\\s+monats|(?:ende\\s+)?(?:des\\s+)?(?:nächsten|kommenden)\\s+monats|nächsten\\s+monat',
  '(?:\\d+|eine[mnr]?|ein|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn)\\s+(?:tag|tagen|woche|wochen|monat|monaten)',
  '(?:(?:der|dem)\\s+)?(?:nächste[nmr]?|kommende[nmr]?|folgende[nmr]?)\\s+(?:besprechung|termin|sitzung|jour[\\s-]?fixe|jf|runde|baubesprechung|projektbesprechung|treffen)'].join('|');
const CUT_RE=new RegExp(`(?<![\\p{L}\\d])${CUT_PREP}\\s*(?:${CUT_DATE})(?![\\p{L}\\d])`,'giu');
const tidy=s=>s.replace(/\s{2,}/g,' ').replace(/\s+([,.;:!?)])/g,'$1').replace(/\(\s*\)/g,'').replace(/,\s*(?=[,.;]|$)/g,'').replace(/^[\s,;:–-]+|[\s,;:–-]+$/g,'').trim();
function cutDate(s,due){ // nur die Wendung, die genau die Deadline ergibt – andere Daten im Satz bleiben stehen
  const ref=fromIso(B&&B.date)||today();
  let t=tidy(String(s).replace(CUT_RE,m=>!due||dueIn(m,ref)===due?' ':m)); if(!t) return s;
  if(/^\p{Lu}/u.test(s)&&/^\p{Ll}/u.test(t)) t=t.charAt(0).toUpperCase()+t.slice(1); // „Bis 12.12. prüft …“ → „Prüft …“
  return t; }
const IRREG=[['nimmt','nehmen'],['gibt','geben'],['lädt','laden'],['lässt','lassen'],['hält','halten'],['trifft','treffen'],['liest','lesen'],['sieht','sehen'],['spricht','sprechen'],['fährt','fahren'],['trägt','tragen'],['schlägt','schlagen'],['hilft','helfen'],['wirft','werfen'],['empfiehlt','empfehlen'],['misst','messen'],['vergisst','vergessen'],['weiß','wissen'],['tritt','treten'],['bricht','brechen'],['stößt','stoßen'],['fällt','fallen'],['läuft','laufen'],['wäscht','waschen'],['schläft','schlafen'],['brät','braten'],['rät','raten']];
const MODAL=/^(wird|soll|sollte|muss|kann|will|möchte|darf)$/;
const PARTS=new Set('ab an auf aus bei ein fest mit nach vor zu zurück vorbei weiter bereit dar her hin los frei zusammen durch fort hinzu weg vorab nach fertig klar'.split(' '));
function infinitive(w){
  const l=w.toLowerCase();
  if(l==='hat') return 'haben'; if(l==='ist') return 'sein'; if(l==='tut') return 'tun';
  for(const [k,v] of IRREG) if(l===k||(l.endsWith(k)&&l.length>k.length+1)) return l.slice(0,l.length-k.length)+v;
  if(/en$/.test(l)) return l;                          // Plural: „prüfen“
  if(/iert$/.test(l)) return l.slice(0,-1)+'en';      // informiert → informieren
  if(/[^i]e[lr]t$/.test(l)) return l.slice(0,-1)+'n'; // regelt → regeln, fordert → fordern
  if(/et$/.test(l)) return l.slice(0,-1)+'n';         // sendet → senden
  if(/t$/.test(l)) return l.slice(0,-1)+'en';         // prüft → prüfen
  return '';
}
function cutOwner(s,owner){
  s=String(s).replace(/\(?\s*(?:Owner|Verantwortlich|Zuständig)\s*:\s*[^,;()]+\)?/gi,' ').replace(/\s*(?:→|->)\s*[^,;.()]+\.?\s*$/,''); s=tidy(s);
  const p=personByText(owner), names=[...new Set([owner,...(p?variants(p):[])].filter(Boolean))].sort((a,b)=>b.length-a.length);
  if(!names.length) return s;
  const O=`(?:(?:Herrn?|Frau|Hr\\.|Fr\\.|Dr\\.)\\s+)?(?:${names.map(escRe).join('|')})`;
  let m=s.match(new RegExp(`^${O}\\s+(\\p{Ll}[\\p{L}ß]*)(?:\\s+([\\s\\S]*))?$`,'u')), verb, rest;
  if(m){ verb=m[1]; rest=m[2]||''; }
  else { m=s.match(new RegExp(`^(\\p{Lu}[\\p{Ll}ß]*)\\s+${O}(?:\\s+([\\s\\S]*))?$`,'u')); if(!m) return s; verb=m[1].toLowerCase(); rest=m[2]||''; }
  // Nebensatz abtrennen – aber nicht bei Aufzählungen („…, Budgetkontrolle, Budgetverteilung ein.“):
  // steht ganz am Ende eine abtrennbare Vorsilbe, gehört alles zum Hauptsatz; sonst nur an einem Komma vor Konjunktion/Relativpronomen trennen
  let main=rest, tail='';
  const endWord=(rest.replace(/[.!]+$/,'').trim().split(/\s+/).pop()||'');
  if(!(PARTS.has(endWord)&&/,\s/.test(rest))){
    const ci=rest.search(/,\s+(?=(?:dass|damit|die|der|das|den|dem|deren|dessen|welche[rnms]?|wenn|ob|sobald|sodass|so dass|um|weil|nachdem|bevor|falls|sofern|wie|wo|was|da|während|indem|bis|und|sowie|aber|jedoch|zumal|insbesondere|inkl\.|ggf\.)(?![\p{L}]))/u);
    if(ci>=0){ main=rest.slice(0,ci); tail=rest.slice(ci); }
  }
  main=main.replace(/[.!]+$/,'').trim();
  let out;
  if(MODAL.test(verb)){ if(!/\p{Ll}+en$/u.test(main.split(/\s+/).pop()||'')) return s; out=main; } // „wird die Liste ergänzen“
  else { const inf=infinitive(verb); if(!inf) return s;
    const ws=main?main.split(/\s+/):[], last=ws[ws.length-1];
    if(last&&PARTS.has(last)&&ws.length>1){ ws.pop(); out=[...ws,last+inf].join(' '); } else out=[...ws,inf].join(' '); }
  out=tidy(out+tail); return out?out.charAt(0).toUpperCase()+out.slice(1):s;
}
function autoIntro(){ return `hiermit erhalten Sie die Zusammenfassung unseres Termins vom ${fmtY2(B.date)}.`; }
const NUM_MODES=[['id','Feste ID vorn: [37] … (→ 37)'],['nr','Fortlaufend: (1), (2) …'],['nrid','Fortlaufend + ID hinten [ID037]']];
function numMode(hd){ return NUM_MODES.some(m=>m[0]===(hd&&hd.num))?hd.num:'id'; }
function paraHidden(c,b=B){ return !!(c&&c.done&&(c.np!=null?c.np:(b&&b.head&&b.head.doneHide))); }
function protocolHTML(){
  const hd=B.head||{}, sec=t=>`<p style="margin:14pt 0 4pt"><b><u>${t}</u></b></p>`;
  let top=''; const greet=(hd.greeting??DEF_GREET).trim(), intro=(hd.intro||'').trim()||autoIntro();
  if(greet) top+=`<p style="${PST}">${esc(greet)}</p>`;
  top+=`<p style="${PST}">${esc(intro).replace(/\n/g,'<br>')}</p>`;
  const groups=new Map(); B.people.forEach(p=>{ const n=disp(p); if(!n||!isAtt(p)) return; const f=(p.firm||'').trim(); if(!groups.has(f)) groups.set(f,[]); groups.get(f).push(n); });
  if(groups.size) top+=`<p style="${PST}">${[...groups].map(([f,ns])=>`<b>Teilnehmer${f?' '+esc(f):''}:</b> ${esc(ns.join(', '))}`).join('<br>')}</p>`;
  top=top.replace(/style="margin:0 0 6pt">(?![\s\S]*style="margin:0 0 6pt">)/,'style="margin:0 0 16pt">');
  const rubs=B.cols.flat().map(id=>B.rubrics[id]).filter(Boolean).map(r=>({r,cs:r.cards.map(id=>B.cards[id]).filter(c=>c&&c.text.trim())})).filter(x=>x.cs.length);
  const shown=x=>x.cs.filter(c=>!paraHidden(c)), vis=rubs.filter(x=>shown(x).length);
  // Absatznummern wie in der Werkstatt: jeder Absatz (keine Überschriften) zählt hoch, Next Steps zählen danach weiter und verweisen mit „(→ N)“ auf ihren Absatz
  const nm=numMode(hd), refs=nm!=='id', lead=nm==='id', pno=new Map(), num=n=>refs?`<span style="color:#8a8a8a;font-size:8pt">(${n})</span> `:'';
  // Feste Absatz-ID am Ende jedes Absatzes („[ID037]“) – nur Absätze, nicht die Next Steps
  ensureIds(B); const ids=nm==='nrid', pidOf=c=>ids&&c.pid?` <span style="color:#8a8a8a;font-size:8pt">${pidTxt(B,c)}</span>`:'';
  // Eine Karte = ein Absatz. Zeilenumbrüche aus der Karte (Enter) bleiben als Umbruch im Absatz erhalten, eine Leerzeile als Leerzeile.
  const brk=s=>esc(s).replace(/[ \t]*\n[ \t]*/g,'\n').replace(/\n{3,}/g,'\n\n').replace(/\n/g,'<br>');
  const pre=c=>lead&&c.pid?`<span style="color:#8a8a8a;font-size:8pt">[${c.pid}]</span> `:'';
  const para=c=>{ const p=parse(c.text), n=pno.size+1; pno.set(c.id,n);
    let body=splitTopic(plain(c.text)).body; if(p.info){ body=body.replace(INFO_RE,'').replace(/[\s;,:–—-]+$/,'').trim(); if(body&&!/[.!?]$/.test(body)) body+='.'; }
    const nl=p.topic&&/^[^:\n]*:[ \t]*\n/.test(plain(c.text).trim()); // Zeilenumbruch direkt nach dem Thema bleibt erhalten
    return `<p style="${PST}">${num(n)}${pre(c)}${p.topic?esc(p.topic)+(nl?':<br>':': '):''}${brk(body)}${pidOf(c)}</p>`; };
  let mid='';
  const st=vis.filter(x=>isStatus(x.r)); if(st.length) mid+=sec('Status:')+st.map(x=>shown(x).map(para).join('')).join('');
  const dc=vis.filter(x=>!isStatus(x.r)); if(dc.length) mid+=sec('Decisions / Agreed Process')+dc.map(x=>`<p style="margin:10pt 0 3pt"><b>${esc(x.r.name)}</b></p>`+shown(x).map(para).join('')).join('');
  const steps=[]; rubs.forEach(x=>x.cs.forEach(c=>{ const p=parse(c.text); if(p.info||!(p.todo||c.owner||c.due)) return; if(c.done&&hd.done===false) return;
    let a=String(p.todo||p.ctx||p.topic).trim();
    if(hd.cutDate!==false&&c.due) a=cutDate(a,c.due);
    if(hd.cutOwner!==false&&c.owner) a=cutOwner(a,c.owner);
    steps.push({c,action:a.replace(/(\d\.)?[.;,]*$/,(m,d)=>d||'')}); }));
  steps.sort((a,b)=>(a.c.done-b.c.done)||(a.c.due||'9999').localeCompare(b.c.due||'9999'));
  let ns=''; if(steps.length) ns=sec('Next Steps')+`<p style="margin:0 0 4pt"><b>Action/ Owner/ Deadline</b></p><ul style="margin:0 0 6pt">`+steps.map((s,k)=>{ const dl=s.c.done?'erledigt':esc(fmtY2(s.c.due)), r=pno.get(s.c.id);
    return `<li>${num(pno.size+k+1)}${esc(s.action)}/ ${esc(ownerLabel(s.c.owner))}/ ${dl}${r&&(refs||s.c.pid)?`${dl?' ':''}<span style="color:#8a8a8a">(→ ${refs?r:s.c.pid})</span>`:''}</li>`; }).join('')+'</ul>';
  const cl=(hd.closing||'').trim(), end=cl?`<p style="margin:14pt 0 0">${esc(cl).replace(/\n/g,'<br>')}</p>`:'';
  return `<div style="font-family:Arial,sans-serif;font-size:10pt">${top}${mid}${ns}${end}</div>`;
}
const defaultSubject=(s,date)=>`${s.title||'Protokoll'} – ${fmtY2(date)}`;
const tdKey=()=>'todoOff:'+(W&&W.id);
function tdOff(){ const o=pref(tdKey())||{}; return {s:new Set(o.s||[]),f:new Set(o.f||[])}; }
function tdSave(o){ pref(tdKey(),{s:[...o.s],f:[...o.f]}); }
const normK=s=>String(s||'').trim().toLowerCase();
function tdItems(s){ // offene To-dos einer Reihe: [{owner,firm,action,topic,due,series}]
  return withB(s,()=>{ const out=[], hd=s.head||{};
    s.cols.flat().forEach(rid=>{ const r=s.rubrics[rid]; if(!r) return; r.cards.forEach(id=>{ const c=s.cards[id]; if(!c||c.done||!plain(c.text).trim()) return;
      const p=parse(c.text); if(p.info||!(p.todo||c.owner||c.due)) return;
      let a=String(p.todo||p.ctx||p.topic).trim();
      if(hd.cutDate!==false&&c.due) a=cutDate(a,c.due);
      if(hd.cutOwner!==false&&c.owner) a=cutOwner(a,c.owner);
      a=a.replace(/(\d\.)?[.;,]*$/,(m,d)=>d||'');
      const toks=String(c.owner||'').split(/\s*(?:;|\/|&|\bund\b)\s*/).map(x=>x.trim()).filter(Boolean);
      const base={action:a,topic:p.topic,due:c.due||'',series:s.title||'Ohne Titel',sid:s.id};
      if(!toks.length) out.push({...base,owner:'',firm:'',none:true});
      toks.forEach(t=>{ const pp=personByText(t); out.push({...base,owner:pp?disp(pp):t,firm:pp&&pp.firm?pp.firm.trim():''}); });
    }); });
    return out; });
}
function tdGroups(series){
  const G=new Map(), firms=new Map();
  series.forEach(s=>tdItems(s).forEach(it=>{
    const fk=it.none?'#none':normK(it.firm), key=fk+'|'+normK(it.owner);
    if(it.firm&&!firms.has(fk)) firms.set(fk,it.firm);
    if(!G.has(key)) G.set(key,{fk,firm:it.firm,owner:it.owner,none:!!it.none,items:[]}); G.get(key).items.push(it); }));
  const rank=g=>g.none?2:g.firm?0:1;
  const groups=[...G.values()].sort((a,b)=>rank(a)-rank(b)||a.firm.localeCompare(b.firm,'de',{sensitivity:'base'})||a.owner.localeCompare(b.owner,'de',{sensitivity:'base'}));
  groups.forEach(g=>g.items.sort((a,b)=>(a.due?0:1)-(b.due?0:1)||a.due.localeCompare(b.due)||a.action.localeCompare(b.action,'de')));
  const fl=[...firms.entries()].sort((a,b)=>a[1].localeCompare(b[1],'de')).map(([fk,label])=>({fk,label}));
  if(groups.some(g=>!g.none&&!g.firm)) fl.push({fk:'',label:'ohne Firma'}); if(groups.some(g=>g.none)) fl.push({fk:'#none',label:'ohne Owner'});
  return {groups,firms:fl};
}
function tdHTML(series,off){
  const {groups}=tdGroups(series), vis=groups.filter(g=>!off.has(g.fk)), t=iso(today()), multi=series.length>1;
  const P='margin:0 0 4pt', grey='color:#8a8a8a';
  let h=`<p style="${P};font-size:12pt"><b>Offene To-dos – Stand ${esc(fmtY2(t))}</b></p>`;
  if(series.length) h+=`<p style="${P};${grey}">${W.name?esc(W.name)+' · ':''}${series.map(s=>esc(s.title||'Ohne Titel')).join(', ')}</p>`;
  if(!vis.length) h+=`<p style="${P}">Keine offenen To-dos.</p>`;
  for(const g of vis){ const head=g.none?'Ohne Owner':[g.firm,g.owner].filter(Boolean).join(', ');
    h+=`<p style="margin:12pt 0 3pt"><b>${esc(head)}</b></p><ul style="margin-top:0">`+g.items.map(it=>{ const over=it.due&&it.due<t;
      return `<li>${it.topic?esc(it.topic)+': ':''}${esc(it.action)}${it.due?` · <span${over?' style="color:#c00000;font-weight:bold"':''}>${esc(fmtY2(it.due))}${over?' (überfällig)':''}</span>`:''}${multi?` <span style="${grey}">(${esc(it.series)})</span>`:''}</li>`; }).join('')+'</ul>'; }
  return {html:`<div style="font-family:Arial,sans-serif;font-size:10pt">${h}</div>`,n:new Set(vis.flatMap(g=>g.items.map(i=>i.sid+i.action+i.due))).size};
}
const isAtt=p=>p.att!==false;
const stamp=()=>iso(today());
const fname=s=>String(s||'Protokoll-Board').replace(/[\\/:*?"<>|]+/g,'-').replace(/\s+/g,' ').trim()||'Protokoll-Board';
