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
  return groups.includes(device.group);
}
