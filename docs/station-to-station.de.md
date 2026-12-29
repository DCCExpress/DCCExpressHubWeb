# Station-to-Station – Stationsrouten

Ein Auftrag führt die zugewiesene Lok zwischen zwei Bahnhöfen hin und zurück. Der Zug kann von jedem Gleis (Block) des Startbahnhofs abfahren, von dem aus ein gültiger Fahrweg zum Zielbahnhof führt. Dort wählt der Hub eines der freien und erreichbaren Gleise aus. Während Szergej #12 automatisch zwischen Central und Riverside pendelt, kannst du einen anderen Zug von Hand fahren. Prüfe in der Zugverfolgung, ob der Hub deinen Zug im richtigen Block anzeigt. Erkennt der Hub vor der Abfahrt, dass dein Zug B2 belegt, kann Szergej in Junction auf B1 halten, sofern das Gleis frei und erreichbar ist. Ist kein Fahrweg bis zum nächsten Halt frei, wartet der automatische Zug. Sobald ein Fahrweg frei wird, kann er selbstständig weiterfahren. Bei manueller Fahrt musst du vor belegten oder für einen anderen Zug reservierten Abschnitten selbst anhalten. Ein unerwartetes Signal eines Reedkontakts kann während einer automatischen Fahrt einen Nothalt auslösen.

