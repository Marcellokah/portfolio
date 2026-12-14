import type { APIRoute, GetStaticPaths } from 'astro';
import { SITE, type Lang } from '../../../config/site';
import { renderOg, type OgInput } from '../../../lib/og';
import { getWork, slugOf } from '../../../lib/work';

const HOME: Record<Lang, Omit<OgInput, 'withPortrait'>> = {
  hu: { status: 'Full-stack fejlesztő', title: SITE.names.hu, byline: `${SITE.names.hu}, Budapest`, subtitle: 'Webes rendszerek, AI-fejlesztői eszközök, gondos weboldalak' },
  en: { status: 'Full-stack developer', title: SITE.names.en, byline: `${SITE.names.en}, Budapest`, subtitle: 'Web systems, AI developer tooling, carefully built websites' },
};
const ABOUT: Record<Lang, string> = { hu: 'Rólam', en: 'About' };

export const getStaticPaths = (async () => {
  const paths = [];
  for (const lang of ['hu', 'en'] as const) {
    paths.push({ params: { lang, slug: 'index' }, props: { ...HOME[lang], withPortrait: true } });
    paths.push({ params: { lang, slug: 'about' }, props: { ...HOME[lang], title: ABOUT[lang], withPortrait: true } });
    for (const entry of await getWork(lang)) {
      paths.push({
        params: { lang, slug: `work/${slugOf(entry)}` },
        props: { status: entry.data.stack.slice(0, 3).join(', '), title: entry.data.title, subtitle: entry.data.role, byline: HOME[lang].byline, withPortrait: false },
      });
    }
  }
  return paths;
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) =>
  new Response(new Uint8Array(await renderOg(props as OgInput)), { headers: { 'Content-Type': 'image/png' } });
