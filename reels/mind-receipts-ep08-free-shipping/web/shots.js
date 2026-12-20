// EP08 Free shipping isn't free (Money Leaks) — Quality Bible. Money green #35d07f.
window.KEYWORDS = new Set(['free','shipping','42','50','12','candle','candles','0','winning','6','losing','threshold','psychology','81%','2103','total','receipt']);
window.KW_COLOR = '#35d07f';
const SHOTS = [];
const G = 1120, GREEN = '#35d07f';
const push = (ctx, lt, dur, amt = .05) => { const k = 1 + amt * easeOut(clamp(lt / dur)); ctx.translate(540, 860); ctx.scale(k, k); ctx.translate(-540, -860); };
const drift = (ctx, t, a = 6) => ctx.translate(Math.sin(t * .9) * a, Math.cos(t * .7) * a * .6);

// ---- apartment checkout set: window blinds, poster, couch, rug, lamp, plant ----
function apartment(ctx, t, dark = 0) {
  bgRoom(ctx, dark ? '#4a4a63' : '#fdf3df', dark ? '#6b5a48' : '#f3d9ae');
  layer(ctx, Math.sin(t * .9) * -7, 0, () => {
    // window with blinds (left)
    rrect(ctx, 60, 300, 250, 330, 16); fillStroke(ctx, dark ? '#8fb8d8' : '#bfe8ff', 8, NAVY);
    for (let i = 0; i < 6; i++) line(ctx, 72, 345 + i * 46, 298, 345 + i * 46, 9, 'rgba(29,42,74,.35)');
    circle(ctx, 245, 365, 30); fillStroke(ctx, '#ffe14d', 5, NAVY);
    // poster: FREE $50+ (right) — rewatch gag: tiny candle doodle in corner
    rrect(ctx, 760, 295, 265, 200, 14); fillStroke(ctx, '#fff8ea', 7, NAVY);
    text(ctx, 'FREE', 892, 362, 62, GREEN, '#fff', 8);
    text(ctx, '$50+', 892, 432, 54, NAVY, null, 0);
    candle(ctx, 795, 462, .32, t, 0);
    // shelf with plant + books
    line(ctx, 720, 575, 1030, 575, 10, '#8a5a33');
    rrect(ctx, 760, 505, 34, 70, 6); fillStroke(ctx, CORAL, 5, NAVY);
    rrect(ctx, 800, 515, 30, 60, 6); fillStroke(ctx, TEAL, 5, NAVY);
    rrect(ctx, 930, 520, 62, 55, 8); fillStroke(ctx, '#c96f4a', 5, NAVY);
    [-.5, 0, .5].forEach(a => { ctx.save(); ctx.translate(961, 522); ctx.rotate(a + Math.sin(t * 2 + a) * .05);
      ellipse(ctx, 0, -42, 15, 44); fillStroke(ctx, GREEN, 4, NAVY); ctx.restore(); });
  });
  // couch (midground, behind characters' feet line)
  contactShadow(ctx, 540, 1145, 470);
  rrect(ctx, 95, 905, 890, 215, 42); fillStroke(ctx, dark ? '#5a7a8c' : '#7fc4c9', 8, NAVY);
  rrect(ctx, 95, 1010, 890, 110, 36); fillStroke(ctx, dark ? '#4a6a7c' : '#68b3ba', 8, NAVY);
  [340, 740].forEach(x => line(ctx, x, 915, x, 1110, 7, 'rgba(29,42,74,.3)'));
  rrect(ctx, 130, 945, 120, 95, 22); fillStroke(ctx, MUSTARD, 6, NAVY);
  rrect(ctx, 830, 945, 120, 95, 22); fillStroke(ctx, CORAL, 6, NAVY);
  // rug foreground strip (above caption band)
  ellipse(ctx, 540, 1195, 500, 52); ctx.fillStyle = 'rgba(53,208,127,.25)'; ctx.fill();
  ellipse(ctx, 540, 1195, 380, 36); ctx.fillStyle = 'rgba(242,96,76,.18)'; ctx.fill();
}
function candle(ctx, x, y, s, t, lit = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -52, -95, 104, 150, 16); fillStroke(ctx, '#f6e3c8', 7, NAVY);
  rrect(ctx, -52, -95, 104, 34, 14); fillStroke(ctx, PINK, 6, NAVY);
  text(ctx, '$12', 0, 8, 44, CORAL, '#fff', 7);
  line(ctx, 0, -95, 0, -118, 7, NAVY);
  if (lit) { const f = 1 + Math.sin(t * 11 + x) * .14;
    ellipse(ctx, 0, -142, 17 * f, 30 * f); fillStroke(ctx, '#ffb03a', 5, NAVY);
    ellipse(ctx, 0, -136, 8, 16); ctx.fillStyle = '#ffe14d'; ctx.fill(); }
  ctx.restore();
}
function shipBox(ctx, x, y, s, rot = 0, label = 'FREE') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  contactShadow(ctx, 0, 118, 150);
  rrect(ctx, -150, -105, 300, 215, 14); fillStroke(ctx, '#d99a5b', 8, NAVY);
  ctx.beginPath(); ctx.moveTo(-150, -105); ctx.lineTo(-105, -155); ctx.lineTo(105, -155); ctx.lineTo(150, -105); ctx.closePath();
  fillStroke(ctx, '#eab877', 8, NAVY);
  line(ctx, 0, -155, 0, 110, 9, 'rgba(138,90,51,.8)');
  rrect(ctx, -92, -62, 184, 78, 10); fillStroke(ctx, '#fff8ea', 6, NAVY);
  text(ctx, label, 0, -22, 52, GREEN, null, 0);
  ctx.restore();
}
function priceTag(ctx, x, y, str, col, rot, k = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
  ctx.beginPath(); ctx.moveTo(-95, -42); ctx.lineTo(60, -42); ctx.lineTo(105, 0); ctx.lineTo(60, 42); ctx.lineTo(-95, 42); ctx.closePath();
  fillStroke(ctx, col, 7, NAVY);
  circle(ctx, 72, 0, 11); fillStroke(ctx, '#fff8ea', 5, NAVY);
  text(ctx, str, -12, 2, 52, '#fff', '#111', 8);
  ctx.restore();
}
function phoneUI(ctx, x, y, s, total, ship, prog, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  drawPhone(ctx, 0, 0, 330, 600, Math.sin(t * 1.6) * .015);
  text(ctx, 'CART', 0, -215, 48, NAVY, null, 0);
  // cart icon
  ctx.strokeStyle = NAVY; ctx.lineWidth = 10; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-95, -165); ctx.lineTo(-72, -165); ctx.lineTo(-52, -95); ctx.lineTo(78, -95); ctx.lineTo(95, -150); ctx.stroke();
  [-38, 62].forEach(wx => { circle(ctx, wx, -72, 15); fillStroke(ctx, NAVY, 4, NAVY); });
  rrect(ctx, -62, -150, 52, 42, 8); fillStroke(ctx, TEAL, 5, NAVY);
  rrect(ctx, 2, -158, 46, 50, 8); fillStroke(ctx, MUSTARD, 5, NAVY);
  // progress to $50
  rrect(ctx, -125, -28, 250, 34, 17); fillStroke(ctx, '#e3ddcf', 6, NAVY);
  if (prog > 0) { rrect(ctx, -125, -28, Math.max(34, 250 * clamp(prog)), 34, 17); fillStroke(ctx, GREEN, 0); }
  text(ctx, 'FREE AT $50', 0, 38, 36, NAVY, null, 0);
  text(ctx, 'TOTAL ' + total, 0, 112, 56, NAVY, '#fff', 8);
  text(ctx, 'SHIP ' + ship, 0, 182, 48, ship === '$0' ? GREEN : CORAL, '#fff', 8);
  rrect(ctx, -110, 222, 220, 52, 26); fillStroke(ctx, GREEN, 6, NAVY);
  text(ctx, 'CHECK OUT', 0, 249, 34, '#fff', null, 0);
  ctx.restore();
}
function coinRain(ctx, t, n = 9) {
  for (let i = 0; i < n; i++) {
    const x = 110 + (i * 113) % 880, y = ((t * (150 + i * 23) + i * 260) % 780) + 240;
    drawCoin(ctx, x, y, 30 + (i % 3) * 7);
  }
}

