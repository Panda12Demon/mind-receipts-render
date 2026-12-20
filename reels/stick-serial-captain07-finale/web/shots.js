// The Captain Who Forgot the Sea — Part 7 FINALE: he never forgot.
// ORIGINAL stick-figure skill characters/world only. No main-channel characters.
// CAPTAIN (navy + captain hat), YOU (red bandana teacher), PATCH (purple bandana + eye patch), SAILOR (blue).
// 13 shots timed to Kokoro line starts. Caption band y~1250-1420 (screen) kept clear of faces/props.
const CAPTAIN = { cols: PAL.navy, hat: 'captain' };
const CAPTAIN_BARE = { cols: PAL.navy, hat: 'none' };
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
  applyCam(ctx, cam, .1); drawSun(ctx, o.sun ? o.sun[0] : 905, o.sun ? o.sun[1] : 175, o.sun ? o.sun[2] : 74, t, .9);
  applyCam(ctx, cam, .14);
  drawCloud(ctx, 180 + t * 6, 240, 115, 1); drawCloud(ctx, 720 + t * 4, 150, 92, 2); drawCloud(ctx, 1030 + t * 5, 430, 68, 3, .9);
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
function saltCrystal(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  path(ctx, [[0, -34], [26, -8], [16, 30], [-18, 30], [-28, -10]]); fillStroke(ctx, '#ffffff', 6);
  line(ctx, 0, -34, -4, 30, 5, '#b9d4e8'); line(ctx, -28, -10, 26, -8, 5, '#b9d4e8');
  ctx.restore();
}
function captainHatIcon(ctx, x, y, s, rot = 0) {
  // standalone captain hat (same shape language as chars.js drawCaptainHat), s = head radius-ish
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-1.18, .04); ctx.quadraticCurveTo(-.72, -.78, 0, -.62);
  ctx.quadraticCurveTo(.72, -.78, 1.18, .04); ctx.quadraticCurveTo(0, .18, -1.18, .04); ctx.closePath();
  fillStroke(ctx, '#2b2230', .07);
  ctx.beginPath(); ctx.moveTo(-1.05, .02); ctx.quadraticCurveTo(0, .12, 1.05, .02);
  ctx.lineWidth = .06; ctx.strokeStyle = '#e8c04a'; ctx.stroke();
  circle(ctx, 0, -.52, .13); fillStroke(ctx, '#e8c04a', .05);
  ctx.restore();
}
function moonIcon(ctx, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  circle(ctx, 0, 0, 52); fillStroke(ctx, '#ffe9a8', 7);
  circle(ctx, -18, -12, 11); ctx.fillStyle = 'rgba(210,170,80,.45)'; ctx.fill();
  circle(ctx, 16, 18, 8); ctx.fillStyle = 'rgba(210,170,80,.45)'; ctx.fill();
  ctx.restore();
}
function hullIcon(ctx, x, y, s, t = 0) {
  ctx.save(); ctx.translate(x, y + Math.sin(t * 2.2) * 6 * s); ctx.scale(s, s);
  path(ctx, [[-120, -40], [120, -40], [82, 42], [-72, 42]]); fillStroke(ctx, '#9a5428', 8);
  rrect(ctx, -120, -66, 240, 28, 10); fillStroke(ctx, '#c47a3d', 7);
  line(ctx, -20, -66, -20, -150, 12, '#b47a43');
  ctx.beginPath(); ctx.moveTo(-12, -146); ctx.quadraticCurveTo(62, -112, 52, -70); ctx.quadraticCurveTo(16, -84, -12, -70); ctx.closePath(); fillStroke(ctx, '#f6ecd8', 6);
  ctx.restore();
}
function curveIcon(ctx, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.arc(0, 190, 210, Math.PI * 1.18, Math.PI * 1.82);
  ctx.lineWidth = 20; ctx.strokeStyle = '#8fd8ff'; ctx.lineCap = 'round'; ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 190, 210, Math.PI * 1.18, Math.PI * 1.82);
  ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.stroke();
  ctx.restore();
}
function sailIcon(ctx, x, y, s, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  line(ctx, -52, -95, -52, 95, 13, '#b47a43');
  ctx.beginPath(); ctx.moveTo(-42, -90); ctx.quadraticCurveTo(78 + Math.sin(t * 3) * 8, -40, 62, 55);
  ctx.quadraticCurveTo(8, 28, -42, 55); ctx.closePath(); fillStroke(ctx, '#f6ecd8', 7);
  ctx.restore();
}
function confetti(ctx, t, lt, n = 46) {
  const cols = ['#e0392f', '#ffe14d', '#35d07f', '#35b6d9', '#7a4bc4', '#ff9a5c'];
  for (let i = 0; i < n; i++) {
    const px = 90 + ((i * 173) % 900);
    const fall = ((lt * (150 + (i % 5) * 36) + i * 97) % 980);
    const py = 120 + fall;
    if (py > 1080) continue;
    ctx.save(); ctx.translate(px + Math.sin(t * 3 + i) * 22, py); ctx.rotate(t * (2 + (i % 4)) + i);
    ctx.fillStyle = cols[i % cols.length]; ctx.fillRect(-13, -6, 26, 12);
    ctx.restore();
  }
}
function checkMark(ctx, x, y, s, k) {
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k);
  circle(ctx, 0, 0, 30); fillStroke(ctx, '#35d07f', 6);
  ctx.beginPath(); ctx.moveTo(-15, 1); ctx.lineTo(-4, 14); ctx.lineTo(18, -14);
  ctx.lineWidth = 9; ctx.strokeStyle = '#ffffff'; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.restore();
}
const LESSONS = ['1  SALTY SEA', '2  SHIPS FLOAT', '3  MOON PULLS', '4  EARTH CURVES', '5  WIND PUSHES', '6  DEEP IS DARK'];
function sailAllLessons(ctx, x, y, w, h, lt) {
  ctx.save(); ctx.translate(x, y);
  drawMast(ctx, 0, -h / 2 - 120, h / 2 + 170, 42);
  ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); ctx.quadraticCurveTo(0, -h / 2 - 42, w / 2, -h / 2);
  ctx.quadraticCurveTo(w / 2 + 46, 0, w / 2 - 30, h / 2);
  ctx.quadraticCurveTo(0, h / 2 + 36, -w / 2 + 30, h / 2);
  ctx.quadraticCurveTo(-w / 2 - 46, 0, -w / 2, -h / 2); ctx.closePath();
  fillStroke(ctx, '#f6ecd8', 9);
  ctx.save(); ctx.globalAlpha = .14; ctx.fillStyle = '#c9b48a'; ctx.fillRect(w * .2, -h / 2, w * .28, h); ctx.restore();
  text(ctx, 'SIX LESSONS', 0, -h * .4, 58, '#4a4238', null, 0);
  line(ctx, -205, -h * .4 + 44, 205, -h * .4 + 44, 8, '#8a7a5f');
  LESSONS.forEach((s, i) => {
    const ry = -h * .25 + i * h * .105;
    const k = backOut(clamp(inv(.25 + i * .22, .55 + i * .22, lt)));
    if (k <= 0) return;
    ctx.save(); ctx.translate(0, ry); ctx.scale(k, k);
    text(ctx, s, -28, 0, 47, i % 2 ? '#2a6f9e' : '#4a4238', null, 0);
    checkMark(ctx, w * .38, 0, .82, 1);
    ctx.restore();
  });
  ctx.restore();
}
function suitcase(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rrect(ctx, -95, -62, 190, 124, 22); fillStroke(ctx, '#8a5a33', 8);
  line(ctx, -95, 0, 95, 0, 9, '#6e4525');
  line(ctx, -58, -62, -58, 62, 12, '#5a3a22'); line(ctx, 58, -62, 58, 62, 12, '#5a3a22');
  ctx.beginPath(); ctx.arc(0, -62, 42, Math.PI, 0); ctx.lineWidth = 11; ctx.strokeStyle = INK; ctx.stroke();
  saltCrystal(ctx, 0, 30, .5, .15);
  ctx.restore();
}

