'use client';

import {ArrowLeft, Compass, Mail} from 'lucide-react';
import {useTranslations} from 'next-intl';
import {Link} from '@/i18n/navigation';

const linkClass =
  'inline-flex items-center gap-2 rounded-xl border border-border-soft bg-surface px-4 py-2.5 text-sm font-semibold transition-colors hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand';

export default function NotFound() {
  const t = useTranslations('NotFound');

  return (
    <main
      id="main-content"
      className="flex min-h-[70vh] items-center justify-center px-5 py-20 sm:px-8"
    >
      <div className="max-w-xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand-soft px-4 py-1.5 text-sm font-semibold text-brand">
          <Compass aria-hidden="true" size={15} />
          404
        </span>

        <h1 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
          {t('title')}
        </h1>

        <p className="mt-4 text-base leading-relaxed text-muted">
          {t('description')}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/" className={linkClass}>
            <ArrowLeft aria-hidden="true" size={16} />
            {t('backHome')}
          </Link>
          <Link href="/#projects" className={linkClass}>
            {t('seeProjects')}
          </Link>
          <Link href="/#contact" className={linkClass}>
            <Mail aria-hidden="true" size={16} />
            {t('contactMe')}
          </Link>
        </div>
      </div>
    </main>
  );
}
