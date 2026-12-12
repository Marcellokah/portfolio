import { describe, expect, it } from 'vitest';
import { extractScannableText, findTerms, loadTerms } from '../../src/lib/confidential';

describe('loadTerms', () => {
  it('env és fájl, vesszővel vagy soronként, kommentek nélkül', () => {
    expect(loadTerms('a, b\nc', '# komment\nd\n\n')).toEqual(['a', 'b', 'c', 'd']);
  });
  it('üres bemenetre üres lista', () => {
    expect(loadTerms(undefined, undefined)).toEqual([]);
  });
});

describe('findTerms', () => {
  it('kis- és nagybetűtől független', () => {
    expect(findTerms('Ez a TITOK rendszer', ['titok'])).toHaveLength(1);
  });
  it('ékezettől független', () => {
    expect(findTerms('Áéő Titók', ['titok'])).toHaveLength(1);
  });
  it('a re: kezdetű sor mintaként (reguláris kifejezésként) keres, kis- és nagybetűtől függetlenül', () => {
    expect(findTerms('jegy: ABC-1234', ['re:\\bABC-\\d+\\b'])).toHaveLength(1);
    expect(findTerms('abc-99 javítás', ['re:\\bABC-\\d+\\b'])).toHaveLength(1);
  });
  it('a kódban nincs beégetett minta: lista nélkül egy jegykulcs sem találat', () => {
    expect(findTerms('jegy: ABC-1234', [])).toEqual([]);
  });
  it('tiszta szövegre üres', () => {
    expect(findTerms('semmi', ['titok'])).toEqual([]);
  });
});

describe('extractScannableText', () => {
  it('a látható szöveg mellett az alt, title, aria-label, content attribútumot és a JSON-LD-t is adja', () => {
    const html =
      '<html><head><meta name="description" content="META"><script type="application/ld+json">{"x":"LD"}</script></head>' +
      '<body><p>LATHATO</p><img alt="ALT" src="a.png"><a title="TITLE" aria-label="ARIA" href="#">x</a></body></html>';
    const text = extractScannableText(html);
    for (const w of ['META', 'LD', 'LATHATO', 'ALT', 'TITLE', 'ARIA']) expect(text).toContain(w);
  });
});
