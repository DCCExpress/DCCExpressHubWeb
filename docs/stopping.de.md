# Präzisionsbremsung auf der Anlage

Der Bremsversuch ermittelt das Bremsverhalten der Lok. Im Block legst du den Haltepunkt fest. Einfahrmelder und Reisegeschwindigkeit verbinden beides.

## Ausprobieren · Wann soll die Bobó bremsen?

Im Beispiel löst die Zugspitze den Melder an der Grenze von B1 aus. Drücke einmal Schritt. An der blauen Markierung sendet der Hub Fahrstufe null. Der Zug rollt noch weiter. Der nächste Schritt zeigt den Halt. Orange markiert das Ziel, der dicke Balken die Zuglänge. Vergleiche die Blöcke mit 400 und 600 mm bei gleichem Zug und probiere dann „Zu weit“ aus.

## Warum gibt es zwei Bremswege?

Der erlernte Bremsweg gibt an, wie weit die Zugspitze bei Fahrstufe null unmittelbar ab der Meldung in den Block einfahren würde. Der tatsächliche Bremsweg steht hier für eine angenommene Probefahrt. Die Zeichnung nimmt eine gleichmäßige Verzögerung an. Für jede Geschwindigkeit in mm/s wird ein passendes Messprofil vorausgesetzt. Prüfe auf der Anlage nach jeder Änderung der Reisegeschwindigkeit die Kalibrierung.

## Warum ist nach Stop eine neue Fahrt nötig?

Die Präzisionsbremsung verwendet den bei Reisegeschwindigkeit gemessenen Bremsweg. Nach einem Halt zwischen zwei Blöcken reicht die Strecke bis zum Bremsbeginn möglicherweise nicht aus, um diese Geschwindigkeit wieder zu erreichen. Der Zug kann dann vor oder hinter dem vorgesehenen Haltepunkt zum Stehen kommen. Prüfe vor einem neuen Start den tatsächlichen Standort des Zuges und seine Blockzuordnung.

## 1. Passt der ganze Zug?

Die Nutzlänge muss Lok, alle Wagen und Reserve aufnehmen. Hier beträgt das Minimum 200 + 160 + 10 = 370 mm. Ein 360-mm-Zug lässt im 400-mm-Block insgesamt 40 mm frei. An jedem Ende muss mindestens die halbe Reserve von 10 mm bleiben, also 5 mm.

## 2a. Präzisionsbremsung einschalten

Halte den Verkehr an und öffne über das Zahnrad rechts die Einstellungen (Settings). Wähle unter Automation detection mode die Option Occupancy und schalte Precision braking (experimental) ein.

![Hier aktivierst du die Präzisionsbremsung für die gesamte Anlage. Den Haltepunkt kannst du für jeden Block einzeln wählen.](images/blk-settings.png)

## 2b. Einstellungen des ausgewählten Blocks öffnen

Wechsle in den Bearbeitungsmodus und klicke im Gleisplan auf den Block, in dem der Zug halten soll. Im Beispiel ist das C2. Klicke in den Blockeigenschaften auf die blaue Schaltfläche Stopping position. Damit öffnest du das Fenster für die Haltepunkte dieses Blocks.

![Die Schaltfläche Stopping position mit dem Linealsymbol findest du über Advanced settings. Configure öffnet die Einstellungen für Blockereignisse.](images/blk-extra.png)

## 2c. Haltepunkt für jede Fahrtrichtung wählen

Stelle im Fenster Stopping position die Haltepunkte für Forward und Reverse getrennt ein. Im Bild ist der Block C2 400 mm lang und der Zug 360 mm. Mit Automatic · block end bleiben vorne 5 mm und hinten 35 mm frei. Mit Center train bleiben an beiden Enden je 20 mm. Für einen eigenen Abstand miss die Zugspitze ab der Ausfahrt oder das Zugende ab der Einfahrt. Bei 85 mm Abstand würde dieser Zug überstehen.

![Die orange Markierung zeigt den Haltepunkt. Preview train ändert nur die Vorschau. Die Einstellung gilt für alle Züge in diesem Block. Prüfe beide Richtungen und klicke auf Save.](images/help-fit.png)

## 3. Was prüft der Hub?

Führe CHECK mit den Loks auf der Anlage aus. Prüfe auch den Startblock. Zum Halten muss ein bestätigtes Profil für die Richtung und Fahrstufe vorliegen. Nach einer Änderung von 20 auf 24 reicht die Messung für 20 nicht aus. Siehe Locomotives → Precision Braking.

