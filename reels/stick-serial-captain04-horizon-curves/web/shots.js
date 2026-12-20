// The Captain Who Forgot the Sea — Part 4: Why the horizon curves.
// ORIGINAL stick-figure skill characters/world only.
// CAPTAIN (navy + captain hat), YOU (red bandana teacher), PATCH (purple bandana + eye patch), SAILOR (blue).
// 14 shots timed to Kokoro line starts. Caption band y~1250-1420 kept clear of faces/props.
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
function pill(ctx, x, y, txt, col, size, k) {
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(-.02);
  const w = txt.length * size * .66 + 70;
  rrect(ctx, -w / 2, -size * .78, w, size * 1.56, 28); fillStroke(ctx, col, 8);
  text(ctx, txt, 0, 2, size, '#ffffff', null, 0); ctx.restore();
}
function ropeLine(ctx, x1, y1, x2, y2, sag = 60) {
  ctx.save(); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  ctx.lineWidth = 17; ctx.strokeStyle = '#c9a15a'; ctx.stroke();
  ctx.setLineDash([16, 14]); ctx.lineWidth = 17; ctx.strokeStyle = 'rgba(122,84,32,.55)'; ctx.stroke();
  ctx.restore();
}
function ropeCoil(ctx, x, y, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let i = 0; i < 3; i++) { ellipse(ctx, 0, -i * 26, 105 - i * 16, 34 - i * 4); fillStroke(ctx, i % 2 ? '#b98d4a' : '#c9a15a', 7); }
  ellipse(ctx, 0, -58, 42, 15); fillStroke(ctx, '#8a652e', 6);
  ctx.restore();
}
function curvedSeaFront(ctx, t, topY, bulge) {
  const g = ctx.createLinearGradient(0, topY - bulge, 0, 1500);
  g.addColorStop(0, '#35b6d9'); g.addColorStop(.35, '#18a3c0'); g.addColorStop(1, '#0d7fa6');
  ctx.beginPath(); ctx.moveTo(-160, topY);
  ctx.quadraticCurveTo(540, topY - bulge * 2, 1240, topY);
  ctx.lineTo(1240, 1560); ctx.lineTo(-160, 1560); ctx.closePath();
  ctx.fillStyle = g; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-160, topY); ctx.quadraticCurveTo(540, topY - bulge * 2, 1240, topY);
  ctx.lineWidth = 9; ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.stroke();
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < 16; i++) {
    const wx = -60 + (i * 83 + t * 26) % 1180, wy = topY + 46 + (i % 4) * 62 + Math.sin(i * 2.1) * 10;
    ctx.beginPath(); ctx.moveTo(wx, wy); ctx.quadraticCurveTo(wx + 34, wy - 11, wx + 68, wy);
    ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(210,250,255,.6)'; ctx.stroke();
  }
  ctx.restore();
}
function eyeIcon(ctx, x, y, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-72, 0); ctx.quadraticCurveTo(0, -58, 72, 0); ctx.quadraticCurveTo(0, 58, -72, 0); ctx.closePath();
  fillStroke(ctx, '#ffffff', 8);
  circle(ctx, 14, 0, 27); fillStroke(ctx, '#2a6f9e', 6);
  circle(ctx, 14, 0, 12); ctx.fillStyle = INK; ctx.fill();
  circle(ctx, 20, -7, 5); ctx.fillStyle = '#fff'; ctx.fill();
  ctx.restore();
}
function dashedLine(ctx, x1, y1, x2, y2, col = '#ffe14d', lw = 10) {
  ctx.save(); ctx.setLineDash([26, 20]); ctx.lineCap = 'round';
  line(ctx, x1, y1, x2, y2, lw, col); ctx.restore();
}
function telescope(ctx, x, y, ang, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  path(ctx, [[0, -21], [215, -38], [215, 38], [0, 21]]); fillStroke(ctx, '#8a5a33', 7);
  rrect(ctx, 58, -28, 30, 56, 6); fillStroke(ctx, '#e2b04a', 6);
  rrect(ctx, 140, -35, 32, 70, 6); fillStroke(ctx, '#e2b04a', 6);
  ellipse(ctx, 218, 0, 15, 39); fillStroke(ctx, '#8fd8ff', 7);
  ellipse(ctx, 220, -12, 6, 14, -.3); ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fill();
  ctx.restore();
}
function windStreaks(ctx, t, n = 7, y0 = 330, strong = 1) {
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const p = ((t * .55 * strong + i / n) % 1);
    const x = lerp(-260, 1180, p), y = y0 + (i % 4) * 128 + Math.sin(i * 2.4 + t * 3) * 22;
    const len = 150 + (i % 3) * 70;
    ctx.globalAlpha = Math.sin(p * Math.PI) * .85;
    ctx.beginPath(); ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + len * .55, y - 34, x + len, y - 6);
    ctx.lineWidth = 16; ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.stroke();
    ctx.beginPath(); ctx.arc(x + len + 26, y - 16, 24, Math.PI * .9, Math.PI * 2.25);
    ctx.lineWidth = 11; ctx.stroke();
  }
  ctx.restore();
}
function sailChalk4(ctx, x, y, w, h, reveal) {
  ctx.save(); ctx.translate(x, y);
  drawMast(ctx, 0, -h / 2 - 130, h / 2 + 190, 42);
  ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); ctx.quadraticCurveTo(0, -h / 2 - 42, w / 2, -h / 2);
  ctx.quadraticCurveTo(w / 2 + 46, 0, w / 2 - 30, h / 2);
  ctx.quadraticCurveTo(0, h / 2 + 36, -w / 2 + 30, h / 2);
  ctx.quadraticCurveTo(-w / 2 - 46, 0, -w / 2, -h / 2); ctx.closePath();
  fillStroke(ctx, '#f6ecd8', 9);
  ctx.save(); ctx.globalAlpha = .16; ctx.fillStyle = '#c9b48a';
  ctx.fillRect(w * .18, -h / 2, w * .3, h); ctx.restore();
  ctx.save(); ctx.globalAlpha = .42;
  text(ctx, '1 SALTY   2 FLOATS   3 TIDES', 0, -h * .42, 37, '#6a5c48', null, 0);
  ctx.restore();
  if (reveal > 0) {
    ctx.save(); ctx.globalAlpha = clamp(reveal);
    text(ctx, 'LESSON 4', 0, -h * .24, 74, '#4a4238', null, 0);
    line(ctx, -200, -h * .24 + 56, 200, -h * .24 + 56, 8, '#8a7a5f');
    text(ctx, 'EARTH CURVES', 0, -h * .05, 62, '#2a6f9e', null, 0);
    ctx.beginPath(); ctx.moveTo(-215, h * .3); ctx.quadraticCurveTo(0, h * .13, 215, h * .3);
    ctx.lineWidth = 9; ctx.strokeStyle = '#2a6f9e'; ctx.lineCap = 'round'; ctx.stroke();
    ctx.save(); ctx.translate(40, h * .22); ctx.rotate(.16);
    path(ctx, [[-52, 0], [52, 0], [36, 26], [-36, 26]]); fillStroke(ctx, '#8a5a33', 5);
    line(ctx, 0, 0, 0, -62, 8, '#8a5a33');
    path(ctx, [[4, -60], [40, -34], [4, -18]]); fillStroke(ctx, '#ffffff', 4);
    ctx.restore();
    ctx.restore();
  }
  ctx.restore();
}
function globe(ctx, x, y, r, t) {
  ctx.save(); ctx.translate(x, y);
  circle(ctx, 0, 0, r); fillStroke(ctx, '#35a6d9', 9);
  ctx.save(); circle(ctx, 0, 0, r); ctx.clip();
  ctx.fillStyle = '#5dbb63';
  [[-.45, -.35, .42], [.3, -.55, .34], [.45, .25, .46], [-.3, .45, .38], [.05, .05, .3]].forEach(([gx, gy, gr]) => {
    ctx.beginPath(); ctx.ellipse(gx * r, gy * r, gr * r, gr * r * .72, gx, 0, TAU); ctx.fill();
  });
  ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.ellipse(-r * .42, -r * .5, r * .4, r * .2, -.6, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(20,40,90,.22)'; ctx.fillRect(r * .35, -r, r, r * 2);
  ctx.restore();
  circle(ctx, 0, 0, r); ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, r + 52, Math.PI * 1.15, Math.PI * 1.95);
  ctx.lineWidth = 17; ctx.strokeStyle = '#ffe14d'; ctx.lineCap = 'round'; ctx.stroke();
  const ax = Math.cos(Math.PI * 1.95) * (r + 52), ay = Math.sin(Math.PI * 1.95) * (r + 52);
  path(ctx, [[ax + 44, ay + 26], [ax - 30, ay + 34], [ax + 2, ay - 40]]); fillStroke(ctx, '#ffe14d', 6);
  ctx.save(); ctx.translate(Math.sin(t * 1.4) * 8, -r - 6); ctx.rotate(Math.sin(t * 1.4) * .04);
  path(ctx, [[-66, 0], [66, 0], [46, 34], [-46, 34]]); fillStroke(ctx, '#9a5428', 6);
  line(ctx, 0, 0, 0, -88, 10, '#8a5a33');
  path(ctx, [[6, -84], [52, -48], [6, -26]]); fillStroke(ctx, '#f6ecd8', 5);
  ctx.restore();
  ctx.restore();
}

