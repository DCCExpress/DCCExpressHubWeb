# Your first train

First get one locomotive moving slowly and stop it. A command station and locomotive are enough for this step. Automation also needs a track plan, feedback and a known train position.

## 1. Connect the command station

In the launcher, choose your model and connection under Command station. For LAN, enter the station’s own IP address. DCC-EX normally uses TCP 2560. Roco Z21 and the white z21 use UDP 21105. For USB select the matching serial port. The Android launcher offers network connections only.

![This example uses a YaMoRC YD7010 over LAN and TT scale. Replace 192.0.2.81 with your station’s address.](images/station-scale.png)

## One model scale for the layout

In the launcher, set Model scale to match your layout, then start the Hub. The default is H0 (1:87). Choose TT (1:120) or N (1:160) as appropriate. The setting applies to every locomotive on the layout and every connected browser.

## YaMoRC YD7010 · LAN

If you used generic LocoNet TCP, select YaMoRC YD7010 · LocoNet TCP + Z21 to see station readings. Keep the existing IP and LocoNet port (usually 1234). The Hub automatically requests measurements from that same IP over Z21 UDP 21105. Control and feedback stay on LocoNet.

![On the layout, open the gear tab on the right. Check the station name at the top of the card. Track voltage is 16.9 V and supply voltage is 18.1 V.](images/station-info.png)

## What does the lightning bolt show?

Track voltage, total main track current and station temperature describe the whole station. Hover over the lightning bolt for supply voltage. The Hub displays the main track current reported by the YD7010. In our test the station sometimes reported 0 mA while a train was running. This reading cannot tell you how much current one locomotive draws or whether the track is de-energized. If fresh readings stop for several seconds, the badge disappears. LocoNet control can continue independently.

![The 9 mA reading covers the main output. It cannot tell you how much one locomotive draws.](images/station-bar.png)

## Warning · Check both connections

WS Online only confirms the browser connection to the Hub. Check the command station status separately. If offline, verify the IP address and port. For USB close other software using the serial port.

## 2. Add a locomotive · General

Click LOCOS at the top of Layout Panel, then New locomotive on the left. On the General tab enter a Name and the decoder’s current DCC address under Address. Tick Active on layout and click Save.

![Csörgő 2182 uses address 10 in this example. Enter your own locomotive’s address. The other tabs are covered later.](images/dlg-overview.png)

## 3. Select the locomotive in LocoPanel

Click Close to leave Locomotives. On the left controller, select the locomotive you just saved by name and address.

![Check the address as well as the name. Csörgő uses address 10.](images/loco-choose.png)

## 4. First manual test

Start on a clear straight with a stationary locomotive. Check that automation is idle, speed is zero and Emergency is within reach. Use POWER to turn on track power if it is off. Select a direction, gently increase speed and press Stop. Wait for the locomotive to come to rest.

## Warning · If the wrong locomotive moves

Use Emergency if there is danger. Check for duplicate decoder addresses before restarting. If only the direction is wrong, check manual direction and track orientation separately.

## 5. Try a turnout

In the next exercise you set the turnout from A1 towards B1 and then B2. Try Quick Route later, once blocks and feedback are working.
