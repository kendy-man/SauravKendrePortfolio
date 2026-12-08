// @ts-nocheck
/* Case study trailers, ported from the live site (kendyux.online, site/index.html "SCENE 08").
   Each case is five notebook pages: the setting, the problem, my part, what I did, the result,
   plus a title page. A page is a list of pen strokes drawn while that chapter's caption shows.
   Pages are authored in a 1600 x 900 space. The drawing code below is copied as is; only the
   take-home name changed (LoremIQ -> MaxIQ), and the exports at the bottom are new. */
const INK = '#23292C', PEN = '#5A646B', AMB = '#B87708', RED = '#C8452F', HAND = 'Caveat,"Segoe Print","Bradley Hand",cursive';
class Pg {
  constructor() { this.s = []; this.t = 0; this.hold = null; }
  add(o, d) { o.t0 = this.t; o.d = d; this.s.push(o); if (this.hold == null) this.t += d; else this.hold = Math.max(this.hold, this.t + d); return this; }
  par(fn) { if (this.hold != null) { fn(this); return this; } this.hold = this.t; fn(this); this.t = this.hold; this.hold = null; return this; }
  line(x1, y1, x2, y2, o = {}) { return this.add({ k: 'l', a: [x1, y1, x2, y2], c: o.c || INK, w: o.w || 3 }, o.d || Math.max(.16, Math.hypot(x2 - x1, y2 - y1) / 1500)); }
  rect(x, y, w, h, o = {}) { return this.add({ k: 'r', a: [x, y, w, h], c: o.c || INK, w: o.w || 3 }, o.d || .5); }
  ell(cx, cy, rx, ry, o = {}) { return this.add({ k: 'e', a: [cx, cy, rx, ry], c: o.c || INK, w: o.w || 3, half: o.half || 0 }, o.d || .45); }
  dot(cx, cy, r, o = {}) { return this.add({ k: 'd', a: [cx, cy, r], c: o.c || INK }, o.d || .1); }
  text(x, y, str, o = {}) { return this.add({ k: 't', a: [x, y], str, s: o.s || 40, c: o.c || INK, b: o.b ? 1 : 0, al: o.al || 'l' }, o.d || (.18 + str.length * .028)); }
  arrow(x1, y1, x2, y2, o = {}) { return this.add({ k: 'a', a: [x1, y1, x2, y2], c: o.c || INK, w: o.w || 3 }, o.d || .38); }
  scrib(x, y, w, h, o = {}) { return this.add({ k: 's', a: [x, y, w, h], c: o.c || RED, w: o.w || 3 }, o.d || .4); }
  note(x, y, str, o = {}) { const s = o.s || 40; str.split('\n').forEach((ln, i) => this.text(x, y + i * s * 1.08, ln, o)); return this; }
  under(x, y, w, o = {}) { return this.line(x, y, x + w, y + 5, { c: o.c || AMB, w: o.w || 5, d: .28 }); }
  box(x, y, w, h, label, o = {}) { this.rect(x, y, w, h, o); if (label) { const s = o.s || 38, ls = label.split('\n'); ls.forEach((ln, i) => this.text(x + w / 2, y + h / 2 + s * .32 - (ls.length - 1) * s * .54 + i * s * 1.08, ln, { s, c: o.tc || o.c || INK, al: 'c' })); } return this; }
  win(x, y, w, h, title, rows = 0, o = {}) { const c = o.c || INK; this.rect(x, y, w, h, { c }); this.line(x, y + 58, x + w, y + 58, { c, w: 2.4 }); if (title) this.text(x + 20, y + 42, title, { s: 36, c }); for (let i = 1; i <= rows; i++) { const yy = y + 58 + (h - 58) * i / (rows + 1); this.line(x + 26, yy, x + w - 26, yy, { c: PEN, w: 2 }); } return this; }
  phone(x, y, w, h, o = {}) { this.rect(x, y, w, h, o); return this.line(x + w * .38, y + 16, x + w * .62, y + 16, { c: o.c || INK, w: 3, d: .1 }); }
  person(x, y, label, o = {}) { const k = o.sc || 1, c = o.c || INK; this.par(p => { p.ell(x, y, 21 * k, 23 * k, { c, d: .3 }); p.line(x, y + 23 * k, x, y + 92 * k, { c, d: .3 }); p.line(x - 34 * k, y + 52 * k, x + 34 * k, y + 52 * k, { c, d: .3 }); p.line(x, y + 92 * k, x - 27 * k, y + 148 * k, { c, d: .3 }); p.line(x, y + 92 * k, x + 27 * k, y + 148 * k, { c, d: .3 }); }); if (label) this.note(x, y + 148 * k + 42, label, { s: o.s || 34, c: o.lc || PEN, al: 'c' }); return this; }
  bubble(x, y, w, h, str, o = {}) { const c = o.c || PEN; this.rect(x, y, w, h, { c, w: 2.6, d: .35 }); this.par(p => { p.line(x + 34, y + h, x + 18, y + h + 24, { c, w: 2.6, d: .15 }); p.line(x + 18, y + h + 24, x + 62, y + h, { c, w: 2.6, d: .15 }); }); const s = o.s || 38, ls = str.split('\n'); ls.forEach((ln, i) => this.text(x + 22, y + h / 2 + s * .32 - (ls.length - 1) * s * .54 + i * s * 1.08, ln, { s, c: o.tc || (o.c ? o.c : INK) })); return this; }
  chain(x, y, labels, o = {}) { const w = o.w || 220, h = o.h || 100, g = o.gap || 80; labels.forEach((l, i) => { const bx = x + i * (w + g); if (i) this.arrow(bx - g + 10, y + h / 2, bx - 10, y + h / 2, { c: AMB }); this.box(bx, y, w, h, l, { s: o.s, c: o.c }); }); return this; }
  grid(x, y, w, h, cols, rows, o = {}) { this.rect(x, y, w, h, o); return this.par(p => { for (let i = 1; i < rows; i++) p.line(x, y + h * i / rows, x + w, y + h * i / rows, { c: PEN, w: 2, d: .3 }); for (let i = 1; i < cols; i++) p.line(x + w * i / cols, y, x + w * i / cols, y + h, { c: PEN, w: 2, d: .3 }); }); }
  dots(x, y, n, o = {}) { const g = o.gap || 50, per = o.per || n; for (let i = 0; i < n; i++) this.ell(x + (i % per) * g, y + Math.floor(i / per) * (o.rg || g), o.r || 14, o.r || 14, { c: o.c, d: .12, w: 3 }); return this; }
  cross(cx, cy, r, o = {}) { const c = o.c || RED, w = o.w || 4; this.line(cx - r, cy - r, cx + r, cy + r, { c, w, d: .13 }); return this.line(cx + r, cy - r, cx - r, cy + r, { c, w, d: .13 }); }
  check(x, y, r, o = {}) { const c = o.c || AMB; this.line(x - r, y, x - r * .3, y + r * .7, { c, w: 4.5, d: .1 }); return this.line(x - r * .3, y + r * .7, x + r, y - r * .8, { c, w: 4.5, d: .16 }); }
  list(x, y, items, o = {}) { const s = o.s || 42, g = o.gap || s * 1.6; items.forEach((it, i) => { const yy = y + i * g, my = yy - s * .28; if (o.mark === 'check') this.check(x + 16, my, 18); else if (o.mark === 'cross') this.cross(x + 16, my, 15); else this.line(x, my, x + 26, my, { c: PEN, w: 3, d: .1 }); this.note(x + 54, yy, it, { s, c: o.c || INK }); }); return this; }
  stat(x, y, val, label, o = {}) { const s = o.s || 130; this.text(x, y, val, { s, b: 1, d: .7 }); this.add({ k: 'u', a: [x, y + s * .15], ref: { str: val, s }, c: AMB, w: 5 }, .28); if (label) this.note(x + 4, y + s * .15 + 52, label, { s: 42, c: PEN }); return this; }
  papers(x, y, w, h, n) { for (let i = n - 1; i >= 0; i--) this.rect(x + i * 14, y + i * 12, w, h, { c: i ? PEN : INK, w: i ? 2.2 : 3, d: .25 }); return this; }
  lock(x, y, o = {}) { const c = o.c || RED; this.rect(x, y, 40, 32, { c, d: .2 }); return this.ell(x + 20, y, 13, 17, { c, half: 1, d: .2 }); }
  tri(x, y, r, o = {}) { const c = o.c || INK; return this.par(p => { p.line(x - r * .6, y - r, x + r, y, { c, d: .2 }); p.line(x + r, y, x - r * .6, y + r, { c, d: .2 }); p.line(x - r * .6, y + r, x - r * .6, y - r, { c, d: .2 }); }); }
  clock(cx, cy, r, o = {}) { this.ell(cx, cy, r, r, o); this.line(cx, cy, cx, cy - r * .62, { c: o.c || INK, d: .12 }); return this.line(cx, cy, cx + r * .45, cy + r * .2, { c: o.c || INK, d: .12 }); }
}

