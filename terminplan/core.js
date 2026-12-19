'use strict';
/* Terminplan · gemeinsamer Kern für Desktop (index.html) und Handy (mobil.html)
   Speicher, Datum und Arbeitstage, Feiertage und Ferien, Farben und Status, Datenmodell, Projekte,
   Abschnitte und Owner sowie das Lesen von Aufgaben aus dem Protokoll-Board.
   Wer hier etwas ändert, ändert es für beide Ansichten. */
/* ================= Speicher ================= */
/* Browser-Speicher; falls gesperrt/voll: nur im Speicher dieses Fensters (dann Warnung) */
const memStore = new Map();
const store = {
  ok: true,
  get(k,def){ try{ const v=localStorage.getItem(k); return v==null?def:JSON.parse(v); }
    catch(e){ return memStore.has(k)?JSON.parse(memStore.get(k)):def; } },
  set(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); return true; }
    catch(e){ memStore.set(k,JSON.stringify(v)); store.ok=false; return false; } },
  del(k){ try{ localStorage.removeItem(k); }catch(e){} memStore.delete(k); }
};

/* ================= Datum ================= */
const DAY = 864e5;
const D = s => { const [y,m,d] = s.split('-').map(Number); return new Date(Date.UTC(y,m-1,d)); };
const iso = dt => dt.toISOString().slice(0,10);
const addDays = (dt,n) => new Date(dt.getTime()+n*DAY);
const dow = dt => (dt.getUTCDay()+6)%7;            // Mo=0 … So=6
const monday = dt => addDays(dt,-dow(dt));
const pad = n => String(n).padStart(2,'0');
const fmt = dt => pad(dt.getUTCDate())+'.'+pad(dt.getUTCMonth()+1)+'.';
const fmtY = dt => fmt(dt)+dt.getUTCFullYear();
const fmtYY = dt => fmt(dt)+String(dt.getUTCFullYear()).slice(2);          // 25.01.27
/* Zeitraum für die Skala: 07.–12.12.26 · 30.11.–05.12.26 · 28.12.26–02.01.27 */
function rangeYY(a,b){
  if(a.getUTCFullYear()!==b.getUTCFullYear()) return fmtYY(a)+'–'+fmtYY(b);
  if(a.getUTCMonth()!==b.getUTCMonth()) return fmt(a)+'–'+fmtYY(b);
  return pad(a.getUTCDate())+'.–'+fmtYY(b);
}
function isoWeek(dt){
  const thu = addDays(dt,3-dow(dt)), y = thu.getUTCFullYear();
  return 1 + Math.floor((thu - monday(new Date(Date.UTC(y,0,4))))/(7*DAY));
}
const todayUTC = () => { const n=new Date(); return new Date(Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())); };
const DAYN = ['Mo','Di','Mi','Do','Fr','Sa','So'];
/* Arbeitstage Mo–Sa als fortlaufender Index (Sonntag zählt wie Samstag) */
const EPOCH = D('2000-01-03');
let WD = 6;   // Arbeitstage je Woche: 6 = Mo–Sa, 5 = Mo–Fr (je Projekt)
const wdIndex = d => Math.floor((monday(d)-EPOCH)/(7*DAY))*WD + Math.min(dow(d),WD-1);
const wdFrom = i => { const w=Math.floor(i/WD); return addDays(EPOCH, w*7 + (i-w*WD)); };
const addWd = (d,n) => wdFrom(wdIndex(d)+n);
const wdBetween = (a,b) => wdIndex(b)-wdIndex(a);

/* ================= Feiertage ================= */
const STATES = {BW:'Baden-Württemberg',BY:'Bayern',BE:'Berlin',BB:'Brandenburg',HB:'Bremen',HH:'Hamburg',
  HE:'Hessen',MV:'Mecklenburg-Vorpommern',NI:'Niedersachsen',NW:'Nordrhein-Westfalen',RP:'Rheinland-Pfalz',
  SL:'Saarland',SN:'Sachsen',ST:'Sachsen-Anhalt',SH:'Schleswig-Holstein',TH:'Thüringen'};
