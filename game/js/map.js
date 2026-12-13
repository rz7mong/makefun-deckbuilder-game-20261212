// GALEDECK map: 15 floors of branching rooms ending at the Storm Leviathan.
// Floors run left to right; three lanes branch and rejoin. The boss crowns floor 15.
const MAP_FLOORS = 15;
const NODE_TYPES = {
  battle:   { label: 'Battle',   icon: 'sword',  color: '#E4572E' },
  elite:    { label: 'Elite',    icon: 'skull',  color: '#8E3B8F' },
  camp:     { label: 'Camp',     icon: 'fire',   color: '#E4572E' },
  shop:     { label: 'Shop',     icon: 'coin',   color: '#E9A820' },
  treasure: { label: 'Treasure', icon: 'chest',  color: '#B8860B' },
  boss:     { label: 'BOSS',     icon: 'crown',  color: '#3B3A5E' },
};
function mapNodeX(floor) { return 96 + floor * 74; }
function mapNodeY(lane) { return 196 + lane * 148; }
function generateMap() {
  const rng = G.rng;
  G.map = [];
  let id = 0;
  for (let floor = 0; floor < MAP_FLOORS; floor++) {
    const column = [];
    if (floor === MAP_FLOORS - 1) {
      column.push({ id: id++, floor: floor, lane: 1, type: 'boss', x: mapNodeX(floor), y: mapNodeY(1), next: [] });
    } else {
      const lanes = floor === 0 ? [0, 1, 2] : [0, 1, 2].filter(() => rng() > 0.18);
      if (!lanes.includes(1)) lanes.push(1);
      lanes.sort();
      for (const lane of lanes) {
        column.push({ id: id++, floor: floor, lane: lane, type: roomTypeFor(floor, lane, rng), x: mapNodeX(floor), y: mapNodeY(lane), next: [] });
      }
    }
    G.map.push(column);
  }
  for (let floor = 0; floor < MAP_FLOORS - 1; floor++) {
    for (const node of G.map[floor]) {
      node.next = G.map[floor + 1].filter(n => Math.abs(n.lane - node.lane) <= 1).map(n => n.id);
      if (!node.next.length) node.next = [G.map[floor + 1][0].id];
    }
    for (const next of G.map[floor + 1]) {
      const hasIncoming = G.map[floor].some(n => n.next.includes(next.id));
      if (!hasIncoming) {
        let best = G.map[floor][0];
        for (const n of G.map[floor]) if (Math.abs(n.lane - next.lane) < Math.abs(best.lane - next.lane)) best = n;
        best.next.push(next.id);
      }
    }
  }
  return G.map;
}
function roomTypeFor(floor, lane, rng) {
  if (floor === 0) return 'battle';
  if (floor === 13) return 'camp';
  if ((floor === 6 || floor === 10) && lane === 1) return 'elite';
  if (floor === 5 && lane === 1) return 'treasure';
  if (floor === 8 && lane !== 1) return 'camp';
  const r = rng();
  if (floor >= 3 && r < 0.10) return 'shop';
  if (floor >= 4 && r < 0.17) return 'treasure';
  if (floor >= 2 && r < 0.30) return 'camp';
  if (floor >= 7 && r < 0.38) return 'elite';
  return 'battle';
}
function nodeById(id) {
  for (const column of G.map) for (const node of column) if (node.id === id) return node;
  return null;
}
function availableRooms() {
  if (!G.currentNode) return G.map[0].slice();
  return G.currentNode.next.map(nodeById).filter(Boolean);
}
function chooseMapRoom(node) {
  const options = availableRooms();
  if (!options.some(n => n.id === node.id)) return false;
  G.currentNode = node;
  G.floor = node.floor + 1;
  G.visited.push(node.id);
  sfxClick();
  if (node.type === 'battle') startCombat(pickBattle(G.floor, G.rng), false);
  else if (node.type === 'elite') startEliteFight();
  else if (node.type === 'boss') startBossFight();
  else if (node.type === 'camp') { G.campDone = false; G.screen = 'camp'; }
  else if (node.type === 'shop') openShop();
  else if (node.type === 'treasure') { G.treasureRelic = randomRelic(G.rng); G.screen = 'treasure'; }
  return true;
}
function startEliteFight() {
  const pick = G.rng() < 0.5 ? ['tempest', 'tempest'] : ['bell'];
  startCombat(pick, true);
}
function startBossFight() {
  showBanner('THE STORM LEVIATHAN');
  startCombat(['leviathan'], true);
}
function restAtCampfire() {
  if (G.campDone) return false;
  G.campDone = true;
  const healed = healHero(Math.round(G.maxHp * 0.30));
  addFloater(640, 300, '+' + healed + ' HP', '#17877B', 56);
  sfxHeal();
  return true;
}
function openShop() {
  const cards = rollRewardCards(G.rng, 3, false).map(id => ({
    card: makeCard(id), price: CARD_DEFS[id].rarity === 'rare' ? 150 : CARD_DEFS[id].rarity === 'uncommon' ? 95 : 55, sold: false,
  }));
  G.shop = {
    cards: cards,
    relic: randomRelic(G.rng), relicPrice: 145, relicSold: false,
    potion: ['heal', 'block', 'energy', 'blast'][Math.floor(G.rng() * 4)], potionPrice: 48, potionSold: false,
    removePrice: 75, removed: false,
  };
  G.screen = 'shop';
}
function buyFromShop(kind, index) {
  const shop = G.shop;
  if (!shop) return false;
  if (kind === 'card') {
    const item = shop.cards[index];
    if (!item || item.sold || G.gold < item.price) return false;
    G.gold -= item.price; item.sold = true; G.deck.push(item.card);
  } else if (kind === 'relic') {
    if (shop.relicSold || !shop.relic || G.gold < shop.relicPrice) return false;
    G.gold -= shop.relicPrice; shop.relicSold = true; gainRelic(shop.relic);
  } else if (kind === 'potion') {
    if (shop.potionSold || G.gold < shop.potionPrice || !gainPotion(shop.potion)) return false;
    G.gold -= shop.potionPrice; shop.potionSold = true;
  } else if (kind === 'remove') {
    if (shop.removed || G.gold < shop.removePrice) return false;
    G.overlay = 'remove';
    return true;
  }
  sfxCoin();
  return true;
}
function leaveRoomToMap() {
  G.overlay = null;
  if (G.floor >= MAP_FLOORS) { endRunVictory(); return; }
  G.screen = 'map';
}
