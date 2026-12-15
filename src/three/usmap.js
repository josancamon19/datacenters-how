import * as THREE from 'three';
import { geoAlbers } from 'd3-geo';
import { feature } from 'topojson-client';
import world from 'world-atlas/countries-50m.json';
import { C, solid, inkLine, addEdges } from './palette.js';
import { span, lerp, clamp, smoothstep, easeInOutCubic, easeOutCubic } from '../lib/util.js';

const V3 = THREE.Vector3;
const v = (x, y, z) => new V3(x, y, z);

// ---------------------------------------------------------------------------------
// The United States as a slab on a table, for the first step: where a new campus can
// go. Northern Virginia, the largest market, is full. A block of 100 MW tries to land
// there, cannot, and goes west. Then the largest campuses now going up rise as
// columns, each as tall as the power it is planned for.
// ---------------------------------------------------------------------------------
const SCALE = 15.5; // the lower 48 come out about 13 units wide
const TOP = 0.3;
const GW = 1.5; // column height for one gigawatt
// planned power, as each owner or its tracker states it
export const SITES = [
  { id: 'rainier', label: 'Indiana: for Anthropic', dir: 'n', gw: 2.2, lat: 41.7, lon: -86.5 },
  { id: 'hyperion', label: 'Louisiana: Meta', dir: 'n', gw: 2, lat: 32.42, lon: -91.76 },
  { id: 'memphis', label: 'Memphis: xAI', dir: 'e', gw: 1.2, lat: 35.05, lon: -90.15 },
  { id: 'abilene', label: 'Abilene: for OpenAI', dir: 'n', gw: 1.2, lat: 32.45, lon: -99.73 },
  { id: 'elpaso', label: 'El Paso: Meta', dir: 'w', gw: 1, lat: 31.8, lon: -106.4 },
];
const VIRGINIA = { lat: 39.04, lon: -77.49 };
const T = { arrive: 0.16, refuse: 0.3, leave: 0.4, land: 0.56, rise: 0.6 };

// The hunt, in the step after: one utility's territory in west Texas, and ten places in
// it where the grid might have room. `out` is the round each is lost in: 1 when the
// utility is asked, 2 before the studies are paid for, 3 in the study. One comes through.
const TERRITORY = [[34.0, -101.5], [34.1, -99.3], [33.6, -98.1], [31.9, -97.9], [31.0, -98.9], [31.1, -100.9], [32.2, -101.8]];
const HUNT = [
  { lat: 33.5, lon: -100.9, out: 1 },
  { lat: 33.6, lon: -99.7, out: 2 },
  { lat: 33.2, lon: -98.8, out: 1 },
  { lat: 32.8, lon: -100.6, out: 3 },
  { lat: 32.45, lon: -99.6, out: 9 },
  { lat: 32.6, lon: -98.5, out: 1 },
  { lat: 32.1, lon: -101.0, out: 1 },
  { lat: 31.9, lon: -99.9, out: 2 },
  { lat: 31.8, lon: -98.8, out: 3 },
  { lat: 31.4, lon: -99.6, out: 1 },
];
// when the ten appear, and when each round is played
const H = { in: 0.13, pins: 0.15, ask: 0.36, study: 0.56, sign: 0.76, end: 0.92 };

