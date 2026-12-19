import type {ElementType} from 'react';
import {
  Brain,
  CalendarCheck,
  ChartColumn,
  ChartColumnIncreasing,
  ChartNoAxesCombined,
  Check,
  CodeXml,
  FileChartColumn,
  GraduationCap,
  Handshake,
  Languages,
  MessageCircle,
  Presentation,
  ShieldCheck,
  TrendingUp,
  UserCog,
  Users
} from 'lucide-react';
import {useTranslations} from 'next-intl';
import {FaDatabase, FaFileExcel, FaMicrosoft} from 'react-icons/fa';
import {SiPython, SiReact} from 'react-icons/si';
import SectionHeading from '@/components/SectionHeading';
import {languageSkills, skillGroups} from '@/data/skills';
import type {Locale} from '@/i18n/routing';
import {localized} from '@/lib/localized';
import type {SkillIconName} from '@/types/content';

type Props = {
  locale: Locale;
};

// Logos de marque pour Python/React, icônes génériques pour les notions.
const skillIcons: Record<SkillIconName, ElementType> = {
  python: SiPython,
  react: SiReact,
  sql: FaDatabase,
  web: CodeXml,
  office: FaMicrosoft,
  dataAnalysis: ChartColumn,
  dataScience: ChartNoAxesCombined,
  powerBi: ChartColumnIncreasing,
  excel: FaFileExcel,
  statistics: TrendingUp,
  ai: Brain,
  supervision: UserCog,
  team: Users,
  planning: CalendarCheck,
  quality: ShieldCheck,
  reporting: FileChartColumn,
  customer: MessageCircle,
  communication: Presentation,
  training: GraduationCap,
  negotiation: Handshake,
  teamwork: Users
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
                {group.skills.map((skill) => {
                  const Icon = skill.icon ? skillIcons[skill.icon] : Check;
                  return (
                    <li key={skill.name.fr} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
                        <Icon aria-hidden="true" size={14} />
                      </span>
                      <div className="min-w-0">
                        <span className="text-sm text-muted">
                          {localized(skill.name, locale)}
                        </span>
                        {skill.level && (
                          <span className="ml-2 rounded-full bg-brand-soft px-2 py-0.5 text-xs font-medium text-brand">
                            {skill.level}
                          </span>
                        )}
                      </div>
                    </li>
                  );
                })}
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
