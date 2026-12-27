# Raspberry Pi installation

Run DCCExpressHub on a Raspberry Pi and control the layout from a computer or tablet on the same local network. We tested Alpha 15 on a Raspberry Pi 3 Model B+ running 64-bit Debian 13 (trixie).

## 1. Connect to the Pi

Enable SSH on the Pi. Open PowerShell on Windows. Replace hubtest with your own Pi username and dccexpress.local with the Pi’s hostname or IP address. If you do not know the address, check the list of connected devices on your router.

```powershell
ssh hubtest@dccexpress.local
```

After login, commands run on the Pi. Check the operating system architecture.

```bash
dpkg --print-architecture
```

![Use the linux-arm64 package when the result is arm64. If it says armhf, the installed OS is 32-bit and cannot run this package.](images/pi-platform.png)

Keep the two connections separate. The browser connects to the Pi on web port 5174. In the Pi setup menu, enter the DCC-EX command station’s address and TCP port. This example uses 2560.

## 2. Download and verify the release

Before upgrading, back up your workspace and stop the previous Hub. The archive includes the .NET runtime and the web interface. You can install it without the .NET SDK, Node.js, npm or Git.

Use a new, empty dcc-test15 directory for this example. Stay in the same SSH session so the pkg and url variables remain available.

```bash
mkdir -p "$HOME/dcc-test15" && cd "$HOME/dcc-test15"
pkg=DCCExpressHub-0.1.0-alpha.15-linux-arm64
url=https://github.com/DCCExpress/DCCExpressHub/releases/download/alpha15
wget "$url/$pkg.tar.gz" "$url/SHA256SUMS.txt"
grep -F "  $pkg.tar.gz" SHA256SUMS.txt | sha256sum -c -
```

Continue only when the archive name is followed by OK. If you see an error or no result, check both downloaded files. On repeated downloads, wget may add .1 to the new file name.

```bash
tar -xzf "$pkg.tar.gz" && cd "$pkg"
ls -1
```

![The screenshot uses wget in quiet mode. After extraction, look for start-hub.sh in the file list.](images/pi-ready.png)

## 3. First start and the dialog utility

Keep the workspace outside the application folder so that upgrades leave your data separate. Run these commands from the extracted application directory.

```bash
mkdir -p "$HOME/dcc-test15/workspace"
DCCEXPRESS_CONTENT_ROOT="$HOME/dcc-test15/workspace" bash start-hub.sh
```

![The launcher asks Install dialog now? only if it cannot find dialog. We reproduced this prompt in a separate test.](images/pi-optional.png)

If prompted, type y and press Enter. Installing dialog requires administrator privileges. If needed, ask the Pi administrator to install dialog, then run the start command again. Run the Hub as your regular user.

![Use the arrow keys to navigate, Enter to select, Tab to switch buttons and Esc to go back. We translated two Hungarian hints into English in a separate copy for the menu screenshots.](images/pi-panel-main.png)

## 4. Configure the DCC-EX address

Choose 1 · Command station in the main menu. Open 1 · Protocol in the connection settings and select DCC-EX TCP for a network connection.

![Choose DCC-EX Serial for a direct USB serial connection.](images/pi-panel-protocol.png)

In 2 · IP / host, enter the command station’s own network address. Look it up on your router or in the station’s settings. Omit the http:// prefix and the port.

![192.0.2.40 is an example. Replace it with your command station’s address.](images/pi-panel-host-example.png)

The default for 3 · TCP port is 2560. Enter the port your station actually uses. Confirm with OK and press Esc to return to the main menu.

![The command station’s TCP port has its own field.](images/pi-panel-port.png)

To try the web interface without hardware, leave 127.0.0.1 and port 2560 in place if nothing else is listening on that port on the Pi. Here 127.0.0.1 refers to the Pi itself. The station stays offline.

## 5. Web access and workspace

From the main menu, choose 2 · Web server and open 1 · Mode. Select Server to connect from another computer or tablet.

![Server allows access over the network. Local restricts access to the Pi itself.](images/pi-panel-server.png)

Leave 2 · HTTP port at 5174. This is the port your browser uses. Use Server mode only on a trusted local network. Do not forward this port to the internet on your router.

Press Esc to return to the main menu. Check 3 · Workspace. The launch command filled in the path based on your home directory.

![The example uses the account hubtest. Look for your own username in the path.](images/pi-panel-workspace.png)

If you enter the path manually, choose a writable directory and enter the full path starting with /. Use ~ and $HOME only at the shell prompt.

## 6. Test the connection and save

Choose 4 · Test DCC-EX TCP connection to check the TCP port. Make sure the address shown belongs to your command station. Skip this test if you are trying the Hub without hardware.

![A temporary test port on the Pi responded here. TCP socket open only confirms that the port accepted the connection.](images/pi-panel-checktcp.png)

If you see TCP connection failed, check the station’s IP address, port and network connection. You can check DCC-EX communication once the Hub is running.

Choose 5 · Save settings, then Save. Acknowledge the message with OK and select 6 · Exit. The start-hub.sh script now starts the server.

![Exit alone does not save changes.](images/pi-panel-save.png)

![The Hub HTTP address line shows 0.0.0.0 as the listening address. Enter the Pi’s hostname or IP address in your browser.](images/pi-launch.png)

## 7. Open the Hub in a browser

Keep the SSH window open. On a computer or tablet on the same network as the Pi, enter the Pi’s address in your browser. Here is the URL with the example hostname and port.

```text
http://dccexpress.local:5174
```

![An empty workspace has no locomotives or track elements. Use Restore ZIP backup to load a backup or Open layout editor to build a new layout.](images/pi-browser.png)

WS: Online confirms the browser is communicating with the Hub. The adjacent DCC-EX indicator shows whether the Hub can reach the command station. Leave track power off while checking the interface.

![The browser is connected to the Pi. DCC-EX is red because this test ran without a command station.](images/pi-online.png)

## 8. Stop, restart and troubleshoot

The server runs in the foreground in the SSH window. Closing the browser leaves the server running. Disconnecting SSH may stop it. This installation does not set up automatic startup at boot.

Stop all trains first. Press Ctrl+C in the terminal running the server and wait for the prompt to return. In a new SSH session, start the Hub with your saved settings using these commands.

```bash
cd "$HOME/dcc-test15/DCCExpressHub-0.1.0-alpha.15-linux-arm64" && bash start-hub.sh
```

To change the command station or port, stop the Hub and reopen the menu. Save your changes and exit the menu.

```bash
cd "$HOME/dcc-test15/DCCExpressHub-0.1.0-alpha.15-linux-arm64" && bash start-hub.sh --configure
```

If your browser cannot reach the running server, open another SSH session to list the Pi’s addresses and request the local Hub version. Replace 5174 if you changed the web port.

```bash
hostname -I
wget -qO- http://127.0.0.1:5174/version.json
```

If you see the version, try the Pi’s IPv4 address in your browser. Check that Server mode is selected and that Wi-Fi clients can reach one another. If the local request fails too, check the error in the original terminal.

For the illustrations, we translated two Hungarian menu hints into English in a separate demo copy and temporarily hid the installed dialog utility to show the first-run prompt. We tested the server with the unmodified Alpha 15 release.
