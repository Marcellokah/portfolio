// Az egybetűs előtag (e-ügyintézés) és a szám toldaléka (13-mal) ne szakadjon el a szótól: a kötőjel után
// szóösszekötő (U+2060) kerül. Nem kell hozzá betűjel, ezért a betűkészlet-részhalmazt sem bővíti.
export const keepShortHyphens = (s: string): string =>
  s
    .replace(/(^|[^\p{L}\d])(\p{Ll}|\d+)-(?=\p{L})/gu, '$1$2-⁠')
    // A rövid toldalék (3D-s, AI-t) se váljon le a kötőjelnél.
    .replace(/([\p{L}\d])-(?=\p{Ll}{1,3}(?![\p{L}\d]))/gu, '$1-⁠');

// A cím leghosszabb, sorban nem törhető darabja betűben: a szóközöknél és a (szóösszekötő nélküli) kötőjel után
// törhet a sor. A címek betűmérete ehhez igazodik telefonon (base.css, --lw), így egy szó sem törik ketté.
export const longestWord = (s: string): number =>
  Math.max(
    ...keepShortHyphens(s)
      .split(/\s+|(?<=-)(?!⁠)/u)
      .map((w) => [...w.replace(/⁠/g, '')].length),
  );
export const fitStyle = (s: string): string => `--lw:${longestWord(s)}`;