## Achtung · Auch ein guter Versuch kann zu knapp sein

Bei 5 mm Abstand sind schon 8 mm Überfahrt zu viel. Der Hub vergleicht den Betrag des letzten Fehlers mit dem kleineren Endabstand. Plane zusätzliche Reserve und genügend Anlauf für die Reisegeschwindigkeit ein. Bestehende Blockverzögerungen bleiben gespeichert, sind aber im Präzisionsmodus inaktiv.

## CV4 · Wie kannst du den Bremsweg verkürzen?

Der Hub entscheidet, wann er Fahrstufe null sendet. CV4 (Deceleration) im Lokdecoder bestimmt, wie sanft die Lok danach abbremst. Bei einem kleineren Wert bremst sie stärker und kommt bei gleicher Ausgangsgeschwindigkeit meist früher zum Stehen. Bei einem größeren Wert bremst sie sanfter und braucht mehr Strecke. Ist der Wert zu klein, kann der Zug ruckartig anhalten.

## Was tun, wenn der Zug trotz sofortiger Bremsung zu weit fährt?

Löst die Zugspitze den Melder am Anfang eines 400 mm langen Blocks aus und soll sie 5 mm vor der Ausfahrt halten, bleiben höchstens 395 mm zum Bremsen. Hast du beim Bremsversuch 550 mm gemessen, würde der Zug selbst bei sofortiger Fahrstufe null 155 mm über den Haltepunkt hinausfahren. Verringere den Wert von CV4 oder senke die Reisegeschwindigkeit. Der Wert von CV4 gibt keinen Bremsweg in Millimetern an.

## CV3 · Erreicht die Lok die Reisegeschwindigkeit?

CV3 (Acceleration) bestimmt, wie schnell die Lok beschleunigt. Bei einem größeren Wert beschleunigt sie sanfter und braucht mehr Zeit und Strecke, um die Reisegeschwindigkeit zu erreichen. Bei einem kleineren Wert erreicht sie diese früher. Wähle für den Bremsversuch eine Anlaufstrecke, auf der die Lok die eingestellte Geschwindigkeit schon vor dem Melder des Zielblocks erreicht.

## Tipp · Ändere jeweils nur eine Einstellung

Lies im Decoderhandbuch nach und notiere den ursprünglichen CV-Wert. Ändere ihn in kleinen Schritten. Wenn du CV4 oder die Reisegeschwindigkeit änderst, wiederhole den Bremsversuch vor dem Automatikbetrieb für jede genutzte Fahrtrichtung. Verwende wie unter Locomotives → Precision Braking beschrieben eine abgetrennte Teststrecke mit ausreichend Platz zum Anhalten. Plane eine Reserve für die Schwankungen der gemessenen Bremswege ein.

## Wo finde ich das Bremsprotokoll?

Öffne Debug und klicke neben Refresh snapshot auf Bremsprotokoll (Brake log). Der Hub speichert die letzten 30 Präzisionshalte im Arbeitsspeicher. Der neueste Eintrag steht oben. Die geöffnete Liste aktualisiert sich alle zwei Sekunden. Beim Neustart des Hubs wird sie geleert.

![Die Schaltfläche für das Bremsprotokoll befindet sich oben im Fenster Runtime Debug. Du kannst das Protokoll öffnen, ohne den Schnappschuss zu aktualisieren.](images/brake-log-open.png)

## Wie viel zusätzlichen Weg verursacht eine Verzögerung?

In dieser Simulation soll Szergej 400 mm nach der Einfahrt in B1 halten. Der Grundbremsweg beträgt 200 mm. Vor dem Bremsen fährt die Lok also noch 200 mm. Bei 100 mm/s dauert das 2 Sekunden. Diese Zeit beginnt mit dem Eingang der Belegtmeldung beim Hub. Der Timer löste 4 ms zu spät aus, der Versand des Befehls dauerte 6 ms. In diesen 10 ms legt die Lok bei dieser Geschwindigkeit schätzungsweise 1 mm zusätzlich zurück.

![DCC 0 sent bestätigt, dass der Hub den Haltebefehl gesendet hat. Est. extra travel gibt den geschätzten zusätzlichen Weg an. Prüfe den tatsächlichen Haltepunkt auf der Anlage.](images/brake-log.png)
