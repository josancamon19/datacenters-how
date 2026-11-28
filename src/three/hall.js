import * as THREE from 'three';
import { C, solid, inkLine, addEdges, canvasTexture, makeCanvas } from './palette.js';
import { span, lerp, clamp, smoothstep, easeInOutCubic, easeOutCubic, rng } from '../lib/util.js';

const V3 = THREE.Vector3;
const v = (x, y, z) => new V3(x, y, z);

// ---------------------------------------------------------------------------------
// Inside one hall, at the scale of a person: an aisle with racks either side, and
// overhead the three things every rack is joined to. Two steps happen here.
//
//   fit   one rack is rolled down the aisle into the last gap in its row, and joined
//         to power, coolant and the network, one after another
//   on    the lights go off and the hall is tested: every rack under load, the ones
//         that fail swapped, and then it is live
// ---------------------------------------------------------------------------------
const RACK = { w: 1.5, h: 5.0, d: 2.4 };
const PER_ROW = 18;
const AISLE = 3.6;
const PITCH = RACK.w + 0.06;
const GAP = 4; // which place in the right-hand row is empty at first
const FIBER = 0x8d7cf5;
const zOf = (i) => 4 - i * PITCH;
const XR = AISLE / 2 + RACK.d / 2; // centre line of a row

function rackTextures(seed) {
  // the front of one rack, and the lights on it
  const W = 192;
  const H = 640;
  const [cv, ctx] = makeCanvas(W, H);
  const [ev, etx] = makeCanvas(W, H);
  const rand = rng(seed);
  ctx.fillStyle = '#14171a';
  ctx.fillRect(0, 0, W, H);
  etx.fillStyle = '#000';
  etx.fillRect(0, 0, W, H);
  for (let k = 0; k < 24; k++) {
    const y = 18 + k * 25;
    const kind = k < 2 || k > 21 ? 'power' : k >= 10 && k <= 12 ? 'switch' : 'compute';
    ctx.fillStyle = kind === 'switch' ? '#3a4651' : kind === 'power' ? '#4a4034' : '#262b31';
    ctx.fillRect(14, y, W - 28, 20);
    ctx.fillStyle = 'rgba(0,0,0,0.4)';
    for (let x = 44; x < W - 44; x += 7) ctx.fillRect(x, y + 6, 4, 8);
    const n = kind === 'switch' ? 12 : 3;
    for (let i = 0; i < n; i++) {
      const x = kind === 'switch' ? 30 + i * 11 : 22 + i * 6;
      const color = rand() > 0.22 ? '#7dffb5' : '#ffd24a';
      for (const c of [ctx, etx]) {
        c.fillStyle = color;
        c.fillRect(x, y + 3, 4, 4);
      }
    }
  }
  ctx.strokeStyle = '#59626a';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, W - 4, H - 4);
  return [canvasTexture(cv), canvasTexture(ev)];
}

function floorTexture() {
  const [cv, ctx] = makeCanvas(128, 128);
  ctx.fillStyle = '#2a2f35';
  ctx.fillRect(0, 0, 128, 128);
  ctx.strokeStyle = '#1b1f23';
  ctx.lineWidth = 3;
  ctx.strokeRect(0, 0, 128, 128);
  ctx.fillStyle = '#343a41';
  for (let x = 18; x < 128; x += 24) for (let y = 18; y < 128; y += 24) ctx.fillRect(x, y, 6, 6);
  return canvasTexture(cv, { repeat: true });
}

const hidden = new THREE.Matrix4().makeScale(0, 0, 0);

