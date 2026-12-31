# LocoPanel – Lokomotiven steuern

Im linken Bedienfeld kannst du alle Funktionen einer Lok oder mehrere Lokkarten anzeigen. Am Beispiel der Csörgő 2182 mit Adresse 10 zeigen wir, wie Licht, Motorgeräusch und Horn von der Einrichtung auf die Bedientasten gelangen.

## 1. Lok über das Bild auswählen

Öffne das Layout Panel. Klicke links oben auf das Lokbild und wähle eine Lok aus. Prüfe bei ähnlichen Loks den Namen und die DCC-Adresse. Fehlt eine Lok, öffne über LOCOS das Fenster Locomotives und prüfe Active on layout.

![Der blaue Rahmen markiert die ausgewählte Csörgő. Szergej hat die Adresse 12.](images/loco-choose.png)

## 2. Fahrregler und Symbole in den Ecken

Das Zahnrad links öffnet die LocoPanel-Einstellungen. Die vier Quadrate rechts wechseln zur Kartenansicht. A markiert das A-Ende der Lok. Unter Orientation geben Normal und Reversed die Ausrichtung auf dem Gleis an. Ändere sie nur im Stand und ohne aktive Aufgabe oder Reservierung.

![Oben steht die geschätzte Geschwindigkeit in km/h, darunter Strecke und Betriebsstunden. Die blauen Tasten F0 und F1 sind aktiv.](images/loco-control.png)

## 3. Geschwindigkeit, Richtung und Halt

Im Handbetrieb dosierst du die Geschwindigkeit mit dem Schieberegler. Die Tasten 5–100 wählen einen Prozentsatz des Höchstwerts. Bei maximal 80 DCC-Fahrstufen wählt die Taste 40 die Fahrstufe 32. Reverse und Forward wählen die Richtung. Halte vor dem Richtungswechsel an. Stop setzt die Geschwindigkeit der gewählten Lok auf null. Emergency steuert den Nothalt der Zentrale und betrifft auch andere Züge.

## Automatik- und Halbautomatikbetrieb

LocoPanel und Lokkarten wechseln die Ansicht für jede Lok einzeln. Die blaue Anzeige „Automatik“ kennzeichnet eine Sequenz, die violette Anzeige „Halbautomatik“ eine Quick Route. Anstelle von Schieberegler, Prozenttasten und Richtungstasten siehst du die Fahrstraße und den Fahrtstatus. Der Hub verwendet die eingestellte Reisegeschwindigkeit und steuert Bremsvorgänge und Wartezeiten. Geschwindigkeitsanzeige und Funktionstasten bleiben verfügbar.

![Szergej mit Adresse 12 fährt auf der zweiten Fahrstraße mit DCC-Fahrstufe 24. F0 und F1 sind aktiv.](images/loco-auto-panel.png)

## Welche Lok kann ich von Hand fahren?

Achte auf die Betriebsart jeder Karte. Hier fährt Szergej eine Sequenz, Bobó zum gewählten Zielblock und Csörgő lässt sich von Hand fahren. Die Auswahl einer Karte ändert die Betriebsart der anderen Loks nicht. Sobald der Hub die Fahrt beendet und die Lok freigibt, kehren die Bedienelemente für den Handbetrieb zurück.

![Die Karten zeigen von oben nach unten Automatik, Halbautomatik und Handbetrieb. Nur Csörgő hat einen Geschwindigkeitsregler.](images/loco-auto-cards.png)

## Die gesamte Fahrt beenden

Die gelbe Taste Stopp (Stop) hält die gewählte Lok an und beendet ihre gesamte Fahrt. Das Quadrat in der entsprechenden Zeile im TaskMan oder unter Bewegungen hat dieselbe Wirkung. Auch während einer Wartezeit entfallen alle weiteren Abschnitte, die Rückfahrt im Pendelbetrieb und alle Wiederholungen. Der gespeicherte Plan bleibt erhalten.

## Was passiert nach dem Abbruch?

