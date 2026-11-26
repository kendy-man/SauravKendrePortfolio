import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Case study content model: HANDOFF.md section 7.3. The file name is the slug.
// Long-form fields are Markdown strings; the layout keeps the section order fixed.
const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/case-studies' }),
  schema: z.object({
    title: z.string(),
    shortTitle: z.string(),
    category: z.enum(['product', 'focused', 'consumer', 'research']),
    context: z.enum(['b2b', 'b2c', 'academic']),
    where: z.string(),
    format: z.enum(['Case study', 'Short read', 'Study', 'Overview', 'Design exercise', 'Concept']),
    eyebrow: z.string(),
    intro: z.string(),
    description: z.string().optional(),       // meta description; defaults to intro
    facts: z.object({ role: z.string(), team: z.string(), timeline: z.string(), platform: z.string() }),
    cover: z.string().optional(),             // path under site/img, e.g. img/invoicing/simulator.webp
    coverAlt: z.string().default(''),
    coverCaption: z.string().optional(),
    coverLabel: z.string().default('Hero shot'),
    topics: z.array(z.string()).default([]),
    chips: z.array(z.string()).default([]),
    keywords: z.array(z.string()).default([]),
    challenge: z.string(),
    decisions: z.array(z.object({ title: z.string(), body: z.string() })),
    processIntro: z.string().optional(),
    process: z.array(z.object({ src: z.string().optional(), alt: z.string().default(''), caption: z.string(), label: z.string().optional() })),
    results: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    measuring: z.array(z.object({ title: z.string(), body: z.string() })).default([]),
    resultsNote: z.string().optional(),
    differently: z.string(),
    next: z.string().optional(),
  }),
});

export const collections = { caseStudies };
