# Layout editor walkthrough

Begin with two blocks and the track between them. A block is a named section where the Hub can track or stop a train. A station can group several blocks.

## Make a backup

Export an existing workspace to ZIP first. The down arrow exports and the up arrow imports a ZIP. The disk saves the layout on the server. The circular arrow reloads the plan, so save changes first.

![From the left, edit, select, add, delete mode and fit. The two buttons on the far right toggle the side panels.](images/help-toolbar.png)

## Connect A1 and B1

Press E to edit. Under + → Railway elements place two Block elements and name them A1 and B1. Join the ends of the Straight pieces. Use exactly one Direction marker across the entire layout for the track reference and Track end at a dead end. Select a misplaced piece and press R to rotate it.

![Crossing is a rail crossing. Level crossing is a road crossing. Neither replaces a turnout.](images/help-picker.png)

## Block properties

Select a block. Use a unique Name. Enter the usable physical length in millimetres under Length and the feedback address under Sensor address. Station name and locomotive DCC address are separate values. Save with Ctrl+S and inspect CHECK.

![C2 is 400 mm long and uses feedback address 1019 on this layout.](images/help-block.png)

## Layers and troubleshooting

Click empty space. Use Show block names and Show occupancy address to check assignments. Show segments reveals track sections. Zoom in on broken connections. Hide buildings, labels, City Economy cards and the grid independently without deleting them.

## Where can I turn warnings on or off?

Click an empty part of the track plan. In Layout visibility, find the highlighted Show layout warnings row just below Show grid. It starts enabled and your browser remembers your choice. Turning it off hides the triangles on both the main plan and the sequence map. CHECK and written route warnings remain active.

![The row with the yellow triangle controls all warning markers together. Block names and addresses have separate controls.](images/help-layers.png)

## What does a yellow triangle mean?

Hover over the triangle for details, then select the element in the layout editor. Check the missing motor address on a turnout or the output address on a signal or level crossing. A standalone sensor needs a valid input address. Assign an occupancy address to an ordinary track piece only if a detector monitors it.

![The lower track shows warnings on block A1, the turnout and the round sensor. The upper warning belongs to the signal. Block B1 has a valid sensor assignment.](images/help-warnings.png)

## How do I fix block A1?

Open CHECK. In this example A1 has no occupancy sensor address. In the block properties, enter the address of the track piece or sensor that monitors A1. A triangle also appears if no track piece or sensor on the layout uses the address you entered. The marker disappears when you fix the assignment. Save the layout and click Check again.

![The four triangles correspond to one error and three warnings. Automatic movements to or from A1 cannot start until it has a valid sensor assignment.](images/help-check.png)

## What if the address is correct but feedback is missing?

In CHECK, ON means occupied and OFF means clear. UNKNOWN means the Hub has no valid current reading. This alone does not produce an address triangle. Check the connection and detector, then run the check again after fresh feedback arrives.

## Which run is affected by an address problem?

A yellow triangle marks a configuration problem. In CHECK, look for Start blocked under Saved route errors. The report names the affected movement and any timetable action that uses it. A missing signal output alone is a warning. A missing address outside the chosen path also leaves the run available. Hiding triangles does not change the departure checks.

![The same two faults affect C1 → A1 and its five-minute schedule. The number #228 identifies the turnout. Use the actual wiring to determine its output address.](images/route-check-locked.png)
