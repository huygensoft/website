import english from './locales/en';

export const localeOptions = [
  { code: 'en', label: 'English', tag: 'en-GB', direction: 'ltr' },
  { code: 'it', label: 'Italiano', tag: 'it-IT', direction: 'ltr' },
  { code: 'nl', label: 'Nederlands', tag: 'nl-NL', direction: 'ltr' },
  { code: 'yo', label: 'Yorùbá', tag: 'yo', direction: 'ltr' },
  { code: 'ig', label: 'Igbo', tag: 'ig', direction: 'ltr' },
  { code: 'fr', label: 'Français', tag: 'fr-FR', direction: 'ltr' },
  { code: 'de', label: 'Deutsch', tag: 'de-DE', direction: 'ltr' },
  { code: 'es', label: 'Español', tag: 'es-ES', direction: 'ltr' },
  { code: 'pt', label: 'Português', tag: 'pt-PT', direction: 'ltr' },
  { code: 'ar', label: 'العربية', tag: 'ar', direction: 'rtl' },
  { code: 'zh', label: '简体中文', tag: 'zh-Hans', direction: 'ltr' },
] as const;

export type Locale = (typeof localeOptions)[number]['code'];
export type Page = 'home' | 'services' | 'company' | 'contact' | 'privacy';

type Step = { title: string; copy: string };

export type Translation = {
  nav: Record<'home' | 'services' | 'company' | 'contact' | 'language' | 'theme' | 'openMenu' | 'closeMenu' | 'primaryNavigation' | 'skipToContent' | 'light' | 'dark', string>;
  common: Record<'getInTouch' | 'exploreServices' | 'viewServices' | 'backHome' | 'companyNumber' | 'registeredIn' | 'registeredOffice', string>;
  home: Record<'title' | 'body' | 'servicesEyebrow' | 'stepsEyebrow', string> & { steps: Step[] };
  services: Record<'title' | 'body' | 'closingTitle' | 'closingBody', string>;
  company: Record<'title' | 'body' | 'legalTitle', string>;
  contact: Record<'title' | 'body' | 'formTitle' | 'name' | 'email' | 'organisation' | 'phone' | 'topic' | 'message' | 'privacy' | 'submit' | 'sending' | 'successTitle' | 'successBody' | 'contactDetails' | 'selectTopic', string> & {
    topics: string[];
    errors: Record<'name' | 'email' | 'message' | 'privacy' | 'configuration' | 'rate_limit' | 'unavailable' | 'generic', string>;
  };
  privacy: Record<'title' | 'intro' | 'collectionTitle' | 'collectionBody' | 'useTitle' | 'useBody' | 'retentionTitle' | 'retentionBody' | 'contactTitle' | 'contactBody', string>;
  footer: Record<'line' | 'legal' | 'privacy' | 'companyLink', string>;
  seo: Record<Page, { title: string; description: string }>;
};

/** Anything a language leaves out falls back to English. */
export type TranslationOverrides = { [Section in keyof Translation]: Partial<Translation[Section]> };

function mergeTranslation(overrides: TranslationOverrides): Translation {
  return {
    nav: { ...english.nav, ...overrides.nav },
    common: { ...english.common, ...overrides.common },
    home: { ...english.home, ...overrides.home },
    services: { ...english.services, ...overrides.services },
    company: { ...english.company, ...overrides.company },
    contact: { ...english.contact, ...overrides.contact, errors: { ...english.contact.errors, ...overrides.contact.errors } },
    privacy: { ...english.privacy, ...overrides.privacy },
    footer: { ...english.footer, ...overrides.footer },
    seo: { ...english.seo, ...overrides.seo },
  };
}

// Each language is a separate file, so a visitor only downloads the one being read.
const loaders: Record<Exclude<Locale, 'en'>, () => Promise<{ default: TranslationOverrides }>> = {
  it: () => import('./locales/it'),
  nl: () => import('./locales/nl'),
  yo: () => import('./locales/yo'),
  ig: () => import('./locales/ig'),
  fr: () => import('./locales/fr'),
  de: () => import('./locales/de'),
  es: () => import('./locales/es'),
  pt: () => import('./locales/pt'),
  ar: () => import('./locales/ar'),
  zh: () => import('./locales/zh'),
};

const loaded = new Map<Locale, Translation>([['en', english]]);

export function getTranslation(locale: Locale) {
  return loaded.get(locale);
}

export async function loadTranslation(locale: Locale): Promise<Translation> {
  const existing = loaded.get(locale);
  if (existing) return existing;
  const translation = mergeTranslation((await loaders[locale as Exclude<Locale, 'en'>]()).default);
  loaded.set(locale, translation);
  return translation;
}

export function isLocale(value: string | null | undefined): value is Locale {
  return localeOptions.some((option) => option.code === value);
}

export function getLocaleOption(locale: Locale) {
  return localeOptions.find((option) => option.code === locale) ?? localeOptions[0];
}

export function detectBrowserLocale(): Locale {
  const browserLocales = typeof navigator === 'undefined' ? [] : navigator.languages;
  for (const browserLocale of browserLocales) {
    const candidate = browserLocale.toLowerCase().split('-')[0];
    if (isLocale(candidate)) return candidate;
  }
  return 'en';
}

export function preferredLocale(): Locale {
  const stored = window.localStorage.getItem('huygensoft:locale');
  return isLocale(stored) ? stored : detectBrowserLocale();
}
