# Königsflucht

Ein Puzzle-Spiel für den Browser, gemacht fürs Handy: Tippe auf Gruppen gleicher Blöcke, lass das Geröll aus dem Schacht rutschen und rette den König, bevor ihn Stacheln, Eis, Feuer oder das Schleimmonster erreichen.

## Spielen

`index.html` im Browser öffnen. Es gibt keinen Build-Schritt und keine Abhängigkeiten; nur die Schriften kommen von Google Fonts.

## Inhalt

- Vier Welten mit je 10 Leveln, danach endlos weiter
- Zwölf Stab-Rätsel: Stäbe in der richtigen Reihenfolge ziehen, mit Lava, Wasser, Gold, Felsen und Schleimmonstern
- Spezialsteine: Rakete (ab 5 Blöcken), Bombe (ab 7), Regenbogenkugel (ab 9), auch kombinierbar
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
| `pins.js` | Stab-Rätsel: Karten, Regeln und Zeichnungen |
| `game.js` | Spiellogik, Geröll, Level, Ton und Steuerung |
