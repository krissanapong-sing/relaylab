import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const source = readFileSync(new URL('../dist/app.js', import.meta.url), 'utf8');
function harness() {
  const handlers = {},
    win = {};
  let saved = null;
  const ctx = vm.createContext({
    autoWires: () => [],
    settleWires: () => {},
    makeWay: () => {},
    handlers,
    win,
    console,
    svg: { addEventListener: (k, v) => (handlers[k] = v) },
    window: { addEventListener: (k, v) => (win[k] = v) },
    requestAnimationFrame: () => 1,
    cancelAnimationFrame: () => {},
    point: (e) => ({ x: e.clientX, y: e.clientY }),
    $: () => ({ textContent: '' }),
    snap: (x) => Math.round(x / 20) * 20,
    renderCanvas: () => {},
    render: () => {},
    manual: () => {},
    persist: () => {},
    flushPersistence: () => {
      saved = vm.runInContext('JSON.stringify(doc)', ctx);
    },
  });
  vm.runInContext(
    "let pointers=new Map(),gesture=null,history=[],future=[],pending=null,view={scale:1},doc={components:[{id:'a',x:0,y:0}],wires:[]};",
    ctx,
  );
  vm.runInContext(
    source.slice(
      source.indexOf("svg.addEventListener('pointerdown'"),
      source.indexOf("svg.addEventListener('dblclick'"),
    ),
    ctx,
  );
  return { ctx, handlers, win, run: (s) => vm.runInContext(s, ctx), saved: () => saved };
}
function moving(h) {
  h.run(
    "pointers.set(1,{x:0,y:0});gesture={kind:'move',origin:{x:0,y:0},start:JSON.stringify(doc),positions:[{id:'a',x:0,y:0}],moved:false}",
  );
}
test('ignored second touch cannot move a component or replace queued primary movement', () => {
  const h = harness();
  moving(h);
  h.handlers.pointermove({ pointerId: 1, pointerType: 'touch', clientX: 40, clientY: 20 });
  h.handlers.pointermove({ pointerId: 2, pointerType: 'touch', clientX: 500, clientY: 500 });
  h.run('flushPointerMove()');
  assert.equal(h.run('doc.components[0].x'), 40);
  assert.equal(h.run('doc.components[0].y'), 20);
});
test('touch movement without accepted pointerdown does not update pending wiring', () => {
  const h = harness();
  h.run('pending={pointer:{x:0,y:0}}');
  h.handlers.pointermove({ pointerId: 9, pointerType: 'touch', clientX: 500, clientY: 500 });
  assert.equal(h.run('pendingMove'), null);
});
test('third touch cannot replace a two-finger pinch gesture', () => {
  const h = harness();
  h.run("pointers.set(1,{x:0,y:0});pointers.set(2,{x:20,y:20});gesture={kind:'pinch'}");
  h.handlers.pointerdown({ pointerId: 3, button: 0 });
  assert.equal(h.run('pointers.size'), 2);
  assert.equal(h.run('gesture.kind'), 'pinch');
});
test('backgrounding mid-drag flushes latest position into history and persistence', () => {
  const h = harness();
  moving(h);
  h.handlers.pointermove({ pointerId: 1, pointerType: 'touch', clientX: 60, clientY: 40 });
  h.win.blur();
  assert.equal(JSON.parse(h.saved()).components[0].x, 60);
  assert.equal(h.run('history.length'), 1);
  assert.equal(h.run('gesture'), null);
  assert.equal(h.run('pointers.size'), 0);
});
test('pointer cancel finishes once and later lost capture does not duplicate undo', () => {
  const h = harness();
  moving(h);
  h.handlers.pointermove({ pointerId: 1, pointerType: 'touch', clientX: 40, clientY: 20 });
  h.handlers.pointercancel({ pointerId: 1 });
  h.handlers.lostpointercapture({ pointerId: 1 });
  assert.equal(h.run('history.length'), 1);
  assert.equal(h.run('doc.components[0].x'), 40);
});
test('lifted ignored finger cannot finish the primary drag', () => {
  const h = harness();
  moving(h);
  h.handlers.pointerup({ pointerId: 2 });
  assert.equal(h.run('gesture.kind'), 'move');
  assert.equal(h.run('pointers.size'), 1);
});
