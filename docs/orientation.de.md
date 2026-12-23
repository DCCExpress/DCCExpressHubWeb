# Gleisplanung, Ausrichtung und Fahrstraßen

Stell dir einen kleinen Aufkleber mit einem A an einem Lokende vor. Beim Rückwärtsfahren bleibt er an seinem Platz. Hebst du die Lok an und drehst sie um, zeigt das A zur anderen Seite. Im ersten Fall ändert sich die Fahrtrichtung, im zweiten die Ausrichtung.

## 1. Wo ist das A-Ende?

Im Hub ist das A-Ende das Lokende, das bei Forward im LocoPanel vorausfährt. Sehen beide Führerstände gleich aus, merke dir zum Beispiel die Führerstandsnummer. Bei Rückwärtsfahrt läuft das A-Ende hinten. Beim Schieben kann ein Wagen an der Zugspitze sein.

## 2. Wo ist auf der Anlage vorwärts?

Auch das Gleis braucht eine Bezugsrichtung. Drücke E und wähle unter + → Railway elements das Element Direction. Setze es anstelle einer Geraden ein. Der grüne Pfeil legt dort die Vorwärtsrichtung des Gleises fest. Drehe ihn mit R. Der Hub folgt den Verbindungen. Hinter einer Kurve kann vorwärts auf dem Bildschirm auch nach links zeigen. Für die Fahrstraßenerzeugung ist auf der gesamten Anlage genau ein Direction-Element erforderlich. Fehlt es, ersetze eine Gerade durch Direction. Ersetze überzählige Richtungselemente durch Geraden. Du kannst die unfertige Anlage weiterhin speichern. Nur Gleise mit Verbindung zum Pfeil übernehmen seine Bezugsrichtung.

![Direction steht oben links.](images/help-picker.png)

## 3. Normal oder Reversed? Probiere es aus!

Hier zeigt die Vorwärtsrichtung des Gleises nach rechts. Zeigt das A-Ende ebenfalls nach rechts, wähle Normal. Zeigt es nach links, wähle Reversed. Wechsle zuerst nur die Fahrtrichtung und drehe dann die Lok um. Grün kennzeichnet die Gleisrichtung, Orange die Bewegung.

In dieser Demo fährt Bobó bei DCC Forward immer zum markierten A-Ende. Drücke Zurücksetzen und schalte Inverted ein. Manuelles Forward sendet jetzt DCC Reverse. Das A-Ende zeigt weiterhin nach rechts, aber Bobó fährt nach links.

Wähle jetzt Reversed, um das Modell in der Zeichnung umzudrehen. Der DCC-Befehl bleibt gleich, aber Bobó fährt nach rechts. Invertiere den Befehl bei deiner Lok nur, wenn der Decoder den Motor in die entgegengesetzte Richtung antreibt.

## 4. So stellst du deine Lok ein

Prüfe auf einem freien geraden Gleis bei langsamer manueller Fahrt mit Forward, welches Ende vorausfährt. Halte an und vergleiche es mit der Vorwärtsrichtung des Blocks. Wähle beim Zuordnen unter Locomotive orientation Normal oder Reversed. Im LocoPanel kannst du das bei stehender Lok ohne aktiven Fahrauftrag korrigieren. Prüfe es erneut, wenn du das Modell von Hand umdrehst.

![Im LocoPanel steht das A bei Normal rechts und bei Reversed links. Im Gleisbild berücksichtigt es auch die örtliche Blockrichtung.](images/loco-control.png)

## Warum kann Forward zweierlei bedeuten?

Mit Forward im LocoPanel fährst du zum A-Ende hin. In Routes bezieht sich Forward auf das Gleis am Start. Beginnt die Fahrt nach rechts und zeigt auch die Gleisrichtung dorthin, fährt die Lok bei Normal vorwärts und bei Reversed rückwärts. Beide fahren nach rechts. Invert DCC command direction vertauscht die Richtungsbefehle und Rückmeldungen des Decoders. Passe diese Einstellung an den Decoder an und behalte sie beim Umdrehen des Modells bei.

## 5. Erste Fahrstraßen mit einer Weiche

