// GALEDECK enemies: 8 storm creatures, 2 elites, 1 boss. Intents cycle in patterns.
// intent kinds: atk (damage), def (gain block), buff (strength), debuff (status on hero),
// summon (call an imp), charge (telegraphed big hit next turn).
const ENEMY_DEFS = {
  imp:     { name: 'Squall Imp', hp: 30, scale: 0.78, gold: 12,
             pattern: [{ kind: 'atk', amt: 5 }, { kind: 'atk', amt: 5 }, { kind: 'atk', amt: 8 }] },
  whale:   { name: 'Cloud Whale', hp: 84, scale: 1.12, gold: 26,
             pattern: [{ kind: 'atk', amt: 12 }, { kind: 'def', amt: 10 }, { kind: 'atk', amt: 15 }] },
  roc:     { name: 'Lightning Roc', hp: 52, scale: 1.0, gold: 22,
             pattern: [{ kind: 'debuff', status: 'weak', amt: 1 }, { kind: 'atk', amt: 9 }, { kind: 'atk', amt: 11 }] },
  golem:   { name: 'Hail Golem', hp: 68, scale: 1.05, gold: 24,
             pattern: [{ kind: 'def', amt: 14 }, { kind: 'atk', amt: 16 }, { kind: 'def', amt: 8 }, { kind: 'atk', amt: 12 }] },
  wraith:  { name: 'Fog Wraith', hp: 44, scale: 0.95, gold: 20,
             pattern: [{ kind: 'debuff', status: 'vuln', amt: 1 }, { kind: 'atk', amt: 8 }, { kind: 'atk', amt: 10 }] },
  kite:    { name: 'Cinder Kite', hp: 38, scale: 0.85, gold: 16,
             pattern: [{ kind: 'atk', amt: 6 }, { kind: 'buff', amt: 2 }, { kind: 'atk', amt: 9 }] },
  serpent: { name: 'Brine Serpent', hp: 58, scale: 1.0, gold: 22,
             pattern: [{ kind: 'atk', amt: 7 }, { kind: 'atk', amt: 7 }, { kind: 'def', amt: 9 }] },
  herald:  { name: 'Gale Herald', hp: 46, scale: 0.95, gold: 24,
             pattern: [{ kind: 'buff', amt: 2, ally: true }, { kind: 'atk', amt: 8 }, { kind: 'debuff', status: 'weak', amt: 1 }] },
  tempest: { name: 'Twin Tempest Roc', hp: 74, scale: 1.08, gold: 55, elite: true,
             pattern: [{ kind: 'atk', amt: 11 }, { kind: 'debuff', status: 'weak', amt: 1 }, { kind: 'atk', amt: 14 }] },
  bell:    { name: 'The Drowned Bell', hp: 96, scale: 1.15, gold: 60, elite: true,
             pattern: [{ kind: 'atk', amt: 10 }, { kind: 'summon' }, { kind: 'atk', amt: 13 }, { kind: 'def', amt: 12 }] },
  leviathan:{ name: 'The Storm Leviathan', hp: 320, scale: 1.5, gold: 0, boss: true,
             pattern: [{ kind: 'atk', amt: 24 }, { kind: 'summon' }, { kind: 'charge' }, { kind: 'atk', amt: 34 }, { kind: 'debuff', status: 'vuln', amt: 2 }] },
};
function makeEnemy(typeId, rng) {
  const def = ENEMY_DEFS[typeId];
  const hp = def.hp + Math.floor(rng() * 7) - 3;
  return {
    type: typeId, name: def.name, hp: hp, maxHp: hp, block: 0,
    status: { weak: 0, vuln: 0, str: 0 },
    patternIdx: Math.floor(rng() * def.pattern.length),
    intent: null, flash: 0, shake: 0, dead: false, scale: def.scale,
    elite: !!def.elite, boss: !!def.boss, gold: def.gold,
  };
}
function showEnemyIntent(enemy) {
  const def = ENEMY_DEFS[enemy.type];
  enemy.intent = def.pattern[enemy.patternIdx % def.pattern.length];
  return enemy.intent;
}
function advanceEnemyIntent(enemy) {
  enemy.patternIdx++;
  return showEnemyIntent(enemy);
}
function intentLabel(intent) {
  if (!intent) return '';
  if (intent.kind === 'atk') return { icon: 'sword', text: String(intent.amt), color: '#E4572E' };
  if (intent.kind === 'def') return { icon: 'shield', text: String(intent.amt), color: '#17877B' };
  if (intent.kind === 'buff') return { icon: 'up', text: '+' + intent.amt, color: '#7B5EA7' };
  if (intent.kind === 'debuff') return { icon: 'skull', text: intent.status === 'weak' ? 'Weak' : 'Vuln', color: '#3E7C3A' };
  if (intent.kind === 'summon') return { icon: 'plus', text: 'Call', color: '#7B5EA7' };
  if (intent.kind === 'charge') return { icon: 'bolt', text: 'CHARGE', color: '#E9A820' };
  return { icon: 'sword', text: '?', color: '#16324A' };
}
const BATTLE_TABLES = [
  ['imp'], ['imp', 'kite'], ['serpent'], ['wraith', 'imp'],
  ['whale'], ['roc', 'imp'], ['golem'], ['herald', 'kite'],
  ['whale', 'roc'], ['serpent', 'wraith'], ['golem', 'herald'],
  ['roc', 'roc'], ['whale', 'herald'], ['golem', 'serpent'],
];
function pickBattle(floor, rng) {
  const lo = Math.max(0, Math.min(BATTLE_TABLES.length - 1, floor - 2));
  const hi = Math.min(BATTLE_TABLES.length - 1, lo + 4);
  return BATTLE_TABLES[lo + Math.floor(rng() * (hi - lo + 1))].slice();
}
