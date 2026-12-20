// EP20 Notifications hijack attention (Brain Glitches) — Quality Bible. Brain sky #8fd8ff.
// Motif: one face-down phone buzzing on a desk; rings + "WHO?" cards steal Milo's focus.
window.KEYWORDS = new Set(['notifications','hijack','attention','buzzes','focus','who','unanswered','2015','calls','28%','7%','silence','receipt']);
window.KW_COLOR = '#8fd8ff';
const SHOTS = [];
const G = 1120, SKY = '#8fd8ff';
// shot boundaries = VO line starts (Kokoro am_michael 1.12, aligned); last = VO end
const T = [0.0, 2.463, 5.789, 8.77, 11.538, 15.247, 19.086, 22.653, 25.351, 27.875, 31.774, 35.184, 39.23];
const push = (ctx, lt, dur, amt = .05) => { const k = 1 + amt * easeOut(clamp(lt / dur)); ctx.translate(540, 860); ctx.scale(k, k); ctx.translate(-540, -860); };
const drift = (ctx, t, a = 6) => ctx.translate(Math.sin(t * .9) * a, Math.cos(t * .7) * a * .6);

function deskRoom(ctx, t, wall = '#fdf3df') {
  bgRoom(ctx, wall, '#f3d9ae');
  layer(ctx, Math.sin(t * .9) * -7, 0, () => {
    rrect(ctx, 70, 290, 260, 340, 16); fillStroke(ctx, '#cdeffd', 8, NAVY);
    for (let i = 0; i < 6; i++) line(ctx, 84, 340 + i * 48, 316, 340 + i * 48, 7, 'rgba(29,42,74,.35)');
    line(ctx, 200, 290, 200, 630, 8, NAVY);
    picture(ctx, 800, 285, 180, 215, TEAL);
    rrect(ctx, 755, 600, 270, 22, 8); fillStroke(ctx, '#b07a45', 6, NAVY);
    [[785, CORAL], [823, TEAL], [861, MUSTARD]].forEach(([x, c]) => { rrect(ctx, x, 512, 32, 88, 6); fillStroke(ctx, c, 5, NAVY); });
    rrect(ctx, 945, 548, 54, 52, 8); fillStroke(ctx, CORAL, 5, NAVY);
    [[957, 500], [982, 476], [1000, 512]].forEach(([x, y]) => { ellipse(ctx, x, y, 17, 30, (x - 980) * .012); fillStroke(ctx, '#3d9970', 5, NAVY); });
    ctx.save(); ctx.translate(430, 350); ctx.rotate(-.06); rrect(ctx, -62, -52, 124, 104, 8); fillStroke(ctx, '#fff3b0', 5, NAVY);
    text(ctx, 'FOCUS!', 0, 0, 34, NAVY, null, 0); ctx.restore();
    ctx.save(); ctx.translate(575, 330); ctx.rotate(.05); rrect(ctx, -52, -44, 104, 88, 8); fillStroke(ctx, '#ffd6e0', 5, NAVY);
    line(ctx, -32, -12, 32, -12, 7, 'rgba(29,42,74,.5)'); line(ctx, -32, 14, 18, 14, 7, 'rgba(29,42,74,.5)'); ctx.restore();
  });
  contactShadow(ctx, 540, 1215, 470);
  rrect(ctx, 60, 1212, 960, 46, 14); fillStroke(ctx, '#b07a45', 8, NAVY);
  rrect(ctx, 96, 1258, 70, 120, 10); fillStroke(ctx, '#8a5a33', 6, NAVY);
  rrect(ctx, 914, 1258, 70, 120, 10); fillStroke(ctx, '#8a5a33', 6, NAVY);
  rrect(ctx, 128, 1130, 86, 82, 12); fillStroke(ctx, CORAL, 7, NAVY);
  ctx.beginPath(); ctx.arc(226, 1170, 26, -1.2, 1.2); ctx.lineWidth = 11; ctx.strokeStyle = NAVY; ctx.stroke();
  ctx.save(); ctx.translate(905, 1176); ctx.rotate(-.04); rrect(ctx, -105, -34, 210, 68, 10); fillStroke(ctx, '#fff8ea', 6, NAVY);
  line(ctx, -78, -10, 78, -10, 6, SKY); line(ctx, -78, 14, 48, 14, 6, '#d7e6f2'); ctx.restore();
  ellipse(ctx, 540, 1185, 400, 52); ctx.fillStyle = 'rgba(143,216,255,.30)'; ctx.fill();
}
function buzzPhone(ctx, x, y, s, t, buzz = 1, badge = '!') {
  const jx = buzz ? Math.sin(t * 55) * 4 * buzz : 0, jy = buzz ? Math.cos(t * 47) * 2.5 * buzz : 0;
  if (buzz) for (let i = 0; i < 3; i++) {
    const p = ((t * 1.4 + i / 3) % 1);
    ctx.save(); ctx.globalAlpha = (1 - p) * .6 * buzz;
    ellipse(ctx, x, y, (120 + p * 210) * s, (70 + p * 125) * s);
    ctx.lineWidth = 9 - p * 4; ctx.strokeStyle = SKY; ctx.stroke(); ctx.restore();
  }
  ctx.save(); ctx.translate(x + jx, y + jy); ctx.rotate(-.06 + (buzz ? Math.sin(t * 40) * .012 : 0)); ctx.scale(s, s);
  contactShadow(ctx, 0, 118, 105);
  rrect(ctx, -92, -165, 184, 330, 40); fillStroke(ctx, NAVY, 9, NAVY);
  rrect(ctx, -74, -147, 148, 294, 30); fillStroke(ctx, '#2c3d63', 0);
  circle(ctx, -42, -112, 21); fillStroke(ctx, '#16223d', 6, '#5a6f96'); circle(ctx, -42, -112, 9); ctx.fillStyle = SKY; ctx.fill();
  circle(ctx, 42, -112, 13); fillStroke(ctx, '#16223d', 5, '#5a6f96');
  text(ctx, 'BZZT', 0, 30, 44, 'rgba(255,255,255,.75)', null, 0);
  line(ctx, -44, 96, 44, 96, 9, 'rgba(143,216,255,.7)');
  if (badge) { const bp = 1 + Math.sin(t * 6) * .08; ctx.save(); ctx.translate(92, -165); ctx.scale(bp, bp);
    circle(ctx, 0, 0, 40); fillStroke(ctx, CORAL, 7, '#fff'); text(ctx, badge, 0, 2, 52, '#fff', null, 0); ctx.restore(); }
  ctx.restore();
}
function whoCard(ctx, x, y, s, alpha = 1, label = 'WHO?', col = '#fff') {
  ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-24, 48); ctx.lineTo(-48, 98); ctx.lineTo(26, 52); ctx.closePath(); fillStroke(ctx, col, 7, NAVY);
  rrect(ctx, -150, -58, 300, 114, 50); fillStroke(ctx, col, 8, NAVY);
  text(ctx, label, 0, -14, 52, NAVY, null, 0);
  line(ctx, -92, 26, 92, 26, 9, SKY); line(ctx, -60, 42, 60, 42, 9, '#d7e6f2');
  ctx.restore();
}
function focusBeam(ctx, x1, y1, x2, y2, t, col = SKY, alpha = .8) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.setLineDash([26, 20]); ctx.lineDashOffset = -t * 160;
  line(ctx, x1, y1, x2, y2, 13, col); ctx.restore();
}
function bar(ctx, x, baseY, pct, col, label, k) {
  const HMAX = 465, h = HMAX * pct / 32 * k;
  rrect(ctx, x - 86, baseY - HMAX, 172, HMAX, 18); fillStroke(ctx, '#e9e2d2', 7, NAVY);
  if (h > 4) { rrect(ctx, x - 86, baseY - h, 172, h, 18); fillStroke(ctx, col, 7, NAVY); }
  text(ctx, pct + '%', x, baseY - h - 64, 88, col === SKY ? '#1d7fb8' : col, '#fff', 11);
  text(ctx, label, x, baseY + 54, 36, NAVY, '#fff', 7);
}

