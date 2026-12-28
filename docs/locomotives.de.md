# Locomotives – Loks einrichten

Öffne LOCOS in der Symbolleiste des Layout Panels. Richte die Tasten am Beispiel der Csörgő 2182 ein. Am Beispiel der Szergej siehst du, wie die Zuglänge den Bremsversuch beeinflusst. Ein Klick öffnet das Bild in voller Auflösung.

## Lokliste und Speichern

Wähle links eine Lok oder klicke auf New locomotive. Der blaue Rahmen zeigt, welchen Eintrag du bearbeitest. Deaktiviere Active on layout, um eine Lok in der Liste zu behalten und im Fahrregler auszublenden. Delete entfernt den gewählten Eintrag. Klicke vor dem Schließen auf Save und warte auf die Bestätigung.

![Links die Lokliste, rechts die sieben Reiter, unten Save und Close.](images/dlg-overview.png)

## General · Adresse, Bild und Geschwindigkeit

Name und Select image kennzeichnen die Lok im LocoPanel. Trage unter Address die tatsächliche DCC-Adresse des Decoders ein. Eine Änderung bestimmt, an welche Adresse der Hub Befehle sendet. Die Decoderadresse wird separat programmiert. Mirror spiegelt das Bild nur lokal. Invert DCC command direction vertauscht Vorwärts und Rückwärts bei Befehlen und Rückmeldungen.

![Minimum ist die niedrigste stabile Fahrstufe, Medium der mittlere Wert, Cruising die Fahrstufe für Automatik und Bremsversuche und Maximum die manuelle Obergrenze. Alle Werte sind DCC-Fahrstufen.](images/loco-profile.png)

## Functions · Funktionstasten und Schnellzugriff

Suche die F-Nummer in der Decoderanleitung. Lege in dieser Zeile Name und Symbol fest. Wähle unter Loco Card bis zu fünf Tasten. Momentary wirkt beim Gedrückthalten, On connect aktiviert die Funktion beim Verbinden. Test sendet einen Befehl an die Lok. Oben wählst du Nummern, Symbole, Text oder Symbole mit Text.

![Bei der Csörgő ist F2 das Horn. Prüfe die Belegung für jeden Decoder.](images/loco-keys.png)

## Binding · Funktionen zuordnen und eindeutige Namen vergeben

Eine Zuordnung beschreibt die Aufgabe einer Funktion. Öffne bei der Csörgő den Reiter Functions. Klicke in der Zeile F2 auf die drei Punkte neben Binding. Ist die Rolle bereits vorhanden, wähle Short horn. Für eine neue Rolle klicke auf Add und gib unter Name einen eindeutigen Namen ein. Klicke auf OK und anschließend im Lokfenster auf Save.

![Der blaue Rahmen markiert die Auswahl. Die ID 3 steht für Short horn. Bei der Csörgő betätigt F2 das Horn.](images/dlg-binding.png)

Jeder Name darf in der gemeinsamen Liste nur einmal vorkommen. Der Hub ignoriert Groß- und Kleinschreibung sowie Leerzeichen am Anfang und Ende. Deshalb gelten Short horn und SHORT HORN als identisch. Soll die neue Zeile einen langen Hornstoß auslösen, nenne sie Long horn. Möchtest du die vorhandene Rolle verwenden, lösche die gerade hinzugefügte Zeile und wähle die vorhandene aus.

![Beide betroffenen Felder sind rot. Sobald du den Namenskonflikt behoben hast, wird OK wieder aktiv.](images/dlg-binding-duplicate.png)

Bei einer anderen Lok liegt das kurze Hornsignal vielleicht auf F5. Wähle dort in der Zeile F5 dieselbe Rolle Short horn. Flow und Fahrtereignisse verwenden die ID der Zuordnung. Für zwei kurze Hornstöße wähle dieselbe Rolle in zwei Impulszeilen. Kapitel 17 zeigt, wie du die Pause einstellst.

In älteren Listen behält der erste Eintrag seinen Namen. Bei weiteren gleichnamigen Einträgen ergänzt der Hub die ID, zum Beispiel Short horn #4. Bestehende Zuordnungen bleiben erhalten. Prüfe die Namen und speichere die Liste.

## Advanced settings · Zugabmessungen

Wähle Train type. Gib unter Locomotive length (mm) die Länge der Lok ein und unter Total wagon length (mm) die Gesamtlänge aller Wagen ohne Lok. Für eine 200 mm lange Szergej mit zwei je 80 mm langen Wagen gibst du 200 und 160 ein. Der gesamte Zug ist 360 mm lang. In Richtung des Forward-Pfeils zieht (Pull) oder schiebt (Push) die Lok die Wagen. Die Längenangaben bleiben in beiden Fällen gleich.

