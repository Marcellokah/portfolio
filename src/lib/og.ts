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

const C = { bg: '#000000', glow: 'rgba(255, 246, 229, 0.16)', text: '#f5f5f7', muted: '#ababb0', ink: '#f5f5f7', onInk: '#000000' };

let portrait: string | undefined;
async function portraitDataUrl(): Promise<string> {
  // A hero tusrajzos alakja, átlátszó háttérrel, a lámpa fényében (v2).
  portrait ??= `data:image/png;base64,${(await sharp('src/assets/photos/hero-figure.png').resize({ height: 590 }).png().toBuffer()).toString('base64')}`;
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
  const pill = (t: string) => h('div', { ...mono, display: 'flex', alignSelf: 'flex-start', padding: '10px 22px', borderRadius: 999, backgroundColor: C.ink, color: C.onInk, fontSize: 24 }, t);
  const children: Node[] = [];
  if (o.withPortrait) {
    // A név és az alak a középső 630×630-as négyzetben: a Slack és sok csevegő ezt vágja ki bélyegképnek.
    const left = 285 + 18;
    children.push(h('div', { position: 'absolute', left: 640, top: 0, width: 320, height: 630, backgroundImage: `radial-gradient(ellipse 50% 70% at 50% 0%, ${C.glow}, transparent 75%)` }));
    children.push({ type: 'img', props: { src: await portraitDataUrl(), width: 222, height: 590, style: { position: 'absolute', left: 689, bottom: 0 } } });
    children.push(
      h('div', { position: 'absolute', left, top: 72, bottom: 72, width: 400, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }, [
        pill(o.status),
        h('div', { display: 'flex', flexDirection: 'column' }, [
          h('div', { fontFamily: 'Archivo, Archivo Ext', fontWeight: 800, fontSize: 92, color: C.text, lineHeight: 0.98, letterSpacing: -3.5 }, o.title),
          h('div', { ...mono, fontSize: 24, lineHeight: 1.35, marginTop: 24, display: 'flex' }, o.subtitle),
        ]),
        h('div', { ...mono, display: 'flex', fontSize: 22 }, o.byline),
      ]),
    );
  } else {
    children.push(
      h('div', { display: 'flex', flexDirection: 'column', flex: 1, minWidth: 0, justifyContent: 'space-between' }, [
        pill(o.status),
        h('div', { display: 'flex', flexDirection: 'column' }, [
          h('div', { fontFamily: 'Archivo, Archivo Ext', fontWeight: 800, fontSize: o.title.length > 40 ? 64 : 104, color: C.text, lineHeight: 1, letterSpacing: o.title.length > 40 ? -2 : -4 }, o.title),
          h('div', { ...mono, marginTop: 28, display: 'flex' }, o.subtitle),
        ]),
        h('div', { ...mono, display: 'flex', fontSize: 24 }, o.byline),
      ]),
    );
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
    },
    children,
  );
  const svg = await satori(root as never, { width: 1200, height: 630, fonts: FONTS });
  return new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
}
