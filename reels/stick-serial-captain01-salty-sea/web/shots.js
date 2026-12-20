// The Captain Who Forgot the Sea — Part 1: Why the sea is salty.
// ORIGINAL stick-figure skill characters/world only.
// CAPTAIN (navy + captain hat), YOU (red bandana teacher), PATCH (purple bandana + eye patch), SAILOR.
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
function bucket(ctx, x, y, s = 1, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  path(ctx, [[-78, -70], [78, -70], [60, 85], [-60, 85]]); fillStroke(ctx, '#8a5a33', 8);
  ellipse(ctx, 0, -70, 78, 20); fillStroke(ctx, '#35b6d9', 7);
  line(ctx, -72, -18, 72, -18, 10, '#6e4525'); line(ctx, -66, 38, 66, 38, 10, '#6e4525');
  ctx.beginPath(); ctx.arc(0, -70, 74, Math.PI * 1.08, Math.PI * 1.92); ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.stroke();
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
function saltCrystal(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  path(ctx, [[0, -34], [26, -8], [16, 30], [-18, 30], [-28, -10]]); fillStroke(ctx, '#ffffff', 6);
  line(ctx, 0, -34, -4, 30, 5, '#b9d4e8'); line(ctx, -28, -10, 26, -8, 5, '#b9d4e8');
  ctx.restore();
}
function rockyIsland(ctx, x, y, w, h, t, sparkleK = 0) {
  ctx.save(); ctx.translate(x, y);
  ctx.beginPath(); ctx.moveTo(-w / 2, 0); ctx.quadraticCurveTo(-w * .28, -h, 0, -h * 1.05);
  ctx.quadraticCurveTo(w * .34, -h * .92, w / 2, 0); ctx.closePath(); fillStroke(ctx, '#7fae56', 8);
  [[-w * .22, -h * .78, 92], [w * .02, -h * .92, 118], [w * .24, -h * .66, 78]].forEach(([rx, ry, rs]) => {
    path(ctx, [[rx - rs, ry + rs * .55], [rx - rs * .45, ry - rs * .75], [rx + rs * .35, ry - rs], [rx + rs, ry + rs * .4], [rx + rs * .4, ry + rs * .68]]);
    fillStroke(ctx, '#9aa3ad', 7);
    line(ctx, rx - rs * .2, ry - rs * .55, rx + rs * .05, ry + rs * .1, 6, '#6e7782');
    line(ctx, rx + rs * .05, ry + rs * .1, rx - rs * .28, ry + rs * .45, 6, '#6e7782');
  });
  ctx.beginPath(); ctx.moveTo(w * .05, -h * .72);
  ctx.quadraticCurveTo(w * .22, -h * .42, w * .3, -h * .18);
  ctx.quadraticCurveTo(w * .38, -h * .04, w * .62, 18);
  ctx.lineWidth = 44; ctx.strokeStyle = '#35b6d9'; ctx.lineCap = 'round'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(w * .05, -h * .72);
  ctx.quadraticCurveTo(w * .22, -h * .42, w * .3, -h * .18);
  ctx.quadraticCurveTo(w * .38, -h * .04, w * .62, 18);
  ctx.lineWidth = 14; ctx.strokeStyle = 'rgba(255,255,255,.65)'; ctx.stroke();
  if (sparkleK > 0) {
    for (let i = 0; i < 7; i++) {
      const p = (t * .22 + i / 7) % 1;
      const sx = lerp(w * .05, w * .58, p), sy = lerp(-h * .7, 8, p * p) + Math.sin(p * 9) * 12;
      sparkle(ctx, sx, sy, 26 * sparkleK, sparkleK);
      saltCrystal(ctx, sx + 16, sy + 20, .42 * sparkleK, p * 2);
    }
  }
  ctx.restore();
}
function rainOver(ctx, x, y, w, h, t) {
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < 26; i++) {
    const rx = x - w / 2 + (i * 67) % w;
    const ry = y + ((i * 113 + t * 520) % h);
    line(ctx, rx, ry, rx - 16, ry + 52, 8, 'rgba(80,170,230,.8)');
  }
  ctx.restore();
}
function upArrow(ctx, x, y, len, col = '#35b6d9') {
  ctx.save(); ctx.lineCap = 'round';
  line(ctx, x, y, x, y - len, 18, col);
  path(ctx, [[x, y - len - 52], [x - 42, y - len + 6], [x + 42, y - len + 6]]); fillStroke(ctx, col, 6);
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
  if (reveal > 0) {
    ctx.save(); ctx.globalAlpha = clamp(reveal);
    text(ctx, 'LESSON 1', 0, -h * .3, 72, '#4a4238', null, 0);
    line(ctx, -190, -h * .3 + 54, 190, -h * .3 + 54, 8, '#8a7a5f');
    text(ctx, 'SALTY SEA', 0, -h * .04, 84, '#2a6f9e', null, 0);
    saltCrystal(ctx, -205, h * .14, .8, -.2); saltCrystal(ctx, 205, h * .14, .8, .25);
    ctx.restore();
  }
  ctx.restore();
}

