# Classroom readiness — 11 November 2026

Changes: compact schematic Consumer Unit with 2P main, six branch breakers, six neutral terminals and six PE terminals; wire dragging takes precedence over transparent component/terminal hit areas while actual symbols and visible terminals retain their actions. Existing port indices 0–10 are preserved.

## Verified this session
- 103 automated tests passed, including 128 main/branch combinations and isolation of all six N/PE outputs.
- Pointer handler tests: mouse, touch and pen at 30%, 50%, 100%, 200%, 300% zoom; visible terminal action, symbol movement, locked examples and simulation guards.
- Browser: dragged a wire under a lamp hit area; wire changed from M440 200L440 400 to M440 200L480 200L480 400L440 400 while all three component transforms stayed unchanged. Undo restored the original route.
- Browser: imported a .relaylab fixture successfully; opened the lighting example; example controls stayed locked; switch lit the lamp.
- Browser: 820x1180 tablet layout and 390x844 phone layout checked; phone document width equals viewport width (390). No captured console errors.
- Browser: PNG export downloaded and visually inspected, including main, six branches and N/PE terminal labels.

## Limits
- Native touch injection is unavailable in the in-app browser. Touch/pen code paths were tested programmatically; real iPad/Android hardware and multi-touch physical gestures were not tested this session.
- This is a logical circuit simulator. Breaker operation is manual; overload trip curves, actual current, wire ratings and real installation safety are outside the model.
- No classroom concurrency/load test was performed; no claim of universal device compatibility.

Before class: refresh the published page on the actual teaching device, open an example and try dragging a wire in a new practice circuit. Export important projects before replacing them.
