const notes={
 intermediateSwitch:'สวิตช์กลาง 4 ขั้ว · แตะเพื่อสลับระหว่างต่อตรงกับต่อไขว้',
 twoGangSwitch:'สวิตช์ทางเดียว 2 ปุ่ม · แตะปุ่ม 1 หรือ 2 เพื่อควบคุมหน้าสัมผัสแต่ละชุดแยกกัน',
 ledLampAC:'โคม LED 1 เฟส · ขั้ว L และ N · จำลองการติดและดับ',
 emergencyLamp:'ไฟฉุกเฉินแบบดับเมื่อไฟปกติ · จ่ายไฟ L/N ก่อน แล้วตัดไฟเพื่อทดสอบแบตเตอรี่ · จำลองโดยไม่จำกัดเวลาสำรอง',
 consumerUnit6:'ตู้ Consumer Unit มีเมนเบรกเกอร์ 2P ตัด L และ N ทั้งตู้ พร้อมเบรกเกอร์ย่อย 1P จำนวน 6 ตัว แยกบัส N และ PE พร้อมขั้วออกอย่างละ 6 จุด · ขณะจำลองแตะ MAIN เพื่อตัดทั้งตู้ หรือ Q1–Q6 เพื่อเปิด/ปิดทีละวงจร · ไม่จำลองกระแสทริป',
 fluorescentTube:'บทที่ 6 / ใบงาน 11 · A1–A2 เป็นไส้หลอดด้านเดียวกัน, B1–B2 อีกด้าน · ใช้บัลลาสต์แม่เหล็กและสตาร์ตเตอร์ · จำลองลำดับอุ่นไส้–ติดสว่าง ไม่คำนวณแรงดันจุดหลอดหรือกระแสจริง',
 magneticBallast:'บทที่ 6 / ใบงาน 11 · ต่ออนุกรมกับหลอดฟลูออเรสเซนต์ · แบบจำลองตรวจการต่อสาย ไม่คำนวณค่าเหนี่ยวนำ',
 glowStarter:'บทที่ 6 / ใบงาน 11 · ต่อระหว่างขั้วไส้หลอดที่เหลือทั้งสองด้าน · อุ่นไส้แล้วเปิดเพื่อจุดหลอดในแบบจำลอง',
 socketOutlet:'บทที่ 3, 6 / ใบงาน 3, 4, 8, 12 · ขั้ว L, N, PE แยกกัน · แสดงเตือนเมื่อสลับ L/N หรือขาด PE',
 photoSwitch:'บทที่ 3, 6 / ใบงาน 7, 13 · L เข้า, N เลี้ยงวงจร, L′ ออกไปหลอด · แตะจำลองกลางวัน/กลางคืน ต้องมี L และ N จึงทำงาน',
 dimmerSwitch:'บทที่ 3 · แตะสลับ OFF / DIM / FULL · จำลอง 3 ระดับสำหรับ Incandescent Lamp ไม่คำนวณรูปคลื่นหรือกำลังจริง',
 consumerUnit:'บทที่ 6, 8 / ใบงาน 14 · เมน 2 ขั้ว L/N แยกจาก PE · ต่อ MCB ย่อยภายนอกเพื่อแบ่งวงจรแสงสว่างและเต้ารับ · ไม่จำลองค่ากระแสทริป',
 energyMeter:'บทที่ 7 · มิเตอร์ 1 เฟส 4 ขั้ว L-IN/L-OUT/N-IN/N-OUT · ฝึกการต่อสายเท่านั้น ยังไม่คำนวณ kWh',
 neutralBar:'บทที่ 4, 6 · ทุกขั้วในบัสบาร์เดียวกันต่อถึงกัน · ไม่เชื่อม N กับ PE โดยอัตโนมัติ',
 earthBar:'บทที่ 4, 6 · ทุกขั้วในบัสบาร์เดียวกันต่อถึงกัน · ต้องต่อกลับไปแหล่ง PE ในแบบจำลอง'
};
const rows=[
 ['intermediateSwitch','Intermediate Switch (4-Terminal)','intermediateSwitch','S',[[-20,-40],[20,-40],[-20,40],[20,40]],['A1','A2','B1','B2'],110,145],
 ['twoGangSwitch','2-Gang One-Way Switch','twoGangSwitch','S',[[-40,-40],[40,-40],[-40,40],[40,40]],['Gang 1 · C','Gang 2 · C','Gang 1 · L1','Gang 2 · L1'],150,155],
 ['ledLampAC','Single-Phase AC LED Lamp','ledLampAC','H',[[0,-40],[0,40]],['L','N'],110,110],
 ['emergencyLamp','Emergency Light (Battery Backup)','emergencyLamp','EL',[[-20,-40],[20,-40]],['L','N'],120,100],
 ['consumerUnit6','Consumer Unit · 6 Circuit Breakers','consumerUnit6','CU',[[-160,-60],[-120,-60],[-60,-120],[-20,80],[20,80],[60,80],[100,80],[140,80],[180,80],[-240,-20],[-20,-80],[-240,0],[-240,20],[-240,40],[-240,60],[-240,80],[20,-80],[60,-80],[100,-80],[140,-80],[180,-80]],['L-IN','N-IN','PE-IN','L1','L2','L3','L4','L5','L6','N1','PE1','N2','N3','N4','N5','N6','PE2','PE3','PE4','PE5','PE6'],580,340],
 ['oneWaySwitch','One-Way Switch','switch','S',[[0,-40],[0,40]],['L','L′'],80,100],
 ['twoWaySwitch','Two-Way Switch','changeover','S',[[0,-40],[-20,40],[20,40]],['COM','1','2'],100,100],
 ['incandescentLamp','Incandescent Lamp','buildingLamp','H',[[0,-40],[0,40]],['L','N'],90,100],
 ['socketOutlet','Socket Outlet 2P+E','socketOutlet','X',[[-40,-40],[0,-40],[40,-40]],['L','N','PE'],120,100],
 ['fluorescentTube','Fluorescent Tube 4-Pin','fluorescentTube','H',[[-80,-20],[-80,20],[80,-20],[80,20]],['A1','A2','B1','B2'],180,90],
 ['magneticBallast','Magnetic Ballast','magneticBallast','B',[[-40,0],[40,0]],['1','2'],100,70],
 ['glowStarter','Glow Starter','glowStarter','ST',[[-40,0],[40,0]],['1','2'],100,70],
 ['photoSwitch','Photo Switch 3-Wire','photoSwitch','PS',[[-40,-40],[40,-40],[0,40]],['L','N','L′'],120,100],
 ['dimmerSwitch','Dimmer Switch','dimmerSwitch','D',[[0,-40],[0,40]],['L','L′'],90,100],
 ['neutralBar','Neutral Busbar 4-Way','buildingBar','NB',[[-60,20],[-20,20],[20,20],[60,20]],['N1','N2','N3','N4'],150,65],
 ['earthBar','PE Busbar 4-Way','buildingBar','EB',[[-60,20],[-20,20],[20,20],[60,20]],['PE1','PE2','PE3','PE4'],150,65],
 ['consumerUnit','Consumer Unit Main 2P','buildingMain','CU',[[-40,-60],[40,-60],[-40,60],[40,60],[80,0],[80,40]],['L-IN','N-IN','L-OUT','N-OUT','PE-IN','PE-OUT'],200,150],
 ['energyMeter','Energy Meter 1-Phase','energyMeter','EM',[[-60,60],[-20,60],[20,60],[60,60]],['L-IN','L-OUT','N-IN','N-OUT'],160,140]
];
export const buildingCatalog=Object.fromEntries(rows.map(([type,name,behavior,prefix,terminals,nodeLabels,width,height])=>[type,{type,name,refName:type,englishName:name,group:'Building Wiring',shape:'building',behavior,prefix,poles:1,terminals,nodeLabels,width,height,listed:true,building:true,note:notes[type]||'บทที่ 3, 6 · ฝึกต่อวงจรแสงสว่างในอาคาร',positions:type==='dimmerSwitch'?3:undefined}]));
