// EP21 You argue with memories (false / reconstructive memory) — Brain Glitches, sky #8fd8ff.
// 12 shots timed to VO line starts. Caption band y~1250-1420 kept clear.
window.KEYWORDS = new Set(['argue','memories','photo','blue','red','certain','lying','memory','brain','rebuilds','quietly','1995','fake','lost','mall','25%','remembered','confidence','proof','receipt']);
window.KW_COLOR = '#8fd8ff';
const SHOTS = [];
const G = 1120, SKY = '#8fd8ff', PURPLE = '#8b5cf6';
const push = (ctx, lt, dur, amt = .05) => { const k = 1 + amt * easeOut(clamp(lt / dur)); ctx.translate(540, 860); ctx.scale(k, k); ctx.translate(-540, -860); };
const drift = (ctx, t, a = 6) => ctx.translate(Math.sin(t * .9) * a, Math.cos(t * .7) * a * .6);

// ---- family dining room: window, photo wall, pendant lamp, rug, table ----
function dining(ctx, t, warm = 0) {
  bgRoom(ctx, warm ? '#fdeeda' : '#fdf3df', '#eecfa5');
  layer(ctx, Math.sin(t * .9) * -7, 0, () => {
    rrect(ctx, 70, 330, 230, 300, 16); fillStroke(ctx, '#bfe6f8', 8, NAVY);
    line(ctx, 185, 330, 185, 630, 7, NAVY); line(ctx, 70, 480, 300, 480, 7, NAVY);
    circle(ctx, 240, 405, 30); fillStroke(ctx, '#ffe9a8', 5, NAVY);
    picture(ctx, 800, 340, 150, 185, TEAL);
    picture(ctx, 815, 565, 120, 145, CORAL);
  });
  line(ctx, 540, 120, 540, 250, 8, NAVY);
  ctx.beginPath(); ctx.moveTo(465, 330); ctx.lineTo(615, 330); ctx.lineTo(575, 250); ctx.lineTo(505, 250); ctx.closePath();
  fillStroke(ctx, MUSTARD, 7, NAVY);
  ctx.save(); ctx.globalAlpha = .22 + .04 * Math.sin(t * 2.4); circle(ctx, 540, 400, 210); ctx.fillStyle = '#ffe9a8'; ctx.fill(); ctx.restore();
  ellipse(ctx, 540, 1175, 440, 52); fillStroke(ctx, '#f4a7b9', 6, NAVY);
  ellipse(ctx, 540, 1175, 305, 34); ctx.fillStyle = '#f9c6d4'; ctx.fill();
}
function table(ctx, t) {
  contactShadow(ctx, 540, 1145, 400);
  rrect(ctx, 170, 1028, 740, 42, 18); fillStroke(ctx, '#a96f35', 7, NAVY);
  rrect(ctx, 230, 1070, 34, 70, 8); fillStroke(ctx, '#8a5a33', 5, NAVY);
  rrect(ctx, 816, 1070, 34, 70, 8); fillStroke(ctx, '#8a5a33', 5, NAVY);
  [[330, CORAL], [540, TEAL], [750, MUSTARD]].forEach(([x, c]) => {
    ellipse(ctx, x, 1022, 72, 20); fillStroke(ctx, '#fff8ea', 6, NAVY);
    ellipse(ctx, x, 1018, 44, 12); ctx.fillStyle = c; ctx.fill();
  });
  // rewatch detail: tiny purple crayon on the table the whole episode
  ctx.save(); ctx.translate(655, 1006); ctx.rotate(-.25);
  rrect(ctx, -52, -9, 92, 18, 8); fillStroke(ctx, PURPLE, 4, NAVY);
  path(ctx, [[40, -9], [66, 0], [40, 9]]); fillStroke(ctx, '#e8d9b8', 4, NAVY); ctx.restore();
}
// ---- the disputed family photo: kid in a shirt of shirtCol (or split blue/red) ----
function photoFrame(ctx, x, y, w, shirtCol, t, tilt = 0, split = 0) {
  const h = w * .82;
  ctx.save(); ctx.translate(x, y); ctx.rotate(tilt + Math.sin(t * 2.2) * .008);
  contactShadow(ctx, 0, h / 2 + 16, w * .45);
  rrect(ctx, -w / 2, -h / 2, w, h, 18); fillStroke(ctx, '#8a5a33', 9, NAVY);
  rrect(ctx, -w / 2 + 22, -h / 2 + 22, w - 44, h - 44, 10); fillStroke(ctx, '#bfe6f8', 5, NAVY);
  ctx.save(); rrect(ctx, -w / 2 + 22, -h / 2 + 22, w - 44, h - 44, 10); ctx.clip();
  circle(ctx, w * .3, -h * .28, w * .09); ctx.fillStyle = '#ffe9a8'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-w / 2, h / 2); ctx.quadraticCurveTo(0, h * .08, w / 2, h * .3); ctx.lineTo(w / 2, h / 2); ctx.closePath();
  ctx.fillStyle = '#7fc98a'; ctx.fill();
  [[-w * .17, shirtCol], [w * .19, TEAL]].forEach(([kx, col], i) => {
    const ky = h * .34, ks = w * .30;
    line(ctx, kx - ks * .12, ky, kx - ks * .14, ky - ks * .34, ks * .11, NAVY);
    line(ctx, kx + ks * .12, ky, kx + ks * .14, ky - ks * .34, ks * .11, NAVY);
    if (i === 0 && split) {
      ctx.save(); ctx.beginPath(); ctx.roundRect(kx - ks * .26, ky - ks * .78, ks * .26, ks * .48, 8); ctx.clip();
      ctx.fillStyle = '#3a7bd5'; ctx.fillRect(kx - ks * .3, ky - ks * .82, ks * .3, ks * .56); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.roundRect(kx, ky - ks * .78, ks * .26, ks * .48, 8); ctx.clip();
      ctx.fillStyle = CORAL; ctx.fillRect(kx, ky - ks * .82, ks * .3, ks * .56); ctx.restore();
      rrect(ctx, kx - ks * .26, ky - ks * .78, ks * .52, ks * .48, 10); ctx.lineWidth = 6; ctx.strokeStyle = NAVY; ctx.stroke();
      line(ctx, kx, ky - ks * .78, kx, ky - ks * .3, 5, NAVY);
    } else {
      rrect(ctx, kx - ks * .26, ky - ks * .78, ks * .52, ks * .48, 10); fillStroke(ctx, col, 6, NAVY);
    }
    line(ctx, kx - ks * .26, ky - ks * .68, kx - ks * .46, ky - ks * .42, ks * .1, SKIN);
    line(ctx, kx + ks * .26, ky - ks * .68, kx + ks * .46, ky - ks * .92, ks * .1, SKIN);
    circle(ctx, kx, ky - ks * .98, ks * .24); fillStroke(ctx, SKIN, 6, NAVY);
    ctx.fillStyle = '#241a16';
    for (let j = 0; j < 5; j++) { const a = Math.PI * (1.1 + j * .2); circle(ctx, kx + Math.cos(a) * ks * .2, ky - ks * .98 + Math.sin(a) * ks * .21, ks * .075); ctx.fill(); }
    circle(ctx, kx - ks * .08, ky - ks * .98, ks * .028); ctx.fillStyle = NAVY; ctx.fill();
    circle(ctx, kx + ks * .08, ky - ks * .98, ks * .028); ctx.fill();
    ctx.beginPath(); ctx.arc(kx, ky - ks * .9, ks * .09, .4, Math.PI - .4); ctx.lineWidth = 5; ctx.strokeStyle = NAVY; ctx.stroke();
  });
  ctx.restore();
  ctx.restore();
}
// ---- sister: long dark hair, coral sweater (distinct from Milo) ----
function drawSister(ctx, o) {
  const s = o.s || 680, t = o.t || 0;
  ctx.save(); ctx.translate(o.x, o.y);
  ellipse(ctx, 0, 6, s * .2, s * .03); ctx.fillStyle = 'rgba(40,20,30,.2)'; ctx.fill();
  ctx.scale(s * (o.flip || 1), s); ctx.translate(0, Math.sin(t * 2.4 + 1) * .006); ctx.rotate(o.lean || 0);
  [[-.11, 0], [.11, 0]].forEach(([fx, fy], i) => {
    const hip = [i ? .07 : -.07, -.38];
    ctx.beginPath(); ctx.moveTo(...hip); ctx.lineTo((hip[0] + fx) / 2, -.2); ctx.lineTo(fx, fy - .015);
    ctx.lineWidth = .062; ctx.strokeStyle = NAVY; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
    ellipse(ctx, fx + .035, fy - .012, .062, .026); fillStroke(ctx, '#fff', .012, NAVY);
  });
  const torso = () => { ctx.beginPath(); ctx.roundRect(-.165, -.68, .33, .325, [.09, .09, .07, .07]); };
  torso(); fillStroke(ctx, CORAL, .015, NAVY);
  ctx.save(); torso(); ctx.clip(); ctx.fillStyle = 'rgba(120,20,0,.16)'; ctx.fillRect(.07, -.68, .1, .33); ctx.restore();
  const hands = o.hands || [[-.24, -.4], [.24, -.4]];
  hands.forEach(([hx, hy], i) => {
    const sh = [i ? .15 : -.15, -.615], side = i ? 1 : -1;
    const el = [(sh[0] + hx) / 2 + side * .045, (sh[1] + hy) / 2 + .05];
    ctx.beginPath(); ctx.moveTo(...sh); ctx.lineTo(...el); ctx.lineTo(hx, hy);
    ctx.lineWidth = .058; ctx.strokeStyle = CORAL; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
    circle(ctx, hx, hy, .034); fillStroke(ctx, SKIN, .011, NAVY);
  });
  const hy = -.83, hr = .165;
  ctx.save(); ctx.translate(0, hy); ctx.rotate(o.headTilt || 0);
  [-1, 1].forEach(sd => { ctx.beginPath(); ctx.roundRect(sd * hr * .78 - hr * .3, -hr * .95, hr * .6, hr * 2.35, hr * .3); fillStroke(ctx, '#241a16', .014, NAVY); });
  circle(ctx, 0, 0, hr); fillStroke(ctx, SKIN, .015, NAVY);
  ctx.fillStyle = '#241a16';
  ctx.beginPath(); ctx.arc(0, -hr * .28, hr * .98, Math.PI * 1.02, Math.PI * 1.98); ctx.quadraticCurveTo(0, -hr * .55, -hr * .98, -hr * .28); ctx.closePath(); ctx.fill();
  const blink = blinkAt(t + .7), look = o.look || [0, 0], face = o.face || 'smile';
  [-1, 1].forEach(side => {
    const ex = side * .062, ey = .005;
    if (face === 'happy' || face === 'delighted') {
      ctx.beginPath(); ctx.arc(ex, ey + .012, .03, Math.PI * 1.08, Math.PI * 1.92); ctx.lineWidth = .013; ctx.strokeStyle = NAVY; ctx.lineCap = 'round'; ctx.stroke();
    } else {
      ellipse(ctx, ex, ey, .03, .034 * (1 - blink * .9)); ctx.fillStyle = '#fff'; ctx.fill();
      if (blink < .8) { circle(ctx, ex + look[0] * .013, ey + look[1] * .013, .015); ctx.fillStyle = NAVY; ctx.fill(); }
    }
    const ba = face === 'angry' ? side * .45 : face === 'smug' ? side * .18 : face === 'shocked' ? side * -.15 : 0;
    ctx.save(); ctx.translate(ex, -.075); ctx.rotate(ba);
    ctx.beginPath(); ctx.moveTo(-.032, .004); ctx.quadraticCurveTo(0, -.012, .032, .004); ctx.lineWidth = .014; ctx.strokeStyle = '#241a16'; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore();
  });
  const my = .088; ctx.lineWidth = .014; ctx.strokeStyle = NAVY; ctx.lineCap = 'round';
  if (face === 'happy' || face === 'delighted' || face === 'smile') { ctx.beginPath(); ctx.arc(0, my - .035, .042, .45, Math.PI - .45); ctx.stroke(); }
  else if (face === 'o' || face === 'shocked') { ellipse(ctx, 0, my, .026, .036); fillStroke(ctx, '#5a1e24', .01, NAVY); }
  else if (face === 'smug') { ctx.beginPath(); ctx.arc(.012, my - .03, .04, .3, Math.PI * .75); ctx.stroke(); }
  else if (face === 'angry') { ctx.beginPath(); ctx.arc(0, my + .04, .036, Math.PI + .5, -.5); ctx.stroke(); }
  else { line(ctx, -.03, my, .03, my, .014, NAVY); }
  ctx.restore();
  ctx.restore();
}
function bubbleWord(ctx, x, y, word, col, tailX, tailY, k) {
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.translate(-x, -y);
  speechBubble(ctx, x, y, 250, 118, tailX, tailY, '#fff');
  text(ctx, word, x, y + 2, 62, col, null, 0);
  ctx.restore();
}

