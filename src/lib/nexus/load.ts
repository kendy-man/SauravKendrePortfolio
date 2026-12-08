// Loads the Nexus component library (React UMD + the Nexus bundle, about 2 MB) once per page,
// for the live demos in the Nexus case studies. Files live in public/interactive/nexus/,
// shared with the standalone interactive pages.

const BASE = '/interactive/nexus/';
const SCRIPTS = ['react.production.min.js', 'react-dom.production.min.js', 'bundle.js'];

// The UMD builds put React, ReactDOM and Nexus on window.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Any = any;
export const g = () => window as Any;

let loading: Promise<boolean> | undefined;

function addScript(src: string) {
  return new Promise<void>((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src;
    s.async = false;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error(`Could not load ${src}`));
    document.head.appendChild(s);
  });
}

/** Resolves true once window.Nexus is ready, false if it could not load. */
export function loadNexus(): Promise<boolean> {
  if (loading) return loading;
  if (!document.querySelector('link[data-nexus-css]')) {
    const l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = BASE + 'nexus-embed.css';
    l.dataset.nexusCss = '';
    document.head.appendChild(l);
  }
  loading = SCRIPTS.reduce((p, f) => p.then(() => addScript(BASE + f)), Promise.resolve())
    .then(() => Boolean(g().Nexus && g().ReactDOM))
    .catch(() => false);
  return loading;
}

/** Shows the failure message in every stage still waiting. */
export function failAll() {
  document.querySelectorAll<HTMLElement>('.nx-stage .nx-wait').forEach((w) => {
    w.textContent = 'The component library could not load here.';
  });
}

export interface Mounted { st: HTMLElement; sc: HTMLElement; root: HTMLElement; fit: () => void }

/**
 * Renders a React element at its natural width inside a stage, scaled down to fit.
 * Same approach as the standalone pages.
 */
export function mount(st: HTMLElement, el: Any, natW?: number): Mounted {
  st.innerHTML = '<div class="nx-scaler"><div class="nx-root"></div></div>';
  const sc = st.firstChild as HTMLElement;
  const root = sc.firstChild as HTMLElement;
  if (natW) sc.style.width = natW + 'px';
  // The stage holds the cover's aspect ratio while loading; from here its height follows the render.
  st.style.aspectRatio = 'auto';
  g().ReactDOM.createRoot(root).render(el);
  const fit = () => {
    sc.style.transform = 'none';
    const w = natW || sc.scrollWidth;
    const hh = sc.scrollHeight;
    const s = Math.min(1, st.clientWidth / w);
    sc.style.transform = `scale(${s})`;
    st.style.height = Math.ceil(hh * s) + 'px';
    st.dataset.s = String(s);
  };
  new ResizeObserver(fit).observe(st);
  setTimeout(fit, 80);
  setTimeout(fit, 600);
  document.fonts?.ready.then(fit);
  return { st, sc, root, fit };
}
