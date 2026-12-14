import { tagOf } from './pneumatic-model.js?v=a84b6113';
import { esc } from './pneumatic-symbols.js?v=06d5457e';

export const cylinderLabels = (components) =>
  components.filter((c) => c.type === 'single' || c.type === 'double').map(tagOf);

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
