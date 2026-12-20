// The Captain Who Forgot the Sea — Part 5: Why wind fills sails.
// ORIGINAL stick-figure skill characters/world only.
// CAPTAIN (navy + captain hat), YOU (red bandana teacher), PATCH (purple bandana + eye patch), SAILOR (blue).
// 14 shots timed to Kokoro line starts (T). Caption band y~1250-1420 kept clear of faces/props.
const CAPTAIN = { cols: PAL.navy, hat: 'captain' };
const YOU = { cols: PAL.red, hat: 'bandana', hatCol: '#d8312b', dotCol: '#fff' };
const PATCH = { cols: PAL.yellow, hat: 'bandana', hatCol: '#6c43c0', dotCol: '#fff' };
const SAILOR = { cols: PAL.blue, hat: 'sailor', belt: false };
const C = (base, extra) => Object.assign({}, base, extra);
const T = [0, 2.16, 4.88, 7.04, 8.64, 11.12, 13.04, 15.2, 18.0, 20.08, 22.72, 25.76, 27.84, 30.56, 33.14];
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
  rrect(ctx, -w / 2, -size * .72, w, size * 1.44, 16); ctx.save(); ctx.globalAlpha = .88; ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.restore(); ctx.lineWidth = 9; ctx.strokeStyle = col; ctx.stroke();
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
function plaque(ctx, x, y, txt, k, col = '#221c22', fg = '#8fd8ff', size = 56) {
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(-.02);
  const w = txt.length * size * .66 + 70;
  rrect(ctx, -w / 2, -58, w, 116, 26); fillStroke(ctx, col, 8);
  text(ctx, txt, 0, 2, size, fg, null, 0); ctx.restore();
}
function windArrow(ctx, x, y, len, ang = 0, col = '#ffffff', lw = 17) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.lineCap = 'round';
  line(ctx, -len / 2, 0, len / 2 - 34, 0, lw, col);
  path(ctx, [[len / 2 + 22, 0], [len / 2 - 40, -34], [len / 2 - 40, 34]]); fillStroke(ctx, col, 6);
  ctx.restore();
}
function windStreaks(ctx, t, y0, n = 4, col = 'rgba(255,255,255,.85)', dir = 1) {
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const p = ((t * .45 + i / n) % 1);
    const x = dir > 0 ? lerp(-80, 1160, p) : lerp(1160, -80, p);
    const y = y0 + i * 95 + Math.sin(t * 3 + i * 2) * 14;
    ctx.globalAlpha = Math.sin(p * Math.PI) * .9;
    ctx.beginPath(); ctx.moveTo(x - dir * 95, y);
    ctx.quadraticCurveTo(x - dir * 30, y - 26, x + dir * 55, y);
    ctx.lineWidth = 13; ctx.strokeStyle = col; ctx.stroke();
    ctx.beginPath(); ctx.arc(x + dir * 78, y - 8, 24, Math.PI * .9, Math.PI * 2.15);
    ctx.lineWidth = 11; ctx.stroke();
  }
  ctx.restore();
}
// square sail on a yard. belly>0 bellies right (full), belly<0 sags limp, flap adds wavy edge.
function bigSail(ctx, x, y, w, h, belly = 1, t = 0, flap = 0) {
  ctx.save(); ctx.translate(x, y);
  const b = belly * w * .34;
  const sag = belly < 0 ? -belly * h * .22 : 0;
  const wob = flap * Math.sin(t * 16) * 26;
  const sailPath = () => {
    ctx.beginPath();
    ctx.moveTo(-w / 2, -h / 2);
    ctx.quadraticCurveTo(b * .4, -h / 2 - 26 + sag * .4, w / 2, -h / 2);
    ctx.quadraticCurveTo(w / 2 + b + wob, -h * .08, w / 2 - 24 + b * .55 + wob * .6, h / 2 - sag * .35);
    ctx.quadraticCurveTo(b * .35, h / 2 + 30 - sag, -w / 2 + 24, h / 2 - sag * .35);
    ctx.quadraticCurveTo(-w / 2 + b * .45 - wob * .5, 0, -w / 2, -h / 2);
    ctx.closePath();
  };
  sailPath(); fillStroke(ctx, '#f6ecd8', 9);
  ctx.save(); sailPath(); ctx.clip();
  ctx.globalAlpha = .15; ctx.fillStyle = '#c9b48a'; ctx.fillRect(w * .16, -h / 2 - 40, w * .34, h + 80);
  ctx.globalAlpha = .5; ctx.strokeStyle = '#c9b48a'; ctx.lineWidth = 7;
  for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2 + i * h / 4); ctx.quadraticCurveTo(b * .5, -h / 2 + i * h / 4 + 26 - sag * .5, w / 2 + b * .6, -h / 2 + i * h / 4); ctx.stroke(); }
  ctx.restore();
  line(ctx, -w / 2 - 46, -h / 2 - 14, w / 2 + 46, -h / 2 - 14, 22, '#7a4a26');
  line(ctx, -w / 2 + 10, h / 2 - sag * .35, -w / 2 - 70, h / 2 + 120, 8, 'rgba(60,40,25,.75)');
  line(ctx, w / 2 - 20 + b * .55, h / 2 - sag * .35, w / 2 + 80, h / 2 + 120, 8, 'rgba(60,40,25,.75)');
  ctx.restore();
}
function droopyFlag(ctx, x, y, t, full = 0) {
  ctx.save(); ctx.translate(x, y);
  const lift = full, wob = Math.sin(t * 9) * (8 + full * 16);
  ctx.beginPath(); ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(70, -34 * lift + wob * .4, 138, -52 * lift + wob);
  ctx.quadraticCurveTo(84, 16 - 30 * lift + wob * .5, 6, 52 - 26 * lift);
  ctx.closePath(); fillStroke(ctx, '#d42a2a', 7);
  ctx.restore();
}
function shipSide(ctx, x, y, s, t, o = {}) {
  const belly = o.belly != null ? o.belly : 1, heel = o.heel || 0, flap = o.flap || 0;
  ctx.save(); ctx.translate(x, y + Math.sin(t * 1.8) * 9 * s); ctx.scale(s, s); ctx.rotate(heel + Math.sin(t * 1.8) * .012);
  if (o.wake) {
    ctx.save(); ctx.globalAlpha = .85;
    for (let i = 0; i < 5; i++) {
      const wx = -330 - i * 88 - ((t * 160) % 88), wy = 108 + i * 9;
      ellipse(ctx, wx, wy, 62 - i * 7, 15); ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.fill();
    }
    ellipse(ctx, 300, 104, 88, 19); ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fill();
    ctx.restore();
  }
  drawMast(ctx, -30, -700, -215, 40);
  bigSail(ctx, 30, -470, 470, 400, belly, t, flap);
  droopyFlag(ctx, -30, -700, t, clamp(belly));
  path(ctx, [[-330, -205], [345, -205], [258, 105], [-212, 105]]); fillStroke(ctx, '#9a5428', 10);
  line(ctx, -318, -118, 330, -118, 13, '#7a3f1e'); line(ctx, -292, -26, 300, -26, 13, '#7a3f1e'); line(ctx, -262, 58, 272, 58, 13, '#7a3f1e');
  rrect(ctx, -345, -262, 700, 60, 16); fillStroke(ctx, '#c47a3d', 8);
  for (let i = 0; i < 4; i++) { circle(ctx, -180 + i * 130, -72, 27); fillStroke(ctx, '#2b303c', 7); circle(ctx, -180 + i * 130, -72, 13); ctx.fillStyle = '#8fd8ff'; ctx.fill(); }
  ctx.restore();
}
function cheekPuffs(ctx, x, y, s, k = 1) {
  if (k <= 0) return;
  const cy = y - .765 * s + .075 * s;
  for (const side of [-1, 1]) {
    ellipse(ctx, x + side * .115 * s, cy, .068 * s * k, .055 * s * k);
    fillStroke(ctx, '#f6f2ea', 7);
    ellipse(ctx, x + side * .115 * s, cy + .012 * s, .04 * s * k, .03 * s * k);
    ctx.fillStyle = 'rgba(240,120,120,.4)'; ctx.fill();
  }
  ellipse(ctx, x, cy + .01 * s, .022 * s, .03 * s); fillStroke(ctx, '#5a1e24', 6);
}
function blowLines(ctx, x, y, len, t, n = 3) {
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const p = (t * 1.6 + i / n) % 1;
    const bx = x + p * len, by = y + (i - (n - 1) / 2) * 44 + Math.sin(p * 9 + i) * 16;
    ctx.globalAlpha = Math.sin(p * Math.PI);
    ctx.beginPath(); ctx.moveTo(bx - 62, by); ctx.quadraticCurveTo(bx, by - 20, bx + 58, by);
    ctx.lineWidth = 13; ctx.strokeStyle = '#1b6fa8'; ctx.stroke();
  }
  ctx.restore();
}
function sailChalk5(ctx, x, y, w, h, reveal) {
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
    text(ctx, 'LESSON 5', 0, -h * .3, Math.min(72, w / 5.6), '#4a4238', null, 0);
    line(ctx, -190, -h * .3 + 54, 190, -h * .3 + 54, 8, '#8a7a5f');
    text(ctx, 'WIND PUSHES', 0, -h * .02, Math.min(76, w / 7.4), '#2a6f9e', null, 0);
    windArrow(ctx, -w * .22, h * .2, w * .3, 0, '#2a6f9e', 14);
    windArrow(ctx, w * .24, h * .2, w * .3, 0, '#2a6f9e', 14);
    ctx.restore();
  }
  ctx.restore();
}
function deepWater(ctx, y0, t, x0 = -200) {
  const g = ctx.createLinearGradient(0, y0, 0, 1500);
  g.addColorStop(0, '#14608a'); g.addColorStop(.45, '#0a3552'); g.addColorStop(1, '#03101f');
  ctx.fillStyle = g; ctx.fillRect(x0, y0, 1280 - x0, 1500 - y0);
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < 7; i++) {
    const wy = y0 + 26 + i * 8, wx = 60 + ((i * 173 + t * 34) % 960);
    ctx.globalAlpha = .5 - i * .05;
    ctx.beginPath(); ctx.moveTo(wx, wy); ctx.quadraticCurveTo(wx + 55, wy - 15, wx + 115, wy);
    ctx.lineWidth = 9; ctx.strokeStyle = '#bfe6f8'; ctx.stroke();
  }
  ctx.restore();
}

