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
    title: z.string().optional(),
    description: z.string().optional(),
    summary: z.string().optional(),
    table: z.array(z.object({ label: z.string(), us: cell, them: cell })).optional(),
    betterUs: z.array(z.string()).optional(),
    betterThem: z.array(z.string()).optional(),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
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

/** Help centre: one Markdown file per page, grouped by `section`, ordered by `order`. */
const docs = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/docs' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    section: z.enum(['Getting started', 'Using it', 'Your licence', 'Fixing problems']),
    order: z.number(),
  }),
});

/** Blog articles. `draft: true` hides an article from the live build (shown in `npm run dev`). */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

/**
 * Release notes: one file per release, named <version>.md. Simple enough for the app's release pipeline to write:
 * front-matter `version`, `date`, `summary`, then Markdown (### New, ### Better, ### Fixed).
 */
const changelog = defineCollection({
  loader: glob({ pattern: '*.{md,mdx}', base: './src/content/changelog' }),
  schema: z.object({
    version: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    draft: z.boolean().default(false),
  }),
});

/** Legal pages. The text comes from Grant; until then each file holds a TODO. */
const legal = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/legal' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    updated: z.string().optional(),
    order: z.number(),
  }),
});

/** Every network connection the app makes, for /privacy. Grant fills in hosts and details. */
const network = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/network' }),
  schema: z.object({
    connections: z.array(z.object({
      purpose: z.string(),
      when: z.string(),
      sends: z.string(),
      host: z.string(),
      optional: z.boolean().default(false),
    })),
  }),
});

export const collections = { copy, faq, compare, testimonials, apps, docs, blog, changelog, legal, network };
