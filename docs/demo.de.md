# Handbetrieb mit einer Weiche

Von A1 geht es geradeaus nach B1 oder über den Abzweig nach B2. Die drei Namen sind zunächst nur Beschriftungen. Du stellst die Weiche, regelst die Geschwindigkeit und hältst den Zug selbst an.

## 1. Zeichne die beiden Zweige

Drücke im Layout Panel E. Setze über das Plusmenü eine Rechtsweiche (Right Turnout) zwischen gerade Gleise (Straight). Am Abzweig folgen eine um 45° gedrehte Gerade, ein Bogen (Curve) und waagerechte Gleise. Mit R drehst du die Elemente. Setze an alle drei Enden je einen Gleisabschluss (Track end) und ergänze die Beschriftungen. Im fertigen Beispiel passt Fit layout den Plan an die Ansicht an.

![A1 → B1. Am weißen Punkt führt die weiße Linie geradeaus.](images/help-fork1.png)

## 2. Gib die Weichenadresse ein

Klicke im Bearbeitungsmodus auf die Verzweigung. Wähle rechts Basic accessory und trage im Beispiel unter Accessory address/id die 1 ein. Auf deiner Anlage verwendest du die Adresse des zuständigen Weichendecoder-Ausgangs. Sensor address bleibt hier auf 0. Dieses Feld ist für eine separate Rückmeldung vorgesehen. Speichere mit Strg+S und wechsle mit E in den Betriebsmodus.

![Hier sendet Closed den Wert 1 und Opened den Wert 0. Beide Befehle verwenden dieselbe Weichenadresse.](images/help-manual-address.png)

## 3. Stelle zwischen B1 und B2 um

Halte den Zug vor der Weiche an und lass die Weiche frei. Klicke auf die Verzweigung und beobachte die kurze weiße Linie am Punkt. Ein weiterer Klick stellt die Weiche zurück. Prüfe vor der Abfahrt auch die tatsächliche Zungenstellung. Ohne Rückmeldung zeigt der Plan nur die angeforderte Stellung.

![A1 → B2. Die weiße Linie verläuft jetzt schräg nach unten. Öffnen sich die Eigenschaften, verlasse den Bearbeitungsmodus mit E.](images/help-fork2.png)

## 4. Anfahren und anhalten

Prüfe in der Browser-Demo die Anzeigen DEMO und POWER ON. Klicke links auf das Lokbild und wähle Bobo (#18). Wähle bei Stillstand Forward. Drücke 5, beobachte den Tacho und drücke dann Stop. Warte, bis er wieder null anzeigt. Hier übst du die Bedienung. Im Gleisplan bewegt sich kein Zug. Es gibt keine automatische Fahrstraßenreservierung und keinen automatischen Zielhalt.

![Die Taste 5 wählt 5 %. Der Tacho zeigt km/h an, daher können die Zahlen abweichen.](images/help-driving.png)

## Später · Drei Belegtmelder

Für die Belegtmeldung setzt du unter jede Beschriftung einen Block auf die Gerade. Die Weiche bleibt außerhalb der Blöcke. Im zweiten Beispiel ist jeder Block 600 mm lang und hat einen eigenen Meldeabschnitt.

![Die grauen Rechtecke sind Blöcke. Eine Beschriftung allein erkennt keinen Zug.](images/help-manual-feedback.png)

## Die Rückmeldeadresse des Blocks

Klicke im Bearbeitungsmodus auf den grauen Block. Fülle Name, Length (mm) und Sensor address aus. Hier gilt A1 → 1, B1 → 2 und B2 → 3. Weichenausgang 1 und Rückmeldeeingang 1 haben getrennte Adressbereiche. Verwende die gemessenen Längen und die vom Hub gemeldeten Adressen. Prüfe nach dem Speichern jeden Abschnitt einzeln. Nur der zugehörige Block sollte beim Aufsetzen einer erkennbaren Lok belegt und beim Abnehmen wieder frei werden.

![Block A1 im Bereich Track Block. Adressen und Länge sind Beispielwerte.](images/help-manual-block.png)
