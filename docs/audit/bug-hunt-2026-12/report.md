# RelayLab bug hunt · December 2026

Base `b6ed18b`. Paths and line numbers refer to that revision. Run each .mjs with Node from this directory. Browser snippets use a disposable local profile.

## 1. Recent changes

### RL-01 · Medium · Pneumatics · I4 appears to come from I3

Open a Logic module program. Add one AND, select I1, I2, I3, I4 in order and assign B1 to Q1. Trace the fourth pin left. Expected four independently traceable wires matching the menus. Instead the bottom wire emerges from the I3 box and the I4 stub disappears under its own box. This affects reading the diagram, not the truth table.

[diagram.mjs](diagram.mjs) prints the paths and boxes. I4 routes through x=37 to y=118, inside I3 (x=8–46, y=102–126). `dist/logic-module.js:352,359` subtracts seven units per lane even after reaching the input column, then paints boxes over wires. Reproduced with the actual editor and a minimal read/save callback in Chrome at all three sizes.

Reviewed logic scan and editor, hydraulic board updates, shared hold/disposal, wall routing, live explanations, earthing and protection code. Circuit checks follow separately.
