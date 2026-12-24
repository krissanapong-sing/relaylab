# How it works · หลักการทำงาน — animated cutaways (first set)

Owner of the technical content: Claude (checked against the course books listed in each card).
Drawing and UI: Codex. Every cutaway must agree with the ISO symbol drawn next to it and with the
simulation state of the part the student tapped.

## Common rules

- 2D SVG cutaway, simple flat style (like a textbook cross-section): body grey hatched section,
  moving parts steel blue, springs as zig-zag, seals dark. No brand look, no logos.
- Colours for fluid in passages: pressurised = same colour as the page's "pressure/supply" legend;
  exhaust / tank return = the page's exhaust/return colour; trapped / closed = page's idle colour.
  Air and oil use the same meaning colours as the circuit view on that page.
- Layout: cutaway on top, the part's ISO symbol below it with the active cell highlighted, then
  2–4 short Thai steps. The step that matches the current state is highlighted.
- Two modes:
  1. **Live**: opened from a part on the sheet while the simulation runs; the cutaway follows that part's
     state (positions, pressures, flows) every frame.
  2. **Try it**: opened from the library or when the sim is stopped; buttons on the cutaway
     (e.g. "กดปุ่ม", "จ่ายไฟ Y1", "เพิ่มแรงดัน") drive a small local state so students can play
     without building a circuit.
- Motion is animated (≈ 150–250 ms) between positions; arrows show flow direction in open passages.
- Port letters on the cutaway are exactly the ones on the symbol (P/A/B/R/S on Pneumatics,
  P/A/B/T on Hydraulics, 1/2/3/4/5 only if the page shows numbers). Labels never overlap lines.
- iPad 7th gen: SVG only, no WebGL; ≤ 1 ms per frame update; touch targets ≥ 44 px.

## 1. 3/2 directional valve, normally closed (Pneumatics, `valve32`)

Construction: spool (or poppet) in a bore, return spring on the right, actuator on the left
(pushbutton / roller / solenoid / pilot — draw the one the part has). Ports: P (supply, bottom
middle), A (working, top), R (exhaust, bottom side).

| State | Spool | Passages | Thai step |
| --- | --- | --- | --- |
| Rest (spring) | pushed left by the spring | A–R open, P closed | สปริงดันลิ้นไว้ ทางลม P ถูกปิด ลมจาก A ระบายออกที่ R |
| Actuated | pushed right, spring compressed | P–A open, R closed | เมื่อกดตัวขับ ลิ้นเลื่อนอัดสปริง ทาง P ต่อกับ A ลมไปยังอุปกรณ์ |
| Released | returns left | A–R open again | ปล่อยตัวขับ สปริงดันลิ้นกลับ ลมที่ค้างใน A ระบายทิ้งที่ R |

Live state: valve position from the pneumatic model (`state.valve[id]`), port pressures as the
2D view uses. Normally-open variant (spring on the other side) = same drawing, mirrored cells.
Source: Festo FluidSIM "Pneumatics basic" slides (02_นิวเมติกส์__IMG.pdf, valve cut-aways).

## 2. 5/2 directional valve (Pneumatics, `valve52`)

Construction: spool with three lands in a bore with five ports: P (1) middle bottom, A (4) and
B (2) top, R (5) and S (3) bottom outer. Two variants from the same drawing:
- single actuator + spring return (spring side = rest cell),
- double actuator, no spring = **memory**: the spool stays where it was last pushed.

| State | Spool | Passages | Thai step |
| --- | --- | --- | --- |
| Cell for P–B | spool left | P–B, A–R | ลมจาก P ไปที่ B อีกด้านของกระบอกสูบ (A) ระบายออกทาง R |
| Cell for P–A | spool right | P–A, B–S | ลิ้นเลื่อนไปอีกตำแหน่ง ลม P ไปที่ A และ B ระบายออกทาง S |
| Memory (no spring) | stays | unchanged after the signal ends | ไม่มีสปริง ลิ้นจึงค้างตำแหน่งเดิมจนมีสัญญาณจากอีกด้าน (วาล์วหน่วยความจำ) |

