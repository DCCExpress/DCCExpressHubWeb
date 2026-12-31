# Locomotives – Setting up your fleet

Open Locos and Wagons on the layout toolbar. Follow Csörgő to set up functions and Bobó to assemble a train. Always run the brake trial with the locomotive alone. Click a screenshot to enlarge it.

## Locomotive list and saving

Choose a locomotive on the left or click New locomotive. The blue outline marks the entry being edited. Clear Active on layout to keep a locomotive in the roster while hiding it from the controller. Delete removes the selected entry. Before closing, click Save and wait for confirmation.

![Roster on the left, seven tabs on the right, Save and Close below.](images/dlg-overview.png)

Drag a card to its new position. On a touchscreen, use the dotted handle on the left. Hold near the top or bottom of the list to scroll. Release inside the blue outline or press Esc to cancel the drag. With a keyboard, focus the handle and use the up and down arrows. Select Save to keep the new order.

![The dashed outline opens a space exactly the size of the M41 card.](images/loco-reorder.png)

## General · Address, image and speed

Name and Select image identify the locomotive in LocoPanel. Enter the decoder’s actual DCC address under Address. Editing this field changes where the Hub sends commands. Programming the decoder address is a separate operation. Mirror flips the picture locally. Invert DCC command direction swaps forward and reverse commands and the interpretation of direction feedback.

![Minimum is the lowest stable step, Medium the intermediate setting, Cruising the step for automatic runs and braking trials, and Maximum the manual limit. All four use DCC steps.](images/loco-profile.png)

Next to Speed profile, CC shows the speed step mode the command station reports for this DCC address. The CV29 badge uses the most recent successful CV29 read saved in this locomotive’s history. Later reads of other CVs leave it unchanged. Opening the editor does not initiate a decoder read.

In the example above, CC: 128 and CV29: 28/128 agree. Bit 1 of CV29 distinguishes 14 steps from 28/128 steps. It cannot tell 28 and 128 apart. A grey question mark means data is unavailable. For example, DCC-EX does not report the step count. The Hub checks for a mismatch only when both values are known.

If you see an orange triangle, hover over the CV29 badge to check the time of the read and the actual CV value. After replacing or reprogramming the decoder, read CV29 again on the Decoder CV tab. If the warning persists, check the speed step mode for this address on the command station.

![The station reports 128 steps. The CV29 value read from the decoder is 4, which indicates 14-step mode.](images/loco-cv29-warning.png)

At the bottom of General, use Notes to record the decoder model, horn key or last service date. The expand icon opens the same text in a larger editor. Done, X and Esc return to the draft. Select Save in the locomotive editor to keep the changes. The notes stay with the locomotive when you change its address.

![Done returns to the locomotive editor. Select Save there to keep these sample notes.](images/guide-notes.png)

## Functions · Function keys and shortcuts

Find the function number in the decoder manual. Set the name and icon in that row. Pick up to five shortcuts under Loco Card. Momentary operates while held. On connect activates the function when connecting. Test sends a command to the locomotive. The selector at the top displays numbers, icons, text or icons with text.

![F2 sounds the horn on Csörgő. Check the mapping for each decoder.](images/loco-keys.png)

LocoNet over TCP or serial supports F0–F28. For F9–F28 the station must accept OPC_IMM_PACKET. The Hub sends a whole group at once (F9–F12, F13–F20 or F21–F28). After connecting, the first command in a group can switch off other functions in that group whose state is still unknown. Check the effect on the locomotive. A highlighted button alone cannot confirm that the decoder responded.

## Binding · Assigning functions and choosing unique names

A binding identifies what a function does. Open the Functions tab for Csörgő. In the F2 row, click the three dots next to Binding. If the role already exists, select Short horn. To create a role, click Add and enter a unique name under Name. Click OK, then Save in the locomotive window.

![The blue outline marks the selected row. ID 3 identifies Short horn. On Csörgő, F2 operates the horn.](images/dlg-binding.png)

Names must be unique in the shared list. The Hub ignores capitalization and spaces at either end of a name. Short horn and SHORT HORN therefore conflict. If the new row is for a long blast, rename it Long horn. To reuse the existing role, delete the extra row you just added and select the original.

![Both conflicting fields are red. OK becomes available once you resolve the conflict.](images/dlg-binding-duplicate.png)

On another locomotive, the short horn may be F5. Select the same Short horn binding in its F5 row. Flow and movement events use the binding ID. For two short blasts, select the same binding in two Pulse rows. Chapter 17 shows how to time them.

