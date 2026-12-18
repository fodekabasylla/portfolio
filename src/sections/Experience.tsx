import {Award, BriefcaseBusiness, CalendarDays, MapPin} from 'lucide-react';
import {useTranslations} from 'next-intl';
import SectionHeading from '@/components/SectionHeading';
import {experiences} from '@/data/experience';
import type {Locale} from '@/i18n/routing';
import {localized} from '@/lib/localized';

type Props = {
  locale: Locale;
};

export default function Experience({locale}: Props) {
  const t = useTranslations('Experience');

  return (
    <section id="experience" className="border-b border-border-soft py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow={t('eyebrow')}
          title={t('title')}
          description={t('description')}
        />

        <div className="space-y-6 border-l border-border-soft pl-8">
          {experiences.map((experience) => (
            <article key={experience.role.fr} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[2.4rem] top-6 h-3 w-3 rounded-full border-2 border-background bg-brand"
              />

              <div className="rounded-2xl border border-border-soft bg-surface p-6 shadow-lg shadow-black/5 transition-colors hover:border-brand/50">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold">
                      {localized(experience.role, locale)}
                    </h3>
                    <p className="mt-1 text-xs font-medium uppercase tracking-wide text-brand">
                      {localized(experience.domain, locale)}
                    </p>
                    {experience.organization && (
                      <p className="mt-1 text-sm text-muted">
                        {experience.organization}
                      </p>
                    )}
                  </div>
                  {experience.period && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1 text-xs font-medium text-brand">
                      <CalendarDays aria-hidden="true" size={13} />
                      {experience.period}
                    </span>
                  )}
                </div>

                <p className="mt-3 flex items-center gap-1.5 text-xs text-muted">
                  <MapPin aria-hidden="true" size={13} />
                  {localized(experience.location, locale)}
                </p>

                <ul className="mt-4 space-y-2">
                  {experience.highlights.map((highlight) => (
                    <li
                      key={highlight.fr}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-muted"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                      />
                      <span>{localized(highlight, locale)}</span>
                    </li>
                  ))}
                </ul>

                {experience.distinction && (
                  <p className="mt-4 inline-flex items-center gap-2 rounded-lg bg-brand-soft px-3 py-2 text-xs font-medium text-brand">
                    <Award aria-hidden="true" size={14} />
                    {localized(experience.distinction, locale)}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>

        <p className="mt-6 flex items-center gap-2 text-xs text-muted">
          <BriefcaseBusiness aria-hidden="true" size={14} className="text-brand" />
          {t('timelineNote')}
        </p>
      </div>
    </section>
  );
}
