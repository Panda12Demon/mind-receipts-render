// The Captain Who Forgot the Sea — Part 3: Why the moon pulls tides.
// ORIGINAL stick-figure skill characters/world only.
// CAPTAIN (navy + captain hat), YOU (red bandana teacher), PATCH (purple bandana + eye patch), SAILOR (blue + sailor hat).
// 14 shots timed to Kokoro line starts (T = line starts + end). Caption band y~1250-1420 kept clear of faces/props.
const CAPTAIN = { cols: PAL.navy, hat: 'captain' };
const YOU = { cols: PAL.red, hat: 'bandana', hatCol: '#d8312b', dotCol: '#fff' };
const PATCH = { cols: PAL.yellow, hat: 'bandana', hatCol: '#6c43c0', dotCol: '#fff' };
const SAILOR = { cols: PAL.blue, hat: 'sailor', belt: false };
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const T = [0.0, 2.08, 4.16, 6.56, 8.88, 11.12, 14.32, 17.84, 20.08, 22.32, 24.24, 26.56, 28.8, 31.04, 36.59];

function deckBG(ctx, t, cam, o = {}) {
  applyCam(ctx, cam, .08); drawSky(ctx, o.skyTop, o.skyBot);
  if (o.sun) { applyCam(ctx, cam, .1); drawSun(ctx, o.sun[0], o.sun[1], o.sun[2], t, o.sunPow || 1); }
  applyCam(ctx, cam, .14);
  drawCloud(ctx, 160 + t * 6, 260, 120, 1, o.cloudA == null ? 1 : o.cloudA);
  drawCloud(ctx, 760 + t * 4, 150, 90, 2, o.cloudA == null ? 1 : o.cloudA);
  drawCloud(ctx, 1050 + t * 5, 420, 70, 3, .9 * (o.cloudA == null ? 1 : o.cloudA));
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
function stars(ctx, t, n = 70, ymax = 680) {
  const R = rng(99);
  for (let i = 0; i < n; i++) {
    const x = R() * 1120 - 20, y = 40 + R() * ymax, r = 2 + R() * 4;
    ctx.save(); ctx.globalAlpha = .35 + .65 * Math.abs(Math.sin(t * 1.6 + i * 1.7));
    circle(ctx, x, y, r); ctx.fillStyle = '#fff8dc'; ctx.fill(); ctx.restore();
  }
}
function drawMoon(ctx, x, y, r, t, smug = 0) {
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(x, y, r * .4, x, y, r * 2.6);
  g.addColorStop(0, 'rgba(255,244,200,.55)'); g.addColorStop(1, 'rgba(255,244,200,0)');
  ctx.fillStyle = g; ctx.fillRect(x - r * 2.6, y - r * 2.6, r * 5.2, r * 5.2);
  ctx.restore();
  circle(ctx, x, y, r); fillStroke(ctx, '#f7ead0', Math.max(5, r * .055));
  ctx.save(); circle(ctx, x, y, r); ctx.clip();
  ctx.fillStyle = 'rgba(190,170,140,.35)';
  [[-.42, -.3, .17], [.3, -.48, .13], [.48, .22, .19], [-.18, .42, .14], [.05, -.05, .1]].forEach(([cx, cy, cr]) => {
    circle(ctx, x + cx * r, y + cy * r, cr * r); ctx.fill();
  });
  ctx.fillStyle = 'rgba(120,100,80,.14)'; ctx.fillRect(x + r * .45, y - r, r, r * 2);
  ctx.restore();
  circle(ctx, x, y, r); fillStroke(ctx, null, Math.max(5, r * .055));
  if (smug > 0) {
    ctx.save(); ctx.globalAlpha = smug; ctx.lineCap = 'round';
    // half-lidded smug eyes + smirk
    for (const sd of [-1, 1]) {
      ctx.beginPath(); ctx.arc(x + sd * r * .34, y - r * .12, r * .15, Math.PI * .08, Math.PI * .92);
      ctx.lineWidth = r * .07; ctx.strokeStyle = INK; ctx.stroke();
      line(ctx, x + sd * r * .34 - r * .16, y - r * .34 + (sd > 0 ? -r * .05 : 0), x + sd * r * .34 + r * .16, y - r * .38 + (sd > 0 ? -r * .05 : 0), r * .06, INK);
    }
    ctx.beginPath(); ctx.moveTo(x - r * .22, y + r * .3);
    ctx.quadraticCurveTo(x + r * .12, y + r * .44, x + r * .34, y + r * .2);
    ctx.lineWidth = r * .07; ctx.strokeStyle = INK; ctx.stroke();
    ctx.restore();
  }
}
function seaBG(ctx, t, lt, o = {}) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 960 + hh[1], z: 1 + lt * .015, r: Math.sin(t * .5) * .005 };
  applyCam(ctx, cam, .08); drawSky(ctx, o.skyTop || '#3ea6ee', o.skyBot || '#c9ecfb');
  if (o.stars) { applyCam(ctx, cam, .09); stars(ctx, t, o.stars, o.starY || 620); }
  if (o.sun) { applyCam(ctx, cam, .1); drawSun(ctx, o.sun[0], o.sun[1], o.sun[2], t, o.sunPow || .9); }
  if (o.moon) { applyCam(ctx, cam, .1); drawMoon(ctx, o.moon[0], o.moon[1], o.moon[2], t, o.moonSmug || 0); }
  applyCam(ctx, cam, .14);
  const ca = o.cloudA == null ? 1 : o.cloudA;
  drawCloud(ctx, 180 + t * 6, 240, 115, 1, ca); drawCloud(ctx, 720 + t * 4, 150, 92, 2, ca); drawCloud(ctx, 1030 + t * 5, 430, 68, 3, .9 * ca);
  applyCam(ctx, cam, .45);
  if (o.mud) mudFlat(ctx, t, o.horizon || 850); else drawSea(ctx, o.horizon || 900, t);
  applyCam(ctx, cam, 1);
  ctx.translate(540, 960); ctx.scale(1.1, 1.1); ctx.translate(-540, -960); ctx.translate(0, 150);
  return cam;
}
function mudFlat(ctx, t, horizon) {
  // distant water strip, then wet mud with puddles and cracks
  drawSea(ctx, horizon - 70, t);
  const g = ctx.createLinearGradient(0, horizon, 0, horizon + 1100);
  g.addColorStop(0, '#a9805a'); g.addColorStop(.35, '#8a6544'); g.addColorStop(1, '#6e4e33');
  ctx.fillStyle = g; ctx.fillRect(-2000, horizon, 5080, 2200);
  ctx.fillStyle = 'rgba(255,240,210,.5)'; ctx.fillRect(-2000, horizon - 3, 5080, 6);
  const R = rng(17);
  for (let i = 0; i < 26; i++) {
    const px = -300 + R() * 1700, py = horizon + 40 + Math.pow(R(), 1.4) * 780, pw = 60 + R() * 190;
    ellipse(ctx, px, py, pw, pw * .16); ctx.fillStyle = 'rgba(120,200,225,.55)'; ctx.fill();
    ellipse(ctx, px - pw * .25, py - pw * .04, pw * .4, pw * .05); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fill();
  }
  ctx.strokeStyle = 'rgba(70,45,28,.55)'; ctx.lineCap = 'round';
  for (let i = 0; i < 30; i++) {
    const px = -200 + R() * 1500, py = horizon + 60 + R() * 760, s = 26 + R() * 60;
    ctx.lineWidth = 3 + R() * 3; ctx.beginPath(); ctx.moveTo(px, py);
    ctx.lineTo(px + s, py + s * .18); ctx.lineTo(px + s * 1.5, py - s * .1); ctx.stroke();
  }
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
function arrow(ctx, x1, y1, x2, y2, w = 16, col = '#ffe14d') {
  const a = Math.atan2(y2 - y1, x2 - x1);
  ctx.save(); ctx.lineCap = 'round';
  line(ctx, x1, y1, x2 - Math.cos(a) * w * 1.6, y2 - Math.sin(a) * w * 1.6, w, col);
  ctx.translate(x2, y2); ctx.rotate(a);
  path(ctx, [[0, 0], [-w * 2.4, -w * 1.25], [-w * 2.4, w * 1.25]]); fillStroke(ctx, col, 5);
  ctx.restore();
}
function droplet(ctx, x, y, s, col = '#35b6d9') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(0, -34); ctx.quadraticCurveTo(28, 4, 22, 22); ctx.quadraticCurveTo(14, 42, 0, 42);
  ctx.quadraticCurveTo(-14, 42, -22, 22); ctx.quadraticCurveTo(-28, 4, 0, -34); ctx.closePath();
  fillStroke(ctx, col, 6);
  ellipse(ctx, -8, 16, 6, 11, -.4); ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.fill();
  ctx.restore();
}
function starfish(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  const pts = [];
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? 26 : 58; pts.push([Math.cos(a) * rr, Math.sin(a) * rr]); }
  path(ctx, pts); fillStroke(ctx, '#f28c4b', 7);
  [[0, -22], [-24, 8], [24, 8], [0, 22]].forEach(([dx, dy]) => { circle(ctx, dx, dy, 6); ctx.fillStyle = '#ffd9a8'; ctx.fill(); });
  ctx.restore();
}
function earth(ctx, x, y, r, o = {}) {
  ctx.save(); ctx.translate(x, y);
  if (o.bulge) {
    ellipse(ctx, 0, 0, r * (1 + o.bulge), r * (1 + o.bulge * .28));
    fillStroke(ctx, '#35b6d9', 8);
    ctx.save(); ellipse(ctx, 0, 0, r * (1 + o.bulge), r * (1 + o.bulge * .28)); ctx.clip();
    ctx.fillStyle = 'rgba(255,255,255,.28)'; ctx.fillRect(-r * 2, -r * 1.4, r * 4, r * .5);
    ctx.restore();
  }
  circle(ctx, 0, 0, r); fillStroke(ctx, '#2a9fd8', 8);
  ctx.save(); circle(ctx, 0, 0, r); ctx.clip();
  ctx.fillStyle = '#57b368';
  const rot = o.rot || 0;
  [[-.45, -.35, .42], [.35, -.5, .34], [.5, .3, .4], [-.3, .45, .36], [.02, .02, .3]].forEach(([cx, cy, cr], i) => {
    const a = rot + i * .35, px = (cx * Math.cos(a) - cy * Math.sin(a)) * r, py = (cx * Math.sin(a) + cy * Math.cos(a)) * r;
    ellipse(ctx, px, py, cr * r, cr * r * .72, a + i); ctx.fill();
  });
  ellipse(ctx, 0, -r * .96, r * .55, r * .2); ctx.fillStyle = '#ffffff'; ctx.fill();
  ctx.fillStyle = 'rgba(20,40,90,.18)'; ctx.fillRect(r * .45, -r, r, r * 2);
  ctx.restore();
  circle(ctx, 0, 0, r); fillStroke(ctx, null, 8);
  ctx.restore();
}
function shipSide(ctx, x, y, s, rot, t, lesson) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  path(ctx, [[-330, -190], [330, -190], [245, 105], [-205, 105]]); fillStroke(ctx, '#9a5428', 10);
  line(ctx, -318, -105, 318, -105, 13, '#7a3f1e'); line(ctx, -292, -18, 292, -18, 13, '#7a3f1e');
  line(ctx, -258, 62, 258, 62, 13, '#7a3f1e');
  rrect(ctx, -330, -245, 660, 58, 16); fillStroke(ctx, '#c47a3d', 8);
  drawMast(ctx, -40, -760, -230, 40);
  ctx.beginPath(); ctx.moveTo(-15, -720); ctx.quadraticCurveTo(190, -620, 165, -430);
  ctx.quadraticCurveTo(60, -480, -15, -430); ctx.closePath(); fillStroke(ctx, '#f6ecd8', 8);
  if (lesson) text(ctx, lesson, 72, -560, 40, '#4a4238', null, 0);
  ctx.restore();
}
function sailChalk(ctx, x, y, w, h, reveal) {
  ctx.save(); ctx.translate(x, y);
  drawMast(ctx, 0, -h / 2 - 130, h / 2 + 190, 42);
  ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); ctx.quadraticCurveTo(0, -h / 2 - 42, w / 2, -h / 2);
  ctx.quadraticCurveTo(w / 2 + 46, 0, w / 2 - 30, h / 2);
  ctx.quadraticCurveTo(0, h / 2 + 36, -w / 2 + 30, h / 2);
  ctx.quadraticCurveTo(-w / 2 - 46, 0, -w / 2, -h / 2); ctx.closePath();
  fillStroke(ctx, '#f6ecd8', 9);
  ctx.save(); ctx.globalAlpha = .16; ctx.fillStyle = '#c9b48a';
  ctx.fillRect(w * .18, -h / 2, w * .3, h); ctx.restore();
  // faded earlier lessons, small at the top corners
  ctx.save(); ctx.globalAlpha = .42;
  text(ctx, '1 SALTY SEA', -w * .27, -h * .42, 34, '#6a5f4c', null, 0);
  text(ctx, '2 SHIPS FLOAT', w * .27, -h * .42, 34, '#6a5f4c', null, 0);
  ctx.restore();
  if (reveal > 0) {
    ctx.save(); ctx.globalAlpha = clamp(reveal);
    text(ctx, 'LESSON 3', 0, -h * .24, 72, '#4a4238', null, 0);
    line(ctx, -190, -h * .24 + 54, 190, -h * .24 + 54, 8, '#8a7a5f');
    text(ctx, 'MOON PULLS', 0, h * .02, 80, '#2a6f9e', null, 0);
    // chalk moon + wave + arrow
    circle(ctx, -150, h * .27, 42); fillStroke(ctx, '#f2d98c', 6);
    arrow(ctx, -95, h * .27, -25, h * .27, 11, '#c98a2d');
    ctx.beginPath();
    for (let i = 0; i <= 24; i++) { const wx = 5 + i * 8, wy = h * .27 + Math.sin(i * .9) * 15; i ? ctx.lineTo(wx, wy) : ctx.moveTo(wx, wy); }
    ctx.lineWidth = 10; ctx.strokeStyle = '#35b6d9'; ctx.lineCap = 'round'; ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}
