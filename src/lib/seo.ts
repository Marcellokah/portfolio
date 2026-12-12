import type { Lang } from '../config/site';
import { SITE } from '../config/site';

export type PageKind = 'ProfilePage' | 'AboutPage' | 'Article' | 'WebPage';

export function personJsonLd(siteUrl: string, imageUrl: string): object {
  return {
    '@type': 'Person',
    '@id': `${siteUrl}/#person`,
    name: SITE.name,
    givenName: SITE.givenName,
    familyName: SITE.familyName,
    alternateName: [...SITE.alternateNames],
    jobTitle: SITE.jobTitle.en,
    worksFor: { '@type': 'Organization', name: SITE.worksFor },
    address: { '@type': 'PostalAddress', addressLocality: SITE.locality, addressCountry: SITE.countryCode },
    email: `mailto:${SITE.email}`,
    url: `${siteUrl}/`,
    image: imageUrl,
    knowsAbout: ['Web development', 'Vue.js', 'Node.js', 'TypeScript', 'AI agents', 'Accessibility'],
    sameAs: [SITE.profiles.linkedin, SITE.profiles.github, SITE.profiles.instagram],
  };
}

export interface PageJsonLdOptions {
  siteUrl: string;
  url: string;
  name: string;
  lang: Lang;
  kind: PageKind;
  description?: string;
  datePublished?: string;
  image?: string;
}

export function pageJsonLd(o: PageJsonLdOptions): object[] {
  const website = {
    '@type': 'WebSite',
    '@id': `${o.siteUrl}/#website`,
    url: `${o.siteUrl}/`,
    name: SITE.name,
    inLanguage: ['hu', 'en'],
    publisher: { '@id': `${o.siteUrl}/#person` },
  };
  const page: Record<string, unknown> = {
    '@type': o.kind,
    '@id': `${o.url}#page`,
    url: o.url,
    name: o.name,
    inLanguage: o.lang,
    isPartOf: { '@id': `${o.siteUrl}/#website` },
  };
  if (o.description) page.description = o.description;
  if (o.image) page.image = o.image;
  if (o.kind === 'Article') {
    page.headline = o.name;
    page.author = { '@id': `${o.siteUrl}/#person` };
    if (o.datePublished) page.datePublished = o.datePublished;
  } else {
    page.mainEntity = { '@id': `${o.siteUrl}/#person` };
  }
  return [website, page];
}
