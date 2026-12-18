import {Award, GraduationCap, Sparkles} from 'lucide-react';
import {useTranslations} from 'next-intl';
import SectionHeading from '@/components/SectionHeading';
import {degrees, trainings} from '@/data/education';
import type {Locale} from '@/i18n/routing';
import {localized} from '@/lib/localized';

type Props = {
  locale: Locale;
};

export default function Education({locale}: Props) {
  const t = useTranslations('Education');

  return (
    <section id="education" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow={t('eyebrow')} title={t('title')} />

        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <div className="flex items-center gap-2">
              <GraduationCap aria-hidden="true" size={18} className="text-brand" />
              <h3 className="text-base font-semibold">{t('degreesTitle')}</h3>
            </div>

            <div className="mt-5 space-y-4">
              {degrees.map((degree) => (
                <div
                  key={degree.title.fr}
                  className="rounded-2xl border border-border-soft bg-surface p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h4 className="text-sm font-semibold">
                      {localized(degree.title, locale)}
                    </h4>
                    <span className="rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-medium text-brand">
                      {localized(degree.level, locale)}
                    </span>
                  </div>
                  {degree.school && (
                    <p className="mt-1 text-sm text-muted">{degree.school}</p>
                  )}
                  <p className="mt-2 text-xs font-medium text-brand">
                    {localized(degree.obtained, locale)}
                  </p>
                  {degree.field && (
                    <p className="mt-2 text-xs text-muted">
                      {localized(degree.field, locale)}
                    </p>
                  )}
                  {degree.note && (
                    <p className="mt-2 text-xs italic text-muted">
                      {localized(degree.note, locale)}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <Award aria-hidden="true" size={18} className="text-brand" />
              <h3 className="text-base font-semibold">{t('trainingsTitle')}</h3>
            </div>

            <div className="mt-5 space-y-3">
              {trainings.map((training) => (
                <div
                  key={training.title.fr}
                  className="rounded-xl border border-border-soft bg-surface p-4"
                >
                  <h4 className="text-sm font-semibold">
                    {localized(training.title, locale)}
                  </h4>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <span className="rounded-full border border-border-soft px-2.5 py-0.5 text-xs text-muted">
                      {localized(training.nature, locale)}
                    </span>
                    <span className="rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-medium text-brand">
                      {localized(training.status, locale)}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-muted">
              <Sparkles
                aria-hidden="true"
                size={14}
                className="mt-0.5 shrink-0 text-brand"
              />
              {t('statusNote')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
