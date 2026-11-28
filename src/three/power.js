import * as THREE from 'three';
import { C, solid, inkLine, addEdges, canvasTexture, makeCanvas } from './palette.js';
import { span, lerp, clamp, smoothstep, easeInOutCubic, easeOutCubic, rng } from '../lib/util.js';

const V3 = THREE.Vector3;
const v = (x, y, z) => new V3(x, y, z);

// ---------------------------------------------------------------------------------
// The power path, laid out on a floor as a diagram you can walk round: from the grid,
// through a transformer, switchgear and batteries, to a row of racks. Then the same
// path four times over, once for each tier of backup, with a part taken out each time
// to show what the tier is for. Last, what some AI halls build instead.
//
//   path A   always there
//   spares   an extra battery unit and an extra generator (Tier II and up)
//   path B   a whole second path (Tier III: standing by. Tier IV: live)
// ---------------------------------------------------------------------------------
const ZA = 0; // path A runs along this line
const ZB = -3.3; // path B
const X = { grid: -6.9, tx: -4.5, sw: -2.2, ups: 0, rack: 3.6 };
// when each phase starts: the path, Tiers I to IV, and the AI hall
const AT = [0, 0.15, 0.32, 0.49, 0.66, 0.84, 1.001];
const NAMES = ['path', 't1', 't2', 't3', 't4', 'ai'];
// what is taken out in each tier, part of the way through its phase
const FAULT = { 1: 'txA', 2: 'upsA', 3: 'txA', 4: 'swA' };

function rackTextures(seed) {
  const W = 96;
  const H = 320;
  const [cv, ctx] = makeCanvas(W, H);
  const [ev, etx] = makeCanvas(W, H);
  const rand = rng(seed);
  ctx.fillStyle = '#14171a';
  ctx.fillRect(0, 0, W, H);
  etx.fillStyle = '#000';
  etx.fillRect(0, 0, W, H);
  for (let k = 0; k < 22; k++) {
    const y = 12 + k * 13.6;
    ctx.fillStyle = k >= 9 && k <= 11 ? '#3a4651' : '#262b31';
    ctx.fillRect(8, y, W - 16, 10);
    for (let i = 0; i < 3; i++) {
      const color = rand() > 0.22 ? '#7dffb5' : '#ffd24a';
      for (const c of [ctx, etx]) {
        c.fillStyle = color;
        c.fillRect(13 + i * 6, y + 3, 3, 3);
      }
    }
  }
  ctx.strokeStyle = '#59626a';
  ctx.lineWidth = 3;
  ctx.strokeRect(1.5, 1.5, W - 3, H - 3);
  return [canvasTexture(cv), canvasTexture(ev)];
}

const hidden = new THREE.Matrix4().makeScale(0, 0, 0);

