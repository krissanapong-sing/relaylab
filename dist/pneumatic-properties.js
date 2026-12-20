import { tagOf } from './pneumatic-model.js?v=e89d9e09';
import { esc } from './pneumatic-symbols.js?v=7d4608b0';

export const cylinderLabels = (components) =>
  components.filter((c) => ['single', 'double', 'semiRotary'].includes(c.type)).map(tagOf); // same set as MOVERS in pneumatic-model.js

export function cylinderOptions(labels, sensor = '') {
  // Match the simulator's case-insensitive lookup without rewriting saved names.
  const match = labels.findIndex((label) => label.toUpperCase() === sensor.toUpperCase());
  const option = (value, text, selected) =>
    `<option value="${esc(value)}"${selected ? ' selected' : ''}>${esc(text)}</option>`;
  return (
    option('', '— none —', !sensor) +
    labels.map((label, i) => option(label, label, i === match)).join('') +
    (sensor && match < 0 ? option(sensor, `${sensor} (not found)`, true) : '')
  );
}
