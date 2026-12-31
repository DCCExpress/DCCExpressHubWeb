# Linux & Raspberry Pi – Hub Manager

Der Manager installiert und verwaltet den Hub. Die Verwaltung läuft auf Port 8080, die Anlagensteuerung im Hub standardmäßig auf Port 5174. Das Beispiel zeigt Manager 1.0.5 und Hub Alpha 15. Die englischen Bildschirmbilder enthalten Beispieldaten.Die Bilder zu Verbindung und Maßstab zeigen den Entwicklungsstand des Managers für Alpha 17.

## 1. Linux oder Raspberry Pi vorbereiten

Getestet wurde die Installation auf einem Raspberry Pi mit Debian 13 (64 Bit). Für Intel- und AMD-PCs wählt der Manager x64-Pakete aus. Öffne auf dem Linux-Desktop ein Terminal. Melde dich auf einem entfernten Pi per SSH mit deinem Benutzernamen und der Adresse des Pi an.

```powershell
ssh alex@dccexpress.local
```

Prüfe die Architektur auf dem Linux-Rechner. Unterstützt werden arm64 und amd64. Verwende ein Debian-basiertes System mit systemd, sudo, wget und Python ab 3.11 mit tarfile.data_filter. Bei Bedarf installiert das Skript Python und CA-Zertifikate über APT.

```bash
dpkg --print-architecture
```

## 2. Manager einmalig installieren

Verwende das normale Benutzerkonto, unter dem der Hub laufen soll. Bei einer vorhandenen Installation alle Züge anhalten, den Gleisstrom abschalten, den bisherigen Hub stoppen und den Arbeitsbereich sichern. Die Installation benötigt Internetzugang.

```bash
wget -O install-manager.sh https://raw.githubusercontent.com/DCCExpress/DCCExpressHub/manager-v1.0.5/install-manager.sh
sudo bash install-manager.sh
```

Der Manager läuft als Benutzerdienst auch nach der Abmeldung weiter. Das Konto darf nach der Installation den gesamten Linux-Rechner ohne Passwort neu starten und ausschalten. Bewahre die angezeigte Adresse und den Access key auf. Schütze den Schlüssel wie ein Passwort.

## 3. Im Browser anmelden

Öffne auf dem Linux-Rechner die folgende Adresse. Ersetze localhost auf anderen Geräten durch die IP-Adresse des Linux-Rechners. Der Manager verwendet unverschlüsseltes HTTP. Nutze nur ein vertrauenswürdiges lokales Netz und gib die Ports nicht im Internet frei.

```text
http://localhost:8080/
```

Füge den Schlüssel unter Access key from installer ein und klicke auf Sign in. Oben rechts kannst du die Sprache wechseln.

![Anmeldung beim Manager](images/manager-login.png)

## 4. Hub installieren

Öffne Updates und klicke in der unteren Karte Hub updates auf Check for Hub updates. Unter Hub version findest du passende Versionen. Lies die Release notes, wähle eine Version und klicke auf Install. Die obere Karte aktualisiert den Manager selbst.

![Erstinstallation mit ausgewählter Alpha 15](images/manager-install.png)

## 5. Zentrale einrichten

Wähle unter Hub settings die Zentrale aus. Trage bei DCC-EX TCP unter Host or IP address die Adresse der Zentrale ein. Im Beispiel sind das 192.0.2.20 und Port 2560. Die Adresse 127.0.0.1 erreicht nur Dienste auf demselben Rechner.

![Getrennte Ports für DCC-EX TCP und Hub](images/manager-config.png)

Wähle für Alpha 17 die Digitalzentrale und den Maßstab (H0, TT oder N). Fehlt das Feld für den Maßstab, prüfe die Manager-Version. Beim LAN-Profil der YaMoRC YD7010 genügen IP-Adresse und LocoNet-Port. Der Hub fragt die Messwerte automatisch an derselben Adresse ab.

