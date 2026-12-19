# Der erste Zug

Fahre zuerst mit einer Lok langsam an und halte sie wieder an. Dafür reichen Zentrale und Lok. Für den Automatikbetrieb brauchst du zusätzlich einen Gleisplan, Rückmeldungen und eine bekannte Zugposition.

## 1. Zentrale verbinden

Starte die Desktop-App. Wähle für DCC-EX im Netzwerk TCP und trage IP-Adresse und Port der Zentrale ein. Bei USB wähle Serial und den COM-Port. Wähle für Z21 das Profil Z21 + R-BUS, für LocoNet je nach Schnittstelle TCP oder Serial. Starte den Hub-Server.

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
