// Return neutral descriptions for contacts and source nodes; only loads have powered states.
export function runtimeSummary(c, d, rt) {
  if (['oneWaySwitch', 'twoWaySwitch', 'consumerUnit'].includes(c.type)) {
    const v = !!(rt.manual[c.id] ?? c.initial);
    return {
      active: v,
      text:
        c.type === 'twoWaySwitch'
          ? v
            ? 'COM–2 ต่อถึงกัน'
            : 'COM–1 ต่อถึงกัน'
          : v
            ? 'หน้าสัมผัสปิด · ต่อวงจร'
            : 'หน้าสัมผัสเปิด · ตัดวงจร',
    };
  }
  if (rt.buildingStates?.[c.id])
    return {
      active: !!rt.powered[c.id],
      text: rt.buildingStates[c.id],
      terminals: (d.nodeLabels || []).map((label, i) => ({
        label,
        potentials: rt.potentials[c.id + ':' + i] || [],
      })),
    };
  const r = d.reference,
    t = r?.info.type,
    frame = Number(rt.frames[c.id] ?? rt.manual[c.id] ?? c.initial ?? 0);
  if (c.type === 'overloadChangeover')
    return {
      active: !!frame,
      text: frame ? 'ตัดแล้ว · 11–13 ต่อถึงกัน' : 'ปกติ · 11–12 ต่อถึงกัน',
      terminals: d.nodeLabels.map((label, i) => ({
        label,
        potentials: rt.potentials[c.id + ':' + i] || [],
      })),
    };
  if (r && ['switch', 'button', 'relayContact'].includes(t)) {
    const ids = d.nodeIds || [],
      labels = d.nodeLabels || [],
      closed = (r.contacts || [])
        .filter((x) => Number((x.enableFrames || '').split(',')[frame]) === 1)
        .map(
          (x) =>
            `${labels[ids.indexOf(x.nodeId1)] || x.nodeId1}–${labels[ids.indexOf(x.nodeId2)] || x.nodeId2}`,
        );
    return {
      active: closed.length > 0,
      text: closed.length ? 'หน้าสัมผัสปิด: ' + closed.join(', ') : 'หน้าสัมผัสเปิด',
      terminals: labels.map((label, i) => ({
        label,
        potentials: rt.potentials[c.id + ':' + i] || [],
      })),
    };
  }
  if (d.shape === 'commercial' || d.shape === 'plant')
    return {
      active: !!rt.frames[c.id] || !!rt.powered[c.id],
      text: rt.motorStates[c.id] || 'หยุด',
      terminals: d.nodeLabels.map((label, i) => ({
        label,
        potentials: rt.potentials[c.id + ':' + i] || [],
      })),
    };
  if (d.shape === 'applicationLoad')
    return {
      active: !!rt.powered[c.id],
      text:
        rt.motorStates?.[c.id] ??
        (rt.powered[c.id] ? d.activeText : 'หยุด · ' + d.nodeLabels.slice(0, 2).join(' / ')),
      terminals: d.nodeLabels.map((label, i) => ({
        label,
        potentials: rt.potentials[c.id + ':' + i] || [],
      })),
    };
  if (Object.hasOwn(rt.powered, c.id)) {
    const on = !!rt.powered[c.id];
    return { active: on, text: on ? 'มีไฟเลี้ยง / ทำงาน' : 'ไม่มีไฟเลี้ยง / หยุด' };
  }
  return {
    active: false,
    text: 'ศักย์ที่ขั้วตามแบบจำลอง',
    terminals: (d.nodeLabels || []).map((label, i) => ({
      label,
      potentials: rt.potentials[c.id + ':' + i] || [],
    })),
  };
}
