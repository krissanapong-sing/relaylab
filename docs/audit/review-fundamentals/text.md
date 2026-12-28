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

[Findings and teaching decision](report.md)
