# Signal automation

What changes signal #5 from red to two yellow lights? First define the lights to display and the command to send. Then specify the turnout positions and clear sections required for each track. We tested the example with simulated feedback. A signal indication alone does not stop a train.

## 1. Select or add a signal

Click the pencil in the Layout Panel toolbar to edit the layout. Use the pointer for an existing signal or the plus sign to add one. The disk saves the layout. SIGNALS controls automatic signalling for the whole layout.

![The pencil, pointer and plus are on the left. SIGNALS ON shows the automation status.](images/sig-tools.png)

## Place a new signal

Scroll to Signal under Railway elements, select it and click the desired location on the plan. Use R to rotate the element. After placing it, you still need to assign its output and tell the automation which route conditions to check.

![Signal is in the row below Sensor.](images/sig-palette.png)

## How to find signal #5

Click an empty area of the plan. In Display on the right, tick Show signal address. Addresses help distinguish signals that look alike.

![Show signal address toggles labels without changing addresses.](images/sig-display.png)

## Locate the example

Zoom in with the mouse wheel near B1 and B2. Click the lower signal just left of B2. In this example #5 is its DCC Extended address. The nearby #2 belongs to another signal.

![The red border marks the selection. The signal itself shows two yellow lights.](images/sig-selected.png)

## Two dialogs, two jobs

Signal configuration defines what each indication looks like and what the hardware receives. Signal automation decides when to show it. Configure the output first. The Aspects cards can also send a manual command.

![The summary reads address 5, four lamps and three selectable aspects.](images/sig-properties.png)

## 2. Signal configuration · Build the signal

Signal #5 uses DCC Extended. Choose the protocol at the top, enter the decoder address and set Physical lamps to 4. This counts lamp positions on the signal head. The Hub supports one to five. Single lamp display simplifies the symbol on the plan while preserving the full lamp definitions, aspects and commands.

![The top settings apply to the entire signal. Each row below defines one aspect.](images/sig-ext.png)

## What is an aspect?

An aspect is one possible indication. Add aspect creates a row. Give it a descriptive name and tick On for each lamp that lights together. Here Red lights lamp 3, Green lights 1 and 4, and Yellow lights 2 and 4. On this model layout, Red means “Stop”, Green means “Proceed at the maximum permitted speed” and Yellow means “Proceed at reduced speed” because the train takes the diverging route through the turnout. The aspect alone does not change the speed of the train. The bin removes a whole row. At least two rows remain.

![Filled circles are lit. Outlined circles are dark. Four lamps produce the three configured aspects.](images/sig-rows.png)

## Lamp colour and state

Click a circle under Preview. The colour applies to that lamp position in every row. If lamp 4 is yellow but only lights in two aspects, choose yellow once and tick On in those two rows.

![The colour picker changes the drawing. Map the decoder outputs separately.](images/sig-color.png)

## DCC Extended · One address, several codes

The Aspect column contains the code sent to the decoder. At address 5 the example uses 0 for Red, 1 for Green and 2 for Yellow. The command <A 5 2> requests aspect 2 at address 5. The 2 is a code, not a lamp number. The field accepts 0–255. Use only codes supported by your station and decoder. Check your decoder’s aspect table.

![Command preview shows the mapping in DCC-EX notation. Viewing it sends no command.](images/sig-extcmd.png)

## DCC · Consecutive accessory addresses

For a decoder that accepts basic DCC accessory commands, select DCC. Start DCC address is the first address. DCC output addresses sets how many addresses are used (1–16). Starting at 5 with two outputs uses 5 and 6. Choose R or G in each column for every aspect. Check that the entire range is available.

