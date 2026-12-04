# Yuri Henrique — Persönliches Portfolio (Quadros Web)

[English](README.md) | [Português](README.pt.md) | **Deutsch** | [Français](README.fr.md)

Persönliches Portfolio aus reinem HTML5, CSS3 und JavaScript mit meinem Werdegang von der Betriebsanalyse zur Back-End-Entwicklung, Projekten mit klaren Problem- und Entscheidungsbeschreibungen sowie dreisprachiger Oberfläche (PT, EN, DE).

**Online aufrufen:** [https://briito-yuri.github.io/brito-yuri/](https://briito-yuri.github.io/brito-yuri/)

## Vorschau

![Startseite und Werdegang des Portfolios im Quadros-Web-Layout](docs/images/portfolio-desktop.png)
*Startfenster und beruflicher Werdegang im Retro-Layout Quadros Web.*

![Interaktives Technologie-Raster und Ausbildungsbereich](docs/images/portfolio-tech-flags.png)
*Klickbares Technologie-Raster mit Projektverknüpfung sowie Ausbildung und Kurse.*

## Warum ich dieses Projekt gebaut habe

Anstatt ein generisches Template zu nutzen oder ein schweres Framework für eine statische persönliche Seite aufzusetzen, wollte ich mein Portfolio (`Quadros Web`) von Grund auf selbst bauen — angelehnt an die Ästhetik klassischer persönlicher Webseiten.

Ziel war es, alles übersichtlich an einem Ort zusammenzuführen: meinen Weg von der Betriebs- und Logistikanalyse in die Back-End-Entwicklung, Projekte mit klarer Erklärung von Problemstellung und technischen Entscheidungen, anklickbare Technologien mit Bezug zu realen Projekten sowie vollständige Unterstützung für Portugiesisch, Englisch und Deutsch.

## Technische Entscheidungen

- **Reines HTML5, CSS3 und Vanilla-JavaScript:** Keine externen Abhängigkeiten und kein Bundler, direkt über GitHub Pages (mit `.nojekyll`) ausgeliefert, damit die Seite sofort lädt.
- **Zentrale Übersetzung in `i18n.js`:** Ein einziges Wörterbuch für Portugiesisch, Englisch und Deutsch über alle Abschnitte und Dialoge hinweg — umschaltbar über die oberen Sprachschaltflächen, anklickbare Flaggen oder den URL-Parameter `?lang=` (gespeichert in `localStorage`).
- **HiDPI-`<canvas>`-Flaggen und 60fps-Icon-Animationen:** Drei animierte Stoffflaggen (`BR`, `UK`, `DE`) auf HiDPI-`<canvas>` und 8 animierte Technologie-Icons (`java`, `sql`, `git`, `html`, `css`, `spring`, `docker`, `ia`) über `requestAnimationFrame`, mit manuellem Pause-Schalter und automatischer Berücksichtigung von `prefers-reduced-motion`.
- **Native barrierefreie Dialoge (`<dialog>`):** Einträge im Werdegang und Technologie-Karten öffnen native `<dialog>`-Elemente mit Wiederherstellung des Tastaturfokus und sicherem Fallback.
- **100 % vektorbasierte Wort-/Bildmarke:** Das achteckige kalligrafische Siegel `YH` (`logo-yh.svg`, `logo-yh-escura.svg` und `favicon.svg`) besteht vollständig aus Vektor-SVG und bleibt in jeder Auflösung scharf.

## Projektstruktur

```text
brito-yuri/
├── index.html           # Semantisches Layout, Bereiche, SVG-Icons und <dialog>-Modale
├── styles.css           # Quadros-Web-Designsystem, responsives Grid und Motion-Regeln
├── i18n.js              # Zentrale PT-/EN-/DE-Übersetzungen und Modal-Daten
├── app.js               # Sprachwechsel, Modale, HiDPI-Canvas-Flaggen und 60fps-Loop
├── logo-yh.svg          # Kalligrafisches YH-Siegel (heller Hintergrund)
├── logo-yh-escura.svg   # Kalligrafisches YH-Siegel (dunkle Titelleiste)
├── favicon.svg          # Vektor-Favicon
├── favicon-32.png       # PNG-Fallback für das Favicon
├── apple-touch-icon.png # Symbol für den iOS-Startbildschirm
└── .nojekyll            # Statische Auslieferung ohne Jekyll auf GitHub Pages
```

## Online nutzen und lokal ausführen

- **Online:** [https://briito-yuri.github.io/brito-yuri/](https://briito-yuri.github.io/brito-yuri/)
- **Lokal:** `index.html` direkt im Browser öffnen oder einen lokalen HTTP-Server starten (empfohlen, damit URL-Aktualisierungen über `?lang=` sauber funktionieren):

```bash
git clone https://github.com/briito-yuri/brito-yuri.git
cd brito-yuri
python3 -m http.server 8000
```

Anschließend `http://localhost:8000` im Browser öffnen.
