// EP15 Small prices feel invisible (Money Leaks) — Quality Bible. Money green #35d07f.
// Set: US corner cafe / convenience counter (distinct from EP08 apartment).
window.KEYWORDS = new Set(['small','prices','invisible','$4.99','coffee','99¢','gum','$2.99','snack','digit','cheap','checkout','$8.97','left','effect','1¢','15-25¢','round','receipt','penny']);
window.KW_COLOR = '#35d07f';
const SHOTS = [];
const G = 1120, GREEN = '#35d07f';
// shot boundaries = VO line starts (retimed to align output)
const T = [0, 2.0, 4.96, 7.84, 10.56, 12.96, 15.76, 18.32, 21.36, 24.16, 30.24, 33.04, 36.77];
const push = (ctx, lt, dur, amt = .05) => { const k = 1 + amt * easeOut(clamp(lt / dur)); ctx.translate(540, 860); ctx.scale(k, k); ctx.translate(-540, -860); };
const drift = (ctx, t, a = 6) => ctx.translate(Math.sin(t * .9) * a, Math.cos(t * .7) * a * .6);

// ---- cafe counter set: menu board, snack shelves, window, lamps, counter ----
function cafe(ctx, t, dark = 0) {
  bgRoom(ctx, dark ? '#4a4a63' : '#eaf6f0', dark ? '#6b5a48' : '#e8cfa5');
  layer(ctx, Math.sin(t * .9) * -7, 0, () => {
    // street window (left) with awning stripes
    rrect(ctx, 55, 320, 255, 340, 16); fillStroke(ctx, dark ? '#8fb8d8' : '#bfe8ff', 8, NAVY);
    for (let i = 0; i < 5; i++) { ctx.fillStyle = i % 2 ? '#fff8ea' : GREEN; ctx.fillRect(55 + i * 51, 320, 51, 42); }
    line(ctx, 55, 362, 310, 362, 7, NAVY);
    circle(ctx, 240, 445, 34); fillStroke(ctx, '#ffe14d', 5, NAVY);
    rrect(ctx, 85, 545, 80, 115, 8); fillStroke(ctx, '#9fc6d8', 5, NAVY);
    rrect(ctx, 185, 575, 95, 85, 8); fillStroke(ctx, '#c9d8e8', 5, NAVY);
    // menu board (right) — rewatch gag: tiny 99c gum doodle in corner
    rrect(ctx, 735, 300, 300, 245, 14); fillStroke(ctx, NAVY, 7, NAVY);
    text(ctx, 'MENU', 885, 352, 48, '#ffe14d', null, 0);
    text(ctx, 'COFFEE $4.99', 885, 422, 40, '#fff', null, 0);
    text(ctx, 'SNACK  $2.99', 885, 482, 40, '#fff', null, 0);
    gumPack(ctx, 778, 512, .34, -.2);
    // hanging lamps
    [420, 650].forEach((x, i) => {
      line(ctx, x, 205, x, 285, 7, NAVY);
      ctx.beginPath(); ctx.moveTo(x - 52, 340); ctx.lineTo(x, 278); ctx.lineTo(x + 52, 340); ctx.closePath();
      fillStroke(ctx, MUSTARD, 6, NAVY);
      circle(ctx, x, 352, 15 + Math.sin(t * 3 + i) * 2); fillStroke(ctx, '#ffe14d', 4, NAVY);
    });
    // snack shelf (mid-right)
    line(ctx, 700, 640, 1040, 640, 10, '#8a5a33');
    [[745, CORAL], [820, TEAL], [895, MUSTARD], [970, PINK]].forEach(([x, c], i) => {
      rrect(ctx, x - 30, 558, 60, 82, 8); fillStroke(ctx, c, 5, NAVY);
      text(ctx, '.99', x, 602, 26, '#fff', '#111', 5);
    });
  });
  // counter (midground, behind feet line)
  contactShadow(ctx, 540, 1145, 490);
  rrect(ctx, 60, 965, 960, 155, 26); fillStroke(ctx, dark ? '#7a5c42' : '#a9744f', 8, NAVY);
  rrect(ctx, 60, 925, 960, 58, 20); fillStroke(ctx, '#fff8ea', 7, NAVY);
  [300, 540, 780].forEach(x => line(ctx, x, 990, x, 1110, 7, 'rgba(29,42,74,.3)'));
  // floor strip above caption band
  ellipse(ctx, 540, 1195, 500, 52); ctx.fillStyle = 'rgba(53,208,127,.25)'; ctx.fill();
  ellipse(ctx, 540, 1195, 380, 36); ctx.fillStyle = 'rgba(240,180,41,.2)'; ctx.fill();
}
function coffeeCup(ctx, x, y, s, t, label = '$4.99') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin(t * 2) * .02);
  contactShadow(ctx, 0, 118, 95);
  ctx.beginPath(); ctx.moveTo(-72, -105); ctx.lineTo(72, -105); ctx.lineTo(54, 112); ctx.lineTo(-54, 112); ctx.closePath();
  fillStroke(ctx, '#fff8ea', 7, NAVY);
  rrect(ctx, -80, -140, 160, 40, 14); fillStroke(ctx, TEAL, 6, NAVY);
  rrect(ctx, -66, -28, 132, 74, 10); fillStroke(ctx, '#c98a5a', 6, NAVY);
  if (label) text(ctx, label, 0, 10, 40, '#fff', '#111', 7);
  // steam
  ctx.save(); ctx.globalAlpha = .7; ctx.strokeStyle = '#9fc6d8'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  [-28, 22].forEach((sx, i) => { ctx.beginPath();
    for (let k = 0; k <= 16; k++) { const p = k / 16, px = sx + Math.sin(p * 7 + t * 5 + i * 2) * 13, py = -158 - p * 78;
      k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); });
  ctx.restore();
  ctx.restore();
}
function gumPack(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  contactShadow(ctx, 0, 82, 80);
  rrect(ctx, -58, -82, 116, 164, 14); fillStroke(ctx, PINK, 7, NAVY);
  rrect(ctx, -58, -82, 116, 44, 14); fillStroke(ctx, CORAL, 6, NAVY);
  text(ctx, 'GUM', 0, 8, 42, '#fff', '#111', 7);
  text(ctx, '99¢', 0, 58, 40, NAVY, '#fff', 7);
  ctx.restore();
}
function snackBag(ctx, x, y, s, t, label = '$2.99') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin(t * 2.4) * .025);
  contactShadow(ctx, 0, 122, 105);
  ctx.beginPath(); ctx.moveTo(-88, -118); ctx.lineTo(88, -118); ctx.lineTo(102, 118); ctx.lineTo(-102, 118); ctx.closePath();
  fillStroke(ctx, MUSTARD, 7, NAVY);
  for (let i = 0; i < 6; i++) line(ctx, -88 + i * 35, -118, -84 + i * 34, -88, 8, 'rgba(29,42,74,.45)');
  circle(ctx, 0, -8, 56); fillStroke(ctx, '#fff8ea', 6, NAVY);
  // chips
  [[-22, -26], [20, -30], [0, 8]].forEach(([cx, cy]) => { ellipse(ctx, cx, cy, 26, 17, .5); fillStroke(ctx, '#f6d47c', 4, NAVY); });
  if (label) text(ctx, label, 0, 82, 44, CORAL, '#fff', 8);
  ctx.restore();
}
function priceTag(ctx, x, y, str, col, rot, k = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
  ctx.beginPath(); ctx.moveTo(-118, -46); ctx.lineTo(72, -46); ctx.lineTo(122, 0); ctx.lineTo(72, 46); ctx.lineTo(-118, 46); ctx.closePath();
  fillStroke(ctx, col, 7, NAVY);
  circle(ctx, 88, 0, 11); fillStroke(ctx, '#fff8ea', 5, NAVY);
  text(ctx, str, -16, 2, 52, '#fff', '#111', 8);
  ctx.restore();
}
function coinRain(ctx, t, n = 8) {
  for (let i = 0; i < n; i++) {
    const x = 110 + (i * 127) % 860, y = ((t * (140 + i * 21) + i * 270) % 720) + 260;
    drawCoin(ctx, x, y, 26 + (i % 3) * 6, '¢');
  }
}
function register(ctx, x, y, s, total, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  contactShadow(ctx, 0, 108, 150);
  rrect(ctx, -145, -20, 290, 128, 18); fillStroke(ctx, TEAL, 8, NAVY);
  rrect(ctx, -105, -128, 210, 112, 16); fillStroke(ctx, NAVY, 7, NAVY);
  text(ctx, total, 0, -70, 62, GREEN, null, 0);
  [-80, -27, 27, 80].forEach(kx => [28, 68].forEach(ky => { circle(ctx, kx, ky, 15); fillStroke(ctx, '#fff8ea', 4, NAVY); }));
  ctx.restore();
}

