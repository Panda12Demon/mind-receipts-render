// EP17 Your name cuts through noise (cocktail party effect) — Quality Bible. Brain sky #8fd8ff.
// Motif: gray party chatter everywhere; one sky "MILO!" bubble slices through it to Milo's ear.
window.KEYWORDS = new Set(['name','noise','cafe','cocktail','party','effect','1959','moray','headphones','4','12','missed','brain','receipt']);
window.KW_COLOR = '#8fd8ff';
const SHOTS = [];
const G = 1120, SKY = '#8fd8ff';
const T = [0.0, 1.683, 5.279, 9.495, 11.792, 15.259, 18.537, 22.673, 26.969, 29.704, 31.791, 35.533, 38.32];
const push = (ctx, lt, dur, amt = .05) => { const k = 1 + amt * easeOut(clamp(lt / dur)); ctx.translate(540, 860); ctx.scale(k, k); ctx.translate(-540, -860); };
const drift = (ctx, t, a = 6) => ctx.translate(Math.sin(t * .9) * a, Math.cos(t * .7) * a * .6);

function cafe(ctx, t, wall = '#fdf0dc') {
  bgRoom(ctx, wall, '#eecfa8');
  layer(ctx, Math.sin(t * .9) * -7, 0, () => {
    // arched window left, menu board right
    ctx.beginPath(); ctx.moveTo(70, 640); ctx.lineTo(70, 380); ctx.arc(185, 380, 115, Math.PI, 0); ctx.lineTo(300, 640); ctx.closePath();
    fillStroke(ctx, '#cdeffd', 8, NAVY);
    line(ctx, 185, 268, 185, 640, 8, NAVY); line(ctx, 70, 500, 300, 500, 7, 'rgba(29,42,74,.4)');
    circle(ctx, 128, 350, 30); ctx.fillStyle = MUSTARD; ctx.fill();
    rrect(ctx, 770, 300, 250, 300, 16); fillStroke(ctx, NAVY, 8, NAVY);
    text(ctx, 'CAFE', 895, 362, 52, SKY, '#111', 7);
    [430, 478, 526].forEach((y, i) => line(ctx, 812, y, 812 + 150 - i * 28, y, 9, 'rgba(255,255,255,.65)'));
    // string lights
    for (let i = 0; i <= 10; i++) {
      const x = 40 + i * 100, y = 238 + Math.sin(i / 10 * Math.PI) * 46;
      if (i < 10) { ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 50, y + 34, x + 100, 238 + Math.sin((i + 1) / 10 * Math.PI) * 46); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(29,42,74,.55)'; ctx.stroke(); }
      circle(ctx, x, y + 14, 13); fillStroke(ctx, [MUSTARD, CORAL, SKY, PINK][i % 4], 4, NAVY);
    }
    // hanging lamps
    [360, 700].forEach(x => { line(ctx, x, 250, x, 330, 6, NAVY); path(ctx, [[x - 52, 392], [x + 52, 392], [x + 26, 330], [x - 26, 330]]); fillStroke(ctx, TEAL, 6, NAVY); circle(ctx, x, 402, 15); ctx.fillStyle = '#ffe9a8'; ctx.fill(); });
  });
  ellipse(ctx, 540, 1185, 410, 52); ctx.fillStyle = 'rgba(143,216,255,.32)'; ctx.fill();
  ellipse(ctx, 540, 1185, 410, 52); ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(29,42,74,.35)'; ctx.stroke();
  // foreground cafe tables at the sides only (caption band stays clear)
  [[70, 1], [1010, -1]].forEach(([x]) => {
    contactShadow(ctx, x, 1272, 115);
    ellipse(ctx, x, 1188, 128, 30); fillStroke(ctx, '#b07a45', 7, NAVY);
    line(ctx, x, 1212, x, 1268, 12, NAVY);
    rrect(ctx, x - 30, 1132, 60, 44, 9); fillStroke(ctx, '#fff', 6, NAVY);
    ctx.beginPath(); ctx.arc(x + 42, 1154, 17, -1.2, 1.2); ctx.lineWidth = 7; ctx.strokeStyle = NAVY; ctx.stroke();
    ctx.save(); ctx.globalAlpha = .55; [ -14, 12 ].forEach(dx => { ctx.beginPath(); ctx.moveTo(x + dx, 1118); ctx.quadraticCurveTo(x + dx + Math.sin(t * 4 + dx) * 9, 1092, x + dx, 1068); ctx.lineWidth = 6; ctx.strokeStyle = '#9aa3b2'; ctx.lineCap = 'round'; ctx.stroke(); }); ctx.restore();
  });
}
function guest(ctx, x, y, s, col, skin, t, ph = 0, alpha = 1) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y + Math.sin(t * 2.6 + ph) * 5); ctx.scale(s * 1.85, s * 1.85);
  ellipse(ctx, 0, 6, 78, 13); ctx.fillStyle = 'rgba(40,20,30,.18)'; ctx.fill();
  rrect(ctx, -62, -215, 124, 205, 48); fillStroke(ctx, col, 5, NAVY);
  circle(ctx, 0, -285, 66); fillStroke(ctx, skin, 5, NAVY);
  ctx.fillStyle = '#3a2a1a'; ctx.beginPath(); ctx.arc(0, -302, 64, Math.PI * 1.02, Math.PI * 1.98); ctx.fill();
  [-1, 1].forEach(sd => { circle(ctx, sd * 24, -282, 6.5); ctx.fillStyle = NAVY; ctx.fill(); });
  ctx.beginPath(); ctx.arc(0, -258, 24, .4, Math.PI - .4); ctx.lineWidth = 7; ctx.strokeStyle = NAVY; ctx.lineCap = 'round'; ctx.stroke();
  line(ctx, -58, -180, -96, -110 + Math.sin(t * 3.4 + ph) * 14, 17, col);
  line(ctx, 58, -180, 96, -125 + Math.cos(t * 3.1 + ph) * 14, 17, col);
  ctx.restore();
}
function crowdBack(ctx, t, alpha = .9) {
  guest(ctx, 118, 1015, .78, '#c9bfa5', '#f2c79b', t, 0, alpha);
  guest(ctx, 292, 985, .68, '#a8c8d8', '#8a5a3b', t, 2, alpha);
  guest(ctx, 792, 985, .68, '#d8a8b8', '#f6d7b8', t, 4, alpha);
  guest(ctx, 962, 1015, .78, '#b5c8a8', '#6b4226', t, 1, alpha);
}
function noiseBubble(ctx, x, y, s, alpha = .75, seed = 1) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-18, 42); ctx.lineTo(-38, 82); ctx.lineTo(24, 46); ctx.closePath(); fillStroke(ctx, '#e9e2d2', 7, NAVY);
  rrect(ctx, -118, -52, 236, 100, 44); fillStroke(ctx, '#e9e2d2', 7, NAVY);
  ctx.lineWidth = 8; ctx.strokeStyle = '#9a927f'; ctx.lineCap = 'round';
  [-18, 12].forEach((yy, r) => { ctx.beginPath(); for (let i = 0; i <= 20; i++) { const px = -78 + i * 7.8, py = yy + Math.sin(i * 1.4 + seed + r * 2) * 7; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); });
  ctx.restore();
}
function nameBubble(ctx, x, y, s, alpha = 1) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-24, 56); ctx.lineTo(-58, 118); ctx.lineTo(34, 60); ctx.closePath(); fillStroke(ctx, SKY, 8, NAVY);
  rrect(ctx, -168, -70, 336, 132, 56); fillStroke(ctx, SKY, 9, NAVY);
  text(ctx, 'MILO!', 0, 2, 86, NAVY, '#fff', 9);
  ctx.restore();
}
function waves(ctx, x, y, t, col = SKY, dir = 1) {
  for (let i = 0; i < 3; i++) {
    const p = ((t * .8 + i / 3) % 1);
    ctx.save(); ctx.globalAlpha = (1 - p) * .8;
    ctx.beginPath(); ctx.arc(x, y, 34 + p * 105, dir > 0 ? -.85 : Math.PI - .85, dir > 0 ? .85 : Math.PI + .85);
    ctx.lineWidth = 11 - p * 5; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore();
  }
}
function beam(ctx, x1, y1, x2, y2, k) {
  if (k <= 0) return;
  ctx.save(); ctx.globalAlpha = .5 * k;
  path(ctx, [[x1, y1 - 42], [x2, y2 - 16], [x2, y2 + 16], [x1, y1 + 42]]);
  ctx.fillStyle = SKY; ctx.fill(); ctx.restore();
  line(ctx, x1, y1, x1 + (x2 - x1) * k, y1 + (y2 - y1) * k, 9, '#1d7fb8');
}
function headphones(ctx, x, y, r, col = CORAL) {
  ctx.beginPath(); ctx.arc(x, y + 8, r, Math.PI * 1.04, Math.PI * 1.96); ctx.lineWidth = 24; ctx.strokeStyle = NAVY; ctx.lineCap = 'round'; ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y + 8, r, Math.PI * 1.04, Math.PI * 1.96); ctx.lineWidth = 13; ctx.strokeStyle = col; ctx.stroke();
  [-1, 1].forEach(sd => { rrect(ctx, x + sd * r - 30, y - 38, 60, 96, 24); fillStroke(ctx, col, 7, NAVY); rrect(ctx, x + sd * r - 16, y - 22, 32, 64, 16); fillStroke(ctx, NAVY, 0); });
}
function listenerHead(ctx, x, y, r, on, t, i) {
  const k = backOut(clamp(inv(.25 + i * .07, .55 + i * .07, t)));
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  if (on) { circle(ctx, 0, 0, r + 13); ctx.fillStyle = 'rgba(143,216,255,.55)'; ctx.fill(); }
  circle(ctx, 0, 0, r); fillStroke(ctx, on ? '#fff3d6' : '#d9d2c2', 6, NAVY);
  ctx.fillStyle = on ? '#3a2a1a' : '#8a7f68'; ctx.beginPath(); ctx.arc(0, -r * .18, r * .92, Math.PI * 1.05, Math.PI * 1.95); ctx.fill();
  [-1, 1].forEach(sd => { circle(ctx, sd * r * .34, r * .05, r * .09); ctx.fillStyle = NAVY; ctx.fill(); });
  ctx.beginPath(); ctx.arc(0, r * .34, r * .34, on ? .4 : Math.PI + .5, on ? Math.PI - .4 : -.5);
  ctx.lineWidth = 5; ctx.strokeStyle = NAVY; ctx.lineCap = 'round'; ctx.stroke();
  ctx.restore();
}