function easter(y){
  const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),
    g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,
    m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=((h+l-7*m+114)%31)+1;
  return new Date(Date.UTC(y,mo-1,da));
}
function holidaysOfYear(y){
  const E=easter(y), fx=md=>D(y+'-'+md);
  let bb=new Date(Date.UTC(y,10,22)); while(dow(bb)!==2) bb=addDays(bb,-1);   // Mittwoch vor dem 23.11.
  return [
    [fx('01-01'),'Neujahr',null],
    [fx('01-06'),'Heilige Drei Könige',['BW','BY','ST']],
    [fx('03-08'),'Internationaler Frauentag',['BE','MV']],
    [addDays(E,-2),'Karfreitag',null],
    [addDays(E,1),'Ostermontag',null],
    [fx('05-01'),'Tag der Arbeit',null],
    [addDays(E,39),'Christi Himmelfahrt',null],
    [addDays(E,50),'Pfingstmontag',null],
    [addDays(E,60),'Fronleichnam',['BW','BY','HE','NW','RP','SL']],
    [fx('08-15'),'Mariä Himmelfahrt',['SL']],
    [fx('09-20'),'Weltkindertag',['TH']],
    [fx('10-03'),'Tag der Deutschen Einheit',null],
    [fx('10-31'),'Reformationstag',['BB','HB','HH','MV','NI','SN','ST','SH','TH']],
    [fx('11-01'),'Allerheiligen',['BW','BY','NW','RP','SL']],
    [bb,'Buß- und Bettag',['SN']],
    [fx('12-25'),'1. Weihnachtstag',null],
    [fx('12-26'),'2. Weihnachtstag',null],
  ];
}
let selStates = store.get('tp:bl',[]);
function buildHolidays(from,to){
  const map=new Map();
  for(let y=from.getUTCFullYear(); y<=to.getUTCFullYear(); y++){
    for(const [dt,name,st] of holidaysOfYear(y)){
      if(st===null){ map.set(iso(dt),{name,full:true,info:'bundesweit'}); continue; }
      const hit=st.filter(s=>selStates.includes(s));
      if(!hit.length) continue;
      map.set(iso(dt),{name,full:hit.length===selStates.length,info:hit.join(', ')});
    }
  }
  return map;
}

/* ================= Schulferien (OpenHolidays API, je Jahr 30 Tage im Browser zwischengespeichert) ================= */
const FER={cache:{},loading:new Set(),failed:new Set(),err:null};
const FER_COL={full:'#ebedf0',part:'#f1f2f5'};   // dezentes Hellgrau, etwas heller als Feiertage (--hol #e3e6eb)
function ferienYear(y){
  if(FER.cache[y]) return FER.cache[y];
  const c=store.get('tp:ferien:'+y,null);
  if(c && Date.now()-c.t<30*DAY){ FER.cache[y]=c.list; return c.list; }
  if(!FER.loading.has(y) && !FER.failed.has(y)){
    FER.loading.add(y);
    fetch(`https://openholidaysapi.org/SchoolHolidays?countryIsoCode=DE&validFrom=${y}-01-01&validTo=${y}-12-31&languageIsoCode=DE`,{headers:{accept:'application/json'}})
      .then(r=>{ if(!r.ok) throw new Error('Server antwortet mit '+r.status); return r.json(); })
      .then(j=>{
        const list=j.map(e=>({s:e.startDate,e:e.endDate,
          n:((e.name||[]).find(x=>x.language==='DE')||(e.name||[])[0]||{}).text||'Ferien',
          st:e.nationwide?Object.keys(STATES):(e.subdivisions||[]).map(s=>s.shortName||String(s.code).split('-')[1])}));
        store.set('tp:ferien:'+y,{t:Date.now(),list}); FER.cache[y]=list; FER.err=null;
      })
      .catch(err=>{ FER.failed.add(y); FER.err=err.message||String(err); if(c) FER.cache[y]=c.list; })
      .finally(()=>{ FER.loading.delete(y); if(data) render(); });
  }
  return c?c.list:null;      // veraltete Daten weiter nutzen, bis neue da sind
}
/* Ergebnis je Tag: {full, info} – full = Ferien in allen gewählten Ländern */
function buildFerien(from,to){
  const map=new Map();
  if(!data.ferien || !selStates.length) return map;
  for(let y=from.getUTCFullYear(); y<=to.getUTCFullYear(); y++){
    for(const f of ferienYear(y)||[]){
      const hit=f.st.filter(s=>selStates.includes(s)); if(!hit.length) continue;
      let d=D(f.s)<from?from:D(f.s); const end=D(f.e)<to?D(f.e):to;
      for(; d<=end; d=addDays(d,1)){
        const k=iso(d), m=map.get(k)||{states:new Set(),names:[]};
        hit.forEach(s=>m.states.add(s)); m.names.push(f.n+' ('+hit.join(', ')+')');
        map.set(k,m);
      }
    }
  }
  for(const m of map.values()){ m.full=m.states.size===selStates.length; m.info=[...new Set(m.names)].join(', '); }
  return map;
}

