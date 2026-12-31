# Locomotives – Loks einrichten

Öffne in der Symbolleiste des Gleisplans die Lok- und Wagenliste. Am Beispiel der Csörgő richtest du Funktionen ein, mit Bobó stellst du einen Zug zusammen. Führe Bremsversuche immer mit der Lok allein durch. Klicke auf ein Bild, um es zu vergrößern.

## Lokliste und Speichern

Wähle links eine Lok oder klicke auf New locomotive. Der blaue Rahmen zeigt, welchen Eintrag du bearbeitest. Deaktiviere Active on layout, um eine Lok in der Liste zu behalten und im Fahrregler auszublenden. Delete entfernt den gewählten Eintrag. Klicke vor dem Schließen auf Save und warte auf die Bestätigung.

![Links die Lokliste, rechts die sieben Reiter, unten Save und Close.](images/dlg-overview.png)

Ziehe die Karte an die gewünschte Stelle. Auf dem Touchscreen verwendest du den gepunkteten Griff links. Am oberen und unteren Listenrand scrollt die Liste automatisch. Lass die Karte im blauen Rahmen los oder brich das Ziehen mit Esc ab. Mit der Tastatur kannst du den Griff fokussieren und die Karte mit den Pfeiltasten nach oben oder unten verschieben. Klicke auf Save, um die Reihenfolge zu speichern.

![Der gestrichelte Rahmen zeigt eine Lücke, die genau so groß ist wie die Karte der M41.](images/loco-reorder.png)

## General · Adresse, Bild und Geschwindigkeit

Name und Select image kennzeichnen die Lok im LocoPanel. Trage unter Address die tatsächliche DCC-Adresse des Decoders ein. Eine Änderung bestimmt, an welche Adresse der Hub Befehle sendet. Die Decoderadresse wird separat programmiert. Mirror spiegelt das Bild nur lokal. Invert DCC command direction vertauscht Vorwärts und Rückwärts bei Befehlen und Rückmeldungen.

![Minimum ist die niedrigste stabile Fahrstufe, Medium der mittlere Wert, Cruising die Fahrstufe für Automatik und Bremsversuche und Maximum die manuelle Obergrenze. Alle Werte sind DCC-Fahrstufen.](images/loco-profile.png)

Neben dem Geschwindigkeitsprofil zeigt CC die Fahrstufenzahl an, die die Zentrale für diese DCC-Adresse meldet. Die Anzeige CV29 verwendet den letzten erfolgreich ausgelesenen und im Verlauf dieser Lok gespeicherten Wert von CV29. Wenn du danach nur andere CVs ausliest, bleibt der Wert erhalten. Beim Öffnen des Editors wird der Decoder nicht ausgelesen.

Im Beispiel oben passen CC: 128 und CV29: 28/128 zusammen. Bit 1 von CV29 unterscheidet 14 Fahrstufen von 28/128 Fahrstufen. Ob die Zentrale 28 oder 128 Fahrstufen verwendet, lässt sich daraus nicht ablesen. Ein graues Fragezeichen bedeutet, dass die Angabe fehlt. DCC-EX meldet zum Beispiel keine Fahrstufenzahl. Der Hub vergleicht die Einstellungen nur, wenn beide bekannt sind.

Bei einem orangefarbenen Warndreieck zeige mit der Maus auf CV29. Prüfe den Zeitpunkt der Auslesung und den tatsächlichen CV-Wert. Lies CV29 nach einem Decoderwechsel oder einer Neuprogrammierung im Reiter Decoder CV erneut aus. Bleibt die Warnung bestehen, prüfe die Fahrstufeneinstellung für diese Adresse an der Zentrale.

![Die Zentrale meldet 128 Fahrstufen. Der ausgelesene Wert 4 in CV29 steht für 14 Fahrstufen.](images/loco-cv29-warning.png)

Unter Allgemein findest du unten die Notizen. Trage dort zum Beispiel den Decodertyp, die Funktionstaste für das Horn oder das Datum der letzten Wartung ein. Das Vergrößerungssymbol öffnet denselben Text in einem größeren Fenster. Fertig, X und Esc führen zum Entwurf zurück. Klicke im Lokeditor auf Speichern. Die Notizen bleiben der Lok auch nach einem Adresswechsel zugeordnet.

![Fertig führt zum Lokeditor zurück. Klicke dort auf Speichern, um die Notizen zu übernehmen.](images/guide-notes.png)