const SHOTS = [];
SHOTS.push({ start: 0, end: 2.4, tr: 'whip', draw(ctx, lt, t) {
  deck(ctx, t, lt, { skyTop: '#ff9a5c', skyBot: '#ffe9c4', sun: [540, 660, 100], sunPow: 1.1, farShip: [150, .46] });
  drawMast(ctx, 105, -200, 1080, 54); drawRigging(ctx, 250, 1020, 150, 180, 9, 105);
  drawBarrel(ctx, 950, 1235, 1.3); drawCrate(ctx, 125, 1235, 185, 155, 0, 'TEA');
  dashedLine(ctx, 640, 700, 1010, 700, '#ffffff', 9);
  drawStick(ctx, C(YOU, { x: 232, y: 1235, s: 560, t,
    face: { eyes: 'wide', look: [.85, -.2], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  drawStick(ctx, C(PATCH, { x: 862, y: 1235, s: 560, t, patch: { pos: -1, lift: 0 },
    face: { eyes: 'wide', look: [-.85, -.2], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  drawStick(ctx, C(CAPTAIN, { x: 545, y: 1255, s: 700, t, headTilt: Math.sin(t * 2.2) * .05,
    face: { eyes: 'wide', look: [Math.sin(t * 3) * .7, -.15], mouth: 'o', browUp: 1, browAng: -.3 },
    arms: { L: [.85, -1.9], R: { ik: [.42, -.72], bend: -1 } }, armLen: 1.2 }));
  qMarks(ctx, 545, 460, t, 3);
  const bk = backOut(clamp(lt / .38));
  ctx.save(); ctx.translate(540, 292); ctx.scale(bk, bk); ctx.rotate(-.02);
  text(ctx, 'HE FORGOT', 0, -52, 80, '#ffffff', INK, 16);
  text(ctx, 'THE HORIZON', 0, 46, 92, '#ffe14d', INK, 18); ctx.restore();
} });
SHOTS.push({ start: 2.4, end: 4.8, tr: 'whip', draw(ctx, lt, t) {
  deck(ctx, t, lt, { farShip: [920, .48] });
  drawBarrel(ctx, 110, 1235, 1.25); drawCannon(ctx, 970, 1225, 1.0, -.05, -1);
  ropeCoil(ctx, 700, 1215, 1.15);
  ropeLine(ctx, 655, 1165, 585, 985, 46);
  const grab = clamp(inv(.25, .65, lt));
  drawStick(ctx, C(CAPTAIN, { x: 445, y: 1245, s: 685, t, lean: .05,
    face: { eyes: 'wide', look: [.9, -.45], mouth: 'teeth', browUp: 1, browAng: -.4 },
    arms: { L: [.35, -.15], R: { ik: [.3 + grab * .1, -.62], bend: -1 } }, armLen: 1.2 }));
  dashedLine(ctx, 640, 640, 1005, 640, '#ffffff', 9);
  text(ctx, 'THERE!', 830, 545, 66, '#ffffff', INK, 14);
  drawStick(ctx, C(YOU, { x: 880, y: 1235, s: 565, t,
    face: { eyes: 'wide', look: [-.85, -.4], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  drawStick(ctx, C(SAILOR, { x: 185, y: 1235, s: 560, t,
    face: { eyes: 'wide', look: [.85, -.4], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
} });
SHOTS.push({ start: 4.8, end: 7.36, tr: 'whip', draw(ctx, lt, t) {
  deck(ctx, t, lt);
  ctx.save();
  rrect(ctx, 715, 385, 305, 400, 30); fillStroke(ctx, '#bfe6f8', 8);
  ctx.save(); rrect(ctx, 715, 385, 305, 400, 30); ctx.clip();
  ctx.fillStyle = '#18a3c0'; ctx.fillRect(715, 385, 305, 135);
  ctx.fillStyle = '#ffffff'; ctx.fillRect(715, 508, 305, 14);
  for (let i = 0; i < 9; i++) {
    const fx = 740 + i * 32, fall = (t * 260 + i * 57) % 250;
    line(ctx, fx, 522 + fall * .35, fx - 8, 590 + fall * .7, 13, 'rgba(120,210,245,.9)');
  }
  puff(ctx, 800, 760, 58, t, 'rgba(255,255,255,.95)', 4, .95);
  puff(ctx, 935, 765, 50, t + 1, 'rgba(255,255,255,.95)', 6, .95);
  ctx.restore();
  rrect(ctx, 715, 385, 305, 400, 30); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke();
  text(ctx, 'THE EDGE?', 868, 452, 50, '#ffffff', INK, 12);
  ctx.restore();
  drawBarrel(ctx, 105, 1235, 1.2);
  const shakeX = Math.sin(t * 26) * 5 * clamp(inv(.4, .7, lt)) * (1 - clamp(inv(1.9, 2.3, lt)));
  drawStick(ctx, C(CAPTAIN, { x: 430 + shakeX, y: 1255, s: 700, t, lean: -.04,
    face: { eyes: 'wide', look: [.7, -.35], mouth: 'teeth', browUp: 1, browAng: -.45 },
    arms: POSE.handsUp.arms }));
  drawStick(ctx, C(YOU, { x: 205, y: 1235, s: 570, t,
    face: { eyes: 'normal', look: [.85, -.4], mouth: 'flat', browAng: -.25 },
    arms: { L: [1.55, -.55], R: [1.55, -.55] } }));
  drawStick(ctx, C(PATCH, { x: 875, y: 1235, s: 565, t, patch: { pos: -1, lift: 0 },
    face: { eyes: 'wide', look: [-.8, -.45], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  bubble(ctx, 385, 385, 610, 215, ['TURN BACK!', 'SEA ENDS THERE!'], 430, 645, backOut(clamp(inv(.3, .65, lt))), 60);
} });
SHOTS.push({ start: 7.36, end: 10.0, tr: 'whip', draw(ctx, lt, t) {
  deck(ctx, t, lt);
  drawMast(ctx, 300, -200, 1240, 58); drawRigging(ctx, 445, 1020, 345, 180, 9, 105);
  drawBarrel(ctx, 960, 1235, 1.25); drawCrate(ctx, 105, 1235, 180, 150, 0, 'RUM');
  ropeLine(ctx, 315, 1010, 520, 1035, 30);
  ropeLine(ctx, 315, 1085, 525, 1105, 26);
  const wig = Math.sin(t * 7) * .03;
  drawStick(ctx, C(CAPTAIN, { x: 575, y: 1245, s: 685, t, lean: wig, headTilt: wig * 1.6,
    face: { eyes: 'wide', look: [.55, -.3], mouth: 'teeth', browUp: 1, browAng: -.4 },
    arms: { L: [.85, -1.9], R: [.85, -1.9] } }));
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.ellipse(575, 1022 + i * 42, 104, 30, 0, 0, TAU);
    ctx.lineWidth = 24; ctx.strokeStyle = '#c9a15a'; ctx.stroke();
    ctx.setLineDash([15, 13]); ctx.strokeStyle = 'rgba(122,84,32,.55)'; ctx.stroke(); ctx.setLineDash([]);
  }
  ctx.restore();
  drawStick(ctx, C(PATCH, { x: 855, y: 1235, s: 575, t, patch: { pos: -1, lift: 0 }, lean: .08,
    face: { eyes: 'normal', look: [-.85, -.35], mouth: 'smirk', browAng: .2 },
    arms: { L: { ik: [-.38, -.6], bend: 1 }, R: [.35, -.15] }, armLen: 1.2 }));
  ropeLine(ctx, 770, 985, 665, 1065, 18);
  drawStick(ctx, C(YOU, { x: 150, y: 1185, s: 470, t,
    face: { eyes: 'normal', look: [.85, -.4], mouth: 'flat', browAng: -.2 }, arms: POSE.hips.arms }));
  pill(ctx, 600, 360, 'TIED TIGHT!', '#d42a2a', 62, backOut(clamp(inv(.45, .8, lt))));
} });
SHOTS.push({ start: 10.0, end: 12.72, tr: 'whip', draw(ctx, lt, t) {
  seaBG(ctx, t, lt);
  globe(ctx, 470, 555, 225, t);
  pill(ctx, 470, 250, 'EARTH IS ROUND', '#221c22', 56, backOut(clamp(inv(.35, .7, lt))));
  ropeCoil(ctx, 835, 1225, .8);
  drawStick(ctx, C(YOU, { x: 715, y: 1235, s: 575, t,
    face: { eyes: 'normal', look: [-.75, -.65], mouth: 'smile', browAng: .2 },
    arms: { L: { ik: [-.38, -.85], bend: 1 }, R: [.35, -.15] }, armLen: 1.2 }));
  drawStick(ctx, C(CAPTAIN, { x: 945, y: 1235, s: 525, t, headTilt: -.07,
    face: { eyes: 'normal', look: [-.85, -.6], mouth: 'flat', browAng: -.2 }, arms: POSE.hips.arms }));
  drawStick(ctx, C(SAILOR, { x: 175, y: 1235, s: 560, t,
    face: { eyes: 'happy', look: [.8, -.6], mouth: 'grin' }, arms: POSE.handsUp.arms }));
  sparklesAt(ctx, t, [[225, 360], [720, 380], [470, 845]]);
} });
SHOTS.push({ start: 12.72, end: 14.64, tr: 'whip', draw(ctx, lt, t) {
  seaBG(ctx, t, lt);
  const p = clamp(inv(0, 2.2, lt));
  const sx = lerp(400, 645, p), sy = lerp(985, 935, p), ss = lerp(.98, .6, p);
  drawShip(ctx, sx, sy, ss, t, { flag: '#d42a2a', hull: '#7d3a22', ph: 2 });
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < 4; i++) {
    ctx.beginPath(); ctx.moveTo(sx - 300 * ss - i * 46, sy + 42 + i * 17);
    ctx.quadraticCurveTo(sx - 180 * ss - i * 46, sy + 30 + i * 17, sx - 70 * ss - i * 30, sy + 44 + i * 17);
    ctx.lineWidth = 9; ctx.strokeStyle = 'rgba(255,255,255,.65)'; ctx.stroke();
  }
  ctx.restore();
  pill(ctx, 540, 285, 'WATCH IT GO', '#221c22', 60, backOut(clamp(inv(.3, .65, lt))));
  drawStick(ctx, C(CAPTAIN, { x: 205, y: 1235, s: 590, t,
    face: { eyes: 'normal', look: [.85, -.45], mouth: 'flat', browAng: -.15 },
    arms: { L: [.35, -.15], R: { ik: [.38, -.78], bend: -1 } }, armLen: 1.2 }));
  drawStick(ctx, C(YOU, { x: 885, y: 1235, s: 575, t,
    face: { eyes: 'normal', look: [-.75, -.45], mouth: 'smile' },
    arms: { L: { ik: [-.38, -.78], bend: 1 }, R: [.35, -.15] }, armLen: 1.2 }));
} });
SHOTS.push({ start: 14.64, end: 17.04, tr: 'whip', draw(ctx, lt, t) {
  seaBG(ctx, t, lt);
  const p = clamp(inv(.15, 2.25, lt));
  const sx = lerp(430, 610, p), sy = lerp(945, 1035, p), ss = lerp(.92, .68, p);
  drawShip(ctx, sx, sy, ss, t, { flag: '#d42a2a', hull: '#7d3a22', ph: 2 });
  curvedSeaFront(ctx, t, 1095, 175);
  pill(ctx, 300, 300, 'HULL FIRST', '#d42a2a', 56, backOut(clamp(inv(.55, .9, lt))));
  dashedLine(ctx, 355, 360, 500, 800, '#d42a2a', 10);
  pill(ctx, 790, 300, 'MAST LAST', '#2f9a4a', 56, backOut(clamp(inv(1.25, 1.6, lt))));
  dashedLine(ctx, 745, 360, 625, 560, '#2f9a4a', 10);
  drawStick(ctx, C(CAPTAIN, { x: 180, y: 1235, s: 545, t,
    face: { eyes: 'wide', look: [.85, -.5], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  drawStick(ctx, C(YOU, { x: 905, y: 1235, s: 560, t,
    face: { eyes: 'normal', look: [-.8, -.5], mouth: 'smile' },
    arms: { L: { ik: [-.36, -.8], bend: 1 }, R: [.35, -.15] }, armLen: 1.2 }));
} });
SHOTS.push({ start: 17.04, end: 19.68, tr: 'whip', draw(ctx, lt, t) {
  seaBG(ctx, t, lt, { sun: [150, 170, 62] });
  ctx.save();
  ctx.beginPath(); ctx.arc(540, 1780, 1080, 0, TAU); ctx.clip();
  const g = ctx.createLinearGradient(0, 700, 0, 1500);
  g.addColorStop(0, '#35b6d9'); g.addColorStop(1, '#0d7fa6');
  ctx.fillStyle = g; ctx.fillRect(-100, 640, 1280, 950);
  ctx.restore();
  ctx.beginPath(); ctx.arc(540, 1780, 1080, Math.PI * 1.18, Math.PI * 1.82);
  ctx.lineWidth = 18; ctx.strokeStyle = '#ffe14d'; ctx.stroke();
  ctx.save(); ctx.translate(735, 695); ctx.rotate(.24); ctx.scale(1.35, 1.35);
  line(ctx, 0, 30, 0, -150, 13, '#8a5a33');
  path(ctx, [[6, -142], [82, -88], [6, -52]]); fillStroke(ctx, '#f6ecd8', 6);
  path(ctx, [[-6, -118], [-62, -78], [-6, -48]]); fillStroke(ctx, '#f6ecd8', 6);
  ctx.restore();
  eyeIcon(ctx, 185, 545, 1.05);
  dashedLine(ctx, 265, 545, 520, 712, '#ffe14d', 11);
  ctx.save(); ctx.globalAlpha = .55; dashedLine(ctx, 520, 712, 800, 815, '#ffe14d', 9); ctx.restore();
  circle(ctx, 520, 712, 17); fillStroke(ctx, '#ffe14d', 6);
  text(ctx, 'HORIZON', 520, 640, 44, '#ffffff', INK, 12);
  pill(ctx, 540, 300, 'THE OCEAN CURVES', '#221c22', 54, backOut(clamp(inv(.35, .7, lt))));
  text(ctx, 'BOTTOM HIDDEN FIRST', 540, 415, 50, '#ffffff', INK, 13);
  drawStick(ctx, C(YOU, { x: 215, y: 1235, s: 560, t,
    face: { eyes: 'normal', look: [.8, -.6], mouth: 'smile' },
    arms: { L: [.35, -.15], R: { ik: [.36, -.85], bend: -1 } }, armLen: 1.2 }));
  drawStick(ctx, C(CAPTAIN, { x: 925, y: 1235, s: 545, t, headTilt: -.06,
    face: { eyes: 'wide', look: [-.7, -.6], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
} });
SHOTS.push({ start: 19.68, end: 21.92, tr: 'whip', draw(ctx, lt, t) {
  deck(ctx, t, lt, { farShip: [925, .4] });
  drawBarrel(ctx, 105, 1235, 1.2);
  const ik2 = backOut(clamp(inv(.4, .75, lt)));
  ctx.save(); ctx.translate(760, 520); ctx.scale(Math.max(ik2, .001), Math.max(ik2, .001));
  circle(ctx, 0, 0, 205); fillStroke(ctx, '#bfe6f8', 10);
  ctx.save(); circle(ctx, 0, 0, 205); ctx.clip();
  ctx.fillStyle = '#18a3c0'; ctx.fillRect(-205, 62, 410, 150);
  ctx.fillStyle = '#ffffff'; ctx.fillRect(-205, 56, 410, 10);
  line(ctx, -10, 70, -10, -165, 15, '#8a5a33');
  path(ctx, [[0, -155], [105, -88], [0, -40]]); fillStroke(ctx, '#f6ecd8', 7);
  path(ctx, [[-20, -128], [-92, -80], [-20, -42]]); fillStroke(ctx, '#f6ecd8', 7);
  ctx.save(); ctx.globalAlpha = .4; ctx.setLineDash([14, 12]);
  path(ctx, [[-95, 78], [95, 78], [66, 128], [-66, 128]]); ctx.lineWidth = 8; ctx.strokeStyle = '#5a3a22'; ctx.stroke();
  ctx.restore();
  line(ctx, -88, 66, 88, 140, 17, '#d42a2a'); line(ctx, 88, 66, -88, 140, 17, '#d42a2a');
  ctx.restore();
  circle(ctx, 0, 0, 205); ctx.lineWidth = 10; ctx.strokeStyle = INK; ctx.stroke();
  ctx.restore();
  pill(ctx, 760, 245, 'STILL NO HULL', '#d42a2a', 52, backOut(clamp(inv(.9, 1.25, lt))));
  drawStick(ctx, C(CAPTAIN, { x: 360, y: 1245, s: 685, t, lean: .05,
    face: { eyes: 'normal', look: [.9, -.5], mouth: 'flat', browAng: -.25 },
    arms: { L: { ik: [.3, -.88], bend: -1 }, R: { ik: [.36, -.8], bend: -1 } }, armLen: 1.2 }));
  telescope(ctx, 455, 735, -.32, 1.05);
  dashedLine(ctx, 690, 655, 720, 600, '#ffffff', 8);
  drawStick(ctx, C(PATCH, { x: 150, y: 1235, s: 560, t, patch: { pos: -1, lift: 0 },
    face: { eyes: 'wide', look: [.85, -.55], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  drawStick(ctx, C(YOU, { x: 915, y: 1235, s: 545, t,
    face: { eyes: 'normal', look: [-.7, -.7], mouth: 'smile' }, arms: POSE.hips.arms }));
} });
SHOTS.push({ start: 21.92, end: 24.0, tr: 'whip', draw(ctx, lt, t) {
  seaBG(ctx, t, lt);
  drawMast(ctx, 470, 300, 1240, 54);
  drawRigging(ctx, 620, 1230, 515, 430, 11, 130);
  ctx.save(); ctx.translate(470, 470);
  path(ctx, [[-95, -70], [95, -70], [72, 45], [-72, 45]]); fillStroke(ctx, '#8a5a33', 8);
  line(ctx, -88, -28, 88, -28, 10, '#6e4525'); line(ctx, -80, 12, 80, 12, 10, '#6e4525');
  ctx.restore();
  const climb = clamp(inv(.2, 1.9, lt));
  const sy2 = lerp(1235, 1030, climb);
  drawStick(ctx, C(SAILOR, { x: 640, y: sy2, s: 520, t,
    face: { eyes: 'normal', look: [-.6, -.8], mouth: 'smile' },
    arms: { L: { ik: [-.34, -.9], bend: 1 }, R: { ik: [-.3, -.55], bend: 1 } }, armLen: 1.2 }));
  dashedLine(ctx, 285, 905, 565, 930, '#ffffff', 9);
  circle(ctx, 580, 932, 14); fillStroke(ctx, '#ffffff', 5);
  text(ctx, 'LOW', 430, 865, 42, '#ffffff', INK, 11);
  dashedLine(ctx, 545, 425, 960, 800, '#ffe14d', 11);
  drawShip(ctx, 965, 855, .32, t, { flag: '#d42a2a', hull: '#7d3a22', ph: 3 });
  pill(ctx, 400, 250, 'HIGHER = FARTHER', '#221c22', 56, backOut(clamp(inv(.4, .75, lt))));
  drawStick(ctx, C(CAPTAIN, { x: 205, y: 1235, s: 575, t,
    face: { eyes: 'wide', look: [.65, -.85], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  drawStick(ctx, C(YOU, { x: 885, y: 1235, s: 560, t,
    face: { eyes: 'normal', look: [-.65, -.8], mouth: 'smile' },
    arms: { L: { ik: [-.36, -.88], bend: 1 }, R: [.35, -.15] }, armLen: 1.2 }));
} });
SHOTS.push({ start: 24.0, end: 26.24, tr: 'whip', draw(ctx, lt, t) {
  seaBG(ctx, t, lt);
  drawMast(ctx, 540, 235, 1240, 56);
  drawRigging(ctx, 700, 1230, 585, 500, 10, 125);
  drawRigging(ctx, 380, 1230, 500, 500, 10, 125);
  ctx.beginPath(); ctx.moveTo(572, 640); ctx.quadraticCurveTo(790, 720, 760, 905);
  ctx.quadraticCurveTo(660, 850, 572, 905); ctx.closePath(); fillStroke(ctx, '#f6ecd8', 8);
  drawStick(ctx, C(SAILOR, { x: 540, y: 565, s: 400, t, bob: Math.sin(t * 2.4) * -.01,
    face: { eyes: 'happy', look: [.8, -.25], mouth: 'grin', browUp: 1 },
    arms: { L: [.35, -.15], R: { ik: [.38, -.85], bend: -1 } }, armLen: 1.2 }));
  telescope(ctx, 615, 390, -.14, .72);
  ctx.save(); ctx.translate(540, 575);
  path(ctx, [[-110, -78], [110, -78], [84, 52], [-84, 52]]); fillStroke(ctx, '#8a5a33', 8);
  line(ctx, -102, -32, 102, -32, 11, '#6e4525'); line(ctx, -94, 14, 94, 14, 11, '#6e4525');
  ctx.restore();
  dashedLine(ctx, 790, 375, 965, 815, '#ffe14d', 10);
  drawShip(ctx, 960, 875, .34, t, { flag: '#d42a2a', hull: '#7d3a22', ph: 3 });
  pill(ctx, 330, 275, "CROW'S NEST", '#221c22', 58, backOut(clamp(inv(.35, .7, lt))));
  sparklesAt(ctx, t, [[300, 520], [790, 560]]);
  drawStick(ctx, C(CAPTAIN, { x: 220, y: 1235, s: 590, t,
    face: { eyes: 'happy', look: [.6, -.85], mouth: 'grin' },
    arms: { L: [.35, -.15], R: { ik: [.34, -.9], bend: -1 } }, armLen: 1.2 }));
  drawStick(ctx, C(YOU, { x: 875, y: 1235, s: 565, t,
    face: { eyes: 'happy', look: [-.6, -.85], mouth: 'grin' }, arms: POSE.handsUp.arms }));
} });
SHOTS.push({ start: 26.24, end: 28.8, tr: 'whip', draw(ctx, lt, t) {
  deck(ctx, t, lt, { farShip: [925, .44] });
  sailChalk4(ctx, 580, 595, 620, 560, clamp(inv(.45, 1.5, lt)));
  drawBarrel(ctx, 105, 1235, 1.2); drawCrate(ctx, 965, 1235, 180, 150, 0, 'TEA');
  drawStick(ctx, C(SAILOR, { x: 830, y: 1235, s: 585, t,
    face: { eyes: 'normal', look: [-.7, -.75], mouth: 'smile' },
    arms: { L: { ik: [-.3, -.95], bend: 1 }, R: [.35, -.15] }, armLen: 1.25 }));
  line(ctx, 665, 685, 715, 648, 13, '#ffffff');
  const nod = Math.sin(lt * 5.2) * .09 * clamp(inv(.8, 1.3, lt));
  drawStick(ctx, C(CAPTAIN, { x: 255, y: 1235, s: 615, t, headTilt: nod,
    face: { eyes: 'happy', look: [.8, -.6], mouth: 'grin' }, arms: POSE.hips.arms }));
  drawStick(ctx, C(YOU, { x: 450, y: 1235, s: 525, t,
    face: { eyes: 'happy', look: [.4, -.7], mouth: 'grin' }, arms: POSE.handsUp.arms }));
  if (lt > 1.6) sparklesAt(ctx, t, [[380, 430], [790, 450]]);
} });
SHOTS.push({ start: 28.8, end: 30.8, tr: 'whip', draw(ctx, lt, t) {
  deck(ctx, t, lt, { skyTop: '#ff9a5c', skyBot: '#ffe9c4', sun: [150, 220, 68] });
  drawMast(ctx, 575, -200, 1240, 56);
  const gust = clamp(inv(.25, .8, lt));
  ctx.save(); ctx.translate(575, 560);
  const billow = 90 + gust * 95 + Math.sin(t * 5) * 14 * gust;
  ctx.beginPath(); ctx.moveTo(28, -330);
  ctx.quadraticCurveTo(28 + billow + 190, -160, 28 + billow + 120, 130);
  ctx.quadraticCurveTo(150, 60, 28, 190); ctx.closePath();
  fillStroke(ctx, '#f6ecd8', 9);
  ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(201,180,138,.35)';
  ctx.fillRect(150, -340, 260, 560); ctx.restore();
  text(ctx, 'LESSON 4', 120 + gust * 55, -120, 46, '#4a4238', null, 0);
  ctx.restore();
  windStreaks(ctx, t, 8, 300, 1 + gust);
  drawBarrel(ctx, 105, 1235, 1.25);
  const lean = .1 * gust;
  drawStick(ctx, C(CAPTAIN, { x: 420, y: 1245, s: 685, t, lean,
    face: { eyes: 'wide', look: [.75, -.65], mouth: 'o', browUp: 1 },
    arms: POSE.handsUp.arms }));
  drawStick(ctx, C(YOU, { x: 205, y: 1235, s: 565, t, lean: lean * .8,
    face: { eyes: 'wide', look: [.8, -.6], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  drawStick(ctx, C(PATCH, { x: 905, y: 1235, s: 560, t, patch: { pos: -1, lift: 0 }, lean: lean * .8,
    face: { eyes: 'wide', look: [-.6, -.65], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  text(ctx, 'WHOOSH!', 330, 400, 76, '#ffffff', INK, 16);
} });
SHOTS.push({ start: 30.8, end: 33.92, tr: 'cut', draw(ctx, lt, t) {
  seaBG(ctx, t, lt, { skyTop: '#ff8a5c', skyBot: '#ffe9c4', sun: [540, 720, 118] });
  windStreaks(ctx, t, 6, 300, 1);
  ctx.save(); ctx.translate(705, 1035 + Math.sin(t * 1.8) * 10); ctx.rotate(Math.sin(t * 1.8) * .012);
  path(ctx, [[-300, -165], [300, -165], [222, 92], [-185, 92]]); fillStroke(ctx, '#9a5428', 10);
  line(ctx, -288, -88, 288, -88, 12, '#7a3f1e'); line(ctx, -262, -8, 262, -8, 12, '#7a3f1e');
  rrect(ctx, -300, -215, 600, 52, 15); fillStroke(ctx, '#c47a3d', 8);
  drawMast(ctx, -30, -665, -200, 38);
  ctx.beginPath(); ctx.moveTo(-8, -630); ctx.quadraticCurveTo(215, -540, 185, -360);
  ctx.quadraticCurveTo(70, -415, -8, -360); ctx.closePath(); fillStroke(ctx, '#f6ecd8', 8);
  text(ctx, 'LESSON 4', 62, -495, 40, '#4a4238', null, 0);
  ctx.restore();
  qMarks(ctx, 715, 745, t, 3);
  drawStick(ctx, C(CAPTAIN, { x: 268, y: 1235, s: 650, t, lean: .06,
    face: { eyes: 'normal', look: [.9, -.35], mouth: 'smirk', browAng: .25 },
    arms: { L: [.35, -.15], R: { ik: [.42, -.72], bend: -1 } }, armLen: 1.25 }));
  drawStick(ctx, C(YOU, { x: 105, y: 1185, s: 460, t,
    face: { eyes: 'wide', look: [.85, -.45], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  drawStick(ctx, C(PATCH, { x: 935, y: 1185, s: 430, t, patch: { pos: -1, lift: 0 },
    face: { eyes: 'wide', look: [-.85, -.45], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  bubble(ctx, 355, 385, 600, 205, ['WHY DOES WIND', 'PUSH SAILS?'], 320, 620, backOut(clamp(inv(.25, .6, lt))), 60);
  const pk = backOut(clamp(inv(1.65, 2.0, lt)));
  stampText(ctx, 825, 225, 'PART 5', '#d42a2a', 70, -.08, pk);
  if (pk > .5) text(ctx, 'TOMORROW', 825, 330, 44, '#ffffff', INK, 13);
} });