/* ================= Farben ================= */
const PALETTE = {
  hellgelb:['Hellgelb','#FFF38A'], dunkelgelb:['Dunkelgelb','#D9A400'], orange:['Orange','#F57C00'],
  rot:['Rot','#D32F2F'], rosa:['Rosa','#F8BBD0'], violett:['Violett','#7B1FA2'], flieder:['Flieder','#C9A7EB'],
  dunkelblau:['Dunkelblau','#1A3A8F'], hellblau:['Hellblau','#90CAF9'], tuerkis:['Türkis','#00B3A4'],
  dunkelgruen:['Dunkelgrün','#1B5E20'], hellgruen:['Hellgrün','#A5D66F'], braun:['Braun','#7B4A2A'],
  grau:['Grau','#9E9E9E'], schwarz:['Schwarz','#1E1E1E'], weiss:['Weiß','#FFFFFF'],
};
const PALE = new Set(['hellgelb','weiss']);           // brauchen eine feine Kante
const BORDERS = {rot:['Rot','#D32F2F'], blau:['Blau','#1565C0'], gruen:['Grün','#2E7D32'], schwarz:['Schwarz','#111111']};
/* Status bestimmt die Schriftfarbe. Ohne Status = bestätigt (schwarz, auf dunklen Balken weiß). */
const STATUS = {
  bestaetigt:['Termin von Owner bestätigt',null,'schwarz/weiß'],
  erledigt:['Erledigt','#1565C0','blau'],
  klaerung:['Klärung / Anpassung erforderlich','#D32F2F','rot'],
};
const statusOf = it => STATUS[it.status] ? it.status : 'bestaetigt';
const statusColor = it => STATUS[statusOf(it)][1];
function relLum(h){ return hexRgb(h).map(c=>{ c/=255; return c<=0.03928?c/12.92:Math.pow((c+0.055)/1.055,2.4); }).reduce((s,c,i)=>s+c*[0.2126,0.7152,0.0722][i],0); }
function contrast(a,b){ const x=relLum(a), y=relLum(b); return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05); }
const SEC_DEFAULT = '#9aa3ad';   // Abschnitte ohne gewählte Farbe: hellgraues Band

