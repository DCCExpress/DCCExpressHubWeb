# Blöcke und Halten

Ein Block ist ein benannter Gleisabschnitt, dem der Hub einen Zug zuordnet. Am Beispiel B1 richten wir die erste Fahrt ein. Bei der Präzisionsbremsung kannst du Configure überspringen. Den Haltepunkt wählst du unter Stopping position.

## 1. Block auswählen

Klicke im Bearbeitungsmodus auf das graue Rechteck. Erscheint rechts Label, hast du die Beschriftung markiert. Klicke auf das andere Ende des Rechtecks. Die richtige Auswahl heißt Track Block.

![Der rote Rahmen markiert B1. Der Zug darunter steht in B2.](images/blk-pick.png)

## Name, Länge und Meldeadresse

Vergib einen eindeutigen Namen. Trage unter Length die nutzbare Länge in Millimetern ein. Sensor address ist die Adresse des Blockmelders. Der Name B1, die Länge von 400 mm, Melder 1006 und die DCC-Adresse der Lok sind vier verschiedene Angaben. Verwende RailCom bei passender Rückmeldehardware. Es nutzt dieselbe Meldeadresse und ersetzt die Belegtmeldung nicht.

![400 und 1006 gehören zu dieser Anlage. Miss deinen Block aus und prüfe die Meldeadresse.](images/blk-base.png)

## Block type und Station

Block type beschreibt die Aufgabe des Gleises. Normal bezeichnet ein Durchfahrgleis, Terminal station einen Endbahnhof und Staging einen Schattenbahnhof. Station gruppiert Gleise desselben Bahnhofs. Fahrtziel und Bremsmodus bestimmen den Halt. Der Typ allein plant keinen Halt in B1 ein. Speichere den Gleisplan mit Strg+S. Öffne über die drei Punkte neben Station die Liste, lege einen Bahnhof an oder wähle ihn aus und speichere. Wähle für B1 und B2 dieselbe Zeile, um sie zu gruppieren. Das Beispiel Station-to-Station in Kapitel 17 zeigt die gesamte Einrichtung.

![Auch ein Durchfahrgleis wie B1 kann Fahrtziel sein.](images/blk-type.png)

## 2. Welche Einstellungen brauchst du?

Öffne rechts über das Zahnrad Settings. Automation detection mode gilt für die ganze Anlage. Wähle Occupancy für durchgehende Belegtmeldung. Aktiviere zusätzlich Precision braking für eingelernte Bremsungen oder lass es für die klassische Zeitsteuerung aus. Für Magnetkontakte wähle Reed / Point. Wechsle den Modus bei ruhendem Betrieb.

![Die Präzisionsbremsung ist aktiv. Schalte sie aus, bevor du Reed / Point wählst.](images/blk-settings.png)

## 3. Präzisionsbremsung · Brauche ich Configure?

Nein. Auf A1 → B1 überwacht der Hub das Freiwerden von A1 und die Belegtmeldung von B1 über die jeweiligen Blockmelder. Die Meldung bei Einfahrt in B1 startet die Bremszeitberechnung. Für diese Fahrt bleiben die eigenen Bedingungen für Arrival, Arrived und Leave sowie alle drei Verzögerungen aus Configure unberücksichtigt. Sie bleiben für den klassischen Betrieb gespeichert. Die Sicherung der Weichen und übrigen Abschnitte bleibt aktiv.

![Configure unter Advanced settings öffnet weiterhin die klassischen Bedingungen. Den Haltepunkt änderst du mit der Schaltfläche darüber.](images/blk-extra.png)

## Automatischer Halt am Blockende

Auch Stopping position ist optional. Ohne gespeicherten Haltepunkt gilt Automatic · block end. Der gesamte Block muss überwacht sein. In den 400 mm langen B1 fährt ein 360 mm langer Zug mit insgesamt 10 mm eingestellter Reserve. Der Hub verlangt mindestens 5 mm je Ende. Automatisch liegt die Zugspitze 5 mm vor dem Ausgang, das Zugende 35 mm hinter dem Eingang.

![Der grüne Balken zeigt die Zuglänge, Orange den Zielpunkt. Die Fahrzeugbilder sind nicht maßstäblich.](images/blk-auto.png)

## Stopping position · Zug mittig halten

