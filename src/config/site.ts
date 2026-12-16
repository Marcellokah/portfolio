export type Lang = 'hu' | 'en';

const DEFAULT_SITE_URL = 'https://marcell-almasi.netlify.app';

export const SITE = {
  name: 'Marcell Almási',
  // A név nyelvenként a helyes sorrendben: magyarul elöl a családnév.
  names: { hu: 'Almási Marcell', en: 'Marcell Almási' } satisfies Record<Lang, string>,
  givenName: 'Marcell',
  familyName: 'Almási',
  alternateNames: ['Almási Marcell', 'Marcell Almasi', 'Almasi Marcell'],
  jobTitle: { hu: 'Full-stack fejlesztő', en: 'Full-stack Developer' } satisfies Record<Lang, string>,
  locality: 'Budapest',
  countryCode: 'HU',
  worksFor: 'SpartanCode',
  email: 'almasimarcell@gmail.com',
  // Google Search Console tulajdon-ellenőrzés (HTML-címke módszer): a címke content értéke. Üresen nem kerül ki.
  googleSiteVerification: '',
  profiles: {
    linkedin: 'https://www.linkedin.com/in/marcell-almasi/',
    github: 'https://github.com/Marcellokah',
    instagram: 'https://www.instagram.com/marcell_almasi/',
  },
} as const;

export function siteUrl(): string {
  const raw = process.env.SITE_URL?.trim() || DEFAULT_SITE_URL;
  return raw.replace(/\/+$/, '');
}
