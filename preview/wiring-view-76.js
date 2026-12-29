import { textForm } from './fault-display.js?v=e86907fc';
import { guideBody, guideTitle } from './device-guides.js?v=bb8ead93';
export function setupEquipment(options) {
  const { read, run, stop, exportSVG } = options;
  const id = (name) => document.getElementById(name);
  const dialog = id('equipmentDialog'),
    host = id('benchHost'),
    compare = id('benchCompare'),
    diagram = id('benchDiagram');
  let bench = null,
    generation = 0,
    lastDiagramState = '';
  let ownsFullscreen = false;
  const names = id('benchNames');
  let showNames = true;
  try {
    showNames = localStorage.getItem('relaylab.show3dNames') !== 'false';
  } catch {}
  function setNames() {
    host.classList.toggle('names-off', !showNames);
    names.setAttribute('aria-pressed', String(showNames));
  }
  setNames();
  // Terminal numbers can crowd small parts: let the class hide them.
  const portsBtn = id('benchPorts');
  const qualityBtn = document.createElement('button');
  qualityBtn.type = 'button';
  qualityBtn.hidden = true;
  qualityBtn.title = 'คุณภาพภาพ 3D';
  const credits = document.createElement('a');
  credits.href = './credits3d.html';
  credits.target = '_blank';
  credits.rel = 'noopener';
  credits.textContent = '3D credits';
  const layout = document.createElement('select');
  layout.id = 'benchLayout';
  layout.setAttribute('aria-label', '3D layout · การจัดวาง');
  // Motor Control opens as a control cabinet, Fundamentals Electrical as an installed room.
  const motor = document.body.dataset.subject === 'motor';
  if (motor) layout.add(new Option('Panel · ตู้จริง', 'panel'));
  else layout.add(new Option('Wall · ติดตั้งจริง', 'wall'));
  layout.add(new Option('Diagram · ตามแบบ', 'diagram'));
  const layoutKey = motor ? 'relaylab.motor3d.layout' : 'relaylab.fundamentals3d.layout';
  try {
    if (localStorage.getItem(layoutKey) === 'diagram') layout.value = 'diagram';
  } catch {}
  portsBtn.after(layout, qualityBtn, credits);
  let showPorts = true;
  try {
    showPorts = localStorage.getItem('relaylab.show3dPorts') !== 'false';
  } catch {}
  function setPorts() {
    host.classList.toggle('ports-off', !showPorts);
    portsBtn.setAttribute('aria-pressed', String(showPorts));
  }
  setPorts();
  portsBtn.onclick = () => {
    showPorts = !showPorts;
    setPorts();
    try {
      localStorage.setItem('relaylab.show3dPorts', String(showPorts));
    } catch {}
  };
  // Full view: the 3D bench takes the whole screen, controls float over it.
  const maxBtn = id('benchMax');
  function setMax(on) {
    dialog.classList.toggle('bench-max', on);
    maxBtn.setAttribute('aria-pressed', String(on));
    maxBtn.textContent = on ? '⤡ Exit full screen' : '⛶ Full screen';
    maxBtn.setAttribute('aria-label', on ? 'ออกจากเต็มจอ' : 'ขยาย 3D เต็มจอ');
    // Re-frame once the new size has been laid out.
    setTimeout(() => bench?.fit(), 120);
    if (on && !document.fullscreenElement && document.fullscreenEnabled) {
      document.documentElement
        .requestFullscreen()
        .then(() => {
          ownsFullscreen = true;
        })
        .catch(() => {});
    }
  }
  maxBtn.onclick = () => setMax(!dialog.classList.contains('bench-max'));
  names.onclick = () => {
    showNames = !showNames;
    setNames();
    try {
      localStorage.setItem('relaylab.show3dNames', String(showNames));
    } catch {}
  };
  const diagramBtn = id('benchDiagramBtn');
  function setCompare(on) {
    compare.hidden = !on;
    diagramBtn.setAttribute('aria-pressed', String(on));
    if (on) {
      lastDiagramState = '';
      updateDiagram();
    }
  }
  diagramBtn.onclick = () => setCompare(compare.hidden);
  id('benchCompareClose').onclick = () => setCompare(false);
  function updateDiagram() {
    if (compare.hidden) return;
    const { rt, running, paused } = read();
    const state = JSON.stringify([
      rt.frames,
      rt.powered,
      rt.manual,
      rt.motorStates,
      rt.faults,
      running,
      paused,
    ]);
    if (state === lastDiagramState) return;
    lastDiagramState = state;
    diagram.src =
      'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(exportSVG({ tight: true }));
  }
  function update() {
    if (!dialog.open) return;
    const { doc, rt, running, paused } = read();
    id('equipmentRun').textContent = running ? 'Pause' : paused ? 'Resume' : 'Start';
    id('equipmentRun').disabled = !!rt.faults.length || !doc.components.length;
    id('equipmentStop').disabled = !running && !paused;
    const state = id('equipmentState');
    state.dataset.state = rt.faults.length
      ? 'fault'
      : running
        ? 'running'
        : paused
          ? 'paused'
          : 'ready';
    state.textContent =
      textForm(rt.faults[0]?.message || rt.trips?.at(-1)?.message || '') ||
      (running ? 'Simulating' : paused ? 'Paused' : 'Ready');
    bench?.update();
    updateDiagram();
  }
  id('benchFit').onclick = () => bench?.fit();
  id('benchWire').onchange = (e) => bench?.trace(e.target.value);
  id('equipmentBtn').onclick = async () => {
    const request = ++generation;
    if (!document.fullscreenElement && document.fullscreenEnabled) {
      try {
        await document.documentElement.requestFullscreen();
        ownsFullscreen = true;
      } catch {} // Embedded and mobile browsers can still fill the viewport.
    }
    if (request !== generation) return;
    setCompare(false);
    lastDiagramState = '';
    id('benchProject').textContent = read().doc.name || '';
    host.textContent = 'กำลังเปิดวงจร 3D…';
    dialog.showModal();
    update();
    try {
      const { createBench, qualityFor, rememberQuality } =
        await import('./wiring-bench-76.js?v=78954ffd');
      if (request !== generation || !dialog.open) return;
      // "How it works" panel: opens beside the bench when a part with a card is selected.
      const panel = document.createElement('aside');
      panel.className = 'bench-guide';
      panel.hidden = true;
      panel.innerHTML =
        '<div class="bench-guide-head"><b></b><button type="button" aria-label="ปิดคำอธิบาย">×</button></div><div class="guide-body"></div>';
      panel.querySelector('button').onclick = () => {
        panel.hidden = true;
        panel.dataset.closed = panel.dataset.type || '';
      };
      options.onSelect = (c) => {
        const body = c ? guideBody(c.type) : '';
        if (!body || panel.dataset.closed === c.type) {
          panel.hidden = true;
          return;
        }
        panel.dataset.type = c.type;
        delete panel.dataset.closed;
        panel.querySelector('b').textContent = 'หลักการทำงาน · ' + guideTitle(c.type);
        panel.querySelector('.guide-body').innerHTML = body;
        panel.querySelector('.guide-body').scrollTop = 0;
        panel.hidden = false;
      };
      let quality = qualityFor(navigator);
      function openBench() {
        bench = createBench(host, { ...options, quality, layout: layout.value });
        qualityBtn.textContent = quality === 'high' ? 'Quality · High' : 'Quality · Low';
        qualityBtn.hidden = false;
        if (/[?&]debug\b/.test(location.search)) window.relaylabBench = bench;
        host.append(panel);
      }
      layout.onchange = () => {
        try {
          localStorage.setItem(layoutKey, layout.value);
        } catch {}
        const view = bench.view();
        bench.dispose();
        openBench();
        bench.restore({ ...bench.view(), selected: view.selected, traced: view.traced });
        wireList();
      };
      qualityBtn.onclick = () => {
        const view = bench.view();
        bench.dispose();
        quality = quality === 'high' ? 'low' : 'high';
        rememberQuality(quality);
        openBench();
        bench.restore(view);
      };
      openBench();
      function wireList() {
        const select = id('benchWire');
        select.replaceChildren(new Option('All wires', ''));
        for (const { w, description } of bench.connections)
          select.add(new Option(description, w.id));
        select.disabled = !bench.connections.length;
        select.value = bench.view().traced ?? '';
      }
      wireList();
      bench.update();
    } catch (error) {
      if (request === generation) host.textContent = 'เปิดฉาก 3D ไม่สำเร็จ · ' + error.message;
    }
  };
  id('equipmentClose').onclick = () => dialog.close();
  id('equipmentRun').onclick = () => {
    bench?.release();
    run();
  };
  id('equipmentStop').onclick = () => {
    bench?.release();
    stop();
  };
  dialog.onclose = () => {
    setMax(false);
    generation++;
    bench?.dispose();
    layout.onchange = null;
    qualityBtn.onclick = null;
    qualityBtn.hidden = true;
    bench = null;
    diagram.removeAttribute('src');
    if (ownsFullscreen && document.fullscreenElement === document.documentElement) {
      document.exitFullscreen().catch(() => {});
    }
    ownsFullscreen = false;
  };
  return update;
}
