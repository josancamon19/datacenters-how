import * as THREE from 'three';
import { C, solid, inkLine, addEdges, canvasTexture, makeCanvas } from './palette.js';
import { span, lerp, clamp, smoothstep, easeInOutCubic, easeOutCubic, rng } from '../lib/util.js';

const V3 = THREE.Vector3;
const v = (x, y, z) => new V3(x, y, z);

// ---------------------------------------------------------------------------------
// The worked example: a 100 MW campus on about 130 acres, drawn as a site model on a
// base board. One unit of the model is ten metres. It is not a real place. The parts
// are the size real ones are, and stand where a site plan would put them:
//
//   north   a 345 kV transmission line, and the substation that taps it
//   east    a gas pipeline, and the plant that burns from it
//   middle  four data halls of 25 MW, each with its power yard and its chillers
//   south   the county road, the fiber that follows it, the neighbours
//   west    a creek and its flood zone, which the parcel stays clear of
//
// The same model is the hero (taken apart by who owns what) and most of the journey
// (found, checked, planned on the ground, permitted, built, handed over hall by hall).
// Everything it shows is a pure function of the state handed to apply().
// ---------------------------------------------------------------------------------
const S = 0.1;
const BASE = { w: 128, d: 92 };
const PARCEL = { x0: -47, x1: 45, z0: -29, z1: 26 };
const HALL = { w: 8.1, h: 1.4, d: 12.2 };
const HALL_X = [-31, -16, -1, 14];
const HALL_Z = 6;
const SUB = { x: -34, z: -21, w: 20, d: 12 };
const PLANT = { x: 36, z: -9, w: 13, d: 31 };
const LINE_Z = -36;
const PIPE_X = 55;
const ROAD_Z = 33;
const GATE_X = -8.5;
const TANK = { x: 26.5, z: 19 };
const FEED_Z = -12;
// one colour each for the four things that run past the site, here and in the card's key
export const KEY = { land: 0xa39c62, power: 0xf5c518, gas: 0xe8743b, fiber: 0x6a4df0, water: 0x4f86bb };
// when each thing on the list is picked out in the step that finds the site (the land
// itself, then the four lines), and last when all of them are
const LAND = [0.06, 0.22, 0.4, 0.56, 0.7, 0.84];

export const LAYERS = ['shell', 'net', 'racks', 'cooling', 'gear', 'onsite', 'grid', 'land'];
const LIFT = { land: 0, grid: 6, onsite: 6, gear: 4.6, cooling: 4.6, racks: 11, net: 17, shell: 25 };

function fanTexture() {
  const [cv, ctx] = makeCanvas(64, 256);
  ctx.fillStyle = '#aeb7bc';
  ctx.fillRect(0, 0, 64, 256);
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = '#3d454c';
    ctx.beginPath();
    ctx.arc(32, 23 + i * 42, 17, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = '#14171a';
  ctx.lineWidth = 5;
  ctx.strokeRect(0, 0, 64, 256);
  return canvasTexture(cv);
}

function sideTexture(fill, w = 128, h = 32) {
  const [cv, ctx] = makeCanvas(w, h);
  ctx.fillStyle = fill;
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(20,23,26,0.75)';
  ctx.lineWidth = 3;
  ctx.strokeRect(0, 0, w, h);
  return canvasTexture(cv);
}

function rowTexture() {
  // a row of racks seen from above: cabinet after cabinet
  const [cv, ctx] = makeCanvas(512, 32);
  ctx.fillStyle = '#262b31';
  ctx.fillRect(0, 0, 512, 32);
  ctx.strokeStyle = '#59626a';
  ctx.lineWidth = 1;
  for (let x = 0; x < 512; x += 8) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 32);
    ctx.stroke();
  }
  return canvasTexture(cv);
}

function fieldTexture() {
  // ploughed ground: faint furrows
  const [cv, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = '#a3a585';
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = 'rgba(78,84,58,0.22)';
  ctx.lineWidth = 2;
  for (let y = 4; y < 256; y += 8) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y);
    ctx.stroke();
  }
  const t = canvasTexture(cv, { repeat: true });
  t.repeat.set(10, 6);
  return t;
}

function hatchTexture() {
  const [cv, ctx] = makeCanvas(64, 64);
  ctx.clearRect(0, 0, 64, 64);
  ctx.strokeStyle = 'rgba(64,124,178,0.75)';
  ctx.lineWidth = 3;
  for (let i = -64; i < 128; i += 16) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 64, 64);
    ctx.stroke();
  }
  const t = canvasTexture(cv, { repeat: true });
  return t;
}

