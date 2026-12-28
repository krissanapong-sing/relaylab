// Galvanically separate AC systems. The secondary of a control transformer is isolated: its X1 and
// X2 carry the names L1 and N, but a load works only between points of one system. Bonding the
// secondary to N, PE or a phase of the mains joins the two systems.
export function supplySystems(adj, reverse, mainSeeds, secondaries) {
  if (!secondaries.length) return () => true;
  const net = new Map(),
    parent = [];
  const find = (i) => (parent[i] === i ? i : (parent[i] = find(parent[i])));
  const netOf = (start) => {
    if (net.has(start)) return net.get(start);
    const id = parent.length,
      queue = [start];
    parent.push(id);
    net.set(start, id);
    while (queue.length) {
      const k = queue.pop();
      for (const n of [...(adj.get(k) || []), ...(reverse.get(k) || [])])
        if (!net.has(n)) {
          net.set(n, id);
          queue.push(n);
        }
    }
    return id;
  };
  for (const group of [mainSeeds, ...secondaries])
    group.forEach((k) => (parent[find(netOf(k))] = find(netOf(group[0]))));
  const systemOf = (k) => (net.has(k) ? find(net.get(k)) : null);
  // A point outside every AC system (DC output, dead wire) is not judged here.
  return (a, b) => {
    const x = systemOf(a),
      y = systemOf(b);
    return x === null || y === null || x === y;
  };
}
