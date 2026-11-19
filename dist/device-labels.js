export const groupNames={All:'ทั้งหมด',Sources:'แหล่งจ่าย',Switches:'สวิตช์/ปุ่มกด',Coils:'คอยล์',Auxiliaries:'หน้าสัมผัสช่วย',Contactors:'คอนแทคเตอร์',Protections:'ป้องกัน',Loads:'โหลด','Building Wiring':'ไฟฟ้าอาคาร',Motors:'มอเตอร์',Others:'อื่นๆ'};
const labels={
 consumerUnit6:'ตู้คอนซูมเมอร์ 6 วงจร',oneWaySwitch:'สวิตช์ทางเดียว',twoWaySwitch:'สวิตช์สองทาง',incandescentLamp:'หลอดไส้',socketOutlet:'เต้ารับ 2 ขั้วพร้อมสายดิน',fluorescentTube:'หลอดฟลูออเรสเซนต์ 4 ขา',magneticBallast:'บัลลาสต์แม่เหล็ก',glowStarter:'สตาร์ตเตอร์',photoSwitch:'สวิตช์แสง 3 สาย',dimmerSwitch:'สวิตช์หรี่ไฟ',neutralBar:'บัสบาร์นิวทรัล 4 ช่อง',earthBar:'บัสบาร์สายดิน 4 ช่อง',consumerUnit:'ตู้คอนซูมเมอร์ เมน 2 ขั้ว',energyMeter:'มิเตอร์พลังงานไฟฟ้า 1 เฟส',
 sourceNegative:'ขั้วลบกระแสตรง',sourcePlus:'ขั้วบวกกระแสตรง',sourceGnd:'สายดิน สัญลักษณ์ GND',sourcePE:'สายดินป้องกัน (PE)',sourceN:'นิวทรัล N',sourceL1L2L3:'แหล่งจ่าย 3 เฟส',sourceL1L2L3N:'แหล่งจ่าย 3 เฟสพร้อมนิวทรัล',powerSupply:'แหล่งจ่ายไฟ ขั้วเข้า LV/C/HV',powerSupply2:'แหล่งจ่ายไฟ ขั้วเข้า L/N',battery:'แบตเตอรี่',generator3ph:'เครื่องกำเนิดไฟฟ้า 3 เฟส',
 diode:'ไดโอด',junction2p:'จุดต่อสาย 2 ทาง',junction2p90:'จุดต่อสาย 2 ทาง มุมฉาก',junction3p:'จุดต่อสาย 3 ทาง',junction4p:'จุดต่อสาย 4 ทาง',junctionPE:'จุดต่อสายดิน',arrowDestination:'ลูกศรปลายทาง',arrowSource:'ลูกศรต้นทาง',text:'ข้อความ',
 coil:'คอยล์รีเลย์',coilSolenoid:'คอยล์โซลินอยด์',coilLatch:'คอยล์อิมพัลส์รีเลย์',coilDelayOn:'คอยล์หน่วงเปิด',coilDelayOff:'คอยล์หน่วงปิด',coilDelayOnOff:'คอยล์หน่วงเปิดและปิด',coilFlasher:'คอยล์รีเลย์กระพริบ',switch3p0:'ซีเลกเตอร์ 3 ตำแหน่ง I–0–II',switch3p:'ซีเลกเตอร์ 3 ตำแหน่ง I–II–III',
 lamp:'หลอดสัญญาณ',lampBlink:'หลอดสัญญาณกระพริบ',buzzer:'ออดไฟฟ้า',ring:'กระดิ่งไฟฟ้า',siren:'ไซเรน',overloadChangeover:'หน้าสัมผัสสลับโอเวอร์โหลด 11–12–13',phaseFailure:'รีเลย์ตรวจเฟสขาด',motor1ph:'มอเตอร์ 1 เฟส 2 ขั้ว',motorSCL4:'มอเตอร์ 1 เฟส 4 ขั้ว SCL(F)',motor3ph:'มอเตอร์ 3 เฟส',motorStarDelta:'มอเตอร์ 3 เฟส สตาร์–เดลตา',motorTwoSpeeds:'มอเตอร์ 2 ความเร็ว แยกขดลวด',motorDhalander:'มอเตอร์ดาห์ลันเดอร์',motorDC:'มอเตอร์กระแสตรง'
};
const international={powerSupply:'Power Supply · LV/C/HV, 8 terminals',powerSupply2:'Power Supply · L/N, 4 terminals',sourceGnd:'Protective Earth · GND symbol',sourcePE:'Protective Earth (PE)',motor1ph:'Single-Phase Motor · 2 terminals',motorSCL4:'Single-Phase Motor · 4 terminals, SCL(F)'};
const poles={contactor:'คอนแทคเตอร์',contactorNC:'คอนแทคเตอร์ NC',breaker:'เซอร์กิตเบรกเกอร์',fuse:'ฟิวส์',fuseSwitch:'ฟิวส์สวิตช์',isolator:'สวิตช์ตัดตอน',motorBreaker:'เบรกเกอร์มอเตอร์',overload:'โอเวอร์โหลดรีเลย์',rcboBreaker:'เบรกเกอร์กันดูด RCBO',rccbBreaker:'เครื่องตัดไฟรั่ว RCCB',tmBreaker:'เบรกเกอร์ความร้อน–แม่เหล็ก'};
const sensors=[['ลิมิตสวิตช์ลูกกลิ้ง','Roller Limit Switch'],['ลิมิตสวิตช์','Limit Switch'],['สวิตช์แรงดัน','Pressure Switch'],['สวิตช์ระดับ','Level Switch'],['สวิตช์การไหล','Flow Switch'],['สวิตช์อุณหภูมิ','Temperature Switch']];
export function deviceNames(d,variant=0){
 const key=d.type.replace(/^sim_/,''),english=international[key]||d.englishName||d.name;
 if(labels[key])return [labels[key],english];
 if(/^sourceL[123]$/.test(key))return ['แหล่งจ่ายเฟส '+key.slice(-2),english];
 const pole=key.match(/^([a-zA-Z]+)([1-6])p(n?)$/);
 if(pole&&poles[pole[1]])return [poles[pole[1]]+' '+pole[2]+' ขั้ว'+(pole[3]?' + N':''),english];
 const aux=key.match(/^contact(NO|NC|NONC|CON)(DelayOn|DelayOff)?$/);
 if(aux)return ['หน้าสัมผัสช่วย '+(aux[1]==='NONC'?'NC+NO':aux[1])+(aux[2]==='DelayOn'?' หน่วงเปิด':aux[2]?' หน่วงปิด':''),english];
 const sw=key.match(/^(switch|button|emergency|roller)(NO|NC|NONC|CON|Crossover)$/);
 if(sw){
  const family={switch:['สวิตช์ค้างตำแหน่ง','Maintained Switch'],button:['ปุ่มกด','Push Button'],emergency:['สวิตช์ฉุกเฉิน','Emergency Switch'],roller:sensors[variant]||sensors[0]}[sw[1]];
  const suffix=sw[2]==='NONC'?'NC+NO':sw[2];
  return [family[0]+' '+(suffix==='Crossover'?'ไขว้':suffix),family[1]+' '+suffix];
 }
 return [d.name,english];
}
