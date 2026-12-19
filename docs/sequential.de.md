# Sequenzfahrt

Eine Sequenz legt für jeden Block die Abfahrtsrichtung und die Halte fest. Die ersten vier Zeilen im Beispiel führen von A1 über B1 und C1 nach B2. In C1 wechselt der Zug die Richtung und fährt auf einem anderen Gleis zurück.

## 1. Sequenz anlegen oder bearbeiten

Öffne rechts Movements → Sequential. Mit New legst du eine Sequenz an, mit dem violetten Stift bearbeitest du sie. Der Pfeil rechts zeigt die Halte. IDLE bedeutet, dass die Sequenz gerade nicht läuft. Das grüne Dreieck gibt den Startauftrag.

![ENABLED zählt die aktivierten Sequenzen. Der blaue Doppelpfeil kennzeichnet eine Wiederholung.](images/sequence-list.png)

## 2. Blockfolge festlegen

Gib unter Name einen Namen ein und schalte Enabled ein. Wähle den Startblock unter Block. Depart gibt die Richtung bei der Abfahrt aus diesem Block an. Die nächste Zeile bietet Ziele anhand der gespeicherten Fahrstraßen an. Add block fügt eine Zeile hinzu. Der Zug fährt mit der eingestellten Reisegeschwindigkeit der Lok.

![Ab A1 und B1 gilt Forward. Der Zug erreicht C1 noch vorwärts. In Zeile 3 steht bereits Reverse für die Abfahrt nach B2.](images/sequence-editor.png)

## 3. Durchfahren oder warten

Unter Stop / wait bedeutet Pass eine Durchfahrt ohne planmäßigen Halt. Fixed wait verwendet die Sekunden aus Fixed (s). Random wait wählt eine Zeit zwischen Min (s) und Max (s). Im Beispiel wartet der Zug in B1 zehn Sekunden. Für eine sofortige Rückfahrt ab C1 wähle Fixed wait mit 0 Sekunden. Zum Richtungswechsel hält der Zug trotzdem an.

![In Zeile 2 ist Fixed wait aktiv. Min und Max lassen sich nur bei Random wait ändern.](images/sequence-wait.png)

## 4. Einmal fahren oder wiederholen

Im letzten Block hält der Zug. Für eine Wiederholung muss der letzte Block dem Startblock entsprechen. Im Beispiel ist Zeile 11 wieder A1. Wähle Restart Sequence. Beim Neustart gilt auch die Wartezeit der ersten Zeile. Entferne die Wiederholungszeile, bevor du weitere Blöcke hinzufügst. Save sequence speichert den Plan.

## 5. Startpunkt wählen

Das grüne Dreieck startet mit der Lok im ersten Block. Steht sie woanders, wähle im Dreipunktmenü die Startart und die Lok. Start from current block beginnt am aktuellen Standort. Da B1 mehrfach vorkommt, wähle die passende Zeile. Go to starting block fährt zunächst zum Startblock und beginnt dann die Sequenz. Dafür muss eine Fahrstraße zum Startblock vorhanden sein.

![Für B1 → C1 wähle Zeile 2. In Zeile 6 geht es von B1 nach C2.](images/sequence-modes.png)

## 6. Speichern ist gesperrt

Prüfe Zeilennummern und Richtung im orangefarbenen Hinweis. Für die Zeilen 1–2 fehlt eine durchgehende Fahrstraße vorwärts von A1 nach A2. Prüfe Depart und die unter Routes gespeicherten Fahrstraßen. Wähle einen erreichbaren Folgeblock. Verbinde zwei getrennte Fahrstraßen mit einem Halt im gemeinsamen Block. Für Pass muss eine einzige Fahrstraße den gesamten Abschnitt ohne Halt abdecken.

![Wähle unter Reachable block ein neues Ziel. Der Hinweis allein bedeutet keine Gleisbelegung.](images/sequence-warning.png)

## 7. Wenn der Zug nicht anfährt

Prüfe, ob die Sequenz aktiviert ist, die Lok genau einem Block zugeordnet ist und keine andere Fahrt sie steuert. Prüfe bei Präzisionsbremsung auch die kalibrierte Reisegeschwindigkeit und die Blocklängen. Läuft die Sequenz bereits, zeigt Traffic control → Why waiting? den Wartegrund. SwitchMan zeigt, wer die Weiche reserviert hat.

## 8. Fahrt beenden

Die Flagge (Finish) fordert das Fahrtende im nächsten Block an. Stop unterbricht die Fahrt, auch zwischen zwei Blöcken. Abort fordert einen Nothalt an. Prüfe vor dem nächsten Start die tatsächliche Position und die Belegtmeldung.
