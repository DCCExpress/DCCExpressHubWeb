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

## Binding · Using functions in response to Flow events

Click the three dots under Binding in row F2. Select Kürt (horn), then OK and Save. If another locomotive uses F5 for its horn, assign the same role to F5 there. An action triggered by a Flow event can request the horn by role. The Hub looks up the correct F number for that locomotive. Connect the event and action in the Flow editor. The upcoming Flow guide will cover this in detail.

![ID 3 identifies the horn role. On Csörgő it maps to F2. Add creates a new role.](images/dlg-binding.png)

## Advanced settings · Train dimensions

Choose Train type. Enter the length of the locomotive in Locomotive length (mm) and the combined length of all wagons, excluding the locomotive, in Total wagon length (mm). For a 200 mm Szergej and two 80 mm wagons, enter 200 and 160 respectively. The train is 360 mm long. In the direction of the Forward arrow, the locomotive either pulls (Pull) or pushes (Push) the wagons. The lengths stay the same in both cases.

![Train clearance margin is a separate allowance. Enable Entire train electrically detectable only if the last vehicle reliably maintains occupancy. Otherwise wagons may still be in the block after OFF.](images/dlg-train.png)

## Mechanical counters · Distance and operating hours

Kilometre counter and Operating hours belong to this locomotive. Calibrated maximum speed sets the scale for the km/h display. Use the LocoPanel gear to change counter visibility, size and decimal places. Last run / stopped at shows the most recently recorded time.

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

The central Travel distance is the distance travelled from start block OFF to destination ON. It can differ from the length of B. Overlapping occupancy requires speed calibration in both directions at this step. After stopping, follow the outer red arrows. Measure from the destination entry boundary to the leading end of the train. Enter positive millimetres in either direction.

![In this example the train travels 2110 mm between events. Measure from the left in C and from the right in A.](images/dlg-geometry.png)

## Why is Start trial disabled?

Desired front clearance is the gap between the train front and the block end. A 360 mm train in a 400 mm block leaves only 40 mm for both ends together. The requested 200 mm front gap cannot fit. Check both blocks. The train must reach cruising speed before entering. Confirm isolation only when the conditions are actually met.

![The warning applies to a new trial. A previously approved profile may still be visible.](images/dlg-trial.png)

## Measure and approve

ARRIVED means the destination sensor triggered. Wait for a complete stop before entering the measurement. OK records it and continues training, so expect a return run. OK – Approved accepts the result and ends training. Abort discards the current trial. Positive Last error means overshoot, negative means stopping short. Also check the remaining physical clearance.

![Szergej’s saved profile has three trials per direction. Next hold is the delay before the speed-zero command. At step 20 it is 2.881 s forward and 6.960 s in reverse.](images/dlg-profile.png)

## Decoder CV · Read history

Check the name and DCC address. CV8 helps identify the manufacturer and CV7 the version. Stored baseline shows the saved reference. Last read shows the latest reading. A dash means no value is available. Read history lists reads saved for this locomotive. If interrupted, only values already received are recorded.

![No saved reads are available here for Szergej. Click a row to open its CV.](images/dlg-history.png)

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
