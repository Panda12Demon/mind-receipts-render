// EP18 Apps remove payment pain (Money Leaks) — Quality Bible. Money green #35d07f.
window.KEYWORDS = new Set(['apps','remove','payment','pain','tap','buy','brain','wallet','bills','cash','dollar','saved','card','quiet','sting','paying','distant','yes','2001','bidding','credit','offered','bidders','prelec','simester','willingness','100%','checkout','one','easy','later','receipt']);
window.KW_COLOR = '#35d07f';
const SHOTS = [];
const G = 1120, GREEN = '#35d07f';
// shot boundaries = VO line starts (retimed after Kokoro align)
const S = [0,1.625,4.166,7.229,9.787,12.572,15.311,18.41,23.784,28.385,31.194,34.198,37.52];
const push = (ctx, lt, dur, amt = .05) => { const k = 1 + amt * easeOut(clamp(lt / dur)); ctx.translate(540, 860); ctx.scale(k, k); ctx.translate(-540, -860); };
const drift = (ctx, t, a = 6) => ctx.translate(Math.sin(t * .9) * a, Math.cos(t * .7) * a * .6);

// ---- phone checkout set: window, 1-TAP poster (tiny coin rewatch gag), shelf, couch, rug ----
function checkoutSet(ctx, t, dark = 0) {
  bgRoom(ctx, dark ? '#4a4a63' : '#fdf3df', dark ? '#6b5a48' : '#f3d9ae');
  layer(ctx, Math.sin(t * .9) * -7, 0, () => {
    rrect(ctx, 60, 300, 250, 330, 16); fillStroke(ctx, dark ? '#8fb8d8' : '#bfe8ff', 8, NAVY);
    for (let i = 0; i < 6; i++) line(ctx, 72, 345 + i * 46, 298, 345 + i * 46, 9, 'rgba(29,42,74,.35)');
    circle(ctx, 245, 365, 30); fillStroke(ctx, '#ffe14d', 5, NAVY);
    // poster: 1 TAP + tiny coin doodle (rewatch gag)
    rrect(ctx, 760, 295, 265, 200, 14); fillStroke(ctx, '#fff8ea', 7, NAVY);
    text(ctx, '1 TAP', 892, 370, 64, GREEN, '#fff', 8);
    text(ctx, 'BUY', 892, 440, 50, NAVY, null, 0);
    drawCoin(ctx, 800, 465, 20);
    line(ctx, 720, 575, 1030, 575, 10, '#8a5a33');
    rrect(ctx, 760, 505, 34, 70, 6); fillStroke(ctx, CORAL, 5, NAVY);
    rrect(ctx, 800, 515, 30, 60, 6); fillStroke(ctx, TEAL, 5, NAVY);
    rrect(ctx, 930, 520, 62, 55, 8); fillStroke(ctx, '#c96f4a', 5, NAVY);
    [-.5, 0, .5].forEach(a => { ctx.save(); ctx.translate(961, 522); ctx.rotate(a + Math.sin(t * 2 + a) * .05);
      ellipse(ctx, 0, -42, 15, 44); fillStroke(ctx, GREEN, 4, NAVY); ctx.restore(); });
  });
  contactShadow(ctx, 540, 1145, 470);
  rrect(ctx, 95, 905, 890, 215, 42); fillStroke(ctx, dark ? '#5a7a8c' : '#7fc4c9', 8, NAVY);
  rrect(ctx, 95, 1010, 890, 110, 36); fillStroke(ctx, dark ? '#4a6a7c' : '#68b3ba', 8, NAVY);
  [340, 740].forEach(x => line(ctx, x, 915, x, 1110, 7, 'rgba(29,42,74,.3)'));
  rrect(ctx, 130, 945, 120, 95, 22); fillStroke(ctx, MUSTARD, 6, NAVY);
  rrect(ctx, 830, 945, 120, 95, 22); fillStroke(ctx, CORAL, 6, NAVY);
  ellipse(ctx, 540, 1195, 500, 52); ctx.fillStyle = 'rgba(53,208,127,.25)'; ctx.fill();
  ellipse(ctx, 540, 1195, 380, 36); ctx.fillStyle = 'rgba(242,96,76,.18)'; ctx.fill();
}
function phoneCheckout(ctx, x, y, s, t, label = 'BUY', press = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  drawPhone(ctx, 0, 0, 340, 620, Math.sin(t * 1.6) * .015);
  text(ctx, 'CHECKOUT', 0, -225, 44, NAVY, null, 0);
  // item rows
  [-150, -78].forEach((yy, i) => { rrect(ctx, -125, yy, 250, 56, 14); fillStroke(ctx, i ? '#ffe9c4' : '#d9f2e4', 5, NAVY);
    circle(ctx, -82, yy + 28, 17); fillStroke(ctx, i ? MUSTARD : TEAL, 4, NAVY);
    line(ctx, -45, yy + 28, 82, yy + 28, 10, '#a7b0bf'); });
  text(ctx, 'TOTAL', 0, 28, 40, NAVY, null, 0);
  // saved card row
  rrect(ctx, -125, 58, 250, 62, 14); fillStroke(ctx, '#fff', 5, NAVY);
  rrect(ctx, -108, 74, 62, 32, 7); fillStroke(ctx, TEAL, 4, NAVY);
  text(ctx, '•••• 4242', 42, 90, 34, NAVY, null, 0);
  const pk = 1 - press * .12;
  ctx.save(); ctx.translate(0, 198); ctx.scale(pk, pk);
  rrect(ctx, -128, -44, 256, 88, 44); fillStroke(ctx, GREEN, 7, NAVY);
  text(ctx, label, 0, 2, 52, '#fff', '#111', 8); ctx.restore();
  if (press > 0) { ctx.save(); ctx.globalAlpha = .8 * (1 - press);
    circle(ctx, 0, 198, 70 + press * 120); ctx.lineWidth = 12; ctx.strokeStyle = GREEN; ctx.stroke(); ctx.restore(); }
  ctx.restore();
}
function billNote(ctx, x, y, s, rot = 0, alpha = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.globalAlpha = alpha;
  rrect(ctx, -130, -62, 260, 124, 12); fillStroke(ctx, '#7ed492', 7, NAVY);
  circle(ctx, 0, 0, 42); fillStroke(ctx, '#c9f0d4', 5, NAVY);
  text(ctx, '$', 0, 2, 56, '#1d7a44', null, 0);
  [-92, 92].forEach(xx => text(ctx, '$', xx, 0, 38, '#1d7a44', null, 0));
  ctx.restore();
}
function walletProp(ctx, x, y, s, rot = 0, open = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  if (open > 0) billNote(ctx, 0, -95 * open, .8, -.08 * open);
  rrect(ctx, -170, -95, 340, 205, 34); fillStroke(ctx, '#8a5a33', 8, NAVY);
  rrect(ctx, -170, -95, 340, 62, 30); fillStroke(ctx, '#a06a3d', 7, NAVY);
  rrect(ctx, 55, -18, 115, 92, 20); fillStroke(ctx, '#6f4525', 6, NAVY);
  circle(ctx, 88, 28, 15); fillStroke(ctx, MUSTARD, 5, NAVY);
  ctx.restore();
}
function painMeter(ctx, x, y, s, level, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.arc(0, 40, 190, Math.PI, TAU); ctx.lineTo(190, 40); ctx.closePath();
  fillStroke(ctx, '#fff8ea', 8, NAVY);
  // zones
  [[Math.PI, Math.PI * 1.33, GREEN], [Math.PI * 1.33, Math.PI * 1.66, MUSTARD], [Math.PI * 1.66, TAU, CORAL]].forEach(([a0, a1, col]) => {
    ctx.beginPath(); ctx.arc(0, 40, 158, a0, a1); ctx.lineWidth = 44; ctx.strokeStyle = col; ctx.stroke(); });
  const a = Math.PI + clamp(level) * Math.PI + Math.sin(t * 3) * .02;
  line(ctx, 0, 40, Math.cos(a) * 150, 40 + Math.sin(a) * 150, 16, NAVY);
  circle(ctx, 0, 40, 26); fillStroke(ctx, NAVY, 5, NAVY);
  text(ctx, 'LOW', -128, 92, 36, GREEN, '#fff', 6);
  text(ctx, 'OUCH', 122, 92, 36, CORAL, '#fff', 6);
  ctx.restore();
}
function paddle(ctx, x, y, s, label, col, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  line(ctx, 0, 60, 0, 230, 26, '#8a5a33');
  circle(ctx, 0, -40, 118); fillStroke(ctx, col, 8, NAVY);
  circle(ctx, 0, -40, 88); ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.stroke();
  text(ctx, label, 0, -38, 52, '#fff', '#111', 8);
  ctx.restore();
}
function coinGhost(ctx, t, n = 6) {
  for (let i = 0; i < n; i++) {
    const x = 130 + (i * 157) % 820, y = 520 + ((t * 90 + i * 140) % 420);
    ctx.save(); ctx.globalAlpha = .35; drawCoin(ctx, x, y, 28 + (i % 3) * 6); ctx.restore();
  }
}

