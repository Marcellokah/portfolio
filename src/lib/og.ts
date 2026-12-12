import { readFileSync } from 'node:fs';
import { Resvg } from '@resvg/resvg-js';
import satori from 'satori';
import sharp from 'sharp';

type Node = { type: string; props: Record<string, unknown> & { children?: unknown } };
const h = (type: string, style: Record<string, unknown>, children?: unknown): Node => ({ type, props: { style, children } });

const font = (f: string) => readFileSync(`src/assets/og-fonts/${f}`);
const FONTS = [
  { name: 'Archivo', data: font('archivo-latin-500.ttf'), weight: 500 as const, style: 'normal' as const },
  { name: 'Archivo Ext', data: font('archivo-latin-ext-500.ttf'), weight: 500 as const, style: 'normal' as const },
  { name: 'Archivo', data: font('archivo-latin-800.ttf'), weight: 800 as const, style: 'normal' as const },
  { name: 'Archivo Ext', data: font('archivo-latin-ext-800.ttf'), weight: 800 as const, style: 'normal' as const },
];

const C = { bg: '#050505', glow: '#19191b', text: '#f2f2f0', muted: '#ababa8', ink: '#f2f2f0', onInk: '#050505' };

let portrait: string | undefined;
async function portraitDataUrl(): Promise<string> {
  portrait ??= `data:image/png;base64,${(await sharp('src/assets/photos/hero-museum-tall.jpg').resize(405, 630, { fit: 'cover', position: 'top' }).png().toBuffer()).toString('base64')}`;
  return portrait;
}

export interface OgInput {
  status: string;
  title: string;
  subtitle: string;
  withPortrait: boolean;
  /** Aláírás a kép alján, a nyelv névsorrendjében. */
  byline: string;
}

export async function renderOg(o: OgInput): Promise<Buffer> {
  const mono = { fontFamily: 'Archivo, Archivo Ext', fontWeight: 500, fontSize: 28, color: C.muted };
  const text = h('div', { display: 'flex', flexDirection: 'column', flex: 1, minWidth: 0, justifyContent: 'space-between', paddingRight: o.withPortrait ? 380 : 0 }, [
    h('div', { ...mono, display: 'flex', alignSelf: 'flex-start', padding: '10px 22px', borderRadius: 999, backgroundColor: C.ink, color: C.onInk, fontSize: 24 }, o.status),
    h('div', { display: 'flex', flexDirection: 'column' }, [
      h('div', { fontFamily: 'Archivo, Archivo Ext', fontWeight: 800, fontSize: o.title.length > 40 ? 64 : 104, color: C.text, lineHeight: 1, letterSpacing: o.title.length > 40 ? -2 : -4 }, o.title),
      h('div', { ...mono, marginTop: 28, display: 'flex' }, o.subtitle),
    ]),
    h('div', { ...mono, display: 'flex', fontSize: 24 }, o.byline),
  ]);
  const children: Node[] = [text];
  if (o.withPortrait) {
    children.push({ type: 'img', props: { src: await portraitDataUrl(), width: 405, height: 630, style: { position: 'absolute', right: 0, bottom: 0 } } });
  }
  const root = h(
    'div',
    {
      width: 1200,
      height: 630,
      boxSizing: 'border-box',
      display: 'flex',
      alignItems: 'stretch',
      padding: 72,
      backgroundColor: C.bg,
      position: 'relative',
      backgroundImage: `radial-gradient(circle at 78% 55%, ${C.glow}, transparent 45%)`,
    },
    children,
  );
  const svg = await satori(root as never, { width: 1200, height: 630, fonts: FONTS });
  return new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
}
