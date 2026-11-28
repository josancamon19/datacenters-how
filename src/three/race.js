import * as THREE from 'three';
import { C, solid, inkLine, addEdges, canvasTexture, makeCanvas, FONT_DISPLAY, FONT_LABEL } from './palette.js';
import { span, lerp, clamp, easeInOutCubic, easeOutCubic, rng } from '../lib/util.js';

const V3 = THREE.Vector3;
const v = (x, y, z) => new V3(x, y, z);

// ---------------------------------------------------------------------------------
// Two ways to get the same 50 MW hall, started on the same day and built side by
// side. Scrolling moves a calendar, and each hall is as far along as its timetable
// says. The months are SemiAnalysis's, taken at the middle of each range:
//
//   on site       ground works 5, shell 3.5, fit-out 9, commissioning 4.5  = 22 months
//   in a factory  ground works 5, shell 2.5, fit-out 3, commissioning 3.5  = 14 months
//
// On site, everything inside arrives as parts and is assembled by hand. From a
// factory it arrives as finished modules on trucks, and is set in place.
// ---------------------------------------------------------------------------------
export const MONTHS = 24;
const PLAN = {
  site: { work: 5, shell: 3.5, fit: 9, test: 4.5, crew: [8, 16, 34, 10] },
  factory: { work: 5, shell: 2.5, fit: 3, test: 3.5, crew: [8, 12, 12, 6] },
};
const HALL = { w: 4.2, h: 1.3, d: 6.6 };
const AT = { site: -3.5, factory: 3.5 };
const ROWS = 16;
const MODULES = 8;

function signTexture(name, sub) {
  const [cv, ctx] = makeCanvas(512, 176);
  ctx.fillStyle = '#fbfcfb';
  ctx.fillRect(0, 0, 512, 176);
  ctx.strokeStyle = '#14171a';
  ctx.lineWidth = 8;
  ctx.strokeRect(0, 0, 512, 176);
  ctx.fillStyle = '#14171a';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `700 78px ${FONT_DISPLAY}`;
  ctx.fillText(name, 256, 72);
  ctx.fillStyle = '#57606a';
  ctx.font = `500 32px ${FONT_LABEL}`;
  ctx.fillText(sub, 256, 136);
  return canvasTexture(cv);
}

const hidden = new THREE.Matrix4().makeScale(0, 0, 0);

