import type { Lang } from '../config/site';
import { ui, type UiKey } from './ui';

export type Route = 'home' | 'about' | 'work';

const SEGMENT: Record<Lang, Record<Exclude<Route, 'home'>, string>> = {
  hu: { about: 'rolam', work: 'munkak' },
  en: { about: 'about', work: 'work' },
};

// A képregényes (v1) változat a /comic alatt él; az útvonalak ehhez képest számolódnak.
export const BASE = '/comic';

function cleanPath(pathname: string): string {
  return pathname.replace(/^\/comic(?=\/|$)/, '').replace(/\.html$/, '').replace(/\/index$/, '').replace(/^\/index$/, '/') || '/';
}

export function getLang(url: URL): Lang {
  return /^\/en(\/|$)/.test(cleanPath(url.pathname)) ? 'en' : 'hu';
}

export function t(lang: Lang, key: UiKey): string {
  return ui[lang][key];
}

export function routePath(lang: Lang, route: Route, slug?: string): string {
  const prefix = BASE + (lang === 'en' ? '/en' : '');
  if (route === 'home') return prefix;
  const base = `${prefix}/${SEGMENT[lang][route]}`;
  return route === 'work' ? `${base}/${slug}` : base;
}

// A v2 megfelelő oldala (a /comic előtag nélkül).
export function v2Path(url: URL): string {
  return cleanPath(url.pathname);
}

export function counterpart(url: URL): string {
  const from = getLang(url);
  const to: Lang = from === 'hu' ? 'en' : 'hu';
  const path = cleanPath(url.pathname);
  const rest = (from === 'en' ? path.replace(/^\/en/, '') : path).replace(/\/+$/, '');
  if (rest === '') return routePath(to, 'home');
  const [first, ...tail] = rest.slice(1).split('/');
  if (first === SEGMENT[from].about) return routePath(to, 'about');
  if (first === SEGMENT[from].work) return routePath(to, 'work', tail.join('/'));
  return `${BASE}${to === 'en' ? '/en' : ''}/${[first, ...tail].join('/')}`;
}