Setze A1 links, hinter der Weiche B1 oben und B2 unten. Ergänze die Beschriftungen durch echte Blockelemente. Füge zwischen A1 und der Weiche ein nach rechts zeigendes Direction-Element ein. Verbinde die Gleisenden und richte die Weichenspitze zu A1 aus. Trage Weichenadresse und Blockmelder ein. Speichere mit Strg+S. Beide Fahrten ab A1 beginnen vorwärts. Der abzweigende Strang allein dreht die Lok nicht um.

![Die drei grauen Rechtecke sind Blöcke. Das Bild zeigt den Ausgangszustand vor dem Einsetzen von Direction.](images/help-manual-feedback.png)

## 6. Was erzeugt der Hub?

Öffne Automation → Routes. Regenerate berechnet die Fahrstraßen aus verbundenen Gleisen, möglichen Weichenstellungen und Blöcken neu. Speichere die Anlage anschließend erneut. Filtere zuerst nach A1 → B1, dann nach A1 → B2. Prüfe den gewählten Zweig mit Preview. Vermeide beim Prüfen TEST, da echte Befehle gesendet werden können.

![Auf größeren Anlagen gibt es oft mehrere Wege zum selben Ziel. Block path zeigt hier die Zwischenblöcke von A1 nach C1. Bei gleicher Blockfolge vergleiche auch die Weichenstellungen.](images/help-routes.png)

## 7. Was ist an einer Kehrschleife besonders?

Verfolge das A-Ende. Die Lok fährt nach rechts in die Schleife und kommt auf demselben Gleis nach links zurück. Das A-Ende fährt die ganze Zeit voraus. Die Vorwärtsrichtung des Zufahrtsgleises zeigt weiterhin nach rechts. Beim Start gilt also Normal, bei der Rückkehr Reversed. Beim einfachen Zurücksetzen bleibt die Lok gleich ausgerichtet und das andere Ende fährt voraus.

## Woher weiß der Hub, dass sich die Lok gedreht hat?

Ein Melder erkennt kein A-Ende. Der Hub vergleicht anhand des erkannten Fahrwegs die örtlichen Richtungen bei Abfahrt und Ankunft. Weichen sie voneinander ab, wechselt die gespeicherte Ausrichtung bei der Blockübergabe. Das kann an einer anderen Stelle als der sichtbaren Kurve geschehen. Ist der Fahrweg unklar, prüfe vor der nächsten Fahrt Block und A-Ende.

## 8. Was bedeutet das weiße × im roten Kreis?

Aktiviere Show segments. Ein weißes × im roten Kreis markiert eine Verbindung, an der die von beiden Seiten ermittelten Gleisrichtungen einander widersprechen. Das kommt auch bei einer vollständig verbundenen Kehrschleife vor. Prüfe bei vorhandener Fahrstraße Start- und Ankunftsrichtung. Fehlt sie, vergrößere die Gleisenden und prüfe Weichenanschlüsse und Anzahl der Direction-Elemente. Das Zeichen allein beweist keine Gleislücke.

![Show segments hilft beim Auffinden von Richtungskonflikten. Show orientation zeigt das A an. Ausblenden ändert die Ausrichtung nicht.](images/help-layers.png)

## Reference routes · Forward → Reverse

Wenn in Routes der Reiter Reference routes erscheint, wähle Flipped arrival. Forward → Reverse bedeutet, dass der Zug in Vorwärtsrichtung des Startblocks abfährt und entgegen der örtlichen Vorwärtsrichtung im Zielblock ankommt. Dabei muss er kein einziges Mal zurücksetzen. Zwei solche Wechsel ergeben wieder die ursprüngliche Ausrichtung. Start- und Endrichtung können also gleich sein.

## Achtung · Die elektrische Seite der Kehrschleife

Verfolge bei Zweileiter-DCC eine Schiene durch die Schleife. Sie trifft bei der Rückkehr auf die gegenüberliegende Schiene. Eine direkte Verbindung kann einen Kurzschluss verursachen. Dafür brauchst du eine elektrische Lösung, etwa einen passend isolierten Abschnitt mit Kehrschleifenmodul. Das Modul passt das Gleissignal an. Das A im Hub zeigt nur die Ausrichtung an. Beachte die Anschlussanleitung des Herstellers.