![This is an alternative mapping. The working example keeps signal #5 on DCC Extended.](images/sig-dcc.png)

## Reading R and G

R sends 0 and G sends 1. The Red row uses G/R, so address 5 receives 1 and address 6 receives 0. Green uses R/G and Yellow uses R/R. These are input combinations for the decoder. Match them to the indications using your decoder’s mapping.

![Lowercase a denotes a basic DCC accessory command. Two addresses produce two commands.](images/sig-dcccmd.png)

## DCC-EX OUTPUT (Vpin) · Direct outputs

Choose this when digital outputs on the DCC-EX command station or an attached expander drive the signal. Check the station’s pin assignments first. The expander and VPIN range must already be configured on the station or provided by its defaults. The Hub does not allocate hardware addresses. Use only free VPINs suitable for digital output.

![Start Vpin selects the first output. With two outputs, example pin 164 is followed by 165. Your assignments may differ.](images/sig-vpin.png)

## HIGH and LOW · Why the minus sign?

<z 164> sets output 164 HIGH. <z -165> sets 165 LOW. The Hub uses lowercase z to address a VPIN directly, so no separate uppercase Z output ID is required. The driver circuit determines whether HIGH or LOW lights a lamp. This example encodes three states on two control lines. For individually driven lamps, enter the actual number of wired outputs.

![The minus sign indicates LOW. Enter a positive address in the form.](images/sig-vpincmd.png)

## 3. Manual signal control · SIGNALS

To control the signals manually, stop traffic first, then choose SIGNALS → Disable automation on the toolbar. If automation is enabled, the Hub may override your manual selection the next time it evaluates the rules. This switch affects all signals. Disabling automation does not necessarily turn them red, so check the physical signals too.

![In manual mode, click a signal on the layout and select the desired aspect. Choose SIGNALS → Enable automation to return to automatic control.](images/sig-global.png)

## Warning · The bolt sends a real command

In Signal configuration hover over the bolt first. Check the address and command. Clicking Test applies the current settings to the signal being edited and sends the command. Test each indication and return to red. Cancel cannot undo a command already sent.

![The Yellow row shows <A 5 2>. After Apply, save the layout with the disk icon before creating rules.](images/sig-test.png)

## 4. Signal automation · Rule order

Select signal #5 on the saved layout and open Signal automation. Check for Signal #5 in the title. The Hub reads rules from top to bottom. All conditions in one row must be true. The first matching row supplies the Result. If none matches, the Hub uses Default state, set to Red here.

![A1, A2 and A3 describe three alternative paths for the same signal. Scroll down for the lower rows.](images/sig-auto.png)

## Create the first rule

We will build the path to A2 in an empty example. Keep any existing rules on your own layout. Select Red as the default and click Add rule. An empty list produces a warning. A signal without rules is excluded from automatic control, so setting a default alone is insufficient.

![Add rule creates a separate group of conditions. Add condition extends an existing row.](images/sig-blank.png)

## Name and Result

Enter A2 under Name. This identifies the path for you but does not select a block or detector. Choose Yellow under Result. These choices come from Signal configuration. If an indication is missing, add it there and save the layout first.

![Yellow uses the two yellow lights and code 2 configured earlier.](images/sig-result.png)

## Condition type

A new row may contain a prefilled condition. Change it to fit the example. In the first field choose Turnout for a switch position or Sensor for detector feedback. Select the device in the middle and its required state on the right.

![Start the A2 rule with Turnout.](images/sig-type.png)

## First turnout · #20–21

Select W turnout #20-21 · 3way and set it to Straight. The three-way turnout has two drives, but the Hub presents it as one selectable item. Straight selects the centre path.

![The first condition checks the combined position of drives #20 and #21.](images/sig-first.png)

## Second turnout · #25

Click Add condition in the same row. Select Turnout again, then turnout #25 and Thrown. The rule checks the turnout positions. Adding a condition does not move a turnout.

![Cond 3 can follow Cond 1 because the two drives of the three-way turnout account for two internal conditions.](images/sig-second.png)

## Three clear sections

Use Add condition three times to add Sensor conditions for #1002, #1004 and #1005. Set all three to Inactive. #1002 monitors block A2. The other two monitor shared sections around the turnouts. Unknown feedback cannot satisfy the condition. UNKNOWN is different from Inactive.

![Active requires a detector reporting ON. Inactive requires a detector reporting OFF.](images/sig-sensor.png)

## Check the finished A2 rule

Read the row aloud. If the three-way turnout is straight, #25 is thrown, A2 is clear and both shared sections are clear, show Yellow. With only this A2 rule, any one mismatch makes the Hub fall back to Red.

![Five visible conditions share one result. In five separate rules, any single condition could be enough.](images/sig-built.png)

## 5. Full example · Towards A1

In the saved example A1 is the first rule. #20–21 must be Right and #25 Thrown. Detectors #1001, #1004 and #1005 must all report Inactive. The result is Yellow. If this rule fails, the Hub checks A2 and then A3.

![Right refers to the turnout’s own branch. The symbol may be rotated on the plan.](images/sig-a1.png)

## Towards A3

For A3 select Left on the three-way turnout and use detector #1003 for block A3. Keep #25 Thrown and require #1003, #1004 and #1005 to be Inactive. All three paths request Yellow. Green is available for manual testing but none of these rules selects it.

![Match the turnout positions and detector addresses to the actual wiring of your layout.](images/sig-a3.png)

## Remove a condition or a rule

Scroll horizontally to the right if necessary. The bin beside a condition removes one check. The bin at the far end of the row removes the entire rule. Recheck what remains. With fewer conditions the aspect may appear in more situations.

![Five small bins belong to the conditions. The far-right bin belongs to the rule.](images/sig-delete.png)

## Save and enable

Click Save at the top right of the automation dialog. Wait for Signal automation saved. The circular arrow reloads saved data and may discard unsaved edits. Close the dialog, then select Enable automation under SIGNALS. Saving rules and enabling automation are separate steps.

![The message confirms that the rules were saved. Check the physical lamps separately.](images/sig-saved.png)

## Signal demo · B1 (#2) and B2 (#5)

Turnout #25 connects B1 to the A blocks when Closed and B2 when Thrown. The list shows the rules for the selected departure side. Reset removes the locomotives, clears all sections and restores B1 → A2. If no rule matches, the signal uses its configured default aspect. In this demo, both signals default to red (Stop).

## 6. Test the path to A2

On a real layout stop traffic and make sure the turnouts are clear and unlocked. In operating mode choose Straight for #20–21 and Thrown for #25. Verify the actual turnout positions too.

![The middle option, Straight, selects the path towards A2 here.](images/sig-turn.png)

## Clear path · Two yellow lights

Detectors #1002, #1004 and #1005 reported OFF. Both turnout positions matched. The Hub selected Yellow and the simulated station received <A 5 2>.

![Watch the lower signal just before B2.](images/sig-clear.png)

## Occupied section · Back to red

Only #1004 changed to ON in the simulator. Every rule requires this section to be clear, so none matched. The Hub sent the default <A 5 0>. When #1004 returned to OFF with the turnouts unchanged, the station received <A 5 2> again. Never fake detector feedback in live traffic to reproduce this test.

![The occupied section is red on the left. Only the red lamp is lit on the lower signal to the right.](images/sig-occupied.png)

## Troubleshooting · The plan and signal disagree

Stop traffic. If manual tests also fail, check protocol, address, code, output order and decoder settings. If only automatic control fails, check SIGNALS, saved conditions and rule order. Wait for fresh feedback after power-on. If every path stays red, check the shared #1004 and #1005 first. After changing address or protocol, save the layout, reopen the rules and verify them.

## Flow Editor

Under Automation → Flows an event can trigger an action such as an arrival announcement. See Locomotives → Binding for locomotive functions. A dedicated Flow guide will follow.
