# Elements and properties

In edit mode, click +, choose an element and click where it belongs on the plan. Select the element to edit its properties on the right. Choose Route to set turnouts, Automatic to start saved movements or Output button to control an accessory such as a light.

![The full Railway elements list. In a smaller window, scroll down to the green Automatic button at the bottom right.](images/elements-picker.png)

## Track pieces and direction

Use Straight, Corner and Curve to draw the track. Use Crossing where tracks intersect, Bridge to depict a different level and Track end to terminate a siding. Level crossing lets you configure barriers and lights for a road crossing. The green arrow on Direction sets the track reference direction. Check the connections in the route preview after placing the pieces.

## Block and sensor

A Block is a section you can send a train to. Give it a name such as A1, enter its length and assign the appropriate feedback. A separate Sensor can display the state of an input on the plan. Placing the sensor next to A1 does not link it to that block. Check the address in the block properties too.

## Turnouts

Choose a left, right or Y turnout to match the physical branches. Rotate it with R. For T1 the output type is Basic accessory and the turnout decoder address is 21. Sensor address is a separate input. With DCC-EX, check whether you need a turnout ID, a VPIN or an accessory address.

![T1 uses 0 for straight and 1 for diverging. Test both positions with traffic stopped. If the diagram shows the opposite branch, swap the two values.](images/elements-turnout.png)

For a W / three-way turnout or a double turnout with two drives, enter both drive addresses. Use the small diagram in each row to set the two output values. Check every row separately. If one drive operates the double turnout, choose Double Turnout (Single Drive).

![T3 uses drive addresses 23 and 24. Each of the four rows stores its own pair of values. Editing one leaves the others unchanged.](images/elements-double.png)

## Signals

Configure the lamps, aspects and output commands on the Signal element. In operating mode, click the signal to select an aspect manually. For automatic changes based on turnout positions and occupancy, follow the signal automation example. A red aspect alone does not stop the train.

## Decorations and cities

Decorations includes trees, bushes, lamps, a station building, a switchman’s hut and a garden house. For lamps, choose the style, address and switching values. A station building is a visual landmark. Group station tracks using the Station field on each block. Cities offers agricultural, industrial and energy cities plus an external terminal for the freight game.

## Route button

If you often line the path from A1 to B1 by hand, choose Railway elements → Route. Place the button and give it a name. Click Add turnouts, click T1 and T2 on the plan, then click Finish selection. Click each small preview in the list to set the required position and save the layout.

![T1 is straight (C) and T2 diverges (T). Clicking a preview only edits the stored position. Test route and pressing the button in operating mode can move the actual turnouts.](images/elements-route.png)

If routes have already been generated, click Select and filter for A1 → B1. Check the intermediate blocks and turnouts. Selecting a route replaces the button’s turnout list. Routes assigned to other buttons are hidden. Editing a stored turnout position manually breaks the link to the generated route.

Before testing, stop traffic and make sure the turnouts are clear. The button sets the points. Driving the train is a separate step. To have the Hub drive the train to B1 and stop it there, use Quick Route.

## Automation button

Save and enable the movements first. Under + → Railway elements, scroll down and choose Automatic. Click the plan to place the button. In the Automation button panel on the right, tick the Station Routes and Sequential movements to start. Name the button, for example Morning, and save the layout.

![Morning requests a start for Regional Express and Freight shuttle only. If you delete a saved movement, untick its missing entry here.](images/elements-automatic.png)

In operating mode, check the train positions and track power, then click the green button. The Hub checks each request separately. If one request is rejected, the other train may already be moving. Open TaskMan to see which movements are running or waiting.

![From left to right, the green start button, the active blue flag and the dimmed inactive flag. An ellipsis indicates a pending operation.](images/elements-modes.png)

The blue Last cycle flag applies to every running or waiting Station-to-Station or Sequential movement set to repeat. If someone started a repeating Evening service from a phone, it will also finish its current cycle even though its box is clear. A station shuttle still returns to its starting station. The flag does not stop trains immediately. It dims when only single runs or movements already finishing remain. Once all have ended, you can start again.

## Output button

Choose Output button for platform lighting. Set the output type and address. Basic accessory uses two values, Extended accessory accepts aspect codes and DCC-EX VPIN controls a particular output on the command station. The green test buttons send real commands.

![Toggle switches the light at address 31 with each click. Push sends a timed pulse. Momentary stays active while you hold the button.](images/elements-output.png)

## Audio button, clock, label and emergency stop

Select a file for the Audio button. In operating mode it plays in the current browser, for example for a manual station announcement. Fast Clock shows model time. Use Label to identify a track or group of controls. Emergency Stop sends a layout-wide emergency stop. For a planned finish use the blue flag on Automatic.
