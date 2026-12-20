// EP12 Tips are creeping everywhere (Pew 2023) — Phase 1 + Quality Bible. Money green.
window.KEYWORDS = new Set(['watching','flips','18%','20%','25%','cashier','announcement','counters','2023','72%','tipping','expected','40%','opposed','24%','defaults','asking','pressure','rule','receipt']);
window.KW_COLOR = '#35d07f';
const SHOTS = [];
const G = 1120, MONEY = '#35d07f';
const push = (ctx, lt, dur, amt = .05) => { const k = 1 + amt * easeOut(clamp(lt / dur)); ctx.translate(540, 860); ctx.scale(k, k); ctx.translate(-540, -860); };
const drift = (ctx, t, a = 6) => ctx.translate(Math.sin(t * .9) * a, Math.cos(t * .7) * a * .6);

// ---------- coffee shop set (layered: menu/lamps bg, counter mid, plants/cups fg) ----------
function cafe(ctx, t, dark = 0) {
  bgRoom(ctx, dark ? '#33413c' : '#fdf3df', dark ? '#4a3a2c' : '#e9cf9f');
  layer(ctx, Math.sin(t * .9) * -7, 0, () => {
    // menu board
    rrect(ctx, 60, 300, 360, 210, 16); fillStroke(ctx, '#23403a', 8, NAVY);
    text(ctx, 'MENU', 240, 348, 48, '#fff8ea', null, 0);
    [[150, 405, 210], [150, 445, 160], [150, 485, 190]].forEach(([x, y, w]) => line(ctx, x, y, x + w, y, 8, 'rgba(255,248,234,.75)'));
    drawCoin(ctx, 372, 405, 24, '$'); drawCoin(ctx, 372, 485, 24, '$');
    // window with awning (right bg)
    rrect(ctx, 760, 300, 270, 300, 16); fillStroke(ctx, '#cdeffd', 8, NAVY);
    line(ctx, 895, 300, 895, 600, 7, NAVY); line(ctx, 760, 450, 1030, 450, 7, NAVY);
    circle(ctx, 965, 365, 34); fillStroke(ctx, '#ffe14d', 5, NAVY);
    for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(787 + i * 54, 300, 27, 0, Math.PI); fillStroke(ctx, i % 2 ? '#fff8ea' : MONEY, 5, NAVY); }
    // shelf of cups
    line(ctx, 470, 430, 720, 430, 12, '#8a5a33');
    [505, 575, 645].forEach((x, i) => { rrect(ctx, x, 382, 44, 48, 7); fillStroke(ctx, [CORAL, TEAL, MUSTARD][i], 5, NAVY); });
    // hanging lamps
    [300, 540, 780].forEach((x, i) => {
      const sw = Math.sin(t * 1.6 + i * 2) * 8;
      line(ctx, x, 120, x + sw, 215, 6, NAVY);
      ctx.beginPath(); ctx.moveTo(x + sw - 52, 262); ctx.lineTo(x + sw, 205); ctx.lineTo(x + sw + 52, 262); ctx.closePath(); fillStroke(ctx, MONEY, 6, NAVY);
      circle(ctx, x + sw, 268, 17); fillStroke(ctx, '#ffe9a8', 4, NAVY);
    });
  });
  // pastry case (left midground)
  contactShadow(ctx, 185, 1128, 150);
  rrect(ctx, 55, 940, 260, 185, 16); fillStroke(ctx, '#bfe8ef', 7, NAVY);
  [105, 185, 265].forEach((x, i) => { circle(ctx, x, 1015, 34); fillStroke(ctx, ['#f6c177', '#f4a7b9', '#c98a4b'][i], 5, NAVY); circle(ctx, x, 1002, 12); ctx.fillStyle = '#fff8ea'; ctx.fill(); });
  line(ctx, 70, 1065, 300, 1065, 8, NAVY);
  // foreground plant corners (below caption band edges kept low/side)
  [[70, 1180], [1010, 1180]].forEach(([x, y], i) => {
    rrect(ctx, x - 42, y - 55, 84, 70, 10); fillStroke(ctx, CORAL, 6, NAVY);
    for (let j = 0; j < 5; j++) { const a = -Math.PI / 2 + (j - 2) * .42 + Math.sin(t * 2 + i + j) * .05;
      ellipse(ctx, x + Math.cos(a) * 52, y - 78 + Math.sin(a) * 52, 17, 46, a + Math.PI / 2); fillStroke(ctx, '#2e9e5b', 4, NAVY); }
  });
}
function counter(ctx, x = 540, y = 1005, w = 860) {
  contactShadow(ctx, x, y + 128, w * .52);
  rrect(ctx, x - w / 2, y, w, 125, 14); fillStroke(ctx, '#8a5a33', 8, NAVY);
  rrect(ctx, x - w / 2 - 18, y - 30, w + 36, 42, 14); fillStroke(ctx, '#f6c177', 8, NAVY);
  for (let i = 0; i < 6; i++) line(ctx, x - w / 2 + 70 + i * (w - 140) / 5, y + 28, x - w / 2 + 70 + i * (w - 140) / 5, y + 100, 6, 'rgba(60,30,10,.35)');
}
function coffeeCup(ctx, x, y, s = 1, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-42, -62); ctx.lineTo(42, -62); ctx.lineTo(32, 58); ctx.lineTo(-32, 58); ctx.closePath(); fillStroke(ctx, '#fff8ea', 6, NAVY);
  rrect(ctx, -48, -84, 96, 26, 9); fillStroke(ctx, MONEY, 6, NAVY);
  rrect(ctx, -38, -22, 76, 34, 8); fillStroke(ctx, '#c98a4b', 5, NAVY);
  drawCoin(ctx, 0, -5, 15, '$');
  ctx.restore();
}
// friendly cashier behind counter (never the villain: kind smile, apron, cap)
function cashier(ctx, x, y, s, t, look = [-.6, .2], shrug = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const bob = Math.sin(t * 2.4) * .008; ctx.translate(0, bob);
  // torso + apron
  const torso = () => { ctx.beginPath(); ctx.roundRect(-.17, -.62, .34, .62, [.09, .09, .04, .04]); };
  torso(); fillStroke(ctx, TEAL, .015, NAVY);
  ctx.beginPath(); ctx.moveTo(-.12, -.5); ctx.lineTo(.12, -.5); ctx.lineTo(.15, 0); ctx.lineTo(-.15, 0); ctx.closePath(); fillStroke(ctx, MONEY, .013, NAVY);
  line(ctx, -.12, -.5, -.05, -.66, .02, MONEY); line(ctx, .12, -.5, .05, -.66, .02, MONEY);
  circle(ctx, 0, -.3, .055); fillStroke(ctx, '#ffd23a', .012, NAVY); text(ctx, '$', 0, -.298, .075, '#8a5a00', null, 0);
  // arms (shrug raises hands)
  [-1, 1].forEach(side => {
    const hx = side * (.3 + shrug * .08), hy = -.34 - shrug * .3;
    const sh = [side * .15, -.56], el = [(sh[0] + hx) / 2 + side * .05, (sh[1] + hy) / 2 + .06 - shrug * .08];
    ctx.beginPath(); ctx.moveTo(...sh); ctx.lineTo(...el); ctx.lineTo(hx, hy);
    ctx.lineWidth = .058; ctx.strokeStyle = TEAL; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
    circle(ctx, hx, hy, .036); fillStroke(ctx, '#8a5632', .011, NAVY);
  });
  // head
  const hy = -.8, hr = .16;
  circle(ctx, 0, hy, hr); fillStroke(ctx, '#c98a5e', .015, NAVY);
  ctx.fillStyle = '#3a2418'; ctx.beginPath(); ctx.arc(0, hy - .02, hr, Math.PI * 1.02, Math.PI * 1.98); ctx.fill();
  circle(ctx, .13, hy - .13, .055); ctx.fill(); // bun
  // cap
  ctx.beginPath(); ctx.arc(0, hy - .045, hr * 1.02, Math.PI, TAU); ctx.closePath(); fillStroke(ctx, MONEY, .013, NAVY);
  rrect(ctx, -.2, hy - .075, .4, .045, .02); fillStroke(ctx, '#1f9d5c', .012, NAVY);
  const blink = blinkAt(t + .7);
  [-1, 1].forEach(side => {
    const ex = side * .06;
    ellipse(ctx, ex, hy + .01, .028, .032 * (1 - blink * .9)); ctx.fillStyle = '#fff'; ctx.fill();
    if (blink < .8) { circle(ctx, ex + look[0] * .012, hy + .01 + look[1] * .012, .014); ctx.fillStyle = NAVY; ctx.fill(); }
    ctx.save(); ctx.translate(ex, hy - .065); ctx.beginPath(); ctx.moveTo(-.03, .004); ctx.quadraticCurveTo(0, -.012, .03, .004);
    ctx.lineWidth = .013; ctx.strokeStyle = '#3a2418'; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore();
  });
  ctx.beginPath(); ctx.arc(0, hy + .055, .045, .45, Math.PI - .45); ctx.lineWidth = .014; ctx.strokeStyle = NAVY; ctx.lineCap = 'round'; ctx.stroke();
  ellipse(ctx, -.1, hy + .06, .032, .018); ellipse(ctx, .1, hy + .06, .032, .018); ctx.fillStyle = 'rgba(242,96,76,.35)'; ctx.fill();
  ctx.restore();
}
// THE tip screen: tablet, ADD A TIP?, 18/20/25 buttons, tiny NO TIP, optional watching eyes
function tipScreen(ctx, x, y, w, h, rot, t, o = {}) {
  const hl = o.hl != null ? o.hl : -1, pop = o.pop || [1, 1, 1], eyes = o.eyes || 0, look = o.look || [-.7, .3];
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  if (o.flipK != null) ctx.scale(Math.max(.08, Math.abs(o.flipK)), 1);
  contactShadow(ctx, 0, h / 2 + 26, w * .42);
  rrect(ctx, -w / 2, -h / 2, w, h, 42); fillStroke(ctx, NAVY, 9, NAVY);
  rrect(ctx, -w / 2 + 22, -h / 2 + 22, w - 44, h - 44, 30); fillStroke(ctx, '#f2fff7', 0);
  text(ctx, 'ADD A TIP?', 0, -h / 2 + h * .14, w * .115, NAVY, null, 0);
  coffeeCup(ctx, 0, -h / 2 + h * .30, w / 520);
  const labels = ['18%', '20%', '25%'];
  labels.forEach((lab, i) => {
    const bx = (i - 1) * w * .30, by = h * .10, bw = w * .27, bh = h * .17, k = backOut(clamp(pop[i]));
    if (k <= 0) return;
    ctx.save(); ctx.translate(bx, by); ctx.scale(k, k);
    const on = i === hl;
    const pulse = on ? 1 + Math.sin(t * 7) * .045 : 1; ctx.scale(pulse, pulse);
    rrect(ctx, -bw / 2, -bh / 2, bw, bh, 24); fillStroke(ctx, on ? MONEY : '#e2f5e9', 7, NAVY);
    text(ctx, lab, 0, 4, bw * .42, on ? '#fff' : NAVY, on ? NAVY : null, on ? 6 : 0);
    ctx.restore();
  });
  // tiny NO TIP, bottom corner (the gag: hard to find)
  rrect(ctx, w * .20, h * .30, w * .24, h * .085, 14); fillStroke(ctx, '#e8e2d4', 5, NAVY);
  text(ctx, 'NO TIP', w * .32, h * .345, w * .052, '#6b6252', null, 0);
  if (o.defaultTag) {
    const k = backOut(clamp(o.defaultTag));
    ctx.save(); ctx.translate(-w * .30, h * .335); ctx.rotate(-.06); ctx.scale(k, k);
    rrect(ctx, -w * .19, -h * .05, w * .38, h * .10, 16); fillStroke(ctx, CORAL, 6, NAVY);
    text(ctx, 'DEFAULT', 0, 3, w * .075, '#fff', NAVY, 5);
    ctx.restore();
  }
  if (eyes > 0) {
    const blink = blinkAt(t + 1.9);
    [-1, 1].forEach(side => {
      const ex = side * w * .16, ey = -h / 2 - 6;
      ctx.save(); ctx.globalAlpha = eyes;
      line(ctx, ex, ey + 26, ex, ey + 58, 9, NAVY);
      ellipse(ctx, ex, ey, w * .085, w * .10 * (1 - blink * .88)); fillStroke(ctx, '#fff', 7, NAVY);
      if (blink < .8) { circle(ctx, ex + look[0] * w * .03, ey + look[1] * w * .035, w * .038); ctx.fillStyle = NAVY; ctx.fill();
        circle(ctx, ex + look[0] * w * .03 - 6, ey + look[1] * w * .035 - 6, w * .013); ctx.fillStyle = '#fff'; ctx.fill(); }
      ctx.restore();
    });
  }
  ctx.restore();
}
function miniScreen(ctx, x, y, s, rot, label, t, k = 1) {
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y + Math.sin(t * 3 + x) * 7); ctx.rotate(rot); ctx.scale(backOut(clamp(k)) * s, backOut(clamp(k)) * s);
  rrect(ctx, -95, -125, 190, 250, 26); fillStroke(ctx, NAVY, 8, NAVY);
  rrect(ctx, -76, -106, 152, 212, 18); fillStroke(ctx, '#f2fff7', 0);
  text(ctx, label, 0, -68, label.length > 7 ? 21 : 34, NAVY, null, 0);
  ['18%', '25%'].forEach((lab, i) => {
    rrect(ctx, -62 + i * 66, -34, 58, 52, 13); fillStroke(ctx, i ? MONEY : '#e2f5e9', 5, NAVY);
    text(ctx, lab, -33 + i * 66, -6, 27, i ? '#fff' : NAVY, i ? NAVY : null, i ? 4 : 0);
  });
  drawCoin(ctx, 0, 62, 30, '$');
  ctx.restore();
}
function crowdHead(ctx, x, y, s, col, look = 0, blink = 0) {
  circle(ctx, x, y, s); fillStroke(ctx, col, 6, NAVY);
  [-1, 1].forEach(side => {
    ellipse(ctx, x + side * s * .36, y - s * .05, s * .17, s * .2 * (1 - blink * .85)); ctx.fillStyle = '#fff'; ctx.fill();
    if (blink < .8) { circle(ctx, x + side * s * .36 + look * s * .07, y - s * .05, s * .085); ctx.fillStyle = NAVY; ctx.fill(); }
  });
  ctx.beginPath(); ctx.arc(x, y + s * .34, s * .3, .4, Math.PI - .4); ctx.lineWidth = 5; ctx.strokeStyle = NAVY; ctx.lineCap = 'round'; ctx.stroke();
}

