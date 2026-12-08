import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Case study content model, for the approved template in the design canvas:
// "Case study: Invoicing, 0 to 1" (back link, chapter rail, Skim/Full, chapters of blocks).
// The file name is the slug. Text fields accept inline Markdown (**bold**, links) and [ADD: ...] placeholders.

const tone = z.enum(['accent', 'red', 'green', 'amber', 'muted', 'ink']);

const card = z.object({
  label: z.string().optional(),
  tone: tone.optional(),             // label colour
  title: z.string().optional(),
  body: z.string().optional(),
  dashed: z.boolean().optional(),    // dashed outline instead of a white card ("Next time")
});

const pin = z.object({ x: z.number(), y: z.number(), kind: z.enum(['decided', 'rejected', 'kept', 'tradeoff']) });
const note = z.object({ kind: z.enum(['decided', 'rejected', 'kept', 'tradeoff']), title: z.string(), body: z.string() });
const shot = z.object({
  src: z.string().optional(),        // path under site/img; empty shows a placeholder slot
  alt: z.string().default(''),
  caption: z.string().optional(),
  narrow: z.boolean().optional(),    // portrait screenshots, centred at 460px
  pins: z.array(pin).default([]),
  notes: z.array(note).default([]),
});

const fig = z.object({ src: z.string(), alt: z.string().default(''), caption: z.string().optional(), tag: z.string().optional() });

const base = { full: z.boolean().optional(), title: z.string().optional() }; // full: only shown in Full mode; title: sub heading

const block = z.discriminatedUnion('type', [
  z.object({ type: z.literal('cards'), ...base, min: z.number().default(220), items: z.array(card) }),
  z.object({
    type: z.literal('flow'), ...base,
    parties: z.array(z.object({ initial: z.string(), name: z.string(), body: z.string(), tone: z.enum(['accent', 'ink', 'muted']) })),
    links: z.array(z.object({ label: z.string(), body: z.string() })),
    note: z.string().optional(),
  }),
  z.object({
    type: z.literal('journeys'), ...base,
    rows: z.array(z.object({ label: z.string(), steps: z.array(z.object({ title: z.string(), body: z.string(), optional: z.boolean().optional() })) })),
    callout: z.string().optional(),
  }),
  z.object({
    type: z.literal('table'), ...base, caption: z.string().optional(),
    cols: z.array(z.string()),
    rows: z.array(z.array(z.union([z.string(), z.object({ chip: z.string(), tone })]))),
  }),
  z.object({ type: z.literal('beforeAfter'), ...base, before: z.string(), after: z.string() }),
  z.object({ type: z.literal('timeline'), ...base, steps: z.array(z.object({ title: z.string(), body: z.string() })) }),
  z.object({
    type: z.literal('viewer'), ...base,
    screens: z.array(z.object({ id: z.string(), label: z.string(), before: shot, after: shot })),
  }),
  z.object({ type: z.literal('stages'), ...base, label: z.string(), items: z.array(z.object({ title: z.string(), body: z.string(), highlight: z.boolean().optional() })) }),
  z.object({ type: z.literal('figureNotes'), ...base, shot }),
  z.object({ type: z.literal('chips'), ...base, items: z.array(z.string()) }),
  z.object({ type: z.literal('callout'), ...base, body: z.string() }),
  // Blocks used by the cases migrated from the live site
  z.object({ type: z.literal('text'), ...base, paras: z.array(z.string()) }),
  z.object({ type: z.literal('label'), ...base, text: z.string() }),
  z.object({ type: z.literal('figs'), ...base, cols: z.number().default(1), items: z.array(fig) }),
  z.object({
    type: z.literal('points'), ...base, cols: z.number().default(2),
    items: z.array(z.object({ title: z.string(), body: z.array(z.string()).default([]), tag: z.string().optional(), foot: z.string().optional() })),
  }),
  z.object({ type: z.literal('video'), ...base, label: z.string(), href: z.string().url(), host: z.string().default(''), caption: z.string().optional() }),
  z.object({
    type: z.literal('steps'), ...base, intro: z.string().optional(), foot: z.string().optional(), tone: z.enum(['before', 'after']).optional(),
    items: z.array(z.object({ title: z.string(), where: z.string().optional(), mood: z.string().optional() })),
  }),
  z.object({ type: z.literal('quotes'), ...base, items: z.array(z.object({ body: z.string(), by: z.string().default(''), note: z.string().optional() })) }),
  z.object({ type: z.literal('stats'), ...base, chain: z.boolean().optional(), items: z.array(z.object({ value: z.string(), label: z.string() })) }),
  z.object({
    type: z.literal('people'), ...base,
    items: z.array(z.object({
      name: z.string(), role: z.string(), quote: z.string().optional(), body: z.string().optional(),
      groups: z.array(z.object({ label: z.string(), items: z.array(z.string()) })).default([]),
      facts: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
      foot: z.string().optional(), footLabel: z.string().optional(),
    })),
  }),
  z.object({ type: z.literal('list'), ...base, items: z.array(z.string()) }),
  // Interactive blocks
  z.object({ type: z.literal('carousel'), ...base, note: z.string().optional(), label: z.string().optional(), ratio: z.string().optional(), items: z.array(fig) }),
  z.object({ type: z.literal('nexusBrand'), ...base }),   // live brand colour switch, Nexus case studies only
  z.object({ type: z.literal('facts'), ...base, items: z.array(z.object({ label: z.string(), value: z.string() })) }),
  z.object({
    type: z.literal('metrics'), ...base,
    items: z.array(z.object({ title: z.string(), delta: z.string(), body: z.string(), before: z.string(), after: z.string() })),
  }),
  z.object({
    type: z.literal('panel'), ...base,
    metrics: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    trackingTitle: z.string().default("What I'm tracking, and why"),
    tracking: z.array(z.object({ title: z.string(), body: z.string() })).default([]),
  }),
]);

