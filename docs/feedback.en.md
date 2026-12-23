# Occupancy or reed contacts?

Occupancy tells you whether a detectable vehicle is in a section. A reed contact reports when a magnet reaches one point. Choose the mode matching your hardware under Settings on the right.

## Try it · One train, two signals

Bobó pulls a car through B1. The yellow magnet sits under the locomotive. On both traces high means ON and low means OFF. The white line marks the current instant. Use Step to stop at the reed contact and then again when only the car is in B1. Switch on current draw for the car without moving the train. Only the upper trace changes. This example shows ideal signals without an OFF delay.

## Occupancy · Continuous feedback

With current detection the section stays occupied while a vehicle draws detectable current. This can detect stationary trains and provide an entry reference for precision braking. It requires separately monitored sections and reliable current pickup.

## Warning · When only the locomotive is detected

When pulling, the last wagon may still be on a turnout after the old block reports OFF. When pushing, a wagon may enter the next block well before the locomotive. Entire train electrically detectable cannot make wagons detectable. Check both ends in both directions.

## Reed / Point · Point detection

A magnet and contact can report a passing train without monitoring current along a section. The Hub tracks it using saved connections, locomotive position and reservations. A missed pulse or a locomotive moved by hand can invalidate tracking. OFF means the contact opened. Precision braking is unavailable in this mode.

![Sensor OFF delay postpones acceptance of a clear indication in milliseconds. Too much delay holds up the next train.](images/help-settings.png)

## Tip · Test before automation

Drive one train slowly from A1 to B1. Watch which address changes, then repeat in reverse. For brief OFF–ON transitions inspect the section boundary and pickup. Two occupied neighbours can be correct while the train spans both.

## CHECK · Clear or unknown?

Open CHECK on the top toolbar. ON and OFF are both known states. UNKNOWN means the Hub has no valid reading. In this example all nine blocks pass, but Sensors still reports an error. Two track elements refer to address 1. Check those addresses on the plan and the connection to the feedback module.

![Blocks is green but Sensors still has one unknown address. 304 and 305 identify the affected track elements.](images/guide-check.png)

## Recheck after fresh feedback

Once fresh feedback arrives, click Check again. A green result confirms the state is known. Test separately that a vehicle on each section triggers the correct address. Two detectors with swapped addresses can both send valid readings.

![The simulator now reports address 1 as well. The layout itself has not changed.](images/guide-checked.png)
