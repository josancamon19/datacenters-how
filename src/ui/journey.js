import * as THREE from 'three';
import { STEPS } from '../data/story.js';
import { COMPANIES } from '../data/companies.js';
import { placeFor } from '../data/market.js';
import { Globe } from '../three/globe.js';
import { el, clamp, lerp, smoothstep, span, damp, easeInOutCubic, prefersReducedMotion } from '../lib/util.js';
import { whoList } from './popover.js';
import { peek } from './peek.js';
import { tagNote } from './peeks.js';
import { READOUTS } from '../data/readouts.js';
import { DEALS, SEATS } from '../data/deals.js';

const AMB_RGB = { day: [236, 240, 238], ledger: [201, 226, 209], dark: [14, 17, 20] };

const _v = new THREE.Vector3();
const _p = {};

const sayLine = (line, big, small) => line.replaceChildren(big, el('small', { text: small }));

function buildStep(s, i, readoutOf) {
  const no = String(i + 1).padStart(2, '0');
  // What changes as the step is scrolled: the line that says what the picture is showing.
  // Kept apart so that a narrow screen can pin it under the picture. Every line the step
  // can say is in the page from the start and only the current one shows: a narrow screen
  // stacks them in one cell, so the box is as tall as the longest and stays that tall.
  const said = Object.entries((s.readout && READOUTS[s.id]) || {}).map(([phase, text]) => {
    const line = el('span', { class: 'say', dataset: { phase } });
    try {
      // a line with figures in it is written out with the scene's opening figures for now
      sayLine(line, ...(typeof text === 'function' ? text(readoutOf(s)) : text));
    } catch {
      // it is written when the scene first says it
    }
    return line;
  });
  const live = [s.readout ? el('p', { class: 'readout', dataset: { readout: s.id }, 'aria-live': 'off' }, said) : null].filter(Boolean);
  // The label is kept apart from the rest so that a narrow screen can pin the two
  // separately: the label as a bar under the picture, the rest beneath it.
  const rest = el('div', { class: 'rest' }, [
    el('h2', { text: s.title }),
    ...s.body.map((t) => el('p', { text: t })),
    s.neck ? el('p', { class: 'neck' }, [el('b', { text: `Bottleneck ${s.neck.n}` }), s.neck.text]) : null,
    live.length ? el('div', { class: 'live' }, live) : null,
    // a list the picture works through as the step is scrolled: checks passed, parties in order
    s.checklist
      ? el(
          'ol',
          { class: `checks${s.checklist.ordered ? ' is-ordered' : ''}${s.checklist.key ? ' is-key' : ''}`, dataset: { checks: s.id } },
          // a key to the picture gives each row the colour of the thing it names
          // and, where the list is a list of needs, how much of each
          s.checklist.items.map(([name, text, color, amount]) => el('li', { style: color ? `--c:${color}` : null }, [el('b', { text: name }), amount ? el('em', { text: amount }) : null, text ? el('span', { text }) : null]))
        )
      : null,
    s.compare
      ? el('table', { class: 'compare' }, [
          el('thead', {}, el('tr', {}, [el('td'), ...s.compare.cols.map((c) => el('th', { scope: 'col', text: c }))])),
          el(
            'tbody',
            {},
            s.compare.rows.map(([label, ...cells]) => el('tr', {}, [el('th', { scope: 'row', text: label }), ...cells.map((c) => el('td', { text: c }))]))
          ),
        ])
      : null,
    s.facts
      ? el(
          'dl',
          { class: 'facts' },
          s.facts.map(([k, v]) => el('div', {}, [el('dt', { text: k }), el('dd', { text: v })]))
        )
      : null,
    // real deals, one at a time: a tab for each, and who sat in which seat
    ...(s.deals
      ? [
          el('p', { class: 'who-label', text: s.deals.label }),
          el('div', { class: 'deals', dataset: { deals: s.id } }, [
            el(
              'div',
              { class: 'deal-tabs', role: 'tablist', 'aria-label': 'Real deals' },
              DEALS.map((d, i) => el('button', { type: 'button', role: 'tab', 'aria-selected': String(i === 0), dataset: { deal: d.id }, text: d.tab }))
            ),
            el('p', { class: 'deal-name' }),
            el('dl', { class: 'cast' }),
          ]),
        ]
      : []),
    s.analogy ? el('p', { class: 'analogy', text: s.analogy }) : null,
    s.note ? el('p', { class: 'src', text: s.note }) : null,
    // one question a reader might still have, or several
    ...[].concat(s.more || []).map((m) =>
      el('details', {}, [
        el('summary', { text: m.label }),
        el(
          'div',
          {},
          m.body.map((t) => el('p', { text: t }))
        ),
      ])
    ),
    ...whoList(s.who, s.whoLabel),
    ...whoList(s.who2, s.who2Label),
  ]);
  const card = el('div', { class: 'card' }, [el('p', { class: 'num' }, [el('b', { text: no }), el('span', { text: s.place })]), rest]);
  return el('article', { class: 'step', id: `step-${s.id}`, style: `--len:${s.len}` }, el('div', { class: 'col' }, card));
}