Check against our symbol: the cell next to an actuator is the cell that actuator selects.
Source: 02 slides (5/2 valve, memory circuit).

## 3. Double-acting cylinder (Pneumatics `double`, Hydraulics `double`)

Construction: barrel, piston with seal, rod with rod seal, end caps with ports A (cap side) and
B (rod side). Optional cushioning not drawn in the first set.

| State | Fluid | Motion | Thai step |
| --- | --- | --- | --- |
| Extending | A pressurised, B to exhaust/tank | rod moves out | แรงจากแรงดัน × พื้นที่ด้านหัวลูกสูบ (A) มากกว่าแรงด้านก้านสูบ ลูกสูบจึงเคลื่อนออก ลม/น้ำมันอีกด้านไหลออกทาง B |
| Retracting | B pressurised, A to exhaust/tank | rod moves in | จ่ายเข้าที่ B ลูกสูบเคลื่อนกลับ พื้นที่ด้านก้านสูบเล็กกว่า จึงหดกลับเร็วกว่า (ไฮดรอลิก) แต่แรงน้อยกว่า |
| Stopped at end | both sides at final pressure | none | ลูกสูบสุดระยะ แรงดันขึ้นจนเท่าค่าที่ตั้ง (ไฮดรอลิก: วาล์วนิรภัยเปิด) |

Show the two piston areas (A full circle, B ring) and, on Hydraulics, the live numbers
F = p·A and v = Q/A from the simulator (piston Ø, rod Ø, pressure, speed).
Live state: Pneumatics `state.position[id]` (0–1); Hydraulics `x[id]` (mm), `v[id]`, `pressure`.

## 4. One-way flow control valve (Pneumatics `flowControl`, ports 1→2 / Hydraulics `oneWay`, ports A→B)

Construction: needle (adjusting screw) over an orifice in one passage, a check valve (ball + light
spring) in a parallel passage.

| Direction | Path | Thai step |
| --- | --- | --- |
| Controlled direction | ball seated, all flow through the needle orifice | ลูกบอลกันกลับปิด ลม/น้ำมันต้องผ่านช่องแคบที่ปรับด้วยสกรู จึงไหลช้าลง |
| Free direction | ball lifted, flow through check + orifice | ไหลย้อนทาง ลูกบอลถูกดันเปิด ไหลผ่านได้สะดวก ไม่ถูกหรี่ |

Show the needle position from the part's opening (%). Teaching note in the card:
Pneumatics usually throttles the EXHAUST air (meter-out) for steady speed; the Hydraulics example
throttles the supply (meter-in, course book p.12) and the excess goes over the relief valve.
Directions: Pneumatics `flowControl` throttles 1→2 and is free 2→1; Hydraulics `oneWay` throttles A→B (A = valve side), free B→A.

## 5. 4/3 directional valve, spring centred (Hydraulics `valve43`)

Construction: spool with lands in a bore, ports P and T bottom, A and B top, a spring on each
side, solenoids Y1 (left) and Y2 (right).

| State | Spool | Passages | Thai step |
| --- | --- | --- | --- |
| Centre (springs) | middle | depends on centre type (below) | ไม่จ่ายไฟ สปริงสองข้างดันลิ้นไว้ตรงกลาง |
| Y1 energised | spool moves right, left cell active | P–A, B–T | จ่ายไฟ Y1 ลิ้นเลื่อน น้ำมัน P ไป A และ B ไหลกลับถังทาง T |
| Y2 energised | spool moves left, right cell active | P–B, A–T | จ่ายไฟ Y2 น้ำมัน P ไป B และ A ไหลกลับถังทาง T |