/* Two pages every case shares: who I was on it, and what came of it. */
const rolePage = (me, team, time) => p => {
  p.person(250, 290, '', { sc: 1.5 }); p.text(250, 572, 'me', { s: 46, c: AMB, al: 'c', b: 1 });
  p.note(400, 330, me, { s: 60, b: 1 }); p.under(400, 330 + (me.split('\n').length - 1) * 65 + 20, 430);
  if (time) { p.clock(1300, 250, 60, { c: PEN }); p.text(1300, 372, time, { s: 44, c: PEN, al: 'c' }); }
  if (team.length) { p.text(400, 575, 'with', { s: 40, c: PEN }); team.forEach((t, i) => p.person(540 + i * 250, 590, t, { sc: .62, s: 32 })); }
  else p.note(400, 575, 'no team on this one.\njust the brief and its sample data', { s: 40, c: PEN });
};
const resultPage = (stats, lines, tail) => p => {
  const pos = [[130, 330, 150], [130, 640, 118], [820, 640, 118]];
  (stats || []).forEach((s, i) => p.stat(pos[i][0], pos[i][1], s[0], s[1], { s: pos[i][2] }));
  if (lines) p.list(140, 300, lines, { s: 60, gap: 150, mark: 'check' });
  if (tail) p.note(tail[0], tail[1], tail[2], { s: 44, c: RED });
};
const titlePage = title => p => { p.add({ k: 'T', str: title, c: INK }, 1); p.add({ k: 'TU', str: title, c: AMB, w: 6 }, .35); p.text(800, 720, 'open the case file →', { s: 54, c: PEN, al: 'c' }); };