// 1 HOOK split-shirt photo, Milo vs sister pointing, banner (first frame = thumbnail)
SHOTS.push({ start: 0, end: 1.61, tr: 'whip', draw(ctx, lt, t) {
  dining(ctx, t); push(ctx, lt, 1.54, .06); drift(ctx, t, 3);
  photoFrame(ctx, 540, 735, 420, null, t, 0, 1);
  drawMilo(ctx, { x: 210, y: G, s: 700, t, face: 'shocked', look: [.85, -.3], lean: .05, hands: [[-.3, -.45], [.42, -.78]] });
  drawSister(ctx, { x: 870, y: G, s: 700, t, face: 'angry', look: [-.85, -.3], lean: -.05, hands: [[-.42, -.78], [.3, -.45]] });
  table(ctx, t);
  drawBill(ctx, { x: 540, y: G + 6, s: 330, t, face: 'o', look: [0, -.7], hands: [[-.4, -.85], [.4, -.85]] });
  hookBanner(ctx, ['YOU ARGUE WITH', 'MEMORIES'], SKY, lt);
}});
// 2 BLUE claim: Milo certain, blue thought-photo pops
SHOTS.push({ start: 1.61, end: 4.51, tr: 'whip', draw(ctx, lt, t) {
  dining(ctx, t, 1); push(ctx, lt, 2.82, .05); drift(ctx, t, 4);
  drawMilo(ctx, { x: 330, y: G, s: 720, t, face: 'smug', look: [.7, -.55], hands: [[-.26, -.42], [.4, -.95]] });
  const k = backOut(clamp(inv(.35, .75, lt)));
  if (k > 0) { ctx.save(); ctx.translate(700, 620); ctx.scale(k, k); photoFrame(ctx, 0, 0, 430, '#3a7bd5', t, -.05); ctx.restore(); }
  bubbleWord(ctx, 690, 355, 'BLUE!', '#3a7bd5', 430, 500, backOut(clamp(inv(.8, 1.15, lt))));
  table(ctx, t);
  drawBill(ctx, { x: 140, y: G, s: 365, t, face: 'half', look: [.8, -.5] });
}});
// 3 RED claim: sister louder, red thought-photo, sound rings
SHOTS.push({ start: 4.51, end: 7.19, tr: 'whip', draw(ctx, lt, t) {
  dining(ctx, t, 1); push(ctx, lt, 2.82, .05); drift(ctx, t, 4);
  drawSister(ctx, { x: 750, y: G, s: 730, t, face: 'angry', look: [-.7, -.55], lean: -.06, hands: [[-.42, -.98], [.28, -.42]] });
  const k = backOut(clamp(inv(.3, .7, lt)));
  if (k > 0) { ctx.save(); ctx.translate(380, 620); ctx.scale(k, k); photoFrame(ctx, 0, 0, 430, CORAL, t, .05); ctx.restore(); }
  bubbleWord(ctx, 385, 350, 'RED!!', CORAL, 640, 490, backOut(clamp(inv(.7, 1.05, lt))));
  for (let i = 0; i < 3; i++) {
    const r = 60 + ((t * 160 + i * 55) % 165);
    ctx.save(); ctx.globalAlpha = .55 * (1 - r / 230); ctx.beginPath(); ctx.arc(615, 520, r, Math.PI * .65, Math.PI * 1.35);
    ctx.lineWidth = 13; ctx.strokeStyle = CORAL; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore();
  }
  table(ctx, t);
  drawMilo(ctx, { x: 150, y: G, s: 590, t, face: 'shocked', look: [.85, -.5], hands: [[-.36, -.85], [.36, -.85]] });
}});
// 4 CERTAIN vs CERTAIN: certainty meters both maxed, question marks
SHOTS.push({ start: 7.19, end: 9.94, tr: 'whip', draw(ctx, lt, t) {
  dining(ctx, t); push(ctx, lt, 2.82, .05); drift(ctx, t, 4);
  photoFrame(ctx, 540, 665, 400, null, t, 0, 1);
  drawMilo(ctx, { x: 215, y: G, s: 680, t, face: 'smug', look: [.85, -.35], hands: [[-.28, -.45], [.4, -.8]] });
  drawSister(ctx, { x: 865, y: G, s: 680, t, face: 'smug', look: [-.85, -.35], hands: [[-.4, -.8], [.28, -.45]] });
  [[215, '#3a7bd5'], [865, CORAL]].forEach(([x, c], i) => {
    const k = easeOut(clamp(inv(.3 + i * .35, 1.3 + i * .35, lt)));
    rrect(ctx, x - 115, 330, 230, 46, 23); fillStroke(ctx, '#fff8ea', 6, NAVY);
    rrect(ctx, x - 107, 338, Math.max(30, 214 * k), 30, 15); fillStroke(ctx, c, 0);
    text(ctx, '100% SURE', x, 292, 40, NAVY, '#fff', 7);
  });
  questionMarks(ctx, 540, 400, t, 3, SKY);
  table(ctx, t);
  drawBill(ctx, { x: 540, y: G + 6, s: 325, t, face: 'half', look: [0, -.6], hands: [[-.38, -.8], [.38, -.8]] });
}});
// 5 INTERRUPT (cut): memory is not a video — cracked player, NOT A VIDEO
SHOTS.push({ start: 9.94, end: 12.36, tr: 'cut', draw(ctx, lt, t) {
  bgRoom(ctx, '#e8f4fe', '#f3d9ae'); push(ctx, lt, 2.5, .05); drift(ctx, t, 3);
  if (lt < .5) burst(ctx, 540, 680, 320 * (1 - lt), 12, '#ffd23a', 4);
  const k = backOut(clamp(inv(.05, .45, lt)));
  ctx.save(); ctx.translate(540, 680); ctx.scale(k, k); ctx.rotate(-.03);
  rrect(ctx, -360, -270, 720, 540, 34); fillStroke(ctx, NAVY, 9, NAVY);
  rrect(ctx, -326, -236, 652, 400, 20); fillStroke(ctx, '#274b73', 0);
  path(ctx, [[-70, -150], [130, -36], [-70, 78]]); fillStroke(ctx, '#fff', 8, NAVY);
  ctx.beginPath(); ctx.moveTo(-300, -220); ctx.lineTo(-90, -60); ctx.lineTo(-170, 30); ctx.lineTo(60, 150);
  ctx.lineWidth = 9; ctx.strokeStyle = SKY; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-90, -60); ctx.lineTo(150, -190); ctx.lineTo(300, -120);
  ctx.lineWidth = 7; ctx.stroke();
  rrect(ctx, -326, 196, 652, 40, 20); fillStroke(ctx, '#3a4a6b', 0);
  rrect(ctx, -326, 196, 300, 40, 20); fillStroke(ctx, SKY, 0);
  circle(ctx, -26, 216, 32); fillStroke(ctx, '#fff', 7, NAVY);
  ctx.restore();
  const nk = backOut(clamp(inv(1.0, 1.4, lt)));
  if (nk > 0) { ctx.save(); ctx.translate(540, 1035); ctx.scale(nk, nk); ctx.rotate(-.05);
    rrect(ctx, -280, -58, 560, 116, 24); fillStroke(ctx, CORAL, 8, NAVY);
    text(ctx, 'NOT A VIDEO', 0, 2, 62, '#fff', null, 0); ctx.restore(); }
  drawMilo(ctx, { x: 185, y: G, s: 620, t, face: 'shocked', look: [.8, -.55], squash: lt < .45 ? -Math.sin(lt / .45 * Math.PI) * .06 : 0, hands: [[-.38, -.85], [.38, -.85]] });
  drawBill(ctx, { x: 905, y: G, s: 360, t, face: 'smug', look: [-.7, -.6], hands: [[-.38, -.88], [.38, -.88]] });
}});
// 6 REBUILDS: puzzle pieces assemble the photo, sky pieces fill gaps
SHOTS.push({ start: 12.36, end: 15.73, tr: 'whip', draw(ctx, lt, t) {
  dining(ctx, t); push(ctx, lt, 2.82, .05); drift(ctx, t, 4);
  const cols = ['#3a7bd5', CORAL, SKY, MUSTARD, TEAL, PURPLE];
  for (let i = 0; i < 12; i++) {
    const gx = 340 + (i % 4) * 135, gy = 470 + Math.floor(i / 4) * 135;
    const k = easeOut(clamp(inv(.25 + i * .13, .95 + i * .13, lt)));
    const sx = gx + Math.sin(i * 2.7) * 320 * (1 - k), sy = gy - 260 * (1 - k) + Math.cos(i * 1.9) * 90 * (1 - k);
    ctx.save(); ctx.translate(sx, sy); ctx.rotate((1 - k) * (i % 2 ? .8 : -.8));
    rrect(ctx, -60, -60, 120, 120, 22); fillStroke(ctx, cols[i % 6], 7, NAVY);
    circle(ctx, 0, -60, 24); fillStroke(ctx, cols[i % 6], 6, NAVY);
    ctx.restore();
  }
  if (lt > 2.0) sparkles(ctx, t, [[360, 430, 28], [720, 500, 24], [540, 800, 26]]);
  drawMilo(ctx, { x: 200, y: G, s: 660, t, face: 'thinking', look: [.7, -.7], hands: [[-.26, -.45], [.3, -.75]] });
  drawBill(ctx, { x: 885, y: G, s: 390, t, face: 'happy', look: [-.6, -.65], hands: [[-.4, -.92], [.3, -.5]] });
}});
// 7 1995 BOOKLET: chalkboard, 4 story cards, one fake
SHOTS.push({ start: 15.73, end: 20.04, tr: 'whip', draw(ctx, lt, t) {
  bgRoom(ctx, '#f3e2c2', '#d9b98a'); push(ctx, lt, 3.1, .045); drift(ctx, t, 3);
  layer(ctx, Math.sin(t * .9) * -7, 0, () => {
    rrect(ctx, 90, 290, 900, 300, 18); fillStroke(ctx, '#2f5d50', 9, '#8a5a33');
    text(ctx, '1995', 330, 420, 115, '#e8f5ee', null, 0);
    line(ctx, 160, 500, 560, 500, 7, 'rgba(255,255,255,.6)');
    line(ctx, 160, 548, 470, 548, 7, 'rgba(255,255,255,.45)');
    circle(ctx, 830, 430, 66); fillStroke(ctx, '#fff8ea', 8, NAVY);
    line(ctx, 830, 430, 830, 385, 9, NAVY); line(ctx, 830, 430, 862, 448, 8, NAVY);
  });
  for (let i = 0; i < 4; i++) {
    const x = 275 + i * 172, fake = i === 3;
    const k = backOut(clamp(inv(.5 + i * .4, .9 + i * .4, lt)));
    if (k <= 0) continue;
    ctx.save(); ctx.translate(x, 830); ctx.scale(k, k); ctx.rotate((i - 1.5) * .05);
    rrect(ctx, -82, -118, 164, 236, 14); fillStroke(ctx, fake ? '#ffe3de' : '#fff8ea', 7, fake ? CORAL : NAVY);
    line(ctx, -52, -78, 52, -78, 9, fake ? CORAL : SKY);
    line(ctx, -52, -42, 52, -42, 7, '#a7b0bf'); line(ctx, -52, -12, 34, -12, 7, '#a7b0bf');
    if (fake) {
      ctx.save(); ctx.translate(0, 58); ctx.rotate(-.22);
      rrect(ctx, -68, -34, 136, 68, 12); ctx.lineWidth = 7; ctx.strokeStyle = CORAL; ctx.stroke();
      text(ctx, 'FAKE', 0, 2, 46, CORAL, null, 0); ctx.restore();
    } else {
      ctx.beginPath(); ctx.moveTo(-34, 52); ctx.lineTo(-8, 82); ctx.lineTo(42, 24);
      ctx.lineWidth = 15; ctx.strokeStyle = '#3fae6a'; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
    }
    ctx.restore();
  }
  drawMilo(ctx, { x: 155, y: G, s: 580, t, face: 'thinking', look: [.75, -.5], hands: [[-.26, -.45], [.26, -.55]] });
  drawBill(ctx, { x: 945, y: G, s: 340, t, face: 'smug', look: [-.7, -.55], hands: [[-.38, -.88], [.38, -.88]] });
}});
// 8 LOST IN A MALL: storefronts, small Milo, big sign
SHOTS.push({ start: 20.04, end: 21.78, tr: 'whip', draw(ctx, lt, t) {
  bgRoom(ctx, '#e8f4fe', '#e6d3ae'); push(ctx, lt, 2.5, .05); drift(ctx, t, 4);
  rrect(ctx, 240, 300, 600, 130, 26); fillStroke(ctx, NAVY, 8, NAVY);
  text(ctx, 'MALL', 540, 368, 92, SKY, null, 0);
  [[150, TEAL], [420, CORAL], [690, MUSTARD]].forEach(([x, c]) => {
    rrect(ctx, x, 520, 240, 420, 14); fillStroke(ctx, '#fff8ea', 7, NAVY);
    ctx.beginPath(); ctx.moveTo(x - 14, 560); ctx.lineTo(x + 254, 560); ctx.lineTo(x + 224, 500); ctx.lineTo(x + 16, 500); ctx.closePath();
    fillStroke(ctx, c, 6, NAVY);
    rrect(ctx, x + 32, 610, 176, 200, 10); fillStroke(ctx, '#bfe6f8', 6, NAVY);
    rrect(ctx, x + 82, 835, 76, 105, 8); fillStroke(ctx, c, 6, NAVY);
  });
  const mx = kf(lt, [[0, 330], [1.4, 540], [2.5, 545]]);
  drawMilo(ctx, { x: mx, y: G, s: 470, t, face: 'worried', look: [Math.sin(t * 3) * .8, -.3], walk: lt < 1.4 ? lt * 9 : 0, hands: [[-.34, -.7], [.34, -.7]] });
  sweat(ctx, mx + 95, 760, 24, clamp(inv(.6, 1.1, lt)));
  questionMarks(ctx, mx, 690, t, 3, CORAL);
  drawBill(ctx, { x: 925, y: G, s: 350, t, face: 'o', look: [-.7, -.45], hands: [[-.38, -.85], [.38, -.85]] });
}});
// 9 25% RECEIPT: 24 people dots, 6 highlighted, stamp
SHOTS.push({ start: 21.78, end: 25.2, tr: 'whip', draw(ctx, lt, t) {
  bgRoom(ctx, '#e8f4fe', '#f3d9ae'); push(ctx, lt, 3.1, .045); drift(ctx, t, 4);
  text(ctx, 'REMEMBERED THE FAKE STORY', 540, 345, 46, NAVY, '#fff', 8);
  for (let i = 0; i < 24; i++) {
    const x = 255 + (i % 6) * 114, y = 490 + Math.floor(i / 6) * 118;
    const hot = i < 6;
    const k = backOut(clamp(inv(.3 + i * .045, .6 + i * .045, lt)));
    if (k <= 0) continue;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    circle(ctx, 0, -26, 27); fillStroke(ctx, hot ? CORAL : '#cfd6e4', 6, NAVY);
    ctx.beginPath(); ctx.arc(0, 52, 38, Math.PI, TAU); ctx.closePath(); fillStroke(ctx, hot ? CORAL : '#cfd6e4', 6, NAVY);
    if (hot) { circle(ctx, -9, -30, 4); ctx.fillStyle = NAVY; ctx.fill(); circle(ctx, 9, -30, 4); ctx.fill();
      ctx.beginPath(); ctx.arc(0, -16, 10, .4, Math.PI - .4); ctx.lineWidth = 4; ctx.strokeStyle = NAVY; ctx.stroke(); }
    ctx.restore();
  }
  const pk = backOut(clamp(inv(1.55, 1.95, lt)));
  if (pk > 0) { ctx.save(); ctx.translate(540, 1010); ctx.scale(pk, pk); ctx.rotate(-.04);
    rrect(ctx, -250, -66, 500, 132, 28); fillStroke(ctx, NAVY, 8, NAVY);
    text(ctx, '6 OF 24 = 25%', 0, 2, 64, SKY, null, 0); ctx.restore(); }
  const stampK = clamp(inv(2.15, 3.0, lt));
  drawMilo(ctx, { x: 185, y: G, s: 620, t, face: 'shocked', look: [.8, -.55], hands: [[-.36, -.85], [.36, -.85]] });
  drawBill(ctx, { x: 915, y: G, s: 375, t, face: 'smug', look: [-.6, -.55], squash: stampK > .4 && stampK < .75 ? -.07 : 0, hands: [[-.38, -.9], [.38, -.9]] });
  stampBeat(ctx, 755, 755, stampK, SKY, .52);
}});
// 10 TWIST (silence beat before): not every memory is fake
SHOTS.push({ start: 25.2, end: 27.66, tr: 'whip', draw(ctx, lt, t) {
  dining(ctx, t, 1); push(ctx, lt, 2.5, .055); drift(ctx, t, 3);
  photoFrame(ctx, 575, 655, 480, PURPLE, t, -.02);
  const nk = backOut(clamp(inv(.55, .95, lt)));
  if (nk > 0) { ctx.save(); ctx.translate(575, 1005); ctx.scale(nk, nk); ctx.rotate(-.04);
    rrect(ctx, -300, -56, 600, 112, 24); fillStroke(ctx, NAVY, 8, NAVY);
    text(ctx, 'NOT ALL FAKE', 0, 2, 60, '#fff', null, 0); ctx.restore(); }
  drawMilo(ctx, { x: 270, y: G, s: 670, t, face: lt > 1.2 ? 'o' : 'thinking', look: [.75, -.5], hands: [[-.26, -.45], [.3, -.7]] });
  drawBill(ctx, { x: 125, y: G, s: 340, t, face: 'smug', look: [.7, -.55], headTilt: Math.sin(t * 5) * .06, hands: [[-.36, -.8], [.36, -.8]] });
}});
// 11 CONFIDENCE != PROOF: check the photo — shirt was purple, both wrong
SHOTS.push({ start: 27.66, end: 31.0, tr: 'whip', draw(ctx, lt, t) {
  dining(ctx, t, 1); push(ctx, lt, 3.1, .05); drift(ctx, t, 4);
  const reveal = clamp(inv(2.0, 2.45, lt));
  photoFrame(ctx, 540, 640, 460, reveal > .5 ? PURPLE : null, t, 0, reveal > .5 ? 0 : 1);
  if (reveal > 0 && reveal < 1) burst(ctx, 470, 640, 200 * reveal, 11, '#ffd23a', 6);
  const mx = kf(lt, [[0, 330], [1.4, 480], [2.4, 620], [3.34, 640]]);
  ctx.save(); ctx.translate(mx, 640 + Math.sin(t * 3) * 26);
  circle(ctx, 0, 0, 105); ctx.lineWidth = 20; ctx.strokeStyle = NAVY; ctx.stroke();
  ctx.save(); ctx.globalAlpha = .18; circle(ctx, 0, 0, 95); ctx.fillStyle = SKY; ctx.fill(); ctx.restore();
  line(ctx, 74, 74, 165, 165, 34, '#8a5a33'); line(ctx, 74, 74, 165, 165, 20, '#a96f35');
  ctx.restore();
  if (reveal > .5) { const pk = backOut(clamp(inv(2.55, 2.9, lt)));
    ctx.save(); ctx.translate(540, 950); ctx.scale(pk, pk); ctx.rotate(-.04);
    rrect(ctx, -320, -56, 640, 112, 24); fillStroke(ctx, PURPLE, 8, NAVY);
    text(ctx, 'IT WAS PURPLE', 0, 2, 60, '#fff', null, 0); ctx.restore(); }
  drawMilo(ctx, { x: 205, y: G, s: 650, t, face: reveal > .5 ? 'shocked' : 'thinking', look: [.8, -.5], hands: reveal > .5 ? [[-.36, -.85], [.36, -.85]] : [[-.26, -.45], [.3, -.7]] });
  drawSister(ctx, { x: 875, y: G, s: 650, t, face: reveal > .5 ? 'shocked' : 'smug', look: [-.8, -.5], hands: reveal > .5 ? [[-.36, -.85], [.36, -.85]] : [[-.4, -.8], [.28, -.45]] });
  table(ctx, t);
}});
// 12 LOOP: hook framing, both laughing at purple photo, Bill stamps
SHOTS.push({ start: 31.0, end: 34.22, tr: 'whip', draw(ctx, lt, t) {
  dining(ctx, t, 1); push(ctx, lt, 3.1, .06); drift(ctx, t, 3);
  photoFrame(ctx, 540, 700, 430, PURPLE, t, 0);
  drawMilo(ctx, { x: 210, y: G, s: 700, t, face: lt > 1.0 ? 'delighted' : 'grin', look: [.6, -.35], thumb: lt > 1.0, hands: [[-.26, -.42], [.34, -.84]] });
  drawSister(ctx, { x: 870, y: G, s: 700, t, face: lt > 1.0 ? 'delighted' : 'happy', look: [-.6, -.35], hands: [[-.34, -.84], [.26, -.42]] });
  table(ctx, t);
  if (lt > 2.2) confetti(ctx, lt - 2.2, 21);
  const stampK = clamp(inv(1.8, 2.8, lt));
  drawBill(ctx, { x: 540, y: G + 6, s: 345, t, face: 'happy', look: [0, -.6], squash: stampK > .4 && stampK < .75 ? -.07 : 0, hands: [[-.38, -.9], [.38, -.9]] });
  stampBeat(ctx, 720, 920, stampK, SKY, .55);
  sparkles(ctx, t, [[380, 470, 26], [710, 520, 22]]);
}});
