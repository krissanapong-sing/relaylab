# RelayLab bug hunt · December 2026

Base `b6ed18b`. Paths and line numbers refer to that revision. Run each .mjs with Node from this directory. Browser snippets use a disposable local profile.

## 1. Recent changes

### RL-01 · Medium · Pneumatics · I4 appears to come from I3

Open a Logic module program. Add one AND, select I1, I2, I3, I4 in order and assign B1 to Q1. Trace the fourth pin left. Expected four independently traceable wires matching the menus. Instead the bottom wire emerges from the I3 box and the I4 stub disappears under its own box. This affects reading the diagram, not the truth table.

[diagram.mjs](diagram.mjs) prints the paths and boxes. I4 routes through x=37 to y=118, inside I3 (x=8–46, y=102–126). `dist/logic-module.js:352,359` subtracts seven units per lane even after reaching the input column, then paints boxes over wires. Reproduced with the actual editor and a minimal read/save callback in Chrome at all three sizes.

Reviewed logic scan and editor, hydraulic board updates, shared hold/disposal, wall routing, live explanations, earthing and protection code. Circuit checks follow separately.

## 2. Simulation

These two High findings concern the simulator's own bypass test. For both, run [circuits.mjs](circuits.mjs). Each row prints connections, powered flags (lamp last), building messages and faults. Pole indices are zero-based. Use L1, neutral, a two-pole sim_rccbBreaker2p and an incandescent lamp. Close Q1 and step. Control rows 1–2 show a balanced circuit and the app's normal bypass trip.

The expected result assumes load current above pickup, as in the bypass control. Schneider Electric's [Electrical Installation Guide, Description of RCDs](https://www.electrical-installation.org/enwiki/Description_of_RCDs) describes the signed sum through the core. This is a model comparison, not a prediction for any specific misconnected electronic device.

### RL-02 · High · Fundamentals · Reversing only the return pole hides imbalance

Row 3. Feed L1 to upper left (0), lower left (1) to lamp L, lamp N to upper right (2), lower right (3) to source N. Expected a trip because both currents cross the core in the same direction (twice the load current). Actual lamp on, no fault. `dist/protection-checks.js:91–93,112–114` compares undirected reachability and loses the direction through each pole.

### RL-03 · High · Fundamentals · A bypass goes undetected on the other pole

Row 6. Feed L1 to upper right (2), lower right (3) to lamp L. Connect source N to upper left (0) and directly to lamp N. Leave lower left open. Expected the same trip as row 2 since only one load conductor crosses the core. Actual lamp on, no fault. `dist/protection-checks.js:91–92,112–114` tests phase only against the left pole and neutral only against the right. Both flags become false, indistinguishable from an unrelated load.

Other probes included direct L1–N short, open lamp return, socket polarity and absent PE, parallel coils without interlock, and a double cylinder at 45% travel with its exhaust either blocked by a resting 3/2 valve or looped to the opposite exhaust. Both pneumatic variants held position for 180 steps of 10 ms.
