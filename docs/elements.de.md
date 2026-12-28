# Elemente und Eigenschaften

Klicke im Bearbeitungsmodus auf +, wähle ein Element und klicke auf die gewünschte Stelle im Gleisplan. Die Eigenschaften des markierten Elements findest du rechts. Mit Fahrstraße stellst du Weichen, mit Automatik startest du gespeicherte Fahrten. Für eine Leuchte oder anderes Zubehör wählst du die Ausgangstaste.

![Alle Bahnelemente im Überblick. Scrolle in einem kleineren Fenster nach unten zur grünen Taste Automatik rechts unten.](images/elements-picker.png)

## Gleise und Richtungsmarker

Zeichne den Gleisverlauf mit Gerade, Ecke und Bogen. Verwende eine Kreuzung für sich schneidende Gleise, eine Brücke für eine andere Ebene und ein Gleisende für ein Stumpfgleis. Am Bahnübergang kannst du Schranken und Lichtzeichen einstellen. Der grüne Pfeil des Elements Richtung legt die Bezugsrichtung fest. Prüfe die Verbindungen anschließend in der Fahrstraßenvorschau.

## Block und Melder

Ein Block ist ein Abschnitt, den du als Ziel wählen kannst. Vergib einen Namen wie A1, trage die Länge ein und ordne die Rückmeldung zu. Ein separater Melder zeigt den Zustand eines Eingangs im Gleisplan an. Die Platzierung neben A1 verknüpft ihn noch nicht mit dem Block. Prüfe die Adresse auch in den Blockeigenschaften.

## Weichen

Wähle passend zum Gleisverlauf eine Links-, Rechts- oder Y-Weiche und drehe sie mit R. Bei T1 ist der Ausgangstyp Basic accessory und die Weichendecoderadresse 21. Die Melderadresse gehört zu einem separaten Eingang. Prüfe bei DCC-EX, ob eine Weichen-ID, ein VPIN oder eine Zubehöradresse erforderlich ist.

![Bei T1 steht 0 für gerade und 1 für den Abzweig. Prüfe beide Stellungen bei ruhendem Verkehr. Zeigt der Plan den falschen Zweig, vertausche die beiden Werte.](images/elements-turnout.png)

Trage bei einer W-/Dreiwegweiche oder einer Doppelweiche mit zwei Antrieben beide Antriebsadressen ein. Stelle die beiden Ausgangswerte für jede Zeile nach dem kleinen Gleisbild ein. Prüfe jede Zeile einzeln. Bei nur einem Antrieb wähle Double Turnout (Single Drive).

![T3 verwendet die Adressen 23 und 24. Jede der vier Zeilen speichert ein eigenes Wertepaar. Änderungen gelten nur für die gewählte Zeile.](images/elements-double.png)

## Signale

Lege beim Signal zuerst Lampen, Signalbilder und Ausgangsbefehle fest. Im Betriebsmodus kannst du per Klick auf das Signal ein Signalbild wählen. Für die Steuerung über Weichenstellungen und Belegung folge dem Beispiel zur Signalautomatik. Ein rotes Signal allein hält den Zug nicht an.

## Dekorationen und Städte

Unter Dekorationen findest du Baum, Busch, Lampe, Bahnhofsgebäude, Weichenwärterhaus und Gartenhaus. Wähle bei Lampen Bauart, Adresse und Schaltwerte. Das Bahnhofsgebäude dient der Orientierung. Gruppiere die Bahnhofsgleise über das Feld Station der einzelnen Blöcke. Unter Städte stehen Landwirtschafts-, Industrie- und Energiestadt sowie ein externes Terminal für das Güterspiel zur Wahl.

## Fahrstraßentaste

Wenn du den Fahrweg von A1 nach B1 häufig von Hand stellst, wähle Bahnelemente → Fahrstraße. Platziere die Taste und vergib einen Namen. Klicke auf Weichen hinzufügen, dann im Plan auf T1 und T2 und anschließend auf Auswahl beenden. Klicke in der Liste auf die kleinen Gleisbilder, um die gewünschten Stellungen festzulegen. Speichere den Gleisplan.

