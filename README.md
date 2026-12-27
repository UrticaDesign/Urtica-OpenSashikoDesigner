# Urtica OpenSashikoDesigner

Et verktøy i nettleseren som lager sashiko-mønstre til håndsøm, broderisymaskin og penplotter, med mål i millimeter.
Hele programmet er én HTML-fil.

<a href="https://urticadesign.github.io/Urtica-OpenSashikoDesigner/"><img src="assets/knapper/apne-nb.png" width="320" alt="Åpne generatoren"></a>

**[Les veiledningen i wikien](https://github.com/UrticaDesign/Urtica-OpenSashikoDesigner/wiki)** · [English guide](https://github.com/UrticaDesign/Urtica-OpenSashikoDesigner/wiki/English)

![Seks av mønstrene som generatoren lager](assets/monstre.png)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/urtica-design-logo-lys.svg">
  <img src="assets/urtica-design-logo.svg" alt="Laget av Urtica design" width="90">
</picture>

[English summary below](#english-summary)

## Kom i gang

1. [Åpne generatoren](https://urticadesign.github.io/Urtica-OpenSashikoDesigner/) i nettleseren.
2. Velg formål, gå gjennom trinnene i panelet, og eksporter designet.

### Uten nett

[Last ned HTML-filen](https://github.com/UrticaDesign/Urtica-OpenSashikoDesigner/releases/latest/download/Urtica-OpenSashikoDesigner-uten-nett.html) og åpne den i nettleseren på en datamaskin.
På iPad: åpne [nettsiden](https://urticadesign.github.io/Urtica-OpenSashikoDesigner/) i Safari, legg den til på Hjem-skjermen og åpne den én gang derfra med nett.
HTML-filen finnes også som [zip-fil](https://github.com/UrticaDesign/Urtica-OpenSashikoDesigner/raw/main/uten-nett/Urtica-OpenSashikoDesigner-uten-nett.zip). p5.js og skrifttypen er bygget inn, så alt virker uten nett.

## Funksjoner

- **Enkel modus** for nybegynnere: velg et ferdig eksempel, form, størrelse og farger, og last ned. Designet blir med
  når du går videre til alle valg.
- **Tre formål:** håndsøm, broderisymaskin (Ink/Stitch) og penplotter. Du kan bytte underveis uten å miste mønsteret.
- **Tradisjonelle og nye mønstre**, blant annet asanoha, shippō, seigaiha og hitomezashi. Alle har tilfeldighet og frø,
  og samme frø gir alltid samme mønster.
- **Mange former**, blant annet sirkel, stjerne, hjerte og ring, eller egen form fra en SVG-fil. Ramme med 0–3 linjer.
- **1–6 farger** med fargesirkel og fargeharmonier. Hver farge får sitt eget lag.
- **Simulator** som viser rekkefølgen linje for linje: sting for sting med sytips for håndsøm, og med hopp eller
  pennløft for broderisymaskin og penplotter.
- **Regelsjekk** som viser hva som bør endres før du syr eller tegner.
- **Fem språk:** norsk, dansk, engelsk, svensk og tysk.

## Eksport

- **Håndsøm:** PDF-mal i 1:1 med syveiledning og trådforbruk. Skriv ut i 100 % og mål 50 mm-streken.
- **Broderisymaskin:** SVG til Ink/Stitch i Inkscape, som lager maskinfilen. Redwork er standard: lange strenger der
  hver linje sys to ganger. Prøvesy alltid på en stoffrest først.
- **Penplotter:** SVG i millimeter, ordnet så pennen løftes sjelden.

## Filer

- [`index.html`](index.html): hele programmet i én fil. Henter p5.js og skrifttypen fra nettet.
- [`uten-nett/`](uten-nett): samme program med alt innebygd. `sw.js` bruker filen når siden ligger på GitHub Pages.
- [`assets/`](assets): Urtica design-logoen, og bildene til README og wiki.
- [`verktoy/`](verktoy): lager wikien fra veiledningen i `index.html`. Endringer i veiledningen gjøres der, ikke i wikien.
  `bygg-uten-nett.py` lager `uten-nett/` og `p5js/` på nytt, og kjøres etter hver endring i `index.html`.
- [`p5js/`](p5js): samme program delt i `index.html`, `sketch.js` og `style.css`, for p5.js Web Editor eller VS Code.

## Personvern

Designet blir i nettleseren din og sendes ikke noe sted. Siden henter p5.js fra cdnjs og skrifttypen fra
Google Fonts, så disse tjenestene mottar vanlige nettforespørsler.
Siden ligger på GitHub Pages. HTML-filen for bruk uten nett henter ingenting.

## Lisens

- **Kildekode:** © 2026 Urtica design, GNU General Public License v3.0, se [LICENSE](LICENSE). Den som deler en endret
  versjon, må også dele kildekoden under samme lisens.
- **Mønstrene du lager:** helt frie til privat og kommersiell bruk.
- **Urtica design-logoen:** tilhører Urtica design og er ikke omfattet av GPL-lisensen.

Kode og skrift fra andre har egne lisenser:

| Hva | Lisens |
|---|---|
| [p5.js](https://p5js.org/) 1.9.4 | LGPL-2.1 |
| [Zen Kaku Gothic New](https://fonts.google.com/specimen/Zen+Kaku+Gothic+New) | SIL Open Font License 1.1 |
| [Noto Sans](https://fonts.google.com/noto/specimen/Noto+Sans) (innebygd, til PDF) | SIL Open Font License 1.1 |

## English summary

<a href="https://urticadesign.github.io/Urtica-OpenSashikoDesigner/"><img src="assets/knapper/apne-en.png" width="320" alt="Open the generator"></a>

**Urtica OpenSashikoDesigner** is a browser tool that creates sashiko patterns for hand sewing, embroidery machines
(Ink/Stitch) and pen plotters, in real millimetres. It exports 1:1 PDF templates with sewing guidance and layered SVG
files, and a simulator plays back the sewing or drawing order. A simple mode for beginners starts from ready-made
examples. [Open the generator](https://urticadesign.github.io/Urtica-OpenSashikoDesigner/) online, or
[download the offline HTML file](https://github.com/UrticaDesign/Urtica-OpenSashikoDesigner/releases/latest/download/Urtica-OpenSashikoDesigner-uten-nett.html) and open it in a browser on a computer (also as a [zip file](https://github.com/UrticaDesign/Urtica-OpenSashikoDesigner/raw/main/uten-nett/Urtica-OpenSashikoDesigner-uten-nett.zip)). The [user guide](https://github.com/UrticaDesign/Urtica-OpenSashikoDesigner/wiki/English) is in the wiki.
The interface is available in Norwegian, Danish, English, Swedish and German.

License: [GNU GPL v3.0](LICENSE) © 2026 Urtica design. The patterns you make are yours. The Urtica design logo belongs to
Urtica design and is not covered by the GPL.
