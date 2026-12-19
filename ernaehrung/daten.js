/* Startdaten der Ernährungs-App: Zutaten (Richtwerte je 100 g) und die ersten Rezepte.
   Die App kopiert diese Daten beim ersten Start in den Speicher des Geräts. Danach gelten
   die eigenen Änderungen; neue Einträge aus dieser Datei kommen bei einem Update dazu.

   Zutat: kcal, p = Eiweiß, kh = Kohlenhydrate (ohne Ballaststoffe), f = Fett, bal = Ballaststoffe,
   zu = Zucker (auch natürlicher, z. B. aus Obst). zz = zugesetzter Zucker: 'ja' oder 'pruefen'
   (oft zugesetzt, Etikett prüfen). e = Einheiten in Gramm (EL, TL, Stück …). ml zählt wie g. */
const ERN_DATEN = {
version: 4,
zutaten: [
 // Frühstück
 {id:'hafer_zart', name:'Haferflocken, zart', kcal:370, p:13.5, kh:58.7, f:7, bal:10, zu:0.7, e:{EL:8}},
 {id:'hafer_kernig', name:'Haferflocken, kernig', kcal:370, p:13.5, kh:58.7, f:7, bal:10, zu:0.7, e:{EL:10}},
 {id:'magerquark', name:'Magerquark', kcal:67, p:12, kh:4, f:0.3, bal:0, zu:4, e:{'EL (sehr stark gehäuft)':60, EL:30}},
 {id:'skyr', name:'Skyr natur', kcal:63, p:11, kh:4, f:0.2, bal:0, zu:4, e:{EL:30}},
 {id:'huettenkaese', name:'Hüttenkäse', kcal:100, p:12.5, kh:2.6, f:4.3, bal:0, zu:2.6, e:{Becher:200}},
 {id:'mandarine', name:'Mandarine', kcal:46, p:0.7, kh:10.1, f:0.3, bal:1.7, zu:9, e:{'Stück (klein)':55}},
 {id:'apfel', name:'Apfel', kcal:54, p:0.3, kh:11.4, f:0.2, bal:2, zu:10.3, e:{Stück:160}},
 {id:'birne', name:'Birne', kcal:55, p:0.5, kh:12.4, f:0.3, bal:3.3, zu:9.8, e:{Stück:170}},
 {id:'kiwi', name:'Kiwi', kcal:51, p:1, kh:9.1, f:0.6, bal:2.1, zu:9, e:{Stück:75}},
 {id:'heidelbeeren', name:'Heidelbeeren (auch TK)', kcal:42, p:0.6, kh:7.4, f:0.6, bal:4.9, zu:7.4, e:{Handvoll:60}},
 {id:'leinsamen', name:'Leinsamen, geschrotet', kcal:510, p:18, kh:1.6, f:42, bal:27, zu:1.5, e:{EL:10}},
 {id:'walnuss', name:'Walnüsse', kcal:667, p:15, kh:7, f:63, bal:6, zu:2.6, e:{Handvoll:25}},
 {id:'zimt', name:'Zimt', kcal:250, p:4, kh:27, f:1.2, bal:53, zu:2.2, e:{TL:2}},
 {id:'wasser', name:'Wasser', kcal:0, p:0, kh:0, f:0, bal:0, zu:0, e:{}},
 // Bowl
 {id:'dinkel_gekocht', name:'Dinkel, gekocht', kcal:125, p:5.5, kh:22.5, f:0.9, bal:3.9, zu:0.3, e:{}},
 {id:'linsen_schwarz', name:'Schwarze Linsen (Beluga), gekocht', kcal:110, p:9, kh:12.2, f:0.4, bal:7.9, zu:1.8, e:{}},
 {id:'quinoa_gekocht', name:'Quinoa, gekocht', kcal:120, p:4.4, kh:18.5, f:1.9, bal:2.8, zu:0.9, e:{}},
 {id:'vollkornreis_gekocht', name:'Vollkornreis, gekocht', kcal:112, p:2.6, kh:22, f:0.9, bal:1.8, zu:0.4, e:{}},
 {id:'bulgur_gekocht', name:'Bulgur, gekocht', kcal:83, p:3.1, kh:14.1, f:0.2, bal:4.5, zu:0.1, e:{}},
 {id:'kichererbsen', name:'Kichererbsen (Dose, abgetropft)', kcal:130, p:7, kh:16, f:2.8, bal:6.4, zu:0.6, e:{Dose:240}},
 {id:'suesskartoffel', name:'Süßkartoffel', kcal:86, p:1.6, kh:17, f:0.1, bal:3, zu:4.2, e:{Stück:300}},
 {id:'brokkoli', name:'Brokkoli', kcal:34, p:2.8, kh:4, f:0.4, bal:2.6, zu:1.7, e:{Kopf:400}},
 {id:'kuerbis', name:'Hokkaido-Kürbis', kcal:49, p:1.5, kh:9.4, f:0.2, bal:2.5, zu:3.5, e:{}},
 {id:'blumenkohl', name:'Blumenkohl (auch als „Reis“)', kcal:25, p:1.9, kh:3, f:0.3, bal:2, zu:1.9, e:{}},
 {id:'rote_bete', name:'Rote Bete, vorgegart', kcal:43, p:1.6, kh:7.8, f:0.2, bal:2, zu:6.8, e:{Knolle:80}},
 {id:'karotte', name:'Möhre / Karotte', kcal:41, p:0.9, kh:6.8, f:0.2, bal:2.8, zu:4.7, e:{Stück:80}},
 {id:'spinat', name:'Babyspinat', kcal:23, p:2.9, kh:1.4, f:0.4, bal:2.2, zu:0.4, e:{Handvoll:20}},
 {id:'gurke', name:'Salatgurke', kcal:12, p:0.6, kh:1.8, f:0.2, bal:0.5, zu:1.7, e:{Stück:400}},
 {id:'radieschen', name:'Radieschen', kcal:16, p:0.7, kh:2, f:0.1, bal:1.6, zu:1.9, e:{}},
 {id:'rotkohl', name:'Rotkohl, roh', kcal:29, p:1.4, kh:5, f:0.2, bal:2.5, zu:3.8, e:{}},
 {id:'avocado', name:'Avocado', kcal:164, p:2, kh:1.9, f:15, bal:6.7, zu:0.7, e:{Stück:150}},
 {id:'hummus', name:'Hummus natur', kcal:250, p:7, kh:12, f:19, bal:5, zu:0.6, e:{EL:20}},
 {id:'kuerbiskerne', name:'Kürbiskerne', kcal:559, p:30, kh:4.7, f:49, bal:6, zu:1.4, e:{EL:10}},
 {id:'sesam_schwarz', name:'Sesam, schwarz', kcal:573, p:17.7, kh:11.7, f:49.7, bal:11.8, zu:0.3, e:{TL:3}},
 {id:'tahin', name:'Tahin (Sesammus)', kcal:600, p:18, kh:11.9, f:54, bal:9.3, zu:0.5, e:{EL:15, TL:5}},
 {id:'olivenoel', name:'Olivenöl', kcal:900, p:0, kh:0, f:100, bal:0, zu:0, e:{EL:10, TL:4}},
 {id:'rapsoel', name:'Rapsöl', kcal:900, p:0, kh:0, f:100, bal:0, zu:0, e:{EL:10, TL:4}},
 {id:'zitronensaft', name:'Zitronen- / Limettensaft', kcal:22, p:0.4, kh:6.9, f:0.2, bal:0.3, zu:2.5, e:{EL:15, TL:5}},
 {id:'kraeuter', name:'Frische Kräuter', kcal:40, p:3, kh:4, f:0.8, bal:3, zu:1, e:{Handvoll:10}},
 {id:'knoblauch', name:'Knoblauch', kcal:149, p:6.4, kh:28.4, f:0.5, bal:2.1, zu:1, e:{Zehe:4}},
 {id:'haehnchenbrust', name:'Hähnchenbrust (roh gewogen)', kcal:110, p:23.5, kh:0, f:1.5, bal:0, zu:0, e:{}},
 {id:'ei', name:'Ei (Größe M)', kcal:140, p:12.6, kh:0.7, f:9.5, bal:0, zu:0.7, e:{Stück:55}},
 {id:'feta', name:'Feta', kcal:250, p:17, kh:0.7, f:20, bal:0, zu:0.7, e:{}},
 {id:'raeuchertofu', name:'Räuchertofu', kcal:160, p:16.5, kh:1.8, f:9.8, bal:2, zu:0.6, e:{Packung:200}},
 {id:'tofu', name:'Tofu natur', kcal:120, p:13, kh:1.5, f:7, bal:1, zu:0.5, e:{Packung:400}},
 {id:'edamame', name:'Edamame, geschält (TK)', kcal:125, p:11.4, kh:3.6, f:5.2, bal:5.2, zu:2.2, e:{}},
 // Curry
 {id:'zucchini', name:'Zucchini', kcal:19, p:1.4, kh:2.2, f:0.3, bal:1.1, zu:2, e:{Stück:250}},
 {id:'paprika', name:'Paprika, rot', kcal:28, p:1, kh:4.2, f:0.3, bal:2.1, zu:4.2, e:{Stück:160}},
 {id:'bambus', name:'Bambussprossen (Dose, abgetropft)', kcal:19, p:1.7, kh:1.7, f:0.4, bal:1.4, zu:1.1, e:{Dose:140}},
 {id:'zuckerschoten', name:'Zuckerschoten', kcal:42, p:2.8, kh:5, f:0.2, bal:2.6, zu:4, e:{}},
 {id:'champignons', name:'Champignons', kcal:16, p:2.7, kh:0.6, f:0.2, bal:1.9, zu:0.3, e:{}},
 {id:'aubergine', name:'Aubergine', kcal:20, p:1, kh:2.5, f:0.2, bal:2.8, zu:2.4, e:{Stück:300}},
 {id:'kokosmilch', name:'Kokosmilch', kcal:190, p:1.6, kh:2.8, f:19, bal:0.5, zu:2, zz:'pruefen', e:{Dose:400}},
 {id:'kokosmilch_light', name:'Kokosmilch light', kcal:75, p:0.6, kh:1.5, f:7, bal:0.2, zu:1.2, zz:'pruefen', e:{Dose:400}},
 {id:'gemuesebruehe', name:'Gemüsebrühe (zubereitet)', kcal:5, p:0.2, kh:0.6, f:0.1, bal:0, zu:0.3, zz:'pruefen', e:{}},
 {id:'paste_rot', name:'Rote Currypaste', kcal:110, p:2.5, kh:12, f:5, bal:5, zu:7, zz:'pruefen', e:{EL:15, TL:5}},
 {id:'paste_gruen', name:'Grüne Currypaste', kcal:110, p:2.5, kh:12, f:5, bal:5, zu:7, zz:'pruefen', e:{EL:15, TL:5}},
 {id:'paste_gelb', name:'Gelbe Currypaste', kcal:110, p:2.5, kh:12, f:5, bal:5, zu:7, zz:'pruefen', e:{EL:15, TL:5}},
 {id:'fischsauce', name:'Fischsauce', kcal:35, p:5, kh:3.6, f:0, bal:0, zu:3.6, zz:'pruefen', e:{TL:6, EL:18}},
 {id:'ingwer', name:'Ingwer, frisch', kcal:80, p:1.8, kh:15.8, f:0.8, bal:2, zu:1.7, e:{'Stück (daumengroß)':15}},
 {id:'gewuerze', name:'Gewürze (Kurkuma, Kreuzkümmel, Koriander, Chili …)', kcal:0, p:0, kh:0, f:0, bal:0, zu:0, e:{}},
 {id:'garnelen', name:'Garnelen (roh)', kcal:75, p:17, kh:0.2, f:0.8, bal:0, zu:0, e:{}},
 {id:'vollkornreis_roh', name:'Vollkornreis (roh gewogen)', kcal:355, p:7.5, kh:72.5, f:3.2, bal:3.6, zu:0.8, e:{}},
 // Bibimbap
 {id:'reis_roh', name:'Reis, weiß (roh gewogen)', kcal:350, p:7, kh:78, f:0.6, bal:1.4, zu:0.1, e:{}},
 {id:'rinderhack', name:'Rinderhack, mager (5 % Fett)', kcal:120, p:21, kh:0, f:4.5, bal:0, zu:0, e:{}},
 {id:'rind_huefte', name:'Rinderhüfte / Hüftsteak', kcal:114, p:22, kh:0, f:3, bal:0, zu:0, e:{}},
 {id:'sojasprossen', name:'Sojasprossen (Mungbohnensprossen)', kcal:30, p:3, kh:4, f:0.2, bal:1.8, zu:4, e:{}},
 {id:'kimchi', name:'Kimchi', kcal:20, p:1.1, kh:2.4, f:0.5, bal:1.6, zu:1.1, zz:'pruefen', e:{EL:20}},
 {id:'sesamoel', name:'Sesamöl, geröstet', kcal:900, p:0, kh:0, f:100, bal:0, zu:0, e:{TL:4, EL:10}},
 {id:'sojasauce', name:'Sojasauce (natürlich gebraut)', kcal:60, p:8, kh:5, f:0.1, bal:0.8, zu:1, zz:'pruefen', e:{EL:15, TL:5}},
 {id:'gochujang', name:'Gochujang (koreanische Chilipaste)', kcal:220, p:4.5, kh:45, f:1.5, bal:2, zu:22, zz:'ja', e:{EL:20, TL:7}},
 {id:'thunfisch', name:'Thunfisch natur (Dose, abgetropft)', kcal:116, p:26, kh:0, f:1, bal:0, zu:0, e:{Dose:130}},
 {id:'putenaufschnitt', name:'Puten- oder Hähnchenbrust-Aufschnitt', kcal:105, p:21, kh:1, f:2, bal:0, zu:1, zz:'pruefen', e:{Packung:100}},
 // Weitere Gerichte (Version 4)
 {id:'zwiebel', name:'Zwiebel', kcal:40, p:1.2, kh:7.6, f:0.1, bal:1.7, zu:5.5, e:{Stück:80}},
 {id:'fruehlingszwiebel', name:'Frühlingszwiebel', kcal:32, p:1.8, kh:5, f:0.2, bal:2.6, zu:2.3, e:{Stück:15, Bund:120}},
 {id:'tomaten_dose', name:'Tomaten, gehackt (Dose)', kcal:21, p:1.2, kh:3.4, f:0.2, bal:1, zu:3.2, e:{Dose:400}},
 {id:'tomatenmark', name:'Tomatenmark', kcal:82, p:4.3, kh:13, f:0.5, bal:4, zu:12, e:{EL:15}},
 {id:'tomate', name:'Tomate / Kirschtomaten', kcal:18, p:1, kh:2.6, f:0.2, bal:1.3, zu:2.6, e:{Stück:100, Handvoll:80}},
 {id:'kidneybohnen', name:'Kidneybohnen (Dose, abgetropft)', kcal:100, p:7.5, kh:13, f:0.5, bal:7, zu:0.5, zz:'pruefen', e:{Dose:250}},
 {id:'schwarze_bohnen', name:'Schwarze Bohnen (Dose, abgetropft)', kcal:110, p:7.5, kh:14, f:0.5, bal:8, zu:0.3, e:{Dose:240}},
 {id:'mais', name:'Mais (Dose, abgetropft)', kcal:80, p:2.9, kh:15, f:1.2, bal:2.7, zu:4, zz:'pruefen', e:{Dose:140}},
 {id:'erbsen', name:'Erbsen (TK)', kcal:80, p:5.5, kh:10, f:0.4, bal:5, zu:4.5, e:{}},
 {id:'gruene_bohnen', name:'Grüne Bohnen', kcal:31, p:1.8, kh:5, f:0.2, bal:2.7, zu:3.3, e:{}},
 {id:'fenchel', name:'Fenchel', kcal:19, p:1.2, kh:2.8, f:0.3, bal:3.3, zu:2.8, e:{Knolle:250}},
 {id:'kohlrabi', name:'Kohlrabi', kcal:27, p:1.9, kh:3.7, f:0.2, bal:1.4, zu:3.7, e:{Stück:300}},
 {id:'spitzkohl', name:'Spitzkohl / Weißkohl', kcal:26, p:1.5, kh:4, f:0.2, bal:2.5, zu:3.5, e:{}},
 {id:'salat', name:'Blattsalat (Römer, Eisberg, Feldsalat)', kcal:15, p:1.2, kh:1.7, f:0.2, bal:1.3, zu:1.2, e:{Handvoll:30, Kopf:300}},
 {id:'rucola', name:'Rucola', kcal:25, p:2.6, kh:2, f:0.7, bal:1.6, zu:2, e:{Handvoll:25}},
 {id:'mango', name:'Mango', kcal:60, p:0.8, kh:13, f:0.4, bal:1.6, zu:13.7, e:{}},
 {id:'kartoffel', name:'Kartoffeln', kcal:70, p:2, kh:15, f:0.1, bal:2, zu:0.8, e:{Stück:100}},
 {id:'rote_linsen', name:'Rote Linsen (roh gewogen)', kcal:340, p:24, kh:50, f:1.5, bal:11, zu:2, e:{}},
 {id:'vollkornnudeln', name:'Vollkornnudeln (roh gewogen)', kcal:350, p:13, kh:64, f:2.5, bal:8, zu:3, e:{}},
 {id:'linsennudeln', name:'Linsen- oder Kichererbsennudeln (roh)', kcal:340, p:25, kh:48, f:2, bal:9, zu:1.5, e:{}},
 {id:'vollkorntortilla', name:'Vollkorn-Tortilla (Wrap)', kcal:300, p:9, kh:45, f:7, bal:7, zu:2, zz:'pruefen', e:{Stück:60}},
 {id:'vollkornbrot', name:'Vollkornbrot', kcal:220, p:7, kh:38, f:1.5, bal:8, zu:3, zz:'pruefen', e:{Scheibe:50}},
 {id:'lachs', name:'Lachsfilet', kcal:200, p:20, kh:0, f:13, bal:0, zu:0, e:{Filet:125}},
 {id:'kabeljau', name:'Kabeljau / Seelachs', kcal:77, p:17.5, kh:0, f:0.6, bal:0, zu:0, e:{Filet:125}},
 {id:'putenbrust', name:'Putenbrust (roh gewogen)', kcal:105, p:24, kh:0, f:1, bal:0, zu:0, e:{}},
 {id:'mozzarella_light', name:'Mozzarella light', kcal:165, p:19, kh:1, f:9.5, bal:0, zu:1, e:{Kugel:125}},
 {id:'parmesan', name:'Parmesan', kcal:390, p:35, kh:0, f:29, bal:0, zu:0, e:{EL:6}},
 {id:'oliven', name:'Oliven', kcal:145, p:1, kh:1, f:15, bal:3, zu:0, e:{Handvoll:30}},
 // Fertigprodukte
 {id:'rewe_bowl', name:'Foodmaker Bio Bowl Buddha Sweet Potato (REWE)', kcal:134, p:4.1, kh:11.8, f:6.9, bal:4.1, zu:3.6, zz:'ja',
  info:'Laut Etikett je 100 g, Packung 360 g. Enthält Reissirup (zugesetzter Zucker).', e:{Packung:360}},
 {id:'japan_bowl', name:'REWE to go Japan Style Bowl (Reis, Edamame, Wakame)', kcal:150, p:6.5, kh:19, f:5, bal:2.5, zu:3.5, zz:'pruefen',
  info:'SCHÄTZUNG – bitte die Werte vom Etikett eintragen (Packung 360 g). Sushi-Reis und Dressing sind in solchen Bowls meist gezuckert.', e:{Packung:360}},
 {id:'bibimbap_imbiss', name:'Bibimbap vom Snackstand (ohne Sauce)', kcal:130, p:7, kh:16, f:4.5, bal:2, zu:2, zz:'pruefen',
  info:'SCHÄTZUNG für eine Portion um 400 g ohne Chilisauce. Fleisch-Marinaden sind oft gesüßt.', e:{Portion:400}},
],

rezepte: [
{
 id:'fruehstueck', name:'Haferflocken-Quark mit Obst', mahlzeit:'fruehstueck', portionen:1,
 beschreibung:'Grobe und feine Haferflocken mit heißem Wasser gequollen, dazu Obst und Magerquark.',
 basis:[ {z:'hafer_zart', m:2, u:'EL'}, {z:'hafer_kernig', m:2, u:'EL'}, {z:'wasser', m:100, u:'ml', t:'heiß'} ],
 bausteine:[
  {id:'obst', name:'Obst', standard:'orig', optionen:[
   {id:'orig', name:'2 Mandarinen + ½ Apfel', zutaten:[{z:'mandarine', m:2, u:'Stück (klein)'}, {z:'apfel', m:0.5, u:'Stück'}]},
   {id:'beeren', name:'Heidelbeeren + ½ Apfel', zutaten:[{z:'heidelbeeren', m:100, u:'g'}, {z:'apfel', m:0.5, u:'Stück'}]},
   {id:'birne', name:'½ Birne + ½ Apfel + Zimt', zutaten:[{z:'birne', m:0.5, u:'Stück'}, {z:'apfel', m:0.5, u:'Stück'}, {z:'zimt', m:1, u:'TL'}]},
   {id:'kiwi', name:'2 Kiwis + ½ Apfel', zutaten:[{z:'kiwi', m:2, u:'Stück'}, {z:'apfel', m:0.5, u:'Stück'}]},
  ]},
  {id:'quark', name:'Quark', standard:'orig', optionen:[
   {id:'orig', name:'2 sehr stark gehäufte EL Magerquark', zutaten:[{z:'magerquark', m:2, u:'EL (sehr stark gehäuft)'}]},
   {id:'plus', name:'Eiweiß-Plus: 250 g Magerquark', zutaten:[{z:'magerquark', m:250, u:'g'}]},
   {id:'skyr', name:'200 g Skyr statt Quark', zutaten:[{z:'skyr', m:200, u:'g'}]},
  ]},
  {id:'extra', name:'Extra', standard:'ohne', optionen:[
   {id:'ohne', name:'Nichts', zutaten:[]},
   {id:'zimt', name:'Zimt', zutaten:[{z:'zimt', m:1, u:'TL'}]},
   {id:'lein', name:'1 EL Leinsamen', zutaten:[{z:'leinsamen', m:1, u:'EL'}]},
   {id:'walnuss', name:'10 g Walnüsse', zutaten:[{z:'walnuss', m:10, u:'g'}]},
  ]},
 ],
 wege:[
  {id:'heiss', name:'Mit heißem Wasser', geraete:['wasserkocher'], orte:['zuhause','buero'], zeit:10, aktiv:5, schritte:[
   'Je 2 EL zarte und kernige Haferflocken in eine Schüssel geben.',
   'Mit heißem Wasser knapp bedecken (ca. 100 ml) und etwa 5 Minuten quellen lassen.',
   'Inzwischen das Obst schälen und in kleine Stückchen schnippeln.',
   'Quark unter die gequollenen Haferflocken rühren, Obst unterheben.',
  ]},
  {id:'overnight', name:'Overnight im Glas', geraete:[], orte:['zuhause','buero','unterwegs','draussen'], zeit:2, aktiv:2, vorbereitet:true,
   vorbereitung:'Am Vorabend 5 Minuten, Kühlschrank', schritte:[
   'Am Vorabend: Haferflocken mit ca. 100 ml kaltem Wasser in ein Schraubglas geben und den Quark unterrühren.',
   'Über Nacht in den Kühlschrank stellen.',
   'Morgens das Obst schnippeln und unterheben (oder geschnitten in einer zweiten Dose mitnehmen).',
   'Unterwegs kühl halten – ohne Kühlung höchstens ein paar Stunden.',
  ]},
 ],
},
{
 id:'bowl', name:'Buddha Bowl (wie bei REWE, selbst gemacht)', mahlzeit:'mittag', portionen:1, planB:'rewe_bowl',
 beschreibung:'Nachbau der REWE-Bowl mit Süßkartoffel, Hummus, Brokkoli, Dinkel und Linsen – ohne Reissirup und auf Wunsch mit mehr Eiweiß.',
 basis:[ {z:'spinat', m:15, u:'g'} ],
 bausteine:[
  {id:'getreide', name:'Getreide & Hülsenfrüchte', standard:'orig', optionen:[
   {id:'orig', name:'Dinkel + schwarze Linsen', zutaten:[{z:'dinkel_gekocht', m:60, u:'g'}, {z:'linsen_schwarz', m:60, u:'g'}]},
   {id:'quinoa', name:'Quinoa + Kichererbsen', zutaten:[{z:'quinoa_gekocht', m:70, u:'g'}, {z:'kichererbsen', m:60, u:'g'}]},
   {id:'reis', name:'Vollkornreis + Linsen', zutaten:[{z:'vollkornreis_gekocht', m:70, u:'g'}, {z:'linsen_schwarz', m:60, u:'g'}]},
   {id:'bulgur', name:'Bulgur + Kichererbsen', zutaten:[{z:'bulgur_gekocht', m:80, u:'g'}, {z:'kichererbsen', m:60, u:'g'}]},
  ]},
  {id:'ofen', name:'Ofengemüse', standard:'orig', optionen:[
   {id:'orig', name:'Süßkartoffel + Brokkoli', zutaten:[{z:'suesskartoffel', m:80, u:'g'}, {z:'brokkoli', m:70, u:'g'}]},
   {id:'kuerbis', name:'Hokkaido + Paprika', zutaten:[{z:'kuerbis', m:100, u:'g'}, {z:'paprika', m:70, u:'g'}]},
   {id:'blumenkohl', name:'Blumenkohl + Brokkoli', zutaten:[{z:'blumenkohl', m:90, u:'g'}, {z:'brokkoli', m:70, u:'g'}]},
  ]},
  {id:'roh', name:'Rohkost', standard:'orig', optionen:[
   {id:'orig', name:'Rote Bete, Möhre, Apfel', zutaten:[{z:'rote_bete', m:30, u:'g'}, {z:'karotte', m:30, u:'g'}, {z:'apfel', m:20, u:'g'}]},
   {id:'gurke', name:'Gurke + Radieschen', zutaten:[{z:'gurke', m:60, u:'g'}, {z:'radieschen', m:30, u:'g'}]},
   {id:'rotkohl', name:'Rotkohl, Möhre, Apfel', zutaten:[{z:'rotkohl', m:40, u:'g'}, {z:'karotte', m:30, u:'g'}, {z:'apfel', m:20, u:'g'}]},
  ]},
  {id:'creme', name:'Creme', standard:'orig', optionen:[
   {id:'orig', name:'Hummus', zutaten:[{z:'hummus', m:50, u:'g'}]},
   {id:'skyrdip', name:'Skyr-Kräuter-Dip', zutaten:[{z:'skyr', m:80, u:'g'}, {z:'kraeuter', m:5, u:'g'}, {z:'knoblauch', m:0.5, u:'Zehe'}]},
   {id:'avocado', name:'½ Avocado', zutaten:[{z:'avocado', m:0.5, u:'Stück'}]},
  ]},
  {id:'eiweiss', name:'Eiweiß-Extra', standard:'haehnchen', optionen:[
   {id:'ohne', name:'Ohne (wie bei REWE)', zutaten:[]},
   {id:'haehnchen', name:'Hähnchenbrust 120 g', zutaten:[{z:'haehnchenbrust', m:120, u:'g'}]},
   {id:'eier', name:'2 gekochte Eier', zutaten:[{z:'ei', m:2, u:'Stück'}]},
   {id:'feta', name:'Feta 50 g', zutaten:[{z:'feta', m:50, u:'g'}]},
   {id:'tofu', name:'Räuchertofu 100 g', zutaten:[{z:'raeuchertofu', m:100, u:'g'}]},
   {id:'edamame', name:'Edamame 80 g', zutaten:[{z:'edamame', m:80, u:'g'}]},
  ]},
  {id:'topping', name:'Topping', standard:'orig', optionen:[
   {id:'orig', name:'Kürbiskerne + schwarzer Sesam', zutaten:[{z:'kuerbiskerne', m:10, u:'g'}, {z:'sesam_schwarz', m:1, u:'TL'}]},
   {id:'walnuss', name:'Walnüsse', zutaten:[{z:'walnuss', m:10, u:'g'}]},
  ]},
  {id:'dressing', name:'Dressing (ohne Zucker)', standard:'orig', optionen:[
   {id:'orig', name:'Zitrone + Olivenöl', zutaten:[{z:'olivenoel', m:0.5, u:'EL'}, {z:'zitronensaft', m:1, u:'EL'}]},
   {id:'tahin', name:'Tahin + Zitrone', zutaten:[{z:'tahin', m:1, u:'TL'}, {z:'zitronensaft', m:1, u:'EL'}]},
  ]},
 ],
 wege:[
  {id:'prep', name:'Meal-Prep für 3 Bürotage', geraete:['ofen','herd','kuehlschrank'], orte:['zuhause'], zeit:50, aktiv:25, mal:3,
   hinweis:'Mengen × 3 – ergibt 3 Boxen, die sich im Kühlschrank 3 Tage halten.', schritte:[
   'Ofen auf 200 °C (Umluft 180 °C) vorheizen.',
   'Ofengemüse in 2-cm-Würfel bzw. Röschen schneiden, mit wenig Öl, Salz, Paprikapulver und Kreuzkümmel aufs Blech geben und 25 Min. rösten. Brokkoli erst für die letzten 10 Min. dazu.',
   'Gleichzeitig Getreide und Linsen in Salzwasser garen (Dinkel ca. 25 Min., schwarze Linsen ca. 20 Min., ohne Einweichen), abgießen.',
   'Hähnchenbrust (falls gewählt) würzen und in der Pfanne je Seite 5–6 Min. braten, in Scheiben schneiden. Eier ggf. 9 Min. hart kochen.',
   'Rohkost raspeln bzw. schneiden; Apfel mit etwas Zitronensaft beträufeln, damit er nicht braun wird.',
   'Dressing anrühren und in kleine Gläschen füllen.',
   'Alles auskühlen lassen und in 3 Boxen schichten: unten Getreide, darauf Gemüse, Rohkost und Eiweiß, Creme in eine Ecke, Spinat und Kerne obenauf.',
   'In den Kühlschrank stellen; das Dressing erst kurz vor dem Essen darübergeben.',
  ]},
  {id:'box', name:'Aus der Box', geraete:[], orte:['buero','unterwegs','draussen','zuhause'], zeit:2, aktiv:2, vorbereitet:true,
   vorbereitung:'Meal-Prep-Box', schritte:[
   'Box aus dem Kühlschrank bzw. der Kühltasche nehmen.',
   'Dressing darübergeben, durchmischen, fertig. Wer es warm mag: ohne Spinat und Creme 1–2 Min. in die Mikrowelle.',
  ]},
  {id:'schnell', name:'Schnell mit Fertig-Komponenten', geraete:['mikrowelle'], orte:['zuhause','buero'], zeit:15, aktiv:10, schritte:[
   'Vorgegarte Getreide- oder Linsenbeutel 2 Min. in der Mikrowelle erwärmen (Zutatenliste prüfen: ohne Zuckerzusatz).',
   'TK-Brokkoli und TK-Süßkartoffelwürfel in einer Schüssel mit Deckel 4–5 Min. in der Mikrowelle garen.',
   'Vorgegarte Rote Bete (Vakuum) und Möhre klein schneiden.',
   'Mit Creme, Eiweiß (z. B. gekochte Eier oder Hähnchen ohne Marinade), Spinat und Kernen anrichten, Dressing darüber.',
  ]},
 ],
},
{
 id:'rewe_bowl', name:'Foodmaker Buddha Bowl Süßkartoffel (REWE, gekauft)', mahlzeit:'mittag', portionen:1, gekauft:true,
 beschreibung:'Plan B, wenn keine Zeit zum Vorbereiten war. 360 g, aber nur ca. 15 g Eiweiß – unten „Eiweiß aufstocken“ nutzen.',
 basis:[ {z:'rewe_bowl', m:1, u:'Packung'} ], bausteine:[],
 wege:[
  {id:'kaufen', name:'Bei REWE kaufen', geraete:[], orte:['buero','unterwegs','draussen','zuhause'], zeit:5, aktiv:5, schritte:[
   'Im Kühlregal die Foodmaker Bio Bowl „Buddha Sweet Potato“ (360 g) nehmen. Nicht jeder Markt führt sie.',
   'Dazu eine Eiweißquelle ohne Zucker aus dem Kühlregal: Skyr natur, gekochte Eier, Hüttenkäse oder Putenbrust-Aufschnitt.',
   'Die Bowl enthält laut Zutatenliste etwas Reissirup (zugesetzter Zucker, insgesamt ca. 3,6 g Zucker je 100 g).',
  ]},
 ],
},
{
 id:'japan_bowl', name:'Japan Style Bowl (REWE to go, gekauft)', mahlzeit:'mittag', portionen:1, gekauft:true,
 beschreibung:'Reis, Edamame und Wakame, 360 g. Nährwerte sind noch geschätzt – bitte vom Etikett übernehmen (Mehr → Zutaten).',
 basis:[ {z:'japan_bowl', m:1, u:'Packung'} ], bausteine:[],
 wege:[
  {id:'kaufen', name:'Bei REWE kaufen', geraete:[], orte:['buero','unterwegs','draussen','zuhause'], zeit:5, aktiv:5, schritte:[
   'Im Kühlregal die REWE to go „Japan Style Bowl“ (360 g) nehmen.',
   'Sushi-Reis und Dressings sind meist gezuckert: Dressing nur zur Hälfte nehmen.',
   'Eiweiß dazukaufen, z. B. Skyr oder gekochte Eier.',
  ]},
 ],
},
{
 id:'bibimbap_imbiss', name:'Bibimbap vom Snackstand', mahlzeit:'mittag', portionen:1, gekauft:true,
 beschreibung:'Vom Snackstand neben dem Büro. Werte sind geschätzt – mit „Notiz“ festhalten, was drin ist und wie groß die Portion war.',
 basis:[ {z:'bibimbap_imbiss', m:1, u:'Portion'} ],
 bausteine:[
  {id:'sauce', name:'Chilisauce (Gochujang)', standard:'wenig', optionen:[
   {id:'normal', name:'Normal darüber', zutaten:[{z:'gochujang', m:2, u:'EL'}]},
   {id:'wenig', name:'Extra und nur 1 TL', zutaten:[{z:'gochujang', m:1, u:'TL'}]},
   {id:'ohne', name:'Ohne, nur Sojasauce', zutaten:[{z:'sojasauce', m:1, u:'EL'}]},
  ]},
  {id:'bestellen', name:'So bestellen', standard:'ei', optionen:[
   {id:'normal', name:'Wie es kommt', zutaten:[]},
   {id:'ei', name:'Mit extra Ei', zutaten:[{z:'ei', m:1, u:'Stück'}]},
   {id:'doppelt', name:'Doppelt Fleisch oder Tofu', zutaten:[{z:'rinderhack', m:100, u:'g'}]},
  ]},
 ],
 wege:[
  {id:'kaufen', name:'Am Snackstand holen', geraete:[], orte:['buero','restaurant'], zeit:10, aktiv:10, schritte:[
   'Bibimbap bestellen, am besten mit extra Ei oder doppelt Fleisch bzw. Tofu.',
   'Die Chilisauce (Gochujang) enthält viel Zucker: bitte extra geben lassen und nur einen Klecks nehmen.',
   'Wenn möglich weniger Reis und mehr Gemüse.',
  ]},
 ],
},
{
 id:'curry', name:'Thai-Curry mit Hähnchen & viel Gemüse', mahlzeit:'abend', portionen:2,
 beschreibung:'Viel geschnippeltes Gemüse in Kokosmilch mit Currypaste, Hähnchenbrust und Vollkornreis.',
 basis:[ {z:'rapsoel', m:1, u:'EL'}, {z:'knoblauch', m:2, u:'Zehe'}, {z:'ingwer', m:1, u:'Stück (daumengroß)'},
  {z:'fischsauce', m:1, u:'TL'}, {z:'zitronensaft', m:1, u:'EL', t:'Limette'}, {z:'kraeuter', m:1, u:'Handvoll', t:'Thai-Basilikum oder Koriander'},
  {z:'gewuerze', m:0, u:'nB', t:'Kurkuma, Kreuzkümmel, gemahlener Koriander, Chili'} ],
 bausteine:[
  {id:'gemuese', name:'Gemüse', standard:'orig', optionen:[
   {id:'orig', name:'Zucchini, Paprika, Möhren, Bambus', zutaten:[{z:'zucchini', m:1, u:'Stück'}, {z:'paprika', m:1, u:'Stück'}, {z:'karotte', m:2, u:'Stück'}, {z:'bambus', m:1, u:'Dose'}]},
   {id:'gruen', name:'Brokkoli, Zuckerschoten, Champignons', zutaten:[{z:'brokkoli', m:250, u:'g'}, {z:'zuckerschoten', m:150, u:'g'}, {z:'champignons', m:200, u:'g'}]},
   {id:'aubergine', name:'Aubergine, Paprika, Spinat', zutaten:[{z:'aubergine', m:1, u:'Stück'}, {z:'paprika', m:1, u:'Stück'}, {z:'spinat', m:100, u:'g'}]},
  ]},
  {id:'eiweiss', name:'Eiweiß', standard:'orig', optionen:[
   {id:'orig', name:'Hähnchenbrust 300 g', zutaten:[{z:'haehnchenbrust', m:300, u:'g'}]},
   {id:'garnelen', name:'Garnelen 300 g', zutaten:[{z:'garnelen', m:300, u:'g'}]},
   {id:'tofu', name:'Tofu natur 350 g', zutaten:[{z:'tofu', m:350, u:'g'}]},
   {id:'mix', name:'Hähnchen 200 g + Kichererbsen', zutaten:[{z:'haehnchenbrust', m:200, u:'g'}, {z:'kichererbsen', m:150, u:'g'}]},
  ]},
  {id:'paste', name:'Currypaste', standard:'rot', optionen:[
   {id:'rot', name:'Rot', zutaten:[{z:'paste_rot', m:2, u:'EL'}]},
   {id:'gruen', name:'Grün', zutaten:[{z:'paste_gruen', m:2, u:'EL'}]},
   {id:'gelb', name:'Gelb', zutaten:[{z:'paste_gelb', m:2, u:'EL'}]},
  ]},
  {id:'kokos', name:'Kokosmilch', standard:'orig', optionen:[
   {id:'orig', name:'Kokosmilch 200 ml', zutaten:[{z:'kokosmilch', m:200, u:'ml'}]},
   {id:'light', name:'Kokosmilch light 250 ml', zutaten:[{z:'kokosmilch_light', m:250, u:'ml'}]},
   {id:'halb', name:'100 ml Kokosmilch + 150 ml Brühe', zutaten:[{z:'kokosmilch', m:100, u:'ml'}, {z:'gemuesebruehe', m:150, u:'ml'}]},
  ]},
  {id:'beilage', name:'Beilage', standard:'orig', optionen:[
   {id:'orig', name:'Vollkornreis (70 g roh je Portion)', zutaten:[{z:'vollkornreis_roh', m:140, u:'g'}]},
   {id:'halb', name:'Halb Reis, halb Blumenkohlreis', zutaten:[{z:'vollkornreis_roh', m:70, u:'g'}, {z:'blumenkohl', m:250, u:'g'}]},
   {id:'blumenkohl', name:'Nur Blumenkohlreis', zutaten:[{z:'blumenkohl', m:500, u:'g'}]},
  ]},
 ],
 wege:[
  {id:'wok', name:'Wok + Schnellkochtopf', geraete:['herd','schnellkochtopf'], orte:['zuhause'], zeit:35, aktiv:25, schritte:[
   'Reis abspülen, mit der 1,5-fachen Menge Wasser und etwas Salz in den Schnellkochtopf. Auf dem 2. Ring ca. 15 Min. garen, dann den Druck von selbst abfallen lassen (ca. 10 Min.).',
   'Gemüse schnippeln: Zucchini halbieren und in Scheiben, Paprika in Streifen, Möhren in dünne Scheiben; Bambus abtropfen lassen.',
   'Hähnchenbrust in mundgerechte Stücke schneiden, Knoblauch und Ingwer fein hacken.',
   'Wok stark erhitzen, Öl hinein und das Hähnchen 3–4 Min. scharf anbraten, herausnehmen.',
   'Currypaste mit Knoblauch, Ingwer und den Gewürzen 1 Min. anrösten, einen Schuss Kokosmilch dazu und verrühren.',
   'Erst die Möhren (3 Min.), dann Paprika und Zucchini dazu und 2–3 Min. unter Rühren braten.',
   'Restliche Kokosmilch und Bambus dazu, 5 Min. köcheln. Hähnchen zurück in den Wok und 2 Min. ziehen lassen.',
   'Mit Fischsauce und Limettensaft abschmecken und mit frischen Kräutern zum Reis servieren.',
  ]},
  {id:'thermomix', name:'Thermomix (Reis im Garkörbchen)', geraete:['thermomix'], orte:['zuhause'], zeit:45, aktiv:12, schritte:[
   'Knoblauch und Ingwer in den Mixtopf geben, 3 Sek./Stufe 5 zerkleinern. Öl, Currypaste und Gewürze dazu, 3 Min./Varoma/Stufe 1 andünsten.',
   'Kokosmilch und 400 g Wasser in den Mixtopf geben. Garkörbchen einsetzen und den abgespülten Vollkornreis hineingeben.',
   'Hähnchenstücke in den Varoma-Behälter, das Gemüse auf den Einlegeboden (Möhren unten). Varoma aufsetzen.',
   '30–35 Min./Varoma/Stufe 1 garen, bis der Reis weich ist.',
   'Varoma abnehmen und das Garkörbchen mit dem Reis herausnehmen.',
   'Ist die Sauce zu dünn: ohne Messbecher 5 Min./Varoma/Linkslauf/Sanftrührstufe einkochen lassen.',
   'Hähnchen, Gemüse und Bambus in die Sauce geben, mit Fischsauce und Limettensaft abschmecken, 2 Min./90 °C/Linkslauf/Sanftrührstufe erwärmen. Mit Kräutern servieren.',
  ]},
  {id:'topf', name:'Nur Herd und Töpfe', geraete:['herd'], orte:['zuhause'], zeit:45, aktiv:25, schritte:[
   'Reis mit der doppelten Menge Wasser und Salz aufkochen und bei kleiner Hitze zugedeckt ca. 35 Min. quellen lassen.',
   'Währenddessen alles wie beim Wok zubereiten, nur in einem großen Topf oder einer tiefen Pfanne.',
  ]},
  {id:'box', name:'Reste aus der Box aufwärmen', geraete:['mikrowelle'], orte:['buero','zuhause'], zeit:5, aktiv:2, vorbereitet:true,
   vorbereitung:'Curry vom Vortag', schritte:[
   'Curry und Reis in getrennten Boxen mitnehmen.',
   'Bei 800 W 2–3 Min. erwärmen, umrühren und noch 1 Min. weiter.',
  ]},
 ],
},
{
 id:'bibimbap', name:'Bibimbap-Bowl (selbst gemacht, ohne Zucker)', mahlzeit:'abend', portionen:2,
 beschreibung:'Koreanische Reis-Bowl mit viel Gemüse, Spiegelei und Fleisch oder Tofu. Die Sauce ohne Zucker oder mit nur wenig Gochujang.',
 basis:[ {z:'spinat', m:150, u:'g'}, {z:'karotte', m:1, u:'Stück'}, {z:'zucchini', m:0.5, u:'Stück'}, {z:'champignons', m:150, u:'g'},
  {z:'sojasprossen', m:100, u:'g'}, {z:'gurke', m:0.25, u:'Stück'}, {z:'knoblauch', m:2, u:'Zehe'}, {z:'sesamoel', m:2, u:'TL'},
  {z:'rapsoel', m:1, u:'EL'}, {z:'sesam_schwarz', m:2, u:'TL'}, {z:'kimchi', m:2, u:'EL', t:'optional'} ],
 bausteine:[
  {id:'eiweiss', name:'Eiweiß', standard:'rind', optionen:[
   {id:'rind', name:'Mageres Rinderhack 250 g', zutaten:[{z:'rinderhack', m:250, u:'g'}]},
   {id:'steak', name:'Hüftsteak in Streifen 250 g', zutaten:[{z:'rind_huefte', m:250, u:'g'}]},
   {id:'haehnchen', name:'Hähnchenbrust 250 g', zutaten:[{z:'haehnchenbrust', m:250, u:'g'}]},
   {id:'tofu', name:'Tofu natur 300 g', zutaten:[{z:'tofu', m:300, u:'g'}]},
  ]},
  {id:'ei', name:'Ei', standard:'zwei', optionen:[
   {id:'zwei', name:'1 Spiegelei je Portion', zutaten:[{z:'ei', m:2, u:'Stück'}]},
   {id:'vier', name:'2 Spiegeleier je Portion', zutaten:[{z:'ei', m:4, u:'Stück'}]},
  ]},
  {id:'reis', name:'Reis', standard:'vollkorn', optionen:[
   {id:'vollkorn', name:'Vollkornreis (60 g roh je Portion)', zutaten:[{z:'vollkornreis_roh', m:120, u:'g'}]},
   {id:'weiss', name:'Weißer Reis wie im Original (60 g roh)', zutaten:[{z:'reis_roh', m:120, u:'g'}]},
   {id:'halb', name:'Halb Reis, halb Blumenkohlreis', zutaten:[{z:'vollkornreis_roh', m:60, u:'g'}, {z:'blumenkohl', m:250, u:'g'}]},
  ]},
  {id:'sauce', name:'Sauce', standard:'soja', optionen:[
   {id:'soja', name:'Soja-Chili-Sauce ohne Zucker', zutaten:[{z:'sojasauce', m:2, u:'EL'}, {z:'zitronensaft', m:1, u:'EL'}, {z:'gewuerze', m:0, u:'nB', t:'Chiliflocken'}]},
   {id:'gochujang', name:'Gochujang, wenig (1 TL je Portion)', zutaten:[{z:'gochujang', m:2, u:'TL'}, {z:'sojasauce', m:1, u:'EL'}]},
  ]},
 ],
 wege:[
  {id:'pfanne', name:'Pfanne + Topf', geraete:['herd'], orte:['zuhause'], zeit:40, aktiv:25, schritte:[
   'Reis garen (Vollkornreis ca. 30–35 Min., weißer Reis ca. 15 Min.; im Schnellkochtopf deutlich schneller).',
   'Gemüse vorbereiten: Möhre und Zucchini in Streifen, Champignons in Scheiben, Gurke in dünne Scheiben.',
   'In der Pfanne nacheinander mit wenig Öl kurz anbraten: Möhre, Zucchini, Pilze, Sojasprossen – jeweils 2–3 Min., leicht salzen und beiseitelegen. Spinat mit Knoblauch zusammenfallen lassen.',
   'Fleisch oder Tofu kräftig anbraten, mit Sojasauce und Knoblauch würzen.',
   'Spiegeleier braten (Eigelb flüssig).',
   'Reis in Schüsseln, Gemüse und Fleisch im Kreis darauf, Ei in die Mitte, Sesam und Sesamöl darüber. Sauce dazu, Kimchi als Beilage.',
  ]},
  {id:'thermomix', name:'Thermomix + Pfanne', geraete:['thermomix','herd'], orte:['zuhause'], zeit:40, aktiv:20, schritte:[
   'Reis im Garkörbchen mit 1.000 g Wasser im Mixtopf garen (Vollkorn ca. 30 Min./100 °C/Stufe 4), Gemüsestreifen die letzten 12 Min. im Varoma mitdämpfen.',
   'Währenddessen Fleisch oder Tofu und die Spiegeleier in der Pfanne braten.',
   'Wie oben anrichten.',
  ]},
  {id:'box', name:'Meal-Prep-Box aufwärmen', geraete:['mikrowelle'], orte:['buero','zuhause'], zeit:5, aktiv:2, vorbereitet:true,
   vorbereitung:'Bibimbap vom Vortag (Ei hart braten)', schritte:[
   'Reis, Gemüse und Fleisch in einer Box, Gurke und Kimchi getrennt.',
   '2–3 Min. bei 800 W erwärmen, dann Gurke, Kimchi und Sauce dazu.',
  ]},
 ],
},
{
 id:'chili', name:'Chili mit Bohnen und viel Gemüse', mahlzeit:'abend', portionen:3, herkunft:'Mexikanisch', neu:true,
 beschreibung:'Würziges Chili mit zwei Sorten Bohnen, Paprika und Zucchini. Hält sich gut, schmeckt am zweiten Tag noch besser – ideal für die Box.',
 basis:[ {z:'rapsoel', m:1, u:'EL'}, {z:'zwiebel', m:2, u:'Stück'}, {z:'knoblauch', m:3, u:'Zehe'}, {z:'paprika', m:2, u:'Stück'}, {z:'zucchini', m:1, u:'Stück'},
  {z:'tomaten_dose', m:2, u:'Dose'}, {z:'tomatenmark', m:2, u:'EL'}, {z:'kidneybohnen', m:1, u:'Dose'}, {z:'schwarze_bohnen', m:1, u:'Dose'},
  {z:'gewuerze', m:0, u:'nB', t:'Kreuzkümmel, Paprika edelsüß und geräuchert, Chili, Oregano, 1 TL Kakao (ungesüßt) für die Tiefe'} ],
 bausteine:[
  {id:'eiweiss', name:'Eiweiß', standard:'rind', optionen:[
   {id:'rind', name:'Mageres Rinderhack 450 g', zutaten:[{z:'rinderhack', m:450, u:'g'}]},
   {id:'pute', name:'Putenbrust, fein gewürfelt 450 g', zutaten:[{z:'putenbrust', m:450, u:'g'}]},
   {id:'veggie', name:'Vegetarisch: rote Linsen 150 g + Feta', zutaten:[{z:'rote_linsen', m:150, u:'g'}, {z:'feta', m:100, u:'g'}]},
  ]},
  {id:'beilage', name:'Dazu', standard:'skyr', optionen:[
   {id:'skyr', name:'Skyr-Klecks + Frühlingszwiebeln', zutaten:[{z:'skyr', m:300, u:'g'}, {z:'fruehlingszwiebel', m:3, u:'Stück'}]},
   {id:'reis', name:'Vollkornreis (40 g roh je Portion) + Skyr', zutaten:[{z:'vollkornreis_roh', m:120, u:'g'}, {z:'skyr', m:200, u:'g'}]},
   {id:'avocado', name:'Avocado + Limette', zutaten:[{z:'avocado', m:1, u:'Stück'}, {z:'zitronensaft', m:2, u:'EL'}]},
  ]},
 ],
 wege:[
  {id:'topf', name:'Ein Topf auf dem Herd', geraete:['herd'], orte:['zuhause'], zeit:45, aktiv:20, schritte:[
   'Zwiebeln und Knoblauch fein würfeln, Paprika und Zucchini in kleine Würfel schneiden.',
   'Öl im großen Topf erhitzen, Hack (oder Pute) krümelig braun anbraten. Bei der Linsen-Variante gleich mit Schritt 3 weitermachen.',
   'Zwiebeln, Knoblauch und Tomatenmark 2 Min. mitrösten, dann Gewürze kurz mitrösten.',
   'Gemüse, Dosentomaten und ca. 200 ml Wasser (bei Linsen 400 ml und die Linsen) dazu, 25 Min. leise köcheln lassen.',
   'Bohnen abspülen, dazugeben und 5 Min. mitziehen lassen. Mit Salz, Chili und etwas Limette abschmecken.',
   'Mit Skyr und Frühlingszwiebeln servieren.',
  ]},
  {id:'schnellkochtopf', name:'Schnellkochtopf', geraete:['schnellkochtopf','herd'], orte:['zuhause'], zeit:30, aktiv:15, schritte:[
   'Hack im offenen Schnellkochtopf anbraten, Zwiebeln, Knoblauch, Tomatenmark und Gewürze mitrösten.',
   'Gemüse, Tomaten und 150 ml Wasser dazu, Deckel schließen, 8 Min. auf dem 2. Ring garen, Druck abfallen lassen.',
   'Bohnen unterrühren, offen 3 Min. köcheln und abschmecken.',
  ]},
  {id:'thermomix', name:'Thermomix', geraete:['thermomix'], orte:['zuhause'], zeit:40, aktiv:10, schritte:[
   'Zwiebeln und Knoblauch 5 Sek./Stufe 5 zerkleinern, Öl dazu, 3 Min./120 °C/Stufe 1 dünsten.',
   'Hack und Tomatenmark dazu, 5 Min./120 °C/Linkslauf/Stufe 1 anbraten.',
   'Paprika und Zucchini in Würfeln, Tomaten, Gewürze und 100 ml Wasser dazu, 20 Min./100 °C/Linkslauf/Stufe 1 garen, ohne Messbecher (Garkörbchen als Spritzschutz).',
   'Bohnen dazu, 3 Min./100 °C/Linkslauf/Sanftrührstufe, abschmecken.',
  ]},
  {id:'box', name:'Aus der Box aufwärmen', geraete:['mikrowelle'], orte:['buero','zuhause'], zeit:5, aktiv:2, vorbereitet:true, vorbereitung:'Chili vom Vortag', schritte:[
   'Chili in der Box 3 Min. bei 800 W erwärmen, umrühren, 1 Min. weiter. Skyr getrennt mitnehmen und kalt daraufgeben.',
  ]},
 ],
},
{
 id:'ofenlachs', name:'Ofen-Lachs mit Blechgemüse', mahlzeit:'abend', portionen:2, herkunft:'Mediterran', neu:true,
 beschreibung:'Ein Blech, wenig Arbeit: Fisch und reichlich Gemüse zusammen im Ofen, mit Kräuter-Skyr. Omega-3 vom Lachs, Eiweiß vom Skyr.',
 basis:[ {z:'olivenoel', m:1, u:'EL'}, {z:'zitronensaft', m:2, u:'EL'}, {z:'knoblauch', m:2, u:'Zehe'}, {z:'kraeuter', m:1, u:'Handvoll', t:'Dill oder Petersilie'},
  {z:'skyr', m:200, u:'g', t:'mit Kräutern und Zitrone verrührt'} ],
 bausteine:[
  {id:'fisch', name:'Fisch', standard:'lachs', optionen:[
   {id:'lachs', name:'Lachsfilet 2 × 125 g', zutaten:[{z:'lachs', m:2, u:'Filet'}]},
   {id:'kabeljau', name:'Kabeljau 2 × 150 g', zutaten:[{z:'kabeljau', m:300, u:'g'}]},
   {id:'haehnchen', name:'Hähnchenbrust 300 g statt Fisch', zutaten:[{z:'haehnchenbrust', m:300, u:'g'}]},
  ]},
  {id:'gemuese', name:'Gemüse', standard:'brokkoli', optionen:[
   {id:'brokkoli', name:'Brokkoli, Paprika, rote Zwiebel', zutaten:[{z:'brokkoli', m:400, u:'g'}, {z:'paprika', m:2, u:'Stück'}, {z:'zwiebel', m:1, u:'Stück'}]},
   {id:'fenchel', name:'Fenchel, Zucchini, Kirschtomaten', zutaten:[{z:'fenchel', m:1, u:'Knolle'}, {z:'zucchini', m:1, u:'Stück'}, {z:'tomate', m:2, u:'Handvoll'}]},
   {id:'bohnen', name:'Grüne Bohnen, Kirschtomaten, Oliven', zutaten:[{z:'gruene_bohnen', m:400, u:'g'}, {z:'tomate', m:2, u:'Handvoll'}, {z:'oliven', m:1, u:'Handvoll'}]},
  ]},
  {id:'beilage', name:'Beilage', standard:'kartoffel', optionen:[
   {id:'kartoffel', name:'Drillinge (150 g je Portion)', zutaten:[{z:'kartoffel', m:300, u:'g'}]},
   {id:'suesskartoffel', name:'Süßkartoffelspalten (150 g je Portion)', zutaten:[{z:'suesskartoffel', m:300, u:'g'}]},
   {id:'ohne', name:'Ohne – nur Gemüse', zutaten:[]},
  ]},
 ],
 wege:[
  {id:'ofen', name:'Backofen, ein Blech', geraete:['ofen'], orte:['zuhause'], zeit:40, aktiv:15, schritte:[
   'Ofen auf 200 °C (Umluft 180 °C) vorheizen.',
   'Kartoffeln halbieren bzw. Süßkartoffel in Spalten schneiden, mit der Hälfte des Öls, Salz und Paprika aufs Blech, 15 Min. vorbacken.',
   'Gemüse in mundgerechte Stücke schneiden, mit restlichem Öl, Knoblauch, Salz und Pfeffer mischen und dazugeben, 10 Min. weiter.',
   'Fisch salzen, mit Zitrone beträufeln und in die Mitte legen; 12–15 Min. garen (Hähnchen 20 Min.), bis er innen gerade nicht mehr glasig ist.',
   'Skyr mit gehackten Kräutern, Zitrone, Salz und Knoblauch verrühren und dazu servieren.',
  ]},
  {id:'thermomix', name:'Thermomix (Varoma)', geraete:['thermomix'], orte:['zuhause'], zeit:35, aktiv:10, schritte:[
   '500 g Wasser in den Mixtopf, Kartoffeln ins Garkörbchen.',
   'Festes Gemüse in den Varoma-Behälter, Fisch gewürzt auf den Einlegeboden (auf Backpapier).',
   '25–28 Min./Varoma/Stufe 1 garen. Mit Olivenöl, Zitrone und dem Kräuter-Skyr servieren.',
  ]},
 ],
},
{
 id:'shakshuka', name:'Shakshuka mit Feta', mahlzeit:'abend', portionen:2, herkunft:'Orientalisch', neu:true,
 beschreibung:'Eier in würziger Tomaten-Paprika-Sauce aus der Pfanne. Schnell, günstig und mit Feta und Kichererbsen richtig sättigend. Auch ein tolles Wochenend-Frühstück.',
 basis:[ {z:'olivenoel', m:1, u:'EL'}, {z:'zwiebel', m:1, u:'Stück'}, {z:'knoblauch', m:2, u:'Zehe'}, {z:'paprika', m:2, u:'Stück'}, {z:'tomaten_dose', m:1, u:'Dose'},
  {z:'tomatenmark', m:1, u:'EL'}, {z:'kraeuter', m:1, u:'Handvoll', t:'Petersilie oder Koriander'}, {z:'gewuerze', m:0, u:'nB', t:'Kreuzkümmel, Paprika, Chili, Harissa (ohne Zucker)'} ],
 bausteine:[
  {id:'eier', name:'Eier', standard:'sechs', optionen:[
   {id:'sechs', name:'6 Eier (3 je Portion)', zutaten:[{z:'ei', m:6, u:'Stück'}]},
   {id:'vier', name:'4 Eier + 150 g Hüttenkäse', zutaten:[{z:'ei', m:4, u:'Stück'}, {z:'huettenkaese', m:150, u:'g'}]},
  ]},
  {id:'extra', name:'Extra', standard:'kichererbsen', optionen:[
   {id:'kichererbsen', name:'Kichererbsen + Feta', zutaten:[{z:'kichererbsen', m:1, u:'Dose'}, {z:'feta', m:60, u:'g'}]},
   {id:'spinat', name:'Spinat + Feta', zutaten:[{z:'spinat', m:150, u:'g'}, {z:'feta', m:80, u:'g'}]},
   {id:'brot', name:'1 Scheibe Vollkornbrot je Portion + Feta', zutaten:[{z:'vollkornbrot', m:2, u:'Scheibe'}, {z:'feta', m:60, u:'g'}]},
  ]},
 ],
 wege:[
  {id:'pfanne', name:'Eine Pfanne', geraete:['herd'], orte:['zuhause'], zeit:25, aktiv:15, schritte:[
   'Zwiebel, Knoblauch und Paprika würfeln und im Öl 5 Min. weich dünsten.',
   'Tomatenmark und Gewürze 1 Min. mitrösten, Dosentomaten (und Kichererbsen bzw. Spinat) dazu, 8 Min. dicklich einköcheln, salzen.',
   'Mit einem Löffel Mulden drücken, Eier hineinschlagen, Hüttenkäse in Klecksen dazwischen.',
   'Deckel drauf und bei kleiner Hitze 6–8 Min. stocken lassen, bis das Eiweiß fest ist.',
   'Feta darüberbröseln, mit Kräutern bestreuen und direkt aus der Pfanne essen.',
  ]},
 ],
},
{
 id:'gyros', name:'Hähnchen-Gyros-Teller mit Skyr-Tzatziki', mahlzeit:'abend', portionen:2, herkunft:'Griechisch', neu:true,
 beschreibung:'Gyros-gewürztes Hähnchen mit großem Bauernsalat und Tzatziki aus Skyr – viel Eiweiß, viel Frisches. Reste sind ein super Büro-Mittagessen.',
 basis:[ {z:'olivenoel', m:1.5, u:'EL'}, {z:'zwiebel', m:1, u:'Stück', t:'rot'}, {z:'gurke', m:0.5, u:'Stück'}, {z:'tomate', m:3, u:'Stück'}, {z:'paprika', m:1, u:'Stück'},
  {z:'salat', m:2, u:'Handvoll'}, {z:'skyr', m:250, u:'g', t:'für das Tzatziki'}, {z:'knoblauch', m:2, u:'Zehe'}, {z:'zitronensaft', m:1, u:'EL'},
  {z:'gewuerze', m:0, u:'nB', t:'Gyros-Gewürz: Paprika, Oregano, Thymian, Kreuzkümmel, Knoblauch, Pfeffer (Mischung ohne Zucker)'} ],
 bausteine:[
  {id:'fleisch', name:'Fleisch', standard:'haehnchen', optionen:[
   {id:'haehnchen', name:'Hähnchenbrust 300 g', zutaten:[{z:'haehnchenbrust', m:300, u:'g'}]},
   {id:'pute', name:'Putenbrust 300 g', zutaten:[{z:'putenbrust', m:300, u:'g'}]},
   {id:'halloumi', name:'Vegetarisch: Feta 150 g + Kichererbsen', zutaten:[{z:'feta', m:150, u:'g'}, {z:'kichererbsen', m:1, u:'Dose'}]},
  ]},
  {id:'beilage', name:'Beilage', standard:'salat', optionen:[
   {id:'salat', name:'Nur Bauernsalat + 50 g Feta', zutaten:[{z:'feta', m:50, u:'g'}]},
   {id:'wrap', name:'Im Vollkorn-Wrap (1 je Portion)', zutaten:[{z:'vollkorntortilla', m:2, u:'Stück'}]},
   {id:'kartoffel', name:'Ofenkartoffeln (150 g je Portion)', zutaten:[{z:'kartoffel', m:300, u:'g'}]},
  ]},
 ],
 wege:[
  {id:'pfanne', name:'Pfanne', geraete:['herd'], orte:['zuhause'], zeit:30, aktiv:20, schritte:[
   'Hähnchen in dünne Streifen schneiden, mit 1 EL Öl, Gyros-Gewürz und Salz mischen (gern schon morgens, dann zieht es durch).',
   'Tzatziki: Gurke grob raspeln, ausdrücken, mit Skyr, Knoblauch, Salz und etwas Zitrone verrühren.',
   'Salat: Tomaten, Paprika, restliche Gurke und rote Zwiebel schneiden, mit Blattsalat, Zitrone, ½ EL Öl, Oregano und Feta anmachen.',
   'Fleisch in einer sehr heißen Pfanne portionsweise 4–5 Min. kräftig anbraten, damit es Röstaromen bekommt.',
   'Mit Salat und Tzatziki anrichten.',
  ]},
  {id:'ofen', name:'Backofen', geraete:['ofen'], orte:['zuhause'], zeit:35, aktiv:15, schritte:[
   'Ofen auf 220 °C (Umluft 200 °C). Gewürzte Fleischstreifen und Zwiebelringe aufs Blech, 15–18 Min. rösten, die letzten 2 Min. mit Grill.',
   'Währenddessen Tzatziki und Salat wie oben zubereiten.',
  ]},
  {id:'box', name:'Als Büro-Box', geraete:[], orte:['buero','unterwegs','zuhause'], zeit:3, aktiv:3, vorbereitet:true, vorbereitung:'Gyros vom Vorabend', schritte:[
   'Fleisch kalt oder kurz erwärmt, Salat ohne Dressing und Tzatziki im Extra-Glas mitnehmen. Erst kurz vor dem Essen mischen.',
  ]},
 ],
},
{
 id:'dal', name:'Rote-Linsen-Dal mit Spinat', mahlzeit:'abend', portionen:3, herkunft:'Indisch', neu:true,
 beschreibung:'Cremiges Linsen-Curry mit Tomaten, Spinat und Ingwer, dazu Skyr-Raita. Linsen liefern Eiweiß und Ballaststoffe – mit Hähnchen oder Garnelen noch mehr.',
 basis:[ {z:'rapsoel', m:1, u:'EL'}, {z:'zwiebel', m:2, u:'Stück'}, {z:'knoblauch', m:3, u:'Zehe'}, {z:'ingwer', m:1, u:'Stück (daumengroß)'}, {z:'rote_linsen', m:200, u:'g'},
  {z:'tomaten_dose', m:1, u:'Dose'}, {z:'spinat', m:200, u:'g'}, {z:'gemuesebruehe', m:700, u:'ml'}, {z:'zitronensaft', m:1, u:'EL'},
  {z:'gewuerze', m:0, u:'nB', t:'Garam Masala, Kurkuma, Kreuzkümmel, Senfsaat, Chili'}, {z:'kraeuter', m:1, u:'Handvoll', t:'Koriander'} ],
 bausteine:[
  {id:'eiweiss', name:'Eiweiß obendrauf', standard:'haehnchen', optionen:[
   {id:'haehnchen', name:'Tandoori-Hähnchen 300 g', zutaten:[{z:'haehnchenbrust', m:300, u:'g'}]},
   {id:'garnelen', name:'Garnelen 300 g', zutaten:[{z:'garnelen', m:300, u:'g'}]},
   {id:'eier', name:'2 Eier je Portion', zutaten:[{z:'ei', m:6, u:'Stück'}]},
   {id:'tofu', name:'Tofu natur 400 g', zutaten:[{z:'tofu', m:400, u:'g'}]},
  ]},
  {id:'raita', name:'Raita', standard:'skyr', optionen:[
   {id:'skyr', name:'Skyr-Gurken-Raita', zutaten:[{z:'skyr', m:300, u:'g'}, {z:'gurke', m:0.25, u:'Stück'}]},
   {id:'ohne', name:'Ohne', zutaten:[]},
  ]},
  {id:'kokos', name:'Cremigkeit', standard:'light', optionen:[
   {id:'light', name:'Kokosmilch light 150 ml', zutaten:[{z:'kokosmilch_light', m:150, u:'ml'}]},
   {id:'ohne', name:'Ohne Kokosmilch', zutaten:[]},
  ]},
 ],
 wege:[
  {id:'topf', name:'Topf + Pfanne', geraete:['herd'], orte:['zuhause'], zeit:35, aktiv:15, schritte:[
   'Zwiebeln, Knoblauch und Ingwer fein hacken und im Öl 4 Min. dünsten, Gewürze 1 Min. mitrösten.',
   'Linsen abspülen, mit Tomaten und Brühe dazugeben und 15–18 Min. köcheln, bis sie zerfallen. Gelegentlich rühren.',
   'Kokosmilch und Spinat unterrühren, bis der Spinat zusammenfällt; mit Salz und Zitrone abschmecken.',
   'Hähnchen in Stücke schneiden, mit etwas Skyr, Garam Masala und Paprika einreiben und in der Pfanne 6–7 Min. braten (Garnelen 3 Min., Eier 9 Min. kochen).',
   'Raita: Gurke raspeln, mit Skyr, Salz, Kreuzkümmel und Minze oder Koriander verrühren.',
  ]},
  {id:'thermomix', name:'Thermomix', geraete:['thermomix'], orte:['zuhause'], zeit:35, aktiv:10, schritte:[
   'Zwiebeln, Knoblauch und Ingwer 5 Sek./Stufe 5 zerkleinern, Öl und Gewürze dazu, 3 Min./120 °C/Stufe 1.',
   'Linsen, Tomaten und 600 g Brühe dazu, 18 Min./100 °C/Linkslauf/Stufe 1. Hähnchen-Stücke im Varoma obenauf mitgaren.',
   'Kokosmilch und Spinat dazu, 2 Min./100 °C/Linkslauf/Sanftrührstufe, abschmecken.',
  ]},
  {id:'schnellkochtopf', name:'Schnellkochtopf', geraete:['schnellkochtopf','herd'], orte:['zuhause'], zeit:25, aktiv:10, schritte:[
   'Zwiebeln, Knoblauch, Ingwer und Gewürze im offenen Topf anschwitzen, Linsen, Tomaten und 500 ml Brühe dazu.',
   'Deckel zu, 5 Min. auf dem 2. Ring, Druck abfallen lassen. Spinat und Kokosmilch unterrühren.',
  ]},
  {id:'box', name:'Aus der Box aufwärmen', geraete:['mikrowelle'], orte:['buero','zuhause'], zeit:5, aktiv:2, vorbereitet:true, vorbereitung:'Dal vom Vortag', schritte:[
   'Dal mit einem Schuss Wasser 3 Min. bei 800 W erwärmen. Raita kalt dazu.',
  ]},
 ],
},
{
 id:'poke', name:'Poke Bowl mit Lachs, Edamame und Mango', mahlzeit:'mittag', portionen:1, herkunft:'Hawaiianisch', neu:true,
 beschreibung:'Bunte Schüssel mit Reis, rohem oder gebratenem Fisch, Edamame, knackigem Gemüse und Sesam. Das Dressing ohne Zucker – anders als in den meisten Poke-Läden.',
 basis:[ {z:'gurke', m:80, u:'g'}, {z:'karotte', m:0.5, u:'Stück'}, {z:'rotkohl', m:40, u:'g'}, {z:'edamame', m:60, u:'g'}, {z:'fruehlingszwiebel', m:1, u:'Stück'},
  {z:'sesam_schwarz', m:1, u:'TL'}, {z:'sojasauce', m:1, u:'EL'}, {z:'zitronensaft', m:1, u:'EL', t:'Limette'}, {z:'sesamoel', m:1, u:'TL'}, {z:'ingwer', m:0.3, u:'Stück (daumengroß)'} ],
 bausteine:[
  {id:'fisch', name:'Eiweiß', standard:'lachs', optionen:[
   {id:'lachs', name:'Lachs 120 g (Sashimi-Qualität oder kurz gebraten)', zutaten:[{z:'lachs', m:120, u:'g'}]},
   {id:'thunfisch', name:'Thunfisch natur aus der Dose', zutaten:[{z:'thunfisch', m:1, u:'Dose'}]},
   {id:'tofu', name:'Tofu natur 180 g, gebraten', zutaten:[{z:'tofu', m:180, u:'g'}]},
   {id:'garnelen', name:'Garnelen 150 g', zutaten:[{z:'garnelen', m:150, u:'g'}]},
  ]},
  {id:'basis', name:'Basis', standard:'reis', optionen:[
   {id:'reis', name:'Vollkornreis 120 g gekocht', zutaten:[{z:'vollkornreis_gekocht', m:120, u:'g'}]},
   {id:'halb', name:'Halb Reis, halb Salat', zutaten:[{z:'vollkornreis_gekocht', m:60, u:'g'}, {z:'salat', m:2, u:'Handvoll'}]},
   {id:'quinoa', name:'Quinoa 120 g gekocht', zutaten:[{z:'quinoa_gekocht', m:120, u:'g'}]},
  ]},
  {id:'frucht', name:'Frisch & cremig', standard:'mango', optionen:[
   {id:'mango', name:'Mango 50 g', zutaten:[{z:'mango', m:50, u:'g'}]},
   {id:'avocado', name:'½ Avocado', zutaten:[{z:'avocado', m:0.5, u:'Stück'}]},
   {id:'radieschen', name:'Radieschen', zutaten:[{z:'radieschen', m:60, u:'g'}]},
  ]},
 ],
 wege:[
  {id:'frisch', name:'Frisch anrichten', geraete:['herd'], orte:['zuhause'], zeit:20, aktiv:15, schritte:[
   'Reis kochen oder vorgegarten Reis verwenden. Edamame 3 Min. in kochendem Wasser garen, abschrecken.',
   'Dressing: Sojasauce, Limettensaft, Sesamöl und geriebenen Ingwer verrühren.',
   'Lachs in Würfel schneiden und mit 1 TL Dressing marinieren (oder Lachs/Tofu kurz scharf anbraten).',
   'Gurke, Möhre, Rotkohl und Mango in feine Streifen bzw. Würfel schneiden.',
   'Alles nebeneinander auf den Reis legen, Dressing darüber, mit Frühlingszwiebel und Sesam bestreuen.',
  ]},
  {id:'box', name:'Als Büro-Box', geraete:[], orte:['buero','unterwegs','draussen','zuhause'], zeit:3, aktiv:3, vorbereitet:true, vorbereitung:'Am Vorabend in die Box schichten', schritte:[
   'Am Vorabend in eine Box schichten – mit Thunfisch, Tofu oder gebratenem Lachs (rohen Fisch nicht über Nacht).',
   'Dressing im kleinen Glas mitnehmen, im Büro darübergeben.',
  ]},
 ],
},
{
 id:'burrito_bowl', name:'Burrito Bowl', mahlzeit:'mittag', portionen:1, herkunft:'Mexikanisch', neu:true,
 beschreibung:'Alles, was am Burrito gut ist – ohne Tortilla: Reis, schwarze Bohnen, gewürztes Hähnchen, Salsa, Salat und Skyr statt Sour Cream.',
 basis:[ {z:'schwarze_bohnen', m:80, u:'g'}, {z:'tomate', m:1, u:'Stück'}, {z:'paprika', m:0.5, u:'Stück'}, {z:'salat', m:1, u:'Handvoll'}, {z:'zwiebel', m:0.25, u:'Stück', t:'rot'},
  {z:'zitronensaft', m:1, u:'EL', t:'Limette'}, {z:'kraeuter', m:0.5, u:'Handvoll', t:'Koriander'}, {z:'skyr', m:60, u:'g', t:'statt Sour Cream'},
  {z:'gewuerze', m:0, u:'nB', t:'Kreuzkümmel, Paprika, Chipotle oder Chili, Oregano'} ],
 bausteine:[
  {id:'eiweiss', name:'Eiweiß', standard:'haehnchen', optionen:[
   {id:'haehnchen', name:'Hähnchenbrust 140 g', zutaten:[{z:'haehnchenbrust', m:140, u:'g'}]},
   {id:'rind', name:'Rinderhack 130 g', zutaten:[{z:'rinderhack', m:130, u:'g'}]},
   {id:'veggie', name:'Extra Bohnen + 2 Eier', zutaten:[{z:'schwarze_bohnen', m:80, u:'g'}, {z:'ei', m:2, u:'Stück'}]},
  ]},
  {id:'basis', name:'Basis', standard:'reis', optionen:[
   {id:'reis', name:'Vollkornreis 100 g gekocht', zutaten:[{z:'vollkornreis_gekocht', m:100, u:'g'}]},
   {id:'blumenkohl', name:'Limetten-Blumenkohlreis', zutaten:[{z:'blumenkohl', m:200, u:'g'}]},
  ]},
  {id:'extra', name:'Extra', standard:'avocado', optionen:[
   {id:'avocado', name:'¼ Avocado als Guacamole', zutaten:[{z:'avocado', m:0.25, u:'Stück'}]},
   {id:'mais', name:'Mais 50 g', zutaten:[{z:'mais', m:50, u:'g'}]},
   {id:'feta', name:'Feta 30 g (statt Queso)', zutaten:[{z:'feta', m:30, u:'g'}]},
  ]},
 ],
 wege:[
  {id:'prep', name:'Meal-Prep für 3 Tage', geraete:['herd','kuehlschrank'], orte:['zuhause'], zeit:35, aktiv:25, mal:3, hinweis:'Mengen × 3 – ergibt 3 Boxen.', schritte:[
   'Reis kochen (oder Blumenkohl fein reiben und 3 Min. in der Pfanne anbraten).',
   'Hähnchen in Streifen schneiden, mit den Gewürzen und Salz mischen und 6–7 Min. braten.',
   'Salsa: Tomate, Paprika und rote Zwiebel fein würfeln, mit Limette, Koriander und Salz mischen.',
   'Bohnen abspülen. Alles nebeneinander in Boxen schichten, Skyr und Avocado (mit Limette) getrennt in kleine Gläser.',
  ]},
  {id:'box', name:'Aus der Box', geraete:[], orte:['buero','unterwegs','draussen','zuhause'], zeit:3, aktiv:2, vorbereitet:true, vorbereitung:'Meal-Prep-Box', schritte:[
   'Kalt essen oder Reis, Bohnen und Fleisch 2 Min. erwärmen, dann Salsa, Salat und Skyr dazugeben.',
  ]},
  {id:'frisch', name:'Frisch in der Pfanne', geraete:['herd'], orte:['zuhause'], zeit:20, aktiv:15, schritte:[
   'Wie beim Meal-Prep, nur eine Portion – mit vorgegartem Reis geht es in 15 Minuten.',
  ]},
 ],
},
{
 id:'bolognese', name:'Gemüse-Bolognese mit Linsennudeln', mahlzeit:'abend', portionen:3, herkunft:'Italienisch', neu:true,
 beschreibung:'Die Lieblings-Bolognese mit halb so viel Fleisch und doppelt so viel Gemüse, auf Nudeln aus Linsen oder Vollkorn. Viel Eiweiß, kein Zucker in der Sauce.',
 basis:[ {z:'olivenoel', m:1, u:'EL'}, {z:'zwiebel', m:1, u:'Stück'}, {z:'knoblauch', m:2, u:'Zehe'}, {z:'karotte', m:2, u:'Stück'}, {z:'zucchini', m:1, u:'Stück'},
  {z:'champignons', m:200, u:'g'}, {z:'tomaten_dose', m:2, u:'Dose'}, {z:'tomatenmark', m:2, u:'EL'}, {z:'parmesan', m:3, u:'EL'},
  {z:'gewuerze', m:0, u:'nB', t:'Oregano, Thymian, Lorbeer, Pfeffer, etwas Muskat'} ],
 bausteine:[
  {id:'fleisch', name:'Fleisch', standard:'rind', optionen:[
   {id:'rind', name:'Mageres Rinderhack 400 g', zutaten:[{z:'rinderhack', m:400, u:'g'}]},
   {id:'linsen', name:'Rote Linsen 120 g + Rinderhack 200 g', zutaten:[{z:'rote_linsen', m:120, u:'g'}, {z:'rinderhack', m:200, u:'g'}]},
   {id:'pute', name:'Putenbrust, fein gehackt 400 g', zutaten:[{z:'putenbrust', m:400, u:'g'}]},
  ]},
  {id:'nudeln', name:'Nudeln', standard:'linse', optionen:[
   {id:'linse', name:'Linsen- oder Kichererbsennudeln (70 g je Portion)', zutaten:[{z:'linsennudeln', m:210, u:'g'}]},
   {id:'vollkorn', name:'Vollkornnudeln (70 g je Portion)', zutaten:[{z:'vollkornnudeln', m:210, u:'g'}]},
   {id:'zucchini', name:'Halb Nudeln, halb Zucchini-Spaghetti', zutaten:[{z:'vollkornnudeln', m:105, u:'g'}, {z:'zucchini', m:2, u:'Stück'}]},
  ]},
 ],
 wege:[
  {id:'topf', name:'Topf auf dem Herd', geraete:['herd'], orte:['zuhause'], zeit:45, aktiv:20, schritte:[
   'Zwiebel, Knoblauch, Möhren, Zucchini und Pilze sehr fein würfeln (oder im Zerkleinerer).',
   'Hack im Öl krümelig braun braten, Gemüse dazu und 5 Min. mitbraten, bis es Farbe nimmt.',
   'Tomatenmark 2 Min. mitrösten, Dosentomaten, Gewürze (und Linsen mit 200 ml Wasser) dazu, 25 Min. leise köcheln.',
   'Nudeln nach Packung garen (Linsennudeln nur kurz, sie werden schnell weich).',
   'Sauce mit Salz und Pfeffer abschmecken, mit Parmesan servieren.',
  ]},
  {id:'thermomix', name:'Thermomix', geraete:['thermomix','herd'], orte:['zuhause'], zeit:40, aktiv:10, schritte:[
   'Zwiebel, Knoblauch, Möhren, Zucchini und Pilze in Stücken 5 Sek./Stufe 5 zerkleinern, Öl dazu, 5 Min./120 °C/Stufe 1.',
   'Hack und Tomatenmark dazu, 5 Min./120 °C/Linkslauf/Stufe 1.',
   'Tomaten und Gewürze dazu, 20 Min./100 °C/Linkslauf/Stufe 1 ohne Messbecher. Nudeln währenddessen auf dem Herd kochen.',
  ]},
  {id:'box', name:'Aus der Box aufwärmen', geraete:['mikrowelle'], orte:['buero','zuhause'], zeit:5, aktiv:2, vorbereitet:true, vorbereitung:'Bolognese vom Vortag', schritte:[
   'Nudeln und Sauce gemischt 3 Min. bei 800 W erwärmen, umrühren, 1 Min. weiter. Parmesan erst danach.',
  ]},
 ],
},
{
 id:'wok_rind', name:'Rindfleisch-Brokkoli aus dem Wok', mahlzeit:'abend', portionen:2, herkunft:'Chinesisch', neu:true,
 beschreibung:'Schnelles Feierabendgericht in 20 Minuten: zartes Rind, viel knackiges Gemüse, Ingwer-Knoblauch-Sauce ohne Zucker.',
 basis:[ {z:'rapsoel', m:1, u:'EL'}, {z:'knoblauch', m:3, u:'Zehe'}, {z:'ingwer', m:1, u:'Stück (daumengroß)'}, {z:'sojasauce', m:3, u:'EL'}, {z:'sesamoel', m:1, u:'TL'},
  {z:'fruehlingszwiebel', m:3, u:'Stück'}, {z:'sesam_schwarz', m:1, u:'TL'}, {z:'gewuerze', m:0, u:'nB', t:'Chiliflocken, 1 TL Speisestärke zum Binden'} ],
 bausteine:[
  {id:'fleisch', name:'Eiweiß', standard:'rind', optionen:[
   {id:'rind', name:'Hüftsteak in Streifen 300 g', zutaten:[{z:'rind_huefte', m:300, u:'g'}]},
   {id:'haehnchen', name:'Hähnchenbrust 300 g', zutaten:[{z:'haehnchenbrust', m:300, u:'g'}]},
   {id:'garnelen', name:'Garnelen 300 g', zutaten:[{z:'garnelen', m:300, u:'g'}]},
   {id:'tofu', name:'Tofu natur 400 g', zutaten:[{z:'tofu', m:400, u:'g'}]},
  ]},
  {id:'gemuese', name:'Gemüse', standard:'brokkoli', optionen:[
   {id:'brokkoli', name:'Brokkoli + Paprika', zutaten:[{z:'brokkoli', m:400, u:'g'}, {z:'paprika', m:1, u:'Stück'}]},
   {id:'kohl', name:'Spitzkohl, Möhre, Pilze', zutaten:[{z:'spitzkohl', m:300, u:'g'}, {z:'karotte', m:1, u:'Stück'}, {z:'champignons', m:150, u:'g'}]},
   {id:'schoten', name:'Zuckerschoten, Pak Choi oder Spinat, Bambus', zutaten:[{z:'zuckerschoten', m:200, u:'g'}, {z:'spinat', m:150, u:'g'}, {z:'bambus', m:1, u:'Dose'}]},
  ]},
  {id:'beilage', name:'Beilage', standard:'reis', optionen:[
   {id:'reis', name:'Vollkornreis (60 g roh je Portion)', zutaten:[{z:'vollkornreis_roh', m:120, u:'g'}]},
   {id:'blumenkohl', name:'Blumenkohlreis', zutaten:[{z:'blumenkohl', m:400, u:'g'}]},
   {id:'nudeln', name:'Vollkornnudeln (60 g je Portion)', zutaten:[{z:'vollkornnudeln', m:120, u:'g'}]},
  ]},
 ],
 wege:[
  {id:'wok', name:'Wok', geraete:['herd'], orte:['zuhause'], zeit:25, aktiv:20, schritte:[
   'Reis aufsetzen (oder Reste vom Vortag nehmen).',
   'Fleisch in dünne Streifen schneiden, mit 1 EL Sojasauce und der Speisestärke mischen.',
   'Sauce: 2 EL Sojasauce, 4 EL Wasser, geriebener Ingwer, Knoblauch und Chili verrühren.',
   'Wok sehr heiß werden lassen, Öl hinein, Fleisch in 2 Portionen je 1–2 Min. scharf anbraten, herausnehmen.',
   'Gemüse 3–4 Min. unter Rühren braten (Brokkoli mit 2 EL Wasser und Deckel 2 Min. dämpfen).',
   'Fleisch und Sauce dazu, 1 Min. durchschwenken, mit Sesamöl, Frühlingszwiebeln und Sesam servieren.',
  ]},
  {id:'box', name:'Reste aus der Box', geraete:['mikrowelle'], orte:['buero','zuhause'], zeit:4, aktiv:2, vorbereitet:true, vorbereitung:'Wok-Gericht vom Vortag', schritte:[
   '2–3 Min. bei 800 W erwärmen – Gemüse bleibt am besten, wenn es am Vortag knackig war.',
  ]},
 ],
},
{
 id:'salat_nicoise', name:'Großer Salat Niçoise', mahlzeit:'mittag', portionen:1, herkunft:'Französisch', neu:true,
 beschreibung:'Sattmacher-Salat mit Thunfisch, Eiern, grünen Bohnen, Kartoffeln und Oliven. Braucht im Büro keine Küche.',
 basis:[ {z:'salat', m:3, u:'Handvoll'}, {z:'tomate', m:1, u:'Handvoll'}, {z:'gruene_bohnen', m:100, u:'g'}, {z:'gurke', m:60, u:'g'}, {z:'oliven', m:15, u:'g'},
  {z:'olivenoel', m:0.5, u:'EL'}, {z:'zitronensaft', m:1, u:'EL', t:'oder Essig'}, {z:'gewuerze', m:0, u:'nB', t:'Senf, Salz, Pfeffer'} ],
 bausteine:[
  {id:'eiweiss', name:'Eiweiß', standard:'thunfisch', optionen:[
   {id:'thunfisch', name:'Thunfisch natur + 2 Eier', zutaten:[{z:'thunfisch', m:1, u:'Dose'}, {z:'ei', m:2, u:'Stück'}]},
   {id:'haehnchen', name:'Hähnchenbrust 120 g + 1 Ei', zutaten:[{z:'haehnchenbrust', m:120, u:'g'}, {z:'ei', m:1, u:'Stück'}]},
   {id:'lachs', name:'Lachs 100 g + 1 Ei', zutaten:[{z:'lachs', m:100, u:'g'}, {z:'ei', m:1, u:'Stück'}]},
  ]},
  {id:'saettigung', name:'Sättigungsbeilage', standard:'kartoffel', optionen:[
   {id:'kartoffel', name:'Kartoffeln 120 g', zutaten:[{z:'kartoffel', m:120, u:'g'}]},
   {id:'kichererbsen', name:'Kichererbsen 80 g', zutaten:[{z:'kichererbsen', m:80, u:'g'}]},
   {id:'brot', name:'1 Scheibe Vollkornbrot', zutaten:[{z:'vollkornbrot', m:1, u:'Scheibe'}]},
  ]},
 ],
 wege:[
  {id:'frisch', name:'Frisch zubereiten', geraete:['herd'], orte:['zuhause'], zeit:25, aktiv:15, schritte:[
   'Kartoffeln 15–18 Min. kochen, Eier 9 Min. kochen, grüne Bohnen die letzten 6 Min. mit zu den Kartoffeln.',
   'Alles abschrecken, Kartoffeln und Eier vierteln.',
   'Dressing: Öl, Zitrone oder Essig, 1 TL Senf, Salz, Pfeffer.',
   'Salat, Tomaten, Gurke, Bohnen, Kartoffeln, Eier, Thunfisch und Oliven anrichten, Dressing darüber.',
  ]},
  {id:'box', name:'Als Büro-Box', geraete:[], orte:['buero','unterwegs','draussen','zuhause'], zeit:3, aktiv:3, vorbereitet:true, vorbereitung:'Kartoffeln, Bohnen und Eier am Vorabend kochen', schritte:[
   'Am Vorabend alles in eine Box, Salat obenauf, Dressing im Gläschen.',
   'Thunfischdose ungeöffnet mitnehmen und erst im Büro öffnen – bleibt frischer.',
  ]},
 ],
},
{
 id:'wraps', name:'Vollkorn-Wraps mit Hähnchen und Knackgemüse', mahlzeit:'mittag', portionen:1, herkunft:'Schnell', neu:true,
 beschreibung:'Zwei Wraps, prall gefüllt mit Eiweiß und Gemüse, Skyr-Kräuter-Creme statt Mayo. Lassen sich gut einpacken.',
 basis:[ {z:'vollkorntortilla', m:2, u:'Stück'}, {z:'salat', m:1, u:'Handvoll'}, {z:'paprika', m:0.5, u:'Stück'}, {z:'gurke', m:60, u:'g'}, {z:'karotte', m:0.5, u:'Stück'},
  {z:'skyr', m:60, u:'g', t:'mit Kräutern, Salz und etwas Knoblauch'}, {z:'kraeuter', m:0.5, u:'Handvoll'} ],
 bausteine:[
  {id:'fuellung', name:'Füllung', standard:'haehnchen', optionen:[
   {id:'haehnchen', name:'Hähnchenbrust 130 g', zutaten:[{z:'haehnchenbrust', m:130, u:'g'}]},
   {id:'pute', name:'Putenbrust-Aufschnitt 100 g + 1 Ei', zutaten:[{z:'putenaufschnitt', m:100, u:'g'}, {z:'ei', m:1, u:'Stück'}]},
   {id:'thunfisch', name:'Thunfisch natur', zutaten:[{z:'thunfisch', m:1, u:'Dose'}]},
   {id:'tofu', name:'Räuchertofu 120 g + Hummus', zutaten:[{z:'raeuchertofu', m:120, u:'g'}, {z:'hummus', m:1, u:'EL'}]},
  ]},
 ],
 wege:[
  {id:'pfanne', name:'Mit gebratenem Hähnchen', geraete:['herd'], orte:['zuhause'], zeit:15, aktiv:15, schritte:[
   'Hähnchen in Streifen schneiden, mit Paprika, Salz und Pfeffer würzen und 5–6 Min. braten.',
   'Gemüse in feine Streifen schneiden, Skyr mit Kräutern verrühren.',
   'Wraps kurz in der trockenen Pfanne erwärmen, mit Creme bestreichen, Salat, Gemüse und Fleisch daraufgeben, unten einschlagen und aufrollen.',
  ]},
  {id:'kalt', name:'Ohne Herd (Aufschnitt, Thunfisch, Tofu)', geraete:[], orte:['zuhause','buero'], zeit:10, aktiv:10, schritte:[
   'Wraps mit Skyr-Creme bestreichen, Salat und Gemüsestreifen darauf, Aufschnitt/Thunfisch/Tofu dazu, fest aufrollen.',
   'Zum Mitnehmen in Butterbrotpapier oder Alufolie wickeln und halbieren.',
  ]},
  {id:'box', name:'Eingepackt mitnehmen', geraete:[], orte:['buero','unterwegs','draussen'], zeit:1, aktiv:1, vorbereitet:true, vorbereitung:'Wraps morgens rollen', schritte:['Gerollte Wraps kühl halten und innerhalb eines halben Tages essen.']},
 ],
},
{
 id:'eintopf_orient', name:'Kichererbsen-Gemüse-Eintopf mit Hähnchen', mahlzeit:'abend', portionen:3, herkunft:'Marokkanisch', neu:true,
 beschreibung:'Warmer Eintopf mit Kreuzkümmel, Zimt und Paprika, viel Gemüse, Kichererbsen und Hähnchen. Mit Zitronen-Skyr. Gut vorzukochen.',
 basis:[ {z:'olivenoel', m:1, u:'EL'}, {z:'zwiebel', m:2, u:'Stück'}, {z:'knoblauch', m:3, u:'Zehe'}, {z:'karotte', m:2, u:'Stück'}, {z:'zucchini', m:1, u:'Stück'},
  {z:'paprika', m:1, u:'Stück'}, {z:'kichererbsen', m:1, u:'Dose'}, {z:'tomaten_dose', m:1, u:'Dose'}, {z:'gemuesebruehe', m:500, u:'ml'}, {z:'spinat', m:100, u:'g'},
  {z:'skyr', m:200, u:'g', t:'mit Zitrone und Minze'}, {z:'gewuerze', m:0, u:'nB', t:'Kreuzkümmel, Zimt, Paprika, Kurkuma, Chili, Ras el-Hanout'} ],
 bausteine:[
  {id:'eiweiss', name:'Eiweiß', standard:'haehnchen', optionen:[
   {id:'haehnchen', name:'Hähnchenbrust 450 g', zutaten:[{z:'haehnchenbrust', m:450, u:'g'}]},
   {id:'pute', name:'Putenbrust 450 g', zutaten:[{z:'putenbrust', m:450, u:'g'}]},
   {id:'veggie', name:'Rote Linsen 120 g + Feta 120 g', zutaten:[{z:'rote_linsen', m:120, u:'g'}, {z:'feta', m:120, u:'g'}]},
  ]},
  {id:'gemuese', name:'Extra-Gemüse', standard:'kuerbis', optionen:[
   {id:'kuerbis', name:'Hokkaido 300 g', zutaten:[{z:'kuerbis', m:300, u:'g'}]},
   {id:'aubergine', name:'Aubergine', zutaten:[{z:'aubergine', m:1, u:'Stück'}]},
   {id:'blumenkohl', name:'Blumenkohl 300 g', zutaten:[{z:'blumenkohl', m:300, u:'g'}]},
  ]},
 ],
 wege:[
  {id:'topf', name:'Topf auf dem Herd', geraete:['herd'], orte:['zuhause'], zeit:45, aktiv:20, schritte:[
   'Hähnchen würfeln, salzen und im Öl rundum anbraten, herausnehmen.',
   'Zwiebeln und Knoblauch dünsten, Gewürze 1 Min. mitrösten.',
   'Gemüse in Würfeln, Tomaten und Brühe dazu, 20 Min. köcheln.',
   'Kichererbsen und Hähnchen zurück in den Topf, 5 Min. ziehen lassen, Spinat unterheben, abschmecken.',
   'Mit Zitronen-Minz-Skyr servieren.',
  ]},
  {id:'thermomix', name:'Thermomix', geraete:['thermomix'], orte:['zuhause'], zeit:40, aktiv:10, schritte:[
   'Zwiebeln und Knoblauch 5 Sek./Stufe 5, Öl und Gewürze dazu, 3 Min./120 °C/Stufe 1.',
   'Gemüse in Würfeln, Tomaten und 400 g Brühe dazu; Hähnchenwürfel im Varoma aufsetzen. 22 Min./Varoma/Linkslauf/Stufe 1.',
   'Kichererbsen, Hähnchen und Spinat in den Mixtopf, 3 Min./100 °C/Linkslauf/Sanftrührstufe.',
  ]},
  {id:'schnellkochtopf', name:'Schnellkochtopf', geraete:['schnellkochtopf','herd'], orte:['zuhause'], zeit:30, aktiv:15, schritte:[
   'Hähnchen, Zwiebeln und Gewürze im offenen Topf anbraten, Gemüse, Tomaten und 300 ml Brühe dazu.',
   'Deckel zu, 6 Min. auf dem 2. Ring, Druck abfallen lassen, Kichererbsen und Spinat unterrühren.',
  ]},
  {id:'box', name:'Aus der Box aufwärmen', geraete:['mikrowelle'], orte:['buero','zuhause'], zeit:5, aktiv:2, vorbereitet:true, vorbereitung:'Eintopf vom Vortag', schritte:['3 Min. bei 800 W erwärmen, umrühren, 1 Min. weiter. Skyr kalt dazu.']},
 ],
},
{
 id:'ofen_haehnchen', name:'Ofen-Hähnchen mit Feta und Ofengemüse', mahlzeit:'abend', portionen:2, herkunft:'Mediterran', neu:true,
 beschreibung:'Kräuter-Hähnchen auf buntem Ofengemüse, Feta zerläuft darüber. 10 Minuten schnippeln, den Rest macht der Ofen.',
 basis:[ {z:'olivenoel', m:1.5, u:'EL'}, {z:'knoblauch', m:3, u:'Zehe'}, {z:'zwiebel', m:1, u:'Stück', t:'rot'}, {z:'feta', m:80, u:'g'}, {z:'zitronensaft', m:1, u:'EL'},
  {z:'gewuerze', m:0, u:'nB', t:'Rosmarin, Thymian, Oregano, Paprika, Chili'} ],
 bausteine:[
  {id:'fleisch', name:'Eiweiß', standard:'haehnchen', optionen:[
   {id:'haehnchen', name:'Hähnchenbrust 350 g', zutaten:[{z:'haehnchenbrust', m:350, u:'g'}]},
   {id:'pute', name:'Putenbrust 350 g', zutaten:[{z:'putenbrust', m:350, u:'g'}]},
   {id:'kichererbsen', name:'Vegetarisch: Kichererbsen + mehr Feta', zutaten:[{z:'kichererbsen', m:1, u:'Dose'}, {z:'feta', m:100, u:'g'}]},
  ]},
  {id:'gemuese', name:'Gemüse', standard:'sommer', optionen:[
   {id:'sommer', name:'Zucchini, Paprika, Kirschtomaten', zutaten:[{z:'zucchini', m:1, u:'Stück'}, {z:'paprika', m:2, u:'Stück'}, {z:'tomate', m:2, u:'Handvoll'}]},
   {id:'winter', name:'Kürbis, Rote Bete, Rosenkohl/Brokkoli', zutaten:[{z:'kuerbis', m:300, u:'g'}, {z:'rote_bete', m:2, u:'Knolle'}, {z:'brokkoli', m:250, u:'g'}]},
   {id:'aubergine', name:'Aubergine, Paprika, Fenchel', zutaten:[{z:'aubergine', m:1, u:'Stück'}, {z:'paprika', m:1, u:'Stück'}, {z:'fenchel', m:1, u:'Knolle'}]},
  ]},
  {id:'beilage', name:'Beilage', standard:'ohne', optionen:[
   {id:'ohne', name:'Ohne', zutaten:[]},
   {id:'kartoffel', name:'Kartoffeln (150 g je Portion)', zutaten:[{z:'kartoffel', m:300, u:'g'}]},
   {id:'bulgur', name:'Bulgur (150 g gekocht je Portion)', zutaten:[{z:'bulgur_gekocht', m:300, u:'g'}]},
  ]},
 ],
 wege:[
  {id:'ofen', name:'Backofen', geraete:['ofen'], orte:['zuhause'], zeit:40, aktiv:12, schritte:[
   'Ofen auf 200 °C (Umluft 180 °C) vorheizen.',
   'Gemüse (und Kartoffeln) grob würfeln, mit Öl, Knoblauch, Kräutern, Salz und Pfeffer in eine Auflaufform oder aufs Blech, 15 Min. rösten.',
   'Hähnchen salzen, mit Paprika einreiben und auf das Gemüse legen, Feta darüberbröseln.',
   'Weitere 18–20 Min. garen, bis das Hähnchen durch ist (innen weiß, Saft klar). Mit Zitrone beträufeln.',
  ]},
  {id:'box', name:'Aus der Box', geraete:['mikrowelle'], orte:['buero','zuhause'], zeit:4, aktiv:2, vorbereitet:true, vorbereitung:'Ofengericht vom Vortag', schritte:['Kalt als Salat mit etwas Rucola oder 2–3 Min. warm.']},
 ],
},
{
 id:'ruehrei', name:'Gemüse-Rührei mit Vollkornbrot', mahlzeit:'fruehstueck', portionen:1, herkunft:'Wochenende', neu:true,
 beschreibung:'Herzhafte Abwechslung zum Haferflocken-Frühstück, z. B. am Wochenende: cremiges Rührei mit Gemüse und Hüttenkäse.',
 basis:[ {z:'ei', m:3, u:'Stück'}, {z:'rapsoel', m:1, u:'TL'}, {z:'kraeuter', m:0.5, u:'Handvoll', t:'Schnittlauch'} ],
 bausteine:[
  {id:'gemuese', name:'Gemüse', standard:'tomate', optionen:[
   {id:'tomate', name:'Tomaten + Spinat', zutaten:[{z:'tomate', m:1, u:'Stück'}, {z:'spinat', m:50, u:'g'}]},
   {id:'paprika', name:'Paprika + Frühlingszwiebel', zutaten:[{z:'paprika', m:0.5, u:'Stück'}, {z:'fruehlingszwiebel', m:1, u:'Stück'}]},
   {id:'pilze', name:'Champignons + Spinat', zutaten:[{z:'champignons', m:100, u:'g'}, {z:'spinat', m:50, u:'g'}]},
  ]},
  {id:'eiweiss', name:'Extra', standard:'huette', optionen:[
   {id:'huette', name:'Hüttenkäse 100 g', zutaten:[{z:'huettenkaese', m:100, u:'g'}]},
   {id:'feta', name:'Feta 30 g', zutaten:[{z:'feta', m:30, u:'g'}]},
   {id:'lachs', name:'Räucherlachs-Art: Lachs 50 g', zutaten:[{z:'lachs', m:50, u:'g'}]},
  ]},
  {id:'brot', name:'Dazu', standard:'brot', optionen:[
   {id:'brot', name:'1 Scheibe Vollkornbrot', zutaten:[{z:'vollkornbrot', m:1, u:'Scheibe'}]},
   {id:'obst', name:'Obst: 1 Kiwi + ½ Apfel', zutaten:[{z:'kiwi', m:1, u:'Stück'}, {z:'apfel', m:0.5, u:'Stück'}]},
  ]},
 ],
 wege:[
  {id:'pfanne', name:'Pfanne', geraete:['herd'], orte:['zuhause'], zeit:10, aktiv:10, schritte:[
   'Gemüse klein schneiden und im Öl 2–3 Min. anbraten.',
   'Eier mit Salz und Pfeffer verquirlen, dazugießen und bei mittlerer Hitze langsam mit dem Pfannenwender zusammenschieben.',
   'Wenn es fast gestockt ist, Hüttenkäse oder Feta unterheben, mit Schnittlauch bestreuen.',
  ]},
 ],
},
{
 id:'snack_skyr', name:'Skyr mit Beeren', mahlzeit:'snack', portionen:1,
 beschreibung:'Schneller Eiweiß-Snack, wenn am Tag noch Eiweiß fehlt.',
 basis:[ {z:'skyr', m:200, u:'g'}, {z:'heidelbeeren', m:80, u:'g'} ], bausteine:[],
 wege:[ {id:'los', name:'Einfach anrühren', geraete:[], orte:['zuhause','buero','unterwegs','draussen'], zeit:2, aktiv:2, schritte:['Skyr in eine Schale, Beeren darüber.'] } ],
},
{
 id:'snack_eier', name:'2 hart gekochte Eier', mahlzeit:'snack', portionen:1,
 beschreibung:'Lässt sich gut vorkochen und mitnehmen.',
 basis:[ {z:'ei', m:2, u:'Stück'} ], bausteine:[],
 wege:[
  {id:'kochen', name:'Kochen', geraete:['herd'], orte:['zuhause'], zeit:12, aktiv:2, schritte:['Eier anpiksen, in kochendes Wasser legen, 9 Min. kochen, kalt abschrecken.']},
  {id:'box', name:'Vorgekocht mitnehmen', geraete:[], orte:['buero','unterwegs','draussen','zuhause'], zeit:1, aktiv:1, vorbereitet:true, vorbereitung:'Vorgekochte Eier', schritte:['Schälen, salzen, essen. Gekocht halten sie sich ungeschält etwa eine Woche im Kühlschrank.']},
 ],
},
{
 id:'snack_quark', name:'Zimt-Quark mit Apfel', mahlzeit:'snack', portionen:1,
 beschreibung:'Sättigt lange, viel Eiweiß, kein Zucker.',
 basis:[ {z:'magerquark', m:250, u:'g'}, {z:'apfel', m:0.5, u:'Stück'}, {z:'zimt', m:1, u:'TL'} ], bausteine:[],
 wege:[ {id:'los', name:'Anrühren', geraete:[], orte:['zuhause','buero'], zeit:3, aktiv:3, schritte:['Quark mit einem Schuss Wasser cremig rühren, Zimt dazu, Apfel klein schneiden und unterheben.']} ],
},
],

/* Eiweiß aufstocken: Zugaben zu einer Mahlzeit, Mengen je Portion. kaufbar = gibt's fertig im Supermarkt. */
booster: [
 {id:'quark100', name:'+100 g Magerquark', mahlzeiten:['fruehstueck'], zutaten:[{z:'magerquark', m:100, u:'g'}], kaufbar:true},
 {id:'quark2el', name:'+2 gehäufte EL Quark', mahlzeiten:['fruehstueck'], zutaten:[{z:'magerquark', m:2, u:'EL (sehr stark gehäuft)'}]},
 {id:'skyr150', name:'+150 g Skyr', mahlzeiten:['fruehstueck','mittag'], zutaten:[{z:'skyr', m:150, u:'g'}], kaufbar:true},
 {id:'eier2', name:'+2 Eier', mahlzeiten:['fruehstueck','mittag','abend'], zutaten:[{z:'ei', m:2, u:'Stück'}], kaufbar:true, hinweis:'gekocht, als Rührei oder Spiegelei'},
 {id:'huette', name:'+Hüttenkäse (200 g)', mahlzeiten:['fruehstueck','mittag'], zutaten:[{z:'huettenkaese', m:1, u:'Becher'}], kaufbar:true},
 {id:'haehnchen100', name:'+100 g Hähnchenbrust', mahlzeiten:['mittag','abend'], zutaten:[{z:'haehnchenbrust', m:100, u:'g'}]},
 {id:'pute', name:'+Putenbrust-Aufschnitt (100 g)', mahlzeiten:['mittag'], zutaten:[{z:'putenaufschnitt', m:1, u:'Packung'}], kaufbar:true},
 {id:'thunfisch', name:'+1 Dose Thunfisch natur', mahlzeiten:['mittag'], zutaten:[{z:'thunfisch', m:1, u:'Dose'}], kaufbar:true},
 {id:'edamame', name:'+80 g Edamame', mahlzeiten:['mittag','abend'], zutaten:[{z:'edamame', m:80, u:'g'}]},
 {id:'skyrdip', name:'+Skyr-Dip (100 g)', mahlzeiten:['mittag','abend'], zutaten:[{z:'skyr', m:100, u:'g'}]},
 {id:'tofu', name:'+100 g Räuchertofu', mahlzeiten:['mittag','abend'], zutaten:[{z:'raeuchertofu', m:100, u:'g'}]},
 {id:'garnelen', name:'+100 g Garnelen', mahlzeiten:['abend'], zutaten:[{z:'garnelen', m:100, u:'g'}]},
 {id:'linsen', name:'+100 g Linsen', mahlzeiten:['mittag','abend'], zutaten:[{z:'linsen_schwarz', m:100, u:'g'}]},
],
};