/** A flat strip along a path on the ground: a creek, a corridor of light. */
function ribbon(points, width, y) {
  const pos = [];
  const uv = [];
  const idx = [];
  let run = 0;
  points.forEach((p, i) => {
    const a = points[Math.max(0, i - 1)];
    const b = points[Math.min(points.length - 1, i + 1)];
    const dx = b[0] - a[0];
    const dz = b[1] - a[1];
    const len = Math.hypot(dx, dz) || 1;
    const nx = (-dz / len) * (width / 2);
    const nz = (dx / len) * (width / 2);
    if (i) run += Math.hypot(p[0] - points[i - 1][0], p[1] - points[i - 1][1]);
    pos.push(p[0] + nx, y, p[1] + nz, p[0] - nx, y, p[1] - nz);
    uv.push(0, run / width, 1, run / width);
    if (i) idx.push(2 * i - 2, 2 * i, 2 * i - 1, 2 * i - 1, 2 * i, 2 * i + 1);
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

const hidden = new THREE.Matrix4().makeScale(0, 0, 0);
const bump = (u, a, b, soft = 0.035) => smoothstep(a, a + soft, u) * (1 - smoothstep(b - soft, b, u));

export function createCampus() {
  const group = new THREE.Group();
  const site = new THREE.Group();
  site.scale.setScalar(S);
  group.add(site);

  const edge = inkLine(0.5);
  const softEdge = inkLine(0.28);
  const m4 = new THREE.Matrix4();

  // ---------- layers: who owns what ----------
  const layers = {};
  const layerMats = {};
  const pickables = [];
  for (const id of LAYERS) {
    const g = new THREE.Group();
    g.userData.layer = id;
    site.add(g);
    layers[id] = g;
    layerMats[id] = [];
  }
  const layerOf = (o) => {
    for (let p = o; p; p = p.parent) if (p.userData.layer) return p.userData.layer;
    return null;
  };
  /** A material that belongs to one layer, so the whole layer can light up together. */
  const M = (layer, color, opts) => {
    const m = solid(color, opts);
    layerMats[layer].push(m);
    return m;
  };
  const reg = (mesh, parent, o = {}) => {
    mesh.castShadow = o.shadow !== false;
    mesh.receiveShadow = true;
    parent.add(mesh);
    const type = layerOf(mesh);
    if (type && o.pick !== false) {
      mesh.userData.type = type;
      pickables.push(mesh);
    } else mesh.raycast = () => {};
    mesh.userData.y = mesh.position.y;
    return mesh;
  };
  const box = (parent, w, h, d, x, y, z, material, o = {}) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
    m.position.set(x, y, z);
    if (o.edges !== false) addEdges(m, o.edge || edge);
    return reg(m, parent, o);
  };
  const cyl = (parent, r, h, x, y, z, material, o = {}) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(o.top ?? r, r, h, o.seg || 16), material);
    m.position.set(x, y, z);
    if (o.edges) addEdges(m, softEdge, 40);
    return reg(m, parent, o);
  };
  const sub = (layer, x = 0, z = 0) => {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    layers[layer].add(g);
    return g;
  };
  const lines = (parent, pts, material) => {
    const l = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), material);
    l.raycast = () => {};
    parent.add(l);
    return l;
  };
  /** Things arrive by being lowered into place. */
  const drop = (mesh, e, from = 3) => {
    mesh.visible = e > 0.001;
    mesh.position.y = mesh.userData.y + (1 - easeOutCubic(e)) * from;
  };
  /** Drawn but not built: the same shapes in outline and a wash of white. */
  const GHOST = new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.3, depthWrite: false, roughness: 1 });
  const ghostable = new Set();
  const ghost = (obj, on) => {
    ghostable.add(obj);
    if (!!obj.userData.ghost === on) return;
    obj.userData.ghost = on;
    obj.traverse((m) => {
      if (!m.isMesh) return;
      if (on) {
        m.userData.solid = m.material;
        m.userData.cast = m.castShadow;
        m.material = GHOST;
        m.castShadow = false;
      } else if (m.userData.solid) {
        m.material = m.userData.solid;
        m.castShadow = m.userData.cast;
      }
    });
  };

  // =============================== the land ===============================
  const land = layers.land;
  const mat = {
    board: M('land', 0x87936f, { roughness: 0.95 }),
    boardSide: M('land', 0x5f6a4e, { roughness: 0.95 }),
    field: M('land', 0xffffff, { map: fieldTexture(), roughness: 0.95 }),
    road: M('land', 0x626c73, { roughness: 0.9 }),
    pad: M('land', 0xb4babc, { roughness: 0.9 }),
    water: M('land', 0x6fa3cf, { roughness: 0.4 }),
    house: M('land', 0xf1f0ea, { roughness: 0.8 }),
    roofTile: M('land', 0x8e5a48, { roughness: 0.8 }),
    tree: M('land', 0x4f6f49, { roughness: 0.9 }),
  };
  box(land, BASE.w, 0.9, BASE.d, 0, -0.45, 0, [mat.boardSide, mat.boardSide, mat.board, mat.boardSide, mat.boardSide, mat.boardSide], { shadow: false });
  const flat = { shadow: false, edges: false };
  // the parcel: a ploughed field
  const field = box(land, PARCEL.x1 - PARCEL.x0, 0.04, PARCEL.z1 - PARCEL.z0, (PARCEL.x0 + PARCEL.x1) / 2, 0.02, (PARCEL.z0 + PARCEL.z1) / 2, mat.field, flat);
  // the county road, and the way in
  box(land, BASE.w, 0.05, 2.4, 0, 0.025, ROAD_Z, mat.road, flat);
  const centreLine = [];
  for (let x = -BASE.w / 2 + 1; x < BASE.w / 2 - 2; x += 4) centreLine.push(v(x, 0.06, ROAD_Z), v(x + 2, 0.06, ROAD_Z));
  lines(land, centreLine, inkLine(0.5, 0xf4f6f5));

  // the creek, and the ground it floods
  const creek = [[-67, 0], [-60, 9], [-56.5, 20], [-50, 30], [-45, 38], [-42, 46]].map(([x, z]) => [x - 2.5, z]);
  const flood = new THREE.Mesh(
    ribbon(creek, 9.5, 0.03),
    new THREE.MeshBasicMaterial({ map: hatchTexture(), transparent: true, opacity: 0.55, depthWrite: false })
  );
  flood.raycast = () => {};
  land.add(flood);
  const creekMesh = new THREE.Mesh(ribbon(creek, 1.5, 0.05), mat.water);
  creekMesh.raycast = () => {};
  creekMesh.receiveShadow = true;
  land.add(creekMesh);

  // houses along the far side of the road, and trees
  const HOUSES = [];
  {
    const rand = rng(11);
    for (let i = 0; i < 15; i++) HOUSES.push([-24 + i * 5.4 + rand() * 1.6, 37.6 + (i % 2) * 4 + rand() * 0.8, rand() > 0.5 ? 0 : Math.PI / 2]);
  }
  const houses = new THREE.InstancedMesh(new THREE.BoxGeometry(1.5, 0.55, 1.0), mat.house, HOUSES.length);
  const houseRoofs = new THREE.InstancedMesh(new THREE.ConeGeometry(1.08, 0.5, 4), mat.roofTile, HOUSES.length);
  const q = new THREE.Quaternion();
  const e3 = new THREE.Euler();
  HOUSES.forEach(([x, z, r], i) => {
    houses.setMatrixAt(i, m4.compose(v(x, 0.275, z), q.setFromEuler(e3.set(0, r, 0)), v(1, 1, 1)));
    houseRoofs.setMatrixAt(i, m4.compose(v(x, 0.8, z), q.setFromEuler(e3.set(0, r + Math.PI / 4, 0)), v(1, 1, 0.72)));
  });
  for (const im of [houses, houseRoofs]) reg(im, land, { pick: false });
  {
    const rand = rng(5);
    const spots = [];
    for (const [x, z] of creek) for (let k = 0; k < 5; k++) spots.push([x + (rand() - 0.5) * 9, z + (rand() - 0.5) * 9]);
    for (let i = 0; i < 26; i++) spots.push([-30 + rand() * 90, 36 + rand() * 9]);
    for (let i = 0; i < 16; i++) spots.push([-62 + rand() * 124, -44 + rand() * 4]);
    const keep = spots.filter(([x, z]) => Math.abs(x) < BASE.w / 2 - 1 && Math.abs(z) < BASE.d / 2 - 1 && !(x > PARCEL.x0 - 1 && z < PARCEL.z1 + 1 && z > PARCEL.z0) && Math.abs(z - ROAD_Z) > 2);
    const trees = new THREE.InstancedMesh(new THREE.ConeGeometry(0.62, 1.5, 7), mat.tree, keep.length);
    keep.forEach(([x, z], i) => {
      const s = 0.7 + rand() * 0.6;
      trees.setMatrixAt(i, m4.compose(v(x, 0.75 * s, z), q.identity(), v(s, s, s)));
    });
    reg(trees, land, { pick: false });
  }

  // the transmission line that was already there
  const PYLONS = [-60, -36, -12, 12, 36, 60].map((x) => v(x, 0, LINE_Z));
  const arms = (p) => [p.clone().add(v(0, 5.2, -1.7)), p.clone().add(v(0, 5.2, 1.7)), p.clone().add(v(0, 6.6, 0))];
  const towerPts = [];
  for (const p of PYLONS) {
    const top = p.clone().add(v(0, 6.6, 0));
    for (const [dx, dz] of [[-0.6, -0.8], [0.6, -0.8], [-0.6, 0.8], [0.6, 0.8]]) towerPts.push(p.clone().add(v(dx, 0, dz)), top);
    towerPts.push(p.clone().add(v(0, 5.2, -1.8)), p.clone().add(v(0, 5.2, 1.8)));
    towerPts.push(p.clone().add(v(0, 3.6, -1.0)), p.clone().add(v(0, 3.6, 1.0)));
  }
  lines(land, towerPts, inkLine(0.8));
  const hang = (out, a, b, sag) => {
    const at = (t) => a.clone().lerp(b, t).add(v(0, -sag * 4 * t * (1 - t), 0));
    for (let i = 0; i < 10; i++) out.push(at(i / 10), at((i + 1) / 10));
  };
  const wirePts = [];
  for (let n = 0; n < PYLONS.length - 1; n++) arms(PYLONS[n]).forEach((a, i) => hang(wirePts, a, arms(PYLONS[n + 1])[i], 0.9));
  lines(land, wirePts, inkLine(0.55));

  // the gas pipeline: buried, so all that shows is a line of marker posts
  const gasPosts = new THREE.InstancedMesh(new THREE.BoxGeometry(0.22, 0.9, 0.22), M('land', KEY.gas, { roughness: 0.6 }), 11);
  for (let i = 0; i < 11; i++) gasPosts.setMatrixAt(i, m4.makeTranslation(PIPE_X, 0.45, -42 + i * 8.4));
  reg(gasPosts, land, { pick: false });
  const dashed = (pts, color, dash = 1.2, gap = 0.9) => {
    const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineDashedMaterial({ color, dashSize: dash, gapSize: gap, transparent: true, opacity: 0.9, depthWrite: false }));
    l.computeLineDistances();
    l.raycast = () => {};
    return l;
  };
  land.add(dashed([v(PIPE_X, 0.07, -46), v(PIPE_X, 0.07, 46)], 0x9a4a1c));
  // long-haul fiber follows the road
  const FIBER = KEY.fiber;
  land.add(dashed([v(-64, 0.07, ROAD_Z - 2), v(64, 0.07, ROAD_Z - 2)], FIBER, 0.7, 0.7));

  // corridors of light, to point at one of those at a time
  const glow = (geo, hex) => {
    const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: hex, transparent: true, opacity: 0, depthWrite: false }));
    m.raycast = () => {};
    m.renderOrder = 2;
    land.add(m);
    return m;
  };
  const HL = {
    power: glow(ribbon([[-64, LINE_Z], [64, LINE_Z]], 6, 0.08), C.yellow),
    gas: glow(ribbon([[PIPE_X, -46], [PIPE_X, 46]], 4.5, 0.08), KEY.gas),
    fiber: glow(ribbon([[-64, ROAD_Z - 2], [64, ROAD_Z - 2]], 2.2, 0.08), FIBER),
    water: glow(ribbon(creek, 11, 0.09), 0x4f86bb),
    homes: glow(ribbon([[-27, 40], [58, 40]], 10.5, 0.08), C.yellow),
    pads: glow(ribbon([[HALL_X[0] - 6, HALL_Z], [HALL_X[3] + 9, HALL_Z]], 16, 0.08), C.yellow),
    land: glow(ribbon([[PARCEL.x0, (PARCEL.z0 + PARCEL.z1) / 2], [PARCEL.x1, (PARCEL.z0 + PARCEL.z1) / 2]], PARCEL.z1 - PARCEL.z0, 0.085), 0xffffff),
  };

  // The same three again, drawn bold enough to pick out from high above. Each is lit when
  // the story points at it: the wires thicken, the buried pipe shows through the ground,
  // the cable under the road verge lights up, and beads of light run along whichever is on.
  const boldMat = {};
  const BOLD = {};
  for (const id of ['power', 'gas', 'fiber']) {
    boldMat[id] = new THREE.MeshBasicMaterial({ color: KEY[id], transparent: true, opacity: 0, depthWrite: false });
    BOLD[id] = new THREE.Group();
    BOLD[id].renderOrder = 3;
    land.add(BOLD[id]);
  }
  const boldMesh = (id, geo) => {
    const m = new THREE.Mesh(geo, boldMat[id]);
    m.raycast = () => {};
    m.renderOrder = 3;
    BOLD[id].add(m);
    return m;
  };
  const wirePath = [];
  for (let n = 0; n < PYLONS.length - 1; n++) {
    arms(PYLONS[n]).forEach((a, i) => {
      const b = arms(PYLONS[n + 1])[i];
      const pts = [];
      for (let k = 0; k <= 8; k++) pts.push(a.clone().lerp(b, k / 8).add(v(0, -0.9 * 4 * (k / 8) * (1 - k / 8), 0)));
      boldMesh('power', new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 10, 0.34, 5));
      if (i === 2) wirePath.push(...pts);
    });
  }
  boldMesh('gas', new THREE.CylinderGeometry(0.5, 0.5, BASE.d, 10)).rotation.x = Math.PI / 2;
  BOLD.gas.position.set(PIPE_X, 0.55, 0);
  boldMesh('fiber', new THREE.BoxGeometry(BASE.w, 0.5, 0.5)).position.set(0, 0.3, ROAD_Z - 2);
  const FLOW = [
    { id: 'power', path: wirePath, hex: 0xfff3b4, speed: 16 },
    { id: 'gas', path: [v(PIPE_X, 0.6, -46), v(PIPE_X, 0.6, 46)], hex: 0xffd9bf, speed: 9 },
    { id: 'fiber', path: [v(-64, 0.5, ROAD_Z - 2), v(64, 0.5, ROAD_Z - 2)], hex: 0xdcd4ff, speed: 26 },
  ];
  const PER_FLOW = 16;
  const flow = new THREE.InstancedMesh(new THREE.SphereGeometry(0.8, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff }), FLOW.length * PER_FLOW);
  flow.raycast = () => {};
  flow.frustumCulled = false;
  flow.renderOrder = 4;
  land.add(flow);
  FLOW.forEach((f, k) => {
    f.lens = f.path.slice(1).map((q, i) => q.distanceTo(f.path[i]));
    f.total = f.lens.reduce((a, b) => a + b, 0);
    for (let i = 0; i < PER_FLOW; i++) flow.setColorAt(k * PER_FLOW + i, new THREE.Color(f.hex));
  });

  // the parcel line, staked out corner to corner
  const boundaryPts = [];
  {
    const cs = [[PARCEL.x0, PARCEL.z1], [PARCEL.x0, PARCEL.z0], [PARCEL.x1, PARCEL.z0], [PARCEL.x1, PARCEL.z1], [PARCEL.x0, PARCEL.z1]];
    for (let i = 0; i < 4; i++) {
      const n = 30;
      for (let k = 0; k < n; k++) {
        boundaryPts.push(v(lerp(cs[i][0], cs[i + 1][0], k / n), 0.12, lerp(cs[i][1], cs[i + 1][1], k / n)));
        boundaryPts.push(v(lerp(cs[i][0], cs[i + 1][0], (k + 1) / n), 0.12, lerp(cs[i][1], cs[i + 1][1], (k + 1) / n)));
      }
    }
  }
  const boundaryMat = new THREE.LineBasicMaterial({ color: C.ink, transparent: true, opacity: 0.95, depthWrite: false });
  const boundary = lines(land, boundaryPts, boundaryMat);
  const stakeMat = M('land', C.yellow, { roughness: 0.6 });
  const stakes = [[PARCEL.x0, PARCEL.z1], [PARCEL.x0, PARCEL.z0], [PARCEL.x1, PARCEL.z0], [PARCEL.x1, PARCEL.z1]].map(([x, z]) => {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    box(g, 0.16, 1.5, 0.16, 0, 0.75, 0, mat.road, { edges: false, pick: false });
    box(g, 0.9, 0.5, 0.05, 0.5, 1.25, 0, stakeMat, { edges: false, pick: false });
    land.add(g);
    return g;
  });

  // the site plan, drawn on the ground before anything is built
  const PLAN_COLOR = 0x14171a;
  const rect = (x0, z0, x1, z1) => [v(x0, 0.1, z0), v(x1, 0.1, z0), v(x1, 0.1, z1), v(x0, 0.1, z1), v(x0, 0.1, z0)];
  const plan = {};
  const addPlan = (id, pts) => {
    const l = dashed(pts, PLAN_COLOR, 0.8, 0.55);
    l.visible = false;
    land.add(l);
    (plan[id] ||= []).push(l);
  };
  HALL_X.forEach((x) => addPlan('halls', rect(x - 5, HALL_Z - HALL.d / 2 - 9.3, x + 8.6, HALL_Z + HALL.d / 2 + 0.8)));
  addPlan('sub', rect(SUB.x - SUB.w / 2, SUB.z - SUB.d / 2, SUB.x + SUB.w / 2, SUB.z + SUB.d / 2));
  addPlan('plant', rect(PLANT.x - PLANT.w / 2, PLANT.z - PLANT.d / 2, PLANT.x + PLANT.w / 2, PLANT.z + PLANT.d / 2));
  addPlan('tank', rect(TANK.x - 3, TANK.z - 3, TANK.x + 5.5, TANK.z + 3));
  addPlan('tap', [v(PIPE_X, 0.1, PLANT.z), v(PLANT.x + PLANT.w / 2, 0.1, PLANT.z)]);

  // roads on the site itself, laid as part of the site work
  const siteRoads = new THREE.Group();
  land.add(siteRoads);
  box(siteRoads, 2.0, 0.05, ROAD_Z - 15, GATE_X, 0.03, (ROAD_Z + 15) / 2, mat.road, flat);
  box(siteRoads, 70, 0.05, 1.8, -8, 0.03, 15, mat.road, flat);
  box(siteRoads, 1.8, 0.05, 44, 24.5, 0.03, -6, mat.road, flat);
  box(siteRoads, 66, 0.05, 1.8, -8.5, 0.03, -13.6, mat.road, flat);
  box(siteRoads, 1.8, 0.05, 28.6, -41.5, 0.03, 0.7, mat.road, flat);

  // =============================== the grid connection ===============================
  const grid = sub('grid', SUB.x, SUB.z);
  const gm = {
    gravel: M('grid', 0xa9a595, { roughness: 1 }),
    dark: M('grid', 0x3d444b, { roughness: 0.6, metalness: 0.2 }),
    steel: M('grid', 0xaab3b9, { roughness: 0.4, metalness: 0.6 }),
    wall: M('grid', 0xf4f6f5, { roughness: 0.7 }),
    trench: M('grid', 0x4d565f, { roughness: 0.8 }),
  };
  const subPad = box(grid, SUB.w, 0.1, SUB.d, 0, 0.05, 0, gm.gravel, { shadow: false, edge: softEdge });
  const subGear = [];
  for (let i = 0; i < 4; i++) {
    const x = -6.6 + i * 4.4;
    const t = new THREE.Group();
    t.position.set(x, 0, 2.2);
    box(t, 2.2, 1.4, 1.6, 0, 0.8, 0, gm.dark);
    box(t, 1.9, 1.1, 0.6, 0, 0.65, 1.2, gm.steel, { edge: softEdge });
    for (const dx of [-0.5, 0, 0.5]) cyl(t, 0.1, 0.75, dx, 1.87, 0, gm.steel);
    t.userData.y = 0;
    grid.add(t);
    subGear.push(t);
  }
  const subHouse = box(grid, 3.6, 1.1, 2.6, 7.4, 0.65, -3.6, gm.wall);
  const gantryPts = [];
  for (const z of [-4.2, -1.2]) {
    for (const x of [-8.4, -2.8, 2.8]) gantryPts.push(v(x, 0, z - 0.6), v(x, 3.0, z), v(x, 0, z + 0.6), v(x, 3.0, z));
    gantryPts.push(v(-8.4, 3.0, z), v(2.8, 3.0, z), v(-8.4, 2.5, z), v(2.8, 2.5, z));
  }
  const gantry = lines(grid, gantryPts, inkLine(0.8));
  // the tap: three wires down from the line to the first gantry
  const tapPts = [];
  {
    const tower = PYLONS[1].clone().sub(v(SUB.x, 0, SUB.z));
    const to = [v(-4.6, 3.0, -4.2), v(0.6, 3.0, -4.2), v(-2, 3.0, -4.2)];
    arms(tower).forEach((a, i) => hang(tapPts, a, to[i], 0.7));
  }
  const tap = lines(grid, tapPts, inkLine(0.7));
  // feeders out to the halls: a covered trench
  const feeders = new THREE.Group();
  layers.grid.add(feeders);
  box(feeders, HALL_X[3] - SUB.x + 0.6, 0.12, 0.7, (HALL_X[3] + SUB.x) / 2, 0.07, FEED_Z, gm.trench, { edge: softEdge, shadow: false });
  box(feeders, 0.7, 0.12, 3.6, SUB.x, 0.07, FEED_Z - 1.6, gm.trench, { edge: softEdge, shadow: false });
  HALL_X.forEach((x) => box(feeders, 0.7, 0.12, 3.4, x, 0.07, FEED_Z + 1.9, gm.trench, { edge: softEdge, shadow: false }));

  // =============================== the plant on site ===============================
  const onsite = sub('onsite', PLANT.x, PLANT.z);
  const om = {
    pad: M('onsite', 0xb4babc, { roughness: 0.9 }),
    wall: M('onsite', 0xf4f6f5, { roughness: 0.7 }),
    steel: M('onsite', 0xaab3b9, { roughness: 0.4, metalness: 0.6 }),
    stack: M('onsite', 0x8d969c, { roughness: 0.5, metalness: 0.4 }),
    battery: M('onsite', 0xe9ecea, { roughness: 0.6 }),
    gas: M('onsite', KEY.gas, { roughness: 0.5, metalness: 0.2 }),
  };
  const plantPad = box(onsite, PLANT.w, 0.08, PLANT.d, 0, 0.04, 0, om.pad, { shadow: false, edge: softEdge });
  const GENSETS = 8;
  const gensets = [];
  for (let i = 0; i < GENSETS; i++) {
    const z = -13.2 + i * 3.4;
    const g = new THREE.Group();
    g.position.set(1.2, 0, z);
    box(g, 3.8, 1.0, 1.3, 0, 0.58, 0, om.wall);
    box(g, 1.6, 1.5, 1.9, -2.7, 0.83, 0, om.steel, { edge: softEdge });
    cyl(g, 0.45, 3.2, 3.0, 1.68, 0, om.stack, { top: 0.36, edges: true });
    g.userData.y = 0;
    onsite.add(g);
    gensets.push(g);
  }
  // batteries: they carry the site through the seconds it takes an engine to pick up load
  const batteries = [];
  for (let i = 0; i < 7; i++) batteries.push(box(onsite, 1.1, 0.62, 2.6, -5.2, 0.39, -12.4 + i * 3.6, om.battery, { edge: softEdge }));
  const gasTap = box(layers.onsite, PIPE_X - PLANT.x - PLANT.w / 2, 0.3, 0.3, (PIPE_X + PLANT.x + PLANT.w / 2) / 2, 0.35, PLANT.z + 14, om.gas, { edge: softEdge });
  const gasMeter = box(layers.onsite, 1.6, 0.9, 1.6, PIPE_X - 1.6, 0.47, PLANT.z + 14, om.steel, { edge: softEdge });
  const plantFeed = box(layers.onsite, 0.7, 0.12, PLANT.x - PLANT.w / 2 - HALL_X[3], 0, 0, 0, M('onsite', 0x4d565f, { roughness: 0.8 }), { edge: softEdge, shadow: false });
  plantFeed.rotation.y = Math.PI / 2;
  plantFeed.position.set((PLANT.x - PLANT.w / 2 + HALL_X[3]) / 2, 0.07, FEED_Z);
  plantFeed.userData.y = 0.07;

  // =============================== four halls ===============================
  const chillSide = M('cooling', 0xffffff, { map: sideTexture('#b4bcc1'), roughness: 0.6, metalness: 0.2 });
  const chillTop = M('cooling', 0xffffff, { map: fanTexture(), roughness: 0.6 });
  const pipeMat = M('cooling', 0x4f86bb, { roughness: 0.5, metalness: 0.3 });
  const sm = {
    wall: M('shell', 0xf4f6f5, { roughness: 0.7 }),
    roof: M('shell', 0xdfe4e5, { roughness: 0.8 }),
    vent: M('shell', 0xaab3b9, { roughness: 0.4, metalness: 0.6 }),
    live: new THREE.MeshStandardMaterial({ color: 0x23282e, emissive: 0x7dffb5, emissiveIntensity: 0, roughness: 0.6 }),
  };
  const gearMat = {
    dark: M('gear', 0x3d444b, { roughness: 0.6, metalness: 0.2 }),
    wall: M('gear', 0xeef1f0, { roughness: 0.7 }),
    gen: M('gear', 0xffffff, { map: sideTexture('#6f7a82', 96, 32), roughness: 0.6, metalness: 0.2 }),
    steel: M('gear', 0xaab3b9, { roughness: 0.4, metalness: 0.6 }),
  };
  const rowTop = M('racks', 0xffffff, { map: rowTexture(), roughness: 0.6 });
  const rowSide = M('racks', 0x1d2126, { roughness: 0.6 });
  const netMat = new THREE.LineBasicMaterial({ color: FIBER, transparent: true, opacity: 0.95, depthWrite: false });
  const netBox = M('net', 0x8d7cf5, { roughness: 0.5 });
  const frameMat = inkLine(0.75);
  const PER_ROW = 10;
  const ROWS = 24;

  const halls = HALL_X.map((hx) => {
    const h = { x: hx, lit: 0 };
    // the slab stays on the ground when everything else is lifted off it
    h.slab = box(land, HALL.w + 0.7, 0.12, HALL.d + 0.7, hx, 0.06, HALL_Z, mat.pad, { shadow: false, edge: softEdge });

    const shell = (h.shell = sub('shell', hx, HALL_Z));
    const pts = [];
    const xs = [-HALL.w / 2, -HALL.w / 6, HALL.w / 6, HALL.w / 2];
    const zs = [0, 1, 2, 3, 4, 5].map((i) => -HALL.d / 2 + (i * HALL.d) / 5);
    for (const x of xs) for (const z of zs) pts.push(v(x, 0, z), v(x, HALL.h, z));
    for (const z of zs) pts.push(v(-HALL.w / 2, HALL.h, z), v(HALL.w / 2, HALL.h, z));
    for (const x of xs) pts.push(v(x, HALL.h, -HALL.d / 2), v(x, HALL.h, HALL.d / 2));
    h.frame = lines(shell, pts, frameMat);
    const t = 0.12;
    h.walls = new THREE.Group();
    shell.add(h.walls);
    box(h.walls, HALL.w, HALL.h, t, 0, HALL.h / 2, -HALL.d / 2 + t / 2, sm.wall);
    box(h.walls, HALL.w, HALL.h, t, 0, HALL.h / 2, HALL.d / 2 - t / 2, sm.wall);
    box(h.walls, t, HALL.h, HALL.d - 2 * t, -HALL.w / 2 + t / 2, HALL.h / 2, 0, sm.wall);
    box(h.walls, t, HALL.h, HALL.d - 2 * t, HALL.w / 2 - t / 2, HALL.h / 2, 0, sm.wall);
    h.roof = new THREE.Group();
    shell.add(h.roof);
    box(h.roof, HALL.w + 0.2, 0.14, HALL.d + 0.2, 0, HALL.h + 0.07, 0, sm.roof);
    for (let i = 0; i < 5; i++) box(h.roof, 0.9, 0.18, 0.9, 0, HALL.h + 0.23, -4.4 + i * 2.2, sm.vent, { edge: softEdge });
    // a strip of light along the eaves once the hall is live
    h.liveMat = sm.live.clone();
    box(h.roof, HALL.w + 0.24, 0.07, 0.05, 0, HALL.h - 0.06, HALL.d / 2 + 0.03, h.liveMat, { edges: false, pick: false, shadow: false });
    box(h.roof, 0.05, 0.07, HALL.d + 0.24, HALL.w / 2 + 0.03, HALL.h - 0.06, 0, h.liveMat, { edges: false, pick: false, shadow: false });

    // its power yard, to the north: transformers, a switchgear house, backup generators
    const yard = (h.yard = sub('gear', hx, HALL_Z - HALL.d / 2));
    h.yardPad = box(yard, 9.2, 0.08, 8.2, 0, 0.04, -4.6, M('gear', 0xa9a595, { roughness: 1 }), { shadow: false, edge: softEdge });
    h.gear = [];
    for (const dx of [-2.9, 0, 2.9]) {
      const g = new THREE.Group();
      g.position.set(dx, 0, -1.6);
      box(g, 1.7, 1.05, 1.25, 0, 0.6, 0, gearMat.dark);
      box(g, 1.4, 0.8, 0.4, 0, 0.5, -0.86, gearMat.steel, { edge: softEdge });
      g.userData.y = 0;
      yard.add(g);
      h.gear.push(g);
    }
    h.gear.push(box(yard, 7.6, 1.15, 1.7, 0, 0.66, -4.5, gearMat.wall));
    for (let i = 0; i < 5; i++) h.gear.push(box(yard, 1.25, 0.62, 0.62, -3.3 + i * 1.65, 0.39, -7.4, gearMat.gen, { edges: false }));

    // its cooling, along the east wall: a water main and two rows of chillers
    const cool = (h.cool = sub('cooling', hx, HALL_Z));
    h.main = box(cool, 0.24, 0.24, HALL.d - 1, HALL.w / 2 + 0.34, 0.32, 0, pipeMat, { edge: softEdge });
    h.chillers = new THREE.InstancedMesh(new THREE.BoxGeometry(0.66, 0.42, 1.6), [chillSide, chillSide, chillTop, chillSide, chillSide, chillSide], PER_ROW * 2);
    h.chillers.frustumCulled = false;
    reg(h.chillers, cool);
    h.chillAt = [];
    for (let r = 0; r < 2; r++) for (let i = 0; i < PER_ROW; i++) h.chillAt.push(v(HALL.w / 2 + 1.5 + r * 1.9, 0.27, -HALL.d / 2 + 0.85 + (i * (HALL.d - 1.7)) / (PER_ROW - 1)));

    // what the building is for
    const racks = (h.racksAt = sub('racks', hx, HALL_Z));
    h.rows = new THREE.InstancedMesh(new THREE.BoxGeometry(6.7, 0.32, 0.16), [rowSide, rowSide, rowTop, rowSide, rowSide, rowSide], ROWS);
    h.rows.frustumCulled = false;
    reg(h.rows, racks, { shadow: false });
    h.rowAt = [];
    for (let i = 0; i < ROWS; i++) h.rowAt.push(v(0, 0.28, -HALL.d / 2 + 0.75 + Math.floor(i / 2) * 0.94 + (i % 2) * 0.3));

    // the network over the rows: one tray down the middle, a branch to every pair
    const net = (h.net = sub('net', hx, HALL_Z));
    const np = [v(0, 0.62, -HALL.d / 2 + 0.6), v(0, 0.62, HALL.d / 2 + 2.9)];
    for (let i = 0; i < ROWS / 2; i++) {
      const z = -HALL.d / 2 + 0.9 + i * 0.94;
      np.push(v(-3.2, 0.62, z), v(3.2, 0.62, z));
    }
    h.netLines = lines(net, np, netMat);
    return h;
  });

  // shared cooling: a tank of chilled water and its pump house, on a loop past every hall
  const coolShared = sub('cooling');
  const tank = cyl(coolShared, 2.0, 1.9, TANK.x, 0.97, TANK.z, M('cooling', 0xdfe6ea, { roughness: 0.5, metalness: 0.2 }), { edges: true, seg: 28 });
  const pumpHouse = box(coolShared, 3.2, 1.0, 2.2, TANK.x + 3.9, 0.52, TANK.z, M('cooling', 0xf4f6f5, { roughness: 0.7 }));
  const loop = box(coolShared, TANK.x - HALL_X[0] - 4.4, 0.26, 0.26, (TANK.x + HALL_X[0] + 4.4) / 2 - 1, 0.3, HALL_Z + HALL.d / 2 + 1.6, pipeMat, { edge: softEdge });
  const loopDrop = box(coolShared, 0.26, 0.26, TANK.z - HALL_Z - HALL.d / 2 - 1.6, TANK.x - 1.9, 0.3, (TANK.z + HALL_Z + HALL.d / 2 + 1.6) / 2, pipeMat, { edge: softEdge });

  // the way in: offices, and the room where the outside fiber meets the site's own
  const admin = box(sub('shell'), 4.6, 0.95, 2.6, GATE_X + 4.4, 0.49, 20.4, sm.wall);
  const netShared = sub('net');
  const meetMe = box(netShared, 1.9, 0.8, 1.9, GATE_X - 2.6, 0.42, 20.4, netBox);
  const lateral = lines(
    netShared,
    [v(GATE_X - 2.6, 0.62, ROAD_Z - 2), v(GATE_X - 2.6, 0.62, 21.4), v(GATE_X - 2.6, 0.62, 19.4), v(GATE_X - 2.6, 0.62, HALL_Z + HALL.d / 2 + 2.9), v(HALL_X[0], 0.62, HALL_Z + HALL.d / 2 + 2.9), v(HALL_X[3], 0.62, HALL_Z + HALL.d / 2 + 2.9)],
    netMat
  );

  // ---------- building it: a crane, and trucks on the road ----------
  const crane = new THREE.Group();
  site.add(crane);
  {
    const mast = [];
    for (const [dx, dz] of [[-0.25, -0.25], [0.25, -0.25], [0.25, 0.25], [-0.25, 0.25]]) mast.push(v(dx, 0, dz), v(dx, 5.6, dz));
    for (let y = 0.7; y < 5.6; y += 0.7) mast.push(v(-0.25, y, -0.25), v(0.25, y - 0.7, -0.25), v(0.25, y, 0.25), v(-0.25, y - 0.7, 0.25));
    lines(crane, mast, inkLine(0.85));
    const jib = new THREE.Group();
    jib.position.y = 5.6;
    lines(jib, [v(-2.2, 0, 0), v(7.5, 0, 0), v(-2.2, 0, 0), v(0, 1.2, 0), v(0, 1.2, 0), v(7.5, 0, 0), v(0, 0, 0), v(0, 1.2, 0), v(5.2, 0, 0), v(5.2, -3.2, 0)], inkLine(0.85));
    box(jib, 0.9, 0.5, 0.5, -1.9, -0.1, 0, solid(0x4d565f), { edges: false, pick: false });
    box(jib, 0.5, 0.3, 0.5, 5.2, -3.3, 0, solid(C.yellow), { edges: false, pick: false });
    crane.add(jib);
    crane.userData.jib = jib;
  }
  const trucks = [];
  {
    const body = solid(0xf4f6f5, { roughness: 0.7 });
    const cab = solid(0x3d444b, { roughness: 0.6 });
    for (let i = 0; i < 5; i++) {
      const t = new THREE.Group();
      box(t, 1.5, 0.42, 0.34, 0.1, 0.33, 0, body, { edge: softEdge, pick: false });
      box(t, 0.36, 0.34, 0.32, 1.06, 0.24, 0, cab, { edges: false, pick: false });
      site.add(t);
      trucks.push(t);
    }
  }
  // power on the move: beads of light along the feeders to every hall that is live
  const beads = new THREE.InstancedMesh(new THREE.SphereGeometry(0.2, 10, 8), new THREE.MeshBasicMaterial({ color: C.yellow }), 40);
  beads.raycast = () => {};
  beads.frustumCulled = false;
  layers.grid.add(beads);

  // ---------- soil borings: where the ground is tested before anyone builds on it ----------
  const borings = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.14, 0.14, 1.1, 8), solid(C.bad, { roughness: 0.6 }), HALL_X.length * 4);
  HALL_X.forEach((x, k) => {
    [[-3.4, -5], [3.4, -5], [-3.4, 5], [3.4, 5]].forEach(([dx, dz], i) => borings.setMatrixAt(k * 4 + i, m4.makeTranslation(x + dx, 0.55, HALL_Z + dz)));
  });
  borings.raycast = () => {};
  land.add(borings);

  // taken apart, thin lines tie each lifted piece back to the ground it stands on
  const guideMat = new THREE.LineBasicMaterial({ color: C.ink, transparent: true, opacity: 0, depthWrite: false });
  const guides = [];
  const guide = (layer, pts) => {
    const g = lines(site, pts.flatMap(([x, z]) => [v(x, 0, z), v(x, 1, z)]), guideMat);
    g.userData.lift = LIFT[layer];
    guides.push(g);
  };
  HALL_X.forEach((x) => guide('shell', [[x - HALL.w / 2, HALL_Z - HALL.d / 2], [x + HALL.w / 2, HALL_Z - HALL.d / 2], [x - HALL.w / 2, HALL_Z + HALL.d / 2], [x + HALL.w / 2, HALL_Z + HALL.d / 2]]));
  guide('grid', [[SUB.x - SUB.w / 2, SUB.z - SUB.d / 2], [SUB.x + SUB.w / 2, SUB.z - SUB.d / 2], [SUB.x - SUB.w / 2, SUB.z + SUB.d / 2], [SUB.x + SUB.w / 2, SUB.z + SUB.d / 2]]);
  guide('onsite', [[PLANT.x - PLANT.w / 2, PLANT.z - PLANT.d / 2], [PLANT.x + PLANT.w / 2, PLANT.z - PLANT.d / 2], [PLANT.x - PLANT.w / 2, PLANT.z + PLANT.d / 2], [PLANT.x + PLANT.w / 2, PLANT.z + PLANT.d / 2]]);

  // =============================== state ===============================
  const HALL_DONE = { slab: 1, frame: 1, walls: 1, roof: 1, gear: 1, chill: 1, racks: 1, net: 1, lit: 1, open: 0, ghost: false };
  const HALL_NONE = { slab: 0, frame: 0, walls: 0, roof: 0, gear: 0, chill: 0, racks: 0, net: 0, lit: 0, open: 0, ghost: false };
  /** One hall from a single dial: slab, frame, walls, roof, then what goes in and around it. */
  const hallAt = (p) => ({
    slab: span(p, 0, 0.08),
    frame: span(p, 0.08, 0.3),
    walls: span(p, 0.28, 0.48),
    roof: span(p, 0.46, 0.56),
    gear: span(p, 0.5, 0.72),
    chill: span(p, 0.6, 0.84),
    racks: span(p, 0.8, 0.94),
    net: span(p, 0.84, 0.94),
    lit: span(p, 0.95, 1),
    open: 0,
    ghost: false,
  });
  const blank = () => ({
    explode: 0,
    boundary: 0,
    plan: 0,
    stamps: {},
    sub: 0,
    subGhost: false,
    plant: 0,
    plantGhost: false,
    cool: 0,
    roads: 0,
    halls: [HALL_NONE, HALL_NONE, HALL_NONE, HALL_NONE],
    hl: {},
    borings: 0,
    traffic: 0,
    craneAt: -1,
  });
  const view = { mode: 'hero', u: 0, st: blank(), hover: null, selected: null };
  const readout = { phase: 0, done: 0, now: -1 };

  function applyHall(h, s) {
    h.slab.visible = s.slab > 0.001 && !s.ghost;
    h.slab.scale.y = Math.max(0.01, s.slab);
    ghost(h.shell, s.ghost);
    ghost(h.yard, s.ghost);
    ghost(h.cool, s.ghost);
    // the frame goes up first and is hidden again behind its own walls
    h.frame.visible = !s.ghost && s.frame > 0.001 && s.walls < 0.999;
    h.frame.scale.y = Math.max(0.001, easeOutCubic(s.frame));
    h.walls.visible = s.walls > 0.001;
    h.walls.scale.y = Math.max(0.001, s.walls);
    const open = easeInOutCubic(s.open);
    h.roof.visible = s.roof > 0.001 && open < 0.97;
    h.roof.position.y = (1 - easeOutCubic(s.roof)) * 4 + open * 26;
    h.yardPad.visible = s.gear > 0.001;
    h.gear.forEach((g, i) => drop(g, span(s.gear, (i / h.gear.length) * 0.7, (i / h.gear.length) * 0.7 + 0.3)));
    h.main.visible = s.chill > 0.02;
    h.main.scale.z = Math.max(0.001, span(s.chill, 0, 0.3));
    const nc = s.chill * (PER_ROW * 2);
    h.chillAt.forEach((p, i) => {
      const e = clamp(nc - i);
      if (e <= 0) return h.chillers.setMatrixAt(i, hidden);
      h.chillers.setMatrixAt(i, m4.makeTranslation(p.x, p.y + (1 - easeOutCubic(e)) * 2.5, p.z));
    });
    h.chillers.instanceMatrix.needsUpdate = true;
    const nr = s.racks * ROWS;
    h.rowAt.forEach((p, i) => {
      const e = clamp(nr - i);
      if (e <= 0) return h.rows.setMatrixAt(i, hidden);
      h.rows.setMatrixAt(i, m4.makeTranslation(p.x + (1 - easeOutCubic(e)) * -7, p.y, p.z));
    });
    h.rows.instanceMatrix.needsUpdate = true;
    h.rows.visible = s.racks > 0.001;
    h.netLines.visible = s.net > 0.5;
    h.lit = s.lit;
    h.liveMat.emissiveIntensity = s.lit * 2.2;
  }

  function apply(st) {
    view.st = st;
    // ----- taken apart: each layer lifts by its own height -----
    for (const id of LAYERS) layers[id].position.y = LIFT[id] * st.explode;
    guideMat.opacity = 0.34 * smoothstep(0.1, 0.6, st.explode);
    for (const g of guides) {
      g.visible = st.explode > 0.02;
      g.scale.y = Math.max(0.001, g.userData.lift * st.explode);
    }

    // ----- the parcel line -----
    boundary.visible = st.boundary > 0.001;
    boundary.geometry.setDrawRange(0, Math.round(st.boundary * 120) * 2);
    stakes.forEach((g, i) => (g.visible = st.boundary > i * 0.25 + 0.002));
    const zoned = st.stamps.zoning || 0;
    boundaryMat.color.setHex(C.ink).lerp(_c.setHex(C.good), zoned);

    // ----- the plan on the ground -----
    for (const [id, set] of Object.entries(plan)) {
      const stamped = st.stamps[id] || 0;
      for (const l of set) {
        l.visible = st.plan > 0.01;
        l.material.opacity = st.plan * 0.9;
        l.material.color.setHex(PLAN_COLOR).lerp(_c.setHex(C.good), stamped);
        l.material.gapSize = 0.55 * (1 - stamped);
      }
    }

    // ----- corridors of light -----
    for (const [id, m] of Object.entries(HL)) {
      const a = st.hl[id] || 0;
      m.visible = a > 0.005;
      m.material.opacity = a * 0.42;
    }
    for (const id of Object.keys(BOLD)) {
      const a = st.hl[id] || 0;
      BOLD[id].visible = a > 0.01;
      boldMat[id].opacity = Math.min(1, a * 1.1);
    }
    borings.visible = st.borings > 0.01;
    borings.scale.y = Math.max(0.01, st.borings);

    // ----- site roads -----
    siteRoads.visible = st.roads > 0.01;
    siteRoads.scale.set(1, 1, 1);
    siteRoads.position.y = (st.roads - 1) * 0.06;

    // ----- route A: the substation -----
    const sg = st.subGhost;
    ghost(grid, sg);
    const sp = st.sub;
    grid.visible = sp > 0.001;
    subPad.visible = sp > 0.001;
    subGear.forEach((g, i) => drop(g, span(sp, 0.12 + i * 0.08, 0.36 + i * 0.08)));
    drop(subHouse, span(sp, 0.4, 0.6));
    gantry.visible = sp > 0.3;
    gantry.scale.y = Math.max(0.001, easeOutCubic(span(sp, 0.3, 0.6)));
    tap.visible = sp > 0.6;
    tap.geometry.setDrawRange(0, Math.round(span(sp, 0.6, 0.86) * 30) * 2);
    feeders.visible = sp > 0.84 && !sg;
    feeders.scale.x = 1;

    // ----- route B: the plant -----
    ghost(onsite, st.plantGhost);
    const pp = st.plant;
    onsite.visible = pp > 0.001;
    plantPad.visible = pp > 0.001;
    gensets.forEach((g, i) => drop(g, span(pp, 0.1 + i * 0.07, 0.3 + i * 0.07)));
    batteries.forEach((b, i) => drop(b, span(pp, 0.5 + i * 0.04, 0.7 + i * 0.04)));
    for (const m of [gasTap, gasMeter]) {
      m.visible = pp > 0.8;
      if (st.plantGhost) m.visible = pp > 0.8;
    }
    plantFeed.visible = pp > 0.9 && !st.plantGhost;

    // ----- shared cooling -----
    const cp = st.cool;
    drop(tank, span(cp, 0, 0.4));
    drop(pumpHouse, span(cp, 0.2, 0.6));
    loop.visible = loopDrop.visible = cp > 0.5;
    loop.scale.x = Math.max(0.001, span(cp, 0.5, 1));

    // ----- the halls -----
    halls.forEach((h, k) => applyHall(h, st.halls[k]));
    const anyShell = st.halls.some((s) => s.walls > 0.5 && !s.ghost);
    admin.visible = anyShell;
    meetMe.visible = lateral.visible = st.halls.some((s) => s.net > 0.5);

    // ----- the work itself -----
    crane.visible = st.craneAt >= 0;
    if (st.craneAt >= 0) crane.position.set(HALL_X[st.craneAt] - 5.6, 0, HALL_Z - 1);
    for (const t of trucks) t.visible = st.traffic > 0.5;
  }
  const _c = new THREE.Color();

  // ---------- what each step of the journey shows ----------
  const DONE4 = [HALL_DONE, HALL_DONE, HALL_DONE, HALL_DONE];
  const GHOST_HALL = { ...HALL_DONE, slab: 0, racks: 0, net: 0, lit: 0, frame: 0, ghost: true };
  // when each of the eight checks is made: [starts, is passed]
  const CHECKS = Array.from({ length: 8 }, (_, i) => [0.05 + i * 0.112, 0.05 + i * 0.112 + 0.085]);
  // the five permissions, in the order they are asked for
  const PERMITS = [0.14, 0.3, 0.46, 0.62, 0.78];
  const BUILD = { work: 0.14, shell: 0.36, power: 0.58, cool: 0.74, fit: 0.92 };
  const PHASE = [0.06, 0.36, 0.66, 0.95];
  // when each way of holding the land is named, and when the last is done with
  const HOLD = [0.07, 0.27, 0.46, 0.64, 0.82];

  const MODES = {
    // found: the list of what a site needs, gone down one at a time. The land itself, then
    // the four things running past it. Each stays on, fainter, and at the end all are lit.
    land(u, st) {
      const ids = ['land', 'power', 'gas', 'fiber', 'water'];
      const all = smoothstep(LAND[5], LAND[5] + 0.05, u);
      let now = -1;
      let done = 0;
      ids.forEach((id, i) => {
        const met = smoothstep(LAND[i], LAND[i] + 0.04, u);
        const own = met * (1 - smoothstep(LAND[i + 1] - 0.03, LAND[i + 1] + 0.01, u));
        st.hl[id] = id === 'land' ? own * 0.8 : Math.max(own, met * 0.4, all);
        if (u >= LAND[i]) now = i;
        if (u >= LAND[i + 1] - 0.02) done = i + 1;
      });
      readout.done = done;
      readout.now = done === ids.length ? -1 : now;
      readout.phase = 'x';
    },
    // checked: eight questions, in the order they kill deals
    audit(u, st) {
      let now = -1;
      let done = 0;
      CHECKS.forEach(([a, b], i) => {
        if (u >= a) now = i;
        if (u >= b) done = i + 1;
      });
      const on = (i) => bump(u, CHECKS[i][0], CHECKS[i][0] + 0.112, 0.02);
      st.hl = { power: on(0), homes: on(2), water: on(3), fiber: on(4), pads: on(5) * 0.6 };
      st.boundary = span(u, CHECKS[1][0], CHECKS[1][1]);
      st.borings = on(5);
      st.traffic = +(u > CHECKS[6][0]);
      readout.phase = now < 0 ? 'start' : done === 8 ? 'done' : `c${now}`;
      readout.done = done;
      readout.now = done === 8 ? -1 : now;
    },
    // held: the line is staked, and the four ways of holding it are gone through in turn.
    // The land lights up as each is named. Then the plan is drawn on it.
    option(u, st) {
      st.boundary = 1;
      st.plan = smoothstep(HOLD[4] + 0.02, 0.98, u);
      let now = -1;
      let done = 0;
      let lit = 0;
      for (let i = 0; i < 4; i++) {
        if (u >= HOLD[i]) now = i;
        if (u >= HOLD[i + 1]) done = i + 1;
        lit = Math.max(lit, bump(u, HOLD[i], HOLD[i] + 0.09, 0.03));
      }
      st.hl = { land: lit * 0.7 };
      readout.done = done;
      readout.now = done === 4 ? -1 : now;
      readout.phase = u < HOLD[4] ? 'option' : 'plan';
    },
    // two ways to get the power, tried on the plan before either is built
    power(u, st) {
      st.boundary = 1;
      st.plan = 1;
      st.subGhost = st.plantGhost = true;
      st.sub = span(u, 0.1, 0.42);
      st.plant = span(u, 0.5, 0.82);
      st.hl = { power: bump(u, 0.08, 0.46), gas: bump(u, 0.48, 0.86) };
      readout.phase = u < 0.09 ? 'plan' : u < 0.47 ? 'grid' : u < 0.86 ? 'own' : 'both';
    },
    // who has to say yes: each part of the plan is stamped in turn
    permits(u, st) {
      st.boundary = 1;
      st.plan = 1;
      st.subGhost = st.plantGhost = true;
      st.sub = st.plant = 1;
      const g = smoothstep(0.02, 0.12, u);
      st.halls = st.halls.map(() => ({ ...GHOST_HALL, walls: g, roof: g, gear: g, chill: g }));
      const stamp = (i) => smoothstep(PERMITS[i], PERMITS[i] + 0.05, u);
      st.stamps = { zoning: stamp(0), halls: stamp(1), plant: stamp(2), tank: stamp(3), tap: stamp(4), sub: stamp(1) };
      let done = 0;
      PERMITS.forEach((t, i) => u >= t + 0.04 && (done = i + 1));
      readout.done = done;
      readout.now = done === 5 ? -1 : done;
      readout.phase = done === 5 ? 'done' : `p${done}`;
    },
    // built: the first hall and everything the site shares
    build(u, st) {
      st.boundary = 1;
      st.stamps = { zoning: 1 };
      st.plan = 1 - smoothstep(BUILD.shell, BUILD.power, u) * 0.75;
      st.traffic = 1;
      st.roads = span(u, 0.02, 0.1);
      const work = span(u, 0.03, BUILD.work);
      const shell = span(u, BUILD.work, BUILD.shell);
      const power = span(u, BUILD.shell, BUILD.power);
      const cool = span(u, BUILD.power, BUILD.cool);
      const fit = span(u, BUILD.cool, BUILD.fit);
      st.sub = Math.max(0.12 * work, power);
      st.plant = Math.max(0.1 * work, span(power, 0.25, 1));
      st.cool = cool;
      st.halls = st.halls.map((_, k) => {
        if (k) return { ...HALL_NONE, slab: span(work, 0.2 + k * 0.15, 0.5 + k * 0.15) };
        return {
          ...HALL_NONE,
          slab: span(work, 0.1, 0.5),
          frame: span(shell, 0, 0.45),
          walls: span(shell, 0.4, 0.78),
          roof: span(shell, 0.78, 1),
          gear: span(power, 0.1, 0.6),
          chill: span(cool, 0.1, 1),
          open: bump(fit, 0.02, 0.98, 0.16),
          racks: span(fit, 0.2, 0.74),
          net: span(fit, 0.6, 0.8),
          lit: span(u, BUILD.fit + 0.01, 0.985),
        };
      });
      st.craneAt = u > BUILD.work - 0.02 && u < BUILD.shell + 0.03 ? 0 : -1;
      readout.phase = u < 0.03 ? 'start' : u < BUILD.work ? 'work' : u < BUILD.shell ? 'shell' : u < BUILD.power ? 'power' : u < BUILD.cool ? 'cool' : u < BUILD.fit ? 'fit' : 'test';
    },
    // handed over a hall at a time: the rent starts with each one
    phases(u, st) {
      st.boundary = 1;
      st.stamps = { zoning: 1 };
      st.traffic = 1;
      st.roads = st.sub = st.plant = st.cool = 1;
      st.plan = 0.25 * (1 - span(u, PHASE[2], PHASE[3]));
      let live = 1;
      st.halls = st.halls.map((_, k) => {
        if (!k) return HALL_DONE;
        const p = span(u, PHASE[k - 1], PHASE[k]);
        if (p >= 1) live++;
        if (p > 0.02 && p < 0.5) st.craneAt = k;
        return hallAt(p);
      });
      readout.phase = `live${live}`;
      readout.live = live;
    },
  };

  function set(mode, u) {
    view.mode = mode;
    view.u = u;
    const st = blank();
    readout.done = 0;
    readout.now = -1;
    MODES[mode](u, st);
    apply(st);
  }

  /** The hero: the finished campus, lifted apart by layer. */
  function setExplode(e) {
    view.mode = 'hero';
    const st = blank();
    st.explode = e;
    st.plan = smoothstep(0.05, 0.5, e) * 0.8;
    st.boundary = 1;
    st.stamps = { zoning: 1 };
    st.roads = st.sub = st.plant = st.cool = 1;
    st.halls = DONE4;
    apply(st);
  }

  // ---------- pointing at a layer ----------
  function paint() {
    for (const id of LAYERS) {
      const k = id === view.selected ? 0.42 : id === view.hover ? 0.26 : 0;
      for (const m of layerMats[id]) m.emissiveIntensity = k;
    }
  }
  const ANCHOR = {
    shell: v(HALL_X[0] - 2, HALL.h + 0.3, HALL_Z + 4),
    net: v(HALL_X[1], 0.7, HALL_Z + HALL.d / 2 + 2.9),
    racks: v(HALL_X[2] + 2, 0.5, HALL_Z + 2),
    cooling: v(HALL_X[3] + HALL.w / 2 + 2.6, 0.6, HALL_Z + 3),
    gear: v(HALL_X[3] + 2.9, 1.2, HALL_Z - HALL.d / 2 - 1.6),
    onsite: v(PLANT.x + 4.2, 3.2, PLANT.z + 6),
    grid: v(SUB.x + 2.8, 3.0, SUB.z - 1.2),
    land: v(46, 0.1, 30),
  };
  const FOCUS = {
    shell: v(-8, 1, 6),
    net: v(-10, 0.6, 12),
    racks: v(-8, 0.4, 6),
    cooling: v(4, 0.5, 10),
    gear: v(-8, 0.8, -3),
    onsite: v(PLANT.x - 4, 1.2, PLANT.z),
    grid: v(SUB.x + 4, 1.2, SUB.z + 2),
    land: v(0, 0, 4),
  };
  const _w = new V3();
  const toWorld = (id, p) => layers[id].localToWorld(_w.copy(p));

  // ---------- where the camera stands ----------
  const W = (x, y, z) => v(x * S, y * S, z * S);
  const at = (p, yaw, pitch, dist, side = 0.034) => ({ tx: p.x, ty: p.y, tz: p.z, yaw, pitch, dist, side });
  const VIEW = {
    wide: at(W(0, 0, 2), 0.5, 0.56, 55),
    wide2: at(W(0, 0, 2), 0.72, 0.52, 53),
    wide3: at(W(0, 0, 2), 0.34, 0.6, 55),
    // high enough to read the site like a map
    map: at(W(0, 0, 3), 0.4, 0.84, 51),
    map2: at(W(0, 0, 3), 0.58, 0.78, 50),
    high: at(W(0, 0, 0), 0.5, 0.86, 56),
    line: at(W(-22, 2, -26), 0.86, 0.36, 30),
    pipe: at(W(42, 0, -6), -0.36, 0.5, 34),
    road: at(W(-4, 0, 28), 0.3, 0.4, 32),
    creek: at(W(-44, 0, 22), 1.1, 0.5, 30),
    homes: at(W(18, 0, 34), 0.2, 0.44, 30),
    pads: at(W(-8, 0, 5), 0.5, 0.74, 34),
    sub: at(W(SUB.x + 6, 1, SUB.z + 2), 0.8, 0.46, 24),
    plant: at(W(PLANT.x - 6, 1, PLANT.z + 1), -0.34, 0.5, 28),
    hall: at(W(HALL_X[0] + 2, 1, HALL_Z - 1), 0.62, 0.5, 21),
    hallN: at(W(HALL_X[0] + 1, 1, HALL_Z - 5), 0.5, 0.56, 20),
    hallE: at(W(HALL_X[0] + 4, 0.6, HALL_Z + 1), -0.5, 0.5, 20),
    hallIn: at(W(HALL_X[0], 0.6, HALL_Z), 0.5, 0.86, 15),
    four: at(W(-8, 0.5, 4), 0.56, 0.5, 40),
    four2: at(W(-6, 0.5, 4), 0.3, 0.46, 42),
  };
  const KEYS = {
    land: [[0, 'wide'], [LAND[0] + 0.06, 'map'], [LAND[5], 'map2'], [1, 'wide2']],
    audit: [
      [0, 'wide2'],
      [CHECKS[0][0] + 0.03, 'line'],
      [CHECKS[1][0], 'line'],
      [CHECKS[1][0] + 0.05, 'high'],
      [CHECKS[2][0], 'high'],
      [CHECKS[2][0] + 0.05, 'homes'],
      [CHECKS[3][0], 'homes'],
      [CHECKS[3][0] + 0.05, 'creek'],
      [CHECKS[4][0], 'creek'],
      [CHECKS[4][0] + 0.05, 'road'],
      [CHECKS[5][0], 'road'],
      [CHECKS[5][0] + 0.05, 'pads'],
      [CHECKS[6][0], 'pads'],
      [CHECKS[6][0] + 0.05, 'homes'],
      [CHECKS[7][0], 'homes'],
      [CHECKS[7][0] + 0.06, 'wide'],
      [1, 'wide'],
    ],
    option: [[0, 'wide'], [1, 'wide3']],
    power: [[0, 'wide3'], [0.08, 'wide3'], [0.2, 'sub'], [0.4, 'sub'], [0.56, 'plant'], [0.8, 'plant'], [0.94, 'wide'], [1, 'wide']],
    permits: [[0, 'wide'], [0.12, 'high'], [PERMITS[1] - 0.02, 'high'], [PERMITS[1] + 0.06, 'pads'], [PERMITS[2] - 0.02, 'pads'], [PERMITS[2] + 0.06, 'plant'], [PERMITS[4] + 0.08, 'plant'], [0.96, 'wide2'], [1, 'wide2']],
    build: [
      [0, 'wide2'],
      [BUILD.work - 0.03, 'wide'],
      [BUILD.work + 0.05, 'hall'],
      [BUILD.shell - 0.02, 'hall'],
      [BUILD.shell + 0.05, 'sub'],
      [BUILD.shell + 0.11, 'sub'],
      [BUILD.shell + 0.16, 'hallN'],
      [BUILD.power - 0.02, 'hallN'],
      [BUILD.power + 0.05, 'hallE'],
      [BUILD.cool - 0.02, 'hallE'],
      [BUILD.cool + 0.05, 'hallIn'],
      [BUILD.fit - 0.03, 'hallIn'],
      [BUILD.fit + 0.04, 'hall'],
      [1, 'four'],
    ],
    phases: [[0, 'four'], [1, 'four2']],
  };
  function pose(mode, u, out, narrow = false) {
    const keys = KEYS[mode];
    let i = 0;
    while (i < keys.length - 2 && u > keys[i + 1][0]) i++;
    const a = VIEW[keys[i][1]];
    const b = VIEW[keys[i + 1][1]];
    const k = easeInOutCubic(span(u, keys[i][0], keys[i + 1][0]));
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
  const T = (id, text, p, dir, from, to) => ({ id, text, at: W(p[0], p[1], p[2]), dir, from, to });
  const TAGS = {
    land: [
      { ...T('land', '130 acres here: 920 by 550 metres', [14, 0.3, 2], 'n', 0.02, 1.01), big: 'Land', color: KEY.land },
      { ...T('power', 'a 345,000-volt line', [-12, 7.4, LINE_Z], 'n', LAND[1] + 0.03, 1.01), big: 'Power', color: KEY.power },
      { ...T('gas', 'a pipeline, buried', [PIPE_X, 0.8, 4], 'w', LAND[2] + 0.03, 1.01), big: 'Gas', color: KEY.gas },
      { ...T('fiber', 'long-haul cable, along the road', [2, 0.6, ROAD_Z - 2], 'n', LAND[3] + 0.03, 1.01), big: 'Fiber', color: KEY.fiber },
      { ...T('water', 'a creek, and the ground it floods', [-57, 0.5, 14], 'e', LAND[4] + 0.03, 1.01), big: 'Water', color: KEY.water },
    ],
    audit: [
      T('a0', 'Is there room on this line, in writing?', [-12, 6.8, LINE_Z], 'n', CHECKS[0][0], CHECKS[1][0]),
      T('a1', 'The parcel: who owns it, and what may be built', [0, 0.3, PARCEL.z0], 'n', CHECKS[1][0], CHECKS[2][0]),
      T('a2', 'The neighbours', [20, 1.4, 40], 'n', CHECKS[2][0], CHECKS[3][0]),
      T('a3', 'Water, and how little the design can need', [-55, 0.4, 16], 'n', CHECKS[3][0], CHECKS[4][0]),
      T('a4', 'Fiber, two ways out', [-2, 0.4, ROAD_Z - 2], 'n', CHECKS[4][0], CHECKS[5][0]),
      T('a5', 'Soil borings where the halls will stand', [HALL_X[1], 1.4, HALL_Z], 'n', CHECKS[5][0], CHECKS[6][0]),
      T('a6', 'Crews within a drive', [30, 0.8, ROAD_Z], 'n', CHECKS[6][0], CHECKS[7][0]),
    ],
    option: [
      { ...T('o0', 'held for a fee, not bought', [-1, 0.4, -6], 'n', HOLD[0], HOLD[1]), big: 'Option' },
      { ...T('o1', 'bought, all 130 acres', [-1, 0.4, -6], 'n', HOLD[1], HOLD[2]), big: 'Purchase' },
      { ...T('o2', 'rented: the owner keeps the title', [-1, 0.4, -6], 'n', HOLD[2], HOLD[3]), big: 'Ground lease' },
      { ...T('o3', 'the owner takes a share', [-1, 0.4, -6], 'n', HOLD[3], HOLD[4]), big: 'Partnership' },
      T('plan', 'The site plan', [HALL_X[1], 0.3, HALL_Z], 'n', HOLD[4] + 0.08, 1.01),
    ],
    power: [
      T('a', 'Route A: a substation on the grid', [SUB.x, 3.4, SUB.z - 4], 'n', 0.14, 0.47),
      T('b', 'Route B: a gas plant on the site', [PLANT.x + 4.2, 3.5, PLANT.z - 13], 'n', 0.52, 0.86),
      T('bat', 'Batteries, to steady it', [PLANT.x - 5.2, 1.1, PLANT.z + 9], 'e', 0.7, 0.86),
    ],
    permits: [
      T('z', 'Zoning: the county', [PARCEL.x1, 0.4, PARCEL.z0], 'n', PERMITS[0], PERMITS[1]),
      T('b', 'Building and electrical permits', [HALL_X[2], 1.8, HALL_Z - 2], 'n', PERMITS[1], PERMITS[2]),
      T('a', 'Air permit: the state', [PLANT.x + 4.2, 3.5, PLANT.z - 13], 'n', PERMITS[2], PERMITS[3]),
      T('w', 'Water', [TANK.x, 0.6, TANK.z], 'e', PERMITS[3], PERMITS[4]),
      T('g', 'Gas connection: the pipeline company', [PIPE_X - 5, 0.5, PLANT.z + 14], 'n', PERMITS[4], 0.95),
    ],
    build: [
      T('slab', 'Slabs for all four halls', [HALL_X[1], 0.3, HALL_Z], 'n', 0.07, BUILD.work),
      T('frame', 'Steel frame, then wall panels', [HALL_X[0] - 4, 1.6, HALL_Z + 4], 'n', BUILD.work + 0.05, BUILD.shell - 0.03),
      T('sub', 'Substation', [SUB.x, 3.4, SUB.z - 4], 'n', BUILD.shell + 0.05, BUILD.shell + 0.12),
      T('tx', 'Transformers', [HALL_X[0] + 2.9, 1.4, HALL_Z - HALL.d / 2 - 1.6], 'e', BUILD.shell + 0.16, BUILD.power),
      T('sw', 'Switchgear', [HALL_X[0] - 3.8, 1.5, HALL_Z - HALL.d / 2 - 4.5], 'n', BUILD.shell + 0.17, BUILD.power),
      T('gen', 'Backup generators', [HALL_X[0] + 3.3, 0.9, HALL_Z - HALL.d / 2 - 7.4], 'e', BUILD.shell + 0.18, BUILD.power),
      T('ch', 'Chillers', [HALL_X[0] + HALL.w / 2 + 3.4, 0.7, HALL_Z + 4], 'e', BUILD.power + 0.06, BUILD.cool),
      T('main', 'Water main', [HALL_X[0] + HALL.w / 2 + 0.34, 0.6, HALL_Z - 4], 'n', BUILD.power + 0.06, BUILD.cool),
      T('rows', 'Racks, row by row', [HALL_X[0] - 1, 0.6, HALL_Z - 2], 'n', BUILD.cool + 0.08, BUILD.fit - 0.03),
      T('live', 'Hall 1, live', [HALL_X[0], HALL.h + 0.5, HALL_Z + HALL.d / 2], 'n', BUILD.fit + 0.04, 1.01),
    ],
    phases: HALL_X.map((x, k) => T(`h${k}`, `Hall ${k + 1}`, [x, HALL.h + 0.6, HALL_Z - 5.6], 'n', k ? PHASE[k] - 0.02 : 0, 1.01)),
  };

  setExplode(0);

  return {
    group,
    groundY: -0.9 * S - 0.005,
    pickables,
    readout,
    set,
    setExplode,
    pose,
    night: () => 0,
    tagsAt: (mode, u) => (TAGS[mode] || []).filter((t) => u >= t.from && u < t.to),
    /**
     * Before the scene is made ready out of sight (see ObjStage.warm): put on what it
     * only wears later in the story, the ghosts. Returns the way back.
     */
    unseen() {
      const solid = [...ghostable].filter((obj) => !obj.userData.ghost);
      for (const obj of solid) ghost(obj, true);
      return () => solid.forEach((obj) => ghost(obj, false));
    },
    setHover(id) {
      if (view.hover === id) return;
      view.hover = id;
      paint();
    },
    setSelected(id) {
      if (view.selected === id) return;
      view.selected = id;
      paint();
    },
    /** Where a layer's label points, on screen. */
    anchorOf: (id, stage) => stage.project(toWorld(id, ANCHOR[id]), {}),
    /** Where the camera looks to show a layer. */
    focus: (id) => toWorld(id, FOCUS[id]).clone(),
    center: () => v(0, LIFT.shell * S * 0.4 * view.st.explode, 0.3),
    update(time) {
      // the crane turns, trucks come and go, and power runs to every hall that is live
      if (crane.visible) crane.userData.jib.rotation.y = Math.sin(time * 0.35) * 1.1 + 0.6;
      trucks.forEach((t, i) => {
        if (!t.visible) return;
        const dir = i % 2 ? -1 : 1;
        const x = ((((time * (2.2 + i * 0.3) + i * 31) % 132) + 132) % 132) - 66;
        t.position.set(dir * x, 0, ROAD_Z + dir * 0.55);
        t.rotation.y = dir > 0 ? 0 : Math.PI;
      });
      FLOW.forEach((f, k) => {
        const a = view.st.hl[f.id] || 0;
        for (let i = 0; i < PER_FLOW; i++) {
          if (a < 0.3) {
            flow.setMatrixAt(k * PER_FLOW + i, hidden);
            continue;
          }
          let d = (((time * f.speed + (i * f.total) / PER_FLOW) % f.total) + f.total) % f.total;
          let seg = 0;
          while (seg < f.lens.length - 1 && d > f.lens[seg]) d -= f.lens[seg++];
          _w.copy(f.path[seg]).lerp(f.path[seg + 1], d / f.lens[seg]);
          const sc = 0.55 + 0.45 * a;
          flow.setMatrixAt(k * PER_FLOW + i, m4.makeScale(sc, sc, sc).setPosition(_w.x, _w.y, _w.z));
        }
      });
      flow.instanceMatrix.needsUpdate = true;
      flow.visible = view.st.explode < 0.02;
      let n = 0;
      const st = view.st;
      halls.forEach((h, k) => {
        if (h.lit < 0.5) return;
        // from the substation, along the trench, and down into the hall's yard
        const path = [v(SUB.x, 0.35, FEED_Z - 3.4), v(SUB.x, 0.35, FEED_Z), v(h.x, 0.35, FEED_Z), v(h.x, 0.35, FEED_Z + 3.6)];
        const lens = [3.4, Math.abs(h.x - SUB.x), 3.6];
        const total = lens[0] + lens[1] + lens[2];
        const count = Math.min(10, 3 + Math.round(total / 6));
        for (let i = 0; i < count && n < 40; i++) {
          let d = (((time * 5 + (i * total) / count + k * 1.7) % total) + total) % total;
          let s = 0;
          while (s < 2 && d > lens[s]) d -= lens[s++];
          _w.copy(path[s]).lerp(path[s + 1], d / lens[s]);
          beads.setMatrixAt(n++, m4.makeTranslation(_w.x, _w.y, _w.z));
        }
      });
      for (let i = n; i < 40; i++) beads.setMatrixAt(i, hidden);
      beads.instanceMatrix.needsUpdate = true;
      beads.visible = n > 0 && st.explode < 0.02;
    },
  };
}
