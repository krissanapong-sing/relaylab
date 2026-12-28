# A · Motor Control library

Chrome at 810×1080 and 1080×810 touch, then 1440×900 desktop. Compared the rendered icon sheet with part identities and checked geometry. Run `node docs/audit/review-motor/library.mjs` for each symbol, its pin order, factory tag and initial index (0 need not mean open). Blank label cells mean no printed terminal name. The last column is observed behaviour, not certification of every variant. Pair i>j means injecting L1 at zero-based i reached j. Slashes separate distinct patterns or ordered and swapped phase tests. A single power/frame is a smoke probe across the first pair unless the script specifies other pins. It cannot establish a complete functional test for multi-input devices. “Isolated” describes the fixture. See examples for linked plant behaviour. The paired button inserts two components (dist/split-button.js:35).

## MC01 · High · Dahlander accepts incorrect links

Motor Control, blank sheet. Add three phases and sim_motorDhalander. Connect L1/L2/L3 respectively to U1/V1/W1 and run. Stop, bridge U2–V2 and V2–W2, run again. Both show ความเร็วต่ำ Δ, powered, frame 1, no fault. Separately feed U2/V2/W2, bridge U1–V1–W1 and add L1 to U1. The valid high and this extra feed both show ความเร็วสูง YY, frame 3. Expect neither altered circuit to pass as the indicated standard connection. Reproduce with `node docs/audit/review-motor/motors.mjs`, rows D. dist/engine.js:418–422 treats no phase as floating and continuity alone as a valid star point. Check isolation between idle ends and exclude a supply on the common point. Show which link to remove.

