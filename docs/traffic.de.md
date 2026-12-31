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

![Für beide Loks ist die Position sicher (CERTAIN), obwohl für ihren jeweiligen Block keine RailCom-Adressmeldung vorliegt (UNVERIFIED).](images/help-tracking.png)

## Wie funktioniert die Verfolgung ohne RailCom?

Ein Belegtmelder zeigt an, dass sich etwas im Abschnitt befindet. Ein Punktkontakt meldet nur die Durchfahrt. Beide liefern keine Lokadresse. Der Hub ermittelt anhand der Startzuordnung, der gespeicherten Gleisverbindungen, der Weichenstellungen und der Fahrtrichtung, welcher Zug den Melder erreicht haben kann. Fehlt eine erwartete Meldung, kann noch der vorherige Block in der Tabelle stehen. Prüfe den tatsächlichen Standort und das Protokoll.

## Warum können Block und RailCom-Position voneinander abweichen?

Block zeigt den aktuellen Block laut Verfolgung. Die RailCom-Position zeigt, welche Melder gerade diese DCC-Adresse melden. Im Beispiel ist B1 der letzte bekannte Block von Lok 8. Melder 12 im Abschnitt S6.2 erkennt ihre Adresse bereits. So kannst du die Lok auch zwischen Blöcken erkennen und einen unerwarteten Zug früher bemerken. Melden mehrere Empfänger die Adresse, erscheinen alle. Für Melder ohne bekannten Namen erscheint nur die Nummer. Ein Strich bedeutet, dass gerade keine Adresse gemeldet wird. Der Abschnitt kann trotzdem belegt sein.

## Was bedeutet die Geschwindigkeit unter der RailCom-Position?

In der Tabelle der verfolgten Loks steht unter der RailCom-Position die zuletzt vom Decoder gemeldete Geschwindigkeit in km/h. Der Hub ordnet den Wert über die DCC-Adresse der Lok zu. Die Tabelle zeigt die Werte auch dann an, wenn du die RailCom-Anzeige im LocoPanel ausgeschaltet hast.