Wähle unter Preview train den Zug für die Vorschau. Die gespeicherte Regel gilt für alle Züge in diesem Block in der jeweiligen Richtung. Forward und Reverse lassen sich getrennt einstellen. Center train verteilt die übrigen 40 mm gleichmäßig. Für die Gegenrichtung kann der automatische Halt bestehen bleiben.

![Vorwärts bleiben je 20 mm. Rückwärts liegt der Ausgang links. Beachte den Pfeil und die Beschriftungen Entry und Exit.](images/blk-middle.png)

## Zugspitze oder Zugende ausrichten

Miss bei Train front vom Ausgang zurück bis zur Zugspitze. Miss bei Train rear vom Eingang bis zum Zugende. So lässt sich die Spitze an einem Signal oder das Ende an einem Grenzzeichen ausrichten. Hier sind 5–35 mm möglich, weil von 40 mm mindestens 5 mm am anderen Ende bleiben müssen. Prüfe beide Richtungen auch mit dem längsten Zug vor dem Speichern.

![Oben hält die Spitze 20 mm vor dem Ausgang, unten das Zugende 10 mm hinter dem Eingang. Bei geschobenen Zügen kann ein Wagen vorn sein.](images/blk-offset.png)

## Vor der ersten Fahrt

Starte CHECK. Miss Startblock, Zwischenblöcke und Zielblock aus. Lok, Wagen und die gesamte Reserve müssen hineinpassen. Bestätige eine Bremsmessung für die Fahrtrichtung bei der eingestellten Reisegeschwindigkeit. Der Zug sollte diese bereits bei der Einfahrt erreicht haben. Ab der Einfahrt berechnet der Hub, wann er Fahrstufe null sendet. Danach bremst der Decoder noch ab. Die Zeichnung zeigt das Ziel. Miss beim ersten Versuch den tatsächlichen Haltepunkt nach.

## 4. Herkömmliches Halten mit Belegtmeldern

Occupancy erwartet eine durchgehende Belegtmeldung. Schalte für den ersten Test Precision braking aus, lasse eigene Bedingungen leer und ordne jedem Block einen eigenen Melder zu. ON im Zielblock meldet die Ankunft. Zum Freimelden muss der zuvor belegte Startblock auf OFF wechseln.

![Sensor OFF delay filtert kurze Aussetzer. Hier muss OFF zur Freigabe 250 ms anliegen. ON gilt sofort.](images/blk-classic.png)

## Wo finde ich Configure?

Öffne die Blockeigenschaften. Bei ausgeschalteter Präzisionsbremsung findest du Configure unter Block events. Hier legst du fest, welche Melderzustände der Hub abwartet und um wie viel er die einzelnen Ereignisse verzögert. Auf einer einfachen Anlage reichen anfangs die Standardwerte.

![Die 6 zählt vier Bedingungen und zwei eingestellte Verzögerungen für beide Richtungen zusammen.](images/blk-normal.png)

## Arrival und Arrived · Annäherung oder Ankunft?

Bei A1 → B1 bezeichnet Arrival in B1 die Annäherung. Bleibt die Liste leer, kann der Hub die Annäherung auf dem letzten Abschnitt auch ohne zusätzlichen Melder melden. Arrived bestätigt die Ankunft. Im Modus Occupancy muss der eigene Melder von B1 aktiv sein. Alle zusätzlichen Bedingungen müssen gleichzeitig erfüllt sein. Ein unbekannter Zustand gilt nicht als OFF.

