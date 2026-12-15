import { useEffect, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { ContactPage } from './components/ContactPage';
import { Illustration, LockerIcon } from './components/Illustrations';
import { EnglishText, Icon } from './components/shared';
import { getTranslation, loadTranslation, preferredLocale, localeOptions, type Locale, type Page, type Translation } from './content';
import { company, lockerQuestions, phoneGuide, privacyNotice, projects, work, type Project } from './data/english';
import { getCategory, getServicesForCategory, serviceCategories, servicePath, type Service } from './data/services';
import { getSiteUrl } from './lib/config';
import { pathFor, pathInLocale, resolveRoute, workPath, type RouteInfo } from './routes';
import { applySeo, getSeo } from './seo';

type PageProps = { locale: Locale; t: Translation };

function useTheme() {
  // static/theme.js sets the theme before the first paint; read it after mounting.
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  useEffect(() => setTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'), []);
  const toggle = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    window.localStorage.setItem('huygensoft:theme', next);
    setTheme(next);
  };
  return { theme, toggle };
}

function useScrollOnNavigation() {
  const location = useLocation();
  useEffect(() => {
    const target = location.hash ? document.getElementById(location.hash.slice(1)) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);
}

function Header({ locale, t, route, theme, onThemeChange, onLocaleChange }: PageProps & { route: RouteInfo; theme: 'light' | 'dark'; onThemeChange: () => void; onLocaleChange: (locale: Locale) => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setMenuOpen(false), [pathname]);

  const current = route.kind === 'page' ? route.page : route.kind === 'service' ? 'services' : route.kind === 'work' ? 'work' : null;
  const link = (key: Page | 'work', label: string, to: string) => <Link key={key} className="nav-link" aria-current={current === key ? (route.kind === 'service' ? 'true' : 'page') : undefined} to={to}>{label}</Link>;

  return (
    <header className="site-header">
      <div className="shell site-header__inner">
        <Link className="brand" to={pathFor(locale, 'home')} aria-label="Huygensoft"><span className="brand__mark" /><span className="brand__wordmark" /></Link>
        <button className="menu-button" type="button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-controls="site-nav" aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}><Icon name={menuOpen ? 'close' : 'menu'} size={22} /></button>
        <nav id="site-nav" className={menuOpen ? 'site-nav site-nav--open' : 'site-nav'} aria-label={t.nav.primaryNavigation}>
          {link('services', t.nav.services, pathFor(locale, 'services'))}
          {locale === 'en' && link('work', work.title, workPath)}
          {link('company', t.nav.company, pathFor(locale, 'company'))}
          {link('contact', t.nav.contact, pathFor(locale, 'contact'))}
          <select className="language-select" value={locale} onChange={(event) => onLocaleChange(event.target.value as Locale)} aria-label={t.nav.language}>
            {localeOptions.map((option) => <option key={option.code} value={option.code} lang={option.tag}>{option.label}</option>)}
          </select>
          <button className="theme-button" type="button" onClick={onThemeChange} aria-label={theme === 'light' ? t.nav.dark : t.nav.light} title={t.nav.theme}><Icon name={theme === 'light' ? 'moon' : 'sun'} /></button>
        </nav>
      </div>
    </header>
  );
}

function PageIntro({ title, body, children }: { title: string; body: string; children?: React.ReactNode }) {
  return <section className="page-intro"><div className="shell"><h1>{title}</h1><p className="lead">{body}</p>{children}</div></section>;
}

function ClosingCall({ locale, t }: PageProps) {
  return (
    <section className="section closing">
      <div className="shell closing__inner">
        <div><h2>{t.services.closingTitle}</h2><p>{t.services.closingBody}</p></div>
        <div className="closing__actions"><Link className="button" to={pathFor(locale, 'contact')}>{t.common.getInTouch}</Link><a className="closing__email" href={`mailto:${company.email}`}>{company.email}</a></div>
      </div>
    </section>
  );
}

function ProjectSummary({ project, full }: { project: Project; full?: boolean }) {
  const details = full && project.built;
  return (
    <article className={details ? 'project project--full' : 'project'}>
      <div><h3>{project.title}</h3>{project.client && <p className="project__details">{project.client}</p>}</div>
      <div>
        {details ? (
          <>
            <h4>The need</h4><p>{project.need}</p>
            <h4>What was built</h4><ul>{project.built!.map((item) => <li key={item}>{item}</li>)}</ul>
            {project.technology && <><h4>Technology</h4><p>{project.technology}</p></>}
          </>
        ) : <p>{project.summary}</p>}
      </div>
    </article>
  );
}

function Home({ locale, t }: PageProps) {
  return (
    <>
      <section className="hero">
        <div className="shell hero__inner">
          <div className="hero__copy">
            <h1>{t.home.title}</h1>
            <p className="lead">{t.home.body}</p>
            <div className="actions">
              <Link className="button button--light" to={pathFor(locale, 'contact')}>{t.common.getInTouch}</Link>
              {locale === 'en' ? <Link className="hero__link" to={workPath}>See past work</Link> : <Link className="hero__link" to={pathFor(locale, 'services')}>{t.common.exploreServices}</Link>}
            </div>
          </div>
          <Illustration name="lockerBank" className="hero__art" english={locale !== 'en'} />
        </div>
      </section>

      <section className="section">
        <div className="shell split">
          <div>
            <h2>{t.home.servicesEyebrow}</h2>
            <Link className="text-link" to={pathFor(locale, 'services')}>{t.common.viewServices}</Link>
            {locale === 'en' && <p className="guide-link"><Link to={phoneGuide.path}>Guide: opening lockers by phone</Link></p>}
          </div>
          <EnglishText as="ul" locale={locale} className="line-list">
            {serviceCategories.map((category) => <li key={category.id}><Link to={`${pathFor(locale, 'services')}#${category.id}`}><strong>{category.title}</strong><span>{category.summary}</span></Link></li>)}
          </EnglishText>
        </div>
      </section>

      <EnglishText as="section" locale={locale} className="section section--tinted">
        <div className="shell">
          <h2>{work.title}</h2>
          <p className="section__intro">{work.body}</p>
          {projects.filter((project) => project.built).map((project) => <ProjectSummary key={project.title} project={project} />)}
          <Link className="text-link" to={workPath}>See all past work</Link>
        </div>
      </EnglishText>

      <section className="section">
        <div className="shell">
          <h2>{t.home.stepsEyebrow}</h2>
          <ol className="steps">{t.home.steps.map((step) => <li key={step.title}><h3>{step.title}</h3><p>{step.copy}</p></li>)}</ol>
        </div>
      </section>

      <ClosingCall locale={locale} t={t} />
    </>
  );
}

function ServicesPage({ locale, t }: PageProps) {
  return (
    <>
      <PageIntro title={t.services.title} body={t.services.body} />
      <EnglishText as="div" locale={locale} className="shell service-groups">
        {serviceCategories.map((category) => (
          <section id={category.id} className="split service-group" key={category.id}>
            <div>
              <h2>{category.id === 'locker' && <LockerIcon />}{category.title}</h2>
              <p>{category.summary}</p>
              {category.id === 'locker' && locale === 'en' && <p className="guide-link"><Link to={phoneGuide.path}>Guide: opening lockers by phone</Link></p>}
            </div>
            <ul className="line-list">
              {getServicesForCategory(category.id).map((service) => <li key={service.slug}><Link to={servicePath(service)}><strong>{service.title}</strong><span>{service.summary}</span></Link></li>)}
            </ul>
          </section>
        ))}
      </EnglishText>
      <ClosingCall locale={locale} t={t} />
    </>
  );
}

const lockerQuestionsPath = '/en/services/locker/locker-desktop-application';

function LockerQuestions() {
  return (
    <section id="questions" className="section section--tinted">
      <div className="shell">
        <h2>{lockerQuestions.title}</h2>
        <dl className="questions">{lockerQuestions.items.map((item) => <div key={item.question}><dt>{item.question}</dt><dd>{item.answer}</dd></div>)}</dl>
      </div>
    </section>
  );
}

function GuidePage({ t }: { t: Translation }) {
  const { table } = phoneGuide;
  return (
    <>
      <PageIntro title={phoneGuide.title} body={phoneGuide.intro}><p className="page-intro__note">{phoneGuide.updated}</p></PageIntro>
      <div className="shell section prose">
        <Illustration name="phoneUnlock" caption="An illustration of opening a locker with a phone." />
        <section><h2>{phoneGuide.answers.title}</h2><dl className="answers">{phoneGuide.answers.items.map((item) => <div key={item.question}><dt>{item.question}</dt><dd>{item.answer}</dd></div>)}</dl></section>
        {phoneGuide.sections.map((section) => <section key={section.title}><h2>{section.title}</h2>{section.paragraphs.map((text) => <p key={text}>{text}</p>)}</section>)}
        <div className="table-wrap">
          <table>
            <caption>{table.caption}</caption>
            <thead><tr>{table.headings.map((heading) => <th key={heading} scope="col">{heading}</th>)}</tr></thead>
            <tbody>{table.rows.map(([method, ...cells]) => <tr key={method}><th scope="row">{method}</th>{cells.map((cell, index) => <td key={index}>{cell}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <section><h2>{phoneGuide.choosing.title}</h2><ul>{phoneGuide.choosing.items.map((item) => <li key={item}>{item}</li>)}</ul></section>
        <section>
          <h2>Related services</h2>
          <ul className="plain-links">{getServicesForCategory('locker').map((item) => <li key={item.slug}><Link to={servicePath(item)}>{item.title}</Link></li>)}</ul>
        </section>
      </div>
      <ClosingCall locale="en" t={t} />
    </>
  );
}

function ServicePage({ service, t }: { service: Service; t: Translation }) {
  const category = getCategory(service.category);
  const related = getServicesForCategory(service.category).filter((item) => item.slug !== service.slug);
  const isLocker = service.category === 'locker';
  const showQuestions = servicePath(service) === lockerQuestionsPath;
  return (
    <>
      <PageIntro title={service.title} body={service.summary}>
        <nav className="breadcrumbs" aria-label="Breadcrumb"><Link to={pathFor('en', 'services')}>{t.nav.services}</Link><span aria-hidden="true">/</span><Link to={`${pathFor('en', 'services')}#${category.id}`}>{category.title}</Link></nav>
      </PageIntro>
      <div className="shell section service-detail">
        <div>
          {service.illustration && <Illustration name={service.illustration} caption="An illustration of the kind of system we build." />}
          <section><h2>What it can include</h2><ul>{service.includes.map((item) => <li key={item}>{item}</li>)}</ul></section>
          <Link className="button" to={pathFor('en', 'contact')}>{t.common.getInTouch}</Link>
        </div>
        <aside>
          <h2>{category.title}</h2>
          <ul className="plain-links">
            {related.map((item) => <li key={item.slug}><Link to={servicePath(item)}>{item.title}</Link></li>)}
            {isLocker && !showQuestions && <li><Link to={`${lockerQuestionsPath}#questions`}>{lockerQuestions.title}</Link></li>}
            {isLocker && <li><Link to={phoneGuide.path}>Guide: opening lockers by phone</Link></li>}
          </ul>
        </aside>
      </div>
      {showQuestions && <LockerQuestions />}
    </>
  );
}

function WorkPage({ t }: { t: Translation }) {
  return (
    <>
      <PageIntro title={work.title} body={work.body} />
      <div className="shell section">
        {projects.filter((project) => project.built).map((project) => <ProjectSummary key={project.title} project={project} full />)}
        <h2 className="work__earlier">Earlier work</h2>
        {projects.filter((project) => !project.built).map((project) => <ProjectSummary key={project.title} project={project} />)}
      </div>
      <ClosingCall locale="en" t={t} />
    </>
  );
}

function CompanyFacts({ title, facts }: { title: string; facts: [string, string][] }) {
  return <><h3>{title}</h3><dl className="facts">{facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></>;
}

function CompanyPage({ locale, t }: PageProps) {
  return (
    <>
      <PageIntro title={t.company.title} body={t.company.body} />
      <div className="shell section">
        <h2>{t.company.legalTitle}</h2>
        <EnglishText as="div" locale={locale} className="companies">
          <section>
            <CompanyFacts title="United Kingdom" facts={[
              ['Company', company.legalName],
              ['Registered in', 'England and Wales'],
              ['Company number', company.number],
              ['Incorporated', '29 May 2026'],
              ['Registered office', company.registeredOffice.slice(1).join(', ')],
            ]} />
          </section>
          <section>
            <CompanyFacts title="Nigeria" facts={[
              ['Company', company.legalName],
              ['Registered with', 'Corporate Affairs Commission'],
              ['Registration number', company.nigeriaNumber],
              ['Incorporated', '6 October 2022'],
              ['Office', company.lagosOffice.join(', ')],
            ]} />
          </section>
        </EnglishText>
      </div>
      <ClosingCall locale={locale} t={t} />
    </>
  );
}

function PrivacyPage({ locale, t }: PageProps) {
  const summary = [[t.privacy.collectionTitle, t.privacy.collectionBody], [t.privacy.useTitle, t.privacy.useBody], [t.privacy.retentionTitle, t.privacy.retentionBody], [t.privacy.contactTitle, t.privacy.contactBody]];
  return (
    <>
      <PageIntro title={t.privacy.title} body={t.privacy.intro} />
      <div className="shell section prose">
        {locale !== 'en' && summary.map(([title, body]) => <section key={title}><h2>{title}</h2><p>{body}</p></section>)}
        <EnglishText as="div" locale={locale}>
          {locale !== 'en' && <h2>Full privacy notice (English)</h2>}
          {privacyNotice.map((item) => <section key={item.title}>{locale === 'en' ? <h2>{item.title}</h2> : <h3>{item.title}</h3>}<p>{item.text}</p></section>)}
        </EnglishText>
      </div>
    </>
  );
}

function NotFoundPage({ locale, t }: PageProps) {
  return (
    <EnglishText as="div" locale={locale}>
      <PageIntro title="Page not found" body="The address may have changed. These pages should help.">
        <ul className="plain-links"><li><Link to={pathFor(locale, 'home')}>{t.nav.home}</Link></li><li><Link to={pathFor(locale, 'services')}>{t.nav.services}</Link></li><li><Link to={pathFor(locale, 'contact')}>{t.nav.contact}</Link></li></ul>
      </PageIntro>
    </EnglishText>
  );
}

function Footer({ locale, t }: PageProps) {
  return (
    <footer className="site-footer">
      <div className="shell site-footer__inner">
        <div><span className="site-footer__logo" role="img" aria-label="Huygensoft" /><p>{t.footer.line}</p></div>
        <ul className="plain-links">
          <li><Link to={pathFor(locale, 'services')}>{t.nav.services}</Link></li>
          {locale === 'en' && <li><Link to={workPath}>{work.title}</Link></li>}
          <li><Link to={pathFor(locale, 'company')}>{t.footer.companyLink}</Link></li>
          <li><Link to={pathFor(locale, 'contact')}>{t.nav.contact}</Link></li>
          <li><Link to={pathFor(locale, 'privacy')}>{t.footer.privacy}</Link></li>
        </ul>
        <ul className="plain-links">
          <li><a href={`mailto:${company.email}`}>{company.email}</a></li>
          <li><a href={company.linkedIn} target="_blank" rel="noreferrer">LinkedIn</a></li>
          <li><a href={company.x} target="_blank" rel="noreferrer">X</a></li>
        </ul>
      </div>
      <div className="shell site-footer__legal">
        <p>{t.footer.legal}. {t.common.registeredIn}. {t.common.registeredOffice}: <span dir="ltr">{company.registeredOffice.slice(1).join(', ')}</span>.</p>
        <p suppressHydrationWarning>© {new Date().getFullYear()} {company.legalName}</p>
      </div>
    </footer>
  );
}

function PageContent({ route, locale, t }: PageProps & { route: RouteInfo }) {
  if (route.kind === 'service') return <ServicePage key={route.service.slug} service={route.service} t={t} />;
  if (route.kind === 'work') return <WorkPage t={t} />;
  if (route.kind === 'guide') return <GuidePage t={t} />;
  if (route.kind !== 'page') return <NotFoundPage locale={locale} t={t} />;
  switch (route.page) {
    case 'home': return <Home locale={locale} t={t} />;
    case 'services': return <ServicesPage locale={locale} t={t} />;
    case 'company': return <CompanyPage locale={locale} t={t} />;
    case 'contact': return <ContactPage locale={locale} t={t} />;
    case 'privacy': return <PrivacyPage locale={locale} t={t} />;
  }
}

function Site({ route, locale }: { route: RouteInfo; locale: Locale }) {
  const navigate = useNavigate();
  const { theme, toggle } = useTheme();
  const [, setLoadedLocale] = useState<Locale | null>(null);
  const t = getTranslation(locale);
  useScrollOnNavigation();

  useEffect(() => {
    if (t) applySeo(getSeo(route, getSiteUrl()), getSiteUrl());
    else void loadTranslation(locale).then(() => setLoadedLocale(locale));
  }, [route, locale, t]);

  if (!t) return null;

  const changeLocale = async (next: Locale) => {
    window.localStorage.setItem('huygensoft:locale', next);
    await loadTranslation(next);
    navigate(pathInLocale(route, next));
  };

  return (
    <>
      <a className="skip-link" href="#main">{t.nav.skipToContent}</a>
      <Header locale={locale} t={t} route={route} theme={theme} onThemeChange={toggle} onLocaleChange={changeLocale} />
      <main id="main" tabIndex={-1}><PageContent route={route} locale={locale} t={t} /></main>
      <Footer locale={locale} t={t} />
    </>
  );
}

export default function App() {
  const { pathname } = useLocation();
  if (pathname === '/') return <Navigate to={pathFor(preferredLocale(), 'home')} replace />;
  const route = resolveRoute(pathname);
  if (route.kind === 'redirect') return <Navigate to={route.to} replace />;
  return <Site route={route} locale={route.locale} />;
}