![T1 steht gerade (C), T2 auf Abzweig (T). Ein Klick auf die Vorschau ändert nur die gespeicherte Stellung. Fahrstraße testen und die Taste im Betriebsmodus können die echten Weichen stellen.](images/elements-route.png)

Sind bereits Fahrstraßen erzeugt, klicke auf Auswählen und filtere nach A1 → B1. Prüfe Zwischenblöcke und Weichen. Die Auswahl ersetzt die Weichenliste der Taste. Bereits anderen Tasten zugeordnete Fahrstraßen sind ausgeblendet. Wenn du eine Weichenstellung manuell änderst, löst sich die Verknüpfung zur erzeugten Fahrstraße.

Halte vor dem Test den Verkehr an und prüfe, ob die Weichen frei sind. Die Taste stellt die Weichen. Den Zug startest du separat. Soll der Hub den Zug nach B1 fahren und dort anhalten, verwende Quick Route.

## Automatikfahrten

Speichere und aktiviere zuerst die gewünschten Fahrten. Scrolle unter + → Bahnelemente nach unten und wähle Automatik. Platziere die Taste im Gleisplan. Markiere rechts unter Automatikfahrten die gewünschten Stationsrouten und Sequenzen. Gib der Taste einen Namen wie Morning und speichere den Gleisplan.

![Morning fordert nur den Start von Regional Express und Freight shuttle an. Hast du eine gespeicherte Fahrt gelöscht, entferne hier den Haken beim fehlenden Eintrag.](images/elements-automatic.png)

Prüfe im Betriebsmodus die Zugpositionen und den Gleisstrom. Drücke dann die grüne Taste. Der Hub prüft jede Fahrt einzeln. Wird eine Fahrt abgelehnt, kann der andere Zug bereits unterwegs sein. Im Taskmanager siehst du, welche Fahrten laufen oder warten.

![Von links nach rechts siehst du die grüne Starttaste, die aktive blaue Flagge und die abgedunkelte inaktive Flagge. Drei Punkte zeigen an, dass die Verarbeitung noch läuft.](images/elements-modes.png)

Die blaue Flagge Letzter Durchlauf gilt für alle laufenden oder wartenden Stationsfahrten und Sequenzen mit Wiederholung. Auch ein per Handy gestarteter Evening service mit Wiederholung beendet seinen aktuellen Umlauf, obwohl sein Kästchen leer ist. Ein Pendelzug fährt noch zum Ausgangsbahnhof zurück. Die Flagge hält die Züge nicht sofort an. Sie wird inaktiv, sobald nur noch einmalige oder auslaufende Fahrten aktiv sind. Nach deren Ende kannst du wieder starten.

## Ausgangstaste

Wähle für die Bahnsteigbeleuchtung die Ausgangstaste. Gib Ausgangstyp und Adresse an. Basic accessory verwendet zwei Werte, Extended accessory arbeitet mit Zustandsnummern und DCC-EX VPIN steuert einen bestimmten Ausgang der Zentrale. Die grünen Testtasten senden echte Befehle.

![Toggle schaltet die Beleuchtung an Adresse 31 bei jedem Klick um. Push sendet einen zeitlich begrenzten Impuls. Momentary bleibt aktiv, solange du die Taste gedrückt hältst.](images/elements-output.png)

## Audiotaste, Uhr, Beschriftung und Nothalt

Wähle für die Audiotaste eine Datei aus. Im Betriebsmodus spielt sie der aktuelle Browser ab, etwa für eine manuelle Bahnhofsdurchsage. Fast Clock zeigt die Modellzeit an. Mit einer Beschriftung kennzeichnest du Gleise oder Tastengruppen. Emergency Stop löst einen Nothalt für die gesamte Anlage aus. Zum planmäßigen Beenden dient die blaue Flagge auf der Automatiktaste.