## Functions · Funktionstasten und Schnellzugriff

Suche die F-Nummer in der Decoderanleitung. Lege in dieser Zeile Name und Symbol fest. Wähle unter Loco Card bis zu fünf Tasten. Momentary wirkt beim Gedrückthalten, On connect aktiviert die Funktion beim Verbinden. Test sendet einen Befehl an die Lok. Oben wählst du Nummern, Symbole, Text oder Symbole mit Text.

![Bei der Csörgő ist F2 das Horn. Prüfe die Belegung für jeden Decoder.](images/loco-keys.png)

Über LocoNet per TCP oder serieller Verbindung kannst du F0–F28 schalten. Für F9–F28 muss die Zentrale OPC_IMM_PACKET unterstützen. Der Hub sendet jeweils eine ganze Gruppe (F9–F12, F13–F20 oder F21–F28). Nach dem Verbindungsaufbau kann der erste Befehl andere Funktionen derselben Gruppe ausschalten, deren Zustand noch unbekannt ist. Prüfe die Wirkung an der Lok. Die Tastenanzeige allein bestätigt die Ausführung durch den Decoder nicht.

## Binding · Funktionen zuordnen und eindeutige Namen vergeben

Eine Zuordnung beschreibt die Aufgabe einer Funktion. Öffne bei der Csörgő den Reiter Functions. Klicke in der Zeile F2 auf die drei Punkte neben Binding. Ist die Rolle bereits vorhanden, wähle Short horn. Für eine neue Rolle klicke auf Add und gib unter Name einen eindeutigen Namen ein. Klicke auf OK und anschließend im Lokfenster auf Save.

![Der blaue Rahmen markiert die Auswahl. Die ID 3 steht für Short horn. Bei der Csörgő betätigt F2 das Horn.](images/dlg-binding.png)

Jeder Name darf in der gemeinsamen Liste nur einmal vorkommen. Der Hub ignoriert Groß- und Kleinschreibung sowie Leerzeichen am Anfang und Ende. Deshalb gelten Short horn und SHORT HORN als identisch. Soll die neue Zeile einen langen Hornstoß auslösen, nenne sie Long horn. Möchtest du die vorhandene Rolle verwenden, lösche die gerade hinzugefügte Zeile und wähle die vorhandene aus.

![Beide betroffenen Felder sind rot. Sobald du den Namenskonflikt behoben hast, wird OK wieder aktiv.](images/dlg-binding-duplicate.png)

Bei einer anderen Lok liegt das kurze Hornsignal vielleicht auf F5. Wähle dort in der Zeile F5 dieselbe Rolle Short horn. Flow und Fahrtereignisse verwenden die ID der Zuordnung. Für zwei kurze Hornstöße wähle dieselbe Rolle in zwei Impulszeilen. Kapitel 17 zeigt, wie du die Pause einstellst.

In älteren Listen behält der erste Eintrag seinen Namen. Bei weiteren gleichnamigen Einträgen ergänzt der Hub die ID, zum Beispiel Short horn #4. Bestehende Zuordnungen bleiben erhalten. Prüfe die Namen und speichere die Liste.

## Wagons · Wagen anlegen

Öffne in der Symbolleiste des Gleisplans neben den Loks das Fenster Wagen. Lege jeden vorhandenen Wagen einmal an. Wähle unter Neu (Add) einen neuen Wagen oder eine Vorlage. Mit Tillig 01500 erhältst du zwei weiße Schiebewandwagen Hbis-tt und einen Containertragwagen Sgmmns.

![Bei leerer Liste erscheinen die Vorlagen auch in der Mitte. Wähle Tillig 01500 für die drei Güterwagen.](images/wagon-add.png)

Name und Artikelnummer dürfen gleich sein. Vergib für die beiden weißen Wagen unterschiedliche Wagencodes, etwa TH01 und TH02. TH01 und th01 gelten als derselbe Code. Beim Duplizieren erhält die Kopie einen neuen Code. Ein Klick auf die Überschrift klappt die Gruppe der Reise- oder Güterwagen auf und zu.

Wähle den Wagentyp und miss die Länge über Puffer in Millimetern. Prüfe den Vorgabewert von 118 mm aus der Vorlage 01500 an deinen Wagen. Du kannst einen Wagen ohne Länge speichern und nach dem Eintragen der Länge ankuppeln. Über das Bildsymbol lädst du ein Foto hoch. Das Symbol neben den Notizen öffnet ein größeres Eingabefenster. Klicke im Wagenfenster auf Speichern.

