import type { ImageMetadata } from 'astro';

// Images stay in site/img/ (the live site keeps working from the same files).
// Paths are written as they are on the live site, e.g. "img/invoicing/simulator.webp".
const files = import.meta.glob<{ default: ImageMetadata }>('/site/img/**/*.{webp,png,jpg,jpeg}', { eager: true });

export function getImage(path: string): ImageMetadata {
  const key = '/site/' + path.replace(/^\/?(site\/)?/, '').replace(/^(?!img\/)/, 'img/');
  const hit = files[key];
  if (!hit) throw new Error(`Image not found: ${path} (looked for ${key})`);
  return hit.default;
}
