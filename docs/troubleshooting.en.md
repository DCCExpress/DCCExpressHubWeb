# Problems and solutions

When troubleshooting, change one thing at a time and repeat the test.

## Unexpected emergency stop (E-STOP) after a brief occupancy signal

During automatic operation, even a brief false occupancy signal from an empty track can trigger an emergency stop. The indication may be gone by the time you look at the track plan. Open Debug → Protocol Monitor before a manual test. Look for an OCCUPIED entry followed shortly by FREE for the same sensor.

Crosstalk between wires is one possible cause. Avoid running wires from the occupancy detectors to the rails close together for long stretches. Disconnect power to the track and feedback module before rerouting the wires.

## YD7010 connected but no readings in the status bar

If you can drive the locomotive but the lightning symbol is missing, check the selected profile in the launcher. Generic LocoNet and USB connections skip the extra network request. With the YaMoRC YD7010 LAN profile, check that Z21 replies from the configured station address can reach the Hub over UDP 21105.
