# Blocks and stopping

A block is a named section of track where the Hub keeps track of a train. We’ll set up B1 for a first run. With precision braking you can skip Configure. Use Stopping position to choose where to stop.

## 1. Select the block

In edit mode click the grey block rectangle. If the panel says Label, you selected the text. Click the other end of the rectangle. The correct panel says Track Block.

![The red border marks B1. The train below is in B2.](images/blk-pick.png)

## Name, length and sensor address

Give the block a unique name. In Length enter its usable length in millimetres. Sensor address identifies the detector for this block. B1, its 400 mm length, detector #1006 and the locomotive’s DCC address are four separate items. Enable RailCom for compatible feedback equipment. It uses the same detector address and does not replace occupancy detection.

![400 and 1006 belong to this layout. Measure your own block and verify its detector.](images/blk-base.png)

## Block type and Station

Block type describes the track’s role. Normal is a through block, Terminal station a terminus and Staging hidden storage. Use Station to group tracks at the same station. The route destination and braking mode determine the stop. Selecting a type alone does not schedule a stop in B1. Save the layout with Ctrl+S. Click the three dots beside Station, create or select a station and save. To group B1 and B2 select the same row for both blocks. See the Station-to-Station example in Chapter 17 for the complete setup.

![B1 can be the destination even when classified as a through block.](images/blk-type.png)

## 2. Which settings do you need?

Open Settings with the gear on the right. Automation detection mode applies to the whole layout. Select Occupancy for continuous detection. Enable Precision braking as well for calibrated stops, or leave it off for conventional timing. Use Reed / Point for magnetic point contacts. Stop traffic before switching modes.

![Precision braking is on. Switch it off before selecting Reed / Point.](images/blk-settings.png)

## 3. Precision braking · Do I need Configure?

No. On A1 → B1 the Hub monitors A1’s detector clearing and B1’s detector switching on. The B1 entry signal starts brake timing. For this run the Hub ignores the custom Arrival, Arrived and Leave conditions in Configure and all three delays. Their values remain saved for conventional operation. Turnout and other section safety checks still apply.

![Configure under Advanced settings still gives access to the conventional rules. Use the button above it to adjust the stop point.](images/blk-extra.png)

## Automatic stop near the block end

Opening Stopping position is optional too. Without a saved stop point the default is Automatic · block end. Detect the full block. Here a 360 mm train enters the 400 mm B1 with 10 mm total clearance configured. The Hub requires at least 5 mm at each end. Automatic places the front 5 mm from the exit and the rear 35 mm from the entry.

![The green bar spans the train. Orange marks the target. The vehicle artwork is not to scale.](images/blk-auto.png)

## Stopping position · Centre the train

Choose a consist under Preview train to check it. This selection is only for the preview. The saved rule applies to every train entering this block in that direction. Set Forward and Reverse independently. Center train splits the remaining 40 mm equally. The other direction can still use the automatic target.

![Forward leaves 20 mm at each end. In reverse the exit is on the left. Follow the arrow and the Entry and Exit labels.](images/blk-middle.png)

## Align the front or rear

For Train front measure back from the exit to the leading end. For Train rear measure from the entry to the trailing end. This lets you align the front with a signal or the rear with a clearance marker. The range here is 5–35 mm because at least 5 of the available 40 mm must remain at the opposite end. Check both directions with your longest train before saving.

![Above, the front stops 20 mm short of the exit. Below, the rear is 10 mm past the entry. When pushing, a wagon can lead.](images/blk-offset.png)

## Before you run a train

Run CHECK. Measure the starting, intermediate and destination blocks. Allow room for the locomotive, all cars and the full safety margin. Approve a braking trial for the travel direction at the configured cruising speed. The train should already be at that speed on entry. The Hub times the zero-speed command from entry. The decoder still needs distance to slow down. The drawing shows a target. Measure the actual stopping point on the first run.

## 4. Conventional stopping with occupancy detection

Occupancy mode expects continuous feedback. For a first test, turn off Precision braking, leave custom conditions empty and assign each block its own detector. The Hub recognises arrival when the destination detector turns ON. To register departure, the previously occupied starting block must turn OFF.

![Sensor OFF delay filters brief dropouts. Here OFF must persist for 250 ms before release. ON is immediate.](images/blk-classic.png)

## Where to find Configure

Open the block properties. With precision braking off, look for Configure under Block events. Here you can specify which detector states to wait for and how long to delay each event. On a simple layout you can start with the defaults.

![The badge counts four conditions and two non-zero delays across both directions.](images/blk-normal.png)

## Arrival and Arrived · Approaching or already there?

For A1 → B1, Arrival in B1 means approach. If left empty, the Hub can report approach on the final inbound section without a separate detector. Arrived confirms arrival. In Occupancy mode B1’s own detector must be active. All added conditions must also be true at the same time. An unknown state does not count as OFF.

