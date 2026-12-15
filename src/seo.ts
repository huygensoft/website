import { getLocaleOption, getTranslation, localeOptions, type Locale } from './content';
import { company, phoneGuide, work } from './data/english';
import { getCategory, servicePath } from './data/services';
import { pathFor, workPath, type RouteInfo } from './routes';

export type Seo = {
  title: string;
  description: string;
  lang: string;
  direction: 'ltr' | 'rtl';
  path: string | null;
  alternates: { lang: string; path: string }[];
  structuredData: object | null;
};

const defaultSiteUrl = 'https://huygensoft.com';

function breadcrumb(siteUrl: string, items: [string, string][]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], index) => ({ '@type': 'ListItem', position: index + 1, name, item: `${siteUrl}${path}` })),
  };
}

function organization(siteUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteUrl}/#organization`,
    name: 'Huygensoft',
    legalName: company.legalName,
    url: siteUrl,
    logo: `${siteUrl}/brand/huygensoft-mark-dark.png`,
    email: company.email,
    identifier: { '@type': 'PropertyValue', propertyID: 'Companies House company number', value: company.number },
    address: { '@type': 'PostalAddress', streetAddress: '61 Bridge Street', addressLocality: 'Kington', addressRegion: 'Herefordshire', postalCode: 'HR5 3DJ', addressCountry: 'GB' },
    sameAs: [company.linkedIn, company.x],
  };
}

export function getSeo(route: RouteInfo, siteUrl = defaultSiteUrl): Seo {
  const locale: Locale = route.kind === 'redirect' ? 'en' : route.locale;
  const option = getLocaleOption(locale);
  const base = { lang: option.tag, direction: option.direction, alternates: [], structuredData: null };

  if (route.kind === 'page') {
    const seo = getTranslation(locale)!.seo[route.page];
    return {
      ...base,
      ...seo,
      path: pathFor(locale, route.page),
      alternates: [
        ...localeOptions.map((item) => ({ lang: item.code === 'zh' ? 'zh-Hans' : item.code, path: pathFor(item.code, route.page) })),
        { lang: 'x-default', path: pathFor('en', route.page) },
      ],
      structuredData: route.page === 'home' || route.page === 'company' ? organization(siteUrl) : null,
    };
  }
  if (route.kind === 'work') return { ...base, ...work.seo, path: workPath };
  if (route.kind === 'guide') {
    return {
      ...base,
      ...phoneGuide.seo,
      path: phoneGuide.path,
      structuredData: {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: phoneGuide.title,
        description: phoneGuide.seo.description,
        dateModified: '2026-12-15',
        url: `${siteUrl}${phoneGuide.path}`,
        author: { '@id': `${siteUrl}/#organization`, '@type': 'Organization', name: 'Huygensoft' },
        publisher: { '@id': `${siteUrl}/#organization`, '@type': 'Organization', name: 'Huygensoft' },
      },
    };
  }
  if (route.kind === 'service') {
    const { service } = route;
    return {
      ...base,
      title: `${service.seoTitle ?? service.title} | Huygensoft`,
      description: service.summary,
      path: servicePath(service),
      structuredData: breadcrumb(siteUrl, [['Services', pathFor('en', 'services')], [getCategory(service.category).title, `${pathFor('en', 'services')}#${service.category}`], [service.title, servicePath(service)]]),
    };
  }
  return { ...base, title: 'Page not found | Huygensoft', description: 'This page does not exist.', path: null };
}

const escapeHtml = (value: string) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

/** Page-specific head elements. Each is marked so the browser can replace it on navigation. */
export function headMarkup(seo: Seo, siteUrl = defaultSiteUrl) {
  const meta = (attribute: 'name' | 'property', key: string, content: string) => `<meta data-page ${attribute}="${key}" content="${escapeHtml(content)}" />`;
  const url = seo.path ? `${siteUrl}${seo.path}` : null;
  return [
    meta('name', 'description', seo.description),
    meta('name', 'robots', url ? 'index,follow,max-image-preview:large' : 'noindex'),
    meta('property', 'og:title', seo.title),
    meta('property', 'og:description', seo.description),
    ...(url ? [meta('property', 'og:url', url), `<link data-page rel="canonical" href="${url}" />`] : []),
    ...seo.alternates.map((item) => `<link data-page rel="alternate" hreflang="${item.lang}" href="${siteUrl}${item.path}" />`),
    ...(seo.structuredData ? [`<script data-page type="application/ld+json">${JSON.stringify(seo.structuredData).replaceAll('<', '\\u003c')}</script>`] : []),
  ].join('\n    ');
}

export function applySeo(seo: Seo, siteUrl: string) {
  document.title = seo.title;
  document.documentElement.lang = seo.lang;
  document.documentElement.dir = seo.direction;
  document.head.querySelectorAll('[data-page]').forEach((element) => element.remove());
  document.head.insertAdjacentHTML('beforeend', headMarkup(seo, siteUrl));
}
