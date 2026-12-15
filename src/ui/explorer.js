import gsap from 'gsap';
import { PARTS, PART_ORDER, SCALE } from '../data/parts.js';
import { el, damp, clamp, prefersReducedMotion } from '../lib/util.js';
import { whoList } from './popover.js';

// Where the camera sits for each layer: yaw, pitch and distance.
const VIEW = {
  shell: { yaw: 0.62, pitch: 0.42, dist: 44 },
  net: { yaw: 0.4, pitch: 0.5, dist: 40 },
  racks: { yaw: 0.56, pitch: 0.62, dist: 36 },
  cooling: { yaw: -0.3, pitch: 0.5, dist: 38 },
  gear: { yaw: 0.5, pitch: 0.56, dist: 36 },
  onsite: { yaw: -0.34, pitch: 0.46, dist: 34 },
  grid: { yaw: 0.8, pitch: 0.44, dist: 32 },
  land: { yaw: 0.5, pitch: 0.7, dist: 60 },
};
const HOME = { yaw: 0.56, pitch: 0.44, dist: 63 };
const RIG_KEYS = ['tx', 'ty', 'tz', 'yaw', 'pitch', 'dist'];

const shown = (obj) => {
  for (let o = obj; o; o = o.parent) if (!o.visible) return false;
  return true;
};

/**
 * The hero: a campus you can take apart. Point at a layer to name it, click to open it.
 * The layers are the ones a deal is cut along: who owns each, and for how long.
 */
