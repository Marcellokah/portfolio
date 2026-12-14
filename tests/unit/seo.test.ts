import { describe, expect, it } from 'vitest';
import { pageJsonLd, personJsonLd } from '../../src/lib/seo';

const SITE = 'https://example.hu';
const person = personJsonLd(SITE, `${SITE}/og/hu/index.png`) as Record<string, any>;

describe('personJsonLd', () => {
  it('Person a #person azonosítóval', () => {
    expect(person['@type']).toBe('Person');
    expect(person['@id']).toBe(`${SITE}/#person`);
    expect(person.name).toBe('Marcell Almási');
  });
  it('a név nyelvenként a helyes sorrendben, a kereszt- és családnév mindkét nyelven kitöltve', () => {
    const hu = personJsonLd(SITE, `${SITE}/og/hu/index.png`, 'hu') as Record<string, any>;
    expect(hu.name).toBe('Almási Marcell');
    expect(hu.alternateName).toContain('Marcell Almási');
    for (const p of [person, hu]) {
      expect(p.givenName).toBe('Marcell');
      expect(p.familyName).toBe('Almási');
      expect(p.alternateName).not.toContain(p.name);
    }
  });
  it('sameAs pontosan a három profil', () => {
    expect(person.sameAs).toEqual([
      'https://www.linkedin.com/in/marcell-almasi/',
      'https://github.com/Marcellokah',
      'https://www.instagram.com/marcell_almasi/',
    ]);
  });
  it('alternateName a három alternatív név', () => {
    expect(person.alternateName).toEqual(['Almási Marcell', 'Marcell Almasi', 'Almasi Marcell']);
  });
});

describe('pageJsonLd', () => {
  const graph = pageJsonLd({ siteUrl: SITE, url: `${SITE}/munkak/x`, name: 'X', lang: 'hu', kind: 'Article', datePublished: '2026-12-11' }) as Record<string, any>[];
  it('minden @id abszolút URL', () => {
    for (const node of graph) expect(node['@id']).toMatch(/^https:\/\//);
  });
  it('az Article szerzője a #person', () => {
    const article = graph.find((n) => n['@type'] === 'Article')!;
    expect(article.author['@id']).toBe(`${SITE}/#person`);
    expect(article.inLanguage).toBe('hu');
    expect(article.datePublished).toBe('2026-12-11');
  });
  it('van WebSite csomópont', () => {
    expect(graph.some((n) => n['@type'] === 'WebSite')).toBe(true);
  });
});
