'use client';

import {motion, useReducedMotion} from 'framer-motion';
import {BarChart3, Boxes, ExternalLink, Globe, Sparkles} from 'lucide-react';
import Image from 'next/image';
import {useTranslations} from 'next-intl';
import {useState} from 'react';
import SectionHeading from '@/components/SectionHeading';
import {
  projects,
  type ProjectFilter,
  type ProjectStatus
} from '@/data/projects';
import type {Locale} from '@/i18n/routing';
import {localized} from '@/lib/localized';

type Props = {
  locale: Locale;
};

const filters: ProjectFilter[] = ['all', 'data', 'saas', 'web'];

const filterIcons = {
  all: Sparkles,
  data: BarChart3,
  saas: Boxes,
  web: Globe
} satisfies Record<ProjectFilter, typeof Sparkles>;

const filterLabels = {
  all: 'filterAll',
  data: 'filterData',
  saas: 'filterSaas',
  web: 'filterWeb'
} satisfies Record<ProjectFilter, string>;

const statusStyles: Record<ProjectStatus, string> = {
  practical: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  development: 'border-brand/30 bg-brand-soft text-brand',
  ongoing: 'border-brand/30 bg-brand-soft text-brand'
};

export default function Projects({locale}: Props) {
  const t = useTranslations('Projects');
  const reduceMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('all');

  function fade(delay: number) {
    if (reduceMotion) return {};

    return {
      initial: {opacity: 0, y: 16},
      animate: {opacity: 1, y: 0},
      transition: {duration: 0.4, delay, ease: 'easeOut' as const}
    };
  }

  const visibleProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((project) => project.filter === activeFilter);

  return (
    <section
      id="projects"
      className="border-b border-border-soft bg-surface py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow={t('eyebrow')}
          title={t('title')}
          description={t('description')}
        />

        <div
          role="group"
          aria-label={t('filtersLabel')}
          className="flex flex-wrap gap-2"
        >
          {filters.map((filter) => {
            const Icon = filterIcons[filter];
            const isActive = activeFilter === filter;
            const count =
              filter === 'all'
                ? projects.length
                : projects.filter((project) => project.filter === filter).length;

            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={isActive}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                  isActive
                    ? 'border-brand bg-brand text-white'
                    : 'border-border-soft bg-background text-muted hover:border-brand hover:text-brand'
                }`}
              >
                <Icon aria-hidden="true" size={15} />
                {t(filterLabels[filter])}
                <span
                  className={
                    isActive
                      ? 'text-white/80'
                      : 'text-muted'
                  }
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {visibleProjects.length > 0 ? (
          <motion.div
            layout
            className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {visibleProjects.map((project, index) => {
              const Icon = filterIcons[project.filter];
              return (
                <motion.article
                  key={project.name.en}
                  {...fade(index * 0.04)}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border-soft bg-background transition-all hover:-translate-y-1 hover:border-brand/60"
                >
                  {project.image && project.imageAlt ? (
                    <div className="relative h-36 overflow-hidden border-b border-border-soft bg-surface">
                      <Image
                        src={project.image}
                        alt={localized(project.imageAlt, locale)}
                        fill
                        sizes="(max-width: 640px) 100vw, 33vw"
                        className="object-cover object-top transition-transform group-hover:scale-105"
                      />
                    </div>
                  ) : (
                    <div className="flex h-36 items-center justify-center bg-[radial-gradient(circle_at_top_right,var(--primary-soft),transparent_60%)]">
                      <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-brand/30 bg-surface text-brand transition-transform group-hover:scale-105">
                        <Icon aria-hidden="true" size={26} />
                      </span>
                    </div>
                  )}

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-border-soft px-2.5 py-0.5 text-xs text-muted">
                        {localized(project.category, locale)}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${statusStyles[project.statusKey]}`}
                      >
                        {localized(project.status, locale)}
                      </span>
                    </div>

                    <h3 className="mt-4 text-base font-semibold leading-snug">
                      {localized(project.name, locale)}
                    </h3>

                    {project.description ? (
                      <p className="mt-3 text-xs leading-relaxed text-muted">
                        {localized(project.description, locale)}
                      </p>
                    ) : (
                      <p className="mt-3 text-xs text-muted">
                        {t('detailsPending')}
                      </p>
                    )}

                    {project.stack && (
                      <p className="mt-3 text-[11px] leading-relaxed text-muted">
                        <span className="font-semibold text-foreground/80">
                          {t('stackLabel')} :{' '}
                        </span>
                        {localized(project.stack, locale)}
                      </p>
                    )}

                    {project.href && (
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-1.5 self-start rounded-lg border border-border-soft px-3 py-2 text-xs font-semibold text-brand transition-colors hover:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                      >
                        <ExternalLink aria-hidden="true" size={13} />
                        {t('visitProject')}
                      </a>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        ) : (
          <p className="mt-8 text-sm text-muted">{t('empty')}</p>
        )}

        <p className="mt-6 text-xs leading-relaxed text-muted">
          {t('statusNote')}
        </p>
      </div>
    </section>
  );
}
