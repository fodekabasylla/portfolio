import {hasLocale} from 'next-intl';
import {notFound} from 'next/navigation';
import {routing} from '@/i18n/routing';

type Props = {
  params: Promise<{locale: string; slug: string[]}>;
};

// Toute URL inconnue sous /fr ou /en déclenche la page 404 traduite
// définie dans src/app/[locale]/not-found.tsx.
export default async function CatchAllPage({params}: Props) {
  const {locale} = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  notFound();
}
