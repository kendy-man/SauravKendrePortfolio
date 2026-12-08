// Hero of the Nexus design system case: Order › All Orders rendered live from the Nexus library,
// with an X-ray that outlines every organism, molecule or atom on it.
// Ported from the supplied page (public/interactive/nexus-design-system.html). Rows are QA sample data.
import { g, loadNexus, failAll, mount, type Any } from './load';

const navItems = (active: string) => {
  const L = [['Live'], ['Control Tower'], ['Fleet', 'Chevron'], ['Order', 'Chevron'], ['Customer', 'Chevron'], ['Routes', 'Icon Chevron'], ['Reports & Analytics', 'Chevron'], ['Payments', 'Chevron']];
  return { items: L.map((x) => ({ label: x[0], trailing: x[1] || 'None', state: x[0] === active ? 'Active' : 'Default' })) };
};

const cols = [
  { key: 'order', title: 'Order No.', type: 'Link', href: () => '#' }, { key: 'type', title: 'Order Type', filter: 'Select' },
  { key: 'status', title: 'Order Status', filter: 'Select' }, { key: 'date', title: 'Order Date' }, { key: 'loc', title: 'Delivery Location Type' },
  { key: 'origin', title: 'Origin' }, { key: 'dest', title: 'Destination' }, { key: 'territory', title: 'Territory Name', filter: 'Select' },
  { key: 'trip', title: 'Trip No.', type: 'Link', href: () => '#' }];

const raw = [
  ['26102026000001', 'Deliver', 'Not Dispatched', '10/25/2026 03:44 AM', '', 'PandaGo_Carrier', '9 Sentul Crescent, #03-05', 'Geofence Not Mapped', ''],
  ['25Oct_11', 'Deliver', 'Not Dispatched', '10/25/2026 07:00 AM', '', 'PandaGo_Carrier', '9 Sentul Crescent, #03-05', 'Geofence Not Mapped', ''],
  ['25Oct_10', 'Deliver', 'Not Dispatched', '10/25/2026 09:04 AM', '', 'PandaGo_Carrier', '9 Sentul Crescent, #03-05', '', ''],
  ['25Oct_09', 'Deliver', 'Not Dispatched', '10/25/2026 08:31 AM', '', 'PandaGo_Carrier', '9 Sentul Crescent, #03-05', '', ''],
  ['FM_2417387758', 'Deliver', 'Delivered', '10/24/2026 11:56 PM', '', 'Bandra', 'supreme business park', 'assd', 'TRIP-210859'],
  ['DeliveryOTP_841537301', 'Deliver', 'Delivered', '04/02/2026 08:00 AM', 'Home', 'Borivali', 'supreme business park', 'Geofence Not Mapped', 'TRIP-210857'],
  ['PickupOTP_7697458905', 'Pickup', 'Not Dispatched', '04/02/2026 04:00 PM', 'Home', 'supreme business park', 'Bandra', 'assd', ''],
  ['FM_7467058274', 'Deliver', 'Delivered', '10/25/2026 07:22 AM', '', 'Bandra', 'supreme business park', 'assd', 'TRIP-210856'],
  ['FM_8863514617', 'Deliver', 'Delivered', '10/24/2026 11:15 PM', '', 'Bandra', 'supreme business park', 'assd', 'TRIP-210854'],
  ['FM_9556005714', 'Deliver', 'Delivered', '10/24/2026 11:08 PM', '', 'Bandra', 'supreme business park', 'assd', 'TRIP-210853'],
  ['FM_1180294471', 'Deliver', 'Attempted Delivery', '10/24/2026 10:02 PM', '', 'Bandra', 'supreme business park', 'assd', 'TRIP-210849'],
  ['FM_3302957117', 'Deliver', 'Delivered', '10/24/2026 09:30 PM', '', 'Bandra', 'supreme business park', 'assd', 'TRIP-210848'],
  ['FM_6738155424', 'Deliver', 'Delivered', '10/24/2026 08:44 PM', 'Office', 'Bandra', 'supreme business park', 'assd', 'TRIP-210846'],
  ['ORD00006584', 'Deliver', 'Delivered', '10/24/2026 06:10 PM', '', 'Mumbai', 'Mumbai, INDIA, 400080', '', 'TRIP-210840'],
  ['PD-9842942576', 'Pickup', 'Attempted Delivery', '10/24/2026 05:42 PM', '', '15 Nicolas Ghanmah', 'Bandra', '', 'TRIP-210838'],
  ['PD_2310_1732_0', 'Pickup', 'Attempted Delivery', '10/23/2026 05:32 PM', '', 'GrabExpress_Singapore', '9 Sentul Crescent, #03-05', '', 'TRIP-210831']];

const rows = raw.map((r) => ({ id: r[0], __label: r[0], order: r[0], type: r[1], status: r[2], date: r[3], loc: r[4], origin: r[5], dest: r[6], territory: r[7], trip: r[8] }));

const orderActions = [{ label: 'Assign Now', trailing: 'Caret' }, { label: 'Suggest Trips', icon: 'route-line' }, { label: 'Bulk Update', icon: 'edit-box-line' }, { label: 'Update', trailing: 'Caret' }, { label: 'Mark as', trailing: 'Caret' }, { label: 'Notify', trailing: 'Caret' }, { label: 'More', trailing: 'Caret' }];

