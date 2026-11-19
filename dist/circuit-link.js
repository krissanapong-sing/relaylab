import './messages.js';
const limit = 10 * 1024 * 1024;
async function transform(bytes, stream) {
  const reader = new Blob([bytes]).stream().pipeThrough(stream).getReader();
  const chunks = [];
  let size = 0;
  for (;;) {
    const {done, value} = await reader.read();
    if (done) break;
    size += value.length;
    if (size > limit) {
      await reader.cancel();
      throw Error((globalThis.relayWord?.("model044")));
    }
    chunks.push(value);
  }
  return new Uint8Array(await new Blob(chunks).arrayBuffer());
}
export async function encodeCircuit(doc) {
  const bytes = new TextEncoder().encode(JSON.stringify(doc));
  const packed = await transform(bytes, new CompressionStream('gzip'));
  let binary = '';
  for (let i = 0; i < packed.length; i += 8192) binary += String.fromCharCode(...packed.subarray(i,i+8192));
  return '#c=' + btoa(binary).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
}
export async function decodeCircuit(hash) {
  if (hash.length > limit * 1.4) throw Error((globalThis.relayWord?.("model045")));
  const raw = atob(hash.slice(3).replaceAll('-','+').replaceAll('_','/'));
  const bytes = await transform(Uint8Array.from(raw,c=>c.charCodeAt(0)), new DecompressionStream('gzip'));
  return JSON.parse(new TextDecoder().decode(bytes));
}
