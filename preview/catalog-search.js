// Thai search aliases preserve the original component names and symbols.
const aliases = [
  [/ventfan/, 'พัดลมระบายอากาศ'],
  [/intermediateswitch/, 'สวิตช์กลาง 4 ขั้ว สวิตช์ไขว้ สวิตช์สี่ทาง สวิตช์ 4 ทาง'],
  [/twogangswitch/, 'สวิตช์ทางเดียว 2 ปุ่ม สวิตช์คู่ สวิตช์สองปุ่ม สวิตช์ 2 ปุ่ม two gang switch'],
  [/emergencylamp/, 'โคมไฟฉุกเฉิน แบตเตอรี่สำรอง'],
  [/ledlampac/, 'โคมไฟ led หลอดแอลอีดี หลอด led'],
  [/sim_buttonno\b/, 'ปุ่มกดกริ่ง ปุ่มกดชั่วขณะ'],

  [/fluorescent/, 'ฟลูออเรสเซนต์ ฟลูออเรสเซน หลอดเรืองแสง'],
  [/ballast/, 'บัลลาสต์ บัลลาส บัสลาสต์'],
  [/starter/, 'สตาร์ตเตอร์ สตาร์ทเตอร์'],
  [/socket/, 'เต้ารับ ปลั๊ก'],
  [/one-way/, 'สวิตช์ทางเดียว'],
  [/two-way/, 'สวิตช์สองทาง สวิตช์ 2 ทาง'],
  [/photo switch/, 'สวิตช์แสงแดด กลางวัน กลางคืน'],
  [/dimmer/, 'หรี่ไฟ หรี่แสง'],
  [/consumer unit/, 'ตู้ไฟ ตู้คอนซูมเมอร์ เมน'],
  [/energy meter/, 'มิเตอร์ กิโลวัตต์'],
  [/busbar/, 'บัสบาร์'],
  [/light|lamp/, 'หลอด หลอดไฟ ไฟแสดงสถานะ โคมไฟ'],
  [/switch|button|isolator|roller|breaker|fuse switch/, 'สวิตช์ สวิทช์'],
  [/button|emergency/, 'ปุ่ม ปุ่มกด ปุ่มฉุกเฉิน หยุดฉุกเฉิน'],
  [/relay|coil|contactor|contact/, 'รีเลย์ รีเล'],
  [/coil|solenoid/, 'คอยล์ ขดลวด โซลินอยด์'],
  [/contactor/, 'คอนแทคเตอร์ แมกเนติก แมกเนติกคอนแทคเตอร์'],
  [/contact|contactor/, 'หน้าสัมผัส คอนแทค'],
  [/delay|timer|flasher|blink/, 'ไทเมอร์ หน่วงเวลา หน่วงเปิด หน่วงปิด กระพริบ'],
  [/motor/, 'มอเตอร์ มอเตอร มอเตอร์ไฟฟ้า'],
  [/breaker|rcbo|rccb|isolator/, 'เบรกเกอร์ เซอร์กิตเบรกเกอร์ ตัดไฟ'],
  [/fuse/, 'ฟิวส์ ฟิวส'],
  [/overload/, 'โอเวอร์โหลด โอเวอร์โหลดรีเลย์'],
  [/battery/, 'แบตเตอรี่ แบตเตอรี แบต'],
  [/source|power|battery|generator/, 'แหล่งจ่าย แหล่งจ่ายไฟ ไฟเลี้ยง'],
  [/phase/, 'เฟส เฟสไฟฟ้า'],
  [/neutral|phase n/, 'นิวทรัล นิวตรอน สายนิวทรัล'],
  [/ground|earth/, 'กราวด์ สายดิน กราวด'],
  [/diode/, 'ไดโอด'],
  [/buzzer|bell|ring/, 'ออด กระดิ่ง กริ่ง'],
  [/siren/, 'ไซเรน สัญญาณเตือน'],
  [/junction|connection/, 'จุดต่อ จุดจั๊ม จุดจัม'],
  [/generator/, 'เครื่องกำเนิด เครื่องกำเนิดไฟฟ้า'],
  [/sensor|roller/, 'เซนเซอร์ ลิมิตสวิตช์ ลูกกลิ้ง แรงดัน ระดับ การไหล อุณหภูมิ'],
  [/text/, 'ข้อความ ตัวหนังสือ'],
  [/counter/, 'เคาน์เตอร์ ตัวนับ'],
  [/arrow/, 'ลูกศร'],
];
export function matchesCatalogSearch(d, query) {
  const q = query.trim().toLocaleLowerCase();
  if (!q) return true;
  const base = [d.name, d.englishName, d.thaiName, d.type, d.refName, d.prefix, d.group]
    .filter(Boolean)
    .join(' ')
    .toLocaleLowerCase();
  const words = aliases
    .filter(([re]) => re.test(base))
    .map(([, terms]) => terms)
    .join(' ');
  return (base + ' ' + words).includes(q);
}
