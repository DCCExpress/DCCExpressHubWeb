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

## Dispatcher and SwitchMan

On A1 → B1 → C1 green shows the plan and bright lime the reserved part. The Dispatcher grants movement by section. SwitchMan lists turnout number, owner and section. Check physical occupancy separately from the reservation display.

## Warning · Running at speed zero

Look under TaskMan → Traffic control → Why waiting? for the requested section. A train spanning two detectors may still block progress after Resume. Check the whole train and competing movement. Avoid blindly releasing turnout locks. If trains wait for each other, identify a clear escape path first.

## Movement · Saved run

Under Movements → Movement use New to save a frequently used route. Edit it with the pencil. The green play button starts the locomotive in the source block. Use Sequential for several stops or reversals.

![IDLE means the run is inactive.](images/help-move.png)

## Station Routes · Between stations

Group station tracks using the Station field in each block. Under Station Routes choose the origin and destination stations. At departure select a specific track or automatic selection. Automatic selection looks for a free destination among compatible routes.

![ONE-WAY marks a one-way connection.](images/help-station.png)
