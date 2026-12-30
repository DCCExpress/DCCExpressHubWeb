Sequenzfahrt

Die Szergej fährt von A1 über B1 nach C1. Nach 10 Sekunden Aufenthalt geht es über B2 zurück nach A1. Dafür wählst du zwei Fahrstraßen. B1 und B2 liegen auf dem Weg und brauchen keine eigene Zeile. Soll der Zug auf demselben Gleis zurückfahren, gehe direkt zum Abschnitt „Pendelbetrieb einrichten“.

## 1. Welche Neu-Schaltfläche nehme ich?

Öffne rechts Bewegungen → Sequenziell. Die blaue Schaltfläche Neu mit Plus öffnet den Listeneditor. Schon nach einer Fahrstraße kannst du die Sequenz speichern. Das Beispiel für die Liste beginnt bei Schritt 2. Mit der türkisfarbenen Schaltfläche Neu mit Fahrstraßensymbol wählst du die Blöcke im Gleisbild aus. Das folgende Beispiel zeigt die Fahrt C1 → A1 → C1.

![Im englischen Reiter Sequential öffnet die linke Schaltfläche New den Listeneditor, die rechte das Gleisbild.](images/seq-open.png)

## Gleisbild · Startblock wählen

Gib der Fahrt einen Namen und klicke auf den grün umrandeten Block C1. Die 1 kennzeichnet den Start. Die grünen Rahmen zeigen jetzt die von C1 aus wählbaren Ziele. Mit dem Mausrad zoomst du, durch Ziehen verschiebst du die Ansicht. Das Fadenkreuz passt den gesamten Plan ins Fenster ein. Die Gleisfarben im Editor zeigen keine aktuelle Belegung. Prüfe vor dem Start den Hauptgleisplan.

![C1 ist orange und zeigt das aktuelle Ende der Planung. Grün bedeutet, dass der Block wählbar ist. Prüfe die Belegung vor dem Start gesondert.](images/seq-map-start.png)

## Alternative Fahrstraße aus der Liste wählen

Klicke auf A1. Gibt es nur eine Fahrstraße dorthin, fügt der Hub sie direkt hinzu. Bei mehreren Möglichkeiten wird die Liste rechts orange umrandet. Bewege den Mauszeiger über die Zeilen und folge den grünen Pfeilen im Gleisbild. Klicke auf die gewünschte Zeile, um die Fahrstraße zu übernehmen. Mit Zurück kannst du ein anderes Ziel wählen. In beiden Editoren zeigen Vorwärts (FORWARD) und Rückwärts (REVERSE), in welcher Richtung der Zug den Startblock im Gleisplan verlässt. Der Hub bestimmt die Fahrtrichtung der Lok anhand ihrer Ausrichtung. Nach einer Kehrschleife kann die Lok auf einer mit REVERSE gekennzeichneten Fahrstraße weiter vorwärts fahren.

![Bei FORWARD erreicht der Zug A1 von links, bei REVERSE von rechts. Wähle hier FORWARD. Die übernommene Fahrstraße wird blau.](images/seq-map-alternatives.png)

## Ein Block, zwei verschiedene Wartezeiten

Stelle in der Zeile A1 eine feste Wartezeit von 12 Sekunden ein. Klicke erneut auf den Block C1 und wähle für die Rückfahrt FORWARD. An C1 stehen jetzt die Zahlen 1 und 3. Klicke auf die 3 oder in der Liste Reihenfolge auf die dritte Zeile und gib 7 Sekunden ein. Die Wartezeit vor der Abfahrt bleibt unverändert. Auch 0 Sekunden feste Wartezeit bedeuten einen Halt. Wähle für eine Fahrt ohne Halt die Option Durchfahrt, sofern die Fahrstraße es erlaubt.

![Blaue Pfeile zeigen die vollständige Runde. Nur ausdrücklich gewählte Blöcke bekommen Nummern. Zwischenblöcke werden durchfahren.](images/seq-map-visits.png)

