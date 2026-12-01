import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import { loadTranslation, localeOptions } from './content';
import { prerenderPaths, resolveRoute } from './routes';
import { getSeo, headMarkup } from './seo';

export { prerenderPaths };

export async function prepare() {
  await Promise.all(localeOptions.map((option) => loadTranslation(option.code)));
}

export function renderPage(path: string, siteUrl: string) {
  const seo = getSeo(resolveRoute(path), siteUrl);
  return {
    ...seo,
    head: headMarkup(seo, siteUrl),
    html: renderToString(<StaticRouter location={path}><App /></StaticRouter>),
  };
}
