#!/usr/bin/env node
/* Neue Desktop-Versionen übernehmen und den Kern der Handy-Ansichten neu erzeugen.
   1. Liegt „Protokoll-Board.html“ oder „Terminplan.html“ im Hauptordner (per GitHub hochgeladen), wird sie zur
      Desktop-Ansicht der App (protokoll/index.html bzw. terminplan/index.html). Dabei kommen nur drei Zeilen in den
      <head>: Weiterleitung aufs Handy und App-Symbol. Der Rest der Datei bleibt genau so, wie er hochgeladen wurde.
   2. core.js jeder App wird aus der Desktop-Ansicht erzeugt (tools/kern.js, Namen in tools/namen-*.txt).
   Aufruf im Hauptordner: node tools/aktualisieren.js   (einmalig vorher: npm install --prefix tools) */
'use strict';
const fs=require('fs'), path=require('path'), {execFileSync}=require('child_process');
const root=path.resolve(__dirname,'..');
const HEAD=`<script>/* Auf dem Handy die Handy-Ansicht öffnen (Desktop-Ansicht erzwingen mit ?desktop) */
if(!/[?&]desktop\\b/.test(location.search)&&Math.min(screen.width,screen.height)<=760&&matchMedia('(pointer:coarse)').matches) location.replace('mobil.html'+location.hash);</script>
<link rel="manifest" href="../manifest.webmanifest"><link rel="apple-touch-icon" href="../icon-180.png"><link rel="icon" href="../icon-192.png">`;
const APPS=[{up:'Protokoll-Board.html',dir:'protokoll',names:'namen-protokoll.txt'},{up:'Terminplan.html',dir:'terminplan',names:'namen-terminplan.txt'}];
for(const a of APPS){
  const up=path.join(root,a.up), desk=path.join(root,a.dir,'index.html');
  if(fs.existsSync(up)){
    let h=fs.readFileSync(up,'utf8');
    if(!h.includes('mobil.html'+"'+location.hash")){
      const m=h.match(/<meta charset=[^>]*>/i); if(!m) throw new Error(a.up+': <meta charset> nicht gefunden');
      h=h.replace(m[0],m[0]+'\n'+HEAD);
    }
    fs.writeFileSync(desk,h); fs.unlinkSync(up); console.log(`${a.up} → ${a.dir}/index.html`);
  }
  execFileSync(process.execPath,[path.join(__dirname,'kern.js'),desk,path.join(__dirname,a.names),path.join(root,a.dir,'core.js')],{stdio:'inherit'});
}
