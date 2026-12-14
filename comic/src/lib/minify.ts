import { minifySync } from 'rolldown/utils';

/**
 * Sorba ágyazott szkript tömörítése build közben (megjegyzések és térközök nélkül), hogy az oldal a
 * méretkereten belül maradjon. A rolldown a Vite része, ezért nem kell hozzá külön függőség.
 */
export function minify(code: string): string {
  const out = minifySync('inline.js', code);
  if (out.errors.length) throw new Error(`Szkript-tömörítés: ${out.errors[0].message}`);
  return out.code.replace(/<\/script/gi, '<\\/script');
}
