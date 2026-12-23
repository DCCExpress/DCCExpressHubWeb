Sequential movement

Take the Szergej from A1 to C1 via B1, wait 10 seconds, then return to A1 via B2. Choose two routes. B1 and B2 are already part of those routes and need no rows of their own.

## 1. Open the sequence editor

In the Automation panel on the right, open Movements → Sequential and choose New. Use Quick Route for a single trip. Save a sequence to run the same plan again, schedule a stop or return on another track.

![The number beside Sequential counts saved sequences. New opens a blank plan.](images/seq-open.png)

## 2. Name the run

Enter A1 → C1 → A1 as the name. This is just a label. Choose the actual routes with Add route. Leave Enabled on to allow starting. The Hub uses the cruising speed of the locomotive that starts the run.

![Add route at the bottom left opens the route picker.](images/seq-new.png)

## 3. Outbound via B1

Enter A1 in FROM and C1 in TO. Both rows have the same endpoints under Path. Compare Block path and click Select on the A1 → B1 → C1 row. The other route would take you through B2.

![Compare the sections and turnout settings below each block path if the block names alone look alike.](images/seq-pick.png)

## 4. Return via B2

Click Add route again. FROM is locked to C1, where the previous route ends. Enter A1 as the destination and select C1 → B2 → A1. If nothing matches, clear the destination filter. If the route is still missing, check the saved routes under Routes.

![The selected route determines direction. The return route has an orange REVERSE badge.](images/seq-return.png)

## 5. Set the waits

Set Before departure to 15 seconds. Set On arrival · C1 to 10 seconds on the first route and leave the return at 0. Leave Repeat sequence off. The train runs the plan once and finishes in A1. A final wait of 0 does not mean the train continues past A1.

![Path shows every block. The pencil replaces the last route and the bin removes it. To change an earlier route, remove later ones first.](images/seq-editor.png)

## 6. Stop or pass through?

Fixed wait sets a duration. Random wait takes a minimum and maximum, for example 5 and 20 seconds. Pass through joins two rows into one continuous run. Exactly one saved route must cover the combined path without reversing. Keep Fixed wait at C1 because the train reverses there. B1 has no scheduled wait, but the train may pause for turnouts or a busy section.

![Choose the wait type on the arrival row. A fixed stop of 0 seconds also allows a reversal.](images/seq-waits.png)

## 7. Save and check the card

Click Save and expand the card with the arrow on the right. Check both paths and their waits. IDLE means the plan is not running. Before starting, verify that locomotive 12 is physically in A1, assigned there, detected correctly and not controlled by another run.

![The green triangle starts from the first block. The purple pencil opens the saved plan.](images/seq-details.png)

## 8. Before departure

Click the green triangle to start the sequence. In this example the train stays in A1 for 15 seconds. The orange WAITING badge and Waiting before departure message identify a scheduled wait. There is no need to press Start again or set the throttle manually.

![The 15 seconds belong to the highlighted Start · A1 row.](images/seq-waiting.png)

## 9. Under way

Running route 1/2 means the first selected route is active. Passing B1 does not advance this counter. The second route starts when the train leaves C1 on its return. A green row alone does not mean the entire route is clear.

![In the simulation the entire A1 → B1 → C1 row is highlighted while the first route runs.](images/seq-running.png)

## 10. Arrival in C1

At C1 the train stops. Stopped at C1 · waiting 10 s confirms the scheduled dwell. The sequence is still active. You do not need to reverse the locomotive on the throttle.

![The orange C1 and the message below explain where and why the train is stopped.](images/seq-arrival.png)

## 11. The return run and how to end it

At 2/2 the C1 → B2 → A1 row is active. To finish early, use the flag to request a finish at the next block. The square (Stop) interrupts the run and may leave the train between blocks. The X (Abort) requests an emergency stop for the active movement. In danger use E-STOP immediately.

![The flag, square and X are to the right of the three dots. Stop All and Abort All above can affect multiple runs.](images/seq-back.png)

## 12. Back in A1

COMPLETED means the run has ended. To repeat, edit the plan with the pencil and enable Repeat sequence. This is available when the last route ends where the first one starts. Turn off repeat before adding another route.

![The simulated single run ended in A1. The plan stays available for the next run.](images/seq-complete.png)

## One lap or repeat?

Try one successful lap before enabling repeat. The whole train must fit in A1 when it returns, and the next departure still needs clearance.

![Add route is disabled while repeat is on.](images/seq-repeat.png)

## Other ways to start

Open the three dots. Use Start from current block when the locomotive is already at a point where the plan can continue. Go to starting block first drives it to the beginning. This requires a saved route from the current block to the start.

![The menu beside Play offers either joining the plan or driving to its start.](images/seq-options.png)

## When a block appears more than once

Select the locomotive, then check the step number and next destination under Start at sequence step. If one visit to A1 leads to C1 and another to C2, choose the intended continuation. Check the actual position and direction before pressing Start.

![Locomotive 12 is in A1. Step 1 leads to C1.](images/seq-from.png)

## Approach the starting block

If the train is outside the plan, choose an eligible locomotive under Go to starting block. Start requests train movement immediately. The Hub drives the train to A1 first, then applies the departure wait before running the first route.

![Check the approach too before starting. Cancel closes the dialog.](images/seq-approach.png)

## Why is Save disabled for Pass through?

Here we chose Pass through at C1, where the train must reverse. Set the C1 arrival back to Fixed wait and enter 10 seconds. If joining fails even without reversing, select the entire path as one route or schedule a stop at the shared block.

![The warning names C1. Correct the plan before saving.](images/seq-pass.png)

## Troubleshooting · Start blocked

The Hub has no reading for A1. UNKNOWN does not mean clear. Check the detector address, feedback connection and locomotive assignment. With precision braking, also check the block lengths and calibration at cruising speed for both directions.

![Here #1001 is the starting block sensor. Your detector address may differ.](images/seq-blocked.png)

## Warning · Unexpected occupancy

In the simulation we reported C1 too early. Although C1 is on the plan, entry had not yet been granted. This can trigger an emergency stop. Check actual train positions, turnout settings and the order of detector events. Never toggle a detector to force the run to advance.

![Acknowledge dismisses the message. Resolve the cause before releasing the emergency stop.](images/seq-fault.png)
