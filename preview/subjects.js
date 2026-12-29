// One electrical simulator, two course pages. Each subject shows its own library categories
// and examples and keeps its own autosave, so a student's work on one page never replaces
// the other. Circuits opened from a file keep every device whichever page opens them.
export const subjects = {
  fundamentals: {
    title: 'Fundamentals Electrical',
    storageKey: 'relaylab.fundamentals.current',
    startExample: 'basic',
    groups: [
      'Sources',
      'Distribution & Earthing',
      'Circuit Protection',
      'Wiring Switches',
      'Automatic Switches',
      'Switches & Pushbuttons',
      'Lighting',
      'Lamps & Signals',
      'Outlets & Appliances',
      'Metering',
      'Wiring & Annotation',
    ],
    // House-wiring devices get smaller categories on this page instead of one long Building Wiring list.
    regroup: {
      consumerUnit: 'Distribution & Earthing',
      consumerUnit6: 'Distribution & Earthing',
      energyMeter: 'Distribution & Earthing',
      neutralBar: 'Distribution & Earthing',
      earthBar: 'Distribution & Earthing',
      surgeProtector: 'Distribution & Earthing',
      earthRod: 'Distribution & Earthing',
      oneWaySwitch: 'Wiring Switches',
      twoWaySwitch: 'Wiring Switches',
      intermediateSwitch: 'Wiring Switches',
      twoGangSwitch: 'Wiring Switches',
      dimmerSwitch: 'Wiring Switches',
      timeSwitch: 'Automatic Switches',
      photoSwitch: 'Automatic Switches',
      pirSwitch: 'Automatic Switches',
      incandescentLamp: 'Lighting',
      fluorescentTube: 'Lighting',
      magneticBallast: 'Lighting',
      glowStarter: 'Lighting',
      ledLampAC: 'Lighting',
      emergencyLamp: 'Lighting',
      socketOutlet: 'Outlets & Appliances',
      ceilingFan: 'Outlets & Appliances',
      ventFan: 'Outlets & Appliances',
    },
    examples: (key) => key === 'basic' || key.startsWith('home'),
  },
  motor: {
    title: 'Motor Electrical and Control',
    storageKey: 'relaylab.current',
    startExample: 'hold',
    groups: null, // every category except Building Wiring (see below)
    examples: (key) => key !== 'basic' && !key.startsWith('home'),
  },
};

export function subjectOf(name) {
  return subjects[name] || subjects.motor;
}

export function subjectGroups(subject, categoryOrder) {
  return subject.groups ?? categoryOrder.filter((g) => g !== 'Building Wiring');
}

// The library category a device is listed under on this page.
export function pageGroup(subject, device) {
  return subject.regroup?.[device.type] ?? device.group;
}

// A device belongs to a page when its category on that page is one of the page's categories.
export function inSubject(subject, groups, device) {
  return groups.includes(pageGroup(subject, device));
}

// Before the split, house wiring was drawn on the one electrical page (now Motor Control).
// The first time the fundamentals page opens, it takes a copy of that autosave if the circuit
// is house wiring: it has a Building Wiring device and nothing outside the fundamentals page.
// The Motor Control autosave is left as it was.
export function adoptHouseWiring(subject, storage, catalog) {
  if (subject !== subjects.fundamentals) return false;
  try {
    if (storage.getItem(subject.storageKey) !== null) return false;
    const old = storage.getItem(subjects.motor.storageKey);
    if (!old) return false;
    const parts = (JSON.parse(old).components || []).map((c) => catalog[c.type]).filter(Boolean);
    const groups = subjectGroups(subject, []);
    const house =
      parts.some((d) => d.group === 'Building Wiring') &&
      parts.every((d) => inSubject(subject, groups, d));
    if (!house) return false;
    storage.setItem(subject.storageKey, old);
    return true;
  } catch {
    return false;
  }
}
