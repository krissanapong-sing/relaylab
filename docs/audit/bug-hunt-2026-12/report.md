# RelayLab bug hunt · December 2026

Base `b6ed18b`. Paths and line numbers refer to that revision. Run each .mjs with Node from this directory. The browser script uses a disposable context. Four High findings cover simulation and lost work. One Medium finding affects the live diagram.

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

## 3. Student data

[Draft reproduction](drafts.mjs) runs in an isolated Chrome context with Playwright available to Node and `npm start` running. Set PLAYWRIGHT_MODULE to the file URL of Playwright's index.mjs if it is installed outside Node's search path. Also verified against npm start. The script seeds a five-part draft from Double-Acting Cylinder Control. It counts native confirmation dialogs.

### RL-04 · High · Pneumatics · Open file from an example silently replaces My circuit

Save a nonempty draft called Work. Select the single-cylinder example, then Open file and select a different valid pneumatic file (the script uses an empty circuit called Imported). Reload. Expected the same replacement confirmation as opening from an editable nonempty draft. Actual zero prompts, Imported replaces Work in storage and Undo is disabled. `dist/pneumatic-app.js:2199–2200` skips confirmation while locked, then `1083–1085,1095` unlocks, clears both histories and autosaves. Repeated at all three sizes.

### RL-05 · High · Pneumatics · Renaming in a stale tab overwrites another tab's circuit

Open the same saved five-part circuit twice. In A open an empty file and confirm replacement if prompted. Leave B untouched until A has saved. In B change only the title to Stale edit and blur. Reload A. Expected the latest component list to survive or the conflict to be surfaced. Actual the five old components return and the imported draft disappears without warning. In the script check the transition from Imported to Stale edit with five parts. `dist/pneumatic-app.js:1922–1927,213–223` saves the entire in-memory document under one shared key without comparing it with the latest stored draft. Repeated at all three sizes.

The title survived undo/redo, reload during Run, a Motor round trip and export/reopen. Truncated JSON and a version-0 fixture left Work intact.

## 4. Rapid actions and 3D

No additional defect reproduced. At each size, ran 15 rapid Run/Delete/Run/Reset button sequences on the first pneumatic and hydraulic examples. On an editable five-part pneumatic draft, switched on the app's dark mode, reloaded, ran, pressed Delete and checked that title, delete and library controls were disabled. Repeated Run taps and Reset preserved five parts.

Opened and closed each fluid board six times per viewport, swapping viewport dimensions and back on the first open. Instrumented canvas getContext and checked isContextLost after close. All 36 WebGL contexts reported lost and no board canvas remained. Final sampled JS heaps ranged from 15 to 24 MB. The probe retains context references and these snapshots cannot rule out gradual memory growth.

## 5. Page and example console sweep

No application console error, uncaught exception or failed local resource in the completed sweeps. The initial offline Chrome run failed to resolve Google Fonts. The network-enabled repeat was clean. Each pass opened Index, Symbols, 3D Credits and all four labs, selected each menu example, checked Run was enabled, started it, waited at least 115 ms and reset. Distinct project titles matched each menu count.

| Lab | Examples per pass |
| --- | ---: |
| Fundamentals | 11 |
| Motor | 18 |
| Pneumatics | 21 |
| Hydraulics | 9 |

## Unconfirmed

No unresolved candidate included in the finding count.

## Tested and not tested

- Ran npm ci and npm run check on the base and repeated the check after adding the repro scripts. Both checks passed 520/520 with zero skips, including tablet layout.
- Headless Chrome with touch at 1080×810 and 810×1080, then desktop 1440×900. Playwright served local dist files because the first sandboxed npm server could not accept browser connections. After restarting npm start outside that sandbox, repeated the draft repro in Chrome and ran both touch console sweeps in Playwright WebKit on Windows. Five browser configurations × 59 examples = 295 example launches, excluding retries.
- No physical iPad or Apple Safari. Touch describes the input configuration. Automated example selection and rapid stress loops invoked DOM buttons directly. Actual touch taps were used for editor and run controls. The console sweep did not complete every sequence or exercise every actuator.
- Detailed file and two-tab checks focused on Pneumatics. No archive of historical student files, full storage quota test, long-duration memory profile, electrical 3D stress loop or exhaustive wiring matrix. No changes to application code, tests or deployment.
