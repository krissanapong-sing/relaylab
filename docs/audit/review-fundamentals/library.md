# A · 110 library entries

[Probe](library.mjs) checks terminal count, finite unique coordinates, icon and sheet SVG, source identities, switching and isolated/load response. Visually compared a contact sheet of all 110 browser icons. All had geometry at all three sizes when displayed. This is an internal drawing and response check, not standards certification.

Initial shows the generated tag and raw starting index, not necessarily an open contact. Pins are zero-based. The slash separates distinct responses in state order. a>b means L1 injected at a reached b. For loads the smoke test uses the first pair on L1/N or the marked DC pair and manual input 1. This deliberately leaves auxiliary connections open. See the other tables for complete branch tests. The split button is a placement command that expands into linked NC and NO halves (dist/split-button.js:35–38). Its raw placeholder has no operating state. The Fluke starts in DC mode. Generic delay and preset are both 3 (dist/catalog.js:740–770).

|Part / card key|Terminals in engine order|Initial|Probe result|
|---|---|---|---|
|controlTransformer · controlTransformer|H1 / H2 / X1 / X2|T1 · 0|ไฟเข้า L–N 230 V ต่ำกว่าพิกัด 400 V · ไม่จ่ายออก|
|sim_sourceNegative · dcMinus|-|G1 · 0|0=DC-|
|sim_sourcePlus · dcPlus|+|G1 · 0|0=DC+|
|sim_sourceGnd · earth|–|G1 · 0|0=PE|
|sim_sourceN · neutral|N|G1 · 0|0=N|
|sim_sourceL1 · phase|L1|G1 · 0|0=L1|
|sim_sourceL2 · phase|L2|G1 · 0|0=L2|
|sim_sourceL3 · phase|L3|G1 · 0|0=L3|
|sim_sourcePE · earth|PE|G1 · 0|0=PE|
|sim_sourceL1L2L3 · supply|L1 / L2 / L3|G1 · 0|0=L1,1=L2,2=L3|
|sim_sourceL1L2L3N · supply|N / L1 / L2 / L3|G1 · 0|0=N,1=L1,2=L2,3=L3|
|sim_powerSupply · dcSupply|LV / + / C / + / HV / - / PE / -|PS1 · 0|power true, frame 1|
|sim_powerSupply2 · dcSupply|L / + / N / -|PS1 · 0|power true, frame 1|
|sim_battery · dcSupply|+ / -|PS1 · 0|0=DC+,1=DC-|
|sim_generator3ph · supply|L1 / L2 / L3 / N / C1 / C2|G1 · 0|- / 0=L1,1=L2,2=L3,3=N|
|sim_breaker1p · mcb|1 / 2|Q1 · 0|open / 0>1|
|sim_breaker2p · mcb|1 / 2 / 3 / 4|Q1 · 0|open / 0>1,2>3|
|sim_breaker3p · mcb|1 / 2 / 3 / 4 / 5 / 6|Q1 · 0|open / 0>1,2>3,4>5|
|sim_breaker4p · mcb|1 / 2 / 3 / 4 / 5 / 6 / 7 / 8|Q1 · 0|open / 0>1,2>3,4>5,6>7|
|sim_fuse1p · fuse|1 / 2|F1 · 0|0>1 / open|
|sim_fuse2p · fuse|1 / 2 / 3 / 4|F1 · 0|0>1,2>3 / open|
|sim_fuse3p · fuse|1 / 2 / 3 / 4 / 5 / 6|F1 · 0|0>1,2>3,4>5 / open|
|sim_fuse4p · fuse|1 / 2 / 3 / 4 / 5 / 6 / 7 / 8|F1 · 0|0>1,2>3,4>5,6>7 / open|
|sim_fuseSwitch1p · isolator|1 / 2|F1 · 0|open / 0>1|
|sim_fuseSwitch1pn · isolator|1 / 2 / 3 / 4|F1 · 0|open / 0>1,2>3|
|sim_fuseSwitch2p · isolator|1 / 2 / 3 / 4|F1 · 0|open / 0>1,2>3|
|sim_fuseSwitch3p · isolator|1 / 2 / 3 / 4 / 5 / 6|F1 · 0|open / 0>1,2>3,4>5|
|sim_fuseSwitch3pn · isolator|1 / 2 / 3 / 4 / 5 / 6 / 7 / 8|F1 · 0|open / 0>1,2>3,4>5,6>7|
|sim_fuseSwitch4p · isolator|1 / 2 / 3 / 4 / 5 / 6 / 7 / 8|F1 · 0|open / 0>1,2>3,4>5,6>7|
|sim_isolator1p · isolator|13 / 14|S1 · 0|open / 0>1|
|sim_isolator2p · isolator|1 / 2 / 3 / 4|S1 · 0|open / 0>1,2>3|
|sim_isolator3p · isolator|1 / 2 / 3 / 4 / 5 / 6|S1 · 0|open / 0>1,2>3,4>5|
|sim_isolator4p · isolator|1 / 2 / 3 / 4 / 5 / 6 / 7 / 8|S1 · 0|open / 0>1,2>3,4>5,6>7|
|sim_rcboBreaker2p · rcbo|1 / 2 / 3 / 4|Q1 · 0|open / 0>1,2>3|
|sim_rcboBreaker4p · rcbo|1 / 2 / 3 / 4 / 5 / 6 / 7 / 8|Q1 · 0|open / 0>1,2>3,4>5,6>7|
|sim_rccbBreaker2p · rcd|1 / 2 / 3 / 4|Q1 · 0|open / 0>1,2>3|
|sim_rccbBreaker4p · rcd|1 / 2 / 3 / 4 / 5 / 6 / 7 / 8|Q1 · 0|open / 0>1,2>3,4>5,6>7|
|sim_tmBreaker1p · mcb|1 / 2|Q1 · 0|open / 0>1|
|sim_tmBreaker2p · mcb|1 / 2 / 3 / 4|Q1 · 0|open / 0>1,2>3|
|sim_tmBreaker3p · mcb|1 / 2 / 3 / 4 / 5 / 6|Q1 · 0|open / 0>1,2>3,4>5|
|sim_tmBreaker4p · mcb|1 / 2 / 3 / 4 / 5 / 6 / 7 / 8|Q1 · 0|open / 0>1,2>3,4>5,6>7|
|splitButtonPair · button|11 / 12 / 13 / 14|S1 · 0|power false, frame –|
|sim_buttonNO · button|13 / 14|S1 · 0|open / 0>1|
|sim_buttonNC · button|11 / 12|S1 · 0|0>1 / open|
|sim_buttonNONC · button|11 / 12 / 13 / 14|S1 · 0|0>1 / 2>3|
|sim_buttonCON · button|11 / 12 / 14|S1 · 0|0>1 / 0>2|
|sim_buttonCrossover · button|1 / 2 / 3 / 4|S1 · 0|0>3,1>2 / 0>1,2>3|
|sim_switchNO · selector|13 / 14|S1 · 0|open / 0>1|
|sim_switchNC · selector|11 / 12|S1 · 0|0>1 / open|
|sim_switchNONC · selector|11 / 12 / 13 / 14|S1 · 0|0>1 / 2>3|
|sim_switchCON · selector|11 / 12 / 14|S1 · 0|0>1 / 0>2|
|sim_switchCrossover · selector|1 / 2 / 3 / 4|S1 · 0|0>3,1>2 / 0>1,2>3|
|sim_switch3p0 · selector|1 / 2 / 3|S1 · 0|0>1 / open / 0>2|
|sim_switch3p · selector|1 / 2 / 3 / 4|S1 · 0|0>1 / 0>2 / 0>3|
|sim_emergencyNO · estop|13 / 14|S1 · 0|open / 0>1|
|sim_emergencyNC · estop|11 / 12|S1 · 0|0>1 / open|
|sim_emergencyNONC · estop|11 / 12 / 13 / 14|S1 · 0|0>1 / 2>3|
|sim_emergencyCON · estop|11 / 12 / 14|S1 · 0|0>1 / 0>2|
|sim_rollerNO · limit|13 / 14|S1 · 0|open / 0>1|
|sim_rollerNC · limit|11 / 12|S1 · 0|0>1 / open|
|sim_rollerNONC · limit|11 / 12 / 13 / 14|S1 · 0|0>1 / 2>3|
|sim_rollerCON · limit|11 / 12 / 13|S1 · 0|0>1 / 0>2|
|sim_buzzer · buzzer|X1 / X2|H1 · 0|power true, frame 1|
|sim_lamp · lamp|X1 / X2|H1 · 0|power true, frame 1|
|sim_lampBlink · lamp|X1 / X2|H1 · 0|power true, frame 1|
|sim_ring · buzzer|X1 / X2|H1 · 0|power true, frame 1|
|sim_siren · buzzer|X1 / X2|H1 · 0|power true, frame 1|
|workLight · lamp|+ / −|H1 · 0|power true, frame 1|
|warningBeacon · lamp|+ / −|H1 · 0|power true, frame 1|
|ledLampAC · lamp|L / N|H1 · 0|ติดสว่าง|
|emergencyLamp · emergencyLight|L / N|EL1 · 0|ไฟปกติ · พร้อมสำรอง|
|stackLight · lamp|R+ / Y+ / G+ / 0V|H1 · 0|แดง|
|ventFan · motor1ph|L / N / PE|M1 · 0|power true, frame 1|
|panelVoltmeter · panelMeter|V1 / V2|P1 · 0|230 V AC|
|panelAmmeter · panelMeter|S1 / S2|P1 · 0|ไม่มีกระแส · ต้องต่อกับ S1–S2 ของ CT ที่สายเมนมีไฟ|
|currentTransformer · currentTransformer|P1 / P2 / S1 / S2|T1 · 0|สายเมน P1–P2 ยังไม่มีไฟ|
|voltSelector · panelMeter|L1 / L2 / L3 / N / V1 / V2|S1 · 0|open / 0>4,3>5 / 1>4,3>5 / 2>4,3>5 / 0>4,1>5 / 1>4,2>5 / 0>5,2>4|
|fluke101 · multimeter|V / COM|V1 · 0|0.0 V DC|
|intermediateSwitch · houseSwitch|A1 / A2 / B1 / B2|S1 · 0|0>2,1>3 / 0>3,1>2|
|twoGangSwitch · houseSwitch|Gang 1 · C / Gang 2 · C / Gang 1 · L1 / Gang 2 · L1|S1 · 0|open / 0>2 / 1>3 / 0>2,1>3|
|consumerUnit6 · consumerUnit|L-IN / N-IN / PE-IN / L1 / L2 / L3 / L4 / L5 / L6 / N1 / PE1 / N2 / N3 / N4 / N5 / N6 / PE2 / PE3 / PE4 / PE5 / PE6|CU1 · 127|128 masks, all terminals|
|oneWaySwitch · houseSwitch|L / L′|S1 · 0|open / 0>1|
|twoWaySwitch · houseSwitch|COM / 1 / 2|S1 · 0|0>1 / 0>2|
|incandescentLamp · lamp|L / N|H1 · 0|power true, frame 2|
|socketOutlet · socket|L / N / PE|X1 · 0|มีไฟ L–N · ยังไม่ได้ต่อ PE|
|fluorescentTube · fluorescent|A1 / A2 / B1 / B2|H1 · 0|ดับ · ตรวจ L/N, บัลลาสต์อนุกรม และสตาร์ตเตอร์ที่ไส้หลอดคนละด้าน|
|magneticBallast · fluorescent|1 / 2|B1 · 0|0>1|
|glowStarter · fluorescent|1 / 2|ST1 · 0|power false, frame 0|
|photoSwitch · photoSwitch|L / N / L′|PS1 · 0|กลางคืน · มีไฟเลี้ยง|
|dimmerSwitch · dimmer|L / L′|D1 · 0|open / 0>1|
|neutralBar · busbar|N1 / N2 / N3 / N4|NB1 · 0|0>1,0>2,0>3,1>2,1>3,2>3|
|earthBar · busbar|PE1 / PE2 / PE3 / PE4|EB1 · 0|0>1,0>2,0>3,1>2,1>3,2>3|
|consumerUnit · consumerUnit|L-IN / N-IN / L-OUT / N-OUT / PE-IN / PE-OUT|CU1 · 0|4>5 / 0>2,1>3,4>5|
|energyMeter · energyMeter|L-IN / L-OUT / N-IN / N-OUT|EM1 · 0|0>1,2>3|
|timeSwitch · timeSwitch|L / N / L′|KT1 · 0|ช่วงเวลาเปิด · มีไฟเลี้ยง|
|pirSwitch · pirSwitch|L / N / L′|B1 · 0|ตรวจพบความเคลื่อนไหว · มีไฟเลี้ยง|
|surgeProtector · surgeProtector|L / N / PE|F1 · 0|ยังไม่ได้ต่อ PE · ระบายแรงดันเกินลงดินไม่ได้|
|earthRod · earthRod|PE|E1 · 0|0=PE|
|ceilingFan · motor1ph|L / N|M1 · 0|กำลังหมุน|
|terminalBlock6 · terminalBlock|1 บน / 2 บน / 3 บน / 4 บน / 5 บน / 6 บน / 1 ล่าง / 2 ล่าง / 3 ล่าง / 4 ล่าง / 5 ล่าง / 6 ล่าง|X1 · 0|0>6,1>7,2>8,3>9,4>10,5>11|
|terminalBlock12 · terminalBlock|1 บน / 2 บน / 3 บน / 4 บน / 5 บน / 6 บน / 7 บน / 8 บน / 9 บน / 10 บน / 11 บน / 12 บน / 1 ล่าง / 2 ล่าง / 3 ล่าง / 4 ล่าง / 5 ล่าง / 6 ล่าง / 7 ล่าง / 8 ล่าง / 9 ล่าง / 10 ล่าง / 11 ล่าง / 12 ล่าง|X1 · 0|0>12,1>13,2>14,3>15,4>16,5>17,6>18,7>19,8>20,9>21,10>22,11>23|
|sim_diode · diode|– / –|D1 · 0|0>1|
|sim_junction2p · connection|– / –|X1 · 0|0>1|
|sim_junction2p90 · connection|– / –|X1 · 0|0>1|
|sim_junction3p · connection|– / – / –|X1 · 0|0>1,0>2,1>2|
|sim_junction4p · connection|– / – / – / –|X1 · 0|0>1,0>2,0>3,1>2,1>3,2>3|
|sim_junctionPE · earth|PE|X1 · 0|isolated, no source|
|sim_arrowDestination · connection|–|X1 · 0|isolated, no source|
|sim_arrowSource · connection|–|X1 · 0|isolated, no source|
|sim_text · —||T1 · 0|isolated, no source|