![Forward · B1 wartet auf #1005 OFF und gleichzeitig #1006 ON. Die Skizze zeigt die Umgebung. Die Bedingungen stehen in der Liste.](images/blk-config.png)

## Reverse und Leave · Welchen Block bearbeitest du?

Forward und Reverse beziehen sich auf die Gleisrichtung. Am Ziel zählt die Einfahrtrichtung, am Start die Ausfahrtrichtung. Bei A1 → B1 steuert Leave in A1 die Ausfahrtmeldung. Leave in B1 gilt erst bei einer Fahrt aus B1. Eine Verzögerung bei Leave kann auch den Abschluss des Abschnitts verzögern.

![Reverse · B1 erwartet nun #1006 ON und #1022 OFF. Kopieren überschreibt die Gegenrichtung, ohne die Melder zu vertauschen. Prüfe danach die Adressen.](images/blk-reverse.png)

## Melder hinzufügen

Wähle beim Ereignis Add sensor, dann die Adresse und ON oder OFF. Fordere OFF auf einem Nachbarabschnitt nur, wenn dieser frei wird, während der Zielblock noch belegt ist. Steht der Zug auf beiden Abschnitten, wartet der Hub möglicherweise weiter auf die Ankunft.

![Prüfe die tatsächliche Rückmeldung, bevor du die Adresse auswählst. Über den Papierkorb entfernst du eine überflüssige Zeile.](images/blk-sensors.png)

## Verzögerung bei Arrived · Wie weit fährt der Zug noch?

Bei einem geplanten Halt wartet der Hub nach Erfüllung der Arrived-Bedingungen die eingestellte Zeit ab, bevor er das Ereignis verarbeitet und den Haltebefehl sendet. 2000 ms entsprechen zwei Sekunden. Bei 50 mm/s fährt der Zug in dieser Zeit etwa 100 mm weiter. Dazu kommt der Bremsweg. Beginne mit 0 ms. Die Wartezeit nach der Ankunft stellst du im Stationsauftrag oder in der Fahrsequenz ein.

![2000 ms sind nur ein Beispiel. Die Verzögerung bei Arrival gilt für die Annäherung.](images/blk-delay.png)

## Warum hält der Zug immer noch verspätet?

Setze nach dem Löschen der Bedingungen die Verzögerung bei Arrived für beide Richtungen separat auf null. Klicke auf Save. Fährt der Zug nur in einer Richtung zu weit, prüfe zuerst den entsprechenden Reiter.

![Die Liste unter Arrived ist leer, aber die 2000 ms gelten weiterhin.](images/blk-default.png)

## 5. Reed / Point · Ein Impuls bei der Durchfahrt

Schalte Precision braking aus und wähle Reed / Point. Ordne die Lok dem Startblock zu. Jeder folgende Block einschließlich der Zwischenblöcke braucht einen eigenen Punktmelder. Der Hub kann einen neuen ON-Impuls im erwarteten Block auch nach der Vorbeifahrt des Magneten erkennen. OFF bedeutet nur, dass der Magnet den Kontakt verlassen hat. Das Zugende kann noch im Block sein.

![Der Reedkontakt erfasst den Magneten. Berücksichtige den Abstand vom Magneten zur Zugspitze und den Bremsweg.](images/blk-reed.png)

## Reedkontakt und Configure · Was gilt weiterhin?

Lasse beim ersten Test die Bedingungen leer und setze die Verzögerungen auf null. Im Reedbetrieb wartet der Hub bei erwarteter Ankunft nicht auf die eigene Melderliste unter Arrived. Die Verzögerung bei Arrived gilt weiterhin. Melderbedingungen und Verzögerung bei Leave entfallen. Arrival bleibt ein separates Annäherungsereignis. Der Hub verfolgt den Zug anhand der Zuordnung und des erwarteten Fahrwegs.

![Prüfe beide Richtungen, besonders nach dem Wechsel von Occupancy.](images/blk-zero.png)

## Erster Test · A1 → B1

Teste mit einem Zug auf freier Strecke. Prüfe zunächst bei einer manuellen Fahrt die Reihenfolge der Rückmeldungen. Starte dann Quick Route nach B1. Wartet der Hub, prüfe in Traffic control, welche Meldung fehlt. Kontrolliere nach einem Nothalt durch einen unerwarteten Reedimpuls die tatsächliche Zugposition, den erwarteten Block, die Adresse und die Weichen. Ersetze eine fehlende Meldung nicht per Mausklick. Löse den Nothalt erst, wenn die Ursache geklärt ist.

## 6. Flow Editor · Woher kommt das Ereignis?

Der eigene Melder von B1 ist #1006. Beim Einschalten empfängt der Hub #1006 ON. Bei manueller Fahrt kann die Zugverfolgung die Lok daraufhin im Gleisbild nach B1 versetzen. Zugereignisse sendet nur eine vom Hub gesteuerte Fahrt wie Quick Route oder eine Fahrsequenz. Configure legt fest, wann die Fahrt eine Bedingung als erfüllt wertet. Ein Meldereintrag allein startet keinen Flow.

## Sensor-Ereignis oder Zugereignis?

Soll der Ton auch bei manueller Fahrt auf #1006 ON reagieren, verbinde Sensor-Ereignis → Audio abspielen. Für die bestätigte Ankunft eines nach B1 geleiteten Zuges verbinde Zugereignis → Audio abspielen, wähle arrived und filtere nach Block B1. Das funktioniert auch bei leeren Listen in Configure. Beide Zweige können bei derselben Fahrt auslösen. Verwende für dieselbe Durchsage nur einen davon. Speichere und aktiviere die Flow-Seite.

## Wozu dienen die beiden anderen Eingänge?

Lok-Ereignis reagiert auf Änderungen von Geschwindigkeit, Richtung oder Funktionen einer Lokadresse. Block-Ereignis reagiert auf Änderungen des gespeicherten Blockzustands, etwa eine neue Lokzuordnung. Für die Ankunft einer bestimmten Lok filtere beim Zugereignis nach Block und Lokadresse.

## „Zug fährt ein“ · Durchsage vor B1

Öffne im herkömmlichen Modus Occupancy für B1 den Dialog Configure. Trage für die Einfahrtrichtung unter Arrival einen Melder vor B1 ein, etwa #1005 ON. Beginne mit 0 ms Verzögerung. Verbinde im Flow Editor Zugereignis → Audio abspielen (Play Audio). Wähle als Ereignistyp arrival und als Block B1, dann die Audiodatei der Durchsage. Die Bedingung prüft den aktuellen Zustand. Ist #1005 bereits aktiv, kann die Durchsage sofort beginnen. Für die bestätigte Ankunft im Block wähle arrived. Der Zug kann dann noch rollen.

## Herkömmlicher Occupancy-Modus · „Der Zug hat den Bahnhof verlassen“ · A1 → B1

Wähle für die Ausfahrt beim Zugereignis den Startblock A1 und leave. Verbinde Audio abspielen mit einer anderen Aufnahme. Bei herkömmlicher Belegtmeldung wartet der Hub mit leerer Leave-Liste auf die Freimeldung des zuvor belegten Blocks A1. Eigene Bedingungen und eine Verzögerung können den Zeitpunkt ändern. Nimmt nur die Lok Strom auf, kann der letzte Wagen noch in A1 stehen.

## Occupancy · Was passiert ohne eigene Bedingungen?

Bei A1 → B1 kann der Hub auf dem letzten Zufahrtssegment arrival für B1 senden. Fehlt ein solches Segment, meldet approach die Annäherung. Du kannst beide im selben Zugereignis auswählen. Die Meldung kann mit der Einfahrt zusammenfallen. Für arrived muss der eigene Melder von B1 ON melden. Für leave muss der zuvor belegte Block A1 frei werden. Die Reihenfolge hängt von Gleisverlauf und Zuglänge ab.

## Präzisionsbremsung · Bleiben Zugereignisse aktiv?

Ja. Die Fahrt verwendet die obigen Standardbedingungen. Eigene Melderlisten und Verzögerungen aus Configure ändern hier auch den Zeitpunkt der Zugereignisse nicht. Für eine Durchsage gezielt bei #1005 ON vor B1 wähle Sensor-Ereignis. Das Ereignis arrived für B1 bestätigt die Einfahrt. Der Zug kann noch bremsen.

## Reed / Point · Welche Durchsagen sind zu erwarten?

Verwende für die Ankunft arrived mit Blockfilter B1. Der Hub erkennt den erwarteten Impuls und berücksichtigt weiterhin die Verzögerung bei Arrived. Die Überwachung der Zwischensegmente entfällt, daher kann die Vorankündigung in der Grundeinstellung ausbleiben. Eine eigene Arrival-Bedingung kann arrival auslösen, wenn sie bei der Prüfung erfüllt ist. Verwende für kurze Impulse direkt das Sensor-Ereignis. Wiederholte ON-Meldungen können die Ansage erneut starten.

## Reed / Point · Ausfahrt aus A1

Im Reedbetrieb entfällt leave für Block A1. Verwende afterLeave mit Filter A1 für die logische Ausfahrt am Ende der Etappe. Ein Segment kann weiterhin leave melden, daher ist der Blockfilter wichtig. Weder afterLeave noch OFF am Reedkontakt bestätigt, dass der letzte Wagen A1 verlassen hat.
