const specs = [
  [
    'e3z',
    'โฟโต้อิเล็กทริก OMRON E3Z-T81 2M',
    'Sensors',
    'B',
    'E3Z-T81',
    ['TX BN', 'TX BU'],
    ['RX BN', 'RX BU', 'RX BK'],
    'ตัวส่งและตัวรับ 12–24 VDC · BN น้ำตาล +, BU น้ำเงิน 0 V, BK ดำ OUT แบบ PNP · เลือกสายพานหรือแตะเพื่อบังแสง',
    'https://www.omron-ap.co.th/products/family/407/specification.html',
    'https://kuplus.co.th/product/1DF6189F62/e3z-t81-2m',
  ],
  [
    'rm17',
    'รีเลย์ตรวจเฟส Schneider RM17TG20',
    'Protections',
    'K',
    'RM17TG20',
    ['L1', 'L2', 'L3'],
    ['11', '12', '14', '21', '22', '24'],
    'รับไฟจากสามเฟส 208–440 VAC (ขีดจำกัด 183–484 VAC) · ตรวจลำดับเฟส และเฟสขาดตั้งแต่ 2 เฟส · เมื่อเฟสถูกต้อง 11–14 และ 21–24 ปิด',
    'https://www.se.com/th/en/product/RM17TG20/',
    'https://www.digikey.co.th/en/products/detail/schneider-electric/RM17TG20/16614581',
  ],
  [
    'fluke101',
    'ดิจิทัลมัลติมิเตอร์ Fluke 101 · โหมดวัดแรงดัน',
    'Others',
    'V',
    'Fluke 101',
    ['V', 'COM'],
    [],
    'สายแดง V สายดำ COM · แสดงค่าอุดมคติสำหรับวงจรที่แทนด้วย DC 24 V หรือ AC 230/400 V · ขั้วลอยหรือศักย์กำกวมแสดง —',
    'https://www.fluke.com/th-th/product/electrical-testing/digital-multimeters/fluke-101',
    'https://shop.sangchaimeter.com/th/product/1332949/FLUKE-101',
  ],
];
const pins = (labels, y) => labels.map((_, i) => [(i - (labels.length - 1) / 2) * 40, y]);
export const commercialCatalog = Object.fromEntries(
  specs.map(([type, name, group, prefix, model, top, bottom, note, manufacturer, supplier]) => [
    type,
    {
      type,
      refName: type,
      name,
      group,
      prefix,
      model,
      note,
      manufacturer,
      supplier,
      shape: 'commercial',
      listed: true,
      poles: 1,
      width: Math.max(top.length, bottom.length) * 40,
      height: 120,
      nodeLabels: [...top, ...bottom],
      terminals: [...pins(top, -60), ...pins(bottom, 60)],
    },
  ]),
);
// Ideal panel-meter reading for the two potentials at its terminals. TN-C-S (EIT/วสท.): N and PE are
// bonded at the main board, so PE sits at N potential: L–PE reads 230 V and N–PE reads 0 V.
// null = no single potential at a terminal (not connected to a source, or shorted): not a measured 0 V.
export const acReading = (a, b) => {
  if (!a || !b) return null;
  const phase = (p) => /^L[123]$/.test(p),
    earthy = (p) => p === 'N' || p === 'PE';
  if (!(phase(a) || earthy(a)) || !(phase(b) || earthy(b))) return 0;
  if (a === b || (earthy(a) && earthy(b))) return 0;
  return phase(a) && phase(b) ? 400 : 230;
};
export function commercialState(c, phase, blocked) {
  if (c.type === 'rm17') {
    const phases = [phase(0), phase(1), phase(2)].map((p) => (/^L[123]$/.test(p || '') ? p : null)),
      live = phases.filter(Boolean),
      lost = 3 - live.length;
    if (lost >= 2) return { on: false, text: `เฟสขาด ${lost} เฟส` };
    // The data sheet specifies phase failure detection for two or more phases cut, so a single lost
    // phase is not detected by this model of relay.
    if (lost === 1 && new Set(live).size === 2)
      return { on: true, text: 'ขาด 1 เฟส · รุ่นนี้ตรวจไม่พบ (ตรวจได้เมื่อขาด 2 เฟสขึ้นไป)' };
    const on = ['L1/L2/L3', 'L2/L3/L1', 'L3/L1/L2'].includes(phases.join('/'));
    return { on, text: on ? 'เฟสปกติ' : 'ผิดลำดับเฟส' };
  }
  if (c.type === 'e3z') {
    const lit = phase(0) === 'DC+' && phase(1) === 'DC-' && !blocked;
    const powered = phase(2) === 'DC+' && phase(3) === 'DC-';
    const on = powered && (c.instrumentMode === 'light' ? lit : !lit);
    return {
      on,
      text: powered ? (lit ? 'รับแสง' : 'มืด') + ' · OUT ' + (on ? 'ON' : 'OFF') : 'ตัวรับไม่มีไฟ',
    };
  }
  const red = phase(0),
    black = phase(1),
    ac = c.instrumentMode === 'ac';
  const dc = (p) => p === 'DC+' || p === 'DC-';
  const mains = (p) => ['L1', 'L2', 'L3', 'N', 'PE'].includes(p);
  let value;
  if (dc(red) && dc(black)) value = ac || red === black ? 0 : red === 'DC+' ? 24 : -24;
  if (mains(red) && mains(black)) value = ac ? acReading(red, black) : 0; // the same reading as the panel voltmeter
  return {
    on: value !== undefined,
    text: (value === undefined ? '—' : value.toFixed(1)) + ' V ' + (ac ? 'AC' : 'DC'),
  };
}
export function commercialEdges(c, on, link) {
  if (c.type === 'rm17') {
    link(3, on ? 5 : 4);
    link(6, on ? 8 : 7);
  }
  if (c.type === 'e3z' && on) link(2, 4, true);
}
