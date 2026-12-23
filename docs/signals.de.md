# Signalautomatik

Wann wechselt Signal Nr. 5 von Rot auf zwei gelbe Lichter? Zuerst legst du das Signalbild und den Befehl für den Decoder fest. Danach bestimmst du für jedes Gleis die Weichenstellungen und die freien Abschnitte. Wir haben das Beispiel mit simulierten Rückmeldungen getestet. Ein Signalbild allein hält keinen Zug an.

## 1. Signal auswählen oder einfügen

Klicke in der Werkzeugleiste des Layout Panel auf den Stift. Wähle für ein vorhandenes Signal den Pfeil, für ein neues das Pluszeichen. Die Diskette speichert den Gleisplan. SIGNALS schaltet die Signalautomatik für die gesamte Anlage.

![Links stehen Stift, Pfeil und Plus. SIGNALS ON zeigt den Zustand der Automatik.](images/sig-tools.png)

## Neues Signal platzieren

Scrolle unter Railway elements zu Signal, wähle es aus und klicke auf die gewünschte Stelle im Plan. Mit R drehst du das Element. Nach dem Platzieren musst du noch den Ausgang zuordnen und die Bedingungen für den Fahrweg festlegen.

![Signal steht in der Zeile unter Sensor.](images/sig-palette.png)

## Signal Nr. 5 finden

Klicke auf eine freie Stelle im Plan. Aktiviere rechts unter Display die Option Show signal address. So unterscheidest du auch gleich aussehende Signale.

![Show signal address blendet nur die Beschriftung ein oder aus. Die Adressen bleiben gleich.](images/sig-display.png)

## Das Beispiel im Gleisbild

Zoome mit dem Mausrad zu B1 und B2. Klicke auf das untere Signal links von B2. Die 5 ist hier die DCC-Extended-Adresse. Die 2 gehört zum Nachbarsignal.

![Der rote Rahmen markiert die Auswahl. Das Signal selbst zeigt zwei gelbe Lichter.](images/sig-selected.png)

## Zwei Dialoge mit unterschiedlichen Aufgaben

Signal configuration legt fest, wie ein Signalbild aussieht und was die Hardware empfängt. Signal automation bestimmt, wann es erscheint. Richte zuerst den Ausgang ein. Die Karten unter Aspects können auch einen manuellen Befehl auslösen.

![Die Übersicht zeigt Adresse 5, vier Lampen und drei wählbare Signalbilder.](images/sig-properties.png)

## 2. Signal configuration · Aufbau des Signals

Signal Nr. 5 verwendet DCC Extended. Wähle oben das Protokoll, trage die Decoderadresse ein und stelle Physical lamps auf 4. Gemeint sind die Lampenplätze am Signalschirm. Der Hub unterstützt eine bis fünf Lampen. Single lamp display vereinfacht das Symbol im Gleisbild. Lampenzuordnung, Signalbilder und Befehle bleiben erhalten.

![Oben stehen die Einstellungen für das ganze Signal. Jede Tabellenzeile definiert ein Signalbild.](images/sig-ext.png)

## Was ist ein Signalbild?

Ein Signalbild ist ein möglicher Zustand des Signals. Add aspect fügt eine Zeile hinzu. Vergib einen Namen und markiere bei On alle gleichzeitig leuchtenden Lampen. Bei Red leuchtet Lampe 3, bei Green leuchten 1 und 4, bei Yellow 2 und 4. Auf dieser Modellbahnanlage bedeutet Red „Halt“, Green „Fahrt mit der zulässigen Höchstgeschwindigkeit“ und Yellow „Fahrt mit verminderter Geschwindigkeit“, weil der Zug die Weiche im abzweigenden Strang befährt. Das Signalbild allein ändert die Geschwindigkeit des Zuges nicht. Der Papierkorb löscht die ganze Zeile. Mindestens zwei Zeilen bleiben erhalten.

![Gefüllte Kreise leuchten, farbige Ringe bleiben dunkel. Vier Lampen bilden hier drei Signalbilder.](images/sig-rows.png)

## Lampenfarbe und Zustand

Klicke unter Preview auf einen Kreis. Die Farbe gilt für diesen Lampenplatz in allen Zeilen. Ist Lampe 4 gelb und leuchtet nur bei zwei Signalbildern, wähle Gelb einmal und aktiviere On in den beiden Zeilen.

