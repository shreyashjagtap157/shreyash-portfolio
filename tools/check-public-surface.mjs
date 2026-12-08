import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';

const root = 'dist';
const files = [];
async function walk(path) {
  for (const entry of await readdir(path, { withFileTypes: true })) {
    const full = join(path, entry.name);
    if (entry.isDirectory()) await walk(full);
    else files.push(full);
  }
}
await walk(root);
const forbidden = [/80876\s*79022/i, /8087679022/, /\+91\s*80876\s*79022/];
const hits = [];
for (const path of files.filter(file => /\.(?:html|js|json|txt|xml)$/i.test(file))) {
  const text = await readFile(path, 'utf8');
  for (const pattern of forbidden) if (pattern.test(text)) hits.push({ path, pattern: String(pattern) });
}
const pdf = join(root, 'Shreyash_Satish_Jagtap_Resume.pdf');
const text = execFileSync(process.execPath, ['tools/run-python.mjs', '-c', 'from pypdf import PdfReader; import sys; print("\\n".join(p.extract_text() or "" for p in PdfReader(sys.argv[1]).pages))', pdf], { encoding: 'utf8' });
if (forbidden.some(pattern => pattern.test(text))) hits.push({ path: pdf, pattern: 'phone number in PDF text' });
if (!files.includes(pdf)) throw new Error('Generated résumé PDF is missing from the production output.');
if (hits.length) throw new Error('A removed phone number remains in the public build: ' + JSON.stringify(hits));
if (!files.includes(join(root, 'og-image.png'))) throw new Error('Social preview PNG is missing from the production output.');
if (!files.includes(join(root, 'portfolio-screenshot.png'))) throw new Error('README homepage screenshot is missing from the production output.');
const html = await readFile(join(root, 'index.html'), 'utf8');
// Read approved hero copy from the locale instead of asserting a stale literal.
const locale = JSON.parse(await readFile('src/i18n/locales/en.json', 'utf8'));
const escapeHtml = value => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
for (const expected of [
  escapeHtml(locale.h1),
  'Puneri Pattern Pvt. Ltd.',
  'NexusAgent',
  'Helios',
  'More projects',
]) {
  if (!html.includes(expected)) throw new Error('Prerendered HTML is missing expected portfolio content: ' + expected);
}
if (html.includes('<!--PRERENDERED_APP-->') || !html.includes('property="og:image"') || !html.includes('/og-image.png')) {
  throw new Error('The homepage is not fully prerendered or its PNG social metadata is missing.');
}
console.log('Public build scan passed: no phone number; résumé PDF and PNG social preview are present.');
