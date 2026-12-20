// EP19 Your nose ignores home (Body Receipts) — Quality Bible. Body amber #ffb03a.
window.KEYWORDS = new Set(['nose','ignores','home','guests','smell','apartment','nothing','scent','system','olfactory','adaptation','50%','2','minutes','constant','fade','background','twist','filter','new','smoke','coffee','break','outside','again','receipt']);
window.KW_COLOR = '#ffb03a';
const SHOTS = [];
const G = 1120, AMBER = '#ffb03a';
// shot boundaries = VO line starts (patched after align)
const T = [0.0, 1.608, 4.229, 7.245, 10.229, 13.547, 19.043, 21.419, 24.89, 28.07, 31.44, 34.839, 38.4];
const push = (ctx, lt, dur, amt = .05) => { const k = 1 + amt * easeOut(clamp(lt / dur)); ctx.translate(540, 860); ctx.scale(k, k); ctx.translate(-540, -860); };
const drift = (ctx, t, a = 6) => ctx.translate(Math.sin(t * .9) * a, Math.cos(t * .7) * a * .6);
function entry(ctx, t, open = .85, dark = 0) {
  bgRoom(ctx, dark ? '#4a3b33' : '#fdf3df', dark ? '#6b4a3a' : '#f3d9ae');
  layer(ctx, Math.sin(t * .9) * -7, 0, () => {
    drawDoorway(ctx, 300, G, 340, 780, open, '#c97e4a');
    rrect(ctx, 130, 1062, 340, 58, 14); fillStroke(ctx, CORAL, 7, NAVY);
    text(ctx, 'WELCOME', 300, 1092, 36, '#fff', null, 0);
    // coat hooks + coat + cap
    rrect(ctx, 585, 330, 300, 42, 16); fillStroke(ctx, '#b97a45', 6, NAVY);
    [640, 735, 830].forEach(x => { circle(ctx, x, 351, 15); fillStroke(ctx, MUSTARD, 5, NAVY); });
    ctx.beginPath(); ctx.moveTo(690, 372); ctx.lineTo(780, 372); ctx.lineTo(800, 640); ctx.lineTo(670, 640); ctx.closePath(); fillStroke(ctx, TEAL, 7, NAVY);
    line(ctx, 735, 390, 735, 620, 7, NAVY);
    ctx.beginPath(); ctx.arc(640, 420, 52, Math.PI, 0); ctx.closePath(); fillStroke(ctx, CORAL, 6, NAVY);
    rrect(ctx, 575, 412, 130, 22, 10); fillStroke(ctx, CORAL, 6, NAVY);
    picture(ctx, 905, 300, 140, 175, AMBER);
    circle(ctx, 955, 575, 54); fillStroke(ctx, '#fff8ea', 7, NAVY);
    line(ctx, 955, 575, 955, 538, 8, NAVY); line(ctx, 955, 575, 986, 590, 7, NAVY);
  });
  // shoe rack + shoes (foreground left)
  contactShadow(ctx, 150, 1132, 150);
  rrect(ctx, 35, 1005, 230, 26, 10); fillStroke(ctx, '#b97a45', 6, NAVY);
  [[75, CORAL], [160, TEAL]].forEach(([x, c]) => { ellipse(ctx, x, 985, 52, 24); fillStroke(ctx, c, 6, NAVY); rrect(ctx, x - 52, 950, 58, 42, 12); fillStroke(ctx, c, 6, NAVY); });
  // plant right
  rrect(ctx, 945, 1010, 92, 110, 12); fillStroke(ctx, CORAL, 7, NAVY);
  for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i - 2) * .45; line(ctx, 991, 1015, 991 + Math.cos(a) * 105, 1015 + Math.sin(a) * 105, 11, '#2f9e6e'); circle(ctx, 991 + Math.cos(a) * 112, 1015 + Math.sin(a) * 112, 20); fillStroke(ctx, '#35d07f', 5, NAVY); }
  // keys bowl table
  rrect(ctx, 560, 980, 210, 30, 12); fillStroke(ctx, '#b97a45', 6, NAVY);
  line(ctx, 590, 1010, 580, 1120, 12, NAVY); line(ctx, 740, 1010, 750, 1120, 12, NAVY);
  ctx.beginPath(); ctx.arc(665, 965, 62, .15, Math.PI - .15); ctx.closePath(); fillStroke(ctx, AMBER, 6, NAVY);
  drawKey(ctx, 650, 940, 62, -.4, 1);
}
function scent(ctx, x, y, t, alpha = 1, sc = 1, col = AMBER) {
  if (alpha <= .02) return;
  ctx.save(); ctx.globalAlpha = clamp(alpha); ctx.translate(x, y); ctx.scale(sc, sc);
  for (let i = 0; i < 3; i++) {
    const ox = (i - 1) * 62, ph = t * 2.4 + i * 1.7;
    ctx.beginPath(); ctx.moveTo(ox, 90);
    ctx.bezierCurveTo(ox + 42 * Math.sin(ph), 30, ox - 42 * Math.sin(ph + 1), -40, ox + 18 * Math.sin(ph + 2), -105);
    ctx.lineWidth = 15; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.stroke();
    circle(ctx, ox + 18 * Math.sin(ph + 2), -128, 15); ctx.fillStyle = col; ctx.fill();
    circle(ctx, ox - 30, 10 - ((t * 55 + i * 47) % 130), 9); ctx.fillStyle = CORAL; ctx.fill();
  }
  ctx.restore();
}
function bigNose(ctx, x, y, s, sniff = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (1 + sniff * .04), s * (1 - sniff * .03));
  ctx.beginPath();
  ctx.moveTo(-40, -230); ctx.quadraticCurveTo(60, -120, 105, 10);
  ctx.quadraticCurveTo(150, 105, 70, 145); ctx.quadraticCurveTo(20, 172, -30, 150);
  ctx.quadraticCurveTo(-95, 185, -150, 140); ctx.quadraticCurveTo(-185, 95, -120, 70);
  ctx.quadraticCurveTo(-75, 55, -70, -40); ctx.quadraticCurveTo(-65, -150, -40, -230);
  ctx.closePath(); fillStroke(ctx, SKIN, 11, NAVY);
  ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(120,60,0,.16)'; ctx.fillRect(45, -240, 130, 430); ctx.restore();
  ellipse(ctx, -78, 112, 34, 20, -.35); fillStroke(ctx, '#5a3220', 7, NAVY);
  ellipse(ctx, 48, 128, 28, 17, .3); fillStroke(ctx, '#5a3220', 7, NAVY);
  ctx.beginPath(); ctx.arc(-10, 78, 88, .25, 1.65); ctx.lineWidth = 10; ctx.strokeStyle = 'rgba(29,42,74,.5)'; ctx.lineCap = 'round'; ctx.stroke();
  ctx.restore();
}
function pill(ctx, x, y, str, size = 52, bg = NAVY, fg = '#fff', k = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(Math.max(k, .001), Math.max(k, .001));
  ctx.font = `700 ${size}px Poppins`; const w = ctx.measureText(str).width + 64;
  rrect(ctx, -w / 2, -size * .82, w, size * 1.64, 30); fillStroke(ctx, bg, 8, bg === NAVY ? AMBER : NAVY);
  text(ctx, str, 0, 3, size, fg, null, 0); ctx.restore();
}
function dial(ctx, x, y, r, k) { // k 0=high 1=low
  circle(ctx, x, y, r + 26); fillStroke(ctx, '#fff8ea', 8, NAVY);
  for (let i = 0; i <= 6; i++) { const a = Math.PI * .75 + i * Math.PI * 1.5 / 6;
    line(ctx, x + Math.cos(a) * (r + 2), y + Math.sin(a) * (r + 2), x + Math.cos(a) * (r + 20), y + Math.sin(a) * (r + 20), 9, i < 2 ? CORAL : TEAL); }
  circle(ctx, x, y, r); fillStroke(ctx, AMBER, 9, NAVY);
  const a = Math.PI * (.75 + 1.5 * (1 - k)) + Math.PI; // pointer sweeps down-left as k rises
  const pa = lerp(-.7, 2.35, ease(k));
  line(ctx, x, y, x + Math.cos(pa) * r * .78, y + Math.sin(pa) * r * .78, 20, NAVY);
  circle(ctx, x, y, 26); fillStroke(ctx, NAVY, 6, NAVY);
  text(ctx, 'SMELL', x, y + r + 62, 42, NAVY, '#fff', 7);
}
// 1 HOOK entry, Milo sniffs nothing, scent wisps pulse and fade
SHOTS.push({ start: T[0], end: T[1], tr: 'whip', draw(ctx, lt, t) {
  entry(ctx, t, .25);
  push(ctx, lt, T[1] - T[0], .07); drift(ctx, t, 3);
  scent(ctx, 300, 620, t, .95 - .55 * clamp(lt / 1.4), 1.15);
  scent(ctx, 640, 560, t + 2, .8 - .5 * clamp(lt / 1.4), .9, CORAL);
  drawMilo(ctx, { x: 440, y: G, s: 700, t, face: 'shocked', headTilt: -.08 + Math.sin(t * 6) * .03, look: [Math.sin(t * 5) * .6, -.5], squash: lt < .3 ? Math.sin(lt / .3 * Math.PI) * .05 : 0, hands: [[-.38, -.82], [.38, -.82]] });
  drawBill(ctx, { x: 860, y: G, s: 410, t, face: 'o', look: [-.7, -.6], hands: [[-.36, -.8], [.36, -.8]] });
  hookBanner(ctx, ['YOUR NOSE', 'IGNORES HOME'], AMBER, lt);
}});
// 2 GUEST walks in and smells it instantly
SHOTS.push({ start: T[1], end: T[2], tr: 'whip', draw(ctx, lt, t) {
  entry(ctx, t, clamp(lt / .5));
  push(ctx, lt, T[2] - T[1], .05); drift(ctx, t, 4);
  scent(ctx, 430, 600, t, .95, 1.2);
  scent(ctx, 700, 520, t + 1.5, .75, .9, CORAL);
  const gx = kf(lt, [[0, 300], [1.1, 500], [9, 505]]);
  drawStick(ctx, { x: gx, y: G, s: 660, cols: PAL.purple, hat: 'none', face: { eyes: 'happy', mouth: 'grin', browUp: 1 }, arms: { L: [2.4, .3], R: [2.4, .3] }, legs: lt < 1.1 ? { L: [.45, -.3], R: [-.3, -.5] } : POSE.idle.legs });
  drawMilo(ctx, { x: 765, y: G, s: 660, t, face: 'confused', look: [-.8, -.3], hands: [[-.4, -.62], [.4, -.62]] });
  drawBill(ctx, { x: 915, y: G, s: 340, t, face: 'happy', look: [-.8, -.5], hands: [[-.36, -.84], [.36, -.84]] });
  if (lt > .9) { speechBubble(ctx, 505, 330, 470, 130, gx, 470); text(ctx, 'SMELLS LIKE HOME!', 505, 332, 46, NAVY, null, 0); }
}});
// 3 MILO smells almost nothing, big sniff, gray wisps
SHOTS.push({ start: T[2], end: T[3], tr: 'whip', draw(ctx, lt, t) {
  entry(ctx, t, .15);
  push(ctx, lt, T[3] - T[2], .055); drift(ctx, t, 3);
  const sniff = Math.max(0, Math.sin(lt * 4.2)) ** 2;
  scent(ctx, 360, 600, t, .38, 1.05, '#b9b3a4');
  bigNose(ctx, 285, 510, .72, sniff);
  questionMarks(ctx, 620, 400, t, 3, NAVY);
  drawMilo(ctx, { x: 620, y: G, s: 730, t, face: 'confused', headTilt: -.12 * sniff, look: [-.7, -.4], hands: [[-.3, -.6], [.34, -.86]] });
  drawBill(ctx, { x: 895, y: G, s: 395, t, face: 'half', look: [-.7, -.5], hands: [[-.4, -.62], [.4, -.62]] });
  pill(ctx, 540, 300, 'ALMOST NOTHING', 54, NAVY, '#fff', backOut(clamp(inv(.4, .9, lt))));
}});
// 4 PATTERN INTERRUPT giant volume dial slams down, scent still there
SHOTS.push({ start: T[3], end: T[4], tr: 'cut', draw(ctx, lt, t) {
  bgRoom(ctx, '#2c2c44', '#3d3d5c');
  push(ctx, lt, T[4] - T[3], .06); drift(ctx, t, 4);
  if (lt < .45) burst(ctx, 540, 520, 230 * (1 - lt), 11, AMBER, 4);
  scent(ctx, 210, 620, t, .9, 1.0);
  scent(ctx, 880, 620, t + 2, .9, 1.0, CORAL);
  dial(ctx, 565, 470, 170, clamp(inv(.5, 2.0, lt)));
  pill(ctx, 540, 300, 'STILL THERE', 56, CORAL, '#fff', backOut(clamp(inv(.25, .7, lt))));
  drawMilo(ctx, { x: 290, y: G, s: 670, t, face: 'shocked', look: [.6, -.7], squash: lt < .5 ? -Math.sin(lt / .5 * Math.PI) * .06 : 0, hands: [[-.38, -.82], [.38, -.82]] });
  drawBill(ctx, { x: 815, y: G, s: 405, t, face: 'smug', look: [-.5, -.8], hands: [[-.34, -.7], [.42, -.98]] });
}});
// 5 NAME IT giant nose + scent dots into Bill's brain
SHOTS.push({ start: T[4], end: T[5], tr: 'whip', draw(ctx, lt, t) {
  entry(ctx, t, .2);
  push(ctx, lt, T[5] - T[4], .05); drift(ctx, t, 3);
  bigNose(ctx, 475, 575, .92, Math.max(0, Math.sin(lt * 3.4)) ** 2);
  scent(ctx, 475, 850, t, .85, .95);
  for (let i = 0; i < 4; i++) { const ph = (lt * .55 + i / 4) % 1;
    circle(ctx, lerp(590, 800, ph), lerp(560, 470, ph) + Math.sin(ph * 9) * 26, 15 - ph * 5); ctx.fillStyle = AMBER; ctx.fill(); }
  drawMilo(ctx, { x: 205, y: G, s: 600, t, face: 'thinking', look: [.8, -.6], hands: [[-.26, -.45], [.34, -.86]] });
  drawBill(ctx, { x: 850, y: G, s: 450, t, face: 'smug', look: [-.7, -.6], hands: [[-.38, -.88], [.38, -.88]] });
  pill(ctx, 540, 285, 'OLFACTORY', 60, NAVY, '#fff', backOut(clamp(inv(1.4, 1.9, lt))));
  pill(ctx, 540, 395, 'ADAPTATION', 60, NAVY, AMBER, backOut(clamp(inv(2.2, 2.7, lt))));
}});
// 6 STAMP BEAT often over 50% within 2 minutes
SHOTS.push({ start: T[5], end: T[6], tr: 'whip', draw(ctx, lt, t) {
  bgRoom(ctx, '#fdf3df', '#f3d9ae');
  picture(ctx, 40, 215, 130, 165, AMBER); picture(ctx, 910, 215, 130, 165, TEAL);
  push(ctx, lt, T[6] - T[5], .055); drift(ctx, t, 4);
  const fill = easeOut(clamp(inv(.8, 3.2, lt))) * .62;
  rrect(ctx, 120, 450, 840, 130, 26); fillStroke(ctx, '#fff8ea', 8, NAVY);
  ctx.save(); rrect(ctx, 120, 450, 840, 130, 26); ctx.clip();
  ctx.fillStyle = AMBER; ctx.fillRect(120, 450, 840 * fill, 130);
  ctx.fillStyle = '#e8ddc8'; ctx.fillRect(120 + 840 * .5, 450, 6, 130);
  ctx.restore();
  text(ctx, 'ADAPTATION', 420, 385, 50, NAVY, '#fff', 8);
  circle(ctx, 900, 375, 58); fillStroke(ctx, '#fff8ea', 7, NAVY);
  const ca = lt * 2.6; line(ctx, 900, 375, 900 + Math.sin(ca) * 40, 375 - Math.cos(ca) * 40, 9, CORAL);
  circle(ctx, 900, 375, 10); ctx.fillStyle = NAVY; ctx.fill();
  stampBeat(ctx, 235, 855, clamp(inv(3.6, 4.7, lt)), AMBER, .62);
  drawMilo(ctx, { x: 410, y: G, s: 650, t, face: lt > 2.3 ? 'shocked' : 'thinking', look: [.75, -.6], hands: [[-.3, -.6], [.34, -.84]] });
  drawBill(ctx, { x: 925, y: G, s: 340, t, face: 'smug', look: [-.5, -.7], squash: lt > 4.05 && lt < 4.35 ? -.07 : 0, hands: [[-.3, -.55], [.4, -.92]] });
  const nk = backOut(clamp(inv(2.0, 2.6, lt)));
  ctx.save(); ctx.translate(775, 715); ctx.scale(Math.max(nk, .001), Math.max(nk, .001)); ctx.rotate(.03);
  text(ctx, 'OFTEN OVER', 0, -92, 44, NAVY, '#fff', 8);
  text(ctx, '50%', 0, -5, 118, CORAL, '#fff', 12);
  text(ctx, 'WITHIN 2 MIN', 0, 82, 40, NAVY, '#fff', 8); ctx.restore();
}});
// 7 FADE FAST three time panels, scent thins out
SHOTS.push({ start: T[6], end: T[7], tr: 'whip', draw(ctx, lt, t) {
  bgRoom(ctx, '#fdf3df', '#f3d9ae');
  push(ctx, lt, T[7] - T[6], .04); drift(ctx, t, 3);
  const panels = [[70, '0 MIN', 1, AMBER], [385, '1 MIN', .5, '#d9a85e'], [700, '2 MIN', .16, '#b9b3a4']];
  panels.forEach(([x, lab, a, col], i) => {
    const k = backOut(clamp(inv(i * .45, i * .45 + .4, lt)));
    ctx.save(); ctx.translate(x + 155, 620); ctx.scale(Math.max(k, .001), Math.max(k, .001)); ctx.translate(-155, -320);
    rrect(ctx, 0, 0, 310, 640, 22); fillStroke(ctx, '#fff8ea', 8, NAVY);
    text(ctx, lab, 155, 95, 54, NAVY, '#fff', 7);
    scent(ctx, 155, 400, t + i * 2, a * (0.75 + .25 * Math.sin(t * 3 + i)), 1.25, col);
    if (i === 2) text(ctx, 'FADED', 155, 560, 46, CORAL, '#fff', 7);
    ctx.restore();
  });
  const x = kf(lt, [[0, 240], [2.4, 600], [9, 610]]);
  drawMilo(ctx, { x, y: G + 40, s: 600, t, walk: lt < 2.4 ? lt * 8.5 : 0, face: 'smile', look: [.5, -.45], hands: lt < 2.4 ? undefined : [[-.26, -.45], [.3, -.8]] });
  drawBill(ctx, { x: 905, y: G + 40, s: 370, t, face: 'smug', look: [-.7, -.5], hands: [[-.36, -.84], [.36, -.84]] });
}});
// 8 BACKGROUND filing cabinet, Bill files the home smell away
SHOTS.push({ start: T[7], end: T[8], tr: 'whip', draw(ctx, lt, t) {
  entry(ctx, t, .15);
  push(ctx, lt, T[8] - T[7], .05); drift(ctx, t, 4);
  // cabinet
  rrect(ctx, 640, 360, 340, 560, 20); fillStroke(ctx, TEAL, 9, NAVY);
  [0, 1, 2].forEach(i => { rrect(ctx, 672, 392 + i * 172, 276, 140, 16); fillStroke(ctx, '#17a2ad', 7, NAVY);
    rrect(ctx, 762, 448 + i * 172, 96, 26, 12); fillStroke(ctx, NAVY, 5, NAVY); });
  const fk = easeOut(clamp(inv(.6, 2.9, lt)));
  ctx.save(); ctx.translate(lerp(430, 790, fk), lerp(500, 455, fk)); ctx.rotate(lerp(-.12, 0, fk)); ctx.scale(1 - fk * .3, 1 - fk * .3);
  rrect(ctx, -165, -95, 330, 190, 18); fillStroke(ctx, '#ffd98a', 8, NAVY);
  rrect(ctx, -165, -135, 150, 48, 14); fillStroke(ctx, '#ffd98a', 8, NAVY);
  text(ctx, 'BACKGROUND', 0, -8, 44, NAVY, null, 0);
  scent(ctx, 0, 62, t, .8, .42, CORAL);
  ctx.restore();
  drawMilo(ctx, { x: 350, y: G, s: 700, t, face: 'smile', look: [.7, -.55], hands: [[-.28, -.52], [.34, -.8]] });
  drawBill(ctx, { x: 600, y: G, s: 400, t, face: 'smug', look: [.6, -.7], hands: [[-.34, -.7], [.42, -.95]] });
}});
// 9 TWIST filter lets new smells stand out (silence beat before)
SHOTS.push({ start: T[8], end: T[9], tr: 'cut', draw(ctx, lt, t) {
  entry(ctx, t, .3);
  push(ctx, lt, T[9] - T[8], .06); drift(ctx, t, 3);
  // funnel filter center-top
  ctx.save(); ctx.translate(610, 520);
  ctx.beginPath(); ctx.moveTo(-260, -150); ctx.lineTo(260, -150); ctx.lineTo(70, 60); ctx.lineTo(70, 190); ctx.lineTo(-70, 190); ctx.lineTo(-70, 60); ctx.closePath();
  fillStroke(ctx, 'rgba(20,145,155,.45)', 11, NAVY);
  line(ctx, -260, -150, 260, -150, 14, NAVY);
  ctx.restore();
  scent(ctx, 470, 400, t, .4, .8, '#b9b3a4');
  scent(ctx, 750, 400, t + 2, .35, .8, '#b9b3a4');
  const drop = clamp(inv(1.2, 2.3, lt));
  sparkles(ctx, t, [[610, lerp(430, 760, easeOut(drop)), 34], [540, 640, 22], [690, 640, 22]]);
  circle(ctx, 610, lerp(430, 760, easeOut(drop)), 30); fillStroke(ctx, AMBER, 7, NAVY);
  drawMilo(ctx, { x: 290, y: G, s: 700, t, face: lt < .5 ? 'o' : 'delighted', look: [.4, -.65], squash: lt > .5 && lt < .9 ? Math.sin((lt - .5) / .4 * Math.PI) * .06 : 0, hands: [[-.38, -.86], [.38, -.86]] });
  drawBill(ctx, { x: 800, y: G, s: 415, t, face: 'happy', look: [-.6, -.7], hands: [[-.38, -.9], [.38, -.9]] });
  pill(ctx, 540, 285, 'NEW SMELLS STAND OUT', 50, NAVY, '#fff', backOut(clamp(inv(1.6, 2.1, lt))));
}});
// 10 BREAK THROUGH smoke / spoiled milk / fresh coffee panels
SHOTS.push({ start: T[9], end: T[10], tr: 'whip', draw(ctx, lt, t) {
  bgRoom(ctx, '#fdf3df', '#f3d9ae');
  push(ctx, lt, T[10] - T[9], .045); drift(ctx, t, 4);
  const panels = [[70, 'SMOKE'], [385, 'SPOILED MILK'], [700, 'FRESH COFFEE']];
  panels.forEach(([x, lab], i) => {
    const k = backOut(clamp(inv(i * .85, i * .85 + .45, lt)));
    ctx.save(); ctx.translate(x + 155, 600); ctx.scale(Math.max(k, .001), Math.max(k, .001)); ctx.translate(-155, -300);
    rrect(ctx, 0, 0, 310, 600, 22); fillStroke(ctx, ['#e8e2d4', '#e6f4e4', '#ffe1a8'][i], 8, NAVY);
    text(ctx, lab, 155, 82, i === 0 ? 54 : 40, NAVY, '#fff', 7);
    if (i === 0) { puff(ctx, 155, 330, 105, t, '#cfc9bd', 3, .95); puff(ctx, 110, 240, 70, t, '#e3ded2', 5, .9); }
    if (i === 1) { rrect(ctx, 95, 210, 120, 300, 18); fillStroke(ctx, '#fff', 8, NAVY);
      rrect(ctx, 95, 210, 120, 90, 18); fillStroke(ctx, '#35d07f', 6, NAVY);
      text(ctx, 'MILK', 155, 400, 46, NAVY, null, 0);
      scent(ctx, 155, 170, t, .8, .55, '#35d07f'); }
    if (i === 2) { rrect(ctx, 80, 300, 150, 135, 16); fillStroke(ctx, CORAL, 8, NAVY);
      ctx.beginPath(); ctx.arc(248, 368, 44, -1.2, 1.2); ctx.lineWidth = 13; ctx.strokeStyle = NAVY; ctx.stroke();
      scent(ctx, 155, 250, t, .95, .7, '#b97a45'); }
    if (lt > i * .85 + .5 && lt < i * .85 + 1.1) burst(ctx, 155, 330, 120, 11, AMBER, i + 3);
    ctx.restore();
  });
  drawMilo(ctx, { x: 360, y: G + 30, s: 610, t, face: 'grin', look: [Math.sin(t * 3) * .7, -.6], thumb: lt > 2.0, hands: [[-.26, -.45], [.34, -.84]] });
  drawBill(ctx, { x: 830, y: G + 30, s: 400, t, face: 'happy', look: [-.6, -.6], hands: [[-.38, -.88], [.38, -.88]] });
}});
// 11 STEP OUT, COME BACK home smells again
SHOTS.push({ start: T[10], end: T[11], tr: 'whip', draw(ctx, lt, t) {
  entry(ctx, t, clamp(inv(.2, .9, lt)));
  push(ctx, lt, T[11] - T[10], .05); drift(ctx, t, 3);
  const back = clamp(inv(.9, 2.6, lt));
  scent(ctx, 430, 580, t, .25 + .75 * back, 1.15);
  scent(ctx, 720, 520, t + 2, .15 + .7 * back, .95, CORAL);
  if (back > .6) sparkles(ctx, t, [[430, 420, 28], [700, 380, 24]]);
  const x = kf(lt, [[0, 300], [1.6, 540], [9, 545]]);
  drawMilo(ctx, { x, y: G, s: 720, t, walk: lt < 1.6 ? lt * 8.6 : 0, face: lt > 1.6 ? 'delighted' : 'smile', headTilt: lt > 1.6 ? -.08 : 0, look: [.4, -.5],
    squash: lt > 1.6 && lt < 2.0 ? Math.sin((lt - 1.6) / .4 * Math.PI) * .05 : 0,
    hands: lt < 1.6 ? undefined : [[-.38, -.86], [.38, -.86]], lean: lt < 1.6 ? .05 : 0 });
  drawBill(ctx, { x: 870, y: G, s: 405, t, face: 'happy', look: [-.65, -.5], hands: [[-.38, -.88], [.38, -.88]] });
  pill(ctx, 540, 295, 'IT SMELLS AGAIN', 54, NAVY, '#fff', backOut(clamp(inv(2.4, 2.9, lt))));
}});
// 12 LOOP rhyme with hook framing, brighter, Bill stamps
SHOTS.push({ start: T[11], end: T[12], tr: 'whip', draw(ctx, lt, t) {
  entry(ctx, t, .35);
  push(ctx, lt, T[12] - T[11], .06); drift(ctx, t, 3);
  scent(ctx, 300, 600, t, .9, 1.1);
  scent(ctx, 660, 540, t + 2, .75, .9, CORAL);
  sparkles(ctx, t, [[250, 420, 26], [700, 360, 22]]);
  if (lt > 2.6) confetti(ctx, lt - 2.6, 9);
  drawMilo(ctx, { x: 450, y: G, s: 740, t, face: lt > 1.3 ? 'delighted' : 'grin', look: [.45, -.4], thumb: lt > 1.3, hands: [[-.26, -.42], [.34, -.84]] });
  const stampK = clamp(inv(1.9, 2.9, lt));
  drawBill(ctx, { x: 855, y: G, s: 410, t, face: 'happy', look: [-.6, -.55], squash: stampK > .4 && stampK < .75 ? -.07 : 0, hands: [[-.38, -.9], [.38, -.9]] });
  stampBeat(ctx, 620, 910, stampK, AMBER, .72);
}});