Die rote Taste Abbruch (Abort) beendet die gewählte Fahrt und fordert bei der Zentrale einen E-STOP an. Das betrifft auch andere Züge. Ist die Gefahr beseitigt, hebt Fortsetzen (Resume) den Nothalt der Zentrale auf. Eine neue Fahrt musst du separat starten.

![Die rote Taste Resume und E-STOP ACTIVE zeigen den Nothalt an. Die Geschwindigkeit ist null und der Regler ist gesperrt.](images/loco-abort-cards.png)

## Wo finde ich den Nothalt?

Den zentralen E-STOP findest du in der Statusleiste des Gleisbilds. Auf Mobilgeräten und auf der Programmierseite bleibt über der aktiven Fahrt eine eigene Nothalttaste verfügbar. Bei Gefahr sofort E-STOP betätigen.

![Auf dem Mobilgerät steht ESTOP über der Lok. Stop und Abort für diese Fahrt befinden sich unter der Fahrstraße.](images/loco-mobile-estop.png)

## Warum ist die Reisegeschwindigkeit für die Präzisionsbremsung wichtig?

Die Präzisionsbremsung verwendet den bei Reisegeschwindigkeit gemessenen Bremsweg. Nach einem Halt zwischen zwei Blöcken reicht die Strecke bis zum Bremsbeginn möglicherweise nicht aus, um diese Geschwindigkeit wieder zu erreichen. Der Zug kann dann vor oder hinter dem vorgesehenen Haltepunkt zum Stehen kommen. Prüfe vor einem neuen Start den tatsächlichen Standort des Zuges und seine Blockzuordnung.

## 4. Loco Card – mehrere Loks im Blick

Klicke zum Auswählen auf eine freie Stelle der Karte. Der grüne Rahmen markiert die gewählte Lok. Im Handbetrieb wählst du mit den Pfeilen die Richtung, stellst mit dem Regler die Geschwindigkeit ein und hältst die Lok mit dem Quadrat an. Die Karte verwendet dieselbe Geschwindigkeitseinheit wie der Hauptregler. Das Reglersymbol rechts oben führt zurück zur Einzelansicht.

![Bei der Csörgő sind Licht und Motor blau, das Horn ist aus. F3 und F4 lassen sich auch ohne eigenes Symbol bedienen.](images/loco-compact.png)

## 5. Woher kommen Bild, Name und Geschwindigkeit?

Öffne LOCOS → Locomotives → General und wähle die Lok. Select image, Name und Address liefern die Angaben für beide Ansichten. Maximum speed begrenzt die manuelle Fahrt. Cruising speed gilt für automatische und halbautomatische Fahrten. Das Spiegeln des Bildes wirkt nur in diesem Browser. Invert DCC command direction kehrt die an den Decoder gesendete Richtung um.

![Die Csörgő fährt mit Reisefahrstufe 20 und maximaler Fahrstufe 100.](images/loco-profile.png)

## 6. Funktionen und fünf Direkttasten

Unter Locomotives → Functions legt Name die Beschriftung fest, Binding die Zuordnung und Icon das Symbol. Wähle in der Spalte Loco Card bis zu fünf Funktionen. Entferne bei 5 / 5 zuerst ein Häkchen. Momentary wirkt nur beim Gedrückthalten. On connect aktiviert eine Funktion beim Verbinden. Test kann einen echten Befehl senden.

![Hier ist F2 das Horn. Loco Card und Momentary sind aktiviert. Bei einem anderen Decoder kann F2 eine andere Funktion haben.](images/loco-keys.png)

## 7. Symbol auswählen und anzeigen

Klicke in der Funktionszeile auf Icon. Wähle ein Symbol aus Built-in oder My icons. Colors ändert die Farbgebung. Clear icon entfernt die Zuordnung. Speichere nach OK auch die Lok. Zeigt der große Regler weiterhin F-Nummern, wechsle oben unter Functions von Default zu Icon, Icon + text oder Text.

![Headlight, Engine und Horn sind die ersten drei Symbole auf der Beispielkarte.](images/loco-icons.png)

