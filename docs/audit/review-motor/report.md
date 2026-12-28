# Motor Control · teaching review

**Ready for guided introductory labs with a lecturer. Hold off on automated marking of winding selection and phase supervision.** The 18 supplied sequences behaved as described. A learner can nevertheless earn a normal running indication with incorrect winding connections. Until corrected, mark the terminal map alongside the observed outcome. Use RM17TG20 to demonstrate sequence reversal and identify the generic relay's limitation first.

Reviewed motor.html on main `40e00ce`. Report and reproduction files only. After npm ci, both baseline and final npm run check passed 532/532 with no skips. npm start served the site locally. Course context from docs/how-it-works/spec.md and BUILDING-WIRING.md. Priorities assume a lecturer circulating among 30–40 Thai students on 6 January 2027.

### Review boundary

Main includes [PR #67](https://github.com/krissanapong-sing/relaylab/pull/67). Compared the findings against FE-01 through FE-14 in [PR #66](https://github.com/krissanapong-sing/relaylab/pull/66). None is carried forward. The regression tests in tests/review-fundamentals.test.mjs passed. MC05 concerns overloadChangeover, a different symbol from the roller and emergency variants.

A short pauses simulation (dist/app.js:1482–1487). Cases D1 and D21 evaluate the reported fault. Automatic MCB operation is outside the simulation model. The breaker Try state in C is a standalone teaching illustration.

## Errors and top five fixes

The first five rows are the recommended fix order. High means the lesson can give a wrong answer. Medium marks conflicting guidance, a missed diagnostic or misleading animation. Follow each ID for exact steps, actual and expected results, cause, file lines, proposed fix and supporting material. The technical references in A and C apply to the stated configurations only. Comparisons between UI text, engine and renderer use RelayLab's own observable behaviour as the test oracle.

|Rank|ID|Severity|Student impact|
|---|---|---|---|
|1|[MC01](library.md#mc01--high--dahlander-accepts-incorrect-links)|High|Incorrect Dahlander jumpers pass both speed checks|
|2|[MC02](library.md#mc02--high--partial-second-feed-looks-like-valid-low-speed)|High|A second winding across two phases is missed|
|3|[MC03](text.md#mc03--high--phase-failure-relay-suggests-sequence-protection)|High|Generic phase relay guide promises reversal detection|
|4|[MC06](mistakes.md)|Medium|A mistyped contact tag silently defeats a control path|
|5|[MC05](text.md#mc05--medium--overload-contact-guide-leads-to-unavailable-terminals)|Medium|Overload card directs students to absent terminals|
|6|[MC04](text.md#mc04--medium--rm17tg20-range-in-properties)|Medium|RM17 inspector range differs from the cited data sheet|
|7|[MC07](views.md)|Medium|Two speed labels produce identical shaft motion|

## F · Teaching recommendations

These are teaching activities, separate from software errors. S means a short note or prompt, M a worked exercise and rubric, L a larger lesson.

|Rank|What|Why|Effort|Before 6 Jan 2027|
|---|---|---|---|---|
|1|Require a marked terminal sketch before Run and ask “ขั้วไหนต้องปล่อยลอย?”|Reveals hidden bridges even with a running motor|S|Yes|
|2|Ask students to predict KM1 and M1 separately when Q1 opens and recloses in hold|The observed restart distinguishes retained control from power availability|S|Yes|
|3|Give pairs the same phase swap on both relays and have them record the result|Surfaces model assumptions early|S|Yes|
|4|Include one mistyped tag and an open return in a troubleshooting worksheet|Students practise locating the last live point without relying on a fault popup|M|Yes|
|5|Use an independent PE and control-path checklist before accepting submissions|A running icon alone misses an omitted connection in D5|S|Yes|
|6|Collect a start, stop, interruption and restart trace for each timer|Distinguishes the time at which each delay begins|M|No|
|7|Have pairs map one panel terminal back to a diagram for each contactor|Makes grouped housings easier to interpret on a shared tablet|M|No|

## Coverage and reproduction

Run scripts from the repository root with `node docs/audit/review-motor/<file>.mjs` after npm ci. They print observations. No writes to saved projects. The speed exercise uses a disposable browser profile. The supporting Markdown files form part of this report.

|Item|How checked|Result|
|---|---|---|
|[A · Library](library.md)|161 entries, symbol sheet, labels and defaults, propagation and load probes in library.mjs and motors.mjs|MC01–02, individual rows in appendix|
|A extended|lab.mjs, wired E3Z beam interruption, supply failure/return, DC meter, open CT secondary in panelMeter and split button halves|OUT toggled, backup light returned to standby, 24.0 V DC, explicit CT warning, complementary continuity|
|[B · Examples](examples.md)|18/18 browser control sweeps plus timed engine replays in sequences.mjs|Nominal sequences agree|
|[C · Text](text.md)|52 guide groups, notes, example instructions, diagnostic strings and seven cutaways|MC03–05|
|[D · Mistakes](mistakes.md)|22 numbered probes including comparison cases, plus winding faults, mistakes.mjs|MC06 and mixed diagnostic coverage|
|[E · 3D](views.md)|each.mjs and scene.mjs, 322 library placements and 36 example layouts, Chrome WebGL and speeds.mjs|MC07, endpoints matched|
|F · First course|Compared instructions, response to mistakes and lecturer observability|Guided use recommended|

## Unconfirmed

No additional errors asserted. The universal applicability of the overload card's approximate 1.14 multiplier (dist/device-guides.js:520) was not established for all variants. The generic lamp blink frame and renderer use different timing expressions (dist/engine.js:464–465, dist/wiring-bench-76.js:394). A visible discrepancy with a shared time reference was not confirmed.

## What was not tested

Touch emulation at 810×1080 and 1080×810 followed by 1440×900 desktop. Chrome for the main interaction and WebGL passes, Playwright WebKit for guide and cutaway checks. No physical iPad gen 7, native Safari, simultaneous classroom load, real equipment, electrical compliance certification or live student trial. No exhaustive check of every parameter value, multilingual term, warning path, symbol variant, animated mesh or optional guide extension. Engine sequences complement browser targeting. They do not prove sustained multi-touch behaviour. Other subjects and known exclusions are outside this review.
