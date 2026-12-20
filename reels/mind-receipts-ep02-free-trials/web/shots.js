// EP02 Free trials charge quietly — Phase 1 + Quality Bible. Money green.
window.KEYWORDS = new Set(['free','trials','charge','quietly','forget','silence','nothing','48%','cancel','day','eight','alarm','receipt','surprise']);
window.KW_COLOR = '#35d07f';
const SHOTS = [];
const G = 1120, GRN = '#35d07f';
const push = (ctx, lt, dur, amt = .05) => { const k = 1 + amt * easeOut(clamp(lt / dur)); ctx.translate(540, 860); ctx.scale(k, k); ctx.translate(-540, -860); };
const drift = (ctx, t, a = 6) => ctx.translate(Math.sin(t * .9) * a, Math.cos(t * .7) * a * .6);
function livingRoom(ctx, t) {
  bgRoom(ctx, '#eaf6f4', '#f3d9ae');
  layer(ctx, Math.sin(t * .9) * -7, 0, () => { picture(ctx, 78, 430, 140, 175, TEAL); picture(ctx, 868, 410, 140, 175, CORAL); });
  // couch
  contactShadow(ctx, 300, 1130, 240);
  rrect(ctx, 90, 830, 420, 200, 36); fillStroke(ctx, '#7fb3d5', 8, NAVY);
  rrect(ctx, 70, 760, 460, 120, 36); fillStroke(ctx, '#5b93bd', 8, NAVY);
  rrect(ctx, 60, 850, 80, 190, 30); fillStroke(ctx, '#5b93bd', 8, NAVY);
  rrect(ctx, 460, 850, 80, 190, 30); fillStroke(ctx, '#5b93bd', 8, NAVY);
  // plant fg right
  ctx.save(); ctx.translate(1010, 1250); ctx.fillStyle = '#1e7a4c';
  for (let i = 0; i < 5; i++) { ctx.save(); ctx.rotate(-.55 + i * .28); ctx.beginPath(); ctx.ellipse(0, -150, 30, 160, 0, 0, TAU); ctx.fill(); ctx.restore(); }
  ctx.restore();
  rrect(ctx, 945, 1180, 120, 110, 14); fillStroke(ctx, CORAL, 7, NAVY);
}
function appIcon(ctx, x, y, s, col, glyph, alpha = 1) {
  ctx.save(); ctx.globalAlpha = alpha;
  rrect(ctx, x - s / 2, y - s / 2, s, s, s * .26); fillStroke(ctx, col, 7, NAVY);
  text(ctx, glyph, x, y + s * .03, s * .52, '#fff', null, 0);
  ctx.restore();
}
function calendar(ctx, x, y, w, h, day, flip = 0) {
  ctx.save(); ctx.translate(x, y);
  contactShadow(ctx, 0, h / 2 + 24, w * .45);
  rrect(ctx, -w / 2, -h / 2, w, h, 20); fillStroke(ctx, '#fff8ea', 8, NAVY);
  rrect(ctx, -w / 2, -h / 2, w, h * .24, 20); ctx.fillStyle = CORAL; ctx.fill();
  line(ctx, -w / 2, -h / 2 + h * .24, w / 2, -h / 2 + h * .24, 7, NAVY);
  [-.3, .3].forEach(fx => { circle(ctx, w * fx, -h / 2, 15); fillStroke(ctx, '#fff', 6, NAVY); });
  ctx.save(); ctx.scale(1 - flip * .85, 1); ctx.globalAlpha = 1 - flip * .4;
  text(ctx, String(day), 0, h * .13, h * .44, NAVY, null, 0); ctx.restore();
  ctx.restore();
}

