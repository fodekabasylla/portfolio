'use client';

import {useLocale, useTranslations} from 'next-intl';
import {usePathname, useRouter} from '@/i18n/navigation';
import {locales} from '@/i18n/routing';

export default function LanguageSwitcher() {
  const locale = useLocale();
  const t = useTranslations('LanguageSwitcher');
  const pathname = usePathname();
  const router = useRouter();

  function switchLocale(nextLocale: string) {
    if (nextLocale === locale) return;
    const hash = window.location.hash;
    router.replace(`${pathname}${hash}`, {
      locale: nextLocale as (typeof locales)[number]
    });
  }

  return (
    <div
      role="group"
      aria-label={t('label')}
      className="inline-flex items-center rounded-lg border border-border-soft bg-surface p-0.5"
    >
      {locales.map((item) => (
        <button
          key={item}
          type="button"
          onClick={() => switchLocale(item)}
          aria-pressed={item === locale}
          className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
            item === locale
              ? 'bg-brand text-white'
              : 'text-muted hover:text-brand'
          }`}
        >
          {t(item)}
        </button>
      ))}
    </div>
  );
}
