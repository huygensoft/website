// Writes a finished HTML file for every page, the sitemap and the 404 page.
// Uses the server build of the same React pages, so the text lives in one place (src/).
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const outputDirectory = path.resolve('public');
const serverDirectory = path.resolve('node_modules/.tmp/ssr');
const siteUrl = (process.env.VITE_SITE_URL || 'https://huygensoft.com').replace(/\/+$/, '');
const { prepare, prerenderPaths, renderPage } = await import(pathToFileURL(path.join(serverDirectory, 'entry-server.js')).href);
await prepare();

const template = await readFile(path.join(outputDirectory, 'index.html'), 'utf8');

function fill(page, pagePath) {
  // Replacement functions, so that "$" in page text is not treated as a pattern.
  return template
    .replace('<html lang="en-GB">', () => `<html lang="${page.lang}" dir="${page.direction}">`)
    .replace(/<title>[^<]*<\/title>/, () => `<title>${page.title.replaceAll('&', '&amp;')}</title>`)
    .replace('<!--page-head-->', () => page.head)
    .replace('<div id="root"></div>', () => `<div id="root" data-path="${pagePath}">${page.html}</div>`);
}

const sitemap = [];
for (const pagePath of prerenderPaths) {
  const page = renderPage(pagePath, siteUrl);
  if (!page.html || !page.path) throw new Error(`Nothing was generated for ${pagePath}`);
  const directory = path.join(outputDirectory, ...pagePath.split('/').filter(Boolean));
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, 'index.html'), fill(page, pagePath));
  const alternates = page.alternates.map((item) => `<xhtml:link rel="alternate" hreflang="${item.lang}" href="${siteUrl}${item.path}" />`).join('');
  sitemap.push(`<url><loc>${siteUrl}${pagePath}</loc>${alternates}</url>`);
}

// The site root sends visitors to their language, but must work without JavaScript too.
await writeFile(path.join(outputDirectory, 'index.html'), fill(renderPage('/en', siteUrl), '/en'));
await writeFile(path.join(outputDirectory, '404.html'), fill(renderPage('/not-found', siteUrl), '/not-found'));
await writeFile(path.join(outputDirectory, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n  ${sitemap.join('\n  ')}\n</urlset>\n`);
await rm(serverDirectory, { recursive: true, force: true });
console.log(`Generated ${prerenderPaths.length} pages, the 404 page and the sitemap.`);
