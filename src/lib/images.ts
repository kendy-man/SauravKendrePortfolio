import type { ImageMetadata } from 'astro';

// Images from the live site stay in site/img/ (the live site keeps working from the same files).
// New images for V3 live in src/assets/img/. Both are written the same way, e.g. "img/invoicing/simulator.webp".
const files = import.meta.glob<{ default: ImageMetadata }>(
  ['/site/img/**/*.{webp,png,jpg,jpeg}', '/src/assets/img/**/*.{webp,png,jpg,jpeg}'],
  { eager: true },
);

export function getImage(path: string): ImageMetadata {
  const rel = path.replace(/^\/?(site\/|src\/assets\/)?/, '').replace(/^(?!img\/)/, 'img/');
  const hit = files['/site/' + rel] ?? files['/src/assets/' + rel];
  if (!hit) throw new Error(`Image not found: ${path} (looked in site/${rel} and src/assets/${rel})`);
  return hit.default;
}
