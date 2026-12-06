# Alex’ Fixkosten Optimierer – Projektkontext für Claude Code

## Worum es geht
Ein Web-Tool, mit dem man seine regelmäßigen Kosten erfasst, auf den Monat umrechnet und durchspielt, wo man sparen kann.
Es startete als Claude-Artefakt (Version 1, `index.html` in diesem Repo) und soll jetzt ein **sauberes, eigenständiges Tool** werden, das auch **Freunde** benutzen können.
Das Tool soll später um weitere Funktionen („Stationen“) erweitert werden.

## Über mich
- Alex, KFZ-Mechatroniker, **Einsteiger beim Programmieren** – ich will dabei lernen
- Bitte auf **Deutsch** antworten und jede Code-Änderung kurz erklären (was und warum)
- Ich arbeite am Windows-PC und am iPhone, später auf einem MacBook

## Entscheidungen (06.12.2026)
- Gebaut wird mit **Claude Code**, Code liegt in diesem **öffentlichen GitHub-Repository**
- Veröffentlicht wird über **GitHub Pages** (kostenlos, öffentliches Repo)
- Daten bleiben **lokal auf dem Gerät** der Person (keine Server, keine Konten); niemand sieht die Daten anderer
- Backup/Umzug zwischen Geräten über **Export/Import**
- Am iPhone soll man es über „Zum Home-Bildschirm“ wie eine App nutzen können

## Stand Version 1 (`index.html`)
- **Erfassen:** Bezeichnung, Betrag, Intervall (monatlich / vierteljährlich / jährlich), Kategorie; Summe pro Monat und Jahr; Balken nach Intervall
- Umrechnung: vierteljährlich ÷ 3, jährlich ÷ 12
- **Optimieren:** Posten wegschalten oder neuen Betrag eintragen → Ersparnis pro Monat und Jahr; „Als neue Fixkosten übernehmen“ (mit Rückgängig)
- Navigation als U-Bahn-Linie: jede Funktion = eine Station, neue Funktionen = neue Stationen
- ⚠️ Version 1 speichert über `claude.use("db")` (nur im Claude-Artefakt verfügbar) mit Fallback auf `localStorage`. Außerhalb von Claude muss das durch reine lokale Speicherung ersetzt werden.

## Geklärt (06.12.2026) – Freunde-Version
- [x] **Name:** „Alex' Fixkosten Optimierer“
- [x] **Funktionen:** Erfassen + Optimieren wie bisher, neu dazu nur **Export/Import** (Backup als Datei).
      Später möglich: Einkommen gegenüberstellen, Kategorien-Diagramm, Fälligkeiten von Jahreszahlungen
- [x] **Technik:** einfaches HTML/CSS/JS ohne Framework und ohne Bau-Schritt – drei Dateien:
      `index.html` (Aufbau), `style.css` (Aussehen), `app.js` (Logik)
- [x] **PWA/Offline:** später, erst die Funktionen fertig bauen
- Projektordner: `~/Desktop/fixkosten-optimierer`

## Arbeitsweise
- Kleine Schritte, nach jedem Schritt kurz erklären und testen lassen
- Projektnotiz im Obsidian-Vault: `SBC/03 Projekte/Tools/Apps/Fixkosten-Rechner.md`
