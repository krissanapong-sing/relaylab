import * as T from './vendor/three.module.min.js';
import { RoomEnvironment } from './vendor/RoomEnvironment.js';
export const steel = 0xbfcdd4,
  dark = 0x253747,
  blue = 0x0068cf,
  brass = 0xd49749,
  rubber = 0x17232c,
  white = 0xe8eef1;
export const chrome = 0xe9f1f8,
  bowl = 0x91d5ec;
export const V = (x, y, z) => new T.Vector3(x, y, z);

// One cache per open board, including materials currently switched off.
export function createKit(quality = 'low') {
  const high = quality === 'high';
  const resources = new Set(),
    cache = new Map();
  function own(resource) {
    resources.add(resource);
    return resource;
  }
  function shared(id, make) {
    if (!cache.has(id)) cache.set(id, own(make()));
    return cache.get(id);
  }

  // Deterministic fine grain, shared by all machined surfaces.
  function grain(normal) {
    return shared(normal ? 'normal' : 'roughness', () => {
      const data = new Uint8Array(128 * 128 * 4);
      let seed = 37;
      for (let i = 0; i < data.length; i += 4) {
        seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
        const n = seed >>> 24;
        data.set(
          normal
            ? [128 + (n % 9) - 4, 128 + (n % 17) - 8, 255, 255]
            : [255, 218 + (n % 38), 255, 255],
          i,
        );
      }
      const map = new T.DataTexture(data, 128, 128);
      map.repeat.set(8, 1);
      map.wrapS = map.wrapT = T.RepeatWrapping;
      map.magFilter = T.LinearFilter;
      map.minFilter = T.LinearMipmapLinearFilter;
      map.generateMipmaps = map.needsUpdate = true;
      return map;
    });
  }
  function paint(color, lit = false, finish = '') {
    return shared((lit ? 'light' : 'paint') + finish + color, () => {
      if (lit) return new T.MeshBasicMaterial({ color, toneMapped: false });
      const metal = color === steel || color === brass || color === chrome;
      const roughness =
        finish === 'pu'
          ? 0.23
          : color === chrome
            ? 0.14
            : color === rubber
              ? 0.79
              : color === blue
                ? 0.29
                : metal
                  ? 0.44
                  : 0.39;
      const mat = new T.MeshStandardMaterial({
        color,
        roughness,
        metalness: metal ? (color === steel ? 0.66 : 0.94) : 0,
      });
      if (color === bowl)
        Object.assign(mat, {
          transparent: true,
          opacity: 0.36,
          depthWrite: false,
          roughness: 0.16,
        });
      if (metal && color !== chrome) {
        mat.roughnessMap = grain(false);
        if (high) mat.normalMap = grain(true);
      }
      return mat;
    });
  }
  function mesh(parent, geo, color, x, y, z) {
    const m = new T.Mesh(geo, paint(color));
    parent.add(m);
    m.position.set(x, y, z);
    return m;
  }
  function box(parent, color, x, y, z, w, h, d) {
    const m = mesh(
      parent,
      Math.min(w, h, d) >= (high ? 5 : 14)
        ? shared('bevel:' + [w, h, d], () => chamfer(w, h, d))
        : shared('box', () => new T.BoxGeometry()),
      color,
      x,
      y,
      z,
    );
    m.scale.set(w, h, d);
    return m;
  }
  function round(parent, color, x, y, z, r, length, axis = 'z', segments = 12) {
    if (segments > 8) segments = high ? segments * 2 : Math.min(segments, 10);
    const m = mesh(
      parent,
      shared('round' + segments, () => new T.CylinderGeometry(1, 1, 1, segments)),
      color,
      x,
      y,
      z,
    );
    m.scale.set(r, length, r);
    if (axis === 'z') m.rotation.x = Math.PI / 2;
    if (axis === 'x') m.rotation.z = Math.PI / 2;
    return m;
  }
  function label(parent, value, x, y, z) {
    if (!value) return;
    const width = Math.min(184, Math.max(48, 18 + value.length * 10));
    const material = shared('tag:' + value, () => {
      let map = null;
      if (typeof document !== 'undefined') {
        const canvas = document.createElement('canvas');
        canvas.width = Math.min(512, width * 4);
        canvas.height = 96;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#102f43';
        ctx.fillRect(0, 0, canvas.width, 96);
        ctx.fillStyle = '#ffffff';
        ctx.font = '600 60px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(value, canvas.width / 2, 50, canvas.width - 24);
        map = own(new T.CanvasTexture(canvas));
        map.colorSpace = T.SRGBColorSpace;
      }
      return new T.SpriteMaterial({ map, depthTest: false, depthWrite: false, toneMapped: false });
    });
    const sprite = new T.Sprite(material);
    own(sprite.geometry);
    sprite.position.set(x, y, z);
    sprite.scale.set(width, 24, 1);
    sprite.renderOrder = 5;
    parent.add(sprite);
    return sprite;
  }
  return {
    high,
    own,
    paint,
    box,
    round,
    label,
    mesh,
    dispose() {
      for (const r of resources) r.dispose();
      resources.clear();
      cache.clear();
    },
  };
}

