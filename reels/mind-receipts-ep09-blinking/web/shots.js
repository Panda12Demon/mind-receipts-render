// EP09 Blinking hides the world (Body Receipts) — Quality Bible. Body amber #ffb03a.
window.KEYWORDS = new Set(['blinking','hides','world','black','curtain','cutting','100','300ms','10%','awake','never','notice','missing','edits','cuts','twist','blackouts','help','see','sharpen','darkness','receipt']);
window.KW_COLOR = '#ffb03a';
const SHOTS = [];
const G = 1120, AMBER = '#ffb03a';
// shot boundaries = VO line starts (patched to words_ref after align)
const T = [0.0, 1.6, 4.16, 7.44, 10.24, 13.68, 17.12, 19.84, 22.8, 26.72, 30.32, 33.04, 36.4];
const push = (ctx, lt, dur, amt = .05) => { const k = 1 + amt * easeOut(clamp(lt / dur)); ctx.translate(540, 860); ctx.scale(k, k); ctx.translate(-540, -860); };
const drift = (ctx, t, a = 6) => ctx.translate(Math.sin(t * .9) * a, Math.cos(t * .7) * a * .6);
const blinkPulse = (t, period = 2.6, off = 0) => { const p = ((t + off) % period) / period; return p < .09 ? Math.sin(p / .09 * Math.PI) : 0; };
function apartment(ctx, t, dark = 0) {
  bgRoom(ctx, dark ? '#4a3b33' : '#fdf3df', dark ? '#6b4a3a' : '#f3d9ae');
  layer(ctx, Math.sin(t * .9) * -7, 0, () => {
    rrect(ctx, 90, 300, 300, 380, 16); fillStroke(ctx, dark ? '#2c3550' : '#bfe6f8', 8, NAVY);
    circle(ctx, 300, 400, 52); fillStroke(ctx, '#ffe14d', 6, NAVY);
    line(ctx, 240, 300, 240, 680, 8, NAVY); line(ctx, 90, 490, 390, 490, 8, NAVY);
    for (let i = 0; i < 4; i++) line(ctx, 100, 330 + i * 34, 380, 330 + i * 34, 6, 'rgba(29,42,74,.35)');
    picture(ctx, 800, 320, 170, 200, AMBER);
    circle(ctx, 640, 390, 62); fillStroke(ctx, '#fff8ea', 7, NAVY);
    line(ctx, 640, 390, 640, 348, 8, NAVY); line(ctx, 640, 390, 676, 406, 7, NAVY);
  });
  contactShadow(ctx, 215, 1130, 190);
  rrect(ctx, 60, 920, 310, 150, 30); fillStroke(ctx, TEAL, 8, NAVY);
  rrect(ctx, 60, 840, 310, 110, 30); fillStroke(ctx, '#17a2ad', 8, NAVY);
  rrect(ctx, 95, 880, 90, 80, 16); fillStroke(ctx, AMBER, 6, NAVY);
  line(ctx, 955, 1120, 955, 760, 12, NAVY);
  ctx.beginPath(); ctx.moveTo(890, 760); ctx.lineTo(1020, 760); ctx.lineTo(985, 640); ctx.lineTo(925, 640); ctx.closePath(); fillStroke(ctx, '#ffd98a', 7, NAVY);
  contactShadow(ctx, 955, 1130, 80);
  rrect(ctx, 28, 1010, 92, 110, 12); fillStroke(ctx, CORAL, 7, NAVY);
  for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i - 2) * .45; line(ctx, 74, 1015, 74 + Math.cos(a) * 105, 1015 + Math.sin(a) * 105, 11, '#2f9e6e'); circle(ctx, 74 + Math.cos(a) * 112, 1015 + Math.sin(a) * 112, 20); fillStroke(ctx, '#35d07f', 5, NAVY); }
}
function giantLids(ctx, k) {
  if (k <= .01) return;
  const h = 960 * ease(k);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#8a4f28';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W, 0); ctx.lineTo(W, h * .72);
  ctx.quadraticCurveTo(W / 2, h * 1.28, 0, h * .72); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(0, H); ctx.lineTo(W, H); ctx.lineTo(W, H - h * .72);
  ctx.quadraticCurveTo(W / 2, H - h * 1.28, 0, H - h * .72); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = NAVY; ctx.lineWidth = 16; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, h * .72); ctx.quadraticCurveTo(W / 2, h * 1.28, W, h * .72); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, H - h * .72); ctx.quadraticCurveTo(W / 2, H - h * 1.28, W, H - h * .72); ctx.stroke();
  for (let i = 0; i < 7; i++) { const x = 110 + i * 145, y = h * (.72 + .5 * Math.sin(Math.PI * x / W)); line(ctx, x, y, x - 14, y + 52, 11, NAVY); }
  ctx.restore();
}
function bigEye(ctx, x, y, w, k, look = 0) {
  const h = w * .52;
  ctx.save(); ctx.translate(x, y);
  ctx.beginPath(); ctx.moveTo(-w / 2, 0); ctx.quadraticCurveTo(0, -h, w / 2, 0); ctx.quadraticCurveTo(0, h, -w / 2, 0); ctx.closePath();
  fillStroke(ctx, '#fff', 9, NAVY);
  ctx.save(); ctx.clip();
  circle(ctx, look * w * .12, 0, h * .4); fillStroke(ctx, '#7a4a21', 7, NAVY);
  circle(ctx, look * w * .12, 0, h * .19); ctx.fillStyle = NAVY; ctx.fill();
  circle(ctx, look * w * .12 - h * .14, -h * .16, h * .1); ctx.fillStyle = '#fff'; ctx.fill();
  ctx.fillStyle = '#a86436';
  const drop = h * 1.05 * ease(k);
  ctx.beginPath(); ctx.moveTo(-w / 2 - 10, -h - 10); ctx.lineTo(w / 2 + 10, -h - 10); ctx.lineTo(w / 2 + 10, -h + drop);
  ctx.quadraticCurveTo(0, -h + drop + h * .55, -w / 2 - 10, -h + drop); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-w / 2 - 10, h + 10); ctx.lineTo(w / 2 + 10, h + 10); ctx.lineTo(w / 2 + 10, h - drop * .7);
  ctx.quadraticCurveTo(0, h - drop * .7 - h * .4, -w / 2 - 10, h - drop * .7); ctx.closePath(); ctx.fill();
  ctx.restore();
  ctx.beginPath(); ctx.moveTo(-w / 2, 0); ctx.quadraticCurveTo(0, -h, w / 2, 0); ctx.quadraticCurveTo(0, h, -w / 2, 0); ctx.closePath();
  ctx.lineWidth = 9; ctx.strokeStyle = NAVY; ctx.stroke();
  for (let i = 0; i < 5; i++) { const lx = -w * .36 + i * w * .18, ly = -h * Math.cos(lx / w * Math.PI) * .92; line(ctx, lx, ly, lx - 10, ly - 40, 9, NAVY); }
  ctx.restore();
}
function mug(ctx, x, y, s, t) {
  rrect(ctx, x - s * .5, y - s * .45, s, s * .9, 14); fillStroke(ctx, CORAL, 7, NAVY);
  ctx.beginPath(); ctx.arc(x + s * .62, y, s * .3, -1.2, 1.2); ctx.lineWidth = 10; ctx.strokeStyle = NAVY; ctx.stroke();
  for (let i = 0; i < 2; i++) { ctx.beginPath(); const sx = x - s * .2 + i * s * .4;
    ctx.moveTo(sx, y - s * .62); ctx.quadraticCurveTo(sx + 16 * Math.sin(t * 4 + i), y - s * .95, sx, y - s * 1.25);
    ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(29,42,74,.45)'; ctx.lineCap = 'round'; ctx.stroke(); }
}
// 1 HOOK giant lids flicker shut over Milo + banner
SHOTS.push({ start: T[0], end: T[1], tr: 'whip', draw(ctx, lt, t) {
  apartment(ctx, t);
  push(ctx, lt, T[1] - T[0], .07); drift(ctx, t, 3);
  drawMilo(ctx, { x: 420, y: G, s: 740, t, face: 'shocked', look: [Math.sin(t * 5) * .6, -.5], squash: lt < .3 ? Math.sin(lt / .3 * Math.PI) * .05 : 0, hands: [[-.38, -.82], [.38, -.82]] });
  drawBill(ctx, { x: 855, y: G, s: 410, t, face: 'o', look: [-.7, -.6], hands: [[-.36, -.8], [.36, -.8]] });
  hookBanner(ctx, ['BLINKING HIDES', 'THE WORLD'], AMBER, lt);
  giantLids(ctx, Math.max(blinkPulse(lt, 1.15, .55), lt < .18 ? .25 * (1 - lt / .18) : 0));
}});
// 2 BLACK CURTAIN sweeps over the day
SHOTS.push({ start: T[1], end: T[2], tr: 'whip', draw(ctx, lt, t) {
  apartment(ctx, t);
  push(ctx, lt, T[2] - T[1], .05); drift(ctx, t, 4);
  const sweep = .5 + .5 * Math.sin(lt * 2.1);
  const cw = 120 + 330 * sweep;
  [0, 1].forEach(side => {
    const x0 = side ? W - cw : 0;
    ctx.save(); ctx.beginPath(); ctx.rect(x0, 210, cw, 910); ctx.clip();
    ctx.fillStyle = '#23233d'; ctx.fillRect(x0, 210, cw, 910);
    for (let i = 0; i < 6; i++) { const fx = x0 + (i + .5) * cw / 6;
      ctx.beginPath(); ctx.moveTo(fx, 210); ctx.quadraticCurveTo(fx + 26 * Math.sin(t * 3 + i), 660, fx, 1120);
      ctx.lineWidth = 16; ctx.strokeStyle = i % 2 ? '#34345a' : '#17172c'; ctx.stroke(); }
    ctx.restore();
    line(ctx, side ? W - cw : cw, 210, side ? W - cw : cw, 1120, 10, AMBER);
  });
  line(ctx, 40, 215, 1040, 215, 14, NAVY);
  [120, 320, 540, 760, 960].forEach(x => { circle(ctx, x, 215, 17); fillStroke(ctx, AMBER, 6, NAVY); });
  const x = kf(lt, [[0, 300], [1.6, 540], [9, 545]]);
  drawMilo(ctx, { x, y: G, s: 710, t, walk: lt < 1.6 ? lt * 9 : 0, face: 'worried', look: [Math.sin(t * 3.4) * .85, -.3], hands: lt < 1.6 ? undefined : [[-.3, -.6], [.3, -.6]] });
  drawBill(ctx, { x: 855, y: G, s: 395, t, face: 'half', look: [-.7, -.7], hands: [[-.3, -.5], [.42, -.95]] });
  line(ctx, 1005, 720, 960, 250, 7, NAVY);
}});
// 3 DAY MONTAGE three panels: coffee / phone / street
SHOTS.push({ start: T[2], end: T[3], tr: 'whip', draw(ctx, lt, t) {
  bgRoom(ctx, '#fdf3df', '#f3d9ae');
  push(ctx, lt, T[3] - T[2], .04); drift(ctx, t, 3);
  const panels = [[70, '#ffe1a8'], [385, '#d9f2f0'], [700, '#ffe3d9']];
  panels.forEach(([x, col], i) => {
    const k = backOut(clamp(inv(i * .45, i * .45 + .4, lt)));
    const black = blinkPulse(lt, 1.5, i * .5) > .75;
    ctx.save(); ctx.translate(x + 155, 620); ctx.scale(Math.max(k, .001), Math.max(k, .001)); ctx.translate(-155, -320);
    rrect(ctx, 0, 0, 310, 640, 22); fillStroke(ctx, black ? '#14141f' : col, 8, NAVY);
    if (!black) {
      if (i === 0) { mug(ctx, 155, 360, 150, t); text(ctx, 'COFFEE', 155, 95, 52, NAVY, '#fff', 7); }
      if (i === 1) { drawPhone(ctx, 155, 380, 130, 260, Math.sin(t * 3) * .05); text(ctx, 'PHONE', 155, 95, 52, NAVY, '#fff', 7); }
      if (i === 2) { for (let r = 0; r < 4; r++) { rrect(ctx, 40 + (r % 2) * 120, 170 + r * 78, 110, 44, 8); fillStroke(ctx, '#fff', 5, NAVY); }
        circle(ctx, 240, 150, 40); fillStroke(ctx, CORAL, 6, NAVY); text(ctx, 'STREET', 155, 95, 52, NAVY, '#fff', 7); }
    } else text(ctx, 'BLINK', 155, 320, 54, AMBER, null, 0);
    ctx.restore();
  });
  const x = kf(lt, [[0, 240], [2.6, 640], [9, 650]]);
  drawMilo(ctx, { x, y: G + 40, s: 600, t, walk: lt < 2.6 ? lt * 8.5 : 0, face: 'smile', look: [.5, -.45], hands: lt < 2.6 ? undefined : [[-.26, -.45], [.3, -.8]] });
  drawBill(ctx, { x: 905, y: G + 40, s: 370, t, face: 'smug', look: [-.7, -.5], hands: [[-.36, -.84], [.36, -.84]] });
}});
// 4 PATTERN INTERRUPT film strip cutting to black frames
SHOTS.push({ start: T[3], end: T[4], tr: 'cut', draw(ctx, lt, t) {
  bgRoom(ctx, '#2c2c44', '#3d3d5c');
  push(ctx, lt, T[4] - T[3], .06); drift(ctx, t, 4);
  const scroll = (lt * 260) % 270;
  for (let i = -1; i < 5; i++) {
    const x = 60 + i * 270 - scroll, black = ((i + Math.floor(lt * 260 / 270)) % 2 + 2) % 2 === 0;
    rrect(ctx, x, 330, 240, 330, 16); fillStroke(ctx, black ? '#0c0c16' : '#fdf3df', 8, NAVY);
    if (black) text(ctx, 'BLACK', x + 120, 495, 46, AMBER, null, 0);
    else { circle(ctx, x + 120, 455, 58); fillStroke(ctx, '#ffe14d', 6, NAVY);
      ctx.beginPath(); ctx.moveTo(x + 20, 640); ctx.lineTo(x + 95, 520); ctx.lineTo(x + 165, 640); ctx.closePath(); fillStroke(ctx, TEAL, 6, NAVY);
      ctx.beginPath(); ctx.moveTo(x + 120, 640); ctx.lineTo(x + 180, 555); ctx.lineTo(x + 230, 640); ctx.closePath(); fillStroke(ctx, '#2f9e6e', 6, NAVY); }
    for (let hI = 0; hI < 4; hI++) { rrect(ctx, x + 18 + hI * 56, 282, 34, 34, 7); fillStroke(ctx, '#fff8ea', 4, NAVY);
      rrect(ctx, x + 18 + hI * 56, 676, 34, 34, 7); fillStroke(ctx, '#fff8ea', 4, NAVY); }
  }
  if (lt < .45) burst(ctx, 540, 495, 200 * (1 - lt), 11, AMBER, 4);
  drawMilo(ctx, { x: 420, y: G, s: 700, t, face: 'shocked', look: [Math.sin(t * 6) * .8, -.65], squash: lt < .5 ? -Math.sin(lt / .5 * Math.PI) * .06 : 0, hands: [[-.38, -.82], [.38, -.82]] });
  drawBill(ctx, { x: 850, y: G, s: 400, t, face: 'shocked', look: [-.6, -.7], hands: [[-.4, -.88], [.4, -.88]] });
}});
// 5 GIANT EYE timer 100-300ms
SHOTS.push({ start: T[4], end: T[5], tr: 'whip', draw(ctx, lt, t) {
  apartment(ctx, t);
  push(ctx, lt, T[5] - T[4], .05); drift(ctx, t, 3);
  bigEye(ctx, 500, 560, 760, blinkPulse(lt, 1.7, .4), Math.sin(t * 1.8) * .7);
  drawMilo(ctx, { x: 185, y: G, s: 560, t, face: 'thinking', look: [.8, -.6], hands: [[-.26, -.45], [.34, -.86]] });
  drawBill(ctx, { x: 880, y: G, s: 390, t, face: 'o', look: [-.7, -.6], hands: [[-.36, -.8], [.36, -.8]] });
  const tk = backOut(clamp(inv(.5, 1.0, lt)));
  ctx.save(); ctx.translate(505, 905); ctx.scale(Math.max(tk, .001), Math.max(tk, .001));
  rrect(ctx, -255, -62, 510, 124, 30); fillStroke(ctx, NAVY, 8, AMBER);
  text(ctx, '100-300 MS', 0, 4, 72, '#ffffff', null, 0); ctx.restore();
  text(ctx, 'EACH BLINK', 505, 1018, 44, NAVY, '#fff', 7);
}});
// 6 STAMP BEAT up to 10% of awake time
SHOTS.push({ start: T[5], end: T[6], tr: 'whip', draw(ctx, lt, t) {
  apartment(ctx, t);
  push(ctx, lt, T[6] - T[5], .055); drift(ctx, t, 4);
  const fill = easeOut(clamp(inv(.3, 1.8, lt)));
  rrect(ctx, 120, 430, 840, 130, 26); fillStroke(ctx, '#fff8ea', 8, NAVY);
  ctx.save(); rrect(ctx, 120, 430, 840, 130, 26); ctx.clip();
  ctx.fillStyle = '#ffe14d'; ctx.fillRect(120, 430, 756 * fill, 130);
  ctx.fillStyle = '#14141f'; ctx.fillRect(876, 430, 84 * clamp(inv(1.4, 2.0, lt)), 130);
  ctx.restore();
  circle(ctx, 215, 495, 40); fillStroke(ctx, '#fff3c4', 6, NAVY);
  text(ctx, 'AWAKE TIME', 420, 368, 50, NAVY, '#fff', 8);
  const nk = backOut(clamp(inv(1.5, 2.1, lt)));
  ctx.save(); ctx.translate(925, 300); ctx.scale(Math.max(nk, .001), Math.max(nk, .001)); ctx.rotate(.04);
  text(ctx, 'UP TO', 0, -78, 46, NAVY, '#fff', 8);
  text(ctx, '10%', 0, 10, 118, CORAL, '#fff', 12);
  text(ctx, 'BLINKING', 0, 92, 42, NAVY, '#fff', 7); ctx.restore();
  stampBeat(ctx, 265, 800, clamp(inv(2.0, 3.1, lt)), AMBER, .66);
  drawMilo(ctx, { x: 560, y: G, s: 690, t, face: lt > 1.6 ? 'shocked' : 'thinking', look: [.75, -.6], hands: [[-.3, -.6], [.34, -.84]] });
  drawBill(ctx, { x: 855, y: G, s: 395, t, face: 'smug', look: [-.5, -.7], squash: lt > 2.45 && lt < 2.75 ? -.07 : 0, hands: [[-.3, -.55], [.4, -.92]] });
}});
// 7 MISSING FRAMES Milo calm, Bill waves inside a black frame
SHOTS.push({ start: T[6], end: T[7], tr: 'whip', draw(ctx, lt, t) {
  apartment(ctx, t);
  push(ctx, lt, T[7] - T[6], .05); drift(ctx, t, 4);
  const fx = 700, fy = 300;
  rrect(ctx, fx, fy, 300, 400, 20); fillStroke(ctx, '#14141f', 8, NAVY);
  text(ctx, 'MISSING', fx + 150, fy + 58, 46, AMBER, null, 0);
  text(ctx, 'FRAME', fx + 150, fy + 112, 46, AMBER, null, 0);
  const w = Math.sin(t * 9) * .5;
  drawBill(ctx, { x: fx + 150, y: fy + 400, s: 245, t, face: 'happy', look: [-.8, -.2], hands: [[-.3, -.5], [.42 + w * .12, -.95]] });
  questionMarks(ctx, 430, 430, t, 3, NAVY);
  drawMilo(ctx, { x: 380, y: G, s: 710, t, face: 'smile', look: [.25, .35], hands: [[-.28, -.52], [.28, -.52]] });
  ctx.save(); ctx.translate(380, 810); ctx.rotate(Math.sin(t * 2) * .02);
  ctx.beginPath(); ctx.moveTo(0, -70); ctx.quadraticCurveTo(-95, -105, -165, -70); ctx.lineTo(-165, 70); ctx.quadraticCurveTo(-90, 38, 0, 72); ctx.closePath(); fillStroke(ctx, '#fff8ea', 7, NAVY);
  ctx.beginPath(); ctx.moveTo(0, -70); ctx.quadraticCurveTo(95, -105, 165, -70); ctx.lineTo(165, 70); ctx.quadraticCurveTo(90, 38, 0, 72); ctx.closePath(); fillStroke(ctx, '#fff8ea', 7, NAVY);
  [-38, -6, 26].forEach(dy => { line(ctx, -135, dy, -35, dy + 14, 7, '#c9a86a'); line(ctx, 35, dy + 14, 135, dy, 7, '#c9a86a'); });
  ctx.restore();
}});
// 8 FILM EDITOR brain cuts the black frames
SHOTS.push({ start: T[7], end: T[8], tr: 'whip', draw(ctx, lt, t) {
  bgRoom(ctx, '#3d3d5c', '#5c4a3a');
  layer(ctx, Math.sin(t * .9) * -7, 0, () => {
    rrect(ctx, 90, 290, 900, 360, 20); fillStroke(ctx, '#14141f', 9, NAVY);
    const flick = blinkPulse(lt, 1.4, .2) > .8;
    if (!flick) { circle(ctx, 800, 420, 58); fillStroke(ctx, '#ffe14d', 6, NAVY);
      ctx.beginPath(); ctx.moveTo(540, 620); ctx.lineTo(720, 450); ctx.lineTo(900, 620); ctx.closePath(); fillStroke(ctx, TEAL, 6, NAVY);
      mug(ctx, 230, 500, 105, t); }
    else text(ctx, 'CUT!', 540, 475, 84, AMBER, null, 0);
    rrect(ctx, 140, 690, 800, 64, 12); fillStroke(ctx, '#fff8ea', 6, NAVY);
    for (let i = 0; i < 8; i++) { const segX = 152 + i * 98;
      rrect(ctx, segX, 700, 86, 44, 8); fillStroke(ctx, i % 2 ? '#14141f' : '#ffe14d', 4, NAVY); }
    const px = 152 + ((lt * 190) % 780);
    line(ctx, px, 672, px, 772, 9, CORAL); circle(ctx, px, 668, 15); fillStroke(ctx, CORAL, 5, NAVY);
  });
  push(ctx, lt, T[8] - T[7], .045); drift(ctx, t, 3);
  drawMilo(ctx, { x: 340, y: G, s: 680, t, face: 'thinking', look: [.4, -.7], hands: [[-.26, -.45], [.3, -.8]] });
  drawBill(ctx, { x: 800, y: G, s: 420, t, face: 'smug', look: [-.6, -.6], hands: [[-.34, -.7], [.4, -.9]] });
  const snip = .35 + .3 * Math.sin(t * 7);
  ctx.save(); ctx.translate(950, 745); ctx.rotate(-.5);
  [-snip, snip].forEach(a => { ctx.save(); ctx.rotate(a);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(130, -14); ctx.lineTo(130, 10); ctx.closePath(); fillStroke(ctx, '#d8d2c4', 5, NAVY);
    circle(ctx, -42, 16, 24); ctx.lineWidth = 9; ctx.strokeStyle = CORAL; ctx.stroke(); ctx.restore(); });
  circle(ctx, 0, 0, 11); fillStroke(ctx, NAVY, 4, NAVY); ctx.restore();
}});
// 9 TWIST blackout opens onto a sharper, brighter world (silence beat before)
SHOTS.push({ start: T[8], end: T[9], tr: 'cut', draw(ctx, lt, t) {
  apartment(ctx, t);
  push(ctx, lt, T[9] - T[8], .06); drift(ctx, t, 3);
  sparkles(ctx, t, [[250, 420, 30], [820, 380, 26], [640, 560, 22]]);
  drawMilo(ctx, { x: 430, y: G, s: 730, t, face: lt < .5 ? 'o' : 'delighted', look: [0, -.55], squash: lt > .45 && lt < .85 ? Math.sin((lt - .45) / .4 * Math.PI) * .06 : 0, hands: [[-.38, -.86], [.38, -.86]] });
  drawBill(ctx, { x: 855, y: G, s: 405, t, face: 'happy', look: [-.6, -.6], hands: [[-.38, -.9], [.38, -.9]] });
  const tk = backOut(clamp(inv(.55, 1.05, lt)));
  ctx.save(); ctx.translate(540, 300); ctx.scale(Math.max(tk, .001), Math.max(tk, .001)); ctx.rotate(-.02);
  rrect(ctx, -330, -58, 660, 116, 30); fillStroke(ctx, NAVY, 8, NAVY);
  rrect(ctx, -330, -58, 660, 24, 12); ctx.fillStyle = AMBER; ctx.fill();
  text(ctx, 'IT HELPS YOU SEE', 0, 8, 62, '#fff', '#111', 9); ctx.restore();
  giantLids(ctx, clamp(1 - lt / .55) * .92);
}});
// 10 SIGNAL SHARPENS blurry chart -> crisp
SHOTS.push({ start: T[9], end: T[10], tr: 'whip', draw(ctx, lt, t) {
  bgRoom(ctx, '#e8f4fe', '#f3d9ae');
  push(ctx, lt, T[10] - T[9], .045); drift(ctx, t, 4);
  const sharp = ease(inv(.4, 2.2, lt));
  rrect(ctx, 55, 285, 350, 575, 20); fillStroke(ctx, '#fff', 8, NAVY);
  const rows = [['E', 120], ['F P', 88], ['T O Z', 62], ['L P E D', 46]];
  rows.forEach(([s, sz], i) => { ctx.save(); ctx.globalAlpha = .35 + .65 * sharp;
    const off = (1 - sharp) * 9;
    text(ctx, s, 230 + off, 400 + i * 128, sz, 'rgba(29,42,74,.35)', null, 0);
    text(ctx, s, 230, 400 + i * 128, sz, NAVY, null, 0); ctx.restore(); });
  for (let i = 0; i < 3; i++) { const ph = (lt * .8 + i / 3) % 1;
    ctx.save(); ctx.globalAlpha = (1 - ph) * .8;
    ctx.beginPath(); ctx.arc(640, 470, 40 + ph * 190, -.9, .9); ctx.lineWidth = 11; ctx.strokeStyle = AMBER; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore(); }
  bigEye(ctx, 625, 470, 230, blinkPulse(lt, 1.9, .3), .8);
  drawMilo(ctx, { x: 445, y: G, s: 650, t, face: 'grin', look: [.6, -.6], thumb: lt > 2.2, hands: [[-.26, -.45], [.34, -.84]] });
  drawBill(ctx, { x: 830, y: G, s: 430, t, face: 'smug', look: [-.6, -.7], hands: [[-.38, -.88], [.38, -.88]] });
  sparkles(ctx, t, [[830, 400, 26], [700, 320, 20]]);
}});
// 11 NOT JUST HIDING Milo strides through blink doorways
SHOTS.push({ start: T[10], end: T[11], tr: 'whip', draw(ctx, lt, t) {
  apartment(ctx, t);
  push(ctx, lt, T[11] - T[10], .05); drift(ctx, t, 4);
  [215, 540, 865].forEach((x, i) => {
    const black = blinkPulse(lt, 2.2, i * .55) > .72;
    rrect(ctx, x - 125, 330, 250, 790, 18); fillStroke(ctx, black ? '#14141f' : '#ffe9a8', 8, NAVY);
    if (black) text(ctx, 'BLINK', x, 700, 44, AMBER, null, 0);
    else { circle(ctx, x, 480, 46); fillStroke(ctx, '#ffe14d', 6, NAVY);
      ctx.beginPath(); ctx.moveTo(x - 95, 1080); ctx.lineTo(x, 760); ctx.lineTo(x + 95, 1080); ctx.closePath(); fillStroke(ctx, '#2f9e6e', 6, NAVY); }
  });
  const x = kf(lt, [[0, 250], [2.4, 620], [9, 630]]);
  drawMilo(ctx, { x, y: G, s: 710, t, walk: lt < 2.4 ? lt * 8.4 : 0, face: 'grin', look: [.55, -.35], thumb: lt > 2.4,
    squash: lt > 2.4 && lt < 2.8 ? Math.sin((lt - 2.4) / .4 * Math.PI) * .05 : 0,
    hands: lt < 2.4 ? undefined : [[-.24, -.42], [.34, -.84]], lean: lt < 2.4 ? .05 : 0 });
  drawBill(ctx, { x: 900, y: G, s: 395, t, face: 'happy', look: [-.65, -.5], hands: [[-.38, -.88], [.38, -.88]] });
}});
// 12 LOOP rhyme with hook, brighter, Bill stamps
SHOTS.push({ start: T[11], end: T[12], tr: 'whip', draw(ctx, lt, t) {
  apartment(ctx, t);
  push(ctx, lt, T[12] - T[11], .06); drift(ctx, t, 3);
  sparkles(ctx, t, [[250, 420, 26], [700, 360, 22]]);
  if (lt > 2.2) confetti(ctx, lt - 2.2, 9);
  drawMilo(ctx, { x: 420, y: G, s: 740, t, face: lt > 1.3 ? 'delighted' : 'grin', look: [.45, -.4], thumb: lt > 1.3, hands: [[-.26, -.42], [.34, -.84]] });
  const stampK = clamp(inv(2.3, 3.3, lt));
  drawBill(ctx, { x: 855, y: G, s: 410, t, face: 'happy', look: [-.6, -.55], squash: stampK > .4 && stampK < .75 ? -.07 : 0, hands: [[-.38, -.9], [.38, -.9]] });
  stampBeat(ctx, 640, 920, stampK, AMBER, .72);
  giantLids(ctx, blinkPulse(lt, 2.8, 1.9) * .85);
}});