/* ================= Daten ================= */
const uid = () => Math.random().toString(36).slice(2,9);
function sampleData(){
  const m=monday(todayUTC()), r=(w,d)=>iso(addDays(m,w*7+d));
  return {
    title:'Musterprojekt Neubau',
    owners:[
      {id:'o1',name:'Architekt',color:'dunkelblau'},
      {id:'o2',name:'Tragwerksplanung',color:'orange'},
      {id:'o3',name:'Rohbauer',color:'braun'},
      {id:'o4',name:'TGA-Planung',color:'tuerkis'},
      {id:'o5',name:'Bauherr',color:'dunkelgruen'},
    ],
    sections:[
      {id:'s1',title:'Planung',order:1,rows:0},
      {id:'s1a',parentId:'s1',title:'Genehmigung',order:1,rows:2},
      {id:'s1b',parentId:'s1',title:'Ausführungsplanung',order:2,rows:3},
      {id:'s2',title:'Rohbau',color:'orange',order:2,rows:0},
      {id:'s2a',parentId:'s2',title:'Bauteil A',order:1,rows:3},
      {id:'s2b',parentId:'s2',title:'Bauteil B',order:2,rows:3},
      {id:'s3',title:'Ausbau',order:3,rows:2},
    ],
    items:[
      {id:'i1',sectionId:'s1a',row:0,type:'bar',start:r(-1,1),end:r(0,2),label:'Bauantrag Nachträge einreichen',ownerId:'o1',status:'erledigt'},
      {id:'i2',sectionId:'s1a',row:0,type:'milestone',date:r(2,3),label:'Baugenehmigung erwartet',ownerId:'o5'},
      {id:'i3',sectionId:'s1a',row:1,type:'bar',start:r(-3,0),end:r(1,2),label:'Prüfstatik',ownerId:'o2',status:'klaerung'},
      {id:'i4',sectionId:'s1a',row:1,type:'bar',start:r(1,4),end:r(1,5),label:'Abstimmung Brandschutzkonzept mit Prüfer',border:'rot'},
      {id:'i5',sectionId:'s1b',row:0,type:'bar',start:r(0,0),end:r(3,5),label:'Werkplanung TGA',ownerId:'o4'},
      {id:'i6',sectionId:'s1b',row:1,type:'bar',start:r(2,0),end:r(7,5),label:'Detailplanung Fassade',ownerId:'o1',status:'erledigt'},
      {id:'i7',sectionId:'s1b',row:2,type:'milestone',date:r(4,2),label:'Freigabe Ausführungspläne',ownerId:'o5'},
      {id:'i8',sectionId:'s2a',row:0,type:'bar',start:r(1,0),end:r(1,2),label:'Baustelleneinrichtung',ownerId:'o3'},
      {id:'i9',sectionId:'s2a',row:0,type:'bar',start:r(1,3),end:r(2,1),label:'Aushub',ownerId:'o3'},
      {id:'i10',sectionId:'s2a',row:1,type:'bar',start:r(2,2),end:r(3,1),label:'Bodenplatte',ownerId:'o3',border:'schwarz',status:'klaerung'},
      {id:'i11',sectionId:'s2a',row:1,type:'bar',start:r(3,3),end:r(3,3),label:'Probe'},
      {id:'i12',sectionId:'s2a',row:2,type:'bar',start:r(4,0),end:r(7,2),label:'Wände und Stützen EG',ownerId:'o3'},
      {id:'i13',sectionId:'s2b',row:0,type:'bar',start:r(5,0),end:r(6,3),label:'Aushub Bauteil B',ownerId:'o3'},
      {id:'i14',sectionId:'s2b',row:1,type:'bar',start:r(6,3),end:r(9,0),label:'Fundamente und Grundleitungen',ownerId:'o3'},
      {id:'i15',sectionId:'s2b',row:0,type:'bar',start:r(8,1),end:r(8,1),label:'Kran',border:'blau'},
      {id:'i16',sectionId:'s2b',row:2,type:'milestone',date:r(10,4),label:'Rohbauabnahme Bauteil A',ownerId:'o5'},
      {id:'i17',sectionId:'s3',row:0,type:'bar',start:r(3,0),end:r(6,5),label:'Ausschreibung Trockenbau',ownerId:'o1'},
      {id:'i18',sectionId:'s3',row:0,type:'milestone',date:r(7,3),label:'Vergabe Trockenbau',ownerId:'o5'},
      {id:'i19',sectionId:'s3',row:1,type:'bar',start:r(9,0),end:r(14,5),label:'Trockenbau EG–2.OG'},
    ],
    links:[ {from:'i8',to:'i9'},{from:'i9',to:'i10'},{from:'i10',to:'i12'} ],  // werden in Schritt 3 gezeichnet
  };
}
function normalize(d){
  d.owners=d.owners||[]; d.links=d.links||[]; d.items=d.items||[]; d.sections=d.sections||[];
  for(const i of d.items){   // frühere Schriftfarbe → Status
    if(i.textColor==='rot') i.status='klaerung'; else if(i.textColor==='blau') i.status='erledigt';
    delete i.textColor;
  }
  for(const s of d.sections){
    const mx=Math.max(-1,...d.items.filter(i=>i.sectionId===s.id).map(i=>i.row|0));
    s.rows=Math.max(s.rows|0, mx+1);
  }
  return d;
}
/* ================= Projekte =================
   Index: tp:projects [{id,title,modified}] · Daten: tp:p:<id> · je Fenster ein Projekt über #projekt=<id> */
