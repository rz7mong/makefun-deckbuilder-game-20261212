// GALEDECK boot, input and main loop.
const canvas = document.getElementById('game');
ctx = canvas.getContext('2d');
let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - lastFrame) / 1000);
  lastFrame = now;
  G.time += dt;
  if (G.bannerT > 0) G.bannerT -= dt;
  if (G.shakeT > 0) G.shakeT -= dt;
  if (G.combat) for (const e of G.combat.enemies) {
    if (e.flash > 0) e.flash -= dt;
    if (e.shake > 0) e.shake -= dt;
  }
  render(G.shotMode ? 0 : dt);
  requestAnimationFrame(frame);
}
function canvasPos(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * (1280 / rect.width),
    y: (event.clientY - rect.top) * (720 / rect.height),
  };
}
canvas.addEventListener('mousemove', (event) => { G.mouse = canvasPos(event); });
canvas.addEventListener('click', (event) => {
  ensureAudio();
  const pos = canvasPos(event);
  G.mouse = pos;
  // Later buttons are drawn on top, so hit-test in reverse order.
  for (let i = G.buttons.length - 1; i >= 0; i--) {
    const b = G.buttons[i];
    if (pos.x >= b.x && pos.x <= b.x + b.w && pos.y >= b.y && pos.y <= b.y + b.h) {
      b.fn();
      return;
    }
  }
  if (G.combat) G.combat.selected = -1;
});
window.addEventListener('keydown', (event) => {
  ensureAudio();
  const key = event.key.toLowerCase();
  if (key === 'escape') { G.overlay = null; if (G.combat) G.combat.selected = -1; return; }
  if (key === 'm' && G.screen !== 'title') { G.overlay = null; if (!G.combat) G.screen = 'map'; return; }
  if (G.screen === 'combat' && G.combat) {
    if (key >= '1' && key <= '9') clickHandCard(Number(key) - 1);
    if (key === ' ' || key === 'e') { event.preventDefault(); endPlayerTurn(); }
  }
  if (key === 'enter' && (G.screen === 'title' || G.screen === 'victory' || G.screen === 'defeat')) newRun();
});
const params = new URLSearchParams(window.location.search);
const shot = Number(params.get('shot') || 0);
if (shot >= 1 && shot <= 4) stageShot(shot);
else if (params.get('seed')) newRun(Number(params.get('seed')));
window.__galedeck = { G, newRun, chooseMapRoom, availableRooms, playCardFromHand, endPlayerTurn, takeRewardCard, stageShot };
requestAnimationFrame(frame);
