import createMiddleware from 'next-intl/middleware';
import {routing} from './i18n/routing';

// Dans Next.js 16, `proxy.ts` remplace l'ancien `middleware.ts`.
export default createMiddleware(routing);

export const config = {
  matcher: '/((?!api|trpc|_next|_vercel|.*\\..*).*)'
};