## Rückgängig machen, pendeln und speichern

Mit dem Papierkorb auf der letzten Karte, Rückgängig oder Strg+Z entfernst du die letzte Auswahl. Neustart leert den Plan. Für die Rückfahrt ab A1 auf demselben Gleis aktiviere den Pendelbetrieb, statt C1 erneut hinzuzufügen. Bei einer geschlossenen Runde oder einer Pendelfahrt startet die Option Wiederholen einen weiteren Zyklus. Schalte sie aus, um Blöcke anzufügen. Speichern übernimmt den Plan in die gespeicherten Sequenzen. Die Fahrt startest du separat.

## Achtung · Gelbe Dreiecke auf der Fahrstraße

Hier fehlt A1 die Melderzuordnung und der linken Weiche die Ausgangsadresse. Auf der Fahrstraßenkarte steht die Element-ID der Weiche, #228. Der Hub kann sie nicht stellen. Korrigiere vor der Abfahrt die Adressen im Gleisplaneditor und prüfe die Weichenstellung. Wenn die blaue Linie abbricht und der Hub eine unvollständige Darstellung meldet, prüfe auch die Gleisverbindungen und Weichen.

![A1 steht bereits in der Liste, obwohl die Adressfehler noch bestehen. Die Anzeige der Dreiecke wird im Kapitel Gleisplan Schritt für Schritt erklärt.](images/seq-map-warning.png)

## Warum sind Start und die drei Punkte grau?

Die rote Meldung Start gesperrt benennt den betroffenen Abschnitt. Der Hub prüft alle Blöcke und Weichen des gewählten Fahrwegs einschließlich der Zwischenblöcke und der Rückfahrt im Pendelbetrieb. Bei fehlender Melderzuordnung oder Antriebsadresse kannst du den Plan weiter bearbeiten und speichern. Der normale Start, der Start am aktuellen Block und die Anfahrt zum Startblock sind gesperrt.

