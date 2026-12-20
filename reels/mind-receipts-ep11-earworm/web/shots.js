// EP11 Songs get stuck intentionally (earworms) — Brain Glitches sky #8fd8ff.
// Hook framing only: script never claims songs are designed to stick; brain replays.
window.KEYWORDS = new Set(['brain','replays','songs','jingle','loops','replaying','catchy','simple','recent','restart','unfinished','chorus','earworm','2012','89%','weekly','normal','ending','absorbed','fade','loop','receipt']);
window.KW_COLOR = '#8fd8ff';
const SHOTS = [];
const G = 1120, SKY = '#8fd8ff';
const push = (ctx, lt, dur, amt = .05) => { const k = 1 + amt * easeOut(clamp(lt / dur)); ctx.translate(540, 860); ctx.scale(k, k); ctx.translate(-540, -860); };
const drift = (ctx, t, a = 6) => ctx.translate(Math.sin(t * .9) * a, Math.cos(t * .7) * a * .6);

// ---------- music-note worm character (the earworm gag) ----------
function noteGlyph(ctx, x, y, s, col, rot = 0, alpha = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha = alpha; ctx.scale(s, s);
  ellipse(ctx, 0, 0, 34, 24, -.35); fillStroke(ctx, col, 6, NAVY);
  line(ctx, 30, -8, 30, -92, 11, NAVY); line(ctx, 30, -8, 30, -92, 6, col);
  ctx.beginPath(); ctx.moveTo(30, -92); ctx.quadraticCurveTo(78, -78, 66, -34); ctx.quadraticCurveTo(52, -62, 30, -58); ctx.closePath();
  fillStroke(ctx, col, 5, NAVY);
  ctx.restore();
}
// segmented worm whose head is a music note; wiggle + blink + grin, tiny sneakers
function earworm(ctx, x, y, s, t, o = {}) {
  const flip = o.flip || 1, alpha = o.alpha != null ? o.alpha : 1;
  if (alpha <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * flip, s); ctx.globalAlpha = alpha;
  ctx.rotate(o.rot || 0);
  const sq = o.squash || 0; ctx.scale(1 + sq, 1 - sq);
  const cols = [TEAL, '#35b6c4', SKY, '#b5e3c8'];
  for (let i = 4; i >= 1; i--) {
    const sx = -i * 52, sy = Math.sin(t * 9 - i * 1.15) * 15 + i * 4, r = 40 - i * 5;
    circle(ctx, sx, sy, r); fillStroke(ctx, cols[i - 1], 6, NAVY);
    ctx.beginPath(); ctx.arc(sx, sy, r * .62, -.7, .9); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(29,42,74,.35)'; ctx.stroke();
  }
  [-120, -52].forEach((sx, i) => {
    const step = Math.sin(t * 11 + i * Math.PI) * 10;
    ellipse(ctx, sx + step, 52, 30, 13); fillStroke(ctx, i ? CORAL : '#fff', 5, NAVY);
  });
  const hy = Math.sin(t * 9) * 10;
  ellipse(ctx, 18, hy, 62, 50, -.25); fillStroke(ctx, CORAL, 7, NAVY);
  ellipse(ctx, -2, hy - 18, 22, 12, -.4); ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.fill();
  line(ctx, 68, hy - 22, 68, hy - 150, 15, NAVY); line(ctx, 68, hy - 22, 68, hy - 150, 8, CORAL);
  ctx.beginPath(); ctx.moveTo(68, hy - 150); ctx.quadraticCurveTo(140, hy - 132, 122, hy - 62);
  ctx.quadraticCurveTo(102, hy - 104, 68, hy - 96); ctx.closePath(); fillStroke(ctx, MUSTARD, 6, NAVY);
  const blink = o.sleepy ? .92 : blinkAt(t + .7), look = o.look || [.5, -.2];
  [-1, 1].forEach(side => {
    const ex = 18 + side * 26, ey = hy - 8;
    ellipse(ctx, ex, ey, 15, 17 * (1 - blink * .88)); ctx.fillStyle = '#fff'; ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = NAVY; ctx.stroke();
    if (blink < .8) { circle(ctx, ex + look[0] * 6, ey + look[1] * 6, 7); ctx.fillStyle = NAVY; ctx.fill(); circle(ctx, ex + look[0] * 6 - 2, ey - 3, 2.5); ctx.fillStyle = '#fff'; ctx.fill(); }
    ctx.save(); ctx.translate(ex, ey - 30); ctx.rotate(side * (o.smug ? .3 : -.12));
    ctx.beginPath(); ctx.moveTo(-14, 2); ctx.quadraticCurveTo(0, -6, 14, 2); ctx.lineWidth = 6; ctx.strokeStyle = NAVY; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore();
  });
  ctx.lineWidth = 6; ctx.strokeStyle = NAVY; ctx.lineCap = 'round';
  if (o.sleepy) { ellipse(ctx, 20, hy + 26, 10, 12); fillStroke(ctx, '#5a1e24', 4, NAVY); }
  else { ctx.beginPath(); ctx.moveTo(-6, hy + 18); ctx.quadraticCurveTo(20, hy + 44, 48, hy + 14); ctx.quadraticCurveTo(20, hy + 26, -6, hy + 18); fillStroke(ctx, '#7a2630', 5, NAVY); }
  ellipse(ctx, -22, hy + 16, 13, 8); ctx.fillStyle = 'rgba(255,180,180,.65)'; ctx.fill();
  ctx.restore();
}
function noteTrail(ctx, t, pts, alpha = .9) {
  pts.forEach(([x, y, s, c], i) => noteGlyph(ctx, x + Math.sin(t * 2.4 + i * 1.7) * 12, y + Math.cos(t * 3 + i) * 14, s, c, Math.sin(t * 2 + i) * .18, alpha));
}
// circular staff loop with a gap (unfinished) that can close (gapK 1=open,0=closed)
function loopRing(ctx, x, y, r, t, gapK = 1, col = SKY) {
  ctx.save(); ctx.translate(x, y);
  const gap = .85 * gapK, a0 = -Math.PI / 2 + gap / 2, a1 = -Math.PI / 2 + TAU - gap / 2;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath(); ctx.arc(0, 0, r + i * 17, a0, a1);
    ctx.lineWidth = i === 0 ? 9 : 4; ctx.strokeStyle = i === 0 ? NAVY : 'rgba(29,42,74,.45)'; ctx.lineCap = 'round'; ctx.stroke();
  }
  ctx.beginPath(); ctx.arc(0, 0, r, a0, a0 + (a1 - a0) * .72);
  ctx.lineWidth = 20; ctx.strokeStyle = col; ctx.globalAlpha = .55; ctx.stroke(); ctx.globalAlpha = 1;
  for (let i = 0; i < 5; i++) {
    const a = a0 + ((t * .55 + i / 5) % 1) * (a1 - a0);
    noteGlyph(ctx, Math.cos(a) * r, Math.sin(a) * r, .52, [CORAL, MUSTARD, TEAL, SKY, PINK][i], a + Math.PI / 2);
  }
  if (gapK > .15) {
    const ax = Math.cos(a1) * r, ay = Math.sin(a1) * r;
    ctx.save(); ctx.translate(ax, ay); ctx.rotate(a1 + Math.PI / 2);
    path(ctx, [[0, -34], [30, 16], [-30, 16]]); fillStroke(ctx, CORAL, 6, NAVY); ctx.restore();
  }
  ctx.restore();
}

