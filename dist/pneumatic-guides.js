// Text cards for the newer Pneumatics parts (vacuum, sensors, timing, sequencers): what the part
// does, how, its ports, common mistakes, and what this simulator leaves out.
// RULE: every fact about the real part is covered by one of the card's `sources`; statements about
// the simulator itself stand under `model` / `tryIt` and match pneumatic-model.js.
import { guideDetails, guideHTML } from './guide-view.js?v=3b931463';

const S = {
  fluidsim: [
    'Festo Didactic / Art Systems · FluidSIM 5 User’s Guide (พฤติกรรมและค่าตั้งของสัญลักษณ์)',
    'https://eitcdn.eit.edu.au/files/eit/FluidSim/fluidsim5_enus_user%20guide.pdf',
  ],
  vacuum: [
    'Festo · Basic principles of vacuum technology',
    'https://media.festo.com/media/114150_documentation.pdf',
  ],
  vad: [
    'Festo · Vacuum generators VAD / VAK (ejector pulse)',
    'https://ftp.festo.com/public/pneumatic/SOFTWARE_SERVICE/Documentation/2016/EN/VAD-VAK_EN.PDF',
  ],
  isv: [
    'Festo · Vacuum efficiency valves ISV',
    'https://ftp.festo.com/Public/PNEUMATIC/SOFTWARE_SERVICE/Documentation/2018/EN/ISV_EN.PDF',
  ],
  smcPad: [
    'SMC · Vacuum pad selection (แรงยก = ความดัน × พื้นที่)',
    'https://cdn.smcworld.com/assets/products/pickup/en-jp/vacuum_device/select/4-P0878-883_en.pdf',
  ],
  smcSafety: [
    'SMC Europe · Vacuum system configuration (ตัวคูณความปลอดภัย)',
    'https://smc.eu/hr-hr/experts-article-pneumatics-basics-pbtl',
  ],
  vpev: [
    'Festo · Pressure and vacuum switches PEV / VPEV',
    'https://ftp.festo.com/Public/PNEUMATIC/SOFTWARE_SERVICE/Documentation/2011/EN/PEV-VPEV_EN.PDF',
  ],
  vpevManual: [
    'Festo · (V)PEV operating instructions (สมดุลแรงระหว่างความดันกับสปริง)',
    'https://docs.rs-online.com/7331/A700000015992236.pdf',
  ],
  pen: [
    'Festo · PE converters, PEN-M5 (P1 > P2)',
    'https://ftp.festo.com/Public/PNEUMATIC/SOFTWARE_SERVICE/Documentation/2011/US/PE-INCH_ENUS.PDF',
  ],
  spau: [
    'Festo · Pressure sensor SPAU, operating instructions (threshold / window comparator)',
    'https://docs.rs-online.com/e34d/A700000014068171.pdf',
  ],
  span: [
    'Festo · Pressure sensors SPAN (งานที่ใช้)',
    'https://ftp.festo.com/public/PNEUMATIC/SOFTWARE_SERVICE/Documentation/2020/US/SPAN_ENUS.PDF',
  ],
  sfab: [
    'Festo · Flow sensor SFAB, operating instructions (วัดด้วยความร้อน)',
    'https://www.manualslib.com/manual/1613341/Festo-Sfab.html',
  ],
  sfabData: [
    'Festo · Air flow sensor SFAB, data sheet',
    'https://www.festo.com/media/catalog/205014_documentation.pdf',
  ],
  wika: [
    'WIKA · Introduction to differential pressure measurement',
    'https://blog.wika.com/us/knowhow/introduction-to-differential-pressure-measurement/',
  ],
  wikaFilter: [
    'WIKA · Filter monitoring with differential pressure gauges',
    'https://blog.wika.com/applications/safe-filter-monitoring-with-differential-pressure-gauges',
  ],
  oh10: [
    'Festo · Visual indicator OH-10',
    'https://ftp.festo.com/Public/PNEUMATIC/SOFTWARE_SERVICE/Documentation/2024/PT/OH_10_EN.PDF',
  ],
  didactic: [
    'Festo Didactic · Pneumatic timers and pressure sequence valve (training components)',
    'https://www.festo.com/pdf_flip/didactic/Pneumatics_and_Hydraulics/en/165/',
  ],
  vz: [
    'Festo · Time delay valves VZ / VZO',
    'https://ftp.festo.com/public/PNEUMATIC/SOFTWARE_SERVICE/Documentation/2026/PT/VZ_EN.PDF',
  ],
  taa: [
    'Festo · Taktstufen-Bausteine TAA / TAB (ภาษาเยอรมัน)',
    'https://www.landefeld.de/shop/media/festo/gruppendatenblaetter/taa-tab-tac_de.pdf',
  ],
  fss: [
    'Festo · Quickstepper FSS',
    'https://ftp.festo.com/Public/PNEUMATIC/SOFTWARE_SERVICE/Documentation/2023/US/FSS_ENUS.PDF',
  ],
  zsb: [
    'Festo · Control block for two-hand start ZSB',
    'https://ftp.festo.com/public/PNEUMATIC/SOFTWARE_SERVICE/Documentation/2023/US/ZSB_ENUS.PDF',
  ],
  pzv: [
    'Festo · Pneumatic counters PZA / PZV',
    'https://motionworld.com/assets/D150001001107969.pdf',
  ],
  rml: [
    'Festo · Reflex sensors RML-5 / RFL (ภาษาเยอรมัน)',
    'https://ftp.festo.com/Public/PNEUMATIC/SOFTWARE_SERVICE/Documentation/2021/DE/RML-5_DE.PDF',
  ],
  rmlUs: [
    'Festo · Reflex sensors RML / RFL (inch series)',
    'https://ftp.festo.com/Public/PNEUMATIC/SOFTWARE_SERVICE/Documentation/2016/US/RML-RFL-INCH_ENUS.PDF',
  ],
  compensatorBook: [
    'CRC Press · Flow control valves, pressure compensation (บทคัดย่อ)',
    'https://www.taylorfrancis.com/chapters/mono/10.1201/b15704-18/system-tests-flow-control-valves-mitchell',
  ],
};
const PORTS = 'พอร์ต';

