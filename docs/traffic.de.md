# Fahrstraßen und Zugverfolgung

Der Gleisplan zeigt mögliche Verbindungen. Ein Melder meldet Belegung. Die Zugverfolgung ordnet die Meldung einer Lok zu.

## Routes → Preview

Öffne nach dem Speichern Automation → Routes. Filtere nach Start und Ziel. Prüfe Zwischenblöcke und Richtung. Fehlt eine geänderte Verbindung, prüfe Anschlüsse und Richtungsmarker und wähle Regenerate. Nutze Preview zur Vorschau. TEST kann Hardware betätigen.

![Mehrere Wege verbinden A1 und C1. Wähle den gewünschten Verlauf unter Block path.](images/help-routes.png)

## Vorschau lesen

Folge Blöcken, Abschnitten und Weichen von links nach rechts. Klicke auf ein Element für Melder und Ereignisse. Wähle im Präzisionsmodus einen Block für dessen Haltepunkt.

![Die Pfeile zeigen die Reihenfolge.](images/help-path.png)

## Tracking · Wo steht die Lok?

Klicke im Betriebsmodus auf den Startblock und ordne die dort stehende Lok zu. Prüfe ACTIVE und GRAPH READY unter Automation → Tracking. Kontrolliere Block, letzten Melder und Protokoll. Bei mehreren möglichen Loks bleibt das Ereignis ohne Zuordnung. Prüfe Weichenlage und Ausrichtung des A-Endes.

![Zwei Züge sind eingezeichnet. Prüfe Belegung und Lokzuordnung getrennt.](images/help-tracking.png)

## Dispatcher und SwitchMan

Bei A1 → B1 → C1 zeigt Grün den Plan, leuchtendes Hellgrün den reservierten Teil. Der Dispatcher gibt Abschnitte frei. SwitchMan zeigt Weichennummer, Besitzer und Abschnitt. Prüfe die tatsächliche Belegung gesondert.

## Achtung · Running bei Fahrstufe null

Prüfe unter TaskMan → Traffic control → Why waiting? den angeforderten Abschnitt. Ein Zug über zwei Meldern kann auch nach Resume blockieren. Prüfe den ganzen Zug und die andere Fahrt. Löse Weichensperren nicht auf Verdacht. Prüfe bei gegenseitigem Warten zuerst, welcher Ausweichweg frei ist.

## Movement · Gespeicherte Fahrt

Unter Movements → Movement speicherst du mit New eine häufig genutzte Fahrt. Der Stift öffnet den Editor. Die grüne Starttaste startet die Lok im Startblock. Für mehrere Halte oder Richtungswechsel wähle Sequential.

![IDLE bedeutet, dass die Fahrt gerade nicht läuft.](images/help-move.png)

## Station Routes · Zwischen Bahnhöfen

Gruppiere Bahnhofsgleise über das Feld Station im Block. Wähle unter Station Routes Start- und Zielbahnhof. Beim Start wählst du ein bestimmtes Gleis oder die automatische Suche nach einem freien Zielblock auf passenden Fahrstraßen.

![ONE-WAY kennzeichnet eine Einwegverbindung.](images/help-station.png)