// Six flat faces, twelve mitred edges and eight corner triangles.
// Keep unit bounds so existing animation code can still change mesh.scale.
function chamfer(w, h, d) {
  const verts = [],
    uv = [],
    indices = [],
    size = [w, h, d],
    cut = Math.min(2.2, Math.min(...size) * 0.18);
  for (let corner = 0; corner < 8; corner++) {
    for (let axis = 0; axis < 3; axis++) {
      const xyz = size.map(
        (n, i) => ((corner >> i) & 1 ? 1 : -1) * (0.5 - (axis === i ? 0 : cut / n)),
      );
      verts.push(...xyz);
      uv.push(xyz[(axis + 1) % 3] + 0.5, xyz[(axis + 2) % 3] + 0.5);
    }
  }
  const point = (i) => new T.Vector3().fromArray(verts, i * 3);
  function face(a, b, c, e) {
    const v = point(a);
    if (point(b).sub(v).cross(point(c).sub(v)).dot(v) < 0) indices.push(c, b, a);
    else indices.push(a, b, c);
    if (e !== undefined) face(a, c, e);
  }
  for (let i = 0; i < 8; i++) {
    face(3 * i, 3 * i + 1, 3 * i + 2);
    for (let a = 0; a < 3; a++) {
      const b = (a + 1) % 3,
        c = (a + 2) % 3;
      if (!(i & (1 << a))) {
        const j = i | (1 << a);
        face(i * 3 + b, i * 3 + c, j * 3 + c, j * 3 + b);
      }
      if (!(i & ((1 << b) | (1 << c))))
        face(
          i * 3 + a,
          (i | (1 << b)) * 3 + a,
          (i | (1 << b) | (1 << c)) * 3 + a,
          (i | (1 << c)) * 3 + a,
        );
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(verts, 3));
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  g.setIndex(indices);
  const flat = g.toNonIndexed();
  flat.computeVertexNormals();
  return flat;
}

export function studio(scene, renderer) {
  const room = new RoomEnvironment(renderer);
  const pmrem = new T.PMREMGenerator(renderer);
  try {
    const target = pmrem.fromScene(room, 0.04);
    scene.environment = target.texture;
    return target;
  } finally {
    room.dispose();
    pmrem.dispose();
  }
}

const preference = 'relaylab.3d.quality';
export function qualityFor(device, storage) {
  try {
    const saved = (storage ?? localStorage).getItem(preference);
    if (saved === 'low' || saved === 'high') return saved;
  } catch {
    /* Storage can be disabled. */
  }
  return /iPad/.test(device.userAgent) || (/Mac/.test(device.platform) && device.maxTouchPoints > 1)
    ? 'low'
    : 'high';
}
export function rememberQuality(value) {
  try {
    localStorage.setItem(preference, value);
  } catch {
    /* Keep the session control usable. */
  }
}
// A shared, soft contact shadow under the tank and feet, without a shadow pass.
export function contactShadows(kit) {
  const size = 64,
    data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const distance = Math.hypot(x - 31.5, y - 31.5) / 32;
      data[(y * size + x) * 4 + 3] = Math.round(185 * Math.max(0, 1 - distance * distance) ** 3);
    }
  const texture = kit.own(new T.DataTexture(data, size, size));
  texture.magFilter = T.LinearFilter;
  texture.needsUpdate = true;
  const material = kit.own(
    new T.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false }),
  );
  const plane = kit.own(new T.PlaneGeometry());
  return function shadow(parent, x, w, d, y = 0, z = 0, vertical = false) {
    const mesh = new T.Mesh(plane, material);
    if (!vertical) mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(x, y, z);
    mesh.scale.set(w, d, 1);
    parent.add(mesh);
  };
}

export function stage(scene, k, span) {
  scene.background = new T.Color(0x101925);
  scene.fog = new T.Fog(scene.background, span * 2, span * 4);
  const key = new T.DirectionalLight(0xfff3df, 1.85);
  key.position.set(-6, 10, 8);
  const rim = new T.DirectionalLight(0xc4deff, 0.85);
  rim.position.set(7, 3, 2);
  scene.add(key, rim);
  const floor = k.box(scene, 0x172432, 0, -6, 0, span * 16, 10, span * 16);
  floor.material.envMapIntensity = 0.26;
  floor.material.roughness = 0.82;
  const grid = new T.GridHelper(12000, 120, 0x52667c, 0x52667c);
  k.own(grid.geometry);
  k.own(grid.material);
  grid.material.transparent = true;
  grid.material.opacity = 0.36;
  scene.add(grid);
  return floor;
}