![Der Farbwähler ändert die Darstellung. Die Decoderausgänge ordnest du separat zu.](images/sig-color.png)

## DCC Extended · Eine Adresse, mehrere Codes

Die Spalte Aspect enthält den Code für den Decoder. An Adresse 5 steht hier 0 für Red, 1 für Green und 2 für Yellow. <A 5 2> ruft Signalbild 2 an Adresse 5 auf. Die 2 ist ein Code, keine Lampennummer. Das Feld akzeptiert 0–255. Verwende nur von Zentrale und Decoder unterstützte Codes aus der Tabelle deines Decoders.

![Command preview zeigt die Zuordnung in DCC-EX-Schreibweise. Die Vorschau allein sendet keinen Befehl.](images/sig-extcmd.png)

## DCC · Aufeinanderfolgende Zubehöradressen

Für einen Decoder mit einfachen DCC-Zubehörbefehlen wähle DCC. Start DCC address gibt die erste Adresse an, DCC output addresses die Anzahl (1–16). Zwei Ausgänge ab Adresse 5 belegen 5 und 6. Wähle je Signalbild für beide Spalten R oder G. Prüfe, ob der ganze Adressbereich frei ist.

![Dies ist eine alternative Zuordnung. Im Praxisbeispiel bleibt Signal Nr. 5 auf DCC Extended.](images/sig-dcc.png)

## R und G verstehen

R sendet 0 und G sendet 1. Red verwendet G/R. Adresse 5 erhält also 1 und Adresse 6 erhält 0. Green nutzt R/G und Yellow R/R. Das sind Eingangskombinationen für den Decoder. Ordne sie anhand seiner Anleitung den Signalbildern zu.

![Das kleine a kennzeichnet einen einfachen DCC-Zubehörbefehl. Zwei Adressen ergeben zwei Befehle.](images/sig-dcccmd.png)

## DCC-EX OUTPUT (Vpin) · Direkte Ausgänge

Wähle diese Option, wenn digitale Ausgänge der DCC-EX-Zentrale oder eines angeschlossenen Erweiterungsmoduls das Signal steuern. Prüfe zuerst die Pinbelegung der Zentrale. Modul und VPIN-Bereich müssen dort bereits eingerichtet oder durch die Standardkonfiguration vorhanden sein. Der Hub legt keine Hardwareadressen an. Verwende nur freie, als digitale Ausgänge geeignete VPINs.

![Start Vpin bestimmt den ersten Ausgang. Bei zwei Ausgängen folgt auf die Beispielnummer 164 die 165. Deine Belegung kann abweichen.](images/sig-vpin.png)

## HIGH und LOW · Was bedeutet das Minuszeichen?

<z 164> setzt Ausgang 164 auf HIGH, <z -165> den Ausgang 165 auf LOW. Das kleine z spricht den VPIN direkt an. Eine separate Ausgangs-ID mit großem Z ist dafür nicht nötig. Ob HIGH oder LOW die Lampe einschaltet, hängt von der Schaltung ab. Hier codieren zwei Steuerleitungen drei Zustände. Für einzeln angesteuerte Lampen gib die Anzahl der tatsächlich verdrahteten Ausgänge an.

![Das Minuszeichen steht für LOW. Gib im Adressfeld eine positive Zahl ein.](images/sig-vpincmd.png)

## 3. Manuelle Signalsteuerung · SIGNALS

Wenn du die Signale von Hand stellen möchtest, halte zuerst den Betrieb an und wähle in der Symbolleiste SIGNALS → Disable automation. Bei eingeschalteter Automatik kann der Hub das manuell gewählte Signalbild bei der nächsten Auswertung der Regeln überschreiben. Der Schalter gilt für alle Signale. Beim Abschalten wechseln die Signale nicht unbedingt auf Rot. Prüfe deshalb auch die Signale auf der Anlage.

![Klicke im Handbetrieb auf ein Signal im Gleisbild und wähle das gewünschte Signalbild. Mit SIGNALS → Enable automation schaltest du die Automatik wieder ein.](images/sig-global.png)

## Achtung · Der Blitz sendet einen echten Befehl

Zeige in Signal configuration zuerst auf den Blitz. Prüfe Adresse und Befehl. Test übernimmt die aktuellen Einstellungen für das bearbeitete Signal und sendet den Befehl. Prüfe jedes Signalbild und stelle danach wieder Rot ein. Cancel kann einen bereits gesendeten Befehl nicht zurücknehmen.

