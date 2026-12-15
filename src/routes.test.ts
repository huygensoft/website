import { describe, expect, it } from 'vitest';
import { loadTranslation, localeOptions } from './content';
import { pathInLocale, prerenderPaths, resolveRoute, workPath } from './routes';
import { getSeo, headMarkup } from './seo';

describe('routes', () => {
  it('resolves every generated page', () => {
    for (const path of prerenderPaths) expect(resolveRoute(path).kind).not.toMatch(/notFound|redirect/);
  });

  it('sends English-only pages to English and unknown pages to not found', () => {
    expect(resolveRoute('/fr/work')).toEqual({ kind: 'redirect', to: workPath });
    expect(resolveRoute('/de/guides/unlock-lockers-by-phone')).toEqual({ kind: 'redirect', to: '/en/guides/unlock-lockers-by-phone' });
    expect(resolveRoute('/de/services/locker/locker-api-services')).toEqual({ kind: 'redirect', to: '/en/services/locker/locker-api-services' });
    for (const path of ['/en/nothing', '/xx', '/en/services/locker/nothing', '/en/home', '/en/contact/extra', '/en/guides', '/en/guides/other']) expect(resolveRoute(path).kind).toBe('notFound');
  });

  it('keeps the visitor on a related page when the language changes', () => {
    expect(pathInLocale(resolveRoute('/en/contact'), 'ar')).toBe('/ar/contact');
    expect(pathInLocale(resolveRoute('/en/services/locker/locker-api-services'), 'ar')).toBe('/ar/services');
    expect(pathInLocale(resolveRoute('/en/work'), 'fr')).toBe('/fr');
  });
});

describe('page information for search engines', () => {
  it('gives every English page its own title and a description of suitable length', () => {
    const english = prerenderPaths.filter((path) => path.startsWith('/en')).map((path) => getSeo(resolveRoute(path)));
    expect(new Set(english.map((seo) => seo.title)).size).toBe(english.length);
    for (const seo of english) expect(seo.description.length).toBeLessThanOrEqual(160);
  });

  it('links the languages of a page and keeps missing pages out of search', async () => {
    await loadTranslation('ar');
    expect(headMarkup(getSeo(resolveRoute('/ar/contact'))).match(/rel="alternate"/g)).toHaveLength(localeOptions.length + 1);
    expect(headMarkup(getSeo(resolveRoute('/en/nothing')))).toContain('noindex');
  });
});
