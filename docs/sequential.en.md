Sequential movement

Take the Szergej from A1 to C1 via B1, wait 10 seconds, then return to A1 via B2. Choose two routes. B1 and B2 are already part of those routes and need no rows of their own. If the train should return on the same track, skip to Setting up a shuttle.

## 1. Which New button should I use?

In the panel on the right, open Movements → Sequential. The blue New button with a plus opens the list editor. You can save a sequence after adding just one route with Add route. Continue at step 2 for the list example. The teal New button with a route icon lets you choose blocks on the track plan. The next example uses a separate C1 → A1 → C1 trip.

![On the Sequential tab, the left New button opens the route list editor. The right New button opens the track plan.](images/seq-open.png)

## Track plan · Choose the starting block

Name the sequence and click the green outline around C1. The number 1 marks your starting point. Green outlines now show the destinations you can choose from C1. Scroll to zoom, drag to pan and click the crosshair to fit the whole layout. Track colours in the editor omit live occupancy. Check the main layout before starting.

![Orange C1 marks the current end of the plan. A green outline means you can select the block. Check occupancy separately before starting.](images/seq-map-start.png)

## Choose an alternative route from the list

Click A1. If only one route leads there, the Hub adds it immediately. With several routes, an orange border highlights the list on the right. Hover over each row and follow the green arrows on the plan. Click the row you want to add. Back lets you choose another destination. In both editors, FORWARD and REVERSE indicate which way the train leaves the starting block on the track plan. The Hub uses the locomotive’s orientation to determine its driving direction. After a reversing loop, the locomotive can keep moving forward on a route marked REVERSE.

![FORWARD approaches A1 from the left and REVERSE from the right. Choose FORWARD for this example. The selected route turns blue.](images/seq-map-alternatives.png)

## One block, two different waits

Set a fixed wait of 12 seconds on the A1 row. Click block C1 again and select the FORWARD route back. C1 now carries both 1 and 3. Click 3 or the third row in Visit order and enter 7 seconds. This leaves the departure wait unchanged. A fixed wait of 0 seconds still makes the train stop. For continuous running choose Pass through where the route allows it.

![Blue arrows show the completed circuit. Only blocks you explicitly select get numbers. The train passes through intermediate blocks.](images/seq-map-visits.png)

## Undo, shuttle and save

Use the bin on the last card, Undo or Ctrl+Z to remove the last selection. Restart clears the plan. To retrace the same track from A1, turn on Shuttle instead of adding C1 a second time. Repeat sequence starts another cycle for a closed circuit or a shuttle. Turn repeat off to add another block. Save puts the plan in Saved sequences. Starting it is a separate action.

## Warning · Yellow triangles on the planned route

In this example A1 has no sensor assignment and the turnout on the left has no output address. The route card identifies the turnout by its element ID, #228. The Hub cannot switch it. Correct the addresses in the main layout editor and check the turnout position before starting. If the blue line breaks and the Hub reports an incomplete route drawing, also check the track connections and turnouts.

![A1 appears in the list even though the address problems remain. See Layout editor walkthrough for the warning visibility control.](images/seq-map-warning.png)

## Why are Start and the three dots grey?

The red Start blocked message identifies the affected leg. The Hub checks the blocks and turnouts on the selected path, including intermediate blocks and the return leg of a shuttle. A missing block detector or turnout motor address still lets you edit and save the plan. It disables normal departure, Start from current block and Go to starting block.

