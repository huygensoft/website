import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { getLocaleOption, type Locale, type Translation } from '../content';
import { company, nigeriaOffice } from '../data/english';
import { ContactApiError, submitContact, validateContact, type ContactErrorCode, type ContactField, type ContactPayload } from '../lib/contact';
import { pathFor } from '../routes';
import { EnglishText } from './shared';

const initialForm: Omit<ContactPayload, 'locale'> = { name: '', email: '', organisation: '', phone: '', topic: '', message: '', privacyAccepted: false, website: '' };

function Field({ id, label, error, required, full, children }: { id: string; label: string; error?: string; required?: boolean; full?: boolean; children: React.ReactNode }) {
  return (
    <div className={full ? 'field field--full' : 'field'}>
      <label htmlFor={id}>{label}{required && <span aria-hidden="true"> *</span>}</label>
      {children}
      {error && <p className="field__error" id={`${id}-error`}>{error}</p>}
    </div>
  );
}

export function ContactPage({ locale, t }: { locale: Locale; t: Translation }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState<Partial<Record<ContactField, ContactErrorCode>>>({});
  const [state, setState] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [requestError, setRequestError] = useState<ContactErrorCode | null>(null);
  // Until the script is ready the form cannot be sent, so nothing typed can end up in the page address.
  const [ready, setReady] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  // Retrying the same message keeps its key, so the service can ignore a duplicate.
  const attempt = useRef<{ body: string; key: string } | null>(null);

  useEffect(() => setReady(true), []);
  useEffect(() => {
    if (state === 'success') successRef.current?.focus();
  }, [state]);
  useEffect(() => {
    if (Object.keys(errors).length) formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [errors]);

  const update = <K extends keyof typeof initialForm>(key: K, value: (typeof initialForm)[K]) => setForm((current) => ({ ...current, [key]: value }));
  const errorText = (field: ContactField) => {
    const code = errors[field];
    return code ? t.contact.errors[code] : undefined;
  };
  const invalid = (field: ContactField) => (errors[field] ? { 'aria-invalid': true, 'aria-describedby': `${field}-error` } as const : {});

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === 'sending') return;
    const payload: ContactPayload = { ...form, locale: getLocaleOption(locale).tag };
    const validation = validateContact(payload);
    setErrors(validation);
    setRequestError(null);
    if (Object.keys(validation).length) return;

    const body = JSON.stringify(payload);
    if (attempt.current?.body !== body) attempt.current = { body, key: crypto.randomUUID() };
    setState('sending');
    try {
      await submitContact(payload, attempt.current.key);
      setState('success');
    } catch (error) {
      setState('error');
      setRequestError(error instanceof ContactApiError ? error.code : 'unavailable');
    }
  }

  const details = (
    <aside className="contact-details">
      <h2>{t.contact.contactDetails}</h2>
      <p><a className="text-link" href={`mailto:${company.email}`}>{company.email}</a></p>
      <h3>{t.common.registeredOffice}</h3>
      <address dir="ltr">{company.registeredOffice.map((line) => <span key={line}>{line}</span>)}</address>
      <EnglishText as="div" locale={locale}>
        <h3>{nigeriaOffice}</h3>
        <address>{company.lagosOffice.map((line) => <span key={line}>{line}</span>)}</address>
      </EnglishText>
    </aside>
  );

  return (
    <>
      <section className="page-intro"><div className="shell"><h1>{t.contact.title}</h1><p className="lead">{t.contact.body}</p></div></section>
      <div className="shell section contact-layout">
        {state === 'success' ? (
          <div className="contact-success"><h2 ref={successRef} tabIndex={-1}>{t.contact.successTitle}</h2><p>{t.contact.successBody}</p><Link className="text-link" to={pathFor(locale, 'home')}>{t.common.backHome}</Link></div>
        ) : (
          <form className="contact-form" ref={formRef} onSubmit={handleSubmit} method="post" noValidate>
            <h2>{t.contact.formTitle}</h2>
            {requestError && <p className="form-alert" role="alert">{t.contact.errors[requestError]}</p>}
            <div className="form-grid">
              <Field id="name" label={t.contact.name} required error={errorText('name')}><input id="name" autoComplete="name" required maxLength={100} value={form.name} onChange={(event) => update('name', event.target.value)} {...invalid('name')} /></Field>
              <Field id="email" label={t.contact.email} required error={errorText('email')}><input id="email" type="email" dir="ltr" autoComplete="email" required maxLength={254} value={form.email} onChange={(event) => update('email', event.target.value)} {...invalid('email')} /></Field>
              <Field id="message" label={t.contact.message} required full error={errorText('message')}><textarea id="message" rows={7} required maxLength={4000} value={form.message} onChange={(event) => update('message', event.target.value)} {...invalid('message')} /></Field>
              <Field id="organisation" label={t.contact.organisation}><input id="organisation" autoComplete="organization" maxLength={120} value={form.organisation} onChange={(event) => update('organisation', event.target.value)} /></Field>
              <Field id="phone" label={t.contact.phone}><input id="phone" type="tel" dir="ltr" autoComplete="tel" maxLength={50} value={form.phone} onChange={(event) => update('phone', event.target.value)} /></Field>
              <Field id="topic" label={t.contact.topic} full><select id="topic" value={form.topic} onChange={(event) => update('topic', event.target.value)}><option value="">{t.contact.selectTopic}</option>{t.contact.topics.map((topic) => <option key={topic}>{topic}</option>)}</select></Field>
            </div>
            <div className="hp-field" aria-hidden="true"><label htmlFor="website">Website</label><input id="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={(event) => update('website', event.target.value)} /></div>
            <div className="check-field">
              <input id="privacy" type="checkbox" required checked={form.privacyAccepted} onChange={(event) => update('privacyAccepted', event.target.checked)} {...invalid('privacy')} />
              <label htmlFor="privacy">{t.contact.privacy}</label>
            </div>
            <p className="check-link"><Link className="text-link" to={pathFor(locale, 'privacy')} target="_blank">{t.footer.privacy}</Link></p>
            {errors.privacy && <p className="field__error" id="privacy-error">{errorText('privacy')}</p>}
            <button className="button" disabled={!ready || state === 'sending'}>{state === 'sending' ? t.contact.sending : t.contact.submit}</button>
            <noscript><p>This form needs JavaScript. Please email {company.email} instead.</p></noscript>
          </form>
        )}
        {details}
      </div>
    </>
  );
}
