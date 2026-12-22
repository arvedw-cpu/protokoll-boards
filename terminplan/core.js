/* Gemeinsamer Kern – AUTOMATISCH ERZEUGT aus terminplan/index.html mit tools/kern.js.
   Nicht von Hand ändern: Änderungen gehören in die Desktop-Datei, danach Kern neu erzeugen.
   Genutzt von der Handy-Ansicht (mobil.html). */
'use strict';
const memStore = new Map();
const store = {
  ok: true,
  get(k,def){ try{ const v=localStorage.getItem(k); return v==null?def:JSON.parse(v); }
    catch(e){ return memStore.has(k)?JSON.parse(memStore.get(k)):def; } },
  set(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); return true; }
    catch(e){ memStore.set(k,JSON.stringify(v)); store.ok=false; return false; } },
  del(k){ try{ localStorage.removeItem(k); }catch(e){} memStore.delete(k); }
};
const DAY = 864e5;
const D = s => { const [y,m,d] = s.split('-').map(Number); return new Date(Date.UTC(y,m-1,d)); };
const iso = dt => dt.toISOString().slice(0,10);
const addDays = (dt,n) => new Date(dt.getTime()+n*DAY);
const dow = dt => (dt.getUTCDay()+6)%7;
const monday = dt => addDays(dt,-dow(dt));
const pad = n => String(n).padStart(2,'0');
const fmt = dt => pad(dt.getUTCDate())+'.'+pad(dt.getUTCMonth()+1)+'.';
const fmtY = dt => fmt(dt)+dt.getUTCFullYear();
const fmtYY = dt => fmt(dt)+String(dt.getUTCFullYear()).slice(2);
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
const EPOCH = D('2000-01-03');
let WD = 6;
const wdIndex = d => Math.floor((monday(d)-EPOCH)/(7*DAY))*WD + Math.min(dow(d),WD-1);
const wdFrom = i => { const w=Math.floor(i/WD); return addDays(EPOCH, w*7 + (i-w*WD)); };
const addWd = (d,n) => wdFrom(wdIndex(d)+n);
const wdBetween = (a,b) => wdIndex(b)-wdIndex(a);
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
const FER={cache:{},loading:new Set(),failed:new Set(),err:null};
const FER_COL={full:'#ebedf0',part:'#f1f2f5'};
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
const PALETTE = {
  hellgelb:['Hellgelb','#FFF38A'], dunkelgelb:['Dunkelgelb','#D9A400'], orange:['Orange','#F57C00'],
  rot:['Rot','#D32F2F'], rosa:['Rosa','#F8BBD0'], violett:['Violett','#7B1FA2'], flieder:['Flieder','#C9A7EB'], braun:['Braun','#7B4A2A'],
  eisblau:['Eisblau','#D3E6F8'], hellblau:['Hellblau','#90CAF9'], mittelblau:['Mittelblau','#3A78C9'], dunkelblau:['Dunkelblau','#1A3A8F'],
  tuerkis:['Türkis','#00B3A4'], hellgruen:['Hellgrün','#A5D66F'], dunkelgruen:['Dunkelgrün','#1B5E20'], weiss:['Weiß','#FFFFFF'],
  hellgrau:['Hellgrau','#D9DCE0'], grau:['Grau','#9E9E9E'], dunkelgrau:['Dunkelgrau','#5E646C'], schwarz:['Schwarz','#1E1E1E'],
};
const PALE = new Set(['hellgelb','weiss','eisblau','hellgrau']);
const BORDERS = {rot:['Rot','#D32F2F'], blau:['Blau','#1565C0'], gruen:['Grün','#2E7D32'], schwarz:['Schwarz','#111111']};
const STATUS = {
  bestaetigt:['Termin von Owner bestätigt',null,'schwarz/weiß'],
  erledigt:['Erledigt','#1565C0','blau'],
  klaerung:['Klärung / Anpassung erforderlich','#D32F2F','rot'],
};
const statusOf = it => STATUS[it.status] ? it.status : 'bestaetigt';
const statusColor = it => STATUS[statusOf(it)][1];
function relLum(h){ return hexRgb(h).map(c=>{ c/=255; return c<=0.03928?c/12.92:Math.pow((c+0.055)/1.055,2.4); }).reduce((s,c,i)=>s+c*[0.2126,0.7152,0.0722][i],0); }
function contrast(a,b){ const x=relLum(a), y=relLum(b); return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05); }
const SEC_DEFAULT = '#9aa3ad';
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
    const mx=Math.max(-1,...d.items.filter(i=>i.sectionId===s.id&&i.wk!==false).map(i=>i.row|0));
    s.rows=Math.max(s.rows|0, mx+1);
  }
  if(d.frame){
    const f=d.frame; f.sections=f.sections||[]; f.cats=f.cats||[]; f.months=Math.min(24,Math.max(6,f.months|0||12));
    if(!/^\d{4}-\d{2}$/.test(f.start||'')){ const t=todayUTC(); f.start=t.getUTCFullYear()+'-'+pad(t.getUTCMonth()+1); }
    for(const s of f.sections){
      const mx=Math.max(-1,...d.items.filter(i=>i.rt&&i.fSec===s.id).map(i=>i.fRow|0));
      s.rows=Math.max(s.rows|0, mx+1);
    }
  }
  return d;
}
const PKEY = id => 'tp:p:'+id;
let projects = [];
let curId = null;
let data = null;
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
const secById = id => data.sections.find(s=>s.id===id) || (data.frame ? data.frame.sections.find(s=>s.id===id) : undefined);
const ownerById = id => data.owners.find(o=>o.id===id);
function fillOf(it){ const o=it.ownerId&&ownerById(it.ownerId); return o?o.color:'hellgelb'; }
const VW={key:'w',sk:'sectionId',rk:'row',host:'body',secs:()=>data.sections,setSecs:a=>{ data.sections=a; }};
const VR={key:'r',sk:'fSec',rk:'fRow',host:'rbody',secs:()=>data.frame?data.frame.sections:[],setSecs:a=>{ data.frame.sections=a; }};
let V=VW;
const frameOn=()=>!!(data&&data.frame&&data.frame.on);
const inView=(it,v=V)=>v.key==='w' ? it.wk!==false : !!(it.rt&&frameOn());
const R_NONE='#B4C0CE';
const catById=id=>data.frame&&data.frame.cats.find(c=>c.id===id);
function frameFill(it){ const c=it.cat&&catById(it.cat); return c?{fk:c.color,fill:PALETTE[c.color][1]}:{fk:'_none',fill:R_NONE}; }
const dispLabel=it=>(it.lock?'🔒 ':'')+(it.label||'');
const R_CATS=[['Planung','hellblau'],['Genehmigung','flieder'],['Ausschreibung / Vergabe','dunkelgelb'],['Bauausführung','orange'],['Abnahme / Übergabe','dunkelgruen']];
function initFrame(){
  const t=todayUTC(), map=new Map();
  data.sections.forEach(s=>map.set(s.id,uid()));
  const hasKids=id=>data.sections.some(x=>x.parentId===id);
  data.frame={on:true,start:t.getUTCFullYear()+'-'+pad(t.getUTCMonth()+1),months:12,
    cats:R_CATS.map(([name,color])=>({id:uid(),name,color})),
    sections:data.sections.map(s=>{ const n={id:map.get(s.id),src:s.id,title:s.title,order:s.order,rows:hasKids(s.id)?0:1}; if(s.parentId) n.parentId=map.get(s.parentId); if(s.color) n.color=s.color; return n; })};
}
function frameSecFor(it){
  const fs=data.frame.sections, ws=secById(it.sectionId);
  let s=ws&&fs.find(f=>f.src===ws.id); if(!s&&ws&&ws.parentId) s=fs.find(f=>f.src===ws.parentId);
  if(s){ const leaf=fs.filter(f=>f.parentId===s.id).sort((a,b)=>a.order-b.order)[0]; if(!s.rows&&leaf) s=leaf; }
  return s||fs.find(f=>!fs.some(x=>x.parentId===f.id))||fs[0]||null;
}
function weekSecFor(it){
  const f=secById(it.fSec), ws=data.sections;
  let s=f&&f.src&&ws.find(x=>x.id===f.src);
  return s||ws.find(x=>!ws.some(y=>y.parentId===x.id))||ws[0]||null;
}
const nearMonday=d=>dow(d)<=3?monday(d):addDays(monday(d),7);
function hexRgb(h){ const n=parseInt(h.slice(1),16); return [n>>16&255,n>>8&255,n&255]; }
function tint(h,a){ const [r,g,b]=hexRgb(h); const m=c=>Math.round(c+(255-c)*a); return `rgb(${m(r)},${m(g)},${m(b)})`; }
function textOn(h){ const [r,g,b]=hexRgb(h); return (0.299*r+0.587*g+0.114*b)>150?'#1f2933':'#fff'; }
const esc = s => String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function kids(pid){ return V.secs().filter(s=>(s.parentId||null)===pid).sort((a,b)=>a.order-b.order); }
function subtree(sec){ return [sec].concat(...kids(sec.id).map(subtree)); }
function descendantItems(sec){ const ids=new Set(subtree(sec).map(s=>s.id)); return data.items.filter(i=>inView(i)&&ids.has(i[V.sk])); }
function depthOf(sec){ return sec.parentId?1+depthOf(secById(sec.parentId)):0; }
function bandColor(sec){ return !sec.color ? SEC_DEFAULT : (PALETTE[sec.color] ? PALETTE[sec.color][1] : sec.color); }
const MON_N=['Jan','Feb','Mär','Apr','Mai','Jun','Jul','Aug','Sep','Okt','Nov','Dez'];
const MON_L=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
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
  V.secs().push(s);
  kids(parentId).forEach((x,i)=>x.order=i+1);
  return s;
}
function swapOrder(sib,a,b){ sib.forEach((x,i)=>x.order=i+1); [sib[a].order,sib[b].order]=[sib[b].order,sib[a].order]; }
function compactRows(sec){
  const S=V.sk, R=V.rk, mine=i=>inView(i)&&i[S]===sec.id;
  const used=[...new Set(data.items.filter(mine).map(i=>i[R]))].sort((a,b)=>a-b);
  const map=new Map(used.map((r,i)=>[r,i]));
  data.items.forEach(i=>{ if(mine(i)) i[R]=map.get(i[R]); });
  sec.rows=used.length;
}
function newCat(name){
  const used=new Set(data.frame.cats.map(c=>c.color));
  const free=Object.keys(PALETTE).filter(k=>k!=='weiss').find(k=>!used.has(k))||'grau';
  const c={id:uid(),name,color:free}; data.frame.cats.push(c); return c;
}
const fmtMonth=s=>{ const [y,m]=s.split('-').map(Number); return MON_L[m-1]+' '+y; };
function frameEndLabel(){ const f=data.frame, [y,m]=f.start.split('-').map(Number), e=new Date(Date.UTC(y,m-2+f.months,1)); return MON_L[e.getUTCMonth()]+' '+e.getUTCFullYear(); }
function frameLegend(){
  const its=data.items.filter(i=>i.rt), used=new Set(its.map(i=>i.cat));
  const out=data.frame.cats.filter(c=>used.has(c.id)).map(c=>({c:PALETTE[c.color][1],t:c.name}));
  if(its.some(i=>!i.cat||!catById(i.cat))) out.push({c:R_NONE,t:'ohne Kategorie'});
  if(its.some(i=>i.lock)) out.push({c:null,t:'🔒 gesperrt'});
  return out;
}
function secPath(id){ const s=secById(id); if(!s) return ''; return s.parentId?secPath(s.parentId)+' › '+s.title:s.title; }
const safeName = s => (s||'Terminplan').replace(/[\\/:*?"<>|]+/g,'_').trim();
const PB={w:null,list:[],file:false,err:'',forId:null,open:false,sel:new Set(),target:null,seq:0};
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
const PB_MON='januar|jänner|februar|märz|maerz|april|mai|juni|juli|august|september|oktober|november|dezember|jan|jän|feb|mär|mrz|apr|jun|jul|aug|sept|sep|okt|nov|dez';
const PB_CUT_RE=(()=>{
  const prep='(?:bis\\s+(?:spätestens\\s+)?(?:zum|zur|am|ende|anfang|mitte|in)?|spätestens\\s+(?:am|zum|zur|bis|in)?|am|zum|zur|in|ab)';
  const dt=['\\d{1,2}\\.\\s?\\d{1,2}\\.(?:\\d{4}|\\d{2})?(?!\\d)',`\\d{1,2}\\.?\\s+(?:${PB_MON})\\.?(?:\\s+\\d{4})?`,'kw\\s?\\d{1,2}(?:\\s?\\/\\s?\\d{2,4})?',
    `(?:anfang|mitte|ende)\\s+(?:${PB_MON})(?:\\s+\\d{4})?`,'übermorgen|morgen|heute',
    '(?:(?:nächste[nmr]?|kommende[nmr]?|übernächste[nmr]?)\\s+)?(?:sonntag|montag|dienstag|mittwoch|donnerstag|freitag|samstag)',
    '(?:(?:anfang|mitte|ende)\\s+)?(?:der\\s+)?(?:nächsten|nächste|kommenden|kommende|übernächsten|übernächste)\\s+woche',
    'ende\\s+(?:der|dieser)\\s+woche|diese[rn]?\\s+woche|wochenende','monatsende|ende\\s+(?:des|dieses)\\s+monats|(?:ende\\s+)?(?:des\\s+)?(?:nächsten|kommenden)\\s+monats|nächsten\\s+monat',
    '(?:\\d+|eine[mnr]?|ein|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn)\\s+(?:tag|tagen|woche|wochen|monat|monaten)',
    '(?:(?:der|dem)\\s+)?(?:nächste[nmr]?|kommende[nmr]?|folgende[nmr]?)\\s+(?:besprechung|termin|sitzung|jour[\\s-]?fixe|jf|runde|baubesprechung|projektbesprechung|treffen)'].join('|');
  return new RegExp(`(?<![\\p{L}\\d])(?:${prep}\\s*)?(?:${dt})(?![\\p{L}\\d])`,'giu');   // anders als im Board: jede Terminangabe, auch ohne Präposition
})();
const pbTidy=s=>s.replace(/\s{2,}/g,' ').replace(/\s+([,.;:!?)])/g,'$1').replace(/\(\s*\)/g,'').replace(/,\s*(?=[,.;]|$)/g,'').replace(/^[\s,;:–-]+|[\s,;:–-]+$/g,'').trim();
const pbEscRe=s=>String(s).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
function pbVariants(p){
  const out=new Set(), add=s=>{ s=String(s||'').trim(); if(s.length>=2) out.add(s); };
  add(p.name); add(p.short);
  const core=String(p.name||'').replace(/^(Hr\.|Fr\.|Herrn?|Frau|Dr\.)\s+/i,'').trim(); add(core);
  const ws=core.split(/\s+/).filter(Boolean), firm=/\b(GmbH|AG|KG|mbH|GbR|e\.V\.|Amt|Stadt)\b/.test(core);
  if(!firm&&ws.length>=2){ const last=ws[ws.length-1]; ['Hr.','Herr','Herrn','Fr.','Frau'].forEach(x=>add(x+' '+last)); if(last.length>=3) add(last);
    const first=ws[0]; if(first.length>=3&&/^[A-ZÄÖÜ][\p{Ll}\-]+$/u.test(first)) add(first); }
  else if(!firm&&ws.length===1&&/^(Hr\.|Fr\.|Herrn?|Frau)\s/i.test(p.name||'')) ['Hr.','Herr','Herrn','Fr.','Frau'].forEach(x=>add(x+' '+core));
  return [...out];
}
const PB_IRREG=[['nimmt','nehmen'],['gibt','geben'],['lädt','laden'],['lässt','lassen'],['hält','halten'],['trifft','treffen'],['liest','lesen'],['sieht','sehen'],['spricht','sprechen'],['fährt','fahren'],['trägt','tragen'],['schlägt','schlagen'],['hilft','helfen'],['wirft','werfen'],['empfiehlt','empfehlen'],['misst','messen'],['vergisst','vergessen'],['weiß','wissen'],['tritt','treten'],['bricht','brechen'],['stößt','stoßen'],['fällt','fallen'],['läuft','laufen'],['wäscht','waschen'],['schläft','schlafen'],['brät','braten'],['rät','raten']];
const PB_MODAL=/^(wird|werden|soll|sollen|sollte|muss|müssen|kann|können|will|möchte|darf)$/;
const PB_PARTS=new Set('ab an auf aus bei ein fest mit nach vor zu zurück vorbei weiter bereit dar her hin los frei zusammen durch fort hinzu weg vorab nach fertig klar'.split(' '));
function pbInf(w){
  const l=w.toLowerCase();
  if(l==='hat') return 'haben'; if(l==='ist') return 'sein'; if(l==='tut') return 'tun';
  for(const [k,v] of PB_IRREG) if(l===k||(l.endsWith(k)&&l.length>k.length+1)) return l.slice(0,l.length-k.length)+v;
  if(/en$/.test(l)) return l; if(/iert$/.test(l)) return l.slice(0,-1)+'en';
  if(/[^i]e[lr]t$/.test(l)) return l.slice(0,-1)+'n'; if(/et$/.test(l)) return l.slice(0,-1)+'n'; if(/t$/.test(l)) return l.slice(0,-1)+'en';
  return '';
}
const PB_SUB='dass|damit|die|der|das|den|dem|deren|dessen|welche[rnms]?|wenn|ob|sobald|sodass|so dass|um|weil|nachdem|bevor|falls|sofern|wie|wo|was|da|während|indem|bis|aber|jedoch|zumal|insbesondere|inkl\\.|ggf\\.|sowie|und';
function pbCutOwner(s,owner,people){
  s=pbTidy(String(s).replace(/\(?\s*(?:Owner|Verantwortlich|Zuständig)\s*:\s*[^,;()]+\)?/gi,' ').replace(/\s*(?:→|->)\s*[^,;()→]+$/,''));   // „→ Fr. Yilmaz“ am Ende (auch mit Punkt im Namen)
  const p=owner&&(people||[]).find(x=>pbVariants(x).some(v=>sameName(v,owner)));
  const names=[...new Set([owner,...(p?pbVariants(p):[])].filter(Boolean))].sort((a,b)=>b.length-a.length);
  // Owner im Satz, auch zwei Personen („Hr. Meier und Fr. Roth prüfen …“) oder eine Firma
  const O=names.length?`(?:(?:Herrn?|Frau|Hr\\.|Fr\\.|Dr\\.)\\s+)?(?:${names.map(pbEscRe).join('|')})`:'(?!x)x';
  const ANY=`(?:${O}|(?:(?:Herrn?|Frau|Hr\\.|Fr\\.|Dr\\.)\\s+)?\\p{Lu}[\\p{L}\\-]+(?:\\s+(?:GmbH|AG|KG|GbR|mbH))?)`;
  const WHO=`${O}(?:\\s+(?:und|&)\\s+${ANY})?`;
  let m=s.match(new RegExp(`^${WHO}\\s+(\\p{Ll}[\\p{L}ß]*)(?:\\s+([\\s\\S]*))?$`,'u')), verb, rest;
  if(m){ verb=m[1]; rest=m[2]||''; }
  else { m=s.match(new RegExp(`^(\\p{Lu}[\\p{Ll}ß]*)\\s+${WHO}(?:\\s+([\\s\\S]*))?$`,'u')); if(!m) return s; verb=m[1].toLowerCase(); rest=m[2]||''; }
  let main=rest.replace(/[.!]+$/,'').trim(), out;
  if(PB_MODAL.test(verb)){ if(!/\p{Ll}+en$/u.test(main.split(/\s+/).pop()||'')) return s; out=main; }
  else { const inf=pbInf(verb); if(!inf) return s;
    const ws=main?main.split(/\s+/):[], last=ws[ws.length-1];
    out=(last&&PB_PARTS.has(last)&&ws.length>1)?[...ws.slice(0,-1),last+inf].join(' '):[...ws,inf].join(' '); }
  out=pbTidy(out); return out||s;
}
function pbShort(s,owner,people){
  s=String(s||'').replace(/\s*\n\s*/g,' ').trim(); if(!s) return '';
  const orig=s;
  s=pbTidy(s.replace(/\([^()]*\)/g,' '));                                        // Klammern
  { const t=pbTidy(s.replace(PB_CUT_RE,' ')); if(t) s=/^\p{Ll}/u.test(t)&&/^\p{Lu}/u.test(s)?t.charAt(0).toUpperCase()+t.slice(1):t; }   // Termin („Bis Freitag prüft …“ → „Prüft …“)
  // Nebensatz und Anhängsel nach Komma oder Gedankenstrich („…, damit …“, „… – siehe Anlage“) – vor der Umstellung,
  // damit das Verb ans Ende des Hauptsatzes kommt. Nicht bei Aufzählungen mit Vorsilbe am Schluss („stimmt Termin, Budget ab“)
  const endW=(s.replace(/[.!]+$/,'').trim().split(/\s+/).pop()||'');
  if(!(PB_PARTS.has(endW)&&/,\s/.test(s))){
    const ci=s.search(new RegExp(`(?:,|\\s[–—-])\\s+(?=(?:${PB_SUB})(?![\\p{L}]))|\\s[–—]\\s|;`,'u')); if(ci>8) s=s.slice(0,ci);
  }
  if(owner) s=pbCutOwner(s,owner,people);                                           // Owner, Infinitiv
  // Füllwörter
  s=s.replace(/(?<![\p{L}])(?:noch\s+einmal|bitte|noch|nochmals|nochmal|erneut|zeitnah|umgehend|kurzfristig|schnellstmöglich|schnellstens|möglichst|ggf\.|ggfs\.|gegebenenfalls|evtl\.|eventuell|jeweils|auch|bereits|schon|dann|nun|jetzt|entsprechend|final|abschließend|zunächst|vorab)(?![\p{L}.])/giu,' ');
  s=pbTidy(s).replace(/[.!]+$/,'');
  s=s.replace(/^(?:es\s+)?(?:wird|werden|soll|sollen|muss|müssen)\s+(\S[\s\S]*?)\s+(\p{Ll}+(?:en|t))(?:\s+werden)?$/iu,'$1 $2');   // „Soll die Liste ergänzen“
  // „Die Spielflächen sind mit dem Amt abzustimmen“ / „… ist zu prüfen“ → „Spielflächen mit dem Amt abstimmen“
  s=s.replace(/^(.+?)\s+(?:ist|sind)\s+(?:(.+?)\s+)?(?:zu\s+(\p{Ll}+en)|(\p{Ll}+?)zu(\p{Ll}+en))$/u,(m,a,b,v,pre,v2)=>(v||PB_PARTS.has(pre))?[a,b,v||pre+v2].filter(Boolean).join(' '):m);
  s=s.replace(/^(?:[Dd](?:er|ie|as|en|em|es)|[Ee]in(?:e|en|em|er)?)\s+(?=\p{Lu})/u,'');   // Artikel am Anfang, nur vor einem Hauptwort („Das überarbeitete Angebot“ bleibt)
  s=pbTidy(s); if(!s) s=pbTidy(orig);
  s=s.charAt(0).toUpperCase()+s.slice(1);
  return pbCut(s,50);
}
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
        out.push({id:c.id,sid:s.id,series:s.title||'Ohne Titel',rub:r.name||'Ohne Rubrik',label:pbShort(p.todo,(c.owner||'').trim(),s.people)||p.topic||pbCut(p.text,50),
          todo:p.todo,text:p.text,owner:(c.owner||'').trim(),due,done:!!c.done});
      }
    }
  }
  return out;
}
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
function pbLinked(){ const m=new Map(); if(data.board) data.items.forEach(i=>{ if(i.src&&i.src.b===data.board.id&&!m.has(i.src.card)) m.set(i.src.card,i); }); return m; }
const pbSrc=t=>({b:PB.w.id,card:t.id,due:t.due,owner:t.owner,done:t.done,label:t.label,todo:t.todo,text:t.text});
const pbOwnerName=it=>{ const o=it.ownerId&&ownerById(it.ownerId); return o?o.name:''; };
const sameName=(a,b)=>a.trim().toLowerCase()===b.trim().toLowerCase();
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
function pbItem(t,start){
  const it={id:uid(),sectionId:null,row:0,type:'bar',label:t.label,src:pbSrc(t)};
  if(start){ it.start=iso(start); it.end=iso(addWd(start,WD-1)); }
  else{ it.end=t.due; it.start=iso(addWd(D(t.due),-(WD-1))); }
  if(t.owner) pbSetOwner(it,t.owner);
  return it;
}
