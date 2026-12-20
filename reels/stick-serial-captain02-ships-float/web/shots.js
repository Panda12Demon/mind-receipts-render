// The Captain Who Forgot the Sea — Part 2: Why ships float.
// ORIGINAL stick-figure skill characters/world only.
// CAPTAIN (navy + captain hat), YOU (red bandana teacher), PATCH (purple bandana + eye patch), SAILOR (blue + sailor hat).
// 14 shots timed to Kokoro line starts. Caption band y~1250-1420 kept clear.
const CAPTAIN = { cols: PAL.navy, hat: 'captain' };
const YOU = { cols: PAL.red, hat: 'bandana', hatCol: '#d8312b', dotCol: '#fff' };
const PATCH = { cols: PAL.yellow, hat: 'bandana', hatCol: '#6c43c0', dotCol: '#fff' };
const SAILOR = { cols: PAL.blue, hat: 'sailor', belt: false };
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
function deckBG(ctx, t, cam, o = {}) {
  applyCam(ctx, cam, .08); drawSky(ctx, o.skyTop, o.skyBot);
  if (o.sun) { applyCam(ctx, cam, .1); drawSun(ctx, o.sun[0], o.sun[1], o.sun[2], t, o.sunPow || 1); }
  applyCam(ctx, cam, .14);
  drawCloud(ctx, 160 + t * 6, 260, 120, 1); drawCloud(ctx, 760 + t * 4, 150, 90, 2); drawCloud(ctx, 1050 + t * 5, 420, 70, 3, .9); drawCloud(ctx, -100 + t * 5, 520, 80, 4, .9);
  applyCam(ctx, cam, .3); drawPillars(ctx, o.horizon || 760, o.set || 'A');
  applyCam(ctx, cam, .45); drawSea(ctx, o.horizon || 760, t);
  if (o.farShip) drawShip(ctx, o.farShip[0], (o.horizon || 760) + 40, o.farShip[1], t, { skull: true, flag: '#1b1820', hull: '#3d2a2a', ph: 1 });
  applyCam(ctx, cam, 1);
  drawBulwark(ctx, o.back || 1000, o.wallH || 140);
  drawDeckFloor(ctx, o.back || 1000, o.vx || 540);
}
function deck(ctx, t, lt, o = {}) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 960 + hh[1], z: 1 + lt * .018, r: Math.sin(t * .5) * .005 };
  deckBG(ctx, t, cam, Object.assign({ sun: [900, 170, 72], sunPow: .8 }, o));
  applyCam(ctx, cam, 1);
  ctx.translate(540, 960); ctx.scale(1.1, 1.1); ctx.translate(-540, -960); ctx.translate(0, 150);
  return cam;
}
function seaBG(ctx, t, lt, o = {}) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 960 + hh[1], z: 1 + lt * .015, r: Math.sin(t * .5) * .005 };
  applyCam(ctx, cam, .08); drawSky(ctx, o.skyTop || '#3ea6ee', o.skyBot || '#c9ecfb');
  applyCam(ctx, cam, .1); if (!o.noSun) drawSun(ctx, o.sun ? o.sun[0] : 905, o.sun ? o.sun[1] : 175, o.sun ? o.sun[2] : 74, t, .9);
  applyCam(ctx, cam, .14);
  if (!o.noClouds) { drawCloud(ctx, 180 + t * 6, 240, 115, 1); drawCloud(ctx, 720 + t * 4, 150, 92, 2); drawCloud(ctx, 1030 + t * 5, 430, 68, 3, .9); }
  applyCam(ctx, cam, .45); drawSea(ctx, 900, t);
  applyCam(ctx, cam, 1);
  ctx.translate(540, 960); ctx.scale(1.1, 1.1); ctx.translate(-540, -960); ctx.translate(0, 150);
  return cam;
}
function stampText(ctx, x, y, txt, col, size, rot, k) {
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
  const w = txt.length * size * .68 + 44;
  rrect(ctx, -w / 2, -size * .72, w, size * 1.44, 16); ctx.lineWidth = 9; ctx.strokeStyle = col; ctx.stroke();
  text(ctx, txt, 0, 2, size, col, null, 0); ctx.restore();
}
function bubble(ctx, x, y, w, h, lines, tailX, tailY, k, size = 56) {
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.translate(-x, -y);
  path(ctx, [[x - 40, y + h / 2 - 8], [tailX, tailY], [x + 70, y + h / 2 - 8]]); fillStroke(ctx, '#ffffff', 8);
  rrect(ctx, x - w / 2, y - h / 2, w, h, 44); fillStroke(ctx, '#ffffff', 9);
  lines.forEach((s, i) => text(ctx, s, x, y + (i - (lines.length - 1) / 2) * (size + 12), size, INK, null, 0));
  ctx.restore();
}
function qMarks(ctx, x, y, t, n = 3) {
  for (let i = 0; i < n; i++) text(ctx, '?', x + (i - (n - 1) / 2) * 74, y + Math.sin(t * 4 + i * 1.7) * 12, 84, '#ffe14d', INK, 13);
}
function sparklesAt(ctx, t, pts) { pts.forEach(([x, y], i) => sparkle(ctx, x, y, 34, clamp(Math.sin(t * 4 + i * 2)))); }
function droplet(ctx, x, y, s, col = '#35b6d9') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(0, -34); ctx.quadraticCurveTo(28, 4, 22, 22); ctx.quadraticCurveTo(14, 42, 0, 42);
  ctx.quadraticCurveTo(-14, 42, -22, 22); ctx.quadraticCurveTo(-28, 4, 0, -34); ctx.closePath();
  fillStroke(ctx, col, 6);
  ellipse(ctx, -8, 16, 6, 11, -.4); ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.fill();
  ctx.restore();
}
function cannonball(ctx, x, y, r) {
  circle(ctx, x, y, r); fillStroke(ctx, '#2e3138', 7);
  ellipse(ctx, x - r * .35, y - r * .4, r * .34, r * .2, -.6); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fill();
  circle(ctx, x + r * .3, y + r * .35, r * .12); ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fill();
}
function arrow(ctx, x, y, dx, dy, col = '#35b6d9', w = 20) {
  const len = Math.hypot(dx, dy), ux = dx / len, uy = dy / len, px = -uy, py = ux;
  line(ctx, x, y, x + dx - ux * 34, y + dy - uy * 34, w, col);
  path(ctx, [[x + dx, y + dy],
    [x + dx - ux * 58 + px * 34, y + dy - uy * 58 + py * 34],
    [x + dx - ux * 58 - px * 34, y + dy - uy * 58 - py * 34]]);
  fillStroke(ctx, col, 6);
}
function hullShape(ctx, x, y, w, h) {
  ctx.beginPath();
  ctx.moveTo(x - w / 2, y - h / 2);
  ctx.quadraticCurveTo(x - w * .46, y + h * .32, x - w * .26, y + h / 2);
  ctx.lineTo(x + w * .26, y + h / 2);
  ctx.quadraticCurveTo(x + w * .46, y + h * .32, x + w / 2, y - h / 2);
  ctx.closePath();
}
function drawHull(ctx, x, y, w, h, o = {}) {
  hullShape(ctx, x, y, w, h); fillStroke(ctx, o.col || '#9a5428', 9);
  ctx.save(); hullShape(ctx, x, y, w, h); ctx.clip();
  if (o.hollow) {
    hullShape(ctx, x, y - h * .04, w * .86, h * .82); fillStroke(ctx, '#fdf3d8', 6);
    text(ctx, 'AIR', x, y - h * .02, Math.min(64, h * .3), '#8a7a5f', null, 0);
    drawBarrel(ctx, x - w * .26, y + h * .36, .62); drawCrate(ctx, x + w * .24, y + h * .36, 105, 88, 0, 'TEA');
  } else {
    for (let i = 0; i < 3; i++) line(ctx, x - w / 2, y - h * .18 + i * h * .24, x + w / 2, y - h * .18 + i * h * .24, 11, '#7a3f1e');
    ctx.fillStyle = 'rgba(40,10,10,.18)'; ctx.fillRect(x + w * .18, y - h / 2, w * .34, h);
  }
  ctx.restore();
  rrect(ctx, x - w / 2 - 14, y - h / 2 - 34, w + 28, 42, 14); fillStroke(ctx, '#c47a3d', 8);
}
function waterBand(ctx, yTop, yBot, t, alpha = .82) {
  ctx.save(); ctx.globalAlpha = alpha;
  ctx.beginPath(); ctx.moveTo(-80, yTop);
  for (let x = -80; x <= 1160; x += 40) ctx.lineTo(x, yTop + Math.sin(x * .02 + t * 3) * 9);
  ctx.lineTo(1160, yBot); ctx.lineTo(-80, yBot); ctx.closePath();
  const g = ctx.createLinearGradient(0, yTop, 0, yBot);
  g.addColorStop(0, '#2fb3d9'); g.addColorStop(1, '#0d6f9e');
  ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 7; ctx.stroke();
  ctx.restore();
}
function splash(ctx, x, y, k, t) {
  if (k <= 0) return;
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI * (.12 + .76 * i / 9);
    const d = (60 + (i % 3) * 42) * k;
    droplet(ctx, x + Math.cos(a) * d * 1.5, y + Math.sin(a) * d - k * 30, .55 + (i % 3) * .16);
  }
  ctx.save(); ctx.globalAlpha = .8 * (1 - k * .4);
  ellipse(ctx, x, y + 8, 90 + k * 130, 20 + k * 16); ctx.lineWidth = 8; ctx.strokeStyle = '#ffffff'; ctx.stroke();
  ctx.restore();
}
function sailChalk2(ctx, x, y, w, h, reveal) {
  ctx.save(); ctx.translate(x, y);
  drawMast(ctx, 0, -h / 2 - 130, h / 2 + 190, 42);
  ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); ctx.quadraticCurveTo(0, -h / 2 - 42, w / 2, -h / 2);
  ctx.quadraticCurveTo(w / 2 + 46, 0, w / 2 - 30, h / 2);
  ctx.quadraticCurveTo(0, h / 2 + 36, -w / 2 + 30, h / 2);
  ctx.quadraticCurveTo(-w / 2 - 46, 0, -w / 2, -h / 2); ctx.closePath();
  fillStroke(ctx, '#f6ecd8', 9);
  ctx.save(); ctx.globalAlpha = .16; ctx.fillStyle = '#c9b48a';
  ctx.fillRect(w * .18, -h / 2, w * .3, h); ctx.restore();
  // cumulative sail: lesson 1 small and faded, top-left
  ctx.save(); ctx.globalAlpha = .38; ctx.rotate(-.03);
  text(ctx, 'LESSON 1', -w * .3, -h * .38, 40, '#4a4238', null, 0);
  text(ctx, 'SALTY SEA', -w * .3, -h * .38 + 48, 38, '#2a6f9e', null, 0);
  ctx.restore();
  if (reveal > 0) {
    ctx.save(); ctx.globalAlpha = clamp(reveal);
    text(ctx, 'LESSON 2', 0, -h * .2, 76, '#4a4238', null, 0);
    line(ctx, -200, -h * .2 + 56, 200, -h * .2 + 56, 8, '#8a7a5f');
    text(ctx, 'SHIPS FLOAT', 0, h * .02, 82, '#2a6f9e', null, 0);
    cannonball(ctx, -215, h * .3, 34);
    ctx.beginPath(); ctx.moveTo(150, h * .22); ctx.quadraticCurveTo(215, h * .3, 240, h * .4);
    ctx.lineTo(150, h * .4); ctx.closePath(); fillStroke(ctx, '#9a5428', 6);
    ctx.restore();
  }
  ctx.restore();
}
function moon(ctx, x, y, r, t) {
  ctx.save();
  const g = ctx.createRadialGradient(x, y, r * .6, x, y, r * 2.1);
  g.addColorStop(0, 'rgba(255,244,190,.55)'); g.addColorStop(1, 'rgba(255,244,190,0)');
  ctx.fillStyle = g; circle(ctx, x, y, r * 2.1); ctx.fill();
  circle(ctx, x, y, r); fillStroke(ctx, '#fdf3c4', 8);
  [[-.35, -.2, .2], [.25, .3, .26], [.42, -.38, .15], [-.1, .48, .13]].forEach(([cx, cy, cr]) => {
    circle(ctx, x + cx * r, y + cy * r, cr * r); ctx.fillStyle = 'rgba(205,185,120,.55)'; ctx.fill();
  });
  ctx.restore();
}
function stars(ctx, t) {
  const R = rng(42);
  for (let i = 0; i < 46; i++) {
    const x = R() * 1080, y = R() * 780, r = 3 + R() * 6;
    ctx.save(); ctx.globalAlpha = .45 + .55 * Math.abs(Math.sin(t * 2 + i * 1.7));
    star5(ctx, x, y, r, i, '#fff6cf'); ctx.restore();
  }
}

