#!/usr/bin/env node
/* Erzeugt den gemeinsamen Kern (core.js) einer App aus ihrer Desktop-Datei.
   Aufruf: node tools/kern.js <desktop.html> <namen.txt> <core.js>
   namen.txt: je Zeile ein Name einer Funktion/Konstante/Variable aus dem Haupt-Script der Desktop-Datei (# = Kommentar).
   Übernommen werden genau diese Deklarationen, in der Reihenfolge der Desktop-Datei. Verweist eine davon auf eine
   andere Deklaration der Desktop-Datei, die nicht in der Liste steht, meldet das Skript es (dann Liste ergänzen
   oder bewusst so lassen, wenn die Handy-Ansicht diesen Namen selbst bereitstellt). */
'use strict';
const fs=require('fs'), path=require('path');
const req=m=>require(require.resolve(m,{paths:[__dirname,process.cwd()]}));
const acorn=req('acorn'), walk=req('acorn-walk');
const [,,htmlF,namesF,outF]=process.argv;
if(!outF){ console.error('Aufruf: node tools/kern.js <desktop.html> <namen.txt> <core.js>'); process.exit(2); }
const html=fs.readFileSync(htmlF,'utf8');
const scripts=[...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
const src=scripts.sort((a,b)=>b.length-a.length)[0];                      // das Haupt-Script ist das längste
const ast=acorn.parse(src,{ecmaVersion:'latest',sourceType:'script'});
const want=new Set(fs.readFileSync(namesF,'utf8').split('\n').map(l=>l.replace(/#.*/,'').trim()).filter(Boolean));
/* Deklarationen auf oberster Ebene und im äußeren { … }-Block */
const stmts=[]; for(const s of ast.body) if(s.type==='BlockStatement') stmts.push(...s.body); else stmts.push(s);
const decl=new Map();   // Name → {node, text}
const namesOf=p=>p.type==='Identifier'?[p.name]:p.type==='ObjectPattern'?p.properties.flatMap(x=>namesOf(x.value||x.argument)):p.type==='ArrayPattern'?p.elements.filter(Boolean).flatMap(namesOf):p.type==='AssignmentPattern'?namesOf(p.left):p.type==='RestElement'?namesOf(p.argument):[];
for(const s of stmts){
  if(s.type==='FunctionDeclaration'||s.type==='ClassDeclaration') decl.set(s.id.name,{node:s,text:src.slice(s.start,s.end)});
  else if(s.type==='VariableDeclaration') for(const d of s.declarations) for(const n of namesOf(d.id))
    decl.set(n,{node:d,text:`${s.kind} ${src.slice(d.start,d.end)};`,stmt:s});
}
const missing=[...want].filter(n=>!decl.has(n));
if(missing.length){ console.error('Nicht in der Desktop-Datei gefunden: '+missing.join(', ')); process.exit(1); }
const picked=[...new Set([...want].map(n=>decl.get(n)))].sort((a,b)=>a.node.start-b.node.start);
/* Abhängigkeiten prüfen */
const warn=new Map();
for(const p of picked){ walk.full(p.node,n=>{ if(n.type==='Identifier'&&decl.has(n.name)&&!want.has(n.name)){ const own=namesOf(p.node.id||{type:'x'}); if(!own.includes(n.name)) (warn.get(n.name)||warn.set(n.name,new Set()).get(n.name)).add(p.node.id?(namesOf(p.node.id)[0]||'?'):'?'); } }); }
const out=`/* Gemeinsamer Kern – AUTOMATISCH ERZEUGT aus ${path.basename(path.dirname(path.resolve(htmlF)))}/${path.basename(htmlF)} mit tools/kern.js.
   Nicht von Hand ändern: Änderungen gehören in die Desktop-Datei, danach Kern neu erzeugen.
   Genutzt von der Handy-Ansicht (mobil.html). */
'use strict';
${picked.map(p=>p.text).join('\n')}
`;
fs.writeFileSync(outF,out);
console.log(`${outF}: ${picked.length} Deklarationen, ${out.split('\n').length} Zeilen`);
if(warn.size) console.log('Hinweis – benutzt, aber nicht im Kern:\n'+[...warn].map(([k,v])=>`  ${k}  (von ${[...v].join(', ')})`).join('\n'));
