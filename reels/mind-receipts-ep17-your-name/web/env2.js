// ---------- Mind Receipts: Milo + Bill stick rigs and props ----------
const NAVY = '#1d2a4a', MUSTARD = '#f0b429', TEAL = '#14919b', CORAL = '#f2604c', CREAM = '#fdf3df', SKIN = '#a86436', PINK = '#f4a7b9';
const blinkAt = t => { const p = t % 3.1; return p < .12 ? Math.sin(p / .12 * Math.PI) : 0; };

function bgRoom(ctx, wall = CREAM, floor = '#f3d9ae', horizon = 1120) {
  ctx.fillStyle = wall; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = floor; ctx.fillRect(0, horizon, W, H - horizon);
  line(ctx, 0, horizon, W, horizon, 7, NAVY);
  ctx.save(); ctx.globalAlpha = .16; ctx.strokeStyle = '#b98a4e'; ctx.lineWidth = 4;
  for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(i * 220 - 80, H); ctx.lineTo(i * 160 + 60, horizon); ctx.stroke(); }
  ctx.restore();
  // soft wall circles
  ctx.save(); ctx.globalAlpha = .18;
  circle(ctx, 120, 300, 90); ctx.fillStyle = TEAL; ctx.fill();
  circle(ctx, 980, 240, 70); ctx.fillStyle = CORAL; ctx.fill();
  circle(ctx, 920, 980, 55); ctx.fillStyle = MUSTARD; ctx.fill();
  ctx.restore();
}
function picture(ctx, x, y, w, h, col) {
  rrect(ctx, x, y, w, h, 8); fillStroke(ctx, '#fff8ea', 7, NAVY);
  circle(ctx, x + w * .68, y + h * .32, w * .14); ctx.fillStyle = MUSTARD; ctx.fill();
  ctx.beginPath(); ctx.moveTo(x + 8, y + h - 8); ctx.lineTo(x + w * .42, y + h * .45); ctx.lineTo(x + w * .68, y + h - 8); ctx.closePath(); ctx.fillStyle = col; ctx.fill();
}
function drawDoorway(ctx, x, y, w, h, open = 1, doorCol = '#e8b07d') {
  // y = floor line, doorway centered at x
  ctx.save();
  rrect(ctx, x - w / 2 - 26, y - h - 26, w + 52, h + 26, 14); fillStroke(ctx, '#fff8ea', 8, NAVY);
  ctx.fillStyle = '#ffe9c4'; ctx.fillRect(x - w / 2, y - h, w, h);
  // open door panel swung left
  const dw = w * (1 - open * .82);
  ctx.beginPath(); ctx.moveTo(x - w / 2, y - h); ctx.lineTo(x - w / 2 + dw, y - h + 26 * open); ctx.lineTo(x - w / 2 + dw, y - 18 * open); ctx.lineTo(x - w / 2, y); ctx.closePath();
  fillStroke(ctx, doorCol, 7, NAVY);
  circle(ctx, x - w / 2 + dw - 24, y - h * .48, 13); fillStroke(ctx, MUSTARD, 5, NAVY);
  ctx.restore();
}
function drawKey(ctx, x, y, s, rot = -.6, alpha = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha = alpha; ctx.scale(s, s);
  circle(ctx, -.32, 0, .26); ctx.lineWidth = .15; ctx.strokeStyle = NAVY; ctx.stroke();
  ctx.lineWidth = .09; ctx.strokeStyle = MUSTARD; ctx.stroke();
  line(ctx, -.08, 0, .62, 0, .17, NAVY); line(ctx, -.08, 0, .62, 0, .09, MUSTARD);
  line(ctx, .42, 0, .42, .24, .15, NAVY); line(ctx, .42, 0, .42, .24, .08, MUSTARD);
  line(ctx, .62, 0, .62, .3, .15, NAVY); line(ctx, .62, 0, .62, .3, .08, MUSTARD);
  ctx.restore();
}
function thoughtBubble(ctx, x, y, s, alpha = 1, keyAlpha = 1, frag = 0) {
  ctx.save(); ctx.globalAlpha = alpha;
  circle(ctx, x - s * .95, y + s * .78, s * .13); fillStroke(ctx, '#fff', 6, NAVY);
  circle(ctx, x - s * .68, y + s * .55, s * .19); fillStroke(ctx, '#fff', 6, NAVY);
  const blob = () => { ctx.beginPath(); for (let i = 0; i <= 60; i++) { const a = i / 60 * TAU; const r = s * (.86 + .07 * Math.sin(a * 7 + 1.2) + .03 * Math.sin(a * 11)); const px = x + Math.cos(a) * r * 1.18, py = y + Math.sin(a) * r * .82; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.closePath(); };
  blob(); fillStroke(ctx, '#fff', 7, NAVY);
  if (keyAlpha > 0) drawKey(ctx, x, y, s * .95, -.55, keyAlpha);
  if (frag > 0) { const R = rng(9); for (let i = 0; i < 14; i++) { const a = R() * TAU, d = frag * (60 + R() * 150); ctx.save(); ctx.translate(x + Math.cos(a) * d, y + Math.sin(a) * d * .7 - frag * 30); ctx.rotate(a + frag * 3); ctx.globalAlpha = alpha * (1 - frag); rrect(ctx, -13, -9, 26, 18, 4); fillStroke(ctx, [MUSTARD, TEAL, CORAL][i % 3], 4, NAVY); ctx.restore(); } }
  ctx.restore();
}
function spinner(ctx, x, y, r, t) {
  ctx.save(); ctx.translate(x, y);
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + t * 5; ctx.globalAlpha = .18 + .82 * (i / 8); line(ctx, Math.cos(a) * r * .55, Math.sin(a) * r * .55, Math.cos(a) * r, Math.sin(a) * r, 13, TEAL); }
  ctx.restore();
}
function drawMilo(ctx, o) {
  const s = o.s || 640, t = o.t || 0, flip = o.flip || 1;
  const walk = o.walk || 0; // phase, 0 = standing
  const bob = walk ? -Math.abs(Math.sin(walk)) * .022 : Math.sin(t * 2.2) * .006;
  ctx.save(); ctx.translate(o.x, o.y);
  ellipse(ctx, 0, 6, s * .21, s * .032); ctx.fillStyle = 'rgba(40,20,30,.2)'; ctx.fill();
  ctx.scale(s * flip, s); ctx.translate(0, bob); ctx.rotate(o.lean || 0);
  const sq = o.squash != null ? o.squash : Math.sin(t * 2.2) * .008; ctx.scale(1 + sq, 1 - sq);
  // legs (teal pants, white sneakers)
  const feet = o.feet || (walk ? [[Math.sin(walk) * .15, -Math.max(0, Math.cos(walk)) * .07], [Math.sin(walk + Math.PI) * .15, -Math.max(0, -Math.cos(walk)) * .07]] : [[-.11, 0], [.11, 0]]);
  feet.forEach(([fx, fy], i) => {
    const hip = [i ? .07 : -.07, -.38], knee = [(hip[0] + fx) / 2 + (walk ? .035 : .01), -.2 + fy * .4];
    ctx.beginPath(); ctx.moveTo(...hip); ctx.lineTo(...knee); ctx.lineTo(fx, fy - .015);
    ctx.lineWidth = .062; ctx.strokeStyle = TEAL; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(...hip); ctx.lineTo(...knee); ctx.lineTo(fx, fy - .015);
    ctx.lineWidth = .07; ctx.strokeStyle = 'rgba(29,42,74,.0)'; ctx.stroke();
    ellipse(ctx, fx + .035, fy - .012, .062, .026); fillStroke(ctx, '#fff', .012, NAVY);
  });
  // hood behind neck
  ellipse(ctx, 0, -.665, .145, .075); fillStroke(ctx, '#d99a16', .014, NAVY);
  // torso hoodie
  const torso = () => { ctx.beginPath(); ctx.roundRect(-.165, -.68, .33, .325, [.09, .09, .07, .07]); };
  torso(); fillStroke(ctx, MUSTARD, .015, NAVY);
  ctx.save(); torso(); ctx.clip(); ctx.fillStyle = 'rgba(120,60,0,.16)'; ctx.fillRect(.07, -.68, .1, .33); ctx.restore();
  // pocket + receipt
  ctx.beginPath(); ctx.moveTo(-.1, -.455); ctx.lineTo(.1, -.455); ctx.lineTo(.075, -.365); ctx.lineTo(-.075, -.365); ctx.closePath(); fillStroke(ctx, '#e8a91c', .012, NAVY);
  ctx.save(); ctx.translate(.085, -.45); ctx.rotate(.28 + Math.sin(t * 6) * .05);
  ctx.beginPath(); ctx.moveTo(-.032, .01); ctx.lineTo(.032, .01); ctx.lineTo(.032, -.085); ctx.lineTo(.016, -.07); ctx.lineTo(0, -.088); ctx.lineTo(-.016, -.07); ctx.lineTo(-.032, -.085); ctx.closePath();
  fillStroke(ctx, '#fff', .009, NAVY);
  ctx.strokeStyle = '#9aa3b2'; ctx.lineWidth = .008;
  [-.028, -.045, -.062].forEach(yy => { ctx.beginPath(); ctx.moveTo(-.02, yy); ctx.lineTo(.02, yy); ctx.stroke(); });
  ctx.restore();
  // hoodie strings
  line(ctx, -.035, -.655, -.04, -.575, .013, '#fff'); line(ctx, .035, -.655, .04, -.575, .013, '#fff');
  // arms (mustard sleeves, skin hands) — hands in unit coords
  const hands = o.hands || (walk ? [[Math.sin(walk + Math.PI) * .13 - .2, -.42], [Math.sin(walk) * .13 + .2, -.42]] : [[-.24, -.4], [.24, -.4]]);
  hands.forEach(([hx, hy], i) => {
    const sh = [i ? .15 : -.15, -.615], side = i ? 1 : -1;
    const el = [(sh[0] + hx) / 2 + side * .045, (sh[1] + hy) / 2 + .05];
    ctx.beginPath(); ctx.moveTo(...sh); ctx.lineTo(...el); ctx.lineTo(hx, hy);
    ctx.lineWidth = .058; ctx.strokeStyle = MUSTARD; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(...sh); ctx.lineTo(...el); ctx.lineTo(hx, hy);
    ctx.lineWidth = .066; ctx.strokeStyle = 'rgba(29,42,74,0)'; ctx.stroke();
    circle(ctx, hx, hy, .034); fillStroke(ctx, SKIN, .011, NAVY);
    if (o.thumb && i === 1) line(ctx, hx + .01, hy - .02, hx + .045, hy - .075, .026, SKIN);
  });
  // head
  const hy = -.83, hr = .165, tilt = o.headTilt || 0;
  ctx.save(); ctx.translate(0, hy); ctx.rotate(tilt);
  circle(ctx, 0, 0, hr); fillStroke(ctx, SKIN, .015, NAVY);
  // curly hair
  ctx.fillStyle = '#241a16';
  for (let i = 0; i < 9; i++) { const a = Math.PI * (1.08 + i * .105); circle(ctx, Math.cos(a) * hr * .88, Math.sin(a) * hr * .92 - .012, .042); ctx.fill(); }
  circle(ctx, -.1, -.125, .045); ctx.fill(); circle(ctx, .1, -.125, .045); ctx.fill(); circle(ctx, 0, -.155, .05); ctx.fill();
  // face
  const blink = o.blink != null ? o.blink : blinkAt(t), look = o.look || [0, 0], face = o.face || 'smile';
  [-1, 1].forEach(side => {
    const ex = side * .062, ey = .005;
    if (face === 'spiral') {
      ctx.beginPath(); for (let a = 0; a < 13; a += .35) { const r = .003 + a * .0034, px = ex + Math.cos(a + t * 7 * side) * r, py = ey + Math.sin(a + t * 7 * side) * r; a ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
      ctx.lineWidth = .01; ctx.strokeStyle = NAVY; ctx.stroke();
    } else if ((face === 'happy' || face === 'delighted')) {
      ctx.beginPath(); ctx.arc(ex, ey + .012, .03, Math.PI * 1.08, Math.PI * 1.92); ctx.lineWidth = .013; ctx.strokeStyle = NAVY; ctx.lineCap = 'round'; ctx.stroke();
    } else {
      ellipse(ctx, ex, ey, .03, .034 * (1 - blink * .9)); ctx.fillStyle = '#fff'; ctx.fill();
      if (blink < .8) { circle(ctx, ex + look[0] * .013, ey + look[1] * .013, .015); ctx.fillStyle = NAVY; ctx.fill(); circle(ctx, ex + look[0] * .013 - .005, ey - .006, .005); ctx.fillStyle = '#fff'; ctx.fill(); }
    }
    circle(ctx, ex, ey, .056); ctx.lineWidth = .013; ctx.strokeStyle = NAVY; ctx.stroke();
    if (face === 'tired' || face === 'smug') { ctx.fillStyle = SKIN; ctx.fillRect(ex - .056, ey - .056, .112, face === 'tired' ? .07 : .05); line(ctx, ex - .05, ey + (face === 'tired' ? .014 : -.006), ex + .05, ey + (face === 'tired' ? .014 : -.006), .011, NAVY); }
    if (face === 'shocked') { circle(ctx, ex, ey, .06); ctx.lineWidth = .012; ctx.strokeStyle = NAVY; ctx.stroke(); }
    // brow
    const ba = face === 'confused' ? side * -.35 : face === 'worried' ? side * .3 : face === 'shocked' ? side * -.15 : face === 'smug' ? side * .18 : 0;
    ctx.save(); ctx.translate(ex, -.075); ctx.rotate(ba);
    ctx.beginPath(); ctx.moveTo(-.032, .004); ctx.quadraticCurveTo(0, -.012, .032, .004); ctx.lineWidth = .014; ctx.strokeStyle = '#241a16'; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore();
  });
  line(ctx, -.006, .005, .006, .005, .012, NAVY);
  const my = .088; ctx.lineWidth = .014; ctx.strokeStyle = NAVY; ctx.lineCap = 'round';
  if (face === 'smile' || (face === 'happy' || face === 'delighted')) { ctx.beginPath(); ctx.arc(0, my - .035, .042, .45, Math.PI - .45); ctx.stroke(); }
  else if (face === 'grin') { ctx.beginPath(); ctx.moveTo(-.05, my - .015); ctx.quadraticCurveTo(0, my + .055, .05, my - .015); ctx.quadraticCurveTo(0, my + .005, -.05, my - .015); fillStroke(ctx, '#7a2630', .011, NAVY); }
  else if (face === 'o' || face === 'shocked') { ellipse(ctx, 0, my, face === 'shocked' ? .028 : .02, face === 'shocked' ? .038 : .027); fillStroke(ctx, '#5a1e24', .01, NAVY); }
  else if (face === 'smug') { ctx.beginPath(); ctx.arc(.012, my - .03, .04, .3, Math.PI * .75); ctx.stroke(); }
  else if (face === 'thinking') { line(ctx, -.028, my + .008, .032, my - .01, .014, NAVY); }
  else if (face === 'frown' || face === 'worried') { ctx.beginPath(); ctx.arc(0, my + .038, .036, Math.PI + .55, -.55); ctx.stroke(); }
  else { line(ctx, -.03, my, .03, my, .014, NAVY); }
  ctx.restore();
  ctx.restore();
}
function drawBill(ctx, o) {
  const s = o.s || 400, t = o.t || 0, flip = o.flip || 1;
  const bounce = o.bounce != null ? o.bounce : -Math.abs(Math.sin(t * 3.2)) * .018;
  ctx.save(); ctx.translate(o.x, o.y);
  ellipse(ctx, 0, 6, s * .2, s * .034); ctx.fillStyle = 'rgba(40,20,30,.2)'; ctx.fill();
  ctx.scale(s * flip, s); ctx.translate(0, bounce); ctx.rotate((o.lean || 0) + Math.sin(t * 2.6) * .012);
  const bsq = o.squash != null ? o.squash : Math.sin(t * 3.2) * .01; ctx.scale(1 + bsq, 1 - bsq);
  // legs + teal sneakers
  [-1, 1].forEach(side => {
    line(ctx, side * .07, -.13, side * .085, -.025, .04, NAVY);
    ellipse(ctx, side * .1, -.014, .062, .027); fillStroke(ctx, TEAL, .012, NAVY);
    line(ctx, side * .07, -.03, side * .13, -.03, .012, '#fff');
  });
  // receipt body
  ctx.beginPath(); ctx.moveTo(-.175, -.7); ctx.lineTo(.175, -.7); ctx.lineTo(.165, -.13);
  for (let i = 0; i < 6; i++) ctx.lineTo(.165 - (i + .5) * .055, -.095 - (i % 2) * .012), ctx.lineTo(.165 - (i + 1) * .055, -.13);
  ctx.closePath(); fillStroke(ctx, '#fffdf6', .015, NAVY);
  ctx.strokeStyle = '#a7b0bf'; ctx.lineWidth = .016; ctx.lineCap = 'round';
  [[-.62, .24], [-.52, .28], [-.42, .2], [-.32, .26], [-.22, .17]].forEach(([yy, w]) => { ctx.beginPath(); ctx.moveTo(-w / 2, yy); ctx.lineTo(w / 2, yy); ctx.stroke(); });
  // arms
  const hands = o.hands || [[-.3, -.48], [.3, -.48]];
  hands.forEach(([hx, hy], i) => {
    const sh = [i ? .17 : -.17, -.6], side = i ? 1 : -1;
    const el = [(sh[0] + hx) / 2 + side * .04, (sh[1] + hy) / 2 + .045];
    ctx.beginPath(); ctx.moveTo(...sh); ctx.lineTo(...el); ctx.lineTo(hx, hy);
    ctx.lineWidth = .04; ctx.strokeStyle = NAVY; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
    circle(ctx, hx, hy, .037); fillStroke(ctx, '#fff', .011, NAVY);
  });
  // brain head
  const by = -.83;
  ctx.save(); ctx.translate(0, by); ctx.rotate(o.headTilt || 0);
  const bumps = [[-.16, .02, .11], [-.1, -.09, .12], [.02, -.13, .13], [.14, -.07, .115], [.18, .04, .1], [.08, .1, .11], [-.07, .1, .11]];
  ctx.beginPath(); bumps.forEach(([bx, byy, br]) => { ctx.moveTo(bx + br, byy); ctx.arc(bx, byy, br, 0, TAU); });
  ctx.lineWidth = .015; ctx.strokeStyle = NAVY; ctx.stroke();
  ctx.beginPath(); bumps.forEach(([bx, byy, br]) => { ctx.moveTo(bx + br, byy); ctx.arc(bx, byy, br, 0, TAU); });
  ctx.fillStyle = PINK; ctx.fill();
  ctx.strokeStyle = 'rgba(190,90,115,.55)'; ctx.lineWidth = .012;
  [[-.12, -.08], [.05, -.12], [.14, -.02]].forEach(([gx, gy]) => { ctx.beginPath(); ctx.arc(gx, gy, .045, .4, 2.6); ctx.stroke(); });
  const blink = o.blink != null ? o.blink : blinkAt(t + 1.2), face = o.face || 'half', look = o.look || [0, 0];
  [-1, 1].forEach(side => {
    const ex = side * .075, ey = .035;
    if ((face === 'happy' || face === 'delighted')) { ctx.beginPath(); ctx.arc(ex, ey + .01, .032, Math.PI * 1.08, Math.PI * 1.92); ctx.lineWidth = .013; ctx.strokeStyle = NAVY; ctx.lineCap = 'round'; ctx.stroke(); }
    else {
      ellipse(ctx, ex, ey, .034, .037 * (1 - blink * .9)); ctx.fillStyle = '#fff'; ctx.fill();
      if (blink < .8) { circle(ctx, ex + look[0] * .014, ey + (face === 'half' ? .012 : 0) + look[1] * .012, .016); ctx.fillStyle = NAVY; ctx.fill(); }
      if (face === 'half' && blink < .8) { ctx.fillStyle = PINK; ctx.fillRect(ex - .036, ey - .04, .072, .032); line(ctx, ex - .034, ey - .008, ex + .034, ey - .008, .011, NAVY); }
    }
    circle(ctx, ex, ey, .058); ctx.lineWidth = .013; ctx.strokeStyle = NAVY; ctx.stroke();
  });
  line(ctx, -.017, .035, .017, .035, .012, NAVY);
  const my = .125; ctx.lineWidth = .013; ctx.strokeStyle = NAVY; ctx.lineCap = 'round';
  if ((face === 'happy' || face === 'delighted')) { ctx.beginPath(); ctx.arc(0, my - .03, .04, .45, Math.PI - .45); ctx.stroke(); }
  else if (face === 'o' || face === 'shocked') { ellipse(ctx, 0, my, face === 'shocked' ? .026 : .018, face === 'shocked' ? .036 : .024); fillStroke(ctx, '#5a1e24', .01, NAVY); }
  else if (face === 'smug') { ctx.beginPath(); ctx.arc(.01, my - .026, .038, .3, Math.PI * .75); ctx.stroke(); }
  else { line(ctx, -.026, my, .026, my, .013, NAVY); }
  ctx.restore();
  ctx.restore();
}
function receiptPaper(ctx, x, y, w, h, rot = 0, stamp = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); ctx.lineTo(w / 2, -h / 2); ctx.lineTo(w / 2, h / 2 - 14);
  for (let i = 0; i < 6; i++) ctx.lineTo(w / 2 - (i + .5) * w / 6, h / 2), ctx.lineTo(w / 2 - (i + 1) * w / 6, h / 2 - 14);
  ctx.closePath(); fillStroke(ctx, '#fffdf6', 6, NAVY);
  ctx.strokeStyle = '#a7b0bf'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  for (let i = 0; i < 5; i++) { const yy = -h / 2 + 34 + i * (h - 80) / 5; ctx.beginPath(); ctx.moveTo(-w * .32, yy); ctx.lineTo(w * (.18 + (i % 3) * .07), yy); ctx.stroke(); }
  ctx.strokeStyle = NAVY; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-w * .32, -h * .18); ctx.lineTo(w * .32, -h * .18); ctx.stroke();
  if (stamp > 0) { ctx.save(); ctx.translate(w * .18, h * .24); ctx.rotate(-.25); ctx.scale(stamp, stamp); circle(ctx, 0, 0, w * .24); ctx.lineWidth = 8; ctx.strokeStyle = CORAL; ctx.stroke(); ctx.beginPath(); ctx.moveTo(-w * .11, 0); ctx.lineTo(-w * .03, w * .09); ctx.lineTo(w * .13, -w * .1); ctx.lineWidth = 11; ctx.strokeStyle = CORAL; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore(); }
  ctx.restore();
}
function confetti(ctx, t, seed = 4) {
  const R = rng(seed);
  for (let i = 0; i < 46; i++) {
    const x = R() * W, sp = 130 + R() * 190, y = ((R() * H + t * sp) % (H + 80)) - 40;
    ctx.save(); ctx.translate(x, y); ctx.rotate(t * (2 + R() * 3) + i);
    ctx.fillStyle = [MUSTARD, TEAL, CORAL, PINK][i % 4]; ctx.fillRect(-11, -6, 22, 12); ctx.restore();
  }
}

