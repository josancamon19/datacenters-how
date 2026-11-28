import * as THREE from 'three';
import { C, solid, inkLine, addEdges, canvasTexture, makeCanvas, FONT_DISPLAY, FONT_LABEL } from './palette.js';
import { span, lerp, clamp, smoothstep, easeInOutCubic, easeOutCubic } from '../lib/util.js';

const V3 = THREE.Vector3;
const v = (x, y, z) => new V3(x, y, z);

// ---------------------------------------------------------------------------------
// The money, counted out on a ledger. One block is $10 million, and every figure is
// the worked example's: a 100 MW building that costs $1.13 billion.
//
//   113 blocks  the building: 74 from the lender, 37 from the equity partner, 2 from
//               the developer
//   282 blocks  the chips and servers that go in it, which someone else pays for
//   109 blocks  the gap: what the leased building is worth beyond what it cost
//   rent        $144 million a year, rising 3% a year, for fifteen years
//
// Six parties sit round the table, each behind a place card. Blocks fly between the
// cards and the project in the middle. Where every block is, and what colour, is a
// pure function of the step and how far it has been scrolled.
// ---------------------------------------------------------------------------------
const P = 0.46; // block pitch
const N = { build: 113, gap: 109, chips: 282, refi: 74 };
const SPLIT = { loan: 74, partner: 37, dev: 2, gapPartner: 84, gapDev: 25 };
const EARLY = 8; // blocks of equity spent before the tenant signs
const YEARS = 15;
const RENT = Array.from({ length: YEARS }, (_, k) => Math.round(14.4 * 1.03 ** k));
const RENT_AT = RENT.map((_, k) => RENT.slice(0, k).reduce((a, b) => a + b, 0));
const RENT_N = RENT.reduce((a, b) => a + b, 0);

const COL = {
  cost: 0xe9edeb,
  lender: 0x2f4a73,
  partner: 0x1f8a5c,
  dev: C.yellow,
  chips: 0x2b3036,
  rent: 0xf08a4b,
  gap: 0xc3ecd0,
  refi: 0x8fa9cf,
};

function blockTexture() {
  const [cv, ctx] = makeCanvas(64, 64);
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, 64, 64);
  ctx.strokeStyle = 'rgba(20,23,26,0.82)';
  ctx.lineWidth = 5;
  ctx.strokeRect(0, 0, 64, 64);
  return canvasTexture(cv);
}

