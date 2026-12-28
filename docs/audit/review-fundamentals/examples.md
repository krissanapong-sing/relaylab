# B · Example coverage

Chrome at 810×1080 and 1080×810 with touch, then 1440×900 mouse. Opened each example through Examples, ran it, actuated each control twice (dimmer three times), checked selection and reset. Waited 1.55 s after fluorescent start. Separately [enumerated](examples.mjs) every combination with the same engine. Compare with dist/example-guides.js:66–70,135–230. Outputs in binary input order, left control most significant. For dimmer use indices 0,1,2. Output 0 means off, 1 means on except dim or preheating, 2 means full or lit. Arrow shows the change after 1.30 s. These are app states, not measured values.

|Example|Controls|Outputs|Observed states|
|---|---|---|---|
|One-way lighting|S1|H1|0 2|
|Two-way lighting|S1 S2|H1|2 0 0 2|
|Socket outlet + PE|Q1|X1|0 1|
|Photo switch|PS1|H1|0 2|
|Fluorescent lamp|S1|H1 ST1|00→00 11→20|
|House distribution|CU1 Q1 Q2 S1|H1 X1|00 00 00 00 00 00 00 00 00 00 01 01 00 20 01 21|
|Dimmer + incandescent|S1|H1|0 1 2|
|Three-point lighting|S1 S2 S3|H1|0 2 2 0 2 0 0 2|
|Time switch + PIR|KT1 B1|H1 H2|00 01 20 21|
|RCD, SPD and earth rod|Q0 F1 Q1|X1 F2|00 00 00 00 01 01 01 11|
|Simple lighting|S1|H1|0 1|

|Item|Comparison to lesson|Result|
|---|---|---|
|One-way|Close then reopen S1|H1 follows. Thai wording conflicts with other examples, see text review.|
|Two-way|Change either traveller selection|Only equal selections light H1.|
|Socket|Open Q1, restore and trace X1 PE|Live state follows Q1, direct PE conductor remains.|
|Photo|Day/night/day|Only night powers H1.|
|Fluorescent|Start, wait through preheat, switch off|Starter active before steady light, off afterwards.|
|Distribution|Operate S1 with Q1 and Q2 individually, open CU1|Q1 affects H1, Q2 affects X1, main removes both. Verified input bond and separate output bars.|
|Dimmer|One complete rotation|Off, dim, full, off.|
|Three-point|Toggle each of S1–S3|Either end and middle invert the result. B1 goes to 2, B2 to 1 on rotated S3. The text lists the pair without making the reversal explicit.|
|Timer/PIR|Change KT1 and B1 separately and together|H1 tracks KT1, H2 tracks B1. No waiting for a real schedule implied by the tap exercise.|
|SPD|Open Q0, F1 and Q1 individually|F2 follows Q0 upstream of F1. X1 needs all three. Bond at Q0 input.|
|Simple lighting|Close/open S1|Signal follows S1. See language issue.|