![Train clearance margin ist eine separate Reserve. Aktiviere Entire train electrically detectable nur, wenn auch das letzte Fahrzeug zuverlässig eine Belegung auslöst. Sonst können nach OFF noch Wagen im Block stehen.](images/dlg-train.png)

## Mechanical counters · Strecke und Betriebsstunden

Kilometre counter und Operating hours gehören zur einzelnen Lok. Calibrated maximum speed bestimmt die Umrechnung für die km/h-Anzeige. Die Geschwindigkeitseinheit sowie Sichtbarkeit, Größe und Nachkommastellen der Zähler stellst du über das Zahnrad im LocoPanel ein. Last run / stopped at zeigt den zuletzt erfassten Zeitpunkt.

![120 km/h kalibriert die Anzeige. Die DCC-Fahrstufen stellst du unter General ein.](images/loco-values.png)

## Precision Braking · Muss ich den Decoder vor dem Bremsversuch einstellen?

Für den ersten Bremsversuch kannst du die bisherigen Einstellungen meist beibehalten. Eine CV (Configuration Variable) ist eine nummerierte Einstellung im Decoder. Die Nummer bezeichnet die Einstellung, der zugehörige Wert bestimmt das Verhalten der Lok. Beim Bremsversuch misst du, wo die Zugspitze zum Stehen kommt. Aus der eingegebenen Entfernung berechnet der Hub, wie lange er nach der Einfahrmeldung warten soll, bevor er Fahrstufe null sendet. CV3 und CV4 helfen dir, das Verhalten der Lok zu verstehen.

## CV3 – Reicht die Strecke zum Beschleunigen?

CV3 (Acceleration) bestimmt, wie schnell die Lok beschleunigt. Bei einem größeren Wert braucht sie länger, um die Reisegeschwindigkeit zu erreichen, bei einem kleineren erreicht sie diese früher. Beschleunigt die Lok am Melder des Zielblocks noch, kann die Messung irreführend sein. Wähle zuerst eine längere Anlaufstrecke. Verringere CV3 nur, wenn die Lok auch bei anderen Fahrten schneller beschleunigen soll.

## CV4 – Warum rollt die Lok bei Fahrstufe null noch weiter?

CV4 (Deceleration) bestimmt, wie sanft die Lok abbremst. Bei gleicher Ausgangsgeschwindigkeit bremst sie mit einem größeren Wert meist sanfter und braucht mehr Strecke. Bei einem kleineren Wert bremst sie stärker und der Bremsweg wird kürzer. Fährt der Zug über den Haltepunkt hinaus, obwohl der Hub schon bei der Einfahrt in den Block Fahrstufe null sendet, senke die Reisegeschwindigkeit oder verringere CV4. Notiere zuerst den ursprünglichen Wert. Ändere jeweils nur eine Einstellung und wiederhole anschließend den Bremsversuch für jede genutzte Fahrtrichtung.

## Fahrstraße für den Bremsversuch wählen

Der experimentelle Versuch sendet echte Fahrbefehle ohne Fahrstraßenreservierung. Verwende nur ein physisch getrenntes, freies und beaufsichtigtes Testgleis mit erreichbarem Nothalt. Speichere die Lokdaten. Prüfe unter Select Route Start, Zwischenblöcke, Richtung und Rückweg. Der Belegtmelder des Zielblocks dient als Bezugspunkt. Im Reed-Modus ist der Versuch gesperrt.

![Von A1 nach C1 geht es über B1 oder B2. Vergleiche Via und prüfe unter Return die Rückfahrt.](images/dlg-route.png)

## Zwei unterschiedliche Strecken

Der Hub misst die Geschwindigkeit bei jeder Fahrt neu. Gib unter Travel distance die Strecke zwischen der Freimeldung des Startblocks (OFF) und der Belegtmeldung des Zielblocks (ON) ein. In beiden Richtungen muss OFF zuerst eintreffen. Überlappen sich die Belegungen, wähle eine längere Messstrecke. Der Versuch verwendet keine gespeicherte Geschwindigkeitskalibrierung. Gib nach einem Fahrwegwechsel die Messstrecke für den neuen Fahrweg ein.

![Im Beispiel liegen 2110 mm zwischen den Meldungen. Miss nach dem Halt entlang der äußeren roten Pfeile von der Einfahrgrenze bis zur Zugspitze. Miss in C von links und in A von rechts. Gib in beiden Richtungen positive Millimeterwerte ein.](images/dlg-geometry.png)

## Warum ist Start trial gesperrt?

Desired front clearance ist der gewünschte Abstand zwischen Zugspitze und Blockende. Ein 360 mm langer Zug lässt im 400-mm-Block insgesamt 40 mm für beide Enden. Die gewünschten 200 mm vorn passen nicht. Prüfe beide Blöcke. Der Zug muss vor der Einfahrt die Reisegeschwindigkeit erreichen. Bestätige die Trennung nur, wenn die Bedingungen erfüllt sind.

