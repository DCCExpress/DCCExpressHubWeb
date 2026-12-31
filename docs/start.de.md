# Der erste Zug

Fahre zuerst mit einer Lok langsam an und halte sie wieder an. Dafür reichen Zentrale und Lok. Für den Automatikbetrieb brauchst du zusätzlich einen Gleisplan, Rückmeldungen und eine bekannte Zugposition.

## 1. Zentrale verbinden

Wähle im Startfenster unter Digitalzentrale das Modell und den Anschluss. Gib im Netzwerk die IP-Adresse der Zentrale ein. DCC-EX nutzt meist TCP 2560, die Roco Z21 und die weiße z21 nutzen UDP 21105. Wähle bei USB den passenden seriellen Port. Unter Android stehen nur Netzwerkverbindungen zur Auswahl.

![Das Beispiel zeigt eine YaMoRC YD7010 im LAN und die Baugröße TT. Ersetze 192.0.2.81 durch die Adresse deiner Zentrale.](images/station-scale.png)

## Ein Maßstab für die ganze Anlage

Wähle im Startfenster unter Maßstab die Baugröße deiner Anlage und starte den Hub. Voreingestellt ist H0 (1:87). Für TT wählst du 1:120, für N 1:160. Die Einstellung gilt für alle Loks auf der Anlage und alle verbundenen Browser.

## YaMoRC YD7010 · LAN

Wechsle für Messwerte von LocoNet TCP zum Profil YaMoRC YD7010 · LocoNet TCP + Z21. Behalte IP-Adresse und LocoNet-Port (meist 1234) bei. Der Hub fragt die Messwerte automatisch über Z21 UDP 21105 an derselben IP-Adresse ab. Steuerung und Rückmeldung laufen weiter über LocoNet.

![Öffne rechts im Gleisbild den Reiter mit dem Zahnrad. Oben auf der Karte steht die Zentrale. Die Gleisspannung beträgt 16,9 V, die Versorgungsspannung 18,1 V.](images/station-info.png)

## Was zeigt der Blitz in der Statusleiste?

Gleisspannung, Gesamtstrom am Hauptgleis und Temperatur beziehen sich auf die Zentrale. Bewege den Mauszeiger über den Blitz, um auch die Versorgungsspannung zu sehen. Der Hub zeigt den von der YD7010 gemeldeten Hauptgleisstrom an. In unserem Test meldete die Zentrale auch während der Fahrt zeitweise 0 mA. Aus diesem Wert lässt sich weder der Stromverbrauch einer einzelnen Lok ablesen noch feststellen, ob das Gleis spannungsfrei ist. Bleiben aktuelle Messwerte einige Sekunden aus, verschwindet die Anzeige. Die LocoNet-Steuerung kann weiterlaufen.

![Die 9 mA gelten für den Hauptgleisausgang. Der Verbrauch einer einzelnen Lok lässt sich daraus nicht ablesen.](images/station-bar.png)

## Achtung · Beide Verbindungen prüfen

WS Online bestätigt nur die Verbindung zwischen Browser und Hub. Prüfe den Zustand der Zentrale gesondert. Kontrolliere IP-Adresse und Port. Bei USB schließe andere Programme, die den seriellen Port verwenden.

## 2. Lok anlegen · General

Klicke oben im Layout Panel auf LOCOS und dann links auf New locomotive. Gib im Reiter General den Namen (Name) und die aktuelle DCC-Adresse des Decoders (Address) ein. Setze das Häkchen bei Active on layout und klicke auf Save.

![Die Csörgő 2182 hat im Beispiel die Adresse 10. Gib die Adresse deiner eigenen Lok ein. Die übrigen Reiter folgen später.](images/dlg-overview.png)

## 3. Lok im LocoPanel auswählen

Schließe Locomotives mit Close. Wähle im linken Fahrregler die gerade gespeicherte Lok anhand von Name und Adresse aus.

![Prüfe auch die Adresse. Die Csörgő hat hier Adresse 10.](images/loco-choose.png)

## 4. Erste Probefahrt

Beginne mit stehender Lok auf einem freien geraden Gleis. Prüfe, dass keine Automatikfahrt läuft, der Regler auf null steht und Emergency erreichbar ist. Schalte bei Bedarf mit POWER den Fahrstrom ein. Wähle die Richtung, erhöhe langsam die Geschwindigkeit und drücke Stop. Warte bis zum Stillstand.

## Achtung · Wenn die falsche Lok anfährt

Nutze bei Gefahr Emergency. Prüfe vor dem nächsten Start, ob Decoderadressen doppelt vergeben sind. Bei falscher Richtung prüfe Handsteuerung und Gleisausrichtung getrennt.

## 5. Probiere eine Weiche aus

In der nächsten Übung stellst du die Weiche von A1 zuerst nach B1 und dann nach B2. Quick Route folgt später, wenn Blöcke und Rückmeldung funktionieren.
