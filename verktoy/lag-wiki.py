"""Lager wikisidene fra veiledningen (guidedata) i index.html.

Bruk: python3 verktoy/lag-wiki.py index.html <mappe>
"""
import json,os,re,sys
from urllib.parse import quote
html=open(sys.argv[1],encoding='utf-8').read()
g=json.loads(re.search(r'id="guidedata"[^>]*>(.*?)</script>',html,re.S).group(1))
R='https://github.com/UrticaDesign/Urtica-OpenSashikoDesigner'; W=R+'/wiki/'; RAW='https://raw.githubusercontent.com/UrticaDesign/Urtica-OpenSashikoDesigner/main/'
APP='https://claude.ai/artifact/FmesT1bQ94gXNnpoZTcFqY'
out=os.path.join(sys.argv[2],'')
order=['no','da','sv','en','de']; name=dict(no='Norsk',da='Dansk',sv='Svenska',en='English',de='Deutsch')
home=dict(no='Home',da='Dansk',sv='Svenska',en='English',de='Deutsch')
P=dict( # filnavn i samme rekkefølge som avsnittene i veiledningen
no=['Kom i gang','Håndsøm','Broderisymaskin','Penplotter','Form, ramme og mønster','Eksport og feilsøking','Håndsøm med barn og unge'],
da=['Kom i gang (Dansk)','Håndsyning','Broderisymaskine','Penplotter (Dansk)','Form, ramme og mønster (Dansk)','Eksport og fejlfinding','Håndsyning med børn og unge'],
sv=['Kom igång','Handsömnad','Broderimaskin','Pennplotter','Form, ram och mönster','Export och felsökning','Handsömnad med barn och unga'],
en=['Getting started','Hand stitching','Embroidery machine','Pen plotter','Shape, frame and pattern','Export and troubleshooting','Hand stitching with children and young people'],
de=['Erste Schritte','Handnähen','Stickmaschine','Stiftplotter','Form, Rahmen und Muster','Export und Fehlersuche','Handnähen mit Kindern und Jugendlichen'])
T=dict(
no=dict(b='nb',open='Åpne generatoren',start='Startside',lic='Lisens',
 tab='**Åpne i ny fane:** Hold fingeren på knappen på mobil og iPad, og velg å åpne i ny fane. På datamaskin: hold nede Ctrl (⌘ på Mac) og trykk på knappen.',
 pic='Seks av mønstrene som generatoren lager',full=f'Den fullstendige veiledningen med alle valg og mønstre lastes ned i generatoren, med knappen «{g["no"]["pdf"]}».',
 find='Finn det du trenger',h=('Du vil','Les'),rows=['Lage ditt første mønster','Sy mønsteret for hånd','Sy med broderisymaskin','Tegne med penplotter','Velge form, ramme, mønster og farger','Lagre, skrive ut eller løse et problem','Sy sammen med barn og unge'],
 off='Bruk din egen kopi',offt=f'Hele generatoren er én fil. Åpne [index.html på GitHub]({R}/blob/main/index.html), trykk på nedlastingsikonet, og åpne filen i en nettleser. Den trenger nett når den åpnes, fordi p5.js hentes fra cdnjs.',
 lict=f'Koden har lisensen [GPL-3.0]({R}/blob/main/LICENSE). Mønstrene du lager, er helt frie til privat og kommersiell bruk. Urtica design-logoen tilhører Urtica design og er ikke omfattet av GPL.'),
da=dict(b='da',open='Åbn generatoren',start='Startside',lic='Licens',
 tab='**Åbn i en ny fane:** Hold fingeren på knappen på mobil og iPad, og vælg at åbne i en ny fane. På computer: hold Ctrl nede (⌘ på Mac), og klik på knappen.',
 pic='Seks af de mønstre, generatoren laver',full=f'Den fulde vejledning med alle valg og mønstre hentes i generatoren med knappen »{g["da"]["pdf"]}«.',
 find='Find det, du har brug for',h=('Du vil','Læs'),rows=['Lave dit første mønster','Sy mønsteret i hånden','Sy med broderisymaskine','Tegne med penplotter','Vælge form, ramme, mønster og farver','Gemme, udskrive eller løse et problem','Sy sammen med børn og unge'],
 off='Brug din egen kopi',offt=f'Hele generatoren er én fil. Åbn [index.html på GitHub]({R}/blob/main/index.html), tryk på downloadikonet, og åbn filen i en browser. Den skal have internet, når den åbnes, fordi p5.js hentes fra cdnjs.',
 lict=f'Koden har licensen [GPL-3.0]({R}/blob/main/LICENSE). Mønstrene, du laver, er helt frie til privat og kommerciel brug. Urtica design-logoet tilhører Urtica design og er ikke omfattet af GPL.'),
sv=dict(b='sv',open='Öppna generatorn',start='Startsida',lic='Licens',
 tab='**Öppna i en ny flik:** Håll fingret på knappen på mobil och iPad och välj att öppna i en ny flik. På dator: håll ner Ctrl (⌘ på Mac) och klicka på knappen.',
 pic='Sex av mönstren som generatorn gör',full=f'Den fullständiga guiden med alla val och mönster laddas ner i generatorn med knappen ”{g["sv"]["pdf"]}”.',
 find='Hitta det du behöver',h=('Du vill','Läs'),rows=['Göra ditt första mönster','Sy mönstret för hand','Sy med broderimaskin','Rita med pennplotter','Välja form, ram, mönster och färger','Spara, skriva ut eller lösa ett problem','Sy tillsammans med barn och unga'],
 off='Använd en egen kopia',offt=f'Hela generatorn är en enda fil. Öppna [index.html på GitHub]({R}/blob/main/index.html), tryck på nedladdningsikonen och öppna filen i en webbläsare. Den behöver internet när den öppnas, eftersom p5.js hämtas från cdnjs.',
 lict=f'Koden har licensen [GPL-3.0]({R}/blob/main/LICENSE). Mönstren du gör är helt fria för privat och kommersiellt bruk. Urtica design-logotypen tillhör Urtica design och omfattas inte av GPL.'),
en=dict(b='en',open='Open the generator',start='Start page',lic='Licence',
 tab='**Open in a new tab:** On a phone or iPad, hold your finger on the button and choose to open it in a new tab. On a computer, hold down Ctrl (⌘ on Mac) and click the button.',
 pic='Six of the patterns the generator makes',full=f'The full guide with every option and pattern can be downloaded in the generator, with the button “{g["en"]["pdf"]}”.',
 find='Find what you need',h=('You want to','Read'),rows=['Make your first pattern','Stitch the pattern by hand','Use an embroidery machine','Draw with a pen plotter','Choose shape, frame, pattern and colours','Save, print or solve a problem','Stitch with children and young people'],
 off='Use your own copy',offt=f'The whole generator is one file. Open [index.html on GitHub]({R}/blob/main/index.html), press the download icon and open the file in a browser. It needs internet access when it opens, because p5.js is loaded from cdnjs.',
 lict=f'The code is licensed under [GPL-3.0]({R}/blob/main/LICENSE). The patterns you make are completely free for private and commercial use. The Urtica design logo belongs to Urtica design and is not covered by the GPL.'),
de=dict(b='de',open='Generator öffnen',start='Startseite',lic='Lizenz',
 tab='**In neuem Tab öffnen:** Auf Handy und iPad den Finger auf der Taste halten und das Öffnen in einem neuen Tab wählen. Am Computer: Strg (⌘ am Mac) gedrückt halten und auf die Taste klicken.',
 pic='Sechs der Muster, die der Generator erstellt',full=f'Die vollständige Anleitung mit allen Optionen und Mustern lässt sich im Generator herunterladen, mit der Taste „{g["de"]["pdf"]}“.',
 find='Finde, was du brauchst',h=('Du möchtest','Lies'),rows=['Dein erstes Muster erstellen','Das Muster von Hand nähen','Mit der Stickmaschine nähen','Mit dem Stiftplotter zeichnen','Form, Rahmen, Muster und Farben wählen','Speichern, drucken oder ein Problem lösen','Mit Kindern und Jugendlichen nähen'],
 off='Eine eigene Kopie verwenden',offt=f'Der ganze Generator ist eine einzige Datei. Öffne [index.html auf GitHub]({R}/blob/main/index.html), drücke auf das Download-Symbol und öffne die Datei in einem Browser. Beim Öffnen braucht sie Internet, weil p5.js von cdnjs geladen wird.',
 lict=f'Der Code steht unter der Lizenz [GPL-3.0]({R}/blob/main/LICENSE). Die Muster, die du erstellst, sind für private und kommerzielle Nutzung völlig frei. Das Urtica design-Logo gehört Urtica design und fällt nicht unter die GPL.'))
