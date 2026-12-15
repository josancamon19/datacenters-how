/**
 * Draws everything under `root` once, into a single pixel of the canvas.
 *
 * The first time a thing is drawn, the graphics card has to be handed its shape, its
 * textures and its shaders, and the frame waits while it is. Left alone, that happens as
 * a scene scrolls into view: the picture stalls just when the reader is moving. Drawn
 * here ahead of time, while the page is at rest, all of it is in place when it is wanted.
 * That includes whatever the story has hidden for now, which is shown for this one draw.
 */
export function drawUnseen(renderer, scene, camera, root) {
  const undo = [];
  root.traverse((o) => {
    if (!o.visible) {
      o.visible = true;
      undo.push(() => (o.visible = false));
    }
    if (o.frustumCulled) {
      o.frustumCulled = false;
      undo.push(() => (o.frustumCulled = true));
    }
    for (const m of [].concat(o.material || [])) {
      if (m.visible) continue;
      m.visible = true;
      undo.push(() => (m.visible = false));
    }
  });
  renderer.setScissor(0, 0, 1, 1);
  renderer.setScissorTest(true);
  renderer.render(scene, camera);
  renderer.setScissorTest(false);
  for (const put of undo) put();
}
