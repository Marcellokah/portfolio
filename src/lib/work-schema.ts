import { z } from 'astro/zod';

export const metricSchema = z.object({
  value: z.string().min(1),
  label: z.string().min(1),
  source: z.string().min(1),
  measuredAt: z.coerce.date(),
});

export function makeWorkSchema<T extends z.ZodTypeAny>(image: () => T) {
  return z
    .object({
      title: z.string().min(1),
      summary: z.string().min(1).max(180),
      role: z.string().min(1),
      period: z.string().min(1),
      team: z.string().min(1),
      stack: z.array(z.string().min(1)).min(1),
      status: z.enum(['live', 'in-progress', 'archived']),
      order: z.number().int(),
      featured: z.boolean(),
      confidential: z.boolean(),
      cover: image().optional(),
      coverAlt: z.string().min(1).optional(),
      links: z.array(z.object({ label: z.string().min(1), href: z.url() })),
      metrics: z.array(metricSchema),
      flow: z.array(z.object({ step: z.string().min(1), note: z.string().min(1) })).optional(),
    })
    .refine((d) => !(d.confidential && d.cover), { message: 'Titkos esettanulmányon nem lehet kép.', path: ['cover'] })
    .refine((d) => !d.cover || !!d.coverAlt, { message: 'A képhez alt-szöveg kell.', path: ['coverAlt'] });
}

export type Metric = z.infer<typeof metricSchema>;
