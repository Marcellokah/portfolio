import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../config/site';
import { missingTranslations } from './parity';

export type WorkEntry = CollectionEntry<'work'>;

export function slugOf(entry: WorkEntry): string {
  return entry.id.split('/').slice(1).join('/');
}

export async function getWork(lang: Lang): Promise<WorkEntry[]> {
  const all = await getCollection('work');
  const missing = missingTranslations(all.map((e) => e.id));
  if (missing.length) throw new Error(`Hiányzó fordítás: ${missing.join(', ')}`);
  return all.filter((e) => e.id.startsWith(`${lang}/`)).sort((a, b) => a.data.order - b.data.order);
}
