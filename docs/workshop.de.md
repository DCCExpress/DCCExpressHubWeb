# Gleisplan Schritt für Schritt

Beginne mit zwei Blöcken und dem Gleis dazwischen. Ein Block ist ein benannter Abschnitt, in dem der Hub einen Zug verfolgen oder anhalten kann. Ein Bahnhof kann mehrere Blöcke umfassen.

## Sicherung anlegen

Exportiere den vorhandenen Arbeitsbereich zuerst als ZIP. Der Pfeil nach unten exportiert, der Pfeil nach oben importiert eine ZIP-Datei. Die Diskette speichert den Plan auf dem Server. Der Kreispfeil lädt ihn neu. Speichere vorher deine Änderungen.

![Von links folgen Bearbeiten, Auswählen, Hinzufügen, Löschmodus und Ansicht einpassen. Ganz rechts schaltest du die Seitenleisten um.](images/help-toolbar.png)

## A1 und B1 verbinden

Drücke E zum Bearbeiten. Setze unter + → Railway elements zwei Block-Elemente und nenne sie A1 und B1. Verbinde die Enden der Straight-Elemente. Setze auf der gesamten Anlage genau ein Direction-Element für die Bezugsrichtung und Track end am Stumpfgleis. Markiere ein Gleisstück und drehe es mit R.

![Crossing ist eine Gleiskreuzung, Level crossing ein Bahnübergang. Beide ersetzen keine Weiche.](images/help-picker.png)

## Blockeigenschaften

Wähle einen eindeutigen Namen. Trage unter Length die nutzbare Länge in Millimetern ein, unter Sensor address die Rückmeldeadresse. Bahnhofsname und DCC-Lokadresse sind eigene Angaben. Speichere mit Strg+S und prüfe CHECK.

![C2 ist auf dieser Anlage 400 mm lang und hat die Rückmeldeadresse 1019.](images/help-block.png)

## Ebenen und Fehlersuche

Klicke in eine freie Fläche. Prüfe die Zuordnung mit Show block names und Show occupancy address. Show segments zeigt die Gleisabschnitte. Vergrößere unterbrochene Verbindungen. Gebäude, Beschriftungen, City-Economy-Karten und Raster lassen sich getrennt ausblenden, ohne sie zu löschen.

## Wo schalte ich die Warnungen ein und aus?

Klicke auf eine freie Stelle im Gleisbild. Unter Anlagensichtbarkeit (Layout visibility) findest du direkt unter Raster anzeigen die hervorgehobene Option Warnungen anzeigen (Show layout warnings). Sie ist anfangs aktiv. Der Browser merkt sich deine Auswahl. Beim Ausschalten verschwinden die Dreiecke im Gleisbild und im Sequenzeditor. CHECK und die Warntexte zu den Fahrstraßen bleiben aktiv.

![Die Zeile mit dem gelben Dreieck schaltet alle Warnsymbole gemeinsam um. Blocknamen und Adressen lassen sich getrennt einblenden.](images/help-layers.png)

## Was bedeutet das gelbe Dreieck?

Bewege den Mauszeiger über das Dreieck und wähle das betreffende Element im Gleisplaneditor aus. Prüfe bei einer Weiche die fehlende Antriebsadresse, bei einem Signal oder Bahnübergang die Ausgangsadresse. Ein einzelner Melder braucht eine gültige Eingangsadresse. Weise einem normalen Gleisstück nur dann eine Melderadresse zu, wenn ein Belegtmelder es überwacht.

![Unten sind Block A1, die Weiche und der runde Melder markiert. Oben betrifft die Warnung das Signal. Block B1 hat eine gültige Melderzuordnung.](images/help-warnings.png)

## Wie behebe ich den Fehler in A1?

Öffne CHECK. Im Beispiel fehlt bei A1 die Belegtmelderadresse. Trage in den Blockeigenschaften die Adresse des Gleisstücks oder Melders ein, der A1 überwacht. Das Dreieck erscheint auch, wenn kein Gleisstück oder Melder im Gleisplan die eingetragene Adresse verwendet. Nach der Korrektur verschwindet es. Speichere den Gleisplan und klicke auf Check again.

![Die vier Dreiecke stehen für einen Fehler und drei Warnungen. Automatische Fahrten von oder nach A1 können erst mit einer gültigen Melderzuordnung starten.](images/help-check.png)

## Was tun, wenn die Adresse stimmt, aber die Rückmeldung fehlt?

In CHECK bedeutet ON belegt und OFF frei. Bei UNKNOWN liegt keine gültige aktuelle Rückmeldung vor. Allein dadurch erscheint kein Warndreieck an der Adresse. Prüfe die Verbindung und den Melder. Wiederhole die Prüfung, sobald eine neue Rückmeldung vorliegt.

## Welche Fahrt betrifft der Adressfehler?

Ein gelbes Dreieck kennzeichnet einen Konfigurationsfehler. Suche in CHECK unter Fehlerhafte gespeicherte Fahrstraßen (Saved route errors) nach Start gesperrt (Start blocked). Der Bericht nennt die betroffene Fahrt und die zugehörige Fahrplanaktion. Eine fehlende Signalausgangsadresse allein führt zu einer Warnung. Auch Adressfehler außerhalb des gewählten Fahrwegs sperren die Fahrt nicht. Das Ausblenden der Dreiecke ändert die Startprüfung nicht.

![Dieselben beiden Fehler betreffen C1 → A1 und die Fahrt im Fünfminutentakt. #228 ist die Element-ID der Weiche. Die Ausgangsadresse ergibt sich aus der Verdrahtung.](images/route-check-locked.png)
