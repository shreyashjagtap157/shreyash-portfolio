import { mkdir, copyFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = process.cwd();
const destination = resolve(root, 'public/fonts');
await mkdir(destination, { recursive: true });

const fonts = [
  ['@fontsource/manrope/files/manrope-latin-400-normal.woff2', 'manrope-latin-400-normal.woff2'],
  ['@fontsource/manrope/files/manrope-latin-700-normal.woff2', 'manrope-latin-700-normal.woff2'],
  ['@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2', 'jetbrains-mono-latin-400-normal.woff2'],
];
for (const [source, name] of fonts) {
  await copyFile(resolve(root, 'node_modules', source), resolve(destination, name));
}
console.log('Prepared two local font families (Latin); Devanagari remains a language-triggered chunk.');