![Die Züge begegnen sich in Junction. Szergej #12 wartet auf B1 in Richtung Riverside, TRAXX #13 auf B2 in Richtung Central. Die Pfeile zeigen die jeweilige Fahrtrichtung.](images/station-shuttle-layout.png)

## 1. Die Gleise A, B und C nach Bahnhöfen gruppieren

Auf der Beispielanlage hat jeder Bahnhof zwei Gleise. Ordne A1 und A2 dem Bahnhof Central zu, B1 und B2 dem Bahnhof Junction und C1 und C2 dem Bahnhof Riverside. Der Buchstabe steht für den Bahnhof, die Zahl für das Gleis. Der Hub gruppiert die Blöcke anhand des Feldes Station. Wähle deshalb für jeden Block den Bahnhof einzeln aus.

![Die drei Punkte öffnen die gemeinsame Bahnhofsliste der Anlage.](images/station-shuttle-field.png)

## 2. Für alle Blöcke eines Bahnhofs denselben Eintrag auswählen

Markiere im Bearbeitungsmodus A1 und öffne über die drei Punkte neben Station die Bahnhofsliste. Lege mit Add station jeden der drei Bahnhöfe einmal an. Wähle Central und klicke auf Save. Wähle bei A2 denselben Eintrag Central. Ordne ebenso B1 und B2 dem Bahnhof Junction zu und C1 und C2 dem Bahnhof Riverside. Bestätige jede Zuordnung mit Save und speichere zum Schluss die Anlage mit Strg+S.

![Der blaue Rahmen zeigt, dass du auch für B2 den Bahnhof Junction ausgewählt hast. No station → Save hebt nur die Zuordnung dieses Blocks auf. Der Papierkorb löscht den Bahnhof auf der gesamten Anlage.](images/station-shuttle-stations.png)

## 3. Beide Fahrtrichtungen prüfen

In jeder Richtung muss ein durchgehender Fahrweg über die vorgeschriebenen VIA-Punkte ohne Richtungswechsel unterwegs möglich sein. Prüfe zum Beispiel A1 → B1 → C1 für die Hinfahrt und C1 → B2 → A2 für die Rückfahrt. Der Zug kann im Ausgangsbahnhof auf einem anderen Gleis ankommen. Fehlt ein Ziel oder ein VIA-Punkt in der Auswahl, prüfe Gleisverbindungen, Blockmelder, Weichenadressen und die Reihenfolge der VIA-Punkte in beiden Richtungen. Muss der Zug unterwegs zurücksetzen, verwende eine sequenzielle Fahrt mit zwei Abschnitten und einem Halt dazwischen.

## 4. Den Auftrag Regional Express anlegen

Öffne Bewegungen → Stationsrouten → Neu. Gib Regional Express ein, wähle Szergej #12, Central als Startbahnhof und Riverside als Zielbahnhof. Schalte Aktiviert und Wiederholen ein. Wähle Auto. Stelle unter Station waits für Central eine zufällige Wartezeit von 10–30 s und für Riverside eine feste Wartezeit von 20 s ein.

![Im vollständigen Beispiel ist Junction ein VIA-Bahnhof. Die Rückfahrt übernimmt die Einstellungen der Hinfahrt in umgekehrter Reihenfolge.](images/station-shuttle-editor.png)

## 5. Den Zwischenhalt einrichten

Klicke unter Outbound auf Add waypoint. Wähle Station, Junction und Fixed wait mit 15 s. Lass unter Return die Option Mirror outbound VIA points and waits in reverse order eingeschaltet. Schalte sie aus, um für die Rückfahrt eigene VIA-Punkte und Wartezeiten einzutragen. Bei Pass through fährt der Zug ohne planmäßigen Halt durch. Eine feste Wartezeit von 0 s erzwingt einen Halt ohne Mindestaufenthalt.

## 6. Wie wählt der Hub ein Gleis?

Station erlaubt jedes geeignete Gleis. Block → B1 schreibt B1 vor, auch wenn B2 frei ist. Auto wählt den befahrbaren Weg mit den geringsten Kosten anhand der Blockwechsel und der erforderlichen Weichenstellungen. Zufall lost zuerst ein freies Gleis am nächsten Halt aus und wählt dann passende Gleise an den VIA-Bahnhöfen auf dem Weg dorthin. Jedes geeignete Gleis zählt pro Auslosung nur einmal. Über den folgenden Abschnitt entscheidet der Hub nach dem Halt.

## 7. Speichern und starten

Klicke auf Save. Das Routensymbol zeigt eine Vorschau ohne Gleisreservierung. Klicke im Betriebsmodus auf A1 und ordne Szergej #12 zu, wenn die Lok dort steht. Prüfe ACTIVE und GRAPH READY unter Automation → Tracking. Die grüne Starttaste startet den Auftrag direkt mit der zugewiesenen Lok. Die Lok muss stehen, an einem der beiden Endbahnhöfe eindeutig erkannt sein und darf keinen anderen aktiven Auftrag haben. Pro Lok ist nur ein aktivierter Stationsauftrag möglich. Weise älteren Aufträgen bei Bedarf zuerst eine Lok zu.

![Prüfe vor dem Start Name, Lok und beide VIA-Zeilen. Hier hält der Zug in beiden Richtungen 15 s in Junction.](images/station-shuttle-start.png)

## 8. Ein vollständiger Umlauf

Vor der ersten Abfahrt aus A1 entfällt die Wartezeit von 10–30 s. Der Zug hält 15 s in Junction und vor der Rückfahrt 20 s in Riverside. In Junction hält er erneut 15 s. Zurück in Central wartet er nur vor einem weiteren Umlauf 10–30 s. Ohne Wiederholen endet der Auftrag nach einer Hin- und Rückfahrt. Steht die Lok beim Start in C1, beginnt und endet der Umlauf in Riverside.

## Warum wartet der Zug? 1. Die Wartezeit läuft

Der Countdown zeigt die verbleibende Zeit. Hier sind von den 15 Sekunden in B1 noch 8 Sekunden übrig. Der Zug wartet auch dann, wenn C1 schon frei ist. Anschließend prüft der Hub den nächsten Abschnitt. Bleibt die Strecke belegt, beginnt die Wartezeit nicht von vorn.

![Die Karte zeigt WAITING und eine Restzeit von 8 Sekunden in B1.](images/station-shuttle-dwell.png)

## Warum wartet der Zug? 2. Die Strecke bis zum nächsten Halt ist belegt

Sind B1 und B2 belegt, wartet der Zug in A1. Ist in Junction ein Halt vorgesehen und der Weg nach B1 frei, darf er auch bei belegtem C1 und C2 abfahren. Nach 15 s wartet er in B1, bis ein Fahrweg zu einem der beiden Gleise in Riverside frei ist. Wird C2 zuerst frei, kann der Zug dort einfahren, während C1 noch belegt ist. Bei einer Durchfahrt durch Junction muss der Fahrweg bis Riverside schon vor der Abfahrt aus A1 frei sein.

![Unter TaskMan → Why waiting? steht jetzt, dass der Zug auf freie Fahrt bis zum nächsten Halt wartet. Der Countdown ist abgelaufen.](images/station-shuttle-task.png)

## Warum wartet der Zug? 3. Die Fahrfreigabe fehlt

Ein freies Zielgleis allein genügt nicht. Prüfe die Zwischenblöcke, die Sicherheitsmelder, die Reservierungen im Dispatcher und die Weichensperren im SwitchMan. Ein anderer Zug kann die Einfahrt noch belegen. Sobald der gesicherte Fahrweg frei ist, die Weichen gestellt werden können und der Dispatcher die Fahrt freigibt, kann der Zug automatisch weiterfahren. Die Prüfung bis zum nächsten Halt reserviert nicht die gesamte Strecke auf einmal. Wie der Hub die Reihenfolge festlegt, wenn mehrere Züge auf denselben Fahrweg warten, erfährst du in Abschnitt 17.22.

## Warum startet der Zug nicht? 4. Fehlende Rückmeldung oder Fehler

Ist die Starttaste gesperrt oder erscheint ERROR, prüfe Gleisstrom, Nothalt, Lokadresse, erkannten Block und Melderzustände. Eine unbekannte Belegung gilt nicht als frei. Beachte auch Fehler zu Fahrweg und Präzisionsbremsung. Wurde der Auftrag beendet, behebe die Ursache, prüfe den tatsächlichen Standort und die Startbedingungen und starte den Auftrag erneut.

## Fahrt beenden oder abbrechen

Die erste Flagge beendet die Fahrt am nächsten sicheren Block. Bei Wiederholung lässt die zweite, gegabelte Flagge den aktuellen Umlauf zu Ende fahren. Der Zug kehrt zum Startbahnhof zurück, eventuell auf ein anderes Gleis, und startet nicht erneut. Stop beendet den Auftrag auch während einer Wartezeit. Abort fordert zusätzlich einen Nothalt an.

![LAST CYCLE kennzeichnet den letzten Umlauf. Die grüne Zeile zeigt die aktuelle Fahrtrichtung.](images/station-shuttle-run.png)

## Achtung · Wann entsteht ein Deadlock?

Zwei Züge stehen in A1 und C1. Beide müssen in B1 halten, dem einzigen zulässigen VIA-Gleis. Angenommen, C2 bleibt belegt. Sobald der erste Zug B1 erreicht, kann er nur nach C1 weiterfahren. Der zweite steht in C1 und wartet auf B1. Keiner kann das vom anderen benötigte Gleis freigeben. Längere Wartezeiten helfen hier nicht. Der Hub löst diesen Deadlock nicht automatisch auf.

## Gleiswahl pro Zug – dasselbe Gleis in beiden Richtungen

Beende und deaktiviere für das zweite Beispiel Regional Express. Lege Eastbound für Szergej #12 von Central nach Riverside mit B1 als festem VIA-Block an. Klicke zum Klonen auf die überlappenden Quadrate. Nenne die Kopie Westbound, wähle TRAXX #13, vertausche die Endbahnhöfe und setze den VIA-Block auf B2. Lass bei beiden Aufträgen die Spiegelung aktiv, stelle 15 s Aufenthalt ein und schalte Wiederholen aus. Teste beide Aufträge zunächst einzeln.

![Zwei Aufträge, zwei Lokomotiven und getrennte Kreuzungsgleise. Weise dem Klon eine eigene Lok zu.](images/station-shuttle-crossing.png)

## Vor der Zugkreuzung prüfen

Jeder Zug muss vollständig auf sein Gleis passen und die gemeinsamen Weichen freihalten. Prüfe Einfahrt und Ausfahrt in beiden Richtungen. Müssen beide Züge denselben eingleisigen Abschnitt benutzen, staffle die Abfahrten oder warte, bis ein Zug ihn geräumt hat. Zwei Gleise oder die Einstellung Zufall allein garantieren keinen störungsfreien Ablauf.

## Wenn beide Züge bereits aufeinander warten

Prüfe im TaskMan Standort, benötigten Block und Reservierungen beider Züge. Beende zuerst die betroffenen Aufträge, da ein wartender Zug bei freiem Fahrweg selbsttätig anfahren kann. Prüfe die tatsächlichen Positionen und räume dann ein Gleis mit einer beaufsichtigten Fahrt über einen sicheren Weg. Melde einen belegten Block niemals von Hand als frei. Vor dem Neustart muss die Zugverfolgung jede Lok wieder an einem Endbahnhof erkennen.

## Gleiswahl nach Richtung – hin über B1, zurück über B2

Falls du die Gleiswahl pro Zug ausprobiert hast, beende und deaktiviere zuerst Eastbound und Westbound. Aktiviere Regional Express wieder. Wähle im Auftrag Regional Express unter Outbound den VIA-Punkt Block → B1. Schalte unter Return die Spiegelung aus und füge über Add waypoint den Punkt Block → B2 hinzu. Stelle in beiden Zeilen Fixed wait auf 15 s. Von Central aus fährt der Zug auf B1 ein, von Riverside aus auf B2.

![Beide VIA-Zeilen lassen sich getrennt bearbeiten. Auch bei der Gleiswahl Auto ist der jeweils angegebene Block verbindlich.](images/station-shuttle-direction.png)

## Welches Gleis bekommt der Gegenzug?

Klone den Auftrag und wähle eine andere Lok. Bleibt die Reihenfolge der Bahnhöfe gleich, übernimm auch die VIA-Zeilen unverändert. Eine Lok in Riverside beginnt mit Return und fährt auf B2 ein. Wählst du im zweiten Auftrag Riverside als Start und Central als Ziel, stelle unter Outbound B2 und unter Return B1 ein. So nutzen die Züge bei beiden Begegnungen getrennte Gleise.

## Wann sollten beide Züge im Kreuzungsbahnhof halten?

Angenommen, die Züge stehen in A1 und C1 und auch A2 und C2 sind belegt. Bei einer Durchfahrt durch Junction müsste jeder Zug auf die Abfahrt des anderen warten. Plane für den einen Zug einen Halt auf B1 und für den anderen einen Halt auf B2 ein. Auch Fixed wait mit 0 s zählt als Halt. Für die Abfahrt genügt dann eine freie Strecke bis zum eigenen VIA-Gleis. Nach Ablauf von 15 s kann der Gegenzug noch unterwegs oder die Ausfahrt noch gesperrt sein.

## Auch mit verspäteter Abfahrt testen

Lass Repeat beim ersten gemeinsamen Versuch ausgeschaltet. Starte beim nächsten Versuch einen Zug später. Prüfe, ob auch der letzte Wagen die Einfahrweiche freigibt und beide Züge ausfahren können. Wartet ein Zug, sieh für beide Aufträge unter TaskMan → Why waiting? nach. Schalte Repeat erst nach einer erfolgreichen Hin- und Rückfahrt ein. Getrennte Gleise senken das Risiko einer gegenseitigen Blockade. Gemeinsam genutzte Weichen und eingleisige Abschnitte können die Weiterfahrt weiterhin verhindern.

## Welcher wartende Zug fährt zuerst ab?

Brauchen zwei Pendelzüge bis zum nächsten Halt denselben Block, dieselbe Weiche oder denselben Streckenabschnitt, hat unter den abfahrbereiten Zügen derjenige Vorrang, der schon länger wartet. An Endbahnhöfen und VIA-Halten reiht sich ein Zug nach Ablauf der vorgesehenen Wartezeit ein. Nehmen wir an, Szergej wartet in A1 bereits auf B1, als die 15 Sekunden Aufenthalt der TRAXX in A2 enden. Wird B1 frei, fährt Szergej zuerst, sofern sein Fahrweg frei ist. Blockiert ein anderer Zug noch seine Zufahrt, kann die TRAXX abfahren. Szergej behält seinen Platz. Sobald der Dispatcher den ersten Abschnitt für einen Zug reserviert, verlässt dieser die Warteschlange. Beim nächsten Halt reiht sich der Zug erneut ein. Auf unabhängigen Fahrwegen können Züge gleichzeitig abfahren. Auto und Zufall bestimmen die Gleiswahl.

## Ereignisse und Aktionen · 1. Lok vorbereiten

Beim Regional Express bleibt das Licht während der ganzen Fahrt an. In Riverside verstummt der Motor. Vor der Rückfahrt läuft er wieder an, dann folgen Durchsage und kurzer Pfiff. Weise in der Funktionsliste der Lok über die drei Punkte unter Binding die Rollen zu. Im Beispiel gilt Lights = F0, Engine sound = F1 und Short horn = F2. Maßgeblich ist die Belegung deines Decoders. Fehlt der neuen Lok etwa die Zuordnung für Short horn, markiert der Editor die Zeile. Die Rolle bleibt beim Speichern erhalten. Beim Start meldet der Hub die fehlenden IDs einmal. Der Pfiff entfällt, die anschließende Wartezeit und die übrigen Aktionen bleiben erhalten. Ergänze die Zuordnung vor der nächsten Fahrt in der Funktionsliste der Lok. Ist Short horn sowohl F2 als auch F5 zugeordnet, schaltet der Hub keine der beiden Funktionen. Auch bei einer nicht unterstützten Funktionsnummer warnt er und überspringt nur die betroffene Aktion. In der gemeinsamen Liste ist jeder Name eindeutig. In einem Ereignis kannst du dieselbe Zuordnung mehrfach verwenden. Für zwei Pfiffe ordne Short horn einer einzigen Funktion zu und füge auf demselben Ereignisreiter zwei Impulszeilen hinzu. Trage in der ersten Zeile unter Danach warten zum Beispiel 300 ms für die Pause ein.

## 2. Licht und Motorgeräusch einschalten

Öffne Regional Express und wähle Ereignisse und Aktionen → Fahrt gestartet. Klicke zweimal auf Aktion hinzufügen. Stelle beide Zeilen auf Ein. Wähle zuerst Lights, dann Engine sound. Trage in der zweiten Zeile bei Danach warten 15000 ein. Diese Schritte laufen auch bei mehreren Umläufen nur einmal ab.

![Die Zeilen laufen von oben nach unten ab. Ziehe am gepunkteten Griff oder nutze die Pfeile. Die Zahlen auf den Reitern zeigen das fertige Beispiel.](images/station-shuttle-startfn.png)

## 3. Motorgeräusch nur in Riverside ausschalten

Füge unter Angekommen eine Zeile hinzu. Wähle als Ort Riverside, als Funktion Engine sound und als Aktion Aus. Der Zug hält, schaltet das Motorgeräusch aus und wartet dann 20 Sekunden. Beim 15-sekündigen Halt in Junction läuft der Motor weiter.

![Jedes Mal würde auch die Zwischenhalte einschließen.](images/station-shuttle-arrival.png)

## 4. Motor starten und Durchsage abspielen

Wähle unter Abfahrt vorbereiten in beiden Zeilen Riverside. Schalte Engine sound ein und stelle Danach warten auf 15000 ms. Klicke auf Audio abspielen und wähle über das Ordnersymbol eine eigene Datei aus dem Hub-Speicher. Aktiviere Auf Audioende warten und trage bei Danach warten 1000 ms ein.

![Die Vorbereitung beginnt erst nach Ablauf der Haltezeit und mit reservierter Fahrstraße bis zum nächsten Halt. Bei belegter Strecke wartet auch die Durchsage.](images/station-shuttle-prepare.png)

## 5. Kurz vor der Abfahrt pfeifen

Wähle unter Direkt vor Abfahrt die Einstellungen Jedes Mal, Short horn und Impuls. Stelle Impuls auf 500 ms und Danach warten auf 0 ms. Nach einer halben Sekunde schaltet der Hub das Horn aus und prüft erneut die Abfahrtsbedingungen. Für eine reine Pause füge zwischen zwei Zeilen eine Verzögerung ein.

![Das Horn ertönt auch bei der Abfahrt in Junction. Wähle Riverside, wenn es nur vor der Rückfahrt ertönen soll.](images/station-shuttle-horn.png)

## 6. Aktionen während der Fahrt auswählen

Abgefahren läuft nach dem Abfahrtsbefehl. VIA-Durchfahrt gilt nur für Wegpunkte, die der Zug ohne Halt durchfährt. In diesem Beispiel hält er in Junction, daher gilt Angekommen. Wähle zum Testen unter Strecke und Wartezeiten die Durchfahrt. Auch eine feste Wartezeit von 0 Sekunden bedeutet einen Halt. Eine Verzögerung während der Fahrt verschiebt die nächste Aktion, während der Zug weiterfährt.

## 7. Funktionen am Fahrtende ausschalten

Stelle unter Fahrt beendet zuerst Engine sound und dann Lights auf Aus. Speichere die Aufgabe. Starte in Central und klicke auf der ersten Hinfahrt auf die blaue Flagge. Der Zug kehrt nach Central zurück und beide Funktionen gehen aus. Bei Wiederholung bleibt das Licht zwischen den Umläufen an. Stop und Abort brechen die Fahrt ab und überspringen die Abschlussaktionen.

![Angekommen gilt bei jedem gewählten Halt. Fahrt beendet läuft einmal beim regulären Abschluss der gesamten Aufgabe.](images/station-shuttle-endfn.png)

## 8. Zeitablauf und Ton prüfen

Bei einer viersekündigen Durchsage dauert der Halt in Riverside mindestens 40,5 Sekunden. Zu 20 Sekunden Halt kommen 15 Sekunden Motorstart, 4 Sekunden Durchsage, 1 Sekunde Pause und eine halbe Sekunde Horn hinzu. Eine belegte Strecke verlängert die Wartezeit. Prüfe den Wartegrund im Taskmanager. Die Wiedergabetaste startet eine lokale Vorschau. Klicke für die automatische Wiedergabe auf dem gewünschten Gerät auf den Lautsprecher unten in der Statusleiste des Gleisplans. Grün kennzeichnet den aktiven Player. Lass den Tab geöffnet. Ist kein Player aktiv, zeigt der Hub eine Warnung an, überspringt den Ton und setzt die Fahrt nach der eingestellten Wartezeit fort. Fehlt die gewählte Datei, zeigt die Warnung ihren Namen an. Beim nächsten Abspielversuch prüft der Hub erneut, ob die Datei vorhanden ist.

## Eine laufende Pendelfahrt ansehen

Klicke auf das Augensymbol, das auf der Aufgabenkarte den Stift ersetzt. Das geht auch beim Warten und während die Fahrt beendet wird. Unter Route & waits kannst du die Wartezeiten beider Bahnhöfe und die VIA-Punkte für Hin- und Rückfahrt vergleichen. Unter Events & actions siehst du die Ereignisse. Bei Read only kannst du nichts ändern oder speichern. Close schließt nur das Fenster. Zum Bearbeiten öffnest du die Einstellungen nach Fahrtende erneut mit dem Stift.

![Für Coast shuttle sind an beiden Bahnhöfen jeweils 3 Sekunden Wartezeit eingestellt. Die Fahrt läuft während der Ansicht weiter.](images/station-view.png)