/**
 * Reads the scroll position and decides everything the fixed stage shows:
 * which canvas, which light, where the globe looks, how far each animation has run.
 */
export function createJourney({ stage, actors, explorer, places, arcs }) {
  const reduced = prefersReducedMotion();
  const dom = {
    journey: document.getElementById('journey'),
    rail: document.getElementById('rail'),
    parties: document.getElementById('parties'),
    backdrop: document.getElementById('backdrop'),
    stage: document.getElementById('stage'),
    objLayer: document.getElementById('obj-layer'),
    globeLayer: document.getElementById('globe-layer'),
    callouts: document.getElementById('callouts'),
  };

  const globe = new Globe(document.getElementById('globe-canvas'), document.getElementById('globe-labels'), { places, arcs });

  // ---------- build the text column and the chapter rail ----------
  const stepEls = STEPS.map((s, i) => {
    const node = buildStep(s, i, (step) => actors[step.actor]?.readout || {});
    dom.journey.append(node);
    return node;
  });
  const railLinks = STEPS.map((s, i) => {
    const no = String(i + 1).padStart(2, '0');
    const a = el('a', { href: `#step-${s.id}`, class: s.neck ? 'is-neck' : null, 'aria-label': `Step ${no}: ${s.title}${s.neck ? ` (bottleneck ${s.neck.n})` : ''}` }, el('span', {}, [no, el('i', { text: ` ${s.title}` })]));
    dom.rail.append(a);
    return a;
  });

  // ---------- what the globe needs to know about each step ----------
  const arcStep = {};
  const placeFirst = {};
  const perStep = STEPS.map((s, si) => {
    if (!s.globe) return null;
    for (const [id, t0, t1] of s.globe.routes) arcStep[id] = { step: si, t0, t1 };
    const map = {};
    for (const [id, at, text] of s.globe.places) {
      map[id] = { at, text };
      if (!placeFirst[id]) placeFirst[id] = { step: si, at };
    }
    const keys = s.globe.focus.map(([t, lat, lon, dist]) => ({ t, q: Globe.quatFor(lat, lon), dist }));
    return { map, keys };
  });
  const defaultText = Object.fromEntries(Object.entries(places).map(([id, p]) => [id, { name: p.name, note: p.note, dir: p.dir }]));

  function focusAt(keys, t) {
    let j = 0;
    while (j < keys.length - 2 && t > keys[j + 1].t) j++;
    const a = keys[j];
    const b = keys[Math.min(j + 1, keys.length - 1)];
    const u = b.t > a.t ? easeInOutCubic(span(t, a.t, b.t)) : 1;
    globe.focusQ.slerpQuaternions(a.q, b.q, u);
    globe.dist = lerp(a.dist, b.dist, u);
  }

  // ---------- segments of the page ----------
  const segs = [
    { key: 'o:hero', view: 'object', actor: 'campus', ambient: 'day', hero: true },
    ...STEPS.map((s, si) => ({
      key: s.view === 'globe' ? 'g' : `o:${s.actor}`,
      view: s.view,
      actor: s.actor,
      ambient: s.ambient,
      portal: s.portal,
      step: s,
      si,
      el: stepEls[si],
    })),
    { key: 'x', view: 'none', ambient: STEPS[STEPS.length - 1].ambient, after: true },
  ];

  const L = { narrow: false, sw: -50, vh: window.innerHeight, partiesTop: 0 };
  // The page's lengths are set in vh. On a phone that is the window with the address bar
  // tucked away, and it stays that size whether the bar is showing or not, while
  // window.innerHeight follows the bar. The story is read in the unit the page is laid
  // out in, so the picture does not jump each time the bar comes or goes.
  const vhProbe = el('div', { 'aria-hidden': 'true', style: 'position:fixed;top:0;left:0;width:0;height:100vh;visibility:hidden;pointer-events:none' });
  document.body.append(vhProbe);
  // what wears the backdrop's colour on a narrow screen: the band, and each step's bar
  const bgEls = [dom.stage, ...stepEls.map((node) => node.querySelector('.num'))];
  const setTextHeight = (rest) => rest.closest('.step').style.setProperty('--h', `${rest.offsetHeight}px`);
  // the text changes height as it is scrolled (the line that says what the picture shows)
  if (typeof ResizeObserver !== 'undefined') {
    const watch = new ResizeObserver((entries) => entries.forEach((e) => setTextHeight(e.target)));
    for (const node of stepEls) watch.observe(node.querySelector('.rest'));
  }

  function measure() {
    const sy = window.scrollY;
    L.vh = vhProbe.offsetHeight || window.innerHeight;
    const jt = dom.journey.getBoundingClientRect().top + sy;
    segs[0].top = 0;
    segs[0].bottom = jt;
    STEPS.forEach((s, si) => {
      const r = stepEls[si].getBoundingClientRect();
      segs[si + 1].top = r.top + sy;
      segs[si + 1].bottom = r.bottom + sy;
    });
    const last = segs[segs.length - 2];
    segs[segs.length - 1].top = last.bottom;
    segs[segs.length - 1].bottom = last.bottom + L.vh;
    // where the page below the journey starts, so that no frame has to ask the page
    L.partiesTop = dom.parties.getBoundingClientRect().top + sy;
    holdChecks();
    // how tall each step's text is: a narrow screen pins it by its last line (see .rest)
    for (const node of stepEls) setTextHeight(node.querySelector('.rest'));
    const wide = window.innerWidth > 860;
    // beside the text on a wide screen; in its own band, centred, on a narrow one
    stage.setShift(wide ? 0.14 : 0, 0);
    globe.setShift(wide ? 0.14 : 0, 0);
    L.narrow = !wide;
    // A step takes the stage when its top edge has come this far up the window, in
    // percent of the window's height: halfway where the text is pinned beside the
    // picture, sooner where the text scrolls in under it.
    L.sw = wide ? -50 : -82;
  }

  function locate(yc) {
    for (let k = 0; k < segs.length; k++) {
      const s = segs[k];
      if (yc < s.bottom || k === segs.length - 1) return { k, t: clamp((yc - s.top) / (s.bottom - s.top)) };
    }
    return { k: 0, t: 0 };
  }

  const ambOf = (seg, t) => {
    const a = seg.ambient;
    if (a === 'auto') {
      // daylight outside, lights off once the camera is in the hall
      const k = actors[seg.actor].night(seg.step.mode, t);
      return { day: 1 - k, ledger: 0, dark: k };
    }
    return { day: +(a === 'day'), ledger: +(a === 'ledger'), dark: +(a === 'dark') };
  };
  const mixW = (a, b, k) => ({ day: lerp(a.day, b.day, k), ledger: lerp(a.ledger, b.ledger, k), dark: lerp(a.dark, b.dark, k) });

  // ---------- tags on object scenes ----------
  const tagEls = {};
  const liveTags = new Set();
  function tag(id, x, y, dir, big, text, color) {
    // skip a label that would sit under the masthead, off the page, or in the text column
    if (y < 78 || y > stage.h - 24 || (stage.w > 860 && x < stage.w * 0.41)) return;
    let node = tagEls[id];
    if (!node) {
      node = tagEls[id] = el('div', { class: 'tag' });
      dom.callouts.append(node);
      // some labels have more to say: point at one and a note opens beside it
      const note = tagNote(id);
      if (note) {
        node.classList.add('has-note');
        peek(node, note);
      }
    }
    const key = `${big || ''}|${text}`;
    if (node._key !== key) {
      node._key = key;
      node.replaceChildren(...(big ? [el('b', { text: big })] : []), text);
    }
    node.dataset.dir = dir || 'e';
    // a label for one of several colour-coded things wears that colour on its edge
    node.classList.toggle('has-key', color != null);
    if (color != null) node.style.setProperty('--c', `#${color.toString(16).padStart(6, '0')}`);
    node.style.setProperty('--x', `${x.toFixed(1)}px`);
    node.style.setProperty('--y', `${y.toFixed(1)}px`);
    node.classList.add('is-on');
    liveTags.add(id);
  }
  function flushTags() {
    for (const [id, node] of Object.entries(tagEls)) if (!liveTags.has(id)) node.classList.remove('is-on');
    liveTags.clear();
  }

  // ---------- small DOM writers that only touch the page when something changed ----------
  const cache = {};
  const put = (name, value, fn) => {
    if (cache[name] === value) return;
    cache[name] = value;
    fn(value);
  };
  const readouts = {};
  for (const node of dom.journey.querySelectorAll('[data-readout]')) readouts[node.dataset.readout] = node;
  const setReadout = (name, phase, big, small) =>
    put(`r:${name}`, `${phase}|${big}|${small}`, (key) => {
      for (const line of readouts[name].children) {
        const on = line.dataset.phase === phase;
        line.classList.toggle('is-on', on);
        if (on && line._key !== key) {
          line._key = key;
          sayLine(line, big, small);
        }
      }
    });

  // a real deal, seated: its names in the card's list and on the place cards in the picture
  for (const box of dom.journey.querySelectorAll('[data-deals]')) {
    const tabs = [...box.querySelectorAll('[data-deal]')];
    const seat = (id) => {
      const d = DEALS.find((x) => x.id === id);
      tabs.forEach((t) => t.setAttribute('aria-selected', String(t.dataset.deal === id)));
      box.querySelector('.deal-name').textContent = d.name;
      const rows = [...SEATS.filter(([k]) => d.seats[k]).map(([k, role]) => [role, d.seats[k]]), ...(d.extra || [])];
      box.querySelector('.cast').replaceChildren(...rows.map(([role, who]) => el('div', {}, [el('dt', { text: role }), el('dd', { text: who })])));
      actors.money.setCast(d.cards);
    };
    box.addEventListener('click', (e) => {
      const t = e.target.closest('[data-deal]');
      if (t) seat(t.dataset.deal);
    });
    seat(DEALS[0].id);
  }

  // lists that fill in as their step is scrolled
  const checkLists = {};
  const checkEls = [...dom.journey.querySelectorAll('[data-checks]')];
  for (const node of checkEls) checkLists[node.dataset.checks] = [...node.children];
  // The item a list has reached carries a note, and the notes are not all one length. On
  // a narrow screen the text is pinned by its last line, so a list that grew and shrank
  // as it was worked through would move every line above it. Room is held for the
  // longest note instead: there the notes not showing are folded shut, not taken out,
  // so each can still be measured (see .checks in the stylesheet).
  function holdChecks() {
    const holds = checkEls.map((ol) => {
      let rows = 0;
      let open = 0;
      let longest = 0;
      for (const li of ol.children) {
        rows += li.getBoundingClientRect().height;
        const note = li.querySelector(':scope > span');
        if (!note) continue;
        open += note.getBoundingClientRect().height;
        longest = Math.max(longest, note.scrollHeight);
      }
      return Math.ceil(ol.offsetHeight - ol.clientHeight + rows - open + longest);
    });
    checkEls.forEach((ol, i) => ol.style.setProperty('--hold', `${holds[i]}px`));
  }
  const setChecks = (id, n, now) =>
    put(`c:${id}`, `${n}|${now}`, () =>
      checkLists[id].forEach((li, i) => {
        li.classList.toggle('is-on', i < n);
        li.classList.toggle('is-now', i === now);
      })
    );

  const S = { y: window.scrollY, k: 0, t: 0, u: 0, objOp: 1, globeOp: 0, seg: segs[0] };

  // The last globe step at or before each step: what the globe shows if it is called up
  // while an object scene is on.
  const globeBefore = [];
  STEPS.forEach((s, si) => globeBefore.push(s.globe ? si : si ? globeBefore[si - 1] : 0));

  // ---------- finding a company on the globe ----------
  // Point at a company's name on a map step and the globe turns to where it is, with a
  // dot and its name. It goes back to the story when you move away or scroll on.
  const P = { k: 0, target: 0, q: new THREE.Quaternion(), dist: 3.3, id: null, holdUntil: 0, timer: 0, hover: 0, chip: null, y0: 0, k0: 0 };
  function findCompany(id, hold = 0) {
    const seg = S.seg;
    // only where the map is already on show: an object scene is never swapped out for it
    if (!seg.step || seg.view !== 'globe') return;
    const place = placeFor(id, seg.step.id);
    if (!place) return;
    clearTimeout(P.timer);
    P.id = id;
    P.target = 1;
    // where the page was when this started: scrolling on from here ends it
    P.y0 = window.scrollY;
    P.k0 = S.k;
    Globe.quatFor(place.lat, place.lon, P.q);
    // come in closer where the neighbours are close together
    P.dist = { TW: 1.3, NL: 2.0, BE: 2.0, AT: 2.1, DE: 2.2, KR: 2.1, JP: 2.5, GB: 2.6, FI: 2.4, NO: 2.4, IE: 2.2, FR: 2.4, CH: 2.1, US: 2.6 }[place.cc] || 3.3;
    globe.setPing({ lat: place.lat, lon: place.lon, title: COMPANIES[id].name, sub: [place.city, place.kind].filter(Boolean).join(', ') });
    globe.resetUser();
    if (hold) P.holdUntil = performance.now() + hold;
  }
  function letGo(delay = 280) {
    clearTimeout(P.timer);
    P.timer = setTimeout(() => (P.target = 0), Math.max(delay, P.holdUntil - performance.now()));
  }
  /** Drop it now: the reader has scrolled on, and the story takes the stage back. */
  function dropNow() {
    clearTimeout(P.timer);
    clearTimeout(P.hover);
    P.target = 0;
    P.holdUntil = 0;
    P.chip = null;
    // the dot and name go at once; the globe eases back on its own
    globe.setPing(null);
    P.id = null;
  }
  const journeyChip = (node) => {
    const c = node?.closest?.('.chip');
    return c && dom.journey.contains(c) ? c : null;
  };
  // Only a real movement of the pointer counts. A name that slides under a resting
  // pointer while the page scrolls must not send the globe anywhere.
  document.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    const c = journeyChip(e.target);
    if (c === P.chip) return;
    P.chip = c;
    clearTimeout(P.hover);
    if (!c) return letGo();
    const y = window.scrollY;
    P.hover = setTimeout(() => {
      if (P.chip === c && Math.abs(window.scrollY - y) < 4) findCompany(c.dataset.id);
    }, 170);
  });
  dom.journey.addEventListener('focusin', (e) => {
    // keyboard focus only; a mouse click is handled below
    const c = journeyChip(e.target);
    if (c && c.matches(':focus-visible')) findCompany(c.dataset.id);
  });
  dom.journey.addEventListener('focusout', (e) => {
    if (journeyChip(e.target)) letGo();
  });
  dom.journey.addEventListener('click', (e) => {
    const c = journeyChip(e.target);
    if (!c) return;
    findCompany(c.dataset.id, 4500);
    letGo(4500);
  });

  // ---------- turning the globe by hand ----------
  // The reader's view holds until they scroll on; then it eases back to the story's.
  const U = { active: false, y: 0, k: -1 };
  globe.onUser = () => {
    U.active = true;
    U.y = window.scrollY;
    U.k = S.k;
  };

  // Something else can take the stage for a while (a side path): until it hands the
  // stage back, the story neither moves nor draws.
  let held = false;

  function update(time, dt) {
    if (held) return;
    const vh = L.vh;
    const y = window.scrollY;
    S.y = reduced ? y : damp(S.y, y, 11, dt);
    if (Math.abs(S.y - y) < 0.4) S.y = y;
    const sw = L.sw;
    const { k, t } = locate(S.y - (sw / 100) * vh);
    const seg = segs[k];
    const prev = segs[k - 1];
    const next = segs[k + 1];
    S.k = k;
    S.t = t;
    S.seg = seg;

    // Scroll distance into this segment and its length, both in percent of the viewport.
    // The text is pinned from 0 to len - 100; `u` runs a little wider than that, so
    // things are already moving as the text arrives and still settling as it leaves.
    const into = ((S.y - seg.top) / vh) * 100;
    const len = ((seg.bottom - seg.top) / vh) * 100;
    const pinned = Math.max(1, len - 100);
    const u = clamp((into - sw - 20) / (pinned + 60));
    S.u = u;

    // ----- which canvas, how visible -----
    const fin = !prev || prev.key === seg.key ? 1 : smoothstep(sw + 3, sw + 19, into);
    const fout = !next || next.key === seg.key ? 1 : 1 - smoothstep(pinned + 81 + sw, pinned + 97 + sw, into);
    const op = fin * fout;
    let objOp = seg.view === 'object' ? op * explorer.state.fade : 0;
    // the picture dips out for a moment as the camera goes through the data center's roof
    if (seg.step && seg.view === 'object' && actors[seg.actor].dip) objOp *= actors[seg.actor].dip(seg.step.mode, u);
    let globeOp = seg.view === 'globe' ? op : 0;

    // a company being looked for brings the globe forward, whatever was showing;
    // scrolling on, or reaching another step, hands the stage straight back
    if (P.target && (Math.abs(y - P.y0) > 14 || P.k0 !== k)) dropNow();
    P.k = damp(P.k, P.target, P.target ? 5.5 : 9, dt);
    if (!P.target && P.k < 0.004) {
      P.k = 0;
      if (P.id) {
        globe.setPing(null);
        P.id = null;
      }
    }
    if (!seg.step) P.target = 0;
    const peek = seg.step ? easeInOutCubic(P.k) : 0;
    const showGlobe = globeOp > 0.004;
    S.objOp = objOp;
    S.globeOp = globeOp;
    stage.opacity = objOp;
    globe.opacity = globeOp;

    const near = t < 0.5 ? prev : next;
    let origin = '50% 50%';
    let gScale = 1 + 0.16 * (1 - (seg.view === 'globe' ? op : peek));
    if (seg.view === 'globe' && near && near.view === 'object' && near.portal) {
      const sc = globe.screenOf(near.portal);
      origin = `${sc.x.toFixed(0)}px ${sc.y.toFixed(0)}px`;
      gScale = 1 + 1.7 * Math.pow(1 - op, 1.6);
    }
    put('gOp', globeOp.toFixed(3), (v) => (dom.globeLayer.style.opacity = v));
    put('gTf', `${origin}|${gScale.toFixed(3)}`, () => {
      dom.globeLayer.style.transformOrigin = origin;
      dom.globeLayer.style.transform = `scale(${gScale.toFixed(3)})`;
    });
    put('oOp', objOp.toFixed(3), (v) => (dom.objLayer.style.opacity = v));
    put('oTf', (1 - 0.1 * (1 - (seg.view === 'object' ? op : 0))).toFixed(3), (v) => (dom.objLayer.style.transform = `scale(${v})`));
    put('oPe', objOp > 0.5, (v) => (dom.objLayer.style.pointerEvents = v ? 'auto' : 'none'));
    put('gPe', globeOp > 0.5, (v) => (dom.globeLayer.style.pointerEvents = v ? 'auto' : 'none'));

    if (U.active && (Math.abs(y - U.y) > 60 || U.k !== k)) {
      U.active = false;
      globe.resetUser();
    }
    if (!showGlobe && globe.userMoved) {
      globe.userQ.identity();
      globe.userZoom = 1;
    }

    // ----- the light -----
    let W = ambOf(seg, u);
    if (into < sw + 12 && prev) W = mixW(ambOf(prev, 1), W, 0.5 + 0.5 * smoothstep(sw, sw + 12, into));
    else if (into > pinned + 88 + sw && next) W = mixW(W, ambOf(next, 0), 0.5 * smoothstep(pinned + 88 + sw, pinned + 100 + sw, into));
    const rgb = [0, 1, 2].map((c) => Math.round(AMB_RGB.day[c] * W.day + AMB_RGB.ledger[c] * W.ledger + AMB_RGB.dark[c] * W.dark));
    put('bg', rgb.join(','), (v) => {
      dom.backdrop.style.background = `rgb(${v})`;
      // The same colour for the picture's band and the pinned bars on a narrow screen.
      // It is handed to those alone: set on the page, every element in it would be
      // restyled on each frame the light is changing.
      for (const node of bgEls) node.style.setProperty('--bg', `rgb(${v})`);
    });
    // from the last measurement, not from the page: asking it here would make the browser
    // lay the page out in the middle of every frame that had changed something
    const partiesTop = L.partiesTop - y;
    const overPaper = partiesTop < 56;
    // on a narrow screen the picture's band slides away as the page below the journey arrives
    put('lift', L.narrow ? Math.round(Math.min(0, partiesTop - stage.h)) : 0, (v) => dom.stage.style.setProperty('--lift', `${v}px`));
    const name = overPaper ? 'day' : W.dark > 0.5 ? 'dark' : W.ledger > 0.5 ? 'ledger' : 'day';
    put('amb', name, (v) => (document.body.dataset.ambient = v));
    put('paper', overPaper, (v) => document.body.classList.toggle('over-paper', v));
    stage.setAmbient(W);
    globe.setNight(W.dark);

    // ----- page state -----
    put('hero', !!seg.hero, (v) => document.body.classList.toggle('in-hero', v));
    put('inj', !!seg.step, (v) => document.body.classList.toggle('in-journey', v));
    put('step', seg.step ? seg.step.id : '', (v) => (document.body.dataset.step = v));
    put('rail', seg.step ? seg.si : -1, (v) => railLinks.forEach((a, i) => (i === v ? a.setAttribute('aria-current', 'step') : a.removeAttribute('aria-current'))));
    explorer.setActive(!!seg.hero);

    // ----- the globe -----
    if (showGlobe && seg.step) {
      // on a globe step, that step; otherwise the map as the last globe step left it
      const gi = seg.step.globe ? seg.si : globeBefore[seg.si];
      const gu = seg.step.globe ? u : 1;
      const g = STEPS[gi].globe;
      const info = perStep[gi];
      focusAt(info.keys, gu);
      if (peek > 0) {
        globe.focusQ.slerp(P.q, peek);
        globe.dist = lerp(globe.dist, P.dist, peek);
      }
      globe.quiet = peek > 0.4;
      globe.setMorph(g.gather ? smoothstep(0.0, 0.6, gu) : 1);
      globe.setCountries(g.countries);
      for (const id of Object.keys(globe.arcs)) {
        const a = arcStep[id];
        const p = a.step < gi ? 1 : a.step > gi ? 0 : smoothstep(a.t0, a.t1, gu);
        globe.setArc(id, p, g.finale || a.step === gi ? 1 : 0);
      }
      for (const id of Object.keys(globe.places)) {
        const first = placeFirst[id];
        const here = info.map[id];
        const on = !!first && (first.step < gi || (first.step === gi && gu >= first.at));
        globe.setPlace(id, on, !!here && gu >= here.at && on, here?.text || defaultText[id]);
      }
    }

    // a list on a map step has no scene to pace it: it is gone down evenly
    if (seg.view === 'globe' && seg.step?.checklist) {
      const n = seg.step.checklist.items.length;
      const at = clamp((u - 0.1) / 0.78) * n;
      const done = u >= 0.88 ? n : Math.floor(at);
      setChecks(seg.step.id, done, done === n || u < 0.1 ? -1 : done);
    }

    // ----- the object scenes -----
    if (seg.view === 'object' && !seg.hero) {
      stage.show(seg.actor);
      const actor = actors[seg.actor];
      const mode = seg.step.mode;
      actor.set(mode, u);
      actor.pose(mode, u, stage.rig, stage.w <= 860);
      stage.ground.position.y = actor.groundY ?? 0;
      const r = actor.readout;
      if (seg.step.readout && r) {
        const text = READOUTS[seg.step.id]?.[r.phase];
        if (text) setReadout(seg.step.id, r.phase, ...(typeof text === 'function' ? text(r) : text));
      }
      if (seg.step.checklist && r) setChecks(seg.step.id, r.done ?? 0, r.now ?? -1);
    }
  }

  /** After the frame is drawn: labels that follow things in the 3D scene. */
  function post() {
    if (held) return flushTags();
    const seg = S.seg;
    if (!seg.hero) explorer.post(null);
    if (seg.view === 'object' && !seg.hero && S.objOp > 0.9 && stage.w > 860) {
      const actor = actors[seg.actor];
      for (const g of actor.tagsAt?.(seg.step.mode, S.u) || []) {
        if (g.parent) g.parent.localToWorld(_v.copy(g.at));
        else _v.copy(g.at);
        stage.project(_v, _p);
        tag(`${seg.actor}:${g.id}`, _p.x, _p.y, g.dir, g.big || null, g.text, g.color);
      }
    }
    flushTags();
  }

  function scrollToStep(id) {
    const si = STEPS.findIndex((s) => s.id === id);
    if (si < 0) return;
    const s = segs[si + 1];
    // on a narrow screen the step's first line lands just under the picture
    const lead = L.narrow ? stage.h + 6 : window.innerHeight * 0.04;
    window.scrollTo({ top: s.top - lead, behavior: reduced ? 'auto' : 'smooth' });
  }

  document.addEventListener('click', (e) => {
    const a = e.target.closest?.('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href').slice(1);
    if (id.startsWith('step-')) {
      e.preventDefault();
      scrollToStep(id.slice(5));
    } else if (id === 'journey') {
      e.preventDefault();
      scrollToStep(STEPS[0].id);
    } else if (id === 'campus') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    } else if (id === 'parties') {
      e.preventDefault();
      window.scrollTo({ top: dom.parties.getBoundingClientRect().top + window.scrollY, behavior: reduced ? 'auto' : 'smooth' });
    }
  });

  measure();
  // If the text column changes height after the last resize (a late font, a narrower
  // layout settling), every step below it has moved: measure again. The same goes for
  // the hero above it, which grows on a narrow screen when a layer is opened.
  if (typeof ResizeObserver !== 'undefined') {
    const moved = new ResizeObserver(() => measure());
    moved.observe(dom.journey);
    moved.observe(document.getElementById('campus'));
  }
  return {
    globe,
    state: S,
    update,
    post,
    measure,
    scrollToStep,
    render(time, dt) {
      if (!held) globe.render(time, dt);
    },
    hold(on) {
      held = on;
      // everything the story had written to the page is written again when it resumes
      if (!on) for (const k of Object.keys(cache)) delete cache[k];
    },
    resize() {
      globe.resize();
      measure();
    },
  };
}
