# Pneumatics teaching mode — 2026-11-12

Entry: `dist/pneumatics.html`, linked from the electrical toolbar/header and mobile project menu. Since 2026-12-07 the page uses the same shell as the electrical editor (top bar, icon toolbar, Component Library panel, Simulation panel, canvas controls, status bar, day/night theme) and English device names with Thai explanations. Electrical circuits and their storage are unchanged. Pneumatic work uses its own `relaylab-pneumatic-v1` browser storage key and validated JSON file format.

## First release

- Compressed-air source with on/off control; 3/2 normally closed and 5/2 manual spring-return valves; single-acting spring-return and double-acting cylinders; tee junction; exhaust.
- Original SVG symbols based on the standard directional-valve notation visible in the user's FluidSIM-P component library. Reference for port/function semantics: https://www.festo.com/gb/en/e/blog/in-practice/pneumatic-valves-id_1517691 . No vendor code or bitmap assets copied.
- Select then place, move, connect ports, delete, undo/redo, zoom, pan and fit.
- Hold valve control with pointer or Space/Enter, release to return. Release also handles pointer cancel, blur and page hiding.
- Read-only single- and double-acting examples with simulation allowed. Examples do not overwrite the user's draft, and their editable JSON export is disabled.
- Browser-local autosave, bounded and validated JSON import/export, PNG export.

## Simulation boundary

Qualitative connectivity model, not compressible fluid dynamics. A source-connected sealed net is pressurized; open ports and exhaust symbols vent to atmosphere; isolated nets are trapped. Supply connected directly to atmosphere is flagged as a leak; affected cylinders do not move. An unconnected valve exhaust is an open atmospheric outlet. Line crossings are not junctions; use a tee or a shared port.

A single cylinder extends with supply and returns with exhaust. A double cylinder moves only when one chamber has supply and the opposite has an exhaust path. Trapped or conflicting chambers hold. The model does not calculate force, rod/piston area difference, pressure magnitude, friction, flow coefficient, air compressibility, or load. Position changes at a demonstration rate, and the UI explicitly labels this limitation. Pneumatic/electrical coupling (solenoids, limit switches) and physical pressure calculations are not part of this release.

## Validation

- `node --test tests/*.test.mjs`: 112 passing tests, including electrical regressions and 9 new pneumatic connectivity, motion, trapped-air, leak, junction and import cases.
- Browser QA: built a three-device/two-pipe circuit via visible controls; moved a cylinder and undid movement; reloaded with topology intact; exported PNG and JSON; reimported exported JSON; tested held 5/2 valve to 100% extension and release to 0%; verified examples locked.
- Responsive viewport checks: 1280 desktop, 820 tablet, 390 mobile. No horizontal page overflow. Real iPad/Android touch hardware has not been tested.
- No browser console errors observed during these checks.

## Phase 1 (December 2026)

- Configurable way valves 2/2, 3/2 (NC/NO), 4/2, 5/2, 5/3 (closed / exhaust / pressurised centre), each side with an actuator (push button, lever, lever with detent, pneumatic pilot, none) and optional return spring, after FluidSIM-P's valve dialog. Pilot ports 12 / 14 / 10 by ISO 5599; port letters P/A/B/R/S as in the course book.
- Pilot chambers keep air while their line is closed off; they lose the signal only when the line exhausts.
- Check valve, shuttle (OR), two-pressure (AND), quick exhaust, throttle and one-way flow control. The air network is a directed graph; cylinder speed scales with the narrowest opening on its feed and exhaust paths (qualitative, not a flow calculation).
- Air service unit, pressure gauge, air motor (both directions), semi-rotary actuator.
- Examples: direct control (single, double), indirect control with a pilot 5/2 valve, memory circuit with a double-pilot 5/2 valve.

## Phase 2 (December 2026)

- Roller and idle-return roller actuation on any way valve, tripped by a named cylinder (label, e.g. 1A1) at its start or end; distance-rule marks on the cylinder. Library presets: 3/2 roller limit valve, 3/2 idle-return roller valve.
- Time delay valve (NC/NO) after FluidSIM: switches when pilot air has been present for the set delay.
- Displacement–time diagram (canvas button), recorded while simulating.
- Examples with Festo designations: sequence A+ B+ A− B− (single cycle; continuous with a detent start), cascade A+ B+ B− A− (two groups, group valve 0V1).
- Not modelled yet: pressure sequence valve (needs pressure levels).

## Stage A and B: physical model (December 2026)

- Ports can be plugged; cylinders and semi-rotary drives have a start position (mm / °).
- Supply and service unit have an operating pressure (bar, default 6).
- Cylinders have load force (N), max. stroke (mm), piston and ring area (cm²), as in FluidSIM-P 3.6.
  Stroke time is no longer set directly (`travelTime` stays readable in old files but is hidden).
- Speed is calibrated against FluidSIM-P 3.6 (State Diagram, 1 ms): with no load a default
  cylinder (100 mm, 3.14 / 2.72 cm²) extends in 98 ms and retracts in 81 ms at any pressure;
  the model gives 99 ms and 86 ms (retract about 6 % slower).
  v = 320 cm³/s ÷ driven area × min(1, 1.37·(1−r)^0.8), r = load ÷ (10·p·A); stall when r ≥ 1.
  Checked points: 50 N at 3 bar → 0.763 m/s, 75 N at 3 bar → 0.379 m/s, 50 N at 6 bar → no effect.
- Every port has a pressure in bar. Gauges show it; the `bar` button shows it beside every port.
  A moving cylinder's driving line sits at the pressure the load needs; it rises to supply at the end.
- New Pressure Sequence Valve: a 3/2 valve that switches when its pilot pressure reaches the setting.
- Not yet calibrated: throttle opening → speed (still linear); FluidSIM meter-out to be measured.

## Logic module (December 2026)

- `logicModule` (24 V control circuit): inputs I1–I8 read +24 V, outputs Q1–Q4 switch +24 V, supply + and −.
- Program of up to 24 function blocks (`dist/logic-module.js`): AND, OR, NOT, NAND, NOR, XOR, RS latch
  (reset dominant), on-delay, off-delay, pulse, clock, up counter. Any input can be negated.
- One scan per simulation step (20 ms). Without its supply the module resets; an output joined to 0 V is
  reported as a short circuit.
- The program is edited with menus in its own window (`dist/logic-editor.js`), which also shows the
  live states while the circuit runs. Example: "Electro: Logic Module" (`epG1`).
