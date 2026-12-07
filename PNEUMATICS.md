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

A single cylinder extends with supply and returns with exhaust. A double cylinder moves only when one chamber has supply and the opposite has an exhaust path. Trapped or conflicting chambers hold. The model does not calculate force, rod/piston area difference, pressure magnitude, friction, flow coefficient, air compressibility, or load. Position changes at a demonstration rate, and the UI explicitly labels this limitation. Pneumatic/electrical coupling, pilot valves, throttle control and physical pressure calculations are not part of this release.

## Validation

- `node --test tests/*.test.mjs`: 112 passing tests, including electrical regressions and 9 new pneumatic connectivity, motion, trapped-air, leak, junction and import cases.
- Browser QA: built a three-device/two-pipe circuit via visible controls; moved a cylinder and undid movement; reloaded with topology intact; exported PNG and JSON; reimported exported JSON; tested held 5/2 valve to 100% extension and release to 0%; verified examples locked.
- Responsive viewport checks: 1280 desktop, 820 tablet, 390 mobile. No horizontal page overflow. Real iPad/Android touch hardware has not been tested.
- No browser console errors observed during these checks.
