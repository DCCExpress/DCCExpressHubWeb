# Routes and train tracking

The plan shows possible connections. A detector reports occupancy. Tracking determines which locomotive can account for the feedback.

## Routes → Preview

After saving, open Automation → Routes. Filter by start and destination. Check intermediate blocks and direction. If a changed connection is missing, inspect joins and the direction marker, then use Regenerate. Choose Preview to inspect the route. TEST can operate hardware.

![Several paths connect A1 and C1. Identify yours under Block path.](images/help-routes.png)

## Read the preview

Follow blocks, sections and turnouts from left to right. Click an element to inspect its sensors and events. In precision mode select a block to check its stop target.

![The arrows show traversal order.](images/help-path.png)

## Tracking · Where is the locomotive?

In operating mode click the start block and assign the locomotive actually standing there. Check ACTIVE and GRAPH READY under Automation → Tracking. Inspect the block, last sensor and log. When several locomotives could match, the Hub leaves the event unassigned. Check physical turnout positions and the A-end orientation.

![Tracking is CERTAIN for both locomotives even though neither has a RailCom address report for its block (UNVERIFIED).](images/help-tracking.png)

## How does tracking work without RailCom?

An occupancy detector reports that something occupies the section. A point contact only signals a passing train. Neither identifies the locomotive. The Hub uses the starting assignment, saved track connections, turnout positions and travel direction to work out which train could have reached the sensor. If an expected event is missing, the table may still show the previous block. Check the actual train location and the tracking log.

## Why can Block and RailCom position differ?

Block is the current block according to tracking. RailCom position lists the detectors currently reporting this DCC address. In the example, the last known block for locomotive 8 is B1, but detector 12 on S6.2 already sees its address. This helps identify a locomotive between blocks and spot an unexpected train sooner. If several detectors report the address, all appear. An unnamed detector appears by number alone. A dash means no current address report. The section may still be occupied.

## What does the speed below RailCom position mean?

In Tracked locomotives, the second line under RailCom position shows the last speed the decoder reported in km/h. The Hub matches the reading to the locomotive by DCC address. The table still shows these readings when RailCom data is switched off in the LocoPanel.