Centre lands (draw the lands so the passages match exactly):
- Closed: P, A, B, T all blocked — ปั๊มต้องระบายผ่านวาล์วนิรภัย
- Pump recirculation: P–T open, A, B blocked — ปั๊มไหลกลับถังแรงดันต่ำ ประหยัดพลังงาน
- H: all four connected — ลูกสูบเคลื่อนได้อิสระและปั๊มไหลกลับถัง
- Power lines exhausted: P blocked, A–B–T connected — ใช้คู่กับ pilot check ค้างภาระ
- By-pass: P–A–B connected, T blocked
Symbol rule (ISO 1219): the solenoid next to a cell selects that cell. Course book p.10 symbol:
Y1 left. (The book's text on p.10 says Y2 gives P→A, which contradicts its own symbol; follow the
symbol.)
Live state: `cell[id]` ('L' | 'C' | 'R'), pressures, `flow`.

## 6. Pressure relief valve, direct acting (Hydraulics `relief`, also inside the power unit)

Construction: poppet (or ball) on a seat between P (inlet) and T (to tank), spring above the poppet,
adjusting screw setting the spring force. Sensing: the inlet pressure acts on the poppet area.

| State | Poppet | Thai step |
| --- | --- | --- |
| p < setting | seated | แรงดันยังต่ำกว่าแรงสปริง ลิ้นปิด น้ำมันทั้งหมดไปที่วงจร |
| p = setting | lifts | แรงดัน × พื้นที่ลิ้น เท่ากับแรงสปริง ลิ้นยกเปิด น้ำมันส่วนเกินไหลกลับถัง |
| Full flow (end stop / blocked) | lifted more | ลูกสูบสุดระยะ น้ำมันทั้งหมดจากปั๊มไหลผ่านวาล์วนิรภัย แรงดันค้างที่ค่าที่ตั้ง |

Live: poppet lift proportional to the relief flow (`flow[id]` or `flow[powerUnitId + ':relief']`) ÷
pump flow; show inlet pressure and setting in bar.
Source: ไฮดรอลิก_1.pdf (power unit: motor + pump + reservoir + relief valve).

## 7. Relay / contactor (Motor Control and Pneumatics control circuits, coil K / KM)

Construction: coil on an iron core, hinged or plunger armature with a return spring, contacts:
one NO (13–14) and one NC (11–12 / 21–22) on the armature, coil terminals A1–A2.

| State | Armature | Contacts | Thai step |
| --- | --- | --- | --- |
| Coil off | spring holds it away | NO open, NC closed | ไม่มีไฟที่คอยล์ สปริงดึงแกนเหล็กไว้ หน้าสัมผัส NO เปิด NC ปิด |
| Coil on | pulled to the core | NO closed, NC open | จ่ายไฟ A1–A2 เกิดสนามแม่เหล็ก ดึงแกนเหล็ก NO ต่อ NC ตัด (NC ตัดก่อน NO ต่อ) |
| Coil off again | spring returns | back to rest | ตัดไฟ สนามแม่เหล็กหาย สปริงดึงกลับ หน้าสัมผัสกลับสภาพเดิม |

Live: coil state from the page's engine (relay tags on Motor Control, `relay` on Pneumatics).
Use the terminal numbers the page already shows.

## 8. Shuttle valve, OR (Pneumatics `shuttle`, ports X, Y → A)

Construction (Festo TP 101): a bore with a seat at each inlet and a free ball (or disc) between them;
outlet A in the middle. The ball is pushed onto the seat of the inlet without air.

| State | Ball | Passages | Thai step |
| --- | --- | --- | --- |
| No air | where it was | none | ไม่มีลมเข้าทั้งสองทาง ลูกบอลอยู่ที่เดิม ทาง A ไม่มีลม |
| Air at X | pushed to the Y seat | X–A | ลมเข้าที่ X ดันลูกบอลไปปิดทาง Y ลมจาก X ไหลไปที่ A |
| Air at Y | pushed to the X seat | Y–A | ลมเข้าที่ Y ดันลูกบอลไปปิดทาง X ลมจาก Y ไหลไปที่ A (เข้าทางใดทางหนึ่งก็ได้ คือฟังก์ชัน OR) |

