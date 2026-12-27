# Timetable and model clock

In the Games tab on the right, click Choose game and select Timetable. Stop the timetable and click Edit timetable to open the table directly. Each row can start several actions. Choose From–To for a direct route, Sequential Movement for a saved sequence or Script for a saved script.

## First departure at 08:15

Click Add row, choose Exact time and set 08:15. Next to From–To, click the three dots and select A1 → B1 → C1. Enable the row and save. When FastClock reaches 08:15, the Hub assigns the task to the train in A1. If A1 is empty or has no locomotive assigned, the Hub skips this departure.

![Both rows are enabled. The first train is scheduled to leave A1 at 08:15 and the second to leave A2 at 08:16. Both routes use B1.](images/help-schedule.png)

## Can several trains depart at the same time?

Yes, you can schedule several departures for the same time. If two trains need the same section, one waits until the section is clear and the Dispatcher grants permission to proceed. In the example, Szergej receives the A2 → B1 → C2 task at 08:16. It waits in A2 until Bobó arrives in C1 and the Hub receives confirmation that B1 is clear. Plan ahead to avoid a deadlock. If each train is waiting for the other to leave its block, neither can proceed. Keep a passing track free or schedule one departure later.

## Warning · Stopping the model clock does not stop the trains!

Trains already running continue when you pause the model clock. Exact time and Every N minutes follow FastClock. Current + Offset measures real time from timetable start, so it can still launch a train while FastClock is paused. In an emergency, press E-STOP.

![Here FastClock is running while the timetable is stopped.](images/help-clock.png)

## Starting and finishing the timetable

Start at 1×. Check the locomotive in the start block and the route, then start the clock and timetable before departure time. Switching panels leaves the timetable running. After Finish check active tasks under TaskMan.

## What happens to a blocked departure?

Look for the red Start blocked message below the affected action. The Hub checks From–To routes, sequences and actions that refer to movements saved under the former Movement tab. Reaching the scheduled time cannot override a blocked start. Correct the reported route or address and check the next departure. Other valid actions can still run.

![The C1 → A1 run is enabled every five minutes. It cannot start while the sensor assignment for A1 and the turnout output address are missing.](images/timetable-start-locked.png)
