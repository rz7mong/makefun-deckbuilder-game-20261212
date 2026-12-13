// GALEDECK HUD: top bar, energy orbs, deck piles, room-progress rail, icons.
const NAVY = '#16324A';
const CREAM = '#FFF3D6';
const IVORY = '#FFF9EC';
const CORAL = '#E4572E';
const TEAL = '#17877B';
const GOLD = '#E9A820';
const ORB_GOLD = '#FFC53D';
let ctx = null;
function rr(x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
function drawText(text, x, y, size, color, align, weight) {
  ctx.font = (weight || 800) + ' ' + size + 'px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = align || 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = color || NAVY;
  ctx.fillText(text, x, y);
}
function outlinedText(text, x, y, size, fill, align) {
  ctx.font = '900 ' + size + 'px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = align || 'center';
  ctx.textBaseline = 'middle';
  ctx.lineWidth = Math.max(4, size / 7);
  ctx.strokeStyle = NAVY;
  ctx.strokeText(text, x, y);
  ctx.fillStyle = fill;
  ctx.fillText(text, x, y);
}
function addButton(x, y, w, h, label, fn, opts) {
  opts = opts || {};
  G.buttons.push({ x: x, y: y, w: w, h: h, fn: fn });
  const hover = G.mouse.x >= x && G.mouse.x <= x + w && G.mouse.y >= y && G.mouse.y <= y + h;
  ctx.save();
  rr(x, y, w, h, 14);
  ctx.fillStyle = opts.disabled ? '#9AA7AD' : hover ? (opts.hover || '#FFD166') : (opts.color || ORB_GOLD);
  ctx.fill();
  ctx.lineWidth = 4; ctx.strokeStyle = NAVY; ctx.stroke();
  drawText(label, x + w / 2, y + h / 2 + 1, opts.size || 24, opts.textColor || NAVY);
  ctx.restore();
}
function drawIcon(kind, x, y, s, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = NAVY; ctx.fillStyle = color || GOLD;
  ctx.lineWidth = Math.max(3, s * 0.09);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const u = s / 2;
  if (kind === 'sword') {
    // Broad diagonal blade + crossguard + handle, so it reads as a sword
    // (not a checkmark) at thumbnail scale.
    ctx.beginPath(); ctx.moveTo(-u * 0.30, -u * 0.02); ctx.lineTo(u * 0.52, -u * 0.84);
    ctx.lineTo(u * 0.92, -u * 0.92); ctx.lineTo(u * 0.84, -u * 0.52); ctx.lineTo(u * 0.02, u * 0.30);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-u * 0.58, -u * 0.28); ctx.lineTo(u * 0.28, u * 0.58);
    ctx.lineWidth = Math.max(5, s * 0.16); ctx.strokeStyle = GOLD; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-u * 0.58, -u * 0.28); ctx.lineTo(u * 0.28, u * 0.58);
    ctx.lineWidth = Math.max(2, s * 0.05); ctx.strokeStyle = NAVY; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-u * 0.14, u * 0.14); ctx.lineTo(-u * 0.66, u * 0.66);
    ctx.lineWidth = Math.max(5, s * 0.15); ctx.strokeStyle = NAVY; ctx.stroke();
    ctx.beginPath(); ctx.arc(-u * 0.72, u * 0.72, u * 0.17, 0, 7);
    ctx.fillStyle = GOLD; ctx.fill(); ctx.lineWidth = Math.max(3, s * 0.08); ctx.stroke();
  } else if (kind === 'shield') {
    ctx.beginPath(); ctx.moveTo(0, -u); ctx.lineTo(u * 0.8, -u * 0.65); ctx.lineTo(u * 0.8, u * 0.15);
    ctx.quadraticCurveTo(u * 0.8, u * 0.8, 0, u); ctx.quadraticCurveTo(-u * 0.8, u * 0.8, -u * 0.8, u * 0.15);
    ctx.lineTo(-u * 0.8, -u * 0.65); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (kind === 'bolt') {
    ctx.beginPath(); ctx.moveTo(u * 0.25, -u); ctx.lineTo(-u * 0.55, u * 0.15); ctx.lineTo(-u * 0.02, u * 0.15);
    ctx.lineTo(-u * 0.3, u); ctx.lineTo(u * 0.6, -u * 0.2); ctx.lineTo(u * 0.05, -u * 0.2); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (kind === 'skull') {
    ctx.beginPath(); ctx.arc(0, -u * 0.15, u * 0.78, Math.PI * 0.95, Math.PI * 2.05);
    ctx.lineTo(u * 0.45, u * 0.75); ctx.lineTo(-u * 0.45, u * 0.75); ctx.closePath();
    ctx.fillStyle = '#FFF9EC'; ctx.fill(); ctx.stroke();
    ctx.fillStyle = NAVY;
    ctx.beginPath(); ctx.arc(-u * 0.32, -u * 0.1, u * 0.2, 0, 7); ctx.arc(u * 0.32, -u * 0.1, u * 0.2, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-u * 0.25, u * 0.75); ctx.lineTo(-u * 0.25, u * 0.45); ctx.moveTo(0, u * 0.75); ctx.lineTo(0, u * 0.45); ctx.moveTo(u * 0.25, u * 0.75); ctx.lineTo(u * 0.25, u * 0.45); ctx.stroke();
  } else if (kind === 'fire') {
    ctx.beginPath(); ctx.moveTo(0, -u); ctx.quadraticCurveTo(u * 0.85, -u * 0.1, u * 0.6, u * 0.55);
    ctx.quadraticCurveTo(u * 0.35, u, 0, u); ctx.quadraticCurveTo(-u * 0.6, u, -u * 0.65, u * 0.4);
    ctx.quadraticCurveTo(-u * 0.6, -u * 0.25, 0, -u); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FFD166';
    ctx.beginPath(); ctx.moveTo(0, -u * 0.25); ctx.quadraticCurveTo(u * 0.4, u * 0.3, u * 0.25, u * 0.7);
    ctx.quadraticCurveTo(0, u * 0.9, -u * 0.25, u * 0.7); ctx.quadraticCurveTo(-u * 0.35, u * 0.25, 0, -u * 0.25); ctx.fill();
  } else if (kind === 'coin') {
    ctx.beginPath(); ctx.arc(0, 0, u * 0.88, 0, 7); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, u * 0.58, 0, 7); ctx.stroke();
    drawText('G', 0, 1, s * 0.62, NAVY);
  } else if (kind === 'chest') {
    rr(-u * 0.9, -u * 0.25, s * 0.9, u * 1.05, 6); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -u * 0.25, u * 0.9, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = ORB_GOLD; rr(-u * 0.18, -u * 0.3, u * 0.36, u * 0.55, 4); ctx.fill(); ctx.stroke();
  } else if (kind === 'crown') {
    ctx.beginPath(); ctx.moveTo(-u * 0.9, u * 0.65); ctx.lineTo(-u * 0.9, -u * 0.35); ctx.lineTo(-u * 0.35, u * 0.1);
    ctx.lineTo(0, -u * 0.8); ctx.lineTo(u * 0.35, u * 0.1); ctx.lineTo(u * 0.9, -u * 0.35); ctx.lineTo(u * 0.9, u * 0.65);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (kind === 'up') {
    ctx.beginPath(); ctx.moveTo(0, -u); ctx.lineTo(u * 0.75, -u * 0.1); ctx.lineTo(u * 0.32, -u * 0.1);
    ctx.lineTo(u * 0.32, u); ctx.lineTo(-u * 0.32, u); ctx.lineTo(-u * 0.32, -u * 0.1); ctx.lineTo(-u * 0.75, -u * 0.1);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (kind === 'plus') {
    ctx.beginPath(); ctx.rect(-u * 0.28, -u, u * 0.56, s); ctx.rect(-u, -u * 0.28, s, u * 0.56); ctx.fill(); ctx.stroke();
  } else if (kind === 'heart') {
    ctx.beginPath(); ctx.moveTo(0, u * 0.85);
    ctx.bezierCurveTo(-u * 1.1, u * 0.1, -u * 0.75, -u * 0.95, 0, -u * 0.35);
    ctx.bezierCurveTo(u * 0.75, -u * 0.95, u * 1.1, u * 0.1, 0, u * 0.85);
    ctx.fill(); ctx.stroke();
  } else if (kind === 'eye') {
    ctx.beginPath(); ctx.moveTo(-u, 0); ctx.quadraticCurveTo(0, -u * 0.95, u, 0); ctx.quadraticCurveTo(0, u * 0.95, -u, 0);
    ctx.fillStyle = '#FFF9EC'; ctx.fill(); ctx.stroke();
    ctx.fillStyle = color || TEAL; ctx.beginPath(); ctx.arc(0, 0, u * 0.42, 0, 7); ctx.fill(); ctx.stroke();
  } else if (kind === 'wind') {
    ctx.beginPath();
    ctx.moveTo(-u, -u * 0.45); ctx.lineTo(u * 0.45, -u * 0.45); ctx.arc(u * 0.45, -u * 0.68, u * 0.24, Math.PI / 2, Math.PI * 1.7);
    ctx.moveTo(-u, 0); ctx.lineTo(u * 0.75, 0); ctx.arc(u * 0.75, -u * 0.24, u * 0.24, Math.PI / 2, Math.PI * 1.8);
    ctx.moveTo(-u, u * 0.5); ctx.lineTo(u * 0.3, u * 0.5);
    ctx.strokeStyle = color || TEAL; ctx.lineWidth = s * 0.13; ctx.stroke();
  } else if (kind === 'sail') {
    ctx.beginPath(); ctx.moveTo(0, -u); ctx.lineTo(0, u * 0.8); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(u * 0.08, -u * 0.9); ctx.quadraticCurveTo(u * 0.95, -u * 0.1, u * 0.08, u * 0.55); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-u * 0.08, -u * 0.6); ctx.quadraticCurveTo(-u * 0.8, 0, -u * 0.08, u * 0.55); ctx.closePath();
    ctx.fillStyle = '#FFD166'; ctx.fill(); ctx.stroke();
  } else if (kind === 'cannon') {
    ctx.save(); ctx.rotate(-0.5);
    rr(-u * 0.2, -u * 0.38, u * 1.25, u * 0.72, 10); ctx.fillStyle = '#41586B'; ctx.fill(); ctx.stroke();
    ctx.restore();
    ctx.beginPath(); ctx.arc(-u * 0.35, u * 0.55, u * 0.42, 0, 7); ctx.fillStyle = '#8A5A33'; ctx.fill(); ctx.stroke();
    ctx.fillStyle = NAVY; ctx.beginPath(); ctx.arc(u * 0.72, -u * 0.72, u * 0.3, 0, 7); ctx.fill();
  } else if (kind === 'wave') {
    ctx.beginPath(); ctx.moveTo(-u, u * 0.55);
    ctx.bezierCurveTo(-u * 0.9, -u * 0.7, u * 0.35, -u * 0.95, u * 0.75, -u * 0.25);
    ctx.bezierCurveTo(u * 0.4, -u * 0.45, u * 0.15, -u * 0.1, u * 0.45, u * 0.25);
    ctx.lineTo(u, u * 0.55); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (kind === 'anchor') {
    ctx.beginPath(); ctx.arc(0, -u * 0.68, u * 0.3, 0, 7); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -u * 0.38); ctx.lineTo(0, u * 0.8);
    ctx.moveTo(-u * 0.55, -u * 0.05); ctx.lineTo(u * 0.55, -u * 0.05);
    ctx.moveTo(-u * 0.85, u * 0.25); ctx.quadraticCurveTo(-u * 0.8, u * 0.95, 0, u * 0.85);
    ctx.quadraticCurveTo(u * 0.8, u * 0.95, u * 0.85, u * 0.25);
    ctx.strokeStyle = color || NAVY; ctx.lineWidth = s * 0.14; ctx.stroke();
  } else if (kind === 'flag') {
    ctx.beginPath(); ctx.moveTo(-u * 0.55, -u); ctx.lineTo(-u * 0.55, u); ctx.lineWidth = s * 0.12; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-u * 0.5, -u * 0.95); ctx.lineTo(u * 0.9, -u * 0.6); ctx.lineTo(-u * 0.5, -u * 0.2); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (kind === 'fang') {
    ctx.beginPath(); ctx.moveTo(-u * 0.72, -u * 0.88); ctx.quadraticCurveTo(u * 0.85, -u * 0.35, u * 0.05, u * 0.98);
    ctx.quadraticCurveTo(-u * 0.42, u * 0.05, -u * 0.72, -u * 0.88); ctx.closePath();
    ctx.fillStyle = '#FFF9EC'; ctx.fill(); ctx.stroke();
  } else if (kind === 'trap') {
    ctx.beginPath(); ctx.arc(0, u * 0.15, u * 0.75, Math.PI * 0.1, Math.PI * 0.95); ctx.stroke();
    for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * u * 0.34, -u * 0.45); ctx.lineTo(i * u * 0.34, u * 0.35); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(-u * 0.9, u * 0.75); ctx.lineTo(u * 0.9, u * 0.75); ctx.lineWidth = s * 0.13; ctx.stroke();
  } else if (kind === 'harpoon') {
    ctx.beginPath(); ctx.moveTo(-u * 0.8, u * 0.8); ctx.lineTo(u * 0.55, -u * 0.55); ctx.lineWidth = s * 0.12; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(u * 0.2, -u * 0.9); ctx.lineTo(u * 0.9, -u * 0.9); ctx.lineTo(u * 0.55, -u * 0.2); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (kind === 'compass') {
    ctx.beginPath(); ctx.arc(0, 0, u * 0.9, 0, 7); ctx.fillStyle = '#FFF9EC'; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -u * 0.75); ctx.lineTo(u * 0.22, 0); ctx.lineTo(0, u * 0.75); ctx.lineTo(-u * 0.22, 0); ctx.closePath();
    ctx.fillStyle = CORAL; ctx.fill(); ctx.stroke();
  } else if (kind === 'note') {
    ctx.beginPath(); ctx.ellipse(-u * 0.35, u * 0.6, u * 0.42, u * 0.3, -0.3, 0, 7); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(u * 0.02, u * 0.55); ctx.lineTo(u * 0.02, -u * 0.8);
    ctx.quadraticCurveTo(u * 0.75, -u * 0.6, u * 0.55, u * 0.05); ctx.lineWidth = s * 0.12; ctx.stroke();
  } else if (kind === 'dancer') {
    ctx.beginPath(); ctx.arc(0, -u * 0.62, u * 0.34, 0, 7); ctx.fillStyle = '#F2C49B'; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -u * 0.28); ctx.quadraticCurveTo(u * 0.85, u * 0.25, u * 0.55, u * 0.9);
    ctx.lineTo(-u * 0.55, u * 0.9); ctx.quadraticCurveTo(-u * 0.7, u * 0.2, 0, -u * 0.28); ctx.fill(); ctx.stroke();
  } else if (kind === 'hull') {
    ctx.beginPath(); ctx.moveTo(-u, -u * 0.2); ctx.lineTo(u, -u * 0.2); ctx.lineTo(u * 0.65, u * 0.75); ctx.lineTo(-u * 0.65, u * 0.75); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-u * 0.5, -u * 0.2); ctx.lineTo(0, -u * 0.9); ctx.lineTo(u * 0.5, -u * 0.2); ctx.stroke();
  } else if (kind === 'lamp') {
    rr(-u * 0.5, -u * 0.55, u, u * 1.25, 10); ctx.fillStyle = '#FFE9A8'; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -u * 0.72, u * 0.3, Math.PI, 0); ctx.stroke();
    drawIcon('bolt', 0, u * 0.05, s * 0.55, GOLD);
  } else if (kind === 'kettle') {
    ctx.beginPath(); ctx.ellipse(0, u * 0.25, u * 0.75, u * 0.62, 0, 0, 7); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(u * 0.6, u * 0.05); ctx.lineTo(u * 1.0, -u * 0.35); ctx.lineWidth = s * 0.14; ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -u * 0.3, u * 0.45, Math.PI, 0); ctx.stroke();
  } else if (kind === 'feather') {
    ctx.beginPath(); ctx.moveTo(-u * 0.6, u * 0.9); ctx.quadraticCurveTo(-u * 0.75, -u * 0.6, u * 0.7, -u * 0.95);
    ctx.quadraticCurveTo(u * 0.75, u * 0.35, -u * 0.6, u * 0.9); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-u * 0.6, u * 0.9); ctx.lineTo(u * 0.55, -u * 0.8); ctx.stroke();
  } else {
    ctx.beginPath(); ctx.arc(0, 0, u * 0.8, 0, 7); ctx.fill(); ctx.stroke();
  }
  ctx.restore();
}
function drawHpBar(x, y, w, h, hp, maxHp, label) {
  rr(x, y, w, h, h / 2);
  ctx.fillStyle = 'rgba(22,50,74,0.85)'; ctx.fill();
  const frac = Math.max(0, Math.min(1, hp / maxHp));
  if (frac > 0) {
    rr(x + 3, y + 3, Math.max(h - 6, (w - 6) * frac), h - 6, (h - 6) / 2);
    ctx.fillStyle = frac < 0.3 ? '#D63A2F' : frac < 0.55 ? '#E9A820' : '#3FA34D';
    ctx.fill();
  }
  ctx.lineWidth = 3; ctx.strokeStyle = NAVY;
  rr(x, y, w, h, h / 2); ctx.stroke();
  drawText((label || '') + hp + '/' + maxHp, x + w / 2, y + h / 2 + 1, Math.max(20, h - 4), '#FFFFFF');
}
function drawStatusChips(x, y, status, block) {
  let cx = x;
  const chip = (icon, text, color) => {
    rr(cx, y, 86, 36, 18);
    ctx.fillStyle = '#FFFFFF'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = NAVY; ctx.stroke();
    drawIcon(icon, cx + 20, y + 18, 26, color);
    drawText(text, cx + 56, y + 19, 21, NAVY);
    cx += 94;
  };
  if (block > 0) chip('shield', String(block), TEAL);
  if (status.str > 0) chip('up', '+' + status.str, '#7B5EA7');
  if (status.weak > 0) chip('skull', String(status.weak), '#3E7C3A');
  if (status.vuln > 0) chip('bolt', String(status.vuln), CORAL);
  return cx;
}
function drawTopHud() {
  ctx.fillStyle = 'rgba(18,52,74,0.92)';
  ctx.fillRect(0, 0, 1280, 58);
  ctx.fillStyle = ORB_GOLD; ctx.fillRect(0, 58, 1280, 4);
  drawIcon('heart', 36, 29, 34, '#E4572E');
  drawText(G.hp + '/' + G.maxHp, 108, 30, 27, '#FFFFFF', 'left');
  drawIcon('coin', 218, 29, 34, ORB_GOLD);
  drawText(String(G.gold), 244, 30, 27, '#FFD166', 'left');
  drawText('FLOOR ' + Math.max(1, G.floor) + '/15', 348, 30, 25, '#FFFFFF', 'left');
  drawText('DECK ' + G.deck.length, 512, 30, 25, '#BFEFEA', 'left');
  // relic row
  let rx = 640;
  for (const id of G.relics.slice(0, 6)) {
    ctx.beginPath(); ctx.arc(rx, 29, 21, 0, 7);
    ctx.fillStyle = IVORY; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = GOLD; ctx.stroke();
    drawIcon(RELIC_DEFS[id].icon, rx, 29, 28, GOLD);
    rx += 48;
  }
  // potion slots
  for (let i = 0; i < 3; i++) {
    const px = 952 + i * 52;
    ctx.beginPath(); ctx.arc(px, 29, 21, 0, 7);
    ctx.fillStyle = G.potions[i] ? '#FFFFFF' : 'rgba(255,255,255,0.22)'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = NAVY; ctx.stroke();
    if (G.potions[i]) {
      drawPotionBottle(px, 29, 30, POTION_DEFS[G.potions[i]].color);
      const slot = i;
      G.buttons.push({ x: px - 22, y: 6, w: 44, h: 46, fn: () => usePotion(slot) });
    }
  }
  addButton(1112, 8, 74, 42, 'DECK', () => { G.overlay = G.overlay === 'deck' ? null : 'deck'; sfxClick(); }, { size: 20, color: '#BFEFEA' });
  addButton(1194, 8, 44, 42, '?', () => { G.overlay = G.overlay === 'help' ? null : 'help'; sfxClick(); }, { size: 24, color: '#BFEFEA' });
}
function drawPotionBottle(x, y, s, color) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = color; ctx.strokeStyle = NAVY; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(0, s * 0.18, s * 0.36, 0, 7); ctx.fill(); ctx.stroke();
  rr(-s * 0.13, -s * 0.48, s * 0.26, s * 0.34, 3); ctx.fillStyle = '#FFF9EC'; ctx.fill(); ctx.stroke();
  ctx.restore();
}
function drawRoomRail() {
  // Vertical room-progress rail: every floor of the run, boss crowned on top.
  const x = 1238;
  rr(x - 40, 72, 80, 576, 28);
  ctx.fillStyle = 'rgba(18,52,74,0.85)'; ctx.fill();
  ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,243,214,0.9)'; ctx.stroke();
  drawText('MAP', x, 96, 23, '#FFD166');
  const top = 136, bottom = 618;
  ctx.beginPath(); ctx.moveTo(x, top); ctx.lineTo(x, bottom);
  ctx.strokeStyle = 'rgba(255,243,214,0.6)'; ctx.lineWidth = 6; ctx.stroke();
  for (let floor = 0; floor < MAP_FLOORS; floor++) {
    const y = bottom - (floor / (MAP_FLOORS - 1)) * (bottom - top);
    const isBoss = floor === MAP_FLOORS - 1;
    const isCurrent = G.floor === floor + 1;
    const done = G.floor > floor + 1;
    const r = isBoss ? 25 : isCurrent ? 20 : 13;
    if (isCurrent) {
      ctx.beginPath(); ctx.arc(x, y, r + 9, 0, 7);
      ctx.fillStyle = 'rgba(255,197,61,0.5)'; ctx.fill();
    }
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7);
    ctx.fillStyle = isCurrent ? ORB_GOLD : done ? TEAL : '#7FA8B5';
    ctx.fill();
    ctx.lineWidth = isCurrent ? 5 : 3; ctx.strokeStyle = NAVY; ctx.stroke();
    if (isBoss) drawIcon('crown', x, y, 34, ORB_GOLD);
    else if (isCurrent) drawText(String(floor + 1), x, y + 1, 24, NAVY);
  }
}
function drawEnergyOrbs(x, y) {
  const c = G.combat;
  if (!c) return;
  for (let i = 0; i < Math.max(c.maxEnergy, c.energy); i++) {
    const ox = x + i * 60;
    const lit = i < c.energy;
    ctx.beginPath(); ctx.arc(ox, y, 28, 0, 7);
    ctx.fillStyle = lit ? ORB_GOLD : '#8FA6AE'; ctx.fill();
    ctx.lineWidth = 5; ctx.strokeStyle = NAVY; ctx.stroke();
    if (lit) drawIcon('bolt', ox, y, 36, '#FFF3D6');
  }
  outlinedText(c.energy + '/' + c.maxEnergy, x + 60, y + 54, 42, '#FFD166');
}
function drawCardPile(x, y, count, label, faceColor) {
  ctx.save();
  for (let i = 2; i >= 0; i--) {
    rr(x - 44 + i * 5, y - 62 - i * 5, 88, 124, 12);
    ctx.fillStyle = i === 0 ? faceColor : '#D8E6E2'; ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = NAVY; ctx.stroke();
  }
  drawIcon('wind', x + 4, y - 8, 58, '#FFFFFF');
  ctx.restore();
  const labelW = label.length > 5 ? 92 : 116;
  rr(x - labelW / 2, y + 66, labelW, 40, 12);
  ctx.fillStyle = NAVY; ctx.fill();
  drawText(label + ' ' + count, x, y + 87, label.length > 5 ? 16 : 21, '#FFFFFF');
}
