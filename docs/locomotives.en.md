# Locomotives – Setting up your fleet

Open LOCOS on the Layout Panel toolbar. Follow Csörgő 2182 to set up the controls, then see how the length of Szergej’s train affects a braking trial. Click any screenshot to inspect the fields at full resolution.

## Locomotive list and saving

Choose a locomotive on the left or click New locomotive. The blue outline marks the entry being edited. Clear Active on layout to keep a locomotive in the roster while hiding it from the controller. Delete removes the selected entry. Before closing, click Save and wait for confirmation.

![Roster on the left, seven tabs on the right, Save and Close below.](images/dlg-overview.png)

## General · Address, image and speed

Name and Select image identify the locomotive in LocoPanel. Enter the decoder’s actual DCC address under Address. Editing this field changes where the Hub sends commands. Programming the decoder address is a separate operation. Mirror flips the picture locally. Invert DCC command direction swaps forward and reverse commands and the interpretation of direction feedback.

![Minimum is the lowest stable step, Medium the intermediate setting, Cruising the step for automatic runs and braking trials, and Maximum the manual limit. All four use DCC steps.](images/loco-profile.png)

## Functions · Function keys and shortcuts

Find the function number in the decoder manual. Set the name and icon in that row. Pick up to five shortcuts under Loco Card. Momentary operates while held. On connect activates the function when connecting. Test sends a command to the locomotive. The selector at the top displays numbers, icons, text or icons with text.

![F2 sounds the horn on Csörgő. Check the mapping for each decoder.](images/loco-keys.png)

## Binding · Assigning functions and choosing unique names

A binding identifies what a function does. Open the Functions tab for Csörgő. In the F2 row, click the three dots next to Binding. If the role already exists, select Short horn. To create a role, click Add and enter a unique name under Name. Click OK, then Save in the locomotive window.

![The blue outline marks the selected row. ID 3 identifies Short horn. On Csörgő, F2 operates the horn.](images/dlg-binding.png)

Names must be unique in the shared list. The Hub ignores capitalization and spaces at either end of a name. Short horn and SHORT HORN therefore conflict. If the new row is for a long blast, rename it Long horn. To reuse the existing role, delete the extra row you just added and select the original.

![Both conflicting fields are red. OK becomes available once you resolve the conflict.](images/dlg-binding-duplicate.png)

On another locomotive, the short horn may be F5. Select the same Short horn binding in its F5 row. Flow and movement events use the binding ID. For two short blasts, select the same binding in two Pulse rows. Chapter 17 shows how to time them.

In older lists, the first occurrence keeps its name. The Hub appends the binding ID to later duplicates, for example Short horn #4. Existing assignments stay intact. Review the names and save the list.

## Advanced settings · Train dimensions

Choose Train type. Enter the length of the locomotive in Locomotive length (mm) and the combined length of all wagons, excluding the locomotive, in Total wagon length (mm). For a 200 mm Szergej and two 80 mm wagons, enter 200 and 160 respectively. The train is 360 mm long. In the direction of the Forward arrow, the locomotive either pulls (Pull) or pushes (Push) the wagons. The lengths stay the same in both cases.

![Train clearance margin is a separate allowance. Enable Entire train electrically detectable only if the last vehicle reliably maintains occupancy. Otherwise wagons may still be in the block after OFF.](images/dlg-train.png)

## Mechanical counters · Distance and operating hours

Kilometre counter and Operating hours belong to this locomotive. Calibrated maximum speed sets the scale for the km/h display. Use the LocoPanel gear to choose the speed unit and change counter visibility, size and decimal places. Last run / stopped at shows the most recently recorded time.

![120 km/h calibrates the display. Set DCC steps under General.](images/loco-values.png)

## Precision Braking · Do I need to adjust the decoder before the trial?

You can usually keep the current settings for the first trial. A CV (Configuration Variable) is a numbered setting stored in the decoder. The number identifies the setting and its value determines how the locomotive behaves. During the trial, you measure where the front of the train stops. The Hub uses the distance you enter to calculate how long to wait after detection before commanding zero speed. CV3 and CV4 help explain the behaviour you see.

## CV3 – Is there enough track to accelerate?

CV3 (Acceleration) controls how quickly the locomotive gains speed. A higher value means it takes longer to reach cruising speed. A lower value means it gets there sooner. If the locomotive is still accelerating at the target block detector, the measurement can be misleading. Try a longer approach first. Reduce CV3 only if you also want the locomotive to accelerate faster on other runs.

## CV4 – Why does the locomotive keep rolling after the zero-speed command?

