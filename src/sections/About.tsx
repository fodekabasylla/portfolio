import {AtSign, Check, MapPin, Phone} from 'lucide-react';
import {useTranslations} from 'next-intl';
import SectionHeading from '@/components/SectionHeading';
import {aboutData} from '@/data/about';
import {siteConfig} from '@/data/site';
import type {Locale} from '@/i18n/routing';
import {localized} from '@/lib/localized';

type Props = {
  locale: Locale;
};

export default function About({locale}: Props) {
  const t = useTranslations('About');

  return (
    <section id="about" className="border-b border-border-soft py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow={t('eyebrow')} title={t('title')} />

        <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:items-start">
          <div className="space-y-4 text-base leading-relaxed text-muted">
            {aboutData.paragraphs.map((paragraph) => (
              <p key={paragraph.fr}>{localized(paragraph, locale)}</p>
            ))}
          </div>

          <aside className="rounded-2xl border border-border-soft bg-surface p-6 shadow-lg shadow-black/5">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-brand">
              {t('factsTitle')}
            </h3>

            <ul className="mt-4 space-y-3">
              {aboutData.facts.map((fact) => (
                <li key={fact.fr} className="flex items-start gap-3 text-sm text-muted">
                  <Check
                    aria-hidden="true"
                    size={16}
                    className="mt-0.5 shrink-0 text-brand"
                  />
                  <span>{localized(fact, locale)}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 space-y-3 border-t border-border-soft pt-6 text-sm">
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-2 break-all text-muted transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <AtSign aria-hidden="true" size={16} className="shrink-0 text-brand" />
                {siteConfig.email}
              </a>
              <a
                href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}
                className="flex items-center gap-2 text-muted transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <Phone aria-hidden="true" size={16} className="shrink-0 text-brand" />
                {siteConfig.phone}
              </a>
              <p className="flex items-center gap-2 text-muted">
                <MapPin aria-hidden="true" size={16} className="shrink-0 text-brand" />
                {localized(siteConfig.location, locale)}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
