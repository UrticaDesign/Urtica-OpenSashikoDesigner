// UrticaOpenSashiko – Urtica design
// p5.js-prosjekt: index.html + sketch.js + style.css
{
const $=s=>document.querySelector(s);
const SQ3=Math.sqrt(3),D2R=Math.PI/180;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=(n,d=1)=>Number(n).toLocaleString('nb-NO',{maximumFractionDigits:d,minimumFractionDigits:0});

/* ---------- formater, former, mønstre ---------- */
const FORMATS={'140':[140,140,'140 × 140 mm (broderiramme)'],'200':[200,200,'200 × 200 mm (broderiramme)'],'200x360':[200,360,'200 × 360 mm (broderiramme)'],'A5':[148,210,'A5 (148 × 210 mm)'],'A4':[210,297,'A4 (210 × 297 mm)'],'A3':[297,420,'A3 (297 × 420 mm)']};
const SHAPES=[['rect','Hele lerretet'],['rectWH','Rektangel (fri bredde og høyde)'],['square','Kvadrat'],['circle','Sirkel'],['ellipse','Ellipse'],['hex','Sekskant'],['oct','Åttekant'],['pent','Femkant'],['tri','Trekant'],['diamond','Rombe'],['oval','Oval (fri bredde og høyde)'],['poly','Mangekant (velg antall hjørner)'],['star','Stjerne'],['heart','Hjerte'],['half','Halvsirkel'],['quarter','Kvartsirkel'],['ring','Ring'],['arch','Bue (regnbue)'],['drop','Dråpe'],['leaf','Blad'],['cloud','Sky / blomst (bølget kant)'],['cross','Kors'],['custom','Egen form fra SVG-fil']];

const PAT={
 asanoha:{vars:[["Vri stjernene", -40, 40, 1, 0, "%"]],n:'Asanoha – hampblad',t:1,size:13.25,rot:0,gen:genAsanoha,d:'Stjerner av trekanter. Tolv linjer møtes i hvert knutepunkt, så stingene trekkes automatisk tilbake der.'},
 kikko:{vars:[["Luft mellom sekskantene", 0, 40, 1, 0, "%"], ["Innerste ring", 30, 90, 1, 75, "%"]],n:'Kikkō – skilpaddeskjold',t:1,hd:{size:16.5},size:15.5,rot:0,cnt:['Ringer per sekskant',1,3,1],gen:genKikko,d:'Sekskanter som skilpaddeskall, et symbol for langt liv.'},
 kagome:{n:'Kagome – kurvfletning',t:1,size:14,rot:0,gen:genKagome,d:'Tre linjeretninger som fletter sekskanter og trekanter.'},
 shippo:{vars:[["Sirkel i midten", 0, 90, 1, 0, "%"]],n:'Shippō – sju skatter',t:1,size:14,rot:0,gen:genShippo,d:'Sirkler som overlapper og danner blader.'},
 seigaiha:{vars:[["Radavstand", 35, 75, 1, 50, "%"]],n:'Seigaiha – havbølger',t:1,hd:{size:37},size:20,rot:0,cnt:['Ringer',2,6,4],gen:genSeigaiha,d:'Rader av halvsirkler. Buene ender mot buen foran og får mellomrom der.'},
 yabane:{vars:[["Vinkel på fjærene", 20, 120, 1, 50, "%"], ["Loddrette linjer (1 = med, 0 = uten)", 0, 1, 1, 1, ""]],n:'Yabane – pilfjær',t:1,size:10,rot:0,gen:genYabane,d:'Pilfjær i kolonner, sikter mot målet.'},
 higaki:{vars:[["Linjeender (0 luft, 1 rører, 2 går over)",0,2,1,0,""],["Luft eller overlapp",0,40,1,10,"%"],["Bølgehøyde",0,30,1,0,"%"],["Samle linjene (− mot kantene, + mot midten)",-60,60,1,0,"%"],["Ruter per retningsskifte",1,4,1,1,""],["Forskyv annenhver rad",0,50,1,0,"%"],["Andel tomme ruter",0,60,1,0,"%"],["Ramme rundt hver rute (1 = ja)",0,1,1,0,""]],x:1,seed:1,n:'Higaki – flettverk',t:1,size:12,rot:45,cnt:['Linjer per rute',2,6,3],gen:genHigaki,d:'Korte linjer som skifter retning rute for rute, som et flettet gjerde.'},
 hishi:{vars:[["Høyde i forhold til bredde", 30, 150, 1, 58, "%"]],n:'Hishi – rutergitter',t:1,size:17,rot:0,gen:genHishi,d:'Diamanter i et skrått gitter.'},
 uroko:{vars:[["Indre trekant i annenhver", 0, 70, 1, 0, "%"]],n:'Uroko – fiskeskjell',t:1,size:12,rot:0,gen:genUroko,d:'Trekanter i tre retninger, som skjell på en fisk eller en slange. Et beskyttelsessymbol.'},
 koshi:{vars:[["Diagonaler (0 ingen, 1 én vei, 2 kryss)", 0, 2, 1, 0, ""]],n:'Kōshi – rutenett',t:1,size:10,rot:0,gen:genKoshi,d:'Enkelt rutenett, grunnlaget for mange andre mønstre. Fint å begynne med.'},
 masu:{vars:[["Forskyv annenhver rad", 0, 50, 1, 0, "%"]],n:'Masu – målebokser',t:1,hd:{size:13},size:16,rot:0,cnt:['Ruter i hver rute',2,4,2],gen:genMasu,d:'Ruter inne i ruter, som de firkantede målekoppene for ris. Står for vekst og velstand.'},
 yamagata:{sl:'Avstand mellom radene',vars:[["Fjellhøyde", 20, 100, 1, 45, "%"], ["Fjellbredde", 30, 200, 1, 50, "%"]],n:'Yamagata – fjell',t:1,size:10,rot:0,gen:genYamagata,d:'Sikksakk-linjer som fjelltopper på rad.'},
 tatewaku:{sl:'Avstand mellom linjene',x:1,ur:1,vars:[["Bølgedybde", 0, 250, 1, 76, "%"], ["Bølgelengde", 100, 400, 5, 240, "%"]],n:'Tatewaku – stigende damp',t:1,size:12,rot:0,gen:genTatewaku,d:'Bølgende loddrette linjer som buler mot og fra hverandre, som damp som stiger.'},
 hito:{vars:[["Rytmelengde", 1, 4, 1, 1, ""]],n:'Hitomezashi – kryss (jevn rytme)',t:1,size:5,rot:0,kind:'st',gen:genHito,d:'Ett sting per rute. Rader og kolonner veksler, og mønsteret oppstår der stingene møtes.'},
 hitoRnd:{vars:[["Andel forskjøvne rader", 10, 90, 1, 50, "%"]],n:'Hitomezashi – tilfeldig',t:0,size:5,rot:0,kind:'st',seed:1,gen:genHito,d:'Hver rad og kolonne starter tilfeldig. Nytt frø gir nytt mønster, og reglene holder alltid.'},
 hitoWord:{n:'Hitomezashi – fra et ord',t:0,size:5,rot:0,kind:'st',word:1,gen:genHito,d:'Vokaler gir 1, konsonanter 0. Ordet bestemmer hvor hver rad og kolonne starter. Prøv ditt eget navn.'},
 hitoIso:{vars:[["Andel forskjøvne linjer", 10, 90, 1, 50, "%"]],n:'Trekant-hitomezashi',t:0,size:6,rot:0,kind:'st',seed:1,gen:genHitoIso,d:'Hitomezashi på trekantgitter med tre retninger.'},
 sqAsa:{rr:{v1:[-25,25],jit:[20,30,40]},vars:[["Vri stjernene", -40, 40, 1, 0, "%"]],n:'Kvadrat-asanoha',t:0,size:18,rot:0,gen:genSqAsa,d:'Asanoha-prinsippet brukt på kvadrater: hver firkant deles i trekanter med stjerne i midten.'},
 waves:{sl:'Avstand mellom bølgelinjene',n:'Bølgelinjer',t:0,size:8,rot:0,wave:1,gen:genWaves,d:'Parallelle bølger uten kryss. Stingene følger kurven.'},
 echo:{sl:'Avstand mellom linjene',jmax:200,vars:[["Avstanden endres innover", 70, 150, 1, 100, "%"]],n:'Ekko av formen',t:0,size:6,rot:0,kind:'loop',d:'Formen gjentas innover som konsentriske linjer. Fin i sirkel, sekskant og hjerte. Tilfeldighet gir ujevn avstand og bølgende ringer.'},
 truchet:{rr:{v3:[0,25]},vars:[['Andel vendte ruter',0,100,1,50,'%'],['Buer per hjørne',1,2,1,1,''],['Kompleksitet (mindre ruter)',0,100,1,0,'%']],n:'Truchet-buer',t:0,x:1,seed:1,size:14,rot:0,gen:genTruchet,d:'Kvartsirkler i hver rute, vendt tilfeldig. Buene møtes kant i kant og danner lange, slyngede linjer.'},
 maze:{rr:{v1:[35,65],v2:[[0]],v3:[0,20],jit:[20,35,50]},vars:[['Andel som går nedover',0,100,1,50,'%'],['Med rutenett (1 = ja)',0,1,1,0,''],['Kompleksitet (mindre ruter)',0,100,1,0,'%']],n:'Diagonal-labyrint',t:0,x:1,seed:1,size:10,rot:0,gen:genMaze,d:'En diagonal i hver rute, tilfeldig vendt. Gir et labyrintaktig mønster.'},
 spiral:{vars:[['Eiker',0,16,1,0,''],['Antall linjer (armer)',1,4,1,1,''],['Åpning i midten (radius)',0,60,.5,6,'mm']],sl:'Avstand mellom linjene i spiralen',n:'Spiral',t:0,x:1,size:6,rot:0,gen:genSpiral,d:'Arkimedes-spiral fra midten med 1–4 sammenflettede linjer (armer). Hver linje er sammenhengende og kan få sin egen farge. Eiker som krysser spiralen får mellomrom i hvert kryss.'},
 overlay:{rr:{v1:[28,45],v2:[125,160],jit:[20,35,50],sf:[1,1.3]},vars:[['Vinkel på andre gitter',15,45,1,30,'°'],['Rutestørrelse andre gitter',60,160,1,100,'%']],n:'Overlagte gitter',t:0,x:1,size:12,rot:0,gen:genOverlay,d:'To rutenett lagt over hverandre i ulik vinkel. Alle kryss blir knutepunkt med mellomrom.'},
 warp:{rr:{v1:[6,22],v2:[300,800],jit:[0,20,30]},vars:[['Bølgehøyde',5,40,1,20,'%'],['Bølgelengde',150,800,10,400,'%']],n:'Bølget rutenett',t:0,x:1,jmax:500,size:12,rot:0,gen:genWarp,d:'Et rutenett der linjene bølger, som stoff som beveger seg.'},
 rosette:{rr:{v1:[10,30],v2:[1,2],sf:[1,1.3]},vars:[['Overlapp',5,40,1,20,'%'],['Ringer',1,4,1,2,'']],n:'Rosetter',t:0,x:1,size:14,rot:0,gen:genRosette,d:'Konsentriske ringer i et sekskantgitter som overlapper naboene.'},
 bands:{sl:'Avstand mellom båndene',vars:[['Bølgekraft',10,150,1,60,'%'],['Kryssende bånd (1 = ja)',0,1,1,0,'']],n:'Bølgebånd',t:0,x:1,seed:1,size:7,rot:0,gen:genBands,d:'Parallelle bånd som følger en tilfeldig kurve. Nytt frø gir ny kurve.'},
 stars:{rr:{jit:[0,20,30]},vars:[['Antall spisser',5,12,1,6,''],['Ring rundt (1 = ja)',0,1,1,0,'']],n:'Stjernegitter',t:0,x:1,size:18,rot:0,gen:genStars,d:'Stjerner i et rutenett, med 5–12 spisser. Linjene som krysser inne i stjernen får mellomrom.'},
 laby:{vars:[['Sy veggene (0) eller stien (1)',0,1,1,0,''],['Rette ganger',0,90,1,40,'%']],n:'Labyrint',t:0,x:1,seed:1,size:9,rot:0,gen:genLaby,d:'En ekte labyrint med nøyaktig én vei mellom alle rutene. Velg om veggene eller stien skal sys. Nytt frø gir ny labyrint.'},
 claby:{sl:'Avstand mellom ringene',vars:[['Ganger rundt (ikke innover)',0,90,1,40,'%']],n:'Sirkellabyrint',t:0,x:1,seed:1,size:9,rot:0,gen:genCLaby,d:'Rund labyrint med ringer og vegger fra midten og ut. Flytt midten med forskyvning.'},
 web:{sl:'Avstand mellom ringene',vars:[["Bue i ringene", 0, 30, 1, 8, "%"]],n:'Edderkoppnett',t:0,size:12,rot:0,cnt:['Eiker',3,48,12],gen:genWeb,d:'Eiker og buede ringer fra midten. Flytt midten med forskyvning.'},
 sayagata:{vars:[['Speilvendt (1 = ja)',0,1,1,0,'']],n:'Sayagata – låsemønster',t:1,size:11.5,rot:0,gen:genSayagata,d:'Manji-tegn, det gamle buddhistiske lykketegnet, som låser seg i hverandre i ett mønster uten ende. Står for lykke og langt liv, og var vanlig på silke.'},
 bishamon:{vars:[['Dobbel kontur (luft)',0,30,1,14,'%'],['Linjer inne i gruppen (1 = ja)',0,1,1,1,'']],n:'Bishamon kikkō – tredelt skilpaddeskjold',t:1,x:1,size:12,rot:0,gen:genBishamon,d:'Tre sekskanter samlet i en Y-form, oppkalt etter vernekrigeren Bishamon, som bar mønsteret på rustningen. Står for beskyttelse og langt liv.'},
 amime:{sl:'Avstand mellom radene',vars:[['Buedybde',30,160,1,100,'%'],['Buebredde',100,400,5,200,'%']],n:'Amime – fiskegarn',t:1,x:1,size:8,rot:0,gen:genAmime,d:'Buede linjer som henger som garn til tørk. Står for rik fangst og for at gode ting samles.'},
 matsukawa:{vars:[['Størrelse på de små rutene',40,140,1,100,'%'],['Høyde i forhold til bredde',40,150,1,70,'%']],n:'Matsukawa-bishi – furubark',t:1,x:1,size:8,rot:0,gen:genMatsukawa,d:'Store og små ruter som overlapper, som barken på en gammel furu. Står for langt liv og utholdenhet.'},
 hanabishi:{vars:[['Bladbredde',15,60,1,35,'%'],['Med rutenett (1 = ja)',0,1,1,1,''],['Høyde i forhold til bredde',50,150,1,100,'%']],n:'Hanabishi – blomsterruter',t:1,hd:{size:18,v1:20},size:17.5,rot:0,gen:genHanabishi,d:'Firbladede blomster i et rutergitter. Et eldgammelt mønster fra hoffet.'},
 nowaki:{vars:[['Bøy i vinden',0,100,1,50,'%'],['Strålengde',50,130,1,85,'%']],n:'Nowaki – gress i vinden',t:1,x:1,size:15,rot:0,cnt:['Strå per tue',2,7,4],gen:genNowaki,d:'Gresstuer som bøyer seg i høststormen. Et motiv fra naturen og årstidene.'},
 fundo:{vars:[['Overlapp',4,40,1,15,'%']],n:'Fundō – vektlodd',t:1,x:1,size:18,rot:0,gen:genFundo,d:'Sirkler som overlapper litt, så mellomrommene får form som de gamle vektloddene (fundō) for gull og sølv. Står for rikdom.'},
 igeta:{vars:[['Indre rute',15,60,1,35,'%'],['Armlengde',5,60,1,25,'%'],['Forskyv annenhver rad',0,50,1,0,'%'],['Andel tomme motiver',0,60,1,0,'%']],n:'Igeta – brønnkarm',t:1,x:1,seed:1,size:18,rot:0,gen:genIgeta,d:'Tegnet # som rammen rundt en brønn. Lange armer binder tegnene sammen.'},
 kaki:{vars:[['Størrelse på blomsten',1,4,1,1,'']],n:'Kaki no hana – persimmonblomst',t:1,size:5,rot:0,kind:'st',noWord:1,gen:genKaki,d:'Hitomezashi der stingene danner trappetrinnsformede blomster, som blomsten på et persimmontre.'},
 juji:{vars:[['Mellomrom mellom kryssene',1,4,1,2,''],['Andel tomme motiver',0,60,1,0,'%']],seed:1,n:'Jūji-zashi – kryss',t:1,size:5,rot:0,kind:'st',noWord:1,gen:genCross,d:'Små kryss i forskjøvne rader. Hver arm er ett sting, med luft i midten.'},
 komezashi:{vars:[['Mellomrom mellom kryssene',1,4,1,2,''],['Andel tomme motiver',0,60,1,0,'%']],seed:1,n:'Komezashi – risstjerner',t:1,size:5,rot:0,kind:'st',noWord:1,gen:genCross,d:'Kryss med skråsting, som tegnet for ris (米). Et tradisjonelt mønster for slitesterke flater.'},
 ajiro:{vars:[['Linjer per rute',2,5,1,3,''],['Trinn i hver retning',1,4,1,2,'']],n:'Ajiro – kurvfletning i trinn',t:1,size:12,rot:0,gen:genAjiro,d:'Grupper av parallelle linjer som skifter retning i skrå trinn, som flettet bambus eller siv i kurver og gjerder.'},
 inazuma:{vars:[['Omdreininger i hver spiral',1,3,1,2,''],['Forskyv annenhver rad (1 = ja)',0,1,1,1,'']],n:'Inazuma – lyn',t:1,hd:{size:28},size:16,rot:0,gen:genInazuma,d:'Kantete spiraler som henger sammen to og to, som lynglimt. Et gammelt tegn for kraft og for regn som gir god avling.'},
 nanako:{vars:[['Sirkelstørrelse',20,45,1,36,'%'],['Andel tomme motiver',0,60,1,0,'%']],seed:1,n:'Nanako – fiskerogn',t:1,hd:{size:15},size:14,rot:0,gen:genNanako,d:'Små sirkler i forskjøvne rader, som rogn. Står for fruktbarhet og rikdom, og fyller flater jevnt.'},
 kakushippo:{vars:[['Overlapp',55,95,1,75,'%'],['Andel tomme motiver',0,60,1,0,'%']],seed:1,n:'Kaku-shippō – kantete sju skatter',t:1,x:1,size:14,rot:0,gen:genKakuShippo,d:'Shippō med rette linjer: ruter som overlapper hverandre og danner små ruter og kryss. Står for rikdom og harmoni.'},
 futaebishi:{vars:[['Luft til indre rute',10,40,1,25,'%'],['Indre rute i annenhver (1 = ja)',0,1,1,0,''],['Høyde i forhold til bredde',40,200,1,100,'%']],n:'Futae-bishi / Kawari-hishi – doble ruter',t:1,size:16,rot:0,gen:genFutaeBishi,d:'Rutergitter med en mindre rute inne i hver rute. Med indre rute i annenhver blir det kawari-hishi, en vekslende variant.'},
 yarai:{vars:[['Vinkel på stokkene',30,75,1,60,'°'],['Tverrligger (0 = ingen, ellers hver n-te rad)',0,4,1,2,'']],n:'Yarai – bambusgjerde',t:1,x:1,size:10,rot:0,gen:genYarai,d:'Skrå stokker som krysser hverandre, med tverrligger, som et gjerde av bambus. Står for vern og trygghet.'},
 tsunagibishi:{vars:[['Rutestørrelse',15,40,1,28,'%'],['Loddrette ledd (1 = ja)',0,1,1,1,''],['Andel tomme motiver',0,60,1,0,'%']],seed:1,n:'Tsunagi-bishi – lenkede ruter',t:1,size:13,rot:0,gen:genTsunagiBishi,d:'Små ruter lenket sammen med korte linjer, som en kjede. Står for fellesskap og sammenheng.'},
 hana:{vars:[['Mellomrom mellom blomstene',0,3,1,1,''],['Andel tomme motiver',0,60,1,0,'%']],seed:1,n:'Hana-zashi – blomster',t:1,size:5,rot:0,kind:'st',noWord:1,gen:genHana,d:'Hitomezashi med et kors inne i en rute, som små blomster. Uten mellomrom deler blomstene kanter.'},
 sakura:{vars:[['Mellomrom mellom blomstene',0,3,1,1,''],['Andel tomme motiver',0,60,1,0,'%']],seed:1,n:'Sakura-zashi – kirsebærblomst',t:1,size:5,rot:0,kind:'st',noWord:1,gen:genHana,d:'Hitomezashi med skråkryss inne i en kvadratisk rute, som en åpen kirsebærblomst sett ovenfra.'},
 kikkoHana:{vars:[['Eiker i midten (1 = ja)',0,1,1,1,''],['Andel tomme motiver',0,60,1,0,'%']],seed:1,n:'Kikkō-hanazashi – sekskantblomster',t:1,size:5,rot:0,kind:'st',noWord:1,gen:genHana,d:'Hitomezashi med sekskanter som skilpaddeskjold, med eiker fra midten som blomsterblader.'},
 kawariHana:{vars:[['Midten (0 kors, 1 skråkryss, 2 vekslende)',0,2,1,2,''],['Andel tomme motiver',0,60,1,0,'%']],seed:1,n:'Kawari-hanazashi – vekslende blomster',t:1,size:5,rot:0,kind:'st',noWord:1,gen:genHana,d:'Hitomezashi med ruter som deler kanter, der midten veksler mellom kors og skråkryss rad for rad.'},
 koru:{rr:{v1:[1.5,3.5]},vars:[['Omdreininger',1,5,.25,2.5,''],['Annenhver vrir motsatt (1 = ja)',0,1,1,1,''],['Tilfeldig vridning',0,100,1,30,'%']],sl:'Avstand mellom spiralene',n:'Spiralfelt',t:0,seed:1,size:20,rot:0,gen:genKoru,d:'Mange små spiraler i et sekskantgitter, som virvler i vann. Spiralene rører ikke hverandre.'},
 mandala:{vars:[['Symmetri',3,16,1,8,''],['Sirkler mellom ringene (1 = ja)',0,1,1,1,'']],sl:'Bredde på hver ring',n:'Mandala',t:0,x:1,seed:1,size:13.5,rot:0,gen:genMandala,d:'Ringer med blader, buer, takker og prikker rundt midten. Velg hvor mange like deler (symmetri). Nytt frø gir nye ringer. Flytt midten med forskyvning.'},
 voronoi:{rr:{v3:[20,40]},vars:[['Uregelmessighet',0,100,1,80,'%'],['Ekko i cellene',0,3,1,1,''],['Avstand til ekko',10,40,1,20,'%']],sl:'Cellestørrelse',n:'Voronoi-celler',t:0,seed:1,size:16,rot:0,gen:genVoronoi,d:'Celler som i en giraff, sprukket leire eller såpebobler. Tre linjer møtes i hvert hjørne. Ekko gir linjer innover i hver celle.'},
 flow:{vars:[['Virvler',10,100,1,50,'%'],['Korteste linje',50,600,10,300,'%']],sl:'Avstand mellom linjene',n:'Flytfelt',t:0,seed:1,size:6,rot:0,gen:genFlow,d:'Linjer som strømmer som vann eller vind. Linjene krysser aldri og holder jevn avstand. Nytt frø gir ny strøm.'},
 textfill:{rr:{rot:[0],v1:[[0],[1],[1],[2]],v2:[70,95],v3:[[1]],jit:[0,0,20]},vars:[['Fyll (0 ekko, 1 linjer, 2 rutenett, 3 ingen)',0,3,1,0,''],['Tekststørrelse',20,100,1,80,'%'],['Kontur (1 = ja)',0,1,1,1,'']],sl:'Avstand mellom fyll-linjene',n:'Tekst fylt med sting',t:0,x:1,size:5,rot:0,gen:genText,d:'Skriv initialer, et navn eller et ord. Bokstavene fylles med ekko-linjer, parallelle linjer eller rutenett. Skråstrek (/) gir ny linje.'}
};

const DEF={purpose:'hand',sewDir:true,sewGuide:true,v3:0,frameCorner:'sep',jitter:0,joinFrame:true,view:'template',ringIn:50,archAng:180,scN:8,scDepth:25,crossW:36,v1:0,v2:0,v4:0,v5:0,v6:0,v7:0,v8:0,stretch:100,showOrder:false,inkLen:2.5,tmpl:'stitches',greyLine:true,stW:0.6,handJit:0,handSeed:1,minLift:60,rotTogether:false,rectW:160,rectH:100,heartNotch:50,heartRound:6,heartLen:50,heartSkew:0,ovalEgg:0,cornerR:0,polyN:7,starN:5,starInner:45,customPts:'',customName:'',sashikoRules:true,ratio:'2:1',heartFull:50,plotPct:100,plotDash:6,skein:20,tile:true,format:'200',orient:'p',shape:'rect',shapeScale:100,shapeRot:0,frameLines:'1',margin:8,frameSpacing:4,framePad:6,cornerMode:'stitch',frameColor:'#f1ece1',
 pattern:'asanoha',size:13.25,rot:0,offX:0,offY:0,count:4,amp:4,wave:40,phase:30,seed:7,word:'sashiko',text:'Sashiko',hitoInset:0.4,
 stitch:4,gap:2,nodeDist:1,minStitch:1.2,fabric:'#1f2b4d',thread:'#f1ece1',threadW:0.8,penW:0.35,guides:false,problems:true,
 spokeMode:'count',spokeDist:15,webCenter:12,inkMode:'B',bean:1,trim:true,plotMode:'stitches',optimize:true,outline:false,pngDpi:'300',pngClear:false,settingsPage:true,warpV:2,nColors:1,hSpread:100,hd2:0,hd3:0,hd4:0,hd5:0,hd6:0,hs2:-1,hs3:-1,hs4:-1,hs5:-1,hs6:-1,colorMode:'alt',c2:'#c8402a',c3:'#7fa7d6',c4:'#d9a93b',c5:'#6e9c6a',c6:'#9b6fb0',harmony:'free',colorBand:15,colorAng:0,colorSeed:1,colorPages:true,tfAng:0,tfInset:0,tfStitch:100,tfJit:0,redwork:true,closeGaps:false,closeMax:3};
/* ---------- farger ---------- */
const CKEYS=['thread','c2','c3','c4','c5','c6'];
const CMODES=[['alt','Annenhver linje (lag for lag)'],['dir','Etter retning'],['zone','Ringer fra midten'],['stripe','Striper'],['mix','Blandet (tilfeldig, men jevnt fordelt)'],['rand','Tilfeldig per linje'],['part','Omriss og fyll hver for seg']];
const HARMS=[['free','Fritt valg'],['compl','Komplementær (motsatte farger)'],['split','Splitt-komplementær'],['analog','Analog (naboer i fargesirkelen)'],['triad','Triade (tre like langt fra hverandre)'],['tetrad','Tetrade (rektangel)'],['square','Kvadrat (fire like langt fra hverandre)'],['mono','Monokrom (én fargetone i flere styrker)'],['grey','Gråtoner (svart, grå og hvit)']];
const HARM={compl:[0,180],split:[0,150,210],analog:[0,30,-30,60,-60,90],triad:[0,120,240],tetrad:[0,60,180,240],square:[0,90,180,270],mono:[0],grey:[0]};
function NC(){return Math.max(1,Math.min(6,Math.round(S.nColors)||1))}
function COLS(){return CKEYS.slice(0,NC()).map(k=>S[k])}
function hex2hsv(h){const n=parseInt(String(h).slice(1),16)||0,r=(n>>16)/255,g=((n>>8)&255)/255,b=(n&255)/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;let H=0;if(d){if(mx===r)H=((g-b)/d)%6;else if(mx===g)H=(b-r)/d+2;else H=(r-g)/d+4;H*=60;if(H<0)H+=360}return[H,mx?d/mx:0,mx]}
function hsv2hex(H,s,v){H=((H%360)+360)%360;s=Math.max(0,Math.min(1,s));v=Math.max(0,Math.min(1,v));const f=n=>{const k=(n+H/60)%6;return v-v*s*Math.max(0,Math.min(k,4-k,1))};return'#'+[f(5),f(3),f(1)].map(x=>Math.round(x*255).toString(16).padStart(2,'0')).join('')}
function lum(h){const n=parseInt(String(h).slice(1),16)||0,f=v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4};return .2126*f(n>>16)+.7152*f((n>>8)&255)+.0722*f(n&255)}
function contrast(a,b){const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
function onPaper(h){if(lum(h)<=.3)return h;let[H,s,v]=hex2hsv(h);if(s<.15)return'#444444';for(let i=0;i<60&&lum(hsv2hex(H,s,v))>.3;i++)v*=.95;return hsv2hex(H,s,v)}
function applyHarmony(full){if(S.harmony==='free'||!HARM[S.harmony]||NC()<2)return;if(S.harmony==='grey'){const g1=S.thread,v1=hex2hsv(S.thread)[2];if(full)S.thread=hsv2hex(0,0,v1);if(S.frameColor===g1)S.frameColor=S.thread;const GL=[.25,.55,.8,.4,.95,.65,.12].filter(x=>Math.abs(x-v1)>.08);for(let i=1;i<NC();i++)S[CKEYS[i]]=hsv2hex(0,0,GL[(i-1)%GL.length]);return}const old1=S.thread;if(full){const[h1,a1,b1]=hex2hsv(S.thread);S.thread=hsv2hex(h1,Math.max(a1,.45),Math.max(b1,.35))}if(S.frameColor===old1)S.frameColor=S.thread;const[h,s0,v0]=hex2hsv(S.thread),s=Math.max(s0,.45),v=Math.max(v0,.35),off=HARM[S.harmony];
 for(let i=1;i<NC();i++){const k=CKEYS[i],o=off[i%off.length]*(S.hSpread||100)/100+(S['hd'+(i+1)]||0),rd=Math.floor(i/off.length),old=hex2hsv(S[k]);let ss=s,vv=v;
  if(S.harmony==='mono'){const t=[[1,1],[.55,.95],[1,.6],[.3,1],[.8,.42],[1,.8]][i];ss=Math.min(1,Math.max(s0,.45)*t[0]);vv=Math.min(1,v*t[1])}
  else if(rd>0){vv=v*(rd%2?.62:.8);ss=Math.min(1,s*1.1)}
  if(!full&&S.harmony!=='mono')vv=old[2];const hs=S['hs'+(i+1)];if(hs>=0)ss=hs;
  S[k]=hsv2hex(h+o,ss,vv)}}
function hBase(i){const off=HARM[S.harmony]||[0];return hex2hsv(S.thread)[0]+off[i%off.length]*(S.hSpread||100)/100}
function hAdj(i,hex){const[H,s]=hex2hsv(hex);S['hd'+(i+1)]=Math.round(((((H-hBase(i))%360)+540)%360-180)*10)/10;S['hs'+(i+1)]=Math.round(s*100)/100}
function hRandom(){const R=(a,b)=>a+Math.random()*(b-a);if(S.harmony==='free'){S.harmony=['compl','split','analog','triad','tetrad','square','mono'][Math.floor(Math.random()*7)];if(NC()<2)S.nColors=3}
 const old1=S.thread;hReset();if(S.harmony==='grey'){S.thread=hsv2hex(0,0,R(.1,.45));applyHarmony(true);if(S.frameColor===old1)S.frameColor=S.thread;return}
 S.thread=hsv2hex(R(0,360),R(.45,.85),R(.4,.8));if(S.harmony!=='mono')S.hSpread=Math.round(R(75,130));
 for(let i=2;i<=6;i++){S['hd'+i]=S.harmony==='mono'?Math.round(R(-6,6)):Math.round(R(-14,14));S['hs'+i]=Math.round(R(.35,.9)*100)/100;S[CKEYS[i-1]]=hsv2hex(0,0,R(.35,.85))}
 applyHarmony(false);if(S.frameColor===old1)S.frameColor=S.thread}
function hReset(){S.hSpread=100;for(let i=2;i<=6;i++){S['hd'+i]=0;S['hs'+i]=-1}}

for(const k in PAT)PAT[k].id=k;
/* det nye besøk og «Tilbakestill» åpner med. DEF endres ikke: lagrede design og delingslenker bygger på den */
const START={...DEF,pattern:'koshi',size:14};
let S={...START};
try{const j=JSON.parse(localStorage.getItem('sashiko-gen-v1')||'null');if(j){S={...DEF};merge(j)}}catch(e){}S.view=S.purpose==='hand'?'template':'paper';
function merge(o){if(o&&o.tmpl==='both'){o={...o,tmpl:'stitches',greyLine:true}}if(o&&typeof o==='object'&&'pattern' in o&&'jitter' in o&&!('warpV' in o))o={...o,warpV:1};for(const k in DEF)if(o&&k in o&&typeof o[k]===typeof DEF[k])S[k]=o[k];applyRules();if(!PAT[S.pattern])S.pattern=DEF.pattern;if(!FORMATS[S.format])S.format=DEF.format;S.nColors=Math.max(1,Math.min(6,Math.round(S.nColors)||1));if(!CMODES.some(m=>m[0]===S.colorMode))S.colorMode='alt';if(!HARMS.some(m=>m[0]===S.harmony))S.harmony='free';for(const k of CKEYS)if(!/^#[0-9a-fA-F]{6}$/.test(S[k]))S[k]=DEF[k];if(!['hand','digital','plotter'].includes(S.purpose))S.purpose='hand';if(!['template','fabric','paper'].includes(S.view))S.view='template';if(S.purpose==='digital'&&S.view==='template')S.view='paper';const pv=PAT[S.pattern].vars;if(pv)pv.forEach((v,i)=>{const k='v'+(i+1);if(!(S[k]>=v[1]&&S[k]<=v[2]))S[k]=v[4]})}

function dims(){const f=FORMATS[S.format];let w=f[0],h=f[1];if(w!==h&&S.orient==='l')[w,h]=[h,w];return[w,h]}

/* ---------- geometri ---------- */
function shapeBase(){const[W,H]=dims(),o=[S.shapeScale,S.shapeRot];S.shapeScale=100;S.shapeRot=0;const P=shapePoly(W,H);[S.shapeScale,S.shapeRot]=o;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const p of P){x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1])}return[x1-x0,y1-y0]}
function shapePoly(W,H){const k=S.shapeScale/100,m=Math.min(W,H)/2*k;let P;
 const reg=(n,r,a0)=>Array.from({length:n},(_,i)=>{const t=a0+2*Math.PI*i/n;return[r*Math.cos(t),r*Math.sin(t)]});
 switch(S.shape){
  case'rect':{const a=W/2*k,b=H/2*k;P=[[-a,-b],[a,-b],[a,b],[-a,b]];break}
  case'oval':{const w=Math.min(S.rectW,W)/2,h=Math.min(S.rectH,H)/2,e=S.ovalEgg/100*.28;P=Array.from({length:180},(_,i)=>{const t=2*Math.PI*i/180;return[w*Math.cos(t)*(1+e*Math.sin(t)),h*Math.sin(t)]});{let y0=1e9,y1=-1e9,x0=1e9,x1=-1e9;for(const p of P){x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1])}P=P.map(p=>[(p[0]-(x0+x1)/2)*2*w/(x1-x0),p[1]-(y0+y1)/2])}break}
  case'poly':case'star':{const st=S.shape==='star',n=Math.round(st?S.starN:S.polyN),m=st?2*n:n,ri=S.starInner/100;let Q=Array.from({length:m},(_,i)=>{const t=-Math.PI/2+Math.PI*2*i/m,r=st&&i%2?ri:1;return[r*Math.cos(t),r*Math.sin(t)]});let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const q of Q){x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])}const w=Math.min(S.rectW,W),h=Math.min(S.rectH,H);P=Q.map(q=>[(q[0]-(x0+x1)/2)/(x1-x0)*w,(q[1]-(y0+y1)/2)/(y1-y0)*h]);break}
  case'custom':{let Q=null;try{Q=S.customPts?JSON.parse(S.customPts):null}catch(e){}if(!Q||Q.length<3)Q=Array.from({length:60},(_,i)=>{const t=2*Math.PI*i/60;return[Math.cos(t)*.5,Math.sin(t)*.5]});const w=Math.min(S.rectW,W),h=Math.min(S.rectH,H);P=Q.map(q=>[q[0]*w,q[1]*h]);break}
  case'heart':P=heartPts(Math.min(S.rectW,W),Math.min(S.rectH,H));break;
  case'half':case'quarter':case'ring':case'arch':case'drop':case'leaf':case'cloud':case'cross':{const Q=unitShape(S.shape);let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const q of Q){x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])}const w=Math.min(S.rectW,W),h=Math.min(S.rectH,H),tf=q=>[(q[0]-(x0+x1)/2)/(x1-x0)*w,(q[1]-(y0+y1)/2)/(y1-y0)*h];P=Q.map(tf);if(Q.hole)P.hole=Q.hole.map(tf);break}
  case'rectWH':{const a=Math.min(S.rectW,W)/2,b=Math.min(S.rectH,H)/2;P=[[-a,-b],[a,-b],[a,b],[-a,b]];break}
  case'square':P=[[-m,-m],[m,-m],[m,m],[-m,m]];break;
  case'circle':P=reg(180,m,0);break;
  case'ellipse':P=Array.from({length:180},(_,i)=>{const t=2*Math.PI*i/180;return[W/2*k*Math.cos(t),H/2*k*Math.sin(t)]});break;
  case'hex':P=reg(6,m,-Math.PI/2);break;
  case'oct':P=reg(8,m,-Math.PI/2+Math.PI/8);break;
  case'pent':P=reg(5,m,-Math.PI/2);break;
  case'tri':{const r=m*1.15;P=reg(3,r,-Math.PI/2).map(p=>[p[0],p[1]+r*.25]);break}
  default:{const a=W/2*k,b=H/2*k;P=[[0,-b],[a,0],[0,b],[-a,0]]}}
 if(S.cornerR>0&&RND_SH.includes(S.shape))P=roundPoly(P,S.cornerR);
 const t=S.shapeRot*D2R,c=Math.cos(t),s=Math.sin(t),tr2=p=>[W/2+p[0]*c-p[1]*s,H/2+p[0]*s+p[1]*c],O=P.map(tr2);if(P.hole)O.hole=P.hole.map(tr2);return O}
function natAR(id){const Q=unitShape(id);let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const q of Q){x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])}return(x1-x0)/(y1-y0)}
function unitShape(id){const arc=(cx,cy,r,a0,a1,m)=>Array.from({length:m+1},(_,i)=>{const t=a0+(a1-a0)*i/m;return[cx+r*Math.cos(t),cy+r*Math.sin(t)]});
 if(id==='half')return arc(0,0,1,Math.PI,2*Math.PI,120);
 if(id==='quarter')return[[0,0]].concat(arc(0,0,1,-Math.PI/2,0,90));
 if(id==='ring'){const ri=Math.max(.15,Math.min(.85,S.ringIn/100)),o=arc(0,0,1,0,2*Math.PI,180).slice(0,-1);o.hole=arc(0,0,ri,0,2*Math.PI,120).slice(0,-1);return o}
 if(id==='arch'){const ri=Math.max(.15,Math.min(.85,S.ringIn/100)),A=Math.max(60,Math.min(300,S.archAng))*D2R,a0=-Math.PI/2-A/2,a1=-Math.PI/2+A/2;return arc(0,0,1,a0,a1,150).concat(arc(0,0,ri,a1,a0,100))}
 if(id==='drop')return Array.from({length:160},(_,i)=>{const t=2*Math.PI*i/160;return[Math.sin(t)*Math.pow(Math.sin(t/2),1.4),-Math.cos(t)]});
 if(id==='leaf'){const c=.75,R=1.25,al=Math.asin(.8);return arc(-c,0,R,-al,al,80).slice(0,-1).concat(arc(c,0,R,Math.PI-al,Math.PI+al,80).slice(0,-1))}
 if(id==='cloud'){const n=Math.max(3,Math.round(S.scN)),d=Math.max(.05,Math.min(.5,S.scDepth/100));return Array.from({length:n*40},(_,i)=>{const t=2*Math.PI*i/(n*40),r=1-d+d*(Math.sqrt(Math.cos(n*t/2)**2+.04)-.2)/(Math.sqrt(1.04)-.2);return[r*Math.cos(t-Math.PI/2),r*Math.sin(t-Math.PI/2)]})}
 if(id==='cross'){const w=Math.max(.1,Math.min(.8,S.crossW/100));return[[-w,-1],[w,-1],[w,-w],[1,-w],[1,w],[w,w],[w,1],[-w,1],[-w,w],[-1,w],[-1,-w],[-w,-w]]}
 return arc(0,0,1,0,2*Math.PI,120).slice(0,-1)}
const RND_SH=['rect','rectWH','square','hex','oct','pent','tri','diamond','poly','star','cross','half','quarter','arch'];
const FREE_SH=['rectWH','heart','oval','poly','star','custom','half','quarter','ring','arch','drop','leaf','cloud','cross'];
function roundPoly(P,r){const n=P.length,o=[];for(let i=0;i<n;i++){const a=P[(i-1+n)%n],b=P[i],c=P[(i+1)%n],u1=[a[0]-b[0],a[1]-b[1]],u2=[c[0]-b[0],c[1]-b[1]],l1=Math.hypot(...u1),l2=Math.hypot(...u2);u1[0]/=l1;u1[1]/=l1;u2[0]/=l2;u2[1]/=l2;
  const half=Math.acos(Math.max(-1,Math.min(1,u1[0]*u2[0]+u1[1]*u2[1])))/2;if(half>Math.PI/2-1e-3){o.push(b);continue}let tl=r/Math.tan(half);tl=Math.min(tl,l1/2,l2/2);const rr=tl*Math.tan(half);if(rr<.05){o.push(b);continue}
  const bis=[u1[0]+u2[0],u1[1]+u2[1]],bl=Math.hypot(...bis),dc=tl/Math.cos(half),cc=[b[0]+bis[0]/bl*dc,b[1]+bis[1]/bl*dc],p1=[b[0]+u1[0]*tl,b[1]+u1[1]*tl],p2=[b[0]+u2[0]*tl,b[1]+u2[1]*tl];
  let a0=Math.atan2(p1[1]-cc[1],p1[0]-cc[0]),a1=Math.atan2(p2[1]-cc[1],p2[0]-cc[0]),da=a1-a0;while(da>Math.PI)da-=2*Math.PI;while(da<-Math.PI)da+=2*Math.PI;const m=Math.max(4,Math.ceil(Math.abs(da)*rr/1.2));for(let j=0;j<=m;j++){const t=a0+da*j/m;o.push([cc[0]+rr*Math.cos(t),cc[1]+rr*Math.sin(t)])}}
 const d=[];for(const q of o)if(!d.length||Math.hypot(q[0]-d.at(-1)[0],q[1]-d.at(-1)[1])>1e-4)d.push(q);return d}
function heartPts(w,h){const nt=S.heartNotch/100,fu=(S.heartFull??50)/100,ln=S.heartLen/100,Ly=45-28*ln,dip=Math.min(30*nt,.6*Ly),lx=(t,a,b)=>a+(b-a)*t;
 const bez=(A,B,C,E,n)=>{const o=[];for(let i=1;i<=n;i++){const t=i/n,m=1-t;o.push([m*m*m*A[0]+3*m*m*t*B[0]+3*m*t*t*C[0]+t*t*t*E[0],m*m*m*A[1]+3*m*m*t*B[1]+3*m*t*t*C[1]+t*t*t*E[1]])}return o};
 const T=[50,100],L1=[0,Ly],TOP=[27,0],D=[50,dip];
 const half=[...bez(T,[lx(fu,32,2),lx(fu,84,64)],[0,lx(fu,Ly+28,Ly+10)],L1,60),...bez(L1,[0,Ly*.43],[12,0],TOP,40),...bez(TOP,[38,0],[46,dip*.375],D,30)];
 const left=[T,...half],right=left.slice(1,-1).reverse().map(p=>[100-p[0],p[1]]);let P=[...left,...right];
 const sk=S.heartSkew/100*40;P=P.map(p=>[p[0]+sk*(p[1]/100)-50,p[1]]);
 const tip=P[0];P=P.slice(1);const Ls=Math.min(Math.hypot(tip[0]-L1[0]+50,tip[1]-Ly),60);
 const rf=S.heartRound/100*25;let tipPts=[tip];if(rf>0){const a=P.at(-1),b=P[0],u1=[a[0]-tip[0],a[1]-tip[1]],u2=[b[0]-tip[0],b[1]-tip[1]],l1=Math.hypot(...u1),l2=Math.hypot(...u2);u1[0]/=l1;u1[1]/=l1;u2[0]/=l2;u2[1]/=l2;
  const half=Math.acos(Math.max(-1,Math.min(1,u1[0]*u2[0]+u1[1]*u2[1])))/2,tl=Math.min(rf/Math.tan(half),Ls*.8),r=tl*Math.tan(half),bis=[u1[0]+u2[0],u1[1]+u2[1]],bl=Math.hypot(...bis),cc=[tip[0]+bis[0]/bl*tl/Math.cos(half),tip[1]+bis[1]/bl*tl/Math.cos(half)],p1=[tip[0]+u1[0]*tl,tip[1]+u1[1]*tl],p2=[tip[0]+u2[0]*tl,tip[1]+u2[1]*tl];
  let a0=Math.atan2(p1[1]-cc[1],p1[0]-cc[0]),a1=Math.atan2(p2[1]-cc[1],p2[0]-cc[0]);while(a1>a0)a1-=2*Math.PI;if(a0-a1>Math.PI)a1+=2*Math.PI;while(P.length>3&&Math.hypot(P[0][0]-tip[0],P[0][1]-tip[1])<tl)P.shift();while(P.length>3&&Math.hypot(P.at(-1)[0]-tip[0],P.at(-1)[1]-tip[1])<tl)P.pop();tipPts=[];for(let i=0;i<=20;i++){const t=a0+(a1-a0)*i/20;tipPts.push([cc[0]+r*Math.cos(t),cc[1]+r*Math.sin(t)])}}
 P=[...P,...tipPts];const dd=[];for(const p of P)if(!dd.length||Math.hypot(p[0]-dd.at(-1)[0],p[1]-dd.at(-1)[1])>1e-6)dd.push(p);P=dd;
 let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const p of P){x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1])}
 return P.map(p=>[(p[0]-(x0+x1)/2)/(x1-x0)*w,(p[1]-(y0+y1)/2)/(y1-y0)*h])}
const cen=P=>{let x=0,y=0;for(const p of P){x+=p[0];y+=p[1]}return[x/P.length,y/P.length]};
const selfX=P=>{const n=P.length;for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n];for(let j=i+2;j<n;j++){if(i===0&&j===n-1)continue;const c=P[j],d=P[(j+1)%n],d1=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),d2=(b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0]),d3=(d[0]-c[0])*(a[1]-c[1])-(d[1]-c[1])*(a[0]-c[0]),d4=(d[0]-c[0])*(b[1]-c[1])-(d[1]-c[1])*(b[0]-c[0]);if(d1*d2<0&&d3*d4<0)return true}}return false};
const sArea=P=>{let A=0;for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length];A+=p[0]*q[1]-q[0]*p[1]}return A/2};
function growHole(Q,d){const n=Q.length,sg=sArea(Q)>0?1:-1,o=[];for(let i=0;i<n;i++){const a=Q[(i-1+n)%n],b=Q[(i+1)%n];let tx=b[0]-a[0],ty=b[1]-a[1];const l=Math.hypot(tx,ty)||1;o.push([Q[i][0]+ty/l*d*sg,Q[i][1]-tx/l*d*sg])}return o}
function inset(P,d){const r=inset0(P,d);if(r&&P.hole){const g=d>0?growHole(P.hole,d):P.hole.slice();if(sArea(g)*sArea(P.hole)<=0||selfX(g)||g.some(p=>!inPoly(r,p)))return null;r.hole=g}return r}
function inset0(P,d){if(d<=0)return P.slice();const sg=sArea(P)>0?1:-1;let L=[];
 for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length];let ex=q[0]-p[0],ey=q[1]-p[1];const l=Math.hypot(ex,ey);if(l<1e-9)continue;ex/=l;ey/=l;const nx=-ey*sg,ny=ex*sg;L.push([p[0]+nx*d,p[1]+ny*d,ex,ey])}
 for(let it=0;it<400;it++){const n=L.length;if(n<3)return null;const R=[];
  for(let i=0;i<n;i++){const A=L[(i-1+n)%n],B=L[i],den=A[2]*B[3]-A[3]*B[2];if(Math.abs(den)<1e-12){R.push([B[0],B[1]]);continue}const t=((B[0]-A[0])*B[3]-(B[1]-A[1])*B[2])/den;R.push([A[0]+A[2]*t,A[1]+A[3]*t])}
  const bad=[];for(let i=0;i<n;i++){const p=R[i],q=R[(i+1)%n];if((q[0]-p[0])*L[i][2]+(q[1]-p[1])*L[i][3]<=1e-6)bad.push(i)}
  if(!bad.length){if(sArea(R)*sg<=0||selfX(R))return null;const o=[];for(const q of R)if(!o.length||Math.hypot(q[0]-o.at(-1)[0],q[1]-o.at(-1)[1])>.3)o.push(q);if(o.length>3&&Math.hypot(o[0][0]-o.at(-1)[0],o[0][1]-o.at(-1)[1])<=.3)o.pop();return o.length>=3?o:null}
  if(n-bad.length<3)return null;const bs=new Set(bad);L=L.filter((_,i)=>!bs.has(i))}
 return null}
function prep(P){const n=P.length,c=cen(P),E=[];let nc=!!P.hole;{let sg=0;for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n],e=P[(i+2)%n],cr=(b[0]-a[0])*(e[1]-b[1])-(b[1]-a[1])*(e[0]-b[0]);if(Math.abs(cr)<1e-9)continue;const g=Math.sign(cr);if(!sg)sg=g;else if(g!==sg){nc=true;break}}}let rin=1e9,bb=[1e9,1e9,-1e9,-1e9];
 for(let i=0;i<n;i++){const p=P[i],q=P[(i+1)%n];let ex=q[0]-p[0],ey=q[1]-p[1];const l=Math.hypot(ex,ey);let nx=-ey/l,ny=ex/l;if(nx*(c[0]-p[0])+ny*(c[1]-p[1])<0){nx=-nx;ny=-ny}E.push([p[0],p[1],nx,ny]);rin=Math.min(rin,nx*(c[0]-p[0])+ny*(c[1]-p[1]));
  bb=[Math.min(bb[0],p[0]),Math.min(bb[1],p[1]),Math.max(bb[2],p[0]),Math.max(bb[3],p[1])]}
 return{E,c,rin:rin-1e-6,bb,nc,P}}
const inPolyH=(P,p)=>inPoly(P,p)&&!(P.hole&&inPoly(P.hole,p));
const inPoly=(P,p)=>{let o=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])o=!o}return o};
const segIv=(A,B,P0)=>{const dx=B[0]-A[0],dy=B[1]-A[1],ts=[0,1];for(const P of P0.hole?[P0,P0.hole]:[P0])for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length],ex=q[0]-p[0],ey=q[1]-p[1],den=dx*ey-dy*ex;if(Math.abs(den)<1e-12)continue;const t=((p[0]-A[0])*ey-(p[1]-A[1])*ex)/den,u=((p[0]-A[0])*dy-(p[1]-A[1])*dx)/den;if(t>1e-9&&t<1-1e-9&&u>=-1e-9&&u<=1+1e-9)ts.push(t)}ts.sort((x,y)=>x-y);const o=[];for(let i=0;i<ts.length-1;i++){const t0=ts[i],t1=ts[i+1];if(t1-t0<1e-9)continue;const m=(t0+t1)/2;if(inPolyH(P0,[A[0]+dx*m,A[1]+dy*m])){if(o.length&&Math.abs(o.at(-1)[1]-t0)<1e-9)o.at(-1)[1]=t1;else o.push([t0,t1])}}return o};
const inside=(C,p)=>{if(C.nc)return inPolyH(C.P,p);for(const e of C.E)if(e[2]*(p[0]-e[0])+e[3]*(p[1]-e[1])<-1e-9)return false;return true};
function clipSeg(A,B,C){const r2=C.rin*C.rin,c=C.c;
 if((A[0]-c[0])**2+(A[1]-c[1])**2<r2&&(B[0]-c[0])**2+(B[1]-c[1])**2<r2)return[0,1];
 let t0=0,t1=1;const dx=B[0]-A[0],dy=B[1]-A[1];
 for(const e of C.E){const num=e[2]*(A[0]-e[0])+e[3]*(A[1]-e[1]),den=e[2]*dx+e[3]*dy;
  if(Math.abs(den)<1e-12){if(num<0)return null;continue}const t=-num/den;if(den>0){if(t>t0)t0=t}else if(t<t1)t1=t;if(t0>t1)return null}
 return t1-t0>1e-9?[t0,t1]:null}
const lerp=(A,B,t)=>[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t];
function clipLine(pts,C){if(C.nc)return clipLineNC(pts,C);const res=[];let cur=null,prevFull=false;
 for(let s=0;s<pts.length-1;s++){const A=pts[s],B=pts[s+1],r=clipSeg(A,B,C);if(!r){cur=null;prevFull=false;continue}
  const Q=lerp(A,B,r[1]);
  if(cur&&r[0]===0&&prevFull)cur.pts.push(Q);else{cur={pts:[lerp(A,B,r[0]),Q],n0:s===0&&r[0]===0,n1:false};res.push(cur)}
  prevFull=r[1]===1;cur.n1=s===pts.length-2&&r[1]===1}
 return res}
function clipLineNC(pts,C){const res=[];let cur=null,prevFull=false;const[bx0,by0,bx1,by1]=C.bb;
 for(let s=0;s<pts.length-1;s++){const A=pts[s],B=pts[s+1];let iv;if(Math.max(A[0],B[0])<bx0||Math.min(A[0],B[0])>bx1||Math.max(A[1],B[1])<by0||Math.min(A[1],B[1])>by1)iv=[];else iv=segIv(A,B,C.P);
  if(!iv.length){cur=null;prevFull=false;continue}
  for(const[t0,t1]of iv){const Q=lerp(A,B,t1);if(cur&&t0===0&&prevFull)cur.pts.push(Q);else{cur={pts:[lerp(A,B,t0),Q],n0:s===0&&t0===0,n1:false};res.push(cur)}prevFull=t1===1}
  cur.n1=s===pts.length-2&&prevFull}
 return res}
function cumLen(p){const c=[0];for(let i=1;i<p.length;i++)c.push(c[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));return c}
const plen=p=>{let l=0;for(let i=1;i<p.length;i++)l+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return l};
const perim=P=>plen(P.concat([P[0]]));
function at(p,c,s){let lo=0,hi=c.length-1;while(hi-lo>1){const m=(lo+hi)>>1;if(c[m]<=s)lo=m;else hi=m}const l=c[hi]-c[lo]||1,t=Math.max(0,Math.min(1,(s-c[lo])/l));return[lo,lerp(p[lo],p[hi],t)]}
function sub(p,c,s0,s1){const[i0,P]=at(p,c,s0),[i1,Q]=at(p,c,s1);const r=[P];
 for(let i=i0+1;i<=i1;i++){const v=p[i],u=r[r.length-1];if(Math.hypot(v[0]-u[0],v[1]-u[1])>1e-6)r.push(v)}
 const u=r[r.length-1];if(Math.hypot(Q[0]-u[0],Q[1]-u[1])>1e-6||r.length<2)r.push(Q);return r}

/* ---------- sting ---------- */
function fitOpen(pts,e0,e1){const SL=S.stitch,GP=S.gap,u0=SL+GP,c=cumLen(pts),L=c[c.length-1];
 const a0=e0-GP/2,a1=L-e1+GP/2,Lp=a1-a0;if(Lp<u0*.5){const s1=L-e0-e1;if(s1<Math.max(S.minStitch,1)||s1<=0)return null;return{st:[sub(pts,c,e0,e0+s1)],s:Math.max(s1,S.minStitch)}}
 const n=Math.max(1,Math.round(Lp/u0)),u=Lp/n,s=u*SL/u0,g=u-s,st=[];
 for(let k=0;k<n;k++){const b=a0+g/2+k*u;st.push(sub(pts,c,b,b+s))}return{st,s}}
function fitLoop(poly,mode){const SL=S.stitch,GP=S.gap,u0=SL+GP,n=poly.length;
 const turn=i=>{const p=poly[(i-1+n)%n],c=poly[i],q=poly[(i+1)%n];let d=Math.abs(Math.atan2(q[1]-c[1],q[0]-c[0])-Math.atan2(c[1]-p[1],c[0]-p[0]));if(d>Math.PI)d=2*Math.PI-d;return d};
 let cs=[];for(let i=0;i<n;i++)if(turn(i)>25*D2R)cs.push(i);
 if(cs.length>1){const cl=cumLen(poly.concat([poly[0]])),Lt=cl.at(-1),gr=[];for(const i of cs){const g=gr.at(-1);if(g&&cl[i]-cl[g.at(-1)]<u0*.9)g.push(i);else gr.push([i])}
  if(gr.length>1){const f=gr[0],l=gr.at(-1);if(Lt-cl[l.at(-1)]+cl[f[0]]<u0*.9){gr[0]=l.concat(f);gr.pop()}}
  cs=gr.map(g=>g.reduce((b,i)=>turn(i)>turn(b)?i:b,g[0])).sort((x,y)=>x-y)}
 let P=poly;if(cs.length){const o=cs[0];P=poly.slice(o).concat(poly.slice(0,o));cs=cs.map(i=>(i-o+n)%n)}
 const path=P.concat([P[0]]),c=cumLen(path),L=c[c.length-1],st=[];
 const take=(b,e)=>{if(e<=L)return sub(path,c,b,e);if(b>=L)return sub(path,c,b-L,e-L);const A=sub(path,c,b,L),B=sub(path,c,0,e-L);return A.concat(B.slice(1))};
 if(!cs.length){const k=Math.max(3,Math.round(L/u0)),u=L/k,s=u*SL/u0;for(let i=0;i<k;i++)st.push(take(i*u,i*u+s));return st}
 const C=cs.map(i=>c[i]).concat([L]);
 for(let j=0;j<cs.length;j++){const len=C[j+1]-C[j],k=Math.max(1,Math.round(len/u0)),u=len/k,s=u*SL/u0,g=u-s;
  for(let i=0;i<k;i++){let b=mode==='stitch'?C[j]-s/2+i*u:C[j]+g/2+i*u;if(b<0)b+=L;st.push(take(b,b+s))}}
 return st}

/* T-kryss: del linjer der en annen linje ender midt på dem */
function segCells(a,b,cs,tol,f){const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(L/cs)),seen=n>1?new Set():null;
 for(let q=0;q<n;q++){const t0=q/n,t1=(q+1)/n,x0=a[0]+(b[0]-a[0])*t0,y0=a[1]+(b[1]-a[1])*t0,x1=a[0]+(b[0]-a[0])*t1,y1=a[1]+(b[1]-a[1])*t1;
  for(let i=Math.floor((Math.min(x0,x1)-tol)/cs);i<=Math.floor((Math.max(x0,x1)+tol)/cs);i++)for(let j=Math.floor((Math.min(y0,y1)-tol)/cs);j<=Math.floor((Math.max(y0,y1)+tol)/cs);j++){const k=i*100003+j;if(seen){if(seen.has(k))continue;seen.add(k)}f(k)}}}
function tSplit(E,tol){const cs=4,grid=new Map(),key=(i,j)=>i*100003+j;
 E.forEach((p,e)=>{for(let s=0;s<p.length-1;s++){const a=p[s],b=p[s+1];
  segCells(a,b,cs,tol,k=>{let L=grid.get(k);if(!L)grid.set(k,L=[]);L.push(e,s)})}});
 const splits=new Map();
 E.forEach((p,e)=>{for(const P of[p[0],p[p.length-1]]){const L=grid.get(key(Math.floor(P[0]/cs),Math.floor(P[1]/cs)));if(!L)continue;
  for(let x=0;x<L.length;x+=2){const e2=L[x],s=L[x+1];if(e2===e)continue;const q=E[e2],A=q[s],B=q[s+1],dx=B[0]-A[0],dy=B[1]-A[1],l2=dx*dx+dy*dy;if(!l2)continue;
   let t=((P[0]-A[0])*dx+(P[1]-A[1])*dy)/l2;if(t<-1e-9||t>1+1e-9)continue;t=Math.max(0,Math.min(1,t));
   if((A[0]+t*dx-P[0])**2+(A[1]+t*dy-P[1])**2>tol*tol)continue;const pos=s+t;if(pos<1e-6||pos>q.length-1-1e-6)continue;
   let sp=splits.get(e2);if(!sp)splits.set(e2,sp=[]);sp.push([pos,P])}}});
 return splitAt(E,splits)}
function xSplit(E){const cs=3,grid=new Map(),segs=[];
 E.forEach((p,e)=>{for(let s=0;s<p.length-1;s++){const a=p[s],b=p[s+1],id=segs.length/2;segs.push(e,s);
  segCells(a,b,cs,0,k=>{let L=grid.get(k);if(!L)grid.set(k,L=[]);L.push(id)})}});
 const splits=new Map(),seen=new Set(),add=(e,pos,P)=>{let sp=splits.get(e);if(!sp)splits.set(e,sp=[]);sp.push([pos,P])};
 for(const L of grid.values())for(let x=0;x<L.length;x++)for(let y=x+1;y<L.length;y++){const i1=L[x],i2=L[y],e1=segs[2*i1],s1=segs[2*i1+1],e2=segs[2*i2],s2=segs[2*i2+1];
  if(e1===e2&&Math.abs(s1-s2)<=1)continue;const key=i1<i2?i1*4194304+i2:i2*4194304+i1;if(seen.has(key))continue;seen.add(key);
  const A=E[e1][s1],B=E[e1][s1+1],C=E[e2][s2],D=E[e2][s2+1],rx=B[0]-A[0],ry=B[1]-A[1],sx=D[0]-C[0],sy=D[1]-C[1],den=rx*sy-ry*sx;if(Math.abs(den)<1e-12)continue;
  const t=((C[0]-A[0])*sy-(C[1]-A[1])*sx)/den,u=((C[0]-A[0])*ry-(C[1]-A[1])*rx)/den,ep=1e-7;if(t<=ep||t>=1-ep||u<=ep||u>=1-ep)continue;
  const P=[A[0]+t*rx,A[1]+t*ry];add(e1,s1+t,P);add(e2,s2+u,P)}
 return splitAt(E,splits)}
function splitAt(E,splits){if(!splits.size)return E;const out=[];
 E.forEach((p,e)=>{const sp=splits.get(e);if(!sp){out.push(p);return}sp.sort((a,b)=>a[0]-b[0]);let cur=[p[0]],vi=1,prev=-1;
  for(const[pos,P]of sp){if(pos-prev<1e-6)continue;prev=pos;const s=Math.floor(pos);while(vi<=s){cur.push(p[vi]);vi++}const u=cur[cur.length-1];if(Math.hypot(u[0]-P[0],u[1]-P[1])>1e-6)cur.push(P);else cur[cur.length-1]=P;if(cur.length>1){cur.lk=p.lk;out.push(cur)}cur=[P]}
  while(vi<p.length){cur.push(p[vi]);vi++}if(cur.length>1){cur.lk=p.lk;out.push(cur)}});
 return out}

/* ---------- mønstergeneratorer (mønsterkoordinater i mm) ---------- */
function triPts(a,R,f){const h=a*SQ3/2,Nj=Math.ceil(R/h)+1;for(let j=-Nj;j<=Nj;j++){const i0=Math.floor((-R-j*a/2)/a)-1,i1=Math.ceil((R-j*a/2)/a)+1;for(let i=i0;i<=i1;i++)f(i,j)}}
const TP=(a,i,j)=>[i*a+j*a/2,j*a*SQ3/2];
const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];
function arcPts(cx,cy,r,a0,a1){const n=Math.max(4,Math.ceil(Math.abs(a1-a0)*r/.7)),o=[];for(let i=0;i<=n;i++){const t=a0+(a1-a0)*i/n;o.push([cx+r*Math.cos(t),cy+r*Math.sin(t)])}return o}
const twist=(g,p,t)=>[g[0]-(p[1]-g[1])*t,g[1]+(p[0]-g[0])*t];
function genAsanoha(a,R,S,add){const t=S.v1/100;triPts(a,R,(i,j)=>{const A=TP(a,i,j),B=TP(a,i+1,j),C=TP(a,i,j+1),D=TP(a,i+1,j+1);add([A,B]);add([A,C]);add([B,C]);
 for(const T of[[A,B,C],[B,D,C]]){const c=[(T[0][0]+T[1][0]+T[2][0])/3,(T[0][1]+T[1][1]+T[2][1])/3],g=twist(c,T[0],t);for(const p of T)add([p,g])}})}
function genKagome(a,R,S,add){const b=a;triPts(b,R,(i,j)=>{const A=TP(b,i,j),B=TP(b,i+1,j),C=TP(b,i,j+1),D=TP(b,i+1,j+1);
 for(const T of[[A,B,C],[B,D,C]]){const m=[mid(T[0],T[1]),mid(T[1],T[2]),mid(T[2],T[0])];add([m[0],m[1]]);add([m[1],m[2]]);add([m[2],m[0]])}})}
function genKikko(a0,R,S,add){const a=a0/SQ3,n=S.count,Ny=Math.ceil(R/(1.5*a))+1,Nx=Math.ceil(R/(a*SQ3))+1,r0=a*(1-S.v1/100);
 for(let r=-Ny;r<=Ny;r++)for(let c=-Nx;c<=Nx;c++){const cx=c*a*SQ3+((r&1)?a*SQ3/2:0),cy=r*1.5*a;
  for(let k=0;k<n;k++){const rr=r0*(1-k*(S.v2/100)/n),V=Array.from({length:6},(_,i)=>{const t=(30+60*i)*D2R;return[cx+rr*Math.cos(t),cy+rr*Math.sin(t)]});for(let i=0;i<6;i++)add([V[i],V[(i+1)%6]])}}}
function genShippo(a,R,S,add){const r=a/Math.SQRT2,N=Math.ceil(R/a)+1,ri=S.v1/100*.27*a;for(let i=-N;i<=N;i++)for(let j=-N;j<=N;j++){for(let k=0;k<4;k++)add(arcPts(i*a,j*a,r,(45+90*k)*D2R,(135+90*k)*D2R));if(ri>.5)add(arcPts(i*a,j*a,ri,0,2*Math.PI))}}
function genSeigaiha(a,R,S,add){const Ro=a/2,n=S.count,dy=Ro*S.v1/100,kmax=Math.ceil(2*Ro/dy)+1,K=Math.ceil((R+Ro)/dy)+2,M=Math.ceil((R+2*Ro)/(2*Ro))+1;
 const cen=(k,m)=>[m*2*Ro+((k&1)?Ro:0),k*dy];
 for(let k=-K;k<=K;k++)for(let m=-M;m<=M;m++){const[cx,cy]=cen(k,m),occ=[];
  for(let kk=k+1;kk<=k+kmax;kk++)for(let mm=m-2;mm<=m+2;mm++){const c=cen(kk,mm);if(Math.hypot(c[0]-cx,c[1]-cy)<2*Ro)occ.push(c)}
  for(let t=0;t<n;t++)visArcs(cx,cy,Ro*(n-t)/n,occ,Ro,add)}}
function visArcs(cx,cy,r,occ,Ro,add){const vis=th=>{const x=cx+r*Math.cos(th),y=cy+r*Math.sin(th);for(const c of occ)if((x-c[0])**2+(y-c[1])**2<Ro*Ro-1e-7)return false;return true};
 const N=360,base=-Math.PI/2,out=[];let prev=true,pt=base,start=base;
 for(let s=1;s<=N;s++){const th=base+2*Math.PI*s/N,v=vis(th);if(v!==prev){let lo=pt,hi=th;for(let q=0;q<34;q++){const m=(lo+hi)/2;if(vis(m)===prev)lo=m;else hi=m}if(prev)out.push([start,lo]);else start=hi;prev=v}pt=th}
 if(prev){if(out.length&&out[0][0]===base)out[0][0]=start-2*Math.PI;else out.push([start,base+2*Math.PI])}
 for(const[t0,t1]of out)add(arcPts(cx,cy,r,t0,t1))}
function genYabane(a,R,S,add){const w=a,h=a*S.v1/100,Nx=Math.ceil(R/w)+1,Ny=Math.ceil(R/h)+2;
 for(let i=-Nx;i<=Nx;i++){const x=i*w;for(let j=-Ny;j<=Ny;j++){const y=j*h;if(S.v2)add([[x,y],[x,y+h]]);if(i&1)add([[x,y+h],[x+w,y]]);else add([[x,y],[x+w,y+h]])}}}
function genHigaki(a,R,S,add,vf){const A=a*(S.v3||0)/100,wv=(p,q)=>{if(A<.05)return[p,q];const dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy),m=Math.max(8,Math.ceil(L/.8)),o=[];for(let i=0;i<=m;i++){const t=i/m,w=A*Math.sin(2*Math.PI*t);o.push([p[0]+dx*t-dy/L*w,p[1]+dy*t+dx/L*w])}return o},n=S.count,N=Math.ceil(R/a)+1,sg=(S.v4||0)/100,ry=Math.max(1,Math.round(S.v5||1)),of=a*(S.v6||0)/100,emp=(S.v7||0)/100,fr=Math.round(S.v8||0)===1;let md=Math.round(S.v1);
 const g=u=>sg?.5+Math.sign(u-.5)*Math.pow(Math.abs(2*u-1),1+sg)/2:u,ps=k=>g(k/(n+1))*a,t=ps(1);let e=md===0?a*S.v2/100:md===1?-t:-t-a*S.v2/100;if(of>0&&md>0)e=Math.max(a*S.v2/100,a*.08);
 for(let i=-N;i<N;i++)for(let j=-N;j<N;j++){{const ox=(j&1)?of:0;const x=i*a+ox,y=j*a;if(emp>0&&rnd(S,61,i,j)<emp)continue;const vert=vf?vf(i,j):((Math.floor(i/ry)+Math.floor(j/ry))&1)===1;for(let k=1;k<=n;k++){const f=ps(k);if(vert)add(wv([x+f,y+e],[x+f,y+a-e]));else add(wv([x+e,y+f],[x+a-e,y+f]))}}}
 if(fr){for(let j=-N;j<=N;j++)add([[-N*a-a,j*a],[N*a+a,j*a]]);if(of>0){for(let j=-N;j<N;j++){const ox=(j&1)?of:0;for(let i=-N;i<=N;i++)add([[i*a+ox,j*a],[i*a+ox,(j+1)*a]])}}else for(let i=-N;i<=N;i++)add([[i*a,-N*a-a],[i*a,N*a+a]])}}
function genHishi(a,R,S,add){const ux=a/2,uy=ux*S.v1/100,Ns=Math.ceil(R/ux)+2,Nd=Math.ceil(R/uy)+2;
 for(let s=-Ns;s<=Ns;s++)for(let d=-Nd;d<=Nd;d++){if((s+d)&1)continue;const x=s*ux,y=d*uy;add([[x,y],[x+ux,y+uy]]);add([[x,y],[x+ux,y-uy]])}}
function genSqAsa(a,R,S,add){const N=Math.ceil(R/a)+1;for(let i=-N;i<N;i++)for(let j=-N;j<N;j++){const x=i*a,y=j*a,c=[x+a/2,y+a/2],Q=[[x,y],[x+a,y],[x+a,y+a],[x,y+a]];
 add([Q[0],Q[1]]);add([Q[0],Q[3]]);for(let k=0;k<4;k++){const p=Q[k],q=Q[(k+1)%4];add([p,c]);const g=twist([(p[0]+q[0]+c[0])/3,(p[1]+q[1]+c[1])/3],p,S.v1/100);add([p,g]);add([q,g]);add([c,g])}}}
function genWaves(a,R,S,add){const K=Math.ceil((R+S.amp)/a)+1;for(let k=-K;k<=K;k++){const p=[];for(let x=-R;x<=R+.8;x+=.8)p.push([x,k*a+S.amp*Math.sin(2*Math.PI*x/S.wave+k*S.phase*D2R)]);add(p)}}
function genWeb(a,R,S,add){const N0=S.count,c0=S.webCenter,rad=k=>c0+(k-1)*a,K=Math.ceil((R-c0)/a)+2;
 const Nk=k=>S.spokeMode==='dist'?N0*2**Math.max(0,Math.round(Math.log2(2*Math.PI*rad(k)/(N0*S.spokeDist)))):N0;
 const Q=(k,m,n)=>{const t=2*Math.PI*m/n-Math.PI/2;return[rad(k)*Math.cos(t),rad(k)*Math.sin(t)]};
 for(let k=1;k<=K;k++){const n=Nk(k),n2=k<K?Nk(k+1):n;
  for(let m=0;m<n;m++){const p=Q(k,m,n),q=Q(k,m+1,n),c=[(p[0]+q[0])/2*(1-S.v1/100),(p[1]+q[1])/2*(1-S.v1/100)],steps=Math.max(4,Math.ceil(Math.hypot(q[0]-p[0],q[1]-p[1]))),o=[];
   for(let s=0;s<=steps;s++){const t=s/steps,u=1-t;o.push([u*u*p[0]+2*u*t*c[0]+t*t*q[0],u*u*p[1]+2*u*t*c[1]+t*t*q[1]])}add(o);
   if(k<K)add([p,Q(k+1,m*n2/n,n2)])}}}
function genUroko(a,R,S,add){const f=S.v1/100;triPts(a,R,(i,j)=>{const A=TP(a,i,j),B=TP(a,i+1,j),C=TP(a,i,j+1);add([A,B]);add([A,C]);add([B,C]);
 if(f>.02){const g=[(A[0]+B[0]+C[0])/3,(A[1]+B[1]+C[1])/3],Q=[A,B,C].map(p=>[g[0]+(p[0]-g[0])*f,g[1]+(p[1]-g[1])*f]);for(let k=0;k<3;k++)add([Q[k],Q[(k+1)%3]])}})}
function genKoshi(a,R,S,add){const N=Math.ceil(R/a)+1,dg=Math.round(S.v1);for(let i=-N;i<N;i++)for(let j=-N;j<N;j++){const x=i*a,y=j*a;add([[x,y],[x+a,y]]);add([[x,y],[x,y+a]]);
 if(dg===1)add([[x,y],[x+a,y+a]]);else if(dg===2){const c=[x+a/2,y+a/2];add([[x,y],c]);add([c,[x+a,y+a]]);add([[x+a,y],c]);add([c,[x,y+a]])}}}
function genMasu(a,R,S,add){const N=Math.ceil(R/a)+1,n=S.count,sh=a*S.v1/100;for(let j=-N;j<N;j++){const y=j*a,o=(j&1)?sh:0;add([[-R-a,y],[R+a,y]]);
 for(let i=-N;i<N;i++){const x=i*a+o;add([[x,y],[x,y+a]]);for(let k=1;k<n;k++){const m=a*k/(2*n),Q=[[x+m,y+m],[x+a-m,y+m],[x+a-m,y+a-m],[x+m,y+a-m]];for(let q=0;q<4;q++)add([Q[q],Q[(q+1)%4]])}}}}
function genYamagata(a,R,S,add){const w=a*S.v2/100,hgt=a*S.v1/100,N=Math.ceil(R/a)+2,M=Math.ceil(R/w)+2;for(let j=-N;j<=N;j++)for(let i=-M;i<M;i++){const y=j*a;add([[i*w,y+((i&1)?hgt:0)],[(i+1)*w,y+((i&1)?0:hgt)]])}}
function genTatewaku(a,R,S,add){const K=Math.ceil(R/a)+1,touch=Math.abs(a*(1-S.v1/100))<.5,A=touch?a/2:a/2*S.v1/100,lam=a*S.v2/100,st=lam/2/Math.max(8,Math.ceil(lam/2/.8));
 for(let k=-K;k<=K;k++){const sg=(k&1)?-1:1,f=y=>[k*a+sg*A*Math.cos(2*Math.PI*y/lam),y];
  if(!touch){const p=[];for(let y=-R;y<=R+.8;y+=.8)p.push(f(y));add(p);continue}
  const y0=Math.floor(-R/(lam/2))*lam/2;for(let ys=y0;ys<R;ys+=lam/2){const p=[];for(let y=ys;y<=ys+lam/2+1e-9;y+=st)p.push(f(y));add(p)}}}
const rnd=(S,k,i,j)=>(h32(S.seed+k*7919,i,j)%10000)/10000;
function subTiles(a,R,S,fn,maxL=2){const N=Math.ceil(R/a)+1,cp=(S.v3||0)/100,go=(x,y,sz,i,j,L)=>{if(L<maxL&&cp>0&&sz/2>=3-1e-9&&rnd(S,11+L,i,j)<cp*(L?.6:1)){const h=sz/2;go(x,y,h,2*i,2*j,L+1);go(x+h,y,h,2*i+1,2*j,L+1);go(x,y+h,h,2*i,2*j+1,L+1);go(x+h,y+h,h,2*i+1,2*j+1,L+1)}else fn(x,y,sz,i,j,L)};
 for(let i=-N;i<N;i++)for(let j=-N;j<N;j++)go(i*a,j*a,a,i,j,0)}
function genTruchet(a,R,S,add){const two=S.v2>=2;subTiles(a,R,S,(x,y,s,i,j,L)=>{const f=rnd(S,1+L*31,i,j)<S.v1/100,rs=two?[s/3,2*s/3]:[s/2];
 const C=f?[[x,y,0],[x+s,y+s,180]]:[[x+s,y,90],[x,y+s,270]];for(const[cx,cy,a0]of C)for(const r of rs)add(arcPts(cx,cy,r,a0*D2R,(a0+90)*D2R))},two?1:2)}
function genMaze(a,R,S,add){subTiles(a,R,S,(x,y,s,i,j,L)=>{if(rnd(S,2+L*31,i,j)<S.v1/100)add([[x,y],[x+s,y+s]]);else add([[x+s,y],[x,y+s]]);
});if(S.v2){const N=Math.ceil(R/a)+1;for(let i=-N;i<N;i++)for(let j=-N;j<N;j++){add([[i*a,j*a],[i*a+a,j*a]]);add([[i*a,j*a],[i*a,j*a+a]])}}}
function genSpiral(a,R,S,add){const n=Math.max(1,Math.round(S.v2)),pitch=a*n,r0=Math.max(.5,S.v3||0);for(let k=0;k<n;k++){const o=2*Math.PI*k/n,pts=[];let th=0;while(true){const r=r0+pitch*th/(2*Math.PI);if(r>R+a)break;pts.push([r*Math.cos(th+o),r*Math.sin(th+o)]);th+=Math.min(.2,.8/r)}pts.arm=k;if(pts.length>1)add(pts)}
 const m=Math.round(S.v1);for(let k=0;k<m;k++){const t=2*Math.PI*k/m+Math.PI/m/2;add([[r0*.6*Math.cos(t),r0*.6*Math.sin(t)],[(R+a)*Math.cos(t),(R+a)*Math.sin(t)]])}}
function genOverlay(a,R,S,add){const N=Math.ceil(R/a)+1;for(let i=-N;i<=N;i++){add([[-R-a,i*a],[R+a,i*a]]);add([[i*a,-R-a],[i*a,R+a]])}
 const b=a*S.v2/100,t=S.v1*D2R,c=Math.cos(t),s=Math.sin(t),M=Math.ceil(R*1.5/b)+1,T=p=>[p[0]*c-p[1]*s,p[0]*s+p[1]*c];for(let i=-M;i<=M;i++){add([T([-R*1.5,i*b]),T([R*1.5,i*b])]);add([T([i*b,-R*1.5]),T([i*b,R*1.5])])}}
function genWarp(a,R,S,add){const N=Math.ceil(R/a)+2,A=a*S.v1/100,L=a*S.v2/100;for(let i=-N;i<=N;i++){const h=[],v=[];for(let u=-R-a;u<=R+a;u+=.8){h.push([u,i*a+A*Math.sin(2*Math.PI*u/L+i*.7)]);v.push([i*a+A*Math.sin(2*Math.PI*u/L+i*.7+1.3),u])}add(h);add(v)}}
function genRosette(a,R,S,add){const n=Math.max(1,Math.round(S.v2)),ro=a*(1+S.v1/100)/2,sp=a,Ny=Math.ceil(R/(sp*SQ3/2))+1,Nx=Math.ceil(R/sp)+1;
 for(let r=-Ny;r<=Ny;r++)for(let q=-Nx;q<=Nx;q++){const cx=q*sp+((r&1)?sp/2:0),cy=r*sp*SQ3/2;for(let k=1;k<=n;k++)add(arcPts(cx,cy,ro*k/n,0,2*Math.PI))}}
function genBands(a,R,S,add){const f=[0,1,2].map(k=>[.5+rnd(S,3,k,0)*2.5,rnd(S,4,k,0)*6.28,(1-k*.3)]),A=a*S.v1/100,K=Math.ceil((R+A*2)/a)+1,y=x=>f.reduce((s,[q,ph,w])=>s+w*Math.sin(2*Math.PI*q*x/(R)+ph),0)*A;
 for(let k=-K;k<=K;k++){const p=[];for(let x=-R-a;x<=R+a;x+=.8)p.push([x,k*a+y(x)]);add(p)}
 if(S.v2)for(let k=-K;k<=K;k++){const p=[];for(let u=-R-a;u<=R+a;u+=.8)p.push([k*a*1.6+y(u+37)*.6,u]);add(p)}}
function genStars(a,R,S,add){const n=Math.max(5,Math.min(12,Math.round(S.v1))),st=n<=6?2:n<=10?3:n===11?4:5,ra=a*(S.v2?.41:.46),N=Math.ceil(R/a)+1;for(let i=-N;i<=N;i++)for(let j=-N;j<=N;j++){const cx=i*a,cy=j*a,V=Array.from({length:n},(_,k)=>{const t=2*Math.PI*k/n-Math.PI/2;return[cx+ra*Math.cos(t),cy+ra*Math.sin(t)]});
 for(let k=0;k<n;k++)add([V[k],V[(k+st)%n]]);if(S.v2)add(arcPts(cx,cy,a*.45,0,2*Math.PI))}}
function mkRng(seed){let x=(Math.imul(seed|0,2654435761)>>>0)||1;return()=>{x^=x<<13;x>>>=0;x^=x>>>17;x^=x<<5;x>>>=0;return x/4294967296}}
function runs(arr,cb){let st=-1;for(let i=0;i<=arr.length;i++){if(i<arr.length&&arr[i]){if(st<0)st=i}else if(st>=0){cb(st,i);st=-1}}}
function genLaby(a,R,S,add){const N=Math.ceil(R/a)+1,M=2*N,rng=mkRng(S.seed),vis=new Uint8Array(M*M),V=new Uint8Array((M+1)*M),Hh=new Uint8Array((M+1)*M),id=(i,j)=>i*M+j,D=[[1,0],[-1,0],[0,1],[0,-1]];
 const ov=new Uint8Array(M*M),oh=new Uint8Array(M*M);const st=[[N,N,0]];vis[id(N,N)]=1;
 while(st.length){const[i,j,ld]=st[st.length-1],c=[];for(let d=0;d<4;d++){const x=i+D[d][0],y=j+D[d][1];if(x>=0&&y>=0&&x<M&&y<M&&!vis[id(x,y)])c.push(d)}
  if(!c.length){st.pop();continue}const d=c.includes(ld)&&rng()<S.v2/100?ld:c[Math.floor(rng()*c.length)],x=i+D[d][0],y=j+D[d][1];vis[id(x,y)]=1;
  if(d<2)ov[id(Math.min(i,x),j)]=1;else oh[id(i,Math.min(j,y))]=1;st.push([x,y,d])}
 const X=i=>(i-N)*a;
 if(!S.v1){for(let i=0;i<=M;i++){const col=[];for(let j=0;j<M;j++)col.push(i===0||i===M||!ov[id(i-1,j)]);runs(col,(b,e)=>add([[X(i),X(b)],[X(i),X(e)]]))}
  for(let j=0;j<=M;j++){const row=[];for(let i=0;i<M;i++)row.push(j===0||j===M||!oh[id(i,j-1)]);runs(row,(b,e)=>add([[X(b),X(j)],[X(e),X(j)]]))}}
 else{const c=k=>X(k)+a/2;for(let j=0;j<M;j++){const row=[];for(let i=0;i<M-1;i++)row.push(!!ov[id(i,j)]);runs(row,(b,e)=>add([[c(b),c(j)],[c(e),c(j)]]))}
  for(let i=0;i<M;i++){const col=[];for(let j=0;j<M-1;j++)col.push(!!oh[id(i,j)]);runs(col,(b,e)=>add([[c(i),c(b)],[c(i),c(e)]]))}}}
function genCLaby(a,R,S,add){const K=Math.max(2,Math.ceil(R/a)+1),n=[1];for(let k=1;k<=K;k++){let m=k===1?6:n[k-1];while(2*Math.PI*k*a/m>a*1.7)m*=2;n[k]=m}
 const base=[0];for(let k=1;k<=K+1;k++)base[k]=base[k-1]+n[k-1];const id=(k,i)=>base[k]+i,vis=new Uint8Array(base[K]+n[K]),open=new Set(),rng=mkRng(S.seed);
 const nb=(k,i)=>{const o=[];if(k>=1){o.push([k,(i+1)%n[k],0]);o.push([k,(i-1+n[k])%n[k],1]);o.push([k-1,k===1?0:Math.floor(i*n[k-1]/n[k]),2])}else for(let q=0;q<n[1];q++)o.push([1,q,3]);
  if(k>=1&&k<K){const r=n[k+1]/n[k];for(let q=0;q<r;q++)o.push([k+1,i*r+q,3])}return o};
 const pk=(a1,b1,a2,b2)=>{const x=id(a1,b1),y=id(a2,b2);return x<y?x*1e6+y:y*1e6+x};
 const st=[[0,0,-1]];vis[0]=1;while(st.length){const[k,i,ld]=st[st.length-1];const c=nb(k,i).filter(([kk,ii])=>!vis[id(kk,ii)]);if(!c.length){st.pop();continue}
  const same=c.filter(q=>q[2]===ld),q=same.length&&rng()<S.v1/100?same[Math.floor(rng()*same.length)]:c[Math.floor(rng()*c.length)];vis[id(q[0],q[1])]=1;open.add(pk(k,i,q[0],q[1]));st.push(q)}
 for(let k=1;k<=K;k++){const m=n[k],sp=2*Math.PI/m;
  for(let i=0;i<m;i++)if(!open.has(pk(k,i,k,(i+1)%m))){const t=sp*(i+1);add([[k*a*Math.cos(t),k*a*Math.sin(t)],[(k+1)*a*Math.cos(t),(k+1)*a*Math.sin(t)]])}
  const w=[];for(let i=0;i<m;i++){const par=k===1?0:Math.floor(i*n[k-1]/m);w.push(!open.has(pk(k,i,k-1,par)))}
  if(w.every(Boolean))add(arcPts(0,0,k*a,0,2*Math.PI));else{let s0=w.findIndex(v=>!v);const rot=w.slice(s0).concat(w.slice(0,s0));runs(rot,(b,e)=>add(arcPts(0,0,k*a,(b+s0)*sp,(e+s0)*sp)))}}
 add(arcPts(0,0,(K+1)*a,0,2*Math.PI))}
function hst(st){const j=isH()?S.handJit/100:0;if(!(j>0)||st.length<2)return st;const r=k=>(h32(S.handSeed+k*7919,Math.round(st[0][0]*97),Math.round(st[0][1]*97))%10000)/10000,c=cumLen(st),L=c.at(-1);if(L<.3)return st;
 const t0=r(1)*j*.22*L,t1=r(2)*j*.22*L,q=L-t0-t1>.3?sub(st,c,t0,L-t1):st,a=q[0],b=q.at(-1),dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,d0=(r(3)-.5)*1.2*j,d1=d0+(r(4)-.5)*.8*j,cq=cumLen(q),Lq=cq.at(-1)||1;
 return q.map((p,i)=>{const d=d0+(d1-d0)*cq[i]/Lq;return[p[0]+nx*d,p[1]+ny*d]})}
function pDash(pts,closed){const f=S.plotPct/100;if(!isP()||f>=.999)return[closed?pts.concat([pts[0]]):pts];const q=closed?pts.concat([pts[0]]):pts,c=cumLen(q),L=c.at(-1),P0=Math.max(.5,S.plotDash);if(L<1e-6)return[q];
 const k=Math.max(1,Math.round(closed?L/P0:(L+P0*(1-f))/P0)),P=closed?L/k:L/(k-(1-f)),on=P*f,o=[];for(let i=0;i<k;i++){const a=i*P,b=Math.min(L,a+on);if(b-a>.05)o.push(sub(q,c,a,b))}return o}
function h32(a,b,c){let x=(a*374761393+b*668265263+c*2246822519)|0;x=Math.imul(x^(x>>>13),1274126177);x^=x>>>16;return x>>>0}
function bitFn(S,pid,ax){if(pid==='hito'){const r=Math.max(1,Math.round(S.v1));return i=>Math.floor(i/r)&1}if(pid==='hitoRnd')return i=>(h32(S.seed,ax,i)%1000)/1000<S.v1/100?1:0;
 let w=(S.word||'').toLowerCase().replace(/[^a-zæøåäöüé]/g,'');if(!w)w='sashiko';if(ax)w=[...w].reverse().join('');const b=[...w].map(ch=>'aeiouyæøåäöüé'.includes(ch)?1:0);return i=>b[((i%b.length)+b.length)%b.length]}
function genHito(a,R,S,addSt,pid){const N=Math.ceil(R/a)+1,rb=bitFn(S,pid,0),cb=bitFn(S,pid,1);
 for(let j=-N;j<=N;j++)for(let i=-N;i<N;i++)if(((i+rb(j))&1)===0)addSt('h'+j,[i*a,j*a],[(i+1)*a,j*a]);
 for(let i=-N;i<=N;i++)for(let j=-N;j<N;j++)if(((j+cb(i))&1)===0)addSt('v'+i,[i*a,j*a],[i*a,(j+1)*a])}
function genHitoIso(a,R,S,addSt){const b=(f,k)=>(h32(S.seed,f+3,k)%1000)/1000<S.v1/100?1:0;
 triPts(a,R,(i,j)=>{const P=TP(a,i,j);if(((i+b(0,j))&1)===0)addSt('a'+j,P,TP(a,i+1,j));if(((j+b(1,i))&1)===0)addSt('b'+i,P,TP(a,i,j+1));if(((j+b(2,i+j))&1)===0)addSt('c'+(i+j),P,TP(a,i-1,j+1))})}

/* ---------- nye mønstre (des. 2026) ---------- */
function genSayagata(a,R,S,add){const u=a/2,m=S.v1>0?-1:1,L=u*Math.sqrt(20),N=Math.ceil((R+3*a)/L)+2,f=p=>[m*p[0],p[1]],lim=R+3*a;
 for(let i=-N;i<=N;i++)for(let j=-N;j<=N;j++){const cx=(2*i-4*j)*u,cy=(4*i+2*j)*u;if(Math.abs(cx)>lim||Math.abs(cy)>lim)continue;
  for(const[dx,dy]of[[1,0],[0,1],[-1,0],[0,-1]]){const ex=cx+2*u*dx,ey=cy+2*u*dy;add([f([cx,cy]),f([ex,ey])]);add([f([ex,ey]),f([ex-2*u*dy,ey+2*u*dx])])}}}
function genBishamon(a,R,S,add){const d=a*S.v1/100,Y=S.v2>0,md=x=>((x%3)+3)%3,
 tid=(i,j)=>{for(const[x,y]of[[i,j],[i-1,j],[i,j-1]])if(md(x-y)===0)return x*100003+y},
 g3=(p,q,r)=>{const A=TP(a,p[0],p[1]),B=TP(a,q[0],q[1]),C=TP(a,r[0],r[1]);return[(A[0]+B[0]+C[0])/3,(A[1]+B[1]+C[1])/3]},
 NB=[[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]];
 triPts(a,R+2*a,(i,j)=>{for(const[di,dj,t1,t2]of[[1,0,[0,1],[1,-1]],[0,1,[-1,1],[1,0]],[-1,1,[0,1],[-1,0]]]){const P=[i,j],Q=[i+di,j+dj];
  const ins=tid(i,j)===tid(Q[0],Q[1]);if(ins&&!Y)continue;let e0=g3(P,Q,[i+t1[0],j+t1[1]]),e1=g3(P,Q,[i+t2[0],j+t2[1]]);if(ins&&d>=.3){const tt=tid(i,j),tx=Math.round(tt/100003),ty=tt-tx*100003,G=g3([tx,ty],[tx+1,ty],[tx,ty+1]),far=Math.hypot(e0[0]-G[0],e0[1]-G[1])>Math.hypot(e1[0]-G[0],e1[1]-G[1]);if(far)[e0,e1]=[e1,e0];const L=Math.hypot(e1[0]-e0[0],e1[1]-e0[1]),k=Math.max(0,1-d*2/SQ3/L);e1=[e0[0]+(e1[0]-e0[0])*k,e0[1]+(e1[1]-e0[1])*k]}add([e0,e1])}});
 if(d<.3)return;
 triPts(a,R+2*a,(x,y)=>{if(md(x-y))return;const H=[[x,y],[x+1,y],[x,y+1]],id=x*100003+y,E=[];
  for(const h of H)for(let k=0;k<6;k++){const n1=NB[k],n2=NB[(k+1)%6],nb=[h[0]+n2[0],h[1]+n2[1]];if(tid(nb[0],nb[1])===id)continue;
   E.push([g3(h,[h[0]+n1[0],h[1]+n1[1]],[h[0]+n2[0],h[1]+n2[1]]),g3(h,[h[0]+n2[0],h[1]+n2[1]],[h[0]+NB[(k+2)%6][0],h[1]+NB[(k+2)%6][1]])])}
  const K=p=>Math.round(p[0]*1e4)+','+Math.round(p[1]*1e4),nx=new Map(E.map(e=>[K(e[0]),e]));const lp=[];let e=E[0];
  for(let g=0;g<E.length;g++){lp.push(e[0]);e=nx.get(K(e[1]));if(!e)return}
  const q=inset(lp,d);if(q&&q.length>2)add(q.concat([q[0]]))})}
function genAmime(a,R,S,add){const w=a*S.v2/100,A=a*S.v1/100,K=Math.ceil((R+A)/a)+2,M=Math.ceil(R/w)+2,n=Math.max(8,Math.ceil(w/.8));
 for(let k=-K;k<=K;k++){const sh=(k&1)?w/2:0;for(let m=-M;m<M;m++){const x0=m*w+sh,p=[];for(let t=0;t<=n;t++){const u=t/n;p.push([x0+u*w,k*a+A*4*u*(1-u)])}add(p)}}}
function genMatsukawa(a,R,S,add){const s=S.v1/100,w=a,h=a*S.v2/100,Pd=2+s,X=(u,v)=>[(u-v)*w/2,-(u+v)*h/2],N=Math.ceil(2*R/(Math.min(w,h)*Pd))+2;
 const sq=(u0,v0,z)=>{const c=[X(u0,v0),X(u0+z,v0),X(u0+z,v0+z),X(u0,v0+z)];for(let k=0;k<4;k++)add([c[k],c[(k+1)%4]])};
 for(let i=-N;i<=N;i++)for(let j=-N;j<=N;j++){const u=i*Pd,v=j*Pd,c=X(u+1,v+1);if(Math.abs(c[0])>R+3*a||Math.abs(c[1])>R+3*a)continue;sq(u,v,2);sq(u+2-s/2,v+2-s/2,s)}}
function genHanabishi(a,R,S,add){const w=a,h=a*S.v3/100,pw=S.v1/100,N=Math.ceil(R/Math.min(w,h))+2;
 for(let j=-2*N;j<=2*N;j++)for(let i=-N;i<=N;i++){const cx=i*w+((j&1)?w/2:0),cy=j*h/2,D=[[0,-h/2],[w/2,0],[0,h/2],[-w/2,0]];
  if(S.v2>0)for(let k=0;k<2;k++)add([[cx+D[k][0],cy+D[k][1]],[cx+D[k+1][0],cy+D[k+1][1]]]);
  for(const[dx,dy]of D){const b=[cx+dx*.1,cy+dy*.1],t=[cx+dx*.8,cy+dy*.8],m=[cx+dx*.45,cy+dy*.45],l=Math.hypot(dx,dy),px=-dy/l*pw*Math.min(w,h)*.22,py=dx/l*pw*Math.min(w,h)*.22;
   add([b,[m[0]+px,m[1]+py],t,[m[0]-px,m[1]-py],b])}}}
function genNowaki(a,R,S,add){const k=Math.max(2,Math.round(S.count)),ang0=S.v1/100*.9,H=a*S.v2/100,dx=Math.sin(ang0)*H,sh=a/2-dx,N=Math.ceil(R/a)+3;
 for(let j=-N;j<=N;j++){const o0=((j*sh)%a+a)%a;for(let i=-N-1;i<=N+1;i++){const bx=i*a+o0,by=j*a;
  for(let b=0;b<k;b++){const o=b-(k-1)/2,x0=bx+o*a*.1,hh=H*(1-Math.abs(o)/k*.45),an=ang0+o*.16,tip=[x0+Math.sin(an)*hh,by-Math.cos(an)*hh],c=[x0+o*a*.03,by-hh*.55],p=[];
   for(let t=0;t<=16;t++){const u=t/16,m=1-u;p.push([m*m*x0+2*m*u*c[0]+u*u*tip[0],m*m*by+2*m*u*c[1]+u*u*tip[1]])}add(p)}}}}
function genFundo(a,R,S,add){const r=a/2*(1+S.v1/100),N=Math.ceil(R/a)+1;for(let i=-N;i<=N;i++)for(let j=-N;j<=N;j++)add(arcPts(i*a,j*a,r,0,2*Math.PI))}
function genIgeta(a,R,S,add){const q=a*S.v1/200,e=a*S.v2/100,sh=a*S.v3/100,N=Math.ceil(R/a)+2;
 const em=(S.v4||0)/100;for(let j=-N;j<=N;j++)for(let i=-N;i<=N;i++){if(em>0&&rnd(S,71,i,j)<em)continue;const cx=i*a+((j&1)?sh:0),cy=j*a;for(const s of[-q,q]){add([[cx-q-e,cy+s],[cx+q+e,cy+s]]);add([[cx+s,cy-q-e],[cx+s,cy+q+e]])}}}

/* flere tradisjonelle (moyōzashi) */
function genAjiro(a,R,S,add){const r=Math.max(1,Math.round(S.v2)),m=2*r;return genHigaki(a,R,{...S,count:Math.max(2,Math.round(S.v1)),v1:isH()?0:1,v2:isH()?0:10,v3:0,v4:0,v5:1,v6:0,v7:0,v8:0},add,(i,j)=>((((i+j)%m)+m)%m)<r)}
function genInazuma(a,R,S,add){const n=Math.max(1,Math.round(S.v1)),g=1/(2*n+3),hh=g/2,N=Math.ceil(R/a)+2,sh=Math.round(S.v2)===1;
 const sp=[];{let x=0,y=1-hh,rt=1-hh,tp=hh,lf=hh,bt=1-hh;sp.push([x,y]);for(let s=0;s<40;s++){const d=s%4;let nx=x,ny=y;if(d===0)nx=rt;else if(d===1)ny=tp;else if(d===2)nx=lf;else ny=bt-g;
   if(Math.hypot(nx-x,ny-y)<g*.99)break;x=nx;y=ny;sp.push([x,y]);if(d===0)bt-=g;else if(d===1)rt-=g;else if(d===2)tp+=g;else lf+=g}}
 for(let j=-N;j<=N;j++){const o=sh&&(j&1)?1:0;for(let i=-N;i<=N;i++){const c=i+o,mir=((c%2)+2)%2===1;add(sp.map(p=>[((mir?(c+1)-p[0]:c+p[0]))*a,(j+p[1])*a]))}}}
function genNanako(a,R,S,add){const r=a*S.v1/100,dy=a*SQ3/2,Ny=Math.ceil(R/dy)+1,Nx=Math.ceil(R/a)+1,m=Math.max(24,Math.ceil(2*Math.PI*r/.8));
 for(let j=-Ny;j<=Ny;j++)for(let i=-Nx;i<=Nx;i++){if((S.v2||0)>0&&rnd(S,71,i,j)<S.v2/100)continue;const cx=i*a+((j&1)?a/2:0),cy=j*dy,p=[];for(let k=0;k<=m;k++){const t=2*Math.PI*k/m;p.push([cx+r*Math.cos(t),cy+r*Math.sin(t)])}add(p)}}
function genKakuShippo(a,R,S,add){const d=a*S.v1/100,N=Math.ceil(R/a)+2;for(let j=-N;j<=N;j++)for(let i=-N;i<=N;i++){if((S.v2||0)>0&&rnd(S,71,i,j)<S.v2/100)continue;const x=i*a,y=j*a;add([[x+d,y],[x,y+d],[x-d,y],[x,y-d],[x+d,y]])}}
function genFutaeBishi(a,R,S,add){const ux=a/2,uy=ux*S.v3/100,Ns=Math.ceil(R/ux)+2,Nd=Math.ceil(R/uy)+2,f=Math.max(.1,1-S.v1/50),alt=Math.round(S.v2)===1;
 for(let s=-Ns;s<=Ns;s++)for(let d=-Nd;d<=Nd;d++){const x=s*ux,y=d*uy;if(((s+d)&1)===0){add([[x,y],[x+ux,y+uy]]);add([[x,y],[x+ux,y-uy]])}
  else if(!alt||(((s-d)/2%2)+2)%2===1){const p=ux*f,q=uy*f;add([[x+p,y],[x,y+q],[x-p,y],[x,y-q],[x+p,y]])}}}
function genYarai(a,R,S,add){const th=Math.max(20,Math.min(80,S.v1))*D2R,c=Math.cos(th),s=Math.sin(th),L=2*R+4*a,N=Math.ceil((R+L)/a)+1,rr=Math.round(S.v2);
 for(let k=-N;k<=N;k++){add([[k*a-L*c,-L*s],[k*a+L*c,L*s]]);add([[k*a-L*c,L*s],[k*a+L*c,-L*s]])}
 if(rr>0){const hy=a/2*Math.tan(th),M=Math.ceil(R/hy)+1;for(let m=-M;m<=M;m++)if(((m%rr)+rr)%rr===0)add([[-R-a,(m+.5)*hy],[R+a,(m+.5)*hy]])}}
function genTsunagiBishi(a,R,S,add){const r=a*S.v1/100,N=Math.ceil(R/a)+2,vt=Math.round(S.v2)===1;
 const em=(S.v3||0)/100,E=(i,j)=>em>0&&rnd(S,71,i,j)<em;for(let j=-N;j<=N;j++)for(let i=-N;i<=N;i++){if(E(i,j))continue;const x=i*a,y=j*a;add([[x+r,y],[x,y+r],[x-r,y],[x,y-r],[x+r,y]]);if(!E(i+1,j))add([[x+r,y],[x+a-r,y]]);if(vt&&!E(i,j+1))add([[x,y+r],[x,y+a-r]])}}
/* flere hitomezashi (blomstervarianter) */
function genHana(a,R,S,addSt,pid){const seen=new Set(),N=Math.ceil(R/a)+4,emp=(i,j)=>(S.v2||0)>0&&rnd(S,71,i,j)<S.v2/100;
 const st=(p,q)=>{let dx=q[0]-p[0],dy=q[1]-p[1];const n=Math.max(1,Math.round(Math.max(Math.abs(dx),Math.abs(dy)))),sx=dx/n,sy=dy/n;for(let k=0;k<n;k++){const u=[p[0]+sx*k,p[1]+sy*k],v=[p[0]+sx*(k+1),p[1]+sy*(k+1)],K=[u,v].map(z=>z[0].toFixed(2)+','+z[1].toFixed(2)).sort().join('|');if(seen.has(K))continue;seen.add(K);
  if(Math.abs(u[0])>R/a+3||Math.abs(u[1])>R/a+3)continue;const ex=v[0]-u[0],ey=v[1]-u[1],key=Math.abs(ey)<1e-9?'h'+Math.round(2*u[1]):Math.abs(ex)<1e-9?'v'+Math.round(2*u[0]):ex*ey>0?'d'+Math.round(2*(u[1]-u[0])):'e'+Math.round(2*(u[1]+u[0]));addSt(key,[u[0]*a,u[1]*a],[v[0]*a,v[1]*a])}};
 const plus=(c)=>{for(const[x,y]of[[1,0],[-1,0],[0,1],[0,-1]])st(c,[c[0]+x,c[1]+y])},
  xx=(c,r)=>{for(const[x,y]of[[1,1],[-1,-1],[1,-1],[-1,1]])st(c,[c[0]+x*r,c[1]+y*r])},
  loop=(c,V)=>{for(let k=0;k<V.length;k++){const p=V[k],q=V[(k+1)%V.length];st([c[0]+p[0],c[1]+p[1]],[c[0]+q[0],c[1]+q[1]])}},
  DIA=[[1,0],[0,1],[-1,0],[0,-1]],SQ=[[1,1],[-1,1],[-1,-1],[1,-1]],HEX=[[2,0],[1,1],[-1,1],[-2,0],[-1,-1],[1,-1]];
 if(pid==='kikkoHana'){const sp=Math.round(S.v1)===1;for(let i=-N;i<=N;i+=1)for(let j=-N;j<=N;j++){const c=[3*i,2*j+((i&1)?1:0)];if(Math.abs(c[0])>N+2||Math.abs(c[1])>N+2)continue;if(emp(i,j))continue;loop(c,HEX);if(sp){st(c,[c[0]+2,c[1]]);st(c,[c[0]-2,c[1]]);for(const[x,y]of[[1,1],[-1,1],[-1,-1],[1,-1]])st(c,[c[0]+x,c[1]+y])}}return}
 const g=pid==='kawariHana'?0:Math.max(0,Math.round(S.v1)),P=2+2*g,H=P/2;
 for(let j=-N;j<=N;j++)for(let i=-N;i<=N;i++){const c=[i*P+((j&1)?H:0),j*H];if(Math.abs(c[0])>N+2||Math.abs(c[1])>N+2)continue;if(emp(i,j))continue;
  if(pid==='hana'){loop(c,DIA);plus(c)}
  else if(pid==='sakura'){loop(c,SQ);xx(c,1)}
  else{loop(c,DIA);const md=Math.round(S.v1);if(md===0||(md===2&&(j&1)===0))plus(c);else xx(c,.35)}}}
/* hitomezashi-varianter */
function genKaki(a,R,S,addSt){const n=Math.max(1,Math.round(S.v1)),h=[0];for(let k=0;k<2*n-1;k++)h.push(k&1);const q=h.concat(h.map(x=>1-x)),P=q.length,N=Math.ceil(R/a)+1,b=i=>q[((i%P)+P)%P];
 for(let j=-N;j<=N;j++)for(let i=-N;i<N;i++)if(((i+b(j))&1)===0)addSt('h'+j,[i*a,j*a],[(i+1)*a,j*a]);
 for(let i=-N;i<=N;i++)for(let j=-N;j<N;j++)if(((j+b(i))&1)===0)addSt('v'+i,[i*a,j*a],[i*a,(j+1)*a])}
function genCross(a,R,S,addSt,pid){const g=S.v1,Pd=2+g,N=Math.ceil(R/(a*Pd/2))+2,dg=pid==='komezashi',dl=a*.75/Math.SQRT2;
 for(let j=-N;j<=N;j++)for(let i=-N;i<=N;i++){const cx=(i*Pd+((j&1)?Pd/2:0))*a,cy=j*Pd/2*a;if(Math.abs(cx)>R+a*Pd||Math.abs(cy)>R+a*Pd)continue;if((S.v2||0)>0&&rnd(S,71,i,j)<S.v2/100)continue;
  const hk='h'+j,vk='v'+Math.round(cx/a*2);addSt(hk,[cx-a,cy],[cx,cy]);addSt(hk,[cx,cy],[cx+a,cy]);addSt(vk,[cx,cy-a],[cx,cy]);addSt(vk,[cx,cy],[cx,cy+a]);
  if(dg){const r0=a*.22,dk='d'+Math.round((cy-cx)/a*2),ek='e'+Math.round((cy+cx)/a*2),u=1/Math.SQRT2;
   for(const[sx,sy,k]of[[1,1,dk],[-1,-1,dk],[1,-1,ek],[-1,1,ek]])addSt(k,[cx+sx*r0*u,cy+sy*r0*u],[cx+sx*(r0*u+dl),cy+sy*(r0*u+dl)])}}}
/* kreative */
function genKoru(a,R,S,add){const tn=S.v1,rr=a*.46,r0=rr*.1,sp=a,Ny=Math.ceil(R/(sp*SQ3/2))+1,Nx=Math.ceil(R/sp)+1,th1=tn*2*Math.PI;
 for(let j=-Ny;j<=Ny;j++)for(let i=-Nx;i<=Nx;i++){const cx=i*sp+((j&1)?sp/2:0),cy=j*sp*SQ3/2,dir=S.v2>0&&((i+j)&1)?-1:1,ph=S.v3/100*rnd(S,5,i,j)*2*Math.PI,p=[];
  for(let th=0;th<=th1+1e-9;){const r=r0+(rr-r0)*th/th1;p.push([cx+r*Math.cos(dir*th+ph),cy+r*Math.sin(dir*th+ph)]);if(th>=th1)break;th=Math.min(th1,th+Math.min(.25,.8/Math.max(r,.5)))}add(p)}}
function genMandala(a,R,S,add){const n=Math.max(3,Math.round(S.v1)),rng=mkRng(S.seed*13+5),circ=S.v2>0;let r=a*.7,last=-1,k=0;
 const P=(rad,t)=>[rad*Math.cos(t),rad*Math.sin(t)];add(arcPts(0,0,r,0,2*Math.PI));
 while(r<R+a){const r1=r+a,mult=Math.max(1,Math.floor(2*Math.PI*r/(n*a*1.1))),m=n*mult,dt=2*Math.PI/m,o=(k&1)?dt/2:0;let ty;do{ty=Math.floor(rng()*6)}while(ty===last);last=ty;
  for(let i=0;i<m;i++){const t0=o+i*dt,t1=t0+dt,tm=t0+dt/2,c=[];
   if(ty===0||ty===5){for(const[ta,tip]of[[t0,r+a*.85],[t1,r+a*.85]]){const q=[];for(let s=0;s<=12;s++){const u=s/12,rad=r+(tip-r)*u,t=ta+(tm-ta)*Math.sin(u*Math.PI/2);q.push(P(rad,t))}add(q)}
    if(ty===5){const ri=r+a*.55;for(const ta of[t0+dt*.25,t1-dt*.25]){const q=[];for(let s=0;s<=10;s++){const u=s/10;q.push(P(r+(ri-r)*u,ta+(tm-ta)*Math.sin(u*Math.PI/2)))}add(q)}}}
   else if(ty===1){const q=[];for(let s=0;s<=16;s++){const u=s/16;q.push(P(r+(r1-r)*Math.sin(u*Math.PI)*.72,t0+dt*u))}add(q)}
   else if(ty===2){add([P(r,t0),P(r+a*.85,tm)]);add([P(r+a*.85,tm),P(r,t1)])}
   else if(ty===3){add([P(r,t0),P(r+a*.8,t0)]);const rc=Math.min(a*.28,r*dt*.28);if(rc>1.2){const cc=P(r+a/2,tm);add(arcPts(cc[0],cc[1],rc,0,2*Math.PI))}}
   else{for(const hh of[.75,.4]){const q=[];for(let s=0;s<=16;s++){const u=s/16;q.push(P(r+(r1-r)*Math.sin(u*Math.PI)*hh,t0+dt*u))}add(q)}}}
  if(circ||ty!==1)add(arcPts(0,0,r1,0,2*Math.PI));r=r1;k++}}
function genVoronoi(a,R,S,add){const irr=S.v1/100,ek=Math.round(S.v2),ed=a*S.v3/100,N=Math.ceil(R/a)+2,C=new Map(),
 site=(i,j)=>{const k=i*100003+j;let p=C.get(k);if(!p){p=[(i+.5+(rnd(S,31,i,j)-.5)*irr*.95)*a,(j+.5+(rnd(S,32,i,j)-.5)*irr*.95)*a];C.set(k,p)}return p};
 for(let i=-N;i<N;i++)for(let j=-N;j<N;j++){const s=site(i,j);let poly=[[s[0]-3*a,s[1]-3*a,-1],[s[0]+3*a,s[1]-3*a,-1],[s[0]+3*a,s[1]+3*a,-1],[s[0]-3*a,s[1]+3*a,-1]];
  for(let di=-2;di<=2;di++)for(let dj=-2;dj<=2;dj++){if(!di&&!dj)continue;const q=site(i+di,j+dj),nx=q[0]-s[0],ny=q[1]-s[1],c=(nx*(s[0]+q[0])+ny*(s[1]+q[1]))/2,lab=(di+2)*5+(dj+2),f=p=>nx*p[0]+ny*p[1]-c,out=[];
   for(let k=0;k<poly.length;k++){const A=poly[k],B=poly[(k+1)%poly.length],fa=f(A),fb=f(B);if(fa<=0)out.push(A);if((fa<0&&fb>0)||(fa>0&&fb<0)){const t=fa/(fa-fb);out.push([A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t,fa<0?lab:A[2]])}}
   for(let k=0;k<out.length;k++){const A=out[k],B=out[(k+1)%out.length];if(Math.abs(f(A))<1e-9&&Math.abs(f(B))<1e-9)A[2]=lab}poly=out;if(poly.length<3)break}
  for(let k=0;k<poly.length;k++){const A=poly[k],B=poly[(k+1)%poly.length],l=A[2];if(l<0)continue;const di=Math.floor(l/5)-2,dj=l%5-2;if(di>0||(di===0&&dj>0))add([[A[0],A[1]],[B[0],B[1]]])}
  const pl=poly.map(p=>[p[0],p[1]]);for(let m=1;m<=ek;m++){const q=inset(pl,ed*m);if(!q||perim(q)<12)break;add(q.concat([q[0]]))}}}
function genFlow(a,R,S,add){const sep=a,cu=S.v1/100,minL=sep*S.v2/100,h=.8,cs=sep/2,grid=new Map(),rng=mkRng(S.seed*31+7),
 F=[0,1,2,3].map(i=>[(.6+rng()*1.6)/R*Math.PI,rng()*6.28,(.6+rng()*1.6)/R*Math.PI,rng()*6.28,1/(1+i*.6)]),base=rng()*Math.PI,
 ang=(x,y)=>base+cu*Math.PI*1.4*F.reduce((s,[f,p,g,q,w])=>s+w*Math.sin(x*f+p)*Math.cos(y*g+q),0),
 key=(i,j)=>i*100003+j,near=(x,y,d,own)=>{const ci=Math.floor(x/cs),cj=Math.floor(y/cs),r=Math.ceil(d/cs);for(let i=ci-r;i<=ci+r;i++)for(let j=cj-r;j<=cj+r;j++){const L=grid.get(key(i,j));if(L)for(const p of L)if((p[0]-x)**2+(p[1]-y)**2<d*d)return true}
  if(own){for(let k=0;k<own.length-Math.ceil(2*sep/h);k++){const p=own[k];if((p[0]-x)**2+(p[1]-y)**2<d*d)return true}}return false},
 put=p=>{const k=key(Math.floor(p[0]/cs),Math.floor(p[1]/cs));let L=grid.get(k);if(!L)grid.set(k,L=[]);L.push(p)},lim=R+sep,maxN=Math.ceil(8*R/h);
 const trace=(x,y,sg)=>{const o=[];let px=x,py=y;for(let n=0;n<maxN;n++){const t=ang(px,py),mx=px+Math.cos(t)*h*sg*.5,my=py+Math.sin(t)*h*sg*.5,t2=ang(mx,my);px+=Math.cos(t2)*h*sg;py+=Math.sin(t2)*h*sg;
  if(Math.abs(px)>lim||Math.abs(py)>lim||near(px,py,sep*.5,o))break;o.push([px,py])}return o};
 const seeds=[],M=Math.ceil(lim/sep);for(let i=-M;i<=M;i++)for(let j=-M;j<=M;j++)seeds.push([i*sep+(rng()-.5)*sep*.5,j*sep+(rng()-.5)*sep*.5]);
 for(let i=seeds.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[seeds[i],seeds[j]]=[seeds[j],seeds[i]]}
 for(const[x,y]of seeds){if(near(x,y,sep*.9))continue;const f=trace(x,y,1),b=trace(x,y,-1),L=b.reverse().concat([[x,y]],f);if((L.length-1)*h<minL)continue;
  for(const p of L)put(p);const q=L.filter((_,k)=>k%2===0||k===L.length-1);if(q.length>1)add(q)}}
let TXC=null;
function textField(txt,Wt,Ht){const k0=JSON.stringify([txt,Wt,Ht]);if(TXC&&TXC.k===k0)return TXC.F;
 const lines=String(txt||'').split('/').map(s=>s.trim()).filter(Boolean);if(!lines.length)lines.push('Sashiko');
 const c=document.createElement('canvas'),g=c.getContext('2d'),fnt=px=>`700 ${px}px "Zen Kaku Gothic New", system-ui, sans-serif`;
 g.font=fnt(100);try{g.letterSpacing='6px'}catch(e){}const mw=Math.max(...lines.map(l=>g.measureText(l).width),1),mh=lines.length*110;const km=Math.min(Wt/mw,Ht/mh);
 const fpx=Math.max(40,Math.min(500,Math.round(100*km/.25))),kpx=km*100/fpx,pad=Math.ceil(fpx*.25),cw=Math.ceil(mw*fpx/100)+2*pad,ch=Math.ceil(mh*fpx/100)+2*pad;
 c.width=cw;c.height=ch;g.font=fnt(fpx);try{g.letterSpacing=Math.round(fpx*.06)+'px'}catch(e){}g.fillStyle='#000';g.textAlign='center';g.textBaseline='middle';g.strokeStyle='#000';g.lineJoin='round';g.lineWidth=fpx*.07;lines.forEach((l,i)=>{g.fillText(l,cw/2,pad+(i+.5)*fpx*1.1);g.strokeText(l,cw/2,pad+(i+.5)*fpx*1.1)});
 const A=g.getImageData(0,0,cw,ch).data,n=cw*ch,inn=new Uint8Array(n);for(let i=0;i<n;i++)inn[i]=A[4*i+3]>127?1:0;
 const edt=(on)=>{const INF=1e10,f=new Float64Array(Math.max(cw,ch)),d=new Float64Array(n),v=new Int32Array(Math.max(cw,ch)),z=new Float64Array(Math.max(cw,ch)+1),o=new Float64Array(Math.max(cw,ch));
  const d1=(len)=>{let k=0;v[0]=0;z[0]=-INF;z[1]=INF;for(let q=1;q<len;q++){let s;while(true){s=((f[q]+q*q)-(f[v[k]]+v[k]*v[k]))/(2*q-2*v[k]);if(s<=z[k]){k--;continue}break}k++;v[k]=q;z[k]=s;z[k+1]=INF}k=0;for(let q=0;q<len;q++){while(z[k+1]<q)k++;o[q]=(q-v[k])**2+f[v[k]]}};
  for(let x=0;x<cw;x++){for(let y=0;y<ch;y++)f[y]=inn[y*cw+x]===on?0:INF;d1(ch);for(let y=0;y<ch;y++)d[y*cw+x]=o[y]}
  for(let y=0;y<ch;y++){for(let x=0;x<cw;x++)f[x]=d[y*cw+x];d1(cw);for(let x=0;x<cw;x++)d[y*cw+x]=o[x]}return d};
 const dOut=edt(0),dIn=edt(1),D=new Float32Array(n);for(let i=0;i<n;i++)D[i]=inn[i]?(Math.sqrt(dOut[i])-.5)*kpx:-(Math.sqrt(dIn[i])-.5)*kpx;
 const F={D,nx:cw,ny:ch,x0:-cw/2*kpx,y0:-ch/2*kpx,res:kpx};TXC={k:k0,F};return F}
function genText(a,R,S,add){const[W,H]=dims(),F=textField(S.text,W*.85*S.v2/100,H*.85*S.v2/100),mode=Math.round(S.v1),{D,nx,ny,x0,y0,res}=F,jit=(S.tfJit||0)/100,ins=S.tfInset>0?S.tfInset:0;
 const val=(x,y)=>{const fx=(x-x0)/res,fy=(y-y0)/res,i=Math.floor(fx),j=Math.floor(fy);if(i<0||j<0||i>=nx-1||j>=ny-1)return-1e9;const u=fx-i,v=fy-j;return D[j*nx+i]*(1-u)*(1-v)+D[j*nx+i+1]*u*(1-v)+D[(j+1)*nx+i]*(1-u)*v+D[(j+1)*nx+i+1]*u*v};
 const lv0=S.v3>0?[0]:[];if(mode===0){let k=0;for(let lv=ins||a;lv<1e4;k++){const L=sdfLoops(F,lv);if(!L.length)break;lv0.push(lv);lv+=jit>0?a*(1+jit*.7*(2*rnd(S,41,k,0)-1)):a}}
 for(const lv of lv0)for(const p of sdfLoops(F,lv)){const pr=perim(p);if(pr>=4&&(lv===0||2*Math.abs(sArea(p))/pr>a*.6)){const q=p.concat([p[0]]);if(lv===0)q.o=1;add(q)}}
 if(mode===1||mode===2){const e=ins||(S.v3>0?Math.max(1.5,a*.45):a*.3),X1=x0+nx*res,Y1=y0+ny*res,st=Math.max(.2,res/2);
  const scanA=th=>{const c0=Math.cos(th),s0=Math.sin(th),cr=[[x0,y0],[X1,y0],[x0,Y1],[X1,Y1]],pd=cr.map(p=>p[0]*c0+p[1]*s0),pn=cr.map(p=>-p[0]*s0+p[1]*c0),t0=Math.min(...pd),t1=Math.max(...pd);let k=0;
   for(let cb=Math.ceil(Math.min(...pn)/a)*a;cb<=Math.max(...pn);cb+=a,k++){const c=jit>0?cb+(rnd(S,43,k,Math.round(th*100))-.5)*a*jit*.8:cb;let run=null;
    for(let t=t0;t<=t1+st;t+=st){const x=t*c0-c*s0,y=t*s0+c*c0,ins2=t<=t1&&val(x,y)>=e;if(ins2&&run===null)run=t;if(!ins2&&run!==null){const t2=t-st;if(t2-run>Math.max(2,a*.5))add([[run*c0-c*s0,run*s0+c*c0],[t2*c0-c*s0,t2*s0+c*c0]]);run=null}}}};
  const scan=(vert)=>{const lo=vert?x0:y0,hi=vert?X1:Y1;for(let c=Math.ceil(lo/a)*a;c<=hi;c+=a){let run=null;const a0=vert?y0:x0,a1=vert?Y1:X1;
   for(let t=a0;t<=a1+st;t+=st){const ins=t<=a1&&(vert?val(c,t):val(t,c))>=e;if(ins&&run===null)run=t;if(!ins&&run!==null){if(t-st-run>Math.max(2,a*.5))add(vert?[[c,run],[c,t-st]]:[[run,c],[t-st,c]]);run=null}}}};
  if(!S.tfAng&&!jit){scan(false);if(mode===2)scan(true)}else{scanA(S.tfAng*D2R);if(mode===2)scanA((S.tfAng+90)*D2R)}}}

/* ---------- bygg modellen ---------- */
function mkT(W,H){const t=S.rot*D2R,c=Math.cos(t),s=Math.sin(t),ox=W/2+S.offX,oy=H/2+S.offY,k=S.stretch/100,J=S.jitter>0,Lb=Math.max(S.size,Math.min(W,H)/10),A=Lb*S.jitter/100*.45,
 jm=Math.max(1,S.jitter/100),WT=[1,.6,.4],F=[0,1,2,3,4,5].map(i=>[2*Math.PI/(jm*Lb*(3+rnd(S,9,i,0)*6)),rnd(S,9,i,1)*6.28,2*Math.PI/(jm*Lb*(3+rnd(S,9,i,2)*6)),rnd(S,9,i,3)*6.28]);
 const L1=jm*Lb*2.2,L2=L1/2.35,sm=t=>t*t*t*(t*(t*6-15)+10),vn=(k,x,y)=>{const i=Math.floor(x),j=Math.floor(y),fx=x-i,fy=y-j,u=sm(fx),v=sm(fy),g=(a,b,dx,dy)=>{const t=rnd(S,k,a,b)*6.2832;return Math.cos(t)*dx+Math.sin(t)*dy};return 1.4*((g(i,j,fx,fy)*(1-u)+g(i+1,j,fx-1,fy)*u)*(1-v)+(g(i,j+1,fx,fy-1)*(1-u)+g(i+1,j+1,fx-1,fy-1)*u)*v)};
 const wp=q=>{if(!J)return q;if(S.warpV!==1){const x=q[0],y=q[1],dx=vn(31,x/L1,y/L1)+.3*vn(32,x/L2+17.3,y/L2-5.1),dy=vn(33,x/L1-9.7,y/L1+3.3)+.3*vn(34,x/L2-2.9,y/L2+11.9);return[x+dx*A*.7,y+dy*A*.7]}let dx=0,dy=0;for(let i=0;i<3;i++){const[f,ph,g,p2]=F[i];dx+=WT[i]*Math.sin(q[1]*f+ph)*Math.cos(q[0]*g*.7+p2)}for(let i=3;i<6;i++){const[f,ph,g,p2]=F[i];dy+=WT[i-3]*Math.sin(q[0]*f+ph)*Math.cos(q[1]*g*.7+p2)}return[q[0]+dx*A*.5,q[1]+dy*A*.5]};
 const f=q0=>{const q=wp(q0),p=[q[0],q[1]*k];return[ox+p[0]*c-p[1]*s,oy+p[0]*s+p[1]*c]};f.J=J;f.A=A;f.dw=q=>{const r=wp(q);return[r[0]-q[0],r[1]-q[1]]};return f}
const densify=(pts,st)=>{const o=[pts[0]];for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],n0=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/st-1e-6));let n=n0;if(n>1)while(n%2===0||n%3===0)n++;for(let j=1;j<=n;j++)o.push([a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n])}return o};
/* avstandsfelt for innbuede former (ekko) */
function sdfField(P){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const p of P){x0=Math.min(x0,p[0]);y0=Math.min(y0,p[1]);x1=Math.max(x1,p[0]);y1=Math.max(y1,p[1])}
 const res=Math.max(.35,Math.sqrt((x1-x0)*(y1-y0)/220000));x0-=2*res;y0-=2*res;const nx=Math.ceil((x1-x0)/res)+3,ny=Math.ceil((y1-y0)/res)+3,D=new Float32Array(nx*ny),n=P.length;
 const E=[];for(const Q of P.hole?[P,P.hole]:[P])for(let i=0;i<Q.length;i++){const a=Q[i],b=Q[(i+1)%Q.length];E.push([a[0],a[1],b[0]-a[0],b[1]-a[1],(b[0]-a[0])**2+(b[1]-a[1])**2||1e-12])}
 for(let j=0;j<ny;j++){const y=y0+j*res;for(let i=0;i<nx;i++){const x=x0+i*res;let m=1e18,ins=false;
  for(const e of E){const px=x-e[0],py=y-e[1];let t=(px*e[2]+py*e[3])/e[4];t=t<0?0:t>1?1:t;const dx=px-t*e[2],dy=py-t*e[3],d=dx*dx+dy*dy;if(d<m)m=d;
   if((e[1]>y)!==(e[1]+e[3]>y)&&x<e[0]+(y-e[1])*e[2]/e[3])ins=!ins}
  D[j*nx+i]=ins?Math.sqrt(m):-Math.sqrt(m)}}
 return{D,nx,ny,x0,y0,res}}
function sdfLoops(F,lv){const{D,nx,ny,x0,y0,res}=F,v=(i,j)=>D[j*nx+i]-lv,segs=[],pt=new Map();
 const ep=(i,j,h)=>{const k=(h?1:0)+2*(i+nx*j);if(pt.has(k))return k;let a,b,p,q;if(h){a=v(i,j);b=v(i+1,j);const t=a/(a-b);p=x0+(i+t)*res;q=y0+j*res}else{a=v(i,j);b=v(i,j+1);const t=a/(a-b);p=x0+i*res;q=y0+(j+t)*res}pt.set(k,[p,q]);return k};
 for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const a=v(i,j)>0,b=v(i+1,j)>0,c=v(i+1,j+1)>0,d=v(i,j+1)>0,c4=(a?1:0)|(b?2:0)|(c?4:0)|(d?8:0);if(c4===0||c4===15)continue;
  const T=()=>ep(i,j,1),Rr=()=>ep(i+1,j,0),Bt=()=>ep(i,j+1,1),Lf=()=>ep(i,j,0),A=s=>segs.push(s);
  switch(c4){case 1:case 14:A([Lf(),T()]);break;case 2:case 13:A([T(),Rr()]);break;case 3:case 12:A([Lf(),Rr()]);break;case 4:case 11:A([Rr(),Bt()]);break;case 6:case 9:A([T(),Bt()]);break;case 7:case 8:A([Lf(),Bt()]);break;
   case 5:case 10:{const m=(v(i,j)+v(i+1,j)+v(i+1,j+1)+v(i,j+1))/4>0;if((c4===5)===m){A([Lf(),Bt()]);A([T(),Rr()])}else{A([Lf(),T()]);A([Rr(),Bt()])}}}}
 const adj=new Map();segs.forEach((s,ix)=>{for(const k of s){let L=adj.get(k);if(!L)adj.set(k,L=[]);L.push(ix)}});
 const used=new Uint8Array(segs.length),out=[];
 for(let s0=0;s0<segs.length;s0++){if(used[s0])continue;used[s0]=1;const start=segs[s0][0],loop=[start];let cur=segs[s0][1],ok=false;
  for(let g=0;g<1e6;g++){if(cur===start){ok=true;break}loop.push(cur);const nb=(adj.get(cur)||[]).find(x=>!used[x]);if(nb===undefined)break;used[nb]=1;cur=segs[nb][0]===cur?segs[nb][1]:segs[nb][0]}
  if(!ok||loop.length<4)continue;const P=[];for(const k of loop){const q=pt.get(k);if(!P.length||Math.hypot(q[0]-P.at(-1)[0],q[1]-P.at(-1)[1])>res*.3)P.push(q)}
  const Q=[];for(let i=0;i<P.length;i++){const a=Q.length?Q.at(-1):P.at(-1),b=P[i],c=P[(i+1)%P.length];const cr=(b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]);if(Math.abs(cr)>1e-4*res*res||!Q.length)Q.push(b)}
  if(Q.length>=3)out.push(Q)}
 return out}
/* ---------- lukk små mellomrom (penplotter og broderisymaskin) ----------
   Løse linjeender innen S.closeMax kobles sammen, så linjene blir lengre. Enden forlenges bare fremover:
   til en ende den peker mot, til hjørnet der to ender ville møtt hverandre, eller til linjen den ville truffet.
   En linje kobles ikke til en linje den allerede henger sammen med, for det gir ikke lengre strek.
   Ender som er kuttet av formen, røres ikke, og en kobling krysser aldri en annen linje. */
const CG=()=>S.closeGaps&&!isH();let GAPN=0;
function closeGaps(L,all,clip){const lim=Math.max(0,Math.min(['laby','claby'].includes(S.pattern)?S.size*.8:1e9,S.closeMax)),cs=4,G=new Map(),segs=[],eps=.05,q1=p=>p.closed?p.pts.concat([p.pts[0]]):p.pts;if(!lim)return[];
 const put=(a,b,own,pc)=>{const id=segs.length;segs.push([a,b,own,pc]);segCells(a,b,cs,eps,k=>{let c=G.get(k);if(!c)G.set(k,c=[]);c.push(id)})};
 const near=(x0,y0,x1,y1)=>{const o=new Set();for(let i=Math.floor(Math.min(x0,x1)/cs);i<=Math.floor(Math.max(x0,x1)/cs);i++)for(let j=Math.floor(Math.min(y0,y1)/cs);j<=Math.floor(Math.max(y0,y1)/cs);j++)for(const s of G.get(i*100003+j)||[])o.add(s);return o};
 const mine=new Set(L);for(const p of all)if(p.pts&&p.pts.length>1){const q=q1(p);for(let i=1;i<q.length;i++)put(q[i-1],q[i],mine.has(p)?p:null,p)}
 const up=new Map(all.map(p=>[p,p])),root=p=>{while(up.get(p)!==p){up.set(p,up.get(up.get(p)));p=up.get(p)}return p};
 for(const c of G.values())for(let i=0;i<c.length;i++)for(let j=i+1;j<c.length;j++){const s=segs[c[i]],t=segs[c[j]],u=root(s[3]),v=root(t[3]);if(u!==v&&(segX(s[0],s[1],t[0],t[1])||pd(s[0],t[0],t[1])<eps||pd(s[1],t[0],t[1])<eps||pd(t[0],s[0],s[1])<eps||pd(t[1],s[0],s[1])<eps))up.set(u,v)}
 const ends=[];for(const p of L){if(p.closed||!p.pts||p.pts.length<2)continue;const q=p.pts,n=q.length;
  for(const[P,Q,cut,i]of[[q[0],q[1],p.x0,0],[q[n-1],q[n-2],p.x1,n-2]]){if(cut)continue;const l=Math.hypot(P[0]-Q[0],P[1]-Q[1]);if(l<1e-6)continue;
   let free=true;for(const s of near(P[0]-eps,P[1]-eps,P[0]+eps,P[1]+eps)){const[a,b,o]=segs[s];if(o===p&&((a===P&&b===Q)||(a===Q&&b===P)))continue;if(pd(P,a,b)<eps){free=false;break}}
   if(free)ends.push({P,d:[(P[0]-Q[0])/l,(P[1]-Q[1])/l],p})}}
 const cand=[],EG=new Map();ends.forEach((e,i)=>{const k=Math.floor(e.P[0]/lim)*100003+Math.floor(e.P[1]/lim);let c=EG.get(k);if(!c)EG.set(k,c=[]);c.push(i)});
 const hit=(P,d,a,b)=>{const ex=b[0]-a[0],ey=b[1]-a[1],D=d[0]*ey-d[1]*ex;if(Math.abs(D)<1e-9)return null;const cx=a[0]-P[0],cy=a[1]-P[1],t=(cx*ey-cy*ex)/D,u=(cx*d[1]-cy*d[0])/D;return[t,u]};
 ends.forEach((e,i)=>{const{P,d}=e,ci=Math.floor(P[0]/lim),cj=Math.floor(P[1]/lim);
  for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)for(const j of EG.get((ci+a)*100003+cj+b)||[]){if(j<=i)continue;const f=ends[j],x=f.P[0]-P[0],y=f.P[1]-P[1],g=Math.hypot(x,y);if(g>lim+1e-6||g<1e-6)continue;
   const c1=(x*d[0]+y*d[1])/g,c2=-(x*f.d[0]+y*f.d[1])/g;if(c1>.94&&c2>.94){cand.push([g,[P,f.P],i,j]);continue}
   const h=hit(P,d,f.P,[f.P[0]+f.d[0],f.P[1]+f.d[1]]);if(h&&h[0]>=-1e-6&&h[1]>=-1e-6&&h[0]<=lim&&h[1]<=lim){const X=[P[0]+d[0]*h[0],P[1]+d[1]*h[0]];cand.push([(h[0]+h[1])*.75,[P,X,f.P],i,j])}}
  let bt=lim+1e-6,X=null,w=null;for(const s of near(P[0],P[1],P[0]+d[0]*lim,P[1]+d[1]*lim)){const[a,b,o]=segs[s];const h=hit(P,d,a,b);if(!h||h[0]<eps||h[0]>=bt||h[1]<-1e-6||h[1]>1+1e-6)continue;bt=h[0];X=o?[P[0]+d[0]*h[0],P[1]+d[1]*h[0]]:null;w=segs[s][3]}
  if(X)cand.push([bt,[P,X],i,-1,w])});
 cand.sort((a,b)=>a[0]-b[0]);const used=new Set(),out=[];
 for(const[,b0,i,j,w]of cand){const pa=ends[i].p,pb=j>=0?ends[j].p:w;if(used.has(i)||(j>=0&&used.has(j))||(j<0&&root(pa)===root(pb)))continue;const b=b0.filter((q,k)=>!k||Math.hypot(q[0]-b0[k-1][0],q[1]-b0[k-1][1])>1e-6);if(b.length<2)continue;let ok=true;
  for(let k=1;k<b.length&&ok;k++){const A=b[k-1],B=b[k],iv=segIv(A,B,clip);if(iv.length!==1||iv[0][1]-iv[0][0]<1-1e-6){ok=false;break}for(const s of near(Math.min(A[0],B[0]),Math.min(A[1],B[1]),Math.max(A[0],B[0]),Math.max(A[1],B[1])))if(segX(A,B,segs[s][0],segs[s][1])){ok=false;break}}
  if(!ok)continue;used.add(i);if(j>=0)used.add(j);up.set(root(pa),root(pb));for(let k=1;k<b.length;k++)put(b[k-1],b[k],L[0],pa);out.push({pts:b,closed:false,layer:'pattern',st:[]})}
 GAPN+=out.length;return out}
function build(){if(!(S.size<=40))S.size=40;const[W,H]=dims(),shape=shapePoly(W,H),warn=[],pieces=[],SL=S.stitch,GP=S.gap,P=PAT[S.pattern],amin=Math.max(1,.5*Math.hypot(W,H)/(P.id==='seigaiha'?30:150)),LN=asLines();let a=Math.max(S.size,amin);if(S.size<amin)warn.push(`Rutestørrelsen er satt til minst ${fmt(amin,1)} mm for dette formatet, ellers blir mønsteret for tett til å sy`);let dropped=0;
 const nF=+S.frameLines;
 GAPN=0;const JN=nF>0&&S.joinFrame,JE=JN&&P.kind!=='loop'&&P.kind!=='st';let JF=null,JFseg=null,JFbp=null;
 const FP=[],FC=nF>1?S.frameCorner:'sep';for(let k=0;k<nF;k++){const f=inset(shape,S.margin+k*S.frameSpacing);if(!f){warn.push('Rammelinje '+(k+1)+' får ikke plass i formen.');continue}FP.push(f)}
 const FH=FP.filter(f=>f.hole).map(f=>f.hole);
 if(JE&&LN&&FC!=='spiral'&&FP.length===nF)JF=FP.pop();
 const corn=P0=>{const n=P0.length,o=[];for(let i=0;i<n;i++){const p=P0[(i-1+n)%n],v=P0[i],q=P0[(i+1)%n];let d=Math.abs(Math.atan2(q[1]-v[1],q[0]-v[0])-Math.atan2(v[1]-p[1],v[0]-p[0]));if(d>Math.PI)d=2*Math.PI-d;if(d>25*D2R)o.push(i)}return o};
 if(FC==='spiral'&&FP.length>1){const i0=(corn(FP[0])[0])||0,path=[];const dd=Math.max(2,S.frameSpacing);FP.forEach(f=>{const n=f.length,lp=[];for(let j=0;j<=n;j++)lp.push(f[(i0+j)%n]);const c=cumLen(lp),L=c.at(-1),seg=sub(lp,c,0,Math.max(0,L-dd));for(const q of seg)path.push(q)});
  const r=LN?null:fitOpen(path,GP/2,GP/2);pieces.push({pts:path,closed:false,layer:'frame',st:r?r.st:[]})}
 else{for(const f of FP)pieces.push({pts:f,closed:true,layer:'frame',st:LN?[]:fitLoop(f,S.cornerMode)});
  if(FC==='diag'&&FP.length>1){const cs=corn(FP[0]),e=Math.max(GP/2,S.nodeDist*1.5);const nv=(P,q)=>P.reduce((b,v)=>Math.hypot(v[0]-q[0],v[1]-q[1])<Math.hypot(b[0]-q[0],b[1]-q[1])?v:b,P[0]);const F0=FP[0],sgF=sArea(F0)>0?1:-1,cvx=i=>{const n=F0.length,a=F0[(i-1+n)%n],b=F0[i],c=F0[(i+1)%n];return((b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]))*sgF>0};for(let k=0;k<FP.length-1;k++)for(const i of cs.filter(cvx)){const q0=nv(FP[k],FP[0][i]),seg=[q0,nv(FP[k+1],q0)];if(Math.hypot(seg[1][0]-q0[0],seg[1][1]-q0[1])<.5)continue;if(LN){pieces.push({pts:seg,closed:false,layer:'frame',st:[]});continue}const r=fitOpen(seg,e,e);if(r)pieces.push({pts:seg,closed:false,layer:'frame',st:r.st})}}}
 for(const f of FH)pieces.push({pts:f,closed:true,layer:'frame',st:LN?[]:fitLoop(f,S.cornerMode)});
 const clip=inset(shape,nF?S.margin+(nF-1)*S.frameSpacing+(JN?(LN?0:Math.max(S.nodeDist,GP/2)):S.framePad):S.margin);
 if(!clip){warn.push('Mønsterflaten forsvinner – gjør marg eller ramme mindre.');return finish({W,H,shape,clip,pieces,warn,dropped})}
 const C=prep(clip),RJ=Math.max(S.size,Math.min(W,H)/10)*S.jitter/100*.45*1.2,RK=1/Math.min(1,Math.max(.05,S.stretch/100));let R=(.5*Math.hypot(W,H)+2*a+Math.hypot(S.offX,S.offY)+RJ)*RK;
 if(!asLines()&&P.kind!=='st'&&a<(SL+GP)*.8)warn.push(`Rutestørrelsen (${fmt(a,1)} mm) er mindre enn ett sting med mellomrom – gjør den større eller stingene kortere`);
 if(P.kind==='loop'){const T=mkT(W,H),jj=T.J?Math.min(2,S.jitter/100):0,k0=JN?1:0,dd0=JN?a:0,AE=jj?T.A*.5:0,SDF=C.nc?sdfField(clip):null,minP=3*(LN?2:SL+GP);let dd=dd0,stp=a;
 for(let k=k0;k<500;k++){if(k>k0){dd+=stp*(jj?Math.max(.35,1+Math.min(jj,1.6)*.6*(2*rnd(S,21,k,0)-1)):1);stp*=S.v1/100;if(stp<1)break}
  let L=SDF&&dd>1e-9?sdfLoops(SDF,dd):SDF?[clip].concat(clip.hole?[clip.hole]:[]):(()=>{const p=inset(clip,dd);return p?[p]:[]})();L=L.filter(p=>perim(p)>=minP);if(!L.length)break;
  for(let p of L){if(AE>0){const w=Math.min(1,(dd-dd0)/(3*AE))*(.5+.3*Math.max(0,jj-1));if(w>0){const q=densify(p.concat([p[0]]),Math.max(.8,a/3));q.pop();p=q.map(v=>{const d=T.dw(v);return[v[0]+d[0]*w,v[1]+d[1]*w]})}}
   pieces.push({pts:p,closed:true,layer:'pattern',st:LN?[]:fitLoop(p,S.cornerMode),ring:k})}}}
 else if(P.kind==='st'){const T=mkT(W,H),map=new Map(),ins=CG()?0:Math.min(S.hitoInset,a*.3);
  P.gen(a,R,S,(key,p0,p1)=>{let A=T(p0),B=T(p1);const dx=B[0]-A[0],dy=B[1]-A[1],l=Math.hypot(dx,dy);A=[A[0]+dx/l*ins,A[1]+dy/l*ins];B=[B[0]-dx/l*ins,B[1]-dy/l*ins];
   let segs;if(inside(C,A)&&inside(C,B))segs=[[A,B]];else{segs=clipLine([A,B],C).map(r=>[r.pts[0],r.pts.at(-1)]).filter(([u,v])=>Math.hypot(v[0]-u[0],v[1]-u[1])>=(LN?.5:Math.max(S.minStitch,1)))}if(!segs.length)return;let pc=map.get(key);if(!pc)map.set(key,pc={pts:null,closed:false,layer:'pattern',st:[],fixed:true,lk:key});for(const sg of segs)pc.st.push(sg)},S.pattern);
  for(const pc of map.values()){if(CG()){for(const s of pc.st)pieces.push({pts:s,closed:false,layer:'pattern',st:[],lk:pc.lk});continue}pc.pts=pc.st.flat();pieces.push(pc)}}
 else{const T=mkT(W,H),bx=C.bb,E=[],seen=new Set();let over=false,a0=a;
  for(let g=0;g<8;g++){E.length=0;seen.clear();over=false;R=(.5*Math.hypot(W,H)+2*a+Math.hypot(S.offX,S.offY)+RJ)*RK;const rk=p=>Math.round(p[0]*1000)+','+Math.round(p[1]*1000);
  P.gen(a,R,S,pts=>{if(over)return;const q=(T.J?densify(pts,a/3):pts).map(T);let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const p of q){if(p[0]<x0)x0=p[0];if(p[0]>x1)x1=p[0];if(p[1]<y0)y0=p[1];if(p[1]>y1)y1=p[1]}
   if(x1<bx[0]-1||x0>bx[2]+1||y1<bx[1]-1||y0>bx[3]+1)return;const k=[rk(q[0]),rk(q[q.length-1])].sort().join('|')+(q.length>2?'|'+[rk(q[q.length>>1]),rk(q[q.length-1-(q.length>>1)])].sort().join('|'):'');if(seen.has(k))return;seen.add(k);if(pts.o)q.o=1;if(pts.arm!=null)q.arm=pts.arm;E.push(q);if(E.length>250000)over=true});
  if(!over)break;a*=1.4}
  if(a>a0+1e-9)warn.push(`Mønsteret ble for tett – rutestørrelsen er satt til ${fmt(a,1)} mm`);
  for(const q of E)q.lk=q.arm!=null?'arm'+q.arm:lineInfo(q);const E2=tSplit(P.x?xSplit(E):E,.05),nk=p=>Math.round(p[0]*20)+','+Math.round(p[1]*20),dirs=new Map();
  const addDir=(k,x,y)=>{const l=Math.hypot(x,y);if(!l)return;let D=dirs.get(k);if(!D)dirs.set(k,D=[]);D.push([x/l,y/l])};
  for(const q of E2){const n=q.length;addDir(nk(q[0]),q[1][0]-q[0][0],q[1][1]-q[0][1]);addDir(nk(q[n-1]),q[n-2][0]-q[n-1][0],q[n-2][1]-q[n-1][1])}
  const memo=new Map(),nodeE=k=>{if(memo.has(k))return memo.get(k);const D=dirs.get(k)||[];let e=GP/2;
   if(D.length>1){let m=Math.PI;for(let i=0;i<D.length;i++)for(let j=i+1;j<D.length;j++)m=Math.min(m,Math.acos(Math.max(-1,Math.min(1,D[i][0]*D[j][0]+D[i][1]*D[j][1]))));e=Math.min(Math.max(GP/2,S.nodeDist/(2*Math.sin(Math.max(m,.05)/2))),Math.max(GP/2,(SL+GP)*.6))}
   memo.set(k,e);return e};
  const parts=[];for(const q of E2)for(const pc of clipLine(q,C))if(plen(pc.pts)>.05)parts.push({pts:pc.pts,layer:'pattern',o0:pc.n0,o1:pc.n1,q});
  if(JF){const FE=[];for(const L of[clip].concat(clip.hole?[clip.hole]:[]))for(let i=0;i<L.length;i++)FE.push([L[i],L[(i+1)%L.length]]);const nr=p=>{for(const e of FE)if(pd(p,e[0],e[1])<.6)return true;return false};
   for(let i=parts.length-1;i>=0;i--){const q=parts[i].pts;if(!nr(q[0])||!nr(q.at(-1)))continue;let all=true;for(let j=1;j<q.length&&all;j++)if(!nr(q[j])||!nr([(q[j][0]+q[j-1][0])/2,(q[j][1]+q[j-1][1])/2]))all=false;if(all)parts.splice(i,1)}}
  if(JF){const bp=[];for(const x of parts){if(!x.o0)bp.push(x.pts[0]);if(!x.o1)bp.push(x.pts.at(-1))}const segs=splitLoop(JF,bp,!LN);if(LN)for(const seg of segs)parts.push({pts:seg,layer:'pattern',o0:true,o1:true,fr:true});else{JFseg=segs;JFbp=bp}
   dirs.clear();for(const x of parts.concat(JFseg?JFseg.map(q=>({pts:q})):[])){const q=x.pts,n=q.length;addDir(nk(q[0]),q[1][0]-q[0][0],q[1][1]-q[0][1]);addDir(nk(q[n-1]),q[n-2][0]-q[n-1][0],q[n-2][1]-q[n-1][1])}}
  const be=[],bg=new Map(),cs=2.5;for(const x of parts){const q=x.pts,n=q.length;if(!x.o0)be.push([q[0],[q[1][0]-q[0][0],q[1][1]-q[0][1]]]);if(!x.o1)be.push([q[n-1],[q[n-2][0]-q[n-1][0],q[n-2][1]-q[n-1][1]]])}
  be.forEach((b,i)=>{const k=Math.floor(b[0][0]/cs)*100003+Math.floor(b[0][1]/cs);let L=bg.get(k);if(!L)bg.set(k,L=[]);L.push(i)});
  const bE0=JN&&!LN?0:GP/2,bEnd=pt=>{const D=[],ci=Math.floor(pt[0]/cs),cj=Math.floor(pt[1]/cs);for(let i=ci-1;i<=ci+1;i++)for(let j=cj-1;j<=cj+1;j++){const L=bg.get(i*100003+j);if(L)for(const k of L){const b=be[k];if(Math.hypot(b[0][0]-pt[0],b[0][1]-pt[1])<2)D.push(b[1])}}
   if(D.length<2)return bE0;let m=Math.PI;for(let i=0;i<D.length;i++)for(let j=i+1;j<D.length;j++){const a=D[i],b=D[j],la=Math.hypot(...a),lb=Math.hypot(...b);m=Math.min(m,Math.acos(Math.max(-1,Math.min(1,(a[0]*b[0]+a[1]*b[1])/(la*lb||1)))))}
   return Math.min(Math.max(GP/2,S.nodeDist/(2*Math.sin(Math.max(m,.05)/2))),Math.max(GP/2,(SL+GP)*.6))};
  for(const x of parts){if(LN){pieces.push({pts:x.pts,closed:false,layer:x.layer,st:[],fr:x.fr,lk:x.q&&x.q.lk,x0:!x.o0,x1:!x.o1});continue}
   const sv=[S.stitch,S.gap],fk=P.id==='textfill'&&S.tfStitch!==100&&x.q&&x.q.lk&&!x.q.lk.o?S.tfStitch/100:0;if(fk){S.stitch=sv[0]*fk;S.gap=sv[1]*fk}const r=fitOpen(x.pts,x.o0||JF?nodeE(nk(x.pts[0])):bEnd(x.pts[0]),x.o1||JF?nodeE(nk(x.pts.at(-1))):bEnd(x.pts.at(-1)));S.stitch=sv[0];S.gap=sv[1];if(!r)continue;
   if(r.s<S.minStitch&&!x.fr){dropped+=r.st.length;continue}pieces.push({pts:x.pts,closed:false,layer:x.layer,st:r.st,lk:x.q&&x.q.lk})}}
 {const cp=colorize(pieces).slice();pieces.length=0;for(const x of cp)pieces.push(x)}
 if(LN){const gr=new Map(),out=[];for(const x of pieces){if(x.layer==='pattern'){let L=gr.get(x.c|0);if(!L)gr.set(x.c|0,L=[]);L.push(x)}else out.push(x)}let ret=0;
  for(const[c,L]of[...gr].sort((u,v)=>u[0]-v[0])){if(CG()&&P.kind!=='st'&&P.kind!=='loop')L.push(...closeGaps(L,pieces.filter(x=>x.layer==='pattern'),clip));let o=chainPieces(L);if(isP()&&S.minLift>0){o=minLifts(o);ret+=RETR}for(const x of o){x.c=c;out.push(x)}}RETR=ret;pieces.length=0;for(const x of out)pieces.push(x)}
 let MM=finish({W,H,shape,clip,pieces,warn,dropped});for(let it=0;it<3&&P.id==='textfill'&&!LN&&MM.probs&&MM.probs.length;it++){const pr=MM.probs.slice(),rr=Math.max(1.5,S.nodeDist*1.5);for(const pc of pieces)if(pc.layer==='pattern')pc.st=cutStitches(pc.st,pr,rr).filter(q=>plen(q)>=Math.max(1,S.minStitch));const pk=pieces.filter(pc=>pc.layer!=='pattern'||pc.st.length);pieces.length=0;for(const x of pk)pieces.push(x);MM=finish({W,H,shape,clip,pieces,warn,dropped})}return MM}
/* farger: hver linje får en farge; soner deler linjer og sting der fargen skifter */
function lineInfo(q){const a=q[0],b=q[q.length-1];let dx=b[0]-a[0],dy=b[1]-a[1],cx=0,cy=0;for(const p of q){cx+=p[0];cy+=p[1]}cx/=q.length;cy/=q.length;if(Math.hypot(dx,dy)<1e-6){dx=1;dy=0}
 const th=((Math.atan2(dy,dx)/D2R)%180+180)%180,bin=Math.round(th/2)%90,t=bin*2*D2R;return{th,bin,off:-cx*Math.sin(t)+cy*Math.cos(t),o:q.o?1:0}}
function splitLine(p,f){const pts=p.closed?p.pts.concat([p.pts[0]]):p.pts,o=[];let cur=[pts[0]],c=f(pts[0]);
 for(let i=1;i<pts.length;i++){const A=pts[i-1],B=pts[i],L=Math.hypot(B[0]-A[0],B[1]-A[1]),k=Math.max(1,Math.ceil(L/.8));let ta=0;
  for(let j=1;j<=k;j++){const tb=j/k,cb=f(lerp(A,B,tb));if(cb!==c){let lo=ta,hi=tb;for(let it=0;it<24;it++){const m=(lo+hi)/2;if(f(lerp(A,B,m))===c)lo=m;else hi=m}const Q=lerp(A,B,(lo+hi)/2);cur.push(Q);o.push([c,cur]);cur=[Q];c=cb}ta=tb}
  cur.push(B)}
 o.push([c,cur]);if(o.length===1)return[{...p,c:o[0][0]}];
 if(p.closed&&o[0][0]===o[o.length-1][0]){const l=o.pop();o[0][1]=l[1].concat(o[0][1].slice(1))}
 return o.filter(([,q])=>q.length>1&&plen(q)>.05).map(([c,q])=>({...p,pts:q,closed:false,c}))}
function colorize(pieces,fz){const n=NC();for(const p of pieces)if(p.layer==='pattern')p.c=0;if(n<2)return pieces;
 const P=PAT[S.pattern],isPat=p=>p.layer==='pattern'&&!p.fr,out=[];let mode=fz||S.colorMode;if(mode==='dir'&&P.kind==='loop')mode='alt';
 const desc=p=>{if(p.ring!=null)return['r',p.ring];if(typeof p.lk==='string'){const m=p.lk.match(/^([a-z]+)(-?\d+)$/);return m?[m[1],+m[2]]:[p.lk,0]}if(p.lk)return[p.lk.bin,p.lk.off];return['x',0]};
 const tol=Math.max(.3,S.size*.08),G=new Map(),D=[];
 if(mode==='zone'||mode==='stripe'){const GW=new Map();const[W,H]=dims(),cx=W/2,cy=H/2,b=Math.max(1,fz?Math.max(3,S.size):S.colorBand),t=S.colorAng*D2R,co=Math.cos(t),si=Math.sin(t);
  const f=mode==='zone'?q=>Math.floor(Math.hypot(q[0]-cx,q[1]-cy)/b)%n:q=>((Math.floor(((q[0]-cx)*co+(q[1]-cy)*si)/b+.5)%n)+n)%n;
  for(const p of pieces){if(!isPat(p)){out.push(p);continue}
   const d=desc(p),key=d[0]==='x'?'x'+out.length:d[0]+':'+Math.round(d[1]/tol);let w=GW.get(key);if(!w)GW.set(key,w=new Array(n).fill(0));p._ck=key;const vote=(u,v)=>{w[f(mid(u,v))]+=Math.hypot(v[0]-u[0],v[1]-u[1])+1e-9};
   if(p.st.length){for(const st of p.st)for(let i=1;i<st.length;i++)vote(st[i-1],st[i])}else if(p.pts&&p.pts.length>1){const q=p.closed?p.pts.concat([p.pts[0]]):p.pts;for(let i=1;i<q.length;i++)vote(q[i-1],q[i])}
   out.push(p)}
  for(const p of out)if(p._ck){const w=GW.get(p._ck);let c=0;for(let i=1;i<n;i++)if(w[i]>w[c])c=i;p.c=c;delete p._ck}
  if(!fz&&new Set(out.filter(isPat).map(p=>p.c)).size<2)return colorize(pieces,'alt');return out}
 for(const p of pieces)if(isPat(p)){const d=desc(p);D.push(d);let L=G.get(d[0]);if(!L)G.set(d[0],L=[]);L.push(d[1])}else D.push(null);
 const dk=k=>typeof k==='number'?(((k*2-S.rot)%180)+180)%180:k,keys=[...G.keys()].sort((a,b)=>{const x=dk(a),y=dk(b);return typeof x==='number'&&typeof y==='number'?x-y:String(x)<String(y)?-1:String(x)>String(y)?1:0}),gi=new Map(keys.map((k,i)=>[k,i]));if(mode==='dir'&&keys.length<2)mode='alt';
 const rk=new Map();for(const[g,L]of G){const u=[...new Set(L)].sort((a,b)=>a-b),m=new Map();let r=-1,prev=-1e18;for(const v of u){if(v-prev>tol)r++;m.set(v,r);prev=v}rk.set(g,m)}
 const MX=new Map(),mixC=(g,r)=>{let a=MX.get(g);if(!a)MX.set(g,a=[]);while(a.length<=r){const blk=a.length/n|0,pm=[...Array(n).keys()];for(let j=n-1;j>0;j--){const q=h32(S.colorSeed,g*131+blk+17,j)%(j+1);[pm[j],pm[q]]=[pm[q],pm[j]]}if(a.length&&pm[0]===a[a.length-1])[pm[0],pm[n-1]]=[pm[n-1],pm[0]];a.push(...pm)}return a[r]};
 pieces.forEach((p,i)=>{const d=D[i];if(d){const g=gi.get(d[0]),r=rk.get(d[0]).get(d[1]);p.c=mode==='mix'?mixC(g,r):mode==='part'?(p.lk&&p.lk.o?0:1+r%(n-1)):mode==='dir'?(g+keys.length*(r%Math.ceil(n/keys.length)))%n:mode==='rand'?h32(S.colorSeed,g+7,r+1000)%n:r%n}out.push(p)});
 if(!fz){const pp=out.filter(isPat);if(pp.length&&new Set(pp.map(p=>p.c)).size<2)return colorize(pieces,'zone')}
 return out}
function colorStats(M){const n=NC(),st=Array.from({length:n},()=>({n:0,len:0,lines:0}));for(const p of M.pieces){if(p.layer!=='pattern')continue;const s=st[Math.min(n-1,p.c|0)];if(p.st.length){s.n+=p.st.length;for(const q of p.st)s.len+=plen(q)}else if(p.pts&&p.pts.length>1){s.lines++;s.len+=p.closed?perim(p.pts):plen(p.pts)}}return st}
const thrRule=thread=>`Tråd: ca. ${fmt(thread,1)} m, omtrent ${Math.max(1,Math.ceil(thread/S.skein))} nøste(r) à ${S.skein} m`;
const colThr=(M,i,s,tot)=>`Tråd ${i+1} (${COLS()[i]}): ca. ${fmt((M.thread||0)*s.len/tot,1)} m, ${fmt(s.n,0)} sting`;
function addColorRules(M,rules){M.cstats=null;const n=NC();if(n<2)return;const cs=colorStats(M),C=COLS(),ln=asLines(),tot=cs.reduce((t,s)=>t+s.len,0)||1;M.cstats=cs;
 cs.forEach((s,i)=>{if(!s.n&&!s.lines){rules.push(['warn',`Farge ${i+1} er ikke brukt i mønsteret – velg færre farger eller en annen fordeling`]);return}
  if(ln)rules.push(['ok',`Farge ${i+1} (${C[i]}): ${fmt(s.lines||s.n,0)} linjer, ca. ${fmt(s.len/1000,1)} m`]);else rules.push(['ok',colThr(M,i,s,tot)])});
 const bg=isP()?'#ffffff':S.fabric;C.forEach((h,i)=>{if(contrast(isP()?onPaper(h):h,bg)<1.5)rules.push(['warn',isP()?`Farge ${i+1} skiller seg lite fra papiret – velg en mørkere farge`:`Farge ${i+1} skiller seg lite fra stoffet – velg en mørkere eller lysere farge`])});
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const a=parseInt(C[i].slice(1),16),b=parseInt(C[j].slice(1),16);if(Math.hypot((a>>16)-(b>>16),((a>>8)&255)-((b>>8)&255),(a&255)-(b&255))<40)rules.push(['warn',`Farge ${i+1} og ${j+1} er nesten like`])}
 if(n>4)rules.push(['warn',`Mange farger (${n}) – 2–4 farger gir som regel et roligere sashiko-uttrykk`]);
 if(isD())rules.push(['ok',`${n} farger gir ${n-1} trådskift i maskinen – Ink/Stitch legger inn fargestopp mellom lagene`]);else if(isP())rules.push(['ok',`${n} farger – plotteren stopper for pennebytte mellom lagene`])}
function cutStitches(st,pts,r){const out=[],cs=5,g=new Map();for(const q of pts){const k=Math.floor(q[0]/cs)*100003+Math.floor(q[1]/cs);let L=g.get(k);if(!L)g.set(k,L=[]);L.push(q)}
 for(const s of st){const near=[];let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const p of s){x0=Math.min(x0,p[0]);y0=Math.min(y0,p[1]);x1=Math.max(x1,p[0]);y1=Math.max(y1,p[1])}
  for(let i=Math.floor((x0-r)/cs);i<=Math.floor((x1+r)/cs);i++)for(let j=Math.floor((y0-r)/cs);j<=Math.floor((y1+r)/cs);j++){const L=g.get(i*100003+j);if(L)near.push(...L)}
  if(!near.length){out.push(s);continue}const c=cumLen(s),L=c.at(-1),n=Math.max(2,Math.ceil(L/.1));let run=null;
  const ok=t=>{const[,P]=at(s,c,t);for(const q of near)if(Math.hypot(P[0]-q[0],P[1]-q[1])<r)return false;return true};
  for(let i=0;i<=n;i++){const t=L*i/n,v=ok(t);if(v&&run===null)run=t;if((!v||i===n)&&run!==null){const e=v?t:L*(i-1)/n;if(e-run>=Math.max(S.minStitch,.8))out.push(sub(s,c,run,e));run=null}}}
 return out}
function splitLoop(P,pts,corners){const n=P.length,path=P.concat([P[0]]),c=cumLen(path),L=c[n],pos=[];
 for(const q of pts){let bd=.08,bp=-1;for(let i=0;i<n;i++){const A=path[i],B=path[i+1],dx=B[0]-A[0],dy=B[1]-A[1],l2=dx*dx+dy*dy;let t=l2?((q[0]-A[0])*dx+(q[1]-A[1])*dy)/l2:0;t=Math.max(0,Math.min(1,t));const d=Math.hypot(A[0]+t*dx-q[0],A[1]+t*dy-q[1]);if(d<bd){bd=d;bp=c[i]+t*(c[i+1]-c[i])}}if(bp>=0)pos.push([bp%L,q])}
 if(corners)for(let i=0;i<n;i++){const p=P[(i-1+n)%n],v=P[i],q=P[(i+1)%n];let d=Math.abs(Math.atan2(q[1]-v[1],q[0]-v[0])-Math.atan2(v[1]-p[1],v[0]-p[0]));if(d>Math.PI)d=2*Math.PI-d;if(d>25*D2R)pos.push([c[i],v])}
 if(!pos.length)return[path];pos.sort((x,y)=>x[0]-y[0]);const u=[pos[0]];for(const x of pos)if(x[0]-u.at(-1)[0]>.05)u.push(x);if(u.length>1&&u[0][0]+L-u.at(-1)[0]<=.05)u.pop();
 const out=[];for(let i=0;i<u.length;i++){const[a,A]=u[i],[b0,B]=u[(i+1)%u.length],b=i+1<u.length?b0:b0+L;let seg=b<=L?sub(path,c,a,b):sub(path,c,a,L).concat(sub(path,c,0,b-L).slice(1));if(u.length===1)seg=sub(path,c,a,L).concat(sub(path,c,0,a).slice(1));seg[0]=A;seg[seg.length-1]=B;if(plen(seg)>.05)out.push(seg)}
 return out}
let RETR=0;
function minLifts(pcs){RETR=0;const keep=[],E=[],loops=[];for(const p of pcs){if(p.fixed||p.layer!=='pattern'||!p.pts||p.pts.length<2)keep.push(p);else if(p.closed)loops.push(p);else E.push({pts:p.pts})}
 for(const lp of loops)E.push({pts:lp.pts.concat([lp.pts[0]])});
 if(E.length<2)return pcs;{let L=E.map(e=>e.pts);try{L=tSplit(xSplit(L),.05)}catch(e){}E.length=0;for(const q of L)if(q.length>1&&plen(q)>1e-3)E.push({pts:q})}
 const K=q=>Math.round(q[0]*50)+','+Math.round(q[1]*50),ids=new Map(),pos=[],adj=[];const nid=q=>{const k=K(q);let i=ids.get(k);if(i===undefined){i=pos.length;ids.set(k,i);pos.push(q);adj.push([])}return i};
 for(let e=0;e<E.length;e++){const u=nid(E[e].pts[0]),v=nid(E[e].pts.at(-1));E[e].u=u;E[e].v=v;E[e].len=plen(E[e].pts);adj[u].push(e);adj[v].push(e)}
 const deg=i=>adj[i].length,isOdd=new Uint8Array(pos.length);for(let i=0;i<pos.length;i++)isOdd[i]=deg(i)%2;
 const ml=S.minLift/100,Dmax=ml<=0?0:Math.max(S.size*(.3+3*ml),4+30*ml);const nE0=E.length;
 const dijk=src=>{const dist=new Map([[src,0]]),prev=new Map(),done=new Set(),pq=[[0,src]];while(pq.length){let bi=0;for(let i=1;i<pq.length;i++)if(pq[i][0]<pq[bi][0])bi=i;const[d,v]=pq.splice(bi,1)[0];if(done.has(v))continue;done.add(v);if(v!==src&&isOdd[v])return{v,prev};if(d>Dmax)break;
   for(const e of adj[v]){if(e>=nE0)continue;const w=E[e].u===v?E[e].v:E[e].u,nd=d+E[e].len;if(nd<=Dmax&&nd<(dist.get(w)??1e18)){dist.set(w,nd);prev.set(w,[v,e]);pq.push([nd,w])}}}return null};
 const TOT=E.reduce((t,e)=>t+e.len,0);for(let i=0;i<pos.length;i++){if(!isOdd[i])continue;const r=dijk(i);if(!r)continue;let pl=0;{let v=r.v;while(v!==i){const[pv,e]=r.prev.get(v);pl+=E[e].len;v=pv}}if(RETR+pl>(.05+.95*ml*ml)*TOT)continue;let v=r.v;isOdd[i]=0;isOdd[r.v]=0;while(v!==i){const[pv,e]=r.prev.get(v);const ne=E.length;RETR+=E[e].len;E.push({u:E[e].u,v:E[e].v,pts:E[e].pts,len:E[e].len,dup:true});adj[E[e].u].push(ne);adj[E[e].v].push(ne);v=pv}}
 const free=new Set();for(let i=0;i<pos.length;i++)if(isOdd[i])free.add(i);
 while(free.size>1){const a=free.values().next().value;free.delete(a);let bj=-1,bd=1e18;for(const j of free){const d=(pos[a][0]-pos[j][0])**2+(pos[a][1]-pos[j][1])**2;if(d<bd){bd=d;bj=j}}free.delete(bj);const e=E.length;E.push({u:a,v:bj,virt:true});adj[a].push(e);adj[bj].push(e)}
 const used=new Uint8Array(E.length),ptr=new Int32Array(pos.length),out=[];
 for(let s0=0;s0<pos.length;s0++){let any=false;for(const e of adj[s0])if(!used[e]){any=true;break}if(!any)continue;
  const st=[[s0,-1]],path=[];while(st.length){const[v]=st[st.length-1];while(ptr[v]<adj[v].length&&used[adj[v][ptr[v]]])ptr[v]++;if(ptr[v]<adj[v].length){const e=adj[v][ptr[v]];used[e]=1;const w=E[e].u===v?E[e].v:E[e].u;st.push([w,e])}else path.push(st.pop())}
  path.reverse();const seq=[];for(let i=1;i<path.length;i++)seq.push([path[i-1][0],path[i][0],path[i][1]]);
  let k0=seq.findIndex(x=>E[x[2]].virt);const rot=k0<0?seq:seq.slice(k0+1).concat(seq.slice(0,k0+1));let cur=null;
  for(const[a,b,e]of rot){const ed=E[e];if(ed.virt){if(cur&&cur.length>1)out.push(cur);cur=null;continue}let q=ed.u===a?ed.pts:ed.pts.slice().reverse();if(!cur)cur=q.slice();else cur=cur.concat(q.slice(1))}
  if(cur&&cur.length>1)out.push(cur)}
 return keep.concat(out.map(q=>({pts:q,closed:false,layer:'pattern',st:[]})))}
function chainPieces(pcs){const out=[],open=[];for(const p of pcs){if(p.closed||p.fixed||p.layer!=='pattern')out.push(p);else open.push(p)}
 const K=p=>Math.round(p[0]*50)+','+Math.round(p[1]*50),ends=new Map(),dir=(a,b)=>{const x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y)||1;return[x/l,y/l]};
 open.forEach((pc,i)=>{const p=pc.pts,n=p.length;for(const[e,pt,d]of[[0,p[0],dir(p[0],p[1])],[1,p[n-1],dir(p[n-1],p[n-2])]]){const k=K(pt);let L=ends.get(k);if(!L)ends.set(k,L=[]);L.push({i,e,d})}});
 const link=new Map(),lim=-Math.cos(6*D2R);
 for(const L of ends.values()){if(L.length<2)continue;const pr=[];for(let a=0;a<L.length;a++)for(let b=a+1;b<L.length;b++){if(L[a].i===L[b].i)continue;const dt=L[a].d[0]*L[b].d[0]+L[a].d[1]*L[b].d[1];pr.push([dt<lim?dt-10:dt,L[a],L[b]])}
  pr.sort((x,y)=>x[0]-y[0]);const used=new Set();for(const[,A,B]of pr){const ka=A.i+','+A.e,kb=B.i+','+B.e;if(used.has(ka)||used.has(kb))continue;used.add(ka);used.add(kb);link.set(ka,B);link.set(kb,A)}}
 const seen=new Uint8Array(open.length);
 for(let i=0;i<open.length;i++){if(seen[i])continue;let ci=i,ce=0,g=0,closed=false;
  while(g++<1e6){const l=link.get(ci+','+ce);if(!l)break;if(l.i===i){closed=true;break}ci=l.i;ce=1-l.e}
  if(closed){ci=i;ce=0}const pts=[];let pi=ci,pe=ce;
  while(true){seen[pi]=1;const p=open[pi].pts,seq=pe===0?p:p.slice().reverse();for(let k=pts.length?1:0;k<seq.length;k++)pts.push(seq[k]);const l=link.get(pi+','+(1-pe));if(!l||seen[l.i])break;pi=l.i;pe=l.e}
  out.push({pts:closed?pts.slice(0,-1):pts,closed,layer:'pattern',st:[]})}
 return out}
function finishLines(M){let line=0,nl=0,short=0;const lim=isD()?S.inkLen:1;
 for(const pc of M.pieces){if(pc.fixed){for(const st of pc.st){const l=plen(st);line+=l;nl++;if(l<lim)short++}}else{const l=pc.closed?perim(pc.pts):plen(pc.pts);line+=l;nl++;if(!pc.closed&&l<lim)short++}}
 const rules=[['ok',`${fmt(nl,0)} sammenhengende linjer – ca. ${fmt(line/1000,1)} m`]];
 if(isD()){if(!RW())rules.push([short?'warn':'ok',short===1?`1 kort linjestykke (under ${fmt(lim,1)} mm) – gir få sting og mange hopp`:short?`${short} korte linjestykker (under ${fmt(lim,1)} mm) – gir få sting og mange hopp`:'Ingen svært korte linjestykker']);
  rules.push(['ok',RW()?`Redwork: hver linje sys to ganger, løpesting ${fmt(S.inkLen,1)} mm – ca. ${fmt(line/S.inkLen*2,0)} sting`:`Ink/Stitch setter stingene: løpesting ${fmt(S.inkLen,1)} mm${+S.bean?`, hvert sting sys ${2*S.bean+1} ganger`:''} – ca. ${fmt(line/S.inkLen*(2*S.bean+1),0)} sting og ${fmt(Math.max(0,nl-1),0)} hopp`]);
  if(!['140','200','200x360'].includes(S.format))rules.push(['warn',`${S.format} er ikke en vanlig broderiramme – sjekk at rammen din er stor nok`])}
 else if(isH()){rules.push(['ok','Tegnet mønstermal – overfør linjene til stoffet og sy med sashiko-sting']);rules.push(['ok',thrRule(line*1.1/1000)])}
 else{rules.push(['ok',`${fmt(nl,0)} pennløft${short?` – ${short} svært korte linjer`:''}`]);if(S.minLift>0&&RETR>0)rules.push(['ok',`Ca. ${fmt(RETR/1000,2)} m tegnes to ganger for å spare pennløft`])}
 if(CG()&&PAT[S.pattern].kind!=='st')rules.push(['ok',GAPN?`Små mellomrom lukket: ${fmt(GAPN,0)}`:`Ingen mellomrom under ${fmt(S.closeMax,1)} mm å lukke`]);
 if(M.shape.some(p=>p[0]<-.01||p[1]<-.01||p[0]>M.W+.01||p[1]>M.H+.01))rules.push(['warn','Formen går utenfor lerretet']);
 for(const w of M.warn)rules.push(['warn',w]);
 M.thread=line*1.1/1000;addColorRules(M,rules);return Object.assign(M,{n:nl,line,sum:line,mn:0,mx:0,cr:0,tc:0,probs:[],rules,thread:line*1.1/1000})}

function segX(a,b,c,d){const o=(p,q,r)=>(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]),d1=o(c,d,a),d2=o(c,d,b),d3=o(a,b,c),d4=o(a,b,d),e=1e-9;return((d1>e&&d2<-e)||(d1<-e&&d2>e))&&((d3>e&&d4<-e)||(d3<-e&&d4>e))}
function pd(p,a,b){const dx=b[0]-a[0],dy=b[1]-a[1],l=dx*dx+dy*dy;let t=l?((p[0]-a[0])*dx+(p[1]-a[1])*dy)/l:0;t=Math.max(0,Math.min(1,t));return Math.hypot(a[0]+t*dx-p[0],a[1]+t*dy-p[1])}
function finish(M){if(asLines())return finishLines(M);const P=PAT[S.pattern],hito=P.kind==='st',SL=S.stitch,GP=S.gap;
 /* håndsøm: hvert sting er en rett linje mellom inn- og utstikk */
 let sagN=0,sagMax=0;if(isH())for(const pc of M.pieces){if(pc.st.every(s=>s.length<=2))continue;const out=[];for(const s of pc.st){if(s.length<=2){out.push(s);continue}
  /* del ved skarpe hjørner (stingene møtes i hjørnet), ellers rett korde */
  const cut=[0];for(let i=1;i<s.length-1;i++){const p=s[i-1],v=s[i],q=s[i+1];let d=Math.abs(Math.atan2(q[1]-v[1],q[0]-v[0])-Math.atan2(v[1]-p[1],v[0]-p[0]));if(d>Math.PI)d=2*Math.PI-d;if(d>30*D2R)cut.push(i)}cut.push(s.length-1);
  const parts=[];for(let k=0;k<cut.length-1;k++)parts.push(s.slice(cut[k],cut[k+1]+1));
  if(parts.length>1&&plen(parts.at(-1))<1)parts.pop();if(parts.length>1&&plen(parts[0])<1)parts.shift();
  for(let k=0;k<parts.length;k++)if(parts.length>1&&plen(parts[k])<1){const o=k>0?k-1:k+1;parts[o]=k>0?parts[o].concat(parts[k].slice(1)):parts[k].concat(parts[o].slice(1));parts.splice(k,1);k--}
  const G={};for(const q of parts){const A=q[0],B=q.at(-1);let m=0;for(let i=1;i<q.length-1;i++)m=Math.max(m,pd(q[i],A,B));if(m>.5)sagN++;sagMax=Math.max(sagMax,m);const sg=[A,B];if(parts.length>1)sg.g=G;out.push(sg)}}pc.st=out}
 let n=0,mn=1e9,mx=0,fmn=1e9,fmx=0,line=0,sum=0;
 for(const pc of M.pieces){for(const st of pc.st){const l=plen(st);n++;sum+=l;if(l>mx)mx=l;if(l<mn)mn=l;if(!pc.fixed){if(l>fmx)fmx=l;if(l<fmn)fmn=l}}
  line+=pc.closed?perim(pc.pts):pc.fixed?(pc.st.length?Math.hypot(pc.st.at(-1)[1][0]-pc.st[0][0][0],pc.st.at(-1)[1][1]-pc.st[0][0][1])+plen(pc.st[0]):0):plen(pc.pts)}
 // krysser / berører
 const segs=[];let id=0,lastG=null;for(const pc of M.pieces)for(const st of pc.st){if(st.g&&st.g===lastG)id--;for(let i=0;i<st.length-1;i++)segs.push(st[i],st[i+1],id);id++;lastG=st.g||null}
 const tol=hito?0:Math.min(.4,S.nodeDist*.8),cs=Math.max(3,SL),grid=new Map(),probs=[],seen=new Set();let cr=0,tc=0;
 for(let s=0;s<segs.length;s+=3){const a=segs[s],b=segs[s+1];const i0=Math.floor((Math.min(a[0],b[0])-tol)/cs),i1=Math.floor((Math.max(a[0],b[0])+tol)/cs),j0=Math.floor((Math.min(a[1],b[1])-tol)/cs),j1=Math.floor((Math.max(a[1],b[1])+tol)/cs);
  for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){const k=i*100003+j;let L=grid.get(k);if(!L)grid.set(k,L=[]);L.push(s)}}
 for(const L of grid.values())for(let x=0;x<L.length;x++)for(let y=x+1;y<L.length;y++){const s1=L[x],s2=L[y],i1=segs[s1+2],i2=segs[s2+2];if(i1===i2)continue;
  const a=segs[s1],b=segs[s1+1],c=segs[s2],d=segs[s2+1],key=i1<i2?i1*1e7+i2:i2*1e7+i1;if(seen.has(key))continue;
  if(segX(a,b,c,d)){seen.add(key);cr++;if(probs.length<400)probs.push(mid(a,b));continue}
  if(tol>0){const dd=Math.min(pd(a,c,d),pd(b,c,d),pd(c,a,b),pd(d,a,b));if(dd<tol){seen.add(key);tc++;if(probs.length<400)probs.push([(a[0]+b[0]+c[0]+d[0])/4,(a[1]+b[1]+c[1]+d[1])/4])}}}
 const rules=[],ratio=SL/GP;
 if(hito)rules.push(['ok','Hitomezashi: sting og mellomrom er like lange (1:1), slik teknikken skal være. Rammen følger stinglengden.']);
 else rules.push([ratio>=1.2?'ok':ratio>=1?'warn':'bad',`Sting lengre enn mellomrom – forhold ${fmt(ratio,2)} : 1 (vanlig er 3:2 til 2:1)`]);
 rules.push([cr?'bad':'ok',cr?`${cr} sting krysser hverandre (markert med rødt)`:'Ingen sting krysser hverandre']);
 if(isH()&&sagMax>0)rules.push([sagN?'warn':'ok',sagN?`${sagN} rette sting avviker mer enn 0,5 mm fra buen – bruk kortere sting eller større buer`:`Alle sting er rette og følger buene (største avvik ${fmt(sagMax,2)} mm)`]);
 if(!hito)rules.push([tc?'warn':'ok',tc?`${tc} steder der sting nesten møtes (under ${fmt(tol,2)} mm) – øk «min. avstand i kryss» eller rutestørrelsen`:'Mellomrom i alle kryss og knutepunkt']);
 let fin=0,fall=0,dev=0;for(const pc of M.pieces)if(!pc.fixed)for(const st of pc.st){const l=plen(st);fall++;dev+=Math.abs(Math.log(l/SL));if(Math.abs(l/SL-1)<=.25)fin++}
 const pct=fall?fin/fall*100:100;M.score=fall?(1-pct/100)+.3*dev/fall:0;
 if(fall)rules.push([pct>=85?'ok':'warn',`${fmt(pct,0)} % av stingene er innenfor ±25 % av ${fmt(SL)} mm (alle: ${fmt(fmn)}–${fmt(fmx)} mm)`+(pct<85?' – trykk «Finn rutestørrelse med jevnest sting»':'')]);
 if(M.dropped)rules.push(['warn',`${M.dropped} for korte sting er fjernet`]);
 const thread=line*1.1/1000;M.thread=thread;
 if(S.purpose==='hand'){rules.push([SL>=2&&SL<=6?'ok':'warn',SL>=2&&SL<=6?`Stinglengde ${fmt(SL)} mm passer for håndsøm (vanlig er 3–5 mm)`:`Stinglengde ${fmt(SL)} mm er uvanlig for håndsøm – vanlig er 3–5 mm`]);
  rules.push(['ok',thrRule(thread)])}
 else if(S.purpose==='plotter'){if(asLines()){rules.length=0;rules.push(['ok',`Tegnes som hele linjer – ca. ${fmt(line/1000,1)} m strek`]);if(cr&&hito)rules.push(['bad',`${cr} streker krysser hverandre`])}
  else{const okW=SL>=3*S.penW&&GP>=2*S.penW;rules.push([okW?'ok':'warn',okW?`Strek og mellomrom er godt synlige med ${fmt(S.penW,2)} mm penn`:`Med ${fmt(S.penW,2)} mm penn bør streken være minst ${fmt(3*S.penW,1)} mm og mellomrommet minst ${fmt(2*S.penW,1)} mm, ellers flyter de sammen`]);
   rules.push(['ok',`${fmt(n,0)} streker (pennløft) – ca. ${fmt(sum/1000,1)} m med pennen nede`])}}
 else{rules.push([mx<=12?'ok':'bad',mx<=12?'Alle sting er 12 mm eller kortere (grensen for DST og JEF)':'Noen sting er over 12 mm – for lange for broderisymaskin']);
  rules.push([mn>=1?'ok':'warn',mn>=1?'Ingen sting kortere enn 1 mm':'Noen sting er kortere enn 1 mm – kan gi trådbrudd på maskin']);
  if(!['140','200','200x360'].includes(S.format))rules.push(['warn',`${S.format} er ikke en vanlig broderiramme – sjekk at rammen din er stor nok`])}
 if(M.shape.some(p=>p[0]<-.01||p[1]<-.01||p[0]>M.W+.01||p[1]>M.H+.01))rules.push(['warn','Formen går utenfor lerretet']);
 for(const w of M.warn)rules.push(['warn',w]);
 if(S.purpose==='plotter')for(const r of rules)r[1]=r[1].replace(/stingene/g,'strekene').replace(/^Sting /,'Strek ').replace(/ sting /g,' streker ').replace(/Stinglengde/g,'Streklengde');
 addColorRules(M,rules);Object.assign(M,{n,mn,mx,sum,line,cr,tc,probs,rules});return M}

/* ---------- tegning ---------- */
let M=null;
function stRuns(st){const o=[],lim=2.2*Math.max(S.size,1);let a=st[0][0],b=st[0].at(-1);for(let i=1;i<st.length;i++){const s=st[i];if(Math.hypot(s[0][0]-b[0],s[0][1]-b[1])>lim){o.push([a,b]);a=s[0]}b=s.at(-1)}o.push([a,b]);return o}
function tracePoly(ctx,P){ctx.beginPath();for(const Q of P.hole?[P,P.hole.slice().reverse()]:[P]){Q.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath()}}
function pcCol(p,paper){if(p.layer==='frame')return paper?'#111111':S.frameColor;if(NC()<2)return paper?'#111111':S.thread;const h=COLS()[Math.min(NC()-1,p.c|0)];return paper?onPaper(h):h}
function byCol(list,paper){const m=new Map();for(const p of list){const k=pcCol(p,paper);let L=m.get(k);if(!L)m.set(k,L=[]);L.push(p)}return m}
function renderTo(ctx,k,ox,oy,o){const{W,H}=M;ctx.save();ctx.translate(ox,oy);ctx.scale(k,k);
 if(o.look==='template'){if(!o.clear){ctx.fillStyle='#ffffff';ctx.fillRect(0,0,W,H)}ctx.lineCap='round';ctx.lineJoin='round';
  if(TM()!=='stitches'){const both=TM()==='both';ctx.lineWidth=both?.3:.4;for(const[col,LL]of both?[['#c2c2c2',M.pieces]]:byCol(M.pieces,true)){ctx.strokeStyle=col;ctx.beginPath();
   for(const pc of LL){if(pc.fixed){if(!pc.st.length)continue;if(both){for(const[u,z]of stRuns(pc.st)){ctx.moveTo(u[0],u[1]);ctx.lineTo(z[0],z[1])}}else for(const st of pc.st){ctx.moveTo(st[0][0],st[0][1]);ctx.lineTo(st[1][0],st[1][1])}continue}
    if(!pc.pts||pc.pts.length<2)continue;pc.pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));if(pc.closed)ctx.closePath()}ctx.stroke()}}
  if(S.tmpl!=='lines'){ctx.lineWidth=S.stW;for(const[col,LL]of byCol(M.pieces,true)){ctx.strokeStyle=col;ctx.beginPath();for(const pc of LL)for(const st0 of pc.st){const st=hst(st0);ctx.moveTo(st[0][0],st[0][1]);for(let i=1;i<st.length;i++)ctx.lineTo(st[i][0],st[i][1])}ctx.stroke()}}
  ctx.strokeStyle='#111111';ctx.lineWidth=.25;ctx.beginPath();ctx.moveTo(W/2-4,H/2);ctx.lineTo(W/2+4,H/2);ctx.moveTo(W/2,H/2-4);ctx.lineTo(W/2,H/2+4);ctx.stroke();
  if(o.tiles&&S.tile&&isH()){const T=tileLayout(W,H);if(T.n>1||!T.full){ctx.save();ctx.beginPath();ctx.rect(0,0,W,H);ctx.clip();ctx.fillStyle='rgba(40,110,200,.07)';
   for(const t of T.tiles)for(const u of T.tiles){if(u===t||(u.r<t.r)||(u.r===t.r&&u.c<=t.c))continue;const x0=Math.max(t.x,u.x),y0=Math.max(t.y,u.y),x1=Math.min(t.x+T.pw,u.x+T.pw),y1=Math.min(t.y+T.ph,u.y+T.ph);if(x1>x0&&y1>y0)ctx.fillRect(x0,y0,x1-x0,y1-y0)}
   ctx.setLineDash([3,2]);ctx.strokeStyle='rgba(40,110,200,.8)';ctx.lineWidth=.4;ctx.fillStyle='rgba(40,110,200,.95)';ctx.font='5px sans-serif';
   for(const t of T.tiles){ctx.strokeRect(t.x,t.y,T.pw,T.ph);ctx.fillText(`${X('ark')[0].toUpperCase()+X('ark').slice(1)} ${t.r*T.cols+t.c+1} ${X('av')} ${T.n}`,Math.max(t.x,0)+3,Math.max(t.y,0)+7)}ctx.setLineDash([]);ctx.restore()}}
  if(o.dirs&&M.dirs)drawDirs(ctx,o,k);
 if(o.probs&&M.probs.length){ctx.strokeStyle='#ff3b1f';ctx.lineWidth=.5;for(const p of M.probs){ctx.beginPath();ctx.arc(p[0],p[1],1.6,0,7);ctx.stroke()}}
  ctx.restore();return}
 if(o.clear){}else if(o.look==='fabric'){ctx.fillStyle='#ebe5d8';ctx.fillRect(0,0,W,H);tracePoly(ctx,M.shape);ctx.fillStyle=S.fabric;ctx.fill()}
 else if(o.look==='paper'){ctx.fillStyle='#ffffff';ctx.fillRect(0,0,W,H)}
 if(o.guides){ctx.strokeStyle='rgba(200,55,30,.6)';ctx.lineWidth=.15;ctx.beginPath();for(const pc of M.pieces){if(!pc.pts||pc.fixed)continue;pc.pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));if(pc.closed)ctx.closePath()}ctx.stroke()}
 const paper=o.look==='paper'||o.look==='white',ln=asLines();ctx.lineCap=isD()&&!paper&&ln?'butt':'round';ctx.lineJoin='round';
 for(const L of['pattern','frame']){ctx.lineWidth=isH()?S.stW:paper?(isP()?S.penW:Math.max(.35,S.threadW*.6)):S.threadW*(isD()?(RW()?1.2:+S.bean===5?1.8:+S.bean===3?1.45:1):1);for(const[col,LL]of byCol(M.pieces.filter(p=>p.layer===L),paper)){ctx.strokeStyle=col;ctx.beginPath();
  for(const pc of LL){if(ln&&!pc.fixed&&isD()&&!paper&&pc.pts&&pc.pts.length>1){const q=pc.closed?pc.pts.concat([pc.pts[0]]):pc.pts,c=cumLen(q),Lq=c.at(-1),n=Math.max(1,Math.ceil(Lq/Math.max(.5,S.inkLen||2.5)-1e-9)),gp=Math.min(.22,Lq/n*.12);for(let i=0;i<n;i++){const t0=Lq*i/n+gp,t1=Lq*(i+1)/n-gp;if(t1<=t0)continue;const s=sub(q,c,t0,t1);s.forEach((p,j)=>j?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]))}continue}
   if(ln&&!pc.fixed){if(isP()&&S.plotPct<100){for(const q of pDash(pc.pts,pc.closed))q.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));continue}pc.pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));if(pc.closed)ctx.closePath();continue}
   for(const st0 of pc.st){const st=hst(st0);ctx.moveTo(st[0][0],st[0][1]);for(let i=1;i<st.length;i++)ctx.lineTo(st[i][0],st[i][1])}}ctx.stroke()}}
 if(o.order&&M.ordered){ctx.setLineDash([1.2,1]);ctx.strokeStyle='#e0442a';ctx.lineWidth=.35;ctx.beginPath();let c=null;for(const p of M.ordered){const a=startOf(p);if(c){ctx.moveTo(c[0],c[1]);ctx.lineTo(a[0],a[1])}c=endOf(p)}ctx.stroke();ctx.setLineDash([]);const f=startOf(M.ordered[0]);ctx.fillStyle='#2fbf71';ctx.beginPath();ctx.arc(f[0],f[1],2,0,7);ctx.fill()}
 if(o.dirs&&M.dirs)drawDirs(ctx,o,k);
 if(o.probs&&M.probs.length){ctx.strokeStyle='#ff3b1f';ctx.lineWidth=.5;for(const p of M.probs){ctx.beginPath();ctx.arc(p[0],p[1],1.6,0,7);ctx.stroke()}}
 ctx.restore()}

const Z={z:1,px:0,py:0};let p5on=false,cvEl=null,plainCtx=null;
function view(){const st=$('#stage'),w=st.clientWidth,h=st.clientHeight,k0=Math.min((w-24)/M.W,(h-24)/M.H),k=k0*Z.z;return{k,ox:(w-M.W*k)/2+Z.px,oy:(h-M.H*k)/2+Z.py,w,h}}
function paint(){if(!M)return;if(p5on){window.redraw();return}if(!plainCtx)return;const v=view(),d=devicePixelRatio||1;plainCtx.setTransform(d,0,0,d,0,0);plainCtx.clearRect(0,0,v.w,v.h);renderTo(plainCtx,v.k,v.ox,v.oy,{look:look(),guides:S.guides,probs:S.problems&&!asLines(),order:S.showOrder&&!isH(),dirs:S.sewDir&&isH(),tiles:true})}
const wide=matchMedia('(min-width:960px)');
function placeRules(){const dh=$('#draghint'),lf=$('.left');if(dh){if(wide.matches){if(dh.parentElement!==lf)$('#sewdir').after(dh)}else if(dh.parentElement===lf)lf.after(dh)}const r=$('#rulebox');if(wide.matches){if(r.parentElement!==$('.left'))$('.left').appendChild(r)}else if(r.previousElementSibling!==$('#panel'))$('#panel').after(r)}
wide.addEventListener('change',()=>{placeRules();sizeStage();paint()});
function sizeStage(){const st=$('#stage'),[W,H]=dims(),w=st.clientWidth,mob=!wide.matches,h=Math.round(mob?Math.min(Math.max(200,innerHeight*.36),w*H/W+16):Math.min(Math.max(280,innerHeight*.74),Math.max(280,w*H/W+24)));st.style.height=h+'px';
 if(p5on)window.resizeCanvas(w,h);else if(cvEl){const d=devicePixelRatio||1;cvEl.width=w*d;cvEl.height=h*d;cvEl.style.width=w+'px';cvEl.style.height=h+'px'}}
function initCanvas(){if(window.p5){window.setup=()=>{const st=$('#stage');const c=createCanvas(st.clientWidth,st.clientHeight);c.parent(st);pixelDensity(Math.min(2,displayDensity()));noLoop();cvEl=c.elt;p5on=true;bindPan();sizeStage();regen()};
  window.draw=()=>{clear();if(!M)return;const v=view();try{renderTo(drawingContext,v.k,v.ox,v.oy,{look:look(),guides:S.guides,probs:S.problems&&!asLines(),order:S.showOrder&&!isH(),dirs:S.sewDir&&isH(),tiles:true})}catch(err){console.error(err)}};
  window.windowResized=()=>{sizeStage();paint()}}
 else{cvEl=document.createElement('canvas');$('#stage').appendChild(cvEl);plainCtx=cvEl.getContext('2d');bindPan();addEventListener('resize',()=>{sizeStage();paint()});sizeStage();regen()}}
function bindPan(){const P=new Map();let dr=null;cvEl.style.touchAction='none';cvEl.style.cursor='grab';
 const syncOff=()=>{const pn=$('#panel');for(const k of['offX','offY'])pn.querySelectorAll(`[data-k="${k}"]`).forEach(o=>{o.value=Math.round(S[k]*2)/2})};
 cvEl.addEventListener('pointerdown',e=>{P.set(e.pointerId,[e.clientX,e.clientY]);cvEl.setPointerCapture(e.pointerId);
  const pan=P.size>1||e.shiftKey||e.button===1||e.button===2;if(pan&&Z.z<=1&&P.size<2){dr=null;return}
  dr=pan?{m:'pan',x:e.clientX,y:e.clientY,px:Z.px,py:Z.py}:{m:'move',x:e.clientX,y:e.clientY,ox:S.offX,oy:S.offY};if(dr.m==='move')cvEl.style.cursor='grabbing';e.preventDefault()});
 cvEl.addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;P.set(e.pointerId,[e.clientX,e.clientY]);if(!dr)return;
  if(P.size>1&&dr.m==='move'){dr={m:'pan',x:e.clientX,y:e.clientY,px:Z.px,py:Z.py}}
  if(dr.m==='pan'){if(Z.z<=1)return;Z.px=dr.px+e.clientX-dr.x;Z.py=dr.py+e.clientY-dr.y;paint();return}
  const k=view().k,[W,H]=dims(),lim=Math.max(W,H)/2;S.offX=Math.max(-lim,Math.min(lim,Math.round((dr.ox+(e.clientX-dr.x)/k)*2)/2));S.offY=Math.max(-lim,Math.min(lim,Math.round((dr.oy+(e.clientY-dr.y)/k)*2)/2));syncOff();changed()});
 const end=e=>{P.delete(e.pointerId);if(!P.size){dr=null;cvEl.style.cursor='grab'}};cvEl.addEventListener('pointerup',end);cvEl.addEventListener('pointercancel',end);cvEl.addEventListener('contextmenu',e=>e.preventDefault());
 cvEl.addEventListener('wheel',e=>{if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();zoom(e.deltaY<0?1.25:.8)},{passive:false})}
function zoom(f){const z=Math.max(1,Math.min(12,Z.z*f));f=z/Z.z;Z.z=z;Z.px*=f;Z.py*=f;if(z===1){Z.px=0;Z.py=0}paint()}

/* ---------- regelsjekk og status ---------- */
let otm=0;
function orderInfo(){if(!M||isH())return;const L=M,[a,b]=layers(),raw=L.pieces.filter(p=>p.st.length||(!p.fixed&&p.pts&&p.pts.length>1)),all=a.concat(b);if(L!==M)return;
 M.ordered=all;const t1=travel(all),t0=travel(raw),jumps=all.reduce((n,p)=>n+(p.fixed?p.st.length:1),0)-1;
 const li=document.createElement('li');li.className='ok';li.innerHTML='<i></i><span></span>';li.lastChild.textContent=tr(RW()?jumps?`Redwork: ${fmt(jumps+1,0)} strenger, ${fmt(jumps,0)} hopp, ${fmt(t1/1000,2)} m hoppstrekning`:'Redwork: alt sys i én sammenhengende streng, uten hopp':`Rekkefølge${S.optimize?' optimalisert':''}: ${fmt(jumps,0)} ${isP()?'pennløft':'hopp'}, ${fmt(t1/1000,2)} m ${isP()?'luftstrekning':'hoppstrekning'}`+(S.optimize?` (uten optimalisering ${fmt(t0/1000,2)} m)`:''));$('#rules').appendChild(li);if(S.showOrder)paint()}
let busy=false,lastRun=0,pend=false;
function regen(){const t=performance.now();let N;try{N=build()}catch(err){console.error(err);msg('Noe gikk galt med disse innstillingene ('+(err&&err.message||err)+'). Bruk «Angre» eller endre en verdi.');return}M=N;lastRun=performance.now();clearTimeout(otm);otm=setTimeout(()=>{try{if(isH()){sewSettle();showRules();if(S.sewDir){M.dirs=sewDirs();dirBox();paint()}}else orderInfo()}catch(e){console.error(e)}},isH()?150:400);
 showRules();paint()}
function showStats(){$('#stats').textContent=tr(isH()&&!asLines()?`${fmt(M.n,0)} sting · tråd ca. ${fmt(M.thread,1)} m`:`${fmt(M.n,0)} linjer · ${fmt(M.line/1000,1)} m`)}
function showRules(){showStats();$('#rules').innerHTML=M.rules.map(([c,t])=>`<li class="${c}"><i></i><span>${esc(tr(t))}</span></li>`).join('');
 renderSewTips();
 showStats()}
let tm=0,hist=[],hi=-1,htm=0;
function changed(){linkEdited();clearTimeout(tm);const since=performance.now()-lastRun;tm=setTimeout(()=>{requestAnimationFrame(()=>{regen()})},since>150?0:60);try{localStorage.setItem('sashiko-gen-v1',JSON.stringify(S))}catch(e){}clearTimeout(htm);htm=setTimeout(pushHist,400)}
function pushHist(){const s=JSON.stringify(S);if(hist[hi]===s)return;hist=hist.slice(0,hi+1);hist.push(s);if(hist.length>80)hist.shift();hi=hist.length-1}
function restore(s){linkEdited();S={...DEF};merge(JSON.parse(s));renderPanel();sizeStage();regen();try{localStorage.setItem('sashiko-gen-v1',JSON.stringify(S))}catch(e){}}
/* Nedlasting øverst på siden viser meldingen der også, for den vanlige linjen kan være utenfor skjermen. */
let dlTop=false;
function msg(t){$('#msg').textContent=tr(t);if(dlTop)$('#dlmsg').textContent=tr(t)}

/* ---------- delingslenke ----------
   Innstillingene pakkes som bits og skrives med 0-9A-Za-z etter # i adressen. Siden på claude.ai slipper
   bare gjennom 128 tegn etter #, derfor lagres bare det som avviker fra startverdiene under.
   LNK er formatet i lenker som allerede er delt: nye felt legges til SIST, og rekkefølge, startverdier,
   grenser og lister endres aldri (bruk ny versjon, «d2-», om det trengs).
   Rutestørrelse over 20 mm (tillatt opp til 40 fra des. 2026) skrives som fritt tall og leses med grensen 40 i linkRead. */
const PAGE_URL='https://urticadesign.github.io/UrticaOpenSashiko/',LINK_URL=PAGE_URL+'#',LINK_MAX=128;
const LPAT=["asanoha", "kikko", "kagome", "shippo", "seigaiha", "yabane", "higaki", "hishi", "uroko", "koshi", "masu", "yamagata", "tatewaku", "hito", "hitoRnd", "hitoWord", "hitoIso", "sqAsa", "waves", "echo", "truchet", "maze", "spiral", "overlay", "warp", "rosette", "bands", "stars", "laby", "claby", "web", "sayagata", "bishamon", "amime", "matsukawa", "hanabishi", "nowaki", "fundo", "igeta", "kaki", "juji", "komezashi", "ajiro", "inazuma", "nanako", "kakushippo", "futaebishi", "yarai", "tsunagibishi", "hana", "sakura", "kikkoHana", "kawariHana", "koru", "mandala", "voronoi", "flow", "textfill"];
const LNK=[
 ['pattern','e','asanoha',LPAT],['purpose','e','hand',['hand','digital','plotter']],['view','e','template',['template','fabric','paper']],
 ['format','e','200',['140','200','200x360','A5','A4','A3']],['orient','e','p',['p','l']],['shape','e','rect',["rect", "rectWH", "square", "circle", "ellipse", "hex", "oct", "pent", "tri", "diamond", "oval", "poly", "star", "heart", "half", "quarter", "ring", "arch", "drop", "leaf", "cloud", "cross", "custom"]],
 ['frameLines','e','1',['0','1','2','3']],['frameCorner','e','sep',['sep','diag','spiral']],['cornerMode','e','stitch',['stitch','gap']],
 ['tmpl','e','stitches',['stitches','lines']],['ratio','e','2:1',['2:1','3:2']],['spokeMode','e','count',['count','dist']],
 ['colorMode','e','alt',['alt','dir','zone','stripe','mix','rand','part']],['harmony','e','free',['free','compl','split','analog','triad','tetrad','square','mono','grey']],
 ['plotMode','e','stitches',['stitches','lines']],['inkMode','e','B',['A','B']],
 ['joinFrame','b',true],['greyLine','b',true],['rotTogether','b',false],['sashikoRules','b',true],['trim','b',true],['optimize','b',true],['outline','b',false],['colorPages','b',true],
 ['size','n',13.25,0,20,.25],['v1','n',0,-1000,1000,1],['v2','n',0,-1000,1000,1],['v3','n',0,-1000,1000,1],['v4','n',0,-1000,1000,1],['v5','n',0,-1000,1000,1],['v6','n',0,-1000,1000,1],['v7','n',0,-1000,1000,1],['v8','n',0,-1000,1000,1],
 ['count','n',4,1,60,1],['amp','n',4,0,30,.5],['wave','n',40,8,150,1],['phase','n',30,0,180,1],['jitter','n',0,0,500,1],['seed','n',7,1,9999,1],['warpV','n',2,1,2,1],['hitoInset','n',.4,0,1.5,.05],
 ['stretch','n',100,50,200,1],['rot','n',0,0,360,1],['offX','n',0,-210,210,.5],['offY','n',0,-210,210,.5],['webCenter','n',12,2,80,.5],['spokeDist','n',15,5,60,.5],
 ['tfAng','n',0,0,180,1],['tfInset','n',0,0,15,.5],['tfStitch','n',100,50,200,5],['tfJit','n',0,0,100,1],
 ['stitch','n',4,1.5,12,.1],['gap','n',2,.5,8,.1],['nodeDist','n',1,.3,3,.1],['minStitch','n',1.2,.5,4,.1],['stW','n',.6,.2,2,.05],['handJit','n',0,0,100,1],['handSeed','n',1,1,9999,1],['skein','n',20,5,100,5],
 ['inkLen','n',2.5,1,6,.1],['bean','n',1,0,2,1],['penW','n',.35,.1,1.5,.05],['threadW','n',.8,.2,2,.05],['minLift','n',60,0,100,5],['plotPct','n',100,10,100,1],['plotDash','n',6,1,30,.5],
 ['rectW','n',160,10,420,.5],['rectH','n',100,10,420,.5],['polyN','n',7,3,12,1],['starN','n',5,3,12,1],['starInner','n',45,15,90,1],['ringIn','n',50,15,85,1],['archAng','n',180,60,300,1],['scN','n',8,3,16,1],['scDepth','n',25,5,50,1],['crossW','n',36,10,80,1],
 ['ovalEgg','n',0,0,100,1],['heartNotch','n',50,0,100,1],['heartLen','n',50,0,100,1],['heartFull','n',50,0,100,1],['heartRound','n',6,0,100,1],['heartSkew','n',0,-60,60,1],
 ['shapeScale','n',100,30,100,.5],['shapeRot','n',0,0,360,1],['cornerR','n',0,0,110,.5],['margin','n',8,0,40,.5],['frameSpacing','n',4,2,15,.5],['framePad','n',6,0,25,.5],
 ['nColors','n',1,1,6,1],['colorBand','n',15,2,100,.5],['colorAng','n',0,0,180,1],['colorSeed','n',1,1,9999,1],['hSpread','n',100,25,200,1],
 ['hd2','n',0,-180,180,.1],['hd3','n',0,-180,180,.1],['hd4','n',0,-180,180,.1],['hd5','n',0,-180,180,.1],['hd6','n',0,-180,180,.1],['hs2','n',-1,-1,1,.01],['hs3','n',-1,-1,1,.01],['hs4','n',-1,-1,1,.01],['hs5','n',-1,-1,1,.01],['hs6','n',-1,-1,1,.01],
 ['thread','c','#f1ece1'],['fabric','c','#1f2b4d'],['frameColor','c','#f1ece1'],['c2','c','#c8402a'],['c3','c','#7fa7d6'],['c4','c','#d9a93b'],['c5','c','#6e9c6a'],['c6','c','#9b6fb0'],
 ['word','s','sashiko'],['text','s','Sashiko'],
 /* lagt til desember 2026: lenker fra før redwork åpnes uten, akkurat som de ble delt */
 ['redwork','b',false],
 /* lukk små mellomrom */
 ['closeGaps','b',false],['closeMax','n',3,.5,15,.5]];
const L62='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz',lBits=n=>Math.max(1,Math.ceil(Math.log2(n))),lSteps=f=>Math.round((f[4]-f[3])/f[5])+1,lVal=(f,i)=>+(f[3]+i*f[5]).toFixed(4),lNear=(a,b)=>Math.abs(a-b)<1e-9;
const lSum=b=>{let h=2166136261;for(let i=0;i<b.length;i++)h=Math.imul(h^b.charCodeAt(i),16777619);h^=h>>>15;return(h>>>0)%4096};
/* pakk innstillingene s; gir null hvis noe ikke lar seg uttrykke i formatet */
function linkPack(s){let mask='',body='';const n2=(v,n)=>v.toString(2).padStart(n,'0');
 for(const f of LNK){const[k,t,d]=f,v=s[k];if(v===d){mask+='0';continue}mask+='1';
  if(t==='e'){const i=f[3].indexOf(v);if(i<0)return null;body+=n2(i,7)}
  else if(t==='c'){if(!/^#[0-9a-fA-F]{6}$/.test(v))return null;body+=k!=='thread'&&v===s.thread?'1':'0'+n2(parseInt(v.slice(1),16),24)}
  else if(t==='n'){if(!Number.isFinite(v))return null;const i=Math.round((v-f[3])/f[5]);
   if(i>=0&&i<lSteps(f)&&lVal(f,i)===v)body+='0'+n2(i,lBits(lSteps(f)));
   else{const dv=new DataView(new ArrayBuffer(8)),c=Math.round(v*100);if(c/100===v&&Math.abs(c)<131072)body+='10'+n2(c+131072,18);else{dv.setFloat64(0,v);body+='11'+n2(dv.getUint32(0),32)+n2(dv.getUint32(4),32)}}}
  else if(t==='s'){const b=new TextEncoder().encode(v);if(b.length>127)return null;body+=n2(b.length,7);for(const x of b)body+=n2(x,8)}}
 const on=[...mask].flatMap((c,i)=>c==='1'?[i]:[]),list=n2(on.length,6)+on.map(i=>n2(i,7)).join('');
 const bits=(on.length<64&&list.length<8+mask.length?'0'+list:'1'+n2(LNK.length,8)+mask)+body;
 let x=BigInt('0b1'+bits+n2(lSum(bits),12)),o='';while(x>0n){o=L62[Number(x%62n)]+o;x/=62n}return'd1-'+o}
/* les en lenke. Innholdet kommer fra andre: bare kjente felt slipper inn, og hver verdi holdes innenfor grensene i LNK */
function linkRead(h){const m=/^d1-([0-9A-Za-z]{3,125})$/.exec(h);if(!m)return null;let x=0n;for(const c of m[1])x=x*62n+BigInt(L62.indexOf(c));
 const all=x.toString(2).slice(1);if(all.length<13)return null;const b=all.slice(0,-12);if(parseInt(all.slice(-12),2)!==lSum(b))return null;
 let p=0,bad=false;const g=n=>{if(p+n>b.length){bad=true;return 0}const v=parseInt(b.slice(p,p+n),2);p+=n;return v},on=new Set();
 if(g(1)){const n=g(8);if(n>LNK.length)return null;for(let i=0;i<n;i++)if(g(1))on.add(i)}else{const n=g(6);for(let i=0;i<n;i++)on.add(g(7))}
 const o={};for(let i=0;i<LNK.length;i++)o[LNK[i][0]]=LNK[i][2];if([...on].some(i=>i>=LNK.length))return null;
 for(const i of [...on].sort((a,c)=>a-c)){const f=LNK[i],[k,t]=f;
  if(t==='b')o[k]=!f[2];
  else if(t==='e'){const v=f[3][g(7)];if(v===undefined)return null;o[k]=v}
  else if(t==='c')o[k]=g(1)?null:'#'+g(24).toString(16).padStart(6,'0');
  else if(t==='n'){let v;if(!g(1))v=lVal(f,g(lBits(lSteps(f))));else if(!g(1))v=(g(18)-131072)/100;else{const dv=new DataView(new ArrayBuffer(8));dv.setUint32(0,g(32));dv.setUint32(4,g(32));v=dv.getFloat64(0)}
   if(!Number.isFinite(v))return null;o[k]=Math.min(k==='size'?40:f[4],Math.max(f[3],v))}
  else{const n=g(7),u=new Uint8Array(n);for(let j=0;j<n;j++)u[j]=g(8);o[k]=new TextDecoder().decode(u).replace(/[\p{C}\p{Zl}\p{Zp}\ufffd]/gu,'').slice(0,40)}
  if(bad)return null}
 if(bad||p!==b.length)return null;
 for(const f of LNK)if(f[1]==='c'&&o[f[0]]===null)o[f[0]]=o.thread;
 if(!PAT[o.pattern])return null;return o}
/* legg innstillinger fra en lenke inn i S */
function linkApply(o){S={...DEF};merge(o);if(!isD())S.redwork=true;if(!S.sashikoRules||PAT[S.pattern].kind==='st')S.gap=o.gap;const c=PAT[S.pattern].cnt;if(c)S.count=Math.min(c[2],Math.max(c[1],Math.round(S.count)));if(S.purpose!=='hand'&&S.view==='template')S.view='paper'}
/* felt som ikke påvirker designet slik det er nå; tas bare bort når lenken ellers blir for lang */
function linkTrim(){const o={...S},off=(...k)=>k.forEach(x=>{const f=LNK.find(f=>f[0]===x);if(f)o[x]=f[2]}),P=PAT[S.pattern];
 if(!P.word)off('word');if(S.pattern!=='textfill')off('text','tfAng','tfInset','tfStitch','tfJit');
 for(let n=(P.vars||[]).length+1;n<=8;n++)off('v'+n);if(!P.cnt)off('count');if(!P.wave)off('amp','wave','phase');if(S.pattern!=='web')off('webCenter','spokeMode','spokeDist');
 const sh=S.shape,use=(l,...k)=>{if(!l.includes(sh))off(...k)};use(FREE_SH,'rectW','rectH');use(['poly'],'polyN');use(['star'],'starN','starInner');use(['ring','arch'],'ringIn');use(['arch'],'archAng');use(['cloud'],'scN','scDepth');use(['cross'],'crossW');use(['oval'],'ovalEgg');use(['heart'],'heartNotch','heartLen','heartFull','heartRound','heartSkew');use(RND_SH,'cornerR');if(FREE_SH.includes(sh))off('shapeScale');
 for(let n=NC()+1;n<=6;n++)off('c'+n,'hd'+n,'hs'+n);if(NC()<2)off('colorMode','harmony','hSpread','colorBand','colorAng','colorSeed','colorPages');if(S.harmony==='free')for(let n=2;n<=6;n++)off('hd'+n,'hs'+n);
 if(!isH())off('stW','handJit','handSeed','skein');if(!isD())off('inkLen','bean','trim','threadW');if(RW())off('bean');if(!isP())off('penW','minLift','plotPct','plotDash','outline');if(!CG())off('closeGaps','closeMax');return o}
let SHARE='';
function shareLink(){if(S.shape==='custom')return{err:'En form fra din egen SVG-fil får ikke plass i en lenke. Bruk «Lagre innstillinger» og send filen.'};
 for(const o of[{...S},linkTrim()]){if(o.view!=='fabric')o.view='template';if(!isD())o.redwork=false;const h=linkPack(o);const q=h&&linkRead(h);if(q&&LNK.some(f=>q[f[0]]!==o[f[0]]))return{err:'En verdi er utenfor grensene i panelet. Juster den og prøv igjen.'};if(q&&h.length<=LINK_MAX)return{url:LINK_URL+h}}
 return{err:'Designet har for mange innstillinger til en lenke. Bruk «Lagre innstillinger» og send filen.'}}
const shareBox=()=>SHARE?`<label class="row"><span>${tr('Delingslenke')}</span><input type="text" id="sharelink" readonly value="${esc(SHARE)}"></label>`:'';
function shareClear(){if(!SHARE)return;SHARE='';const b=$('#sharebox');if(b)b.innerHTML=''}
async function share(){const r=shareLink();if(r.err){shareClear();shareMsg(r.err);return}
 SHARE=r.url;const b=$('#sharebox');if(b)b.innerHTML=shareBox();const i=$('#sharelink');if(i)i.addEventListener('focus',()=>i.select());
 try{await navigator.clipboard.writeText(r.url);shareMsg('Lenken er kopiert. Lim den inn i en melding eller e-post.')}catch(e){if(i){i.focus();i.select()}shareMsg('Kopier lenken i feltet.')}}
function shareMsg(t){msg(t);const n=$('#sharemsg');if(n)n.textContent=tr(t)}
/* åpne design fra lenken i adressen */
let LFROM='';
function linkEdited(){shareClear();if(LFROM){try{sessionStorage.setItem('sashiko-link',LFROM)}catch(e){}}}
function linkHash(){let h='';try{h=decodeURIComponent(location.hash.slice(1))}catch(e){}return/^d\d+-/.test(h)?h:''}
function linkOpen(h){const o=linkRead(h);if(!o){msg('Lenken er ufullstendig eller laget i en nyere versjon. Be om å få den tilsendt på nytt.');return false}linkApply(o);LFROM=h;return true}
const LINK_OK='Designet er åpnet fra en delingslenke. Trykk «Angre» for å få tilbake ditt eget.';
function linkStart(){const h=linkHash();let seen='';try{seen=sessionStorage.getItem('sashiko-link')||''}catch(e){}if(!h||h===seen)return;pushHist();if(linkOpen(h)){renderPanel();pushHist();setTimeout(()=>msg(LINK_OK),0)}}
addEventListener('hashchange',()=>{const h=linkHash();if(!h||h===LFROM)return;clearTimeout(htm);pushHist();if(linkOpen(h)){Z.z=1;Z.px=Z.py=0;shareClear();renderPanel();sizeStage();regen();pushHist();msg(LINK_OK)}});

/* ---------- kontrollpanel ---------- */
const val=x=>typeof x==='function'?x():x;
const isSq=()=>{const f=FORMATS[S.format];return f[0]===f[1]};
const isH=()=>S.purpose==='hand',isD=()=>S.purpose==='digital',isP=()=>S.purpose==='plotter',asLines=()=>!isH()||S.tmpl==='lines',look=()=>isP()?'paper':isH()?(S.view==='fabric'?'fabric':'template'):(S.view==='paper'?'paper':'fabric');
const MODES=[['hand','Håndsøm','Dette er en mal for å sy for hånd i 1:1, med markeringslinjer med rette sting, syveiledning med nummererte linjer og tips, trådforbruk og regelsjekk for håndsøm.'],['digital','Broderisymaskin','Dette er design med sammenhengende linjer med eget lag per farge og optimalisert syrekkefølge. Ink/Stitch brukes til stingsettingen.'],['plotter','Penplotter','Dette er sammenhengende linjer til penplotter, med eget lag per penn eller farge og optimalisert tegnerekkefølge.']];
const hs=()=>isH()&&S.tmpl!=='lines';const TM=()=>S.tmpl==='lines'?'lines':S.greyLine?'both':'stitches';
const G=[
 ['monster','Mønster',[
  {t:'pat'},
  {t:'note',l:()=>esc(PAT[S.pattern].d)},
  {k:'word',l:'Skriv et ord eller navn (Hitomezashi)',t:'txt',when:()=>PAT[S.pattern].kind==='st'&&S.pattern!=='hitoIso'&&!PAT[S.pattern].noWord},
  {k:'text',l:'Tekst eller initialer',t:'txt',when:()=>S.pattern==='textfill'},
  {k:'size',l:()=>PAT[S.pattern].sl||(PAT[S.pattern].kind==='st'?'Rutestørrelse (= sting og mellomrom)':'Rutestørrelse'),min:0,max:40,step:.5,u:'mm'},
  {k:'v1',l:()=>PAT[S.pattern].vars[0][0],min:()=>PAT[S.pattern].vars[0][1],max:()=>PAT[S.pattern].vars[0][2],step:()=>PAT[S.pattern].vars[0][3],u:()=>PAT[S.pattern].vars[0][5],when:()=>!!PAT[S.pattern].vars},
  {k:'v2',l:()=>PAT[S.pattern].vars[1][0],min:()=>PAT[S.pattern].vars[1][1],max:()=>PAT[S.pattern].vars[1][2],step:()=>PAT[S.pattern].vars[1][3],u:()=>PAT[S.pattern].vars[1][5],when:()=>!!(PAT[S.pattern].vars&&PAT[S.pattern].vars[1])},
  {k:'v3',l:()=>PAT[S.pattern].vars[2][0],min:()=>PAT[S.pattern].vars[2][1],max:()=>PAT[S.pattern].vars[2][2],step:()=>PAT[S.pattern].vars[2][3],u:()=>PAT[S.pattern].vars[2][5],when:()=>!!(PAT[S.pattern].vars&&PAT[S.pattern].vars[2])},
  ...[3,4,5,6,7].map(n=>({k:'v'+(n+1),l:()=>PAT[S.pattern].vars[n][0],min:()=>PAT[S.pattern].vars[n][1],max:()=>PAT[S.pattern].vars[n][2],step:()=>PAT[S.pattern].vars[n][3],u:()=>PAT[S.pattern].vars[n][5],when:()=>!!(PAT[S.pattern].vars&&PAT[S.pattern].vars[n])})),
  {t:'sub',l:'Fyllet inni bokstavene',when:()=>S.pattern==='textfill'&&Math.round(S.v1)!==3},
  {k:'tfAng',l:'Retning på fyll-linjene',min:0,max:180,u:'°',when:()=>S.pattern==='textfill'&&[1,2].includes(Math.round(S.v1))},
  {k:'tfInset',l:'Luft mellom omriss og fyll (0 = automatisk)',min:0,max:15,step:.5,u:'mm',when:()=>S.pattern==='textfill'&&Math.round(S.v1)!==3},
  {k:'tfStitch',l:'Stinglengde i fyllet',min:50,max:200,step:5,u:'%',when:()=>S.pattern==='textfill'&&Math.round(S.v1)!==3&&hs()},
  {k:'tfJit',l:'Uro i fyllet',min:0,max:100,u:'%',when:()=>S.pattern==='textfill'&&Math.round(S.v1)!==3},
  {k:'webCenter',l:'Størrelse på midten (radius)',min:2,max:80,step:.5,u:'mm',when:()=>S.pattern==='web'},
  {k:'spokeMode',l:'Eiker',t:'sel',o:[['count','Fast antall eiker'],['dist','Jevn avstand – nye eiker utover']],when:()=>S.pattern==='web'},
  {k:'count',l:()=>S.pattern==='web'&&S.spokeMode==='dist'?'Antall eiker i midten':PAT[S.pattern].cnt[0],min:()=>PAT[S.pattern].cnt[1],max:()=>PAT[S.pattern].cnt[2],when:()=>!!PAT[S.pattern].cnt},
  {k:'spokeDist',l:'Avstand mellom eikene',min:5,max:60,step:.5,u:'mm',when:()=>S.pattern==='web'&&S.spokeMode==='dist'},
  {k:'amp',l:'Bølgehøyde',min:0,max:30,step:.5,u:'mm',when:()=>!!PAT[S.pattern].wave},
  {k:'wave',l:'Bølgelengde',min:8,max:150,u:'mm',when:()=>!!PAT[S.pattern].wave},
  {k:'phase',l:'Forskyvning per linje',min:0,max:180,u:'°',when:()=>!!PAT[S.pattern].wave},
  {k:'jitter',l:'Tilfeldighet (uregelmessig form)',min:0,max:()=>PAT[S.pattern].jmax||100,u:'%',when:()=>true},
  {k:'seed',l:'Frø',min:1,max:9999,btn:'seed',when:()=>!!PAT[S.pattern].seed||S.jitter>0},
  {t:'variant',when:()=>!PAT[S.pattern].t},
  {k:'hitoInset',l:'Luft der stingene møtes',min:0,max:1.5,step:.05,u:'mm',when:()=>PAT[S.pattern].kind==='st'&&!CG()},
  {t:'sub',l:'Plassering',when:()=>PAT[S.pattern].kind!=='loop'},
  {k:'stretch',l:'Strekk loddrett',min:50,max:200,u:'%',when:()=>PAT[S.pattern].kind!=='loop'},
  {k:'rot',l:'Rotér mønsteret',min:0,max:360,u:'°',when:()=>PAT[S.pattern].kind!=='loop'},
  {k:'offX',l:'Forskyv sidelengs',min:()=>-Math.max(...dims())/2,max:()=>Math.max(...dims())/2,step:.5,u:'mm',when:()=>PAT[S.pattern].kind!=='loop'},
  {k:'offY',l:'Forskyv opp/ned',min:()=>-Math.max(...dims())/2,max:()=>Math.max(...dims())/2,step:.5,u:'mm',when:()=>PAT[S.pattern].kind!=='loop'}]],
 ['linje',()=>isH()?'Linjetype':isD()?'Linjetype: sammenhengende linje til Ink/Stitch':'Linjetype: sammenhengende pennestrek',[
  {k:'tmpl',l:'Hvordan skal mønsteret vises?',t:'sel',o:[['stitches','Sashiko-sting (stiplet)'],['lines','Tegnet mønstermal (heltrukne linjer)']],when:isH},
  {k:'greyLine',l:'Lys grå linje bak stingene',t:'chk',when:hs},
  {t:'note',l:()=>isH()&&S.tmpl==='lines'?'Mønsteret tegnes som heltrukne linjer, en mal du overfører til stoffet og syr etter. Sting-innstillingene trengs ikke.':isH()?'Hver linje sys med sashiko-sting. Stingene fordeles jevnt, med mellomrom i alle kryss, og trekkes ekstra tilbake der mange linjer møtes.':isD()?'Mønsteret lagres som rette, sammenhengende linjer. Ink/Stitch setter stingene ut fra innstillingene under, og du kan endre dem i Ink/Stitch under Parametere.':'Mønsteret tegnes som sammenhengende linjer. Linjer som fortsetter rett gjennom et kryss er slått sammen, så pennen løftes sjeldnere.'},
  {k:'sashikoRules',l:'Følg sashiko-reglene for sting',t:'chk',when:hs},
  {k:'ratio',l:'Forhold sting : mellomrom',t:'sel',o:[['2:1','2 : 1'],['3:2','3 : 2']],when:()=>hs()&&S.sashikoRules&&PAT[S.pattern].kind!=='st'},
  {k:'stitch',l:'Stinglengde',min:()=>S.sashikoRules?3:1.5,max:()=>S.sashikoRules?5:12,step:.1,u:'mm',when:hs},
  {k:'gap',l:'Mellomrom',min:.5,max:8,step:.1,u:'mm',when:()=>hs()&&(!S.sashikoRules||PAT[S.pattern].kind==='st')},
  {k:'stW',l:'Stingtykkelse',min:.2,max:2,step:.05,u:'mm',when:hs},
  {k:'handJit',l:'Håndsømsuro',min:0,max:100,u:'%',btn:'hseed',when:hs},
  {k:'nodeDist',l:'Min. avstand mellom sting i kryss',min:.3,max:3,step:.1,u:'mm',when:()=>hs()&&PAT[S.pattern].kind!=='st'},
  {k:'minStitch',l:'Fjern sting kortere enn',min:.5,max:4,step:.1,u:'mm',when:()=>hs()&&PAT[S.pattern].kind!=='st'},
  {k:'cornerMode',l:'Hjørner i ramme og ekko',t:'sel',o:[['stitch','Sting over hjørnet'],['gap','Mellomrom i hjørnet']],when:hs},
  {k:'skein',l:'Meter tråd per nøste',min:5,max:100,step:5,u:'m',when:isH},
  {t:'tune',when:hs},
  {k:'closeGaps',l:'Lukk små mellomrom (lengre strek)',t:'chk',when:()=>!isH()&&PAT[S.pattern].kind!=='loop'},
  {k:'closeMax',l:'Lukk mellomrom opptil',min:.5,max:15,step:.5,u:'mm',when:()=>CG()&&!['loop','st'].includes(PAT[S.pattern].kind)},
  {k:'redwork',l:'Redwork: sy alt i lange strenger, to ganger over hver linje',t:'chk',when:isD},
  {k:'inkLen',l:'Stinglengde i Ink/Stitch (løpesting)',min:1,max:6,step:.1,u:'mm',when:isD},
  {k:'bean',l:'Ganger hvert sting sys (bean)',t:'sel',o:[[0,'1 gang (enkel)'],[1,'3 ganger (trippel)'],[2,'5 ganger']],when:()=>isD()&&!S.redwork},
  {k:'trim',l:()=>RW()?'Klipp tråden etter hver streng':'Klipp tråden etter hver linje',t:'chk',when:isD},
  {k:'penW',l:'Pennebredde',min:.1,max:1.5,step:.05,u:'mm',when:isP},
  {k:'minLift',l:'Optimalisering av lange linjer (færre pennløft)',min:0,max:100,step:5,u:'%',when:isP},
  {k:'plotPct',l:'Hvor mye av linjen som tegnes',min:10,max:100,u:'%',when:isP},
  {k:'plotDash',l:'Lengde på strek + mellomrom',min:1,max:30,step:.5,u:'mm',when:()=>isP()&&S.plotPct<100},
  {k:'outline',l:'Ta med omrisset av formen som eget lag',t:'chk',when:isP},
  {k:'optimize',l:()=>isP()?'Optimaliser tegnerekkefølgen (færre pennløft)':'Optimaliser syrekkefølgen (færre hopp)',t:'chk',when:()=>!isH()}]],
 ['form','Lerret og form',[
  {k:'format',l:'Format',t:'sel',o:Object.entries(FORMATS).map(([k,v])=>[k,v[2]])},
  {k:'orient',l:'Retning',t:'sel',o:[['p','Stående'],['l','Liggende']],when:()=>!isSq()},
  {k:'shape',l:'Form',t:'sel',o:SHAPES},
  {k:'rectW',l:()=>({heart:'Hjertets bredde',oval:'Ovalens bredde',rectWH:'Rektangelets bredde'}[S.shape]||'Formens bredde'),min:10,max:()=>dims()[0],step:.5,u:'mm',when:()=>FREE_SH.includes(S.shape)},
  {k:'rectH',l:()=>({heart:'Hjertets høyde',oval:'Ovalens høyde',rectWH:'Rektangelets høyde'}[S.shape]||'Formens høyde'),min:10,max:()=>dims()[1],step:.5,u:'mm',when:()=>FREE_SH.includes(S.shape)},
  {t:'svgload',when:()=>S.shape==='custom'},
  {k:'polyN',l:'Antall hjørner',min:3,max:12,when:()=>S.shape==='poly'},
  {k:'starN',l:'Antall spisser',min:3,max:12,when:()=>S.shape==='star'},
  {k:'starInner',l:'Indre radius',min:15,max:90,u:'%',when:()=>S.shape==='star'},
  {k:'ringIn',l:'Størrelse på hullet (indre radius)',min:15,max:85,u:'%',when:()=>S.shape==='ring'||S.shape==='arch'},
  {k:'archAng',l:'Buens vinkel',min:60,max:300,u:'°',when:()=>S.shape==='arch'},
  {k:'scN',l:'Antall buer rundt kanten',min:3,max:16,when:()=>S.shape==='cloud'},
  {k:'scDepth',l:'Dybde på buene',min:5,max:50,u:'%',when:()=>S.shape==='cloud'},
  {k:'crossW',l:'Bredde på armene',min:10,max:80,u:'%',when:()=>S.shape==='cross'},
  {k:'ovalEgg',l:'Eggform (bredere nederst)',min:0,max:100,u:'%',when:()=>S.shape==='oval'},
  {k:'heartNotch',l:'Dybde på kløften øverst',min:0,max:100,u:'%',when:()=>S.shape==='heart'},
  {k:'heartLen',l:'Lengde på spissen',min:0,max:100,u:'%',when:()=>S.shape==='heart'},
  {k:'heartFull',l:'Fylde i sidene',min:0,max:100,u:'%',when:()=>S.shape==='heart'},
  {k:'heartRound',l:'Rundhet i spissen',min:0,max:100,u:'%',when:()=>S.shape==='heart'},
  {k:'heartSkew',l:'Skjev spiss (venstre–høyre)',min:-60,max:60,u:'%',when:()=>S.shape==='heart'},
  {k:'shapeScale',l:'Formstørrelse i prosent av lerretet',min:30,max:100,step:.5,u:'%',when:()=>!FREE_SH.includes(S.shape)},
  {k:'shapeMM',l:()=>{const[w,h]=shapeBase();return`Formens bredde i mm (høyde ${Math.round(h*S.shapeScale/100)} mm)`},min:()=>Math.ceil(shapeBase()[0]*.3),max:()=>Math.floor(shapeBase()[0]),get:()=>Math.round(shapeBase()[0]*S.shapeScale/100),u:'mm',when:()=>!FREE_SH.includes(S.shape)},
  {k:'cornerR',l:'Rundhet i hjørnene',min:0,max:()=>Math.round(Math.min(...dims())/4),step:.5,u:'mm',when:()=>RND_SH.includes(S.shape)},
  {k:'shapeRot',l:'Rotér formen',min:0,max:360,u:'°',when:()=>S.shape!=='circle'},
  {k:'rot',l:'Rotér mønsteret',min:0,max:360,u:'°',when:()=>PAT[S.pattern].kind!=='loop'},
  {k:'rotTogether',l:'Rotér mønsteret sammen med formen',t:'chk',when:()=>S.shape!=='circle'&&PAT[S.pattern].kind!=='loop'}]],
 ['ramme','Ramme',[
  {k:'frameLines',l:'Rammelinjer',t:'sel',o:[['0','Ingen ramme'],['1','1 linje'],['2','2 linjer'],['3','3 linjer']]},
  {k:'margin',l:()=>+S.frameLines?'Avstand fra kanten til rammen':'Marg rundt mønsteret',min:0,max:40,step:.5,u:'mm'},
  {k:'frameSpacing',l:'Avstand mellom rammelinjene',min:2,max:15,step:.5,u:'mm',when:()=>+S.frameLines>1},
  {k:'frameCorner',l:'Rammelinjene i hjørnene',t:'sel',o:[['sep','Separate linjer'],['diag','Diagonal mellom linjene i hjørnene'],['spiral','Én sammenhengende linje']],when:()=>+S.frameLines>1},
  {k:'joinFrame',l:'Mønsteret går helt ut til rammen (rammen blir en del av mønsteret)',t:'chk',when:()=>+S.frameLines>0},
  {k:'framePad',l:'Luft mellom ramme og mønster',min:0,max:25,step:.5,u:'mm',when:()=>+S.frameLines>0&&!S.joinFrame}]],
 ['farger','Farger',[
 {k:'nColors',l:'Antall farger',t:'sel',o:[[1,'1 farge'],[2,'2 farger'],[3,'3 farger'],[4,'4 farger'],[5,'5 farger'],[6,'6 farger']]},
 {k:'harmony',l:'Fargeharmoni',t:'sel',o:HARMS},
 {k:'hSpread',l:'Spredning mellom fargene',min:25,max:200,u:'%',when:()=>NC()>1&&!['free','mono','grey'].includes(S.harmony)},
 {k:'colorMode',l:'Hvordan fargene fordeles',t:'sel',o:()=>CMODES.filter(m=>!(PAT[S.pattern].kind==='loop'&&m[0]==='dir')&&(m[0]!=='part'||S.pattern==='textfill')),when:()=>NC()>1},
 {k:'colorBand',l:'Bredde på hver fargesone',min:2,max:100,step:.5,u:'mm',when:()=>NC()>1&&['zone','stripe'].includes(S.colorMode)},
 {k:'colorAng',l:'Vinkel på stripene',min:0,max:180,u:'°',when:()=>NC()>1&&S.colorMode==='stripe'},
 {k:'colorSeed',l:'Frø for fargene',min:1,max:9999,btn:'cseed',when:()=>NC()>1&&(S.colorMode==='rand'||S.colorMode==='mix')},
 {t:'wheel',l:'Fargesirkel',when:()=>NC()>1},
 ...CKEYS.map((k,i)=>({k,l:'Farge '+(i+1),t:'col',when:()=>NC()>1&&NC()>i}))]],
 ['vis','Visning',[
  {k:'view',l:'Forhåndsvisning',t:'sel',o:()=>isH()?[['template','Som eksporten (mal på papir)'],['fabric','Ferdig sydd på stoff']]:[['paper','Svarte streker på hvitt'],['fabric','Stoff og tråd']],when:()=>!isP()},
  {t:'note',l:'PNG og PDF ser ut som forhåndsvisningen. PDF-malen for håndsøm er alltid på papir.',when:()=>!isP()},
  {k:'fabric',l:'Stoffarge',t:'col',when:()=>!isP()},{k:'thread',l:'Trådfarge',t:'col',when:()=>!isP()&&NC()<2},
  {k:'frameColor',l:'Trådfarge for rammen',t:'col',when:()=>!isP()&&+S.frameLines>0},
  {k:'threadW',l:'Trådtykkelse i visningen',min:.2,max:2,step:.05,u:'mm',when:()=>isD()},
  {k:'sewDir',l:'Vis syretning (røde streker og nål)',t:'chk',when:isH},
  {k:'guides',l:'Vis hjelpelinjer (mønsterets linjer)',t:'chk',when:()=>hs()&&S.view==='fabric'},
  {k:'problems',l:'Marker problemer i rødt',t:'chk',when:hs},
  {k:'showOrder',l:()=>isP()?'Vis tegnerekkefølge og pennløft':'Vis syrekkefølge og hopp',t:'chk',when:()=>!isH()}]],
 ['eks','Eksport',[
  {t:'exp'},
  {t:'note',l:'PDF-malen skrives ut i 1:1 med målestokk. Mønstre opptil 200 × 280 mm får plass på ett A4-ark. Større mønstre deles, og de blå stiplede rammene i forhåndsvisningen viser arkene og overlappen. Overfør linjene til stoffet med lysbord, kopipapir eller markeringspenn.',when:isH},
  {t:'note',l:'SVG-filen er i mm, med lagene «1 Mønster» og «2 Ramme» så du kan bytte penn mellom dem. PDF 1:1 har samme størrelse som lerretet.',when:isP},
  {t:'note',l:'SVG-filen åpnes i Inkscape med Ink/Stitch, som lager maskinfilen (DST, JEF m.fl.). PDF med innstillinger er et oversiktsark til å ha ved maskinen.',when:isD},
  {t:'note',l:'Med flere farger får hver farge sitt eget lag («1 Mønster – farge 1», «2 Mønster – farge 2» …), og rammen kommer sist. Rekkefølgen optimaliseres innenfor hvert fargelag.',when:()=>!isH()&&NC()>1},
  {t:'note',l:'Med flere farger viser PDF-malen trådene i farger, og trådforbruket regnes ut per tråd.',when:()=>isH()&&NC()>1},
  {k:'tile',l:'Del PDF-malen opp på A4-ark (10 mm overlapp)',t:'chk',when:isH},
  {k:'colorPages',l:'Egen side per tråd i PDF-malen',t:'chk',when:()=>isH()&&NC()>1},
  {k:'sewGuide',l:'Syveiledning i PDF-malen (nummererte linjer, rekkefølge og tips)',t:'chk',when:isH},
  {k:'settingsPage',l:()=>isH()?'Innstillinger, regelsjekk og tips på siste side i PDF-malen':'Innstillinger og regelsjekk på siste side i PDF 1:1',t:'chk',when:()=>!isD()},
  {k:'pngDpi',l:'PNG-oppløsning',t:'sel',o:[['150','150 dpi'],['300','300 dpi'],['600','600 dpi']]},
  {k:'pngClear',l:'Gjennomsiktig bakgrunn i PNG',t:'chk'},
  {t:'exp2'}]]];
let openSet=new Set(['monster']);
const B=(act,t,main)=>`<button class="btn${main?' main':''}" type="button" data-act="${act}">${tr(t)}</button>`;
const HELP={"sewDir": ["Røde sting ved siden av noen av linjene viser hvordan mønsteret lettest sys i lange, rette linjer. Bare på skjermen – tas ikke med i eksporten.", "Røde sting ved siden af nogle af linjerne viser, hvordan mønsteret lettest sys i lange, lige linjer. Kun på skærmen – kommer ikke med i eksporten.", "Red stitches beside some of the lines show how the pattern is easiest to sew, in long, straight lines. Screen only – not included in the export.", "Röda stygn bredvid några av linjerna visar hur mönstret lättast sys i långa, raka linjer. Bara på skärmen – tas inte med i exporten.", "Rote Stiche neben einigen Linien zeigen, wie sich das Muster am leichtesten in langen, geraden Linien nähen lässt. Nur auf dem Bildschirm – wird nicht exportiert."], "closeGaps": ["Løse linjeender som ligger nær hverandre, kobles sammen til lange strek. Gir færre pennløft og hopp. I hitomezashi lukkes bare luften der stingene møtes.", "Løse linjeender, der ligger tæt på hinanden, forbindes til lange streger. Giver færre penløft og spring. I hitomezashi lukkes kun luften, hvor stingene mødes.", "Loose line ends that lie close together are joined into long strokes. Gives fewer pen lifts and jumps. In hitomezashi, only the space where stitches meet is closed.", "Lösa linjeändar som ligger nära varandra kopplas ihop till långa streck. Ger färre pennlyft och hopp. I hitomezashi stängs bara luften där stygnen möts.", "Lose Linienenden, die nah beieinander liegen, werden zu langen Strichen verbunden. Weniger Stiftanhebungen und Sprünge. Bei Hitomezashi wird nur der Abstand geschlossen, wo sich Stiche treffen."], "tmpl": ["Sting viser hvor du syr. Heltrukne linjer gir en ren mal å overføre.", "Sting viser, hvor du syr. Hele linjer giver en ren skabelon at overføre.", "Stitches show where you sew. Solid lines give a clean template to transfer.", "Stygn visar var du syr. Heldragna linjer ger en ren mall att föra över.", "Stiche zeigen, wo du nähst. Durchgezogene Linien ergeben eine saubere Vorlage zum Übertragen."], "greyLine": ["Viser hele mønsterlinjen svakt bak stingene.", "Viser hele mønsterlinjen svagt bag stingene.", "Shows the whole pattern line faintly behind the stitches.", "Visar hela mönsterlinjen svagt bakom stygnen.", "Zeigt die ganze Musterlinie blass hinter den Stichen."], "stitch": ["Lengden på hvert sting. Med sashiko-reglene på: 3–5 mm.", "Længden på hvert sting. Med sashiko-reglerne slået til: 3–5 mm.", "Length of each stitch. With the sashiko rules on: 3–5 mm.", "Längden på varje stygn. Med sashikoreglerna på: 3–5 mm.", "Länge jedes Stichs. Mit Sashiko-Regeln: 3–5 mm."], "gap": ["Mellomrommet mellom stingene.", "Mellemrummet mellem stingene.", "The gap between stitches.", "Mellanrummet mellan stygnen.", "Die Lücke zwischen den Stichen."], "stW": ["Hvor tykke stingene tegnes – velg etter tråden.", "Hvor tykke stingene tegnes – vælg efter tråden.", "How thick the stitches are drawn – match your thread.", "Hur tjocka stygnen ritas – välj efter tråden.", "Wie dick die Stiche gezeichnet werden – passend zum Garn."], "handJit": ["Gjør stingene litt ujevne, som ekte håndsøm. Ny gir ny variant.", "Gør stingene lidt ujævne som ægte håndsyning. Ny giver ny variant.", "Makes the stitches slightly uneven, like real hand stitching. New gives a new variant.", "Gör stygnen lite ojämna, som riktig handsömnad. Ny ger en ny variant.", "Macht die Stiche etwas ungleichmäßig wie echtes Handnähen. Neu ergibt eine neue Variante."], "nodeDist": ["Hvor langt stingene holdes unna der linjer krysser.", "Hvor langt stingene holdes væk, hvor linjer krydser.", "How far stitches are kept back where lines cross.", "Hur långt stygnen hålls borta där linjer korsar.", "Wie weit Stiche an Kreuzungen zurückbleiben."], "minStitch": ["Svært korte sting fjernes – de er vanskelige å sy.", "Meget korte sting fjernes – de er svære at sy.", "Very short stitches are removed – they are hard to sew.", "Mycket korta stygn tas bort – de är svåra att sy.", "Sehr kurze Stiche werden entfernt – sie sind schwer zu nähen."], "cornerMode": ["Sting over hjørnet, eller et mellomrom i hjørnet.", "Sting over hjørnet eller et mellemrum i hjørnet.", "A stitch across the corner, or a gap at the corner.", "Stygn över hörnet eller ett mellanrum i hörnet.", "Ein Stich über die Ecke oder eine Lücke in der Ecke."], "skein": ["Brukes til å regne ut hvor mange nøster du trenger.", "Bruges til at beregne, hvor mange nøgler du skal bruge.", "Used to work out how many skeins you need.", "Används för att räkna ut hur många härvor du behöver.", "Damit wird berechnet, wie viele Stränge du brauchst."], "inkLen": ["Stinglengden Ink/Stitch bruker i maskinfilen.", "Stinglængden, Ink/Stitch bruger i maskinfilen.", "The stitch length Ink/Stitch uses in the machine file.", "Stygnlängden som Ink/Stitch använder i maskinfilen.", "Die Stichlänge, die Ink/Stitch für die Maschinendatei nutzt."], "bean": ["3 eller 5 ganger gir en kraftigere, sashiko-aktig linje.", "3 eller 5 gange giver en kraftigere, sashiko-agtig linje.", "3 or 5 times gives a bolder, sashiko-like line.", "3 eller 5 gånger ger en kraftigare, sashikoliknande linje.", "3- oder 5-mal ergibt eine kräftigere, sashikoartige Linie."], "trim": ["Maskinen klipper tråden før den hopper til neste linje.", "Maskinen klipper tråden, før den springer til næste linje.", "The machine trims the thread before jumping to the next line.", "Maskinen klipper tråden innan den hoppar till nästa linje.", "Die Maschine schneidet den Faden vor dem Sprung zur nächsten Linie."], "penW": ["Bredden på pennen, brukt i SVG og visning.", "Pennens bredde, brugt i SVG og visning.", "Pen width, used in the SVG and the preview.", "Pennans bredd, används i SVG och visning.", "Stiftbreite, verwendet in SVG und Vorschau."], "plotPct": ["100 % gir sammenhengende linjer, lavere gir stiplede.", "100 % giver sammenhængende linjer, lavere giver stiplede.", "100 % gives continuous lines, lower gives dashed lines.", "100 % ger sammanhängande linjer, lägre ger streckade.", "100 % ergibt durchgehende Linien, weniger ergibt gestrichelte."], "plotDash": ["Lengden på én strek pluss ett mellomrom.", "Længden på én streg plus ét mellemrum.", "Length of one dash plus one gap.", "Längden på ett streck plus ett mellanrum.", "Länge eines Strichs plus einer Lücke."], "outline": ["Formens omriss i et eget lag, f.eks. til kutting.", "Formens omrids i et eget lag, fx til skæring.", "The shape outline on its own layer, e.g. for cutting.", "Formens kontur i ett eget lager, t.ex. för skärning.", "Der Umriss der Form auf eigener Ebene, z. B. zum Schneiden."], "optimize": ["Sorterer linjene så det blir færrest mulig hopp.", "Sorterer linjerne, så der bliver færrest mulige spring.", "Sorts the lines to give as few jumps as possible.", "Sorterar linjerna så att det blir så få hopp som möjligt.", "Sortiert die Linien für möglichst wenige Sprünge."], "format": ["Størrelsen på lerretet. Broderiramme-formatene passer vanlige rammer.", "Lærredets størrelse. Broderiramme-formaterne passer til almindelige rammer.", "Canvas size. The hoop formats fit common embroidery hoops.", "Dukens storlek. Broderiramsformaten passar vanliga ramar.", "Größe der Fläche. Die Stickrahmen-Formate passen zu üblichen Rahmen."], "orient": ["Stående eller liggende lerret.", "Stående eller liggende lærred.", "Portrait or landscape canvas.", "Stående eller liggande duk.", "Hoch- oder Querformat."], "shape": ["Formen mønsteret fylles inn i. Rektangel med runde hjørner får du med Rektangel og Rundhet i hjørnene. Ringen har et ekte hull, og rammen følger både ytterkant og hull.", "Formen, mønsteret fyldes ind i. Rektangel med runde hjørner får du med Rektangel og Rundhed i hjørnerne. Ringen har et ægte hul, og rammen følger både yderkant og hul.", "The shape the pattern fills. For a rounded rectangle, choose Rectangle and Corner rounding. The ring has a real hole, and the frame follows both the outer edge and the hole.", "Formen som mönstret fyller. Rektangel med runda hörn får du med Rektangel och Rundning i hörnen. Ringen har ett äkta hål, och ramen följer både ytterkant och hål.", "Die Form, die das Muster füllt. Ein Rechteck mit runden Ecken erhältst du mit Rechteck und Eckenrundung. Der Ring hat ein echtes Loch, und der Rahmen folgt Außenrand und Loch."], "shapeScale": ["Formens størrelse i forhold til lerretet.", "Formens størrelse i forhold til lærredet.", "Shape size relative to the canvas.", "Formens storlek i förhållande till duken.", "Größe der Form im Verhältnis zur Fläche."], "shapeMM": ["Samme størrelse, angitt i mm.", "Samme størrelse, angivet i mm.", "The same size, given in mm.", "Samma storlek, angiven i mm.", "Dieselbe Größe in mm."], "shapeRot": ["Roterer formen. Mønsteret står stille, om du ikke krysser av nedenfor.", "Roterer formen. Mønsteret står stille, medmindre du sætter flueben nedenfor.", "Rotates the shape. The pattern stays still unless you tick the box below.", "Roterar formen. Mönstret står still om du inte kryssar i rutan nedan.", "Dreht die Form. Das Muster bleibt stehen, außer du setzt unten ein Häkchen."], "frameLines": ["0–3 linjer rundt formen.", "0–3 linjer rundt om formen.", "0–3 lines around the shape.", "0–3 linjer runt formen.", "0–3 Linien um die Form."], "margin": ["Avstand fra lerretets kant til første linje.", "Afstand fra lærredets kant til første linje.", "Distance from the canvas edge to the first line.", "Avstånd från dukens kant till första linjen.", "Abstand vom Rand der Fläche zur ersten Linie."], "frameSpacing": ["Avstand mellom rammelinjene.", "Afstand mellem rammelinjerne.", "Distance between the frame lines.", "Avstånd mellan ramlinjerna.", "Abstand zwischen den Rahmenlinien."], "frameCorner": ["Hver for seg, med diagonal, eller som én sammenhengende linje.", "Hver for sig, med diagonal eller som én sammenhængende linje.", "Separate, with a diagonal, or as one continuous line.", "Var för sig, med diagonal eller som en sammanhängande linje.", "Getrennt, mit Diagonale oder als eine durchgehende Linie."], "joinFrame": ["Mønsterlinjene går helt ut og møter rammen.", "Mønsterlinjerne går helt ud og møder rammen.", "Pattern lines run all the way out and meet the frame.", "Mönsterlinjerna går ända ut och möter ramen.", "Musterlinien reichen bis zum Rahmen und treffen ihn."], "framePad": ["Luft mellom rammen og mønsteret.", "Luft mellem rammen og mønsteret.", "Space between frame and pattern.", "Luft mellan ramen och mönstret.", "Abstand zwischen Rahmen und Muster."], "pattern": ["Tradisjonell sashiko, eller eksperimenterende sashiko som følger sashiko-reglene.", "Traditionel sashiko eller eksperimenterende sashiko, der følger sashiko-reglerne.", "Traditional sashiko, or experimental sashiko that follows the sashiko rules.", "Traditionell sashiko eller experimentell sashiko som följer sashikoreglerna.", "Traditionelles Sashiko oder experimentelles Sashiko, das den Sashiko-Regeln folgt."], "word": ["Vokaler gir 1, konsonanter 0. Ordet bestemmer hvor radene og kolonnene starter.", "Vokaler giver 1, konsonanter 0. Ordet bestemmer, hvor rækker og kolonner starter.", "Vowels give 1, consonants 0. The word decides where rows and columns start.", "Vokaler ger 1, konsonanter 0. Ordet bestämmer var rader och kolumner börjar.", "Vokale ergeben 1, Konsonanten 0. Das Wort bestimmt, wo Reihen und Spalten beginnen."], "size_def": ["Mønsteret gjentas med denne avstanden vannrett (før rotasjon).", "Mønsteret gentages med denne afstand vandret (før rotation).", "The pattern repeats at this horizontal distance (before rotation).", "Mönstret upprepas med detta avstånd vågrätt (före rotation).", "Das Muster wiederholt sich in diesem waagerechten Abstand (vor dem Drehen)."], "size_st": ["Én rute er ett sting pluss ett mellomrom.", "Én rude er ét sting plus ét mellemrum.", "One cell is one stitch plus one gap.", "En ruta är ett stygn plus ett mellanrum.", "Ein Feld ist ein Stich plus eine Lücke."], "size_sl": ["Målt i mm mellom nabolinjene.", "Målt i mm mellem nabolinjerne.", "Measured in mm between neighbouring lines.", "Mätt i mm mellan grannlinjerna.", "Gemessen in mm zwischen benachbarten Linien."], "webCenter": ["Radius på den åpne midten.", "Radius på den åbne midte.", "Radius of the open centre.", "Radie på den öppna mitten.", "Radius der offenen Mitte."], "spokeMode": ["Fast antall, eller nye eiker utover så avstanden holder seg.", "Fast antal eller nye eger udad, så afstanden holdes.", "A fixed number, or new spokes further out to keep the spacing.", "Fast antal eller nya ekrar utåt så att avståndet hålls.", "Feste Anzahl oder neue Speichen nach außen, damit der Abstand bleibt."], "spokeDist": ["Største avstand mellom eikene ytterst.", "Største afstand mellem egerne yderst.", "Largest spacing between spokes at the outside.", "Största avstånd mellan ekrarna längst ut.", "Größter Abstand zwischen den Speichen außen."], "amp": ["Hvor høye bølgene er.", "Hvor høje bølgerne er.", "How high the waves are.", "Hur höga vågorna är.", "Wie hoch die Wellen sind."], "wave": ["Avstand mellom to bølgetopper.", "Afstand mellem to bølgetoppe.", "Distance between two wave crests.", "Avstånd mellan två vågtoppar.", "Abstand zwischen zwei Wellenbergen."], "phase": ["Hvor mye hver linje forskyves i forhold til den forrige.", "Hvor meget hver linje forskydes i forhold til den forrige.", "How much each line is shifted relative to the previous one.", "Hur mycket varje linje förskjuts mot den föregående.", "Wie stark jede Linie gegenüber der vorigen verschoben wird."], "jitter": ["Gjør mønsteret uregelmessig. 0 % gir det klassiske mønsteret. Linjeendene holder seg festet.", "Gør mønsteret uregelmæssigt. 0 % giver det klassiske mønster. Linjeenderne forbliver fastgjort.", "Makes the pattern irregular. 0 % gives the classic pattern. Line ends stay attached.", "Gör mönstret oregelbundet. 0 % ger det klassiska mönstret. Linjeändarna sitter kvar.", "Macht das Muster unregelmäßig. 0 % ergibt das klassische Muster. Linienenden bleiben befestigt."], "seed": ["Tallet som styrer tilfeldigheten. Samme tall gir samme mønster.", "Tallet, der styrer tilfældigheden. Samme tal giver samme mønster.", "The number that controls randomness. The same number gives the same pattern.", "Talet som styr slumpen. Samma tal ger samma mönster.", "Die Zahl, die den Zufall steuert. Gleiche Zahl ergibt gleiches Muster."], "hitoInset": ["Lite mellomrom der to sting møtes.", "Lille mellemrum, hvor to sting mødes.", "A small gap where two stitches meet.", "Litet mellanrum där två stygn möts.", "Kleine Lücke, wo zwei Stiche sich treffen."], "stretch": ["Strekker mønsteret i høyden.", "Strækker mønsteret i højden.", "Stretches the pattern vertically.", "Sträcker mönstret på höjden.", "Streckt das Muster in der Höhe."], "rot": ["Roterer mønsteret inne i formen. Formen står stille.", "Roterer mønsteret inde i formen. Formen står stille.", "Rotates the pattern inside the shape. The shape stays still.", "Roterar mönstret inuti formen. Formen står still.", "Dreht das Muster innerhalb der Form. Die Form bleibt stehen."], "offX": ["Du kan også flytte mønsteret ved å dra i bildet.", "Du kan også flytte mønsteret ved at trække i billedet.", "You can also move the pattern by dragging in the picture.", "Du kan också flytta mönstret genom att dra i bilden.", "Du kannst das Muster auch durch Ziehen im Bild verschieben."], "view": ["Bare visningen – mønsteret endres ikke.", "Kun visningen – mønsteret ændres ikke.", "Preview only – the pattern does not change.", "Bara visningen – mönstret ändras inte.", "Nur die Ansicht – das Muster ändert sich nicht."], "guides": ["Viser mønsterlinjene i rødt under stingene. Bare på skjermen – tas ikke med i eksporten.", "Viser mønsterlinjerne med rødt under stingene. Kun på skærmen – kommer ikke med i eksporten.", "Shows the pattern lines in red under the stitches. Screen only – not included in the export.", "Visar mönsterlinjerna i rött under stygnen. Bara på skärmen – tas inte med i exporten.", "Zeigt die Musterlinien rot unter den Stichen. Nur auf dem Bildschirm – wird nicht exportiert."], "problems": ["Steder som bryter reglene, får røde ringer. Bare på skjermen – tas ikke med i eksporten.", "Steder, der bryder reglerne, får røde ringe. Kun på skærmen – kommer ikke med i eksporten.", "Places that break the rules get red rings. Screen only – not included in the export.", "Ställen som bryter mot reglerna får röda ringar. Bara på skärmen – tas inte med i exporten.", "Stellen, die gegen die Regeln verstoßen, bekommen rote Ringe. Nur auf dem Bildschirm – wird nicht exportiert."], "showOrder": ["Viser rekkefølgen og hoppene/pennløftene i bildet. Vises bare på skjermen og tas ikke med i eksporten.", "Viser rækkefølgen og springene/penløftene i billedet. Vises kun på skærmen og kommer ikke med i eksporten.", "Shows the order and the jumps/pen lifts in the picture. Shown on screen only – not included in the export.", "Visar ordningen och hoppen/pennlyften i bilden. Visas bara på skärmen och tas inte med i exporten.", "Zeigt Reihenfolge und Sprünge/Stiftanhebungen im Bild. Nur auf dem Bildschirm – wird nicht exportiert."], "tile": ["Store maler deles på flere A4-ark som tapes sammen.", "Store skabeloner deles på flere A4-ark, der tapes sammen.", "Large templates are split over several A4 sheets to tape together.", "Stora mallar delas på flera A4-ark som tejpas ihop.", "Große Vorlagen werden auf mehrere A4-Blätter zum Zusammenkleben verteilt."], "settingsPage": ["Legger til en side med innstillinger og regelsjekk.", "Tilføjer en side med indstillinger og regeltjek.", "Adds a page with settings and rule check.", "Lägger till en sida med inställningar och regelkontroll.", "Fügt eine Seite mit Einstellungen und Regelprüfung hinzu."], "pngDpi": ["Høyere gir skarpere bilde og større fil.", "Højere giver skarpere billede og større fil.", "Higher gives a sharper image and a bigger file.", "Högre ger skarpare bild och större fil.", "Höher ergibt ein schärferes Bild und eine größere Datei."], "pngClear": ["PNG-filen får ingen bakgrunn.", "PNG-filen får ingen baggrund.", "The PNG file gets no background.", "PNG-filen får ingen bakgrund.", "Die PNG-Datei erhält keinen Hintergrund."], "step1": ["Start med å velge formål. Du kan bytte mellom de tre formålene underveis – designet beholdes.", "Start med at vælge formål. Du kan skifte mellem de tre formål undervejs – designet bevares.", "Start by choosing a purpose. You can switch between the three purposes as you go – the design is kept.", "Börja med att välja syfte. Du kan byta mellan de tre syftena under arbetet – designen behålls.", "Beginne mit der Wahl des Zwecks. Du kannst unterwegs zwischen den drei Zwecken wechseln – das Design bleibt erhalten."], "drag": ["Dra i bildet for å flytte mønsteret. Shift + dra eller to fingre flytter visningen når du har zoomet.", "Træk i billedet for at flytte mønsteret. Shift + træk eller to fingre flytter visningen, når du har zoomet.", "Drag in the picture to move the pattern. Shift + drag or two fingers move the view when zoomed.", "Dra i bilden för att flytta mönstret. Shift + dra eller två fingrar flyttar vyn när du har zoomat.", "Ziehe im Bild, um das Muster zu verschieben. Shift + Ziehen oder zwei Finger verschieben die Ansicht beim Zoomen."], "rotTogether": ["Mønsteret følger med når formen roteres.", "Mønsteret følger med, når formen roteres.", "The pattern turns with the shape.", "Mönstret följer med när formen roteras.", "Das Muster dreht sich mit der Form."], "rectW": ["Bredden på formen i mm, uavhengig av høyden.", "Formens bredde i mm, uafhængig af højden.", "Width of the shape in mm, independent of the height.", "Formens bredd i mm, oberoende av höjden.", "Breite der Form in mm, unabhängig von der Höhe."], "rectH": ["Høyden på formen i mm, uavhengig av bredden.", "Formens højde i mm, uafhængig af bredden.", "Height of the shape in mm, independent of the width.", "Formens höjd i mm, oberoende av bredden.", "Höhe der Form in mm, unabhängig von der Breite."], "heartNotch": ["0 % gir en rund topp, høyere gir en dypere kløft mellom buene.", "0 % giver en rund top, højere giver en dybere kløft mellem buerne.", "0 % gives a round top, higher gives a deeper cleft between the lobes.", "0 % ger en rund topp, högre ger en djupare klyfta mellan bågarna.", "0 % ergibt eine runde Oberseite, mehr ergibt eine tiefere Kerbe zwischen den Bögen."], "heartLen": ["Hvor lang og slank spissen nederst er.", "Hvor lang og slank spidsen nederst er.", "How long and slender the point at the bottom is.", "Hur lång och smal spetsen nertill är.", "Wie lang und schlank die Spitze unten ist."], "heartRound": ["0 % gir skarp spiss, høyere gir avrundet spiss.", "0 % giver skarp spids, højere giver afrundet spids.", "0 % gives a sharp point, higher gives a rounded point.", "0 % ger skarp spets, högre ger rundad spets.", "0 % ergibt eine scharfe Spitze, mehr eine abgerundete."], "heartSkew": ["Flytter spissen mot venstre eller høyre for et skjevt hjerte.", "Flytter spidsen mod venstre eller højre for et skævt hjerte.", "Moves the point left or right for a lopsided heart.", "Flyttar spetsen åt vänster eller höger för ett snett hjärta.", "Verschiebt die Spitze nach links oder rechts für ein schiefes Herz."], "ovalEgg": ["0 % gir en jevn oval, høyere gir eggform.", "0 % giver en jævn oval, højere giver ægform.", "0 % gives an even oval, higher gives an egg shape.", "0 % ger en jämn oval, högre ger äggform.", "0 % ergibt ein gleichmäßiges Oval, mehr eine Eiform."], "heartFull": ["Lav gir slanke sider, høy gir fyldige, runde sider.", "Lav giver slanke sider, høj giver fyldige, runde sider.", "Low gives slim sides, high gives full, round sides.", "Lågt ger smala sidor, högt ger fylliga, runda sidor.", "Niedrig ergibt schlanke Seiten, hoch volle, runde Seiten."], "cornerR": ["Radius på hjørnene i mm. 0 gir spisse hjørner.", "Radius på hjørnerne i mm. 0 giver spidse hjørner.", "Corner radius in mm. 0 gives sharp corners.", "Hörnens radie i mm. 0 ger spetsiga hörn.", "Eckenradius in mm. 0 ergibt spitze Ecken."], "sashikoRules": ["På: sting 3–5 mm og mellomrom etter forholdet 2:1 eller 3:2. Slå av for å styre fritt.", "Til: sting 3–5 mm og mellemrum efter forholdet 2:1 eller 3:2. Slå fra for at styre frit.", "On: stitches 3–5 mm and gaps in a 2:1 or 3:2 ratio. Turn off to set them freely.", "På: stygn 3–5 mm och mellanrum i förhållandet 2:1 eller 3:2. Slå av för att styra fritt.", "An: Stiche 3–5 mm und Lücken im Verhältnis 2:1 oder 3:2. Ausschalten, um frei einzustellen."], "ratio": ["2:1 gir mellomrom på halve stinglengden, 3:2 gir litt større mellomrom.", "2:1 giver mellemrum på halv stinglængde, 3:2 giver lidt større mellemrum.", "2:1 gives gaps half the stitch length, 3:2 gives slightly larger gaps.", "2:1 ger mellanrum på halva stygnlängden, 3:2 ger lite större mellanrum.", "2:1 ergibt Lücken mit halber Stichlänge, 3:2 etwas größere Lücken."], "polyN": ["Hvor mange hjørner mangekanten har (3–12).", "Hvor mange hjørner mangekanten har (3–12).", "How many corners the polygon has (3–12).", "Hur många hörn månghörningen har (3–12).", "Wie viele Ecken das Vieleck hat (3–12)."], "starN": ["Hvor mange spisser stjernen har.", "Hvor mange spidser stjernen har.", "How many points the star has.", "Hur många spetsar stjärnan har.", "Wie viele Zacken der Stern hat."], "starInner": ["Lav gir slanke, spisse stråler, høy gir en rund, butt stjerne.", "Lav giver slanke, spidse stråler, høj giver en rund, butt stjerne.", "Low gives slim, sharp rays, high gives a round, blunt star.", "Lågt ger smala, spetsiga strålar, högt ger en rund, trubbig stjärna.", "Niedrig ergibt schlanke, spitze Strahlen, hoch einen runden, stumpfen Stern."], "svgload": ["Velg en SVG-fil i hvilken som helst størrelse. Den største lukkede formen i filen brukes og skaleres til bredde og høyde under.", "Vælg en SVG-fil i en hvilken som helst størrelse. Den største lukkede form i filen bruges og skaleres til bredde og højde nedenfor.", "Choose an SVG file of any size. The largest closed shape in the file is used and scaled to the width and height below.", "Välj en SVG-fil i valfri storlek. Den största slutna formen i filen används och skalas till bredd och höjd nedan.", "Wähle eine SVG-Datei in beliebiger Größe. Die größte geschlossene Form der Datei wird verwendet und auf Breite und Höhe unten skaliert."], "minLift": ["0 % = ingen sammenkobling. Høyere gir lengre sammenhengende linjer og færre pennløft, men flere korte stykker tegnes to ganger.", "0 % = ingen sammenkobling. Højere giver længere sammenhængende linjer og færre penløft, men flere korte stykker tegnes to gange.", "0 % = no joining. Higher gives longer continuous lines and fewer pen lifts, but more short stretches are drawn twice.", "0 % = ingen sammankoppling. Högre ger längre sammanhängande linjer och färre pennlyft, men fler korta sträckor ritas två gånger.", "0 % = keine Verbindung. Höher ergibt längere durchgehende Linien und weniger Stiftanhebungen, aber mehr kurze Abschnitte werden zweimal gezeichnet."], "nColors": ["Velg 1–6 farger. 1 farge gir mønsteret slik det alltid har vært. 2–4 farger passer best til sashiko. Flere farger gir flere trådbytter og et uroligere uttrykk.", "Vælg 1–6 farver. 1 farve giver mønsteret, som det altid har været. 2–4 farver passer bedst til sashiko. Flere farver giver flere trådskift og et mere uroligt udtryk.", "Choose 1–6 colours. 1 colour gives the pattern as it has always been. 2–4 colours suit sashiko best. More colours mean more thread changes and a busier look.", "Välj 1–6 färger. 1 färg ger mönstret som det alltid har varit. 2–4 färger passar bäst till sashiko. Fler färger ger fler trådbyten och ett oroligare uttryck.", "Wähle 1–6 Farben. 1 Farbe ergibt das Muster wie bisher. 2–4 Farben passen am besten zu Sashiko. Mehr Farben bedeuten mehr Garnwechsel und ein unruhigeres Bild."], "colorMode": ["Annenhver linje gir vekslende linjer eller ringer. Etter retning gir hver linjeretning sin farge, for eksempel vannrett og loddrett. Ringer fra midten og Striper deler formen i soner. Tilfeldig per linje fordeler fargene tilfeldig, styrt av frøet. Hver farge samles i sitt eget lag. Omriss og fyll hver for seg (bare for tekst fylt med sting) gir omrisset farge 1 og fyllet de andre fargene. Blandet gir fargene i tilfeldig rekkefølge, men jevnt fordelt: alle fargene brukes like mye, og to linjer ved siden av hverandre får aldri samme farge. Frø for fargene gir en ny blanding.", "Hver anden linje giver skiftende linjer eller ringe. Efter retning giver hver linjeretning sin farve, for eksempel vandret og lodret. Ringe fra midten og Striber deler formen i zoner. Tilfældigt pr. linje fordeler farverne tilfældigt, styret af frøet. Hver farve samles i sit eget lag. Omrids og fyld hver for sig (kun for tekst fyldt med sting) giver omridset farve 1 og fyldet de andre farver. Blandet giver farverne i tilfældig rækkefølge, men jævnt fordelt: alle farver bruges lige meget, og to linjer ved siden af hinanden får aldrig samme farve. Frø til farverne giver en ny blanding.", "Alternating lines gives alternating lines or rings. By direction gives each line direction its own colour, for example horizontal and vertical. Rings from the centre and Stripes divide the shape into zones. Random per line spreads the colours at random, controlled by the seed. Each colour is collected in its own layer. Outline and fill separately (only for text filled with stitches) gives the outline colour 1 and the fill the other colours. Mixed puts the colours in random order but evenly spread: all colours are used equally, and two neighbouring lines never get the same colour. Seed for colours gives a new mix.", "Varannan linje ger växlande linjer eller ringar. Efter riktning ger varje linjeriktning sin färg, till exempel vågrätt och lodrätt. Ringar från mitten och Ränder delar formen i zoner. Slumpvis per linje fördelar färgerna slumpvis, styrt av fröet. Varje färg samlas i ett eget lager. Kontur och fyllning var för sig (bara för text fylld med stygn) ger konturen färg 1 och fyllningen de andra färgerna. Blandat ger färgerna i slumpad ordning men jämnt fördelade: alla färger används lika mycket, och två linjer bredvid varandra får aldrig samma färg. Frö för färgerna ger en ny blandning.", "Abwechselnde Linien ergibt wechselnde Linien oder Ringe. Nach Richtung gibt jeder Linienrichtung eine eigene Farbe, zum Beispiel waagerecht und senkrecht. Ringe von der Mitte aus und Streifen teilen die Form in Zonen. Zufällig pro Linie verteilt die Farben zufällig, gesteuert durch die Saat. Jede Farbe wird in einer eigenen Ebene gesammelt. Umriss und Füllung getrennt (nur bei mit Stichen gefülltem Text) gibt dem Umriss Farbe 1 und der Füllung die anderen Farben. Gemischt verteilt die Farben in zufälliger Reihenfolge, aber gleichmäßig: Alle Farben werden gleich oft verwendet, und zwei benachbarte Linien bekommen nie dieselbe Farbe. Saat für die Farben ergibt eine neue Mischung."], "colorBand": ["Hvor bred hver ring eller stripe er, i mm. Linjer og sting som krysser en sonegrense, bytter farge der.", "Hvor bred hver ring eller stribe er, i mm. Linjer og sting, der krydser en zonegrænse, skifter farve dér.", "How wide each ring or stripe is, in mm. Lines and stitches that cross a zone border change colour there.", "Hur bred varje ring eller rand är, i mm. Linjer och stygn som korsar en zongräns byter färg där.", "Wie breit jeder Ring oder Streifen ist, in mm. Linien und Stiche, die eine Zonengrenze kreuzen, wechseln dort die Farbe."], "colorAng": ["Vinkelen på stripene: 0° gir loddrette striper, 90° vannrette.", "Vinklen på striberne: 0° giver lodrette striber, 90° vandrette.", "The angle of the stripes: 0° gives vertical stripes, 90° horizontal.", "Vinkeln på ränderna: 0° ger lodräta ränder, 90° vågräta.", "Der Winkel der Streifen: 0° ergibt senkrechte Streifen, 90° waagerechte."], "colorSeed": ["Et annet tall gir en ny tilfeldig fordeling av fargene. Ny velger et tilfeldig tall.", "Et andet tal giver en ny tilfældig fordeling af farverne. Ny vælger et tilfældigt tal.", "Another number gives a new random distribution of the colours. New picks a random number.", "Ett annat tal ger en ny slumpvis fördelning av färgerna. Ny väljer ett slumpat tal.", "Eine andere Zahl ergibt eine neue zufällige Verteilung der Farben. Neu wählt eine Zufallszahl."], "harmony": ["Fargeharmoniene bygger på fargesirkelen. Komplementære farger ligger rett overfor hverandre, analoge ligger ved siden av hverandre, og triade og kvadrat har like stor avstand. Monokrom bruker én fargetone i flere styrker. Gråtoner gir svart, grå og hvit uten farge. Farge 1 er grunnfargen, og de andre regnes ut fra den. Du kan flytte hver farge for seg i fargesirkelen uten at harmonien forsvinner, og Spredning mellom fargene endrer avstanden mellom dem. Tilbakestill harmonien setter fargene tilbake på plass. Når du velger en harmoni, får alle fargene ny farge, også farge 1 og rammen hvis den har samme farge som farge 1. En nesten hvit eller grå farge 1 får litt farge, så harmonien blir synlig. Harmonien velger også antall farger: komplementær gir 2, splitt-komplementær, analog og triade gir 3, og tetrade og kvadrat gir 4. Monokrom beholder antallet. Du kan endre antallet etterpå.", "Farveharmonierne bygger på farvecirklen. Komplementære farver ligger lige over for hinanden, analoge ligger ved siden af hinanden, og triade og kvadrat har lige stor afstand. Monokrom bruger én farvetone i flere styrker. Gråtoner giver sort, grå og hvid uden farve. Farve 1 er grundfarven, og de andre beregnes ud fra den. Du kan flytte hver farve for sig i farvecirklen, uden at harmonien forsvinder, og Spredning mellem farverne ændrer afstanden mellem dem. Nulstil harmonien sætter farverne tilbage på plads. Når du vælger en harmoni, får alle farverne ny farve, også farve 1 og rammen, hvis den har samme farve som farve 1. En næsten hvid eller grå farve 1 får lidt farve, så harmonien bliver synlig. Harmonien vælger også antallet af farver: komplementær giver 2, split-komplementær, analog og triade giver 3, og tetrade og kvadrat giver 4. Monokrom beholder antallet. Du kan ændre antallet bagefter.", "The colour harmonies are based on the colour wheel. Complementary colours sit opposite each other, analogous colours sit next to each other, and triad and square are evenly spaced. Monochrome uses one hue in several shades. Greys gives black, grey and white without colour. Colour 1 is the base colour and the others are calculated from it. You can move each colour on its own on the colour wheel without losing the harmony, and Spread between colours changes the distance between them. Reset harmony puts the colours back in place. When you choose a harmony, all colours change, including colour 1 and the frame if it has the same colour as colour 1. A nearly white or grey colour 1 gets a little colour so the harmony becomes visible. The harmony also sets the number of colours: complementary gives 2, split complementary, analogous and triad give 3, and tetradic and square give 4. Monochrome keeps the number. You can change the number afterwards.", "Färgharmonierna bygger på färgcirkeln. Komplementära färger ligger mitt emot varandra, analoga ligger bredvid varandra, och triad och kvadrat har lika stort avstånd. Monokrom använder en färgton i flera nyanser. Gråtoner ger svart, grått och vitt utan färg. Färg 1 är grundfärgen och de andra räknas ut från den. Du kan flytta varje färg för sig i färgcirkeln utan att harmonin försvinner, och Spridning mellan färgerna ändrar avståndet mellan dem. Återställ harmonin sätter tillbaka färgerna på plats. När du väljer en harmoni får alla färgerna ny färg, även färg 1 och ramen om den har samma färg som färg 1. En nästan vit eller grå färg 1 får lite färg, så att harmonin syns. Harmonin väljer också antalet färger: komplementär ger 2, delat komplementär, analog och triad ger 3, och tetrad och kvadrat ger 4. Monokrom behåller antalet. Du kan ändra antalet efteråt.", "Die Farbharmonien beruhen auf dem Farbkreis. Komplementärfarben liegen einander gegenüber, analoge Farben nebeneinander, und Triade und Quadrat sind gleichmäßig verteilt. Monochrom nutzt einen Farbton in mehreren Abstufungen. Grautöne ergibt Schwarz, Grau und Weiß ohne Farbe. Farbe 1 ist die Grundfarbe, die anderen werden daraus berechnet. Du kannst jede Farbe einzeln im Farbkreis verschieben, ohne dass die Harmonie verloren geht, und Abstand zwischen den Farben ändert ihre Abstände. Harmonie zurücksetzen bringt die Farben wieder an ihren Platz. Wenn du eine Harmonie wählst, ändern sich alle Farben, auch Farbe 1 und der Rahmen, falls er dieselbe Farbe wie Farbe 1 hat. Eine fast weiße oder graue Farbe 1 bekommt etwas Farbe, damit die Harmonie sichtbar wird. Die Harmonie legt auch die Anzahl der Farben fest: komplementär ergibt 2, geteilt komplementär, analog und Triade ergeben 3, Tetrade und Quadrat ergeben 4. Monochrom behält die Anzahl. Du kannst die Anzahl danach ändern."], "wheel": ["Dra prikkene i fargesirkelen for å endre fargetone (rundt) og metning (blekere inn mot midten). Trykk på en nummerert farge under sirkelen for å velge den, og bruk Lyshet for å gjøre den mørkere eller lysere. Fargefeltene under åpner maskinens egen fargevelger. Med en harmoni flytter farge 1 hele harmonien, mens de andre fargene kan flyttes hver for seg, også inn mot midten for blekere farge. Tilfeldige harmoniske farger velger en ny grunnfarge og gir hver farge litt egen fargetone, metning og lyshet, men innenfor harmonien. Er Fritt valg valgt, velges også en tilfeldig harmoni. Trykk flere ganger for nye forslag, eller bruk Angre.", "Træk prikkerne i farvecirklen for at ændre farvetone (rundt) og mætning (blegere ind mod midten). Tryk på en nummereret farve under cirklen for at vælge den, og brug Lyshed til at gøre den mørkere eller lysere. Farvefelterne herunder åbner maskinens egen farvevælger. Med en harmoni flytter farve 1 hele harmonien, mens de andre farver kan flyttes hver for sig, også ind mod midten for en blegere farve. Tilfældige harmoniske farver vælger en ny grundfarve og giver hver farve lidt egen farvetone, mætning og lyshed, men inden for harmonien. Er Frit valg valgt, vælges også en tilfældig harmoni. Tryk flere gange for nye forslag, eller brug Fortryd.", "Drag the dots on the colour wheel to change hue (around) and saturation (paler towards the centre). Tap a numbered colour below the wheel to select it, and use Brightness to make it darker or lighter. The colour fields below open your device’s own colour picker. With a harmony, colour 1 moves the whole harmony, while the other colours can be moved one by one, also towards the centre for a paler colour. Random harmonious colours picks a new base colour and gives each colour a little hue, saturation and brightness of its own, but within the harmony. If Free choice is selected, a random harmony is chosen too. Press again for new suggestions, or use Undo.", "Dra punkterna i färgcirkeln för att ändra färgton (runt) och mättnad (blekare in mot mitten). Tryck på en numrerad färg under cirkeln för att välja den, och använd Ljushet för att göra den mörkare eller ljusare. Färgfälten nedan öppnar enhetens egen färgväljare. Med en harmoni flyttar färg 1 hela harmonin, medan de andra färgerna kan flyttas var för sig, även in mot mitten för blekare färg. Slumpade harmoniska färger väljer en ny grundfärg och ger varje färg lite egen färgton, mättnad och ljushet, men inom harmonin. Är Fritt val valt väljs också en slumpad harmoni. Tryck flera gånger för nya förslag, eller använd Ångra.", "Ziehe die Punkte im Farbkreis, um den Farbton (rundherum) und die Sättigung (blasser zur Mitte hin) zu ändern. Tippe auf eine nummerierte Farbe unter dem Kreis, um sie auszuwählen, und mache sie mit Helligkeit dunkler oder heller. Die Farbfelder darunter öffnen die Farbauswahl deines Geräts. Mit einer Harmonie verschiebt Farbe 1 die ganze Harmonie, die anderen Farben lassen sich einzeln verschieben, auch zur Mitte hin für eine blassere Farbe. Zufällige harmonische Farben wählt eine neue Grundfarbe und gibt jeder Farbe etwas eigenen Farbton, eigene Sättigung und Helligkeit, aber innerhalb der Harmonie. Ist Freie Wahl ausgewählt, wird auch eine zufällige Harmonie gewählt. Drücke mehrmals für neue Vorschläge oder nutze Rückgängig."], "colorPages": ["PDF-malen får i tillegg én side per tråd. Der er bare den tråden svart og resten lys grå, så det er lett å se hva som sys med hvilken tråd.", "PDF-skabelonen får desuden én side pr. tråd. Dér er kun den tråd sort og resten lysegrå, så det er let at se, hvad der sys med hvilken tråd.", "The PDF template also gets one page per thread, where only that thread is black and the rest is light grey, so it is easy to see what is sewn with which thread.", "PDF-mallen får dessutom en sida per tråd. Där är bara den tråden svart och resten ljusgrå, så det är lätt att se vad som sys med vilken tråd.", "Die PDF-Vorlage bekommt zusätzlich eine Seite pro Garn. Dort ist nur dieses Garn schwarz und der Rest hellgrau, sodass man leicht sieht, was mit welchem Garn genäht wird."], "tfAng": ["Vinkelen på linjene i fyllet, når fyllet er linjer eller rutenett. 0° er vannrett.", "Vinklen på linjerne i fyldet, når fyldet er linjer eller net. 0° er vandret.", "The angle of the fill lines when the fill is lines or a grid. 0° is horizontal.", "Vinkeln på linjerna i fyllningen när fyllningen är linjer eller rutnät. 0° är vågrätt.", "Der Winkel der Füll-Linien, wenn die Füllung Linien oder ein Gitter ist. 0° ist waagerecht."], "tfInset": ["Avstanden fra omrisset til der fyllet begynner. 0 lar generatoren velge en avstand som passer til rutestørrelsen.", "Afstanden fra omridset til der, hvor fyldet begynder. 0 lader generatoren vælge en afstand, der passer til rudestørrelsen.", "The distance from the outline to where the fill starts. 0 lets the generator choose a distance that suits the grid size.", "Avståndet från konturen till där fyllningen börjar. 0 låter generatorn välja ett avstånd som passar rutstorleken.", "Der Abstand vom Umriss bis zum Beginn der Füllung. Bei 0 wählt der Generator einen Abstand, der zur Rastergröße passt."], "tfStitch": ["Stingene i fyllet kan være kortere eller lengre enn i omrisset. 100 % er samme lengde.", "Stingene i fyldet kan være kortere eller længere end i omridset. 100 % er samme længde.", "Stitches in the fill can be shorter or longer than in the outline. 100% is the same length.", "Stygnen i fyllningen kan vara kortare eller längre än i konturen. 100 % är samma längd.", "Die Stiche in der Füllung können kürzer oder länger sein als im Umriss. 100 % ist dieselbe Länge."], "tfJit": ["Gjør avstanden mellom linjene eller ekkoene i fyllet litt ujevn, så det ser mer håndlaget ut. Omrisset endres ikke.", "Gør afstanden mellem linjerne eller ekkoerne i fyldet lidt ujævn, så det ser mere håndlavet ud. Omridset ændres ikke.", "Makes the spacing between the fill lines or echoes slightly uneven so it looks more handmade. The outline does not change.", "Gör avståndet mellan linjerna eller ekona i fyllningen lite ojämnt, så att det ser mer handgjort ut. Konturen ändras inte.", "Macht den Abstand zwischen den Linien oder Echos in der Füllung etwas ungleichmäßig, damit sie handgemachter wirkt. Der Umriss bleibt gleich."], "hSpread": ["Endrer avstanden mellom fargene i fargesirkelen. 100 % er den vanlige harmonien. Lavere tall gir farger som ligger nærmere hverandre, høyere tall sprer dem mer.", "Ændrer afstanden mellem farverne i farvecirklen. 100 % er den almindelige harmoni. Lavere tal giver farver, der ligger tættere på hinanden, højere tal spreder dem mere.", "Changes the distance between the colours on the colour wheel. 100% is the standard harmony. Lower values bring the colours closer together, higher values spread them further apart.", "Ändrar avståndet mellan färgerna i färgcirkeln. 100 % är den vanliga harmonin. Lägre tal ger färger som ligger närmare varandra, högre tal sprider dem mer.", "Ändert den Abstand zwischen den Farben im Farbkreis. 100 % ist die übliche Harmonie. Niedrigere Werte rücken die Farben näher zusammen, höhere verteilen sie weiter."], "ringIn": ["Hvor stort hullet i midten er, i prosent av ytterkanten.", "Hvor stort hullet i midten er, i procent af yderkanten.", "How large the hole in the middle is, as a percentage of the outer edge.", "Hur stort hålet i mitten är, i procent av ytterkanten.", "Wie groß das Loch in der Mitte ist, in Prozent des Außenrands."], "archAng": ["Hvor stor del av en sirkel buen dekker. 180° er en halv regnbue.", "Hvor stor en del af en cirkel buen dækker. 180° er en halv regnbue.", "How much of a circle the arch covers. 180° is a half rainbow.", "Hur stor del av en cirkel bågen täcker. 180° är en halv regnbåge.", "Wie viel eines Kreises der Bogen abdeckt. 180° ist ein halber Regenbogen."], "scN": ["Hvor mange buer kanten har. Få buer gir en blomst, mange gir en sky.", "Hvor mange buer kanten har. Få buer giver en blomst, mange giver en sky.", "How many scallops the edge has. Few give a flower, many give a cloud.", "Hur många bågar kanten har. Få bågar ger en blomma, många ger ett moln.", "Wie viele Bögen der Rand hat. Wenige ergeben eine Blume, viele eine Wolke."], "scDepth": ["Hvor dypt buene går inn mot midten.", "Hvor dybt buerne går ind mod midten.", "How deep the scallops reach towards the centre.", "Hur djupt bågarna går in mot mitten.", "Wie tief die Bögen zur Mitte reichen."], "crossW": ["Bredden på korsets armer i prosent av hele formen.", "Bredden på korsets arme i procent af hele formen.", "Width of the cross arms as a percentage of the whole shape.", "Bredden på korsets armar i procent av hela formen.", "Breite der Kreuzarme in Prozent der ganzen Form."], "sewGuide": ["Legger til sider bak i håndsøm-PDF-en med nummererte linjer og piler i syrekkefølge, og tips for mønsteret.", "Tilføjer sider bagerst i håndsynings-PDF'en med nummererede linjer og pile i syrækkefølge samt tips til mønsteret.", "Adds pages at the end of the hand-stitching PDF with numbered lines and arrows in sewing order, and tips for the pattern.", "Lägger till sidor sist i PDF:en för handsömnad med numrerade linjer och pilar i sömnadsordning samt tips för mönstret.", "Fügt am Ende der Handnäh-PDF Seiten mit nummerierten Linien und Pfeilen in Nährreihenfolge sowie Tipps zum Muster hinzu."], "redwork": ["Som Redwork i Ink/Stitch: linjer som henger sammen, sys i én streng som ender der den startet. Færre hopp og fester.", "Som Redwork i Ink/Stitch: linjer, der hænger sammen, sys i én streng, som ender, hvor den startede. Færre spring og hæftninger.", "Like Redwork in Ink/Stitch: connected lines are sewn as one strand that ends where it began. Fewer jumps and tie-offs.", "Som Redwork i Ink/Stitch: linjer som hänger ihop sys i en sträng som slutar där den började. Färre hopp och fästen.", "Wie Redwork in Ink/Stitch: Verbundene Linien werden in einem Strang genäht, der dort endet, wo er begann. Weniger Sprünge und Vernähstiche."]};
const hl=k=>{const e=HELP[k];return e?(e[{no:0,da:1,en:2,sv:3,de:4}[gLang]??0]||e[0]):''};
const hintKey=c=>c.t==='wheel'?'wheel':c.t==='pat'?'pattern':c.t==='svgload'?'svgload':c.k==='size'?(PAT[S.pattern].sl?'size_sl':PAT[S.pattern].kind==='st'?'size_st':'size_def'):c.k==='offY'?'':c.k;
function ctl(c){const h=ctl0(c);if(!h)return h;const t=hl(hintKey(c));return t?h+`<small class="hint">${esc(t)}</small>`:h}
function ctl0(c){if(c.when&&!c.when())return'';const l=tr(val(c.l)),v=c.get?c.get():S[c.k];
 if(c.t==='pat'){const g=t=>Object.entries(PAT).filter(([,p])=>!!p.t===t).map(([k,p])=>`<option value="${k}"${S.pattern===k?' selected':''}>${esc(tr(p.n))}</option>`).join('');
  return`<label class="row"><span>${tr('Mønster')}</span><select data-k="pattern"><optgroup label="${tr('Tradisjonell sashiko')}">${g(true)}</optgroup><optgroup label="${tr('Eksperimenterende sashiko')}">${g(false)}</optgroup></select></label>`}
 if(c.t==='note')return`<p class="note">${l}</p>`;
 if(c.t==='wheel')return`<div class="wheel"><canvas id="cwheel" width="440" height="440" role="img" aria-label="${esc(l)}"></canvas><div class="wsw">${COLS().map((h,i)=>`<button type="button" data-act="wsel" data-i="${i}" style="background:${h}" aria-pressed="${i===wSel}" aria-label="${esc(tr('Farge '+(i+1)))}">${i+1}</button>`).join('')}</div><label class="row"><span>${tr('Lyshet for valgt farge')}</span><input type="range" id="wv" min="5" max="100" step="1"></label>${B('hrand','Tilfeldige harmoniske farger')}${S.harmony!=='free'&&S.harmony!=='grey'?`<small class="whint">${tr('Dra farge 1 for å flytte hele harmonien. Dra en annen farge for å flytte bare den.')}</small>${B('hreset','Tilbakestill harmonien')}`:''}</div>`;
 if(c.t==='svgload')return`<button class="btn main" style="width:100%;margin:6px 0" type="button" data-act="svgload">${tr('Last inn SVG-fil med en lukket form')}</button><p class="note">${S.customName?esc(tr('Form fra')+' '+S.customName):esc(tr('Ingen fil lastet inn ennå – en sirkel vises så lenge.'))}</p>`;
 if(c.t==='variant')return`<button class="btn main" style="width:100%;margin:8px 0" type="button" data-act="variant">${tr('Ny tilfeldig variant av dette mønsteret')}</button>`;
 if(c.t==='sub')return`<h3 class="sub">${l}</h3>`;
 if(c.t==='tune')return PAT[S.pattern].kind==='loop'?'':`<button class="btn" style="width:100%;margin:6px 0" type="button" data-act="tune">${tr('Finn rutestørrelse med jevnest sting')}</button>`;
 if(c.t==='exp')return`<div class="exp">${isH()?B('pdf','PDF-mal 1:1',1)+B('sheet','PDF med innstillinger',1)+B('png','PNG av malen')+B('sim','Simulator'):isD()?B('svgInk','SVG for Ink/Stitch',1)+B('sheet','PDF med innstillinger',1)+B('png','PNG av broderiet')+B('sim','Simulator'):B('svgPlot','SVG for penplotter',1)+B('copy','Kopier SVG')+B('pdf','PDF 1:1')+B('sheet','PDF med innstillinger')+B('png','PNG')+B('sim','Simulator')}</div>`;
 if(c.t==='exp2')return`<h3 class="sub">${tr('Del designet')}</h3>${B('share','Kopier delingslenke')}<small class="hint" id="sharehint">${esc(tr('Den som åpner lenken, får akkurat samme design. Vises ikke designet, åpne lenken i nettleseren og ikke i en app.'))}</small><p class="note" id="sharemsg" role="status"></p><div id="sharebox">${shareBox()}</div><div class="exp">${B('json','Lagre innstillinger')+B('load','Hent innstillinger')+B('reset','Tilbakestill')}</div>${document.documentElement.hasAttribute('data-uten-nett')?'':`<h3 class="sub">${tr('Bruk uten nett')}</h3><div class="exp" style="margin:8px 0"><a class="btn" style="display:inline-flex;align-items:center;justify-content:center;color:inherit;text-decoration:none" href="https://github.com/UrticaDesign/UrticaOpenSashiko/releases/latest/download/UrticaOpenSashiko-uten-nett.html" target="_blank" rel="noopener">${tr('Last ned HTML-fil')}</a><a class="btn" style="display:inline-flex;align-items:center;justify-content:center;color:inherit;text-decoration:none" href="https://github.com/UrticaDesign/UrticaOpenSashiko/raw/main/uten-nett/UrticaOpenSashiko-uten-nett.zip" target="_blank" rel="noopener">${tr('Last ned zip-fil')}</a></div><small class="hint">${tr('Åpne HTML-filen i nettleseren på en datamaskin. Zip-filen er mindre, men må pakkes ut først. Alt virker uten nett.')}</small><small class="hint"><a href="${PAGE_URL}" target="_blank" rel="noopener">${tr('iPad: Åpne nettsiden i Safari')}</a>. ${tr('Legg den til på Hjem-skjermen, og åpne den én gang derfra mens du har nett. Da virker den også uten nett.')}</small>`}`;
 if(c.t==='sel')return`<label class="row"><span>${l}</span><select data-k="${c.k}">${val(c.o).map(([a,b])=>`<option value="${a}"${String(v)===String(a)?' selected':''}>${esc(tr(b))}</option>`).join('')}</select></label>`;
 if(c.t==='chk')return`<label class="row chk"><input type="checkbox" data-k="${c.k}"${v?' checked':''}><span>${l}</span></label>`;
 if(c.t==='col')return`<label class="row"><span>${l}</span><input type="color" data-k="${c.k}" value="${esc(v)}"></label>`;
 if(c.t==='txt')return`<label class="row"><span>${l}</span><input type="text" data-k="${c.k}" value="${esc(v)}" maxlength="40" autocomplete="off"></label>`;
 const mn=val(c.min),mx=val(c.max),st=val(c.step)||1;
 if(/^v[1-8]$/.test(c.k)&&mn===0&&mx===1&&st===1&&/\(\s*1\s*=/.test(val(c.l))){const on=+v===1,lb=l.replace(/\s*\(\s*1\s*=[^)]*\)\s*$/,'');return`<div class="row tgl"><span>${lb}</span><button type="button" class="btn tog" data-act="vtog" data-k="${c.k}" aria-pressed="${on}">${tr(on?'På':'Av')}</button></div>`}
 return`<div class="row"><label for="r-${c.k}">${l}</label><div class="pair"><input id="r-${c.k}" type="range" data-k="${c.k}" min="${mn}" max="${mx}" step="${st}" value="${v}"><input type="number" data-k="${c.k}" min="${mn}" max="${mx}" step="${st}" value="${v}" aria-label="${esc(l)}" inputmode="decimal"><em>${val(c.u)||''}</em>${c.btn?`<button type="button" data-act="${c.btn}">${tr('Ny')}</button>`:''}</div></div>`}
function renderPanel(){const pn=$('#panel');pn.querySelectorAll('details').forEach(d=>d.open?openSet.add(d.dataset.g):openSet.delete(d.dataset.g));
 const md=MODES.find(m=>m[0]===S.purpose)||MODES[0];
 $('#step1').innerHTML=`<section class="step0"><div class="sxhead"><h2><b>1</b> ${tr('Hva vil du lage?')}</h2>${sxSwitch()}</div><div class="mode" role="group" aria-label="Hva vil du lage?">${MODES.map(([id,t])=>`<button type="button" data-act="mode" data-v="${id}" aria-pressed="${S.purpose===id}">${tr(t)}</button>`).join('')}</div><p class="note mnote">${tr(md[2])}</p><small class="hint">${esc(hl('step1'))}</small></section>`;$('#draghint').textContent=hl('drag');dirBox();document.body.classList.toggle('simple',SIMPLE);if(SIMPLE){pn.innerHTML=simplePanel();sxThumbs();return}pn.innerHTML=G.filter(g=>!g[3]||g[3]()).map(([id,t,cs],i)=>`<details data-g="${id}"${openSet.has(id)?' open':''}><summary><b>${i+2}</b> ${tr(val(t))}</summary><div class="body">${cs.map(ctl).join('')}</div></details>`).join('');drawWheel()}
const STRUCT=new Set(['redwork','closeGaps','nColors','colorMode','harmony','sashikoRules','ratio','greyLine','orient','tmpl','view','pattern','format','shape','frameLines','spokeMode','joinFrame']);
function dirBox(){const b=$('#sewdir');b.hidden=!isH();b.querySelector('input').checked=!!S.sewDir;b.querySelector('span').textContent=tr(M&&M.dirs&&!M.dirs.length?'Mønsteret har ingen lange linjer å vise syretning for':'Røde streker viser syretningen')}
$('#sewdir input').addEventListener('change',e=>{S.sewDir=e.target.checked;const p=$('#panel [data-k="sewDir"]');if(p)p.checked=S.sewDir;changed()});
$('#panel').addEventListener('input',e=>{const el=e.target,k=el.dataset.k;if(!k)return;let v;
 if(el.type==='checkbox')v=el.checked;else if(el.type==='range'||el.type==='number'){v=parseFloat(el.value);if(isNaN(v))return}else if(typeof DEF[k]==='number'){v=parseFloat(el.value)}else v=el.value;
 const sync=(kk,vv)=>$('#panel').querySelectorAll(`[data-k="${kk}"]`).forEach(o=>{if(o!==el)o.value=vv});
 if(k==='shapeMM'){const[w,h]=shapeBase();S.shapeScale=Math.min(100,Math.max(30,v/w*100));sync('shapeScale',+S.shapeScale.toFixed(1));sync('shapeMM',el.value);const lb=$('label[for="r-shapeMM"]');if(lb)lb.textContent=tr(`Formens bredde i mm (høyde ${Math.round(h*S.shapeScale/100)} mm)`);changed();return}
 if(k==='shapeRot'&&S.rotTogether&&PAT[S.pattern].kind!=='loop'){S.rot=Math.round((((S.rot+v-S.shapeRot)%360)+360)%360);sync('rot',S.rot)}
 S[k]=v;if(k==='sewDir')dirBox();if(el.type==='range'||el.type==='number')sync(k,el.value);
  if(k==='shape'&&['half','quarter','ring','arch','drop','leaf','cloud','cross'].includes(v)){const[W0,H0]=dims(),ar=natAR(v);let w=W0*.8,hh=w/ar;if(hh>H0*.8){hh=H0*.8;w=hh*ar}S.rectW=Math.round(w);S.rectH=Math.round(hh)}
  if(k==='archAng'||k==='ringIn'){const ar=natAR(S.shape);if(S.shape==='arch'){S.rectH=Math.min(dims()[1],Math.round(S.rectW/ar));sync('rectH',S.rectH)}}
 if(k==='harmony'){hReset();const hc={compl:2,split:3,analog:3,triad:3,tetrad:4,square:4}[v];if(hc)S.nColors=hc;else if((v==='mono'||v==='grey')&&NC()<2)S.nColors=3}if(k==='harmony'||k==='nColors')applyHarmony(true);if(k==='thread'&&NC()>1)applyHarmony(false);if(/^c[2-6]$/.test(k)&&S.harmony==='grey'){S.harmony='free';sync('harmony','free');drawWheel()}else if(/^c[2-6]$/.test(k)&&S.harmony!=='free'&&NC()>1){hAdj(+k[1]-1,v);applyHarmony(false);S[k]=v}if(k==='hSpread'){applyHarmony(false);syncColors();drawWheel()}if(CKEYS.includes(k)){syncColors(el);drawWheel()}
 if(['stitch','ratio','sashikoRules'].includes(k))applyRules();
 if(k==='shapeScale'){const[w,h]=shapeBase();sync('shapeMM',Math.round(w*v/100));const lb=$('label[for="r-shapeMM"]');if(lb)lb.textContent=tr(`Formens bredde i mm (høyde ${Math.round(h*v/100)} mm)`)}
 if(k==='pattern')patDefaults(v)
 if(k==='shape'&&(v==='poly'||v==='star')){const[W0,H0]=dims();S.rectW=S.rectH=Math.round(Math.min(W0,H0)*.85)}
 if(k==='shape'&&v==='oval'){const[W0,H0]=dims();S.rectW=Math.round(Math.min(W0,H0)*.7);S.rectH=Math.round(Math.min(W0,H0)*.9)}
 if(k==='shape'&&v==='heart'){const[W0,H0]=dims();S.rectW=Math.round(Math.min(W0,H0)*.85);S.rectH=Math.round(Math.min(W0,H0)*.8)}
 if(k==='word'&&S.pattern!=='hitoWord'&&v.trim()){S.pattern='hitoWord';renderPanel();const w=$('#panel [data-k="word"]');if(w){w.focus();w.setSelectionRange(w.value.length,w.value.length)}}
 if(STRUCT.has(k))renderPanel();if(k==='format'||k==='orient'){Z.z=1;Z.px=Z.py=0;sizeStage()}changed()});

/* ---------- enkel modus: ferdige eksempler og få valg ----------
   Modusen lagres utenfor S, så Design-ID, lagrede design og delingslenker er uendret.
   Eksemplene er grønne i regelsjekken for alle tre formål, alle fire former og begge størrelser. */
let SIMPLE=false;try{SIMPLE=localStorage.getItem('sashiko-enkel')==='1'}catch(e){}
const SX=[['koshi',14,'rect',0],['waves',8,'circle',0],['yamagata',10,'hex',0],['kikko',20,'rect',1],['uroko',18,'circle',1],['kagome',18,'hex',1],['hishi',20,'heart',1],['shippo',18,'circle',2],['asanoha',13.25,'rect',2]];
const SXL=['Lett','Middels','Mer krevende'],SXS=[['rect','Firkant'],['circle','Sirkel'],['hex','Sekskant'],['heart','Hjerte']],SXF=[['140','Liten: 14 × 14 cm'],['200','Stor: 20 × 20 cm']];
const SXC=[['#1f2b4d','#f1ece1','Indigo med hvit tråd'],['#f1ece1','#1f2b4d','Hvit med indigo tråd'],['#f1ece1','#a82a1c','Hvit med rød tråd'],['#8f2a20','#f1ece1','Rød med hvit tråd'],['#2f4f43','#f1ece1','Grønn med hvit tråd'],['#2a2d34','#d9a93b','Mørk grå med gul tråd']];
const SXN={hand:['Skriv ut PDF-en i 100 %, og mål at 50 mm-streken stemmer.','Overfør linjene til stoffet med lysbord, kopipapir eller markeringspenn.','Sy linjene i rekkefølgen som syveiledningen i PDF-en viser.'],digital:['Åpne filen i Inkscape med Ink/Stitch, som lager maskinfilen.','Kontroller i Ink/Stitch-simulatoren, og prøvesy på en stoffrest først.'],plotter:['Åpne filen i programmet som styrer plotteren.','Test gjerne først med en billig penn på papir i samme størrelse.']};
/* innstillingene i et eksempel; o = det som beholdes fra designet */
function sxState([id,size],shape,o){const s0=S;S={...DEF,...o,shape};try{patDefaults(id);S.size=size;S.v1=(PAT[id].vars||[[]])[0][4]||0;sxDims();applyRules();return S}finally{S=s0}}
function sxDims(){if(S.shape==='heart'){const[W,H]=dims();S.rectW=Math.round(W*.85);S.rectH=Math.round(H*.8)}}
const sxKeep=()=>({purpose:S.purpose,view:S.view,format:['140','200'].includes(S.format)?S.format:DEF.format,fabric:S.fabric,thread:S.thread,frameColor:S.thread});
const SXK=['pattern','size','rot','count','v1','v2','v3','stretch','jitter','tmpl','shapeScale','shapeRot','frameLines','margin'];
const sxIs=x=>S.pattern===x[0]&&(o=>SXK.every(k=>S[k]===o[k]))(sxState(x,S.shape,sxKeep()));
/* små bilder av eksemplene, tegnet av samme kode som forhåndsvisningen */
const SXP={};let sxT=0;
function sxThumb(x){const s0=S,m0=M,N=264,c=document.createElement('canvas');c.width=c.height=N;try{S=sxState(x,x[2],{purpose:'hand',format:'140',view:'fabric',greyLine:false,threadW:1.1,stW:1.1});M=build();renderTo(c.getContext('2d'),N/M.W,0,0,{look:'fabric'});SXP[x[0]]=c.toDataURL()}finally{S=s0;M=m0}}
function sxThumbs(){clearTimeout(sxT);const x=SIMPLE&&SX.find(q=>!(q[0] in SXP));if(!x)return;sxT=setTimeout(()=>{try{sxThumb(x)}catch(e){console.error(e);SXP[x[0]]=''}const i=document.querySelector(`[data-act="sxex"][data-v="${x[0]}"] img`);if(i&&SXP[x[0]])i.src=SXP[x[0]];sxThumbs()},M?0:60)}
const SXE='data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
function simplePanel(){let n=1;const card=(t,h)=>`<section class="step0 sx"><h2><b>${++n}</b> ${tr(t)}</h2>${h}</section>`,seg=(act,L,cur,lab)=>`<div class="mode sx${L.length}" role="group" aria-label="${esc(tr(lab))}">${L.map(([v,t])=>`<button type="button" data-act="${act}" data-v="${v}" aria-pressed="${cur===v}">${esc(tr(t))}</button>`).join('')}</div>`;
 return card('Velg et eksempel',`<div class="sxg">${SX.map(x=>`<button type="button" data-act="sxex" data-v="${x[0]}" aria-pressed="${sxIs(x)}"><img src="${SXP[x[0]]||SXE}" alt=""><span>${esc(tr(PAT[x[0]].n))}</span>${isH()?`<small>${tr(SXL[x[3]])}</small>`:''}</button>`).join('')}</div>`)
 +card('Form og størrelse',seg('sxshape',SXS,S.shape,'Form')+seg('sxsize',SXF,S.format,'Størrelse'))
 +(isP()?'':card('Farger',`<div class="sxc">${SXC.map(([f,t,l],i)=>`<button type="button" data-act="sxcol" data-v="${i}" aria-pressed="${NC()<2&&S.fabric===f&&S.thread===t}" aria-label="${esc(tr(l))}" title="${esc(tr(l))}" style="background:${f};color:${t}"><i></i></button>`).join('')}</div>`+seg('sxview',isH()?[['template','Mal på papir'],['fabric','Ferdig sydd på stoff']]:[['paper','Svarte streker på hvitt'],['fabric','Stoff og tråd']],S.view,'Forhåndsvisning')))
 +card('Last ned',`<button type="button" class="btn sxdl" data-act="${isH()?'pdf':isD()?'svgInk':'svgPlot'}">${tr(isH()?'PDF-mal 1:1':isD()?'SVG for Ink/Stitch':'SVG for penplotter')}</button><ol class="sxn">${SXN[S.purpose].map(t=>`<li>${esc(tr(t))}</li>`).join('')}</ol><p class="note">${tr('Vil du endre mer? Designet blir med når du viser alle valg.')}</p><button type="button" class="btn" data-act="sxmode" data-v="0">${tr('Vis alle valg')}</button>`)}
const sxSwitch=()=>`<div class="mode sxsw" role="group" aria-label="${esc(tr('Hvor mange valg vises'))}">${[['1','Enkel modus'],['0','Alle valg']].map(([v,t])=>`<button type="button" data-act="sxmode" data-v="${v}" aria-pressed="${SIMPLE===(v==='1')}">${tr(t)}</button>`).join('')}</div>`;
function simpleAct(a,b){const v=b.dataset.v,redo=()=>{renderPanel();const f=document.querySelector(`[data-act="${a}"][data-v="${v}"]`);if(f)f.focus({preventScroll:true})};
 if(a==='sxmode'){SIMPLE=v==='1';try{localStorage.setItem('sashiko-enkel',v)}catch(e){}const far=b.closest('#panel');redo();sizeStage();paint();if(far)$('#step1').scrollIntoView();return}
 if(a==='sxex'){const x=SX.find(q=>q[0]===v);if(!x)return;S=sxState(x,x[2],sxKeep())}
 else if(a==='sxshape'){S.shape=v;sxDims()}
 else if(a==='sxsize'){const w=dims();S.format=v;const n=dims();if(FREE_SH.includes(S.shape)){S.rectW=Math.max(10,Math.round(S.rectW*n[0]/w[0]));S.rectH=Math.max(10,Math.round(S.rectH*n[1]/w[1]))}}
 else if(a==='sxcol'){const c=SXC[+v];if(!c)return;S.nColors=1;S.fabric=c[0];S.thread=S.frameColor=c[1];S.view='fabric'}
 else if(a==='sxview')S.view=v;
 redo();if(a!=='sxcol'&&a!=='sxview'){Z.z=1;Z.px=Z.py=0;sizeStage()}changed()}

/* fargesirkel */
let wSel=0,WIMG=null,wDrag=false;
function syncColors(skip){for(const k of CKEYS.concat(['frameColor']))$('#panel').querySelectorAll(`[data-k="${k}"]`).forEach(o=>{if(o!==skip)o.value=S[k]})}
function drawWheel(){const cv=document.getElementById('cwheel');if(!cv)return;const g=cv.getContext('2d'),N=cv.width,R=N/2-34,C=COLS();if(wSel>=C.length)wSel=0;
 if(!WIMG){WIMG=g.createImageData(N,N);const d=WIMG.data;for(let y=0;y<N;y++)for(let x=0;x<N;x++){const dx=x+.5-N/2,dy=y+.5-N/2,r=Math.hypot(dx,dy);if(r>R+1)continue;const n=parseInt(hsv2hex((Math.atan2(dy,dx)/D2R+360)%360,Math.min(1,r/R),1).slice(1),16),i=4*(y*N+x);d[i]=n>>16;d[i+1]=(n>>8)&255;d[i+2]=n&255;d[i+3]=r>R?Math.round(255*(R+1-r)):255}}
 g.clearRect(0,0,N,N);g.putImageData(WIMG,0,0);const pos=C.map(h=>{const[H,s]=hex2hsv(h);return[N/2+Math.cos(H*D2R)*s*R,N/2+Math.sin(H*D2R)*s*R]});
 if(S.harmony!=='free'&&pos.length>1){g.strokeStyle='rgba(20,25,40,.6)';g.lineWidth=4;g.beginPath();pos.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));if(pos.length>2)g.closePath();g.stroke()}
 pos.forEach((p,i)=>{g.beginPath();g.arc(p[0],p[1],i===wSel?30:22,0,7);g.fillStyle=C[i];g.fill();g.lineWidth=i===wSel?9:5;g.strokeStyle='#ffffff';g.stroke();g.lineWidth=2.5;g.strokeStyle='#1a2132';g.stroke();g.fillStyle=lum(C[i])>.35?'#1a2132':'#ffffff';g.font='bold 26px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(String(i+1),p[0],p[1]+1)});
 const v=document.getElementById('wv');if(v)v.value=Math.round(hex2hsv(C[wSel])[2]*100);
 document.querySelectorAll('[data-act="wsel"]').forEach(b=>{const i=+b.dataset.i;b.style.background=C[i]||'';b.style.color=lum(C[i]||'#000000')>.35?'#1a2132':'#ffffff';b.setAttribute('aria-pressed',String(i===wSel))})}
function setFromWheel(h,s){const k=CKEYS[wSel],[H0,,V]=hex2hsv(S[k]);
 if(S.harmony==='grey'&&wSel>0){const[h1,s1,v1]=hex2hsv(S.thread);S.thread=hsv2hex(h1+h-H0,s1,v1)}else if(S.harmony!=='free'&&wSel>0){S[k]=hsv2hex(h,s,Math.max(V,.15));hAdj(wSel,S[k])}else S[k]=hsv2hex(h,s,Math.max(V,.15));
 applyHarmony(false);syncColors();drawWheel();changed()}
const wPick=(cv,e)=>{const r=cv.getBoundingClientRect(),N=cv.width,R=N/2-34,x=(e.clientX-r.left)/r.width*N-N/2,y=(e.clientY-r.top)/r.height*N-N/2;return[(Math.atan2(y,x)/D2R+360)%360,Math.min(1,Math.hypot(x,y)/R)]};
$('#panel').addEventListener('pointerdown',e=>{const cv=e.target;if(cv.id!=='cwheel')return;e.preventDefault();const[h,s]=wPick(cv,e);let best=-1,bd=.17;COLS().forEach((c,i)=>{const[H,Sa]=hex2hsv(c),d=Math.hypot(Math.cos(H*D2R)*Sa-Math.cos(h*D2R)*s,Math.sin(H*D2R)*Sa-Math.sin(h*D2R)*s);if(d<bd){bd=d;best=i}});
 wDrag=true;try{cv.setPointerCapture(e.pointerId)}catch(err){}if(best>=0){wSel=best;drawWheel()}else setFromWheel(h,s)});
$('#panel').addEventListener('pointermove',e=>{if(!wDrag||e.target.id!=='cwheel')return;const[h,s]=wPick(e.target,e);setFromWheel(h,s)});
for(const ev of['pointerup','pointercancel'])$('#panel').addEventListener(ev,()=>{wDrag=false});
$('#panel').addEventListener('input',e=>{if(e.target.id!=='wv')return;const k=CKEYS[wSel],[h,s]=hex2hsv(S[k]);S[k]=hsv2hex(h,s,+e.target.value/100);if(wSel===0)applyHarmony(false);syncColors();drawWheel();changed()});

/* ---------- rekkefølge og eksport ---------- */
function revPiece(p){return{...p,st:p.st.slice().reverse().map(s=>s.slice().reverse()),pts:p.pts?p.pts.slice().reverse():p.pts}}
const startOf=p=>p.st.length?p.st[0][0]:p.pts[0],endOf=p=>p.st.length?p.st.at(-1).at(-1):p.closed?p.pts[0]:p.pts.at(-1);
function order(list,start){if(list.length<2||!S.optimize)return list;const cs=10,g=new Map(),K=(x,y)=>Math.floor(x/cs)*100003+Math.floor(y/cs);
 const ends=list.map(p=>[startOf(p),endOf(p)]);ends.forEach((e,i)=>{for(const q of e){const k=K(q[0],q[1]);let L=g.get(k);if(!L)g.set(k,L=[]);L.push(i)}});
 const used=new Uint8Array(list.length),out=[];let cur=start||[0,0],rmax=Math.ceil(Math.max(M.W,M.H)/cs)+3;
 for(let c=0;c<list.length;c++){let best=-1,bd=Infinity,rev=false;const ci=Math.floor(cur[0]/cs),cj=Math.floor(cur[1]/cs);
  const look=(i,j)=>{const L=g.get(i*100003+j);if(!L)return;for(const id of L){if(used[id])continue;const e=ends[id],d0=(cur[0]-e[0][0])**2+(cur[1]-e[0][1])**2,d1=(cur[0]-e[1][0])**2+(cur[1]-e[1][1])**2;if(d0<bd){bd=d0;best=id;rev=false}if(d1<bd){bd=d1;best=id;rev=true}}};
  for(let r=0;r<=rmax;r++){if(r===0)look(ci,cj);else{for(let i=ci-r;i<=ci+r;i++){look(i,cj-r);look(i,cj+r)}for(let j=cj-r+1;j<=cj+r-1;j++){look(ci-r,j);look(ci+r,j)}}if(best>=0&&Math.sqrt(bd)<=r*cs)break}
  if(best<0)for(let i=0;i<list.length;i++)if(!used[i]){best=i;break}
  used[best]=1;out.push(rev?revPiece(list[best]):list[best]);cur=rev?ends[best][0]:ends[best][1]}
 return out}
function improve(seq,bud=250){const n=seq.length;if(n<4)return seq;const st=seq.map(startOf),en=seq.map(endOf),fl=new Uint8Array(n),ix=seq.map((_,i)=>i),d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),t0=performance.now();let imp=true;
 while(imp&&performance.now()-t0<bud){imp=false;for(let i=1;i<n-1;i++)for(let j=i+1;j<Math.min(n,i+60);j++){const e=j+1<n?st[j+1]:null,bef=d(en[i-1],st[i])+(e?d(en[j],e):0),aft=d(en[i-1],en[j])+(e?d(st[i],e):0);
  if(aft<bef-1e-6){for(let x=i,y=j;x<y;x++,y--){[ix[x],ix[y]]=[ix[y],ix[x]];[st[x],st[y]]=[st[y],st[x]];[en[x],en[y]]=[en[y],en[x]];[fl[x],fl[y]]=[fl[y],fl[x]]}for(let x=i;x<=j;x++){[st[x],en[x]]=[en[x],st[x]];fl[x]^=1}imp=true}}}
 return ix.map((k,i)=>fl[i]?revPiece(seq[k]):seq[k])}
const travel=(list,c=[0,0])=>{let t=0;for(const p of list){const a=startOf(p);t+=Math.hypot(a[0]-c[0],a[1]-c[1]);c=endOf(p)}return t};
/* ---------- redwork (broderisymaskin) ----------
   Alle linjer som henger sammen, sys i én streng. Hver linje sys nøyaktig to ganger, én gang i hver retning,
   og strengen slutter der den begynte – samme prinsipp som Redwork i Ink/Stitch. */
const RW=()=>isD()&&!!S.redwork;
/* del linjene i alle kryss og berøringspunkter: punkter N og kanter E uten dobbeltlinjer */
function rwGraph(segs){const eps=.02,C=2,cell=(i,j)=>i*1000003+j,G=new Map(),n=segs.length,cuts=segs.map(()=>[0,1]);
 segs.forEach((s,id)=>{const flip=s[0]>s[2],x0=flip?s[2]:s[0],y0=flip?s[3]:s[1],x1=flip?s[0]:s[2],y1=flip?s[1]:s[3],w=x1-x0,a=Math.floor((x0-eps)/C),b=Math.floor((x1+eps)/C);
  for(let i=a;i<=b;i++){let u=y0,v=y1;if(w>1e-9){const t0=Math.max(0,Math.min(1,(i*C-eps-x0)/w)),t1=Math.max(0,Math.min(1,((i+1)*C+eps-x0)/w));u=y0+(y1-y0)*t0;v=y0+(y1-y0)*t1}
   const j1=Math.floor((Math.max(u,v)+eps)/C);for(let j=Math.floor((Math.min(u,v)-eps)/C);j<=j1;j++){const k=cell(i,j);let L=G.get(k);if(!L)G.set(k,L=[]);L.push(id)}}});
 const near=(s,x,y,k)=>{const dx=s[2]-s[0],dy=s[3]-s[1],l=dx*dx+dy*dy;if(l<1e-12)return;const t=((x-s[0])*dx+(y-s[1])*dy)/l;if(t>0&&t<1&&Math.hypot(s[0]+dx*t-x,s[1]+dy*t-y)<eps)cuts[k].push(t)};
 for(const L of G.values())for(let p=0;p<L.length;p++)for(let q=p+1;q<L.length;q++){const i=L[p],j=L[q],a=segs[i],b=segs[j];near(a,b[0],b[1],i);near(a,b[2],b[3],i);near(b,a[0],a[1],j);near(b,a[2],a[3],j);
  const ax=a[2]-a[0],ay=a[3]-a[1],bx=b[2]-b[0],by=b[3]-b[1],D=ax*by-ay*bx;if(Math.abs(D)<1e-9)continue;const cx=b[0]-a[0],cy=b[1]-a[1],t=(cx*by-cy*bx)/D,u=(cx*ay-cy*ax)/D;if(t>0&&t<1&&u>0&&u<1){cuts[i].push(t);cuts[j].push(u)}}
 const N=[],NG=new Map(),node=(x,y)=>{const i=Math.floor(x/eps),j=Math.floor(y/eps);for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const L=NG.get(cell(i+a,j+b));if(L)for(const k of L)if(Math.hypot(N[k][0]-x,N[k][1]-y)<eps)return k}
  const k=N.length;N.push([x,y]);const c=cell(i,j),L=NG.get(c);if(L)L.push(k);else NG.set(c,[k]);return k};
 const E=[],seen=new Set();for(let i=0;i<n;i++){const s=segs[i];let a=node(s[0],s[1]);for(const t of cuts[i].sort((x,y)=>x-y)){const b=node(s[0]+(s[2]-s[0])*t,s[1]+(s[3]-s[1])*t);if(b===a)continue;const k=a<b?a*4194304+b:b*4194304+a;if(!seen.has(k)){seen.add(k);E.push([a,b])}a=b}}
 const up=N.map((_,i)=>i),find=i=>{while(up[i]!==i)i=up[i]=up[up[i]];return i};for(const[a,b]of E)up[find(a)]=find(b);
 return{N,E,find,up}}
/* linjeender som nesten når en annen del (under 0,5 mm, som i Ink/Stitch), kobles til den */
function rwBridge({N,E,find,up},max=.5){const deg=new Uint32Array(N.length),C=2,G=new Map(),K=(i,j)=>i*1000003+j,out=[];E.forEach(([a,b],id)=>{deg[a]++;deg[b]++;const p=N[a],q=N[b],m=Math.max(1,Math.ceil(Math.hypot(p[0]-q[0],p[1]-q[1])/C));let last;for(let i=0;i<=m;i++){const k=K(Math.floor((p[0]+(q[0]-p[0])*i/m)/C),Math.floor((p[1]+(q[1]-p[1])*i/m)/C));if(k===last)continue;last=k;let L=G.get(k);if(!L)G.set(k,L=[]);L.push(id)}});
 for(let v=0;v<N.length;v++){if(deg[v]!==1)continue;const[x,y]=N[v],i=Math.floor(x/C),j=Math.floor(y/C);let best=null,bd=max;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(const id of G.get(K(i+a,j+b))||[]){const[e,f]=E[id];if(find(e)===find(v))continue;const p=N[e],q=N[f],dx=q[0]-p[0],dy=q[1]-p[1],t=Math.max(0,Math.min(1,((x-p[0])*dx+(y-p[1])*dy)/(dx*dx+dy*dy||1))),X=p[0]+dx*t,Y=p[1]+dy*t,d=Math.hypot(X-x,Y-y);if(d<bd){bd=d;best=[X,Y,e]}}
  if(best){out.push([x,y,best[0],best[1]]);up[find(v)]=find(best[2])}}
 return out}
/* fra linjer til strenger; from er der nåla står */
function redwork(list,from){const g=rwStrands(list,from),fx=list.filter(p=>p.fixed);if(!fx.length||g.length<=list.length)return g;
 /* løse sting (hitomezashi) har luft mellom seg: behold radene, og sy hvert sting fram og tilbake */
 const rows=fx.map(p=>({...p,st:p.st.map(s=>s.concat(s.slice(0,-1).reverse()))})),rest=list.filter(p=>!p.fixed),R=S.optimize?improve(order(rows,from)):rows;return rest.length?R.concat(rwStrands(rest,endOf(R.at(-1)))):R}
function rwStrands(list,from){const segs=[];for(const p of list){if(p.fixed||!p.pts||p.pts.length<2){for(const s of p.st)for(let i=1;i<s.length;i++)segs.push([s[i-1][0],s[i-1][1],s[i][0],s[i][1]])}else{const q=p.closed?p.pts.concat([p.pts[0]]):p.pts;for(let i=1;i<q.length;i++)segs.push([q[i-1][0],q[i-1][1],q[i][0],q[i][1]])}}
 let g=rwGraph(segs);if(PAT[S.pattern].kind!=='st'){const b=rwBridge(g);if(b.length)g=rwGraph(segs.concat(b))}
 const{N,E,find}=g,A=N.map(()=>[]);E.forEach(([a,b],i)=>{A[a].push(i,b);A[b].push(i,a)});
 const cs=10,NG=new Map(),K=(i,j)=>i*100003+j,left=new Set();N.forEach((p,i)=>{if(!A[i].length)return;left.add(find(i));const k=K(Math.floor(p[0]/cs),Math.floor(p[1]/cs));let L=NG.get(k);if(!L)NG.set(k,L=[]);L.push(i)});
 const used=new Uint8Array(E.length),vis=new Uint8Array(N.length),out=[];let cur=from||[0,0],next=0;const rmax=Math.ceil(Math.max(M.W,M.H)/cs)+3;
 const pick=()=>{if(!S.optimize){while(!left.has(find(next))||!A[next].length)next++;return next}let best=-1,bd=Infinity;const ci=Math.floor(cur[0]/cs),cj=Math.floor(cur[1]/cs),look=(i,j)=>{const k=K(i,j),L=NG.get(k);if(!L)return;const R=L.filter(v=>left.has(find(v)));if(R.length<L.length)NG.set(k,R);for(const v of R){const d=Math.hypot(N[v][0]-cur[0],N[v][1]-cur[1]);if(d<bd){bd=d;best=v}}};
  for(let r=0;r<=rmax&&!(best>=0&&bd<=(r-1)*cs);r++)for(let i=-r;i<=r;i++)if(Math.abs(i)===r)for(let j=-r;j<=r;j++)look(ci+i,cj+j);else{look(ci+i,cj-r);look(ci+i,cj+r)}
  if(best<0)for(const c of left){best=c;break}return best};
 while(left.size){const s0=pick();left.delete(find(s0));vis[s0]=1;const st=[[s0,0,0]],w=[s0];
  while(st.length){const[v,dx,dy]=st.at(-1),L=A[v];let bi=-1,bs=-9;for(let i=0;i<L.length;i+=2){if(used[L[i]])continue;const q=N[L[i+1]],x=q[0]-N[v][0],y=q[1]-N[v][1],c=(x*dx+y*dy)/(Math.hypot(x,y)||1);if(c>bs){bs=c;bi=i}}
   if(bi<0){st.pop();if(st.length)w.push(st.at(-1)[0]);continue}
   const u=L[bi+1],l=Math.hypot(N[u][0]-N[v][0],N[u][1]-N[v][1])||1;used[L[bi]]=1;w.push(u);if(vis[u])w.push(v);else{vis[u]=1;st.push([u,(N[u][0]-N[v][0])/l,(N[u][1]-N[v][1])/l])}}
  /* punkter midt på en rett strekning trengs ikke i filen */
  const pts=w.filter((v,i)=>{if(v===s0||A[v].length!==4||w[i-1]===w[i+1])return true;const a=N[w[i-1]],b=N[w[i+1]],p=N[v];return Math.abs((p[0]-a[0])*(b[1]-a[1])-(p[1]-a[1])*(b[0]-a[0]))>1e-3*Math.hypot(b[0]-a[0],b[1]-a[1])}).map(v=>N[v]);
  out.push({pts,st:[],closed:false,layer:list[0].layer,c:list[0].c});cur=N[s0]}
 return out}
/* rammen blir med i strengen når den har samme trådfarge som mønsteret */
function layersRW(pat,fr){const n=NC(),G=[],C=COLS();let last=[0,0],withFrame=-1;for(let c=0;c<n;c++){const L=pat.filter(p=>Math.min(n-1,p.c|0)===c);if(L.length)G.push([c,L])}
 if(fr.length){withFrame=G.findIndex(g=>C[g[0]].toLowerCase()===S.frameColor.toLowerCase());if(withFrame>=0){G[withFrame][1]=G[withFrame][1].concat(fr);fr=[]}}
 for(const g of G){g[1]=redwork(g[1],last);last=endOf(g[1].at(-1))}if(fr.length)fr=redwork(fr,last);
 return{groups:G,pat:G.flatMap(g=>g[1]),fr,withFrame}}
let LCM=null;
function layersC(){const k=S.optimize+"|"+NC()+(RW()?'|redwork|'+[...COLS(),S.frameColor]:'');if(LCM&&LCM.M===M&&LCM.k===k)return LCM.v;const v=layersC0();LCM={M,k,v};return v}
function layersC0(){const ok=p=>p.st.length||(!p.fixed&&p.pts&&p.pts.length>1),pat=M.pieces.filter(p=>p.layer==='pattern'&&ok(p));let fr=M.pieces.filter(p=>p.layer==='frame'&&ok(p));if(RW())return layersRW(pat,fr);const n=NC(),G=[];
 for(let c=0;c<n;c++){const L=pat.filter(p=>Math.min(n-1,p.c|0)===c);if(L.length)G.push([c,L])}
 if(S.optimize){let last=[0,0];const bud=250/Math.max(1,G.length);for(const g of G){g[1]=improve(order(g[1],last),bud);last=endOf(g[1].at(-1))}fr=improve(order(fr,last))}
 return{groups:G,pat:G.flatMap(g=>g[1]),fr}}
function layers(){const L=layersC();return[L.pat,L.fr]}
const f3=n=>+n.toFixed(3);
const dPts=p=>'M'+p.map(q=>f3(q[0])+' '+f3(q[1])).join(' L');
const PTX={"Små mellomrom lukket": ["Små mellomrom lukket", "Små mellemrum lukket", "Small gaps closed", "Små mellanrum stängda", "Kleine Lücken geschlossen"], "opptil": ["opptil", "op til", "up to", "upp till", "bis"], "Formål": ["Formål", "Formål", "Purpose", "Syfte", "Zweck"], "Format": ["Format", "Format", "Format", "Format", "Format"], "Form": ["Form", "Form", "Shape", "Form", "Form"], "Mønster": ["Mønster", "Mønster", "Pattern", "Mönster", "Muster"], "Rutestørrelse": ["Rutestørrelse", "Rudestørrelse", "Grid size", "Rutstorlek", "Rastergröße"], "rotert": ["rotert", "roteret", "rotated", "roterad", "gedreht"], "rotasjon": ["rotasjon", "rotation", "rotation", "rotation", "Drehung"], "forskyvning": ["forskyvning", "forskydning", "shift", "förskjutning", "Versatz"], "tradisjonelt": ["tradisjonelt", "traditionelt", "traditional", "traditionellt", "traditionell"], "nytt": ["nytt", "nyt", "new", "nytt", "neu"], "Strekk loddrett": ["Strekk loddrett", "Stræk lodret", "Vertical stretch", "Sträck lodrätt", "Senkrecht strecken"], "Midten": ["Midten", "Midten", "Centre", "Mitten", "Mitte"], "Eiker": ["Eiker", "Eger", "Spokes", "Ekrar", "Speichen"], "jevn avstand ca.": ["jevn avstand ca.", "jævn afstand ca.", "even spacing about", "jämnt avstånd ca", "gleichmäßiger Abstand ca."], "fast antall": ["fast antall", "fast antal", "fixed number", "fast antal", "feste Anzahl"], "Bølger": ["Bølger", "Bølger", "Waves", "Vågor", "Wellen"], "høyde": ["høyde", "højde", "height", "höjd", "Höhe"], "lengde": ["lengde", "længde", "length", "längd", "Länge"], "Frø": ["Frø", "Frø", "Seed", "Frö", "Saat"], "Ord": ["Ord", "Ord", "Word", "Ord", "Wort"], "Luft der stingene møtes": ["Luft der stingene møtes", "Luft hvor stingene mødes", "Space where stitches meet", "Luft där stygnen möts", "Abstand, wo sich Stiche treffen"], "Sting / mellomrom": ["Sting / mellomrom", "Sting / mellemrum", "Stitch / gap", "Stygn / mellanrum", "Stich / Lücke"], "min. avstand i kryss": ["min. avstand i kryss", "min. afstand i kryds", "min. distance at crossings", "min. avstånd i korsningar", "Mindestabstand an Kreuzungen"], "Faktiske sting": ["Faktiske sting", "Faktiske sting", "Actual stitches", "Faktiska stygn", "Tatsächliche Stiche"], "sting": ["sting", "sting", "stitches", "stygn", "Stiche"], "Hjørner": ["Hjørner", "Hjørner", "Corners", "Hörn", "Ecken"], "sting over hjørnet": ["sting over hjørnet", "sting over hjørnet", "stitch across the corner", "stygn över hörnet", "Stich über die Ecke"], "mellomrom i hjørnet": ["mellomrom i hjørnet", "mellemrum i hjørnet", "gap at the corner", "mellanrum i hörnet", "Lücke in der Ecke"], "Rammelinjene i hjørnene": ["Rammelinjene i hjørnene", "Rammelinjerne i hjørnerne", "Frame lines at corners", "Ramlinjerna i hörnen", "Rahmenlinien in den Ecken"], "separate linjer": ["separate linjer", "separate linjer", "separate lines", "separata linjer", "getrennte Linien"], "diagonal i hjørnene": ["diagonal i hjørnene", "diagonal i hjørnerne", "diagonal at corners", "diagonal i hörnen", "Diagonale in den Ecken"], "én sammenhengende linje": ["én sammenhengende linje", "én sammenhængende linje", "one continuous line", "en sammanhängande linje", "eine durchgehende Linie"], "Linjer": ["Linjer", "Linjer", "Lines", "Linjer", "Linien"], "sammenhengende linjer, ca.": ["sammenhengende linjer, ca.", "sammenhængende linjer, ca.", "continuous lines, about", "sammanhängande linjer, ca", "durchgehende Linien, ca."], "Ramme": ["Ramme", "Ramme", "Frame", "Ram", "Rahmen"], "linje(r)": ["linje(r)", "linje(r)", "line(s)", "linje(r)", "Linie(n)"], "fra kanten": ["fra kanten", "fra kanten", "from the edge", "från kanten", "vom Rand"], "mellom": ["mellom", "mellem", "apart", "emellan", "Abstand"], "mønsteret går helt ut til rammen": ["mønsteret går helt ut til rammen", "mønsteret går helt ud til rammen", "pattern reaches the frame", "mönstret går ända ut till ramen", "Muster reicht bis zum Rahmen"], "luft til mønsteret": ["luft til mønsteret", "luft til mønsteret", "space to the pattern", "luft till mönstret", "Abstand zum Muster"], "ingen, marg": ["ingen, marg", "ingen, margen", "none, margin", "ingen, marginal", "keiner, Rand"], "Tråd": ["Tråd", "Tråd", "Thread", "Tråd", "Garn"], "ca.": ["ca.", "ca.", "about", "ca", "ca."], "omtrent": ["omtrent", "omkring", "roughly", "ungefär", "etwa"], "nøste(r) à": ["nøste(r) à", "nøgle(r) à", "skein(s) of", "härva/or à", "Strang/Stränge à"], "Linjetype": ["Linjetype", "Linjetype", "Line type", "Linjetyp", "Linientyp"], "mal med linjer og stingforslag": ["sashiko-sting med lys grå linje bak", "sashiko-sting med lysegrå linje bag", "sashiko stitches with a light grey line behind", "sashikostygn med ljusgrå linje bakom", "Sashiko-Stiche mit hellgrauer Linie dahinter"], "tegnet mønstermal (heltrukne linjer)": ["tegnet mønstermal (heltrukne linjer)", "tegnet mønsterskabelon (hele linjer)", "drawn pattern template (solid lines)", "ritad mönstermall (heldragna linjer)", "gezeichnete Mustervorlage (durchgezogene Linien)"], "stiplede sashiko-sting": ["sashiko-sting (stiplet)", "sashiko-sting (stiplet)", "sashiko stitches (dashed)", "sashikostygn (streckade)", "Sashiko-Stiche (gestrichelt)"], "løpesting": ["løpesting", "løbesting", "running stitch", "raksöm", "Geradstich"], "hvert sting": ["hvert sting", "hvert sting", "each stitch", "varje stygn", "jeder Stich"], "ganger": ["ganger", "gange", "times", "gånger", "-mal"], "klipp etter hver linje": ["klipp etter hver linje", "klip efter hver linje", "trim after each line", "klipp efter varje linje", "Abschneiden nach jeder Linie"], "optimalisert rekkefølge": ["optimalisert rekkefølge", "optimeret rækkefølge", "optimised order", "optimerad ordning", "optimierte Reihenfolge"], "Penplotter": ["Penplotter", "Penplotter", "Pen plotter", "Pennplotter", "Stiftplotter"], "sammenhengende linjer": ["sammenhengende linjer", "sammenhængende linjer", "continuous lines", "sammanhängande linjer", "durchgehende Linien"], "penn": ["penn", "pen", "pen", "penna", "Stift"], "omriss som eget lag": ["omriss som eget lag", "omrids som eget lag", "outline as its own layer", "kontur som eget lager", "Umriss als eigene Ebene"], "UrticaOpenSashiko – innstillinger": ["UrticaOpenSashiko – innstillinger", "UrticaOpenSashiko – indstillinger", "UrticaOpenSashiko – settings", "UrticaOpenSashiko – inställningar", "UrticaOpenSashiko – Einstellungen"], "Innstillinger": ["Innstillinger", "Indstillinger", "Settings", "Inställningar", "Einstellungen"], "Tips for håndsøm": ["Tips for håndsøm", "Tips til håndsyning", "Hand-stitching tips", "Tips för handsömnad", "Tipps zum Handnähen"], "tip1": ["Bruk sashikotråd og en lang sashikonål. Ha flere sting på nålen før du trekker gjennom.", "Brug sashikotråd og en lang sashikonål. Tag flere sting på nålen, før du trækker igennem.", "Use sashiko thread and a long sashiko needle. Load several stitches on the needle before pulling through.", "Använd sashikotråd och en lång sashikonål. Ta flera stygn på nålen innan du drar igenom.", "Verwende Sashiko-Garn und eine lange Sashiko-Nadel. Nimm mehrere Stiche auf die Nadel, bevor du durchziehst."], "tip2": ["Sy alle linjer i samme retning først, deretter neste retning.", "Sy alle linjer i samme retning først, derefter næste retning.", "Stitch all lines in one direction first, then the next direction.", "Sy alla linjer i samma riktning först, sedan nästa riktning.", "Nähe zuerst alle Linien in einer Richtung, dann die nächste Richtung."], "tip3": ["La et mellomrom der linjene krysser, slik malen viser.", "Lad et mellemrum være, hvor linjerne krydser, som skabelonen viser.", "Leave a gap where lines cross, as the template shows.", "Lämna ett mellanrum där linjerna korsar, som mallen visar.", "Lasse eine Lücke, wo sich Linien kreuzen, wie die Vorlage zeigt."], "tip4": ["Legg en løkke på 1–2 cm på baksiden hver gang du snur. Tråden kan krympe i vask, og løkken gjør at stoffet ikke rynker seg.", "Læg en løkke på 1–2 cm på bagsiden, hver gang du vender. Tråden kan krympe i vask, og løkken gør, at stoffet ikke rynker.", "Leave a 1–2 cm loop on the back every time you turn. The thread can shrink in the wash, and the loop keeps the fabric from puckering.", "Lämna en ögla på 1–2 cm på baksidan varje gång du vänder. Tråden kan krympa i tvätten, och öglan gör att tyget inte rynkar sig.", "Lass bei jeder Wendung auf der Rückseite eine Schlaufe von 1–2 cm. Das Garn kann beim Waschen einlaufen, und die Schlaufe verhindert, dass sich der Stoff kräuselt."], "Laget": ["Laget", "Lavet", "Made", "Skapad", "Erstellt"], "kl.": ["kl.", "kl.", "at", "kl.", "um"], "scale": ["50 mm – mål streken for å sjekke at utskriften er 1:1 (100 %)", "50 mm – mål stregen for at tjekke, at udskriften er 1:1 (100 %)", "50 mm – measure the bar to check the print is 1:1 (100 %)", "50 mm – mät strecket för att kontrollera att utskriften är 1:1 (100 %)", "50 mm – miss die Linie, um zu prüfen, dass der Druck 1:1 (100 %) ist"], "ark": ["ark", "ark", "sheet", "ark", "Blatt"], "av": ["av", "af", "of", "av", "von"], "rad": ["rad", "række", "row", "rad", "Reihe"], "kolonne": ["kolonne", "kolonne", "column", "kolumn", "Spalte"], "overlapp, legg arkene kant mot stiplet linje": ["overlapp, legg arkene kant mot stiplet linje", "overlap, læg arkene kant mod stiplet linje", "overlap, line the sheets up with the dashed line", "överlapp, lägg arken kant mot streckad linje", "Überlappung, Blätter an der gestrichelten Linie ausrichten"], "tegningen er skalert": ["tegningen er skalert", "tegningen er skaleret", "drawing scaled to", "ritningen är skalad", "Zeichnung skaliert auf"], "mal for håndsøm": ["mal for håndsøm", "skabelon til håndsyning", "hand-stitching template", "mall för handsömnad", "Vorlage zum Handnähen"], "OK": ["OK", "OK", "OK", "OK", "OK"], "Obs": ["Obs", "Obs", "Note", "Obs", "Hinweis"], "Feil": ["Feil", "Fejl", "Error", "Fel", "Fehler"], "stiplet": ["stiplet", "stiplet", "dashed", "streckad", "gestrichelt"], "hjørner": ["hjørner", "hjørner", "corners", "hörn", "Ecken"], "spisser": ["spisser", "spidser", "points", "spetsar", "Zacken"], "rawsvg": ["SVG-filene fra UrticaOpenSashiko er «rå» filer. Åpne og kontroller dem i Inkscape eller et annet vektortegneprogram før de brukes på broderisymaskin, penplotter eller annet utstyr.", "SVG-filerne fra UrticaOpenSashiko er »rå« filer. Åbn og kontrollér dem i Inkscape eller et andet vektortegneprogram, før de bruges på broderisymaskine, penplotter eller andet udstyr.", "The SVG files from UrticaOpenSashiko are “raw” files. Open and check them in Inkscape or another vector drawing program before using them on an embroidery machine, pen plotter or other equipment.", "SVG-filerna från UrticaOpenSashiko är ”råa” filer. Öppna och kontrollera dem i Inkscape eller ett annat vektorritprogram innan de används i broderimaskin, pennplotter eller annan utrustning.", "Die SVG-Dateien von UrticaOpenSashiko sind „rohe“ Dateien. Öffne und prüfe sie in Inkscape oder einem anderen Vektorzeichenprogramm, bevor du sie mit Stickmaschine, Stiftplotter oder anderen Geräten verwendest."], "Merk": ["Merk", "Bemærk", "Note", "Obs", "Hinweis"], "pdfvec": ["Designet i PDF-filene er en vektortegning. PDF-en kan åpnes i Inkscape eller et annet vektortegneprogram, og når teksten slettes, kan designet brukes direkte som vektordesign.", "Designet i PDF-filerne er en vektortegning. PDF'en kan åbnes i Inkscape eller et andet vektortegneprogram, og når teksten slettes, kan designet bruges direkte som vektordesign.", "The design in the PDF files is a vector drawing. The PDF can be opened in Inkscape or another vector drawing program, and once the text is deleted, the design can be used directly as a vector design.", "Designen i PDF-filerna är en vektorritning. PDF:en kan öppnas i Inkscape eller ett annat vektorritprogram, och när texten raderas kan designen användas direkt som vektordesign.", "Das Design in den PDF-Dateien ist eine Vektorzeichnung. Die PDF kann in Inkscape oder einem anderen Vektorzeichenprogramm geöffnet werden, und wenn der Text gelöscht wird, lässt sich das Design direkt als Vektordesign verwenden."], "minimerte pennløft": ["minimerte pennløft", "minimerede penløft", "minimised pen lifts", "minimerade pennlyft", "minimierte Stiftanhebungen"], "redwork, to ganger over hver linje": ["redwork, to ganger over hver linje", "redwork, to gange over hver linje", "redwork, twice over each line", "redwork, två gånger över varje linje", "Redwork, zweimal über jede Linie"], "klipp etter hver streng": ["klipp etter hver streng", "klip efter hver streng", "trim after each strand", "klipp efter varje sträng", "Schnitt nach jedem Strang"]};
const X=k=>{const e=PTX[k];return e?(e[{no:0,da:1,en:2,sv:3,de:4}[gLang]??0]||e[0]):k},loc=()=>({no:'nb-NO',da:'da-DK',en:'en-GB',sv:'sv-SE',de:'de-DE'}[gLang]||'nb-NO');
function designId(){const o={...S};{const pv=(PAT[o.pattern]||{}).vars||[];for(let n=4;n<=8;n++){const v=pv[n-1];if(!v||o['v'+n]===v[4])delete o['v'+n]}}if(o.warpV===1||!(o.jitter>0))delete o.warpV;for(const k of['view','sewDir','showOrder','problems','guides','pngDpi','pngClear','tile','settingsPage','sewGuide'])delete o[k];for(const k of['ringIn','archAng','scN','scDepth','crossW'])if(o[k]===DEF[k])delete o[k];if(!o.redwork||o.purpose!=='digital')delete o.redwork;if(!o.closeGaps||o.purpose==='hand'){delete o.closeGaps;delete o.closeMax}if(!(o.nColors>1))for(const k of['nColors','colorMode','c2','c3','c4','c5','c6','harmony','colorBand','colorAng','colorSeed','colorPages'])delete o[k];for(const k of['tfAng','tfInset','tfStitch','tfJit','hSpread','hd2','hd3','hd4','hd5','hd6','hs2','hs3','hs4','hs5','hs6'])if(o[k]===DEF[k]||(k[0]==='h'&&!(o.nColors>1)))delete o[k];const t=JSON.stringify(o);let h1=2166136261,h2=5381;for(let i=0;i<t.length;i++){const c=t.charCodeAt(i);h1=Math.imul(h1^c,16777619);h2=(Math.imul(h2,33)+c)|0}return'SG-'+((h1>>>0).toString(36).slice(-4)+(h2>>>0).toString(36).slice(-4)).toUpperCase()}
function applyRules(){if(!S.sashikoRules)return;S.stitch=Math.min(5,Math.max(3,S.stitch));S.gap=Math.round(S.stitch/(S.ratio==='3:2'?1.5:2)*10)/10}
function settingsList(){const P=PAT[S.pattern],[W,H]=dims(),nF=+S.frameLines;const L=[
 ['Design-ID',designId()],[X('Formål'),tr((MODES.find(m=>m[0]===S.purpose)||MODES[0])[1])],[X('Format'),`${tr(FORMATS[S.format][2])} – ${W} × ${H} mm`],[X('Form'),`${tr(SHAPES.find(s=>s[0]===S.shape)[1])}${S.cornerR>0&&RND_SH.includes(S.shape)?` (r ${S.cornerR} mm)`:''}, ${FREE_SH.includes(S.shape)?`${Math.min(S.rectW,W)} × ${Math.min(S.rectH,H)} mm`+(S.shape==='custom'&&S.customName?`, ${S.customName}`:S.shape==='poly'?`, ${S.polyN} ${X('hjørner')}`:S.shape==='star'?`, ${S.starN} ${X('spisser')}, ${S.starInner} %`:S.shape==='heart'?`, ${S.heartNotch} / ${S.heartLen} / ${S.heartRound} / ${S.heartSkew} %`:S.shape==='oval'&&S.ovalEgg?`, ${S.ovalEgg} %`:''):S.shapeScale+' %'}, ${X('rotert')} ${S.shapeRot}°`],
 [X('Mønster'),`${tr(P.n)} (${X(P.t?'tradisjonelt':'nytt')})`],[X('Rutestørrelse'),`${S.size} mm, ${X('rotasjon')} ${S.rot}°, ${X('forskyvning')} ${S.offX} / ${S.offY} mm`]];
 if(P.cnt)L.push([tr(P.cnt[0]),String(S.count)]);if(P.vars)P.vars.forEach((v,i)=>L.push([tr(v[0]),S['v'+(i+1)]+(v[5]?' '+v[5]:'')]));if(S.stretch!==100)L.push([X('Strekk loddrett'),S.stretch+' %']);if(S.pattern==='web')L.push([X('Midten'),`radius ${S.webCenter} mm`]);if(S.pattern==='web')L.push([X('Eiker'),S.spokeMode==='dist'?`${X('jevn avstand ca.')} ${S.spokeDist} mm`:X('fast antall')]);if(P.wave)L.push([X('Bølger'),`${X('høyde')} ${S.amp} mm, ${X('lengde')} ${S.wave} mm, ${X('forskyvning')} ${S.phase}°`]);if(P.seed||S.jitter>0)L.push([X('Frø'),String(S.seed)]);if(P.word)L.push([X('Ord'),S.word]);if(P.kind==='st')L.push([X('Luft der stingene møtes'),(CG()?0:S.hitoInset)+' mm']);
 if(CG()&&!['loop','st'].includes(P.kind))L.push([X('Små mellomrom lukket'),`${X('opptil')} ${S.closeMax} mm`]);
 if(NC()>1){const cs=M&&M.cstats,tot=cs?cs.reduce((t,x)=>t+x.len,0)||1:1;L.push([tr('Farger'),`${NC()} – ${tr((CMODES.find(m=>m[0]===S.colorMode)||CMODES[0])[1])}${['zone','stripe'].includes(S.colorMode)?`, ${S.colorBand} mm`:''}${S.colorMode==='stripe'?`, ${S.colorAng}°`:''}${S.colorMode==='rand'?`, ${X('Frø')} ${S.colorSeed}`:''}${S.harmony!=='free'?`; ${tr((HARMS.find(h=>h[0]===S.harmony)||HARMS[0])[1])}`:''}; `+COLS().map((h,i)=>`${i+1}: ${h}`+(cs&&cs[i]?` (${X('ca.')} ${fmtL(asLines()?cs[i].len/1000:(M.thread||0)*cs[i].len/tot,1)} m)`:'')).join(', ')])}
 if(isH()&&S.tmpl!=='lines')L.push([X('Sting / mellomrom'),`${S.stitch} mm / ${S.gap} mm${S.sashikoRules&&PAT[S.pattern].kind!=='st'?` (${S.ratio})`:''}, ${X('min. avstand i kryss')} ${S.nodeDist} mm`],[X('Faktiske sting'),`${fmtL(M.mn)}–${fmtL(M.mx)} mm, ${M.n} ${X('sting')}`],[X('Hjørner'),X(S.cornerMode==='stitch'?'sting over hjørnet':'mellomrom i hjørnet')]);else L.push([X('Linjer'),`${fmtL(M.n,0)} ${X('sammenhengende linjer, ca.')} ${fmtL(M.line/1000,1)} m`]);
 if(nF>1)L.push([X('Rammelinjene i hjørnene'),X({sep:'separate linjer',diag:'diagonal i hjørnene',spiral:'én sammenhengende linje'}[S.frameCorner])]);
 L.push([X('Ramme'),nF?`${nF} ${plz(nF,X('linje(r)'))}, ${S.margin} mm ${X('fra kanten')}, ${S.frameSpacing} mm ${X('mellom')}, `+(S.joinFrame?X('mønsteret går helt ut til rammen'):`${S.framePad} mm ${X('luft til mønsteret')}`):`${X('ingen, marg')} ${S.margin} mm`],
 ...(isH()?[[X('Tråd'),`${X('ca.')} ${fmtL(M.thread,1)} m, ${X('omtrent')} ${plf(Math.max(1,Math.ceil(M.thread/S.skein))+' '+X('nøste(r) à'))} ${S.skein} m`],[X('Linjetype'),X({both:'mal med linjer og stingforslag',lines:'tegnet mønstermal (heltrukne linjer)',stitches:'stiplede sashiko-sting'}[TM()])]]:isD()?[['Ink/Stitch',`${RW()?X('redwork, to ganger over hver linje')+', ':''}${X('løpesting')} ${S.inkLen} mm${RW()?'':`, ${X('hvert sting')} ${2*S.bean+1} ${X('ganger')}`}${S.trim?', '+X(RW()?'klipp etter hver streng':'klipp etter hver linje'):''}${S.optimize?', '+X('optimalisert rekkefølge'):''}`]]:[[X('Penplotter'),`${S.plotPct<100?`${X('stiplet')} ${S.plotPct} % (${S.plotDash} mm)`:X('sammenhengende linjer')}, ${X('penn')} ${S.penW} mm${S.minLift>0?', '+X('minimerte pennløft')+' '+S.minLift+' %':''}${S.optimize?', '+X('optimalisert rekkefølge'):''}${S.outline?', '+X('omriss som eget lag'):''}`]]));return L}
function head(W,H,title){return`<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" xmlns:inkstitch="http://inkstitch.org/namespace" width="${W}mm" height="${H}mm" viewBox="0 0 ${W} ${H}">\n<title>${esc(title)}</title>\n<desc>${esc(settingsList().map(r=>r.join(': ')).join('\n'))}</desc>\n<metadata><sashiko-generator>${esc(JSON.stringify(S))}</sashiko-generator></metadata>\n`}
const layer=(id,name,style,body)=>`<g id="${id}" inkscape:groupmode="layer" inkscape:label="${esc(name)}" style="${style}">\n${body}\n</g>\n`;
function svgPlot(){const[W,H]=dims(),LC=layersC(),pat=LC.pat,fr=LC.fr,sty=col=>`fill:none;stroke:${col};stroke-width:${S.penW};stroke-linecap:round;stroke-linejoin:round`,st=sty('#000000');
 const d=pc=>asLines()&&!pc.fixed?(S.plotPct<100?pDash(pc.pts,pc.closed).map(dPts).join(' '):dPts(pc.pts)+(pc.closed?' Z':'')):pc.st.map(dPts).join(' ');
 let o=head(W,H,'Sashiko – '+tr(PAT[S.pattern].n));
 if(S.outline)o+=layer('omriss','0 Omriss',`fill:none;stroke:#888888;stroke-width:${S.penW}`,`<path d="${dPts(M.shape)} Z${M.shape.hole?' '+dPts(M.shape.hole)+' Z':''}"/>`);
 if(NC()<2)o+=layer('monster','1 Mønster',st,pat.map(pc=>`<path d="${d(pc)}"/>`).join('\n'));
 else LC.groups.forEach(([c,L],i)=>{o+=layer('monster-farge-'+(c+1),`${i+1} Mønster – farge ${c+1}`,sty(onPaper(COLS()[c])),L.map(pc=>`<path d="${d(pc)}"/>`).join('\n'))});
 if(fr.length)o+=layer('ramme',`${NC()<2?2:LC.groups.length+1} Ramme`,st,fr.map(pc=>`<path d="${d(pc)}"/>`).join('\n'));
 let up=0,c=[0,0];for(const pc of pat.concat(fr)){if(asLines()&&!pc.fixed){const p=pc.pts;up+=Math.hypot(p[0][0]-c[0],p[0][1]-c[1]);c=pc.closed?p[0]:p.at(-1)}else for(const s of pc.st){up+=Math.hypot(s[0][0]-c[0],s[0][1]-c[1]);c=s.at(-1)}}
 return{svg:o+'</svg>\n',up}}
/* Håndsøm: samme tegning som PDF-malen, i mm og uten sideinndeling. */
function svgHand(){sewSettle();const[W,H]=dims(),LC=layersC(),ln=S.tmpl==='lines',sty=(c,w)=>`fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round`,w=ln?.35:S.stW,
  full=pc=>pc.fixed?(ln?pc.st:stRuns(pc.st)).map(dPts).join(' '):dPts(pc.pts)+(pc.closed?' Z':''),d=pc=>ln?full(pc):pc.st.map(s=>dPts(hst(s))).join(' '),
  P=(L,f)=>L.map(f).filter(Boolean).map(q=>`<path d="${q}"/>`).join('\n');
 let o=head(W,H,'Sashiko – '+tr(PAT[S.pattern].n));
 if(TM()==='both')o+=layer('linjer','0 Linjer',sty('#c2c2c2',.3),P(LC.pat.concat(LC.fr),full));
 if(NC()<2)o+=layer('monster','1 Mønster',sty('#111111',w),P(LC.pat,d));
 else LC.groups.forEach(([c,L],i)=>{o+=layer('monster-farge-'+(c+1),`${i+1} Mønster – farge ${c+1}`,sty(onPaper(COLS()[c]),w),P(L,d))});
 if(LC.fr.length)o+=layer('ramme',`${NC()<2?2:LC.groups.length+1} Ramme`,sty('#111111',w),P(LC.fr,d));
 return{svg:o+'</svg>\n'}}
function svgInk(){const[W,H]=dims(),LC=layersC(),pat=LC.pat,fr=LC.fr;
 const d=pc=>pc.fixed?pc.st.map(dPts).join(' '):dPts(pc.pts)+(pc.closed?' Z':'');
 const attr=`inkstitch:running_stitch_length_mm="${S.inkLen}" inkstitch:bean_stitch_repeats="${RW()?0:S.bean}"${S.trim?' inkstitch:trim_after="true"':''}`;
 let rn=0;const fl=i=>LC.withFrame===i?' og ramme':'',path=(pc,col)=>`<path${RW()?` inkscape:label="Redwork ${++rn}"`:''} d="${d(pc)}" style="fill:none;stroke:${col};stroke-width:0.3" ${attr}/>`;
 let o=head(W,H,'Sashiko for Ink/Stitch – '+PAT[S.pattern].n);
 if(NC()<2)o+=layer('monster','1 Mønster'+fl(0),'',pat.map(pc=>path(pc,S.view==='paper'?'#111111':S.thread)).join('\n'));
 else LC.groups.forEach(([c,L],i)=>{o+=layer('monster-farge-'+(c+1),`${i+1} Mønster – farge ${c+1}${fl(i)}`,'',L.map(pc=>path(pc,COLS()[c])).join('\n'))});
 if(fr.length)o+=layer('ramme',`${NC()<2?2:LC.groups.length+1} Ramme`,'',fr.map(pc=>path(pc,S.view==='paper'?'#111111':S.frameColor)).join('\n'));
 return{svg:o+'</svg>\n',n:pat.length+fr.length}}

/* ---------- simulator ---------- */
/* Broderisymaskin og penplotter spilles av fra selve SVG-en som eksporteres. Håndsøm følger numrene i syveiledningen. */
let SIM=null;
const un2=q=>{const a=q.at(-2),b=q.at(-1),l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[(b[0]-a[0])/l,(b[1]-a[1])/l]};
/* tråden på baksiden: en løkke der man snur, ellers rett */
function simHopPts(s){const a=s.from,b=s.q[0];if(!s.turn)return[a,b];const c=[(a[0]+b[0])/2+s.dv[0]*LOOP*1.1,(a[1]+b[1])/2+s.dv[1]*LOOP*1.1],o=[];for(let i=0;i<=16;i++){const t=i/16,u=1-t;o.push([u*u*a[0]+2*u*t*c[0]+t*t*b[0],u*u*a[1]+2*u*t*c[1]+t*t*b[1]])}return o}
const simF=(t,o)=>tr(t).replace(/\{(\w)\}/g,(_,q)=>o[q]),simN=(n,d=0)=>Number(n).toLocaleString(loc(),{maximumFractionDigits:d});
const SIC={play:'<svg viewBox="0 0 16 16"><path d="M3 1.5v13L14 8z"/></svg>',pause:'<svg viewBox="0 0 16 16"><path d="M3 2h4v12H3zM9 2h4v12H9z"/></svg>'};
/* redwork: del strengen der første og andre runde over en linje skifter */
function simPasses(o){const seen=new Set(),R=[];let c=null,L=0;for(let i=1;i<o.length;i++){const a=o[i-1],b=o[i],ka=a.join(),kb=b.join(),k=ka<kb?ka+' '+kb:kb+' '+ka,ps=seen.has(k)?2:1;seen.add(k);if(!c||c.ps!==ps||L>30){c=[a];c.ps=ps;c.s0=!R.length;L=0;R.push(c)}c.push(b);L+=Math.hypot(b[0]-a[0],b[1]-a[1])}return R}
function simFromSvg(txt){const doc=new DOMParser().parseFromString(txt,'image/svg+xml'),units=[],lay=[],paper=look()==='paper';
 for(const g of doc.querySelectorAll('g[id]')){const id=g.id,cf=id.match(/farge-(\d)/),ps=g.querySelectorAll('path');if(!ps.length)continue;let col0=null;const u0=units.length;
  for(const p of ps){const m=/stroke:(#[0-9a-f]+)/i.exec((p.getAttribute('style')||'')+';'+(g.getAttribute('style')||'')),col=paper&&id!=='omriss'?onPaper(m[1]):m[1];col0=col0||col;
   const runs=[];for(const s of p.getAttribute('d').split('M').slice(1)){const q=(s.match(/-?[\d.]+(?:e-?\d+)?/g)||[]).map(Number),o=[];for(let i=0;i+1<q.length;i+=2)o.push([q[i],q[i+1]]);if(/Z/.test(s))o.push(o[0]);if(o.length>1){if(RW())runs.push(...simPasses(o));else runs.push(o)}}
   if(runs.length)units.push({runs,col,lay:lay.length})}
  if(units.length>u0)lay.push({u0,col:col0,name:tr(id==='omriss'?'Omriss':id==='ramme'?'Ramme':cf?'Farge '+cf[1]:'Mønster')})}
 return{units,lay}}
function simFromHand(){const{seq,GG,FR}=sewSeqM(),paper=look()!=='fabric',lines=asLines(),lay=[],units=[];let a=0;
 for(const[c,n]of GG){lay.push({u0:a,name:tr(NC()>1?'Farge '+(c+1):'Mønster')});a+=n}if(FR.length)lay.push({u0:a,name:tr('Ramme')});
 let li=0;seq.forEach((it,i)=>{while(li+1<lay.length&&i>=lay[li+1].u0)li++;const col=pcCol(it.c<0?{layer:'frame'}:{layer:'pattern',c:it.c},paper);lay[li].col=lay[li].col||col;
  units.push({runs:lines?sewPaths(it).filter(q=>q.length>1):sewStitches(it.p).map(hst),col,lay:li})});
 return{units,lay}}
function simOpen(){if(!M)return;sewSettle();const hand=isH(),{units,lay}=hand?simFromHand():simFromSvg((isP()?svgPlot():svgInk()).svg),sub=[];
 let t=0,c=null,down=0,up=0,st=0;const rw=RW(),bean=rw?1:2*S.bean+1;
 units.forEach((u,i)=>{u.t0=t;u.s0=sub.length;for(const q of u.runs){const d=Math.hypot(q[0][0]-(c||[0,0])[0],q[0][1]-(c||[0,0])[1]),cl=cumLen(q),L=cl.at(-1);t+=c?d*.35+(hand&&i>0&&u.s0===sub.length?LOOP*1.5:0):0;up+=d;if(u.s0===sub.length)u.t0=t;const n=Math.max(1,Math.ceil(L/Math.max(.5,S.inkLen||2.5)-1e-9));sub.push({q,cl,L,n,u:i,ps:q.ps,j:sub.length?sub.at(-1).j+(q.s0?1:0):0,first:u.s0===sub.length||d>8,turn:hand&&i>0&&u.s0===sub.length&&d<=HOPMAX,dv:c?un2(sub.at(-1).q):null,d,t0:t,from:c,up,down,st});t+=L;down+=L;st+=rw?L/S.inkLen:isD()?n*bean:1;c=q.at(-1)}u.t1=t});
 if(!sub.length)return;
 SIM={hand,ink:isD(),rw,units,lay,sub,T:t,down,up,st,t:0,play:false,W:M.W,H:M.H,shape:M.shape,look:look(),z:1,px:0,py:0,done:null,drawn:0,tipT:0,tip:'',tips:hand?sewText().tips:[],dur:hand?Math.max(30,Math.min(300,units.length*3.5)):Math.max(15,Math.min(90,t/40)),
  lw:hand?(asLines()?.4:S.stW):isP()?S.penW:look()==='paper'?Math.max(.35,S.threadW*.6):S.threadW*(RW()?1.2:+S.bean===5?1.8:+S.bean===3?1.45:1)};
 const dl=$('#simdlg');$('#simtitle').textContent=tr('Simulator')+' – '+tr(MODES.find(m=>m[0]===S.purpose)[1]);
 for(const[id,l]of[['simprev',rw?'Litt tilbake':'Forrige linje'],['simnext',rw?'Litt fram':'Neste linje'],['simspeed','Hastighet'],['simpos','Plass i rekkefølgen'],['simzin','Zoom inn'],['simzout','Zoom ut'],['simcv','Simulering av rekkefølgen']])$('#'+id).setAttribute('aria-label',tr(l));
 for(const o of $('#simspeed').options)o.textContent=(+o.value).toLocaleString(loc())+'×';
 $('#simjumpl').textContent=tr(hand?'Vis flytting mellom linjene':isP()?'Vis pennløft':'Vis hopp');
 $('#simnote').textContent=tr(hand?'Simulatoren viser linjene i samme rekkefølge og med samme numre som syveiledningen i PDF-malen. Alle sytipsene står under Regelsjekk på siden.':isP()?'Simulatoren viser rekkefølgen i SVG-filen. Programmet som styrer plotteren kan endre den. Prøv først med en billig penn.':'Simulatoren viser rekkefølgen i SVG-filen. Den erstatter ikke simulatoren i Ink/Stitch eller prøvesying på en stoffrest.');
 $('#simjump').checked=!hand;$('#simtip').hidden=!hand;$('#simlay').innerHTML=lay.length<2?'':lay.map((l,i)=>`<button type="button" class="btn" data-act="simlay" data-i="${i}" aria-pressed="false"><i style="background:${l.col}"></i>${esc(l.name)}</button>`).join('');
 if(dl.showModal)dl.showModal();else dl.setAttribute('open','');
 simSize();$('#simplay').focus();simPlay(!matchMedia('(prefers-reduced-motion:reduce)').matches)}
function simClose(){const d=$('#simdlg');if(d.close&&d.open)d.close();else d.removeAttribute('open');SIM=null}
$('#simdlg').addEventListener('close',()=>{SIM=null});
function simPlay(on){const m=SIM;if(!m)return;if(on&&m.t>=m.T)simSeek(0);m.play=on;$('#simplay').innerHTML=on?SIC.pause+esc(tr('Pause')):SIC.play+esc(tr('Spill av'));if(on){let last=performance.now();const id=m.raf=(m.raf||0)+1,f=now=>{if(SIM!==m||!m.play||m.raf!==id)return;const dt=Math.min(.1,Math.max(0,now-last)/1000);last=now;m.t=Math.min(m.T,m.t+dt*m.T/m.dur*+$('#simspeed').value);simDraw();if(m.t>=m.T)simPlay(false);else requestAnimationFrame(f)};requestAnimationFrame(f)}else simDraw()}
function simSeek(t){const m=SIM;if(!m)return;m.t=Math.max(0,Math.min(m.T,t));simDraw()}
const simIdx=(A,t)=>{let a=0,b=A.length-1;while(a<b){const k=(a+b+1)>>1;if(A[k].t0<=t)a=k;else b=k-1}return a};
function simStep(d){const m=SIM;if(!m)return;simPlay(false);const e=1e-6;if(m.rw){simSeek(m.t+d*m.T/20);return}if(d>0){const u=m.units.find(u=>u.t1>m.t+e);simSeek(u?u.t1:m.T)}else{let i=m.units.length-1;while(i>0&&m.units[i].t1>=m.t-e)i--;simSeek(m.units[i].t1<m.t-e?m.units[i].t1:0)}}
function simView(){const m=SIM;if(!m.bb){let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const Q of[m.shape,...m.sub.map(s=>s.q)])for(const p of Q){a=Math.min(a,p[0]);c=Math.max(c,p[0]);b=Math.min(b,p[1]);d=Math.max(d,p[1])}m.bb=[a,b,c,d]}
 const[a,b,c,d]=m.bb,k=Math.min((m.w-28)/(c-a),(m.h-28)/(d-b))*m.z;return{k,ox:m.w/2-(a+c)/2*k+m.px,oy:m.h/2-(b+d)/2*k+m.py}}
function simSize(){const m=SIM;if(!m)return;const s=$('#simstage'),d=Math.min(2,devicePixelRatio||1),cv=$('#simcv');m.w=s.clientWidth;m.h=s.clientHeight;m.d=d;cv.width=Math.max(1,m.w*d);cv.height=Math.max(1,m.h*d);m.bg=document.createElement('canvas');m.bg.width=cv.width;m.bg.height=cv.height;m.done=null;simDraw()}
function simPath(g,m,s,L){const q=s.q;if(m.ink){const gp=Math.min(.22,s.L/s.n*.12);for(let i=0;i<s.n;i++){const a=s.L*i/s.n+gp,b=Math.min(L,s.L*(i+1)/s.n-gp);if(b<=a)break;sub(q,s.cl,a,b).forEach((p,j)=>j?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]))}return}
 (L>=s.L?q:L>1e-6?sub(q,s.cl,0,L):[]).forEach((p,j)=>j?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]))}
function simTf(g,m,v){g.setTransform(m.d*v.k,0,0,m.d*v.k,m.d*v.ox,m.d*v.oy);g.lineJoin='round';g.lineCap=m.ink?'butt':'round';g.lineWidth=m.lw}
function simHop(g,m,s){if(!s.from||(m.hand&&!s.first))return;simHopPts(s).forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]))}
function simDraw(){const m=SIM;if(!m)return;const v=simView(),i=simIdx(m.sub,m.t),s=m.sub[i],L=Math.max(0,Math.min(s.L,m.t-s.t0)),full=L>=s.L-1e-9?i+1:i,jp=$('#simjump').checked,b=m.bg.getContext('2d');
 if(!m.done||m.drawn>full){b.setTransform(1,0,0,1,0,0);b.clearRect(0,0,m.bg.width,m.bg.height);simTf(b,m,v);
  if(m.look==='fabric'){b.fillStyle='#ebe5d8';b.fillRect(0,0,m.W,m.H);tracePoly(b,m.shape);b.fillStyle=S.fabric;b.fill()}else{b.fillStyle='#ffffff';b.fillRect(0,0,m.W,m.H)}
  b.globalAlpha=.16;for(const col of new Set(m.units.map(u=>u.col))){b.strokeStyle=col;b.beginPath();for(const x of m.sub)if(m.units[x.u].col===col)x.q.forEach((p,j)=>j?b.lineTo(p[0],p[1]):b.moveTo(p[0],p[1]));b.stroke()}b.globalAlpha=1;m.done=true;m.drawn=0}
 if(m.drawn<full){simTf(b,m,v);let j=m.drawn;while(j<full){const col=m.units[m.sub[j].u].col,j0=j;b.strokeStyle=col;b.beginPath();const ps=m.sub[j].ps;b.lineWidth=m.lw*(ps===1?.55:1);while(j<full&&m.units[m.sub[j].u].col===col&&m.sub[j].ps===ps)simPath(b,m,m.sub[j++],1e9);b.stroke();if(jp){b.save();b.lineWidth=Math.max(.2,1/v.k);b.setLineDash([3/v.k,3/v.k]);b.strokeStyle='#e0442a';b.beginPath();for(let x=j0;x<j;x++)simHop(b,m,m.sub[x]);b.stroke();b.restore()}}m.drawn=full}
 const g=$('#simcv').getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,m.bg.width,m.bg.height);g.drawImage(m.bg,0,0);simTf(g,m,v);
 const nx=m.sub[i+1],moving=full===i+1&&nx&&m.t>s.t0+s.L,u=m.units[s.u];
 if(full===i){if(s.ps===1)g.lineWidth=m.lw*.55;g.strokeStyle=u.col;g.beginPath();simPath(g,m,s,L);g.stroke()}if(m.hand||(jp&&full===i)||moving){g.save();g.lineWidth=Math.max(.2,1/v.k);g.setLineDash([3/v.k,3/v.k]);g.strokeStyle='#e0442a';g.beginPath();simHop(g,m,m.hand?m.sub[u.s0]:s);if(moving)simHop(g,m,nx);g.stroke();g.restore()}
 let hp=L>1e-6?sub(s.q,s.cl,0,L).at(-1):s.q[0];if(moving){const e=s.q.at(-1),f=(m.t-s.t0-s.L)/Math.max(1e-9,nx.t0-s.t0-s.L);const h=simHopPts(nx),hc=cumLen(h);hp=nx.d>1e-6||nx.turn?at(h,hc,hc.at(-1)*Math.max(0,Math.min(1,f)))[1]:e}
 const f0=m.sub[0].q[0];g.fillStyle='#2fbf71';g.beginPath();g.arc(f0[0],f0[1],4/v.k,0,7);g.fill();
 g.lineWidth=2.5/v.k;g.strokeStyle='#ffffff';g.fillStyle=moving?'rgba(224,68,42,.35)':'#e0442a';g.beginPath();g.arc(hp[0],hp[1],6/v.k,0,7);g.fill();g.stroke();
 if(m.hand){const q=u.runs[0][0],tx=String(s.u+1),fs=14/v.k;g.font=`700 ${fs}px sans-serif`;g.lineWidth=4/v.k;g.strokeStyle='#ffffff';g.fillStyle='#1a2132';g.strokeText(tx,q[0]+7/v.k,q[1]-7/v.k);g.fillText(tx,q[0]+7/v.k,q[1]-7/v.k)}
 $('#simpos').value=m.t/m.T*1000;document.querySelectorAll('#simlay button').forEach((e,k)=>{const on=String(k===u.lay);if(e.getAttribute('aria-pressed')!==on)e.setAttribute('aria-pressed',on)});
 const dn=s.down+L,stn=s.st+(m.rw?L/S.inkLen:m.ink?Math.round((s.L?L/s.L:1)*s.n)*(2*S.bean+1):L>0?1:0),o={a:simN(s.u+1),b:simN(m.units.length),c:simN(stn),d:simN(m.st),e:simN(m.rw?moving&&nx.j>s.j?nx.j:s.j:i+(moving?1:0)),f:simN(m.rw?m.sub.at(-1).j:m.sub.length-1),p:s.ps,g:simN(dn/1000,1),h:simN(m.down/1000,1)};
 if(m.rw){o.a=simN(s.j+1);o.b=simN(m.sub.at(-1).j+1)}$('#siminfo').textContent=simF(m.rw?'Streng {a} av {b} · runde {p} av 2':'Linje {a} av {b}',o)+(m.hand?asLines()?'':' · '+simF('sting {c} av {d}',o):m.ink?' · '+simF('ca. {c} av {d} sting',o)+' · '+simF('hopp {e} av {f}',o):' · '+simF('pennløft {e} av {f}',o))+' · '+simF('{g} av {h} m',o);
 if(m.hand)simTip(m,s,i)}
function simTip(m,s,i){const u=m.units[s.u],k=i-u.s0,last=k===u.runs.length-1,ly=m.lay[u.lay],now=performance.now();let t,hard=false;
 const nl=m.units[s.u+1],nx=nl&&m.sub[nl.s0],end=last&&m.t>=s.t0+s.L-1e-6;
 if(m.t>=m.T)t=X('p4');else if(s.u===ly.u0&&k<3&&u.lay>0&&m.units[s.u-1].col!==u.col){t=tr('Bytt tråd')+': '+ly.name+'. '+X('p2');hard=true}
 else if(s.u===0&&k<3)t=X('p2');else if(nx&&end||(s.u>0&&k<2)){t=X((end?nx:m.sub[u.s0]).turn?'p3':'p6');hard=true}
 else{const Q=[...m.tips,X('p4'),X('sgO1b')];t=Q[s.u%Q.length]}
 if(t===m.tip||(m.play&&!hard&&m.tip&&now-m.tipT<3500))return;m.tip=t;m.tipT=now;$('#simtip').textContent=t}
function simZoom(f,cx,cy){const m=SIM;if(!m)return;const z=Math.max(1,Math.min(16,m.z*f)),r=z/m.z,x=(cx??m.w/2)-m.w/2,y=(cy??m.h/2)-m.h/2;m.px=x-(x-m.px)*r;m.py=y-(y-m.py)*r;m.z=z;if(z===1)m.px=m.py=0;m.done=null;simDraw()}
{const cv=$('#simcv'),P=new Map();const mv=e=>{const m=SIM;if(!m||!P.has(e.pointerId))return;const r=cv.getBoundingClientRect(),A=[...P.values()],o=P.get(e.pointerId),n=[e.clientX-r.left,e.clientY-r.top];
  if(A.length===2){const q=A.find(p=>p!==o),d0=Math.hypot(o[0]-q[0],o[1]-q[1]),d1=Math.hypot(n[0]-q[0],n[1]-q[1]);P.set(e.pointerId,n);if(d0>5)simZoom(d1/d0,(n[0]+q[0])/2,(n[1]+q[1])/2);return}
  P.set(e.pointerId,n);if(m.z>1){m.px+=n[0]-o[0];m.py+=n[1]-o[1];m.done=null;simDraw()}};
 cv.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect();P.set(e.pointerId,[e.clientX-r.left,e.clientY-r.top]);try{cv.setPointerCapture(e.pointerId)}catch(err){}});cv.addEventListener('pointermove',mv);for(const ev of['pointerup','pointercancel'])cv.addEventListener(ev,e=>P.delete(e.pointerId));
 cv.addEventListener('wheel',e=>{e.preventDefault();const r=cv.getBoundingClientRect();simZoom(e.deltaY<0?1.2:1/1.2,e.clientX-r.left,e.clientY-r.top)},{passive:false})}
$('#simpos').addEventListener('input',e=>{const m=SIM;if(!m)return;const v=+e.target.value;if(m.play)simPlay(false);simSeek(v/1000*m.T)});
$('#simjump').addEventListener('change',()=>{if(SIM){SIM.done=null;simDraw()}});
$('#simdlg').addEventListener('keydown',e=>{if(e.key===' '&&!/^(BUTTON|INPUT|SELECT)$/.test(e.target.tagName)){e.preventDefault();simPlay(!SIM.play)}});
if(window.ResizeObserver)new ResizeObserver(()=>simSize()).observe($('#simstage'));else addEventListener('resize',simSize);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&SIM&&SIM.play)simPlay(false)});

/* PDF uten bibliotek */
const WIN={8364:128,8218:130,402:131,8222:132,8230:133,8224:134,8225:135,710:136,8240:137,352:138,8249:139,338:140,381:142,8216:145,8217:146,8220:147,8221:148,8226:149,8211:150,8212:151,732:152,8482:153,353:154,8250:155,339:156,382:158,376:159};
const LOGO_D=document.querySelector('footer path')?.getAttribute('d')||'';
const LGW=h=>h*856/634,cwm=z=>z*.19,wrapW=(t,mm,z)=>{const n=Math.max(10,Math.floor(mm/cwm(z))),o=[];let l='';for(const w of String(t).split(' ')){if(l&&(l+' '+w).length>n){o.push(l);l=w}else l=l?l+' '+w:w}o.push(l);return o};
function logoOps(x,y,h,gray){if(!LOGO_D)return'';const k=72/25.4,a=h/634*k,tk=LOGO_D.match(/[MCLZ]|-?[\d.]+/g);let o=`q ${gray} g ${a.toFixed(5)} 0 0 ${(-a).toFixed(5)} ${(x*k).toFixed(2)} ${((y+h)*k).toFixed(2)} cm\n`,i=0,first=true,cmd='';
 const n=()=>(+tk[i++]).toFixed(1);while(i<tk.length){const t=tk[i];if(/[MCLZ]/.test(t)){cmd=t;i++;if(cmd==='Z'){o+='h ';continue}}
  if(cmd==='M'){if(!first)o+='h ';first=false;o+=`${n()} ${n()} m `}else if(cmd==='L')o+=`${n()} ${n()} l `;else if(cmd==='C')o+=`${n()} ${n()} ${n()} ${n()} ${n()} ${n()} c\n`;else i++}
 return o+'h f* Q\n'}
let PF=null;const pdfFont=()=>{if(!PF)try{PF=JSON.parse(document.getElementById('pdffont').textContent)}catch(e){PF={}}return PF};
function pdfBytes(pages,title){const ob=[],F=pdfFont(),n0=4+2*pages.length;let nx=n0;const fontRef={};
 ob[1]='<< /Type /Catalog /Pages 2 0 R >>';
 const addFont=(key,name,fid)=>{const f=F[key];if(!f){ob[fid]='<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica'+(key==='b'?'-Bold':'')+' /Encoding /WinAnsiEncoding >>';return}
  const bin=atob(f.d),dId=nx++,fId=nx++;ob[fId]=`<< /Length ${bin.length} /Length1 ${bin.length} >>\nstream\n${bin}\nendstream`;
  ob[dId]=`<< /Type /FontDescriptor /FontName /${name} /Flags 32 /FontBBox [${f.bb.join(' ')}] /ItalicAngle 0 /Ascent ${f.a} /Descent ${f.de} /CapHeight ${f.ch} /StemV ${key==='b'?140:80} /FontFile2 ${fId} 0 R >>`;
  ob[fid]=`<< /Type /Font /Subtype /TrueType /BaseFont /${name} /FirstChar 32 /LastChar 255 /Widths [${f.w.join(' ')}] /Encoding /WinAnsiEncoding /FontDescriptor ${dId} 0 R >>`};
 addFont('r','NotoSans',3);const f2=nx++;addFont('b','NotoSans-Bold',f2);const kids=[];
 pages.forEach((p,i)=>{const pid=4+2*i,cid=5+2*i;kids.push(pid+' 0 R');ob[pid]=`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${p.w.toFixed(2)} ${p.h.toFixed(2)}] /Resources << /Font << /F1 3 0 R /F2 ${f2} 0 R >> >> /Contents ${cid} 0 R >>`;ob[cid]=`<< /Length ${p.c.length} >>\nstream\n${p.c}\nendstream`});
 ob[2]=`<< /Type /Pages /Kids [${kids.join(' ')}] /Count ${pages.length} >>`;const info=ob.length;ob[info]=`<< /Title (${pEsc(String(title||('UrticaOpenSashiko - '+tr(PAT[S.pattern].n))).replace(/[–—]/g,'-'))}) /Creator (UrticaOpenSashiko) >>`;let s='%PDF-1.4\n%âãÏÓ\n';const off=[];
 for(let i=1;i<ob.length;i++){off[i]=s.length;s+=`${i} 0 obj\n${ob[i]}\nendobj\n`}const x=s.length;
 s+=`xref\n0 ${ob.length}\n0000000000 65535 f \n`+off.slice(1).map(o=>String(o).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<< /Size ${ob.length} /Root 1 0 R /Info ${info} 0 R >>\nstartxref\n${x}\n%%EOF\n`;
 const a=new Uint8Array(s.length);for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a[i]=c>255?(WIN[c]||63):c}return a}
const rgb=h=>{const n=parseInt(h.slice(1),16);return[(n>>16)/255,((n>>8)&255)/255,(n&255)/255].map(v=>v.toFixed(3)).join(' ')};
const pEsc=s=>s.replace(/≈/g,'~').replace(/\u2212/g,'-').replace(/ō/g,'o').replace(/Ō/g,'O').replace(/[\\()]/g,m=>'\\'+m);
function drawOps(o){const{W,H}=M,poly=P=>P.map((p,i)=>`${f3(p[0])} ${f3(p[1])} ${i?'l':'m'}`).join(' ');let c='1 J 1 j\n';
 if(o.fab)c+=`0.922 0.898 0.847 rg 0 0 ${W} ${H} re f\n${rgb(S.fabric)} rg ${poly(M.shape)} h${M.shape.hole?' '+poly(M.shape.hole)+' h f*':' f'}\n`;
 if(o.outline)c+=`0.62 0.6 0.56 RG 0.25 w [2 2] 0 d ${poly(M.shape)} h S${M.shape.hole?' '+poly(M.shape.hole)+' h S':''} [] 0 d\n`;
 const pcRGB=(pc,def)=>{if(o.only!=null)return pc.layer==='pattern'&&(pc.c|0)===o.only?'0.067 0.067 0.067':'0.8 0.8 0.8';if(NC()<2||pc.layer!=='pattern')return def;const h=COLS()[Math.min(NC()-1,pc.c|0)];return rgb(o.paper?onPaper(h):h)};
 if(o.lines){const lc=o.lc||(o.stitches?'0.76 0.76 0.76':'0.067 0.067 0.067'),lw=o.lc?o.lw:o.stitches?.3:.35,GR=new Map();
  for(const pc of M.pieces){let q='';if(pc.fixed){if(!pc.st.length)continue;q=o.solid?pc.st.map(poly).join('\n')+'\n':stRuns(pc.st).map(poly).join('\n')+'\n'}else{if(!pc.pts||pc.pts.length<2)continue;if(isP()&&S.plotPct<100)q=pDash(pc.pts,pc.closed).map(poly).join('\n')+'\n';else q=poly(pc.pts)+(pc.closed?' h':'')+'\n'}const col=o.stitches?lc:pcRGB(pc,lc);GR.set(col,(GR.get(col)||'')+q)}
  for(const[col,q]of GR)c+=`${col} RG ${lw} w\n${q}S\n`}
 if(o.stitches)for(const L of['pattern','frame']){const def=o.paper?'0.067 0.067 0.067':rgb(L==='frame'?S.frameColor:S.thread),lw=o.hand?S.stW:o.paper?S.penW:S.threadW,GR=new Map();
  for(const pc of M.pieces){if(pc.layer!==L)continue;let q='';for(const st of pc.st)q+=poly(o.hand?hst(st):st)+'\n';const col=pcRGB(pc,def);GR.set(col,(GR.get(col)||'')+q)}
  for(const[col,q]of GR)c+=`${col} RG ${lw} w\n${q}S\n`}
 if(o.center){const x=W/2,y=H/2;c+=`0.067 0.067 0.067 RG 0.25 w ${x-4} ${y} m ${x+4} ${y} l ${x} ${y-4} m ${x} ${y+4} l S\n`}
 return c}
function tileLayout(W,H){const ov=10,side=5,top=5,bot=12;let bx0=0,by0=0,bx1=W,by1=H;
 if(M&&M.shape&&M.shape.length){bx0=1e9;by0=1e9;bx1=-1e9;by1=-1e9;for(const p of M.shape){bx0=Math.min(bx0,p[0]);by0=Math.min(by0,p[1]);bx1=Math.max(bx1,p[0]);by1=Math.max(by1,p[1])}bx0=Math.max(0,bx0-2);by0=Math.max(0,by0-2);bx1=Math.min(W,bx1+2);by1=Math.min(H,by1+2)}
 const bw=bx1-bx0,bh=by1-by0,cx=(bx0+bx1)/2,cy=(by0+by1)/2;
 const opt=land=>{const A=land?[297,210]:[210,297],pw=A[0]-2*side,ph=A[1]-top-bot,cols=bw<=pw?1:Math.ceil((bw-ov)/(pw-ov)),rows=bh<=ph?1:Math.ceil((bh-ov)/(ph-ov)),sw=cols*pw-(cols-1)*ov,sh=rows*ph-(rows-1)*ov;
  let ox=cx-sw/2,oy=cy-sh/2;if(sw<=W)ox=Math.max(0,Math.min(W-sw,ox));if(sh<=H)oy=Math.max(0,Math.min(H-sh,oy));
  const tiles=[];for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)tiles.push({r,c,x:ox+c*(pw-ov),y:oy+r*(ph-ov)});return{A,pw,ph,side,top,bot,ov,cols,rows,n:cols*rows,tiles,land,full:sw>=W-.01&&sh>=H-.01}};
 const a=opt(false),b=opt(true);return b.n<a.n?b:a}
function pdfOpts(){return isH()?{hand:true,paper:true,outline:false,center:true,lines:TM()!=='stitches',stitches:S.tmpl!=='lines',solid:S.tmpl==='lines'}:isP()?{paper:true,lines:true,solid:true,lc:'0.067 0.067 0.067',lw:S.penW}:{fab:S.view!=='paper',paper:S.view==='paper',lines:true,solid:true,lc:S.view!=='paper'?rgb(S.thread):'0.067 0.067 0.067',lw:S.view!=='paper'?S.threadW:S.penW}}
function pdfSheet(){sewSettle();const{W,H}=M,k=72/25.4,P=PAT[S.pattern],md=(MODES.find(m=>m[0]===S.purpose)||MODES[0])[1],d=new Date();
 const s=Math.min(180/W,150/H),dw=W*s,dh=H*s,x0=(210-dw)/2,top=264;
 const T=(x,y,z,t)=>`BT /F${z>=11?2:1} ${z} Tf ${(x*k).toFixed(2)} ${(y*k).toFixed(2)} Td (${pEsc(t)}) Tj ET\n`;
 const lgx=210-15-LGW(12);let c=logoOps(lgx,265,12,0.35)+wrapW('Sashiko – '+tr(P.n),lgx-3-15,16).slice(0,1).map(l=>T(15,279,16,l)).join('')+wrapW(`${tr(md)} · ${W} × ${H} mm · ${X('tegningen er skalert')} ${fmt(s*100,0)} % · ${d.toLocaleDateString(loc())} ${X('kl.')} ${d.toLocaleTimeString(loc(),{hour:'2-digit',minute:'2-digit'})}`,lgx-3-15,9).slice(0,2).map((l,i)=>T(15,273.2-i*3.6,9,l)).join('');
 c+=`q ${(k*s).toFixed(5)} 0 0 ${(-k*s).toFixed(5)} ${(x0*k).toFixed(3)} ${(top*k).toFixed(3)} cm\n${drawOps(pdfOpts())}0.7 G ${(.3/s).toFixed(3)} w 0 0 ${W} ${H} re S\nQ\n`;
 const wrap=(t,n)=>{const o=[];let l='';for(const w of t.split(' ')){if((l+' '+w).length>n){o.push(l);l=w}else l=l?l+' '+w:w}o.push(l);return o};
 const PG=[c];let y0=top-dh-10;const YB=20,YT=272;
 const col=(x,head,rows)=>{let y=y0,p=0;PG[p]+=T(x,y,11,head);y-=6;for(const r of rows){const ls=wrap(r,52);if(y-ls.length*4.1<YB&&ls.length*4.1<YT-YB){p++;if(PG[p]==null)PG[p]=logoOps(lgx,265,12,0.35)+T(15,279,11,'Sashiko – '+tr(P.n));y=YT-8}for(const[i,l]of ls.entries()){if(y<YB){p++;if(PG[p]==null)PG[p]=logoOps(lgx,265,12,0.35)+T(15,279,11,'Sashiko – '+tr(P.n));y=YT-8}PG[p]+=T(x+(i?3:0),y,8.5,l);y-=4.1}y-=.8}};
 col(15,X('Innstillinger'),settingsList().map(([a,b])=>`${a}: ${b}`).concat([`${X('Merk')}: ${X('rawsvg')}`,X('pdfvec')]));
 col(112,tr('Regelsjekk'),M.rules.map(([cl,t])=>(X(cl==='ok'?'OK':cl==='warn'?'Obs':'Feil')+' – ')+tr(t)));
 return pdfBytes(PG.map(c=>({w:210*k,h:297*k,c:c||''})))}
Object.assign(PTX,{"sgTitle": ["Syveiledning", "Sy-vejledning", "Sewing guide", "Syinstruktion", "Nähanleitung"], "sgMap": ["Linjene er nummerert i syrekkefølge. Prikken viser hvor linjen starter, og pilene hvilken vei du syr. Grå stiplet strek viser hvor tråden går på baksiden inne i en linje. Rammen sys til slutt.", "Linjerne er nummereret i syrækkefølge. Prikken viser, hvor linjen starter, og pilene, hvilken vej du syr. Grå stiplet streg viser, hvor tråden går på bagsiden inde i en linje. Rammen sys til sidst.", "The lines are numbered in sewing order. The dot shows where each line starts and the arrows which way to sew. A grey dashed line shows where the thread runs on the back within a line. The frame is sewn last.", "Linjerna är numrerade i sömnadsordning. Pricken visar var linjen börjar och pilarna åt vilket håll du syr. Grå streckad linje visar var tråden går på baksidan inne i en linje. Ramen sys sist.", "Die Linien sind in Nährreihenfolge nummeriert. Der Punkt zeigt, wo die Linie beginnt, die Pfeile, in welche Richtung du nähst. Eine graue gestrichelte Linie zeigt, wo der Faden innerhalb einer Linie auf der Rückseite verläuft. Der Rahmen wird zuletzt genäht."], "sgEvery": ["Med mange linjer står nummeret bare på hver {n}. linje.", "Med mange linjer står nummeret kun ved hver {n}. linje.", "With many lines, only every {n}th line is numbered.", "Med många linjer står numret bara vid var {n}:e linje.", "Bei vielen Linien ist nur jede {n}. Linie nummeriert."], "sgCol": ["Farge {c}: linje {a}–{b}", "Farve {c}: linje {a}–{b}", "Colour {c}: lines {a}–{b}", "Färg {c}: linje {a}–{b}", "Farbe {c}: Linie {a}–{b}"], "sgFr": ["Ramme: linje {a}–{b}", "Ramme: linje {a}–{b}", "Frame: lines {a}–{b}", "Ram: linje {a}–{b}", "Rahmen: Linie {a}–{b}"], "sgOrder": ["Sy-rekkefølge", "Syrækkefølge", "Sewing order", "Sömnadsordning", "Nährreihenfolge"], "sgO1": ["Begynn med linje 1 og følg numrene. Sy hver linje helt fram, tvers over arbeidet, i stedet for å sy ferdig én figur om gangen. Snu ved enden og sy neste linje tilbake.", "Begynd med linje 1, og følg numrene. Sy hver linje helt frem, tværs over arbejdet, i stedet for at sy én figur færdig ad gangen. Vend ved enden, og sy næste linje tilbage.", "Start with line 1 and follow the numbers. Sew each line all the way across the work instead of finishing one motif at a time. Turn at the end and sew the next line back.", "Börja med linje 1 och följ numren. Sy varje linje hela vägen, tvärs över arbetet, i stället för att sy klart en figur i taget. Vänd vid slutet och sy nästa linje tillbaka.", "Beginne mit Linie 1 und folge den Nummern. Nähe jede Linie ganz durch, quer über die Arbeit, statt ein Motiv nach dem anderen fertigzustellen. Wende am Ende und nähe die nächste Linie zurück."], "sgO2": ["Sy én farge ferdig før du bytter tråd. Start med farge 1.", "Sy én farve færdig, før du skifter tråd. Start med farve 1.", "Finish one colour before changing thread. Start with colour 1.", "Sy klart en färg innan du byter tråd. Börja med färg 1.", "Nähe eine Farbe fertig, bevor du das Garn wechselst. Beginne mit Farbe 1."], "sgOst": ["Hitomezashi sys rad for rad: først alle vannrette rader, så alle loddrette, og til slutt de skrå hvis mønsteret har dem. Hver rad sys over hele flaten, og stingene deler hull der de møtes.", "Hitomezashi sys række for række: først alle vandrette rækker, så alle lodrette og til sidst de skrå, hvis mønsteret har dem. Hver række sys over hele fladen, og stingene deler hul, hvor de mødes.", "Hitomezashi is sewn row by row: first all horizontal rows, then all vertical ones, and finally the diagonals if the pattern has them. Each row crosses the whole area, and stitches share holes where they meet.", "Hitomezashi sys rad för rad: först alla vågräta rader, sedan alla lodräta och till sist de sneda om mönstret har sådana. Varje rad sys över hela ytan, och stygnen delar hål där de möts.", "Hitomezashi wird Reihe für Reihe genäht: zuerst alle waagerechten Reihen, dann alle senkrechten und zuletzt die schrägen, falls vorhanden. Jede Reihe geht über die ganze Fläche, und die Stiche teilen sich die Löcher, wo sie sich treffen."], "sgOloop": ["Ringene sys én om gangen, fra den ytterste og innover.", "Ringene sys én ad gangen, fra den yderste og indad.", "The rings are sewn one at a time, from the outermost inwards.", "Ringarna sys en i taget, från den yttersta och inåt.", "Die Ringe werden einzeln genäht, von außen nach innen."], "sgTips": ["Tips for dette mønsteret", "Tips til dette mønster", "Tips for this pattern", "Tips för det här mönstret", "Tipps für dieses Muster"], "tCross": ["Der linjer krysser, skal stingene møtes rundt et åpent punkt, ikke ligge oppå krysset.", "Hvor linjer krydser, skal stingene mødes omkring et åbent punkt, ikke ligge oven på krydset.", "Where lines cross, the stitches should meet around an open point, not lie on the crossing.", "Där linjer korsar varandra ska stygnen mötas runt en öppen punkt, inte ligga på korsningen.", "Wo sich Linien kreuzen, sollen die Stiche um einen offenen Punkt zusammentreffen und nicht auf der Kreuzung liegen."], "tNode": ["Der mange linjer møtes i ett punkt, stopper stingene litt før punktet, så det blir en liten åpen stjerne.", "Hvor mange linjer mødes i ét punkt, stopper stingene lidt før punktet, så der bliver en lille åben stjerne.", "Where many lines meet at one point, stop the stitches a little before it, leaving a small open star.", "Där många linjer möts i en punkt slutar stygnen lite före punkten, så att det blir en liten öppen stjärna.", "Wo viele Linien in einem Punkt zusammenlaufen, enden die Stiche kurz davor, sodass ein kleiner offener Stern entsteht."], "tCurve": ["På buer følger hvert rette sting buen. Ved trange buer gir kortere sting et penere resultat.", "På buer følger hvert lige sting buen. Ved stramme buer giver kortere sting et pænere resultat.", "On curves each straight stitch follows the curve. On tight curves, shorter stitches look neater.", "På bågar följer varje rakt stygn bågen. Vid snäva bågar blir kortare stygn finare.", "Auf Bögen folgt jeder gerade Stich dem Bogen. Bei engen Bögen sehen kürzere Stiche schöner aus."], "tDir": ["Sy alle linjer i én retning først, deretter neste retning. Da blir kryssene jevne.", "Sy alle linjer i én retning først, derefter næste retning. Så bliver krydsene jævne.", "Sew all lines in one direction first, then the next direction. This keeps the crossings even.", "Sy alla linjer i en riktning först, sedan nästa riktning. Då blir korsningarna jämna.", "Nähe zuerst alle Linien in einer Richtung, dann die nächste. So werden die Kreuzungen gleichmäßig."], "tCount": ["Tell rutene nøye ved hver sving. En feil tidlig forskyver resten av mønsteret.", "Tæl ruderne omhyggeligt ved hvert sving. En fejl tidligt forskyder resten af mønsteret.", "Count the grid carefully at every turn. An early mistake shifts the rest of the pattern.", "Räkna rutorna noga vid varje sväng. Ett tidigt fel förskjuter resten av mönstret.", "Zähle das Raster bei jeder Wendung genau. Ein früher Fehler verschiebt das restliche Muster."], "tWave": ["Sy buene rad for rad fra kant til kant. Før tråden kort på baksiden fra én bue til den neste.", "Sy buerne række for række fra kant til kant. Før tråden kort på bagsiden fra én bue til den næste.", "Sew the arcs row by row from edge to edge. Carry the thread a short way on the back from one arc to the next.", "Sy bågarna rad för rad från kant till kant. För tråden kort på baksidan från en båge till nästa.", "Nähe die Bögen Reihe für Reihe von Rand zu Rand. Führe den Faden auf der Rückseite kurz von einem Bogen zum nächsten."], "tGroup": ["Sy alle linjegrupper som går samme vei først, deretter de som går på tvers.", "Sy alle linjegrupper, der går samme vej, først, derefter dem, der går på tværs.", "Sew all line groups running the same way first, then those running across.", "Sy alla linjegrupper som går åt samma håll först, sedan de som går på tvären.", "Nähe zuerst alle Liniengruppen in derselben Richtung, dann die quer verlaufenden."], "tLoose": ["Hold tråden litt slakk. Hitomezashi trekker lett sammen stoffet.", "Hold tråden lidt slap. Hitomezashi trækker let stoffet sammen.", "Keep the thread slightly loose. Hitomezashi easily gathers the fabric.", "Håll tråden lite slak. Hitomezashi drar lätt ihop tyget.", "Halte den Faden etwas locker. Hitomezashi zieht den Stoff leicht zusammen."], "tCircle": ["Sy sirklene i rader, og før tråden på baksiden til neste sirkel uten å stramme.", "Sy cirklerne i rækker, og før tråden på bagsiden til næste cirkel uden at stramme.", "Sew the circles in rows, and carry the thread to the next circle on the back without pulling tight.", "Sy cirklarna i rader och för tråden på baksidan till nästa cirkel utan att dra åt.", "Nähe die Kreise in Reihen und führe den Faden auf der Rückseite locker zum nächsten Kreis."], "sgPract": ["Praktiske råd", "Praktiske råd", "Practical advice", "Praktiska råd", "Praktische Hinweise"], "p1": ["Stinglengde {s} mm og mellomrom {g} mm, omtrent {n} sting per 10 cm.", "Stinglængde {s} mm og mellemrum {g} mm, cirka {n} sting pr. 10 cm.", "Stitch length {s} mm and gap {g} mm, about {n} stitches per 10 cm.", "Stygnlängd {s} mm och mellanrum {g} mm, ungefär {n} stygn per 10 cm.", "Stichlänge {s} mm und Lücke {g} mm, etwa {n} Stiche pro 10 cm."], "p2": ["Fest tråden med en liten knute eller to små tilbakesting på baksiden, et stykke unna første sting.", "Fæstn tråden med en lille knude eller to små tilbagesting på bagsiden, et stykke fra første sting.", "Secure the thread with a small knot or two tiny backstitches on the back, a little away from the first stitch.", "Fäst tråden med en liten knut eller två små bakstygn på baksidan, en bit från första stygnet.", "Sichere den Faden mit einem kleinen Knoten oder zwei kleinen Rückstichen auf der Rückseite, etwas entfernt vom ersten Stich."], "p3": ["Legg en løkke på 1–2 cm på baksiden hver gang du snur. Tråden kan krympe i vask, og løkken gjør at stoffet ikke rynker seg.", "Læg en løkke på 1–2 cm på bagsiden, hver gang du vender. Tråden kan krympe i vask, og løkken gør, at stoffet ikke rynker.", "Leave a 1–2 cm loop on the back every time you turn. The thread can shrink in the wash, and the loop keeps the fabric from puckering.", "Lämna en ögla på 1–2 cm på baksidan varje gång du vänder. Tråden kan krympa i tvätten, och öglan gör att tyget inte rynkar sig.", "Lass bei jeder Wendung auf der Rückseite eine Schlaufe von 1–2 cm. Das Garn kann beim Waschen einlaufen, und die Schlaufe verhindert, dass sich der Stoff kräuselt."], "p4": ["Glatt ut stoffet mellom fingrene etter hver linje (itokoki), så stingene legger seg jevnt.", "Glat stoffet ud mellem fingrene efter hver linje (itokoki), så stingene lægger sig jævnt.", "Smooth the fabric between your fingers after each line (itokoki) so the stitches settle evenly.", "Släta ut tyget mellan fingrarna efter varje linje (itokoki) så att stygnen lägger sig jämnt.", "Streiche den Stoff nach jeder Linie zwischen den Fingern glatt (Itokoki), damit sich die Stiche gleichmäßig legen."], "p5": ["Trådforbruk: ca. {m} m i alt.", "Trådforbrug: ca. {m} m i alt.", "Thread use: about {m} m in total.", "Trådåtgång: ca {m} m totalt.", "Garnverbrauch: ca. {m} m insgesamt."], "sgAbout": ["Om mønsteret", "Om mønsteret", "About the pattern", "Om mönstret", "Über das Muster"], "sgTrad": ["Tradisjonell sashiko.", "Traditionel sashiko.", "Traditional sashiko.", "Traditionell sashiko.", "Traditionelles Sashiko."], "sgExp": ["Eksperimenterende sashiko, laget for denne generatoren. Mønsteret følger sashiko-reglene, men har ingen historisk betydning.", "Eksperimenterende sashiko, lavet til denne generator. Mønsteret følger sashiko-reglerne, men har ingen historisk betydning.", "Experimental sashiko, made for this generator. The pattern follows the sashiko rules but has no historical meaning.", "Experimentell sashiko, gjord för den här generatorn. Mönstret följer sashikoreglerna men har ingen historisk betydelse.", "Experimentelles Sashiko, für diesen Generator entwickelt. Das Muster folgt den Sashiko-Regeln, hat aber keine historische Bedeutung."], "p6": ["Er det mer enn ca. 2,5 cm til neste sting, fester du tråden og begynner på nytt der, i stedet for å la den gå langt på baksiden.", "Er der mere end ca. 2,5 cm til næste sting, hæfter du tråden og begynder forfra dér i stedet for at lade den gå langt på bagsiden.", "If the next stitch is more than about 2.5 cm away, fasten off and start again there instead of carrying the thread a long way on the back.", "Är det mer än ca 2,5 cm till nästa stygn fäster du tråden och börjar om där i stället för att låta den gå långt på baksidan.", "Ist der nächste Stich mehr als etwa 2,5 cm entfernt, vernähe den Faden und beginne dort neu, statt ihn weit über die Rückseite zu führen."], "sgO1b": ["Sy linjen helt fram, tvers over arbeidet, før du snur.", "Sy linjen helt frem, tværs over arbejdet, før du vender.", "Sew the line all the way across the work before you turn.", "Sy linjen hela vägen, tvärs över arbetet, innan du vänder.", "Nähe die Linie ganz durch, quer über die Arbeit, bevor du wendest."], "sgO3": ["Ta de vannrette linjene først, så de loddrette, så de skrå. Til slutt kommer linjer uten fast retning, og rammen helt sist.", "Tag de vandrette linjer først, så de lodrette, så de skrå. Til sidst kommer linjer uden fast retning og rammen allersidst.", "Take the horizontal lines first, then the vertical ones, then the diagonals. Lines without a fixed direction come next, and the frame last of all.", "Ta de vågräta linjerna först, sedan de lodräta, sedan de sneda. Därefter kommer linjer utan fast riktning, och ramen allra sist.", "Nähe zuerst die waagerechten Linien, dann die senkrechten, dann die schrägen. Danach folgen Linien ohne feste Richtung und ganz zuletzt der Rahmen."], "sgBefore": ["Før du syr", "Før du syr", "Before you sew", "Innan du syr", "Vor dem Nähen"], "sgJoin": ["Når du syr sammen deler", "Når du syr dele sammen", "When you join pieces", "När du syr ihop delar", "Beim Zusammennähen von Teilen"], "sgEnd": ["Til slutt", "Til sidst", "Finishing", "Till sist", "Zum Schluss"], "b1": ["Vask stoffet først, så det ikke krymper etterpå. Unntaket er stoff med ferdigtrykt mønster som vaskes bort: Det vasker du først når alt er sydd.", "Vask stoffet først, så det ikke krymper bagefter. Undtagelsen er stof med fortrykt mønster, der vaskes væk: Det vasker du først, når alt er syet.", "Wash the fabric first so it does not shrink later. The exception is fabric with a pre-printed pattern that washes out: wash that only when all the sewing is done.", "Tvätta tyget först så att det inte krymper efteråt. Undantaget är tyg med förtryckt mönster som tvättas bort: det tvättar du först när allt är sytt.", "Wasche den Stoff zuerst, damit er später nicht einläuft. Ausnahme ist Stoff mit aufgedrucktem, auswaschbarem Muster: Den wäschst du erst, wenn alles genäht ist."], "b2": ["Stryk alltid stoffet før du overfører mønsteret og syr. La det bli kaldt først.", "Stryg altid stoffet, før du overfører mønsteret og syr. Lad det blive koldt først.", "Always iron the fabric before you transfer the pattern and sew. Let it cool first.", "Stryk alltid tyget innan du för över mönstret och syr. Låt det svalna först.", "Bügle den Stoff immer, bevor du das Muster überträgst und nähst. Lass ihn vorher abkühlen."], "b3": ["Prøv på en stoffrest om tråden farger av, særlig mørk tråd på lyst stoff, og om det overførte mønsteret lar seg vaske bort.", "Prøv på en stofrest, om tråden smitter af, især mørk tråd på lyst stof, og om det overførte mønster kan vaskes væk.", "Test on a scrap whether the thread bleeds, especially dark thread on light fabric, and whether the transferred pattern washes out.", "Prova på en tygbit om tråden färgar av sig, särskilt mörk tråd på ljust tyg, och om det överförda mönstret går att tvätta bort.", "Teste an einem Stoffrest, ob das Garn abfärbt, besonders dunkles Garn auf hellem Stoff, und ob sich das übertragene Muster auswaschen lässt."], "b4": ["Bruk en lang sashikonål og en tråd på omtrent en armlengde. Lengre tråd floker seg og slites.", "Brug en lang sashikonål og en tråd på cirka en armslængde. Længere tråd filtrer og slides.", "Use a long sashiko needle and a thread about an arm's length long. Longer thread tangles and wears.", "Använd en lång sashikonål och en tråd på ungefär en armlängd. Längre tråd trasslar sig och slits.", "Verwende eine lange Sashiko-Nadel und einen etwa armlangen Faden. Längerer Faden verheddert sich und nutzt sich ab."], "m1": ["Ta flere sting på nålen før du trekker tråden gjennom.", "Tag flere sting på nålen, før du trækker tråden igennem.", "Load several stitches on the needle before you pull the thread through.", "Ta flera stygn på nålen innan du drar igenom tråden.", "Nimm mehrere Stiche auf die Nadel, bevor du den Faden durchziehst."], "j1": ["Syr du delene sammen for hånd, unngår du å sy gjennom trådløkkene på baksiden.", "Syr du delene sammen i hånden, undgår du at sy gennem trådløkkerne på bagsiden.", "If you join the pieces by hand, avoid sewing through the thread loops on the back.", "Syr du ihop delarna för hand undviker du att sy genom trådöglorna på baksidan.", "Nähst du die Teile von Hand zusammen, stich nicht durch die Fadenschlaufen auf der Rückseite."], "j2": ["Syr du dem sammen på maskin, flytter du løkkene til side først. Du kan også vaske arbeidet før du syr det sammen.", "Syr du dem sammen på maskine, flytter du løkkerne til side først. Du kan også vaske arbejdet, før du syr det sammen.", "If you join them by machine, move the loops aside first. You can also wash the work before you join it.", "Syr du ihop dem på maskin flyttar du öglorna åt sidan först. Du kan också tvätta arbetet innan du syr ihop det.", "Nähst du sie mit der Maschine zusammen, schiebe die Schlaufen vorher zur Seite. Du kannst die Arbeit auch vor dem Zusammennähen waschen."], "j3": ["Stryk alltid sømrommet etter at det er sydd. Press det flatt først. Legg det så til den siden som har minst broderi, eller åpent hvis det blir tykt.", "Stryg altid sømrummet, når det er syet. Pres det fladt først. Læg det så til den side, der har mindst broderi, eller åbent, hvis det bliver tykt.", "Always iron the seam allowance once it is sewn. Press it flat first. Then lay it to the side with the least stitching, or open if it gets thick.", "Stryk alltid sömsmånen när den är sydd. Pressa den platt först. Lägg den sedan åt den sida som har minst broderi, eller isär om det blir tjockt.", "Bügle die Nahtzugabe immer, wenn sie genäht ist. Drücke sie zuerst flach. Lege sie dann zur Seite mit der wenigsten Stickerei oder auseinander, wenn es dick wird."], "e1": ["Vask bort merkene før du stryker. Noen blir permanente av varme. Merker fra varmefølsomme penner forsvinner når du stryker, men kan komme tilbake i kulde.", "Vask mærkerne væk, før du stryger. Nogle bliver permanente af varme. Mærker fra varmefølsomme penne forsvinder, når du stryger, men kan komme tilbage i kulde.", "Wash out the marks before you iron. Heat makes some of them permanent. Marks from heat-erasable pens disappear when you iron but can come back in the cold.", "Tvätta bort markeringarna innan du stryker. En del blir permanenta av värme. Markeringar från värmekänsliga pennor försvinner när du stryker men kan komma tillbaka i kyla.", "Wasche die Markierungen aus, bevor du bügelst. Manche werden durch Hitze dauerhaft. Markierungen von wärmeempfindlichen Stiften verschwinden beim Bügeln, können aber bei Kälte zurückkommen."], "e2": ["Stryk det ferdige broderiet fra baksiden, på et mykt håndkle. Press strykejernet ned og løft det i stedet for å dra det bortover, så stoffet ikke strekker seg. Pass på at det ikke hekter seg i løkkene.", "Stryg det færdige broderi fra bagsiden på et blødt håndklæde. Pres strygejernet ned, og løft det i stedet for at trække det hen over, så stoffet ikke strækker sig. Pas på, at det ikke hænger fast i løkkerne.", "Iron the finished work from the back, on a soft towel. Press the iron down and lift it instead of sliding it, so the fabric does not stretch. Take care not to catch the loops.", "Stryk det färdiga broderiet från baksidan, på en mjuk handduk. Tryck ner strykjärnet och lyft det i stället för att dra det, så att tyget inte töjs. Se till att det inte fastnar i öglorna.", "Bügle die fertige Stickerei von der Rückseite auf einem weichen Handtuch. Setze das Bügeleisen auf und hebe es an, statt es zu schieben, damit sich der Stoff nicht dehnt. Bleib nicht an den Schlaufen hängen."], "e3": ["Tilpass varmen til stoffet og tråden, og prøv på en stoffrest først.", "Tilpas varmen til stoffet og tråden, og prøv på en stofrest først.", "Set the heat to suit the fabric and the thread, and test on a scrap first.", "Anpassa värmen efter tyget och tråden, och prova på en tygbit först.", "Stelle die Hitze passend zu Stoff und Garn ein und teste zuerst an einem Stoffrest."]});
const sewF=(s,o)=>String(X(s)).replace(/\{(\w)\}/g,(_,q)=>enNum(o[q]));
/* Sashiko sys i lange linjer tvers over arbeidet, ikke figur for figur: først rett fram gjennom kryssene, så rundt hjørner, så korte hopp på baksiden.
   Rekkefølge: vannrett, loddrett, skrått, kurver, og rammen til slutt. Hopp inne i en linje er aldri lengre enn HOPMAX. */
const HOPMAX=25;
function sewSeq(L){
 const D2=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),un=(a,b)=>{const l=D2(a,b)||1;return[(b[0]-a[0])/l,(b[1]-a[1])/l]},rvR=q=>q.cl?q:q.slice().reverse(),rvI=R=>R.slice().reverse().map(rvR),A0=R=>R[0][0],B0=R=>R.at(-1).at(-1);
 const lenR=R=>R.reduce((t,q)=>t+plen(q),0);
 /* retning ut av enden e (0 = start, 1 = slutt): tangent, korde bakover, bøy */
 const endInfo=(R,e)=>{const q=e?R.at(-1):R[0],n=q.length,at=i=>e?q[n-1-i]:q[i],p=at(0);let i=1;while(i<n-1&&D2(at(i),p)<1)i++;const t=un(at(i),p);let j=i;while(j<n-1&&D2(at(j),p)<8)j++;const c=un(at(j),p),u=q.cl?[0,0]:un(e?A0(R):B0(R),p);return{p,t,k:c[0]*t[1]-c[1]*t[0],u,q}};
 /* parer ender grådig etter kostnad, uten å lukke ringer, og setter sammen */
 const join=(items,rad,cost,lim)=>{const n=items.length;if(n<2)return items;const cs=Math.max(1,rad),E=[],g=new Map(),K=(i,j)=>i*100003+j;
  items.forEach((R,i)=>{for(const e of[0,1]){const x=endInfo(R,e);x.i=i;x.e=e;x.id=E.length;E.push(x);const k=K(Math.floor(x.p[0]/cs),Math.floor(x.p[1]/cs));let A=g.get(k);if(!A)g.set(k,A=[]);A.push(x)}});
  const C=[];for(const x of E){const ci=Math.floor(x.p[0]/cs),cj=Math.floor(x.p[1]/cs);for(let a=ci-1;a<=ci+1;a++)for(let b=cj-1;b<=cj+1;b++)for(const y of g.get(K(a,b))||[]){if(y.id<=x.id||y.i===x.i)continue;const d=D2(x.p,y.p);if(d>rad)continue;const w=cost(x,y,d);if(w!=null)C.push([w,x.id,y.id])}}
  C.sort((a,b)=>a[0]-b[0]||a[1]-b[1]||a[2]-b[2]);const par=items.map((_,i)=>i),find=i=>{while(par[i]!==i)i=par[i]=par[par[i]];return i},mate=new Int32Array(E.length).fill(-1),big=lim?items.map(R=>lenR(R)>=lim?1:0):null;
  for(const[,a,b]of C){if(mate[a]>=0||mate[b]>=0)continue;const u=find(E[a].i),v=find(E[b].i);if(u===v||(big&&big[u]+big[v]>1))continue;mate[a]=b;mate[b]=a;par[u]=v;if(big)big[v]+=big[u]}
  const used=new Uint8Array(n),out=[];for(let i=0;i<n;i++){if(used[i])continue;let s=i*2,g0=0;while(mate[s]>=0&&g0++<=n)s=mate[s]^1;/* s er en fri ende */
   let cur=[],e=s;for(;;){const k=e>>1;used[k]=1;const R=e&1?rvI(items[k]):items[k];if(cur.length&&D2(B0(cur),A0(R))<.3&&!cur.at(-1).cl&&!R[0].cl){const q=cur.at(-1),z=q.at(-1),r=R[0];(z.x=z.x||[]).push(r[0],...(r[0].x||[]));cur[cur.length-1]=q.concat(r.slice(1));cur.push(...R.slice(1))}else cur=cur.concat(R);const o=mate[e^1];if(o<0)break;e=o}out.push(cur)}
  return out};
 const dot=(a,b)=>a[0]*b[0]+a[1]*b[1],touch=(x,y)=>{const d=-dot(x.t,y.t),px=x.t[0]-y.t[0],py=x.t[1]-y.t[1],pl=Math.hypot(px,py)||1;return 1-d-(x.k*-y.k<-.01?.05:0)+.02*(1-Math.abs(px)/pl)},lat=(g,u)=>Math.abs(g[0]*u[1]-g[1]*u[0]);
 const chain=G=>{const items=[];for(const p of G){const tag=(P,o)=>P.map((q,i)=>Object.assign(q.slice(),{o,i}));
   if(p.fixed&&p.st.length)for(const s of p.st)items.push([tag(s,{st:[s],pts:s})]);
   else if(p.closed&&p.pts){const q=p.pts.concat([p.pts[0]]);q.cl=p;items.push([q])}
   else if(p.pts&&p.pts.length>1)items.push([tag(p.pts,p)])}
  let I=items;
  I=join(I,.3,(x,y)=>x.q.cl||y.q.cl||-dot(x.t,y.t)<.97?null:touch(x,y));                                         /* rett fram */
  I=join(I,12,(x,y,d)=>{if(x.q.cl||y.q.cl||-dot(x.t,y.t)<.985||d>1.05*Math.min(plen(x.q),plen(y.q))+.5)return null;const g=[y.p[0]-x.p[0],y.p[1]-x.p[1]];return dot(g,x.t)<-.3||lat(g,x.t)>.35+.02*d?null:d}); /* rett fram med lite mellomrom */
  I=join(I,.3,(x,y)=>x.q.cl||y.q.cl||-dot(x.t,y.t)<-.6?null:touch(x,y));                                         /* rundt hjørner */
  const row=(x,y,d)=>{if(x.q.cl||y.q.cl)return null;const c=-dot(x.u,y.u);if(c<.82)return null;const m=[x.u[0]-y.u[0],x.u[1]-y.u[1]],l=Math.hypot(m[0],m[1]),u=[m[0]/l,m[1]/l],g=[y.p[0]-x.p[0],y.p[1]-x.p[1]],q=lat(g,u);return dot(g,u)<-.5||q>.6+.12*d?null:d+3*q+20*(1-c)};
  I=join(I,HOPMAX,row);                                                                                            /* samme rad */
  const near=lim=>(x,y,d)=>{const g=[y.p[0]-x.p[0],y.p[1]-x.p[1]],ax=x.q.cl||y.q.cl||Math.hypot(...x.u)<.5||Math.hypot(...y.u)<.5?[1,0]:x.u,q=lat(g,ax);return q>Math.max(8,.5*d)?null:d+1.5*q};
  for(const lim of[25,60])I=join(I,lim===25?12:HOPMAX,near(lim),lim);                                               /* korte rester tas med på veien */
  /* retninger: vannrett, loddrett, skrått; resten til slutt */
  const so=[],X1=I.map(R=>{const a=A0(R),b=B0(R),l=D2(a,b);let t=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI;t=((t%180)+180)%180;return{R,l,t,dir:l>.4*lenR(R)&&l>8}}),ad=(a,b)=>{const d=Math.abs(a-b)%180;return Math.min(d,180-d)};
  let left=X1.filter(x=>x.dir),grp=[];while(left.length){const h=new Array(36).fill(0);for(const x of left)h[Math.floor(x.t/5)%36]+=x.l;let bi=0,bv=-1;for(let i=0;i<36;i++){let v=2*h[i];for(let j=1;j<3;j++)v+=h[(i+j)%36]+h[(i+36-j)%36];if(v>bv){bv=v;bi=i}}
   const c=bi*5+2.5,N=left.filter(x=>ad(x.t,c)<=17);const w=N.reduce((s,x)=>s+x.l,0);let sx=0,sy=0;for(const x of N){sx+=x.l*Math.cos(x.t*Math.PI/90);sy+=x.l*Math.sin(x.t*Math.PI/90)}let th=Math.atan2(sy,sx)*90/Math.PI;if(th<0)th+=180;if(!N.length)break;grp.push({th,N,w});const S1=new Set(N);left=left.filter(x=>!S1.has(x))}
  const tw=grp.reduce((s,g)=>s+g.w,0),loose=X1.filter(x=>!x.dir).concat(left);grp=grp.filter(g=>{if(g.w>=.04*tw||grp.length===1)return true;loose.push(...g.N);return false});
  const rk=g=>ad(g.th,0)<=17?0:ad(g.th,90)<=17?1:2+g.th;grp.sort((a,b)=>rk(a)-rk(b));let cur=[0,0];const put=R=>{const f=D2(cur,B0(R))<D2(cur,A0(R))-1e-6?rvI(R):R;so.push(f);cur=B0(f)};
  for(const g of grp){const a=g.th*Math.PI/180,u=[Math.cos(a),Math.sin(a)];for(const x of g.N){const p=A0(x.R),q=B0(x.R),m=[(p[0]+q[0])/2,(p[1]+q[1])/2];x.o=-u[1]*m[0]+u[0]*m[1];x.s=u[0]*m[0]+u[1]*m[1]}
   g.N.sort((a,b)=>a.o-b.o);const rows=[];for(const x of g.N){const r=rows.at(-1);if(r&&x.o-r[0].o<2.5)r.push(x);else rows.push([x])}
   const ds=r=>Math.min(...r.flatMap(x=>[D2(cur,A0(x.R)),D2(cur,B0(x.R))]));if(ds(rows.at(-1))<ds(rows[0]))rows.reverse();
   for(const r of rows){r.sort((a,b)=>a.s-b.s);const e=x=>Math.min(D2(cur,A0(x.R)),D2(cur,B0(x.R)));if(e(r.at(-1))<e(r[0]))r.reverse();for(const x of r)put(x.R)}}
  while(loose.length){let bi=0,bd=1e18;loose.forEach((x,i)=>{const d=Math.min(D2(cur,A0(x.R)),D2(cur,B0(x.R)));if(d<bd){bd=d;bi=i}});put(loose.splice(bi,1)[0].R)}
  return so.map(R=>({st:R,runs:R,fixed:true,row:true}))};
 const seq=[],GG=[];L.groups.forEach(([c,G])=>{const ch=chain(G);GG.push([c,ch.length,pcCol(G[0],true)]);ch.forEach(p=>seq.push({p,c,col:pcCol(G[0],true)}))});const FR=chain(L.fr);FR.forEach(p=>seq.push({p,c:-1,col:'#111111'}));return{seq,GG,FR}}
/* løkke ved vending: 1–2 cm (regnes som 15 mm), i tillegg til tråden som går på baksiden mellom linjene */
const LOOP=15;let SQM=null;
function sewSeqM(){const L=layersC();if(!SQM||SQM.L!==L)SQM={L,v:sewSeq(L)};return SQM.v}
function sewSettle(){if(!isH()||!M||M.settled)return;M.settled=true;let x=0,e=null,c=null;for(const it of sewSeqM().seq){it.p.runs.forEach((q,i)=>{const d=e?Math.hypot(q[0][0]-e[0],q[0][1]-e[1]):0;if(i)x+=d;else if(e&&c===it.c&&d<=HOPMAX)x+=d+LOOP;e=q.at(-1)});c=it.c}
 M.thread+=x*1.0/1000;const tot=M.cstats?M.cstats.reduce((t,s)=>t+s.len,0)||1:1;for(const r of M.rules){if(/^Tråd: /.test(r[1]))r[1]=thrRule(M.thread);const m=/^Tråd (\d) \(/.exec(r[1]);if(m&&M.cstats)r[1]=colThr(M,+m[1]-1,M.cstats[+m[1]-1],tot)}}
/* stingene i en nummerert linje, i syretningen */
function sewStitches(p){return p.runs.flatMap(q=>{if(q.cl)return q.cl.st;const m=new Map();q.forEach((v,j)=>{for(const w of[v,...(v.x||[])])if(w.o){let A=m.get(w.o);if(!A)m.set(w.o,A=[]);A.push([j,w.i])}});
  return[...m].map(([o,A])=>{A.sort((a,b)=>a[0]-b[0]);const a=A[0],b=A.at(-1);return[(a[0]+b[0])/2,b[1]>=a[1]?o.st:revPiece(o).st]}).sort((a,b)=>a[0]-b[0]).flatMap(x=>x[1])})}
const sewPaths=it=>it.p.runs;
/* ---------- syretning ----------
   Røde sting ved siden av én lang linje i hver av opptil tre retninger, med en synål i enden. Viser at mønsteret sys i lange, rette linjer.
   Bare på skjermen: aldri i SVG, PDF eller PNG. */
const NODIR=['spiral','claby','truchet','nowaki','koru','mandala','voronoi','flow','textfill']; /* ingen gjennomgående linjer */
function sewDirs(){if(NODIR.includes(S.pattern))return[];const D=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),W=M.W,H=M.H,mid=[W/2,H/2],R=Math.min(W,H)/2,ad=(a,b)=>{const d=Math.abs(a-b)%180;return Math.min(d,180-d)},ang=(a,b)=>((Math.atan2(b[1]-a[1],b[0]-a[0])/D2R)%180+180)%180,pcs=M.pieces.filter(p=>p.layer==='pattern');
 /* rette biter av mønsterlinjene, og stingene som ligger på dem */
 const sg=[],sts=[];const add=(a,b)=>{const l=D(a,b);if(l>=2)sg.push({a,b,l,t:ang(a,b)})};
 for(const pc of pcs){if(pc.fixed)for(const s of pc.st){let a=s[0];for(let i=1;i<s.length;i++)if(i===s.length-1||ad(ang(s[i-1],s[i]),ang(s[i],s[i+1]))>1){add(a,s[i]);sts.push([a,s[i]]);a=s[i]}}
  else if(pc.pts&&pc.pts.length>1){const q=pc.closed?pc.pts.concat([pc.pts[0]]):pc.pts;let a=q[0];for(let i=1;i<q.length;i++)if(i===q.length-1||ad(ang(q[i-1],q[i]),ang(q[i],q[i+1]))>1){add(a,q[i]);a=q[i]}
   if(hs())for(const s of pc.st)sts.push([s[0],s.at(-1)])}}
 /* rader: biter i samme retning på samme rette linje */
 const rows=t=>{const u=[Math.cos(t*D2R),Math.sin(t*D2R)],n=[-u[1],u[0]],pr=(p,v)=>(p[0]-mid[0])*v[0]+(p[1]-mid[1])*v[1],L=sg.filter(x=>ad(x.t,t)<=2).map(x=>{const a=pr(x.a,u),b=pr(x.b,u);return{o:(pr(x.a,n)+pr(x.b,n))/2,a:Math.min(a,b),b:Math.max(a,b)}}).sort((x,y)=>x.o-y.o),C=[];
  for(const x of L){const c=C.at(-1);if(c&&x.o-c.o0<.6)c.push(x);else{const k=[x];k.o0=x.o;C.push(k)}}
  const out=[];for(const c of C){c.sort((x,y)=>x.a-y.a);let k=null;const end=()=>{if(k&&k.b-k.a>=30&&k.len/(k.b-k.a)>=.42)out.push({t,u,n,o:c.reduce((s,x)=>s+x.o,0)/c.length,a:k.a,b:k.b,L:k.b-k.a,cv:Math.min(1,k.len/(k.b-k.a))})};
   for(const x of c){if(k&&x.a-k.b<=30){k.len+=Math.max(0,x.b-Math.max(x.a,k.b));k.b=Math.max(k.b,x.b)}else{end();k={a:x.a,b:x.b,len:x.b-x.a}}}end()}return out};
 const h=new Float64Array(180);for(const x of sg)h[Math.round(x.t)%180]+=x.l;const T=[];for(let g=0;g<10;g++){let bi=-1,bv=0;for(let i=0;i<180;i++){if(T.some(t=>ad(t,i)<=8))continue;const v=h[i]*1.01+h[(i+1)%180]+h[(i+179)%180];if(v>bv){bv=v;bi=i}}if(bi<0)break;const N=sg.filter(x=>ad(x.t,bi)<=1.5),w=N.reduce((s,x)=>s+x.l,0);T.push(((N.reduce((s,x)=>{let d=x.t-bi;if(d>90)d-=180;if(d<-90)d+=180;return s+d*x.l},0)/w+bi)%180+180)%180)}
 let grp=(S.pattern==='kikko'?[]:T).map(t=>{const N=rows(t);return{N,w:N.reduce((s,x)=>s+x.L*x.cv*x.cv,0),m:Math.max(0,...N.map(x=>x.L))}}).filter(g=>g.m>=.75*R);const top=Math.max(0,...grp.map(g=>g.w)),lm=Math.max(0,...grp.map(g=>g.m));grp=grp.filter(g=>g.w>=.12*top&&g.m>=.4*lm).sort((a,b)=>b.w-a.w).slice(0,3);
 const off=Math.max(1.5,Math.min(2.2,S.size*.13)),mv=(p,m)=>[p[0]+m[0],p[1]+m[1]],out=[];
 for(const g of grp){let best=null,bs=-1e9;for(const c of g.N){const p=(s,o)=>[mid[0]+c.u[0]*s+c.n[0]*o,mid[1]+c.u[1]*s+c.n[1]*o],B=p(c.b,c.o),near=out.reduce((v,x)=>Math.max(v,1-D(x.tip,B)/30),0),s=c.L/g.m+.5*c.cv-.5*Math.abs(Math.abs(c.o)/R-.25)-.8*near;if(s>bs+1e-9){bs=s;best=c;c.p=p}}
  const c=best,o=c.o+(c.o>0?-off:off),nl=Math.min(17,c.L*.3),end=c.b-nl,pr=p=>[(p[0]-mid[0])*c.u[0]+(p[1]-mid[1])*c.u[1],(p[0]-mid[0])*c.n[0]+(p[1]-mid[1])*c.n[1]];
  let st=hs()?sts.filter(s=>ad(ang(s[0],s[1]),c.t)<=12).map(s=>[pr(s[0]),pr(s[1])]).filter(([a,b])=>Math.abs((a[1]+b[1])/2-c.o)<.7).map(([a,b])=>a[0]<b[0]?[a[0],b[0]]:[b[0],a[0]]):Array.from({length:Math.floor(c.L/6)},(_,i)=>[c.a+i*6+1,c.a+i*6+5]);
  st=st.filter(([a,b])=>a>=c.a-.5&&b<=end-.5&&b-a>.8).sort((a,b)=>a[0]-b[0]);if(!st.length)continue;out.push({st:st.map(([a,b])=>[c.p(a,o),c.p(b,o)]),eye:c.p(end,o),tip:c.p(c.b,o),u:c.u,t:c.t})}
 if(out.length)return out;
 /* bølgemønstre uten rette linjer: følg én lang bølge tvers over (samme linjer som i syveiledningen) */
 let best=null,bs=0;for(const it of sewSeqM().seq){if(it.c<0||it.p.runs.some(q=>q.cl))continue;const P=it.p.runs.flat(),A=P[0],B=P.at(-1),L=D(A,B);if(L<1.2*R)continue;const u=[(B[0]-A[0])/L,(B[1]-A[1])/L],n=[-u[1],u[0]];let dev=0,back=0,s0=0,m=0;for(const p of P){const x=p[0]-A[0],y=p[1]-A[1],s=x*u[0]+y*u[1],q=x*n[0]+y*n[1];dev=Math.max(dev,Math.abs(q));back=Math.max(back,s0-s);s0=Math.max(s0,s)}
  const o=(mid[0]-A[0])*n[0]+(mid[1]-A[1])*n[1];if(dev>.12*L||back>1||Math.abs(o)>.75*R)continue;const s=L/R-Math.abs(o)/R;if(!best||s>bs){bs=s;best={it,A,B,L,u,sd:o>=0?1:-1}}}
 if(!best)return[];const c=best,nl=Math.min(17,c.L*.3),end=c.L-nl,at=p=>(p[0]-c.A[0])*c.u[0]+(p[1]-c.A[1])*c.u[1],
  all=hs()?sewStitches(c.it.p).map(s=>[s[0],s.at(-1)]):c.it.p.runs.flatMap(q=>{const k=cumLen(q),Z=k.at(-1),o=[];for(let s=0;s<Z-1;s+=6)o.push([sub(q,k,s,s+.01)[0],sub(q,k,s,Math.min(Z,s+4)).at(-1)]);return o}),
  loc=s=>{const l=D(s[0],s[1])||1;return[-(s[1][1]-s[0][1])/l*c.sd*off,(s[1][0]-s[0][0])/l*c.sd*off]},red=all.filter(s=>at(s[1])<=end-.5&&D(s[0],s[1])>.8).map(s=>{const m=loc(s);return[mv(s[0],m),mv(s[1],m)]});if(!red.length)return[];
 const z=all.at(-1),tip=mv(z[1],loc(z)),e=red.at(-1)[1],l=D(e,tip)||1,v=[(tip[0]-e[0])/l,(tip[1]-e[1])/l],k=Math.min(nl,l*.92);return[{st:red,eye:[tip[0]-v[0]*k,tip[1]-v[1]*k],tip,u:v,t:ang(c.A,c.B),wavy:true}]}
const RED='#d8261c',lum3=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
function drawDirs(ctx,o,k){const F=o.look==='fabric',w=Math.max(1.4/k,.55,Math.min(1,S.stW*1.1)),g=lum3(S.fabric),c=F?(g[0]>110&&g[1]<120&&g[2]<120?'#ffd23f':(g[0]*.3+g[1]*.59+g[2]*.11)<110?'#ff4a3d':RED):RED;ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
 for(const d of M.dirs){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();for(const[a,b]of d.st){ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1])}const e=d.st.at(-1)[1];ctx.stroke();
  /* tråden fra siste sting inn i nåløyet */
  const nl=Math.hypot(d.tip[0]-d.eye[0],d.tip[1]-d.eye[1]),u=d.u,n=[-u[1],u[0]],p=(s,t)=>[d.eye[0]+u[0]*s+n[0]*t,d.eye[1]+u[1]*s+n[1]*t],h=nl*.045,h0=p(nl*.1,0);
  ctx.lineWidth=w*.6;ctx.beginPath();ctx.moveTo(e[0],e[1]);ctx.lineTo(h0[0],h0[1]);ctx.stroke();
  const poly=[p(0,h*.5),p(nl*.06,h),p(nl*.22,h),p(nl*.6,h*.8),p(nl,0),p(nl*.6,-h*.8),p(nl*.22,-h),p(nl*.06,-h),p(0,-h*.5)];ctx.beginPath();poly.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.closePath();ctx.fillStyle='#d5dbe4';ctx.fill();ctx.strokeStyle='#39414f';ctx.lineWidth=.22;ctx.stroke();
  const a=p(nl*.06,0),b=p(nl*.17,0);ctx.strokeStyle=c;ctx.lineWidth=h*.9;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke()}
 ctx.restore()}
/* sytipsene – samme tekst i PDF-en, på siden og i simulatoren */
function sewText(){const P=PAT[S.pattern],F=sewF,order=P.kind==='loop'?[X('sgO1')]:[X('sgO1'),X('sgO3')],pract=[],sl=S.stitch,gp=S.gap;if(NC()>1)order.push(X('sgO2'));if(P.kind==='st')order.push(X('sgOst'));if(P.kind==='loop')order.push(X('sgOloop'));
 const tips=[],id=S.pattern,has=(...a)=>a.includes(id);
 if(P.kind==='st')tips.push('tLoose');
 if(has('sayagata','inazuma','laby','claby','maze','igeta'))tips.push('tCount');
 if(has('seigaiha','uroko','yamagata','amime','waves','nowaki'))tips.push('tWave');
 if(has('higaki','ajiro','masu','tatewaku'))tips.push('tGroup');
 if(has('nanako','fundo'))tips.push('tCircle');
 if(has('kikko','kagome','hishi','yarai','koshi','kakushippo','futaebishi','asanoha','sqAsa','overlay','shippo','tsunagibishi','bishamon','hanabishi','matsukawa'))tips.push('tDir');
 if(P.x||has('kagome','koshi','hishi','asanoha','shippo','overlay'))tips.push('tCross');
 if(has('asanoha','sqAsa','web','mandala','stars','hanabishi'))tips.push('tNode');
 if(M.rules.some(r=>r[0]!=='ok'&&/avviker mer enn 0,5 mm/.test(r[1])))tips.push('tCurve');
 pract.push(F('p1',{s:fmt(sl,1),g:fmt(gp,1),n:Math.round(100/(sl+gp))}),X('p2'),X('m1'),X('p3'),X('p6'),X('p4'));
 if(M.thread)pract.push(F('p5',{m:fmt(M.thread,1)}));for(const r of M.rules)if(/^Tråd \d/.test(r[1]))pract.push(tr(r[1]));
 const xs=(...a)=>a.map(X);return{order,before:xs('b1','b2','b3','b4'),join:xs('j1','j2','j3'),end:xs('e1','e2','e3'),tips:tips.map(X),pract,about:[tr(P.n)+'. '+X(P.t?'sgTrad':'sgExp'),tr(P.d)]}}
function renderSewTips(){const h=$('#sewtips');h.hidden=!isH();if(!isH()||!M)return;const x=sewText(),ul=(k,L)=>L.length?`<h3>${esc(X(k))}</h3><ul>${L.map(l=>`<li>${esc(l)}</li>`).join('')}</ul>`:'',ps=(k,L)=>`<h3>${esc(X(k))}</h3>`+L.map(l=>`<p>${esc(l)}</p>`).join('');
 $('#sewtxt').innerHTML=ul('sgBefore',x.before)+ps('sgOrder',x.order)+ul('sgTips',x.tips)+ul('sgPract',x.pract)+ul('sgJoin',x.join)+ul('sgEnd',x.end)+ps('sgAbout',x.about)}
function sewGuidePages(pages){const k=72/25.4,P=PAT[S.pattern],{W,H}=M,F=sewF,{seq,GG,FR}=sewSeqM(),paths=sewPaths;
 const ax=15,aw=180,ay=42,ah=213,s=Math.min(aw/W,ah/H),ox=ax+(aw-W*s)/2,X0=x=>((ox+x*s)*k).toFixed(2),Y0=y=>((297-(ay+y*s))*k).toFixed(2);
 const rgbS=h=>{const n=parseInt(String(h).slice(1),16)||0;return`${((n>>16)/255).toFixed(3)} ${(((n>>8)&255)/255).toFixed(3)} ${((n&255)/255).toFixed(3)}`};
 const poly=Q=>Q.map((q,i)=>`${X0(q[0])} ${Y0(q[1])} ${i?'l':'m'}`).join(' ');
 let c='1 J 1 j\n'+`0.78 G 0.4 w ${poly(M.shape)} h S${M.shape.hole?' '+poly(M.shape.hole)+' h S':''}\n`;
 const n=seq.length,every=Math.max(1,Math.ceil(n/200)),z=Math.max(3.4,Math.min(6.5,s*4)),lab=[];
 seq.forEach((it,i)=>{c+=`${rgbS(it.col)} RG 0.6 w `;for(const q of paths(it))if(q.length>1)c+=poly(q)+' S ';c+='\n';
  const R=paths(it);let pd0=null;c+='q 0.55 G 0.35 w [1.2 1.6] 0 d ';for(let j=1;j<R.length;j++){const e=R[j-1].at(-1),f=R[j][0];if(Math.hypot(f[0]-e[0],f[1]-e[1])>6)c+=poly([e,f])+' S '}c+='Q\n';const st=R[0][0];R.forEach((q0,ri)=>{if(q0.length<2)return;let tot=0;for(let j=1;j<q0.length;j++)tot+=Math.hypot(q0[j][0]-q0[j-1][0],q0[j][1]-q0[j-1][1]);
  let acc=0,mid=null,dir=null;for(let j=1;j<q0.length;j++){const d=Math.hypot(q0[j][0]-q0[j-1][0],q0[j][1]-q0[j-1][1]);if(acc+d>=tot*.5&&d>0){const t=(tot*.5-acc)/d;mid=[q0[j-1][0]+(q0[j][0]-q0[j-1][0])*t,q0[j-1][1]+(q0[j][1]-q0[j-1][1])*t];dir=[(q0[j][0]-q0[j-1][0])/d,(q0[j][1]-q0[j-1][1])/d];break}acc+=d}
  const f0=ri?Math.hypot(q0[0][0]-R[ri-1].at(-1)[0],q0[0][1]-R[ri-1].at(-1)[1]):0,r=.55/s;if(!ri)c+=`${rgbS(it.col)} rg ${X0(st[0]-r)} ${Y0(st[1])} m ${X0(st[0])} ${Y0(st[1]-r)} l ${X0(st[0]+r)} ${Y0(st[1])} l ${X0(st[0])} ${Y0(st[1]+r)} l h f\n`;
  if(mid&&tot*s>3&&(!ri||!pd0||pd0[0]*dir[0]+pd0[1]*dir[1]<.5||ri%6===0)){pd0=dir;const a=1.5/s,b=.8/s,tip=[mid[0]+dir[0]*a*.5,mid[1]+dir[1]*a*.5],l1=[tip[0]-dir[0]*a-dir[1]*b,tip[1]-dir[1]*a+dir[0]*b],l2=[tip[0]-dir[0]*a+dir[1]*b,tip[1]-dir[1]*a-dir[0]*b];c+=`${X0(l1[0])} ${Y0(l1[1])} m ${X0(tip[0])} ${Y0(tip[1])} l ${X0(l2[0])} ${Y0(l2[1])} l S\n`}});
  if(i%every===0||i===n-1)lab.push([st,String(i+1)])});
 for(const[p,t]of lab){const x=(ox+p[0]*s)+.7,y=297-(ay+p[1]*s)+.5;c+=`1 g BT /F1 ${z} Tf 2 Tr 1.2 w 1 G ${(x*k).toFixed(2)} ${(y*k).toFixed(2)} Td (${t}) Tj ET 0 Tr 0 g BT /F1 ${z} Tf ${(x*k).toFixed(2)} ${(y*k).toFixed(2)} Td (${t}) Tj ET\n`}
 const T=(x,y,zz,t,b)=>`0 g BT /F${b?2:1} ${zz} Tf ${(x*k).toFixed(2)} ${(y*k).toFixed(2)} Td (${pEsc(t)}) Tj ET\n`;
 c+=T(15,279,15,X('sgTitle')+' – '+tr(P.n),1);let yy=273;for(const l of wrapW(X('sgMap')+(every>1?' '+F('sgEvery',{n:every}):''),180,8.5)){c+=T(15,yy,8.5,l);yy-=4}
 let a0=1,lx=15;const leg=[],one=t=>t.replace(/(\d+)–\1(?!\d)/,'$1');GG.forEach(([cc,nn,col])=>{leg.push([col,one(NC()>1?F('sgCol',{c:cc+1,a:a0,b:a0+nn-1}):F('sgCol',{c:1,a:a0,b:a0+nn-1}).replace(/^[^:]*: /,''))]);a0+=nn});if(FR.length)leg.push(['#111111',one(F('sgFr',{a:a0,b:a0+FR.length-1}))]);
 yy-=1;for(const[col,t]of leg){if(lx>150){lx=15;yy-=4.5}c+=`${rgbS(col)} rg ${(lx*k).toFixed(2)} ${((yy-.3)*k).toFixed(2)} ${(3*k).toFixed(2)} ${(2.6*k).toFixed(2)} re f\n`+T(lx+4.5,yy,8.5,t);lx+=Math.max(45,cwm(8.5)*t.length+10)}
 c+=logoOps(210-15-LGW(12),8,12,0.35)+T(15,10,7,'Sashiko · '+tr(P.n)+' · '+designId());pages.push({w:595.28,h:841.89,c});
 /* tekstside */
 let t='',y=776;const TT=(s0,zz,x=50,b)=>{if(y<60){t+=logoOps(210-15-LGW(12),8,12,0.35);pages.push({w:595.28,h:841.89,c:t});t='';y=776}t+=`BT /F${b||zz>=11?2:1} ${zz} Tf ${x} ${y} Td (${pEsc(s0)}) Tj ET\n`;y-=zz*1.5};
 const para=(s0,bul)=>{const ls=wrapW((bul?'– ':'')+s0,170,10);if(y-(ls.length-1)*15<60)y=0;ls.forEach((l,i)=>TT(l,10,bul&&i?60:50));y-=bul?1:4};
 TT(X('sgTitle')+' – '+tr(P.n),18);const tx=sewText(),sec=(h,L,b)=>{if(!L.length)return;y-=6;if(y<115)y=0;TT(X(h),14);for(const l of L)para(l,b)};sec('sgBefore',tx.before,1);sec('sgOrder',tx.order);
 sec('sgTips',tx.tips,1);sec('sgPract',tx.pract,1);sec('sgJoin',tx.join,1);sec('sgEnd',tx.end,1);sec('sgAbout',tx.about);
 t+=logoOps(210-15-LGW(12),265,12,0.3);pages.push({w:595.28,h:841.89,c:t})}
function pdfOut(){sewSettle();const{W,H}=M,k=72/25.4,hand=S.purpose==='hand',P=PAT[S.pattern];
 const o=pdfOpts();
 const ops=drawOps(o),pages=[],title='Sashiko – '+tr(P.n)+' – '+(hand?X('mal for håndsøm'):tr(isP()?'Penplotter':'Broderisymaskin'));
 const txt=(x,y,z,t)=>`BT /F${z>=11?2:1} ${z} Tf ${(x*k).toFixed(2)} ${(y*k).toFixed(2)} Td (${pEsc(t)}) Tj ET\n`;
 const foot=(info,pw=210,sh=12)=>{const lh=Math.min(15,sh-4.5),lx=pw-5-LGW(lh),Rx=lx-3;let c=logoOps(lx,3.5,lh,0.35)+`0 G 0.5 w ${10*k} ${9.2*k} m ${60*k} ${9.2*k} l S\n`;for(let i=0;i<=5;i++)c+=`${(10+i*10)*k} ${9.2*k} m ${(10+i*10)*k} ${(i%5?10.2:11)*k} l S\n`;
  const sc=wrapW(X('scale'),Rx-63,7).slice(0,1);sc.forEach(l=>{c+=txt(63,8.8,7,l)});
  let tl=wrapW(title+' · '+designId()+(info?' · '+info:''),Rx-10,6.5);if(tl.length>2){tl=tl.slice(0,2);tl[1]=tl[1].replace(/\s*\S*$/,'')+' …'}tl.forEach((l,i)=>{c+=txt(10,3.8+(tl.length-1-i)*2.3,6,l)});return c};
 const mkPages=(ops,pre)=>{const pf=t=>pre?pre+' · '+t:t;
 if(S.tile&&hand){const T=tileLayout(W,H),{A,pw,ph,side,top,n}=T;
  for(const t of T.tiles){const bx=side,by=A[1]-top-ph;
   let c=`q ${(bx*k).toFixed(3)} ${(by*k).toFixed(3)} ${(pw*k).toFixed(3)} ${(ph*k).toFixed(3)} re W n ${k} 0 0 ${-k} ${((side-t.x)*k).toFixed(3)} ${((A[1]-top+t.y)*k).toFixed(3)} cm\n${ops}Q\n`;
   if(n>1)c+=`0.8 G 0.3 w [3 3] 0 d ${(bx*k).toFixed(3)} ${(by*k).toFixed(3)} ${(pw*k).toFixed(3)} ${(ph*k).toFixed(3)} re S [] 0 d\n`;
   c+=foot(pf(n>1?`${X('ark')} ${t.r*T.cols+t.c+1} ${X('av')} ${n} (${X('rad')} ${t.r+1}, ${X('kolonne')} ${t.c+1}) – ${T.ov} mm ${X('overlapp, legg arkene kant mot stiplet linje')}`:`${W} × ${H} mm`),A[0]);
   pages.push({w:A[0]*k,h:A[1]*k,c})}}
 else{const fh=hand?17:0;let c=`q ${k} 0 0 ${-k} 0 ${((H+fh)*k).toFixed(3)} cm\n${ops}Q\n`;if(hand)c+=foot(pf(`${W} × ${H} mm`),W,17);pages.push({w:W*k,h:(H+fh)*k,c})}};
 mkPages(ops,'');if(hand&&NC()>1&&S.colorPages)COLS().forEach((h,i)=>mkPages(drawOps({...o,only:i}),`${X('Tråd')} ${i+1} ${X('av')} ${NC()} (${h})`));
 if(hand&&S.sewGuide)sewGuidePages(pages);
 if(S.settingsPage){let t='',y=776;const T=(s,z,x=50)=>{if(y<60){t+=logoOps(210-15-LGW(12),8,12,0.35);pages.push({w:595.28,h:841.89,c:t});t='';y=776}t+=`BT /F${z>=11?2:1} ${z} Tf ${x} ${y} Td (${pEsc(s)}) Tj ET\n`;y-=z*1.5};
  const wrap=(s,n)=>{const o=[];let l='';for(const w of s.split(' ')){if((l+' '+w).length>n){o.push(l);l=w}else l=l?l+' '+w:w}o.push(l);return o};
  T(X('UrticaOpenSashiko – innstillinger'),18);y-=6;for(const[a,b]of settingsList()){wrap(`${a}: ${b}`,92).forEach((l,i)=>T(l,10,i?62:50))}y-=8;T(tr('Regelsjekk'),14);
  for(const[cl,tx]of M.rules)wrap((X(cl==='ok'?'OK':cl==='warn'?'Obs':'Feil')+'  ')+tr(tx),92).forEach((l,i)=>T(l,10,i?62:50));
  if(hand){y-=8;T(X('Tips for håndsøm'),14);for(const l of[X('tip1'),X('tip2'),X('tip3'),X('tip4')])wrap('– '+l,92).forEach((x,i)=>T(x,10,i?62:50))}
  y-=8;T(X('Merk'),14);wrap(X('rawsvg'),92).forEach((l,i)=>T(l,10,50));y-=2;wrap(X('pdfvec'),92).forEach((l,i)=>T(l,10,50));y-=8;T(X('Laget')+' '+new Date().toLocaleDateString(loc()),9);t+=logoOps(210-15-LGW(12),265,12,0.35);pages.push({w:595.28,h:841.89,c:t})}
 return pdfBytes(pages)}
async function pngOut(){const{W,H}=M;let dpi=+S.pngDpi,px=W/25.4*dpi,py=H/25.4*dpi;const lim=16e6;let note='';if(px*py>lim){const f=Math.sqrt(lim/(px*py));dpi=Math.floor(dpi*f);px=W/25.4*dpi;py=H/25.4*dpi;note=` (redusert til ${dpi} dpi)`}
 const cv=document.createElement('canvas');cv.width=Math.round(px);cv.height=Math.round(py);const ctx=cv.getContext('2d');renderTo(ctx,dpi/25.4,0,0,{look:look(),clear:S.pngClear});
 const b=await new Promise(r=>cv.toBlob(r,'image/png'));return{b,note}}

async function tune(){const P=PAT[S.pattern];if(P.kind==='st'){S.size=Math.min(40,Math.round((S.stitch+2*S.hitoInset)*4)/4);renderPanel();changed();msg('Rutestørrelsen er satt slik at stingene blir '+fmt(S.stitch)+' mm.');return}
 const s0=S.size,cands=[];for(let x=Math.max(1,s0*.8);x<=Math.min(40,s0*1.2)+1e-9;x+=.25)cands.push(Math.round(x*4)/4);let best=s0,bs=Infinity;msg('Prøver '+cands.length+' rutestørrelser …');
 for(const c of cands){S.size=c;const m=build();const sc=m.score+m.cr+m.tc*.05+Math.abs(c-s0)/s0*.02;if(sc<bs){bs=sc;best=c}await new Promise(r=>setTimeout(r,0))}
 S.size=best;renderPanel();changed();msg(best===s0?'Rutestørrelsen '+fmt(s0,2)+' mm gir allerede jevnest sting.':'Rutestørrelsen er endret fra '+fmt(s0,2)+' til '+fmt(best,2)+' mm. Bruk «Angre» for å gå tilbake.')}
function patDefaults(id){const p=PAT[id];S.pattern=id;S.warpV=2;S.size=p.size;S.rot=p.rot;S.offX=0;S.offY=0;S.stretch=100;S.jitter=0;if(p.cnt)S.count=p.cnt[3];if(p.vars)p.vars.forEach((v,i)=>{S['v'+(i+1)]=v[4]});if(id==='higaki'){S.v1=isH()?0:1;S.v2=isH()?0:10}if(p.hd&&isH())for(const k in p.hd)S[k]=p.hd[k]}
function randomPattern(trad,only){const pool=only?[only]:Object.keys(PAT).filter(k=>!!PAT[k].t===trad&&k!==S.pattern),R=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)];
 const snap=JSON.stringify(S);let p,ok=false,tries=0;
 const tStart=performance.now();for(;tries<12&&!ok&&performance.now()-tStart<2500;tries++){const id=pick(pool);p=PAT[id];patDefaults(id);
  if(!trad){const rr=p.rr||{};if(p.cnt)S.count=Math.round(R(p.cnt[1],p.cnt[2]));if(p.kind!=='loop')S.rot=pick(rr.rot||[0,0,0,15,30,45,60,90]);S.seed=1+Math.floor(Math.random()*9999);
   if(p.wave){S.amp=Math.round(R(2,10)*2)/2;S.wave=Math.round(R(20,80));S.phase=Math.round(R(0,90))}
   if(p.word)S.word=pick(['sashiko','indigo','sting','tråd','bølge','lapp','fjord','jærstrand','redesign','skaperglede']);
   if(p.kind==='st')S.size=pick([4,5,6]);else S.size=Math.min(20,Math.round(p.size*R(...(rr.sf||[.85,1.25]))*4)/4);
   if(p.vars)for(const[i,v]of p.vars.entries()){const q=rr['v'+(i+1)];S['v'+(i+1)]=Array.isArray(q)&&q.length&&Array.isArray(q[0])?pick(q)[0]:Math.round(R(...(q||[v[1],v[2]]))/v[3])*v[3]}if(p.kind!=='loop')S.jitter=pick(rr.jit||[20,30,40,50,60])}
  const m=build(),short=m.rules.some(r=>r[0]!=='ok'&&/korte|krysser|nesten/.test(r[1]));ok=m.n>8&&!m.cr&&!m.tc&&!short;if(trad)ok=true}
 if(!ok){merge(JSON.parse(snap));msg('Fant ikke et nytt mønster som oppfylte reglene – prøv igjen.');renderPanel();changed();return}
 renderPanel();changed();msg((only?'Ny variant':'Tilfeldig '+(trad?'tradisjonelt':'nytt'))+': '+p.n+(trad?'':' – sjekket mot reglene')+'. Trykk igjen for et nytt, eller «Angre».')}
/* språk */
const I18=(()=>{try{const j=JSON.parse(document.getElementById('i18n').textContent);j.rx=j.rx.map(([a,...r])=>[new RegExp(a),...r]);return j}catch(e){return{d:{},rx:[]}}})();
const enNum=s=>gLang==='en'?String(s).replace(/(\d),(?=\d)/g,'$1.').replace(/(\d)[\u00a0\u202f](?=\d{3}(?!\d))/g,'$1,'):s,fmtL=(n,d)=>enNum(fmt(n,d));
const plz=(n,s)=>String(s).replace(/härva\/or/,n===1?'härva':'härvor').replace(/Strang\/Stränge/,n===1?'Strang':'Stränge').replace(/\((r|s|n)\)/,(_,x)=>n===1?'':x),plf=s=>typeof s==='string'&&/\((r|s|n)\)|härva\/or|Strang\/Stränge/.test(s)?s.replace(/(\d+) (\S+\((?:r|s|n)\)|härva\/or|Strang\/Stränge)/g,(_,n,w)=>n+' '+plz(+n,w)):s;
function tr(t){return plf(tr0(t))}
function tr0(t){if(gLang==='no'||t==null||t==='')return t;t=String(t);const i={da:0,en:1,sv:2,de:3}[gLang]??1,e=I18.d[t];if(e)return e[i]||e[1];for(const r of I18.rx){const m=t.match(r[0]);if(m)return (r[i+1]||r[2]).replace(/\$(\d)/g,(_,n)=>enNum(m[+n]||''))}
 if(/\d[\u00a0\u202f ]\d{3}/.test(t)){const t2=t.replace(/(\d)[\u00a0\u202f ](?=\d{3}(?!\d))/g,'$1'),lc={da:'da-DK',en:'en-GB',sv:'sv-SE',de:'de-DE'}[gLang]||'en-GB';for(const r of I18.rx){const m=t2.match(r[0]);if(m)return (r[i+1]||r[2]).replace(/\$(\d)/g,(_,n)=>/^\d{4,}$/.test(m[+n]||'')?Number(m[+n]).toLocaleString(lc):enNum(m[+n]||''))}}return t}
function applyStatic(){document.querySelectorAll('[data-i18n]').forEach(el=>el.textContent=tr(el.dataset.i18n));document.documentElement.lang=gLang}
function relang(){applyStatic();renderGuide();renderPanel();regen()}
/* veiledning */
const GD=(()=>{try{return JSON.parse(document.getElementById('guidedata').textContent)}catch(e){return null}})();
let gLang=(()=>{try{const l=localStorage.getItem('sashiko-lang');if(l)return l}catch(e){}const n=(navigator.language||'no').toLowerCase();return n.startsWith('da')?'da':n.startsWith('sv')?'sv':n.startsWith('de')?'de':n.startsWith('en')?'en':'no'})();
function patSecs(full){const TX=`Tradisjonelle sashiko-mønstre er geometriske mønstre som har vært brukt i Japan i flere hundre år, særlig fra Edo-tiden, da sashiko ble brukt til å forsterke, lappe og varme klær og tekstiler. De har japanske navn, bygger på et rutenett av gjentakelser og har ofte en symbolsk betydning, for eksempel vekst, beskyttelse eller langt liv. Hitomezashi (ett sting per rute) er en egen tradisjonell gruppe.`,NX=`Eksperimenterende sashiko er nye mønstre laget for denne generatoren. De følger de samme sashiko-reglene – jevne løpesting, mellomrom der linjer krysser, ingen sting over hverandre og linjer som kan sys eller tegnes sammenhengende – men har nye former som labyrinter, spiraler, bølger, rosetter, tilfeldighet og mønstre laget av ord. De har ingen historisk betydning, men er moderne tolkninger som inviterer til eksperimentering.`,L=t=>Object.values(PAT).filter(p=>!!p.t===t);if(!full)return[[tr('Mønstrene'),[tr(TX),tr('Tradisjonell sashiko')+': '+L(true).map(p=>tr(p.n)).join(', ')+'.',tr(NX),tr('Eksperimenterende sashiko')+': '+L(false).map(p=>tr(p.n)).join(', ')+'.']]];return[[tr('Tradisjonell sashiko'),[tr(TX),tr('Hvert mønster har egne innstillinger i trinn 2. Navnet på japansk står først.')].concat(L(true).map(p=>`${tr(p.n)}: ${tr(p.d)}`))],[tr('Eksperimenterende sashiko'),[tr(NX)].concat(L(false).map(p=>`${tr(p.n)}: ${tr(p.d)}`))]]}
function ctlRef(){const o=[];for(const[id,t,cs]of G){const it=[];for(const c of cs){const k=hintKey(c);if(!k||!HELP[k])continue;let l='';try{l=c.t==='pat'?tr('Mønster'):tr(val(c.l))}catch(e){continue}it.push(`${l}: ${hl(k)}`)}if(it.length)o.push([id==='linje'?tr('Linjetype'):tr(val(t)),it])}return o}
const gShort=items=>items.filter(t=>t[0]==='*').map(t=>t.slice(1)),gAll=items=>items.map(t=>t[0]==='*'?t.slice(1):t);
function renderGuide(){if(!GD)return;const g=GD[gLang]||GD.no;$('#gtitle').textContent=g.title;$('#gpdf').textContent=g.pdf;$('#gdoc').textContent=g.doc;
 document.querySelectorAll('.langs button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===gLang)));
 const pi={hand:1,digital:2,plotter:3}[S.purpose]||1,secs=g.s.filter((_,i)=>i===0||i===pi||i===4).map(([h,it])=>[h,gShort(it)]).concat(patSecs(false),g.s.filter((_,i)=>i>=5).map(([h,it])=>[h,gShort(it)]),[[g.pdf,[tr('Full veiledning med alle valg, variabler og mønstre finnes i PDF-en.')]]]);$('#gfor').textContent=tr('Viser veiledning for')+': '+tr((MODES.find(m=>m[0]===S.purpose)||MODES[0])[1]);
 $('#gtext').innerHTML=`<p class="lead">${esc(g.lead)}</p>`+secs.map(([h,items])=>`<section><h3>${esc(h)}</h3><ul>${items.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></section>`).join('');}
document.addEventListener('click',e=>{const a=e.target.closest('a[href="#veiledning"]');if(a){const d=$('#gdet');if(d)d.open=true}});
if(location.hash==='#veiledning'){const d=document.getElementById('gdet');if(d)d.open=true}
document.addEventListener('click',e=>{const b=e.target.closest('.langs button');if(!b)return;gLang=b.dataset.lang;try{localStorage.setItem('sashiko-lang',gLang)}catch(err){}relang()});
function guidePdf(){const g=GD[gLang]||GD.no,k=72/25.4,pages=[];let c='',y=0;const W=210,H=297;
 const wrap=(t,n)=>{const o=[];let l='';for(const w of t.split(' ')){if((l+' '+w).length>n){o.push(l);l=w}else l=l?l+' '+w:w}o.push(l);return o};
 const T=(x,yy,z,t)=>{c+=`BT /F${z>=11?2:1} ${z} Tf ${(x*k).toFixed(2)} ${(yy*k).toFixed(2)} Td (${pEsc(t)}) Tj ET\n`};
 const page=()=>{if(c){c+=logoOps(W-15-LGW(12),4,12,0.35);T(15,12,8,`${tr('UrticaOpenSashiko')} · ${g.title} · ${pages.length+1}`);pages.push({w:W*k,h:H*k,c})}c='';y=H-20};
 const need=h=>{if(y-h<26)page()};
 page();T(15,y,20,tr('UrticaOpenSashiko'));y-=9;T(15,y,14,g.title);y-=9;
 for(const l of wrap(g.leadFull||g.lead,88)){need(6);T(15,y,10.5,l);y-=5.2}y-=3;
 for(const[h,items]of g.s.filter((_,i)=>i<=4).map(([h,it])=>[h,gAll(it)]).concat(patSecs(true),[[tr('Alle valg og variabler'),[]]],ctlRef(),g.s.filter((_,i)=>i>=5).map(([h,it])=>[h,gAll(it)]))){need(16);y-=3;T(15,y,13,h);y-=7;for(const it of items){const ls=wrap(it,92);need(ls.length*4.8+1);ls.forEach((l,i)=>{T(i?20:15,y,10,(i?'':'\u2022  ')+l);y-=4.8});y-=1.4}}
 page();
 return pdfBytes(pages,'UrticaOpenSashiko - '+g.title)}
/* nedlasting */
const dlP=(window.claude&&typeof window.claude.use==='function')?window.claude.use('downloads').catch(()=>null):Promise.resolve(null);
async function save(name,data,mime){msg('Lager '+name+' …');const DL=await Promise.race([dlP,new Promise(r=>setTimeout(()=>r(null),4000))]);
 if(DL){try{await DL.save({filename:name,data});msg('Lagret '+name);return true}catch(e){msg(e&&e.code==='declined'?'Lagring avbrutt.':e&&e.code==='host_unavailable'?'Appen kan ikke lagre filer her – åpne siden i en nettleser.':'Kunne ikke lagre: '+(e&&(e.code||e.message)));return false}}
 try{const blob=new Blob([data],{type:'application/octet-stream'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);msg('Nedlasting startet: '+name+'. Skjer ingenting, bruk «Kopier plotter-SVG».')}catch(e){msg('Nedlasting er ikke tilgjengelig her.')}}
/* Zip uten komprimering, så alle tre filene kan lagres med ett trykk. Safari på iPad stopper flere nedlastinger på rad. */
const CRCT=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0});
function zipFiles(files){const te=new TextEncoder(),parts=[],cen=[],d=new Date(),tm=d.getHours()<<11|d.getMinutes()<<5|d.getSeconds()>>1,dt=d.getFullYear()-1980<<9|d.getMonth()+1<<5|d.getDate();let off=0,cl=0;
 const rec=(n,f)=>{const b=new Uint8Array(n),v=new DataView(b.buffer);let p=0;for(const[s,x]of f){s===2?v.setUint16(p,x,true):v.setUint32(p,x,true);p+=s}return b};
 for(const[name,u]of files){const nm=te.encode(name);let c=0xffffffff;for(let i=0;i<u.length;i++)c=CRCT[(c^u[i])&255]^(c>>>8);c=(c^0xffffffff)>>>0;
  const com=[[2,20],[2,0x800],[2,0],[2,tm],[2,dt],[4,c],[4,u.length],[4,u.length],[2,nm.length],[2,0]];
  parts.push(rec(30,[[4,0x04034b50],...com]),nm,u);const ce=rec(46,[[4,0x02014b50],[2,20],...com,[2,0],[2,0],[2,0],[4,0],[4,off]]);cen.push(ce,nm);off+=30+nm.length+u.length;cl+=46+nm.length}
 return new Blob([...parts,...cen,rec(22,[[4,0x06054b50],[2,0],[2,0],[2,files.length],[2,files.length],[4,cl],[4,off],[2,0]])],{type:'application/zip'})}
async function allFiles(){msg('Lager SVG, PDF og PNG …');await new Promise(r=>setTimeout(r,30));const te=new TextEncoder(),svg=isH()?svgHand():isD()?svgInk():svgPlot(),pdf=pdfSheet(),png=await pngOut();
 const files=[[fname('svg',isD()?'-inkstitch':''),te.encode(svg.svg)],[fname('pdf','-oversikt'),new Uint8Array(await new Blob([pdf]).arrayBuffer())],[fname('png'),new Uint8Array(await png.b.arrayBuffer())]];
 if(await save(fname('zip','-alle'),zipFiles(files),'application/zip')!==false)msg('Alle tre filene ligger i én zip-fil. På iPad: trykk på den i Filer-appen, så pakkes den ut.')}
const slug=t=>String(t).toLowerCase().replace(/æ/g,'ae').replace(/ø/g,'o').replace(/å/g,'a').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const fname=(ext,suf='')=>{const d=new Date(),z=n=>String(n).padStart(2,'0'),[W,H]=dims();return`sashiko-${{hand:'haandsom',digital:'broderisymaskin',plotter:'penplotter'}[S.purpose]}-${slug(PAT[S.pattern].n)}-${W}x${H}mm-${designId()}-${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}_${z(d.getHours())}${z(d.getMinutes())}${z(d.getSeconds())}${suf}.${ext}`};

document.addEventListener('click',async e=>{const b=e.target.closest('[data-act]');if(!b)return;let a=b.dataset.act;if(a==='svg')a=isH()?'svgHand':isD()?'svgInk':'svgPlot';dlTop=!!b.closest('.dl');if(!dlTop)$('#dlmsg').textContent='';
 if(a==='zin')zoom(1.5);else if(a==='zout')zoom(1/1.5);else if(a==='fit'){Z.z=1;Z.px=Z.py=0;zoom(1)}
 else if(a==='undo'){if(hi>0){hi--;restore(hist[hi])}}else if(a==='redo'){if(hi<hist.length-1){hi++;restore(hist[hi])}}
 else if(a==='sim')simOpen();else if(a==='simclose')simClose();else if(a==='simplay')simPlay(!(SIM&&SIM.play));else if(a==='simprev')simStep(-1);else if(a==='simnext')simStep(1);
 else if(a==='simzin')simZoom(1.5);else if(a==='simfit')simZoom(1e-9);else if(a==='simzout')simZoom(1/1.5);else if(a==='simlay'){if(SIM){simSeek(SIM.units[SIM.lay[+b.dataset.i].u0].t0)}}
 else if(a.startsWith('sx'))simpleAct(a,b);
 else if(a==='tune')await tune();
 else if(a==='rndTrad'||a==='rndNew')randomPattern(a==='rndTrad');
 else if(a==='variant')randomPattern(false,S.pattern);
 else if(a==='mode'){S.purpose=b.dataset.v;setTimeout(renderGuide,0);S.view=isH()?'template':'paper';renderPanel();changed();msg({hand:'Håndsøm: eksporter PDF-mal i 1:1.',digital:'Broderisymaskin: eksporter SVG for Ink/Stitch.',plotter:'Penplotter: eksporter SVG med lag per penn.'}[S.purpose])}
 else if(a==='vtog'){const k=b.dataset.k;S[k]=S[k]===1?0:1;renderPanel();changed()}
 else if(a==='hrand'){hRandom();renderPanel();drawWheel();changed()}
 else if(a==='hreset'){hReset();applyHarmony(false);renderPanel();drawWheel();changed()}
 else if(a==='cseed'){S.colorSeed=1+Math.floor(Math.random()*9999);renderPanel();changed()}
 else if(a==='wsel'){wSel=+b.dataset.i||0;drawWheel()}
 else if(a==='seed'){S.seed=1+Math.floor(Math.random()*9999);renderPanel();changed()}else if(a==='hseed'){S.handSeed=1+Math.floor(Math.random()*9999);if(!S.handJit)S.handJit=30;renderPanel();changed()}
 else if(a==='reset'){S={...START};renderPanel();sizeStage();changed();msg('Innstillingene er tilbakestilt. Bruk «Angre» for å gå tilbake.')}
 else if(a==='allfiles'){b.disabled=true;try{await allFiles()}catch(err){console.error(err);msg('Kunne ikke lagre: '+(err&&err.message))}finally{b.disabled=false}}
 else if(a==='svgHand')await save(fname('svg'),svgHand().svg,'image/svg+xml');
 else if(a==='svgPlot'){const r=svgPlot();await save(fname('svg'),r.svg,'image/svg+xml');msg($('#msg').textContent+` · pennløft-strekning ${fmt(r.up/1000,2)} m`)}
 else if(a==='svgInk'){const r=svgInk();await save(fname('svg','-inkstitch'),r.svg,'image/svg+xml');msg($('#msg').textContent+` · ${fmt(r.n,0)} ${tr(RW()?r.n===1?'streng':'strenger':'linjer')}`)}
 else if(a==='png'){const r=await pngOut();await save(fname('png'),r.b,'image/png');if(r.note)msg($('#msg').textContent+r.note)}
 else if(a==='guidepdf')await save(`urticaopensashiko-${{no:'veiledning',da:'vejledning',en:'user-guide',sv:'guide',de:'anleitung'}[gLang]}.pdf`,new Blob([guidePdf()],{type:'application/pdf'}),'application/pdf');
 else if(a==='sheet')await save(fname('pdf','-oversikt'),new Blob([pdfSheet()],{type:'application/pdf'}),'application/pdf');
 else if(a==='pdf')await save(fname('pdf'),new Blob([pdfOut()],{type:'application/pdf'}),'application/pdf');
 else if(a==='json')await save(fname('json','-innstillinger'),JSON.stringify({app:'sashiko-generator',versjon:1,innstillinger:S},null,2),'application/json');
 else if(a==='share')await share();else if(a==='load')$('#file').click();else if(a==='svgload')$('#svgfile').click();
 else if(a==='copy'){try{await navigator.clipboard.writeText(svgPlot().svg);msg('Plotter-SVG er kopiert. Lim den inn i en tekstfil og lagre som .svg.')}catch(err){msg('Kopiering ble ikke tillatt her.')}}});
$('#svgfile').addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;try{const Q=svgOutline(await f.text());if(!Q)throw 0;S.customPts=JSON.stringify(Q.pts);S.customName=f.name.replace(/[<>&"]/g,'');S.shape='custom';const[W0,H0]=dims(),k=Math.min(W0*.85/Q.ar,H0*.85);S.rectH=Math.round(k);S.rectW=Math.round(k*Q.ar);renderPanel();sizeStage();changed();msg(tr('Formen er hentet fra')+' '+f.name)}catch(err){msg(tr('Fant ingen lukket form i SVG-filen.'))}e.target.value=''});
function svgOutline(txt){const doc=new DOMParser().parseFromString(txt,'image/svg+xml'),root=doc.documentElement;if(!root||root.nodeName.toLowerCase()!=='svg')return null;
 for(const n of root.querySelectorAll('script,foreignObject'))n.remove();const host=document.createElement('div');host.style.cssText='position:absolute;left:-9999px;top:0;width:10px;height:10px;overflow:hidden;visibility:hidden';
 const sv=document.importNode(root,true);host.appendChild(sv);document.body.appendChild(host);let best=null;
 try{const els=[...sv.querySelectorAll('path,polygon,rect,circle,ellipse,polyline')];const rm=sv.getScreenCTM();
  for(const el of els){if(typeof el.getTotalLength!=='function')continue;let L=0;try{L=el.getTotalLength()}catch(e){continue}if(!(L>0))continue;
   const m=el.getScreenCTM(),M=rm&&m?rm.inverse().multiply(m):m,N=Math.min(2400,Math.max(200,Math.round(L/2))),pts=[];
   for(let i=0;i<N;i++){let q=el.getPointAtLength(L*i/N);if(M)q=q.matrixTransform(M);pts.push([q.x,q.y])}
   const st=L/N,subs=[[]];let prev=null;for(const q of pts){if(prev&&Math.hypot(q[0]-prev[0],q[1]-prev[1])>st*4)subs.push([]);subs.at(-1).push(q);prev=q}
   for(const sp of subs){if(sp.length<8)continue;const A=Math.abs(sArea(sp));if(!best||A>best.A)best={A,pts:sp}}}}
 finally{host.remove()}
 if(!best||best.A<=0)return null;let P=best.pts,x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const q of P){x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])}
 const w=x1-x0,h=y1-y0;if(!(w>0&&h>0))return null;let Q=P.map(q=>[(q[0]-(x0+x1)/2)/w,(q[1]-(y0+y1)/2)/h]);
 const o=[];for(const q of Q)if(!o.length||Math.hypot((q[0]-o.at(-1)[0])*w,(q[1]-o.at(-1)[1])*h)>Math.max(w,h)/300)o.push(q);
 if(o.length>3&&Math.hypot((o[0][0]-o.at(-1)[0])*w,(o[0][1]-o.at(-1)[1])*h)<Math.max(w,h)/300)o.pop();
 return o.length>=3?{pts:o.map(q=>[+q[0].toFixed(4),+q[1].toFixed(4)]),ar:w/h}:null}
$('#file').addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;try{const j=JSON.parse(await f.text());merge(j.innstillinger||j);renderPanel();sizeStage();changed();msg('Innstillinger hentet fra '+f.name)}catch(err){msg('Fant ikke gyldige innstillinger i filen.')}e.target.value=''});

applyStatic();renderGuide();placeRules();renderPanel();linkStart();pushHist();initCanvas();
/* GitHub Pages: siden kan åpnes uten nett etter første besøk (se sw.js) */
if('serviceWorker'in navigator&&/\.github\.io$/.test(location.hostname))navigator.serviceWorker.register('sw.js').catch(()=>{});
try{document.fonts&&document.fonts.ready.then(()=>{TXC=null;if(S.pattern==='textfill')regen()})}catch(e){}
window.__sashiko={share:shareLink,linkRead,linkPack,dbg:()=>({PAT,S,patDefaults,build}),crop:(x,y,w,k)=>{const c=document.createElement("canvas");c.width=w*k;c.height=w*k;const g=c.getContext("2d");renderTo(g,k,-x*k,-y*k,{look:look(),probs:S.problems&&!asLines()});return c.toDataURL()},build:()=>build(),S:()=>S,set:o=>{merge(o);renderPanel();sizeStage();regen()},svgPlot,svgInk,svgHand,pdfOut,pdfSheet,guidePdf:l=>{gLang=l;return guidePdf()}};
}
