import {
  TYPES,
  createPart,
  emptyDoc,
  validateDoc,
  saveDraft,
} from './hydraulic-model.js?v=a81e9d33';

export const EXAMPLES = {
  power: {
    title: 'Power unit',
    th: 'มอเตอร์ขับปั๊มจ่ายน้ำมัน วาล์วนิรภัยจำกัดแรงดันและน้ำมันไหลผ่านตัวกรองก่อนกลับถัง',
  },
  single: {
    title: 'Single-acting cylinder, 3/2 solenoid valve',
    th: 'เมื่อจ่ายไฟให้ Y1 ลูกสูบจะยืดออกและเมื่อหยุดจ่ายไฟแรงภายนอกจะดันลูกสูบกลับ',
  },
  double: {
    title: 'Double-acting cylinder, 4/2 solenoid valve',
    th: 'วาล์วจ่ายน้ำมันเข้าด้านก้านสูบเมื่อพัก และสลับไปด้านหัวสูบเมื่อจ่ายไฟให้ Y1',
  },
  closed: {
    title: 'Double-acting cylinder, 4/3 closed centre',
    th: 'เมื่อไม่จ่ายไฟให้ขดลวดทั้งสอง สปริงจะดันวาล์วกลับตำแหน่งกลางและปิดทุกช่องทาง',
  },
  motor: {
    title: 'Hydraulic motor, 4/3 pump recirculation',
    th: 'มอเตอร์หมุนได้สองทิศทางและน้ำมันจากปั๊มไหลกลับถังเมื่อวาล์วอยู่ตำแหน่งกลาง',
  },
  holding: {
    title: 'Holding a load, pilot-operated check valve',
    th: 'วาล์วกันกลับช่วยค้างภาระไว้จนแรงดันจากสาย B เปิดทางให้น้ำมันไหลกลับ',
  },
  speed: {
    title: 'Speed control, one-way flow control valve',
    th: 'วาล์วหรี่การไหลขณะลูกสูบยืดออกและปล่อยให้น้ำมันไหลกลับได้อิสระขณะหดเข้า',
  },
  constant: {
    title: 'Constant speed, pressure-compensated flow control',
    th: 'วาล์วชดเชยความดันควบคุมความเร็วลูกสูบ โดยรักษาอัตราการไหลให้คงที่ได้ เมื่อมีความดันต่างคร่อมวาล์วเพียงพอ',
  },
  reducing: {
    title: 'Lower pressure branch, pressure reducing valve',
    th: 'วาล์วลดแรงดันจำกัดแรงดันเฉพาะสาขาที่สองและเกจแสดงแรงดันหลังวาล์ว',
  },
  accumulator: {
    title: 'Stored pressure, accumulator and check valve',
    th: 'รอให้เกจขึ้นถึงแรงดันที่ตั้ง แล้วแตะมอเตอร์ M เพื่อปิดปั๊ม · กด Y1 / Y2 กระบอกสูบยังเคลื่อนที่ได้ด้วยน้ำมันที่เก็บไว้',
  },
};