export function createHall() {
  const group = new THREE.Group();
  const edge = inkLine(0.5);
  const paleEdge = inkLine(0.4, 0x9aa5ad);
  const m4 = new THREE.Matrix4();
  const _c = new THREE.Color();

  const mat = {
    dark: solid(0x3d444b, { roughness: 0.6, metalness: 0.2 }),
    trim: solid(0x4d565f, { roughness: 0.6, metalness: 0.2 }),
    figure: solid(0x6a747d, { roughness: 0.8 }),
    bus: solid(0x2b3036, { roughness: 0.6, metalness: 0.3 }),
    live: solid(C.yellow, { roughness: 0.5 }),
    cold: solid(0x4f86bb, { roughness: 0.4, metalness: 0.4 }),
    warm: solid(0xc0553c, { roughness: 0.4, metalness: 0.4 }),
    fiber: new THREE.MeshBasicMaterial({ color: FIBER }),
  };
  const box = (parent, w, h, d, x, y, z, material, o = {}) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
    m.position.set(x, y, z);
    m.castShadow = o.shadow !== false;
    m.receiveShadow = true;
    if (o.edges !== false) addEdges(m, o.edge || edge);
    m.raycast = () => {};
    parent.add(m);
    return m;
  };

  const tiles = floorTexture();
  tiles.repeat.set(30, 40);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 80), new THREE.MeshStandardMaterial({ map: tiles, roughness: 0.42, metalness: 0.35 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, 0, -22);
  floor.receiveShadow = true;
  floor.raycast = () => {};
  group.add(floor);

  // racks either side of the aisle, in four groups so their lights do not all blink together
  const rackSide = solid(0x23282e, { roughness: 0.7, metalness: 0.2 });
  const fronts = [0, 1, 2, 3].map((n) => {
    const [map, emissiveMap] = rackTextures(40 + n);
    return new THREE.MeshStandardMaterial({ map, emissiveMap, emissive: 0xffffff, emissiveIntensity: 0, roughness: 0.6, metalness: 0.2 });
  });
  const rackGeo = new THREE.BoxGeometry(RACK.d, RACK.h, RACK.w);
  // the left-hand row can be taken away, so the other row is seen face on
  const leftSide = new THREE.Group();
  group.add(leftSide);
  const matsFor = (side, front) => {
    const mats = [rackSide, rackSide, rackSide, rackSide, rackSide, rackSide];
    mats[side < 0 ? 0 : 1] = front; // the lit face looks into the aisle
    return mats;
  };
  for (const side of [-1, 1]) {
    fronts.forEach((front, n) => {
      const count = Math.ceil((PER_ROW - n) / 4);
      const set = new THREE.InstancedMesh(rackGeo, matsFor(side, front), count);
      for (let i = 0; i < count; i++) {
        const k = n + i * 4;
        if (side > 0 && k === GAP) set.setMatrixAt(i, hidden);
        else set.setMatrixAt(i, m4.makeTranslation(side * XR, RACK.h / 2, zOf(k)));
      }
      set.castShadow = set.receiveShadow = true;
      set.raycast = () => {};
      (side < 0 ? leftSide : group).add(set);
    });
  }
  // the rack that arrives
  const mover = new THREE.Mesh(rackGeo, matsFor(1, fronts[GAP % 4]));
  mover.castShadow = mover.receiveShadow = true;
  mover.raycast = () => {};
  addEdges(mover, paleEdge);
  group.add(mover);
  const HOME = v(XR, RACK.h / 2, zOf(GAP));

  const rowLen = PER_ROW * PITCH;
  const zMid = 4 - rowLen / 2;
  // overhead: two coolant pipes and a fiber tray down the aisle, a power busway over each row
  for (const [x, m] of [[-0.75, mat.cold], [0.75, mat.warm]]) {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, rowLen + 4, 14), m);
    p.rotation.x = Math.PI / 2;
    p.position.set(x, RACK.h + 1.5, zMid);
    p.raycast = () => {};
    group.add(p);
  }
  box(group, 0.9, 0.08, rowLen + 4, 0, RACK.h + 2.1, zMid, mat.dark, { edge: paleEdge, shadow: false });
  for (const side of [-1, 1]) {
    const to = side < 0 ? leftSide : group;
    box(to, 0.5, 0.34, rowLen + 1, side * XR, RACK.h + 0.75, zMid + RACK.w / 2, mat.bus, { edge: paleEdge, shadow: false });
    box(to, RACK.d + 0.1, 0.1, rowLen + 0.2, side * XR, RACK.h + 0.05, zMid + RACK.w / 2, mat.dark, { edge: paleEdge, shadow: false });
  }
  for (let i = 0; i < PER_ROW; i += 2) box(group, AISLE + 1.2, 0.07, 0.07, 0, RACK.h + 1.5, zOf(i), mat.trim, { edges: false, shadow: false });
  box(group, 26, 9, 0.3, 0, 4.5, 4 - rowLen - 3.2, mat.dark, { edge: paleEdge, shadow: false });
  const door = box(group, 1.5, 3.4, 0.08, 0, 1.7, 4 - rowLen - 3.0, solid(0x9fb4c2, { emissive: 0x9fb4c2, emissiveIntensity: 0.3 }), { edges: false, shadow: false });

  // the three connections to the rack that has just arrived
  const gz = zOf(GAP);
  const top = RACK.h + 0.1;
  const drop = (material, x, y0, y1, z, t = 0.1) => {
    const m = box(group, t, y1 - y0, t, x, (y0 + y1) / 2, z, material, { edges: false, shadow: false });
    m.userData.y1 = y1;
    m.userData.len = y1 - y0;
    return m;
  };
  const stretch = (m, e) => {
    m.visible = e > 0.01;
    m.scale.y = Math.max(0.01, e);
    m.position.y = m.userData.y1 - (m.userData.len * e) / 2;
  };
  const powerDrop = drop(mat.live, XR, top, RACK.h + 0.6, gz, 0.2);
  const across = (material, x0, x1, y, z) => {
    const m = box(group, Math.abs(x1 - x0), 0.1, 0.1, (x0 + x1) / 2, y, z, material, { edges: false, shadow: false });
    m.userData.x0 = x0;
    m.userData.len = x1 - x0;
    return m;
  };
  const reach = (m, e) => {
    m.visible = e > 0.01;
    m.scale.x = Math.max(0.01, e);
    m.position.x = m.userData.x0 + (m.userData.len * e) / 2;
  };
  const coldRun = across(mat.cold, -0.75, XR - 0.5, RACK.h + 1.5, gz - 0.3);
  const coldDrop = drop(mat.cold, XR - 0.5, top, RACK.h + 1.5, gz - 0.3);
  const warmRun = across(mat.warm, 0.75, XR + 0.3, RACK.h + 1.5, gz + 0.3);
  const warmDrop = drop(mat.warm, XR + 0.3, top, RACK.h + 1.5, gz + 0.3);
  const fiberRun = across(mat.fiber, 0, XR - 0.1, RACK.h + 2.1, gz);
  const fiberDrop = drop(mat.fiber, XR - 0.1, top, RACK.h + 2.1, gz, 0.07);
  // light in the fiber: beads running down the tray to the far wall, where the switches are
  const BEADS = 16;
  const beads = new THREE.InstancedMesh(new THREE.SphereGeometry(0.11, 8, 6), new THREE.MeshBasicMaterial({ color: 0xcfc6ff }), BEADS);
  beads.raycast = () => {};
  beads.frustumCulled = false;
  group.add(beads);

  // a light over every rack, for the tests: off, under test, failed, passed
  const N = PER_ROW * 2;
  const lamps = new THREE.InstancedMesh(new THREE.BoxGeometry(0.06, 0.12, RACK.w * 0.5), new THREE.MeshBasicMaterial({ color: 0xffffff }), N);
  lamps.raycast = () => {};
  lamps.frustumCulled = false;
  for (let i = 0; i < N; i++) {
    const side = i < PER_ROW ? -1 : 1;
    lamps.setMatrixAt(i, m4.makeTranslation(side * (AISLE / 2 - 0.04), RACK.h - 0.3, zOf(i % PER_ROW)));
    lamps.setColorAt(i, _c.setHex(0x23282e));
  }
  group.add(lamps);
  const FAILS = new Set([6, 15, PER_ROW + 9]);

  // a person, for scale
  const person = new THREE.Group();
  for (const dx of [-0.16, 0.16]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 1.5, 10), mat.figure);
    leg.position.set(dx, 0.75, 0);
    person.add(leg);
  }
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.3, 0.78, 4, 12), mat.figure);
  body.position.y = 2.15;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 10), mat.figure);
  head.position.y = 3.02;
  person.add(body, head);
  group.add(person);

  // ---------- what the two steps show ----------
  const view = { mode: 'fit', u: 0, power: 0, fiber: 0 };
  const readout = { phase: 'empty' };
  const F = { roll: 0.12, power: 0.42, cool: 0.58, net: 0.76 };
  const O = { load: 0.08, burn: 0.42, live: 0.8 };
  const OFF = 0x23282e;
  const TEST = 0xffc23d;
  const FAIL = 0xff5a40;
  const PASS = 0x57f29a;

  function setFit(u) {
    leftSide.visible = false;
    // down the aisle, then sideways into the gap
    const along = easeInOutCubic(span(u, F.roll, F.roll + 0.16));
    const inward = easeInOutCubic(span(u, F.roll + 0.16, F.roll + 0.27));
    mover.visible = u > F.roll - 0.01;
    mover.position.set(lerp(0, HOME.x, inward), RACK.h / 2, lerp(11, HOME.z, along));
    person.position.set(lerp(-1.3, -0.4, inward), 0, lerp(12.6, HOME.z + 1.5, along));
    stretch(powerDrop, span(u, F.power + 0.03, F.power + 0.1));
    reach(coldRun, span(u, F.cool + 0.02, F.cool + 0.07));
    stretch(coldDrop, span(u, F.cool + 0.07, F.cool + 0.11));
    reach(warmRun, span(u, F.cool + 0.05, F.cool + 0.1));
    stretch(warmDrop, span(u, F.cool + 0.1, F.cool + 0.14));
    reach(fiberRun, span(u, F.net + 0.02, F.net + 0.07));
    stretch(fiberDrop, span(u, F.net + 0.07, F.net + 0.11));
    view.fiber = span(u, F.net + 0.1, F.net + 0.14);
    // the lights on the racks come up once it is all connected
    view.power = 0.25 + 0.75 * span(u, F.power + 0.08, F.power + 0.14);
    for (let i = 0; i < N; i++) lamps.setColorAt(i, _c.setHex(OFF));
    lamps.instanceColor.needsUpdate = true;
    readout.phase = u < F.roll ? 'empty' : u < F.power ? 'roll' : u < F.cool ? 'power' : u < F.net ? 'cool' : 'net';
  }

  function setOn(u) {
    leftSide.visible = true;
    mover.visible = true;
    mover.position.copy(HOME);
    person.position.set(0.95, 0, -7);
    for (const m of [powerDrop, coldDrop, warmDrop, fiberDrop]) stretch(m, 1);
    for (const m of [coldRun, warmRun, fiberRun]) reach(m, 1);
    view.fiber = 1;
    view.power = 1;
    // the test sweeps down the hall, rack by rack; three fail, and are swapped
    for (let i = 0; i < N; i++) {
      const k = (i % PER_ROW) / PER_ROW;
      const tested = u > O.load + k * 0.24;
      const judged = u > O.burn + k * 0.24;
      const fixed = u > O.live - 0.06;
      let hex = OFF;
      if (tested) hex = TEST;
      if (judged) hex = FAILS.has(i) && !fixed ? FAIL : PASS;
      lamps.setColorAt(i, _c.setHex(hex));
    }
    lamps.instanceColor.needsUpdate = true;
    readout.phase = u < O.burn ? 'load' : u < O.live ? 'burn' : 'live';
  }

  // ---------- where the camera stands ----------
  const VIEW = {
    // standing where the left-hand row would be, looking at the other row face on
    gap: { tx: 1.2, ty: 3.2, tz: HOME.z + 2.2, yaw: -1.0, pitch: 0.2, dist: 27, side: 0.03, fov: 30 },
    gap2: { tx: 1.6, ty: 4.8, tz: HOME.z + 0.4, yaw: -0.92, pitch: 0.17, dist: 17, side: 0.03, fov: 30 },
    gap3: { tx: 1.2, ty: 4.4, tz: HOME.z - 1.5, yaw: -0.78, pitch: 0.2, dist: 23, side: 0.03, fov: 30 },
    // in the mouth of the aisle, with a wider lens
    aisle: { tx: 0, ty: 2.7, tz: -12, yaw: 0, pitch: 0.03, dist: 24, side: 0.012, fov: 44 },
    aisle2: { tx: 0, ty: 2.7, tz: -12, yaw: 0, pitch: 0.03, dist: 20.5, side: 0.012, fov: 44 },
    aisle3: { tx: 0, ty: 2.8, tz: -12, yaw: 0, pitch: 0.025, dist: 17, side: 0.012, fov: 44 },
  };
  const KEYS = {
    fit: [[0, 'gap'], [F.power, 'gap'], [F.power + 0.1, 'gap2'], [F.net, 'gap2'], [F.net + 0.1, 'gap3'], [1, 'gap3']],
    on: [[0, 'aisle'], [0.3, 'aisle2'], [1, 'aisle3']],
  };
  function pose(mode, u, out, narrow = false) {
    const keys = KEYS[mode];
    let i = 0;
    while (i < keys.length - 2 && u > keys[i + 1][0]) i++;
    const a = VIEW[keys[i][1]];
    const b = VIEW[keys[i + 1][1]];
    const t = span(u, keys[i][0], keys[i + 1][0]);
    const k = mode === 'on' ? t : easeInOutCubic(t);
    for (const key of ['tx', 'ty', 'tz', 'yaw', 'pitch', 'dist', 'fov']) out[key] = lerp(a[key], b[key], k);
    if (!narrow) {
      const shift = lerp(a.side, b.side, k) * out.dist;
      out.tx -= Math.cos(out.yaw) * shift;
      out.tz += Math.sin(out.yaw) * shift;
    }
    return out;
  }

  // ---------- labels ----------
  const T = (id, text, p, dir, from, to) => ({ id, text, at: v(p[0], p[1], p[2]), dir, from, to });
  const TAGS = {
    fit: [
      T('gap', 'The last gap in the row', [XR, 0.3, gz], 'e', 0.02, F.roll + 0.1),
      T('rack', 'One rack: 72 GPUs, about 1.5 tonnes', [XR, RACK.h + 0.2, gz], 'e', F.roll + 0.28, F.power),
      T('bus', 'Power', [XR, RACK.h + 0.95, gz + 1.6], 'e', F.power + 0.03, F.cool),
      T('cold', 'Cool liquid in', [-0.75, RACK.h + 1.7, gz - 0.3], 'n', F.cool + 0.04, F.net),
      T('warm', 'Warm liquid out', [XR + 0.3, RACK.h + 1.7, gz + 0.3], 'n', F.cool + 0.08, F.net),
      T('fiber', 'Fiber, to the switches', [0.9, RACK.h + 2.1, gz], 'n', F.net + 0.04, 1.01),
    ],
    on: [
      T('lamp', 'Under test', [AISLE / 2, RACK.h - 0.3, zOf(2)], 'e', O.load + 0.06, O.burn),
      T('fail', 'Failed: swapped out', [-AISLE / 2, RACK.h - 0.3, zOf(6)], 'w', O.burn + 0.1, O.live - 0.06),
      T('rack', 'One rack: 72 GPUs', [AISLE / 2, 3.4, -1.1], 'e', O.live + 0.03, 1.01),
      T('person', 'A person, for scale', [0.95, 3.5, -7], 'n', O.live + 0.05, 1.01),
    ],
  };

  setFit(0);

  return {
    group,
    groundY: 0,
    readout,
    set: (mode, u) => {
      view.mode = mode;
      view.u = u;
      if (mode === 'on') setOn(u);
      else setFit(u);
    },
    pose,
    /** The picture dips out between the two steps: the camera moves, and a row comes back. */
    dip: (mode, u) => (mode === 'on' ? smoothstep(0, 0.05, u) : 1 - smoothstep(0.95, 0.995, u)),
    /** Work lights while the rack goes in; they go off as the step ends. */
    night: (mode, u) => (mode === 'on' ? 1 : smoothstep(0.9, 0.97, u)),
    tagsAt: (mode, u) => (TAGS[mode] || []).filter((t) => u >= t.from && u < t.to),
    update(time) {
      // the lights on the racks: a slow shimmer
      fronts.forEach((m, n) => {
        const shimmer = 0.75 + 0.25 * Math.sin(time * (2.1 + n * 0.37) + n * 1.9);
        m.emissiveIntensity = view.power * 1.6 * shimmer;
      });
      door.material.emissiveIntensity = 0.16 + 0.14 * view.power;
      const far = 4 - rowLen - 2.6;
      for (let i = 0; i < BEADS; i++) {
        if (view.fiber < 0.5) {
          beads.setMatrixAt(i, hidden);
          continue;
        }
        const d = (((time * 7 + i * 2.1) % (gz - far)) + (gz - far)) % (gz - far);
        beads.setMatrixAt(i, m4.makeTranslation(0, RACK.h + 2.22, gz - d));
      }
      beads.instanceMatrix.needsUpdate = true;
    },
  };
}
