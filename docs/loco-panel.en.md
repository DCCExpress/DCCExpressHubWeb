# LocoPanel – Driving locomotives

Use the left panel to access all functions of one locomotive or see several locomotives as cards. Follow the lights, engine sound and horn of Csörgő 2182 at address 10 from setup to the controls.

## 1. Click the locomotive image to choose a train

Open Layout Panel. Click the locomotive image at the top left and choose from the list. Check the name and DCC address, especially if two locomotives look alike. If one is missing, open Locomotives with LOCOS in the toolbar and check Active on layout.

![The blue outline marks the selected Csörgő. Szergej has address 12.](images/loco-choose.png)

## 2. Full controls and corner icons

The gear on the left opens LocoPanel settings. The four squares on the right switch to cards. A marks the locomotive’s A end. When Orientation is visible, Normal and Reversed describe how the locomotive sits on the track. Only change this when stationary and free of any active task or reservation.

![Estimated km/h appears above distance and operating hours. Of F0–F28, the blue F0 and F1 are active.](images/loco-control.png)

## 3. Speed, direction and stopping

In manual mode, use the slider for fine control. The 5–100 buttons request a percentage of maximum speed. With a maximum of 80 DCC steps, 40 requests step 32. Reverse and Forward select direction. Stop before changing direction. Stop sets the selected locomotive’s speed to zero. Emergency controls the command station’s emergency stop and can affect other trains.

## Automatic and semi-automatic control

LocoPanel and the cards switch views for each locomotive. A blue Automatic badge identifies a sequence. A purple Semi-automatic badge identifies a Quick Route. The route and run status replace the slider, percentage presets and manual direction buttons. The Hub uses the locomotive’s configured cruising speed and manages braking and waits. The speed display and function buttons remain available.

![Szergej at address 12 is on the second route at DCC step 24. F0 and F1 are active.](images/loco-auto-panel.png)

## Which locomotive can I drive manually?

Check the mode on each card. Here Szergej is running a sequence, Bobó is heading for the selected destination and Csörgő is available for manual driving. Selecting a card leaves the other trains in their current modes. Manual controls return when the Hub ends the run and releases the locomotive.

![From top to bottom the cards show automatic, semi-automatic and manual operation. Only Csörgő has a speed slider.](images/loco-auto-cards.png)

## Stopping the entire run

The yellow Stop button halts the selected locomotive and cancels its entire run. The square on the run’s row in TaskMan or Movements does the same. Even during a wait, Stop cancels all remaining legs, the shuttle return and any repeats. The saved plan remains available.

## What happens after Abort?

The red Abort button ends the selected run and requests E-STOP at the command station. This affects other trains too. Once the danger has passed, Resume releases the station’s emergency stop. Start a new run separately.

![The red Resume button and E-STOP ACTIVE indicate an emergency stop. Speed is zero and the slider is disabled.](images/loco-abort-cards.png)

## Where is the emergency stop?

The global E-STOP is in the layout status bar. On mobile and on the programming page, a separate emergency button remains above the active run. In an emergency, use E-STOP immediately.

![On mobile, ESTOP is above the locomotive. Stop and Abort for this run are below the route.](images/loco-mobile-estop.png)

## Why does cruising speed matter for precision braking?

Precision braking uses the stopping distance measured at cruising speed. After a stop between blocks, the train may have too little track left to reach that speed before braking begins. It could then stop short of or beyond the intended position. Check the train’s actual location and block assignment before starting a new run.

## 4. Loco Card – several trains at a glance

Click an empty area of a card to select it. A green outline marks the selected locomotive. In manual mode use the arrows to select direction, the slider to set speed and the square to stop. The card uses the same speed unit as the main panel. Click the sliders icon at the top right to return to full controls.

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

## 9. LocoPanel settings

Click the gear icon. Under Speed display, choose the estimated speed in km/h (default) or the current DCC speed step. The main panel and all locomotive cards update immediately. The browser remembers your choice. Changing the speed unit only changes the display. RailCom data is off by default. Turn it on to see reports for the selected locomotive below the counters in the main LocoPanel. Each browser remembers this switch separately.

![Show distance and operating hours independently. Show daily values counts from the last Hub startup. Turn it off for lifetime totals. Set the number and height of whole digits, choose decimal places for each counter and optionally highlight the fractional digits in red.](images/loco-settings.png)

## 10. Counters for one locomotive

Under Locomotives → Mechanical counters you can find the selected locomotive’s distance and operating hours. Calibrated maximum speed sets the scale for the km/h estimate. With a maximum DCC step of 100 and a calibrated maximum of 120 km/h, step 20 reads 24 km/h or 20 DCC.

![If a counter is missing, first check its visibility under the panel’s gear icon.](images/loco-values.png)

## 11. Why are there two speeds?

In this example Szergej has a maximum DCC step of 100 and a calibrated maximum speed of 100 km/h. At step 55 the Hub estimates 55 km/h. Decoder speed below it shows the decoder’s latest report, here 50 km/h. The values can differ during acceleration or braking, or because of calibration. The launcher’s scale setting affects only the km/h display in the braking trial. Both LocoPanel readings stay unchanged. Displaying RailCom data leaves speed commands and braking profiles unchanged.

![The locomotive’s DCC address is #4. Sensor #2 reports orientation R while Forward is selected.](images/railcom-panel.png)

## 12. Reading the error rate and orientation

Decoder DCC error rate is the percentage of DCC packets that this locomotive’s decoder received in error. Zero percent is valid. F and R beside a sensor identify the two orientations relative to that detector. Reversing travel can leave the letter unchanged. A ? means that detector supplied no orientation. Several detectors can appear on separate lines.

## 13. If only the address appears

Check the address in Debug → RailCom live sensors. For speed and error rate, the decoder and detector must also deliver dynamic RailCom reports over LocoNet (D0/E0). A dash means no reading. Values dim after ten seconds. Depending on the reports, you may also see load, speed step or decoder temperature.