const SKETCH = {
'invoicing-0-to-1': [
  p => { p.text(110, 190, 'LogiNext', { s: 64, b: 1 }); p.text(345, 190, 'the dispatch tool', { s: 40, c: PEN }); p.win(110, 230, 600, 420, 'orders + trips', 2);
    p.person(900, 250, 'a client'); p.bubble(990, 170, 450, 100, '"can you add invoicing?"'); p.arrow(880, 520, 700, 590, { c: AMB });
    p.box(150, 556, 520, 80, 'invoicing, built in', { c: AMB, s: 40 }); p.note(900, 600, '+ tax\n+ e-invoicing (IRN)\n+ e-way bills', { s: 46, c: AMB }); },
  p => { [200, 330, 460, 590].forEach(x => { p.person(x, 300, '', { sc: .9 }); p.text(x, 255, '?', { s: 70, c: RED, al: 'c', b: 1 }); });
    p.note(140, 560, 'finance was new\nto all of us', { s: 52 });
    p.text(900, 190, '10 days', { s: 46, c: PEN }); p.grid(900, 215, 520, 208, 5, 2); p.ell(1368, 371, 62, 58, { c: RED, w: 4 });
    p.text(900, 510, 'designs due on day 10', { s: 50, c: RED }); p.text(900, 575, 'backend is waiting', { s: 40, c: PEN }); },
  rolePage('sole product designer', ['4 PMs', '4 developers', 'VP of Product'], '10 days'),
  p => { p.text(110, 180, '1. learn the domain', { s: 46 }); p.rect(110, 215, 130, 96); p.line(175, 215, 175, 311, { c: PEN }); p.text(270, 280, 'in 2 days', { s: 50, c: AMB, b: 1 });
    p.text(860, 180, '2. cut the scope', { s: 46 }); p.papers(860, 215, 130, 96, 3); p.cross(925, 263, 34); p.text(1060, 280, 'only what users need', { s: 40, c: PEN });
    p.text(110, 470, '3. six modules, one chain', { s: 46 }); p.chain(110, 510, ['tax', 'invoice', 'IRN', 'e-way bill'], { w: 250, h: 110, gap: 90, s: 44 });
    p.text(110, 700, 'every document stands on the one before it', { s: 40, c: PEN }); },
  resultPage([['10 days', 'blank page → first handoff'], ['6', 'modules shipped, UAT passed'], ['live', 'in production']])
],
'maxiq-revenue-workspace': [
  p => { p.text(110, 190, 'MaxIQ', { s: 64, b: 1 }); p.text(330, 190, 'a design take-home', { s: 40, c: PEN });
    p.papers(120, 250, 280, 360, 2); p.text(150, 310, 'the brief', { s: 44 }); [370, 430, 490].forEach(y => p.line(150, y, 360, y, { c: PEN, w: 2 }));
    p.arrow(450, 430, 570, 430, { c: AMB }); [0, 1, 2].forEach(i => p.win(600 + i * 300, 300, 270, 190, String(i + 1), 1));
    p.text(600, 570, 'a revenue workspace for a sales team', { s: 50 }); p.text(600, 632, 'asked for: 3 screens', { s: 42, c: AMB }); },
  p => { p.person(200, 230, 'the rep'); p.bubble(300, 170, 470, 96, '"which deals do I touch today?"', { s: 34 });
    p.person(200, 520, 'her manager'); p.bubble(300, 460, 470, 96, '"what is the team\'s gap?"', { s: 34 });
    p.clock(1160, 360, 130, { c: RED, w: 4 }); p.text(1160, 580, 'about 10 seconds each', { s: 54, c: RED, al: 'c' }); p.text(1160, 640, 'both open it in passing', { s: 40, c: PEN, al: 'c' }); },
  rolePage('product designer, solo', [], '4 days'),
  p => { p.text(110, 180, '1. read the numbers first', { s: 44 }); p.grid(110, 205, 330, 170, 4, 4);
    p.text(600, 180, '2. keep 4 of 7 KPIs', { s: 44 }); for (let i = 0; i < 7; i++) p.rect(600 + i * 122, 210, 100, 80, { d: .18 }); [4, 5, 6].forEach(i => p.cross(650 + i * 122, 250, 30));
    p.text(110, 480, '3. riskiest deal first', { s: 44 }); [0, 1, 2].forEach(i => p.rect(110, 525 + i * 76, 560, 60, { c: i ? PEN : INK, d: .22 })); p.text(130, 567, 'Vertex · health 38', { s: 36, c: RED }); p.ell(390, 555, 300, 44, { c: AMB, w: 4 });
    p.text(860, 480, '4. colour only where you act', { s: 44 }); [0, 1, 2].forEach(i => p.rect(860, 525 + i * 76, 560, 60, { c: PEN, d: .22 })); p.scrib(1300, 537, 90, 36, { c: AMB }); },
  resultPage([['24', 'boards. the brief asked for 3 screens'], ['4 days', 'solo'], ['1', 'clickable prototype']], null, [620, 310, 'a take-home:\nno usage numbers'])
],
'intuitive-cost-updating': [
  p => { p.text(110, 190, 'LogiNext', { s: 64, b: 1 }); p.text(110, 270, 'rate chart', { s: 46 }); p.text(300, 270, '(the source of truth)', { s: 36, c: PEN });
    p.grid(110, 295, 430, 300, 3, 4); p.arrow(560, 445, 720, 445); p.rect(740, 345, 340, 200); p.text(770, 415, 'estimate', { s: 44 }); p.text(770, 490, '$632.68', { s: 62, b: 1 });
    p.lock(1110, 360); p.text(1170, 392, 'read-only', { s: 44, c: RED }); p.under(1170, 404, 150, { c: RED, w: 3 });
    p.text(110, 680, 'the chart sets the price of every shipment', { s: 42, c: PEN }); },
  p => { p.bubble(110, 180, 330, 76, 'can you fix this?', { s: 34 }); p.bubble(170, 300, 300, 76, 'wrong weight', { s: 34 }); p.bubble(110, 420, 300, 76, 'again??', { s: 34 });
    p.note(110, 590, 'every correction\n= a Slack thread', { s: 48 });
    p.text(860, 190, 'rate chart', { s: 46 }); p.grid(860, 215, 430, 280, 3, 4); p.person(700, 480, 'dispatcher'); p.arrow(760, 520, 940, 400, { c: RED, w: 4 }); p.scrib(1010, 292, 130, 58, { c: RED });
    p.note(860, 580, 'so they edit the chart itself,\nto push one change through', { s: 46, c: RED }); },
  rolePage('sole product designer', ['VP of Product', '2 PMs', 'engineering'], '2 sprints'),
  p => { p.text(110, 180, '1. interviews first', { s: 40 }); p.person(150, 240, '', { sc: .55 }); p.person(230, 240, '', { sc: .55 }); p.note(110, 380, 'dispatchers +\nshipper ops', { s: 34, c: PEN });
    p.text(450, 160, '2. one popup', { s: 44 }); p.rect(430, 185, 740, 520, { d: .8 }); p.line(430, 255, 1170, 255, { w: 2.6 }); p.text(460, 237, 'Actual shipping cost', { s: 38 });
    [335, 420, 505].forEach(y => p.line(460, y, 1140, y, { c: PEN, w: 1.8 }));
    ['Base rate', 'Distance rate', 'Piece rate', 'Packaging'].forEach((l, i) => p.text(470, 310 + i * 85, l, { s: 34, c: PEN }));
    [278, 363, 448].forEach(y => p.rect(760, y, 150, 44, { w: 2.4, d: .2 })); ['$400', '$14.03', '$2.50', '$50'].forEach((l, i) => p.text(1040, 310 + i * 85, l, { s: 36 }));
    p.ell(835, 385, 120, 128, { c: AMB, w: 4.2, d: .7 }); p.text(800, 150, 'edit only the safe fields', { s: 40, c: AMB }); p.arrow(900, 162, 866, 250, { c: AMB });
    p.line(1195, 285, 1195, 585, { c: AMB, w: 3.4 }); p.line(1195, 285, 1177, 285, { c: AMB, w: 3.4 }); p.line(1195, 585, 1177, 585, { c: AMB, w: 3.4 }); p.note(1220, 420, 'the math, on\nevery row', { s: 40, c: AMB });
    p.rect(800, 625, 150, 54, { w: 2.6, d: .25 }); p.text(832, 663, 'Draft', { s: 34 }); p.rect(975, 625, 160, 54, { w: 2.6, d: .25 }); p.scrib(980, 631, 150, 42, { c: PEN, w: 2 }); p.text(1012, 663, 'Final', { s: 34 });
    p.note(110, 560, '3. every change\nlogged', { s: 40 }); [650, 678, 706].forEach((y, i) => p.line(110, y, 300 - i * 30, y, { c: PEN, w: 2 })); },
  resultPage([['42 → 11 min', 'to revise an estimate'], ['18 → 0', 'rate-chart edits a week'], ['−56%', 'tickets about wrong estimates']], null, [960, 300, 'and it stayed there'])
],
'amazon-prime-cancellation': [
  p => { p.text(110, 190, 'IDC, IIT Bombay', { s: 60, b: 1 }); p.text(110, 245, 'a human factors study', { s: 40, c: PEN });
    p.phone(640, 170, 300, 580); p.text(790, 280, 'Prime', { s: 60, b: 1, al: 'c' }); [340, 400, 460].forEach(y => p.line(680, y, 900, y, { c: PEN, w: 2 })); p.box(690, 600, 200, 70, 'cancel?', { c: RED, s: 38 });
    p.note(1010, 360, 'how do you cancel\nPrime on a phone?', { s: 52 }); p.text(1010, 500, 'mobile app · India', { s: 40, c: PEN }); },
  p => { p.text(110, 230, 'join', { s: 60, b: 1 }); p.dots(300, 212, 3, { gap: 62, r: 20 }); p.text(500, 230, '3 taps', { s: 46, c: PEN });
    p.text(110, 400, 'leave', { s: 60, b: 1 }); p.dots(300, 382, 11, { gap: 62, r: 20, c: RED }); p.text(1000, 400, '11 taps', { s: 50, c: RED, b: 1 });
    p.arrow(672, 412, 672, 500, { c: RED }); p.win(500, 510, 360, 170, 'a browser?!', 0, { c: RED }); p.text(520, 640, 'no warning', { s: 40, c: RED });
    p.bubble(980, 520, 470, 96, '"you will lose your benefits!"', { s: 34, c: RED }); p.text(980, 700, 'guilt on the way out', { s: 42, c: PEN }); },
  rolePage('heuristic audit co-lead,\nSHERPA + redesign prototype', ['2 teammates', 'our mentor'], '5 days'),
  p => { p.text(110, 180, 'four lenses, stacked', { s: 50 });
    ['task analysis (HTA)', 'heuristic audit', 'SHERPA error prediction', 'eye-tracking'].forEach((l, i) => p.box(110 + i * 36, 215 + i * 108, 440, 84, l, { s: 36 }));
    p.arrow(720, 400, 840, 400, { c: AMB }); p.note(880, 230, 'then rebuild the path,\nnot the look', { s: 50, c: AMB });
    p.text(880, 425, 'before', { s: 38, c: PEN }); for (let i = 0; i < 11; i++) { const x = 1010 + i * 44, y = 412 + (i % 2 ? 26 : -26); if (i) p.line(x - 44, 412 + (i % 2 ? -26 : 26), x, y, { c: RED, w: 2, d: .07 }); p.dot(x, y, 8, { c: RED }); }
    p.text(880, 585, 'after', { s: 38, c: PEN }); p.line(1010, 572, 1450, 572); for (let i = 0; i < 5; i++) p.dot(1010 + i * 110, 572, 10);
    p.text(1010, 680, '11 taps → 5', { s: 50, c: AMB, b: 1 }); },
  resultPage([['54.6 → 26.8 s', 'time to cancel'], ['11 → 5', 'taps to a confirmed cancel'], ['F → A', 'usability score, 38.5 → 92']], null, [1040, 290, '5 participants:\na direction, not proof'])
],
'jioevents-revamp': [
  p => { p.box(110, 500, 560, 130, 'JioMeet · meetings', { c: PEN, s: 40 }); p.box(170, 300, 440, 170, 'JioEvents', { s: 64 }); p.text(170, 275, 'virtual events, built on top of', { s: 36, c: PEN });
    p.dots(880, 270, 24, { per: 8, gap: 74, r: 18 }); p.note(870, 540, '1300+ organisers\nevery month', { s: 56 }); },
  p => { p.win(110, 210, 520, 340, 'a meeting tool', 2); p.box(650, 300, 250, 130, 'webinar\nmode', { c: RED, s: 40 }); p.cross(640, 330, 12, { w: 3 }); p.cross(640, 400, 12, { w: 3 }); p.text(650, 470, 'bolted on', { s: 36, c: RED });
    p.note(110, 630, 'it felt like a meeting room\nwith an audience', { s: 44, c: PEN });
    p.person(1150, 260, 'organiser'); p.arrow(1230, 330, 1450, 330, { c: RED, w: 4 }); p.note(1050, 560, 'one event…\nthen gone', { s: 56, c: RED }); },
  rolePage('product design lead', ['4 designers', 'design head', 'tech lead', '3 PMs'], '12 weeks'),
  p => { p.text(110, 180, '1. research + competitor sweep', { s: 42 }); p.grid(110, 205, 400, 190, 8, 5); p.text(540, 310, '125 parameters', { s: 46, c: AMB, b: 1 });
    p.text(960, 180, '2. new information architecture', { s: 42 }); p.box(1130, 205, 170, 60, 'home', { s: 32 }); [0, 1, 2].forEach(i => { p.line(1215, 265, 1115 + i * 160, 320, { c: PEN, w: 2 }); p.rect(1050 + i * 160, 320, 130, 56, { d: .2 }); });
    p.text(110, 500, '3. every journey rebuilt', { s: 42 }); p.text(560, 500, 'organiser + attendee', { s: 36, c: PEN });
    p.line(130, 620, 1470, 620); ['dashboard', 'create', 'setup', 'live', 'post-event'].forEach((l, i) => { const x = 190 + i * 305; p.ell(x, 620, 16, 16, { c: AMB, w: 4, d: .14 }); p.text(x, 690, l, { s: 38, al: 'c' }); }); },
  resultPage([['+133%', 'organiser retention, 21% → 49%'], ['+48%', 'events conducted'], ['−50%', 'time to publish a first event']], null, [640, 300, 'six months after launch'])
],
'help-centre-redesign': [
  p => { p.win(520, 220, 560, 380, 'Help Centre', 3); p.text(800, 566, 'one knowledge base, every product', { s: 34, c: PEN, al: 'c' });
    [[230, 210, 'dispatchers'], [230, 500, 'shippers'], [1370, 210, 'drivers'], [1370, 500, 'employees']].forEach(([x, y, l], i) => { p.person(x, y, l, { sc: .9 }); p.arrow(i < 2 ? x + 60 : x - 60, y + 60, i < 2 ? 505 : 1095, y < 300 ? 330 : 500, { c: PEN }); }); },
  p => { p.papers(130, 230, 330, 230, 5); p.note(130, 570, 'one flat pile\nof articles', { s: 50 });
    p.text(650, 300, '30 sec', { s: 76, b: 1 }); p.arrow(700, 330, 700, 400, { c: RED }); p.text(650, 480, '3 min', { s: 76, b: 1, c: RED }); p.text(650, 540, 'to find one answer', { s: 38, c: PEN });
    p.person(1250, 240, 'user'); p.bubble(1080, 520, 400, 96, '"I will just ask support"', { s: 34, c: RED }); },
  rolePage('sole product designer,\nend to end', ['CEO', 'VP of Product', '2 PMs', 'tech writing'], '10 iterations'),
  p => { p.text(110, 180, '1. start from who is asking', { s: 42 });
    for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++) { const x = 110 + i * 170, y = 205 + j * 120; p.rect(x, y, 150, 100, { d: .18 }); p.ell(x + 75, y + 38, 14, 15, { d: .1, w: 2.4 }); p.line(x + 45, y + 80, x + 105, y + 80, { d: .08, w: 2.4 }); }
    p.text(110, 490, '6 entry points, one per audience', { s: 38, c: AMB });
    p.text(880, 180, '2. article database: untouched', { s: 42 }); p.ell(1010, 240, 90, 26); p.line(920, 240, 920, 380); p.line(1100, 240, 1100, 380); p.ell(1010, 380, 90, 26); p.lock(1150, 290, { c: PEN }); p.text(1210, 322, 'same articles', { s: 36, c: PEN });
    p.text(110, 590, '3. review live, on a working wireframe', { s: 42 }); p.win(110, 615, 330, 180, '', 1); [540, 620, 700].forEach(x => p.person(x, 640, '', { sc: .55 }));
    p.note(800, 680, 'sign-off in 3 to 4 hours,\nnot a week', { s: 46, c: AMB }); },
  resultPage([['3–4 hrs', 'to foundational sign-off, not a week'], ['6', 'entry points, one per audience'], ['0', 'backend changes']], null, [760, 290, 'early days: no impact\nnumbers to claim yet'])
],
'jiostream-studio': [
  p => { p.win(110, 210, 580, 400, 'JioStream Studio', 0); [0, 1, 2].forEach(i => { p.rect(150 + i * 175, 300, 150, 220, { d: .22 }); p.tri(225 + i * 175, 410, 24); });
    p.text(110, 670, "Jio's no-code console for shoppable video", { s: 40, c: PEN });
    p.arrow(720, 410, 860, 410, { c: AMB }); p.phone(900, 190, 260, 480); p.rect(930, 250, 200, 240, { d: .22 }); p.tri(1030, 370, 26); p.box(1010, 520, 120, 56, 'buy', { c: AMB, s: 34 });
    p.note(1200, 330, "a brand's\napp or site", { s: 48 }); },
  p => { p.win(110, 200, 560, 440, 'new playlist', 0); ['video_final_v2.mp4', 'promo_03  #sale', 'reel_new (1).mp4', 'untitled_7.mp4'].forEach((l, i) => { p.rect(140, 300 + i * 80, 34, 34, { d: .1, w: 2.4 }); p.text(195, 330 + i * 80, l, { s: 36, c: PEN }); });
    p.text(780, 240, 'pick by name and tag. and then:', { s: 40, c: PEN });
    p.list(780, 340, ['no preview', 'no way to reorder', 'no way to see it\nwithout integrating code'], { mark: 'cross', s: 52, gap: 120, c: RED }); },
  rolePage('product designer', ['VP, Jio Commerce', '2 tech leads', 'product team'], '3 weeks'),
  p => { p.text(110, 180, '1. check with client admins', { s: 42 }); p.person(170, 250, '', { sc: .7 }); p.bubble(250, 215, 330, 84, '"yes, this hurts"', { s: 34 });
    p.text(760, 180, '2. drag-and-drop playlist builder', { s: 42 }); [0, 1, 2].forEach(i => { p.rect(760 + i * 170, 210, 150, 170, { d: .2 }); p.tri(835 + i * 170, 295, 20); }); p.arrow(1175, 410, 850, 410, { c: AMB, w: 4 }); p.text(1290, 330, 'reorder', { s: 40, c: AMB });
    p.text(110, 500, '3. live preview, three layouts', { s: 42 }); [0, 1, 2].forEach(i => p.phone(120 + i * 170, 530, 130, 230));
    p.rect(140, 580, 90, 120, { d: .14 }); [0, 1, 2, 3].forEach(k => p.rect(310 + (k % 2) * 48, 580 + Math.floor(k / 2) * 62, 40, 52, { d: .08, w: 2.4 })); [0, 1, 2].forEach(k => p.ell(495 + k * 32, 640, 13, 13, { d: .08 }));
    ['carousel', 'grid', 'bubble'].forEach((l, i) => p.text(185 + i * 170, 800, l, { s: 32, c: PEN, al: 'c' }));
    p.note(760, 640, 'see it before you ship.\nno code.', { s: 52, c: AMB }); },
  resultPage([['0', 'lines of code to preview a layout'], ['3', 'layouts to switch live'], ['3 weeks', 'hypothesis → new console']])
],
'pret-a-manger': [
  p => { p.text(110, 190, 'Pret A Manger', { s: 64, b: 1 }); p.arrow(480, 170, 580, 170, { c: AMB }); p.text(600, 190, 'India', { s: 64, b: 1 }); p.text(760, 190, 'with Jio', { s: 40, c: PEN });
    p.phone(200, 270, 290, 500); p.text(345, 360, 'menu', { s: 44, al: 'c' }); [410, 470, 530].forEach(y => p.line(240, y, 450, y, { c: PEN, w: 2 })); p.box(250, 640, 190, 70, 'pay', { s: 40 });
    p.text(600, 420, 'the UK app', { s: 50 }); p.list(600, 510, ['shows the menu', 'takes payment'], { s: 46, gap: 80 }); p.text(600, 700, "and that's all", { s: 40, c: PEN }); },
  p => { p.person(220, 250, 'customer'); p.phone(330, 230, 150, 250); p.text(405, 340, 'UPI', { s: 44, al: 'c', b: 1 }); p.check(405, 400, 22);
    p.note(110, 590, 'India already\npays by UPI', { s: 54 });
    p.phone(900, 200, 270, 470); p.text(1035, 300, 'menu', { s: 40, al: 'c' }); [350, 400, 450].forEach(y => p.line(940, y, 1130, y, { c: PEN, w: 2 })); p.box(945, 560, 180, 64, 'pay', { s: 36 });
    p.text(1260, 470, '?', { s: 200, c: RED, b: 1 }); p.text(900, 760, 'why open this app?', { s: 56, c: RED }); },
  rolePage('product designer', ['2 more designers', 'Pret India', 'Jio Retail'], 'ongoing'),
  p => { p.text(110, 180, '1. benchmark five apps', { s: 42 }); ["Domino's", 'Starbucks', 'Third Wave', 'Zomato', 'Swiggy'].forEach((l, i) => { p.phone(110 + i * 140, 205, 104, 170); p.text(162 + i * 140, 410, l, { s: 28, c: PEN, al: 'c' }); });
    p.text(900, 180, '2. propose in-app ordering', { s: 42 }); p.person(960, 250, '', { sc: .6 }); p.person(1040, 250, '', { sc: .6 }); p.check(1140, 290, 24); p.text(1180, 305, 'stakeholders agree', { s: 38, c: AMB });
    p.text(110, 510, '3. design ordering, with clear customisation', { s: 42 }); p.phone(120, 540, 180, 260); p.rect(340, 560, 440, 220);
    p.note(365, 612, 'size:   S   M   L\nmilk:   oat\nextra shot', { s: 38 }); p.under(365, 626, 250);
    p.note(850, 640, 'customisation was\nthe hard part', { s: 50, c: AMB }); },
  resultPage(null, ['stakeholders agreed: go beyond the menu', 'ordering screens: final', 'loyalty flow: mapped, in progress'])
],
'pret-loyalty': [
  p => { p.box(110, 230, 280, 130, 'Pret', { s: 60 }); p.text(420, 315, '+', { s: 64, c: PEN }); p.box(480, 230, 280, 130, 'Jio', { s: 60 }); p.arrow(790, 295, 930, 295, { c: AMB }); p.text(960, 320, 'India', { s: 84, b: 1 });
    p.rect(300, 470, 440, 240); p.ell(390, 560, 44, 44, { c: AMB, w: 4 }); p.text(460, 545, 'loyalty card', { s: 44 }); p.dots(470, 620, 5, { gap: 48, r: 15, c: PEN });
    p.note(830, 560, 'a loyalty programme\nthat fits this market?', { s: 50, c: AMB }); },
  p => { p.rect(120, 230, 440, 240); p.ell(210, 320, 44, 44, { c: AMB, w: 4 }); p.text(280, 305, 'loyalty card', { s: 44 }); p.text(150, 430, 'shaped for the UK', { s: 40, c: PEN });
    p.arrow(590, 350, 760, 350, { c: PEN }); p.person(900, 240, 'customer in India'); p.phone(1010, 230, 150, 240); p.text(1085, 340, 'UPI', { s: 44, al: 'c', b: 1 }); p.check(1085, 400, 22);
    p.text(800, 590, 'paying is already effortless', { s: 46 }); p.text(800, 690, 'so why join?', { s: 76, c: RED, b: 1 }); },
  rolePage('UX researcher', ['retail strategists', 'Jio loyalty team'], '2 weeks'),
  p => { p.text(110, 180, '1. compare 7 food brands', { s: 42 }); p.dots(140, 250, 7, { gap: 92, r: 30 });
    p.text(110, 360, '2. study 5 loyalty programmes in depth', { s: 42 }); p.ell(324, 250, 240, 54, { c: AMB, w: 4 });
    p.text(980, 180, '+ a mood board', { s: 38, c: PEN }); p.grid(980, 205, 260, 170, 2, 2, { c: PEN });
    p.text(110, 490, '3. map where people get stuck', { s: 42 }); p.line(130, 650, 1470, 650);
    [['sign-up', 'tedious'], ['earn', 'confusing points'], ['redeem', 'no instant reward'], ['come back', '']].forEach(([l, pain], i) => { const x = 220 + i * 390; p.ell(x, 650, 15, 15, { d: .12 }); p.text(x, 720, l, { s: 38, al: 'c' }); if (pain) { p.cross(x, 650, 22); p.text(x, 596, pain, { s: 36, c: RED, al: 'c' }); } }); },
  resultPage(null, ['keep it simple: 1 rupee = 1 point', 'an instant reward on the first purchase'])
]
};

