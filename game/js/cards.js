// GALEDECK cards: starter deck + 24-card reward pool, all original.
// type: attack (coral) / skill (teal) / power (gold). target: enemy/self/all.
const CARD_DEFS = {
  cutlass:   { name: 'Cutlass Slash', cost: 1, type: 'attack', rarity: 'starter', art: 'sword',  target: 'enemy', dmg: 6, text: 'Deal 6 damage.', up: { dmg: 9, text: 'Deal 9 damage.' } },
  brace:     { name: 'Brace the Mast', cost: 1, type: 'skill', rarity: 'starter', art: 'shield', target: 'self', block: 5, text: 'Gain 5 Block.', up: { block: 8, text: 'Gain 8 Block.' } },
  gust:      { name: 'Gale Gust', cost: 1, type: 'attack', rarity: 'starter', art: 'wind', target: 'enemy', dmg: 4, weak: 1, text: 'Deal 4. Apply 1 Weak.', up: { dmg: 6, weak: 2, text: 'Deal 6. Apply 2 Weak.' } },
  // --- 12 common ---
  cannon:    { name: 'Cannon Volley', cost: 2, type: 'attack', rarity: 'common', art: 'cannon', target: 'enemy', dmg: 8, hits: 2, text: 'Deal 8 damage twice.', up: { dmg: 11, text: 'Deal 11 damage twice.' } },
  chain:     { name: 'Chain Lightning', cost: 2, type: 'attack', rarity: 'common', art: 'bolt', target: 'all', dmg: 7, vuln: 1, text: 'Deal 7 to ALL. 1 Vulnerable.', up: { dmg: 10, text: 'Deal 10 to ALL. 1 Vulnerable.' } },
  fullsail:  { name: 'Full Sail', cost: 0, type: 'skill', rarity: 'common', art: 'sail', target: 'self', draw: 2, text: 'Draw 2 cards.', up: { draw: 3, text: 'Draw 3 cards.' } },
  stormward: { name: 'Storm Ward', cost: 2, type: 'skill', rarity: 'common', art: 'shield', target: 'self', block: 14, text: 'Gain 14 Block.', up: { block: 19, text: 'Gain 19 Block.' } },
  harpoon:   { name: 'Harpoon Throw', cost: 1, type: 'attack', rarity: 'common', art: 'harpoon', target: 'enemy', dmg: 5, vuln: 2, text: 'Deal 5. Apply 2 Vulnerable.', up: { dmg: 8, text: 'Deal 8. Apply 2 Vulnerable.' } },
  tailwind:  { name: 'Tailwind', cost: 0, type: 'skill', rarity: 'common', art: 'wind', target: 'self', energy: 2, exhaust: true, text: 'Gain 2 Energy. Exhaust.', up: { energy: 3, text: 'Gain 3 Energy. Exhaust.' } },
  rigging:   { name: 'Rigging Trap', cost: 1, type: 'skill', rarity: 'common', art: 'trap', target: 'enemy', weak: 2, vuln: 1, text: 'Apply 2 Weak, 1 Vulnerable.', up: { weak: 3, text: 'Apply 3 Weak, 1 Vulnerable.' } },
  deckhand:  { name: 'Deckhand Rally', cost: 1, type: 'skill', rarity: 'common', art: 'flag', target: 'self', block: 4, draw: 1, text: 'Gain 4 Block. Draw 1.', up: { block: 7, text: 'Gain 7 Block. Draw 1.' } },
  squalldancer:{ name: 'Squall Dancer', cost: 1, type: 'attack', rarity: 'common', art: 'dancer', target: 'enemy', dmg: 3, hits: 3, text: 'Deal 3 damage 3 times.', up: { dmg: 5, text: 'Deal 5 damage 3 times.' } },
  anchor:    { name: 'Drop Anchor', cost: 2, type: 'attack', rarity: 'common', art: 'anchor', target: 'enemy', dmg: 16, text: 'Deal 16 damage.', up: { dmg: 22, text: 'Deal 22 damage.' } },
  brine:     { name: 'Brine Splash', cost: 1, type: 'attack', rarity: 'common', art: 'wave', target: 'all', dmg: 5, text: 'Deal 5 damage to ALL.', up: { dmg: 8, text: 'Deal 8 damage to ALL.' } },
  compass:   { name: 'Lucky Compass', cost: 1, type: 'skill', rarity: 'common', art: 'compass', target: 'self', draw: 2, block: 3, exhaust: true, text: 'Draw 2. Gain 3 Block. Exhaust.', up: { block: 6, text: 'Draw 2. Gain 6 Block. Exhaust.' } },
  // --- 8 uncommon ---
  orders:    { name: "Captain's Orders", cost: 2, type: 'power', rarity: 'uncommon', art: 'flag', target: 'self', power: 'energy', text: 'POWER: +1 Energy each turn.', up: { cost: 1, text: 'POWER: +1 Energy each turn.' } },
  ironhull:  { name: 'Iron Hull', cost: 2, type: 'power', rarity: 'uncommon', art: 'hull', target: 'self', power: 'plating', text: 'POWER: Gain 4 Block each turn.', up: { powerAmt: 7, text: 'POWER: Gain 7 Block each turn.' } },
  thunderhead:{ name: 'Thunderhead', cost: 3, type: 'attack', rarity: 'uncommon', art: 'bolt', target: 'all', dmg: 14, weak: 1, text: 'Deal 14 to ALL. 1 Weak.', up: { dmg: 19, text: 'Deal 19 to ALL. 1 Weak.' } },
  boarding:  { name: 'Boarding Party', cost: 2, type: 'attack', rarity: 'uncommon', art: 'sword', target: 'enemy', dmg: 11, draw: 1, text: 'Deal 11 damage. Draw 1.', up: { dmg: 15, text: 'Deal 15 damage. Draw 1.' } },
  galeforce: { name: 'Gale Force', cost: 1, type: 'power', rarity: 'uncommon', art: 'wind', target: 'self', str: 2, text: 'Gain 2 Strength.', up: { str: 3, text: 'Gain 3 Strength.' } },
  mermaid:   { name: "Mermaid's Song", cost: 1, type: 'skill', rarity: 'uncommon', art: 'note', target: 'self', heal: 6, exhaust: true, text: 'Heal 6 HP. Exhaust.', up: { heal: 10, text: 'Heal 10 HP. Exhaust.' } },
  broadside: { name: 'Broadside', cost: 3, type: 'attack', rarity: 'uncommon', art: 'cannon', target: 'all', dmg: 9, hits: 2, text: 'Deal 9 to ALL, twice.', up: { dmg: 12, text: 'Deal 12 to ALL, twice.' } },
  crow:      { name: "Crow's Nest", cost: 0, type: 'skill', rarity: 'uncommon', art: 'eye', target: 'self', draw: 1, energy: 1, exhaust: true, text: 'Draw 1. Gain 1 Energy. Exhaust.', up: { exhaust: false, text: 'Draw 1. Gain 1 Energy.' } },
  // --- 4 rare ---
  fang:      { name: "Leviathan's Fang", cost: 3, type: 'attack', rarity: 'rare', art: 'fang', target: 'enemy', dmg: 24, text: 'Deal 24 damage.', up: { dmg: 32, text: 'Deal 32 damage.' } },
  stormcrown:{ name: 'Storm Crown', cost: 2, type: 'power', rarity: 'rare', art: 'crown', target: 'self', power: 'crown', str: 1, text: 'POWER: +1 Strength, draw +1.', up: { str: 2, text: 'POWER: +2 Strength, draw +1.' } },
  maelstrom: { name: 'Maelstrom', cost: 3, type: 'attack', rarity: 'rare', art: 'wave', target: 'all', dmg: 18, vuln: 2, text: 'Deal 18 to ALL. 2 Vulnerable.', up: { dmg: 24, text: 'Deal 24 to ALL. 2 Vulnerable.' } },
  phoenix:   { name: 'Phoenix Sail', cost: 2, type: 'skill', rarity: 'rare', art: 'sail', target: 'self', block: 12, heal: 8, exhaust: true, text: 'Gain 12 Block. Heal 8. Exhaust.', up: { block: 16, heal: 12, text: 'Gain 16 Block. Heal 12. Exhaust.' } },
};
const REWARD_POOL = Object.keys(CARD_DEFS).filter(id => CARD_DEFS[id].rarity !== 'starter');
function makeCard(id, upgraded) { return { id: id, up: !!upgraded }; }
function cardDef(card) {
  const base = CARD_DEFS[card.id];
  if (!card.up || !base.up) return base;
  const merged = Object.assign({}, base, base.up);
  return merged;
}
function starterDeck() {
  const deck = [];
  for (let i = 0; i < 5; i++) deck.push(makeCard('cutlass'));
  for (let i = 0; i < 4; i++) deck.push(makeCard('brace'));
  deck.push(makeCard('gust'));
  return deck;
}
function upgradeCard(card) {
  if (card.up) return false;
  card.up = true;
  return true;
}
function rollRarity(rng) {
  const r = rng();
  if (r < 0.08) return 'rare';
  if (r < 0.38) return 'uncommon';
  return 'common';
}
function rollRewardCards(rng, count, forceRare) {
  const picks = [];
  let guard = 0;
  while (picks.length < count && guard++ < 200) {
    const rarity = (forceRare && picks.length === 0) ? 'rare' : rollRarity(rng);
    const pool = REWARD_POOL.filter(id => CARD_DEFS[id].rarity === rarity && !picks.includes(id));
    if (!pool.length) continue;
    picks.push(pool[Math.floor(rng() * pool.length)]);
  }
  return picks;
}
const RELIC_DEFS = {
  lantern:  { name: 'Storm Lantern', icon: 'lamp', text: 'Start each fight with 6 Block.' },
  spyglass: { name: 'Brass Spyglass', icon: 'eye', text: 'Draw 1 extra card on turn 1.' },
  kettle:   { name: 'Copper Kettle', icon: 'kettle', text: 'Heal 4 HP after each battle.' },
  whetstone:{ name: 'Whetstone', icon: 'sword', text: 'Start each fight with 1 Strength.' },
  coinpurse:{ name: 'Coin Purse', icon: 'coin', text: 'Earn 25% more gold.' },
  heartwood:{ name: 'Heartwood Charm', icon: 'heart', text: '+10 Max HP, heal 10.' },
  galefeather:{ name: 'Gale Feather', icon: 'feather', text: '+1 Energy on turn 1.' },
  barnacle: { name: 'Barnacle Shield', icon: 'shield', text: 'Gain 3 Block each turn.' },
};
const POTION_DEFS = {
  heal:   { name: 'Healing Draught', color: '#E4572E', text: 'Heal 14 HP.' },
  block:  { name: 'Stonebrew', color: '#17877B', text: 'Gain 12 Block.' },
  energy: { name: 'Spark Tonic', color: '#E9A820', text: 'Gain 2 Energy.' },
  blast:  { name: 'Storm Flask', color: '#7B5EA7', text: 'Deal 12 to ALL enemies.' },
};
