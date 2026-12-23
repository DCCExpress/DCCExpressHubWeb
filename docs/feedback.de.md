# Belegtmelder oder Reedkontakte?

Ein Belegtmelder zeigt, ob sich ein erkennbares Fahrzeug im Abschnitt befindet. Ein Reedkontakt meldet, wenn ein Magnet einen bestimmten Punkt erreicht. Wähle rechts unter Settings den passenden Modus.

## Ausprobieren · Ein Zug, zwei Signale

Die Bobó zieht einen Wagen durch B1. Der gelbe Magnet sitzt unter der Lok. Auf beiden Kurven bedeutet oben ON und unten OFF. Die weiße Linie zeigt den aktuellen Zeitpunkt. Halte mit Schritt zuerst am Reedkontakt an und dann, wenn nur noch der Wagen in B1 steht. Schalte in dieser Position die Stromaufnahme des Wagens ein. Nur die obere Kurve ändert sich. Das Beispiel zeigt ideale Signale ohne Ausschaltverzögerung.

## Occupancy · Dauermeldung

Bei Stromfühlung bleibt der Abschnitt belegt, solange ein Fahrzeug erkennbar Strom aufnimmt. Das erfasst auch stehende Züge und liefert einen Bezugspunkt zum Präzisionsbremsen. Dafür braucht man getrennt überwachte Abschnitte und zuverlässige Stromaufnahme.

## Achtung · Wenn nur die Lok erkannt wird

Beim Ziehen kann der letzte Wagen nach OFF noch auf der Weiche stehen. Beim Schieben erreicht der erste Wagen den nächsten Block vor der Lok. Entire train electrically detectable macht Wagen nicht elektrisch erkennbar. Prüfe beide Zugenden in beiden Richtungen.

## Reed / Point · Punktmeldung

Magnet und Kontakt können eine Durchfahrt ohne Stromfühlung im ganzen Abschnitt melden. Der Hub nutzt Gleisverbindungen, Lokposition und Reservierungen. Ein fehlender Impuls oder eine von Hand versetzte Lok kann die Zuordnung verfälschen. OFF bedeutet nur, dass der Kontakt geöffnet ist. Präzisionsbremsen ist hier nicht verfügbar.

![Sensor OFF delay verzögert die Freimeldung in Millisekunden. Ein zu hoher Wert verzögert die nächste Fahrt.](images/help-settings.png)

## Tipp · Test vor dem Automatikbetrieb

Fahre mit einem Zug langsam von A1 nach B1 und wieder zurück. Beobachte die Meldeadressen. Prüfe bei kurzen OFF–ON-Wechseln Trennstelle und Stromaufnahme. Belegt der Zug beide Abschnitte, können zwei gleichzeitige Meldungen richtig sein.

## CHECK · Frei oder unbekannt?

Öffne CHECK in der oberen Werkzeugleiste. ON und OFF sind bekannte Zustände. UNKNOWN bedeutet, dass keine gültige Rückmeldung vorliegt. Hier sind alle neun Blöcke in Ordnung, aber Sensors meldet einen Fehler. Zwei Gleiselemente nutzen Adresse 1. Prüfe die Adressen im Gleisbild und die Verbindung zum Rückmeldemodul.

![Blocks ist grün, aber unter Sensors bleibt eine Adresse unbekannt. 304 und 305 sind die Kennungen der betroffenen Gleiselemente.](images/guide-check.png)

## Nach neuer Rückmeldung erneut prüfen

Klicke nach neuen Rückmeldungen auf Check again. Grün bestätigt einen bekannten Zustand. Prüfe zusätzlich, ob ein Fahrzeug im jeweiligen Abschnitt die richtige Adresse auslöst. Auch zwei vertauschte Melder können gültige Werte liefern.

![Der Simulator meldet nun auch Adresse 1. Der Gleisplan blieb unverändert.](images/guide-checked.png)
