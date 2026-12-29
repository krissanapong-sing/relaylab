// The vendored three.js OrbitControls puts a keydown listener on the document and never takes it
// away, so every closed 3D view stayed in memory (about 3 MB each on the electrical pages, enough
// to make an iPad reload the page during a lesson). dispose() here removes it as well.
import { OrbitControls } from './vendor/OrbitControls.js';

export function orbitControls(camera, surface) {
  const added = [],
    add = document.addEventListener;
  document.addEventListener = (...args) => {
    added.push(args);
    add.apply(document, args);
  };
  let controls;
  try {
    controls = new OrbitControls(camera, surface);
  } finally {
    delete document.addEventListener;
  }
  const dispose = controls.dispose;
  controls.dispose = () => {
    dispose.call(controls);
    for (const args of added) document.removeEventListener(...args);
  };
  return controls;
}
