import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const source = readFileSync(new URL('../dist/app.js', import.meta.url), 'utf8');
// Returns a whole top-level function declaration (from `function name(` to its closing `}` at column 0).
const fn = (name) => {
  const start = source.search(new RegExp('^function ' + name + '\\(', 'm'));
  const end = source.indexOf('\n}', start);
  return source.slice(start, end + 2) + '\n';
};
test('example edits and undo/redo cannot change the document, while new work remains editable', () => {
  const ctx = vm.createContext({
    toast: () => {},
    persist: () => {},
    render: () => {},
    checkpoint: () => {},
  });
  vm.runInContext(
    `let doc={sourceExample:{title:'example'},name:'Original'},running=false,paused=false,history=['{}'],future=['{}'];${fn('edit')}${fn('undo')}${fn('redo')}`,
    ctx,
  );
  vm.runInContext("edit(()=>doc.name='Changed');undo();redo();", ctx);
  assert.equal(vm.runInContext('doc.name', ctx), 'Original');
  vm.runInContext("delete doc.sourceExample;edit(()=>doc.name='My work');", ctx);
  assert.equal(vm.runInContext('doc.name', ctx), 'My work');
});
test('pointer selection on a locked component never starts a move or wiring gesture', () => {
  const handlers = {};
  const ctx = vm.createContext({
    handlers,
    svg: {
      addEventListener: (name, f) => (handlers[name] = f),
      focus: () => {},
      setPointerCapture: () => {},
    },
    flushPointerMove: () => {},
    dismissFloatingPanels: () => {},
    point: (e) => ({ x: e.clientX, y: e.clientY }),
    render: () => {},
    nearestPort: () => null,
    portMap: () => new Map(),
  });
  vm.runInContext(
    "let pointers=new Map(),gesture=null,doc={sourceExample:{title:'Example'},components:[{id:'a',x:20,y:40}],wires:[]},placing=null,pending=null,running=false,paused=false,mode='select',touchInput=false,selected=new Set(),view={x:0,y:0,scale:1};",
    ctx,
  );
  vm.runInContext(
    source.slice(
      source.indexOf("svg.addEventListener('pointerdown'"),
      source.search(/let pendingMove\s*=/),
    ),
    ctx,
  );
  handlers.pointerdown({
    button: 0,
    pointerId: 1,
    pointerType: 'mouse',
    clientX: 20,
    clientY: 40,
    target: { closest: (s) => (s === '[data-component]' ? { dataset: { component: 'a' } } : null) },
  });
  assert.equal(vm.runInContext('gesture', ctx), null);
  assert.equal(vm.runInContext('selected.has("a")', ctx), true);
  assert.equal(vm.runInContext('doc.components[0].x', ctx), 20);
});