export function createPower() {
  const group = new THREE.Group();
  const edge = inkLine(0.5);
  const softEdge = inkLine(0.3);
  const m4 = new THREE.Matrix4();
  const _c = new THREE.Color();

  // every part gets its own materials, so one part at a time can be marked as out
  const parts = {};
  const part = (id, x, z) => {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    group.add(g);
    parts[id] = { g, mats: [], home: v(x, 0, z), show: 1, out: 0 };
    return parts[id];
  };
  const box = (p, w, h, d, x, y, z, hex, o = {}) => {
    const mat = solid(hex, { roughness: 0.6, metalness: o.metal ?? 0.1 });
    mat.userData.hex = hex;
    p.mats.push(mat);
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.castShadow = m.receiveShadow = true;
    if (o.edges !== false) addEdges(m, o.edge || edge);
    m.raycast = () => {};
    p.g.add(m);
    return m;
  };
  const cyl = (p, r, h, x, y, z, hex, top = r) => {
    const mat = solid(hex, { roughness: 0.5, metalness: 0.4 });
    mat.userData.hex = hex;
    p.mats.push(mat);
    const m = new THREE.Mesh(new THREE.CylinderGeometry(top, r, h, 14), mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.raycast = () => {};
    p.g.add(m);
    return m;
  };

  // the floor
  const floor = new THREE.Mesh(new THREE.BoxGeometry(15.6, 0.3, 11.6), solid(0xdfe4e3, { roughness: 0.95 }));
  floor.position.set(-0.6, -0.15, -1.65);
  floor.receiveShadow = true;
  addEdges(floor, softEdge);
  floor.raycast = () => {};
  group.add(floor);

  const transformer = (id, z) => {
    const p = part(id, X.tx, z);
    box(p, 1.9, 1.5, 1.4, 0, 0.75, 0, 0x3d444b, { metal: 0.2 });
    box(p, 1.6, 1.1, 0.5, 0, 0.6, 1.0, 0xaab3b9, { edge: softEdge, metal: 0.6 });
    for (const dx of [-0.5, 0, 0.5]) cyl(p, 0.09, 0.7, dx, 1.85, 0, 0xaab3b9);
    return p;
  };
  const switchgear = (id, z) => {
    const p = part(id, X.sw, z);
    for (let i = 0; i < 4; i++) box(p, 0.52, 1.5, 0.9, -0.82 + i * 0.55, 0.75, 0, 0xf4f6f5);
    return p;
  };
  const ups = (id, x, z, n = 2) => {
    const p = part(id, x, z);
    for (let i = 0; i < n; i++) box(p, 0.7, 1.35, 0.85, (i - (n - 1) / 2) * 0.76, 0.68, 0, 0xe3e8ea);
    // the battery cabinets beside it
    for (let i = 0; i < n; i++) box(p, 0.7, 1.1, 0.5, (i - (n - 1) / 2) * 0.76, 0.55, -0.72, 0x6f9bc8, { edge: softEdge });
    return p;
  };
  const generator = (id, x, z) => {
    const p = part(id, x, z);
    box(p, 2.3, 1.0, 0.95, 0, 0.5, 0, 0x6f7a82, { metal: 0.2 });
    cyl(p, 0.14, 0.9, 0.8, 1.45, 0, 0x8d969c);
    return p;
  };

  // ----- path A -----
  const grid = part('grid', X.grid, (ZA + ZB) / 2);
  {
    const pts = [];
    const top = v(0, 5.2, 0);
    for (const [dx, dz] of [[-0.5, -0.6], [0.5, -0.6], [-0.5, 0.6], [0.5, 0.6]]) pts.push(v(dx, 0, dz), top);
    pts.push(v(0, 4.1, -1.5), v(0, 4.1, 1.5), v(0, 2.9, -0.9), v(0, 2.9, 0.9));
    const l = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), inkLine(0.85));
    l.raycast = () => {};
    grid.g.add(l);
  }
  transformer('txA', ZA);
  switchgear('swA', ZA);
  ups('upsA', X.ups, ZA);
  generator('genA', X.sw, ZA + 2.3);
  // ----- the spares -----
  ups('upsS', X.ups + 1.5, ZA, 1);
  generator('genS', X.sw + 2.6, ZA + 2.3);
  // ----- path B -----
  transformer('txB', ZB);
  switchgear('swB', ZB);
  ups('upsB', X.ups, ZB);
  generator('genB', X.sw, ZB - 2.3);

  // ----- the racks both paths feed -----
  const ROWS = 2;
  const PER = 4;
  const [map, emissiveMap] = rackTextures(7);
  const rackFront = new THREE.MeshStandardMaterial({ map, emissiveMap, emissive: 0xffffff, emissiveIntensity: 1.6, roughness: 0.6 });
  const rackSide = solid(0x23282e, { roughness: 0.7, metalness: 0.2 });
  const racks = new THREE.InstancedMesh(new THREE.BoxGeometry(0.9, 2.0, 0.62), [rackSide, rackFront, rackSide, rackSide, rackSide, rackSide], ROWS * PER);
  racks.castShadow = racks.receiveShadow = true;
  racks.raycast = () => {};
  racks.frustumCulled = false;
  group.add(racks);
  const rackAt = (r, i) => v(X.rack + r * 1.45, 1.0, (ZA + ZB) / 2 - 1.02 + i * 0.68);

  // ----- the wires: drawn on the floor, with beads of light where power is flowing -----
  const wireMat = inkLine(0.55);
  const wires = [];
  const wire = (id, pts) => {
    const segs = [];
    for (let i = 0; i < pts.length - 1; i++) segs.push(pts[i], pts[i + 1]);
    const l = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(segs), wireMat);
    l.raycast = () => {};
    group.add(l);
    const lens = pts.slice(1).map((p, i) => p.distanceTo(pts[i]));
    const w = { id, pts, lens, total: lens.reduce((a, b) => a + b, 0), line: l, live: 0, show: 1 };
    wires.push(w);
    return w;
  };
  const Y = 0.06;
  const mid = (ZA + ZB) / 2;
  const W = {
    a1: wire('a1', [v(X.grid, Y, mid), v(X.grid + 1.4, Y, mid), v(X.grid + 1.4, Y, ZA), v(X.tx, Y, ZA)]),
    a2: wire('a2', [v(X.tx, Y, ZA), v(X.sw, Y, ZA)]),
    a3: wire('a3', [v(X.sw, Y, ZA), v(X.ups, Y, ZA)]),
    a4: wire('a4', [v(X.ups, Y, ZA), v(X.rack, Y, ZA), v(X.rack, Y, mid + 1.4)]),
    ag: wire('ag', [v(X.sw, Y, ZA + 2.3), v(X.sw, Y, ZA)]),
    as: wire('as', [v(X.ups + 1.5, Y, ZA + 0.7), v(X.ups + 1.5, Y, ZA)]),
    b1: wire('b1', [v(X.grid, Y, mid), v(X.grid + 1.4, Y, mid), v(X.grid + 1.4, Y, ZB), v(X.tx, Y, ZB)]),
    b2: wire('b2', [v(X.tx, Y, ZB), v(X.sw, Y, ZB)]),
    b3: wire('b3', [v(X.sw, Y, ZB), v(X.ups, Y, ZB)]),
    b4: wire('b4', [v(X.ups, Y, ZB), v(X.rack, Y, ZB), v(X.rack, Y, mid - 1.4)]),
    bg: wire('bg', [v(X.sw, Y, ZB - 2.3), v(X.sw, Y, ZB)]),
  };
  const BEADS = 90;
  const beads = new THREE.InstancedMesh(new THREE.SphereGeometry(0.11, 10, 8), new THREE.MeshBasicMaterial({ color: C.yellow }), BEADS);
  beads.raycast = () => {};
  beads.frustumCulled = false;
  group.add(beads);

  // ---------- state ----------
  const readout = { phase: 'path' };
  const view = { u: 0, tier: 0, fault: 0, lit: 1 };

  function set(mode, u) {
    view.u = u;
    let tier = 0;
    while (tier < 5 && u >= AT[tier + 1]) tier++;
    const w = span(u, AT[tier], AT[tier + 1]);
    const fault = FAULT[tier] ? smoothstep(0.4, 0.46, w) * (1 - smoothstep(0.88, 0.94, w)) : 0;
    view.tier = tier;
    view.fault = fault;
    // what stands on the floor in this phase: 0 gone, 1 there
    const from = (t, t2) => smoothstep(AT[t], AT[t] + 0.035, u) * (1 - smoothstep(AT[t2], AT[t2] + 0.035, u));
    const spare = from(2, 5);
    const second = from(3, 5);
    const gens = 1 - smoothstep(AT[5], AT[5] + 0.035, u);
    const show = { grid: 1, txA: 1, swA: 1, upsA: 1, genA: gens, upsS: spare, genS: spare * gens, txB: second, swB: second, upsB: second, genB: second * gens };
    for (const [id, p] of Object.entries(parts)) {
      const s = show[id];
      p.show = s;
      p.g.visible = s > 0.001;
      p.g.position.y = (1 - easeOutCubic(s)) * 2.4;
      p.out = FAULT[tier] === id ? fault : 0;
      for (const m of p.mats) m.color.setHex(m.userData.hex).lerp(_c.setHex(C.bad), p.out * 0.82);
    }
    // where power is flowing
    const aUp = 1 - (tier === 1 || tier === 3 ? fault : 0); // from the grid to switchgear A
    const aSw = tier === 4 ? 1 - fault : aUp; // through switchgear A and on
    const bLive = tier === 4 ? 1 : tier === 3 ? fault : 0;
    const live = { a1: aUp, a2: aUp, a3: aSw, a4: aSw, ag: 0, as: tier === 2 ? fault : 0, b1: bLive, b2: bLive, b3: bLive, b4: bLive, bg: 0 };
    const seen = { a1: 1, a2: 1, a3: 1, a4: 1, ag: gens, as: spare, b1: second, b2: second, b3: second, b4: second, bg: second * gens };
    for (const wr of wires) {
      wr.live = live[wr.id];
      wr.line.visible = seen[wr.id] > 0.5;
    }
    // the racks: dark when nothing reaches them. An AI hall spends the saving on a second row.
    view.lit = clamp(Math.max(aSw, bLive));
    rackFront.emissiveIntensity = 0.1 + 1.7 * view.lit;
    const more = smoothstep(AT[5] + 0.04, AT[5] + 0.1, u);
    for (let r = 0; r < ROWS; r++) {
      for (let i = 0; i < PER; i++) {
        const e = r ? clamp(more * PER - i) : 1;
        const p = rackAt(r, i);
        if (e <= 0) racks.setMatrixAt(r * PER + i, hidden);
        else racks.setMatrixAt(r * PER + i, m4.makeTranslation(p.x, p.y + (1 - easeOutCubic(e)) * 2.5, p.z));
      }
    }
    racks.instanceMatrix.needsUpdate = true;
    readout.phase = NAMES[tier] + (fault > 0.5 ? 'f' : '');
  }

  // ---------- where the camera stands ----------
  const VIEW = {
    a: { tx: -1.0, ty: 0.7, tz: -0.9, yaw: 0.78, pitch: 0.5, dist: 39, side: 0.03 },
    b: { tx: -1.0, ty: 0.7, tz: -1.6, yaw: 0.86, pitch: 0.56, dist: 42, side: 0.03 },
    c: { tx: -0.4, ty: 0.7, tz: -1.4, yaw: 0.7, pitch: 0.52, dist: 40, side: 0.03 },
  };
  const KEYS = [[0, 'a'], [AT[2], 'a'], [AT[3] + 0.04, 'b'], [AT[5], 'b'], [AT[5] + 0.08, 'c'], [1, 'c']];
  function pose(mode, u, out, narrow = false) {
    let i = 0;
    while (i < KEYS.length - 2 && u > KEYS[i + 1][0]) i++;
    const a = VIEW[KEYS[i][1]];
    const b = VIEW[KEYS[i + 1][1]];
    const k = easeInOutCubic(span(u, KEYS[i][0], KEYS[i + 1][0]));
    for (const key of ['tx', 'ty', 'tz', 'yaw', 'pitch', 'dist']) out[key] = lerp(a[key], b[key], k);
    if (!narrow) {
      const shift = lerp(a.side, b.side, k) * out.dist;
      out.tx -= Math.cos(out.yaw) * shift;
      out.tz += Math.sin(out.yaw) * shift;
    }
    out.fov = 20;
    return out;
  }

  // ---------- labels ----------
  const T = (id, text, p, dir, from, to) => ({ id, text, at: v(p[0], p[1], p[2]), dir, from, to });
  const TAGS = [
    T('grid', 'The grid', [X.grid, 5.4, mid], 'n', 0.02, AT[1]),
    T('tx', 'Transformer', [X.tx, 2.4, ZA], 'n', 0.04, AT[1]),
    T('sw', 'Switchgear', [X.sw, 1.7, ZA], 'n', 0.06, AT[1]),
    T('ups', 'Batteries', [X.ups, 1.6, ZA - 0.6], 'n', 0.08, AT[1]),
    T('gen', 'Generator', [X.sw, 1.3, ZA + 2.3], 'e', 0.1, AT[1]),
    T('rack', 'Racks', [X.rack, 2.3, mid], 'n', 0.1, AT[1]),
    T('f1', 'Out for repair', [X.tx, 2.4, ZA], 'n', AT[1] + 0.07, AT[2] - 0.012),
    T('s1', 'A spare battery unit', [X.ups + 1.5, 1.6, ZA], 'n', AT[2] + 0.03, AT[3]),
    T('s2', 'A spare generator', [X.sw + 2.6, 1.3, ZA + 2.3], 'e', AT[2] + 0.03, AT[3]),
    T('f2', 'Failed', [X.ups, 1.6, ZA - 0.6], 'n', AT[2] + 0.07, AT[3] - 0.012),
    T('b', 'A second path', [X.sw, 1.7, ZB], 'n', AT[3] + 0.03, AT[5]),
    T('f3', 'Out for repair', [X.tx, 2.4, ZA], 'n', AT[3] + 0.07, AT[4] - 0.012),
    T('f4', 'Failed', [X.sw, 1.7, ZA], 'n', AT[4] + 0.075, AT[5] - 0.012),
    T('ai1', 'No generators', [X.sw, 0.4, ZA + 2.3], 'n', AT[5] + 0.05, 1.01),
    T('ai2', 'One feed', [X.tx, 2.4, ZA], 'n', AT[5] + 0.05, 1.01),
    T('ai3', 'More racks instead', [X.rack + 1.45, 2.3, mid], 'n', AT[5] + 0.1, 1.01),
  ];

  set('tiers', 0);

  const _p = new V3();
  return {
    group,
    groundY: -0.3,
    readout,
    set,
    pose,
    night: () => 0,
    tagsAt: (mode, u) => TAGS.filter((t) => u >= t.from && u < t.to),
    update(time) {
      let n = 0;
      for (const w of wires) {
        if (w.live < 0.5 || !w.line.visible) continue;
        const count = Math.max(2, Math.round(w.total / 0.8));
        for (let i = 0; i < count && n < BEADS; i++) {
          let d = (((time * 2.6 + (i * w.total) / count) % w.total) + w.total) % w.total;
          let s = 0;
          while (s < w.lens.length - 1 && d > w.lens[s]) d -= w.lens[s++];
          _p.copy(w.pts[s]).lerp(w.pts[s + 1], d / w.lens[s]);
          beads.setMatrixAt(n++, m4.makeTranslation(_p.x, 0.16, _p.z));
        }
      }
      for (let i = n; i < BEADS; i++) beads.setMatrixAt(i, hidden);
      beads.instanceMatrix.needsUpdate = true;
    },
  };
}
