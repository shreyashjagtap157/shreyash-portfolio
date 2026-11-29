import { gzipSync } from 'node:zlib';
import { readdir, readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';

const root = 'dist/assets';
const files = (await readdir(root)).filter(file => file.endsWith('.js'));
const entries = await Promise.all(files.map(async file => {
  const path = join(root, file);
  const bytes = await readFile(path);
  return { file, raw: bytes.length, gzip: gzipSync(bytes, { level: 9 }).length };
}));
const total = entries.reduce((sum, entry) => sum + entry.gzip, 0);
const budget = 150 * 1024;
console.log(JSON.stringify({ javascriptChunks: entries.length, gzipBytes: total, budgetBytes: budget, chunks: entries }, null, 2));
if (total > budget) {
  throw new Error('Compressed JavaScript exceeds the 150 KiB portfolio budget.');
}
