// A v2 körei. A lábléc verziósora a legutolsót mutatja, a Változásnapló mindet.
export interface Round {
  round: number;
  date: string;
  hu: { title: string; points: string[] };
  en: { title: string; points: string[] };
}

export const ROUNDS: Round[] = [
  {
    round: 1,
    date: '2026-12-13',
    hu: {
      title: 'Reflektor: az új alap',
      points: [
        'Új vizuális nyelv: fekete színpad, egyetlen fényforrás, széles Archivo címek. A tusrajzos szoba, a dossziék és az írógép kikerültek.',
        'A lámpa modern függőlámpa lett, a zsinórja váltja a témát. Az alak és a név maradt.',
        'Görgetésre vezérelt jelenetek a böngésző saját animációjával: a név kettéválik, a fény összeszűkül, a stack rétegei szétnyílnak.',
        'Munkák eszközkeretben vagy (titkos munkánál) folyamatábraként; esettanulmány-, Rólam- és 404-oldal ugyanebben a nyelvben.',
      ],
    },
    en: {
      title: 'Spotlight: the new base',
      points: [
        'A new visual language: a black stage, one light source, wide Archivo headings. The ink-drawn room, the dossiers and the typewriter are gone.',
        'The lamp became a modern pendant; its cord switches the theme. The figure and the name stayed.',
        'Scroll-driven scenes using the browser’s own animation engine: the name splits, the light narrows, the stack layers pull apart.',
        'Work in device frames or, for confidential work, as a flow diagram; case study, About and 404 pages in the same language.',
      ],
    },
  },
];

export const LATEST = ROUNDS[ROUNDS.length - 1];