// 1 HOOK banner + giant coffee, $4.99 tag, .99 fading
SHOTS.push({ start: T[0], end: T[1], tr: 'whip', draw(ctx, lt, t) {
  cafe(ctx, t); push(ctx, lt, 1.8, .07); drift(ctx, t, 3);
  coinRain(ctx, t, 6);
  const drop = backOut(clamp(lt / .5));
  coffeeCup(ctx, 245, 760 + (1 - drop) * -280, 1.05, t);
  priceTag(ctx, 800, 600, '$4.99', GREEN, .2 + Math.sin(t * 5) * .06, backOut(clamp(inv(.3, .75, lt))));
  drawMilo(ctx, { x: 490, y: G, s: 690, t, face: 'worried', look: [.5, -.6], squash: lt < .45 ? Math.sin(lt / .45 * Math.PI) * .05 : 0, hands: [[-.34, -.78], [.34, -.78]] });
  drawBill(ctx, { x: 862, y: G, s: 400, t, face: 'o', look: [-.7, -.4], hands: [[-.36, -.84], [.36, -.84]] });
  hookBanner(ctx, ['SMALL PRICES', 'FEEL INVISIBLE'], GREEN, lt);
}});
// 2 COFFEE $4.99 at the counter
SHOTS.push({ start: T[1], end: T[2], tr: 'whip', draw(ctx, lt, t) {
  cafe(ctx, t); push(ctx, lt, 3.4, .05); drift(ctx, t, 4);
  coffeeCup(ctx, 330, 740, 1.25, t);
  priceTag(ctx, 330, 430, '$4.99', GREEN, -.14, backOut(clamp(inv(.7, 1.2, lt))));
  sparkles(ctx, t, [[170, 540, 26], [500, 500, 22]]);
  drawMilo(ctx, { x: 645, y: G, s: 700, t, face: 'delighted', look: [-.8, -.45], hands: [[-.4, -.72], [.3, -.6]] });
  drawBill(ctx, { x: 930, y: G, s: 380, t, face: 'half', look: [-.7, -.45] });
}});
// 3 GUM 99c at the counter display
SHOTS.push({ start: T[2], end: T[3], tr: 'whip', draw(ctx, lt, t) {
  cafe(ctx, t); push(ctx, lt, 3.3, .05); drift(ctx, t, 4);
  // gum display rack
  rrect(ctx, 150, 560, 330, 330, 18); fillStroke(ctx, '#fff8ea', 7, NAVY);
  text(ctx, 'ONLY 99¢', 305, 625, 46, GREEN, '#fff', 9);
  [[225, -.12], [315, .06], [405, -.06]].forEach(([x, r], i) => gumPack(ctx, x, 770 + Math.sin(t * 3 + i) * 6, .78, r));
  const pop = backOut(clamp(inv(1.1, 1.6, lt)));
  priceTag(ctx, 560, 500, '99¢', CORAL, .18, pop);
  drawMilo(ctx, { x: 730, y: G, s: 705, t, face: 'grin', look: [-.75, -.4], hands: [[-.42, -.7], [.3, -.55]] });
  drawBill(ctx, { x: 945, y: G, s: 375, t, face: 'half', look: [-.65, -.45] });
}});
// 4 PATTERN INTERRUPT (cut): giant snack bag inflates, Milo recoils
SHOTS.push({ start: T[3], end: T[4], tr: 'cut', draw(ctx, lt, t) {
  cafe(ctx, t); push(ctx, lt, 3.4, .06); drift(ctx, t, 5);
  const inflate = backOut(clamp(lt / .55));
  snackBag(ctx, 620, 780, .55 + .95 * inflate, t);
  if (lt < .55) burst(ctx, 620, 640, 190 * (1 - lt), 11, MUSTARD, 6);
  priceTag(ctx, 620, 430, '$2.99', CORAL, -.16 + Math.sin(t * 5) * .05, backOut(clamp(inv(.5, 1, lt))));
  drawMilo(ctx, { x: 285, y: G, s: 715, t, face: 'shocked', look: [.8, -.5], lean: -.07, squash: lt < .5 ? -Math.sin(lt / .5 * Math.PI) * .06 : 0, hands: [[-.3, -.82], [.32, -.62]] });
  sweat(ctx, 405, 555, 26, clamp(inv(.4, .9, lt)));
  drawBill(ctx, { x: 930, y: G, s: 385, t, face: 'shocked', look: [-.6, -.6], hands: [[-.4, -.88], [.4, -.88]] });
}});
// 5 SMALLER FIRST DIGIT: giant 4.99, 4 huge/green, .99 shrinks
SHOTS.push({ start: T[4], end: T[5], tr: 'whip', draw(ctx, lt, t) {
  cafe(ctx, t); push(ctx, lt, 2.9, .055); drift(ctx, t, 4);
  const shrink = ease(clamp(inv(.6, 1.9, lt)));
  ctx.save(); ctx.translate(560, 535);
  const fourK = 1 + .35 * shrink;
  ctx.save(); ctx.translate(-150, 0); ctx.scale(fourK, fourK);
  text(ctx, '4', 0, 0, 260, GREEN, '#fff', 16); ctx.restore();
  ctx.save(); ctx.globalAlpha = 1 - .55 * shrink; ctx.translate(118, 55 * shrink); ctx.scale(1 - .38 * shrink, 1 - .38 * shrink);
  text(ctx, '.99', 0, 0, 140, '#8a93a5', '#fff', 12); ctx.restore();
  ctx.restore();
  text(ctx, 'FIRST DIGIT', 560, 845, 54, NAVY, '#fff', 9);
  // arrow pointing at the 4
  const ax = 410, ay = 845 - 105 + Math.sin(t * 5) * 10;
  ctx.beginPath(); ctx.moveTo(ax - 26, ay - 55); ctx.lineTo(ax + 26, ay - 55); ctx.lineTo(ax, ay); ctx.closePath();
  fillStroke(ctx, GREEN, 6, NAVY);
  drawMilo(ctx, { x: 205, y: G, s: 660, t, face: 'thinking', look: [.75, -.6], hands: [[-.26, -.45], [.34, -.8]] });
  drawBill(ctx, { x: 935, y: G, s: 380, t, face: 'smug', look: [-.65, -.6], hands: [[-.38, -.86], [.38, -.86]] });
}});
// 6 BRAIN FILES IT UNDER CHEAP: tags fly into CHEAP folder
SHOTS.push({ start: T[5], end: T[6], tr: 'whip', draw(ctx, lt, t) {
  cafe(ctx, t); push(ctx, lt, 3.1, .05); drift(ctx, t, 4);
  // filing drawer
  ctx.save(); ctx.translate(640, 800);
  rrect(ctx, -210, -60, 420, 230, 20); fillStroke(ctx, TEAL, 8, NAVY);
  rrect(ctx, -210, -118, 210, 62, 16); fillStroke(ctx, '#0f7a83', 7, NAVY);
  rrect(ctx, -120, 8, 240, 74, 14); fillStroke(ctx, '#fff8ea', 6, NAVY);
  text(ctx, 'CHEAP', 0, 46, 56, GREEN, null, 0);
  ctx.restore();
  [['$4.99', 300, 470], ['99¢', 470, 400], ['$2.99', 770, 530]].forEach(([s, x0, y0], i) => {
    const p = ease(clamp(inv(.35 + i * .4, 1.55 + i * .4, lt)));
    priceTag(ctx, lerp(x0, 640, p), lerp(y0, 690, p) - Math.sin(p * Math.PI) * 60, s, i === 1 ? CORAL : GREEN, -.15 + i * .14, 1 - .35 * p);
  });
  drawMilo(ctx, { x: 250, y: G, s: 700, t, face: 'grin', look: [.75, -.45], hands: [[-.3, -.6], [.4, -.82]] });
  drawBill(ctx, { x: 930, y: G, s: 385, t, face: 'smug', look: [-.6, -.5], hands: [[-.38, -.86], [.38, -.86]] });
}});
// 7 NOBODY ADDS THEM UP: register, floating tags, shrug
SHOTS.push({ start: T[6], end: T[7], tr: 'whip', draw(ctx, lt, t) {
  cafe(ctx, t); push(ctx, lt, 2.9, .05); drift(ctx, t, 4);
  register(ctx, 580, 810, 1.15, '? ? ?', t);
  questionMarks(ctx, 580, 520, t, 3, CORAL);
  [['$4.99', 475, 445], ['99¢', 845, 590], ['$2.99', 350, 715]].forEach(([s, x, y], i) =>
    priceTag(ctx, x, y + Math.sin(t * 3 + i * 2) * 12, s, i === 1 ? CORAL : GREEN, -.14 + i * .13, .82));
  drawMilo(ctx, { x: 255, y: G, s: 705, t, face: 'confused', look: [.7, -.5], hands: [[-.38, -.86], [.38, -.86]] });
  drawBill(ctx, { x: 915, y: G, s: 390, t, face: 'half', look: [-.6, -.55], hands: [[-.4, -.7], [.4, -.7]] });
}});
// 8 TOTAL $8.97: long receipt unrolls, equation
SHOTS.push({ start: T[7], end: T[8], tr: 'whip', draw(ctx, lt, t) {
  cafe(ctx, t); push(ctx, lt, 3.1, .055); drift(ctx, t, 3);
  const unroll = easeOut(clamp(inv(.25, 1.35, lt)));
  ctx.save(); ctx.translate(575, 640); ctx.rotate(-.03);
  receiptPaper(ctx, 0, 0, 400, 140 + 380 * unroll, 0, 0);
  rrect(ctx, -172, -238, 344, 452, 12); ctx.fillStyle = '#fffdf6'; ctx.fill();
  text(ctx, '$4.99', 0, -185, 54, NAVY, '#fff', 8);
  if (unroll > .45) text(ctx, '+ 99¢', 0, -95, 54, NAVY, '#fff', 8);
  if (unroll > .7) text(ctx, '+ $2.99', 0, -5, 54, NAVY, '#fff', 8);
  if (unroll > .92) { line(ctx, -140, 62, 140, 62, 9, NAVY); text(ctx, '$8.97', 0, 155, 96, CORAL, '#fff', 11); }
  ctx.restore();
  if (lt > 1.5 && lt < 2.1) burst(ctx, 575, 795, 150 * (2.1 - lt), 11, CORAL, 4);
  drawMilo(ctx, { x: 240, y: G, s: 705, t, face: lt > 1.4 ? 'shocked' : 'thinking', look: [.8, -.55], hands: [[-.34, -.8], [.34, -.8]] });
  drawBill(ctx, { x: 920, y: G, s: 390, t, face: 'smug', look: [-.65, -.55], hands: [[-.38, -.86], [.38, -.86]] });
}});
// 9 LEFT DIGIT EFFECT: 4 vs 5 scales
SHOTS.push({ start: T[8], end: T[9], tr: 'whip', draw(ctx, lt, t) {
  cafe(ctx, t); push(ctx, lt, 2.8, .05); drift(ctx, t, 4);
  text(ctx, 'LEFT DIGIT', 455, 415, 72, NAVY, '#fff', 11);
  text(ctx, 'EFFECT', 455, 498, 72, GREEN, '#fff', 11);
  const bob = Math.sin(t * 3.2) * 14;
  ctx.save(); ctx.translate(445, 765 + bob); circle(ctx, 0, 0, 118); fillStroke(ctx, GREEN, 8, NAVY);
  text(ctx, '4', 0, 4, 150, '#fff', '#111', 10); ctx.restore();
  ctx.save(); ctx.translate(725, 765 - bob); circle(ctx, 0, 0, 88); fillStroke(ctx, '#c9ced6', 8, NAVY);
  text(ctx, '5', 0, 4, 112, NAVY, '#fff', 9); ctx.restore();
  text(ctx, '.99', 585, 920, 54, '#8a93a5', '#fff', 9);
  drawMilo(ctx, { x: 195, y: G, s: 650, t, face: 'thinking', look: [.75, -.6], hands: [[-.26, -.45], [.34, -.8]] });
  drawBill(ctx, { x: 915, y: G, s: 395, t, face: 'smug', look: [-.65, -.6], hands: [[-.38, -.88], [.38, -.88]] });
}});
// 10 FACT stamp beat: 1c penny behaved like 15-25c (Chicago Booth)
SHOTS.push({ start: T[9], end: T[10], tr: 'whip', draw(ctx, lt, t) {
  cafe(ctx, t); push(ctx, lt, 5.0, .045); drift(ctx, t, 4);
  const grow = ease(clamp(inv(3.0, 4.9, lt)));
  drawCoin(ctx, 375, 665, 50 + 26 * grow, '1¢');
  text(ctx, '→', 478, 665, 72, NAVY, '#fff', 10);
  // 15-25c bar
  const bw = 60 + 290 * grow;
  rrect(ctx, 520, 610, bw, 110, 24); fillStroke(ctx, GREEN, 8, NAVY);
  if (grow > .35) text(ctx, '15-25¢', 520 + bw / 2, 667, 60, '#fff', '#111', 9);
  text(ctx, 'ONE PENNY, BIG FEELING', 515, 470, 36, NAVY, '#fff', 9);
  text(ctx, 'CHICAGO BOOTH RESEARCH', 560, 830, 34, NAVY, '#fff', 8);
  stampBeat(ctx, 862, 825, clamp(inv(4.55, 5.65, lt)), GREEN, .45);
  drawMilo(ctx, { x: 200, y: G, s: 650, t, face: lt > 4.9 ? 'shocked' : 'thinking', look: [.8, -.55], hands: [[-.26, -.45], [.3, -.55]] });
  drawBill(ctx, { x: 930, y: G, s: 385, t, face: 'smug', look: [-.6, -.6], squash: lt > 5.1 && lt < 5.45 ? -.07 : 0, hands: [[-.3, -.55], [.4, -.92]] });
}});
// 11 TWIST/FIX (silence beat before): round every price up
SHOTS.push({ start: T[10], end: T[11], tr: 'whip', draw(ctx, lt, t) {
  cafe(ctx, t); push(ctx, lt, 3.4, .055); drift(ctx, t, 3);
  [['$4.99', '$5', 365], ['99¢', '$1', 580], ['$2.99', '$3', 800]].forEach(([a, b, x], i) => {
    const p = backOut(clamp(inv(.45 + i * .45, 1.15 + i * .45, lt)));
    priceTag(ctx, x, 640, a, i === 1 ? CORAL : GREEN, -.12, .92);
    if (p > 0) {
      ctx.save(); ctx.translate(x, 640 - 150 * p); ctx.scale(Math.max(.01, p), Math.max(.01, p));
      circle(ctx, 0, 0, 72); fillStroke(ctx, GREEN, 7, NAVY);
      text(ctx, b, 0, 2, 66, '#fff', '#111', 9); ctx.restore();
      // up arrow
      ctx.beginPath(); ctx.moveTo(x - 20, 575); ctx.lineTo(x + 20, 575); ctx.lineTo(x, 532); ctx.closePath();
      fillStroke(ctx, GREEN, 5, NAVY);
    }
  });
  text(ctx, 'ROUND IT UP', 540, 845, 62, NAVY, '#fff', 10);
  drawMilo(ctx, { x: 190, y: G, s: 625, t, face: lt > 1.6 ? 'delighted' : 'thinking', look: [.5, -.6], hands: [[-.24, -.5], [.3, -.7]] });
  drawBill(ctx, { x: 905, y: G, s: 385, t, face: 'happy', look: [-.6, -.6], hands: [[-.38, -.88], [.38, -.88]] });
}});
// 12 LOOP rhyme with hook, brighter, Bill stamps
SHOTS.push({ start: T[11], end: T[12], tr: 'whip', draw(ctx, lt, t) {
  cafe(ctx, t); push(ctx, lt, 3.6, .06); drift(ctx, t, 3);
  if (lt > 2.0) confetti(ctx, lt - 2.0, 8);
  const cx = kf(lt, [[0, 390], [1.5, 250], [3.4, 245]]);
  coffeeCup(ctx, cx, 740, .95, t);
  priceTag(ctx, cx + 175, 505, '$5', GREEN, .2 + Math.sin(t * 5) * .05, .9);
  gumPack(ctx, 165, 905, .6, -.15);
  drawMilo(ctx, { x: 470, y: G, s: 720, t, face: lt > 1.2 ? 'delighted' : 'grin', look: [.45, -.35], thumb: lt > 1.2, hands: [[-.26, -.42], [.34, -.84]] });
  const stampK = clamp(inv(2.1, 3.1, lt));
  drawBill(ctx, { x: 865, y: G, s: 400, t, face: 'happy', look: [-.6, -.5], squash: stampK > .4 && stampK < .75 ? -.07 : 0, hands: [[-.38, -.9], [.38, -.9]] });
  stampBeat(ctx, 640, 905, stampK, GREEN, .6);
}});