CV4 (Deceleration) controls how gradually the locomotive slows down. From the same speed, a higher value usually gives a gentler stop over a longer distance. A lower value gives a firmer stop over a shorter distance. If the train overshoots even when the Hub commands zero speed as soon as it enters the block, try a lower cruising speed or reduce CV4. Record the original value first. Change one setting at a time, then repeat the trial in each direction you use.

## Choose a route for the braking trial

This experimental trial sends real speed commands without reserving a route. Use only a physically isolated, clear, supervised test track with emergency stop within reach. Save the locomotive settings. In Select Route check the start, Via path, direction and return route. The destination occupancy sensor provides the reference. Trials are unavailable in reed mode.

![A1 to C1 can run via B1 or B2. Compare Via and check Return for a route back.](images/dlg-route.png)

## Two different distances

The Hub measures speed on every pass. Enter the distance travelled from the moment the starting block clears (OFF) until the destination becomes occupied (ON) in Travel distance. OFF must come first in both directions. If the two occupancy signals overlap, choose a longer approach. The trial does not use a saved speed calibration. When you change routes, enter the distance for the new route.

![The example uses 2110 mm between sensor events. After stopping, follow the outer red arrows and measure from the entry boundary to the front of the train. Measure from the left in C and from the right in A. Enter positive millimetres in both directions.](images/dlg-geometry.png)

## Why is Start trial disabled?

Desired front clearance is the gap between the train front and the block end. A 360 mm train in a 400 mm block leaves only 40 mm for both ends together. The requested 200 mm front gap cannot fit. Check both blocks. The train must reach cruising speed before entering. Confirm isolation only when the conditions are actually met.

![The warning applies to a new trial. A previously approved profile may still be visible.](images/dlg-trial.png)

## Measure and approve

ARRIVED means the destination detector has triggered. Wait for a complete stop, then enter how far the train entered the block. Positive Last error means overshoot, negative means stopping short. If prompted, measure again. If the Hub blocks the entry, check the value, travel distance and order of sensor events. OK records the measurement and may start the return run. OK – Approved accepts the result and ends training. Abort cancels the trial.

![Szergej’s saved profile has three trials per direction. Next hold is the delay before the speed-zero command. At step 20 it is 2.881 s forward and 6.960 s in reverse.](images/dlg-profile.png)

## Decoder CV · Read history

Check the locomotive name and DCC address. CV8 identifies the manufacturer and CV7 the version. Open Read history and star the reading you want as the baseline. The Hub stores this choice under the locomotive ID, so it survives a change of DCC address. Click the star again to clear the selection.

![This PROG reading contains 7 of 8 values (Partial). The down arrow downloads a JSON file. The bin deletes the saved reading and leaves the decoder unchanged. Deleting the starred reading also clears the baseline selection.](images/dlg-history.png)

## How do I compare two readings?

Choose Compare on another reading. Stored baseline shows the starred values, Selected reading shows the values you chose to compare and Last read shows the latest read values. Orange ↑ means higher than the baseline and teal ↓ means lower. A dash means no value is available. Comparing readings does not write to the decoder.

![On Szergej, CV3 fell from 20 to 10 and CV5 rose from 190 to 200. CV4 stayed at 15. CV2 has no baseline, so the value 0 appears without an arrow.](images/dlg-compare.png)

## Program decoder · PROG and range reads

In PROG mode place only the selected locomotive on the isolated programming track. The Hub checks the address before an operation. Read CV requests one value. Read 10 common CVs reads ten common settings. First CV and Last CV define an inclusive range. Check the count on Read range before starting.

![The range 1–29 covers 29 CVs. Write CV changes the decoder.](images/dlg-program.png)

## POM · Main track and bit editor

POM targets the selected DCC address. Reading requires a station that supports RailCom feedback and a decoder with RailCom enabled. No reply results in a timeout. POM writes are not verified automatically. Do not change the locomotive address in POM. Expand the arrow next to the CV name for help. Consult the decoder manual before writing.

![Example input DEC 20 = HEX 0x14 = BIN 00010100. Bits b4 and b2 are set. This example was not written to the decoder.](images/dlg-bits.png)

## Statistics · Fleet comparison

The four figures at the top cover the whole fleet. In Fleet comparison choose distance or operating hours. Daily covers the current server session and Total shows accumulated values. The chart here is sorted by Total km.

![Bobó leads with 549.11 km, followed by Szergej with 540.67 km.](images/dlg-rank.png)

## Check a single locomotive

Scroll below the chart and find the locomotive by name and address. The four columns show session and lifetime values side by side. Fleet total includes all listed locomotives, including inactive ones.

![Row #12 shows 22.4 operating hours. The six locomotives together have 62.42 hours.](images/dlg-numbers.png)
