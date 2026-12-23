Sequenzfahrt

Die Szergej fährt von A1 über B1 nach C1. Nach 10 Sekunden Aufenthalt geht es über B2 zurück nach A1. Dafür wählst du zwei Fahrstraßen. B1 und B2 liegen auf dem Weg und brauchen keine eigene Zeile.

## 1. Sequenzeditor öffnen

Öffne rechts unter Automation den Reiter Movements → Sequential und wähle New. Für eine einzelne Fahrt reicht Quick Route. Eine Sequenz lohnt sich für wiederkehrende Fahrten, geplante Halte oder die Rückfahrt über ein anderes Gleis.

![Die Zahl neben Sequential zeigt die gespeicherten Sequenzen. New öffnet einen leeren Plan.](images/seq-open.png)

## 2. Fahrt benennen

Gib A1 → C1 → A1 als Namen ein. Das ist nur die Beschriftung. Die Fahrstraßen wählst du mit Add route. Lass Enabled zum Starten eingeschaltet. Der Hub verwendet die Reisegeschwindigkeit der eingesetzten Lok.

![Add route unten links öffnet die Fahrstraßenauswahl.](images/seq-new.png)

## 3. Hinfahrt über B1

Trage A1 unter FROM und C1 unter TO ein. Unter Path stehen in beiden Zeilen dieselben Endpunkte. Vergleiche Block path und klicke in der Zeile A1 → B1 → C1 auf Select. Die andere Fahrstraße führt über B2.

![Unter der Blockfolge helfen die Abschnitte und Weichenstellungen, ähnliche Fahrstraßen zu unterscheiden.](images/seq-pick.png)

## 4. Rückfahrt über B2

Klicke erneut auf Add route. FROM ist auf C1 festgelegt, denn dort endet die Hinfahrt. Gib A1 als Ziel ein und wähle C1 → B2 → A1. Bleibt die Liste leer, lösche den Zielfilter. Fehlt die Verbindung weiterhin, prüfe die gespeicherten Fahrstraßen unter Routes.

![Die gewählte Fahrstraße bestimmt die Richtung. Hier trägt die Rückfahrt das orangefarbene Kennzeichen REVERSE.](images/seq-return.png)

## 5. Wartezeiten festlegen

Stelle Before departure auf 15 Sekunden und On arrival · C1 in der ersten Zeile auf 10 Sekunden. Am Ende der Rückfahrt bleiben 0 Sekunden. Lass Repeat sequence ausgeschaltet. Der Zug fährt einmal und beendet die Fahrt in A1. Auch bei 0 Sekunden hält er dort an.

![Path zeigt alle Blöcke. Der Stift ersetzt die letzte Fahrstraße, der Papierkorb entfernt sie. Für eine frühere Änderung entferne zuerst die nachfolgenden Zeilen.](images/seq-editor.png)

## 6. Halt oder Durchfahrt?

Fixed wait gibt eine feste Dauer vor. Bei Random wait legst du Grenzen fest, etwa 5 und 20 Sekunden. Pass through verbindet zwei Zeilen zu einer Durchfahrt. Dafür muss genau eine gespeicherte Fahrstraße den gesamten Weg ohne Richtungswechsel abdecken. In C1 bleibt wegen der Umkehr Fixed wait eingestellt. In B1 ist kein Aufenthalt geplant. Beim Stellen der Weichen oder vor einem belegten Abschnitt kann der Zug trotzdem kurz halten.

![Wähle die Warteart bei der Ankunft. Auch ein fester Halt von 0 Sekunden erlaubt einen Richtungswechsel.](images/seq-waits.png)

## 7. Speichern und Karte prüfen

Klicke auf Save und klappe die Karte rechts mit dem Pfeil auf. Prüfe beide Wege und die Wartezeiten. IDLE bedeutet, dass die Fahrt ruht. Prüfe vor dem Start, ob Lok 12 tatsächlich in A1 steht, dort zugeordnet ist, korrekt erkannt wird und keine andere Fahrt sie steuert.

![Das grüne Dreieck startet im ersten Block. Der violette Stift öffnet den gespeicherten Plan.](images/seq-details.png)

## 8. Vor der Abfahrt

Klicke zum Start auf das grüne Dreieck. Der Zug bleibt zunächst 15 Sekunden in A1. Die orange Markierung WAITING und Waiting before departure zeigen eine geplante Wartezeit. Starte die Fahrt kein zweites Mal und gib nicht von Hand Fahrt.

![Die 15 Sekunden gehören zur hervorgehobenen Zeile Start · A1.](images/seq-waiting.png)

## 9. Unterwegs

Running route 1/2 bezeichnet die erste gewählte Fahrstraße. Beim Durchfahren von B1 bleibt der Zähler unverändert. Die zweite beginnt erst mit der Rückfahrt ab C1. Eine grüne Zeile allein bedeutet nicht, dass der gesamte Weg frei ist.

