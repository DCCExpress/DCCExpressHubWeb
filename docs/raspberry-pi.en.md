# Linux & Raspberry Pi – Hub Manager

The Manager installs and supervises the Hub. Open the Manager on port 8080 to administer the software and the Hub on port 5174 by default to operate the layout. The example uses Manager 1.0.5 and Hub Alpha 15. The screenshots show sample data.The connection and scale screenshots show the development version of Manager for Alpha 17.

## 1. Prepare Linux or Raspberry Pi

We tested the installation on a Raspberry Pi running 64-bit Debian 13. The Manager also selects x64 packages for Intel and AMD PCs. On a Linux desktop, open a terminal. For a remote Pi, connect over SSH using your own username and the Pi’s address.

```powershell
ssh alex@dccexpress.local
```

Check the architecture on the Linux host. Supported values are arm64 and amd64. Use a Debian-based system with systemd, sudo, wget and Python 3.11 or later with tarfile.data_filter. The installer uses APT for Python and CA certificates if needed.

```bash
dpkg --print-architecture
```

## 2. Install the Manager once

Use the regular account that will run the Hub. If you already have a Hub, stop all trains, turn off track power, stop the old Hub and back up the workspace. Installation requires internet access.

```bash
wget -O install-manager.sh https://raw.githubusercontent.com/DCCExpress/DCCExpressHub/manager-v1.0.5/install-manager.sh
sudo bash install-manager.sh
```

The Manager runs as a user service even after logout. The installer allows this account to restart and shut down the entire Linux host without a password. Save the address and Access key printed at the end. Treat the key like a password.

## 3. Sign in from a browser

On the Linux host, open the address below. On another device, replace localhost with the Linux host’s IP address. The Manager uses unencrypted HTTP. Use a trusted local network and keep the ports off the public internet.

```text
http://localhost:8080/
```

Paste the key into Access key from installer and select Sign in. The language selector is at the top right.

![Manager sign-in screen](images/manager-login.png)

## 4. Install the Hub

Open Updates. In the lower Hub updates card, select Check for Hub updates. Hub version lists compatible releases. Read the Release notes, choose a version and select Install. The upper card updates the Manager itself.

![First installation with Alpha 15 selected](images/manager-install.png)

## 5. Configure the command station

In Hub settings, choose the command station. For DCC-EX TCP, enter the command station’s own address in Host or IP address. The example uses 192.0.2.20 and port 2560. The address 127.0.0.1 only reaches a service on the same host.

![Separate DCC-EX TCP and Hub ports](images/manager-config.png)

For Alpha 17, choose the command station and layout scale (H0, TT or N). If the scale field is missing, check your Manager version. For the YaMoRC YD7010 LAN profile, enter the station IP and LocoNet port. The Hub automatically requests telemetry from the same address.

Leave Hub HTTP port at 5174. For phone or tablet access, leave Local access only off. Select Save. The settings take effect the next time the Hub starts.

For USB, choose DCC-EX Serial or LocoNet Serial. Enter the device path on the Linux host running the Hub in Serial device. Common examples are /dev/ttyACM0 and /dev/ttyUSB0. Skip the serial access steps for network connections.

![DCC-EX uses /dev/ttyACM0 over USB. The browser still connects to the Hub on port 5174.](images/manager-serial.png)

The Linux account running the Hub needs read and write access to the device. Sign in to the Linux host with that account. Replace the example path in the first command with your device path. If the file is missing, check the cable and device name.

```bash
ls -lL /dev/ttyACM0
id -nG
```

In the ls output, the group follows the owner. On Debian and Raspberry Pi OS this is usually dialout. If the group is dialout but id does not list it, add the Hub account. When working from a different administrator account, replace "$(id -un)" with the Hub username. If the device belongs to another group, check your system’s access policy first.

```bash
sudo usermod -aG dialout "$(id -un)"
```

