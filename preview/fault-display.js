// iPhones and iPads draw ⚠ ↔ and arrows as colour emoji unless the text form is asked for.
export const textForm = (s) => String(s).replace(/[⚠↔↕↗▶◀♪](?!\uFE0E)/g, '$&\uFE0E');
// Group messages for display only; retain every fault node for circuit highlighting.
export function groupFaults(faults) {
  const groups = new Map();
  for (const fault of faults) {
    const message = fault.message.startsWith('ลัดวงจร: ')
      ? 'ลัดวงจร: ' + fault.message.slice('ลัดวงจร: '.length).split(' ↔ ').sort().join(' ↔ ')
      : fault.message;
    if (!groups.has(message)) groups.set(message, { message, nodes: [] });
    const group = groups.get(message);
    for (const node of fault.nodes || [fault.node])
      if (node && !group.nodes.includes(node)) group.nodes.push(node);
  }
  return [...groups.values()];
}
