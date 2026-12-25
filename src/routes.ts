import { isLocale, localeOptions, type Locale, type Page } from './content';
import { phoneGuide } from './data/english';
import { getService, servicePath, services, type Service } from './data/services';

export type RouteInfo =
  | { kind: 'page'; locale: Locale; page: Page }
  | { kind: 'work'; locale: 'en' }
  | { kind: 'guide'; locale: 'en' }
  | { kind: 'service'; locale: 'en'; service: Service }
  | { kind: 'redirect'; to: string }
  | { kind: 'notFound'; locale: Locale };

export const pages: Page[] = ['home', 'services', 'company', 'contact', 'privacy'];

export const workPath = '/en/work';

export function pathFor(locale: Locale, page: Page) {
  return page === 'home' ? `/${locale}` : `/${locale}/${page}`;
}

export function resolveRoute(pathname: string): RouteInfo {
  const [first, section, category, slug, ...rest] = pathname.split('/').filter(Boolean);
  if (!isLocale(first)) return { kind: 'notFound', locale: 'en' };
  const locale = first;

  if (!section) return { kind: 'page', locale, page: 'home' };
  if (!category && pages.includes(section as Page) && section !== 'home') return { kind: 'page', locale, page: section as Page };
  // Past work and the individual services are written in English only.
  if (section === 'work' && !category) return locale === 'en' ? { kind: 'work', locale } : { kind: 'redirect', to: workPath };
  if (section === 'guides' && category === 'unlock-lockers-by-phone' && !slug) return locale === 'en' ? { kind: 'guide', locale } : { kind: 'redirect', to: phoneGuide.path };
  if (section === 'services' && rest.length === 0) {
    const service = getService(category, slug);
    if (service) return locale === 'en' ? { kind: 'service', locale, service } : { kind: 'redirect', to: servicePath(service) };
  }
  return { kind: 'notFound', locale };
}

/** Where the language menu goes from the current page. */
export function pathInLocale(route: RouteInfo, locale: Locale) {
  if (route.kind === 'page') return pathFor(locale, route.page);
  if (route.kind === 'service') return locale === 'en' ? servicePath(route.service) : pathFor(locale, 'services');
  if (route.kind === 'work' && locale === 'en') return workPath;
  if (route.kind === 'guide' && locale === 'en') return phoneGuide.path;
  return pathFor(locale, 'home');
}

export const prerenderPaths = [
  ...localeOptions.flatMap((option) => pages.map((page) => pathFor(option.code, page))),
  workPath,
  phoneGuide.path,
  ...services.map(servicePath),
];
