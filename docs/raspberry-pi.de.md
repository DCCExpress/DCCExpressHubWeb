# Installation auf dem Raspberry Pi

Der DCCExpressHub läuft auf dem Raspberry Pi. Du bedienst die Anlage im Browser eines Computers oder Tablets im selben lokalen Netzwerk. Wir haben Alpha 15 auf einem Raspberry Pi 3 Model B+ mit Debian 13 (trixie, 64 Bit) getestet.

## 1. Am Raspberry Pi anmelden

Aktiviere SSH auf dem Pi und öffne unter Windows die PowerShell. Ersetze hubtest durch deinen Benutzernamen auf dem Pi und dccexpress.local durch dessen Hostnamen oder IP-Adresse. Die Adresse findest du in der Geräteliste deines Routers.

```powershell
ssh hubtest@dccexpress.local
```

Nach der Anmeldung laufen die Befehle auf dem Pi. Prüfe die Architektur des Betriebssystems.

```bash
dpkg --print-architecture
```

![Für die Ausgabe arm64 brauchst du das Paket linux-arm64. Bei armhf ist ein 32-Bit-System installiert, auf dem dieses Paket nicht läuft.](images/pi-platform.png)

Du brauchst zwei Adressen. Der Browser verbindet sich über Port 5174 mit dem Pi. Im Einrichtungsmenü auf dem Pi gibst du die Adresse und den TCP-Port der DCC-EX-Zentrale ein. Im Beispiel ist das Port 2560.

## 2. Paket herunterladen und prüfen

Sichere vor einem Update deinen Arbeitsbereich und beende den bisherigen Hub. Das Archiv enthält die .NET-Laufzeit und die Weboberfläche. Du brauchst weder das .NET SDK noch Node.js, npm oder Git.

Verwende für dieses Beispiel einen neuen, leeren Ordner dcc-test15. Bleib im selben SSH-Fenster, damit die Variablen pkg und url erhalten bleiben.

```bash
mkdir -p "$HOME/dcc-test15" && cd "$HOME/dcc-test15"
pkg=DCCExpressHub-0.1.0-alpha.15-linux-arm64
url=https://github.com/DCCExpress/DCCExpressHub/releases/download/alpha15
wget "$url/$pkg.tar.gz" "$url/SHA256SUMS.txt"
grep -F "  $pkg.tar.gz" SHA256SUMS.txt | sha256sum -c -
```

Fahre erst fort, wenn hinter dem Archivnamen OK steht. Prüfe bei einer Fehlermeldung oder fehlender Ausgabe beide Dateien. Bei erneutem Download kann wget die Endung .1 an den neuen Dateinamen anhängen.

```bash
tar -xzf "$pkg.tar.gz" && cd "$pkg"
ls -1
```

![Im Bild läuft wget im stillen Modus. Nach dem Entpacken sollte start-hub.sh in der Dateiliste stehen.](images/pi-ready.png)

## 3. Erster Start und Installation von dialog

Lege den Arbeitsbereich außerhalb des Programmordners an, damit deine Daten bei einem Update getrennt bleiben. Führe diese Befehle im entpackten Programmordner aus.

```bash
mkdir -p "$HOME/dcc-test15/workspace"
DCCEXPRESS_CONTENT_ROOT="$HOME/dcc-test15/workspace" bash start-hub.sh
```

![Die Frage Install dialog now? erscheint nur, wenn das Startskript dialog nicht findet. Wir haben die Abfrage in einem separaten Test nachgestellt.](images/pi-optional.png)

Gib bei der Abfrage y ein und drücke die Eingabetaste. Zum Installieren von dialog brauchst du Administratorrechte. Bitte bei Bedarf den Administrator des Pi, dialog zu installieren. Starte den Hub anschließend mit deinem normalen Benutzerkonto.

![Navigiere mit den Pfeiltasten und bestätige mit der Eingabetaste. Tab wechselt die Schaltfläche, Esc führt zurück. Für die Menübilder haben wir zwei ungarische Hinweise in einer separaten Kopie ins Englische übersetzt.](images/pi-panel-main.png)

## 4. Adresse der DCC-EX-Zentrale einstellen

Wähle im Hauptmenü 1 · Command station. Öffne in den Verbindungseinstellungen 1 · Protocol und wähle für eine Netzwerkverbindung DCC-EX TCP.

![Für eine direkte serielle Verbindung über USB ist DCC-EX Serial vorgesehen.](images/pi-panel-protocol.png)

Gib unter 2 · IP / host die Netzwerkadresse der Zentrale ein. Du findest sie in der Geräteliste des Routers oder in den Einstellungen der Zentrale. Lass das Präfix http:// und den Port weg.

![192.0.2.40 ist eine Beispieladresse. Ersetze sie durch die Adresse deiner Zentrale.](images/pi-panel-host-example.png)

Die Voreinstellung für 3 · TCP port ist 2560. Trage den Port ein, den deine Zentrale verwendet. Bestätige mit OK und gehe mit Esc zurück ins Hauptmenü.

