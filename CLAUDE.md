# Alex’ Fixkosten Optimierer – Projektkontext für Claude Code

## Worum es geht
Ein Web-Tool, mit dem man seine regelmäßigen Kosten erfasst, auf den Monat umrechnet und durchspielt, wo man sparen kann.
Es startete als Claude-Artefakt und ist jetzt ein eigenständiges Tool, das auch Freunde benutzen können.
Neue Funktionen kommen als weitere „Stationen“ dazu.

Online: https://alexr125a.github.io/Alex-fixkosten-optimierer/

## So arbeiten wir
- Auf **Deutsch** antworten, jede Code-Änderung kurz und einsteigerfreundlich erklären (was und warum)
- Kleine Schritte, nach jedem Schritt erklären und testen lassen, erst dann committen

## Entscheidungen
- Code in diesem öffentlichen GitHub-Repository, veröffentlicht über **GitHub Pages** (jeder Push auf `main` geht live)
- Einfaches HTML/CSS/JS ohne Framework und ohne Bau-Schritt:
  `index.html` (Aufbau), `style.css` (Aussehen), `app.js` (Logik)
- Daten bleiben **lokal auf dem Gerät** (`localStorage`, Schlüssel `fixkosten-v1`) – keine Server, keine Konten
- Backup/Umzug zwischen Geräten über **Export/Import**
- iPhone: „Zum Home-Bildschirm“; echte App-Optik/Offline (PWA) kommt später

## Funktionen
- **Erfassen:** Bezeichnung, Betrag, Intervall (monatlich / vierteljährlich ÷ 3 / jährlich ÷ 12), Kategorie; Summe pro Monat und Jahr
- **Optimieren:** Posten wegschalten oder neuen Betrag eintragen → Ersparnis; „Als neue Fixkosten übernehmen“ (mit Rückgängig)
- Aufbau bewusst einfach: Kosten eingeben → Button „Kosten optimieren“ → Optimieren-Ansicht mit „Zurück“; keine Menüleiste
- **Daten sichern** ganz unten auf jeder Ansicht: Export als JSON-Datei, Import mit Prüfung, Nachfrage und Rückgängig
- Schalter **„Kategorien“**: blendet Kategorie-Felder und das Kuchendiagramm (Optimieren-Ansicht, live nach Optimierung) ein/aus; Farben pro Kategorie als `--cat-1…7` in `style.css`, auf Farbsehschwäche geprüft
- Akzentfarbe **Orange** (`--accent` in `style.css`)
- Symbol pro Kategorie (`ICON` in `app.js`, nur Anzeige – gespeichert wird der Name)
- Weiche Animationen (Zahlen zählen hoch, Posten gleiten rein/raus, Ansichtswechsel); aus bei „Bewegung reduzieren“
- Später möglich: Einkommen gegenüberstellen, Fälligkeiten von Jahreszahlungen
