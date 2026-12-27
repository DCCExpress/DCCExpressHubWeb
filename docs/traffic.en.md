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

![Two trains are shown. Check occupancy and locomotive identity separately.](images/help-tracking.png)

## How does tracking work without RailCom?

An occupancy detector reports that something occupies the section. A point contact only signals a passing train. Neither identifies the locomotive. The Hub uses the starting assignment, saved track connections, turnout positions and travel direction to work out which train could have reached the sensor. If an expected event is missing, the table may still show the previous block. Check the actual train location and the tracking log.

## Why can Block and RailCom position differ?

Block is the current block according to tracking. RailCom position lists the detectors currently reporting this DCC address. In the example, the last known block for locomotive 8 is B1, but detector 12 on S6.2 already sees its address. This helps identify a locomotive between blocks and spot an unexpected train sooner. If several detectors report the address, all appear. An unnamed detector appears by number alone. A dash means no current address report. The section may still be occupied.

![The C1 detector confirms locomotive 3. Detector 12 sees locomotive 8 between B1 and A1.](images/help-tracking-position.png)

## When does VERIFIED turn green?

Verification checks the RailCom detector of the block in the Block column. PENDING allows two seconds for reports to settle at first sighting and whenever the block or reported addresses change. A single matching address gives green VERIFIED. A single different address gives red MISMATCH. UNVERIFIED means the block lacks RailCom configuration or its detector reports zero or several addresses. DISABLED means tracking is inactive. An intermediate report alone cannot verify the block or change its assignment.

## What do F, R and the question mark mean?

F and R in the Loco column indicate the two orientations relative to the detector. A locomotive can reverse without turning around, so the letter may stay the same. A ? means the address is present but orientation is missing or the detectors disagree. No badge appears without an address report. Check the address and orientation under Debug → RailCom live sensors. For D0 messages, match the Hub sense direction setting to the detector.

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
