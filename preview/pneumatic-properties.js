import { tagOf, MOVERS } from './pneumatic-model.js?v=2c444142';
import { esc } from './pneumatic-symbols.js?v=8ce418c9';

export const cylinderLabels = (components) =>
  components.filter((c) => MOVERS.includes(c.type)).map(tagOf); // same set as MOVERS in pneumatic-model.js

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
