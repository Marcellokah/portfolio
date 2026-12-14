export function missingTranslations(ids: string[]): string[] {
  const byslug = new Map<string, Set<string>>();
  for (const id of ids) {
    const [lang, ...rest] = id.split('/');
    const slug = rest.join('/');
    if (!byslug.has(slug)) byslug.set(slug, new Set());
    byslug.get(slug)!.add(lang);
  }
  return [...byslug].filter(([, langs]) => !(langs.has('hu') && langs.has('en'))).map(([slug]) => slug);
}