Live: `state.logic[id]` (X, Y or both) and the port pressures. With air at both inlets the higher
pressure holds the ball (FluidSIM 5 pp. 435–436).

## 9. Two-pressure valve, AND (Pneumatics `twoPressure`, ports X, Y → A)

Construction (Festo TP 101): a spool with a seal at each end in a bore; outlet A in the middle. Air at
one inlet alone pushes the spool so that the seal closes that same inlet.

| State | Spool | Passages | Thai step |
| --- | --- | --- | --- |
| Air at one inlet | pushed across, seals that inlet | none | ลมเข้าทางเดียว (X หรือ Y) ดันแกนเลื่อนไปปิดทางเข้านั้นเอง ทาง A ไม่มีลม |
| Air at both | one inlet sealed | the other inlet–A | ลมเข้าทั้ง X และ Y แกนเลื่อนปิดได้เพียงทางเดียว ลมอีกทางผ่านไปที่ A (ฟังก์ชัน AND) |
| Different pressures | lower side open | lower inlet–A | ถ้าแรงดันสองทางไม่เท่ากัน ลมทางที่แรงดันต่ำกว่าเป็นทางที่ผ่านไปที่ A |

Live: `state.logic[id]`: Y = spool towards Y (X sealed, A joined to Y), X = the other way.

## 10. Quick exhaust valve (Pneumatics `quickExhaust`, ports P → A, exhaust R)

Construction (Festo TP 101): a flexible disc seal between the inlet P and a large exhaust R, outlet A
beside the seal.

| State | Seal | Passages | Thai step |
| --- | --- | --- | --- |
| Air at P | pressed onto the exhaust seat | P–A | ลมจาก P ดันแผ่นซีลปิดทางระบาย R ลมไหลผ่านขอบซีลไปที่ A |
| P exhausted | pushed back onto the P seat | A–R | ตัดลมที่ P ลมใน A ดันแผ่นซีลกลับไปปิด P และเปิดทาง R ลมจึงระบายออกได้เร็วโดยไม่ต้องย้อนผ่านวาล์ว |

Live: `state.logic[id]` (P or R) and the port pressures.

## 11. Time delay valve, normally closed (Pneumatics `timeDelay`)

Construction (Festo TP 101, FluidSIM 5 p. 449): a pilot-operated 3/2 valve, a one-way flow control
valve and a small air reservoir in one body. The pilot signal fills the reservoir through the
throttle; the 3/2 valve switches when the reservoir pressure is high enough.

| State | Reservoir | 3/2 valve | Thai step |
| --- | --- | --- | --- |
| No pilot | empty | P closed, A–R | ยังไม่มีสัญญาณนำ ถังเล็กไม่มีลม วาล์ว 3/2 ปิดทาง P และ A ระบายออกที่ R |
| Pilot on, filling | pressure rises | unchanged | มีสัญญาณนำ ลมไหลผ่านวาล์วปรับอัตราไหลเข้าถังเล็กทีละน้อย ยิ่งหรี่มากยิ่งใช้เวลานาน |
| Time reached | full enough | P–A | เมื่อแรงดันในถังสูงพอ (ครบเวลาหน่วง) ลิ้นวาล์ว 3/2 เลื่อน ทาง P ต่อกับ A |
| Pilot off | exhausts through the check valve | back to rest | ตัดสัญญาณนำ ลมในถังระบายออกเร็วผ่านเช็กวาล์ว วาล์วกลับตำแหน่งเดิมเกือบทันที |

Live: `state.timer[id]` ÷ the set delay gives the reservoir fill; `state.valve[id]` gives the cell.

## 12. Single-acting cylinder (Pneumatics `single`, Hydraulics `single`)