![Enabled zeigt, dass die Sequenz aktiviert ist. A1 fehlt der Melder und Weiche #228 die Ausgangsadresse. Beide Startoptionen sind gesperrt. Der Stift bleibt verfügbar.](images/seq-start-locked.png)

## Wie gebe ich die Fahrt wieder frei?

Ordne A1 im Gleisplaneditor den richtigen Melder zu, trage die tatsächliche Ausgangsadresse der Weiche ein und speichere den Gleisplan. Ist eine gespeicherte Fahrstraße nicht mehr verfügbar, wähle sie im Sequenzeditor erneut aus. Auch die Anfahrt zum Startblock wird vor der Abfahrt geprüft. Damit endet das Beispiel im Gleisbild. Schritt 2 setzt das Beispiel A1 → C1 → A1 in der Listenansicht fort.

![Nach der Korrektur verschwindet die rote Meldung. Die grüne Starttaste und das blaue Menü mit den drei Punkten sind wieder verfügbar. Die Korrektur allein setzt die Lok nicht in Bewegung.](images/seq-start-fixed.png)

## 2. Listenansicht · Fahrt benennen

Gib A1 → C1 → A1 als Namen ein. Das ist nur die Beschriftung. Die Fahrstraßen wählst du mit Add route. Lass Enabled zum Starten eingeschaltet. Der Hub verwendet die Reisegeschwindigkeit der eingesetzten Lok.

![Die leere Liste erklärt die Richtungsangaben oberhalb von Fahrstraße hinzufügen (Add route).](images/seq-new.png)

## 3. Hinfahrt über B1

Trage A1 unter FROM und C1 unter TO ein. Unter Path stehen in beiden Zeilen dieselben Endpunkte. Vergleiche Block path und klicke in der Zeile A1 → B1 → C1 auf Select. Die andere Fahrstraße führt über B2.

![Unter der Blockfolge helfen die Abschnitte und Weichenstellungen, ähnliche Fahrstraßen zu unterscheiden.](images/seq-pick.png)

## 4. Rückfahrt über B2

Klicke erneut auf Add route. FROM ist auf C1 festgelegt, denn dort endet die Hinfahrt. Gib A1 als Ziel ein und wähle C1 → B2 → A1. Bleibt die Liste leer, lösche den Zielfilter. Fehlt die Verbindung weiterhin, prüfe die gespeicherten Fahrstraßen unter Routes.

![Das orangefarbene REVERSE zeigt die Abfahrtsrichtung der Fahrstraße an. Es gibt der Lok keinen Rückwärtsbefehl.](images/seq-return.png)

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

## Warum fehlt der Regler im Stand?

Auch bei Geschwindigkeit null kann eine Fahrt noch aktiv sein. Automatik und Warten zeigen zusammen einen geplanten Aufenthalt an. Nach Ablauf der Wartezeit startet der Hub den nächsten Abschnitt, sobald der Weg frei ist. Mit Stopp kannst du auch während der Wartezeit die gesamte Fahrt beenden.

![Szergej wartet in C1 für 10 Sekunden. Stop und Abort bleiben verfügbar.](images/loco-wait-cards.png)

## 11. Rückfahrt und Fahrtende

Bei 2/2 ist C1 → B2 → A1 aktiv. Mit der ersten Fahne beendest du die Fahrt am nächsten sicheren Block. Bei Stop kann der Zug zwischen zwei Blöcken stehen bleiben.

![Die erste Fahne rechts neben den drei Punkten beendet die Fahrt am nächsten sicheren Block. Die zweite ist bei dieser Einzelfahrt deaktiviert.](images/seq-back.png)

## Eine Sequenz abbrechen

Stop beendet die gesamte Sequenz. Auch während einer Wartezeit entfallen die übrigen Abschnitte und Wiederholungen. Abbruch fordert zusätzlich E-STOP bei der Zentrale an. Der gespeicherte Plan bleibt in beiden Fällen erhalten.

![Unter Bewegungen fordern die beiden Fahnen ein geplantes Ende an. Das gelbe Quadrat und das rote X brechen die Fahrt sofort ab.](images/seq-abort-route.png)

## 12. Zurück in A1

COMPLETED bedeutet, dass die Fahrt beendet ist. Öffne den Plan mit dem Stift und aktiviere für Wiederholungen Repeat sequence. Dafür muss die letzte Fahrstraße am ersten Startblock enden. Schalte die Wiederholung vor dem Hinzufügen weiterer Zeilen aus.

![Die simulierte Einzelfahrt endete in A1. Der Plan bleibt für die nächste Fahrt gespeichert.](images/seq-complete.png)

## Einmal oder wiederholt?

Teste zuerst einen vollständigen Durchlauf. Bei der Rückkehr muss der ganze Zug in A1 passen. Für die nächste Abfahrt braucht er erneut die Freigabe.

![Bei aktiver Wiederholung ist Add route deaktiviert.](images/seq-repeat.png)

## Welche Fahne wähle ich?

Bei einer Sequenz mit Wiederholung beendet die zweite, gegabelte Fahne die Fahrt nach dem aktuellen Durchlauf. Du findest sie auf der Sequenzkarte, in der Tabelle und im Task-Manager. Klickst du zwischen A1 und C1 darauf, wartet der Zug in C1 noch 10 Sekunden und fährt über B2 nach A1 zurück.

![Die kreisförmigen Pfeile kennzeichnen die Wiederholung. Die zweite Fahne verhindert den nächsten Neustart für diese Fahrt.](images/seq-repeat-running.png)

## Letzter Durchlauf

Bei Letzter Durchlauf endet die Fahrt im Startblock. Im Pendelbetrieb gehört die Rückfahrt zum Durchlauf. Wartet der Zug bereits auf den Neustart, endet die Fahrt dort. Beim nächsten manuellen Start gilt wieder die gespeicherte Wiederholung.

![Die hervorgehobene zweite Fahne und LAST CYCLE bestätigen die Anforderung. Die Rückfahrt läuft noch. Die erste Fahne, Stop und Abort bleiben verfügbar.](images/seq-cycle.png)

## Pendelbetrieb einrichten

Öffne Movements → Sequential, klicke auf New und gib der Fahrt den Namen A1 ↔ C1. Füge mit Add route nur die Hinfahrt A1 → B1 → C1 hinzu. Stelle für A1 eine Wartezeit von 15 Sekunden vor der Abfahrt und für C1 einen Aufenthalt von 10 Sekunden ein. Schalte unten den Pendelbetrieb (Shuttle) ein. Prüfe die Vorschau, lass Wiederholen (Repeat sequence) für die erste Fahrt ausgeschaltet und klicke auf Save.

![Aus einer einzigen Fahrstraße für die Hinfahrt erstellt der Hub die gesamte Pendelfahrt A1 → B1 → C1 → B1 → A1.](images/seq-shuttle-editor.png)

## Probefahrt und Wiederholung

Prüfe, ob die Lok in A1 steht und diesem Block zugeordnet ist. Starte die Fahrt mit dem grünen Dreieck. Ohne Wiederholung fährt der Zug einmal hin und zurück und bleibt in A1 stehen. Öffne nach der erfolgreichen Probefahrt den Plan mit dem violetten Stift, aktiviere Wiederholen, speichere und starte erneut. Klappe die Karte mit dem Pfeil rechts auf.

![SHUTTLE · OUTBOUND kennzeichnet die Hinfahrt. Fahrstraße 1/2 ist grün markiert. Neustart (Restart) in der letzten Zeile zeigt die aktive Wiederholung an.](images/seq-shuttle-outbound.png)

## Halt und Richtungswechsel in C1

Der Zug hält 10 Sekunden in C1. Der Hub wechselt die Fahrtrichtung automatisch. In diesem Beispiel durchfährt der Zug B1 in beiden Richtungen. Für einen Halt in B1 legst du die Hinfahrt in zwei Abschnitten an, von A1 nach B1 und von B1 nach C1. Die Wartezeit in B1 gilt auch für die Rückfahrt.

![Die orange Markierung von C1 und WAITING zeigen den geplanten Halt an. Die Rückfahrt steht noch aus.](images/seq-shuttle-turn.png)

## Rückfahrt und erneute Abfahrt

Der Zug fährt von C1 über B1 nach A1 zurück. Auf der Karte erkennst du die Rückfahrt an SHUTTLE · RETURN und 2/2. Bei aktiver Wiederholung wartet der Zug vor jeder weiteren Pendelfahrt einmal 15 Sekunden in A1. Sobald die Strecke frei ist, fährt er wieder Richtung C1.

![Die grüne Zeile C1 → B1 → A1 zeigt die aktive Rückfahrt. Restart neben Stop kündigt nach dem geplanten Halt in A1 einen weiteren Durchlauf an.](images/seq-shuttle-return.png)

## Wie beende ich die Pendelfahrt in A1?

Klicke auf die zweite, gegabelte Fahne. Das geht schon auf der Hinfahrt. Der Zug beendet die Hin- und Rückfahrt und bleibt in A1 stehen. Wartet er dort bereits auf den Neustart, endet die Fahrt sofort. Die gespeicherte Einstellung Wiederholen bleibt erhalten. Die Schaltfläche Stop bricht die Fahrt sofort ab. Damit entfällt auch die restliche Rückfahrt.

![Letzter Durchlauf (LAST CYCLE) ist während der Rückfahrt sichtbar. Der Hinweis Restart ist verschwunden.](images/seq-shuttle-last.png)

## Warum kann ich die Pendelfahrt nicht speichern?

Für den Pendelbetrieb müssen Start- und Zielblock der Hinfahrt verschieden sein. Falls du die Rückfahrt nach A1 schon eingetragen hast, lasse diese Zeile im Pendelbetrieb weg. Ist Save gesperrt, prüfe unter Routes, ob für jeden Abschnitt genau eine Rückfahrt auf demselben Gleis mit denselben Weichenstellungen vorhanden ist. Möchtest du über B2 zurückfahren, schalte den Pendelbetrieb aus und füge die Rückfahrt wie in Schritt 4 hinzu.

![Der Hub findet keinen eindeutigen Rückweg von C1 über B1 nach A1. Eine Fahrstraße über B2 eignet sich für diese Pendelfahrt nicht.](images/seq-shuttle-missing.png)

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

## Ereignisse · Nur auf der Rückfahrt hupen

Öffne die gespeicherte Fahrt im Listeneditor, auch wenn du sie im Gleisbild geplant hast. Lege A1 → B1 und B1 → C1 als getrennte Abschnitte an. Stelle für B1 die Durchfahrt und für C1 einen Halt ein. Aktiviere den Pendelbetrieb. B1 lässt sich nur mit einem eigenen Eintrag als Ort auswählen.

## Durchfahrt · Vierter Besuch

Füge unter Ereignisse und Aktionen → Durchfahrt eine Funktionsaktion hinzu. Wähle als Ort den vierten Besuch (B1, Rückfahrt). Wähle die Zuordnung für das kurze Horn und einen Impuls von 500 ms. Speichere die Fahrt. Beim zweiten Besuch fährt der Zug lautlos durch B1, beim vierten hupt er ohne anzuhalten. Prüfe nach Änderungen an Strecke oder Halten vor dem Speichern die gewählten Orte.

![Mit 4. B1 · Return ertönt das kurze Horn nur auf der Rückfahrt für 500 ms.](images/guide-events.png)

## Wann laufen die Aktionen ab?

Fahrt gestartet wird einmal nach einer eventuellen Anfahrt zum Startblock ausgelöst. Für Halte gibt es Angekommen. Stelle zum Beispiel in C1 eine Wartezeit von 10 Sekunden ein. Schalte unter Abfahrt vorbereiten den Motorsound ein und füge danach 15 000 ms Verzögerung hinzu. Bei freier Strecke fährt der Zug frühestens nach 25 Sekunden ab. Aktionen unter Direkt vor Abfahrt verlängern diese Zeit. Abgefahren folgt auf den Fahrbefehl.

## Wiederholung und Lokwechsel

Fahrt beendet wird einmal am regulären Ende der gesamten Fahrt ausgelöst. Bei Wiederholung bleibt das Licht zwischen den Runden an, wenn du es erst hier ausschaltest. Prüfe nach Stop oder Abort die noch aktiven Funktionen. Beim Start ermittelt der Hub die Funktionszuordnungen der gewählten Lok. Fehlt eine Zuordnung, warnt er, überspringt die betroffene Aktion und setzt die Fahrt fort. Zuordnungen findest du in Kapitel 13, Ansagen und Zeitabläufe in den Abschnitten 17.23–17.30.

## Eine laufende Sequenz ansehen

Klicke auf das Augensymbol auf der Sequenzkarte. Im Listeneditor zeigt Route & waits die Fahrstraßen und die Wartezeit bei jedem Besuch. Wähle unter Events & actions ein Ereignis aus, um die Reihenfolge und die Dauer der Aktionen zu prüfen. Startet jemand die Sequenz auf einem anderen Gerät, wechselt auch der offene Editor zu Read only. Schließe ihn nach Fahrtende und öffne ihn erneut, um Änderungen vorzunehmen und zu speichern.

![Unter Prepare departure verlängern zwei aufeinanderfolgende Verzögerungen die Wartezeit vor der Abfahrt um insgesamt 5 Sekunden.](images/sequence-view.png)
