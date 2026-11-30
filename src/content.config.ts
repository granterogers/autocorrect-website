import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Page copy: one YAML file per page and locale, e.g. pages/en/home.yaml -> id "en/home". */
const copy = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/pages' }),
  schema: z.record(z.string(), z.any()),
});

/** FAQ items per locale. `tags` decide where each one appears (home, pricing, download...). */
const faq = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/faq' }),
  schema: z.object({
    items: z.array(z.object({ id: z.string(), q: z.string(), a: z.string(), tags: z.array(z.string()) })),
  }),
});

const cell = z.object({
  v: z.enum(['yes', 'no', 'partly', 'info']),
  note: z.string().optional(),
});

/** One file per competitor. Facts only, with a "checked on" date and sources. */
const compare = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/compare' }),
  schema: z.object({
    name: z.string(),
    order: z.number(),
    verified: z.boolean(),
    checkedOn: z.string(),
    sources: z.array(z.object({ label: z.string(), url: z.string() })),
    pricePerYear: z.number().nullable(),
    priceNote: z.string(),
    teaser: z.object({
      allApps: cell,
      onDevice: cell,
      autoFix: cell,
      tabPrediction: cell,
      keepsVoice: cell,
    }),
    strengths: z.array(z.string()),
  }),
});

/** Real quotes only, with permission. The section is hidden while the list is empty. */
const testimonials = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/testimonials' }),
  schema: z.object({
    items: z
      .array(z.object({ quote: z.string(), name: z.string(), role: z.string().optional(), source: z.string().optional() }))
      .default([]),
  }),
});

/** Apps for the "Tested in" grid. Only status "tested" is shown on the live site. */
const apps = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/apps' }),
  schema: z.object({
    apps: z.array(z.object({ name: z.string(), status: z.enum(['tested', 'todo']), note: z.string().optional() })),
  }),
});

export const collections = { copy, faq, compare, testimonials, apps };
