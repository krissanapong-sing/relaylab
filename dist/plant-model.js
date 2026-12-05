const equipment = {};
function device(type, name, englishName, group, prefix, labels, glyph) {
  const inputs = labels.filter((label) => label !== 'PE');
  const terminals = inputs.map((_, i) => [(i - (inputs.length - 1) / 2) * 40, -60]);
  if (labels.includes('PE')) terminals.push([Math.max(60, inputs.length * 20), 0]);
  equipment[type] = {
    type,
    refName: type,
    name,
    englishName,
    group,
    prefix,
    nodeLabels: labels,
    terminals,
    glyph,
    shape: 'plant',
    listed: true,
    poles: 1,
    width: Math.max(116, labels.length * 40),
    height: 130,
  };
}
device(
  'chainHoist',
  'รอกโซ่ไฟฟ้า · 3 เฟส',
  'Chain hoist',
  'Loads',
  'M',
  ['U', 'V', 'W', 'TOP1', 'TOP2', 'BOT1', 'BOT2', 'PE'],
  'hoist',
);
device(
  'airDamper',
  'แดมเปอร์ลมแบบสั่งเปิด/ปิด · DC',
  'Damper actuator',
  'Loads',
  'Y',
  ['OPEN+', 'CLOSE+', '0V', 'OPEN1', 'OPEN2', 'SHUT1', 'SHUT2'],
  'damper',
);
device(
  'rollingDoor',
  'มอเตอร์ประตูม้วน · 3 เฟส',
  'Rolling shutter',
  'Loads',
  'M',
  ['U', 'V', 'W', 'TOP1', 'TOP2', 'BOT1', 'BOT2', 'PE'],
  'door',
);
device(
  'stackLight',
  'ไฟทาวเวอร์ 3 สี · DC',
  'Stack light',
  'Loads',
  'H',
  ['R+', 'Y+', 'G+', '0V'],
  'tower',
);
device(
  'beamSensor',
  'เซนเซอร์ลำแสงผ่าน · หน้าสัมผัส',
  'Through beam photoelectric sensor',
  'Sensors',
  'B',
  ['COM', 'NO', 'NC'],
  'beam',
);
device(
  'inductiveSensor',
  'พร็อกซิมิตีตรวจโลหะ · หน้าสัมผัส',
  'Inductive proximity sensor',
  'Sensors',
  'B',
  ['COM', 'NO', 'NC'],
  'metal',
);
device(
  'levelSensor',
  'ลูกลอยระดับน้ำ · หน้าสัมผัส',
  'Tank level switch',
  'Sensors',
  'B',
  ['COM', 'NO', 'NC'],
  'level',
);
device('flowSensor', 'สวิตช์ตรวจการไหล', 'Flow switch', 'Sensors', 'B', ['COM', 'NO', 'NC'], 'flow');
device(
  'thermalSensor',
  'เทอร์โมสตัท · หน้าสัมผัส',
  'Temperature switch',
  'Sensors',
  'B',
  ['COM', 'NO', 'NC'],
  'thermal',
);
device(
  'pressureSensor',
  'สวิตช์แรงดันต่ำ',
  'Low pressure switch',
  'Sensors',
  'B',
  ['COM', 'NO', 'NC'],
  'pressure',
);
device(
  'boosterStation',
  'ชุดจำลองแรงดันปั๊มคู่',
  'Duty assist pressure controller',
  'Sensors',
  'PS',
  ['COM1', 'RUN1', 'COM2', 'RUN2'],
  'booster',
);
const travelNote =
  'U, V, W รับไฟมอเตอร์ 3 เฟส · PE สายดินที่โครง · TOP1–TOP2 เป็นหน้าสัมผัสที่ปิดวงจรเมื่อถึงตำแหน่งบนสุด · BOT1–BOT2 ปิดวงจรเมื่อถึงตำแหน่งล่างสุด';
equipment.chainHoist.note = travelNote;
equipment.rollingDoor.note = travelNote;
equipment.airDamper.note =
  'OPEN+ รับไฟบวก DC เพื่อสั่งเปิด · CLOSE+ รับไฟบวก DC เพื่อสั่งปิด · 0V เป็นขั้วลบร่วม · OPEN1–OPEN2 ปิดวงจรเมื่อเปิดสุด · SHUT1–SHUT2 ปิดวงจรเมื่อปิดสุด';