// 1 HOOK giant watching tip screen + banner
SHOTS.push({ start: 0, end: 1.7, tr: 'whip', draw(ctx, lt, t) {
  cafe(ctx, t); push(ctx, lt, 1.7, .07); drift(ctx, t, 3);
  const lean = kf(lt, [[0, -.10], [.8, -.045], [1.7, -.06]]);
  tipScreen(ctx, 660, 790, 540, 660, lean, t, { hl: 2, eyes: clamp(lt / .4), look: [-.85, .35] });
  drawMilo(ctx, { x: 295, y: G, s: 720, t, face: 'worried', look: [.85, -.25], squash: lt < .3 ? Math.sin(lt / .3 * Math.PI) * .05 : 0, hands: [[-.3, -.6], [.3, -.6]] });
  sweat(ctx, 455, 520, 26, clamp(inv(.5, 1, lt)));
  drawBill(ctx, { x: 968, y: G, s: 340, t, face: 'o', look: [-.8, -.3], hands: [[-.26, -.52], [.36, -.8]] });
  hookBanner(ctx, ['YOUR TIP SCREEN', 'IS WATCHING'], MONEY, lt);
}});
// 2 ONE COFFEE screen flips toward Milo, cashier kind behind counter
SHOTS.push({ start: 1.7, end: 4.15, tr: 'whip', draw(ctx, lt, t) {
  cafe(ctx, t); push(ctx, lt, 2.45, .05); drift(ctx, t, 4);
  cashier(ctx, 655, 1010, 560, t, [-.7, .25]);
  counter(ctx, 690, 1005, 700);
  const cupX = kf(lt, [[0, 760], [1.1, 585], [2.6, 585]]);
  coffeeCup(ctx, cupX, 925, 1.05, Math.sin(t * 5) * .03);
  const flipK = kf(lt, [[0, 1], [1.5, 1], [1.95, 0], [2.4, -1], [2.6, -1]]);
  tipScreen(ctx, 855, 745, 330, 420, .05, t, { hl: lt > 2.4 ? 1 : -1, flipK, eyes: clamp(inv(2.4, 2.6, lt)) * .9, look: [-.85, .3] });
  const x = kf(lt, [[0, 240], [1.2, 370], [2.6, 375]]);
  drawMilo(ctx, { x, y: G, s: 700, t, walk: lt < 1.2 ? lt * 9 : 0, face: lt < 2.4 ? 'smile' : 'worried', look: [.8, -.2], hands: lt < 1.2 ? undefined : [[-.26, -.45], [.34, -.62]] });
  drawBill(ctx, { x: 120, y: G, s: 360, t, face: 'half', look: [.8, -.3] });
}});
// 3 BUTTONS pop 18/20/25, cashier watching over the top
SHOTS.push({ start: 4.15, end: 7.39, tr: 'whip', draw(ctx, lt, t) {
  cafe(ctx, t); push(ctx, lt, 3.24, .07); drift(ctx, t, 3);
  cashier(ctx, 935, 1010, 500, t, [-.8, .45]);
  counter(ctx, 820, 1005, 480);
  const pops = [0, 1, 2].map(i => inv(.25 + i * .38, .65 + i * .38, lt));
  const hl = lt < .7 ? 0 : lt < 1.25 ? 1 : 2;
  tipScreen(ctx, 615, 790, 560, 680, -.03, t, { hl, pop: pops, eyes: 1, look: [-.85, .4] });
  drawMilo(ctx, { x: 268, y: G, s: 710, t, face: 'shocked', look: [.85, -.35], hands: [[-.34, -.78], [.3, -.7]] });
  sweat(ctx, 410, 530, 27, clamp(inv(.4, .9, lt)));
  questionMarks(ctx, 275, 430, t, 3, MONEY);
  drawBill(ctx, { x: 115, y: G, s: 345, t, face: 'o', look: [-.8, -.4], hands: [[-.36, -.8], [.36, -.8]] });
}});
// 4 PUBLIC ANNOUNCEMENT megaphone NO TIP, queue turns (cashier still kind)
SHOTS.push({ start: 7.39, end: 9.6, tr: 'whip', draw(ctx, lt, t) {
  cafe(ctx, t); push(ctx, lt, 2.21, .05); drift(ctx, t, 4);
  const cols = ['#f4a7b9', '#8fd8ff', '#ffd98a', '#b5e3c8'];
  [[128, 482], [262, 432], [648, 432], [798, 482]].forEach(([x, y], i) => {
    const turn = clamp(inv(.6 + i * .3, 1.2 + i * .3, lt));
    crowdHead(ctx, x, y, 57, cols[i], (x < 540 ? 1 : -1) * turn, blinkAt(t + i));
  });
  cashier(ctx, 895, 1010, 500, t, [-.7, .1]);
  counter(ctx, 720, 1005, 640);
  const mk = backOut(clamp(inv(.35, .8, lt)));
  if (mk > 0) {
    ctx.save(); ctx.translate(665, 640); ctx.rotate(-.18 + Math.sin(t * 9) * .03); ctx.scale(mk, mk);
    ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(190, -105); ctx.lineTo(190, 105); ctx.lineTo(0, 34); ctx.closePath(); fillStroke(ctx, CORAL, 8, NAVY);
    ellipse(ctx, 190, 0, 30, 105); fillStroke(ctx, '#fff8ea', 8, NAVY);
    rrect(ctx, -58, -30, 62, 60, 12); fillStroke(ctx, NAVY, 7, NAVY);
    ctx.restore();
    [0, 1, 2].forEach(i => { ctx.save(); ctx.globalAlpha = clamp(1 - ((lt * 1.4 + i * .33) % 1));
      ctx.beginPath(); ctx.arc(880, 610, 55 + ((lt * 1.4 + i * .33) % 1) * 95, -.7, .7); ctx.lineWidth = 11; ctx.strokeStyle = MONEY; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore(); });
  }
  speechBubble(ctx, 430, 358, 430, 130, 480, 500, '#fff');
  text(ctx, 'NO TIP!', 430, 361, 72, CORAL, '#fff', 8);
  drawMilo(ctx, { x: 430, y: G, s: 710, t, face: 'worried', look: [.7, -.45], hands: [[-.3, -.6], [.38, -.72]] });
  drawBill(ctx, { x: 140, y: G, s: 365, t, face: 'half', look: [.8, -.5] });
}});
// 5 INTERRUPT ~9-11s screens pop EVERYWHERE (bakery/taxi/salon/truck)
SHOTS.push({ start: 9.6, end: 12.35, tr: 'cut', draw(ctx, lt, t) {
  cafe(ctx, t, clamp(lt / .35) * .55); push(ctx, lt, 2.75, .06); drift(ctx, t, 4);
  const slam = backOut(clamp(lt / .45));
  tipScreen(ctx, 540, 700, 500 * slam, 610 * slam, 0, t, { hl: 2, eyes: slam, look: [Math.sin(t * 4) * .7, .45] });
  if (lt < .55) burst(ctx, 540, 430, 210 * (1 - lt), 11, MONEY, 4);
  const minis = [[155, 480, 'BAKERY', -.12], [925, 480, 'TAXI', .12], [150, 860, 'SALON', .1], [948, 815, 'FOOD TRUCK', -.1], [540, 300, 'GYM', 0]];
  minis.forEach(([x, y, lab, r], i) => miniScreen(ctx, x, y, lab === 'FOOD TRUCK' ? .82 : .95, r, lab, t, inv(.35 + i * .3, .75 + i * .3, lt)));
  drawMilo(ctx, { x: 330, y: G, s: 680, t, face: 'shocked', look: [.6, -.6], squash: lt < .5 ? -Math.sin(lt / .5 * Math.PI) * .06 : 0, hands: [[-.38, -.82], [.38, -.82]] });
  drawBill(ctx, { x: 800, y: G, s: 368, t, face: 'shocked', look: [-.6, -.6], hands: [[-.4, -.88], [.4, -.88]] });
}});
// 6 PEW 2023 survey clipboard, crowd checks
SHOTS.push({ start: 12.35, end: 16.33, tr: 'whip', draw(ctx, lt, t) {
  cafe(ctx, t); push(ctx, lt, 3.98, .045); drift(ctx, t, 4);
  const cols = ['#f4a7b9', '#8fd8ff', '#ffd98a', '#b5e3c8', '#e3b5f0', '#f9c6a5'];
  cols.forEach((c, i) => crowdHead(ctx, 140 + i * 100, 452 + (i % 2) * 44, 52, c, .5, blinkAt(t + i)));
  cols.forEach((c, i) => { const k = backOut(clamp(inv(.5 + i * .28, .9 + i * .28, lt)));
    if (k > 0) { ctx.save(); ctx.translate(140 + i * 100, 362 + (i % 2) * 44); ctx.scale(k, k);
      circle(ctx, 0, 0, 30); fillStroke(ctx, MONEY, 6, NAVY);
      ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(-4, 11); ctx.lineTo(16, -12); ctx.lineWidth = 9; ctx.strokeStyle = '#fff'; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore(); } });
  // clipboard receipt
  const ck = backOut(clamp(inv(.2, .7, lt)));
  ctx.save(); ctx.translate(775, 790); ctx.rotate(.04); ctx.scale(ck, ck);
  rrect(ctx, -190, -265, 380, 530, 24); fillStroke(ctx, '#fffdf6', 8, NAVY);
  rrect(ctx, -80, -300, 160, 62, 16); fillStroke(ctx, MONEY, 7, NAVY);
  text(ctx, 'PEW', 0, -168, 84, NAVY, null, 0);
  text(ctx, '2023', 0, -88, 72, MONEY, '#fff', 8);
  text(ctx, 'US ADULTS', 0, -8, 46, NAVY, null, 0);
  text(ctx, 'n = 11,945', 0, 58, 44, '#6b6252', null, 0);
  [125, 175, 225].forEach((yy, i) => line(ctx, -130, yy, 130 - i * 34, yy, 10, '#a7b0bf'));
  ctx.restore();
  drawMilo(ctx, { x: 330, y: G, s: 690, t, face: 'thinking', look: [.8, -.4], hands: [[-.26, -.45], [.3, -.78]] });
  drawBill(ctx, { x: 515, y: G, s: 390, t, face: 'smug', look: [.7, -.55], hands: [[-.3, -.55], [.33, -.68]] });
}});
// 7 RECEIPT 72% stamp, expected in more places
SHOTS.push({ start: 16.33, end: 21.77, tr: 'whip', draw(ctx, lt, t) {
  cafe(ctx, t); push(ctx, lt, 5.44, .05); drift(ctx, t, 4);
  const k = easeOut(clamp(inv(.5, 2.2, lt)));
  // track + fill bar (72%)
  rrect(ctx, 365, 470, 500, 120, 34); fillStroke(ctx, '#e8e2d4', 8, NAVY);
  if (k > 0) { ctx.save(); rrect(ctx, 365, 470, 500, 120, 34); ctx.clip(); ctx.fillStyle = MONEY; ctx.fillRect(365, 470, 500 * .72 * k, 120); ctx.restore();
    rrect(ctx, 365, 470, 500, 120, 34); fillStroke(ctx, null, 8, NAVY); }
  text(ctx, '72%', 615, 395, 150, MONEY, '#fff', 14);
  text(ctx, 'EXPECTED IN MORE PLACES', 645, 655, 40, NAVY, '#fff', 8);
  text(ctx, 'THAN 5 YEARS EARLIER', 662, 702, 34, '#6b6252', '#fff', 7);
  // 10 heads, ~7 green
  for (let i = 0; i < 10; i++) {
    const hx = 378 + (i % 5) * 105, hy = 815 + Math.floor(i / 5) * 105;
    const on = i < 7 && lt > .6 + i * .22;
    crowdHead(ctx, hx, hy, 46, on ? '#b5e3c8' : '#e8e2d4', -.4, blinkAt(t + i));
    if (on) { circle(ctx, hx + 34, hy - 36, 19); fillStroke(ctx, MONEY, 5, NAVY);
      ctx.beginPath(); ctx.moveTo(hx + 25, hy - 36); ctx.lineTo(hx + 31, hy - 29); ctx.lineTo(hx + 44, hy - 44); ctx.lineWidth = 7; ctx.strokeStyle = '#fff'; ctx.lineCap = 'round'; ctx.stroke(); }
  }
  stampBeat(ctx, 942, 945, clamp(inv(3.4, 4.6, lt)), MONEY, .62);
  drawMilo(ctx, { x: 250, y: G, s: 670, t, face: lt > 3.4 ? 'shocked' : 'thinking', look: [.85, -.6], hands: [[-.26, -.45], [.3, -.6]] });
  drawBill(ctx, { x: 700, y: G, s: 385, t, face: 'smug', look: [.65, -.6], squash: lt > 4.0 && lt < 4.3 ? -.07 : 0, hands: [[-.3, -.55], [.42, -.94]] });
}});
// 8 40% OPPOSED vs 24% FAVOR suggested amounts
SHOTS.push({ start: 21.77, end: 26.43, tr: 'whip', draw(ctx, lt, t) {
  cafe(ctx, t); push(ctx, lt, 4.66, .05); drift(ctx, t, 4);
  miniScreen(ctx, 540, 400, .78, 0, 'SUGGESTED', t, inv(0, .4, lt));
  const k1 = easeOut(clamp(inv(.4, 1.5, lt))), k2 = easeOut(clamp(inv(1.2, 2.3, lt)));
  // opposed bar
  rrect(ctx, 170, 600, 330, 86, 26); fillStroke(ctx, '#e8e2d4', 7, NAVY);
  if (k1 > 0) { ctx.save(); rrect(ctx, 170, 600, 330, 86, 26); ctx.clip(); ctx.fillStyle = CORAL; ctx.fillRect(170, 600, 330 * k1, 86); ctx.restore(); rrect(ctx, 170, 600, 330, 86, 26); fillStroke(ctx, null, 7, NAVY); }
  text(ctx, '40%', 392, 540, 92, CORAL, '#fff', 11);
  text(ctx, 'OPPOSED', 398, 732, 48, NAVY, '#fff', 8);
  // favor bar (24/40 of opposed width)
  rrect(ctx, 600, 600, 330, 86, 26); fillStroke(ctx, '#e8e2d4', 7, NAVY);
  if (k2 > 0) { ctx.save(); rrect(ctx, 600, 600, 330, 86, 26); ctx.clip(); ctx.fillStyle = MONEY; ctx.fillRect(600, 600, 330 * .6 * k2, 86); ctx.restore(); rrect(ctx, 600, 600, 330, 86, 26); fillStroke(ctx, null, 7, NAVY); }
  text(ctx, '24%', 765, 540, 92, MONEY, '#fff', 11);
  text(ctx, 'FAVOR', 765, 732, 48, NAVY, '#fff', 8);
  drawMilo(ctx, { x: 185, y: G, s: 600, t, face: 'thinking', look: [.6, -.55], hands: [[-.34, -.72], [.26, -.45]] });
  drawBill(ctx, { x: 905, y: G, s: 365, t, face: 'half', look: [-.7, -.55], hands: [[-.38, -.84], [.38, -.84]] });
}});
// 9 TWIST defaults do the asking (silence beat before this shot)
SHOTS.push({ start: 26.43, end: 29.24, tr: 'whip', draw(ctx, lt, t) {
  cafe(ctx, t); push(ctx, lt, 2.81, .07); drift(ctx, t, 3);
  cashier(ctx, 940, 1010, 500, t, [-.6, .1], clamp(inv(.6, 1.1, lt)));
  counter(ctx, 810, 1005, 500);
  tipScreen(ctx, 645, 770, 520, 640, -.04, t, { hl: 1, eyes: 1, look: [-.85, .35], defaultTag: inv(.5, 1.0, lt) });
  // gears turning behind screen = defaults machinery
  [[458, 418, 52], [548, 348, 38]].forEach(([x, y, r], gi) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(t * (gi ? -1.4 : 1.1));
    for (let i = 0; i < 8; i++) { ctx.rotate(TAU / 8); rrect(ctx, -13, -r - 16, 26, 34, 7); fillStroke(ctx, '#9aa3b2', 5, NAVY); }
    circle(ctx, 0, 0, r); fillStroke(ctx, '#c3cad6', 7, NAVY);
    circle(ctx, 0, 0, r * .38); fillStroke(ctx, '#fff8ea', 6, NAVY);
    ctx.restore();
  });
  const bulb = backOut(clamp(inv(1.3, 1.8, lt)));
  if (bulb > 0) { ctx.save(); ctx.translate(238, 362); ctx.scale(bulb, bulb);
    circle(ctx, 0, 0, 46); fillStroke(ctx, '#ffe14d', 7, NAVY);
    rrect(ctx, -20, 38, 40, 30, 8); fillStroke(ctx, NAVY, 6, NAVY);
    burst(ctx, 0, 0, 86, 9, 'rgba(255,225,77,.0)', 3); ctx.restore(); sparkles(ctx, t, [[185, 335, 24], [330, 330, 20]]); }
  drawMilo(ctx, { x: 295, y: G, s: 700, t, face: lt > 1.3 ? 'delighted' : 'thinking', look: [.85, -.4], hands: [[-.26, -.45], [.36, -.8]] });
  drawBill(ctx, { x: 120, y: G, s: 355, t, face: 'smug', look: [.8, -.5], hands: [[-.36, -.84], [.36, -.84]] });
}});
// 10 PRESSURE FEELS PERSONAL nobody asks out loud
SHOTS.push({ start: 29.24, end: 32.44, tr: 'whip', draw(ctx, lt, t) {
  cafe(ctx, t, .35); push(ctx, lt, 3.2, .06); drift(ctx, t, 3);
  // cashier far background, looking away at cups (not asking)
  ctx.save(); ctx.globalAlpha = .8; cashier(ctx, 958, 905, 420, t, [.85, -.5]); ctx.restore();
  tipScreen(ctx, 715, 760, 470, 580, .05, t, { hl: 2, eyes: 1, look: [-.9, .3] });
  // pressure gauge thought bubble
  thoughtBubble(ctx, 385, 332, 102, clamp(inv(.3, .8, lt)), 0, 0);
  const gk = clamp(inv(.5, 1.6, lt));
  ctx.save(); ctx.translate(385, 350);
  ctx.beginPath(); ctx.arc(0, 0, 72, Math.PI, TAU); ctx.lineWidth = 26; ctx.strokeStyle = '#e8e2d4'; ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, 72, Math.PI, Math.PI + Math.PI * .82 * gk); ctx.lineWidth = 26; ctx.strokeStyle = CORAL; ctx.stroke();
  const na = Math.PI + Math.PI * .82 * gk;
  line(ctx, 0, 0, Math.cos(na) * 62, Math.sin(na) * 62, 10, NAVY);
  circle(ctx, 0, 0, 15); fillStroke(ctx, NAVY, 5, NAVY);
  ctx.restore();
  drawMilo(ctx, { x: 340, y: G, s: 710, t, face: 'worried', look: [.85, -.3], hands: [[-.3, -.62], [.3, -.62]] });
  sweat(ctx, 475, 540, 26, clamp(inv(.6, 1.1, lt)));
  drawBill(ctx, { x: 125, y: G, s: 360, t, face: 'half', look: [.8, -.45] });
}});
// 11 DECIDE YOUR RULE card shield before screen flips
SHOTS.push({ start: 32.44, end: 34.79, tr: 'whip', draw(ctx, lt, t) {
  cafe(ctx, t); push(ctx, lt, 2.35, .05); drift(ctx, t, 4);
  cashier(ctx, 935, 1010, 500, t, [-.7, .15]);
  counter(ctx, 800, 1005, 520);
  const flipK = kf(lt, [[0, 1], [1.15, 1], [1.5, 0], [1.85, -1], [2.4, -1]]);
  tipScreen(ctx, 825, 735, 320, 410, .05, t, { hl: 1, flipK, eyes: clamp(inv(1.85, 2.1, lt)), look: [-.85, .3] });
  // MY RULE card held up like a shield (no amount = no finance advice)
  const ck = backOut(clamp(inv(.25, .75, lt)));
  ctx.save(); ctx.translate(590, 700); ctx.rotate(-.05 + Math.sin(t * 3) * .015); ctx.scale(ck, ck);
  rrect(ctx, -150, -195, 300, 390, 26); fillStroke(ctx, '#fffdf6', 8, NAVY);
  rrect(ctx, -150, -195, 300, 92, 26); ctx.fillStyle = MONEY; ctx.fill(); rrect(ctx, -150, -195, 300, 92, 26); fillStroke(ctx, null, 8, NAVY);
  text(ctx, 'MY RULE', 0, -148, 58, '#fff', NAVY, 7);
  [ -40, 30, 100 ].forEach((yy, i) => { line(ctx, -105, yy, 105 - i * 36, yy, 12, '#a7b0bf'); });
  circle(ctx, 92, 138, 42); fillStroke(ctx, MONEY, 7, NAVY);
  ctx.beginPath(); ctx.moveTo(70, 138); ctx.lineTo(86, 154); ctx.lineTo(116, 118); ctx.lineWidth = 13; ctx.strokeStyle = '#fff'; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.restore();
  if (lt > 1.85) sparkles(ctx, t, [[470, 470, 26], [665, 505, 22]]);
  drawMilo(ctx, { x: 330, y: G, s: 700, t, face: lt > 1.85 ? 'grin' : 'smile', look: [.75, -.3], thumb: lt > 1.85, hands: [[-.26, -.45], [.4, -.66]] });
  drawBill(ctx, { x: 125, y: G, s: 365, t, face: 'happy', look: [.8, -.4], hands: [[-.36, -.86], [.36, -.86]] });
}});
// 12 LOOP rhyme with hook, brighter, Bill stamp
SHOTS.push({ start: 34.79, end: 38.15, tr: 'whip', draw(ctx, lt, t) {
  cafe(ctx, t); push(ctx, lt, 3.36, .06); drift(ctx, t, 3);
  tipScreen(ctx, 675, 785, 540, 660, kf(lt, [[0, -.06], [2.2, -.02], [3.9, -.035]]), t, { hl: 1, eyes: 1, look: [-.7, .25] });
  coffeeCup(ctx, 470, 1010, 1.15, Math.sin(t * 4) * .04);
  if (lt > 2.3) confetti(ctx, lt - 2.3, 12);
  drawMilo(ctx, { x: 300, y: G, s: 720, t, face: lt > 1.4 ? 'delighted' : 'grin', look: [.7, -.25], thumb: lt > 1.4, hands: [[-.26, -.42], [.33, -.76]] });
  const stampK = clamp(inv(2.4, 3.4, lt));
  drawBill(ctx, { x: 968, y: G, s: 350, t, face: 'happy', look: [-.65, -.45], squash: stampK > .4 && stampK < .75 ? -.07 : 0, hands: [[-.26, -.52], [.38, -.9]] });
  stampBeat(ctx, 610, 975, stampK, MONEY, .74);
}});