const SHOTS = [];
SHOTS.push({ start: T[0], end: T[1], tr: 'whip', draw(ctx, lt, t) {
  deck(ctx, t, lt, { skyTop: '#ff9a5c', skyBot: '#ffe9c4', sun: [540, 640, 105], sunPow: 1.15, farShip: [150, .48] });
  drawMast(ctx, 540, -220, 1080, 50);
  bigSail(ctx, 540, 300, 640, 360, -.55, t, .25);
  drawBarrel(ctx, 950, 1235, 1.3); drawCrate(ctx, 125, 1235, 185, 155, 0, 'TEA');
  drawStick(ctx, C(YOU, { x: 238, y: 1235, s: 560, t,
    face: { eyes: 'wide', look: [.85, -.2], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  drawStick(ctx, C(PATCH, { x: 858, y: 1235, s: 560, t, patch: { pos: -1, lift: 0 },
    face: { eyes: 'wide', look: [-.85, -.2], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  drawStick(ctx, C(CAPTAIN, { x: 548, y: 1255, s: 700, t, headTilt: Math.sin(t * 2.2) * .05,
    face: { eyes: 'wide', look: [Math.sin(t * 3) * .7, -.1], mouth: 'o', browUp: 1, browAng: -.3 },
    arms: { L: [.85, -1.9], R: [.85, -1.9] } }));
  qMarks(ctx, 548, 560, t, 3);
  const bk = backOut(clamp(lt / .38));
  ctx.save(); ctx.translate(540, 300); ctx.scale(bk, bk); ctx.rotate(-.02);
  text(ctx, 'HE FORGOT', 0, -50, 82, '#ffffff', INK, 16);
  text(ctx, 'THE WIND', 0, 48, 104, '#ffe14d', INK, 18); ctx.restore();
} });
SHOTS.push({ start: T[1], end: T[2], tr: 'whip', draw(ctx, lt, t) {
  seaBG(ctx, t, lt);
  shipSide(ctx, 545, 855, .85, t, { belly: -.95, flap: .45 });
  plaque(ctx, 540, 330, 'LIMP SAILS', backOut(clamp(inv(.3, .65, lt))), '#221c22', '#ffe14d', 62);
  text(ctx, 'barely moving...', 600, 1025, 48, '#ffffff', INK, 12);
  drawStick(ctx, C(CAPTAIN, { x: 215, y: 1235, s: 575, t, headTilt: -.07,
    face: { eyes: 'normal', look: [.8, -.6], mouth: 'frown', browAng: -.3 }, arms: POSE.hips.arms }));
  drawStick(ctx, C(YOU, { x: 875, y: 1235, s: 560, t,
    face: { eyes: 'normal', look: [-.8, -.6], mouth: 'flat', browAng: -.2 },
    arms: { L: [1.55, -.55], R: [1.55, -.55] } }));
} });
SHOTS.push({ start: T[2], end: T[3], tr: 'whip', draw(ctx, lt, t) {
  deck(ctx, t, lt);
  drawMast(ctx, 790, -220, 1080, 52);
  bigSail(ctx, 735, 470, 520, 520, -.8 + clamp(inv(1.2, 2.2, lt)) * .45, t, .8);
  drawBarrel(ctx, 105, 1235, 1.2);
  const puffK = .75 + Math.sin(t * 7) * .25;
  drawStick(ctx, C(CAPTAIN, { x: 330, y: 1245, s: 690, t, lean: .1,
    face: { eyes: 'squint', look: [.9, -.4], mouth: 'o', browAng: -.4 },
    arms: { L: [.4, -.2], R: { ik: [.34, -.62], bend: -1 } }, armLen: 1.15 }));
  cheekPuffs(ctx, 330, 1245, 690, puffK);
  blowLines(ctx, 430, 760, 300, t, 3);
  text(ctx, 'PFFF!', 545, 530, 66, '#ffffff', INK, 14);
  drawStick(ctx, C(PATCH, { x: 905, y: 1185, s: 450, t, patch: { pos: -1, lift: 0 },
    face: { eyes: 'wide', look: [-.85, -.4], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
} });
SHOTS.push({ start: T[3], end: T[4], tr: 'whip', draw(ctx, lt, t) {
  deck(ctx, t, lt);
  drawMast(ctx, 640, -220, 1080, 50);
  bigSail(ctx, 640, 330, 680, 380, -.75, t, .7);
  bubble(ctx, 330, 560, 560, 160, ['BLOW HARDER!'], 300, 720, backOut(clamp(inv(.25, .6, lt))), 60);
  drawStick(ctx, C(CAPTAIN, { x: 255, y: 1245, s: 660, t, lean: .05,
    face: { eyes: 'wide', look: [.85, -.35], mouth: 'teeth', browUp: 1, browAng: -.45 },
    arms: { L: [.35, -.15], R: { ik: [.44, -.78], bend: -1 } }, armLen: 1.25 }));
  const crew = [[YOU, 475, 540], [PATCH, 685, 525], [SAILOR, 895, 540]];
  crew.forEach(([ch, cx, cs], i) => {
    const extra = ch === PATCH ? { patch: { pos: -1, lift: 0 } } : {};
    drawStick(ctx, C(ch, Object.assign({ x: cx, y: 1235, s: cs, t, lean: -.06,
      face: { eyes: 'squint', look: [-.5, -.7], mouth: 'o', browAng: -.35 },
      arms: { L: [.5, -1.3], R: [.5, -1.3] } }, extra)));
    cheekPuffs(ctx, cx, 1235, cs, .8 + Math.sin(t * 7 + i * 2.1) * .25);
    blowLines(ctx, cx - 40, 1235 - .72 * cs, 130, t + i * .4, 2);
  });
} });
SHOTS.push({ start: T[4], end: T[5], tr: 'whip', draw(ctx, lt, t) {
  deck(ctx, t, lt, { farShip: [920, .48] });
  windStreaks(ctx, t, 330, 4);
  plaque(ctx, 540, 300, 'WIND = MOVING AIR', backOut(clamp(inv(.7, 1.05, lt))), '#221c22', '#8fd8ff', 54);
  drawBarrel(ctx, 105, 1235, 1.2); drawCrate(ctx, 965, 1235, 180, 150, 0, 'TEA');
  drawStick(ctx, C(YOU, { x: 360, y: 1235, s: 610, t,
    face: { eyes: 'normal', look: [.6, -.7], mouth: 'smile', browAng: .2 },
    arms: { L: [.35, -.15], R: { ik: [.38, -.92], bend: -1 } }, armLen: 1.25 }));
  drawStick(ctx, C(CAPTAIN, { x: 760, y: 1245, s: 650, t, headTilt: -.06,
    face: { eyes: 'wide', look: [-.7, -.6], mouth: 'o', browUp: 1 }, arms: POSE.hips.arms }));
  windArrow(ctx, 610, 545, 280, 0, '#1b6fa8', 18);
  windArrow(ctx, 565, 665, 220, 0, '#e8a812', 16);
} });
SHOTS.push({ start: T[5], end: T[6], tr: 'whip', draw(ctx, lt, t) {
  seaBG(ctx, t, lt);
  const fill = -.35 + easeOut(clamp(inv(.5, 1.9, lt))) * 1.35;
  drawMast(ctx, 560, -160, 1120, 54);
  bigSail(ctx, 600, 560, 600, 620, fill, t, .15);
  for (let i = 0; i < 3; i++) {
    const p = (t * .8 + i / 3) % 1;
    ctx.save(); ctx.globalAlpha = Math.sin(p * Math.PI);
    windArrow(ctx, lerp(90, 330, p), 400 + i * 170, 200, 0, i === 1 ? '#e8a812' : '#1b6fa8', 18);
    ctx.restore();
  }
  plaque(ctx, 540, 270, 'IT PUSHES!', backOut(clamp(inv(.9, 1.25, lt))), '#d42a2a', '#ffffff', 62);
  drawStick(ctx, C(YOU, { x: 205, y: 1235, s: 565, t,
    face: { eyes: 'normal', look: [.85, -.55], mouth: 'smile' },
    arms: { L: [.35, -.15], R: { ik: [.38, -.85], bend: -1 } }, armLen: 1.2 }));
  drawStick(ctx, C(CAPTAIN, { x: 905, y: 1235, s: 575, t,
    face: { eyes: 'wide', look: [-.85, -.55], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
} });
SHOTS.push({ start: T[6], end: T[7], tr: 'whip', draw(ctx, lt, t) {
  seaBG(ctx, t, lt);
  windStreaks(ctx, t, 300, 3);
  shipSide(ctx, 560, 870, .98, t, { belly: 1, heel: .055, wake: true });
  plaque(ctx, 540, 300, 'THE SHIP MOVES!', backOut(clamp(inv(.4, .75, lt))), '#221c22', '#ffe14d', 56);
  drawStick(ctx, C(CAPTAIN, { x: 200, y: 1235, s: 570, t, bob: -Math.abs(Math.sin(t * 6.5)) * .025,
    face: { eyes: 'happy', look: [.8, -.5], mouth: 'grin' }, arms: POSE.handsUp.arms }));
  drawStick(ctx, C(PATCH, { x: 895, y: 1235, s: 555, t, patch: { pos: -1, lift: 0 }, bob: -Math.abs(Math.sin(t * 6.5 + 1)) * .025,
    face: { eyes: 'happy', look: [-.8, -.5], mouth: 'grin' }, arms: POSE.handsUp.arms }));
} });
SHOTS.push({ start: T[7], end: T[8], tr: 'whip', draw(ctx, lt, t) {
  seaBG(ctx, t, lt);
  ctx.save(); ctx.translate(590, 570); ctx.rotate(-.3);
  bigSail(ctx, 0, 0, 540, 560, .85, t, .1);
  ctx.restore();
  for (let i = 0; i < 3; i++) {
    const p = (t * .55 + i / 3) % 1;
    const ax = lerp(70, 980, p), ay = 380 + i * 185 - Math.sin(p * Math.PI) * 120;
    ctx.save(); ctx.globalAlpha = Math.sin(p * Math.PI);
    windArrow(ctx, ax, ay, 190, -Math.cos(p * Math.PI) * .45, i === 1 ? '#e8a812' : '#1b6fa8', 17);
    ctx.restore();
  }
  plaque(ctx, 540, 275, 'LIKE A WING', backOut(clamp(inv(1.1, 1.45, lt))), '#221c22', '#8fd8ff', 62);
  drawStick(ctx, C(YOU, { x: 215, y: 1235, s: 580, t,
    face: { eyes: 'normal', look: [.8, -.65], mouth: 'smile' },
    arms: { L: [.35, -.15], R: { ik: [.38, -.9], bend: -1 } }, armLen: 1.25 }));
  drawStick(ctx, C(CAPTAIN, { x: 900, y: 1235, s: 570, t, headTilt: .06,
    face: { eyes: 'wide', look: [-.8, -.65], mouth: 'o', browUp: 1 }, arms: POSE.hips.arms }));
} });
SHOTS.push({ start: T[8], end: T[9], tr: 'whip', draw(ctx, lt, t) {
  seaBG(ctx, t, lt);
  for (let i = 0; i < 3; i++) {
    const p = (t * .7 + i / 3) % 1;
    ctx.save(); ctx.globalAlpha = Math.sin(p * Math.PI);
    windArrow(ctx, lerp(1010, 720, p), lerp(250, 470, p) + i * 90, 210, Math.PI * .82, '#1b6fa8', 18);
    ctx.restore();
  }
  text(ctx, 'WIND', 905, 215, 52, '#ffffff', INK, 12);
  shipSide(ctx, 500, 890, .95, t, { belly: .9, heel: .06, wake: true });
  const fk = backOut(clamp(inv(.7, 1.05, lt)));
  if (fk > 0) { ctx.save(); ctx.translate(790, 700); ctx.scale(fk, fk);
    windArrow(ctx, 0, 0, 300, -.28, '#35d07f', 26);
    text(ctx, 'FORWARD!', 0, -95, 58, '#ffffff', INK, 13); ctx.restore(); }
  plaque(ctx, 360, 300, 'PULLS UPWIND', backOut(clamp(inv(.3, .65, lt))), '#221c22', '#ffe14d', 56);
  drawStick(ctx, C(CAPTAIN, { x: 195, y: 1235, s: 560, t,
    face: { eyes: 'wide', look: [.85, -.5], mouth: 'grin', browUp: 1 }, arms: POSE.handsUp.arms }));
  drawStick(ctx, C(YOU, { x: 905, y: 1185, s: 470, t,
    face: { eyes: 'normal', look: [-.8, -.5], mouth: 'smile' }, arms: POSE.idle.arms }));
} });
SHOTS.push({ start: T[9], end: T[10], tr: 'whip', draw(ctx, lt, t) {
  seaBG(ctx, t, lt, { skyTop: '#5b7fa6', skyBot: '#c9d8e8' });
  for (let i = 0; i < 3; i++) {
    const p = (t * .9 + i / 3) % 1;
    ctx.save(); ctx.globalAlpha = Math.sin(p * Math.PI);
    windArrow(ctx, lerp(1030, 760, p), 360 + i * 160, 220, Math.PI, '#1b6fa8', 18);
    ctx.restore();
  }
  shipSide(ctx, 470, 890, .95, t, { belly: -.4, flap: 1.8 });
  const xk = backOut(clamp(inv(.8, 1.15, lt)));
  if (xk > 0) { ctx.save(); ctx.translate(760, 640); ctx.scale(xk, xk);
    circle(ctx, 0, 0, 86); fillStroke(ctx, '#d42a2a', 9);
    line(ctx, -42, -42, 42, 42, 24, '#ffffff'); line(ctx, 42, -42, -42, 42, 24, '#ffffff');
    ctx.restore(); }
  plaque(ctx, 470, 285, 'NOT STRAIGHT IN!', backOut(clamp(inv(.3, .65, lt))), '#d42a2a', '#ffffff', 56);
  text(ctx, 'flap flap flap', 470, 1085, 48, '#ffffff', INK, 12);
  drawStick(ctx, C(CAPTAIN, { x: 200, y: 1235, s: 565, t, headTilt: Math.sin(t * 6) * .07,
    face: { eyes: 'normal', look: [.8, -.5], mouth: 'flat', browAng: -.3 }, arms: POSE.hips.arms }));
  drawStick(ctx, C(PATCH, { x: 900, y: 1235, s: 550, t, patch: { pos: -1, lift: 0 },
    face: { eyes: 'normal', look: [-.8, -.5], mouth: 'smirk' },
    arms: { L: [1.55, -.55], R: [1.55, -.55] } }));
} });
SHOTS.push({ start: T[10], end: T[11], tr: 'whip', draw(ctx, lt, t) {
  seaBG(ctx, t, lt);
  for (let i = 0; i < 3; i++) windArrow(ctx, 300 + i * 240, 300, 190, Math.PI / 2, '#1b6fa8', 17);
  text(ctx, 'WIND', 540, 195, 54, '#ffffff', INK, 12);
  const pts = [[300, 950], [760, 790], [320, 625], [740, 455]];
  const prog = easeOut(clamp(inv(.2, 2.2, lt)));
  ctx.save(); ctx.lineCap = 'round'; ctx.setLineDash([26, 22]);
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
  const totalSeg = pts.length - 1, upto = prog * totalSeg;
  for (let i = 0; i < totalSeg; i++) {
    const f = clamp(upto - i);
    if (f <= 0) break;
    ctx.lineTo(lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f));
  }
  ctx.lineWidth = 16; ctx.strokeStyle = '#ffe14d'; ctx.stroke(); ctx.setLineDash([]);
  ctx.restore();
  pts.forEach(([px, py], i) => {
    if (prog * totalSeg < i - .05 && i > 0) return;
    ctx.save(); ctx.translate(px, py); ctx.rotate(i % 2 ? -.65 : .65);
    path(ctx, [[0, -58], [34, 42], [-34, 42]]); fillStroke(ctx, '#9a5428', 7);
    path(ctx, [[0, -48], [26, 30], [0, 30]]); fillStroke(ctx, '#f6ecd8', 5);
    ctx.restore();
  });
  plaque(ctx, 540, 1045, 'TACKING = ZIGZAG', backOut(clamp(inv(1.2, 1.55, lt))), '#221c22', '#ffe14d', 54);
  drawStick(ctx, C(YOU, { x: 170, y: 1235, s: 520, t,
    face: { eyes: 'normal', look: [.8, -.6], mouth: 'smile' },
    arms: { L: [.35, -.15], R: { ik: [.38, -.88], bend: -1 } }, armLen: 1.2 }));
  drawStick(ctx, C(CAPTAIN, { x: 905, y: 1235, s: 545, t,
    face: { eyes: 'happy', look: [-.8, -.6], mouth: 'grin' }, arms: POSE.handsUp.arms }));
} });
SHOTS.push({ start: T[11], end: T[12], tr: 'whip', draw(ctx, lt, t) {
  deck(ctx, t, lt, { farShip: [920, .46] });
  sailChalk5(ctx, 530, 615, 600, 540, clamp(inv(.45, 1.5, lt)));
  drawBarrel(ctx, 105, 1235, 1.2); drawCrate(ctx, 965, 1235, 180, 150, 0, 'TEA');
  drawStick(ctx, C(SAILOR, { x: 862, y: 1235, s: 585, t,
    face: { eyes: 'normal', look: [-.7, -.75], mouth: 'smile' },
    arms: { L: { ik: [-.3, -.95], bend: 1 }, R: [.35, -.15] }, armLen: 1.25 }));
  line(ctx, 655, 685, 705, 650, 13, '#ffffff');
  drawStick(ctx, C(CAPTAIN, { x: 258, y: 1235, s: 610, t, headTilt: -.05,
    face: { eyes: 'happy', look: [.8, -.6], mouth: 'grin' }, arms: POSE.hips.arms }));
  drawStick(ctx, C(YOU, { x: 470, y: 1235, s: 545, t,
    face: { eyes: 'happy', look: [.4, -.7], mouth: 'grin' }, arms: POSE.handsUp.arms }));
} });
SHOTS.push({ start: T[12], end: T[13], tr: 'whip', draw(ctx, lt, t) {
  deck(ctx, t, lt, { skyTop: '#ff9a5c', skyBot: '#ffe9c4', sun: [180, 300, 80], sunPow: .95 });
  sailChalk5(ctx, 295, 560, 370, 360, 1);
  deepWater(ctx, 1040, t, 540);
  rrect(ctx, 560, 905, 560, 42, 14); fillStroke(ctx, '#c47a3d', 8);
  for (let i = 0; i < 4; i++) { rrect(ctx, 600 + i * 140, 940, 30, 120, 8); fillStroke(ctx, '#9a5428', 7); }
  const leanK = easeOut(clamp(inv(.6, 1.4, lt)));
  drawStick(ctx, C(CAPTAIN, { x: 640, y: 1235, s: 660, t, lean: .05 + leanK * .16, headTilt: leanK * .22,
    face: { eyes: 'normal', look: [.55, .75], mouth: 'smirk', browAng: .25 },
    arms: { L: [.35, -.15], R: { ik: [.4, -.55], bend: -1 } }, armLen: 1.2 }));
  drawStick(ctx, C(YOU, { x: 240, y: 1235, s: 550, t,
    face: { eyes: 'wide', look: [.85, -.3], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  stampText(ctx, 565, 275, 'GOOD LESSON', '#146c2e', 60, -.08, backOut(clamp(inv(.35, .7, lt))));
} });
SHOTS.push({ start: T[13], end: T[14], tr: 'cut', draw(ctx, lt, t) {
  seaBG(ctx, t, lt, { skyTop: '#3a4a7a', skyBot: '#ff9a5c', sun: [540, 700, 105] });
  deepWater(ctx, 950, t);
  path(ctx, [[-120, 1130], [700, 1130], [640, 1500], [-120, 1500]]); fillStroke(ctx, '#8a5a33', 9);
  rrect(ctx, -60, 1085, 780, 44, 14); fillStroke(ctx, '#c47a3d', 8);
  for (let i = 0; i < 4; i++) { rrect(ctx, 40 + i * 175, 1120, 32, 130, 8); fillStroke(ctx, '#9a5428', 7); }
  sailChalk5(ctx, 855, 520, 340, 330, 1);
  drawStick(ctx, C(CAPTAIN, { x: 400, y: 1235, s: 670, t, lean: .2, headTilt: .24,
    face: { eyes: 'normal', look: [.5, .8], mouth: 'smirk', browAng: .25 },
    arms: { L: [.35, -.15], R: { ik: [.42, -.5], bend: -1 } }, armLen: 1.2 }));
  drawStick(ctx, C(YOU, { x: 150, y: 1185, s: 470, t,
    face: { eyes: 'wide', look: [.85, -.2], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  drawStick(ctx, C(PATCH, { x: 930, y: 1185, s: 440, t, patch: { pos: -1, lift: 0 },
    face: { eyes: 'wide', look: [-.7, .3], mouth: 'o', browUp: 1 }, arms: POSE.handsUp.arms }));
  bubble(ctx, 375, 360, 640, 195, ['WHY IS THE', 'DEEP DARK?'], 400, 610, backOut(clamp(inv(.3, .65, lt))), 62);
  const pk = backOut(clamp(inv(1.55, 1.9, lt)));
  stampText(ctx, 800, 200, 'PART 6', '#d42a2a', 72, -.08, pk);
  if (pk > .5) text(ctx, 'TOMORROW', 800, 300, 46, '#ffffff', INK, 13);
} });
