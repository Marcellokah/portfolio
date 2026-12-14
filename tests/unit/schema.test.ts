import { describe, expect, it } from 'vitest';
import { z } from 'astro/zod';
import { makeWorkSchema } from '../../src/lib/work-schema';

const schema = makeWorkSchema(() => z.object({ src: z.string() }));

const minimal = {
  title: 'Cím',
  summary: 'Rövid összefoglaló.',
  role: 'Full-stack',
  period: '2026',
  team: 'egyedül',
  stack: ['Astro'],
  status: 'live',
  order: 1,
  featured: true,
  confidential: false,
  links: [],
  metrics: [],
};

describe('workSchema', () => {
  it('elfogad egy minimális érvényes bejegyzést', () => {
    expect(schema.safeParse(minimal).success).toBe(true);
  });
  it('elutasítja a képet titkos esettanulmányon', () => {
    const r = schema.safeParse({ ...minimal, confidential: true, cover: { src: 'x' }, coverAlt: 'x' });
    expect(r.success).toBe(false);
  });
  it('elutasítja a képlapozót titkos esettanulmányon', () => {
    const items = [1, 2].map(() => ({ src: { src: 'x' }, alt: 'x', caption: 'x' }));
    expect(schema.safeParse({ ...minimal, gallery: { title: 'x', items } }).success).toBe(true);
    expect(schema.safeParse({ ...minimal, confidential: true, gallery: { title: 'x', items } }).success).toBe(false);
  });
  it('a képlapozó minden képéhez alt-szöveg kell', () => {
    const items = [1, 2].map(() => ({ src: { src: 'x' }, alt: '', caption: 'x' }));
    expect(schema.safeParse({ ...minimal, gallery: { title: 'x', items } }).success).toBe(false);
  });
  it('elutasítja a képet alt-szöveg nélkül', () => {
    const r = schema.safeParse({ ...minimal, cover: { src: 'x' } });
    expect(r.success).toBe(false);
  });
  it('elutasítja a 180 karakternél hosszabb összefoglalót', () => {
    expect(schema.safeParse({ ...minimal, summary: 'x'.repeat(181) }).success).toBe(false);
  });
  it('a metrikához forrás és dátum kell', () => {
    const r = schema.safeParse({ ...minimal, metrics: [{ value: '3', label: 'x' }] });
    expect(r.success).toBe(false);
  });
});
