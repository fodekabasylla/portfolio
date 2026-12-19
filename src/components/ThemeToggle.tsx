'use client';

import {Monitor, Moon, Sun} from 'lucide-react';
import {useTranslations} from 'next-intl';
import {useEffect, useSyncExternalStore} from 'react';

type ThemePreference = 'light' | 'dark' | 'system';

const THEME_EVENT = 'portfolio-theme-change';
const STORAGE_KEY = 'portfolio-theme';

function subscribe(callback: () => void) {
  document.addEventListener(THEME_EVENT, callback);
  window.addEventListener('storage', callback);
  return () => {
    document.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener('storage', callback);
  };
}

function getPreference(): ThemePreference {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === 'light' || saved === 'system' ? saved : 'dark';
  } catch {
    return 'dark';
  }
}

function getSnapshot(): ThemePreference {
  return getPreference();
}

function getServerSnapshot(): ThemePreference {
  // Le HTML servi est toujours en mode sombre (voir src/app/[locale]/layout.tsx).
  return 'dark';
}

function applyTheme(preference: ThemePreference) {
  const systemIsDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const isDark =
    preference === 'dark' || (preference === 'system' && systemIsDark);
  document.documentElement.classList.toggle('dark', isDark);
}

const options = [
  {value: 'light', icon: Sun, key: 'themeLight'},
  {value: 'dark', icon: Moon, key: 'themeDark'},
  {value: 'system', icon: Monitor, key: 'themeSystem'}
] as const;

export default function ThemeToggle() {
  const t = useTranslations('Header');
  const preference = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  // En mode « Système », suit les changements du réglage de l'appareil.
  useEffect(() => {
    if (preference !== 'system') return;
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => {
      applyTheme('system');
      document.dispatchEvent(new Event(THEME_EVENT));
    };
    onChange();
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, [preference]);

  function selectTheme(nextTheme: ThemePreference) {
    applyTheme(nextTheme);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextTheme);
    } catch {
      // Navigation privée : le choix reste valable pour cette page.
    }
    document.dispatchEvent(new Event(THEME_EVENT));
  }

  return (
    <div
      role="group"
      aria-label={t('themeLabel')}
      className="inline-flex items-center rounded-lg border border-border-soft bg-surface p-0.5"
    >
      {options.map(({value, icon: Icon, key}) => (
        <button
          key={value}
          type="button"
          onClick={() => selectTheme(value)}
          aria-pressed={preference === value}
          aria-label={t(key)}
          title={t(key)}
          className={`inline-flex h-8 w-8 items-center justify-center rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
            preference === value
              ? 'bg-brand text-white'
              : 'text-muted hover:text-brand'
          }`}
        >
          <Icon aria-hidden="true" size={15} />
        </button>
      ))}
    </div>
  );
}
