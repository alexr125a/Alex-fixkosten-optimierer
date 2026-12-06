# Fixkosten-Rechner – Projektkontext für Claude Code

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

## Offen – zuerst mit mir klären
- [ ] Welche Funktionen gehören in Version 1 für Freunde (z. B. Einkommen gegenüberstellen, Fälligkeiten von Jahreszahlungen, Kategorien-Diagramm)?
- [ ] Dateistruktur: bei einfachem HTML/CSS/JS bleiben oder ein Framework? (Bitte einfach halten und Vor-/Nachteile erklären)
- [ ] Name des Tools
- [ ] Offline-Nutzung / „App“ auf dem iPhone (PWA)

## Arbeitsweise
- Kleine Schritte, nach jedem Schritt kurz erklären und testen lassen
- Projektnotiz im Obsidian-Vault: `SBC/03 Projekte/Tools/Apps/Fixkosten-Rechner.md`
