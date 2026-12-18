import {createNavigation} from 'next-intl/navigation';
import {routing} from './routing';

// Liens et hooks Next.js aware de la locale courante.
export const {Link, redirect, usePathname, useRouter, getPathname} =
  createNavigation(routing);
