# Precision braking on the layout

The trial measures how the locomotive stops. The block defines where you want it to stop. The entry sensor and configured cruising speed connect the two.

## Try it · When should Bobó start braking?

In this example the train front triggers the detector at the B1 boundary. Press Step once. At the blue marker the Hub commands zero speed, but the train keeps rolling. Step again to see where it stops. Orange marks the target and the thick line shows the train’s footprint. Compare the 400 and 600 mm blocks with the same train, then try the overshoot example.

## Why are there two braking distances?

The calibrated distance tells you how far the train front would enter the block if the Hub commanded zero speed immediately on detection. The actual distance represents a hypothetical test run. The drawing assumes constant deceleration. Speed is in mm/s and each example assumes a matching measured profile. On the real layout, check the calibration whenever you change cruising speed.

## 1. Does the whole train fit?

Usable block length must cover the locomotive, all wagons and the clearance margin. Here the minimum is 200 + 160 + 10 = 370 mm. A 360 mm train in a 400 mm block leaves 40 mm in total. Half the 10 mm margin, at least 5 mm, is required at each end.

## 2. Choose a stopping position

Choose Settings → Occupancy → Precision braking. In edit mode select the block and Stopping position. Automatic targets the exit, leaving 5 mm ahead and 35 mm behind. Centring leaves 20 mm at each end. Measure the front from the exit or the rear from the entry. An 85 mm offset would put part of this train outside the block.

![Preview train is an example. The rule applies to every train using the block. Check both directions and save the dialog and layout.](images/help-fit.png)

## 3. What does the Hub check?

Run CHECK with the locomotives on the layout. Inspect the starting block too. Stopping requires an approved profile for that direction and cruising step. Changing Cruising speed from 20 to 24 makes a step-20 measurement insufficient. See Locomotives → Precision Braking for training.

## Warning · A good trial can still leave too little room

Even an 8 mm overshoot is too much for a 5 mm gap. The Hub compares the absolute last error with the smaller end gap. Allow extra space for variation and enough approach track to reach cruising speed before the target block. Legacy block delays are retained but inactive in precision mode.
