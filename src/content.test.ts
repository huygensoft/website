import { afterEach, describe, expect, it } from 'vitest';
import { detectBrowserLocale, isLocale, loadTranslation, localeOptions } from './content';

const originalNavigator = Object.getOwnPropertyDescriptor(globalThis, 'navigator');

afterEach(() => {
  if (originalNavigator) {
    Object.defineProperty(globalThis, 'navigator', originalNavigator);
  } else {
    Reflect.deleteProperty(globalThis, 'navigator');
  }
});

describe('every language', () => {
  it.each(localeOptions)('loads $label with its own text', async ({ code }) => {
    const translation = await loadTranslation(code);
    const english = await loadTranslation('en');
    expect(translation.contact.topics.length).toBeGreaterThan(3);
    if (code !== 'en') expect(translation.home.title).not.toBe(english.home.title);
  });
});

describe('localized language packs', () => {
  it.each([
    { code: 'yo', label: 'Yorùbá', tag: 'yo' },
    { code: 'ig', label: 'Igbo', tag: 'ig' },
    { code: 'it', label: 'Italiano', tag: 'it-IT' },
    { code: 'nl', label: 'Nederlands', tag: 'nl-NL' },
  ] as const)('registers $label as a complete locale', async ({ code, label, tag }) => {
    const translation = await loadTranslation(code);
    const english = await loadTranslation('en');
    expect(localeOptions).toContainEqual(expect.objectContaining({ code, label, tag, direction: 'ltr' }));
    expect(isLocale(code)).toBe(true);
    expect(translation.home.title).not.toBe(english.home.title);
    expect(translation.contact.submit).not.toBe(english.contact.submit);
    expect(translation.nav.skipToContent).not.toBe(english.nav.skipToContent);
  });

  it.each([
    ['yo-NG', 'yo'],
    ['ig-NG', 'ig'],
    ['it-IT', 'it'],
    ['nl-NL', 'nl'],
  ] as const)('detects %s as %s', (browserLocale, expectedLocale) => {
    Object.defineProperty(globalThis, 'navigator', { configurable: true, value: { languages: [browserLocale] } });

    expect(detectBrowserLocale()).toBe(expectedLocale);
  });
});
