import { gzipSync } from 'node:zlib';
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

const root = 'dist/assets';
const files = (await readdir(root)).filter(file => file.endsWith('.js'));
const entries = await Promise.all(files.map(async file => {
  const path = join(root, file);
  const bytes = await readFile(path);
  return { file, raw: bytes.length, gzip: gzipSync(bytes, { level: 9 }).length };
}));
const html = await readFile('dist/index.html', 'utf8');
// Only assets referenced by the initial HTML are needed for the first route.
// Dynamic-import chunks (secondary locales, project details, activity and console)
// are reported separately and remain deferred until the user opens those views.
const initialFiles = new Set(files.filter(file => html.includes('/assets/' + file)));
const initialGzip = entries
  .filter(entry => initialFiles.has(entry.file))
  .reduce((sum, entry) => sum + entry.gzip, 0);
const allGzip = entries.reduce((sum, entry) => sum + entry.gzip, 0);
const budget = 150 * 1024;
console.log(JSON.stringify({
  initialRouteGzipBytes: initialGzip,
  initialRouteBudgetBytes: budget,
  allJavaScriptChunksGzipBytes: allGzip,
  initialJavaScriptChunks: [...initialFiles],
  deferredJavaScriptChunks: entries.filter(entry => !initialFiles.has(entry.file)).map(entry => entry.file),
  chunks: entries,
}, null, 2));
if (initialGzip > budget) {
  throw new Error('Initial-route compressed JavaScript exceeds the 150 KiB budget.');
}