![Forward · B1 waits for both #1005 OFF and #1006 ON. The diagram shows nearby sensors. Read the actual conditions in the list.](images/blk-config.png)

## Reverse and Leave · Which block do you edit?

Forward and Reverse follow the track reference. Use the entry direction at the destination and the exit direction at the source. For A1 → B1, Leave in A1 controls the departure event. Leave in B1 matters when the train departs from B1. A Leave delay can postpone both the departure event and completion of the leg.

![Reverse · B1 now expects #1006 ON and #1022 OFF. Copy overwrites the other direction without swapping sensor addresses. Check them afterwards.](images/blk-reverse.png)

## Adding a sensor

Choose Add sensor for the event, select the address and set ON or OFF. Require OFF on an adjacent section only if it will clear while the destination is still occupied. If the train spans both sections, the Hub may keep waiting for arrival.

![Choose the address by checking actual feedback. Use the bin icon to remove an unwanted row.](images/blk-sensors.png)

## Arrived delay · How far will the train travel?

At a scheduled stop, once the Arrived conditions are met, the Hub waits for the specified time before processing the event and issuing the stop command. Here 2000 ms means two seconds. At 50 mm/s the train travels about 100 mm in that time, plus braking distance. Start with 0 ms. Set the dwell time after arrival in the station task or sequential movement.

![2000 ms is an example only. The Arrival delay belongs to the approach event.](images/blk-delay.png)

## Why is the stop still delayed?

After removing condition rows, reset the Arrived delay separately in both directions. Select Save. If the train overshoots in only one direction, check that direction’s tab first.

![The Arrived list is empty, but 2000 ms still applies.](images/blk-default.png)

## 5. Reed / Point · A pulse as the train passes

Turn off Precision braking and select Reed / Point. Assign the locomotive to the starting block. Every subsequent block, including intermediate blocks, needs its own point sensor. The Hub can register a new ON pulse in the expected block even after the magnet has passed. OFF only tells you the magnet is away from the contact. The rear of the train may still be in the block.

![The reed contact detects the magnet. Allow for the distance from the magnet to the front of the train as well as braking distance.](images/blk-reed.png)

## Reed contacts and Configure · What still applies?

For a first test, leave conditions empty and set delays to zero. Reed mode does not wait for the custom Arrived sensor list to confirm an expected arrival, but the Arrived delay still applies. Leave sensor conditions and its delay are skipped. Arrival remains a separate approach event. The Hub tracks the train using its assignment and the expected route.

![Check both directions, especially after switching from Occupancy.](images/blk-zero.png)

## First test · A1 → B1

Test with one train on a clear route. First check the order of feedback in manual mode, then run Quick Route to B1. If the Hub waits, check Traffic control for the missing indication. After an emergency stop caused by an unexpected reed pulse, verify the physical train position, expected block, address and turnouts. Avoid clicking a sensor to simulate missing feedback. Resolve the cause before releasing the emergency stop.

## 6. Flow Editor · Where does the event come from?

B1’s own detector is #1006. When it turns on, the Hub receives #1006 ON. During manual driving, tracking may even move the locomotive to B1 on the diagram. Only a Hub-managed movement such as Quick Route or a sequential movement emits Train events. Configure tells the movement when a condition is met. Adding a detector there does not start a Flow by itself.

## Sensor event or Train event?

For sound on #1006 ON, including manual driving, connect Sensor event → Play Audio. To announce only a confirmed arrival of a train routed into B1, connect Train event → Play Audio, select arrived and filter by block B1. This works with Configure empty. Both branches can run during the same movement, so use only one for the same recording. Save and enable the Flow page.

## What do the other two inputs do?

Loco event watches speed, direction or function changes for a locomotive address. Block event reacts to changes in the recorded block state, such as a different locomotive assignment. To announce a specific locomotive’s arrival, filter Train event by both block and locomotive address.

## “Train approaching” · Announcement before B1

In conventional Occupancy mode open Configure for B1. In the entry direction, add a detector before B1 to Arrival, for example #1005 ON. Start with a delay of 0 ms. In the Flow Editor connect Train event → Play Audio. Select arrival under Event types and B1 under Blocks, then choose the announcement recording. The condition checks the current state. If #1005 is already active, the announcement may play immediately. Choose arrived to announce confirmed arrival in the block. The train may still be moving.

## Conventional Occupancy · “Train has departed” · A1 → B1

For departure, select the starting block A1 and leave in Train event. Connect Play Audio with a different recording. In conventional Occupancy mode, an empty Leave list means the Hub watches for previously occupied A1 to clear. Custom conditions and a delay can change the timing. If only the locomotive draws current, the last car may still be in A1.

## Occupancy · What happens with Configure empty?

On A1 → B1 the Hub can emit arrival for B1 on the last inbound segment. If there is no such segment, approach indicates the approach instead. You can select both on one Train event input. The approach indication may coincide with entry. B1’s arrived requires its own detector ON. A1’s leave requires previously occupied A1 to clear. Their order depends on track geometry and train length.

## Precision braking · Are Train events still sent?

Yes. The movement uses the defaults above. Custom Configure lists and delays do not change Train event timing in this mode. For an announcement specifically on #1005 ON before B1, use Sensor event. B1’s arrived confirms entry. Braking may still be in progress.

## Reed / Point · Which announcements can you expect?

Use arrived filtered to B1 for arrival. The Hub watches for the expected pulse and still applies the Arrived delay. It skips intermediate segment detection, so the default advance announcement may be absent. A custom Arrival condition can trigger arrival if the Hub sees it satisfied when checked. Use Sensor event directly for a short pulse. Repeated ON reports can replay the audio.

## Reed / Point · Departure from A1

Reed mode skips leave for block A1. Use afterLeave filtered to A1 for logical departure at the end of the leg. A segment can still emit leave, so the block filter matters. Neither afterLeave nor reed OFF confirms that the last car has cleared A1.