const SHOTS = [];
SHOTS.push({ start: 0, end: 2.08, tr: 'whip', draw(ctx, lt, t) {
  deck(ctx, t, lt, { skyTop: '#ff9a5c', skyBot: '#ffe9c4', sun: [540, 640, 105], sunPow: 1.15, farShip: [150, .48] });
  drawMast(ctx, 105, -200, 1080, 54); drawRigging(ctx, 250, 1020, 150, 180, 9, 105);
  drawBarrel(ctx, 950, 1235, 1.3); drawCrate(ctx, 125, 1235, 185, 155, 0, 'TEA');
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
  text(ctx, 'THE SEA', 0, 48, 104, '#ffe14d', INK, 18); ctx.restore();
} });
SHOTS.push({ start: 2.08, end: 4.24, tr: 'whip', draw(ctx, lt, t) {
  deck(ctx, t, lt, { farShip: [920, .48] });
  drawBarrel(ctx, 115, 1235, 1.25); drawCannon(ctx, 965, 1225, 1.0, -.05, -1);
  bucket(ctx, 300, 1175, 1.05);
  const spitK = clamp(inv(1.15, 1.45, lt));
  drawStick(ctx, C(CAPTAIN, { x: 430, y: 1245, s: 675, t, lean: .06 + spitK * .08, headTilt: spitK * .12,
    face: { eyes: spitK > 0 ? 'wide' : 'normal', look: [.7, -.35], mouth: spitK > 0 ? 'teeth' : 'o', browUp: 1, browAng: -.35 },
    arms: { L: [.35, -.15], R: { ik: [.24, -.78], bend: -1 } }, armLen: 1.15 }));
  ctx.save(); ctx.translate(600, 805); ctx.rotate(-.35 - spitK * .5); ctx.scale(.7,.7);
  path(ctx, [[-42, -38], [42, -38], [32, 42], [-32, 42]]); fillStroke(ctx, '#c94f38', 7);
  ellipse(ctx, 0, -38, 42, 11); fillStroke(ctx, '#35b6d9', 5); ctx.restore();
  if (spitK > 0) {
    for (let i = 0; i < 12; i++) {
      const p = clamp(spitK * 1.4 - i * .045);
      const sx = 640 + p * (190 + (i % 4) * 42), sy = 745 + Math.sin(i * 2.4) * 46 + p * p * 190;
      droplet(ctx, sx, sy, .55 + (i % 3) * .18);
    }
    text(ctx, 'PFFT!', 720, 600, 64, '#ffffff', INK, 14);
  }
  drawStick(ctx, C(YOU, { x: 875, y: 1235, s: 565, t,
    face: { eyes: 'wide', look: [-.85, -.35], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  saltCrystal(ctx, 300, 1015, .75, .2); saltCrystal(ctx, 375, 990, .55, -.3);
} });
SHOTS.push({ start: 4.24, end: 6.56, tr: 'whip', draw(ctx, lt, t) {
  deck(ctx, t, lt);
  drawBarrel(ctx, 105, 1235, 1.2); drawCrate(ctx, 970, 1235, 185, 155, 0, 'RUM');
  drawStick(ctx, C(YOU, { x: 232, y: 1235, s: 570, t,
    face: { eyes: 'normal', look: [.85, -.4], mouth: 'flat', browAng: -.25 },
    arms: { L: [1.55, -.55], R: [1.55, -.55] } }));
  drawStick(ctx, C(SAILOR, { x: 862, y: 1235, s: 570, t,
    face: { eyes: 'normal', look: [-.85, -.4], mouth: 'flat', browAng: -.25 },
    arms: { L: [1.55, -.55], R: [1.55, -.55] } }));
  const shakeX = Math.sin(t * 26) * 5 * clamp(inv(.5, .8, lt)) * (1 - clamp(inv(1.9, 2.3, lt)));
  drawStick(ctx, C(CAPTAIN, { x: 545 + shakeX, y: 1255, s: 700, t, lean: -.04,
    face: { eyes: 'wide', look: [0, -.3], mouth: 'teeth', browUp: 1, browAng: -.45 },
    arms: POSE.handsUp.arms }));
  bubble(ctx, 540, 370, 790, 215, ['WHO SALTED', 'THE OCEAN?'], 545, 650, backOut(clamp(inv(.35, .7, lt))), 64);
  saltCrystal(ctx, 300, 760, .8, .2); saltCrystal(ctx, 790, 745, .7, -.25); saltCrystal(ctx, 545, 1010, .6, .1);
} });
SHOTS.push({ start: 6.56, end: 9.36, tr: 'whip', draw(ctx, lt, t) {
  seaBG(ctx, t, lt);
  rockyIsland(ctx, 415, 1010, 580, 430, t, clamp(inv(1.2, 1.8, lt)));
  const rk = backOut(clamp(inv(.5, .9, lt)));
  ctx.save(); ctx.translate(385, 380); ctx.scale(rk, rk); ctx.rotate(-.03);
  rrect(ctx, -265, -58, 530, 116, 26); fillStroke(ctx, '#221c22', 8);
  text(ctx, 'RIVERS DID IT', 0, 2, 58, '#8fd8ff', null, 0); ctx.restore();
  drawStick(ctx, C(YOU, { x: 735, y: 1235, s: 575, t,
    face: { eyes: 'normal', look: [-.8, -.5], mouth: 'smile', browAng: .2 },
    arms: { L: { ik: [-.38, -.82], bend: 1 }, R: [.35, -.15] }, armLen: 1.2 }));
  drawStick(ctx, C(CAPTAIN, { x: 940, y: 1235, s: 530, t, headTilt: -.06,
    face: { eyes: 'normal', look: [-.85, -.55], mouth: 'flat', browAng: -.2 }, arms: POSE.hips.arms }));
} });
SHOTS.push({ start: 9.36, end: 12.56, tr: 'whip', draw(ctx, lt, t) {
  seaBG(ctx, t, lt, { skyTop: '#5b7fa6', skyBot: '#c9d8e8', sun: [120, 160, 55] });
  drawCloud(ctx, 420, 300, 150, 7); drawCloud(ctx, 700, 255, 125, 8);
  rainOver(ctx, 480, 360, 620, 430, t);
  rockyIsland(ctx, 530, 1045, 640, 500, t, clamp(inv(1.5, 2.2, lt)));
  const ck = backOut(clamp(inv(.8, 1.2, lt)));
  if (ck > 0) { ctx.save(); ctx.translate(480, 455); ctx.scale(ck, ck);
    text(ctx, 'RAIN CRACKS ROCKS', 0, 0, 56, '#ffffff', INK, 13); ctx.restore(); }
  sparklesAt(ctx, t, [[350, 700], [520, 640], [640, 790], [735, 960]]);
  drawStick(ctx, C(YOU, { x: 205, y: 1235, s: 540, t,
    face: { eyes: 'normal', look: [.8, -.6], mouth: 'smile' },
    arms: { L: [.35, -.15], R: { ik: [.36, -.85], bend: -1 } }, armLen: 1.2 }));
  drawStick(ctx, C(CAPTAIN, { x: 895, y: 1235, s: 560, t,
    face: { eyes: 'wide', look: [-.8, -.6], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
} });
SHOTS.push({ start: 12.56, end: 14.88, tr: 'whip', draw(ctx, lt, t) {
  seaBG(ctx, t, lt);
  rockyIsland(ctx, 330, 1020, 600, 450, t, 1);
  for (let i = 0; i < 3; i++) {
    const p = (t * .35 + i / 3) % 1;
    const ax = lerp(620, 900, p), ay = 1010 + Math.sin(p * 6) * 22;
    ctx.save(); ctx.globalAlpha = .35 + .65 * Math.sin(p * Math.PI);
    path(ctx, [[ax + 46, ay], [ax - 22, ay - 30], [ax - 22, ay + 30]]); fillStroke(ctx, '#ffe14d', 6); ctx.restore();
    saltCrystal(ctx, ax - 55, ay - 55, .55, p * 3);
  }
  const tk = backOut(clamp(inv(.3, .7, lt)));
  ctx.save(); ctx.translate(650, 420); ctx.scale(tk, tk); ctx.rotate(-.02);
  text(ctx, 'MINERALS', 0, -42, 72, '#ffffff', INK, 15);
  text(ctx, 'TO THE SEA', 0, 42, 72, '#8fd8ff', INK, 15); ctx.restore();
  drawStick(ctx, C(CAPTAIN, { x: 205, y: 1235, s: 545, t,
    face: { eyes: 'normal', look: [.85, -.45], mouth: 'flat', browAng: -.15 }, arms: POSE.hips.arms }));
  drawStick(ctx, C(YOU, { x: 885, y: 1235, s: 575, t,
    face: { eyes: 'normal', look: [-.7, -.4], mouth: 'smile' },
    arms: { L: { ik: [-.38, -.7], bend: 1 }, R: [.35, -.15] }, armLen: 1.2 }));
} });
SHOTS.push({ start: 14.88, end: 17.28, tr: 'whip', draw(ctx, lt, t) {
  seaBG(ctx, t, lt, { sun: [540, 300, 105] });
  drawCloud(ctx, 300, 470, 130, 4); drawCloud(ctx, 760, 450, 140, 5);
  for (let i = 0; i < 6; i++) {
    const p = (t * .3 + i / 6) % 1;
    const dx = 300 + (i % 3) * 220 + Math.sin(p * 7 + i) * 26;
    const dy = lerp(1010, 560, p);
    ctx.save(); ctx.globalAlpha = Math.sin(p * Math.PI); droplet(ctx, dx, dy, .8); ctx.restore();
  }
  upArrow(ctx, 190, 1010, 300); upArrow(ctx, 890, 1010, 300);
  const fk = backOut(clamp(inv(.6, 1.0, lt)));
  ctx.save(); ctx.translate(540, 605); ctx.scale(fk, fk);
  rrect(ctx, -235, -52, 470, 104, 26); fillStroke(ctx, '#221c22', 8);
  text(ctx, 'FRESH WATER UP', 0, 2, 52, '#8fd8ff', null, 0); ctx.restore();
  saltCrystal(ctx, 330, 1065, .8, .15); saltCrystal(ctx, 540, 1095, .95, -.1); saltCrystal(ctx, 750, 1065, .8, .3);
  drawStick(ctx, C(CAPTAIN, { x: 225, y: 1235, s: 560, t,
    face: { eyes: 'wide', look: [.6, -.85], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  drawStick(ctx, C(YOU, { x: 865, y: 1235, s: 560, t,
    face: { eyes: 'normal', look: [-.5, -.8], mouth: 'smile' },
    arms: { L: { ik: [-.34, -.9], bend: 1 }, R: [.35, -.15] }, armLen: 1.2 }));
} });
SHOTS.push({ start: 17.28, end: 19.68, tr: 'whip', draw(ctx, lt, t) {
  seaBG(ctx, t, lt);
  for (let i = 0; i < 4; i++) {
    const p = (t * .32 + i / 4) % 1;
    ctx.save(); ctx.globalAlpha = Math.sin(p * Math.PI) * .9;
    droplet(ctx, 250 + i * 55, lerp(980, 560, p), .7); ctx.restore();
  }
  drawCloud(ctx, 330, 455, 135, 6);
  const pile = .55 + clamp(inv(.2, 2.0, lt)) * .65;
  ctx.save(); ctx.translate(720, 1085); ctx.scale(pile, pile);
  path(ctx, [[-230, 0], [-120, -105], [0, -165], [125, -100], [235, 0]]); fillStroke(ctx, '#ffffff', 8);
  saltCrystal(ctx, -90, -70, .9, .2); saltCrystal(ctx, 30, -115, 1.05, -.15); saltCrystal(ctx, 130, -55, .8, .35);
  ctx.restore();
  const sk = backOut(clamp(inv(.7, 1.1, lt)));
  ctx.save(); ctx.translate(720, 700); ctx.scale(sk, sk); ctx.rotate(-.03);
  rrect(ctx, -215, -58, 430, 116, 26); fillStroke(ctx, '#d42a2a', 8);
  text(ctx, 'SALT STAYS', 0, 2, 64, '#ffffff', null, 0); ctx.restore();
  text(ctx, 'EVERY TIME', 665, 820, 48, '#ffffff', INK, 12);
  drawStick(ctx, C(CAPTAIN, { x: 240, y: 1235, s: 590, t,
    face: { eyes: 'wide', look: [.85, -.45], mouth: 'o', browUp: 1 },
    arms: { L: [.35, -.15], R: { ik: [.36, -.72], bend: -1 } }, armLen: 1.2 }));
  drawStick(ctx, C(PATCH, { x: 945, y: 1185, s: 430, t, patch: { pos: -1, lift: 0 },
    face: { eyes: 'normal', look: [-.8, -.5], mouth: 'smirk' }, arms: POSE.idle.arms }));
} });
SHOTS.push({ start: 19.68, end: 22.24, tr: 'whip', draw(ctx, lt, t) {
  deck(ctx, t, lt, { farShip: [150, .48] });
  drawBarrel(ctx, 105, 1235, 1.2); drawCrate(ctx, 970, 1235, 185, 155, 0, 'TEA');
  ctx.save(); ctx.translate(540, 855);
  for (let i = 0; i < 4; i++) puff(ctx, -150 + i * 100, -255 - Math.sin(t * 3 + i * 1.8) * 18, 52, t + i, 'rgba(255,255,255,.92)', i + 3, .9);
  path(ctx, [[-300, -150], [300, -150], [255, 190], [-255, 190]]); fillStroke(ctx, '#5a6577', 10);
  ellipse(ctx, 0, -150, 300, 58); fillStroke(ctx, '#35b6d9', 9);
  ellipse(ctx, -90, -158, 105, 24); ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.fill();
  saltCrystal(ctx, -130, -165, .8, .2); saltCrystal(ctx, 60, -175, .95, -.15); saltCrystal(ctx, 180, -150, .7, .3);
  line(ctx, -300, -60, 300, -60, 12, '#2b303c'); line(ctx, -282, 70, 282, 70, 12, '#2b303c');
  ctx.restore();
  const mk = backOut(clamp(inv(.5, .9, lt)));
  ctx.save(); ctx.translate(540, 400); ctx.scale(mk, mk); ctx.rotate(-.02);
  text(ctx, 'MILLIONS OF YEARS', 0, -44, 62, '#ffffff', INK, 14);
  text(ctx, '= SOUP', 0, 44, 88, '#ffe14d', INK, 16); ctx.restore();
  drawStick(ctx, C(CAPTAIN, { x: 215, y: 1235, s: 590, t,
    face: { eyes: 'happy', look: [.8, -.5], mouth: 'grin' }, arms: POSE.handsUp.arms }));
  drawStick(ctx, C(YOU, { x: 870, y: 1235, s: 575, t,
    face: { eyes: 'happy', look: [-.8, -.5], mouth: 'grin' }, arms: POSE.handsUp.arms }));
} });
SHOTS.push({ start: 22.24, end: 25.04, tr: 'whip', draw(ctx, lt, t) {
  deck(ctx, t, lt);
  drawMast(ctx, 970, -200, 1080, 52); drawRigging(ctx, 830, 1020, 920, 180, 9, 100);
  drawBarrel(ctx, 110, 1235, 1.25);
  rrect(ctx, 555, 430, 340, 300, 22); fillStroke(ctx, '#2f5d50', 9);
  text(ctx, 'RIVER', 650, 520, 46, '#bfe6f8', null, 0);
  text(ctx, '-> SEA', 695, 600, 52, '#ffffff', null, 0);
  saltCrystal(ctx, 815, 665, .7, .2);
  drawStick(ctx, C(YOU, { x: 855, y: 1235, s: 600, t,
    face: { eyes: 'normal', look: [-.6, -.65], mouth: 'smile' },
    arms: { L: { ik: [-.36, -.88], bend: 1 }, R: [.35, -.15] }, armLen: 1.2 }));
  const nod = Math.sin(lt * 5.2) * .09 * clamp(inv(.4, .9, lt));
  drawStick(ctx, C(CAPTAIN, { x: 390, y: 1245, s: 675, t, headTilt: nod, bob: Math.abs(Math.sin(lt * 5.2)) * -.012,
    face: { eyes: 'happy', look: [.75, -.45], mouth: 'grin' },
    arms: { L: [.5, -1.15], R: [.5, -1.15] } }));
  const ck = backOut(clamp(inv(1.5, 1.9, lt)));
  if (ck > 0) { ctx.save(); ctx.translate(390, 420); ctx.scale(ck, ck);
    circle(ctx, 0, 0, 62); fillStroke(ctx, '#35d07f', 8);
    ctx.beginPath(); ctx.moveTo(-32, 2); ctx.lineTo(-9, 28); ctx.lineTo(38, -28);
    ctx.lineWidth = 17; ctx.strokeStyle = '#ffffff'; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore(); }
  drawStick(ctx, C(SAILOR, { x: 150, y: 1185, s: 465, t,
    face: { eyes: 'happy', look: [.8, -.4], mouth: 'grin' }, arms: POSE.idle.arms }));
} });
SHOTS.push({ start: 25.04, end: 27.76, tr: 'whip', draw(ctx, lt, t) {
  deck(ctx, t, lt, { farShip: [920, .46] });
  sailChalk(ctx, 580, 665, 600, 540, clamp(inv(.45, 1.5, lt)));
  drawBarrel(ctx, 105, 1235, 1.2); drawCrate(ctx, 965, 1235, 180, 150, 0, 'TEA');
  drawStick(ctx, C(SAILOR, { x: 820, y: 1235, s: 585, t,
    face: { eyes: 'normal', look: [-.7, -.75], mouth: 'smile' },
    arms: { L: { ik: [-.3, -.95], bend: 1 }, R: [.35, -.15] }, armLen: 1.25 }));
  line(ctx, 655, 685, 705, 650, 13, '#ffffff');
  drawStick(ctx, C(CAPTAIN, { x: 258, y: 1235, s: 610, t, headTilt: -.05,
    face: { eyes: 'happy', look: [.8, -.6], mouth: 'grin' }, arms: POSE.hips.arms }));
  drawStick(ctx, C(YOU, { x: 470, y: 1235, s: 545, t,
    face: { eyes: 'happy', look: [.4, -.7], mouth: 'grin' }, arms: POSE.handsUp.arms }));
} });
SHOTS.push({ start: 27.76, end: 29.92, tr: 'whip', draw(ctx, lt, t) {
  deck(ctx, t, lt);
  sailChalk(ctx, 765, 595, 400, 385, 1);
  drawBarrel(ctx, 110, 1235, 1.25);
  const celeb = clamp(inv(.7, 1.05, lt));
  drawStick(ctx, C(CAPTAIN, { x: 430, y: 1255, s: 700, t, bob: -Math.abs(Math.sin(t * 6.5)) * .028 * celeb,
    face: { eyes: 'happy', look: [.35, -.35], mouth: 'grin', browUp: 1 },
    arms: celeb > .4 ? POSE.handsUp.arms : { L: [.4, -.15], R: { ik: [.34, -.8], bend: -1 } }, armLen: 1.15 }));
  drawStick(ctx, C(YOU, { x: 185, y: 1235, s: 560, t, bob: -Math.abs(Math.sin(t * 6.5 + 1)) * .024 * celeb,
    face: { eyes: 'happy', look: [.8, -.4], mouth: 'grin' }, arms: POSE.handsUp.arms }));
  drawStick(ctx, C(PATCH, { x: 885, y: 1235, s: 565, t, patch: { pos: -1, lift: 0 },
    bob: -Math.abs(Math.sin(t * 6.5 + 2)) * .024 * celeb,
    face: { eyes: 'happy', look: [-.8, -.4], mouth: 'grin' }, arms: POSE.handsUp.arms }));
  if (celeb > .3) sparklesAt(ctx, t, [[300, 520], [560, 455], [700, 900]]);
  stampText(ctx, 405, 370, 'GOOD LESSON', '#2f9a4a', 62, -.08, backOut(clamp(inv(1.05, 1.4, lt))));
} });
SHOTS.push({ start: 29.92, end: 31.92, tr: 'whip', draw(ctx, lt, t) {
  seaBG(ctx, t, lt, { skyTop: '#ff9a5c', skyBot: '#ffe9c4', sun: [880, 560, 88] });
  ctx.save(); ctx.translate(760, 1010 + Math.sin(t * 1.8) * 10); ctx.rotate(Math.sin(t * 1.8) * .012);
  path(ctx, [[-330, -190], [330, -190], [245, 105], [-205, 105]]); fillStroke(ctx, '#9a5428', 10);
  line(ctx, -318, -105, 318, -105, 13, '#7a3f1e'); line(ctx, -292, -18, 292, -18, 13, '#7a3f1e');
  line(ctx, -258, 62, 258, 62, 13, '#7a3f1e');
  rrect(ctx, -330, -245, 660, 58, 16); fillStroke(ctx, '#c47a3d', 8);
  drawMast(ctx, -40, -760, -230, 40);
  ctx.beginPath(); ctx.moveTo(-15, -720); ctx.quadraticCurveTo(190, -620, 165, -430);
  ctx.quadraticCurveTo(60, -480, -15, -430); ctx.closePath(); fillStroke(ctx, '#f6ecd8', 8);
  ctx.restore();
  for (let i = 0; i < 5; i++) sparkle(ctx, 540 + i * 115, 1135 + Math.sin(t * 4 + i) * 8, 26, .8);
  drawStick(ctx, C(CAPTAIN, { x: 285, y: 1235, s: 655, t, lean: .07, headTilt: .05,
    face: { eyes: 'normal', look: [.9, -.3], mouth: 'smirk', browAng: .25 },
    arms: { L: [.35, -.15], R: { ik: [.42, -.72], bend: -1 } }, armLen: 1.25 }));
  drawStick(ctx, C(YOU, { x: 120, y: 1185, s: 470, t,
    face: { eyes: 'wide', look: [.85, -.4], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  bubble(ctx, 360, 430, 470, 150, ['...'], 360, 640, backOut(clamp(inv(1.15, 1.5, lt))), 72);
} });
SHOTS.push({ start: 31.92, end: 34.55, tr: 'cut', draw(ctx, lt, t) {
  seaBG(ctx, t, lt, { skyTop: '#ff8a5c', skyBot: '#ffe9c4', sun: [540, 720, 120] });
  ctx.save(); ctx.translate(700, 1035 + Math.sin(t * 1.8) * 10); ctx.rotate(Math.sin(t * 1.8) * .012);
  path(ctx, [[-300, -165], [300, -165], [222, 92], [-185, 92]]); fillStroke(ctx, '#9a5428', 10);
  line(ctx, -288, -88, 288, -88, 12, '#7a3f1e'); line(ctx, -262, -8, 262, -8, 12, '#7a3f1e');
  rrect(ctx, -300, -215, 600, 52, 15); fillStroke(ctx, '#c47a3d', 8);
  drawMast(ctx, -30, -665, -200, 38);
  ctx.beginPath(); ctx.moveTo(-8, -630); ctx.quadraticCurveTo(170, -545, 148, -375);
  ctx.quadraticCurveTo(55, -420, -8, -375); ctx.closePath(); fillStroke(ctx, '#f6ecd8', 8);
  text(ctx, 'LESSON 1', 55, -500, 40, '#4a4238', null, 0);
  ctx.restore();
  qMarks(ctx, 700, 760, t, 3);
  drawStick(ctx, C(CAPTAIN, { x: 268, y: 1235, s: 650, t, lean: .06,
    face: { eyes: 'normal', look: [.9, -.35], mouth: 'smirk', browAng: .25 },
    arms: { L: [.35, -.15], R: { ik: [.42, -.72], bend: -1 } }, armLen: 1.25 }));
  drawStick(ctx, C(YOU, { x: 105, y: 1185, s: 460, t,
    face: { eyes: 'wide', look: [.85, -.45], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  drawStick(ctx, C(PATCH, { x: 930, y: 1185, s: 430, t, patch: { pos: -1, lift: 0 },
    face: { eyes: 'wide', look: [-.85, -.45], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  bubble(ctx, 385, 385, 650, 205, ['WHY DOES', 'THIS FLOAT?'], 330, 620, backOut(clamp(inv(.25, .6, lt))), 64);
  const pk = backOut(clamp(inv(1.65, 2.0, lt)));
  stampText(ctx, 800, 245, 'PART 2', '#d42a2a', 72, -.08, pk);
  if (pk > .5) text(ctx, 'TOMORROW', 800, 350, 46, '#ffffff', INK, 13);
} });
