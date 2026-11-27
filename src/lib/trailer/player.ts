// Inline trailer player for the case study hero. Same pages, timing and voice as the live site's
// full-screen trailer, as a player: chapters you can jump between, captions on by default,
// sound (the browser's speech voice) off by default. Plays when in view, pauses when not.
// @ts-ignore: plain JS module copied from the live site
import { Pg, SKETCH, drawPage, drawPaper, PEN, AMB, HAND } from './sketch.js';

interface Chapter { label: string; head: string; say: string }

const pad = (n: number) => String(n).padStart(2, '0');
const clock = (s: number) => `${Math.floor(s / 60)}:${pad(Math.floor(s % 60))}`;
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- voice: the browser reads the captions (from the live site) ---------- */
const Voice = {
  ok: typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window,
  dead: false, fails: 0, u: null as SpeechSynthesisUtterance | null, v: null as SpeechSynthesisVoice | null,
  pick(): SpeechSynthesisVoice | null {
    let vs: SpeechSynthesisVoice[] = [];
    try { vs = speechSynthesis.getVoices() || []; } catch { /* no voices */ }
    const en = vs.filter((v) => /^en([-_]|$)/i.test(v.lang || ''));
    if (!en.length) return null;
    const by = (f: (v: SpeechSynthesisVoice) => boolean) => en.find(f);
    return by((v) => /Rishi|Prabhat|Ravi/i.test(v.name)) || by((v) => /en[-_]IN/i.test(v.lang) && /Natural/i.test(v.name))
      || by((v) => /en[-_]IN/i.test(v.lang)) || by((v) => /Google UK English Male|Daniel/i.test(v.name))
      || by((v) => /en[-_]GB/i.test(v.lang)) || en[0];
  },
  say(text: string, done: () => void, onDead: () => void): boolean {
    this.stop();
    if (!this.ok || this.dead) return false;
    try {
      const u = new SpeechSynthesisUtterance(text);
      const v = this.v || (this.v = this.pick());
      if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-IN';
      let fin = false, started = false;
      const end = () => { if (fin) return; fin = true; clearTimeout(tm); if (this.u === u) this.u = null; done(); };
      u.onstart = () => { started = true; this.fails = 0; };
      u.onend = end; u.onerror = end;
      const tm = setTimeout(() => {
        if (started || fin) return;
        if (++this.fails >= 2) this.dead = true;
        try { speechSynthesis.cancel(); } catch { /* ignore */ }
        end(); onDead();
      }, 2500);
      this.u = u; speechSynthesis.speak(u);
      return true;
    } catch { return false; }
  },
  stop() {
    if (!this.ok) return;
    const u = this.u; this.u = null;
    if (u) u.onend = u.onerror = u.onstart = null;
    try { if (u || speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel(); } catch { /* ignore */ }
  },
};
if (Voice.ok) try { speechSynthesis.getVoices(); speechSynthesis.addEventListener('voiceschanged', () => { Voice.v = null; }); } catch { /* ignore */ }

/* The last page: the case title, underlined, pointing down into the article. */
const endPage = (title: string) => (p: any) => {
  p.add({ k: 'T', str: title, c: '#23292C' }, 1);
  p.add({ k: 'TU', str: title, c: AMB, w: 6 }, .35);
  p.text(800, 720, 'the full story is below ↓', { s: 54, c: PEN, al: 'c' });
};

function initOne(root: HTMLElement) {
  const slug = root.dataset.slug!;
  const title = root.dataset.title!;
  const sketch = SKETCH[slug];
  const ch: Chapter[] = JSON.parse(root.querySelector('[data-tr-data]')!.textContent || '[]');
  if (!sketch || !ch.length) return;

  const $ = <T extends Element>(s: string) => root.querySelector<T>(s)!;
  const cv = $<HTMLCanvasElement>('canvas');
  const cap = $<HTMLElement>('[data-tr-cap]');
  const capText = $<HTMLElement>('[data-tr-cap-text]');
  const playBtn = $<HTMLButtonElement>('[data-tr-play]');
  const ccBtn = $<HTMLButtonElement>('[data-tr-cc]');
  const voiceBtn = $<HTMLButtonElement>('[data-tr-voice]');
  const tc = $<HTMLElement>('[data-tr-time]');
  const end = $<HTMLElement>('[data-tr-end]');
  const segs = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-tr-seg]'));
  const bars = segs.map((s) => s.querySelector<HTMLElement>('b')!);

  const est = ch.map((x) => Math.max(4.5, x.say.split(/\s+/).length / 2.7 + .8));
  const total = est.reduce((a, b) => a + b, 0);
  const pages = [...sketch, endPage(title)].map((fn: any) => { const p = new Pg(); fn(p); return p; });
  const n = ch.length;

  let ctx: CanvasRenderingContext2D | null = null;
  let ci = 0, lt = 0, B = 0, last: number | null = null, raf = 0;
  let playing = false, userPaused = false, inView = false, started = false;
  let voiceOn = false, spoken = true, gap = 0, captions = true;

  function fit() {
    const r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1);
    cv.width = Math.max(2, Math.round(r.width * d));
    cv.height = Math.max(2, Math.round(r.width * d * 9 / 16));
    ctx = cv.getContext('2d');
    ctx?.setTransform(cv.width / 1600, 0, 0, cv.height / 900, 0, 0);
    draw();
  }

  function elapsed() { return est.slice(0, Math.min(ci, n)).reduce((a, b) => a + b, 0) + (ci < n ? Math.min(lt, est[ci]) : 0); }

  function paint() {
    playBtn.setAttribute('aria-label', playing ? 'Pause trailer' : ci >= n ? 'Watch again' : 'Play trailer');
    playBtn.dataset.state = playing ? 'pause' : ci >= n ? 'replay' : 'play';
    ccBtn.setAttribute('aria-pressed', String(captions));
    cap.hidden = !captions || ci >= n;
    const noVoice = !Voice.ok || Voice.dead;
    voiceBtn.disabled = noVoice;
    voiceBtn.setAttribute('aria-pressed', String(!noVoice && voiceOn));
    voiceBtn.setAttribute('aria-label', noVoice ? 'Sound is not available in this browser' : voiceOn ? 'Turn sound off' : 'Turn sound on');
    voiceBtn.dataset.state = !noVoice && voiceOn ? 'on' : 'off';
    end.hidden = ci < n;
    segs.forEach((s, k) => { s.classList.toggle('cur', k === ci); s.setAttribute('aria-current', k === ci ? 'step' : 'false'); });
  }

  function speak() {
    if (ci >= n) return;
    const i = ci; gap = 0;
    spoken = !Voice.say(ch[i].say, () => { if (ci === i) { spoken = true; gap = lt + .55; } }, () => { voiceOn = false; paint(); });
  }

  function go(i: number) {
    ci = Math.max(0, Math.min(n, i)); lt = 0; spoken = true; gap = 0; Voice.stop();
    if (ci < n) capText.textContent = ch[ci].say;
    if (ci < n && playing && voiceOn) speak();
    paint(); draw();
  }

  function draw() {
    const c = ctx; if (!c) return;
    const m = !reducedMotion(), pg = pages[ci];
    drawPaper(c);
    if (!pg) return;
    if (ci < n) { c.font = `500 40px ${HAND}`; c.fillStyle = PEN; c.fillText(pad(ci + 1), 110, 86); c.fillStyle = AMB; c.fillText(ch[ci].head, 162, 86); }
    drawPage(c, pg, m ? lt : 1e6, ci < n ? est[ci] * .86 : 1.9, m && playing ? Math.floor(B * 5) : 0);
  }

  function frame(ts: number) {
    if (last == null) last = ts;
    const dt = Math.min(.1, (ts - last) / 1000); last = ts;
    if (playing) {
      lt += dt; B += dt;
      if (ci < n) { const e = est[ci]; if ((spoken && lt >= Math.max(e, gap)) || lt > e + 6) go(ci + 1); }
      else if (lt > 2.4) { playing = false; paint(); } // the end page has drawn itself
    }
    draw();
    bars.forEach((b, k) => { b.style.transform = `scaleX(${(k < ci ? 1 : k > ci ? 0 : Math.min(1, lt / est[k])).toFixed(4)})`; });
    tc.textContent = `${clock(elapsed())} / ${clock(total)}`;
    raf = playing ? requestAnimationFrame(frame) : 0;
  }
  function loop() { if (!raf) { last = null; raf = requestAnimationFrame(frame); } }

  function play() {
    if (ci >= n) go(0);
    playing = true; started = true;
    if (voiceOn) { lt = Math.min(lt, .01); speak(); }
    paint(); loop();
  }
  function pause() { playing = false; Voice.stop(); spoken = true; gap = 0; paint(); draw(); }

  playBtn.addEventListener('click', () => { if (playing) { userPaused = true; pause(); } else { userPaused = false; play(); } });
  ccBtn.addEventListener('click', () => { captions = !captions; paint(); });
  voiceBtn.addEventListener('click', () => {
    if (!Voice.ok || Voice.dead) return;
    voiceOn = !voiceOn;
    if (voiceOn) { if (!playing && ci < n) { userPaused = false; play(); } else if (playing) { lt = 0; speak(); } }
    else { Voice.stop(); spoken = true; gap = 0; }
    paint();
  });
  segs.forEach((s, k) => s.addEventListener('click', () => { userPaused = false; playing = true; started = true; go(k); loop(); }));
  root.querySelector('[data-tr-replay]')?.addEventListener('click', () => { userPaused = false; go(0); play(); });
  root.addEventListener('keydown', (e) => {
    const t = e.target as HTMLElement;
    if (e.metaKey || e.ctrlKey || e.altKey || t.closest('a')) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); segs[Math.min(n - 1, ci + 1)]?.click(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); segs[Math.max(0, ci - (lt > 1.5 ? 0 : 1))]?.click(); }
    else if ((e.key === 'c' || e.key === 'C') && !t.closest('input')) { ccBtn.click(); }
  });

  // Play when it scrolls into view (unless the reader paused it or prefers less motion), pause when it leaves.
  new IntersectionObserver(([en]) => {
    inView = en.isIntersecting && en.intersectionRatio >= .5;
    if (inView && !playing && !userPaused && !reducedMotion() && (!started || ci < n)) play();
    else if (!inView && playing) pause();
  }, { threshold: [0, .5] }).observe(root);
  document.addEventListener('visibilitychange', () => { if (document.hidden && playing) pause(); });
  addEventListener('pagehide', () => Voice.stop());
  new ResizeObserver(() => fit()).observe(cv);

  capText.textContent = ch[0].say;
  root.dataset.ready = 'true';
  fit(); paint();
  bars.forEach((b) => (b.style.transform = 'scaleX(0)'));
  tc.textContent = `0:00 / ${clock(total)}`;
  // Pages are drawn in Caveat; redraw once it has loaded.
  document.fonts?.load(`500 40px Caveat`).then(() => document.fonts.load(`700 40px Caveat`)).then(() => { pages.forEach((p: any) => (p.fit = null)); draw(); });
}

export function initTrailers() {
  document.querySelectorAll<HTMLElement>('[data-trailer]').forEach(initOne);
}
