# Timetable and model clock

Choose Timetable from the gamepad in the toolbar. FastClock advances model time. A separate timetable control launches scheduled tasks.

## First departure at 08:15

With the timetable stopped, open Edit timetable. Choose Add row → Exact time and set the time to 08:15. Use From–To to add A1 → B1 → C1, enable the row and save it. At 08:15 the Hub assigns the task to the train in A1. If A1 is empty or has no locomotive assigned, the Hub skips this departure. If Bobó should already be there, check its position, block assignment and occupancy feedback.

![Every N minutes repeats. Current + Offset counts from timetable start. One row can launch multiple actions.](images/help-schedule.png)

## Can several trains depart at the same time?

Yes, you can schedule several departures for the same time. If two trains need the same section, one waits until the section is clear and the Dispatcher grants permission to proceed. In the example, Szergej receives the A2 → B1 → C2 task at 08:16. It waits in A2 until Bobó arrives in C1 and the Hub receives confirmation that B1 is clear. Plan ahead to avoid a deadlock. If each train is waiting for the other to leave its block, neither can proceed. Keep a passing track free or schedule one departure later.

## Warning · Stopping the model clock does not stop the trains!

Trains already running continue their journeys when you pause the model clock. New scheduled departures can only take place once you restart the clock. In an emergency, press E-STOP.

![Here FastClock is running while the timetable is stopped.](images/help-clock.png)

## Starting and finishing the timetable

Start at 1×. Check the locomotive in the start block and the route, then start the clock and timetable before departure time. Switching panels leaves the timetable running. After Finish check active tasks under TaskMan.
