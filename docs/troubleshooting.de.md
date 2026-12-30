# Probleme und Lösungen

Wenn eine Fahrt unerwartet endet, notiere die Uhrzeit und den betroffenen Block. Im folgenden Beispiel half das Protokoll, eine falsche Belegtmeldung von einem Fehler bei der Lokidentifikation zu unterscheiden.

## Ein leeres Nachbargleis wird als belegt gemeldet

Der Zug fuhr von C1 aus auf dem vorgesehenen Fahrweg. Das leere Gleis C2 wurde kurzzeitig als belegt gemeldet. Daraufhin löste der Hub einen Nothalt aus. Auf dieser Anlage war C1 dem Melder 2 und C2 dem Melder 1 eines YaMoRC YD6016LN-RC zugeordnet.

Öffne vor der Probefahrt Debug → Protocol Monitor. Wähle All sources und All events. Suche unter Hub sensor die Einträge OCCUPIED und FREE für den betroffenen Melder. Prüfe, ob vor jedem Eintrag eine passende LocoNet-Meldung vom Typ OPC_INPUT_REP eingegangen ist. Falls du im Hub einen Adressversatz verwendest, beachte, dass die LocoNet-Zeile die ursprüngliche Adresse anzeigt.

In diesem Fall meldete LocoNet das Gleis C2 bereits vor dem Nothalt als belegt. Zwischen Belegt- und Freimeldung auf dem LocoNet lagen 863 ms. RailCom erkannte die Lok im Abschnitt 3. Die Belegtmeldung erreichte den Hub also über LocoNet. Eine fehlende RailCom-Adresse allein beweist nicht, dass ein Gleis frei ist.

Der Fehler trat auch auf, nachdem wir C2 vom Hauptgleis getrennt hatten. Nachdem wir die Leitungen von den Meldereingängen 1 und 2 zu den Gleisen unter der Anlage anders verlegt hatten, blieben die Fehlmeldungen aus. Eine Kopplung zwischen den Leitungen ist denkbar, lässt sich aber allein mit dem Protokoll nicht nachweisen.

Bei einem ähnlichen Fehler beende die automatischen Fahrten. Schalte Gleis und Rückmeldemodul vor Arbeiten an der Verkabelung spannungsfrei. Verlege die Zuleitungen der betroffenen Abschnitte versuchsweise getrennt. Ändere jeweils nur eine Sache. Schalte die Spannung wieder ein und befahre dieselbe Strecke mehrmals von Hand. Prüfe beide Gleise einzeln. Starte die Automatik erst wieder, wenn jeweils nur der richtige Melder eine Belegung anzeigt.

Falls der Fehler erneut auftritt, unterbrich die Aufzeichnung mit Pause. Leere das Suchfeld, wähle All sources und All events und speichere das Protokoll mit Export JSON. So bleiben auch die Zeitpunkte der Weichenbefehle und des Nothalts zusammen mit den Belegtmeldungen erhalten.
