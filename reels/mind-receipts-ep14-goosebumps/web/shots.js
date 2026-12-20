// EP14 Goosebumps are ancient tech (Body Receipts) — cozy movie-night set. Body amber #ffb03a.
window.KEYWORDS = new Set(['goosebumps','ancient','tech','prickles','hairs','arrector','pili','cat','bigger','2011','filmed','forearms','24%','11%','shiver','likely','wiring','feelings','receipt']);
window.KW_COLOR = '#ffb03a';
const SHOTS = [];
const G = 1120, AMBER = '#ffb03a';
const push = (ctx, lt, dur, amt = .05) => { const k = 1 + amt * easeOut(clamp(lt / dur)); ctx.translate(540, 860); ctx.scale(k, k); ctx.translate(-540, -860); };
const drift = (ctx, t, a = 6) => ctx.translate(Math.sin(t * .9) * a, Math.cos(t * .7) * a * .6);
function popcorn(ctx, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  [[-42, -52], [-14, -66], [16, -64], [44, -50], [0, -48]].forEach(([px, py]) => {
    circle(ctx, px, py, 24); fillStroke(ctx, '#fff6dd', 5, NAVY);
    circle(ctx, px - 6, py - 6, 7); ctx.fillStyle = '#f0b429'; ctx.fill();
  });
  ctx.beginPath(); ctx.moveTo(-68, -38); ctx.lineTo(68, -38); ctx.lineTo(48, 42); ctx.lineTo(-48, 42); ctx.closePath();
  fillStroke(ctx, '#fff8ea', 6, NAVY);
  ctx.save(); ctx.clip(); ctx.fillStyle = CORAL;
  [-52, -18, 16].forEach(px => ctx.fillRect(px, -40, 20, 86)); ctx.restore();
  ctx.restore();
}
function sleepCat(ctx, x, y, t) {
  const br = Math.sin(t * 2) * 3;
  ellipse(ctx, x, y + br * .3, 62, 30 + br); fillStroke(ctx, '#e8913a', 6, NAVY);
  circle(ctx, x - 52, y - 8 + br * .3, 27); fillStroke(ctx, '#e8913a', 6, NAVY);
  [[-72, -32], [-34, -34]].forEach(([ex, ey]) => {
    ctx.beginPath(); ctx.moveTo(x + ex, y + ey + 14); ctx.lineTo(x + ex + 9, y + ey - 8); ctx.lineTo(x + ex + 20, y + ey + 12); ctx.closePath();
    fillStroke(ctx, '#e8913a', 5, NAVY);
  });
  ctx.beginPath(); ctx.arc(x - 60, y - 8, 9, .3, Math.PI - .3); ctx.lineWidth = 4; ctx.strokeStyle = NAVY; ctx.stroke();
  ctx.beginPath(); ctx.arc(x - 42, y - 8, 9, .3, Math.PI - .3); ctx.stroke();
  text(ctx, 'z', x - 92, y - 52 + Math.sin(t * 2) * 6, 34, NAVY, '#fff', 6);
}
function movieRoom(ctx, t, dark = 0) {
  bgRoom(ctx, dark ? '#3a3358' : '#f7e3c2', dark ? '#5c4038' : '#e9c493');
  layer(ctx, Math.sin(t * .9) * -7, 0, () => {
    rrect(ctx, 790, 400, 210, 250, 16); fillStroke(ctx, '#23264d', 8, NAVY);
    line(ctx, 895, 400, 895, 650, 7, NAVY); line(ctx, 790, 525, 1000, 525, 7, NAVY);
    circle(ctx, 945, 462, 30); fillStroke(ctx, '#ffe9a8', 5, NAVY);
    circle(ctx, 932, 452, 26); ctx.fillStyle = '#23264d'; ctx.fill();
    [[825, 445], [855, 495], [825, 575], [950, 580]].forEach(([x, y], i) => sparkle(ctx, x, y, 13, .5 + .5 * Math.sin(t * 3 + i * 2)));
    picture(ctx, 75, 420, 150, 185, AMBER);
    ctx.beginPath(); ctx.moveTo(60, 360); ctx.quadraticCurveTo(540, 450, 1020, 360);
    ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(29,42,74,.55)'; ctx.stroke();
    for (let i = 0; i <= 10; i++) {
      const x = 60 + i * 96, y = 360 + Math.sin(i / 10 * Math.PI) * 62;
      circle(ctx, x, y + 14, 11); fillStroke(ctx, i % 2 ? AMBER : '#ffd98a', 4, NAVY);
    }
  });
  ctx.save(); ctx.globalAlpha = .22 + dark * .2;
  const lg = ctx.createRadialGradient(150, 700, 20, 150, 700, 300);
  lg.addColorStop(0, '#ffcf7a'); lg.addColorStop(1, 'rgba(255,207,122,0)');
  ctx.fillStyle = lg; ctx.fillRect(-160, 390, 620, 620); ctx.restore();
  line(ctx, 150, 760, 150, 1115, 12, NAVY);
  ctx.beginPath(); ctx.moveTo(95, 760); ctx.lineTo(205, 760); ctx.lineTo(178, 650); ctx.lineTo(122, 650); ctx.closePath();
  fillStroke(ctx, '#ffd98a', 7, NAVY);
  contactShadow(ctx, 540, 1135, 430);
  rrect(ctx, 180, 930, 720, 190, 42); fillStroke(ctx, TEAL, 8, NAVY);
  rrect(ctx, 150, 880, 110, 240, 38); fillStroke(ctx, '#0f7a84', 8, NAVY);
  rrect(ctx, 820, 880, 110, 240, 38); fillStroke(ctx, '#0f7a84', 8, NAVY);
  rrect(ctx, 300, 955, 210, 130, 30); fillStroke(ctx, '#17a2ad', 6, NAVY);
  rrect(ctx, 545, 955, 210, 130, 30); fillStroke(ctx, '#17a2ad', 6, NAVY);
  ctx.beginPath(); ctx.moveTo(640, 930); ctx.lineTo(790, 930); ctx.lineTo(770, 1060); ctx.quadraticCurveTo(715, 1095, 660, 1055); ctx.closePath();
  fillStroke(ctx, CORAL, 6, NAVY);
  line(ctx, 655, 985, 782, 985, 8, '#ffd98a'); line(ctx, 662, 1030, 775, 1030, 8, '#ffd98a');
  ellipse(ctx, 540, 1185, 420, 52); fillStroke(ctx, '#e88ca0', 6, NAVY);
  ellipse(ctx, 540, 1185, 300, 34); fillStroke(ctx, '#f4a7b9', 0);
  popcorn(ctx, 205, 1105, 1);
  sleepCat(ctx, 215, 868, t);
}
function giantArm(ctx, x, y, s, raise, t, bumps = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(-.16); ctx.scale(s, s);
  contactShadow(ctx, 0, 150, 330);
  const arm = () => { ctx.beginPath(); ctx.roundRect(-340, -95, 680, 190, [95, 95, 95, 95]); };
  arm(); fillStroke(ctx, '#c47b4a', 9, NAVY);
  ctx.save(); arm(); ctx.clip();
  ctx.fillStyle = 'rgba(120,60,0,.18)'; ctx.fillRect(-340, 30, 680, 70);
  ctx.fillStyle = 'rgba(255,220,180,.35)'; ctx.fillRect(-340, -95, 680, 42);
  ctx.restore();
  circle(ctx, 355, -8, 88); fillStroke(ctx, '#c47b4a', 9, NAVY);
  [-52, -18, 18, 50].forEach((fy, i) => {
    ctx.beginPath(); ctx.moveTo(415, fy); ctx.quadraticCurveTo(485, fy - 8, 500 - i * 9, fy + 16);
    ctx.lineWidth = 34; ctx.strokeStyle = '#c47b4a'; ctx.lineCap = 'round'; ctx.stroke();
  });
  const R = rng(14);
  for (let i = 0; i < 13; i++) {
    const hx = -300 + i * 52 + (R() - .5) * 14;
    const pop = clamp(raise * 1.4 - i * .045);
    const wig = Math.sin(t * 9 + i * 1.7) * 3 * pop;
    if (bumps) { ellipse(ctx, hx, -92, 26 * pop + 4, 17 * pop + 3); fillStroke(ctx, '#e0a06a', 4, NAVY); }
    const len = 88 + (i % 3) * 22;
    const ang = lerp(-1.25, -.12, easeOut(pop));
    const tx = hx + Math.sin(ang) * len + wig, ty = -95 - Math.cos(ang) * len;
    ctx.beginPath(); ctx.moveTo(hx, -92);
    ctx.quadraticCurveTo(hx + Math.sin(ang) * len * .55, -95 - Math.cos(ang) * len * .6, tx, ty);
    ctx.lineWidth = 9; ctx.strokeStyle = '#241a16'; ctx.lineCap = 'round'; ctx.stroke();
  }
  ctx.restore();
}
function musicNotes(ctx, t, pts, col = AMBER) {
  pts.forEach(([x, y, s], i) => {
    const yy = y + Math.sin(t * 3.4 + i * 1.9) * 16, k = backOut(clamp(.4 + .6 * Math.sin(t * 2.2 + i * 2.1)));
    ctx.save(); ctx.translate(x, yy); ctx.rotate(Math.sin(t * 2.6 + i) * .18); ctx.scale(Math.max(.2, k), Math.max(.2, k));
    ellipse(ctx, 0, 0, s * .42, s * .32, -.3); fillStroke(ctx, col, 5, NAVY);
    line(ctx, s * .36, -s * .08, s * .36, -s * 1.25, 8, NAVY);
    ctx.beginPath(); ctx.moveTo(s * .36, -s * 1.25); ctx.quadraticCurveTo(s * 1.05, -s * 1.05, s * .92, -s * .45);
    ctx.quadraticCurveTo(s * .62, -s * .8, s * .36, -s * .72); ctx.closePath(); fillStroke(ctx, col, 5, NAVY);
    ctx.restore();
  });
}
function crossOut(ctx, x, y, r, k) {
  if (k <= 0) return;
  circle(ctx, x, y, r); ctx.lineWidth = 15; ctx.strokeStyle = CORAL; ctx.stroke();
  const a = -.78, ex = Math.cos(a) * r * .92 * k, ey = Math.sin(a) * r * .92 * k;
  line(ctx, x - ex, y - ey, x + ex, y + ey, 15, CORAL);
}
function snowflake(ctx, x, y, r, t) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(t * .5);
  for (let i = 0; i < 6; i++) {
    const a = i * TAU / 6, ex = Math.cos(a) * r, ey = Math.sin(a) * r;
    line(ctx, 0, 0, ex, ey, 10, '#5db9e8');
    line(ctx, ex * .62, ey * .62, ex * .62 + Math.cos(a + .8) * r * .3, ey * .62 + Math.sin(a + .8) * r * .3, 8, '#5db9e8');
    line(ctx, ex * .62, ey * .62, ex * .62 + Math.cos(a - .8) * r * .3, ey * .62 + Math.sin(a - .8) * r * .3, 8, '#5db9e8');
  }
  ctx.restore();
}
function bigCat(ctx, x, y, s, fluff, t, face = 'smug') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  contactShadow(ctx, 0, 8, 190 + fluff * 90);
  const R = rng(7), puffR = 118 + fluff * 88;
  ctx.beginPath(); ctx.moveTo(120, -70);
  ctx.quadraticCurveTo(235 + fluff * 60, -120 - fluff * 70, 215 + fluff * 55, -265 - fluff * 60 + Math.sin(t * 4) * 12);
  ctx.lineWidth = 44 + fluff * 62; ctx.strokeStyle = '#e8913a'; ctx.lineCap = 'round'; ctx.stroke();
  ctx.beginPath();
  for (let i = 0; i <= 44; i++) {
    const a = i / 44 * TAU;
    const spike = 1 + fluff * .22 * (i % 2 ? 1 : -.35) + Math.sin(a * 3 + t * 2) * .02;
    const px = Math.cos(a) * puffR * 1.18 * spike, py = -150 + Math.sin(a) * puffR * .92 * spike;
    i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
  }
  ctx.closePath(); fillStroke(ctx, '#e8913a', 8, NAVY);
  ellipse(ctx, 0, -105, 72 + fluff * 40, 58 + fluff * 34); fillStroke(ctx, '#ffd9ae', 0);
  if (fluff > .25) for (let i = 0; i < 9; i++) {
    const a = R() * TAU, d = R() * puffR * .8;
    circle(ctx, Math.cos(a) * d * 1.1, -150 + Math.sin(a) * d * .8, 9 + R() * 8);
    ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.fill();
  }
  ctx.strokeStyle = 'rgba(160,80,20,.65)'; ctx.lineWidth = 11; ctx.lineCap = 'round';
  [-70, 0, 70].forEach(sx => { ctx.beginPath(); ctx.moveTo(sx - 26, -150 - puffR * .72); ctx.quadraticCurveTo(sx, -150 - puffR * .55, sx + 26, -150 - puffR * .72); ctx.stroke(); });
  const hy = -150 - puffR * .78;
  [[-62, -38], [62, -38]].forEach(([ex, ey]) => {
    ctx.beginPath(); ctx.moveTo(ex - 34, hy + ey + 30); ctx.lineTo(ex, hy + ey - 52 - fluff * 16); ctx.lineTo(ex + 36, hy + ey + 28); ctx.closePath();
    fillStroke(ctx, '#e8913a', 7, NAVY);
    ctx.beginPath(); ctx.moveTo(ex - 16, hy + ey + 18); ctx.lineTo(ex, hy + ey - 26); ctx.lineTo(ex + 17, hy + ey + 16); ctx.closePath();
    ctx.fillStyle = PINK; ctx.fill();
  });
  circle(ctx, 0, hy, 88 + fluff * 22); fillStroke(ctx, '#f09a44', 8, NAVY);
  const blink = blinkAt(t + .7);
  [-1, 1].forEach(side => {
    if (face === 'smug') { ctx.beginPath(); ctx.arc(side * 34, hy - 6, 17, Math.PI * 1.08, Math.PI * 1.92); ctx.lineWidth = 8; ctx.strokeStyle = NAVY; ctx.lineCap = 'round'; ctx.stroke(); }
    else {
      ellipse(ctx, side * 34, hy - 8, 19, 23 * (1 - blink * .9)); ctx.fillStyle = '#fff'; ctx.fill();
      ctx.lineWidth = 5; ctx.strokeStyle = NAVY; ctx.stroke();
      if (blink < .8) { ellipse(ctx, side * 34, hy - 8, 6, 15); ctx.fillStyle = NAVY; ctx.fill(); }
    }
    [-14, 2, 18].forEach(wy => line(ctx, side * 52, hy + 26 + wy * .5, side * (118 + fluff * 30), hy + 18 + wy, 5, NAVY));
  });
  ctx.beginPath(); ctx.moveTo(-11, hy + 20); ctx.lineTo(11, hy + 20); ctx.lineTo(0, hy + 34); ctx.closePath(); fillStroke(ctx, '#e86a7a', 4, NAVY);
  ctx.beginPath(); ctx.arc(-13, hy + 34, 14, .2, Math.PI * .85); ctx.lineWidth = 6; ctx.strokeStyle = NAVY; ctx.stroke();
  ctx.beginPath(); ctx.arc(13, hy + 34, 14, Math.PI * .15, Math.PI - .2); ctx.stroke();
  [-78, 78].forEach(px => { ellipse(ctx, px, -16, 44, 24); fillStroke(ctx, '#f09a44', 7, NAVY); });
  ctx.restore();
}
function bar(ctx, x, base, w, h, col, label, sub, k) {
  const hh = h * easeOut(clamp(k));
  rrect(ctx, x - w / 2, base - h, w, h, 18); fillStroke(ctx, '#e6ddcb', 7, NAVY);
  if (hh > 8) { rrect(ctx, x - w / 2, base - hh, w, hh, 18); fillStroke(ctx, col, 7, NAVY); }
  text(ctx, label, x, base - h - 62, 88, col === AMBER ? '#d97e06' : TEAL, '#fff', 11);
  text(ctx, sub, x, base + 52, 42, NAVY, '#fff', 7);
}
// 1 HOOK
SHOTS.push({ start: 0, end: 1.779, tr: 'whip', draw(ctx, lt, t) {
  movieRoom(ctx, t, .35); push(ctx, lt, 1.5, .07); drift(ctx, t, 3);
  drawMilo(ctx, { x: 300, y: G, s: 700, t, face: 'shocked', look: [.75, .35], hands: [[-.3, -.62], [.38, -.55]] });
  giantArm(ctx, 620, 905, .78, easeOut(clamp(inv(.15, 1.15, lt))), t);
  drawBill(ctx, { x: 895, y: G, s: 385, t, face: 'o', look: [-.7, .25], hands: [[-.38, -.85], [.38, -.85]] });
  hookBanner(ctx, ['GOOSEBUMPS ARE', 'ANCIENT TECH'], AMBER, lt);
}});
// 2 SONG HITS
SHOTS.push({ start: 1.779, end: 5.133, tr: 'whip', draw(ctx, lt, t) {
  movieRoom(ctx, t, .5); push(ctx, lt, 2.9, .05); drift(ctx, t, 4);
  rrect(ctx, 70, 470, 300, 210, 20); fillStroke(ctx, NAVY, 8, NAVY);
  rrect(ctx, 92, 492, 256, 166, 12); fillStroke(ctx, '#bfe9ff', 0);
  for (let i = 0; i < 5; i++) {
    const bh = 34 + Math.abs(Math.sin(t * 6 + i * 1.3)) * 78;
    rrect(ctx, 128 + i * 44, 575 - bh / 2, 26, bh, 10); fillStroke(ctx, i % 2 ? AMBER : TEAL, 0);
  }
  musicNotes(ctx, t, [[455, 520, 46], [620, 455, 56], [790, 535, 44]]);
  drawMilo(ctx, { x: 480, y: G, s: 710, t, face: lt < 1 ? 'smile' : 'shocked', look: [.55, .3], squash: Math.sin(t * 6) * .012, hands: [[-.3, -.5], [.42, -.62]] });
  giantArm(ctx, 700, 925, .62, easeOut(clamp(inv(.8, 2.2, lt))), t);
  drawBill(ctx, { x: 905, y: G, s: 390, t, face: 'happy', look: [-.65, -.3], bounce: -Math.abs(Math.sin(t * 6)) * .05, hands: [[-.38, -.88], [.38, -.88]] });
}});
// 3 NO COLD NO DANGER
SHOTS.push({ start: 5.133, end: 8.548, tr: 'whip', draw(ctx, lt, t) {
  movieRoom(ctx, t, .2); push(ctx, lt, 3.0, .05); drift(ctx, t, 4);
  circle(ctx, 265, 600, 118); fillStroke(ctx, '#eaf6ff', 8, NAVY);
  snowflake(ctx, 265, 600, 72, t);
  crossOut(ctx, 265, 600, 118, clamp(inv(.55, 1.0, lt)));
  text(ctx, 'NO COLD', 205, 445, 48, '#5db9e8', NAVY, 9);
  ctx.beginPath(); ctx.moveTo(815, 492); ctx.lineTo(935, 705); ctx.lineTo(695, 705); ctx.closePath();
  fillStroke(ctx, '#ffd23a', 8, NAVY);
  text(ctx, '!', 815, 638, 110, NAVY, null, 0);
  crossOut(ctx, 815, 615, 118, clamp(inv(1.35, 1.8, lt)));
  text(ctx, 'NO DANGER', 860, 445, 48, AMBER, NAVY, 9);
  drawMilo(ctx, { x: 420, y: G, s: 700, t, face: 'confused', look: [Math.sin(t * 3.4) * .8, -.35], hands: [[-.4, -.78], [.4, -.78]] });
  giantArm(ctx, 640, 945, .58, easeOut(clamp(inv(2.0, 2.9, lt))), t);
  drawBill(ctx, { x: 905, y: G, s: 385, t, face: 'half', look: [-.6, -.2] });
}});
// 4 OLD WIRING interrupt
SHOTS.push({ start: 8.548, end: 10.99, tr: 'cut', draw(ctx, lt, t) {
  const slam = backOut(clamp(lt / .45));
  movieRoom(ctx, t, clamp(lt / .4)); push(ctx, lt, 2.4, .06);
  if (lt < .5) burst(ctx, 540, 720, 300 * (1 - lt), 12, AMBER, 4);
  giantArm(ctx, 540, 800, .72 + .38 * slam, 1, t);
  ctx.save(); ctx.globalAlpha = .55 + .45 * Math.sin(t * 7);
  ctx.lineWidth = 9; ctx.strokeStyle = AMBER; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  [[[190, 845], [360, 845], [420, 775], [610, 775], [670, 845], [880, 845]],
   [[250, 900], [470, 900], [530, 835], [760, 835]]].forEach(pts => {
    ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
  });
  [[190, 845], [610, 775], [880, 845], [530, 835]].forEach(([x, y]) => { circle(ctx, x, y, 15); fillStroke(ctx, '#ffe9a8', 5, NAVY); });
  ctx.restore();
  text(ctx, 'OLD WIRING', 540, 470, 76, AMBER, NAVY, 11);
  drawMilo(ctx, { x: 265, y: G, s: 620, t, face: 'shocked', look: [.6, -.2], hands: [[-.36, -.8], [.36, -.8]] });
  drawBill(ctx, { x: 845, y: G, s: 400, t, face: 'shocked', look: [-.6, -.35], hands: [[-.4, -.9], [.4, -.9]] });
}});
// 5 ARRECTOR PILI cross-section
SHOTS.push({ start: 10.99, end: 13.567, tr: 'whip', draw(ctx, lt, t) {
  bgRoom(ctx, '#fdf3df', '#f3d9ae'); push(ctx, lt, 2.4, .05); drift(ctx, t, 3);
  const k = easeOut(clamp(inv(.35, 1.7, lt)));
  rrect(ctx, 110, 560, 700, 500, 30); fillStroke(ctx, '#f2c49b', 9, NAVY);
  rrect(ctx, 110, 560, 700, 92, 30); fillStroke(ctx, SKIN, 0);
  line(ctx, 110, 652, 810, 652, 7, NAVY);
  ctx.save(); ctx.globalAlpha = .25; ctx.fillStyle = '#c96f4a';
  for (let i = 0; i < 7; i++) { circle(ctx, 180 + i * 95, 900 + (i % 2) * 70, 26); ctx.fill(); }
  ctx.restore();
  const fx = 470, fy = 880, ang = lerp(-.95, -.08, k);
  ellipse(ctx, fx, fy, 52, 78, ang); fillStroke(ctx, '#8a5a33', 7, NAVY);
  const tx = fx + Math.sin(ang) * 430, ty = fy - Math.cos(ang) * 430;
  ctx.beginPath(); ctx.moveTo(fx, fy);
  ctx.quadraticCurveTo(fx + Math.sin(ang) * 230, fy - Math.cos(ang) * 230, tx, ty);
  ctx.lineWidth = 17; ctx.strokeStyle = '#241a16'; ctx.lineCap = 'round'; ctx.stroke();
  ellipse(ctx, fx + Math.sin(ang) * 315, 578, 62 * k + 8, 24 * k + 5); fillStroke(ctx, '#e0a06a', 6, NAVY);
  const mx1 = fx - 205, my1 = 640, mx2 = fx - 38, my2 = fy - 60;
  ctx.beginPath(); ctx.moveTo(mx1, my1);
  ctx.quadraticCurveTo((mx1 + mx2) / 2 - 26 * k, (my1 + my2) / 2, mx2, my2);
  ctx.lineWidth = 34 + 30 * k; ctx.strokeStyle = CORAL; ctx.lineCap = 'round'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(mx1, my1);
  ctx.quadraticCurveTo((mx1 + mx2) / 2 - 26 * k, (my1 + my2) / 2, mx2, my2);
  ctx.lineWidth = 12; ctx.strokeStyle = '#ffb3a3'; ctx.stroke();
  if (k > .15 && k < .98) {
    line(ctx, 300, 700, 368, 762, 11, NAVY);
    ctx.beginPath(); ctx.moveTo(368, 762); ctx.lineTo(330, 758); ctx.lineTo(352, 726); ctx.closePath(); fillStroke(ctx, NAVY, 0);
  }
  text(ctx, 'ARRECTOR PILI', 460, 462, 62, '#d97e06', '#fff', 10);
  text(ctx, 'TINY MUSCLE', 285, 1005, 42, CORAL, '#fff', 8);
  drawBill(ctx, { x: 905, y: G, s: 405, t, face: 'smug', look: [-.75, -.15], hands: [[-.44, -.72], [.3, -.5]] });
  sparkles(ctx, t, [[760, 470, 26], [170, 470, 22]]);
}});
// 6 CAT GAG
SHOTS.push({ start: 13.567, end: 16.133, tr: 'whip', draw(ctx, lt, t) {
  movieRoom(ctx, t, .15); push(ctx, lt, 3.4, .045); drift(ctx, t, 4);
  const fluff = easeOut(clamp(inv(.9, 2.1, lt)));
  if (fluff > .05 && fluff < .6) burst(ctx, 560, 720, 240, 11, AMBER, 6);
  bigCat(ctx, 560, G, .92 + fluff * .34, fluff, t, fluff > .6 ? 'smug' : 'wide');
  if (fluff > .55) {
    text(ctx, 'TRAPS AIR', 275, 445, 54, TEAL, '#fff', 9);
    text(ctx, 'LOOKS BIGGER', 790, 445, 54, '#d97e06', '#fff', 9);
  }
  drawMilo(ctx, { x: 215, y: G, s: 600, t, face: fluff > .5 ? 'shocked' : 'smile', look: [.75, -.45], hands: [[-.34, -.8], [.34, -.8]] });
  drawBill(ctx, { x: 915, y: G, s: 375, t, face: 'o', look: [-.7, -.5], hands: [[-.38, -.86], [.38, -.86]] });
}});
// 7 ON YOU tiny
SHOTS.push({ start: 16.133, end: 18.879, tr: 'whip', draw(ctx, lt, t) {
  movieRoom(ctx, t, .2); push(ctx, lt, 3.1, .05); drift(ctx, t, 4);
  drawMilo(ctx, { x: 355, y: G, s: 710, t, face: 'thinking', look: [.7, .3], hands: [[-.28, -.48], [.44, -.6]] });
  giantArm(ctx, 660, 930, .6, .32 + .1 * Math.sin(t * 5), t);
  const mx = 700 + Math.sin(t * 1.8) * 22, my = 760 + Math.cos(t * 2.3) * 14;
  line(ctx, mx + 78, my + 82, mx + 168, my + 190, 30, '#8a5a33');
  circle(ctx, mx, my, 112); ctx.fillStyle = 'rgba(190,230,255,.35)'; ctx.fill();
  ctx.lineWidth = 17; ctx.strokeStyle = NAVY; ctx.stroke();
  ctx.beginPath(); ctx.arc(mx - 34, my - 40, 62, Math.PI * .9, Math.PI * 1.45);
  ctx.lineWidth = 12; ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineCap = 'round'; ctx.stroke();
  text(ctx, "THAT'S IT?", 700, 545, 56, NAVY, '#fff', 9);
  drawBill(ctx, { x: 905, y: G, s: 385, t, face: 'half', look: [-.65, -.1], hands: [[-.42, -.62], [.42, -.62]] });
}});
// 8 RESEARCHERS FILMED
SHOTS.push({ start: 18.879, end: 24.202, tr: 'whip', draw(ctx, lt, t) {
  bgRoom(ctx, '#e8f4fe', '#f3d9ae'); push(ctx, lt, 4.0, .045); drift(ctx, t, 4);
  rrect(ctx, 80, 420, 360, 240, 18); fillStroke(ctx, NAVY, 8, NAVY);
  rrect(ctx, 100, 440, 320, 200, 10); fillStroke(ctx, '#2e2a4a', 0);
  circle(ctx, 205, 520, 34); fillStroke(ctx, '#ffe9a8', 5, NAVY);
  ctx.beginPath(); ctx.moveTo(100, 640); ctx.lineTo(230, 520); ctx.lineTo(320, 600); ctx.lineTo(390, 545); ctx.lineTo(420, 640); ctx.closePath();
  ctx.fillStyle = TEAL; ctx.fill();
  text(ctx, 'FILM AUDIO', 365, 712, 42, NAVY, '#fff', 8);
  rrect(ctx, 700, 450, 150, 210, 18); fillStroke(ctx, NAVY, 8, NAVY);
  circle(ctx, 775, 600, 42); fillStroke(ctx, AMBER, 6, NAVY);
  circle(ctx, 775, 505, 24); fillStroke(ctx, '#ffd98a', 5, NAVY);
  musicNotes(ctx, t, [[915, 500, 42], [955, 610, 34]]);
  text(ctx, 'MUSIC', 775, 408, 44, NAVY, '#fff', 8);
  giantArm(ctx, 600, 950, .66, .55 + .4 * Math.sin(clamp(lt / 4) * Math.PI), t);
  const cx = 255, cy = 880;
  line(ctx, cx, cy + 55, cx - 85, G, 15, NAVY); line(ctx, cx, cy + 55, cx + 85, G, 15, NAVY); line(ctx, cx, cy + 55, cx, G, 15, NAVY);
  rrect(ctx, cx - 95, cy - 62, 190, 118, 20); fillStroke(ctx, '#3a3f5c', 8, NAVY);
  ctx.beginPath(); ctx.moveTo(cx + 95, cy - 38); ctx.lineTo(cx + 165, cy - 58); ctx.lineTo(cx + 165, cy + 34); ctx.lineTo(cx + 95, cy + 16); ctx.closePath();
  fillStroke(ctx, NAVY, 7, NAVY);
  circle(ctx, cx - 20, cy - 4, 34); fillStroke(ctx, '#8fd8ff', 7, NAVY);
  if (Math.sin(t * 6) > 0) { circle(ctx, cx + 58, cy - 40, 13); fillStroke(ctx, CORAL, 4, NAVY); }
  text(ctx, 'REC', cx + 58, cy - 78, 34, CORAL, '#fff', 7);
  drawBill(ctx, { x: 920, y: G, s: 380, t, face: 'smug', look: [-.6, -.4], hands: [[-.4, -.86], [.34, -.6]] });
  ctx.save(); ctx.translate(800, 760); ctx.rotate(-.08 + Math.sin(t * 3) * .02);
  rrect(ctx, -105, -62, 210, 124, 14); fillStroke(ctx, '#23264d', 7, NAVY);
  for (let i = 0; i < 5; i++) { ctx.save(); ctx.translate(-105 + i * 42, -62); ctx.rotate(.5); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 20, 34); ctx.restore(); }
  text(ctx, '2011', 0, 26, 58, '#fff', null, 0);
  ctx.restore();
  drawMilo(ctx, { x: 130, y: G, s: 520, t, face: 'smile', look: [.7, -.3] });
}});
// 9 24% FILM
SHOTS.push({ start: 24.202, end: 27.877, tr: 'whip', draw(ctx, lt, t) {
  movieRoom(ctx, t, .3); push(ctx, lt, 3.4, .05); drift(ctx, t, 4);
  bar(ctx, 565, 1010, 190, 470, AMBER, '24%', 'FILM TRIALS', inv(.5, 1.9, lt));
  rrect(ctx, 765, 480, 110, 280, 14); fillStroke(ctx, NAVY, 7, NAVY);
  for (let i = 0; i < 4; i++) { rrect(ctx, 785, 500 + i * 66, 70, 48, 8); fillStroke(ctx, i % 2 ? '#bfe9ff' : AMBER, 0); }
  giantArm(ctx, 330, 985, .5, easeOut(clamp(inv(.6, 2.0, lt))), t);
  drawMilo(ctx, { x: 265, y: G, s: 640, t, face: 'shocked', look: [.75, -.5], hands: [[-.3, -.55], [.4, -.85]] });
  drawBill(ctx, { x: 885, y: G, s: 395, t, face: 'smug', look: [-.65, -.55], hands: [[-.38, -.86], [.38, -.86]] });
  sparkles(ctx, t, [[565, 420, 28], [760, 560, 22]]);
}});
// 10 11% MUSIC stamp
SHOTS.push({ start: 27.877, end: 30.349, tr: 'whip', draw(ctx, lt, t) {
  movieRoom(ctx, t, .3); push(ctx, lt, 1.8, .06); drift(ctx, t, 3);
  bar(ctx, 400, 1010, 175, 470, AMBER, '24%', 'FILM', 1);
  bar(ctx, 665, 1010, 175, 215, TEAL, '11%', 'MUSIC', inv(.15, .95, lt));
  musicNotes(ctx, t, [[665, 520, 44]]);
  stampBeat(ctx, 885, 690, clamp(inv(.75, 1.7, lt)), AMBER, .72);
  drawMilo(ctx, { x: 215, y: G, s: 640, t, face: 'thinking', look: [.8, -.45], hands: [[-.28, -.5], [.38, -.82]] });
  drawBill(ctx, { x: 900, y: G, s: 390, t, face: 'smug', look: [-.55, -.6], squash: lt > 1.05 && lt < 1.35 ? -.07 : 0, hands: [[-.3, -.55], [.42, -.94]] });
}});
// 11 TWIST silence before
SHOTS.push({ start: 30.349, end: 35.179, tr: 'whip', draw(ctx, lt, t) {
  movieRoom(ctx, t, .55); push(ctx, lt, 3.7, .05); drift(ctx, t, 3);
  for (let i = 0; i < 3; i++) {
    const k = (lt * .55 + i / 3) % 1;
    ctx.save(); ctx.globalAlpha = (1 - k) * .5;
    ellipse(ctx, 450, 800, 190 + k * 260, 130 + k * 180);
    ctx.lineWidth = 9; ctx.strokeStyle = AMBER; ctx.stroke(); ctx.restore();
  }
  musicNotes(ctx, t, [[300, 520, 42], [620, 465, 50]], '#f4a7b9');
  const hx = 770, hy = 540 + Math.sin(t * 3) * 14;
  ctx.save(); ctx.translate(hx, hy); ctx.scale(1 + Math.sin(t * 6) * .08, 1 + Math.sin(t * 6) * .08);
  ctx.beginPath(); ctx.moveTo(0, 52);
  ctx.bezierCurveTo(-78, -6, -52, -66, 0, -30);
  ctx.bezierCurveTo(52, -66, 78, -6, 0, 52); ctx.closePath();
  fillStroke(ctx, CORAL, 7, NAVY); ctx.restore();
  drawMilo(ctx, { x: 450, y: G, s: 720, t, face: 'delighted', look: [.4, -.45], squash: Math.sin(t * 11) * .014, hands: [[-.34, -.72], [.34, -.72]] });
  giantArm(ctx, 655, 945, .56, .85, t);
  drawBill(ctx, { x: 905, y: G, s: 390, t, face: 'happy', look: [-.6, -.4], hands: [[-.38, -.88], [.38, -.88]] });
  sparkles(ctx, t, [[250, 650, 24], [700, 660, 26]]);
}});
// 12 LOOP
SHOTS.push({ start: 35.179, end: 39.17, tr: 'whip', draw(ctx, lt, t) {
  movieRoom(ctx, t, .1); push(ctx, lt, 3.6, .06); drift(ctx, t, 3);
  if (lt > 2.1) confetti(ctx, lt - 2.1, 14);
  drawMilo(ctx, { x: 300, y: G, s: 700, t, face: lt > 1.2 ? 'delighted' : 'grin', look: [.55, -.25], thumb: lt > 1.2, hands: [[-.28, -.5], [.4, -.84]] });
  giantArm(ctx, 620, 905, .78, 1, t);
  const stampK = clamp(inv(2.2, 3.2, lt));
  drawBill(ctx, { x: 895, y: G, s: 385, t, face: 'happy', look: [-.6, -.4], squash: stampK > .4 && stampK < .75 ? -.07 : 0, hands: [[-.38, -.9], [.38, -.9]] });
  stampBeat(ctx, 640, 640, stampK, AMBER, .7);
}});