For a manual launch, log out completely and sign back in. The Manager service can keep its old permissions after logout. In that case save your work, stop all trains, switch off track power and stop the Hub as in step 9. Reboot the Linux host. After signing in, run id -nG again to verify membership and check the command station connection in the Hub.

## 6. Start the Hub and set boot behavior

On Overview, check the version and workspace path. A fresh installation uses ~/dccexpress-workspace. If your layout is elsewhere, check your backup first. Set Start at boot to run the Hub when Linux starts. Select Start to launch it now.

![Installed Hub ready to start with automatic startup enabled](images/manager-start.png)

## 7. Open the layout

Once Running appears, select Open Hub. On a phone on the same network, scan the QR code in your own Manager. The screenshot uses 192.0.2.12 for the Linux host. Your address will differ. Running only confirms that the Hub service is active. Check the command station connection and loaded layout in the Hub before switching on track power.

![Network address and QR code of the running Hub](images/manager-overview.png)

## 8. Check CPU and memory usage

At the bottom of Overview, System health and System performance cover the entire host. Hub performance measures the Hub’s main process. CPU at 100% means all cores combined. RSS is resident memory. The Manager samples every three seconds even with the browser closed. Select 5, 15 or 60 minutes. Restarting the Manager clears the history held in RAM.

![Host metrics and separate Hub charts](images/manager-health.png)

## 9. Stop safely

Stop all trains and switch off track power in the Hub. Only then enable Trains stopped and track power off on Overview. This confirmation does not switch off track power. Stop closes the Hub while the Manager remains available. Restart restarts the Hub.

Under Linux system, Shut down Linux and Restart Linux affect the entire computer. Save your work in other desktop applications first. Both buttons are disabled while the Hub runs. Wait for shutdown to finish before unplugging the Pi.

![Manager log and disabled power controls while the Hub runs](images/manager-system.png)

## 10. Update or roll back

Save your edits. On the upper card under Updates, select Check for updates and then Update Manager. The browser reconnects automatically. The Hub can keep running.

Before changing Hub versions, stop the Hub as in step 9 and back up the workspace. Use the lower card as in step 4. Restore previous installation brings back the previous application and configuration. It leaves the shared workspace files unchanged.

## 11. If the Manager is unreachable

If the .local name fails, use the Linux host’s IP address with port 8080. Run these commands without sudo in the installing user’s own terminal or direct SSH session.

```bash
hostname -I
systemctl --user status dccexpress-manager.service --no-pager
```

Start the service if inactive. The last command reveals the access key. Use it only in a private terminal.

```bash
systemctl --user start dccexpress-manager.service
```

```bash
cat ~/.local/share/dccexpress-manager/token
```

## 12. If the Hub fails to start or connect

For installation errors, open Linux system → Manager log. If the Hub runs but the phone cannot reach it, check Local access only and the Hub HTTP port. If the layout does not respond, check the command station type, IP address and port. Read the Hub’s own log with this command.

```bash
journalctl --user -u dccexpresshub.service -n 50 --no-pager
```

## 13. Shut down the Raspberry Pi from the Hub home page

With Hub Alpha 16 and Manager 1.0.6, supported Raspberry Pi installations can show Shut down Pi. Save your changes and stop all trains. Power OFF + shut down also sends a track power off command to the station. Shut down Pi only leaves track power unchanged, so trains may keep moving. Wait for shutdown to finish before unplugging the Pi. If the button is absent, stop the Hub and use the Linux system card in the Manager.

![Shut down Pi only can leave the track powered.](images/guide-pi.png)

## 14. Manual startup without Manager

If you extracted the Alpha 17 Linux package yourself, run bash start-hub.sh --config as your regular user in the extracted directory. Choose the station, connection, model scale and workspace, then decide whether to install the service. For manual startup use bash start-hub.sh. If the workspace is missing, check the drive first. For a service, use hub status, hub stop, hub start, hub restart or hub config as the same user without sudo. Avoid running a second instance alongside a Manager installation.
