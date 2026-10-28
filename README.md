# RelayLab

เว็บออกแบบและจำลองตรรกะวงจรไฟฟ้า ใช้ทุกเครื่องมือได้ฟรี ไม่ต้องสมัครบัญชี รองรับจอคอมพิวเตอร์ โทรศัพท์ และแท็บเล็ตด้วย responsive layout และ Pointer Events

## เปิดในเครื่อง

ใช้ Node.js แล้วเรียก `npm start` จากโฟลเดอร์นี้ เปิด `http://127.0.0.1:4173` (ที่อยู่นี้ใช้ได้เฉพาะเครื่องที่เปิดเซิร์ฟเวอร์ ส่วนการใช้ข้ามเครื่องต้องใช้ URL ที่เผยแพร่)

## สิ่งที่ทำงานแล้ว

- คลังหลัก 115 รายการอ้างอิงจาก Simurelay Windows 3.0.9.0 รูป ขนาด ขั้ว หมายเลขขั้ว คู่หน้าสัมผัส และเฟรมสถานะใช้ข้อมูลอ้างอิง แบบย่อยเซนเซอร์เลือกจากรายละเอียดอุปกรณ์ ตรวจได้ที่ `symbols.html`
- วาง ย้าย หมุน ทำสำเนา ลำดับหน้า/หลัง เลือกหลายชิ้นด้วย Shift และ Ctrl/Cmd+A ย้อนกลับ/ทำซ้ำ
- ต่อสายมุมฉาก กำหนดเส้นทาง ลากช่วงสาย ลากมุม เพิ่มช่วงหักมุม และจัดสายอัตโนมัติ โดยคงจุดเชื่อมต่อทางไฟฟ้า
- จอสัมผัส: แตะเลือกอุปกรณ์แล้วแตะวาง ลากชิ้นส่วน/สาย เลื่อนพื้นที่ และซูมด้วยสองนิ้ว แผงคลังย่อเก็บได้บนมือถือ
- จำลอง NO/NC, CON, NCNO, crossover, สวิตช์หลายตำแหน่ง, คอยล์, หน่วงเปิด/ปิด/เปิดและปิด, กระพริบ, impulse relay, หน้าสัมผัสหน่วงเวลา และหน้าสัมผัสโอเวอร์โหลดที่อ้างอิงแท็กเดียวกัน
- โมเดลตรรกะแหล่งจ่าย AC/DC, power supply, generator AUTO/ON/OFF, มอเตอร์ DC/1 เฟส/3 เฟส/สตาร์–เดลตา/ดาห์แลนเดอร์/สองความเร็ว และ phase failure relay
- แสดงสายมีศักย์ไฟ บันทึกเหตุการณ์ ตรวจการลัดวงจรและวงจรสั่น
- บันทึกอัตโนมัติในเบราว์เซอร์ ดาวน์โหลด/เปิด `.relaylab` และส่งออก SVG, PNG, พิมพ์/PDF
- วงจรตัวอย่าง 7 แบบ รวมมอเตอร์ DC กลับทิศหมุน
- หมวดและลำดับคลังเทียบกับหน้าต่าง Simurelay แล้วใน Sources, Motors, Auxiliaries และ Switches ลูกศรมอเตอร์เป็นแถบโค้งสีแดงและหัวลูกศรทึบตามภาพอ้างอิง พร้อมคำบอก CW/CCW

## ขอบเขตที่ยังไม่ยืนยัน

ความครบของไฟล์สัญลักษณ์ 115 รายการและพิกัดขั้วตรวจจากข้อมูลแพ็กเกจแล้ว แต่ไม่ได้หมายความว่าพฤติกรรมทุกกรณีเหมือน Simurelay 100% ระบบจำลองเป็นโมเดลตรรกะแบบอุดมคติที่เขียนขึ้นใหม่ ยังไม่ใช่การคำนวณกระแส แรงดัน กำลัง ความร้อน หรือกราฟการทริปของอุปกรณ์ป้องกัน เซนเซอร์และการทริปควบคุมด้วยมือ

ยังไม่รองรับการนำเข้า/ส่งออกไฟล์โครงการของ Simurelay โดยตรง ไฟล์ `.relaylab` เป็นรูปแบบของเว็บนี้ งานที่บันทึกในเบราว์เซอร์ไม่ซิงก์ข้ามอุปกรณ์ ต้องดาวน์โหลดแล้วย้ายไฟล์ ไม่มีผลทดสอบจากฮาร์ดแวร์ iPhone/iPad/Android จริงในเซสชันนี้ การตรวจ responsive ใช้ browser viewport และการทดสอบการสัมผัสในเบราว์เซอร์

## การตรวจสอบ

`npm test` ตรวจระบบจำลอง คลังอ้างอิง และการจัดสาย ข้อมูลรายละเอียดอยู่ใน `tests/` และ `REFERENCE-AUDIT.md`

ผลตรวจรอบก่อนใช้ในชั้นเรียน วันที่ 24 ตุลาคม 2569 อยู่ใน `CLASSROOM-CHECK.md` รวม 47 รายการทดสอบและขอบเขตที่เทียบกับหน้าต่าง Simurelay จริงแล้ว

## แหล่งอ้างอิง

ชื่อ Simurelay และข้อมูลรูปสัญลักษณ์อ้างอิงจากแพ็กเกจที่ติดตั้งในเครื่องของผู้ใช้เป็นของเจ้าของเดิม ไม่รวมโลโก้ของแอปในคลัง รูปทรัพยากรอ้างอิงไม่ได้ถูกประกาศเป็นทรัพย์สินของ RelayLab ตัวเว็บและตัวจำลองเขียนขึ้นใหม่ตามคำขอของผู้ใช้ ไม่มีการแก้ไฟล์โปรแกรม Simurelay หรือระบบการชำระเงินของโปรแกรมนั้น