![Lok #3 meldete Stillstand (0 km/h), Lok #8 meldete 50 km/h. Aktuelle Werte erscheinen türkis. Der letzte Wert von Lok #5 (22 km/h) wurde nach zehn Sekunden grau. Der Melder hat die Adresse von Lok #12 bestätigt. Da keine Geschwindigkeitsmeldung vorliegt, bleibt die zweite Zeile leer.](images/help-tracking-position.png)

## Wann wird VERIFIED grün?

Verification prüft den RailCom-Melder des Blocks in der Spalte Block. Bei der ersten Anzeige sowie bei Änderungen des Blocks oder der gemeldeten Adressen wartet der Hub zwei Sekunden lang mit PENDING. Eine einzelne passende Adresse ergibt ein grünes VERIFIED, eine einzelne abweichende Adresse ein rotes MISMATCH. UNVERIFIED erscheint, wenn RailCom für den Block nicht eingerichtet ist oder der Melder keine oder mehrere Adressen meldet. DISABLED bedeutet, dass die Verfolgung inaktiv ist. Ein Melder zwischen Blöcken kann allein weder den Block bestätigen noch die Zuordnung ändern.

## Was bedeuten F, R und das Fragezeichen?

F und R in der Spalte Loco zeigen die beiden Ausrichtungen der Lok relativ zum Melder. Beim Wechsel zur Rückwärtsfahrt bleibt die Lok auf dem Gleis gleich ausgerichtet. Daher kann der Buchstabe gleich bleiben. Ein ? bedeutet, dass die Adresse bekannt ist, aber die Ausrichtung fehlt oder die Melder sich widersprechen. Ohne Adressmeldung erscheint kein Symbol. Prüfe Adresse und Ausrichtung unter Debug → RailCom live sensors. Bei D0-Meldungen muss die Richtungserkennung im Hub zum Melder passen.

## Unbekannte RailCom-Daten im Debug-Fenster

Öffne Debug → RailCom für eingehende DYN-Meldungen, die der Hub noch nicht auswertet. Der Reiter zeigt den letzten Wert und die Empfangszeit für bis zu 20 Kombinationen aus Adresse und DYN-Nummer. Diese Meldungen bleiben im LocoPanel ausgeblendet. Für DYN 7 sind 0–100 % gültig. Der Hub verwirft 255 und behält den letzten gültigen Wert.

![Im Beispiel ist #4 die Adresse, 5 die DYN-Nummer und 22 der Rohwert. Am Ende steht die Empfangszeit.](images/railcom-debug.png)

## Wie finde ich die Ursache einer Abweichung?

Der nächste Block ist eine Vorhersage. Die aktiven Melder und Abschnittsteile zeigen die der Lok zugeordneten Rückmeldungen. Der letzte Melder zeigt den jüngsten Treffer. Über Path siehst du die Reihenfolge der letzten Meldungen. Confidence bewertet die Zuordnung unabhängig von RailCom. CERTAIN bezeichnet einen bekannten Block, LIKELY einen passenden Melder auf dem Fahrweg und AMBIGUOUS mehrere mögliche Loks. Vergleiche bei MISMATCH die tatsächliche Lokadresse, die Blockzuordnung und die Meldernummer.

## Was ist reserviert?

Öffne die Aufgabenverwaltung rechts über das Klemmbrett. Die Zahl neben dem Titel zeigt die aktiven Fahrten an. Szergej #12 fährt nach C1, hat aber bisher nur die Freigabe für A1 → B1. Zu einer Fahrwegreservierung (Reservations) gehören hier drei Weichensperren (Locks). SwitchMan listet die Weichen 20, 21 und 25 auf. Die Karte zeigt den aktuellen Block grün und daneben den nächsten Block.

![SR kennzeichnet eine Sequenzfahrt. Der Zug fährt und erwartet als Nächstes S6.2. Daher steht unter Wartend eine 0. Die erste Fahne beendet die Fahrt am nächsten sicheren Block, die zweite am Ende des Durchlaufs.](images/seq-tasks.png)

## Eine Fahrt oder alle Fahrten beenden

Im Kopf der Aufgabenverwaltung beendet Alle stoppen (Stop All) alle aktiven Fahrten und Sequenzen. Alle abbrechen (Abort All) fordert zusätzlich einmal einen Nothalt bei der Zentrale an. Um nur eine Fahrt zu beenden, drücke das Quadrat auf ihrer Karte. Das rote X bricht diese Fahrt ab und fordert einen Nothalt an, der auch die anderen Züge betrifft.

![Bei einem geplanten Halt wird der aktuelle Block orange. Szergej wartet in C1. Die vorgesehene Wartezeit beträgt 10 Sekunden. Unter „Worauf wartet der Zug?“ siehst du den Grund.](images/seq-abort-task.png)

## Dispatcher und SwitchMan

Bei A1 → B1 → C1 zeigt Grün den Plan, leuchtendes Hellgrün den reservierten Teil. Der Dispatcher gibt Abschnitte frei. SwitchMan zeigt Weichennummer, Besitzer und Abschnitt. Prüfe die tatsächliche Belegung gesondert.

![Die simulierte Fahrt führt von A1 über B1 nach C1. Zwei Grüntöne unterscheiden Reservierung und Planung.](images/seq-map.png)

Der pulsierende bernsteinfarbene Rahmen kennzeichnet den nächsten reservierten Zielblock. Die Lok darin ist eine Vorschau. Während der Fahrt blinkt der hellgrüne Pfeil. Gelb bedeutet Stillstand. Bei einer Blockade bleiben daher beide Pfeile gelb. Rot erscheint, wenn die Lok steht und die Fahrt im Fehlerzustand ist.

Wähle ein Beispiel und drücke Weiter oder Abspielen. Beobachte B1 im Beispiel Gemeinsame Weiche. Zuerst ist der Block leer, aber reserviert. Dann steht Bobó darin. Szergej wartet in beiden Fällen. Die letzten Schritte der Blockade zeigen, wie du sie manuell auflösen kannst.

## Achtung · Running bei Fahrstufe null

Prüfe unter Aufgabenverwaltung → Verkehrssteuerung → Worauf wartet der Zug? den angeforderten Abschnitt. Ein Zug über zwei Meldern kann auch nach einem Stopp blockieren. Prüfe den ganzen Zug und die andere Fahrt. Löse Weichensperren nicht auf Verdacht. Prüfe bei gegenseitigem Warten zuerst, welcher Ausweichweg frei ist.

Wann kann eine Blockade entstehen? Bei manuell gestarteten Fahrten ebenso wie im Fahrplanbetrieb können zwei Züge gegenseitig auf den Block des anderen warten. Im Beispiel kann Szergej B1 erst verlassen, wenn Bobó A1 räumt. Bobó braucht dafür aber B1.

Du bist für die Abstimmung des Fahrplans verantwortlich. Der Hub prüft beim Start einer Fahrt den Startblock, simuliert aber nicht alle künftigen Durchläufe. Eine Flow-Aktion, eine langsam umstellende Weiche oder eine frühere Wartezeit kann ändern, welcher Zug im nächsten Durchlauf zuerst B1 erreicht. Teste mehrere Durchläufe und halte einen Ausweichblock wie C1 frei.

## Welche Fahrt soll ich wählen?

Wähle unter Bewegungen den Reiter Stationsrouten für den Pendelverkehr zwischen zwei Bahnhöfen. Unter Sequenziell legst du den genauen Fahrweg fest. Für eine einzelne gespeicherte Fahrt genügt eine Fahrstraße. Lass Pendelbetrieb und Wiederholen ausgeschaltet. Mit Quick Route schickst du einen Zug ohne Speichern zu einem Zielblock. Der bisherige Reiter Standard ist ausgeblendet. Gespeicherte Fahrten und die zugehörigen Fahrplaneinträge bleiben erhalten.

![A1 → B1 → C1 ist eine einzelne Fahrstraße. Der Zug durchfährt B1 und beendet die Fahrt in C1.](images/help-move.png)

## E-STOP · Warum meldet B2 eine Belegung, obwohl Bobó in B1 erwartet wird?

Bobó fährt von A1 in Richtung B1. Der Hub gibt der Weiche #20 den Stellbefehl für die Gerade. Klemmen die Weichenzungen in abzweigender Stellung, kann Bobó nach B2 fahren. Dann meldet der Belegtmelder #1003 in B2 eine Belegung anstelle von #1002 in B1. Im Beispiel erwartet keine Fahrt einen Zug in B2. Dort ist keine Lok zugeordnet und auch das Zugende eines bekannten Zuges erklärt die Meldung nicht. Der Hub fordert deshalb automatisch einen Nothalt an. Probiere zuerst B1 · #1002 ON aus. Setze das Beispiel zurück und wähle dann B2 · #1003 ON.

## Was solltest du vor dem Aufheben des Nothalts prüfen?

Nach dem Bestätigen bleibt der Nothalt aktiv. Prüfe, wo Bobó und alle Wagen stehen und wie die Zungen der Weiche #20 tatsächlich liegen. Steht Bobó auf dem richtigen Gleis, prüfe, ob ein Wagen in B2 zurückgeblieben ist oder ob die Adressen oder Anschlüsse der beiden Melder vertauscht sind. Hebe den Nothalt erst auf, wenn die Ursache behoben ist und die angezeigten Belegungen und Lokpositionen mit der Anlage übereinstimmen.

## Was bedeutet „Warte auf Daten“?

Nach dem Verbindungsaufbau oder einer erneuten Verbindung fehlen der Verkehrssteuerung eventuell noch die Fahrwegreservierungen des Dispatchers oder die Weichensperren von SwitchMan. Ein Strich (—) kennzeichnet jeden unbekannten Wert. Sobald beide Meldungen vorliegen, verschwindet der Hinweis. Bleibt er sichtbar, prüfe die Verbindung zum Hub.

![Hier sind beide Werte noch unbekannt. Eine 0 unter Reservations oder Locks bedeutet, dass der jeweilige Dienst keine Reservierungen bzw. Sperren gemeldet hat. Prüfe die Gleisbelegung separat.](images/taskman-awaiting.png)

## Warum erscheint die Lok auch auf einem gesperrten Gleis?

Lok Nr. 5 steht in D1. Wenn du sie bei der gezeigten Stellung von V2 und V3 in Pfeilrichtung von Hand fährst, gelangt sie in den gesperrten Block A1. Die Gleissperrung verhindert eine automatische Reservierung von A1. Im Handbetrieb musst du den Zug selbst anhalten. Prüfe vor der Abfahrt die tatsächliche Weichenstellung und den Fahrweg. Beim Laden kann der Hub die gespeicherte Weichenstellung wieder anzeigen. Für die Vorhersage berücksichtigt er eine Weiche erst nach einer Rückmeldung oder einem erfolgreichen Stellbefehl. Auch ohne Vorschau kann der Fahrweg gesperrt sein.

![Der rote Block D1 zeigt den Standort von Lok Nr. 5. Die rote Schraffur und zwei rote Halttafeln kennzeichnen die Sperrung von A1. Die Lok im gelb gestrichelten Rahmen ist nur eine Vorschau. A1 ist nicht reserviert.](images/turnout-preview.png)

## Gleissperrung · So sperrst du Block A1

Prüfe vor Beginn der Arbeiten an der Anlage, ob der ganze Zug A1 verlassen hat. Klicke im Betriebsmodus auf das Blockrechteck A1 und dann auf das rote Schloss (Gleis sperren). Ist dem Block noch eine Lok zugeordnet oder ist er für eine Fahrt reserviert, warte, bis er frei ist.

![Das rote Schloss findest du im Blockmenü. Auf dem Bild ist A1 noch frei.](images/closure-menu.png)

## Sperrung bestätigen

Du kannst einen Grund wie „Gleisarbeiten“ eintragen oder das Feld leer lassen. Klicke auf Gleis sperren. Der Hub speichert die Sperrung im Arbeitsbereich. Sie bleibt auch nach einem Neustart bestehen. Automatische und halbautomatische Fahrten dürfen den gesperrten Block nicht nutzen. Im Handbetrieb musst du den Zug selbst anhalten.

![Lehnt der Hub die Sperrung ab, prüfe die Reservierungen und die Melderadresse. Bei Belegtmeldung muss der Melder das Gleis als frei melden. Bei Reedkontakten lässt sich aus der Pause zwischen zwei Impulsen nicht ablesen, ob das Gleis frei ist.](images/closure-close.png)

## Was passiert mit einer laufenden Sequenz?

Während der Sequenz A2 → D1 → A1 sperrst du A1, bevor der Block reserviert ist. Der Zug wartet in D1 und die Sequenz bleibt aktiv. Auf der Karte steht „Warten auf Gleisfreigabe · A1“. Soll der Zug nach der Freigabe stehen bleiben, beende die Sequenz vorher mit der quadratischen Stopptaste.

![D1 ist orange markiert und zeigt den aktuellen Standort. Der Zug wartet auf die Freigabe von A1. Du musst die Sequenz nicht neu starten.](images/closure-wait.png)

## Woran erkennst du ein gesperrtes Gleis?

Die rote Schraffur und die roten Halttafeln an beiden Enden kennzeichnen den gesperrten Block. Zeige mit der Maus auf den Block, um den eingetragenen Grund zu lesen. Spricht der Melder am gesperrten Gleis an, zeigt der Hub eine rote Warnung. Prüfe das Gleis und die Standorte der Züge. Die Warnung allein hält den Zug nicht an.

![Klicke im Betriebsmodus erneut auf A1. Das türkisfarbene offene Schloss öffnet den Bestätigungsdialog. Das Gleis bleibt zunächst gesperrt.](images/closure-menu-open.png)

## Gleissperrung aufheben

Beende die Arbeiten, entferne das Werkzeug und prüfe, ob das Gleis frei ist. Kontrolliere den Blocknamen und den Grund der Sperrung. Klicke dann auf Gleissperrung aufheben. Die wartende Sequenz prüft den Fahrweg erneut. Sind alle Bedingungen erfüllt, kann der Zug automatisch weiterfahren.

![Der Zug kann sofort anfahren. Wenn du noch am Gleis arbeitest, klicke auf Abbrechen.](images/closure-reopen.png)

## Zum Block fahren · Warum ist die Position nicht bestätigt?

„Die Position der Lok ist nicht bestätigt.“ Der Hub kennt den zugeordneten Block, aber die Zugverfolgung ist noch unsicher. Deshalb wurde die Fahrt nicht gestartet. LIKELY kann erscheinen, wenn ein Zwischenmelder den Zug erfasst hat, die erwartete Blockmeldung aber noch fehlt. AMBIGUOUS bedeutet, dass mehrere Loks oder Fahrwege für die Meldung infrage kommen.

![Befindet sich der Zug noch zwischen zwei Blöcken, warte seine Ankunft ab. Prüfe vor dem Zurücksetzen die Standorte aller stehenden Züge.](images/tracking-unconfirmed.png)

## Tracking zurücksetzen · Wann und wie?

Halte alle Züge an und prüfe, dass keine Fahrt läuft oder wartet. Öffne Automatisierung → Verfolgung. Vergleiche unter Verfolgte Lokomotiven jede Blockzuordnung mit dem tatsächlichen Standort der Lok und den Rückmeldungen. Korrigiere falsche Zuordnungen zuerst im Gleisbild. Sind alle Zuordnungen richtig, die Position aber weiterhin unsicher, klicke auf die orangefarbene Schaltfläche Tracking zurücksetzen. Sie ist nur bei aktiver Zugverfolgung verfügbar.

![Bei Lok Nr. 5 stehen D1 und LIKELY. Reset tracking oben rechts wirkt sich auf alle Loks aus. Clear daneben löscht nur das Protokoll.](images/tracking-reset.png)

## Was prüfst du nach dem Zurücksetzen?

Der Hub löscht die bisherigen Zustände und Fahrwege aus der Zugverfolgung und baut sie anhand der vorhandenen Blockzuordnungen neu auf. Er ermittelt die Standorte der Loks dabei nicht neu. Prüfe die Anzeigen AKTIV und GRAPH BEREIT, den richtigen Block und das grüne CERTAIN in der Spalte Confidence. Starte Zum Block fahren dann erneut von Hand. Tritt das Problem wieder auf, prüfe das Tracking-Protokoll, die Reihenfolge der Rückmeldungen und die tatsächlichen Weichenstellungen.

![Lok Nr. 5 steht jetzt mit CERTAIN in D1. UNVERIFIED in der Spalte Verification bezieht sich auf die Identifizierung per RailCom. Auch ohne RailCom kann die Zugverfolgung CERTAIN anzeigen.](images/tracking-certain.png)
