// EP10 Your brain trusts repetition (illusory truth effect) — Quality Bible. Brain sky #8fd8ff.
// Echo/repeat motif: the SAME claim bubble copies itself; copies pile up, truth does not.
window.KEYWORDS = new Set(['repetition','phone','truer','familiar','evidence','illusory','truth','353','326','259','293','receipt']);
window.KW_COLOR = '#8fd8ff';
const SHOTS = [];
const G = 1120, SKY = '#8fd8ff';
// shot boundaries = VO line starts (Kokoro am_michael 1.12, aligned); last = VO end
const T = [0, 1.86, 5.07, 8.07, 11.03, 14.23, 18.02, 20.88, 23.17, 26.31, 29.93, 33.48, 37.07];
const push = (ctx, lt, dur, amt = .05) => { const k = 1 + amt * easeOut(clamp(lt / dur)); ctx.translate(540, 860); ctx.scale(k, k); ctx.translate(-540, -860); };
const drift = (ctx, t, a = 6) => ctx.translate(Math.sin(t * .9) * a, Math.cos(t * .7) * a * .6);

function room(ctx, t, wall = '#fdf3df') {
  bgRoom(ctx, wall, '#f3d9ae');
  layer(ctx, Math.sin(t * .9) * -7, 0, () => {
    rrect(ctx, 78, 300, 250, 330, 16); fillStroke(ctx, '#cdeffd', 8, NAVY);
    for (let i = 0; i < 5; i++) line(ctx, 92, 352 + i * 56, 314, 352 + i * 56, 7, 'rgba(29,42,74,.35)');
    line(ctx, 203, 300, 203, 630, 8, NAVY);
    picture(ctx, 812, 300, 170, 210, TEAL);
    rrect(ctx, 770, 600, 250, 22, 8); fillStroke(ctx, '#b07a45', 6, NAVY);
    [[800, CORAL], [838, TEAL], [876, MUSTARD]].forEach(([x, c]) => { rrect(ctx, x, 512, 32, 88, 6); fillStroke(ctx, c, 5, NAVY); });
    rrect(ctx, 950, 548, 52, 52, 8); fillStroke(ctx, CORAL, 5, NAVY);
    [[962, 500], [986, 478], [1002, 512]].forEach(([x, y]) => { ellipse(ctx, x, y, 17, 30, (x - 982) * .012); fillStroke(ctx, '#3d9970', 5, NAVY); });
  });
  // foreground couch arms (sides only, caption band stays clear)
  [[-30, 1], [1110, -1]].forEach(([x, s]) => {
    contactShadow(ctx, x + s * -60, 1265, 120);
    rrect(ctx, Math.min(x, x - s * 190), 1085, 190, 200, 42); fillStroke(ctx, TEAL, 8, NAVY);
    rrect(ctx, Math.min(x, x - s * 190) + 22, 1112, 146, 60, 26); fillStroke(ctx, '#1aa7b4', 5, NAVY);
  });
  ellipse(ctx, 540, 1185, 400, 52); ctx.fillStyle = 'rgba(143,216,255,.35)'; ctx.fill();
  ellipse(ctx, 540, 1185, 400, 52); ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(29,42,74,.35)'; ctx.stroke();
}
// the claim bubble — identical every time it repeats (that is the point)
function claim(ctx, x, y, s, alpha = 1, label = 'SAME CLAIM', col = '#fff') {
  ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-28, 52); ctx.lineTo(-52, 104); ctx.lineTo(28, 56); ctx.closePath(); fillStroke(ctx, col, 7, NAVY);
  rrect(ctx, -168, -62, 336, 122, 52); fillStroke(ctx, col, 8, NAVY);
  text(ctx, label, 0, -16, 47, NAVY, null, 0);
  line(ctx, -105, 26, 105, 26, 9, SKY); line(ctx, -72, 44, 72, 44, 9, '#d7e6f2');
  ctx.restore();
}
function echoRings(ctx, x, y, t, n = 3, col = SKY, maxR = 300) {
  for (let i = 0; i < n; i++) {
    const p = ((t * .55 + i / n) % 1);
    ctx.save(); ctx.globalAlpha = (1 - p) * .55;
    ellipse(ctx, x, y, 90 + p * maxR, (90 + p * maxR) * .62);
    ctx.lineWidth = 10 - p * 5; ctx.strokeStyle = col; ctx.stroke(); ctx.restore();
  }
}
function ghostClaims(ctx, x, y, t, n, s = .62) {
  for (let i = n; i >= 1; i--)
    claim(ctx, x - i * 74, y - i * 58 + Math.sin(t * 3 + i) * 7, s * (1 - i * .07), .30 - i * .045);
}
function gauge(ctx, x, baseY, val, col, label, k, ghostVal = 0) {
  const H6 = 470, h = H6 * val / 6 * k;
  rrect(ctx, x - 78, baseY - H6, 156, H6, 18); fillStroke(ctx, '#e9e2d2', 7, NAVY);
  if (ghostVal) { const gh = H6 * ghostVal / 6; ctx.save(); ctx.globalAlpha = .35; rrect(ctx, x - 78, baseY - gh, 156, gh, 18); fillStroke(ctx, '#9a927f', 0); ctx.restore(); }
  if (h > 4) { rrect(ctx, x - 78, baseY - h, 156, h, 18); fillStroke(ctx, col, 7, NAVY); }
  text(ctx, val.toFixed(2), x, baseY - h - 62, 82, col === SKY ? '#1d7fb8' : col, '#fff', 11);
  text(ctx, label, x, baseY + 52, 42, NAVY, '#fff', 7);
  text(ctx, '/ 6', x + 118, baseY - H6 + 6, 40, '#8a7f68', '#fff', 6);
}

