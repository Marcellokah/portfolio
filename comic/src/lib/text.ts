// Az egybetűs előtag (e-ügyintézés) és a szám toldaléka (13-mal) ne szakadjon el a szótól: a kötőjel után
// szóösszekötő (U+2060) kerül. Nem kell hozzá betűjel, ezért a betűkészlet-részhalmazt sem bővíti.
export const keepShortHyphens = (s: string): string =>
  s.replace(/(^|[^\p{L}\d])(\p{Ll}|\d+)-(?=\p{L})/gu, '$1$2-⁠');
