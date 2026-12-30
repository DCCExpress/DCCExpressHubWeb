# Precision braking on the layout

Always run the braking trial with the locomotive alone as described in chapter 13. Here you plan where the whole train should stop. Set the target in the block. The Hub calculates when to brake using the direction of travel, detection settings and approved locomotive profile.

## Try it · When should Bobó start braking?

In this example the train front triggers the detector at the B1 boundary. Press Step once. At the blue marker the Hub commands zero speed, but the train keeps rolling. Step again to see where it stops. Orange marks the target and the thick line shows the train’s footprint. Compare the 400 and 600 mm blocks with the same train, then try the overshoot example.

## Why are there two braking distances?

The calibrated distance tells you how far the train front would enter the block if the Hub commanded zero speed immediately on detection. The actual distance represents a hypothetical test run. The drawing assumes constant deceleration. Speed is in mm/s and each example assumes a matching measured profile. On the real layout, check the calibration whenever you change cruising speed.

## Why start a new run after Stop?

Precision braking uses the stopping distance measured at cruising speed. After a stop between blocks, the train may have too little track left to reach that speed before braking begins. It could then stop short of or beyond the intended position. Check the train’s actual location and block assignment before starting a new run.

## 1. Does the whole train fit?

Usable block length must cover the locomotive, all wagons and the clearance margin. Here the minimum is 200 + 160 + 10 = 370 mm. A 360 mm train in a 400 mm block leaves 40 mm in total. Half the 10 mm margin, at least 5 mm, is required at each end. If only the locomotive triggers occupancy and 160 mm of wagons are leading, the front of the train is already that much farther into the block at detection. For a target of 395 mm the Hub uses 235 mm for the locomotive. In reverse the locomotive leads, so the Hub uses the full 395 mm. If both ends trigger occupancy, no wagon length is subtracted in either direction. Check the first stops in both directions after changing wagons because the load can affect the actual braking distance.

## 2a. Enable precision braking

Stop traffic, then click the gear icon on the right to open Settings. Under Automation detection mode, select Occupancy and switch on Precision braking (experimental).

![This enables precision braking for the entire layout. You can choose a stopping position for each block.](images/blk-settings.png)

## 2b. Open the selected block’s settings

Switch to edit mode and click the block on the layout where you want the train to stop. In this example, select C2. In the block properties, click the blue Stopping position button to open the stopping position dialog for that block.

![Look for the Stopping position button with the ruler icon above Advanced settings. Configure opens the block event settings.](images/blk-extra.png)

## 2c. Choose a stopping position for each direction

In the Stopping position dialog, set Forward and Reverse separately. The example shows a 360 mm train in the 400 mm block C2. Automatic · block end leaves 5 mm ahead and 35 mm behind. Center train leaves 20 mm at each end. For a custom distance, measure the front from the exit or the rear from the entry. An 85 mm offset would put part of this train outside the block.

![The orange marker shows the stopping point. Preview train changes only the preview. The setting applies to every train using the block. Check both directions, then click Save.](images/help-fit.png)

## 3. What does the Hub check?

Run CHECK with the locomotives on the layout. Inspect the starting block too. Stopping requires an approved profile for that direction and cruising step. Changing Cruising speed from 20 to 24 makes a step-20 measurement insufficient. See Locomotives → Precision Braking for training.

## Warning · A good trial can still leave too little room

Even an 8 mm overshoot is too much for a 5 mm gap. The Hub compares the absolute last error with the smaller end gap. Allow extra space for variation and enough approach track to reach cruising speed before the target block. Legacy block delays are retained but inactive in precision mode.

## CV4 · How can you shorten the braking distance?

The Hub decides when to command zero speed. CV4 (Deceleration) in the locomotive decoder controls how gradually the locomotive slows down after that command. Lowering the value makes the locomotive slow down faster, usually shortening the braking distance from the same initial speed. Raising it gives a gentler stop over a longer distance. Too low a value can make the train jerk to a halt.

## What if the train overshoots even when braking starts immediately?

If the train front triggers the detector at the entrance to a 400 mm block and you want to stop 5 mm before the exit, you have at most 395 mm to brake. If you measured 550 mm in the trial, the train would pass the target by 155 mm even with an immediate zero-speed command. Reduce CV4 or lower the cruising speed. The CV4 value does not specify a distance in millimetres.

## CV3 · Does the locomotive reach cruising speed?

CV3 (Acceleration) controls how quickly the locomotive gains speed. A higher value means gentler acceleration, so the locomotive needs more time and track to reach cruising speed. A lower value lets it reach that speed sooner. For a braking trial, the locomotive must reach cruising speed in both directions by the time the starting block clears (OFF). Speed measurement begins then and ends when the destination block becomes occupied (ON).

## Tip · Change one setting at a time

Check the decoder manual and record the original CV value. Make small adjustments. After changing CV4 or cruising speed, repeat the braking trial in each direction you use before resuming automatic operation. Follow the instructions under Locomotives → Precision Braking and use an isolated test track with enough room to stop. Allow a margin for the variation you see between trials.

## Where is the brake log?

Open Debug and select Brake log beside Refresh snapshot. The Hub keeps the last 30 precision stops in memory, newest first. The list refreshes every two seconds while open. Restarting the Hub clears it.

![The Brake log button is at the top of Runtime Debug. You can open the log without refreshing the snapshot.](images/brake-log-open.png)

## How fast was this run compared with the brake trial?

Find the locomotive name and address, destination block, direction and DCC step. Brake trial is the speed from the latest approved trial for that direction and step. Measured average covers this run from the departure detector clearing (OFF) to the destination detector activating (ON). Difference from trial shows how much faster (positive) or slower (negative) the run was. Values from −5% to +5% inclusive are green. Values outside that range are orange.

![BR110’s reference was 80 mm/s. The earlier run averaged 82 mm/s (+2.5%, green). The latest averaged 74 mm/s (−7.5%, orange). The Hub used 78 mm/s for timing.](images/brake-log.png)

## Why is there no coloured comparison?

The comparison requires the saved trial section. Follow the same path in either direction. A different route, missing distance or invalid OFF–ON interval gives an explanation instead of a percentage. With electrically detectable wagons and Entire train electrically detectable enabled, the wagons change the timing of the detector signals, so the Hub skips the comparison. Keep the detection setting accurate. If orange readings recur, check the load and the distance available for acceleration. The comparison itself does not adjust braking.

## How far does the train travel during a delay?

Planned hold runs from receipt of the occupancy report to the scheduled brake command, 1,600 ms in the example above. Add 2 ms of Timer lag and 5 ms of Command duration. At the Speed used for timing, Est. extra travel is 78 × 0.007 ≈ 0.55 mm. DCC 0 sent confirms that the command was sent. Check the actual stopping position on the layout.
