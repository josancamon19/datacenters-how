import * as THREE from 'three';
import { C, solid, inkLine, addEdges, canvasTexture, makeCanvas, FONT_DISPLAY, FONT_LABEL } from './palette.js';
import { span, lerp, clamp, smoothstep, easeInOutCubic, easeOutCubic } from '../lib/util.js';

const V3 = THREE.Vector3;
const v = (x, y, z) => new V3(x, y, z);

// ---------------------------------------------------------------------------------
// A calendar laid on the floor. Everything a campus needs is ordered on the same day,
// at the end of 2026, and each thing stands at the date it would arrive. Scrolling
// moves today's line along the floor: what it has passed is on site, what it has not
// is still a pale outline. The building itself is one of the rows, for comparison.
//
// The waits are the middle of the ranges quoted in 2026 (see the step's sources).
// ---------------------------------------------------------------------------------
export const ITEMS = [
  { id: 'cells', name: 'Fuel cells', months: 3, say: 'Fuel cells come first: as little as 90 days.' },
  { id: 'chillers', name: 'Chillers', months: 15, say: 'The chillers: 12 to 18 months.' },
  { id: 'gens', name: 'Backup generators', months: 18, say: 'Backup generators: 70 to 90 weeks.' },
  { id: 'building', name: 'The building itself', months: 21, say: 'The building could be finished by now: 18 to 24 months.', own: true },
  { id: 'switchgear', name: 'Switchgear', months: 21, say: 'Switchgear: one to two years. Before the pandemic it took about 24 weeks.' },
  { id: 'engines', name: 'Gas engines', months: 23, say: 'Gas engines: up to two years.' },
  { id: 'aero', name: 'Jet-derived turbines', months: 40, say: 'Jet-derived gas turbines: about 40 months.' },
  { id: 'transformer', name: 'The largest transformers', months: 48, say: 'The largest transformers: up to four years.' },
  { id: 'turbine', name: 'Large gas turbines', months: 62, say: 'A large gas turbine: over five years.' },
];
const SPAN = 70; // months shown
const MONTH = 0.16; // floor units to a month
const X0 = -3.6; // where the day of the order is
const PITCH = 0.98; // lane to lane
const Z0 = -((ITEMS.length - 1) * PITCH) / 2;
const xAt = (m) => X0 + m * MONTH;
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
/** Month 0 is December 2026. */
const dateAt = (m) => {
  const k = 11 + Math.floor(m);
  return `${MONTHS[k % 12]} ${2026 + Math.floor(k / 12)}`;
};

function floorTexture(w, d) {
  // years ruled across the floor, with the year written at the near edge
  const S = 64;
  const [cv, ctx] = makeCanvas(Math.round(w * S), Math.round(d * S));
  ctx.fillStyle = '#e4e8e7';
  ctx.fillRect(0, 0, cv.width, cv.height);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  for (let y = 2027; y <= 2032; y++) {
    const x = ((y - 2027) * 12 + 1) * MONTH * S;
    ctx.fillStyle = 'rgba(20,23,26,0.34)';
    ctx.fillRect(x, 0, 2, cv.height);
    ctx.fillStyle = '#14171a';
    ctx.font = `700 52px ${FONT_DISPLAY}`;
    ctx.fillText(String(y), x + 8, cv.height - 14);
  }
  return canvasTexture(cv);
}

function nameTexture(name) {
  const [cv, ctx] = makeCanvas(640, 112);
  ctx.clearRect(0, 0, 640, 112);
  ctx.fillStyle = '#14171a';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  ctx.font = `600 58px ${FONT_LABEL}`;
  ctx.fillText(name, 626, 58);
  return canvasTexture(cv);
}