const PKEY = id => 'tp:p:'+id;
let projects = [], curId = null, data = null;
const collapsed = new Set();
function projFromHash(){ const m=location.hash.match(/projekt=([\w-]+)/); return m?m[1]:null; }
function emptyProject(title){
  return {id:uid(),title,owners:[],links:[],items:[],bl:selStates.slice(),
    sections:[{id:uid(),title:'Abschnitt 1',order:1,rows:2}]};
}
function storeProject(d){
  d.modified=Date.now();
  const ok=store.set(PKEY(d.id),d);
  projects=store.get('tp:projects',[]);
  const e=projects.find(p=>p.id===d.id);
  if(e){ e.title=d.title; e.modified=d.modified; } else projects.push({id:d.id,title:d.title,modified:d.modified});
  store.set('tp:projects',projects);
  return ok;
}

function saveCollapsed(){ store.set('tp:collapsed:'+curId,[...collapsed]); }

const byId = id => data.items.find(i=>i.id===id);
const secById = id => data.sections.find(s=>s.id===id);
const ownerById = id => data.owners.find(o=>o.id===id);
function fillOf(it){ const o=it.ownerId&&ownerById(it.ownerId); return o?o.color:'hellgelb'; }

function hexRgb(h){ const n=parseInt(h.slice(1),16); return [n>>16&255,n>>8&255,n&255]; }
function tint(h,a){ const [r,g,b]=hexRgb(h); const m=c=>Math.round(c+(255-c)*a); return `rgb(${m(r)},${m(g)},${m(b)})`; }
function textOn(h){ const [r,g,b]=hexRgb(h); return (0.299*r+0.587*g+0.114*b)>150?'#1f2933':'#fff'; }
const esc = s => String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

function kids(pid){ return data.sections.filter(s=>(s.parentId||null)===pid).sort((a,b)=>a.order-b.order); }
function subtree(sec){ return [sec].concat(...kids(sec.id).map(subtree)); }
function descendantItems(sec){ const ids=new Set(subtree(sec).map(s=>s.id)); return data.items.filter(i=>ids.has(i.sectionId)); }
function depthOf(sec){ return sec.parentId?1+depthOf(secById(sec.parentId)):0; }
/* Abschnittsfarbe: Palettenname oder (ältere Projekte) Hex-Wert; ohne Wahl hellgrau */
function bandColor(sec){ return !sec.color ? SEC_DEFAULT : (PALETTE[sec.color] ? PALETTE[sec.color][1] : sec.color); }

function itemDates(it){ return it.type==='milestone' ? fmtY(D(it.date)) : fmt(D(it.start))+' – '+fmtY(D(it.end)); }

const endDate = it => D(it.type==='milestone'?it.date:it.end);

function dRange(it){ return it.type==='milestone' ? [it.date,it.date] : [it.start,it.end]; }

