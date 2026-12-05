import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { nearestWire, nearestPort } from '../dist/editor-geometry.js';
import { wireRoute, nearestSegment } from '../dist/wire-routing.js';
const source = readFileSync(new URL('../dist/app.js', import.meta.url), 'utf8');
function down({
  scale = 1,
  pointerType = 'touch',
  shape = false,
  port = false,
  locked = false,
  running = false,
  mode = 'select',
  offset = 3,
} = {}) {
  const handlers = {},
    ports = new Map([
      ['left:0', { key: 'left:0', x: -100, y: 20 }],
      ['right:0', { key: 'right:0', x: 100, y: 20 }],
      ['device:0', { key: 'device:0', x: 40, y: 30 }],
    ]);
  const ctx = vm.createContext({
    svg: {
      addEventListener: (n, f) => (handlers[n] = f),
      focus: () => {},
      setPointerCapture: () => {},
    },
    flushPointerMove: () => {},
    dismissFloatingPanels: () => {},
    updateHitTargets: () => {},
    render: () => {},
    properties: () => {},
    point: (e) => ({ x: e.clientX, y: e.clientY }),
    nearestWire,
    nearestPort,
    wireRoute,
    nearestSegment,
    portMap: () => ports,
    interactive: new Set(),
    groupWirePositions: () => [],
    snapshot: () => '',
    connect: () => vm.runInContext("gesture={kind:'connect'}", ctx),
    startWireDrag: (w) => vm.runInContext(`gesture={kind:'wire-segment',id:'${w.id}'}`, ctx),
  });
  vm.runInContext(
    `let pointers=new Map(),gesture=null,doc={components:[{id:'device',x:40,y:0,type:'switch'}],wires:[{id:'wire',from:'left:0',to:'right:0',points:[]}]},placing=null,pending=null,running=${running},paused=false,mode='${mode}',touchInput=false,selected=new Set(),view={x:0,y:0,scale:${scale}};${locked ? "doc.sourceExample={title:'example'};" : ''}`,
    ctx,
  );
  vm.runInContext(
    source.slice(
      source.indexOf("svg.addEventListener('pointerdown'"),
      source.search(/let pendingMove\s*=/),
    ),
    ctx,
  );
  const target = {
    closest: (s) =>
      s === '[data-component]'
        ? { dataset: { component: 'device' } }
        : s === '[data-port]' && !shape
          ? { dataset: { port: 'device:0' } }
          : s === '.port' && port
            ? {}
            : s === '.symbol' && shape
              ? {}
              : null,
  };
  handlers.pointerdown({
    button: 0,
    pointerId: 1,
    pointerType,
    clientX: 40,
    clientY: 20 + offset / scale,
    target,
  });
  return vm.runInContext('gesture?.kind||null', ctx);
}
test('touch and pen select wires hidden beneath transparent device and terminal halos at several zooms', () => {
  for (const scale of [0.3, 0.5, 1, 2, 3])
    for (const pointerType of ['touch', 'pen', 'mouse'])
      assert.equal(down({ scale, pointerType }), 'wire-segment');
});
test('visible terminal taps still connect, symbol taps still move, and wire mode still connects', () => {
  assert.equal(down({ port: true }), 'connect');
  assert.equal(down({ shape: true }), 'move');
  assert.equal(down({ mode: 'wire' }), 'connect');
});
test('locked examples and simulation never start a wire edit gesture', () => {
  assert.equal(down({ locked: true }), null);
  assert.equal(down({ running: true }), null);
});
