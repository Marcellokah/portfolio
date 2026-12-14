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
      flow: z
        .array(
          z.object({
            step: z.string().min(1),
            note: z.string().min(1),
            // Melyik felületen vagy szereplőnél történik (sávos ábrához); és hogy kapu-e (jóváhagyás, ellenőrzés).
            lane: z.string().min(1).optional(),
            gate: z.boolean().optional(),
          }),
        )
        .optional(),
      // Képernyőkép-lapozó a belső oldalon (pl. egy korábbi változat képei).
      gallery: z
        .object({
          title: z.string().min(1),
          items: z.array(z.object({ src: image(), alt: z.string().min(1), caption: z.string().min(1) })).min(2),
        })
        .optional(),
      // A folyamat rajza: függőleges lista, futó pipeline, sávos folyamat vagy beszélgetés.
      diagram: z.enum(['flow', 'pipeline', 'lanes', 'chat']).optional(),
    })
    .refine((d) => !(d.confidential && d.cover), { message: 'Titkos esettanulmányon nem lehet kép.', path: ['cover'] })
    .refine((d) => !(d.confidential && d.gallery), { message: 'Titkos esettanulmányon nem lehet kép.', path: ['gallery'] })
    .refine((d) => !d.cover || !!d.coverAlt, { message: 'A képhez alt-szöveg kell.', path: ['coverAlt'] });
}

export type Metric = z.infer<typeof metricSchema>;
