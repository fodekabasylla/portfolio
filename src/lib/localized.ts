import type {Locale} from '@/i18n/routing';
import type {LocalizedText} from '@/types/content';

// Sélectionne la version française ou anglaise d'un texte venant de src/data/.
export function localized(text: LocalizedText, locale: Locale): string {
  return text[locale];
}