// ---------- Phase 1 upgrade helpers (2026-12-20) ----------
// Pillar colors: Brain sky, Money green, Body amber (keyword captions + accents)
const PILLAR = { brain: '#8fd8ff', money: '#35d07f', body: '#ffb03a' };
// Big hook text at 0.0s (first frame = thumbnail). lines: array of strings.
function hookBanner(ctx, lines, col, lt) {
  const k = backOut(clamp(lt / .35));
  ctx.save(); ctx.translate(540, 300); ctx.scale(k, k); ctx.rotate(-.02);
  const w = 880, h = 92 * lines.length + 36;
  rrect(ctx, -w / 2, -h / 2, w, h, 34); fillStroke(ctx, NAVY, 8, NAVY);
  rrect(ctx, -w / 2, -h / 2, w, 26, 13); ctx.fillStyle = col; ctx.fill();
  lines.forEach((s, i) => text(ctx, s, 0, -h / 2 + 78 + i * 92, 84, '#fff', '#111', 10));
  ctx.restore();
}
// Bill stamps the receipt: big receipt + stamp slam at (x,y), k = 0..1 progress
function stampBeat(ctx, x, y, k, col, sc = 1) {
  if (k <= 0) return;
  const pop = backOut(clamp(k / .55)) * sc;
  receiptPaper(ctx, x, y, 330 * pop, 470 * pop, -.04, backOut(clamp((k - .45) / .3)));
  if (k > .45 && k < .85) burst(ctx, x + 60, y + 110, 130 * (1 - (k - .45) / .4) + 40, 11, col || '#ffd23a', 7);
}
function drawPhone(ctx, x, y, w, h, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  rrect(ctx, -w / 2, -h / 2, w, h, 44); fillStroke(ctx, NAVY, 8, NAVY);
  rrect(ctx, -w / 2 + 18, -h / 2 + 44, w - 36, h - 88, 26); fillStroke(ctx, '#eaf6ff', 0);
  rrect(ctx, -52, -h / 2 + 12, 104, 16, 8); ctx.fillStyle = '#3a4a6b'; ctx.fill();
  ctx.restore();
}
function drawCoin(ctx, x, y, r, label = '$') {
  circle(ctx, x, y, r); fillStroke(ctx, '#ffd23a', Math.max(4, r * .12), NAVY);
  circle(ctx, x, y, r * .78); ctx.lineWidth = Math.max(3, r * .07); ctx.strokeStyle = '#d99a16'; ctx.stroke();
  text(ctx, label, x, y + r * .04, r * 1.05, '#8a5a00', null, 0);
}
function drawCard(ctx, x, y, w, h, rot = 0, col = TEAL) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  rrect(ctx, -w / 2, -h / 2, w, h, 26); fillStroke(ctx, col, 7, NAVY);
  ctx.fillStyle = NAVY; ctx.fillRect(-w / 2, -h / 2 + h * .16, w, h * .2);
  rrect(ctx, -w / 2 + 34, h * .02, 74, 54, 10); fillStroke(ctx, '#ffd23a', 5, NAVY);
  ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  [-.28, -.05, .18].forEach(fx => { ctx.beginPath(); ctx.moveTo(w * fx, h * .3); ctx.lineTo(w * fx + w * .16, h * .3); ctx.stroke(); });
  ctx.restore();
}
function speechBubble(ctx, x, y, w, h, tailX, tailY, fill = '#fff') {
  ctx.save();
  ctx.beginPath(); ctx.moveTo(x - 30, y + h / 2 - 6); ctx.lineTo(tailX, tailY); ctx.lineTo(x + 55, y + h / 2 - 6); ctx.closePath();
  fillStroke(ctx, fill, 6, NAVY);
  rrect(ctx, x - w / 2, y - h / 2, w, h, 46); fillStroke(ctx, fill, 7, NAVY);
  ctx.restore();
}
function questionMarks(ctx, x, y, t, n = 3, col = NAVY) {
  for (let i = 0; i < n; i++) {
    const a = t * 2.2 + i * TAU / n;
    text(ctx, '?', x + Math.cos(a) * 105, y + Math.sin(a) * 34 - 10, 92, col, '#fff', 10);
  }
}
function sparkles(ctx, t, pts) { pts.forEach(([x, y, r], i) => sparkle(ctx, x, y, r, clamp(Math.sin(t * 3.6 + i * 2.1)))); }

// parallax layer: draw fn shifted by (dx,dy) — bg small, fg large, opposite signs
function layer(ctx, dx, dy, fn) { ctx.save(); ctx.translate(dx, dy); fn(); ctx.restore(); }
// soft contact shadow under a prop
function contactShadow(ctx, x, y, rx) { ellipse(ctx, x, y, rx, rx * .16); ctx.fillStyle = 'rgba(40,20,30,.18)'; ctx.fill(); }