// 1 HOOK: echo copies already swarming Milo + banner
SHOTS.push({ start: T[0], end: T[1], tr: 'whip', draw(ctx, lt, t) {
  room(ctx, t); push(ctx, lt, T[1] - T[0], .07); drift(ctx, t, 3);
  echoRings(ctx, 610, 540, t, 3, SKY, 300);
  ghostClaims(ctx, 610, 455, t, 3, .66);
  claim(ctx, 610, 455 + Math.sin(t * 4) * 8, .78 + Math.sin(t * 6) * .03);
  drawMilo(ctx, { x: 320, y: G, s: 690, t, face: 'shocked', look: [0, -.85], squash: lt < .3 ? Math.sin(lt / .3 * Math.PI) * .05 : 0, hands: [[-.36, -.8], [.36, -.8]] });
  drawBill(ctx, { x: 885, y: G, s: 390, t, face: 'o', look: [-.7, -.6], hands: [[-.36, -.8], [.36, -.8]] });
  hookBanner(ctx, ['YOUR BRAIN TRUSTS', 'REPETITION'], SKY, lt);
}});
// 2 PHONE / TV / COWORKER: same bubble, three sources
SHOTS.push({ start: T[1], end: T[2], tr: 'whip', draw(ctx, lt, t) {
  room(ctx, t); push(ctx, lt, T[2] - T[1], .045); drift(ctx, t, 4);
  const panels = [
    { x: 205, label: 'PHONE', at: .25 }, { x: 540, label: 'TV', at: 1.25 }, { x: 875, label: 'COWORKER', at: 2.25 }];
  panels.forEach((p, i) => {
    const k = backOut(clamp(inv(p.at, p.at + .4, lt))); if (k <= 0) return;
    ctx.save(); ctx.translate(p.x, 520); ctx.scale(k, k); ctx.translate(-p.x, -520);
    rrect(ctx, p.x - 155, 300, 310, 385, 24); fillStroke(ctx, ['#eaf6ff', '#fff3d6', '#ffe9e4'][i], 8, NAVY);
    if (i === 0) drawPhone(ctx, p.x, 590, 150, 270, Math.sin(t * 3) * .03);
    if (i === 1) { rrect(ctx, p.x - 118, 500, 236, 150, 14); fillStroke(ctx, NAVY, 7, NAVY); rrect(ctx, p.x - 100, 516, 200, 118, 10); fillStroke(ctx, SKY, 0); line(ctx, p.x - 40, 650, p.x - 70, 705, 10, NAVY); line(ctx, p.x + 40, 650, p.x + 70, 705, 10, NAVY); }
    if (i === 2) { circle(ctx, p.x, 560, 78); fillStroke(ctx, '#f6c177', 7, NAVY); ctx.fillStyle = '#3a2a1a'; ctx.beginPath(); ctx.arc(p.x, 532, 78, Math.PI * 1.05, Math.PI * 1.95); ctx.fill(); [-1, 1].forEach(sd => { circle(ctx, p.x + sd * 30, 562, 8); ctx.fillStyle = NAVY; ctx.fill(); }); ctx.beginPath(); ctx.arc(p.x, 592, 30, .4, Math.PI - .4); ctx.lineWidth = 7; ctx.strokeStyle = NAVY; ctx.lineCap = 'round'; ctx.stroke(); rrect(ctx, p.x - 80, 638, 160, 78, 30); fillStroke(ctx, TEAL, 6, NAVY); }
    claim(ctx, p.x, 398 + Math.sin(t * 4 + i * 2) * 6, .52);
    text(ctx, p.label, p.x, 652, 40, NAVY, '#fff', 6);
    ctx.restore();
  });
  drawMilo(ctx, { x: 410, y: G, s: 565, t, face: 'thinking', look: [Math.sin(t * 2.6) * .85, -.7], hands: [[-.26, -.45], [.3, -.7]] });
  drawBill(ctx, { x: 830, y: G, s: 390, t, face: 'half', look: [-.6, -.7] });
}});
// 3 NOTHING PROVEN, feels truer: empty evidence box, bubble inflates
SHOTS.push({ start: T[2], end: T[3], tr: 'whip', draw(ctx, lt, t) {
  room(ctx, t); push(ctx, lt, T[3] - T[2], .05); drift(ctx, t, 4);
  contactShadow(ctx, 265, 1010, 150);
  rrect(ctx, 130, 800, 270, 200, 16); fillStroke(ctx, '#e9e2d2', 8, NAVY);
  rrect(ctx, 112, 762, 306, 52, 14); fillStroke(ctx, '#c9bfa5', 7, NAVY);
  text(ctx, 'EVIDENCE', 265, 902, 44, '#8a7f68', null, 0);
  text(ctx, 'EMPTY', 265, 952, 40, CORAL, '#fff', 6);
  const pop = backOut(clamp(inv(.7, 1.1, lt)));
  if (pop > 0) { ctx.save(); ctx.translate(265, 690); ctx.scale(pop, pop); circle(ctx, 0, 0, 62); fillStroke(ctx, 'rgba(205,239,253,.5)', 13, NAVY); line(ctx, 46, 46, 108, 108, 22, NAVY); text(ctx, '?', 0, 2, 76, NAVY, '#fff', 8); ctx.restore(); }
  const grow = .62 + easeOut(clamp(inv(.4, 2.4, lt))) * .34;
  echoRings(ctx, 765, 455, t, 3, SKY, 240);
  ghostClaims(ctx, 765, 440, t, 2, grow * .8);
  claim(ctx, 765, 440 + Math.sin(t * 4) * 7, grow);
  drawMilo(ctx, { x: 500, y: G, s: 660, t, face: lt > 1.4 ? 'smug' : 'thinking', look: [.75, -.65], hands: [[-.26, -.45], [.32, -.8]] });
  drawBill(ctx, { x: 895, y: G, s: 390, t, face: 'half', look: [-.6, -.6] });
}});
// 4 FAMILIAR DRESSES AS EVIDENCE + pattern interrupt (echo slam ~8.8s abs)
SHOTS.push({ start: T[3], end: T[4], tr: 'cut', draw(ctx, lt, t) {
  room(ctx, t); push(ctx, lt, T[4] - T[3], .055); drift(ctx, t, 4);
  const slamAt = Math.max(.55, 8.8 - T[3]);
  const slam = backOut(clamp(inv(slamAt, slamAt + .45, lt)));
  if (slam > 0 && lt < slamAt + .8) burst(ctx, 540, 445, 300 * slam * (1 - clamp(inv(slamAt + .3, slamAt + .8, lt)) * .5), 12, SKY, 4);
  ghostClaims(ctx, 540, 445, t, 3, .8);
  const bob = Math.sin(t * 4) * 8;
  claim(ctx, 540, 445 + bob, .95 + slam * .08);
  ctx.save(); ctx.translate(540, 445 + bob);
  path(ctx, [[-26, 58], [26, 58], [14, 150], [0, 178], [-14, 150]]); fillStroke(ctx, CORAL, 6, NAVY);
  rrect(ctx, -30, 44, 60, 34, 10); fillStroke(ctx, '#d94a38', 6, NAVY);
  circle(ctx, 128, 96, 34); fillStroke(ctx, '#ffd23a', 6, NAVY); star5(ctx, 128, 96, 20, t * .6, '#fff3b0');
  ctx.restore();
  const tagK = backOut(clamp(inv(.5, .9, lt)));
  if (tagK > 0) { ctx.save(); ctx.translate(540, 735); ctx.scale(tagK, tagK); ctx.rotate(-.05); rrect(ctx, -190, -46, 380, 92, 20); fillStroke(ctx, NAVY, 7, NAVY); text(ctx, 'EVIDENCE?', 0, 2, 58, '#fff', '#111', 8); ctx.restore(); }
  if (slam > 0) for (let i = 0; i < 5; i++) { const a = i / 5 * TAU + .4; claim(ctx, 540 + Math.cos(a) * 360 * slam, 445 + Math.sin(a) * 235 * slam, .4 * slam, .85); }
  drawMilo(ctx, { x: 265, y: G, s: 640, t, face: slam > .4 ? 'shocked' : 'smug', look: [.7, -.7], squash: lt > slamAt && lt < slamAt + .4 ? -Math.sin((lt - slamAt) / .4 * Math.PI) * .05 : 0, hands: [[-.3, -.6], [.34, -.85]] });
  drawBill(ctx, { x: 835, y: G, s: 385, t, face: slam > .4 ? 'shocked' : 'half', look: [-.65, -.65], hands: [[-.38, -.85], [.38, -.85]] });
}});
// 5 NAME IT: Bill's board
SHOTS.push({ start: T[4], end: T[5], tr: 'whip', draw(ctx, lt, t) {
  room(ctx, t, '#e8f4fe'); push(ctx, lt, T[5] - T[4], .045); drift(ctx, t, 3);
  const k = backOut(clamp(inv(.2, .7, lt)));
  ctx.save(); ctx.translate(540, 520); ctx.scale(Math.max(.01, k), Math.max(.01, k)); ctx.translate(-540, -520);
  rrect(ctx, 140, 285, 800, 365, 26); fillStroke(ctx, NAVY, 9, NAVY);
  rrect(ctx, 140, 285, 800, 34, 16); ctx.fillStyle = SKY; ctx.fill();
  text(ctx, 'ILLUSORY', 590, 405, 92, '#fff', '#111', 10);
  text(ctx, 'TRUTH EFFECT', 590, 512, 92, SKY, '#111', 10);
  line(ctx, 300, 600, 780, 600, 8, 'rgba(255,255,255,.5)');
  ctx.restore();
  echoRings(ctx, 540, 520, t, 2, SKY, 420);
  claim(ctx, 235, 810 + Math.sin(t * 4) * 7, .55); claim(ctx, 845, 810 + Math.cos(t * 4) * 7, .55);
  drawMilo(ctx, { x: 285, y: G, s: 610, t, face: 'thinking', look: [.4, -.75], hands: [[-.26, -.45], [.3, -.75]] });
  drawBill(ctx, { x: 760, y: G, s: 410, t, face: 'smug', look: [-.5, -.7], hands: [[-.4, -.9], [.4, -.9]] });
}});
// 6 2015 LAB: forty students
SHOTS.push({ start: T[5], end: T[6], tr: 'whip', draw(ctx, lt, t) {
  bgRoom(ctx, '#fdf3df', '#e8d5b5');
  layer(ctx, Math.sin(t * .9) * -7, 0, () => {
    rrect(ctx, 90, 300, 900, 360, 18); fillStroke(ctx, '#2f5d50', 9, '#8a5a33');
    ctx.save(); ctx.globalAlpha = .9; text(ctx, '2015', 300, 415, 96, '#e8f5ee', null, 0);
    line(ctx, 150, 515, 560, 515, 7, 'rgba(255,255,255,.6)'); line(ctx, 150, 572, 470, 572, 7, 'rgba(255,255,255,.45)'); ctx.restore();
    circle(ctx, 880, 410, 70); fillStroke(ctx, '#fff8ea', 8, NAVY);
    line(ctx, 880, 410, 880, 364, 9, NAVY); line(ctx, 880, 410, 914, 428, 8, NAVY);
  });
  push(ctx, lt, T[6] - T[5], .045); drift(ctx, t, 4);
  const cols = ['#f4a7b9', SKY, '#ffd98a', '#b5e3c8'];
  for (let i = 0; i < 40; i++) {
    const x = 150 + (i % 8) * 68, y = 745 + Math.floor(i / 8) * 66;
    const k = backOut(clamp(inv(.3 + i * .035, .6 + i * .035, lt))); if (k <= 0) continue;
    ctx.save(); ctx.translate(x, y + Math.sin(t * 3 + i) * 3); ctx.scale(k, k);
    circle(ctx, 0, 0, 27); fillStroke(ctx, cols[i % 4], 5, NAVY);
    [-1, 1].forEach(sd => { circle(ctx, sd * 10, -3, 4); ctx.fillStyle = NAVY; ctx.fill(); });
    ctx.beginPath(); ctx.arc(0, 8, 11, .4, Math.PI - .4); ctx.lineWidth = 4; ctx.strokeStyle = NAVY; ctx.lineCap = 'round'; ctx.stroke();
    ctx.restore();
  }
  text(ctx, '40 STUDENTS', 388, 700, 46, NAVY, '#fff', 7);
  drawMilo(ctx, { x: 770, y: G, s: 640, t, face: 'thinking', look: [-.7, -.4], hands: [[-.3, -.7], [.26, -.45]] });
  drawBill(ctx, { x: 955, y: G, s: 360, t, face: 'o', look: [-.7, -.4], hands: [[-.36, -.8], [.36, -.8]] });
}});
// 7 REPEATED 3.53 — stamp at the figure
SHOTS.push({ start: T[6], end: T[7], tr: 'whip', draw(ctx, lt, t) {
  room(ctx, t); push(ctx, lt, T[7] - T[6], .05); drift(ctx, t, 4);
  ghostClaims(ctx, 300, 425, t, 3, .6);
  claim(ctx, 300, 425 + Math.sin(t * 4) * 7, .72);
  text(ctx, 'REPEATED', 300, 605, 48, '#1d7fb8', '#fff', 8);
  gauge(ctx, 640, 1000, 3.53, SKY, 'REPEATED', easeOut(clamp(inv(.3, 1.5, lt))));
  const stampK = clamp(inv(1.5, 2.5, lt));
  drawMilo(ctx, { x: 300, y: G, s: 625, t, face: stampK > .4 ? 'shocked' : 'thinking', look: [.8, -.55], hands: [[-.26, -.45], [.3, -.8]] });
  drawBill(ctx, { x: 900, y: G, s: 395, t, face: 'smug', look: [-.6, -.6], squash: stampK > .4 && stampK < .75 ? -.07 : 0, hands: [[-.3, -.55], [.4, -.92]] });
  stampBeat(ctx, 885, 600, stampK, SKY, .55);
}});
// 8 BRAND NEW 3.26 vs ghost 3.53
SHOTS.push({ start: T[7], end: T[8], tr: 'cut', draw(ctx, lt, t) {
  room(ctx, t); push(ctx, lt, T[8] - T[7], .05); drift(ctx, t, 4);
  claim(ctx, 300, 425 + Math.sin(t * 4) * 7, .72, 1, 'NEW CLAIM', '#fff8ea');
  text(ctx, 'BRAND NEW', 345, 622, 48, '#8a7f68', '#fff', 8);
  gauge(ctx, 640, 1000, 3.26, '#c9bfa5', 'NEW', easeOut(clamp(inv(.3, 1.5, lt))), 3.53);
  text(ctx, 'was 3.53', 640, 1000 - 470 * 3.53 / 6 - 128, 46, '#9a927f', '#fff', 8);
  drawMilo(ctx, { x: 300, y: G, s: 625, t, face: 'thinking', look: [.8, -.55], hands: [[-.26, -.45], [.3, -.75]] });
  drawBill(ctx, { x: 900, y: G, s: 395, t, face: 'half', look: [-.6, -.6] });
}});
// 9 TWIST: contradicting known facts still climbed (silence beat before, in cues)
SHOTS.push({ start: T[8], end: T[9], tr: 'whip', draw(ctx, lt, t) {
  room(ctx, t, '#fdeee6'); push(ctx, lt, T[9] - T[8], .06); drift(ctx, t, 3);
  const pushK = easeOut(clamp(inv(.6, 2.0, lt)));
  ctx.save(); ctx.translate(320 - pushK * 40, 445); ctx.rotate(-.06 - pushK * .1);
  rrect(ctx, -185, -120, 370, 240, 22); fillStroke(ctx, '#e6f7ee', 8, NAVY);
  text(ctx, 'KNOWN', 0, -52, 58, TEAL, '#fff', 7); text(ctx, 'FACT', 0, 18, 58, TEAL, '#fff', 7);
  circle(ctx, 0, 82, 26); ctx.lineWidth = 8; ctx.strokeStyle = TEAL; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-13, 82); ctx.lineTo(-3, 93); ctx.lineTo(15, 70); ctx.lineWidth = 9; ctx.strokeStyle = TEAL; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.restore();
  ghostClaims(ctx, 770, 435, t, 3, .68);
  claim(ctx, 770 - pushK * 90, 435 + Math.sin(t * 5) * 7, .8 + pushK * .12, 1, 'SAME CLAIM', '#ffe9e4');
  if (lt > .6 && lt < 1.3) burst(ctx, 585, 470, 150 * (1 - (lt - .6) / .7) + 50, 11, CORAL, 6);
  drawMilo(ctx, { x: 340, y: G, s: 645, t, face: lt > .7 ? 'shocked' : 'smug', look: [.8, -.6], squash: lt > .7 && lt < 1.1 ? -Math.sin((lt - .7) / .4 * Math.PI) * .05 : 0, hands: [[-.34, -.85], [.34, -.85]] });
  drawBill(ctx, { x: 875, y: G, s: 395, t, face: 'shocked', look: [-.65, -.6], hands: [[-.38, -.85], [.38, -.85]] });
}});
// 10 ROSE 2.59 -> 2.93
SHOTS.push({ start: T[9], end: T[10], tr: 'whip', draw(ctx, lt, t) {
  room(ctx, t); push(ctx, lt, T[10] - T[9], .05); drift(ctx, t, 4);
  gauge(ctx, 475, 1000, 2.59, '#c9bfa5', 'BEFORE', easeOut(clamp(inv(.2, 1.2, lt))));
  gauge(ctx, 765, 1000, 2.93, CORAL, 'REPEATED', easeOut(clamp(inv(1.1, 2.3, lt))));
  const ak = backOut(clamp(inv(1.8, 2.3, lt)));
  if (ak > 0) { ctx.save(); ctx.translate(595, 615); ctx.scale(ak, ak); ctx.rotate(-.35);
    path(ctx, [[-95, -26], [45, -26], [45, -62], [120, 0], [45, 62], [45, 26], [-95, 26]]); fillStroke(ctx, CORAL, 7, NAVY); ctx.restore(); }
  drawMilo(ctx, { x: 205, y: G, s: 580, t, face: 'shocked', look: [.8, -.6], hands: [[-.3, -.7], [.34, -.85]] });
  drawBill(ctx, { x: 925, y: G, s: 380, t, face: 'smug', look: [-.6, -.6], hands: [[-.38, -.88], [.38, -.88]] });
}});
// 11 FIX: where did I first hear this? rewind to the source
SHOTS.push({ start: T[10], end: T[11], tr: 'whip', draw(ctx, lt, t) {
  room(ctx, t, '#e8f4fe'); push(ctx, lt, T[11] - T[10], .05); drift(ctx, t, 4);
  for (let i = 3; i >= 1; i--) claim(ctx, 300 + i * 185, 425 - i * 26 + Math.sin(t * 3 + i) * 6, .58 - i * .05, .55 - i * .12);
  const rk = backOut(clamp(inv(.4, .9, lt)));
  if (rk > 0) { ctx.save(); ctx.translate(215, 520); ctx.scale(rk, rk);
    drawPhone(ctx, 0, 30, 170, 300, -.05); claim(ctx, 0, -95, .5);
    text(ctx, 'FIRST?', 0, 225, 48, '#1d7fb8', '#fff', 8); ctx.restore(); }
  const ak = clamp(inv(.8, 1.6, lt));
  if (ak > 0) { ctx.save(); ctx.globalAlpha = ak; ctx.translate(610, 700); ctx.rotate(Math.PI);
    path(ctx, [[-80, -22], [35, -22], [35, -54], [105, 0], [35, 54], [35, 22], [-80, 22]]); fillStroke(ctx, TEAL, 7, NAVY); ctx.restore(); }
  questionMarks(ctx, 760, 400, t, 3, NAVY);
  drawMilo(ctx, { x: 640, y: G, s: 650, t, face: 'thinking', look: [-.8, -.55], hands: [[-.34, -.8], [.26, -.45]] });
  drawBill(ctx, { x: 905, y: G, s: 395, t, face: 'smug', look: [-.65, -.55], hands: [[-.38, -.88], [.38, -.88]] });
}});
// 12 LOOP: hook framing, echoes collapse to one, Bill stamps
SHOTS.push({ start: T[11], end: T[12], tr: 'whip', draw(ctx, lt, t) {
  room(ctx, t); push(ctx, lt, T[12] - T[11], .06); drift(ctx, t, 3);
  const collapse = ease(inv(.8, 2.4, lt));
  echoRings(ctx, 610, 540, t, 3, SKY, 300 * (1 - collapse * .55));
  if (collapse < 1) ghostClaims(ctx, 610, 455, t, 3, .66 * (1 - collapse * .6));
  claim(ctx, 610, 455 + Math.sin(t * 4) * 8, .78 - collapse * .18);
  if (lt > 2.2) confetti(ctx, lt - 2.2, 10);
  drawMilo(ctx, { x: 320, y: G, s: 690, t, face: lt > 1.2 ? 'delighted' : 'grin', look: [.45, -.6], thumb: lt > 1.2, hands: [[-.26, -.42], [.34, -.84]] });
  const stampK = clamp(inv(2.2, 3.1, lt));
  drawBill(ctx, { x: 885, y: G, s: 390, t, face: 'happy', look: [-.6, -.55], squash: stampK > .4 && stampK < .75 ? -.07 : 0, hands: [[-.38, -.9], [.38, -.9]] });
  stampBeat(ctx, 640, 960, stampK, SKY, .76);
}});