fn=lambda n:n.replace(' ','-')
url=lambda n:W+quote(fn(n))
def langs(cur,i=None):
    return '🌐 '+' · '.join(f'**{name[l]}**' if l==cur else f'[{name[l]}]({url(home[l] if i is None else P[l][i])})' for l in order)
btn=lambda l:f'<a href="{APP}"><img src="{RAW}assets/knapper/apne-{T[l]["b"]}.png" width="320" alt="{T[l]["open"]}"></a>'
def w(n,s): open(out+fn(n)+'.md','w',encoding='utf-8').write(s.rstrip()+'\n')
names=[p for l in order for p in P[l]]; assert len(set(names))==35
side='[**Urtica OpenSashikoDesigner**]('+url('Home')+')\n'
for l in order:
    t=T[l]; sec=g[l]['s']; assert len(sec)==7
    lead=g[l]['lead'].split('. ')[0]+'.'
    w(home[l],f'''{langs(l)}

{btn(l)}

{t['tab']}

{lead}

<img src="{RAW}assets/monstre.png" width="760" alt="{t['pic']}">

{t['full']}

## {t['find']}

| {t['h'][0]} | {t['h'][1]} |
|---|---|
'''+'\n'.join(f'| {r} | [{s[0]}]({url(p)}) |' for r,s,p in zip(t['rows'],sec,P[l]))+f'''

## {t['off']}

{t['offt']}

## {t['lic']}

{t['lict']}''')
    for i,(s,p) in enumerate(zip(sec,P[l])):
        nav=[f'[{t["start"]}]({url(home[l])})']
        if i>0: nav.append(f'← [{sec[i-1][0]}]({url(P[l][i-1])})')
        if i<6: nav.append(f'[{sec[i+1][0]}]({url(P[l][i+1])}) →')
        w(p,langs(l,i)+'\n\n'+btn(l)+'\n\n'+'\n'.join('- '+x.lstrip('*') for x in s[1])+'\n\n---\n\n'+' · '.join(nav))
    side+=f'\n<details{" open" if l=="no" else ""}><summary><b>{name[l]}</b></summary>\n\n- **[▶ {t["open"]}]({APP})**\n- [{t["start"]}]({url(home[l])})\n'+'\n'.join(f'- [{s[0]}]({url(p)})' for s,p in zip(sec,P[l]))+'\n\n</details>\n'
w('_Sidebar',side)
w('_Footer',f'''<picture><source media="(prefers-color-scheme: dark)" srcset="{RAW}assets/urtica-design-logo-lys.svg"><img src="{RAW}assets/urtica-design-logo.svg" width="80" alt="Urtica design"></picture>

© 2026 Urtica design · [GPL-3.0]({R}/blob/main/LICENSE) · [Urtica OpenSashikoDesigner]({APP}) · [GitHub]({R})''')
