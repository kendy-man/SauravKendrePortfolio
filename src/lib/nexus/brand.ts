// "Bind meaning, not colour": change the one primitive and every live Nexus component on the
// page follows, including the hero's Order list. Ported from the supplied page
// (public/interactive/nexus-design-system.html).
import { g, loadNexus, failAll, mount } from './load';

const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, t: number) =>
  '#' + hx(a).map((v, i) => Math.round(v + (hx(b)[i] - v) * t).toString(16).padStart(2, '0')).join('');
const STEPS = ['purple-100', 'purple-200', 'purple-250', 'purple-300', 'purple-400', 'purple-500', 'purple-700', 'purple-darkest'];

/** Re-derives the purple family from one colour, for the demo, on every Nexus stage on the page. */
function brand(box: HTMLElement, c: string) {
  const map: Record<string, string> | null = c.toUpperCase() === '#6F0881' ? null : {
    'purple-100': mix('#ffffff', c, 0.04), 'purple-200': mix('#ffffff', c, 0.13), 'purple-250': mix('#ffffff', c, 0.5),
    'purple-300': mix('#ffffff', c, 0.65), 'purple-400': mix(c, '#9a9a9a', 0.45), 'purple-500': c,
    'purple-700': mix('#000000', c, 0.7), 'purple-darkest': mix('#000000', c, 0.4),
  };
  document.querySelectorAll<HTMLElement>('.nx-stage').forEach((st) => {
    for (const k of STEPS) {
      if (map) st.style.setProperty('--' + k, map[k]); else st.style.removeProperty('--' + k);
    }
  });
  box.style.setProperty('--b', c);
  const hex = box.querySelector('[data-hex]');
  if (hex) hex.textContent = c.toUpperCase();
}

export async function initBrand(box: HTMLElement) {
  const stage = box.querySelector<HTMLElement>('.nx-stage')!;
  const chips = [...box.querySelectorAll<HTMLButtonElement>('[data-c]')];
  for (const b of chips) {
    b.addEventListener('click', () => {
      for (const o of chips) o.setAttribute('aria-pressed', String(o === b));
      brand(box, b.dataset.c!);
    });
  }

  if (!(await loadNexus())) { failAll(); return; }
  const N = g().Nexus;
  const h = g().React.createElement;
  mount(stage,
    h('div', { style: { padding: 24, display: 'flex', flexWrap: 'wrap', gap: 28, alignItems: 'flex-start', background: 'var(--surface-page)', width: 1120 } },
      h('div', { style: { display: 'flex', flexDirection: 'column', gap: 14 } },
        h('div', { style: { display: 'flex', gap: 12, alignItems: 'center' } },
          h(N.Button, { variant: 'primary', size: 'M', iconLeft: 'add-fill', label: 'Add Delivery' }),
          h(N.Button, { variant: 'secondary', size: 'M', label: 'Cancel' }),
          h(N.Button, { variant: 'tertiary', size: 'M', label: 'Edit' }),
          h(N.Button, { variant: 'link', size: 'M', label: 'View order' })),
        h(N.InputField, { label: 'Customer ID *', value: 'CUST-10482', state: 'Focus', readOnly: true }),
        h('div', { style: { display: 'flex', gap: 10, alignItems: 'center' } }, h(N.OrderTypeBadge, { type: 'Delivery' }), h(N.Toast, { type: 'Info', message: 'Trip plan saved as draft' }))),
      h(N.Modal, { overlay: false, title: 'Deletion Confirmation', footer: { primaryLabel: 'Delete', primaryIcon: 'delete-bin-line' } })), 1120);
}