// 1 HOOK: gray chatter everywhere, one name slices through + banner (5 words)
SHOTS.push({ start: T[0], end: T[1], tr: 'whip', draw(ctx, lt, t) {
  cafe(ctx, t); push(ctx, lt, T[1] - T[0], .07); drift(ctx, t, 3);
  crowdBack(ctx, t, .85);
  noiseBubble(ctx, 185, 560 + Math.sin(t * 3) * 7, .72, .8, 1);
  noiseBubble(ctx, 895, 545 + Math.cos(t * 3.4) * 7, .72, .8, 5);
  noiseBubble(ctx, 540, 700 + Math.sin(t * 2.6) * 6, .58, .55, 9);
  beam(ctx, 695, 515, 452, 585, clamp(inv(.15, .6, lt)));
  nameBubble(ctx, 700, 500 + Math.sin(t * 5) * 7, .92 + Math.sin(t * 6) * .03);
  waves(ctx, 478, 588, t, SKY, -1);
  drawMilo(ctx, { x: 335, y: G, s: 690, t, face: 'shocked', look: [.85, -.5], headTilt: .12, squash: lt < .35 ? Math.sin(lt / .35 * Math.PI) * .05 : 0, hands: [[-.36, -.8], [.36, -.8]] });
  drawBill(ctx, { x: 888, y: G, s: 390, t, face: 'o', look: [-.7, -.65], hands: [[-.36, -.8], [.36, -.8]] });
  hookBanner(ctx, ['YOUR NAME CUTS', 'THROUGH NOISE'], SKY, lt);
}});
// 2 NODDING through one cafe chat, half listening
SHOTS.push({ start: T[1], end: T[2], tr: 'whip', draw(ctx, lt, t) {
  cafe(ctx, t); push(ctx, lt, T[2] - T[1], .045); drift(ctx, t, 4);
  crowdBack(ctx, t, .5);
  guest(ctx, 215, G, 1.02, TEAL, '#f2c79b', t, 1);
  noiseBubble(ctx, 368, 438 + Math.sin(t * 3.2) * 7, .95, .95, 3);
  waves(ctx, 455, 520, t, '#9a927f', 1);
  const nod = Math.sin(lt * 5.2) * .1;
  drawMilo(ctx, { x: 625, y: G, s: 665, t, face: 'tired', look: [-.75, -.25], headTilt: nod, hands: [[-.26, -.45], [.3, -.62]] });
  drawBill(ctx, { x: 905, y: G, s: 385, t, face: 'half', look: [-.65, -.45], headTilt: Math.sin(lt * 2.4) * .08 });
}});
// 3 BLUR: every other conversation melts into a hum
SHOTS.push({ start: T[2], end: T[3], tr: 'whip', draw(ctx, lt, t) {
  cafe(ctx, t, '#f6e8d8'); push(ctx, lt, T[3] - T[2], .05); drift(ctx, t, 4);
  crowdBack(ctx, t, .95);
  guest(ctx, 540, 1005, .72, '#cbb8d8', '#8a5a3b', t, 3, .9);
  [[170, 495], [420, 428], [680, 428], [915, 495], [300, 625], [790, 625]].forEach(([x, y], i) =>
    noiseBubble(ctx, x, y + Math.sin(t * 3 + i * 1.7) * 8, .66, .42 + .3 * Math.abs(Math.sin(t * 1.8 + i)), i * 3 + 1));
  for (let i = 0; i < 3; i++) {
    const p = ((t * .45 + i / 3) % 1);
    ctx.save(); ctx.globalAlpha = (1 - p) * .4;
    ellipse(ctx, 540, 760, 180 + p * 360, (180 + p * 360) * .5);
    ctx.lineWidth = 10; ctx.strokeStyle = '#9a927f'; ctx.stroke(); ctx.restore();
  }
  text(ctx, 'HUMMM', 498, 362, 62, '#8a7f68', '#fff', 9);
  drawMilo(ctx, { x: 400, y: G, s: 645, t, face: 'smug', look: [.3, -.35], headTilt: Math.sin(lt * 2.2) * .06, hands: [[-.26, -.45], [.3, -.6]] });
  drawBill(ctx, { x: 845, y: G, s: 390, t, face: 'half', look: [-.5, -.5] });
}});
// 4 INTERRUPT ~9s: someone across the room says the name — slam
SHOTS.push({ start: T[3], end: T[4], tr: 'cut', draw(ctx, lt, t) {
  cafe(ctx, t); push(ctx, lt, T[4] - T[3], .06); drift(ctx, t, 3);
  crowdBack(ctx, t, .55);
  noiseBubble(ctx, 180, 555, .7, .5, 2); noiseBubble(ctx, 360, 680, .55, .4, 7);
  const slamAt = Math.max(.25, 9.0 - T[3]);
  const slam = backOut(clamp(inv(slamAt, slamAt + .4, lt)));
  guest(ctx, 855, 1015, .84, CORAL, '#6b4226', t, 5);
  ctx.save(); ctx.translate(855, 1015); ctx.rotate(-.08 - Math.sin(t * 7) * .12);
  line(ctx, 84, -288, 148, -445, 28, CORAL); circle(ctx, 154, -455, 22); fillStroke(ctx, '#6b4226', 6, NAVY); ctx.restore();
  if (slam > 0 && lt < slamAt + .85) burst(ctx, 622, 455, 310 * slam * (1 - clamp(inv(slamAt + .35, slamAt + .85, lt)) * .5), 12, SKY, 4);
  beam(ctx, 605, 470, 445, 590, clamp(inv(slamAt, slamAt + .35, lt)));
  if (slam > 0) nameBubble(ctx, 622, 450, 1.02 * slam);
  else noiseBubble(ctx, 622, 455 + Math.sin(t * 3) * 6, .8, .8, 11);
  drawMilo(ctx, { x: 330, y: G, s: 675, t, face: slam > .35 ? 'shocked' : 'tired', look: [.85, -.55], headTilt: slam > .35 ? .14 : 0, squash: lt > slamAt && lt < slamAt + .4 ? -Math.sin((lt - slamAt) / .4 * Math.PI) * .05 : 0, hands: [[-.36, -.82], [.36, -.82]] });
  drawBill(ctx, { x: 610, y: G, s: 380, t, face: slam > .35 ? 'shocked' : 'half', look: [.55, -.65], hands: [[-.38, -.85], [.38, -.85]] });
}});
// 5 HEAD TURNS before deciding: motion arcs, decision arrives late
SHOTS.push({ start: T[4], end: T[5], tr: 'whip', draw(ctx, lt, t) {
  cafe(ctx, t, '#e8f4fe'); push(ctx, lt, T[5] - T[4], .06); drift(ctx, t, 3);
  crowdBack(ctx, t, .45);
  const turn = easeOut(clamp(inv(.15, .75, lt)));
  for (let i = 0; i < 3; i++) {
    ctx.save(); ctx.globalAlpha = .75 - i * .18;
    ctx.beginPath(); ctx.arc(430, 560, 175 + i * 52, -2.5 + turn * .9, -1.15 + turn * .9);
    ctx.lineWidth = 13; ctx.strokeStyle = SKY; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore();
  }
  nameBubble(ctx, 790, 445 + Math.sin(t * 5) * 7, .88);
  beam(ctx, 720, 470, 560, 560, clamp(inv(.1, .5, lt)));
  const late = backOut(clamp(inv(1.5, 2.0, lt)));
  if (late > 0) {
    ctx.save(); ctx.translate(205, 435); ctx.scale(late * .92, late * .92); ctx.rotate(-.07);
    thoughtBubble(ctx, 0, 0, 118, 1, 0);
    text(ctx, 'DECIDE?', 0, -4, 46, NAVY, '#fff', 6);
    line(ctx, -92, 52, 92, -58, 13, CORAL);
    ctx.restore();
  }
  drawMilo(ctx, { x: 430, y: G, s: 720, t, face: 'shocked', look: [.85, -.45], headTilt: -.16 + turn * .3, lean: turn * .05, hands: [[-.36, -.8], [.38, -.88]] });
  drawBill(ctx, { x: 880, y: G, s: 400, t, face: 'smug', look: [-.7, -.6], hands: [[-.42, -.9], [.34, -.6]] });
}});
// 6 NAME IT: Bill's board, party cup prop
SHOTS.push({ start: T[5], end: T[6], tr: 'whip', draw(ctx, lt, t) {
  cafe(ctx, t, '#e8f4fe'); push(ctx, lt, T[6] - T[5], .045); drift(ctx, t, 3);
  const k = backOut(clamp(inv(.2, .7, lt)));
  ctx.save(); ctx.translate(540, 515); ctx.scale(Math.max(.01, k), Math.max(.01, k)); ctx.translate(-540, -515);
  rrect(ctx, 120, 290, 840, 370, 26); fillStroke(ctx, NAVY, 9, NAVY);
  rrect(ctx, 120, 290, 840, 34, 16); ctx.fillStyle = SKY; ctx.fill();
  text(ctx, 'COCKTAIL PARTY', 575, 415, 80, '#fff', '#111', 10);
  text(ctx, 'EFFECT', 660, 525, 96, SKY, '#111', 10);
  line(ctx, 300, 605, 780, 605, 8, 'rgba(255,255,255,.5)');
  ctx.restore();
  // party cup with straw, foreground left
  ctx.save(); ctx.translate(180, 905); ctx.rotate(Math.sin(t * 3) * .04);
  path(ctx, [[-62, -95], [62, -95], [44, 95], [-44, 95]]); fillStroke(ctx, CORAL, 7, NAVY);
  rrect(ctx, -68, -112, 136, 26, 12); fillStroke(ctx, '#fff', 6, NAVY);
  line(ctx, 18, -108, 62, -205, 15, TEAL); circle(ctx, -34, -128, 24); fillStroke(ctx, MUSTARD, 6, NAVY);
  ctx.restore();
  drawMilo(ctx, { x: 360, y: G, s: 620, t, face: 'thinking', look: [.45, -.75], hands: [[-.26, -.45], [.3, -.75]] });
  drawBill(ctx, { x: 745, y: G, s: 415, t, face: 'smug', look: [-.5, -.7], hands: [[-.4, -.92], [.4, -.92]] });
}});
// 7 1959 LAB: Moray, headphones on Milo
SHOTS.push({ start: T[6], end: T[7], tr: 'whip', draw(ctx, lt, t) {
  bgRoom(ctx, '#fdf3df', '#e8d5b5');
  layer(ctx, Math.sin(t * .9) * -7, 0, () => {
    rrect(ctx, 90, 300, 900, 360, 18); fillStroke(ctx, '#2f5d50', 9, '#8a5a33');
    ctx.save(); text(ctx, '1959', 290, 402, 92, '#e8f5ee', null, 0);
    text(ctx, 'MORAY', 725, 402, 72, SKY, '#111', 8);
    line(ctx, 150, 525, 560, 525, 7, 'rgba(255,255,255,.6)'); line(ctx, 150, 580, 470, 580, 7, 'rgba(255,255,255,.45)'); ctx.restore();
    circle(ctx, 880, 565, 52); fillStroke(ctx, '#fff8ea', 7, NAVY);
    line(ctx, 880, 565, 880, 530, 8, NAVY); line(ctx, 880, 565, 906, 580, 7, NAVY);
  });
  push(ctx, lt, T[7] - T[6], .045); drift(ctx, t, 4);
  const hk = backOut(clamp(inv(.45, .95, lt)));
  drawMilo(ctx, { x: 400, y: G, s: 670, t, face: 'thinking', look: [.55, -.5], hands: [[-.3, -.7], [.3, -.7]] });
  if (hk > 0) { ctx.save(); ctx.translate(400, 564 - (1 - hk) * 190); ctx.scale(hk, hk); ctx.translate(-400, -564); headphones(ctx, 400, 564, 128); ctx.restore(); }
  waves(ctx, 235, 565, t, SKY, -1); waves(ctx, 565, 565, t, '#9a927f', 1);
  drawBill(ctx, { x: 850, y: G, s: 400, t, face: 'o', look: [-.65, -.55], hands: [[-.38, -.85], [.38, -.85]] });
}});
// 8 REPEAT ONE EAR, ignore the other: split channels
SHOTS.push({ start: T[7], end: T[8], tr: 'cut', draw(ctx, lt, t) {
  bgRoom(ctx, '#e8f4fe', '#e8d5b5'); push(ctx, lt, T[8] - T[7], .05); drift(ctx, t, 4);
  // attended channel (sky, left) vs ignored channel (gray, right)
  rrect(ctx, 70, 300, 400, 330, 24); fillStroke(ctx, '#eaf6ff', 8, NAVY);
  text(ctx, 'REPEAT THIS', 270, 365, 46, '#1d7fb8', '#fff', 7);
  noiseBubble(ctx, 270, 495 + Math.sin(t * 3.4) * 6, .92, 1, 4);
  rrect(ctx, 610, 300, 400, 330, 24); fillStroke(ctx, '#efe9da', 8, NAVY);
  text(ctx, 'IGNORE THIS', 810, 365, 46, '#8a7f68', '#fff', 7);
  noiseBubble(ctx, 810, 495 + Math.cos(t * 3.1) * 6, .92, .75, 8);
  line(ctx, 665, 415, 955, 590, 15, CORAL); line(ctx, 955, 415, 665, 590, 15, CORAL);
  drawMilo(ctx, { x: 400, y: G, s: 670, t, face: 'o', look: [-.7, -.55], hands: [[-.32, -.78], [.3, -.6]] });
  headphones(ctx, 400, 564, 128);
  const echo = backOut(clamp(inv(.8, 1.25, lt)));
  if (echo > 0) { ctx.save(); ctx.translate(640, 800); ctx.scale(echo, echo); noiseBubble(ctx, 0, 0, .72, .95, 6); text(ctx, 'OUT LOUD', 0, 108, 38, '#1d7fb8', '#fff', 6); ctx.restore(); }
  drawBill(ctx, { x: 895, y: G, s: 390, t, face: 'half', look: [-.6, -.55] });
}});
// 9 FOUR OF TWELVE: listener grid, Bill stamps the figure
SHOTS.push({ start: T[8], end: T[9], tr: 'whip', draw(ctx, lt, t) {
  cafe(ctx, t); push(ctx, lt, T[9] - T[8], .05); drift(ctx, t, 4);
  text(ctx, '4 OF 12', 300, 458, 100, '#1d7fb8', '#fff', 12);
  text(ctx, 'HEARD THEIR NAME', 300, 538, 42, NAVY, '#fff', 7);
  for (let i = 0; i < 12; i++) {
    const x = 150 + (i % 4) * 140, y = 620 + Math.floor(i / 4) * 145;
    listenerHead(ctx, x, y, 52, i < 4, t + lt, i);
    if (i < 4) text(ctx, '!', x + 48, y - 48, 52, CORAL, '#fff', 7);
  }
  drawMilo(ctx, { x: 758, y: G, s: 600, t, face: 'shocked', look: [-.8, -.55], hands: [[-.34, -.82], [.34, -.82]] });
  const stampK = clamp(inv(1.35, 2.35, lt));
  drawBill(ctx, { x: 975, y: G, s: 355, t, face: 'smug', look: [-.6, -.6], squash: stampK > .4 && stampK < .75 ? -.07 : 0, hands: [[-.3, -.55], [.4, -.92]] });
  stampBeat(ctx, 905, 452, stampK, SKY, .44);
}});
// 10 TWIST (silence beat before, in cues): most missed it
SHOTS.push({ start: T[9], end: T[10], tr: 'whip', draw(ctx, lt, t) {
  cafe(ctx, t, '#fdeee6'); push(ctx, lt, T[10] - T[9], .06); drift(ctx, t, 3);
  crowdBack(ctx, t, .8);
  const drop = easeIn(clamp(inv(.5, 1.7, lt)));
  ctx.save(); ctx.globalAlpha = 1 - drop * .65;
  nameBubble(ctx, 622, 450 + drop * 205, .95 - drop * .18);
  ctx.restore();
  if (drop > .25) { ctx.save(); ctx.translate(622, 450 + drop * 205); ctx.rotate(-.12);
    line(ctx, -150, -62, 150, 62, 16, CORAL); line(ctx, 150, -62, -150, 62, 16, CORAL); ctx.restore(); }
  drawMilo(ctx, { x: 320, y: G, s: 650, t, face: lt > .8 ? 'worried' : 'shocked', look: [.65, -.5], hands: [[-.34, -.8], [.34, -.8]] });
  drawBill(ctx, { x: 855, y: G, s: 395, t, face: 'shocked', look: [-.6, -.6], hands: [[-.38, -.85], [.38, -.85]] });
  const tagK = backOut(clamp(inv(1.1, 1.55, lt)));
  if (tagK > 0) { ctx.save(); ctx.translate(588, 795); ctx.scale(tagK, tagK); ctx.rotate(-.04);
    rrect(ctx, -235, -50, 470, 100, 22); fillStroke(ctx, NAVY, 7, NAVY);
    text(ctx, 'MOST MISSED IT', 0, 2, 56, '#fff', '#111', 8); ctx.restore(); }
}});
// 11 BRAIN FLAGS IT: personally important sounds get a flag, gray noise bounces off
SHOTS.push({ start: T[10], end: T[11], tr: 'whip', draw(ctx, lt, t) {
  cafe(ctx, t, '#e8f4fe'); push(ctx, lt, T[11] - T[10], .05); drift(ctx, t, 4);
  crowdBack(ctx, t, .5);
  noiseBubble(ctx, 175, 468 + Math.sin(t * 3) * 7, .68, .9, 2);
  noiseBubble(ctx, 905, 455 + Math.cos(t * 3.3) * 7, .68, .9, 6);
  // filter funnel over Milo: gray dots bounce, sky name drops through
  path(ctx, [[330, 330], [750, 330], [585, 545], [495, 545]]); fillStroke(ctx, 'rgba(143,216,255,.35)', 8, NAVY);
  for (let i = 0; i < 7; i++) {
    const p = ((t * .55 + i / 7) % 1);
    circle(ctx, 385 + (i % 4) * 95 + Math.sin(t * 4 + i) * 12, 345 + p * 120, 13);
    ctx.fillStyle = i === 3 ? SKY : '#b8ae96'; ctx.fill();
  }
  const flagK = backOut(clamp(inv(.7, 1.2, lt)));
  if (flagK > 0) { ctx.save(); ctx.translate(688, 605); ctx.scale(flagK * 1.28, flagK * 1.28); ctx.rotate(Math.sin(t * 5) * .06);
    line(ctx, 0, 95, 0, -95, 11, NAVY);
    path(ctx, [[0, -95], [132, -62], [0, -28]]); fillStroke(ctx, CORAL, 6, NAVY);
    text(ctx, 'YOU', 52, -61, 40, '#fff', '#111', 6); ctx.restore(); }
  drawMilo(ctx, { x: 322, y: G, s: 645, t, face: 'delighted', look: [.55, -.65], hands: [[-.3, -.7], [.36, -.88]] });
  nameBubble(ctx, 575, 682 + Math.sin(t * 4.5) * 6, .68);
  drawBill(ctx, { x: 870, y: G, s: 395, t, face: 'smug', look: [-.6, -.6], hands: [[-.4, -.9], [.4, -.9]] });
}});
// 12 LOOP: hook framing, name lands, Bill stamps
SHOTS.push({ start: T[11], end: T[12], tr: 'whip', draw(ctx, lt, t) {
  cafe(ctx, t); push(ctx, lt, T[12] - T[11], .06); drift(ctx, t, 3);
  crowdBack(ctx, t, .85);
  noiseBubble(ctx, 185, 560 + Math.sin(t * 3) * 7, .72, .8, 1);
  noiseBubble(ctx, 895, 545 + Math.cos(t * 3.4) * 7, .72, .8, 5);
  beam(ctx, 695, 515, 452, 585, clamp(inv(.15, .6, lt)));
  nameBubble(ctx, 700, 500 + Math.sin(t * 5) * 7, .92 + Math.sin(t * 6) * .03);
  waves(ctx, 478, 588, t, SKY, -1);
  if (lt > 1.9) confetti(ctx, lt - 1.9, 17);
  drawMilo(ctx, { x: 335, y: G, s: 690, t, face: lt > 1.1 ? 'delighted' : 'grin', look: [.6, -.5], headTilt: .1, thumb: lt > 1.1, hands: [[-.26, -.42], [.36, -.84]] });
  const stampK = clamp(inv(1.7, 2.5, lt));
  drawBill(ctx, { x: 888, y: G, s: 390, t, face: 'happy', look: [-.6, -.55], squash: stampK > .4 && stampK < .75 ? -.07 : 0, hands: [[-.38, -.9], [.38, -.9]] });
  stampBeat(ctx, 640, 965, stampK, SKY, .72);
}});
