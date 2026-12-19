# Your first train

First get one locomotive moving slowly and stop it. A command station and locomotive are enough for this step. Automation also needs a track plan, feedback and a known train position.

## 1. Connect the command station

Start the Desktop app. For networked DCC-EX choose TCP and enter the station’s IP address and port. For USB choose Serial and its COM port. For Z21 select Z21 + R-BUS. For LocoNet select TCP or Serial to match the interface. Start the Hub server.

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
