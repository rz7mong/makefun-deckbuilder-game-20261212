// GALEDECK render: bright sky-ship flat vector art, big readable subjects.
function wrapText(text, x, y, maxWidth, lineHeight, size, color) {
  ctx.font = '800 ' + size + 'px "Segoe UI", Arial, sans-serif';
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? line + ' ' + word : word;
    if (ctx.measureText(test).width > maxWidth && line) { lines.push(line); line = word; }
    else line = test;
  }
  if (line) lines.push(line);
  lines.forEach((l, i) => drawText(l, x, y + i * lineHeight, size, color));
  return lines.length;
}
function drawSky(storm) {
  const grad = ctx.createLinearGradient(0, 0, 0, 720);
  if (storm) {
    grad.addColorStop(0, '#3B3A5E'); grad.addColorStop(0.55, '#5A5A86'); grad.addColorStop(1, '#2E4A5E');
  } else {
    grad.addColorStop(0, '#FFF3D6'); grad.addColorStop(0.45, '#9FE3DD'); grad.addColorStop(1, '#1E7A8C');
  }
  ctx.fillStyle = grad; ctx.fillRect(0, 0, 1280, 720);
  // sun / storm moon
  ctx.beginPath(); ctx.arc(storm ? 1100 : 1128, 128, storm ? 44 : 56, 0, 7);
  ctx.fillStyle = storm ? '#D8D4EE' : '#FFD166'; ctx.fill();
  ctx.lineWidth = 5; ctx.strokeStyle = storm ? '#8E8AB8' : GOLD; ctx.stroke();
  const cloudColor = storm ? 'rgba(70,68,110,0.85)' : 'rgba(255,255,255,0.92)';
  const clouds = [[150, 130, 1], [470, 96, 0.75], [820, 140, 1.1], [1080, 250, 0.8], [300, 250, 0.6], [640, 210, 0.55]];
  for (const c of clouds) drawCloud(c[0], c[1], c[2], cloudColor);
  if (storm) {
    ctx.strokeStyle = 'rgba(190,220,255,0.5)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    for (let i = 0; i < 46; i++) {
      const rx = (i * 173) % 1280, ry = (i * 97) % 560;
      ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 12, ry + 34); ctx.stroke();
    }
  }
  drawFloatingIsland(120, 392, 0.8, storm);
  drawFloatingIsland(1150, 420, 0.65, storm);
}
function drawCloud(x, y, s, color) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(0, 0, 86, 34, 0, 0, 7);
  ctx.ellipse(-52, 10, 54, 26, 0, 0, 7);
  ctx.ellipse(54, 10, 58, 28, 0, 0, 7);
  ctx.ellipse(0, -24, 52, 30, 0, 0, 7);
  ctx.fill(); ctx.restore();
}
function drawFloatingIsland(x, y, s, storm) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-95, 0); ctx.lineTo(95, 0); ctx.lineTo(28, 78); ctx.lineTo(-18, 96); ctx.closePath();
  ctx.fillStyle = storm ? '#4A4468' : '#8A6A4A'; ctx.fill();
  ctx.lineWidth = 5; ctx.strokeStyle = NAVY; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, -4, 98, 24, 0, 0, 7);
  ctx.fillStyle = storm ? '#3E6B5E' : '#3FA34D'; ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#6B4A2E'; ctx.fillRect(-7, -58, 14, 44);
  ctx.beginPath(); ctx.arc(0, -76, 38, 0, 7); ctx.arc(-34, -52, 26, 0, 7); ctx.arc(34, -52, 26, 0, 7);
  ctx.fillStyle = storm ? '#2E5A4C' : '#2E7D46'; ctx.fill();
  ctx.lineWidth = 4; ctx.stroke();
  ctx.restore();
}
function drawShipDeck() {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(30, 452); ctx.lineTo(1210, 452); ctx.lineTo(1150, 540); ctx.lineTo(110, 540); ctx.closePath();
  ctx.fillStyle = '#8A5A33'; ctx.fill();
  ctx.lineWidth = 5; ctx.strokeStyle = NAVY; ctx.stroke();
  ctx.strokeStyle = 'rgba(22,50,74,0.35)'; ctx.lineWidth = 3;
  for (let x = 130; x < 1180; x += 92) { ctx.beginPath(); ctx.moveTo(x, 456); ctx.lineTo(x - 12, 536); ctx.stroke(); }
  ctx.fillStyle = '#B07B45'; ctx.fillRect(30, 438, 1180, 18);
  ctx.lineWidth = 4; ctx.strokeStyle = NAVY; ctx.strokeRect(30, 438, 1180, 18);
  // mast and sail behind the hero
  ctx.fillStyle = '#6B4A2E'; ctx.fillRect(58, 120, 16, 330);
  ctx.beginPath(); ctx.moveTo(76, 132); ctx.quadraticCurveTo(210, 210, 76, 330); ctx.closePath();
  ctx.fillStyle = '#FFF9EC'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = NAVY; ctx.stroke();
  drawIcon('wind', 118, 228, 74, TEAL);
  ctx.restore();
}
function drawCaptain(x, baseline, h) {
  const s = h / 260;
  ctx.save(); ctx.translate(x, baseline); ctx.scale(s, s);
  ctx.lineWidth = 5; ctx.strokeStyle = NAVY; ctx.lineJoin = 'round';
  // boots and legs
  ctx.fillStyle = '#2E4057';
  ctx.fillRect(-42, -86, 30, 74); ctx.strokeRect(-42, -86, 30, 74);
  ctx.fillRect(14, -86, 30, 74); ctx.strokeRect(14, -86, 30, 74);
  ctx.fillStyle = '#4A2E1B';
  rr(-52, -22, 48, 22, 7); ctx.fill(); ctx.stroke();
  rr(8, -22, 52, 22, 7); ctx.fill(); ctx.stroke();
  // coat
  ctx.beginPath(); ctx.moveTo(-58, -196); ctx.lineTo(58, -196); ctx.lineTo(74, -62); ctx.lineTo(18, -78);
  ctx.lineTo(0, -150); ctx.lineTo(-18, -78); ctx.lineTo(-74, -62); ctx.closePath();
  ctx.fillStyle = '#C0392B'; ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#FFF9EC';
  ctx.beginPath(); ctx.moveTo(-26, -196); ctx.lineTo(26, -196); ctx.lineTo(0, -118); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#4A2E1B'; ctx.fillRect(-52, -104, 104, 20); ctx.strokeRect(-52, -104, 104, 20);
  rr(-14, -106, 28, 24, 4); ctx.fillStyle = ORB_GOLD; ctx.fill(); ctx.stroke();
  // left arm on hip
  ctx.beginPath(); ctx.moveTo(-54, -186); ctx.quadraticCurveTo(-104, -140, -70, -96);
  ctx.lineWidth = 26; ctx.strokeStyle = '#C0392B'; ctx.stroke();
  ctx.beginPath(); ctx.arc(-68, -94, 15, 0, 7); ctx.fillStyle = '#F2C49B'; ctx.fill();
  ctx.lineWidth = 5; ctx.strokeStyle = NAVY; ctx.stroke();
  // right arm raised with cutlass
  ctx.beginPath(); ctx.moveTo(54, -186); ctx.quadraticCurveTo(104, -216, 112, -262);
  ctx.lineWidth = 26; ctx.strokeStyle = '#C0392B'; ctx.stroke();
  ctx.beginPath(); ctx.arc(112, -264, 15, 0, 7); ctx.fillStyle = '#F2C49B'; ctx.fill();
  ctx.lineWidth = 5; ctx.strokeStyle = NAVY; ctx.stroke();
  ctx.save(); ctx.translate(112, -266); ctx.rotate(-0.5);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(26, -86, 74, -128); ctx.quadraticCurveTo(34, -66, 14, -4); ctx.closePath();
  ctx.fillStyle = '#DCE9EE'; ctx.fill(); ctx.stroke();
  ctx.fillStyle = GOLD; rr(-16, -8, 36, 12, 5); ctx.fill(); ctx.stroke();
  ctx.restore();
  // scarf
  ctx.beginPath(); ctx.moveTo(-34, -204); ctx.quadraticCurveTo(-96, -188, -104, -140);
  ctx.quadraticCurveTo(-62, -152, -30, -178); ctx.closePath();
  ctx.fillStyle = TEAL; ctx.fill(); ctx.stroke();
  // head
  ctx.beginPath(); ctx.arc(0, -228, 40, 0, 7); ctx.fillStyle = '#F2C49B'; ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#5A3A22';
  ctx.beginPath(); ctx.arc(0, -204, 30, Math.PI * 0.15, Math.PI * 0.85); ctx.quadraticCurveTo(0, -176, -30, -204); ctx.fill();
  ctx.fillStyle = NAVY;
  ctx.beginPath(); ctx.arc(-14, -232, 4.5, 0, 7); ctx.arc(14, -232, 4.5, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -216, 13, Math.PI * 0.15, Math.PI * 0.85); ctx.lineWidth = 4; ctx.stroke();
  // tricorn hat
  ctx.beginPath(); ctx.moveTo(-72, -256); ctx.quadraticCurveTo(0, -318, 72, -256);
  ctx.quadraticCurveTo(36, -238, 0, -244); ctx.quadraticCurveTo(-36, -238, -72, -256); ctx.closePath();
  ctx.fillStyle = NAVY; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-72, -256); ctx.quadraticCurveTo(0, -282, 72, -256);
  ctx.lineWidth = 7; ctx.strokeStyle = ORB_GOLD; ctx.stroke();
  drawIcon('bolt', 0, -272, 30, ORB_GOLD);
  ctx.restore();
}
function enemyTopY(enemy) { return enemy.y - 300 * enemy.scale; }
function drawEnemy(enemy) {
  if (enemy.dead) return;
  const shakeX = enemy.shake > 0 ? Math.sin(G.time * 60) * 7 * enemy.shake : 0;
  const bob = G.shotMode ? 0 : Math.sin(G.time * 2 + enemy.x * 0.01) * 6;
  ctx.save();
  ctx.translate(enemy.x + shakeX, enemy.y + bob);
  ctx.scale(enemy.scale, enemy.scale);
  ctx.lineWidth = 5; ctx.strokeStyle = NAVY; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const t = enemy.type;
  if (t === 'whale') drawWhale();
  else if (t === 'roc' || t === 'tempest') drawRoc(t === 'tempest');
  else if (t === 'imp') drawImp();
  else if (t === 'golem') drawGolem();
  else if (t === 'wraith') drawWraith();
  else if (t === 'kite') drawKite();
  else if (t === 'serpent') drawSerpent();
  else if (t === 'herald') drawHerald();
  else if (t === 'bell') drawBell();
  else if (t === 'leviathan') drawLeviathan();
  if (enemy.flash > 0) {
    ctx.globalAlpha = Math.min(0.75, enemy.flash * 2.4);
    ctx.beginPath(); ctx.ellipse(0, -140, 150, 140, 0, 0, 7);
    ctx.fillStyle = '#FFFFFF'; ctx.fill();
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}
function drawWhale() {
  ctx.beginPath(); ctx.moveTo(-120, -170); ctx.quadraticCurveTo(-215, -235, -228, -150);
  ctx.quadraticCurveTo(-180, -150, -168, -110); ctx.quadraticCurveTo(-205, -80, -140, -78);
  ctx.quadraticCurveTo(-150, -130, -120, -170); ctx.closePath();
  ctx.fillStyle = '#5B8FA8'; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, -150, 172, 112, -0.06, 0, 7);
  ctx.fillStyle = '#7FB3C8'; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(28, -96, 128, 58, -0.04, 0, Math.PI); ctx.closePath();
  ctx.fillStyle = '#EAF6F8'; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-30, -74); ctx.quadraticCurveTo(28, -6, 86, -52); ctx.quadraticCurveTo(34, -92, -30, -74); ctx.closePath();
  ctx.fillStyle = '#5B8FA8'; ctx.fill(); ctx.stroke();
  drawCloud(6, -288, 0.62, 'rgba(255,255,255,0.95)');
  ctx.beginPath(); ctx.moveTo(-8, -252); ctx.quadraticCurveTo(0, -286, 14, -254);
  ctx.lineWidth = 9; ctx.strokeStyle = '#BFEFEA'; ctx.stroke(); ctx.lineWidth = 5; ctx.strokeStyle = NAVY;
  ctx.fillStyle = NAVY; ctx.beginPath(); ctx.arc(104, -176, 10, 0, 7); ctx.fill();
  ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(107, -180, 3.5, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(128, -128, 34, Math.PI * 0.1, Math.PI * 0.75); ctx.lineWidth = 6; ctx.stroke();
  ctx.fillStyle = 'rgba(228,87,46,0.55)'; ctx.beginPath(); ctx.arc(82, -138, 17, 0, 7); ctx.fill();
}
function drawRoc(stormy) {
  const wing = stormy ? '#6E5AA8' : '#E9A820';
  const body = stormy ? '#8E7CC8' : '#F4B942';
  for (const dir of [-1, 1]) {
    ctx.beginPath(); ctx.moveTo(dir * 26, -168);
    ctx.quadraticCurveTo(dir * 168, -300, dir * 196, -196);
    ctx.quadraticCurveTo(dir * 140, -208, dir * 150, -150);
    ctx.quadraticCurveTo(dir * 96, -168, dir * 92, -108);
    ctx.quadraticCurveTo(dir * 48, -128, dir * 26, -168); ctx.closePath();
    ctx.fillStyle = wing; ctx.fill(); ctx.stroke();
    drawIcon('bolt', dir * 118, -196, 52, '#FFF3D6');
  }
  ctx.beginPath(); ctx.ellipse(0, -138, 74, 104, 0, 0, 7);
  ctx.fillStyle = body; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, -104, 46, 66, 0, 0, 7);
  ctx.fillStyle = '#FFF3D6'; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -248, 48, 0, 7); ctx.fillStyle = body; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-16, -292); ctx.lineTo(0, -338); ctx.lineTo(16, -292); ctx.closePath();
  ctx.fillStyle = CORAL; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-22, -238); ctx.lineTo(30, -226); ctx.lineTo(-8, -202); ctx.closePath();
  ctx.fillStyle = CORAL; ctx.fill(); ctx.stroke();
  ctx.fillStyle = NAVY;
  ctx.beginPath(); ctx.arc(-20, -256, 7, 0, 7); ctx.arc(20, -256, 7, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-34, -272); ctx.lineTo(-8, -262); ctx.moveTo(34, -272); ctx.lineTo(8, -262);
  ctx.lineWidth = 6; ctx.stroke();
  for (const dir of [-1, 1]) {
    ctx.beginPath(); ctx.moveTo(dir * 30, -44); ctx.lineTo(dir * 38, -6);
    ctx.lineWidth = 9; ctx.strokeStyle = CORAL; ctx.stroke(); ctx.lineWidth = 5; ctx.strokeStyle = NAVY;
    for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(dir * 38, -6); ctx.lineTo(dir * 38 + i * 20, 8); ctx.lineWidth = 6; ctx.strokeStyle = CORAL; ctx.stroke(); }
    ctx.lineWidth = 5; ctx.strokeStyle = NAVY;
  }
}
function drawImp() {
  ctx.beginPath(); ctx.ellipse(0, -118, 82, 104, 0, 0, 7);
  ctx.fillStyle = '#7FB069'; ctx.fill(); ctx.stroke();
  for (const dir of [-1, 1]) {
    ctx.beginPath(); ctx.moveTo(dir * 52, -196); ctx.quadraticCurveTo(dir * 128, -252, dir * 104, -158);
    ctx.quadraticCurveTo(dir * 72, -176, dir * 52, -196); ctx.closePath();
    ctx.fillStyle = '#5A8F4C'; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(dir * 40, -214); ctx.lineTo(dir * 66, -286); ctx.lineTo(dir * 84, -206); ctx.closePath();
    ctx.fillStyle = '#FFF3D6'; ctx.fill(); ctx.stroke();
  }
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath(); ctx.arc(-30, -156, 21, 0, 7); ctx.arc(30, -156, 21, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = NAVY;
  ctx.beginPath(); ctx.arc(-30, -152, 9, 0, 7); ctx.arc(30, -152, 9, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -102, 36, Math.PI * 0.1, Math.PI * 0.9); ctx.lineWidth = 6; ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  for (const fx of [-22, 0, 22]) { ctx.beginPath(); ctx.moveTo(fx - 8, -78); ctx.lineTo(fx + 8, -78); ctx.lineTo(fx, -56); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  ctx.beginPath(); ctx.ellipse(0, -52, 44, 40, 0, 0, 7); ctx.fillStyle = '#D9EDC2'; ctx.fill(); ctx.stroke();
}
function drawGolem() {
  const ice = '#A8D8EA', deep = '#6FB3D6';
  ctx.fillStyle = deep;
  rr(-118, -196, 62, 150, 16); ctx.fill(); ctx.stroke();
  rr(56, -196, 62, 150, 16); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  for (const dir of [-1, 1]) for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.moveTo(dir * 118 - 18 + i * 20, -46); ctx.lineTo(dir * 118 - 8 + i * 20, -8); ctx.lineTo(dir * 118 + 2 + i * 20, -46); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  rr(-84, -238, 168, 196, 26); ctx.fillStyle = ice; ctx.fill(); ctx.stroke();
  rr(-52, -306, 104, 84, 18); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(i * 36 - 14, -304); ctx.lineTo(i * 36, -352); ctx.lineTo(i * 36 + 14, -304); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  ctx.fillStyle = NAVY;
  ctx.beginPath(); ctx.arc(-24, -268, 8, 0, 7); ctx.arc(24, -268, 8, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-40, -286); ctx.lineTo(-10, -276); ctx.moveTo(40, -286); ctx.lineTo(10, -276); ctx.lineWidth = 6; ctx.stroke();
  rr(-30, -238, 60, 16, 7); ctx.fillStyle = NAVY; ctx.fill();
  drawIcon('shield', 0, -140, 92, '#EAF6F8');
  ctx.fillStyle = deep; rr(-66, -48, 52, 48, 10); ctx.fill(); ctx.stroke(); rr(14, -48, 52, 48, 10); ctx.fill(); ctx.stroke();
}
function drawWraith() {
  ctx.beginPath(); ctx.moveTo(-84, -40);
  ctx.quadraticCurveTo(-104, -220, 0, -292);
  ctx.quadraticCurveTo(104, -220, 84, -40);
  ctx.lineTo(52, -78); ctx.lineTo(24, -34); ctx.lineTo(-6, -80); ctx.lineTo(-38, -34); ctx.lineTo(-62, -76);
  ctx.closePath();
  ctx.fillStyle = 'rgba(196,222,230,0.94)'; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, -216, 52, 62, 0, 0, 7);
  ctx.fillStyle = '#2E4057'; ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#9FE3DD';
  ctx.beginPath(); ctx.arc(-20, -226, 8, 0, 7); ctx.arc(20, -226, 8, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(0, -184, 13, 20, 0, 0, 7); ctx.fill();
  for (const dir of [-1, 1]) {
    ctx.beginPath(); ctx.moveTo(dir * 74, -160); ctx.quadraticCurveTo(dir * 140, -120, dir * 126, -70);
    ctx.lineWidth = 20; ctx.strokeStyle = 'rgba(196,222,230,0.94)'; ctx.stroke();
    ctx.lineWidth = 5; ctx.strokeStyle = NAVY;
  }
}
function drawKite() {
  for (const dir of [-1, 1]) {
    ctx.beginPath(); ctx.moveTo(dir * 20, -160);
    ctx.quadraticCurveTo(dir * 176, -252, dir * 188, -150);
    ctx.quadraticCurveTo(dir * 110, -160, dir * 96, -96);
    ctx.quadraticCurveTo(dir * 44, -116, dir * 20, -160); ctx.closePath();
    ctx.fillStyle = '#C0392B'; ctx.fill(); ctx.stroke();
  }
  ctx.beginPath(); ctx.ellipse(0, -132, 62, 96, 0, 0, 7);
  ctx.fillStyle = '#E4572E'; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, -100, 38, 58, 0, 0, 7);
  ctx.fillStyle = '#FFD9A8'; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -238, 42, 0, 7); ctx.fillStyle = '#E4572E'; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-18, -230); ctx.lineTo(34, -218); ctx.lineTo(-6, -196); ctx.closePath();
  ctx.fillStyle = GOLD; ctx.fill(); ctx.stroke();
  ctx.fillStyle = NAVY; ctx.beginPath(); ctx.arc(-16, -248, 7, 0, 7); ctx.arc(16, -248, 7, 0, 7); ctx.fill();
  drawIcon('fire', 0, -120, 62, '#FFC53D');
}
function drawSerpent() {
  ctx.beginPath(); ctx.ellipse(0, -52, 132, 52, 0, 0, 7);
  ctx.fillStyle = '#2E7D6B'; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(-16, -104, 102, 46, 0, 0, 7);
  ctx.fillStyle = '#35967F'; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(28, -118); ctx.quadraticCurveTo(96, -210, 62, -268);
  ctx.lineWidth = 56; ctx.strokeStyle = '#2E7D6B'; ctx.stroke();
  ctx.lineWidth = 5; ctx.strokeStyle = NAVY;
  ctx.beginPath(); ctx.ellipse(58, -272, 58, 42, -0.25, 0, 7);
  ctx.fillStyle = '#35967F'; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(96, -252); ctx.lineTo(148, -236); ctx.lineTo(92, -224); ctx.closePath();
  ctx.fillStyle = '#2E7D6B'; ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  for (const fx of [104, 126]) { ctx.beginPath(); ctx.moveTo(fx, -240); ctx.lineTo(fx + 12, -240); ctx.lineTo(fx + 5, -220); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  ctx.fillStyle = '#FFC53D'; ctx.beginPath(); ctx.arc(48, -286, 11, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = NAVY; ctx.beginPath(); ctx.arc(48, -286, 5, 0, 7); ctx.fill();
  for (let i = 0; i < 4; i++) {
    ctx.beginPath(); ctx.moveTo(-84 + i * 52, -140); ctx.lineTo(-62 + i * 52, -182); ctx.lineTo(-40 + i * 52, -140); ctx.closePath();
    ctx.fillStyle = '#9FE3DD'; ctx.fill(); ctx.stroke();
  }
}
function drawHerald() {
  ctx.beginPath(); ctx.moveTo(-66, 0); ctx.quadraticCurveTo(-58, -190, 0, -210);
  ctx.quadraticCurveTo(58, -190, 66, 0); ctx.closePath();
  ctx.fillStyle = '#5A4A8A'; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-40, -120); ctx.lineTo(40, -120); ctx.lineTo(52, 0); ctx.lineTo(-52, 0); ctx.closePath();
  ctx.fillStyle = '#7B5EA7'; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -240, 40, 0, 7); ctx.fillStyle = '#E8D8F0'; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-46, -258); ctx.quadraticCurveTo(0, -330, 46, -258);
  ctx.quadraticCurveTo(20, -238, 0, -246); ctx.quadraticCurveTo(-20, -238, -46, -258); ctx.closePath();
  ctx.fillStyle = '#3B3A5E'; ctx.fill(); ctx.stroke();
  ctx.fillStyle = NAVY; ctx.beginPath(); ctx.arc(-14, -242, 5, 0, 7); ctx.arc(14, -242, 5, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -222, 12, Math.PI * 0.1, Math.PI * 0.9); ctx.lineWidth = 4; ctx.stroke();
  ctx.fillStyle = '#6B4A2E'; ctx.fillRect(76, -300, 10, 300); ctx.strokeRect(76, -300, 10, 300);
  ctx.beginPath(); ctx.moveTo(86, -296); ctx.lineTo(178, -262); ctx.lineTo(86, -216); ctx.closePath();
  ctx.fillStyle = GOLD; ctx.fill(); ctx.stroke();
  drawIcon('bolt', 112, -258, 42, '#FFF3D6');
  drawIcon('up', 0, -88, 66, '#FFD166');
}
function drawBell() {
  ctx.beginPath(); ctx.moveTo(-96, -60); ctx.quadraticCurveTo(-104, -250, 0, -292);
  ctx.quadraticCurveTo(104, -250, 96, -60); ctx.closePath();
  ctx.fillStyle = '#8A7A4A'; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-70, -84); ctx.quadraticCurveTo(-76, -232, 0, -264);
  ctx.quadraticCurveTo(76, -232, 70, -84); ctx.closePath();
  ctx.fillStyle = '#B89B5E'; ctx.fill(); ctx.stroke();
  rr(-116, -74, 232, 34, 14); ctx.fillStyle = '#6E5E36'; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -18, 30, 0, 7); ctx.fillStyle = '#4A3E22'; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -306, 26, 0, 7); ctx.fillStyle = '#6E5E36'; ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(22,50,74,0.5)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(-40, -250); ctx.lineTo(-24, -190); ctx.lineTo(-44, -140); ctx.stroke();
  ctx.strokeStyle = NAVY; ctx.lineWidth = 5;
  ctx.fillStyle = '#9FE3DD';
  ctx.beginPath(); ctx.arc(-32, -196, 10, 0, 7); ctx.arc(32, -196, 10, 0, 7); ctx.fill(); ctx.stroke();
  drawIcon('wave', 0, -118, 76, '#BFEFEA');
  drawCloud(-120, -40, 0.55, 'rgba(255,255,255,0.8)');
  drawCloud(124, -34, 0.5, 'rgba(255,255,255,0.8)');
}
function drawLeviathan() {
  // Huge storm serpent, compressed so the whole beast fits the frame at scale 1.5.
  ctx.beginPath(); ctx.ellipse(-24, -34, 176, 56, 0, 0, 7);
  ctx.fillStyle = '#3E5A7A'; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(-48, -92, 146, 52, 0, 0, 7);
  ctx.fillStyle = '#4A6B8F'; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(-30, -78, 104, 34, 0, 0, Math.PI); ctx.closePath();
  ctx.fillStyle = '#B8CFE0'; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(30, -100); ctx.quadraticCurveTo(112, -168, 76, -216);
  ctx.lineWidth = 76; ctx.strokeStyle = '#3E5A7A'; ctx.stroke();
  ctx.lineWidth = 5; ctx.strokeStyle = NAVY;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath(); ctx.moveTo(-158 + i * 60, -122); ctx.lineTo(-130 + i * 60, -182); ctx.lineTo(-102 + i * 60, -122); ctx.closePath();
    ctx.fillStyle = '#7B5EA7'; ctx.fill(); ctx.stroke();
  }
  ctx.save(); ctx.translate(72, -228); ctx.rotate(0.1);
  ctx.beginPath(); ctx.ellipse(0, 0, 88, 58, 0, 0, 7);
  ctx.fillStyle = '#4A6B8F'; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(50, 10); ctx.lineTo(146, 34); ctx.lineTo(46, 48); ctx.closePath();
  ctx.fillStyle = '#3E5A7A'; ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  for (const fx of [64, 94, 122]) { ctx.beginPath(); ctx.moveTo(fx, 28); ctx.lineTo(fx + 16, 31); ctx.lineTo(fx + 6, 58); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  for (const dir of [-1, 1]) {
    ctx.beginPath(); ctx.moveTo(dir * 30 - 14, -42); ctx.quadraticCurveTo(dir * 54, -92, dir * 88, -84);
    ctx.quadraticCurveTo(dir * 50, -58, dir * 30 + 16, -38); ctx.closePath();
    ctx.fillStyle = '#D8D4EE'; ctx.fill(); ctx.stroke();
  }
  ctx.fillStyle = '#FFC53D'; ctx.beginPath(); ctx.arc(16, -16, 16, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = NAVY; ctx.beginPath(); ctx.ellipse(16, -16, 5, 12, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-12, -42); ctx.lineTo(42, -30); ctx.lineWidth = 8; ctx.stroke();
  drawIcon('bolt', -46, 8, 54, '#FFD166');
  ctx.restore();
  drawCloud(-168, -196, 0.78, 'rgba(70,68,110,0.9)');
  drawCloud(178, -128, 0.62, 'rgba(70,68,110,0.9)');
}
function drawIntentBubble(enemy) {
  const intent = enemy.intent || showEnemyIntent(enemy);
  const info = intentLabel(intent);
  const boss = enemy.boss;
  const w = boss ? 208 : 170, h = boss ? 120 : 104;
  const x = boss ? 652 : enemy.x - w / 2;
  const y = boss ? 74 : Math.max(70, enemyTopY(enemy) - 72);
  ctx.save();
  rr(x, y, w, h, h / 2);
  ctx.fillStyle = '#FFFFFF'; ctx.fill();
  ctx.lineWidth = 5; ctx.strokeStyle = NAVY; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(enemy.x - 14, y + h - 4); ctx.lineTo(enemy.x + 14, y + h - 4); ctx.lineTo(enemy.x, y + h + 20); ctx.closePath();
  ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.stroke();
  drawIcon(info.icon, x + (boss ? 52 : 42), y + h / 2, boss ? 66 : 56, info.color);
  const size = info.text.length > 3 ? (boss ? 40 : 35) : (boss ? 64 : 54);
  drawText(info.text, x + w / 2 + (boss ? 34 : 30), y + h / 2 + 2, size, info.color);
  ctx.restore();
}
function cardFrameColor(def) {
  if (def.rarity === 'rare') return GOLD;
  if (def.type === 'attack') return CORAL;
  if (def.type === 'skill') return TEAL;
  return GOLD;
}
function drawCard(card, x, y, w, h, opts) {
  opts = opts || {};
  const def = cardDef(card);
  const frame = cardFrameColor(def);
  ctx.save();
  if (opts.glow) { ctx.shadowColor = ORB_GOLD; ctx.shadowBlur = 52; }
  rr(x, y, w, h, 18);
  ctx.fillStyle = IVORY; ctx.fill();
  ctx.shadowBlur = 0;
  ctx.lineWidth = opts.selected ? 8 : 6;
  ctx.strokeStyle = opts.selected ? ORB_GOLD : frame;
  ctx.stroke();
  rr(x + 7, y + 7, w - 14, h - 14, 13);
  ctx.lineWidth = 3; ctx.strokeStyle = NAVY; ctx.stroke();
  if (def.rarity === 'rare') {
    rr(x + 13, y + 13, w - 26, h - 26, 10);
    ctx.lineWidth = 3; ctx.strokeStyle = GOLD; ctx.stroke();
    drawIcon('crown', x + w - 30, y + h * 0.27 + 26, 32, GOLD);
  }
  // art panel
  const artY = y + h * 0.27, artH = h * 0.30;
  rr(x + 14, artY, w - 28, artH, 12);
  const grad = ctx.createLinearGradient(0, artY, 0, artY + artH);
  grad.addColorStop(0, '#BFEFEA'); grad.addColorStop(1, '#5FB3B0');
  ctx.fillStyle = grad; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = NAVY; ctx.stroke();
  drawCloud(x + w * 0.24, artY + artH * 0.22, w / 460, 'rgba(255,255,255,0.9)');
  drawIcon(def.art, x + w / 2, artY + artH / 2 + 4, Math.min(w * 0.52, artH * 0.98), frame);
  // name
  const big = w > 290;
  const nameSize = big ? 37 : w > 210 ? 29 : (def.name.length > 12 ? 19 : 22);
  wrapText(def.name + (card.up ? '+' : ''), x + w / 2 + (big ? 18 : 12), y + (big ? 36 : 28), w - (big ? 88 : 58), nameSize + 4, nameSize, NAVY);
  // cost orb
  const orbR = big ? 32 : 25, orbC = big ? 35 : 27;
  ctx.beginPath(); ctx.arc(x + orbC, y + orbC, orbR, 0, 7);
  ctx.fillStyle = ORB_GOLD; ctx.fill();
  ctx.lineWidth = 4; ctx.strokeStyle = NAVY; ctx.stroke();
  drawText(String(def.cost), x + orbC, y + orbC + 2, big ? 38 : 30, NAVY);
  // type ribbon
  const ribbonY = artY + artH + 8;
  const ribbonW = big ? 156 : 116, ribbonH = big ? 42 : 32;
  rr(x + w / 2 - ribbonW / 2, ribbonY, ribbonW, ribbonH, ribbonH / 2);
  ctx.fillStyle = frame; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = NAVY; ctx.stroke();
  drawText(def.type.toUpperCase(), x + w / 2, ribbonY + ribbonH / 2 + 1, big ? 25 : 19, '#FFFFFF');
  // rules text
  const textSize = big ? 31 : w > 210 ? 24 : 19;
  wrapText(def.text, x + w / 2, ribbonY + (big ? 72 : 50), w - 26, textSize + 6, textSize, NAVY);
  ctx.restore();
}
function handCardRect(index, count) {
  const w = 166, h = 244;
  // Near-zero overlap so every card name and rules line stays fully readable.
  const spacing = count <= 5 ? 160 : Math.min(160, 760 / count);
  const totalW = spacing * (count - 1) + w;
  const startX = 706 - totalW / 2;
  const c = G.combat;
  const selected = c && c.selected === index;
  const hover = G.mouse.x >= startX + index * spacing && G.mouse.x <= startX + index * spacing + w && G.mouse.y >= 452;
  const lift = selected ? 46 : hover && !G.shotMode ? 20 : 0;
  return { x: startX + index * spacing, y: 466 - lift, w: w, h: h, selected: selected };
}
function drawTargetArrow(fromX, fromY, toX, toY) {
  ctx.save();
  ctx.strokeStyle = CORAL; ctx.lineWidth = 10; ctx.lineCap = 'round';
  ctx.setLineDash([20, 13]);
  ctx.beginPath();
  ctx.moveTo(fromX, fromY);
  ctx.quadraticCurveTo((fromX + toX) / 2, Math.min(fromY, toY) - 85, toX, toY);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.translate(toX, toY); ctx.rotate(0.7);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-34, -15); ctx.lineTo(-26, 12); ctx.closePath();
  ctx.fillStyle = CORAL; ctx.fill();
  ctx.lineWidth = 4; ctx.strokeStyle = NAVY; ctx.stroke();
  ctx.restore();
}
function layoutEnemies() {
  const c = G.combat;
  if (!c) return;
  const alive = c.enemies;
  if (alive.length === 1 && alive[0].boss) { alive[0].x = 845; alive[0].y = 566; alive[0].scale = 1.62; return; }
  const spots = alive.length === 1 ? [820] : alive.length === 2 ? [628, 952] : [520, 790, 1046];
  alive.forEach((e, i) => { e.x = spots[Math.min(i, spots.length - 1)]; e.y = 420; });
}
function drawCombatScreen() {
  const c = G.combat;
  const bossFight = c.enemies.some(e => e.boss && !e.dead);
  drawSky(bossFight);
  drawShipDeck();
  layoutEnemies();
  drawCaptain(202, 488, bossFight ? 294 : 262);
  for (const enemy of c.enemies) drawEnemy(enemy);
  for (const enemy of c.enemies) if (!enemy.dead) drawIntentBubble(enemy);
  // Target arrow under the name/HP labels so it never crosses their text;
  // its tip lands on the target's body.
  if (c.selected >= 0 && c.hand[c.selected]) {
    const r = handCardRect(c.selected, c.hand.length);
    const target = c.enemies[c.arrowTarget || 0] && !c.enemies[c.arrowTarget || 0].dead
      ? c.enemies[c.arrowTarget || 0] : c.enemies.find(e => !e.dead);
    if (target) drawTargetArrow(r.x + r.w / 2, r.y - 6, target.x + 56 * target.scale, target.y - 128 * target.scale);
  }
  // enemy name + HP
  for (const enemy of c.enemies) {
    if (enemy.dead) continue;
    if (enemy.boss) {
      outlinedText(enemy.name.toUpperCase(), 428, 90, 36, '#FFFFFF');
      drawHpBar(208, 112, 432, 32, enemy.hp, enemy.maxHp, '');
      drawStatusChips(520, 152, enemy.status, enemy.block);
    } else {
      rr(enemy.x - 98, 358, 196, 36, 18);
      ctx.fillStyle = 'rgba(22,50,74,0.62)'; ctx.fill();
      outlinedText(enemy.name, enemy.x, 377, 25, '#FFFFFF');
      drawHpBar(enemy.x - 120, 398, 240, 28, enemy.hp, enemy.maxHp, '');
      drawStatusChips(enemy.x - 120, 314, enemy.status, enemy.block);
    }
    const e = enemy;
    G.buttons.push({ x: e.x - 130, y: Math.max(70, enemyTopY(e)), w: 260, h: 300, fn: () => clickEnemy(e) });
  }
  // hero HP + status
  outlinedText('CAPTAIN WREN', 196, 500, 23, '#FFFFFF');
  drawHpBar(84, 514, 224, 28, G.hp, G.maxHp, '');
  drawStatusChips(124, 548, c.status, c.block);
  // piles, energy, end turn
  drawCardPile(76, 596, c.drawPile.length, 'DECK', '#1E7A8C');
  G.buttons.push({ x: 16, y: 520, w: 120, h: 180, fn: () => { G.overlay = 'deck'; sfxClick(); } });
  drawCardPile(1158, 596, c.discardPile.length, 'DISCARD', '#7A6A8A');
  drawEnergyOrbs(160, 632);
  addButton(1034, 400, 154, 56, 'END TURN', () => endPlayerTurn(), { size: 27, color: CORAL, textColor: '#FFFFFF', hover: '#F0764A' });
  // hand
  c.hand.forEach((card, i) => {
    const r = handCardRect(i, c.hand.length);
    const def = cardDef(card);
    drawCard(card, r.x, r.y, r.w, r.h, { selected: r.selected, glow: def.rarity === 'rare' });
    if (def.cost > c.energy) {
      rr(r.x, r.y, r.w, r.h, 18);
      ctx.fillStyle = 'rgba(90,100,110,0.45)'; ctx.fill();
    }
    const idx = i;
    G.buttons.push({ x: r.x, y: r.y, w: r.w, h: r.h, fn: () => clickHandCard(idx) });
  });
  if (c.selected >= 0 && c.hand[c.selected] && !G.shotMode) {
    outlinedText('CHOOSE A TARGET', 640, 92, 30, '#FFD166');
  }
  drawRoomRail();
  drawTopHud();
}
function clickHandCard(index) {
  const c = G.combat;
  if (!c || c.busy) return;
  ensureAudio();
  const card = c.hand[index];
  if (!card) return;
  const def = cardDef(card);
  if (def.target === 'enemy') {
    if (c.selected === index) {
      const target = c.enemies.find(e => !e.dead);
      if (target) playCardFromHand(index, target);
    } else { c.selected = index; sfxClick(); }
  } else {
    playCardFromHand(index, null);
  }
}
function clickEnemy(enemy) {
  const c = G.combat;
  if (!c || c.selected < 0) return;
  ensureAudio();
  playCardFromHand(c.selected, enemy);
}
function drawMapScreen() {
  drawSky(false);
  outlinedText('THE STORM ROUTE', 600, 102, 52, '#FFFFFF');
  drawText('Pick a glowing room. Reach the crowned boss on floor 15 to end the run.', 600, 142, 23, NAVY);
  const available = availableRooms().map(n => n.id);
  // edges
  for (let floor = 0; floor < MAP_FLOORS - 1; floor++) {
    for (const node of G.map[floor]) {
      for (const nextId of node.next) {
        const next = nodeById(nextId);
        const traveled = G.visited.includes(node.id) && G.visited.includes(nextId) &&
          G.visited.indexOf(nextId) === G.visited.indexOf(node.id) + 1;
        const open = G.currentNode && G.currentNode.id === node.id && available.includes(nextId);
        ctx.lineCap = 'round';
        if (traveled) {
          // Thick gold route with a navy outline: the path already sailed.
          ctx.beginPath(); ctx.moveTo(node.x, node.y); ctx.lineTo(next.x, next.y);
          ctx.strokeStyle = NAVY; ctx.lineWidth = 24; ctx.stroke();
          ctx.beginPath(); ctx.moveTo(node.x, node.y); ctx.lineTo(next.x, next.y);
          ctx.strokeStyle = ORB_GOLD; ctx.lineWidth = 15; ctx.stroke();
        } else if (open) {
          ctx.beginPath(); ctx.moveTo(node.x, node.y); ctx.lineTo(next.x, next.y);
          ctx.strokeStyle = NAVY; ctx.lineWidth = 15; ctx.stroke();
          ctx.beginPath(); ctx.moveTo(node.x, node.y); ctx.lineTo(next.x, next.y);
          ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 9; ctx.stroke();
        } else {
          ctx.beginPath(); ctx.moveTo(node.x, node.y); ctx.lineTo(next.x, next.y);
          ctx.strokeStyle = 'rgba(22,50,74,0.32)'; ctx.lineWidth = 4;
          ctx.setLineDash([8, 8]); ctx.stroke(); ctx.setLineDash([]);
        }
      }
    }
  }
  for (let floor = 0; floor < MAP_FLOORS; floor++) {
    for (const node of G.map[floor]) {
      const info = NODE_TYPES[node.type];
      const isAvailable = available.includes(node.id);
      const isCurrent = G.currentNode && G.currentNode.id === node.id;
      const visited = G.visited.includes(node.id);
      const r = node.type === 'boss' ? 56 : isCurrent ? 41 : visited ? 37 : isAvailable ? 38 : 32;
      if (isAvailable || isCurrent) {
        const pulse = G.shotMode ? 11 : 9 + Math.sin(G.time * 4) * 4;
        ctx.beginPath(); ctx.arc(node.x, node.y, r + pulse, 0, 7);
        ctx.fillStyle = 'rgba(255,197,61,0.65)'; ctx.fill();
      }
      ctx.beginPath(); ctx.arc(node.x, node.y, r, 0, 7);
      // Visited rooms are solid gold with their icon still on top.
      ctx.fillStyle = visited ? ORB_GOLD : isAvailable ? '#FFFFFF' : 'rgba(255,249,236,0.78)';
      ctx.fill();
      ctx.lineWidth = isCurrent ? 8 : isAvailable ? 7 : 5;
      ctx.strokeStyle = isCurrent ? '#FFFFFF' : isAvailable ? GOLD : NAVY;
      ctx.stroke();
      if (isCurrent) {
        ctx.beginPath(); ctx.arc(node.x, node.y, r + 5, 0, 7);
        ctx.lineWidth = 4; ctx.strokeStyle = NAVY; ctx.stroke();
      }
      drawIcon(info.icon, node.x, node.y, node.type === 'boss' ? 74 : visited || isAvailable ? 50 : 42, info.color);
      if (node.type === 'boss') {
        rr(node.x - 54, node.y - 98, 108, 40, 20);
        ctx.fillStyle = NAVY; ctx.fill();
        ctx.lineWidth = 3; ctx.strokeStyle = ORB_GOLD; ctx.stroke();
        drawText('BOSS', node.x, node.y - 77, 26, '#FFD166');
      }
      if (isCurrent) {
        rr(node.x - 42, node.y - r - 52, 84, 38, 19);
        ctx.fillStyle = CORAL; ctx.fill();
        ctx.lineWidth = 4; ctx.strokeStyle = NAVY; ctx.stroke();
        drawText('YOU', node.x, node.y - r - 32, 25, '#FFFFFF');
      }
      if (isAvailable) {
        const n = node;
        G.buttons.push({ x: n.x - 40, y: n.y - 40, w: 80, h: 80, fn: () => { ensureAudio(); chooseMapRoom(n); } });
      }
    }
    drawText(String(floor + 1), mapNodeX(floor), 568, 21, 'rgba(255,255,255,0.95)');
  }
  // legend
  const legend = ['battle', 'elite', 'camp', 'shop', 'treasure', 'boss'];
  let lx = 70;
  rr(44, 594, 1136, 98, 20);
  ctx.fillStyle = 'rgba(255,249,236,0.96)'; ctx.fill();
  ctx.lineWidth = 5; ctx.strokeStyle = NAVY; ctx.stroke();
  for (const type of legend) {
    drawIcon(NODE_TYPES[type].icon, lx + 26, 643, 52, NODE_TYPES[type].color);
    drawText(NODE_TYPES[type].label, lx + 60, 644, 27, NAVY, 'left');
    lx += type === 'treasure' ? 224 : type === 'battle' ? 182 : 172;
  }
  drawRoomRail();
  drawTopHud();
}
function drawRewardScreen() {
  drawSky(false);
  drawShipDeck();
  ctx.fillStyle = 'rgba(12,36,56,0.72)'; ctx.fillRect(0, 62, 1280, 658);
  outlinedText('VICTORY! CHOOSE A CARD', 599, 102, 62, '#FFD166');
  const reward = G.reward;
  if (reward) {
    reward.cards.forEach((id, i) => {
      const x = 76 + i * 358, y = 136;
      if (CARD_DEFS[id].rarity === 'rare') {
        rr(x - 14, y - 14, 358, 480, 30);
        ctx.fillStyle = 'rgba(255,197,61,0.38)'; ctx.fill();
      }
      drawCard(makeCard(id), x, y, 330, 452, { glow: CARD_DEFS[id].rarity === 'rare' });
      const idx = i;
      G.buttons.push({ x: x, y: y, w: 330, h: 452, fn: () => { ensureAudio(); takeRewardCard(idx); } });
    });
    // chips + skip on one bottom row
    rr(216, 604, 250, 56, 28); ctx.fillStyle = '#FFFFFF'; ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = NAVY; ctx.stroke();
    drawIcon('coin', 262, 632, 42, GOLD);
    drawText('+' + reward.gold + ' GOLD', 376, 633, 28, NAVY);
    if (reward.potion) {
      rr(486, 604, 300, 56, 28); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.stroke();
      drawPotionBottle(532, 632, 44, POTION_DEFS[reward.potion].color);
      drawText(POTION_DEFS[reward.potion].name, 678, 633, 26, NAVY);
    }
    if (reward.relic) drawText('Relic gained: ' + RELIC_DEFS[reward.relic].name, 599, 586, 24, '#FFD166');
  }
  addButton(806, 604, 176, 56, 'SKIP', () => { ensureAudio(); skipReward(); }, { size: 27, color: '#BFEFEA' });
  drawRoomRail();
  drawTopHud();
}
function drawCampScreen() {
  drawSky(false);
  drawFloatingIsland(640, 470, 1.7, false);
  drawCaptain(430, 452, 240);
  drawIcon('fire', 700, 392, 130, CORAL);
  outlinedText('CAMP ON A SKY ISLAND', 600, 116, 44, '#FFFFFF');
  drawText('Rest to heal 30% of max HP, or upgrade one card forever.', 600, 160, 24, NAVY);
  if (!G.campDone) {
    addButton(300, 540, 280, 72, 'REST  +' + Math.round(G.maxHp * 0.3) + ' HP', () => { ensureAudio(); restAtCampfire(); }, { size: 27, color: TEAL, textColor: '#FFFFFF' });
    addButton(620, 540, 280, 72, 'UPGRADE A CARD', () => { ensureAudio(); G.overlay = 'upgrade'; }, { size: 26 });
  } else {
    drawText('You feel the wind at your back again.', 600, 566, 26, NAVY);
    addButton(490, 610, 220, 62, 'SAIL ON', () => leaveRoomToMap(), { size: 27 });
  }
  drawRoomRail();
  drawTopHud();
}
function drawShopScreen() {
  drawSky(false);
  ctx.fillStyle = 'rgba(255,243,214,0.55)'; ctx.fillRect(0, 62, 1210, 658);
  outlinedText("THE SKY PEDDLER'S SHOP", 600, 108, 44, '#FFFFFF');
  const shop = G.shop;
  if (shop) {
    shop.cards.forEach((item, i) => {
      const x = 120 + i * 252, y = 146;
      drawCard(item.card, x, y, 216, 300, {});
      if (item.sold) {
        rr(x, y, 216, 300, 18); ctx.fillStyle = 'rgba(90,100,110,0.6)'; ctx.fill();
        outlinedText('SOLD', x + 108, y + 150, 40, '#FFFFFF');
      } else {
        addButton(x + 28, y + 312, 160, 50, item.price + ' GOLD', () => { ensureAudio(); buyFromShop('card', i); },
          { size: 23, disabled: G.gold < item.price });
      }
    });
    // relic + potion + remove column
    const colX = 916;
    rr(colX, 146, 262, 118, 16); ctx.fillStyle = IVORY; ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = GOLD; ctx.stroke();
    if (shop.relic && !shop.relicSold) {
      drawIcon(RELIC_DEFS[shop.relic].icon, colX + 44, 190, 54, GOLD);
      drawText(RELIC_DEFS[shop.relic].name, colX + 158, 178, 22, NAVY);
      wrapText(RELIC_DEFS[shop.relic].text, colX + 158, 208, 180, 24, 19, NAVY);
      addButton(colX + 51, 272, 160, 48, shop.relicPrice + ' GOLD', () => { ensureAudio(); buyFromShop('relic'); },
        { size: 23, disabled: G.gold < shop.relicPrice });
    } else drawText('Relic sold', colX + 131, 205, 24, NAVY);
    rr(colX, 336, 262, 96, 16); ctx.fillStyle = IVORY; ctx.fill();
    ctx.strokeStyle = TEAL; ctx.stroke();
    if (!shop.potionSold) {
      drawPotionBottle(colX + 44, 384, 56, POTION_DEFS[shop.potion].color);
      drawText(POTION_DEFS[shop.potion].name, colX + 162, 372, 22, NAVY);
      drawText(POTION_DEFS[shop.potion].text, colX + 162, 402, 20, NAVY);
      addButton(colX + 51, 442, 160, 48, shop.potionPrice + ' GOLD', () => { ensureAudio(); buyFromShop('potion'); },
        { size: 23, disabled: G.gold < shop.potionPrice });
    } else drawText('Potion sold', colX + 131, 384, 24, NAVY);
    addButton(colX + 16, 512, 230, 56, 'REMOVE CARD  ' + shop.removePrice, () => { ensureAudio(); buyFromShop('remove'); },
      { size: 22, color: '#F2C49B', disabled: shop.removed || G.gold < shop.removePrice });
  }
  addButton(490, 636, 220, 58, 'LEAVE SHOP', () => leaveRoomToMap(), { size: 25, color: TEAL, textColor: '#FFFFFF' });
  drawRoomRail();
  drawTopHud();
}
function drawTreasureScreen() {
  drawSky(false);
  drawFloatingIsland(600, 500, 1.8, false);
  drawIcon('chest', 600, 356, 230, GOLD);
  outlinedText('TREASURE!', 600, 128, 56, '#FFD166');
  if (G.treasureRelic) {
    drawText('Inside the chest: ' + RELIC_DEFS[G.treasureRelic].name, 600, 196, 30, NAVY);
    drawText(RELIC_DEFS[G.treasureRelic].text, 600, 234, 24, NAVY);
  } else {
    drawText('Inside the chest: 60 gold!', 600, 210, 30, NAVY);
  }
  addButton(480, 576, 240, 66, 'TAKE IT', () => {
    ensureAudio();
    if (G.treasureRelic) gainRelic(G.treasureRelic); else gainGold(60);
    G.treasureRelic = null;
    leaveRoomToMap();
  }, { size: 28 });
  drawRoomRail();
  drawTopHud();
}
function drawTitleScreen() {
  drawSky(false);
  drawShipDeck();
  drawCaptain(300, 470, 300);
  const whale = { type: 'whale', x: 880, y: 440, scale: 1.12, flash: 0, shake: 0, dead: false };
  drawEnemy(whale);
  outlinedText('GALEDECK', 640, 140, 104, '#FFD166');
  outlinedText('A ROGUELIKE DECKBUILDER IN THE SKY', 640, 212, 32, '#FFFFFF');
  drawText('Build your deck. Read enemy intents. Sail 15 rooms to the Storm Leviathan.', 640, 258, 24, NAVY);
  addButton(490, 540, 300, 76, 'NEW RUN', () => { ensureAudio(); newRun(); }, { size: 34, color: CORAL, textColor: '#FFFFFF' });
  addButton(510, 632, 260, 56, 'HOW TO PLAY', () => { ensureAudio(); G.overlay = 'help'; }, { size: 24, color: '#BFEFEA' });
}
function drawEndScreen(won) {
  drawSky(!won);
  if (won) { drawShipDeck(); drawCaptain(640, 480, 300); }
  else drawCloud(640, 430, 2.2, 'rgba(70,68,110,0.9)');
  outlinedText(won ? 'THE STORM BREAKS!' : 'THE PETREL FALLS', 640, 150, 68, won ? '#FFD166' : '#FFFFFF');
  drawText(won ? 'Captain Wren sails home under a clear sky. The run is yours.'
               : 'The storm claims another sky-ship on floor ' + Math.max(1, G.floor) + ' of 15.', 640, 216, 26, won ? NAVY : '#FFFFFF');
  drawText('Battles: ' + G.stats.battles + '    Cards played: ' + G.stats.cardsPlayed +
           '    Damage dealt: ' + G.stats.damageDealt + '    Deck: ' + G.deck.length + ' cards', 640, 268, 24, won ? NAVY : '#FFD166');
  addButton(490, 560, 300, 72, 'NEW RUN', () => { ensureAudio(); newRun(); }, { size: 32, color: CORAL, textColor: '#FFFFFF' });
  drawTopHud();
}
function drawCardGridOverlay(title, cards, onPick, pickable) {
  ctx.fillStyle = 'rgba(18,52,74,0.88)'; ctx.fillRect(0, 0, 1280, 720);
  outlinedText(title, 640, 64, 40, '#FFD166');
  const perRow = 7, w = 150, h = 208;
  cards.slice(0, 21).forEach((card, i) => {
    const x = 84 + (i % perRow) * 162;
    const y = 104 + Math.floor(i / perRow) * 222;
    drawCard(card, x, y, w, h, {});
    if (pickable && pickable(card)) {
      const idx = i;
      G.buttons.push({ x: x, y: y, w: w, h: h, fn: () => onPick(idx) });
    }
  });
  addButton(1076, 24, 150, 54, 'CLOSE', () => { G.overlay = null; sfxClick(); }, { size: 23, color: '#BFEFEA' });
}
function drawOverlay() {
  if (!G.overlay) return;
  if (G.overlay === 'deck') {
    drawCardGridOverlay('YOUR DECK (' + G.deck.length + ' CARDS)', G.deck, () => {}, null);
  } else if (G.overlay === 'upgrade') {
    drawCardGridOverlay('UPGRADE WHICH CARD?', G.deck, (i) => {
      if (upgradeCard(G.deck[i])) { G.campDone = true; sfxHeal(); }
      G.overlay = null;
    }, (card) => !card.up);
  } else if (G.overlay === 'remove') {
    drawCardGridOverlay('REMOVE WHICH CARD?', G.deck, (i) => {
      G.deck.splice(i, 1);
      G.gold -= G.shop.removePrice;
      G.shop.removed = true;
      G.overlay = null;
      sfxCoin();
    }, () => G.deck.length > 5);
  } else if (G.overlay === 'help') {
    ctx.fillStyle = 'rgba(18,52,74,0.92)'; ctx.fillRect(0, 0, 1280, 720);
    outlinedText('HOW TO PLAY', 640, 84, 48, '#FFD166');
    const lines = [
      'Sail the map: pick a glowing room on each of 15 floors. The crowned boss ends the run.',
      'In battle you draw 5 cards and have 3 Energy orbs each turn.',
      'Click a card, then click an enemy to attack. Skills and Powers play at once.',
      'The bubble over each enemy is its INTENT: sword = damage coming, shield = it will block,',
      'skull = a debuff, arrow = it grows stronger. Plan around the intent!',
      'Block absorbs damage. Weak cuts damage dealt. Vulnerable adds 50% damage taken.',
      'Win battles to draft 1 of 3 new cards. Camp to heal or upgrade. Shop, grab relics,',
      'drink potions (click them in the top bar), and slay the Storm Leviathan.',
      'Keys: 1-5 select a card, Space ends the turn, M shows the map, Esc closes panels.',
    ];
    lines.forEach((line, i) => drawText(line, 640, 168 + i * 46, 25, '#FFFFFF'));
    addButton(540, 610, 200, 60, 'CLOSE', () => { G.overlay = null; sfxClick(); }, { size: 26 });
  }
}
function drawFloatersAndParticles(dt) {
  for (const p of G.particles) {
    p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 420 * dt;
    ctx.globalAlpha = Math.max(0, 1 - p.t / p.life);
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7);
    ctx.fillStyle = p.color; ctx.fill();
  }
  ctx.globalAlpha = 1;
  G.particles = G.particles.filter(p => p.t < p.life);
  for (const f of G.floaters) {
    f.t += dt;
    const rise = G.shotMode ? 0 : f.t * 62;
    ctx.globalAlpha = G.shotMode ? 1 : Math.max(0, 1 - Math.max(0, f.t - 0.75) / 0.5);
    outlinedText(f.text, f.x, f.y - rise, f.size, f.color === '#E4572E' ? '#FFD166' : '#FFFFFF');
  }
  ctx.globalAlpha = 1;
  G.floaters = G.floaters.filter(f => f.t < f.life);
  if (G.bannerT > 0 && G.banner) {
    ctx.globalAlpha = Math.min(1, G.bannerT);
    outlinedText(G.banner, 600, 92, 38, '#FFD166');
    ctx.globalAlpha = 1;
  }
}
function render(dt) {
  G.buttons = [];
  ctx.save();
  if (G.shakeT > 0 && !G.shotMode) {
    ctx.translate((Math.random() - 0.5) * 10 * G.shakeT * 4, (Math.random() - 0.5) * 8 * G.shakeT * 4);
  }
  if (G.screen === 'title') drawTitleScreen();
  else if (G.screen === 'map') drawMapScreen();
  else if (G.screen === 'combat' && G.combat) drawCombatScreen();
  else if (G.screen === 'reward') drawRewardScreen();
  else if (G.screen === 'camp') drawCampScreen();
  else if (G.screen === 'shop') drawShopScreen();
  else if (G.screen === 'treasure') drawTreasureScreen();
  else if (G.screen === 'victory') drawEndScreen(true);
  else if (G.screen === 'defeat') drawEndScreen(false);
  else drawTitleScreen();
  drawFloatersAndParticles(dt);
  ctx.restore();
  drawOverlay();
}
