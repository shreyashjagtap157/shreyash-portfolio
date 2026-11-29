import { chromium } from 'playwright';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const svg = await readFile(resolve('dist/og-image.svg'), 'utf8');
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1,
  });
  const image = 'data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64');
  await page.setContent(
    '<!doctype html><html><head><style>html,body{margin:0;padding:0;width:1200px;height:630px;overflow:hidden}img{display:block;width:1200px;height:630px}</style></head><body><img alt="" src="' + image + '"></body></html>',
    { waitUntil: 'load' },
  );
  await page.locator('img').evaluate(element => element.decode());
  const png = await page.locator('img').screenshot({ type: 'png' });
  await writeFile(resolve('dist/og-image.png'), png);
  console.log('Rendered 1200×630 PNG social preview.');
} finally {
  await browser.close();
}
