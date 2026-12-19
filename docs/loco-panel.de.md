# LocoPanel – Lokomotiven steuern

Im linken Bedienfeld kannst du alle Funktionen einer Lok oder mehrere Lokkarten anzeigen. Am Beispiel der Csörgő 2182 mit Adresse 10 zeigen wir, wie Licht, Motorgeräusch und Horn von der Einrichtung auf die Bedientasten gelangen.

## 1. Lok über das Bild auswählen

Öffne das Layout Panel. Klicke links oben auf das Lokbild und wähle eine Lok aus. Prüfe bei ähnlichen Loks den Namen und die DCC-Adresse. Fehlt eine Lok, öffne über LOCOS das Fenster Locomotives und prüfe Active on layout.

![Der blaue Rahmen markiert die ausgewählte Csörgő. Szergej hat die Adresse 12.](images/loco-choose.png)

## 2. Fahrregler und Symbole in den Ecken

Das Zahnrad links öffnet die Zählereinstellungen. Die vier Quadrate rechts wechseln zur Kartenansicht. A markiert das A-Ende der Lok. Unter Orientation geben Normal und Reversed die Ausrichtung auf dem Gleis an. Ändere sie nur im Stand und ohne aktive Aufgabe oder Reservierung.

![Oben steht die geschätzte Geschwindigkeit in km/h, darunter Strecke und Betriebsstunden. Die blauen Tasten F0 und F1 sind aktiv.](images/loco-control.png)

## 3. Geschwindigkeit, Richtung und Halt

Mit dem Schieberegler dosierst du die Geschwindigkeit. Die Tasten 5–100 wählen einen Prozentsatz des Höchstwerts. Bei maximal 80 DCC-Fahrstufen wählt die Taste 40 die Fahrstufe 32. Reverse und Forward wählen die Richtung. Halte vor dem Richtungswechsel an. Stop setzt die Geschwindigkeit der gewählten Lok auf null. Emergency steuert den Nothalt der Zentrale und betrifft auch andere Züge.

## 4. Loco Card – mehrere Loks im Blick

Klicke zum Auswählen auf eine freie Stelle der Karte. Der grüne Rahmen zeigt die Auswahl. Die Pfeile wählen die Richtung, das Quadrat hält die Lok dieser Karte an. Rechts oben steht die DCC-Fahrstufe des Schiebereglers. Unten siehst du Manual oder die aktuelle Aufgabe. Das Reglersymbol rechts oben im Bedienfeld führt zum großen Fahrregler zurück.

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

## 9. Zähleranzeige einstellen

Das Zahnrad öffnet die gemeinsamen Anzeigeeinstellungen. Show Km zeigt die Strecke, Show Worktime die Betriebsstunden. Show daily values zählt seit dem letzten Start des Hub-Servers. Startete der Server mittags, beginnt die Zählung mittags. Schalte die Option für die Gesamtwerte aus.

![Integer digits und Digit height bestimmen die Anzahl der Vorkommastellen und die Ziffernhöhe. Die beiden Decimals-Felder regeln die Nachkommastellen getrennt. Red fractional drums hebt sie rot hervor.](images/loco-settings.png)

## 10. Zähler der einzelnen Lok

Unter Locomotives → Mechanical counters findest du Kilometerstand und Betriebsstunden der gewählten Lok. Calibrated maximum speed dient zur Berechnung der Anzeige. Bei maximaler DCC-Fahrstufe 100 und einer kalibrierten Höchstgeschwindigkeit von 120 km/h zeigt Fahrstufe 20 geschätzte 24 km/h an.

![Fehlt ein Zähler, prüfe zuerst die Anzeigeoptionen über das Zahnrad.](images/loco-values.png)
