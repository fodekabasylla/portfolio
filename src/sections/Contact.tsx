'use client';

import {CheckCircle2, Mail, MapPin, Phone, Send} from 'lucide-react';
import {useTranslations} from 'next-intl';
import type {IconType} from 'react-icons';
import {FaLinkedin} from 'react-icons/fa';
import {SiGmail, SiGithub, SiWhatsapp} from 'react-icons/si';
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent
} from 'react';
import SectionHeading from '@/components/SectionHeading';
import {siteConfig, type SocialLabel} from '@/data/site';
import type {Locale} from '@/i18n/routing';
import {localized} from '@/lib/localized';

type Props = {
  locale: Locale;
};

type Field = 'name' | 'email' | 'subject' | 'message';
type FormValues = Record<Field, string>;
type Errors = Partial<Record<Field | 'form', string>>;
type SubmitState = 'idle' | 'invalid' | 'validated' | 'sending' | 'sent' | 'error';

// Endpoint Formspree fourni par Fodé. Tant qu'il est absent, le formulaire
// garde le fonctionnement mailto validé précédemment.
const formspreeEndpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT?.trim();

const emptyValues: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: ''
};

// Un formulaire rempli en moins de 2 secondes est traité comme automatisé.
const MIN_DELAY_MS = 2000;

const socialIcons = {
  email: SiGmail,
  linkedin: FaLinkedin,
  github: SiGithub,
  whatsappGn: SiWhatsapp,
  whatsappCn: SiWhatsapp
} satisfies Record<SocialLabel, IconType>;