function title2(ctx, x, y, a, b, k, sizeA = 80, sizeB = 100) {
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(-.02);
  text(ctx, a, 0, -52, sizeA, '#ffffff', INK, 16);
  text(ctx, b, 0, 50, sizeB, '#ffe14d', INK, 18); ctx.restore();
}

const SHOTS = [];
// 1 — hook: moonrise over the sea, captain forgot the moon
SHOTS.push({ start: T[0], end: T[1], tr: 'whip', draw(ctx, lt, t) {
  deck(ctx, t, lt, { skyTop: '#2b3a7a', skyBot: '#ffb37a', sun: null, cloudA: .55, farShip: [150, .48] });
  stars(ctx, t, 55, 430);
  drawMoon(ctx, 848, lerp(545, 462, ease(clamp(lt / 1.6))), 92, t, 0);
  drawMast(ctx, 105, -200, 1080, 54); drawRigging(ctx, 250, 1020, 150, 180, 9, 105);
  drawBarrel(ctx, 950, 1235, 1.3); drawCrate(ctx, 125, 1235, 185, 155, 0, 'TEA');
  drawStick(ctx, C(YOU, { x: 238, y: 1235, s: 560, t,
    face: { eyes: 'wide', look: [.85, -.45], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  drawStick(ctx, C(PATCH, { x: 858, y: 1235, s: 560, t, patch: { pos: -1, lift: 0 },
    face: { eyes: 'wide', look: [-.4, -.7], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  drawStick(ctx, C(CAPTAIN, { x: 548, y: 1255, s: 700, t, headTilt: Math.sin(t * 2.2) * .05,
    face: { eyes: 'wide', look: [Math.sin(t * 3) * .7, -.35], mouth: 'o', browUp: 1, browAng: -.3 },
    arms: { L: [.85, -1.9], R: [.85, -1.9] } }));
  qMarks(ctx, 548, 448, t, 3);
  title2(ctx, 500, 292, 'HE FORGOT', 'THE MOON', backOut(clamp(lt / .38)));
} });
// 2 — ship tilted on wet mud at low tide
SHOTS.push({ start: T[1], end: T[2], tr: 'whip', draw(ctx, lt, t) {
  seaBG(ctx, t, lt, { skyTop: '#3a4a8f', skyBot: '#ffc98f', stars: 34, starY: 420, cloudA: .6, mud: true, horizon: 855,
    moon: [862, 330, 74] });
  shipSide(ctx, 565, 972, .92, -.13 + Math.sin(t * 1.4) * .004, t, 'LESSON 2');
  // LOW TIDE sign
  ctx.save(); ctx.translate(150, 1010); ctx.rotate(-.06);
  rrect(ctx, -14, -40, 28, 190, 8); fillStroke(ctx, '#7a4a2a', 6);
  rrect(ctx, -118, -150, 236, 104, 16); fillStroke(ctx, '#f6ecd8', 8);
  text(ctx, 'LOW', 0, -122, 46, '#b03a2a', null, 0); text(ctx, 'TIDE', 0, -72, 46, '#b03a2a', null, 0);
  ctx.restore();
  starfish(ctx, 330, 1085, .8, .4); starfish(ctx, 790, 1115, .62, -.3);
  drawStick(ctx, C(CAPTAIN, { x: 335, y: 1245, s: 640, t, lean: -.13,
    face: { eyes: 'wide', look: [.8, -.35], mouth: 'o', browUp: 1, browAng: -.3 }, arms: POSE.handsUp.arms }));
  drawStick(ctx, C(SAILOR, { x: 862, y: 1235, s: 565, t, lean: -.1,
    face: { eyes: 'wide', look: [-.8, -.4], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  stampText(ctx, 330, 300, 'TILTED!', '#d42a2a', 72, -.08, backOut(clamp(inv(.55, .9, lt))));
} });
// 3 — sea gone, smug moon
SHOTS.push({ start: T[2], end: T[3], tr: 'whip', draw(ctx, lt, t) {
  seaBG(ctx, t, lt, { skyTop: '#2b3a7a', skyBot: '#ffab72', stars: 60, starY: 520, cloudA: .45, mud: true, horizon: 880 });
  drawMoon(ctx, 705, 462, 168, t, clamp(inv(.5, 1.0, lt)));
  starfish(ctx, 470, 1060, .9, .3); starfish(ctx, 640, 1120, .65, -.5);
  // stranded bucket on its side
  ctx.save(); ctx.translate(520, 1025); ctx.rotate(1.9);
  path(ctx, [[-62, -56], [62, -56], [48, 68], [-48, 68]]); fillStroke(ctx, '#8a5a33', 8);
  ellipse(ctx, 0, -56, 62, 16); fillStroke(ctx, '#c9a06a', 7); ctx.restore();
  drawStick(ctx, C(CAPTAIN, { x: 295, y: 1245, s: 660, t,
    face: { eyes: 'wide', look: [.75, -.75], mouth: 'teeth', browUp: 1, browAng: -.4 },
    arms: { L: [.35, -.15], R: { ik: [.4, -.85], bend: -1 } }, armLen: 1.25 }));
  drawStick(ctx, C(YOU, { x: 905, y: 1235, s: 540, t,
    face: { eyes: 'normal', look: [-.6, -.6], mouth: 'flat', browAng: -.2 }, arms: POSE.hips.arms }));
  title2(ctx, 320, 300, 'THE SEA', 'IS GONE', backOut(clamp(inv(.25, .6, lt))), 72, 92);
} });
// 4 — captain accuses the moon
SHOTS.push({ start: T[3], end: T[4], tr: 'whip', draw(ctx, lt, t) {
  deck(ctx, t, lt, { skyTop: '#3a4a8f', skyBot: '#ffc98f', sun: null, cloudA: .6 });
  stars(ctx, t, 40, 400);
  drawMoon(ctx, 898, 385, 78, t, 1);
  drawBarrel(ctx, 105, 1235, 1.2); drawCrate(ctx, 970, 1235, 185, 155, 0, 'RUM');
  drawStick(ctx, C(YOU, { x: 232, y: 1235, s: 570, t,
    face: { eyes: 'normal', look: [.85, -.55], mouth: 'flat', browAng: -.25 },
    arms: { L: [1.55, -.55], R: [1.55, -.55] } }));
  drawStick(ctx, C(SAILOR, { x: 862, y: 1235, s: 570, t,
    face: { eyes: 'normal', look: [-.5, -.7], mouth: 'flat', browAng: -.25 },
    arms: { L: [1.55, -.55], R: [1.55, -.55] } }));
  const shakeX = Math.sin(t * 26) * 5 * clamp(inv(.4, .7, lt)) * (1 - clamp(inv(1.6, 1.95, lt)));
  drawStick(ctx, C(CAPTAIN, { x: 545 + shakeX, y: 1255, s: 700, t, lean: -.04,
    face: { eyes: 'wide', look: [.55, -.8], mouth: 'teeth', browUp: 1, browAng: -.45 },
    arms: POSE.handsUp.arms }));
  bubble(ctx, 455, 368, 720, 215, ['YOU STOLE', 'OUR OCEAN?'], 545, 645, backOut(clamp(inv(.3, .65, lt))), 64);
} });
// 5 — teacher: nobody stole it, it moved (tide board)
SHOTS.push({ start: T[4], end: T[5], tr: 'whip', draw(ctx, lt, t) {
  deck(ctx, t, lt, { farShip: [920, .46] });
  drawBarrel(ctx, 110, 1235, 1.25);
  // chalk board: moon, wave sliding sideways
  rrect(ctx, 470, 380, 460, 380, 22); fillStroke(ctx, '#2f5d50', 9);
  circle(ctx, 575, 490, 52); fillStroke(ctx, '#f2d98c', 6);
  ctx.beginPath();
  for (let i = 0; i <= 28; i++) { const wx = 520 + i * 11, wy = 640 + Math.sin(i * .85 + t * 2) * 17; i ? ctx.lineTo(wx, wy) : ctx.moveTo(wx, wy); }
  ctx.lineWidth = 11; ctx.strokeStyle = '#8fd8ff'; ctx.lineCap = 'round'; ctx.stroke();
  arrow(ctx, 610, 545, 830, 545, 15, '#ffe14d');
  text(ctx, 'IT MOVED', 700, 445, 54, '#ffffff', null, 0);
  drawStick(ctx, C(YOU, { x: 332, y: 1235, s: 610, t,
    face: { eyes: 'normal', look: [.8, -.55], mouth: 'smile', browAng: .2 },
    arms: { L: [.35, -.15], R: { ik: [.38, -.85], bend: -1 } }, armLen: 1.25 }));
  drawStick(ctx, C(CAPTAIN, { x: 895, y: 1235, s: 560, t, headTilt: -.06,
    face: { eyes: 'normal', look: [-.8, -.5], mouth: 'flat', browAng: -.2 }, arms: POSE.hips.arms }));
  drawStick(ctx, C(PATCH, { x: 108, y: 1185, s: 455, t, patch: { pos: -1, lift: 0 },
    face: { eyes: 'normal', look: [.85, -.5], mouth: 'smirk' }, arms: POSE.idle.arms }));
} });
// 6 — moon gravity arrows pulling ocean water
SHOTS.push({ start: T[5], end: T[6], tr: 'whip', draw(ctx, lt, t) {
  seaBG(ctx, t, lt, { skyTop: '#1d2650', skyBot: '#4a5a9e', stars: 90, starY: 760, cloudA: .25, horizon: 1080 });
  earth(ctx, 392, 662, 198, { rot: lt * .12 });
  drawMoon(ctx, 852, 428, 104, t, 0);
  const ak = clamp(inv(.45, .95, lt));
  if (ak > 0) {
    ctx.save(); ctx.globalAlpha = ak;
    const off = Math.sin(t * 5) * 9;
    arrow(ctx, 548 + off, 545, 712 + off, 468, 17, '#ffe14d');
    arrow(ctx, 578 + off, 648, 730 + off, 585, 20, '#ffe14d');
    arrow(ctx, 540 + off, 758, 700 + off, 712, 14, '#ffe14d');
    ctx.restore();
  }
  droplet(ctx, 610, 520, .75); droplet(ctx, 652, 700, .6);
  const tk = backOut(clamp(inv(.2, .55, lt)));
  ctx.save(); ctx.translate(470, 318); ctx.scale(tk, tk); ctx.rotate(-.02);
  text(ctx, 'GRAVITY', 0, -46, 76, '#ffffff', INK, 15);
  text(ctx, 'PULL', 0, 42, 76, '#8fd8ff', INK, 15); ctx.restore();
  drawStick(ctx, C(YOU, { x: 205, y: 1235, s: 555, t,
    face: { eyes: 'normal', look: [.7, -.7], mouth: 'smile' },
    arms: { L: [.35, -.15], R: { ik: [.36, -.88], bend: -1 } }, armLen: 1.2 }));
  drawStick(ctx, C(CAPTAIN, { x: 900, y: 1235, s: 560, t,
    face: { eyes: 'wide', look: [-.7, -.75], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
} });
// 7 — two bulges, one on each side
SHOTS.push({ start: T[6], end: T[7], tr: 'whip', draw(ctx, lt, t) {
  seaBG(ctx, t, lt, { skyTop: '#1d2650', skyBot: '#4a5a9e', stars: 90, starY: 760, cloudA: .25, horizon: 1080 });
  const bk = .42 * ease(clamp(inv(.35, 1.25, lt)));
  earth(ctx, 462, 645, 196, { bulge: bk, rot: .3 });
  drawMoon(ctx, 885, 598, 68, t, 0);
  if (bk > .1) {
    arrow(ctx, 218, 645, 140, 645, 15, '#8fd8ff');
    arrow(ctx, 708, 645, 788, 645, 15, '#8fd8ff');
    text(ctx, 'HIGH', 185, 540, 44, '#ffffff', INK, 11);
    text(ctx, 'HIGH', 745, 540, 44, '#ffffff', INK, 11);
    text(ctx, 'LOW', 462, 408, 40, '#bcd8f0', INK, 10);
    text(ctx, 'LOW', 462, 892, 40, '#bcd8f0', INK, 10);
  }
  const tk = backOut(clamp(inv(.15, .5, lt)));
  ctx.save(); ctx.translate(500, 300); ctx.scale(tk, tk); ctx.rotate(-.02);
  text(ctx, 'TWO BULGES', 0, 0, 78, '#ffffff', INK, 16); ctx.restore();
  sparklesAt(ctx, t, [[205, 645], [720, 645]]);
  drawStick(ctx, C(YOU, { x: 200, y: 1235, s: 545, t,
    face: { eyes: 'normal', look: [.8, -.6], mouth: 'smile' },
    arms: { L: [.35, -.15], R: { ik: [.36, -.82], bend: -1 } }, armLen: 1.2 }));
  drawStick(ctx, C(CAPTAIN, { x: 905, y: 1235, s: 555, t,
    face: { eyes: 'wide', look: [-.85, -.55], mouth: 'o', browUp: 1 },
    arms: { L: { ik: [-.38, -.75], bend: 1 }, R: [.35, -.15] }, armLen: 1.2 }));
} });
// 8 — Earth spins, coasts pass through the bulges
SHOTS.push({ start: T[7], end: T[8], tr: 'whip', draw(ctx, lt, t) {
  seaBG(ctx, t, lt, { skyTop: '#1d2650', skyBot: '#4a5a9e', stars: 90, starY: 760, cloudA: .25, horizon: 1080 });
  earth(ctx, 500, 625, 200, { bulge: .42, rot: lt * .9 });
  drawMoon(ctx, 905, 625, 62, t, 0);
  // rotating coast marker with flag
  const a = -lt * 1.55 + .6;
  for (let i = 1; i <= 5; i++) {
    const ta = a + i * .17;
    circle(ctx, 500 + Math.cos(ta) * 200, 625 + Math.sin(ta) * 200, 9 - i);
    ctx.fillStyle = 'rgba(255,225,77,.65)'; ctx.fill();
  }
  const mx = 500 + Math.cos(a) * 200, my = 625 + Math.sin(a) * 200;
  circle(ctx, mx, my, 17); fillStroke(ctx, '#e0392f', 6);
  line(ctx, mx, my, mx + Math.cos(a) * 52, my + Math.sin(a) * 52, 7, '#ffffff');
  const fx = mx + Math.cos(a) * 52, fy = my + Math.sin(a) * 52;
  path(ctx, [[fx, fy], [fx + 44, fy + 13], [fx, fy + 27]]); fillStroke(ctx, '#ffe14d', 5);
  text(ctx, 'COAST', mx, my - 62, 38, '#ffffff', INK, 10);
  // spin arrow arc
  ctx.save(); ctx.strokeStyle = '#ffe14d'; ctx.lineWidth = 14; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(500, 625, 292, Math.PI * 1.12, Math.PI * 1.62); ctx.stroke(); ctx.restore();
  arrow(ctx, 500 + Math.cos(Math.PI * 1.62) * 292, 625 + Math.sin(Math.PI * 1.62) * 292,
    500 + Math.cos(Math.PI * 1.7) * 292, 625 + Math.sin(Math.PI * 1.7) * 292, 15, '#ffe14d');
  const tk = backOut(clamp(inv(.15, .5, lt)));
  ctx.save(); ctx.translate(500, 285); ctx.scale(tk, tk); ctx.rotate(-.02);
  text(ctx, 'EARTH SPINS', 0, 0, 72, '#ffffff', INK, 15); ctx.restore();
  drawStick(ctx, C(CAPTAIN, { x: 230, y: 1235, s: 565, t, headTilt: Math.sin(t * 3) * .06,
    face: { eyes: 'wide', look: [.75, -.65], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  drawStick(ctx, C(YOU, { x: 880, y: 1235, s: 555, t,
    face: { eyes: 'normal', look: [-.8, -.65], mouth: 'smile' },
    arms: { L: { ik: [-.36, -.85], bend: 1 }, R: [.35, -.15] }, armLen: 1.2 }));
} });
// 9 — most shores: two high tides daily (tide gauge)
SHOTS.push({ start: T[8], end: T[9], tr: 'whip', draw(ctx, lt, t) {
  seaBG(ctx, t, lt, { horizon: 880 });
  // sandy shore left
  ctx.beginPath(); ctx.moveTo(-80, 1240); ctx.quadraticCurveTo(180, 930, 470, 905);
  ctx.quadraticCurveTo(330, 1080, 380, 1240); ctx.closePath(); fillStroke(ctx, '#f2d38a', 8);
  // tide gauge post
  const wl = 1005 - Math.sin(clamp(lt / 1.7) * Math.PI) * 215;
  rrect(ctx, 768, 470, 132, 560, 14); fillStroke(ctx, '#f6ecd8', 8);
  ['HIGH', 'LOW', 'HIGH'].forEach((s, i) => {
    const gy = 560 + i * 175;
    line(ctx, 768, gy, 900, gy, 8, i === 1 ? '#8a7a5f' : '#2a6f9e');
    text(ctx, s, 834, gy - 42, 38, i === 1 ? '#8a7a5f' : '#2a6f9e', null, 0);
  });
  path(ctx, [[736, wl], [768, wl - 26], [768, wl + 26]]); fillStroke(ctx, '#e0392f', 6);
  // bobbing buoy on the water
  const by = 965 + Math.sin(t * 2.4) * 14 - Math.sin(clamp(lt / 1.7) * Math.PI) * 60;
  ctx.save(); ctx.translate(515, by); ctx.rotate(Math.sin(t * 2.4) * .09);
  path(ctx, [[-52, 30], [52, 30], [34, -42], [-34, -42]]); fillStroke(ctx, '#e0392f', 7);
  rrect(ctx, -40, -8, 80, 20, 6); fillStroke(ctx, '#ffffff', 5);
  circle(ctx, 0, -62, 15); fillStroke(ctx, '#ffe14d', 5); ctx.restore();
  const tk = backOut(clamp(inv(.2, .55, lt)));
  ctx.save(); ctx.translate(480, 345); ctx.scale(tk, tk); ctx.rotate(-.02);
  text(ctx, 'TWO HIGH', 0, -48, 76, '#ffffff', INK, 16);
  text(ctx, 'TIDES A DAY', 0, 42, 76, '#ffe14d', INK, 16); ctx.restore();
  drawStick(ctx, C(CAPTAIN, { x: 275, y: 1235, s: 600, t,
    face: { eyes: 'happy', look: [.85, -.5], mouth: 'grin' },
    arms: { L: [.35, -.15], R: { ik: [.38, -.8], bend: -1 } }, armLen: 1.2 }));
  drawStick(ctx, C(SAILOR, { x: 600, y: 1235, s: 545, t,
    face: { eyes: 'normal', look: [.8, -.65], mouth: 'smile' },
    arms: { L: [.35, -.15], R: { ik: [.38, -.85], bend: -1 } }, armLen: 1.2 }));
} });
// 10 — sun helps too, but more weakly
SHOTS.push({ start: T[9], end: T[10], tr: 'whip', draw(ctx, lt, t) {
  seaBG(ctx, t, lt, { skyTop: '#2b3a7a', skyBot: '#7a8fc9', stars: 55, starY: 700, cloudA: .3, horizon: 1080,
    sun: [178, 392, 66], sunPow: .95 });
  earth(ctx, 520, 690, 185, { bulge: .3, rot: .8 });
  drawMoon(ctx, 862, 452, 88, t, 0);
  const ak = clamp(inv(.4, .9, lt));
  if (ak > 0) {
    ctx.save(); ctx.globalAlpha = ak;
    arrow(ctx, 268, 452, 392, 565, 10, '#ffd23a');           // sun: thin pull
    arrow(ctx, 700, 585, 792, 512, 22, '#ffe14d');           // moon: thick pull
    ctx.restore();
  }
  text(ctx, 'SUN: SMALLER', 242, 588, 42, '#ffd23a', INK, 11);
  text(ctx, 'MOON: BIGGER', 772, 692, 42, '#ffffff', INK, 11);
  const tk = backOut(clamp(inv(.15, .5, lt)));
  ctx.save(); ctx.translate(540, 292); ctx.scale(tk, tk); ctx.rotate(-.02);
  text(ctx, 'SUN HELPS TOO', 0, 0, 70, '#ffffff', INK, 15); ctx.restore();
  drawStick(ctx, C(YOU, { x: 215, y: 1235, s: 550, t,
    face: { eyes: 'normal', look: [.6, -.7], mouth: 'smile' },
    arms: { L: { ik: [-.34, -.85], bend: 1 }, R: [.35, -.15] }, armLen: 1.2 }));
  drawStick(ctx, C(CAPTAIN, { x: 895, y: 1235, s: 555, t,
    face: { eyes: 'normal', look: [-.6, -.7], mouth: 'flat', browAng: -.15 }, arms: POSE.hips.arms }));
} });
// 11 — tide returns and lifts the ship
SHOTS.push({ start: T[10], end: T[11], tr: 'whip', draw(ctx, lt, t) {
  seaBG(ctx, t, lt, { skyTop: '#4a6ab0', skyBot: '#ffd9a0', stars: 18, starY: 380, cloudA: .7, mud: true, horizon: 855,
    moon: [150, 320, 62] });
  const rk = ease(clamp(inv(.25, 1.75, lt)));
  // returning water over the mud
  const wy = lerp(1090, 905, rk);
  ctx.save();
  const g = ctx.createLinearGradient(0, wy, 0, wy + 700);
  g.addColorStop(0, '#4fc3dd'); g.addColorStop(1, '#0d7fa6');
  ctx.fillStyle = g; ctx.fillRect(-300, wy, 1700, 900);
  for (let i = 0; i < 9; i++) {
    const fx = 30 + i * 125 + Math.sin(t * 3 + i * 1.6) * 16;
    ellipse(ctx, fx, wy + 6 + Math.sin(t * 4 + i) * 5, 62, 13);
    ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fill();
  }
  ctx.restore();
  shipSide(ctx, 565, lerp(985, 930, rk) + Math.sin(t * 1.9) * 6 * rk, .92, lerp(-.13, Math.sin(t * 1.9) * .012, rk), t, 'LESSON 2');
  const celeb = clamp(inv(1.15, 1.5, lt));
  drawStick(ctx, C(CAPTAIN, { x: 255, y: 1245, s: 635, t, bob: -Math.abs(Math.sin(t * 6.5)) * .026 * celeb,
    face: { eyes: 'happy', look: [.8, -.45], mouth: 'grin' }, arms: POSE.handsUp.arms }));
  drawStick(ctx, C(PATCH, { x: 878, y: 1235, s: 560, t, patch: { pos: -1, lift: 0 },
    bob: -Math.abs(Math.sin(t * 6.5 + 1.4)) * .024 * celeb,
    face: { eyes: 'happy', look: [-.8, -.45], mouth: 'grin' }, arms: POSE.handsUp.arms }));
  stampText(ctx, 360, 318, "TIDE'S BACK!", '#2f9a4a', 68, -.07, backOut(clamp(inv(.9, 1.25, lt))));
  if (celeb > .3) sparklesAt(ctx, t, [[380, 560], [700, 520], [545, 700]]);
} });
// 12 — captain nods like a proud student
SHOTS.push({ start: T[11], end: T[12], tr: 'whip', draw(ctx, lt, t) {
  deck(ctx, t, lt, { farShip: [150, .48] });
  drawMast(ctx, 970, -200, 1080, 52); drawRigging(ctx, 830, 1020, 920, 180, 9, 100);
  drawBarrel(ctx, 110, 1235, 1.25);
  rrect(ctx, 555, 400, 360, 320, 22); fillStroke(ctx, '#2f5d50', 9);
  circle(ctx, 825, 495, 40); fillStroke(ctx, '#f2d98c', 6);
  ellipse(ctx, 690, 585, 105, 72); fillStroke(ctx, '#35b6d9', 6);
  circle(ctx, 690, 585, 58); fillStroke(ctx, '#57b368', 6);
  arrow(ctx, 762, 540, 800, 522, 11, '#ffe14d');
  text(ctx, 'MOON PULLS', 735, 452, 42, '#ffffff', null, 0);
  drawStick(ctx, C(YOU, { x: 872, y: 1235, s: 585, t,
    face: { eyes: 'normal', look: [-.65, -.6], mouth: 'smile' },
    arms: { L: { ik: [-.36, -.88], bend: 1 }, R: [.35, -.15] }, armLen: 1.2 }));
  const nod = Math.sin(lt * 5.2) * .09 * clamp(inv(.35, .8, lt));
  drawStick(ctx, C(CAPTAIN, { x: 390, y: 1245, s: 675, t, headTilt: nod, bob: Math.abs(Math.sin(lt * 5.2)) * -.012,
    face: { eyes: 'happy', look: [.75, -.45], mouth: 'grin' },
    arms: { L: [.5, -1.15], R: [.5, -1.15] } }));
  const ck = backOut(clamp(inv(1.25, 1.65, lt)));
  if (ck > 0) { ctx.save(); ctx.translate(390, 408); ctx.scale(ck, ck);
    circle(ctx, 0, 0, 62); fillStroke(ctx, '#35d07f', 8);
    ctx.beginPath(); ctx.moveTo(-32, 2); ctx.lineTo(-9, 28); ctx.lineTo(38, -28);
    ctx.lineWidth = 17; ctx.strokeStyle = '#ffffff'; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore(); }
  drawStick(ctx, C(SAILOR, { x: 150, y: 1185, s: 465, t,
    face: { eyes: 'happy', look: [.8, -.4], mouth: 'grin' }, arms: POSE.handsUp.arms }));
} });
// 13 — chalk LESSON 3 / MOON PULLS on the sail
SHOTS.push({ start: T[12], end: T[13], tr: 'whip', draw(ctx, lt, t) {
  deck(ctx, t, lt, { skyTop: '#3a5a9e', skyBot: '#ffd9a0', sun: null, cloudA: .7, farShip: [920, .46] });
  drawMoon(ctx, 140, 330, 58, t, 0);
  sailChalk(ctx, 580, 588, 620, 560, clamp(inv(.45, 1.5, lt)));
  drawBarrel(ctx, 105, 1235, 1.2); drawCrate(ctx, 965, 1235, 180, 150, 0, 'TEA');
  drawStick(ctx, C(SAILOR, { x: 830, y: 1235, s: 585, t,
    face: { eyes: 'normal', look: [-.7, -.75], mouth: 'smile' },
    arms: { L: { ik: [-.3, -.95], bend: 1 }, R: [.35, -.15] }, armLen: 1.25 }));
  line(ctx, 662, 642, 714, 606, 13, '#ffffff');
  drawStick(ctx, C(CAPTAIN, { x: 252, y: 1235, s: 610, t, headTilt: -.05,
    face: { eyes: 'happy', look: [.8, -.6], mouth: 'grin' }, arms: POSE.hips.arms }));
  drawStick(ctx, C(YOU, { x: 468, y: 1235, s: 545, t,
    face: { eyes: 'happy', look: [.4, -.7], mouth: 'grin' }, arms: POSE.handsUp.arms }));
} });
// 14 — cliffhanger: why does the horizon bend? PART 4
SHOTS.push({ start: T[13], end: T[14], tr: 'cut', draw(ctx, lt, t) {
  const dur = T[14] - T[13], p = lt / dur;
  seaBG(ctx, t, lt, { skyTop: '#ff8a5c', skyBot: '#ffe9c4', sun: [700, 745, 105], cloudA: .8, horizon: 920 });
  // exaggerated curved horizon: dashed arc + bent sea edge highlight
  ctx.save(); ctx.setLineDash([22, 18]); ctx.lineWidth = 9; ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(90, 905); ctx.quadraticCurveTo(540, 760, 990, 905); ctx.stroke(); ctx.restore();
  shipSide(ctx, 735, 1015 + Math.sin(t * 1.8) * 8, .62, Math.sin(t * 1.8) * .012, t, 'LESSON 3');
  for (let i = 0; i < 5; i++) sparkle(ctx, 470 + i * 120, 1120 + Math.sin(t * 4 + i) * 8, 24, .8);
  drawStick(ctx, C(CAPTAIN, { x: 285, y: 1235, s: 655, t, lean: .06,
    face: { eyes: 'normal', look: [.9, -.3], mouth: 'smirk', browAng: .25 },
    arms: { L: [.35, -.15], R: { ik: [.42, -.72], bend: -1 } }, armLen: 1.25 }));
  drawStick(ctx, C(YOU, { x: 112, y: 1185, s: 462, t,
    face: { eyes: 'wide', look: [.85, -.4], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  drawStick(ctx, C(PATCH, { x: 938, y: 1185, s: 432, t, patch: { pos: -1, lift: 0 },
    face: { eyes: 'wide', look: [-.85, -.45], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  bubble(ctx, 375, 385, 660, 205, ['WHY DOES THE', 'HORIZON BEND?'], 340, 625, backOut(clamp(inv(.34, .46, p))), 58);
  const pk = backOut(clamp(inv(.78, .88, p)));
  stampText(ctx, 792, 242, 'PART 4', '#d42a2a', 72, -.08, pk);
  if (pk > .5) text(ctx, 'TOMORROW', 792, 348, 46, '#ffffff', INK, 13);
} });