In older lists, the first occurrence keeps its name. The Hub appends the binding ID to later duplicates, for example Short horn #4. Existing assignments stay intact. Review the names and save the list.

## Wagons · Add wagons to the roster

Open Wagons next to Locos on the layout toolbar. Create one entry per physical wagon. Under Add, choose New wagon or a template. The Tillig 01500 template adds two white Hbis-tt vans and one Sgmmns container wagon in one step.

![With an empty roster, the templates also appear in the centre. Choose Tillig 01500 for the three freight wagons.](images/wagon-add.png)

The name and item number can repeat. Give the two white vans distinct wagon codes such as TH01 and TH02. TH01 and th01 count as the same code. Duplicate assigns a fresh code to the copy. Click a passenger or freight group heading to expand or collapse it.

Choose the type and measure the length over buffers in millimetres. Check the 118 mm default in the 01500 template against your own wagons. You can save a wagon without a length and couple it once you enter the measurement. Use the picture icon to upload a photo and the expand icon beside Notes for a larger editor. Click Save in Wagons.

![After coupling, Bobó #18 · Car 1 opens the locomotive’s Consist tab. TH01 is closest to the locomotive. Save any edits before using this shortcut.](images/wagon-catalog.png)

On the Statistics tab, each coupled wagon accumulates the locomotive’s running time and estimated distance while it moves. Solo brake trials are excluded. Three wagons travelling 1 km together add 3 km to the fleet total. Total wagon length includes uncoupled wagons too.

![The five wagons total 778 mm. Use Consist to check the length of Bobó’s train.](images/wagon-statistics.png)

## Consist · Assemble a train

Run the brake trial with the locomotive alone. Then couple the wagons and select Bobó in Locos. On the Consist tab, set the train type, the length of the locomotive alone and the train clearance margin. In Couple wagon, search by name or code. Start with the wagon nearest the locomotive and work outwards.

![SZ01 is greyed out because it belongs to Szergej. To transfer it, uncouple it there and save before selecting the new locomotive.](images/wagon-couple.png)

Add TH01, TH02 and TH03 in order. Drag a row by its handle or use the arrows. The first row always represents the wagon next to the locomotive. Check the codes on the diagram. Bobó measures 115 mm and the three 118 mm wagons add 354 mm. The train measures 469 mm and needs at least 499 mm of usable block length with a 30 mm margin.

![With Pull selected, Bobó leads in forward travel. TH01 is first in the list and immediately to the left of the locomotive in the diagram.](images/dlg-train.png)

Pull and Push describe forward travel. Choose Push if the wagons lead when the locomotive runs forward. Leave the switch and wagon order unchanged when reversing. The Hub swaps pulling and pushing automatically. Enable Entire train electrically detectable only if both ends reliably trigger occupancy. If only the locomotive is detected, the Hub reduces its available travel by the length of the leading wagons. Chapter 14 explains the stop calculation.

![With Push selected, TH03 enters first in forward travel. The total length stays the same. Save the actual configuration. Changing wagons preserves the approved locomotive profile.](images/wagon-push.png)

Use × to uncouple one wagon or Uncouple all to remove the whole set. Uncouple a wagon and save the locomotive before changing its length or deleting it. If you have no roster, enter Total wagon length manually. Coupling the first wagon replaces the manual value. Uncoupling the last resets it to 0 mm.

## Mechanical counters · Distance and operating hours

Kilometre counter and Operating hours belong to this locomotive. Calibrated maximum speed sets the scale for the km/h display. Use the LocoPanel gear to choose the speed unit and change counter visibility, size and decimal places. Last run / stopped at shows the most recently recorded time.

![120 km/h calibrates the display. Set DCC steps under General.](images/loco-values.png)

## Precision Braking · Test the locomotive alone

Uncouple all wagons. Leave the saved wagon length and Pull or Push setting in place. The Hub learns how the locomotive stops in both directions at its saved cruising speed. Couple the wagons again once training is complete.

If there is no approved profile for the cruising speed, run a new trial. Start trial clears previous measurements for the selected DCC step. Changing wagons alone does not require a new trial.

You can usually keep the current decoder settings for the first trial. A CV is a numbered decoder setting. CV3 controls acceleration and CV4 controls deceleration.

## CV3 – Is there enough track to accelerate?

CV3 (Acceleration) controls how quickly the locomotive gains speed. A higher value means it needs more track to reach cruising speed. In both end blocks, check that the locomotive has enough room to accelerate from its stopping point before the block clears. If space is tight, try a longer starting block first. Reduce CV3 only if you also want faster acceleration on other runs.

## CV4 – Why does the locomotive keep rolling after the zero-speed command?

CV4 (Deceleration) controls how gradually the locomotive slows down. From the same speed, a higher value usually gives a gentler stop over a longer distance. A lower value gives a firmer stop over a shorter distance. If the train overshoots even when the Hub commands zero speed as soon as it enters the block, try a lower cruising speed or reduce CV4. Record the original value first. Change one setting at a time, then repeat the trial in each direction you use.

## Where do I set the model scale?

Set the layout scale in the Hub launcher. The braking trial uses it to convert measured speed. At TT scale, 100 mm/s on the layout corresponds to 43.2 km/h. Enter distances in millimetres measured on the layout. Changing scale preserves braking profiles and leaves the locomotive’s calibrated maximum speed unchanged.

## Choose a route for the braking trial

This experimental trial sends real speed commands without reserving a route. Use only a physically isolated, clear, supervised test track with emergency stop within reach. Save the locomotive settings. In Select Route check the start, Via path, direction and return route. The destination occupancy sensor provides the reference. Trials are unavailable in reed mode.

![A1 to C1 can run via B1 or B2. Compare Via and check Return for a route back.](images/dlg-route.png)

## Two different distances

Important! In both directions, the locomotive must reach cruising speed by the time the starting block clears (OFF) and maintain it until the destination block becomes occupied (ON). If it is still accelerating after OFF, the measured average speed will be too low. Allow more room for acceleration before OFF.

The Hub measures speed on every pass. Enter the distance travelled from the moment the starting block clears (OFF) until the destination becomes occupied (ON) in Travel distance. OFF must come first in both directions. If the two occupancy signals overlap, choose a longer measuring section. The trial does not use a saved speed calibration. When you change routes, enter the distance for the new route.

![The middle arrow represents the 2110 mm of travel between sensor events. After stopping, follow the outer red arrows. Measure from the dashed entry boundary to the leading end of the locomotive, leftwards in A and rightwards in C. Enter positive millimetres in both directions.](images/dlg-geometry.png)

## Why is Start trial disabled?

Both end blocks must accommodate the locomotive and the desired clearance ahead of it. Here a 200 mm locomotive plus 220 mm of clearance requires 420 mm, but each block is only 400 mm long. For the rest of the example we set the clearance to 20 mm, giving a target 380 mm from entry. The orange reminder by itself does not prevent you from starting the trial.

![The warning below Travel distance reminds you to reach cruising speed by the OFF signal. Check each warning. Tick the confirmation box only after uncoupling all wagons and isolating the test track.](images/dlg-trial.png)

## Baselines, fine-tuning and approval

1. Baseline. The Hub commands speed zero at the first entry. ARRIVED means the detector has triggered. Wait for a complete stop, measure the distance from entry, enter it and press OK. The locomotive stays stopped. Continue trial starts the return trip. The opposite direction gets its own baseline.

2. Fine-tuning. On later passes the Hub delays the zero-speed command. Enter the distance you measured. For a target of 380 mm and a stop at 360 mm, enter 360. The displayed error of −20 mm means the locomotive stopped short. A positive error means an overshoot. Both baselines stay fixed.

![The reverse baseline is 125 mm. The locomotive reached 380 mm on this fine-tuning pass, giving zero error.](images/dlg-solo-fine.png)

3. Protective stop. If the approach speed differs from that direction’s baseline speed by more than 5%, the Hub brakes immediately. Choose Skip measurement to preserve both directions’ results. The locomotive stays stopped until you press Continue trial.

![Here the approach speed was 51.6 mm/s instead of 48. If the difference persists, select Request new baseline after skipping. The Hub replaces that direction’s measurements only when you record the new baseline.](images/dlg-solo-guard.png)

4. Approval. Record a baseline and at least one fine-tuning stop in each direction. Complete any additional verification the Hub requests. OK-APPROVED saves the profile including the last measurement. If you already pressed OK, select Finish. Abort discards the current training session.

![The approved example has two measurements per direction. Next hold is the delay before speed zero for the trial target. In automatic operation the Hub recalculates the delay for the actual train and block.](images/dlg-profile.png)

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

## Accessory decoder · Set DCC address

For DCC-EX, LocoNet or Z21, open Set DCC address on the programming page. Check for other devices that might switch unexpectedly at the new address. Put the accessory decoder into programming mode as described in its manual. Enter the address and press either direction button to send a switching command on MAIN. Check the decoder’s response. This sets an accessory address. Use the programming track to change a locomotive address.