## 8. Ansicht mit Icon + text

Der Browser merkt sich diese Ansicht. Name und Symbol stammen weiterhin aus den Einstellungen der jeweiligen Lok. Der Stern neben dem Horn kennzeichnet eine Momentfunktion.

![Die ersten fünf Tasten der Csörgő. Kürt (Horn) steht an der Stelle von F2.](images/loco-legend.png)

## 9. LocoPanel-Einstellungen

Klicke auf das Zahnrad. Wähle unter Geschwindigkeitsanzeige die geschätzte Geschwindigkeit in km/h (Standard) oder die aktuelle DCC-Fahrstufe. Die Auswahl gilt sofort für den Hauptregler und alle Lokkarten. Der Browser speichert deine Auswahl. Der Wechsel der Geschwindigkeitseinheit ändert nur die Anzeige. RailCom-Daten sind anfangs ausgeschaltet. Aktiviere sie, um die Meldungen der gewählten Lok unter den Zählern im großen LocoPanel zu sehen. Jeder Browser speichert diese Einstellung separat.

![Strecke und Betriebsstunden lassen sich einzeln einblenden. Die Tageswerte zählen ab dem letzten Hub-Start. Schalte diese Option für die Gesamtwerte aus. Lege die Anzahl der Vorkommastellen und die Ziffernhöhe fest. Wähle die Nachkommastellen für jeden Zähler einzeln und hebe sie bei Bedarf rot hervor.](images/loco-settings.png)

## 10. Zähler der einzelnen Lok

Unter Locomotives → Mechanical counters findest du Kilometerstand und Betriebsstunden der gewählten Lok. Calibrated maximum speed bestimmt die Umrechnung in geschätzte km/h. Bei maximaler DCC-Fahrstufe 100 und einer kalibrierten Höchstgeschwindigkeit von 120 km/h zeigt Fahrstufe 20 entweder 24 km/h oder 20 DCC an.

![Fehlt ein Zähler, prüfe zuerst die Anzeigeoptionen über das Zahnrad.](images/loco-values.png)

## 11. Warum zeigt das LocoPanel zwei Geschwindigkeiten?

Im Beispiel hat Szergej die höchste DCC-Fahrstufe 100 und eine kalibrierte Höchstgeschwindigkeit von 100 km/h. Bei Stufe 55 schätzt der Hub 55 km/h. Darunter zeigt die Decodergeschwindigkeit den zuletzt gemeldeten Wert von 50 km/h. Beim Beschleunigen und Bremsen oder durch unterschiedliche Kalibrierung können die Werte abweichen. Der Maßstab im Startfenster wirkt sich nur auf die km/h-Anzeige beim Bremsversuch aus. Beide Werte im LocoPanel bleiben unverändert. Die Anzeige verändert weder Fahrbefehle noch Bremsprofile.

![Die Lok hat die DCC-Adresse #4. Melder #2 meldet die Ausrichtung R, obwohl Forward gewählt ist.](images/railcom-panel.png)

## 12. Fehlerrate und Ausrichtung verstehen

Die DCC-Fehlerrate des Decoders gibt an, wie viel Prozent der DCC-Pakete diese Lok fehlerhaft empfangen hat. 0 % ist gültig. F und R neben dem Melder bezeichnen die beiden Ausrichtungen der Lok relativ zum Melder. Beim Fahrtrichtungswechsel kann der Buchstabe gleich bleiben. Ein ? bedeutet, dass die Ausrichtung fehlt. Mehrere Melder erscheinen in eigenen Zeilen.

## 13. Wenn nur die Adresse erscheint

Prüfe die Adresse unter Debug → RailCom live sensors. Für Geschwindigkeit und Fehlerrate müssen Decoder und Melder auch dynamische RailCom-Daten über LocoNet (D0/E0) liefern. Ein Strich steht für einen fehlenden Wert. Nach zehn Sekunden erscheint der Wert blasser. Je nach Meldung siehst du auch Last, Fahrstufe oder Decodertemperatur.