// 1 HOOK banner + giant FREE box, $54 tag
SHOTS.push({ start: 0, end: 1.6, tr: 'whip', draw(ctx, lt, t) {
  apartment(ctx, t); push(ctx, lt, 1.7, .07); drift(ctx, t, 3);
  coinRain(ctx, t, 7);
  const drop = backOut(clamp(lt / .5));
  shipBox(ctx, 255, 730 + (1 - drop) * -260, .92, Math.sin(t * 2.4) * .03);
  priceTag(ctx, 770, 700, '$54', CORAL, .22 + Math.sin(t * 5) * .06, backOut(clamp(inv(.35, .8, lt))));
  drawMilo(ctx, { x: 515, y: G, s: 720, t, face: 'worried', look: [.5, -.6], squash: lt < .45 ? Math.sin(lt / .45 * Math.PI) * .05 : 0, hands: [[-.34, -.78], [.34, -.78]] });
  drawBill(ctx, { x: 855, y: G, s: 400, t, face: 'o', look: [-.7, -.4], hands: [[-.36, -.84], [.36, -.84]] });
  hookBanner(ctx, ['FREE SHIPPING', "ISN'T FREE"], GREEN, lt);
}});
// 2 CART $42 phone UI
SHOTS.push({ start: 1.6, end: 4.0, tr: 'whip', draw(ctx, lt, t) {
  apartment(ctx, t); push(ctx, lt, 2.6, .05); drift(ctx, t, 4);
  phoneUI(ctx, 320, 720, .92, '$42', '$6', .84 * easeOut(clamp(lt / 1.1)), t);
  priceTag(ctx, 320, 330, '$42', TEAL, -.14, backOut(clamp(inv(.5, 1, lt))));
  drawMilo(ctx, { x: 700, y: G, s: 700, t, face: 'thinking', look: [-.8, -.35], hands: [[-.26, -.45], [.3, -.7]] });
  drawBill(ctx, { x: 930, y: G, s: 375, t, face: 'half', look: [-.7, -.4] });
}});
// 3 THRESHOLD $50 finish line
SHOTS.push({ start: 4.0, end: 6.08, tr: 'whip', draw(ctx, lt, t) {
  apartment(ctx, t); push(ctx, lt, 2.2, .05); drift(ctx, t, 4);
  // dashed finish tape across set at y=470 with $50 flag
  ctx.save(); ctx.setLineDash([34, 22]); line(ctx, 40, 470, 1040, 470, 16, GREEN); ctx.restore();
  [120, 960].forEach(x => { line(ctx, x, 470, x, 700, 12, NAVY); });
  const fk = backOut(clamp(lt / .45));
  ctx.save(); ctx.translate(540, 395); ctx.scale(fk, fk);
  rrect(ctx, -150, -62, 300, 124, 22); fillStroke(ctx, GREEN, 8, NAVY);
  text(ctx, 'FREE $50', 0, 4, 66, '#fff', '#111', 9); ctx.restore();
  const x = kf(lt, [[0, 300], [1.5, 470], [2.2, 478]]);
  drawMilo(ctx, { x, y: G, s: 705, t, walk: lt < 1.5 ? lt * 9 : 0, face: 'grin', look: [.6, -.7], hands: lt < 1.5 ? undefined : [[-.26, -.45], [.38, -.88]], lean: .05 });
  phoneUI(ctx, 855, 800, .58, '$42', '$6', .84, t);
  drawBill(ctx, { x: 150, y: G, s: 380, t, face: 'o', look: [.7, -.6], hands: [[-.36, -.84], [.36, -.84]] });
}});
// 4 ADD $12 CANDLE drops into box
SHOTS.push({ start: 6.08, end: 8.08, tr: 'whip', draw(ctx, lt, t) {
  apartment(ctx, t); push(ctx, lt, 2.4, .055); drift(ctx, t, 4);
  shipBox(ctx, 560, 905, .95, 0, 'FREE');
  const fall = easeIn(clamp(inv(.7, 1.35, lt)));
  candle(ctx, 560, lerp(360, 760, fall), 1.25, t, 1);
  if (lt > 1.35 && lt < 1.8) burst(ctx, 560, 640, 120 * (1.8 - lt), 11, GREEN, 4);
  priceTag(ctx, 790, 560, '$12', CORAL, .18, backOut(clamp(inv(1.3, 1.75, lt))));
  text(ctx, 'TOTAL $54', 560, 420, 64, NAVY, '#fff', 10);
  drawMilo(ctx, { x: 255, y: G, s: 700, t, face: lt > 1.35 ? 'delighted' : 'grin', look: [.8, -.55], squash: lt > 1.35 && lt < 1.7 ? Math.sin((lt - 1.35) / .35 * Math.PI) * .05 : 0, hands: [[-.3, -.6], [.38, -.86]] });
  drawBill(ctx, { x: 905, y: G, s: 390, t, face: 'half', look: [-.7, -.5], hands: [[-.3, -.55], [.3, -.55]] });
}});
// 5 PATTERN INTERRUPT: scent swirls, Milo recoils, candle army
SHOTS.push({ start: 8.08, end: 10.08, tr: 'cut', draw(ctx, lt, t) {
  apartment(ctx, t); push(ctx, lt, 2.3, .06); drift(ctx, t, 5);
  [[145, 985, .75], [240, 1015, .6], [705, 1015, .6]].forEach(([x, y, s], i) => candle(ctx, x, y, s, t + i, 1));
  candle(ctx, 600, 800, 1.7, t, 1);
  // scent swirls
  for (let i = 0; i < 3; i++) {
    ctx.save(); ctx.globalAlpha = .75; ctx.strokeStyle = PINK; ctx.lineWidth = 13; ctx.lineCap = 'round';
    ctx.beginPath();
    for (let k = 0; k <= 24; k++) { const p = k / 24, px = 600 + Math.sin(p * 9 + t * 4 + i * 2) * (40 + p * 130) + (i - 1) * 90, py = 560 - p * 230;
      k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
    ctx.stroke(); ctx.restore();
  }
  if (lt < .5) burst(ctx, 600, 560, 170 * (1 - lt), 11, PINK, 6);
  drawMilo(ctx, { x: 330, y: G, s: 710, t, face: 'shocked', look: [.8, -.5], lean: -.07, squash: lt < .5 ? -Math.sin(lt / .5 * Math.PI) * .06 : 0, hands: [[-.3, -.8], [.3, -.62]] });
  sweat(ctx, 455, 560, 26, clamp(inv(.4, .9, lt)));
  drawBill(ctx, { x: 905, y: G, s: 385, t, face: 'shocked', look: [-.6, -.6], hands: [[-.4, -.88], [.4, -.88]] });
}});
// 6 ZERO = WINNING trophy confetti
SHOTS.push({ start: 10.08, end: 12.88, tr: 'whip', draw(ctx, lt, t) {
  apartment(ctx, t); push(ctx, lt, 2.7, .05); drift(ctx, t, 4);
  confetti(ctx, lt, 11);
  const tk = backOut(clamp(inv(.3, .85, lt)));
  ctx.save(); ctx.translate(645, 555 + Math.sin(t * 3) * 10); ctx.scale(tk, tk);
  ctx.beginPath(); ctx.moveTo(-95, -110); ctx.lineTo(95, -110); ctx.lineTo(70, 30); ctx.quadraticCurveTo(0, 85, -70, 30); ctx.closePath();
  fillStroke(ctx, '#ffd23a', 8, NAVY);
  [-1, 1].forEach(sd => { ctx.beginPath(); ctx.arc(sd * 118, -62, 42, sd > 0 ? -1.2 : Math.PI - 1.9, sd > 0 ? 1.9 : Math.PI + 1.2); ctx.lineWidth = 15; ctx.strokeStyle = NAVY; ctx.stroke(); });
  line(ctx, 0, 70, 0, 125, 20, NAVY); rrect(ctx, -70, 122, 140, 34, 10); fillStroke(ctx, NAVY, 6, NAVY);
  text(ctx, '$0', 0, -28, 82, NAVY, '#fff', 9); ctx.restore();
  text(ctx, 'SHIPPING $0', 595, 815, 56, GREEN, '#fff', 10);
  sparkles(ctx, t, [[400, 420, 30], [800, 460, 26], [600, 330, 24]]);
  drawMilo(ctx, { x: 300, y: G, s: 715, t, face: 'delighted', look: [.7, -.65], hands: [[-.32, -.84], [.3, -.78]] });
  drawBill(ctx, { x: 905, y: G, s: 395, t, face: 'happy', look: [-.6, -.6], hands: [[-.38, -.88], [.38, -.88]] });
}});
// 7 PAYING $6 = LOSING rain cloud contrast
SHOTS.push({ start: 12.88, end: 15.68, tr: 'whip', draw(ctx, lt, t) {
  apartment(ctx, t, clamp(lt / .5)); push(ctx, lt, 2.7, .05); drift(ctx, t, 3);
  drawCloud(ctx, 470, 430, 115, 3, .95);
  for (let i = 0; i < 14; i++) {
    const rx = 330 + (i * 47) % 300, ry = 520 + ((t * 420 + i * 90) % 300);
    line(ctx, rx, ry, rx - 14, ry + 44, 8, '#8fd8ff');
  }
  const cx = kf(lt, [[0, 620], [1.8, 880], [2.7, 895]]);
  drawCoin(ctx, cx, 760 + Math.sin(t * 4) * 12, 62, '$6');
  text(ctx, 'SHIPPING $6', 470, 900, 58, CORAL, '#fff', 10);
  drawMilo(ctx, { x: 470, y: G, s: 705, t, face: 'worried', look: [.75, -.3], hands: [[-.3, -.6], [.38, -.72]] });
  drawBill(ctx, { x: 880, y: G, s: 390, t, face: 'half', look: [-.6, -.4], hands: [[-.4, -.7], [.4, -.7]] });
}});
// 8 THRESHOLD PSYCHOLOGY magnet pulls coins
SHOTS.push({ start: 15.68, end: 19.2, tr: 'whip', draw(ctx, lt, t) {
  apartment(ctx, t); push(ctx, lt, 2.7, .055); drift(ctx, t, 4);
  // giant magnet labeled FREE
  ctx.save(); ctx.translate(720, 520); ctx.rotate(Math.sin(t * 2.2) * .05);
  ctx.beginPath(); ctx.arc(0, 0, 150, Math.PI, TAU); ctx.lineTo(150, 130); ctx.lineTo(62, 130); ctx.lineTo(62, 0);
  ctx.arc(0, 0, 62, 0, Math.PI, true); ctx.lineTo(-62, 130); ctx.lineTo(-150, 130); ctx.closePath();
  fillStroke(ctx, CORAL, 9, NAVY);
  rrect(ctx, -150, 78, 88, 52, 8); fillStroke(ctx, '#fff8ea', 6, NAVY);
  rrect(ctx, 62, 78, 88, 52, 8); fillStroke(ctx, '#fff8ea', 6, NAVY);
  text(ctx, 'FREE', 0, -78, 58, '#fff', '#111', 9); ctx.restore();
  // coins + candle sliding toward magnet
  for (let i = 0; i < 5; i++) {
    const p = clamp(inv(i * .22, i * .22 + 1.5, lt));
    drawCoin(ctx, lerp(180 + i * 55, 640, ease(p)), lerp(880 - i * 40, 680, ease(p)) + Math.sin(t * 5 + i) * 8, 34);
  }
  candle(ctx, lerp(300, 560, ease(clamp(inv(.6, 2.1, lt)))), 950, .85, t, 1);
  drawMilo(ctx, { x: 300, y: G, s: 700, t, face: 'shocked', look: [.85, -.55], lean: .06, hands: [[-.34, -.7], [.4, -.8]] });
  drawBill(ctx, { x: 925, y: G, s: 390, t, face: 'smug', look: [-.6, -.6], hands: [[-.38, -.84], [.38, -.84]] });
}});
// 9 RECEIPT 81% stamp beat
SHOTS.push({ start: 19.2, end: 23.6, tr: 'whip', draw(ctx, lt, t) {
  apartment(ctx, t); push(ctx, lt, 4.7, .045); drift(ctx, t, 4);
  const k = easeOut(clamp(inv(.5, 1.5, lt)));
  rrect(ctx, 470, 880 - 470 * k, 165, 470 * k, 18); fillStroke(ctx, GREEN, 7, NAVY);
  text(ctx, '81%', 552, 880 - 470 * k - 62, 92, GREEN, '#fff', 11);
  text(ctx, 'SAID YES', 525, 950, 46, NAVY, '#fff', 7);
  sparkles(ctx, t, [[250, 420, 26], [700, 380, 24]]);
  drawCoin(ctx, 250, 700 + Math.sin(t * 4) * 10, 40);
  drawCoin(ctx, 340, 820 + Math.cos(t * 3.4) * 10, 32);
  stampBeat(ctx, 855, 640, clamp(inv(1.2, 2.2, lt)), GREEN, .82);
  drawMilo(ctx, { x: 300, y: G, s: 690, t, face: lt > 1.44 ? 'shocked' : 'thinking', look: [.8, -.6], hands: [[-.26, -.45], [.34, -.84]] });
  drawBill(ctx, { x: 720, y: G, s: 395, t, face: 'smug', look: [.55, -.6], squash: lt > 1.7 && lt < 2.0 ? -.07 : 0, hands: [[-.3, -.55], [.4, -.92]] });
}});
// 10 SOURCE clipboard 2103 shoppers
SHOTS.push({ start: 23.6, end: 28.48, tr: 'whip', draw(ctx, lt, t) {
  apartment(ctx, t); push(ctx, lt, 3.6, .045); drift(ctx, t, 4);
  ctx.save(); ctx.translate(560, 650); ctx.rotate(-.03 + Math.sin(t * 1.8) * .012);
  rrect(ctx, -215, -285, 430, 570, 24); fillStroke(ctx, '#8a5a33', 8, NAVY);
  rrect(ctx, -185, -245, 370, 510, 16); fillStroke(ctx, '#fffdf6', 6, NAVY);
  rrect(ctx, -80, -315, 160, 64, 18); fillStroke(ctx, '#c9ced6', 6, NAVY);
  text(ctx, '2024', 0, -165, 66, NAVY, null, 0);
  text(ctx, 'SURVEY', 0, -95, 52, GREEN, '#fff', 8);
  text(ctx, '2,103', 0, 15, 104, NAVY, '#fff', 10);
  text(ctx, 'US SHOPPERS', 0, 105, 46, NAVY, null, 0);
  [165, 210].forEach((yy, i) => line(ctx, -130, yy, 130 - i * 45, yy, 9, '#a7b0bf'));
  ctx.restore();
  drawMilo(ctx, { x: 235, y: G, s: 690, t, face: 'thinking', look: [.8, -.5], hands: [[-.26, -.45], [.34, -.8]] });
  drawBill(ctx, { x: 890, y: G, s: 395, t, face: 'smug', look: [-.65, -.55], hands: [[-.38, -.86], [.38, -.86]] });
}});
// 11 TWIST compare totals $48 vs $54 (silence beat before)
SHOTS.push({ start: 28.48, end: 31.84, tr: 'whip', draw(ctx, lt, t) {
  apartment(ctx, t); push(ctx, lt, 3.6, .05); drift(ctx, t, 3);
  const k1 = backOut(clamp(inv(.25, .8, lt))), k2 = backOut(clamp(inv(.7, 1.25, lt)));
  ctx.save(); ctx.translate(405, 575); ctx.scale(k1, k1); receiptPaper(ctx, 0, 0, 290, 395, -.04, 0);
  text(ctx, '$42+$6', 0, -95, 54, NAVY, '#fff', 8); text(ctx, '$48', 0, 55, 96, GREEN, '#fff', 11); ctx.restore();
  ctx.save(); ctx.translate(740, 575); ctx.scale(k2, k2); receiptPaper(ctx, 0, 0, 290, 395, .04, 0);
  text(ctx, '$42+$12', 0, -95, 54, NAVY, '#fff', 8); text(ctx, '$54', 0, 55, 96, CORAL, '#fff', 11); ctx.restore();
  if (lt > 1.7) { const ck = backOut(clamp(inv(1.7, 2.1, lt)));
    ctx.save(); ctx.translate(405, 335); ctx.scale(ck, ck); circle(ctx, 0, 0, 52); fillStroke(ctx, GREEN, 7, NAVY);
    ctx.beginPath(); ctx.moveTo(-26, 2); ctx.lineTo(-7, 24); ctx.lineTo(30, -22); ctx.lineWidth = 14; ctx.strokeStyle = '#fff'; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore(); }
  drawMilo(ctx, { x: 190, y: G, s: 640, t, face: lt > 1.7 ? 'delighted' : 'thinking', look: [.4, -.65], hands: [[-.2, -.42], [.28, -.52]] });
  drawBill(ctx, { x: 855, y: G, s: 385, t, face: 'smug', look: [-.65, -.6], hands: [[-.38, -.86], [.38, -.86]] });
}});
// 12 LOOP rhyme with hook, brighter, Bill stamps
SHOTS.push({ start: 31.84, end: 35.19, tr: 'whip', draw(ctx, lt, t) {
  apartment(ctx, t); push(ctx, lt, 3.6, .06); drift(ctx, t, 3);
  if (lt > 2.1) confetti(ctx, lt - 2.1, 8);
  const bx = kf(lt, [[0, 400], [1.6, 255], [3.6, 250]]);
  shipBox(ctx, bx, 700, .82, -.06, 'FREE');
  priceTag(ctx, bx + 200, 500, '$54', CORAL, .22 + Math.sin(t * 5) * .05, .9);
  drawMilo(ctx, { x: 470, y: G, s: 720, t, face: lt > 1.3 ? 'delighted' : 'grin', look: [.45, -.35], thumb: lt > 1.3, hands: [[-.26, -.42], [.34, -.84]] });
  const stampK = clamp(inv(2.2, 3.2, lt));
  drawBill(ctx, { x: 860, y: G, s: 400, t, face: 'happy', look: [-.6, -.5], squash: stampK > .4 && stampK < .75 ? -.07 : 0, hands: [[-.38, -.9], [.38, -.9]] });
  stampBeat(ctx, 645, 905, stampK, GREEN, .6);
}});