export function createUSMap() {
  const group = new THREE.Group();
  const edge = inkLine(0.5);
  const softEdge = inkLine(0.3);

  const proj = geoAlbers().scale(SCALE).translate([0, 0]);
  const at = (lat, lon, y = TOP) => {
    const [x, z] = proj([lon, lat]);
    return v(x, y, z);
  };

  // the lower 48: the largest piece of the country's outline
  const us = feature(world, world.objects.countries).features.find((f) => Number(f.id) === 840);
  const rings = (us.geometry.type === 'Polygon' ? [us.geometry.coordinates] : us.geometry.coordinates).map((poly) => poly[0]);
  const ring = rings.reduce((a, b) => (b.length > a.length ? b : a));
  const pts = ring.map(([lon, lat]) => proj([lon, lat])).filter(Boolean);
  const shape = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, -y)));
  const top = solid(0x87936f, { roughness: 0.95 });
  const side = solid(0x5f6a4e, { roughness: 0.95 });
  const slab = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: TOP, bevelEnabled: false }), [top, side]);
  slab.rotation.x = -Math.PI / 2;
  slab.castShadow = slab.receiveShadow = true;
  slab.raycast = () => {};
  group.add(slab);
  // its coastline and borders, inked along the top edge
  const outline = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts.map(([x, y]) => v(x, TOP + 0.005, y))), inkLine(0.7));
  outline.raycast = () => {};
  group.add(outline);

  const box = (w, h, d, p, hex, o = {}) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), solid(hex, { roughness: 0.6 }));
    m.position.set(p.x, p.y + h / 2, p.z);
    m.castShadow = m.receiveShadow = true;
    addEdges(m, o.edge || edge);
    m.raycast = () => {};
    group.add(m);
    return m;
  };

  // Northern Virginia: packed
  const va = at(VIRGINIA.lat, VIRGINIA.lon);
  for (let i = 0; i < 9; i++) box(0.15, 0.16 + ((i * 7) % 3) * 0.06, 0.15, v(va.x - 0.19 + (i % 3) * 0.19, TOP, va.z - 0.19 + Math.floor(i / 3) * 0.19), 0x3d444b, { edge: softEdge });

  // the campuses now going up: a column each, as tall as its planned power
  const sites = SITES.map((s) => {
    const p = at(s.lat, s.lon);
    const h = s.gw * GW;
    const m = box(0.46, h, 0.46, p, 0xf4f6f5);
    return { ...s, p, h, m };
  });

  // a new campus looking for somewhere to go
  const ask = box(0.34, 0.34, 0.34, v(0, 0, 0), C.yellow);
  const abilene = sites.find((s) => s.id === 'abilene');

  // the territory, as a pale patch on the slab with a line round it
  const terr = TERRITORY.map(([lat, lon]) => at(lat, lon, TOP + 0.004));
  const patchMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false });
  const patch = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(terr.map((q) => new THREE.Vector2(q.x, -q.z)))), patchMat);
  patch.rotation.x = -Math.PI / 2;
  patch.position.y = TOP + 0.004;
  patch.raycast = () => {};
  const fenceMat = new THREE.LineBasicMaterial({ color: C.ink, transparent: true, opacity: 0, depthWrite: false });
  const fence = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(terr.map((q) => v(q.x, TOP + 0.008, q.z))), fenceMat);
  fence.raycast = () => {};
  group.add(patch, fence);
  // ten places in it: a post each
  const PIN = { w: 0.034, h: 0.15 };
  const hunt = HUNT.map((s) => {
    const p = at(s.lat, s.lon);
    const m = box(PIN.w, PIN.h, PIN.w, p, 0xf4f6f5, { edge: softEdge });
    return { ...s, p, m };
  });
  const won = hunt.find((s) => s.out > 3);
  const _white = new THREE.Color(0xf4f6f5);
  const _dead = new THREE.Color(0x3d444b);
  const _gold = new THREE.Color(C.yellow);

  const readout = { phase: 'full' };
  const view = { u: 0 };

  function set(mode, u) {
    view.u = u;
    view.mode = mode;
    const hunting = mode === 'search';
    patch.visible = fence.visible = hunting;
    for (const s of hunt) s.m.visible = false;
    if (hunting) return search(u);
    // it comes down over Virginia, finds no room, and goes west to where there is power
    const down = easeOutCubic(span(u, T.arrive - 0.1, T.arrive));
    const away = easeInOutCubic(span(u, T.leave, T.land));
    const hover = v(va.x, TOP + 0.75 + (1 - down) * 3, va.z);
    // no room: it shakes its head
    const shake = u > T.arrive && u < T.leave ? Math.sin(u * 260) * 0.07 * smoothstep(T.arrive, T.refuse, u) : 0;
    const to = v(abilene.p.x, TOP + 0.17, abilene.p.z);
    ask.position.copy(hover).lerp(to, away);
    ask.position.x += shake;
    ask.position.y += Math.sin(Math.PI * away) * 2.4;
    ask.visible = u > T.arrive - 0.1 && u < T.rise + 0.02;
    sites.forEach((s, i) => {
      const e = easeOutCubic(span(u, T.rise + i * 0.05, T.rise + 0.14 + i * 0.05));
      s.m.visible = e > 0.001;
      s.m.scale.y = Math.max(0.001, e);
      s.m.position.y = TOP + (s.h * e) / 2;
    });
    readout.phase = u < T.leave ? 'full' : u < T.rise ? 'move' : 'sites';
  }

  // The hunt: the columns go down, the camera comes in over west Texas, ten posts go up
  // in one utility's territory, and round by round all but one are struck out.
  function search(u) {
    ask.visible = false;
    const down = 1 - smoothstep(0, 0.1, u);
    for (const s of sites) {
      s.m.visible = down > 0.001;
      s.m.scale.y = Math.max(0.001, down);
      s.m.position.y = TOP + (s.h * down) / 2;
    }
    const shown = smoothstep(H.in - 0.05, H.in + 0.03, u);
    patchMat.opacity = 0.3 * shown;
    fenceMat.opacity = 0.9 * shown;
    const rounds = [H.ask, H.study, H.sign];
    hunt.forEach((s, i) => {
      const up = easeOutCubic(span(u, H.pins + i * 0.006, H.pins + 0.05 + i * 0.006));
      const lost = s.out > 3 ? 0 : smoothstep(rounds[s.out - 1] + 0.02, rounds[s.out - 1] + 0.07, u);
      const win = s.out > 3 ? smoothstep(H.sign + 0.04, H.sign + 0.12, u) : 0;
      // a post that is out is cut down to a stump and goes dark; the one left grows
      const h = PIN.h * up * (1 - 0.72 * lost) * (1 + 1.4 * win);
      s.m.visible = up > 0.001;
      s.m.scale.set(1 + 0.7 * win, Math.max(0.001, h / PIN.h), 1 + 0.7 * win);
      s.m.position.y = TOP + h / 2;
      s.m.material.color.copy(_white).lerp(_dead, lost).lerp(_gold, win);
    });
    let now = -1;
    let done = 0;
    [H.pins - 0.03, H.ask, H.study, H.sign, H.end].forEach((t, i) => {
      if (i < 4 && u >= t) now = i;
      if (i > 0 && u >= t) done = i;
    });
    readout.done = done;
    readout.now = done === 4 ? -1 : now;
    readout.phase = 'hunt';
  }

  // ---------- where the camera stands ----------
  const VIEW = {
    east: { tx: 2.6, ty: 0.6, tz: 0.2, yaw: 0.16, pitch: 0.66, dist: 36 },
    all: { tx: 0.3, ty: 0.9, tz: 0.4, yaw: 0.1, pitch: 0.66, dist: 43 },
    all2: { tx: 0.1, ty: 1.3, tz: 0.4, yaw: 0.24, pitch: 0.56, dist: 43 },
    // over the territory, close enough to count ten posts
    tex: { tx: won.p.x + 0.02, ty: TOP, tz: won.p.z - 0.02, yaw: 0.14, pitch: 0.78, dist: 7.2 },
    tex2: { tx: won.p.x + 0.02, ty: TOP, tz: won.p.z - 0.02, yaw: 0.26, pitch: 0.7, dist: 6.6 },
  };
  const MOVES = {
    market: [[0, 'east'], [T.refuse, 'east'], [T.land, 'all'], [1, 'all2']],
    search: [[0, 'all2'], [H.in + 0.03, 'tex'], [H.sign, 'tex'], [1, 'tex2']],
  };
  function pose(mode, u, out, narrow = false) {
    const KEYS = MOVES[mode] || MOVES.market;
    let i = 0;
    while (i < KEYS.length - 2 && u > KEYS[i + 1][0]) i++;
    const a = VIEW[KEYS[i][1]];
    const b = VIEW[KEYS[i + 1][1]];
    const k = easeInOutCubic(span(u, KEYS[i][0], KEYS[i + 1][0]));
    for (const key of ['tx', 'ty', 'tz', 'yaw', 'pitch', 'dist']) out[key] = lerp(a[key], b[key], k);
    if (!narrow) {
      const shift = 0.03 * out.dist;
      out.tx -= Math.cos(out.yaw) * shift;
      out.tz += Math.sin(out.yaw) * shift;
    }
    // a narrow screen's picture is a small band: come in closer still, to count the posts
    if (narrow && mode === 'search') out.dist *= lerp(1, 0.62, smoothstep(0, H.in + 0.03, u));
    out.fov = 20;
    return out;
  }

  // ---------- labels ----------
  const full = { id: 'va', big: 'Full', text: 'Northern Virginia: 10.8 MW left', at: v(va.x - 0.4, TOP + 0.2, va.z), dir: 'w' };
  const want = { id: 'ask', text: 'A new campus: 100 MW', at: v(0, 0, 0), dir: 'e' };
  const tags = sites.map((s, i) => ({ id: s.id, big: `${s.gw} GW`, text: s.label, at: v(s.p.x, TOP + s.h * (s.dir === 'n' ? 1 : 0.8) + 0.1, s.p.z), dir: s.dir, from: T.rise + 0.1 + i * 0.05 }));

  // the hunt: the territory's name, and the count as each round is played
  const north = terr.reduce((a, b) => (b.z < a.z ? b : a));
  const east = terr.reduce((a, b) => (b.x > a.x ? b : a));
  const land = { id: 'terr', text: 'One utility’s territory, west Texas', at: v(north.x + 0.1, TOP + 0.02, north.z), dir: 'n' };
  const count = (id, big, text, from, to) => ({ id, big, text, at: v(east.x + 0.03, TOP + 0.05, east.z + 0.12), dir: 'e', from, to });
  const counts = [
    count('h10', '10', 'places the grid may have room', H.pins + 0.1, H.ask + 0.02),
    count('h5', '5', 'the utility thinks worth pursuing', H.ask + 0.06, H.study + 0.02),
    count('h3', '3', 'go into a paid study', H.study + 0.06, H.sign + 0.02),
  ];
  const winner = { id: 'h1', big: '1', text: 'comes back with power: the site', at: v(won.p.x, TOP + 0.42, won.p.z), dir: 'n' };

  set('market', 0);

  return {
    group,
    groundY: -0.01,
    readout,
    set,
    pose,
    night: () => 0,
    tagsAt(mode, u) {
      const out = [];
      if (mode === 'search') {
        if (u > H.in + 0.04 && u < H.sign + 0.06) out.push(land);
        for (const t of counts) if (u >= t.from && u < t.to) out.push(t);
        if (u >= H.sign + 0.1) out.push(winner);
        return out;
      }
      if (u > 0.04 && u < T.rise + 0.3) out.push(full);
      if (ask.visible && u > T.arrive) {
        want.at.copy(ask.position).add(v(0.2, 0.2, 0));
        out.push(want);
      }
      for (const t of tags) if (u >= t.from) out.push(t);
      return out;
    },
    update() {},
  };
}