![Für den TCP-Port der Zentrale gibt es ein eigenes Feld.](images/pi-panel-port.png)

Zum Ausprobieren ohne Hardware kannst du 127.0.0.1 und Port 2560 beibehalten, wenn der Port auf dem Pi frei ist. 127.0.0.1 bezeichnet hier den Pi selbst. Die Zentrale bleibt dabei offline.

## 5. Webzugriff und Arbeitsverzeichnis

Wähle im Hauptmenü 2 · Web server und dann 1 · Mode. Wähle Server, um von einem anderen Rechner oder Tablet aus zuzugreifen.

![Im Modus Server ist der Hub im Netzwerk erreichbar. Im Modus Local ist der Zugriff auf den Pi selbst beschränkt.](images/pi-panel-server.png)

Lass 2 · HTTP port auf 5174 stehen. Diesen Port verwendet dein Browser. Nutze den Servermodus nur in einem vertrauenswürdigen lokalen Netz. Richte im Router keine Portfreigabe für den Zugriff aus dem Internet ein.

Kehre mit Esc ins Hauptmenü zurück. Prüfe den Eintrag 3 · Workspace. Der Startbefehl hat den Pfad ausgehend von deinem Home-Verzeichnis eingetragen.

![Das Beispiel verwendet das Konto hubtest. In deinem Pfad steht dein eigener Benutzername.](images/pi-panel-workspace.png)

Wählst du das Verzeichnis selbst, brauchst du dort Schreibrechte. Gib den vollständigen Pfad mit führendem / ein. Verwende ~ und $HOME nur in der Shell.

## 6. Verbindung testen und Einstellungen speichern

Mit 4 · Test DCC-EX TCP connection prüfst du den TCP-Port. Achte darauf, dass die Adresse deiner Zentrale angezeigt wird. Beim Ausprobieren ohne Hardware kannst du diesen Test überspringen.

![Hier hat ein vorübergehend eingerichteter Testport auf dem Pi geantwortet. TCP socket open bestätigt lediglich, dass der Port die Verbindung angenommen hat.](images/pi-panel-checktcp.png)

Bei TCP connection failed prüfe IP-Adresse, Port und Netzwerkverbindung der Zentrale. Die DCC-EX-Kommunikation kannst du nach dem Start des Hubs prüfen.

Wähle 5 · Save settings und anschließend Save. Bestätige die Meldung mit OK und wähle 6 · Exit. Das Skript start-hub.sh startet jetzt den Server.

![Exit allein speichert die Änderungen nicht.](images/pi-panel-save.png)

![Die Zeile Hub HTTP address zeigt 0.0.0.0 als Bindeadresse. Gib im Browser den Hostnamen oder die IP-Adresse des Pi ein.](images/pi-launch.png)

## 7. Hub im Browser öffnen

Lass das SSH-Fenster geöffnet. Gib die Adresse des Pi im Browser eines Rechners oder Tablets im selben Netz ein. Mit dem Hostnamen und Port aus dem Beispiel lautet die Adresse wie folgt.

```text
http://dccexpress.local:5174
```

![Ein leeres Arbeitsverzeichnis enthält noch keine Loks oder Gleiselemente. Mit Restore ZIP backup lädst du eine Sicherung. Mit Open layout editor erstellst du eine neue Anlage.](images/pi-browser.png)

WS: Online zeigt an, dass der Browser mit dem Hub kommuniziert. Die DCC-EX-Anzeige daneben zeigt, ob der Hub die Zentrale erreicht. Lass den Gleisstrom während der Prüfung der Oberfläche ausgeschaltet.

![Der Browser ist mit dem Pi verbunden. Die DCC-EX-Anzeige ist rot, weil der Test ohne Zentrale lief.](images/pi-online.png)

Für die Abbildungen haben wir in einer separaten Demokopie zwei ungarische Hilfetexte ins Englische übersetzt und das installierte Programm dialog vorübergehend ausgeblendet, um die Abfrage beim ersten Start zu zeigen. Der Servertest lief mit der unveränderten Version Alpha 15.

## 8. Beenden, neu starten und Fehler eingrenzen

Der Server läuft im SSH-Fenster im Vordergrund. Beim Schließen des Browsers läuft er weiter. Das Trennen der SSH-Verbindung kann ihn beenden. Soll der Hub beim Einschalten des Pi automatisch starten, folge Schritt 9.

Halte zuerst alle Züge an. Drücke im Serverterminal Strg+C und warte, bis die Eingabeaufforderung wieder erscheint. In einer neuen SSH-Sitzung startest du den Hub mit den gespeicherten Einstellungen wie folgt.

```bash
cd "$HOME/dcc-test15/DCCExpressHub-0.1.0-alpha.15-linux-arm64" && bash start-hub.sh
```

Um die Zentrale oder den Port zu ändern, beende den Hub und öffne das Menü erneut. Speichere die Änderungen und verlasse das Menü.

