// Loads in series: one after the other between two supply potentials, through a net that no
// supply reaches. Used by the electrical pages and by the control circuit of Pneumatics.
// items: [{ c, ends: [end, end] }] for loads without current; isSupply(end) tells whether an
// end is a supply potential or an unsupplied net. Returns groups of parts.
export function seriesGroups(items, isSupply) {
  // Loads that lead nowhere are peeled off first.
  let chain = items.filter(({ ends }) => ends[0] !== ends[1]);
  for (let size = -1; size !== chain.length;) {
    size = chain.length;
    const uses = new Map();
    for (const { ends } of chain) for (const e of ends) uses.set(e, (uses.get(e) || 0) + 1);
    chain = chain.filter(({ ends }) => ends.every((e) => isSupply(e) || uses.get(e) > 1));
  }
  const groups = [];
  while (chain.length) {
    const group = [chain.shift()],
      supplies = new Set();
    for (const g of group)
      for (const e of g.ends)
        if (isSupply(e)) supplies.add(e);
        else {
          group.push(...chain.filter((x) => x.ends.includes(e)));
          chain = chain.filter((x) => !x.ends.includes(e));
        }
    if (supplies.size > 1 && group.length > 1) groups.push(group.map((g) => g.c));
  }
  return groups;
}
export const seriesText = (names) =>
  `${names} ต่ออนุกรมกัน แรงดันจึงถูกแบ่ง แต่ละตัวได้ไม่เต็มพิกัด (ของจริงหลอดไส้จะหรี่ คอยล์อาจไม่ดึง) · ถ้าต้องการให้ทำงานเต็มที่ ให้ต่อขนานกัน`;
export const oneSideText = (name) => `${name} ต่อสายไว้ขั้วเดียว วงจรจึงไม่ครบ · ต่ออีกขั้วกลับแหล่งจ่าย`;
