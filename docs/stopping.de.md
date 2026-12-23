# Präzisionsbremsung auf der Anlage

Der Bremsversuch ermittelt das Bremsverhalten der Lok. Im Block legst du den Haltepunkt fest. Einfahrmelder und Reisegeschwindigkeit verbinden beides.

## Ausprobieren · Wann soll die Bobó bremsen?

Im Beispiel löst die Zugspitze den Melder an der Grenze von B1 aus. Drücke einmal Schritt. An der blauen Markierung sendet der Hub Fahrstufe null. Der Zug rollt noch weiter. Der nächste Schritt zeigt den Halt. Orange markiert das Ziel, der dicke Balken die Zuglänge. Vergleiche die Blöcke mit 400 und 600 mm bei gleichem Zug und probiere dann „Zu weit“ aus.

## Warum gibt es zwei Bremswege?

Der erlernte Bremsweg gibt an, wie weit die Zugspitze bei Fahrstufe null unmittelbar ab der Meldung in den Block einfahren würde. Der tatsächliche Bremsweg steht hier für eine angenommene Probefahrt. Die Zeichnung nimmt eine gleichmäßige Verzögerung an. Für jede Geschwindigkeit in mm/s wird ein passendes Messprofil vorausgesetzt. Prüfe auf der Anlage nach jeder Änderung der Reisegeschwindigkeit die Kalibrierung.

## 1. Passt der ganze Zug?

Die Nutzlänge muss Lok, alle Wagen und Reserve aufnehmen. Hier beträgt das Minimum 200 + 160 + 10 = 370 mm. Ein 360-mm-Zug lässt im 400-mm-Block insgesamt 40 mm frei. An jedem Ende muss mindestens die halbe Reserve von 10 mm bleiben, also 5 mm.

## 2. Haltepunkt wählen

Wähle Settings → Occupancy → Precision braking. Wähle im Bearbeitungsmodus den Block und Stopping position. Automatic lässt an der Ausfahrt 5 mm und hinten 35 mm frei. Mittig bleiben je 20 mm. Miss die Zugspitze ab der Ausfahrt oder das Zugende ab der Einfahrt. Bei 85 mm Abstand würde dieser Zug überstehen.

![Preview train dient der Vorschau. Die Regel gilt für alle Züge im Block. Prüfe beide Richtungen und speichere Dialog und Gleisplan.](images/help-fit.png)

## 3. Was prüft der Hub?

Führe CHECK mit den Loks auf der Anlage aus. Prüfe auch den Startblock. Zum Halten muss ein bestätigtes Profil für die Richtung und Fahrstufe vorliegen. Nach einer Änderung von 20 auf 24 reicht die Messung für 20 nicht aus. Siehe Locomotives → Precision Braking.

## Achtung · Auch ein guter Versuch kann zu knapp sein

Bei 5 mm Abstand sind schon 8 mm Überfahrt zu viel. Der Hub vergleicht den Betrag des letzten Fehlers mit dem kleineren Endabstand. Plane zusätzliche Reserve und genügend Anlauf für die Reisegeschwindigkeit ein. Bestehende Blockverzögerungen bleiben gespeichert, sind aber im Präzisionsmodus inaktiv.