// Name ports at the call site so the drawing and the connection list can be checked together.
function circuit(title) {
  const doc = { ...emptyDoc(), title };
  function add(type, label, x, y, options = {}) {
    const c = { ...createPart(type, 'c' + (doc.components.length + 1), x, y), label, ...options };
    doc.components.push(c);
    return c;
  }
  function end(c, letter) {
    const port = TYPES[c.type].ports.findIndex((p) => p[2] === letter);
    if (port < 0) throw Error(c.type + ' ' + letter);
    return [c.id, port];
  }
  function pipe(a, from, b, to, ...points) {
    const wire = { id: 'w' + (doc.wires.length + 1), a: end(a, from), b: end(b, to) };
    if (points.length) wire.points = points.map(([x, y]) => ({ x, y }));
    doc.wires.push(wire);
  }
  const tee = (x, y, rotation = 0) => add('junction', '', x, y, { rotation });
  return { doc, add, pipe, tee };
}
const solenoid = { leftAct: 'Solenoid', leftCoil: 'Y1', rightAct: 'None', rightSpring: true };
function power({ add, pipe, tee }) {
  // The two shaft ends meet at x=160. There is no fluid port on the electric motor.
  add('electricMotor', '0M1', 120, 340);
  const pump = add('pump', '0P1', 200, 340),
    gauge = add('gauge', '0Z2', 200, 0),
    relief = add('relief', '0V1', 440, 260, { rotation: 180 }),
    filter = add('filter', '0Z3', 440, 420, { rotation: 180 }),
    tank = add('tank', '0T1', 200, 640),
    supply = tee(200, 140, 270),
    back = tee(200, 520, 270);
  pipe(pump, 'P', supply, 'A');
  pipe(supply, 'B', gauge, 'P');
  pipe(supply, 'P', relief, 'P', [440, 140]);
  pipe(relief, 'T', filter, 'A');
  pipe(filter, 'B', back, 'P', [440, 520]);
  pipe(back, 'B', pump, 'T');
  pipe(back, 'A', tank, 'T');
}
function branches({ add, pipe, tee }) {
  const unit = add('powerUnit', '0Z1', 500, 1040);
  const supply = tee(460, 780),
    back = tee(540, 880);
  const reducer = add('reducing', '0V2', 740, 600, { pressure: 30 });
  const gauge = add('gauge', '0Z2', 560, 340);
  const reduced = tee(740, 440, 90),
    drain = tee(940, 620, 90);
  const valves = [240, 760].map((x, i) => {
    const cyl = add('double', i + 1 + 'A1', x, 80);
    const v = add('valve42', i + 1 + 'V1', x, 300, { ...solenoid, leftCoil: 'Y' + (i + 1) });
    pipe(v, 'A', cyl, 'A');
    pipe(v, 'B', cyl, 'B');
    return v;
  });
  pipe(unit, 'P', supply, 'P');
  pipe(supply, 'A', valves[0], 'P', [220, 780]);
  pipe(supply, 'B', reducer, 'P', [740, 780]);
  pipe(reducer, 'A', reduced, 'B');
  pipe(reduced, 'A', valves[1], 'P');
  pipe(reduced, 'P', gauge, 'P', [560, 440]);
  pipe(valves[0], 'T', back, 'A', [260, 880]);
  pipe(valves[1], 'T', drain, 'A', [780, 400], [940, 400]);
  pipe(reducer, 'L', drain, 'P');
  pipe(drain, 'B', back, 'B', [940, 880]);
  pipe(back, 'P', unit, 'T');
}
function drive({ add, pipe, tee }, name) {
  const holding = name === 'holding',
    inline = holding || name === 'speed',
    constant = name === 'constant';
  const centre = {
    closed: 'Closed',
    motor: 'Pump recirculation',
    holding: 'Power lines exhausted',
  }[name];
  const actuator =
    name === 'motor'
      ? add('motor', '1A1', 280, 120, { rotation: 90, direction: 'Two directions' })
      : name === 'single'
        ? add('single', '1A1', 300, 120, { return: 'External force' })
        : add('double', '1A1', 280, 120);
  const y = inline ? 520 : 360;
  const v = centre
    ? add('valve43', '1V1', 280, y, {
        ...solenoid,
        centre,
        leftSpring: true,
        rightAct: 'Solenoid',
        rightCoil: 'Y2',
      })
    : add(name === 'single' ? 'valve32' : 'valve42', '1V1', 280, y, solenoid);
  const unit = add('powerUnit', '0Z1', 280, y + (constant ? 460 : 280));
  if (inline) {
    const control = holding
      ? add('pilotCheck', '1V2', 180, 320, { mirrored: true })
      : add('oneWay', '1V2', 180, 320, { opening: 10 });
    pipe(v, 'A', control, 'A', [260, 420], [180, 420]);
    pipe(control, 'B', actuator, 'A', [180, 220], [240, 220]);
    if (holding) {
      const branch = tee(360, 320, 90);
      pipe(v, 'B', branch, 'B', [300, 420], [360, 420]);
      pipe(branch, 'A', actuator, 'B', [360, 220], [320, 220]);
      pipe(control, 'X', branch, 'P');
    } else pipe(v, 'B', actuator, 'B');
  } else if (name === 'motor') {
    pipe(v, 'A', actuator, 'A', [260, 220], [180, 220], [180, 120]);
    pipe(v, 'B', actuator, 'B', [300, 220], [380, 220], [380, 120]);
  } else {
    pipe(v, 'A', actuator, 'A');
    if (name !== 'single') pipe(v, 'B', actuator, 'B');
  }
  if (constant) {
    const control = add('flowControl', '1V2', 180, 580, { flow: 5 });
    pipe(unit, 'P', control, 'A', [240, 700], [180, 700]);
    pipe(control, 'B', v, 'P', [180, 460], [260, 460]);
  } else pipe(unit, 'P', v, 'P');
  pipe(v, 'T', unit, 'T');
}
export function example(name) {
  if (!Object.hasOwn(EXAMPLES, name)) throw Error('Unknown hydraulic example');
  const c = circuit(EXAMPLES[name].title);
  if (name === 'power') power(c);
  else if (name === 'reducing') branches(c);
  else if (name === 'accumulator') stored(c);
  else drive(c, name);
  return validateDoc(c.doc);
}

// Pump, check valve, accumulator: with the pump switched off during the run the cylinder still
// moves on the stored oil.
function stored({ add, pipe, tee }) {
  const unit = add('powerUnit', '0Z1', 260, 980),
    check = add('check', '0V2', 220, 800),
    supply = tee(220, 640),
    branch = tee(100, 640, 180),
    store = add('accumulator', '0Z3', 100, 500, { precharge: 30, volume: 1 }),
    gauge = add('gauge', '0Z2', -20, 500),
    v = add('valve43', '1V1', 280, 360, {
      ...solenoid,
      centre: 'Closed',
      leftSpring: true,
      rightAct: 'Solenoid',
      rightCoil: 'Y2',
    }),
    cyl = add('double', '1A1', 280, 120);
  pipe(unit, 'P', check, 'A');
  pipe(check, 'B', supply, 'P');
  pipe(supply, 'B', v, 'P');
  pipe(supply, 'A', branch, 'A');
  pipe(branch, 'P', store, 'P');
  pipe(branch, 'B', gauge, 'P', [-20, 640]);
  pipe(v, 'A', cyl, 'A');
  pipe(v, 'B', cyl, 'B');
  pipe(v, 'T', unit, 'T');
}

function readOnly(value) {
  if (value && typeof value === 'object') {
    for (const child of Object.values(value)) readOnly(child);
    Object.freeze(value);
  }
  return value;
}

// Keep the live draft (including undo history) in memory even when storage is blocked.
export function exampleSession() {
  let draft = null;
  return {
    get locked() {
      return draft !== null;
    },
    get draft() {
      return draft;
    },
    open(name, current) {
      const d = readOnly(example(name));
      draft ??= current;
      return d;
    },
    restore() {
      const current = draft;
      draft = null;
      return current;
    },
    save(storage, doc) {
      if (!draft) saveDraft(storage, doc);
    },
  };
}
