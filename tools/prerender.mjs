import { createServer } from 'vite';
import React, { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = process.cwd();
const server = await createServer({
  configFile: resolve(root, 'vite.config.ts'),
  server: { middlewareMode: true },
  appType: 'custom',
});
try {
  const [{ default: App }, { PrefsProvider }, { I18nProvider }] = await Promise.all([
    server.ssrLoadModule('/src/App.tsx'),
    server.ssrLoadModule('/src/theme/PrefsProvider.tsx'),
    server.ssrLoadModule('/src/i18n/I18nProvider.tsx'),
  ]);
  const markup = renderToString(
    React.createElement(
      StrictMode,
      null,
      React.createElement(
        PrefsProvider,
        null,
        React.createElement(I18nProvider, null, React.createElement(App)),
      ),
    ),
  );
  const htmlPath = resolve(root, 'dist/index.html');
  const html = await readFile(htmlPath, 'utf8');
  if (!html.includes('<!--PRERENDERED_APP-->')) {
    throw new Error('Expected prerender placeholder was not found in dist/index.html');
  }
  await writeFile(htmlPath, html.replace('<!--PRERENDERED_APP-->', markup));
  console.log('Prerendered hero, experience, featured projects, and static portfolio sections.');
} finally {
  await server.close();
}
