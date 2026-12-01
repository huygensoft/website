import type { Locale } from '../content';

const drawings = {
  sun: <><circle cx="12" cy="12" r="3.5" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" /></>,
  moon: <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
};

export function Icon({ name, size = 18 }: { name: keyof typeof drawings; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{drawings[name]}</svg>;
}

/** Text that only exists in English: marked as such on pages in other languages. */
export function EnglishText({ as: Tag, locale, className, children }: { as: 'section' | 'div' | 'ul'; locale: Locale; className?: string; children: React.ReactNode }) {
  return <Tag className={className} {...(locale === 'en' ? {} : { lang: 'en-GB', dir: 'ltr' })}>{children}</Tag>;
}