equipment.stackLight.note =
  'R+ รับไฟบวก DC เพื่อเปิดไฟแดง · Y+ ไฟเหลือง · G+ ไฟเขียว · 0V เป็นขั้วลบร่วมของทั้งสามสี';
export { equipment };
export const isBelt = (t) => ['beltConveyor', 'beltConveyor3ph'].includes(t);
const isPump = (t) => ['waterPump', 'waterPump3ph', 'coolantPump', 'coolantPump3ph'].includes(t);
const isHeater = (t) => ['heatElement', 'ovenLoad'].includes(t);
const moving = (t) => ['chainHoist', 'airDamper', 'rollingDoor'].includes(t);
const bounded = (n, min, max) => Math.min(max, Math.max(min, n));
// Existing Roller variants stay manual until the user explicitly links a process.
export function sensorType(c) {
  if (c.type === 'e3z') return 'beamSensor';
  if (/^sim_roller/.test(c.type))
    return (
      ['', '', 'pressureSensor', 'levelSensor', 'flowSensor', 'thermalSensor'][c.variant] || ''
    );
  return equipment[c.type]?.group === 'Sensors' ? c.type : '';
}
export function targetOptions(c, components) {
  const accept = ({ type: t }) => {
    switch (sensorType(c)) {
      case 'beamSensor':
      case 'inductiveSensor':
        return isBelt(t);
      case 'boosterStation':
      case 'levelSensor':
      case 'flowSensor':
        return isPump(t);
      case 'thermalSensor':
        return isHeater(t);
      case 'pressureSensor':
        return t === 'boosterStation';
      default:
        return false;
    }
  };
  return components.filter(accept);
}
function target(c, doc, second = false) {
  const id = second ? c.secondTarget : c.processTarget;
  const choices = targetOptions(c, doc.components);
  if (id) return choices.find((x) => x.id === id);
  if (!second && choices.length === 1) return choices[0];
}
// Integrate from the previous electrical solution once per time step.
export function advancePlant(doc, rt, dt) {
  const plant = {};
  for (const c of doc.components) {
    const old = rt.plant?.[c.id] || {},
      t = c.type;
    if (isBelt(t)) {
      const delta = rt.powered[c.id] ? dt * 0.5 * (rt.frames[c.id] === 2 ? -1 : 1) : 0;
      const travel = (old.travel ?? 0) + delta;
      plant[c.id] = {
        travel,
        phase: travel - Math.floor(travel),
        metal: Math.abs(Math.floor(travel) % 2) === 1,
      };
    } else if (moving(t)) {
      const initial = t === 'chainHoist' ? 0.5 : 0;
      plant[c.id] = {
        position: bounded(
          (old.position ?? initial) + (rt.plantDrive?.[c.id] || 0) * dt * 0.3,
          0,
          1,
        ),
      };
    } else if (t === 'boosterStation') {
      const high = !!rt.manual[c.id],
        p1 = target(c, doc),
        p2 = target(c, doc, true);
      const count =
        Number(!!rt.powered[p1?.id]) + Number(p2?.id !== p1?.id && !!rt.powered[p2?.id]);
      const bar = bounded((old.bar ?? 2.9) + dt * (count * 0.55 - (high ? 0.85 : 0.22)), 0, 5);
      let lead = old.lead ?? 0,
        run = old.run ?? false,
        assist = old.assist ?? false;
      if (!run && bar <= 3) run = true;
      if (run && bar <= 2.4) assist = true;
      if (run && bar >= 4) {
        run = false;
        assist = false;
        lead = 1 - lead;
      }
      plant[c.id] = { bar, lead, run, assist, high };
    }
  }
  for (const c of doc.components) {
    const sensor = sensorType(c);
    if (
      !sensor ||
      sensor === 'boosterStation' ||
      (!equipment[c.type] && c.type !== 'e3z' && !c.processTarget)
    )
      continue;
    const source = target(c, doc),
      s = plant[source?.id],
      old = rt.plant?.[c.id] || {},
      on = !!rt.powered[source?.id];
    let active = false,
      value = '';
    if (sensor === 'beamSensor' || sensor === 'inductiveSensor') {
      const present = s && s.phase >= 0.45 && s.phase < 0.7;
      active = source
        ? !!(present && (sensor === 'beamSensor' || s.metal))
        : !!(rt.manual[c.id] ?? c.initial);
      value = source ? (present ? (s.metal ? 'เหล็ก' : 'กล่องพลาสติก') : 'ช่องว่าง') : 'แตะเพื่อจำลอง';
    } else if (sensor === 'levelSensor') {
      const level = bounded((old.level ?? 30) + dt * (on ? 14 : -5), 0, 100);
      active = level >= 80 || (!!old.active && level > 25);
      plant[c.id] = { level, active, value: Math.round(level) + ' %' };
      continue;
    } else if (sensor === 'thermalSensor') {
      const temp = bounded((old.temp ?? 25) + dt * (on ? 7 : -2), 25, 120);
      active = temp >= 65 || (!!old.active && temp > 48);
      plant[c.id] = { temp, active, value: Math.round(temp) + ' °C' };
      continue;
    } else if (sensor === 'flowSensor') {
      active = on;
      value = on ? 'มีการไหล' : 'ไม่มีการไหล';
    } else if (sensor === 'pressureSensor') {
      active = !!s && s.bar < 3;
      value = s ? s.bar.toFixed(1) + ' bar' : 'เลือกชุดปั๊ม';
    }
    plant[c.id] = { active, value };
  }
  return plant;
}
export function plantContacts(c, state, edge) {
  const s = state?.[c.id],
    d = equipment[c.type];
  if (!s || !d) return;
  const link = (a, b) => edge(c.id + ':' + a, c.id + ':' + b);
  if (moving(c.type)) {
    if (s.position >= 1) link(3, 4);
    if (s.position <= 0) link(5, 6);
  } else if (c.type === 'boosterStation') {
    if (s.run && (s.lead === 0 || s.assist)) link(0, 1);
    if (s.run && (s.lead === 1 || s.assist)) link(2, 3);
  } else if (d.group === 'Sensors') link(0, s.active ? 1 : 2);
}
export function solvePlant(c, state, phase, drive, frames, powered, messages, faults) {
  const t = c.type,
    s = state?.[c.id] || {};
  if (t === 'stackLight') {
    const mask =
      phase(3) === 'DC-' ? [0, 1, 2].reduce((m, i) => m | (phase(i) === 'DC+' ? 1 << i : 0), 0) : 0;
    powered[c.id] = !!mask;
    frames[c.id] = mask;
    messages[c.id] = ['แดง', 'เหลือง', 'เขียว'].filter((_, i) => mask & (1 << i)).join(' + ') || 'ดับ';
  } else if (moving(t)) {
    let dir = 0;
    if (t === 'airDamper' && phase(2) === 'DC-') {
      const open = phase(0) === 'DC+',
        close = phase(1) === 'DC+';
      if (open && close)
        faults.push({ node: c.id + ':0', message: 'แดมเปอร์ได้รับคำสั่งเปิดและปิดพร้อมกัน' });
      else dir = Number(open) - Number(close);
    } else if (t !== 'airDamper') {
      const phases = [phase(0), phase(1), phase(2)];
      const seq = ['L1', 'L2', 'L3'];
      if (new Set(phases).size === 3 && phases.every((v) => seq.includes(v)))
        dir = phases[1] === seq[(seq.indexOf(phases[0]) + 1) % 3] ? 1 : -1;
    }
    if ((dir > 0 && s.position >= 1) || (dir < 0 && s.position <= 0)) dir = 0;
    drive[c.id] = dir;
    powered[c.id] = !!dir;
    frames[c.id] = Math.round((s.position ?? 0) * 100);
    messages[c.id] =
      (dir > 0 ? 'กำลังขึ้น/เปิด' : dir < 0 ? 'กำลังลง/ปิด' : 'หยุด') + ' · ' + frames[c.id] + ' %';
  } else if (t === 'boosterStation') {
    messages[c.id] =
      s.bar.toFixed(1) + ' bar · ใช้น้ำ' + (s.high ? 'มาก' : 'น้อย') + ' · ตัวหลัก P' + (s.lead + 1);
    frames[c.id] = Math.round(s.bar * 10);
  } else {
    frames[c.id] = Number(s.active);
    messages[c.id] = (s.active ? 'COM–NO ต่อ' : 'COM–NC ต่อ') + ' · ' + s.value;
  }
}