![In der Simulation ist während der ersten Fahrt die ganze Zeile A1 → B1 → C1 markiert.](images/seq-running.png)

## 10. Ankunft in C1

In C1 hält der Zug. Stopped at C1 · waiting 10 s bestätigt den geplanten Aufenthalt. Die Sequenz bleibt aktiv. Du musst die Richtung am Fahrregler nicht selbst ändern.

![Das orange C1 und die Meldung unten zeigen, wo und warum der Zug steht.](images/seq-arrival.png)

## 11. Rückfahrt und Fahrtende

Bei 2/2 ist C1 → B2 → A1 aktiv. Mit der Fahne forderst du ein vorzeitiges Ende am nächsten Block an. Das Quadrat (Stop) unterbricht die Fahrt, auch zwischen Blöcken. Das X (Abort) fordert für die aktive Fahrt einen Nothalt an. Bei Gefahr sofort E-STOP verwenden.

![Fahne, Quadrat und X stehen rechts neben den drei Punkten. Stop All und Abort All oben können mehrere Fahrten betreffen.](images/seq-back.png)

## 12. Zurück in A1

COMPLETED bedeutet, dass die Fahrt beendet ist. Öffne den Plan mit dem Stift und aktiviere für Wiederholungen Repeat sequence. Dafür muss die letzte Fahrstraße am ersten Startblock enden. Schalte die Wiederholung vor dem Hinzufügen weiterer Zeilen aus.

![Die simulierte Einzelfahrt endete in A1. Der Plan bleibt für die nächste Fahrt gespeichert.](images/seq-complete.png)

## Einmal oder wiederholt?

Teste zuerst einen vollständigen Durchlauf. Bei der Rückkehr muss der ganze Zug in A1 passen. Für die nächste Abfahrt braucht er erneut die Freigabe.

![Bei aktiver Wiederholung ist Add route deaktiviert.](images/seq-repeat.png)

## Andere Startmöglichkeiten

Öffne das Dreipunktmenü. Start from current block eignet sich, wenn die Lok bereits an einem möglichen Einstieg steht. Go to starting block fährt sie zuerst zum Startblock. Dafür muss eine gespeicherte Fahrstraße dorthin führen.

![Das Menü neben dem Startknopf bietet den Einstieg in die Sequenz oder die Anfahrt zum Startblock.](images/seq-options.png)

## Wenn ein Block mehrfach vorkommt

Wähle die Lok und prüfe unter Start at sequence step die Nummer und das nächste Ziel. Führt eine Abfahrt ab A1 nach C1 und eine spätere nach C2, wähle die gewünschte Fortsetzung. Prüfe vor Start den tatsächlichen Standort und die Richtung.

![Lok 12 steht in A1. Schritt 1 führt nach C1.](images/seq-from.png)

## Anfahrt zum Startblock

Steht der Zug außerhalb der Sequenz, wähle unter Go to starting block eine geeignete Lok. Start fordert bereits eine Fahrt an. Der Hub fährt zuerst nach A1 und wartet dort die eingestellte Abfahrtszeit ab, bevor die erste Fahrstraße beginnt.

![Prüfe vor dem Start auch die Anfahrt. Cancel schließt den Dialog.](images/seq-approach.png)

## Warum ist Save bei Durchfahrt gesperrt?

Hier wurde in C1 eine Durchfahrt gewählt, obwohl der Zug dort die Richtung wechseln muss. Stelle die Ankunft in C1 auf Fixed wait zurück und gib 10 Sekunden ein. Falls die Verbindung auch ohne Richtungswechsel scheitert, wähle den gesamten Weg als eine Fahrstraße oder plane einen Halt im gemeinsamen Block ein.

![Die Warnung nennt C1. Korrigiere den Plan vor dem Speichern.](images/seq-pass.png)

## Fehlersuche · Start gesperrt

Dem Hub fehlt die Rückmeldung für A1. UNKNOWN bedeutet nicht frei. Prüfe Melderadresse, Rückmeldeverbindung und Lokzuordnung. Prüfe bei Präzisionsbremsung auch die Blocklängen und die Kalibrierung bei Reisegeschwindigkeit für beide Richtungen.

![Hier ist #1001 der Melder des Startblocks. Auf deiner Anlage kann die Adresse abweichen.](images/seq-blocked.png)

## Achtung · Unerwartete Belegung

In der Simulation wurde C1 zu früh belegt gemeldet. C1 steht zwar im Plan, die Einfahrt war aber noch nicht freigegeben. Das kann einen Nothalt auslösen. Prüfe die tatsächlichen Zugpositionen, die Weichen und die Reihenfolge der Meldungen. Erzwinge die Weiterfahrt nicht durch manuelles Umschalten eines Melders.

![Acknowledge bestätigt die Meldung. Beseitige die Ursache, bevor du den Nothalt aufhebst.](images/seq-fault.png)
