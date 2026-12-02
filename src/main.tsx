import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { loadTranslation, preferredLocale } from './content';
import { resolveRoute } from './routes';
import './styles.css';

async function start() {
  const { pathname } = window.location;
  const route = resolveRoute(pathname);
  await loadTranslation(pathname === '/' ? preferredLocale() : route.kind === 'redirect' ? 'en' : route.locale);

  const root = document.getElementById('root')!;
  const app = <StrictMode><BrowserRouter><App /></BrowserRouter></StrictMode>;
  // Hydrate only when the HTML was generated for this exact page.
  if (root.dataset.path === pathname.replace(/(.)\/$/, '$1')) hydrateRoot(root, app);
  else {
    root.replaceChildren();
    createRoot(root).render(app);
  }
}

void start();
