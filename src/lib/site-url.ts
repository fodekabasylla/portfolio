// URL publique utilisée par les métadonnées, le sitemap et robots.txt.
// À définir avec NEXT_PUBLIC_SITE_URL en production (ex. variable Vercel).
// Sans valeur, on utilise l'URL Vercel automatique, puis localhost en dev.
export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL;
  if (configured) {
    return configured.replace(/\/+$/, '');
  }

  const vercelUrl = process.env.VERCEL_URL;
  if (vercelUrl) {
    return `https://${vercelUrl}`;
  }

  return 'http://localhost:3000';
}
