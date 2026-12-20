// EP16 Dreams delete themselves (dream recall) — Quality Bible. Brain sky #8fd8ff.
// Bedroom 3am / dream set: night window, moon, alarm clock, dream bubble dissolving into pixels.
window.KEYWORDS = new Set(['dreams','delete','themselves','3','breakfast','vanished','recall','15854','16','2021','54%','46%','notebook','receipt']);
window.KW_COLOR = '#8fd8ff';
const SHOTS = [];
const G = 1120, SKY = '#8fd8ff';
const T = [0.0, 1.52, 5.04, 8.48, 11.36, 14.56, 18.72, 22.4, 25.84, 28.96, 31.84, 34.96, 38.05];
const push = (ctx, lt, dur, amt = .05) => { const k = 1 + amt * easeOut(clamp(lt / dur)); ctx.translate(540, 860); ctx.scale(k, k); ctx.translate(-540, -860); };
const drift = (ctx, t, a = 6) => ctx.translate(Math.sin(t * .9) * a, Math.cos(t * .7) * a * .6);

function bedroom(ctx, t, mode = 'night') {
  const wall = mode === 'night' ? '#2b3560' : mode === 'dawn' ? '#7a6a9e' : '#fdf3df';
  const floor = mode === 'night' ? '#3d4470' : mode === 'dawn' ? '#8a7a8e' : '#f3d9ae';
  bgRoom(ctx, wall, floor);
  layer(ctx, Math.sin(t * .9) * -7, 0, () => {
    // window with moon/sun + stars
    rrect(ctx, 90, 290, 300, 380, 18); fillStroke(ctx, mode === 'day' ? '#cdeffd' : '#141c3d', 9, NAVY);
    if (mode !== 'day') {
      const r = rng(7);
      for (let i = 0; i < 26; i++) { const x = 115 + r() * 250, y = 315 + r() * 330; star5(ctx, x, y, 5 + r() * 7, t * .4 + i, '#ffeeb0'); }
      circle(ctx, 300, 390, 52); fillStroke(ctx, '#fff3b0', 6, NAVY);
      circle(ctx, 322, 378, 46); ctx.fillStyle = '#141c3d'; ctx.fill();
    } else {
      circle(ctx, 300, 390, 50); fillStroke(ctx, '#ffd23a', 6, NAVY);
      drawCloud(ctx, 190, 520, .55, 3, .95);
    }
    line(ctx, 240, 290, 240, 670, 8, NAVY); line(ctx, 90, 480, 390, 480, 8, NAVY);
    // picture: sheep
    picture(ctx, 800, 300, 190, 230, TEAL);
    ellipse(ctx, 895, 415, 52, 38); fillStroke(ctx, '#fff', 6, NAVY);
    circle(ctx, 945, 405, 20); fillStroke(ctx, NAVY, 5, NAVY);
    text(ctx, 'Z z', 850, 345, 40, mode === 'day' ? NAVY : '#fff', null, 0);
    // nightstand + lamp right
    rrect(ctx, 800, 720, 220, 180, 14); fillStroke(ctx, '#b07a45', 7, NAVY);
    line(ctx, 820, 790, 1000, 790, 6, 'rgba(29,42,74,.4)');
    circle(ctx, 910, 835, 10); ctx.fillStyle = NAVY; ctx.fill();
    line(ctx, 910, 720, 910, 640, 10, NAVY);
    path(ctx, [[855, 645], [965, 645], [940, 565], [880, 565]]); fillStroke(ctx, mode === 'night' ? '#ffd98a' : '#f6c177', 7, NAVY);
    if (mode === 'night') { ctx.save(); ctx.globalAlpha = .16 + .04 * Math.sin(t * 3); circle(ctx, 910, 610, 150); ctx.fillStyle = '#ffd98a'; ctx.fill(); ctx.restore(); }
  });
  // foreground bed corners (sides only, caption band clear)
  [[-40, 1], [1120, -1]].forEach(([x, s]) => {
    contactShadow(ctx, x + s * -70, 1275, 130);
    rrect(ctx, Math.min(x, x - s * 230), 1095, 230, 190, 40); fillStroke(ctx, '#5b7fd4', 8, NAVY);
    rrect(ctx, Math.min(x, x - s * 230) + 24, 1120, 182, 62, 28); fillStroke(ctx, '#fff8ea', 5, NAVY);
    rrect(ctx, Math.min(x, x - s * 230) + 10, 1185, 210, 26, 12); fillStroke(ctx, SKY, 4, NAVY);
  });
  ellipse(ctx, 540, 1185, 400, 52); ctx.fillStyle = mode === 'night' ? 'rgba(143,216,255,.22)' : 'rgba(143,216,255,.35)'; ctx.fill();
  ellipse(ctx, 540, 1185, 400, 52); ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(29,42,74,.35)'; ctx.stroke();
}
// dream bubble with a weird mini-scene (flying house / fish); alpha + dissolve pixels
function dreamBubble(ctx, x, y, s, alpha = 1, scene = 'house', dissolve = 0, t = 0) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.scale(s, s);
  circle(ctx, -95, 78, 26); fillStroke(ctx, '#eaf6ff', 6, NAVY);
  circle(ctx, -140, 122, 16); fillStroke(ctx, '#eaf6ff', 5, NAVY);
  ellipse(ctx, 0, 0, 215, 150); fillStroke(ctx, '#eaf6ff', 8, NAVY);
  ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, 205, 140, 0, 0, TAU); ctx.clip();
  ctx.fillStyle = '#bfe6ff'; ctx.fillRect(-215, -150, 430, 300);
  drawCloud(ctx, -120, 70, .6, 2, .9); drawCloud(ctx, 130, 85, .5, 5, .9);
  if (scene === 'house') {
    rrect(ctx, -72, -38, 144, 108, 10); fillStroke(ctx, '#fff3d6', 7, NAVY);
    path(ctx, [[-92, -38], [0, -112], [92, -38]]); fillStroke(ctx, CORAL, 7, NAVY);
    rrect(ctx, -24, 8, 48, 62, 8); fillStroke(ctx, TEAL, 6, NAVY);
    circle(ctx, -48, -8, 14); fillStroke(ctx, SKY, 5, NAVY); circle(ctx, 48, -8, 14); fillStroke(ctx, SKY, 5, NAVY);
    // wings
    [-1, 1].forEach(sd => { ctx.save(); ctx.translate(sd * 78, -20); ctx.rotate(sd * (-.5 + Math.sin(t * 6) * .18)); ellipse(ctx, sd * 42, 0, 52, 20, sd * .4); fillStroke(ctx, '#fff', 6, NAVY); ctx.restore(); });
  } else if (scene === 'fish') {
    ellipse(ctx, -10, 0, 105, 58); fillStroke(ctx, '#ffb03a', 7, NAVY);
    path(ctx, [[88, 0], [150, -52], [150, 52]]); fillStroke(ctx, CORAL, 7, NAVY);
    circle(ctx, -62, -14, 11); ctx.fillStyle = NAVY; ctx.fill();
    ctx.beginPath(); ctx.arc(-78, 12, 18, .3, Math.PI - .6); ctx.lineWidth = 6; ctx.strokeStyle = NAVY; ctx.lineCap = 'round'; ctx.stroke();
    // umbrella
    ctx.beginPath(); ctx.arc(-10, -78, 78, Math.PI, 0); ctx.closePath(); fillStroke(ctx, TEAL, 7, NAVY);
    line(ctx, -10, -78, -10, -30, 7, NAVY);
    [-60, 0, 60].forEach(dx => line(ctx, dx - 10, -128, dx - 26, -96, 5, SKY));
  }
  ctx.restore();
  ellipse(ctx, 0, 0, 215, 150); ctx.lineWidth = 8; ctx.strokeStyle = NAVY; ctx.stroke();
  ctx.restore();
  if (dissolve > 0) {
    const r = rng(11);
    for (let i = 0; i < 42; i++) {
      const px = x + (r() - .5) * 480 * s + dissolve * (90 + r() * 190);
      const py = y + (r() - .5) * 330 * s - dissolve * r() * 130 + Math.sin(t * 4 + i) * 6;
      const a = clamp(dissolve * 1.6 - r() * .5) * alpha; if (a <= 0) continue;
      ctx.save(); ctx.globalAlpha = a; ctx.translate(px, py); ctx.rotate(r() * TAU + t);
      const sz = (7 + r() * 15) * s * (1 - dissolve * .35);
      rrect(ctx, -sz / 2, -sz / 2, sz, sz, 3); fillStroke(ctx, [SKY, '#fff', '#ffd98a', PINK][i % 4], 3, NAVY);
      ctx.restore();
    }
  }
}
function alarmClock(ctx, x, y, s, label = '3:00', ring = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(ring ? Math.sin(ring * 40) * .05 : 0);
  [-1, 1].forEach(sd => { circle(ctx, sd * 72, -82, 34); fillStroke(ctx, '#ffd23a', 6, NAVY); line(ctx, sd * 40, 92, sd * 66, 132, 12, NAVY); });
  circle(ctx, 0, 0, 105); fillStroke(ctx, '#fff8ea', 9, CORAL);
  text(ctx, label, 0, 6, 64, NAVY, null, 0);
  text(ctx, 'AM', 0, 58, 34, CORAL, null, 0);
  ctx.restore();
}
function pctBar(ctx, x, y, w, pct, col, k, label) {
  rrect(ctx, x - w / 2, y - 52, w, 104, 26); fillStroke(ctx, '#e9e2d2', 8, NAVY);
  const fw = Math.max(0, (w - 16) * pct / 100 * k);
  if (fw > 8) { rrect(ctx, x - w / 2 + 8, y - 44, fw, 88, 20); fillStroke(ctx, col, 0); }
  text(ctx, pct + '%', x, y - 118, 104, col === SKY ? '#1d7fb8' : col, '#fff', 12);
  if (label) text(ctx, label, x, y + 108, 44, NAVY, '#fff', 8);
}
function crowd(ctx, cx, cy, n, lt, cols = 10) {
  const colsArr = ['#f4a7b9', SKY, '#ffd98a', '#b5e3c8'];
  for (let i = 0; i < n; i++) {
    const x = cx + (i % cols - (cols - 1) / 2) * 66, y = cy + Math.floor(i / cols) * 64;
    const k = backOut(clamp(inv(.25 + i * .03, .55 + i * .03, lt))); if (k <= 0) continue;
    ctx.save(); ctx.translate(x, y + Math.sin(lt * 3 + i) * 3); ctx.scale(k, k);
    circle(ctx, 0, 0, 26); fillStroke(ctx, colsArr[i % 4], 5, NAVY);
    [-1, 1].forEach(sd => { circle(ctx, sd * 9, -3, 4); ctx.fillStyle = NAVY; ctx.fill(); });
    ctx.beginPath(); ctx.arc(0, 8, 10, .4, Math.PI - .4); ctx.lineWidth = 4; ctx.strokeStyle = NAVY; ctx.lineCap = 'round'; ctx.stroke();
    ctx.restore();
  }
}

