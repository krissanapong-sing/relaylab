# RelayLab | Four instructors’ pre-semester review

14 December 2026 · Building maintenance B.Tech · First class 6 January 2027

**Teaching decision.** I would release the lighting, contact logic, sequence and hydraulic tracing exercises with instructor supervision. Hold back any assessment that treats a green light, a running motor, a meter value or an empty fault list as evidence of safe wiring. In one blank circuit a coil picked up while a voltmeter across the same two nodes displayed **0 V**.

## What we tried

Four instructor perspectives from one review of [main at 77b01e1](https://github.com/krissanapong-sing/relaylab/tree/77b01e16c8b8663895bee21afad82db244ae4d92). All fault exercises below are **simulation only**. Do not reproduce them on energized equipment.

- **Touch** means local `npm start`, headless Edge with touch enabled. I opened every page at 810 × 1080 and 1080 × 810 CSS pixels, switched light/dark and used Fit in both orientations. I built the four small sheets below in portrait by tapping library cards, canvas and terminals. I used browser automation for selects and for loading additional test documents into a disposable browser profile.
- **Model** means fresh documents assembled in memory with the app's own components and connections, or named example copies, run through the actual engines. I used these for repeatable fault injection, truth tables and timing. The larger exercises were not all hand-wired on glass. I also ran the building, example-circuit, pneumatic 3D and hydraulic-example test files. All 41 tests passed.
- **NEEDS SOURCE CHECK** marks a technical interpretation to check against the department's edition, training rig and data sheets. The observations are reproducible separately. Links identify the relevant scope or equipment example. I did not verify every licensed standard clause or certify individual glyphs.
- **Not tested** on physical iPads, Safari, 30–40 simultaneous clients or real panels. The [live landing page](https://krissanapong-sing.github.io/relaylab/) returned HTTP 200. All functional results are local. No live/local parity check or side-by-side FluidSIM run.

## 1 · Electrical installation instructor | Fundamentals Electrical

**I would use this for switching and conductor tracing.** My first question is “หลอดดับแล้ว จุดไหนยังมีไฟอยู่?” A dark lamp alone cannot answer it.

**Bench notes.** On a blank sheet I placed L1, a one-way switch, an incandescent lamp and N, connected three wires, ran it and tapped S1. In the model I built one-way, two-way and two-way with an intermediate cross switch. Counting up in binary with the first switch as the low bit, lamp states were `01`, `1001` and `10010110`. Every single switch change inverted the lamp. In House distribution I opened the consumer-unit main. The socket lost L and N while PE remained. The energy-meter note explicitly limits the lesson to terminal routing and excludes kWh. Keep that kind of qualification.

**F1 · High · A zero that students could mistake for a safe result.** In a new document connect the panel voltmeter between L1 and PE and press Run. I saw `0 V` in the browser. The engine says “ไม่มีแรงดันระหว่าง V1–V2”. Across L1 and N the same model reads 230 V, and across L1 and L2 it reads 400 V. With the socket neutral open, L1 remained on the line terminal while the meter again returned zero. In `building-engine.js`, `acReading` collapses unsupported pairs and missing references into the same result as equal potentials.

**NEEDS SOURCE CHECK** — verify the course earthing arrangement and the intended meter function against [วสท. 022001-22, 2564](https://eit.or.th/api/public/file/book/66), [IEC 60364-6](https://webstore.iec.ch/en/publication/24656) and [Fluke’s receptacle measurements](https://www.fluke.com/en-us/learn/blog/electrical/diagnosing-power-problems-at-the-receptacle). A line-to-earth reading depends on the supply reference and protective path. Until those are modelled, display “วัดไม่ได้ในแบบจำลองนี้” and identify the live terminal. Do not replace every unknown with a fixed voltage.

**F2 · High · The RCBO lesson contradicts its own mistake guide.** I built L/N through a two-pole RCBO to a 2P+E socket, a lamp and parallel voltmeter. I closed the device, then repeated with the load neutral returning upstream of the device. Both runs had a lit lamp, 230 V, zero faults and “L / N / PE ต่อครบ”. I repeated with the two-pole RCCB and got the same result. A direct simulated L–N short did enter fault state. That establishes short detection only. The RCBO guide says a bypassed neutral trips immediately, without conditioning that claim on load current.

**NEEDS SOURCE CHECK** — distinguish residual imbalance under load from a wiring error at zero load. Check [IEC 61008-1, RCCB](https://webstore.iec.ch/en/publication/67980), [IEC 61009-1, RCBO](https://webstore.iec.ch/en/publication/67981) and the actual device rating. A topology warning and a clear “ไม่ได้จำลองกระแสรั่ว” are defensible now. A timed trip would need current and device data.

**F3 · High · Missing earth and a live earth terminal get nearly the same treatment.** Remove the PE connection and the socket correctly says PE is missing. In a separate model copy assign the socket's PE terminal to L1 instead. The state says both “ยังไม่ได้ต่อ PE” and “ขั้ว PE ต่อผิด”, the lamp stays on and the fault count stays zero. Give an energized PE terminal its own persistent fault, distinct from an open conductor. **NEEDS SOURCE CHECK** against [IEC 60364-5-54](https://webstore.iec.ch/en/publication/68865) and the EIT earthing provisions.

**At the iPad.** The 810-wide log toggle measured 23 × 26. After wiring and starting, the log still showed “แตะพื้นที่ทำงานเพื่อวาง Power Phase N” at 0.45 s. In a full room, a student can mistake the last placement message for the next instruction. During Run the L1, N and PE paths use brown, blue and green/yellow respectively in the normal style. Explain that the colours describe solved potentials. **NEEDS SOURCE CHECK** before using screenshots as a cable-colour key, particularly the dark-theme override in M3. Compare [IEC 60445](https://webstore.iec.ch/en/publication/66712) and EIT practice.

**Before 6 January**

1. Separate unknown, open and measured zero in the meter and its Thai explanation.
2. Flag a bypassed return and state the RCCB/RCBO simulation boundary beside Run.
3. Raise wrong-potential PE to a visible fault even with the inspector closed.

**Later**

1. Add a switched-neutral versus switched-line comparison with identical lamp behaviour.
2. Provide a graded socket fault set with polarity, open PE and shared neutral.
3. Add an energy exercise with stated power and duration alongside the terminal-only meter.

## 2 · Industrial electrical instructor | Motor Control

**I would teach seal-in and jog here.** I ask one student to trace A1–A2 and another to call out what actually reaches U–V–W. If their answers differ, I want them to find out why.

**Bench notes.** On glass I assembled L1, a NO pushbutton, coil and N and ran the three-wire rung. In a fresh model DOL I added NC Stop, F2 95–96, KM1 auxiliary across Start, three KM1 poles, F2, motor and PE. Start latched, Stop released, a correctly tagged trip dropped both coil and motor. Omitting the holding branch gave jog. Changing the power contactor alone to KM2 left KM1 picked up with no phases at M1. Removing L3 left L1/L2 present, M1 off and zero engine faults. These are useful diagnostic exercises if the instructor checks the terminal trace.

**M1 · High · A wrong overload tag still appears to stop the motor.** On an editable copy of Start/Stop (`hold`), change only the NC contact from F2 to F3. Run, press and release S1, trip the power F2, then reset F2. I got KM1 on, M1 off during trip, then M1 on again without Start. The same sequence reproduced on my own DOL. The browser let the mismatched sheet run. A student checking only the shaft could pass the trip exercise with the wrong control path.

**NEEDS SOURCE CHECK** — the app guide describes 95–96 dropping the contactor. Compare a separate overload relay and a motor-protective breaker using [IEC 60947-4-1](https://webstore.iec.ch/en/publication/74487) and [Schneider’s TeSys control diagrams](https://download.se.com/files?p_Doc_Ref=DOCA0189EN&p_File_Name=TeSys_Giga_Contactors_and_Thermal_Overload_Relays_IG_DOCA0189EN-06.pdf#page=176). Clarify which device opens the power path. Grade the coil dropping and staying dropped after reset.

**M2 · High · The same coil accepts PE as its return.** In a fresh engine document put a generic `sim_coil` and panel voltmeter in parallel. L1–PE picked up KM1 with zero faults and the F1 reading of 0 V. L1–N, L1–L2 and DC+/DC− also picked up that coil in separate trials. **NEEDS SOURCE CHECK** against [IEC 60204-1](https://webstore.iec.ch/en/publication/26037) and a [rated 230 V AC coil example](https://iportal.se.com/Contents/docs/SQD-LC1D18P7_DATASHEET.PDF). Flag PE as a functional return and explicitly identify an unrated logic coil. Do not imply the same physical coil suits every supply.

**M3 · Medium · Dark mode changes the phase cue.** Open the default DOL, select Night mode, Run and inspect the incoming L2 path. Its computed stroke was `#f4f7f8` on `#141c21`, versus the base L2 style `#202124`. It is legible, but a projected screenshot loses the black phase cue. Keep the contrast and add explicit phase labels or a keyed legend. The log target is as small as on Fundamentals.

**Interlock and timing challenge.** In `reverse`, Forward held against a subsequent Reverse demand. Stop then Reverse changed the outer phases from L1/L3 to L3/L1. Applying both demands in the same initial model step energized both tags and produced a phase fault. This was a model injection, not a two-finger UI result. In `star`, sampling at 10 ms showed KM2 dropping and KM3 picking up in the same sample at about 5.10 s. **NEEDS SOURCE CHECK** before teaching physical changeover from this trace. [Schneider’s star–delta note](https://www.se.com/uk/en/faqs/FA24956/) explains why opening time matters. The trace demonstrates order but cannot establish mechanical exclusion or dead time.

**Before 6 January**

1. Check F2 and 95–96 pairing on Run and expose the restart result after reset.
2. Reject a PE return in the grading logic and distinguish coil supply from logical state.
3. Add a simultaneous-command test and mark the star–delta transition as idealized.

**Later**

1. Add a fault exercise with a missing phase and a separately energized coil.
2. Show control and power traces side by side with persistent L1/L2/L3 labels.
3. Offer equipment-specific coil ratings and an adjustable changeover interval.

## 3 · Pneumatics and electro-pneumatics instructor | Pneumatics

**I would use the board for prediction, then pause at each endpoint.** My students have to distinguish “ถึงตำแหน่งแล้ว” from “มีสัญญาณออกแล้ว”. At present the board can reward the wrong answer.

**Bench notes.** From blank I tapped a source, 3/2 and single cylinder, connected P and A, and ran it. In independent model builds, inputs 00, 10, 11, 01, 00 gave cylinder endpoints `00100` for two-pressure AND and `01110` for shuttle OR. A three-second pneumatic on-delay held the cylinder back over the first interval, then extended under maintained pilot and reset on release. My fresh 24 V pushbutton → K1 → NO contact → Y1 → 5/2 rig extended and returned. Renaming the coil alone to Y2 produced helpful Thai warnings on both unmatched ends. Disconnecting the working line in `double` produced a supply-to-open-path warning.

I pulsed the indirect example and the double-pilot memory example. Only memory retained extension until the opposing pilot. The roller sequence visited `00 → 10 → 11 → 01 → 00` in A/B order. The maintained limit-switch example `epL3` repeated, `epS1` returned, `epT1` reversed after its dwell, and `epC1` stopped with C1 at 3 and both the released command and reset returned the count to 0. I opened and ran Sequence and Counter in WebGL and toggled Labels. The numbered checks below use model frames and the board's actual meshes.

**P1 · High · A sensor with no supply lights up in 3D.** Copy `epS1`, remove only S1.3’s + connection, pulse Start for 100 ms and inspect after four simulated seconds. Repeat with only − removed. The cylinder stayed extended. Position detection was true, the switched output was off and no warning appeared. The 2D sensor symbol reads `powered`, the cylinder marker reads `emech`, and the 3D indicator lit from `emech`. All ten combinations of missing lead and generic, magnetic, inductive, capacitive or optical sensor behaved this way. The intact control returned.

**NEEDS SOURCE CHECK** — distinguish a passive reed contact from a powered three-wire device. Compare [Festo sensor variants](https://ftp.festo.com/public/pneumatic/SOFTWARE_SERVICE/Documentation/2011/EN/SMX-1_EN.PDF#page=6) and [IEC 60947-5-2](https://webstore.iec.ch/en/publication/32517) for applicable proximity switches. Keep the mechanical mark. Drive the output LED from the actual electrical signal and identify the missing supply.

**P2 · Medium · Roller contact can lag the rod by one frame.** Run `sequence` from rest with 20 ms steps, hold 0S1 for the first five steps and call the board update after each step. At step 11, 1S2 still reported pressed with A already at 0.765 of stroke. Cam-to-roller centre distance minus both radii was 12.39 board mm. At 10 ms the corresponding gap was 3.85 mm. Mechanical inputs are sampled before motion, but the board presents them with the new position. A static endpoint test misses this. Synchronize the displayed sample and preserve the one-way roller pulse.

**P3 · Medium · One tag looks like two physical switches.** In Counter, inspect the two S1.3 contacts at the end of 1.0. I found two identical 2D marker texts at SVG (570,116) and two separate roller bodies in 3D. A student making a parts list cannot tell whether to collect one changeover device or two switches. **NEEDS SOURCE CHECK** against the rig and [ISO 1219-2](https://www.iso.org/standard/51200.html) drawing practice. If one device is intended, group its contacts and show one roller. Otherwise assign distinct tags.

**At the iPad.** Sequence fitted at 56% in portrait. The 3D label toggle helps clear the hoses. The overlapping S1.3 markers persist at any zoom. A deliberately unknown roller target gave both a named Thai warning and a board warning badge. I would use that as the example of good feedback for P1. Sustained frame rate on a 7th-generation iPad was not tested.

**Before 6 January**

1. Make an unpowered sensor visibly different from a powered detection in both views.
2. Test contact geometry across moving frames, including reversal and idle return.
3. Resolve the physical identity and marker placement of S1.3 in Counter.

**Later**

1. Add a TP101-style worksheet comparing AND with OR using the four input combinations.
2. Add a synchronized trace for pilot, rod position, limit, relay and counter.
3. Add a fault exercise contrasting a missing supply lead, a missing target and a blocked exhaust. Use [Festo’s training sequence](https://www.festo.com/us/en/e/technical-education/educational-concepts/curriculum-development-for-technical-education/learning-path-digitalisation-pneumatics-id_1709262) and review stored-energy teaching against [ISO 4414](https://www.iso.org/standard/44790.html).

## 4 · Hydraulics instructor | Hydraulics

**I would use all nine as reading sheets.** Run was correctly disabled throughout. I ask “เมื่อลิ้นอยู่ตำแหน่งกลาง น้ำมันจากปั๊มไปไหน?” before asking what moves. The closed and recirculation drawings make a useful pair.

**Bench notes.** I placed the compact unit, 4/2 and double cylinder on a blank sheet and tapped P–P, T–T, A–A and B–B. I opened all nine examples by touch in dark mode and returned through My circuit. I checked the model's port sets and drawings. All 108 enabled port endpoints were used. On a fresh 4/3 the five centre choices produced five different SVG drawings, and unchecking one spring cleared both. I checked the filled pump and motor triangles, working ports, pilot and drain paths against the intended functions. Default library symbols rendered without missing numeric values. Full [ISO 1219-1](https://www.iso.org/standard/60184.html) glyph conformity was not tested.

| Drawing | What I would ask students to trace |
| --- | --- |
| Power unit | Follow 0M1’s shaft to 0P1, gauge and relief on P, then filter to tank. The shaft meeting is visual. There is no external load in this sheet. |
| Single-acting, 3/2 | At rest A returns to T. Ask what external force returns the rod when no cylinder spring is drawn. |
| Double-acting, 4/2 | Spring side P–B and A–T. Identify B at the rod end before energizing Y1 on paper. |
| Double-acting, 4/3 closed | All four ports blocked in centre. Ask where the fixed pump's flow can go in the compact unit. |
| Motor, pump recirculation | Trace P–T separately from the blocked A and B lines and identify both inward motor triangles. |
| Holding a load | 1V2 passes from valve A toward the cap end. X goes directly to the rod-side branch. The dashed segment is straight. |
| Speed control | Trace meter-in from 1V2 A to B, then the free check path on return. |
| Constant speed | The compensated valve is in the common P line. Ask what happens when available pressure falls. |
| Lower pressure branch | 60 bar source setting, 30 bar reducer setting, gauge downstream, L to return. 1V1 and 2V1 correctly show Y1 and Y2. |

**H1 · Medium · A copied pilot circuit changes line convention.** Compare Holding a load with a blank sheet. Add a pilot-operated check and tee, then connect X to the tee. The hand-drawn path was solid. The example uses `8 5` dashes. The same example-only condition in `hydraulic-app.js` gates the `3 3` drain style. I inspected that branch in source and did not separately draw L. Properties for the check offered label, Rotate and Duplicate but no mirror. Rotation alone cannot move X to the other side while keeping A below B. **NEEDS SOURCE CHECK** against [ISO 1219-2](https://www.iso.org/standard/51200.html) and the local TP501 legend before specifying a dash convention. The inconsistency is observable regardless of the selected convention.

**H2 · Medium · Rebuilding the two branches silently repeats Y1.** Add two 4/2s. In each Properties panel select Solenoid on the left. I saw 1V1/Y1 and 1V2/Y1 with no warning. The worked example already distinguishes the two commands. Suggest the next unused coil and flag duplicates for confirmation. Do not silently rewrite an intentional shared designation.

**H3 · Medium · Constant speed needs a condition.** The Thai caption can read as a guarantee. **NEEDS SOURCE CHECK** against the training valve's operating range. A [Bosch Rexroth compensated valve data sheet](https://apps.boschrexroth.com/products/compact-hydraulics/ch-catalog/pdf/0TF1020009Z_RE18329-70.pdf) gives a minimum differential for that particular device. Do not copy its number to a generic component. I would add “รักษาอัตราการไหลได้เมื่อมีความดันต่างคร่อมวาล์วเพียงพอ” and ask students to distinguish flow from cylinder speed in each direction. Compare the [Festo TP501 equipment set](https://media.festo.com/media/235077_documentation.pdf#page=121).

**At the iPad.** In 1080 × 810 open Holding a load, tap the cylinder and try My circuit. The centre of that button was covered by the Properties close button. Close Properties first, then tap My circuit. Keep the return action exposed while inspecting a drawing.

**Before 6 January**

1. Give student X/Y and L connections the same styles as the worked drawings.
2. Suggest unique coil names and show a duplicate warning.
3. Qualify the constant-speed caption and add a neutral-flow question to the two 4/3 lessons.

**Later**

1. Expose horizontal mirroring for the pilot check with its port targets kept aligned.
2. Add a drawing audit for open ports, ambiguous crossings and repeated designations.
3. Add a stored-energy worksheet for the accumulator and held-load examples, reviewed against [ISO 4413](https://www.iso.org/standard/44781.html).

## Joint decision

All four pages kept the requested viewport width. English subject tabs, the library, Fit and Thai hints transfer well. Both electrical pages opened on practice diagrams in a fresh profile. Both fluid pages opened empty. The electrical pages use wires, Pneumatics separates tubes and wires, and Hydraulics counts pipes. Keep the discipline-specific terms and standardize the first instruction for starting a blank sheet. In landscape the first three pages had a 34 × 42 theme button and 42-high Examples and Help buttons. Hydraulics cleared the 44-pixel comparison on those controls. These measurements are usability cues, not claims about failed taps.

For the first class I would issue a one-page prediction sheet and require the terminal or port trace alongside each screenshot. Check electrical glyphs using the department's [IEC 60617 database](https://webstore.iec.ch/en/publication/2723) access. [FluidSIM](https://www.festo.com/us/en/e/technical-education/industrial-workforce-development/course-offer/sensor-fluidsim-id_1852309) is a teaching comparator, not evidence of numerical equivalence.

High indicates a plausible unsafe inference or an incorrect diagnostic conclusion. Medium affects tracing or reproducibility. Effort estimates cover the smallest useful mitigation, with S for a local change, M for linked UI and model work, and L for broader solver or equipment modelling.

| ID | Expert | Severity | Page | Finding | Effort |
| --- | --- | --- | --- | --- | --- |
| F1 | Installation | High | fundamentals.html | Unsupported L1–PE measurement displays a definite zero | S |
| M2 | Motor | High | index.html | Coil picks up on PE with no fault, even beside a 0 V reading | M |
| M1 | Motor | High | index.html | Wrong 95–96 tag masks failed dropout and allows restart on reset | M |
| F2 | Installation | High | fundamentals.html | Bypassed neutral looks complete despite the RCBO guide | M |
| F3 | Installation | High | fundamentals.html | Live socket PE gets a mixed message and no engine fault | M |
| P1 | Pneumatics | High | pneumatics.html | Unpowered proximity sensor lights on the 3D board | M |
| P2 | Pneumatics | Medium | pneumatics.html | Pressed roller and moving cam disagree at reversal | M |
| H1 | Hydraulics | Medium | hydraulics.html | Student pilot line loses the example's dashed convention | S |
| P3 | Pneumatics | Medium | pneumatics.html | Counter overlays two S1.3 markers and shows two physical rollers | M |
| H2 | Hydraulics | Medium | hydraulics.html | Two new solenoid valves default to the same Y1 | S |
