# Track planning, orientation and routes

Imagine putting a small A sticker on one end of the locomotive. When you back up, the sticker stays put. If you lift the locomotive and turn it around, the sticker faces the other way. The first changes travel direction. The second changes orientation.

## 1. Which end is the A end?

In the Hub, the A end is the end that leads when you drive with Forward on the LocoPanel. If both cabs look alike, use a detail such as the cab number to recognise it. When backing up, the A end trails. If you push cars, a car may be at the very front of the train.

## 2. Which way is Forward on the layout?

The track needs a reference direction too. Press E, open + → Railway elements and choose Direction. Insert it in place of a straight. Its green arrow defines track Forward at that point. Rotate it with R. The Hub follows the connections, so beyond a curve Forward may point towards the left of the screen. Route generation requires exactly one Direction element across the entire layout. If it is missing, replace a straight track with Direction. Replace any extra markers with straight tracks. You can still save an unfinished layout. Only tracks connected to the marker inherit its reference direction.

![Direction is at the top left.](images/help-picker.png)

## 3. Normal or Reversed? Try it!

In this example track Forward points right. Choose Normal if the A end also faces right, Reversed if it faces left. First change only the driving direction, then turn the locomotive around. Green marks track Forward and orange shows motion.

In this demo DCC Forward always drives Bobó toward the marked A end. Press Reset and switch Inverted on. Manual Forward now sends DCC Reverse. The A end still faces right, but Bobó moves left.

Now choose Reversed to turn the model around in the diagram. The DCC command stays the same, but Bobó moves right. On your own locomotive, invert the command only if the decoder drives the motor the opposite way.

## 4. Set up your locomotive

On a clear straight, use manual Forward at low speed to identify the leading end, then stop. Compare that end with track Forward at the block. When assigning the locomotive, choose Normal or Reversed in Locomotive orientation. You can also correct it on the LocoPanel while stopped and outside a managed movement. Check again if you turn the model around by hand.

![On the LocoPanel image A is on the right for Normal and on the left for Reversed. On the layout it also follows the block’s local direction.](images/loco-control.png)

## Why can the two Forward labels differ?

Forward on the LocoPanel drives towards the A end. In Routes, Forward refers to track direction at departure. If the route starts to the right and track Forward points right, the Hub drives a Normal locomotive forwards and a Reversed one backwards. Both travel right. Invert DCC command direction in the locomotive settings swaps decoder commands and direction feedback. Set it for the decoder and leave it alone when turning the model around.

## 5. Your first routes with one turnout

Put A1 on the left, B1 above and B2 below the diverging route on the right. Add actual Block elements as well as labels. Insert a right-pointing Direction between A1 and the turnout. Connect the track ends and face the common end of the turnout towards A1. Set the turnout address and block detectors. Save with Ctrl+S. Both routes from A1 start in track Forward. Taking the diverging branch alone does not turn the locomotive around.

![The three grey rectangles are blocks. This is the starting layout, before you insert Direction.](images/help-manual-feedback.png)

## 6. What does the Hub generate?

Open Automation → Routes. Regenerate recalculates routes from connected track, possible turnout positions and blocks. Save the layout again afterwards. Filter first for A1 → B1 and then A1 → B2. Use Preview to check which branch the Hub selects. Avoid TEST during inspection because it can send real commands.

![On larger layouts several paths can reach the same destination. Here Block path shows intermediate blocks from A1 to C1. If they match, compare turnout positions too.](images/help-routes.png)

## 7. What makes a reversing loop different?

Follow the A end. The locomotive starts to the right, goes around the loop and returns to the same track heading left. Its A end leads all the way. Track Forward on the approach still points right. Orientation is therefore Normal on departure and Reversed on return. Simply backing up leaves the locomotive facing the same way and puts the other end in front.

## How does the Hub know that the locomotive turned around?

A detector cannot see the A marking. The Hub uses the identified route to compare local departure and arrival directions. When they differ, it flips the recorded orientation at block transfer. This may happen at a different point from the visible bend. If tracking cannot identify the path unambiguously, check the block and the A end before the next movement.

## 8. What does the white × in a red circle mean?

Enable Show segments. A white × in a red circle marks a connection where the calculated Forward directions from the two sides disagree. This can occur on a fully connected loop. If the route exists, check departure and arrival directions. If it is missing, zoom in on track ends, check turnout connections and count the Direction elements. The marker alone does not prove a gap in the track.

![Show segments helps locate direction conflicts. Show orientation displays the A marker. Hiding it does not change orientation.](images/help-layers.png)

## Reference routes · Forward → Reverse

If Routes shows the Reference routes tab, select Flipped arrival. Forward → Reverse means the train departs along track Forward at the start and arrives against local track Forward at the destination. It can do so without ever backing up. Two reference changes restore the original orientation, so the first and last directions may match.

## Warning · The electrical side of a reversing loop

On two-rail DCC, trace one rail around the loop. It comes back to the opposite rail, which can cause a short circuit if connected directly. This needs a separate electrical solution, such as a properly isolated section and an auto-reverser. The module matches the track signal. The Hub’s A marker only tracks orientation. Check the module manufacturer’s wiring instructions.