// 1 HOOK: dream bubble already dissolving over shocked Milo + banner
SHOTS.push({ start: T[0], end: T[1], tr: 'whip', draw(ctx, lt, t) {
  bedroom(ctx, t, 'night'); push(ctx, lt, T[1] - T[0], .07); drift(ctx, t, 3);
  const dis = clamp(inv(.15, 1.7, lt)) * .85;
  dreamBubble(ctx, 645, 665 + Math.sin(t * 4) * 8, 1.0, 1 - dis * .35, 'house', dis, t);
  drawMilo(ctx, { x: 300, y: G, s: 675, t, face: 'shocked', look: [.7, -.85], squash: lt < .3 ? Math.sin(lt / .3 * Math.PI) * .05 : 0, hands: [[-.36, -.8], [.36, -.8]] });
  drawBill(ctx, { x: 890, y: G, s: 385, t, face: 'o', look: [-.7, -.7], hands: [[-.36, -.8], [.36, -.8]] });
  hookBanner(ctx, ['DREAMS DELETE', 'THEMSELVES'], SKY, lt);
}});
// 2 WAKE 3AM: alarm, pounding heart, dream crystal clear
SHOTS.push({ start: T[1], end: T[2], tr: 'whip', draw(ctx, lt, t) {
  bedroom(ctx, t, 'night'); push(ctx, lt, T[2] - T[1], .05); drift(ctx, t, 4);
  dreamBubble(ctx, 655, 500 + Math.sin(t * 3.4) * 8, 1.0, 1, 'house', 0, t);
  const ak = backOut(clamp(inv(.2, .65, lt)));
  if (ak > 0) alarmClock(ctx, 195, 480, ak * .95, '3:00', lt);
  const hb = 1 + Math.max(0, Math.sin(t * 7)) * .16;
  ctx.save(); ctx.translate(138, 715); ctx.scale(hb * .85, hb * .85);
  path(ctx, [[0, 52], [-58, -8], [-38, -52], [0, -26], [38, -52], [58, -8]]); fillStroke(ctx, CORAL, 7, NAVY);
  ctx.restore();
  drawMilo(ctx, { x: 360, y: G, s: 650, t, face: 'shocked', look: [.8, -.7], hands: [[-.34, -.85], [.34, -.85]] });
  drawBill(ctx, { x: 870, y: G, s: 390, t, face: 'o', look: [-.6, -.75], hands: [[-.36, -.8], [.36, -.8]] });
  text(ctx, 'CRYSTAL CLEAR', 645, 725, 38, SKY, '#111', 8);
}});
// 3 BREAKFAST: sun up, one weird image left, rest ghosted
SHOTS.push({ start: T[2], end: T[3], tr: 'whip', draw(ctx, lt, t) {
  bedroom(ctx, t, 'day'); push(ctx, lt, T[3] - T[2], .05); drift(ctx, t, 4);
  dreamBubble(ctx, 330, 470, .62, .22, 'house', .55, t);
  dreamBubble(ctx, 770, 470, .62, .16, 'house', .7, t);
  const fk = backOut(clamp(inv(.7, 1.2, lt)));
  if (fk > 0) dreamBubble(ctx, 550, 560 + Math.sin(t * 3.6) * 7, .88 * fk, 1, 'fish', 0, t);
  // breakfast tray foreground center-low (above caption band)
  rrect(ctx, 330, 1010, 420, 34, 14); fillStroke(ctx, '#b07a45', 7, NAVY);
  ellipse(ctx, 455, 995, 78, 24); fillStroke(ctx, '#fff', 6, NAVY);
  rrect(ctx, 415, 945, 82, 52, 16); fillStroke(ctx, '#f6c177', 6, NAVY);
  circle(ctx, 455, 968, 17); fillStroke(ctx, '#ffd23a', 5, NAVY);
  rrect(ctx, 585, 940, 64, 70, 10); fillStroke(ctx, CORAL, 6, NAVY);
  ctx.beginPath(); ctx.arc(662, 975, 24, -1.2, 1.2); ctx.lineWidth = 9; ctx.strokeStyle = NAVY; ctx.stroke();
  text(ctx, 'ONE IMAGE LEFT', 580, 775, 40, '#1d7fb8', '#fff', 8);
  drawMilo(ctx, { x: 270, y: G, s: 640, t, face: 'thinking', look: [.7, -.6], hands: [[-.26, -.45], [.3, -.75]] });
  drawBill(ctx, { x: 845, y: G, s: 390, t, face: 'half', look: [-.65, -.6] });
}});
// 4 VANISHED + pattern interrupt (pixel slam ~8.8s abs): trash can eats the dream
SHOTS.push({ start: T[3], end: T[4], tr: 'cut', draw(ctx, lt, t) {
  bedroom(ctx, t, 'dawn'); push(ctx, lt, T[4] - T[3], .055); drift(ctx, t, 4);
  const slamAt = Math.max(.55, 8.8 - T[3]);
  const slam = backOut(clamp(inv(slamAt, slamAt + .45, lt)));
  const dis = clamp(inv(.2, slamAt + .5, lt));
  dreamBubble(ctx, 540, 500 + Math.sin(t * 4) * 7, .98 - dis * .3, 1 - dis * .8, 'fish', dis, t);
  if (slam > 0 && lt < slamAt + .85) burst(ctx, 540, 500, 225 * slam * (1 - clamp(inv(slamAt + .3, slamAt + .85, lt)) * .5), 12, SKY, 4);
  // trash can below bubble
  const tk = backOut(clamp(inv(.35, .8, lt)));
  if (tk > 0) { ctx.save(); ctx.translate(540, 855); ctx.scale(tk, tk); ctx.rotate(slam > 0 && lt < slamAt + .5 ? Math.sin((lt - slamAt) * 22) * .05 : 0);
    path(ctx, [[-105, -95], [105, -95], [82, 105], [-82, 105]]); fillStroke(ctx, '#9fb3c8', 8, NAVY);
    rrect(ctx, -122, -128, 244, 38, 14); fillStroke(ctx, NAVY, 6, NAVY);
    [-52, 0, 52].forEach(dx => line(ctx, dx, -70, dx * .8, 78, 8, 'rgba(29,42,74,.45)'));
    text(ctx, 'DELETED', 0, 18, 40, '#fff', '#111', 7);
    ctx.restore(); }
  drawMilo(ctx, { x: 260, y: G, s: 645, t, face: slam > .4 ? 'shocked' : 'thinking', look: [.75, -.65], squash: lt > slamAt && lt < slamAt + .4 ? -Math.sin((lt - slamAt) / .4 * Math.PI) * .05 : 0, hands: [[-.34, -.85], [.34, -.85]] });
  drawBill(ctx, { x: 845, y: G, s: 390, t, face: slam > .4 ? 'shocked' : 'half', look: [-.65, -.6], hands: [[-.38, -.85], [.38, -.85]] });
}});
// 5 NAME IT: Bill's board DREAM RECALL
SHOTS.push({ start: T[4], end: T[5], tr: 'whip', draw(ctx, lt, t) {
  bedroom(ctx, t, 'night'); push(ctx, lt, T[5] - T[4], .045); drift(ctx, t, 3);
  const k = backOut(clamp(inv(.2, .7, lt)));
  ctx.save(); ctx.translate(540, 520); ctx.scale(Math.max(.01, k), Math.max(.01, k)); ctx.translate(-540, -520);
  rrect(ctx, 140, 300, 800, 360, 26); fillStroke(ctx, NAVY, 9, NAVY);
  rrect(ctx, 140, 300, 800, 34, 16); ctx.fillStyle = SKY; ctx.fill();
  text(ctx, 'DREAM', 565, 425, 96, '#fff', '#111', 10);
  text(ctx, 'RECALL', 565, 535, 96, SKY, '#111', 10);
  line(ctx, 320, 605, 800, 605, 8, 'rgba(255,255,255,.5)');
  ctx.restore();
  dreamBubble(ctx, 250, 815 + Math.sin(t * 4) * 6, .48, .95, 'fish', 0, t);
  drawMilo(ctx, { x: 330, y: G, s: 615, t, face: 'thinking', look: [.45, -.75], hands: [[-.26, -.45], [.3, -.75]] });
  drawBill(ctx, { x: 775, y: G, s: 410, t, face: 'smug', look: [-.5, -.7], hands: [[-.4, -.9], [.4, -.9]] });
}});
// 6 SURVEY: 15,854 adults (crowd pops in)
SHOTS.push({ start: T[5], end: T[6], tr: 'whip', draw(ctx, lt, t) {
  bedroom(ctx, t, 'day'); push(ctx, lt, T[6] - T[5], .045); drift(ctx, t, 4);
  const k = backOut(clamp(inv(.15, .6, lt)));
  ctx.save(); ctx.translate(540, 430); ctx.scale(Math.max(.01, k), Math.max(.01, k));
  rrect(ctx, -330, -105, 660, 210, 28); fillStroke(ctx, '#fff', 8, NAVY);
  text(ctx, '15,854', 0, -28, 104, '#1d7fb8', '#fff', 10);
  text(ctx, 'ADULTS ASKED', 0, 58, 44, NAVY, null, 0);
  ctx.restore();
  crowd(ctx, 465, 655, 40, lt, 10);
  drawMilo(ctx, { x: 855, y: G, s: 620, t, face: 'thinking', look: [-.7, -.5], hands: [[-.3, -.7], [.26, -.45]] });
  drawBill(ctx, { x: 235, y: G, s: 380, t, face: 'o', look: [.6, -.55], hands: [[-.36, -.8], [.36, -.8]] });
}});
// 7 16 COUNTRIES, 2021: globe with pins
SHOTS.push({ start: T[6], end: T[7], tr: 'whip', draw(ctx, lt, t) {
  bedroom(ctx, t, 'night'); push(ctx, lt, T[7] - T[6], .05); drift(ctx, t, 4);
  const k = backOut(clamp(inv(.15, .65, lt)));
  ctx.save(); ctx.translate(540, 540); ctx.scale(Math.max(.01, k), Math.max(.01, k)); ctx.rotate(Math.sin(t * .8) * .03);
  circle(ctx, 0, 0, 225); fillStroke(ctx, '#bfe6ff', 9, NAVY);
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 216, 0, TAU); ctx.clip();
  [[-110, -80, 95, 62], [70, -120, 110, 70], [-40, 60, 80, 105], [125, 55, 78, 60], [-165, 40, 60, 48]].forEach(([x, y, rx, ry]) => { ellipse(ctx, x, y, rx, ry, .4); fillStroke(ctx, '#7ed6a5', 6, NAVY); });
  [-150, -75, 0, 75, 150].forEach(dx => { ctx.beginPath(); ctx.ellipse(0, 0, Math.abs(dx) + 8, 216, 0, 0, TAU); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(29,42,74,.3)'; ctx.stroke(); });
  ctx.restore();
  circle(ctx, 0, 0, 225); ctx.lineWidth = 9; ctx.strokeStyle = NAVY; ctx.stroke();
  const r = rng(23);
  for (let i = 0; i < 16; i++) {
    const a = r() * TAU, rr = 40 + r() * 155, x = Math.cos(a) * rr, y = Math.sin(a) * rr * .92;
    const pk = backOut(clamp(inv(.5 + i * .07, .85 + i * .07, lt))); if (pk <= 0) continue;
    ctx.save(); ctx.translate(x, y); ctx.scale(pk, pk);
    circle(ctx, 0, -16, 15); fillStroke(ctx, CORAL, 5, NAVY);
    path(ctx, [[-10, -6], [10, -6], [0, 20]]); fillStroke(ctx, CORAL, 5, NAVY);
    circle(ctx, 0, -16, 6); ctx.fillStyle = '#fff'; ctx.fill();
    ctx.restore();
  }
  ctx.restore();
  drawMilo(ctx, { x: 265, y: G, s: 630, t, face: 'thinking', look: [.75, -.6], hands: [[-.26, -.45], [.32, -.8]] });
  drawBill(ctx, { x: 840, y: G, s: 390, t, face: 'smug', look: [-.65, -.6], hands: [[-.38, -.88], [.38, -.88]] });
  const tk = backOut(clamp(inv(1.1, 1.55, lt)));
  if (tk > 0) { ctx.save(); ctx.translate(572, 828); ctx.scale(tk, tk); ctx.rotate(-.03);
    rrect(ctx, -218, -44, 436, 88, 22); fillStroke(ctx, NAVY, 7, NAVY);
    text(ctx, '16 COUNTRIES · 2021', 0, 2, 37, '#fff', '#111', 8); ctx.restore(); }
}});
// 8 54% AT LEAST WEEKLY — stamp at the figure
SHOTS.push({ start: T[7], end: T[8], tr: 'whip', draw(ctx, lt, t) {
  bedroom(ctx, t, 'day'); push(ctx, lt, T[8] - T[7], .05); drift(ctx, t, 4);
  dreamBubble(ctx, 540, 420 + Math.sin(t * 3.6) * 7, .72, 1, 'house', 0, t);
  pctBar(ctx, 565, 725, 570, 54, SKY, easeOut(clamp(inv(.3, 1.5, lt))), 'WEEKLY RECALL');
  const stampK = clamp(inv(1.5, 2.5, lt));
  drawMilo(ctx, { x: 245, y: G, s: 630, t, face: stampK > .4 ? 'shocked' : 'thinking', look: [.7, -.55], hands: [[-.26, -.45], [.3, -.8]] });
  drawBill(ctx, { x: 875, y: G, s: 395, t, face: 'smug', look: [-.6, -.6], squash: stampK > .4 && stampK < .75 ? -.07 : 0, hands: [[-.3, -.55], [.4, -.92]] });
  stampBeat(ctx, 885, 520, stampK, SKY, .52);
}});
// 9 TWIST: 46% did not (silence beat before, in cues)
SHOTS.push({ start: T[8], end: T[9], tr: 'whip', draw(ctx, lt, t) {
  bedroom(ctx, t, 'dawn'); push(ctx, lt, T[9] - T[8], .06); drift(ctx, t, 3);
  dreamBubble(ctx, 540, 420 + Math.sin(t * 3.6) * 7, .72, .55, 'house', clamp(inv(.4, 2.2, lt)) * .8, t);
  pctBar(ctx, 565, 725, 570, 46, CORAL, easeOut(clamp(inv(.3, 1.5, lt))), 'NOT WEEKLY');
  if (lt > .5 && lt < 1.25) burst(ctx, 540, 720, 200 * (1 - (lt - .5) / .75) + 60, 11, CORAL, 6);
  drawMilo(ctx, { x: 245, y: G, s: 645, t, face: lt > .6 ? 'shocked' : 'smug', look: [.7, -.55], squash: lt > .6 && lt < 1.0 ? -Math.sin((lt - .6) / .4 * Math.PI) * .05 : 0, hands: [[-.34, -.85], [.34, -.85]] });
  drawBill(ctx, { x: 890, y: G, s: 395, t, face: 'shocked', look: [-.6, -.6], hands: [[-.38, -.85], [.38, -.85]] });
}});
// 10 NO RECEIPT FILED: empty filing cabinet, receipt with ?
SHOTS.push({ start: T[9], end: T[10], tr: 'whip', draw(ctx, lt, t) {
  bedroom(ctx, t, 'night'); push(ctx, lt, T[10] - T[9], .05); drift(ctx, t, 4);
  const k = backOut(clamp(inv(.2, .7, lt)));
  ctx.save(); ctx.translate(480, 640); ctx.scale(Math.max(.01, k), Math.max(.01, k));
  rrect(ctx, -185, -265, 370, 530, 20); fillStroke(ctx, '#9fb3c8', 8, NAVY);
  for (let i = 0; i < 3; i++) {
    const open = i === 1 ? easeOut(clamp(inv(.8, 1.5, lt))) : 0;
    rrect(ctx, -155, -225 + i * 168 + open * 26, 310, 140, 14); fillStroke(ctx, i === 1 ? '#eaf6ff' : '#c7d5e4', 6, NAVY);
    rrect(ctx, -55, -185 + i * 168 + open * 26, 110, 26, 12); fillStroke(ctx, NAVY, 4, NAVY);
    if (i === 1) text(ctx, 'EMPTY', 0, -78 + open * 26, 46, CORAL, '#fff', 7);
  }
  text(ctx, 'DREAMS', 0, -305, 48, SKY, '#111', 8);
  ctx.restore();
  const rk = backOut(clamp(inv(1.0, 1.5, lt)));
  if (rk > 0) { ctx.save(); ctx.translate(745, 540 + Math.sin(t * 3.4) * 8); ctx.scale(rk, rk); ctx.rotate(.07);
    receiptPaper(ctx, 0, 0, 240, 340, 0, 0);
    text(ctx, '?', 0, -20, 110, CORAL, '#fff', 10);
    ctx.restore(); }
  questionMarks(ctx, 745, 300, t, 3, SKY);
  drawMilo(ctx, { x: 252, y: G, s: 625, t, face: 'thinking', look: [.75, -.55], hands: [[-.26, -.45], [.3, -.75]] });
  drawBill(ctx, { x: 825, y: G, s: 395, t, face: 'half', look: [-.6, -.6], hands: [[-.38, -.8], [.38, -.8]] });
}});
// 11 FIX: notebook by the bed, write before breakfast
SHOTS.push({ start: T[10], end: T[11], tr: 'whip', draw(ctx, lt, t) {
  bedroom(ctx, t, 'dawn'); push(ctx, lt, T[11] - T[10], .05); drift(ctx, t, 4);
  alarmClock(ctx, 185, 440, .75, '7:00', 0);
  const k = backOut(clamp(inv(.25, .75, lt)));
  ctx.save(); ctx.translate(625, 600); ctx.scale(Math.max(.01, k), Math.max(.01, k)); ctx.rotate(-.04);
  rrect(ctx, -260, -300, 520, 600, 24); fillStroke(ctx, '#fff8ea', 9, NAVY);
  rrect(ctx, -260, -300, 64, 600, 24); fillStroke(ctx, CORAL, 6, NAVY);
  for (let i = 0; i < 7; i++) line(ctx, -150, -190 + i * 72, 205, -190 + i * 72, 6, 'rgba(29,42,74,.28)');
  text(ctx, 'DREAM LOG', 30, -245, 52, NAVY, null, 0);
  const dk = clamp(inv(.9, 2.4, lt));
  if (dk > 0) { ctx.save(); ctx.globalAlpha = dk; ctx.translate(30, 30); ctx.scale(.62, .62);
    ellipse(ctx, -10, 0, 105, 58); fillStroke(ctx, '#ffb03a', 7, NAVY);
    path(ctx, [[88, 0], [150, -52], [150, 52]]); fillStroke(ctx, CORAL, 7, NAVY);
    circle(ctx, -62, -14, 11); ctx.fillStyle = NAVY; ctx.fill();
    ctx.beginPath(); ctx.arc(-10, -78, 78, Math.PI, 0); ctx.closePath(); fillStroke(ctx, TEAL, 7, NAVY);
    line(ctx, -10, -78, -10, -30, 7, NAVY);
    ctx.restore(); }
  // pencil scribbling
  const px = 150 + Math.sin(t * 9) * 46, py = 215 + Math.cos(t * 11) * 12;
  ctx.save(); ctx.translate(px, py); ctx.rotate(.7);
  rrect(ctx, -16, -130, 32, 150, 8); fillStroke(ctx, '#ffd23a', 6, NAVY);
  path(ctx, [[-16, 20], [16, 20], [0, 58]]); fillStroke(ctx, '#f6c177', 6, NAVY);
  path(ctx, [[-6, 40], [6, 40], [0, 58]]); fillStroke(ctx, NAVY, 4, NAVY);
  ctx.restore();
  ctx.restore();
  drawMilo(ctx, { x: 285, y: G, s: 640, t, face: 'thinking', look: [.75, -.55], hands: [[-.26, -.45], [.34, -.8]] });
  drawBill(ctx, { x: 875, y: G, s: 390, t, face: 'smug', look: [-.6, -.6], hands: [[-.38, -.88], [.38, -.88]] });
}});
// 12 LOOP: hook framing, dream saved on the receipt, Bill stamps
SHOTS.push({ start: T[11], end: T[12], tr: 'whip', draw(ctx, lt, t) {
  bedroom(ctx, t, 'night'); push(ctx, lt, T[12] - T[11], .06); drift(ctx, t, 3);
  const save = ease(inv(.8, 2.4, lt));
  dreamBubble(ctx, 600, 640 + Math.sin(t * 4) * 8, .92 - save * .22, 1 - save * .25, 'house', (1 - save) * .5, t);
  if (lt > 2.2) confetti(ctx, lt - 2.2, 10);
  drawMilo(ctx, { x: 300, y: G, s: 675, t, face: lt > 1.2 ? 'delighted' : 'grin', look: [.55, -.6], thumb: lt > 1.2, hands: [[-.26, -.42], [.34, -.84]] });
  const stampK = clamp(inv(2.2, 3.1, lt));
  drawBill(ctx, { x: 890, y: G, s: 385, t, face: 'happy', look: [-.6, -.55], squash: stampK > .4 && stampK < .75 ? -.07 : 0, hands: [[-.38, -.9], [.38, -.9]] });
  stampBeat(ctx, 640, 960, stampK, SKY, .76);
}});
