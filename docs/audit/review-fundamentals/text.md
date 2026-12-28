# C · Text and cutaways

Generated all 110 card requests in Chrome at each size. 109 returned cards, 39 distinct bodies. Text annotation has none. Read shared Thai descriptions against labels, hints and probe outcomes. The [part table](library.md) maps each variant to its body. This is a comparison with the app. External assertions beyond opened evidence are not certified.

|Card keys or hint|Checked against|Result|
|---|---|---|
|phase, neutral, earth, supply|Source sets, conductor names, bundled pins|Names align. GND seeds PE. Colour-code references remain unconfirmed.|
|dcPlus, dcMinus, dcSupply|Battery and supply output pins|Polarity names agree. Cascade exception FE-03.|
|controlTransformer|H and X pairs, primary threshold|Description promises separation, FE-02.|
|mcb, fuse, isolator|Initial and toggled pole traces|States agree. Real trip curves and replacement practice are explanatory only.|
|rcd, rcbo|B10 and residual fault language|Single-phase demonstration works. Four-pole mismatch FE-07.|
|button, selector|Tap versus hold, common and separate contacts|Maintained versus momentary distinction clear. FE-08.|
|estop, limit|Terminal labels and state tables|FE-05, FE-06 and FE-08.|
|buzzer, lamp|X terminals, colour table, stack R/Y/G note|Generic card does not detail stack channels. Specific hint does. No sound-level claim tested.|
|emergencyLight|Battery hint and armed flag|Initial mains and then removal are explicit.|
|motor1ph|Fan L/N and vent PE|Winding discussion goes beyond accessible pins. See mistake matrix.|
|panelMeter, currentTransformer|Selector sequence, CT warning and meter states|FE-01/04. Position 0 is described as zero despite the open-input detail.|
|multimeter|Mode text and voltage-only note|Scope differentiated. CAT rating not verified here.|
|houseSwitch|B1/B2/B8 and gang controls|Distinguishes common, travellers and intermediate. FE-09 for example wording.|
|consumerUnit, busbar|Two- and six-way notes, B6|Distinguish main and branch controls. B6 input bridge exists.|
|socket|L/N reversal and open earth|Both messages actionable.|
|fluorescent|Three device notes and B5 timing|Order matches. Times explicitly illustrative.|
|photoSwitch, timeSwitch, pirSwitch|Supply and L′, day/night, schedule and occupancy taps|Hints make manual simulation explicit.|
|dimmer|B7 and lamp frame|Three levels named, no power reading claimed.|
|energyMeter|IN/OUT paths and kWh caveat|Correct scope in hint.|
|surgeProtector, earthRod|B10 F2 and E1, missing PE|Readiness indication only. No surge test.|
|terminalBlock, connection, diode|Top/bottom pairs, jumpers, arrows and one-way path|Numbers match. Same-tag arrows join in dist/engine.js:104–109.|
|Canvas and inspector hints|dist/app.js:1040–1047,1127,1271–1280,1347–1349 and all populated catalog notes|Placement, termination and Esc instructions match actions. “ทำงาน / ทริป” conflates two outcomes for a generic initial state.|
|RCD Try it|Normal, Leakage, Trip|Equal, unequal, tripped. Path remains on until Trip.|
|MCB Try it|Normal, Overload, Short circuit|ON, Tripped, Tripped. Two causes are demonstrations.|
|Live adapter|dist/app.js:82–105 and dist/how-it-works-more.js:252–256,346–358|Reads first pole and Thai trip text. Pole count lost, FE-07.|
|Short and PE faults|engine.js:304, protection-checks.js:22–50|Names conflicting potentials, live earth or misuse. Return text names N. See D.|
|Bond faults|earthing.js, both message templates|Names downstream device or endpoint and intended main location.|
|RCD fault variants|protection-checks.js:103–135|Leak, reversed direction, N bypass and L bypass name the device and path.|
|Other engine warnings|Unmatched contacts, motor winding and feedback messages|Reviewed scope only. No corresponding relay-coil or motor winding exercise in this library.|
|Local status hints|building-engine.js:128–338|Source, time, fan, lamp, socket, SPD, tube and meter states. See FE-01/04 and D.|

## Text findings

**FE-05 · Medium · Impossible terminal instruction.** Place Roller changeover (`sim_rollerCON`), open Properties and compare ขั้วต่อ with the three pins. Inject L1 at 11, toggle once. Expected the card to name the actual common and switched endpoints. Actual 11–12 becomes 11–13, while the card says NO uses 13–14. No 14 exists. `dist/reference-symbols.json:8068–8108`, `dist/device-guides.js:668,1532`. Show this variant's map separately. The separate contact example is visible in [OMRON D4B-N Safety Limit Switch](https://www.ia.omron.com/data_pdf/cat/d4b-_n_ds_e_10_12_csm1251.pdf?id=392#page=6), Contact Form, snap-action row. No claim that this virtual part is that OMRON model.

**FE-06 · Medium · Emergency NO card describes an absent NC contact.** Select sim_emergencyNO, read the first step and toggle it with L1 on 13. Expected a description of the displayed pair. Actual the card describes an NC opening while the only displayed pair 13–14 closes. The existing misuse warning is useful. Keep it and identify which pair the student is observing. `dist/device-guides.js:824–834,1491`. Reproduce FE-05/06 with library.mjs, rows sim_rollerCON and sim_emergencyNO. Both are card-to-model discrepancies.

**FE-07 · High · Four-pole RCBO lesson reduces the comparison to one L and N.** Place sim_rcboBreaker4p, inspect the eight pins, open Properties → How it works → Normal. Compare the card with a two-pole RCBO. Expected the four-pole explanation to account for all conductors through the core [5]. Actual both show the same two poles and I(L) = I(N). The RCBO text repeats the pairwise comparison. A student cannot apply this test to the four-pole device. `dist/app.js:82,1058` drops the variant, `dist/how-it-works-more.js:61–65,346–351,1185` fixes the drawing and equation, `dist/device-guides.js:815` repeats it. Identify the single-phase illustration and add the all-conductor sum for 4P. This is a teaching-card issue independent of bypass detection.

5. Schneider Electric, [Electrical Installation Guide, Description of RCDs](https://www.electrical-installation.org/enwiki/Description_of_RCDs), opening magnetic-core explanation and Fig. F47.

**FE-08 · Low · Two guided activities cannot be found here.** Select sim_buttonNO then sim_rollerNO. Follow ลองใน RelayLab and open Examples. Expected a selectable exercise or named destination page. Actual Start/Stop and P3 Chain Hoist Control are absent from all 11 entries. Shared instructions at `dist/device-guides.js:466,680` ignore `dist/subjects.js:48–51`. Name the destination or substitute a local task.

**FE-09 · Medium · Opposite Thai action words for the same transition.** Read Simple lighting and B1, then B5. Start each with S1 off and tap once. Expected one phrase for the transition to conducting. Actual ปิด S1 and ปิดสวิตช์ in the first two but เปิด S1 in B5, while B6 uses ปิด for removing power. `dist/example-guides.js:68,137,170,183–185`. Use “สับ S1 ไปที่ ON (หน้าสัมผัสต่อวงจร)” and “สับ S1 ไปที่ OFF (หน้าสัมผัสตัดวงจร)”.