// ---------- layered sets: bedroom / office (caption band y1250-1420 kept clear) ----------
function bedroom(ctx, t, dawn = 1) {
  bgRoom(ctx, dawn ? '#fdeeda' : '#e8f4fe', '#f3d9ae');
  layer(ctx, Math.sin(t * .9) * -7, 0, () => {
    rrect(ctx, 720, 300, 270, 330, 18); fillStroke(ctx, '#fff8ea', 8, NAVY);
    rrect(ctx, 740, 320, 230, 290, 10); fillStroke(ctx, '#ffe3b3', 0);
    circle(ctx, 855, 520 - dawn * 60, 52); fillStroke(ctx, '#ffd23a', 6, NAVY);
    line(ctx, 855, 320, 855, 610, 8, NAVY); line(ctx, 740, 465, 970, 465, 8, NAVY);
    picture(ctx, 80, 330, 150, 185, SKY);
    noteGlyph(ctx, 300, 430, .8, TEAL, -.15, .8);
  });
  contactShadow(ctx, 300, 1128, 300);
  rrect(ctx, 40, 930, 520, 120, 26); fillStroke(ctx, TEAL, 8, NAVY);
  rrect(ctx, 40, 880, 200, 90, 30); fillStroke(ctx, '#fff8ea', 7, NAVY);
  rrect(ctx, 40, 800, 56, 250, 18); fillStroke(ctx, '#8a5a33', 7, NAVY);
  ctx.save(); ctx.globalAlpha = .35; rrect(ctx, 240, 930, 320, 120, 26); ctx.fillStyle = SKY; ctx.fill(); ctx.restore();
  ellipse(ctx, 560, 1145, 330, 42); ctx.fillStyle = 'rgba(143,216,255,.4)'; ctx.fill();
  ellipse(ctx, 560, 1145, 250, 30); ctx.fillStyle = 'rgba(242,96,76,.28)'; ctx.fill();
  contactShadow(ctx, 930, 1128, 110);
  rrect(ctx, 850, 960, 170, 160, 14); fillStroke(ctx, '#c98a4e', 7, NAVY);
  line(ctx, 935, 960, 935, 850, 12, NAVY);
  path(ctx, [[880, 850], [990, 850], [962, 760], [908, 760]]); fillStroke(ctx, MUSTARD, 7, NAVY);
  circle(ctx, 935, 1035, 12); fillStroke(ctx, NAVY, 4, NAVY);
}
function alarmClock(ctx, x, y, s, t, ring = 0, label = '7:00') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ring ? Math.sin(t * 42) * .07 * ring : 0); ctx.scale(s, s);
  [-1, 1].forEach(side => { circle(ctx, side * 62, -78, 30); fillStroke(ctx, CORAL, 7, NAVY); line(ctx, side * 40, -52, side * 62, -70, 10, NAVY); });
  circle(ctx, 0, 0, 92); fillStroke(ctx, '#fff8ea', 9, NAVY);
  circle(ctx, 0, 0, 74); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(29,42,74,.3)'; ctx.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; line(ctx, Math.cos(a) * 62, Math.sin(a) * 62, Math.cos(a) * 70, Math.sin(a) * 70, 5, NAVY); }
  line(ctx, 0, 0, 0, -52, 10, NAVY); line(ctx, 0, 0, 34, 22, 10, CORAL);
  circle(ctx, 0, 0, 10); fillStroke(ctx, NAVY, 4, NAVY);
  text(ctx, label, 0, 118, 44, NAVY, '#fff', 8);
  ctx.restore();
  if (ring) for (let i = 0; i < 3; i++) {
    ctx.save(); ctx.globalAlpha = .7 - i * .18;
    ctx.beginPath(); ctx.arc(x, y - 10 * s, (120 + i * 42 + Math.sin(t * 10) * 8) * s, -2.4, -.7);
    ctx.lineWidth = 8; ctx.strokeStyle = CORAL; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore();
  }
}
function office(ctx, t) {
  bgRoom(ctx, '#e8f4fe', '#e8d5b5');
  layer(ctx, Math.sin(t * .9) * -7, 0, () => {
    rrect(ctx, 700, 290, 300, 360, 16); fillStroke(ctx, '#fff8ea', 8, NAVY);
    for (let i = 0; i < 7; i++) { rrect(ctx, 720, 315 + i * 46, 260, 26, 8); fillStroke(ctx, i % 2 ? SKY : '#cdeffb', 4, NAVY); }
    picture(ctx, 70, 320, 150, 185, TEAL);
    [[270, 340, MUSTARD], [360, 400, PINK], [285, 455, SKY]].forEach(([x, y, c], i) => {
      ctx.save(); ctx.translate(x, y); ctx.rotate((i - 1) * .09); rrect(ctx, -42, -42, 84, 84, 8); fillStroke(ctx, c, 5, NAVY);
      line(ctx, -24, -12, 24, -12, 6, 'rgba(29,42,74,.55)'); line(ctx, -24, 10, 14, 10, 6, 'rgba(29,42,74,.55)'); ctx.restore();
    });
  });
  contactShadow(ctx, 540, 1135, 430);
  rrect(ctx, 120, 1010, 840, 44, 12); fillStroke(ctx, '#c98a4e', 8, NAVY);
  line(ctx, 180, 1054, 170, 1120, 14, NAVY); line(ctx, 900, 1054, 910, 1120, 14, NAVY);
  rrect(ctx, 640, 790, 300, 200, 16); fillStroke(ctx, NAVY, 8, NAVY);
  rrect(ctx, 660, 810, 260, 160, 10); fillStroke(ctx, '#eaf6ff', 0);
  [0, 1, 2].forEach(i => line(ctx, 690, 850 + i * 42, 690 + 150 - i * 32, 850 + i * 42, 10, i === 1 ? CORAL : TEAL));
  line(ctx, 790, 990, 790, 1012, 16, NAVY);
  rrect(ctx, 190, 935, 86, 76, 12); fillStroke(ctx, CORAL, 7, NAVY);
  ctx.beginPath(); ctx.arc(286, 973, 24, -1.2, 1.2); ctx.lineWidth = 10; ctx.strokeStyle = NAVY; ctx.stroke();
  ctx.save(); ctx.globalAlpha = .55; [215, 240].forEach((x, i) => { ctx.beginPath(); ctx.moveTo(x, 920); ctx.quadraticCurveTo(x + Math.sin(t * 4 + i) * 10, 880, x, 845); ctx.lineWidth = 7; ctx.strokeStyle = '#9aa3b2'; ctx.lineCap = 'round'; ctx.stroke(); }); ctx.restore();
  rrect(ctx, 330, 962, 190, 48, 8); fillStroke(ctx, '#fff8ea', 6, NAVY);
  line(ctx, 355, 986, 495, 986, 7, '#a7b0bf');
}
function chip(ctx, x, y, label, col, k, t) {
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y + Math.sin(t * 3 + x) * 7); ctx.scale(k, k); ctx.rotate(-.03);
  rrect(ctx, -150, -52, 300, 104, 52); fillStroke(ctx, col, 8, NAVY);
  text(ctx, label, 0, 2, 52, '#fff', '#111', 9);
  ctx.restore();
}
function miniHead(ctx, x, y, s, col, t, wormK = 1) {
  circle(ctx, x, y, s); fillStroke(ctx, col, 6, NAVY);
  [-1, 1].forEach(side => { circle(ctx, x + side * s * .36, y - s * .05, s * .09); ctx.fillStyle = NAVY; ctx.fill(); });
  ctx.beginPath(); ctx.arc(x, y + s * .3, s * .32, .4, Math.PI - .4); ctx.lineWidth = 5; ctx.strokeStyle = NAVY; ctx.lineCap = 'round'; ctx.stroke();
  if (wormK > 0) earworm(ctx, x + s * .75, y - s * .95, .34 * wormK, t + x * .01, { look: [-.4, .3] });
}