// 1 HOOK 0-1.92 giant phone FREE button
SHOTS.push({ start: 0, end: 1.92, tr: 'whip', draw(ctx, lt, t) {
  livingRoom(ctx, t);
  push(ctx, lt, 1.92, .07); drift(ctx, t, 3);
  drawPhone(ctx, 720, 690, 380, 720, -.04);
  appIcon(ctx, 720, 500, 150, CORAL, '▶');
  const pulse = 1 + Math.sin(t * 8) * .045;
  ctx.save(); ctx.translate(720, 800); ctx.scale(pulse, pulse);
  rrect(ctx, -140, -58, 280, 116, 58); fillStroke(ctx, GRN, 8, NAVY);
  text(ctx, 'FREE', 0, 4, 66, '#fff', null, 0); ctx.restore();
  drawMilo(ctx, { x: 330, y: G, s: 720, t, face: 'grin', look: [.85, -.35], squash: lt < .3 ? Math.sin(lt / .3 * Math.PI) * .05 : 0, hands: [[-.26, -.42], [.36, -.72]] });
  drawBill(ctx, { x: 905, y: G, s: 395, t, face: 'smug', look: [-.7, -.4], hands: [[-.34, -.7], [.34, -.7]] });
  hookBanner(ctx, ['FREE TRIALS', 'CHARGE QUIETLY'], GRN, lt);
}});
// 2 TAP+BINGE+FORGET 1.92-5.2
SHOTS.push({ start: 1.92, end: 5.2, tr: 'whip', draw(ctx, lt, t) {
  livingRoom(ctx, t);
  push(ctx, lt, 3.28, .05); drift(ctx, t, 4);
  // TV
  rrect(ctx, 560, 380, 440, 300, 22); fillStroke(ctx, NAVY, 9, NAVY);
  rrect(ctx, 585, 405, 390, 250, 14); fillStroke(ctx, '#274b73', 0);
  const ep = 1 + Math.floor(clamp(lt / 3.28) * 5.99);
  text(ctx, 'EP ' + ep, 780, 500, 92, '#fff', null, 0);
  ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(625, 600, 310, 16);
  ctx.fillStyle = GRN; ctx.fillRect(625, 600, 310 * clamp(lt / 3.28), 16);
  line(ctx, 780, 680, 780, 740, 12, NAVY); line(ctx, 680, 745, 880, 745, 12, NAVY);
  const fade = clamp(inv(2.2, 3.1, lt));
  appIcon(ctx, 780, 860, 130, CORAL, '▶', 1 - fade * .82);
  if (fade > 0) { ctx.save(); ctx.globalAlpha = fade; text(ctx, 'z z', 860, 760 - fade * 40, 56, NAVY, '#fff', 8); ctx.restore(); }
  drawMilo(ctx, { x: 300, y: 1010, s: 640, t, face: lt < 2.2 ? 'delighted' : 'tired', look: [.8, -.35], lean: .06, hands: [[-.3, -.5], [.3, -.5]] });
  // popcorn
  ctx.save(); ctx.translate(430, 900); ctx.rotate(Math.sin(t * 3) * .05);
  ctx.beginPath(); ctx.moveTo(-52, -30); ctx.lineTo(52, -30); ctx.lineTo(38, 62); ctx.lineTo(-38, 62); ctx.closePath(); fillStroke(ctx, '#fff', 6, NAVY);
  [-30, 0, 30].forEach(xx => line(ctx, xx, -28, xx * .75, 58, 13, CORAL));
  [-34, -8, 20, 42].forEach((xx, i) => { circle(ctx, xx, -44 - (i % 2) * 14, 21); fillStroke(ctx, '#fff3c4', 5, NAVY); });
  ctx.restore();
  drawBill(ctx, { x: 880, y: G, s: 390, t, face: 'half', look: [-.7, -.4] });
}});
// 3 SILENCE pattern interrupt freeze 5.2-8.88
SHOTS.push({ start: 5.2, end: 8.88, tr: 'cut', draw(ctx, lt, t) {
  const freeze = clamp(inv(.9, 1.4, lt)) * clamp(1 - inv(3.1, 3.6, lt));
  livingRoom(ctx, t);
  push(ctx, lt, 3.68, .045);
  calendar(ctx, 740, 600, 330, 400, 1 + Math.floor(clamp(lt / 3.68) * 6.99), (lt * 1.9) % 1);
  if (freeze > 0) { ctx.save(); ctx.globalAlpha = freeze * .32; ctx.fillStyle = '#8fd8ff'; ctx.fillRect(0, 0, W, H); ctx.restore();
    text(ctx, '...', 400, 420, 120, NAVY, '#fff', 12); }
  drawMilo(ctx, { x: 330, y: 1010, s: 640, t: freeze > .5 ? 2 : t, face: 'tired', look: [.7, -.2], lean: .07, hands: [[-.3, -.5], [.3, -.5]] });
  drawBill(ctx, { x: 905, y: G, s: 395, t, face: 'smug', look: [-.7, -.55], hands: [[-.36, -.82], [.36, -.82]] });
}});
// 4 DOING NOTHING 8.88-10.72
SHOTS.push({ start: 8.88, end: 10.72, tr: 'whip', draw(ctx, lt, t) {
  livingRoom(ctx, t);
  push(ctx, lt, 1.84, .06); drift(ctx, t, 3);
  const slide = ease(inv(.5, 1.6, lt));
  drawCard(ctx, lerp(980, 700, slide), 620, 360, 225, -.08, TEAL);
  drawCoin(ctx, lerp(700, 470, slide), 620 - Math.sin(slide * Math.PI) * 90, 62);
  if (slide >= 1) burst(ctx, 470, 620, 120, 10, '#ffd23a', 6);
  drawMilo(ctx, { x: 300, y: 1010, s: 640, t, face: 'tired', look: [.75, -.3], lean: .07, hands: [[-.3, -.5], [.3, -.5]] });
  drawBill(ctx, { x: 880, y: G, s: 400, t, face: 'smug', look: [-.6, -.6], hands: [[-.38, -.86], [.3, -.55]] });
}});
// 5 SURVEY 48% 10.72-16.4 (receipt setup)
SHOTS.push({ start: 10.72, end: 16.4, tr: 'whip', draw(ctx, lt, t) {
  bgRoom(ctx, '#eaf6f4', '#f3d9ae');
  push(ctx, lt, 5.68, .04); drift(ctx, t, 4);
  text(ctx, 'CNET SURVEY 2024', 540, 330, 50, NAVY, '#fff', 8);
  const cols = ['#f4a7b9', '#8fd8ff', '#ffd98a', '#b5e3c8', '#e3b5f0'];
  for (let r = 0; r < 2; r++) for (let i = 0; i < 5; i++) {
    const x = 170 + i * 185, y = 520 + r * 190, lit = (r * 5 + i) < 5;
    const k = backOut(clamp(inv(1.2 + (r * 5 + i) * .22, 1.55 + (r * 5 + i) * .22, lt)));
    if (k <= 0) continue;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.globalAlpha = lit ? 1 : .38;
    circle(ctx, 0, 0, 68); fillStroke(ctx, lit ? CORAL : cols[i], 7, NAVY);
    [-1, 1].forEach(side => { ellipse(ctx, side * 24, -6, 12, 14); ctx.fillStyle = '#fff'; ctx.fill(); circle(ctx, side * 24, -4, 6); ctx.fillStyle = NAVY; ctx.fill(); });
    ctx.beginPath(); ctx.arc(0, 24, 20, .4, Math.PI - .4); ctx.lineWidth = 5; ctx.strokeStyle = NAVY; ctx.lineCap = 'round'; ctx.stroke();
    ctx.restore();
  }
  const pct = Math.round(easeOut(clamp(inv(2.6, 4.2, lt))) * 48);
  text(ctx, pct + '%', 540, 955, 130, CORAL, '#fff', 13);
  drawMilo(ctx, { x: 280, y: G, s: 650, t, face: lt > 3.4 ? 'shocked' : 'thinking', look: [.6, -.6], hands: [[-.26, -.45], [.3, -.8]] });
  drawBill(ctx, { x: 800, y: G, s: 400, t, face: 'smug', look: [-.5, -.7], hands: [[-.38, -.86], [.38, -.86]] });
}});
// 6 FORGOT TO CANCEL 16.4-19.36 stamp beat
SHOTS.push({ start: 16.4, end: 19.36, tr: 'whip', draw(ctx, lt, t) {
  livingRoom(ctx, t);
  push(ctx, lt, 2.96, .055); drift(ctx, t, 4);
  drawPhone(ctx, 700, 660, 360, 680, .03);
  appIcon(ctx, 700, 500, 135, CORAL, '▶');
  rrect(ctx, 575, 640, 250, 92, 46); fillStroke(ctx, '#d8d2c4', 7, NAVY);
  text(ctx, 'CANCEL', 700, 688, 46, '#7a7263', null, 0);
  const x = backOut(clamp(inv(.7, 1.05, lt)));
  if (x > 0) { ctx.save(); ctx.translate(700, 688); ctx.scale(x, x);
    line(ctx, -95, -52, 95, 52, 20, CORAL); line(ctx, 95, -52, -95, 52, 20, CORAL); ctx.restore(); }
  stampBeat(ctx, 885, 940, clamp(inv(1.5, 2.7, lt)), GRN, .72);
  drawMilo(ctx, { x: 320, y: G, s: 690, t, face: 'worried', look: [.8, -.4], hands: [[-.3, -.6], [.3, -.6]] });
  sweat(ctx, 445, 545, 26, clamp(inv(1.0, 1.4, lt)));
  drawBill(ctx, { x: 585, y: G, s: 390, t, face: 'smug', look: [.6, -.5], squash: lt > 2.0 && lt < 2.3 ? -.07 : 0, hands: [[-.3, -.55], [.4, -.9]] });
}});
// 7 NEARLY HALF 19.36-22.32
SHOTS.push({ start: 19.36, end: 22.32, tr: 'whip', draw(ctx, lt, t) {
  bgRoom(ctx, '#fdf3df', '#f3d9ae');
  push(ctx, lt, 2.96, .05); drift(ctx, t, 4);
  // US map-ish blob of dots, half lit
  const R = rng(31);
  for (let i = 0; i < 60; i++) {
    const x = 150 + R() * 780, y = 380 + R() * 380 - Math.abs(x - 540) * .12;
    const lit = i < 29, k = clamp(inv(i * .03, i * .03 + .3, lt));
    if (k <= 0) continue;
    circle(ctx, x, y, 17 * k); fillStroke(ctx, lit ? CORAL : '#c9d4e0', 4, NAVY);
  }
  calendar(ctx, 820, 880, 230, 280, 8, 0);
  drawMilo(ctx, { x: 320, y: G, s: 680, t, face: 'shocked', look: [.7, -.6], hands: [[-.34, -.78], [.34, -.78]] });
  drawBill(ctx, { x: 610, y: G, s: 395, t, face: 'half', look: [.5, -.6], hands: [[-.36, -.82], [.36, -.82]] });
}});
// 8 DAY EIGHT card wakes 22.32-25.36
SHOTS.push({ start: 22.32, end: 25.36, tr: 'whip', draw(ctx, lt, t) {
  bgRoom(ctx, '#2a2340', '#4a3560');
  push(ctx, lt, 3.04, .055); drift(ctx, t, 3);
  calendar(ctx, 330, 560, 320, 390, 8, 0);
  const wake = clamp(inv(1.3, 1.9, lt));
  ctx.save(); ctx.translate(730, 640 + Math.sin(t * 3) * 10); ctx.rotate(-.07 + wake * Math.sin(t * 14) * .02);
  drawCard(ctx, 0, 0, 400, 250, 0, TEAL);
  [-1, 1].forEach(side => { ellipse(ctx, side * 62, -28, 34, 38 * (0.15 + wake * .85)); ctx.fillStyle = '#fff'; ctx.fill();
    if (wake > .4) { circle(ctx, side * 62 - 10, -24, 15); ctx.fillStyle = NAVY; ctx.fill(); } });
  ctx.beginPath(); ctx.arc(0, 52, 42, wake > .4 ? .3 : Math.PI + .5, wake > .4 ? Math.PI - .3 : -.5);
  ctx.lineWidth = 9; ctx.strokeStyle = '#fff'; ctx.lineCap = 'round'; ctx.stroke();
  ctx.restore();
  if (wake > .6) sparkles(ctx, t, [[560, 430, 28], [920, 480, 24]]);
  drawMilo(ctx, { x: 330, y: G, s: 670, t, face: wake > .6 ? 'shocked' : 'tired', look: [.8, -.45], hands: [[-.3, -.6], [.3, -.6]] });
  drawBill(ctx, { x: 855, y: G, s: 395, t, face: 'smug', look: [-.6, -.6], hands: [[-.38, -.86], [.38, -.86]] });
}});
// 9 ALARM fix 25.36-28.0 (silence beat before in audio)
SHOTS.push({ start: 25.36, end: 28.0, tr: 'whip', draw(ctx, lt, t) {
  livingRoom(ctx, t);
  push(ctx, lt, 2.64, .06); drift(ctx, t, 4);
  const ring = clamp(inv(1.5, 1.8, lt)) * clamp(1 - inv(2.3, 2.64, lt));
  ctx.save(); ctx.translate(730, 640); ctx.rotate(Math.sin(t * 26) * .09 * ring);
  circle(ctx, 0, 0, 175); fillStroke(ctx, '#fff8ea', 10, NAVY);
  [-1, 1].forEach(side => { ctx.save(); ctx.translate(side * 128, -148); ctx.rotate(side * .6);
    ellipse(ctx, 0, 0, 62, 40); fillStroke(ctx, CORAL, 7, NAVY); ctx.restore();
    line(ctx, side * 95, 150, side * 135, 215, 14, NAVY); });
  line(ctx, 0, 0, 0, -105, 14, NAVY); line(ctx, 0, 0, 78, 42, 12, NAVY);
  circle(ctx, 0, 0, 17); fillStroke(ctx, CORAL, 5, NAVY);
  ctx.restore();
  if (ring > 0) { ctx.save(); ctx.globalAlpha = ring; [215, 255].forEach(r => { ctx.beginPath(); ctx.arc(730, 640, r, -.7, .7); ctx.lineWidth = 10; ctx.strokeStyle = GRN; ctx.stroke(); }); ctx.restore(); }
  text(ctx, 'DAY 6: CANCEL', 665, 1005, 48, GRN, '#fff', 9);
  drawMilo(ctx, { x: 330, y: G, s: 700, t, face: 'grin', look: [.8, -.5], thumb: lt > 1.5, hands: [[-.26, -.42], [.34, -.82]] });
  drawBill(ctx, { x: 905, y: G, s: 390, t, face: 'happy', look: [-.6, -.6], hands: [[-.38, -.88], [.38, -.88]] });
}});
// 10 FUTURE YOU 28.0-30.56
SHOTS.push({ start: 28.0, end: 30.56, tr: 'whip', draw(ctx, lt, t) {
  livingRoom(ctx, t);
  push(ctx, lt, 2.56, .055); drift(ctx, t, 4);
  const pop = backOut(clamp(inv(.5, 1.0, lt)));
  if (pop > 0) receiptPaper(ctx, 700, 620 + Math.sin(t * 2.4) * 12, 300 * pop, 430 * pop, -.04, backOut(clamp(inv(1.3, 1.65, lt))));
  text(ctx, '$0', 700, 520, 88, GRN, '#fff', 11);
  sparkles(ctx, t, [[520, 400, 30], [880, 460, 25], [850, 800, 22]]);
  drawMilo(ctx, { x: 330, y: G, s: 700, t, face: 'delighted', look: [.8, -.5], thumb: true, hands: [[-.26, -.42], [.34, -.84]] });
  drawBill(ctx, { x: 900, y: G, s: 395, t, face: 'happy', look: [-.6, -.65], hands: [[-.38, -.9], [.3, -.55]] });
}});
// 11 LOOP 30.56-35.0
SHOTS.push({ start: 30.56, end: 35.0, tr: 'whip', draw(ctx, lt, t) {
  livingRoom(ctx, t);
  push(ctx, lt, 4.44, .06); drift(ctx, t, 3);
  drawPhone(ctx, 720, 690, 380, 720, -.04);
  appIcon(ctx, 720, 500, 150, CORAL, '▶');
  calendar(ctx, 720, 815, 240, 290, 6, 0);
  if (lt > 2.6) confetti(ctx, lt - 2.6, 11);
  drawMilo(ctx, { x: 330, y: G, s: 720, t, face: lt > 1.8 ? 'delighted' : 'grin', look: [.85, -.4], thumb: lt > 1.8, hands: [[-.26, -.42], [.34, -.84]] });
  const stampK = clamp(inv(2.7, 3.7, lt));
  drawBill(ctx, { x: 905, y: G, s: 395, t, face: 'happy', look: [-.6, -.55], squash: stampK > .4 && stampK < .75 ? -.07 : 0, hands: [[-.38, -.9], [.38, -.9]] });
  stampBeat(ctx, 600, 985, stampK, GRN, .74);
}});
