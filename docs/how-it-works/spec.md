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

## Out of the first set (later)
Pilot-operated check, pressure-compensated flow control, pressure reducing valve, solenoid valve
with pilot stage, limit switch, proximity sensors, timer relay, overload relay, RCD.
