// Header behaviour: universal search, dark-section switching, auto-hide, mobile menu,
// résumé toast and copy-email. Ported from design-reference/Header.dc.html.
import type { SearchItem, SearchType } from '../data/search';

interface Data {
  page: 'home' | 'work' | 'case' | 'about' | 'other';
  index: SearchItem[];
  contact: { email: string; linkedin: string; linkedinLabel: string; basedIn: string };
  resume: { href: string; filename: string };
}

const META: Record<SearchType, { group: string; label: string; alias: string; tint: string; ink: string; icon: string }> = {
  case: { group: 'Case studies', label: 'Case study', alias: 'case study studies project projects product', tint: 'var(--product-tint)', ink: 'var(--accent)', icon: 'doc' },
  focused: { group: 'Focused UX work', label: 'Focused UX', alias: 'focused ux case study small', tint: 'var(--focused-tint)', ink: 'var(--focused-ink)', icon: 'doc' },
  consumer: { group: 'Consumer work', label: 'Consumer', alias: 'consumer b2c', tint: 'var(--consumer-tint)', ink: 'var(--consumer-ink)', icon: 'doc' },
  research: { group: 'Research & exploration', label: 'Research', alias: 'research study studies exploration explorations exercise concept', tint: 'var(--research-tint)', ink: 'var(--research-ink)', icon: 'lens' },
  metric: { group: 'Metrics', label: 'Metric', alias: 'metric metrics numbers impact results result outcome outcomes kpi', tint: 'var(--accent-tint)', ink: 'var(--accent)', icon: 'chart' },
  experience: { group: 'Experience and education', label: 'Experience', alias: 'experience career education', tint: 'var(--surface-muted)', ink: 'var(--text-2)', icon: 'person' },
  section: { group: 'Sections of the homepage', label: 'Section', alias: 'section sections', tint: 'var(--surface-muted)', ink: 'var(--text-2)', icon: 'hash' },
  page: { group: 'Pages', label: 'Page', alias: 'page pages', tint: 'var(--surface-muted)', ink: 'var(--text-2)', icon: 'doc' },
};

const ICONS: Record<string, string> = {
  doc: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"></path><path d="M14 3v5h5M9 13h6M9 17h4"></path>',
  lens: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"></path><circle cx="12" cy="12" r="3"></circle>',
  chart: '<path d="M4 19h16M7 15l4-4 3 3 5-6"></path>',
  person: '<circle cx="12" cy="8" r="4"></circle><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"></path>',
  hash: '<path d="M5 9h15M4 15h15M10 3L8 21M16 3l-2 18"></path>',
};

const STOP = ['the', 'a', 'an', 'of', 'for', 'to', 'in', 'on', 'and', 'my', 'your', 'i', 'me', 'show', 'find', 'with', 'get', 'see'];
const HELP = ['help', 'contact', 'hire', 'hiring', 'email', 'mail', 'reach', 'touch', 'talk', 'connect', 'call', 'phone', 'resume', 'cv', 'linkedin', 'available', 'availability', 'freelance', 'collaborate', 'message'];
const CHIPS = ['Invoicing', 'SLA', 'Eye-tracking', 'Control Tower', 'Get help', 'Résumé'];

const norm = (s: string) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string);

interface Row extends SearchItem { to: string; toHome: boolean }

