# Building wiring teaching pack

Primary reference: the user-supplied 232-page teaching PDF, เอกสารประกอบการสอน_for_Tawan_updated20250408.pdf. Read locally; the book and its photographs are not distributed with the site. Symbols and examples are newly drawn.

## Lesson mapping (PDF page numbers)
- Teaching plan: pages 3–5.
- Photo switch: page 68, chapters 3 and 6, worksheets 7 and 13.
- Fluorescent circuit: pages 153–155, figure 6.4; worksheet 11 begins at page 168.
- Socket, consumer unit and separate lighting/socket branches: pages 155–157.
- Combined building installation practice: pages 209–210, worksheet 14.
- Dimmer and energy meter: chapter 3 and chapter 7 teaching plan.

The DSD Level 1 preparation context is described in chapter 8 (page 202). These examples are teaching aids, not an official DSD examination or certification. The public DSD curriculum PDF search result (https://mlearning.dsd.go.th/administrator/public/uploads/docs/7863.pdf) could not be fetched, so no claim of complete official curriculum coverage is made.

## N–PE bond
One bond between N and PE at the main board, on the supply side of the first circuit breaker of the main switch, and nowhere else (also not in a sub-board): Metropolitan Electricity Authority, https://testmeaor.mea.or.th/content/detail/123/310/217. In TN systems an earth fault is a phase-to-neutral short circuit and the path through earth electrodes is disregarded: https://www.electrical-installation.org/enwiki/TN_system_-_Principle. The simulator cannot recognise a sub-board that has no main switch or RCD ahead of it, so it does not report a second bond there.

## Simulation scope
- Logical connectivity only, no impedance/current solver, cable sizing, protection trip curves, earth resistance, or physical installation assessment.
- MCB, RCCB and RCBO contacts can be switched by hand. RCCB and RCBO also trip on leakage from L to PE and when the current of a load does not return through the same device. No residual current or trip time is calculated.
- Main unit is a two-pole main switch plus a separate uninterrupted PE pass-through. Branch breakers and busbars are external components in the example.
- Energy meter has separate L and N pass-throughs. It does not calculate or display a measured kWh value.
- Dimmer cycles OFF/DIM/FULL. Incandescent brightness is an illustrative state, not measured power or a phase-angle waveform.
- Photo switch only passes L to L-prime in the manually selected night state with valid L/N supply.
- Fluorescent model validates a series magnetic ballast without a bypass and a starter between the remaining pins of opposite filaments. The 1.2 second warmup is illustrative. Filaments and discharge are not ideal conducting graph edges, avoiding artificial L–N short circuits. It requires a complete starter connection while operating; physical warm restart and starter-removal behavior are not modeled.
- Socket indicates correct L/N and PE continuity separately; an indication is not a physical safety certification.

## Validation
`node --test tests/*.test.mjs`
New building tests cover all examples, file round trip, two-way switch truth table, fluorescent start/reset and missing/bypassed parts, photo-switch supply requirements, socket polarity/PE, main two-pole isolation with uninterrupted PE, and dimmer states.
Browser checks: fluorescent PREHEAT to LIGHT through real UI, socket status, dimmer cycling, photo switch day/night, and 820×1180 / 390×844 layouts. Actual iPad hardware was not available.