Evidence from dist/device-guides.js:870 and [WEG, Hazardous Area Motors, instruction manual, p. 63, Pole Changing Winding (Dahlander), first connection pair](https://static.weg.net/medias/downloadcenter/hf4/h8f/WEG-WMO-hazardous-area-motors-50116028-manual-en-pt-web.pdf#page=63).

## MC02 · High · Partial second feed looks like valid low speed

Repeat on sim_motorTwoSpeeds. Leave U1/V1/W1 fed. Add L1 to U2 and L2 to V2 only. Run. The low indication is unchanged and faults empty. Connect L3 to W2 and only now does the simulator flag simultaneous supply (frame 5). See rows S. Expect a diagnostic for a second winding connected across two phases during low operation. No prediction of torque is required. dist/engine.js:405–415 checks complete phase sets. Test the other set for distinct live feeds before accepting a normal state and identify the offending terminals.

Evidence from the explicit prohibition in dist/device-guides.js:869 and separate connections in [ABB, Low Voltage Motors Motor Guide, July 2019, §4.12 fig. 4.7](https://library.e.abb.com/public/1fd380f8ca8b4934ae3fa609d764fd33/21043_ABB_Motor_Guide_REV_D.pdf#page=56). The proposed diagnostic is a teaching judgement.

The same script exercises counter, latch, TON, TOFF, combined delay, flasher and ordinary relay via tagged NO and lamp (sample times in script). For phase relay interpretation see [Schneider Electric, Harmony Control Relays, pp. 11–12](https://download.se.com/files?p_Doc_Ref=DIA5ED2160501EN&p_File_name=DIA5ED2160501EN.pdf#page=11).

## Coverage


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
|overloadChangeover · overload|11 / 12 / 13|F1 · 0|0>1 / 0>2|
|sim_motorBreaker1p · mpcb|1 / 2|Q1 · 0|open / 0>1|
|sim_motorBreaker2p · mpcb|1 / 2 / 3 / 4|Q1 · 0|open / 0>1,2>3|
|sim_motorBreaker3p · mpcb|1 / 2 / 3 / 4 / 5 / 6|Q1 · 0|open / 0>1,2>3,4>5|
|sim_motorBreaker4p · mpcb|1 / 2 / 3 / 4 / 5 / 6 / 7 / 8|Q1 · 0|open / 0>1,2>3,4>5,6>7|
|sim_overload1p · overload|1 / 2|F1 · 0|0>1 / open|
|sim_overload2p · overload|1 / 2 / 3 / 4|F1 · 0|0>1,2>3 / open|
|sim_overload3p · overload|1 / 2 / 3 / 4 / 5 / 6|F1 · 0|0>1,2>3,4>5 / open|
|sim_phaseFailure · phaseRelay|L1 / L2 / L3|FR1 · 0|frame 1 / frame 1|
|rm17 · phaseRelay|L1 / L2 / L3 / 11 / 12 / 14 / 21 / 22 / 24|K1 · 0|เฟสปกติ / ผิดลำดับเฟส|
|overloadNC · overload|95 / 96|F1 · 0|0>1 / open|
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
|sim_rollerCON · limit|11 / 12 / 14|S1 · 0|0>1 / 0>2|
|sim_contactor1p · contactor|1 / 2|KM1 · 0|open / 0>1|
|sim_contactor2p · contactor|1 / 2 / 3 / 4|KM1 · 0|open / 0>1,2>3|
|sim_contactor3p · contactor|1 / 2 / 3 / 4 / 5 / 6|KM1 · 0|open / 0>1,2>3,4>5|
|sim_contactor4p · contactor|1 / 2 / 3 / 4 / 5 / 6 / 7 / 8|KM1 · 0|open / 0>1,2>3,4>5,6>7|
|sim_contactorNC1p · contactor|1 / 2|KM1 · 0|0>1 / open|
|sim_contactorNC2p · contactor|1 / 2 / 3 / 4|KM1 · 0|0>1,2>3 / open|
|sim_contactorNC3p · contactor|1 / 2 / 3 / 4 / 5 / 6|KM1 · 0|0>1,2>3,4>5 / open|
|sim_contactorNC4p · contactor|1 / 2 / 3 / 4 / 5 / 6 / 7 / 8|KM1 · 0|0>1,2>3,4>5,6>7 / open|
|counter · counter|IN / COM|C1 · 0|power true, frame –|
|sim_coilSolenoid · solenoid|A1 / A2|Y1 · 0|power true, frame 1|
|sim_coil · coil|A1 / A2|K1 · 0|power true, frame 1|
|sim_coilLatch · impulse|A1 / A2|K1 · 0|power true, frame 1|
|sim_coilDelayOn · timer|A1 / A2|KT1 · 0|power true, frame 1|
|sim_coilDelayOff · timer|A1 / A2|KT1 · 0|power true, frame 1|
|sim_coilDelayOnOff · timer|A1 / A2|KT1 · 0|power true, frame 1|
|sim_coilFlasher · flasher|A1 / A2|KT1 · 0|power true, frame 1|
|sim_contactNODelayOn · timerContact|67 / 68|KM1 · 0|open / 0>1|
|sim_contactNCDelayOn · timerContact|55 / 56|KM1 · 0|0>1 / open|
|sim_contactNONCDelayOn · timerContact|55 / 56 / 67 / 68|KM1 · 0|0>1 / 2>3|
|sim_contactCONDelayOn · timerContact|55 / 56 / 58|KM1 · 0|0>1 / 0>2|
|sim_contactNODelayOff · timerContact|67 / 68|KM1 · 0|open / 0>1|
|sim_contactNCDelayOff · timerContact|55 / 56|KM1 · 0|0>1 / open|
|sim_contactNONCDelayOff · timerContact|55 / 56 / 67 / 68|KM1 · 0|0>1 / 2>3|
|sim_contactCONDelayOff · timerContact|55 / 56 / 58|KM1 · 0|0>1 / 0>2|
|sim_contactNO · auxContact|13 / 14|K1 · 0|open / 0>1|
|sim_contactNC · auxContact|11 / 12|K1 · 0|0>1 / open|
|sim_contactNONC · auxContact|11 / 12 / 13 / 14|K1 · 0|0>1 / 2>3|
|sim_contactCON · auxContact|11 / 12 / 14|K1 · 0|0>1 / 0>2|
|beamSensor · photoSensor|COM / NO / NC|B1 · 0|COM–NO ต่อ · แตะเพื่อจำลอง|
|inductiveSensor · proximity|COM / NO / NC|B1 · 0|COM–NO ต่อ · แตะเพื่อจำลอง|
|levelSensor · level|COM / NO / NC|B1 · 0|COM–NC ต่อ · 30 %|
|flowSensor · flow|COM / NO / NC|B1 · 0|COM–NC ต่อ · ไม่มีการไหล|
|thermalSensor · thermostat|COM / NO / NC|B1 · 0|COM–NC ต่อ · 25 °C|
|pressureSensor · pressure|COM / NO / NC|B1 · 0|COM–NC ต่อ · เลือกชุดปั๊ม|
|boosterStation · pressure|COM1 / RUN1 / COM2 / RUN2|PS1 · 0|2.9 bar · ใช้น้ำมาก · ตัวหลัก P1|
|e3z · photoSensor|TX BN / TX BU / RX BN / RX BU / RX BK|B1 · 0|ตัวรับไม่มีไฟ|
|sim_motor1ph · motor1ph|1 / 2 / PE|M1 · 0|power true, frame 1|
|sim_motor3ph · motor|U / V / W / PE|M1 · 0|frame 1 / frame 2|
|sim_motorStarDelta · starDeltaMotor|U1 / V1 / W1 / W2 / U2 / V2 / PE|M1 · 0|STAR · สตาร์ / STAR · สตาร์|
|sim_motorTwoSpeeds · multiSpeedMotor|U1 / V1 / W1 / U2 / V2 / W2 / PE|M1 · 0|ความเร็วต่ำ / ความเร็วต่ำ|
|sim_motorDhalander · multiSpeedMotor|U1 / V1 / W1 / U2 / V2 / W2 / PE|M1 · 0|ความเร็วต่ำ Δ / ความเร็วต่ำ Δ|
|sim_motorDC · motorDC|X1 / X2 / PE|H1 · 0|หมุนทวนเข็ม|
|motorSCL4 · motor1ph|U1 / U2 / Z1 / Z2 / PE|M1 · 0|ทวนเข็ม CCW · มองจากด้านเพลาขับ|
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
|waterPump · motor1ph|L / N / PE|P1 · 0|power true, frame 1|
|ventFan · motor1ph|L / N / PE|M1 · 0|power true, frame 1|
|beltConveyor · motor1ph|L / N / PE|M1 · 0|power true, frame 1|
|tankMixer · motor1ph|L / N / PE|M1 · 0|power true, frame 1|
|compressorLoad · motor1ph|L / N / PE|M1 · 0|power true, frame 1|
|heatElement · heater|L / N / PE|E1 · 0|power true, frame 1|
|ovenLoad · heater|L / N / PE|E1 · 0|power true, frame 1|
|coolantPump · motorDC|+ / −|P1 · 0|power true, frame 1|
|inletValve · solenoid|+ / −|Y1 · 0|power true, frame 1|
|liftMagnet · liftMagnet|+ / −|Y1 · 0|power true, frame 1|
|waterPump3ph · motor|U / V / W / PE|P1 · 0|สูบน้ำ · หมุนตามลำดับเฟส / หมุนกลับทิศ|
|coolantPump3ph · motor|U / V / W / PE|P1 · 0|หมุนเวียนน้ำ · หมุนตามลำดับเฟส / หมุนกลับทิศ|
|ventFan3ph · motor|U / V / W / PE|M1 · 0|ระบายอากาศ · หมุนตามลำดับเฟส / หมุนกลับทิศ|
|beltConveyor3ph · motor|U / V / W / PE|M1 · 0|ลำเลียง · หมุนตามลำดับเฟส / หมุนกลับทิศ|
|tankMixer3ph · motor|U / V / W / PE|M1 · 0|กำลังกวน · หมุนตามลำดับเฟส / หมุนกลับทิศ|
|compressorLoad3ph · motor|U / V / W / PE|M1 · 0|อัดอากาศ · หมุนตามลำดับเฟส / หมุนกลับทิศ|
|chainHoist · motor|U / V / W / TOP1 / TOP2 / BOT1 / BOT2 / PE|M1 · 0|กำลังขึ้น/เปิด · 50 % / กำลังลง/ปิด · 50 %|
|airDamper · damper|OPEN+ / CLOSE+ / 0V / OPEN1 / OPEN2 / SHUT1 / SHUT2|Y1 · 0|หยุด · 0 %|
|rollingDoor · motor|U / V / W / TOP1 / TOP2 / BOT1 / BOT2 / PE|M1 · 0|กำลังขึ้น/เปิด · 0 % / หยุด · 0 %|
|panelVoltmeter · panelMeter|V1 / V2|P1 · 0|230 V AC|
|panelAmmeter · panelMeter|S1 / S2|P1 · 0|ไม่มีกระแส · ต้องต่ออนุกรมกับ S1–S2 ของ CT ที่มีกระแสผ่าน|
|currentTransformer · currentTransformer|P1 / P2 / S1 / S2|T1 · 0|สายเมน P1–P2 ยังไม่มีไฟ|
|voltSelector · panelMeter|L1 / L2 / L3 / N / V1 / V2|S1 · 0|open / 0>4,3>5 / 1>4,3>5 / 2>4,3>5 / 0>4,1>5 / 1>4,2>5 / 0>5,2>4|
|fluke101 · multimeter|V / COM|V1 · 0|0.0 V DC|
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
