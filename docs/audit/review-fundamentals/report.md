# Fundamentals Electrical · Lecturer review

Base `b1a46a3`. Findings refer to this revision. All wiring instructions describe **simulator actions only**. Run the attached .mjs files with Node from this directory.

## 1. Teaching decision

**Ready for supervised introductory lighting exercises. Defer independent grading of protection, metering and transformer circuits.** All eleven examples ran through their controls. The larger risk arises when a student builds a plausible but incorrect circuit and gets a convincing positive indication. There are 14 reproduced discrepancies, nine High, four Medium and one Low.

|Priority|Fix first|Why it changes a lesson|
|---|---|---|
|1|Flag every phase-fed PE terminal and suppress conflicting ready states (FE-10/11)|Students can get a running fan or green SPD on a faulted circuit.|
|2|Distinguish open, zero and known PE references on both meters (FE-04/14)|Two displays can teach incompatible answers to the same measurement question.|
|3|Require complete primary and meter paths for CT indications (FE-01)|A disconnected instrument can appear to measure current.|
|4|Preserve transformer circuit identity and enable downstream conversion (FE-02/03)|An incomplete circuit lights a lamp while a complete circuit fails.|
|5|Align protection diagrams and 3D handles with actual pole state (FE-07/13)|A student can mistake a simulation pause for protective operation.|

For the first session, start with B1, B2 and B8. Ask pairs to predict the next H1 state, tap one control, and explain the path. Use the state tables below as the lecturer's answer key. Demonstrate B7 in 2D. For B6 and B10 use the supplied circuits and discuss the known contradictions before inviting edits.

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

### Sources for FE-01 to FE-03

