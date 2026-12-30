# Problems and solutions

If a movement stops unexpectedly, note the time and the block involved. In this example, the log helped distinguish a false occupancy report from a locomotive identification error.

## An empty adjacent track shows as occupied

The train was following the planned route from C1. The empty track C2 briefly showed as occupied, so the Hub requested an emergency stop. On this layout, C1 used sensor 2 and C2 used sensor 1 on a YaMoRC YD6016LN-RC feedback module.

Open Debug → Protocol Monitor before the test. Select All sources and All events. Find the OCCUPIED and FREE entries for the affected sensor under Hub sensor. Look for a matching LocoNet OPC_INPUT_REP message before each entry. If you use an address offset in the Hub, remember that the LocoNet row shows the raw address.

In this case, LocoNet reported C2 occupied before the emergency stop. The two LocoNet reports were 863 ms apart. RailCom identified the locomotive in section 3. This confirmed that the Hub received the occupancy report from LocoNet. A missing RailCom address alone does not prove that a track is clear.

The problem persisted after we disconnected C2 from the main line. The false reports stopped after we rerouted the track feeders for inputs 1 and 2 beneath the layout. Coupling between wires is one possible explanation, but the log alone cannot confirm it.

If you see the same symptom, stop automatic movements and disconnect power to the track and feedback module before handling the wiring. Try routing the affected track feeders separately. Change one thing at a time. Restore power and repeat the same route several times under manual control. Test each track separately and check that only the correct sensor reports occupancy before restarting automatic movements.

If the problem returns, click Pause to pause logging. Clear the search field, select All sources and All events and click Export JSON to save the log. This preserves the timing of turnout commands and the emergency stop alongside the occupancy reports.