const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/case-studies' }),
  schema: z.object({
    // Used on cards, in Work and in search
    shortTitle: z.string(),
    category: z.enum(['product', 'focused', 'consumer', 'research']),
    context: z.enum(['b2b', 'b2c', 'academic']),
    where: z.string(),
    format: z.enum(['Case study', 'Short read', 'Study', 'Overview', 'Design exercise', 'Concept']),
    topics: z.array(z.string()).default([]),
    chips: z.array(z.string()).default([]),
    keywords: z.array(z.string()).default([]),
    description: z.string(),               // meta description

    // Hero
    kicker: z.string(),
    title: z.string(),
    subtitle: z.string(),
    readTime: z.object({ skim: z.string(), full: z.string() }).default({ skim: '', full: '' }),
    stats: z.array(z.object({ value: z.string(), unit: z.string().optional(), label: z.string() })).default([]),
    facts: z.array(z.object({ label: z.string(), value: z.string(), live: z.boolean().optional() })),
    links: z.array(z.object({ label: z.string(), href: z.string() })).default([]), // prototype and Figma links under the intro
    placeholder: z.boolean().optional(),   // a page waiting for Saurav's content
    // Trailer from the live site: drawn notebook pages (src/lib/trailer/sketch.js) with these captions.
    // When present it replaces the cover image in the hero.
    trailer: z.object({ chapters: z.array(z.object({ label: z.string(), head: z.string(), say: z.string() })) }).optional(),
    cover: z.object({ src: z.string().optional(), alt: z.string().default(''), caption: z.string().optional(), label: z.string().default('Hero shot') }),
    // An interactive hero in place of the cover image (the cover still feeds cards and fallbacks).
    hero: z.discriminatedUnion('type', [
      z.object({ type: z.literal('nexusXray'), caption: z.string().optional() }),
      z.object({
        type: z.literal('relay'), label: z.string(), loop: z.string(),
        stations: z.array(z.object({ who: z.enum(['ai', 'me', 'both']), tag: z.string(), title: z.string(), body: z.string() })),
      }),
    ]).optional(),

    // Chapters, in order. The rail and the mobile picker are built from these.
    chapters: z.array(z.object({
      id: z.string(),
      nav: z.string(),                     // label in the rail
      kicker: z.string(),                  // label above the heading
      title: z.string(),
      lede: z.string().optional(),
      blocks: z.array(block).default([]),
      skimNote: z.string().optional(),     // "In Full: ..." line shown in Skim mode
    })),
  }),
});

export const collections = { caseStudies };
