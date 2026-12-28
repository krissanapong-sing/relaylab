import { diagram } from '../../../dist/logic-module.js';
const svg = diagram({
  blocks: [{ id: 1, type: 'and', in: ['I1', 'I2', 'I3', 'I4'] }],
  out: ['B1', '', '', ''],
});
console.log(svg.match(/<path[^>]+>/g).slice(0, 4), svg.match(/<rect[^>]+>/g).slice(0, 4));