function ledgerTexture() {
  // accounting paper: green rules, and a red margin line now and then
  const [cv, ctx] = makeCanvas(512, 512);
  ctx.fillStyle = '#e6f2e8';
  ctx.fillRect(0, 0, 512, 512);
  ctx.strokeStyle = 'rgba(52,128,88,0.34)';
  ctx.lineWidth = 2;
  for (let y = 16; y < 512; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(52,128,88,0.2)';
  for (let x = 64; x < 512; x += 128) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(216,69,46,0.4)';
  ctx.beginPath();
  ctx.moveTo(0.5, 0);
  ctx.lineTo(0.5, 512);
  ctx.stroke();
  const t = canvasTexture(cv, { repeat: true });
  t.repeat.set(4, 3);
  return t;
}

function cardTexture(name, sub) {
  const [cv, ctx] = makeCanvas(512, 192);
  ctx.fillStyle = '#fbfcfb';
  ctx.fillRect(0, 0, 512, 192);
  ctx.strokeStyle = '#14171a';
  ctx.lineWidth = 8;
  ctx.strokeRect(0, 0, 512, 192);
  ctx.fillStyle = '#14171a';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `700 84px ${FONT_DISPLAY}`;
  ctx.fillText(name, 256, sub ? 78 : 100);
  if (sub) {
    ctx.fillStyle = '#57606a';
    ctx.font = `500 34px ${FONT_LABEL}`;
    ctx.fillText(sub, 256, 148);
  }
  return canvasTexture(cv);
}

function leaseTexture() {
  const [cv, ctx] = makeCanvas(256, 352);
  ctx.fillStyle = '#fbfcfb';
  ctx.fillRect(0, 0, 256, 352);
  ctx.strokeStyle = '#14171a';
  ctx.lineWidth = 6;
  ctx.strokeRect(0, 0, 256, 352);
  ctx.fillStyle = '#14171a';
  ctx.font = `700 54px ${FONT_DISPLAY}`;
  ctx.textAlign = 'left';
  ctx.fillText('LEASE', 26, 70);
  ctx.fillStyle = '#9aa5ad';
  for (let i = 0; i < 7; i++) ctx.fillRect(26, 104 + i * 26, i === 6 ? 120 : 204, 7);
  ctx.strokeStyle = '#2f4a73';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(34, 316);
  ctx.bezierCurveTo(70, 264, 92, 340, 120, 300);
  ctx.bezierCurveTo(140, 276, 160, 320, 204, 292);
  ctx.stroke();
  return canvasTexture(cv);
}

const hidden = new THREE.Matrix4().makeScale(0, 0, 0);

export function createMoney() {
  const group = new THREE.Group();
  const edge = inkLine(0.5);
  const softEdge = inkLine(0.3);
  const m4 = new THREE.Matrix4();
  const _a = new V3();
  const _c = new THREE.Color();
  const _d = new THREE.Color();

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

  // ---------- the table ----------
  const top = solid(0xffffff, { map: ledgerTexture(), roughness: 0.9 });
  const side = solid(0x9fc8ad, { roughness: 0.9 });
  box(group, 15.6, 0.5, 13, 0, -0.25, 0, [side, side, top, side, side, side], { shadow: false });

  // ---------- the parties, each behind a place card ----------
  const YAW = 0.3;
  // `foot` is how many blocks square this party's pile is: wide and low where the pile
  // stands in front of its own card
  const CARDS = {
    landowner: { at: [-4.9, -5.4], name: 'Landowner', foot: 4 },
    tenant: { at: [0, -5.9], name: 'Tenant', sub: 'one long lease', foot: 4 },
    lender: { at: [4.9, -5.4], name: 'Lender', sub: 'paid first', foot: 6 },
    developer: { at: [-6.1, -0.9], name: 'Developer', sub: 'the site, and the promote', foot: 3 },
    builder: { at: [6.1, -0.9], name: 'Builders', sub: 'and equipment makers', foot: 6 },
    partner: { at: [-2.3, 5.2], name: 'Equity partner', sub: 'an infrastructure fund', foot: 4 },
    bonds: { at: [3.4, 5.2], name: 'Long-term lenders', sub: 'cheaper, longer debt', foot: 4 },
  };
  const cardBack = solid(0xdfe4e5, { roughness: 0.8 });
  for (const [id, c] of Object.entries(CARDS)) {
    const g = new THREE.Group();
    g.position.set(c.at[0], 0, c.at[1]);
    g.rotation.y = YAW;
    const face = new THREE.MeshStandardMaterial({ map: cardTexture(c.name, c.sub), roughness: 0.8 });
    const m = new THREE.Mesh(new THREE.BoxGeometry(2.9, 1.08, 0.05), [cardBack, cardBack, cardBack, cardBack, face, cardBack]);
    m.position.y = 0.52;
    m.rotation.x = -0.3;
    m.castShadow = true;
    g.add(m);
    group.add(g);
    c.group = g;
    // where this party's blocks pile up: in front of the card, toward the middle
    const k = Math.hypot(c.at[0], c.at[1]);
    const off = id === 'partner' ? 2.2 : 2.4;
    c.pile = v(c.at[0] - (c.at[0] / k) * off, 0, c.at[1] - (c.at[1] / k) * off);
  }

  // ---------- the project in the middle: a site, a lease, then a building ----------
  const tray = new THREE.Group();
  group.add(tray);
  const trayPlate = box(tray, 4.9, 0.08, 4.5, 0, 0.04, -0.1, solid(0xffffff, { roughness: 0.9 }), { edge: softEdge, shadow: false });
  const siteTile = box(tray, 2.0, 0.1, 1.45, 1.3, 0.13, -0.2, solid(0xbfc39b, { roughness: 0.95 }), { edge: softEdge });
  const hallMat = solid(0xf4f6f5, { roughness: 0.7 });
  const miniHalls = [];
  for (let k = 0; k < 4; k++) miniHalls.push(box(tray, 0.3, 0.2, 0.62, 0.7 + k * 0.4, 0.28, -0.2, hallMat, { edge: softEdge }));
  const lease = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 1.72), new THREE.MeshStandardMaterial({ map: leaseTexture(), roughness: 0.8, side: THREE.DoubleSide }));
  lease.castShadow = true;
  lease.raycast = () => {};
  group.add(lease);
  const LEASE_AT = v(1.3, 0.98, -1.45);
  const TOWER = v(-1.05, 0.08, 0.1);
  const TILE = v(1.3, 0.13, -0.2);
  const RENT_PILE = v(1.3, 0.08, 1.15); // where the building's money stacks, on the tray

  // ---------- blocks ----------
  const tex = blockTexture();
  const blocks = (count) => {
    const im = new THREE.InstancedMesh(new THREE.BoxGeometry(P * 0.9, P * 0.9, P * 0.9), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.62 }), count);
    im.castShadow = im.receiveShadow = true;
    im.frustumCulled = false;
    im.raycast = () => {};
    for (let i = 0; i < count; i++) im.setColorAt(i, _c.setHex(0xffffff));
    group.add(im);
    return im;
  };
  const B = { build: blocks(N.build), gap: blocks(N.gap), chips: blocks(N.chips), rent: blocks(RENT_N), refi: blocks(N.refi) };

  /** The i-th place in a stack n blocks square, standing on `at`. */
  const slot = (i, at, n = 5, out = new V3()) => out.set(at.x + ((i % n) - (n - 1) / 2) * P, at.y + P / 2 + Math.floor(i / (n * n)) * P, at.z + ((Math.floor(i / n) % n) - (n - 1) / 2) * P);
  const put = (im, i, p, s = 1) => {
    if (s <= 0.001) return im.setMatrixAt(i, hidden);
    m4.makeScale(s, s, s).setPosition(p.x, p.y, p.z);
    im.setMatrixAt(i, m4);
  };
  /** From a to b in an arc, e in 0..1. */
  const arc = (a, b, e, h = 2.2, out = _a) => out.copy(a).lerp(b, e).setY(lerp(a.y, b.y, e) + Math.sin(Math.PI * e) * h);
  const paint = (im, i, hex, k = 1, from = COL.cost) => im.setColorAt(i, _c.setHex(from).lerp(_d.setHex(hex), k));
  const flush = () => {
    for (const im of Object.values(B)) {
      im.instanceMatrix.needsUpdate = true;
      if (im.instanceColor) im.instanceColor.needsUpdate = true;
    }
  };
  const hide = (im) => {
    for (let i = 0; i < im.count; i++) im.setMatrixAt(i, hidden);
  };

  // who owns which block of the building's money, in the order it arrives:
  // the developer's two, the partner's, then the lender's on top
  const ARRIVE = [];
  for (let i = 0; i < SPLIT.dev; i++) ARRIVE.push('dev');
  for (let i = 0; i < SPLIT.partner; i++) ARRIVE.push('partner');
  for (let i = 0; i < SPLIT.loan; i++) ARRIVE.push('lender');
  // and in the order it is repaid: the lender at the bottom, the developer on top
  const SENIOR = [];
  for (let i = 0; i < SPLIT.loan; i++) SENIOR.push('lender');
  for (let i = 0; i < SPLIT.partner; i++) SENIOR.push('partner');
  for (let i = 0; i < SPLIT.dev; i++) SENIOR.push('dev');

  const readout = { phase: 'x', done: 0, now: -1, year: 1, rent: 144 };
  const view = { mode: 'parties', u: 0, cards: {} };
  const showCards = (ids) => {
    for (const [id, c] of Object.entries(CARDS)) c.group.visible = ids.includes(id);
  };
  const _p = new V3();
  const _q = new V3();

  // ---------- the steps ----------
  const STEP = Array.from({ length: 7 }, (_, i) => 0.05 + i * 0.128);
  const within = (u, i, a = 0, b = 1) => span(u, STEP[i] + a * 0.128, STEP[i] + b * 0.128);

  const MODES = {
    // seven moves, in the order money and signatures arrive
    parties(u) {
      showCards(['landowner', 'developer', 'partner', 'tenant', 'lender', 'builder', ...(u > STEP[6] ? ['bonds'] : [])]);
      let now = -1;
      let done = 0;
      STEP.forEach((t, i) => {
        if (u >= t) now = i;
        if (u >= t + 0.105) done = i + 1;
      });
      readout.done = done;
      readout.now = done === 7 ? -1 : now;
      // 1. the site comes to the table
      const e0 = easeInOutCubic(within(u, 0, 0, 0.7));
      siteTile.visible = e0 > 0.001;
      arc(_p.set(CARDS.landowner.pile.x, 0.13, CARDS.landowner.pile.z), TILE, e0, 1.6, siteTile.position);
      trayPlate.visible = true;
      // 4. the tenant signs
      const e3 = easeInOutCubic(within(u, 3, 0, 0.7));
      lease.visible = e3 > 0.001;
      arc(_p.set(CARDS.tenant.pile.x, 0.9, CARDS.tenant.pile.z), LEASE_AT, e3, 2.4, lease.position);
      lease.rotation.set(-0.25, YAW, 0);
      // the building's money: at the partner's and lender's cards, then on the tray, then spent
      const spend = within(u, 5, 0.05, 0.8);
      for (let i = 0; i < N.build; i++) {
        const who = ARRIVE[i];
        const card = CARDS[who === 'dev' ? 'developer' : who];
        const k = who === 'dev' ? i : who === 'partner' ? i - SPLIT.dev : i - SPLIT.dev - SPLIT.partner;
        const n = who === 'dev' ? SPLIT.dev : who === 'partner' ? SPLIT.partner : SPLIT.loan;
        const home = slot(k, card.pile, card.foot, _p);
        // when it appears at its owner's card
        const shown = who === 'lender' ? within(u, 4, 0.1 + (k / n) * 0.2, 0.3 + (k / n) * 0.2) : who === 'partner' ? within(u, 1, (k / n) * 0.5, 0.3 + (k / n) * 0.5) : within(u, 0, 0.5, 0.8);
        // when it moves to the tray: early money first, the rest only once the lease is signed
        let go;
        if (who === 'partner' && k < EARLY) go = within(u, 2, (k / EARLY) * 0.5, 0.35 + (k / EARLY) * 0.5);
        else if (who === 'lender') go = within(u, 4, 0.34 + (k / n) * 0.5, 0.5 + (k / n) * 0.5);
        else go = within(u, 4, (k / n) * 0.22, 0.14 + (k / n) * 0.22);
        // where it sits in the tower: in the order it arrived
        const order = who === 'partner' && k < EARLY ? k : who === 'dev' ? EARLY + k : who === 'partner' ? k + SPLIT.dev : i;
        const seat = slot(order, TOWER, 5, _q);
        arc(home, seat, easeInOutCubic(go), 2.4);
        // 6. spent: it goes to the builders, and a building stands where the money was
        const out = easeInOutCubic(span(spend, (order / N.build) * 0.6, (order / N.build) * 0.6 + 0.4));
        if (out > 0) arc(_p.copy(_a), slot(order, CARDS.builder.pile, CARDS.builder.foot, _q), out, 2.6);
        put(B.build, i, _a, clamp(shown * 3));
        paint(B.build, i, COL[who]);
      }
      const built = within(u, 5, 0.2, 0.95);
      miniHalls.forEach((m, k) => {
        m.visible = built > k * 0.2 + 0.01;
        m.scale.y = Math.max(0.01, easeOutCubic(span(built, k * 0.2, k * 0.2 + 0.3)));
        m.position.set(siteTile.position.x - 0.6 + k * 0.4, 0.18 + 0.1 * m.scale.y, siteTile.position.z);
      });
      // rent starts with each handover: a trickle from the tenant to the project
      const rent = within(u, 5, 0.4, 1) + within(u, 6, 0, 1);
      for (let i = 0; i < RENT_N; i++) {
        if (i >= 28) {
          B.rent.setMatrixAt(i, hidden);
          continue;
        }
        const e = easeInOutCubic(span(rent, (i / 28) * 1.5, (i / 28) * 1.5 + 0.3));
        arc(slot(0, CARDS.tenant.pile, 1, _p), slot(i, RENT_PILE, 4, _q), e, 2);
        put(B.rent, i, _a, clamp(e * 6));
        paint(B.rent, i, COL.rent, 1, COL.rent);
      }
      // 7. refinanced: new, cheaper debt pays the lender back
      for (let i = 0; i < N.refi; i++) {
        const e = easeInOutCubic(within(u, 6, 0.12 + (i / N.refi) * 0.4, 0.42 + (i / N.refi) * 0.4));
        const shown = within(u, 6, (i / N.refi) * 0.2, 0.1 + (i / N.refi) * 0.2);
        arc(slot(i, CARDS.bonds.pile, CARDS.bonds.foot, _p), slot(i, CARDS.lender.pile, CARDS.lender.foot, _q), e, 2.4);
        put(B.refi, i, _a, clamp(shown * 3));
        paint(B.refi, i, COL.refi, 1, COL.refi);
      }
      hide(B.gap);
      hide(B.chips);
    },

    // one signature, and fifteen years of rent behind it
    lease(u) {
      showCards(['tenant']);
      siteTile.visible = trayPlate.visible = true;
      siteTile.position.copy(TILE);
      miniHalls.forEach((m, k) => {
        m.visible = true;
        m.scale.y = 1;
        m.position.set(TILE.x - 0.6 + k * 0.4, 0.28, TILE.z);
      });
      const sign = easeInOutCubic(span(u, 0.02, 0.12));
      lease.visible = true;
      arc(_p.set(CARDS.tenant.pile.x, 0.9, CARDS.tenant.pile.z), LEASE_AT, sign, 2.4, lease.position);
      lease.rotation.set(-0.25, YAW, 0);
      // each year's rent lands as its own stack, in a row along the front of the table
      let year = 0;
      for (let k = 0; k < YEARS; k++) {
        const t0 = 0.16 + k * 0.05;
        if (u >= t0 + 0.02) year = k + 1;
        const base = _q.set(-6.86 + k * 0.98, 0, 3.6);
        for (let j = 0; j < RENT[k]; j++) {
          const e = easeOutCubic(span(u, t0 + (j / RENT[k]) * 0.03, t0 + 0.03 + (j / RENT[k]) * 0.03));
          const p = slot(j, base, 2, _p);
          p.y += (1 - e) * 3;
          put(B.rent, RENT_AT[k] + j, p, clamp(e * 5));
          paint(B.rent, RENT_AT[k] + j, COL.rent, 1, COL.rent);
        }
      }
      readout.phase = u < 0.16 ? 'sign' : u > 0.93 ? 'total' : 'rent';
      readout.year = Math.max(1, year);
      readout.rent = Math.round(144 * 1.03 ** (Math.max(1, year) - 1));
      for (const im of [B.build, B.gap, B.chips, B.refi]) hide(im);
    },

    // the bill: the building, and then what goes in it
    bill(u) {
      showCards([]);
      siteTile.visible = trayPlate.visible = lease.visible = false;
      miniHalls.forEach((m) => (m.visible = false));
      const at = _q.set(-2.2, 0, 0.2);
      for (let i = 0; i < N.build; i++) {
        const e = easeOutCubic(span(u, 0.04 + (i / N.build) * 0.26, 0.1 + (i / N.build) * 0.26));
        const p = slot(i, at, 5, _p);
        p.y += (1 - e) * 4;
        put(B.build, i, p, clamp(e * 4));
        paint(B.build, i, COL.cost);
      }
      const at2 = _q.set(2.2, 0, 0.2);
      for (let i = 0; i < N.chips; i++) {
        const e = easeOutCubic(span(u, 0.42 + (i / N.chips) * 0.42, 0.48 + (i / N.chips) * 0.42));
        const p = slot(i, at2, 5, _p);
        p.y += (1 - e) * 4;
        put(B.chips, i, p, clamp(e * 4));
        paint(B.chips, i, COL.chips, 1, COL.chips);
      }
      readout.phase = u < 0.4 ? 'building' : u < 0.9 ? 'chips' : 'both';
      for (const im of [B.gap, B.rent, B.refi]) hide(im);
    },

    // who pays for the building: the loan at the bottom, the equity on top of it
    loan(u) {
      showCards(['lender', 'partner', 'developer']);
      siteTile.visible = trayPlate.visible = lease.visible = false;
      miniHalls.forEach((m) => (m.visible = false));
      const at = _q.set(0, 0, 0.2);
      const wave = (a, b, i, n) => smoothstep(a + (i / n) * (b - a) * 0.7, a + (i / n) * (b - a) * 0.7 + (b - a) * 0.3, u);
      for (let i = 0; i < N.build; i++) {
        const who = SENIOR[i];
        const k = who === 'lender' ? wave(0.12, 0.42, i, SPLIT.loan) : who === 'partner' ? wave(0.46, 0.72, i - SPLIT.loan, SPLIT.partner) : wave(0.78, 0.88, i - SPLIT.loan - SPLIT.partner, SPLIT.dev);
        put(B.build, i, slot(i, at, 5, _p));
        paint(B.build, i, COL[who], k);
      }
      readout.phase = u < 0.12 ? 'cost' : u < 0.46 ? 'debt' : u < 0.78 ? 'equity' : 'dev';
      for (const im of [B.gap, B.rent, B.refi, B.chips]) hide(im);
    },

    // sold: the gap between cost and value, and who walks away with it
    split(u) {
      showCards(['lender', 'partner', 'developer']);
      siteTile.visible = trayPlate.visible = lease.visible = false;
      miniHalls.forEach((m) => (m.visible = false));
      const at = v(0, 0, 0.2);
      const T = { value: [0.1, 0.32], lender: [0.38, 0.54], partner: [0.58, 0.76], dev: [0.8, 0.94] };
      const leave = (who, i, n) => easeInOutCubic(span(u, T[who][0] + (i / n) * (T[who][1] - T[who][0]) * 0.6, T[who][0] + (i / n) * (T[who][1] - T[who][0]) * 0.6 + (T[who][1] - T[who][0]) * 0.4));
      for (let i = 0; i < N.build; i++) {
        const who = SENIOR[i];
        const k = who === 'lender' ? i : who === 'partner' ? i - SPLIT.loan : i - SPLIT.loan - SPLIT.partner;
        const n = who === 'lender' ? SPLIT.loan : who === 'partner' ? SPLIT.partner : SPLIT.dev;
        const card = CARDS[who === 'dev' ? 'developer' : who];
        arc(slot(i, at, 5, _p), slot(k, card.pile, who === 'partner' ? 6 : card.foot, _q), leave(who, k, n), 3);
        put(B.build, i, _a);
        paint(B.build, i, COL[who]);
      }
      // the gap appears on top of the cost, pale, then follows its owners
      for (let i = 0; i < N.gap; i++) {
        const mine = i < SPLIT.gapPartner ? 'partner' : 'dev';
        const k = mine === 'partner' ? i : i - SPLIT.gapPartner;
        const n = mine === 'partner' ? SPLIT.gapPartner : SPLIT.gapDev;
        const e = easeOutCubic(span(u, T.value[0] + (i / N.gap) * 0.16, T.value[0] + 0.06 + (i / N.gap) * 0.16));
        const p = slot(N.build + i, at, 5, _p);
        p.y += (1 - e) * 4;
        const card = CARDS[mine === 'dev' ? 'developer' : 'partner'];
        const own = mine === 'partner' ? SPLIT.partner : SPLIT.dev;
        const g = leave(mine, k, n);
        arc(p, slot(own + k, card.pile, mine === 'partner' ? 6 : card.foot, _q), g, 3.4);
        put(B.gap, i, _a, clamp(e * 4));
        paint(B.gap, i, COL[mine], smoothstep(0, 0.5, g), COL.gap);
      }
      readout.phase = u < T.value[0] ? 'cost' : u < T.lender[0] ? 'value' : u < T.partner[0] ? 'lender' : u < T.dev[0] ? 'partner' : 'dev';
      for (const im of [B.rent, B.refi, B.chips]) hide(im);
    },
  };

  function set(mode, u) {
    view.mode = mode;
    view.u = u;
    readout.done = 0;
    readout.now = -1;
    MODES[mode](u);
    flush();
  }

  // ---------- where the camera stands ----------
  const at = (x, y, z, yaw, pitch, dist, side = 0.03) => ({ tx: x, ty: y, tz: z, yaw, pitch, dist, side });
  const VIEW = {
    table: at(0, 0.7, -0.4, 0.3, 0.6, 44),
    table2: at(0, 0.7, -0.4, 0.36, 0.58, 43),
    rentA: at(0.2, 1.1, 2.2, 0.86, 0.4, 36),
    rentB: at(0.6, 1.2, 2.2, 0.8, 0.38, 36),
    rentAll: at(0.4, 1.0, 1.4, 0.74, 0.44, 40),
    bill: at(0, 2.5, 0.2, 0.42, 0.3, 36),
    bill2: at(0, 2.7, 0.2, 0.34, 0.27, 38),
    stack: at(0, 1.2, -0.4, 0.34, 0.5, 43),
    stack2: at(0, 1.2, -0.4, 0.28, 0.5, 43),
    sold: at(0, 2.0, -0.4, 0.34, 0.44, 43),
    sold2: at(0, 1.2, -0.4, 0.3, 0.56, 44),
  };
  const KEYS = {
    parties: [[0, 'table'], [1, 'table2']],
    lease: [[0, 'table'], [0.16, 'rentA'], [0.5, 'rentA'], [0.86, 'rentB'], [0.96, 'rentAll'], [1, 'rentAll']],
    bill: [[0, 'bill'], [1, 'bill2']],
    loan: [[0, 'stack'], [1, 'stack2']],
    split: [[0, 'sold'], [0.36, 'sold'], [0.6, 'sold2'], [1, 'sold2']],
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
  const T = (id, text, p, dir, from, to, big) => ({ id, text, at: v(p[0], p[1], p[2]), dir, from, to, big });
  const pileTop = (card, n, per = CARDS[card].foot) => [CARDS[card].pile.x, 0.5 + Math.ceil(n / (per * per)) * P, CARDS[card].pile.z];
  const TAGS = {
    parties: [
      T('site', 'The site, held by option', [TILE.x, 0.5, TILE.z], 'n', STEP[0] + 0.07, STEP[1]),
      T('eq', 'The equity partner’s money', pileTop('partner', 37), 'n', STEP[1] + 0.05, STEP[2]),
      T('early', 'Deposits, design, permits', [TOWER.x, 0.8, TOWER.z], 'n', STEP[2] + 0.07, STEP[3]),
      T('lease', 'The lease', [LEASE_AT.x, 2.0, LEASE_AT.z], 'n', STEP[3] + 0.08, STEP[4]),
      T('loan', 'The loan, released in stages', pileTop('lender', 74), 'n', STEP[4] + 0.03, STEP[4] + 0.07),
      T('paid', 'Spent on the build', pileTop('builder', 113), 'n', STEP[5] + 0.1, STEP[6] + 0.02),
      T('rent', 'Rent', [RENT_PILE.x + 1, 0.6, RENT_PILE.z], 'e', STEP[5] + 0.1, 1.01),
      T('refi', 'The construction loan, repaid', pileTop('lender', 74), 'n', STEP[6] + 0.09, 1.01),
    ],
    lease: [
      T('y1', 'Year 1', [-6.86, 2.3, 3.6], 'n', 0.2, 0.9),
      T('y15', 'Year 15', [-6.86 + 14 * 0.98, 3.2, 3.6], 'n', 0.9, 1.01),
      T('doc', 'Signed before anything is built', [LEASE_AT.x, 2.0, LEASE_AT.z], 'n', 0.12, 0.3),
    ],
    bill: [
      T('b', 'The building, with its power and cooling', [-2.2, 2.7, 0.2], 'n', 0.3, 1.01, '$1.13B'),
      T('c', 'Chips and servers', [2.2, 5.8, 0.2], 'n', 0.86, 1.01, '$2.82B'),
    ],
    loan: [
      T('l', 'The loan', [1.2, 0.8, 1.3], 'e', 0.3, 1.01, '65%'),
      T('p', 'The equity partner', [1.2, 1.95, 1.3], 'e', 0.62, 1.01, '33%'),
      T('d', 'The developer', [1.2, 2.5, 1.3], 'e', 0.86, 1.01, '2%'),
    ],
    split: [
      T('v', 'Worth, once leased', [0, 4.5, 0.2], 'n', 0.3, 0.4, '$2.22B'),
      T('l', 'Its loan back, with interest', pileTop('lender', 74), 'n', 0.52, 1.01, '$735M'),
      T('p', 'To the equity partner', pileTop('partner', 121, 6), 'n', 0.74, 1.01, '$1.22B'),
      T('d', 'To the developer', pileTop('developer', 27), 'n', 0.92, 1.01, '$270M'),
    ],
  };

  set('parties', 0);

  return {
    group,
    groundY: -0.5,
    readout,
    set,
    pose,
    night: () => 0,
    tagsAt: (mode, u) => (TAGS[mode] || []).filter((t) => u >= t.from && u < t.to),
    update() {},
  };
}