Construction: barrel with one port A at the cap end, piston with seal, rod; a return spring on the rod
side (Pneumatics, and Hydraulics when Return = Spring); otherwise the load pushes it back.

| State | Piston | Thai step |
| --- | --- | --- |
| A pressurised | moves out | จ่ายลมหรือน้ำมันเข้าที่ A แรงดัน × พื้นที่ลูกสูบชนะแรงสปริงหรือแรงภาระ ลูกสูบจึงเคลื่อนออก |
| A exhausted | moves back | ระบาย A ออก สปริง (หรือแรงภายนอกในงานไฮดรอลิก) ดันลูกสูบกลับ อากาศหรือน้ำมันไหลออกทาง A |
| At the end | stopped | ลูกสูบสุดระยะ ค้างอยู่ตราบที่ยังมีแรงดันที่ A |

Live: Pneumatics `state.position[id]` (0–1) and `state.motion[id]`; Hydraulics `x[id]`, `v[id]`.

## 13. Pressure regulator valve (Pneumatics `regulator2*`, `regulatorGauge`, `regulator3*`)

Construction: Diaphragm between the setting spring (above) and the outlet pressure (below); its stem opens the valve disc. The relieving (3-way) type has a hole in the diaphragm over the stem. Festo TP 101, FluidSIM 5 pp. 437–439.

| Step | Thai step |
| --- | --- |
| 1 | แรงดันด้านออกยังต่ำกว่าค่าที่ตั้ง สปริงปรับตั้งดันแผ่นไดอะแฟรมลง ลิ้นเปิด ลมไหลจาก 1 ไป 2 |
| 2 | แรงดันด้านออกดันไดอะแฟรมจนสมดุลกับแรงสปริง ลิ้นปิดหรือหรี่ลง แรงดันที่ 2 จึงคงที่ตามค่าที่ตั้ง |
| 3 | แรงดันที่ 2 สูงเกินค่าที่ตั้ง ไดอะแฟรมยกขึ้นจนรูกลางเปิด ลมส่วนเกินระบายออกที่ 3 (เฉพาะแบบสามทาง) |

Live: port pressures and the set pressure; `net.wireFlow` for consumption.

## 14. Air service unit (Pneumatics `serviceUnit`, `serviceDetailed`)

Construction: Cyclone bowl with sintered filter cartridge and manual drain, pressure regulator, gauge. No lubricator is drawn, as on the symbol hint. Festo TP 101.

| Step | Thai step |
| --- | --- |
| 1 | ลมเข้าที่ 1 ถูกบังคับให้หมุนวนในถ้วยกรอง แรงเหวี่ยงพาหยดน้ำและฝุ่นหนักไปติดผนังแล้วตกลงก้นถ้วย |
| 2 | ลมผ่านไส้กรองซึ่งดักฝุ่นละเอียดที่เหลือ จึงเข้าสู่วาล์วปรับความดัน |
| 3 | วาล์วปรับความดันลดแรงดันให้เท่าค่าที่ตั้ง เกจแสดงแรงดันด้านออกที่ 2 |
| 4 | น้ำที่ก้นถ้วยต้องระบายทิ้งก่อนถึงขีดสูงสุด มิฉะนั้นลมจะพาน้ำเข้าไปในวงจร |

Live: port pressures. The sequence is shown with Try it.

## 15. Limit switch (Pneumatics control circuit `limitNO`, `limitNC`, `limitCO`, `limitRollCO`)

Construction: Roller lever, plunger, snap blade: common 1, NC 2, NO 4 (course book ch. 2). Only the contacts the part has are drawn and named.

| Step | Thai step |
| --- | --- |
| 1 | ก้านสูบยังไม่ถึงลูกกลิ้ง สปริงดันหน้าสัมผัสไว้ที่ขั้ว 2 จึงต่อ 1–2 (NC) และแยก 1–4 (NO) |
| 2 | ลูกเบี้ยวที่ปลายก้านสูบกดลูกกลิ้ง หน้าสัมผัสดีดไปที่ขั้ว 4 จึงแยก 1–2 และต่อ 1–4 |
| 3 | ก้านสูบเคลื่อนออกจากลูกกลิ้ง สปริงดันหน้าสัมผัสกลับไปที่ขั้ว 2 เหมือนเดิม |