function sectionOptions(cur){
  const out=[];
  (function w(pid,dep){ for(const s of kids(pid)){ out.push(`<option value="${s.id}"${s.id===cur?' selected':''}>${'  '.repeat(dep)}${dep?'└ ':''}${esc(s.title)}</option>`); w(s.id,dep+1); } })(null,0);
  return out.join('');
}

function newOwner(name){
  const used=new Set(data.owners.map(o=>o.color));
  const free=Object.keys(PALETTE).filter(k=>k!=='hellgelb').find(k=>!used.has(k))||'grau';
  const o={id:uid(),name,color:free}; data.owners.push(o); return o;
}

function addSection(parentId,title,order){
  const sib=kids(parentId);
  const s={id:uid(),title,order:order??((sib.length?sib[sib.length-1].order:0)+1),rows:1};
  if(parentId) s.parentId=parentId;
  data.sections.push(s);
  kids(parentId).forEach((x,i)=>x.order=i+1);
  return s;
}

function swapOrder(sib,a,b){ sib.forEach((x,i)=>x.order=i+1); [sib[a].order,sib[b].order]=[sib[b].order,sib[a].order]; }
function compactRows(sec){
  const used=[...new Set(data.items.filter(i=>i.sectionId===sec.id).map(i=>i.row))].sort((a,b)=>a-b);
  const map=new Map(used.map((r,i)=>[r,i]));
  data.items.forEach(i=>{ if(i.sectionId===sec.id) i.row=map.get(i.row); });
  sec.rows=used.length;
}

function secPath(id){ const s=secById(id); if(!s) return ''; return s.parentId?secPath(s.parentId)+' › '+s.title:s.title; }