![Nach dem Ankuppeln führt Bobó #18 · Car 1 direkt zum Reiter Zugverband. TH01 steht der Lok am nächsten. Speichere vorher deine Änderungen.](images/wagon-catalog.png)

Im Reiter Statistik erhält jeder angekuppelte Wagen die Fahrzeit und die geschätzte Strecke der fahrenden Lok. Bremsversuche mit der Lok allein zählen nicht mit. Fahren drei Wagen gemeinsam 1 km, steigt die Summe um 3 km. Die Gesamtlänge umfasst auch die abgekuppelten Wagen.

![Die fünf Wagen sind zusammen 778 mm lang. Die Länge von Bobós Zug findest du unter Zugverband.](images/wagon-statistics.png)

## Consist · Zugverband zusammenstellen

Führe den Bremsversuch mit der Lok allein durch. Kupple danach die Wagen an und wähle Bobó im Lokfenster. Stelle im Reiter Zugverband (Consist) den Zugtyp, die Länge der Lok allein und den Sicherheitszuschlag ein. Suche unter Wagen ankuppeln (Couple wagon) nach Name oder Code. Beginne mit dem Wagen direkt an der Lok und füge die weiteren der Reihe nach hinzu.

![SZ01 ist ausgegraut, weil der Wagen zu Szergej gehört. Kupple ihn dort ab und speichere, bevor du die neue Lok auswählst.](images/wagon-couple.png)

Füge TH01, TH02 und TH03 der Reihe nach hinzu. Ziehe eine Zeile am Griff oder benutze die Pfeile. In der ersten Zeile steht immer der Wagen direkt an der Lok. Prüfe die Codes in der Zeichnung. Bobó ist 115 mm lang, die drei Wagen je 118 mm. Bei 469 mm Zuglänge und 30 mm Zuschlag brauchst du mindestens 499 mm nutzbare Blocklänge.

![Bei Pull führt Bobó in Vorwärtsfahrt. TH01 steht in der Liste ganz oben und in der Zeichnung unmittelbar links neben der Lok.](images/dlg-train.png)

Pull und Push beziehen sich auf die Vorwärtsfahrt der Lok. Wähle Push, wenn dabei die Wagen vorausfahren. Beim Richtungswechsel bleiben Einstellung und Reihenfolge gleich. Der Hub wechselt automatisch zwischen Ziehen und Schieben. Aktiviere die elektrische Erkennung des gesamten Zuges nur, wenn beide Zugenden zuverlässig eine Belegtmeldung auslösen. Wird nur die Lok erkannt, verkürzt der Hub ihren verfügbaren Fahrweg um die Länge der vorausfahrenden Wagen. Kapitel 14 erklärt die Berechnung.

![Bei Push fährt TH03 bei Vorwärtsfahrt zuerst ein. Die Gesamtlänge bleibt gleich. Speichere die tatsächliche Zusammenstellung. Beim Wagenwechsel bleibt das freigegebene Lokprofil erhalten.](images/wagon-push.png)

Mit × kuppelst du einen Wagen ab, mit Alle abkuppeln (Uncouple all) alle Wagen. Kupple den Wagen ab und speichere die Lok, bevor du seine Länge änderst oder ihn löschst. Ohne Wagenliste kannst du die Gesamtlänge der Wagen von Hand eingeben. Der erste angekuppelte Wagen ersetzt diesen Wert. Nach dem Abkuppeln des letzten Wagens steht die Wagenlänge auf 0 mm.

## Mechanical counters · Strecke und Betriebsstunden

Kilometre counter und Operating hours gehören zur einzelnen Lok. Calibrated maximum speed bestimmt die Umrechnung für die km/h-Anzeige. Die Geschwindigkeitseinheit sowie Sichtbarkeit, Größe und Nachkommastellen der Zähler stellst du über das Zahnrad im LocoPanel ein. Last run / stopped at zeigt den zuletzt erfassten Zeitpunkt.

![120 km/h kalibriert die Anzeige. Die DCC-Fahrstufen stellst du unter General ein.](images/loco-values.png)

## Precision Braking · Bremsversuch mit der Lok allein

Kupple alle Wagen ab. Lass die gespeicherte Wagenlänge und die Einstellung Pull oder Push unverändert. Der Hub ermittelt das Bremsverhalten der Lok in beiden Richtungen bei der gespeicherten Reisegeschwindigkeit. Kupple die Wagen erst nach Abschluss des Versuchs wieder an.

Fehlt für die Reisegeschwindigkeit ein freigegebenes Bremsprofil, führe einen neuen Versuch durch. Start trial löscht die bisherigen Messwerte der gewählten DCC-Fahrstufe. Ein Wagenwechsel allein erfordert keinen neuen Bremsversuch.

Für den ersten Versuch kannst du die Decodereinstellungen meist beibehalten. Eine CV ist eine nummerierte Einstellung im Decoder. CV3 steuert die Beschleunigung, CV4 die Verzögerung.

## CV3 – Reicht die Strecke zum Beschleunigen?

CV3 (Acceleration) bestimmt, wie schnell die Lok beschleunigt. Je größer der Wert ist, desto mehr Strecke braucht die Lok, um die Reisegeschwindigkeit zu erreichen. Prüfe in beiden Endblöcken, ob die Strecke vom Haltepunkt bis zur Freimeldung des Blocks zum Beschleunigen ausreicht. Wähle bei Platzmangel zuerst einen längeren Startblock. Verringere CV3 nur, wenn die Lok auch bei anderen Fahrten schneller beschleunigen soll.

## CV4 – Warum rollt die Lok bei Fahrstufe null noch weiter?

CV4 (Deceleration) bestimmt, wie sanft die Lok abbremst. Bei gleicher Ausgangsgeschwindigkeit bremst sie mit einem größeren Wert meist sanfter und braucht mehr Strecke. Bei einem kleineren Wert bremst sie stärker und der Bremsweg wird kürzer. Fährt der Zug über den Haltepunkt hinaus, obwohl der Hub schon bei der Einfahrt in den Block Fahrstufe null sendet, senke die Reisegeschwindigkeit oder verringere CV4. Notiere zuerst den ursprünglichen Wert. Ändere jeweils nur eine Einstellung und wiederhole anschließend den Bremsversuch für jede genutzte Fahrtrichtung.

## Wo stelle ich den Maßstab ein?

Stelle den Maßstab der Anlage im Startfenster des Hubs ein. Der Bremsversuch rechnet damit die gemessene Geschwindigkeit um. Bei TT entsprechen 100 mm/s auf der Anlage 43,2 km/h. Gib Entfernungen weiterhin in Millimetern auf der Anlage an. Beim Wechsel des Maßstabs bleiben Bremsprofile und kalibrierte Höchstgeschwindigkeit der Lok erhalten.

## Fahrstraße für den Bremsversuch wählen

Der experimentelle Versuch sendet echte Fahrbefehle ohne Fahrstraßenreservierung. Verwende nur ein physisch getrenntes, freies und beaufsichtigtes Testgleis mit erreichbarem Nothalt. Speichere die Lokdaten. Prüfe unter Select Route Start, Zwischenblöcke, Richtung und Rückweg. Der Belegtmelder des Zielblocks dient als Bezugspunkt. Im Reed-Modus ist der Versuch gesperrt.

![Von A1 nach C1 geht es über B1 oder B2. Vergleiche Via und prüfe unter Return die Rückfahrt.](images/dlg-route.png)

## Zwei unterschiedliche Strecken

Wichtig! Die Lok muss in beiden Richtungen spätestens bei der Freimeldung des Startblocks (OFF) die Reisegeschwindigkeit erreicht haben und sie bis zur Belegtmeldung des Zielblocks (ON) halten. Beschleunigt sie nach OFF noch, fällt die gemessene Durchschnittsgeschwindigkeit zu niedrig aus. Plane vor der Freimeldung mehr Strecke zum Beschleunigen ein.

Der Hub misst die Geschwindigkeit bei jeder Fahrt neu. Gib unter Travel distance die Strecke zwischen der Freimeldung des Startblocks (OFF) und der Belegtmeldung des Zielblocks (ON) ein. In beiden Richtungen muss OFF zuerst eintreffen. Überlappen sich die Belegungen, wähle eine längere Messstrecke. Der Versuch verwendet keine gespeicherte Geschwindigkeitskalibrierung. Gib nach einem Fahrwegwechsel die Messstrecke für den neuen Fahrweg ein.

![Der mittlere Pfeil zeigt die 2110 mm lange Messstrecke zwischen den Meldungen. Folge nach dem Halt den äußeren roten Pfeilen. Miss von der gestrichelten Einfahrgrenze bis zum vorausfahrenden Ende der Lok, in A nach links und in C nach rechts. Gib in beiden Richtungen positive Millimeterwerte ein.](images/dlg-geometry.png)

## Warum ist Start trial gesperrt?

Die Lok muss mit dem gewünschten Abstand vor der Lokspitze in beide Endblöcke passen. Im Bild benötigen die 200 mm lange Lok und 220 mm Abstand zusammen 420 mm. Beide Blöcke sind nur 400 mm lang. Im weiteren Beispiel wählen wir 20 mm Abstand. Der Zielpunkt liegt damit 380 mm hinter der Einfahrgrenze. Der orangefarbene Hinweis allein verhindert den Start des Bremsversuchs nicht.

![Der Hinweis unter Travel distance erinnert daran, dass die Lok bei der Freimeldung (OFF) bereits mit Reisegeschwindigkeit fahren muss. Prüfe alle Warnungen. Setze das Häkchen erst, wenn alle Wagen abgekuppelt sind und die Teststrecke isoliert ist.](images/dlg-trial.png)

## Basismessung, Feinabstimmung und Freigabe

1. Basismessung. Bei der ersten Einfahrt sendet der Hub sofort Fahrstufe null. ARRIVED bedeutet, dass der Melder ausgelöst hat. Warte bis zum Stillstand, miss die Strecke ab der Einfahrgrenze, trage sie ein und drücke OK. Die Lok bleibt stehen. Continue trial startet die Rückfahrt. Für die Gegenrichtung wird eine eigene Basis ermittelt.

2. Feinabstimmung. Bei den nächsten Fahrten sendet der Hub Fahrstufe null mit Verzögerung. Gib die gemessene Strecke ein. Liegt das Ziel bei 380 mm und hält die Lok bei 360 mm, gib 360 ein. Die Anzeige −20 mm bedeutet, dass die Lok zu früh gehalten hat. Ein positiver Wert bedeutet, dass sie über das Ziel hinausgefahren ist. Beide Basiswerte bleiben erhalten.

![Die Basismessung für die Rückwärtsfahrt ergab 125 mm. Bei der Feinabstimmung erreicht die Lok 380 mm und damit genau das Ziel.](images/dlg-solo-fine.png)

3. Schutzhalt. Weicht die Einfahrgeschwindigkeit um mehr als 5 % vom Basiswert der jeweiligen Richtung ab, bremst der Hub sofort. Wähle Skip measurement. Die bisherigen Ergebnisse beider Richtungen bleiben erhalten. Erst Continue trial setzt die Lok wieder in Bewegung.

![Hier beträgt die Geschwindigkeit 51,6 statt 48 mm/s. Bei anhaltender Abweichung kannst du nach dem Überspringen mit Request new baseline eine neue Basismessung anfordern. Der Hub ersetzt die Messwerte dieser Richtung erst beim Speichern der neuen Basis.](images/dlg-solo-guard.png)

4. Freigabe. Für jede Richtung brauchst du eine Basismessung und mindestens einen Halt zur Feinabstimmung. Führe auch die vom Hub angeforderten Kontrollfahrten durch. OK-APPROVED speichert das Profil einschließlich der letzten Messung. Hast du schon OK gedrückt, wähle Finish. Abort verwirft die laufende Messreihe.

![Das freigegebene Beispiel enthält zwei Messungen je Richtung. Next hold zeigt die Wartezeit bis zur Fahrstufe null für das Versuchsziel. Im Automatikbetrieb berechnet der Hub die Wartezeit für den tatsächlichen Zug und Block neu.](images/dlg-profile.png)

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

## Zubehördecoder · DCC-Adresse einstellen

Öffne bei DCC-EX, LocoNet oder Z21 auf der Programmierseite den Reiter DCC-Adresse einstellen. Prüfe, ob andere Geräte auf dieser Adresse unerwartet schalten könnten. Versetze den Zubehördecoder gemäß seiner Anleitung in den Programmiermodus. Gib die Adresse ein und sende mit einer der beiden Richtungstasten einen Schaltbefehl über MAIN. Prüfe die Rückmeldung des Decoders. Damit stellst du die Zubehöradresse ein. Verwende für die Lokadresse das Programmiergleis.
