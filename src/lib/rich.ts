import { marked } from 'marked';

// [ADD: ...], [METRIC], [X MONTHS, YEAR] and similar become visible placeholders.
// Runs on rendered HTML, so Markdown links ([text](url)) are already gone by then.
const PLACEHOLDER = /\[([^\]<>\n]{1,240})\]/g;
export const placeholders = (html: string) => html.replace(PLACEHOLDER, '<span class="ph">[$1]</span>');

// The live site marks emphasis with ==text==; the V3 design has no highlight style, so drop the marks.
const clean = (md: string) => md.replace(/==(.+?)==/g, '$1');

/** Inline Markdown (bold, italics, links) with placeholders. */
export const inline = (md = '') => placeholders(marked.parseInline(clean(md), { async: false }) as string);

/** Block Markdown (paragraphs, lists) with placeholders. */
export const block = (md = '') => placeholders(marked.parse(clean(md), { async: false }) as string);
