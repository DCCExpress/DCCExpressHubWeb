# Quick Route – Halbautomatische Fahrt

Du wählst den Zielblock. Quick Route sucht automatisch einen freien Fahrweg, stellt die Weichen und hält den Zug im Zielblock an.

## 1. Lok auswählen

Klicke im Betriebsmodus auf die Lok in ihrem Block. Wähle im eingeblendeten Menü das Routensymbol mit der geschwungenen Linie zwischen zwei Punkten.

![Im Menü der Lok 12 ist das Routensymbol die dritte Schaltfläche von links.](images/quick-route-start.png)

## 2. Zielblock anklicken

Der gelbe Rahmen markiert den Startblock. Mit einem Klick auf einen grün umrandeten Block erteilst du sofort den Fahrauftrag. Um die Auswahl abzubrechen, klicke auf eine freie Stelle im Gleisbild. Bei mehreren Fahrwegen zum Ziel überspringen Quick Route und Fahrten zwischen Bahnhöfen fehlerhafte Varianten. Fehlt auf jedem Fahrweg eine Weichenadresse oder ein Blockmelder, ist keine Abfahrt zu diesem Ziel möglich. Suche das betroffene Element in CHECK.

![Lok 12 steht links oben. Zwei Zielblöcke liegen in der Mitte und vier auf der rechten Seite.](images/quick-route-targets.png)

## 3. Fahrt verfolgen

Ein grüner Rahmen bedeutet noch keine reservierte Fahrstraße. Der Hub prüft abschnittsweise, ob der Fahrweg frei ist, reserviert die benötigten Weichen und stellt sie. Ist der nächste Abschnitt belegt, wartet der Zug. Bei freier Strecke fährt er mit der für die Lok eingestellten Reisegeschwindigkeit (Cruising Speed) und hält im Zielblock an.

![In der Simulation ist C1 das Ziel. Hellgrün markiert die Reservierung bis B1, Grün den geplanten weiteren Weg.](images/qr-drive.png)

## Eine halbautomatische Fahrt im LocoPanel verfolgen

Nach der Zielwahl erscheint die Fahrstraße unter der Anzeige Halbautomatik. Im Bild fährt Szergej mit Adresse 12 von A1 über B1 nach C1. Waiting for S6.2 bedeutet, dass der Hub auf die Rückmeldung von S6.2 wartet. Diese Meldung kann auch während der Fahrt erscheinen.

![Unter der violetten Anzeige SEMI-AUTOMATIC stehen die Quick Route und der erwartete Melder.](images/loco-quick-panel.png)

## 4. Warum wartet der Zug?

Öffne die Aufgabenverwaltung rechts über das Klemmbrett. QR kennzeichnet die halbautomatische Fahrt. Lok 12 soll nach C1, hat aber zunächst nur die Freigabe von A1 bis B1. SwitchMan listet die gesperrten Weichen auf. Während der Fahrt zeigt die unterste Zeile der Karte den nächsten erwarteten Melder, hier S6.2. Unter „Worauf wartet der Zug?“ stehen nur Züge, die im Stillstand warten.

![Ist der Zug bereits durch den Abschnitt gefahren und bleibt die Meldung bestehen, prüfe den Melder und die tatsächliche Weichenstellung.](images/qr-status.png)

## 5. Welchen Weg wählt Quick Route?

Von A1 aus erreicht der Zug C1 über B1 oder B2. Ist B1 belegt und der Weg über B2 frei und nutzbar, fährt der Zug über B2. Ist kein Weg vollständig frei, prüft der Hub den ersten Kandidaten für den Start. Der Zug darf nur auf freigegebenen Abschnitten fahren und muss deshalb unter Umständen schon vor der Abfahrt warten.

## Wie wird die Reihenfolge bestimmt?

Der Hub wählt unter den nutzbaren Fahrwegen den mit der niedrigsten Punktzahl. Jeder Übergang zwischen benachbarten Blöcken zählt 100 Punkte, jede erforderliche Weichenstellung einen weiteren Punkt. Im Beispiel ergeben zwei Übergänge und zwei Weichenstellungen für beide Wege je 202 Punkte. Bei Gleichstand hat Vorwärts (Forward) Vorrang vor Rückwärts (Reverse). Bei gleicher Richtung entscheidet die Reihenfolge der Kandidaten.

## Was prüft der Hub vor der Auswahl?

Der Hub prüft die Position der Lok im Startblock, die Belegung der Zwischenblöcke und des Zielblocks, die erforderlichen Rückmeldungen sowie die Reservierungen für den ersten Abschnitt. Bei aktivierter Präzisionsbremsung prüft er auch deren Voraussetzungen. Der Dispatcher prüft vor jedem Abschnitt erneut, ob der Weg frei ist.

## Warum kann der längere Weg gewinnen?

Punktzahl = (Anzahl der Blöcke − 1) × 100 + Anzahl der erforderlichen Weichenstellungen. Zähle Start- und Zielblock mit. Ein direkter Weg mit fünf Weichenstellungen erhält 105 Punkte, ein Weg über einen Zwischenblock mit zwei Weichenstellungen 202 Punkte. Sind beide Wege frei und nutzbar, gewinnt der Weg mit 105 Punkten, auch wenn er länger ist. Eine bereits richtig gestellte Weiche zählt mit. Die erwartete Fahrzeit, die Anzahl der Gleisstücke und die tatsächliche Streckenlänge spielen bei der Bewertung keine Rolle.
