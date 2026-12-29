# Station-to-Station

One task takes an assigned locomotive on a round trip between two stations. The train can depart from any track (block) at the starting station with a valid route to the destination. At the destination, the Hub chooses a track that is both free and reachable. While Szergej #12 runs automatically between Central and Riverside, you can drive another train manually. Check that the Tracking tab shows your train in the correct block. If the Hub sees your train occupying B2 before departure, Szergej can use B1 at Junction if it is free and reachable. If no route is clear to the next stop, the automatic train waits and may depart automatically once a route clears. When driving manually, you must stop before entering a section that is occupied or reserved for another train. An unexpected reed contact signal during an automatic movement can trigger an emergency stop.

![The trains meet at Junction. Szergej #12 waits on B1 for Riverside and TRAXX #13 waits on B2 for Central. The arrows show where each train goes next.](images/station-shuttle-layout.png)

## 1. Group the A, B and C tracks by station

Each station on the example layout has two tracks. Assign A1 and A2 to Central, B1 and B2 to Junction, and C1 and C2 to Riverside. The letter identifies the station and the number identifies the track. The Hub groups blocks by the Station field, so select a station for each block.

![The three dots open the list of stations shared by all blocks on this layout.](images/station-shuttle-field.png)

## 2. Select the same station for all its blocks

In edit mode, select A1 and click the three dots beside Station to open the station list. Use Add station to create each of the three stations once. Select Central and click Save. For A2, select the existing Central row. In the same way, assign B1 and B2 to Junction, and C1 and C2 to Riverside. Click Save for each block, then press Ctrl+S to save the layout.

![The blue outline shows that you selected Junction for B2 as well. No station → Save detaches only this block. The trash icon removes the station from the entire layout.](images/station-shuttle-stations.png)

## 3. Check both directions

Each direction needs a continuous route through the required VIA points without reversing en route. Try A1 → B1 → C1 outbound and C1 → B2 → A2 on return. The train can return to a different track at its starting station. If a destination or waypoint is missing, check the track connections, block detectors, turnout addresses and the order of the waypoints in both directions. If the train has to back out of an intermediate station, use a sequential movement with two legs and a stop there.

## 4. Create the Regional Express task

Go to Movements → Station Routes → New. Enter Regional Express, choose Szergej #12 and set Departure station to Central and Destination station to Riverside. Turn on Enabled and Repeat. Choose Auto. Under Station waits set Central to Random wait, 10–30 s, and Riverside to Fixed wait, 20 s.

![The complete example uses Junction as a station waypoint and mirrors the outbound settings on the return trip.](images/station-shuttle-editor.png)

## 5. Schedule the intermediate stop

Under Outbound click Add waypoint. Choose Station, Junction and Fixed wait, 15 s. Leave Mirror outbound VIA points and waits in reverse order on under Return. Turn it off to define a different route and waits for the return. Pass through allows the train to continue without a scheduled stop. Fixed wait at 0 s still brings the train to a stop, with no minimum dwell time.

## 6. How does the Hub choose a track?

Station allows any suitable track. Block → B1 requires B1 even if B2 is free. Auto selects the lowest-cost viable route based on block transitions and required turnout settings. Random draws a free track at the next stop first, then picks compatible tracks at the VIA stations along the way. Each eligible track enters its draw once. The Hub chooses the following section after the stop.

## 7. Save and start

Click Save. The route icon previews the path without reserving any track. In operating mode click A1 and assign Szergej #12 if it is standing there. Check ACTIVE and GRAPH READY under Automation → Tracking. The green Play button starts the task directly with its assigned locomotive. The locomotive must be stationary, tracked with certainty at either end and free of other active tasks. Only one enabled station task can be assigned to a locomotive. If an older task has no locomotive, edit it and assign one first.

![Before pressing Play, check the name, locomotive and both VIA lines. Here the train stops at Junction for 15 s in each direction.](images/station-shuttle-start.png)

## 8. Follow one round trip

There is no 10–30 s wait before the first departure from A1. The train stops at Junction for 15 s, then at Riverside for 20 s before returning. It stops for another 15 s at Junction. Back at Central it waits 10–30 s only if another round trip is due. With Repeat off it completes one round trip. If the train is at C1 when started, it begins and ends the round trip at Riverside.

## Why waiting? 1. The scheduled stop is still in progress

The countdown shows the time left. Here 8 seconds remain of the 15 seconds scheduled at B1. The train waits even if C1 is already free. When the countdown ends, the Hub checks the next section. A blocked route does not restart the timer.

![The card shows WAITING and 8 seconds left at B1.](images/station-shuttle-dwell.png)

## Why waiting? 2. The route to the next stop is busy

If B1 and B2 are both occupied, the train waits at A1. With a scheduled stop at Junction and a clear route to B1, it can leave even when both C1 and C2 are occupied. After 15 s it waits at B1 for a clear route to either track at Riverside. If C2 becomes available while C1 is still occupied, the train can take C2. With Pass through at Junction, the train must wait at A1 for a clear path all the way to Riverside.

![TaskMan → Why waiting? now shows that the train is waiting for a clear route to the next stop. The countdown has finished.](images/station-shuttle-task.png)

## Why waiting? 3. The Dispatcher has yet to grant authority

A free platform alone is insufficient. Check intermediate blocks, safety detectors, Dispatcher reservations and SwitchMan turnout locks. Another train may still be using the station entrance. Movement can resume automatically once the protected path is clear, the turnouts can be set and the Dispatcher grants authority. The check up to the next stop does not reserve the entire path at once. If several trains are waiting for the same path, see section 17.22 for departure priority.

## Why won't it start? 4. Missing feedback or an error

If Play is disabled or the task reports ERROR, check track power, emergency stop, the locomotive address, the tracked block and detector states. Unknown occupancy does not count as free. Check any route or precision braking error as well. If the task ended, correct the fault, verify the train’s actual location and start conditions, then restart the task.

## Finish or cancel a run

The first flag finishes at the next safe block. On a repeating service the forked flag lets the train finish this round trip. It returns to its starting station, possibly on a different track, and does not start again. Stop cancels the task even during a wait. Abort also requests E-STOP.

![LAST CYCLE confirms that this is the final round trip. The green route line shows the current direction.](images/station-shuttle-run.png)

## Warning · How can trains deadlock?

Two trains start at A1 and C1. Both must stop at B1, their only permitted VIA track. Suppose C2 remains occupied. Once the first train reaches B1, its only way forward is to C1. The second train holds C1 and needs B1. Neither train can release the track the other needs. Increasing the wait time will not help. The Hub does not resolve this deadlock automatically.

## Assign a track to each train in both directions

For this second example, stop and disable Regional Express. Create Eastbound for Szergej #12 from Central to Riverside with B1 as a fixed VIA block. Click the overlapping squares to clone it. Name the copy Westbound, select TRAXX #13, swap the end stations and set the VIA block to B2. In both tasks keep mirroring on, set a 15 s stop and turn Repeat off. Test each task separately first.

![Two tasks, two locomotives and separate passing tracks. Assign a locomotive to the clone before using it.](images/station-shuttle-crossing.png)

## Check the passing loop before dispatch

Each train must fit entirely on its track, clear of the shared turnouts. Verify both entry and exit paths in both directions. If the trains would share a single-track approach, stagger departures or wait for one train to clear it. Having two tracks or choosing Random alone cannot guarantee a deadlock-free run.

## If the trains are already waiting for each other

In TaskMan check each train’s position, the block it needs and the reservations. Stop both tasks first because a waiting train can start automatically when a path clears. Confirm the actual positions, then free a track with a supervised move over a safe route. Never mark an occupied block as free. Before restarting, confirm that tracking places each locomotive at an end station again.

## Assign tracks by direction – B1 outbound, B2 on return

If you tried the per-train setup, stop and disable Eastbound and Westbound first. Enable Regional Express again. In Regional Express, set the Outbound waypoint to Block → B1. Under Return, switch off mirroring and use Add waypoint to select Block → B2. Set Fixed wait to 15 s in both rows. The train now takes B1 from Central and B2 from Riverside.

![You can edit the two VIA rows independently. Even with Auto selected, the train must use the specified block on each leg.](images/station-shuttle-direction.png)

## Which track should the opposing train use?

Clone the task and select another locomotive. If you keep the same station order, keep the same VIA rows. A locomotive starting at Riverside uses Return first and takes B2. If you set Riverside as the departure station and Central as the destination in the second task, set Outbound to B2 and Return to B1. This keeps the trains on separate tracks at both meets.

## When should both trains stop at the passing loop?

Suppose the trains are at A1 and C1 and both A2 and C2 are occupied. With Pass through at Junction, each train would have to wait for the other to depart. Schedule a stop on B1 for one train and B2 for the other. Even a Fixed wait of 0 s counts as a stop, so each train only needs a clear route to its own VIA track to depart. When a 15 s wait expires, the other train may still be on its way or the exit may still be blocked.

## Test a late departure too

Leave Repeat off for the first joint test. On the next run, start one train later. Watch the last car clear the entry turnout and check that both trains can leave. If either train waits, check TaskMan → Why waiting? for both tasks. Enable Repeat only after a successful round trip. Separate tracks reduce the risk of deadlock, but shared turnouts and single-track sections can still block a train.

## Which waiting train leaves first?

If two station shuttles need the same block, turnout or stretch of track before their next stop, the train that has waited longest among those ready to depart goes first. At both end stations and VIA stops, a train joins the queue once its scheduled wait ends. Suppose Szergej is already waiting at A1 for B1 when TRAXX finishes its 15-second stop at A2. When B1 opens, Szergej goes first if its path is clear. If another train still blocks its approach, TRAXX can leave and Szergej keeps its place. Once the Dispatcher reserves the first section for a train, that train leaves the queue. The train joins the queue again at its next stop. Trains on independent paths can leave at the same time. Auto and Random govern track selection.

## Events & actions · 1. Prepare the locomotive

The Regional Express keeps its lights on throughout the run. At Riverside the engine sound stops. Before the return trip the engine starts up, followed by an announcement and a short horn blast. In the locomotive’s function list, use the three dots under Binding to assign roles. This example uses Lights = F0, Engine sound = F1 and Short horn = F2. Follow your decoder’s mapping. If the replacement locomotive lacks the Short horn binding, the editor flags the row and keeps the role when you save. At startup the Hub lists missing binding IDs once. It skips the horn but keeps the wait after it and the other actions. Assign the role in the locomotive’s function list before the next run to restore the horn. If Short horn is assigned to both F2 and F5, the Hub activates neither. An unsupported function number also produces a warning and skips only the affected action. Binding names are unique in the shared list. You can reuse the same binding several times in one event. For two horn blasts, assign Short horn to one function and add two Pulse rows on the same event tab. Set Wait after on the first row to 300 ms for a short gap.

## 2. Switch on the lights and engine sound

Edit Regional Express and open Events & actions → Movement started. Click Add action twice. Set both rows to On. Select Lights first and Engine sound second. Enter 15000 in Wait after on the second row. These steps run once, even when the train makes several round trips.

![Rows run from top to bottom. Drag the dotted handle or use the arrows to reorder them. The tab counts show the completed example.](images/station-shuttle-startfn.png)

## 3. Stop the engine sound only at Riverside

Under Arrived add one row. Set Location to Riverside, select Engine sound and choose Off. The train stops, switches off the engine sound and begins its 20-second station wait. The engine keeps running during the 15-second stop at Junction.

![Every occurrence would include intermediate stops too.](images/station-shuttle-arrival.png)

## 4. Restart the engine and play an announcement

Under Prepare departure set both locations to Riverside. Switch Engine sound On and set Wait after to 15000 ms. Click Play audio and use the folder icon to select your own file from Hub storage. Check Wait for audio end and set Wait after to 1000 ms.

![Preparation requires both an expired dwell time and a reserved route to the next stop. If the route is busy, the announcement waits too.](images/station-shuttle-prepare.png)

## 5. Sound the horn just before moving

Under Just before departure select Every occurrence, Short horn and Pulse. Set Pulse to 500 ms and Wait after to 0 ms. The Hub switches the horn off after half a second and checks departure conditions again. To insert a pause on its own, add a Delay between rows.

![The horn also sounds when leaving Junction. Select Riverside to sound it only before the return trip.](images/station-shuttle-horn.png)

## 6. Choose what happens while moving

Departed runs after the departure command. Passing a VIA runs only when the train passes the selected waypoint without stopping. Junction is a stop in this example, so Arrived applies. To test a pass, select Pass through under Route & waits. A fixed wait of 0 seconds still counts as a stop. A delay while moving postpones the next action while the train continues.

## 7. Switch functions off at the end of the run

Under Movement finished set Engine sound to Off, then Lights to Off. Save the task. Start at Central and click the blue flag on the first outbound trip. The train returns to Central and both functions switch off. During a repeating run the lights stay on between cycles. Stop and Abort interrupt the run and skip the final actions.

![Arrived runs at each selected stop. Movement finished runs once when the entire task ends normally.](images/station-shuttle-endfn.png)

## 8. Check timing and audio

With a four-second announcement, allow at least 40.5 seconds at Riverside. Add 15 seconds for engine start, 4 for audio, 1 for the pause and 0.5 for the horn to the 20-second stop. A busy route adds more time. Check Why waiting? in TaskMan. The play button gives a local preview. For automatic playback, click the speaker in the status bar at the bottom of the layout on the device you want to use. Green indicates the active player. Keep that tab open. If no player is active, the Hub shows a warning, skips the sound and continues the movement after any configured delay. If the selected file is missing, the warning shows its name. The Hub checks for the file again the next time it should play.

## Inspect a running shuttle

Select the eye icon that replaces the pencil on the task card. It also works while the train is waiting or finishing its run. Open Route & waits to compare station waits and outbound and return VIA points. Open Events & actions to inspect the triggers. Read only means you cannot change or save settings. Close dismisses the window while the shuttle continues. To edit, reopen it with the pencil after the run ends.

![Coast shuttle has a fixed wait of 3 seconds at each station. Viewing the settings leaves the run in progress.](images/station-view.png)