Live: `state.emech[id]`.

## 16. Reed switch (magnetic sensor) (Pneumatics `proxMagnetic`, `reedNO`, `reedNC`, `reedCO`)

Construction: Two blades in a glass capsule on the barrel; a permanent magnet in the piston closes them (course book ch. 2).

| Step | Thai step |
| --- | --- |
| 1 | แม่เหล็กถาวรในลูกสูบยังอยู่ไกล แผ่นหน้าสัมผัสในหลอดแก้วไม่ถูกดูดเข้าหากัน เซนเซอร์ไม่ส่งสัญญาณ |
| 2 | ลูกสูบมาอยู่ใต้เซนเซอร์ สนามแม่เหล็กทำให้แผ่นหน้าสัมผัสดูดติดกัน เซนเซอร์ส่งสัญญาณโดยไม่ต้องสัมผัสกับลูกสูบ |

Live: `state.emech[id]` (piston there) and, for the 3-wire sensor, `state.powered[id]` (supplied and switching).

## 17. Inductive sensor (Pneumatics `proxInductive`)

Construction: Coil and ferrite core in an oscillator; eddy currents in metal damp the oscillation. Course book ch. 2.

| Step | Thai step |
| --- | --- |
| 1 | ขดลวดของวงจรออสซิลเลเตอร์สร้างสนามแม่เหล็กความถี่สูงที่ผิวหน้าเซนเซอร์ เมื่อไม่มีโลหะ คลื่นแกว่งเต็มที่ เอาต์พุตไม่ทำงาน |
| 2 | โลหะเข้ามาในสนาม เกิดกระแสไหลวนในโลหะ ดึงพลังงานจนคลื่นอ่อนลง วงจรตรวจพบแล้วสั่งเอาต์พุตทำงาน (ตรวจได้เฉพาะโลหะ) |

Live: as section 16.

## 18. Capacitive sensor (Pneumatics `proxCapacitive`)

Construction: Active electrode of a capacitor in an RC oscillator that starts to oscillate when an object raises the capacitance. Course book ch. 2.

| Step | Thai step |
| --- | --- |
| 1 | ผิวหน้าเซนเซอร์เป็นแผ่นตัวเก็บประจุ เมื่อไม่มีวัตถุ ค่าความจุต่ำ วงจรออสซิลเลเตอร์ไม่แกว่ง เอาต์พุตไม่ทำงาน |
| 2 | วัตถุเข้ามาใกล้ ค่าความจุเพิ่มขึ้นจนวงจรเริ่มแกว่ง เอาต์พุตจึงทำงาน (ตรวจได้ทั้งโลหะและอโลหะ) |

Live: as section 16.

## 19. Optical sensor (Pneumatics `proxOptical`)

Construction: LED and photodiode or phototransistor in one housing, diffuse (object reflecting) type. Course book ch. 2.

| Step | Thai step |
| --- | --- |
| 1 | LED ส่งแสงออกไป แต่ไม่มีวัตถุสะท้อนแสงกลับมาที่ตัวรับแสง เอาต์พุตไม่ทำงาน |
| 2 | วัตถุสะท้อนแสงกลับเข้าตัวรับแสง (โฟโตไดโอดหรือโฟโตทรานซิสเตอร์) เอาต์พุตจึงทำงาน (รูปนี้เป็นแบบสะท้อนจากวัตถุ) |

Live: as section 16.

## 20. Pilot-operated check valve (Pneumatics `pilotCheck`, `pilotCheckSpring` (ports 1, 2, 21); Hydraulics `pilotCheck` (A, B, X))

