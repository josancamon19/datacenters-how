import '@fontsource-variable/sofia-sans';
import '@fontsource-variable/sofia-sans-extra-condensed';
import '@fontsource-variable/sofia-sans-semi-condensed';
import './style.css';

import { ObjStage } from './three/objstage.js';
import { createCampus } from './three/campus.js';
import { createMoney } from './three/money.js';
import { createPower } from './three/power.js';
import { createHall } from './three/hall.js';
import { createRace } from './three/race.js';
import { createWaits } from './three/waits.js';
import { createUSMap } from './three/usmap.js';
import { PLACES, ARCS } from './data/geo.js';
import { createExplorer } from './ui/explorer.js';
import { createJourney } from './ui/journey.js';
import { createParties } from './ui/parties.js';
import { initPopover } from './ui/popover.js';
import { initPeeks } from './ui/peeks.js';

async function boot() {
  // Textures are drawn with the page's own typefaces, so wait for them.
  await Promise.all([
    document.fonts.load('700 40px "Sofia Sans Extra Condensed Variable"'),
    document.fonts.load('600 20px "Sofia Sans Semi Condensed Variable"'),
    document.fonts.load('400 20px "Sofia Sans Variable"'),
  ]).catch(() => {});

  // The 3D scenes need WebGL 2. Without it (an old browser, a crawler) the page keeps the
  // plain text that was built into it, and stops here.
  // (Adding ?static to the address shows that version on purpose.)
  const probe = document.createElement('canvas');
  let webgl = false;
  try {
    webgl = !!probe.getContext('webgl2') && !new URLSearchParams(location.search).has('static');
  } catch {
    webgl = false;
  }
  if (!webgl) {
    document.body.classList.add('is-static');
    return;
  }

  initPopover();

  const stage = new ObjStage(document.getElementById('obj-canvas'));
  const actors = {
    campus: stage.add('campus', createCampus()),
    money: stage.add('money', createMoney()),
    power: stage.add('power', createPower()),
    hall: stage.add('hall', createHall()),
    race: stage.add('race', createRace()),
    waits: stage.add('waits', createWaits()),
    usmap: stage.add('usmap', createUSMap()),
  };
  stage.show('campus');

  // the scenes are up: the built-in copy of the text makes way for the real page
  for (const node of document.querySelectorAll('.prerender')) node.remove();

  const explorer = createExplorer({ stage, campus: actors.campus });
  const parties = createParties();
  const journey = createJourney({ stage, actors, explorer, places: PLACES, arcs: ARCS });
  // notes in the margin: the detail behind a phrase or a figure
  const notes = initPeeks();

  const onResize = () => {
    stage.resize();
    journey.resize();
    parties.layout();
  };
  addEventListener('resize', onResize);
  document.fonts.ready.then(onResize);

  // Every scene is made ready before the reader reaches it, in the order the story does.
  // First its shaders are handed to the graphics card, which builds them in the
  // background; then, once they are built, the scene is drawn once out of sight, which
  // loads its shapes and textures (see drawUnseen). One chore at a time, and only while
  // the page is at rest, so what little each costs falls where nothing is moving.
  const scenes = ['campus', 'usmap', 'globe', 'money', 'waits', 'race', 'power', 'hall'];
  const ready = (name, how) => (name === 'globe' ? journey.globe : stage)[how](name);
  const chores = [...scenes.map((name) => () => ready(name, 'compile')), ...scenes.map((name) => () => ready(name, 'warm'))];
  const rest = { y: window.scrollY, since: 0, from: Infinity };
  function warm(now) {
    if (window.scrollY !== rest.y) {
      rest.y = window.scrollY;
      rest.since = now;
    }
    if (now < rest.from || now - rest.since < 250 || explorer.state.drag || explorer.state.sliding) return;
    const drawing = chores.length <= scenes.length;
    if (drawing && !(stage.built && journey.globe.built)) return;
    chores.shift()();
    // Shaders go over one scene a frame, then get a second to be built where the browser
    // cannot say when they are. The draws are spaced out.
    rest.from = now + (chores.length > scenes.length ? 0 : chores.length === scenes.length ? 1000 : 300);
  }

  let last = performance.now();
  let drawn = 0;
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const time = now / 1000;
    if (chores.length) warm(now);
    journey.update(time, dt);
    explorer.update(time, dt);
    stage.render(time, dt);
    journey.render(time, dt);
    if (explorer.state.active) explorer.post();
    journey.post();
    // The stage stays hidden until it has really been drawn. The first frames are slow
    // (the graphics card is being handed its shaders and textures), so the picture is
    // faded in, and its opening move started, only once those are behind it.
    if (drawn < 3 && ++drawn === 3) {
      document.body.classList.remove('is-loading');
      explorer.intro();
      // the scenes still to come are made ready once the opening move has played
      rest.from = now + 3200;
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  if (import.meta.env.DEV) {
    window.__dbg = { stage, actors, explorer, journey, notes };
    // jump straight to a point in a step: __go('build', 0.5)
    window.__go = (id, u) => {
      const node = document.getElementById(`step-${id}`);
      const vh = window.innerHeight;
      const top = node.getBoundingClientRect().top + window.scrollY;
      const pinned = Math.max(1, (node.offsetHeight / vh) * 100 - 100);
      const wide = window.innerWidth > 860;
      const into = u * (pinned + 60) + (wide ? -30 : -62);
      window.scrollTo(0, top + (into * vh) / 100);
      journey.state.y = window.scrollY;
    };
  }
}

boot();
