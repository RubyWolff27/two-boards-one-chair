// Builds the four figures as static SVGs, light and dark.
// Run from the repo root: node figures/build.mjs
import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const { make } = createRequire(import.meta.url)('./src/figures.js');

const palettes = {
  light: { bg: '#f6f1e7', ink: '#1d1b18', muted: '#6b645a', rule: '#d6ccba', copper: '#a9582a', bgRect: true },
  dark: { bg: '#191714', ink: '#efe8dc', muted: '#a8a093', rule: '#3b362f', copper: '#e0904f', bgRect: true }
};
const names = { fig1: '1-board-table', fig2: '2-seating-plan', fig3: '3-chair-protocol', fig4: '4-tending-rhythm', fig5: '5-the-path', fig6: '6-map-example', fig7: '7-person-or-agent', fig8: '8-seat-card' };

for (const [mode, p] of Object.entries(palettes)) {
  const f = make(p);
  for (const [k, name] of Object.entries(names)) {
    const out = join(here, `${name}-${mode}.svg`);
    writeFileSync(out, f[k]() + '\n');
    console.log('wrote', out);
  }
}