export default function Contact({locale}: Props) {
  const t = useTranslations('Contact');
  const tSocial = useTranslations('Social');
  const mountedAt = useRef(0);
  const [values, setValues] = useState<FormValues>(emptyValues);
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [submitState, setSubmitState] = useState<SubmitState>('idle');

  useEffect(() => {
    mountedAt.current = Date.now();
  }, []);

  function setValue(field: Field) {
    return (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((current) => ({...current, [field]: event.target.value}));
      setErrors((current) => ({...current, [field]: undefined}));
    };
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors: Errors = {};
    if (values.name.trim().length < 2) {
      nextErrors.name = t('errors.nameRequired');
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = t('errors.emailInvalid');
    }
    if (values.subject.trim().length < 3) {
      nextErrors.subject = t('errors.subjectRequired');
    }
    if (values.message.trim().length < 10) {
      nextErrors.message = t('errors.messageRequired');
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmitState('invalid');
      return;
    }

    // Piège à bots : champ invisible normalement laissé vide par une personne.
    if (honeypot.trim() !== '') {
      setSubmitState('idle');
      return;
    }

    if (mountedAt.current > 0 && Date.now() - mountedAt.current < MIN_DELAY_MS) {
      setErrors({form: t('errors.tooFast')});
      setSubmitState('invalid');
      return;
    }

    setErrors({});

    if (!formspreeEndpoint) {
      setSubmitState('validated');
      return;
    }

    setSubmitState('sending');
    try {
      const payload = new FormData();
      payload.append('name', values.name.trim());
      payload.append('email', values.email.trim());
      payload.append('_replyto', values.email.trim());
      payload.append('subject', values.subject.trim());
      payload.append('message', values.message.trim());
      // Champ piège également transmis à Formspree (_gotcha).
      payload.append('_gotcha', honeypot);

      const response = await fetch(formspreeEndpoint, {
        method: 'POST',
        body: payload,
        headers: {Accept: 'application/json'}
      });

      if (!response.ok) {
        throw new Error('Formspree request failed');
      }

      setValues(emptyValues);
      setHoneypot('');
      setSubmitState('sent');
    } catch {
      setErrors({form: t('errors.sendFailed')});
      setSubmitState('error');
    }
  }

  const inputClass = (hasError: boolean) =>
    `mt-2 w-full rounded-xl border bg-background px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted/60 focus:border-brand focus:ring-2 focus:ring-brand/20 ${
      hasError ? 'border-red-500/60' : 'border-border-soft'
    }`;

  // L'envoi se fait depuis la boîte mail du visiteur, pas depuis le site.
  const mailtoHref =
    submitState === 'validated'
      ? `mailto:${siteConfig.email}?subject=${encodeURIComponent(
          values.subject.trim()
        )}&body=${encodeURIComponent(
          t('success.mailBody', {
            name: values.name.trim(),
            email: values.email.trim(),
            subject: values.subject.trim(),
            message: values.message.trim()
          })
        )}`
      : undefined;

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow={t('eyebrow')}
          title={t('title')}
          description={t('description')}
        />

        <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
          <aside className="rounded-2xl border border-border-soft bg-surface p-6">
            <h3 className="text-base font-semibold">{t('directContact')}</h3>

            <div className="mt-5 space-y-3">
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-3 rounded-lg text-sm text-muted transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <SiGmail aria-hidden="true" size={17} className="shrink-0 text-brand" />
                <span className="break-all">{siteConfig.email}</span>
              </a>

              <a
                href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}
                className="flex items-center gap-3 rounded-lg text-sm text-muted transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <Phone aria-hidden="true" size={17} className="shrink-0 text-brand" />
                <span>{siteConfig.phone}</span>
              </a>

              <p className="flex items-center gap-3 text-sm text-muted">
                <MapPin aria-hidden="true" size={17} className="shrink-0 text-brand" />
                {localized(siteConfig.location, locale)}
              </p>
            </div>

            <div className="mt-6 border-t border-border-soft pt-5">
              <ul className="flex flex-wrap gap-2">
                {siteConfig.socials.map((social) => {
                  const Icon = socialIcons[social.label];
                  return (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={tSocial(social.label)}
                        title={tSocial(social.label)}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-soft bg-background text-muted transition-colors hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                      >
                        <Icon aria-hidden="true" size={16} />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>

          <div className="rounded-2xl border border-border-soft bg-surface p-6">
            <h3 className="text-base font-semibold">{t('formTitle')}</h3>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              {t(formspreeEndpoint ? 'noticeDirect' : 'notice')}
            </p>

            {submitState === 'sent' && (
              <div
                role="status"
                className="mt-5 rounded-xl border border-brand/30 bg-brand-soft p-4"
              >
                <p className="flex items-start gap-2 text-sm font-medium text-brand">
                  <CheckCircle2 aria-hidden="true" size={17} className="mt-0.5 shrink-0" />
                  {t('success.sent.title')}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {t('success.sent.body')}
                </p>
              </div>
            )}

            {submitState === 'validated' && (
              <div
                role="status"
                className="mt-5 rounded-xl border border-brand/30 bg-brand-soft p-4"
              >
                <p className="flex items-start gap-2 text-sm font-medium text-brand">
                  <CheckCircle2 aria-hidden="true" size={17} className="mt-0.5 shrink-0" />
                  {t('success.title')}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {t('success.body')}
                </p>
                {mailtoHref && (
                  <a
                    href={mailtoHref}
                    className="mt-3 inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    <Mail aria-hidden="true" size={15} />
                    {t('success.openMail')}
                  </a>
                )}
              </div>
            )}

            {(submitState === 'invalid' || submitState === 'error') && (
              <p
                role="alert"
                className="mt-5 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-600 dark:text-red-400"
              >
                {errors.form ?? t('errors.summary')}
              </p>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div aria-hidden="true" className="sr-only">
                <label htmlFor="contact-company">{t('honeypotLabel')}</label>
                <input
                  id="contact-company"
                  type="text"
                  name="company"
                  value={honeypot}
                  onChange={(event) => setHoneypot(event.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium">
                  {t('fields.name')}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={values.name}
                  onChange={setValue('name')}
                  placeholder={t('placeholders.name')}
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className={inputClass(Boolean(errors.name))}
                />
                {errors.name && (
                  <p
                    id="contact-name-error"
                    role="alert"
                    className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                  >
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium">
                  {t('fields.email')}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={values.email}
                  onChange={setValue('email')}
                  placeholder={t('placeholders.email')}
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className={inputClass(Boolean(errors.email))}
                />
                {errors.email && (
                  <p
                    id="contact-email-error"
                    role="alert"
                    className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                  >
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-sm font-medium">
                  {t('fields.subject')}
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={values.subject}
                  onChange={setValue('subject')}
                  placeholder={t('placeholders.subject')}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  className={inputClass(Boolean(errors.subject))}
                />
                {errors.subject && (
                  <p
                    id="contact-subject-error"
                    role="alert"
                    className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                  >
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium">
                  {t('fields.message')}
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={values.message}
                  onChange={setValue('message')}
                  placeholder={t('placeholders.message')}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={`${inputClass(Boolean(errors.message))} resize-y`}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitState === 'sending'}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-brand-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                <Send aria-hidden="true" size={16} />
                {submitState === 'sending'
                  ? t('sending')
                  : t(formspreeEndpoint ? 'submitDirect' : 'submit')}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
