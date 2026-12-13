// GALEDECK screenshot staging: ?shot=1..4 builds four deterministic scenes
// from the real game state so screenshots are true renders of this code.
function stageVisitedPath(uptoFloor) {
  G.visited = [];
  let node = G.map[0][1] || G.map[0][0];
  G.visited.push(node.id);
  for (let floor = 1; floor <= uptoFloor; floor++) {
    const nextId = node.next.slice().sort((a, b) => {
      const na = nodeById(a), nb = nodeById(b);
      return Math.abs(na.lane - 1) - Math.abs(nb.lane - 1);
    })[0];
    node = nodeById(nextId);
    G.visited.push(node.id);
  }
  G.currentNode = node;
  G.floor = uptoFloor + 1;
  return node;
}
function stageDeck(extraIds) {
  G.deck = starterDeck().concat(extraIds.map(id => makeCard(id)));
}
function stageCombat(enemySpecs, handIds, opts) {
  const rng = mulberry32(777);
  G.combat = {
    enemies: enemySpecs.map(spec => {
      const e = makeEnemy(spec.type, rng);
      e.hp = spec.hp; e.maxHp = spec.maxHp; e.patternIdx = spec.patternIdx || 0;
      e.block = spec.block || 0;
      showEnemyIntent(e);
      return e;
    }),
    drawPile: Array.from({ length: opts.draw }, (_, i) => makeCard(['cutlass', 'brace', 'gust'][i % 3])),
    discardPile: Array.from({ length: opts.discard }, (_, i) => makeCard(['brace', 'cutlass'][i % 2])),
    exhaustPile: [],
    hand: handIds.map(id => makeCard(id)),
    energy: opts.energy, maxEnergy: 3, block: opts.block || 0,
    status: { weak: 0, vuln: 0, str: opts.str || 0 },
    powers: { energy: 0, plating: 0, crown: 0 },
    turn: 3, selected: opts.selected != null ? opts.selected : -1,
    arrowTarget: opts.arrowTarget || 0,
    elite: false, busy: false, over: false,
  };
  G.screen = 'combat';
}
function stageShot(n) {
  G.shotMode = n;
  newRun(20261213);
  G.banner = ''; G.bannerT = 0;
  G.floaters = []; G.particles = [];
  if (n === 1) {
    stageVisitedPath(6);
    G.hp = 54; G.gold = 148;
    G.relics = ['lantern', 'spyglass', 'whetstone', 'galefeather'];
    G.potions = ['heal', 'energy', null];
    stageDeck(['chain', 'cannon', 'fullsail', 'stormward', 'harpoon', 'tailwind', 'rigging', 'deckhand', 'squalldancer', 'anchor', 'brine']);
    stageCombat(
      [{ type: 'whale', hp: 68, maxHp: 84, patternIdx: 0 }, { type: 'roc', hp: 41, maxHp: 52, patternIdx: 0 }],
      ['cutlass', 'chain', 'brace', 'cannon', 'fullsail'],
      { draw: 12, discard: 4, energy: 2, block: 8, selected: 1, arrowTarget: 1 });
    addFloater(628, 238, '-9', '#E4572E', 64);
  } else if (n === 2) {
    stageVisitedPath(6);
    G.hp = 54; G.gold = 148;
    G.relics = ['lantern', 'spyglass', 'whetstone', 'galefeather'];
    G.potions = ['heal', 'energy', null];
    stageDeck(['chain', 'cannon', 'fullsail', 'stormward', 'harpoon', 'tailwind', 'rigging', 'deckhand', 'squalldancer', 'anchor', 'brine']);
    G.screen = 'map';
  } else if (n === 3) {
    stageVisitedPath(7);
    G.hp = 47; G.gold = 186;
    G.relics = ['lantern', 'spyglass', 'whetstone', 'galefeather'];
    G.potions = ['heal', 'energy', null];
    stageDeck(['chain', 'cannon', 'fullsail', 'stormward', 'harpoon', 'tailwind', 'rigging', 'deckhand', 'squalldancer', 'anchor', 'brine', 'orders']);
    G.reward = { cards: ['stormward', 'fang', 'squalldancer'], gold: 38, potion: 'block', relic: null };
    G.screen = 'reward';
  } else if (n === 4) {
    stageVisitedPath(14);
    G.hp = 18; G.gold = 212;
    G.relics = ['lantern', 'spyglass', 'whetstone', 'galefeather', 'barnacle'];
    G.potions = ['heal', null, null];
    stageDeck(['chain', 'cannon', 'fullsail', 'stormward', 'harpoon', 'tailwind', 'rigging', 'deckhand', 'squalldancer', 'anchor', 'brine', 'orders', 'fang', 'thunderhead']);
    stageCombat(
      [{ type: 'leviathan', hp: 214, maxHp: 320, patternIdx: 0 }],
      ['brace', 'fang', 'chain', 'cutlass', 'fullsail'],
      { draw: 9, discard: 6, energy: 3, block: 0, str: 2 });
    addFloater(830, 300, '-24', '#E4572E', 72);
  }
  G.banner = ''; G.bannerT = 0;
}