const SHOTS = [];
// S0 hook: sunrise echo of Part 1 framing, but captain sharp-eyed and smug; crew jaws drop.
SHOTS.push({ start: 0, end: 2.56, tr: 'whip', draw(ctx, lt, t) {
  deck(ctx, t, lt, { skyTop: '#ff9a5c', skyBot: '#ffe9c4', sun: [540, 640, 105], sunPow: 1.15, farShip: [150, .48] });
  drawMast(ctx, 105, -200, 1080, 54); drawRigging(ctx, 250, 1020, 150, 180, 9, 105);
  drawBarrel(ctx, 950, 1235, 1.3); drawCrate(ctx, 125, 1235, 185, 155, 0, 'TEA');
  drawStick(ctx, C(YOU, { x: 238, y: 1235, s: 560, t,
    face: { eyes: 'wide', look: [.85, -.2], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  drawStick(ctx, C(PATCH, { x: 858, y: 1235, s: 560, t, patch: { pos: -1, lift: 0 },
    face: { eyes: 'wide', look: [-.85, -.2], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  drawStick(ctx, C(CAPTAIN, { x: 548, y: 1255, s: 700, t, headTilt: -.03,
    face: { eyes: 'normal', look: [0, -.05], mouth: 'smirk', browAng: .3 },
    arms: POSE.hips.arms }));
  sparklesAt(ctx, t, [[410, 560], [690, 545]]);
  const bk = backOut(clamp(lt / .38));
  ctx.save(); ctx.translate(540, 300); ctx.scale(bk, bk); ctx.rotate(-.02);
  text(ctx, 'HE REMEMBERS', 0, -50, 82, '#ffffff', INK, 16);
  text(ctx, 'EVERYTHING', 0, 48, 104, '#ffe14d', INK, 18); ctx.restore();
} });
// S1 rapid list: six lesson icons pop in a row as he counts them off.
SHOTS.push({ start: 2.56, end: 5.6, tr: 'whip', draw(ctx, lt, t) {
  deck(ctx, t, lt, { farShip: [920, .46] });
  drawBarrel(ctx, 105, 1235, 1.2); drawCrate(ctx, 970, 1235, 185, 155, 0, 'RUM');
  const icons = [
    (x, y) => saltCrystal(ctx, x, y, 1.25, .15),
    (x, y) => hullIcon(ctx, x, y + 18, .62, t),
    (x, y) => moonIcon(ctx, x, y, .95),
    (x, y) => curveIcon(ctx, x, y + 6, .62),
    (x, y) => sailIcon(ctx, x, y, .8, t),
    (x, y) => drawLantern(ctx, x, y + 8, .95, 1, t),
  ];
  const labels = ['SALT', 'SHIPS', 'TIDES', 'HORIZON', 'WIND', 'DARK'];
  icons.forEach((fn, i) => {
    const x = 150 + i * 156, y = 395 + (i % 2) * 40;
    const k = backOut(clamp(inv(i * .3, i * .3 + .35, lt)));
    if (k <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.translate(-x, -y);
    circle(ctx, x, y, 76); fillStroke(ctx, 'rgba(34,28,34,.88)', 7);
    fn(x, y);
    text(ctx, labels[i], x, y + 118, 31, '#ffffff', INK, 10);
    ctx.restore();
  });
  drawStick(ctx, C(CAPTAIN, { x: 540, y: 1245, s: 665, t,
    face: { eyes: 'normal', look: [Math.sin(t * 2.4) * .8, -.75], mouth: 'grin', browAng: .2 },
    arms: { L: [.35, -.15], R: { ik: [.34, -.92], bend: -1 } }, armLen: 1.2 }));
  drawStick(ctx, C(YOU, { x: 215, y: 1235, s: 545, t,
    face: { eyes: 'wide', look: [.7, -.8], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  drawStick(ctx, C(SAILOR, { x: 870, y: 1235, s: 545, t,
    face: { eyes: 'wide', look: [-.7, -.8], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
} });
// S2 crew jaws drop: "You never forgot?"
SHOTS.push({ start: 5.6, end: 8.0, tr: 'whip', draw(ctx, lt, t) {
  deck(ctx, t, lt);
  drawBarrel(ctx, 105, 1235, 1.2); drawCannon(ctx, 965, 1225, 1.0, -.05, -1);
  drawStick(ctx, C(YOU, { x: 225, y: 1235, s: 585, t,
    face: { eyes: 'wide', look: [.85, -.35], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  drawStick(ctx, C(PATCH, { x: 855, y: 1235, s: 585, t, patch: { pos: -1, lift: 0 },
    face: { eyes: 'wide', look: [-.85, -.35], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  drawStick(ctx, C(CAPTAIN, { x: 500, y: 1255, s: 695, t, headTilt: .04,
    face: { eyes: 'normal', look: [-.55, -.15], mouth: 'smirk', browAng: .3 }, arms: POSE.hips.arms }));
  qMarks(ctx, 225, 520, t, 2); qMarks(ctx, 855, 520, t + 1, 2);
  bubble(ctx, 430, 355, 700, 185, ['YOU NEVER', 'FORGOT?!'], 300, 610, backOut(clamp(inv(1.15, 1.5, lt))), 62);
} });
// S3 reveal: testing before retiring (suitcase packed).
SHOTS.push({ start: 8.0, end: 10.96, tr: 'whip', draw(ctx, lt, t) {
  deck(ctx, t, lt, { sun: [150, 175, 70] });
  drawMast(ctx, 970, -200, 1080, 52); drawRigging(ctx, 830, 1020, 920, 180, 9, 100);
  suitcase(ctx, 855, 1155, 1.05, -.04);
  drawStick(ctx, C(CAPTAIN, { x: 430, y: 1245, s: 690, t, bob: -Math.abs(Math.sin(t * 5)) * .015,
    face: { eyes: 'happy', look: [.4, -.2], mouth: 'grin', browUp: 1 }, arms: POSE.handsUp.arms }));
  drawStick(ctx, C(YOU, { x: 185, y: 1235, s: 555, t,
    face: { eyes: 'wide', look: [.85, -.35], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  drawStick(ctx, C(PATCH, { x: 790, y: 1235, s: 555, t, patch: { pos: -1, lift: 0 },
    face: { eyes: 'wide', look: [-.85, -.35], mouth: 'o', browUp: 1 },
    arms: { L: [1.55, -.55], R: [1.55, -.55] } }));
  bubble(ctx, 470, 360, 760, 205, ['I WAS TESTING', 'YOU!'], 450, 625, backOut(clamp(inv(.55, .9, lt))), 66);
  const rk = backOut(clamp(inv(1.95, 2.3, lt)));
  if (rk > 0) { ctx.save(); ctx.translate(845, 1010); ctx.scale(rk, rk); ctx.rotate(.05);
    rrect(ctx, -185, -46, 370, 92, 24); fillStroke(ctx, '#221c22', 8);
    text(ctx, 'RETIRING', 0, 2, 50, '#ffe14d', null, 0); ctx.restore(); }
} });
// S4 the sail with all six chalk lessons; crew points, captain proud.
SHOTS.push({ start: 10.96, end: 14.0, tr: 'whip', draw(ctx, lt, t) {
  deck(ctx, t, lt, { farShip: [140, .44] });
  sailAllLessons(ctx, 545, 585, 650, 600, lt);
  drawBarrel(ctx, 100, 1235, 1.15); drawCrate(ctx, 975, 1235, 175, 145, 0, 'TEA');
  drawStick(ctx, C(YOU, { x: 205, y: 1235, s: 560, t,
    face: { eyes: 'happy', look: [.8, -.7], mouth: 'grin' },
    arms: { L: [.35, -.15], R: { ik: [.36, -.88], bend: -1 } }, armLen: 1.2 }));
  drawStick(ctx, C(CAPTAIN, { x: 875, y: 1235, s: 600, t,
    face: { eyes: 'happy', look: [-.8, -.6], mouth: 'grin' }, arms: POSE.hips.arms }));
} });
// S5 recap 1: rivers in, salt stays.
SHOTS.push({ start: 14.0, end: 17.12, tr: 'whip', draw(ctx, lt, t) {
  seaBG(ctx, t, lt);
  ctx.save(); ctx.translate(330, 1010);
  path(ctx, [[-260, 0], [-130, -300], [20, -390], [170, -280], [270, 0]]); fillStroke(ctx, '#7fae56', 8);
  path(ctx, [[-90, -290], [-20, -365], [70, -300], [40, -215], [-55, -215]]); fillStroke(ctx, '#9aa3ad', 7);
  ctx.beginPath(); ctx.moveTo(30, -300); ctx.quadraticCurveTo(150, -190, 210, -60); ctx.quadraticCurveTo(240, -10, 330, 15);
  ctx.lineWidth = 42; ctx.strokeStyle = '#35b6d9'; ctx.lineCap = 'round'; ctx.stroke();
  ctx.restore();
  for (let i = 0; i < 3; i++) {
    const p = (t * .4 + i / 3) % 1;
    saltCrystal(ctx, lerp(470, 760, p), 990 + Math.sin(p * 6) * 18, .6, p * 3);
  }
  ctx.save(); ctx.translate(800, 1085);
  path(ctx, [[-190, 0], [-95, -88], [0, -135], [105, -82], [195, 0]]); fillStroke(ctx, '#ffffff', 8);
  saltCrystal(ctx, -60, -58, .8, .2); saltCrystal(ctx, 45, -88, .9, -.15);
  ctx.restore();
  const sk = backOut(clamp(inv(.5, .85, lt)));
  ctx.save(); ctx.translate(650, 430); ctx.scale(sk, sk); ctx.rotate(-.02);
  text(ctx, '1. SALT STAYS', 0, -40, 68, '#ffffff', INK, 15);
  text(ctx, 'BEHIND', 0, 42, 68, '#8fd8ff', INK, 15); ctx.restore();
  drawStick(ctx, C(YOU, { x: 210, y: 1235, s: 560, t,
    face: { eyes: 'normal', look: [.8, -.5], mouth: 'smile' },
    arms: { L: [.35, -.15], R: { ik: [.36, -.8], bend: -1 } }, armLen: 1.2 }));
  drawStick(ctx, C(CAPTAIN, { x: 950, y: 1205, s: 470, t,
    face: { eyes: 'happy', look: [-.8, -.5], mouth: 'grin' }, arms: POSE.hips.arms }));
} });
// S6 recap 2: ships float, pushing water aside.
SHOTS.push({ start: 17.12, end: 19.36, tr: 'whip', draw(ctx, lt, t) {
  seaBG(ctx, t, lt);
  const bobY = Math.sin(t * 1.9) * 12;
  ctx.save(); ctx.translate(545, 835 + bobY); ctx.rotate(Math.sin(t * 1.9) * .014);
  path(ctx, [[-330, -150], [330, -150], [245, 95], [-205, 95]]); fillStroke(ctx, '#9a5428', 10);
  line(ctx, -318, -72, 318, -72, 13, '#7a3f1e'); line(ctx, -292, 8, 292, 8, 13, '#7a3f1e');
  rrect(ctx, -330, -205, 660, 58, 16); fillStroke(ctx, '#c47a3d', 8);
  drawMast(ctx, -40, -640, -195, 40);
  ctx.beginPath(); ctx.moveTo(-15, -600); ctx.quadraticCurveTo(190, -510, 165, -340);
  ctx.quadraticCurveTo(60, -390, -15, -340); ctx.closePath(); fillStroke(ctx, '#f6ecd8', 8);
  ctx.restore();
  // displaced-water arrows pushing out sideways
  [[215, -1], [880, 1]].forEach(([ax, dir]) => {
    const p = (t * .55) % 1;
    ctx.save(); ctx.globalAlpha = .4 + .6 * Math.sin(p * Math.PI);
    const x = ax + dir * p * 70;
    path(ctx, [[x + dir * 52, 945], [x - dir * 18, 911], [x - dir * 18, 979]]); fillStroke(ctx, '#ffe14d', 6);
    ctx.restore();
  });
  const fk = backOut(clamp(inv(.35, .7, lt)));
  ctx.save(); ctx.translate(545, 360); ctx.scale(fk, fk); ctx.rotate(-.02);
  text(ctx, '2. SHIPS FLOAT', 0, -40, 68, '#ffffff', INK, 15);
  text(ctx, 'PUSHING WATER ASIDE', 0, 40, 46, '#8fd8ff', INK, 12); ctx.restore();
  drawStick(ctx, C(PATCH, { x: 185, y: 1235, s: 555, t, patch: { pos: -1, lift: 0 },
    face: { eyes: 'happy', look: [.85, -.55], mouth: 'grin' }, arms: POSE.handsUp.arms }));
  drawStick(ctx, C(CAPTAIN, { x: 905, y: 1235, s: 560, t,
    face: { eyes: 'happy', look: [-.85, -.55], mouth: 'grin' }, arms: POSE.hips.arms }));
} });
// S7 recap 3+4: moon pulls tides / Earth curves away (split beat).
SHOTS.push({ start: 19.36, end: 21.76, tr: 'whip', draw(ctx, lt, t) {
  seaBG(ctx, t, lt, { skyTop: '#2b3a6e', skyBot: '#8fb8dd', sun: [150, 150, 46] });
  moonIcon(ctx, 300, 335, 1.5);
  // pull arrows moon -> tide bulge
  for (let i = 0; i < 3; i++) {
    const p = (t * .5 + i / 3) % 1;
    const ax = lerp(320, 360, p), ay = lerp(460, 800, p);
    ctx.save(); ctx.globalAlpha = .35 + .65 * Math.sin(p * Math.PI);
    path(ctx, [[ax, ay + 44], [ax - 30, ay - 16], [ax + 30, ay - 16]]); fillStroke(ctx, '#ffe14d', 6);
    ctx.restore();
  }
  ctx.beginPath(); ctx.moveTo(90, 1010); ctx.quadraticCurveTo(300, 800, 520, 985);
  ctx.lineWidth = 46; ctx.strokeStyle = '#35b6d9'; ctx.lineCap = 'round'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(90, 1010); ctx.quadraticCurveTo(300, 800, 520, 985);
  ctx.lineWidth = 15; ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.stroke();
  const mk = backOut(clamp(inv(.3, .65, lt)));
  ctx.save(); ctx.translate(300, 555); ctx.scale(mk, mk);
  text(ctx, '3. MOON PULLS', 0, 0, 54, '#ffffff', INK, 13); ctx.restore();
  // curved horizon with ship sinking over it
  curveIcon(ctx, 790, 715, 1.35);
  hullIcon(ctx, 790 + Math.sin(t * 1.4) * 8, 590, .72, t);
  const ck = backOut(clamp(inv(1.15, 1.5, lt)));
  ctx.save(); ctx.translate(790, 430); ctx.scale(ck, ck);
  text(ctx, '4. EARTH CURVES', 0, 0, 54, '#ffffff', INK, 13); ctx.restore();
  drawStick(ctx, C(SAILOR, { x: 250, y: 1235, s: 555, t,
    face: { eyes: 'normal', look: [.4, -.85], mouth: 'smile' },
    arms: { L: [.35, -.15], R: { ik: [.3, -.9], bend: -1 } }, armLen: 1.2 }));
  drawStick(ctx, C(CAPTAIN, { x: 835, y: 1235, s: 570, t,
    face: { eyes: 'happy', look: [-.4, -.8], mouth: 'grin' }, arms: POSE.hips.arms }));
} });
// S8 recap 5+6: wind pushes sails / deep water swallows light (lantern).
SHOTS.push({ start: 21.76, end: 24.96, tr: 'whip', draw(ctx, lt, t) {
  seaBG(ctx, t, lt, { skyTop: '#3ea6ee', skyBot: '#c9ecfb' });
  sailIcon(ctx, 330, 560, 1.9, t);
  // wind swirls pushing the sail
  for (let i = 0; i < 3; i++) {
    const p = (t * .6 + i / 3) % 1;
    const wx = lerp(150, 320, p), wy = 430 + i * 130 + Math.sin(p * 9 + i) * 16;
    ctx.save(); ctx.globalAlpha = .3 + .7 * Math.sin(p * Math.PI); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(wx - 80, wy); ctx.quadraticCurveTo(wx, wy - 34, wx + 70, wy);
    ctx.lineWidth = 15; ctx.strokeStyle = '#ffd23a'; ctx.stroke();
    path(ctx, [[wx + 104, wy], [wx + 58, wy - 26], [wx + 58, wy + 26]]); fillStroke(ctx, '#ffd23a', 5);
    ctx.restore();
  }
  const wk = backOut(clamp(inv(.3, .65, lt)));
  ctx.save(); ctx.translate(345, 295); ctx.scale(wk, wk);
  text(ctx, '5. WIND PUSHES', 0, 0, 54, '#ffffff', INK, 13); ctx.restore();
  // deep dark wedge with lantern glow fading down
  ctx.save();
  const g = ctx.createLinearGradient(0, 905, 0, 1120);
  g.addColorStop(0, 'rgba(10,40,80,.12)'); g.addColorStop(1, 'rgba(4,10,34,.92)');
  path(ctx, [[615, 905], [1010, 905], [1010, 1120], [615, 1120]]); ctx.fillStyle = g; ctx.fill();
  const g2 = ctx.createLinearGradient(615, 0, 1010, 0);
  g2.addColorStop(0, 'rgba(4,10,34,0)'); g2.addColorStop(.45, 'rgba(4,10,34,.38)'); g2.addColorStop(1, 'rgba(4,10,34,.55)');
  path(ctx, [[615, 905], [1010, 905], [1010, 1120], [615, 1120]]); ctx.fillStyle = g2; ctx.fill();
  ctx.restore();
  drawLantern(ctx, 805, 790, 1.35, 1, t);
  droplet(ctx, 690, 980, .7, '#7fc4e8'); droplet(ctx, 920, 1030, .55, '#5a9ec8');
  const dk = backOut(clamp(inv(1.15, 1.5, lt)));
  ctx.save(); ctx.translate(755, 520); ctx.scale(dk, dk);
  text(ctx, '6. DEEP IS DARK', 0, 0, 50, '#ffffff', INK, 13); ctx.restore();
  drawStick(ctx, C(YOU, { x: 245, y: 1235, s: 555, t,
    face: { eyes: 'happy', look: [.6, -.7], mouth: 'grin' }, arms: POSE.handsUp.arms }));
  drawStick(ctx, C(CAPTAIN, { x: 545, y: 1235, s: 575, t,
    face: { eyes: 'happy', look: [.3, -.6], mouth: 'grin' }, arms: POSE.hips.arms }));
} });
// S9 "You passed" — captain takes his hat off, stamp lands.
SHOTS.push({ start: 24.96, end: 27.6, tr: 'whip', draw(ctx, lt, t) {
  deck(ctx, t, lt, { farShip: [150, .46] });
  drawBarrel(ctx, 105, 1235, 1.2); drawCrate(ctx, 970, 1235, 180, 150, 0, 'TEA');
  const lift = clamp(inv(1.05, 1.9, lt));
  drawStick(ctx, C(CAPTAIN_BARE, { x: 475, y: 1245, s: 690, t,
    face: { eyes: 'happy', look: [.55, -.35], mouth: 'grin', browUp: 1 },
    arms: { L: [.35, -.15], R: { ik: [.3, -.95 - lift * .12], bend: -1 } }, armLen: 1.2 }));
  // hat rises off his head into his raised hand
  const hx = lerp(475, 660, lift), hy = lerp(655, 520, lift) + Math.sin(lift * Math.PI) * -36;
  captainHatIcon(ctx, hx, hy, 128, lift * .18);
  sparklesAt(ctx, t, [[hx - 130, hy - 40], [hx + 140, hy - 20]]);
  drawStick(ctx, C(YOU, { x: 825, y: 1235, s: 575, t,
    face: { eyes: 'wide', look: [-.8, -.6], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  drawStick(ctx, C(PATCH, { x: 190, y: 1235, s: 550, t, patch: { pos: -1, lift: 0 },
    face: { eyes: 'happy', look: [.85, -.5], mouth: 'grin' }, arms: POSE.handsUp.arms }));
  stampText(ctx, 405, 415, 'YOU PASSED', '#1e7a38', 76, -.07, backOut(clamp(inv(.12, .48, lt))));
} });
// S10 hat pass close-up: hat travels from old captain to teacher's head.
SHOTS.push({ start: 27.6, end: 30.16, tr: 'whip', draw(ctx, lt, t) {
  deck(ctx, t, lt, { skyTop: '#ff9a5c', skyBot: '#ffe9c4', sun: [540, 600, 95], sunPow: 1.05 });
  drawMast(ctx, 105, -200, 1080, 52); drawRigging(ctx, 250, 1020, 150, 180, 9, 100);
  const p = clamp(inv(.3, 2.0, lt));
  const pe = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
  drawStick(ctx, C(CAPTAIN_BARE, { x: 300, y: 1245, s: 675, t, lean: .05,
    face: { eyes: 'happy', look: [.85, -.55], mouth: 'grin' },
    arms: { L: [.35, -.15], R: { ik: [.42, -.85], bend: -1 } }, armLen: 1.25 }));
  drawStick(ctx, C(YOU, { x: 745, y: 1245, s: 675, t, bob: p > .92 ? -Math.abs(Math.sin(t * 7)) * .02 : 0,
    face: { eyes: p > .85 ? 'happy' : 'wide', look: [-.6, -.8], mouth: p > .85 ? 'grin' : 'o', browUp: 1 },
    arms: p > .85 ? POSE.handsUp.arms : { L: [.4, -.2], R: [.4, -.2] } }));
  // hat arc: captain hand -> teacher head (over her red bandana, identity kept)
  const hx = lerp(545, 745, pe), hy = lerp(560, 612, pe) - Math.sin(pe * Math.PI) * 150;
  captainHatIcon(ctx, hx, hy, 132, Math.sin(pe * Math.PI) * -.22);
  sparklesAt(ctx, t, [[hx - 150, hy + 30], [hx + 150, hy + 10], [745, 480]]);
  drawStick(ctx, C(SAILOR, { x: 960, y: 1205, s: 455, t,
    face: { eyes: 'happy', look: [-.8, -.6], mouth: 'grin' }, arms: POSE.handsUp.arms }));
  if (p > .92) stampText(ctx, 745, 395, 'NEW CAPTAIN', '#d42a2a', 58, -.06, backOut(clamp(inv(2.05, 2.35, lt))));
} });
// S11 celebration: teacher wearing captain hat, confetti, crew cheers, final stamp.
SHOTS.push({ start: 30.16, end: 32.48, tr: 'whip', draw(ctx, lt, t) {
  deck(ctx, t, lt, { farShip: [920, .46] });
  drawBarrel(ctx, 100, 1235, 1.2); drawCrate(ctx, 975, 1235, 180, 150, 0, 'TEA');
  confetti(ctx, t, lt, 52);
  const bounce = i => -Math.abs(Math.sin(t * 6.5 + i)) * .03;
  drawStick(ctx, C(PATCH, { x: 215, y: 1235, s: 565, t, patch: { pos: -1, lift: 0 }, bob: bounce(1),
    face: { eyes: 'happy', look: [.8, -.4], mouth: 'grin' }, arms: POSE.handsUp.arms }));
  drawStick(ctx, C(SAILOR, { x: 865, y: 1235, s: 565, t, bob: bounce(2),
    face: { eyes: 'happy', look: [-.8, -.4], mouth: 'grin' }, arms: POSE.handsUp.arms }));
  drawStick(ctx, C(CAPTAIN_BARE, { x: 705, y: 1205, s: 480, t, bob: bounce(3),
    face: { eyes: 'happy', look: [-.8, -.45], mouth: 'grin' }, arms: POSE.handsUp.arms }));
  drawStick(ctx, C(YOU, { x: 500, y: 1255, s: 705, t, bob: bounce(0),
    face: { eyes: 'happy', look: [0, -.25], mouth: 'grin', browUp: 1 }, arms: POSE.handsUp.arms }));
  captainHatIcon(ctx, 500, 612 + bounce(0) * 705, 134, -.04);
  sparklesAt(ctx, t, [[330, 520], [675, 500], [500, 430]]);
  stampText(ctx, 540, 395, 'LESSON COMPLETE', '#1e7a38', 66, -.06, backOut(clamp(inv(.65, 1.0, lt))));
  const nk = backOut(clamp(inv(1.45, 1.75, lt)));
  if (nk > 0) { ctx.save(); ctx.translate(540, 505); ctx.scale(nk, nk);
    text(ctx, 'NEW CAPTAIN!', 0, 0, 62, '#ffe14d', INK, 15); ctx.restore(); }
} });
// S12 loop ending: sunrise framing echoes Part 1, teacher now center in captain hat, forgot the sea.
SHOTS.push({ start: 32.48, end: 36.34, tr: 'cut', draw(ctx, lt, t) {
  deck(ctx, t, lt, { skyTop: '#ff9a5c', skyBot: '#ffe9c4', sun: [540, 640, 105], sunPow: 1.15, farShip: [150, .48] });
  drawMast(ctx, 105, -200, 1080, 54); drawRigging(ctx, 250, 1020, 150, 180, 9, 105);
  drawBarrel(ctx, 950, 1235, 1.3); drawCrate(ctx, 125, 1235, 185, 155, 0, 'TEA');
  drawStick(ctx, C(CAPTAIN_BARE, { x: 238, y: 1235, s: 560, t,
    face: { eyes: 'wide', look: [.85, -.2], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  drawStick(ctx, C(PATCH, { x: 858, y: 1235, s: 560, t, patch: { pos: -1, lift: 0 },
    face: { eyes: 'wide', look: [-.85, -.2], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  drawStick(ctx, C(YOU, { x: 548, y: 1255, s: 700, t, headTilt: Math.sin(t * 2.2) * .05,
    face: { eyes: 'wide', look: [Math.sin(t * 3) * .7, -.1], mouth: 'o', browUp: 1, browAng: -.3 },
    arms: { L: [.85, -1.9], R: [.85, -1.9] } }));
  captainHatIcon(ctx, 548, 622, 133, Math.sin(t * 2.2) * .04);
  qMarks(ctx, 548, 455, t, 3);
  const bk = backOut(clamp(inv(2.35, 2.75, lt)));
  if (bk > 0) { ctx.save(); ctx.translate(540, 300); ctx.scale(bk, bk); ctx.rotate(-.02);
    text(ctx, 'THE NEW CAPTAIN', 0, -48, 64, '#ffffff', INK, 15);
    text(ctx, 'FORGOT THE SEA', 0, 44, 84, '#ffe14d', INK, 17); ctx.restore(); }
} });
