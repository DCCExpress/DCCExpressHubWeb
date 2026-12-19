# Manual driving with one turnout

From A1, go straight to B1 or take the diverging track to B2. For this exercise the three names are just labels. You set the turnout, control the speed and stop the train yourself.

## 1. Draw the two branches

Press E in Layout Panel. From the + menu place a Right Turnout between Straight pieces. Add a straight rotated by 45° on the lower branch, then a Curve and more horizontal track. Press R to rotate. Place a Track end at each of the three ends and add three labels. If you have the ready-made demo, use Fit layout to centre the drawing.

![A1 → B1. At the white dot, the white line continues straight ahead.](images/help-fork1.png)

## 2. Set the turnout address

In edit mode click the junction. On the right choose Basic accessory. Enter 1 in Accessory address/id for this example. On your layout use the address of the decoder output that drives this turnout. Leave Sensor address at 0 here. It is for a separate feedback input. Save with Ctrl+S and press E to return to operating mode.

![Here Closed sends 1 and Opened sends 0. Both commands use the same accessory address.](images/help-manual-address.png)

## 3. Switch between B1 and B2

Stop the train clear of the turnout. Click where the tracks split and watch the short white line next to the dot. Click again to switch back. On a real layout check the physical points before moving. Without feedback the drawing only shows the commanded position.

![A1 → B2. The white line now slopes down. If Properties opens, press E to leave edit mode.](images/help-fork2.png)

## 4. Start and stop

In the browser demo check for DEMO and POWER ON. Click the locomotive image on the left and select Bobo (#18). At zero speed select Forward. Press 5, watch the speed display, then press Stop. Wait for zero. This demo lets you practise the controls. There is no moving train on the diagram, automatic route reservation or automatic stop at the destination.

![The 5 button selects 5%. The display shows km/h, so the numbers can differ.](images/help-driving.png)

## Optional · Three occupancy detectors

To show occupancy, place one Block on the straight track under each label. Keep the turnout outside the blocks. In the second example each block is 600 mm long and has its own detection section.

![The grey rectangles are blocks. A label alone cannot detect a train.](images/help-manual-feedback.png)

## The block sensor address

In edit mode click the grey block. Fill in Name, Length (mm) and Sensor address. Here A1 → 1, B1 → 2 and B2 → 3. Turnout output 1 and feedback input 1 belong to separate address spaces. Use your measured lengths and the feedback addresses reported by the Hub. After saving, test one section at a time. Only the matching block should show occupied when you place a detectable vehicle on it and clear when you remove it.

![Block A1 in the Track Block panel. The addresses and length are examples.](images/help-manual-block.png)