1. Schneider Electric, [IEC Type 5 A Split-core Current Transformer](https://download.se.com/files?p_Doc_Ref=7EN02-0479&p_File_Name=7EN02-0479-01.pdf&p_enDocType=Instruction+sheet), 7EN02-0479-01 p. 1, proportional secondary current.
2. US Department of Energy, [DOE Fundamentals Handbook, Electrical Science Vol. 1](https://www.energy.gov/sites/default/files/2026-04/DOE-HDBK-1011-92_VOL1.pdf#page=115), Figs. 13–14, closed and open circuits.
3. Schneider Electric, [Electrical Installation Guide, The electrical separation of circuits](https://www.electrical-installation.org/enwiki/The_electrical_separation_of_circuits), opening discussion of an unearthed secondary. Used for the unbonded case only.
4. Phoenix Contact, [UNO2-PS/1AC/24DC/480W](https://www.phoenixcontact.com/gb/products/2910105/pdf#page=2), input and output data, nominal AC range and DC output. Illustrative, no specific model is asserted for RelayLab.

### Device and lesson text

See [card coverage](text.md) and [library probe](library.mjs).

### FE-05 · Medium · Impossible terminal instruction

Place Roller changeover (`sim_rollerCON`), open Properties and compare ขั้วต่อ with the three pins. Inject L1 at 11, toggle once. Expected the card to name the actual common and switched endpoints. Actual 11–12 becomes 11–13, while the card says NO uses 13–14. No 14 exists. `dist/reference-symbols.json:8068–8108`, `dist/device-guides.js:668,1532`. Show this variant's map separately. The separate contact example is visible in [OMRON D4B-N Safety Limit Switch](https://www.ia.omron.com/data_pdf/cat/d4b-_n_ds_e_10_12_csm1251.pdf?id=392#page=6), Contact Form, snap-action row. No claim that this virtual part is that OMRON model.

### FE-06 · Medium · Emergency NO card describes an absent NC contact

Select sim_emergencyNO, read the first step and toggle it with L1 on 13. Expected a description of the displayed pair. Actual the card describes an NC opening while the only displayed pair 13–14 closes. The existing misuse warning is useful. Keep it and identify which pair the student is observing. `dist/device-guides.js:824–834,1491`. Reproduce FE-05/06 with library.mjs, rows sim_rollerCON and sim_emergencyNO. Both are card-to-model discrepancies.

### FE-07 · High · Four-pole RCBO lesson reduces the comparison to one L and N

Place sim_rcboBreaker4p, inspect the eight pins, open Properties → How it works → Normal. Compare the card with a two-pole RCBO. Expected the four-pole explanation to account for all conductors through the core [5]. Actual both show the same two poles and I(L) = I(N). The RCBO text repeats the pairwise comparison. A student cannot apply this test to the four-pole device. `dist/app.js:82,1058` drops the variant, `dist/how-it-works-more.js:61–65,346–351,1185` fixes the drawing and equation, `dist/device-guides.js:815` repeats it. Identify the single-phase illustration and add the all-conductor sum for 4P. This is a teaching-card issue independent of bypass detection.

[5] Schneider Electric, [Electrical Installation Guide, Description of RCDs](https://www.electrical-installation.org/enwiki/Description_of_RCDs), opening magnetic-core explanation and Fig. F47.

### FE-08 · Low · Two guided activities cannot be found here

Select sim_buttonNO then sim_rollerNO. Follow ลองใน RelayLab and open Examples. Expected a selectable exercise or named destination page. Actual Start/Stop and P3 Chain Hoist Control are absent from all 11 entries. Shared instructions at `dist/device-guides.js:466,680` ignore `dist/subjects.js:48–51`. Name the destination or substitute a local task.

### FE-09 · Medium · Opposite Thai action words for the same transition

Read Simple lighting and B1, then B5. Start each with S1 off and tap once. Expected one phrase for the transition to conducting. Actual ปิด S1 and ปิดสวิตช์ in the first two but เปิด S1 in B5, while B6 uses ปิด for removing power. `dist/example-guides.js:68,137,170,183–185`. Use “สับ S1 ไปที่ ON (หน้าสัมผัสต่อวงจร)” and “สับ S1 ไปที่ OFF (หน้าสัมผัสตัดวงจร)”.

### Wiring feedback

Run [mistakes.mjs](mistakes.mjs) for FE-10 and FE-11.

### FE-10 · High · Live protective terminals pass silently

Add AC Ventilation Fan, supply L1→L and N→N, then jumper L1 to the fan PE. Run. Expected the same live-PE danger as the socket control [6]. Actual powered=true and no fault. Repeat with the eight-terminal supply L1→LV, N→C, L1→PE. Same omission. Also observed with L1 alone on the PE bar, PE inputs of both consumer units and the PE junction. `dist/protection-checks.js:11,22–30` lists just socket and SPD. Check every designated PE pin and identify the offending part and phase. This finding concerns direct phase on PE, independent of any N–PE bond.

### FE-11 · High · SPD says ready on a faulted connection

Generate B10 and add a direct F2 N–PE jumper, retaining the existing conductors. Run. Expected F2 to show the fault reported by the simulation. Actual local “พร้อมป้องกัน” and green state alongside an explicit forbidden bond fault. In a second run replace the PE wire with a jumper from F2 L to PE. The fault names live PE but F2 describes an absent conductor. B6's socket also says all three are connected on a jumper. `dist/earthing.js:68–89` reports the fault but assigns terminal names afterwards. `dist/building-engine.js:146–157,236–245` derives readiness from those names alone. Give explicit endpoint faults priority over the positive status. Repeated via the B10 and B6 loops in mistakes.mjs.

[6] US OSHA, [Construction eTool, Electrical Incidents — Grounding](https://www.osha.gov/etools/construction/electrical-incidents/grounding), “Equipment Ground” and exposed metal parts. Used for the energized-frame hazard only, not Thai installation rules.

### 3D comparisons

See [viewer steps and sampling script](views.md#optional-browser-probe).

### FE-12 · Medium · B7 DIM and FULL look identical in 3D

Open Dimmer + incandescent, enter Wall 3D, Start and operate S1 through OFF → DIM → FULL. Compare to 2D. Expected the two active states to be distinguishable like the 0.35 and 1 opacity values in dist/building-symbols.js:45–49. Actual same 0.94248 rad handle, lens colour 0xffde65 and light intensity 6 in both states. Status text changes. dist/wiring-bench-76.js:392–399,965–969 uses boolean power and a truth test for the handle. Use the three position indices and lamp frame.

### FE-13 · High · A short looks like an RCCB trip only in 3D

In a new simulation connect L1 to terminal 1 and N to terminal 2 of the same two-pole RCCB. Leave 3/4 unused. Set its initial state to 1, open Wall and Start. Expected agreement with the paused fault state. Actual Q1 handle moves from −0.5 to +0.5 rad (OFF) on a short, while 2D frame stays 1 and there is no trip record. This comparison concerns model consistency only. dist/wiring-bench-76.js:88–90,398 interprets every fault node on the device as a trip. dist/engine.js:304,548–559 only re-solves open for an explicit trip. Derive handle position from the same evaluated pole state as 2D.

### FE-14 · High · Handheld and panel meters disagree on PE

On a new sheet wire a panel voltmeter and Fluke 101 in parallel. Select V AC in the handheld properties. Use L1 at V1/V and PE at V2/COM. Run and repeat with N replacing L1. Expected both meters to follow the same ideal reference convention defined by this assignment and `dist/building-engine.js:4–14`. Actual panel 230 V then 0 V, handheld “— V AC” twice. Both agree on L1/N and L1/L2 controls. [followup.mjs](followup.mjs) prints all four pairs. `dist/commercial-devices.js:86–96` excludes PE from mains. Use the same AC reference classification while preserving a distinct open input. This tests software consistency, not physical site voltages.

## 3. Ranked teaching recommendations

These are optional teaching improvements, separate from the error corrections above. Effort is relative to preparing the first class. S can fit in a worksheet edit, M needs a new worked activity and L needs a larger teaching sequence.

|Rank|What to do|Student benefit|Effort|Before 6 Jan 2027?|
|---|---|---|---|---|
|1|Give each pair a prediction sheet with S1/S2/H1 and one blank path sketch.|The lecturer can distinguish a correct guess from tracing a complete circuit.|S|Yes|
|2|Use a short Thai glossary with ON, OFF, open contact, closed contact, tripped and paused alongside the UI labels.|Lets 30–40 students follow the same spoken instructions.|S|Yes|
|3|Print a one-page scope box beside B6/B10 listing what the simulation actually checks. Ask students to identify one question it cannot answer.|Reduces overconfidence in green indicators and illustrated ratings.|S|Yes|
|4|Assign one student as operator and the other as checker. Swap at B8. Require the checker to name both endpoints of a wire.|Keeps the second student involved and gives the lecturer a quick observable check.|S|Yes|
|5|Use B6 as a branch-isolation exercise. Require separate predictions for H1 and X1 before changing each breaker.|Tests whether students can distinguish a branch from a main control.|S|Yes|
|6|Prepare an instructor-only contrast set with open return, wrong socket polarity and missing PE, then reveal one connection at a time.|Students learn to ask which evidence distinguishes faults with similar visible outcomes.|M|Yes|
|7|After the meter corrections, add paired measurement exercises comparing invalid, zero and nonzero results across instruments.|Builds a repeatable measurement habit before independent assessment.|M|No, wait for fixes|
|8|Pilot a longer assessment in which students diagnose an unfamiliar diagram, explain it in Thai and defend the same answer in Wall view.|Tests transfer beyond memorized examples. Requires a rubric and a device pilot.|L|No|

## 4. Coverage and limits

|Part|Checked how|Result|
|---|---|---|
|A · [Library](library.md)|All 110 entries, visual SVG contact sheet, default construction, terminal maps, continuity or load probes. Additional split button, stack light, emergency supply, arrows and AC meter pairs in followup.mjs.|All icons rendered. FE-01–04, FE-14.|
|B · [Examples](examples.md)|All 11 menu entries, every interactive control, all setting combinations with the engine. Chrome touch portrait, landscape and desktop, plus both touch sizes in Windows WebKit.|All described sequences completed. Language inconsistency FE-09.|
|C · [Thai and English text](text.md)|109 populated card instances, 39 shared bodies, device and canvas notes, example exercises, both cutaways and protection fault branches.|FE-05–09. Original source verification limited as below.|
|D · [Student mistakes](mistakes.md)|27 constructed cases, eight example mutations and four PE endpoint checks. Inspected Thai state and fault output.|FE-10/11, plus message quality observations.|
|E · [3D](views.md)|110 entries placed individually in each layout. Eleven examples × two layouts × three Chrome viewports. Node geometry and desktop moving-part checks.|No disconnected example endpoints. FE-12/13.|
|F · First course|Compared lesson sequence, error feedback and assessment risks with BUILDING-WIRING.md and docs/how-it-works/spec.md, especially §§24–25.|Supervised use with the restrictions in §1.|

### Verification

Branch `codex/review-fundamentals`, base `b1a46a3`. Ran npm ci, npm run check, npm start. Baseline and final check each passed 525/525, no skips. Local Chrome ran at 810×1080 and 1080×810 with touch before 1440×900 mouse. The engine tables use zero-based pin indices, while UI instructions use printed terminal names. Run the seven Node scripts in this folder from the checkout. The geometry scripts use the bundled scene builder. No application, test or deployment edits.

### Unconfirmed

- The [MEA grounding page](https://testmeaor.mea.or.th/content/detail/123/310/217) and [TN principle page](https://www.electrical-installation.org/enwiki/TN_system_-_Principle) were not independently verified here. The single main bond is a supplied premise. No local-code ruling is based on it. The OMRON EU download was inaccessible. The alternate official OMRON sheet opened for FE-05.
- A technical screen of the Thai cards does not independently establish every quoted standard, conductor colour, trip curve, CAT rating, surge waveform, earth resistance or manufacturer-specific timing. These remain unconfirmed. Only the cited sections support the external comparisons above.
- No conclusion on actual response of an unspecified lamp to phase-to-phase voltage, a particular reversed LED driver, or whether standby current alone should trip a specific protective device. These are excluded from the error count.

### Not tested

No physical iPad 7 or Apple Safari, simultaneous class of 30–40 clients, real installation, lab instrument calibration or independent Thai student comprehension trial. No exhaustive 3D hit-target or visual occlusion survey, full animation timing measurement, external certification of every symbol, or survey of circuits imported from other subjects. Browser control checks used touch or mouse in 2D. Detailed 3D motion sampling used the viewer callbacks, not finger operation of every 3D device.
