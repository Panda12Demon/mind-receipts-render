// EP13 Your brain hates unfinished (Zeigarnik / resumption) — Brain Glitches, sky #8fd8ff.
// 12 shots timed to VO line starts (align 99/102, VO 36.85s). Caption band y~1250-1420 kept clear.
window.KEYWORDS = new Set(['brain','hates','unfinished','shelf','midnight','paused','glow','memory','1927','interrupted','twice','2025','38','edge','67%','resumed','21','finish','quietly','receipt']);
window.KW_COLOR = '#8fd8ff';
const SHOTS = [];
const G = 1120, SKY = '#8fd8ff';
const push = (ctx, lt, dur, amt = .05) => { const k = 1 + amt * easeOut(clamp(lt / dur)); ctx.translate(540, 860); ctx.scale(k, k); ctx.translate(-540, -860); };
const drift = (ctx, t, a = 6) => ctx.translate(Math.sin(t * .9) * a, Math.cos(t * .7) * a * .6);

// ---- apartment set: window+moon, picture, lamp, rug (layered, parallax bg) ----
function room(ctx, t, dark = 0) {
  bgRoom(ctx, dark ? '#2e3350' : '#fdf3df', dark ? '#4a3a30' : '#f3d9ae');
  layer(ctx, Math.sin(t * .9) * -7, 0, () => {
    rrect(ctx, 80, 300, 250, 330, 16); fillStroke(ctx, dark ? '#1b2140' : '#bfe6f8', 8, NAVY);
    line(ctx, 205, 300, 205, 630, 7, NAVY); line(ctx, 80, 465, 330, 465, 7, NAVY);
    circle(ctx, 262, 378, 34); fillStroke(ctx, '#ffe9a8', 5, NAVY);
    if (dark) { circle(ctx, 278, 366, 30); ctx.fillStyle = '#1b2140'; ctx.fill(); }
    [[120, 350], [160, 420], [290, 540], [130, 560]].forEach(([x, y], i) => sparkle(ctx, x, y, 13, .5 + .5 * Math.sin(t * 3 + i * 2)));
    picture(ctx, 830, 310, 160, 200, TEAL);
  });
  if (dark) { ctx.save(); ctx.globalAlpha = .30 + .05 * Math.sin(t * 2.4); circle(ctx, 945, 560, 190); ctx.fillStyle = '#ffe9a8'; ctx.fill(); ctx.restore(); }
  line(ctx, 945, 640, 945, G, 11, NAVY);
  ctx.beginPath(); ctx.moveTo(880, 640); ctx.lineTo(1010, 640); ctx.lineTo(978, 520); ctx.lineTo(912, 520); ctx.closePath();
  fillStroke(ctx, dark ? '#ffd98a' : '#f6c177', 7, NAVY);
  ellipse(ctx, 945, G + 4, 62, 13); fillStroke(ctx, NAVY, 5, NAVY);
  ellipse(ctx, 540, 1175, 430, 52); fillStroke(ctx, dark ? '#5c4a6b' : '#f4a7b9', 6, NAVY);
  ellipse(ctx, 540, 1175, 300, 34); ctx.fillStyle = dark ? '#6b5878' : '#f9c6d4'; ctx.fill();
}
// ---- half-built shelf: k=0 half-built (leaning side, diagonal top), k=1 finished ----
function shelfUnit(ctx, x, y, s, k, t, glow = 0) {
  const w = 360 * s, h = 640 * s, lean = (1 - k) * .13 + (glow ? Math.sin(t * 7) * .012 * (1 - k) : 0);
  contactShadow(ctx, x, y + 8, w * .62);
  if (glow) { ctx.save(); ctx.globalAlpha = .35 + .2 * Math.sin(t * 6); rrect(ctx, x - w / 2 - 26, y - h - 30, w + 52, h + 40, 30); ctx.lineWidth = 10; ctx.strokeStyle = SKY; ctx.stroke(); ctx.restore(); }
  const wood = '#c98a4b', woodD = '#a96f35';
  rrect(ctx, x - w / 2, y - h, 30 * s, h, 8); fillStroke(ctx, wood, 6, NAVY);
  [0, .36, .68].forEach(f => { rrect(ctx, x - w / 2, y - h * f - 16 * s, w * (f === 0 ? 1 : .62 + .38 * k), 24 * s, 7); fillStroke(ctx, wood, 6, NAVY); });
  ctx.save(); ctx.translate(x + w / 2 - 30 * s, y); ctx.rotate(lean);
  rrect(ctx, 0, -h, 30 * s, h, 8); fillStroke(ctx, woodD, 6, NAVY);
  [-.82, -.55, -.28].forEach(f => { circle(ctx, 15 * s, h * f, 6 * s); ctx.fillStyle = NAVY; ctx.fill(); });
  ctx.restore();
  ctx.save(); ctx.translate(x - w / 2, y - h - 14 * s); ctx.rotate(-(1 - k) * .30);
  rrect(ctx, 0, -22 * s, w + 24 * s, 26 * s, 8); fillStroke(ctx, wood, 6, NAVY); ctx.restore();
  const cols = [CORAL, TEAL, MUSTARD, SKY, PINK];
  const nBooks = Math.round(1 + k * 4);
  for (let i = 0; i < nBooks; i++) {
    const bx = x - w / 2 + (44 + i * 40) * s, bh = (120 + (i % 3) * 22) * s;
    ctx.save(); ctx.translate(bx, y - h * .36 - 16 * s); if (i === nBooks - 1 && k < .5) ctx.rotate(.38);
    rrect(ctx, -17 * s, -bh, 34 * s, bh, 6); fillStroke(ctx, cols[i % 5], 5, NAVY); ctx.restore();
  }
  if (k > .55) {
    const px = x + w * .28, py = y - h * .68 - 16 * s, pk = clamp((k - .55) / .45);
    ctx.save(); ctx.translate(px, py); ctx.scale(pk, pk);
    ctx.beginPath(); ctx.moveTo(-34 * s, 0); ctx.lineTo(34 * s, 0); ctx.lineTo(24 * s, -52 * s); ctx.lineTo(-24 * s, -52 * s); ctx.closePath(); fillStroke(ctx, CORAL, 5, NAVY);
    [-.6, -.25, .15, .55].forEach(a => { ellipse(ctx, Math.sin(a) * 44 * s, -52 * s - Math.cos(a) * 46 * s, 17 * s, 34 * s, a); fillStroke(ctx, '#3fae6a', 4, NAVY); });
    ctx.restore();
  }
  if (k < .9) {
    ctx.save(); ctx.translate(x - w * .52, y - 6); ctx.rotate(-.5);
    rrect(ctx, -14 * s, -300 * s, 28 * s, 300 * s, 8); fillStroke(ctx, woodD, 6, NAVY); ctx.restore();
    [[-70, -14], [-28, -8], [16, -16]].forEach(([dx, dy]) => {
      circle(ctx, x + dx * s, y + dy, 9 * s); fillStroke(ctx, '#cfd6e4', 4, NAVY);
      line(ctx, x + dx * s - 6 * s, y + dy, x + dx * s + 6 * s, y + dy, 4, NAVY);
    });
    ctx.save(); ctx.translate(x + w * .34, y - 18); ctx.rotate(.7 + Math.sin(t * 2) * .05);
    line(ctx, 0, 0, 62 * s, 0, 11 * s, NAVY); line(ctx, 62 * s, 0, 62 * s, 34 * s, 11 * s, NAVY); ctx.restore();
  }
}
function progressBar(ctx, x, y, w, pct, label, col = SKY, t = 0) {
  rrect(ctx, x - w / 2, y - 30, w, 60, 30); fillStroke(ctx, '#fff8ea', 7, NAVY);
  const fw = Math.max(52, (w - 16) * pct);
  rrect(ctx, x - w / 2 + 8, y - 22, fw, 44, 22); fillStroke(ctx, col, 0);
  if (pct < 1) { ctx.save(); ctx.globalAlpha = .55 + .4 * Math.sin(t * 8); rrect(ctx, x + w / 2 - 26, y - 22, 18, 44, 9); ctx.fillStyle = CORAL; ctx.fill(); ctx.restore(); }
  if (label) text(ctx, label, x, y + 2, 44, NAVY, '#fff', 7);
}
function sticky(ctx, x, y, s, rot, col) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  rrect(ctx, -s / 2, -s / 2, s, s, 8); fillStroke(ctx, col, 5, NAVY);
  line(ctx, -s * .3, -s * .12, s * .3, -s * .12, 6, 'rgba(29,42,74,.55)');
  line(ctx, -s * .3, s * .14, s * .18, s * .14, 6, 'rgba(29,42,74,.55)');
  ctx.restore();
}
function pullArrows(ctx, x0, y0, x1, y1, t, n = 3) {
  for (let i = 0; i < n; i++) {
    const f = ((t * .9 + i / n) % 1), x = lerp(x0, x1, f), y = lerp(y0, y1, f) + Math.sin(f * Math.PI) * -46;
    ctx.save(); ctx.translate(x, y); ctx.rotate(Math.atan2(y1 - y0, x1 - x0)); ctx.globalAlpha = Math.sin(f * Math.PI);
    path(ctx, [[26, 0], [-16, -17], [-6, 0], [-16, 17]]); fillStroke(ctx, SKY, 5, NAVY); ctx.restore();
  }
}
function barPair(ctx, cx, baseY, hA, hB, labelA, labelB, colA, colB, k) {
  const bw = 170;
  [[cx - 150, hA, labelA, colA], [cx + 150, hB, labelB, colB]].forEach(([x, h, lab, col]) => {
    rrect(ctx, x - bw / 2, baseY - h * k, bw, Math.max(8, h * k), 16); fillStroke(ctx, col, 7, NAVY);
    text(ctx, lab, x, baseY + 52, 42, NAVY, '#fff', 7);
  });
  line(ctx, cx - 300, baseY, cx + 300, baseY, 8, NAVY);
}