// 1 HOOK worm already orbiting Milo's head, banner
SHOTS.push({ start: 0, end: 1.68, tr: 'whip', draw(ctx, lt, t) {
  bedroom(ctx, t, 1);
  push(ctx, lt, 1.68, .07); drift(ctx, t, 3);
  drawMilo(ctx, { x: 400, y: G, s: 730, t, face: 'tired', look: [.65, -.55], squash: lt < .3 ? Math.sin(lt / .3 * Math.PI) * .05 : 0, hands: [[-.3, -.78], [.3, -.78]] });
  const a = t * 4.6;
  earworm(ctx, 430 + Math.cos(a) * 235, 465 + Math.sin(a) * 66, 1.25, t, { flip: Math.cos(a) > 0 ? 1 : -1, look: [Math.cos(a), .2], smug: true });
  noteTrail(ctx, t, [[170, 640, .7, TEAL], [640, 610, .6, MUSTARD]]);
  drawBill(ctx, { x: 855, y: G, s: 405, t, face: 'o', look: [-.7, -.4], hands: [[-.36, -.8], [.36, -.8]] });
  hookBanner(ctx, ['YOUR BRAIN', 'REPLAYS SONGS'], SKY, lt);
}});
// 2 7AM JINGLE alarm rings, clock races to lunch
SHOTS.push({ start: 1.68, end: 4.02, tr: 'whip', draw(ctx, lt, t) {
  bedroom(ctx, t, clamp(lt / 2));
  push(ctx, lt, 2.34, .05); drift(ctx, t, 4);
  const ring = lt < 1.1 ? 1 : clamp(1 - (lt - 1.1) / .5);
  alarmClock(ctx, 235, 690, 1.05, t, ring, lt < 1.6 ? '7:00' : '12:00');
  const x = kf(lt, [[0, 330], [1.4, 520], [2.5, 535]]);
  drawMilo(ctx, { x, y: G, s: 700, t, walk: lt < 1.4 ? lt * 9 : 0, face: lt < 1.1 ? 'shocked' : 'tired', look: [-.7, -.4], hands: lt < 1.4 ? undefined : [[-.3, -.8], [.3, -.8]] });
  earworm(ctx, 235 + Math.sin(t * 6) * 16, 505, 1.05, t, { look: [.7, .3] });
  noteTrail(ctx, t, [[430, 430, .65, CORAL], [620, 500, .55, TEAL], [760, 420, .6, MUSTARD]]);
  drawBill(ctx, { x: 875, y: G, s: 390, t, face: 'half', look: [-.7, -.5] });
}});
// 3 NEVER CHOSE IT office, hands on ears, worm loops anyway
SHOTS.push({ start: 4.02, end: 6.87, tr: 'whip', draw(ctx, lt, t) {
  office(ctx, t);
  push(ctx, lt, 2.85, .05); drift(ctx, t, 4);
  drawMilo(ctx, { x: 420, y: G, s: 710, t, face: 'worried', look: [Math.sin(t * 3.4) * .8, -.55], hands: [[-.21, -.83], [.21, -.83]] });
  const a = t * 3.8;
  earworm(ctx, 430 + Math.cos(a) * 250, 450 + Math.sin(a) * 62, 1.2, t, { flip: Math.cos(a) > 0 ? 1 : -1, smug: true });
  if (lt > 1.6) sweat(ctx, 565, 545, 25, clamp(inv(1.6, 2.1, lt)));
  drawBill(ctx, { x: 880, y: G, s: 385, t, face: 'half', look: [-.7, -.5], hands: [[-.3, -.55], [.3, -.55]] });
}});
// 4 CATCHY/SIMPLE/RECENT chips pop; PATTERN INTERRUPT giant worm slam
SHOTS.push({ start: 6.87, end: 10.23, tr: 'cut', draw(ctx, lt, t) {
  bgRoom(ctx, '#e8f4fe', '#f3d9ae');
  layer(ctx, Math.sin(t * .9) * -7, 0, () => { picture(ctx, 80, 320, 140, 175, SKY); picture(ctx, 865, 320, 140, 175, CORAL); });
  push(ctx, lt, 3.36, .05); drift(ctx, t, 4);
  const labels = [['CATCHY', CORAL], ['SIMPLE', TEAL], ['RECENT', MUSTARD]];
  labels.forEach(([lab, col], i) => chip(ctx, 215 + i * 325, 365 + (i % 2) * 40, lab, col, backOut(clamp(inv(i * .38, i * .38 + .35, lt))), t + i));
  drawMilo(ctx, { x: 275, y: G, s: 660, t, face: lt > 1.3 ? 'shocked' : 'thinking', look: [.7, -.65], hands: [[-.26, -.45], [.3, -.82]] });
  const slam = backOut(clamp(inv(1.3, 1.75, lt)));
  const ws = lt < 1.3 ? 1.1 : 1.1 + slam * .75;
  if (lt > 1.3 && lt < 1.95) burst(ctx, 680, 700, 230 * (1 - (lt - 1.3) / .65) + 60, 11, SKY, 4);
  earworm(ctx, 680, 725 - slam * 40, ws, t, { look: [-.6, -.2], squash: lt > 1.55 && lt < 1.9 ? -Math.sin((lt - 1.55) / .35 * Math.PI) * .09 : 0 });
  drawBill(ctx, { x: 915, y: G, s: 365, t, face: lt > 1.3 ? 'shocked' : 'half', look: [-.6, -.6], hands: [[-.36, -.84], [.36, -.84]] });
}});
// 5 UNFINISHED CHORUS loop ring with gap, worm restarts
SHOTS.push({ start: 10.23, end: 13.06, tr: 'whip', draw(ctx, lt, t) {
  bgRoom(ctx, '#fdf3df', '#f3d9ae');
  push(ctx, lt, 2.83, .045); drift(ctx, t, 4);
  loopRing(ctx, 575, 615, 275, t, 1, SKY);
  text(ctx, 'UNFINISHED', 540, 300, 58, CORAL, '#fff', 10);
  const p = (lt % 1.5) / 1.5, a = -Math.PI / 2 + .45 + p * (TAU - .9);
  earworm(ctx, 575 + Math.cos(a) * 275, 615 + Math.sin(a) * 275, 1.0, t, { flip: Math.cos(a + Math.PI / 2) >= 0 ? 1 : -1, rot: Math.sin(a) * .18 });
  drawMilo(ctx, { x: 255, y: G, s: 640, t, face: 'worried', look: [.7, -.7], hands: [[-.26, -.5], [.34, -.85]] });
  drawBill(ctx, { x: 845, y: G, s: 390, t, face: 'smug', look: [-.5, -.7], hands: [[-.36, -.84], [.36, -.84]] });
}});
// 6 NAME IT Bill labels the earworm
SHOTS.push({ start: 13.06, end: 17.56, tr: 'whip', draw(ctx, lt, t) {
  office(ctx, t);
  push(ctx, lt, 4.50, .05); drift(ctx, t, 4);
  speechBubble(ctx, 540, 420, 740, 200, 800, 620, '#fff');
  text(ctx, 'EARWORM', 540, 395, 84, NAVY, null, 0);
  text(ctx, 'involuntary musical imagery', 585, 475, 32, TEAL, null, 0);
  earworm(ctx, 555, 715 + Math.sin(t * 5) * 12, 1.35, t, { look: [Math.sin(t * 2) * .8, -.3] });
  sparkles(ctx, t, [[330, 620, 26], [750, 600, 22]]);
  drawMilo(ctx, { x: 265, y: G, s: 660, t, face: 'thinking', look: [.7, -.5], hands: [[-.24, -.42], [.28, -.72]] });
  drawBill(ctx, { x: 835, y: G, s: 400, t, face: 'smug', look: [-.6, -.6], hands: [[-.38, -.88], [.3, -.6]] });
}});
// 7 SURVEY 2012 people grid fills, 12,519 card
SHOTS.push({ start: 17.56, end: 22.2, tr: 'whip', draw(ctx, lt, t) {
  bgRoom(ctx, '#e8f4fe', '#f3d9ae');
  push(ctx, lt, 4.64, .04); drift(ctx, t, 3);
  rrect(ctx, 90, 300, 900, 560, 26); fillStroke(ctx, '#fff8ea', 8, NAVY);
  text(ctx, '2012 SURVEY', 540, 375, 62, NAVY, null, 0);
  const cols = ['#f4a7b9', SKY, '#ffd98a', '#b5e3c8', '#e3b5f0', '#f9c6a5'];
  for (let r = 0; r < 4; r++) for (let i = 0; i < 8; i++) {
    const k = backOut(clamp(inv(.25 + (r * 8 + i) * .055, .6 + (r * 8 + i) * .055, lt)));
    if (k > 0) { ctx.save(); ctx.translate(185 + i * 102, 485 + r * 92); ctx.scale(k, k); miniHead(ctx, 0, 0, 38, cols[(i + r) % 6], t + i, 0); ctx.restore(); }
  }
  const ck = backOut(clamp(inv(2.2, 2.7, lt)));
  if (ck > 0) { ctx.save(); ctx.translate(540, 800); ctx.scale(ck, ck); ctx.rotate(-.02);
    rrect(ctx, -275, -58, 550, 116, 24); fillStroke(ctx, NAVY, 7, NAVY);
    text(ctx, '12,519 PEOPLE', 0, 2, 60, '#fff', '#111', 9); ctx.restore(); }
  drawMilo(ctx, { x: 225, y: G, s: 600, t, face: 'thinking', look: [.6, -.7], hands: [[-.24, -.42], [.3, -.8]] });
  drawBill(ctx, { x: 865, y: G, s: 375, t, face: 'half', look: [-.5, -.7], hands: [[-.36, -.84], [.36, -.84]] });
}});
// 8 89% STAMP bar + Bill stamps the receipt
SHOTS.push({ start: 22.2, end: 25.43, tr: 'whip', draw(ctx, lt, t) {
  bgRoom(ctx, '#fdf3df', '#f3d9ae');
  push(ctx, lt, 3.23, .055); drift(ctx, t, 4);
  const k = easeOut(clamp(inv(.25, 1.25, lt)));
  rrect(ctx, 190, 470, 700, 130, 65); fillStroke(ctx, '#d8d2c4', 8, NAVY);
  if (k > 0) { ctx.save(); rrect(ctx, 190, 470, 700, 130, 65); ctx.clip();
    rrect(ctx, 190, 470, 700 * .89 * k, 130, 65); ctx.fillStyle = SKY; ctx.fill(); ctx.restore();
    rrect(ctx, 190, 470, 700, 130, 65); fillStroke(ctx, null, 8, NAVY); }
  text(ctx, '89%', 540, 372, 128, NAVY, '#fff', 14);
    stampBeat(ctx, 885, 865, clamp(inv(1.35, 2.45, lt)), SKY, .62);
    drawMilo(ctx, { x: 300, y: G, s: 660, t, face: lt > 1.35 ? 'shocked' : 'thinking', look: [.7, -.6], hands: [[-.26, -.45], [.32, -.84]] });
  drawBill(ctx, { x: 660, y: G, s: 390, t, face: 'smug', look: [.6, -.5], squash: lt > 1.8 && lt < 2.1 ? -.07 : 0, hands: [[-.3, -.55], [.42, -.94]] });
  text(ctx, 'AT LEAST WEEKLY', 480, 675, 46, TEAL, '#fff', 9);
  earworm(ctx, 475, 835, 1.0, t, { look: [.6, -.4] });
}});
// 9 NOT BROKEN / NORMAL crowd each with a tiny worm
SHOTS.push({ start: 25.43, end: 28.78, tr: 'whip', draw(ctx, lt, t) {
  bedroom(ctx, t, 1);
  push(ctx, lt, 3.35, .05); drift(ctx, t, 4);
  const cols = ['#f4a7b9', SKY, '#ffd98a', '#b5e3c8'];
  cols.forEach((c, i) => miniHead(ctx, 150 + i * 260, 445 + (i % 2) * 40 + Math.sin(t * 2.6 + i) * 8, 72, c, t + i, 1));
  text(ctx, 'QUIETLY NORMAL', 540, 345, 64, TEAL, '#fff', 11);
  drawMilo(ctx, { x: 400, y: G, s: 700, t, face: lt > 1.4 ? 'smile' : 'worried', look: [.5, -.6], thumb: lt > 2.2, hands: [[-.24, -.42], [.34, -.84]] });
  earworm(ctx, 645, 755, 1.05, t, { look: [-.6, -.2] });
  drawBill(ctx, { x: 870, y: G, s: 395, t, face: 'happy', look: [-.6, -.5], hands: [[-.36, -.86], [.36, -.86]] });
  sparkles(ctx, t, [[250, 700, 24], [780, 660, 20]]);
}});
// 10 ENDING / ABSORBED (silence beat just before) worm fades
SHOTS.push({ start: 28.78, end: 32.39, tr: 'whip', draw(ctx, lt, t) {
  office(ctx, t);
  push(ctx, lt, 3.61, .05); drift(ctx, t, 4);
  const pk = easeOut(clamp(inv(.2, 1.5, lt)));
  rrect(ctx, 170, 385, 400, 74, 37); fillStroke(ctx, '#d8d2c4', 7, NAVY);
  ctx.save(); rrect(ctx, 170, 385, 400, 74, 37); ctx.clip(); rrect(ctx, 170, 385, 400 * pk, 74, 37); ctx.fillStyle = TEAL; ctx.fill(); ctx.restore();
  rrect(ctx, 170, 385, 400, 74, 37); fillStroke(ctx, null, 7, NAVY);
  text(ctx, 'THE ENDING', 370, 325, 50, NAVY, '#fff', 9);
  if (pk > .95) sparkles(ctx, t, [[580, 437, 30]]);
  drawMilo(ctx, { x: 420, y: G, s: 700, t, face: 'smile', look: [.45, -.35], hands: [[-.2, -.5], [.24, -.55]] });
  ctx.save(); ctx.translate(455, 790); ctx.rotate(-.06);
  path(ctx, [[-95, -60], [0, -38], [0, 62], [-95, 40]]); fillStroke(ctx, '#fff8ea', 6, NAVY);
  path(ctx, [[95, -60], [0, -38], [0, 62], [95, 40]]); fillStroke(ctx, '#fff3da', 6, NAVY);
  [-28, -2, 24].forEach(yy => { line(ctx, -72, yy, -18, yy + 10, 6, '#a7b0bf'); line(ctx, 18, yy + 10, 72, yy, 6, '#a7b0bf'); });
  ctx.restore();
  const fade = clamp(1 - inv(1.2, 3.2, lt));
  earworm(ctx, 715 + (1 - fade) * 130, 630 - (1 - fade) * 90, .7 + .45 * fade, t, { alpha: .25 + .75 * fade, sleepy: fade < .45, look: [-.5, .2] });
  drawBill(ctx, { x: 875, y: G, s: 390, t, face: 'happy', look: [-.6, -.45], hands: [[-.36, -.84], [.36, -.84]] });
}});
// 11 LOOP LANDS ring closes, worm curls up asleep
SHOTS.push({ start: 32.39, end: 35.42, tr: 'whip', draw(ctx, lt, t) {
  bgRoom(ctx, '#e8f4fe', '#f3d9ae');
  push(ctx, lt, 3.03, .05); drift(ctx, t, 4);
  const close = ease(inv(.5, 2.1, lt));
  loopRing(ctx, 560, 620, 285, t * (1 - close * .7), 1 - close, TEAL);
  if (close > .92) sparkles(ctx, t, [[560, 335, 34], [300, 520, 24], [820, 520, 24]]);
  earworm(ctx, 525, 635 + Math.sin(t * 2.2) * 8, 1.3, t, { sleepy: close > .6, look: [0, .3], rot: Math.sin(t * 1.8) * .05 });
  text(ctx, 'Z z', 700, 500 - (t % 1.6) * 26, 54, NAVY, '#fff', 9);
  drawMilo(ctx, { x: 260, y: G, s: 660, t, face: 'grin', look: [.65, -.55], thumb: lt > 2.1, hands: [[-.24, -.42], [.34, -.84]] });
  drawBill(ctx, { x: 865, y: G, s: 390, t, face: 'happy', look: [-.6, -.55], hands: [[-.36, -.86], [.36, -.86]] });
}});
// 12 LOOP ENDING rhyme with hook bedroom, brighter, Bill stamp
SHOTS.push({ start: 35.42, end: 38.79, tr: 'whip', draw(ctx, lt, t) {
  bedroom(ctx, t, 1);
  push(ctx, lt, 3.37, .06); drift(ctx, t, 3);
  if (lt > 2.0) noteTrail(ctx, t, [[180, 480, .7, CORAL], [330, 400, .6, TEAL], [700, 430, .65, MUSTARD], [880, 520, .55, SKY]]);
  drawMilo(ctx, { x: 400, y: G, s: 730, t, face: lt > 1.2 ? 'delighted' : 'grin', look: [.5, -.4], thumb: lt > 1.2, hands: [[-.26, -.42], [.34, -.84]] });
  const a = t * 2.2;
  earworm(ctx, 430 + Math.cos(a) * 230, 470 + Math.sin(a) * 58, 1.1, t, { flip: Math.cos(a) > 0 ? 1 : -1, sleepy: lt > 2.4 });
  const stampK = clamp(inv(2.1, 3.1, lt));
  drawBill(ctx, { x: 855, y: G, s: 405, t, face: 'happy', look: [-.6, -.5], squash: stampK > .4 && stampK < .75 ? -.07 : 0, hands: [[-.38, -.9], [.38, -.9]] });
  stampBeat(ctx, 675, 960, stampK, SKY, .78);
}});
