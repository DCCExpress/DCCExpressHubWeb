# Sequential movement

A sequence sets the departure direction and stops for each block. Follow the first four rows of the example, A1 → B1 → C1 → B2. The train reverses at C1 and returns on a different track.

## 1. Create or edit a sequence

Open Movements → Sequential on the right. Select New or use the purple pencil to edit a saved sequence. Expand the card with the chevron to review stops. IDLE means the sequence is not running. The green triangle requests a start.

![ENABLED counts enabled sequences. The blue double arrow marks a repeating sequence.](images/sequence-list.png)

## 2. Build the block list

Enter a Name and switch on Enabled. Choose the starting Block and set Depart to the direction the train leaves that block. The next row offers destinations based on saved routes. Add block appends a row. The train uses the locomotive’s configured cruising speed.

![Leave A1 and B1 in Forward. The train still enters C1 in Forward, but row 3 needs Reverse to leave for B2.](images/sequence-editor.png)

## 3. Pass through or wait

In Stop / wait, Pass means no scheduled stop. Fixed wait uses the seconds in Fixed (s). Random wait picks a duration between Min (s) and Max (s). The example waits 10 seconds at B1. To reverse at C1 without a pause, select Fixed wait and enter 0 seconds. The train still stops to change direction.

![Row 2 uses Fixed wait. Min and Max are editable only for Random wait.](images/sequence-wait.png)

## 4. Run once or repeat

The train stops in the last block. To repeat, end at the starting block and click Restart Sequence. In the example row 11 is A1 again. On restart the train observes the first row’s wait. Remove the restart row before adding more blocks. Save sequence stores the plan.

## 5. Choose where to start

The green triangle starts with the locomotive assigned to the first block. If it is elsewhere, use the three-dot menu to choose a mode and locomotive. Start from current block joins the sequence at its present position. B1 appears several times, so choose the intended occurrence. Go to starting block first drives the locomotive to the first block and then starts the sequence. This requires a route to the start.

![Choose row 2 to leave B1 for C1. Row 6 leaves the same block for C2.](images/sequence-modes.png)

## 6. Save sequence is disabled

Read the row numbers and direction in the orange warning. Rows 1–2 have no single forward route from A1 to A2. Check Depart and the saved entries under Routes. Choose a reachable next block. When joining two separate routes, schedule a stop in their shared block. Pass requires a single saved route covering the whole uninterrupted section.

![Pick a new destination in Reachable block. This route warning alone does not indicate occupancy.](images/sequence-warning.png)

## 7. If the train will not start

Check that the sequence is enabled, the locomotive has exactly one assigned block and another movement is not controlling it. With precision braking, check the calibrated cruising speed and block lengths too. If the sequence is running, look under Traffic control → Why waiting? for the reason. SwitchMan shows who holds a turnout lock.

## 8. End a sequence

Use the flag (Finish) to request an end at the next block. Stop interrupts the sequence and may leave the train between blocks. Abort requests an emergency stop. Before starting again, check the actual train position and occupancy feedback.
