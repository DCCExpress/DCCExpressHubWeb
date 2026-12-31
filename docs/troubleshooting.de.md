# Probleme und Lösungen

Ändere bei der Fehlersuche jeweils nur eine Sache und wiederhole dann den Test.

## Unerwarteter Nothalt (E-STOP) durch eine kurze Belegtmeldung

Im Automatikbetrieb kann schon eine kurze Fehlmeldung von einem freien Gleis einen Nothalt auslösen. Bis du auf das Gleisbild schaust, kann die Belegtmeldung bereits verschwunden sein. Öffne vor einer manuellen Probefahrt Debug → Protocol Monitor. Achte beim betroffenen Melder auf den Eintrag OCCUPIED, kurz darauf gefolgt von FREE.

Eine mögliche Ursache ist Übersprechen zwischen den Leitungen. Verlege die Leitungen von den Belegtmeldern zu den Gleisen nicht über längere Strecken dicht nebeneinander. Schalte Gleis und Rückmeldemodul vor dem Umverlegen spannungsfrei.

## YD7010 verbunden, aber keine Messwerte in der Statusleiste

Wenn du die Lok steuern kannst, aber das Blitzsymbol fehlt, prüfe das Profil im Startfenster. Bei allgemeinem LocoNet und USB entfällt die zusätzliche Netzwerkabfrage. Prüfe beim LAN-Profil der YaMoRC YD7010, ob Z21-Antworten von der eingestellten Zentralenadresse den Hub über UDP 21105 erreichen.