![Loco #3 reported a stop (0 km/h) and #8 reported 50 km/h. Fresh readings appear in teal. The last reading for #5 (22 km/h) turned grey after ten seconds. The detector confirmed the address of #12, but no speed report arrived, so the second line is blank.](images/help-tracking-position.png)

## When does VERIFIED turn green?

Verification checks the RailCom detector of the block in the Block column. PENDING allows two seconds for reports to settle at first sighting and whenever the block or reported addresses change. A single matching address gives green VERIFIED. A single different address gives red MISMATCH. UNVERIFIED means the block lacks RailCom configuration or its detector reports zero or several addresses. DISABLED means tracking is inactive. An intermediate report alone cannot verify the block or change its assignment.

## What do F, R and the question mark mean?

F and R in the Loco column indicate the two orientations relative to the detector. A locomotive can reverse without turning around, so the letter may stay the same. A ? means the address is present but orientation is missing or the detectors disagree. No badge appears without an address report. Check the address and orientation under Debug → RailCom live sensors. For D0 messages, match the Hub sense direction setting to the detector.

## Unidentified RailCom data in Debug

Open Debug → RailCom to inspect incoming DYN reports that the Hub cannot interpret yet. The tab shows the last value and reception time for up to 20 address and DYN number pairs. These reports stay off the LocoPanel. For DYN 7 the valid error rate is 0–100%. The Hub discards 255 and keeps the last valid reading.

![In this sample, #4 is the address, 5 is the DYN number and 22 is the raw value. The time at the end is when it arrived.](images/railcom-debug.png)

## How can I investigate a discrepancy?

Next block is a prediction. Active sensors and Section parts show the feedback associated with this locomotive. Last sensor shows the latest match. Click Path to review recent sensors in order. Confidence rates the tracking estimate. CERTAIN indicates a known block, LIKELY a match along the route, and AMBIGUOUS several possible locomotives. This assessment is independent of RailCom verification. For MISMATCH, compare the actual locomotive address, block assignment and detector number.

## What has the Hub reserved?

Open Task Manager with the clipboard icon on the right. The badge beside the title counts active runs. Szergej #12 is bound for C1, but Dispatcher has cleared only A1 → B1 so far. One reservation (Reservations) locks three turnouts (Locks). SwitchMan lists them as #20, #21 and #25. The card shows the current block in green and the next block alongside it.

![SR marks a sequential movement. The train is moving and expects S6.2 next, so Waiting shows 0. The first flag ends the run at the next safe block and the second at the end of the cycle.](images/seq-tasks.png)

## Stopping one run or all runs

In the Task Manager header, Stop All stops all active movements and sequences. Abort All also requests a single emergency stop at the command station. To stop only the selected run, press the square on its card. The red X cancels that run and requests an emergency stop that affects other trains too.

![At a scheduled stop the current block turns orange. Szergej is waiting at C1 for a planned 10 seconds. Why waiting? shows the reason.](images/seq-abort-task.png)

## Dispatcher and SwitchMan

On A1 → B1 → C1 green shows the plan and bright lime the reserved part. The Dispatcher grants movement by section. SwitchMan lists turnout number, owner and section. Check physical occupancy separately from the reservation display.

![The simulated run goes from A1 through B1 to C1. The two greens distinguish the reservation from the plan.](images/seq-map.png)

The pulsing amber outline marks the next reserved destination. The locomotive there is a preview. A lime arrow blinks while the train moves. A yellow arrow indicates a stationary train, so both arrows stay yellow in a deadlock. Red indicates a stationary locomotive whose movement is in the error state.

Choose a scenario and press Next or Play. Watch B1 in Shared turnout. At first it is empty but reserved, then Bobó occupies it. Szergej waits in both cases. The last steps of Deadlock show one way for the operator to resolve it.

## Warning · Running at speed zero

Look under Task Manager → Traffic control → Why waiting? for the requested section. A train spanning two detectors may still block progress after a stop. Check the whole train and competing movement. Avoid blindly releasing turnout locks. If trains wait for each other, identify a clear escape path first.

When can a deadlock occur? Whether you start movements yourself or use the timetable, two trains can end up waiting for each other’s block. In this example Szergej cannot leave B1 until Bobó clears A1. But Bobó needs B1 to leave A1.

You are responsible for coordinating the timetable. The Hub checks the departure block at startup but does not simulate every future cycle. A Flow action, a slow turnout or an earlier wait can change which train reaches B1 first on the next cycle. Test several cycles and keep an alternative block such as C1 clear.

## Which movement should I choose?

Under Movements, choose Station Routes for a shuttle between two stations or Sequential to specify the exact path. For a single saved trip, add one route and leave Shuttle and Repeat sequence off. To send a train to a block without saving a plan, use Quick Route. The former Movement tab is hidden. Previously saved movements and the timetable entries that use them are preserved.

![A1 → B1 → C1 is a single route. The train passes through B1 and finishes at C1.](images/help-move.png)

## E-STOP · Why does B2 report occupancy when Bobó is expected in B1?

Bobó sets off from A1 towards B1. The Hub commands turnout #20 to line up for the straight route. If the switch blades stick in the diverging position, Bobó may enter B2. Detector #1003 in B2 then reports occupancy instead of #1002 in B1. In this example no movement is expecting a train in B2, no locomotive is assigned there and the tail of a known train cannot explain the reading. The Hub therefore requests an automatic emergency stop. Try B1 · #1002 ON first, then select Reset and try B2 · #1003 ON.

## What should you check before releasing the emergency stop?

E-STOP stays active after you select Acknowledge. Locate Bobó and the entire train, then check the actual position of the switch blades on turnout #20. If Bobó is on the correct track, look for a wagon left in B2 and check whether the two detector addresses or connections are swapped. Release the emergency stop only after resolving the cause and confirming that the block occupancy and locomotive positions shown in the Hub match the physical layout.

## What does Awaiting state mean?

When you connect or reconnect, Traffic control may still be waiting for Dispatcher to report route reservations or SwitchMan to report turnout locks. A dash (—) marks each unknown count. Once both reports arrive, the badge disappears. If it stays visible, check the connection to the Hub.

![Both counts are still unknown. A zero under Reservations or Locks would mean the service has reported none. Always check track occupancy separately.](images/taskman-awaiting.png)

## Why does the locomotive also appear on a closed track?

Locomotive #5 is in D1. If you drive it manually in the indicated direction with V2 and V3 set as shown, it will head into closed block A1. The closure prevents automatic reservation of A1. Under manual control you must stop the train yourself. Check the actual turnout positions and the track ahead before moving. When loading a layout, the Hub can restore the saved turnout drawings. Tracking uses a turnout for prediction only after the Hub has received feedback or issued a successful command for it. A missing preview does not guarantee a clear path.

![Red block D1 shows where #5 is. Red hatching and two red stop boards mark the closure of A1. The locomotive inside the dashed yellow outline is a preview only. A1 has not been reserved.](images/turnout-preview.png)

## Track closure · How to close block A1

Before starting maintenance, check the layout to make sure the entire train has cleared A1. In operating mode, click the A1 block rectangle, then the red padlock (Close track). If a locomotive is assigned to the block or a movement has reserved it, wait until the block is free.

![The red padlock is in the block menu. A1 is still open in this picture.](images/closure-menu.png)

## Confirm the closure

You can enter a reason such as “Track maintenance” or leave the field blank. Click Close track. The Hub saves the closure in the workspace, so it remains in effect after a restart. Automatic and semi-automatic movements cannot use the closed block. When driving manually, you must stop the train yourself.

![If the Hub rejects the closure, check reservations and the detector address. In occupancy mode the detector must report clear. With reed contacts, silence between pulses does not tell you whether the track is empty.](images/closure-close.png)

## What happens to a running sequence?

Suppose the A2 → D1 → A1 sequence is running and you close A1 before it has been reserved. The train waits in D1 and the sequence stays active. The card shows “Waiting for track to reopen · A1”. If you want the train to stay put after reopening, end the sequence first with the square Stop button.

![D1 in orange is the current block. The train is waiting for A1 to reopen. You do not need to restart the sequence.](images/closure-wait.png)

## How to recognise a closed track

Look for red hatching and a red stop board at each end of the block. Hover over the block to read the reason, if one was entered. If the detector on a closed track activates, the Hub displays a red warning. Check the track and the positions of the trains. The warning itself does not stop a train.

![In operating mode, click A1 again. The turquoise open padlock opens the confirmation dialog. The track is still closed at this point.](images/closure-menu-open.png)

## Reopen the track

Finish the work, remove your tools and make sure the track is clear. Check the block name and the reason for the closure, then click Reopen track. The waiting sequence checks the route again. If all requirements are met, the train can resume automatically.

![The train may depart immediately. If you are still working on the track, click Cancel.](images/closure-reopen.png)

## Drive to Block · Why is the position unconfirmed?

“The locomotive’s position is not confirmed.” The Hub knows the assigned block but tracking is still uncertain, so the movement did not start. LIKELY can appear after an intermediate sensor reports the train and before the expected block report arrives. AMBIGUOUS means more than one locomotive or route could account for the detection.

![If the train is between blocks, wait for it to arrive. Use Reset tracking only after checking where all the stopped trains are.](images/tracking-unconfirmed.png)

## Reset tracking · When and how to use it

Stop all trains and make sure no movement is running or waiting. Open Automation → Tracking. Under Tracked locomotives, compare every block assignment with the locomotive’s actual position and the detector reports. Correct any wrong assignments on the track plan first. If all assignments are correct but tracking is still uncertain, click the orange Reset tracking button. It is available only when tracking is active.

![Locomotive #5 shows D1 and LIKELY. Reset tracking at the top right affects every locomotive. The adjacent Clear button only clears the log.](images/tracking-reset.png)

## What to check after a reset

The Hub clears previous tracking states and the paths it was following, then rebuilds tracking from the existing block assignments. It does not measure locomotive positions again. Check for ACTIVE and GRAPH READY, the correct block and a green CERTAIN badge under Confidence. Then start Drive to Block again manually. If the problem recurs, check the Tracking log, the order of sensor reports and the actual turnout positions.

![Locomotive #5 now shows CERTAIN in D1. UNVERIFIED under Verification refers to RailCom identification. Tracking can be CERTAIN even without RailCom.](images/tracking-certain.png)