export function createExplorer({ stage, campus }) {
  const dom = {
    intro: document.getElementById('intro'),
    detail: document.getElementById('detail'),
    callouts: document.getElementById('callouts'),
    leaders: document.getElementById('leaders'),
    slider: document.getElementById('explode'),
    scale: document.getElementById('scale'),
    canvas: stage.canvas,
    tip: el('div', { class: 'tip', role: 'status' }),
  };
  document.body.append(dom.tip);

  const S = {
    active: true,
    part: null,
    explode: 0,
    explodeTarget: 0,
    fade: 1,
    orbit: { yaw: 0, pitch: 0 },
    drag: null,
    sliding: false,
    hover: null,
  };
  const cur = { tx: 0, ty: 0, tz: 0, yaw: HOME.yaw, pitch: HOME.pitch, dist: 48, fov: 20 };
  const tgt = { ...cur };
  const reduced = prefersReducedMotion();

  // ---------- camera ----------
  function aim() {
    const put = (p, yaw, pitch, dist) => Object.assign(tgt, { tx: p.x, ty: p.y, tz: p.z, yaw, pitch, dist });
    if (S.part) {
      const v = VIEW[S.part];
      return put(campus.focus(S.part), v.yaw, v.pitch, v.dist);
    }
    // closer while the campus is whole, drawing back as it comes apart
    return put(campus.center(), HOME.yaw, HOME.pitch - 0.04 * S.explode, 48 + (HOME.dist - 48) * S.explode);
  }
  function snapRig() {
    aim();
    Object.assign(cur, tgt);
  }

  // ---------- detail panel ----------
  function renderDetail() {
    const home = !S.part;
    dom.intro.hidden = !home;
    dom.detail.hidden = home;
    document.body.classList.toggle('is-drilled', !!S.part);
    dom.scale.textContent = SCALE;
    if (home) return;
    const d = PARTS[S.part];
    const nav = el('nav', { class: 'crumbs', 'aria-label': 'Where you are' }, [
      el('button', { type: 'button', onclick: () => selectPart(null), text: 'The campus' }),
      el('span', { 'aria-hidden': 'true', text: '/' }),
      el('span', { 'aria-current': 'page', text: d.label }),
    ]);
    const i = PART_ORDER.indexOf(S.part);
    const next = PART_ORDER[(i + 1) % PART_ORDER.length];
    const actions = el('div', { class: 'actions' }, [
      el('button', { class: 'btn', type: 'button', onclick: () => selectPart(next), text: `Next: ${PARTS[next].label.toLowerCase()}` }),
      el('button', { class: 'btn quiet', type: 'button', onclick: () => selectPart(null), text: 'Back to the whole campus' }),
    ]);
    dom.detail.replaceChildren(
      ...[
        nav,
        el('h2', { text: d.title }),
        d.what ? el('p', { class: 'what', text: d.what }) : null,
        ...(d.body || []).map((t) => el('p', { text: t })),
        d.facts
          ? el(
              'dl',
              { class: 'facts' },
              d.facts.map(([k, v]) => el('div', {}, [el('dt', { text: k }), el('dd', { text: v })]))
            )
          : null,
        ...whoList(d.who, d.whoLabel),
        actions,
      ].filter(Boolean)
    );
  }

  // ---------- the staged opening ----------
  // The campus is shown whole, then its layers lift apart in one slow move. The reader
  // taking over (the slider, a layer, scrolling on) ends it at once.
  let introTween = null;
  function endIntro(finish) {
    if (!introTween) return;
    introTween.kill();
    introTween = null;
    if (finish) S.explodeTarget = 1;
  }

  function selectPart(id) {
    S.part = id;
    // the model is lent to the journey while the reader is down there: the glow waits
    campus.setSelected(S.active ? id : null);
    if (id) {
      endIntro(false);
      S.explodeTarget = 1;
    }
    gsap.to(S.orbit, { yaw: 0, pitch: 0, duration: 0.5, ease: 'power2.out' });
    renderDetail();
  }

  // ---------- pointing ----------
  function setHover(id, tipText, x, y) {
    S.hover = id;
    campus.setHover(id);
    dom.canvas.style.cursor = id ? 'pointer' : 'grab';
    if (tipText) {
      dom.tip.textContent = tipText;
      dom.tip.style.setProperty('--x', `${x}px`);
      dom.tip.style.setProperty('--y', `${y}px`);
    }
    dom.tip.classList.toggle('is-on', !!tipText);
    for (const c of callouts) c.button.classList.toggle('is-hot', c.id === id);
  }
  function probe(x, y) {
    const hit = stage.raycast(x, y, campus.pickables).find((h) => shown(h.object));
    return hit ? { id: hit.object.userData.type, label: PARTS[hit.object.userData.type].label } : null;
  }
  function hoverAt(x, y) {
    const p = probe(x, y);
    setHover(p ? p.id : null, p ? p.label : null, x, y);
  }
  function clickAt(x, y) {
    const p = probe(x, y);
    selectPart(p && p.id !== S.part ? p.id : p ? p.id : null);
  }

  const cv = dom.canvas;
  cv.addEventListener('pointerdown', (e) => {
    if (!S.active || e.button !== 0) return;
    S.drag = { x: e.clientX, y: e.clientY, yaw: S.orbit.yaw, pitch: S.orbit.pitch, moved: false };
    gsap.killTweensOf(S.orbit);
    try {
      cv.setPointerCapture(e.pointerId);
    } catch {
      // not every pointer can be captured; dragging still works without it
    }
  });
  cv.addEventListener('pointermove', (e) => {
    if (!S.active) return;
    const d = S.drag;
    if (d) {
      const dx = e.clientX - d.x;
      const dy = e.clientY - d.y;
      if (Math.abs(dx) + Math.abs(dy) > 5) d.moved = true;
      if (d.moved) {
        S.orbit.yaw = d.yaw - dx * 0.006;
        S.orbit.pitch = clamp(d.pitch + dy * 0.005, -0.3, 0.9);
        dom.canvas.style.cursor = 'grabbing';
        dom.tip.classList.remove('is-on');
      }
      return;
    }
    hoverAt(e.clientX, e.clientY);
  });
  const release = (e) => {
    const d = S.drag;
    S.drag = null;
    if (!S.active || !d) return;
    if (!d.moved && e.type === 'pointerup') clickAt(e.clientX, e.clientY);
    else hoverAt(e.clientX, e.clientY);
  };
  cv.addEventListener('pointerup', release);
  cv.addEventListener('pointercancel', release);
  cv.addEventListener('pointerleave', () => {
    if (!S.drag) setHover(null);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && S.active && !e.defaultPrevented && S.part) selectPart(null);
  });

  dom.slider.addEventListener('input', () => {
    endIntro(false);
    S.explodeTarget = dom.slider.value / 100;
  });
  dom.slider.addEventListener('pointerdown', () => (S.sliding = true));
  window.addEventListener('pointerup', () => (S.sliding = false));

  // ---------- callouts down the right-hand side ----------
  const NS = 'http://www.w3.org/2000/svg';
  const callouts = PART_ORDER.map((id) => {
    const d = PARTS[id];
    const button = el(
      'button',
      {
        class: 'callout',
        type: 'button',
        hidden: true,
        onclick: () => selectPart(id),
        onmouseenter: () => S.active && setHover(id),
        onmouseleave: () => S.active && setHover(null),
        onfocus: () => S.active && setHover(id),
        onblur: () => S.active && setHover(null),
      },
      [d.label, el('small', { text: d.sub })]
    );
    const path = document.createElementNS(NS, 'path');
    const dot = document.createElementNS(NS, 'circle');
    dot.setAttribute('r', '2.6');
    path.style.display = dot.style.display = 'none';
    dom.callouts.append(button);
    dom.leaders.append(path, dot);
    return { id, button, path, dot, on: false };
  });

  function layoutCallouts() {
    const wide = stage.w > 860;
    const alpha = S.active && wide && S.fade > 0.85 ? clamp((S.explode - 0.5) / 0.3) : 0;
    dom.callouts.classList.remove('is-static');
    const rows = [];
    if (alpha > 0) {
      for (const c of callouts) {
        const a = campus.anchorOf(c.id, stage);
        if (a && a.y > 70 && a.y < stage.h - 30 && a.x > stage.w * 0.36 && a.x < stage.w - 60) rows.push({ c, a });
      }
    }
    // one column down the right-hand edge, clear of the model
    const colX = stage.w - 214;
    rows.sort((p, q) => p.a.y - q.a.y);
    let prev = -1e9;
    const live = new Set();
    for (const { c, a } of rows) {
      const y = Math.max(a.y, prev + 48);
      prev = y;
      live.add(c.id);
      c.button.style.setProperty('--x', `${colX.toFixed(1)}px`);
      c.button.style.setProperty('--y', `${y.toFixed(1)}px`);
      c.button.style.opacity = alpha;
      c.path.setAttribute('d', `M${a.x.toFixed(1)} ${a.y.toFixed(1)} L${(colX - 5).toFixed(1)} ${y.toFixed(1)}`);
      c.dot.setAttribute('cx', a.x.toFixed(1));
      c.dot.setAttribute('cy', a.y.toFixed(1));
      c.path.style.opacity = c.dot.style.opacity = alpha * (c.id === S.hover ? 1 : 0.55);
    }
    for (const c of callouts) {
      const show = live.has(c.id);
      if (show !== c.on) {
        c.on = show;
        c.button.hidden = !show;
        c.path.style.display = c.dot.style.display = show ? '' : 'none';
      }
    }
  }

  // ---------- frame ----------
  function update(time, dt) {
    if (!S.active) return;
    S.explode = damp(S.explode, S.explodeTarget, 4.2, dt);
    if (Math.abs(S.explode - S.explodeTarget) < 0.0005) S.explode = S.explodeTarget;
    campus.setExplode(S.explode);
    if (!S.sliding) dom.slider.value = Math.round(S.explode * 100);
    stage.groundMul = 1;
    stage.ground.position.y = campus.groundY;

    aim();
    for (const k of RIG_KEYS) cur[k] = damp(cur[k], tgt[k], 4.2, dt);
    const sway = !reduced && !S.drag ? Math.sin(time * 0.3) * 0.06 : 0;
    Object.assign(stage.rig, cur);
    stage.rig.yaw += S.orbit.yaw + sway;
    stage.rig.pitch = clamp(cur.pitch + S.orbit.pitch, 0.08, 1.45);
  }

  function setActive(on) {
    if (on === S.active) return;
    S.active = on;
    if (!on) {
      setHover(null);
      dom.tip.classList.remove('is-on');
      endIntro(true);
      gsap.killTweensOf(S);
      S.fade = 1;
      S.drag = null;
      if (S.part) {
        campus.setSelected(null);
        // On a narrow screen an open layer's text is part of the page's length. Closing it
        // because the reader scrolled on would pull the page up under their thumb, so
        // there it stays open, and is found as it was left.
        if (stage.w > 860) {
          S.part = null;
          renderDetail();
        }
      }
      layoutCallouts();
    } else {
      stage.show('campus');
      S.orbit.yaw = S.orbit.pitch = 0;
      campus.setSelected(S.part);
      snapRig();
      renderDetail();
    }
  }

  renderDetail();
  snapRig();

  return {
    state: S,
    update,
    post: layoutCallouts,
    setActive,
    /** The one staged moment: the finished campus holds for a beat, then lifts apart. */
    intro() {
      if (S.explodeTarget !== 0) return;
      if (reduced) {
        S.explode = S.explodeTarget = 1;
        return;
      }
      introTween = gsap.to(S, { explodeTarget: 1, duration: 1.8, ease: 'power1.inOut', delay: 0.95, onComplete: () => (introTween = null) });
    },
  };
}