export function initHeader() {
  const header = document.querySelector<HTMLElement>('header.kh');
  const dataEl = document.getElementById('search-data');
  if (!header || !dataEl) return;
  const data: Data = JSON.parse(dataEl.textContent || '{}');
  const onHome = data.page === 'home';

  const input = header.querySelector<HTMLInputElement>('#site-search')!;
  const panel = header.querySelector<HTMLElement>('#search-panel')!;
  const results = panel.querySelector<HTMLElement>('[data-results]')!;
  const status = panel.querySelector<HTMLElement>('[data-status]')!;
  const clearBtn = header.querySelector<HTMLButtonElement>('.kh-clr')!;
  const cancelBtn = header.querySelector<HTMLButtonElement>('.kh-x')!;
  const backdrop = header.querySelector<HTMLButtonElement>('.kh-backdrop')!;
  const menuBtn = header.querySelector<HTMLButtonElement>('[data-menu]')!;
  const menu = header.querySelector<HTMLElement>('#site-menu')!;
  const pop = header.querySelector<HTMLElement>('.kh-pop')!;

  // Resolve hrefs for the current page: homepage anchors become /#id elsewhere.
  const rows: Row[] = data.index.map((it) => {
    const toHome = !!it.home && !onHome;
    return { ...it, to: toHome ? '/' + it.href : it.href, toHome };
  });

  let open = false;
  let active = 0;
  let flat: Row[] = [];
  let menuOpen = false;

  /* ---------- search ---------- */
  function search(q: string) {
    const raw = norm(q).replace(/[^a-z0-9%.\s-]/g, ' ').split(/\s+/).filter(Boolean);
    const terms = raw.filter((t) => !STOP.includes(t));
    const help = raw.some((t) => HELP.includes(t) || (t.length >= 3 && HELP.some((h) => h.startsWith(t))));
    if (!terms.length) return { terms: [] as string[], groups: [] as { label: string; items: Row[] }[], help };
    const scored = rows.map((it) => {
      const title = norm(it.title);
      const kw = norm(it.kw + ' ' + META[it.type].alias);
      const desc = norm(it.desc);
      let score = 0, hits = 0;
      for (const t of terms) {
        let s = 0;
        if (title.split(/[^a-z0-9%.]+/).some((w) => w.startsWith(t))) s = 5;
        else if (title.includes(t)) s = 3;
        else if (kw.split(/\s+/).some((w) => w.startsWith(t))) s = 2;
        else if (desc.includes(t) || kw.includes(t)) s = 1;
        if (s) hits++;
        score += s;
      }
      return { it, score, all: hits === terms.length };
    });
    let found = scored.filter((x) => x.all && x.score > 0);
    if (!found.length) found = scored.filter((x) => x.score > 0 && terms.length > 1);
    found.sort((a, b) => b.score - a.score);
    found = found.slice(0, 12);
    const byType = new Map<SearchType, Row[]>();
    for (const x of found) {
      const list = byType.get(x.it.type) ?? [];
      if (list.length < 5) list.push(x.it);
      byType.set(x.it.type, list);
    }
    return {
      terms: terms.filter((t) => t.length >= 2),
      groups: [...byType].map(([t, items]) => ({ label: META[t].group, items })),
      help,
    };
  }

  function highlight(text: string, terms: string[]) {
    if (!terms.length) return esc(text);
    const low = norm(text);
    const mark = new Array(text.length).fill(false);
    for (const t of terms) {
      let i = low.indexOf(t);
      while (i > -1) { for (let k = i; k < i + t.length && k < text.length; k++) mark[k] = true; i = low.indexOf(t, i + t.length); }
    }
    let out = '', run = '', on = false;
    const flush = () => { if (run) out += on ? `<mark>${esc(run)}</mark>` : esc(run); run = ''; };
    for (let k = 0; k < text.length; k++) { if (mark[k] !== on) { flush(); on = mark[k]; } run += text[k]; }
    flush();
    return out;
  }

  function kindOf(it: Row) {
    if (it.resume) return 'Download';
    if (it.ext) return 'Opens ↗';
    if (it.toHome) return 'On home';
    if (it.type === 'section') return 'Jump';
    return META[it.type].label;
  }

  function rowHtml(it: Row, idx: number, terms: string[]) {
    const m = META[it.type];
    const attrs = [
      `id="sr-${idx}"`, `class="kh-res"`, `role="option"`, `aria-selected="${idx === active}"`,
      `href="${esc(it.to)}"`, `data-idx="${idx}"`,
      it.ext ? 'target="_blank" rel="noopener"' : '',
      it.resume ? `download="${esc(data.resume.filename)}"` : '',
    ].join(' ');
    return `<a ${attrs}>
      <span class="kh-res-ic" aria-hidden="true" style="background:${m.tint};color:${m.ink}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[m.icon]}</svg></span>
      <span class="kh-res-txt"><span class="kh-res-t">${highlight(it.title, terms)}</span><span class="kh-res-d">${esc(it.desc)}</span></span>
      <span class="kh-res-k">${kindOf(it)}</span>
    </a>`;
  }

  function helpHtml() {
    const c = data.contact;
    return `<div class="kh-help">
      <div><p class="kh-help-t">Get in touch</p><p class="kh-help-s">The quickest ways to reach me.</p></div>
      <div class="kh-help-row"><span>Email</span><span>${esc(c.email)}</span><button type="button" data-copy-email data-label="Copy" data-done="Copied">Copy</button></div>
      <div class="kh-help-row"><span>LinkedIn</span><a href="${esc(c.linkedin)}" target="_blank" rel="noopener">${esc(c.linkedinLabel)} ↗</a></div>
      <div class="kh-help-row"><span>Résumé</span><a href="${esc(data.resume.href)}" download="${esc(data.resume.filename)}" data-resume>Download PDF</a></div>
      <div class="kh-help-row"><span>Based in</span><span>${esc(c.basedIn)}</span></div>
    </div>`;
  }

  function render() {
    const q = input.value.trim();
    clearBtn.hidden = !input.value.length;
    let html = '';
    let groups: { label: string; items: Row[] }[];
    let terms: string[] = [];
    let help = false;
    if (!q) {
      html += `<div class="kh-try"><p class="kh-label">Try searching for</p><div class="kh-chips">${CHIPS.map((c) => `<button type="button" class="kh-chip" data-chip="${esc(c)}">${esc(c)}</button>`).join('')}</div></div>`;
      groups = [{ label: onHome ? 'Jump to a section' : 'Jump to the homepage', items: rows.filter((r) => r.type === 'section') }];
    } else {
      const res = search(q);
      groups = res.groups; terms = res.terms; help = res.help;
      if (help) html += helpHtml();
    }
    flat = groups.flatMap((g) => g.items);
    if (active >= flat.length) active = 0;
    let i = 0;
    if (flat.length) {
      html += `<div role="listbox" id="search-results" aria-label="Search results">` + groups.map((g, gi) =>
        `<div role="group" aria-labelledby="sg-${gi}"><p class="kh-label" id="sg-${gi}">${esc(g.label)}</p>${g.items.map((it) => rowHtml(it, i++, terms)).join('')}</div>`
      ).join('') + `</div>`;
    }
    const none = !!q && !flat.length && !help;
    if (none) {
      html += `<div class="kh-none"><p class="kh-none-t">Nothing on this site matches “${esc(q)}”</p><p>Try a product name, a metric or a section. If you're looking for something I haven't written up yet, ask me directly.</p><button type="button" class="btn btn--primary" data-ask-help>Show contact details</button></div>`;
    }
    results.innerHTML = html;
    status.textContent = !q
      ? 'Searches case studies, metrics, research, experience and sections'
      : flat.length ? `${flat.length} ${flat.length === 1 ? 'result' : 'results'}` : help ? 'Contact details' : 'No results';
    syncActive();
  }

  function syncActive() {
    results.querySelectorAll<HTMLElement>('.kh-res').forEach((el) => {
      el.setAttribute('aria-selected', String(Number(el.dataset.idx) === active));
    });
    if (open && flat.length) input.setAttribute('aria-activedescendant', `sr-${active}`);
    else input.removeAttribute('aria-activedescendant');
    results.querySelector(`#sr-${active}`)?.scrollIntoView({ block: 'nearest' });
  }

  function setOpen(v: boolean) {
    open = v;
    panel.hidden = !v;
    input.setAttribute('aria-expanded', String(v));
    if (v) { setMenu(false); hidePop(); render(); }
    else header!.classList.remove('kh-sx');
    syncOverlay();
  }

  function go(it: Row) {
    if (it.resume) { triggerResume(); setOpen(false); return; }
    if (data.page === 'work' && it.workId) {
      setOpen(false);
      window.dispatchEvent(new CustomEvent('work:find', { detail: it.workId }));
      return;
    }
    if (it.ext) { window.open(it.to, '_blank', 'noopener'); setOpen(false); return; }
    if (it.to.startsWith('#')) {
      setOpen(false);
      document.getElementById(it.to.slice(1))?.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
      history.replaceState(null, '', it.to);
      return;
    }
    window.location.href = it.to;
  }

  input.addEventListener('focus', () => { if (!open) { active = 0; setOpen(true); } });
  input.addEventListener('input', () => { active = 0; if (!open) setOpen(true); else render(); });
  input.addEventListener('keydown', (e) => {
    const n = flat.length;
    if (e.key === 'ArrowDown') { e.preventDefault(); if (!open) setOpen(true); if (n) { active = (active + 1) % n; syncActive(); } }
    else if (e.key === 'ArrowUp') { e.preventDefault(); if (n) { active = (active - 1 + n) % n; syncActive(); } }
    else if (e.key === 'Enter') { e.preventDefault(); const r = flat[active]; if (r) go(r); }
    else if (e.key === 'Escape') { setOpen(false); input.blur(); }
  });
  results.addEventListener('mousemove', (e) => {
    const row = (e.target as HTMLElement).closest<HTMLElement>('.kh-res');
    if (row && Number(row.dataset.idx) !== active) { active = Number(row.dataset.idx); syncActive(); }
  });
  results.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    const chip = t.closest<HTMLElement>('[data-chip]');
    if (chip) { input.value = chip.dataset.chip || ''; active = 0; render(); input.focus(); return; }
    if (t.closest('[data-ask-help]')) { input.value = 'get help'; active = 0; render(); input.focus(); return; }
    const row = t.closest<HTMLAnchorElement>('.kh-res');
    if (row) {
      const it = flat[Number(row.dataset.idx)];
      if (it?.resume) { showPop(); setOpen(false); return; }  // the link's own download runs
      if (it && (it.to.startsWith('#') || (data.page === 'work' && it.workId))) { e.preventDefault(); go(it); return; }
      setTimeout(() => setOpen(false), 0);
    }
  });
  clearBtn.addEventListener('click', () => { input.value = ''; active = 0; render(); input.focus(); });
  cancelBtn.addEventListener('click', () => { input.value = ''; setOpen(false); });
  header.querySelector('[data-expand]')?.addEventListener('click', () => {
    header.classList.add('kh-sx'); active = 0; setOpen(true); setTimeout(() => input.focus(), 0);
  });

  /* ---------- menu ---------- */
  function setMenu(v: boolean) {
    menuOpen = v;
    menu.hidden = !v;
    menuBtn.setAttribute('aria-expanded', String(v));
    menuBtn.setAttribute('aria-label', v ? 'Close menu' : 'Open menu');
    syncOverlay();
  }
  menuBtn.addEventListener('click', () => { const v = !menuOpen; if (v) { setOpen(false); hidePop(); } setMenu(v); });
  menu.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('a')) setMenu(false); });

  /* ---------- résumé toast ---------- */
  let popTimer = 0;
  function showPop() {
    setMenu(false);
    if (open) setOpen(false);
    pop.hidden = false;
    syncOverlay();
    window.clearTimeout(popTimer);
    popTimer = window.setTimeout(hidePop, 8000);
  }
  function hidePop() { pop.hidden = true; syncOverlay(); }
  function triggerResume() {
    const a = document.createElement('a');
    a.href = data.resume.href; a.download = data.resume.filename;
    document.body.appendChild(a); a.click(); a.remove();
    showPop();
  }
  // Any résumé link on the page (header, hero CTA, help card) shows the toast. The link's own download runs.
  document.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    if (t.closest('[data-resume], [data-resume-again]')) showPop();
    const copy = t.closest<HTMLButtonElement>('[data-copy-email]');
    if (copy) copyEmail(copy);
  });
  pop.querySelector('[data-close-pop]')?.addEventListener('click', hidePop);

  /* ---------- copy email ---------- */
  function copyEmail(btn: HTMLButtonElement) {
    const label = btn.querySelector('span') ?? btn;
    navigator.clipboard?.writeText(data.contact.email).then(() => {
      label.textContent = btn.dataset.done || 'Copied';
      window.setTimeout(() => { label.textContent = btn.dataset.label || 'Copy'; }, 2000);
    }, () => {});
  }

  /* ---------- overlay & escape ---------- */
  function syncOverlay() {
    const any = open || menuOpen;
    backdrop.hidden = !any;
    backdrop.classList.toggle('is-search', open);
    backdrop.classList.toggle('is-menu', !open && menuOpen);
    onScroll();
  }
  backdrop.addEventListener('click', () => { setOpen(false); setMenu(false); hidePop(); });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (menuOpen) { setMenu(false); menuBtn.focus(); }
    if (!pop.hidden) hidePop();
    if (open) setOpen(false);
  });

  /* ---------- dark sections & auto-hide ---------- */
  const autoHide = header.dataset.autoHide === 'true';
  const darkSections = Array.from(document.querySelectorAll<HTMLElement>('[data-nav-dark="true"]'));
  let lastY = window.scrollY;
  let hidden = false;
  function onScroll() {
    const mid = 32;
    const dark = darkSections.some((el) => { const r = el.getBoundingClientRect(); return r.top <= mid && r.bottom >= mid; });
    header!.classList.toggle('kh-dark', dark);
    if (!autoHide) return;
    const y = window.scrollY;
    let hid = hidden;
    if (open || menuOpen || header!.classList.contains('kh-sx') || !pop.hidden || y < 80) hid = false;
    else if (y > lastY + 6) hid = true;
    else if (y < lastY - 6) hid = false;
    if (Math.abs(y - lastY) > 6 || y < 80) lastY = y;
    if (hid !== hidden) { hidden = hid; header!.classList.toggle('kh-hid', hid); }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();
}

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