const SHOTS = [];
SHOTS.push({ start: 0, end: 2.72, tr: 'whip', draw(ctx, lt, t) {
  deck(ctx, t, lt, { skyTop: '#ff9a5c', skyBot: '#ffe9c4', sun: [540, 640, 105], sunPow: 1.15, farShip: [150, .48] });
  drawMast(ctx, 105, -200, 1080, 54); drawRigging(ctx, 250, 1020, 150, 180, 9, 105);
  drawBarrel(ctx, 950, 1235, 1.3); drawCrate(ctx, 125, 1235, 185, 155, 0, 'TEA');
  cannonball(ctx, 395, 1185, 52); cannonball(ctx, 700, 1205, 40);
  drawStick(ctx, C(YOU, { x: 238, y: 1235, s: 560, t,
    face: { eyes: 'wide', look: [.85, -.2], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  drawStick(ctx, C(PATCH, { x: 858, y: 1235, s: 560, t, patch: { pos: -1, lift: 0 },
    face: { eyes: 'wide', look: [-.85, -.2], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  drawStick(ctx, C(CAPTAIN, { x: 548, y: 1255, s: 700, t, headTilt: Math.sin(t * 2.2) * .05,
    face: { eyes: 'wide', look: [Math.sin(t * 3) * .7, -.1], mouth: 'o', browUp: 1, browAng: -.3 },
    arms: { L: [.85, -1.9], R: [.85, -1.9] } }));
  qMarks(ctx, 548, 455, t, 3);
  const bk = backOut(clamp(lt / .38));
  ctx.save(); ctx.translate(540, 300); ctx.scale(bk, bk); ctx.rotate(-.02);
  text(ctx, 'HE FORGOT', 0, -50, 82, '#ffffff', INK, 16);
  text(ctx, 'FLOATING', 0, 48, 104, '#ffe14d', INK, 18); ctx.restore();
} });
SHOTS.push({ start: 2.72, end: 5.12, tr: 'whip', draw(ctx, lt, t) {
  deck(ctx, t, lt, { farShip: [920, .48] });
  drawBarrel(ctx, 115, 1235, 1.25); drawCannon(ctx, 250, 1225, .95, -.05, 1);
  const drop = clamp(inv(.55, 1.5, lt));
  drawStick(ctx, C(CAPTAIN, { x: 560, y: 1245, s: 685, t, lean: .1,
    face: { eyes: 'wide', look: [.85, .15], mouth: 'o', browUp: 1, browAng: -.3 },
    arms: { L: [.35, -.15], R: { ik: [.42, -.62], bend: -1 } }, armLen: 1.25 }));
  const bx = lerp(845, 925, drop), by = lerp(760, 1010, drop * drop);
  cannonball(ctx, bx, by, 58);
  if (drop > .1 && drop < .95) { ctx.save(); ctx.globalAlpha = .5; line(ctx, 845, 700, bx, by - 70, 7, '#ffffff'); ctx.restore(); }
  if (drop >= .95) splash(ctx, 925, 1005, clamp(inv(1.5, 1.95, lt)), t);
  drawStick(ctx, C(YOU, { x: 300, y: 1235, s: 565, t,
    face: { eyes: 'wide', look: [.85, -.1], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  const tk = backOut(clamp(inv(.25, .6, lt)));
  ctx.save(); ctx.translate(430, 360); ctx.scale(tk, tk); ctx.rotate(-.02);
  text(ctx, 'OVER THE SIDE', 0, 0, 64, '#ffffff', INK, 15); ctx.restore();
} });
SHOTS.push({ start: 5.12, end: 7.44, tr: 'whip', draw(ctx, lt, t) {
  seaBG(ctx, t, lt);
  waterBand(ctx, 720, 1150, t, .55);
  splash(ctx, 540, 725, clamp(inv(0, .55, lt)) * (1 - clamp(inv(1.3, 2.1, lt)) * .6), t);
  const sink = clamp(inv(.15, 2.0, lt));
  const by = lerp(760, 1065, sink * sink);
  cannonball(ctx, 540, by, 66);
  for (let i = 0; i < 7; i++) {
    const p = (t * .5 + i / 7) % 1;
    ctx.save(); ctx.globalAlpha = .75 * (1 - p);
    circle(ctx, 540 + Math.sin(i * 2.6) * 70, by - 60 - p * 240, 10 + (i % 3) * 6);
    ctx.lineWidth = 5; ctx.strokeStyle = '#ffffff'; ctx.stroke(); ctx.restore();
  }
  arrow(ctx, 665, 790, 0, 220, '#ffe14d', 24);
  const tk = backOut(clamp(inv(.5, .9, lt)));
  ctx.save(); ctx.translate(540, 400); ctx.scale(tk, tk); ctx.rotate(-.02);
  text(ctx, 'SPLASH!', 0, -46, 88, '#ffffff', INK, 17);
  text(ctx, 'STRAIGHT DOWN', 0, 42, 62, '#8fd8ff', INK, 14); ctx.restore();
  drawStick(ctx, C(CAPTAIN, { x: 215, y: 1235, s: 590, t,
    face: { eyes: 'wide', look: [.85, .3], mouth: 'o', browUp: 1, browAng: -.4 },
    arms: { L: [.35, -.15], R: { ik: [.38, -.45], bend: -1 } }, armLen: 1.2 }));
  drawStick(ctx, C(PATCH, { x: 875, y: 1235, s: 560, t, patch: { pos: -1, lift: 0 },
    face: { eyes: 'wide', look: [-.85, .3], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
} });
SHOTS.push({ start: 7.44, end: 9.68, tr: 'whip', draw(ctx, lt, t) {
  deck(ctx, t, lt);
  drawBarrel(ctx, 105, 1235, 1.2); drawCrate(ctx, 970, 1235, 185, 155, 0, 'RUM');
  const shakeX = Math.sin(t * 26) * 6;
  drawStick(ctx, C(CAPTAIN, { x: 540 + shakeX, y: 1255, s: 700, t, lean: .05,
    face: { eyes: 'wide', look: [0, .25], mouth: 'teeth', browUp: 1, browAng: -.5 },
    arms: { L: { ik: [-.4, -.58], bend: 1 }, R: { ik: [.4, -.58], bend: -1 } }, armLen: 1.2 }));
  sweat(ctx, 395, 640, 34, .95); sweat(ctx, 690, 615, 28, .9); sweat(ctx, 655, 700, 24, .8);
  bubble(ctx, 540, 375, 700, 190, ["WE'RE NEXT!"], 540, 630, backOut(clamp(inv(.35, .7, lt))), 76);
  drawStick(ctx, C(YOU, { x: 205, y: 1235, s: 560, t,
    face: { eyes: 'normal', look: [.85, -.4], mouth: 'flat', browAng: -.25 }, arms: POSE.hips.arms }));
  drawStick(ctx, C(SAILOR, { x: 880, y: 1235, s: 560, t,
    face: { eyes: 'normal', look: [-.85, -.4], mouth: 'flat', browAng: -.25 }, arms: POSE.hips.arms }));
} });
SHOTS.push({ start: 9.68, end: 12.08, tr: 'whip', draw(ctx, lt, t) {
  deck(ctx, t, lt, { farShip: [150, .46] });
  drawBarrel(ctx, 950, 1235, 1.25);
  drawHull(ctx, 735, 1010, 430, 230);
  cannonball(ctx, 735, 830, 52);
  qMarks(ctx, 735, 640, t, 3);
  drawStick(ctx, C(CAPTAIN, { x: 330, y: 1245, s: 685, t, lean: .06,
    face: { eyes: 'wide', look: [.85, -.35], mouth: 'o', browUp: 1, browAng: -.4 },
    arms: { L: [.35, -.15], R: { ik: [.42, -.7], bend: -1 } }, armLen: 1.25 }));
  bubble(ctx, 420, 380, 760, 215, ['IF IRON SINKS,', 'WHY NOT US?'], 360, 640, backOut(clamp(inv(.3, .65, lt))), 62);
  drawStick(ctx, C(YOU, { x: 140, y: 1185, s: 460, t,
    face: { eyes: 'normal', look: [.8, -.5], mouth: 'smile' }, arms: POSE.idle.arms }));
} });
SHOTS.push({ start: 12.08, end: 14.48, tr: 'whip', draw(ctx, lt, t) {
  seaBG(ctx, t, lt);
  const hk = backOut(clamp(inv(.2, .7, lt)));
  ctx.save(); ctx.translate(560, 800); ctx.scale(hk, hk); ctx.translate(-560, -800);
  drawHull(ctx, 560, 800, 660, 380, { hollow: true });
  ctx.restore();
  const tk = backOut(clamp(inv(.8, 1.2, lt)));
  ctx.save(); ctx.translate(540, 390); ctx.scale(tk, tk); ctx.rotate(-.02);
  rrect(ctx, -300, -60, 600, 120, 26); fillStroke(ctx, '#221c22', 8);
  text(ctx, 'MOSTLY HOLLOW', 0, 2, 60, '#ffe14d', null, 0); ctx.restore();
  sparklesAt(ctx, t, [[300, 620], [820, 600], [560, 560]]);
  drawStick(ctx, C(YOU, { x: 215, y: 1235, s: 575, t,
    face: { eyes: 'normal', look: [.8, -.55], mouth: 'smile', browAng: .2 },
    arms: { L: [.35, -.15], R: { ik: [.38, -.85], bend: -1 } }, armLen: 1.2 }));
  drawStick(ctx, C(CAPTAIN, { x: 895, y: 1235, s: 565, t, headTilt: -.06,
    face: { eyes: 'wide', look: [-.85, -.55], mouth: 'o', browUp: 1 }, arms: POSE.hips.arms }));
} });
SHOTS.push({ start: 14.48, end: 17.28, tr: 'whip', draw(ctx, lt, t) {
  seaBG(ctx, t, lt);
  waterBand(ctx, 700, 1150, t, .6);
  cannonball(ctx, 470, 905, 92);
  // tiny displacement arrows
  arrow(ctx, 350, 905, -95, 0, '#8fd8ff', 16);
  arrow(ctx, 590, 905, 95, 0, '#8fd8ff', 16);
  arrow(ctx, 470, 1010, 0, 80, '#ffe14d', 18);
  const tk = backOut(clamp(inv(.4, .8, lt)));
  ctx.save(); ctx.translate(470, 420); ctx.scale(tk, tk); ctx.rotate(-.02);
  text(ctx, 'SOLID BALL', 0, -46, 72, '#ffffff', INK, 16);
  text(ctx, 'LITTLE WATER', 0, 42, 64, '#8fd8ff', INK, 15); ctx.restore();
  text(ctx, 'pushed aside', 470, 620, 44, '#ffffff', INK, 11);
  drawStick(ctx, C(YOU, { x: 855, y: 1235, s: 575, t,
    face: { eyes: 'normal', look: [-.8, -.45], mouth: 'smile' },
    arms: { L: { ik: [-.38, -.8], bend: 1 }, R: [.35, -.15] }, armLen: 1.2 }));
  drawStick(ctx, C(CAPTAIN, { x: 180, y: 1235, s: 545, t,
    face: { eyes: 'normal', look: [.85, -.4], mouth: 'flat', browAng: -.2 }, arms: POSE.hips.arms }));
} });
SHOTS.push({ start: 17.28, end: 19.76, tr: 'whip', draw(ctx, lt, t) {
  seaBG(ctx, t, lt);
  drawHull(ctx, 540, 815, 700, 360, { hollow: true });
  waterBand(ctx, 845, 1150, t, .5);
  line(ctx, 120, 845, 960, 845, 8, '#ffffff');
  text(ctx, 'WATERLINE', 370, 798, 38, '#ffffff', INK, 10);
  // big displacement arrows out the sides
  const pulse = 1 + Math.sin(t * 4) * .08;
  arrow(ctx, 235, 985, -105 * pulse, 0, '#8fd8ff', 26);
  arrow(ctx, 845, 985, 105 * pulse, 0, '#8fd8ff', 26);
  const tk = backOut(clamp(inv(.4, .8, lt)));
  ctx.save(); ctx.translate(540, 400); ctx.scale(tk, tk); ctx.rotate(-.02);
  text(ctx, 'WIDE HULL', 0, -46, 76, '#ffffff', INK, 16);
  text(ctx, 'LOTS OF WATER', 0, 44, 68, '#8fd8ff', INK, 15); ctx.restore();
  drawStick(ctx, C(SAILOR, { x: 200, y: 1235, s: 555, t,
    face: { eyes: 'normal', look: [.8, -.5], mouth: 'smile' },
    arms: { L: [.35, -.15], R: { ik: [.38, -.85], bend: -1 } }, armLen: 1.2 }));
  drawStick(ctx, C(CAPTAIN, { x: 885, y: 1235, s: 560, t,
    face: { eyes: 'wide', look: [-.85, -.5], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
} });
SHOTS.push({ start: 19.76, end: 22.24, tr: 'whip', draw(ctx, lt, t) {
  seaBG(ctx, t, lt);
  const bob = Math.sin(t * 2.4) * 12;
  drawHull(ctx, 540, 790 + bob, 680, 350);
  waterBand(ctx, 830, 1150, t, .45);
  for (let i = 0; i < 3; i++) {
    const ax = 330 + i * 210;
    const lift = (t * .55 + i / 3) % 1;
    ctx.save(); ctx.globalAlpha = .35 + .65 * Math.sin(lift * Math.PI);
    arrow(ctx, ax, 1145 - lift * 60, 0, -205, '#35d07f', 30);
    ctx.restore();
  }
  const tk = backOut(clamp(inv(.4, .8, lt)));
  ctx.save(); ctx.translate(540, 395); ctx.scale(tk, tk); ctx.rotate(-.02);
  rrect(ctx, -320, -60, 640, 120, 26); fillStroke(ctx, '#1e7a46', 8);
  text(ctx, 'WATER PUSHES UP', 0, 2, 58, '#ffffff', null, 0); ctx.restore();
  drawStick(ctx, C(CAPTAIN, { x: 215, y: 1235, s: 590, t,
    face: { eyes: 'wide', look: [.8, -.55], mouth: 'o', browUp: 1 },
    arms: { L: [.35, -.15], R: { ik: [.36, -.85], bend: -1 } }, armLen: 1.2 }));
  drawStick(ctx, C(YOU, { x: 870, y: 1235, s: 570, t,
    face: { eyes: 'happy', look: [-.8, -.55], mouth: 'grin' }, arms: POSE.handsUp.arms }));
} });
SHOTS.push({ start: 22.24, end: 24.32, tr: 'whip', draw(ctx, lt, t) {
  seaBG(ctx, t, lt);
  const settle = Math.sin(clamp(inv(0, 1.6, lt)) * Math.PI * 2.2) * 16 * (1 - clamp(inv(0, 1.6, lt)));
  drawHull(ctx, 540, 800 + settle, 660, 345);
  waterBand(ctx, 840, 1150, t, .45);
  arrow(ctx, 115, 600, 0, 170, '#d42a2a', 26);
  text(ctx, 'WEIGHT', 150, 545, 46, '#ffffff', INK, 12);
  arrow(ctx, 962, 1090, 0, -170, '#35d07f', 26);
  text(ctx, 'PUSH', 950, 1000, 44, '#ffffff', INK, 12);
  const ck = backOut(clamp(inv(1.1, 1.5, lt)));
  if (ck > 0) { ctx.save(); ctx.translate(540, 470); ctx.scale(ck, ck);
    circle(ctx, 0, 0, 66); fillStroke(ctx, '#35d07f', 8);
    ctx.beginPath(); ctx.moveTo(-34, 2); ctx.lineTo(-10, 30); ctx.lineTo(40, -30);
    ctx.lineWidth = 18; ctx.strokeStyle = '#ffffff'; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore(); }
  stampText(ctx, 540, 330, 'WE FLOAT', '#2f9a4a', 68, -.05, backOut(clamp(inv(1.45, 1.8, lt))));
  drawStick(ctx, C(CAPTAIN, { x: 205, y: 1235, s: 575, t,
    face: { eyes: 'happy', look: [.8, -.5], mouth: 'grin' }, arms: POSE.handsUp.arms }));
  drawStick(ctx, C(PATCH, { x: 885, y: 1235, s: 560, t, patch: { pos: -1, lift: 0 },
    face: { eyes: 'happy', look: [-.8, -.5], mouth: 'grin' }, arms: POSE.handsUp.arms }));
} });
SHOTS.push({ start: 24.32, end: 26.16, tr: 'whip', draw(ctx, lt, t) {
  seaBG(ctx, t, lt);
  const push = clamp(inv(.3, 1.1, lt)) * (1 - clamp(inv(1.9, 2.4, lt)) * .35);
  const hy = 780 + push * 85;
  drawHull(ctx, 540, hy, 680, 350);
  waterBand(ctx, 830, 1150, t, .45);
  splash(ctx, 215, 840, push * .8, t); splash(ctx, 865, 840, push * .8, t);
  // crew standing on the rim, shoving down
  const crewY = hy - 175;
  drawStick(ctx, C(YOU, { x: 330, y: crewY, s: 425, t, lean: .12, shadow: false,
    face: { eyes: 'normal', look: [.4, .5], mouth: 'teeth', browAng: -.3 },
    arms: { L: { ik: [-.3, -.42], bend: 1 }, R: { ik: [.3, -.42], bend: -1 } }, armLen: 1.15 }));
  drawStick(ctx, C(PATCH, { x: 540, y: crewY, s: 425, t, lean: -.1, shadow: false, patch: { pos: -1, lift: 0 },
    face: { eyes: 'normal', look: [0, .5], mouth: 'teeth', browAng: -.3 },
    arms: { L: { ik: [-.3, -.42], bend: 1 }, R: { ik: [.3, -.42], bend: -1 } }, armLen: 1.15 }));
  drawStick(ctx, C(SAILOR, { x: 750, y: crewY, s: 425, t, lean: .12, shadow: false,
    face: { eyes: 'normal', look: [-.4, .5], mouth: 'teeth', browAng: -.3 },
    arms: { L: { ik: [-.3, -.42], bend: 1 }, R: { ik: [.3, -.42], bend: -1 } }, armLen: 1.15 }));
  arrow(ctx, 150, 560, 0, 140, '#d42a2a', 22);
  arrow(ctx, 930, 560, 0, 140, '#d42a2a', 22);
  const tk = backOut(clamp(inv(.3, .7, lt)));
  ctx.save(); ctx.translate(540, 238); ctx.scale(tk, tk); ctx.rotate(-.02);
  text(ctx, 'SHOVE IT DOWN!', 0, 0, 70, '#ffffff', INK, 16); ctx.restore();
  drawStick(ctx, C(CAPTAIN, { x: 170, y: 1235, s: 540, t,
    face: { eyes: 'wide', look: [.85, -.6], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
} });
SHOTS.push({ start: 26.16, end: 28.0, tr: 'whip', draw(ctx, lt, t) {
  seaBG(ctx, t, lt);
  const bobK = Math.sin(clamp(inv(0, 1.8, lt)) * Math.PI * 2.6) * (1 - clamp(inv(0, 1.8, lt)) * .55);
  const hy = 795 - bobK * 55;
  drawHull(ctx, 575, hy, 660, 345);
  waterBand(ctx, 840, 1150, t, .45);
  splash(ctx, 260, 845, clamp(inv(.1, .6, lt)) * .9, t);
  splash(ctx, 890, 845, clamp(inv(.1, .6, lt)) * .9, t);
  for (let i = 0; i < 3; i++) arrow(ctx, 400 + i * 175, 1135, 0, -165, '#35d07f', 28);
  const tk = backOut(clamp(inv(.6, 1.0, lt)));
  ctx.save(); ctx.translate(540, 385); ctx.scale(tk, tk); ctx.rotate(-.02);
  text(ctx, 'IT BOBS BACK!', 0, 0, 78, '#ffe14d', INK, 17); ctx.restore();
  sparklesAt(ctx, t, [[300, 560], [790, 540]]);
  drawStick(ctx, C(CAPTAIN, { x: 215, y: 1235, s: 615, t, bob: -Math.abs(Math.sin(t * 6.5)) * .026,
    face: { eyes: 'happy', look: [.8, -.55], mouth: 'grin', browUp: 1 }, arms: POSE.handsUp.arms }));
  drawStick(ctx, C(YOU, { x: 895, y: 1235, s: 560, t, bob: -Math.abs(Math.sin(t * 6.5 + 1)) * .022,
    face: { eyes: 'happy', look: [-.8, -.55], mouth: 'grin' }, arms: POSE.handsUp.arms }));
} });
SHOTS.push({ start: 28.0, end: 30.24, tr: 'whip', draw(ctx, lt, t) {
  deck(ctx, t, lt, { farShip: [920, .46] });
  sailChalk2(ctx, 580, 600, 600, 540, clamp(inv(.45, 1.5, lt)));
  drawBarrel(ctx, 105, 1235, 1.2); drawCrate(ctx, 965, 1235, 180, 150, 0, 'TEA');
  drawStick(ctx, C(SAILOR, { x: 845, y: 1235, s: 530, t,
    face: { eyes: 'normal', look: [-.7, -.75], mouth: 'smile' },
    arms: { L: { ik: [-.3, -.95], bend: 1 }, R: [.35, -.15] }, armLen: 1.25 }));
  line(ctx, 655, 700, 705, 665, 13, '#ffffff');
  drawStick(ctx, C(CAPTAIN, { x: 240, y: 1235, s: 555, t, headTilt: -.05,
    face: { eyes: 'happy', look: [.8, -.6], mouth: 'grin' }, arms: POSE.hips.arms }));
  drawStick(ctx, C(YOU, { x: 455, y: 1235, s: 500, t,
    face: { eyes: 'happy', look: [.4, -.7], mouth: 'grin' }, arms: POSE.handsUp.arms }));
  if (lt > 1.5) sparklesAt(ctx, t, [[360, 500], [800, 470]]);
} });
SHOTS.push({ start: 30.24, end: 33.34, tr: 'cut', draw(ctx, lt, t) {
  seaBG(ctx, t, lt, { skyTop: '#141c3d', skyBot: '#3a4a7a', noSun: true, noClouds: true });
  stars(ctx, t);
  moon(ctx, 875, 330, 102, t);
  // tide bulge arrows between moon and sea
  const pulse = 1 + Math.sin(t * 3) * .1;
  arrow(ctx, 790, 500, -55 * pulse, 125 * pulse, '#ffe9a8', 18);
  arrow(ctx, 945, 480, 30 * pulse, 135 * pulse, '#ffe9a8', 18);
  ctx.save(); ctx.translate(720, 1050 + Math.sin(t * 1.8) * 10); ctx.rotate(Math.sin(t * 1.8) * .012);
  path(ctx, [[-300, -165], [300, -165], [222, 92], [-185, 92]]); fillStroke(ctx, '#6e3d1e', 10);
  line(ctx, -288, -88, 288, -88, 12, '#532c14'); line(ctx, -262, -8, 262, -8, 12, '#532c14');
  rrect(ctx, -300, -215, 600, 52, 15); fillStroke(ctx, '#8a5428', 8);
  drawMast(ctx, -30, -665, -200, 38);
  ctx.beginPath(); ctx.moveTo(-8, -630); ctx.quadraticCurveTo(170, -545, 148, -375);
  ctx.quadraticCurveTo(55, -420, -8, -375); ctx.closePath(); fillStroke(ctx, '#e8dcc0', 8);
  ctx.save(); ctx.globalAlpha = .4; text(ctx, 'LESSON 1', 40, -545, 34, '#4a4238', null, 0); ctx.restore();
  text(ctx, 'LESSON 2', 55, -485, 42, '#4a4238', null, 0);
  ctx.restore();
  drawStick(ctx, C(CAPTAIN, { x: 268, y: 1235, s: 650, t, lean: .06,
    face: { eyes: 'normal', look: [.9, -.8], mouth: 'smirk', browAng: .25 },
    arms: { L: [.35, -.15], R: { ik: [.4, -.95], bend: -1 } }, armLen: 1.3 }));
  drawStick(ctx, C(YOU, { x: 105, y: 1185, s: 460, t,
    face: { eyes: 'wide', look: [.85, -.8], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  drawStick(ctx, C(PATCH, { x: 940, y: 1185, s: 430, t, patch: { pos: -1, lift: 0 },
    face: { eyes: 'wide', look: [-.4, -.85], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  bubble(ctx, 375, 395, 640, 205, ['WHY THE MOON', 'PULLS THE SEA?'], 320, 630, backOut(clamp(inv(.3, .65, lt))), 58);
  const pk = backOut(clamp(inv(1.7, 2.05, lt)));
  stampText(ctx, 690, 205, 'PART 3', '#ff5a4a', 72, -.08, pk);
  if (pk > .5) text(ctx, 'TOMORROW', 690, 300, 46, '#ffffff', INK, 13);
} });
