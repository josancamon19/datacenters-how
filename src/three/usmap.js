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

  const readout = { phase: 'full' };
  const view = { u: 0 };

  function set(mode, u) {
    view.u = u;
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

  // ---------- where the camera stands ----------
  const VIEW = {
    east: { tx: 2.6, ty: 0.6, tz: 0.2, yaw: 0.16, pitch: 0.66, dist: 36 },
    all: { tx: 0.3, ty: 0.9, tz: 0.4, yaw: 0.1, pitch: 0.66, dist: 43 },
    all2: { tx: 0.1, ty: 1.3, tz: 0.4, yaw: 0.24, pitch: 0.56, dist: 43 },
  };
  const KEYS = [[0, 'east'], [T.refuse, 'east'], [T.land, 'all'], [1, 'all2']];
  function pose(mode, u, out, narrow = false) {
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
    out.fov = 20;
    return out;
  }

  // ---------- labels ----------
  const full = { id: 'va', big: 'Full', text: 'Northern Virginia: 10.8 MW left', at: v(va.x - 0.4, TOP + 0.2, va.z), dir: 'w' };
  const want = { id: 'ask', text: 'A new campus: 100 MW', at: v(0, 0, 0), dir: 'e' };
  const tags = sites.map((s, i) => ({ id: s.id, big: `${s.gw} GW`, text: s.label, at: v(s.p.x, TOP + s.h * (s.dir === 'n' ? 1 : 0.8) + 0.1, s.p.z), dir: s.dir, from: T.rise + 0.1 + i * 0.05 }));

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
