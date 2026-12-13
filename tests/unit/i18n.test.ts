import { describe, expect, it } from 'vitest';
import { ui } from '../../src/i18n/ui';
import { counterpart, getLang, routePath } from '../../src/i18n/utils';

describe('routePath', () => {
  it.each([
    ['hu', 'home', undefined, '/'],
    ['hu', 'about', undefined, '/rolam'],
    ['hu', 'work', 'abc', '/munkak/abc'],
    ['en', 'home', undefined, '/en'],
    ['en', 'about', undefined, '/en/about'],
    ['en', 'work', 'abc', '/en/work/abc'],
    ['hu', 'changelog', undefined, '/valtozasok'],
    ['en', 'changelog', undefined, '/en/changelog'],
  ] as const)('%s %s %s → %s', (lang, route, slug, expected) => {
    expect(routePath(lang, route, slug)).toBe(expected);
  });
});

describe('counterpart', () => {
  it.each([
    ['https://x/munkak/abc', '/en/work/abc'],
    ['https://x/en/work/abc', '/munkak/abc'],
    ['https://x/en/about', '/rolam'],
    ['https://x/rolam', '/en/about'],
    ['https://x/', '/en'],
    ['https://x/en/', '/'],
    ['https://x/en', '/'],
    ['https://x/404', '/en/404'],
    ['https://x/en/404', '/404'],
    ['https://x/index.html', '/en'],
    ['https://x/en.html', '/'],
    ['https://x/en/index.html', '/'],
    ['https://x/munkak/abc.html', '/en/work/abc'],
    ['https://x/en/about.html', '/rolam'],
    ['https://x/valtozasok', '/en/changelog'],
    ['https://x/en/changelog', '/valtozasok'],
  ])('%s → %s', (url, expected) => {
    expect(counterpart(new URL(url))).toBe(expected);
  });
});

describe('getLang', () => {
  it('az /en előtag angol, minden más magyar', () => {
    expect(getLang(new URL('https://x/en/work/x'))).toBe('en');
    expect(getLang(new URL('https://x/en'))).toBe('en');
    expect(getLang(new URL('https://x/en.html'))).toBe('en');
    expect(getLang(new URL('https://x/munkak/x'))).toBe('hu');
    expect(getLang(new URL('https://x/english-word'))).toBe('hu');
  });
});

describe('ui', () => {
  it('a magyar és az angol kulcskészlet azonos', () => {
    expect(Object.keys(ui.en).sort()).toEqual(Object.keys(ui.hu).sort());
  });
});
