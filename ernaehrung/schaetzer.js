/* Freitext-Schätzer: „zwei Brötchen mit Käse, ein Cappuccino und eine Banane“ → Nährwerte.
   Läuft komplett auf dem Gerät. Erkennt Lebensmittel aus der Liste unten, die eigenen Rezepte und Mengenangaben.
   Liste: Namen (| getrennt), übliche Portion in g, je 100 g: kcal, Eiweiß, KH, Fett, Ballaststoffe, Zucker, zz (1 = meist Zucker zugesetzt), Einheiten. */
const ERN_LM = (() => {
const L = [
 // Brot und Gebäck
 ['brötchen|semmel|semmeln|schrippe|schrippen|weizenbrötchen|weckle|wecken|brötchenhälfte', 60, 270,9,52,2,3,3],
 ['vollkornbrötchen|körnerbrötchen|dinkelbrötchen|roggenbrötchen|mehrkornbrötchen', 70, 250,10,42,4,6,2],
 ['brezel|brezeln|breze|brezn|laugenbrezel|laugenbrötchen|laugenstange|laugenstangen', 85, 270,8,54,2,2,1],
 ['brot|brotscheibe|brotscheiben|graubrot|mischbrot|weißbrot|baguettescheibe', 50, 240,8,45,1.5,5,2, 0, {scheibe:50}],
 ['vollkornbrot|schwarzbrot|roggenbrot|pumpernickel|körnerbrot|dinkelbrot', 50, 210,7,38,1.5,8,3, 0, {scheibe:50}],
 ['toast|toastbrot|toastscheibe|toastscheiben', 25, 260,8,47,4,3,5, 0, {scheibe:25}],
 ['knäckebrot|knäcke', 10, 350,10,65,2,15,2, 0, {scheibe:10}],
 ['wrap|wraps|tortilla|tortillas', 220, 220,10,25,8,2,3],
 ['sandwich|sandwiches|belegtes brötchen|belegte brötchen|baguette|ciabatta|panini|bagel', 180, 240,11,28,9,2,3],
 ['wurstbrot|wurstbrötchen|wurstsemmel|salamibrötchen|salamibrot|schinkenbrötchen|schinkenbrot|schinkensemmel', 90, 260,11,32,10,2.5,2],
 ['käsebrot|käsebrötchen|käsesemmel|käsestulle', 90, 290,13,32,12,2.5,2],
 ['croissant|croissants|hörnchen|buttercroissant', 60, 410,8,45,21,2,10, 1],
 ['franzbrötchen|zimtschnecke|zimtschnecken|plunder|teilchen|berliner|krapfen|donut|donuts|schnecke', 85, 400,6,50,19,2,20, 1],
 ['kuchen|torte|käsekuchen|apfelkuchen|streuselkuchen|marmorkuchen|stück kuchen|kuchenstück', 120, 300,5,40,13,1,25, 1, {stück:120}],
 ['muffin|muffins|brownie|brownies', 90, 390,5,50,18,1.5,28, 1],
 ['keks|kekse|plätzchen|cookie|cookies|butterkekse', 30, 480,6,65,22,2,30, 1, {stück:10}],
 ['pfannkuchen|eierkuchen|crêpe|crêpes|crepe|crepes|waffel|waffeln|pancakes|pancake', 120, 230,7,30,9,1,10, 1, {stück:60}],
 ['pizza|pizzen|salamipizza|pizza salami|pizza margherita|margherita|pizza funghi|pizza tonno|thunfischpizza|pizza hawaii|pizza schinken', 400, 250,11,30,9,2,3, 0, {scheibe:120, ganze:400}],
 ['flammkuchen|quiche', 300, 260,8,22,15,1.5,3],
 // Aufstrich und Belag
 ['butter', 10, 740,0.7,0.6,83,0,0.6],
 ['margarine', 10, 700,0.2,0.5,78,0,0.5],
 ['käse|gouda|emmentaler|bergkäse|cheddar|edamer|tilsiter|käsescheibe|käsescheiben|schnittkäse', 30, 360,25,0,28,0,0, 0, {scheibe:25}],
 ['frischkäse|philadelphia', 30, 240,6,3,23,0,3],
 ['mozzarella', 125, 250,18,1,19,0,1, 0, {kugel:125}],
 ['feta|schafskäse|hirtenkäse', 50, 250,17,0.7,20,0,0.7],
 ['parmesan|grana padano', 10, 400,35,0,29,0,0],
 ['camembert|brie', 40, 300,20,0,24,0,0],
 ['salami|chorizo|mettwurst|cervelatwurst', 20, 380,22,1,32,0,1, 0, {scheibe:8}],
 ['schinken|kochschinken|putenbrust aufschnitt|putenaufschnitt|hähnchenaufschnitt|aufschnitt', 30, 115,20,1,3.5,0,1, 0, {scheibe:20}],
 ['leberwurst|teewurst|streichwurst|fleischwurst|lyoner|gelbwurst', 30, 300,13,1,27,0,1, 0, {scheibe:15}],
 ['mett|hackepeter|zwiebelmett', 60, 200,20,0,13,0,0],
 ['nutella|nuss-nougat-creme|nussnougatcreme|schokocreme', 20, 540,6,57,31,3,56, 1],
 ['marmelade|konfitüre|honig|sirup|gelee', 20, 280,0.4,68,0,1,62, 1],
 ['erdnussbutter|erdnussmus|mandelmus', 20, 610,25,12,50,7,6],
 ['avocado|avocados', 100, 160,2,2,15,7,0.7],
 ['ei|eier|frühstücksei|frühstückseier|gekochtes ei|gekochte eier|spiegelei|spiegeleier', 55, 140,12.6,0.7,9.5,0,0.7],
 ['rührei|rühreier|omelett|omelette', 130, 170,11,1.5,13,0,1.5],
 // Milchprodukte
 ['milch|vollmilch|fettarme milch|hafermilch|sojamilch', 200, 60,3.3,4.8,3,0,4.8, 0, {schuss:30}],
 ['joghurt|naturjoghurt|griechischer joghurt|kefir|buttermilch', 150, 60,4,4.5,2.5,0,4.5],
 ['fruchtjoghurt|joghurtdrink|trinkjoghurt|vanillejoghurt', 150, 100,3.5,15,3,0,14, 1],
 ['quark|magerquark|speisequark', 150, 67,12,4,0.3,0,4, 0, {becher:250}],
 ['skyr', 150, 63,11,4,0.2,0,4, 0, {becher:150}],
 ['hüttenkäse|körniger frischkäse', 200, 100,12.5,2.6,4.3,0,2.6, 0, {becher:200}],
 ['pudding|grießbrei|milchreis', 150, 110,3.5,18,3,0,14, 1, {becher:150}],
 ['eis|eiscreme|speiseeis|eiskugel|eiskugeln', 60, 210,3.5,25,10,0.5,22, 1, {kugel:60, becher:150}],
 ['ayran', 250, 37,1.7,2.3,1.8,0,2.3, 0, {glas:250, becher:250}],
 ['lassi|mango lassi|mangolassi', 250, 90,3,15,2,0.3,14, 1, {glas:250}],
 ['proteinshake|eiweißshake|proteindrink|eiweißdrink', 330, 35,7,1.5,0.5,0,1],
 ['proteinpudding|proteinjoghurt|high protein pudding', 200, 75,10,6,1.5,0,4],
 // Getränke
 ['kaffee|espresso|schwarzer kaffee|americano|tee|grüner tee|kräutertee|wasser|mineralwasser|sprudel|leitungswasser', 250, 1,0.1,0,0,0,0],
 ['kaffee mit milch|milchkaffee|café au lait|cafe au lait', 250, 18,1,1.4,0.9,0,1.4, 0, {tasse:250}],
 ['cappuccino|cappucino|flat white|cortado', 200, 38,2,3,2,0,3, 0, {tasse:200}],
 ['latte macchiato|latte|caffè latte|caffe latte|chai latte', 300, 45,2.5,4,2,0,4, 0, {glas:300}],
 ['kakao|heiße schokolade|trinkschokolade|kakaodrink', 250, 75,3.5,10,2,0.5,10, 1, {tasse:250}],
 ['cola|limo|limonade|fanta|sprite|eistee|softdrink|energydrink|red bull|bionade', 330, 42,0,10.6,0,0,10.6, 1, {glas:250, flasche:500, dose:330}],
 ['cola zero|cola light|coke zero|pepsi max|zero', 330, 0.5,0,0,0,0,0, 0, {glas:250, flasche:500, dose:330}],
 ['saft|orangensaft|apfelsaft|o-saft|multivitaminsaft|traubensaft', 200, 45,0.6,10,0.1,0.2,9, 0, {glas:200, flasche:1000}],
 ['schorle|apfelschorle|saftschorle|johannisbeerschorle', 400, 22,0,5,0,0,5, 0, {glas:300, flasche:500}],
 ['smoothie|smoothies', 250, 55,0.7,12,0.3,1.5,11],
 ['bier|pils|weizen|weizenbier|weißbier|helles|kölsch', 500, 42,0.5,3,0,0,0.3, 0, {glas:300, flasche:500, halbe:500, maß:1000}],
 ['radler|alsterwasser|diesel', 500, 40,0.3,6,0,0,5, 1, {glas:300, flasche:500}],
 ['alkoholfreies bier|alkoholfreies weizen|alkoholfrei', 500, 25,0.4,5,0,0,3, 0, {flasche:500}],
 ['wein|rotwein|weißwein|rosé|rose|weinschorle|grauburgunder|riesling|glas wein', 200, 78,0.1,2.6,0,0,1, 0, {glas:200, flasche:750}],
 ['sekt|prosecco|champagner|aperol|aperol spritz|hugo', 150, 90,0.1,6,0,0,5, 1, {glas:150}],
 ['schnaps|wodka|gin|whisky|rum|korn|ouzo|grappa', 20, 230,0,0,0,0,0, 0, {glas:20}],
 // Obst
 ['apfel|äpfel', 160, 54,0.3,11.4,0.2,2,10.3],
 ['banane|bananen', 120, 93,1.2,20,0.2,2,17],
 ['birne|birnen', 170, 55,0.5,12.4,0.3,3.3,9.8],
 ['orange|orangen|apfelsine|apfelsinen|grapefruit', 160, 47,1,9,0.2,2.2,9],
 ['mandarine|mandarinen|clementine|clementinen|satsuma', 55, 46,0.7,10.1,0.3,1.7,9],
 ['kiwi|kiwis', 75, 51,1,9.1,0.6,2.1,9],
 ['weintrauben|trauben|weintraube', 125, 70,0.7,16,0.3,1.5,16, 0, {handvoll:80}],
 ['beeren|erdbeeren|himbeeren|heidelbeeren|blaubeeren|brombeeren', 125, 35,0.8,6,0.4,2.5,6, 0, {handvoll:60, schale:250}],
 ['obst|obstsalat|früchte|melone|ananas|mango|pfirsich|nektarine|pflaume|pflaumen|kirschen', 150, 50,0.7,11,0.2,1.8,10],
 ['trockenobst|rosinen|datteln|feigen|getrocknete aprikosen|dörrobst', 30, 290,2.5,65,0.5,7,60, 0, {handvoll:30}],
 // Gemüse und Beilagen
 ['salat|beilagensalat|gemischter salat|grüner salat|blattsalat|rucola', 150, 18,1.2,2.5,0.3,1.5,2],
 ['dressing|salatdressing|vinaigrette|salatsoße|salatsauce', 30, 300,0.5,8,29,0,6, 1],
 ['gemüse|gemüsebeilage|ofengemüse|gemüsepfanne|grillgemüse|brokkoli|blumenkohl|zucchini|spinat|bohnen|erbsen|rosenkohl', 200, 45,2.5,5,1.8,3,3.5],
 ['rohkost|gemüsesticks|tomate|tomaten|gurke|gurken|paprika|möhre|möhren|karotte|karotten|radieschen|kohlrabi', 120, 22,1,3.5,0.2,1.8,3, 0, {stück:100}],
 ['kartoffeln|kartoffel|salzkartoffeln|pellkartoffeln|ofenkartoffel|backkartoffel|folienkartoffel', 250, 72,2,15,0.1,2,0.8, 0, {stück:80}],
 ['bratkartoffeln|rösti|kartoffelpuffer|reibekuchen', 250, 150,2.5,18,7.5,2,0.8],
 ['pommes|pommes frites|fritten|fries|süßkartoffelpommes', 150, 290,3.5,36,15,3,0.5, 0, {tüte:150, schale:150}],
 ['kartoffelsalat', 250, 150,2,14,9,1.5,2, 1],
 ['kartoffelpüree|püree|kartoffelbrei|stampf', 250, 90,2,13,3.5,1.5,1.5],
 ['reis|basmatireis|jasminreis|vollkornreis|naturreis', 200, 130,2.7,28,0.3,0.6,0],
 ['nudeln|pasta|spaghetti|penne|fusilli|tagliatelle|spätzle|maultaschen', 250, 150,5.5,29,1,1.7,1],
 ['nudelsalat|reissalat|couscoussalat', 250, 200,4,20,11,1.5,3, 1],
 ['couscous|bulgur|quinoa|hirse', 200, 115,4,21,1,2.5,0.5],
 ['müsli|knuspermüsli|granola|cornflakes|cerealien|crunchy|frühstücksflocken', 50, 410,8,63,13,7,22, 1, {schüssel:60}],
 ['haferflocken|haferkleie', 40, 370,13.5,58.7,7,10,0.7, 0, {el:9}],
 ['porridge|haferbrei|overnight oats', 300, 95,3.8,13,2.8,1.8,4],
 // Hauptgerichte
 ['schnitzel|wiener schnitzel|schweineschnitzel|jägerschnitzel|cordon bleu|paniertes schnitzel', 200, 230,19,10,13,0.5,0.5],
 ['hähnchen|hähnchenbrust|hähnchenfilet|hühnchen|chicken|hühnerbrust|putenbrust|pute|putensteak|grillhähnchen|hähnchenschenkel', 150, 160,29,0,4.5,0,0],
 ['chicken nuggets|nuggets|chicken wings|hähnchenflügel|crispy chicken', 120, 270,15,16,17,1,0.5, 0, {stück:17}],
 ['steak|rumpsteak|rindersteak|entrecote|filetsteak|hüftsteak|roastbeef', 200, 190,28,0,8.5,0,0],
 ['schweinebraten|braten|rinderbraten|sauerbraten|kotelett|nackensteak|schweinesteak|rouladen|roulade', 200, 220,25,2,12,0,1],
 ['gulasch|geschnetzeltes|ragout|frikassee', 300, 140,15,4,7,0.5,2],
 ['hackfleisch|hack|rinderhack', 125, 220,19,0,16,0,0],
 ['frikadelle|frikadellen|bulette|buletten|fleischpflanzerl|fleischküchle|hackbällchen|köttbullar', 100, 230,15,8,15,0.5,1],
 ['bratwurst|würstchen|wurst|wiener|wienerle|bockwurst|frankfurter|nürnberger|weißwurst|weißwürste|grillwurst', 100, 280,13,1,25,0,0.5, 0, {stück:100, paar:150}],
 ['currywurst', 300, 200,10,10,14,0.5,8, 1],
 ['leberkäse|fleischkäse|leberkäs', 150, 270,12,1,24,0,0.5, 0, {scheibe:120}],
 ['fisch|lachs|lachsfilet|forelle|seelachs|kabeljau|dorade|zander|scholle|fischfilet', 150, 170,22,0,9,0,0],
 ['fischstäbchen|backfisch|bratfisch|panierter fisch', 150, 220,13,18,10,1,1, 0, {stück:30}],
 ['thunfisch|thunfischdose', 130, 116,26,0,1,0,0, 0, {dose:130}],
 ['garnelen|shrimps|krabben|scampi', 120, 90,19,0.5,1.5,0,0],
 ['tofu|räuchertofu|seitan|tempeh', 150, 140,15,2,8,1.5,0.5],
 ['falafel', 150, 330,13,31,18,5,1, 0, {stück:25}],
 ['burger|hamburger|cheeseburger|veggieburger|chickenburger|big mac|whopper', 230, 250,13,24,11,1.5,5, 1],
 ['döner|döner kebab|dönertasche|kebab|dönerbox', 400, 215,11,21,10,1.7,2],
 ['dürüm|dürum|yufka|wrap döner', 450, 210,11,20,10,1.5,2],
 ['dönerteller|grillteller|gyrosteller|gyros|souvlaki|grillspieß|schaschlik', 450, 170,14,10,8.5,1.5,1.5],
 ['lahmacun|türkische pizza', 250, 200,8,26,7,2,2],
 ['pasta bolognese|spaghetti bolognese|bolognese|nudeln mit hackfleischsoße|nudeln mit bolognese', 450, 140,7,17,4.5,2,3],
 ['nudeln mit tomatensoße|spaghetti napoli|pasta pomodoro|arrabiata|arrabbiata', 400, 125,4,22,2.5,2,3],
 ['carbonara|spaghetti carbonara|pasta carbonara|nudeln mit sahnesoße|alfredo|käsespätzle', 400, 200,8,22,9,1,1],
 ['lasagne|lasagna|auflauf|nudelauflauf|kartoffelauflauf|gratin', 400, 150,8,12,8,1,3],
 ['risotto', 400, 150,4,22,5,1,1],
 ['sushi|maki|nigiri|california roll|inside out', 300, 150,5,28,1.5,1,6, 1, {stück:30}],
 ['frühlingsrolle|frühlingsrollen|wan tan|wantan|samosa|samosas|gyoza|dumplings', 120, 230,6,25,12,2,3, 0, {stück:40}],
 ['gebratene nudeln|bratnudeln|gebratener reis|bratreis|nasi goreng|bami goreng|pad thai|chow mein', 400, 170,6,24,6,1.5,4, 1],
 ['süßsauer|süß-sauer|süß sauer|ente süßsauer|knusprige ente|teriyaki', 400, 160,8,19,5.5,1,10, 1],
 ['ramen|pho|nudelsuppe|udon', 600, 70,4,8,2,0.5,1],
 ['suppe|eintopf|linsensuppe|gemüsesuppe|kartoffelsuppe|erbsensuppe|tomatensuppe|hühnersuppe|linseneintopf', 400, 70,3.5,9,2,2.5,2],
 ['chili con carne|chili sin carne|chili', 400, 110,8,9,4.5,4,3],
 ['curry|thai curry|thai-curry|thaicurry|grünes curry|rotes curry|butter chicken|tikka masala|korma', 450, 140,9,11,7,1.5,4, 1],
 ['dal|linsendal|dhal|chana masala', 350, 120,6.5,14,4,5,2],
 ['bowl|poke bowl|pokebowl|buddha bowl|salatbowl', 450, 140,7,16,5,2.5,4],
 ['caesar salad|chicken salad|salat mit hähnchen|salat mit putenstreifen|salatteller', 350, 120,9,5,7,1.5,2],
 ['brokkoli auflauf|gemüseauflauf', 350, 110,6,7,6,2,3],
 ['kaiserschmarrn|dampfnudel|dampfnudeln|germknödel|apfelstrudel|strudel', 250, 250,6,35,9,1.5,18, 1],
 ['knödel|semmelknödel|kartoffelknödel|klöße|kloß', 150, 150,4,28,2,2,1, 0, {stück:75}],
 ['soße|sosse|sauce|bratensoße|rahmsoße|sahnesoße|hollandaise|béarnaise', 80, 150,1.5,6,13,0.2,2],
 ['ketchup|bbq-soße|bbq sauce|grillsoße|currysoße|cocktailsoße|süßsauer soße', 20, 110,1.2,25,0.2,0.5,22, 1, {el:15}],
 ['mayo|mayonnaise|remoulade|aioli|knoblauchsoße', 20, 680,1,3,75,0,2, 0, {el:15}],
 ['senf', 10, 80,5,5,4,2,3],
 ['tzatziki|kräuterquark|joghurtsoße|joghurtdip', 60, 110,5,4,8,0.3,3],
 ['hummus', 50, 250,7,12,19,5,0.6, 0, {el:20}],
 // Süßes und Snacks
 ['schokolade|schoki|vollmilchschokolade|zartbitterschokolade|praline|pralinen', 25, 540,7,55,31,3,50, 1, {tafel:100, riegel:25, stück:5, rippe:20}],
 ['schokoriegel|snickers|mars|twix|kitkat|bounty|duplo|kinderriegel|hanuta|knoppers', 50, 490,6,60,24,1.5,48, 1, {stück:40}],
 ['gummibärchen|gummibären|fruchtgummi|süßigkeiten|bonbons|lakritz|weingummi', 50, 340,6,77,0.2,0,46, 1, {tüte:200, handvoll:30}],
 ['chips|kartoffelchips|flips|erdnussflips|tortillachips|nachos', 50, 530,6,52,32,4,1.5, 0, {tüte:150, handvoll:25}],
 ['nüsse|nuss|mandeln|walnüsse|haselnüsse|cashews|cashewkerne|erdnüsse|pistazien|studentenfutter|nussmischung', 30, 600,20,12,52,7,4, 0, {handvoll:25, tüte:200}],
 ['müsliriegel|riegel|proteinriegel|energieriegel|fruchtschnitte', 40, 400,10,55,15,4,25, 1, {stück:40}],
 ['popcorn', 50, 450,8,60,20,9,30, 1, {tüte:100, schale:50}],
 ['reiswaffel|reiswaffeln|maiswaffeln', 8, 390,8,81,3,2,0.5, 0, {stück:8}],
 ['salzstangen|cracker|brezelchen|salzbrezeln', 30, 400,10,75,5,3,2, 0, {handvoll:25}],
];
const ZAHL = {ein:1, eine:1, einen:1, einem:1, einer:1, eins:1, zwei:2, drei:3, vier:4, fünf:5, sechs:6, sieben:7, acht:8, neun:9, zehn:10, elf:11, zwölf:12,
 halb:0.5, halbe:0.5, halben:0.5, halber:0.5, halbes:0.5, viertel:0.25, dreiviertel:0.75, anderthalb:1.5, eineinhalb:1.5, zweieinhalb:2.5, paar:2.5, doppelt:2, doppelte:2, beide:2, beiden:2};
const GROESSE = {klein:0.7, kleine:0.7, kleinen:0.7, kleiner:0.7, kleines:0.7, mini:0.5, groß:1.4, große:1.4, großen:1.4, großer:1.4, großes:1.4, riesig:1.8, riesige:1.8, riesigen:1.8, xxl:1.8,
 viel:1.4, viele:1.4, reichlich:1.4, ordentlich:1.3, wenig:0.5, bisschen:0.4, etwas:0.6, kleinigkeit:0.4, normal:1, normale:1, normalen:1};
// Einheiten in Gramm, falls das Lebensmittel keine eigene Angabe hat. 0 = Portion des Lebensmittels.
const EINHEIT = {g:1, gramm:1, gr:1, kg:1000, kilo:1000, ml:1, l:1000, liter:1000, cl:10,
 stück:0, stk:0, portion:0, portionen:0, teller:0, mal:0,
 scheibe:40, scheiben:40, glas:200, gläser:200, tasse:200, tassen:200, becher:150, schüssel:300, schüsseln:300, schale:200, schälchen:150,
 handvoll:30, el:15, esslöffel:15, tl:5, teelöffel:5, löffel:15, kugel:60, kugeln:60, flasche:500, flaschen:500, dose:330, dosen:330, tüte:150, tafel:100, riegel:40, schuss:30, prise:0.5, tafeln:100,
 halbe:500, maß:1000, rippe:20, rippen:20};
const EINHEIT_ALIAS = {scheiben:'scheibe', gläser:'glas', tassen:'tasse', schüsseln:'schüssel', kugeln:'kugel', flaschen:'flasche', dosen:'dose', esslöffel:'el', teelöffel:'tl', löffel:'el', stk:'stück', portionen:'portion', tafeln:'tafel', rippen:'rippe', gramm:'g', gr:'g', kilo:'kg', liter:'l'};
const TRENN = /[,;.!?+\n]|\b(?:und|dazu|sowie|plus|danach|außerdem|später|dann|zum nachtisch|als nachtisch|zum frühstück|zum mittag|mittags|abends|morgens|zwischendurch|noch)\b/;

const norm = t => ' ' + t.toLowerCase().replace(/[„“"'()]/g, ' ').replace(/(\d)\s*(g|kg|ml|l|cl)\b/g, '$1 $2').replace(/(\d),(\d)/g, '$1.$2').replace(/\s+/g, ' ') + ' ';
let liste = null;
function aufbauen() {
 liste = [];
 const eigene = [];
 L.forEach(([namen, g, kcal, p, kh, f, bal, zu, zz, e]) => {
  const n = namen.split('|');
  n.forEach(a => liste.push({alias:a, name:n[0][0].toUpperCase() + n[0].slice(1), g, nw:{kcal, p, kh, f, bal, zu}, zz:!!zz, e:e || {}}));
 });
 // Eigene Rezepte: Name und ein paar Kurzformen, Nährwerte je Portion der zuletzt gewählten Variante.
 const kurz = {fruehstueck:['mein frühstück','mein müsli','haferflocken mit quark','quark mit haferflocken'], bowl:['meine bowl','selbstgemachte bowl','buddha bowl selbst gemacht'],
  rewe_bowl:['foodmaker','rewe bowl','rewe-bowl','süßkartoffel bowl','sweet potato bowl'], japan_bowl:['japan bowl','japan style bowl','japanische bowl'],
  bibimbap_imbiss:['bibimbap'], curry:['mein curry','thai-curry mit hähnchen','hähnchen curry','hähnchencurry'], bibimbap:['bibimbap selbst gemacht','selbstgemachtes bibimbap'],
  chili:['mein chili','chili mit bohnen'], shakshuka:['shakshuka','schakschuka','shakschuka'], dal:['rote-linsen-dal','mein dal'], burrito_bowl:['burrito bowl','burritobowl'],
  salat_nicoise:['salat niçoise','salade niçoise','salat nicoise','nizza-salat'], eintopf_orient:['kichererbsen-eintopf','kichererbseneintopf'], ofenlachs:['ofenlachs','ofen-lachs'],
  gyros:['gyros-teller','gyrosteller'], ofen_haehnchen:['ofen-hähnchen','ofenhähnchen'], wok_rind:['rindfleisch mit brokkoli','rind mit brokkoli'], bolognese:['gemüse-bolognese'], ruehrei:['gemüse-rührei','gemüserührei']};
 ERN.S.rezepte.forEach(r => {
  const namen = [r.name.toLowerCase().replace(/\s*\(.*?\)\s*/g, ' ').trim()].concat(kurz[r.id] || []);
  const nw = ERN.naehrwerte(r, r.letzteAuswahl, r.letzteExtras), z = ERN.zuckerHinweise(r, r.letzteAuswahl, r.letzteExtras);
  namen.forEach(a => eigene.push({alias:a, name:r.name, rezeptId:r.id, g:0, nw, zz:z.ja.length > 0, e:{}}));
 });
 liste = eigene.concat(liste); // bei gleich langen Namen gewinnt das eigene Rezept
 liste.sort((a, b) => b.alias.length - a.alias.length);
}
const escRe = s => s.replace(/[.*+?^${}()|[\]\\-]/g, '\\$&');
const WORT = '[a-zäöüß0-9-]';

// Menge aus den Wörtern vor dem Treffer lesen.
function menge(vor, lm) {
 const w = vor.trim().split(' ').filter(Boolean).slice(-4);
 let zahl = null, einheit = null, faktor = 1;
 w.forEach((x, i) => {
  if (/^\d+(\.\d+)?x?$/.test(x)) zahl = parseFloat(x);
  else if (ZAHL[x] != null) zahl = ZAHL[x];
  else if (EINHEIT[x] != null) einheit = EINHEIT_ALIAS[x] || x;
  else if (GROESSE[x] != null) faktor *= GROESSE[x];
 });
 if (zahl == null) zahl = 1;
 let g, text;
 if (lm.rezeptId) { const n = zahl * faktor; return {portionen:n, text:n === 1 ? '1 Portion' : `${fmt(n)} Portionen`}; }
 if (einheit && ['g','ml','kg','l','cl'].includes(einheit)) { g = zahl * EINHEIT[einheit]; text = `${fmt(zahl)} ${einheit}`; }
 else if (einheit && lm.e[einheit] != null) { g = zahl * lm.e[einheit] * faktor; text = `${fmt(zahl)} ${einheit}`; }
 else if (einheit && EINHEIT[einheit] > 0 && !['scheibe'].includes(einheit) || einheit === 'scheibe' && !lm.e.scheibe) { g = zahl * (EINHEIT[einheit] || lm.g) * faktor; text = `${fmt(zahl)} ${einheit}`; }
 else { g = zahl * (lm.e.stück || lm.g) * faktor; text = zahl === 1 ? (faktor === 1 ? '1 Portion' : faktor < 1 ? 'kleine Portion' : 'große Portion') : `${fmt(zahl)}×`; }
 return {g, text:text + (faktor !== 1 && !/Portion/.test(text) ? (faktor < 1 ? ', klein' : ', groß') : '') + ` (≈ ${Math.round(g)} g)`};
}
const fmt = n => (Math.round(n * 100) / 100).toLocaleString('de-DE');

function schaetzen(text) {
 aufbauen();
 const posten = [], unbekannt = [];
 norm(text).split(TRENN).filter(Boolean).forEach(seg => {
  seg = ' ' + seg.trim() + ' ';
  if (!seg.trim()) return;
  const belegt = [];
  // Längste Namen zuerst; ein Treffer darf keinen anderen überlappen.
  liste.forEach(lm => {
   const re = new RegExp(`(?<!${WORT})${escRe(lm.alias)}(?!${WORT})`, 'g'); let m;
   while ((m = re.exec(seg))) { const a = m.index, b = a + m[0].length; if (!belegt.some(x => a < x.b && b > x.a)) belegt.push({a, b, lm}); }
  });
  // Zusammengesetzte Wörter: „Salamipizza“ → Pizza (+ Salami), „Leberkässemmel“ → Semmel + Leberkäse.
  seg.replace(new RegExp(`${WORT}+`, 'g'), (wort, a) => {
   if (belegt.some(x => a < x.b && a + wort.length > x.a) || wort.length < 6) return wort;
   const ende = liste.find(lm => !lm.rezeptId && lm.alias.length >= 4 && !lm.alias.includes(' ') && wort.endsWith(lm.alias) && wort.length - lm.alias.length >= 3);
   if (ende) {
    belegt.push({a, b:a + wort.length, lm:ende});
    const v = wort.slice(0, wort.length - ende.alias.length), formen = [v, v.replace(/[sn]$/, ''), v + 'e', v.replace(/[sn]$/, '') + 'e'];
    const belag = liste.find(lm => !lm.rezeptId && formen.includes(lm.alias));
    if (belag) belegt.push({a, b:a, lm:belag, belag:true});
   }
   return wort;
  });
  belegt.sort((x, y) => x.a - y.a || (x.belag ? 1 : -1));
  let ende = 0;
  belegt.forEach(t => {
   const m = t.belag ? {g:t.lm.e.scheibe || t.lm.g, text:`Belag (≈ ${Math.round(t.lm.e.scheibe || t.lm.g)} g)`} : menge(seg.slice(ende, t.a), t.lm);
   if (!t.belag) ende = t.b;
   const f = t.lm.rezeptId ? m.portionen : m.g / 100, nw = {};
   Object.keys(t.lm.nw).forEach(k => nw[k] = (t.lm.nw[k] || 0) * f);
   // basis = Nährwerte je 100 g bzw. je Portion (Rezept); wert = Gramm bzw. Portionen – damit lässt sich die Menge später ändern.
   posten.push({name:t.lm.name, rezeptId:t.lm.rezeptId || null, menge:m.text, nw, zz:t.lm.zz,
    basis:t.lm.nw, wert:t.lm.rezeptId ? m.portionen : Math.round(m.g), einheit:t.lm.rezeptId ? 'Portion' : 'g'});
  });
  const rest = seg.replace(/\s+/g, ' ');
  if (!belegt.length && /[a-zäöüß]{3,}/.test(rest)) {
   const w = rest.trim().split(' ').filter(x => x.length > 2 && ZAHL[x] == null && EINHEIT[x] == null && GROESSE[x] == null && !/^(mit|ohne|von|vom|zum|zur|der|die|das|den|dem|ich|habe|hab|hatte|gegessen|getrunken|gab|es|bei|beim|auf|aus|für|ein|als|war|waren|noch|nur|sehr|lecker|heute|gestern|kantine|restaurant|imbiss)$/.test(x));
   if (w.length) unbekannt.push(rest.trim());
  }
 });
 const summe = {}; ERN.NW.forEach(k => summe[k] = posten.reduce((s, x) => s + (x.nw[k] || 0), 0));
 return {posten, unbekannt, nw:summe, zz:posten.filter(x => x.zz).map(x => x.name)};
}
return {schaetzen};
})();