// 1 HOOK
SHOTS.push({ start: T[0], end: T[1], tr: 'whip', draw(ctx, lt, t) {
  deskRoom(ctx, t); push(ctx, lt, T[1] - T[0], .07); drift(ctx, t, 3);
  buzzPhone(ctx, 615, 640, 1.05, t, 1, '!');
  drawMilo(ctx, { x: 300, y: G, s: 690, t, face: 'shocked', look: [.85, -.5], hands: [[-.36, -.8], [.36, -.8]] });
  drawBill(ctx, { x: 895, y: G, s: 385, t, face: 'o', look: [-.7, -.55], hands: [[-.36, -.8], [.36, -.8]] });
  hookBanner(ctx, ['NOTIFICATIONS', 'HIJACK ATTENTION'], SKY, lt);
}});
// 2 DEEP IN WORK
SHOTS.push({ start: T[1], end: T[2], tr: 'whip', draw(ctx, lt, t) {
  deskRoom(ctx, t); push(ctx, lt, T[2] - T[1], .045); drift(ctx, t, 4);
  const k = backOut(clamp(inv(.15, .6, lt)));
  ctx.save(); ctx.translate(505, 790); ctx.scale(Math.max(.01, k), Math.max(.01, k));
  rrect(ctx, -210, -190, 420, 285, 20); fillStroke(ctx, NAVY, 8, NAVY);
  rrect(ctx, -186, -166, 372, 237, 12); fillStroke(ctx, '#eaf6ff', 0);
  text(ctx, 'WORK', 0, -105, 54, NAVY, null, 0);
  [-38, 6, 50].forEach((yy, i) => line(ctx, -140, yy, 140 - i * 55, yy, 13, i ? '#c4d8ea' : SKY));
  rrect(ctx, -245, 95, 490, 34, 12); fillStroke(ctx, '#3a4a6b', 6, NAVY);
  ctx.restore();
  focusBeam(ctx, 320, 640, 480, 710, t, SKY, .55);
  buzzPhone(ctx, 745, 845, .6, t, 0, '');
  text(ctx, 'FACE DOWN', 745, 1005, 38, NAVY, '#fff', 6);
  drawMilo(ctx, { x: 255, y: G, s: 640, t, face: 'thinking', look: [.7, -.35], hands: [[-.2, -.5], [.34, -.62]] });
  drawBill(ctx, { x: 925, y: G, s: 365, t, face: 'half', look: [-.7, -.35] });
}});
// 3 ONE BUZZ
SHOTS.push({ start: T[2], end: T[3], tr: 'whip', draw(ctx, lt, t) {
  deskRoom(ctx, t, '#fdeee6'); push(ctx, lt, T[3] - T[2], .06); drift(ctx, t, 3);
  const hit = clamp(inv(.35, .8, lt));
  if (hit > 0 && hit < 1) burst(ctx, 700, 650, 180 + hit * 160, 12, SKY, 4);
  buzzPhone(ctx, 700, 660, .95, t, hit, '!');
  text(ctx, 'BZZT!', 700, 385, 76, CORAL, '#fff', 10);
  focusBeam(ctx, 360, 620, 640, 640, t, CORAL, hit * .9);
  drawMilo(ctx, { x: 295, y: G, s: 675, t, face: hit > .3 ? 'shocked' : 'thinking', look: [.9, -.45], hands: [[-.34, -.82], [.36, -.82]] });
  drawBill(ctx, { x: 920, y: G, s: 380, t, face: hit > .3 ? 'shocked' : 'half', look: [-.75, -.5], hands: [[-.38, -.85], [.38, -.85]] });
}});
// 4 NEVER TOUCH IT
SHOTS.push({ start: T[3], end: T[4], tr: 'whip', draw(ctx, lt, t) {
  deskRoom(ctx, t); push(ctx, lt, T[4] - T[3], .05); drift(ctx, t, 4);
  buzzPhone(ctx, 760, 780, .72, t, .7, '!');
  const walk = easeOut(clamp(inv(.3, 2.2, lt)));
  ctx.save(); ctx.globalAlpha = .9 - walk * .35; ctx.translate(450 + walk * 215, 515 - walk * 45);
  circle(ctx, 0, 0, 78); fillStroke(ctx, SKY, 8, NAVY);
  text(ctx, 'FOCUS', 0, 0, 42, NAVY, null, 0);
  [-1, 1].forEach(sd => { line(ctx, sd * 34, 74, sd * 52, 132 + Math.sin(t * 9 + sd) * 16, 15, NAVY); });
  ctx.restore();
  text(ctx, 'NOT TOUCHED', 705, 985, 38, NAVY, '#fff', 6);
  drawMilo(ctx, { x: 300, y: G, s: 660, t, face: 'confused', look: [.8, -.6], hands: [[-.4, -.92], [.4, -.92]] });
  drawBill(ctx, { x: 925, y: G, s: 375, t, face: 'o', look: [-.7, -.6], hands: [[-.36, -.8], [.36, -.8]] });
}});
// 5 WHO WAS THAT
SHOTS.push({ start: T[4], end: T[5], tr: 'whip', draw(ctx, lt, t) {
  deskRoom(ctx, t, '#e8f4fe'); push(ctx, lt, T[5] - T[4], .05); drift(ctx, t, 4);
  buzzPhone(ctx, 835, 830, .58, t, .45, '?');
  [['WHO?', 285, 395], ['WHY NOW?', 615, 325], ['URGENT?', 775, 535]].forEach(([label, x, y], i) => {
    const k = backOut(clamp(inv(.25 + i * .55, .65 + i * .55, lt))); if (k <= 0) return;
    whoCard(ctx, x, y + Math.sin(t * 3.4 + i * 2) * 10, .8 * k, 1, label, i === 1 ? '#fff3d6' : '#fff');
  });
  questionMarks(ctx, 430, 610, t, 3, NAVY);
  drawMilo(ctx, { x: 360, y: G, s: 665, t, face: 'confused', look: [Math.sin(t * 2.8) * .85, -.7], hands: [[-.26, -.45], [.3, -.78]] });
  drawBill(ctx, { x: 880, y: G, s: 390, t, face: 'half', look: [-.65, -.65] });
}});
// 6 PATTERN INTERRUPT
SHOTS.push({ start: T[5], end: T[6], tr: 'cut', draw(ctx, lt, t) {
  deskRoom(ctx, t, '#fdeee6'); push(ctx, lt, T[6] - T[5], .06); drift(ctx, t, 3);
  const slam = backOut(clamp(inv(.55, 1.0, lt)));
  if (slam > 0 && lt < 1.5) burst(ctx, 540, 500, 330 * slam, 13, CORAL, 6);
  buzzPhone(ctx, 540, 610, .82 + slam * .22, t, 1, '!');
  if (slam > 0) for (let i = 0; i < 6; i++) {
    const a = i / 6 * TAU + .35;
    whoCard(ctx, 540 + Math.cos(a) * 325 * slam, 495 + Math.sin(a) * 225 * slam, .5 * slam, .92, ['WHO?', 'WHY?', 'NOW?', 'URGENT?', 'ME?', '?!'][i]);
  }
  drawMilo(ctx, { x: 240, y: G, s: 630, t, face: slam > .4 ? 'shocked' : 'confused', look: [.75, -.6], hands: [[-.36, -.85], [.36, -.85]] });
  drawBill(ctx, { x: 860, y: G, s: 380, t, face: slam > .4 ? 'shocked' : 'half', look: [-.7, -.6], hands: [[-.38, -.85], [.38, -.85]] });
  const tagK = backOut(clamp(inv(1.15, 1.55, lt)));
  if (tagK > 0) { ctx.save(); ctx.translate(540, 975); ctx.scale(tagK, tagK); ctx.rotate(-.04);
    rrect(ctx, -250, -48, 500, 96, 22); fillStroke(ctx, NAVY, 7, NAVY);
    text(ctx, 'RENT: YOUR FOCUS', 0, 2, 48, '#fff', '#111', 7); ctx.restore(); }
}});
// 7 2015 LAB
SHOTS.push({ start: T[6], end: T[7], tr: 'whip', draw(ctx, lt, t) {
  bgRoom(ctx, '#fdf3df', '#e8d5b5');
  layer(ctx, Math.sin(t * .9) * -7, 0, () => {
    rrect(ctx, 90, 290, 900, 355, 18); fillStroke(ctx, '#2f5d50', 9, '#8a5a33');
    text(ctx, '2015', 285, 405, 96, '#e8f5ee', null, 0);
    text(ctx, 'FOCUS TASK', 665, 405, 64, SKY, null, 0);
    line(ctx, 150, 510, 830, 510, 7, 'rgba(255,255,255,.6)');
    line(ctx, 150, 568, 660, 568, 7, 'rgba(255,255,255,.45)');
    circle(ctx, 895, 560, 52); fillStroke(ctx, '#fff8ea', 7, NAVY);
    line(ctx, 895, 560, 895, 526, 8, NAVY); line(ctx, 895, 560, 920, 574, 7, NAVY);
  });
  push(ctx, lt, T[7] - T[6], .045); drift(ctx, t, 4);
  const cols = ['#f4a7b9', SKY, '#ffd98a', '#b5e3c8'];
  for (let i = 0; i < 12; i++) {
    const x = 155 + (i % 6) * 92, y = 760 + Math.floor(i / 6) * 128;
    const k = backOut(clamp(inv(.25 + i * .07, .55 + i * .07, lt))); if (k <= 0) continue;
    ctx.save(); ctx.translate(x, y + Math.sin(t * 3 + i) * 3); ctx.scale(k, k);
    rrect(ctx, -42, 26, 84, 30, 8); fillStroke(ctx, '#b07a45', 5, NAVY);
    circle(ctx, 0, 0, 31); fillStroke(ctx, cols[i % 4], 5, NAVY);
    [-1, 1].forEach(sd => { circle(ctx, sd * 11, -3, 4.5); ctx.fillStyle = NAVY; ctx.fill(); });
    ctx.beginPath(); ctx.arc(0, 9, 12, .4, Math.PI - .4); ctx.lineWidth = 4; ctx.strokeStyle = NAVY; ctx.lineCap = 'round'; ctx.stroke();
    ctx.restore();
  }
  text(ctx, 'STUDENTS', 385, 695, 46, NAVY, '#fff', 7);
  drawMilo(ctx, { x: 790, y: G, s: 630, t, face: 'thinking', look: [-.7, -.45], hands: [[-.3, -.7], [.26, -.45]] });
  drawBill(ctx, { x: 960, y: G, s: 355, t, face: 'o', look: [-.7, -.45], hands: [[-.36, -.8], [.36, -.8]] });
}});
// 8 CALLS UNANSWERED
SHOTS.push({ start: T[7], end: T[8], tr: 'whip', draw(ctx, lt, t) {
  deskRoom(ctx, t); push(ctx, lt, T[8] - T[7], .05); drift(ctx, t, 4);
  [[330, .85, .2], [600, .95, .75], [845, .8, 1.3]].forEach(([x, s, at], i) => {
    const k = backOut(clamp(inv(at, at + .4, lt))); if (k <= 0) return;
    buzzPhone(ctx, x, 640, s * k, t + i, .9, '!');
  });
  drawMilo(ctx, { x: 235, y: G, s: 610, t, face: 'confused', look: [.8, -.55], hands: [[-.38, -.88], [.38, -.88]] });
  drawBill(ctx, { x: 905, y: G, s: 375, t, face: 'o', look: [-.7, -.55], hands: [[-.36, -.8], [.36, -.8]] });
  const tagK = backOut(clamp(inv(1.5, 1.9, lt)));
  if (tagK > 0) { ctx.save(); ctx.translate(525, 965); ctx.scale(tagK, tagK); ctx.rotate(-.03);
    rrect(ctx, -255, -48, 510, 96, 22); fillStroke(ctx, CORAL, 7, NAVY);
    text(ctx, 'NOBODY ANSWERED', 0, 2, 48, '#fff', '#111', 7); ctx.restore(); }
}});
// 9 ERRORS +28% — stamp
SHOTS.push({ start: T[8], end: T[9], tr: 'whip', draw(ctx, lt, t) {
  deskRoom(ctx, t, '#e8f4fe'); push(ctx, lt, T[9] - T[8], .05); drift(ctx, t, 4);
  buzzPhone(ctx, 300, 560, .66, t, .8, '!');
  text(ctx, 'ROUND 2', 300, 800, 46, '#1d7fb8', '#fff', 8);
  bar(ctx, 625, 1010, 28, CORAL, 'ERRORS UP', easeOut(clamp(inv(.3, 1.5, lt))));
  const stampK = clamp(inv(1.55, 2.55, lt));
  drawMilo(ctx, { x: 300, y: G, s: 625, t, face: stampK > .4 ? 'shocked' : 'thinking', look: [.8, -.55], hands: [[-.26, -.45], [.32, -.82]] });
  drawBill(ctx, { x: 915, y: G, s: 390, t, face: 'smug', look: [-.6, -.6], squash: stampK > .4 && stampK < .75 ? -.07 : 0, hands: [[-.3, -.55], [.4, -.92]] });
  stampBeat(ctx, 860, 545, stampK, SKY, .52);
}});
// 10 TWIST (silence before in cues): no alerts only +7%
SHOTS.push({ start: T[9], end: T[10], tr: 'cut', draw(ctx, lt, t) {
  deskRoom(ctx, t); push(ctx, lt, T[10] - T[9], .055); drift(ctx, t, 3);
  bar(ctx, 490, 1010, 28, '#c9bfa5', 'WITH CALLS', easeOut(clamp(inv(.15, .9, lt))));
  bar(ctx, 785, 1010, 7, TEAL, 'NO ALERTS', easeOut(clamp(inv(.8, 1.7, lt))));
  const ak = backOut(clamp(inv(1.7, 2.15, lt)));
  if (ak > 0) { ctx.save(); ctx.translate(640, 560); ctx.scale(ak, ak); ctx.rotate(.5);
    path(ctx, [[-95, -26], [45, -26], [45, -62], [120, 0], [45, 62], [45, 26], [-95, 26]]); fillStroke(ctx, TEAL, 7, NAVY); ctx.restore(); }
  buzzPhone(ctx, 205, 520, .5, t, 0, '');
  ctx.save(); ctx.translate(205, 520); ctx.rotate(-.7); rrect(ctx, -105, -24, 210, 48, 20); fillStroke(ctx, CORAL, 6, NAVY);
  text(ctx, 'MUTED', 0, 2, 36, '#fff', null, 0); ctx.restore();
  drawMilo(ctx, { x: 225, y: G, s: 600, t, face: lt > 1.2 ? 'shocked' : 'thinking', look: [.85, -.5], hands: [[-.3, -.7], [.36, -.85]] });
  drawBill(ctx, { x: 930, y: G, s: 375, t, face: 'smug', look: [-.65, -.55], hands: [[-.38, -.88], [.38, -.88]] });
}});
// 11 FIX: silence + drawer
SHOTS.push({ start: T[10], end: T[11], tr: 'whip', draw(ctx, lt, t) {
  deskRoom(ctx, t, '#e8f4fe'); push(ctx, lt, T[11] - T[10], .05); drift(ctx, t, 4);
  const slide = ease(inv(.5, 2.0, lt));
  buzzPhone(ctx, 330 + slide * 260, 600 + slide * 210, .68 - slide * .12, t, 1 - slide, slide > .6 ? '' : '!');
  rrect(ctx, 520, 800, 400, 215, 20); fillStroke(ctx, '#8a5a33', 8, NAVY);
  rrect(ctx, 545, 825, 350, 165, 14); fillStroke(ctx, '#6e4525', 6, NAVY);
  if (slide > .75) { rrect(ctx, 545, 800, 350, 190, 14); fillStroke(ctx, '#a06a3a', 7, NAVY);
    rrect(ctx, 650, 875, 140, 26, 13); fillStroke(ctx, MUSTARD, 6, NAVY); }
  text(ctx, 'OUT OF SIGHT', 640, 722, 48, TEAL, '#fff', 8);
  const mk = backOut(clamp(inv(.25, .65, lt)));
  if (mk > 0) { ctx.save(); ctx.translate(300, 360); ctx.scale(mk, mk); circle(ctx, 0, 0, 82); fillStroke(ctx, NAVY, 8, NAVY);
    text(ctx, 'MUTE', 0, 4, 48, '#fff', null, 0);
    line(ctx, -58, 58, 58, -58, 14, CORAL); ctx.restore(); }
  drawMilo(ctx, { x: 300, y: G, s: 645, t, face: lt > 1.6 ? 'delighted' : 'thinking', look: [.7, -.4], thumb: lt > 1.6, hands: [[-.26, -.45], [.36, -.8]] });
  drawBill(ctx, { x: 945, y: G, s: 375, t, face: 'happy', look: [-.65, -.5], hands: [[-.38, -.88], [.38, -.88]] });
}});
// 12 LOOP
SHOTS.push({ start: T[11], end: T[12], tr: 'whip', draw(ctx, lt, t) {
  deskRoom(ctx, t); push(ctx, lt, T[12] - T[11], .06); drift(ctx, t, 3);
  buzzPhone(ctx, 615, 640, 1.0, t, Math.max(0, .55 - lt * .3), lt > 1.4 ? '' : '!');
  if (lt > 1.4) { ctx.save(); ctx.translate(615, 640); ctx.rotate(-.7); rrect(ctx, -150, -34, 300, 68, 24); fillStroke(ctx, TEAL, 7, NAVY);
    text(ctx, 'SILENCED', 0, 2, 44, '#fff', null, 0); ctx.restore(); }
  if (lt > 2.1) confetti(ctx, lt - 2.1, 20);
  drawMilo(ctx, { x: 300, y: G, s: 690, t, face: lt > 1.2 ? 'delighted' : 'grin', look: [.5, -.5], thumb: lt > 1.2, hands: [[-.26, -.42], [.34, -.84]] });
  const stampK = clamp(inv(2.1, 3.0, lt));
  drawBill(ctx, { x: 895, y: G, s: 390, t, face: 'happy', look: [-.6, -.55], squash: stampK > .4 && stampK < .75 ? -.07 : 0, hands: [[-.38, -.9], [.38, -.9]] });
  stampBeat(ctx, 595, 985, stampK, SKY, .66);
}});
