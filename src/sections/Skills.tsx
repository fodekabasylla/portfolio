import {Check, Languages} from 'lucide-react';
import {useTranslations} from 'next-intl';
import SectionHeading from '@/components/SectionHeading';
import {languageSkills, skillGroups} from '@/data/skills';
import type {Locale} from '@/i18n/routing';
import {localized} from '@/lib/localized';

type Props = {
  locale: Locale;
};

export default function Skills({locale}: Props) {
  const t = useTranslations('Skills');

  return (
    <section id="skills" className="border-b border-border-soft bg-surface py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow={t('eyebrow')} title={t('title')} />

        <div className="grid gap-6 md:grid-cols-2">
          {skillGroups.map((group) => (
            <div
              key={group.title.fr}
              className="rounded-2xl border border-border-soft bg-background p-6"
            >
              <h3 className="text-base font-semibold text-foreground">
                {localized(group.title, locale)}
              </h3>
              <ul className="mt-5 space-y-3">
                {group.skills.map((skill) => (
                  <li key={skill.name.fr} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                      <Check aria-hidden="true" size={13} />
                    </span>
                    <div className="min-w-0">
                      <span className="text-sm text-muted">{localized(skill.name, locale)}</span>
                      {skill.level && (
                        <span className="ml-2 rounded-full bg-brand-soft px-2 py-0.5 text-xs font-medium text-brand">
                          {skill.level}
                        </span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-border-soft bg-background p-6">
          <div className="flex items-center gap-2">
            <Languages aria-hidden="true" size={18} className="text-brand" />
            <h3 className="text-base font-semibold text-foreground">
              {t('languagesTitle')}
            </h3>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {languageSkills.map((language) => (
              <div
                key={language.name.fr}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border-soft px-4 py-3"
              >
                <span className="text-sm font-medium">
                  {localized(language.name, locale)}
                </span>
                <span className="text-sm text-brand">
                  {localized(language.level, locale)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
