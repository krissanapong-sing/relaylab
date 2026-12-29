fix first — simultaneous faults stop the run, browser Print can misattribute a new circuit, and legacy drafts can change code.

# RelayLab pre-merge review · 29 December 2026

[PR #81](https://github.com/krissanapong-sing/relaylab/pull/81) · `origin/main...origin/claude/circuit-code` · `2ea3fe2...8c08ea3`. Reproduced on the [preview](https://krissanapong-sing.github.io/relaylab/preview/), a local copy of that head, or its engine. Coordinates below are circuit units. All electrical faults are simulator exercises.

## Reproduced findings

| ID | Severity | Steps | Expected | Actual | File and line |
|---|---|---|---|---|---|
| P3 | high | Feed Q from L1. Put a healthy lamp across Q out and N, and short Q out through F to N. Separately feed a two-pole RCCB from L1/N with a second lamp returning to PE. Start with all closed. | F and the RCCB open. Q stays on and time advances. | Preview stops at 0.00 s. It reports F and the PE return, omits the RCCB trip and never commits the trips. The healthy lamp has power in the frozen frame. | `dist/engine.js:588–613,678–690` |
| H2 | high | Electrical or Motor → Export → Print/PDF as Learner A, 12345. Start New, place a part, then use browser Print directly. | A fresh sheet has no previous identity or code in print. | Chrome print media shows Learner A, 12345 and the previous code ETP-RQP above the new Electrical sheet KU3-9GA. Repeated in Motor. The normal Save PNG path stayed clean. | `dist/app.js:521–533,2232–2251`, `dist/style.css:3190–3205` |
| C1 | high | In each subject reload a populated pre-upgrade browser draft without a code. Add a part, record the saved code, undo once while parts remain, then redo. | One code throughout. | Electrical ETP-RQP → T97-WGN → ETP-RQP. Motor, Hydraulics and Pneumatics also changed on undo and reverted on redo. The first history snapshot still lacks a code. | `dist/app.js:267–280,447–450,497–499,2333–2349`, `dist/hydraulic-app.js:290,383,418,1696–1707`, `dist/pneumatic-app.js:101,224,264,2087–2098` |
| C2 | medium | Reload an old nonempty browser draft in each subject. Immediately export the editable project before any edit or PNG. Open that same exported file twice, starting blank each time. | The new export carries one persistent code. | All four exports omitted code. The identical Electrical file reopened as P6Q-ARW and NV9-K3C. Each other subject also produced two different codes. | `dist/app.js:2130–2139`, `dist/hydraulic-app.js:1880–1887`, `dist/pneumatic-app.js:2361–2370`, `dist/circuit-code.js:14–17` |
| W2 | medium | Electrical/Motor with L1 at (400,0), N at (400,440), Light at (400,220). Manually tap bends (360,40) and (360,400) between L1 and N. Place another Light at (360,120). For fluids put pump or air source at (460,−40), gauge at (460,460). Draw both bends at x=500 with y=−100/520 for oil or −80/500 for air. Place or drag a gauge to (500,180). | Preserve manually drawn bends even when they match an automatic route. | Electrical/Motor moved both bends to x=440, oil to 400 and air to 420. Undo restored the chosen path and redo overwrote it again. Wire IDs and endpoints survived. | `dist/app.js:1656–1668`, `dist/hydraulic-app.js:725–736`, `dist/pneumatic-app.js:750–761` |
| P4 | medium | Put an L1–N short behind F and a separate L2–L3 short behind G → G2. Run together. | F reports L1–N and G2 reports L2–L3. | Both correct devices open but both report L1–N and highlight the same 14 terminals. Each message uses the same global fault description. | `dist/engine.js:592–600`, `dist/short-circuit.js:69–73` |
| C3 | low | Read the guide's matching-code claim. Call the shipped newCode() repeatedly with its default random source, tracking the first index of each result. | The guide treats a match as evidence to check. | The guide asserts common origin. GJD-HXA occurred at draws 5,125 and 14,754 in one run. This was a random collision, not a reproduced New reset bug. | `dist/guide.html:245–248`, `dist/circuit-code.js:5–12` |

## Retest of [#78](https://github.com/krissanapong-sing/relaylab/pull/78)

All nine original cases are **fixed** at this head. The new cases above use different steps.

| ID | Result | Repeat observation |
|---|---|---|
| H1 | Fixed | Empty fields across subjects. Changing only the name blocked named PNG download. Previous details require explicit reuse. |
| U1 | Fixed | Pneumatics panel Step advanced a loaded circuit to 0.1 s at 810 px. |
| U2 | Fixed | Fit was tappable at 320 px, starting at x=56. The diagram also fit. |
| U3 | Fixed | Hydraulic Menu changed speed to 0.25× at 320 and 0.5× at 390. |
| P1 | Fixed | RCCB leakage alone tripped Q2 and time advanced past 0.9 s. |
| P2 | Fixed | Ways 2 and 3 opened together. The main and way 1 stayed live. |
| W1 | Fixed | Adding or moving Light onto the straight automatic wire caused a detour. Undo and redo preserved connectivity. |
| G1 | Fixed | Guide names ไฟล์โครงการ for the editable download. |
| G2 | Fixed | Guide distinguishes leakage from a short and directs students to the diagnostic. |

## Checks and limits

- Series breakers, a downstream fuse, two feeds into one fault, a three-phase short, a six-way unit behind a breaker and reclosure onto a persistent fault all selected the nearest protection in the tested circuits. A healthy lamp stayed live. Three Node runs with 150 healthy breaker/lamp branches and one fault (305 parts) took 492–608 ms per fault step, versus 11–15 ms at 45 parts. All 22 targeted repository tests passed.
- In all four editors, coded projects kept their codes through rename, reload, export/open, edits, undo/redo and Example → My circuit. New disabled Undo. Deleting the last part and placing another gave a fresh code. Two same-subject tabs each starting New exported different codes in every pair. Old files and drafts opened. Ordinary off-route manual bends and all checked endpoints survived.
- Local Thai fonts loaded. Names, marks, student numbers and codes were legible in all 12 sampled PNGs at 390, 810 and 1080 px. No clipping reproduced in the sampled forms, controls or PNG headers.
- Tested Windows Chrome with emulated touch. No real iPad Safari, physical printer, completed native PDF, GPU or iPad timing, exhaustive font coverage or exhaustive circuit topologies. H2 was verified in Chrome print-media rendering.