export const GUIDES = {
  vacuumNozzle: {
    title: 'หัวสร้างสุญญากาศ (Vacuum suction nozzle)',
    types: ['vacuumNozzle', 'vacuumNozzle2'],
    what: 'สร้างสุญญากาศจากลมอัดด้วยหลักการเวนทูรี ไม่มีชิ้นส่วนเคลื่อนที่ ใช้คู่กับถ้วยดูดเพื่อจับชิ้นงาน',
    how: [
      'ลมอัดเข้าพอร์ต 1 แล้วถูกเร่งความเร็วผ่านหัวฉีด',
      'ลมที่พุ่งข้ามช่องว่างไปยังหัวรับ ดึงอากาศจากพอร์ต 1v ตามไปด้วย จึงเกิดสุญญากาศ',
      'ลมทั้งหมดออกที่พอร์ต 3',
    ],
    ordered: true,
    note: 'Festo แนะนำความดันจ่าย 4–6 bar งานจับชิ้นงานทั่วไปใช้สุญญากาศราว 40–80 %',
    terminalsTitle: PORTS,
    terminals: '1 = ลมจ่าย · 1v = สุญญากาศ ต่อไปถ้วยดูด · 3 = ระบาย',
    mistakes: [
      'อุดพอร์ต 3 ทำให้ลมไม่ไหลผ่านหัวฉีด',
      'ต่อถ้วยหลายใบโดยไม่มีวาล์วนิรภัยสุญญากาศ ถ้วยใบเดียวที่ไม่แตะชิ้นงานทำให้ทั้งชุดเสียแรงดูด',
    ],
    model:
      'สุญญากาศเพิ่มเป็นสัดส่วนกับความดันจ่าย จนถึงค่าสูงสุดที่ operatingPressure ถ้ามีทางรั่วจะเหลือ 10 % และไม่คำนวณเวลาดูดอากาศออก',
    sources: [S.vacuum, S.vad, S.isv, S.fluidsim],
  },
  ejectorPulse: {
    title: 'หัวสุญญากาศแบบเป่าปลดชิ้นงาน (Ejector with pulse)',
    types: ['ejectorPulse'],
    what: 'ทำสุญญากาศเหมือนหัวดูดทั่วไป และเก็บลมไว้ในถังเล็ก พอตัดลมจ่าย ลมในถังเป่าย้อนให้ชิ้นงานหลุดทันที',
    how: [
      'ขณะดูด ลมอัดเติมถังในตัวไปพร้อมกัน (รุ่น VAK ถังราว 32 cm³)',
      'ตัดลมที่พอร์ต 1 การดูดหยุด',
      'ลมในถังพุ่งออกทางถ้วยดูด ชิ้นงานหลุดอย่างแน่นอนและเร็ว',
    ],
    ordered: true,
    terminalsTitle: PORTS,
    terminals: '1 = ลมจ่าย · 1v = สุญญากาศ · 3 = ระบาย · V = ต่อถังเพิ่ม',
    mistakes: ['ตั้งใจให้เครื่องหยุดกลางทางโดยตัดลม แล้วชิ้นงานถูกเป่าหลุด ต้องคิดเรื่องความปลอดภัยเมื่อลมดับด้วย'],
    model: 'พัลส์เป่าเป็นความดัน 0.5 bar นานตามปริมาตรถังที่ตั้ง (ไม่เกิน 2 วินาที)',
    tryIt: 'ต่อถ้วยดูดที่ 1v จ่ายลม แตะถ้วยให้จับชิ้นงาน แล้วปิดลม ดูว่าชิ้นงานหลุดเร็วกว่าหัวดูดธรรมดาอย่างไร',
    sources: [S.vad, S.fluidsim],
  },
  suctionCup: {
    title: 'ถ้วยดูด (Suction cup)',
    types: ['suctionCup'],
    what: 'จับชิ้นงานผิวเรียบด้วยผลต่างระหว่างความดันบรรยากาศกับสุญญากาศในถ้วย',
    how: ['ถ้วยแตะชิ้นงานจนปิดสนิท สุญญากาศในถ้วยจึงเพิ่มขึ้น', 'แรงยกทางทฤษฎีเท่ากับสุญญากาศคูณพื้นที่ถ้วย'],
    formula: 'F = Δp × A · Ø20 mm ที่ −0.4 bar ≈ 12 N',
    note: 'เพิ่มเส้นผ่านศูนย์กลาง 2 เท่า แรงยกเพิ่ม 4 เท่า ค่าทฤษฎีวัดตอนอยู่นิ่ง งานจริงต้องคูณค่าความปลอดภัย SMC แนะนำ 4 เมื่อยกแนวนอน และ 8 เมื่อยกแนวตั้ง',
    terminalsTitle: PORTS,
    terminals: '1v = ต่อหัวสร้างสุญญากาศ',
    mistakes: [
      'ใช้แรงทฤษฎีเต็มค่าโดยไม่คูณค่าความปลอดภัย',
      'ยกชิ้นงานโดยดูดที่ผิวแนวตั้ง ถ้าเลี่ยงไม่ได้ต้องเผื่อค่าความปลอดภัยให้มากพอ',
    ],
    model:
      'ชิ้นงานติดเมื่อสุญญากาศถึงค่าที่มวล × 9.81 × ตัวคูณ ÷ พื้นที่ต้องการ ไม่คิดผิวขรุขระและแรงขณะเคลื่อนที่ · ค่าตั้งต้นของตัวคูณคือ 1 ควรตั้งเองตามงาน',
    tryIt: 'เพิ่มมวลชิ้นงานทีละน้อยจนถ้วยจับไม่อยู่ แล้วเทียบกับค่าที่คำนวณจากสูตร',
    sources: [S.smcPad, S.smcSafety, S.fluidsim],
  },
  vacuumSecurityValve: {
    title: 'วาล์วนิรภัยสุญญากาศ (Vacuum security valve)',
    types: ['vacuumSecurityValve'],
    what: 'ติดระหว่างหัวสุญญากาศกับถ้วยแต่ละใบ ถ้าถ้วยใบใดไม่แตะชิ้นงาน วาล์วของใบนั้นตัดเอง ใบอื่นยังจับได้',
    how: [
      'ถ้วยเปิดสู่อากาศ: ลมไหลแรงดึงลูกลอยไปชิดตัววาล์ว เหลือทางผ่านเพียงรูเล็ก',
      'ถ้วยปิดสนิท: ลมไหลน้อยลง สปริงดันลูกลอยกลับ ถ้วยจึงได้สุญญากาศเต็มที่',
    ],
    note: 'จำนวนถ้วยที่ต่อได้ขึ้นกับอัตราดูดของหัวสุญญากาศ เพราะวาล์วแต่ละตัวต้องมีลมไหลขั้นต่ำจึงจะตัด',
    terminalsTitle: PORTS,
    terminals: '1v = ฝั่งหัวสุญญากาศ · 2v = ฝั่งถ้วยดูด',
    mistakes: ['ใส่วาล์วตัวเดียวก่อนทางแยก ต้องใส่หนึ่งตัวต่อถ้วยหนึ่งใบ'],
    model: 'ตัดสนิททันทีเมื่อถ้วยเปิด ไม่คิดลมที่ผ่านรูเล็กและอัตราไหลขั้นต่ำ',
    tryIt: 'ต่อถ้วย 2 ใบขนานกัน ยกขึ้น 1 ใบ เทียบกรณีมีกับไม่มีวาล์วนี้',
    sources: [S.isv, S.fluidsim],
  },
  vacuumActuatorValve: {
    title: 'วาล์วสั่งงานด้วยสุญญากาศ (Vacuum actuator valve)',
    types: ['vacuumActuatorValve'],
    what: 'วาล์ว 3/2 ที่สลับเมื่อสุญญากาศที่พอร์ต 1v ถึงค่าที่ตั้ง ใช้ยืนยันว่าจับชิ้นงานได้แล้วก่อนสั่งขั้นต่อไป โดยไม่ใช้ไฟฟ้า',
    how: ['ยังไม่ถึงค่าที่ตั้ง: 2 ต่อกับ 3 (ระบาย)', 'ถึงค่าที่ตั้ง: 1 ต่อกับ 2 ได้สัญญาณลมออก'],
    terminalsTitle: PORTS,
    terminals: '1 = ลมจ่าย · 2 = สัญญาณออก · 3 = ระบาย · 1v = สุญญากาศที่ตรวจ',
    mistakes: ['ตั้งค่าไว้ลึกกว่าที่หัวดูดทำได้ วาล์วจึงไม่สลับเลย'],
    model: 'สลับและคืนที่ค่าเดียวกัน ไม่มีฮิสเทอรีซิส',
    sources: [S.fluidsim],
  },
  vacuumSwitch: {
    title: 'สวิตช์สุญญากาศ (Vacuum switch)',
    types: ['vacuumSwitch'],
    what: 'เปลี่ยนระดับสุญญากาศเป็นสัญญาณไฟฟ้า ใช้บอกวงจรควบคุมว่าถ้วยจับชิ้นงานแล้ว',
    how: [
      'แรงจากสุญญากาศกดสู้กับสปริงที่ปรับไว้',
      'เมื่อแรงชนะสปริง กลไกดันสวิตช์ไฟฟ้าให้เปลี่ยนสภาวะ',
      'สุญญากาศลดลง สปริงดันกลับ ไม่ล็อกค้าง',
    ],
    ordered: true,
    terminals: 'P = ท่อสุญญากาศ · หน้าสัมผัสไฟฟ้าใช้ชื่อเดียวกับ Out A',
    mistakes: ['ลืมว่าค่าที่ตั้งเป็นลบ เช่น −0.25 bar สลับเมื่อความดันต่ำกว่าค่านี้'],
    model: 'สลับและคืนที่ค่าเดียวกัน (สวิตช์จริงมีฮิสเทอรีซิส บางรุ่นปรับได้)',
    sources: [S.vpev, S.vpevManual, S.fluidsim],
  },
  diffPressureSwitch: {
    title: 'สวิตช์ผลต่างความดัน และตัวแปลงลมเป็นไฟฟ้า',
    types: ['diffPressureSwitch', 'peConverter'],
    what: 'เทียบความดันสองจุด เมื่อ P1 สูงกว่า P2 เกินค่าที่ตั้ง หน้าสัมผัสไฟฟ้าชื่อเดียวกันจะเปลี่ยนสภาวะ',
    table: [
      ['ต่ออย่างไร', 'ใช้เป็น'],
      ['ใช้ P1 และ P2', 'สวิตช์ผลต่างความดัน'],
      ['ใช้ P1 เท่านั้น', 'สวิตช์ความดัน'],
      ['ใช้ P2 เท่านั้น', 'สวิตช์สุญญากาศ'],
    ],
    note: 'ตัวอย่างของจริงคือ PEN-M5 ที่เลือกใช้ได้ทั้งสามแบบในตัวเดียว',
    terminals: 'P1 = ด้านความดันสูง · P2 = ด้านความดันต่ำ · ตัวแปลงในวงจรไฟฟ้าต้องตั้งชื่อเดียวกัน',
    mistakes: ['สลับ P1 กับ P2 ผลต่างเป็นลบ สวิตช์จึงไม่ทำงาน'],
    model: 'คืนสภาวะเมื่อผลต่างลดลงเกินค่า hysteresis ที่ตั้ง (ค่าตั้งต้น 0)',
    sources: [S.pen, S.fluidsim],
  },
  pressureSensor: {
    title: 'เซนเซอร์ความดันแบบมีจอ (Pressure sensor)',
    types: ['pressureSensorDisplay', 'pressureSensorDual'],
    what: 'วัดความดัน แสดงตัวเลข และให้สัญญาณสวิตช์เมื่อความดันถึงเงื่อนไขที่ตั้ง',
    table: [
      ['โหมด', 'สัญญาณออกทำงานเมื่อ'],
      ['Threshold', 'ความดันถึงจุดสลับ SP'],
      ['Window', 'ความดันอยู่ระหว่างจุดล่างกับจุดบน'],
    ],
    note: 'ฮิสเทอรีซิสคือช่วงที่ต้องลดลงก่อนสัญญาณกลับ ช่วยกันสัญญาณกะพริบเมื่อความดันแกว่งใกล้จุดสลับ เลือกหน้าสัมผัสออกเป็นแบบ NO (Make) หรือ NC (Break) ได้',
    extra: [
      [
        'ใช้ทำอะไร',
        'เฝ้าดูว่าแรงดันในระบบอยู่ในช่วง ตรวจว่าดูดชิ้นงานติดแล้ว และทดสอบการรั่วจากความดันที่ลดลงตามเวลา',
      ],
    ],
    terminals: 'P หรือ In A / In B = จุดที่วัด · Out A / Out B = ชื่อหน้าสัมผัสในวงจรควบคุม',
    mistakes: ['ตั้งจุดบนต่ำกว่าจุดล่างในโหมด Window ช่วงจึงไม่มีจริง'],
    model: 'ในโหมด Window ใช้ฮิสเทอรีซิสเฉพาะจุดล่าง',
    sources: [S.spau, S.span, S.fluidsim],
  },
  flow: {
    title: 'มิเตอร์และเซนเซอร์อัตราการไหล (Flow meter, Flow sensor)',
    types: ['flowMeter', 'flowMeterTotal', 'flowSensor'],
    what: 'บอกว่าลมไหลผ่านท่อกี่ลิตรต่อนาที แบบสะสมบอกปริมาตรลมที่ใช้ไปทั้งหมด ใช้หาค่าใช้จ่ายของลมและจุดรั่ว',
    how: [
      'เซนเซอร์แบบความร้อนวัดว่าลมพาความร้อนออกจากผิวที่อุ่นไว้ไปเท่าไร แล้วคิดเป็นอัตราการไหล',
      'รวมอัตราการไหลตามเวลาได้ปริมาตรลมสะสม',
    ],
    extra: [
      ['ใช้ทำอะไร', 'เฝ้าดูการใช้ลม หาจุดรั่วของเครื่อง และทดสอบการรั่ว ถ้าทุกอย่างหยุดแล้วยังมีอัตราไหล แปลว่ามีรั่ว'],
    ],
    terminalsTitle: PORTS,
    terminals: 'ต่ออนุกรมในท่อ ลมต้องไหลผ่านตัวมิเตอร์ (รุ่น SFAB วัดได้ทิศเดียว P1→P2)',
    mistakes: ['ต่อเป็นทางแยกเหมือนเกจความดัน ไม่มีลมไหลผ่านจึงอ่านได้ 0'],
    model:
      'ค่าเป็นการประมาณจากปริมาตรที่กระบอกสูบกำลังเติมกับลมที่หัวสุญญากาศใช้ คิดเป็นลมที่ความดันบรรยากาศ ไม่ใช่ค่าสำหรับออกแบบระบบจริง',
    tryIt: 'วัดลมที่กระบอกสูบใช้ต่อ 1 รอบ แล้วลดความดันจ่ายลง ดูว่าใช้ลมน้อยลงเท่าไร',
    sources: [S.sfab, S.sfabData, S.fluidsim],
  },
  differentialGauge: {
    title: 'เกจผลต่างความดัน (Differential pressure gauge)',
    types: ['differentialGauge'],
    what: 'แสดงผลต่างระหว่างความดันสองจุดโดยตรง งานที่ใช้มากที่สุดคือดูว่าไส้กรองตันหรือยัง',
    how: ['ชิ้นส่วนวัดคั่นระหว่างสองห้อง ความดันเท่ากันเข็มอยู่ที่ 0', 'ความดันสองข้างต่างกัน ชิ้นส่วนวัดขยับและดันเข็ม'],
    formula: 'Δp = p1 − p2',
    note: 'ไส้กรองยิ่งสกปรก ผลต่างความดันคร่อมไส้กรองขณะมีลมไหลยิ่งสูง',
    terminalsTitle: PORTS,
    terminals: 'ซ้าย = ก่อนไส้กรอง · ขวา = หลังไส้กรอง',
    mistakes: ['อ่านค่าตอนไม่มีลมไหล ผลต่างจะใกล้ 0 แม้ไส้กรองตัน'],
    model: 'ไส้กรองในแบบจำลองไม่ตัน ใช้เกจนี้คร่อมวาล์วปรับความดันหรือวาล์วหรี่แทน',
    sources: [S.wika, S.wikaFilter, S.fluidsim],
  },
  pressureIndicator: {
    title: 'ตัวแสดงว่ามีความดัน (Pressure indicator)',
    types: ['pressureIndicator'],
    what: 'บอกด้วยสีว่าในท่อมีลมหรือไม่ ใช้ดูสถานะที่หน้าตู้โดยไม่ต้องอ่านเกจ และไม่ต้องใช้ไฟฟ้า',
    how: ['ความดันสูงกว่าค่าทำงาน ตัวแสดงเปลี่ยนสี', 'ความดันลดลง ตัวแสดงกลับ'],
    note: 'รุ่น OH-10 เริ่มแสดงเมื่อความดันเกิน 1.4 bar หมุดยื่นออก 3 mm มองเห็นได้รอบด้าน',
    terminalsTitle: PORTS,
    terminals: 'P = จุดที่ต้องการดู',
    mistakes: ['ใช้แทนการวัดก่อนซ่อม ตัวแสดงดับไม่ได้แปลว่าความดันเป็น 0 ต้องระบายลมและดูเกจ'],
    model: 'ตั้งค่าความดันที่เริ่มแสดงได้ (ค่าตั้งต้น 3 bar)',
    sources: [S.oh10, S.fluidsim],
  },
  pressureSeq: {
    title: 'วาล์วลำดับตามความดัน (Pressure sequence valve)',
    types: ['pressureSeqGroup'],
    what: 'วาล์ว 3/2 ที่สลับเมื่อความดันไพลอทถึงค่าที่ตั้ง ใช้สั่งงานขั้นต่อไปหลังจับหรืออัดชิ้นงานจนได้แรงพอ',
    how: [
      'สปริงกดวาล์วไว้ ปรับแรงสปริงด้วยสกรู',
      'ความดันที่พอร์ต 12 ชนะสปริง วาล์วสลับ ลมผ่านจาก 1 ไป 2',
      'ความดันไพลอทลดลง สปริงดันกลับ 2 ระบายออก 3',
    ],
    ordered: true,
    terminalsTitle: PORTS,
    terminals: '1 = ลมจ่าย · 2 = สัญญาณออก · 3 = ระบาย · 12 = ความดันที่ตรวจ',
    mistakes: [
      'ตั้งค่าสูงกว่าความดันจ่าย วาล์วจึงไม่มีวันสลับ',
      'ใช้แทนลิมิตสวิตช์: ถ้ากระบอกสูบติดขัดกลางทาง ความดันก็ขึ้นและสั่งขั้นต่อไปเหมือนกัน',
    ],
    model: 'สลับและคืนที่ความดันเดียวกัน',
    tryIt: 'ต่อ 12 เข้ากับท่อด้าน A ของกระบอกสูบ แล้วดูว่าสัญญาณออกหลังก้านสุดช่วงชักเท่านั้น',
    sources: [S.didactic, S.fluidsim],
  },
  timeDelay: {
    title: 'วาล์วหน่วงเวลา (Time delay valve)',
    types: ['timeDelayGroupNC', 'timeDelayGroupNO'],
    what: 'หน่วงสัญญาณลมก่อนส่งต่อ ประกอบด้วยวาล์วหรี่ทางเดียว ถังลม และวาล์ว 3/2',
    how: [
      'สัญญาณลมผ่านวาล์วหรี่ไปเติมถัง',
      'ความดันในถังถึงค่าสลับ วาล์ว 3/2 เปลี่ยนตำแหน่ง',
      'ตัดสัญญาณ วาล์วคืนตำแหน่งด้วยสปริง',
    ],
    ordered: true,
    table: [
      ['แบบ', 'ก่อนครบเวลา', 'ครบเวลาแล้ว'],
      ['ปกติปิด (NC)', '2 ระบายออก 3', '1 → 2 มีลมออก'],
      ['ปกติเปิด (NO)', '1 → 2 มีลมออก', '2 ระบายออก 3'],
    ],
    note: 'หรี่มากขึ้นหรือถังใหญ่ขึ้น เวลาหน่วงนานขึ้น ชุดฝึกของ Festo Didactic ปรับได้ 2–30 วินาที',
    terminalsTitle: PORTS,
    terminals: '1 = ลมจ่าย · 2 = ออก · 3 = ระบาย · 12 (NC) หรือ 10 (NO) = สัญญาณที่ถูกหน่วง',
    mistakes: ['ให้สัญญาณเป็นจังหวะสั้น ๆ สัญญาณต้องค้างจนครบเวลา ไม่อย่างนั้นวาล์วไม่สลับ'],
    model: 'เวลาหน่วงคำนวณจากระดับเปิด อัตราไหล และปริมาตรถัง แสดงอยู่ในแผงนี้ ตัดสัญญาณแล้วเริ่มนับใหม่ทันที',
    sources: [S.didactic, S.vz, S.fluidsim],
  },
  stepper: {
    title: 'โมดูลลำดับขั้น TAA / TAB (Stepper module)',
    types: ['stepperTAA', 'stepperTAB'],
    what: 'ต่อเรียงกันเป็นโซ่เพื่อคุมงานทีละขั้น หนึ่งโมดูลต่อหนึ่งขั้น ขั้นใหม่เริ่มแล้วลบขั้นก่อนหน้า สัญญาณจึงไม่ซ้อนกัน',
    how: [
      'สัญญาณ Yn สลับวาล์วความจำในโมดูล ได้ลมออกที่ A ไปสั่งงานขั้นนี้',
      'เริ่มขั้นนี้แล้วส่ง Zn กลับไปลบขั้นก่อนหน้า',
      'งานเสร็จ ลิมิตวาล์วส่งสัญญาณกลับที่ X',
      'มีทั้ง A และ X (AND) จึงได้ Yn+1 ไปเริ่มขั้นถัดไป',
    ],
    ordered: true,
    table: [
      ['โมดูล', 'เมื่อให้สัญญาณ L (รีเซ็ต)', 'วางที่'],
      ['TAA', 'ถูกลบ', 'ขั้นแรกถึงก่อนสุดท้าย'],
      ['TAB', 'ถูกตั้งไว้ (มี OR ก่อน Y)', 'ขั้นสุดท้าย'],
    ],
    note: 'ตัวสุดท้ายต้องเป็น TAB เพราะโซ่จะเริ่มได้เมื่อมี Yn+1 จากขั้นสุดท้าย ถ้าเป็น TAA ทั้งหมด หลังรีเซ็ตจะไม่มีสัญญาณนี้ และเงื่อนไขนี้กันไม่ให้สั่งเริ่มซ้ำกลางรอบ',
    terminalsTitle: PORTS,
    terminals:
      'P = ลมจ่าย · A = ลมออกของขั้น · X = สัญญาณว่างานเสร็จ · Yn / Yn+1 = รับ / ส่งต่อ · Zn / Zn+1 = ลบขั้นก่อน / ถูกขั้นถัดไปลบ · L = รีเซ็ตทั้งโซ่',
    mistakes: [
      'ลืมต่อ Zn+1 ขั้นก่อนหน้าจึงไม่ถูกลบ ลมออกสองขั้นพร้อมกัน',
      'ต่อ X จากลิมิตวาล์วที่ถูกกดอยู่ตั้งแต่เริ่ม ขั้นนั้นจึงผ่านไปทันที',
    ],
    model: 'แตะโมดูลขณะจำลองเพื่อเลือกขั้นด้วยมือ สัญญาณ Zn ส่งเป็นพัลส์สั้น',
    sources: [S.taa, S.fluidsim],
  },
  quickstepper: {
    title: 'Quickstepper ชุดควบคุมลำดับ 12 ขั้น',
    types: ['quickstepper'],
    what: 'ตัวคุมลำดับแบบลมล้วน 12 ขั้นสำเร็จรูป มีลมออกทีละช่องตามลำดับ ขั้นใหม่เริ่มเมื่อขั้นเดิมส่งสัญญาณกลับว่าเสร็จแล้ว',
    how: [
      'สั่งเริ่ม ช่อง A1 มีลม',
      'งานขั้นนั้นเสร็จ สัญญาณกลับเข้าที่ X หมายเลขเดียวกัน',
      'ขยับไปขั้นถัดไป ช่องเดิมระบายออก',
      'ครบ 12 ขั้นแล้วหยุดรอสั่งเริ่มใหม่',
    ],
    ordered: true,
    note: 'ของจริงใช้ลม 2.5–6 bar สัญญาณกลับต้องสูงกว่า 1.5 bar และนานอย่างน้อย 50 ms ใช้ลมผสมน้ำมันไม่ได้',
    terminalsTitle: PORTS,
    terminals: 'P = ลมจ่าย · AUTO / MAN = สั่งเริ่ม · L = รีเซ็ต · A1–A12 = ลมออก · X1–X12 = สัญญาณกลับ',
    mistakes: ['ใช้ไม่ครบ 12 ขั้นแล้วปล่อยช่องที่เหลือว่าง ลำดับจะค้าง ต้องต่อข้าม โดยป้อนลม P เข้า X ของขั้นที่ไม่ใช้'],
    model:
      'สัญญาณที่ AUTO หรือ MAN เริ่มหนึ่งรอบ และ L กลับไปรอที่จุดเริ่ม · ของจริงต้องค้างสัญญาณ AUTO ไว้ตลอด และเมื่อรีเซ็ต ตัวชี้ขั้นไปอยู่ที่ขั้น 12',
    sources: [S.fss, S.fluidsim],
  },
  twoHandZSB: {
    title: 'ชุดสตาร์ตสองมือ ZSB (Two-hand start)',
    types: ['twoHandZSB'],
    what: 'ลมออกก็ต่อเมื่อกดปุ่มสองปุ่มพร้อมกันภายใน 0.5 วินาที มือทั้งสองจึงอยู่นอกจุดอันตรายขณะเครื่องเริ่มทำงาน',
    how: [
      'ปุ่ม 3/2 สองตัวส่งลมเข้า 11 และ 12',
      'ห่างกันไม่เกิน 0.5 วินาที พอร์ต 2 มีลม',
      'ปล่อยปุ่มใดปุ่มหนึ่ง ลมตัดทันที 2 ระบายออก 3',
    ],
    ordered: true,
    note: 'ต่างจากวาล์ว AND ตรงที่ AND ไม่ดูเวลา ผูกปุ่มหนึ่งค้างไว้ก็ยังทำงานได้ Festo ระบุว่ารุ่นนี้เป็นอุปกรณ์นิรภัยแบบ III A ตาม EN 574 Category 1 PL c และใช้ลม 4–8 bar',
    terminalsTitle: PORTS,
    terminals: '11, 12 = จากปุ่มทั้งสอง · 2 = ออก · 3 = ระบาย',
    mistakes: [
      'วางปุ่มใกล้กันจนใช้มือกับศอกข้างเดียวกดได้ ต้องเว้นระยะหรือใส่แผ่นกั้น',
      'ใช้วาล์ว AND แทนในงานที่ต้องการความปลอดภัย',
    ],
    model: 'ต้องปล่อยทั้งสองปุ่มก่อนจึงเริ่มใหม่ได้ ใช้เรียนหลักการเท่านั้น ไม่ใช้รับรองความปลอดภัยของเครื่องจริง',
    tryIt: 'กดปุ่มแรกค้าง 1 วินาทีแล้วจึงกดปุ่มที่สอง ลมไม่ออก เทียบกับวาล์ว AND ที่ออก',
    sources: [S.zsb, S.fluidsim],
  },
  pneumaticCounter: {
    title: 'ตัวนับแบบลม (Pneumatic counter)',
    types: ['pneumaticCounter'],
    what: 'นับจำนวนสัญญาณลมถอยหลังจากค่าที่ตั้ง ถึง 0 แล้วให้ลมออก ค้างไว้จนกว่าจะรีเซ็ต',
    how: ['พัลส์ลมแต่ละครั้งที่พอร์ต 12 ลดค่าลง 1', 'ถึง 0 พอร์ต 2 มีลมออกและค้างไว้', 'ให้ลมที่พอร์ต 10 กลับไปค่าที่ตั้ง'],
    ordered: true,
    note: 'รุ่น PZV ต้องการพัลส์นับอย่างน้อย 10 ms และพัลส์รีเซ็ตอย่างน้อย 180 ms ที่ 2 bar ขึ้นไป',
    terminalsTitle: PORTS,
    terminals: '1 = ลมจ่าย · 12 = สัญญาณนับ · 10 = รีเซ็ต · 2 = ออกเมื่อนับครบ',
    mistakes: ['ให้สัญญาณนับค้างแล้วหวังให้นับต่อ ต้องปล่อยสัญญาณก่อนจึงนับครั้งใหม่'],
    model: 'แตะที่ตัวนับขณะจำลองเพื่อรีเซ็ตด้วยมือ (ของจริงมีปุ่มรีเซ็ต)',
    sources: [S.pzv, S.fluidsim],
  },
  ringSensor: {
    title: 'เซนเซอร์ลมสะท้อน (Ring sensor)',
    types: ['ringSensor'],
    what: 'ตรวจว่ามีวัตถุอยู่ใกล้โดยไม่สัมผัส ใช้ลมแทนแสงหรือแม่เหล็ก จึงใช้ได้ในที่สกปรก มืด หรือเสี่ยงระเบิด และตรวจวัตถุใสได้',
    how: [
      'ลมพ่นออกจากหัวเป็นวงตลอดเวลา',
      'มีวัตถุมาบัง ลมสะท้อนกลับเข้ารูกลางเกิดสัญญาณความดันต่ำ ๆ ที่พอร์ต 2',
      'ขยายสัญญาณก่อนนำไปใช้สั่งวาล์ว',
    ],
    ordered: true,
    note: 'ของจริงใช้ลมจ่ายต่ำราว 0.1–0.3 bar กรองแล้วและไม่ผสมน้ำมัน สัญญาณเริ่มที่ราว 0.5 mbar ระยะตรวจสูงสุดราว 4.5–15.5 mm ตามรุ่น',
    terminalsTitle: PORTS,
    terminals: '1 = ลมจ่าย · 2 = สัญญาณ',
    mistakes: ['ต่อสัญญาณจากเซนเซอร์จริงเข้าวาล์วโดยตรงโดยไม่มีตัวขยาย'],
    model: 'รวมตัวขยายสัญญาณไว้แล้ว พอร์ต 2 จึงให้ความดันเท่าลมจ่าย แตะเพื่อสลับว่ามีหรือไม่มีวัตถุ',
    sources: [S.rml, S.rmlUs, S.fluidsim],
  },
  compensator: {
    title: 'วาล์วชดเชยความดัน (Pressure compensator)',
    types: [
      'pressureCompClosing',
      'pressureCompClosingAdj',
      'pressureCompOpening',
      'pressureCompOpeningAdj',
    ],
    what: 'รักษาผลต่างความดันคร่อมช่องหรี่ให้คงที่ อัตราการไหลจึงไม่เปลี่ยนเมื่อโหลดเปลี่ยน',
    how: [
      'พอร์ต 3 และ 4 รับความดันสองจุดมาเทียบกัน สปริงกำหนดผลต่างที่ต้องการ',
      'ผลต่างเปลี่ยน ลิ้นขยับเปิดหรือปิดเพื่อดึงผลต่างกลับมาเท่าเดิม',
    ],
    table: [
      ['แบบ', 'เมื่อ p3 − p4 สูงกว่าค่าที่ตั้ง'],
      ['Closing', 'ปิดทาง 1–2'],
      ['Opening', 'เปิดทาง 1–2'],
    ],
    terminalsTitle: PORTS,
    terminals: '1, 2 = ทางลมหลัก · 3, 4 = จุดที่เทียบความดัน',
    mistakes: ['สลับ 3 กับ 4 ผลต่างเป็นลบ แบบ Opening จึงไม่เปิด'],
    model: 'เปิดสุดหรือปิดสุดเท่านั้น ไม่ได้หรี่ต่อเนื่องเหมือนของจริง ใช้ดูตรรกะของการเทียบความดัน',
    sources: [S.compensatorBook, S.fluidsim],
  },
};
const byType = new Map(Object.values(GUIDES).flatMap((g) => g.types.map((t) => [t, g])));
export const guideOf = (type) => byType.get(type);
export function partGuide(type) {
  const g = byType.get(type);
  return g ? guideDetails(g.title, guideHTML(g)) : '';
}
