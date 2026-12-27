# Quick Route – Semi-automatic operation

Choose a destination block. Quick Route automatically looks for a clear route, sets the turnouts and stops the train at the destination.

## 1. Select the locomotive

In operating mode, click the locomotive in its block. In the pop-up menu, select the route icon with a winding line connecting two dots.

![The route icon is the third button from the left in locomotive 12’s menu.](images/quick-route-start.png)

## 2. Click the destination block

Yellow marks the starting block. Click a block outlined in green to request departure immediately. To cancel the selection instead, click an empty area of the layout. When several paths lead to a destination, Quick Route and station routes skip faulty alternatives. If every path lacks a turnout address or a block detector, the destination cannot be used for departure. Look up the affected element in CHECK.

![Locomotive 12 starts at the top left. Two destinations are available in the middle and four on the right.](images/quick-route-targets.png)

## 3. Follow the train

A green outline does not mean the route is reserved. The Hub checks each section for clearance, reserves the required turnouts and sets them. If the next section is occupied, the train waits. When the way is clear, the train runs at the locomotive’s configured Cruising Speed and stops in the destination block.

![In the simulation C1 is the destination. Bright lime marks the reservation up to B1. Green shows the planned continuation.](images/qr-drive.png)

## Following a semi-automatic run on LocoPanel

After you choose a destination, the route appears under the Semi-automatic badge. Here locomotive 12, Szergej, is going from A1 via B1 to C1. Waiting for S6.2 means the Hub expects feedback from sensor S6.2. This message can appear while the train is moving.

![The purple SEMI-AUTOMATIC badge appears above the Quick Route and the expected sensor.](images/loco-quick-panel.png)

## 4. Why is the train waiting?

Open Task Manager with the clipboard icon on the right. QR marks a semi-automatic run. Locomotive 12 is bound for C1 but has clearance only from A1 to B1. SwitchMan lists the locked turnouts. The bottom line of the card shows the next expected sensor while the train is moving, here S6.2. Only stopped trains with a reason to wait appear under Why waiting?

![If the train has already passed the indicated section and the message persists, check its detector and the actual turnout position.](images/qr-status.png)

## 5. Which route does Quick Route choose?

From A1 the train can reach C1 via B1 or B2. If B1 is occupied and the route via B2 is clear and usable, the Hub sends the train via B2. If no route is completely clear, the Hub submits the first candidate for departure checks. The train can only move on authorised sections, so it may have to wait before departure.

## How are routes ranked?

The Hub chooses the lowest score among eligible routes. Each transition between adjacent blocks costs 100 points and each required turnout setting adds 1 point. Both routes in the example score 202 for two transitions and two turnout settings. Forward wins a tie over Reverse. If the directions also match, the first route in the candidate list wins.

## What does the Hub check before choosing?

The Hub checks the starting locomotive’s position, occupancy of intermediate blocks and the destination, required sensor feedback and reservations for the first leg. It also checks the precision braking requirements when enabled. The Dispatcher checks clearance again before each leg.

## Why might a longer route win?

Score = (number of blocks − 1) × 100 + number of required turnout settings. Include both the start and destination blocks. A direct route with five turnout settings scores 105. A route via one intermediate block with two settings scores 202. If both are clear and usable, the 105-point route wins even if it is longer. A turnout already in the correct position still counts. Estimated journey time, track piece count and physical distance do not affect the score.
