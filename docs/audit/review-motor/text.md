# C · Language, instructions and diagnostics

## MC03 · High · Phase Failure Relay suggests sequence protection

In Motor Control add Phase Failure Relay (sim_phaseFailure), read the device guide then run L1/L2/L3 to the matching inputs. Stop and interchange only L1/L2. Run again. Both give active frame 1. Repeat using Schneider RM17TG20 to see ผิดลำดับเฟส on the swap. Repro in library.mjs, rows sim_phaseFailure and rm17. The shared Thai card promises release on reversal (dist/device-guides.js:754–765,1557). Expect text matching each model. dist/engine.js:323–325,427–429 checks only distinct phases for the generic device. Suggested generic copy “รุ่นจำลองนี้ตรวจว่ามีไฟครบสามเฟส แต่ไม่ตรวจลำดับเฟส” and reserve sequence instructions for RM17. This diagnoses an internal contradiction. No assumption that all phase relays detect reversal.

## MC04 · Medium · RM17TG20 range in Properties

Add Schneider RM17TG20 to a blank sheet and select it. The note reads “รับไฟจากสามเฟส 208–480 VAC”. Expect the published Uc 208–440 V AC with limits identified separately if needed. [Schneider Electric, RM17TG20 product data sheet, p. 1, Main and Complementary](https://download.se.com/files?p_Doc_Ref=RM17TG20_DATASHEET&p_File_Name=RM17TG20_DATASHEET_GB_en-GB.pdf&p_enDocType=Product+Data+Sheet) distinguishes Uc from 183–484 V supply limits and lists sequence detection. dist/commercial-devices.js:22 supplies the literal shown by dist/app.js:1277–1281. Align with the cited sheet or identify the exact revision if different. No effect on the 400 V exercise observed.

## MC05 · Medium · Overload contact guide leads to unavailable terminals

Add Overload Changeover Contact 11–12–13, open its card, compare ขั้วต่อ with Properties. Feed L1 to 11 and use two lamps from 12 and 13 to N. Run and tap the contact. Normal 11–12 changes to 11–13 (also reproduced by continuity in library.mjs). The card directs learners to power poles and 95–96 / 97–98. None exist here. Expect the card to explain this manually operated symbol and distinguish the separate 95–96 part used in hold. dist/device-guides.js:515–526,1523 matches all overload names. Special-case dist/catalog.js:193–211 using dist/app.js:1157 and dist/engine.js:114 as the contract.

## Coverage

WebKit at both touch sizes and desktop. Generated the guide HTML for every library type, checked summary and missing strings, then exercised all 19 available Try states across seven cutaways via openCutaway. The [library table](library.md) maps every type to the 52 guide keys. Text annotation has no card. This is a content and consistency screen, not independent validation of every formula or linked publication.

|Item|Checked how|Result|
|---|---|---|
|Supply and return, transformer, DC supply, earth|Thai terms, polarity, supply notes vs probes|400/230 model explicit in inspector|
|Protection, isolator, phase, overload|terminal and trip descriptions vs installed symbol|MC03–05|
|Commands, limits, coil, auxiliary, contactor, timers, counter|read instructions against state traces and examples|timing steps distinguish delay edges|
|Motors and multi-speed|guide wiring vs actual response|MC01–02|
|Sensors, plant and loads|linked behaviour, notes, control names|automatic cycles agree with supplied sequences|
|Panel meters, CT, terminal blocks, diode, connections|labels and available units|meter note distinguishes indication from calculation|
|16 catalog notes and inspector hints|compared rendered fields and source including tags, initial state, variants and presets|MC04. Manual 11–12–13 hint clearer than guide|
|18 example guides|steps, try-it and common mistakes vs B|no additional reproducible mismatch|
|How it works|coil and contactor on/off, TON/TOFF on/off/time, overload normal/hot/trip, RCD normal/leak/trip, breaker normal/heat/short|NO/NC paths switch, 95–96 disappears on trip, RCD and breaker show trip|
|Fault messages in engine.js:303,456–460,595–601, earthing.js:81–89, protection-checks.js and plant-model.js:275|read short, PE, N bond, orphan, bypass/direction, winding supply, oscillation and opposing orders|Thai generally identifies cause. “วงจรไม่ลู่เข้าสู่สถานะคงที่” alone gives little guidance. See D for triggered subset|

The browser pass did not exercise every dynamic hint, all language permutations, live cutaway links or all fallback faults. No Thai student comprehension study.
