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

## What has the Hub reserved?

Open TaskMan with the clipboard icon on the right. Route 1 goes from A1 to C1, but the Dispatcher has granted locomotive 12 only A1 to B1 so far. SwitchMan lists turnouts 20, 21 and 25 for this train. Waiting for S6.2 identifies the next expected feedback and does not by itself mean the train is stuck.

![Traffic control shows one lease and three turnout locks. SR identifies the sequential run.](images/seq-tasks.png)

## Dispatcher and SwitchMan

On A1 → B1 → C1 green shows the plan and bright lime the reserved part. The Dispatcher grants movement by section. SwitchMan lists turnout number, owner and section. Check physical occupancy separately from the reservation display.

![The simulated run goes from A1 through B1 to C1. The two greens distinguish the reservation from the plan.](images/seq-map.png)

The pulsing amber outline marks the next reserved destination. The locomotive there is a preview. A lime arrow blinks while the train moves. A yellow arrow indicates a stationary train, so both arrows stay yellow in a deadlock. Red indicates a stationary locomotive whose movement is in the error state.

Choose a scenario and press Next or Play. Watch B1 in Shared turnout. At first it is empty but reserved, then Bobó occupies it. Szergej waits in both cases. The last steps of Deadlock show one way for the operator to resolve it.

## Warning · Running at speed zero

Look under TaskMan → Traffic control → Why waiting? for the requested section. A train spanning two detectors may still block progress after Resume. Check the whole train and competing movement. Avoid blindly releasing turnout locks. If trains wait for each other, identify a clear escape path first.

When can a deadlock occur? Whether you start movements yourself or use the timetable, two trains can end up waiting for each other’s block. In this example Szergej cannot leave B1 until Bobó clears A1. But Bobó needs B1 to leave A1.

You are responsible for coordinating the timetable. The Hub checks the departure block at startup but does not simulate every future cycle. A Flow action, a slow turnout or an earlier wait can change which train reaches B1 first on the next cycle. Test several cycles and keep an alternative block such as C1 clear.

## Movement · Planned retirement

Saved single runs are still available on the Movement tab of Movements. We plan to retire this tab. For a single destination use semi-automatic Quick Route. Click the locomotive on the layout, the route icon and then the destination block. To choose a specific path, save even a single route under Sequential.

![The older Movement card. The Sequential tab will remain available.](images/help-move.png)

## Station Routes · Planned retirement

We also plan to retire the dedicated Station Routes tab. Suppose C1 and C2 are tracks at the same station. In Quick Route click the block for the track you want. You choose the destination track yourself. Quick Route does not automatically pick a platform as Station Routes can.

![The previous station connection. See Quick Route for the illustrated replacement workflow.](images/help-station.png)

## E-STOP · Why does B2 report occupancy when Bobó is expected in B1?

Bobó sets off from A1 towards B1. The Hub commands turnout #20 to line up for the straight route. If the switch blades stick in the diverging position, Bobó may enter B2. Detector #1003 in B2 then reports occupancy instead of #1002 in B1. In this example no movement is expecting a train in B2, no locomotive is assigned there and the tail of a known train cannot explain the reading. The Hub therefore requests an automatic emergency stop. Try B1 · #1002 ON first, then select Reset and try B2 · #1003 ON.

## What should you check before releasing the emergency stop?

E-STOP stays active after you select Acknowledge. Locate Bobó and the entire train, then check the actual position of the switch blades on turnout #20. If Bobó is on the correct track, look for a wagon left in B2 and check whether the two detector addresses or connections are swapped. Release the emergency stop only after resolving the cause and confirming that the block occupancy and locomotive positions shown in the Hub match the physical layout.
