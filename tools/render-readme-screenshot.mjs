import { preview } from 'vite';
import { chromium } from 'playwright';
import { resolve } from 'node:path';

const server = await preview({
  configFile: resolve('vite.config.ts'),
  preview: { host: '127.0.0.1', port: 4173, strictPort: true },
});
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1200 },
    deviceScaleFactor: 1,
  });
  await page.route('**/api/**', route => route.fulfill({
    status: 502,
    contentType: 'application/json',
    body: JSON.stringify({ error: 'Activity is unavailable in this static screenshot.' }),
  }));
  await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.locator('#main h1').waitFor({ state: 'visible' });
  await page.screenshot({
    path: resolve('dist/portfolio-screenshot.png'),
    type: 'png',
    fullPage: false,
    animations: 'disabled',
  });
  console.log('Captured the 1440×1200 production homepage screenshot.');
} finally {
  await browser.close();
  await new Promise((resolveClose, rejectClose) => {
    server.httpServer.close(error => error ? rejectClose(error) : resolveClose());
  });
}
