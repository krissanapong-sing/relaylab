# Fundamentals Electrical · Lecturer review

Base `b1a46a3`. Findings refer to this revision. All wiring instructions describe **simulator actions only**. Run the attached .mjs files with Node from this directory.

## 1. Teaching decision

Use the supervised lighting exercises. Hold back independent assessment of metering and transformer wiring. A correct indication in this simulator can be obtained with an incomplete circuit.

## 2. Reproduced errors

### FE-01 · High · A CT meter reports current without a primary circuit

In a blank circuit connect L1 to current transformer P1. Leave P2 unused. Connect CT S1/S2 to the matching panel ammeter terminals. Run. Expected no load current [1,2]. Actual “มีกระแสจาก CT” and I > 0, exactly as when adding an incandescent lamp from P2 to N. In a second test, retain the lamp, bridge the simulated CT secondary and remove the meter's S2 lead. Even that one-lead meter reports current. [probes.mjs](probes.mjs), first three rows.

`dist/building-engine.js:318–335` treats any phase on P1/P2 as current and checks reachability of only the first meter terminal. Require evidence of a complete primary load path and both meter leads. Where current is unknown, label connectivity only. Keep the open-secondary caution separate.

### FE-02 · High · An isolated output borrows a return from another winding

Connect Control Transformer H1/H2 to L1/L2. Put an incandescent lamp between X1 and an independent supply N. Leave X2 unused and add no secondary bond. Run. Expected off with an incomplete secondary [2,3]. Actual full light, just as across X1–X2. A lamp between H1 and X2 also lights with X1 free. See “mixed return” and “transformer 03” in probes.mjs. This conflicts with the isolated windings described in `dist/device-guides.js:1267`.

`dist/engine.js:282–298` assigns the same L1/N names to both systems. `dist/building-engine.js:69–72,184–188` tests names only. Keep secondary source identity through the load and require a return to that source.

### FE-03 · High · A valid transformer-fed DC supply stays off

Use the same primary. Wire X1/X2 to L/N of the four-pin AC/DC supply (`sim_powerSupply2`), then +/− to Work Light +/−. Run. Repeat with direct L1/N at the supply. Expected the app's stated 230 V secondary to enable the supply like the direct input [4, representative input range]. Actual the transformer reports 230 V but the light is off. Direct feed lights it. See “cascade” and “direct” in probes.mjs. `dist/engine.js:249–301` finishes the DC supply loop before propagating transformer outputs. Resolve both kinds of derived source together until stable.

### FE-04 · High · An unconnected voltmeter looks like a valid zero

Connect only panel voltmeter V1 to L1 and Run. Compare with both terminals connected to L1. Expected a distinct invalid indication for the first case, as explicitly stated by the app's Thai details. Actual both symbols read 0 V even though the first status says “วัดไม่ได้ … (ไม่ใช่ 0 V)”. This is an internal display contradiction, independent of how a particular physical meter behaves. See the last two rows of probes.mjs and `dist/building-engine.js:202–214`, `dist/building-symbols.js:134–145`. Preserve the invalid state instead of coercing it to zero and show “—” on the sheet.

### Sources opened for the comparisons

1. Schneider Electric, [IEC Type 5 A Split-core Current Transformer](https://download.se.com/files?p_Doc_Ref=7EN02-0479&p_File_Name=7EN02-0479-01.pdf&p_enDocType=Instruction+sheet), 7EN02-0479-01 p. 1, proportional secondary current.
2. US Department of Energy, [DOE Fundamentals Handbook, Electrical Science Vol. 1](https://www.energy.gov/sites/default/files/2026-04/DOE-HDBK-1011-92_VOL1.pdf#page=115), Figs. 13–14, closed and open circuits.
3. Schneider Electric, [Electrical Installation Guide, The electrical separation of circuits](https://www.electrical-installation.org/enwiki/The_electrical_separation_of_circuits), opening discussion of an unearthed secondary. Used for the unbonded case only.
4. Phoenix Contact, [UNO2-PS/1AC/24DC/480W](https://www.phoenixcontact.com/gb/products/2910105/pdf#page=2), input and output data, nominal AC range and DC output. Illustrative, no specific model is asserted for RelayLab.

[Part A · All library probes](library.md)