![Bei Yellow erscheint <A 5 2>. Speichere nach Apply auch den Gleisplan mit der Diskette, bevor du Regeln erstellst.](images/sig-test.png)

## 4. Signal automation · Reihenfolge der Regeln

Markiere im gespeicherten Gleisplan Signal Nr. 5 und öffne Signal automation. Prüfe den Titel Signal #5. Der Hub prüft die Regeln von oben nach unten. Alle Bedingungen einer Zeile müssen zutreffen. Result der ersten passenden Zeile bestimmt das Signalbild. Trifft keine zu, gilt Default state, hier Red.

![A1, A2 und A3 beschreiben drei alternative Wege für dasselbe Signal. Scrolle für die weiteren Zeilen nach unten.](images/sig-auto.png)

## Erste Regel anlegen

Wir bauen den Weg nach A2 in einem leeren Beispiel auf. Behalte vorhandene Regeln auf deiner Anlage. Wähle Red als Grundstellung und klicke auf Add rule. Bei leerer Liste erscheint eine Warnung. Ohne Regeln nimmt dieses Signal nicht an der Automatik teil. Die Grundstellung allein reicht daher nicht aus.

![Add rule erstellt eine eigene Gruppe von Bedingungen. Add condition ergänzt eine vorhandene Zeile.](images/sig-blank.png)

## Name und Result

Gib unter Name A2 ein. Der Name hilft dir bei der Orientierung, wählt aber keinen Block oder Melder aus. Wähle unter Result den Eintrag Yellow. Die Liste stammt aus Signal configuration. Fehlt ein Signalbild, ergänze es dort und speichere zuerst den Gleisplan.

![Yellow verwendet die beiden gelben Lichter und den zuvor eingestellten Code 2.](images/sig-result.png)

## Art der Bedingung

Eine neue Zeile kann bereits eine Bedingung enthalten. Passe sie an das Beispiel an. Im ersten Feld prüft Turnout eine Weichenstellung und Sensor eine Rückmeldung. In der Mitte wählst du das Element und rechts den geforderten Zustand.

![Wähle für die erste Bedingung von A2 den Typ Turnout.](images/sig-type.png)

## Erste Weiche · Nr. 20–21

Wähle W turnout #20-21 · 3way und die Stellung Straight. Die Dreiwegweiche hat zwei Antriebe. Der Hub zeigt sie als ein auswählbares Element an. Straight bezeichnet den geraden Zweig.

![Die erste Bedingung prüft die gemeinsame Stellung der Antriebe 20 und 21.](images/sig-first.png)

## Zweite Weiche · Nr. 25

Klicke in derselben Zeile auf Add condition. Wähle erneut Turnout, dann Weiche 25 und Thrown. Die Regel prüft die Weichenstellungen. Das Hinzufügen einer Bedingung stellt keine Weiche um.

![Auf Cond 1 kann Cond 3 folgen. Die beiden Antriebe der Dreiwegweiche belegen intern zwei Bedingungen.](images/sig-second.png)

## Drei freie Abschnitte

Ergänze mit Add condition drei Sensor-Bedingungen für 1002, 1004 und 1005. Stelle alle auf Inactive. Melder 1002 überwacht Block A2, die beiden anderen die gemeinsamen Weichenabschnitte. Eine unbekannte Rückmeldung erfüllt die Bedingung nicht. UNKNOWN ist nicht gleich Inactive.

![Active verlangt eine ON-Meldung des Sensors, Inactive eine OFF-Meldung.](images/sig-sensor.png)

## Fertige Regel für A2 prüfen

Lies die Zeile als Satz. Steht die Dreiwegweiche gerade und Weiche 25 auf Abzweig, sind A2 und beide gemeinsamen Abschnitte frei, dann zeige Yellow. Solange nur diese A2-Regel besteht, genügt eine Abweichung für die Grundstellung Red.

![Fünf sichtbare Bedingungen gehören zu einem Ergebnis. Bei fünf einzelnen Regeln könnte schon eine Bedingung genügen.](images/sig-built.png)

## 5. Gesamtbeispiel · Richtung A1

Im gespeicherten Beispiel steht A1 an erster Stelle. Nr. 20–21 muss auf Right und Nr. 25 auf Thrown stehen. Die Melder 1001, 1004 und 1005 müssen alle Inactive melden. Das Ergebnis ist Yellow. Trifft die Regel nicht zu, prüft der Hub A2 und danach A3.

