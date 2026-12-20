// The Captain Who Forgot the Sea - Part 6: Why deep water is dark.
// ORIGINAL stick-figure skill characters/world only. No main-channel characters.
// CAPTAIN (navy + captain hat), YOU (red bandana teacher),
// PATCH (purple bandana + eye patch, as Part 1), SAILOR (blue + sailor hat).
// 14 shots timed to Kokoro line starts. Caption band y~1250-1420 kept clear:
// key faces/props sit above it, and dark scenes keep that band plain dark
// so the white outlined captions stay readable.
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
function labelPill(ctx, x, y, txt, bg, fg, size, k, rot = -.02) {
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
  const w = txt.length * size * .66 + 56;
  rrect(ctx, -w / 2, -size * .78, w, size * 1.56, 26); fillStroke(ctx, bg, 8);
  text(ctx, txt, 0, 2, size, fg, null, 0); ctx.restore();
}
// soft dark strip behind the caption band on bright scenes (captions draw after shots)
function captionShade(ctx, a = .38) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const g = ctx.createLinearGradient(0, 1210, 0, 1490);
  g.addColorStop(0, 'rgba(4,10,24,0)'); g.addColorStop(.35, `rgba(4,10,24,${a})`);
  g.addColorStop(.75, `rgba(4,10,24,${a})`); g.addColorStop(1, 'rgba(4,10,24,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 1210, W, 280); ctx.restore();
}
// full-frame water: bright surface at top sinking to near-black, rays + particles
function deepWater(ctx, t, o = {}) {
  const top = o.top == null ? 300 : o.top;
  const hh = handheld(t, 3);
  ctx.save(); ctx.translate(hh[0], hh[1]);
  drawSky(ctx, o.skyTop || '#3ea6ee', o.skyBot || '#c9ecfb', -400, top + 60);
  if (o.sun !== false) drawSun(ctx, o.sunX || 850, 165, 70, t, .9);
  drawCloud(ctx, 200 + t * 6, 185, 105, 1); drawCloud(ctx, 560 + t * 4, 120, 80, 2);
  const g = ctx.createLinearGradient(0, top, 0, 1920);
  const stops = o.stops || [[0, '#7fd3e0'], [.22, '#18a3c0'], [.48, '#0d5f8f'], [.72, '#07304f'], [1, '#02060f']];
  stops.forEach(([p, c]) => g.addColorStop(p, c));
  ctx.fillStyle = g; ctx.fillRect(-200, top, 1480, 1920 - top + 200);
  // surface foam line
  ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath();
  for (let x = -100; x <= 1180; x += 40) { const y = top + Math.sin(x * .02 + t * 2.4) * 7; x === -100 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
  ctx.stroke();
  // god rays fading with depth
  const rayA = o.rays == null ? 1 : o.rays;
  if (rayA > 0) for (let i = 0; i < 5; i++) {
    const rx = 170 + i * 185 + Math.sin(t * .7 + i * 2) * 22;
    lightShaft(ctx, rx, top + 6, 90, 210, 760 - i * 60, rayA * (.85 - i * .1));
  }
  // drifting particles / marine snow, dimmer lower down
  const R = rng(17);
  for (let i = 0; i < 70; i++) {
    const px = R() * 1080, py = top + 40 + R() * 1250;
    const depthK = clamp((py - top) / 1200);
    ctx.save(); ctx.globalAlpha = .5 * (1 - depthK * .75);
    circle(ctx, px + Math.sin(t + i) * 8, py, 2.5 + R() * 4); ctx.fillStyle = '#dff6ff'; ctx.fill(); ctx.restore();
  }
  // bubbles rising near the surface
  for (let i = 0; i < 10; i++) {
    const p = (t * .16 + i / 10) % 1;
    const bx = 130 + (i * 97) % 840, by = lerp(top + 620, top + 30, p);
    ctx.save(); ctx.globalAlpha = Math.sin(p * Math.PI) * .8;
    circle(ctx, bx + Math.sin(t * 3 + i * 2) * 10, by, 7 + (i % 3) * 5);
    ctx.lineWidth = 3.5; ctx.strokeStyle = '#eaf9ff'; ctx.stroke(); ctx.restore();
  }
  ctx.restore();
}
function fish(ctx, x, y, s, col, flip = 1, glow = null, t = 0) {
  ctx.save(); ctx.translate(x, y + Math.sin(t * 2.2 + x * .01) * 9); ctx.scale(s * flip, s);
  if (glow) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createRadialGradient(0, 0, 8, 0, 0, 190);
    g.addColorStop(0, glow); g.addColorStop(1, 'rgba(80,255,220,0)');
    ctx.fillStyle = g; ctx.fillRect(-200, -200, 400, 400); ctx.restore();
  }
  const wag = Math.sin(t * 7 + x * .02) * .16;
  ctx.save(); ctx.translate(-78, 0); ctx.rotate(wag);
  path(ctx, [[6, 0], [-62, -52], [-48, 0], [-62, 52]]); fillStroke(ctx, col, 7); ctx.restore();
  ctx.beginPath(); ctx.ellipse(0, 0, 92, 56, 0, 0, TAU); fillStroke(ctx, col, 7);
  ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, 92, 56, 0, 0, TAU); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(-95, -58, 190, 30);
  ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fillRect(-95, 22, 190, 38); ctx.restore();
  path(ctx, [[-8, -48], [34, -86], [44, -42]]); fillStroke(ctx, col, 6);
  circle(ctx, 52, -14, 13); ctx.fillStyle = '#fff'; ctx.fill();
  circle(ctx, 56, -14, 6.5); ctx.fillStyle = INK; ctx.fill();
  ctx.beginPath(); ctx.arc(74, 12, 16, .4, 2.2); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke();
  ctx.restore();
}
function glowFish(ctx, x, y, s, flip, t, hue = '#54ffd8') {
  fish(ctx, x, y, s, '#123a4d', flip, 'rgba(84,255,216,.5)', t);
  ctx.save(); ctx.translate(x, y + Math.sin(t * 2.2 + x * .01) * 9); ctx.scale(s * flip, s);
  for (let i = 0; i < 6; i++) {
    const dx = -58 + i * 22, dy = 26 + Math.sin(i * 1.4) * 7;
    circle(ctx, dx, dy, 7); ctx.fillStyle = hue; ctx.fill();
    circle(ctx, dx, dy, 13); ctx.fillStyle = 'rgba(140,255,230,.35)'; ctx.fill();
  }
  // lure
  ctx.beginPath(); ctx.moveTo(48, -46); ctx.quadraticCurveTo(88, -96, 122, -82);
  ctx.lineWidth = 6; ctx.strokeStyle = '#9fe8d8'; ctx.stroke();
  circle(ctx, 126, -80, 15 + Math.sin(t * 5) * 3); ctx.fillStyle = '#fff7ae'; ctx.fill();
  circle(ctx, 126, -80, 30); ctx.fillStyle = 'rgba(255,240,150,.35)'; ctx.fill();
  ctx.restore();
}
function jelly(ctx, x, y, s, t, col = '#ff9ad5') {
  ctx.save(); ctx.translate(x, y + Math.sin(t * 1.8 + x * .02) * 12); ctx.scale(s, s);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(0, 0, 8, 0, 0, 170);
  g.addColorStop(0, 'rgba(255,150,220,.45)'); g.addColorStop(1, 'rgba(255,150,220,0)');
  ctx.fillStyle = g; ctx.fillRect(-180, -180, 360, 360); ctx.restore();
  ctx.beginPath(); ctx.arc(0, 0, 72, Math.PI, 0); ctx.quadraticCurveTo(40, 26, 0, 16);
  ctx.quadraticCurveTo(-40, 26, -72, 0); ctx.closePath(); fillStroke(ctx, col, 7);
  ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.fillRect(-72, -72, 144, 34); ctx.restore();
  ctx.lineCap = 'round';
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath(); ctx.moveTo(i * 26, 14);
    ctx.quadraticCurveTo(i * 26 + Math.sin(t * 4 + i * 2) * 18, 70, i * 22 + Math.sin(t * 4 + i) * 24, 128);
    ctx.lineWidth = 9; ctx.strokeStyle = col; ctx.stroke();
  }
  circle(ctx, -24, -26, 8); ctx.fillStyle = INK; ctx.fill();
  circle(ctx, 24, -26, 8); ctx.fillStyle = INK; ctx.fill();
  ctx.beginPath(); ctx.arc(0, -12, 16, .5, Math.PI - .5); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
  ctx.restore();
}
function eyesInDark(ctx, x, y, s, t, col = '#ffe98a') {
  const blink = (Math.sin(t * 1.3 + x) > .96) ? .15 : 1;
  [-1, 1].forEach(side => {
    ctx.save(); ctx.translate(x + side * 34 * s, y); ctx.scale(s, s * blink);
    circle(ctx, 0, 0, 17); ctx.fillStyle = col; ctx.fill();
    circle(ctx, 0, 0, 30); ctx.fillStyle = 'rgba(255,230,140,.22)'; ctx.fill();
    circle(ctx, side * 3, 1, 7); ctx.fillStyle = '#101018'; ctx.fill(); ctx.restore();
  });
}
function ropeLantern(ctx, x, yTop, yLan, t, sway = 14) {
  const lx = x + Math.sin(t * 1.7) * sway;
  ctx.save(); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, yTop);
  ctx.quadraticCurveTo(x + Math.sin(t * 1.7) * sway * .4, (yTop + yLan) / 2, lx, yLan - 118);
  ctx.lineWidth = 9; ctx.strokeStyle = '#8a6a42'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, yTop);
  ctx.quadraticCurveTo(x + Math.sin(t * 1.7) * sway * .4, (yTop + yLan) / 2, lx, yLan - 118);
  ctx.lineWidth = 3.5; ctx.strokeStyle = '#c9a86a'; ctx.stroke();
  ctx.restore();
  drawLantern(ctx, lx, yLan, 1.15, 1, t);
  return lx;
}
function saltCrystal(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  path(ctx, [[0, -34], [26, -8], [16, 30], [-18, 30], [-28, -10]]); fillStroke(ctx, '#ffffff', 6);
  line(ctx, 0, -34, -4, 30, 5, '#b9d4e8'); line(ctx, -28, -10, 26, -8, 5, '#b9d4e8');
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
    text(ctx, 'LESSON 6', 0, -h * .3, 72, '#4a4238', null, 0);
    line(ctx, -190, -h * .3 + 54, 190, -h * .3 + 54, 8, '#8a7a5f');
    text(ctx, 'DEEP IS DARK', 0, -h * .02, 76, '#123a5e', null, 0);
    // chalk waves + tiny glowing dots under them
    ctx.lineCap = 'round';
    for (let r = 0; r < 2; r++) {
      ctx.beginPath();
      for (let i = 0; i <= 8; i++) { const wx = -170 + i * 42, wy = h * .16 + r * 44 + Math.sin(i * 1.6) * 9; i ? ctx.lineTo(wx, wy) : ctx.moveTo(wx, wy); }
      ctx.lineWidth = 8; ctx.strokeStyle = r ? '#5b7fa6' : '#2a6f9e'; ctx.stroke();
    }
    [[-120, .34], [0, .38], [120, .34]].forEach(([dx, dy]) => {
      circle(ctx, dx, h * dy, 11); ctx.fillStyle = '#54c8a8'; ctx.fill();
      circle(ctx, dx, h * dy, 20); ctx.fillStyle = 'rgba(84,200,168,.3)'; ctx.fill();
    });
    ctx.restore();
  }
  ctx.restore();
}