```bash
cd "$HOME/dcc-test15/DCCExpressHub-0.1.0-alpha.15-linux-arm64" && bash start-hub.sh --configure
```

Erreicht der Browser den laufenden Server nicht, öffne eine zweite SSH-Sitzung. Frage dort die Adressen des Pi und die lokale Hub-Version ab. Ersetze 5174, falls du den Webport geändert hast.

```bash
hostname -I
wget -qO- http://127.0.0.1:5174/version.json
```

Erscheint die Version, versuche es im Browser mit der IPv4-Adresse des Pi. Prüfe, ob Server gewählt ist und ob die WLAN-Geräte einander erreichen dürfen. Schlägt auch die lokale Anfrage fehl, lies die Fehlermeldung im Startfenster.

## 9. Hub beim Einschalten des Pi automatisch starten

Nach dieser einmaligen Einrichtung schaltest du den Pi ein, wartest auf die Netzwerkverbindung und öffnest die Adresse aus Schritt 7 im Browser. Der Hub startet mit dem gespeicherten Arbeitsverzeichnis und den Einstellungen der Zentrale. Dafür brauchst du dich nicht mehr per SSH anzumelden.

Melde dich mit dem Konto an, mit dem du den Hub installiert hast. Speichere zuerst die Einstellungen im Modus Server und teste den Browserzugriff. Halte die Züge an und beende den manuell gestarteten Hub wie in Schritt 8. Nur eine Instanz kann den Port gleichzeitig verwenden.

Der folgende Block erstellt oder ersetzt deine Datei dccexpresshub.service. %h steht für dein Home-Verzeichnis. Liegt die Installation an einem anderen Ort, passe WorkingDirectory an den Ordner mit start-hub.sh an. Vor dem Start prüft der Dienst, ob die gespeicherte Datei .env.linux lesbar ist.

```bash
mkdir -p "$HOME/.config/systemd/user"
cat > "$HOME/.config/systemd/user/dccexpresshub.service" <<'UNIT'
[Unit]
Description=DCCExpressHub
[Service]
WorkingDirectory=%h/dcc-test15/DCCExpressHub-0.1.0-alpha.15-linux-arm64
ExecStartPre=/usr/bin/test -r desktop/DCCExpressHub.Net/.env.linux
ExecStart=/bin/bash ./start-hub.sh
[Install]
WantedBy=default.target
UNIT
systemctl --user daemon-reload
```

Erlaube systemd, deine Benutzerdienste ohne Anmeldung zu starten. Diese Einstellung gilt für das gesamte Konto. Der zweite Befehl sollte Linger=yes ausgeben.

```bash
loginctl enable-linger "$USER"
loginctl show-user "$USER" -p Linger
```

Wird der Zugriff verweigert, bitte einen Administrator, sudo loginctl enable-linger hubtest mit seinem Administratorkonto auszuführen. Ersetze dabei hubtest durch den Benutzernamen des Hub-Kontos. Führe die weiteren Befehle mit dem Hub-Konto ohne sudo aus.

Der erste Befehl startet den Hub sofort und aktiviert den automatischen Start. Die Ausgabe enabled bestätigt den Autostart. Die Ausgabe active zeigt, dass der Dienst gerade läuft.

```bash
systemctl --user enable --now dccexpresshub.service
systemctl --user is-enabled dccexpresshub.service
systemctl --user is-active dccexpresshub.service
```

Schließe das SSH-Fenster und lade die Seite im Browser neu. Öffne den Hub beim nächsten Einschalten vor der ersten SSH-Anmeldung. Ist er nicht erreichbar, prüfe das Netzwerk wie in Schritt 8 sowie den Dienststatus und die letzten 30 Protokolleinträge.

```bash
systemctl --user status dccexpresshub.service --no-pager
journalctl --user -u dccexpresshub.service -b -n 30 --no-pager
```

Halte vor einer Änderung der Einstellungen oder einem Update die Züge an und stoppe dann den Dienst.

```bash
systemctl --user stop dccexpresshub.service
```

Führe den Befehl mit --configure aus Schritt 8 aus. Nach dem Speichern und Verlassen des Menüs beendest du den im Terminal gestarteten Hub mit Strg+C.

Speichere bei einem Update die Einstellungen im neuen Programmordner mit dem bisherigen Arbeitsverzeichnis und passe WorkingDirectory in der Dienstdatei an. Lade anschließend die Dienstdatei neu und starte den Hub.

```bash
systemctl --user daemon-reload
systemctl --user start dccexpresshub.service
```

Führe den folgenden Befehl nur aus, wenn du wieder manuell starten möchtest. Halte zuerst die Züge an. Der Befehl stoppt den Hub und deaktiviert seinen Autostart. Dein Arbeitsverzeichnis und die anderen Benutzerdienste bleiben erhalten.

```bash
systemctl --user disable --now dccexpresshub.service
```
