// A build valós adatai a tervrajz-nézethez: melyik commitból, mikor, melyik Astro-verzióval készült az oldal.
import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

function sha(): string {
  try {
    return execSync('git rev-parse --short HEAD', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
  } catch {
    return '–';
  }
}

export const BUILD = {
  sha: sha(),
  date: new Date().toISOString().slice(0, 10),
  astro: (JSON.parse(readFileSync('node_modules/astro/package.json', 'utf8')) as { version: string }).version,
};