export function createWaits() {
  const group = new THREE.Group();
  const edge = inkLine(0.5);
  const softEdge = inkLine(0.3);

  const depth = ITEMS.length * PITCH + 1.5;
  const width = SPAN * MONTH;
  // the board everything stands on, and the calendar ruled on it
  const board = new THREE.Mesh(new THREE.BoxGeometry(width + 5.2, 0.3, depth + 0.5), solid(0xd3d9d8, { roughness: 0.95 }));
  board.position.set(X0 + width / 2 - 2.0, -0.16, 0.35);
  board.receiveShadow = true;
  addEdges(board, softEdge);
  board.raycast = () => {};
  group.add(board);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(width, depth), new THREE.MeshStandardMaterial({ map: floorTexture(width, depth), roughness: 0.95 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(X0 + width / 2, 0.002, 0.35);
  floor.receiveShadow = true;
  floor.raycast = () => {};
  group.add(floor);

  const flat = (w, d, x, y, z, material) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), material);
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, y, z);
    m.raycast = () => {};
    group.add(m);
    return m;
  };

  // ---------- one row for each thing ordered ----------
  const part = (it, w, h, d, x, y, z, hex, o = {}) => {
    const mat = solid(hex, { roughness: 0.6, metalness: o.metal ?? 0.1, transparent: true });
    it.mats.push(mat);
    const geo = o.cyl ? new THREE.CylinderGeometry(w, w, h, 14) : new THREE.BoxGeometry(w, h, d);
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (o.lie) m.rotation.z = Math.PI / 2;
    m.castShadow = true;
    m.receiveShadow = true;
    if (!o.cyl) addEdges(m, softEdge);
    m.raycast = () => {};
    it.g.add(m);
    return m;
  };
  const MODELS = {
    cells(it) {
      for (let i = 0; i < 3; i++) part(it, 0.24, 0.62, 0.5, -0.27 + i * 0.27, 0.31, 0, 0xf4f6f5);
    },
    chillers(it) {
      part(it, 0.95, 0.4, 0.5, 0, 0.2, 0, 0xb4bcc1);
      for (let i = 0; i < 3; i++) part(it, 0.13, 0.04, 0, -0.3 + i * 0.3, 0.42, 0, 0x3d454c, { cyl: true });
    },
    gens(it) {
      part(it, 0.95, 0.46, 0.42, 0, 0.23, 0, 0x6f7a82, { metal: 0.2 });
      part(it, 0.06, 0.42, 0, 0.32, 0.66, 0, 0x8d969c, { cyl: true });
    },
    building(it) {
      part(it, 1.3, 0.42, 0.78, 0, 0.21, 0, 0xf4f6f5);
      part(it, 1.36, 0.06, 0.84, 0, 0.45, 0, 0xdfe4e5);
    },
    switchgear(it) {
      for (let i = 0; i < 3; i++) part(it, 0.26, 0.72, 0.42, -0.28 + i * 0.28, 0.36, 0, 0xf4f6f5);
    },
    engines(it) {
      part(it, 0.9, 0.5, 0.46, 0, 0.25, 0, 0xf4f6f5);
      part(it, 0.34, 0.6, 0.5, -0.56, 0.3, 0, 0xaab3b9, { metal: 0.5 });
      part(it, 0.09, 0.8, 0, 0.3, 0.9, 0, 0x8d969c, { cyl: true });
    },
    aero(it) {
      part(it, 0.2, 0.9, 0, 0, 0.36, 0, 0xaab3b9, { cyl: true, lie: true, metal: 0.6 });
      part(it, 0.34, 0.56, 0.5, -0.6, 0.28, 0, 0xf4f6f5);
      part(it, 0.1, 0.9, 0, 0.52, 0.6, 0, 0x8d969c, { cyl: true });
      part(it, 1.1, 0.1, 0.5, 0, 0.05, 0, 0x4d565f);
    },
    transformer(it) {
      part(it, 0.66, 0.62, 0.52, 0, 0.31, 0, 0x3d444b, { metal: 0.2 });
      part(it, 0.56, 0.46, 0.2, 0, 0.25, 0.37, 0xaab3b9, { metal: 0.6 });
      for (const dx of [-0.2, 0, 0.2]) part(it, 0.04, 0.3, 0, dx, 0.77, 0, 0xaab3b9, { cyl: true });
    },
    turbine(it) {
      part(it, 0.3, 1.3, 0, 0, 0.42, 0, 0xaab3b9, { cyl: true, lie: true, metal: 0.6 });
      part(it, 0.5, 0.6, 0.6, -0.86, 0.3, 0, 0xf4f6f5);
      part(it, 0.16, 1.5, 0, 0.86, 0.75, 0, 0x8d969c, { cyl: true });
      part(it, 1.9, 0.1, 0.62, 0, 0.05, 0, 0x4d565f);
    },
  };
  const trackMat = new THREE.MeshBasicMaterial({ color: 0x14171a, transparent: true, opacity: 0.1, depthWrite: false });
  const items = ITEMS.map((def, i) => {
    const z = Z0 + i * PITCH;
    const it = { ...def, z, mats: [], g: new THREE.Group() };
    // its name, written on the floor before the day of the order
    flat(3.6, 0.63, X0 - 1.95, 0.004, z, new THREE.MeshBasicMaterial({ map: nameTexture(def.name), transparent: true, depthWrite: false }));
    // the wait: a pale track its whole length, and a bar that fills as time passes
    flat(def.months * MONTH, 0.2, xAt(def.months / 2), 0.006, z, trackMat);
    it.bar = flat(def.months * MONTH, 0.2, xAt(def.months / 2), 0.008, z, new THREE.MeshBasicMaterial({ color: def.own ? 0x57606a : C.yellow }));
    it.g.position.set(xAt(def.months) + (def.id === 'turbine' ? 0.2 : 0.75), 0, z);
    group.add(it.g);
    MODELS[def.id](it);
    return it;
  });

  // today's line
  const now = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.5, depth - 0.3), new THREE.MeshBasicMaterial({ color: C.bad, transparent: true, opacity: 0.55, depthWrite: false }));
  now.raycast = () => {};
  group.add(now);

  const readout = { phase: 'start', date: dateAt(0), say: '', count: 0 };
  const view = { month: 0 };

  function set(mode, u) {
    const m = clamp((u - 0.05) / 0.87) * 64;
    view.month = m;
    now.position.set(xAt(m), 0.25, 0.2);
    let last = null;
    let count = 0;
    for (const it of items) {
      const got = smoothstep(it.months - 0.4, it.months + 0.6, m);
      const k = clamp(m / it.months);
      it.bar.scale.x = Math.max(0.001, k);
      it.bar.position.x = xAt((it.months * k) / 2);
      for (const mat of it.mats) {
        mat.opacity = lerp(0.2, 1, got);
        mat.depthWrite = got > 0.5;
      }
      it.g.traverse((o) => o.isMesh && (o.castShadow = got > 0.5));
      // it lands with a small hop
      it.g.position.y = Math.sin(Math.PI * clamp((m - it.months) / 1.6)) * 0.22;
      if (m >= it.months) {
        count++;
        last = it;
      }
    }
    readout.count = count;
    readout.date = dateAt(m);
    readout.say = last ? last.say : 'Nothing has arrived yet.';
    readout.phase = u < 0.05 ? 'start' : count === items.length ? 'end' : 'go';
  }

  const VIEW = {
    a: { tx: X0 + width / 2 - 1.7, ty: 0.3, tz: 0.4, yaw: 0.2, pitch: 0.72, dist: 52 },
    b: { tx: X0 + width / 2 - 1.5, ty: 0.3, tz: 0.4, yaw: 0.32, pitch: 0.66, dist: 51 },
  };
  function pose(mode, u, out, narrow = false) {
    const k = easeInOutCubic(u);
    for (const key of ['tx', 'ty', 'tz', 'yaw', 'pitch', 'dist']) out[key] = lerp(VIEW.a[key], VIEW.b[key], k);
    if (!narrow) {
      const shift = 0.03 * out.dist;
      out.tx -= Math.cos(out.yaw) * shift;
      out.tz += Math.sin(out.yaw) * shift;
    }
    out.fov = 20;
    return out;
  }

  const today = { id: 'now', at: v(0, 1.6, 0), dir: 'n', text: '' };
  const order = { id: 'order', at: v(X0, 0.1, Z0 - 0.9), dir: 'n', text: 'All ordered on the same day' };

  set('waits', 0);

  return {
    group,
    groundY: -0.31,
    readout,
    set,
    pose,
    night: () => 0,
    tagsAt(mode, u) {
      today.at.set(xAt(view.month), 0.6, 0.2 - (depth - 0.3) / 2);
      today.text = u < 0.05 ? 'Today' : readout.date;
      return u < 0.12 ? [today, order] : [today];
    },
    update() {},
  };
}
