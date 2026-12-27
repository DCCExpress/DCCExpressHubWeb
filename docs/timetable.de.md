# Fahrplan und Modellzeit

Öffne rechts im Reiter Spiele die Spielauswahl und wähle Fahrplan. Halte den Fahrplan an und klicke auf Fahrplan bearbeiten. Die Tabelle öffnet sich direkt. Eine Zeile kann mehrere Aktionen starten. Wähle From–To für eine direkte Fahrt, Sequential Movement für eine gespeicherte Sequenz oder Skript für ein gespeichertes Skript.

## Erste Abfahrt um 08:15

Klicke auf Zeile hinzufügen, wähle Uhrzeit und stelle 08:15 Uhr ein. Klicke neben From–To auf die drei Punkte und wähle A1 → B1 → C1. Aktiviere die Zeile und speichere den Fahrplan. Um 08:15 Uhr Modellzeit erhält der Zug in A1 den Auftrag. Ist A1 leer oder dem Block keine Lok zugeordnet, überspringt der Hub diese Abfahrt.

![Beide Zeilen sind aktiviert. Der erste Zug soll um 08:15 Uhr aus A1 abfahren, der zweite um 08:16 Uhr aus A2. Beide Fahrwege führen über B1.](images/help-schedule.png)

## Können mehrere Züge gleichzeitig abfahren?

Ja, du kannst mehrere Abfahrten für dieselbe Uhrzeit planen. Brauchen zwei Züge denselben Abschnitt, wartet einer, bis der Abschnitt frei ist und der Dispatcher die Weiterfahrt freigibt. Im Beispiel erhält Szergej um 08:16 Uhr den Auftrag A2 → B1 → C2. Er wartet in A2, bis Bobó in C1 angekommen ist und der Hub die Freimeldung für B1 erhält. Vermeide bei der Fahrplanung gegenseitige Blockaden. Wenn jeder Zug darauf wartet, dass der andere seinen Block räumt, kann keiner weiterfahren. Halte ein Ausweichgleis frei oder verschiebe eine Abfahrt auf einen späteren Zeitpunkt.

## Achtung · Das Anhalten der Modelluhr hält die Züge nicht an!

Wenn du die Modelluhr anhältst, fahren bereits gestartete Züge weiter. Abfahrten zu festen Uhrzeiten und in Minutenintervallen richten sich nach FastClock. Current + Offset misst die seit dem Fahrplanstart verstrichene Echtzeit und kann auch bei angehaltener Modelluhr einen Zug starten. Drücke bei Gefahr E-STOP.

![Hier läuft FastClock bei gestopptem Fahrplan.](images/help-clock.png)

## Fahrplan starten und beenden

Beginne mit 1×. Prüfe Lok und Fahrweg und starte Uhr und Fahrplan vor der Abfahrtszeit. Ein Panelwechsel beendet den Fahrplan nicht. Prüfe nach Finish die laufenden Aufgaben in TaskMan.

## Was passiert mit einer gesperrten Abfahrt?

Unter der betroffenen Aktion erscheint die rote Meldung Start gesperrt. Der Hub prüft From–To-Fahrten, Sequenzen und Aktionen, die auf früher unter Standard gespeicherte Fahrten verweisen. Die Abfahrtszeit hebt die Sperre nicht auf. Korrigiere die gemeldete Fahrstraße oder Adresse und prüfe die nächste Abfahrt. Andere gültige Aktionen können weiterhin starten.

![Die Fahrt C1 → A1 ist alle fünf Minuten vorgesehen. Sie bleibt gesperrt, solange die Melderzuordnung von A1 und die Ausgangsadresse der Weiche fehlen.](images/timetable-start-locked.png)