// 1 HOOK 0-1.68 half-built shelf glowing, 99% bar, banner (first frame = thumbnail)
SHOTS.push({ start: 0, end: 1.68, tr: 'whip', draw(ctx, lt, t) {
  room(ctx, t, 0); push(ctx, lt, 1.68, .06); drift(ctx, t, 3);
  shelfUnit(ctx, 700, G, 1.02, 0, t, 1);
  progressBar(ctx, 700, 1195, 430, .99, '99%', SKY, t);
  drawMilo(ctx, { x: 330, y: G, s: 720, t, face: 'worried', look: [.85, -.25], squash: lt < .3 ? Math.sin(lt / .3 * Math.PI) * .05 : 0, hands: [[-.28, -.55], [.34, -.72]] });
  sweat(ctx, 452, 540, 26, clamp(inv(.4, .9, lt)));
  drawBill(ctx, { x: 150, y: G, s: 380, t, face: 'o', look: [.8, -.3], hands: [[-.36, -.82], [.36, -.82]] });
  hookBanner(ctx, ['YOUR BRAIN HATES', 'UNFINISHED'], SKY, lt);
}});
// 2 MIDNIGHT NAG 1.68-4.12 dark room, clock at 12, shelf "..."
SHOTS.push({ start: 1.68, end: 4.12, tr: 'whip', draw(ctx, lt, t) {
  room(ctx, t, 1); push(ctx, lt, 2.44, .05); drift(ctx, t, 4);
  circle(ctx, 465, 385, 80); fillStroke(ctx, '#fff8ea', 8, NAVY);
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; circle(ctx, 465 + Math.sin(a) * 60, 385 - Math.cos(a) * 60, i % 3 ? 5 : 8); ctx.fillStyle = NAVY; ctx.fill(); }
  const tickA = Math.sin(t * 6) * .03;
  line(ctx, 465, 385, 465 + Math.sin(tickA) * 54, 385 - Math.cos(tickA) * 54, 10, NAVY);
  line(ctx, 465, 385, 465 + Math.sin(-tickA) * 40, 385 - Math.cos(-tickA) * 40, 13, CORAL);
  circle(ctx, 465, 385, 11); fillStroke(ctx, CORAL, 4, NAVY);
  shelfUnit(ctx, 745, G, .98, 0, t, 1);
  const bk = backOut(clamp(inv(.7, 1.1, lt)));
  if (bk > 0) { ctx.save(); ctx.translate(672, 415); ctx.scale(bk, bk); speechBubble(ctx, 0, 0, 190, 104, -40, 92, '#fff'); text(ctx, '...', 0, -8, 72, NAVY, null, 0); ctx.restore(); }
  drawMilo(ctx, { x: 335, y: G, s: 710, t, face: 'tired', look: [.85, -.1], headTilt: .07, hands: [[-.24, -.4], [.26, -.42]] });
  drawBill(ctx, { x: 130, y: G, s: 370, t, face: 'half', look: [.8, -.35] });
}});
// 3 PAUSED SHOWS 4.12-6.4 TV glow, pause eyes, 99% progress
SHOTS.push({ start: 4.12, end: 6.4, tr: 'whip', draw(ctx, lt, t) {
  room(ctx, t, 1); push(ctx, lt, 2.28, .05); drift(ctx, t, 4);
  ctx.save(); ctx.globalAlpha = .28 + .08 * Math.sin(t * 5); ellipse(ctx, 640, 640, 430, 330); ctx.fillStyle = SKY; ctx.fill(); ctx.restore();
  rrect(ctx, 330, 360, 620, 400, 26); fillStroke(ctx, NAVY, 9, NAVY);
  rrect(ctx, 356, 386, 568, 348, 16); fillStroke(ctx, '#274b73', 0);
  circle(ctx, 820, 470, 44); fillStroke(ctx, '#ffe9a8', 5, NAVY);
  ctx.beginPath(); ctx.moveTo(356, 734); ctx.quadraticCurveTo(540, 560, 720, 680); ctx.quadraticCurveTo(840, 760, 924, 700); ctx.lineTo(924, 734); ctx.closePath(); ctx.fillStyle = '#1d6f5f'; ctx.fill();
  const pk = backOut(clamp(inv(.25, .6, lt)));
  ctx.save(); ctx.translate(640, 545); ctx.scale(pk, pk);
  [-52, 52].forEach(dx => { rrect(ctx, dx - 30, -92, 60, 184, 22); fillStroke(ctx, '#fff', 7, NAVY);
    circle(ctx, dx, -34, 17); ctx.fillStyle = NAVY; ctx.fill(); circle(ctx, dx - 6, -40, 6); ctx.fillStyle = '#fff'; ctx.fill(); });
  ctx.restore();
  text(ctx, 'PAUSED', 640, 330, 52, SKY, NAVY, 9);
  progressBar(ctx, 640, 855, 560, .99, '99%', SKY, t);
  line(ctx, 640, 760, 640, 800, 14, NAVY); line(ctx, 540, 800, 740, 800, 14, NAVY);
  drawMilo(ctx, { x: 255, y: G, s: 690, t, face: 'o', look: [.8, -.45], hands: [[-.26, -.45], [.3, -.6]] });
  ctx.save(); ctx.translate(462, G - 414); ctx.rotate(-.5); rrect(ctx, -24, -64, 48, 128, 16); fillStroke(ctx, NAVY, 6, NAVY);
  circle(ctx, 0, -38, 13); fillStroke(ctx, CORAL, 4, NAVY); circle(ctx, 0, 4, 11); fillStroke(ctx, SKY, 4, NAVY); ctx.restore();
  drawBill(ctx, { x: 965, y: G, s: 365, t, face: 'half', look: [-.8, -.5] });
}});
// 4 FAMOUS CLAIM 6.4-9.28 sticky notes stick to Milo, poster claim
SHOTS.push({ start: 6.4, end: 9.28, tr: 'whip', draw(ctx, lt, t) {
  room(ctx, t, 0); push(ctx, lt, 2.88, .05); drift(ctx, t, 4);
  rrect(ctx, 390, 285, 560, 250, 20); fillStroke(ctx, '#fff8ea', 8, NAVY);
  rrect(ctx, 390, 285, 560, 34, 16); ctx.fillStyle = SKY; ctx.fill();
  text(ctx, 'UNFINISHED', 670, 392, 66, NAVY, null, 0);
  text(ctx, '= STICKY?', 670, 470, 66, CORAL, null, 0);
  drawMilo(ctx, { x: 375, y: G, s: 710, t, face: lt > 1.4 ? 'shocked' : 'thinking', look: [.3, -.7], hands: [[-.36, -.8], [.36, -.8]] });
  const notes = [[375, 468, 96, -.18, '#ffd98a'], [465, 560, 88, .22, PINK], [320, 742, 100, .12, SKY], [460, 800, 84, -.3, '#b5e3c8'], [268, 640, 80, .4, '#ffd98a']];
  notes.forEach(([x, y, s, r, c], i) => { const k = backOut(clamp(inv(.35 + i * .42, .65 + i * .42, lt))); if (k > 0) { ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.translate(-x, -y); sticky(ctx, x, y, s, r + Math.sin(t * 3 + i) * .03, c); ctx.restore(); } });
  drawBill(ctx, { x: 845, y: G, s: 400, t, face: 'smug', look: [-.7, -.55], hands: [[-.4, -.92], [.3, -.5]] });
  sticky(ctx, 685, G - 368, 92, -.2, '#ffd98a');
}});
// 5 INTERRUPT 9.28-14.08 cut slam: 1927 lab, interrupted recalled almost 2x
SHOTS.push({ start: 9.28, end: 14.08, tr: 'cut', draw(ctx, lt, t) {
  bgRoom(ctx, '#f3e2c2', '#d9b98a');
  layer(ctx, Math.sin(t * .9) * -7, 0, () => {
    rrect(ctx, 90, 300, 900, 320, 18); fillStroke(ctx, '#2f5d50', 9, '#8a5a33');
    ctx.save(); ctx.globalAlpha = .9; text(ctx, '1927', 330, 415, 110, '#e8f5ee', null, 0);
    line(ctx, 160, 510, 560, 510, 7, 'rgba(255,255,255,.6)'); line(ctx, 160, 562, 480, 562, 7, 'rgba(255,255,255,.45)'); ctx.restore();
    circle(ctx, 855, 425, 74); fillStroke(ctx, '#fff8ea', 8, NAVY);
    line(ctx, 855, 425, 855, 375, 9, NAVY); line(ctx, 855, 425, 893, 445, 8, NAVY);
  });
  push(ctx, lt, 4.8, .045); drift(ctx, t, 3);
  if (lt < .5) burst(ctx, 540, 700, 300 * (1 - lt), 12, '#ffd23a', 4);
  const bk = backOut(clamp(inv(.7, 1.05, lt)));
  if (bk > 0) { ctx.save(); ctx.translate(545, 548 + Math.sin(t * 9) * 4); ctx.scale(bk, bk); ctx.rotate(Math.sin(t * 9) * .14);
    ctx.beginPath(); ctx.arc(0, 22, 56, Math.PI, TAU); ctx.lineTo(56, 34); ctx.lineTo(-56, 34); ctx.closePath(); fillStroke(ctx, '#ffd23a', 7, NAVY);
    circle(ctx, 0, -42, 15); fillStroke(ctx, CORAL, 5, NAVY); rrect(ctx, -66, 34, 132, 18, 9); fillStroke(ctx, NAVY, 5, NAVY); ctx.restore(); }
  const k = easeOut(clamp(inv(1.5, 3.2, lt)));
  barPair(ctx, 695, 1010, 380, 200, 'STOPPED', 'DONE', CORAL, TEAL, k);
  if (k > .55) text(ctx, 'ALMOST 2x', 695, 545, 72, CORAL, '#fff', 10);
  drawMilo(ctx, { x: 205, y: G, s: 630, t, face: 'shocked', look: [.8, -.5], squash: lt < .45 ? -Math.sin(lt / .45 * Math.PI) * .06 : 0, hands: [[-.38, -.85], [.38, -.85]] });
  drawBill(ctx, { x: 975, y: G, s: 335, t, face: 'smug', look: [-.7, -.6], hands: [[-.38, -.88], [.38, -.88]] });
}});
// 6 2025 META 14.08-18.64 38 publications, equal bars, NO EDGE
SHOTS.push({ start: 14.08, end: 18.64, tr: 'whip', draw(ctx, lt, t) {
  bgRoom(ctx, '#e8f4fe', '#f3d9ae'); push(ctx, lt, 4.56, .045); drift(ctx, t, 4);
  text(ctx, '2025', 540, 345, 92, NAVY, '#fff', 10);
  for (let i = 0; i < 38; i++) {
    const x = 150 + (i % 19) * 44, y = 455 + Math.floor(i / 19) * 86;
    const k = backOut(clamp(inv(.3 + i * .035, .55 + i * .035, lt)));
    if (k <= 0) continue;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate((i % 5 - 2) * .05);
    rrect(ctx, -17, -26, 34, 52, 5); fillStroke(ctx, '#fff8ea', 4, NAVY);
    line(ctx, -9, -12, 9, -12, 4, SKY); line(ctx, -9, 2, 9, 2, 4, '#a7b0bf'); line(ctx, -9, 15, 4, 15, 4, '#a7b0bf');
    ctx.restore();
  }
  text(ctx, '38 PUBLICATIONS', 540, 605, 48, NAVY, '#fff', 8);
  const k = easeOut(clamp(inv(1.9, 3.3, lt)));
  barPair(ctx, 540, 1040, 270, 267, 'STOPPED', 'DONE', CORAL, TEAL, k);
  if (k > .5) {
    const nk = backOut(clamp(inv(3.1, 3.5, lt)));
    if (nk > 0) { ctx.save(); ctx.translate(578, 688); ctx.scale(nk, nk); ctx.rotate(-.06);
      rrect(ctx, -240, -58, 480, 116, 24); fillStroke(ctx, NAVY, 8, NAVY);
      text(ctx, 'NO MEMORY EDGE', 0, 2, 47, '#fff', null, 0); ctx.restore(); }
  }
  drawMilo(ctx, { x: 165, y: G, s: 600, t, face: 'thinking', look: [.75, -.55], hands: [[-.26, -.45], [.24, -.55]] });
  drawBill(ctx, { x: 925, y: G, s: 350, t, face: 'half', look: [-.7, -.55], hands: [[-.36, -.8], [.36, -.8]] });
}});
// 7 WHY PULL BACK 18.64-20.96 magnet shelf drags Milo
SHOTS.push({ start: 18.64, end: 20.96, tr: 'whip', draw(ctx, lt, t) {
  room(ctx, t, 1); push(ctx, lt, 2.32, .055); drift(ctx, t, 4);
  shelfUnit(ctx, 760, G, 1.0, 0, t, 1);
  ctx.save(); ctx.translate(705, 705); ctx.scale(1.25, 1.25); ctx.rotate(-.5 + Math.sin(t * 4) * .06);
  ctx.beginPath(); ctx.arc(0, 0, 62, Math.PI * .5, Math.PI * 1.5); ctx.lineWidth = 44; ctx.strokeStyle = CORAL; ctx.stroke();
  rrect(ctx, -22, -84, 44, 46, 8); fillStroke(ctx, '#fff', 6, NAVY);
  rrect(ctx, -22, 38, 44, 46, 8); fillStroke(ctx, '#fff', 6, NAVY);
  ctx.restore();
  const x = kf(lt, [[0, 300], [1.5, 430], [2.32, 445]]);
  pullArrows(ctx, 655, 700, x + 95, 760, t, 3);
  drawMilo(ctx, { x, y: G, s: 710, t, face: 'confused', look: [.85, -.35], lean: .09 + Math.sin(t * 5) * .015, walk: lt > .4 && lt < 1.6 ? lt * 7 : 0, hands: [[-.34, -.6], [.38, -.7]] });
  questionMarks(ctx, x, 430, t, 3, SKY);
  drawBill(ctx, { x: 140, y: G, s: 370, t, face: 'o', look: [.8, -.4], hands: [[-.36, -.82], [.36, -.82]] });
}});
// 8 RESUMED 67% 20.96-25.28 Milo returns, bar to 67%, Bill stamps ~23.6s
SHOTS.push({ start: 20.96, end: 25.28, tr: 'whip', draw(ctx, lt, t) {
  room(ctx, t, 0); push(ctx, lt, 4.32, .05); drift(ctx, t, 4);
  shelfUnit(ctx, 720, G, 1.0, clamp(inv(2.8, 4.2, lt)) * .45, t, 1);
  const x = kf(lt, [[0, 240], [1.7, 430], [4.32, 440]]);
  drawMilo(ctx, { x, y: G, s: 700, t, walk: lt < 1.7 ? lt * 8.5 : 0, face: lt > 2.4 ? 'grin' : 'thinking', look: [.8, -.3], hands: lt < 1.7 ? undefined : [[-.24, -.42], [.36, -.8]] });
  const k = easeOut(clamp(inv(1.2, 2.6, lt)));
  progressBar(ctx, 540, 400, 640, .67 * k, k > .25 ? Math.round(67 * k) + '% RESUMED' : '', SKY, t);
  [275, 540, 805].forEach((cx, i) => {
    const ck = backOut(clamp(inv(.5 + i * .35, .85 + i * .35, lt)));
    if (ck <= 0) return;
    ctx.save(); ctx.translate(cx, 1195); ctx.scale(ck, ck);
    rrect(ctx, -95, -54, 190, 108, 18); fillStroke(ctx, '#fff8ea', 7, NAVY);
    if (i < 2) { ctx.beginPath(); ctx.moveTo(-38, 2); ctx.lineTo(-10, 34); ctx.lineTo(46, -34); ctx.lineWidth = 17; ctx.strokeStyle = '#3fae6a'; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); }
    else { circle(ctx, 0, 0, 34); ctx.lineWidth = 11; ctx.strokeStyle = '#a7b0bf'; ctx.stroke(); line(ctx, 0, 0, 0, -24, 10, '#a7b0bf'); line(ctx, 0, 0, 18, 8, 10, '#a7b0bf'); }
    ctx.restore();
  });
  const stampK = clamp(inv(2.55, 3.55, lt));
  drawBill(ctx, { x: 955, y: G, s: 380, t, face: 'smug', look: [-.6, -.55], squash: stampK > .4 && stampK < .75 ? -.07 : 0, hands: [[-.38, -.9], [.38, -.9]] });
  stampBeat(ctx, 625, 945, stampK, SKY, .72);
}});
// 9 21 PUBLICATIONS 25.28-28.88 wall of papers, urge loop (silence beat at end)
SHOTS.push({ start: 25.28, end: 28.88, tr: 'whip', draw(ctx, lt, t) {
  bgRoom(ctx, '#e8f4fe', '#f3d9ae'); push(ctx, lt, 3.6, .045); drift(ctx, t, 4);
  text(ctx, '21 PUBLICATIONS', 540, 340, 64, NAVY, '#fff', 9);
  for (let i = 0; i < 21; i++) {
    const x = 190 + (i % 7) * 117, y = 470 + Math.floor(i / 7) * 150;
    const k = backOut(clamp(inv(.25 + i * .07, .55 + i * .07, lt)));
    if (k <= 0) continue;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate((i % 3 - 1) * .06);
    rrect(ctx, -46, -62, 92, 124, 10); fillStroke(ctx, '#fff8ea', 6, NAVY);
    line(ctx, -28, -38, 28, -38, 7, SKY); line(ctx, -28, -16, 28, -16, 6, '#a7b0bf');
    ctx.beginPath(); ctx.moveTo(-24, 22); ctx.lineTo(-6, 42); ctx.lineTo(30, 2); ctx.lineWidth = 12; ctx.strokeStyle = '#3fae6a'; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
    ctx.restore();
  }
  ctx.save(); ctx.translate(540, 935); ctx.rotate(t * 1.6);
  ctx.beginPath(); ctx.arc(0, 0, 86, .4, Math.PI * 1.72); ctx.lineWidth = 22; ctx.strokeStyle = SKY; ctx.lineCap = 'round'; ctx.stroke();
  const a = Math.PI * 1.72; ctx.translate(Math.cos(a) * 86, Math.sin(a) * 86); ctx.rotate(a + Math.PI / 2);
  path(ctx, [[0, -34], [-26, 18], [26, 18]]); fillStroke(ctx, SKY, 6, NAVY); ctx.restore();
  text(ctx, 'URGE TO FINISH', 540, 935, 34, NAVY, '#fff', 7);
  drawMilo(ctx, { x: 225, y: G, s: 640, t, face: 'grin', look: [.7, -.6], hands: [[-.24, -.42], [.34, -.84]], thumb: lt > 2.2 });
  drawBill(ctx, { x: 870, y: G, s: 380, t, face: 'happy', look: [-.6, -.6], hands: [[-.38, -.88], [.38, -.88]] });
}});
// 10 TWIST 28.88-31.44 not better memory: thought bubble, flat bars
SHOTS.push({ start: 28.88, end: 31.44, tr: 'whip', draw(ctx, lt, t) {
  room(ctx, t, 0); push(ctx, lt, 2.56, .055); drift(ctx, t, 3);
  shelfUnit(ctx, 815, G, .92, .45, t, 0);
  drawMilo(ctx, { x: 295, y: G, s: 710, t, face: lt > 1.2 ? 'o' : 'thinking', look: [.35, -.8], hands: [[-.26, -.45], [.3, -.75]] });
  const bk = backOut(clamp(inv(.15, .5, lt)));
  ctx.save(); ctx.translate(575, 455); ctx.scale(bk, bk);
  circle(ctx, -150, 150, 26); fillStroke(ctx, '#fff', 6, NAVY);
  circle(ctx, -105, 105, 38); fillStroke(ctx, '#fff', 6, NAVY);
  ctx.beginPath(); for (let i = 0; i <= 60; i++) { const a = i / 60 * TAU, r = 205 * (.88 + .06 * Math.sin(a * 7 + 1.2)); const px = Math.cos(a) * r * 1.15, py = Math.sin(a) * r * .8; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
  ctx.closePath(); fillStroke(ctx, '#fff', 7, NAVY);
  ctx.save(); ctx.globalAlpha = 1 - clamp(inv(1.0, 2.0, lt)) * .55;
  shelfUnit(ctx, -95, 105, .34, 0, t, 0); ctx.restore();
  const mk = easeOut(clamp(inv(.8, 1.7, lt)));
  [[70, CORAL], [160, TEAL]].forEach(([dx, col]) => { rrect(ctx, dx - 32, 105 - 130 * mk, 64, Math.max(8, 130 * mk), 10); fillStroke(ctx, col, 6, NAVY); });
  line(ctx, 20, 105, 215, 105, 7, NAVY);
  if (lt > 1.5) { const xk = backOut(clamp(inv(1.5, 1.85, lt))); ctx.save(); ctx.translate(115, -72); ctx.scale(xk, xk);
    text(ctx, 'NOT BETTER', 0, 0, 46, CORAL, '#fff', 8); ctx.restore(); }
  ctx.restore();
  drawBill(ctx, { x: 130, y: G, s: 370, t, face: 'smug', look: [.7, -.6], headTilt: Math.sin(t * 5) * .06, hands: [[-.36, -.8], [.36, -.8]] });
}});
// 11 QUIETLY PULLS 31.44-33.68 Milo slides back, shelf completes
SHOTS.push({ start: 31.44, end: 33.68, tr: 'whip', draw(ctx, lt, t) {
  room(ctx, t, 0); push(ctx, lt, 2.24, .05); drift(ctx, t, 4);
  const built = .45 + .55 * ease(inv(.9, 2.05, lt));
  shelfUnit(ctx, 730, G, 1.0, built, t, lt < 1.2 ? 1 : 0);
  const x = kf(lt, [[0, 300], [1.15, 455], [2.24, 465]]);
  pullArrows(ctx, 590, 700, x + 110, 780, t, 2);
  drawMilo(ctx, { x, y: G, s: 700, t, walk: lt < 1.15 ? lt * 8 : 0, face: lt > 1.6 ? 'smile' : 'thinking', look: [.8, -.3], lean: lt < 1.15 ? .06 : 0, hands: lt < 1.15 ? undefined : [[-.24, -.42], [.38, -.82]] });
  if (built > .92) sparkles(ctx, t, [[640, 470, 30], [820, 560, 24], [730, 380, 26]]);
  progressBar(ctx, 730, 1195, 430, .99 + .01 * clamp(inv(1.6, 2.1, lt)), built > .92 ? '100%' : '99%', built > .92 ? '#3fae6a' : SKY, t);
  drawBill(ctx, { x: 150, y: G, s: 375, t, face: 'happy', look: [.75, -.4], hands: [[-.38, -.88], [.38, -.88]] });
}});
// 12 LOOP 33.68-36.85 hook framing, shelf finished, Bill stamps receipt
SHOTS.push({ start: 33.68, end: 36.85, tr: 'whip', draw(ctx, lt, t) {
  room(ctx, t, 0); push(ctx, lt, 3.17, .06); drift(ctx, t, 3);
  shelfUnit(ctx, 700, G, 1.02, 1, t, 0);
  progressBar(ctx, 700, 1195, 430, 1, '100%', '#3fae6a', t);
  if (lt > 2.35) confetti(ctx, lt - 2.35, 13);
  drawMilo(ctx, { x: 330, y: G, s: 720, t, face: lt > 1.2 ? 'delighted' : 'grin', look: [.55, -.35], thumb: lt > 1.2, hands: [[-.26, -.42], [.34, -.84]] });
  const stampK = clamp(inv(1.95, 2.95, lt));
  drawBill(ctx, { x: 150, y: G, s: 385, t, face: 'happy', look: [.65, -.5], squash: stampK > .4 && stampK < .75 ? -.07 : 0, hands: [[-.38, -.9], [.38, -.9]] });
  stampBeat(ctx, 480, 960, stampK, SKY, .74);
  sparkles(ctx, t, [[610, 470, 26], [800, 540, 22]]);
}});