// Which component names count as organisms (o), molecules (m) and atoms (a) on this screen.
const LV: Record<'o' | 'm' | 'a', string[]> = {
  o: ['AppShell', 'HeaderNavigation', 'PageHeader', 'PageHeaderActionsOrders', 'Table'],
  m: ['HeaderNavItem', 'HeaderAction', 'TableToolbar', 'Pagination', 'TableRow', 'TableCell'],
  a: ['Button', 'Checkbox', 'CountBadge', 'BreadcrumbItem', 'BreadcrumbSeparator', 'ToolbarButton', 'Select', 'TableHeaderCellSelectAll', 'TableHeaderCell', 'TextFilter', 'CellContentCheckbox', 'CellContentLink', 'CellContentText', 'AiLauncher'],
};
const ALIAS: Record<string, string> = { btn: 'Button', check: 'Checkbox' };
const pascal = (c: string) => ALIAS[c] || c.split('-').filter(Boolean).map((s) => s[0].toUpperCase() + s.slice(1)).join('');
const NAMES = { o: 'organisms', m: 'molecules', a: 'atoms' } as const;

export async function initXray(box: HTMLElement) {
  const stage = box.querySelector<HTMLElement>('.nx-stage')!;
  const readout = box.querySelector<HTMLElement>('[data-readout]')!;
  const buttons = [...box.querySelectorAll<HTMLButtonElement>('[data-view]')];

  if (!(await loadNexus())) { failAll(); return; }
  const N = g().Nexus;
  const h = g().React.createElement;

  const hero = mount(stage,
    h('div', { style: { width: 1464, height: 900, position: 'relative', overflow: 'hidden' } },
      h(N.AppShell, { layout: 'Header Only', headerProps: { ...navItems('Order'), logoSrc: '/interactive/nexus/logo.png' } },
        h(N.PageHeader, { crumbs: [{ label: 'Order', href: '#' }, { label: 'All Orders', dropdown: true }], actions: h(N.PageHeaderActionsOrders, null) }),
        h('div', { style: { padding: '0 15px 15px' } },
          h(N.Table, { label: 'All Orders', selectType: 'Select', columns: cols, rows, toolbar: { counter: '1 - 50 of 1000+', selection: 'None', actions: orderActions } })))), 1464);

  // The sample rows' links go nowhere; keep clicks from jumping the page to the top.
  hero.root.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('a[href="#"]')) e.preventDefault(); });

  const inventory = () => {
    const found: Record<'o' | 'm' | 'a', [string, Element][]> = { o: [], m: [], a: [] };
    hero.root.querySelectorAll('[class*="nx-"]').forEach((el) => {
      for (const c of el.classList) {
        const m = /^nx-([a-z0-9-]+)$/.exec(c);
        if (!m || m[1].includes('--')) continue;
        const n = pascal(m[1]);
        for (const k of ['o', 'm', 'a'] as const) if (LV[k].includes(n)) found[k].push([n, el]);
      }
    });
    return found;
  };

  let mode: 'screen' | 'o' | 'm' | 'a' = 'screen';
  const xray = () => {
    hero.sc.querySelectorAll('.nx-xr').forEach((x) => x.remove());
    const f = inventory();
    const uniq = (k: 'o' | 'm' | 'a') => new Set(f[k].map((x) => x[0])).size;
    if (mode === 'screen') {
      readout.innerHTML = `<b>${uniq('o') + uniq('m') + uniq('a')}</b> library components on this screen · <b>0</b> one-offs`;
      return;
    }
    const k = mode;
    const s = parseFloat(hero.st.dataset.s || '1');
    const base = hero.sc.getBoundingClientRect();
    const lay = document.createElement('div');
    lay.className = 'nx-xr';
    lay.setAttribute('aria-hidden', 'true');
    const seen = new Set<string>();
    let html = '';
    for (const [n, el] of f[k]) {
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) continue;
      const x = (r.left - base.left) / s, y = (r.top - base.top) / s, w = r.width / s, hh = r.height / s;
      html += `<i class="${k}" style="left:${x}px;top:${y}px;width:${w}px;height:${hh}px"></i>`;
      if (!seen.has(n)) { seen.add(n); html += `<b class="${k}" style="left:${x}px;top:${y + (y < 18 ? 18 : 0)}px">${n}</b>`; }
    }
    lay.innerHTML = html;
    hero.sc.appendChild(lay);
    readout.innerHTML = `<b>${uniq(k)}</b> ${NAMES[k]} outlined · <b>${f[k].length}</b> instances`;
  };

  for (const b of buttons) {
    b.disabled = false;
    b.addEventListener('click', () => {
      mode = b.dataset.view as typeof mode;
      for (const o of buttons) { const on = o === b; o.setAttribute('aria-pressed', String(on)); o.classList.toggle('on', on); }
      xray();
    });
  }
  new ResizeObserver(() => xray()).observe(hero.st);
  setTimeout(xray, 700);
}
