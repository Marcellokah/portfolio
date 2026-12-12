// A tiltólista sora vagy szó (ékezet- és kisbetű-függetlenül), vagy „re:” kezdettel reguláris kifejezés
// (pl. jegykulcs-minta). A minták is a repón kívüli listában élnek, a kódban nincs beégetett.
const RE_PREFIX = 're:';

export interface Hit {
  term: string;
  index: number;
}

export function loadTerms(env: string | undefined, fileContent: string | undefined): string[] {
  const fromEnv = (env ?? '').split(/[,\n]/);
  const fromFile = (fileContent ?? '').split('\n').filter((l) => !l.trim().startsWith('#'));
  return [...fromEnv, ...fromFile].map((t) => t.trim()).filter(Boolean);
}

function fold(text: string): string {
  return text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
}

export function findTerms(text: string, terms: string[]): Hit[] {
  const haystack = fold(text);
  const hits: Hit[] = [];
  for (const term of terms) {
    if (term.startsWith(RE_PREFIX)) {
      for (const m of haystack.matchAll(new RegExp(term.slice(RE_PREFIX.length), 'giu'))) {
        hits.push({ term, index: m.index ?? 0 });
      }
      continue;
    }
    const needle = fold(term);
    for (let i = haystack.indexOf(needle); i !== -1; i = haystack.indexOf(needle, i + 1)) {
      hits.push({ term, index: i });
    }
  }
  return hits;
}

/** A teljes HTML-t adja vissza dekódolt entitásokkal: így a látható szöveg, minden attribútum és a JSON-LD is vizsgálódik. */
export function extractScannableText(html: string): string {
  return html
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;|&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&');
}