Construction: Poppet on a seat, free one way; a pilot piston pushes it off the seat. Course book ไฮดรอลิก_1.pdf, FluidSIM 5 p. 443.

| Step | Thai step |
| --- | --- |
| 1 | ไหลจาก A ไป B แรงดันที่ A ดันลิ้นให้เปิด ไหลผ่านได้อิสระ |
| 2 | หยุดจ่ายที่ A แรงดันที่ B กดลิ้นให้แนบบ่า ไหลย้อนกลับไม่ได้ กระบอกสูบจึงค้างภาระไว้ |
| 3 | จ่ายแรงดันที่ X ลูกสูบนำดันลิ้นให้พ้นบ่า จึงไหลย้อนจาก B ไป A ได้ |

Live: flow direction and the pilot (Hydraulics: pX × 3 > pB, the area ratio of the solver).

## 21. On-delay timer relay (Pneumatics `timerOn`, Motor Control `ton`, `sim_coilDelayOn`)

Construction: Coil, clock and changeover contact 15–16–18 (course book ch. 2); Motor Control shows its contacts 55–56 and 67–68.

| Step | Thai step |
| --- | --- |
| 1 | คอยล์ยังไม่มีไฟ หน้าสัมผัสอยู่สภาพปกติ 15–16 ต่อ 15–18 แยก |
| 2 | จ่ายไฟที่ A1–A2 ไทม์เมอร์เริ่มนับเวลา หน้าสัมผัสยังไม่เปลี่ยน |
| 3 | ครบเวลาที่ตั้ง หน้าสัมผัสจึงสลับ 15–16 แยก 15–18 ต่อ |
| 4 | ตัดไฟ หน้าสัมผัสกลับทันที และเวลาเริ่มนับใหม่จากศูนย์ในครั้งต่อไป |

Live: coil supply, elapsed and set time, contact state from the page engine.

## 22. Off-delay timer relay (Pneumatics `timerOff`, Motor Control `toff`, `sim_coilDelayOff`)

Construction: As section 21.

| Step | Thai step |
| --- | --- |
| 1 | คอยล์ยังไม่มีไฟ หน้าสัมผัสอยู่ในสภาพปกติ 15–16 ต่อ และ 15–18 แยก |
| 2 | จ่ายไฟที่ A1–A2 หน้าสัมผัสสลับทันที 15–16 แยก 15–18 ต่อ |
| 3 | ตัดไฟ ไทม์เมอร์เริ่มนับเวลา แต่หน้าสัมผัสยังค้างอยู่ |
| 4 | ครบเวลาที่ตั้ง หน้าสัมผัสจึงกลับสภาพปกติ |

Live: as section 21.

## 23. Thermal overload relay (Motor Control `overload*`, `sim_overload*`)

Construction: Three heated bimetal strips push one slider that opens 95–96 (IEC 60947-4-1). Inverse-time characteristic.

| Step | Thai step |
| --- | --- |
| 1 | กระแสมอเตอร์ปกติ แผ่นไบเมทัลร้อนเพียงเล็กน้อย หน้าสัมผัสช่วย 95–96 ยังต่ออยู่ คอนแทกเตอร์ทำงานได้ |
| 2 | กระแสเกินค่าที่ตั้งต่อเนื่อง แผ่นไบเมทัลร้อนจนโก่ง ยิ่งกระแสเกินมากยิ่งโก่งเร็ว |
| 3 | แผ่นไบเมทัลดันกลไกให้ 95–96 แยก คอยล์คอนแทกเตอร์ไม่มีไฟ มอเตอร์จึงหยุด ต้องรอให้เย็นแล้วรีเซ็ต (ไม่ใช่อุปกรณ์ป้องกันลัดวงจร) |

Live: open or closed frame; the engine does not calculate current, so step 2 is shown with Try it.

## 24. Residual current device (RCCB / RCBO) (Motor Control and Fundamentals `sim_rccb*`, `sim_rcbo*`)