const safeName = s => (s||'Terminplan').replace(/[\\/:*?"<>|]+/g,'_').trim();

/* ================= Aufgaben aus dem Protokoll-Board =================
   Nur lesend: Der Terminplan liest die Board-Daten (IndexedDB „protokollboard“ im selben Browser) oder eine .board.json-Datei.
   data.board = {id,name,sid} (gewähltes Board, je Projekt) · item.src = {b,card,due,owner,done,label,todo,text} = Stand bei der Übernahme */
const PB={w:null,list:[],file:false,err:'',forId:null,open:false,sel:new Set(),target:null,seq:0};


/* Kartentext verstehen – wie im Board (splitTopic, sentences, parse) */
const PB_ABBR=/^(Hr|Fr|Dr|Nr|ca|bzw|ggf|evtl|inkl|zzgl|z\.B|u\.a|d\.h|s\.o|s\.u|o\.ä|Str|Tel|vgl|usw|etc|Abs|Abschn|Kap|Pos|Prof|Dipl|Ing|Mio|Mrd|Tsd|lt|gem|bspw|max|min|ggü|Std|Min|Jan|Feb|Mrz|Apr|Jun|Jul|Aug|Sep|Sept|Okt|Nov|Dez|techn|kaufm|kfm|allg|bzgl|betr|gepl|vorauss|voraussichtl|erforderl|ehem|jew|entspr|insb|insbes|sog|ggfs|mtl|jährl|tägl|wöchentl|monatl|zzt|zz|Anl|Ang|Abt|Abtlg|Fa|Proj|Az|Mitarb|Pers|Verw|vorh|vorl|zw|zust|org|öffentl|priv|Hrsg|Bd|St|u\.U|z\.T|z\.Zt|i\.d\.R|o\.g|u\.g|i\.A|i\.V)\.$/i;
const PB_ABBR2=/^[a-zäöüß]{2,}(chn|tl|gl|fm|rl|lg|tlg|chtl)\.$/;
const PB_START=/^(Der|Die|Das|Den|Dem|Ein|Eine|Es|Er|Sie|Wir|Man|Dazu|Danach|Daher|Außerdem|Zudem|Anschließend|Bis|Am|Im|Ab|Hierzu|Herrn?|Frau|Hr\.|Fr\.|Dr\.)(?![\p{L}])/u;
const PB_INFO=/(?:^|[\s.;,:–—-])\(?nur\s+info\)?[.!]?\s*$/i;
function pbSentences(t){
  const out=[];
  String(t).split(/\n+/).forEach(line=>{
    let start=0, m; const re=/[.!?](?=\s+[A-ZÄÖÜ„"(\[\d])/g;
    while((m=re.exec(line))){
      const before=line.slice(start,m.index+1), lw=(before.match(/(\S+)$/)||['',''])[1], next=line.slice(m.index+1).trim();
      if(PB_ABBR.test(lw)||PB_ABBR2.test(lw)) continue;
      if((/^[A-ZÄÖÜa-z]\.$/.test(lw)||/^\(?\d{1,2}\.(\d{1,2}\.)?$/.test(lw)) && !PB_START.test(next)) continue;
      out.push(before.trim()); start=m.index+1;
    }
    const rest=line.slice(start).trim(); if(rest) out.push(rest);
  });
  return out;
}
function pbParse(c){
  const text=String(c.text||'').replace(/⟦[gnrb]:/g,'').replace(/⟧/g,'').trim();
  let topic='', body=text;
  const m=text.match(/^([^:\n]{1,60}?):\s*([\s\S]*)$/);
  if(m){ const tp=m[1].trim(); if(tp && tp.split(/\s+/).length<=6 && !(/\d$/.test(tp)&&/^\d/.test(m[2])) && !/^(Owner|Verantwortlich|Zuständig)$/i.test(tp)){ topic=tp; body=m[2].trim(); } }
  if(PB_INFO.test(body)) return {info:true};
  const ss=pbSentences(body);
  const todo = ss.length>=2 ? ss[ss.length-1] : (ss.length===1&&(c.owner||c.due) ? ss[0] : '');
  return {topic,todo,text,info:false};
}
const pbCut=(s,n)=>s.length>n ? s.slice(0,n).replace(/\s+\S*$/,'')+' …' : s;
/* Alle Aufgaben eines Boards: [{id,sid,series,rub,label,todo,text,owner,due,done}] in Board-Reihenfolge */
function pbTasks(w){
  const out=[];
  for(const s of (w&&w.series)||[]){
    const ids=[...new Set([...(s.cols||[]).flat(),...Object.keys(s.rubrics||{})])];
    for(const rid of ids){
      const r=s.rubrics[rid]; if(!r) continue;
      for(const cid of r.cards||[]){
        const c=s.cards&&s.cards[cid]; if(!c) continue;
        const p=pbParse(c); if(p.info||!(p.todo||c.owner||c.due)) continue;
        const due=/^\d{4}-\d{2}-\d{2}$/.test(c.due||'')?c.due:'';
        out.push({id:c.id,sid:s.id,series:s.title||'Ohne Titel',rub:r.name||'Ohne Rubrik',label:p.topic||pbCut(p.todo||p.text,60),
          todo:p.todo,text:p.text,owner:(c.owner||'').trim(),due,done:!!c.done});
      }
    }
  }
  return out;
}

/* Lesen aus dem Browser-Speicher des Boards. Gibt es ihn nicht, wird nichts angelegt. */
function pbRead(keys){
  return new Promise((res,rej)=>{
    let r, missing=false; try{ r=indexedDB.open('protokollboard'); }catch(e){ rej(e); return; }
    r.onupgradeneeded=()=>{ missing=true; r.transaction.abort(); };
    r.onerror=e=>{ e.preventDefault(); missing?res(null):rej(r.error); };
    r.onsuccess=()=>{
      const db=r.result; db.onversionchange=()=>db.close();
      try{
        const t=db.transaction('kv'), st=t.objectStore('kv'), out={};
        keys.forEach(k=>{ const q=st.get(k); q.onsuccess=()=>{ out[k]=q.result??null; }; });
        t.oncomplete=()=>{ db.close(); res(out); }; t.onerror=()=>{ db.close(); rej(t.error); };
      }catch(e){ db.close(); rej(e); }
    };
  });
}
async function pbLoad(){
  const seq=++PB.seq, sel=data.board, pid=curId;
  if(PB.file && PB.w && sel && sel.id===PB.w.id){ pbShow(); return; }       // Stand aus einer Datei: erst mit neuer Datei aktualisieren
  let list=[], w=null, err='';
  try{
    const o=await pbRead(['pb:projects'].concat(sel?['pb:w:'+sel.id]:[]));
    list=(o&&o['pb:projects'])||[]; w=sel&&o?o['pb:w:'+sel.id]:null;
  }catch(e){ err=(e&&e.message)||String(e); }
  if(seq!==PB.seq || pid!==curId) return;                                    // inzwischen überholt
  const stand=JSON.stringify([pid,sel&&sel.id,list,w,err]); if(stand===PB.stand && !PB.file) return;   // nichts Neues: Liste nicht neu aufbauen
  PB.stand=stand; PB.list=list; PB.w=w; PB.err=err; PB.file=false; pbShow();
}
function pbLinked(){ const m=new Map(); if(data.board) data.items.forEach(i=>{ if(i.src&&i.src.b===data.board.id&&!m.has(i.src.card)) m.set(i.src.card,i); }); return m; }
const pbSrc=t=>({b:PB.w.id,card:t.id,due:t.due,owner:t.owner,done:t.done,label:t.label,todo:t.todo,text:t.text});
const pbOwnerName=it=>{ const o=it.ownerId&&ownerById(it.ownerId); return o?o.name:''; };
const sameName=(a,b)=>a.trim().toLowerCase()===b.trim().toLowerCase();

/* Abweichungen: im Board seit der Übernahme geändert und im Plan noch nicht so eingetragen */
function pbChanges(){
  if(!PB.w||!data.board||PB.w.id!==data.board.id) return [];
  const byCard=new Map(pbTasks(PB.w).map(t=>[t.id,t])), raw=new Set(PB.w.series.flatMap(s=>Object.keys(s.cards||{}))), out=[];
  for(const it of data.items){
    const s=it.src; if(!s||s.b!==PB.w.id) continue;
    const t=byCard.get(s.card);
    if(!t){ if(!s.gone && statusOf(it)!=='erledigt') out.push({it,gone:true,noTask:raw.has(s.card)}); continue; }
    const d=[];
    if(t.due!==s.due && t.due!==iso(endDate(it))) d.push(['Termin',fmtY(endDate(it)),t.due?fmtY(D(t.due)):'kein Termin mehr']);
    if(!sameName(t.owner,s.owner) && !sameName(t.owner,pbOwnerName(it))) d.push(['Owner',pbOwnerName(it)||'ohne',t.owner||'ohne']);
    if(t.done!==s.done && t.done!==(statusOf(it)==='erledigt')) d.push(['Status',STATUS[statusOf(it)][0],t.done?'Erledigt':'wieder offen']);
    if(t.label!==s.label && t.label!==it.label) d.push(['Text',it.label||'(ohne Text)',t.label]);
    if(t.todo!==s.todo) d.push(['To-do',s.todo||'–',t.todo||'–']);
    if(d.length) out.push({it,t,d});
  }
  return out;
}
function pbSetOwner(it,name){
  if(!name){ delete it.ownerId; return; }
  it.ownerId=(data.owners.find(o=>sameName(o.name,name))||newOwner(name)).id;
}
/* Übernehmen: Balken von einer Arbeitswoche, der am Termin endet (oder ab der Stelle, an der losgelassen wurde) */
function pbItem(t,start){
  const it={id:uid(),sectionId:null,row:0,type:'bar',label:t.label,src:pbSrc(t)};
  if(start){ it.start=iso(start); it.end=iso(addWd(start,WD-1)); }
  else{ it.end=t.due; it.start=iso(addWd(D(t.due),-(WD-1))); }
  if(t.owner) pbSetOwner(it,t.owner);
  return it;
}