Lass Hub HTTP port auf 5174. Für den Zugriff per Smartphone oder Tablet muss Local access only ausgeschaltet bleiben. Klicke auf Save. Die Einstellungen gelten ab dem nächsten Hub-Start.

Wähle für USB die Einstellung DCC-EX Serial oder LocoNet Serial. Trage unter Serial device den Gerätepfad auf dem Linux-Rechner ein, auf dem der Hub läuft. Beispiele sind /dev/ttyACM0 und /dev/ttyUSB0. Bei einer Netzwerkverbindung kannst du die Schritte für den seriellen Zugriff überspringen.

![DCC-EX verwendet über USB das Gerät /dev/ttyACM0. Der Browser erreicht den Hub weiterhin über Port 5174.](images/manager-serial.png)

Das Linux-Konto, unter dem der Hub läuft, braucht Lese- und Schreibzugriff auf das Gerät. Melde dich mit diesem Konto am Linux-Rechner an. Ersetze den Beispielpfad im ersten Befehl durch deinen Gerätepfad. Fehlt die Datei, prüfe Kabel und Gerätenamen.

```bash
ls -lL /dev/ttyACM0
id -nG
```

In der Ausgabe von ls steht die Gruppe hinter dem Eigentümer. Unter Debian und Raspberry Pi OS ist das meist dialout. Gehört das Gerät zur Gruppe dialout und fehlt diese in der Ausgabe von id, füge das Hub-Konto hinzu. Falls du ein anderes Administratorkonto verwendest, ersetze "$(id -un)" durch den Benutzernamen des Hub-Kontos. Bei einer anderen Gerätegruppe prüfe zuerst die Zugriffsregeln des Systems.

```bash
sudo usermod -aG dialout "$(id -un)"
```

Bei manuellem Start melde dich vollständig ab und wieder an. Der Manager-Dienst kann nach der Abmeldung mit den bisherigen Rechten weiterlaufen. Speichere dann deine Arbeit, halte alle Züge an, schalte den Gleisstrom aus und beende den Hub wie in Schritt 9. Starte den Linux-Rechner neu. Prüfe nach der Anmeldung mit id -nG die Gruppenmitgliedschaft und im Hub die Verbindung zur Zentrale.

## 6. Hub starten und Autostart festlegen

Prüfe unter Overview die Version und den Pfad des Arbeitsbereichs. Eine Neuinstallation verwendet ~/dccexpress-workspace. Liegt deine Anlage woanders, prüfe zuerst die Sicherung. Mit Start at boot startet der Hub beim Hochfahren. Klicke für den ersten Start auf Start.

![Installierter Hub vor dem ersten Start mit aktiviertem Autostart](images/manager-start.png)

## 7. Anlage öffnen

Sobald Running erscheint, klicke auf Open Hub. Scanne im selben Netz mit dem Smartphone den QR-Code deines eigenen Managers. Im Bild hat der Linux-Rechner die Beispieladresse 192.0.2.12. Running bestätigt nur, dass der Hub-Dienst läuft. Prüfe vor dem Einschalten des Gleisstroms im Hub die Verbindung zur Zentrale und die geladene Anlage.

![Netzwerkadresse und QR-Code des laufenden Hubs](images/manager-overview.png)

## 8. CPU und Speicher prüfen

Unten auf Overview zeigen System health und System performance den gesamten Rechner. Hub performance erfasst nur den Hauptprozess des Hubs. 100 % CPU umfasst alle Kerne, RSS bezeichnet den belegten physischen Speicher des Prozesses. Der Manager misst auch bei geschlossenem Browser alle drei Sekunden. Wähle 5, 15 oder 60 Minuten. Beim Neustart des Managers gehen die Messwerte im RAM verloren.

![Systemwerte und eigene Diagramme des Hubs](images/manager-health.png)

## 9. Sicher herunterfahren

