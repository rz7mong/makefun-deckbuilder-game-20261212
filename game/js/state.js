// GALEDECK run state: one seeded RNG, persistent HP/gold/deck/relics/potions.
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const G = {
  screen: 'title',        // title | map | combat | reward | camp | shop | treasure | victory | defeat
  overlay: null,          // deck | help | upgrade | remove | null
  seed: 20261213,
  rng: mulberry32(20261213),
  hp: 72, maxHp: 72, gold: 75,
  deck: [], relics: [], potions: [null, null, null],
  map: [], currentNode: null, visited: [], floor: 0,
  combat: null, reward: null, shop: null, campDone: false, treasureRelic: null,
  floaters: [], particles: [], banner: '', bannerT: 0,
  mouse: { x: 0, y: 0 }, buttons: [], time: 0, shotMode: 0, shakeT: 0,
  stats: { battles: 0, cardsPlayed: 0, damageDealt: 0 },
};
function newRun(seed) {
  G.seed = seed || (Date.now() % 1000000000);
  G.rng = mulberry32(G.seed);
  G.hp = 72; G.maxHp = 72; G.gold = 75;
  G.deck = starterDeck();
  G.relics = []; G.potions = ['heal', null, null];
  G.currentNode = null; G.visited = []; G.floor = 0;
  G.combat = null; G.reward = null; G.shop = null;
  G.floaters = []; G.particles = []; G.overlay = null;
  G.stats = { battles: 0, cardsPlayed: 0, damageDealt: 0 };
  generateMap();
  G.screen = 'map';
  showBanner('CHOOSE YOUR ROUTE, CAPTAIN');
}
function showBanner(text) { G.banner = text; G.bannerT = 2.2; }
function hasRelic(id) { return G.relics.includes(id); }
function gainRelic(id) {
  if (!id || hasRelic(id)) { G.gold += 40; return false; }
  G.relics.push(id);
  if (id === 'heartwood') { G.maxHp += 10; G.hp = Math.min(G.maxHp, G.hp + 10); }
  showBanner('RELIC: ' + RELIC_DEFS[id].name.toUpperCase());
  sfxCoin();
  return true;
}
function randomRelic(rng) {
  const pool = Object.keys(RELIC_DEFS).filter(id => !hasRelic(id));
  if (!pool.length) return null;
  return pool[Math.floor(rng() * pool.length)];
}
function gainPotion(id) {
  const slot = G.potions.indexOf(null);
  if (slot < 0) return false;
  G.potions[slot] = id;
  return true;
}
function gainGold(amount) {
  const total = hasRelic('coinpurse') ? Math.round(amount * 1.25) : amount;
  G.gold += total;
  return total;
}
function healHero(amount) {
  const before = G.hp;
  G.hp = Math.min(G.maxHp, G.hp + amount);
  return G.hp - before;
}
function endRunVictory() {
  G.screen = 'victory'; G.combat = null; G.overlay = null;
  sfxWin();
}
function endRunDefeat() {
  G.hp = 0;
  G.screen = 'defeat'; G.combat = null; G.overlay = null;
  sfxLose();
}
function addFloater(x, y, text, color, size) {
  G.floaters.push({ x: x, y: y, text: text, color: color || '#E4572E', size: size || 52, t: 0, life: 1.25 });
}
function burstParticles(x, y, color, count, speed) {
  for (let i = 0; i < (count || 14); i++) {
    const ang = Math.random() * Math.PI * 2;
    const sp = (speed || 160) * (0.35 + Math.random() * 0.85);
    G.particles.push({ x: x, y: y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 60, t: 0, life: 0.55 + Math.random() * 0.4, color: color, r: 3 + Math.random() * 5 });
  }
}