// 1 HOOK banner + giant phone BUY, ghost coins
SHOTS.push({ start: S[0], end: S[1], tr: 'whip', draw(ctx, lt, t) {
  checkoutSet(ctx, t); push(ctx, lt, 1.8, .07); drift(ctx, t, 3);
  coinGhost(ctx, t, 6);
  phoneCheckout(ctx, 300, 760, .82, t, 'BUY', clamp(inv(.55, 1.15, lt)));
  drawMilo(ctx, { x: 585, y: G, s: 720, t, face: 'grin', look: [-.7, -.35], squash: lt < .45 ? Math.sin(lt / .45 * Math.PI) * .05 : 0, hands: [[-.38, -.72], [.32, -.8]] });
  drawBill(ctx, { x: 870, y: G, s: 400, t, face: 'shocked', look: [-.7, -.4], hands: [[-.36, -.84], [.36, -.84]] });
  hookBanner(ctx, ['APPS REMOVE', 'PAYMENT PAIN'], GREEN, lt);
}});
// 2 TAP BUY before brain feels it: press ripple, empty thought bubble
SHOTS.push({ start: S[1], end: S[2], tr: 'whip', draw(ctx, lt, t) {
  checkoutSet(ctx, t); push(ctx, lt, 2.8, .055); drift(ctx, t, 4);
  const press = (lt % 1.3) / 1.3;
  phoneCheckout(ctx, 335, 735, .95, t, 'BUY', press < .45 ? press / .45 : 0);
  thoughtBubble(ctx, 855, 445, 95, clamp(inv(.5, 1, lt)), 0);
  text(ctx, '?', 855, 447, 70, NAVY, '#fff', 8);
  drawMilo(ctx, { x: 700, y: G, s: 705, t, face: 'delighted', look: [-.8, -.3], hands: [[-.4, -.68], [.3, -.78]] });
  drawBill(ctx, { x: 935, y: G, s: 375, t, face: 'half', look: [-.7, -.4] });
}});
// 3 NO WALLET, NO BILLS: closed wallet stays shut, phone small
SHOTS.push({ start: S[2], end: S[3], tr: 'whip', draw(ctx, lt, t) {
  checkoutSet(ctx, t); push(ctx, lt, 3, .05); drift(ctx, t, 4);
  walletProp(ctx, 435, 760, 1.05, Math.sin(t * 1.8) * .03, 0);
  // shut clasp burst denied
  if (lt > .8) { const k = backOut(clamp(inv(.8, 1.25, lt)));
    ctx.save(); ctx.translate(435, 520); ctx.scale(k, k);
    circle(ctx, 0, 0, 58); fillStroke(ctx, CORAL, 7, NAVY);
    line(ctx, -30, -30, 30, 30, 15, '#fff'); line(ctx, 30, -30, -30, 30, 15, '#fff'); ctx.restore(); }
  text(ctx, 'WALLET SHUT', 395, 985, 50, NAVY, '#fff', 9);
  phoneCheckout(ctx, 820, 700, .58, t, 'BUY', 0);
  drawMilo(ctx, { x: 150, y: G, s: 680, t, face: 'thinking', look: [.8, -.4], hands: [[-.26, -.45], [.34, -.62]] });
  drawBill(ctx, { x: 655, y: G, s: 385, t, face: 'o', look: [-.6, -.5], hands: [[-.34, -.8], [.34, -.8]] });
}});
// 4 CASH FEELS REAL: heavy bill stack, Milo strained
SHOTS.push({ start: S[3], end: S[4], tr: 'cut', draw(ctx, lt, t) {
  checkoutSet(ctx, t); push(ctx, lt, 2.8, .055); drift(ctx, t, 4);
  for (let i = 0; i < 4; i++) billNote(ctx, 555 + Math.sin(t * 2 + i) * 8, 880 - i * 105, 1.15, (i - 1.5) * .07);
  text(ctx, 'CASH', 555, 395, 72, '#1d7a44', '#fff', 10);
  drawCoin(ctx, 350, 520 + Math.sin(t * 4) * 10, 42);
  drawCoin(ctx, 765, 560 + Math.cos(t * 3.4) * 10, 36);
  drawMilo(ctx, { x: 255, y: G, s: 710, t, face: 'worried', look: [.8, -.55], lean: .06, squash: Math.sin(t * 5) * .02, hands: [[-.3, -.62], [.4, -.78]] });
  sweat(ctx, 380, 565, 26, clamp(inv(.4, .9, lt)));
  drawBill(ctx, { x: 905, y: G, s: 390, t, face: 'shocked', look: [-.7, -.55], hands: [[-.38, -.86], [.38, -.86]] });
}});
// 5 PATTERN INTERRUPT (cut): giant saved card shrinks into one tap
SHOTS.push({ start: S[4], end: S[5], tr: 'whip', draw(ctx, lt, t) {
  checkoutSet(ctx, t); push(ctx, lt, 3, .06); drift(ctx, t, 5);
  const k = ease(clamp(inv(.35, 1.7, lt)));
  drawCard(ctx, lerp(430, 700, k), lerp(560, 720, k), lerp(560, 150, k), lerp(350, 95, k), lerp(-.12, 0, k), TEAL);
  if (lt < .55) burst(ctx, 430, 560, 190 * (1 - lt), 11, GREEN, 6);
  phoneCheckout(ctx, 720, 745, .8, t, '1 TAP', clamp(inv(1.75, 2.3, lt)));
  text(ctx, 'SAVED CARD', 495, 365, 56, TEAL, '#fff', 9);
  drawMilo(ctx, { x: 235, y: G, s: 705, t, face: lt > 1.7 ? 'delighted' : 'grin', look: [.8, -.45], hands: [[-.3, -.7], [.38, -.84]] });
  drawBill(ctx, { x: 945, y: G, s: 380, t, face: 'happy', look: [-.6, -.5], hands: [[-.38, -.88], [.38, -.88]] });
}});
// 6 PAIN OF PAYING named: meter drops to LOW, sting fades
SHOTS.push({ start: S[5], end: S[6], tr: 'whip', draw(ctx, lt, t) {
  checkoutSet(ctx, t); push(ctx, lt, 3, .05); drift(ctx, t, 4);
  const lvl = lerp(.88, .12, ease(clamp(inv(.4, 1.9, lt))));
  painMeter(ctx, 575, 640, 1.15, lvl, t);
  text(ctx, 'PAIN OF PAYING', 465, 385, 60, NAVY, '#fff', 10);
  ctx.save(); ctx.globalAlpha = 1 - clamp(inv(.6, 1.8, lt));
  burst(ctx, 790, 500, 85, 9, CORAL, 3); text(ctx, 'STING', 790, 502, 40, '#fff', '#111', 7); ctx.restore();
  drawMilo(ctx, { x: 245, y: G, s: 700, t, face: 'thinking', look: [.75, -.6], hands: [[-.26, -.45], [.36, -.8]] });
  drawBill(ctx, { x: 865, y: G, s: 395, t, face: 'smug', look: [-.6, -.6], hands: [[-.3, -.55], [.4, -.9]] });
}});
// 7 DISTANT PAYMENT, EASY YES: money far away, giant YES
SHOTS.push({ start: S[6], end: S[7], tr: 'whip', draw(ctx, lt, t) {
  checkoutSet(ctx, t); push(ctx, lt, 2.8, .05); drift(ctx, t, 4);
  ctx.save(); ctx.setLineDash([30, 24]); line(ctx, 300, 560, 835, 600, 13, NAVY); ctx.restore();
  phoneCheckout(ctx, 285, 765, .72, t, 'YES', clamp(inv(.7, 1.3, lt)));
  const far = backOut(clamp(inv(.3, .8, lt)));
  ctx.save(); ctx.translate(880, 600); ctx.scale(far, far);
  drawCoin(ctx, 0, 0, 62); text(ctx, 'LATER', -95, -55, 42, NAVY, '#fff', 7); ctx.restore();
  drawMilo(ctx, { x: 590, y: G, s: 705, t, face: 'grin', look: [-.6, -.4], hands: [[-.42, -.7], [.32, -.78]] });
  drawBill(ctx, { x: 900, y: G, s: 385, t, face: 'half', look: [-.6, -.55], hands: [[-.34, -.8], [.34, -.8]] });
}});
// 8 2001 AUCTION: CARD paddle higher than CASH
SHOTS.push({ start: S[7], end: S[8], tr: 'whip', draw(ctx, lt, t) {
  checkoutSet(ctx, t); push(ctx, lt, 5, .045); drift(ctx, t, 4);
  text(ctx, '2001', 465, 380, 88, NAVY, '#fff', 11);
  text(ctx, 'BIDDING', 465, 465, 46, GREEN, '#fff', 8);
  const rise = easeOut(clamp(inv(.6, 2.2, lt)));
  paddle(ctx, 395, lerp(760, 805, rise), .95, 'CASH', CORAL, -.08);
  paddle(ctx, 700, lerp(760, 590, rise), 1.05, 'CARD', GREEN, .08 + Math.sin(t * 3) * .03);
  if (lt > 2.2) sparkles(ctx, t, [[700, 420, 28], [560, 520, 22], [845, 520, 24]]);
  drawMilo(ctx, { x: 145, y: G, s: 625, t, face: 'shocked', look: [.8, -.6], hands: [[-.3, -.8], [.34, -.84]] });
  drawBill(ctx, { x: 925, y: G, s: 385, t, face: 'smug', look: [-.65, -.6], hands: [[-.38, -.86], [.38, -.86]] });
}});
// 9 RECEIPT: UP TO 100% bar + authors + Bill stamp beat
SHOTS.push({ start: S[8], end: S[9], tr: 'whip', draw(ctx, lt, t) {
  checkoutSet(ctx, t); push(ctx, lt, 4.7, .045); drift(ctx, t, 4);
  const k = easeOut(clamp(inv(.8, 2.4, lt)));
  rrect(ctx, 300, 900 - 420 * k, 150, 420 * k, 18); fillStroke(ctx, CORAL, 7, NAVY);
  rrect(ctx, 495, 900 - 420, 150, 420, 18); fillStroke(ctx, 'rgba(53,208,127,.25)', 7, NAVY);
  rrect(ctx, 495, 900 - 420 * k * 1.0, 150, 420 * k, 18); fillStroke(ctx, GREEN, 0);
  text(ctx, 'CASH', 375, 955, 44, CORAL, '#fff', 7);
  text(ctx, 'CARD', 570, 955, 44, GREEN, '#fff', 7);
  text(ctx, 'UP TO', 570, 395, 52, NAVY, '#fff', 8);
  text(ctx, '100%', 570, 478, 96, GREEN, '#fff', 11);
  text(ctx, 'PRELEC + SIMESTER', 500, 325, 42, NAVY, '#fff', 8);
  stampBeat(ctx, 870, 660, clamp(inv(3.0, 4.1, lt)), GREEN, .78);
  drawMilo(ctx, { x: 185, y: G, s: 670, t, face: lt > 2 ? 'shocked' : 'thinking', look: [.8, -.6], hands: [[-.26, -.45], [.34, -.84]] });
  drawBill(ctx, { x: 790, y: G, s: 390, t, face: 'smug', look: [.4, -.6], squash: lt > 3.6 && lt < 3.95 ? -.07 : 0, hands: [[-.3, -.55], [.4, -.92]] });
}});
// 10 CARDS -> ONE TAP evolution arrow
SHOTS.push({ start: S[9], end: S[10], tr: 'whip', draw(ctx, lt, t) {
  checkoutSet(ctx, t); push(ctx, lt, 3, .05); drift(ctx, t, 4);
  drawCard(ctx, 320, 640, 420, 265, -.1 + Math.sin(t * 2) * .02, TEAL);
  const ak = easeOut(clamp(inv(.5, 1.2, lt)));
  ctx.save(); ctx.translate(585, 640); ctx.scale(ak, ak);
  ctx.beginPath(); ctx.moveTo(-70, -34); ctx.lineTo(35, -34); ctx.lineTo(35, -78); ctx.lineTo(115, 0); ctx.lineTo(35, 78); ctx.lineTo(35, 34); ctx.lineTo(-70, 34); ctx.closePath();
  fillStroke(ctx, GREEN, 7, NAVY); ctx.restore();
  phoneCheckout(ctx, 855, 730, .68, t, '1 TAP', clamp(inv(1.4, 2, lt)));
  text(ctx, 'NOW', 855, 990, 50, GREEN, '#fff', 8);
  drawMilo(ctx, { x: 300, y: G, s: 685, t, face: 'grin', look: [.8, -.5], hands: [[-.28, -.6], [.4, -.82]] });
  drawBill(ctx, { x: 620, y: G, s: 385, t, face: 'happy', look: [.6, -.5], hands: [[-.36, -.84], [.36, -.84]] });
}});
// 11 TWIST (silence before): pain arrives later — statement envelope lands, clock
SHOTS.push({ start: S[10], end: S[11], tr: 'whip', draw(ctx, lt, t) {
  checkoutSet(ctx, t, clamp(lt / .6) * .55); push(ctx, lt, 3, .055); drift(ctx, t, 3);
  // clock
  ctx.save(); ctx.translate(210, 485);
  circle(ctx, 0, 0, 118); fillStroke(ctx, '#fff8ea', 8, NAVY);
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; line(ctx, Math.cos(a) * 92, Math.sin(a) * 92, Math.cos(a) * 106, Math.sin(a) * 106, 7, NAVY); }
  const ha = -Math.PI / 2 + lt * 2.4;
  line(ctx, 0, 0, Math.cos(ha) * 78, Math.sin(ha) * 78, 13, CORAL);
  line(ctx, 0, 0, Math.cos(ha / 6) * 58, Math.sin(ha / 6) * 58, 15, NAVY);
  circle(ctx, 0, 0, 15); fillStroke(ctx, NAVY, 4, NAVY); ctx.restore();
  text(ctx, 'LATER', 210, 675, 54, CORAL, '#fff', 9);
  // statement envelope drops in
  const fall = easeIn(clamp(inv(.55, 1.25, lt)));
  ctx.save(); ctx.translate(705, lerp(300, 720, fall)); ctx.rotate(lerp(-.25, .06, fall));
  rrect(ctx, -210, -125, 420, 250, 18); fillStroke(ctx, '#fffdf6', 8, NAVY);
  ctx.beginPath(); ctx.moveTo(-210, -125); ctx.lineTo(0, 25); ctx.lineTo(210, -125); ctx.closePath();
  fillStroke(ctx, '#ffe9c4', 7, NAVY);
  text(ctx, 'STATEMENT', -35, 72, 46, CORAL, '#fff', 8); ctx.restore();
  if (lt > 1.25 && lt < 1.75) burst(ctx, 705, 720, 150 * (1.75 - lt), 11, CORAL, 4);
  drawMilo(ctx, { x: 335, y: G, s: 705, t, face: lt > 1.25 ? 'shocked' : 'grin', look: [.8, -.45], squash: lt > 1.25 && lt < 1.6 ? -Math.sin((lt - 1.25) / .35 * Math.PI) * .05 : 0, hands: [[-.32, -.78], [.36, -.8]] });
  drawBill(ctx, { x: 915, y: G, s: 390, t, face: 'half', look: [-.6, -.5], hands: [[-.36, -.82], [.36, -.82]] });
}});
// 12 LOOP rhyme with hook, brighter, Bill stamps receipt
SHOTS.push({ start: S[11], end: S[12], tr: 'whip', draw(ctx, lt, t) {
  checkoutSet(ctx, t); push(ctx, lt, 3.4, .06); drift(ctx, t, 3);
  coinGhost(ctx, t, 5);
  if (lt > 2) confetti(ctx, lt - 2, 8);
  phoneCheckout(ctx, 285, 745, .8, t, 'BUY', clamp(inv(.4, 1, lt)));
  drawMilo(ctx, { x: 570, y: G, s: 720, t, face: lt > 1.2 ? 'delighted' : 'grin', look: [.45, -.35], thumb: lt > 1.2, hands: [[-.26, -.42], [.34, -.84]] });
  const stampK = clamp(inv(2.35, 3.3, lt));
  drawBill(ctx, { x: 880, y: G, s: 400, t, face: 'happy', look: [-.6, -.5], squash: stampK > .4 && stampK < .75 ? -.07 : 0, hands: [[-.38, -.9], [.38, -.9]] });
  stampBeat(ctx, 700, 905, stampK, GREEN, .58);
}});