Halte alle Züge an und schalte im Hub den Gleisstrom aus. Bestätige erst danach unter Overview mit Trains stopped and track power off. Diese Bestätigung schaltet den Gleisstrom nicht ab. Stop beendet den Hub, der Manager bleibt erreichbar. Restart startet den Hub neu.

Unter Linux system betreffen Shut down Linux und Restart Linux den gesamten Rechner. Speichere vorher auch deine Arbeit in anderen Desktop-Programmen. Beide Schaltflächen bleiben bei laufendem Hub gesperrt. Trenne den Pi erst nach dem vollständigen Herunterfahren vom Strom.

![Manager-Protokoll und gesperrte Systemaktionen bei laufendem Hub](images/manager-system.png)

## 10. Aktualisieren oder zurückwechseln

Speichere deine Änderungen. Wähle auf der oberen Karte unter Updates zuerst Check for updates und dann Update Manager. Der Browser verbindet sich erneut. Der Hub kann weiterlaufen.

Stoppe vor dem Versionswechsel den Hub wie in Schritt 9 und sichere den Arbeitsbereich. Suche die Version auf der unteren Karte wie in Schritt 4. Restore previous installation stellt die vorige Anwendung und ihre Einstellungen wieder her. Die Dateien im gemeinsamen Arbeitsbereich bleiben unverändert.

## 11. Wenn der Manager nicht erreichbar ist

Falls der Name mit .local nicht funktioniert, verwende die IP-Adresse des Linux-Rechners mit Port 8080. Führe diese Befehle ohne sudo im Terminal oder in einer direkten SSH-Sitzung des Installationskontos aus.

```bash
hostname -I
systemctl --user status dccexpress-manager.service --no-pager
```

Starte den Dienst, falls er nicht läuft. Der letzte Befehl zeigt den Zugangsschlüssel an. Verwende ihn nur in einem privaten Terminal.

```bash
systemctl --user start dccexpress-manager.service
```

```bash
cat ~/.local/share/dccexpress-manager/token
```

## 12. Wenn der Hub nicht startet oder keine Verbindung aufbaut

Bei Installationsfehlern öffne Linux system → Manager log. Ist der laufende Hub vom Smartphone aus nicht erreichbar, prüfe Local access only und den Hub HTTP-Port. Reagiert die Anlage nicht, prüfe Typ, IP-Adresse und Port der Zentrale. Das Protokoll des Hubs zeigt dieser Befehl.

```bash
journalctl --user -u dccexpresshub.service -n 50 --no-pager
```

## 13. Raspberry Pi über die Hub-Startseite herunterfahren

Mit Hub Alpha 16 und Manager 1.0.6 kann auf unterstützten Raspberry Pi die Taste Pi herunterfahren erscheinen. Speichere Änderungen und halte alle Züge an. Gleisstrom und Pi aus sendet auch einen Abschaltbefehl an die Zentrale. Nur Pi herunterfahren lässt den Gleisstrom unverändert. Züge können daher weiterfahren. Trenne die Stromversorgung erst nach dem Herunterfahren. Fehlt die Taste, beende den Hub und nutze die Karte Linux system im Manager.

![Bei Nur Pi herunterfahren kann der Gleisstrom eingeschaltet bleiben.](images/guide-pi.png)

## 14. Manueller Start ohne Manager

Wenn du das Linux-Paket für Alpha 17 selbst entpackt hast, führe im entpackten Verzeichnis als normaler Benutzer bash start-hub.sh --config aus. Wähle Zentrale, Verbindung, Maßstab und Arbeitsverzeichnis und entscheide dann, ob du den Dienst installieren möchtest. Für den manuellen Start verwende bash start-hub.sh. Fehlt das Arbeitsverzeichnis, prüfe zuerst das Laufwerk. Den Dienst steuerst du als derselbe Benutzer ohne sudo mit hub status, hub stop, hub start, hub restart oder hub config. Starte neben einer Manager-Installation keine zweite Instanz.
