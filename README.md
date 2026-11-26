# Taschenrechner für WebWriter

Ein kompaktes Begleit-Widget für Arbeitsblätter. Die Lehrkraft wählt in den Widget-Einstellungen die **Schwierigkeitsstufe**. Sie wird im Dokument gespeichert und bestimmt die sichtbaren Funktionen.

| Stufe | Funktionen |
| --- | --- |
| Grundrechenarten | Addition, Subtraktion, Multiplikation, Division und Prozent |
| Erweitert | Zusätzlich Klammern, Potenzen, Quadrat, Quadratwurzel, π, Kehrwert und Betrag |
| Wissenschaftlich | Zusätzlich Sinus, Kosinus, Tangens, Logarithmen, Exponentialfunktionen, e und Umschaltung zwischen Grad und Bogenmaß |

Die Ecke des Widgets lässt sich in der Breite und Höhe ziehen. Die Tasten funktionieren mit Maus und Touch. Bei fokussiertem Rechner funktionieren Ziffern, die sichtbaren Rechenoperatoren, Enter, Rücktaste und Escape auch auf der Tastatur. In deutschen Dokumenten zeigt der Rechner das Dezimalkomma an. `15 %` bedeutet `15 ÷ 100`. Beim Berechnen werden noch offene Klammern geschlossen. Der eingegebene Rechenweg bleibt in der Anzeige sichtbar, und Rechenergebnisse werden nur für die aktuelle Sitzung gehalten.

## Lokal in WebWriter testen

```sh
npm ci
npm run dev
```

Den Projektordner in WebWriter als lokales Widget-Paket auswählen und **Taschenrechner** ins Dokument ziehen. Der Build liegt unter `dist/widgets/`.

```sh
npm run check
npm test
npm run build
```
