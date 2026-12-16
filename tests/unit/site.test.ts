import { afterEach, describe, expect, it } from 'vitest';
import { SITE, siteUrl } from '../../src/config/site';

describe('SITE', () => {
  it('a LinkedIn-profil a megerősített URL', () => {
    expect(SITE.profiles.linkedin).toBe('https://www.linkedin.com/in/marcell-almasi/');
  });

  it('tartalmazza mindhárom alternatív nevet', () => {
    expect(SITE.alternateNames).toEqual(
      expect.arrayContaining(['Almási Marcell', 'Marcell Almasi', 'Almasi Marcell']),
    );
  });
});

describe('siteUrl', () => {
  const original = process.env.SITE_URL;
  afterEach(() => {
    if (original === undefined) delete process.env.SITE_URL;
    else process.env.SITE_URL = original;
  });

  it('alapértéke az éles domain', () => {
    delete process.env.SITE_URL;
    expect(siteUrl()).toBe('https://almasimarcell.dev');
  });

  it('a SITE_URL env-et használja, záró perjel nélkül', () => {
    process.env.SITE_URL = 'https://x.hu/';
    expect(siteUrl()).toBe('https://x.hu');
  });
});