## การปรับพื้นที่ทำงานและการต่อสายบนจอสัมผัส

- เปิด/ปิดคลังและรายละเอียดได้ทุกขนาดจอ มีปักหมุด แผงลอย และโหมดเต็มพื้นที่ พร้อมจำค่าบนเบราว์เซอร์
- มือถือจัดเครื่องมือสองแถวเพื่อให้ปุ่มต่อสายเข้าถึงได้ จอสัมผัส/ปากกามีบริเวณรับขั้วขนาด 44 px จุดต่อคงขนาดบนจอเมื่อซูม และแสดงขั้วต้นทางพร้อมปุ่มยกเลิก
- ในโหมดต่อสาย แตะสายเดิมเพื่อสร้างจุดจั๊ม แล้วแตะปลายทาง จุดจั๊มที่สร้างโดยตั้งใจจะเชื่อมสายที่ผ่านตำแหน่งนั้น สายซ้อน/ตัดกันเฉย ๆ ไม่เชื่อมไฟฟ้า
- ลากสายให้ซ้อนแนวกันได้ และใช้ปุ่มเลือกสายที่ซ้อนถัดไปในรายละเอียดเพื่อจัดแต่ละเส้น
- ตรวจหน้าจอ 390×844, 820×1180 และ 1280×800 และตรวจการต่อสาย/แตกสายด้วย pen pointer ในเบราว์เซอร์ ผ่านชุดทดสอบรวม 53 รายการ ยังไม่ได้ตรวจบนฮาร์ดแวร์ iPad/มือถือจริง และเครื่องมือเบราว์เซอร์ไม่รองรับการส่ง touch event โดยตรงในรอบนี้

### Compact workspace controls

The header and toolbars adapt to desktop, tablet, portrait phone and short landscape screens. On small screens, the project menu contains file actions, examples and help. The event log is collapsed behind the status-bar info button by default; circuit faults automatically open it. Focus mode hides the header and status bar and restores previous panel visibility when exited (also with Escape). Layout verified at 320×568, 390×844, 820×1180, 844×390 and 1280×800 in the browser; physical-device testing remains outstanding. All 53 existing tests passed.

Built-in examples now include an example prefix, persisted sourceExample metadata and a visible SVG label retained in image/print exports. Renaming or editing retains the origin marker. These are instructional labels, not tamper-proof authorship verification; old saved examples are not retroactively classified.

### Single-phase 4-terminal motor (MEATH SCL(F))

Motors now includes `motorSCL4`, a separate additional device with terminal order U1, U2, Z1, Z2. Source: user-supplied MEATH-M-0620-M manual, printed pages 4 and 6, sections 4.1 and 4.2. U1-Z1 / U2-Z2 yields CCW and U1-Z2 / U2-Z1 yields CW viewed from the drive end. This graph model requires the same single AC phase and N across both winding pairs; it does not model capacitor values, starting torque, centrifugal switches, speed or heating. Missing or incompatible winding supply stops the logical motor. It does not bridge winding terminals electrically. The existing 115 native assets are retained plus this one additional item. Includes a labelled teaching example. Validation: 59 tests, including direction changes, missing supply, DC/earth rejection, short detection, rotation and file round-trip.

### Selection bounds and wire connection cues

All component selection rectangles measure the rendered SVG symbol and visible terminals, including labels, with equal 8-screen-pixel padding; zoom and quarter-turn rotations update the bounds. Browser checks covered all 116 listed items at 0/90/180/270 degrees. Square edit handles show terminals; permanent dots show branching connections; explicit wire-junction dots remain visible. Non-connected orthogonal crossings draw a horizontal arch with a clearance halo. Shared endpoints and explicit junctions do not get arches. Wire paths and their hit regions use constant screen stroke widths across zoom. Routing, graph connectivity and saved coordinates remain unchanged. Explicit junction creation removes its bridge, and undo restores it. Geometry and engine verification: 64 tests.

Terminal markers now use small squares only in edit mode. Running and paused simulation hide edit handles and selection rectangles. Black junction dots remain for explicit junction components and terminals shared by multiple wires; ordinary one-wire device terminals do not receive dots. Junction dots are retained in SVG/PNG/print exports. Browser verification used a parallel two-lamp circuit, confirmed two branch dots and no visible terminal handles during run/pause, and restored handles after Stop. Existing 64 tests passed.

### Classroom usability improvements

Contact and switch details show actual closed contact pairs and modelled terminal potentials instead of a load power flag. Thai search aliases cover common component names and an option searches all categories when a filtered category has no matches. The connection bar keeps a fixed height throughout wiring. Narrow screens show at most one side panel; major display-size changes refit the circuit when not editing an input. A mobile save shortcut and replacement warning explain browser-local storage, and pending autosaves flush on page hide. Verified with manual desktop and emulated mobile/tablet browser checks; physical devices remain untested.

### Wire grid alignment

Dragged wire segments and bends snap their absolute coordinates to the 20-unit grid, rather than snapping only the movement delta. Automatic routes and new doglegs use the same grid. Wire endpoints remain anchored; imported or manually positioned off-grid device terminals may require a short off-grid connection immediately at the terminal. The editor keeps click-without-drag from changing a route and preserves undo/redo. Confirmed in browser by moving an off-grid segment, moving a corner, saving and reopening, undo/redo, a live lamp circuit, and a small-screen viewport. 70 automated checks pass. Physical touch devices were not tested.
