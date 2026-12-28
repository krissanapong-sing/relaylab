// Reading a circuit file a student opens: a damaged file or one from another subject gets an
// answer in plain words instead of the browser's own JSON error.
const SUBJECT = {
  'relaylab-pneumatic': 'Pneumatics',
  'relaylab.hydraulics': 'Hydraulics',
  relaylab: 'Fundamentals Electrical / Motor Control',
};
// File name from the circuit's own name, so that a class handing in thirty files does not get
// thirty times the same name.
export const fileName = (title, ending) =>
  (String(title || '')
    .replace(/[\\/:*?"<>|\u0000-\u001f]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 60) || 'RelayLab') + ending;
export function readCircuit(text, here) {
  let d;
  try {
    d = JSON.parse(text);
  } catch {
    throw Error('ไฟล์เสียหายหรือไม่ใช่ไฟล์วงจรของ RelayLab · เลือกไฟล์ที่ส่งออกจาก RelayLab');
  }
  const from = SUBJECT[d?.format];
  if (from && from !== here)
    throw Error(`ไฟล์นี้เป็นวงจรของวิชา ${from} · เปิดหน้า ${from} แล้วเปิดไฟล์จากที่นั่น`);
  return d;
}
