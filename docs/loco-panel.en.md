# LocoPanel – Driving locomotives

Use the left panel to access all functions of one locomotive or see several locomotives as cards. Follow the lights, engine sound and horn of Csörgő 2182 at address 10 from setup to the controls.

## 1. Click the locomotive image to choose a train

Open Layout Panel. Click the locomotive image at the top left and choose from the list. Check the name and DCC address, especially if two locomotives look alike. If one is missing, open Locomotives with LOCOS in the toolbar and check Active on layout.

![The blue outline marks the selected Csörgő. Szergej has address 12.](images/loco-choose.png)

## 2. Full controls and corner icons

The gear on the left opens counter settings. The four squares on the right switch to cards. A marks the locomotive’s A end. When Orientation is visible, Normal and Reversed describe how the locomotive sits on the track. Only change this when stationary and free of any active task or reservation.

![Estimated km/h appears above distance and operating hours. Of F0–F28, the blue F0 and F1 are active.](images/loco-control.png)

## 3. Speed, direction and stopping

Use the slider for fine control. The 5–100 buttons request a percentage of maximum speed. With a maximum of 80 DCC steps, 40 requests step 32. Reverse and Forward select direction. Stop before changing direction. Stop sets the selected locomotive’s speed to zero. Emergency controls the command station’s emergency stop and can affect other trains.

## 4. Loco Card – several trains at a glance

Click an empty area of a card to select it. A green outline marks the selection. The arrows choose direction and the square stops that card’s locomotive. The number at the top right shows the DCC speed step set with the slider. The bottom line shows Manual or the current task. Use the sliders icon at the top right of the panel to return to full controls.

![The light and engine are blue on Csörgő. The horn is off. F3 and F4 still work without custom icons.](images/loco-compact.png)

## 5. Where do the image, name and speed come from?

Open LOCOS → Locomotives → General and select the locomotive. Select image, Name and Address supply both views. Maximum speed limits manual driving. Cruising speed is used for automatic and semi-automatic runs. Mirroring the image affects only this browser. Invert DCC command direction reverses the direction sent to the decoder.

![Csörgő uses cruising step 20 and maximum step 100.](images/loco-profile.png)

## 6. Functions and five shortcuts

Under Locomotives → Functions, Name sets the label, Binding assigns a role and Icon sets the image. Select up to five functions in the Loco Card column. At 5 / 5, clear one first. Momentary functions stay active while held. On connect activates a function when connecting. Test can send a real command.

![On this locomotive F2 is the horn, with Loco Card and Momentary checked. F2 may have a different role on another decoder.](images/loco-keys.png)

## 7. Choose and display an icon

Click the Icon cell in the function row. Pick a Built-in symbol or use My icons. Colors changes the colour scheme. Clear icon removes the assignment. After OK, save the locomotive too. If the full panel still shows F numbers, switch from Default to Icon, Icon + text or Text at the top of Functions.

![Headlight, Engine and Horn are the first three symbols used on the example card.](images/loco-icons.png)

## 8. What Icon + text looks like

The browser remembers this display mode. The name and icon still come from each locomotive’s settings. The star beside the horn marks a momentary function.

![The first five buttons on Csörgő. Kürt (horn) appears in the F2 position.](images/loco-legend.png)

## 9. Counter display settings

The gear controls the shared panel display. Show Km displays distance and Show Worktime displays operating hours. Show daily values counts from the last Hub server startup. If the server started at noon, the session begins at noon. Switch it off for lifetime totals.

![Integer digits and Digit height set the number of whole digits and their height. The two Decimals fields set precision separately. Red fractional drums highlights decimal places in red.](images/loco-settings.png)

## 10. Counters for one locomotive

Under Locomotives → Mechanical counters you can find the selected locomotive’s distance and operating hours. Calibrated maximum speed is used to calculate the speed display. With a maximum DCC step of 100 and a calibrated maximum of 120 km/h, step 20 displays 24 km/h. This is an estimate.

![If a counter is missing, first check its visibility under the panel’s gear icon.](images/loco-values.png)
