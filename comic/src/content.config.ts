// A tartalom közös a v2-vel (../src/content): a képregényes változat ugyanazokat a tényeket mutatja.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { makeWorkSchema } from './lib/work-schema';

const work = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: '../src/content/work' }),
  schema: ({ image }) => makeWorkSchema(image),
});

const home = defineCollection({
  loader: glob({ pattern: '*.md', base: '../src/content/home' }),
  schema: z.object({
    aboutShort: z.string().min(1),
    experience: z
      .array(z.object({ company: z.string().min(1), role: z.string().min(1), period: z.string().min(1), points: z.array(z.string().min(1)).min(1) }))
      .min(1),
    stack: z
      .array(z.object({ area: z.string().min(1), items: z.array(z.object({ name: z.string().min(1), use: z.string().min(1) })).min(1) }))
      .min(1),
    contactLead: z.string().min(1),
  }),
});

const about = defineCollection({
  loader: glob({ pattern: '*.md', base: '../src/content/about' }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(50).max(160),
    lead: z.string().min(1),
    nightAlt: z.string().min(1),
  }),
});

export const collections = { work, home, about };
