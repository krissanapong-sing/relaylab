# D · Student circuits

## MC06 · Medium · Missing tag warning skips library contacts

Motor Control, New. Place NC auxiliary contact (sim_contactNC), tag ZZ99, no matching coil. Connect L1 → 11, 12 → lamp X1, lamp X2 → N. Run. Lamp lights and no diagnostic appears. Replace with NO and the lamp stays dark without an explanation. Same silence for overloadNC and sim_contactor3p using the first pole. Expect the existing missing-device hint for this unpaired tag. Resting continuity itself is consistent. See case 22.

dist/protection-checks.js:26,71–82 filters on legacy kinds. dist/catalog.js:234 returns relayContact on these actual parts. tests/protection.test.mjs:90–97 uses legacy nc. Include the library kind and retain valid producer matching. Recheck paired controls before release.

## Coverage

Run `node docs/audit/review-motor/mistakes.mjs`. Each feed lists potentials in printed pin order, null leaves the pin disconnected. Results are simulator observations and assessments of feedback against RelayLab's own guides, not real installation advice. “Silent” refers to the fault list. Powered is the solved flag before UI fault handling.

|Case|Connection or action|Observation and usefulness|
|---|---|---|
|1|L1 to L2 directly|short names both, clear|
|2|coil A2 floating|off, silent, trace return manually|
|3|AC coil N then L1|on, silent, useful comparison|
|4|coil returns on PE|powered flag plus explicit instruction to use N|
|5|motor U/V/W only, PE missing|runs silently, no prompt to revisit PE|
|6|W open|stops silently, inspect W|
|7|U and V both L1|stops silently, inspect phases|
|8|frame PE receives L1|warning identifies M1 and L1|
|9|single-phase winding to PE|off, points to winding|
|10|DC pair on AC motor|off, explicit supply warning|
|11|DC on both SCL4 windings|off, status requests AC|
|12|Z2 omitted|off, names both windings|
|13|star-delta ends open|stopped, incomplete winding status|
|14|rotate lower feeds opposite to star example|frame 3, alternate mapping, no judgement of invalidity|
|15|Dahlander high without common|stops, generic wiring status|
|16|NO with no producer|silent, MC06|
|17|both damper commands high|names simultaneous commands|
|18|NC interrupts own coil|oscillation message points to feedback|
|19|generic phase relay reversed|MC03|
|20|RM17 with L3 missing|reports model limitation explicitly, source in MC04|
|21|reverse example, substitute maintained closed switches for both NC interlocks, S1 then S2|both coils, L1/L3 short reported, does not name missing interlock|
|22|ZZ99 on four contact types with lamp load|MC06|
|A supplemental|Dahlander links and partial second winding feed|MC01–02|

Case 21 modifies a fresh in-memory copy. No saved example is overwritten.
