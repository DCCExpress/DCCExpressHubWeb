# Fahrstraßen und Zugverfolgung

Der Gleisplan zeigt mögliche Verbindungen. Ein Melder meldet Belegung. Die Zugverfolgung ordnet die Meldung einer Lok zu.

## Routes → Preview

Öffne nach dem Speichern Automation → Routes. Filtere nach Start und Ziel. Prüfe Zwischenblöcke und Richtung. Fehlt eine geänderte Verbindung, prüfe Anschlüsse und Richtungsmarker und wähle Regenerate. Nutze Preview zur Vorschau. TEST kann Hardware betätigen.

![Mehrere Wege verbinden A1 und C1. Wähle den gewünschten Verlauf unter Block path.](images/help-routes.png)

## Vorschau lesen

Folge Blöcken, Abschnitten und Weichen von links nach rechts. Klicke auf ein Element für Melder und Ereignisse. Wähle im Präzisionsmodus einen Block für dessen Haltepunkt.

![Die Pfeile zeigen die Reihenfolge.](images/help-path.png)

## Tracking · Wo steht die Lok?

Klicke im Betriebsmodus auf den Startblock und ordne die dort stehende Lok zu. Prüfe ACTIVE und GRAPH READY unter Automation → Tracking. Kontrolliere Block, letzten Melder und Protokoll. Bei mehreren möglichen Loks bleibt das Ereignis ohne Zuordnung. Prüfe Weichenlage und Ausrichtung des A-Endes.

![Zwei Züge sind eingezeichnet. Prüfe Belegung und Lokzuordnung getrennt.](images/help-tracking.png)

## Was ist reserviert?

Öffne TaskMan rechts über das Klemmbrett. Die erste Fahrstraße führt von A1 nach C1. Der Dispatcher hat für Lok 12 bisher nur A1 bis B1 freigegeben. SwitchMan zeigt die Weichen 20, 21 und 25 für diesen Zug. Waiting for S6.2 bezeichnet die nächste erwartete Rückmeldung und bedeutet für sich allein noch keine Störung.

![Traffic control zeigt eine Freigabe und drei Weichensperren. SR bezeichnet die Sequenzfahrt.](images/seq-tasks.png)

## Dispatcher und SwitchMan

Bei A1 → B1 → C1 zeigt Grün den Plan, leuchtendes Hellgrün den reservierten Teil. Der Dispatcher gibt Abschnitte frei. SwitchMan zeigt Weichennummer, Besitzer und Abschnitt. Prüfe die tatsächliche Belegung gesondert.

![Die simulierte Fahrt führt von A1 über B1 nach C1. Zwei Grüntöne unterscheiden Reservierung und Planung.](images/seq-map.png)

Der pulsierende bernsteinfarbene Rahmen kennzeichnet den nächsten reservierten Zielblock. Die Lok darin ist eine Vorschau. Während der Fahrt blinkt der hellgrüne Pfeil. Gelb bedeutet Stillstand. Bei einer Blockade bleiben daher beide Pfeile gelb. Rot erscheint, wenn die Lok steht und die Fahrt im Fehlerzustand ist.

Wähle ein Beispiel und drücke Weiter oder Abspielen. Beobachte B1 im Beispiel Gemeinsame Weiche. Zuerst ist der Block leer, aber reserviert. Dann steht Bobó darin. Szergej wartet in beiden Fällen. Die letzten Schritte der Blockade zeigen, wie du sie manuell auflösen kannst.

## Achtung · Running bei Fahrstufe null

Prüfe unter TaskMan → Traffic control → Why waiting? den angeforderten Abschnitt. Ein Zug über zwei Meldern kann auch nach Resume blockieren. Prüfe den ganzen Zug und die andere Fahrt. Löse Weichensperren nicht auf Verdacht. Prüfe bei gegenseitigem Warten zuerst, welcher Ausweichweg frei ist.

Wann kann eine Blockade entstehen? Bei manuell gestarteten Fahrten ebenso wie im Fahrplanbetrieb können zwei Züge gegenseitig auf den Block des anderen warten. Im Beispiel kann Szergej B1 erst verlassen, wenn Bobó A1 räumt. Bobó braucht dafür aber B1.

Du bist für die Abstimmung des Fahrplans verantwortlich. Der Hub prüft beim Start einer Fahrt den Startblock, simuliert aber nicht alle künftigen Durchläufe. Eine Flow-Aktion, eine langsam umstellende Weiche oder eine frühere Wartezeit kann ändern, welcher Zug im nächsten Durchlauf zuerst B1 erreicht. Teste mehrere Durchläufe und halte einen Ausweichblock wie C1 frei.

## Movement · Wird eingestellt

Gespeicherte Einzelfahrten sind unter Movements im Reiter Movement noch verfügbar. Dieser Reiter wird eingestellt. Für ein einzelnes Ziel verwende die halbautomatische Quick Route. Klicke im Gleisbild auf die Lok, das Fahrstraßensymbol und dann auf den Zielblock. Für einen bestimmten Fahrweg kannst du unter Sequential auch nur eine Fahrstraße speichern.

![Die bisherige Movement-Karte. Der Reiter Sequential bleibt erhalten.](images/help-move.png)

## Station Routes · Wird eingestellt

Auch der Reiter Station Routes wird eingestellt. Sind C1 und C2 zwei Gleise desselben Bahnhofs, klickst du in Quick Route direkt auf den gewünschten Zielblock. Du wählst das Gleis selbst. Die automatische Gleiswahl von Station Routes übernimmt Quick Route dabei nicht.

![Die bisherige Bahnhofsverbindung. Das Kapitel Quick Route zeigt den neuen Ablauf mit Bildern.](images/help-station.png)

## E-STOP · Warum meldet B2 eine Belegung, obwohl Bobó in B1 erwartet wird?

Bobó fährt von A1 in Richtung B1. Der Hub gibt der Weiche #20 den Stellbefehl für die Gerade. Klemmen die Weichenzungen in abzweigender Stellung, kann Bobó nach B2 fahren. Dann meldet der Belegtmelder #1003 in B2 eine Belegung anstelle von #1002 in B1. Im Beispiel erwartet keine Fahrt einen Zug in B2. Dort ist keine Lok zugeordnet und auch das Zugende eines bekannten Zuges erklärt die Meldung nicht. Der Hub fordert deshalb automatisch einen Nothalt an. Probiere zuerst B1 · #1002 ON aus. Setze das Beispiel zurück und wähle dann B2 · #1003 ON.

## Was solltest du vor dem Aufheben des Nothalts prüfen?

Nach dem Bestätigen bleibt der Nothalt aktiv. Prüfe, wo Bobó und alle Wagen stehen und wie die Zungen der Weiche #20 tatsächlich liegen. Steht Bobó auf dem richtigen Gleis, prüfe, ob ein Wagen in B2 zurückgeblieben ist oder ob die Adressen oder Anschlüsse der beiden Melder vertauscht sind. Hebe den Nothalt erst auf, wenn die Ursache behoben ist und die angezeigten Belegungen und Lokpositionen mit der Anlage übereinstimmen.
