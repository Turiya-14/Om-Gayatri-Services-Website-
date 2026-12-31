import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'
const text = z.string().trim().min(1)
const base = z.object({
  id: text,
  slug: text,
  lang: z.enum(['mr', 'en']),
  title: text,
  summary: text,
})
const list = z.array(z.object({ text, note: text.optional() })).min(1)
const services = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/services',
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: base.extend({
    searchTitle: text,
    group: z.enum(['certificates', 'aadhaar', 'ration', 'business', 'schemes', 'counter']),
    purpose: text,
    documents: list,
    mode: text.optional(),
    variants: z.array(z.object({ title: text, documents: list })),
    sources: z.array(z.object({ label: text, url: z.url() })),
    cost: text.optional(),
    whoDecides: text.nullable(),
    limitDays: z.number().positive().nullable(),
    tips: z.array(text),
    related: z.array(text),
    keywords: z.array(text),
    staffTip: text.nullable(),
    lastChecked: z.coerce.date().nullable(),
    approved: z.boolean(),
  }),
})
const guides = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/guides',
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: base.extend({
    advice: text,
    items: z.array(z.object({ id: text, reason: text })).min(1),
  }),
})
export const collections = { services, guides }