![Die Warnung betrifft den neuen Versuch. Ein früher bestätigtes Profil kann weiterhin sichtbar sein.](images/dlg-trial.png)

## Messen und bestätigen

ARRIVED bedeutet, dass der Zielmelder ausgelöst hat. Warte bis zum Stillstand und gib die gemessene Einfahrtiefe ein. Ein positiver Last error bedeutet, dass der Zug zu weit gefahren ist, ein negativer, dass er zu früh gehalten hat. Miss bei einer Rückfrage erneut. Sperrt der Hub die Eingabe, prüfe den Wert, die Messstrecke und die Reihenfolge der Meldungen. Nach OK kann die Rückfahrt beginnen. OK – Approved übernimmt das Ergebnis und beendet den Versuch. Abort bricht ihn ab.

![Das gespeicherte Profil der Szergej enthält je drei Versuche. Next hold ist die Verzögerung vor Fahrstufe null. Bei Fahrstufe 20 sind es vorwärts 2,881 s und rückwärts 6,960 s.](images/dlg-profile.png)

## Decoder CV · Leseverlauf

Prüfe Lokname und DCC-Adresse. CV8 gibt den Hersteller an, CV7 die Version. Öffne den Leseverlauf (Read history) und markiere den gewünschten Eintrag mit dem Stern. Der Hub speichert die Auswahl unter der Lok-ID. Sie bleibt auch nach einer Adressänderung erhalten. Ein weiterer Klick auf den Stern hebt die Auswahl auf.

![Die markierte PROG-Lesung enthält 7 von 8 Werten (Partial). Über den Pfeil nach unten lädst du die JSON-Datei herunter. Der Papierkorb löscht die gespeicherten Werte und lässt den Decoder unverändert. Beim Löschen des markierten Eintrags entfällt auch die Auswahl als Referenz.](images/dlg-history.png)

## Wie vergleiche ich zwei Auslesevorgänge?

Klicke bei einem anderen Eintrag auf Compare. Stored baseline zeigt die markierten Referenzwerte, Selected reading den gewählten Vergleich und Last read die zuletzt gelesenen Werte. Ein orangefarbener Pfeil ↑ zeigt einen höheren Wert als die Referenz, ein türkisfarbener Pfeil ↓ einen niedrigeren. Ein Strich steht für einen fehlenden Wert. Der Vergleich schreibt keine Werte in den Decoder.

![Bei Szergej sank CV3 von 20 auf 10 und CV5 stieg von 190 auf 200. CV4 blieb bei 15. Für CV2 fehlt der Referenzwert, deshalb steht neben der ausgelesenen 0 kein Pfeil.](images/dlg-compare.png)

## Program decoder · PROG und Bereiche auslesen

Im PROG-Modus darf nur die gewählte Lok auf dem getrennten Programmiergleis stehen. Der Hub prüft vor dem Vorgang die Adresse. Read CV liest einen Wert, Read 10 common CVs zehn häufige Einstellungen. First CV und Last CV legen den Bereich einschließlich beider Grenzen fest. Prüfe die Anzahl auf Read range.

![Der Bereich 1–29 umfasst 29 CVs. Write CV ändert den Decoder.](images/dlg-program.png)

## POM · Hauptgleis und Bit-Editor

POM verwendet die gewählte DCC-Adresse. Zum Lesen muss die Zentrale RailCom-Rückmeldungen unterstützen und RailCom am Decoder aktiviert sein. Ohne Antwort tritt eine Zeitüberschreitung auf. POM-Schreibvorgänge werden nicht automatisch geprüft. Ändere die Lokadresse nicht per POM. Der Pfeil am CV-Namen öffnet die Hilfe. Prüfe vor dem Schreiben die Decoderanleitung.

![Beispieleingabe DEC 20 = HEX 0x14 = BIN 00010100. Die Bits b4 und b2 sind gesetzt. Der Wert wurde nicht in den Decoder geschrieben.](images/dlg-bits.png)

## Statistics · Flottenvergleich

Die vier Werte oben gelten für die gesamte Flotte. Wähle unter Fleet comparison Strecke oder Betriebsstunden. Daily zählt seit dem Serverstart, Total zeigt die Gesamtwerte. Hier ist das Diagramm nach Total km sortiert.

![Bobó liegt mit 549,11 km vor der Szergej mit 540,67 km.](images/dlg-rank.png)

## Einzelne Lok prüfen

Scrolle unter das Diagramm und suche die Lok anhand von Name und Adresse. Die vier Spalten zeigen Sitzungs- und Gesamtwerte nebeneinander. Fleet total umfasst alle aufgeführten Loks, auch inaktive.

![In Zeile #12 stehen 22,4 Betriebsstunden. Alle sechs Loks zusammen haben 62,42 Stunden.](images/dlg-numbers.png)