const SHOTS = [];
SHOTS.push({ start: 0.00, end: 2.16, tr: 'whip', draw(ctx, lt, t) {
  deck(ctx, t, lt, { skyTop: '#2b4a7a', skyBot: '#f2c98a', sun: [540, 640, 100], sunPow: .9, farShip: [150, .48] });
  drawMast(ctx, 105, -200, 1080, 54); drawRigging(ctx, 250, 1020, 150, 180, 9, 105);
  drawBarrel(ctx, 950, 1235, 1.3); drawCrate(ctx, 125, 1235, 185, 155, 0, 'TEA');
  drawLantern(ctx, 905, 1085, 1.0, 1, t);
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
  text(ctx, 'THE DEEP', 0, 48, 104, '#8fd8ff', INK, 18); ctx.restore();
} });
SHOTS.push({ start: 2.16, end: 4.72, tr: 'whip', draw(ctx, lt, t) {
  deck(ctx, t, lt, { skyTop: '#3a5f96', skyBot: '#ffe0ae', sun: [150, 300, 62], sunPow: .7 });
  drawBarrel(ctx, 115, 1235, 1.25);
  // captain leans over the rail, lowering a lantern on a rope toward the sea
  const drop = clamp(inv(.15, 1.5, lt));
  drawStick(ctx, C(CAPTAIN, { x: 395, y: 1245, s: 685, t, lean: .1,
    face: { eyes: 'wide', look: [.9, .45], mouth: 'o', browUp: 1, browAng: -.3 },
    arms: { L: [.35, -.15], R: { ik: [.4, -.55], bend: -1 } }, armLen: 1.25 }));
  ropeLantern(ctx, 705, 760, lerp(880, 1085, ease(drop)), t, 18);
  // a worried little sun half-sunk on the horizon
  ctx.save(); ctx.translate(905, 795); ctx.globalAlpha = .95;
  circle(ctx, 0, 0, 52); ctx.fillStyle = '#ffe98a'; ctx.fill();
  ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
  circle(ctx, -18, -8, 6); ctx.fillStyle = INK; ctx.fill();
  circle(ctx, 18, -8, 6); ctx.fillStyle = INK; ctx.fill();
  ctx.beginPath(); ctx.arc(0, 26, 16, Math.PI + .6, -.6); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
  ctx.restore();
  drawStick(ctx, C(YOU, { x: 180, y: 1235, s: 555, t,
    face: { eyes: 'wide', look: [.85, -.3], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  bubble(ctx, 470, 360, 720, 210, ['DID THE SUN', 'DROWN?'], 470, 640, backOut(clamp(inv(.7, 1.1, lt))), 66);
} });
SHOTS.push({ start: 4.72, end: 7.84, tr: 'whip', draw(ctx, lt, t) {
  deck(ctx, t, lt);
  drawBarrel(ctx, 105, 1235, 1.2); drawCrate(ctx, 970, 1235, 185, 155, 0, 'TEA');
  // big slice of sea beside the teacher: bright top, dark bottom
  ctx.save(); ctx.translate(640, 690);
  const g = ctx.createLinearGradient(0, -330, 0, 330);
  g.addColorStop(0, '#8fe0ea'); g.addColorStop(.35, '#18a3c0'); g.addColorStop(.7, '#0d4a73'); g.addColorStop(1, '#04101f');
  rrect(ctx, -250, -330, 500, 660, 34); ctx.fillStyle = g; ctx.fill();
  ctx.save(); rrect(ctx, -250, -330, 500, 660, 34); ctx.clip();
  lightShaft(ctx, -110, -330, 70, 150, 430, .9); lightShaft(ctx, 90, -330, 60, 130, 360, .8);
  fish(ctx, -90, -190, .62, '#ff8a5c', 1, null, t);
  fish(ctx, 110, -60, .55, '#ffd23a', -1, null, t + 2);
  glowFish(ctx, -40, 215, .6, 1, t);
  ctx.restore();
  rrect(ctx, -250, -330, 500, 660, 34); ctx.lineWidth = 10; ctx.strokeStyle = INK; ctx.stroke();
  ctx.restore();
  drawStick(ctx, C(YOU, { x: 240, y: 1235, s: 600, t,
    face: { eyes: 'normal', look: [.85, -.55], mouth: 'smile', browAng: .2 },
    arms: { L: [.35, -.15], R: { ik: [.38, -.88], bend: -1 } }, armLen: 1.25 }));
  drawStick(ctx, C(CAPTAIN, { x: 945, y: 1185, s: 470, t, headTilt: -.06,
    face: { eyes: 'normal', look: [-.85, -.5], mouth: 'flat', browAng: -.2 }, arms: POSE.hips.arms }));
  labelPill(ctx, 540, 300, 'WATER STEALS THE LIGHT', '#221c22', '#8fd8ff', 52, backOut(clamp(inv(.5, .9, lt))));
} });
SHOTS.push({ start: 7.84, end: 10.80, tr: 'whip', draw(ctx, lt, t) {
  deepWater(ctx, t, { top: 330 });
  // descending chevrons that fade as the light gives up
  for (let i = 0; i < 4; i++) {
    const p = clamp(inv(.2 + i * .35, .7 + i * .35, lt));
    if (p <= 0) continue;
    const cy = 520 + i * 185, a = (1 - i * .24) * p;
    ctx.save(); ctx.globalAlpha = a; ctx.translate(540, cy + Math.sin(t * 3 + i) * 8);
    path(ctx, [[-95, -42], [0, 38], [95, -42], [95, 6], [0, 86], [-95, 6]]);
    fillStroke(ctx, '#fff3b0', 7); ctx.restore();
  }
  fish(ctx, 235, 560, .8, '#ff8a5c', 1, null, t);
  fish(ctx, 845, 760, .7, '#3fa8d8', -1, null, t + 1);
  labelPill(ctx, 540, 440, 'ABSORBED + SCATTERED', '#221c22', '#ffe98a', 54, backOut(clamp(inv(.35, .75, lt))));
  captionShade(ctx, .3);
} });
SHOTS.push({ start: 10.80, end: 14.08, tr: 'whip', draw(ctx, lt, t) {
  deepWater(ctx, t, { top: 300, rays: .8 });
  // the same red fish on a rope, losing its red as it sinks
  const drop = clamp(inv(.1, 1.9, lt));
  const fy = lerp(520, 1030, ease(drop));
  const redK = 1 - drop;
  const col = mix('#3a3f4a', '#e0392f', redK);
  ctx.save(); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(430, 300); ctx.quadraticCurveTo(445, (300 + fy) / 2, 430, fy - 70);
  ctx.lineWidth = 8; ctx.strokeStyle = '#8a6a42'; ctx.stroke(); ctx.restore();
  fish(ctx, 430, fy, 1.05, col, 1, null, t);
  // orange and yellow companions fade beside it
  ctx.save(); ctx.globalAlpha = 1 - drop * .75; fish(ctx, 790, lerp(500, 760, ease(drop)), .72, '#ff8a2a', -1, null, t + 2); ctx.restore();
  ctx.save(); ctx.globalAlpha = 1 - drop * .6; fish(ctx, 790, lerp(680, 950, ease(drop)), .66, '#ffd23a', -1, null, t + 4); ctx.restore();
  labelPill(ctx, 540, 420, 'RED GOES FIRST', '#d42a2a', '#ffffff', 62, backOut(clamp(inv(.4, .8, lt))));
  if (drop > .75) text(ctx, '...THEN ORANGE, THEN YELLOW', 540, 1150, 44, '#ffffff', INK, 12);
  captionShade(ctx, .34);
} });
SHOTS.push({ start: 14.08, end: 16.88, tr: 'whip', draw(ctx, lt, t) {
  deepWater(ctx, t, { top: 300, rays: .55,
    stops: [[0, '#5fc4dc'], [.25, '#12749e'], [.55, '#083a5e'], [.8, '#03182e'], [1, '#01040c']] });
  // blue beam + blue fish travel deepest, then both run out
  const p = clamp(inv(.1, 2.0, lt));
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const bg = ctx.createLinearGradient(0, 300, 0, 1180);
  bg.addColorStop(0, 'rgba(120,220,255,.55)'); bg.addColorStop(1, 'rgba(120,220,255,0)');
  path(ctx, [[470, 300], [610, 300], [700, 1180], [380, 1180]]); ctx.fillStyle = bg; ctx.fill(); ctx.restore();
  ctx.save(); ctx.globalAlpha = 1 - p * .8;
  fish(ctx, 540, lerp(560, 1040, ease(p)), .95, '#2f9ae0', 1, null, t); ctx.restore();
  eyesInDark(ctx, 235, 1085, .8, t);
  eyesInDark(ctx, 855, 985, .65, t + 2);
  labelPill(ctx, 540, 420, 'EVEN BLUE RUNS OUT', '#123a5e', '#aee6ff', 56, backOut(clamp(inv(.5, .9, lt))));
  captionShade(ctx, .3);
} });
SHOTS.push({ start: 16.88, end: 19.36, tr: 'whip', draw(ctx, lt, t) {
  deepWater(ctx, t, { top: 250, sun: false, rays: 0, skyTop: '#0d2c4f', skyBot: '#123a5e',
    stops: [[0, '#0d3a5e'], [.18, '#06233d'], [.45, '#031222'], [1, '#010308']] });
  // one small lantern on a long rope is the only light down here
  ropeLantern(ctx, 540, 250, lerp(620, 860, ease(clamp(inv(.1, 1.8, lt)))), t, 20);
  eyesInDark(ctx, 215, 700, .9, t);
  eyesInDark(ctx, 870, 620, .7, t + 1);
  eyesInDark(ctx, 800, 1010, .8, t + 3, '#a8ffe8');
  labelPill(ctx, 540, 400, 'ABOUT 1,000 M: NO SUNLIGHT', '#221c22', '#ffe98a', 50, backOut(clamp(inv(.55, .95, lt))));
  // caption band stays plain near-black here: white captions read cleanly
} });
SHOTS.push({ start: 19.36, end: 21.92, tr: 'whip', draw(ctx, lt, t) {
  deepWater(ctx, t, { top: 220, sun: false, rays: 0, skyTop: '#081c33', skyBot: '#0d2c4f',
    stops: [[0, '#07263f'], [.3, '#031222'], [1, '#010308']] });
  const k = backOut(clamp(inv(.25, .8, lt)));
  ctx.save(); ctx.translate(540, 760); ctx.scale(Math.max(k, .001), Math.max(k, .001)); ctx.translate(-540, -760);
  glowFish(ctx, 420, 720, 1.25, 1, t);
  jelly(ctx, 825, 560, .85, t);
  jelly(ctx, 205, 980, .62, t + 2, '#8fd8ff');
  glowFish(ctx, 800, 1035, .7, -1, t + 1);
  ctx.restore();
  sparklesAt(ctx, t, [[300, 480], [650, 420], [905, 830], [180, 760]]);
  labelPill(ctx, 540, 360, 'THEY MAKE THEIR OWN GLOW', '#0b2e2a', '#7dffd8', 52, backOut(clamp(inv(.6, 1.0, lt))));
} });
SHOTS.push({ start: 21.92, end: 24.40, tr: 'whip', draw(ctx, lt, t) {
  seaBG(ctx, t, lt, { skyTop: '#1d3358', skyBot: '#7a5a8a', sun: [880, 520, 66] });
  // glowing fish in the dark sea beside the ship, like floating lanterns
  glowFish(ctx, 700, 1010, .72, -1, t);
  glowFish(ctx, 895, 1120, .55, 1, t + 2);
  jelly(ctx, 520, 1105, .5, t + 1);
  drawLantern(ctx, 150, 1010, 1.0, 1, t);
  drawStick(ctx, C(CAPTAIN, { x: 300, y: 1235, s: 620, t,
    face: { eyes: 'wide', look: [.85, .1], mouth: 'o', browUp: 1 },
    arms: { L: [.35, -.15], R: { ik: [.38, -.7], bend: -1 } }, armLen: 1.2 }));
  drawStick(ctx, C(YOU, { x: 560, y: 1235, s: 565, t,
    face: { eyes: 'happy', look: [.7, .15], mouth: 'grin' }, arms: POSE.handsUp.arms }));
  labelPill(ctx, 500, 360, 'TINY LANTERNS', '#0b2e2a', '#7dffd8', 62, backOut(clamp(inv(.45, .85, lt))));
  text(ctx, 'NO SUN NEEDED', 500, 462, 48, '#ffffff', INK, 13);
} });
SHOTS.push({ start: 24.40, end: 26.96, tr: 'whip', draw(ctx, lt, t) {
  deck(ctx, t, lt, { farShip: [920, .46] });
  sailChalk(ctx, 600, 590, 620, 520, clamp(inv(.45, 1.5, lt)));
  drawBarrel(ctx, 105, 1235, 1.2); drawCrate(ctx, 965, 1235, 180, 150, 0, 'TEA');
  drawStick(ctx, C(SAILOR, { x: 820, y: 1235, s: 585, t,
    face: { eyes: 'normal', look: [-.7, -.75], mouth: 'smile' },
    arms: { L: { ik: [-.3, -.95], bend: 1 }, R: [.35, -.15] }, armLen: 1.25 }));
  line(ctx, 680, 640, 730, 605, 13, '#ffffff');
  drawStick(ctx, C(CAPTAIN, { x: 215, y: 1235, s: 565, t, headTilt: -.05,
    face: { eyes: 'happy', look: [.8, -.6], mouth: 'grin' }, arms: POSE.hips.arms }));
  drawStick(ctx, C(YOU, { x: 435, y: 1235, s: 510, t,
    face: { eyes: 'happy', look: [.4, -.7], mouth: 'grin' }, arms: POSE.handsUp.arms }));
} });
SHOTS.push({ start: 26.96, end: 30.80, tr: 'whip', draw(ctx, lt, t) {
  deck(ctx, t, lt);
  drawBarrel(ctx, 105, 1235, 1.2); drawCrate(ctx, 970, 1235, 185, 155, 0, 'RUM');
  // captain suddenly conducts Lesson 1 from memory; crew freeze
  const conduct = Math.sin(t * 6) * .12;
  drawStick(ctx, C(CAPTAIN, { x: 540, y: 1255, s: 705, t, headTilt: conduct * .4,
    face: { eyes: 'happy', look: [0, -.35], mouth: 'grin', browUp: 1 },
    arms: { L: [2.2 + conduct, .5], R: [2.2 - conduct, .5] } }));
  drawStick(ctx, C(YOU, { x: 205, y: 1235, s: 565, t,
    face: { eyes: 'wide', look: [.85, -.4], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  drawStick(ctx, C(PATCH, { x: 880, y: 1235, s: 565, t, patch: { pos: -1, lift: 0 },
    face: { eyes: 'wide', look: [-.85, -.4], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  saltCrystal(ctx, 350, 640, .8, .2); saltCrystal(ctx, 730, 620, .7, -.25);
  labelPill(ctx, 540, 330, 'LESSON 1... FROM MEMORY?!', '#d42a2a', '#ffffff', 54, backOut(clamp(inv(.8, 1.2, lt))));
} });
SHOTS.push({ start: 30.80, end: 34.64, tr: 'whip', draw(ctx, lt, t) {
  deck(ctx, t, lt, { farShip: [150, .46] });
  drawBarrel(ctx, 950, 1235, 1.25);
  drawStick(ctx, C(CAPTAIN, { x: 400, y: 1250, s: 690, t, lean: -.03,
    face: { eyes: 'normal', look: [.55, -.3], mouth: 'smirk', browAng: .3 },
    arms: POSE.hips.arms }));
  bubble(ctx, 575, 400, 800, 225, ['RIVERS CARRY MINERALS IN.', 'SALT STAYS BEHIND.'], 470, 660,
    backOut(clamp(inv(.3, .7, lt))), 46);
  saltCrystal(ctx, 800, 720, .95, .15); saltCrystal(ctx, 885, 790, .7, -.3); saltCrystal(ctx, 730, 800, .6, .3);
  drawStick(ctx, C(YOU, { x: 815, y: 1235, s: 570, t,
    face: { eyes: 'wide', look: [-.85, -.45], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  drawStick(ctx, C(SAILOR, { x: 150, y: 1185, s: 465, t,
    face: { eyes: 'wide', look: [.85, -.45], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  text(ctx, 'WORD FOR WORD', 380, 1015, 46, '#ffffff', INK, 12);
} });
SHOTS.push({ start: 34.64, end: 36.32, tr: 'whip', draw(ctx, lt, t) {
  deck(ctx, t, lt);
  drawMast(ctx, 970, -200, 1080, 52); drawRigging(ctx, 830, 1020, 920, 180, 9, 100);
  drawBarrel(ctx, 110, 1235, 1.25);
  // crew stare; captain shrugs, far too innocent
  drawStick(ctx, C(CAPTAIN, { x: 760, y: 1245, s: 660, t, headTilt: .07,
    face: { eyes: 'normal', look: [-.7, -.2], mouth: 'smirk', browAng: .25 },
    arms: { L: [.85, -1.9], R: [.85, -1.9] } }));
  drawStick(ctx, C(YOU, { x: 255, y: 1235, s: 600, t, lean: .05,
    face: { eyes: 'wide', look: [.9, -.4], mouth: 'o', browUp: 1, browAng: -.35 },
    arms: { L: [.35, -.15], R: { ik: [.4, -.75], bend: -1 } }, armLen: 1.25 }));
  drawStick(ctx, C(PATCH, { x: 500, y: 1235, s: 555, t, patch: { pos: -1, lift: 0 },
    face: { eyes: 'wide', look: [.85, -.4], mouth: 'flat', browUp: 1, browAng: -.35 }, arms: POSE.hips.arms }));
  qMarks(ctx, 380, 560, t, 3);
  bubble(ctx, 430, 350, 730, 210, ['HOW DO YOU', 'REMEMBER THAT?'], 430, 610,
    backOut(clamp(inv(.35, .75, lt))), 62);
} });
SHOTS.push({ start: 36.32, end: 39.46, tr: 'cut', draw(ctx, lt, t) {
  seaBG(ctx, t, lt, { skyTop: '#ff8a5c', skyBot: '#ffe9c4', sun: [540, 720, 120] });
  // ship with the Lesson 6 sail, captain whispering to the crew
  ctx.save(); ctx.translate(715, 1035 + Math.sin(t * 1.8) * 10); ctx.rotate(Math.sin(t * 1.8) * .012);
  path(ctx, [[-300, -165], [300, -165], [222, 92], [-185, 92]]); fillStroke(ctx, '#9a5428', 10);
  line(ctx, -288, -88, 288, -88, 12, '#7a3f1e'); line(ctx, -262, -8, 262, -8, 12, '#7a3f1e');
  rrect(ctx, -300, -215, 600, 52, 15); fillStroke(ctx, '#c47a3d', 8);
  drawMast(ctx, -30, -665, -200, 38);
  ctx.beginPath(); ctx.moveTo(-8, -630); ctx.quadraticCurveTo(170, -545, 148, -375);
  ctx.quadraticCurveTo(55, -420, -8, -375); ctx.closePath(); fillStroke(ctx, '#f6ecd8', 8);
  text(ctx, 'LESSON 6', 55, -500, 40, '#4a4238', null, 0);
  ctx.restore();
  drawStick(ctx, C(CAPTAIN, { x: 300, y: 1235, s: 655, t, lean: .08, headTilt: .06,
    face: { eyes: 'normal', look: [.9, -.3], mouth: 'smirk', browAng: .25 },
    arms: { L: [.35, -.15], R: { ik: [.42, -.72], bend: -1 } }, armLen: 1.25 }));
  drawStick(ctx, C(YOU, { x: 115, y: 1185, s: 460, t,
    face: { eyes: 'wide', look: [.85, -.45], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  drawStick(ctx, C(PATCH, { x: 945, y: 1185, s: 430, t, patch: { pos: -1, lift: 0 },
    face: { eyes: 'wide', look: [-.85, -.45], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  bubble(ctx, 378, 400, 620, 205, ['TOMORROW: TEACH ME', 'EVERYTHING AT ONCE'], 330, 630,
    backOut(clamp(inv(.25, .6, lt))), 48);
  const pk = backOut(clamp(inv(1.55, 1.9, lt)));
  stampText(ctx, 835, 225, 'PART 7', '#d42a2a', 66, -.08, pk);
  if (pk > .5) {
    text(ctx, 'TOMORROW', 835, 325, 44, '#ffffff', INK, 13);
    text(ctx, 'FINAL LESSON', 835, 385, 38, '#ffe14d', INK, 12);
  }
} });
