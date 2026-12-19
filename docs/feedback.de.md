# Belegtmelder oder Reedkontakte?

Ein Belegtmelder zeigt, ob sich ein erkennbares Fahrzeug im Abschnitt befindet. Ein Reedkontakt meldet, wenn ein Magnet einen bestimmten Punkt erreicht. Wähle rechts unter Settings den passenden Modus.

## Occupancy · Dauermeldung

Bei Stromfühlung bleibt der Abschnitt belegt, solange ein Fahrzeug erkennbar Strom aufnimmt. Das erfasst auch stehende Züge und liefert einen Bezugspunkt zum Präzisionsbremsen. Dafür braucht man getrennt überwachte Abschnitte und zuverlässige Stromaufnahme.

## Achtung · Wenn nur die Lok erkannt wird

Beim Ziehen kann der letzte Wagen nach OFF noch auf der Weiche stehen. Beim Schieben erreicht der erste Wagen den nächsten Block vor der Lok. Entire train electrically detectable macht Wagen nicht elektrisch erkennbar. Prüfe beide Zugenden in beiden Richtungen.

## Reed / Point · Punktmeldung

Magnet und Kontakt können eine Durchfahrt ohne Stromfühlung im ganzen Abschnitt melden. Der Hub nutzt Gleisverbindungen, Lokposition und Reservierungen. Ein fehlender Impuls oder eine von Hand versetzte Lok kann die Zuordnung verfälschen. OFF bedeutet nur, dass der Kontakt geöffnet ist. Präzisionsbremsen ist hier nicht verfügbar.

![Sensor OFF delay verzögert die Freimeldung in Millisekunden. Ein zu hoher Wert verzögert die nächste Fahrt.](images/help-settings.png)

## Tipp · Test vor dem Automatikbetrieb

Fahre mit einem Zug langsam von A1 nach B1 und wieder zurück. Beobachte die Meldeadressen. Prüfe bei kurzen OFF–ON-Wechseln Trennstelle und Stromaufnahme. Belegt der Zug beide Abschnitte, können zwei gleichzeitige Meldungen richtig sein.
