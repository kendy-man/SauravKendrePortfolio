// Work index behaviour (design-reference/Work.dc.html): category tabs and dropdown, topic chips with
// live counts, context and sort, grid/list view, removable pills, grouping, and URL state.
// Items are rendered on the server; this only moves, numbers and hides them.

type Cat = 'all' | 'product' | 'focused' | 'consumer' | 'research';
interface State { cat: Cat; topics: string[]; ctx: string; sort: string; view: 'grid' | 'list' }

const CATS: Exclude<Cat, 'all'>[] = ['product', 'focused', 'consumer', 'research'];
const CTX: Record<string, string> = { b2b: 'B2B SaaS', b2c: 'B2C', academic: 'Academic' };
const DEPTH: Record<string, number> = { 'Case study': 4, Study: 3, 'Design exercise': 3, Overview: 2, 'Short read': 1, Prototype: 1, Concept: 1 };
const slug = (s: string) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const X = '<svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"></path></svg>';

export function initWork() {
  const bar = document.querySelector<HTMLElement>('[data-work]');
  const main = document.querySelector<HTMLElement>('[data-work-main]');
  if (!bar || !main) return;
  const $ = <T extends Element>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel);
  const $$ = <T extends Element>(sel: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(sel));
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const items = $$<HTMLLIElement>('.wi', main).map((el) => ({
    el,
    id: el.dataset.id!,
    cat: el.dataset.cat as Cat,
    ctx: el.dataset.ctx!,
    fmt: el.dataset.fmt!,
    title: el.dataset.title!,
    order: Number(el.dataset.order),
    topics: (el.dataset.topics || '').split('|').filter(Boolean),
  }));
  const topicNames = $$<HTMLButtonElement>('[data-topic]', bar).map((b) => b.dataset.topic!);
  const results = $<HTMLElement>('[data-results]', main)!;
  const sections = Object.fromEntries($$<HTMLElement>('[data-sec]', main).map((s) => [s.dataset.sec!, s]));
  const lists = Object.fromEntries($$<HTMLElement>('[data-list]', main).map((l) => [l.dataset.list!, l]));
  const frow = $<HTMLElement>('[data-frow]', bar)!;
  const fbtn = $<HTMLButtonElement>('[data-filters]', bar)!;
  const ddBtn = $<HTMLButtonElement>('[data-dd]', bar)!;
  const ddMenu = $<HTMLElement>('#cat-menu', bar)!;
  const ddScrim = $<HTMLButtonElement>('[data-dd-close]', bar)!;
  const ctxSel = $<HTMLSelectElement>('[data-ctx]', bar)!;
  const sortSel = $<HTMLSelectElement>('[data-sort]', bar)!;

  /* ---------- state <-> URL ---------- */
  const q = new URLSearchParams(location.search);
  const qCat = q.get('cat') as Cat | null;
  const qTopics = (q.get('topic') || '').split(',').map((t) => topicNames.find((n) => slug(n) === slug(t))).filter(Boolean) as string[];
  const st: State = {
    cat: qCat && (CATS as string[]).includes(qCat) ? qCat : 'all',
    topics: qTopics,
    ctx: CTX[q.get('context') || ''] ? (q.get('context') as string) : 'all',
    sort: ['curated', 'short', 'deep', 'az'].includes(q.get('sort') || '') ? (q.get('sort') as string) : 'curated',
    view: q.get('view') === 'list' ? 'list' : 'grid',
  };
  let filtersOpen = false; // closed by default; the Filters button opens it

  function writeUrl() {
    const p = new URLSearchParams();
    if (st.cat !== 'all') p.set('cat', st.cat);
    if (st.topics.length) p.set('topic', st.topics.map(slug).join(','));
    if (st.ctx !== 'all') p.set('context', st.ctx);
    if (st.sort !== 'curated') p.set('sort', st.sort);
    if (st.view !== 'grid') p.set('view', st.view);
    const s = p.toString();
    history.replaceState(null, '', location.pathname + (s ? `?${s}` : '') + location.hash);
  }

  /* ---------- render ---------- */
  const pCtx = (it: (typeof items)[number]) => st.ctx === 'all' || it.ctx === st.ctx;
  const pTop = (it: (typeof items)[number]) => !st.topics.length || st.topics.some((t) => it.topics.includes(t));
  const pCat = (it: (typeof items)[number]) => st.cat === 'all' || it.cat === st.cat;

  function render() {
    const base = items.filter((it) => pCtx(it) && pTop(it));
    const counts: Record<string, number> = { all: base.length };
    CATS.forEach((c) => (counts[c] = base.filter((it) => it.cat === c).length));
    $$<HTMLElement>('[data-count]', bar).forEach((n) => (n.textContent = String(counts[n.dataset.count!])));

    $$<HTMLButtonElement>('[data-cat]', bar).forEach((b) => {
      const on = b.dataset.cat === st.cat;
      b.setAttribute('aria-pressed', String(on));
      b.classList.toggle(b.classList.contains('ddi') ? 'ddi-on' : 'tab-on', on);
    });
    const cur = $<HTMLButtonElement>(`.tab[data-cat="${st.cat}"]`, bar)!;
    $<HTMLElement>('[data-dd-label]', bar)!.textContent = st.cat === 'all' ? 'All' : cur.childNodes[1]?.textContent?.trim() || st.cat;
    $<HTMLElement>('[data-dd-count]', bar)!.textContent = String(counts[st.cat]);
    const dot = $<HTMLElement>('[data-dd-dot]', bar)!;
    dot.hidden = st.cat === 'all';
    if (st.cat !== 'all') dot.style.background = `var(--${st.cat}-dot)`;

    const forChips = items.filter((it) => pCtx(it) && pCat(it));
    $$<HTMLButtonElement>('[data-topic]', bar).forEach((b) => {
      const t = b.dataset.topic!;
      const on = st.topics.includes(t);
      const n = forChips.filter((it) => it.topics.includes(t)).length;
      b.setAttribute('aria-pressed', String(on));
      b.disabled = !on && n === 0;
      $<HTMLElement>('[data-tcount]', b)!.textContent = String(n);
    });
    ctxSel.value = st.ctx;
    sortSel.value = st.sort;

    const res = items.filter((it) => pCtx(it) && pTop(it) && pCat(it));
    if (st.sort === 'az') res.sort((a, b) => a.title.localeCompare(b.title));
    else if (st.sort === 'short') res.sort((a, b) => DEPTH[a.fmt] - DEPTH[b.fmt] || a.order - b.order);
    else if (st.sort === 'deep') res.sort((a, b) => DEPTH[b.fmt] - DEPTH[a.fmt] || a.order - b.order);
    else res.sort((a, b) => a.order - b.order);

    const shown = new Set(res.map((it) => it.id));
    items.forEach((it) => (it.el.hidden = !shown.has(it.id)));

    const grouped = st.cat === 'all' && st.sort === 'curated';
    let n = 0;
    const place = (it: (typeof items)[number], key: string) => {
      lists[key].appendChild(it.el);
      n++;
      $<HTMLElement>('[data-num]', it.el)!.textContent = String(n).padStart(2, '0');
    };
    if (grouped) {
      CATS.forEach((c) => {
        const its = res.filter((it) => it.cat === c);
        its.forEach((it) => place(it, c));
        sections[c].hidden = its.length === 0;
        $<HTMLElement>('[data-sec-count]', sections[c])!.textContent = String(its.length);
      });
      sections.flat.hidden = true;
    } else {
      res.forEach((it) => place(it, 'flat'));
      CATS.forEach((c) => (sections[c].hidden = true));
      sections.flat.hidden = res.length === 0;
    }
    // Hidden items go back to their own section so the markup stays tidy.
    items.filter((it) => !shown.has(it.id)).forEach((it) => lists[it.cat].appendChild(it.el));

    results.dataset.mode = st.view;
    $$<HTMLButtonElement>('[data-view]', bar).forEach((b) => {
      const on = b.dataset.view === st.view;
      b.classList.toggle('vbtn-on', on);
      b.setAttribute('aria-pressed', String(on));
    });

    $<HTMLElement>('[data-shown]', main)!.textContent = String(res.length);
    $<HTMLElement>('[data-empty]', main)!.hidden = res.length > 0;

    const pills = $<HTMLElement>('[data-pills]', main)!;
    pills.innerHTML = '';
    const pill = (label: string, remove: () => void) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'pill';
      b.setAttribute('aria-label', `Remove filter: ${label}`);
      b.innerHTML = `${label.replace(/</g, '&lt;')} ${X}`;
      b.addEventListener('click', () => { remove(); update(); });
      pills.appendChild(b);
    };
    st.topics.forEach((t) => pill(t, () => (st.topics = st.topics.filter((x) => x !== t))));
    if (st.ctx !== 'all') pill(CTX[st.ctx], () => (st.ctx = 'all'));
    const anyActive = st.topics.length > 0 || st.ctx !== 'all' || st.cat !== 'all';
    $$<HTMLButtonElement>('.linkbtn[data-clear]', main).forEach((b) => (b.hidden = !anyActive));

    const fc = st.topics.length + (st.ctx !== 'all' ? 1 : 0);
    const badge = $<HTMLElement>('[data-fbadge]', bar)!;
    badge.hidden = fc === 0;
    badge.textContent = String(fc);
    fbtn.setAttribute('aria-label', fc ? `Filters, ${fc} active` : 'Filters');

    frow.hidden = !filtersOpen;
    fbtn.setAttribute('aria-expanded', String(filtersOpen));
    fbtn.classList.toggle('fbtn-on', filtersOpen);
  }
  const update = () => { render(); writeUrl(); };

  /* ---------- events ---------- */
  const setDd = (open: boolean) => {
    ddMenu.hidden = !open;
    ddScrim.hidden = !open;
    ddBtn.setAttribute('aria-expanded', String(open));
  };
  bar.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    const cat = t.closest<HTMLButtonElement>('[data-cat]');
    const topic = t.closest<HTMLButtonElement>('[data-topic]');
    const view = t.closest<HTMLButtonElement>('[data-view]');
    if (cat) {
      st.cat = cat.dataset.cat as Cat;
      if (cat.classList.contains('ddi')) { setDd(false); ddBtn.focus(); }
      update();
    } else if (topic) {
      const v = topic.dataset.topic!;
      st.topics = st.topics.includes(v) ? st.topics.filter((x) => x !== v) : [...st.topics, v];
      update();
    } else if (view) {
      st.view = view.dataset.view as State['view'];
      update();
    } else if (t.closest('[data-filters]')) {
      filtersOpen = !filtersOpen;
      setDd(false);
      render();
    } else if (t.closest('[data-dd]')) {
      setDd(ddMenu.hidden);
    } else if (t.closest('[data-dd-close]')) {
      setDd(false);
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !ddMenu.hidden) { setDd(false); ddBtn.focus(); }
  });
  ctxSel.addEventListener('change', () => { st.ctx = ctxSel.value; update(); });
  sortSel.addEventListener('change', () => { st.sort = sortSel.value; update(); });
  main.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('[data-clear]')) {
      st.cat = 'all'; st.topics = []; st.ctx = 'all';
      update();
    }
  });

  /* ---------- picking an item in the header search ---------- */
  let flashT = 0;
  function find(id: string) {
    st.cat = 'all'; st.topics = []; st.ctx = 'all'; st.sort = 'curated';
    update();
    const el = document.getElementById(`w-${id}`);
    if (!el) return;
    el.classList.add('flash');
    el.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'center' });
    (el.querySelector<HTMLAnchorElement>(st.view === 'grid' ? '.wcard' : '.lrow') ?? el).focus({ preventScroll: true });
    clearTimeout(flashT);
    flashT = window.setTimeout(() => el.classList.remove('flash'), 2200);
  }
  window.addEventListener('work:find', (e) => find((e as CustomEvent<string>).detail));

  render();
  if (location.hash.startsWith('#w-')) find(location.hash.slice(3));
}