/* ---------- pen: wobbling strokes, seeded so a line keeps its character ---------- */
const penRnd = s => { let a = (s * 2654435761) >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
const sg = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));
function penLine(c, x1, y1, x2, y2, p, seed, boil) {
  if (p <= 0) return; const r = penRnd(seed * 13 + boil * 7 + 1), n = Math.max(2, Math.round(Math.hypot(x2 - x1, y2 - y1) / 34)); c.beginPath();
  for (let i = 0; i <= n; i++) { const k = Math.min(i / n, p), x = x1 + (x2 - x1) * k + (r() - .5) * 2.6, y = y1 + (y2 - y1) * k + (r() - .5) * 2.6; i ? c.lineTo(x, y) : c.moveTo(x, y); if (i / n >= p) break; } c.stroke();
}
function penEll(c, cx, cy, rx, ry, p, seed, boil, half) {
  if (p <= 0) return; const r = penRnd(seed * 17 + boil * 5 + 3), n = 40, a0 = half ? Math.PI : -2.2, span = half ? Math.PI : 6.283 * 1.06; c.beginPath();
  for (let i = 0; i <= n; i++) { const k = i / n; if (k > p) break; const a = a0 + k * span, w = 1 + (r() - .5) * .05 + (half ? 0 : k * .03); const x = cx + Math.cos(a) * rx * w, y = cy + Math.sin(a) * ry * w; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
}
function fitTitle(c, str) {
  const words = str.split(' '); let lines = [str];
  if (str.length > 16 && words.length > 1) { let best = 1, bd = 1e9; for (let i = 1; i < words.length; i++) { const d = Math.abs(words.slice(0, i).join(' ').length - str.length / 2); if (d < bd) { bd = d; best = i; } } lines = [words.slice(0, best).join(' '), words.slice(best).join(' ')]; }
  let s = lines.length > 1 ? 170 : 200; c.font = `700 ${s}px ${HAND}`; const w = Math.max(...lines.map(l => c.measureText(l).width)); if (w > 1300) s = Math.floor(s * 1300 / w);
  c.font = `700 ${s}px ${HAND}`; return { lines, s, y0: lines.length > 1 ? 380 : 470, w: lines.map(l => c.measureText(l).width) };
}
/* A page is authored loosely, then fitted: its drawing is scaled and centred in the sheet's safe area. */
function pageFit(c, pg) {
  const key = !!(document.fonts && document.fonts.check && document.fonts.check('500 40px Caveat')); if (pg.fit && pg.fitKey === key) return pg.fit;
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; const ex = (a, b, d, e) => { x0 = Math.min(x0, a); y0 = Math.min(y0, b); x1 = Math.max(x1, d); y1 = Math.max(y1, e); };
  pg.s.forEach(s => { const a = s.a;
    if (s.k === 'l' || s.k === 'a') ex(Math.min(a[0], a[2]), Math.min(a[1], a[3]), Math.max(a[0], a[2]), Math.max(a[1], a[3]));
    else if (s.k === 'r' || s.k === 's') ex(a[0], a[1], a[0] + a[2], a[1] + a[3]);
    else if (s.k === 'e') ex(a[0] - a[2], a[1] - a[3], a[0] + a[2], a[1] + a[3]);
    else if (s.k === 'd') ex(a[0] - a[2], a[1] - a[2], a[0] + a[2], a[1] + a[2]);
    else if (s.k === 't') { c.font = `${s.b ? 700 : 500} ${s.s}px ${HAND}`; const w = c.measureText(s.str).width, x = s.al === 'c' ? a[0] - w / 2 : a[0]; ex(x, a[1] - s.s * .78, x + w, a[1] + s.s * .24); }
    else if (s.k === 'u') { c.font = `700 ${s.ref.s}px ${HAND}`; ex(a[0], a[1], a[0] + c.measureText(s.ref.str).width, a[1] + 8); } });
  let f = { k: 1, dx: 0, dy: 0 };
  if (x1 > x0 && !pg.s.some(s => s.k === 'T')) { const k = Math.min(1.32, 1400 / (x1 - x0), 680 / (y1 - y0)); f = { k, dx: 810 - (x0 + x1) / 2 * k, dy: 478 - (y0 + y1) / 2 * k }; }
  pg.fit = f; pg.fitKey = key; return f;
}
function drawPage(c, pg, lt, drawDur, boil) {
  const k = drawDur / Math.max(.1, pg.t), f = pageFit(c, pg); c.lineCap = 'round'; c.lineJoin = 'round'; c.textBaseline = 'alphabetic';
  c.save(); c.translate(f.dx, f.dy); c.scale(f.k, f.k);
  pg.s.forEach((s, i) => {
    const p = sg(lt, s.t0 * k, (s.t0 + s.d) * k); if (p <= 0) return; const a = s.a; c.strokeStyle = c.fillStyle = s.c; c.lineWidth = s.w || 3;
    if (s.k === 't') { c.font = `${s.b ? 700 : 500} ${s.s}px ${HAND}`; let x = a[0]; if (s.al === 'c') x -= c.measureText(s.str).width / 2; c.fillText(s.str.slice(0, Math.ceil(p * s.str.length)), x + (boil % 2) * .6, a[1]); }
    else if (s.k === 'l') penLine(c, a[0], a[1], a[2], a[3], p, i, boil);
    else if (s.k === 'r') { const [x, y, w, h] = a; penLine(c, x, y, x + w, y, sg(p, 0, .25), i, boil); penLine(c, x + w, y, x + w, y + h, sg(p, .25, .5), i + 501, boil); penLine(c, x + w, y + h, x, y + h, sg(p, .5, .75), i + 502, boil); penLine(c, x, y + h, x, y, sg(p, .75, 1), i + 503, boil); }
    else if (s.k === 'e') penEll(c, a[0], a[1], a[2], a[3], p, i, boil, s.half);
    else if (s.k === 'd') { c.beginPath(); c.arc(a[0], a[1], a[2] * p, 0, 6.2832); c.fill(); }
    else if (s.k === 'a') { penLine(c, a[0], a[1], a[2], a[3], sg(p, 0, .75), i, boil); const g = Math.atan2(a[3] - a[1], a[2] - a[0]), q = sg(p, .75, 1); penLine(c, a[2], a[3], a[2] - 26 * Math.cos(g - .45), a[3] - 26 * Math.sin(g - .45), q, i + 501, boil); penLine(c, a[2], a[3], a[2] - 26 * Math.cos(g + .45), a[3] - 26 * Math.sin(g + .45), q, i + 502, boil); }
    else if (s.k === 's') { const n = Math.max(4, Math.round(a[2] / 20)); for (let j = 0; j < n; j++) penLine(c, a[0] + a[2] * j / n, a[1] + a[3], a[0] + a[2] * (j + 1) / n, a[1], sg(p, j / n, (j + 1) / n), i + j * 31, boil); }
    else if (s.k === 'u') { c.font = `700 ${s.ref.s}px ${HAND}`; penLine(c, a[0], a[1], a[0] + c.measureText(s.ref.str).width, a[1] + 6, p, i, boil); }
    else if (s.k === 'T' || s.k === 'TU') { const g2 = fitTitle(c, s.str); if (s.k === 'T') { let done = Math.ceil(p * s.str.length); g2.lines.forEach((ln, j) => { const part = ln.slice(0, Math.max(0, done)); done -= ln.length + 1; c.fillStyle = s.c; c.fillText(part, 800 - g2.w[j] / 2, g2.y0 + j * g2.s * .95); }); }
      else { const j = g2.lines.length - 1, y = g2.y0 + j * g2.s * .95 + g2.s * .16; penLine(c, 800 - g2.w[j] / 2, y, 800 + g2.w[j] / 2, y + 8, p, i, boil); } }
  });
  c.restore();
}
function drawPaper(c) {
  c.fillStyle = '#ECEDE9'; c.fillRect(0, 0, 1600, 900);
  c.fillStyle = 'rgba(27,31,33,.12)'; for (let y = 30; y < 900; y += 40) for (let x = 100; x < 1600; x += 40) c.fillRect(x, y, 2.2, 2.2);
  c.fillStyle = 'rgba(200,69,47,.3)'; c.fillRect(78, 0, 2, 900);
  c.fillStyle = '#07090A'; for (let y = 75; y < 900; y += 125) { c.beginPath(); c.arc(38, y, 13, 0, 6.2832); c.fill(); }
}


export { Pg, SKETCH, titlePage, drawPage, drawPaper, INK, PEN, AMB, HAND };
