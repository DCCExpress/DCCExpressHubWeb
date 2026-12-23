# Fahrplan und Modellzeit

Wähle Timetable über das Gamepad oben. FastClock bewegt die Modellzeit. Die Fahrplansteuerung startet die fälligen Aufgaben separat.

## Erste Abfahrt um 08:15

Öffne bei gestopptem Fahrplan Edit timetable. Wähle Add row → Exact time und stelle 08:15 Uhr ein. Füge mit From–To die Fahrt A1 → B1 → C1 hinzu, aktiviere die Zeile und speichere sie. Um 08:15 Uhr erhält der Zug in A1 den Auftrag. Ist A1 leer oder dem Block keine Lok zugeordnet, überspringt der Hub diese Abfahrt. Sollte Bobó bereits dort stehen, prüfe die Position der Lok, die Blockzuordnung und die Belegtmeldung.

![Every N minutes wiederholt sich. Current + Offset zählt ab Fahrplanstart. Eine Zeile kann mehrere Aktionen starten.](images/help-schedule.png)

## Können mehrere Züge gleichzeitig abfahren?

Ja, du kannst mehrere Abfahrten für dieselbe Uhrzeit planen. Brauchen zwei Züge denselben Abschnitt, wartet einer, bis der Abschnitt frei ist und der Dispatcher die Weiterfahrt freigibt. Im Beispiel erhält Szergej um 08:16 Uhr den Auftrag A2 → B1 → C2. Er wartet in A2, bis Bobó in C1 angekommen ist und der Hub die Freimeldung für B1 erhält. Vermeide bei der Fahrplanung gegenseitige Blockaden. Wenn jeder Zug darauf wartet, dass der andere seinen Block räumt, kann keiner weiterfahren. Halte ein Ausweichgleis frei oder verschiebe eine Abfahrt auf einen späteren Zeitpunkt.

## Achtung · Das Anhalten der Modelluhr hält die Züge nicht an!

Bereits gestartete Züge fahren weiter, wenn du die Modelluhr anhältst. Neue planmäßige Abfahrten sind erst möglich, wenn du die Uhr wieder startest. Drücke bei Gefahr E-STOP.

![Hier läuft FastClock bei gestopptem Fahrplan.](images/help-clock.png)

## Fahrplan starten und beenden

Beginne mit 1×. Prüfe Lok und Fahrweg und starte Uhr und Fahrplan vor der Abfahrtszeit. Ein Panelwechsel beendet den Fahrplan nicht. Prüfe nach Finish die laufenden Aufgaben in TaskMan.
