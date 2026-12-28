# Königsflucht

Ein Puzzle-Spiel für den Browser, gemacht fürs Handy: Tippe auf Gruppen gleicher Blöcke, lass das Geröll aus dem Schacht rutschen und rette den König, bevor ihn Stacheln, Eis, Feuer oder das Schleimmonster erreichen.

## Spielen

`index.html` im Browser öffnen. Es gibt keinen Build-Schritt und keine Abhängigkeiten; nur die Schriften kommen von Google Fonts.

## Inhalt

- Vier Welten mit je 10 Leveln, danach endlos weiter
- Zwölf Stab-Rätsel: Stäbe in der richtigen Reihenfolge ziehen, mit Lava, Wasser, Gold, Felsen und Schleimmonstern
- Boss-Kämpfe in drei Phasen am Ende jeder Welt
- Geisterschloss: zehn Bonuslevel mit Kerzen und Spukblöcken, ab 20 Sternen
- Tagesrätsel: jeden Tag ein neues Feld mit begrenzten Zügen; das Spiel löst es vorher selbst, damit es immer schaffbar ist
- 15 Erfolge und 8 Kostüme für den König
- Spezialsteine: Rakete (ab 5 Blöcken), Bombe (ab 7), Regenbogenkugel (ab 9) und Brieftaube (4 im Quadrat), alle kombinierbar
- Steuerung: Tippen oder Maus; Tastatur mit Pfeiltasten, Enter, 1 bis 3 (Booster), P (Pause) und R (Neustart)
- Hindernisse: Holzkisten, Eisenkisten, Eis und Schleim
- Booster: Hammer, Dynamit, Eiszeit
- Münzen, Sterne, Musik und Soundeffekte
- Der Spielstand liegt im `localStorage` des Browsers

## Dateien

| Datei | Zweck |
|---|---|
| `index.html` | Seitengerüst |
| `style.css` | Karte, Menüs und Leisten |
| `art.js` | Welten, Schachtformen und alle Zeichnungen (Canvas) |
| `bosses.js` | Bosse, Geister und Kostüme (Zeichnungen) |
| `pins.js` | Stab-Rätsel: Karten, Regeln und Zeichnungen |
| `game.js` | Spiellogik, Geröll, Level, Boss-Regeln und Ton |
| `meta.js` | Erfolge, Garderobe, Tagesrätsel, Maus und Tastatur, Start |
