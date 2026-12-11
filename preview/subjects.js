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
      'Circuit Protection',
      'Switches & Pushbuttons',
      'Lamps & Signals',
      'Metering',
      'Building Wiring',
      'Wiring & Annotation',
    ],
    examples: (key) => key === 'basic' || key.startsWith('home'),
  },
  motor: {
    title: 'Motor Control',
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

// A device belongs to a page when its category is on that page; building devices kept in
// other categories (breakers, sources) also show under Building Wiring on the fundamentals page.
export function inSubject(groups, device) {
  return groups.includes(device.group) || (groups.includes('Building Wiring') && !!device.building);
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
      parts.some((d) => d.group === 'Building Wiring') && parts.every((d) => inSubject(groups, d));
    if (!house) return false;
    storage.setItem(subject.storageKey, old);
    return true;
  } catch {
    return false;
  }
}
