// GALEDECK combat: energy orbs, hand of cards, enemy intents, block and status.
function startCombat(enemyTypes, isEliteOrBoss) {
  const drawPile = G.deck.map(c => makeCard(c.id, c.up));
  shuffleInPlace(drawPile, G.rng);
  G.combat = {
    enemies: enemyTypes.map(t => makeEnemy(t, G.rng)),
    drawPile: drawPile, discardPile: [], exhaustPile: [], hand: [],
    energy: 3, maxEnergy: 3, block: 0,
    status: { weak: 0, vuln: 0, str: 0 },
    powers: { energy: 0, plating: 0, crown: 0 },
    turn: 0, selected: -1, elite: !!isEliteOrBoss, busy: false, over: false,
  };
  G.combat.enemies.forEach(showEnemyIntent);
  G.screen = 'combat';
  G.stats.battles++;
  if (hasRelic('lantern')) G.combat.block += 6;
  if (hasRelic('whetstone')) G.combat.status.str += 1;
  beginPlayerTurn(true);
}
function shuffleInPlace(arr, rng) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
  }
  return arr;
}
function shuffleDeckIntoDrawPile() {
  const c = G.combat;
  if (!c || !c.discardPile.length) return false;
  c.drawPile = shuffleInPlace(c.discardPile.slice(), G.rng);
  c.discardPile = [];
  showBanner('DECK SHUFFLED');
  return true;
}
function drawCardHand(count) {
  const c = G.combat;
  let drawn = 0;
  for (let i = 0; i < count; i++) {
    if (!c.drawPile.length) shuffleDeckIntoDrawPile();
    if (!c.drawPile.length || c.hand.length >= 10) break;
    c.hand.push(c.drawPile.pop());
    drawn++;
  }
  return drawn;
}
function beginPlayerTurn(firstTurn) {
  const c = G.combat;
  c.turn++;
  c.block = firstTurn ? c.block : 0;
  c.maxEnergy = 3 + c.powers.energy;
  c.energy = c.maxEnergy;
  if (firstTurn && hasRelic('galefeather')) c.energy += 1;
  if (c.powers.plating) c.block += c.powers.plating;
  if (hasRelic('barnacle')) c.block += 3;
  let draw = 5 + (c.powers.crown ? 1 : 0);
  if (firstTurn && hasRelic('spyglass')) draw += 1;
  drawCardHand(draw);
  c.selected = -1;
  c.busy = false;
}
function spendEnergyOrb(amount) {
  const c = G.combat;
  if (!c || c.energy < amount) return false;
  c.energy -= amount;
  return true;
}
function applyBlockAndDamage(target, rawDamage, isHero) {
  // Block absorbs first; Vulnerable adds 50%. Returns HP damage dealt.
  let dmg = rawDamage;
  if (target.status && target.status.vuln > 0) dmg = Math.floor(dmg * 1.5);
  const absorbed = Math.min(target.block || 0, dmg);
  target.block = (target.block || 0) - absorbed;
  const hpDamage = dmg - absorbed;
  if (isHero) {
    G.hp -= hpDamage;
    if (G.hp <= 0) { endRunDefeat(); }
  } else {
    target.hp -= hpDamage;
    G.stats.damageDealt += hpDamage;
    if (target.hp <= 0 && !target.dead) {
      target.dead = true; target.hp = 0;
      burstParticles(target.x || 800, target.y || 300, '#FFC53D', 26, 240);
    }
  }
  return hpDamage;
}
function heroAttackDamage(base) {
  const c = G.combat;
  let dmg = base + c.status.str;
  if (c.status.weak > 0) dmg = Math.floor(dmg * 0.75);
  return Math.max(0, dmg);
}
function playCardFromHand(handIndex, targetEnemy) {
  const c = G.combat;
  if (!c || c.busy || c.over) return false;
  const card = c.hand[handIndex];
  if (!card) return false;
  const def = cardDef(card);
  if (def.cost > c.energy) { showBanner('NOT ENOUGH ENERGY'); sfxHurt(); return false; }
  if (def.target === 'enemy' && (!targetEnemy || targetEnemy.dead)) {
    c.selected = handIndex;
    return false;
  }
  if (!spendEnergyOrb(def.cost)) return false;
  c.hand.splice(handIndex, 1);
  c.selected = -1;
  G.stats.cardsPlayed++;
  sfxCard();
  const targets = def.target === 'all' ? c.enemies.filter(e => !e.dead)
    : def.target === 'enemy' ? [targetEnemy] : [];
  if (def.dmg) {
    const hits = def.hits || 1;
    for (const enemy of targets) {
      for (let h = 0; h < hits; h++) {
        const dealt = applyBlockAndDamage(enemy, heroAttackDamage(def.dmg), false);
        enemy.flash = 0.25; enemy.shake = 0.3;
        addFloater(enemy.x, enemy.y - 130 - h * 34, '-' + dealt, '#E4572E', 56);
        burstParticles(enemy.x, enemy.y - 40, '#FFC53D', 12, 200);
      }
      if (def.weak) enemy.status.weak += def.weak;
      if (def.vuln) enemy.status.vuln += def.vuln;
    }
    if (def.art === 'bolt') sfxThunder(); else sfxSlash();
    G.shakeT = 0.18;
  } else {
    if (def.weak) for (const e of targets) e.status.weak += def.weak;
    if (def.vuln) for (const e of targets) e.status.vuln += def.vuln;
  }
  if (def.block) { c.block += def.block; addFloater(210, 330, '+' + def.block + ' BLOCK', '#17877B', 40); sfxBlock(); }
  if (def.draw) drawCardHand(def.draw);
  if (def.energy) c.energy += def.energy;
  if (def.heal) { const healed = healHero(def.heal); addFloater(210, 290, '+' + healed + ' HP', '#17877B', 44); sfxHeal(); }
  if (def.str) { c.status.str += def.str; addFloater(210, 250, '+' + def.str + ' STR', '#7B5EA7', 40); }
  if (def.power === 'energy') c.powers.energy += 1;
  if (def.power === 'plating') c.powers.plating += (def.powerAmt || 4);
  if (def.power === 'crown') c.powers.crown += 1;
  if (def.type !== 'power') {
    if (def.exhaust) c.exhaustPile.push(card); else c.discardPile.push(card);
  }
  checkCombatEnd();
  return true;
}
function usePotion(slot) {
  const id = G.potions[slot];
  if (!id) return false;
  if (id === 'heal') { healHero(14); sfxHeal(); }
  if (G.screen !== 'combat' || !G.combat) { G.potions[slot] = null; return true; }
  const c = G.combat;
  if (id === 'block') { c.block += 12; sfxBlock(); }
  if (id === 'energy') c.energy += 2;
  if (id === 'blast') {
    for (const e of c.enemies.filter(x => !x.dead)) {
      const dealt = applyBlockAndDamage(e, 12, false);
      addFloater(e.x, e.y - 130, '-' + dealt, '#7B5EA7', 52);
    }
    sfxThunder();
  }
  G.potions[slot] = null;
  checkCombatEnd();
  return true;
}
function endPlayerTurn() {
  const c = G.combat;
  if (!c || c.busy || c.over) return false;
  c.busy = true;
  c.selected = -1;
  c.discardPile.push.apply(c.discardPile, c.hand);
  c.hand = [];
  resolveEnemyTurn();
  return true;
}
function resolveEnemyTurn() {
  const c = G.combat;
  let delay = 260;
  const actors = c.enemies.filter(e => !e.dead);
  actors.forEach((enemy, i) => {
    setTimeout(() => {
      if (G.screen !== 'combat' || !G.combat || enemy.dead) return;
      enemy.block = 0;
      const intent = enemy.intent || showEnemyIntent(enemy);
      if (intent.kind === 'atk') {
        let dmg = intent.amt + enemy.status.str;
        if (enemy.status.weak > 0) dmg = Math.floor(dmg * 0.75);
        const dealt = applyBlockAndDamage({ block: c.block, status: c.status }, dmg, true);
        c.block = Math.max(0, c.block - Math.min(c.block, c.status.vuln > 0 ? Math.floor(dmg * 1.5) : dmg));
        addFloater(210, 300, '-' + dealt, '#C0392B', 58);
        burstParticles(210, 360, '#E4572E', 14, 190);
        G.shakeT = 0.25;
        sfxHurt();
      } else if (intent.kind === 'def') {
        enemy.block += intent.amt;
        addFloater(enemy.x, enemy.y - 140, '+' + intent.amt + ' BLOCK', '#17877B', 38);
        sfxBlock();
      } else if (intent.kind === 'buff') {
        const who = intent.ally ? c.enemies.filter(e => !e.dead) : [enemy];
        who.forEach(e => { e.status.str += intent.amt; addFloater(e.x, e.y - 140, '+' + intent.amt + ' STR', '#7B5EA7', 38); });
      } else if (intent.kind === 'debuff') {
        c.status[intent.status] += intent.amt;
        addFloater(210, 280, intent.status === 'weak' ? 'WEAK!' : 'VULNERABLE!', '#3E7C3A', 42);
        sfxHurt();
      } else if (intent.kind === 'summon') {
        if (c.enemies.filter(e => !e.dead).length < 3) {
          const imp = makeEnemy('imp', G.rng);
          showEnemyIntent(imp);
          c.enemies.push(imp);
          showBanner(enemy.name.toUpperCase() + ' CALLS A SQUALL IMP');
        }
      } else if (intent.kind === 'charge') {
        addFloater(enemy.x, enemy.y - 160, 'CHARGING!', '#E9A820', 46);
        sfxThunder();
      }
      if (enemy.status.weak > 0) enemy.status.weak--;
      if (enemy.status.vuln > 0) enemy.status.vuln--;
      advanceEnemyIntent(enemy);
      if (i === actors.length - 1 && G.screen === 'combat' && G.hp > 0) {
        if (c.status.weak > 0) c.status.weak--;
        if (c.status.vuln > 0) c.status.vuln--;
        beginPlayerTurn(false);
      }
    }, delay * (i + 1));
  });
  if (!actors.length) beginPlayerTurn(false);
}
function checkCombatEnd() {
  const c = G.combat;
  if (!c || c.over) return false;
  if (c.enemies.every(e => e.dead)) {
    c.over = true;
    const wasBoss = c.enemies.some(e => e.boss);
    const wasElite = c.enemies.some(e => e.elite);
    setTimeout(() => {
      if (wasBoss) { endRunVictory(); return; }
      if (hasRelic('kettle')) healHero(4);
      offerCardReward(wasElite);
    }, 650);
    return true;
  }
  return false;
}
function offerCardReward(wasElite) {
  const c = G.combat;
  const gold = gainGold(c.enemies.reduce((sum, e) => sum + e.gold, 0) + 10 + Math.floor(G.rng() * 14));
  G.reward = {
    cards: rollRewardCards(G.rng, 3, wasElite),
    gold: gold,
    potion: G.rng() < 0.35 ? ['heal', 'block', 'energy', 'blast'][Math.floor(G.rng() * 4)] : null,
    relic: wasElite ? randomRelic(G.rng) : null,
  };
  if (G.reward.potion) gainPotion(G.reward.potion);
  if (G.reward.relic) gainRelic(G.reward.relic);
  G.combat = null;
  G.screen = 'reward';
  sfxCoin();
}
function takeRewardCard(index) {
  if (!G.reward || !G.reward.cards[index]) return false;
  G.deck.push(makeCard(G.reward.cards[index]));
  G.reward = null;
  sfxCard();
  leaveRoomToMap();
  return true;
}
function skipReward() {
  G.reward = null;
  leaveRoomToMap();
}