![Right bezieht sich auf den Zweig der Weiche. Im Gleisbild kann das Symbol gedreht sein.](images/sig-a1.png)

## Richtung A3

Für A3 gilt Left an der Dreiwegweiche und Melder 1003 für Block A3. Nr. 25 bleibt auf Thrown. Die Melder 1003, 1004 und 1005 müssen Inactive melden. Alle drei Wege verlangen Yellow. Green ist für den manuellen Test verfügbar, wird hier aber von keiner Regel gewählt.

![Passe Weichenstellungen und Meldeadressen immer an deine tatsächliche Verdrahtung an.](images/sig-a3.png)

## Bedingung oder Regel entfernen

Scrolle bei Bedarf in der Tabelle nach rechts. Der Papierkorb neben einer Bedingung entfernt eine Prüfung, der ganz rechts die gesamte Regel. Prüfe danach die übrigen Bedingungen. Mit weniger Bedingungen kann das Signalbild häufiger erscheinen.

![Die fünf kleinen Papierkörbe gehören zu den Bedingungen, der ganz rechte zur Regel.](images/sig-delete.png)

## Speichern und einschalten

Klicke oben rechts im Automatikdialog auf Save. Warte auf Signal automation saved. Der runde Pfeil lädt gespeicherte Daten neu. Ungespeicherte Änderungen können dabei verloren gehen. Schließe das Fenster und wähle unter SIGNALS die Option Enable automation. Speichern und Einschalten sind getrennte Schritte.

![Die Meldung bestätigt das Speichern der Regeln. Prüfe die echten Lampen gesondert.](images/sig-saved.png)

## Signalprobe · B1 (#2) und B2 (#5)

Weiche #25 verbindet in Stellung Closed B1 und in Stellung Thrown B2 mit den A-Blöcken. Die Liste zeigt die Regeln der gewählten Ausfahrseite. Zurücksetzen entfernt die Loks, gibt alle Abschnitte frei und stellt B1 → A2 wieder her. Trifft keine Regel zu, gilt der eingestellte Standardbegriff. In dieser Demo zeigen beide Signale in diesem Fall Rot (Halt).

## 6. Fahrweg nach A2 prüfen

Halte auf der Anlage den Verkehr an. Die Weichen müssen frei und unverriegelt sein. Wähle im Betriebsmodus Straight für Nr. 20–21 und Thrown für Nr. 25. Prüfe die tatsächlichen Weichenstellungen.

![In diesem Beispiel führt die mittlere Option Straight nach A2.](images/sig-turn.png)

## Freier Fahrweg · Zwei gelbe Lichter

Die Melder 1002, 1004 und 1005 meldeten OFF. Beide Weichenstellungen passten. Der Hub wählte Yellow und die simulierte Zentrale empfing <A 5 2>.

![Beobachte das untere Signal direkt vor B2.](images/sig-clear.png)

## Belegter Abschnitt · Zurück auf Rot

Im Simulator wechselte nur Melder 1004 auf ON. Alle drei Regeln verlangen hier einen freien Abschnitt. Keine traf mehr zu, also sendete der Hub die Grundstellung <A 5 0>. Nach OFF bei unveränderten Weichen empfing die Zentrale erneut <A 5 2>. Täusche im laufenden Betrieb keine Rückmeldungen vor.

![Links ist der belegte Abschnitt rot markiert. Am unteren Signal rechts leuchtet nur noch Rot.](images/sig-occupied.png)

## Fehlersuche · Gleisbild und Signal weichen ab

Halte den Verkehr an. Scheitert auch der manuelle Test, prüfe Protokoll, Adresse, Code, Ausgangsreihenfolge und Decoder. Scheitert nur die Automatik, prüfe SIGNALS, gespeicherte Bedingungen und Regelreihenfolge. Warte nach dem Einschalten auf aktuelle Rückmeldungen. Bleibt alles rot, prüfe zuerst die gemeinsamen Melder 1004 und 1005. Speichere nach Änderungen an Adresse oder Protokoll den Gleisplan und prüfe die Regeln erneut.

## Flow Editor

Unter Automation → Flows können Ereignisse Aktionen wie eine Durchsage auslösen. Siehe Locomotives → Binding für Lokfunktionen. Eine eigene Flow-Anleitung folgt.