export function createRace() {
  const group = new THREE.Group();
  const edge = inkLine(0.5);
  const softEdge = inkLine(0.3);
  const m4 = new THREE.Matrix4();

  const mat = {
    board: solid(0x87936f, { roughness: 0.95 }),
    boardSide: solid(0x5f6a4e, { roughness: 0.95 }),
    pad: solid(0xb4babc, { roughness: 0.9 }),
    road: solid(0x626c73, { roughness: 0.9 }),
    wall: solid(0xf4f6f5, { roughness: 0.7 }),
    roof: solid(0xdfe4e5, { roughness: 0.8 }),
    rack: solid(0x262b31, { roughness: 0.6 }),
    module: solid(0xe9ecea, { roughness: 0.6 }),
    moduleTop: solid(0x30363c, { roughness: 0.6 }),
    gear: solid(0x6f7a82, { roughness: 0.6, metalness: 0.2 }),
    crew: solid(C.yellow, { roughness: 0.6 }),
    cab: solid(0x3d444b, { roughness: 0.6 }),
    live: new THREE.MeshStandardMaterial({ color: 0x23282e, emissive: 0x7dffb5, emissiveIntensity: 0, roughness: 0.6 }),
  };
  const box = (parent, w, h, d, x, y, z, material, o = {}) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
    m.position.set(x, y, z);
    m.castShadow = o.shadow !== false;
    m.receiveShadow = true;
    if (o.edges !== false) addEdges(m, o.edge || edge);
    m.raycast = () => {};
    m.userData.y = y;
    parent.add(m);
    return m;
  };
  const drop = (m, e, from = 3) => {
    m.visible = e > 0.001;
    m.position.y = m.userData.y + (1 - easeOutCubic(e)) * from;
  };

  box(group, 16.4, 0.5, 12.6, 0, -0.25, 0.4, [mat.boardSide, mat.boardSide, mat.board, mat.boardSide, mat.boardSide, mat.boardSide], { shadow: false });
  box(group, 16.4, 0.04, 1.2, 0, 0.02, 5.5, mat.road, { shadow: false, edges: false });

  // ---------- one hall, built either way ----------
  const halls = {};
  for (const kind of ['site', 'factory']) {
    const g = new THREE.Group();
    g.position.set(AT[kind], 0, -0.6);
    group.add(g);
    const h = { g, kind };
    h.slab = box(g, HALL.w + 0.6, 0.12, HALL.d + 0.6, 0, 0.06, 0, mat.pad, { shadow: false, edge: softEdge });
    // the frame, drawn as lines
    const pts = [];
    const xs = [-HALL.w / 2, -HALL.w / 6, HALL.w / 6, HALL.w / 2];
    const zs = [0, 1, 2, 3, 4].map((i) => -HALL.d / 2 + (i * HALL.d) / 4);
    for (const x of xs) for (const z of zs) pts.push(v(x, 0, z), v(x, HALL.h, z));
    for (const z of zs) pts.push(v(-HALL.w / 2, HALL.h, z), v(HALL.w / 2, HALL.h, z));
    for (const x of xs) pts.push(v(x, HALL.h, -HALL.d / 2), v(x, HALL.h, HALL.d / 2));
    h.frame = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), inkLine(0.75));
    h.frame.raycast = () => {};
    g.add(h.frame);
    // three walls: the one facing you is left off, so the inside can be seen
    h.walls = new THREE.Group();
    g.add(h.walls);
    const t = 0.1;
    box(h.walls, HALL.w, HALL.h, t, 0, HALL.h / 2, -HALL.d / 2 + t / 2, mat.wall);
    box(h.walls, t, HALL.h, HALL.d - t, -HALL.w / 2 + t / 2, HALL.h / 2, t / 2, mat.wall);
    box(h.walls, t, HALL.h, HALL.d - t, HALL.w / 2 - t / 2, HALL.h / 2, t / 2, mat.wall);
    // a strip of light along the open edge when the hall is live
    h.liveMat = mat.live.clone();
    box(g, HALL.w, 0.09, 0.09, 0, HALL.h + 0.02, HALL.d / 2, h.liveMat, { edges: false, shadow: false });
    // what goes inside: on site, sixteen rows built up piece by piece
    h.rows = new THREE.InstancedMesh(new THREE.BoxGeometry(HALL.w - 0.9, 0.56, 0.18), mat.rack, ROWS);
    h.rows.frustumCulled = false;
    h.rows.raycast = () => {};
    h.rows.castShadow = true;
    g.add(h.rows);
    h.rowAt = Array.from({ length: ROWS }, (_, i) => v(0, 0.4, -HALL.d / 2 + 0.6 + Math.floor(i / 2) * 0.72 + (i % 2) * 0.26));
    // from a factory, the same rows arrive as eight finished modules
    h.modules = [];
    for (let i = 0; i < MODULES; i++) {
      const m = new THREE.Group();
      const z = -HALL.d / 2 + 0.74 + i * 0.72;
      box(m, HALL.w - 0.6, 0.74, 0.6, 0, 0.49, 0, [mat.module, mat.module, mat.moduleTop, mat.module, mat.module, mat.module], { edge: softEdge });
      m.position.set(0, 0, z);
      m.userData.z = z;
      g.add(m);
      h.modules.push(m);
    }
    // the plant outside: chillers and power gear along one wall
    h.gear = [];
    const out = kind === 'site' ? -1 : 1;
    for (let i = 0; i < 6; i++) h.gear.push(box(g, 0.74, 0.44, 0.74, out * (HALL.w / 2 + 0.78), 0.28, -HALL.d / 2 + 0.8 + i * 1.0, mat.gear, { edge: softEdge }));
    halls[kind] = h;
  }

  // name boards, standing behind each hall
  const SIGN_YAW = 0.5;
  for (const [kind, name, sub] of [
    ['site', 'Stick-built', 'fitted by hand, on site'],
    ['factory', 'Modular', 'built in a factory'],
  ]) {
    const back = solid(0xdfe4e5, { roughness: 0.8 });
    const face = new THREE.MeshStandardMaterial({ map: signTexture(name, sub), roughness: 0.8 });
    const m = new THREE.Mesh(new THREE.BoxGeometry(3.1, 1.06, 0.06), [back, back, back, back, face, back]);
    m.position.set(AT[kind], 0.55, 4.2);
    m.rotation.y = SIGN_YAW;
    m.rotation.x = -0.22;
    m.castShadow = true;
    m.raycast = () => {};
    group.add(m);
  }

  // the crews: one dot is about ten people
  const CREW = 40;
  const crew = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.09, 0.2, 3, 8), mat.crew, CREW * 2);
  crew.frustumCulled = false;
  crew.raycast = () => {};
  crew.castShadow = true;
  group.add(crew);
  const spots = Array.from({ length: CREW * 2 }, (_, i) => {
    const r = rng(i * 7 + 3);
    return { x: (r() - 0.5) * (HALL.w + 1.6), z: (r() - 0.5) * (HALL.d + 1.0), p: r() * 6.28, s: 0.5 + r() };
  });

  // trucks: on the factory side they carry whole modules
  const trucks = [];
  for (let i = 0; i < 3; i++) {
    const t = new THREE.Group();
    box(t, 1.5, 0.12, 0.6, 0, 0.22, 0, mat.cab, { edges: false });
    box(t, 0.4, 0.42, 0.56, 0.98, 0.33, 0, mat.cab, { edges: false });
    t.userData.load = box(t, 1.3, 0.6, 0.56, -0.05, 0.58, 0, mat.module, { edge: softEdge });
    group.add(t);
    trucks.push(t);
  }

  // ---------- state ----------
  const readout = { phase: 'start', month: 0 };
  const view = { u: 0, month: 0, stage: { site: 0, factory: 0 } };

  /** How far along one hall is at a given month: each stage 0..1. */
  function progress(kind, m) {
    const p = PLAN[kind];
    const work = span(m, 0, p.work);
    const shell = span(m, p.work, p.work + p.shell);
    const fit = span(m, p.work + p.shell, p.work + p.shell + p.fit);
    const test = span(m, p.work + p.shell + p.fit, p.work + p.shell + p.fit + p.test);
    const stage = work < 1 ? 0 : shell < 1 ? 1 : fit < 1 ? 2 : test < 1 ? 3 : 4;
    return { work, shell, fit, test, stage, total: p.work + p.shell + p.fit + p.test };
  }

  function set(mode, u) {
    view.u = u;
    const month = clamp((u - 0.06) / 0.86) * MONTHS;
    view.month = month;
    for (const kind of ['site', 'factory']) {
      const h = halls[kind];
      const p = progress(kind, month);
      view.stage[kind] = p.stage;
      h.slab.scale.set(Math.max(0.01, easeOutCubic(p.work)), 1, Math.max(0.01, easeOutCubic(p.work)));
      h.slab.visible = p.work > 0.01;
      h.frame.visible = p.shell > 0.001;
      h.frame.scale.y = Math.max(0.001, easeOutCubic(span(p.shell, 0, 0.5)));
      h.walls.visible = p.shell > 0.45;
      h.walls.scale.y = Math.max(0.001, span(p.shell, 0.45, 1));
      const sitework = kind === 'site';
      // inside
      const nr = sitework ? p.fit * ROWS : 0;
      h.rowAt.forEach((q, i) => {
        const e = clamp(nr - i);
        if (e <= 0) return h.rows.setMatrixAt(i, hidden);
        h.rows.setMatrixAt(i, m4.makeScale(1, Math.max(0.05, e), 1).setPosition(q.x, 0.12 + 0.28 * e, q.z));
      });
      h.rows.instanceMatrix.needsUpdate = true;
      h.modules.forEach((mod, i) => {
        const e = sitework ? 0 : span(p.fit, (i / MODULES) * 0.8, (i / MODULES) * 0.8 + 0.2);
        mod.visible = e > 0.001;
        mod.position.set(0, (1 - easeOutCubic(e)) * 3.2, mod.userData.z);
      });
      // outside: placed through the fit-out
      h.gear.forEach((g, i) => drop(g, span(p.fit, (i / 6) * (sitework ? 0.9 : 0.5), (i / 6) * (sitework ? 0.9 : 0.5) + 0.12), 2.4));
      h.liveMat.emissiveIntensity = (p.test >= 1 ? 1 : p.test * 0.25) * 2.4;
      h.count = p.stage > 3 ? 4 : PLAN[kind].crew[p.stage];
    }
    const m = Math.floor(month);
    readout.month = m;
    const s = view.stage;
    // both live, and then the wider count: how much of what is built is built this way
    readout.phase = u < 0.06 ? 'start' : s.factory < 4 ? `f${s.factory}` : s.site < 4 ? 'ahead' : u < 0.93 ? 'done' : 'share';
  }

  // ---------- where the camera stands ----------
  const VIEW = {
    a: { tx: 0, ty: 0.5, tz: 0.4, yaw: 0.5, pitch: 0.58, dist: 50, side: 0.03 },
    b: { tx: 0, ty: 0.5, tz: 0.4, yaw: 0.36, pitch: 0.52, dist: 49, side: 0.03 },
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

  // ---------- labels ----------
  const STAGES = ['Ground works', 'Shell', 'Fit-out', 'Commissioning', 'Live'];
  const tags = [
    { id: 'site', at: v(AT.site, HALL.h + 0.9, -0.6 - HALL.d / 2), dir: 'n', text: '' },
    { id: 'factory', at: v(AT.factory, HALL.h + 0.9, -0.6 - HALL.d / 2), dir: 'n', text: '' },
  ];

  set('race', 0);

  return {
    group,
    groundY: -0.5,
    readout,
    set,
    pose,
    night: () => 0,
    tagsAt(mode, u) {
      if (u < 0.06) return [];
      tags[0].text = STAGES[view.stage.site];
      tags[1].text = STAGES[view.stage.factory];
      return tags;
    },
    update(time) {
      // crews mill about each hall while it is being worked on
      let n = 0;
      for (const kind of ['site', 'factory']) {
        const h = halls[kind];
        for (let i = 0; i < CREW; i++) {
          const s = spots[n];
          if (i >= (h.count || 0)) crew.setMatrixAt(n++, hidden);
          else crew.setMatrixAt(n++, m4.makeTranslation(AT[kind] + s.x + Math.sin(time * 0.5 * s.s + s.p) * 0.35, 0.2, -0.6 + s.z + Math.cos(time * 0.4 * s.s + s.p) * 0.35));
        }
      }
      crew.instanceMatrix.needsUpdate = true;
      // deliveries: whole modules to the factory-built hall while it is fitted out, parts to the other
      trucks.forEach((t, i) => {
        const kind = i === 0 ? 'factory' : i === 1 ? 'site' : 'factory';
        const st = view.stage[kind];
        t.visible = st === 2 || (st === 1 && i < 2);
        const x = ((((time * (1.6 + i * 0.35) + i * 9) % 17) + 17) % 17) - 8.5;
        t.position.set(x, 0, 5.5 + (i % 2 ? 0.28 : -0.28));
        t.userData.load.visible = kind === 'factory' && st === 2;
      });
    },
  };
}