Construction: L and N pass through one toroid; the difference of the currents induces a voltage in the sensing winding, which releases the mechanism (IEC 61008-1 / 61009-1).

| Step | Thai step |
| --- | --- |
| 1 | กระแสไหลไปทาง L เท่ากับไหลกลับทาง N สนามแม่เหล็กในแกนหักล้างกันหมด ขดลวดตรวจจับจึงไม่มีสัญญาณ |
| 2 | กระแสรั่วลงดินหรือผ่านตัวคน กระแสกลับทาง N น้อยกว่า L ผลต่างทำให้เกิดสนามแม่เหล็กในแกน ขดลวดตรวจจับมีสัญญาณ |
| 3 | กระแสรั่วถึงค่าที่กำหนด (เช่น 30 mA) กลไกปลดหน้าสัมผัสทั้ง L และ N ทันที ต้องหาจุดรั่วก่อนสับกลับ |

Live: contact frame, and the imbalance fault of protection-checks.js.

## 25. Thermal-magnetic circuit breaker (Motor Control and Fundamentals `sim_breaker*`, `sim_tmBreaker*`, `breaker*`, `sim_motorBreaker*`)

Construction: Bimetal (overload) and magnetic coil (short circuit) act on one release; arc chute (IEC 60898-1).

| Step | Thai step |
| --- | --- |
| 1 | กระแสไม่เกินพิกัด หน้าสัมผัสปิด กระแสไหลผ่านแผ่นไบเมทัลและขดลวดแม่เหล็กไปยังโหลด |
| 2 | กระแสเกินพิกัดต่อเนื่อง แผ่นไบเมทัลร้อนแล้วโก่งไปปลดกลไก ยิ่งเกินมากยิ่งตัดเร็ว (เกินเล็กน้อยอาจใช้เวลานานเป็นนาทีหรือนานกว่านั้น) |
| 3 | ลัดวงจร กระแสสูงมาก ขดลวดแม่เหล็กดึงแกนไปปลดกลไกเกือบทันที ห้องดับอาร์กช่วยดับประกายไฟที่หน้าสัมผัส |

Live: contact frame. The two trip causes are shown with Try it.

## 26. Pressure-compensated flow control (Hydraulics `flowControl`, ports A → B)

Construction: Compensator spool in series with an adjustable throttle: the pressure before the throttle closes the spool, the pressure behind it and the spring open it. Course book ไฮดรอลิก_1.pdf.

| Step | Thai step |
| --- | --- |
| 1 | ความดันต่างระหว่าง A กับ B ยังน้อย ลิ้นชดเชยเปิดเต็มที่ อัตราไหลยังไม่ถึงค่าที่ตั้ง |
| 2 | ความดันต่างมากพอ ลิ้นชดเชยเลื่อนมาหรี่ทางเข้า ทำให้ความดันต่างคร่อมช่องหรี่คงที่ อัตราไหลจึงคงที่แม้โหลดเปลี่ยน |

Live: Δp = pA − pB; the solver holds the set flow from Δp = 5 bar.

## 27. Pressure reducing valve (Hydraulics `reducing`, ports P → A, drain L)

Construction: Normally open spool, sensed from the outlet A against a spring; the spring chamber drains through L.

| Step | Thai step |
| --- | --- |
| 1 | แรงดันด้านออก A ยังต่ำกว่าค่าที่ตั้ง สปริงดันลิ้นไว้ให้เปิดเต็มที่ น้ำมันไหลจาก P ไป A |
| 2 | แรงดันที่ A ถึงค่าที่ตั้ง ดันลิ้นต้านสปริงให้หรี่ลง แรงดันที่ A จึงไม่สูงตาม P น้ำมันรั่วในห้องสปริงระบายออกทาง L |

Live: port pressures; the solver throttles over a 2 bar band below the setting.

## Not covered yet

Sequence valve, 3-way reducing valve, pilot-to-close check valve, start-up valve, counter, pressure switch.
