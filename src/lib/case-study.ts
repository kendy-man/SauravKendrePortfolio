// Case study behaviour: Skim/Full, chapter rail (current chapter + reading progress),
// mobile chapter picker, and the Before/After screen viewer with pins.

const HINT = {
  full: 'Full: every chapter with its detail, trade-offs and process.',
  skim: 'Skim: each chapter as one claim, one line and one visual.',
};

export function initCaseStudy() {
  const root = document.querySelector<HTMLElement>('[data-case]');
  if (!root) return;
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Skim / Full ---------- */
  function setMode(mode: 'skim' | 'full', keep?: HTMLElement | null) {
    const before = keep?.getBoundingClientRect().top;
    root!.dataset.mode = mode;
    root!.querySelectorAll<HTMLButtonElement>('.seg [data-set]').forEach((b) => {
      const on = b.dataset.set === mode;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', String(on));
    });
    const hint = root!.querySelector('[data-hint]');
    if (hint) hint.textContent = HINT[mode];
    // Keep the chapter the reader was in at the same place on screen.
    if (keep && before !== undefined) window.scrollBy({ top: keep.getBoundingClientRect().top - before, behavior: 'instant' as ScrollBehavior });
    onScroll();
  }
  root.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-set]');
    if (!btn) return;
    const from = btn.dataset.from ? document.getElementById(btn.dataset.from) : null;
    setMode(btn.dataset.set as 'skim' | 'full', from);
  });

  /* ---------- rail: current chapter and progress ---------- */
  const chapters = Array.from(root.querySelectorAll<HTMLElement>('[data-chapter]'));
  const toc = Array.from(root.querySelectorAll<HTMLAnchorElement>('[data-toc]'));
  const bar = root.querySelector<HTMLElement>('[data-progress]');
  const jump = root.querySelector<HTMLSelectElement>('[data-jump]');
  let current = '';
  function onScroll() {
    let cur = chapters[0]?.id ?? '';
    for (const el of chapters) if (el.getBoundingClientRect().top < 180) cur = el.id;
    if (cur !== current) {
      current = cur;
      toc.forEach((a) => {
        if (a.dataset.toc === cur) a.setAttribute('aria-current', 'location');
        else a.removeAttribute('aria-current');
      });
      if (jump && jump.value !== cur) jump.value = cur;
    }
    if (bar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
      bar.style.width = `${p}%`;
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  jump?.addEventListener('change', () => {
    document.getElementById(jump.value)?.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
  });

  /* ---------- screen viewer ---------- */
  root.querySelectorAll<HTMLElement>('[data-viewer]').forEach((v) => {
    let screen = v.querySelector<HTMLButtonElement>('[data-screen]')?.dataset.screen;
    let ver = 'after';
    const sync = () => {
      v.querySelectorAll<HTMLButtonElement>('[data-screen]').forEach((b) => {
        const on = b.dataset.screen === screen; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on));
      });
      v.querySelectorAll<HTMLButtonElement>('[data-ver]').forEach((b) => {
        const on = b.dataset.ver === ver; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on));
      });
      v.querySelectorAll<HTMLElement>('[data-panel]').forEach((p) => { p.hidden = p.dataset.panel !== `${screen}-${ver}`; });
    };
    v.addEventListener('click', (e) => {
      const t = e.target as HTMLElement;
      const s = t.closest<HTMLButtonElement>('[data-screen]');
      const r = t.closest<HTMLButtonElement>('[data-ver]');
      const p = t.closest<HTMLButtonElement>('[data-pins]');
      if (s) { screen = s.dataset.screen; sync(); }
      if (r) { ver = r.dataset.ver as string; sync(); }
      if (p) {
        const off = !v.hasAttribute('data-pins-off');
        v.toggleAttribute('data-pins-off', off);
        p.textContent = off ? 'Show pins' : 'Hide pins';
        p.setAttribute('aria-pressed', String(off));
      }
    });
  });
}