![Enabled shows that the sequence is switched on. A1 has no detector assignment and turnout #228 has no output address. Both start controls are disabled. The pencil is still available.](images/seq-start-locked.png)

## How do I restore the start controls?

In the layout editor, assign the correct detector to A1 and enter the actual turnout output address. Save the layout. If a saved route has become unavailable, select it again in the sequence editor. The Hub also checks any approach route before moving the train. This completes the track plan example. Step 2 returns to the A1 → C1 → A1 example in the list editor.

![Once corrected, the red message disappears. The green start button and the blue three-dot menu are available again. Correcting a fault does not start the locomotive.](images/seq-start-fixed.png)

## 2. List editor · Name the run

Enter A1 → C1 → A1 as the name. This is just a label. Choose the actual routes with Add route. Leave Enabled on to allow starting. The Hub uses the cruising speed of the locomotive that starts the run.

![The empty list explains the direction labels above Add route.](images/seq-new.png)

## 3. Outbound via B1

Enter A1 in FROM and C1 in TO. Both rows have the same endpoints under Path. Compare Block path and click Select on the A1 → B1 → C1 row. The other route would take you through B2.

![Compare the sections and turnout settings below each block path if the block names alone look alike.](images/seq-pick.png)

## 4. Return via B2

Click Add route again. FROM is locked to C1, where the previous route ends. Enter A1 as the destination and select C1 → B2 → A1. If nothing matches, clear the destination filter. If the route is still missing, check the saved routes under Routes.

![The orange REVERSE badge shows the route’s departure direction. It does not command the locomotive to run backwards.](images/seq-return.png)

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

## Why is there no slider at zero speed?

A train can stop while its run is still active. Automatic and Waiting together indicate a scheduled dwell. Once the wait ends, the Hub starts the next leg when the way is clear. You can still cancel the entire run with Stop during the wait.

![Szergej waits in C1 for 10 seconds. Stop and Abort are still available.](images/loco-wait-cards.png)

## 11. The return run and how to end it

At 2/2 the C1 → B2 → A1 row is active. Use the first flag to finish at the next safe block. Pressing Stop may leave the train between blocks.

![The first flag to the right of the three dots finishes at the next safe block. The second is disabled here because this is a single run.](images/seq-back.png)

## Cancelling a sequence

Stop cancels the entire sequence, including the remaining legs and repeats, even during a wait. Abort also requests a station-wide E-STOP. Both actions preserve the saved plan.

![In Movements, the two flags request a planned finish. The yellow square and red X cancel the run immediately.](images/seq-abort-route.png)

## 12. Back in A1

COMPLETED means the run has ended. To repeat, edit the plan with the pencil and enable Repeat sequence. This is available when the last route ends where the first one starts. Turn off repeat before adding another route.

![The simulated single run ended in A1. The plan stays available for the next run.](images/seq-complete.png)

## One lap or repeat?

Try one successful lap before enabling repeat. The whole train must fit in A1 when it returns, and the next departure still needs clearance.

![Add route is disabled while repeat is on.](images/seq-repeat.png)

## Which flag should I use?

During a repeating sequence, use the second, forked flag to finish after the current cycle. You can do this on the sequence card, in the table or in Task Manager. If you select it between A1 and C1, the train still waits 10 seconds at C1 and returns to A1 via B2.

![The circular arrows indicate repeat mode. The second flag prevents the next departure for this run.](images/seq-repeat-running.png)

## Last cycle

When Last cycle appears, the train will finish at the starting block. A shuttle completes its return trip. If the train is already waiting to restart, the run ends there. The saved repeat setting still applies the next time you start the sequence.

![The highlighted second flag and LAST CYCLE confirm the request. The return route is still active. The first flag, Stop and Abort remain available.](images/seq-cycle.png)

## Setting up a shuttle

Open Movements → Sequential, click New and name the run A1 ↔ C1. Use Add route to enter just the outbound route A1 → B1 → C1. Set a 15-second departure wait at A1 and a 10-second arrival wait at C1. Turn on Shuttle at the bottom of the editor. Check the preview, leave Repeat sequence off for the first run and click Save.

![From one outbound route, the Hub builds the full round trip A1 → B1 → C1 → B1 → A1.](images/seq-shuttle-editor.png)

## Try one round trip, then enable repeat

Check that the locomotive is in A1 and assigned to that block. Click the green triangle to start. With repeat off, the train makes one round trip and stays in A1. After a successful trial, click the purple pencil, turn on Repeat sequence, save and start again. Expand the card with the arrow on the right.

![SHUTTLE · OUTBOUND marks the outward journey. Route 1/2 is green and Restart on the last row shows that repeat is on.](images/seq-shuttle-outbound.png)

## Stopping and reversing at C1

The train stops at C1 for 10 seconds. The Hub changes direction automatically. In this example the train passes through B1 in both directions. To schedule a stop there, enter the outbound journey as two routes, A1 to B1 and B1 to C1. The wait you set at B1 also applies on the way back.

![The orange C1 and WAITING indicate a scheduled stop. The return journey is still ahead.](images/seq-shuttle-turn.png)

## Returning to A1 and departing again

The train retraces its route from C1 via B1 to A1. Look for SHUTTLE · RETURN and 2/2 on the card. With repeat on, the train waits once for 15 seconds at A1 before each new round trip. It leaves for C1 again when the route is clear.

![The green C1 → B1 → A1 row shows the active return route. Restart next to Stop means another cycle follows the scheduled stop at A1.](images/seq-shuttle-return.png)

## How do I end the shuttle at A1?

Click the second, forked flag at any point, even on the outbound journey. The train completes the round trip and stays at A1. If it is already waiting there to restart, the run ends immediately. The saved Repeat sequence setting stays on. Pressing the Stop button cancels the run immediately, including any remaining return journey.

![LAST CYCLE is visible while the return route is still active. Restart has disappeared.](images/seq-shuttle-last.png)

## Why can’t I save the shuttle?

Shuttle is available when the outbound journey starts and ends in different blocks. If you already added a return row to A1, omit it from the shuttle plan. If Save is disabled, open Routes and check that each leg has exactly one reverse route along the same track with the same turnout positions. To come back via B2, turn off Shuttle and add the return route as shown in step 4.

![The warning means the Hub cannot identify a unique route back from C1 via B1 to A1. A route via B2 cannot serve as the return leg of this shuttle.](images/seq-shuttle-missing.png)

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

## Events · Sound the horn only on the return trip

Open the saved sequence in the list editor, even if you planned it on the track diagram. Under Route & waits, add separate legs A1 → B1 and B1 → C1. Set B1 to pass through and C1 to stop. Enable Shuttle. B1 must have its own entry to appear as a location.

## Passing · Visit 4

Under Events & actions → Passing, add a function action. Set Location to visit 4 (B1, return). Choose the Short horn binding and a 500 ms pulse. Save the sequence. At visit 2 the train passes B1 silently. At visit 4 it sounds the horn without stopping. If you edit the route or change a stop, check the selected locations before saving again.

![Choosing 4. B1 · Return sounds the short horn for 500 ms only on the return trip.](images/guide-events.png)

## When do actions run?

Movement started runs once after any approach to the starting block. Use Arrived at stops. For example, set a 10 second wait at C1. Under Prepare departure, switch on the engine sound and add a delay of 15,000 ms after the action. The earliest departure is 25 seconds after arrival if the route is clear. Actions under Just before departure add to this time. Departed runs after the start command.

## Repeating a sequence or changing locomotives

Movement finished runs once at the normal end of the entire movement. With repeat enabled, a lights-off action here leaves the lights on between laps. After Stop or Abort, check which functions remain on. At startup the Hub resolves bindings for the selected locomotive. If a binding is missing, it warns you, skips that action and continues. See chapter 13 for bindings and sections 17.23–17.30 for announcements and timing.

## Inspect a running sequence

Select the eye icon on the sequence card. In the list editor, open Route & waits to review the route and the wait at each visit. Under Events & actions, select a trigger to check the order and timing of its actions. If someone starts the sequence on another device, an open editor also switches to Read only. After the run ends, close and reopen the editor before making and saving changes.

![Under Prepare departure the two consecutive delays add 5 seconds to the wait before departure.](images/sequence-view.png)
