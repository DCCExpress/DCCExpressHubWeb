# Occupancy or reed contacts?

Occupancy tells you whether a detectable vehicle is in a section. A reed contact reports when a magnet reaches one point. Choose the mode matching your hardware under Settings on the right.

## Occupancy · Continuous feedback

With current detection the section stays occupied while a vehicle draws detectable current. This can detect stationary trains and provide an entry reference for precision braking. It requires separately monitored sections and reliable current pickup.

## Warning · When only the locomotive is detected

When pulling, the last wagon may still be on a turnout after the old block reports OFF. When pushing, a wagon may enter the next block well before the locomotive. Entire train electrically detectable cannot make wagons detectable. Check both ends in both directions.

## Reed / Point · Point detection

A magnet and contact can report a passing train without monitoring current along a section. The Hub tracks it using saved connections, locomotive position and reservations. A missed pulse or a locomotive moved by hand can invalidate tracking. OFF means the contact opened. Precision braking is unavailable in this mode.

![Sensor OFF delay postpones acceptance of a clear indication in milliseconds. Too much delay holds up the next train.](images/help-settings.png)

## Tip · Test before automation

Drive one train slowly from A1 to B1. Watch which address changes, then repeat in reverse. For brief OFF–ON transitions inspect the section boundary and pickup. Two occupied neighbours can be correct while the train spans both.
